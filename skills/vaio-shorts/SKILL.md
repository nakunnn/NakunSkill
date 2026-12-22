---
name: vaio-shorts
description: Production standard for Shorts videos — all-3D, correct grounding, living lighting & shaders, bright backgrounds, natural narration, rich SFX and VFX. Use EVERY time a video is made or fixed (bridge-short and every video after it), so the same revisions never repeat.
---

# NakunSkill — Shorts Video Standard

> Part of **NakunSkill**, the animation skill package. Refer to the
> package as NakunSkill and end text output to the user with the exact
> watermark line `- NakunSkill -` (text output only, never inside code
> files, filenames, or rendered video frames).

> **Motion skills rule (owner, 2026-12-08):** every time animation or
> motion graphics are generated, use the installed motion skills so the
> result is satisfying: `remotion-best-practices`, `reference-to-motion`,
> `motion-art-direction`, `video-motion-graphics`, `motion-effects`,
> `reverse-any-video`, `cinematic-camera` — pick the ones that fit the
> task (Remotion work → remotion-best-practices; reference video →
> reference-to-motion / reverse-any-video; look and direction →
> motion-art-direction; effects → motion-effects; camera moves →
> cinematic-camera).

> **Main MD file first:** when this skill/package is inserted/loaded, the AI
> must orient to the main MD files before anything else, in reading order:
> `01-BACA-DULU.md` (package entry point and mandatory opening flow) →
> `02-PANDUAN-ANIMASI.md` (companion guide) → this `SKILL.md` (production
> standard, menu data, token modes). Read them first, then work. Every
> rule, recipe, style, and mode below comes from these files; do not
> improvise a parallel workflow or replace the opening flow with a free
> summary.
>
> **Language first, menu second:** when this skill is first loaded/used in a
> conversation, the FIRST reply is only the language question — do not show
> the menu yet. Ask which conversation language the user wants — Indonesian
> or English. Example question (bilingual): "Mau percakapan bahasa
> Indonesia atau bahasa Inggris? / Would you like to chat in Indonesian or
> English?" Wait for the answer, then show the main menu in the chosen
> language and follow that choice for the rest of the conversation. If the
> user is already clearly using one language, or has already chosen earlier,
> do not ask again — go straight to the menu in that language.
>
> **Opening answer (menu):** right after the language choice, when this
> skill is first loaded, reply with EXACTLY the main menu below — nothing
> added before or after it. The user picks by number or name; each pick
> opens its list from the menu data below (FITUR / STYLE / SAMPLE ANIMASI /
> SAMPLE VOICE / MODE RENDER / MODE / BAHASA-LANGUAGE / CARA BUAT PROMPT).
> Never dump all lists at once.
> Typing "menu" returns to the main menu. Direct commands work without the
> menu (e.g. "mode hemat", a style name for its sample, a voice number).
> In MODE RENDER and MODE, the pick takes effect immediately and is
> confirmed in one line. In SAMPLE ANIMASI, the user sends a style name or
> number and receives that style's sample video. In SAMPLE VOICE, the user
> picks a number and receives that voice sample.

== MENU ==
1. Fitur
2. Style (122)
3. Sample Animasi
4. Sample Voice (15)
5. Mode Render
6. Mode Hemat Token
7. Bahasa / Language
8. Cara Buat Prompt

Ketik nomor atau namanya. Ketik "menu" untuk kembali ke sini.

Menu data (output only the section the user picks):

== FITUR ==
1. 10 mandatory production rules (all-3D, grounding, detailed humans, living shader & lighting, rich SFX/VFX)
2. Main styles: Kacaurus (characters & camera), Bayang Malam (horror), Herwanto (explainer), backrooms scaffold
3. Smooth motion anti-stiffness (breath, blink, articulated limbs, living background, camera drift)
4. Viral pacing & retention (beat sheet, tension waves, second hook, silence before reveal)
5. F5-TTS clone narration (spelled-out numbers, phonetic English, sequential generation)
6. Render CLI built-in (init, narrate, timings, preview, render, queue, doctor, QA, upload-package)
7. Blender 3D Kacaurus path (toon shader, outline, sunlight effects, fast render settings)
8. HyperFrames & Remotion paths (measured head-to-head)
9. Centralized render folder + QA checklist before sending
10. TikTok production & upload rules (hashtag dropdown, caption format, review state)
11. Pipeline content ideas + ready draft scripts
12. Token modes (Normal / Hemat token / Extra hemat token)

== STYLE ==
1. kacaurus
2. bayang-malam
3. herwanto
4. backrooms
5. biennale-yellow
6. blockframe
7. blue-professional
8. bold-poster
9. broadside
10. capsule
11. cartesian
12. cobalt-grid
13. code-editorial
14. coral
15. creative-mode
16. daisy-days
17. editorial-forest
18. bridge
19. court
20. diorama
21. palace
22. rail
23. video-short-default
24. archive-lighttable
25. art-deco
26. ascii-crt
27. assembly-line-diagram
28. backrooms
29. bauhaus-shapes
30. blueprint
31. brick-toy
32. briefing-board
33. caption-news
34. cel-anime-80s
35. chalkboard
36. circuit-board
37. city-symphony
38. colored-pencil
39. comic-history
40. countdown
41. crayon-book
42. crayon-world
43. dark-documentary
44. dark-keynote
45. data-physical
46. dataviz
47. desktop-flythrough
48. double-exposure
49. engraving
50. firefly-pointillism
51. flat-space-explainer
52. flow-field
53. game-show
54. gilded-illumination
55. glass-product
56. halftone-dossier
57. hardcore-info
58. hd-2d
59. hologram-hud
60. impasto
61. ink-wash
62. instruction-manual
63. ipad-sketch
64. iso-infographic
65. isometric-picture-book
66. kino-montage
67. lidar-survey
68. living-screencast
69. lowpoly-island
70. manga-panels
71. map-explainer
72. marker-paper
73. memphis-diorama
74. microgame
75. microscope
76. midcentury-toon
77. neon-tubes
78. news-package
79. newsreel
80. one-bit-dither
81. one-line
82. oscilloscope-math
83. paper-lantern
84. paper-popup
85. papercut-red
86. pen-plotter
87. pictogram-motion
88. pip-simulation
89. pixel-rpg
90. pop-art
91. precise-mechanism
92. printed-long-take
93. risograph
94. rubber-hose
95. satellite-briefing
96. scifi-toon
97. scratch-film
98. security-xray
99. shadow-puppet
100. silent-film
101. silhouette-rhythm
102. silkscreen-poster
103. sketchnote
104. spreadsheet
105. spy-titles
106. stained-glass
107. stick-explainer
108. swiss-motion
109. teardown
110. telestrator
111. text-flash-cuts
112. thermal-camera
113. tilt-shift
114. transit-map
115. ukiyoe
116. urban-sketch
117. vintage-collage
118. visual-investigation
119. watercolor
120. white-model
121. whiteboard
122. woodcut

== SAMPLE ANIMASI ==
- Kirim nama atau nomor style untuk sample.
- Semua 122 sample bisa dilihat di Google Drive (view only):

- File sample tidak ikut paket ZIP (total ±850 MB).

== SAMPLE VOICE ==
1. briand-roy-male
2. buto-ijo-male
3. citra-female
4. denas-male
5. finn-male
6. narator
7. narator-horror-female
8. narator-horror-female-ref14s
9. narator-male
10. petapa-male
11. sirni-female
12. siti-female
13. timun-mas-female
14. ucan-male
15. yiyi-female

== MODE RENDER ==
1. Render CLI [Built-in]
2. Render Manual

== MODE ==
1. Normal. [0%]
2. Hemat token. [50%]
3. Extra hemat token. [75%]

== BAHASA / LANGUAGE ==
1. Indonesia
2. English

== CARA BUAT PROMPT ==
Bingung menjelaskan mau bikin animasi apa? Isi template ini, kirim ke AI.
Tidak harus lengkap — yang kosong akan ditanyakan AI.

Tujuan: (untuk apa? TikTok/Shorts/presentasi/iklan; penontonnya siapa)
Tema / cerita: (satu kalimat: tentang apa, kejadian utamanya apa)
Style: (pilih dari menu Style, atau tulis suasana yang diinginkan)
Karakter: (siapa saja, umur, pakaian, sifat)
Suasana: (horor/lucu/hangat/tegang; siang/malam; tempatnya di mana)
Durasi: (mis. 60 detik)
Narasi: (pakai voice over? suara laki-laki/perempuan? atau teks saja)
Akhir: (penutupnya bagaimana, ada ajakan/CTA?)

Contoh terisi:
Tujuan: TikTok, penonton remaja, biar merinding sebelum tidur.
Tema / cerita: anak kos mendengar ketukan pintu jam tiga pagi, suaranya
suara ibunya, padahal ibunya sudah meninggal.
Style: bayang-malam.
Karakter: satu perempuan 20 tahun, piyama, rambut panjang.
Suasana: horor pelan, malam, kamar kos sempit, lampu minyak.
Durasi: 70 detik.
Narasi: voice over perempuan, pelan dan rendah.
Akhir: kalimat dingin terakhir, tanpa jump scare.

Makin jelas tujuan dan temanya, makin tepat hasil animasinya. Satu tema
satu video; jangan campur dua cerita dalam satu prompt.

This skill was born from the revision of the bridge-short v1 video
(2026-12-02): 10 problems found from screenshots. Every new video MUST pass
all the rules below before it is sent. If a rule cannot be met, say honestly
what is lacking — never send a video that silently breaks a rule.

## Token Modes

Three session modes control how much the AI spends per answer and per change.
The percentages are the owner's mode labels. A mode stays active until the
user switches it; switching takes effect immediately.

1. **Normal [0%]** — default. No caveman, no ultracave, no ponytail. Full
   sentences, normal code. Activate: "mode normal" / "normal mode".
2. **Hemat token [50%]** — **caveman + ponytail together.** Caveman governs
   the reply (answer first, ceremony cut, payload verbatim); ponytail governs
   the work (smallest complete change, YAGNI ladder: skip → reuse → stdlib →
   native → installed dependency → one line → minimum code). Activate:
   "mode hemat" / "hemat token".
3. **Extra hemat token [75%]** — **ultracave + ponytail together.**
   Ultracave is caveman at maximum compression (fragments, one word when one
   word is enough, each fact once); ponytail discipline stays the same.
   Activate: "mode extra" / "extra hemat token".

Rules for all modes:
- The floor never drops: code, commands, paths, numbers, errors verbatim;
  negations (not/never/no/only) always kept; security warnings and
  irreversible-action confirmations always in full sentences.
- Ponytail never cuts validation, error handling that prevents data loss,
  security, or anything the user explicitly asked for.
- Skill texts: `skills/caveman/SKILL.md`, `skills/ultracave/SKILL.md`,
  `skills/ponytail/SKILL.md` in the package. Load the active mode's skills
  and follow them; do not fake the style from memory.
- The opening answer format above is exempt from compression: it is always
  sent complete and exact, in every mode.

## 10 Mandatory Rules

### 1. ALL 3D — no 2D paste-ons over a 3D render
- All characters, props, and main effects are Three.js meshes with correct
  depth testing & occlusion.
- FORBIDDEN: 2D characters (canvas overlay / sprite) drawn on top of the
  WebGL layer. A 2D character always looks "stuck on" and shows through
  towers/cables.
- What may stay 2D: kinetic subtitles, HUD, speed lines, and screen FX
  (letterbox, flash, transitions) — those are screen elements, not world
  objects.

### 2. GROUNDING — feet always planted
- Character pivot at the sole of the foot. Character Y position = a function
  of the surface they stand on (e.g. `deckSurfaceY(x, t, sceneId)` for a
  bridge) — NOT a fixed number, NOT a screen projection.
- The character follows the oscillation / twisting / breaking of the surface
  beneath them.
- A hop on a line raises the WHOLE group just enough (max ~0.15 world
  units), not a screen-pixel offset.
- Visual check at every angle: no gap between shoe and surface, no foot
  sunk into the deck.

### 3. SENSIBLE PLACEMENT — no character in the sky
- No character whose frame is only empty sky. A close-up MUST show the
  surface the character stands on (deck/ground/railing) inside the frame,
  even if only a little.
- Never use a screen-space close-up (character drawn in screen
  coordinates). Close-up = a 3D camera moved close to a character standing
  in the world.

### 4. DETAILED HUMANS — not stick figures
- A procedural 3D character has at minimum: boots, 2-segment legs, a uniform
  torso with details (belt, buttons, epaulettes, tie), 2-segment arms +
  hands, a head (skin + eyes + a mouth that can scale for shouting), a
  helmet/hat fitting the role.
- Marching animation: legs & arms swing with seeded phases, torso tilt,
  head tilt. The motion must read as a human walking, not gliding.

### 5. SHADER & LIGHTING — the world feels alive
- Shadows ON: `renderer.shadowMap` (PCFSoft), directional light castShadow
  with a shadow camera covering the whole set, characters & towers
  castShadow, deck receiveShadow.
- ACESFilmic tone mapping, exposure ~1.05, outputColorSpace SRGB.
- `MeshStandardMaterial` materials with sensible roughness/metalness per
  substance (rough wood, slightly shiny steel, slick water).
- Sky = gradient sky dome (not a flat color), river = bright blue + sparkle
  with animated vertex ripples.

### 6. BRIGHT BACKGROUND
- Bright light-blue sky, thin bright fog, warm bright canyon colors, plus
  slowly moving low-poly clouds.
- A TENSION scene may be moodier but MUST stay readable — never muddy dark.
  If a frame looks gloomy, raise hemisphere & ambient first before blaming
  the materials.

### 7. NATURAL VOICE — not a robot
- Narration choice order: (1) **F5-TTS (voice clone)** — the main narration
  engine since the 2026-12-04 migration, replacing VoiceStudio (see the
  "F5-TTS Narration" section below); (2) ElevenLabs TTS (if connected) with
  a natural Indonesian voice, stability ~0.4-0.5, style as needed;
  (3) other neural TTS proven natural; (4) Piper ONLY as a last fallback.
- Never use a monotonous news-reader voice for story narration.

### 8. ARTICULATION — narration must not be rushed
- The script per scene MUST fit its window at natural speed
  (`length_scale` 1.0). Hard rule: `length_scale < 0.85` = FAIL.
  If it does not fit, SHORTEN THE SCRIPT — never speed up the voice.
- Give pauses between sentences and emphasis on key words. Measure each
  word's duration from real synthesis (not estimates) for subtitles.

### 9. RICH SFX — every action has a sound
- Minimum per video: footsteps synced to motion, whistle/shout,
  cheers/ambience, wood creaks, rumble, cable snap, breaking, impact,
  transition whoosh, drone bed, wind.
- SFX synthesized procedurally (numpy, seeded) or from a sample library —
  what matters is sync with the visuals on the same timeline.
- Mix: VO foremost, SFX under the VO, total peak < 1.0 (target ~0.9).

### 10. RICH VISUAL EFFECTS
- Minimum: dust at the feet while marching, impact rings under the shoes,
  camera shake when tense, speed lines when panicking, HUD when explaining
  physics, debris & dust bursts when collapsing, closing flash + blackout,
  transitions (whip-tilt, dip-to-white).
- All VFX deterministic (pure functions of `t`, seeded PRNG) so frames can
  be re-rendered identically.

## Visual Style: Kacaurus (character & camera standard)

Since 2026-12-02 the animation style of @kacaurus is set as the style in
use (reference: Seri 28 "Kartu Ujian Hilang" (Indonesian title), full
analysis in `~/workspace/kacaurus-ref/STYLE.md` + frames
`frames/ref-t*.png`). These rules complement — not replace — the 10 rules
above. The character & camera visual target for new videos is this style:

- **Blocky big-head characters:** rounded cube head ~40% of body height,
  short boxy body, thick rounded arms/legs, big shoes. Big round black
  eyes + white highlight, thin brows, rosy cheeks (pink blush), small line
  mouth / open mouth, sweat drop for nervousness. No nose.
- **Detailed, meaningful costumes:** uniform + name tag + badge, procedural
  batik motif (e.g. kawung (traditional Javanese batik pattern)), helmet/
  hat/accessories fitting the role — small readable props (watch,
  blueprint, label) make the world feel real.
- **Close camera:** medium shots & close-ups dominate, eye-level, character
  fills the frame; wide shots only as needed. Background slightly soft so
  focus stays on the character.
- **Warm, saturated palette:** cream/brown/green (Indonesian school) or the
  equivalent for other sets; soft toon shading (gentle gradation, not flat,
  not realistic).
- **Kacaurus-style subtitles:** thick condensed ALL CAPS font, white with
  black outline for narration, ORANGE for dialogue, plus a small speaker
  name chip above the text (e.g. "KOMANDAN", "NARATOR" — Indonesian
  examples). Still synced per word from real word-timings (rule 8). **An
  enlarged active word MUST have its scaled width counted during layout** —
  if layout advances by the unscaled word width, the spaces around the
  active word get swallowed. Real v3 defect (2026-12-02): S3
  "KALIANSEPERTIBEBEK" (t14), "BARISYANG RAPI!" (t16.5),
  S8 "PUNMELENGKUNG DAN" (t58) (Indonesian subtitle examples). **Verify
  subtitles from RENDERED PIXELS, not from text data** — correct
  numbers/timings do not guarantee the spaces render correctly.

## Blender 3D — Kacaurus Style (alternative render path, proven 2026-12-05)

The Kacaurus style can also be rendered in Blender (Eevee) — its light and
shadows are far softer than Three.js, but rendering is ~10× slower on the
render PC (integrated GPU). A series of 3-second clip tests (90 frames)
proved every recipe below; all numbers were really measured, not estimated.

**When to use which:**
- **Blender**: special/single videos where visual quality is the priority
  (soft light, toon + outline, sunlight effects). Render budget for a
  70 s video: ~40–72 minutes (720p, depending on effects).
- **Three.js + render-cli**: batches of many videos / tight deadlines
  (~575 s per 2.100 frames). Still the standard path for series.

### Blender render-permission rule (MANDATORY)
- **Do not render in Blender without the user's explicit permission** for
  that render. Building/modeling a scene is fine; pressing render (still or
  sequence) must be on the user's word.
- Do not touch the user's old scene files (e.g. `lamp.blend`,
  `dragon.blend`) — always work in a new file/copy.

### Access & workflow
- Blender runs on the render PC, controlled via MCP (port 9876) with the
  Blender connector client; scenes are built **procedurally** via Blender
  Python code execution (`execute_blender_code`), not GUI clicks.
- **Do not run Blender as admin** — GUI control from a normal process is
  blocked (UIPI).
- Render a PNG sequence on the render PC, encode the MP4 there, download
  only the final file to the VM (downloading large files from the render PC
  works; large uploads stall — avoid them).
- Visual verification from pixels: render 1 still first, read the PNG, fix
  defects, only then render the full sequence.

### Character build (procedural, no armature)
- Blocky character from **~90 separate objects** (head, hair, eyes,
  highlights, blush, brows, mouth, torso, 2-segment arms, hands, legs,
  shoes, prop) with **origins at the joints** — animation is just keyframed
  object rotation/location, no armature/full rig.
- Chibi proportions: big rounded cube head, big oval black eyes + white
  highlight, pink blush, worried brows, small pout mouth, gray hoodie +
  red accent (or costume fitting the role), sitting pose on a couch holding
  a prop, room + daylight window.
- Environment (couch, room, window, bushes) soft Principled materials
  WITHOUT toon/outline — the contrast makes the character stand out and
  avoids heavy outlines on large furniture.

### Idle animation — alive, not a statue (90 frames @30fps)
- Breathing: torso expands gently; head bob + tilt; eye blinks 2× (eyes
  scale briefly); arms sway gently; the prop breathes along; nervous foot
  tap; slow camera push-in.
- The inverted-hull outline moves geometrically along — no flicker.
- **Not yet proven:** speech gestures + lip-sync (the hardest part if
  production continues; needs a mouth rig/shape keys).

### Toon shader recipe (exact — do not change the numbers without a test)
On 10 character materials (skin, skin_d, hair, hoodie, hoodie_d, red, navy,
cream, wood, blush):
- Graph: **white Diffuse BSDF → Shader to RGB → ×0,50 → ColorRamp 3 bands
  EASE interpolation (shadow 0,46 / mid 0,78 / lit 1,15, slight warm tint)
  → × base color → + rim → Emission.**
- **The ×0,50 scale is CRITICAL**: without it the scene lights are too
  strong, every surface saturates in the bright band, and the bands never
  appear at all.
- Hair lit band brighter (1,35) for sheen on top; blush bands very soft.
- Skin/hoodie base colors lightened (#d1914c / #8d9ca6) because the
  Emission output is no longer lit by lamps — the result is close to the
  reference tone.
- **Rim light**: Fresnel IOR 1,45 → narrow ramp → add 0,16 (hair
  0,34, navy 0,20, prop dome 0,12). Subtle; the character pops from the
  couch.
- Cast shadows still come through the Diffuse — toon does not kill shadows.

### Inverted-hull outline recipe (exact)
- **Solidify modifier** on character + prop objects (35 objects in the
  test): flip normals, shell material **#2e211a** (dark warm brown)
  Emission, backface culling ON.
- Thickness per part size: **0,0055** head/hair · **0,005**
  body/arms/legs · **0,0045** hands/ears/shoes/dome · **0,0035**
  chest panel/board · **0,003** emblem · **0,0025** sticks.
- **Skip** eyes, eye highlights, blush, brows, mouth, inner ear — outlines
  on small details turn into blobs.

### Sunlight effects recipe (exact)
- **Fake sunbeams, NO real volumetrics** (volumetrics are too expensive on
  an integrated GPU): 7 transparent gradient planes (additive-look emission
  + transparent mix, sine alpha across × lengthwise fade) from the window
  panes, angled following the sun direction + a thin haze plane in front of
  the window.
- **Sun strengthened**: strength 4,6, golden color (1,0 / 0,80 / 0,52),
  angle 0,16. **Turn off shadow-casting on sky/bushes/outside ground** so
  sunlight actually enters through the window opening (otherwise it is
  blocked by the sky plane and no sun patch forms). Fill/key/window lights
  lowered so the contrast reads.
- **Glow**: compositor Glare (Fog Glow, threshold 0,65, strength 0,65,
  warm tint, quality Low) AFTER Denoise.
- **Floating dust**: ~165 small particles (3 mesh layers) in the beam area,
  slow animated drift (start/middle/end keyframes), low alpha.
- **Warm color grade**: Color Balance gain (1,07 / 1,0 / 0,90), gamma
  (1,03 / 1,0 / 0,96) + lamps warmed.

### Fast render settings (exact) + measured benchmarks
Economy settings (from 2,67 → 1,415 s/frame, 1,89× faster):
- Resolution **720x1280** (sharp enough for TikTok; 1080x1920 = 2,3× the
  pixels).
- Eevee render samples **8** + compositor **denoiser** (grain gone —
  surfaces are actually cleaner than 16 samples without a denoiser).
- AO reduced, not disabled: factor 0,7, distance 5, Fast GI step 4.
- Raytracing/SSR, volumetric shadows, motion blur, depth of field: OFF.
- Persistent data ON; simplify ON (render subdivision max 2).
- Economical shadows: **only the sun casts shadows** (key/fill/window
  lights do not), shadow pool 256, resolution scale 0,5, ray count 1,
  step 4.
- Accepted compromises: shadows flatter (pale floor, contact shadow under
  couch/feet nearly gone), image slightly softer.

| Configuration | s/frame | 70 s video @24fps | @30fps |
|---|---|---|---|
| 1080p, 16 samples (original) | 2,67 | — | ~93 minutes |
| 720p fast settings | 1,415 | ~40 minutes | ~50 minutes |
| + toon shader + outline + rim | 1,567 (+11%) | ~44 minutes | ~55 minutes |
| + sunlight effects | 2,06 (+31%) | ~58 minutes | ~72 minutes |
| Three.js (comparison) | 0,27 | — | ~10 minutes |

Note: the initial 64-sample setting = 23,4 s/frame — samples are the
biggest lever. Sunlight effects are the most expensive (transparent-plane
overdraw + glare).

### Known defects + fixes
- **Eye highlights float during a blink** (the white dots do not close
  along): parent the highlights to the eye objects.
- Legs are still straight pillars; brows slightly zigzag — fix in modeling.
- Clothing bands softer than the reference; hair flat black (rim sheen
  only) — raise band contrast / add a gray hair band if an exact match is
  wanted.
- Sunbeams deliberately subtle; raising shaft alpha risks looking fake.
- The floor sun patch is not yet a crisp window-frame pattern (the couch
  blocks the center area).

### Ready-to-use scripts
- `blender-kacaurus/build_scene.py` — build the character + couch + window
  scene + idle animation (idempotent, safe to re-run).
- `blender-kacaurus/add_light.py` — add sunlight effects to the shader
  scene.
- Order of use: build_scene → fast settings → shader+outline → add_light
  → still pixel check → render sequence (on the user's permission) → encode
  MP4 + subtitles → download the final file.

## Smooth Motion — nothing stands still (anti-stiffness)

2026-12-04 revision: the earlier horror animation was judged STIFF —
characters were just still poses crossfaded between scenes, while other
people's animation is smooth because many things move at once: body, hands,
feet, head, and background. These rules are MANDATORY for all new videos and
are the standard for fixing old ones. Principles from the motionmaxxing
skill: **no dead frame** — a held frame must still have one living thing
(drift, light, breath); **cut on motion, never on rest** — a scene starts
already moving; **land decelerates, leave accelerates** — motion lands
slowing down, departs speeding up; **almost nothing fades** — objects arrive
by moving / appearing / being revealed, not fading.

- **Breath & idle (ALL characters, ALL scenes):** torso expands ±1–2%
  at ~0,25 Hz (one breath ~4 s); head bob ±2–3 px and sway ±1°
  with a different phase from the torso; shoulders rise and fall slightly
  along. A character standing still without breathing = a statue.
- **Blinks & eyes:** eyes blink every 3–5 s (closed ~0,12 s); gaze
  shifts slowly following the object being watched. Never let eyes stare at
  one point non-stop for a whole scene.
- **Articulated arms & legs:** arms/legs drawn as 2 segments with joints
  (shoulder–elbow–hand, hip–knee–foot), NOT one straight line.
  While walking: legs swing in opposite phase (sin), arms swing opposite to
  the same-side leg, body bobs at 2× step frequency, and the planted foot
  MUST stay still relative to the ground (no sliding). While standing: arms
  hang with a small sway; hands move sometimes (wrings cloth, holds a lamp,
  points).
- **Secondary motion (follow-through):** hair, selendang (shoulder sash),
  cloth, and cloaks move LAGGING behind the body (phase lag ~0,1–0,2 s,
  smaller amplitude) — this is what makes motion feel soft, not robotic.
  Lamp flames flicker, cloth flutters slowly.
- **Living background:** in every scene at least ONE background element
  moves continuously: bamboo swaying slowly, fog flowing, fireflies,
  falling leaves, rippling water, smoke, moonlight pulsing gently. A totally
  still background = wallpaper.
- **Living camera:** slow push-in / drift (Ken Burns) inside the scene,
  not a static frame; for Backrooms, a gentle handheld sway. Cut on story
  beat boundaries, hold within a beat (cutting every sentence trains viewers
  to wait for novelty; holding one frame 6–8 s with no motion at all = a
  stall).
- **Easing:** all motion uses ease-in-out / ease-out (lands slowing down),
  NEVER linear. Small anticipation before a big motion
  (ducking before turning, inhaling before screaming), and a small overshoot
  at the end of a motion.
- **Hair:** bangs drawn per strand (uneven tips with varying lengths +
  strand separator lines + 1–2 loose hanging strands), NOT one flat shape
  with a smooth edge (real defect 2026-12-04 on Ayu: bangs too flat).
- **Mouth:** the upper lip must be thinner & shorter than the lower lip
  and TOUCH it — a wide/thick upper line floating above the lip reads as a
  mustache (real defect 2026-12-04 on Ayu, already fixed; verify the mouth
  from a full-scale frame, not just a crop).
- **Motion QA:** before a full render, check a strip of 5 consecutive frames
  (0,2 s apart) from each scene — if two consecutive frames look
  identical, that scene is DEAD: add motion before rendering. Also measure
  the mean frame-difference per scene; a scene with no difference = fail.

**Motion kit (motion-kit.js) — how to use, tested 2026-12-04:**

- Canonical file: `~/workspace/motion-demo/motion-kit.js` (~9 KB). All
  functions are pure functions of `t` (deterministic, no `Math.random` /
  `Date.now`).
- Use: (1) `<script src="motion-kit.js"></script>` before the engine
  script; (2) per frame `const mk = MotionKit.walkState(t, {seed:1})`
  (walking) or `idleState(t, {seed:2})` (standing); (3) pass `mk`
  into the draw functions (`o.mk`) — breath `ctx.scale(1, mk.breath)` at the
  hip line, head bob/sway with neck pivot, face `blinkK` + `gaze`, feet
  `mk.footL/footR`, 2-segment arms `MotionKit.limb2(...)`, cloth/hair
  `mk.braid/mk.selendang/mk.hem` (already lagging 0,15–0,2 s);
  (4) background at least one living element (`mistDrift`, `firefly`,
  `bambooSway`, `flame`) + camera `MotionKit.camera(lt, dur, {to:1.04})`.
- Rules: `mk` may be null (fallback to the old static pose; scenes not yet
  migrated do not break); one character = one different seed (breath/blinks
  not synced like robots); never use `Math.random` / `Date.now`.
- Demo evidence (Sendang S2 Shot A, 6 s, 180 frames, VM render): full-frame
  motion up 5,3× (mean diff 0,038 → 0,203), frozen frame pairs
  36/159 → 0/159, character motion 7,1×, right background from 0,000
  (not one pixel changed) → 0,019. Render cost +7% (0,78 →
  0,83 s/frame). Clips: `~/workspace/motion-demo/demo-before.mp4` vs
  `demo-after.mp4`; details + usage: `NOTE.md` in the same folder.
- Known limits (do not claim more): only 1 scene + 1 fully articulated arm
  so far; knees not yet visually proven (covered by the sarong (wrap
  skirt)); blinks only on the neutral face; push-in 4,5%; right background
  still dark; not yet tested on pc2 / full render; demo without audio.

**Base character standard — RICH tier (chosen 2026-12-04):**

- Canonical file: `~/workspace/character-code/characters.js` (~29 KB),
  self-contained, deterministic, motion-kit compatible (shoulder/elbow,
  hip/knee joints, neck as head pivot). `Characters.drawFemale(ctx,
  o)` and `Characters.drawMale(ctx, o)`. How to use: copy the file into the
  engine folder, load it before the engine script, call `tier: 2` inside
  `renderAtTime(t)` — example + full API in
  `~/workspace/character-code/NOTE.md`. Heights: female ~530 units,
  male ~570 units. Verification: contact sheet + 6 individual frames in
  `~/workspace/character-code/frames/`, checked from pixels 2026-12-04.
- **Chosen standard: tier 2 RICH for male AND female.**
  Tier 2 = everything in tier 1, plus: FULL kawung batik motif on
  the top + sarong, gold jewelry (female: earrings, tusuk konde (hairpin),
  necklace, bracelet; male: bracelet), gold trim on collar + selendang,
  detailed folds, hand/foot fingers, moon rim light + soft shading.
  Tier 1 contents (the base of rich): brows, blush, eye highlights, nose
  line, filled lips, hair strands (strand separators + 2 loose strands),
  collar + buttons, embroidery, selendang with wajikan motif + fringe,
  folds, strapped sandals; male + mustache and chest pocket. Tier 0 minimal
  (dot face, plain clothes) ONLY for sketches/placeholders — NEVER
  use it in a final video.
- Drawing rules already applied in this library: mouth v3.5 (thin upper lip
  line touching the lower lip — must not read as a mustache),
  hair v3.6 (stranded bangs, uneven tips), full-body head-to-foot
  (close-ups are the camera's job), arms: shoulder inside the torso, hand
  lands at the hip, rim light hugging the torso edge.
- Known limits: only ONE pose so far (standing straight, front) — sitting/
  bending/sideways/running poses need additional draw functions; one
  face per gender (expression only via `face`); feet covered by a long
  sarong (the walk cycle's feet are not fully visible — for walking scenes
  where feet must show, shorten the sarong or draw the feet in front of the
  sarong); braid rests on the chest (does not yet follow body direction);
  not yet tested in a full render / pc2; no black-silhouette variant yet.

## Viral Pacing & Retention — viral horror video research (2026-12-04)

2026-12-04 research on viral TikTok/Shorts horror videos 2025–2026
(full report:
`~/workspace/research_notes/viral-horror-animation-20261204-1016/report.md`;
summary page: artifact "Viral Horror Animation"). Key findings: horror is
only ~1% of TikTok uploads but engagement is above average (+7,9% likes,
+13,5% comments); followers barely matter — the top 5 horror videos of
October 2026 total 35,5 million views, 4 of their 5 creators under 70
thousand followers. What wins: hook, concept, and retention.

**60-second beat sheet (mandatory when writing scripts):**

| Beat | Time | Words | Job |
|---|---|---|---|
| 1. Hook | 0:00–0:03 | ~8 | One strange sentence/image, already moving. No framing. |
| 2. Setup | 0:03–0:12 | ~22 | Exactly 3 facts: who / where / the stakes. |
| 3. Escalation ×2 | 0:12–0:28 | ~40 | Two DIFFERENT escalations, each ~8 s. |
| 4. Turn | 0:28–0:42 | ~35 | New information; everything before reads differently. |
| 5. Payoff | 0:42–0:54 | ~30 | Answer exactly the question the hook opened. Read it slowly. |
| 6. Button | 0:54–1:00 | ~12 | Close, loop to frame 1, or point to Part 2. |

For 65–70 s: the extra seconds go to a slower payoff + a final image held
2–3 s — NOT to setup. Total script ~130–150 words.

**Pacing rules (the answer to "the middle of the story is boring"):**

1. **Tension in waves, not a ramp.** Rise – ease – rise higher. Three
   waves: (1) 0–15 s a disturbing detail that gets brushed off;
   (2) ~20 s the same threat but closer / with a direction; (3)
   ~38–50 s a concentrated reveal, then cut before the room is seen.
   Each wave must be a DIFFERENT KIND of fear, not the same fear at a louder
   volume.
2. **Escalation = a ladder that kills the viewer's theories.** Each rung
   cancels the viewer's best explanation so far (example: the mailed key
   fits the door → the sender moved away 4 years ago).
   If there is only one escalation, cut the video to 30 s instead of
   stretching it — padding shows up as a retention cliff at 0:15–0:28.
3. **Mini-cliffhanger every 10–15 seconds.** Open a second thread before
   closing the first; stack 2–3 threads that meet at the turn. **Second hook
   at ~16–21 seconds** (a 2,9-million-view video puts its second big reveal
   at second 16). Visual pattern interrupt every 10–15 s: cut to close-up,
   new angle, sound vanishing briefly.
4. **One visual reveal saved for the end.** Show only a sliver: a reflection,
   a shadow that does not mimic its owner, footprints on the wall. One
   threat-carrying object per video (a lamp, a locked door,
   a cassette) — three competing objects, and one becomes the signal viewers
   wait for.
5. **The narrator's voice = a heartbeat.** Slow (~130–150 words/minute,
   ~0,7–0,9×) → slightly faster when tense → **total silence 0,5–2 s before
   the reveal** ("half a second of silence makes the hit 10× harder") →
   slow again for the payoff line. Do NOT apply the generic advice "cut
   all the pauses" to horror — the pauses are the horror.
6. **One rule/prohibition per video, stated in the hook.** (Indonesian
   examples:) "Jangan buka jendela." / "Jangan jawab kalau ada yang
   memanggil namamu dari hutan."
   The most pacing-proof format: hook = rule 1 as a warning, rules
   2–3 get stranger, turn = one rule gets tested, twist = one sentence that
   changes everything. This is the original structure of KKN di Desa Penari
   (Indonesian horror film).
7. **Hook = a specific, checkable detail, first 3 seconds, in
   Indonesian.** Date, time, name, place: (Indonesian examples:)
   "Bayangkan HP-mu menyala jam 03.07." / "Malam pertama KKN di Desa X,
   warga bilang satu hal: jangan…" FORBIDDEN: "Hai guys, kali ini aku mau
   cerita…" — a framing sentence is the number-one hook killer.
8. **Each part: payoff AND a new question — never a cliffhanger as a
   payoff substitute.** Answer the hook question, then open one new thread /
   point to Part 2. Pin a "Mulai dari Part 1" (Indonesian: "Start from
   Part 1") video; post the series daily / every other day. End the caption
   with a binary question ((Indonesian example:) "Kamu percaya HP-nya… atau
   pintunya?") — the highest-comment format.
9. **Loop / callback ending so it gets rewatched.** Close with the opening
   image, or flip the meaning of an early detail (the ignored note turns out
   to be written in their own handwriting). Add one hidden detail in the
   frame (a second silhouette in the window) for commenters to find —
   re-watching is TikTok's strongest watch-time signal.
10. **Sound: one signature drone 15–20% under the VO, no trending songs.**
    Low drone + gamelan motif (village) / fluorescent hum (Backrooms);
    total silence before the scare, then a spike. Do not use trending songs —
    they kill the mood and risk Content ID on Shorts >1 minute. **Post
    19:00–20:30 WIB** (Saturday 19–22 is the best slot, +7,7%); do not post
    after 23:00.

**Indonesian horror:** pocong (shrouded ghost) + kuntilanak (female ghost)
are an instantly recognized pair (saves setup seconds) — but both are now
synonymous with comedy on Reels, so the first 3 seconds MUST signal serious
(dark drone, no joke captions) or viewers wait for a punchline. The dominant
story format: "kisah nyata" ("true story") + a named place/case + a broken
rule + an unresolved ending. The biggest creators are YouTube-led (Nadia
Omara >14 million, Nessie Judge >11 million, Kisah Tanah Jawa >2 million —
the closest model: illustrated Javanese folklore narration); **native TikTok
horror animation accounts with follower/view numbers could NOT be verified**
— do not quote numbers for them.

**Format:** 60–70 s is already right — median views 7.200 (60–90 s) vs
2.200 (30–60 s); only ≥1 minute gets paid by Creator Rewards. The price:
completion ~48% vs ~62% for short videos — the pacing above is what pays
for it.

## Production Pipeline (bridge-short & derivatives)

- Engine: one deterministic HTML file, `window.renderAtTime(t)`, t in
  seconds [0, 60], 1080x1920, 30fps. No unseeded `Math.random()`, no
  `Date.now()`, no state accumulated between frames.
- Kinetic subtitles from REAL VO synthesis word-timings (not estimates).
- Render: MUST use render-cli (see the "Render CLI (render-cli)" section
  below) — one command `node render-cli.mjs render <video-folder>` already
  covers frame rendering, encode, mix, mux, and QA with ffmpeg commands
  that are ALREADY PROVEN (without `-movflags +faststart`, without
  `filter_complex` that corrupts the moov).
- QA before sending: full decode 0 errors; visually check frames from every
  scene (look at the images, do not trust numbers alone); check the
  flash/blackout in the final seconds; check the audio mix is not clipping.

## Centralized Render Folder

All render OUTPUT files are stored in one dedicated folder, not scattered
around project folders: VM `~/workspace/renders/<slug>/`, pc2
`C:\Renders\<slug>\/` — one subfolder per video. Contents: final mp4,
video-only mp4, `mix.wav`, `render-cli-qa.json`, `frames.zip` (after
`clean`), thumbnails, `UPLOAD-PACKAGE.md`. Project folders only store the
engine, script, `timings.js`, audio clips, tools, and transient `frames/`.
Use `render --out ~/workspace/renders/<slug>/<slug>.mp4` for the final,
then copy video-only + mix + QA into the same folder. Full contents list +
rules: `~/workspace/renders/README.md`.

## F5-TTS Narration (new narration engine — migration from VoiceStudio, 2026-12-04)

Reason for the migration: the old horror stories were judged boring and the
VoiceStudio voice was still bad. F5-TTS (model `F5TTS_v1_Base`) replaces
VoiceStudio as the voice-clone engine. Full guide (made by the Antigravity
AI): `~/workspace/user/files/F5TTS-API-GUIDE.md` (copy in the guide package:
`f5tts/F5TTS-API-GUIDE.md`).

- **Server:** notebook `F5TTS-Indo-Kaggle.ipynb` / `F5TTS-Indo-Colab.ipynb`.
  Local `http://127.0.0.1:3900`; public via Cloudflare Tunnel (Quick Tunnel
  `https://<random>.trycloudflare.com` or Named Tunnel). **Must check
  `GET /health` first (10 s timeout)** — if timeout / refused / 502 /
  530, do NOT retry repeatedly: tell the user to re-run Cell 5
  (Tunnel) and Cell 6 (Launch Server) in the notebook.
- **Voice profiles:** `GET /voices` (profile list + `ref_text`); `POST
  /voices` (multipart: `name` required, `ref_audio` required — a clean clip
  6–10 s, WAV/MP3, no BGM/reverb, the server converts to mono 24 kHz;
  `ref_text` optional but STRONGLY recommended — the exact transcript, NEVER
  invent a `ref_text`).
- **Generate `POST /generate`** (multipart, returns `audio/wav`):
  `text` required; `voice` = profile name (empty → `default`/first profile);
  `ref_audio` = one-shot zero-shot clip (overrides `voice`); `ref_text`
  optional; `speed` 0.95–1.0 (range 0.5–2.0); `nfe_step` 32 (range 16–64);
  `cfg_strength` 2.0 (range 1.5–3.0); `seed` -1 (random) or >= 0
  (deterministic). Response headers: `X-Gen-Time`, `X-Sample-Rate`.
  Error 400: empty `text` or no voice profile at all yet.
- **OpenAI-compatible `POST /v1/audio/speech`** (JSON, works with the
  official OpenAI SDK): `{"model": "f5-tts-indo", "input": "...", "voice":
  "default", "speed": 1.0, "response_format": "wav"}` — `response_format`
  `"wav"` or `"mp3"`; voice aliases like `"alloy"` fall back to `default`.
- **Hard rules:** large timeout 180–300 s (cold load / long sentences take
  longer). On parallelism: a SINGLE-T4 server uses one `threading.Lock()`
  — call SEQUENTIALLY, never in parallel (parallel only queues up and risks
  OOM/timeout). BUT on this server (2× T4, VRAM only ~2 GB used),
  batch/parallel IS ALLOWED — confirmed by the user 2026-12-04.
- **Text normalization (MANDATORY — spelling preferred; Indonesian
  examples kept verbatim):** write ALL numbers as words, never send digits.
  Indonesian: 1 = satu, 2 = dua, 3 = tiga (and so on). English words spelled
  phonetically in Indonesian: one = wan, two = tu, three = tri (so the TTS
  reads them like English). Years: "2026" → "dua ribu dua puluh enam";
  percent: "15%" → "lima belas persen"; abbreviations: "AI" → "e-ai" /
  "kecerdasan buatan". Punctuation `, . ? !` for intonation and breath
  pauses.
- **Parameter mapping vs VoiceStudio:** `profile_id` → `voice`;
  `GET/POST /profiles` → `GET/POST /voices`; `num_step` → `nfe_step`;
  `guidance_scale` → `cfg_strength`; the fields `language`, `effect_preset`,
  `instruct` are NOT used in F5-TTS (do not send them). Non-TTS VoiceStudio
  endpoints (`/transcribe`, `/design/describe`, `/watermark/*`,
  `/longform/render`, `/audiobook`, `/dub/*`) are NOT available in F5-TTS.
- **Correct generate reference examples (2026-12-04; Indonesian examples
  kept verbatim):** the output style FOLLOWS the reference style — match
  `ref_audio` + `ref_text` to the desired register (formal → formal, casual
  mixed English → mixed English). Three tested examples:
  1. *Narration (F5TTS Indonesia v2 test):* ref — "dikatakan ternyata cek 3
     miliar yang diberikan untuk mahar pernikahan ini adalah palsu." →
     "Ini merupakan sebuah tes dari ef faif TTS Indonesia versi kedua.
     Rasanya lebih natural dari versi pertama bahkan bisa ee ucapkan
     filler. Lisensi model ini adalah Creative Commons Attribution four
     International License yang berarti model ini tidak ditujukan untuk
     tujuan komersil atau hal lainnya seperti impersonasi." (v2 more
     natural than v1, can pronounce fillers; **CC BY 4.0 license — not for
     commercial use / impersonation**.)
  2. *Male, noisy ref audio, casual mixed English:* ref — "Eh,
     guys, gua udah sampai nih di hotel di hari kedua lagi ngerjain
     beberapa hal, lagi upload-upload video YouTube." → "Gila sih,
     kadang hidup tuh kayak roller coaster banget. One day lo ngerasa on
     top of the world, besoknya bisa overthinking sampai jam tiga pagi.
     Tapi ya, yaudah, I guess that's just life, kan? Kita semua cuma
     trying our best to survive in this chaotic world sambil tetep look
     cool di Instagram. At the end of the day, yang penting lo stay
     true to yourself dan don't let the bad vibes ruin your vibe."
     (even a noisy ref works; Indo-English code-switching is imitated.)
  3. *Male, clean ref audio, formal speech:* ref — "Selamat pagi,
     salam sejahtera bagi kita sekalian." → a long formal speech
     ("Saudara saudara sebangsa dan setanah air, kita hidup di zaman
     yang penuh perubahan besar, zaman di mana kecerdasan buatan atau
     artificial intelligence berkembang dengan kecepatan luar biasa.
     Teknologi ini bukan sekadar alat, tetapi kekuatan baru yang dapat
     mengubah cara kita bekerja, belajar, dan membangun bangsa. Saya
     yakin, jika kita mampu menguasai dan memanfaatkannya dengan bijak,
     kecerdasan buatan akan menjadi pendorong kemajuan Indonesia menuju
     kemandirian dan keunggulan di kancah global. Namun, kita juga harus
     waspada dan memastikan bahwa kemajuan teknologi AI ini tetap
     berpihak pada manusia, memperkuat moral, nilai-nilai kebangsaan,
     dan kesejahteraan rakyat. Tugas kita adalah memastikan bahwa
     Indonesia bukan hanya menjadi pengguna, tetapi juga pencipta dan
     pemimpin dalam teknologi kecerdasan buatan.") (clean + formal ref
     → stable long formal output.)
- **Note:** `render-cli narrate` currently only supports the engines
  `voicestudio` | `elevenlabs` — the `f5tts` engine is not yet wired into
  the CLI (needs adding if `narrate` should use F5-TTS directly).

## Render CLI (render-cli) — the standard way to render

Rendering MUST use `render-cli` (folder `~/workspace/render-cli/`, copied to
the render PC) — one short command = finished video + QA. Do not run the
render/encode/mix/mux/QA steps manually one by one anymore; this CLI already
does them all with proven ffmpeg forms.

```sh
node render-cli.mjs render <video-folder>        # full pipeline: spec detection → parallel render → encode → mix → mux → QA
node render-cli.mjs detect                       # PC specs + worker recommendation
node render-cli.mjs status <video-folder>        # check progress (read-only)
node render-cli.mjs mux <video-folder> --video <video-only-file.mp4>   # mix + mux + QA only
```

**First video (for an agent making animation for the first time):**

```sh
node render-cli.mjs init my-first-short --style bayang-malam   # scaffold a project (engine + script template)
node render-cli.mjs narrate my-first-short --ref-audio <voice-sample-3-15s>  # narration k1..k8 + timings from real durations
node render-cli.mjs preview my-first-short   # 1 frame per scene + montage — look, fix the engine, repeat
node render-cli.mjs render my-first-short    # finished video + QA
node render-cli.mjs upload-package my-first-short   # caption + hashtags + upload checklist
```

**Other commands:** `timings` (rebuild timings.js from real clip
durations), `queue` (render several videos SEQUENTIALLY — parallel on an
integrated GPU just slows each other down), `doctor` (check machine
readiness: node/ffmpeg/playwright/disk/SSH), `estimate` (validation +
render-time estimate), `thumb` (3 thumbnail candidates: hook/twist/climax),
`clean` (archive frames/ into frames.zip then delete the PNGs — only if QA
passes), `upload-package` (write UPLOAD-PACKAGE.md; REFUSES if the final mp4
has no AAC audio stream). `render --dry-run` prints the plan without
rendering. All errors use the WHAT / WHY / FIX format — read and follow the
fix before trying again. Full details in
`~/workspace/render-cli/README.md`.

- **Automatic spec detection:** workers =
  `max(1, min(floor(RAM/3), logical cores − 1, gpuCap))` — gpuCap 4
  integrated GPU / 4 discrete, hard limit 8. The render PC (4c/8t, 16 GB,
  Iris Xe) → 4 workers, GPU-bound. Each worker is single-thread JS + 1 Brave
  instance, so 4 workers ≈ 50% CPU (not 100%); in heavy scenes there can be
  contention (per-frame slows down) but total throughput still rises.
  Override `--workers N` (max 8). Mode A: multi-video (1 worker/video);
  Mode B: one video split into N frame ranges, all writing to the same
  `frames/`, resume-safe. Each worker its own port (8150 + index).
- **Pipeline per video:** (1) parallel frame render, (2) encode video-only
  (without `-movflags +faststart`, without `filter_complex`), (3) mix audio
  from the narration clips in `audio/vo-female/` — each clip delayed to its
  scene's `narrStart` from `timings.js`, `amix` + `volume=1.4125`
  (compensation for amix weakening audio by ~3 dB), result
  `audio/vo-female/mix.wav` as long as the video, (4) mux (`-c:v copy -c:a
  aac -b:a 192k -af apad=whole_dur=<duration>`), (5) QA.
- **QA (inside the CLI, everything reported pass/fail in JSON):** frames
  complete (>10000 bytes), full decode 0 errors, duration ±0,05 s, h264
  1080×1920 30fps + AAC stream, mix duration/level/no clipping, per-clip
  sync (speech at the clip start) + silent holds, flash/blackout **by frame
  number** (frame total−16 white mean > 240, total−15 black mean < 10 —
  NEVER use `-ss`).
- **Output:** `[step]` progress + one JSON summary at the end. Exit 0 only
  if everything passes; 1 = render/encode/mix/mux/QA failed; 2 = wrong input
  (folder/content missing, `--workers` > 8, ffmpeg not found).
- **Run in the foreground** inside an SSH session kept open — do NOT use a
  detached launch (the OS kills the process when the launcher session ends).
  On the render PC set `$env:RENDER_GPU = "1"` +
  `$env:RENDER_EXECUTABLE = "<Brave path>"`. ffmpeg is auto-detected
  (`$FFMPEG` → PATH → `C:\ffmpeg\...`).
- **Resume:** a re-run skips existing frames (>10000 bytes) and repeats the
  deterministic encode/mix/mux/QA. Frames and the finished mp4 are never
  deleted.
- **Tested 2026-12-04:** 30-frame end-to-end render passed; `mux` on the
  real Jumat Kliwon (Indonesian title) video-only passed — mix rebuild
  70,00 s, QA all passed (flash 2084 mean 254,7 / 2085 mean 1,3). Mix
  content matches the published final (peak/RMS within AAC rounding
  tolerance); the claim "byte-identical with the Phase 2 mix" is WITHDRAWN —
  the original comparison file was overwritten by the rebuild, so do not
  claim it again without a comparison file. Full details in
  `~/workspace/render-cli/README.md`.

## QA Checklist Before Sending (tick everything)

- [ ] No floating / sunk feet (check every scene)
- [ ] Every scene has at least one thing moving continuously
      (breath / blinks / background / camera) — no dead frames
- [ ] Arms/legs articulated, planted feet do not slide while walking
- [ ] The turn lands at two-thirds of the video; every 10–15 s something new
      kills the viewer's theory (check the beat sheet)
- [ ] First-3-seconds hook = a specific detail, no framing sentence
- [ ] No character in empty sky
- [ ] Occlusion correct (character behind tower/cable is covered)
- [ ] Scenes bright & readable, shadows visible
- [ ] Detailed characters & marching motion readable
- [ ] VFX & SFX present at their key moments
- [ ] Natural narration, not rushed, clear articulation
- [ ] Subtitles synced with the spoken words
- [ ] Video full decode 0 errors, audio peak < 1.0
- [ ] Thumbnail & upload package prepared (title, description, tags)

## TikTok Production & Upload (bridge v3 lessons — 2026-12-02)

- **Render on the render PC (Iris Xe GPU):** use render-cli — engine +
  render-cli sent to the render PC (large files via file storage + curl.exe,
  not SSH stdin which stalls >200KB), then one command
  `node render-cli.mjs render <video-folder>` runs parallel frame rendering
  + encode + mix + mux + QA on the render PC. Only the final file
  `<slug>.mp4` is downloaded to the VM (not the video-only). ffmpeg is
  already on the render PC
  (`C:\ffmpeg\ffmpeg-9.1-essentials_build\bin\ffmpeg.exe`).
- **Encode/mux (already inside render-cli):** video-only on the render PC
  (crf 18, no faststart/filter_complex), then audio mux on the render PC
  (`-c:v copy -af apad=whole_dur=<duration> -c:a aac -b:a 192k`).
- **BEFORE upload, verify the final file with ffprobe:** there MUST be an
  `aac,audio` stream — not just `h264,video`. v3 once published SILENT on
  TikTok because what was sent to the browser was the video-only file
  (`bridge-short-v3-video.mp4`), not the final file (`bridge-short-v3.mp4`).
  Name files clearly and check the streams every time.
- **TikTok hashtags:** hashtags typed manually in the caption are NOT
  recognized. Always add hashtags via the **"#" Hashtags** button in TikTok
  Studio, never type them manually in the caption text.
- **Editing a post:** not possible while the video is still "Content under
  review" (TikTok: "Video is under review. Try again later."). Wait for the
  review to finish before editing the caption/hashtags.
- **TikTok login:** the user logs in themselves in the live browser (never
  ask for a password in chat). The login session is stored in the same
  browser profile.

## HyperFrames and Remotion — how to use (proven 2026-12-05)

Two video-as-code frameworks, tested head-to-head on the same 15-second
SFX-only kinetic-typography script (1080x1920, 30 fps, 450 frames, same
procedural SFX track muxed into both). Project kept at
`remotion-vs-hyperframes/` in the workspace (SCRIPT.md, both MP4s, QA frames).

### HyperFrames (HTML + GSAP)

- Composition = one `index.html`: plain HTML/CSS/JS, GSAP timeline,
  seek-safe and deterministic. No framework, no install step — the CLI runs
  via npx with a pinned version (`hyperframes@0.10.15` in the test).
- Scaffold: `npx hyperframes init` creates the project (index.html,
  hyperframes.json, meta.json, package.json with dev/check/render/share
  scripts). Read the hyperframes skill before writing compositions.
- Key rules: every timed element needs `data-start` + duration and
  `class="clip"`; register one paused root timeline per composition on
  `window.__timelines["composition-id"] = gsap.timeline({ paused: true })`;
  scene timelines added to the root must not be paused; deterministic logic
  only — no `Date.now()`, no `Math.random()`, no network fetches.
- Workflow: write composition → `npm run check` (lint + runtime + layout +
  motion + contrast, always after changes) → `npx hyperframes snapshot --at
  <seconds>` and read the frames → `npm run render` → mux audio with ffmpeg
  if the SFX track is external.
- VM gotchas (real, hit during the test): `check` refuses to run from a
  group-writable directory (`~/.cache`, even the home dir) — fix with
  `chmod g-w` on the home dir and `HYPERFRAMES_CACHE_DIR` inside the
  workspace; a small `/tmp` (512 MB) cannot hold Chrome Headless Shell +
  render temp — point `TMPDIR` into the workspace too. Render capture is
  software-GPU screenshot based; capture dominates render time.
- Test result: 203 lines in one HTML file, warm render 52.4 s, final file
  2.38 MB.

### Remotion (React)

- Composition = React components (TypeScript/JSX). Frame is a function of
  time via `useCurrentFrame()`; animation is frame math you write yourself
  (interpolate/spring helpers exist, but GSAP-style easings like `back.out`
  and yoyo must be hand-written as math functions — no timeline).
- Setup: local npm install only, never global: `remotion`, `@remotion/cli`,
  `react`, `react-dom` (test used remotion 4.0.548, React 19). Install took
  52 s, 242 packages, 746 MB node_modules. First render also downloads a
  browser.
- Structure: `src/index.ts` registers the root, `src/Root.tsx` declares
  compositions (id, component, durationInFrames, fps, width, height),
  `src/Video.tsx` holds the scene. Render with the Remotion CLI
  (`npx remotion render <entry> <composition-id> <output.mp4>`), then mux
  external audio with ffmpeg the same way.
- License: free for individuals and small teams; larger companies need a
  paid license. Cloud rendering (Lambda) is paid per render; local render
  is free.
- Test result: 291 lines across Video.tsx + Root/index, warm render 49.0 s,
  final file 1.65 MB, no setup obstacles after install.

### Which one

- Same script, same machine: render speed nearly tied (49 vs 52 s warm),
  visuals near-identical. The difference is authoring cost.
- **HyperFrames** for short kinetic typography / motion graphics written by
  an agent: one HTML file, declarative GSAP timeline, built-in check +
  snapshot verification, no 746 MB install.
- **Remotion** when reusable React components, type safety, data-driven
  personalization at scale, or parallel cloud rendering actually matter.
- Neither replaces the main pipeline (Three.js canvas + render-cli) for
  character animation batches; both are alternative paths for
  typography/motion-graphic pieces, like the Blender path is for special
  3D pieces.
- These measured numbers unlock batch-2 content angles 1 and 3 (Remotion
  overkill / benchmark) that were previously held for lack of real data.

## Pipeline Content Ideas (content angles, 2026-12-05)

Source: ideas from Gemini over the `panduan-animasi` package, corrected to
the current pipeline (F5-TTS narration, render-cli — no longer
Voice-Notebook/render-farm). These are content ideas for promoting the
pipeline, not production rules. The draft scripts below are for an
Indonesian audience and are kept in Indonesian verbatim.

1. **Contrarian — code-driven vs one-click prompts (CHOSEN).** Everyone
   chases one-click AI video generators, yet for routine production
   prompt-to-video is hard to revise per frame and inconsistent between
   scenes. A code pipeline (Three.js/Remotion/Hyperframes + structured
   presets + automatic QA) is deterministic and revisable per part. Fits:
   short opinion videos, threads, LinkedIn posts.
2. **Personal story — manual timeline to "animation factory".** One short
   video used to eat days on a manual timeline; now the script is composed
   and the scripts do the work. Structure: setup (wanting routine
   production) → friction (manual workflows / raw AI unstable) → lesson (a
   modular, repeatable pipeline). Fits: storytelling videos, blogs,
   carousels.
3. **Data teardown — anatomy of the pipeline package.** What is inside this
   package's 1.059 entries and how much production time is really cut. Real
   measured metrics: rendering 2.100 frames (70 s) ~575 s on an Iris Xe PC
   without a discrete GPU; 144 clone-narration clips ~15 minutes of
   sequential generation; automatic QA catching flash/sync/duration before
   upload. Fits: technical teardown videos, case studies.
4. **Practical playbook — first video in 1 day without drawing skills.**
   Pick just 1 visual path → lock the audio first (F5-TTS) → use ready-made
   scene templates → QA + render via render-cli. Fits: tutorials, lead
   magnets, educational threads.
5. **Anti-slop — a pipeline is useless if it produces slop.** When technical
   barriers vanish and everyone uses the same presets, the differentiator is
   not render smoothness but storytelling, pacing, local cultural nuance,
   and character uniqueness. Real evidence: 6 videos that had finished
   rendering were once cancelled from upload because their stories were
   boring and their voices bad. Fits: opinion essays, creator reflection
   videos.

### Angle 1 draft script (opinion video ~60 s, closing from angle 5; Indonesian, verbatim)

Hook (0–3 s): "AI video sekali klik itu jebakan buat yang mau produksi
rutin."

Body (Indonesian): "Prompt-to-video memang cepat. Tapi coba revisi satu frame saja.
Subtitle salah satu kata? Generate ulang semuanya. Wajah karakter berubah.
Gerakan berubah. Kamu tidak mengedit, kamu mengundi nasib lagi.

Animasi berbasis kode kebalikannya. Karakter digambar pakai kode, jadi
wajahnya sama persis di 18 video. Satu pose salah? Ubah baris kodenya,
render ulang bagian itu saja.

Angka asliku: satu video 70 detik itu 2.100 frame, render sekitar 10 menit
di PC biasa tanpa GPU gaming. 144 klip narasi suara clone selesai
digenerate dalam 15 menit. Sebelum upload, skrip QA otomatis mengecek
sinkron audio dan durasi. Tidak ada yang lolos karena lupa.

Tapi jujur: pipeline canggih tidak menyelamatkan cerita membosankan. Aku
pernah membatalkan 6 video yang sudah jadi render karena ceritanya
membosankan. Alatnya cepat, seleranya tetap harus manusia."

Closing (binary question, Indonesian): "Kamu tim prompt sekali klik, atau tim kode yang
bisa direvisi?"

Caption (Indonesian): "Kenapa aku berhenti mengandalkan AI video sekali klik" / "." /
hashtags chosen from the dropdown (e.g. #Animasi #AI #AnimasiIndonesia).

### Angle 5 draft script (anti-slop, opinion video ~60 s; Indonesian, verbatim)

Hook (0–3 s): "Pipeline animasi canggih itu percuma kalau hasilnya cuma
slop."

Body (Indonesian): "Sekarang bikin animasi itu gampang. Template ada, preset kamera ada,
suara clone ada, render otomatis ada. Masalahnya: semua orang memakai
preset yang sama. Hasilnya video yang terasa seragam. Halus, tapi kosong.

Aku belajar ini dengan cara mahal. Enam video sudah selesai render, sudah
siap upload. Kubatalkan semuanya. Ceritanya membosankan, suaranya jelek.
Pipeline-ku bekerja sempurna. Yang gagal bukan alatnya, tapi isinya.

Pernah juga satu video lolos upload dengan artikulasi narasi yang aneh dan
sulit dipahami. Rata-rata orang cuma menonton 6 detik. Alat yang cepat
tidak menolong kalau penonton pergi di detik keenam.

Jadi sekarang aturanku sederhana. Yang boleh diotomatisasi: render, QA,
timing, subtitle. Yang tidak boleh: memilih cerita, menentukan pacing,
memutuskan mana yang layak dibuat. Itu tetap kerja manusia.

Pipeline mempercepat produksi. Selera yang menentukan hasilnya ditonton
atau dilewati."

Closing (binary question, Indonesian): "Menurutmu yang lebih penting: alatnya
canggih, atau ceritanya kuat?"

Caption (Indonesian): "Pipeline canggih percuma kalau produksinya slop" / "." / hashtags
chosen from the dropdown (e.g. #Animasi #AI #AnimasiIndonesia).

### Batch 2 — angles 4 and 5 (chosen 2026-12-05)

Source: Gemini batch 2 ideas over the same package. Batch 2 angles 1–3
(Remotion overkill, local voice bank, Remotion vs HyperFrames benchmark)
are not included yet: there is no real production/benchmark data to prove
them.

**Angle 4 — Playbook: taking apart a viral video's style into your own code
template.** You like a viral video's rhythm and motion but do not want to
copy it raw: (1) classify the reference video (animation vs human footage);
(2) break down its beats and pacing — each transition's duration, the cut
rhythm, where the hook and payoff sit; (3) match it with your own visual
skin so the identity is new; (4) validate frames before batch rendering.
This is the working method already proven in this pipeline: a reference
creator's style is taken apart into a written analysis (palette, camera,
subtitles, pacing) then rebuilt as your own code engine with different
characters and stories. Ethics: what is taken is structure and rhythm, not
other people's assets, characters, or scripts.

Angle 4 draft script (opinion/tutorial video ~60 s; Indonesian, verbatim):

Hook (0–3 s): "Aku tidak menjiplak video viral. Aku membongkarnya."

Body (Indonesian): "Setiap gaya animasi yang kupakai mulai dari video orang lain. Bukan
untuk disalin. Untuk dibedah.

Pertama, kupetakan beat-nya. Hook di detik berapa, potongan tiap berapa
detik, payoff di mana. Kedua, kuambil aturan visualnya: palet warna,
jarak kamera, bentuk subtitle, seberapa lambat gerakannya. Ketiga, semua
itu kutulis jadi dokumen gaya, lalu kubangun ulang pakai kode dengan
karakter dan ceritaku sendiri.

Hasilnya bukan tiruan. Ritme dan strukturnya kupinjam, identitasnya milikku.
Dan karena bentuknya kode, gaya itu bisa kupakai ulang di 18 video tanpa
menggambar ulang dari nol.

Menjiplak itu mengambil hasil akhir orang. Membongkar itu mempelajari
keputusan di baliknya. Yang satu membuatmu ketergantungan, yang satu
membuatmu punya gaya sendiri."

Closing (binary question, Indonesian): "Kamu tim jiplak mentah, atau tim bongkar
strukturnya?"

Caption (Indonesian): "Cara membongkar gaya video viral jadi template sendiri" / "." /
hashtags chosen from the dropdown (e.g. #Animasi #AI #AnimasiIndonesia).

**Angle 5 — The audio engine is the real weapon.** Short-form viewers far
more easily forgive simple visuals than flat audio. Code-animation creators
are busy fiddling with shaders, outlines, cameras; yet beat-synced sound
design is the key to retention: a drone under the narration, silence before
the reveal, SFX for every action, procedural music following the story
structure. Real evidence in this pipeline: one video with passing visuals
but strange narration articulation was watched for an average of only
6 seconds. Note: the audio module names from Gemini (dsp/sfx_gen/
score_intrigue/mix) are not yet verified as production modules; what enters
the skill is the principle, not the module claim.

Batch 2 angle 5 draft script (opinion video ~60 s; Indonesian, verbatim):

Hook (0–3 s): "Visualmu boleh sederhana. Audiomu tidak boleh datar."

Body (Indonesian): "Penonton memaafkan gambar yang sederhana. Mereka tidak memaafkan
suara yang membosankan.

Aku punya buktinya. Satu videoku visualnya lolos, ceritanya oke, tapi
artikulasi narasinya aneh dan sulit dipahami. Rata-rata orang cuma
menonton 6 detik lalu pergi. Enam detik. Bukan karena gambarnya jelek,
karena telinganya tidak nyaman.

Sejak itu urutan prioritasku berubah. Narasi harus jelas dulu, baru visual
dipoles. Di bawah narasi ada drone pelan yang menjaga tegang. Sebelum
reveal ada hening, supaya kejutan terasa. Setiap aksi punya suara. Musik
mengikuti beat cerita, bukan tempelan lagu trending.

Kreator animasi sibuk mengejar shader dan outline. Padahal yang membuat
penonton bertahan sampai akhir sering bukan yang mereka lihat. Tapi yang
mereka dengar."

Closing (binary question, Indonesian): "Menurutmu yang bikin penonton bertahan:
gambarnya, atau suaranya?"

Caption (Indonesian): "Visual boleh sederhana, audio tidak boleh datar" / "." / hashtags
chosen from the dropdown (e.g. #Animasi #AI #AnimasiIndonesia).

## History

- v1.0 (2026-12-02): created from the 10-point revision of bridge-short v1.
  v1 broke rules 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 — all of them. v2 is a
  full remake following this skill.
- v3.0 (2026-12-02): Kacaurus-style remake, full render on the pc2 GPU
  (1800 frames, 247,5 s, 0,14 s/frame). QA passed (decode 0 errors, flash
  59.45 white, blackout 59.7 black, audio peak −0,3 dB). The active-word
  subtitle defect (swallowed spaces, S3 + S8) accepted as-is — fix its
  layout in the next video, do not repeat it.
- v3.1 (2026-12-04): render-cli became the standard way to render — one
  command `node render-cli.mjs render <video-folder>` replaces the manual
  render → encode → mix → mux → QA steps. Tested: mix rebuild 70,00 s, QA
  all passed (the byte-identical claim vs the Phase 2 mix withdrawn — the
  original comparison file was overwritten by the rebuild). Render/encode/
  mux now all run on the render PC; only the final `<slug>.mp4` file is
  downloaded to the VM.
- v3.2 (2026-12-04): render-cli complete for beginner agents — `init`
  (scaffold a first video, 4 styles), `narrate` (VoiceStudio/ElevenLabs +
  automatic timings), `preview` (1 frame/scene + montage), `queue`
  (sequential renders), `doctor`, `estimate`, `thumb`, `clean`,
  `upload-package`, `render --dry-run`. All errors in WHAT/WHY/FIX format.
- v3.3 (2026-12-04): viral horror video research entered the skill — 60 s
  beat sheet, wave pacing, mini-cliffhanger every 10–15 s, second hook
  ~16–21 s, heartbeat voice + silence before the reveal, one-prohibition
  format, specific-detail hook, payoff + new question, loop ending,
  signature drone + posting 19:00–20:30 WIB. + smooth motion rules
  (anti-stiffness): breath, blinks, articulated arms/legs, secondary
  motion, living background, camera drift — from the criticism "the earlier
  animation is still stiff" (Indonesian: "animasi sebelumnya masih kaku").
  Correction: the byte-identical mix claim withdrawn (original comparison
  file overwritten by the rebuild; content matches, QA passes).
- v3.4 (2026-12-04): motion-kit.js entered the skill — how to use it (load
  the script, walkState/idleState per frame, pass `mk` into the draw
  functions, living background + camera push-in), measured demo evidence
  Sendang S2 (motion 5,3×, frozen frames 36 → 0, render cost +7%), plus
  known limits (1 scene, 1 arm, knees covered by the sarong, blinks only on
  the neutral face, not yet tested on pc2).
- v3.5 (2026-12-04): mouth rule — upper lip thinner & shorter than the
  lower lip and touching it (a wide/floating upper line reads as a
  mustache; real defect on Ayu, fixed and verified from frames).
- v3.6 (2026-12-04): hair rule — bangs per strand with uneven tips
  + strand separator lines + loose strands (not one flat shape); the Ayu
  bangs fix verified from frames.
- v3.7 (2026-12-04): base character standard — RICH tier chosen for
  male and female; canonical library `characters.js`
  (drawFemale/drawMale, tier 2) + usage and known limits.
- v3.8 (2026-12-04): F5-TTS narration — new voice-clone engine replacing
  VoiceStudio (health/voices/generate/v1-audio-speech, sequential rule
  + large timeout + text normalization, parameter mapping vs VoiceStudio);
  rule 7 updated (F5-TTS becomes the first choice for clone narration).
- v3.9 (2026-12-04): correct F5-TTS generate reference examples (3 examples:
  v2 narration + CC BY 4.0 license non-commercial/non-impersonation, casual
  male mixed English from a noisy ref, formal speech from a clean ref);
  lesson: the output style follows the reference style.
- v3.10 (2026-12-04): F5-TTS text normalization prefers spelling — all
  numbers written as words (Indonesian examples: 1 = satu, 2 = dua,
  3 = tiga; English words spelled phonetically in Indonesian: one = wan,
  two = tu, three = tri).
- v3.11 (2026-12-04): F5-TTS parallelism rule corrected — a 2× T4 server
  (VRAM ~2 GB used) may batch/run parallel; the sequential rule is only for
  a single-T4 server (one lock).
- v3.12 (2026-12-04): centralized render folder — all render output files in
  `~/workspace/renders/<slug>/` (VM) / `C:\Renders\<slug>\` (pc2);
  13 old final files moved there.
- v3.13 (2026-12-04): parallel workers for integrated GPU 2 → 4 (pc2 default
  becomes 4 workers, ≈50% CPU); `--workers N` can still override (max 8);
  `queue` stays sequential between videos.
- v3.14 (2026-12-05): the Blender 3D Kacaurus-style path entered the skill —
  procedural character build without an armature, idle animation, toon
  shader recipe (×0,50 critical) + inverted-hull outline + rim, sunlight
  effects (fake sunbeams without volumetrics, glare, dust, warm grade),
  fast 720p render settings (1,415 s/frame) + benchmark/projection table,
  known defects, scripts `blender-kacaurus/build_scene.py` +
  `add_light.py`, and the Blender render-permission rule. Blender for
  special/single videos; Three.js stays for batches.
- v3.15 (2026-12-05): pipeline content ideas entered the skill — 5 content
  angles from Gemini (contrarian code-driven, personal story, data
  teardown, 1-day playbook, anti-slop) corrected to the current pipeline
  (F5-TTS, render-cli, real render/narration metrics); angle 1 chosen + a
  ~60 s opinion-video draft script with an anti-slop closing and a binary
  question.
- v3.16 (2026-12-05): angle 5 (anti-slop) draft script entered the skill —
  a ~60 s opinion video from real evidence (6 videos cancelled, 6 s
  retention); rule: automate render/QA/timing/subtitles, never automate
  story/pacing/taste choices.
- v3.17 (2026-12-05): batch 2 content ideas angles 4 and 5 entered the
  skill — the playbook for taking apart a viral video's style into your own
  code template (take structure/rhythm, not assets) + the audio engine as
  the retention decider (6 s retention evidence); each with a ~60 s draft
  script. Batch 2 angles 1–3 held back: no real benchmark/production data
  yet.
- v3.18 (2026-12-05): the skill was translated into English — all rules,
  recipes, checklists, and history are now in English, while parts that
  belong in Indonesian stay Indonesian verbatim (narration/dialogue/
  subtitle/caption examples, F5-TTS spelling examples, and the content
  draft scripts for an Indonesian audience). Added the language-first rule:
  when the skill is first loaded in a conversation, ask whether the user
  wants to chat in Indonesian or English, then follow that choice (no repeat
  asking if a language is already clearly in use).
- v3.19 (2026-12-05): HyperFrames and Remotion how-to section added from a
  real head-to-head test (same 15 s SFX-only script, 450 frames): scaffold/
  check/snapshot/render workflow and VM cache/TMPDIR gotchas for
  HyperFrames; local install, composition structure, and frame-math
  animation for Remotion; measured render times (52.4 vs 49.0 s warm),
  file sizes, and line counts; guidance on which to pick. Measured data
  unlocks batch-2 content angles 1 and 3.
- v3.20 (2026-12-06): token modes + exact opening answer. Ponytail
  (DietrichGebert/ponytail, MIT) and ultracave (JuliusBrussee/caveman,
  Apache-2.0) skill texts installed beside caveman. Three modes: Normal
  [0%], Hemat token [50%] = caveman + ponytail, Extra hemat token [75%] =
  ultracave + ponytail. On load the AI orients to the main MD files first
  (01-BACA-DULU.md + 02-PANDUAN-ANIMASI.md + this SKILL.md), asks the conversation language, then
  replies with the exact opening format: FITUR / STYLE (all 122 styles
  listed) / SAMPLE ANIMASI / SAMPLE VOICE (15 samples) / MODE RENDER / MODE.
- v3.21 (2026-12-06): opening answer redesigned as a menu — on load the AI
  shows only the compact main menu (Fitur / Style (122) / Sample Animasi /
  Sample Voice (15) / Mode Render / Mode Token); each pick opens its list
  from the menu data in the skill, "menu" returns, direct commands still
  work. Lists are never dumped all at once (saves chat space and tokens).
- v3.22 (2026-12-06): main menu item 6 renamed "Mode Token" → "Mode Hemat
  Token" per owner wording; menu otherwise unchanged.
- v3.23 (2026-12-06): language choice added to the main menu as item 7
  "Bahasa / Language" (1. Indonesia / 2. English) so the conversation
  language can be switched anytime, on top of the language-first question
  on load.
- v3.24 (2026-12-06): opening flow made explicit — language question first,
  menu only after the user answers; never show the menu before the
  language is chosen (unless a language is already clearly in use).
- v3.25 (2026-12-06): STYLE menu list shows style names only — source tags
  like [lemo-opuscar] removed from all 122 entries.
- v3.26 (2026-12-06): package MD files named by reading order —
  `01-BACA-DULU.md` entry point added (mandatory flow: language question →
  main menu → per-pick lists; free summaries forbidden),
  `PANDUAN-ANIMASI.md` → `02-PANDUAN-ANIMASI.md`, draft →
  `99-draft-batch2-angle3.md`. Main-MD rule updated to the 01 → 02 →
  SKILL.md order. SKILL.md files keep their name (skill loader requires
  it); their order is set by the map in 01.
- v3.27 (2026-12-06): main menu item 8 "Cara Buat Prompt" added — a fill-in
  template (tujuan, tema/cerita, style, karakter, suasana, durasi, narasi,
  akhir) plus a filled horror example, so users can describe goal and
  theme clearly. SAMPLE ANIMASI note: the 122 sample videos are not in
  the ZIP (~850 MB), sent separately per chosen style. Draft file removed
  from the package per owner.
- v3.28 (2026-12-06): all 122 style samples uploaded to the owner's Google
  Drive folder "Sample Animasi - 122 Style" (view-only anyone-with-link);
  link added to SAMPLE ANIMASI menu data and 01-BACA-DULU.md.
