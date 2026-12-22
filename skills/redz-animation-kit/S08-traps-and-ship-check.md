# S08 detail: known traps and ship check

Full known-traps table and full pre-ship checklist. Main doc: `styles/S08-3d-cartoon-shorts-blender.md`.

### Known traps

| What went wrong | Do this instead |
|---|---|
| Legs through chair seats in most seated shots; bodies "sunk" by hand offsets | Ray-find the seat top, hips ON it, knees 6 cm past the edge; contact check every render |
| Seated characters as tall as standing ones | Seats 0.30 to 0.36 m for 0.42 m legs (0.45 m lifts hips to standing height) |
| Sitter sank 40 cm into a cushion | `view_layer.update()` before rays or bounds in the script that built the seat |
| Faces read stamped and dead | 15 to 20 deg head yaw plus 3 to 6 deg roll in every shot |
| Faces grey under night light | 16 W shadowless cool point riding the head pivot, window side |
| Hair rendered salmon under a warm key | Darker bases: #2e180b, not #5c2c0f; #7a3f20, not #c4642a |
| Ink 0.4 to 6 mm thick on one squashed sphere | No object scale on outlined meshes: apply scale into the mesh |
| Outlines vanished on big objects, spiked on thin ones | 9 to 10 mm on parts over 2 m, ~2 % of width on props, none on thin strips, glass, glows |
| Light-power tweaks changed nothing | The cel lift compresses light: change bases and the key; fills at ~40 % of the key so shapes survive |
| Shadows silently missing at full size | Shadow pool 1024 MB, decorative lights shadow off, search logs for "Shadow buffer full" |
| GI switched on for richer light did nothing | Materials end in Emission: GI off, AO inside the material |
| Nights unreadable on a phone | Blue-violet and bright: moon 2.2 to 4.2, fills 1600 to 5200 W, world 0.6 to 0.9 |
| Camera ended inside a door leaf, cabinet or head | Check camera spots against furniture and cast, not only walls; bend flights through a waypoint |
| A 358-degree spin smear mid-pan | Unwrap rotation keys across +-180 deg |
| Fast flights smeared to pure blur at shutter 0.5 | Shutter 0.3; 0.08 keyed only on whip frames |
| "The camera passes through him" | No long-to-wide lens blend during a blurred flight: change lens in a hold |
| Lines spoken during flights were lost | Land 0 to 3 frames before the word; 0.3 s hold minimum between flights |
| f/1.4 close-ups turned dense sets to mush | Never under f/1.9; f/2.4 in dressed sets |
| Framing maths from a 36 mm habit missed | Sensor is 24 mm VERTICAL; render, measure the head, correct aims 0.1 to 0.16 m |
| 8 to 10 Blenders on one 16 GB card: 90 s a frame | At most 4 Blender processes, including the MCP one |

### Ship check

- [ ] Cast lineup render looked at: every head near-white, brows above the hairline, glasses as open rings, no costume part inside a body.
- [ ] Each set's widest framing: no hole, no bare world colour, key light with a shape, no flat untextured area bigger than a sheet of paper.
- [ ] Contact check prints clean on every shot: no limb point more than 8 mm inside a solid, no sitter more than 5 cm above or 3.5 cm into a seat.
- [ ] Every framing arrives 0 to 3 frames before its word; no spoken beat during a flight; hold of at least 0.3 s between flights.
- [ ] Framings per 10 s between 4.5 and 5.5 (count / seconds x 10); median flight 16 to 20 authored frames.
- [ ] Every face the shot is about is readable, lit, turned 15 to 20 deg, and changes on its word.
- [ ] Quoted lines lip-synced from first word start to last word end; the mouth never shut mid-line.
- [ ] 4 to 6 consecutive frames checked at every walk, sit, gesture and flight: no smear, no spin, nothing through the lens.
- [ ] Log of every final render contains no "Traceback" and no "Shadow buffer full".
- [ ] Graded frames sampled every 20 frames: luminance ~111 to 151, saturation ~90 to 136, contrast ~44 to 66 (0 to 255), nights bright, colours not washed.
- [ ] Every shot boundary of the assembled film stepped frame by frame: dissolves 8 to 12 frames, no magenta or frozen pad frames.
- [ ] Captions: 1 to 3 words, 74 px, at 70 % (9:16) or 82 % (16:9) height, every caption on screen while its words are spoken.
- [ ] Mix about -14 LUFS, voice clear over SFX; final file 1080x1920 (or 1920x1080), 30 fps, length = last word + ~1.2 s.
- [ ] All names, signs and characters original; no logos, real people, stamp overlays or AI-voice notice; watched once at full speed.

