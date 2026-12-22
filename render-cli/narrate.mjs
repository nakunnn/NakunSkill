// narrate.mjs — narration + timings commands for render-cli.
//
//   node narrate.mjs narrate <video-dir> [--engine voicestudio|elevenlabs]
//       [--ref-audio <3-15s file>] [--voice <profile_id>]
//       [--flow-id <id>] [--script <file>] [--voice-studio-url <url>]
//       [--dry-run]
//   node narrate.mjs timings <video-dir>
//
// `narrate` generates one narration clip per scene (k1..kN.wav under
// audio/vo-female/), writes manifest.json, then rebuilds timings.js from
// the REAL clip durations (see regenerateTimings). `timings` only rebuilds
// timings.js from the clips already on disk.
//
// Engines:
//   voicestudio (default) — zero-shot voice cloning via the VoiceStudio
//     backend. POST /generate multipart/form-data. ref_text is NEVER sent:
//     the transcript of the reference sample is unknown, so the backend
//     auto-transcribes it. First call can take 60-90 s (cold load).
//   elevenlabs — via the connector CLI (creative_generate_speech flow).
//     Free tier is non-commercial and requires attribution to elevenlabs.io.
//
// Error format everywhere: WHAT / WHY / FIX in plain language.
// Exit: 0 success, 1 generation/timings failure, 2 bad input.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { fileDuration, findFfmpeg, runCmd } from './ffmpeg-pipeline.mjs';

export const WEIGHTS = [1.0, 1.0, 1.5, 1.0, 1.5, 2.0, 1.0, 0.5];
export const DEFAULT_TOTAL = 70.0;
export const FLASH_OFFSET = 0.55; // flash frame sits at total - 0.55 s
export const DEFAULT_VOICE_STUDIO_URL =
  process.env.VOICESTUDIO_URL || 'https://tts.contoh-domain.id';
export const DEFAULT_ELEVENLABS_VOICE_ID = 'Is6KfMvNB9qAHfDCftPx'; // Briand Roy — Warm Indonesian Narrator
export const DEFAULT_ELEVENLABS_FLOW_ID = 'PmQRD6g4nuvIMOnrn2yG';
export const ELEVENLABS_MODEL = 'eleven_v4';
export const ELEVENLABS_CLI = '/opt/hatch/bin/elevenlabs-connector-cli';

// VoiceStudio generation params (proven values — do not improvise).
export const VOICE_STUDIO_PARAMS = {
  language: 'id',
  speed: 0.95,
  num_step: 32,
  guidance_scale: 2.5,
  effect_preset: 'broadcast',
};

const VS_WORDS_PER_SEC = 2.3; // measured narration rate, VoiceStudio
const EL_CHARS_PER_SEC = 16.3; // measured narration rate, ElevenLabs
const HEALTH_TIMEOUT_MS = 10_000;
const GENERATE_TIMEOUT_MS = 300_000; // first call can cold-load 60-90 s
const ELEVENLABS_POLL_INTERVAL_MS = 5_000;
const ELEVENLABS_MAX_POLLS = 60;

// ---------------------------------------------------------------------------
// Errors
// ---------------------------------------------------------------------------

/** Friendly error in the WHAT / WHY / FIX format. Never a bare message. */
export function narrateError(what, why, fix) {
  return new Error(`WHAT: ${what}. WHY: ${why}. FIX: ${fix}.`);
}

const BACKEND_DOWN_ERROR = (baseUrl) => narrateError(
  `VoiceStudio backend at ${baseUrl} did not answer the health check`,
  'the backend runs on a Colab notebook that stops when the runtime disconnects, so no narration can be generated until it is running again',
  'reopen the Colab notebook, rerun the backend cell, then wait until GET /health returns {"status":"ok"} before running narrate again (do not retry in a loop — the backend is down, not slow)',
);

// ---------------------------------------------------------------------------
// Script parsing
// ---------------------------------------------------------------------------

/** Collapse whitespace (including newlines) to single spaces. */
function cleanText(s) {
  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Parse narration clips from a SCRIPT.md.
 * Primary: the "Naskah per klip narasi (K1–K8...)" bullet list
 * (`- **K1 (S1):** "..."`, text may span lines until the next bullet).
 * Fallback: "### S1 — ..." sections, joining their Narasi + Dialog quoted
 * lines per scene into one clip text per scene.
 * Returns [{ id: 'k1', text }, ...] sorted by clip number.
 * Throws a friendly error when no clips are found.
 */
export function parseScriptClips(scriptText) {
  if (typeof scriptText !== 'string' || scriptText.trim() === '') {
    throw narrateError(
      'the script text is empty',
      'narration clips are parsed from the script, so there is nothing to generate',
      'pass a SCRIPT.md that contains a "Naskah per klip narasi" bullet list (one K bullet per scene) or "### S1" sections with quoted Narasi/Dialog lines',
    );
  }

  // --- Primary: K-bullet list -------------------------------------------
  const lines = scriptText.split(/\r?\n/);
  const bulletStart = /^-\s*\*\*K(\d+)\s*\([^)]*\)\s*:\*\*\s*/;
  const bullets = [];
  let current = null;
  const flush = () => {
    if (current) bullets.push(current);
    current = null;
  };
  for (const line of lines) {
    const m = line.match(bulletStart);
    if (m) {
      flush();
      current = { num: Number(m[1]), text: line.slice(m[0].length) };
    } else if (current) {
      // A new heading ends the bullet list; any other line continues it.
      if (/^#{1,6}\s/.test(line)) flush();
      else current.text += `\n${line}`;
    }
  }
  flush();
  if (bullets.length > 0) {
    const clips = bullets
      .map((b) => {
        let t = cleanText(b.text);
        // Strip one pair of surrounding quotes (the bullet wraps text in "...").
        if (t.length >= 2 && t.startsWith('"') && t.endsWith('"')) t = t.slice(1, -1).trim();
        return { id: `k${b.num}`, num: b.num, text: t };
      })
      .filter((c) => c.text !== '')
      .sort((a, b) => a.num - b.num)
      .map(({ id, text }) => ({ id, text }));
    if (clips.length > 0) return clips;
  }

  // --- Fallback: ### S1 sections -----------------------------------------
  const sectionRe = /^###\s+S(\d+)\b.*$/gm;
  const headings = [...scriptText.matchAll(sectionRe)];
  if (headings.length === 0) {
    throw narrateError(
      'no narration clips found in the script',
      'narrate needs one clip text per scene and the script has neither a "Naskah per klip narasi" bullet list nor "### S1" sections',
      'add a "Naskah per klip narasi (K1–K8...)" section with one "- **K1 (S1):** \\"...\\"" bullet per scene, or "### S1" sections with quoted Narasi/Dialog lines',
    );
  }
  const clips = [];
  for (let i = 0; i < headings.length; i++) {
    const num = Number(headings[i][1]);
    const start = headings[i].index + headings[i][0].length;
    const end = i + 1 < headings.length ? headings[i + 1].index : scriptText.length;
    const body = scriptText.slice(start, end);
    // Quoted lines are the Narasi / Dialog lines; join them in order.
    // Strip the "> " quote markers first so a multi-line quote does not
    // carry a stray ">" into the middle of the text.
    // Only quotes that follow a Narasi/Dialog marker count — quoted text
    // in Visual lines (e.g. a title card) is not narration. A quote may
    // span lines, so match from the marker to the next closing quote.
    const cleanBody = body.replace(/\n>\s*/g, '\n');
    const quoted = [...cleanBody.matchAll(/(?:Narasi|Dialog[^:]*):\*\*\s*"([\s\S]*?)"/g)]
      .map((m) => cleanText(m[1]))
      .filter((t) => t !== '');
    if (quoted.length === 0) continue;
    clips.push({ id: `k${num}`, num, text: quoted.join(' ') });
  }
  clips.sort((a, b) => a.num - b.num);
  if (clips.length === 0) {
    throw narrateError(
      'no narration text found in the script sections',
      'the "### S1" sections exist but none of them contains a quoted Narasi or Dialog line',
      'add quoted lines such as > **Narasi:** "..." inside each "### S1" section, or add the "Naskah per klip narasi" bullet list instead',
    );
  }
  return clips.map(({ id, text }) => ({ id, text }));
}

// ---------------------------------------------------------------------------
// Timings regeneration (port of regen-timings.py)
// ---------------------------------------------------------------------------

const round2 = (n) => Math.round(n * 100) / 100;

/** Parse an existing timings.js: { varName, data } where data is the object. */
function loadTimings(timingsFile) {
  let src;
  try {
    src = fs.readFileSync(timingsFile, 'utf8');
  } catch {
    throw narrateError(
      `timings file not found: ${timingsFile}`,
      'scene starts and subtitle segments are rebuilt from the existing timings.js, so there must be one to start from',
      'run the video build first so timings.js exists, or copy a timings.js from a finished video of the same shape',
    );
  }
  const m = src.match(/window\.(\w+_TIMINGS)\s*=\s*(\{.*\});/s);
  if (!m) {
    throw narrateError(
      `could not parse ${timingsFile}`,
      'the file does not contain a window.<NAME>_TIMINGS = {...}; assignment',
      'check that timings.js still has its window.<NAME>_TIMINGS assignment and that it was not hand-edited into invalid JavaScript',
    );
  }
  // Top-level keys (total/scenes/segments) are unquoted JS; quote them
  // (exactly 2-space indent = top level; segment keys use 4).
  const body = m[2].replace(/^  ([a-zA-Z_][a-zA-Z0-9_]*):/gm, '  "$1":');
  let data;
  try {
    data = JSON.parse(body);
  } catch (err) {
    throw narrateError(
      `could not parse the timings object in ${timingsFile}: ${err.message}`,
      'the timings object must be valid JSON once its top-level keys are quoted',
      'check timings.js for a syntax error (trailing comma, unclosed bracket) and fix it before regenerating',
    );
  }
  return { varName: m[1], data };
}

/** Read real clip durations: manifest.json first, ffprobe fallback. */
async function readClipDurations(videoDir) {
  const voDir = path.join(videoDir, 'audio', 'vo-female');
  const manifestFile = path.join(voDir, 'manifest.json');
  try {
    const man = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
    if (Array.isArray(man.clips) && man.clips.length > 0) {
      const durations = man.clips
        .map((c) => Number(c.duration_s ?? c.duration_secs))
        .filter((d) => Number.isFinite(d) && d > 0);
      if (durations.length === man.clips.length) return { durations, source: 'manifest.json' };
    }
  } catch { /* fall through to ffprobe */ }

  // Fallback: probe each kN.wav.
  let ffprobe;
  try {
    ({ ffprobe } = findFfmpeg());
  } catch (err) {
    throw narrateError(
      `no clip durations in ${manifestFile} and ${err.message}`,
      'timings are rebuilt from the real narration durations, which come from manifest.json or from probing the wav files',
      'generate the narration first (which writes manifest.json), or install ffmpeg so the kN.wav files can be probed',
    );
  }
  let files;
  try {
    files = fs.readdirSync(voDir).filter((f) => /^k\d+\.wav$/i.test(f)).sort((a, b) =>
      Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));
  } catch {
    files = [];
  }
  if (files.length === 0) {
    throw narrateError(
      `no narration clips found under ${voDir}`,
      'timings are rebuilt from the real narration durations and there are no kN.wav files and no usable manifest.json',
      'run "narrate" first to generate the clips, or place k1..kN.wav plus manifest.json under audio/vo-female/',
    );
  }
  const durations = [];
  for (const f of files) {
    durations.push(await fileDuration(ffprobe, path.join(voDir, f)));
  }
  return { durations, source: 'ffprobe' };
}

function titleCaseSlug(slug) {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Rebuild timings.js from the REAL narration durations.
 * Weighted hold distribution: the hold (silence after each clip) is split
 * by WEIGHTS over (total - sum(durations)); scene starts are cumulative.
 * S8 ends at total. K8 must end before the flash (total - 0.55 s).
 * Segments are rebuilt character-proportional within each clip's real
 * duration; segment texts / kinds / speakers are unchanged.
 * Returns { ok, file, oldStarts, newStarts, durations, total, k8End, flashAt }.
 */
export async function regenerateTimings(videoDir) {
  const dir = path.resolve(videoDir);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    throw narrateError(
      `video directory does not exist: ${dir}`,
      'timings.js and the narration clips live inside the video folder',
      'pass an existing video folder that contains timings.js and audio/vo-female/',
    );
  }
  const timingsFile = path.join(dir, 'timings.js');
  const { varName, data: old } = loadTimings(timingsFile);
  if (!Array.isArray(old.scenes) || old.scenes.length === 0) {
    throw narrateError(
      `no scenes in ${timingsFile}`,
      'scene starts are rebuilt from the old scenes list, which is empty',
      'restore a timings.js that has a scenes array, then run timings again',
    );
  }
  if (!Array.isArray(old.segments)) old.segments = [];

  const total = Number(old.total) || DEFAULT_TOTAL;
  const flashAt = round2(total - FLASH_OFFSET);
  const { durations } = await readClipDurations(dir);
  const n = durations.length;
  if (n !== old.scenes.length) {
    throw narrateError(
      `clip count (${n}) does not match scene count (${old.scenes.length}) in ${timingsFile}`,
      'each scene needs exactly one narration clip, otherwise scene starts cannot be assigned',
      'generate one clip per scene (k1..kN.wav, N = number of scenes) and make sure manifest.json lists all of them',
    );
  }
  const narrTotal = durations.reduce((a, b) => a + b, 0);
  const totalHold = total - narrTotal;
  if (totalHold < 0) {
    throw narrateError(
      `narration is too long for the video: clips total ${round2(narrTotal)} s but the video is only ${total} s`,
      'the holds would have to be negative, so clips would overlap and the last clip would run past the end of the video',
      'shorten the script and re-record a shorter clip (or split the video), then regenerate timings',
    );
  }

  // Holds distributed by weight.
  const weights = Array.from({ length: n }, (_, i) => WEIGHTS[i] ?? 1.0);
  const wsum = weights.reduce((a, b) => a + b, 0);
  const holds = weights.map((w) => (totalHold * w) / wsum);

  // Scene starts (cumulative, rounded to 2 dp); S8 end = total.
  const starts = [0.0];
  for (let i = 0; i < n - 1; i++) starts.push(round2(starts[i] + durations[i] + holds[i]));
  const ends = [...starts.slice(1), total];

  const k8End = round2(starts[n - 1] + durations[n - 1]);
  if (k8End > flashAt) {
    throw narrateError(
      `the last narration clip ends at ${k8End.toFixed(2)} s, after the flash at ${flashAt.toFixed(2)} s`,
      'the flash frame must stay clear of narration — a clip running into it would talk over the end flash',
      'shorten the script / re-record a shorter last clip so the narration ends before the flash, then regenerate timings',
    );
  }
  for (let i = 0; i < n; i++) {
    if (starts[i] + durations[i] > ends[i] + 0.01) {
      throw narrateError(
        `clip k${i + 1} (${durations[i]} s) overflows scene S${i + 1} (${starts[i]}–${ends[i]} s)`,
        'a clip longer than its scene would overlap the next scene',
        'shorten that clip (shorter script or faster delivery) and regenerate timings',
      );
    }
  }

  const oldStarts = [...old.scenes]
    .sort((a, b) => Number(String(a.id).slice(1)) - Number(String(b.id).slice(1)))
    .map((s) => Number(s.start ?? 0));

  // Rebuild scenes + segments (character-proportional).
  const scenes = [];
  for (let i = 0; i < n; i++) {
    scenes.push({
      id: `S${i + 1}`,
      start: starts[i],
      end: ends[i],
      narrStart: starts[i],
      narrEnd: round2(starts[i] + durations[i]),
    });
  }
  const segsByScene = new Map();
  for (const s of old.segments) {
    if (!segsByScene.has(s.scene)) segsByScene.set(s.scene, []);
    segsByScene.get(s.scene).push(s);
  }
  const segments = [];
  const keptAside = [];
  for (let i = 0; i < n; i++) {
    const sid = `S${i + 1}`;
    const ssegs = segsByScene.get(sid) || [];
    if (ssegs.length === 0) continue;
    const totalChars = ssegs.reduce((a, s) => a + String(s.text ?? '').length, 0) || 1;
    let t = starts[i];
    ssegs.forEach((s, j) => {
      const d = (durations[i] * String(s.text ?? '').length) / totalChars;
      const end = j === ssegs.length - 1 ? round2(starts[i] + durations[i]) : round2(t + d);
      segments.push({
        scene: sid, start: round2(t), end,
        text: s.text, kind: s.kind, speaker: s.speaker ?? null,
      });
      t = end;
    });
  }
  // Segments for scenes outside S1..Sn (if any) are kept unchanged.
  for (const [scene, list] of segsByScene) {
    if (!/^S\d+$/.test(scene) || Number(scene.slice(1)) > n) keptAside.push(...list);
  }
  segments.push(...keptAside);

  const slug = path.basename(dir);
  const today = new Date().toISOString().slice(0, 10);
  const js = `// ${titleCaseSlug(slug)} — subtitle timings (static lines, Bayang Malam style).
// DURASI ASLI from the real narration clip durations, regenerated
// ${today}. Scene starts are recomputed from the real durations (weighted hold:
// S6 twist gets the longest hold) so every clip fits inside its scene
// and the last clip always ends before the flash at ${flashAt.toFixed(2)} s. Total ${total.toFixed(1)} s.
// Segment times are character-proportional within each clip's real duration.
// No karaoke: no word timings exist, subtitles are static.
// Scene start = narration start; the hold after narration end is silence.
window.${varName} = {
  total: ${total},
  scenes: ${JSON.stringify(scenes)},
  segments: ${JSON.stringify(segments, null, 2)}
};
`;
  fs.writeFileSync(timingsFile, js, 'utf8');
  return {
    ok: true,
    file: timingsFile,
    oldStarts,
    newStarts: starts,
    durations: durations.map((d) => round2(d)),
    total,
    k8End,
    flashAt,
  };
}

// ---------------------------------------------------------------------------
// Dry-run estimates
// ---------------------------------------------------------------------------

function estimateClip(clip, engine) {
  if (engine === 'elevenlabs') {
    const chars = clip.text.length;
    return {
      ...clip,
      estimated_duration_s: round2(chars / EL_CHARS_PER_SEC),
      estimated_credits: chars, // ~1 credit per character
      chars,
    };
  }
  const words = clip.text.split(/\s+/).filter(Boolean).length;
  return {
    ...clip,
    estimated_duration_s: round2(words / VS_WORDS_PER_SEC),
    words,
  };
}

// ---------------------------------------------------------------------------
// VoiceStudio engine
// ---------------------------------------------------------------------------

async function checkVoiceStudioHealth(baseUrl) {
  let res;
  try {
    res = await fetch(`${baseUrl.replace(/\/$/, '')}/health`, {
      signal: AbortSignal.timeout(HEALTH_TIMEOUT_MS),
    });
  } catch (err) {
    throw BACKEND_DOWN_ERROR(baseUrl);
  }
  let body = null;
  try { body = await res.json(); } catch { /* non-JSON health reply */ }
  if (!res.ok || body?.status !== 'ok') {
    throw BACKEND_DOWN_ERROR(baseUrl);
  }
  return body;
}

/** Validate a --ref-audio file: must exist and be 3-15 s (ffprobe). */
async function validateRefAudio(refAudio) {
  const file = path.resolve(refAudio);
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    throw narrateError(
      `reference audio file does not exist: ${file}`,
      'zero-shot cloning needs a real reference voice file to clone from',
      'pass an existing .wav or .mp3 file with --ref-audio, or use a saved voice with --voice <profile_id> instead',
    );
  }
  let ffprobe;
  try {
    ({ ffprobe } = findFfmpeg());
  } catch (err) {
    throw narrateError(
      `cannot check the reference audio duration: ${err.message}`,
      'the backend only accepts 3–15 s references, so the file must be measured before it is sent',
      'install ffmpeg so the reference can be measured, or trim it to 3–15 s with a tool that reports its duration',
    );
  }
  const dur = await fileDuration(ffprobe, file);
  if (!Number.isFinite(dur) || dur < 3 || dur > 15) {
    throw narrateError(
      `reference audio is ${Number.isFinite(dur) ? dur.toFixed(2) : 'unknown'} s long, outside the 3–15 s the backend accepts`,
      'the backend rejects reference clips shorter than 3 s or longer than 15 s, so the generation would fail before it starts',
      'trim the file to 3–15 s of clean single-speaker audio first (for example with ffmpeg -ss/-t), then pass the trimmed file with --ref-audio',
    );
  }
  return { file, duration_s: round2(dur) };
}

async function generateVoiceStudioClip({ baseUrl, clip, refAudio, voice, outFile }) {
  const form = new FormData();
  form.append('text', clip.text);
  form.append('language', VOICE_STUDIO_PARAMS.language);
  form.append('speed', String(VOICE_STUDIO_PARAMS.speed));
  form.append('num_step', String(VOICE_STUDIO_PARAMS.num_step));
  form.append('guidance_scale', String(VOICE_STUDIO_PARAMS.guidance_scale));
  form.append('effect_preset', VOICE_STUDIO_PARAMS.effect_preset);
  // ref_text is NEVER sent: the transcript of the reference sample is
  // unknown and must never be invented; the backend auto-transcribes.
  if (refAudio) {
    const buf = fs.readFileSync(refAudio.file);
    const ext = path.extname(refAudio.file).toLowerCase();
    const type = ext === '.mp3' ? 'audio/mpeg' : 'audio/wav';
    form.append('ref_audio', new File([buf], path.basename(refAudio.file), { type }));
  } else if (voice) {
    form.append('profile_id', voice);
  }

  const t0 = Date.now();
  let res;
  try {
    res = await fetch(`${baseUrl.replace(/\/$/, '')}/generate`, {
      method: 'POST',
      body: form,
      signal: AbortSignal.timeout(GENERATE_TIMEOUT_MS),
    });
  } catch (err) {
    const reason = err?.name === 'TimeoutError' ? 'timed out after 300 s' : err.message;
    throw new Error(`${clip.id}: VoiceStudio request failed (${reason})`);
  }
  if (!res.ok) {
    const detail = (await res.text().catch(() => '')).slice(0, 300);
    throw new Error(`${clip.id}: VoiceStudio returned HTTP ${res.status}${detail ? ` — ${detail}` : ''}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outFile, bytes);
  const headerDur = Number(res.headers.get('x-audio-duration'));
  return {
    bytes: bytes.length,
    x_audio_duration: Number.isFinite(headerDur) ? headerDur : null,
    gen_time_s: Number(res.headers.get('x-gen-time')) || null,
    seed: res.headers.get('x-seed') ?? null,
    audio_id: res.headers.get('x-audio-id') ?? null,
    wall_clock_s: round2((Date.now() - t0) / 1000),
  };
}

// ---------------------------------------------------------------------------
// ElevenLabs engine (connector CLI)
// ---------------------------------------------------------------------------

function runElevenLabsCli(args, timeoutMs = 120_000) {
  return runCmd(ELEVENLABS_CLI, args, { timeoutMs });
}

async function elevenLabsCliJson(tool, argsObj) {
  const r = await runElevenLabsCli([tool, '--arguments-json', JSON.stringify(argsObj)]);
  if (r.code !== 0) {
    throw new Error(`ElevenLabs CLI (${tool}) failed: ${(r.stdout + r.stderr).trim().slice(0, 500)}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(r.stdout);
  } catch {
    throw new Error(`ElevenLabs CLI (${tool}) returned unparseable output: ${r.stdout.slice(0, 300)}`);
  }
  return parsed.structuredContent ?? parsed;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateElevenLabsClips({ clips, voiceId, flowId, videoDir, slug }) {
  if (!fs.existsSync(ELEVENLABS_CLI)) {
    throw narrateError(
      `ElevenLabs connector CLI not found at ${ELEVENLABS_CLI}`,
      'ElevenLabs generation goes through the connector CLI, so without it no clip can be started',
      'connect ElevenLabs first (or run with --engine voicestudio instead) and check the CLI exists at that path',
    );
  }
  let ff;
  try {
    ff = findFfmpeg();
  } catch (err) {
    throw narrateError(
      `cannot convert ElevenLabs mp3 to wav: ${err.message}`,
      'the render pipeline needs wav clips, so each downloaded mp3 must be converted with ffmpeg',
      'install ffmpeg or put it on PATH, then run narrate again',
    );
  }

  // 1) Start one flow run per clip (sequential, one session each).
  const sessions = new Map(); // clip id -> session id
  for (const clip of clips) {
    const sc = await elevenLabsCliJson('creative_generate_speech', {
      flow_id: flowId,
      voice_id: voiceId,
      model_id: ELEVENLABS_MODEL,
      generations_count: 1,
      prompt: clip.text,
      context: `Narasi Bahasa Indonesia klip ${clip.id} video ${slug}.`,
    });
    const sid = sc.session_ids?.[0];
    if (!sid) {
      throw new Error(`${clip.id}: ElevenLabs did not return a session id: ${JSON.stringify(sc).slice(0, 300)}`);
    }
    sessions.set(clip.id, sid);
  }

  // 2) Poll until all complete (every 5 s, max 60 polls).
  let status = null;
  for (let attempt = 1; attempt <= ELEVENLABS_MAX_POLLS; attempt++) {
    await sleep(ELEVENLABS_POLL_INTERVAL_MS);
    status = await elevenLabsCliJson('creative_get_flow_run_status', {
      flow_id: flowId,
      session_ids: [...sessions.values()],
      context: `Polling status generate narasi video ${slug}.`,
    });
    const done = (status.generations || []).filter((g) => g.status === 'completed').length;
    if (status.all_completed || done >= clips.length) break;
    if (attempt === ELEVENLABS_MAX_POLLS) {
      throw narrateError(
        `ElevenLabs generation did not finish after ${ELEVENLABS_MAX_POLLS} polls (${ELEVENLABS_MAX_POLLS * 5} s)`,
        'the clips never reached "completed", so there is no audio to download',
        'check the flow run status in the ElevenLabs dashboard, then re-run narrate (already-finished clips are kept)',
      );
    }
  }
  if (status.has_failures) {
    const failed = (status.generations || []).filter((g) => g.status === 'failed');
    const names = failed.map((g) => {
      const entry = [...sessions.entries()].find(([, sid]) => sid === g.session_id);
      return entry ? entry[0] : g.id;
    });
    throw new Error(
      `ElevenLabs generation failed for clip(s): ${names.join(', ')} — ${JSON.stringify(status).slice(0, 500)}`,
    );
  }

  // 3) Download each clip, convert mp3 -> wav, measure duration.
  const mp3Dir = path.join(videoDir, 'audio', 'vo-elevenlabs');
  const voDir = path.join(videoDir, 'audio', 'vo-female');
  fs.mkdirSync(mp3Dir, { recursive: true });
  fs.mkdirSync(voDir, { recursive: true });
  const mediaByGen = new Map((status.media || []).map((m) => [m.generation_id, m]));
  const results = [];
  let creditsSpent = 0;
  for (const clip of clips) {
    const sid = sessions.get(clip.id);
    const gen = (status.generations || []).find((g) => {
      const m = mediaByGen.get(g.id);
      return m?.session_id === sid;
    }) || (status.generations || []).find((g, idx) => clips[idx]?.id === clip.id);
    if (!gen) throw new Error(`${clip.id}: ElevenLabs generation record not found in the flow status`);
    const media = mediaByGen.get(gen.id) || {};
    const url = media.master_url || gen.content_url;
    if (!url) throw new Error(`${clip.id}: ElevenLabs returned no audio URL for the completed generation`);
    const mp3File = path.join(mp3Dir, `${clip.id}.mp3`);
    const wavFile = path.join(voDir, `${clip.id}.wav`);
    let res;
    try {
      res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
    } catch (err) {
      throw new Error(`${clip.id}: download of ElevenLabs audio failed (${err.message})`);
    }
    if (!res.ok) throw new Error(`${clip.id}: download of ElevenLabs audio returned HTTP ${res.status}`);
    fs.writeFileSync(mp3File, Buffer.from(await res.arrayBuffer()));
    const conv = await runCmd(ff.ffmpeg, ['-y', '-i', mp3File, wavFile]);
    if (conv.code !== 0 || !fs.existsSync(wavFile)) {
      throw new Error(`${clip.id}: ffmpeg mp3->wav conversion failed: ${conv.stderr.trim().slice(0, 300)}`);
    }
    const duration_s = media.duration_secs ?? gen.duration_secs ?? (await fileDuration(ff.ffprobe, wavFile));
    const credits = gen.price?.credits ?? 0;
    creditsSpent += credits;
    results.push({
      id: clip.id,
      file: `${clip.id}.wav`,
      mp3_file: `vo-elevenlabs/${clip.id}.mp3`,
      text: clip.text,
      duration_s: round2(Number(duration_s)),
      words: media.words || [],
      credits,
    });
  }
  return { clips: results, creditsSpent };
}

// ---------------------------------------------------------------------------
// runNarrate
// ---------------------------------------------------------------------------

/**
 * Generate narration for a video folder and rebuild its timings.
 * Options: { videoDir, engine ('voicestudio'|'elevenlabs'), refAudio,
 *   voice (profile id), flowId, scriptFile, voiceStudioUrl, dryRun }.
 * Dry-run: no network calls, no file writes — returns the plan only.
 * On a failed clip: stops, keeps clips already written, throws an error
 * naming the failed clip.
 */
export async function runNarrate({
  videoDir,
  engine = 'voicestudio',
  refAudio = null,
  voice = null,
  flowId = DEFAULT_ELEVENLABS_FLOW_ID,
  scriptFile = null,
  voiceStudioUrl = null,
  dryRun = false,
} = {}) {
  if (!videoDir) {
    throw narrateError(
      'no video directory given',
      'the script, narration clips and timings.js all live inside the video folder',
      'pass the video folder, for example: node narrate.mjs narrate <video-dir>',
    );
  }
  const dir = path.resolve(videoDir);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    throw narrateError(
      `video directory does not exist: ${dir}`,
      'the script and timings.js live inside the video folder',
      'pass an existing video folder that contains SCRIPT.md and timings.js',
    );
  }
  if (!['voicestudio', 'elevenlabs'].includes(engine)) {
    throw narrateError(
      `unknown engine: ${engine}`,
      'only "voicestudio" and "elevenlabs" are supported narration engines',
      'use --engine voicestudio (default) or --engine elevenlabs',
    );
  }
  const slug = path.basename(dir);
  const scriptPath = scriptFile ? path.resolve(scriptFile) : path.join(dir, 'SCRIPT.md');
  let scriptText;
  try {
    scriptText = fs.readFileSync(scriptPath, 'utf8');
  } catch {
    throw narrateError(
      `script file not found: ${scriptPath}`,
      'narration clips are parsed from the script, so generation cannot start without it',
      'create SCRIPT.md in the video folder with a "Naskah per klip narasi" bullet list, or pass --script <file>',
    );
  }
  const clips = parseScriptClips(scriptText);
  if (clips.length === 0) {
    throw narrateError(
      'no narration clips found in the script',
      'generation needs one clip text per scene',
      'add a "Naskah per klip narasi" bullet list (one K bullet per scene) to the script',
    );
  }

  const base = {
    ok: true,
    engine,
    video: slug,
    dir,
  };

  // --- Dry-run: plan only, no network, no writes -------------------------
  if (dryRun) {
    const planned = clips.map((c) => estimateClip(c, engine));
    const estimatedTotal = round2(planned.reduce((a, c) => a + c.estimated_duration_s, 0));
    const result = {
      ...base,
      dryRun: true,
      clips: planned,
      totalDuration: estimatedTotal,
      estimatedTotalDuration_s: estimatedTotal,
      manifest: null,
      timings: null,
      creditsSpent: null,
      steps: engine === 'voicestudio'
        ? [
          `GET ${voiceStudioUrl || DEFAULT_VOICE_STUDIO_URL}/health (10 s timeout; if it fails, restart the Colab backend)`,
          refAudio
            ? `validate --ref-audio (${refAudio}) is 3–15 s with ffprobe`
            : voice
              ? `use saved voice profile ${voice}`
              : 'REFUSED without --ref-audio or --voice (a voice reference is required)',
          ...planned.map((c) => `POST /generate text for ${c.id} (${c.words} words, ~${c.estimated_duration_s} s) -> audio/vo-female/${c.id}.wav`),
          'write audio/vo-female/manifest.json',
          'rebuild timings.js from the real clip durations (regenerateTimings)',
        ]
        : [
          'check the ElevenLabs connector CLI exists',
          ...planned.map((c) => `creative_generate_speech for ${c.id} (${c.chars} chars, ~${c.estimated_duration_s} s, ~${c.estimated_credits} credits) -> audio/vo-elevenlabs/${c.id}.mp3 -> audio/vo-female/${c.id}.wav`),
          'poll creative_get_flow_run_status every 5 s (max 60 polls)',
          'write audio/vo-female/manifest.json',
          'rebuild timings.js from the real clip durations (regenerateTimings)',
        ],
    };
    if (engine === 'elevenlabs') {
      result.estimatedCredits = planned.reduce((a, c) => a + c.estimated_credits, 0);
    }
    return result;
  }

  const voDir = path.join(dir, 'audio', 'vo-female');
  fs.mkdirSync(voDir, { recursive: true });

  // --- VoiceStudio --------------------------------------------------------
  if (engine === 'voicestudio') {
    const baseUrl = (voiceStudioUrl || process.env.VOICESTUDIO_URL || DEFAULT_VOICE_STUDIO_URL).replace(/\/$/, '');

    // Validate the reference voice BEFORE any network call, so a bad
    // ref-audio fails fast without touching the backend.
    let refInfo = null;
    if (refAudio) refInfo = await validateRefAudio(refAudio);
    if (!refAudio && !voice) {
      throw narrateError(
        'no voice reference given',
        'zero-shot cloning needs a reference voice — without one the backend has no voice to clone',
        'pass --ref-audio <3–15 s .wav/.mp3 file> or --voice <profile_id> of a saved voice profile',
      );
    }

    // Health check first (10 s timeout, no retry loop — a down backend
    // cannot be fixed by retrying).
    await checkVoiceStudioHealth(baseUrl);

    const written = [];
    const manifestClips = [];
    let genTimeTotal = 0;
    try {
      for (const clip of clips) {
        const outFile = path.join(voDir, `${clip.id}.wav`);
        const info = await generateVoiceStudioClip({
          baseUrl, clip, refAudio: refInfo, voice, outFile,
        });
        let duration_s = info.x_audio_duration;
        if (!Number.isFinite(duration_s) || duration_s <= 0) {
          const { ffprobe } = findFfmpeg();
          duration_s = await fileDuration(ffprobe, outFile);
        }
        duration_s = round2(Number(duration_s));
        genTimeTotal += info.gen_time_s || 0;
        written.push(clip.id);
        manifestClips.push({
          ok: true,
          file: `${clip.id}.wav`,
          id: clip.id,
          text: clip.text,
          duration_s,
          x_audio_duration: info.x_audio_duration,
          gen_time_s: info.gen_time_s,
          seed: info.seed,
          audio_id: info.audio_id,
          size_bytes: fs.statSync(outFile).size,
          wall_clock_s: info.wall_clock_s,
          error: null,
        });
      }
    } catch (err) {
      const failedId = (err.message.match(/^(k\d+):/) || [])[1] || 'unknown clip';
      throw new Error(
        `WHAT: narration stopped at ${failedId} (${err.message}). ` +
        `WHY: the remaining clips were not generated, so the narration is incomplete. ` +
        `FIX: fix the cause above, then re-run narrate — clips already written (${written.length > 0 ? written.join(', ') : 'none'}) are kept and the run resumes from the failed clip.`,
      );
    }

    const manifest = {
      project: slug,
      voice: voice ? `VoiceStudio profile ${voice}` : `VoiceStudio clone of ${refInfo ? path.basename(refInfo.file) : 'reference audio'}`,
      backend: `VoiceStudio via ${baseUrl}`,
      params: {
        ...VOICE_STUDIO_PARAMS,
        ref_text: null,
        note: 'ref_text omitted on purpose — transcript of the reference sample is unknown, backend auto-transcribes',
      },
      generated_at: new Date().toISOString(),
      clips: manifestClips,
      failed: [],
      totals: {
        clips_ok: manifestClips.length,
        clips_failed: 0,
        narration_duration_s: round2(manifestClips.reduce((a, c) => a + c.duration_s, 0)),
        gen_time_s: round2(genTimeTotal),
      },
    };
    const manifestFile = path.join(voDir, 'manifest.json');
    fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2), 'utf8');

    const timings = await regenerateTimings(dir);
    return {
      ...base,
      clips: manifestClips.map((c) => ({
        id: c.id, text: c.text, file: c.file,
        duration_s: c.duration_s, seed: c.seed, audio_id: c.audio_id,
      })),
      totalDuration: manifest.totals.narration_duration_s,
      manifest: manifestFile,
      timings,
      creditsSpent: null,
    };
  }

  // --- ElevenLabs ---------------------------------------------------------
  const voiceId = voice || DEFAULT_ELEVENLABS_VOICE_ID;
  let el;
  try {
    el = await generateElevenLabsClips({ clips, voiceId, flowId, videoDir: dir, slug });
  } catch (err) {
    throw new Error(
      `WHAT: ElevenLabs narration failed (${err.message}). ` +
      'WHY: the narration is incomplete, so timings cannot be rebuilt from real durations yet. ' +
      'FIX: fix the cause above, then re-run narrate — clips already written are kept.',
    );
  }
  const manifest = {
    project: slug,
    voice: `ElevenLabs ${voiceId} (Briand Roy — Warm Indonesian Narrator)`,
    backend: 'ElevenLabs via connector CLI',
    params: {
      model_id: ELEVENLABS_MODEL,
      flow_id: flowId,
      voice_id: voiceId,
      note: 'Free tier is non-commercial — attribution to elevenlabs.io is required.',
    },
    generated_at: new Date().toISOString(),
    clips: el.clips,
    failed: [],
    totals: {
      clips_ok: el.clips.length,
      clips_failed: 0,
      narration_duration_s: round2(el.clips.reduce((a, c) => a + c.duration_s, 0)),
      credits_spent: el.creditsSpent,
    },
  };
  const manifestFile = path.join(voDir, 'manifest.json');
  fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2), 'utf8');

  const timings = await regenerateTimings(dir);
  return {
    ...base,
    clips: el.clips,
    totalDuration: manifest.totals.narration_duration_s,
    manifest: manifestFile,
    timings,
    creditsSpent: el.creditsSpent,
  };
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

function usage() {
  return [
    'narrate — narration + timings for render-cli',
    '',
    '  node narrate.mjs narrate <video-dir> [--engine voicestudio|elevenlabs]',
    '      [--ref-audio <file>] [--voice <profile_id>] [--flow-id <id>]',
    '      [--script <file>] [--voice-studio-url <url>] [--dry-run]',
    '  node narrate.mjs timings <video-dir>',
    '',
    'narrate: parse SCRIPT.md into one clip per scene, generate k1..kN.wav',
    '  under audio/vo-female/, write manifest.json, rebuild timings.js from',
    '  the real clip durations. --dry-run prints the plan only (no network,',
    '  no writes). VoiceStudio is the default engine; it needs --ref-audio',
    '  (a 3–15 s reference file) or --voice <profile_id>. ref_text is never',
    '  sent — the backend auto-transcribes the reference.',
    'timings: rebuild timings.js from the clips already on disk (no network).',
    '',
    'Exit: 0 success, 1 generation/timings failure, 2 bad input.',
  ].join('\n');
}

function parseFlags(argv, allowed) {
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
      else if (key === 'dry-run') opts[key] = true;
      else {
        if (i + 1 >= argv.length) throw new Error(`--${key} needs a value`);
        opts[key] = argv[++i];
      }
    } else positional.push(a);
  }
  return { positional, opts };
}

async function cmdNarrate(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, [
      'engine', 'ref-audio', 'voice', 'flow-id', 'script',
      'voice-studio-url', 'dry-run',
    ]));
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
  try {
    const result = await runNarrate({
      videoDir: positional[0],
      engine: opts.engine ?? 'voicestudio',
      refAudio: opts['ref-audio'] ?? null,
      voice: opts.voice ?? null,
      flowId: opts['flow-id'] ?? DEFAULT_ELEVENLABS_FLOW_ID,
      scriptFile: opts.script ?? null,
      voiceStudioUrl: opts['voice-studio-url'] ?? null,
      dryRun: Boolean(opts['dry-run']),
    });
    console.log(JSON.stringify(result, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ success: false, error: err.message }, null, 2));
    return err.message.startsWith('WHAT: no ') || err.message.includes('does not exist')
      || err.message.includes('unknown engine') || err.message.includes('no narration clips found')
      ? 2 : 1;
  }
}

async function cmdTimings(argv) {
  let positional;
  let opts;
  try {
    ({ positional, opts } = parseFlags(argv, []));
  } catch (err) {
    console.error(`[timings] error: ${err.message}`);
    console.error(usage());
    return 2;
  }
  if (positional.length !== 1) {
    console.error('[timings] error: exactly one video directory is required');
    console.error(usage());
    return 2;
  }
  try {
    const result = await regenerateTimings(positional[0]);
    console.log(JSON.stringify(result, null, 2));
    return 0;
  } catch (err) {
    console.log(JSON.stringify({ success: false, error: err.message }, null, 2));
    return 1;
  }
}

const isMain = process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  const [cmd, ...rest] = process.argv.slice(2);
  let code;
  if (cmd === 'narrate') code = await cmdNarrate(rest);
  else if (cmd === 'timings') code = await cmdTimings(rest);
  else {
    console.log(usage());
    code = cmd === undefined || cmd === 'help' || cmd === '--help' ? 0 : 2;
  }
  process.exit(code);
}
