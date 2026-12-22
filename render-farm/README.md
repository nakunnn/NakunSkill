# render-farm

Parallel render orchestrator for code-based animation videos (canvas / three.js
engines). CLI-only, no GUI — it exists for AI agents to call. It renders video
folders in parallel, sized to the PC it runs on.

## What a video folder needs

Each video folder must contain:

- `index.html` — the animation engine (must set `window.__ready = true` and
  expose `window.renderAtTime(t)`)
- `timings.js` — scene timings, loaded by `index.html`
- `assets/fonts/` — fonts used by the engine
- `node_modules` — must resolve `playwright` (a symlink to a folder that has
  it is fine; that is how the existing projects do it)
- `tools/render-all.mjs` — the frame harness (reference copy in this folder)

The orchestrator refuses to run if `index.html` or `tools/render-all.mjs` is
missing, and refuses `--workers` above 8. It never deletes frames.

## Commands

### `detect` — specs + recommended worker count

```sh
node render-farm.mjs detect
```

```json
{
  "platform": "win32",
  "cpu": { "model": "Intel(R) Core(TM) i5-1145G7", "cores": 4, "logical": 8 },
  "ramGB": 16,
  "gpu": "Intel Iris Xe",
  "integrated": true,
  "gpuCap": 2,
  "workers": 2,
  "reason": "GPU-bound: integrated GPU caps at 2 workers",
  "limits": { "ramWorkers": 5, "cpuWorkers": 7, "gpuCap": 2 }
}
```

`detect-specs.mjs` can also be used standalone (`node detect-specs.mjs`) or
imported (`import { detectSpecs } from './detect-specs.mjs'`).

### `render` — render one or more videos

```sh
node render-farm.mjs render <video-dir> [video-dir...] --frames 2100 [--gpu 1] [--workers N] [--encode] [--base-port 8150]
```

| Option | Default | Meaning |
| --- | --- | --- |
| `--frames N` | `2100` | Total frames: renders frames `0..N-1` (2100 = 70 s @ 30 fps) |
| `--gpu 1` | off | Pass `RENDER_GPU=1` to workers (real GPU instead of SwiftShader) |
| `--workers N` | detected | Override the detected worker count (max 8) |
| `--encode` | off | After frames are complete, encode video-only with ffmpeg |
| `--base-port N` | `8150` | First worker port; worker *i* uses base + *i* |

Environment passed through to workers: `RENDER_GPU`, `RENDER_EXECUTABLE`
(browser executable, e.g. Brave on the render PC), `RENDER_FFMPEG`.

Typical run on the render PC (foreground session, held open — never a
detached launch, which the OS may kill when the launcher session ends):

```powershell
$env:RENDER_GPU = "1"
$env:RENDER_EXECUTABLE = "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"
node render-farm.mjs render C:\videos\sendang C:\videos\lorong-bambu --frames 2100 --gpu 1 --encode
```

## Worker-count logic (conservative by default)

- RAM: each worker (browser + Node) needs ~3 GB → `ramWorkers = floor(ramGB / 3)`
- CPU: each worker uses ~1 core → `cpuWorkers = logicalCores - 1` (leave 1 core
  for the OS / agent)
- GPU: integrated GPU (Iris Xe / Intel UHD / Vega) caps at 2 workers;
  discrete GPU (NVIDIA / AMD) caps at 4; unknown GPU is treated as
  integrated
- `workers = max(1, min(ramWorkers, cpuWorkers, gpuCap))`, never more than
  the number of videos (Mode A) or frame chunks (Mode B)

### Worked example — render PC: 4 core / 8 thread, 16 GB RAM, Intel Iris Xe

| Limit | Calculation | Value |
| --- | --- | --- |
| RAM | floor(16 / 3) | 5 |
| CPU | 8 − 1 | 7 |
| GPU | integrated Iris Xe | 2 |
| **Workers** | **min(5, 7, 2)** | **2** |

GPU-bound: 2 workers. A single heavy render already slows from ~0.259 to
~0.321 s/frame in heavy scenes, so the integrated-GPU cap stays at 2 even
though RAM and CPU would allow more.

## Parallel modes

- **Mode A — multi-video.** 2+ videos: one worker per video, all at once.
  Each worker gets its own port, its own output dir and its own log file.
- **Mode B — split single video.** 1 video with workers > 1: the frame range
  is split into N contiguous ranges (e.g. 2100 frames / 2 workers = 0–1049
  and 1050–2099). Workers write into the SAME `frames/` dir — ranges never
  overlap, so this is resume-safe. After all ranges finish, every frame is
  verified (exists and > 10000 bytes, the harness resume threshold).

## Worker management

- Workers are foreground child processes: `node tools/render-all.mjs <start>
  <end>` with `RENDER_PORT` = base + worker index, `RENDER_OUT` = `frames`,
  and `RENDER_GPU` / `RENDER_EXECUTABLE` passed through.
- Each worker's progress lines go to a per-worker log file
  (`<video-dir>/logs/render-farm-worker-N.log`) AND to the orchestrator's
  stdout prefixed with `[worker-N]`.
- A worker that exits non-zero is retried ONCE from its checkpoint (the
  harness resumes by skipping existing frames > 10000 bytes), then reported
  as failed in the JSON summary. Other workers are never killed because one
  failed.

## Encode step (`--encode`)

After a video's frames are complete, ffmpeg runs on the render PC
(video-only; mixing/muxing/QA happen on the agent side) with the proven
shape — no `-movflags +faststart`, no `filter_complex`:

```sh
ffmpeg -y -framerate 30 -start_number 0 -i frames/frame-%04d.png \
  -frames:v <N> -t <N/30> -c:v libx264 -pix_fmt yuv420p \
  -crf 18 -preset medium <video-name>.mp4
```

ffmpeg output goes to `<video-dir>/encode.log` (never piped through the
shell) and the exit code is checked. Output file: `<video-dir>/<video-name>.mp4`.

## Output contract

Progress lines are plain text so the agent can follow the run live. The run
ends with a single JSON summary on stdout:

```json
{
  "mode": "B-split-single",
  "workers": 2,
  "workerReason": "GPU-bound: integrated GPU caps at 2 workers",
  "specs": {
    "cpu": { "model": "...", "cores": 4, "logical": 8 },
    "ramGB": 16,
    "gpu": "Intel Iris Xe",
    "integrated": true
  },
  "frames": 2100,
  "totalSeconds": 412.5,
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
      "ports": [8150, 8151],
      "output": "C:\\videos\\sendang\\sendang.mp4",
      "encode": { "status": "ok", "file": "C:\\videos\\sendang\\sendang.mp4", "log": "C:\\videos\\sendang\\encode.log", "seconds": 12.4 },
      "errors": []
    }
  ],
  "success": true
}
```

`status` is `"ok"` or `"failed"` per video; `encode` is `null` unless
`--encode` was given; `errors` lists what went wrong (missing/small frames,
worker exit code, encode failure). `output` is the encoded `.mp4` when
`--encode` succeeded, otherwise the `frames/` directory.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Every video succeeded (all frames verified, encode ok if requested) |
| 1 | At least one video failed — see the JSON summary `errors` |
| 2 | Bad usage (missing video folder contents, `--workers` out of 1–8, bad flags) |

## The harness port (`RENDER_PORT`)

`tools/render-all.mjs` serves the engine over HTTP. The port used to be
hardcoded to 8144; it now reads `RENDER_PORT` (default 8144, backward
compatible — no `RENDER_PORT` means port 8144 exactly as before). The
orchestrator sets a distinct port per worker so parallel workers never
collide. The updated harness is in both project copies and as the reference
copy `render-all.mjs` in this folder.

## Files in this folder

| File | Purpose |
| --- | --- |
| `render-farm.mjs` | Main CLI orchestrator (`detect`, `render`) |
| `detect-specs.mjs` | Spec detection + worker-count recommendation (importable) |
| `render-all.mjs` | Reference copy of the updated frame harness |
| `README.md` | This file |
