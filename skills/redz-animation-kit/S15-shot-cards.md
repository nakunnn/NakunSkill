# S15 detail: shot cards

Detail for `styles/S15-roblox-story-shorts.md`: copy-ready prompt cards P61-P64. Where a card repeats fingerprint values, the main file's fingerprint wins.

### Shot cards

#### P61 Lie-growing shoes short
- Makes: a complete 40 s vertical block-character story short with captions, booms and a payoff close-up
- Route: three.js
- Settings: 1080x1920, 30 fps, 40 s, full resolution, ACES tone mapping, vignette 0.28, captions at 22 % height

~~~text
Make a 40 second vertical block-character story short about [PREMISE: in this world, every time you tell a lie, your shoes grow one size].
Look: 1080x1920. Original blocky avatars built from six rounded boxes: torso 2x2x1, arms and legs 1x2x1, head 1.25x1.2x1.2 with rounded edges, about 5.3 units tall. Hero Milo: skin #f2c99b, yellow shirt #f2c933 with short sleeves, denim trousers #4d79b8, red shoes that visibly lengthen by 0.4 units per lie. Mum: skin #c98d5e, purple shirt #6a3fc9, bun hair. Faces are flat ink drawings (#111111 lines 12 px on a 512 px texture) made in code: smile, smug, shocked, scared with a sweat drop, sad, sob, angry. Bright simple sets: a kitchen (wall #f1e6cf, check tiles), a classroom (wall #ece4d2, desks), a school hallway with blue lockers #3a6fd8. Soft sun shadows, ACES tone mapping, a soft vignette. No platform logos or catalogue items; all names invented.
Scene / Shots: 30 to 40 shots, 0.3 to 2.0 s each (median about 1.15 s), cut on word starts, one literal picture per clause: the rule, three escalating lies (homework, a broken vase, a fake sick day) each with a punchline, a twist where Milo's shoes jam in the classroom door, and a final big close-up of his face as he finally tells the truth and the shoes shrink with a pop.
Motion: every shot moves: a slow automatic push-in of 12 to 30 % of the distance (every 5th shot pulls out), punchy 12 % pushes on shots under 1 s; poses blend in 0.22 s; faces swap on the stressed word; close-ups at head height 4.4 units from the face, FOV 50.
Words on screen: rounded heavy white captions 66 px with a 12 px dark outline and a soft shadow, centred at 22 % of the height, 3 to 6 words each; no other text in the top 22 %.
Sound: fast deadpan narrator, a deep boom at the end of each punchline (6 total), pops when shoes grow, a riser ending on the twist, whooshes on big moves.
Checks: show me one test frame at 2.0 s and a 12-frame sheet before rendering.
~~~

#### P62 Hallway jaw-drop reveal
- Makes: a 4 s reveal sequence in a school hallway: walk, turn, shocked close-up, boom
- Route: three.js
- Settings: 1080x1920, 30 fps, 4 s, full resolution, indoor light rig, auto push-ins, captions on

~~~text
Make a 4 second vertical block-character sequence for the line [LINE: "You open your locker. It's full of frogs."].
Look: 1080x1920. Original block avatar Juno: torso 2x2x1, limbs 1x2x1, rounded head 1.25x1.2x1.2, skin #e0b48a, green shirt #2bb04a with long sleeves, black trousers #2a2a2a, a ponytail in #5a3a20. Face drawn in code as ink #111111 on a transparent 512 px texture. School hallway 12 units wide: tiles #f3f5f8 / #9fb8d8, wall #e9e6df, rows of lockers 1.9 x 6.4 in blue #3a6fd8 with every fourth one red #c83a3a, ceiling panels glowing white, warm point lights #fff4e0 at y 9, fog to the far end. Frogs are small green block animals (#5e9a3c body 0.6 x 0.4 x 0.8, white eye cubes with ink pupils).
Scene / Shots: (1) 0.0-1.2 s medium shot from 9 units away, camera height 4: Juno walks to the locker (walk pose, 1.6 steps a second) and stops; face smile. (2) 1.2-2.0 s close-up over her shoulder on the locker door swinging open 100 deg in 0.25 s. (3) 2.0-2.8 s insert: eight frogs tumble out with a fast camera punch of 12 %. (4) 2.8-4.0 s close-up of Juno's face, camera 4.4 units in front at height 4.6, FOV 50: face swaps to "shocked" (huge white eyes radius 62 px, tiny pupils, tiny o mouth) exactly on "frogs", a 0.3 unit camera shake decaying over 0.45 s.
Motion: automatic push-in on every shot, poses blend over 0.22 s, door and frogs on gravity.
Words on screen: captions "You open your locker." then "It's full of FROGS." in white 66 px with a 12 px dark outline at 22 % height.
Sound: a locker creak, a short whoosh on the door, a deep boom at the end of "frogs" plus 0.05 s, three quiet pops for frogs landing.
Checks: show me frames at 1.6 s and 3.4 s and confirm nothing sits between the camera and the face.
~~~

#### P63 Kitchen argument two-shot
- Makes: a 5 s kitchen exchange with alternating angry and sob faces and a cut to a wide
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 5 s, full resolution, indoor light rig, vignette 0.28

~~~text
Make a 5 second vertical block-character scene for the line [LINE: "Dad finds the empty cookie jar. Your little brother starts crying before anyone says a word."].
Look: 1080x1920. Original six-part block avatars with rounded edges (torso 2x2x1, limbs 1x2x1, head 1.25x1.2x1.2). Dad: skin #f7e0cc, white shirt #ffffff, grey trousers #3b3b44, a drawn moustache that stays on every face. Little brother Ozzie: scaled 0.75, skin #7a4a2e, orange shirt #e05a1a, spiky hair #111111. Faces are flat ink drawings made in code on a 512 px transparent texture. Kitchen 20 x 18 units: wall #f1e6cf, check tiles #f2efe8 / #d8d2c4, a counter 8 long, a fridge 3 x 7.5, a table 5 x 3.2 with a glass cookie jar (empty) on top, warm ceiling light #fff1d8, sun shadows, ACES tone mapping.
Scene / Shots: (1) 0.0-1.3 s low-angle medium on Dad lifting the jar to eye level (arm up pose), face neutral then angry (V brows, frown) on "empty". (2) 1.3-2.0 s insert on the empty jar turning in his hand. (3) 2.0-3.6 s close-up of Ozzie, camera at his head height (3.5), 3.3 units in front: face swaps to sob (squeezed eyes, wide mouth with a teeth band, two tear streams #7fc8ff) on "crying", cry pose with a fast shudder. (4) 3.6-5.0 s wide from 18 units: both in the kitchen, Dad holding the jar, Ozzie crying, a slow pull-out of 15 %.
Motion: automatic push-ins on shots 1 to 3, punch on the insert, faces swap on the stressed word, poses blend in 0.22 s.
Words on screen: white rounded captions 66 px with a 12 px dark outline at 22 % height, 3 to 5 words each, nothing else in the top band.
Sound: a glass clink, a "huh"-style confused sting on the empty jar, a sad wobbly sting and a deep boom at the end of "word".
Checks: show me frames at 0.9 s, 2.8 s and 4.5 s before rendering.
~~~

#### P64 Park poof payoff
- Makes: a 4 s outdoor payoff: a jump, a teleport puff and a big final face
- Route: three.js
- Settings: 1080x1920, 30 fps, 4 s, full resolution, day light rig with sky gradient and fog

~~~text
Make a 4 second vertical block-character payoff shot for the line [LINE: "So you jump one last time and land on the moon. Worth it."].
Look: 1080x1920. Original six-part block avatar Kip (torso 2x2x1, limbs 1x2x1, rounded head 1.25x1.2x1.2): skin #f2c99b, pink shirt #ff7aa8, navy trousers #1d2a44, a beanie in #7a1a2a. Faces are flat ink drawings made in code. Park: grass plane #5e9a3c, a concrete path #b9b9b4, round block trees (trunk 5 tall, sphere crowns radius 2.2 to 3), sky gradient #3d8ff0 to #9ccaf7, fog #cfe6fb from 60 to 160 units, sun #fff6e8 at 2.4 with soft shadows. Moon set 300 units away on x: a grey #c9c9c9 cratered block ground, black sky with stars, a blue-and-green planet sphere on the horizon, the night light rig (hemisphere #5a6fb0 at 0.55).
Scene / Shots: (1) 0.0-1.4 s low-angle wide from height 1.5: Kip crouches then jumps (arms straight up) and rises 6 units over 0.5 s. (2) 1.4-1.9 s white puff of 8 overlapping spheres where he was, a 0.25 s white flash. (3) 1.9-2.6 s wide on the moon: Kip lands in the jump pose, a dust puff, a 0.3 unit shake. (4) 2.6-4.0 s the payoff: a big close-up, camera 4.4 units in front at head height, the face filling the frame, swapping to "happy" (open D mouth, eye highlights) on "Worth", slow push-in of 20 %.
Motion: auto push-ins, poses blend in 0.22 s, the light rig switches at the cut to the moon.
Words on screen: captions white 66 px with a 12 px dark outline at 22 % height: "So you jump one last time", "and land on the moon.", "Worth it."
Sound: a power whoosh on the jump, a pop on the puff, a heavy landing thud, a deep boom at the end of "it".
Checks: show me frames at 1.0 s and 3.5 s; the final face must fill at least 45 % of the frame width.
~~~
