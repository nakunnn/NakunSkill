# S15 detail: routes and code

Detail for `styles/S15-roblox-story-shorts.md`: Route 0 (shipped `roblox` engine, including the host-page workaround), Route A three.js steps and snippets, the clip check, Route B Blender MCP, and which route when. Open before any build.

### Route 0: the shipped engine

This style ships with its own engine: `roblox` (runtime in `engines/roblox/` of the engines folder, its own skill folder in `engine-skills/roblox-story-shorts/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in the main S15 file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new roblox my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `roblox` (block characters with face decals, 9:16 only). Sample: `samples/roblox`.

**It does not run on the host page.** This engine has its own contract (`boot(url)`, scene imports, `ready()`,
`renderAt(t)`), not the shot API the host page expects, and its `vendor/` has no `three.module.js`. So
`engine.mjs frame / check / render` stop with "Failed to fetch dynamically imported module ... engine.js".
What works today: the sample ships an `index.html` runner that defines `window.FILM` and `window.renderAt(t)`, so the
plain film tools render it, once the engine files sit in the project folder:
1. `node engine.mjs new roblox my-short`
2. copy `engines/roblox/{engine.js,models.js,faces,fonts,vendor,sfx,lib}` into `my-short/`, and copy
   `engines/lowpoly/vendor/three.module.js` (three r170) into `my-short/vendor/`
3. `node preview.mjs my-short --times 1.2,3.6` (stills) and `node render.mjs my-short --to 3` (video)

**project.json**
- `settings.format`: `portrait` only (the engine is fixed at 1080 x 1920). `end` = the video length; the runner uses it
  as `FILM.duration`. The engine itself has no other settings: the look is fixed (studs, Nunito captions at 22 % height).
- `scenes`: one or more files that import from `'../engine.js'`. Everything is declared at load time (set, avatars,
  keys, cams), then evaluated at time t. No `shot()`, no `cue()`: write times in seconds from `audio/timeline.json`.

**Read first (paths in the pack)**
1. `engine-skills/roblox-story-shorts/references/api.md` (the whole engine; `engine_api.md` is the same file)
2. `engine-skills/roblox-story-shorts/references/shots.md`, `references/PITFALLS.md`, `references/faces.md`
3. `engine-skills/roblox-story-shorts/examples/sneeze.scene.js` (technique only)

**App-only steps in the skill docs, and what to use instead**
- Captions: the docs use `captions('audio/clean.json')` (a word list `{ words: [{ word, start, end }] }`). With our
  timeline, fetch `../audio/timeline.json` in the scene and pass `captions(null, { words: [...] })` (see the sample).
- `render_frames`: `preview.mjs` with `--times` (full-size PNGs; there is no `--scale`).
- `check_layout` (CLIP / CUT / HIDDEN / CAM): no equivalent. Look at a still in the middle of every shot.
- `check_preview`: `render.mjs` and `preview.mjs` print page errors; an unknown set, prop or face shows there.
- Sound (`sfx()` in the scene, `audio/sfx.json`, `scripts/mix.py`): `sfx()` only records cues. Write `cues.json` with
  the same times and the engine's own files (for example `"sfx": "sfx/boom/vine_boom.wav"`) and run `mix.mjs`.
- `scripts/tighten.py`, `rbxaudio.py`: not needed; write the scene in the voice's own time.

**Limits hit**
- `rel(a, [dx, dy, dz])` cameras at 9 studs still frame one person in 9:16. For a two-shot use world points
  (`pos: [0, 4.6, 17], look: [0, 3.2, 2]`, fov 50) with the two people about 4 studs apart.
- A `label()` over a head lands in the caption zone (top 22 %): leave it out or keep heads low in the frame.

### Route A: three.js

1. `node TOOLS/new.mjs shoe-lies --size 1080x1920 --fps 30 --dur 40`. Put the voice in `audio/voice.wav`, then `node TOOLS/captions.mjs shoe-lies --audio audio/voice.wav --script script.txt --max-words 6` for `words.json` and `captions.json`. Set `FILM.duration` = last word end + 0.5 s.
2. Beat list at the top of `shots.js`: one beat per clause with start time (a word start from `words.json`), location, who, pose, face, camera type, prop, sound. 25 to 45 shots.
3. Renderer: `WebGLRenderer({ canvas: film, antialias: true })`, pixel ratio 1, `shadowMap.enabled = true` with `PCFSoftShadowMap`, `toneMapping = ACESFilmicToneMapping`, `toneMappingExposure` from the rig (1.05 day and indoor, 1.0 night), `outputColorSpace = SRGBColorSpace`.
4. Geometry: `RoundedBoxGeometry` from `three/addons/geometries/RoundedBoxGeometry.js` (segments 3), cached per size. All avatar parts `castShadow` and `receiveShadow`.
5. Avatar: build the Cast table in `S15-cast-faces-stages.md` as nested groups (root -> tilt group -> hips group at y 2 -> torso, arm pivots, leg pivots, neck -> head). A pose is a function of (t, time since the pose started) returning rotations for both arms, both legs and the head plus body offsets; blend from the previous pose over 0.22 s (snippet 1).
6. Faces: one 512x512 canvas per expression, drawn once at load (snippet 2), wrapped in a `CanvasTexture` with `anisotropy = renderer.capabilities.getMaxAnisotropy()`, mipmaps on, `premultiplyAlpha` on; the face plane material is `MeshStandardMaterial({ transparent: true, alphaTest: 0.01, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })`. Swap `material.map` on the face key.
7. Locations: functions that build each room or outdoor area at its x offset and return its light rig; at each cut set the hemisphere, sun (position = location centre + [12, 30, 16]), ambient, background and fog for the shot's location.
8. Camera: per shot `{ t0, pos, look, fov: 50 }` where pos and look may follow an avatar (head position + offset each frame). Apply the auto dolly (snippet 3) unless the shot has an explicit move. Run a camera-inside-geometry test at the shot's first and last frame.
9. Overlay: a 2D canvas over `#film` with the vignette (radial gradient, alpha 0.28), floating counters and labels, then the captions from `captions.json` on top. Load the caption font in `FILM.ready`.
10. Test: `node TOOLS/preview.mjs shoe-lies --t 2.0`, then `--sheet 12` (look at every shot's middle frame: subject in frame, face readable, nothing between camera and face, right room lit). Write `cues.json` (booms at punchline word ends + 0.05 s, pops, whooshes), then `node TOOLS/mix.mjs shoe-lies --voice audio/voice.wav --cues cues.json` (add `--music` if used) and `node TOOLS/render.mjs shoe-lies --audio out/mix.m4a`.

Snippet 1, the six-part avatar (my own code):

```js
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const std = (c, r = 0.6) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
function block(w, h, d, r, mat, y, parent) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat);
  m.position.y = y; m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
export function avatar({ skin = '#f2c99b', shirt = '#2b62d9', pants = '#1d1f2a', sleeve = 0.8 } = {}) {
  const root = new THREE.Group(), hips = new THREE.Group(); hips.position.y = 2; root.add(hips);
  block(2, 2, 1, 0.1, std(shirt), 1, hips);                         // torso
  const J = {};
  for (const [k, x] of [['la', 1.5], ['ra', -1.5]]) {               // arms hang from the shoulder
    const g = new THREE.Group(); g.position.set(x, 1.5, 0); hips.add(g); J[k] = g;
    if (sleeve > 0) block(1, sleeve, 1, 0.08, std(shirt), 0.5 - sleeve / 2, g);
    block(0.98, 2 - sleeve, 0.98, 0.08, std(skin, 0.5), 0.5 - sleeve - (2 - sleeve) / 2, g);
  }
  for (const [k, x] of [['ll', 0.5], ['rl', -0.5]]) {               // legs hang from the hips
    const g = new THREE.Group(); g.position.x = x; hips.add(g); J[k] = g;
    block(1, 2, 1, 0.08, std(pants), -1, g);
  }
  const neck = new THREE.Group(); neck.position.y = 2; hips.add(neck); J.hd = neck;
  const head = new THREE.Group(); head.position.y = 0.62; neck.add(head);
  block(1.25, 1.2, 1.2, 0.3, std(skin, 0.5), -0.6, head);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.08), FACE_MAT());   // see step 6
  face.position.set(0, -0.62, 0.606); head.add(face);
  return { root, hips, J, face };
}
```

Snippet 2, one face drawn in code (the "scared" row):

```js
function drawScared(g) {                     // g = 2D context of a 512x512 canvas
  g.clearRect(0, 0, 512, 512); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = g.fillStyle = '#111';
  for (const [x, s] of [[176, -1], [336, 1]]) {
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x, 210, 50, 0, 7); g.fill();
    g.lineWidth = 10; g.stroke();                                   // eye outline
    g.fillStyle = '#111'; g.beginPath(); g.arc(x + 22, 216, 16, 0, 7); g.fill();   // pupils glance right
    g.lineWidth = 12; g.beginPath();                                // worried brow: inner end up
    g.moveTo(x + s * 55, 140); g.lineTo(x - s * 25, 112); g.stroke();
  }
  g.lineWidth = 12; g.beginPath(); g.moveTo(186, 365);              // wavy mouth, 3 waves over 140 px
  for (let i = 1; i <= 6; i++) g.quadraticCurveTo(186 + i * 23.3 - 11.7, 365 + (i % 2 ? -14 : 14), 186 + i * 23.3, 365);
  g.stroke();
  g.fillStyle = '#7fc8ff'; g.beginPath();                           // sweat drop at the top right
  g.moveTo(420, 120); g.quadraticCurveTo(445, 165, 420, 180); g.quadraticCurveTo(395, 165, 420, 120); g.fill();
}
```

Snippet 3, the automatic camera move:

```js
// shot = { t0, t1, pos: Vector3, look: Vector3 }, index i; numbers from the Motion law
function autoDolly(shot, i, autoCount, t, pos, look) {
  const len = Math.max(0.05, shot.t1 - shot.t0), u = Math.min(1, Math.max(0, (t - shot.t0) / len));
  const punch = len < 1.0, out = !punch && autoCount % 5 === 0;
  const amt = punch ? 0.12 : Math.min(0.30, Math.max(0.12, 0.175 * len));
  const k = punch ? 1 - (1 - u) ** 2 : (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2);
  const dir = look.clone().sub(pos), d = dir.length(); dir.normalize();
  pos.addScaledVector(dir, d * amt * (out ? 1 - k : k));
  const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
  const ph = i * 2.399;                                             // a different float per shot
  pos.addScaledVector(side, d * 0.012 * Math.sin(ph) * (u - 0.5) * 2);
  pos.y += d * 0.012 * Math.cos(ph) * 0.5 * Math.sin(u * Math.PI);
}
```

**Clip check (write it into the page as a debug function, run it on each shot's middle frame):** collect the world bounding boxes of every non-avatar mesh. CAM = the camera position inside any box (shrunk 0.05 u). CLIP = an avatar's torso or head box overlapping a prop box by 0.4 u or more on all three axes. CUT = the subject's head centre projects outside x 0.08 to 0.92 or y 0.25 to 0.95 of the frame. HIDDEN = a ray from the camera to the face centre hits a non-avatar mesh first. Fix every CAM, CUT and HIDDEN, and every CLIP of 0.4 u or more.

### Route B: Blender MCP

Blender is a good fit for this look (bevelled boxes, a sun and a sky, clean EEVEE renders), but the 40 word-timed cuts and the captions are more work there. Recipe:

1. `scene.render.engine = 'BLENDER_EEVEE_NEXT'` (or `BLENDER_EEVEE`: check the name in your version), 1080x1920, fps 30. Colour management: view transform AgX (Blender 4.x; Filmic on older versions), look "Medium High Contrast", for the ACES-like toy look; switch to Standard if the shirt colours must match hex exactly. Shadows on, soft shadows on, light threshold 0.01.
2. Units: 1 Blender unit = 1 u. Avatar: cubes with a Bevel modifier (width 0.08 limbs, 0.1 torso, 0.3 head, segments 3), sizes and pivots from the Cast table in `S15-cast-faces-stages.md` (set each limb's origin to its shoulder or hip). Principled BSDF, roughness 0.5 skin / 0.6 cloth, metallic 0, base colours from the palettes in that file (enter hex in the colour picker).
3. Face: render each expression to a 512x512 PNG first (run the Route A face drawer once in the page and save the canvases into `assets/faces/`), then a 1.08 x 1.08 plane 0.606 in front of the head with an Image Texture (alpha blend mode "Alpha Clip" or "Dithered", threshold 0.01). One plane per expression, keyframing `hide_render` with CONSTANT interpolation, is the most reliable way to swap.
4. Lights (Blender units are watts and sun strength, so these are starting points tuned to look like the three.js rig): Sun strength 3.0, colour #fff6e8, angle 3 deg, rotation so it comes from [12, 30, 16]; world colour #dfeeff strength 0.8 for day (#5a6fb0, 0.3 at night); indoor ceiling Point lights 300 W #fff1d8, radius 0.5, at y 9; ceiling panels with Emission #ffffff strength 4.
5. Camera: `sensor_fit = 'VERTICAL'`, `sensor_height = 24`, `lens = 25.7` (50 deg vertical). Close-up: 4.4 u in front of the face at height 4.6, Track To constraint on an empty at the head. Animate the auto dolly with two keys per shot (start position, end position 12 to 30 % closer), Bezier ease in-out; keyframe camera cuts with CONSTANT interpolation, or use one camera per shot bound with timeline markers (`marker.camera = cam`).
6. Sets: build each location at x = 300 n; put the world colour per location on keyframes at the cuts (CONSTANT).
7. Vignette in the compositor: Ellipse Mask (width 0.9, height 0.9) -> Blur 300 px -> Mix Multiply with black at factor 0.28. Captions are better burned afterwards with the overlay page (K4): render the PNG sequence, then `node TOOLS/mix.mjs <project> --voice audio/voice.wav --cues cues.json --mux out/blender.mp4`.

```python
import bpy
s = bpy.context.scene
s.render.resolution_x, s.render.resolution_y, s.render.fps = 1080, 1920, 30
def part(name, size, loc, bevel, color, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    b = o.modifiers.new('bevel', 'BEVEL'); b.width = bevel; b.segments = 3
    m = bpy.data.materials.new(name + '_mat'); m.use_nodes = True
    r, g, bl = (int(color[i:i+2], 16) / 255 for i in (1, 3, 5))
    m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (r ** 2.2, g ** 2.2, bl ** 2.2, 1)
    m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.6
    o.data.materials.append(m); o.parent = parent; return o
# Blender is Z-up: the avatar's y (up) becomes Z here
torso = part('HERO_torso', (2, 1, 2), (0, 0, 3), 0.1, '#2b62d9')
head = part('HERO_head', (1.25, 1.2, 1.2), (0, 0, 4.62), 0.3, '#f2c99b', torso)
```

### Which route when

three.js is the better default: the auto dolly, word-timed cuts, face swaps and captions live in one script and render with one command, and the soft shadows and tone mapping already give the toy look. Use Blender when the short needs a big custom set you would rather model by hand (a whole block town, a vehicle chase) or nicer global light; keep faces as the same code-drawn PNGs and burn captions afterwards.
