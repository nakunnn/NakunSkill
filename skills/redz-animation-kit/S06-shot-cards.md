# S06 shot cards (detail)

Copy-ready prompt cards P23-P27 for `styles/S06-low-poly-shorts.md`. Where a card repeats fingerprint values, the fingerprint in the main file wins.


#### P23 Whole vertical low-poly short
- Makes: a complete 9:16 narrated low-poly game-capture short, one shot per clause
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, about 40 s, internal 320x568 (Bright) or 270x480 (Moody), sharpen 0.28 / 0.75, fringe 0.35 / 1.0

~~~text
Make a 40 second vertical (1080x1920, 30 fps) low-poly 3D short about [TOPIC: why a hotel in the desert keeps every clock stopped at 4:10]. Look: [LOOK: Moody].
Look: a capture from a modern low-poly game. Draw the 3D at 270x480 (Moody) or 320x568 (Bright), scale it up bilinear, sharpen (unsharp 0.75 Moody / 0.28 Bright, visible 1 px halos), red-blue edge fringe about 1 px at centre and 3 px at corners (Moody) or a third of that (Bright), bloom on lamps and screens only, vignette 0.5 in Moody. Moody: near-black rooms #070408, one warm key #ffc98a above and in front of the subject, blue rim #4a6fb0, glowing lamps #ffc070, soft shadows. Bright: flat daylight, sky #659dda, no shadows, saturated colours.
Scene / Shots: write a 130 word script at 3.3 words per second, hook in the first sentence, 3 to 6 concrete steps, one number that grows, a dry ending that loops into the first line. Split it at every clause: one clause = one shot of 1.2 to 2.5 s (about 24 shots a minute Moody, 30 Bright). Each shot is a literal picture of its clause. Cast: one invented protagonist (rigged CC0 low-poly person, drawn face) in a dark green suit #1d3a2a plus 2 roles. Sets: a hotel lobby, an office, a street; abstract beats go to a black void with one object and a label.
Motion: people always act (talk, point, type, sit, fall); feet never slide; the camera always moves (push-in 5 percent per second, dutch 16 degrees on inserts, a 0.33 s pull-out once). 85 percent hard cuts, one white flash at 70 percent on the twist.
Words on screen: captions Inter 800 50 px white with 7 px black outline at 75 percent height, 2 to 5 words (Bright: Inter 700 46 px yellow #f0f000 lowercase at 67.5 percent, 2 to 4 words). Every number from the voice appears once as an 8-bit pixel banner, white on red #e8231d, 70 px tall, next to its object.
Sound: voice on top, effects only on picture events, no music, -14 LUFS.
Checks: show me one test frame at 2.0 s and a 12-frame sheet before rendering.
~~~

#### P24 Moody casino number banner
- Makes: one 3 s Moody shot where an 8-bit banner number pops next to a slot cabinet
- Route: three.js
- Settings: 1080x1920, 30 fps, 3 s, internal 270x480, sharpen 0.75, fringe 1.0, bloom 0.4, vignette 0.5

~~~text
Make a 3 second vertical shot (1080x1920, 30 fps) for the line [LINE: "and the machine had eaten 9,400 dollars"].
Look: low-poly game capture, Moody. Render at 270x480, upscale bilinear, unsharp 0.75 so edges halo, red-blue fringe 1 px at centre rising to 3 px at the corners, bloom threshold 0.82 at 0.4 on the cabinet screen only, vignette 0.5. Room near-black #070408 with fog #06080f, carpet in dark red, rows of upright slot cabinets 1.9 m tall with glowing reels. One warm spot #ffc98a, cone 44 degrees, 3 m above the player; blue rim #4a6fb0 from behind left.
Scene: an invented gambler, 1.78 m, grey hoodie #3b3f4a, drawn face, stands 0.9 m in front of a cabinet called "LUCKY OASIS" (original name), right hand pressing the button.
Shots: camera at 42 degrees vertical FOV, low three-quarter angle from the cabinet side so the face and the screen both read, slow push-in 5 percent per second, eased.
Motion: press clip from 0.0 s, the expression changes from neutral to shocked exactly on the word "9,400". The reels stop one after another at 0.6, 0.9 and 1.5 s (the last one crawls).
Words on screen: on "9,400" an 8-bit banner "-$9,400" pops beside the cabinet (not on the face, not below 70 percent height): original 5x7 pixel font, 70 px tall, white letters on a red #e8231d bar with a 35 percent darker shadow bar offset one font pixel, pops in 0.25 s with a slight overshoot, floats 4 px. Captions Inter 800 50 px white, 7 px black outline, at 75 percent height.
Sound: button click at 0.1 s, reel ticks, a low thud on the banner.
Checks: show me frames at 0.5, 1.6 and 2.8 s; the banner must be fully inside the frame and off the face.
~~~

#### P25 Bright clinic walk and track
- Makes: a 4 s Bright tracking shot of a nurse walking a hospital corridor with a callout counter
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 4 s, internal 320x568, sharpen 0.28, fringe 0.35, no shadows, no vignette

~~~text
Make a 4 second vertical shot (1080x1920, 30 fps) for the line [LINE: "she walked eleven kilometres every single shift"].
Look: low-poly game capture, Bright. Render at 320x568, upscale bilinear, light unsharp 0.28, faint red-blue fringe, bloom 0.18 above 0.88 brightness only, no vignette, no shadows. Flat daylight: hemisphere light sky #dcebf9 over ground #8c8a62 at high strength plus one soft sun #fff3e0 from high front right. Walls pale mint #cfe7dc, floor light grey tiles, window light, saturated accents.
Scene: a hospital corridor 2.4 m wide and 18 m long, closed ceiling with panel lights, beds and a drip stand along the left wall, a door sign "WARD 7" on the right wall, two extras in the background. The nurse: invented, 1.68 m, teal scrubs #4fa3a5, dark bun, drawn face with a tired smile.
Shots: tracking camera beside her at hip height 0.6 m, 3 m to her side, vertical FOV 56 degrees, moving with her; keep her head in the upper third.
Motion: she walks 6 m along the corridor at the walk clip's own speed (about 2 steps a second, feet planted, no sliding); at 3.0 s she glances at the camera.
Words on screen: a yellow #ffd21a number callout "11 KM", Inter 800 110 px with a thick black outline and drop shadow, follows a point 0.4 m above her head from 1.0 s, pops in over 0.25 s. Captions: Inter 700 46 px, lowercase, yellow #f0f000 with a 5.5 px black outline, centred at 67.5 percent height, 2 to 4 words per caption.
Sound: soft footsteps on tile, a pop on the callout, no music.
Checks: show me frames at 0.5, 2.0 and 3.5 s and three frames 0.1 s apart at 2.0 s to prove the feet do not slide.
~~~

#### P26 Lab void explainer orbit
- Makes: a 3.5 s symbolic void shot, one object orbiting with a pixel label
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 3.5 s, internal 320x568, Bright post, teal void

~~~text
Make a 3.5 second vertical shot (1080x1920, 30 fps) for the line [LINE: "because one gram of the crystal holds a whole battery"].
Look: low-poly game capture, Bright. Render at 320x568, upscale bilinear, unsharp 0.28, faint red-blue fringe, bloom 0.18 on the glowing object only, no vignette.
Scene: an abstract void. Flat teal #34808d floor and backdrop that meet with no visible horizon line, haze to the same teal. In the centre on a small dark grey pedestal (0.4 m tall, 0.5 m wide) floats one faceted low-poly crystal, 0.3 m tall, 12 facets, colour #6fe3ff with a soft self-glow, turning 30 degrees per second. Beside it a small invented battery shape, 0.25 m, yellow #f2c200 with black stripes, so the comparison is clear. Nothing else in the frame. Light: hemisphere white over #445566 plus one white key from front right.
Shots: orbit camera at 10 degrees per second around the crystal at 1.6 m distance, vertical FOV 50 degrees, slightly high (0.45 m above the crystal), crystal at 40 percent of frame height, slow push of 5 percent per second at the same time.
Motion: on the word "battery" the battery pops up from the pedestal edge with a 0.25 s overshoot.
Words on screen: a pixel-font label "1 G = 1 BATTERY" in the original 5x7 pixel font, 56 px tall, green #36e24a with dark green outline #04210a, placed above the crystal, never in the lower third. Captions Inter 700 46 px, lowercase, yellow #f0f000, 5.5 px black outline, at 67.5 percent height.
Sound: a soft riser under the orbit, a blip on the label, a pop on the battery.
Checks: show me a frame at 2.0 s and confirm the label is at least 26 px tall and not cut by the frame edge.
~~~

#### P27 Office dutch insert pull-out
- Makes: a 2.5 s office insert of a monitor that snaps out to the wide room
- Route: either (better: three.js)
- Settings: 1080x1920, 30 fps, 2.5 s, internal 270x480, Moody post, 10-frame pull-out

~~~text
Make a 2.5 second vertical shot (1080x1920, 30 fps) for the line [LINE: "the spreadsheet said they had lost four hundred customers"].
Look: low-poly game capture, Moody. Render at 270x480, upscale bilinear, strong unsharp 0.75 with visible halos, red-blue edge fringe about 1 px rising to 3 px in the corners, bloom 0.4 above 0.82 on the monitor screen and the desk lamp only, vignette 0.5. Office at night: near-black walls #0a192f, warm desk lamp #ffc070 glowing, one warm key #ffc98a on the worker, blue rim #4a6fb0, soft shadows, fog #06080f.
Scene: an open-plan office, 8 x 8 m closed room with a 3 m ceiling, four desks with dark monitors, one lit monitor showing an invented spreadsheet app "LEDGERLY" with a red falling line chart and the cell "-400" in red #e8231d. At that desk sits an invented manager, 1.80 m, navy suit #1d2230, loosened tie, drawn face, hands on head.
Shots: the shot opens as a macro insert on the monitor (vertical FOV 50 degrees, camera 0.45 m from the screen, 14 degree dutch roll, slow push). At 1.2 s the camera pulls out in 10 frames (0.33 s, eased) to a wide of the room at 42 degrees FOV, level, with the manager at 45 percent of frame height. Hold and keep a gentle push to the end.
Motion: the manager plays a hands-on-head despair loop from 1.2 s, expression worried, then crying on "lost".
Words on screen: no callout (the number is on the screen). Captions Inter 800 50 px, white, 7 px black outline with a soft shadow, at 75 percent height, 2 to 5 words.
Sound: a whoosh on the pull-out, a low thud on "lost", quiet keyboard typing from another desk at -30 dB.
Checks: show me frames at 0.6, 1.4 and 2.3 s; the screen must not blow out to white.
~~~
