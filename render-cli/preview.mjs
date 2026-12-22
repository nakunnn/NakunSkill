// preview.mjs — `preview` and `thumb` commands for render-cli.
//
// preview: captures one frame per scene at scene start + 0.3s and one at the
//   scene middle (2 frames per scene), then builds a contact-sheet montage
//   with ffmpeg. The frames come from the live canvas engine (index.html),
//   so the agent can eyeball composition, framing and staging before a full
//   render — a single frame per scene costs seconds, a full render minutes.
// thumb: extracts 3 stills from the FINISHED mp4 (hook / twist / climax)
//   for checking the video's key moments without re-rendering anything.
//
// Both commands return a plain JSON-serializable result object and throw a
// friendly WHAT/WHY/FIX Error on bad input. No console output in this module
// (the parent CLI prints progress).
//
// Frame extraction/checks are always BY FRAME NUMBER (select filter), never
// -ss — ffmpeg -ss picks the NEXT frame, not the requested one.
//
// No new npm dependencies: node builtins + ffmpeg-pipeline helpers only.
import fs from 'node:fs';
import path from 'node:path';
import { FPS, runCmd, findFfmpeg, fileDuration, parseTimings } from './ffmpeg-pipeline.mjs';

export const PREVIEW_MIN_BYTES = 10000;
const DEFAULT_PORT = 8199;
const CAPTURE_TIMEOUT_MS = 300000;

// ---------------------------------------------------------------------------
// Friendly errors
// ---------------------------------------------------------------------------

/** Throw `new Error('WHAT: ... WHY: ... FIX: ...')` — plain language, never
 *  a bare "missing file". */
function friendly(what, why, fix) {
  return new Error(`WHAT: ${what}. WHY: ${why}. FIX: ${fix}.`);
}

// ---------------------------------------------------------------------------
// Shared validation / parsing
// ---------------------------------------------------------------------------

/** Resolve + validate a video folder. Returns { dir, slug }. */
function resolveVideoDir(videoDir) {
  if (!videoDir || typeof videoDir !== 'string') {
    throw friendly(
      'no video folder given',
      'preview and thumb need a video folder to work on',
      'pass a video folder path, e.g. a folder containing index.html and timings.js',
    );
  }
  const dir = path.resolve(videoDir);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    throw friendly(
      `video folder not found: ${dir}`,
      'there is nothing to preview without a video folder',
      'check the path and try again',
    );
  }
  return { dir, slug: path.basename(dir) };
}

/** Check the files a preview needs, with a friendly error per missing file. */
function requirePreviewFiles(dir) {
  const needed = [
    {
      file: 'index.html',
      why: 'the canvas engine lives in index.html — without it there is nothing to capture frames from',
      fix: 'run `init` for a fresh template, or point preview at a folder that has index.html',
    },
    {
      file: 'timings.js',
      why: 'preview needs the scene starts from timings.js to know which frames to capture',
      fix: 'check timings.js exists in the video folder, or run `init` for a fresh template',
    },
    {
      file: path.join('tools', 'render-all.mjs'),
      why: 'the capture step mirrors the render harness in tools/render-all.mjs',
      fix: 'check tools/render-all.mjs exists in the video folder, or run `init` for a fresh template',
    },
  ];
  for (const { file, why, fix } of needed) {
    if (!fs.existsSync(path.join(dir, file))) {
      throw friendly(`${file} is missing from ${dir}`, why, fix);
    }
  }
}

/** Parse the full scenes array from timings.js (id, start, end, narrStart,
 *  narrEnd per scene). parseTimings() only returns starts/ends, so the scene
 *  ids and boundaries are read here with the same balanced-bracket scan.
 *  Returns sorted scenes, or null when timings.js has no readable scenes. */
function parseScenes(videoDir) {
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
  return [...scenes]
    .sort((a, b) => (a.start ?? 0) - (b.start ?? 0))
    .map((s, i) => ({
      id: String(s.id ?? `S${i + 1}`),
      start: Number(s.start ?? 0),
      end: Number(s.end ?? s.start ?? 0),
      narrStart: Number(s.narrStart ?? s.start ?? 0),
      narrEnd: Number(s.narrEnd ?? s.end ?? s.start ?? 0),
    }));
}

/** Validate timings for preview: parseTimings() must find at least 1 scene.
 *  Returns { timings, scenes, total }. */
function loadTimings(videoDir) {
  const timings = parseTimings(videoDir);
  const scenes = parseScenes(videoDir);
  if (!timings || !scenes || scenes.length === 0) {
    throw friendly(
      'timings.js has no readable scenes array',
      'preview needs scene starts to know which frames to capture',
      'check timings.js defines window.<SLUG>_TIMINGS with a scenes array, or run `init` for a fresh template',
    );
  }
  return { timings, scenes, total: timings.total ?? scenes[scenes.length - 1].end };
}

// ---------------------------------------------------------------------------
// Capture script (written temporarily into <videoDir>/tools/, deleted after)
// ---------------------------------------------------------------------------

/** Temporary capture script, mirroring tools/render-all.mjs: serve the
 *  project over HTTP, launch chromium, wait for window.__ready, fail with
 *  the engine's window.__error if set, then for each requested time call
 *  renderAtTime(t) and save canvas #cv toDataURL as a PNG.
 *  Usage: node tools/preview-frames.mjs <port> <outDir> <t=file,t=file,...>
 *  (cwd = video folder, so `import 'playwright'` resolves from the video's
 *  node_modules, exactly like render-all.mjs). */
const CAPTURE_SCRIPT = `// Temporary capture script written by preview.mjs — deleted after the run.
// Mirrors tools/render-all.mjs (same HTTP server, same chromium launch).
import { chromium } from 'playwright';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const port = parseInt(process.argv[2] || '8199', 10);
const outDir = process.argv[3];
const pairs = (process.argv[4] || '').split(',').filter(Boolean).map((p) => {
  const eq = p.indexOf('=');
  return { t: Number(p.slice(0, eq)), file: p.slice(eq + 1) };
});
if (!outDir || pairs.length === 0) {
  console.error('usage: node tools/preview-frames.mjs <port> <outDir> <t=file,...>');
  process.exit(2);
}
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
fs.mkdirSync(outDir, { recursive: true });

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const filePath = path.join(projectRoot, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(projectRoot) || !fs.existsSync(filePath)) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});
try {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
} catch (err) {
  console.error('PREVIEW CAPTURE FAILED: could not serve the project on port ' + port + ': ' + err.message);
  process.exit(1);
}

const useGpu = process.env.RENDER_GPU === '1';
let browser;
try {
  browser = await chromium.launch({
    ...(process.env.RENDER_EXECUTABLE ? { executablePath: process.env.RENDER_EXECUTABLE } : {}),
    args: useGpu
      ? ['--no-sandbox']
      : ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
} catch (err) {
  console.error('PREVIEW CAPTURE FAILED: could not launch the browser: ' + err.message);
  server.close();
  process.exit(1);
}
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', (e) => console.error('[pageerror]', e.message));
try {
  await page.goto('http://127.0.0.1:' + port + '/index.html', { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => window.__ready === true, undefined, { timeout: 120000 });
} catch (err) {
  console.error('PREVIEW CAPTURE FAILED: engine did not become ready: ' + err.message);
  await browser.close();
  server.close();
  process.exit(1);
}
const err = await page.evaluate(() => window.__error || null);
if (err) {
  console.error('PREVIEW CAPTURE FAILED: engine error: ' + err);
  await browser.close();
  server.close();
  process.exit(1);
}
await page.evaluate(() => {
  const cv = document.getElementById('cv');
  window.__captureFrame = (t) => {
    window.renderAtTime(t);
    return cv.toDataURL('image/png');
  };
});
for (const { t, file } of pairs) {
  const dataUrl = await page.evaluate((tt) => window.__captureFrame(tt), t);
  fs.writeFileSync(path.join(outDir, file), Buffer.from(dataUrl.split(',')[1], 'base64'));
}
await browser.close();
server.close();
`;

// ---------------------------------------------------------------------------
// preview
// ---------------------------------------------------------------------------

/** Capture 2 frames per scene (scene start + 0.3s, and the scene middle),
 *  build a contact-sheet montage with ffmpeg, and write preview.json.
 *  Returns { ok, video, dir, outDir, frames, montage, montageFile,
 *  montageNote? }. Frames whose PNG is <= 10000 bytes are kept in the result
 *  with a `warning` flag — a tiny PNG usually means a blank/black frame. */
export async function runPreview({ videoDir, outDir, port } = {}) {
  const { dir, slug } = resolveVideoDir(videoDir);
  requirePreviewFiles(dir);
  const { scenes, total } = loadTimings(dir);

  const out = path.resolve(outDir || path.join(dir, 'preview'));
  fs.mkdirSync(out, { recursive: true });
  const usedPort = Number.isFinite(Number(port)) ? Number(port) : DEFAULT_PORT;

  // 2 frames per scene: start + 0.3s (just inside the scene, past any
  // cut), and the middle (the scene at its most settled).
  const wanted = [];
  for (const scene of scenes) {
    const startT = Math.min(scene.start + 0.3, total);
    const midT = Math.min((scene.start + scene.end) / 2, total);
    wanted.push({ scene: scene.id, label: 'start', time: Math.round(startT * 100) / 100, file: `frame-${scene.id}-start.png` });
    wanted.push({ scene: scene.id, label: 'mid', time: Math.round(midT * 100) / 100, file: `frame-${scene.id}-mid.png` });
  }

  // Single browser launch for all frames: write a temporary capture script
  // into the video's tools/ (so playwright resolves from its node_modules),
  // run it, then delete it — even on failure.
  const scriptPath = path.join(dir, 'tools', 'preview-frames.mjs');
  fs.writeFileSync(scriptPath, CAPTURE_SCRIPT);
  try {
    const spec = wanted.map((w) => `${w.time}=${w.file}`).join(',');
    const r = await runCmd('node', ['tools/preview-frames.mjs', String(usedPort), out, spec], {
      cwd: dir,
      timeoutMs: CAPTURE_TIMEOUT_MS,
    });
    if (r.code !== 0) {
      const detail = (r.stderr || r.stdout || '').trim().split('\n').slice(-3).join(' ').slice(0, 400);
      throw friendly(
        `frame capture failed (exit code ${r.code})${detail ? `: ${detail}` : ''}`,
        'preview needs the canvas engine to render frames, and the capture step did not finish',
        'check the engine in index.html renders without errors, then try preview again',
      );
    }
  } finally {
    try { fs.rmSync(scriptPath, { force: true }); } catch { /* already gone */ }
  }

  const frames = [];
  for (const w of wanted) {
    const file = path.join(out, w.file);
    let size = 0;
    try { size = fs.statSync(file).size; } catch {
      throw friendly(
        `captured frame is missing: ${w.file}`,
        'the capture step reported success but the frame file is not on disk',
        'try preview again; if it keeps happening, check the engine renders that scene without errors',
      );
    }
    const entry = { scene: w.scene, label: w.label, time: w.time, file };
    if (size <= PREVIEW_MIN_BYTES) {
      entry.warning = `tiny PNG (${size} bytes, expected > ${PREVIEW_MIN_BYTES}) — likely a blank/black frame`;
    }
    frames.push(entry);
  }

  // Contact-sheet montage: scale each frame to 270x480 and tile them.
  // ffmpeg is nice-to-have here — a missing ffmpeg must not fail the preview.
  let montage = false;
  let montageFile = null;
  let montageNote = null;
  const montagePath = path.join(out, 'montage.png');
  try {
    const { ffmpeg } = findFfmpeg();
    const cols = Math.ceil(Math.sqrt(frames.length));
    const rows = Math.ceil(frames.length / cols);
    const args = [];
    for (const f of frames) args.push('-i', f.file);
    // tile takes a single stream, so scale each frame, concat them into one
    // stream in order, then tile that stream into a cols x rows grid.
    const scaleParts = frames.map((_, i) => `[${i}:v]scale=270:480[v${i}]`).join(';');
    const concatInputs = frames.map((_, i) => `[v${i}]`).join('');
    args.push('-filter_complex',
      `${scaleParts};${concatInputs}concat=n=${frames.length}:v=1:a=0[cat];[cat]tile=${cols}x${rows}[out]`,
      '-map', '[out]', '-y', montagePath);
    const r = await runCmd(ffmpeg, args, { cwd: out });
    if (r.code === 0 && fs.existsSync(montagePath)) {
      montage = true;
      montageFile = montagePath;
    } else {
      montageNote = `montage skipped: ffmpeg exited with code ${r.code}`;
    }
  } catch (err) {
    montageNote = `montage skipped: ffmpeg not available (${err.message})`;
  }

  const result = { ok: true, video: slug, dir, outDir: out, frames, montage, montageFile };
  if (montageNote) result.montageNote = montageNote;
  fs.writeFileSync(path.join(out, 'preview.json'), JSON.stringify(result, null, 2));
  return result;
}

// ---------------------------------------------------------------------------
// thumb
// ---------------------------------------------------------------------------

/** Extract 3 stills from the finished mp4 — hook (t=1.0s), twist (S6
 *  narrStart + 0.5s, or total x 0.7 when there is no S6), climax
 *  (total - 2.0s, before the flash at total - 0.55s) — BY FRAME NUMBER via
 *  the select filter, never -ss. Returns { ok, video, dir, outDir, thumbs }.
 *  Thumbs are JPG quality 2 at 1080x1920. */
export async function runThumb({ videoDir, outDir } = {}) {
  const { dir, slug } = resolveVideoDir(videoDir);

  const mp4 = path.join(dir, `${slug}.mp4`);
  if (!fs.existsSync(mp4)) {
    throw friendly(
      `no finished mp4 in ${dir} (expected ${slug}.mp4)`,
      'thumbnails come from the finished video, and there is no finished video yet',
      'run `render` first, then try thumb again',
    );
  }

  const { ffmpeg, ffprobe } = findFfmpeg();
  let duration;
  try {
    duration = await fileDuration(ffprobe, mp4);
  } catch (err) {
    throw friendly(
      `could not read the duration of ${slug}.mp4`,
      'thumb needs the video duration to place the climax still',
      `check ${slug}.mp4 is a valid video file, or re-render it: ${err.message}`,
    );
  }
  if (!Number.isFinite(duration) || duration <= 0) {
    throw friendly(
      `could not read the duration of ${slug}.mp4`,
      'thumb needs the video duration to place the climax still',
      `check ${slug}.mp4 is a valid video file, or re-render it`,
    );
  }

  // Twist moment: S6 is the twist scene in this series' convention.
  // timings.js is optional here — without it (or without an S6), the twist
  // still lands at 70% of the video.
  const timings = parseTimings(dir);
  const scenes = parseScenes(dir) || [];
  const s6 = scenes.find((s) => s.id === 'S6');
  const total = timings?.total ?? duration;
  const twistT = s6 ? s6.narrStart + 0.5 : total * 0.7;

  const out = path.resolve(outDir || path.join(dir, 'thumbs'));
  fs.mkdirSync(out, { recursive: true });

  const wanted = [
    { label: 'hook', time: 1.0 },
    { label: 'twist', time: Math.round(twistT * 100) / 100 },
    { label: 'climax', time: Math.round((duration - 2.0) * 100) / 100 },
  ];

  const thumbs = [];
  for (const w of wanted) {
    const frameNo = Math.round(w.time * FPS);
    const file = path.join(out, `${w.label}.jpg`);
    const r = await runCmd(ffmpeg, ['-y', '-v', 'error', '-i', mp4,
      // `-vsync 0` was REMOVED in ffmpeg 9 — use `-fps_mode passthrough`
      // instead (see frameMean in ffmpeg-pipeline.mjs, Radio Tua 2026-12-04).
      '-vf', `select='eq(n\\,${frameNo})'`, '-fps_mode', 'passthrough', '-frames:v', '1', '-q:v', '2', file]);
    if (r.code !== 0 || !fs.existsSync(file)) {
      throw friendly(
        `could not extract the ${w.label} thumbnail (frame ${frameNo})`,
        'thumb needs ffmpeg to pull that exact frame from the finished video',
        'check the mp4 is not corrupt, or re-render it, then try thumb again',
      );
    }
    const size = fs.statSync(file).size;
    const entry = { label: w.label, time: w.time, frame: frameNo, file };
    if (size <= PREVIEW_MIN_BYTES) {
      entry.warning = `tiny JPG (${size} bytes, expected > ${PREVIEW_MIN_BYTES}) — likely a blank/black frame`;
    }
    thumbs.push(entry);
  }

  return { ok: true, video: slug, dir, outDir: out, thumbs };
}
