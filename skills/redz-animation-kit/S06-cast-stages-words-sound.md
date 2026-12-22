# S06 cast, stages, words and sound (detail)

Full cast (including primitives fallback), stages, on-screen words and sound specifications for `styles/S06-low-poly-shorts.md`. The main file keeps the condensed rules; open this for exact dimensions, set lists, callout geometry and SFX lists.

### Cast

- Source: a CC0 low-poly character pack (realistic low-poly bodies, not toy-rounded) plus a CC0 universal animation library whose clips share that pack's skeleton (Quaternius publishes both). Load as GLB. One video = one pack style; never mix rounded toy people with realistic ones.
- Height 1.6 to 1.9 m, at real scale. Seats 0.45 m high, desks 0.75 to 0.78 m, standing work surface 1.0 m (standing typing hands sit at 1.03 m).
- One recurring protagonist with costume and expression changes, plus roles (dealer, doctor, boss, clerk, police, stranger). Keep the same body, hair and outfit colours for a role across the whole video.
- Faces: a drawn face, not modelled eyes. Paint a 3 x 3 sheet of original expressions on a canvas (neutral, shocked, grin, grimace, crying, smug, scared, thinking, laughing; eyes and mouth as separate layers) and show one cell on a small plane or decal on the front of the head. Change the cell on the word that carries the feeling, never on a timer.
- Outfits must read as cloth: no skin-coloured tops. Dark suits `#1d2230`, dealer vest `#ab3a27`, scrubs `#4fa3a5`, lab coat `#e6e6df` (not pure white), police `#1f3466`.
- Primitives fallback (no pack available): 1.75 m person = feet boxes 0.10 x 0.08 x 0.26, legs 0.86 m (two boxes 0.15 x 0.43, knee break), hips 0.34 x 0.20, torso 0.38 x 0.55 x 0.22, arms 0.09 x 0.62 in two segments, head box 0.22 x 0.26 x 0.24 with the face plane, hair a slightly larger box cap. Pivot each limb at its joint and drive it with your own keyed angles; walks then need foot-plant logic (Motion law in the main file).
- Never: T-poses on screen, sliding feet, photos of real faces, a real person's likeness, platform logos, three people side by side across a 9:16 frame (stack them along the camera axis instead).

### Stages

- Sets: casino (rows of upright slot cabinets, green felt tables, chips), office (desks, monitors, water cooler), street (sidewalk, road tiles, storefronts, parked cars), hospital (beds, curtains, drip stand, monitors), lab (benches, screens, glassware), plus bedroom, living room, kitchen, diner, classroom, courtroom, park, farm, desert, stadium. Build them from a CC0 furniture / city pack (Kenney, Quaternius) and CC0 textures (Poly Haven, ambientCG: felt, carpet, wood floor, concrete, asphalt, tiles, marble, brick, grass).
- Rooms are closed boxes: four walls and a ceiling, 3.0 m high, typically 8 x 8 m; the camera always stays inside. Exteriors need a ground at least 20 m in radius plus haze, so no world edge shows.
- Three depths in every frame: a foreground prop or shoulder, the subject, background dressing or extras. No empty floor in the bottom third: the caption lives there, but the picture must not die there.
- Furniture faces its use: chairs face their table with the same yaw as the sitter; signs sit 1 cm in front of their wall; rugs are scaled in width with a fixed 1 to 2 cm height (a uniform scale turns a rug into an 18 cm slab).
- Symbolic "void" sets for abstract beats: flat teal `#34808d`, glowing grid floor, black with white grid, wavy purple `#4e0170` or red `#440201` backdrop, star field. ONE object plus one label or number in the void, lit by hemisphere 1.4 + white key 1.8.
- Library prop sizes are approximate (+-30%): set an explicit height for anything next to a person. Stack things vertically in 9:16 (a coin stack, not a row of coins: wide objects frame small).
- Moody: no white surfaces under a lamp; tint paper, sheets and table tops to cream or grey, glow only lamps, screens and neon.

### Words on screen

| | Bright | Moody |
|---|---|---|
| Caption font | Inter 700, 46 px | Inter 800, 50 px |
| Colour / outline | `#f0f000` fill, black stroke 5.5 px | `#ffffff` fill, black stroke 7 px, shadow `rgba(0,0,0,0.55)` offset 2, 3 px |
| Position | centre at 67.5% of height (9:16); 82% in 16:9 | centre at 75% of height; 82% in 16:9 |
| Case | all lowercase, trailing comma removed | as spoken (sentence case) |
| Chunk | 2 to 4 words, max 26 characters | 2 to 5 words, max 24 characters |
| Width | one line, shrink to fit 90% of width (70% in 16:9) | same |

- Chunk breaks at a pause over 0.28 s, at punctuation once 2 words are in, or at the limit. Join a lone one-word chunk to the one before. Hard swaps, no animation; a chunk stays until the next starts or 1.2 s after its last word.
- In-picture numbers (one at a time, anchored to their object and following it, never on a face or hair, never in the caption band):
  - "num": Inter 800, 110 px, black stroke 16% of size, drop shadow offset 6% / 8% at 85% black, vertical gradient to 18% darker; green gains, red losses, yellow facts; optional sub line at 45% size.
  - "banner" (the 8-bit number): pixel font 70 px tall (10 px per font pixel), white text, red `#e8231d` bar with 3 font-pixel padding and a darker bar (35% darker) offset one font pixel down-right.
  - "pixel" label: 56 px pixel font, green, dark-green outline `#04210a`.
  - Pop in over 0.25 s with a back-overshoot (scale about 1.15 peak), float 4 px up and down at 1.6 rad/s, fade out 0.15 s. Hold every text at least 1.5 s after it settles.
- Game-UI panels: 640 x 340 px, blue `#2186e8` bevelled frame with a 6 px dark inner line, title 92 px, sub 34 px. LIVE scoreboard: red `#e8231d` tag 120 px wide, Inter 800 at 36 to 40 px.
- Minimum text height on the 1080-wide master: 26 px. Keep the bottom 20% of the picture free of important action.

### Sound

- Voice: deadpan third person (Bright: weird facts, dumb crimes, body horror) or second person ("You run a casino...", Moody, ends on a rhetorical question). 3.3 to 3.4 words a second (about 200 wpm), speech from 0.1 s, almost no pauses.
- SFX only on picture events, never on every cut: whoosh on wipes and pull-outs, pop on callouts, coin / cash on gains, thud when someone lands, glass, door, phone ring before a call, typing under keyboards (cut to length with a fade), chips on bets, gasp on a shock, heartbeat under tension. Prefer whole CC0 recorded packs (Kenney audio) over single downloads; synthesized pop / click / tick / whoosh / thud are fine.
- Music: none by default (music is the user's choice). If asked, one quiet bed about 27 dB under the voice. Ambience only when the scene needs it (rain, crowd, city at -40 to -34 dB, room tone at most -45 dB).
- Master: -14 LUFS integrated, true peak -2 dBTP, voice always on top. (Method: K5.)
