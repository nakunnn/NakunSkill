# S15 detail: known traps and ship check

Detail for `styles/S15-roblox-story-shorts.md`: the full known-traps table and pre-ship checklist. Open when a frame looks wrong and before rendering/shipping.

### Known traps

| What went wrong | Do this instead |
|---|---|
| One avatar walked to a new location and slid across the cut, visible through walls | One avatar per character per location; hide it outside its time window |
| Locations built side by side leaked into each other's shots and light | Build locations at least 300 u apart on x and switch the whole light rig at every cut between them |
| The camera sat inside a wall, a prop or a car pillar | Test the camera position against every prop's box on each shot's first and last frame; move it before rendering |
| A character's face was hidden behind a chair back or another person | Raycast from the camera to the face centre; anything hit first is a HIDDEN finding to fix |
| Close-ups showed the back of the head | Put the camera on the face side of the character (in front, +z of its facing), 4.4 u away at head height |
| Static shots felt dead next to the references | Every shot moves: auto push-in of 12 to 30 %, a 12 % punch under 1 s, every 5th pulls out |
| Signs and labels collided with the captions | Keep the top 22 % of the frame free of any sign, label or title |
| The last shot was a wide of a tiny figure and the payoff fell flat | End on a big face or the gag filling the frame; tiny characters get a camera at their own size |
| Unseeded randomness gave a different frame on every render | Use a seeded PRNG for crowds, looks and puffs; the same t must give the same frame |
| Face decals flickered or showed dark fringes at distance | Polygon offset -2 on the face material, premultiplied alpha, mipmaps and max anisotropy; no semi-transparent grey leftovers in the drawings |
| Faces drawn with uneven weights looked like they came from different sets | One line weight family: brows 12, outlines 10, mouths 12 px at 512; same eye grid on every expression |
| Extras stood inside furniture or each other | Place crowds with a minimum 1.5 u spacing and test each against prop footprints |
| A sitting avatar's legs sank into the chair | Sit keys keep legs forward with the body 0.5 u down; seat heights about 1.5 u; check every seated still |
| Booms on every line stopped being funny | 5 to 10 booms per short, only on punchlines, at the word end + 0.05 s; one bass drop at most |
| A riser started on the twist instead of building to it | Align a riser's END to the twist moment (start = twist time - its length) |
| Shots longer than 2 s with one pose dragged | Split into 0.3 to 2.0 s shots; a longer shot only for one continuous action |

### Ship check

- [ ] 1080x1920, 30 fps, duration = last word end + about 0.5 s
- [ ] 25 to 45 shots for 30 to 50 s; no shot over 2.0 s unless it is one continuous action; median near 1.15 s
- [ ] Every cut lands on a word start (within 2 frames)
- [ ] Middle frame of every shot: subject in frame (head centre inside x 0.08 to 0.92, y 0.25 to 0.95), face readable, right location lit
- [ ] Clip check clean: no CAM, CUT or HIDDEN finding; no CLIP of 0.4 u or more
- [ ] No shot has a static camera (frame-to-frame camera position changes on every shot)
- [ ] Captions: 66 px white with a 12 px dark outline at 22 % of the height, at most 7 words, matching the spoken words
- [ ] Nothing but captions in the top 22 % of the frame
- [ ] The hero's face changes on most beats; each face matches the beat (shocked on reveals, sob on loss, smug on schemes)
- [ ] Every face, character, sign and prop is original; no platform logos, catalogue faces or real brand names anywhere
- [ ] 5 to 10 booms, each on a punchline word end; risers end on the twist; every effect has a visible event
- [ ] The final shot is a big readable face or gag, not a tiny wide
- [ ] Final mix about -14 LUFS, voice clear over effects, true peak below -1 dBTP
