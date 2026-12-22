# S09 stick stories — shot cards

Detail for `styles/S09-stick-stories.md`; the fingerprint in that file wins where a card repeats it. Copy-ready prompt cards P37-P40 with placeholders and checks. Open when starting from a card.

### Shot cards

#### P37 What-if face memory film
- Makes: a complete 90 s letterboxed "What if you..." story with stick silhouettes, a running counter, a map and an end card
- Route: three.js
- Settings: 1920x1080, 30 fps (poses on a 24 fps clock), 90 s, picture 2.0:1, Story look, grain 0.035, vignette 0.36

~~~text
Make a 90 second "What if you..." stick story about [PREMISE: you remember every face you have ever seen, 41,000 of them].
Look: 1920x1080 with black letterbox bars of 60 px (picture 2.0:1). Black silhouette stick people (#0b080e, round head, capsule limbs 0.25 head-diameters thick, adults 5.35 heads tall), cream face shapes (#fdefdb), one signature colour each (hero in a #2c64c9 hoodie, sister Nell in a #dd4336 jacket with a #26c8be hair clip). Every person has a crisp rim light copy offset 0.06 head-diameters toward the light, colour from the place (warm #f8ba74 indoors, #8dc6f2 at night). Flat-vector rooms at real depths: back wall at z -3.5 m, furniture, people at z 0, blurred foreground strips at z +1 to +3. Story look: bloom 0.18, vignette 0.36, mono grain 0.035, background blur about 11 px behind close-ups, 1 px in wides. No outlines on bodies, no flares, no shake.
Scene / Shots: follow the 12-beat "What if" sheet squeezed into 90 s: hook fragments by 8 s, the title "WHAT IF YOU REMEMBERED / EVERY FACE?" by 14 s, a running counter bottom-right "FACES: 41,000" that ticks on its words, a "Plus," montage, a "The catch?" section with a - icon, the sister's problem, a full-frame world map (gold #d7a14d lines on #0f1220) with a route drawing on in 9 frames, the payoff, an 8 s end card asking the viewer a question. About 25 pictures a minute, median shot 1.9 s, one picture per clause, every spoken number shown in digits.
Motion: pose to pose, gestures 2 to 6 frames then dead holds, landing 3 frames before the stressed word; faces swap on the word; turns in one frame; close-ups never move; wides get a 3 % nudge over 40 frames.
Words on screen: Open Sans ExtraBold caps pills (100 px tall, gold border #d2a052), corner time labels, no burned captions.
Sound: calm low narrator, 15 to 25 effects a minute on visible events (blips on pills, whooshes on place cuts, a riser into a boom on the title), soft music about 19 dB under the voice, one silence at the low point.
Checks: show me one test frame at 2.0 s and a 12-frame sheet before the full render.
~~~

#### P38 Breakfast inserts with counter
- Makes: a 6 s run of three hand inserts and one reaction close-up, with a counter landing on a spoken number
- Route: three.js
- Settings: 1920x1080, 30 fps, 6 s, picture 2.0:1, Story look, kitchen in day mood, counter bottom-right

~~~text
Make a 6 second stick-story sequence in a kitchen for the line [LINE: "Your toast lands butter side up. Every time. Ninety-one days in a row."].
Look: 1920x1080, black letterbox bars 60 px. Flat-vector kitchen in day mood: green cabinets #6f8f7a, cream wall #e9dcc4, a window with a cool sky, a pendant lamp glow (additive, warm #f8ba74). Hand inserts use a black five-finger glove hand (#120d12 with #2e2432 inner lines and a #e1b78d rim) in a #2c64c9 hoodie sleeve, filling 55 to 60 % of the picture, the room behind blurred about 11 px. Grain 0.035, vignette 0.36.
Scene / Shots: (1) 0.0-1.6 s top-down insert on a wooden table: a slice of toast drops into frame and lands butter up, a tiny bounce of 3 frames. (2) 1.6-3.0 s insert: the glove hand picks the toast up, reach 5 frames ease-out, contact on the word "Every". (3) 3.0-4.6 s insert: a wall calendar page with 91 small squares, a red marker ring #c02a2a drawing on around the last one in 10 frames. (4) 4.6-6.0 s centred close-up of the hero (head 0.37 of the picture height, drawn 1.3x), face swapping from neutral to a deadpan half-lid stare on "row".
Motion: hard cuts 2 frames before each phrase, inserts and close-ups completely still camera, the toast drop on constant acceleration.
Words on screen: a counter bottom-right "BUTTER UP: 91" in cream #f9eadd caps 26 px with a soft dark halo, counting from 0 so it LANDS on the word "Ninety-one" (start it 20 frames earlier, ease-out); a small gold-bordered pill "100%" pops (3 frames, scale 1.08 to 1) on "Every time".
Sound: a soft thud on the landing, a tick on the counter's last step, a blip on the pill, room tone under it.
Checks: show me frames at 0.8 s, 3.9 s and 5.5 s before rendering.
~~~

#### P39 Route across the map
- Makes: an 8 s full-frame world-map graphic with pins, a drawn route, a distance pill and a cut to the hero's face
- Route: three.js
- Settings: 1920x1080, 30 fps, 8 s, picture 2.0:1, Clean look on the map, Story look on the close-up

~~~text
Make an 8 second stick-story map sequence for the line [LINE: "Your aunt Tova is stuck in a port town eleven hundred kilometres away, and the last ferry leaves in forty minutes."].
Look: 1920x1080 with 60 px letterbox bars. Full-frame map board: a public-domain world coastline outline drawn as thin gold lines (#d7a14d, 2 px) on a near-black navy board (#0f1220), a faint dot grid, a soft vignette 0.18, no grain on the board. Text in Open Sans ExtraBold caps, cream #fbefdd.
Scene / Shots: (1) 0.0-5.8 s the map. On "aunt Tova" a pin pops at the hero's home city (3-frame pop); on "port town" a second pin pops and a label "HARWICK BAY" draws its leader line in 12 frames; the route draws between them in 9 frames with a gentle bend; the camera tours: hold 0.8 s wide, then push x2.6 into the route over 8 frames and hold. On "eleven hundred" a pill "1,100 KM" pops (gold border #d2a052, 100 px tall); on "forty minutes" a countdown ring top-right appears (#5aa9ff arc, stroke 0.13 of its radius, number "40" in the middle). (2) 5.8-8.0 s centred close-up of the hero (black silhouette, cream face, #2c64c9 hoodie, warm rim #f8ba74), a dusk kitchen blurred behind, face changes from neutral to worried on "leaves".
Motion: map elements land 0 to 3 frames before their words; ring pulses once on appearing; hard cut to the face; the close-up camera does not move.
Words on screen: only the pill, the label and the ring; nothing over the face; all names invented.
Sound: a blip on each pin and the pill, a soft whoosh under the push-in, a low tick from the ring, music at about -34 dB.
Checks: show me frames at 1.0 s, 4.5 s and 7.0 s before rendering.
~~~

#### P40 Night street walk vertical
- Makes: a 7 s vertical walk with a trucking camera, layered parallax and a corner label
- Route: three.js
- Settings: 1080x1920, 30 fps, 7 s, no letterbox, Clean look (DOF 0.5, no grain, vignette 0.18)

~~~text
Make a 7 second vertical stick-story shot for the line [LINE: "At 2:13 a.m. you walk home past the bakery that never closes."].
Look: 1080x1920, no letterbox bars, Clean look: vignette 0.18, no grain, bloom 0.10, half-strength depth blur. Night mood: everything multiplied to about 0.35 brightness except lit things. Layers at real depths: navy sky card #141a33 at z -35 with a moon and a few stars, a far skyline of dark blocks with lit window dots at z -20, a row of shop facades at z -3.5 (one lit bakery window "OVEN & ROSE" glowing warm #fad586, a dark book shop, a dark laundry), a street lamp with a soft cone at z -1, the hero walking at z 0, a blurred bollard and hedge passing at z +2.
Cast: the hero as a black stick silhouette (#0b080e) in a #2c64c9 hoodie with hands in the pocket, cream face, night rim light #8dc6f2 offset 0.06 head-diameters up-right.
Scene / Shots: one shot. A side-on walk left to right, normal style: 8.7 frames a step, stride 0.27 of the height, arms still in the pocket, feet planted with zero slide, body lowest at contact. The camera trucks locked on the hero at a medium-long framing (body about 55 % of the frame height, centred in the middle column), so the back wall slides at 1.0x, the lamp at 1.2x and the foreground at 1.4x.
Motion: the face is neutral, then on "never closes" the head turns to the window in one frame and the face swaps to a small smile.
Words on screen: a top-left time label "2:13 A.M." in cream Open Sans ExtraBold caps 43 px, fading in over 4 frames on "2:13"; keep it inside the safe top 15 %.
Sound: soft footsteps every second step, a distant hum from the bakery, room tone, no music.
Checks: show me frames at 2.0 s and 5.5 s, plus four consecutive frames around a footstep to check the feet do not slide.
~~~
