## S15. Roblox-style story shorts (block characters)

Vertical 9:16 story shorts acted by blocky toy-like avatars: six-part block bodies (head, torso, two arms, two legs), flat face decals, simple bright block worlds, and a fast narrator ("In this world, every time you sneeze, you teleport..."). Every clause is acted literally, a cut lands every 1 to 1.5 s on the words, the camera never stops moving, white captions sit in the upper fifth, and a deep boom lands on each punchline. Typical length 30 to 50 s, 25 to 45 shots.

**Originality rule:** "Roblox-style" here is only a plain description of a blocky look. Every character, face and asset in this chapter is original geometry and original drawings made in code. Use no platform logos, no catalogue faces, no catalogue items or avatars, no platform UI, fonts or sounds. This skill is not affiliated with, endorsed by or connected to the platform or its owner.

**Best route:** three.js (boxes, three lights, a canvas face texture; 40 word-timed cuts easiest in one page); shipped `roblox` engine (Route 0) for whole videos when present; Blender only for a big hand-modelled set or nicer global light.

### Fingerprint

Full palettes, set colours and sky values: `../S15-cast-faces-stages.md`.

| Property | Value |
|---|---|
| Aspect | 9:16 only |
| Master resolution | 1080x1920, rendered at full size (no low-res pass) |
| Frame rate | 30 fps; continuous motion (no on-twos rule) |
| Units | 1 unit (u) = one block step; avatar 5.3 u tall with hair, 4 u wide arm to arm; floor y = 0; room ceilings y = 10 |
| Defaults | skin #f2c99b, shirt blue #2b62d9, trousers ink #1d1f2a, hair dark brown #3b2416; face ink #111111 on a transparent texture, whites #ffffff, tears #7fc8ff, blush #ff8a8a |
| Materials | MeshStandardMaterial, roughness 0.5 (skin) to 0.6 (clothes), 0.85 to 0.9 (floors, grass), metalness 0; boxes with rounded edges (radius 0.08 limbs, 0.1 torso, 0.3 head) |
| Camera | Perspective, vertical FOV 50 deg (full-frame equivalent about 26 mm vertical); close-up at head height 4.6 u, 4.4 u in front of the face; every shot moves by itself (see Motion law) |
| Light rig (day) | Hemisphere sky #dfeeff / ground #8a7a64 at 1.25; sun (directional) #fff6e8 at 2.4 from offset [12, 30, 16]; ambient #ffffff 0.40; exposure 1.05 |
| Light rig (indoor) | Hemisphere #fffaf0 / #9a8c78 at 1.35; sun 1.6; ambient 0.50; exposure 1.05; ceiling point lights #fff1d8 intensity 30, distance 30, decay 1.6 at y 9; emissive white ceiling panels 3 x 0.2 x 1.4 |
| Light rig (night) | Hemisphere #5a6fb0 / #1a1d2e at 0.55; sun #9fb4ff 0.5; ambient 0.20; background #0a1030; exposure 1.0; cool point lights #b8c8ff intensity 20, distance 26 |
| Shadows | Sun casts PCF soft shadows: map 2048, bias -0.0004, normal bias 0.03, radius 4, shadow box +-30 u (40 outdoors) |
| Tone | ACES filmic tone mapping, sRGB output |
| Post | Soft vignette always on: radial from 0.30 H to 0.75 H, black at alpha 0.28. No grain. Optional per-range grade (bloom, tint, contrast) only for a deliberate mood beat |
| Shot length | 0.3 to 2.0 s, median about 1.15 s; 25 to 45 shots per 30 to 50 s |
| Cuts | Hard cuts on word starts; optional whip on a cut (0.16 s, blur 22 px, zoom +8 %); white flash 0.25 s; fades only at the very end |

### Cast, faces and stages

Full body table, hair/accessory lists, all 13 expressions with exact drawing numbers, room/prop sizes: `../S15-cast-faces-stages.md`.

**The block body** (origin between the feet, +z = face side): hips pivot y 2.0; torso 2 x 2 x 1 (radius 0.1) centred y 3.0, shirt print on the front; arms 1 x 2 x 1 (0.08), shoulder pivots x +-1.5, y 3.5, hanging y 4.0 to 2.0; legs 1 x 2 x 1 (0.08), hip pivots x +-0.5, y 2.0, to the floor; neck y 4.0; head 1.25 x 1.2 x 1.2 (0.3), group 0.62 above the neck, box 0.6 below the group (spans y 4.0 to 5.2); face decal 1.08 x 1.08, 0.606 in front of head centre, 0.02 below it, polygon offset against flicker; hair/hat adds 0.1 to 0.3 u (total about 5.3).

- Two-colour limbs: sleeves shirt-coloured for the top 0.8 u (short), 1.75 u (long) or 0 (sleeveless), skin below; trousers full leg or bottom 0.35 u shoe colour. Prints: plain (most), stripes, hoodie pocket, invented emblem/short word; never a real logo.
- Hair from boxes and spheres on the head (messy, spiky, bun, long, curly, cap, quiff, pigtails, ponytail, buzz, afro, beanie, fedora, bald); at most one accessory per person (glasses, crown, moustache, headphones).
- Kids: scale the whole avatar 0.75; small kids 0.6. Giants and tiny people: scale and move the camera to their size.
- A main character keeps one look for the whole short; extras get seeded random looks from the palettes, at least 1.5 u apart and out of furniture.
- One avatar per character PER LOCATION: never let one avatar slide across a cut from one location to another; hide it outside its time window.

**Faces drawn in code** (512x512 transparent canvas, ink #111111, round caps/joins; brows 12 px, eye outlines 10 px, mouths 12 px; eyes (176, 210)/(336, 210), brows 70 px above, mouth (256, 360); 100 px ~0.21 u): smile (default), happy, goofy, smug, neutral/deadpan, sleepy, surprised, shocked, scared/nervous, sad, sob, angry, furious/yell; optional love, evil, monster. Moustache/glasses belong to the drawing, same on every expression. Swap instantly on the stressed word, hero a new face on almost every beat; no lip-sync (the narrator talks).

**Stages.** One location per set, regions at least 300 u apart on x (300, 600, 900...) so cameras never see another set; switch the whole light rig at every cut between locations (each stores its own hemisphere, sun, ambient, background, fog). Rooms: tile/carpet/wood canvas-texture floor, three walls, optional ceiling y 10 with panels, wainscot band 3 u high, white skirting; bedroom 18 x 18, kitchen 20 x 18, living room 22 x 18, classroom 26 x 26, hallway 12 x 90. Outdoors: 200 x 200 grass, concrete paths 6 to 14 u wide, round trees (trunk r 0.5 to 0.7 x 5, three spheres r 2.2 to 3 at y 6 to 7), gradient sky, fog 60 to 160 u; school front brick 60 x 16 x 8, windows every 6 u, glass door 8 x 7, invented sign. 8 to 15 props per room against the walls, middle clear; bright, saturated, toy-clean, no grime or realistic textures. Vehicles/animals from the same blocks (car body + cabin + four cylinder wheels r 0.6 to 0.9; dog 6 to 8 boxes). No text or signs in the top 22 %: that band is the captions'.

### Motion law

Exact pose parameters: `../S15-motion-words-sound.md`.

- Poses are named body states blended over 0.22 s (smoothstep): idle, talk, walk, run, jump (both arms straight up, -2.9 rad), point (one arm forward -1.55 rad), arms up, wave, sit (legs forward 90 deg, body down 0.5 u; on the floor down 1.5 u), crouch, lie, faint (tips over in 0.45 s), fall and flail, hug, cry, shove, scared, shrug, facepalm, float, sleep.
- Turns: body yaw eases over the last 0.35 s before its key; head pitch and yaw over 0.3 s.
- Walks are floor position keys with the walk pose; arrive, then idle. No IK needed (toy look), but never drift through furniture.
- The camera never stops: no explicit move = automatic dolly toward the look point, 17.5 % of camera-to-subject distance per second, clamped 12 to 30 %, ease in-out; shots under 1.0 s a fixed 12 % ease-out "punch"; every 5th automatic shot pulls OUT; float 1.2 % of distance sideways/vertically, direction varying per shot. Measured on references: 81 % push-ins, 3 % static.
- Explicit moves only for a deliberate beat: a pull-out reveal, a low-angle hero rise, a whip (0.16 s). Shake: amplitude 0.3 u decaying over 0.45 s, only on impacts. Handheld drift 0.06 u only for a creepy beat.
- Shot types: close-up (camera 4.4 u in front of the face at head height 4.6), medium (8 to 10 u away at height 4), wide (15 to 25 u, height 6 to 9), over-the-shoulder (behind one head, 1 u to the side), low angle (height 1 to 2 looking up). The camera always sits on the face side of the character it is about.
- Literal staging: every noun and verb gets its own picture. "You sneeze" = the sneeze close-up; "and land in the cafeteria" = a wide of the cafeteria with a puff and the avatar appearing.
- Banned: a camera inside a wall, a prop or a car; a static camera; the last shot being a wide of a tiny figure (the payoff is big: a face or the gag filling the frame).

### Words on screen and sound

Caption chunking rules, SFX categories and gains, script shape: `../S15-motion-words-sound.md`.

- Captions: Nunito Black (900) or similar rounded open-licence font, 66 px white, #141414 stroke 12 px round joins, shadow rgba(0,0,0,0.55) blur 10, y 5 px; centred at 22 % height, max width 80 %, line height 1.08, balanced two-line wrap past 42 % width. Chunks up to 7 words (typical 3 to 5), exact spoken words (`words.json`), sentence case, no highlight colour; optional one ALL-CAPS emphasis word per sentence.
- Labels/counters ("x3" over a head, money counter): white rounded text, same stroke, below 25 % height, never over a face. No title cards; first line is the hook.
- Narrator: one bright, fast, deadpan storyteller voice, about 170 to 190 wpm (my estimate), with dead air removed (no pause longer than about 0.3 s except before a punchline). Characters rarely speak; when they do, the narrator voices the quote.
- The star sound: a deep cartoon boom (about 1.3 s) on each punchline, placed at the end of the punchline word or 0.05 s after, 5 to 10 per short. A heavier bass drop on the single biggest twist, at most once. Risers (2.6 to 3.9 s) are placed so they END on the twist.
- Built-in cues cover the basics (`pop`, `whoosh`, `thud`, `ding`, `riser`, `click`, `tick`, `blip`); boom/bonk/rest from CC0 files in the project's assets, or synthesized (boom = 45 to 60 Hz sine, fast pitch drop, 1.2 s decay, short noise click).
- Music: an optional light, bouncy bed far under the voice (the mix ducks it); many shorts run with effects only. Loudness about -14 LUFS (K5).
- Script shape (30 to 50 s, about 90 to 150 words): hook line with the rule ("In this world, every time you X, Y happens."), 3 to 5 escalating examples each with a punchline, a twist that turns the rule on the hero, a payoff line. One sentence per beat; 2 to 4 beats per sentence on screen.

### Routes

Full routes, snippets (avatar, scared face, auto dolly), clip check and Blender code: `../S15-routes-and-code.md`. Read before any build.

**Route 0, the shipped engine:** `roblox` (runtime `engines/roblox/`, skill `engine-skills/roblox-story-shorts/`, sample `samples/roblox`, 9:16 only). When `node TOOLS/engine.mjs where` finds the engines, use it for whole videos (cast, sets, faces, fonts, finishing already built). Read `guides/engines.md`, the engine SKILL.md, then `engine-skills/roblox-story-shorts/references/api.md` (the whole engine; `engine_api.md` is the same file), `references/shots.md`, `references/PITFALLS.md`, `references/faces.md`, `examples/sneeze.scene.js` (technique only). Commands (all `node TOOLS/engine.mjs ...`): `new roblox my-video`, `timeline my-video` (after captions.mjs), `frame my-video --t 1.5`, `check my-video`, `render my-video --audio out/mix.m4a`.

**It does not run on the host page.** Its own contract (`boot(url)`, scene imports, `ready()`, `renderAt(t)`) is not the shot API the host page expects, and its `vendor/` has no `three.module.js`, so `engine.mjs frame / check / render` stop with "Failed to fetch dynamically imported module ... engine.js". What works today: the sample's `index.html` runner defines `window.FILM` and `window.renderAt(t)`, so the plain film tools render it once the engine files sit in the project folder: (1) `node engine.mjs new roblox my-short`; (2) copy `engines/roblox/{engine.js,models.js,faces,fonts,vendor,sfx,lib}` into `my-short/` and `engines/lowpoly/vendor/three.module.js` (three r170) into `my-short/vendor/`; (3) `node preview.mjs my-short --times 1.2,3.6` (stills), `node render.mjs my-short --to 3` (video).

- `project.json`: `settings.format` `portrait` only (fixed 1080 x 1920); `end` = video length = runner's `FILM.duration`; no other settings (look fixed: studs, Nunito captions at 22 % height). `scenes` import from `'../engine.js'`, everything declared at load (set, avatars, keys, cams) then evaluated at t; no `shot()`/`cue()`, times in seconds from `audio/timeline.json`.
- App-only substitutes: captions by fetching `../audio/timeline.json` in the scene and passing `captions(null, { words: [...] })` (see sample), not `captions('audio/clean.json')`; `render_frames` = `preview.mjs --times` (full-size PNGs, no `--scale`); `check_layout` has no equivalent, look at a still mid-shot; `check_preview` = page errors from `render.mjs`/`preview.mjs`; `sfx()` only records cues, write `cues.json` with the same times and the engine's files (e.g. `"sfx": "sfx/boom/vine_boom.wav"`) and run `mix.mjs`; `scripts/tighten.py`/`rbxaudio.py` not needed, write in the voice's own time.
- Limits: `rel(a, [dx, dy, dz])` cameras at 9 studs frame one person in 9:16; two-shot via world points (`pos: [0, 4.6, 17], look: [0, 3.2, 2]`, fov 50), people about 4 studs apart. A `label()` over a head lands in the caption zone (top 22 %): omit it or keep heads low.

**Route A, three.js:** `node TOOLS/new.mjs shoe-lies --size 1080x1920 --fps 30 --dur 40`; voice in `audio/voice.wav`; `node TOOLS/captions.mjs shoe-lies --audio audio/voice.wav --script script.txt --max-words 6`; `FILM.duration` = last word end + 0.5 s. Beat list atop `shots.js` (clause, word-start time, location, who, pose, face, camera, prop, sound), 25 to 45 shots. Renderer: antialias, pixel ratio 1, `PCFSoftShadowMap`, ACES at the rig's exposure (1.05 day/indoor, 1.0 night), `SRGBColorSpace`. `RoundedBoxGeometry` (segments 3) cached per size; avatar parts cast and receive shadow. Avatar nested groups root -> tilt -> hips (y 2) -> torso, arm/leg pivots, neck -> head; pose = function of (t, time since pose started), blended over 0.22 s. Faces: one 512x512 canvas per expression at load, `CanvasTexture` max anisotropy/mipmaps/`premultiplyAlpha`, material transparent, `alphaTest: 0.01`, `depthWrite: false`, polygon offset -2/-2; swap `material.map`. Location functions build at their x offset and return the light rig; per cut set hemisphere, sun (centre + [12, 30, 16]), ambient, background, fog. Shot `{ t0, pos, look, fov: 50 }`, pos/look may follow an avatar; auto dolly unless explicit move; camera-inside-geometry test on first and last frame. Overlay 2D canvas: vignette, counters/labels, captions on top; load the caption font in `FILM.ready`. Test `preview.mjs --t 2.0` then `--sheet 12` (mid-frames: subject in frame, face readable, nothing before the face, right room lit); `cues.json` (booms at punchline word ends + 0.05 s, pops, whooshes), `mix.mjs --voice audio/voice.wav --cues cues.json` (add `--music` if used), `render.mjs --audio out/mix.m4a`.

Clip check (debug function, mid-frame of each shot, world boxes of non-avatar meshes): CAM = camera inside a box (shrunk 0.05 u); CLIP = torso/head vs prop overlap 0.4 u or more on all axes; CUT = head centre outside x 0.08-0.92 / y 0.25-0.95; HIDDEN = camera-to-face ray hits a non-avatar mesh first. Fix all CAM/CUT/HIDDEN and CLIP >= 0.4 u.

**Route B, Blender MCP:** good fit (bevelled boxes, sun, sky, clean EEVEE), but 40 word-timed cuts and captions are more work. `BLENDER_EEVEE_NEXT` (check the name), 1080x1920, 30 fps; AgX (Filmic older), "Medium High Contrast", Standard for exact hex; soft shadows, threshold 0.01. 1 unit = 1 u, Z-up; Bevel 0.08/0.1/0.3 segments 3, Cast sizes/pivots, limb origins at shoulder/hip; Principled roughness 0.5/0.6, metallic 0. Faces 512 PNGs from the Route A drawer, 1.08 plane 0.606 before the head, alpha clip/dithered 0.01, one plane per expression, `hide_render` CONSTANT. Lights tuned to the three.js rig: Sun 3.0 #fff6e8 angle 3 deg from [12, 30, 16]; world #dfeeff 0.8 day (#5a6fb0, 0.3 night); indoor Points 300 W #fff1d8 r 0.5 at y 9; panels Emission #ffffff 4. Camera `sensor_fit = 'VERTICAL'`, `sensor_height = 24`, `lens = 25.7`; CU 4.4 u at 4.6, Track To head; dolly two keys per shot, Bezier; cuts CONSTANT or camera-per-shot with markers. Sets x = 300 n, world colour CONSTANT at cuts. Vignette: Ellipse Mask (0.9, 0.9) -> Blur 300 px -> Mix Multiply black 0.28. Captions after, overlay page (K4): `mix.mjs --voice audio/voice.wav --cues cues.json --mux out/blender.mp4`.

**Which route when:** three.js by default (auto dolly, word-timed cuts, face swaps and captions in one script, one render command, soft shadows and tone mapping already give the toy look). Blender for a big hand-modelled set (block town, vehicle chase) or nicer global light; same code-drawn face PNGs, captions burned afterwards.

### Shot cards

In `../S15-shot-cards.md`: **P61** lie-growing shoes, complete 40 s short; **P62** hallway jaw-drop reveal, 4 s; **P63** kitchen argument two-shot, 5 s; **P64** park poof payoff, 4 s. Where a card repeats fingerprint values, the fingerprint wins.

### Known traps and ship check

Full table and checklist: `../S15-traps-and-ship-check.md`. Recurring failures: avatar sliding across a cut into a new location; locations leaking into each other's shots/light; camera inside a wall/prop/car pillar; face hidden behind furniture or another person; close-ups of the back of the head; static shots; signs/labels in the caption band; ending on a wide of a tiny figure; unseeded randomness changing every render; face decals flickering/fringing; uneven face line weights; extras inside furniture; sitting legs sinking into the chair; booms on every line; a riser starting on the twist instead of ending on it; shots over 2 s in one pose. Fixes are the rules above (per-location avatars, 300 u spacing, prop-box and face-raycast tests, face-side camera, auto dolly, top 22 % kept clear, big-face payoff, seeded PRNG, polygon offset -2, one line-weight family, 1.5 u spacing, sit offsets, 5 to 10 booms, riser END on the twist, 0.3 to 2.0 s shots).

Ship only when: 1080x1920, 30 fps, duration = last word end + about 0.5 s; 25 to 45 shots, none over 2.0 s unless one continuous action, median near 1.15 s; cuts on word starts (within 2 frames); every mid-frame subject in frame (head centre x 0.08 to 0.92, y 0.25 to 0.95), face readable, right location lit; clip check clean; no static camera; captions 66 px/12 px outline at 22 %, at most 7 words, matching speech, nothing else in the top 22 %; hero's face changing on most beats and matching each (shocked reveals, sob loss, smug schemes); everything original, no logos/catalogue faces/brand names; 5 to 10 booms on punchline word ends, risers ending on the twist, every effect with a visible event; final shot a big face or gag; mix about -14 LUFS, voice clear, true peak below -1 dBTP.

## Detail Files

- `~/workspace/custom-skills/redz-animation-kit/S15-cast-faces-stages.md` — palettes/set colours/sky, body table, hair/accessories, face grid and all 13 expressions, stage and prop sizes. Open when building characters, faces or sets.
- `~/workspace/custom-skills/redz-animation-kit/S15-motion-words-sound.md` — exact pose parameters, turn/walk rules, auto-dolly and shot types, caption geometry and chunking, narrator, boom and SFX categories with gains, script shape. Open when timing acting, camera, captions or sound.
- `~/workspace/custom-skills/redz-animation-kit/S15-routes-and-code.md` — Route 0 in full (host-page failure/workaround, substitutes, limits), Route A steps/snippets/clip check, Route B Blender recipe/code. Open before any build.
- `~/workspace/custom-skills/redz-animation-kit/S15-shot-cards.md` — copy-ready prompt cards P61-P64 with placeholders and checks. Open when starting from a card.
- `~/workspace/custom-skills/redz-animation-kit/S15-traps-and-ship-check.md` — full known-traps table and full pre-ship checklist. Open when a frame looks wrong and before rendering/shipping.
