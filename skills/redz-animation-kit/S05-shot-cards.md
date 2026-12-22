# S05 detail — shot cards P17–P22

Copy-ready prompt cards for `styles/S05-3d-reconstruction.md`. Open when starting from a card. Values repeated from the fingerprint are kept so each card stands alone.

## Shot cards

### P17 Bright clay full reconstruction
- Makes: a complete narrated 3D reconstruction of a real event in the bright clay tabletop look
- Route: either (better: three.js for the timeline and maps; people scenes may come from Blender)
- Settings: 1920x1080, 30 fps, 75 s, 2x supersampled, bright clay look, Cycles-soft AO, grain 0.014, vignette 0.07

~~~text
Make a 75-second narrated 3D reconstruction of [EVENT: the night a loaded river ferry ran aground in thick fog] at [PLACE: a real river port, give its latitude and longitude].
Look: bright clay tabletop. Seamless grey room #dadad6, matte clay #f2f1ee / #dcdbd6 / #bdbcb6 (roughness 0.88), dark parts #25282c, water #a9b8c4. Warm white key #fffcf6 from upper right front, ambient occlusion 0.5 m for depth. No bloom, no colour fringe, grain 0.014, vignette 0.07. Camera FOV 32 deg (about 35 mm).
Scene / Shots: Shot 1: satellite zoom down onto a real OpenStreetMap map with free elevation relief (1.6x), buildings 2x. Shot 2: the vessel (a credited CC0 or CC-BY model in clay) on its real route, route line on the same curve. Shots 3 to 7: close reconstructions of the key moments with faceless jointed mannequins (crew = extras #b9b2a6, the pilot = main #e8742a glossy), hands on the wheel, feet planted. One public-domain photo from Wikimedia Commons in a white print frame on the empty right third. Last shot: a closing headline with sources. A shot every 4 to 8 s.
Motion: eased; pushes at least 2.5 s, orbits 4 s, under 20 deg/s; hard cuts or a 0.4 s dip through grey, never a dissolve.
Words on screen: black name tags (Inter 800 24 px) on 2 px leader lines to the subject, a bottom-left timecard with a #2f6fd6 bar, 2 to 3 word captions at 86 % height, every real asset credited.
Sound: narrator about 155 wpm, water bed at -30 dB, one thud on the grounding frame, -14 LUFS.
Checks: show me one test frame at 2.0 s and one in the busiest people shot before rendering.
~~~

### P18 Dark investigation documentary
- Makes: a complete investigation-look documentary on any topic with mannequin dioramas, archive, documents and a network grid
- Route: three.js
- Settings: 1920x1080, 30 fps, 180 s, 2x supersampled, investigation look, median shot 2.3 s

~~~text
Make a 3-minute dark investigative documentary about [TOPIC: how a small regional bakery chain, Halden and Pryce, grew into a national pricing scandal]. Names are invented unless I give real ones.
Look: near-black rooms #07080a, floor #24272b, glossy faceless mannequins, each role one colour for the whole film (main #e8742a, official #c9a43c, witness #3fa68c). One crimson accent #d30007 for threat or data; nothing else saturated. Every scene lit, never murky: key, fill 25 to 35 %, cool rim #a9c0e0, a warm practical #ffe2bd in frame, a light pool behind the subject. Grade: contrast 1.18, desaturate 55 %, highlights capped at 0.9, vignette 0.38, grain 0.03, light bloom only above 0.86, depth of field only behind the subject. FOV 30 deg.
Scene / Shots: write the script first in the short arc: cold open with "It's [Month Year], [sensory detail]." (15 %), setup (15 %), the central event (20 %), a 2 s break, the turn (20 %), the reveal as the last words of a sentence (15 %), aftermath and coda (15 %). Tag every sentence ([MANNEQUIN], [DOC], [GRID], [BOARD], [MAP], [ARCHIVE]). About 16 shots per minute. Desk documents get a yellow #e6d63a highlighter on the spoken phrase; the grid gets one node per spoken noun.
Motion: cuts land one frame before their word; bursts of 0.6 to 0.8 s cuts then 3 to 19 s holds; pushes at least 2.5 s, eased; black and chapter cards only inside narration pauses.
Words on screen: 48 px lower thirds at first appearance, place and date tags, text held 1.5 s after it settles, no coloured glow, no red stamps.
Sound: narrator about 175 wpm, dark ambient bed ducked under the voice, no effects.
Checks: show me frames at 2.0 s and at the first mannequin shot before rendering, with each frame's mean brightness (at least 45 of 255).
~~~

### P19 Mountain pass terrain flyover
- Makes: an 8 s establishing shot over real relief with a route that draws on
- Route: three.js (Blender also fine)
- Settings: 1920x1080, 30 fps, 8 s, 2x supersampled, bright clay map, vScale 1.6

~~~text
Make an 8-second establishing map shot of [PLACE: a real mountain pass, give its latitude and longitude] for a reconstruction of [EVENT: a winter mail convoy caught by an avalanche].
Look: bright clay map table. Fetch real elevation from free public terrain tiles (Terrarium encoding, zoom 13) over a 10 km square, smoothed about 30 m, relief 1.6x. Land #e2e1dc with a soft north-west hillshade (never clipping), water #b7c4cf with a #9eb0bf shore band, OpenStreetMap roads that existed at the time in #fafaf8 (7/6/4/3 px by class on a 4096 px texture), 8 % edge fade into #dadad6. Low raking sun #fff4e6 at 24 deg elevation from the north-west, ambient occlusion on; grain 0.014, vignette 0.07 only.
Scene / Shots: one shot. A red #d0342c route line follows the real road over the pass, drawn on with the camera, on the same arc-length curve as a small clay vehicle moving along it. A marker dot with a soft pulsing ring rests on the ground at the event site.
Motion: a flyover at 12 % of the map extent above ground, looking 38 deg down, eased in and out over the full 8 s, under 20 deg/s; the route line starts drawing at 1.0 s and reaches the marker at 6.5 s.
Words on screen: a map label pinned to the site with a dot ("[SITE NAME: Kessel Gap]", Inter 800 24 px on a black #16181b tag, mono 17 px subtitle with the date), appearing at 6.5 s and held 1.5 s; a credit line bottom-left in mono 14 px: map data OpenStreetMap contributors, ODbL; elevation AWS Terrain Tiles.
Sound: wind bed at -30 dB.
Checks: show me frames at 0.5, 4.0 and 7.5 s; confirm no modern roads appear and the route line sits on the ground, not floating.
~~~

### P20 Seated caller desk diorama
- Makes: a 6 s mannequin scene of a person taking a phone call at a desk, hands on real contacts
- Route: either (better: Blender MCP for the hand contacts)
- Settings: 1920x1080, 30 fps, 6 s, investigation look, glossy finish, DOF behind subject

~~~text
Make a 6-second dark diorama shot: [WHO: an invented night-shift dispatcher, Mara Quill] sits at a desk and picks up a ringing desk phone handset on the word [CUE WORD: "answered"].
Look: investigation look. Near-black void #07080a, floor #24272b, a lit set: desk 140x75x70 cm, office chair (46 cm seat), monitor, a desk lamp as the warm practical (#ffe2bd), a pool of light on the wall behind her. Faceless jointed female mannequin 1.68 m, glossy porcelain finish, body in her role colour [COLOUR: witness green #3fa68c] with darker joints. Key light 40 deg off the camera axis and 25 deg up, fill 30 % of key, cool rim #a9c0e0 at 90 % of key from behind. Grade: contrast 1.18, desaturate 55 %, cap 0.9, vignette 0.35, grain 0.03. Focus on her hand and head; blur only the wall.
Scene / Shots: she sits fitted to the chair (thighs on the seat, back just off the backrest, soles on the floor), hands resting on the keyboard 2 to 3 mm above the keys. Her right hand reaches 0.5 s before the cue, lifts the handset in a 6 cm arc to her ear; wrist within 2 cm of the grip, fingers touching, nothing through the desk; handset parented to the hand from contact.
Motion: camera starts at MS from 20 deg to her left at eye height, FOV 30, and dollies in to MCU over 3.5 s, eased, holding 1.5 s at the end.
Words on screen: a lower third at lower left at 1.0 s: her invented name 48 px in #e1e7e7 and her role in mono, held 3 s after it decodes.
Sound: none beyond the voice.
Checks: show me three stills 0.3 s apart around the pick-up and report the wrist-to-grip distance.
~~~

### P21 Tabletop photo evidence beat
- Makes: a 7 s bright clay shot of a clay scale model with a real archive photo in a print frame and a name tag
- Route: three.js
- Settings: 1920x1080, 30 fps, 7 s, bright clay look, print frame right third

~~~text
Make a 7-second bright clay shot that pairs a clay scale model with a real archive photograph, for [EVENT: the opening day of a long-demolished timber footbridge].
Look: seamless light grey room #dadad6, matte clay #f2f1ee with darker clay #bdbcb6 for the deck and #25282c for railings, ambient occlusion for depth, warm white key from upper right front, soft shadow edges. No bloom, no contrast curve, grain 0.014, vignette 0.07. FOV 30 deg.
Scene / Shots: the bridge as a procedural clay model built to its real span and width from the sources, standing on a strip of clay riverbank, with three faceless matte mannequins (extras #b9b2a6, 1.80 / 1.68 m) walking across at 1.2 m/s, feet planted, 0.95 m apart. A public-domain or CC-BY Commons photo of the real bridge sits in a white print frame (#fbfbfa, 14 px border, soft shadow) 520 px wide in the empty right third, rising in 22 px at 1.5 s; caption Inter 800 19 px, credit mono 14 px.
Motion: a slow arc of 20 deg around the model over 6 s, eased, starting from a 30 deg high angle; never pass behind the print.
Words on screen: a black name tag "[NAME: ASHFORD LANE FOOTBRIDGE]" with a 2 px leader to a dot on the deck at 3.0 s, kept in empty space left of the model and 40 px inside the frame; nothing covers a walker.
Sound: soft outdoor wind bed at -30 dB, no other effects.
Checks: show me frames at 1.0, 3.5 and 6.5 s; confirm the photo is never magnified above 1.5x and the credit is legible.
~~~

### P22 Vertical dark route map
- Makes: a 10 s 9:16 dark map shot showing a journey between two real places with a date tag
- Route: three.js
- Settings: 1080x1920, 30 fps, 10 s, investigation look, dark map, portrait lens 1.45x

~~~text
Make a 10-second vertical (1080x1920) dark map shot that follows [JOURNEY: a delivery truck's overnight drive between two real towns, give both latitude and longitude].
Look: investigation look map. Real relief from free terrain tiles, smoothed, exaggerated 1.6x; land #2a2c30, water #10161d with a #1c2731 shore band, real OpenStreetMap roads in #787c82, background #07080a with an 8 % edge fade. Low warm raking sun #ffdcb4 at 22 deg elevation so the relief reads; fog only far past the frame. One crimson accent #d30007. Grade: contrast 1.18, desaturate 55 %, cap 0.9, vignette 0.35, grain 0.03; no depth of field.
Scene / Shots: frame the route running up the screen (start low, end high). A crimson line with a glowing head draws along the real road on one arc-length curve; crimson marker dots with soft rings rest on the ground at both towns. Keep it all in the centre column, clear of the top 190 px and bottom 400 px.
Motion: top-down descend from the whole route to 30 % of it with a 25 deg turn, eased over the full 10 s; the line starts at 1.0 s and arrives at 8.0 s.
Words on screen: a place and date tag "[PLACE+DATE: NORTH ROAD, MARCH 1987]" in #e1e7e7, 34 px, unscrambling in 0.4 s at 0.5 s and held 2.8 s, inside the safe area; a second tag at the end town at 8.0 s held to the end; 2 to 3 word captions at 62 % height with the active word in #d30007; credit line in mono 16 px: OpenStreetMap contributors, ODbL; AWS Terrain Tiles.
Sound: dark ambient bed under the voice, no sound effects.
Checks: show me frames at 1.0, 5.0 and 9.5 s at full 1080x1920; confirm frame mean brightness is at least 45 of 255 and every tag is inside the safe area.
~~~
