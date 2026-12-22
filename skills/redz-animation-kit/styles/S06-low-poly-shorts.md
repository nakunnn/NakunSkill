## S06. Low poly shorts (game-capture people, one shot per clause)

A narrated short that looks like a capture from a modern low-poly 3D game: rigged low-poly people playing motion-capture clips in ready-made sets (casino, office, street, hospital, lab), drawn at a tiny internal resolution, scaled up soft, then sharpened until edges halo and fringed in red and blue. Every clause of the voice gets its own literal picture; numbers appear as 8-bit banners and bold callouts inside the picture, next to the thing they count. Two looks: **Bright** (flat daylight, saturated, small yellow lowercase captions, 30 to 45 s, about 30 cuts a minute) and **Moody** (dark rooms, warm key on the subject, glowing lamps, heavy halos, white captions, 45 to 90 s, about 24 cuts a minute). Master 1080 x 1920 (9:16) or 1920 x 1080 (16:9), 30 fps, full-rate motion (no animating on twos).
**Best route:** shipped `lowpoly` engine (Route 0); otherwise three.js (`AnimationMixer.setTime(t)` is exact; low-res + sharpen + fringe is one shader pass).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 9:16 default; 16:9 as a reframed second version (re-aim every camera, never just crop) |
| Master / internal | 1080 x 1920 (or 1920 x 1080); short side 320 px (Bright: 320 x 568) or 270 px (Moody: 270 x 480), long side = short x 16/9 rounded to even. Usable 240 to 540 px short side; below 240 faces stop reading, above 540 the look turns clean |
| Upscale / fps | Bilinear (soft), NOT nearest — the softness is the style, never "fix" it. 30 fps, every frame animated |
| Palette, Bright | sky `#659dda`, horizon haze `#dcebf9`, grass `#808851`, caption yellow `#f0f000`, fact yellow `#ffd21a`, hazard `#f2c200`, void teal `#34808d`, void purple `#4e0170`, void red `#440201`, radio green `#3cff3c`, skin `#e0ac8a`, brand accent `#f0c000` |
| Palette, Moody | room black `#070408`, fog `#06080f`, navy `#0a192f`, felt `#0f5a2a` / `#024a1c`, dealer red `#ab3a27`, loss red `#e8231d`, chip blue `#536b9d`, gold `#c69c73`, lamp `#ffcf86`, money green `#36e24a`, cream `#efe6d2` (instead of white paper), ink `#101014` |
| Callout colours | gain `#36e24a`, loss `#e8231d`, fact `#ffd21a`, blue `#3aa0ff`, orange `#ff8a1c`, pink `#ff4fa3`, cyan `#3ff0ff`; UI panel blue `#2186e8` |
| Fonts | Inter 700 / 800 (any similar open-licence heavy grotesque) for captions and numbers; an original 5 x 7 pixel font (capitals, digits, `$ % + - / : ! ?`) for 8-bit banners and labels |
| Camera | Vertical FOV 56 deg default Bright (about 22.6 mm on a 24 mm-tall sensor), 42 deg Moody (31 mm); face close-up 72 deg Bright (16.5 mm) / 42 deg Moody; insert 50 deg + 14 deg dutch; POV 68 deg; low 64 deg; never above 84 deg. Subject fills 74% of frame height by default (face 74%, insert 62%, wide 45%, low 70%, top-down 60%) |
| Light, Bright | Hemisphere sky `#dcebf9` / ground `#8c8a62` at 2.1; one directional `#fff3e0` at 1.6 from (4, 9, 6) aimed at (0, 0.8, 0); NO shadows; outdoors ambient 2.1, interiors 1.5 |
| Light, Moody | Hemisphere `#2a3f66` / `#0a0a12` at 0.55; warm spot `#ffc98a` at 40 to 80 (45 default), range 20 m, cone 42 to 46 deg, penumbra 0.65, decay 1.6, 3 m above and in front of the SUBJECT, following it shot by shot; blue rim `#4a6fb0` at 0.45 from (-5, 4, -3); lamps = emissive bulb + point `#ffc070` 9, range 7 m, decay 1.8; neon pair `#ff2fb0` / `#2fe0ff` at 18 for club rooms |
| Shadows / fog | Bright: no shadows, linear haze `#c9dcef` 30 m to about 260 m. Moody: soft shadows (1024 map, blur radius 4, bias -0.0006, normal bias 0.03), exponential fog `#06080f` density 0.05, background the same |
| Sharpen | Unsharp at internal res: `c + k * 1.7 * (c - mean of 4 neighbours)`; k = 0.28 Bright, 0.75 Moody (clear 1 px halos) |
| Chroma fringe | Red/blue sampled outward/inward from centre; offset = ca x 1 internal px x (1.2 + 6 r^2); ca 0.35 Bright, 1.0 Moody (about 1 px centre, 2 to 3 px corners). Overlay text gets 55% of the same fringe |
| Bloom / vignette / grain | Half-res bright pass, threshold 0.88 Bright / 0.82 Moody (soft knee +0.25), 4 separable blur passes, added 0.18 / 0.40; soft shoulder above 0.85 luminance. Vignette 0 Bright, 0.5 Moody (darkening 12% to 72% of radius). No grain |
| Optional PS1 toggles | Off by default, only for a "retro console" brief: vertex snap to (internal W/2 x internal H/2), affine texture warp, 4 x 4 Bayer dither to 32 levels per channel |
| Shot length | Bright median 1.5 s, 28% under 1 s, 30 to 33 cuts/min. Moody median 1.8 s, mean 2.4 s, about 24 cuts/min. Never above 4 s unless the camera travels |
| Transitions | Bright 90% hard cuts, rest push wipes (mostly vertical), 7-strip blinds, colour-shift time lapse. Moody 85% hard cuts, pixel-mosaic dissolve for a state change of one object, white flash on a shock (peak 70% white, 0.1 s), drop to black, split screens with a 1.5 px white seam. All 0.36 s |

### Cast and stages

Dimensions, set list, primitives: `../S06-cast-stages-words-sound.md`.

- Source: a CC0 low-poly character pack (realistic low-poly bodies, not toy-rounded) plus a CC0 universal animation library sharing that pack's skeleton (Quaternius publishes both), loaded as GLB. One video = one pack style; never mix rounded toy people with realistic ones. Height 1.6 to 1.9 m at real scale; seats 0.45 m, desks 0.75 to 0.78 m, standing work surface 1.0 m (standing typing hands at 1.03 m).
- One recurring protagonist with costume and expression changes, plus roles (dealer, doctor, boss, clerk, police, stranger); same body, hair and outfit colours for a role across the whole video.
- Faces are drawn, not modelled: a 3 x 3 canvas expression sheet (neutral to laughing; eyes/mouth separate layers), one cell on a plane/decal on the head front, changed on the feeling word, never on a timer.
- Outfits must read as cloth (no skin-coloured tops): dark suits `#1d2230`, dealer vest `#ab3a27`, scrubs `#4fa3a5`, lab coat `#e6e6df` (not pure white), police `#1f3466`.
- Never: T-poses on screen, sliding feet, photos of real faces, a real person's likeness, platform logos, three people side by side across a 9:16 frame (stack them along the camera axis).
- Sets from CC0 packs (Kenney, Quaternius; textures Poly Haven, ambientCG): casino, office, street, hospital, lab and the usual rooms/places (full list in detail file). Rooms are closed boxes (3.0 m ceiling, typically 8 x 8 m), camera always inside; exteriors need ground at least 20 m in radius plus haze.
- Three depths in every frame (foreground prop or shoulder, subject, background dressing or extras); no empty floor in the bottom third. Furniture faces its use: chairs share the sitter's yaw and face their table; signs sit 1 cm in front of their wall; rugs scale in width with a fixed 1 to 2 cm height (uniform scale makes an 18 cm slab).
- Symbolic "void" sets for abstract beats: flat teal `#34808d`, glowing grid floor, black with white grid, wavy purple `#4e0170` or red `#440201` backdrop, star field. ONE object plus one label or number, lit hemisphere 1.4 + white key 1.8.
- Prop sizes are approximate (+-30%): explicit height next to a person; stack vertically in 9:16 (coin stack, not a row). Moody: no white under a lamp — cream/grey paper and tops; glow only lamps, screens, neon.

### Motion law

- People ALWAYS act: a clip that fits the words (talk, phone call, typing, point, shrug, facepalm, hands on head, cheer, pick up, sit, fall, get up), an expression, a head turn toward what matters. Idle is the fallback, never the plan.
- Blend clips 0.2 to 0.25 s. Non-looping gestures start and end on idle; start a gesture after a walk has ended, not during it.
- Walks: move the root at the clip's own ground speed (measure the planted foot over one cycle on this body), about 2 steps a second; never slide a body by hand. Walk at least 1.2 m; a walk crossing a shot starts at the shot's first frame. Planted-foot slide under 3.5 cm.
- Head turns at most 70 deg from the body; beyond that turn the body first (yaw = atan2(dx, dz)). Hand-overs: the giver's hold ends at time T and the taker's begins at T, both hands at the prop at T.
- The camera ALWAYS moves: default push-in of 5 to 6% of the distance per second, eased in-out cubic. Others: drift sideways, orbit 6 to 12 deg/s, dutch push 10 to 25 deg (16 default), insert macro with 14 deg dutch, wide-angle face close-up, POV from a person's eyes, top-down over tables and beds with a slow turn, tracking alongside a walker at hip height 0.6 m, follow from behind at 1.7 m, fast pull-out over 10 frames (0.33 s) from insert to wide. A push needs at least 2.5 s to read.
- One clause = one shot: split the timed script at commas, "and", "but", "so", "because", "which", or a new verb; 4 to 8 words = 1.2 to 2.5 s; a 2 to 3 word punch = 0.6 to 1 s. Cut on the last word of the clause.
- Frame 0 is a finished, lit, moving shot of the strongest moment (the hook). The last shot lands a punchline image or replays the opening so the video ends on its first frame (a loop). Nothing after the last word.
- Banned: red rubber-stamp verdicts ("DENIED", "CLOSED"), any on-screen notice about the voice, strobing white flashes on every bolt (flash once, about 0.1 s), cutting faster than a shot can be read.

### Words on screen and sound

Exact callout/panel geometry and SFX list: `../S06-cast-stages-words-sound.md`.

| | Bright | Moody |
|---|---|---|
| Caption | Inter 700, 46 px, `#f0f000`, black stroke 5.5 px, centre at 67.5% of height, all lowercase, trailing comma removed, 2 to 4 words, max 26 characters | Inter 800, 50 px, `#ffffff`, black stroke 7 px, shadow `rgba(0,0,0,0.55)` offset 2, 3 px, centre at 75%, sentence case, 2 to 5 words, max 24 characters |
| 16:9 / width | Captions at 82% of height; one line, shrink to fit 90% of width (70% in 16:9) | same |

- Chunk breaks at a pause over 0.28 s, at punctuation once 2 words are in, or at the limit; join a lone one-word chunk to the one before. Hard swaps, no animation; a chunk stays until the next starts or 1.2 s after its last word.
- In-picture numbers, one at a time, anchored to and following their object, never on a face or hair, never in the caption band: **num** Inter 800 110 px, black stroke 16% of size, drop shadow offset 6% / 8% at 85% black, gradient to 18% darker, green gains / red losses / yellow facts, optional sub line at 45% size; **banner** (8-bit) pixel font 70 px tall (10 px per font pixel), white on red `#e8231d` bar, 3 font-pixel padding, darker bar (35% darker) offset one font pixel down-right; **pixel** label 56 px, green, dark-green outline `#04210a`. Pop in over 0.25 s with back-overshoot (scale about 1.15 peak), float 4 px at 1.6 rad/s, fade out 0.15 s; hold every text at least 1.5 s after it settles.
- Game-UI panels 640 x 340 px, blue `#2186e8` bevelled frame, 6 px dark inner line, title 92 px, sub 34 px. LIVE scoreboard: red `#e8231d` tag 120 px wide, Inter 800 at 36 to 40 px. Minimum text height 26 px on the 1080-wide master; keep the bottom 20% of the picture free of important action.
- Voice: deadpan third person (Bright: weird facts, dumb crimes, body horror) or second person ("You run a casino...", Moody, ends on a rhetorical question), 3.3 to 3.4 words a second (about 200 wpm), speech from 0.1 s, almost no pauses.
- SFX only on picture events, never on every cut (whoosh, pop, coin/cash, thud, glass, door, phone ring, typing cut with fade, chips, gasp, heartbeat). Prefer whole CC0 recorded packs (Kenney audio); synthesized pop / click / tick / whoosh / thud are fine. Music: none by default (the user's choice); if asked, one quiet bed about 27 dB under the voice. Ambience only when needed (rain/crowd/city -40 to -34 dB, room tone at most -45 dB). Master -14 LUFS integrated, true peak -2 dBTP, voice always on top (method K5).

### Route 0: the shipped engine

Engine `lowpoly` (runtime `engines/lowpoly/`, skill `engine-skills/lowpoly-shorts/`). When `node TOOLS/engine.mjs where` finds the engines, use it for whole videos: cast, sets, faces, fonts and finishing are built. Read `guides/engines.md`, then the engine SKILL.md.

```
node TOOLS/engine.mjs new lowpoly my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `lowpoly` (runs on the host page: `engine.mjs frame / sheet / check / render` all work). Sample: `samples/lowpoly`.

**project.json settings that matter**
- `format`: `vertical` (default, 1080 x 1920) or `landscape` (1920 x 1080). Any value other than `landscape` is vertical.
- `look`: `bright` (daylight, saturated sets, 320 px internal, small yellow lowercase captions) or `moody` (dark rooms, warm key, 270 px internal, heavy sharpening, colour fringe, vignette, bold white captions).
- Optional, normally left to the look: `render.short` (internal pixels, 160 to 720), `post` (sharpen, ca, bloom, vignette, grain), `captions` (on, size, y, case), `camera` (push, shake), `transitions.duration`, `ps1` (snap, affine, dither), `brand.color` ('#rrggbb').
- The engine draws captions from `audio/timeline.json` by itself. Never "fix" the soft low-res upscale: it is the style.

**Read first (paths in the pack)**
1. `engine-skills/lowpoly-shorts/references/engine_api.md` (shot, S.person, sets, kit, callouts, cameras, transitions)
2. `engine-skills/lowpoly-shorts/references/library.md` and `references/motion.md` (asset ids, mocap clip names)
3. `engine-skills/lowpoly-shorts/references/style.md`, then `PITFALLS.md`

**Scene shape:** `shot({ say: 'first words', set: 'office', build(S) {...}, trans })`. Shots are timed from their words in the timeline (`say`), so the timeline must contain the scene's words. Library ids are plain strings in the scene files: the engine scans and preloads them from `__lib/` (served by engine.mjs from `engines/lowpoly/library`). The hero is `S.person({ ...HERO })` from `models.js`; without the app the main character falls back to the roster default.

**App-only steps and limits** (full substitutes in `../S06-routes-and-code.md`): `check_preview`/`render_frames` -> `frame --scale 0.5`/`--times` + `sheet`; `check_layout` -> `check --layout` (still look at every shot); `events <dir>` writes `out/events.json` + draft `cues.engine.json` for `mix.mjs`; `lowpoly_asset` unavailable — search `engines/lowpoly/library/index.json` + `previews/*.webp`, new .glb in the project's `library/` with its own index entry, CC-BY credits from `library/CREDITS.json`; `sfx()` is silent outside the app — hand-write `cues.json`, run `mix.mjs`, no music bed; captions are engine-drawn (`captions.mjs`, then `timeline`). `--verbose` missing orbitron/share-tech fonts is harmless (engine uses its Inter). `S.callout(..., {x,y})` does not exist: no `on` = 30% height, nudge `dx`/`dy`. Seated typing: `person.sit({pos:[0,.45,-.75], ry:Math.PI}, {enter:false, clip:'G_Typing_Seated_Loop'})`, camera `side` 60 to 90.

### Routes A and B

Full steps, commands and code snippets: `../S06-routes-and-code.md`.

- **Route A, three.js:** master-size project, uncompressed GLB only (no Draco/Meshopt/KTX2, under about 8 MB); `captions.mjs --max-words 4` (Bright) or `5` (Moody), clause shot table from `words.json`. Renderer `antialias:false`, `preserveDrawingBuffer:true`, pixel ratio 1, sRGB, tone mapping off, `PCFSoftShadowMap` (Moody casts). Low-res HalfFloat target, Linear filters, **depth buffer mandatory**. `MeshStandardMaterial` roughness 0.8 to 1, metalness 0 (`flatShading` primitives only); `vertexColors` off if the GLB stores a mask there (black heads); screens/lamps/neon `MeshBasicMaterial`, Moody nothing else above 0.8 luminance. `SkeletonUtils.clone()` per person, one mixer each, `mixer.setTime` manual cross-fade; hair re-bound to the body's own skeleton; head offsets need `skeleton.pose()` + sampling tracks each frame or they pile up. Sets as Groups toggled per shot; Moody spot re-aimed at subject every frame; camera pure function of `(shot,t)`, in-out cubic, inside rooms. Post: scene to low-res target, bloom at internal res, ONE full-size pass (bilinear, sharpen, fringe, bloom, shoulder, grade, vignette); transitions mix two low-res targets first. Overlay canvas at master size, callouts projected and clamped 14 to 86% width, 8 to 90% height.
- **Route B, Blender MCP:** EEVEE at internal res, view transform **Standard** (AgX/Filmic wash out both looks), film filter 0.5 px or less, ffmpeg bilinear upscale + unsharp/rgbashift/vignette; captions via overlay page, never Blender text. Sensor Vertical 24 mm (22.6/31/16.5/25.7 mm). CC0 cast + library, NLA blends 6 to 8 frames, walks at measured ground speed, never Mixamo clips. Glare bloom (4.2+) threshold 0.82 to 0.88 mix 0.18/0.4; Moody fog Mist pass to `#06080f`, not volume.
- **Which route:** three.js/Route 0 by default (deterministic, frame-exact, minutes). Blender for many-people soft shadows, hand-tuned contacts, or an existing .blend rig; its ffmpeg fringe is uniform, not radial — acceptable, slightly flatter.

### Shot cards

In `../S06-shot-cards.md`: **P23** whole vertical low-poly short, **P24** Moody casino number banner, **P25** Bright clinic walk and track, **P26** lab void explainer orbit, **P27** office dutch insert pull-out. Where a card repeats fingerprint values, the fingerprint above wins.

### Known traps

Full table in `../S06-traps-and-ship-check.md`: no depth buffer (hair/walls over people); Moody silhouettes and bloom-eaten whites (key follows subject, non-lights under 0.8, paper cream); black heads (vertex-colour mask off), hair 180 deg (bind to body's own skeleton); chair yaw +180, uniform rug slab, deep seat swallowing calves; props off palm (within 3.5 cm), rotated sitting clip for asleep (lying clip, root surface minus 0.42 m); gestures during walks, `lookAt` head twist (turn body, head under 70 deg), side-by-side tiny in 9:16 (stack on camera axis); labels on hair, teal trees/salmon rocks/skin tops, 67.5% captions in 16:9 (use 82%); strobing flash (once, 0.1 s, 70%); archive SFX rate limits/speech "whoosh" (CC0 packs); dead music slider (normalise to -16 LUFS first).

### Ship check

Full checklist in `../S06-traps-and-ship-check.md`. Verify: internal res + bilinear upscale; 300% crop halos/corner fringe; clause-per-shot counts, none over 4 s without travelling camera; frame 0 hook, last frame loop/punchline, nothing after last word; camera moves every shot; fitting clips, no T-pose; walk slide under 3.5 cm, feet not floating/sinking; no intersections (0.6 m apart), props within 3.5 cm of palm; Moody never silhouette, at least 23% near black, no white-out; Bright saturated, no shadows/haze; captions exact; one anchored callout at a time, at least 26 px, off faces/hair, held 1.5 s; numbers/counts match voice; no stamps/voice notice/brands/faces; -14 LUFS, peak at or below -2 dBTP, SFX on picture events only; deterministic re-render; CC-BY credits in description.

## Detail Files

- `~/workspace/custom-skills/redz-animation-kit/S06-cast-stages-words-sound.md` — full cast (incl. primitives fallback dimensions), stages/set list, callout and panel geometry, sound/SFX rules. Open when building people or sets, or placing text.
- `~/workspace/custom-skills/redz-animation-kit/S06-routes-and-code.md` — Route 0 substitutes/limits; Routes A/B step by step, snippets, Blender script, ffmpeg finish. Open before any build.
- `~/workspace/custom-skills/redz-animation-kit/S06-shot-cards.md` — copy-ready prompt cards P23–P27 with placeholders and checks. Open when starting from a card.
- `~/workspace/custom-skills/redz-animation-kit/S06-traps-and-ship-check.md` — full known-traps table and full pre-ship checklist. Open when a frame looks wrong and before rendering/shipping.
