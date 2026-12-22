## S08. 3D cartoon shorts (Blender)

Big-headed cartoon people in fully dressed 3D sets, rendered in Blender EEVEE: white ball heads with drawn grey faces that change on the words, coloured bean torsos, black noodle limbs, ball hands, near-black ink outlines, soft cel light with a shape (panes, lamp pools, blind stripes), soft contact shadows, creamy depth of field, real motion blur on camera flights. The camera rarely cuts: it flies from framing to framing inside one continuous set and creeps while it holds. For explainers, dark comedy, "true story" narrations, mini sitcoms. Length 30 to 60 s, 9:16 (1080x1920), or 16:9 (1920x1080) for the same scenes.
**Best route:** the shipped `toon-blender` engine when present, else Blender MCP (jittered DOF, soft area-light shadows, vector motion blur and contact shading make the look; three.js only fakes them).

### Fingerprint

| Property | Value |
|---|---|
| Aspect | 9:16 1080x1920; 16:9 1920x1080 (sensor fits height: same framing height, more width) |
| Frame rate | 30 fps, animated on ones; lip-sync mouths on twos; frame 1 = 0.0 s, frame of a word = round(t x 30) + 1 |
| Engine | EEVEE, 48 samples final, 12 for tests, GI off |
| Colour management | View transform Standard, look None, display sRGB |
| World | #2a2622 at 0.6 indoors; outdoors the sky's top colour; nights 0.6 to 0.9 |
| Skin / heads | #f4f3ef, kept near-white under every light; shade side a light grey, never beige |
| Limbs, hands | #14100c; shoe soles #1a1410; ink #140d0a (near-black, not pure black) |
| Shirt colours | one strong colour per hero, picked a step darker than wanted: e.g. #3a5a8c denim blue, #1e6a6a teal, #8c2f2a brick, #5a3f7a plum, #c08a1e mustard |
| Hair | dark bases only: #2e180b deep brown, #7a3f20 auburn, #1c1a1e black, #8a8478 grey (a warm key lifts hair about 3x) |
| Line weight | inverted-hull ink, about 7 px on screen at 1080 wide, kept constant per frame; heavier on the shadow side (lit side ~30 % of the shadow side) |
| Camera | sensor 24 mm VERTICAL (fits height). 9:16 hfov = 2 atan(6.75 / lens): 18 mm 41 deg, 24 mm 31.4 deg, 35 mm 21.8 deg |
| Lenses | wides 16 to 24 mm; MS / MCU 24 to 35 mm; CU 35 to 40 mm; long-lens CU 40 to 45 mm; top-down inserts 13 to 35 mm |
| Depth of field | focus on the subject's head every frame; f/2.2 (min f/1.9, f/2.4 dressed sets), f/5 to 7 wides, f/8 to 11 exteriors; jittered bokeh, overblur 5 |
| Motion blur | on, shutter 0.3, 1 step; shorter (0.08) keyed only on whip moves |
| Light rig | key AREA 900 W 4 m #fff0dc; rim AREA 320 W 3 m #e8f0ff; fill 40 % of the key in the complementary colour; practicals POINT 22 to 150 W #ffa24a to #ffb466; face kick POINT 16 W shadowless (see Route B) |
| Shadows | soft (big area lights), shadow rays 2, steps 8, shadow pool 1024 MB; decorative lights shadow off |
| Contact shading | AO inside every material: distance 0.35 m, strength 0.55 (darkens to 45 % in tight corners) |
| Post (grade) | bloom 0.5, midtone lift 0.5 -> 0.575, saturation x1.2, unsharp 0.9, vignette pi/5, grain 5; targets luminance ~131, saturation ~113, contrast ~55 (0 to 255) |
| Grammar | 4.5 to 5.5 framings per 10 s; hold median ~21 f (0.7 s); flights authored 16 to 20 f with in-out ease; creep 0.19 % of the distance per frame in holds |
| Cuts / transitions | cut only on a set change or a time jump; a push that accelerates into every set change; dissolves 8 to 12 f where the story jumps |

### Cast

Every character is an original design built from primitives. Total height about 1.3 m (all sizes in metres at scale 1):

- **Head:** UV sphere radius 0.24 (0.48 wide), 48 x 24 segments, centre ~1.05 m above the floor. The head pivot sits at 0.93 of the torso height; the sphere centre sits 0.86 x radius above the pivot. Outline 7 mm.
- **Torso:** capsule radius 0.165, height 0.46, depth x0.8 (x belly 1.0 to 1.3), shaped into a bean (fuller below the middle, narrower at the shoulders, belly forward). Bottom at the hips, 0.42 m. Outline 6 mm.
- **Limbs:** legs 0.42 long, radius 0.023, hips 0.075 off centre; arms 0.47 long, radius 0.021. Each a 3-point curve that bends like a hose, never stiff cylinders.
- **Hands:** black spheres radius 0.05; for a thumbs-up add a mitten (sphere 0.055 squashed 0.8 / 1.2 / 1.25) and a thumb cylinder 0.026 x 0.085.
- **Feet:** coloured shoe sphere 0.058 squashed (0.95, 1.55, 0.62) on a dark sole (1.0, 1.6, 0.3); black feet read as extra hands.
- **Hair:** a cut-sphere shell at radius x1.06, 3 cm thick, hairline at 31 deg elevation (43 deg when brows must read), an ink line along the hairline; buns and quiffs as spheres and tapered tubes.
- **Costume:** collars, tags, ties, lanyards, aprons, badges ON the bean's visual surface (compute it; the capsule radius puts them inside). Decals 1.2 mm off, no outline.
- **Face:** drawn, not modelled: soft grey features, lidded half-oval resting eyes, rings with pupils for surprise, closed arcs for joy, big rounded mouths, brows that ride up onto the hair. Face area 84 % of the head width, centred 3 % below the equator.
- **Smoothness:** spheres 48 x 24, or a Subdivision Surface (viewport 1, render 2) on low-poly parts, placed BEFORE the outline Solidify.

Acting: heads 15 to 20 deg yaw plus 3 to 6 deg roll; expressions land in 5 frames with overshoot, brows 2 frames ahead; a take squashes the head 10 % for 2 f, overshoots by f5, settles by f11; blinks 3 frames, every 45 to 120 frames plus one per beat; breath 0.8 % squash per 3.4 s is the only idle motion; gestures 3 to 5 frames before the stressed word, 3-frame anticipation on big ones.

Never: real people or likenesses, photo faces, a cast copied from any show, arms straight up (they read as antennae: use hands at x +-0.42, y -0.14, z 0.8 m from the hips), object scale on an outlined mesh (bake the scale into the mesh), more than 4 speaking characters in one set.

### Stages

- One continuous set per sequence: four walls, every corner closed, a ceiling only where a camera looks up, REAL holes behind doors and windows, a 360-degree sky cylinder (r ~26 m) outdoors; world colour = the sky's top colour.
- Scale: characters 1.3 m, so furniture is toy-sized: chairs with seats 0.30 to 0.36 m, tables 0.6 to 0.72 m, counters 0.84 to 0.93 m, room height 2.5 to 2.8 m, doors 0.9 x 2.0 m.
- Order: layout, light (test the widest framing), painted surfaces with wear (stains, scuffs, ghost rectangles, a worn path), props, then ONE foreground object per camera.
- Density: no flat untextured area bigger than a sheet of paper on camera; every shelf full; foreground, mid and background in every framing; 8 to 15 readable props in an MS, 25 to 40 in a wide (my working counts). Posters, calendars, wall cables, little lights, floor clutter read at phone size; switches and pens vanish below MCU.
- Layers: painted walls and floor, wall dressing, furniture, clutter, practicals, foreground. Decals 1.2 mm off surfaces, floor inserts 1 cm up.
- Colour script per set: one motivated key with a shape, a complementary fill, rims, glowing practicals. Nights blue-violet and BRIGHT, never realistic: sky #2a2c6e to #5a3f9a, moonlight #7ea6ff, warm practicals #ffb466. Interiors light.
- Shape over detail: pointed folded leaves, thin soft smoke without outline, dust lifted 15 to 35 cm; touching parts need a value step.

### Motion law

- Framings arrive 0 to 3 frames BEFORE their word and hold through it; a beat spoken during a flight is lost.
- Flights: 16 to 20 frames authored (reads as ~13), smoothstep / sine in-out so speed peaks in the middle. Keep at least 0.3 s (0.4 s for wides) of hold between the end of one flight and the start of the next.
- Creep in holds: dolly 0.19 % of the eye-to-target distance per frame, capped at 35 %; 0.04 % near a foreground head.
- Into a set change: a push of 22 to 32 % of the distance over 0.4 to 0.6 s, cubic-in (fastest ON the cut).
- A hit: one decaying jolt, amplitude 0.035 m, 8 frames. Nothing else ever wobbles.
- Lens changes in a hold or on a cut, never mid-flight.
- Walks: stride 0.34 m, bob 0.07 m, arms opposite legs, ease in over 25 %, out over 20 %, paths 0.45 m from furniture.
- Banned: idle wobble, handheld shake, orbiting for its own sake, the same framing twice in a row, a dead-frontal head, a walk into a closed door.

### Words on screen

- Font: a heavy open-licence sans (Archivo Black, Anton, or any similar open-licence font), white #ffffff, outline 6 px #1e1a14, soft drop shadow 2 px at 40 % black.
- Size 74 px at master resolution on the frame's short side (same pixels in 9:16 and 16:9). Centre-aligned at 70 % of the height in 9:16, 82 % in 16:9.
- 1 to 3 words: a group closes after a word over 3 letters or with punctuation; pops 82 % -> 104 % -> 100 % in 110 ms; on at its first word, off at the next group (max 0.6 s after its last word).
- In-world text (signs, screens, documents) carries facts; never a stamp or red verdict word slammed over the picture. Text held 1.5 s or longer after it settles; whole in frame or out of it.
- Burn captions after the render with the K4 overlay page; Blender text objects only when words must sit in 3D.

### Sound

- Voiceover leads: one warm, dry narrator, 150 to 170 words per minute (my own range). Quoted lines are lip-synced; the narrator is never on screen.
- SFX palette: soft whoosh on long flights (-18 dB), pop on a face take, thud on a jolt, tick for clocks, ding for a realisation, cloth rustle on sits, door creak. Keep SFX sparse: one per framing at most.
- Music: none unless asked; then a light bed ducked under the voice.
- Loudness about -14 LUFS for the final mix (K5).

### Route 0: the shipped engine

Ships with its own engine `toon-blender` (runtime `engines/toon-blender/`, skill `engine-skills/blender-toon-shorts/`). When `node TOOLS/engine.mjs where` finds the engines, use it for whole videos: cast, sets, faces, fonts and finishing are built. Read `guides/engines.md`, then the engine SKILL.md.

Optional large Blender pack, runs in Blender not the page host (`blender-engine.mjs` or MCP). **Status: written from the code, not run yet** — Blender would not start on the authoring machine; checked by reading + `--dry`. One test frame before trusting it. Blender 5.x EEVEE, 148 props, flying camera, shot = Python file `engine/run.py` runs; needs Blender 5.x, Python 3 + Pillow (faces drawn outside Blender), ffmpeg.

**Headless (recommended):** `engine.mjs new toon-blender my-short`, then `blender-engine.mjs where`/`frame my-short --t 1.5` (half, 16 samples)/`check my-short` (contact report)/`render my-short [--from 0 --to 2] [--scale 1 --samples 48] [--audio voice.m4a]` -> `out/final.mp4`; `--blender`/`BORIS_BLENDER`, `--python`/`CZ_PY`, `--verbose`, logs `out/.blender/`, one background Blender/shot. **MCP:** save first (clear empties the file), small blocks, no `cz.reset()` (unloads the add-on); ranges headless, UI blocks.

**Project files:** `project.json` (engine/end/format portrait|landscape), `audio/timeline.json` (`words: [{w, s, e}]`), root shot files (`s01.py`, literal `F0, F1 = 1, 109`, `build(ctx)`), helpers `cast.py`/`common.py`, `assemble.json` (order/dissolves), optional `props/<kind>.py` overrides; writes `faces/`, `.suite/btex/`. `--samples` 48 (16 stills, guide 12); `--scale` of 1080x1920 (1920x1080 landscape); always EEVEE (`cz.setup()`); env `CZ_CLIPCHECK=0`/`CZ_AO=0`/`CZ_JITTER=0`/`CZ_SHUTTER`.

**Times (skill's docs, original machine, not ours):** test ~1-3 s/frame 0.4x/12 + 4-8 s build; final ~2.2 s/frame x4 parallel day, ~6.3 dense night, 60 s = 35-70 min; 48->24 samples saves 16-28 %; max 4 Blenders (8-10 filled 16 GB, 90 s/frame); runner one at a time. **Limits:** untested; Blender 5.x names (older fail in `cz.setup`); no Pillow = `CZ FACES MISSING`, faceless, dissolves cut; no grade/captions/sound in runner (`captions.mjs`/`mix.mjs`; `tools/post.py` original finish); guide's render_frames/preview/export = `frame`/`render`.

### Route A: three.js

S07, same cast/sets/grammar/faces, when Blender is not connected. Cannot match clean jittered-DOF bokeh (passes ring), soft 4 m area shadows (three.js area lights cast none), true vector blur, material AO. Faster: ms previews vs 2-6 s, Node only, 40 s draft in minutes.

### Route B: Blender MCP

All code (`srgb`/`toon`, `glow`/`outline`/`bake_ink`, `char`, `face_mat`, `lamp`, camera, `seat_top`): `../S08-routes-and-code.md`. K2 rules (small blocks, named objects, save early); everything moving is computed per frame in Python and baked to keyframes (no drivers/simulations), so any frame renders the same in any process.

1. **Scene.** Standard, not AgX/Filmic (Emission cel; AgX desaturates/compresses hexes, and colours still render 15-25 % lighter: pick bases a step darker). `BLENDER_EEVEE` (4.2-4.4 `BLENDER_EEVEE_NEXT`); shadow pool `'1024'`; raytracing off; world #2a2622 = (0.023, 0.019, 0.016, 1) linear.
2. **Cel material.** Diffuse -> colour, gamma lift, x base, AO-darkened, emitted. Lift 0.62 clothes/walls, 0.75 posters, 0.8 limbs/shoes, 0.45 paper; it compresses light power, so change bases and the key, not fills. Glows plain Emission: neon 1.3, screens 1.15 (1.6 clips), pools 1.0.
3. **Ink.** Inverted-hull Solidify offset +1, flipped, no rim, ink #140d0a backface-culled for camera AND shadow; 6 mm bodies, 7 heads, 4-5 small props, 9-10 over 2 m; `bake_ink` keys thickness by camera distance for constant ~7 px (after camera bake). None on glass/glows/decals/thin strips; scale in the mesh; booleans before outline.
4. **Character** (`char()`, empties rig): bean lower +~9 %, front +~10 %; limbs three empties + 3-point Bezier (bevel 0.021/0.023) copying empties per baked frame; lineup render before any scene.
5. **Faces:** PNG/frame outside Blender (no Pillow in its Python), transparent 1024, 2x; expression = numbers (brow, eye/lid, mode oval/arc/ring+pupil/X, gaze, mouth params), blends lerped; visemes rest/MBP/AI/E/O/U/FV/L/S on twos, 2.5 frames ahead; `face_mat()` object-space front (check Location/Scale on a test frame), global numbering, pad 24 frames. White heads: drain 65 % light colour, x0.74+0.30, rim 1-0.2xfacing^2.2, features 45 % light. Atlas+CONSTANT cheaper; card r 0.243 floats past 30 deg.
6. **Lights** (`lamp()`; day: key 900 W, fill 360 cool, rim 320, sun 3.5 #ffe2b0 through a real hole, desk 60). Sun 35 deg floor panes, 24 desk stripe, 14 past rows; blind stripes = invisible slats + strong spot. Practicals lantern/candle 60-80 W #ffa24a, porch ~140 #ffb466, floor 150, desk 22-60, screen AREA 0.5 m #6ab8ff; decorative shadow off; night face kick 16 W #b0b8ff shadowless on head pivot (-0.35, -0.55, 0.05). **Night:** world #1c1f4a 0.6-0.9, moon SUN 2.2-4.2 #7ea6ff or AREA 110 W 1.8 m outside, blue-violet fills 1600-5200 W (big, low ceiling), warm SPOT 900 W #ffb466 cone 57 blend 0.35 keys faces; tint wall pictures blue; luminance ~92+/255, saturation 148-181 graded.
7. **Camera.** Widths in head widths (0.48 m): ECU 0.78 (40-45 mm), CU 1.75 (35-40), MCU 2.5 (30-35), MS 3.7 (24-30), MWS 5.2 (20-24), WS 9 (16-20), XWS 14 (13-16); distance = width/2/tan(hfov/2). f/2.2 close (2.4 dense), f/4 MS, f/5-7 wides, f/8-11 exteriors; focus shot head (prop centre inserts); pitch 3-8 down, +14 big-furniture sitters; clip 0.02-3000. Bake smoothstep eye/target, log-lerp lens, creep, key loc/rot/lens/f-stop, unwrap Z; shutter 0.08 whips only.
8. **Sitting/contact.** Seat 0.30-0.36 m first; root ~5 cm behind centre, refresh depsgraph, ray down (`seat_top()`; stale = sank 40 cm), hips ON top, thighs flat, knee 6 cm past edge, feet before knees (seat >0.75 m: dangle seat-0.42). Every 4th frame 12 points/limb: >8 mm inside or hips >5 cm above/3.5 into = fail ("CONTACT clean" or list). Desk knee space; cushion 0.46x0.46x0.11; skirt -> lap drape; lap props +0.05-0.11, hands tables +0.05; bounce +0.012 relative; driver position-keyed.
9. **Grade** (raw is low saturation/sharpness): bloom 0.5 (>72 % blurred 26 px, screen), curve 0/0 0.5/0.575 1/1, saturation 1.2, unsharp 0.9, vignette pi/5, grain 5. Probe 2-4 variants every 20th frame and LOOK; red/violet saturation 1.0, curve 0/0 0.15/0.27 0.5/0.68 0.85/0.91 1/1; per film.
10. **Budget.** Time the SECOND frame. Tests 30-40 %, 12 samples, 1-3 s/frame + 4-8 s build; finals ~2.2 s day-6.3 dense night/process, 60 s = 35-70 min x4. 48->24 samples saves 16-28 %, identical (PSNR 44-48): drop only past ~10 s/frame after cutting decorative shadows/off-camera props. Max 4 Blenders total, MCP included.
11. **Long renders background, never MCP** (freezes Blender, call times out): bake, save .blend, separate headless shell job (`blender -b film.blend -o //frames/#### -F PNG -s 1 -e 1350 -a > render.log 2>&1`, split 2-3 ranges), count PNGs, grep `Traceback`/`Shadow buffer full` (exit 0 on script errors); interrupt: delete partial PNG, resume next. Tests headless `-f 300` or MCP tiny (30 %, 12 samples, <~10 s); none during a final.
12. **Delivery.** Words first (`captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 3` drives the plan, L4); PNGs to mp4 (K6); `mix.mjs ... --mux out/blender.mp4` -> `out/final.mp4`; captions K4 overlay.

### Which route when

Route 0 if engines present; else Blender MCP (soft area shadows, jittered DOF, vector blur, AO are the look, free in EEVEE). three.js (S07) if Blender absent/no GPU/fast animatic/20 s draft in minutes vs finished short in 2-3 hours.

### Shot cards

In `../S08-shot-cards.md`: **P33** whole cartoon short (40-45 s vertical, narration, lip-synced quotes, captions), **P34** two on a bench (7 s seated dialogue, reaction take), **P35** night laundromat (9 s, slow truck, practicals), **P36** doorway entrance reveal (6 s, real door, wide to MCU on the word). Fingerprint wins where a card repeats it.

### Known traps and ship check

Full table/checklist: `../S08-traps-and-ship-check.md`. Recurring: legs through seats, sitters sunk/floating (ray seat top, hips ON it, contact check, `view_layer.update()`); dead faces (yaw 15-20, roll 3-6) or grey at night (16 W kick); salmon hair (dark bases); uneven/vanished ink (bake scale, 9-10 mm over 2 m, none thin/glass/glow); inert light tweaks (cel lift: bases/key) and GI (Emission + material AO); missing shadows (pool 1024, decorative off, log); unreadable nights (bright blue-violet); camera in door/cabinet/head (check cast/furniture, waypoints); spin smear (unwrap); shutter 0.5 (use 0.3/0.08); mid-flight lens blend (change in hold); lines in flights (land 0-3 early, 0.3 s holds); f/1.4 mush (min 1.9/2.4); 36 mm habit (24 VERTICAL, measure head, aims 0.1-0.16); 8-10 Blenders 90 s/frame (max 4).

Ship only when: lineup checked (near-white heads, brows over hairline, open-ring glasses, nothing inside bodies); widest framings hole-free, no bare world/flat area over a sheet of paper, shaped key; contact clean (8 mm/5 cm/3.5 cm); framings 0-3 frames before words, no beat in flight, holds 0.3 s+, 4.5-5.5/10 s, median flight 16-20; faces readable/lit/turned/changing on word; lip-sync first-last, mouth never shut mid-line; 4-6 consecutive frames at walks/sits/gestures/flights; logs clean of `Traceback`/`Shadow buffer full`; graded every 20: luminance ~111-151, saturation ~90-136, contrast ~44-66, nights bright; boundaries stepped, dissolves 8-12, no magenta/frozen pads; captions 1-3 words 74 px at 70 %/82 % while spoken; ~-14 LUFS, 1080x1920 (or 1920x1080) 30 fps, length last word +~1.2 s; all original, no logos/real people/stamps/AI notice; watched full speed.

## Detail Files

- `~/workspace/custom-skills/redz-animation-kit/S08-routes-and-code.md` — Route 0 in full and Route B step by step with all code. Open before any build.
- `~/workspace/custom-skills/redz-animation-kit/S08-shot-cards.md` — copy-ready prompt cards P33-P36 with placeholders and checks. Open when starting from a card.
- `~/workspace/custom-skills/redz-animation-kit/S08-traps-and-ship-check.md` — full known-traps table and pre-ship checklist. Open when a frame looks wrong and before rendering/shipping.
