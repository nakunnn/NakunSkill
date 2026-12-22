// render-cli.mjs — fullstack render CLI for AI agents.
// One short command takes a video folder and produces a finished, QA-passed mp4:
//
//   node render-cli.mjs render <video-dir> [--frames 2100] [--gpu 1]
//       [--workers N] [--no-qa] [--out <file>] [--base-port 8150]
//   node render-cli.mjs detect
//   node render-cli.mjs status <video-dir> [--frames N]
//   node render-cli.mjs mux <video-dir> --video <video-only.mp4> [--out <file>]
//
// First video (new here? start here):
//   node render-cli.mjs init my-first-short --style bayang-malam
//   node render-cli.mjs narrate my-first-short --ref-audio <3-15s voice sample>
//   node render-cli.mjs preview my-first-short
//   node render-cli.mjs render my-first-short
//   node render-cli.mjs upload-package my-first-short
//
// Other commands: timings, queue, clean, estimate, thumb, doctor.
// See usage() for the full list.
//
// Pipeline (render): detect specs -> render frames in parallel -> encode
// video-only -> build audio mix -> mux -> QA -> one JSON summary.
// Workers are foreground child processes (never detached: on Windows the job
// object kills a detached child when the launcher session ends). Frames are
// never deleted; a re-run resumes (the harness skips existing frames
// > 10000 bytes) and re-runs encode/mix/mux/QA, which are deterministic.
//
// Output contract: progress lines are plain text with [step] prefixes; the
// LAST output block is machine-readable JSON. Exit 0 = success, 1 =
// render/encode/mux/QA failure, 2 = bad input.
//
// Validation errors use the WHAT / WHY / FIX format: what is wrong, why it
// matters, and how to fix it — never a bare "missing file".
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { detectSpecs, recommendWorkers } from './detect-specs.mjs';
import {
  FPS, RESUME_MIN_BYTES,
  findFfmpeg, probeFile, fileDuration,
  verifyFrames, parseTimings, findClips, computeClipStarts,
  encodeVideo, buildMix, verifyMix, muxVideo, runQA,
} from './ffmpeg-pipeline.mjs';
import { runInit, STYLE_NAMES } from './scaffold.mjs';
import { runNarrate, regenerateTimings, DEFAULT_ELEVENLABS_FLOW_ID } from './narrate.mjs';
import { runPreview, runThumb } from './preview.mjs';
import { runDoctor, estimatePlan, runClean, runUploadPackage } from './ops.mjs';

const MAX_WORKERS = 8;
const DEFAULT_BASE_PORT = 8150;
const QA_RECORD = 'render-cli-qa.json';

function usage() {
  return [
    'render-cli — fullstack render CLI for AI agents (one command = finished video)',
    '',
    'FIRST VIDEO (new here? start here):',
    '  node render-cli.mjs init my-first-short --style bayang-malam',
    '  node render-cli.mjs narrate my-first-short --ref-audio <3-15s voice sample>',
    '  node render-cli.mjs preview my-first-short     # look at the frames, fix the engine, repeat',
    '  node render-cli.mjs render my-first-short',
    '  node render-cli.mjs upload-package my-first-short',
    '',
    'COMMANDS (every command ends with one JSON summary; exit 0 ok, 1 task failed, 2 bad input):',
    '  init <slug> [--style bayang-malam|kacaurus|herwanto|backrooms] [--title "..."]',
    '      Scaffold a new video project (working engine + script template + timings).',
    '  narrate <video-dir> [--engine voicestudio|elevenlabs] [--ref-audio <file>]',
    '      [--voice <profile_id>] [--flow-id <id>] [--script <file>] [--dry-run]',
    '      Generate narration clips k1..kN.wav from SCRIPT.md, then rebuild timings.',
    '  timings <video-dir>',
    '      Rebuild timings.js from the real narration durations (no network).',
    '  preview <video-dir> [--out <dir>]',
    '      One frame per scene (start + middle) + a contact-sheet montage.',
    '  render <video-dir> [video-dir...] [--frames 2100] [--gpu 1]',
    '      [--workers N] [--no-qa] [--dry-run] [--out <file>] [--base-port 8150]',
    '      Full pipeline: detect specs, render frames in parallel, encode,',
    '      mix, mux, QA, JSON summary. --dry-run prints the plan only.',
    '  mux <video-dir> --video <video-only.mp4> [--out <file>]',
    '      Mix + mux + QA only, for a video whose video-only file is done.',
    '  queue <video-dir>... [--frames N] [--continue-on-error]',
    '      Render several videos SEQUENTIALLY (full pipeline each). Sequential',
    '      on purpose: on an integrated GPU, parallel renders slow each other down.',
    '  status <video-dir> [--frames N]',
    '      Frames / final mp4 / QA state as JSON (read-only).',
    '  detect',
    '      Specs + recommended worker count as JSON.',
    '  doctor [--host <render-pc>]',
    '      Health check: node, ffmpeg, playwright, RENDER_EXECUTABLE, disk,',
    '      and SSH to the render PC when --host is given. Non-destructive.',
    '  estimate <video-dir>',
    '      Validate the folder + estimate total render time (read-only).',
    '  thumb <video-dir> [--out <dir>]',
    '      3 thumbnail candidates (hook, twist, climax) from the finished mp4.',
    '  clean <video-dir> [--force]',
    '      Archive frames/ to frames.zip (verified first), then delete the PNGs.',
    '      Refuses unless QA passed, unless --force. Never deletes the mp4.',
    '  upload-package <video-dir> [--out <file>]',
    '      Write UPLOAD-PACKAGE.md: caption + hashtag candidates + checklist.',
    '      Refuses if the final mp4 has no AAC audio (video-only).',
    '',
    'Options: --frames N (default 2100 = 70s @ 30fps), --gpu 1 (real GPU),',
    '  --workers N (override, max 8), --no-qa (skip QA), --base-port N (8150).',
    'Env passed through to workers: RENDER_GPU, RENDER_EXECUTABLE, FFMPEG.',
    'VoiceStudio URL: $VOICESTUDIO_URL or --voice-studio-url (default tunnel URL).',
    'Exit: 0 success, 1 render/encode/mux/QA failure, 2 bad input.',
    'Errors say WHAT is wrong, WHY it matters, and HOW to fix it.',
  ].join('\n');
}

function failJson(message, extra = {}) {
  console.log(JSON.stringify({ success: false, error: message, ...extra }, null, 2));
}

// ---------------------------------------------------------------------------
// Argument parsing
// ---------------------------------------------------------------------------

/** Friendly error format: WHAT is wrong, WHY it matters, HOW to fix it. */
function friendlyError(what, why, fix) {
  return new Error(`WHAT: ${what}. WHY: ${why}. FIX: ${fix}.`);
}

/** Map a module error to an exit code: 2 = bad input, 1 = task failure. */
function exitFor(err) {
  const m = err.message || '';
  if (/does not exist|not found|missing|unknown (style|engine|option)|no .* found|needs a value|must be/i.test(m)) return 2;
  return 1;
}

function parseFlags(argv, allowed, booleans = []) {
  const positional = [];
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      const key = eq >= 0 ? a.slice(2, eq) : a.slice(2);
      const val = eq >= 0 ? a.slice(eq + 1) : null;
      if (!allowed.includes(key)) throw new Error(`unknown option: --${key}`);
      if (val !== null) opts[key] = val;
      else if (booleans.includes(key)) opts[key] = true;
      else {
        if (i + 1 >= argv.length) throw new Error(`--${key} needs a value`);
        opts[key] = argv[++i];
      }
    } else positional.push(a);
  }
  return { positional, opts };
}

function intOpt(opts, key, fallback) {
  if (opts[key] === undefined) return fallback;
  const n = parseInt(opts[key], 10);
  if (!Number.isInteger(n)) throw new Error(`--${key} must be an integer`);
  return n;
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

/** Validate a video folder. Returns { dir, name, slug, harness, clips }.
 *  Throws a WHAT / WHY / FIX error (exit 2) on bad input.
 *  `needAudio` also requires clips. */
function validateVideoDir(raw, { needAudio = false } = {}) {
  const dir = path.resolve(raw);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    throw friendlyError(
      `video directory does not exist: ${dir}`,
      'the engine, timings and narration clips all live inside the video folder',
      `pass an existing video folder, or create one with: node render-cli.mjs init <slug>`,
    );
  }
  const missing = [];
  if (!fs.existsSync(path.join(dir, 'index.html'))) missing.push('index.html');
  if (!fs.existsSync(path.join(dir, 'tools', 'render-all.mjs'))) missing.push('tools/render-all.mjs');
  if (!fs.existsSync(path.join(dir, 'timings.js'))) missing.push('timings.js');
  if (missing.length > 0) {
    throw friendlyError(
      `${dir} is missing ${missing.join(', ')}`,
      'the engine (index.html), the timings (timings.js) and the render harness (tools/render-all.mjs) are all needed to render',
      'run: node render-cli.mjs init <slug> for a fresh project with all three, or copy the missing file into the folder',
    );
  }
  const clips = findClips(dir);
  if (needAudio && clips.length === 0) {
    throw friendlyError(
      `no narration clips (k1..kN.wav) under ${path.join(dir, 'audio')}`,
      'the mix step needs one narration clip per scene — without audio the finished video would be silent',
      'run: node render-cli.mjs narrate <video-dir> --ref-audio <3-15s voice sample> to generate the clips first',
    );
  }
  return { dir, name: path.basename(dir), slug: path.basename(dir), harness: path.join(dir, 'tools', 'render-all.mjs'), clips };
}

// ---------------------------------------------------------------------------
// Render orchestration (adapted from render-farm: Mode A / Mode B, retry once)
// ---------------------------------------------------------------------------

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

async function runOneWorkerWithRetry(job) {
  let attempt = await runWorker(job);
  let retries = 0;
  if (attempt.code !== 0) {
    console.log(`[render] worker-${job.workerIndex} exit ${attempt.code}, retrying once from checkpoint (resume skips existing frames)`);
    retries = 1;
    attempt = await runWorker(job);
  }
  return { ...attempt, retries };
}

/** Render phase for 1+ videos. Returns per-video { video, seconds, retries,
 *  code, error, verify, ports }. Mode A: one worker per video. Mode B: one
 *  video split into contiguous ranges. Single worker otherwise. */
async function renderPhase(videos, frames, workers, basePort, gpu) {
  const mode = videos.length > 1 ? 'A-multi-video' : workers > 1 ? 'B-split-single' : 'single';
  const results = [];
  if (mode === 'A-multi-video') {
    const settled = await Promise.all(videos.map(async (video, i) => {
      const t0 = Date.now();
      const job = {
        tag: `worker-${i} (${video.name})`, workerIndex: i,
        videoDir: video.dir, harness: video.harness,
        start: 0, end: frames - 1, port: basePort + i, outDir: 'frames',
        logFile: path.join(video.dir, 'logs', `render-cli-worker-${i}.log`), gpu,
      };
      const attempt = await runOneWorkerWithRetry(job);
      const v = verifyFrames(path.join(video.dir, 'frames'), 0, frames - 1);
      return {
        video, seconds: (Date.now() - t0) / 1000, retries: attempt.retries,
        code: attempt.code, error: attempt.error, verify: v, ports: [job.port],
      };
    }));
    results.push(...settled);
  } else {
    const video = videos[0];
    const chunk = Math.ceil(frames / workers);
    const ranges = [];
    for (let w = 0; w < workers; w++) {
      const start = w * chunk;
      const end = Math.min(frames - 1, (w + 1) * chunk - 1);
      if (start > end) break;
      ranges.push({ start, end });
    }
    console.log(`[render] split ${frames} frames into ${ranges.length} range(s): ` +
      ranges.map((r) => `${r.start}-${r.end}`).join(', '));
    const t0 = Date.now();
    const settled = await Promise.all(ranges.map(async (r, i) => {
      const job = {
        tag: `worker-${i} frames ${r.start}-${r.end}`, workerIndex: i,
        videoDir: video.dir, harness: video.harness,
        start: r.start, end: r.end, port: basePort + i, outDir: 'frames',
        logFile: path.join(video.dir, 'logs', `render-cli-worker-${i}.log`), gpu,
      };
      return { ...r, ...(await runOneWorkerWithRetry(job)), port: job.port };
    }));
    const failed = settled.filter((s) => s.code !== 0);
    const v = verifyFrames(path.join(video.dir, 'frames'), 0, frames - 1);
    results.push({
      video, seconds: (Date.now() - t0) / 1000,
      retries: settled.reduce((n, s) => n + s.retries, 0),
      code: failed.length > 0 ? failed[0].code : 0,
      error: failed.length > 0
        ? `worker(s) ${failed.map((s) => s.workerIndex).join(', ')} failed${failed[0].error ? `: ${failed[0].error}` : ''}`
        : undefined,
      verify: v,
      ports: settled.map((s) => s.port),
    });
  }
  return { mode, results };
}

// ---------------------------------------------------------------------------
// Finish pipeline: encode -> mix -> mux -> QA (per video, sequential)
// ---------------------------------------------------------------------------

async function finishVideo({ ff, video, frames, duration, outFile, doQa }) {
  const entry = {
    video: video.name,
    dir: video.dir,
    status: 'failed',
    framesDone: 0,
    framesTotal: frames,
    renderSeconds: null,
    secondsPerFrame: null,
    retries: 0,
    ports: [],
    encode: null,
    mix: null,
    mux: null,
    qa: null,
    output: null,
    errors: [],
  };

  // Encode video-only.
  const videoOnly = path.join(video.dir, `${video.slug}-video.mp4`);
  console.log(`[encode] ${video.name}: encoding ${frames} frames to ${path.basename(videoOnly)}`);
  const enc = await encodeVideo({ ffmpeg: ff.ffmpeg, videoDir: video.dir, frames, outFile: videoOnly });
  entry.encode = enc.ok
    ? { status: 'ok', file: enc.outFile, log: enc.logFile, seconds: enc.seconds }
    : { status: 'failed', log: enc.logFile, error: enc.error };
  if (!enc.ok) { entry.errors.push(`encode failed: ${enc.error}`); return entry; }

  // Mix.
  const mixRes = await runMixStep(ff, video, duration);
  entry.mix = mixRes.entry;
  if (!mixRes.ok) { entry.errors.push(mixRes.error); return entry; }

  // Mux.
  const muxRes = await runMuxStep(ff, video, videoOnly, mixRes.mixFile, duration, outFile);
  entry.mux = muxRes.entry;
  if (!muxRes.ok) { entry.errors.push(muxRes.error); return entry; }
  entry.output = muxRes.outFile;

  // QA.
  if (doQa) {
    console.log(`[qa] ${video.name}: running QA on ${path.basename(muxRes.outFile)}`);
    const qa = await runQA({
      ffmpeg: ff.ffmpeg, ffprobe: ff.ffprobe, videoDir: video.dir,
      finalFile: muxRes.outFile, frames, duration,
      clips: video.clips, starts: mixRes.starts, ends: mixRes.ends, mixFile: mixRes.mixFile,
    });
    entry.qa = qa;
    try {
      fs.writeFileSync(path.join(video.dir, QA_RECORD),
        JSON.stringify({ video: video.name, file: muxRes.outFile, ranAt: new Date().toISOString(), ...qa }, null, 2));
    } catch { /* QA record is best-effort */ }
    if (!qa.passed) {
      entry.errors.push(`QA failed: ${qa.checks.filter((c) => c.status === 'fail').map((c) => c.name).join(', ')}`);
      return entry;
    }
  } else {
    console.log(`[qa] ${video.name}: skipped (--no-qa)`);
  }

  entry.status = 'ok';
  return entry;
}

/** Shared mix step: compute clip starts, build the mix, verify it.
 *  Returns { ok, entry, mixFile, starts, ends, error? }. */
async function runMixStep(ff, video, duration) {
  const timings = parseTimings(video.dir);
  let startsInfo;
  try {
    startsInfo = await computeClipStarts(ff.ffprobe, video.dir, video.clips, duration);
  } catch (err) {
    return { ok: false, entry: { status: 'failed', error: `cannot compute clip starts: ${err.message}` }, error: `cannot compute clip starts: ${err.message}` };
  }
  console.log(`[mix] ${video.name}: ${video.clips.length} clip(s), starts from ${startsInfo.source}: ` +
    startsInfo.starts.map((s) => s.toFixed(2)).join(', '));
  const mix = await buildMix({
    ffmpeg: ff.ffmpeg, ffprobe: ff.ffprobe, videoDir: video.dir,
    clips: video.clips, starts: startsInfo.starts, ends: startsInfo.ends,
    source: startsInfo.source, duration,
  });
  if (!mix.ok) {
    return { ok: false, entry: { status: 'failed', log: mix.logFile, error: mix.error }, error: `mix failed: ${mix.error}` };
  }
  const mv = await verifyMix({ ffmpeg: ff.ffmpeg, ffprobe: ff.ffprobe, mixFile: mix.outFile, duration });
  const entry = {
    status: mv.ok ? 'ok' : 'failed',
    file: mix.outFile, log: mix.logFile, seconds: mix.seconds,
    source: mix.source, skipped: mix.skipped,
    meanDb: mv.meanDb, maxDb: mv.maxDb,
    checks: mv.checks.map((c) => ({ name: c.name, status: c.status, detail: c.detail })),
  };
  if (!mv.ok) {
    return { ok: false, entry, mixFile: mix.outFile, starts: mix.starts, ends: startsInfo.ends, error: `mix verification failed: ${mv.checks.filter((c) => c.status === 'fail').map((c) => c.detail).join('; ')}` };
  }
  return { ok: true, entry, mixFile: mix.outFile, starts: mix.starts, ends: startsInfo.ends };
}

/** Shared mux step. If the video-only file already has an audio stream,
 *  re-encode from frames and retry the mux once. */
async function runMuxStep(ff, video, videoOnly, mixFile, duration, outFile) {
  console.log(`[mux] ${video.name}: muxing ${path.basename(videoOnly)} + mix.wav -> ${path.basename(outFile)}`);
  let mux = await muxVideo({
    ffmpeg: ff.ffmpeg, ffprobe: ff.ffprobe, videoOnly, mixFile, duration,
    outFile, videoDir: video.dir,
  });
  if (!mux.ok && mux.needsReencode) {
    console.log('[mux] video-only file already has audio — re-encoding from frames, then muxing again');
    const framesTotal = Math.round(duration * FPS);
    const reenc = await encodeVideo({ ffmpeg: ff.ffmpeg, videoDir: video.dir, frames: framesTotal, outFile: videoOnly });
    if (!reenc.ok) {
      return { ok: false, entry: { status: 'failed', error: `re-encode failed: ${reenc.error}` }, error: `re-encode failed: ${reenc.error}` };
    }
    mux = await muxVideo({
      ffmpeg: ff.ffmpeg, ffprobe: ff.ffprobe, videoOnly, mixFile, duration,
      outFile, videoDir: video.dir,
    });
  }
  if (!mux.ok) {
    return { ok: false, entry: { status: 'failed', log: mux.logFile, error: mux.error }, error: `mux failed: ${mux.error}` };
  }
  return { ok: true, entry: { status: 'ok', file: mux.outFile, log: mux.logFile, seconds: mux.seconds }, outFile: mux.outFile };
}

// ---------------------------------------------------------------------------
// Commands
// ---------------------------------------------------------------------------

async function cmdDetect() {
  console.log(JSON.stringify(detectSpecs(), null, 2));
  return 0;
}

/** Parse render flags. Throws a friendly Error on bad input. */
function parseRenderArgs(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv,
      ['frames', 'gpu', 'workers', 'base-port', 'no-qa', 'dry-run', 'out'],
      ['no-qa', 'dry-run']));
  } catch (err) {
    throw friendlyError(
      err.message,
      'the render cannot start without valid options',
      'see the command list: node render-cli.mjs --help',
    );
  }
  if (positional.length === 0) {
    throw friendlyError(
      'no video directory given',
      'render needs to know which video folder to render',
      'pass a video folder, for example: node render-cli.mjs render <video-dir>',
    );
  }
  let frames;
  let workersOpt;
  let basePort;
  try {
    frames = intOpt(opts, 'frames', 2100);
    workersOpt = opts.workers === undefined ? null : intOpt(opts, 'workers', null);
    basePort = intOpt(opts, 'base-port', DEFAULT_BASE_PORT);
  } catch (err) {
    throw friendlyError(err.message, 'the render cannot start without valid options', 'see the command list: node render-cli.mjs --help');
  }
  if (!Number.isInteger(frames) || frames < 1) {
    throw friendlyError('--frames must be a positive integer', 'the frame count decides the video length (frames / 30 = seconds)', 'use --frames 2100 for a 70 s video');
  }
  if (workersOpt !== null && (!Number.isInteger(workersOpt) || workersOpt < 1 || workersOpt > MAX_WORKERS)) {
    throw friendlyError(
      `--workers must be between 1 and ${MAX_WORKERS}`,
      'more workers than the machine can handle would fight over CPU/GPU and slow the render down',
      `drop --workers, or use 1-${MAX_WORKERS} (run "node render-cli.mjs detect" for the recommendation)`,
    );
  }
  if (!Number.isInteger(basePort) || basePort < 1024 || basePort > 65000) {
    throw friendlyError('--base-port must be between 1024 and 65000', 'each worker serves the engine over its own HTTP port', 'use the default 8150, or pick a free port above 1024');
  }
  if (opts.out && positional.length > 1) {
    throw friendlyError(
      '--out only works with a single video directory',
      'one output path cannot hold several videos',
      'render one video at a time with --out, or drop --out and let each video write its own <slug>.mp4',
    );
  }
  return {
    positional, frames, workersOpt, basePort,
    doQa: !opts['no-qa'], dryRun: Boolean(opts['dry-run']),
    out: opts.out ?? null, gpu: opts.gpu ?? null,
  };
}

/** Validate video folders + ffmpeg and compute the worker plan.
 *  Throws a friendly Error on bad input. An ffmpeg error is marked
 *  `outputJson` (the caller prints it as the JSON error block). */
async function prepareRender(positional, { frames, workersOpt }) {
  const videos = [];
  for (const raw of positional) videos.push(validateVideoDir(raw, { needAudio: true }));
  let ff;
  try {
    ff = findFfmpeg();
  } catch (err) {
    const e = friendlyError(
      err.message,
      'encode, mix, mux and QA all run through ffmpeg — without it nothing after the frame render can run',
      'set $FFMPEG, put ffmpeg on PATH, or install it at C:\\ffmpeg\\ffmpeg-9.1-essentials_build\\bin\\ffmpeg.exe (render PC)',
    );
    e.outputJson = true;
    throw e;
  }
  console.log(`[render] ffmpeg: ${ff.ffmpeg} (${ff.version})`);
  const duration = frames / FPS;
  const specs = detectSpecs();
  const parallelUnits = videos.length > 1 ? videos.length : frames;
  const rec = recommendWorkers(specs, parallelUnits);
  const requestedWorkers = workersOpt ?? rec.workers;
  const mode = videos.length > 1 ? 'A-multi-video' : requestedWorkers > 1 ? 'B-split-single' : 'single';
  const workerCap = mode === 'A-multi-video' ? videos.length : frames;
  const workers = Math.max(1, Math.min(requestedWorkers, workerCap));
  const workerReason = workersOpt !== null
    ? `override --workers ${workersOpt} (detected recommendation: ${rec.workers}, ${rec.reason})`
    : rec.reason;
  console.log(`[render] mode ${mode}, workers=${workers} (${workerReason})`);
  console.log(`[render] specs cpu=${specs.cpu.logical} logical / ${specs.cpu.cores} cores, ram=${specs.ramGB} GB, gpu=${specs.gpu}, integrated=${specs.integrated}`);
  return { videos, ff, specs, workers, workerReason, mode, frames, duration };
}

/** Run the render + finish pipeline for prepared videos.
 *  Returns the summary object (the caller prints it). */
async function executeRender(prepared, { basePort, gpu, doQa, outFile }) {
  const { videos, ff, specs, workers, workerReason, mode, frames, duration } = prepared;
  console.log(`[render] ${videos.length} video(s), ${frames} frames each (${duration.toFixed(1)}s), QA ${doQa ? 'on' : 'off (--no-qa)'}`);
  const tRun0 = Date.now();
  const { results } = await renderPhase(videos, frames, workers, basePort, gpu);

  // Finish phase: encode -> mix -> mux -> QA, one video at a time.
  const entries = [];
  for (const r of results) {
    const video = r.video;
    const entry = {
      video: video.name, dir: video.dir, status: 'failed',
      framesDone: r.verify.ok, framesTotal: r.verify.total,
      renderSeconds: Math.round(r.seconds * 10) / 10,
      secondsPerFrame: r.verify.ok > 0 ? Math.round((r.seconds / r.verify.ok) * 1000) / 1000 : null,
      retries: r.retries, ports: r.ports,
      encode: null, mix: null, mux: null, qa: null, output: null, errors: [],
    };
    if (r.verify.ok < r.verify.total) {
      entry.errors.push(`${r.verify.total - r.verify.ok} frame(s) missing or too small (first: ${r.verify.missing.join(', ')})`);
    }
    if (r.code !== 0) entry.errors.push(`worker exited with code ${r.code}${r.error ? `: ${r.error}` : ''}`);
    if (entry.errors.length === 0) {
      const out = outFile ?? path.join(video.dir, `${video.slug}.mp4`);
      const done = await finishVideo({ ff, video, frames, duration, outFile: out, doQa });
      Object.assign(entry, done, { framesDone: entry.framesDone, framesTotal: entry.framesTotal, renderSeconds: entry.renderSeconds, secondsPerFrame: entry.secondsPerFrame, retries: entry.retries, ports: entry.ports });
    }
    entries.push(entry);
  }

  return {
    command: 'render',
    mode,
    workers,
    workerReason,
    specs: { cpu: specs.cpu, ramGB: specs.ramGB, gpu: specs.gpu, integrated: specs.integrated },
    frames,
    duration,
    totalSeconds: Math.round(((Date.now() - tRun0) / 1000) * 10) / 10,
    ffmpeg: { path: ff.ffmpeg, version: ff.version },
    videos: entries,
    success: entries.every((e) => e.status === 'ok'),
  };
}

async function cmdRender(argv) {
  let args;
  try {
    args = parseRenderArgs(argv);
  } catch (err) {
    console.error(`[render] error: ${err.message}`);
    console.error(usage());
    return 2;
  }
  let prepared;
  try {
    prepared = await prepareRender(args.positional, args);
  } catch (err) {
    if (err.outputJson) failJson(err.message, { command: 'render' });
    else console.error(`[render] error: ${err.message}`);
    return 2;
  }

  // --dry-run: validate + plan only, no rendering.
  if (args.dryRun) {
    const plans = prepared.videos.map((video) => {
      const est = estimatePlan(video.dir);
      const secondsPerFrame = est.plan.secondsPerFrame;
      const estimatedSeconds = Math.round(prepared.frames * secondsPerFrame + 20);
      return {
        video: video.name, dir: video.dir,
        frames: prepared.frames, duration: prepared.duration,
        workers: prepared.workers, workerReason: prepared.workerReason,
        clips: est.plan.clips, clipsFound: est.plan.clipsFound,
        timingsSource: est.plan.timingsSource,
        secondsPerFrame, estimatedSeconds,
        estimatedRange: [Math.round(estimatedSeconds * 0.75), Math.round(estimatedSeconds * 1.25)],
        issues: est.plan.issues,
      };
    });
    console.log(JSON.stringify({
      command: 'render', dryRun: true, mode: prepared.mode,
      workers: prepared.workers, workerReason: prepared.workerReason,
      specs: { cpu: prepared.specs.cpu, ramGB: prepared.specs.ramGB, gpu: prepared.specs.gpu, integrated: prepared.specs.integrated },
      frames: prepared.frames, duration: prepared.duration,
      videos: plans, success: true,
    }, null, 2));
    return 0;
  }

  const summary = await executeRender(prepared, {
    basePort: args.basePort, gpu: args.gpu, doQa: args.doQa,
    outFile: args.out ? path.resolve(args.out) : null,
  });
  console.log(JSON.stringify(summary, null, 2));
  return summary.success ? 0 : 1;
}

async function cmdMux(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, ['video', 'out']));
  } catch (err) {
    console.error(`[mux] error: ${err.message}`);
    console.error(usage());
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[mux] error: exactly one video directory is required');
    console.error(usage());
    return 2;
  }
  if (!opts.video) {
    console.error('[mux] error: --video <video-only.mp4> is required');
    return 2;
  }
  const videoOnly = path.resolve(opts.video);
  if (!fs.existsSync(videoOnly)) {
    console.error(`[mux] error: video file does not exist: ${videoOnly}`);
    return 2;
  }
  let video;
  try {
    video = validateVideoDir(positional[0], { needAudio: true });
  } catch (err) {
    console.error(`[mux] error: ${err.message}`);
    return 2;
  }
  let ff;
  try {
    ff = findFfmpeg();
  } catch (err) {
    failJson(err.message, { command: 'mux' });
    return 2;
  }
  console.log(`[mux] ffmpeg: ${ff.ffmpeg} (${ff.version})`);

  // Duration: from the video-only file itself (must match the mix length).
  let duration;
  try {
    duration = await fileDuration(ff.ffprobe, videoOnly);
  } catch (err) {
    failJson(`cannot probe video-only file: ${err.message}`, { command: 'mux' });
    return 1;
  }
  const frames = Math.round(duration * FPS);
  const outFile = opts.out ? path.resolve(opts.out) : path.join(video.dir, `${video.slug}.mp4`);
  console.log(`[mux] ${video.name}: video-only is ${duration.toFixed(2)}s (${frames} frames)`);
  const t0 = Date.now();

  const mixRes = await runMixStep(ff, video, duration);
  const mixEntry = mixRes.entry;
  if (!mixRes.ok) {
    const summary = { command: 'mux', video: video.name, dir: video.dir, duration, mix: mixEntry, mux: null, qa: null, output: null, success: false, error: mixRes.error };
    console.log(JSON.stringify(summary, null, 2));
    return 1;
  }
  const muxRes = await runMuxStep(ff, video, videoOnly, mixRes.mixFile, duration, outFile);
  if (!muxRes.ok) {
    const summary = { command: 'mux', video: video.name, dir: video.dir, duration, mix: mixEntry, mux: muxRes.entry, qa: null, output: null, success: false, error: muxRes.error };
    console.log(JSON.stringify(summary, null, 2));
    return 1;
  }
  console.log(`[qa] ${video.name}: running QA on ${path.basename(muxRes.outFile)}`);
  const qa = await runQA({
    ffmpeg: ff.ffmpeg, ffprobe: ff.ffprobe, videoDir: video.dir,
    finalFile: muxRes.outFile, frames, duration,
    clips: video.clips, starts: mixRes.starts, ends: mixRes.ends, mixFile: mixRes.mixFile,
    checkFrames: false, // frames may live on the render PC; the mux output is checkable from the final mp4 + mix
  });
  try {
    fs.writeFileSync(path.join(video.dir, QA_RECORD),
      JSON.stringify({ video: video.name, file: muxRes.outFile, ranAt: new Date().toISOString(), ...qa }, null, 2));
  } catch { /* QA record is best-effort */ }
  const success = qa.passed;
  const summary = {
    command: 'mux',
    video: video.name,
    dir: video.dir,
    duration,
    totalSeconds: Math.round(((Date.now() - t0) / 1000) * 10) / 10,
    mix: mixEntry,
    mux: muxRes.entry,
    qa,
    output: success ? muxRes.outFile : null,
    success,
    ...(success ? {} : { error: `QA failed: ${qa.checks.filter((c) => c.status === 'fail').map((c) => c.name).join(', ')}` }),
  };
  console.log(JSON.stringify(summary, null, 2));
  return success ? 0 : 1;
}

async function cmdStatus(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, ['frames']));
  } catch (err) {
    console.error(`[status] error: ${err.message}`);
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[status] error: exactly one video directory is required');
    return 2;
  }
  const dir = path.resolve(positional[0]);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    console.error(`[status] error: video directory does not exist: ${dir}`);
    return 2;
  }
  const slug = path.basename(dir);
  let frames;
  try {
    const f = opts.frames === undefined ? null : intOpt(opts, 'frames', null);
    if (f !== null && (!Number.isInteger(f) || f < 1)) throw new Error('--frames must be a positive integer');
    frames = f;
  } catch (err) {
    console.error(`[status] error: ${err.message}`);
    return 2;
  }
  if (frames === null) {
    const timings = parseTimings(dir);
    frames = timings?.total ? Math.round(timings.total * FPS) : 2100;
  }
  const framesInfo = verifyFrames(path.join(dir, 'frames'), 0, frames - 1);
  const status = { command: 'status', video: slug, dir, frames: { present: framesInfo.ok, total: framesInfo.total, missing: framesInfo.missing }, final: null, videoOnly: null, mix: null, qa: null };

  let ff = null;
  try { ff = findFfmpeg(); } catch { /* probing is best-effort without ffmpeg */ }
  const finalFile = path.join(dir, `${slug}.mp4`);
  if (fs.existsSync(finalFile)) {
    const entry = { file: finalFile, size: fs.statSync(finalFile).size, duration: null };
    if (ff) { try { entry.duration = await fileDuration(ff.ffprobe, finalFile); } catch { /* leave null */ } }
    status.final = entry;
  }
  const videoOnly = path.join(dir, `${slug}-video.mp4`);
  if (fs.existsSync(videoOnly)) {
    const entry = { file: videoOnly, size: fs.statSync(videoOnly).size, duration: null };
    if (ff) { try { entry.duration = await fileDuration(ff.ffprobe, videoOnly); } catch { /* leave null */ } }
    status.videoOnly = entry;
  }
  const mixCandidates = [];
  const clipsHere = findClips(dir);
  if (clipsHere.length > 0) mixCandidates.push(path.join(path.dirname(clipsHere[0].file), 'mix.wav'));
  mixCandidates.push(path.join(dir, 'audio', 'mix.wav'));
  for (const mixFile of mixCandidates) {
    if (fs.existsSync(mixFile)) {
      const entry = { file: mixFile, size: fs.statSync(mixFile).size, duration: null };
      if (ff) { try { entry.duration = await fileDuration(ff.ffprobe, mixFile); } catch { /* leave null */ } }
      status.mix = entry;
      break;
    }
  }
  const qaFile = path.join(dir, QA_RECORD);
  if (fs.existsSync(qaFile)) {
    try {
      const rec = JSON.parse(fs.readFileSync(qaFile, 'utf8'));
      status.qa = {
        passed: rec.passed,
        ranAt: rec.ranAt || null,
        file: rec.file || null,
        failedChecks: (rec.checks || []).filter((c) => c.status === 'fail').map((c) => c.name),
      };
    } catch { status.qa = { passed: false, error: 'could not read QA record' }; }
  }
  console.log(JSON.stringify(status, null, 2));
  return 0;
}

// ---------------------------------------------------------------------------
// New commands: init, narrate, timings, preview, thumb, doctor, estimate,
// queue, clean, upload-package
// ---------------------------------------------------------------------------

async function cmdInit(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, ['style', 'title']));
  } catch (err) {
    console.error(`[init] error: ${err.message}`);
    console.error(usage());
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[init] error: exactly one project slug is required');
    console.error(usage());
    return 2;
  }
  try {
    const result = runInit({
      slug: positional[0],
      style: opts.style ?? 'bayang-malam',
      title: opts.title ?? null,
      baseDir: process.cwd(),
    });
    console.log(`[init] next: narrate ${result.dir} --ref-audio <3-15s voice sample>, then preview, then render`);
    console.log(JSON.stringify({ command: 'init', ...result }, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ command: 'init', success: false, error: err.message, styles: STYLE_NAMES }, null, 2));
    return 2;
  }
}

async function cmdNarrate(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv,
      ['engine', 'ref-audio', 'voice', 'flow-id', 'script', 'voice-studio-url', 'dry-run'],
      ['dry-run']));
  } catch (err) {
    console.error(`[narrate] error: ${err.message}`);
    console.error(usage());
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[narrate] error: exactly one video directory is required');
    console.error(usage());
    return 2;
  }
  const engineRaw = (opts.engine ?? 'voicestudio').toLowerCase();
  const engine = engineRaw === 'voice-studio' ? 'voicestudio' : engineRaw;
  try {
    const result = await runNarrate({
      videoDir: positional[0],
      engine,
      refAudio: opts['ref-audio'] ?? null,
      voice: opts.voice ?? null,
      flowId: opts['flow-id'] ?? DEFAULT_ELEVENLABS_FLOW_ID,
      scriptFile: opts.script ?? null,
      voiceStudioUrl: opts['voice-studio-url'] ?? null,
      dryRun: Boolean(opts['dry-run']),
    });
    console.log(JSON.stringify({ command: 'narrate', ...result }, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ command: 'narrate', success: false, error: err.message }, null, 2));
    return exitFor(err);
  }
}

async function cmdTimings(argv) {
  let positional;
  try {
    ({ positional } = parseFlags(argv, []));
  } catch (err) {
    console.error(`[timings] error: ${err.message}`);
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[timings] error: exactly one video directory is required');
    return 2;
  }
  try {
    const result = await regenerateTimings(positional[0]);
    console.log(JSON.stringify({ command: 'timings', ...result }, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ command: 'timings', success: false, error: err.message }, null, 2));
    return 1;
  }
}

async function cmdPreview(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, ['out', 'port']));
  } catch (err) {
    console.error(`[preview] error: ${err.message}`);
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[preview] error: exactly one video directory is required');
    return 2;
  }
  let port = 8199;
  try {
    port = intOpt(opts, 'port', 8199);
    if (!Number.isInteger(port) || port < 1024 || port > 65000) throw new Error('--port must be between 1024 and 65000');
  } catch (err) {
    console.error(`[preview] error: ${err.message}`);
    return 2;
  }
  try {
    const result = await runPreview({
      videoDir: positional[0],
      outDir: opts.out ? path.resolve(opts.out) : null,
      port,
    });
    console.log(`[preview] look at ${result.montageFile ?? result.outDir}, fix the engine, re-run preview`);
    console.log(JSON.stringify({ command: 'preview', ...result }, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ command: 'preview', success: false, error: err.message }, null, 2));
    return exitFor(err);
  }
}

async function cmdThumb(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, ['out']));
  } catch (err) {
    console.error(`[thumb] error: ${err.message}`);
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[thumb] error: exactly one video directory is required');
    return 2;
  }
  try {
    const result = await runThumb({
      videoDir: positional[0],
      outDir: opts.out ? path.resolve(opts.out) : null,
    });
    console.log(JSON.stringify({ command: 'thumb', ...result }, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ command: 'thumb', success: false, error: err.message }, null, 2));
    return exitFor(err);
  }
}

async function cmdDoctor(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, ['host']));
  } catch (err) {
    console.error(`[doctor] error: ${err.message}`);
    return 2;
  }
  if (positional.length !== 0) {
    console.error('[doctor] error: doctor takes no video directory (use --host <render-pc> for the SSH check)');
    return 2;
  }
  const host = opts.host ?? process.env.RENDER_HOST ?? null;
  const result = await runDoctor({ host });
  console.log(JSON.stringify({ command: 'doctor', ...result }, null, 2));
  return result.ok ? 0 : 1;
}

async function cmdEstimate(argv) {
  let positional;
  try {
    ({ positional } = parseFlags(argv, []));
  } catch (err) {
    console.error(`[estimate] error: ${err.message}`);
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[estimate] error: exactly one video directory is required');
    return 2;
  }
  try {
    const result = estimatePlan(positional[0]);
    console.log(JSON.stringify({ command: 'estimate', ...result }, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ command: 'estimate', success: false, error: err.message }, null, 2));
    return 2;
  }
}

async function cmdQueue(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, ['frames', 'continue-on-error'], ['continue-on-error']));
  } catch (err) {
    console.error(`[queue] error: ${err.message}`);
    return 2;
  }
  if (positional.length === 0) {
    console.error('[queue] error: at least one video directory is required');
    console.error(usage());
    return 2;
  }
  let framesOpt = null;
  try {
    framesOpt = opts.frames === undefined ? null : intOpt(opts, 'frames', null);
    if (framesOpt !== null && (!Number.isInteger(framesOpt) || framesOpt < 1)) throw new Error('--frames must be a positive integer');
  } catch (err) {
    console.error(`[queue] error: ${err.message}`);
    return 2;
  }
  const continueOnError = Boolean(opts['continue-on-error']);
  const t0 = Date.now();
  const results = [];
  for (const raw of positional) {
    const dir = path.resolve(raw);
    console.log(`[queue] next video: ${path.basename(dir)} (${results.length + 1}/${positional.length})`);
    // Frames for this video: --frames, else its own timings (total x 30 fps).
    let frames = framesOpt;
    if (frames === null) {
      frames = 2100;
      const timings = parseTimings(dir);
      if (timings?.total) frames = Math.round(timings.total * FPS);
    }
    let prepared;
    try {
      prepared = await prepareRender([raw], { frames, workersOpt: null });
    } catch (err) {
      results.push({ video: path.basename(dir), dir, status: 'failed', errors: [err.message] });
      console.log(`[queue] ${path.basename(dir)} failed to prepare: ${err.message}`);
      if (!continueOnError) break;
      continue;
    }
    const summary = await executeRender(prepared, {
      basePort: DEFAULT_BASE_PORT, gpu: null, doQa: true, outFile: null,
    });
    results.push(summary);
    console.log(`[queue] ${path.basename(dir)}: ${summary.success ? 'ok' : 'FAILED'}`);
    if (!summary.success && !continueOnError) break;
  }
  const summary = {
    command: 'queue',
    videos: results,
    totalSeconds: Math.round(((Date.now() - t0) / 1000) * 10) / 10,
    success: results.length === positional.length && results.every((r) => r.success === true || r.status === 'ok'),
  };
  console.log(JSON.stringify(summary, null, 2));
  return summary.success ? 0 : 1;
}

async function cmdClean(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, ['force'], ['force']));
  } catch (err) {
    console.error(`[clean] error: ${err.message}`);
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[clean] error: exactly one video directory is required');
    return 2;
  }
  try {
    const result = await runClean({ videoDir: positional[0], force: Boolean(opts.force) });
    console.log(JSON.stringify({ command: 'clean', ...result }, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ command: 'clean', success: false, error: err.message }, null, 2));
    return exitFor(err);
  }
}

async function cmdUploadPackage(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, ['out']));
  } catch (err) {
    console.error(`[upload-package] error: ${err.message}`);
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[upload-package] error: exactly one video directory is required');
    return 2;
  }
  try {
    const result = await runUploadPackage({
      videoDir: positional[0],
      outFile: opts.out ? path.resolve(opts.out) : null,
    });
    console.log(JSON.stringify({ command: 'upload-package', ...result }, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ command: 'upload-package', success: false, error: err.message }, null, 2));
    return exitFor(err);
  }
}

const [cmd, ...rest] = process.argv.slice(2);
// `render --help` (or any command with --help) prints the command list.
if (rest.includes('--help') || rest.includes('help')) {
  console.log(usage());
  process.exit(0);
}
let code;
if (cmd === 'detect') code = await cmdDetect();
else if (cmd === 'render') code = await cmdRender(rest);
else if (cmd === 'status') code = await cmdStatus(rest);
else if (cmd === 'mux') code = await cmdMux(rest);
else if (cmd === 'init') code = await cmdInit(rest);
else if (cmd === 'narrate') code = await cmdNarrate(rest);
else if (cmd === 'timings') code = await cmdTimings(rest);
else if (cmd === 'preview') code = await cmdPreview(rest);
else if (cmd === 'thumb') code = await cmdThumb(rest);
else if (cmd === 'doctor') code = await cmdDoctor(rest);
else if (cmd === 'estimate') code = await cmdEstimate(rest);
else if (cmd === 'queue') code = await cmdQueue(rest);
else if (cmd === 'clean') code = await cmdClean(rest);
else if (cmd === 'upload-package') code = await cmdUploadPackage(rest);
else {
  console.log(usage());
  code = cmd === undefined || cmd === 'help' || cmd === '--help' ? 0 : 2;
}
process.exit(code);
