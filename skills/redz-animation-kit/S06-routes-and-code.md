# S06 routes and code (detail)

Route 0 app-only substitutes/limits, then full Route A (three.js) and Route B (Blender) steps, snippets and route choice for `styles/S06-low-poly-shorts.md`. Where a value repeats the main fingerprint, the fingerprint wins.

### Route 0 app-only steps, substitutes and limits

- `check_preview`, `render_frames`: use `engine.mjs frame <dir> --t <s> --scale 0.5` (or `--times a,b,c`) and `sheet`.
- `check_layout`: `node TOOLS/engine.mjs check <dir> --layout` runs the engine's own layout pass and prints its findings (cut-off text, overlaps, hidden faces and so on). Still look at a still of every shot.
- Sound events: `node TOOLS/engine.mjs events <dir>` writes what the scenes scheduled to `out/events.json` and a draft `cues.engine.json` already mapped to the built-in sounds of `mix.mjs`; review it, then use it as `cues.json`.
- `lowpoly_asset` search / add / credits: not available. Search `engines/lowpoly/library/index.json` (ids, kinds, tags, licence) and look at `engines/lowpoly/library/previews/*.webp`. New models: put the .glb in the project's own `library/` folder (engine.mjs serves it before the pack library at `__lib/`) with its own index entry. Credits: the CC-BY authors are in `engines/lowpoly/library/CREDITS.json`; copy the lines for the ids you used.
- Sound design (`sfx()` in scenes, `scripts/sound_design.py`): the engine's `sfx()` calls make no sound outside the app. Write a `cues.json` by hand from the same picture times and run `mix.mjs` (built-in pop click tick blip ding thud whoosh riser). No music bed, as the skill says.
- Captions: none to do; the engine draws them. For real narration run `captions.mjs`, then `engine.mjs timeline <dir>`.
- `--verbose` lists `fonts/orbitron.woff2` and `fonts/share-tech-mono.woff2` as missing: the host page only probes for them, the engine uses its own Inter fonts. Harmless.
- `S.callout(..., { x, y })` is not a thing: a callout with no `on` sits at 30% height; nudge it with `dx` / `dy`.
- A seated typing person: `person.sit({ pos: [0, .45, -.75], ry: Math.PI }, { enter: false, clip: 'G_Typing_Seated_Loop' })` in the office set, camera `side` 60 to 90 (from behind, the chair back hides him).

### Route A: three.js

1. Make the project at the master size: `node TOOLS/new.mjs my-short --size 1080x1920 --fps 30 --dur 38` (16:9: `--size 1920x1080`). Put the character GLB, the animation library GLB, furniture GLBs and textures in `my-short/assets/`. Use only uncompressed GLB (no Draco / Meshopt / KTX2) under about 8 MB each.
2. Voice and words: `node TOOLS/captions.mjs my-short --audio audio/voice.wav --script script.txt --max-words 4` (Bright) or `--max-words 5` (Moody). Then cut `words.json` into clauses (Motion law in the main file) and write a shot table: clause, literal picture, set, cast + clip, camera, callout, transition, start / end from the word times.
3. Renderer: `new THREE.WebGLRenderer({ canvas: film, antialias: false, preserveDrawingBuffer: true })`, `setPixelRatio(1)`, size = master. `shadowMap.enabled = true`, type `PCFSoftShadowMap` (Moody only casts). Output sRGB, tone mapping off (the final pass does a soft shoulder).
4. Low-res target: `WebGLRenderTarget(RW, RH, { type: HalfFloatType, depthBuffer: true, minFilter: LinearFilter, magFilter: LinearFilter })` with RW x RH = 320 x 568 (Bright) or 270 x 480 (Moody), swapped for 16:9. The depth buffer is not optional: without it hair draws over faces and far walls over people.
5. Materials: keep the pack's `MeshStandardMaterial`; set roughness 0.8 to 1, metalness 0 for cloth, walls and floors; `flatShading` only for primitive fallbacks. If the character GLB stores a mask in vertex colours, switch `vertexColors` off or heads render black. Screens, lamps, neon: `MeshBasicMaterial` (they feed the bloom). Moody: nothing else may exceed 0.8 luminance.
6. Cast: load the character pack once in `FILM.ready`, `SkeletonUtils.clone()` per person, one `AnimationMixer` per person. In `renderAt(t)` call `mixer.setTime(localTime)` with a manual cross-fade (weights from t) for the 0.25 s blends. Re-bind hair and accessories to the body's own skeleton. Face: a `CanvasTexture` sheet, cell chosen from t. The mixer only rewrites a bone when its sampled value changed, so head turns added on top pile up on held poses: call `skeleton.pose()` and sample the clip tracks yourself each frame if you add offsets (`track.createInterpolant().evaluate(time)` per track, written to the bone every frame).
7. Sets: build each set once as a `Group` (room box with ceiling, furniture, lamps) and toggle visibility per shot; shot-specific dressing hangs on a child group. Light rigs exactly as in the main file's Fingerprint table; in Moody re-aim the warm spot at the current shot's subject every frame.
8. Cameras: one `PerspectiveCamera` whose position, target, FOV and roll are pure functions of `(shot, t)`; ease with in-out cubic; keep the camera inside rooms.
9. Post chain, in this order: scene into the low-res target, then bloom (half-res bright pass plus blur) at internal resolution, then ONE full-size pass that samples the target bilinearly and applies sharpen, chroma fringe, bloom add, soft shoulder, grade, vignette. Transitions (push, blinds, mosaic, flash) mix two low-res targets before the final pass, like a real capture.
10. Overlay: a second 2D canvas, master size, on top of `film`: captions from `captions.json`, callouts projected from the 3D anchor (`vector.project(camera)`), banners, panels. Clamp callouts to 14 to 86% of width and 8 to 90% of height.
11. Check: `node TOOLS/preview.mjs my-short --t 2.0`, then `--sheet 12`; fix (L7); `node TOOLS/mix.mjs my-short --voice audio/voice.wav --cues cues.json` and `node TOOLS/render.mjs my-short --audio out/mix.m4a`.

Snippet 1, the full-size final pass (my own; drop it on a fullscreen quad with an orthographic camera):

```js
const finalPass = new THREE.ShaderMaterial({
  uniforms: { tLow: { value: lowRT.texture }, texel: { value: new THREE.Vector2(1 / RW, 1 / RH) },
              sharpen: { value: MOODY ? 0.75 : 0.28 }, ca: { value: MOODY ? 1.0 : 0.35 },
              vig: { value: MOODY ? 0.5 : 0.0 }, aspect: { value: W / H } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `uniform sampler2D tLow; uniform vec2 texel; uniform float sharpen, ca, vig, aspect; varying vec2 vUv;
  vec3 sharp(vec2 uv){ vec3 c = texture2D(tLow, uv).rgb;
    vec3 n = (texture2D(tLow, uv + vec2(texel.x, 0.)).rgb + texture2D(tLow, uv - vec2(texel.x, 0.)).rgb
            + texture2D(tLow, uv + vec2(0., texel.y)).rgb + texture2D(tLow, uv - vec2(0., texel.y)).rgb) * .25;
    return max(c + sharpen * 1.7 * (c - n), 0.); }
  void main(){ vec2 d = vUv - .5; float r2 = dot(d * vec2(aspect, 1.), d * vec2(aspect, 1.));
    vec2 off = d * ca * texel.x * (1.2 + 6. * r2);
    vec3 c = vec3(sharp(vUv - off).r, sharp(vUv).g, sharp(vUv + off).b);
    c = c / (1. + max(c - .85, 0.) * .9);
    c *= 1. - vig * smoothstep(.12, .72, r2 * 1.9);
    gl_FragColor = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.); }` });
```

Snippet 2, a person driven purely by t (cross-fade between two clips, walk at the clip's speed):

```js
function poseActor(a, t) {               // a = { mixer, actions: { name: AnimationAction }, plan: [...] }
  const seg = a.plan.findLast(p => t >= p.at) || a.plan[0];
  const prev = a.plan[a.plan.indexOf(seg) - 1];
  const k = prev ? Math.min(1, (t - seg.at) / 0.25) : 1;      // 0.25 s blend
  for (const act of Object.values(a.actions)) act.setEffectiveWeight(0);
  a.actions[seg.clip].play().setEffectiveWeight(k);
  a.actions[seg.clip].time = (t - seg.at) % a.actions[seg.clip].getClip().duration;
  if (prev && k < 1) { a.actions[prev.clip].play().setEffectiveWeight(1 - k);
    a.actions[prev.clip].time = (t - prev.at) % a.actions[prev.clip].getClip().duration; }
  a.mixer.update(0);                                          // apply weights and times, no clock
  if (seg.path) {                                             // walk: distance = clip ground speed x time
    const d = Math.min(seg.length, (t - seg.at) * seg.speed);
    seg.path.getPointAt(d / seg.length, a.root.position);
  }
}
```

### Route B: Blender MCP

Blender works well for the people and the light (real soft shadows, EEVEE bloom) but the look's signature (bilinear upscale + unsharp halo + edge fringe) is a post step. Render the internal resolution from Blender and finish in ffmpeg.

1. New file, save it as `lowpoly_short.blend` at once. Scene: 30 fps, frame range from the voice length x 30.
2. Render engine: EEVEE (fast, bloom-like glow, soft shadows; Cycles adds nothing at 320 px). Resolution 320 x 568 (Bright) or 270 x 480 (Moody), percentage 100. Colour management: view transform **Standard**, look None, exposure 0, gamma 1 (AgX / Filmic would wash out the saturated Bright primaries and the black Moody rooms). Film filter size 0.5 px or less, so the low-res image stays crisp before the post sharpen.
3. Camera: sensor fit Vertical, sensor height 24 mm; lens 22.6 mm (56 deg Bright default), 31 mm (42 deg Moody default), 16.5 mm (72 deg face close-up), 25.7 mm (50 deg insert). Camera roll 14 to 16 deg on inserts and dutch shots.
4. Cast: import the CC0 character GLB (File > Import > glTF), then the CC0 animation library GLB; its actions share the skeleton. Per person: duplicate the armature with linked meshes, push clips as NLA strips with 6 to 8 frame blend in / out (0.2 to 0.25 s). Walks: animate the root along a path at the clip's measured ground speed; check the planted foot in the viewport at 3 frames 3 apart. Never use Mixamo-licensed clips. Faces: an image texture plane on the head with the 3 x 3 expression sheet; switch cells with a keyed UV offset (constant interpolation).
5. Light, Bright: world colour `#dcebf9` strength 1.0, Sun `#fff3e0` strength 3.0, angle 10 deg, rotation pointing down from (4, 9, 6), shadows off in the light. Moody: world `#0a0a12` strength 0.15, Spot `#ffc98a` 400 to 800 W, spot size 44 deg, blend 0.65, radius 0.3 m, placed 3 m above and 1.2 m in front of the subject; Area fill `#4a6fb0` 60 W from back-left; lamp bulbs = emission 5 spheres + Point `#ffc070` 50 W.
6. Glow: in Blender 4.2 and later EEVEE bloom moved to the compositor (Glare node, type Bloom or Fog Glow, threshold 0.82 to 0.88, mix 0.18 Bright / 0.4 Moody); in older EEVEE use the Bloom panel. Check the node and property names in your version.
7. Fog (Moody): a world Volume Scatter is too heavy at this size; use the compositor Mist pass mixed toward `#06080f` (mist start 2 m, depth 18 m).
8. Render the frames as PNG at internal resolution, then upscale and finish in ffmpeg, then mix and mux (`node TOOLS/mix.mjs ... --mux`). Captions and callouts: burn them with the overlay page (K4); Blender text objects would be fringed and pixelated with the scene, which is wrong for captions.

```python
import bpy
s = bpy.context.scene
s.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in [e.identifier for e in
    bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE'
moody = True
s.render.resolution_x, s.render.resolution_y = (270, 480) if moody else (320, 568)
s.render.resolution_percentage = 100
s.render.fps = 30
s.view_settings.view_transform = 'Standard'
s.view_settings.look = 'None'
cam = bpy.data.objects.get('CAM_main') or bpy.data.objects.new('CAM_main', bpy.data.cameras.new('CAM_main'))
if cam.name not in s.collection.objects: s.collection.objects.link(cam)
cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 24
cam.data.lens = 31.3 if moody else 22.6
s.camera = cam
bpy.ops.wm.save_mainfile()
```

ffmpeg finish for the PNG sequence (Moody numbers; Bright: unsharp amount 0.5, rgbashift 1 px, no vignette):
`scale=1080:1920:flags=bilinear,unsharp=5:5:1.3:5:5:0,rgbashift=rh=-2:bh=2,vignette=angle=0.55`

### Which route when

For a whole video use the shipped `lowpoly` engine first (Route 0 in the main file). Between the hand-built routes, three.js is the better fit: the whole look (internal res, sharpen, radial fringe, bloom, overlay with its own lighter fringe) is one deterministic pass, mixers are frame-exact, and a 40 s short renders in minutes. Pick Blender when the shots need real soft shadows across many people (a crowded Moody casino floor), hand-tuned contact poses (sitting, lying, hand-overs) that you want to fix by eye in the viewport, or when the user already has the cast rigged in a .blend. The ffmpeg fringe in Route B is uniform, not radial; that is acceptable but slightly flatter.
