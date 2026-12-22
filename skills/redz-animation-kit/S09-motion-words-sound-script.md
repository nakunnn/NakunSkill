# S09 stick stories — motion, words, sound and script

Detail for `styles/S09-stick-stories.md`; the fingerprint in that file wins where values repeat. Open when timing acting or camera, placing text, mixing sound, or writing/storyboarding the script.

### Motion law

- Pose to pose on 1s: 75 to 87 % of frames are near-still. Moves are short (arm gestures 2 to 6 frames, a stand-up 11, a hug wrap 4 to 5, a body turn 1), quad or cubic in-out, no overshoot, no smears, almost no anticipation; only hair follows through.
- Gestures (in / hold / out, frames): point 5 / 28 / 5 (accelerating in, hard stop); cheer 6 / 28 / 5; hands on head 2 / 18 / 7 (a snap); arms crossed 8 in; wave 5 / 24 / 5 with the forearm swinging every 2 to 3 frames; clap one every 3 frames; laugh snaps 30 to 40 deg forward in 2 to 3 frames then a 6-frame bob; drink 13 up / 16 to 20 hold / 4 to 10 down with eyes closed; fist pump 3 down / 3 up.
- Land every gesture 2 to 5 frames BEFORE its stressed word; swap the face ON the word (or 1 to 2 frames before). Never start a release in the last 6 frames of a shot: end it 7+ frames before the cut or hold it through.
- Face swaps inside a shot crossfade only the changing parts over 3 frames (brows, arcs and tears never pop); at a cut they are instant; a slow mood shift blends over 3 to 8 frames. Blinks every 3.5 to 4 s (+-1 s), 3 frames closed, never on a stressed word. Reactions come 12 to 24 frames after the other person's line. Dialogue lip-sync: an O ring that peaks once per syllable (5 to 8 frames), opens 1 to 2 frames before the word.
- Body turns are one-frame swaps between front, 3/4, profile, 3/4 back, back. Never tween a turn. Surprise is a face swap, never a jolt.
- Idles, never in sync: still (frozen plus blinks, the most common and every listener), sway (60 to 80 frame period, 1 to 2 % of height), breathe (36 to 40 frames, about 10 % of a head, for emotional close-ups). While one person gestures, everyone else freezes.
- Walks (frames per step): brisk 5 (arms +35 / -23 deg), medium 7.5, normal 8.7 (stride 0.27 of the height, arms +-12 deg), slow and sad 10, kid 5.8, kid run 4.2, jog 4.5, run 3.5 (lean 15 to 20 deg, elbows 90 deg). Feet planted with 0 px slide; body lowest at contact; start eases in over 5 to 6 frames, stop over 4 to 7 with a small dip. Two walkers never share a step period (x0.92 / x1.08).
- People start seated or lying when the shot is about sitting or lying; only show the sit when the clause's action IS the sit (a 6-frame drop and bounce). Contact is exact (0 gap); a gesture toward a person stops 0.3 heads short; a hand-off jumps hands in 2 frames.
- Camera (24 fps frames): close-ups and inserts never move. Wides and mediums get the nudge: wait 4 frames after the cut, zoom 1.00 to 1.03 over 40 frames quad in-out, full stop at least 8 frames before the cut. Others: nudge-out 1.00 to 0.975 over 12 to 20 frames; big push +15 to 20 % over about 3 s sine (emotional holds); threat +35 to 50 % over 2 to 4 s; step push +4.5 % in 34 frames at each new dialogue line; truck or pan 26 to 46 frames quad in-out, locked on a walker; punch +32 % over 18 frames on a word (about 2 a video); crash x1.5 in 10 frames from the cut (1 to 2 a video); pull reveal x0.37 over 11 frames quad-out; push into a window or screen x4 over 85 frames then cut to inside.
- Framings by drawn head size: ecu head 0.80 to 0.85 of the picture height; cu head 0.37 (top of head at 26 %, centred at x 0.42 to 0.58, eyes just above the middle, chest cut by the bottom bar); ms head 0.21 (top at 31 %); ws head 0.10 (top at 43 %). Close-ups are centred, not on thirds. Two-shot: heads at x 0.41 and 0.60, same size, facing each other. Staggered two-shot: far head at x 0.28, near head at 0.79 and 1.3 to 1.5x bigger. In a room wide, standing feet sit at about 82 % of the frame height, the floor line at about 73 %.
- Banned: rack focus (rare at most), camera shake, roll, whips, zoom transitions, everyone moving at once, a camera creep on a close-up.

### Words on screen

- Burned captions are OFF by default in this style (the pictures carry the words: pills, labels, counters). If the user wants them: Open Sans 800, 46 px at 1920x1080 (64 px on 9:16, my own scaling), cream #fbefdd fill, outline #1a1210 at 0.16 x size, centred at 86 % of the frame height (inside the bottom bar edge it sits just above the picture's bottom), 4 words per caption, no highlight word. On 9:16 move them to 72 % so they clear the lower UI.
- Every spoken number appears on screen in its shot, in digits, landing on its word ("seventy" -> 70).
- Title: "WHAT IF YOU ..." in two lines of Open Sans 800 caps, cream with an amber second line or a soft glow, centred over a striking frozen wide, a boom under it; lands by 12 to 30 s.
- Time and place labels in a corner (never full screen): "TUESDAY - 8:14 A.M." (write a plain hyphen or a middle dot).
- End card (8 to 11 s): the cast in a ring of light on a night background, the question in cream + amber caps.
- Graphics text: caps, wide tracking on small labels, spelled right, invented names only.

### Sound

- Narrator: calm, low, close, deadpan on jokes, slower and quieter on emotional beats; fast inside a sentence (185 to 200 wpm) with about 0.75 s between sentences and real silences, so the whole video runs at about 100 wpm. Voice only 30 to 40 % of the runtime. Character voices are level-matched to the narrator.
- Effects on VISIBLE events only, 15 to 25 a minute (35+ in action runs), at least 0.4 s apart: a high tick (2.3 to 3.3 kHz, 30 to 60 ms) on every pill, tag, label, counter step and HUD pop (use the tools' `blip` or `tick`); `whoosh` on scene-changing cuts that fall in a pause; `click`, `pop`, `thud` on hand actions in inserts; footsteps on walks; a deep boom with a 1.2 to 1.8 s `riser` before it on reveals, the title and act changes (10 to 20 a video); `ding` for notifications. Other sounds (doors, rain, crowd, heart monitor) from CC0 files in the project's assets.
- Music: soft, melodic, mid-tempo, no strong beat, mellow (little above 6 kHz), near-mono; one cue per story section (playful, warm, tense, mystery); the bare music sits about 19 dB under the voice, music plus effects about 15 dB under it, never closer than 14 dB. Almost no ducking (under 1 dB). Drop to silence 1 to 3 times (5 to 20 s) at the darkest or most shocking moment; swell into montages, the reunion and the sequel hook. A room tone runs under everything about 30 dB below the voice; pauses are never dead silent.
- Loudness: the reference mixes measured -15 LUFS integrated, true peak -1.5 to -1.8 dBTP; the shared mix (K5) lands about -14 LUFS, which is fine.

### The script ("What if you..." structure)

Premise: "What if you..." + ONE extreme, quantified condition applied to an ordinary life. Spine: the power isolates you, a loved one is hurt by something the power could not foresee, you use the power for someone else, the missing spark returns; then a twist or sequel hook and one question to the viewer.

| # | Beat | 8:00 version | Words | 90 s version (my scaling) |
|---|---|---|---|---|
| 1 | Hook: 6 to 8 concrete fragments of the condition in daily life, deadpan punchline | 0:00-0:20 | 40 | 0:00-0:08 |
| 2 | Fact frame + premise: a real number, then the extreme number; title | 0:20-0:35 | 25 | 0:08-0:14 |
| 3 | Rules + world; 2 tiny dialogue exchanges; the HUD counter appears | 0:35-1:15 | 85 | 0:14-0:24 |
| 4 | "Plus," montage of fun consequences, + icon, prediction tags | 1:15-2:20 | 140 | 0:24-0:36 |
| 5 | "Minus," / "The catch?": one real science fact, an analogy, - icon | 2:20-3:20 | 120 | 0:36-0:46 |
| 6 | Heart: the loved one's small sacrifices | 3:20-3:55 | 60 | 0:46-0:52 |
| 7 | Inciting hit on the loved one, mostly dialogue; music drops | 3:55-4:35 | 80 | 0:52-1:00 |
| 8 | Low point + moral choice (two option pills) | 4:35-5:05 | 50 | 1:00-1:05 |
| 9 | Action: the power used outward; maps, timer, scope bars | 5:05-6:15 | 110 | 1:05-1:17 |
| 10 | Payoff + twist; news chyron, counter montage | 6:15-6:55 | 60 | 1:17-1:23 |
| 11 | Resolution: warm wide, a callback paid | 6:55-7:30 | 70 | 1:23-1:27 |
| 12 | Sequel hook + the question + comment ask over the end card | 7:30-8:00 | 40 | 1:27-1:30 |

- Words: 850 (+-50) for 8:00 (about 600 narrator + 250 dialogue) plus about 115 s of written silences; a 90 s short is about 150 to 170 words. Mean sentence 5.3 words, 30 % are 1 to 3 words, hard cap 17. 10 to 15 questions, most answered at once ("Your test scores? Always 100."). 2 to 4 concrete, oddly specific numbers a minute.
- Second person, present tense ("You close your fist. Everything stops."). The hero has a short name only other characters say. Side characters: 1 to 2 syllable invented names, each with one trait and one prop.
- File format: one sentence per line; `[Name] line` = a character speaks (tag never spoken); `(beat 2s)` = a real silence of that length (31 to 33 short beats of 2 to 4 s per 8 minutes, 2 to 3 long ones of 8 to 14 s at climaxes, a 3 s tail on the end card). Numbers are written as words for the voice and shown as digits on screen.
- Devices: one running counter; prediction tags with percentages; corner time and place labels; Plus / Minus / The catch? / The price? sections; plant and payoff callbacks (at least 3, the strongest in the last 20 %); one news chyron; phone UI for every message; one real fact per section; one side character with a catchphrase; the end question (12 to 21 words, starting 8 to 11 s before the end).
- Storyboard before code: one row per shot with the spoken words, type, literal picture, place + framing, who does what on which word, faces, graphic and its word, camera, transition, sound. Picture mix per 100 shots: 32 inserts (hands, props, screens), 23 face close-ups, 15 one-person acting, 8 two-person, 8 wides, 8 full-frame graphics, 3 title cards, 2 split screens. Word-free shots are 22 to 45 % of all shots. Hook: 7 to 11 shots in the first 15 s.
- Never: self-harm, real people, real brands or channels, any notice that the voice is synthetic.
