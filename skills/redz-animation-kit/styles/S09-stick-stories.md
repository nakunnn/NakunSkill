## S09. Stick stories ("What if you..." silhouette stories)

Second-person "What if you..." stories: one extreme, numbered condition (every face remembered, ninety extra minutes a day, nine lives) in an ordinary life, told to "you" by a calm narrator, side characters speaking their lines. Every clause gets a literal picture: black silhouette stick people, cream faces, coloured clothes, crisp rim light, flat-vector sets at real depths, hand close-ups, phone screens, maps, counters, statement pills, inside a 2.0:1 letterbox with grain. Explainers with a story spine; long-form 8-12 min or shorts 45-90 s; 16:9 letterboxed, 9:16 no bars. Looks: **Story** (DOF, grain, warm glows), **Clean** (half blur, no grain).

**Best route:** the shipped `stickstory` engine when present, else three.js (a 2.5D cut-out theatre of flat cards under a long lens; exact flat colours, real parallax, per-frame face swaps). Full build detail is in the detail files at the end; this file's fingerprint wins where they repeat it.

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 16:9, 2.0:1 picture (bars 60 px at 1080); scope 2.33:1 (128 px, in 4 frames, out 5); 9:16 no bars, centre 60 % column |
| Master resolution | 1920x1080 (picture 1920x960) or 1080x1920 |
| Frame rate | On 1s at 24 fps clock (all counts here 24 fps, F = 1/24 s); delivered 30 fps sampling it |
| Body / face | Flat black #0b080e, no outline, far-side limbs #2f2333; cream features #fdefdb, no outline; tears #add9fb; tired under-eye arcs #68657f |
| Signature tops | Hero hoodie #2c64c9 (never changes); second hero #dd4336; teal accent #26c8be; scrubs #4fa6a0; shirt #e6e5ee; uniform #2f4f86 |
| Extras | Faceless silhouettes: day #2a263c, warm #332430, grey memory #6d6a74, night #1d1a2a |
| Rim light (one per place + mood) | warm #f8ba74, sunset #f5a85f, amber #e1995b, peach #e09a85, evening #de977c, salmon #dfa093, night #8dc6f2, cool #97cbf8, white #dfe6f5, grey #c9c6cf, pink #f0a0b8, green #9fe0b0 |
| UI palette | cream #fbefdd, cream2 #f4e2c3, amber #fad586, gold #d7a14d, gold line #d2a052, red #d83c34, mint #b4e3c4, steel #bfc7e1, ink #2f366b, paper #f7f2e7, label outline #4a2f2f, chosen fill #f7ac4f, chosen text #391707 |
| Pill themes (border / text / fill) | fact #d2a052 / #f4e2c3 / rgba(28,21,21,.9); danger #c64746 / #f0ceca; success #66d48c / #d0f0dc; gadget #798ed5 / #d8dae9; predict #915877 / #dfd5df; neutral #eadfcd; navy fill rgba(51,57,81,.94) |
| Line weights | No black outlines on bodies/props; clothes get a darker outline 0.022 head diameters (~2 px medium shot); prop edges are darker tints of their own colour |
| Fonts | Open Sans ExtraBold (800) caps for labels, pills, counters, titles; JetBrains Mono terminals/CCTV; Kalam handwriting (all open licence, or similar) |
| Camera | Perspective long lens down -z; FOV over picture ecu 52, cu 46, mcu 38, ms 31, mls 26, ls 24, ws 22 deg (equiv. 25, 28, 35, 43, 52, 56, 62 mm); head height, dist = pic height/2/tan(FOV/2); roll 0 |
| Light / shadows | Painted, no 3D light. Key per place (default up-right [0.35, 0.94]) sets rim/shade side; practicals additive glows. No indoor shadows; soft foot ellipses outdoors |
| Fog / depth | DOF instead of fog: background blur sigma at 1080 ~1 px wides, 3-5 px mediums, ~11 px behind close-ups; foreground cards 7-10 px |
| Post (Story / Clean) | bloom 0.18 @ threshold 0.90 / 0.10 @ 0.92; DOF 1.0 / 0.5; vignette 0.36 / 0.18 (multiply 1 - v*(d/960)^1.6, d = px from centre at 1920 wide: 0.64 side edges, ~0.55 corners); grain 0.035 / 0 (mono, per pixel, new every frame, sd ~2.5/255); sharpen 0.05; chroma fringe 0 |
| Banned post | Lens flares, chromatic aberration, RGB glitch, VHS lines, motion blur, camera shake, Dutch angles |
| Shot length | ~25/min (23-28); median 1.7-2.1 s, mean 2.2-2.6; 10 % <1 s; >5 s only travelling camera/building graphic |
| Cuts | 93 % hard; dissolve 12 (time/place, 3-6/video); quick 4 inserts; flash impact; whiteout reset; black 16 act break/end card. No whips/zoom transitions |

### Cast

Full table (adult/kid/small), face parts, expressions: `../S09-cast-stages-hud.md`. D = head diameter; adult D = 0.318 m, height 5.35 D = 1.70 m, round head, limbs 0.25 D, torso 1.72 x 0.52/0.30 D, thigh/shin/ankle 0.85/1.46/0.10, arm/forearm 0.92/0.87, foot 0.58 x 0.20, sleeve 0.29. Teen adult at D x 0.9 (torso 1.67, neck 0.26); elder adult + hat/glasses/moustache/coat. Hip 2.41 D, neck base 4.13 D, head centre 4.85 D; seat ~0.456 m (thighs level, shins vertical, feet flat).

- Straight two-segment capsule limbs, one clean angle; wide/medium hands a black nub 1.08 x limb thickness over the grip. Hand inserts: five-finger glove (#120d12, #2e2432 lines, rim #e1b78d) filling 55-60 % of picture.
- **Close-ups draw the head 1.3x**, sunk into the collar; framings measured on the drawn head.
- **Rim:** one-colour copy of whole silhouette (body, clothes, hair, prop) behind, shifted 0.06 D toward key, crisp. Place sets colour; change only with a visible motivating light.
- **Clothes:** flat fill + ~25 % darker shade away from light + 0.022 D outline; long garments 2-3 fold stripes. One saturated signature top + 1-2 accessories max, same every shot.
- **Face** (D from centre): eyes x +-0.16, y -0.05; brows +0.18 above; mouth y -0.30; 3/4 decals slide x = 0.5 sin(yaw+phi), far eye narrows. Parts swap independently (detail lists). Neutral half-lid + line default; tired only real exhaustion (~5/30 min).
- Mouths move only on in-story dialogue; the narrated "you" keeps a closed mouth and acts with the face. Never lip-sync the narrator.
- 4-7 named characters per 8-min story (one trait, one prop each), 2-4 per short; background faceless silhouettes, up to ~20 animated, dense frozen rows behind. Never photos/real faces, body outlines, a second signature colour.

### Stages, HUD and maps

Full layers/HUD sizes/map specs: `../S09-cast-stages-hud.md`. Flat cards at real depths (people 0, back wall -3.5 m, wall items -3.45, furniture -3.0 to -2.5, mid floor -1.5 to -0.5, foreground +1 to +3, window views -5 to -8, far -12 to -25, sky -30 to -40). Perspective gives parallax (wall 1.0x, mid 1.2x, front 1.35-1.4x); never fake offsets.

- **Room** (~70 %): frontal box from neck height, back wall fills frame, floor line ~70 %, plank floor to vanishing point above frame, thin side walls, 10-25 props, saturation 24-29 %, strong vignette. **Stage:** flat side-on, no ceiling/side walls, one dominant hue, wainscot, floor band with sheen, near-black furniture, spotlight cones, dust, saturation ~44 %.
- Moods multiply wall/prop colours: day 1.0, dusk 0.7, night 0.35, candle 0.2, memory grey-blue, alarm red wash. Every custom card takes the multiplier; lit things (signs, lit windows, screens) stay full bright.
- Every exterior: sky + far layer visible at that framing, else a flat slab. 3-4 "home" places (~half the time) + 20-35 one-shot places (1-3 s beats); same place identical (build once). Scale: door 1.85 m, chair 0.45, desk 0.75, mug 0.10, back wall 7-9 m wide. Close-ups keep room blurred behind (+ sharp foreground strip); gradient backdrop only if deliberate.
- HUD one element/corner (TL chapter/time or "+"; TR checklist/countdown or "-"; BR counter/clock; BL "later"/stat). Pills top/bottom centre, never over face or on bars. Running device ONE kind, ONE position, decided first; full-frame graphics hide it. Pill 100 px cap 47; pop 3 frames 1.08 to 1; counts money 20 frames, counters 37, started their length BEFORE the number ends to land on it; text holds 1.5 s+; word-tied elements start 0-3 frames early; exits hard cuts.
- Maps full-frame, held 4-10 s: Natural Earth outline gold #d7a14d (or steel/dot grid) on #0f1220; pins on words, leaders 12 frames, routes 9 slight bend, push x2.6/8 frames; tour moves 0.5-2.5 s, holds 0.5-1.5 s. City/floor-plan/blueprint/terminal in detail file.
- Statement pills: dark capsule, thin coloured border, cream caps; gold fact, red danger, green success, blue gadget, violet prediction, amber fill chosen option; prediction tags pin to the thing ("UMBRELLA 97%"). No rubber stamps/verdict plaques/boxed red words; show fact as object, pill, counter or marker ring. All names/brands/signs/logos invented.

### Motion law

Exact gesture/walk/camera timings: `../S09-motion-words-sound-script.md`.

- Pose to pose: 75-87 % near-still; gestures 2-6 frames, stand-up 11, hug 4-5, turn 1; quad/cubic in-out, no overshoot/smears/anticipation; hair only follow-through.
- Gestures land 2-5 frames BEFORE stressed word; face swaps ON it (or 1-2 before). No release starting in last 6 frames (end 7+ before cut or hold). In-shot face parts crossfade 3 frames (brows/arcs/tears never pop); instant at cuts; mood shift 3-8. Blinks 3.5-4 s (+-1), 3 closed, never on stressed word. Reactions 12-24 frames after other's line. Lip-sync O peaks/syllable (5-8 frames), opens 1-2 before word.
- Turns are one-frame swaps front/3-4/profile/3-4 back/back; never tween. Surprise is a face swap, never a jolt.
- Idles never in sync: still (frozen + blinks; most common, every listener), sway (60-80 frame period, 1-2 % height), breathe (36-40 frames, ~10 % head, emotional close-ups). While one gestures, others freeze.
- Walks frames/step: brisk 5, medium 7.5, normal 8.7 (stride 0.27 height, arms +-12 deg), sad 10, kid 5.8, kid run 4.2, jog 4.5, run 3.5 (lean 15-20, elbows 90); 0 px slide, lowest at contact, start 5-6, stop 4-7 dip, pair periods x0.92/x1.08.
- Start seated/lying when the shot is about sitting/lying; show the sit only when the clause IS the sit (6-frame drop+bounce). Contact exact (0 gap); gesture toward a person stops 0.3 heads short; hand-off jumps hands in 2 frames.
- Camera: CU/inserts never move. Wide/medium nudge: wait 4, 1.00 to 1.03/40 frames quad in-out, stop 8+ before cut. Others in detail file: nudge-out, big push +15-20 %/~3 s, threat +35-50 %/2-4 s, step +4.5 %/34 per line, truck/pan 26-46, punch +32 %/18 (~2/video), crash x1.5/10 (1-2), pull x0.37/11, window push x4/85 then cut inside.
- Framings (drawn head/picture height): ecu 0.80-0.85; cu 0.37 (top 26 %, x 0.42-0.58, chest cut by bar); ms 0.21 (top 31 %); ws 0.10 (top 43 %). CU centred. Two-shot x 0.41/0.60; staggered 0.28 vs 0.79 at 1.3-1.5x. Wide feet ~82 %, floor ~73 %.
- Banned: rack focus (rare at most), shake, roll, whips, zoom transitions, everyone moving at once, creep on close-up.

### Words on screen and sound

- Burned captions OFF by default (pills/labels/counters carry words). If wanted: Open Sans 800, 46 px at 1920x1080 (64 px 9:16, my scaling), cream #fbefdd, outline #1a1210 at 0.16 x size, centred 86 % frame height, 4 words, no highlight; 9:16 at 72 %.
- Every spoken number in digits in its shot, on its word. Title "WHAT IF YOU ..." two lines caps, cream + amber/glow, over frozen wide, boom, by 12-30 s. Time/place corner labels only ("TUESDAY - 8:14 A.M."). End card 8-11 s: cast in ring of light, question cream + amber. Graphics caps, tracked small labels, invented names.
- Narrator calm, low, close, deadpan on jokes, slower/quieter on emotional beats; 185-200 wpm inside sentences, ~0.75 s between, real silences, ~100 wpm overall; voice 30-40 % of runtime; character voices level-matched.
- Effects VISIBLE only, 15-25/min (35+ action), 0.4 s+ apart: tick 2.3-3.3 kHz 30-60 ms pills/tags/counters/HUD; `whoosh` cuts in pauses; `click`/`pop`/`thud` inserts; footsteps; boom + 1.2-1.8 s `riser` reveals/title/acts (10-20/video); `ding`; rest CC0 assets.
- Music soft/melodic/mid-tempo, no strong beat, mellow, near-mono, cue/section; bare ~19 dB under voice, +effects ~15, never <14; ducking <1 dB. Silence 1-3x (5-20 s) at darkest moment; swell montage/reunion/hook. Room tone ~30 dB under voice. Reference -15 LUFS, peak -1.5 to -1.8 dBTP; shared mix (K5) ~-14 fine.

### The script ("What if you..." structure)

Premise: ONE extreme quantified condition, ordinary life. Spine: power isolates you, loved one hurt unforeseeably, you use it for another, spark returns; twist/hook, viewer question. Detail: `../S09-motion-words-sound-script.md`.

| # | Beat | 8:00 | Words | 90 s (my scaling) |
|---|---|---|---|---|
| 1 | Hook: 6-8 concrete fragments, deadpan punchline | 0:00-0:20 | 40 | 0:00-0:08 |
| 2 | Fact frame + premise: real number, extreme number; title | 0:20-0:35 | 25 | 0:08-0:14 |
| 3 | Rules + world; 2 tiny dialogue exchanges; counter appears | 0:35-1:15 | 85 | 0:14-0:24 |
| 4 | "Plus," montage, + icon, prediction tags | 1:15-2:20 | 140 | 0:24-0:36 |
| 5 | "Minus,"/"The catch?": one science fact, analogy, - icon | 2:20-3:20 | 120 | 0:36-0:46 |
| 6 | Heart: loved one's small sacrifices | 3:20-3:55 | 60 | 0:46-0:52 |
| 7 | Inciting hit on loved one, mostly dialogue; music drops | 3:55-4:35 | 80 | 0:52-1:00 |
| 8 | Low point + moral choice (two option pills) | 4:35-5:05 | 50 | 1:00-1:05 |
| 9 | Action: power used outward; maps, timer, scope bars | 5:05-6:15 | 110 | 1:05-1:17 |
| 10 | Payoff + twist; news chyron, counter montage | 6:15-6:55 | 60 | 1:17-1:23 |
| 11 | Resolution: warm wide, callback paid | 6:55-7:30 | 70 | 1:23-1:27 |
| 12 | Sequel hook + question + comment ask, end card | 7:30-8:00 | 40 | 1:27-1:30 |

- 850 (+-50) words for 8:00 (~600 narrator + 250 dialogue) + ~115 s written silences; 90 s short 150-170 words. Mean sentence 5.3 words, 30 % are 1-3 words, cap 17; 10-15 questions mostly answered at once; 2-4 oddly specific numbers/min.
- Second person present tense. Hero name only others say; side names 1-2 syllables invented, one trait + one prop. One sentence per line; `[Name] line` dialogue (tag unspoken); `(beat 2s)` real silence (31-33 beats 2-4 s per 8 min, 2-3 long 8-14 s at climaxes, 3 s end-card tail). Numbers words for voice, digits on screen.
- Devices: running counter, prediction tags, corner labels, Plus/Minus/The catch?/The price?, 3+ callbacks (strongest last 20 %), news chyron, phone UI, real fact/section, catchphrase, end question 12-21 words from 8-11 s before end.
- Storyboard before code, row/shot (words, type, picture, place+framing, action/word, faces, graphic, camera, transition, sound). Per 100: 32 inserts, 23 face CU, 15 one-person, 8 two-person, 8 wides, 8 graphics, 3 titles, 2 splits; word-free 22-45 %; hook 7-11 shots/15 s. Never self-harm, real people/brands, synthetic notice.

### Route 0: the shipped engine

Engine `stickstory` (`engines/stickstory/`, skill `engine-skills/stickstory-videos/`). If `node TOOLS/engine.mjs where` finds it, use for whole videos (cast/sets/faces/fonts/finishing built). Read `guides/engines.md`, then engine SKILL.md; full detail `../S09-routes-and-code.md`.

```
node TOOLS/engine.mjs new stickstory my-video
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues
node TOOLS/engine.mjs frame my-video --t 1.5
node TOOLS/engine.mjs check my-video
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

Sample `samples/stickstory`. `project.json`: `format` `landscape` default, exact `vertical` for 9:16 (`portrait` = landscape); `look` `story`/`clean`; optional `letterbox: false` (never), `captions`, `post`, `camera.drift`, `transitions.duration`, `quality`, `brand.color`, `hud.items`, `characters.main`/`custom`. 24 fps on 1s (`F = 1/24`), exports 30. Scene `shot({ say, build(S) })`, cut 2 frames before words; places give spots/cameras (`P.cam.wide`). Substitutes: `frame --scale 0.5`/`sheet`, `info`, `check --layout` (still eyeball shots), `events` -> draft cues to review; times in `audio/timeline.json`. Limits: `a.walk('entry')` left kitchen frame (walk-to-person stops 2.4 heads short); `S.stamp` banned; `--verbose` missing-font lines harmless.

### Routes A and B, which route when

Full steps and code: `../S09-routes-and-code.md`.

- **A three.js (default, no engine):** `new.mjs --size 1920x1080 --fps 30 --dur 90`, voice `audio/voice.wav`, `captions.mjs --max-words 4` for `words.json` even captions-off; `shots.js` storyboard, resolve `from` after previous words, cut 2-6 frames early. Antialias, pixelRatio 1, sRGB, `NoToneMapping`; target samples 4, post, 2D overlay bars/HUD. `MeshBasicMaterial` only, figure z steps 0.0005 m, additive glows; `tq=floor(t*24)/24` poses/faces/counts, seeded PRNG; FOV widened for bars; card sets, canvas textures, per-shot baked DOF; rim twin posed identically; cached 256px face textures; bloom->vignette->grain->overlay. `preview.mjs --t 2.0`, `--sheet 12`, draft `--scale 0.5`, `mix.mjs`, `render.mjs`.
- **B Blender MCP:** fights look (scripted cards/faces/pills, HUD outside). EEVEE Standard, XZ cards facing -Y, Emission, flat figures + rim twin, expression planes `hide_render` CONSTANT, VERTICAL 24 mm, DOF sigma ~11 px CU, Glare, mask vignette/bars, grain `noise=alls=4:allf=t`, PNG 24->30 fps, overlay HUD, `mix.mjs --mux`.
- **Which:** Route 0/three.js (exact colours, word-driven shots, swaps, in-page HUD). Blender only existing sets/true 3D props; HUD stays overlay.

### Shot cards

In `../S09-shot-cards.md`: **P37** complete 90 s face-memory film (counter, map, end card), **P38** breakfast hand inserts with counter landing on number (6 s), **P39** route across world map with pins/pill/countdown ring (8 s), **P40** night street walk vertical, trucking parallax (7 s). Fingerprint wins where a card repeats it.

### Known traps and ship check

Full table/checklist: `../S09-traps-and-ship-check.md`. Recurring: no written beats = short, beats = long (write ~1 s shorter, re-time `words.json`); repeated phrase wrong occurrence (search after previous); count late (start early); tired default/popping parts (neutral, crossfade); pre-cut action invisible; animated sit/spin (cut in seated, 1-frame turns); all moving (one acts); stateful poses (pure f(t)); narrator lip-sync; seat hover (0.456 m); carried adult overhead (shoulder/chest child); hug blob (overlap <=12 %); sleeve over face (front/medium); two glove cards (one drawing); edge/drop out of frame; identical neighbours; pill over face; counter restyled; day-bright night set; flat exterior; music crowding.

Ship only when: bars 60 px (128 scope), 9:16 barless; 23-28 cuts/min, none >5 s unmoving; body #0b080e (+-3), face #fdefdb, top #2c64c9; rim same side/colour per place; CU heads 0.35-0.43 centred; numbers in digits on word; one HUD/corner, none over face/bars, held 1.5 s+; 0 px slide, 1-frame turns; gestures 2-5 early, faces on word, no late release; CU static, nudges stop 8+ early; Story grain varies, corners ~45 % darker, Clean none; sky+far exteriors, night colours; no stamps/brands/people/notice; neighbours differ; effects 15-25/min visible, music 14 dB+ under, 1 silence; 30 fps, voice+tail +-0.1 s, ~-14 LUFS, peak <-1 dBTP.

## Detail Files

- `~/workspace/custom-skills/redz-animation-kit/S09-cast-stages-hud.md` — cast table, face parts, layers, sets, moods, HUD sizes, maps/terminal. Open building characters/faces/sets/HUD.
- `~/workspace/custom-skills/redz-animation-kit/S09-motion-words-sound-script.md` — gesture/walk/camera timings, captions, sound levels, script devices/storyboard. Open timing, mixing, writing.
- `~/workspace/custom-skills/redz-animation-kit/S09-routes-and-code.md` — Route 0/A/B in full with code. Open before any build.
- `~/workspace/custom-skills/redz-animation-kit/S09-shot-cards.md` — copy-ready prompt cards P37-P40 with placeholders and checks. Open when starting from a card.
- `~/workspace/custom-skills/redz-animation-kit/S09-traps-and-ship-check.md` — full known-traps table and pre-ship checklist. Open when a frame looks wrong and before rendering/shipping.
