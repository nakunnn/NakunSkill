## S07. 3D cartoon shorts (three.js)

Fast, dry explainer shorts told to "you": a big-headed cartoon hero acts out the story in small, densely dressed 3D sets lit by warm practical lamps. Every clause is a literal picture, every spoken number is an object that changes on its word, the painted face swaps on the stressed word, the camera never stops creeping. Matte shading, warm ink outlines, depth of field, bloom, 6-frame dissolves, bold white captions. 35 to 45 s (range 30 to 70), 9:16 first, 16:9 too. Two looks: Cinema (default: strong focus fall-off, warm bloom, vignette, faint grain) and Clean (brighter, flatter, for map and diagram explainers).

**Best route:** the shipped `toon` engine (Route 0) when present; otherwise three.js, because faces swapped per frame, word-keyed acting and the post chain are all pure functions of t and render headless with the shipped tools. Blender is S08.

### Fingerprint

| Property | Value |
|---|---|
| Aspect / master | 9:16 at 1080x1920 (primary), 16:9 at 1920x1080; 3D rendered at full size (outlines must stay crisp); drafts only at `--scale 0.5` |
| Frame rate | 30 fps on ones (the camera moves every frame); F = 1/30 s |
| Units | metres, floor y = 0, characters face +z |
| Ink | #2a1d17 warm brown-black, never pure black |
| Palette | skin pale #f8e2cc, light #f1d3b3, warm #e8bd93, tan #d29b6c, brown #a66d43, deep #6e4529, white-head #f4f3ef; core red #e2432f, orange #f08a2a, yellow #f6c945, green #5fae4a, teal #2f9c95, blue #3f6fd1, navy #1d2b4f, purple #7a4fc4, pink #ee7fa6; cream #f6ecd9, wood #a46a3c, dark wood #6e4325, steel #c9d0d8, gold #e9b44c, glass #bfe3f2, lamp glow #ffd28a, fire #ff8a2a, neon #ff3fa4/#33c7ff, sky #7ec4ef, sea #1f8ccf, sand #efd19a, grass #79b64a |
| Colour rule | saturated, never neon on surfaces; 2 to 3 tones per object; one complementary accent per set; the hero in one strong colour that contrasts with the set; always 6-digit hex |
| Line weights | world: head and torso 0.017 m (3.5 % of the 0.49 m head), limbs 0.0045, small parts 0.0055, fine 0.0035, props 0.6 to 1 % of their size. Screen: characters 4 to 14 px at 1080 wide; props 2 to 4 px |
| Fonts | captions Inter ExtraBold 800 (or any similar open-licence heavy sans) |
| Camera | vertical FOV 40 deg default (~50 mm on the 36 mm side of a portrait full-frame sensor); 34 ECU/CU (59 mm), 60 corridors/low/aerials (31 mm), 22 tele two-shot (93 mm) over blurred foreground. Tilt 6 deg above subject (18 extreme wides, 70 aerials). Roll 0, never shake |
| Framings (9:16) | head width / frame width, head centre from top: ECU 128 % / 44 %, CU 57 / 40, MCU 40 / 36, MS 27 / 32, MWS 19 / 33, WS 11 / 40, EWS 4 / 46, aerial 1.7 / 50 |
| Light rig | directional key + directional fill + rim from behind + hemisphere; per-mood numbers in the routes detail file |
| Shadows | soft PCF from the key only, 2048 map over 12 m (28 to 40 m outdoors) |
| Fog | exteriors only, linear #cfe8f6 from 40 to 160 m |
| Post, Cinema | DOF aperture 0.12 (amount 1), bloom 0.32 over threshold 0.82, vignette 0.28, grain 0.006, chroma fringe 0, sharpen 0.12, camera micro-drift 1 |
| Post, Clean | DOF amount 0.45, bloom 0.20 over 0.88, vignette 0.12, grain 0, fringe 0, sharpen 0.10, micro-drift 0.6 |
| Tone curve | linear light, soft shoulder `c / (1 + max(c - 0.8, 0) * 0.85)`, then sRGB; no filmic curve |
| Shot length | one shot per sentence, 2.5 to 5 s (travelling shots up to 10 s), a beat every 1.1 to 1.5 s, 10 to 13 shots in 40 s |
| Transitions | dissolve 6 frames (4 to 8; 11 for a slow change of place) on every sentence; match dissolve 7; zoom-through 9; whip 12 to 16 (same set only); flash 4; dip to black 16 (one time skip); hard cuts only in the five allowed cases below |

### Cast and stages

Full body table (regular/slim/round/strong/kid/elder), build steps, face table, set sizes: `../S07-cast-faces-stages.md`.

- **Body plan.** Sphere head directly on a bean torso (no neck, head bottom sinks into the shoulder dome), stick limbs, mitten hands, tiny rounded shoes. Law: head diameter 1 : torso 1.2 to 1.4 : leg 1.2 to 1.3 : limb thickness 0.05 to 0.07. Regular: head r 0.245, torso h 0.60, hip/waist/chest r 0.168/0.158/0.148, arm r 0.0115, leg 0.60, arm 0.50, height 1.63. Torso is a lathe bean (clothes painted on a canvas texture, trouser line at 30 % of torso height); head centre y 1.40 sunk 4 cm in; two-bone limbs by simple IK; hands are scaled spheres per grip (mitt/fist/open/point), held props parented to the grip point; hair shell at 1.03 R, hats lathes at 1.0 to 1.1 R; `MeshStandardMaterial` roughness skin 0.78, clothes 0.82, hands 0.7, metalness 0.
- **Identity and count.** Same recipe for everyone; told apart by top type/colour, hair cap or hat and ONE accessory. 2 to 4 per short: the hero ("you", one strong colour, identical every shot), 1 to 2 job-named supporting roles, optional calm extras. Objects can be characters (coin, pill, gate) with the same faces and limbs.
- **Face system.** A 512x512 transparent canvas of ink #2a1d17 features only, projected flat onto the head front along +z (turns and wraps with the head; never a billboard). Eyes x 184/328, y 254, whites rx 41 ry 45 with 11 px ink ring, pupil r 28 + catch-light; brows 70x10 px at y 196; mouth x 256, y 352. Pupils lead the head by 2 frames; lids 0 open, 0.45 sleepy, 0.5 half, 1 shut. Thirteen expressions plus sweat/blush/stress/tears/gloom extras are tabulated in the detail file.
- **Face rules.** Instant swaps: half-lid then shut (1 frame each), then the new face; shock faces skip that and pop at 85 % for 1 frame. Big swaps tip the head ~6 deg roll, alternating sides. Never lip-sync the narrator; only a short quoted line moves a mouth. An expression face is at least 8 % of frame width (subtle 15 %); faces without whites cannot blink or look.
- **Never:** breathing/idle sway; squash and stretch (except a 2 to 3 frame +24 % torso stretch in a startle); morphing faces; real people; a copied known character; a deep-skin face carrying a beat in a dim room unlit.
- **Stages.** 12+ story props per interior, dressed midground + far layer outdoors, no bare floor/wall over a third of the frame (sparse only for the one-swinging-bulb exception). Three depth layers from MS outward: blurred foreground within ~1 m of the lens, character plane, soft background. 2+ emissive practicals that bloom, ~6 real lights per shot, one ticking element, one original deadpan joke sign (4 words or fewer) where the camera lingers. Room typically 7 x 6 x 3 m, shell extending 6 m past the front; patterned surfaces, never a grey default floor. Chair seat 0.45, sofa 0.49, table 0.75, worktop 0.92, door 0.9 x 2.1. Rounded chunky shapes with telltale features; props rest on something, wall items/rugs/posters 1 cm off their surface; dress the side THIS camera sees. Facts are props (counters, calendars, gauges, highlighted documents); a screen-style view is a 1.5 to 3 s insert plus a reaction shot; at most one 2D label with leader line per short.

### Motion law

Exact blink/look/walk/sit/jolt/hop/fall timings and the camera-beat table: `../S07-motion-words-sound.md`.

**Pose to pose.** A move takes 2 to 6 frames on outCubic with no overshoot, the body follows 3 frames later, then the body is dead still. Life in holds comes only from the camera, the face, blinks, lights and particles.

| Event | Lands at |
|---|---|
| Gesture | end pose reached 4 frames before the stressed word (3 to 5) |
| Face swap | fully on 2 frames before the stressed word (0 to 6 before, never more than 3 after) |
| Startle (jolt, hop) | the impact + 4 to 6 frames, never a word |
| Reaction to a touch / a finished reveal | 2 to 4 / 6 to 10 frames after |
| A number's object | ON its word (a counter lands exactly on the spoken value) |
| A concrete noun's picture | within 0 to 10 frames of the word |
| Camera move / reaction push | within 3 frames of its word / 5 to 7 frames after the swap |

- One thing at a time: gesture holds 15+ frames, second arm starts ~10 frames after the first, back to rest over 8; gestures 4 to 6 frames, arms out 11. New face about every 1.2 s, emotional beat = chain of 2 to 3; dry line = deadpan 20 to 40 frames plus a nod. Blinks mostly free from swaps; held faces get seeded blinks (rules in detail file). Pupils on what is touched/wanted/feared; head max ~63 deg sideways, beyond that turn the body. Walks plant feet, never glide (walk 5.5 frames/step at 1.42 m/s), starting 0.3 s before the shot mid-stride.
- **Camera, every shot:** arrive moving (decelerating out of the dissolve over 0.7 to 1.2 s); live (creep 6 % of the distance per second after a 0.4 s ease-in, capped at 35 %, plus a wander of 0.4 % of the distance at 0.35 Hz); leave accelerating (cubic ease-in over the last 0.6 to 1.0 s, peak speed on the dissolve's middle frame). Reaction push +6 to 13 % over 19 frames; gag punch-in +15 % over 12 frames ENDING on the swap frame; reveal pull-out CU to WS over 1.0 to 1.6 s starting 0.55 s before the place word; full stops at most 2 per short, each under 1 s. A creep on a close-up pushes the head down toward the caption band: check every shot's last frame.
- **Shot planner.** New sentence = new shot (transition 0 to 3 frames before its first word), clause = beat, 2 to 4 beats per shot. Frame 1 mid-action, hook pays off by 2 to 3 s. CU reactions/gags, MCU default, MS hands/two-shots, MWS/WS walks/sets, EWS/aerial "where", top-down tables, POV "you see". One analogy as a real place per short; last shot loops into or bookends the first.
- **The five allowed hard cuts:** match on action; the same prop filling both shots; the end of a rush from outside to inside (or out of a zoom-through hole); under a 3 to 4 frame white flash; one quick jump in the same set (once).
- **Light is a beat:** an alarm turns the world red over 3 to 6 frames on its word; going deeper cools the key over 1 s; a day passing slides sunset to night over 0.6 s.
- **Banned:** static shots beyond the 2 stops, shake, idle breathing, lip-sync to the narrator, 2D panels over a character shot, rubber stamps and red verdict plaques, any notice that the voice is synthetic, smiles in a death or disaster beat (effort, fear, grief; the comedy stays in the objects).

### Words on screen and sound

- Captions: Inter ExtraBold 800, white, 72 px at 1080x1920 (86 at 1920x1080), black stroke 0.2 x size with round joins, thin white stroke 0.055 x size on top, soft shadow. Centred at 70.5 % of height (80 % in 16:9); the 66 to 76 % band never holds a face, eyes or key prop. 1 to 2 words, max 15 characters, function words glue to the next; on 3 frames before the first word, instant swaps, no highlight colour, drawn over transitions. In-world signs 4 words or fewer, dark on light.
- Narrator warm, dry, a little mischievous, ~215 wpm (205 to 240), 125 to 160 words for 35 to 45 s, pauses 0.2 s sentences / 0.18 commas, one 0.5 s beat filled with an effect. The hero never speaks.
- SFX only on visible events: 3 to 5 in the first 5 to 8 s, then 12 to 20 a minute, well under the voice (levels in the detail file). Cues: `pop`, `thud`, `whoosh`, `click`, `tick`, `ding`, `blip`, `riser`; splashes/coins/doors/glass from CC0 files in `assets/`. No music by default (optional bed ~18 LU under); final mix about -14 LUFS.

### Route 0: the shipped engine

Ships with its own engine `toon` (runtime `engines/toon/`, skill `engine-skills/toon-shorts/`). When `node TOOLS/engine.mjs where` finds the engines, use it for whole videos: cast, sets, faces, fonts and finishing are built. Read `guides/engines.md`, then the engine SKILL.md. Full notes: `../S07-routes-and-code.md`.

```
node TOOLS/engine.mjs new toon my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `toon` (runs on the host page: `engine.mjs frame / sheet / check / render` all work once the tool waits for the page to finish loading). Sample: `samples/toon` (a dressed kitchen, two characters, face swaps on words).

**project.json settings that matter**
- `format`: `vertical` (default, 1080 x 1920) or `landscape` (1920 x 1080). Any value other than `landscape` is vertical.
- `look`: `cinema` (default: soft key + rim light, depth of field on every shot, warm bloom, vignette, light grain) or `clean` (brighter and flatter: less depth of field, no grain, for map and diagram heavy videos).
- Optional, normally left to the look: `post` (bloom, threshold, dof, vignette, grain, ca, sharpen), `captions` (on, size, y, words), `camera.drift`, `transitions.duration`, `quality` (0.5 to 1, internal render scale), `brand.color`.
- `characters`: `main` (a cast id or an own character id: who `S.char('main')` is), `custom` (own looks: `{ "c_ab12": { name, role, body, skin, hair, top, bottom, shoes, hat, acc } }`), `palette: "white"` (white heads).
- The engine draws captions from `audio/timeline.json` by itself; keep faces out of the band at 66 to 76 % height.

**Read first (paths in the pack):** `engine-skills/toon-shorts/references/engine_api.md` (shot, S.place/room/prop, S.char + Actor timeline, S.camera, S.fx, S.info; section 12 worked examples), then `catalog.md` + `props.md`, then `sop.md`, `motion.md`, `style.md`, `PITFALLS.md`.

**Scene shape:** `shot({ say: 'first words', build(S) {...; return st} })`; `S.at('word')` for every time. Shots are placed from their `say` words, so the timeline must contain them, in order.

**App-only substitutes and limits** (full text in the routes detail file): `frame --scale 0.5` / `sheet --n 6` previews, `info` shot list, `check --layout` (still look at every shot), `events <dir>` writes `out/events.json` + draft `cues.engine.json` to review as `cues.json`. Faces ship in the engine (`lib/faces/`), no image generation. Custom characters hand-written in `settings.characters.custom` (6-digit hex). Music is `mix.mjs --music`, only if asked. `S.char` overrides replace whole parts; two-shots read best with `S.camera('creep', { on: [x, 1.2, z], frame: 3.4 })` between them. `--verbose` missing-font lines are harmless probing.

### Routes A and B

Full steps, light-mood table, post chain, snippets: `../S07-routes-and-code.md`.

- **Route A, three.js:** `new.mjs --size 1080x1920 --fps 30 --dur 40`, voice in `audio/voice.wav`, `captions.mjs --max-words 2`, storyboard row per clause first. Renderer `antialias: false`, `preserveDrawingBuffer: true`, pixel ratio 1, `PCFSoftShadowMap`, `NoToneMapping`; HalfFloat target (samples 4) + `DepthTexture`, post chain to canvas. Smooth-shaded `MeshStandardMaterial`, emissive only on real light sources (1 to 2, past bloom threshold), seeded canvas patterns, never photos. Inverted-hull ink outlines pushed along normals; skip glass, particles, parts under 2 cm. Keyed poses blended outCubic, constant between keys; expressions drawn once (open/half/shut), face layer a sphere at 1.004 R with planar UVs. Per-mood lights tabulated in the detail file, only the key casts shadows, hero lit by the scene never a private spotlight. Camera near 0.05 far 400, distance from the framing table. Transitions mix two targets, both cameras moving. Post: DOF (aperture 0.12, focus on eyes), bloom (threshold 0.82), sharpen, soft shoulder + grade, vignette, sRGB, grain. Captions on a 2D canvas over `#film`. Check stills + 12-frame sheet + six frames around each gesture/swap/transition, then `mix.mjs`, `render.mjs`.
- **Route B, Blender MCP:** S08 in full; keep cast, stages, motion, words, sound unchanged (same metres, face table, 30 fps timings). EEVEE, view transform "Standard"; Solidify flipped-normal outlines (0.017 head/torso, 0.0045 limbs) or Line Art for props; faces as 512 PNGs planar-mapped, constant interpolation; DOF f/2.0 to 2.8 CU/MCU, 8 to 11 wides (Clean double); bloom threshold 0.82; Bezier ease-out moves, Constant holds; captions via overlay page, `mix.mjs --mux`.
- **Which route:** three.js/Route 0 by default (pure function of t, one edit + one preview frame per fix, nothing extra to install). Blender when MCP is already running, richer shadows/AO are wanted, or assets exist to reuse.

### Shot cards

In `../S07-shot-cards.md`: **P28** whole 40 s cartoon explainer short, **P29** counter-top two-character dialogue (7 s, one quoted line), **P30** reaction close-up gag (deadpan to ring eyes, gag punch-in), **P31** number lands on word (16:9 Clean counter), **P32** dive into the machine (fly-through travelling shot). Where a card repeats fingerprint values, the fingerprint above wins.

### Known traps and ship check

Full table and checklist: `../S07-traps-and-ship-check.md`. Recurring failures: face creeping into the caption band (check each shot's LAST frame); 9:16 two-shot cut at the edges (within 1.2 m, staggered in depth); empty ceiling/floor/sky or the undressed side to camera; small props vanishing (CU or 3x gag scale); close-up cutting brows/eyes (cut skull, never eyes); face hidden behind prop/brim, no automatic check catches it (look at every still); face/gesture keyed to the word's end; frozen cast or idle sine bob; counter landing wrong or losing a digit to the push; grins before a death line; steam over a face; ~80 SFX a minute; NaN black squares from zero-size geometry; camera parked before the dissolve; red stamp/warning box (banned, show the limit inside the thing).

Ship only when: every clause has a literal picture, hook pays off by 2 to 3 s; no face/eyes in the 66 to 76 % band on any contact-sheet or last frame; expression faces 8 %+ of width, lit, frontal/three-quarter; interiors 12+ props, three layers, 2+ practicals; ink outlines, character lines 4 to 14 px; instant swaps, no morph, no narrator lip-sync; faces 0 to 6 frames before words, gestures landed 3 to 5 before, numbers exactly on their words; six-frame strips show move-then-dead-hold, feet never slide; camera always moves (max 2 stops); dissolves 4 to 8 frames both shots moving, hard cuts only the five; Cinema CU blur 1 to 1.5 % of width, Clean sharp and grain-free; no blown whites but lamp glows, no flicker; captions 1 to 2 words at 70.5 % (80 % landscape); 12 to 20 SFX a minute, ~-14 LUFS; last shot loops/bookends, last word ends ~0.25 s before the final frame; everything original, no stamps or synthetic-voice notice.

## Detail Files

- `~/workspace/custom-skills/redz-animation-kit/S07-cast-faces-stages.md` — full body table and build, identity/count, face system with all 13 expressions and extras, face rules, stage dressing and prop sizes. Open when building characters, faces or sets.
- `~/workspace/custom-skills/redz-animation-kit/S07-motion-words-sound.md` — exact motion timings (blinks, looks, walks, sit/stand/jolt/hop/fall, hands), camera-beat table, shot planner, caption geometry, narrator and SFX levels. Open when timing acting, camera, captions or sound.
- `~/workspace/custom-skills/redz-animation-kit/S07-routes-and-code.md` — Route 0 in full with app-only substitutes and limits; Route A three.js step by step, light-mood table, post chain, face/caption snippets; Route B Blender differences. Open before any build.
- `~/workspace/custom-skills/redz-animation-kit/S07-shot-cards.md` — copy-ready prompt cards P28-P32 with placeholders and checks. Open when starting from a card.
- `~/workspace/custom-skills/redz-animation-kit/S07-traps-and-ship-check.md` — full known-traps table and full pre-ship checklist. Open when a frame looks wrong and before rendering/shipping.
