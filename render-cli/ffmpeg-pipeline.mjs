// ffmpeg-pipeline.mjs — ffmpeg helpers for render-cli: discovery, encode,
// audio mix, mux, QA. No CLI side effects on import. All commands are run
// by direct spawn (never through a shell, never piped through PowerShell —
// piping ffmpeg stderr through PowerShell triggers NativeCommandError).
//
// Proven shapes (do not improvise):
//   encode:  ffmpeg -y -framerate 30 -start_number 0 -i frames/frame-%04d.png
//              -frames:v N -t N/30 -c:v libx264 -pix_fmt yuv420p -crf 18
//              -preset medium <video-only>.mp4
//            NO -movflags +faststart, NO filter_complex (both corrupted
//            earlier encodes).
//   mix:     each clip k1..kN delayed to its scene start (adelay), mixed with
//              amix=inputs=N:normalize=0, then volume=1.4125 (+3 dB — amix
//              weakens audio ~3 dB even with normalize=0), apad to the full
//              duration, -ar 44100 -ac 2.
//   mux:     ffmpeg -y -i <video-only>.mp4 -i audio/vo-female/mix.wav -c:v copy
//              -c:a aac -b:a 192k -af apad=whole_dur=<duration> -t <duration>
//              <final>.mp4
//   QA:      full decode 0 errors; ffprobe duration/streams; audio sync
//            spot-checks; flash checked BY FRAME NUMBER (select filter,
//            never -ss); every frame file exists and > 10000 bytes.
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

export const FPS = 30;
export const RESUME_MIN_BYTES = 10000;
const WINDOWS_FFMPEG = 'C:\\ffmpeg\\ffmpeg-9.1-essentials_build\\bin\\ffmpeg.exe';

// ---------------------------------------------------------------------------
// Small process helpers
// ---------------------------------------------------------------------------

/** Run a command by direct spawn (no shell). Resolves { code, stdout, stderr }.
 *  If logFile is given, stdout+stderr are appended to it as well. Never throws
 *  on a non-zero exit; throws only if the process could not be spawned.
 *  With `binary: true`, stdout/stderr are Buffers (for raw video bytes);
 *  otherwise they are UTF-8 strings. */
export function runCmd(exe, args, { cwd, logFile, timeoutMs, binary } = {}) {
  return new Promise((resolve, reject) => {
    let logStream = null;
    if (logFile) {
      fs.mkdirSync(path.dirname(logFile), { recursive: true });
      logStream = fs.createWriteStream(logFile, { flags: 'a' });
      logStream.write(`$ ${exe} ${args.join(' ')}\n`);
    }
    const child = spawn(exe, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    const outChunks = [];
    const errChunks = [];
    let timer = null;
    if (timeoutMs) {
      timer = setTimeout(() => { try { child.kill('SIGKILL'); } catch { /* already gone */ } }, timeoutMs);
    }
    child.stdout.on('data', (d) => { outChunks.push(d); if (logStream) logStream.write(d); });
    child.stderr.on('data', (d) => { errChunks.push(d); if (logStream) logStream.write(d); });
    child.on('error', (err) => {
      if (timer) clearTimeout(timer);
      if (logStream) logStream.end();
      reject(new Error(`spawn failed: ${exe}: ${err.message}`));
    });
    child.on('close', (code) => {
      if (timer) clearTimeout(timer);
      if (logStream) logStream.end();
      const stdout = binary ? Buffer.concat(outChunks) : Buffer.concat(outChunks).toString('utf8');
      const stderr = binary ? Buffer.concat(errChunks) : Buffer.concat(errChunks).toString('utf8');
      resolve({ code: code ?? 1, stdout, stderr });
    });
  });
}

/** True if `exe` runs and prints a version line. */
function exeWorks(exe, versionArg = '-version') {
  try {
    execFileSync(exe, [versionArg], { encoding: 'utf8', timeout: 15000, stdio: ['ignore', 'pipe', 'ignore'] });
    return true;
  } catch { return false; }
}

// ---------------------------------------------------------------------------
// ffmpeg / ffprobe discovery
// ---------------------------------------------------------------------------

/** Find ffmpeg + ffprobe. Order: $FFMPEG env, `ffmpeg` on PATH, then the
 *  known render-PC path. ffprobe is taken from the same directory as ffmpeg
 *  when possible, else `ffprobe` on PATH. Returns { ffmpeg, ffprobe, version }.
 *  Throws a clear error when nothing usable is found. */
export function findFfmpeg() {
  const candidates = [];
  if (process.env.FFMPEG) candidates.push(process.env.FFMPEG);
  candidates.push('ffmpeg');
  if (fs.existsSync(WINDOWS_FFMPEG)) candidates.push(WINDOWS_FFMPEG);

  let ffmpeg = null;
  let version = null;
  for (const c of candidates) {
    try {
      const out = execFileSync(c, ['-version'], { encoding: 'utf8', timeout: 15000, stdio: ['ignore', 'pipe', 'ignore'] });
      ffmpeg = c;
      version = (out.split('\n')[0] || '').trim();
      break;
    } catch { /* try next candidate */ }
  }
  if (!ffmpeg) {
    throw new Error(
      'ffmpeg not found: set $FFMPEG, put ffmpeg on PATH, or install it at ' +
      WINDOWS_FFMPEG + ' (render PC).',
    );
  }

  // ffprobe: same directory as ffmpeg when ffmpeg is a path, else PATH.
  const probeCandidates = [];
  if (ffmpeg.includes('/') || ffmpeg.includes('\\')) {
    const dir = path.dirname(ffmpeg);
    const base = process.platform === 'win32' ? 'ffprobe.exe' : 'ffprobe';
    probeCandidates.push(path.join(dir, base));
  }
  probeCandidates.push(process.env.FFPROBE || 'ffprobe');
  let ffprobe = null;
  for (const c of probeCandidates) {
    if (exeWorks(c)) { ffprobe = c; break; }
  }
  if (!ffprobe) {
    throw new Error('ffprobe not found next to ffmpeg or on PATH — it ships with ffmpeg.');
  }
  return { ffmpeg, ffprobe, version };
}

/** ffprobe a media file. Returns { streams, format } or throws. */
export async function probeFile(ffprobe, file) {
  const r = await runCmd(ffprobe, ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]);
  if (r.code !== 0) throw new Error(`ffprobe failed on ${file}: ${r.stderr.trim().slice(0, 300)}`);
  return JSON.parse(r.stdout);
}

/** Duration of a media file in seconds (ffprobe format.duration). */
export async function fileDuration(ffprobe, file) {
  const info = await probeFile(ffprobe, file);
  return Number(info.format.duration);
}

/** Mean volume (dB) of a segment of an audio file, via volumedetect.
 *  Digital silence reports -inf — returned here as -91 dB, the convention
 *  used in earlier QA (a silent hold measures about -91 dB). */
export async function segmentMeanDb(ffmpeg, file, start, length) {
  const r = await runCmd(ffmpeg, ['-v', 'info', '-ss', String(start), '-t', String(length),
    '-i', file, '-af', 'volumedetect', '-f', 'null', '-']);
  const m = r.stderr.match(/mean_volume:\s*(-?\d+(?:\.\d+)?|-inf)\s*dB/);
  if (!m) return -91;
  if (m[1] === '-inf') return -91;
  return Number(m[1]);
}

/** Whole-file mean + max volume (dB) via volumedetect. */
export async function fileVolume(ffmpeg, file) {
  const r = await runCmd(ffmpeg, ['-v', 'info', '-i', file, '-af', 'volumedetect', '-f', 'null', '-']);
  const mean = r.stderr.match(/mean_volume:\s*(-?\d+(?:\.\d+)?|-inf)\s*dB/);
  const max = r.stderr.match(/max_volume:\s*(-?\d+(?:\.\d+)?|-inf)\s*dB/);
  return {
    meanDb: mean ? (mean[1] === '-inf' ? -91 : Number(mean[1])) : null,
    maxDb: max ? (max[1] === '-inf' ? -91 : Number(max[1])) : null,
  };
}

// ---------------------------------------------------------------------------
// Frame verification
// ---------------------------------------------------------------------------

/** Count frames in [start..end] that exist and are > RESUME_MIN_BYTES. */
export function verifyFrames(outDir, start, end) {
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

// ---------------------------------------------------------------------------
// Timings / clips
// ---------------------------------------------------------------------------

/** Parse a video folder's timings.js. The variable name differs per video
 *  (SD_TIMINGS, JK_TIMINGS, ...), so the `scenes: [...]` array is found by
 *  balanced-bracket scanning, not by name. Returns
 *  { total, starts: [narrStart...], ends: [narrEnd...] } or null. */
export function parseTimings(videoDir) {
  const file = path.join(videoDir, 'timings.js');
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch { return null; }
  const idx = text.indexOf('scenes:');
  if (idx < 0) return null;
  const open = text.indexOf('[', idx);
  if (open < 0) return null;
  let depth = 0;
  let end = -1;
  for (let i = open; i < text.length; i++) {
    const ch = text[i];
    if (ch === '[' || ch === '{') depth++;
    else if (ch === ']' || ch === '}') {
      depth--;
      if (depth === 0) { end = i + 1; break; }
    }
  }
  if (end < 0) return null;
  let scenes;
  try { scenes = JSON.parse(text.slice(open, end)); } catch { return null; }
  if (!Array.isArray(scenes) || scenes.length === 0) return null;
  const totalMatch = text.match(/total:\s*([0-9]+(?:\.[0-9]+)?)/);
  const total = totalMatch ? Number(totalMatch[1]) : null;
  const sorted = [...scenes].sort((a, b) => (a.start ?? 0) - (b.start ?? 0));
  return {
    total,
    starts: sorted.map((s) => Number(s.narrStart ?? s.start ?? 0)),
    ends: sorted.map((s) => Number(s.narrEnd ?? s.end ?? 0)),
  };
}

/** Find narration clips k1..kN.wav under <video-dir>/audio (vo-female first,
 *  then any subfolder, then audio/ itself). Returns sorted [{id, file, num}]
 *  or an empty array. */
export function findClips(videoDir) {
  const audioDir = path.join(videoDir, 'audio');
  const dirs = [];
  const voFemale = path.join(audioDir, 'vo-female');
  if (fs.existsSync(voFemale)) dirs.push(voFemale);
  try {
    for (const e of fs.readdirSync(audioDir, { withFileTypes: true })) {
      if (e.isDirectory() && path.join(audioDir, e.name) !== voFemale) dirs.push(path.join(audioDir, e.name));
    }
  } catch { /* no audio dir */ }
  dirs.push(audioDir);
  const found = new Map();
  for (const d of dirs) {
    let entries = [];
    try { entries = fs.readdirSync(d); } catch { continue; }
    for (const name of entries) {
      const m = name.match(/^k(\d+)\.wav$/i);
      if (m) found.set(Number(m[1]), { id: `k${Number(m[1])}`, file: path.join(d, name), num: Number(m[1]) });
    }
    if (found.size > 0) break; // first directory that has clips wins
  }
  return [...found.values()].sort((a, b) => a.num - b.num);
}

/** Read a manifest.json next to the clips (durations per clip) if present. */
export function readManifest(videoDir, clips) {
  if (clips.length === 0) return null;
  const dir = path.dirname(clips[0].file);
  const file = path.join(dir, 'manifest.json');
  try {
    const m = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (Array.isArray(m.clips)) return m;
  } catch { /* no usable manifest */ }
  return null;
}

/** Compute the start second of each clip.
 *  1) timings.js scene narrStarts (primary — the scene start IS the clip start).
 *  2) per-clip start fields in the manifest, if present.
 *  3) even spacing across the video duration.
 *  Returns { starts, ends, source }. `ends` is narrEnd when timings exist,
 *  else start + clip duration (from ffprobe) or start + even spacing. */
export async function computeClipStarts(ffprobe, videoDir, clips, duration) {
  const timings = parseTimings(videoDir);
  if (timings && timings.starts.length >= clips.length) {
    return {
      starts: clips.map((_, i) => timings.starts[i]),
      ends: clips.map((_, i) => timings.ends[i]),
      source: 'timings.js',
      total: timings.total,
    };
  }
  const manifest = readManifest(videoDir, clips);
  if (manifest) {
    const byId = new Map(manifest.clips.map((c) => [String(c.id).toLowerCase(), c]));
    const starts = clips.map((c) => {
      const m = byId.get(c.id.toLowerCase());
      const s = m ? (m.start ?? m.start_s ?? m.narrStart) : undefined;
      return s === undefined ? null : Number(s);
    });
    if (starts.every((s) => s !== null && Number.isFinite(s))) {
      const ends = await Promise.all(clips.map(async (c, i) => {
        const m = byId.get(c.id.toLowerCase());
        const d = m && Number.isFinite(Number(m.duration_s)) ? Number(m.duration_s) : await fileDuration(ffprobe, c.file);
        return starts[i] + d;
      }));
      return { starts, ends, source: 'manifest.json', total: timings?.total ?? null };
    }
  }
  const starts = clips.map((_, i) => (i * duration) / clips.length);
  const ends = await Promise.all(clips.map(async (c, i) => {
    let d = duration / clips.length;
    try { d = await fileDuration(ffprobe, c.file); } catch { /* keep even spacing */ }
    return starts[i] + d;
  }));
  return { starts, ends, source: 'even-spacing', total: timings?.total ?? null };
}

// ---------------------------------------------------------------------------
// Encode / mix / mux
// ---------------------------------------------------------------------------

/** Encode frames to a video-only mp4 with the proven shape. */
export async function encodeVideo({ ffmpeg, videoDir, frames, outFile }) {
  const logFile = path.join(videoDir, 'encode.log');
  const framesDir = path.join(videoDir, 'frames');
  const args = ['-y', '-framerate', String(FPS), '-start_number', '0',
    '-i', path.join(framesDir, 'frame-%04d.png'),
    '-frames:v', String(frames), '-t', String(frames / FPS),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', outFile];
  const t0 = Date.now();
  let code;
  try {
    ({ code } = await runCmd(ffmpeg, args, { cwd: videoDir, logFile }));
  } catch (err) {
    return { ok: false, outFile: null, logFile, error: err.message };
  }
  const seconds = Math.round(((Date.now() - t0) / 1000) * 10) / 10;
  if (code === 0 && fs.existsSync(outFile)) return { ok: true, outFile, logFile, seconds };
  return { ok: false, outFile: null, logFile, seconds, error: `ffmpeg exited with code ${code}` };
}

/** Build the audio mix from narration clips.
 *  Clips whose start is at/after the video duration are skipped (this is
 *  what makes a short test render work: a 1.0 s test only uses k1).
 *  Output: mix.wav next to the clips (audio/vo-female/mix.wav), at the full
 *  video duration (silence in the holds).
 *  Returns { ok, outFile, logFile, seconds, skipped, starts, source, error? }. */
export async function buildMix({ ffmpeg, ffprobe, videoDir, clips, starts, ends, source, duration }) {
  const outFile = path.join(path.dirname(clips[0].file), 'mix.wav');
  const logFile = path.join(videoDir, 'mix.log');
  const kept = [];
  const skipped = [];
  clips.forEach((clip, i) => {
    if (starts[i] < duration) kept.push({ clip, start: starts[i] });
    else skipped.push(clip.id);
  });
  if (kept.length === 0) {
    return { ok: false, outFile: null, logFile, error: 'no narration clip starts before the end of the video' };
  }
  const inputs = [];
  const filterParts = [];
  kept.forEach(({ clip, start }, i) => {
    inputs.push('-i', clip.file);
    filterParts.push(`[${i}]adelay=${Math.round(start * 1000)}|${Math.round(start * 1000)}[a${i}]`);
  });
  const mixInputs = kept.map((_, i) => `[a${i}]`).join('');
  filterParts.push(`${mixInputs}amix=inputs=${kept.length}:normalize=0,volume=1.4125,apad=whole_dur=${duration}[a]`);
  const args = ['-y', ...inputs,
    '-filter_complex', filterParts.join(';'),
    '-map', '[a]', '-t', String(duration), '-ar', '44100', '-ac', '2', outFile];
  const t0 = Date.now();
  let code;
  try {
    ({ code } = await runCmd(ffmpeg, args, { cwd: videoDir, logFile }));
  } catch (err) {
    return { ok: false, outFile: null, logFile, error: err.message, skipped, starts, source };
  }
  const seconds = Math.round(((Date.now() - t0) / 1000) * 10) / 10;
  if (code === 0 && fs.existsSync(outFile)) {
    return { ok: true, outFile, logFile, seconds, skipped, starts, source };
  }
  return { ok: false, outFile: null, logFile, seconds, error: `ffmpeg exited with code ${code}`, skipped, starts, source };
}

/** Verify a built mix: duration, mean/max level, no clipping. */
export async function verifyMix({ ffmpeg, ffprobe, mixFile, duration }) {
  const checks = [];
  let dur = null;
  try { dur = await fileDuration(ffprobe, mixFile); } catch (err) {
    return { ok: false, checks: [{ name: 'mix-duration', status: 'fail', detail: `ffprobe failed: ${err.message}` }] };
  }
  checks.push({
    name: 'mix-duration',
    status: Math.abs(dur - duration) <= 0.05 ? 'pass' : 'fail',
    detail: `${dur.toFixed(2)}s vs expected ${duration.toFixed(2)}s`,
  });
  const vol = await fileVolume(ffmpeg, mixFile);
  checks.push({
    name: 'mix-level-mean',
    status: vol.meanDb !== null && vol.meanDb >= -25 && vol.meanDb <= -10 ? 'pass' : 'fail',
    detail: vol.meanDb === null ? 'could not measure' : `mean ${vol.meanDb} dB (expected about -17 to -18 dB)`,
  });
  checks.push({
    name: 'mix-level-max',
    status: vol.maxDb !== null && vol.maxDb >= -6 && vol.maxDb <= -0.1 ? 'pass' : 'fail',
    detail: vol.maxDb === null ? 'could not measure' : `max ${vol.maxDb} dB (expected about -1.5 to -2.0 dB)`,
  });
  checks.push({
    name: 'mix-no-clipping',
    status: vol.maxDb !== null && vol.maxDb < -0.05 ? 'pass' : 'fail',
    detail: vol.maxDb === null ? 'could not measure' : `max ${vol.maxDb} dB`,
  });
  return { ok: checks.every((c) => c.status === 'pass'), checks, meanDb: vol.meanDb, maxDb: vol.maxDb, duration: dur };
}

/** Mux video-only + mix into the finished mp4.
 *  Refuses when the "video-only" file already has an audio stream — muxing
 *  audio onto audio is never correct; re-encode from frames instead. */
export async function muxVideo({ ffmpeg, ffprobe, videoOnly, mixFile, duration, outFile, videoDir }) {
  const logFile = path.join(videoDir, 'mux.log');
  let info;
  try { info = await probeFile(ffprobe, videoOnly); } catch (err) {
    return { ok: false, outFile: null, logFile, error: `cannot probe video-only file: ${err.message}` };
  }
  if (info.streams.some((s) => s.codec_type === 'audio')) {
    return {
      ok: false, outFile: null, logFile, needsReencode: true,
      error: 'video-only file already has an audio stream — re-encode from frames instead of muxing audio onto audio',
    };
  }
  const args = ['-y', '-i', videoOnly, '-i', mixFile,
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
    '-af', `apad=whole_dur=${duration}`, '-t', String(duration), outFile];
  const t0 = Date.now();
  let code;
  try {
    ({ code } = await runCmd(ffmpeg, args, { cwd: videoDir, logFile }));
  } catch (err) {
    return { ok: false, outFile: null, logFile, error: err.message };
  }
  const seconds = Math.round(((Date.now() - t0) / 1000) * 10) / 10;
  if (code === 0 && fs.existsSync(outFile)) return { ok: true, outFile, logFile, seconds };
  return { ok: false, outFile: null, logFile, seconds, error: `ffmpeg exited with code ${code}` };
}

// ---------------------------------------------------------------------------
// QA
// ---------------------------------------------------------------------------

/** Mean brightness (0-255) of one frame by number, via the select filter
 *  (never -ss — ffmpeg -ss picks the NEXT frame, not the requested one).
 *  The frame is downscaled to 1x1, whose single pixel is the area average. */
export async function frameMean(ffmpeg, videoFile, frameNumber, tmpDir) {
  const png = path.join(tmpDir, `qa-frame-${frameNumber}.png`);
  // NOTE (2026-12-04, Radio Tua): `-vsync 0` was REMOVED in ffmpeg 9 — the
  // same mode is now `-fps_mode passthrough` (works on ffmpeg 7+ and 8.x
  // too). The old form fails on the render PC's ffmpeg 9.1 with
  // "Unrecognized option 'vsync'", so flash extraction returned null and
  // the flash-blackout QA check failed. `-fps_mode` is an OUTPUT option:
  // it goes after -i, never before it.
  const ex = await runCmd(ffmpeg, ['-y', '-v', 'error', '-i', videoFile,
    '-vf', `select='eq(n\\,${frameNumber})'`, '-fps_mode', 'passthrough', '-frames:v', '1', png]);
  if (ex.code !== 0 || !fs.existsSync(png)) {
    return { mean: null, error: (ex.stderr || '').trim().slice(0, 200) || `ffmpeg exited with code ${ex.code}` };
  }
  const px = await runCmd(ffmpeg, ['-v', 'error', '-i', png,
    '-vf', 'scale=1:1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { binary: true });
  if (px.code !== 0 || px.stdout.length < 3) {
    return { mean: null, error: (px.stderr || '').trim().slice(0, 200) || 'could not read extracted frame pixels' };
  }
  const buf = px.stdout;
  return { mean: Math.round(((buf[0] + buf[1] + buf[2]) / 3) * 10) / 10, error: null };
}

/** Full QA on a finished mp4. Returns { passed, checks: [...] }.
 *  Every check is pass/fail/skip with a human-readable detail.
 *  `checkFrames` (default true) verifies every frame file exists locally;
 *  the `mux` command passes false because the frames may live on the render
 *  PC while only the video-only file was brought back — the mux output is
 *  still fully checkable from the final mp4 + mix. */
export async function runQA({ ffmpeg, ffprobe, videoDir, finalFile, frames, duration, clips, starts, ends, mixFile, checkFrames = true }) {
  const checks = [];
  const tmpDir = path.join(videoDir, 'qa-tmp');
  fs.mkdirSync(tmpDir, { recursive: true });

  // 1. Frames complete.
  if (checkFrames) {
    const v = verifyFrames(path.join(videoDir, 'frames'), 0, frames - 1);
    checks.push({
      name: 'frames-complete',
      status: v.ok === v.total ? 'pass' : 'fail',
      detail: v.ok === v.total
        ? `${v.ok}/${v.total} frames present, all > ${RESUME_MIN_BYTES} bytes`
        : `${v.ok}/${v.total} frames present; missing/small first: ${v.missing.join(', ')}`,
    });
  } else {
    checks.push({
      name: 'frames-complete',
      status: 'skip',
      detail: 'frames live on the render PC, not here — the video-only file was provided instead',
    });
  }

  // 2. Full decode, 0 errors.
  const dec = await runCmd(ffmpeg, ['-v', 'error', '-i', finalFile, '-f', 'null', '-']);
  const decOut = (dec.stdout + dec.stderr).trim();
  checks.push({
    name: 'decode-clean',
    status: dec.code === 0 && decOut === '' ? 'pass' : 'fail',
    detail: dec.code === 0 && decOut === '' ? '0 errors' : (decOut.slice(0, 300) || `ffmpeg exited with code ${dec.code}`),
  });

  // 3. Streams: duration, video 1080x1920 30fps h264, audio AAC present.
  let info = null;
  try { info = await probeFile(ffprobe, finalFile); } catch (err) {
    checks.push({ name: 'streams', status: 'fail', detail: `ffprobe failed: ${err.message}` });
  }
  if (info) {
    const dur = Number(info.format.duration);
    const vid = info.streams.find((s) => s.codec_type === 'video');
    const aud = info.streams.find((s) => s.codec_type === 'audio');
    const fps = vid ? evalFps(vid) : null;
    const problems = [];
    if (Math.abs(dur - duration) > 0.05) problems.push(`duration ${dur.toFixed(2)}s vs expected ${duration.toFixed(2)}s`);
    if (!vid || vid.codec_name !== 'h264') problems.push('video is not h264');
    if (!vid || vid.width !== 1080 || vid.height !== 1920) problems.push(`resolution ${vid ? `${vid.width}x${vid.height}` : 'unknown'} vs 1080x1920`);
    if (fps === null || Math.abs(fps - 30) > 0.5) problems.push(`fps ${fps ?? 'unknown'} vs 30`);
    if (!aud || aud.codec_name !== 'aac') problems.push('no AAC audio stream');
    checks.push({
      name: 'streams',
      status: problems.length === 0 ? 'pass' : 'fail',
      detail: problems.length === 0
        ? `${dur.toFixed(2)}s, h264 1080x1920 ${fps} fps, AAC audio present`
        : problems.join('; '),
    });
  }

  // 4. Mix verification (only when a mix file was built/used).
  if (mixFile && fs.existsSync(mixFile)) {
    const mv = await verifyMix({ ffmpeg, ffprobe, mixFile, duration });
    for (const c of mv.checks) checks.push(c);
  } else {
    checks.push({ name: 'mix-duration', status: 'skip', detail: 'no mix file' });
  }

  // 5. Audio sync spot-checks: speech at each clip start, silence in the
  //    middle of the longest hold.
  if (mixFile && fs.existsSync(mixFile) && clips.length > 0) {
    for (let i = 0; i < clips.length; i++) {
      const s = starts[i];
      if (s >= duration - 0.2) continue; // clip starts (almost) past the end
      const winStart = Math.min(s + 0.1, duration - 0.5);
      // 2.0s window, not 1.0s: F5TTS clips can start with up to ~1s of
      // leading silence/breath (Radio Tua k7: 0.77s silence at 0.11–0.88s),
      // so a 1.0s window false-fails an otherwise healthy clip. A 2.0s
      // window still fails a truly silent/missing clip.
      const winLen = Math.min(2.0, duration - winStart);
      if (winLen < 0.3) continue;
      const db = await segmentMeanDb(ffmpeg, mixFile, winStart, winLen);
      checks.push({
        name: `audio-sync-${clips[i].id}-start`,
        status: db > -30 ? 'pass' : 'fail',
        detail: `${clips[i].id} at ${s.toFixed(2)}s: mean ${db} dB (speech expected, > -30 dB)`,
      });
    }
    // Longest hold: largest gap between a clip end and the next clip start
    // (or the video end), inside [0, duration].
    let best = null;
    for (let i = 0; i < clips.length; i++) {
      const end = Math.min(ends[i], duration);
      const next = i + 1 < clips.length ? Math.min(starts[i + 1], duration) : duration;
      const gap = next - end;
      if (gap > 0 && (!best || gap > best.gap)) best = { gap, mid: end + gap / 2 };
    }
    if (best && best.gap >= 1.0) {
      const winLen = Math.min(1.0, best.gap);
      const db = await segmentMeanDb(ffmpeg, mixFile, Math.max(0, best.mid - winLen / 2), winLen);
      checks.push({
        name: 'audio-sync-longest-hold',
        status: db < -60 ? 'pass' : 'fail',
        detail: `hold of ${best.gap.toFixed(2)}s at ${best.mid.toFixed(2)}s: mean ${db} dB (near-silence expected, < -60 dB)`,
      });
    } else {
      checks.push({ name: 'audio-sync-longest-hold', status: 'skip', detail: 'no hold of 1.0s or longer inside the video' });
    }
  } else {
    checks.push({ name: 'audio-sync', status: 'skip', detail: 'no mix file or no clips' });
  }

  // 6. Flash + blackout, BY FRAME NUMBER (never -ss).
  //    Flash at (duration - 0.55s), blackout from (duration - 0.5s).
  if (frames < 100) {
    checks.push({
      name: 'flash-blackout',
      status: 'skip',
      detail: `flash check skipped: only ${frames} frames (short test) — the flash lives near the end of a full-length video`,
    });
  } else {
    const flashFrame = Math.round((duration - 0.55) * FPS);
    const blackFrame = Math.round((duration - 0.5) * FPS);
    const flash = await frameMean(ffmpeg, finalFile, flashFrame, tmpDir);
    const black = await frameMean(ffmpeg, finalFile, blackFrame, tmpDir);
    checks.push({
      name: 'flash-blackout',
      status: flash.mean !== null && black.mean !== null && flash.mean > 240 && black.mean < 10 ? 'pass' : 'fail',
      detail: flash.mean === null || black.mean === null
        ? `could not extract flash/blackout frames${flash.error ? ` (flash: ${flash.error})` : ''}${black.error ? ` (blackout: ${black.error})` : ''}`
        : `frame ${flashFrame} mean ${flash.mean} (white expected, > 240); frame ${blackFrame} mean ${black.mean} (black expected, < 10)`,
    });
  }

  // Clean up extracted QA frames.
  try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* leave them */ }

  return { passed: checks.every((c) => c.status !== 'fail'), checks };
}

/** Parse an r_frame_rate string like "30/1" into a number. */
function evalFps(stream) {
  const r = stream.r_frame_rate || stream.avg_frame_rate;
  if (!r) return null;
  const [a, b] = r.split('/').map(Number);
  if (!a || !b) return null;
  return a / b;
}
