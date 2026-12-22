# S15 detail: cast, faces and stages

Detail for `styles/S15-roblox-story-shorts.md`: full palettes, the block-body table, all 13 code-drawn expressions, and stage/prop sizes. The main file's fingerprint wins where they differ.

### Palettes, set colours and sky

| Property | Value |
|---|---|
| Skin tones | #f2c99b (default), #f7e0cc, #e0b48a, #c98d5e, #7a4a2e, #5a3622 |
| Shirts | red #d12b2b, blue #2b62d9 (default), green #2bb04a, yellow #f2c933, purple #6a3fc9, pink #ff7aa8, sky #1f9fd1, charcoal #3a3a3a, white #ffffff, orange #e05a1a |
| Trousers | navy #1d2a44, black #2a2a2a, denim #4d79b8, grey #3b3b44, brown #6b4a2b, ink #1d1f2a (default) |
| Hair | dark brown #3b2416 (default), black #111111, blond #f2c933, wine #7a1a2a, ginger #e05a1a, brown #5a3a20, grey #dddddd |
| Face ink | #111111 strokes on a transparent face texture; whites #ffffff; tears #7fc8ff; blush #ff8a8a (my own picks for the extras) |
| Set colours | classroom wall #ece4d2 with low wall #9cc3d6, tiles #e9e4d8 / #c9c1ae; bedroom wall #dfe7d2; kitchen wall #f1e6cf, tiles #f2efe8 / #d8d2c4; living room wall #e4dccb, wood floor #7a4a2a; hallway wall #e9e6df, tiles #f3f5f8 / #9fb8d8, lockers #3a6fd8 with every fourth #c83a3a; grass #5e9a3c; concrete #b9b9b4; brick #aa4a34 |
| Sky | day gradient #3d8ff0 top to #9ccaf7 at 70 % with 5 white cloud blobs; night #060b24 to #1b2b5c with 40 single-pixel stars; fog day #cfe6fb from 60 to 160 u |

### Cast

**The block body (units u, origin between the feet, +z = the side the face looks at).**

| Part | Size (w x h x d) | Pivot / position |
|---|---|---|
| Hips pivot | - | y 2.0 |
| Torso | 2 x 2 x 1, edge radius 0.1 | centre y 3.0 (hips + 1); front face carries the shirt print |
| Arms (2) | 1 x 2 x 1, edge radius 0.08 | shoulder pivots at x +-1.5, y 3.5; the block hangs from y 4.0 down to 2.0 |
| Legs (2) | 1 x 2 x 1, edge radius 0.08 | hip pivots at x +-0.5, y 2.0; the block hangs to the floor |
| Neck pivot | - | y 4.0 (top of the torso) |
| Head | 1.25 x 1.2 x 1.2, edge radius 0.3 | head group 0.62 above the neck, box centred 0.6 below that group (head spans about y 4.0 to 5.2) |
| Face decal | flat square 1.08 x 1.08 | on the head front, 0.606 in front of the head centre, 0.02 below it; drawn with a small polygon offset so it never flickers |
| Hair / hat | built on the head, adds about 0.1 to 0.3 u | total height about 5.3 |

- Two-colour limbs: sleeves are the shirt colour for the top 0.8 u (short), 1.75 u (long) or 0 (sleeveless), skin below. Trousers cover the whole leg, or the bottom 0.35 u is a shoe colour. Shirt prints on the torso front: plain (most), stripes, a hoodie pocket, a simple invented emblem or a short word; never a real logo.
- Hair styles to build from boxes and spheres on the head: messy, spiky, bun, long, curly, cap, quiff, pigtails, ponytail, buzz, afro, beanie, fedora, bald. Accessories at most one per person (glasses, crown, moustache, headphones).
- Kids: scale the whole avatar 0.75; small kids 0.6. Giants and tiny people: scale and move the camera to their size.
- A main character keeps one look for the whole short; extras get seeded random looks from the palettes above, at least 1.5 u apart and out of furniture.
- One avatar per character PER LOCATION: never let one avatar slide across a cut from one location to another; hide it outside its time window.

**Faces drawn in code (512x512 canvas, transparent background, ink #111111, round caps and joins).** Lines: brows 12 px, eye outlines 10 px, mouths 12 px. Reference grid: eye centres at (176, 210) and (336, 210); brow centres 70 px above the eye centres; mouth centre (256, 360). The texture maps onto the 1.08 u face square, so 100 px is about 0.21 u.

| Expression | Eyes | Brows | Mouth | Extras | Use it when |
|---|---|---|---|---|---|
| smile (default) | filled ovals 24 x 40 (half-axes) | none | arc, centre (256, 280), radius 100, from 0.2 pi to 0.8 pi | none | calm, default, narrator says something normal |
| happy | ovals 26 x 44 with a white 8 px highlight | none | open D: flat top line 200 px wide at y 330, half-ellipse 100 x 80 below, filled ink, pink tongue #ff6b7a | none | excited, good news, winning |
| goofy | ovals, the right one 30 % bigger | none | wide grin arc + tongue tab 40 x 50 hanging out | none | silly, proud of a dumb idea |
| smug | half-lid: oval cut flat at the top, pupils shifted 20 px sideways | one brow raised 20 px | small smirk: an S-curve 120 px rising to the right | none | scheming, lying, "I planned this" |
| neutral / deadpan | flat ovals 24 x 30 | flat 90 px lines | straight line 120 px at y 360 | none | unimpressed, awkward silence |
| sleepy | lower half-ovals (lids closed to 40 %) | none | short line 70 px | none | bored, tired, morning |
| surprised | white circles r 46 with ink pupils r 18 | raised arcs | O: ellipse 44 x 60 filled | none | something odd happens |
| shocked | huge white circles r 62, tiny pupils r 12 | none | tiny o: ellipse 18 x 24 | none | the big reveal, jaw-drop beat |
| scared / nervous | white circles r 50, pupils r 16 pushed to one side | worried (inner ends up 25 deg) | wavy line, 3 waves, 140 px | sweat drop #7fc8ff, 40 x 60, at (420, 150) | fear, being caught, waiting for trouble |
| sad | big ovals 34 x 48 with two white highlights | sad (inner ends up 30 deg) | frown arc, centre (256, 430), radius 80, 1.15 pi to 1.85 pi | a tear drop under one eye | lonely, rejected, pleading |
| sob | squeezed shut: > and < chevrons 60 px | sad | wide open trapezoid 180 x 90 with a white teeth band 16 px | two tear streams 24 px wide down to the chin | bawling, total loss |
| angry | ovals 24 x 34 | V: lines from (120, 140) to (220, 176) and mirrored | flat frown line or tight arc | none | annoyed, arguing |
| furious / yell | white circles r 44, pupils r 14 | thick V brows, 16 px | big open shout: ellipse 110 x 90, teeth bands top and bottom | anger marks: three short ticks at a corner | screaming parent, rage beat |

- Optional extra looks: love (hearts instead of eyes), evil (thin slanted eyes, wide grin with a tooth row), monster (black eyes, jagged mouth). Characters with moustaches or glasses get those as part of their face drawing, the same on every expression.
- Swap faces instantly on the stressed word; the hero gets a new face on almost every beat. No lip-sync: mouths are fixed per expression (the narrator does the talking).

### Stages

- One location per set, each in its own region of the scene at least 300 u apart on x (300, 600, 900...), so cameras in one never see another. Switch the light rig at every cut between locations (each location stores its own hemisphere, sun, ambient, background and fog).
- Room build: floor plane with a tile, carpet or wood canvas texture; three walls (back, left, right) and an optional ceiling at y 10 with ceiling panels; a contrasting low wall band (wainscot) 3 u high; a white skirting strip. Typical sizes: bedroom 18 x 18, kitchen 20 x 18, living room 22 x 18, classroom 26 x 26, hallway 12 wide x 90 deep.
- Outdoor build: a 200 x 200 grass plane, concrete path strips 6 to 14 u wide, round trees (trunk 0.5 to 0.7 radius x 5 tall, three spheres r 2.2 to 3 at y 6 to 7), the gradient sky, fog 60 to 160 u. A school front: a brick block 60 x 16 x 8 with window grids every 6 u, a glass door 8 x 7, an invented name sign.
- Prop sizes (u): door 3 x 7 in a 3.6 x 7.4 frame; desk top 3.2 x 2 at 2.4 high; chair seat 1.8 x 1.8 at 1.5; table 5 x 3.2 at 2.6; bed 4.4 x 8; bunk bed 10 tall; counter 8 x 3 x 2.2; fridge 3 x 7.5 x 2.6; locker 1.9 x 6.4 x 1.6; couch 8 wide; TV screen 5.7 x 3.2 emissive #22324f; whiteboard 12 x 4.5; window 6 x 5 with a bright sky inside; sign 4 x 1 with up to 84 px text.
- Density: 8 to 15 props per room, placed against walls so the middle stays clear for action and cameras. Bright, saturated, toy-clean; no grime, no realistic textures.
- Vehicles and animals are built from the same blocks (a car is a body box, a cabin box, four cylinder wheels r 0.6 to 0.9; a dog is 6 to 8 boxes).
- No text or signs in the top 22 % of the frame in any shot: that band belongs to the captions.
