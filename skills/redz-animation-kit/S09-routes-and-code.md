# S09 stick stories — routes and code

Detail for `styles/S09-stick-stories.md`; the fingerprint in that file wins where values repeat. Open before any build: Route 0 shipped engine in full, Route A three.js steps and snippets, Route B Blender MCP.

### Route 0: the shipped engine

This style ships with its own engine: `stickstory` (runtime in `engines/stickstory/` of the engines folder, its own skill folder in `engine-skills/stickstory-videos/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in `styles/S09-stick-stories.md` are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

```
node TOOLS/engine.mjs new stickstory my-video          # project from the engine's sample
node TOOLS/engine.mjs timeline my-video          # after captions.mjs: word cues for the engine
node TOOLS/engine.mjs frame my-video --t 1.5     # one still
node TOOLS/engine.mjs check my-video             # every frame drawn once, errors listed
node TOOLS/engine.mjs render my-video --audio out/mix.m4a
```

**Engine id:** `stickstory` (runs on the host page: `engine.mjs frame / sheet / check / render` all work). Sample:
`samples/stickstory` (a kitchen wide with a time label and a pill, a walk in, a close-up with a face change).

**project.json settings that matter**
- `format`: `landscape` (default, 1920 x 1080, letterboxed to 2.0:1) or `vertical` (1080 x 1920, no letterbox).
  Only the exact word `vertical` gives 9:16: `portrait` comes out landscape.
- `look`: `story` (default: soft depth of field, warm practical glows, film grain, vignette) or `clean` (flatter, no grain).
- Optional: `letterbox: false` (never, in this style), `captions` (off by default; on, size, y, words), `post` (bloom,
  threshold, dof, vignette, grain, sharpen), `camera.drift`, `transitions.duration`, `quality`, `brand.color`,
  `hud.items` (the persistent counter), `characters.main` / `characters.custom` (own looks).
- The engine animates on 1s at 24 fps (`const F = 1 / 24` in scenes) and exports at 30 fps.

**Read first (paths in the pack)**
1. `engine-skills/stickstory-videos/references/engine_api.md` (shot, S.place, S.char + the Actor timeline, camera framings,
   overlays: S.label, S.pill, S.counter, S.tag; S.info, S.fx, hand inserts; section 17 lists the examples that ran)
2. `engine-skills/stickstory-videos/references/catalog.md` (44 places with their spots and cams, cast, poses, faces, props)
3. `engine-skills/stickstory-videos/PITFALLS.md`, then `references/storyboard.md`, `references/motion.md`, `references/style.md`

**Scene shape:** `shot({ say: 'first words', build(S) {...; return st} })`; the cut lands 2 frames before the words.
Places hand out named spots (`'door'`, `'chair1'`) and cameras (`P.cam.wide`, `P.cam.full`).

**App-only steps in the skill docs, and what to use instead**
- `check_preview`, `render_frames`, motion frames: `engine.mjs frame <dir> --t <s> --scale 0.5` and `sheet`;
  frames 1/24 s apart for a strip. `list_shots`: `engine.mjs info <dir>`.
- The "narration tool" (every word with its time): read `audio/timeline.json` (from `captions.mjs` + `engine.mjs timeline`).
- `check_layout`: `node TOOLS/engine.mjs check <dir> --layout` runs the engine's own layout pass and prints its findings
  (cut-off text, overlaps, hidden faces and so on). Still look at a still of every shot.
- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft
  `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.
- Sound (`S.sfx`, `audio/beds.json`, `scripts/sound_design.py`): the app runs that pass. Use `window.suite.events()` for
  the scheduled sfx, write a `cues.json` for `mix.mjs` (built-in pop click tick blip ding thud whoosh riser; map door to
  thud, swish to whoosh) and add a quiet `--music` bed if wanted.
- Crew parts and Ultraedit: not needed for one person; one scene file per chapter.

**Limits hit**
- `a.walk('entry')` in the kitchen walked the hero out of the frame; walking to another person (`you.walk(pip, t)`)
  stops 2.4 heads short and stays in the wide.
- `S.stamp` and stamp options exist in the engine but are banned by the style.
- `--verbose` lists `fonts/orbitron.woff2` and `fonts/share-tech-mono.woff2` as missing: the host only probes them. Harmless.

### Route A: three.js

1. `node TOOLS/new.mjs what-if-faces --size 1920x1080 --fps 30 --dur 90` (9:16: `--size 1080x1920`). Write the script, record or generate the voice into `audio/voice.wav`, then `node TOOLS/captions.mjs what-if-faces --audio audio/voice.wav --script script.txt --max-words 4` to get `words.json` (word times drive every cut and gesture; you need it even with captions off).
2. Write the storyboard as a JS array in `shots.js`: `{ from: 'first words', t0, t1, place, framing, build }`. Resolve each `from` to a time with `words.json` (search after the previous shot's words so repeated phrases do not land early). Cut 2 to 6 frames (24 fps) before the first word.
3. Renderer: `WebGLRenderer({ canvas: film, antialias: true })`, `setPixelRatio(1)`, size = FILM size, `outputColorSpace = SRGBColorSpace`, `toneMapping = NoToneMapping` (flat hex colours must come out exact). Render the scene into a `WebGLRenderTarget` with `samples: 4`, then one full-screen post pass (bloom, vignette, grain), then a 2D overlay canvas on top for letterbox, HUD and text.
4. Materials: `MeshBasicMaterial` everywhere (no lights in the scene), `depthWrite: true` for opaque cards; each figure's parts get z steps of 0.0005 m inside the figure (back hair, far arm, legs, torso, garment, neck, head, face, front hair, hat, near arm) so they never z-fight. Practical glows: a `CanvasTexture` radial gradient on a plane with `AdditiveBlending`.
5. Time: `const tq = Math.floor(t * 24 + 1e-6) / 24;` drives every pose, face, gesture and count (on 1s at 24). Camera nudges may use continuous `t`. All randomness from a seeded PRNG keyed by shot and frame.
6. Camera: `PerspectiveCamera`, FOV from the fingerprint framing table in `styles/S09-stick-stories.md`, but widen it to cover the full 1080 frame including bars: `fovFull = 2 * atan(tan(fov/2) * 1080/960)`. Place it at the subject's head height (y), at z = subject z + picture height / 2 / tan(fov/2); look straight down -z. Nudge = dolly toward the subject by 3 % of that distance.
7. Sets: build each place as a function returning a `Group` of cards at the layer depths in `S09-cast-stages-hud.md`. Paint wall, floor, window views and big props into `CanvasTexture`s at build time; the DOF is baked per shot: when a shot starts, repaint each layer texture with `ctx.filter = 'blur(Npx)'` where N comes from the framing and the layer's distance (snippet 3). Exteriors always include a sky card at z -35 and a far layer.
8. Cast: build the figure from the cast table in `S09-cast-stages-hud.md` (snippet 1): flattened `CapsuleGeometry` limbs, `CircleGeometry` head, rounded-rect torso, clothes as shapes with an outline copy 0.022 D larger behind. Build the rim twin from the same function in the rim colour, offset 0.06 D toward the light and 0.002 m behind; pose both with the same pose call every frame.
9. Faces: draw the face parts on a 256x256 `CanvasTexture` per character per frame where the face changes (cache by expression + blink + mouth-open); the face plane sits 0.001 m in front of the head disc; scale 1.3x in close-ups.
10. Post pass (snippet 2) order: bloom (threshold 0.90, add 0.18 of a 1/4-size blurred bright pass) -> vignette multiply -> grain -> composite overlay canvas. Clean look: bloom 0.10 at 0.92, DOF halved, vignette 0.18, grain 0.
11. Overlay canvas (2D, same size, absolutely positioned over `#film`): letterbox bars (60 px, or 128 px in scope stretches, eased 4 in / 5 out), pills, tags, labels, counters, ring, maps and the optional captions, all drawn from `t`. Load fonts with `FontFace` into `window.FILM.ready`.
12. Check: `node TOOLS/preview.mjs what-if-faces --t 2.0` on the first shot, then `--sheet 12`. Fix, then mix (`node TOOLS/mix.mjs what-if-faces --voice audio/voice.wav --music audio/music.mp3 --cues cues.json`, with `blip`, `whoosh`, `pop`, `click`, `thud`, `riser`, `ding` cues on visible events) and `node TOOLS/render.mjs what-if-faces --audio out/mix.m4a`. Draft first with `--scale 0.5`.

Snippet 1, a stick figure with its rim twin (my own code):

```js
import * as THREE from 'three';
const D = 1.70 / 5.35, u = k => k * D;                     // head diameter in metres
const flat = c => new THREE.MeshBasicMaterial({ color: c });
function limb(len, w, mat, z) {                           // capsule hanging down from its pivot
  const g = new THREE.CapsuleGeometry(w / 2, Math.max(0.001, len - w), 4, 12);
  g.translate(0, -len / 2 + w / 2, 0);
  const m = new THREE.Mesh(g, mat); m.scale.z = 0.01; m.position.z = z; return m;
}
export function stick(color) {                             // color: '#0b080e' or a rim colour
  const m = flat(color), far = color === '#0b080e' ? flat('#2f2333') : m;
  const root = new THREE.Group(), hip = new THREE.Group(); hip.position.y = u(2.41); root.add(hip);
  const J = { hip };
  for (const [s, mat, z] of [[1, far, 0.003], [-1, m, 0.007]]) {   // far leg, near leg
    const th = new THREE.Group(); th.position.x = s * u(0.13); hip.add(th); th.add(limb(u(0.85), u(0.25), mat, z));
    const sh = new THREE.Group(); sh.position.y = -u(0.85); th.add(sh); sh.add(limb(u(1.56), u(0.25), mat, z));
    J[s > 0 ? 'thighF' : 'thighN'] = th; J[s > 0 ? 'shinF' : 'shinN'] = sh;
  }
  const torso = new THREE.Mesh(new THREE.PlaneGeometry(u(0.52), u(1.80)), m);
  torso.position.set(0, u(0.86), 0.010); hip.add(torso);
  const head = new THREE.Mesh(new THREE.CircleGeometry(D / 2, 48), m);
  head.position.set(0, u(1.72 + 0.22 + 0.5), 0.016); hip.add(head); J.head = head;
  // arms: shoulder pivots at y = u(1.62), x = +-u(0.26); upper u(0.92), fore u(0.87), same limb() calls
  return { root, J };
}
// rim twin: const rim = stick('#f8ba74'); rim.root.position.set(dx * u(0.06), dy * u(0.06), -0.002)
// relative to the black figure, with [dx, dy] = the place's light direction; pose(fig.J, p) and pose(rim.J, p) every frame.
```

Snippet 2, the final pass (vignette formula and grain from the fingerprint in `styles/S09-stick-stories.md`):

```js
const post = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: null }, tBloom: { value: null }, bloom: { value: 0.18 },
              vig: { value: 0.36 }, grain: { value: 0.035 }, frame: { value: 0 }, aspect: { value: 16 / 9 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `uniform sampler2D tScene, tBloom; uniform float bloom, vig, grain, frame, aspect; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + frame * 13.7) * 43758.5453); }
    void main(){
      vec3 c = texture2D(tScene, vUv).rgb + texture2D(tBloom, vUv).rgb * bloom;
      vec2 d = (vUv - .5) * vec2(1920., 1920. / aspect);
      c *= max(0., 1. - vig * pow(length(d) / 960., 1.6));
      float l = dot(c, vec3(.299, .587, .114));
      c += (h(gl_FragCoord.xy) - .5) * grain * (1. - l * .5);
      gl_FragColor = vec4(c, 1.); }` });
// frame = Math.floor(t * 30): new grain every delivered frame, same grain for the same t.
```

Snippet 3, per-shot depth blur baked into layer textures:

```js
// sigma at 1080 px: background 1 (ws), 3-5 (ms), 11 (cu); foreground cards 7-10. Clean look: half.
function sigmaFor(framing, layerZ, look) {
  const base = { ecu: 14, cu: 11, mcu: 7, ms: 4, mls: 2, ls: 1.5, ws: 1 }[framing] ?? 1;
  const k = layerZ > 0.5 ? Math.min(10, base * 0.9 + 3) : base * Math.min(1, Math.abs(layerZ) / 3.5);
  return k * (look === 'clean' ? 0.5 : 1) * (FILM.height / 1080);
}
function paintLayer(layer, sigma) {               // layer = { canvas, tex, draw(ctx) }
  const ctx = layer.canvas.getContext('2d');
  ctx.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
  ctx.filter = sigma > 0.3 ? `blur(${sigma.toFixed(1)}px)` : 'none';
  layer.draw(ctx); ctx.filter = 'none'; layer.tex.needsUpdate = true;
}
// call paintLayer for each layer only when the shot index changes (cache the last index), never per frame.
```

### Route B: Blender MCP

Blender can do this look, but it fights it: every card, face swap and pill must be scripted, flat colours need the Standard transform, and the HUD layer is easier outside Blender. Shortest workable recipe:

1. Scene: `scene.render.engine = 'BLENDER_EEVEE_NEXT'` (named `BLENDER_EEVEE` in some versions: check the name in your version), resolution 1920x1080 (or 1080x1920), fps 24 for animation, `film_transparent = False`. Colour management: view transform **Standard**, look None, exposure 0, gamma 1 (AgX or Filmic would shift the exact hex colours). World colour #000000, strength 0.
2. Units: 1 Blender unit = 1 m; people at y = 0 plane in Blender's terms means: put every card on the XZ plane facing -Y, depth along Y (Blender's camera looks down its -Z; rotate it 90 deg on X so it looks along +Y). Back wall at Y = +3.5, foreground at Y = -1 to -3.
3. Materials: one Emission shader per colour (strength 1.0) through a Mix with Transparent BSDF for alpha images, or simply Emission into the output; no lamps needed. Image layers (set paintings) as planes: `Import Images as Planes` add-on or a plane with an Image Texture node, Interpolation Closest for small art, Linear otherwise.
4. Figures: build from bevelled boxes scaled flat (Y thickness 0.003) or 2D curves with fill mode Both: head = Bezier circle radius 0.159, limbs = rounded rectangles 0.0795 wide (0.25 D) at the lengths in the cast table (`S09-cast-stages-hud.md`), parented to empties at hip, knee, shoulder, elbow. Rim twin: duplicate the hierarchy with a rim-colour emission material, offset 0.019 m (0.06 D) toward the light and 0.002 m behind. Faces: an image texture per expression on a plane in front of the head, swapped with keyframed node mute or by keying the Image Texture's image via drivers; simpler: one plane per expression, keyframe `hide_render` with CONSTANT interpolation.
5. Animate on 1s: set every keyframe's interpolation to CONSTANT for face swaps and turns, BEZIER with auto-clamped handles for 2 to 6 frame moves; no overshoot.
6. Camera: `cam.data.sensor_fit = 'VERTICAL'`, `sensor_height = 24`, and lens by framing for a full 1080 frame: ws 55 mm, ls 50, mls 46, ms 38, mcu 31, cu 25, ecu 22 (the picture-only fingerprint values in `styles/S09-stick-stories.md` divided by 1.125). Clip start 0.05, end 300. Depth of field on, focus object = the subject's head empty; starting f-stops: ws 16, ms 5.6, cu 1.4 (scale-dependent; tune on a test frame until the back wall blur matches sigma about 11 px in a close-up).
7. Bloom: EEVEE Legacy has a Bloom checkbox (threshold 0.9, intensity 0.05); EEVEE Next removed it, use the compositor Glare node (type Bloom or Fog Glow, threshold 0.9, mix -0.8). Vignette: compositor Ellipse Mask (width 1.1, height 1.1) -> Blur 200 px -> Mix Multiply factor 0.36 over the image. Letterbox: a Box Mask 1920x960 centred, Mix to black.
8. Grain: easier at encode time (K6) with ffmpeg `noise=alls=4:allf=t` (about sd 2.5/255) on the Story look; none on Clean.
9. Render a PNG sequence at 24 fps, convert to 30 fps at encode (K6), build the HUD, pills and maps as an overlay page (K4 overlay method) and composite, then `node TOOLS/mix.mjs <project> --voice audio/voice.wav --music audio/music.mp3 --cues cues.json --mux out/blender.mp4`.

```python
import bpy
s = bpy.context.scene
s.render.resolution_x, s.render.resolution_y, s.render.fps = 1920, 1080, 24
s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'
def flat_mat(name, hexcol):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial')
    r, g, b = (int(hexcol[i:i+2], 16) / 255 for i in (1, 3, 5))
    e.inputs['Color'].default_value = (r ** 2.2, g ** 2.2, b ** 2.2, 1)   # sRGB hex to linear (approx.)
    nt.links.new(e.outputs['Emission'], o.inputs['Surface']); return m
BODY, RIM = flat_mat('body', '#0b080e'), flat_mat('rim_warm', '#f8ba74')
cam = bpy.data.objects['Camera']; cam.name = 'CAM_main'
cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 24; cam.data.lens = 38   # ms
cam.data.dof.use_dof = True; cam.data.dof.aperture_fstop = 5.6
```

### Which route when

Route 0 when the engine is present; otherwise three.js is the better route for this style: flat exact colours with no lighting, hundreds of short shots driven from word times, per-frame face part swaps, the HUD and maps drawn in the same page, and one command to render. Pick Blender only if you already have the sets as Blender scenes or want true 3D props (a vehicle, a building) inside the cut-out world; even then keep the HUD, pills and maps in the overlay page.
