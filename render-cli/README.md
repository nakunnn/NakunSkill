# render-cli

Fullstack render CLI for AI agents. One short command takes a video folder
and produces a finished, QA-passed mp4:

```sh
node render-cli.mjs render <video-dir>
```

No GUI — this tool exists for AI agents to call. It detects the PC's specs,
sizes the parallel render to them, renders the frames, encodes, builds the
audio mix, muxes, runs QA, and prints one JSON summary.

## First video (for a new AI agent)

Never made an animation before? Five commands, in order — each one prints
progress lines plus one JSON summary at the end (exit 0 = it worked):

```sh
# 1. Scaffold a new project (working engine + script template + timings).
node render-cli.mjs init my-first-short --style bayang-malam

# 2. Write the script (edit my-first-short/SCRIPT.md — S1 is filled in as
#    an example, S2–S8 are guided placeholders), then generate the narration
#    clips k1..k8 from it (VoiceStudio clone; needs a 3–15 s voice sample).
node render-cli.mjs narrate my-first-short --ref-audio <voice-sample.wav>

# 3. Preview: one frame per scene (start + middle) + a contact-sheet montage.
#    Look at the montage, fix index.html, re-run preview until it looks right.
node render-cli.mjs preview my-first-short

# 4. Full render: frames in parallel → encode → mix → mux → QA → my-first-short.mp4
node render-cli.mjs render my-first-short

# 5. Upload package: caption + hashtag candidates + pre-upload checklist.
node render-cli.mjs upload-package my-first-short
```

What each step produces: `init` → a folder with a working engine;
`narrate` → `audio/vo-female/k1..k8.wav` + `manifest.json` + rebuilt
`timings.js`; `preview` → `preview/` (16 frames + `montage.png`);
`render` → `<slug>.mp4` (finished, QA-passed); `upload-package` →
`UPLOAD-PACKAGE.md`. If a command fails, its error says WHAT is wrong, WHY
it matters, and HOW to fix it — read it and follow the fix before retrying.

## All commands (one line each)

| Command | What it does |
| --- | --- |
| `init <slug> [--style ...] [--title ...]` | Scaffold a new video project (styles: bayang-malam, kacaurus, herwanto, backrooms) |
| `narrate <dir> [--engine voicestudio\|elevenlabs] [--ref-audio <file>] [--voice <id>] [--dry-run]` | Generate narration clips from SCRIPT.md, rebuild timings |
| `timings <dir>` | Rebuild timings.js from the real clip durations (no network) |
| `preview <dir> [--out <dir>]` | One frame per scene (start + middle) + montage |
| `render <dir> [dir...] [--frames N] [--gpu 1] [--workers N] [--no-qa] [--dry-run] [--out <file>]` | Full pipeline → finished mp4 + QA |
| `mux <dir> --video <video-only.mp4> [--out <file>]` | Mix + mux + QA only |
| `queue <dir>... [--frames N] [--continue-on-error]` | Render several videos SEQUENTIALLY (full pipeline each) |
| `status <dir> [--frames N]` | Frames / final mp4 / QA state (read-only) |
| `detect` | Specs + recommended worker count |
| `doctor [--host <render-pc>]` | Health check: node, ffmpeg, playwright, RENDER_EXECUTABLE, disk, SSH |
| `estimate <dir>` | Validate the folder + estimate total render time (read-only) |
| `thumb <dir> [--out <dir>]` | 3 thumbnail candidates (hook, twist, climax) from the finished mp4 |
| `clean <dir> [--force]` | Archive frames/ to frames.zip (verified first), then delete the PNGs |
| `upload-package <dir> [--out <file>]` | Write UPLOAD-PACKAGE.md (caption + hashtags + checklist) |

`node render-cli.mjs --help` (or any command with `--help`) prints the same
list with the first-video quickstart. `render --dry-run` prints the plan
(workers, frames, clips, time estimate) without rendering anything.

## What a video folder needs

- `index.html` — the animation engine (must set `window.__ready = true` and
  expose `window.renderAtTime(t)`)
- `timings.js` — scene timings with a `scenes` array (`{id, start, end,
  narrStart, narrEnd}`) and `total` seconds; the mix places each narration
  clip at its scene's `narrStart`
- `audio/vo-female/k1..kN.wav` — narration clips, one per scene, plus
  `manifest.json` if available (used as a fallback for clip starts)
- `assets/fonts/` — fonts used by the engine
- `node_modules` — must resolve `playwright` (a symlink to a folder that has
  it is fine)
- `tools/render-all.mjs` — the frame harness (reference copy in this folder)

The CLI refuses to run if `index.html`, `timings.js`, `tools/render-all.mjs`
or the narration clips are missing, and refuses `--workers` above 8. It never
deletes frames or the finished mp4. A re-run resumes (the harness skips
existing frames > 10000 bytes) and re-runs encode/mix/mux/QA, which are
deterministic.

## Commands

### `render` — one command = finished video

```sh
node render-cli.mjs render <video-dir> [video-dir...] [--frames 2100] [--gpu 1] [--workers N] [--no-qa] [--out <file>] [--base-port 8150]
```

| Option | Default | Meaning |
| --- | --- | --- |
| `--frames N` | `2100` | Total frames: renders frames `0..N-1` (2100 = 70 s @ 30 fps) |
| `--gpu 1` | off | Pass `RENDER_GPU=1` to workers (real GPU instead of SwiftShader) |
| `--workers N` | detected | Override the detected worker count (max 8) |
| `--no-qa` | off | Skip QA (still exit 0 if render + encode + mux succeeded) |
| `--out <file>` | `<video-dir>/<slug>.mp4` | Finished mp4 path (single video only) |
| `--base-port N` | `8150` | First worker port; worker *i* uses base + *i* |

Environment passed through to workers: `RENDER_GPU`, `RENDER_EXECUTABLE`
(browser executable, e.g. Brave on the render PC), `FFMPEG`.

Typical run on the render PC (foreground session, held open — never a
detached launch, which the OS may kill when the launcher session ends):

```powershell
$env:RENDER_GPU = "1"
$env:RENDER_EXECUTABLE = "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"
node render-cli.mjs render C:\videos\sendang --frames 2100 --gpu 1
```

Pipeline, in order: (1) detect specs + compute workers, (2) render all
frames in parallel, (3) encode video-only with ffmpeg, (4) build the audio
mix from the narration clips, (5) mux video + audio into the finished mp4,
(6) run QA, (7) print one JSON summary. Output files per video:

| File | Meaning |
| --- | --- |
| `frames/frame-%04d.png` | Rendered frames (never deleted) |
| `<slug>-video.mp4` | Video-only encode (no audio) |
|  `audio/vo-female/mix.wav` (next to the clips) | Narration mix at the full video duration |
| `<slug>.mp4` | **Finished video** (video + audio) |
| `encode.log`, `mix.log`, `mux.log` | ffmpeg logs |
| `logs/render-cli-worker-N.log` | Per-worker render logs |
| `render-cli-qa.json` | QA record (read by `status`) |

### `detect` — specs + recommended worker count

```sh
node render-cli.mjs detect
```

```json
{
  "platform": "win32",
  "cpu": { "model": "Intel(R) Core(TM) i5-1145G7", "cores": 4, "logical": 8 },
  "ramGB": 16,
  "gpu": "Intel Iris Xe",
  "integrated": true,
  "gpuCap": 4,
  "workers": 4,
  "reason": "GPU-bound: integrated GPU caps at 4 workers",
  "limits": { "ramWorkers": 5, "cpuWorkers": 7, "gpuCap": 4 }
}
```

`detect-specs.mjs` can also be used standalone (`node detect-specs.mjs`) or
imported (`import { detectSpecs } from './detect-specs.mjs'`).

### `status` — what is done for a video (read-only)

```sh
node render-cli.mjs status <video-dir> [--frames N]
```

```json
{
  "command": "status",
  "video": "sendang",
  "dir": "C:\\videos\\sendang",
  "frames": { "present": 2100, "total": 2100, "missing": [] },
  "final": { "file": "C:\\videos\\sendang\\sendang.mp4", "size": 18212616, "duration": 70.0 },
  "videoOnly": { "file": "C:\\videos\\sendang\\sendang-video.mp4", "size": 17426318, "duration": 70.0 },
  "mix": { "file": "C:\\videos\\sendang\\audio\\vo-female\\mix.wav", "size": 6174720, "duration": 70.0 },
  "qa": { "passed": true, "ranAt": "2026-12-04T07:00:00.000Z", "file": "C:\\videos\\sendang\\sendang.mp4", "failedChecks": [] }
}
```

Expected frames come from `--frames`, else `timings.js` `total` × 30 fps,
else 2100. `final`, `videoOnly`, `mix`, `qa` are `null` when absent.

### `mux` — mix + mux + QA only

```sh
node render-cli.mjs mux <video-dir> --video <video-only.mp4> [--out <file>]
```

For a video whose frames/video are already done. Useful for testing and for
resuming after a render. If the given video-only file already has an audio
stream, it is re-encoded from the frames first — audio is never muxed onto
audio.

### `init` — scaffold a new video project

```sh
node render-cli.mjs init my-first-short --style bayang-malam --title "My First Short"
```

Creates `<slug>/` with a working deterministic engine (`index.html`),
`timings.js` (8 scenes, 70 s template), `SCRIPT.md` (8-scene template, S1
filled in), `tools/render-all.mjs`, and a `README.md` with the next steps.
Styles: `bayang-malam` (dark horror, amber, serif), `kacaurus` (warm
cartoon, bold caps), `herwanto` (dark navy explainer, cyan), `backrooms`
(VHS first-person, OSD). Refuses if the folder already exists.

### `narrate` — generate narration from the script

```sh
node render-cli.mjs narrate <video-dir> [--engine voicestudio|elevenlabs] [--ref-audio <file>] [--voice <profile_id>] [--script <file>] [--dry-run]
```

Parses `SCRIPT.md` ("Naskah per klip narasi" list, one clip per scene),
generates `audio/vo-female/k1..kN.wav` + `manifest.json`, then rebuilds
`timings.js` from the real durations. VoiceStudio (default) needs
`--ref-audio` (a 3–15 s reference file — validated first) or `--voice`
(a saved profile id); `ref_text` is never sent. If the backend is down,
the error tells the agent how to restart it (reopen the Colab notebook,
rerun the backend cell until `/health` is ok) — it does not retry in a
loop. ElevenLabs uses the connector CLI (voice Briand Roy by default) and
reports credits spent; free tier is non-commercial + `elevenlabs.io`
attribution required. `--dry-run` prints the plan (clips, estimated
duration/credits) with no network calls and no writes.

### `timings` — rebuild timings from real durations

```sh
node render-cli.mjs timings <video-dir>
```

Ports the weighted-hold logic: holds distributed by weight
(S1 1.0, S2 1.0, S3 1.5, S4 1.0, S5 1.5, S6 2.0, S7 1.0, S8 0.5) so every
clip fits its scene and K8 ends before the flash. Prints old vs new scene
starts. No network.

### `preview` — fast iteration loop

```sh
node render-cli.mjs preview <video-dir> [--out <dir>]
```

One frame per scene at scene start + middle (16 frames for 8 scenes),
captured in a single browser launch, plus a `montage.png` contact sheet
and `preview.json`. Output to `<video-dir>/preview/` by default. Look at
the montage, fix the engine, re-run preview — only render fully when the
frames look right.

### `queue` — several videos, one after another

```sh
node render-cli.mjs queue <video-dir>... [--frames N] [--continue-on-error]
```

Full pipeline per video, SEQUENTIALLY. Sequential on purpose: on an
integrated GPU, parallel renders contend and slow each other down. Stops
on the first failure unless `--continue-on-error` is given. One JSON
summary with per-video results.

### `doctor` — is this machine ready to render?

```sh
node render-cli.mjs doctor [--host <render-pc>]
```

Non-destructive health check, each check pass/fail/warn/skip with a fix
hint: node version, ffmpeg + ffprobe, playwright resolvable, whether
`RENDER_EXECUTABLE` is set, disk free space, and SSH to the render PC
when `--host` (or `$RENDER_HOST`) is given. Exit 0 only if all pass.
Run it from the video folder so playwright resolves from its
`node_modules`.

### `estimate` — what will this render cost?

```sh
node render-cli.mjs estimate <video-dir>
```

Validates the folder (same checks as `render`) and estimates total render
time from previous runs (`render-cli-qa.json` when present, else defaults
by GPU class: integrated ~0.25 s/frame, unknown ~0.35, discrete ~0.10).
Read-only. `render --dry-run` prints the same plan plus the worker plan.

### `thumb` — thumbnail candidates

```sh
node render-cli.mjs thumb <video-dir> [--out <dir>]
```

Extracts 3 JPGs from the finished mp4 — hook (~1 s), twist (S6
`narrStart` + 0.5 s), climax (near the end, before the flash) — by frame
number, never `-ss`. Output to `<video-dir>/thumbs/` by default.

### `clean` — reclaim disk after a good render

```sh
node render-cli.mjs clean <video-dir> [--force]
```

Refuses unless QA passed (reads `render-cli-qa.json`), unless `--force`.
Archives `frames/` to `frames.zip`, verifies the archive, then deletes
only the `frame-*.png` files. Never deletes the finished mp4 or the logs.
Reports freed bytes.

### `upload-package` — ready-to-upload checklist

```sh
node render-cli.mjs upload-package <video-dir> [--out <file>]
```

Writes `UPLOAD-PACKAGE.md` next to the video: finished mp4 path + size +
duration + ffprobe stream check, a caption template (caption line, `.`,
hashtag line), hashtag CANDIDATES with the note that they must be
selected from TikTok Studio's "#" dropdown and skipped if they never
appear, and the pre-upload checklist. Refuses if the final mp4 has no AAC
audio stream (a video-only file would publish silent).

## Worker-count logic (conservative by default)

- RAM: each worker (browser + Node) needs ~3 GB → `ramWorkers = floor(ramGB / 3)`
- CPU: each worker uses ~1 core → `cpuWorkers = logicalCores - 1` (leave 1 core
  for the OS / agent)
- GPU: integrated GPU (Iris Xe / Intel UHD / Vega) caps at 4 workers;
  discrete GPU (NVIDIA / AMD) caps at 4; unknown GPU is treated as
  integrated
- `workers = max(1, min(ramWorkers, cpuWorkers, gpuCap))`, never more than
  the number of videos (Mode A) or frame chunks (Mode B)

### Worked example — render PC: 4 core / 8 thread, 16 GB RAM, Intel Iris Xe

| Limit | Calculation | Value |
| --- | --- | --- |
| RAM | floor(16 / 3) | 5 |
| CPU | 8 − 1 | 7 |
| GPU | integrated Iris Xe | 4 |
| **Workers** | **min(5, 7, 4)** | **4** |

GPU-bound: 4 workers. Each worker is single-threaded JS + one Brave
instance, so 4 workers on 4c/8t use ~50% CPU (not 100%). Caveat: in heavy
scenes the workers contend on the Iris Xe and slow each other down
per-frame (a single heavy render already slowed from ~0.259 to
~0.321 s/frame in heavy scenes), but total throughput still rises versus
2 workers. Override with `--workers N` (max 8), e.g.:

```sh
node render-cli.mjs render C:\videos\sendang --workers 4
```

## Parallel modes (render step)

- **Mode A — multi-video.** 2+ videos: one worker per video, all at once.
  Each worker gets its own port, its own output dir and its own log file.
  Finish steps (encode/mix/mux/QA) then run per video, sequentially.
- **Mode B — split single video.** 1 video with workers > 1: the frame range
  is split into N contiguous ranges (e.g. 2100 frames / 2 workers = 0–1049
  and 1050–2099). Workers write into the SAME `frames/` dir — ranges never
  overlap, so this is resume-safe. After all ranges finish, every frame is
  verified (exists and > 10000 bytes, the harness resume threshold).

## ffmpeg pipeline (proven shapes — do not improvise)

**Discovery:** `$FFMPEG` first, then `ffmpeg` on PATH, then the known
render-PC path `C:\ffmpeg\ffmpeg-9.1-essentials_build\bin\ffmpeg.exe`.
ffprobe is taken from the same directory as ffmpeg when possible, else PATH.
The JSON summary logs which ffmpeg was used (path + version).

**Encode (video-only)** — no `-movflags +faststart`, no `filter_complex`
(both corrupted earlier encodes):

```sh
ffmpeg -y -framerate 30 -start_number 0 -i frames/frame-%04d.png \
  -frames:v <N> -t <N/30> -c:v libx264 -pix_fmt yuv420p \
  -crf 18 -preset medium <slug>-video.mp4
```

**Mix** — each clip delayed to its scene start, mixed, +3 dB, padded to the
full duration (amix weakens audio ~3 dB even with `normalize=0`):

```sh
ffmpeg -y -i k1.wav ... -i k8.wav \
  -filter_complex "[0]adelay=0|0[a0];...;[a0]...[a7]amix=inputs=8:normalize=0,volume=1.4125,apad=whole_dur=70[a]" \
  -map "[a]" -t 70 -ar 44100 -ac 2 audio/vo-female/mix.wav
```

Clip starts come from `timings.js` scene `narrStart` values first, then
per-clip starts in `manifest.json`, then even spacing. Clips starting at or
after the video end are skipped (so a short test render only mixes the clips
that fit). Mix verification: duration equals the video duration (±0.05 s),
mean about −17 to −18 dB, max about −1.5 to −2.0 dB, no clipping.

**Mux:**

```sh
ffmpeg -y -i <slug>-video.mp4 -i audio/vo-female/mix.wav -c:v copy -c:a aac -b:a 192k \
  -af apad=whole_dur=<duration> -t <duration> <slug>.mp4
```

If the video-only file already has an audio stream, it is re-encoded from
frames first — audio is never muxed onto audio.

**QA** — every check is reported as pass/fail/skip in the JSON summary:

1. `frames-complete` — every frame exists and is > 10000 bytes. (Skipped by
   `mux`: the frames may live on the render PC while only the video-only
   file was brought back; the mux output is still fully checkable from the
   final mp4 + mix.)
2. `decode-clean` — full decode with 0 errors.
3. `streams` — duration equals expected (±0.05 s), video h264 1080×1920
   30 fps, AAC audio stream present.
4. `mix-duration`, `mix-level-mean`, `mix-level-max`, `mix-no-clipping` —
   mix duration, levels, no clipping.
5. `audio-sync-<clip>-start` — speech at each clip start (mean > −30 dB);
   `audio-sync-longest-hold` — near-silence in the middle of the longest
   hold (mean < −60 dB).
6. `flash-blackout` — checked BY FRAME NUMBER with the select filter (never
   `-ss`, which picks the NEXT frame): frame total−16 must be near-white
   (mean > 240), frame total−15 near-black (mean < 10). For a 2100-frame
   video that is frame 2084 (white) and 2085 (black). Skipped when the video
   has fewer than 100 frames (short test renders have no flash frame).
   Frame extraction uses `-fps_mode passthrough` — ffmpeg 9 REMOVED `-vsync`,
   so the old `-vsync 0` form fails on ffmpeg 9.1 (render PC) with
   "Unrecognized option 'vsync'" (found on the first Radio Tua render,
   2026-12-04; `-fps_mode` also works on ffmpeg 8.x).

## Output contract

Progress lines are plain text with `[step]` prefixes (`[render]`,
`[encode]`, `[mix]`, `[mux]`, `[qa]`, `[worker-N]`) so the agent can follow
the run live. The run ends with a single JSON summary on stdout:

```json
{
  "command": "render",
  "mode": "B-split-single",
  "workers": 4,
  "workerReason": "GPU-bound: integrated GPU caps at 4 workers",
  "specs": { "cpu": { "model": "...", "cores": 4, "logical": 8 }, "ramGB": 16, "gpu": "Intel Iris Xe", "integrated": true },
  "frames": 2100,
  "duration": 70,
  "totalSeconds": 520.4,
  "ffmpeg": { "path": "C:\\ffmpeg\\ffmpeg-9.1-essentials_build\\bin\\ffmpeg.exe", "version": "ffmpeg version 9.1 ..." },
  "videos": [
    {
      "video": "sendang",
      "dir": "C:\\videos\\sendang",
      "status": "ok",
      "framesDone": 2100,
      "framesTotal": 2100,
      "renderSeconds": 410.2,
      "secondsPerFrame": 0.195,
      "retries": 0,
      "ports": [8150, 8151, 8152, 8153],
      "encode": { "status": "ok", "file": "C:\\videos\\sendang\\sendang-video.mp4", "log": "C:\\videos\\sendang\\encode.log", "seconds": 12.4 },
      "mix": { "status": "ok", "file": "C:\\videos\\sendang\\audio\\vo-female\\mix.wav", "log": "C:\\videos\\sendang\\mix.log", "seconds": 1.1, "source": "timings.js", "skipped": [], "meanDb": -17.8, "maxDb": -1.7 },
      "mux": { "status": "ok", "file": "C:\\videos\\sendang\\sendang.mp4", "log": "C:\\videos\\sendang\\mux.log", "seconds": 0.8 },
      "qa": { "passed": true, "checks": [ { "name": "frames-complete", "status": "pass", "detail": "2100/2100 frames present, all > 10000 bytes" } ] },
      "output": "C:\\videos\\sendang\\sendang.mp4",
      "errors": []
    }
  ],
  "success": true
}
```

`status` is `"ok"` or `"failed"` per video; `errors` lists what went wrong.
`qa` is `null` when `--no-qa` was given.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Success (render: every video finished and QA passed, unless `--no-qa`) |
| 1 | Render, encode, mix, mux or QA failed — see the JSON summary `errors` |
| 2 | Bad input (missing folder/contents, `--workers` out of 1–8, bad flags, ffmpeg not found) |

## The harness port (`RENDER_PORT`)

`tools/render-all.mjs` serves the engine over HTTP. It reads `RENDER_PORT`
(default 8144, backward compatible). The CLI sets a distinct port per worker
(base + worker index) so parallel workers never collide. The reference copy
`render-all.mjs` in this folder is identical to the one in the projects.

## Files in this folder

| File | Purpose |
| --- | --- |
| `render-cli.mjs` | Main CLI (all commands) |
| `detect-specs.mjs` | Spec detection + worker-count recommendation (importable, standalone) |
| `render-all.mjs` | Reference copy of the frame harness |
| `ffmpeg-pipeline.mjs` | ffmpeg discovery, encode, mix, mux, QA helpers |
| `scaffold.mjs` | `init` — project scaffolding + style presets |
| `narrate.mjs` | `narrate` + `timings` — VoiceStudio/ElevenLabs generation, timings regen |
| `preview.mjs` | `preview` + `thumb` — single-frame capture, montage, thumbnails |
| `ops.mjs` | `doctor`, `estimate`, `clean`, `upload-package` |
| `README.md` | This file |
