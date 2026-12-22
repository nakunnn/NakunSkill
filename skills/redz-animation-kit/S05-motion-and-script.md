# S05 detail — motion law, shot sizes, pacing and investigation script

Full motion/script specification for `styles/S05-3d-reconstruction.md`. Open when planning shots, camera moves, investigation pacing, or writing/tagging an investigation script.

## Motion law

- **Everything eases** (smoothstep or easeInOutCubic). A push or dolly lasts at least 2.5 s, an orbit at least 4 s, hold at least 1.5 s before and after a big move. At most 20 deg/s (8 in close-ups), at most 0.25 x subject distance per second, no speed jump over 50 % of peak within 0.2 s, one continuous move per shot. Handheld only if declared: 0.25 deg under 1.5 Hz.
- **Paths:** anything travelling follows one CatmullRom curve sampled by arc length; the drawn route line samples the same curve. Real speeds: walking 1 to 1.4 m/s, ferry about 6 m/s, airliner climb about 77 m/s, a bird 15 m/s. Aircraft pitch at most 15 deg (divide out the altitude exaggeration), bank at most 25 deg from smoothed curvature. A following camera tracks position after the subject moved, with a fixed offset, never its heading.
- **Nothing pops:** objects leave the frame, hide inside an effect, or fade with a cause. Never switch visibility on screen.
- **Shot sizes** (person: share of body; object: share of frame height; vertical FOV in deg):

| Size | Person | Object fill | FOV |
|---|---|---|---|
| EWS (establishing) | ~8 % of frame height, high angle | 0.10 | 40 |
| WS | full body ~45 % | 0.35 | 34 |
| FS | full body ~80 % | 0.55 | 32 |
| MFS | knees up | 0.68 | 30 |
| MS | waist up | 0.80 | 30 |
| MCU | chest up | 0.92 | 28 |
| CU | head and shoulders | 1.10 | 26 |
| ECU | face, a hand, a detail | 2.20 | 22 |

  Angles: eye, low (-18 deg), worm (-40), high (+30), overhead (+60), top-down (90), profile (side 90), dutch (roll 10). Default side offset 20 deg for people, 30 for objects. Headroom: top of head at least 6 % of frame height below the top edge, FS to CU.
- **Move catalogue** (defaults): static; dutch roll 10 deg; two-shot with 4 % creep; over-the-shoulder at MCU; pan 18 deg onto the subject (reveal: from 40 deg away); tilt down from 22 deg above; zoom one size (FOV only); slow zoom 15 % of FOV over 7 s; dolly zoom pulling back 1.8x; rack focus; dolly in/out one size; creep 8 % closer over 6 s; truck 1.2 m; parallax slide; push through an opening; track side-on with 6 % look room; follow / lead; steadicam with 1.5 cm bob; orbit 60 to 90 deg; arc up to 30 deg (default 24); turntable 360 deg in 34 s or more; crane up/down one size; crane reveal to EWS; boom over to top-down; flyover at 12 % of the map extent looking 38 deg down; drone rise to EWS; top-down descend whole region to 30 % with a 25 deg turn; aerial orbit 45 deg; satellite zoom straight down, start at least 3x the end height. Snap moves only across a cut on motion: whip pan 70 deg in 0.45 s, crash zoom two sizes in 0.35 s.
- **On the words:** push on the word that matters, pull out on aftermath, crane up to close a chapter, satellite zoom on "where". Every event lands on its word (word times from K3). Investigation: the cut lands 0.04 s before its word, inserts lead by 0.15 to 0.7 s, highlighter wipes lead by 0.4 s and take 0.7 s, labels unscramble in 0.4 s and finish within 0.6 s.
- **Investigation pacing:** about 16 to 18 cuts/min (median 2.3 s); cold open and montages 40 to 60/min; archive bursts ~1.2 s; dialogue ~3 s; grid or quote explanations 8 to 40 s holds. Burst then hold: 3 to 12 cuts under a second, then a 3 to 19 s hold. List items 0.6 to 0.8 s each. Keyboard stutter: three 0.65 s typing close-ups. Black and chapter cards only inside narration pauses. Never shorter than the read time.
- **Banned:** cross-dissolves between 3D scenes, linear starts, two moves with a dead stop between, a push under 2.5 s, camera inside geometry, random camera shake.

### Investigation script structure (12 min master, about 1,770 words; scale by target words / 1,770)

| # | Beat | Words | What it does |
|---|---|---|---|
| 1 | Cold open | 95 | "It's [Month Year], [detail]." The peak moment; stakes by 0:30 |
| 2 | Inversion + list | 85 | Not who you think; three things they did |
| 3 | Title sting | 0 | 0.3 to 0.8 s cuts, black frame, 8 s title |
| 4 | Setup A | 200 | Origin, the habit; plant object 1 |
| 5 | First set piece | 205 | First time it works, step by step |
| 6 | Escalation | 170 | Bigger goal, partner; plant object 2 |
| 7 | Plant + foreshadow | 110 | Precaution; foreshadow line, flash-forward, break 4 s |
| 8 | Context hinge | 205 | Wider world; withheld identity revealed |
| 9 | Setup B | 95 | Second protagonist (rival, reporter) |
| 10 | Climax (starts ~63 %) | 245 | Reuses the cold open's words and shots |
| 11 | Hubris / the turn | 95 | The planted object decides it |
| 12 | Outcome (~83 %) | 140 | 4 to 8 word sentences, break 8 to 12 s |
| 13 | Aftermath | 65 | Past tense from here |
| 14 | Coda (last ~5 %) | 60 | Moral, dated big number, one line to the viewer |

Under 4 minutes: cold open 15 %, setup 15 %, central event 20 %, break 2 s, turn 20 %, reveal 15 %, aftermath + coda 15 %. Rules: historical present (past only in the aftermath); median sentence 12 words, none over 35, micro-beats end on a 2 to 5 word punch; a hard fact every ~8 s; first mention "[role], [name]"; at most 2 numbers per sentence, the big one last; each chapter opens with a date and a place; no hype words. Each sentence starts with one visual tag, not read aloud: `[MANNEQUIN] [PHOTO name] [DOC] [HEADLINE] [UI] [GRID] [BOARD] [PLACE+DATE] [STOCK] [ARCHIVE] [SIDEVIEW] [MAP] [QUOTE: name] [CHAPTER: title] [LIST] [BREAK Ns]`; the shot list is built from them.
