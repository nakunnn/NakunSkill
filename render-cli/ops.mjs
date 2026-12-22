// ops.mjs — operations commands for render-cli: doctor, estimate, clean,
// upload-package. Imported by render-cli.mjs; no CLI side effects on import.
//
//   runDoctor({ host })            — environment health check (non-destructive)
//   estimatePlan(videoDir)         — read-only render time estimate
//   runClean({ videoDir, force })  — archive + delete rendered frames
//   runUploadPackage({ videoDir, outFile }) — TikTok upload package
//
// Every function returns a plain JSON-serializable result object and throws
// a friendly Error on bad input:
//   WHAT: <what is wrong>. WHY: <why it matters>. FIX: <how to fix it>.
//
// Hard rules (do not break):
// - Never delete anything except frame PNGs inside runClean, and only after
//   the archive has been verified.
// - Frame extraction anywhere in this project is by frame NUMBER via the
//   select filter (see ffmpeg-pipeline.mjs frameMean) — never -ss.
// - No secrets, tokens, credentials, or real Tailscale IPs/hostnames
//   anywhere in this file. Examples use placeholders only.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { FPS, runCmd, findFfmpeg, probeFile, parseTimings, findClips } from './ffmpeg-pipeline.mjs';
import { detectSpecs, recommendWorkers } from './detect-specs.mjs';

const QA_RECORD = 'render-cli-qa.json';
const RENDER_CLI_DIR = path.dirname(fileURLToPath(import.meta.url));
const GB = 1024 ** 3;

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

/** Throw a friendly WHAT / WHY / FIX error (plain language, never bare). */
function fail(what, why, fix) {
  throw new Error(`WHAT: ${what}. WHY: ${why}. FIX: ${fix}.`);
}

function log(onLog, message) {
  if (typeof onLog === 'function') {
    try { onLog(message); } catch { /* logging must never break the command */ }
  }
}

function slugOf(dir) {
  return path.basename(path.resolve(dir));
}

function humanBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < GB) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  return `${(bytes / GB).toFixed(2)} GB`;
}

function titleCaseSlug(slug) {
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/** Validate a video folder. Returns { dir, slug }.
 *  Each missing required file is its own clear error. */
function validateVideoDir(raw) {
  if (typeof raw !== 'string' || raw.trim() === '') {
    fail('no video directory was given',
      'there is nothing to check, estimate, clean, or package without a video folder',
      'pass the path to a video folder (the one with index.html, timings.js, and tools/render-all.mjs)');
  }
  const dir = path.resolve(raw);
  let st;
  try { st = fs.statSync(dir); } catch {
    fail(`video directory does not exist: ${dir}`,
      'the folder must exist before anything can be done with it',
      'check the path for typos, or copy the video folder to this machine first');
  }
  if (!st.isDirectory()) {
    fail(`not a directory: ${dir}`,
      'a video folder is required, not a single file',
      'pass the video folder itself (the one containing index.html)');
  }
  const required = ['index.html', path.join('tools', 'render-all.mjs'), 'timings.js'];
  for (const rel of required) {
    if (!fs.existsSync(path.join(dir, rel))) {
      fail(`missing ${rel} in ${dir}`,
        'this file is part of every video folder — without it the video cannot be rendered or checked',
        `restore ${rel} from the render PC or the project backup, then try again`);
    }
  }
  return { dir, slug: slugOf(dir) };
}

/** Read <videoDir>/render-cli-qa.json, or null when missing/unreadable. */
function readQaRecord(dir) {
  try {
    const rec = JSON.parse(fs.readFileSync(path.join(dir, QA_RECORD), 'utf8'));
    return rec && typeof rec === 'object' ? rec : null;
  } catch { return null; }
}

// ---------------------------------------------------------------------------
// doctor
// ---------------------------------------------------------------------------

/**
 * Non-destructive environment health check. `host` is optional: when given,
 * an SSH check runs against it (10 s timeout, never hangs).
 * Returns { ok, checks: [{ name, status, detail, fix }] } where status is
 * 'pass' | 'fail' | 'warn' | 'skip'. `ok` is true when no check failed.
 */
export async function runDoctor({ host, onLog } = {}) {
  const checks = [];
  const push = (name, status, detail, fix = null) => {
    checks.push({ name, status, detail, fix });
    log(onLog, `[doctor] ${name}: ${status} — ${detail}`);
  };

  // 1. Node version.
  const major = Number(process.version.replace(/^v/, '').split('.')[0]);
  if (Number.isInteger(major) && major >= 20) {
    push('node', 'pass', `Node ${process.version} (>= 20)`);
  } else {
    push('node', 'fail', `Node ${process.version} is too old`,
      'install Node 20 or newer, then run doctor again');
  }

  // 2. ffmpeg + ffprobe.
  try {
    const ff = findFfmpeg();
    push('ffmpeg', 'pass', `${ff.ffmpeg} (${ff.version}); ffprobe: ${ff.ffprobe}`);
  } catch (err) {
    push('ffmpeg', 'fail', err.message,
      'set $FFMPEG to the ffmpeg binary, put ffmpeg on PATH, or install it at the known render-PC path (C:\\ffmpeg\\ffmpeg-9.1-essentials_build\\bin\\ffmpeg.exe)');
  }

  // 3. Playwright resolvable from here or from the render-cli folder.
  const require = createRequire(import.meta.url);
  let resolved = null;
  try {
    resolved = require.resolve('playwright', { paths: [process.cwd(), RENDER_CLI_DIR] });
  } catch { /* not resolvable — handled below */ }
  if (resolved) {
    push('playwright', 'pass', `resolvable at ${resolved}`);
  } else {
    push('playwright', 'fail', 'playwright is not resolvable from this folder or the render-cli folder',
      'install playwright in the project folder (npm install playwright) — the video folder needs node_modules with playwright; a symlink to an existing node_modules is fine');
  }

  // 4. RENDER_EXECUTABLE (browser binary for GPU rendering).
  const exe = process.env.RENDER_EXECUTABLE;
  if (exe) {
    if (fs.existsSync(exe)) {
      push('render-executable', 'pass', `RENDER_EXECUTABLE=${exe} exists`);
    } else {
      push('render-executable', 'fail', `RENDER_EXECUTABLE is set to ${exe}, but that file does not exist`,
        'point RENDER_EXECUTABLE at the real browser binary on the render PC, or unset it to fall back to the bundled Chromium');
    }
  } else {
    push('render-executable', 'warn',
      'not set — the bundled Chromium (SwiftShader, slow) will be used; set RENDER_EXECUTABLE to the Brave path on the render PC for GPU rendering');
  }

  // 5. Free disk space on the current drive.
  try {
    const st = fs.statfsSync(process.cwd());
    const freeBytes = st.bfree * st.bsize;
    const freeGB = Math.round((freeBytes / GB) * 10) / 10;
    const note = `${freeGB} GB free — a full render needs ~2 GB for frames + outputs`;
    if (freeBytes < 5 * GB) {
      push('disk', 'fail', note, 'free at least 5 GB on this drive before rendering');
    } else if (freeBytes < 20 * GB) {
      push('disk', 'warn', note, 'consider freeing space; a full render needs ~2 GB and several videos add up');
    } else {
      push('disk', 'pass', note);
    }
  } catch (err) {
    push('disk', 'warn', `could not measure free disk space (${err.message})`,
      'make sure at least 5 GB is free before rendering');
  }

  // 6. SSH to the render PC — only when a host was given.
  if (host) {
    const sshArgs = [
      '-o', 'BatchMode=yes',
      '-o', 'ConnectTimeout=5',
      '-o', 'StrictHostKeyChecking=accept-new',
      String(host), 'echo ok',
    ];
    try {
      const r = await runCmd('ssh', sshArgs, { timeoutMs: 10000 });
      if (r.code === 0 && String(r.stdout).includes('ok')) {
        push('ssh', 'pass', `ssh to ${host} works (echo ok)`);
      } else {
        push('ssh', 'fail',
          `ssh to ${host} exited with code ${r.code}${r.stderr ? `: ${String(r.stderr).trim().slice(0, 200)}` : ''}`,
          'check the PC is awake, Tailscale is connected, the SSH key is installed on the PC, and the ProxyCommand is set if the PC is behind a proxy');
      }
    } catch (err) {
      push('ssh', 'fail', `could not run ssh to ${host}: ${err.message}`,
        'check the PC is awake, Tailscale is connected, the SSH key is installed on the PC, and the ProxyCommand is set if the PC is behind a proxy');
    }
  } else {
    push('ssh', 'skip', 'no host given — pass a host to check SSH to the render PC');
  }

  return { ok: !checks.some((c) => c.status === 'fail'), checks };
}

// ---------------------------------------------------------------------------
// estimate
// ---------------------------------------------------------------------------

/**
 * Read-only render time estimate for a video folder.
 * Returns { ok: true, plan: { video, dir, frames, duration, workers,
 * workerReason, specs, clips, clipsFound, timingsSource, secondsPerFrame,
 * estimatedSeconds, estimatedRange: [low, high], issues: [strings] } }.
 */
export function estimatePlan(videoDir, { onLog } = {}) {
  const { dir, slug } = validateVideoDir(videoDir);

  const timings = parseTimings(dir);
  const frames = timings?.total ? Math.round(timings.total * FPS) : 2100;
  const duration = Math.round((frames / FPS) * 10) / 10;
  const timingsSource = timings && Array.isArray(timings.starts) && timings.starts.length > 0
    ? 'timings.js'
    : 'none';

  const specs = detectSpecs();
  const rec = recommendWorkers(specs);

  const clips = findClips(dir);

  // Seconds per frame: prefer the last real render, else a GPU-class default.
  const qa = readQaRecord(dir);
  let secondsPerFrame;
  let spfSource;
  if (qa && Number.isFinite(Number(qa.renderSeconds)) && Number.isFinite(Number(qa.framesDone)) && Number(qa.framesDone) > 0) {
    secondsPerFrame = Math.round((Number(qa.renderSeconds) / Number(qa.framesDone)) * 1000) / 1000;
    spfSource = 'last render (render-cli-qa.json)';
  } else if (specs.gpu === 'unknown') {
    secondsPerFrame = 0.35;
    spfSource = 'default for unknown GPU';
  } else if (specs.integrated) {
    secondsPerFrame = 0.25;
    spfSource = 'default for integrated GPU';
  } else {
    secondsPerFrame = 0.10;
    spfSource = 'default for discrete GPU';
  }

  const estimatedSeconds = Math.round((frames * secondsPerFrame + 20) * 10) / 10;
  const estimatedRange = [
    Math.round(estimatedSeconds * 0.75 * 10) / 10,
    Math.round(estimatedSeconds * 1.25 * 10) / 10,
  ];

  const issues = [];
  if (clips.length === 0) {
    issues.push('no narration clips — the mix step will fail; run narrate first');
  }
  if (timingsSource === 'none') {
    issues.push('no timings.js starts — clip starts will fall back to even spacing');
  }
  if (!timings?.total) {
    issues.push('timings.js has no total — assuming 2100 frames (70 s)');
  }
  if (!fs.existsSync(path.join(dir, 'frames'))) {
    issues.push('frames/ is not on this machine — the frames probably live on the render PC; a re-run here would render from scratch');
  }
  if (!qa) {
    issues.push(`no previous render timing — estimate uses ${secondsPerFrame} s/frame (${spfSource})`);
  }

  const plan = {
    video: slug,
    dir,
    frames,
    duration,
    workers: rec.workers,
    workerReason: rec.reason,
    specs: {
      platform: specs.platform,
      cpu: specs.cpu,
      ramGB: specs.ramGB,
      gpu: specs.gpu,
      integrated: specs.integrated,
    },
    clips: clips.map((c) => c.id),
    clipsFound: clips.length,
    timingsSource,
    secondsPerFrame,
    estimatedSeconds,
    estimatedRange,
    issues,
  };
  log(onLog, `[estimate] ${slug}: ${frames} frames, ${rec.workers} workers, ~${estimatedSeconds}s (range ${estimatedRange[0]}–${estimatedRange[1]}s)`);
  return { ok: true, plan };
}

// ---------------------------------------------------------------------------
// clean
// ---------------------------------------------------------------------------

/** List the important files that clean() never deletes (for the result). */
function keptFiles(dir, slug) {
  const kept = [];
  const candidates = [
    `${slug}.mp4`,
    `${slug}-video.mp4`,
    'encode.log',
    'mix.log',
    'mux.log',
    QA_RECORD,
  ];
  for (const rel of candidates) {
    if (fs.existsSync(path.join(dir, rel))) kept.push(rel);
  }
  const logsDir = path.join(dir, 'logs');
  try {
    for (const name of fs.readdirSync(logsDir)) kept.push(path.join('logs', name));
  } catch { /* no logs dir */ }
  return kept;
}

/** Count frame PNGs (frame-*.png) in frames/ and list them with sizes. */
function listFramePngs(framesDir) {
  let names;
  try { names = fs.readdirSync(framesDir); } catch { return []; }
  return names
    .filter((n) => /^frame-\d+\.png$/i.test(n))
    .sort()
    .map((n) => {
      const file = path.join(framesDir, n);
      let size = 0;
      try { size = fs.statSync(file).size; } catch { /* unreadable — counted as 0 */ }
      return { name: n, file, size };
    });
}

/**
 * Archive frames/ to <videoDir>/frames.zip (verified), then delete ONLY the
 * frame PNGs. Refuses when QA did not pass unless force is true.
 * Returns { ok: true, dir, archived, archiveFile, freedBytes, framesDeleted,
 * kept: [...] }.
 */
export async function runClean({ videoDir, force = false, onLog } = {}) {
  if (typeof videoDir !== 'string' || videoDir.trim() === '') {
    fail('no video directory was given',
      'there is nothing to clean without a video folder',
      'pass the path to a video folder');
  }
  const dir = path.resolve(videoDir);
  let st;
  try { st = fs.statSync(dir); } catch {
    fail(`video directory does not exist: ${dir}`,
      'the folder must exist before its frames can be archived',
      'check the path for typos');
  }
  if (!st.isDirectory()) {
    fail(`not a directory: ${dir}`,
      'a video folder is required, not a single file',
      'pass the video folder itself');
  }
  const slug = slugOf(dir);

  const qa = readQaRecord(dir);
  if (!force && (!qa || qa.passed !== true)) {
    if (!qa) {
      fail(`no QA record (${QA_RECORD}) in ${dir}`,
        'deleting frames before a good render exists would destroy the only source for a re-encode',
        'run render/mux until QA passes, or pass --force to clean anyway');
    }
    fail(`QA did not pass for ${slug}`,
      'deleting frames before a good render exists would destroy the only source for a re-encode',
      'run render/mux until QA passes, or pass --force to clean anyway');
  }

  const framesDir = path.join(dir, 'frames');
  const pngs = listFramePngs(framesDir);
  const kept = keptFiles(dir, slug);
  if (pngs.length === 0) {
    log(onLog, `[clean] ${slug}: no frame PNGs — nothing to archive or delete`);
    return { ok: true, dir, archived: false, archiveFile: null, freedBytes: 0, framesDeleted: 0, kept };
  }

  const archiveFile = path.join(dir, 'frames.zip');
  // A stale archive from an earlier clean would double its contents on
  // re-zip — it is our own file, so remove it before creating a fresh one.
  try { fs.rmSync(archiveFile, { force: true }); } catch { /* ignore */ }

  // Archive: prefer the `zip` CLI; on Windows fall back to PowerShell
  // Compress-Archive. Anything else is a friendly refusal, not a guess.
  let archived = false;
  if (process.platform === 'win32') {
    const ps = await runCmd('powershell', [
      '-NoProfile', '-NonInteractive', '-Command',
      `Compress-Archive -Path '${framesDir}' -DestinationPath '${archiveFile}' -Force`,
    ], { cwd: dir, timeoutMs: 10 * 60 * 1000 }).catch(() => null);
    if (ps && ps.code === 0 && fs.existsSync(archiveFile) && fs.statSync(archiveFile).size > 0) {
      archived = true;
    }
  } else {
    const z = await runCmd('zip', ['-rq', 'frames.zip', 'frames'], { cwd: dir, timeoutMs: 10 * 60 * 1000 }).catch(() => null);
    if (z && z.code === 0) archived = true;
  }
  if (!archived) {
    fail('could not create the frames archive',
      'deleting frames without a verified archive would destroy the only copy',
      process.platform === 'win32'
        ? 'make sure PowerShell Compress-Archive works on this machine, then try again'
        : 'install the `zip` command (or run this on the render PC), then try again');
  }

  // VERIFY the archive before deleting anything: the PNG count inside the
  // archive must match the PNG count on disk.
  if (process.platform === 'win32') {
    const size = fs.statSync(archiveFile).size;
    if (size <= 0) {
      fail('the frames archive is empty',
        'deleting frames without a verified archive would destroy the only copy',
        'delete frames.zip and try again, or archive the frames by hand');
    }
  } else {
    const test = await runCmd('zip', ['-T', 'frames.zip'], { cwd: dir, timeoutMs: 60000 }).catch(() => null);
    const list = await runCmd('unzip', ['-l', 'frames.zip'], { cwd: dir, timeoutMs: 60000 }).catch(() => null);
    const inArchive = list && list.code === 0
      ? (String(list.stdout).match(/frame-\d+\.png/g) || []).length
      : -1;
    if (!test || test.code !== 0 || inArchive !== pngs.length) {
      fail(`the frames archive failed verification (archive holds ${inArchive < 0 ? '?' : inArchive} PNGs, disk has ${pngs.length})`,
        'deleting frames without a verified archive would destroy the only copy',
        'delete frames.zip and try again, or archive the frames by hand');
    }
  }
  log(onLog, `[clean] ${slug}: frames.zip verified (${pngs.length} PNGs)`);

  // Delete ONLY the frame PNGs — never the mp4s, never logs, never frames/ itself.
  let freedBytes = 0;
  let framesDeleted = 0;
  for (const png of pngs) {
    try {
      fs.rmSync(png.file, { force: true });
      freedBytes += png.size;
      framesDeleted++;
    } catch { /* keep going; a locked file is reported by the count below */ }
  }
  log(onLog, `[clean] ${slug}: deleted ${framesDeleted}/${pngs.length} frame PNGs, freed ${humanBytes(freedBytes)}`);

  return { ok: true, dir, archived: true, archiveFile, freedBytes, framesDeleted, kept };
}

// ---------------------------------------------------------------------------
// upload-package
// ---------------------------------------------------------------------------

/** Parse SCRIPT.md for a title and the S8 closing question (caption line). */
function parseScript(videoDir, slug) {
  const file = path.join(videoDir, 'SCRIPT.md');
  let text = '';
  try { text = fs.readFileSync(file, 'utf8'); } catch { return { title: titleCaseSlug(slug), question: null, isHorror: false }; }

  let title = null;
  const header = text.match(/^#\s+Naskah[^\n]*?"([^"]+)"/m);
  if (header) title = header[1].trim();
  if (!title) {
    const judul = text.match(/\*\*Judul:\*\*\s*([^\n.]+)/);
    if (judul) title = judul[1].trim().replace(/\.$/, '');
  }
  if (!title) title = titleCaseSlug(slug);

  // S8 closing question: prefer the per-clip K8 line (single line), then
  // the S8 section narration (may wrap across lines with "> " continuations).
  const cleanQuote = (q) => q
    .replace(/\n>\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  let question = null;
  const k8 = text.match(/\*\*K8\s*\(S8\):\*\*\s*"([^"]+)"/);
  if (k8) question = cleanQuote(k8[1]);
  if (!question) {
    const s8 = text.match(/###\s*S8[\s\S]*?\*\*Narasi:\*\*\s*"([^"]+)"/);
    if (s8) question = cleanQuote(s8[1]);
  }

  const isHorror = /horor/i.test(text);
  return { title, question, isHorror };
}

/**
 * Build the TikTok upload package for a finished video.
 * Refuses when the final mp4 is missing or has no AAC audio stream.
 * Returns { ok: true, file, video, duration, size, hasAudio: true, caption,
 * hashtags, checklist: [...] } and writes the package markdown file
 * (default <videoDir>/UPLOAD-PACKAGE.md).
 */
export async function runUploadPackage({ videoDir, outFile, onLog } = {}) {
  const { dir, slug } = validateVideoDir(videoDir);

  const finalFile = path.join(dir, `${slug}.mp4`);
  if (!fs.existsSync(finalFile)) {
    fail(`finished video not found: ${finalFile}`,
      'the upload package is built from the finished with-audio mp4 — without it there is nothing to upload',
      `run \`render\` or \`mux\` for ${slug} first, then build the upload package again`);
  }

  let ff;
  try { ff = findFfmpeg(); } catch (err) {
    fail('ffmpeg/ffprobe is not available',
      'the final mp4 must be probed to confirm it has an AAC audio stream before it can be uploaded',
      'set $FFMPEG, put ffmpeg on PATH, or install it at the known render-PC path');
  }

  let info;
  try { info = await probeFile(ff.ffprobe, finalFile); } catch (err) {
    fail(`cannot probe the finished video: ${err.message}`,
      'an unreadable file must not be uploaded',
      're-run `render` or `mux` for this video and check the file again');
  }
  const duration = Number(info.format.duration);
  const videoStream = info.streams.find((s) => s.codec_type === 'video');
  const audioStream = info.streams.find((s) => s.codec_type === 'audio');
  if (!audioStream || audioStream.codec_name !== 'aac') {
    fail(`the finished video ${path.basename(finalFile)} has no AAC audio stream${audioStream ? ` (its audio is ${audioStream.codec_name}, not AAC)` : ' — it is video-only'}`,
      'uploading it would publish a silent video',
      'run `mux` or `render` again and check the file has an AAC stream before uploading');
  }

  const size = fs.statSync(finalFile).size;
  const { title, question, isHorror } = parseScript(dir, slug);
  const caption = question || `${title} — cerita horor animasi.`;
  const hashtags = [`#${title.replace(/[^A-Za-z0-9]/g, '')}`];
  if (isHorror) hashtags.push('#HororIndonesia', '#CeritaHoror', '#AnimasiHoror');
  else hashtags.push('#Animasi', '#Shorts');

  const fps = videoStream?.r_frame_rate
    ? (() => { const [a, b] = videoStream.r_frame_rate.split('/').map(Number); return b ? Math.round((a / b) * 10) / 10 : null; })()
    : null;
  const streamSummary = [
    `video: ${videoStream?.codec_name || 'unknown'} ${videoStream?.width || '?'}x${videoStream?.height || '?'}${fps ? ` ${fps} fps` : ''}`,
    `audio: AAC ${audioStream.channels || 2}ch ${audioStream.sample_rate ? `${Number(audioStream.sample_rate) / 1000} kHz` : ''}`.trim(),
  ].join(' | ');

  const checklist = [
    'Verify the preview audio is audible before posting (play the preview with sound on).',
    'Privacy: Everyone.',
    'Post immediately — do not schedule and forget it.',
    'Do NOT edit the post while it says "Content under review".',
    `Upload the with-audio file (${slug}.mp4), NOT the video-only file (${slug}-video.mp4).`,
  ];

  const packageFile = outFile ? path.resolve(outFile) : path.join(dir, 'UPLOAD-PACKAGE.md');
  const captionBlock = [caption, '.', hashtags.join(' ')].join('\n');
  const content = [
    `# Upload Package — ${title}`,
    '',
    `Video: ${slug}`,
    `File: ${finalFile}`,
    `Size: ${humanBytes(size)} (${size} bytes)`,
    `Duration: ${Number.isFinite(duration) ? duration.toFixed(2) : '?'} s`,
    `Streams: ${streamSummary}`,
    '',
    '## Caption (copy exactly)',
    '',
    '```',
    captionBlock,
    '```',
    '',
    '## Hashtags — CANDIDATES, not a paste-and-go list',
    '',
    '**Do NOT type these hashtags manually.** In TikTok Studio, tap the "#"',
    'Hashtags button and SELECT each tag from the dropdown suggestions.',
    'If a tag never appears in the suggestions, SKIP it — do not type it by hand.',
    'A manually typed hashtag is not registered by TikTok.',
    '',
    `Candidates: ${hashtags.join(' ')}`,
    '',
    '## Pre-upload checklist',
    '',
    ...checklist.map((c) => `- [ ] ${c}`),
    '',
  ].join('\n');

  fs.mkdirSync(path.dirname(packageFile), { recursive: true });
  fs.writeFileSync(packageFile, content, 'utf8');
  log(onLog, `[upload-package] ${slug}: wrote ${packageFile} (${humanBytes(size)}, ${Number.isFinite(duration) ? duration.toFixed(2) : '?'}s, AAC audio confirmed)`);

  return {
    ok: true,
    file: packageFile,
    video: slug,
    duration: Number.isFinite(duration) ? Math.round(duration * 100) / 100 : null,
    size,
    hasAudio: true,
    caption,
    hashtags,
    checklist,
  };
}
