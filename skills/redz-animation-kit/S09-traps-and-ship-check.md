# S09 stick stories — known traps and ship check

Detail for `styles/S09-stick-stories.md`. Full known-traps table and pre-ship checklist. Open when a frame looks wrong and before rendering/shipping.

### Known traps

| What went wrong | Do this instead |
|---|---|
| An 880-word script voiced to 5:17, not 8:00 | Real stories leave 25 to 40 word-free beats; write `(beat Ns)` silences into the script (850 words + about 115 s of beats for 8 min) and fill each with action or reaction shots |
| With beats added it ran 8:40 | Natural sentence pauses add up; make the written beats about 1 s shorter than your first guess and re-time from `words.json` |
| A shot whose phrase repeats earlier landed on the wrong occurrence | Search for each shot's words only after the previous shot's words, or give that shot an explicit time |
| A count-up "landed" 0.6 s after its spoken number | Counts start on their trigger; start them their length earlier (20 frames for money, 37 for counters) so they finish on the word |
| A tired face (under-eye arcs) on 14 people, then it vanished in one frame and read as a glitch | Neutral or bored as the default face; tired only for real exhaustion; crossfade changing face parts over 3 frames inside a shot |
| A sip never showed: the mug stayed at the chest | Later-starting arm actions win; start every action at or after the shot's first frame, never before the cut |
| A sit-down animated on screen looked wrong | Cut in on people already seated or lying; show the sit only when the clause's action is the sit (a 6-frame drop) |
| Turns animated as a slow spin | Swap views in one frame (or 2 frames through 3/4) |
| Everyone moved at once in a group shot | Act one person at a time; listeners frozen with blinks; different idle periods |
| Poses looked different in stills than in playback | Every pose must be a pure function of t; keep no state between frames |
| The narrator's lines moved the hero's mouth | Lip-sync only `[Name]` dialogue lines |
| A seated person hovered with sloping thighs | Seat height about 0.456 m for an adult; thighs level, shins vertical, feet flat; look at every seated still |
| A carried adult shot up above the carrier's head, legs over his face | Adults go over the shoulder (drawn behind the carrier), children at the chest; never move a carried person's root by hand |
| Hug close-ups were one black blob with four eyes | Keep the two heads side by side, overlapping by at most a rim (12 % of a head) at the shot's own head size |
| A raised sleeve hid the speaker's face in a 3/4 close-up | Give raised-arm gestures (cheer, fist, hands on head) to front views or frame them medium |
| Two glove hand cards stacked for a handshake: thumbs stood up in a V, or "10 fingers" | Build each two-hand close-up as one drawing (fingers curled over the other hand, thumbs along the top), never two hand cards on one spot |
| A bus "off the bridge" read as a wheelie on the road | Stage any edge (bridge, cliff, ledge) with the edge and the drop IN the picture, from the end of the bridge or from below |
| 16 shots of an ending in front of one facade, three identical inserts in a row | Neighbouring shots must differ in place, framing or subject; change angle (high, low, reverse) on long stretches |
| A pill pinned to a person covered the face in a close-up; a corner label and an icon overlapped | Close-ups take pills top or bottom centre; one HUD element per corner |
| The running countdown changed its look between parts | Decide one counter kind and position before building; draw it from one shared function |
| A custom set stayed day-bright at "midnight" | Multiply every custom card by the place's mood factor; only lit things stay bright |
| A town field medium was a flat green wall | Every exterior needs a sky card and a far layer visible at the framing used |
| Music beds at -32 dB tripped the voice-to-bed check | Bare music about 19 dB under the voice (about -34 dB bed level); if it still crowds, thin the effects to about 25 a minute |

### Ship check

- [ ] Picture is 2.0:1 inside 1920x1080 (bars exactly 60 px, 128 px only in scope stretches); 9:16 has no bars
- [ ] About 25 pictures a minute (count cuts: 23 to 28 per 60 s); no shot over 5 s without a camera move or a building graphic
- [ ] Test frame at 2.0 s: body pixels read #0b080e (+-3), face features #fdefdb, the hero's top #2c64c9
- [ ] Every person has a rim copy in the place's colour, offset toward the same side in every shot of that place
- [ ] Close-up heads measure 0.35 to 0.43 of the picture height and sit centred (x 0.42 to 0.58)
- [ ] Every spoken number is on screen in digits in its shot, landed by the end of the word
- [ ] One HUD element per corner; nothing over a face; nothing on the letterbox bars; text held at least 1.5 s
- [ ] Consecutive frames 1/24 s apart around each walk show 0 px foot slide; turns are one-frame swaps
- [ ] Gestures land 2 to 5 frames before their stressed words; faces swap on the word; no release in the last 6 frames of a shot
- [ ] Close-ups and inserts have a static camera; wide nudges stop at least 8 frames before the cut
- [ ] Story look: grain visible and different on consecutive frames, vignette corners about 45 % darker; Clean: no grain
- [ ] Every exterior shows a sky and a far layer; night shots are night-coloured
- [ ] No stamps, no real brands or people, no synthetic-voice notice, all names invented
- [ ] Neighbouring shots differ in place, framing or subject
- [ ] Effects 15 to 25 per minute, each on a visible event; music 14 dB or more under the voice; 1 planned silence at the low point
- [ ] Final file: 30 fps, duration within 0.1 s of the voice plus tail, about -14 LUFS, true peak below -1 dBTP
