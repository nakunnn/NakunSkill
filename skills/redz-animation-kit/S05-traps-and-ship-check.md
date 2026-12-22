# S05 detail — known traps and ship check

Full failure table and pre-ship checklist for `styles/S05-3d-reconstruction.md`. Open when a frame looks wrong and before rendering/shipping.

## Known traps

| What went wrong | Do this instead |
|---|---|
| Bright look washed out: white on near-white, thick fog | Room #dadad6 (not lighter), stronger key, fog past 50 m; values step: white figure, grey seat, darker floor |
| Heavy post (bloom, colour fringe, vignette, contrast curve, strong DOF) made the bright look harsh | Vignette at most 0.07, grain at most 0.015, no bloom or fringe; depth comes from AO and the key only |
| Dark look taken as underexposure: shots where nothing could be seen | Relight, do not brighten in post: three-point rig plus a practical and a wall pool; frame mean luma at least 45, under 35 % crushed |
| Floors flickered: three planes 1 to 3 mm apart and a 4000-unit far plane | One floor per space, paint runners into its texture, set near/far per scene; anything on a surface at least 1 cm proud |
| City shimmered from the air | Render 2x and average down; snap the shadow box to whole shadow-map texels when the key follows a subject |
| A dark slab appeared in the middle of a map, only with AO on | The AO normal pass drew `scene.background` as a quad at the origin; clear the background during override passes |
| A 1940 map showed modern roads and two later bridges | Period rule: list only layers that existed; strip land thinner than about 40 m from coastline and elevation |
| Downloaded scan stood tilted 24 deg; a docked part floated off its partner | Find the true symmetry axis and turn it to up; find contact points by raycast, never bounding boxes; use precise boxes for rescale |
| Hands were blobs aimed by fixed angles; a carried painting floated with arms unattached; walkers slid | Palm, finger block and thumb; IK to grip points (wrist within 2 cm), prop parented to the hand, a matching carry clip; walkers at the clip's measured foot speed |
| Three bodies in a 2.4 m cabin passed through each other and the console, and stills review missed it | Plan positions in numbers (0.95 m between swinging arms), use a cutaway with the camera outside, run a capsule collision check every 0.1 s |
| Cards held 0.7 s, decode text still scrambled at the cut, an abrupt push | Hold 1.5 s after settling (+0.3 s per word over 5), decode within 0.6 s, pushes at least 2.5 s |
| Red stamps, an on-screen synthetic-voice notice, and unrequested sound effects | Banned in every look: show the real document with a highlight; investigation sound is voice plus music only |

## Ship check

- [ ] Every real place came from coordinates; map layers match the period; credit line for OSM (ODbL) and terrain tiles on screen and in the description
- [ ] Every downloaded model and photo has licence CC0 / PD / CC-BY / CC-BY-SA recorded with author and page URL; no people downloaded
- [ ] Bright look: frame mean luma at least 90, under 2 % pixels at 250 or above, vignette 0.07 or less, grain 0.015 or less, no bloom
- [ ] Investigation look: every shot's start, middle and end has mean luma at least 45, under 35 % pixels below 16, subject at least 70 and 1.4x its surround
- [ ] Each investigation scene has a written key, fill, rim and practical; DOF never blurs the subject
- [ ] No coplanar surfaces under 1 cm apart; no flicker in 6 consecutive frames at every transition and fast move
- [ ] No body through a body or a solid in any 0.1 s sample of shots with people; nobody hidden or headless
- [ ] Every held prop: wrist within 2 cm of the grip, clipping at most 1 cm, checked on 3 stills 0.3 s apart at contact
- [ ] Walking feet slide 0 cm; seated soles on the floor; nobody frozen while the narration says they act
- [ ] Every camera move eased, pushes at least 2.5 s, under 20 deg/s (8 in close-ups), no stop-start
- [ ] No tag or card covers a subject; tags 40 px inside the frame (9:16: inside 190 px top, 400 px bottom, 60 px sides); never two tags in one place
- [ ] Every text held at least 1.5 s after it settles; no scramble unresolved at a cut; no coloured glow on text
- [ ] Investigation: cuts within 0.05 s before their word; black and chapter cards only inside narration gaps; about 16 shots per minute
- [ ] No red stamps or verdict plaques, no synthetic-voice notice; investigation mix has no effects the user did not supply
- [ ] Mix about -14 LUFS; final file is the right size and fps, and frames pulled from the encoded file match the previews

