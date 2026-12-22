# S05 detail — routes: recon engine, three.js, Blender MCP

Full build routes and code snippets for `styles/S05-3d-reconstruction.md`. Open before starting a build in any route, and when choosing between routes.

## Route 0: the shipped engine

This style ships with its own engine: `recon` (runtime in `engines/recon/` of the engines folder, its own skill folder in `engine-skills/recon-reconstruction/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, fonts and finishing passes described in the main style file are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new recon my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `recon` (3D reconstruction: matte clay sets and faceless mannequins, name tags on leader lines,
timecards, chapter titles). Sample: `samples/recon` (a tabletop scene: kit props + one mannequin, no map or model
downloads). Runs on the host page: `engine.mjs frame / sheet / check / render`.

**project.json settings that matter**
- `theme`: leave it out for the bright clay look (light grey room, high key); `"investigation"` for the dark look
  (near-black room, glossy mannequins, crimson accent, depth of field). The same scene renders in both.
- `format`: `landscape` (1920 x 1080) or `vertical` (1080 x 1920: keep overlays in the centre column, `OV_SAFE`).
- `quality.ss`: supersampling, 2 by default; `1` renders four times fewer pixels (the sample uses 1 for drafts).
- `figures`: per role body / finish / colour (`main`, `suspect`, `witness`, ...); `brand.color`; `badge` (corner tag).
- `graphics` belongs to the user (exposure, AO, DOF, bloom): never write it from a scene.

**Read first (paths in the pack)**
1. `engine-skills/recon-reconstruction/references/engine_api.md` (shot, S.studio, overlays, figures, checks)
2. `references/props.md` (the prop kit and `place()`), `characters.md` (`figure(role)`), `camera_moves.md` (`camera(S).move`)
3. `references/quality.md`, `no_slop.md`, `failures.md`; for the dark look `investigation_shots.md`

**Scene shape:** `shot({ t0, trans, build(S) })`: `S.studio({ near, far })`, kit props put down with `place(S, prop(kind),
{ on, uv })`, people with `figure('main', { parent: S.scene, x, z, ry })` and `S.tick(t => f.act('point', { t }))`, the
camera with `camera(S).move('dollyIn', { subject, t0, dur, from, to, side: <degrees> })`, overlays with `S.over(tag(...))`.

**App-only steps in the skill docs, and what to use instead**
- `scripts/region.py`, `fetch_terrain.py`, `bake_region.py` (OpenStreetMap + AWS terrain maps) and `fetch_model.py`
  (CC0 / CC-BY models): free sources, no account, but they need internet, Python with numpy, scipy and Pillow, and the
  credits written into the description. Without them: build places from the prop kit and procedural shapes.
- `web_image`, `make_image`, `make_texture`, `make_target` (image services): use public-domain photos and footage
  frames you download yourself (list them in `setup({ images })`, credit them with `source()`), or none.
- `view_prop`, `check_preview`, `render_frames`: `engine.mjs frame --times a,b,c --scale 0.5`, `sheet`, `check`.
- `check_layout`: `node TOOLS/engine.mjs check <dir> --layout` runs the engine's own layout pass and prints its findings
  (cut-off text, overlaps, hidden faces and so on). Still look at a still of every shot.
- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.
- Sound (`audio/events.json` from the app's event pass, `beds.json`, `scripts/sound_design.py`): the script also needs
  `sfxlib.py`, not in the pack. Write `cues.json` from your `sfx()` moments and run `mix.mjs` (`--lufs -16` for this draft step; final mix about -14 LUFS).
- People are never downloaded: `figure(role)` uses the two mannequins and the CC0 clips that ship with the engine.

**What a user without any image service can and cannot do**
- Can: both looks, the full prop kit (office, home, building, things), both mannequin bodies with 131 clips, every
  overlay and the dark-look kit (board, network grid, side view, evidence desk, cards).
- Cannot (without internet for the fetch scripts): real maps, terrain or downloaded 3D models.

**Limits hit**
- `side` in camera moves is degrees; a word like `'left'` gives an empty grey frame with no error.
- `tag()` draws its leader line only with `line: true`.
- `__anims/catalog.json` (the user's own clip library) 404s: harmless, the built-in clips are catalogued from their names.

## Route A: three.js

1. `node TOOLS/new.mjs my-recon --size 1920x1080 --fps 30 --dur 60` (or `--size 1080x1920`). Script with visual tags, voice (K3), then `node TOOLS/captions.mjs my-recon --audio audio/voice.wav --script script.txt --max-words 3`.
2. **Assets first.** curl the terrain tiles and Overpass JSON into `my-recon/assets/map/`, Commons photos into `assets/photos/`, CC0 GLB models and a CC0 rigged mannequin into `assets/models/`, credits into `assets/CREDITS.json`. Load all of them in `FILM.ready` (GLTFLoader, images, `fetch('words.json')`) so frame 1 never misses a texture.
3. **Renderer** on the `film` canvas: `setPixelRatio(1)`, render into a 2x WebGLRenderTarget (4 MSAA samples) and downsample; NeutralToneMapping, exposure 1, sRGB output, PCFSoftShadowMap; RoomEnvironment via PMREM at 0.3 (bright) / 0.12 (dark).
4. **Materials:** MeshStandardMaterial clay (fingerprint in the main file), smooth shading; `flatShading` only on extruded profiles and building walls. Glossy figures: MeshPhysicalMaterial roughness 0.3, clearcoat 1, clearcoatRoughness 0.12. Glow: emissive, `toneMapped: false`, plus a back-face hull scaled 1.02.
5. **Cast:** clone the mannequin per person with SkeletonUtils, recolour per role. Per frame: `mixer.setTime(t - shotStart)` with crossfade weights, then two-bone IK (upper arm, forearm) to the grip with a pole behind the elbow, then held props parented to the hand bone. Walkers: start + dir x clipSpeed x (t - t0).
6. **Set or map** (snippets 1 and 2); camera near/far per scene. Investigation: add the per-scene rig (SpotLight key with 2048 shadows, fill 25 to 35 %, rim 60 to 120 %, PointLight practicals #ffe2bd 1.4 with range 9 m and a visible emissive bulb, a wall wash).
7. **Post** (EffectComposer): RenderPass, GTAOPass (radius 0.5), BokehPass (dark only: aperture 0.0045, maxblur 0.012, focus on the look point), UnrealBloomPass (dark only: 0.14, radius 0.55, threshold 0.86), OutputPass, then your own ShaderPass grade with the fingerprint numbers from the main file and grain seeded by the frame number. GTAO and Bokeh draw `scene.background` as a quad at the origin: clear it during those passes or use a background mesh.
8. **Overlays** on a 2D canvas over `film`; anchors by `v.project(camera)`, skipped when z > 1 (behind the camera).
9. **Check and ship:** `node TOOLS/preview.mjs my-recon --t 2.0` at each shot's start, middle and end (`--sheet 12` for pacing only), then `node TOOLS/mix.mjs my-recon --voice audio/voice.wav --music audio/music.mp3 --cues cues.json` (investigation: empty cues unless the user gave sounds) and `node TOOLS/render.mjs my-recon --audio out/mix.m4a`; drafts `--scale 0.5`, parts `--from/--to`.

Snippet 1, the bright clay room and light (dark look: swap in the fingerprint numbers from the main file):

```js
import * as THREE from 'three';
export function brightRoom(scene, camera, { near = .05, far = 120 } = {}) {
  const bg = new THREE.Color(0xdadad6);
  scene.background = bg; scene.fog = new THREE.Fog(bg, 54, 264);
  camera.fov = 32; camera.near = near; camera.far = far; camera.updateProjectionMatrix();
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb4b3ad, 0.66));
  const key = new THREE.DirectionalLight(0xfffcf6, 2.2);
  key.position.set(6, 14, 8); key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: .5, far: 80 });
  key.shadow.mapSize.set(4096, 4096); key.shadow.radius = 6; key.shadow.blurSamples = 16;
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000),
    new THREE.MeshStandardMaterial({ color: bg, roughness: 1 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  scene.add(key, key.target, floor);
  return { key, floor };
}
```

Snippet 2, terrain from Terrarium tiles and OSM buildings (km units; tiles and Overpass JSON already in `assets/map/`):

```js
const K = { lat0, lon0, kx: 111.32 * Math.cos(lat0 * Math.PI / 180), ky: 110.57 };
const toKm = (lat, lon) => [(lon - K.lon0) * K.kx, (lat - K.lat0) * K.ky];
// heights: draw each tile PNG into a canvas, h = R*256 + G + B/256 - 32768, sample bilinear -> heightAt(xKm, yKm)
export function terrain(heightAt, half, tex, vScale = 1.6) {
  const g = new THREE.PlaneGeometry(2 * half, 2 * half, 384, 384); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), -p.getZ(i)) * 0.001 * vScale);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: .95 }));
  m.receiveShadow = true; return m;
}
export function buildings(osm, heightAt, hScale = 2) {
  const out = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: .92, flatShading: true });
  for (const w of osm.elements.filter(e => e.type === 'way' && e.geometry?.length > 3)) {
    const t = w.tags || {}, hm = parseFloat(t.height) || (parseFloat(t['building:levels']) * 3.2) || 9;
    const pts = w.geometry.map(q => toKm(q.lat, q.lon));
    const base = Math.min(...pts.map(([x, y]) => heightAt(x, y))) * 0.001 * 1.6 - 0.003; // sunk 3 m
    const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))),
      { depth: hm * 0.001 * hScale + 0.003, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);                     // shape y (north) -> world -z, extrusion -> up
    const m = new THREE.Mesh(geo, mat); m.position.y = base; m.castShadow = m.receiveShadow = true; out.add(m);
  }
  return out;
}
```

## Route B: Blender MCP

Blender suits this style well: real IK, Child Of constraints for held props, and Cycles soft shadows and AO make mannequin scenes and the bright clay light cleaner than in a browser. Fetch map data outside Blender (curl; method in `S05-stages-maps-assets.md`), build it inside. One job per call, name every object, save the .blend once the room exists.

1. **Scene:** 1920x1080 or 1080x1920, 30 fps. Bright: Cycles, 64 to 128 samples, denoise, max bounces 6. Investigation and drafts: EEVEE with AO distance 0.5 m and soft shadows. Colour management: "Khronos PBR Neutral" view if present (check the name in your version), else AgX (look None for bright, Medium High Contrast for dark); never Filmic High Contrast on bright (it greys the whites).
2. **World:** bright #dadad6 at strength 0.6; dark #07080a at 0.15. Room: a 40 m plane with a curved backdrop (back edge bevelled 4 m), Principled base = room colour, roughness 1 (dark floor #24272b, roughness 0.5). Interiors are cutaways with no room floor under them.
3. **Lights:** bright = Sun #fffcf6 strength 3.5, angle 8 deg, from (6, 8, 14) (Z-up) + a 4x4 m Area 6 m up at 150 W as sky fill. Dark = Spot key #e6edf5 600 to 1000 W, size 45 deg, blend 0.6, 30 to 45 deg off axis and 15 to 35 deg up; Area fill at 25 to 35 % of key; Area rim #a9c0e0 behind at 80 %; Point practicals #ffe2bd 20 to 60 W beside an emissive bulb (strength 8); a 2 m Area wall wash behind the subject.
4. **Camera:** sensor fit Vertical, sensor 20.25 mm, lens = 20.25 / (2 x tan(fov/2)) (FOV 32 deg = about 35 mm). Bright: no DOF. Dark: DOF on an empty at the subject's head, f/2.8 to 4. Bezier "Ease In and Out" on every key; check the Graph Editor for speed spikes.
5. **Materials:** Principled, fingerprint colours from the main file, roughness 0.88, specular IOR level 0.3. Glossy mannequin: roughness 0.3, coat weight 1, coat roughness 0.12 (coat inputs were renamed in 4.0: check the name in your version). Glow: Emission 4 to 6 + Solidify (-0.015, flipped normals, back-face culling) as the outline.
6. **Mannequins:** import the CC0 rigged mannequin GLB or build from primitives (`S05-cast-and-hands.md`) parented to an armature; apply the CC0 library clips. Hands: IK on the forearm, chain 2, target an empty at the grip, pole behind the elbow; the prop gets Child Of to the hand bone, influence keyed 0 to 1 over 2 frames at contact. Measure wrist-to-grip under 2 cm with a script.
7. **Map:** terrain from the baked 512 grid (`S05-stages-maps-assets.md`); buildings: read the Overpass JSON, create each footprint face in bmesh 3 m below ground, extrude it up height x 2 + 3 m (same height rule as Route A). 1 unit = 1 m for close maps, or 1 unit = 1 km with clip 0.02 to 200 for wide ones.
8. **Compositor:** bright = only an Ellipse Mask vignette (multiply 0.93 at corners). Dark = Hue Saturation Value saturation 0.45, RGB Curves for contrast 1.18 and a 0.9 cap, Color Balance cool shadows, Glare Bloom threshold 0.86 mix -0.85, Lens Distortion dispersion 0.01, vignette to 0.62 at the corners, 3 % noise grain.
9. **Output:** PNG sequence, burn tags and captions with the overlay page (K4), then `node TOOLS/mix.mjs my-recon --voice audio/voice.wav --music audio/music.mp3 --cues cues.json --mux out/blender.mp4` writes `out/final.mp4`.

Snippet B1, room and light (bright):

```python
import bpy, math
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.samples = 96; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y, sc.render.fps = 1920, 1080, 30
w = sc.world; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.70, 0.70, 0.68, 1); bg.inputs[1].default_value = 0.6
bpy.ops.object.light_add(type='SUN', location=(6, 8, 14))
sun = bpy.context.object; sun.name = 'key_sun'
sun.data.energy = 3.5; sun.data.angle = math.radians(8); sun.data.color = (1.0, 0.988, 0.965)
d = -sun.location.normalized(); sun.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
bpy.ops.object.light_add(type='AREA', location=(0, 0, 6)); f = bpy.context.object
f.name = 'fill_top'; f.data.size = 4; f.data.energy = 150
bpy.ops.wm.save_mainfile()   # after a first Save As by the user, or save_as_mainfile(filepath=...)
```
(Z-up: the three.js key [6, 14, 8] is (6, 8, 14) here; #dadad6 in linear is about 0.70, 0.70, 0.68.)

Terrain in Blender: add a grid with 511 x 511 subdivisions sized 2 x half-side, then set each vertex z = height[row, col] x 0.001 x 1.6 (rows run north to south, so row = (half - y) / (2 x half) x 511), shade smooth, and give it the baked map texture on its default UVs.

## Which route when

three.js is better for word-locked cuts and long films (16 shots per minute for 10 minutes), every overlay (tags, timecards, lower thirds, boards, grids, highlighted documents), draped map shots, both looks from one codebase, and one-frame previews. Blender MCP is better for mannequin scenes with real hand contacts (IK + Child Of), seated and walking people, soft Cycles clay light and AO, and hero model shots. The honest split for a serious film: build maps, cards and the whole timeline in three.js; render the 3 to 6 hardest people scenes in Blender as clips and drop them in as footage. Pick Blender alone only for short films (under 60 s) that are mostly people.
