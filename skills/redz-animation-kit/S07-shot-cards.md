# S07 detail: shot cards P28-P32

Copy-ready prompt cards. Where a card repeats a fingerprint value, the main doc wins. Main doc: `styles/S07-3d-cartoon-shorts-threejs.md`.


## P28 Whole cartoon explainer short
- Makes: a complete 40 s vertical 3D cartoon explainer with a big-headed hero, dense sets, captions and sound effects
- Route: three.js
- Settings: 1080x1920, 30 fps, 40 s, full-size render, Cinema look (DOF aperture 0.12, bloom 0.32, vignette 0.28, grain 0.006)

~~~text
Make a 40 second vertical 3D cartoon explainer short about [TOPIC: why bread goes stale faster in the fridge], told to "you".
Look: 1080x1920, 30 fps. Big-headed cartoon characters built from primitives: head sphere radius 0.245 m sitting on a bean torso 0.6 m tall, no neck, stick limbs 0.023 m thick, mitten hands, tiny rounded shoes, 1.63 m tall. Faces are ink drawings (#2a1d17) painted on the head that swap instantly, never morph, never lip-sync. Warm ink outlines 4 to 14 px, saturated colours, the hero in a teal #2f9c95 hoodie against warm sets. Cinema look: background melting into bokeh in close-ups, bloom 0.32 on lamps, vignette 0.28, faint grain.
Scene / Shots: write a 140 to 155 word script at about 215 words a minute: a hook in the first sentence, one analogy built as a real place, 3 to 5 numbers each in its own clause, an ending that loops into the first shot. One sentence = one shot (10 to 13 shots), a beat every 1.1 to 1.5 s. Every interior: 12+ story props, three depth layers, 2 glowing practicals, one always-moving thing; one original deadpan joke sign of 4 words or fewer.
Motion: gestures land 4 frames before the stressed word, faces fully on 2 frames before it, holds dead still with no breathing. The camera never stops: creep 6 % a second, 10 % reaction pushes, accelerating into every 6-frame dissolve. Every spoken number changes an object on its word.
Words on screen: 1 to 2 white words, heavy sans 72 px, black stroke 14 px, centred at 70.5 % of the height; no face between 66 and 76 %.
Sound: 12 to 20 effects a minute on visible events (3 to 5 in the first 6 s), no music, mix about -14 LUFS.
Checks: show me the storyboard table and one test frame at 2.0 s before rendering, then a 12-frame contact sheet.
~~~

## P29 Counter-top two-character dialogue
- Makes: a 7 s two-shot where a shop owner answers the hero across a counter with one quoted line
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 7 s, full-size render, Cinema look, 22 deg tele FOV over a blurred foreground

~~~text
Make a 7 second vertical 3D cartoon dialogue shot: the hero shows a broken umbrella to a repair-shop owner, who answers with one short quoted line.
Look: 1080x1920, 30 fps. Two big-headed cartoon characters (head radius 0.245 m, bean torso, no neck, stick limbs, mitten hands). Hero: teal #2f9c95 tee, navy #2b3a52 trousers. Owner: round body (hips 0.232 m, short 0.5 m legs), mustard #f6c945 apron over a cream #f6ecd9 shirt, round glasses. Faces are ink drawings on the heads (white eye ovals 41x45 px with 28 px pupils on a 512 px face). Interior light: warm key #ffd9a8 from the window, cool fill #9fb4e8, warm rim #ffe6c0. Cinema look: depth of field, bloom on the desk lamp, vignette 0.28.
Scene / Shots: an original shop, "Drip and Mend": a 0.92 m counter with the open umbrella on it, a tool wall, a glowing desk lamp, jars of springs, 12+ props. The two stand within 1.2 m, staggered in depth (owner nearer the lens), both three-quarters to the camera. 22 deg FOV from behind a blurred stack of umbrella handles; both pairs of eyes at 30 to 40 % of the height.
Motion: the hero points at the umbrella, the gesture landing 4 frames before "this"; at 2.4 s the owner swaps to skeptical; at 3.2 s he says "Wind wins, every time." (only his mouth moves, 3 mouth shapes); at 5.0 s the hero swaps to a deadpan held 30 frames, then a nod. Rack focus to the owner over 5 frames on his line; slow creep.
Words on screen: 1 to 2 white words, 72 px heavy sans, black stroke, centred at 70.5 %; both faces above 66 %.
Sound: a click as the umbrella opens, a small ding on the bell.
Checks: show me a test frame at 3.3 s and 6 consecutive frames around the point before rendering.
~~~

## P30 Reaction close-up gag
- Makes: a 4 s close-up where the hero's deadpan snaps to ring eyes on the punchline with a gag punch-in
- Route: three.js
- Settings: 1080x1920, 30 fps, 4 s, full-size render, Cinema look, 34 deg FOV, DOF aperture 0.12

~~~text
Make a 4 second vertical 3D cartoon reaction close-up: the hero reads a parking ticket and the amount makes the face snap.
Look: 1080x1920, 30 fps. Big-headed hero (head sphere radius 0.245 m, no neck, light skin #f1d3b3, brown hair cap #5b3a24, orange #f08a2a raincoat). The face is an ink drawing on the head that swaps instantly: first a bored deadpan (half-lid eyes 43x29 px, flat low brows, flat 50 px mouth, on a 512 px face), then shocked rings (eye whites 44x63, pupils shrunk to 8 px, brows high, O mouth). Night street: moonlight key #a8c4ff, blue fill #3c4f9a, cyan rim #9fd8ff, a magenta shop sign glowing behind, wet ground reflecting it. Cinema look: background bokeh about 15 px, bloom 0.32 on the sign, vignette 0.28.
Scene / Shots: MCU (head 40 % of the frame width, head centre 36 % from the top), the ticket held up in both mitten hands at the bottom of the frame, its big printed amount original: "TOWN OF BRELL 380".
Motion: 0 to 1.6 s the deadpan holds dead still, one blink at 0.9 s (3 frames). From 1.6 s a gag punch-in MCU to CU (+15 %, 12 frames, ease in-out) that ENDS exactly on the swap at 2.0 s; the shocked face pops in at 85 % size for 1 frame, the head tips 6 deg; a sweat drop appears 10 frames later and holds 35. A 10 % reaction push starts 5 frames after the swap; the creep runs to the end. Eyes stay above 66 % of the height on the last frame.
Words on screen: 1 to 2 white words, 72 px, black stroke 14 px, centred at 70.5 %.
Sound: a pop on the swap frame, quiet rain underneath.
Checks: show me frames at 1.9, 2.0 and 2.1 s and the last frame before rendering.
~~~

## P31 Number lands on word
- Makes: a 6 s shot where a wall counter rolls and lands exactly on a spoken number while the hero reacts
- Route: three.js
- Settings: 1920x1080, 30 fps, 6 s, full-size render, Clean look (DOF amount 0.45, bloom 0.20, vignette 0.12, no grain)

~~~text
Make a 6 second landscape 3D cartoon shot where a number becomes an object, on the line "a dripping tap wastes fifteen litres a day".
Look: 1920x1080, 30 fps, Clean look: bright and flat, light depth of field, bloom 0.20 only on screens and lamps, vignette 0.12, no grain. Big-headed hero (head radius 0.245 m on a bean torso, stick limbs, mitten hands) in a green #5fae4a cardigan. Morning kitchen: key #ffd9a8 from a window on the left, fill #9fb4e8, rim #ffe6c0, soft shadows, wood #a46a3c cabinets, cream #f6ecd9 tiles, ink outlines #2a1d17.
Scene / Shots: MS of the hero by the sink with a dripping tap; on the tiled wall a chunky original LED meter labelled "DRIP-O-METER" with red seven-segment digits. 12+ props (kettle, dish rack, mugs, spice jars, calendar, radio, fridge with notes). A blurred plant in the near foreground. Joke note on the fridge: "PLEASE STOP. LOVE, SINK".
Motion: the counter rolls from 0, starting 0.7 s before "fifteen", in accelerating per-frame steps with two 1-frame holds, and lands on 15 exactly at the start of "fifteen", flashing 8 frames. The hero's pupils go to it first, the head 2 frames later; surprised rings 2 frames before "fifteen", then annoyed with crossed arms on "day" (gesture landing 4 frames early). A 10 % push toward the meter starts within 3 frames of "fifteen", then a creep, then an accelerating exit into a dissolve.
Words on screen: 1 to 2 white words, 86 px heavy sans, black stroke, centred at 80 % of the height.
Sound: a tick under the roll, a ding on the landing, one soft drip per second.
Checks: show me the frame on "fifteen" and the one 2 frames before it, before rendering.
~~~

## P32 Dive into the machine
- Makes: a 9 s travelling shot that pushes into a vending machine, flies through its opening panel and settles on the part that decides
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 9 s, full-size render, Cinema look, 40 deg then 60 deg FOV, 9-frame zoom transition

~~~text
Make a 9 second vertical 3D cartoon travelling shot for the line "Your coin drops in, rolls past a little gate, and the gate decides."
Look: 1080x1920, 30 fps. Big-headed hero (head radius 0.245 m, bean torso, stick limbs, mitten hands) in a purple #7a4fc4 jacket. An original chunky vending machine "SNAKKO", 1.85 m, glowing front, rounded edges, ink outlines #2a1d17. Night hallway: cool fill #3c4f9a, the machine as the warm key. Cinema look: depth of field, bloom 0.32 on the glow, vignette 0.28, faint grain.
Scene / Shots: 0 to 2.5 s, MS of the hero glaring at the machine (angry face: brows 25 deg down, tooth-grid mouth), coin in the right hand; it goes in on "drops". 2.5 to 3.3 s, the camera dives at the slot with an accelerating push (ease in-cubic) while the front panel swings open toward the lens in 4 frames; a 9-frame zoom-through at full speed. 3.3 to 9 s, inside, built as a tiny lit factory at 60 deg FOV: a brass ramp, turning gears, a gate with a small ink face, a sign "TOO LIGHT? BYE". The coin, with a worried face, rolls and spins down the ramp; the camera rides alongside and decelerates; the gate swaps to smug 2 frames before "decides" and its arm flips.
Motion: holds dead still, no camera stops.
Words on screen: 1 to 2 white words, 72 px heavy sans, black stroke 14 px, centred at 70.5 %; the gate's face above 66 % of the height.
Sound: a click as the coin goes in, a whoosh on the dive, a thud when the gate flips.
Checks: show me 6 consecutive frames around the panel opening and one frame at 7.0 s before rendering.
~~~
