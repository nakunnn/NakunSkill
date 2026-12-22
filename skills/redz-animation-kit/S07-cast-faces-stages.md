# S07 detail: cast, faces, stages

Exact body/face numbers and set dressing for S07. Main doc: `styles/S07-3d-cartoon-shorts-threejs.md`.

## Cast

**Body plan.** A sphere head sits directly on a bean torso (no neck: the head's bottom sinks into the shoulder dome), thin stick limbs, mitten hands, tiny rounded shoes. Law: head diameter 1 : torso 1.2 to 1.4 : leg 1.2 to 1.3 : limb thickness 0.05 to 0.07.

| Body | head r | torso h | hip r | waist r | chest r | arm r | leg | arm | height |
|---|---|---|---|---|---|---|---|---|---|
| regular | 0.245 | 0.60 | 0.168 | 0.158 | 0.148 | 0.0115 | 0.60 | 0.50 | 1.63 |
| slim | 0.236 | 0.64 | 0.138 | 0.128 | 0.128 | 0.0105 | 0.68 | 0.54 | 1.74 |
| round | 0.250 | 0.60 | 0.232 | 0.236 | 0.198 | 0.0130 | 0.50 | 0.48 | 1.54 |
| strong | 0.240 | 0.64 | 0.168 | 0.182 | 0.214 | 0.0145 | 0.62 | 0.56 | 1.69 |
| kid | 0.228 | 0.38 | 0.122 | 0.116 | 0.110 | 0.0098 | 0.34 | 0.34 | 1.13 |
| elder | 0.240 | 0.56 | 0.170 | 0.166 | 0.142 | 0.0110 | 0.54 | 0.48 | 1.53, stoop 0.12 |

Leg = floor to torso bottom; arm = shoulder to wrist; leg radius = arm radius x 1.08; height = leg + torso + 1.65 x head r + 0.03.

**Build (regular, metres).**
1. Torso: `LatheGeometry` bean from y 0.60 to 1.20 (56 segments): hip radius at about 20 % of its height, waist at 50 %, chest at 75 %, then a round shoulder dome. Pear when hip > chest, V when chest > hip. Clothes are painted flat on a canvas texture (collar, placket, pockets, tie); the trouser line sits at 30 % of the torso height.
2. Head: `SphereGeometry(0.245, 64, 48)` scaled (1, 0.97, 0.98), centre y = 0.60 + 0.60 + 0.68 x 0.245 + 0.03 = 1.40, top 1.63; its bottom (1.16) sinks 4 cm into the torso.
3. Shoulders at 84 % of the torso radius sideways, 75 to 80 % up the torso. Arms and legs: two-bone tubes (arm 0.25 + 0.25, leg 0.30 + 0.30), solved with simple 2-bone IK toward hand and foot targets; push any limb point inside the torso back to its surface.
4. Hands: palm radius rp = 0.025 x (head r / 0.245), a unit sphere scaled per grip: mitt (1, 1.18, 0.78) x rp, fist (0.96, 0.94, 0.9), open (1.16, 1.3, 0.58), point = fist + one finger capsule (r 0.34 rp, length 1.05 rp). Thumb capsule r 0.36 rp, length 0.5 rp. A held prop's grip point: 0.9 rp down the fingers, 0.55 rp in front of the palm.
5. Shoes: ellipsoid half-sizes 0.030 wide, 0.027 high, 0.056 long, centred 0.32 x length forward of the ankle, on a 0.012 m sole in the shoe colour darkened 40 %. Ankle height 0.045.
6. Hair: a shell at 1.03 R cut at a hairline (forehead 0.29 pi from the top, ears 0.5 pi, nape 0.58 pi), plus spheres for buns (0.3 R) or puffs (0.36 R). Hats are lathes at 1.0 to 1.1 R.
7. Materials: `MeshStandardMaterial`, skin roughness 0.78, clothes 0.82, hands 0.7, metalness 0.

**Identity and count.** Same body recipe for everyone; a character is told apart by top type and colour, a hair cap or hat and ONE accessory (round glasses, moustache, beard, scarf, backpack). 2 to 4 characters per short: the hero ("you", one strong colour, identical in every shot), 1 to 2 supporting roles named by job, optional extras with one calm face. Objects can be characters (a coin, a pill, a gate) with the same faces and stick limbs.

**The face system.** A face is a 512x512 transparent canvas texture holding only the features in ink #2a1d17, projected flat onto the front of the head along +z (1 texture px = head diameter / 512), so it turns with the head and wraps in three-quarter view; never a billboard. Layout (origin top left, head centre 256, 256): eye centres x 184 and 328, y 254; eye white ellipse rx 41, ry 45, fill #ffffff, 11 px ink ring; pupil r 28 with a white catch-light r 7 up-left; brows 70 px long, 10 px thick, round caps, at y 196; mouth centred at x 256, y 352. Pupils look: offset = look (-1 to 1) x (eye radius - pupil radius), 2 frames to get there, leading the head by 2 frames. Lids: a skin-coloured fill from the top of the white with an ink edge: 0 open, 0.45 sleepy, 0.5 half, 1 shut (the white vanishes, one closed curve with ends up is drawn just below the middle).

| Expression | Eyes (white rx x ry, centre y, pupil r) | Brows | Mouth |
|---|---|---|---|
| neutral | 41x45 at 254, pupil 28 | flat at 196 | soft line 60 px, 4 px upward curve |
| happy | 41x45, 28 | raised 6 px | open D 110 wide, 50 deep, fill #5a1e1e, tongue #e2727a |
| laugh | no whites: upturned arcs 46 px, 13 px line | raised 12 | open D 130x70, top teeth band 14 px white |
| smug | half-lid 41x21 at 278, flat lid line, 26 | one up 14 px | smirk 70 px rising to one side |
| bored (deadpan) | half-lid 43x29 at 300, 27 | flat, low at 214 | flat line 50 px |
| skeptical | one squinted 41x25, one 40x47, 26 | open eye's brow up 18 | flat line pushed to one side |
| shocked (rings) | 44x63 at 266, pupil 8 | high at 150, arched | O 40x55 |
| surprised | 44x63, pupil 20 | high at 160 | o 26x30 |
| angry | 41x34, 26 | 25 deg down to the nose, 12 px thick | trapezoid 100x40, tooth grid 5 x 2 |
| sad | 42x34 at 268, pupil 35 | 20 deg up to the nose | arc down 70 px |
| scared | 41x45, pupil 16 | inner ends up 15 deg | wobbly line 80 px, 3 waves |
| pain / effort | no whites: chevrons > < 40 px tall, 17 px line | up to the nose | gritted zigzag or tooth grid 100 px |
| asleep / dead | closed arcs / X eyes 50 px | relaxed / none | small o 18 px / wavy line |

Extras are separate small textures over the face: sweat drop #bfe3f2 30x42 px at the temple, blush ovals #ee7fa6 at 45 % alpha 60x26 under the eyes, 3 stress dashes that slide down 20 px when they end, tears, gloom lines at 50 % alpha.

**Face rules.** Swaps are instant: between different emotions show half-lid then shut (1 frame each), then the new face; shock faces (shocked, surprised, scared, terrified) skip that and pop at 85 % size for 1 frame. Each big swap tips the head about 6 deg of roll, alternating sides. Never lip-sync the narrator; only an on-screen character saying one short quoted line moves its mouth. A face carrying an expression is at least 8 % of the frame width (subtle ones 15 %). Faces without whites (laugh, pain, asleep, dead) cannot blink or look.

**Never:** breathing or idle sway; squash and stretch on heads or bodies (except a 2 to 3 frame +24 % torso stretch in a startle); morphing faces; real people; a copy of a known show's character; a deep-skin face carrying a beat in a dim room (light it well).

## Stages

- **Density:** 12+ distinct story props per interior; exteriors get a dressed midground and a far layer (skyline, tree line, sea). No bare floor or wall over a third of the frame. A sparse room only when one swinging bulb does all the work (strong vignette, bold patterned floor).
- **Three depth layers** from MS outward: a blurred foreground piece within about 1 m of the lens, the character plane, a soft background.
- **Practicals:** 2+ glowing sources per set (lamps, screens, windows, signs) with emissive materials so they bloom; about 6 real lights per shot, the rest glow only.
- **One ticking element** per set (a fan, a creeping counter, a lamp swinging 3 to 5 deg on a 2.7 s period, a scrolling screen, drifting dust or clouds) and **one joke sign** per short (original, deadpan, 4 words or fewer, where the camera lingers).
- **Room shell:** typical 7 m wide, 6 deep, 3 high; floor, side walls and ceiling run 6 m past the front so a pulled-back 9:16 camera never sees the void; skirting, patterned surfaces (wood grain, bordered carpet, terrazzo, tiles), never a grey default floor.
- **Sizes:** chair seat 0.45, sofa seat 0.49, table top 0.75, worktop 0.92, door 0.9 x 2.1, pictures at 1.55, wall clock at 2.0, mug 0.1, phone 0.17, tree about 5.
- **Shapes:** rounded and chunky (bevelled boxes, capsules, lathes), slightly exaggerated, nothing razor-thin; give objects their telltale features (a bag gets a tied top and crinkles, tape a roll and a torn edge).
- **Placement:** props rest on something; wall items 1 cm off the wall; rugs and posters lifted 1 cm (no flicker); dress the side THIS camera sees.
- **Facts are props:** counters, calendars, gauges, stacks of real objects, documents with a marker highlight. A screen-style view (map with a YOU marker, x-ray, thermal) is its own 1.5 to 3 s insert, followed by a reaction shot. At most one 2D label with a leader line per short.
