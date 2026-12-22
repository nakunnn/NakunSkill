# S07 detail: motion, words, sound

Exact frame timings, camera beats, caption geometry and sound levels for S07. Main doc: `styles/S07-3d-cartoon-shorts-threejs.md`.

## Motion law

**Pose to pose.** A move takes 2 to 6 frames on outCubic with no overshoot, the body follows 3 frames later, then the body is dead still. Life in holds comes only from the camera, the face, blinks, lights and particles.

| Event | Lands at |
|---|---|
| Gesture | end pose reached 4 frames before the stressed word (3 to 5) |
| Face swap | fully on 2 frames before the stressed word (0 to 6 before, never more than 3 after) |
| Startle (jolt, hop) | the impact + 4 to 6 frames, never a word |
| Reaction to a touch / a finished reveal | 2 to 4 / 6 to 10 frames after |
| A number's object | ON its word (a counter lands exactly on the spoken value) |
| A concrete noun's picture | within 0 to 10 frames of the word |
| Camera move / reaction push | within 3 frames of its word / 5 to 7 frames after the swap |

- One thing at a time: a gesture lands and holds 15+ frames before the next; the second arm starts about 10 frames after the first; back to rest over 8 frames. Gestures take 4 to 6 frames; arms out ("this big") 11.
- A new face on the subject about every 1.2 s; an emotional beat is a chain of 2 to 3 faces. A dry line gets a deadpan held 20 to 40 frames with a nod as the button (up 4 % of the head in 1 frame, down 6 % over 4, settle over 4).
- **Blinks:** most come free from swaps. A CU/MCU/MS subject whose face holds over 2 s gets seeded blinks every 1.5 to 4 s, 3 frames (lid 0.5, 1, 0.5); none in the 10 frames before a swap, none on shock, terror, asleep or dead faces, extras, or faces under 8 % of the width. Nervous: every 8 to 10 frames. Double blink (4 to 6 frames apart) buttons a deadpan ending.
- **Look:** pupils on what the character touches, wants or fears; head turns 5 frames, at most about 63 deg sideways and 20 up or down, beyond that turn the body (180 deg in 4 frames). In close shots move pupils, not the head, away from the lens.
- **Walks:** feet plant, start accelerates over 9 frames, stop eases over 7, body low just after each contact. Walk 5.5 frames a step at 1.42 m/s (stride 0.26); stroll 8.5 frames, 0.81 m/s; run 4 frames, 3.45 m/s; sneak 10 frames, 0.54 m/s. Start 0.3 s before the shot for a mid-stride first frame. Never glide.
- **Sit:** dip 3, rise 5, descend 11, contact, hold 2, rebound 3, settle 5 frames. Stand: lean 4, hold 3, rise 8. **Jolt:** up in 2 frames, eyes pop 1 frame later, down over 11. **Hop:** 4-frame squat, arc 0.32 m over 0.36 s, 3-frame landing squash. **Fall:** plank topple 90 deg quadIn over 24 frames, one bounce, stays down. Falling props: y = y0 - 4.9 t^2, spinning, ending on the impact frame.
- **Hands:** reach arrives in 4 frames; a press is 3 in, 1 cm push for 1 frame, 7 back; held props are parented to the grip point.

**Camera, every shot:** arrive moving (decelerating out of the dissolve over 0.7 to 1.2 s); live (creep 6 % of the distance per second after a 0.4 s ease-in, capped at 35 %, plus a wander of 0.4 % of the distance at 0.35 Hz); leave accelerating (cubic ease-in over the last 0.6 to 1.0 s, peak speed on the dissolve's middle frame).

| Beat | Move |
|---|---|
| a reaction | push +6 to 13 % over 19 frames, sine |
| a punchline | gag punch-in +15 % (MCU to CU) over 12 frames, ENDING on the swap frame |
| a big move lands / an impact | bump +2.4 % over 9 frames / flinch, pull back 12 % over 9 |
| "the whole street" | reveal pull-out CU to WS over 1.0 to 1.6 s, starting 0.55 s before the place word |
| next subject, same set | whip 12 to 16 frames, or a re-aim of 18 frames cubic-out |
| going inside a thing | fly-through: the door opens AHEAD of the lens, inCubic, then a zoom transition |
| full stop | at most 2 per short, each under 1 s |

A creep on a close-up pushes the head down toward the caption band: check every shot's last frame.

**Shot planner.** New sentence = new shot, its transition starting 0 to 3 frames before the first word; a clause inside it = a beat (a move, a swap, a prop pop, a light change). 2 to 4 beats per shot. Frame 1 is mid-action; the hook pays off by 2 to 3 s. Framings: CU for reactions and gags, MCU the default delivery, MS for hands and two-shots, MWS/WS for walks and sets, EWS/aerial for "where", top-down for tables, POV (the hero's hands at the bottom) for "you see". One analogy built as a real place per short; the last shot loops into the first or bookends it.

**The five allowed hard cuts:** match on action; the same prop filling both shots; the end of a rush from outside to inside (or out of a zoom-through hole); under a 3 to 4 frame white flash; one quick jump in the same set (once).

**Light is a beat:** an alarm turns the world red over 3 to 6 frames on its word; going deeper cools the key over 1 s; a day passing slides sunset to night over 0.6 s.

**Banned:** static shots beyond the 2 stops, shake, idle breathing, lip-sync to the narrator, 2D panels over a character shot, rubber stamps and red verdict plaques, any notice that the voice is synthetic, smiles in a death or disaster beat (effort, fear, grief; the comedy stays in the objects).

## Words on screen

- Inter ExtraBold 800 (or similar), white #ffffff, 72 px at 1080x1920, 86 px at 1920x1080.
- Black #000000 outer stroke 0.2 x size (14 px), round joins; a thin white stroke 0.055 x size on top; shadow rgba(0,0,0,0.45), blur 0.18 x size, offset down 0.06 x size.
- Centred; middle at 70.5 % of the height (9:16) or 80 % (16:9). The band 66 to 76 % of the height, 20 to 80 % of the width, never holds a face, eyes or key prop.
- 1 to 2 words, max 15 characters; a short function word ("a", "the", "to") glues to the next; break at sentence ends and commas.
- On 3 frames before the first word, swapped instantly (no animation), held to the next caption if the gap is under 0.7 s, else cleared 0.35 s after the last word. No highlight colour: emphasis comes from the face and the picture. Drawn over transitions too.
- In-world signs: 4 words or fewer, dark text on a light board, labels fade in over 3 to 6 frames.

## Sound

- Narrator: warm, dry, a little mischievous, about 215 words a minute (205 to 240), 125 to 160 words for 35 to 45 s; pauses 0.2 s at sentence ends, 0.18 s at commas, never over 0.3 s; one 0.5 s beat per short, filled with an effect. The hero never speaks.
- SFX only on visible events: 3 to 5 in the first 5 to 8 s, then one every 3 to 5 s (12 to 20 a minute). Under the voice: impacts about 10 LU, pops and whooshes 15, foley 16, landing dings 20, UI ticks 22.
- Built-in cue names map well: `pop` (a prop appears), `thud` (landings), `whoosh` (real camera rushes, throws, whips, zooms), `click` (buttons), `tick` (under a rolling counter), `ding` (a counter lands), `blip` (screens), `riser` (rare build into a reveal). Splashes, coins, doors, glass: CC0 files in `assets/`.
- No music by default; if asked, a bed about 18 LU under the voice, constant. Final mix about -14 LUFS.
