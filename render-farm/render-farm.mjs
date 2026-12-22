// render-farm.mjs — parallel render orchestrator for code-based animation videos.
// CLI-only, for AI agents. No GUI. Progress lines are plain text; the run ends
// with a single JSON summary on stdout. Exit 0 only if ALL videos succeeded.
//
//   node render-farm.mjs detect
//   node render-farm.mjs render <video-dir> [video-dir...] --frames 2100 [--gpu 1]
//       [--workers N] [--encode] [--base-port 8150]
//
// Each video folder must contain index.html and tools/render-all.mjs.
// Workers are foreground `node tools/render-all.mjs <start> <end>` child
// processes (never detached / Start-Process: on Windows the job object kills
// a detached child when the launcher session ends). Each worker gets its own
// RENDER_PORT (base + index), its own RENDER_OUT and its own log file.
// A worker that exits non-zero is retried ONCE from its checkpoint (the
// harness resumes by skipping existing frames > 10000 bytes); other workers
// are never killed because one failed. Frames are never deleted.
//
// Modes:
//   A — multi-video: 2+ videos, one worker per video (own port, own out dir).
//   B — split single video: 1 video, workers > 1, split into N contiguous
//       frame ranges writing into the SAME frames/ dir (no overlap, so
//       resume-safe). After all ranges finish, every frame is verified
//       (exists and > 10000 bytes, the harness resume threshold).
//
// Encode (--encode): after a video's frames are complete, run the proven
// ffmpeg shape (video-only; mixing/muxing/QA happen on the agent side):
//   ffmpeg -y -framerate 30 -start_number 0 -i frames/frame-%04d.png
//     -frames:v N -t N/30 -c:v libx264 -pix_fmt yuv420p -crf 18 -preset medium out.mp4
// No -movflags +faststart, no filter_complex. ffmpeg output goes to a log
// file (never piped through PowerShell stderr — that triggers
// NativeCommandError); the exit code is checked.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { detectSpecs, recommendWorkers } from './detect-specs.mjs';

const FPS = 30;
const RESUME_MIN_BYTES = 10000;
const MAX_WORKERS = 8;
const DEFAULT_BASE_PORT = 8150;
const FFMPEG = process.env.RENDER_FFMPEG || 'ffmpeg';

function usage() {
  return [
    'render-farm — parallel render orchestrator for code-based animation videos',
    '',
    '  node render-farm.mjs detect',
    '  node render-farm.mjs render <video-dir> [video-dir...] --frames 2100 [--gpu 1]',
    '      [--workers N] [--encode] [--base-port 8150]',
    '',
    'Options for render:',
    '  --frames N      total frames to render (frames 0..N-1, default 2100 = 70s @ 30fps)',
    '  --gpu 1         pass RENDER_GPU=1 to workers (real GPU instead of SwiftShader)',
    '  --workers N     override the detected worker count (max 8)',
    '  --encode        encode each finished video with ffmpeg (video-only)',
    '  --base-port N   first worker port (default 8150; worker i uses base + i)',
    '',
    'Env passed through to workers: RENDER_GPU, RENDER_EXECUTABLE, RENDER_FFMPEG.',
    'Exit code: 0 only if every video succeeded, 1 if any failed, 2 on bad usage.',
  ].join('\n');
}

function parseRenderArgs(argv) {
  const dirs = [];
  const opts = { frames: 2100, gpu: null, workers: null, encode: false, basePort: DEFAULT_BASE_PORT };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--frames') opts.frames = parseInt(argv[++i], 10);
    else if (a.startsWith('--frames=')) opts.frames = parseInt(a.slice(9), 10);
    else if (a === '--gpu') opts.gpu = argv[++i];
    else if (a.startsWith('--gpu=')) opts.gpu = a.slice(6);
    else if (a === '--workers') opts.workers = parseInt(argv[++i], 10);
    else if (a.startsWith('--workers=')) opts.workers = parseInt(a.slice(10), 10);
    else if (a === '--base-port') opts.basePort = parseInt(argv[++i], 10);
    else if (a.startsWith('--base-port=')) opts.basePort = parseInt(a.slice(12), 10);
    else if (a === '--encode') opts.encode = true;
    else if (a.startsWith('--')) throw new Error(`unknown option: ${a}`);
    else dirs.push(a);
  }
  return { dirs, opts };
}

/** Run one worker (one harness invocation) in the foreground, streaming its
 *  output to a per-worker log file and to stdout prefixed with [worker-N].
 *  Resolves { code, seconds, logFile }. Never throws on non-zero exit. */
function runWorker({ tag, videoDir, harness, start, end, port, outDir, logFile, gpu }) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    fs.mkdirSync(path.dirname(logFile), { recursive: true });
    const logStream = fs.createWriteStream(logFile, { flags: 'a' });
    const env = {
      ...process.env,
      RENDER_PORT: String(port),
      RENDER_OUT: outDir,
      ...(gpu ? { RENDER_GPU: gpu } : {}),
    };
    const child = spawn(process.execPath, [harness, String(start), String(end)], {
      cwd: videoDir,
      env,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const pump = (stream) => {
      let buf = '';
      stream.on('data', (chunk) => {
        buf += chunk.toString();
        let nl;
        while ((nl = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, nl).replace(/\r$/, '');
          buf = buf.slice(nl + 1);
          if (line.trim() === '') continue;
          logStream.write(line + '\n');
          process.stdout.write(`[${tag}] ${line}\n`);
        }
      });
      stream.on('end', () => {
        if (buf.trim() !== '') {
          logStream.write(buf + '\n');
          process.stdout.write(`[${tag}] ${buf}\n`);
        }
      });
    };
    pump(child.stdout);
    pump(child.stderr);
    child.on('error', (err) => {
      logStream.end();
      resolve({ code: 1, seconds: (Date.now() - t0) / 1000, error: `spawn failed: ${err.message}` });
    });
    child.on('close', (code) => {
      logStream.end();
      resolve({ code: code ?? 1, seconds: (Date.now() - t0) / 1000 });
    });
  });
}

/** Count frames in [start..end] that exist and are > RESUME_MIN_BYTES. */
function verifyFrames(outDir, start, end) {
  let ok = 0;
  const missing = [];
  for (let i = start; i <= end; i++) {
    const f = path.join(outDir, `frame-${String(i).padStart(4, '0')}.png`);
    let good = false;
    try { good = fs.statSync(f).size > RESUME_MIN_BYTES; } catch { good = false; }
    if (good) ok++;
    else if (missing.length < 10) missing.push(i);
  }
  return { ok, total: end - start + 1, missing };
}

function runEncode(videoDir, frames, outName) {
  return new Promise((resolve) => {
    const outFile = path.join(videoDir, outName);
    const logFile = path.join(videoDir, 'encode.log');
    const framesDir = path.join(videoDir, 'frames');
    const args = ['-y', '-framerate', String(FPS), '-start_number', '0',
      '-i', path.join(framesDir, 'frame-%04d.png'),
      '-frames:v', String(frames), '-t', String(frames / FPS),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', outFile];
    const logStream = fs.createWriteStream(logFile, { flags: 'w' });
    logStream.write(`ffmpeg ${args.join(' ')}\n`);
    const t0 = Date.now();
    // ffmpeg stderr is redirected to encode.log (a file), never piped through
    // the shell — piping it through PowerShell triggers NativeCommandError.
    const child = spawn(FFMPEG, args, { cwd: videoDir, stdio: ['ignore', 'pipe', 'pipe'] });
    child.stdout.on('data', (d) => logStream.write(d));
    child.stderr.on('data', (d) => logStream.write(d));
    child.on('error', (err) => {
      logStream.end();
      resolve({ ok: false, outFile: null, logFile, error: `ffmpeg spawn failed: ${err.message}` });
    });
    child.on('close', (code) => {
      logStream.end();
      const seconds = (Date.now() - t0) / 1000;
      if (code === 0 && fs.existsSync(outFile)) {
        resolve({ ok: true, outFile, logFile, seconds });
      } else {
        resolve({ ok: false, outFile: null, logFile, seconds, error: `ffmpeg exited with code ${code}` });
      }
    });
  });
}

async function cmdDetect() {
  console.log(JSON.stringify(detectSpecs(), null, 2));
  return 0;
}

async function cmdRender(argv) {
  let dirs, opts;
  try {
    ({ dirs, opts } = parseRenderArgs(argv));
  } catch (err) {
    console.error(`error: ${err.message}\n${usage()}`);
    return 2;
  }
  if (dirs.length === 0) {
    console.error(`error: no video directory given\n${usage()}`);
    return 2;
  }
  if (!Number.isInteger(opts.frames) || opts.frames < 1) {
    console.error('error: --frames must be a positive integer');
    return 2;
  }
  if (opts.workers !== null && (!Number.isInteger(opts.workers) || opts.workers < 1 || opts.workers > MAX_WORKERS)) {
    console.error(`error: --workers must be between 1 and ${MAX_WORKERS}`);
    return 2;
  }
  if (!Number.isInteger(opts.basePort) || opts.basePort < 1024 || opts.basePort > 65000) {
    console.error('error: --base-port must be between 1024 and 65000');
    return 2;
  }

  // Validate every video folder up front — refuse before spawning anything.
  const videos = [];
  for (const raw of dirs) {
    const dir = path.resolve(raw);
    const missing = [];
    if (!fs.existsSync(path.join(dir, 'index.html'))) missing.push('index.html');
    if (!fs.existsSync(path.join(dir, 'tools', 'render-all.mjs'))) missing.push('tools/render-all.mjs');
    if (missing.length > 0) {
      console.error(`error: refusing ${dir} — missing ${missing.join(', ')}`);
      return 2;
    }
    videos.push({ dir, name: path.basename(dir), harness: path.join(dir, 'tools', 'render-all.mjs') });
  }

  const specs = detectSpecs();
  const parallelUnits = videos.length > 1 ? videos.length : opts.frames;
  const rec = recommendWorkers(specs, parallelUnits);
  const requestedWorkers = opts.workers ?? rec.workers;
  const mode = videos.length > 1 ? 'A-multi-video' : requestedWorkers > 1 ? 'B-split-single' : 'single';
  // Mode A: at most one worker per video. Mode B: at most one worker per
  // frame chunk (a chunk must hold at least 1 frame).
  const workerCap = mode === 'A-multi-video' ? videos.length : opts.frames;
  const workers = Math.max(1, Math.min(requestedWorkers, workerCap));
  const workerReason = opts.workers !== null
    ? `override --workers ${opts.workers} (detected recommendation: ${rec.workers}, ${rec.reason})`
    : rec.reason;
  console.log(`render-farm: mode ${mode}, workers=${workers} (${workerReason})`);
  console.log(`render-farm: specs cpu=${specs.cpu.logical} logical / ${specs.cpu.cores} cores, ram=${specs.ramGB} GB, gpu=${specs.gpu}, integrated=${specs.integrated}`);

  const results = [];
  const tRun0 = Date.now();

  if (mode === 'A-multi-video') {
    // One worker per video, all at once. Each worker: own port, own out dir, own log.
    const jobs = videos.map((video, i) => {
      const port = opts.basePort + i;
      const outDir = 'frames';
      const logFile = path.join(video.dir, 'logs', `render-farm-worker-${i}.log`);
      return { video, workerIndex: i, port, outDir, logFile, start: 0, end: opts.frames - 1 };
    });
    const settled = await Promise.all(jobs.map(async (job) => {
      const t0 = Date.now();
      let attempt = await runWorker({
        tag: `worker-${job.workerIndex} (${job.video.name})`,
        videoDir: job.video.dir, harness: job.video.harness,
        start: job.start, end: job.end, port: job.port,
        outDir: job.outDir, logFile: job.logFile, gpu: opts.gpu,
      });
      let retries = 0;
      if (attempt.code !== 0) {
        console.log(`[worker-${job.workerIndex}] exit ${attempt.code}, retrying once from checkpoint (resume skips existing frames)`);
        retries = 1;
        attempt = await runWorker({
          tag: `worker-${job.workerIndex} (${job.video.name})`,
          videoDir: job.video.dir, harness: job.video.harness,
          start: job.start, end: job.end, port: job.port,
          outDir: job.outDir, logFile: job.logFile, gpu: opts.gpu,
        });
      }
      const outAbs = path.join(job.video.dir, job.outDir);
      const v = verifyFrames(outAbs, job.start, job.end);
      const seconds = (Date.now() - t0) / 1000;
      return { video: job.video, seconds, retries, code: attempt.code, error: attempt.error, verify: v, port: job.port };
    }));
    for (const s of settled) results.push(await finishVideo(s, opts));
  } else {
    // Mode B (or single): split one video into `workers` contiguous ranges.
    const video = videos[0];
    const chunk = Math.ceil(opts.frames / workers);
    const ranges = [];
    for (let w = 0; w < workers; w++) {
      const start = w * chunk;
      const end = Math.min(opts.frames - 1, (w + 1) * chunk - 1);
      if (start > end) break;
      ranges.push({ start, end });
    }
    const outDir = 'frames';
    const jobs = ranges.map((r, i) => ({
      video, workerIndex: i, port: opts.basePort + i, outDir,
      logFile: path.join(video.dir, 'logs', `render-farm-worker-${i}.log`),
      ...r,
    }));
    console.log(`render-farm: split ${opts.frames} frames into ${ranges.length} range(s): ` +
      ranges.map((r) => `${r.start}-${r.end}`).join(', '));
    const t0 = Date.now();
    const settled = await Promise.all(jobs.map(async (job) => {
      let attempt = await runWorker({
        tag: `worker-${job.workerIndex} frames ${job.start}-${job.end}`,
        videoDir: job.video.dir, harness: job.video.harness,
        start: job.start, end: job.end, port: job.port,
        outDir: job.outDir, logFile: job.logFile, gpu: opts.gpu,
      });
      let retries = 0;
      if (attempt.code !== 0) {
        console.log(`[worker-${job.workerIndex}] exit ${attempt.code}, retrying once from checkpoint (resume skips existing frames)`);
        retries = 1;
        attempt = await runWorker({
          tag: `worker-${job.workerIndex} frames ${job.start}-${job.end}`,
          videoDir: job.video.dir, harness: job.video.harness,
          start: job.start, end: job.end, port: job.port,
          outDir: job.outDir, logFile: job.logFile, gpu: opts.gpu,
        });
      }
      return { ...job, code: attempt.code, error: attempt.error, retries };
    }));
    const failed = settled.filter((s) => s.code !== 0);
    const outAbs = path.join(video.dir, outDir);
    const v = verifyFrames(outAbs, 0, opts.frames - 1);
    const seconds = (Date.now() - t0) / 1000;
    const base = {
      video, seconds, retries: settled.reduce((n, s) => n + s.retries, 0),
      code: failed.length > 0 ? failed[0].code : 0,
      error: failed.length > 0
        ? `worker(s) ${failed.map((s) => s.workerIndex).join(', ')} failed${failed[0].error ? `: ${failed[0].error}` : ''}`
        : undefined,
      verify: v,
      port: jobs.map((j) => j.port),
    };
    results.push(await finishVideo(base, opts));
  }

  const summary = {
    mode,
    workers,
    workerReason,
    specs: { cpu: specs.cpu, ramGB: specs.ramGB, gpu: specs.gpu, integrated: specs.integrated },
    frames: opts.frames,
    totalSeconds: Math.round(((Date.now() - tRun0) / 1000) * 10) / 10,
    videos: results,
    success: results.every((r) => r.status === 'ok'),
  };
  console.log(JSON.stringify(summary, null, 2));
  return summary.success ? 0 : 1;
}

/** Shared per-video finish: verify frames, optionally encode, build the result entry. */
async function finishVideo(s, opts) {
  const { video, seconds, retries, code, error, verify } = s;
  const framesDone = verify.ok;
  const entry = {
    video: video.name,
    dir: video.dir,
    status: code === 0 && framesDone === verify.total ? 'ok' : 'failed',
    framesDone,
    framesTotal: verify.total,
    renderSeconds: Math.round(seconds * 10) / 10,
    secondsPerFrame: framesDone > 0 ? Math.round((seconds / framesDone) * 1000) / 1000 : null,
    retries,
    ports: Array.isArray(s.port) ? s.port : [s.port],
    output: null,
    encode: null,
    errors: [],
  };
  if (verify.ok < verify.total) {
    entry.errors.push(`${verify.total - verify.ok} frame(s) missing or too small (first: ${verify.missing.join(', ')})`);
  }
  if (code !== 0) entry.errors.push(`worker exited with code ${code}${error ? `: ${error}` : ''}`);
  if (entry.status === 'ok' && opts.encode) {
    const enc = await runEncode(video.dir, opts.frames, `${video.name}.mp4`);
    entry.encode = enc.ok
      ? { status: 'ok', file: enc.outFile, log: enc.logFile, seconds: Math.round(enc.seconds * 10) / 10 }
      : { status: 'failed', log: enc.logFile, error: enc.error };
    if (enc.ok) entry.output = enc.outFile;
    else { entry.status = 'failed'; entry.errors.push(`encode failed: ${enc.error}`); }
  }
  if (entry.status === 'ok' && !entry.output) entry.output = path.join(video.dir, 'frames');
  return entry;
}

const [cmd, ...rest] = process.argv.slice(2);
let code;
if (cmd === 'detect') code = await cmdDetect();
else if (cmd === 'render') code = await cmdRender(rest);
else {
  console.log(usage());
  code = cmd === undefined || cmd === 'help' || cmd === '--help' ? 0 : 2;
}
process.exit(code);
