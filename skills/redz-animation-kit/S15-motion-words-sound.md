# S15 detail: motion, words and sound

Detail for `styles/S15-roblox-story-shorts.md`: exact pose parameters, caption chunking, SFX categories and gains, and script shape.

### Motion law

- Poses are named body states blended over 0.22 s (smoothstep): idle (arms swaying +-0.04 rad at 1.7 rad/s, head +-0.04), talk (one arm gesturing at 2 to 3 rad/s), walk (arms and legs swing +-0.8 rad at 1.6 steps a second, body bob 0.05 u), run (+-1.15 rad at 2.4 a second, forward lean 0.12 rad, bob 0.1 u), jump (both arms straight up, -2.9 rad), point (one arm forward -1.55 rad), arms up, wave (forearm swinging at 9 rad/s), sit (legs forward 90 deg, body down 0.5 u; on the floor down 1.5 u), crouch, lie, faint (tips over in 0.45 s), fall and flail (fast limb shakes at 8 to 13 rad/s), hug, cry (arms to the face, a 14 Hz shudder), shove (arms out in 0.18 s), scared (arms up, a fast tremble), shrug, facepalm, float, sleep.
- Turns: body yaw eases over the last 0.35 s before its key; head pitch and yaw over 0.3 s.
- Walks are position keys on the floor with the walk pose; arrive, then switch to idle. Feet do not need IK (the look is toy-like) but the body must not drift through furniture.
- The camera never stops: a shot with no explicit move gets an automatic dolly toward its look point of 17.5 % of the camera-to-subject distance per second of shot, clamped to 12 to 30 %, ease in-out. Shots under 1.0 s get a fixed 12 % ease-out "punch". Every 5th automatic shot pulls OUT instead of in. A small float of 1.2 % of the distance sideways and vertically, a different direction each shot. Measured on reference shorts: 81 % push-ins, 3 % static.
- Explicit moves only for a deliberate beat: a pull-out reveal, a low-angle hero rise, a whip (0.16 s). Shake: amplitude 0.3 u decaying over 0.45 s, only on impacts. Handheld drift 0.06 u only for a creepy beat.
- Shot types: close-up (camera 4.4 u in front of the face at head height 4.6), medium (8 to 10 u away at height 4), wide (15 to 25 u, height 6 to 9), over-the-shoulder (behind one head, 1 u to the side), low angle (height 1 to 2 looking up). The camera always sits on the face side of the character it is about.
- Literal staging: every noun and verb gets its own picture. "You sneeze" = the sneeze close-up; "and land in the cafeteria" = a wide of the cafeteria with a puff and the avatar appearing.
- Banned: a camera inside a wall, a prop or a car; a static camera; the last shot being a wide of a tiny figure (the payoff is big: a face or the gag filling the frame).

### Words on screen

- Captions: Nunito Black (900) or any similar rounded open-licence font, 66 px, white #ffffff fill, #141414 stroke 12 px with round joins, a drop shadow rgba(0,0,0,0.55) blur 10 offset y 5 px. Centred at 22 % of the frame height, max width 80 %, line height 1.08, balanced two-line wrap when a chunk is wider than 42 % of the frame.
- Chunking: up to 7 words (typical 3 to 5); break at punctuation once a chunk has 2 or more words, after any sentence end, and at any gap over 0.45 s. A caption holds to the next one's start, at most 0.7 s after its last word. Optional: one emphasis word per sentence in ALL CAPS.
- Captions follow the spoken words exactly (from `words.json`), sentence case, no highlight colour.
- Labels and floating counters (e.g. "x3" over a head, a money counter) are white rounded text with the same stroke, placed below 25 % of the height and never over a face.
- No title cards; the first spoken line is the hook.

### Sound

- Narrator: one bright, fast, deadpan storyteller voice, about 170 to 190 wpm (my estimate), with dead air removed (no pause longer than about 0.3 s except before a punchline). Characters rarely speak; when they do, the narrator voices the quote.
- The star sound: a deep cartoon boom (about 1.3 s) on each punchline, placed at the end of the punchline word or 0.05 s after, 5 to 10 per short. A heavier bass drop on the single biggest twist, at most once.
- Categories and gains (relative to the boom at 0 dB): meme stingers -6 to -10 dB (a bonk for a hit on the head, a "huh" for confusion, a ding for an idea, a wrong buzzer for a fail, a success chime, a coin sound for money, a bell for a notification); pops -6 dB (things appear or vanish, alternate 3 variants; a small UI ping -10 dB); whooshes -8 to -10 dB (fast camera move, quick cut, big body move or fall, a reverse whoosh that swells INTO a cut, cloth swings for grabs, a slow glide, a power whoosh for flying); impacts -6 to -10 dB (body hits floor, punch, small bump, heavy landing or door slam, a cinematic hit, a crash, breaking glass); risers -10 to -11 dB, 2.6 to 3.9 s long, placed so they END on the twist; fx -9 to -10 dB (glitch for teleport, sparkle for clean or magic, camera shutter, explosion, dizzy spin, slurp for eating).
- Built-in cue names cover the basics (`pop`, `whoosh`, `thud`, `ding`, `riser`, `click`, `tick`, `blip`); for the boom, the bonk and the rest use CC0 sound files saved in the project's assets folder, or synthesize them (a boom = a 45 to 60 Hz sine with a fast pitch drop and 1.2 s decay plus a short noise click).
- Music: an optional light, bouncy bed far under the voice (the mix ducks it); many shorts run with effects only. Loudness about -14 LUFS (K5).
- Script shape (30 to 50 s, about 90 to 150 words): hook line with the rule ("In this world, every time you X, Y happens."), 3 to 5 escalating examples each with a punchline, a twist that turns the rule on the hero, a payoff line. One sentence per beat; 2 to 4 beats per sentence on screen.
