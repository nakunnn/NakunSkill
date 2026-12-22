# S06 traps and ship check (detail)

Full known-traps table and pre-ship checklist for `styles/S06-low-poly-shorts.md`.

### Known traps

| What went wrong | Do this instead |
|---|---|
| The low-res render target had no depth buffer: hair drew over faces, far walls over people | Always create the target with a depth buffer |
| Moody people became black silhouettes | The warm key must aim at the current subject every shot; a keyframed camera must still tell the light who the subject is |
| Bloom ate white table tops, paper and walls in Moody | Keep every non-light surface under 0.8 brightness; tint paper and sheets cream `#efe6d2` or grey; glow only lamps, screens, neon |
| A white flash on every lightning bolt strobed for 1 to 2 s | One flash, about 0.1 s (2 to 3 frames), peaking at 70% white, never full white |
| Heads rendered black on the character pack bodies | The base mesh stores a mask in vertex colours: switch vertex colours off on those materials |
| Hair and beards came out turned 180 deg after rebinding with a generic helper | Bind attachments to the body's own skeleton with its own inverse bind matrices, then check one close-up |
| Chairs placed with yaw + 180 deg: every seated person's shins went through the chair back | A chair has the same yaw as its sitter and faces its table; check one still before copying a seating helper |
| A rug scaled uniformly to 5.5 m became an 18 cm slab and feet sank into it | Scale rugs in width only with a fixed 1 to 2 cm height, or use a floor texture |
| A seat block 0.5 m deep under a sitter swallowed the calves | Seat depth about 0.34 m, top at 0.45 m, front edge at the knees |
| A briefcase held 22 cm off the hand swung through the thigh on the walk | Hold props within 3.5 cm of the palm; hang bags close or use a smaller one |
| A sitting clip rotated onto the back for "asleep" put the legs in the air | Use proper lying clips; the lying clip floats about 0.42 m, so lower the root to surface minus 0.42 m |
| Gestures started during a walk were overridden when the walk ended in idle | Start gestures after the walk's end time |
| `lookAt` on a body facing away twisted the head about 180 deg | Turn the body toward the target (yaw = atan2(dx, dz)); use head turns only for under 70 deg |
| Two people side by side in 9:16 framed tiny | Stack two-shots along the camera axis (over the shoulder); stack objects vertically (a coin stack, not a row) |
| A tiny 4 m hill under a low camera filled the frame like a slab, and the world's edge showed | Wide low ground meshes (radius about 10 m, height scale 0.1) and the camera above the slope; haze the horizon |
| Labels ("7/7", names) sat on the hair and read as part of the head | Place labels beside or well above the head; never more than 20% over a face |
| Teal trees, salmon rocks and a skin-coloured top broke the look | Natural greens and greys outdoors (tint packs about 80% toward them), outfits that read as cloth |
| Captions at 67.5% height sat in the middle of a 16:9 picture | In 16:9 move captions to the lower band (82% height) and put panels beside the subject |
| Downloads from a public media archive left empty sound files after about 40 requests (rate limit), and "whoosh" searches returned spoken-word recordings | Prefer whole CC0 sound packs; check file sizes and titles; fetch in small batches |
| A quiet music track sat 33 dB under the voice and the level slider did nothing | Normalise any user music to -16 LUFS first, then apply the offset; measure voice-to-music while speaking |

### Ship check

- [ ] Internal render is 320 x 568 (Bright) or 270 x 480 (Moody), swapped for 16:9; upscale is bilinear, not nearest
- [ ] A crop at 300% of a test frame shows halos at edges and a red / blue fringe that grows toward the corners (Moody clearly, Bright faintly)
- [ ] Every clause has its own shot; shot count is 28 to 33 per minute (Bright) or 22 to 26 (Moody); no shot over 4 s without a travelling camera
- [ ] Frame 0 is a lit, moving picture of the hook; the last frame either matches frame 0 (loop) or is the punchline; nothing after the last word
- [ ] The camera position or FOV differs between the first and last frame of every shot
- [ ] Every person plays a fitting clip; no T-pose on any frame of the 12-frame sheet
- [ ] Three frames 0.1 s apart on each walk: planted foot moves under 3.5 cm; feet neither float over 5 cm nor sink
- [ ] No body part through furniture, other people (keep 0.6 m apart) or its own body; props within 3.5 cm of the palm
- [ ] Moody: subject never a silhouette; at least 23% of the frame near black; no white-out surface outside lamps and screens
- [ ] Bright: high median brightness, saturated primaries, no shadows, no grey haze on the subject
- [ ] Captions: correct font, size (46 / 50 px), colour, outline, height (67.5% / 75%, 82% in 16:9), 2 to 4 / 2 to 5 words, one line inside 90% width
- [ ] One callout or banner at a time, anchored to its object, at least 26 px tall, inside the frame, off faces and hair, out of the caption band, held 1.5 s
- [ ] Every number on screen equals the number in the voice; counts of people and objects match the words
- [ ] No red stamp verdicts, no notice about the voice, no real brands, logos or faces; all names invented
- [ ] Loudness -14 LUFS integrated (+-1), true peak at or below -2 dBTP; no music unless asked; SFX only on picture events
- [ ] The same frame rendered twice is identical (determinism)
- [ ] CC-BY credits (if any asset is not CC0) written into the description file
