# S08 detail: shot cards

Copy-ready prompt cards P33-P36 with placeholders and checks. Main doc: `styles/S08-3d-cartoon-shorts-blender.md`. Where a card repeats fingerprint values, the fingerprint wins.

#### P33 Whole cartoon short
- Makes: a complete 40 to 45 s vertical 3D cartoon short with narration, lip-synced quotes and captions
- Route: Blender MCP (three.js fallback: S07)
- Settings: 1080x1920, 30 fps, ~42 s, EEVEE 48 samples, Standard view, DOF on, motion blur 0.3

~~~text
Make a 42-second vertical 3D cartoon short in Blender about [TOPIC: why a small-town lighthouse keeper kept a second, secret lamp]. Write a narration of about 110 words with two short quoted lines, voice it, time every word.
Look: original big-headed toon characters from primitives: white ball heads 0.48 m wide (#f4f3ef) with drawn soft grey faces that change on the words, coloured bean torsos, black noodle limbs #14100c, ball hands, coloured shoes on dark soles, near-black ink outlines about 7 px. EEVEE, Standard colour management, soft cel shading (diffuse lifted with gamma 0.62, AO 0.35 m), soft area shadows, depth of field on the speaking head (f/2.2 to 2.4 close, f/5 to 7 wide), motion blur shutter 0.3. Grade: bloom 0.5, saturation 1.2, light grain.
Scene / Shots: two sets: a cluttered lamp room by day (warm sun panes on the floor, key 900 W #fff0dc) and the same room at night (bright blue-violet, moon #7ea6ff, one warm lantern #ffa24a). Shelves full, painted walls with wear, one foreground object per shot. Three characters, one strong shirt colour each (#1e6a6a, #8c2f2a, #c08a1e). About 20 framings: wides 18 to 24 mm, MCUs 30 to 35 mm, one top-down insert.
Motion: the camera flies between framings in 16 to 20 frames with an in-out ease, lands 0 to 3 frames before its word, creeps 0.19 % per frame in holds, pushes into the set change, 10-frame dissolve on the time jump. Faces change on the stressed word, gestures 3 to 5 frames earlier, heads turned 15 to 20 degrees.
Words on screen: 1 to 3 word captions, heavy white sans 74 px, dark outline, 70 % down the frame, small pop.
Sound: warm narrator about 160 words per minute, sparse soft SFX (whoosh on long flights, pop on face takes), no music, about -14 LUFS.
Checks: show me the cast lineup, then test frames at 2.0 s and in the night set before the full render; confirm no limb inside any object and no floating sitter.
~~~

#### P34 Two on a bench
- Makes: a 7 s seated two-character dialogue beat with lip-sync and one reaction take
- Route: Blender MCP
- Settings: 1080x1920, 30 fps, 7 s, 48 samples, 24 mm then 35 mm, f/4 then f/2.4, shutter 0.3

~~~text
Make a 7-second vertical 3D cartoon shot in Blender: two original toon characters sit side by side on a low wooden bus-stop bench at dusk; one says a line that surprises the other.
Look: white ball heads 0.48 m wide (#f4f3ef) with drawn grey faces, bean torsos (left: plum #5a3f7a cardigan, grey bun; right: mustard #c08a1e raincoat, dark brown hair #2e180b), black noodle limbs, ball hands, coloured shoes, ink outlines about 7 px. EEVEE, Standard view, soft cel light, AO contact shading. Dusk: low warm sun #ffc890 from screen left at 14 degrees, cool fill #8aa0e0 at 40 % of it, a rim from behind, the shelter's tube light 60 W #e6f4ff overhead. Background: a timetable board, a bin, a lamp post, soft out-of-focus shopfronts with invented signs.
Scene / Shots: bench seat 0.34 m high, 0.4 m deep (these characters have 0.42 m legs). Each root 5 cm behind its seat spot, hips exactly on the seat top, thighs flat, knees 6 cm past the front edge, shins down, feet flat on the pavement. Framing 1 (0.0 s): two-shot MS at 24 mm, f/4, 15 degrees right of centre, both faces visible. Framing 2 (4.2 s): MCU on the listener, 35 mm, f/2.4, 18-frame flight.
Motion: she turns her head 20 degrees to him and says [LINE: "I sold the house. Yesterday."], lip-synced on twos with a small nod on the stressed word. On "Yesterday" he blinks, then does a surprised take (head squash 10 % for 2 frames, stretch, settle by frame 11), ring eyes. Hands rest on laps, never inside the thighs. Camera creeps 0.19 % per frame in holds.
Words on screen: the quoted line in 1 to 3 word captions, white heavy sans 74 px, dark outline, 70 % height.
Sound: her voice warm and dry, distant bus hiss, a soft pop on the take.
Checks: render 1.0 s and 4.8 s first; run a contact check for legs inside the bench and hips floating over 5 cm; show me before the full shot.
~~~

#### P35 Night laundromat interior
- Makes: a 9 s lit night interior with a slow truck, practical lights and a lonely character
- Route: Blender MCP
- Settings: 1080x1920, 30 fps, 9 s, 48 samples, 20 mm then 40 mm, f/5 then f/2.4, world #1c1f4a 0.8

~~~text
Make a 9-second vertical 3D cartoon shot in Blender: a 24-hour laundromat at 2 a.m., one original toon character waits alone on a plastic chair while a single dryer spins.
Look: white ball head 0.48 m wide (#f4f3ef) with a drawn grey face, teal #1e6a6a hoodie, black noodle limbs, ball hands, grey slippers on dark soles, near-black ink outlines about 7 px. EEVEE, Standard colour management, soft cel shading, AO, soft shadows, motion blur 0.3. The night is blue-violet and BRIGHT, not realistic: world #1c1f4a at 0.8, blue ceiling fills totalling about 3000 W (#6a78e0). Practicals carry the key: tube panels (two of three on, AREA 1.6 m #e6f4ff, 400 W each), the dryer window glowing #ffb466 with an 80 W point inside, a vending machine glowing #5ee0ff, a neon OPEN sign at emission 1.3. A big street window with a real hole: wet street, one passing car light.
Scene / Shots: a 6 x 4 x 2.7 m room, all four walls: 8 washers, 4 dryers, a folding table with a basket and a lost sock, a notice board with invented flyers, a coin changer, a mop bucket as foreground object. Plastic chairs with 0.34 m seats, hips on the seat top. Framing 1 (0.0 s): wide at 20 mm, f/5, eye 1.4 m high, trucking 1.2 m right over 4 s. Framing 2 (5.0 s): long-lens CU at 40 mm, f/2.4, the dryer window a soft orange disc behind the head.
Motion: the drum turns once per 1.5 s; the character's eyes follow it, one slow blink at 3.0 s, a sleepy face at 6.5 s; breathing only, no idle wobble.
Words on screen: none, or [CAPTION: "Two a.m. Again."] in heavy white sans 74 px with dark outline at 70 % height.
Sound: dryer hum, a coin drop at 2.2 s, distant rain, no music.
Checks: render 1.0 s and 6.0 s at 40 % size first; the wide must read bright at phone size; no shadow warnings in the log.
~~~

#### P36 Doorway entrance reveal
- Makes: a 6 s entrance: a character walks in through a real door, the camera flies from a wide to an MCU on the word
- Route: Blender MCP
- Settings: 1080x1920 or 1920x1080, 30 fps, 6 s, 48 samples, 18 mm then 32 mm, f/5 then f/2.2

~~~text
Make a 6-second 3D cartoon shot in Blender, [FORMAT: vertical 1080x1920], of an original toon baker bursting into a small bakery kitchen with big news, landing on the word [WORD: "gone"] at 4.0 s.
Look: white ball head 0.48 m wide (#f4f3ef) with a drawn soft grey face, brick red #8c2f2a apron over a cream shirt, a chef cap (cylinder plus puffed sphere), black noodle limbs, ball hands, dark shoes, near-black ink outlines about 7 px. EEVEE, Standard view, soft cel shading (gamma 0.62), AO 0.35 m. Morning: sun 3.5 #ffe2b0 through a real window hole at 35 degrees making pane shapes on the floury floor; fill 360 W #c8d8ff; rim 320 W #e8f0ff; oven glow 80 W #ffa24a. Dense dressing: loaf racks, flour sacks, a scale, hanging pans, a chalkboard with invented prices, a calendar, a blurred foreground rolling pin.
Scene / Shots: a real 0.9 x 2.0 m door opening; the leaf swings open over 8 frames as he enters, starting 0.12 m behind it on frame 1. Framing 1 (0.0 s): wide 18 mm, f/5, eye 1.3 m high, door on the left third. He walks 1.6 m to the counter in 1.3 s (stride 0.34 m, bob 0.07 m, arms opposite legs, 0.45 m from furniture). Framing 2 lands at 3.95 s: MCU 32 mm, f/2.2, focus on his head, 18-frame in-out flight; the lens changes in the hold, not mid-flight.
Motion: hands up and wide (0.42 m out, 0.14 m forward, 0.8 m above the hips) with a 3-frame anticipation 4 frames before the word; a shocked take ON the word, brows over the hairline; creep 0.19 % per frame.
Words on screen: 1 to 3 word captions, heavy white sans 74 px, dark outline, 70 % height (82 % if wide).
Sound: door bang, quick footsteps, a soft whoosh under the flight, his shout lip-synced.
Checks: show 0.3 s, 2.0 s and 4.1 s first; the camera never ends inside the door leaf, arms never pass through the counter.
~~~
