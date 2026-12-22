## S05. 3D reconstruction (bright clay tabletop and dark investigation)

Real events re-staged as matte clay 3D: OpenStreetMap street maps, free elevation relief, public-domain photos/footage in white print frames, CC0 / CC-BY models for vehicles and objects, faceless jointed mannequins for every person. Two looks, one build method. **Bright clay:** clean high-key tabletop in a seamless light grey room ("what really happened" explainers, 3 to 12 min, or 40 to 90 s shorts). **Investigation:** dark cinematic documentary for any topic (sport, business, history, science, crime), 1 to 15 min. Both 1920x1080 or 1080x1920.

**Best route:** either. three.js wins on maps, overlays, word-timed cuts and long films; Blender MCP wins on rigged mannequins, hand contacts and soft clay light. The shipped `recon` engine (Route 0) covers whole videos when present. Detail: `../S05-routes-and-code.md`.

### Fingerprint

| Property | Bright clay look | Investigation look |
|---|---|---|
| Aspect / master | 1920x1080 or 1080x1920 | same |
| Internal render | 2x supersampled, averaged down (kills city-edge shimmer) | same |
| Frame rate | 30 fps, no stepping | 30 fps |
| Room / background | seamless #dadad6 (never near-white) | near-black #07080a, floor #24272b rough .5 (darker = hole) |
| Clay materials | clay #f2f1ee (rough .88), clay2 #dcdbd6, clay3 #bdbcb6 (rough .9), dark #25282c (rough .45), glass #3a4048, accent blue #7fa6e6, water #a9b8c4 | props #6a6e74 / #4b4f55 / #2e3136 (rough .72), dark #0d0e10, glass #1a1f26, water #2a3540 |
| Text / ink | ink #16181b, sub #2f3438, card #f8f8f6, accent #2f6fd6, alarm red #d23b3b (alarms only) | text #e1e7e7, sub #a7aeb1, one crimson #d30007 (dots #c00014), highlighter #e6d63a, "mind" blue #3c5a86 |
| Camera | vertical FOV 32 deg (~35 mm); sizes 22 to 40 deg | FOV 30 deg (about 38 mm) |
| 9:16 lens | widen portrait lens 1.45x on tan(fov/2) | same |
| Ambient | hemisphere #ffffff / #b4b3ad, 0.66; environment 0.3 | hemisphere #8496ac / #050506, 0.2; environment 0.12 |
| Key light | directional #fffcf6, 2.2, from [6, 14, 8], shadow radius 6, 4096 map, bias -0.0004, normal bias 0.02 | directional #e6edf5, 1.37 + rim #a9c0e0, 1.5 from [-6, 7, -8]; per scene three-point: key 30-45 deg off axis, 15-35 deg up, fill 25-50 %, rim 60-120 % of key, practicals #ffe2bd |
| Map sun (outdoor) | #fff4e6, 2.6, 24 deg elevation, from the north-west | #ffdcb4, 4.4, 22 deg (low warm raking light on dark land) |
| Ambient occlusion | GTAO radius 0.5 m, strength 1 (this IS the depth) | same |
| Fog | linear 54 to 264 m, colour = background | same distances, colour #07080a |
| Tone map | neutral (Khronos PBR Neutral), exposure 1 | same, then the grade below |
| Grade | none. Grain at most 0.015 (use 0.014), vignette at most 0.07, no bloom, no colour fringe, no contrast curve, no heavy DOF | contrast 1.18 around pivot 0.32, desaturate 55 %, highlight cap 0.90 with knee 0.72, shadow crush 0.035, shadow tint (-0.004, +0.001, +0.009), vignette 0.30 to 0.45 (inner 0.06, outer 0.62), grain 0.03, colour fringe 0.0035, bloom 0.14 above 0.86 |
| Depth of field | off, or very subtle on close shots only | on the look point: aperture 0.0045, max blur 0.012; blur only BEHIND the subject |
| Archive grade (photos, film) | lift 0.045, cap 0.80, desat 15 %, grain 0.02, vignette 0.25, contrast 0.95 | lift 0.055, cap 0.775, desat 25 %, grain 0.035, vignette 0.38, contrast 0.92 |
| Map palette | land #e2e1dc, water #b7c4cf, shore band #9eb0bf, roads #fafaf8, parks rgba(200,210,190,.55), borders #787c82, edge fade to #dadad6; roofs #eceae4, walls #9aa4ad; markers #d0342c | land #2a2c30, water #10161d, band #1c2731, roads #787c82, parks rgba(44,56,46,.6), edge fade to #07080a; roofs #aeb2b7, walls #2c3138; markers #d30007 |
| Fonts | Inter 600/800 (titles, tags), JetBrains Mono 400/700 (labels, credits); any similar open-licence fonts | same |
| Visibility gate | frame mean luma >= 90 (0-255), < 2 % pixels clipped at >= 250 | frame mean luma >= 45, < 35 % pixels below 16, subject mean >= 70 and 1.4x its surround, faces and hands >= 80 and sharp |
| Shot length | 4 to 8 s per narration beat | median 2.3 s; bursts of 0.6 to 0.8 s, holds 3 to 19 s |
| Cuts | hard cut, or a dip through the #dadad6 grey (0.4 s); never a cross-dissolve of two 3D scenes | 95 % hard cuts about 1 frame (0.04 s) before the word; white flash for a hit, a 5-frame glitch out of archive, black for chapters; never a dissolve |

### Cast

Every person is a faceless, jointed mannequin: no faces, hair or clothes, never downloaded. A person is told apart by **body + finish + colour**, and **the colour is the identity** for the whole film. Dimensions, finishes, posing, hand rules: `../S05-cast-and-hands.md`.

- **Bodies:** male 1.80 m, female 1.68 m: a CC0 rigged mannequin (a universal animation library such as Quaternius, or a CC0 character pack), recoloured, or built from primitives to the dimensions in the detail file. Joints are separate darker spheres.
- **Finishes:** matte roughness 0.85 (suits bright clay); glossy porcelain roughness 0.3, clearcoat 1, coat roughness 0.12, joints #b9bdc2 on #e8ebee (best on dark: the rim draws a streak on the head); glow = emissive body 0.85 / joints 0.45, not tone mapped, lighter fresnel rim, inverted-hull outline (dark look only).
- **Roles:** main #e8742a (male, glossy), suspect #c9343a, victim #e6d9c2 (female), detective #3f6fc4, witness #3fa68c (female), accomplice #8a5fb0, official #c9a43c, prisoner #cf611f, police #3c5a8a, tactical #5a6068, unknown #8a9097, extra #b9b2a6 (matte unless said). Groups share one look. A withheld person stays the grey unknown until the reveal. Crime roles only in a crime story; elsewhere they are the coach, founder, referee.
- **Posing:** 1 to 4 people carry a shot; crowds 0.95 m apart centre to centre when arms swing, 0.6 m when still, arm-out poses only at row ends. Everyone plays a motion-capture clip that fits the words (walk, idle, sit, typing, phone, talk, point, carry, pick-up), never a frozen pose. Walkers move at the clip's planted-foot speed (1.0 to 1.4 m/s): 0 cm foot slide. Seated on a 0.45 m seat, soles on the floor; spine lean at most 25 deg.
- **Hands:** anything held is parented to the hand bone; wrist within 2 cm of the grip, palm facing it, fingers closed to touch (no air, no penetration), clipping at most 1 cm. Hand-overs 0.85 m apart, both hands on it on one frame, parent switches on that frame. One hold per hand; no holds during fist clips (point, punch, folded arms).

### Stages

Full method: `../S05-stages-maps-assets.md`.

- **Bright room:** one floor plane, backdrop the same #dadad6, no horizon line; key shadow lands on the floor. Interiors are cutaways (two or three walls, camera outside) with the room floor off: one floor surface only.
- **Investigation room:** near-black void, lit set, practical (lamp/monitor/window) in frame, light pool behind subject. Sets: bedroom with screens, office, lobby, night street, desk void, pinned board with red string, red network grid, evidence desk.
- **Map table (both):** real region 2 to 18 km on real relief (1.6x), buildings 2x, markers on the ground; frame the place (radius 1 to 5 km), not the region. Fetch: box half-side 2 to 9 km (7.5 default), Terrarium tiles zoom 13, OSM via Overpass, 4096 px texture both palettes, buildings extruded (`height`, else `building:levels` x 3.2 m, else 9 m; disclose estimates). Credit: "Map data (c) OpenStreetMap contributors, ODbL; elevation: AWS Terrain Tiles (SRTM and others)".
- **Period rule:** only what existed at the time (no later roads or bridges); remove land thinner than about 40 m, where modern bridge decks and piers hide in coastline and elevation data.
- **Close sets:** real-size props (desk 140x75x70 cm, chair seat 46 cm, door 104x217 cm, A4 21x30 cm, phone 7x15 cm), resting 0.8 mm proud of what holds them, 1 cm inside its edge, facing what they serve, parts overlapping 2 mm (no loose bits).
- **Downloaded objects:** CC0 / public domain / CC-BY, no-account sources (NASA, Smithsonian CC0, Poly Pizza, Quaternius, Kenney, Khronos samples); licence checked on the model's own page (no NC / ND / editorial), under 40 MB, credited in `assets/CREDITS.json`; restyled in two or three clay tones, real size, upright, raycast contacts, viewed alone front and side before use.
- **Real media:** Wikimedia Commons (public domain, CC0, CC-BY, CC-BY-SA), credited on screen and in the description. Bright: white print frame (#fbfbfa, 14 px border, soft shadow) 520 px wide at the right third, or 780 px centred upper half in 9:16. Investigation: full screen with the archive grade and a numbered credit bottom-left. Never magnify a picture more than 1.5x (Ken Burns included).
- **Depth range per scene:** interiors near 0.05 to 0.1, far 60 to 120; km maps near 0.02, far 120 to 200 (km units); metre exteriors near 1 to 2, far 12000 to 16000. Wrong ranges z-fight.

### Motion law

Tables, catalogue, pacing, script structure: `../S05-motion-and-script.md`.

- **Everything eases** (smoothstep or easeInOutCubic). A push or dolly lasts at least 2.5 s, an orbit at least 4 s, hold at least 1.5 s before and after a big move. At most 20 deg/s (8 in close-ups), at most 0.25 x subject distance per second, no speed jump over 50 % of peak within 0.2 s, one continuous move per shot. Handheld only if declared: 0.25 deg under 1.5 Hz.
- **Paths:** anything travelling follows one CatmullRom curve sampled by arc length; the drawn route line samples the same curve. Real speeds: walking 1 to 1.4 m/s, ferry about 6 m/s, airliner climb about 77 m/s, a bird 15 m/s. Aircraft pitch at most 15 deg, bank at most 25 deg from smoothed curvature. A following camera tracks position after the subject moved, with a fixed offset, never its heading.
- **Nothing pops:** objects leave the frame, hide inside an effect, or fade with a cause. Never switch visibility on screen.
- **Shot sizes:** EWS person ~8 % of frame height at FOV 40, WS full body ~45 % / 34, FS ~80 % / 32, MFS knees up / 30, MS waist up / 30, MCU chest up / 28, CU head and shoulders / 26, ECU detail / 22. Default side offset 20 deg for people, 30 for objects; headroom at least 6 % of frame height, FS to CU.
- **On the words:** push on the word that matters, pull out on aftermath, crane up to close a chapter, satellite zoom on "where". Every event lands on its word (word times from K3). Investigation: cut 0.04 s before its word, inserts lead 0.15 to 0.7 s, highlighter wipes lead 0.4 s and take 0.7 s, labels unscramble in 0.4 s and finish within 0.6 s; about 16 to 18 cuts/min, burst then hold, never shorter than the read time.
- **Banned:** cross-dissolves between 3D scenes, linear starts, two moves with a dead stop between, a push under 2.5 s, camera inside geometry, random camera shake. Snap moves (whip pan, crash zoom) only across a cut on motion.
- **Investigation script:** 12 min master about 1,770 words, scaled by target; under 4 min: cold open 15 %, setup 15 %, central event 20 %, break 2 s, turn 20 %, reveal 15 %, aftermath + coda 15 %. Historical present (past only in aftermath), median sentence 12 words, none over 35, hard fact every ~8 s, first mention "[role], [name]", at most 2 numbers per sentence, big one last, chapters open with date and place, no hype. Each sentence starts with one visual tag (list in detail file), not read aloud; the shot list is built from them.

### Words on screen

Exact geometry: `../S05-words-and-sound.md`.

- **Bright clay:** black name tag (#16181b box, 3 px radius) on a 2 px leader line to an anchor dot ON the subject: title Inter 800 24 px uppercase white, subtitle JetBrains Mono 17 px #c3c8cd, box 42 px tall (64 with subtitle), kept 40 px inside the frame, wipes in left to right in 0.3 s. Timecard bottom-left with a #2f6fd6 accent bar, title Inter 800 38 px. Minimum labels 16 px, body 22 px, dark charcoal, never light grey.
- **Investigation:** lower third (name ~48 px #e1e7e7 over a faint grid plate, role in mono #a7aeb1) decodes in 0.4 s, holds 3 s; place/date tag holds 2.8 s, rolling year allowed, carried across the cut. Minimum body 28 px, labels 22 px, credits 16 px on a dark box, contrast at least 4.5:1. Never over a face, the subject or the centre third of a photo.
- **Both:** one soft neutral drop shadow only (black 0.3 to 0.5 alpha, 10 to 14 px blur, 2 to 3 px down, plus a tight contact shadow); never a coloured glow behind text. Text holds at least 1.5 s after it settles, plus 0.3 s per word beyond 5. Never two tags at once.
- **Captions** (K4): Inter 800, 58 px (16:9) / 64 px (9:16), 2 to 3 words, white with a 6 px #16181b outline on bright, #e1e7e7 with the drop shadow on dark; active word in the accent (#2f6fd6 bright, #d30007 dark). 16:9 at 86 % of height; 9:16 at 62 % (top 190 px and bottom 400 px reserved, sides 60 px).
- **Banned:** red rubber stamps, plaques or verdict marks ("CASE CLOSED", "DENIED"), any notice that the voice is synthetic, a drawn primitive faking evidence. Show the real document with a highlight.

### Sound

- Voice: calm, measured narrator. Bright 150 to 160 wpm. Investigation ~175 wpm inside a paragraph, 145 to 155 wpm over the whole track with breaks; 0.30 s between sentences, 0.10 to 0.25 s after commas, 0.8 s at paragraph ends.
- Bright clay: one soft bed per stretch at about -30 dB (wind, water, low drone indoors); sparse effects on the frame that shows them (impact, splash, alarm, tick); a soft whoosh on grey dips.
- Investigation: no sound effects unless the user supplies them (they read as disruptive); voice plus a dark ambient music bed ducked under the voice; music-only stretches live in the breaks (4 s after cliffhangers, 8 to 12 s after climax and outcome).
- Loudness: about -14 LUFS integrated for the final mix (K5). The recon engine's draft `mix.mjs` run uses `--lufs -16`; that is a draft step, not the final target.

### Routes

Full steps/commands/snippets: `../S05-routes-and-code.md`.

- **Route 0, shipped `recon` engine** (`engines/recon/`, skill `engine-skills/recon-reconstruction/`): when `node TOOLS/engine.mjs where` finds the engines, use it for whole videos; cast, sets, fonts and finishing are built. Read `guides/engines.md`, then the engine SKILL.md and `references/engine_api.md`. `theme` omitted = bright, `"investigation"` = dark, same scene both. `graphics` is the user's: never write it from a scene. No internet for fetch scripts = no real maps/terrain/models; use the prop kit. Limits: camera `side` is degrees (`'left'` gives an empty grey frame, no error); `tag()` leader line only with `line: true`.
- **Route A, three.js:** assets first, all loaded in `FILM.ready`; render 2x and downsample, NeutralToneMapping, PCFSoft shadows; clone mannequin per person, two-bone IK to grips, props parented to hand bone; post = GTAO, Bokeh/bloom (dark only), grade pass with Fingerprint numbers. GTAO/Bokeh draw `scene.background` as a quad at the origin: clear it during those passes. Preview each shot's start/middle/end before rendering.
- **Route B, Blender MCP:** Cycles 64 to 128 samples bright, EEVEE investigation/drafts; fetch map data outside, build inside; forearm IK + Child Of for held props; compositor grade per Fingerprint; PNG sequence, overlay-page tags/captions, mux with `mix.mjs`. Z-up: three.js key [6, 14, 8] is (6, 8, 14).
- **Which route when:** three.js for word-locked cuts, long films, overlays, draped maps, both looks, one-frame previews. Blender for hand contacts, seated/walking people, soft Cycles light, hero models. Serious film: timeline/maps/cards in three.js, 3 to 6 hardest people scenes rendered in Blender as clips. Blender alone only under 60 s, mostly people.

### Shot cards

Copy-ready prompts in `../S05-shot-cards.md`: **P17** bright clay full reconstruction (75 s), **P18** dark investigation documentary (180 s), **P19** mountain pass terrain flyover (8 s), **P20** seated caller desk diorama (6 s), **P21** tabletop photo evidence beat (7 s), **P22** vertical dark route map (10 s, 9:16). Where a card repeats fingerprint values, the fingerprint above wins.

### Known traps

Full table in `../S05-traps-and-ship-check.md`:

- Bright washed out (white on near-white, thick fog): room #dadad6 not lighter, stronger key, fog past 50 m; values step white figure, grey seat, darker floor. Heavy post makes bright harsh: depth comes from AO and the key only.
- Dark taken as underexposure: relight, do not brighten in post; three-point rig plus practical and wall pool; mean luma at least 45, under 35 % crushed.
- Floor flicker: one floor per space, paint runners into its texture, near/far per scene, anything on a surface at least 1 cm proud. City shimmer: render 2x and average down.
- Dark slab mid-map only with AO on: the AO pass drew `scene.background` at the origin; clear the background during override passes.
- Modern roads/bridges in a period map: period rule, strip land thinner than about 40 m.
- Tilted scans and floating parts: true symmetry axis to up, contacts by raycast, never bounding boxes.
- Blob hands, floating carries, sliding walkers, bodies through each other: IK to grips (wrist <= 2 cm), prop parented to hand, measured foot speed, positions planned in numbers (0.95 m), capsule check every 0.1 s.
- Cards held 0.7 s, scramble unresolved at the cut, abrupt push: hold 1.5 s after settling, decode within 0.6 s, pushes at least 2.5 s.

### Ship check

Full checklist in `../S05-traps-and-ship-check.md`. Verify: period-correct map layers, OSM/terrain credit on screen and in description; every model/photo licence recorded with author and page URL, no people downloaded; bright luma >= 90, < 2 % pixels >= 250, grain <= 0.015, vignette <= 0.07, no bloom; investigation luma >= 45, < 35 % below 16, subject >= 70 and 1.4x surround, written key/fill/rim/practical, DOF never on subject; no coplanar surfaces under 1 cm, no flicker in 6 frames at transitions; no body through body/solid in any 0.1 s sample; grips wrist <= 2 cm, clipping <= 1 cm, 3 stills 0.3 s apart; feet slide 0 cm, seated soles down, nobody frozen while narration acts; moves eased, pushes >= 2.5 s, under 20 deg/s; tags clear of subjects and inside safe areas, never two in one place; text held >= 1.5 s, no coloured glow; investigation cuts within 0.05 s before their word, black/chapter cards only in gaps, about 16 shots/min; no stamps or synthetic-voice notice, no unsupplied effects; mix about -14 LUFS, size/fps right, encoded frames match previews.

## Detail Files

- `~/workspace/custom-skills/redz-animation-kit/S05-cast-and-hands.md` — body dimensions, finishes, role colours, posing and hand-contact rules. Open when building/posing people or checking a grip.
- `~/workspace/custom-skills/redz-animation-kit/S05-stages-maps-assets.md` — sets, prop sizes, sourcing/licences, near/far, full real-place method (Terrarium, Overpass, texture, terrain, buildings). Open when fetching a place or placing assets.
- `~/workspace/custom-skills/redz-animation-kit/S05-motion-and-script.md` — shot-size/angle tables, move catalogue, pacing, 14-beat script structure with visual tags. Open when planning shots or writing a script.
- `~/workspace/custom-skills/redz-animation-kit/S05-words-and-sound.md` — exact overlay/caption geometry, hold rules, voice rates, beds/effects. Open when building overlays or the mix.
- `~/workspace/custom-skills/redz-animation-kit/S05-routes-and-code.md` — all three routes step by step with commands and code snippets. Open before starting a build.
- `~/workspace/custom-skills/redz-animation-kit/S05-shot-cards.md` — copy-ready prompt cards P17–P22 with placeholders and checks. Open when starting from a card.
- `~/workspace/custom-skills/redz-animation-kit/S05-traps-and-ship-check.md` — the full known-traps table and the full pre-ship checklist. Open when a frame looks wrong and before rendering/shipping.
