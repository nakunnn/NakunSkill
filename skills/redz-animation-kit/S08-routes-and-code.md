# S08 detail: routes and code

Route 0 shipped engine in full, then Route B Blender MCP step by step with all code. Main doc: `styles/S08-3d-cartoon-shorts-blender.md`. Where a value repeats the main fingerprint, the fingerprint wins.

### Route 0: the shipped engine

This style ships with its own engine: `toon-blender` (runtime in `engines/toon-blender/` of the engines folder, its own skill folder in `engine-skills/blender-toon-shorts/`). When `node TOOLS/engine.mjs where` finds the engines, use this route for whole videos: the cast, sets, faces, fonts and finishing passes described in the main doc are already built. Read `guides/engines.md` first, then the engine skill folder's SKILL.md.

The Blender cartoon engine is the optional Blender pack (large). It runs in Blender, not in the page host: drive it with `node TOOLS/blender-engine.mjs` or through a Blender MCP connection.

**Status: written from the engine's code, not run yet.** Blender would not start on the machine this style was written on, so `blender-engine.mjs` and the sample were checked by reading the code and with `--dry` (it prints the Blender command lines). Do one test frame before you trust it.

**What it is.** 3D cartoon shorts drawn by Blender 5.x (EEVEE): big white heads with drawn faces that change on the words, noodle limbs, ink outlines, a 148-prop library, a flying camera. Each shot is a Python file that the engine's `engine/run.py` runs inside Blender. Engine: `<pack>/engines/toon-blender/`, guide: `<pack>/skills/blender-toon-shorts/` (SKILL.md, then references/engine_api.md). Needs Blender 5.x, a Python 3 with Pillow (the faces are drawn outside Blender) and ffmpeg.

**Headless (recommended).** Start from the sample with `node engine.mjs new toon-blender my-short`, then:
- `node blender-engine.mjs where` shows the Blender, the Pillow Python and the pack it found.
- `node blender-engine.mjs frame my-short --t 1.5` gives one still (half size, 16 samples) in `my-short/out/frame_1.50.png`.
- `node blender-engine.mjs check my-short` builds every shot and prints the contact report (limbs through furniture, nobody on their seat).
- `node blender-engine.mjs render my-short [--from 0 --to 2] [--scale 1 --samples 48] [--audio voice.m4a]` writes `out/final.mp4`.
- `--blender <path>` or `BORIS_BLENDER` picks Blender, `--python <path>` or `CZ_PY` picks the Pillow Python, and `--verbose` prints the whole log. Logs go to `out/.blender/`.
- Underneath, every run is `CZ_PY=<python> <blender> -b --factory-startup --python-exit-code 1 -P <engine>/engine/run.py -- <project>/s01.py --frames 1-30 --scale 0.5 --samples 16 --out <dir>`. That is one Blender per shot, in background mode, with no window.

**Through a Blender MCP connection** (a tool that runs Python in your open Blender). Save your work first, because block 2 empties the open file. Send small blocks. If your tool forgets variables between calls, send blocks 1 to 3 as one call.
1. Setup: `import sys, os, importlib, bpy`; set `ENG='<pack>/engines/toon-blender/engine'` and `PROJ='<project>'`; `os.environ['CZ_PY']='<python with Pillow>'`; `sys.path[:0]=[ENG, PROJ]`; `import cz, char, cam`; reload all three in that order (this clears the old cast list); `sys.modules.pop('cast', None); sys.modules.pop('common', None)`.
2. Clear the scene WITHOUT `cz.reset()`, because it calls `read_factory_settings`, which would also unload the MCP add-on. Use: `for b in (bpy.data.objects, bpy.data.meshes, bpy.data.materials, bpy.data.images, bpy.data.node_groups): [b.remove(x) for x in list(b)]`.
3. Build (what run.py does): make a `ctx` object with `cz, char, cam`, `args={}`, `lab=cz.LAB`; `ctx.dir = cz.use_scene(PROJ + '/s01.py')`; `ctx.words = cz.words`; load s01.py with `importlib.util.spec_from_file_location` and run `f0, f1 = mod.build(ctx)`. This bakes the faces (they need CZ_PY) and the camera.
4. One frame: `sc = bpy.context.scene`; `sc.eevee.taa_render_samples = 16`; `sc.render.resolution_percentage = 50`; `sc.frame_set(46)`; `sc.render.filepath = PROJ + '/out/mcp_0046.png'`; `bpy.ops.render.render(write_still=True)`.
5. Optional contact report: `import clipcheck; clipcheck.clip_check(char.ALL, f0, f1, step=4)`.
Rendering a frame range in the UI blocks Blender. Render ranges headless with the runner.

**Project files.** `project.json` (`"engine": "toon-blender"`, `"end"`, `"settings": {"format": "portrait"|"landscape"}`), `audio/timeline.json` (phrases with `words: [{w, s, e}]`, read by `cz.words()`), and the shot files at the project root, named letters + digits (`s01.py`). Each shot file has the literal line `F0, F1 = 1, 109` (global frames, 30 fps, frame 1 = 0 s) and `build(ctx)`. Helper modules sit next to them (`cast.py`, `common.py`). `assemble.json` gives the shot order and the dissolves. Optional: a `props/<kind>.py` folder overrides a library prop. The engine writes `faces/` and `.suite/btex/`.

**Settings that matter.** `--samples` = EEVEE TAA samples (engine default 48, 16 for stills, the guide tests at 12). `--scale` = share of 1080x1920 (1920x1080 when the format is landscape). The render engine is always EEVEE, set by `cz.setup()`. Env switches: `CZ_CLIPCHECK=0` skips the contact check, `CZ_AO=0`, `CZ_JITTER=0`, `CZ_SHUTTER`.

**Render times, as the skill's own docs give them** (measured on the original machine, not by us): "Test render: ~1-3 s a frame at 0.4x / 12 samples plus the build (4-8 s)". "Final: ~2.2 s a frame per Blender with 4 in parallel (day sets), ~6.3 s for dense night sets; a 60 s film 35-70 min". "48 -> 24 samples saves only 16-28 %". The guide also says "8-10 Blenders filled a 16 GB card and every frame took 90 s instead of 2", so run at most 4 at a time. The runner runs one at a time.

**Limits.**
- Untested here (see Status above).
- The code uses Blender 5.x names (`BLENDER_EEVEE` and the 5.x shadow and raytracing options); older versions are likely to fail in `cz.setup`.
- Without a Pillow Python the log says `CZ FACES MISSING` and the heads have no faces.
- Dissolves need the Pillow Python too (the engine's `tools/assemble.py`); without it they become cuts.
- No grade, captions or sound in the runner: use `captions.mjs` and `mix.mjs`. The guide's `tools/post.py` is the original finish.
- The guide was written for the desktop app. Where it says render_frames, the preview or export, use `frame` and `render` here.

### Route B: Blender MCP

K2 rules apply (small blocks, named objects, save early). Everything that moves is computed per frame in Python and baked to keyframes (no drivers, no simulations), so any frame renders the same in any process.

1. **Scene.** Standard, not AgX / Filmic: the cel materials end in Emission and the hex values must land as picked (AgX desaturates and compresses them). Even so, colours render 15 to 25 % lighter than the hex: pick every base a step darker.
   ```python
   import bpy
   sc = bpy.context.scene
   sc.render.engine = 'BLENDER_EEVEE'          # 4.2 to 4.4 call it 'BLENDER_EEVEE_NEXT': check the name in your version
   sc.render.resolution_x, sc.render.resolution_y = 1080, 1920   # 1920, 1080 for 16:9
   sc.render.resolution_percentage = 100; sc.render.fps = 30
   sc.frame_start, sc.frame_end = 1, 1350      # 45 s
   sc.display_settings.display_device = 'sRGB'
   sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
   ee = sc.eevee
   ee.taa_render_samples = 48; ee.use_shadows = True
   ee.shadow_ray_count = 2; ee.shadow_step_count = 8
   ee.shadow_pool_size = '1024'                # 512 overflows in dressed sets
   ee.use_raytracing = False
   ee.use_bokeh_jittered = True; ee.bokeh_overblur = 5.0
   w = bpy.data.worlds.new('w_world'); sc.world = w; w.use_nodes = True
   bg = w.node_tree.nodes['Background']
   bg.inputs[0].default_value = (0.023, 0.019, 0.016, 1); bg.inputs[1].default_value = 0.6   # #2a2622 in linear
   sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGB'
   ```

2. **The cel material.** Diffuse lighting converted to a colour, lifted with a gamma of 0.62 (soft cel, keeps the light's colour), multiplied by the base, darkened by AO, emitted. Helper used by every later step:
   ```python
   def srgb(h):
       c = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
       return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)
   def toon(name, hexcol, lift=0.62, ao=0.55):
       m = bpy.data.materials.get(name)
       if m: return m
       m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.clear()
       d = N.new('ShaderNodeBsdfDiffuse'); s = N.new('ShaderNodeShaderToRGB'); L.new(d.outputs[0], s.inputs[0])
       g = N.new('ShaderNodeGamma'); g.inputs[1].default_value = lift; L.new(s.outputs[0], g.inputs[0])
       mul = N.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1
       L.new(g.outputs[0], mul.inputs[6]); mul.inputs[7].default_value = srgb(hexcol)
       a = N.new('ShaderNodeAmbientOcclusion'); a.inputs['Distance'].default_value = 0.35; a.samples = 8
       r = N.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value = 1 - ao; L.new(a.outputs['AO'], r.inputs[0])
       k = N.new('ShaderNodeVectorMath'); k.operation = 'SCALE'; L.new(mul.outputs[2], k.inputs[0]); L.new(r.outputs[0], k.inputs['Scale'])
       e = N.new('ShaderNodeEmission'); L.new(k.outputs[0], e.inputs[0])
       o = N.new('ShaderNodeOutputMaterial'); L.new(e.outputs[0], o.inputs[0])
       return m
   ```
   Lift: 0.62 clothes and walls, 0.75 posters, 0.8 limbs and shoes, 0.45 flat paper. The lift compresses light power: change bases and the key, not fills. Glows are plain Emission: neon 1.3, screens 1.15 (1.6 clips), glow pools 1.0.

3. **Ink outlines.** Inverted hull: a Solidify modifier, offset +1, flipped normals, no rim, material offset pointing at an ink material (Emission #140d0a strength 1, backface culling ON for camera AND shadow, so the hull never shadows its own object). Design widths: 6 mm characters' bodies, 7 mm heads, 4 to 5 mm small props, 9 to 10 mm on parts bigger than 2 m. Then keep the line a constant ~7 px on screen by keying each hull's thickness per frame from its distance to the camera:
   ```python
   def glow(name, hexcol, strength=1.0):
       m = bpy.data.materials.new(name); m.use_nodes = True; N = m.node_tree.nodes
       N['Principled BSDF'] and N.remove(N['Principled BSDF']); e = N.new('ShaderNodeEmission')
       e.inputs[0].default_value = srgb(hexcol); e.inputs[1].default_value = strength
       m.node_tree.links.new(e.outputs[0], N['Material Output'].inputs[0]); return m
   def outline(o, t=0.006):
       ink = bpy.data.materials.get('m_ink') or glow('m_ink', '#140d0a')
       ink.use_backface_culling = True
       if hasattr(ink, 'use_backface_culling_shadow'): ink.use_backface_culling_shadow = True
       o.data.materials.append(ink)
       s = o.modifiers.new('ol', 'SOLIDIFY'); s.thickness = t; s.offset = 1
       s.use_flip_normals = True; s.use_rim = False; s.use_even_offset = False
       s.material_offset = len(o.data.materials) - 1; o['ol'] = t
   def bake_ink(cam, objs, f0, f1, px=7.0, H=1920):
       sh = cam.data.sensor_height
       for f in range(f0, f1 + 1):
           bpy.context.scene.frame_set(f)
           mpp = sh / (cam.data.lens * H)                      # metres per pixel per metre of distance
           for o in objs:
               d = (o.matrix_world.translation - cam.matrix_world.translation).length
               o.modifiers['ol'].thickness = px * min(1.6, max(0.5, o['ol'] / 0.006)) * d * mpp
               o.modifiers['ol'].keyframe_insert('thickness', frame=f)
   ```
   Run `bake_ink` after the camera bake. No outline on glass, glows, decals, thin strips. Apply scale into the mesh, never object scale; booleans and thickness modifiers go BEFORE the outline.

4. **Build a character** (one block per character, all parts parented to empties so the whole rig moves by keyframes on empties):
   ```python
   from mathutils import Matrix
   def char(n, shirt, shoe='#4a2c1c', s=1.0):
       root = bpy.data.objects.new(n, None); bpy.context.collection.objects.link(root)
       tor = bpy.data.objects.new(n + '_torsopv', None); bpy.context.collection.objects.link(tor); tor.parent = root
       tor.location = (0, 0, 0.42 * s)                                 # hips
       bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=0.165 * s)
       body = bpy.context.object; body.name = n + '_body'
       body.data.transform(Matrix.Diagonal((1, 0.8, 0.46 / 0.33, 1)) @ Matrix.Translation((0, 0, 0.165 * s)))
       body.parent = tor; body.data.materials.append(toon(n + '_shirt', shirt)); outline(body, 0.006)
       hp = bpy.data.objects.new(n + '_headpv', None); bpy.context.collection.objects.link(hp)
       hp.parent = tor; hp.location = (0, 0, 0.46 * 0.93 * s)
       bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=0.24 * s, location=(0, 0, 0.24 * 0.86 * s))
       head = bpy.context.object; head.name = n + '_head'; head.parent = hp; outline(head, 0.007)
       for o in (body, head): o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons))
       return root, tor, hp, head
   ```
   Bean: push the lower half out ~9 % and the front ~10 % in a vertex loop. Limbs: three empties per limb and a 3-point Bezier (bevel 0.021 arms, 0.023 legs) whose points copy the empties each baked frame. Render a cast lineup before any scene.

5. **Faces: an image sequence projected on the head.** Draw one face PNG per frame OUTSIDE Blender (its Python has no Pillow): a Pillow script draws soft grey features on a transparent 1024 x 1024 canvas (2x supersampled) from a per-frame list. Each expression is a set of numbers (brow height / tilt, eye openness, lower lid, eye mode oval / arc / ring+pupil / X, gaze, mouth width / open / smile / teeth / skew), so blends, overshoot and in-betweens are lerps. Lip-sync: visemes (rest, MBP, AI, E, O, U, FV, L, S) on twos, leading the sound by 2.5 frames. The head material shows frame N's PNG from the front in object space:
   ```python
   def face_mat(n, first_png, f_end, R=0.24, fs=0.84, fv=-0.03):
       m = toon(n + '_face', '#f4f3ef', lift=0.55).copy(); m.name = n + '_facem'
       N, L = m.node_tree.nodes, m.node_tree.links
       tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sp.inputs[0])
       mp = N.new('ShaderNodeMapping'); L.new(tc.outputs['Object'], mp.inputs[0])
       mp.inputs['Rotation'].default_value = (1.5708, 0, 0)                 # object X,Z -> image U,V
       mp.inputs['Scale'].default_value = (1 / (2 * R * fs),) * 3
       mp.inputs['Location'].default_value = (0.5, 0.5 + fv, 0)            # check the order of Location vs Scale on a test frame
       tx = N.new('ShaderNodeTexImage'); tx.extension = 'CLIP'; L.new(mp.outputs[0], tx.inputs[0])
       im = bpy.data.images.load(first_png); im.source = 'SEQUENCE'; tx.image = im
       iu = tx.image_user; iu.frame_start = 1; iu.frame_offset = 0; iu.frame_duration = f_end; iu.use_auto_refresh = True
       fr = N.new('ShaderNodeMath'); fr.operation = 'LESS_THAN'; L.new(sp.outputs['Y'], fr.inputs[0])   # front half only
       a = N.new('ShaderNodeMath'); a.operation = 'MULTIPLY'; L.new(tx.outputs['Alpha'], a.inputs[0]); L.new(fr.outputs[0], a.inputs[1])
       em = next(x for x in N if x.type == 'EMISSION'); src = em.inputs[0].links[0].from_socket
       mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; L.new(a.outputs[0], mx.inputs[0])
       L.new(src, mx.inputs[6]); L.new(tx.outputs['Color'], mx.inputs[7]); L.new(mx.outputs[2], em.inputs[0])
       return m
   ```
   Number the PNGs on GLOBAL frames (`face_0001.png`...) so any range renders right in any process; pad 24 frames past each shot (dissolves). Keep heads white: drain 65 % of the light colour, compress it (x0.74 + 0.30), multiply by a rim falloff 1 - 0.2 x facing^2.2, let features take only 45 % of the light. Cheaper: one atlas plus a keyed integer object property (CONSTANT) picking the cell. Fallback: a curved face card (sphere cap r 0.243) per expression with visibility keyed; it floats on turns past 30 deg.

6. **Light rig, day interior** (watts are EEVEE watts):
   ```python
   import math
   from mathutils import Vector
   def lamp(n, kind, loc, col, w, size=1.0, shadow=True, aim=None):
       ld = bpy.data.lights.new(n, kind); ld.energy = w; ld.color = srgb(col)[:3]; ld.use_shadow = shadow
       if kind == 'AREA': ld.size = size
       elif kind == 'SUN': ld.angle = math.radians(size)
       else: ld.shadow_soft_size = size
       o = bpy.data.objects.new(n, ld); bpy.context.collection.objects.link(o); o.location = loc
       if aim: o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
       return o
   lamp('l_key',  'AREA',  (-2.0, -3.5, 3.6), '#fff0dc', 900, 4.0, aim=(0, 0.6, 1.0))   # big soft key, high front-left
   lamp('l_fill', 'AREA',  ( 3.0, -2.5, 2.2), '#c8d8ff', 360, 3.0, aim=(0, 0.6, 1.0))   # 40 % of the key, cool
   lamp('l_rim',  'AREA',  ( 2.4,  2.0, 3.0), '#e8f0ff', 320, 3.0, aim=(0, 0.6, 1.0))   # behind, separates heads
   lamp('l_sun',  'SUN',   (0, 0, 10), '#ffe2b0', 3.5, 2.0, aim=(-1.5, 2.0, 0))          # through a real window hole
   lamp('l_desk', 'POINT', (0.9, 0.8, 0.95), '#ffb466', 60, 0.15, shadow=False)          # practical
   ```
   Sun elevation: ~35 deg for panes on the floor, ~24 deg to stripe a desk, ~14 deg past desk rows. Blind stripes: thin slat boxes (invisible to camera) outside the window with a strong spot behind. Practicals: lantern / candle POINT 60 to 80 W #ffa24a at the flame; porch POINT ~140 W #ffb466; floor lamp 150 W; desk lamp 22 to 60 W; screen AREA 0.5 m #6ab8ff. Decorative lights shadow off. Night close-up face kick: shadowless POINT 16 W #b0b8ff parented to the head pivot at (-0.35, -0.55, 0.05).

   **Night interior:** world #1c1f4a at 0.6 to 0.9; moon = SUN 2.2 to 4.2 #7ea6ff through the window, or an AREA 110 W 1.8 m #7ea6ff just outside it; blue-violet fills 1600 to 5200 W total (big, low on the ceiling, far from the floor); warm practicals carry the key on faces (lamp SPOT 900 W #ffb466, cone 57 deg, blend 0.35, aimed at the sitter). Tint the room's wall pictures blue too, or warm bases under blue light go muddy purple-brown. Nights must measure bright: interior luminance ~92 of 255 or higher, saturation 148 to 181 after the grade.

7. **Camera, DOF, motion blur.**
   ```python
   cd = bpy.data.cameras.new('c_cam'); cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24
   cd.lens = 28; cd.clip_start = 0.02; cd.clip_end = 3000           # far skies and moons
   cd.dof.use_dof = True; cd.dof.aperture_fstop = 2.4
   cam = bpy.data.objects.new('c_cam', cd); bpy.context.collection.objects.link(cam); sc.camera = cam
   cd.dof.focus_object = bpy.data.objects['hero_head']
   sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = 0.3
   sc.eevee.motion_blur_steps = 1
   ```
   Frame width in head widths (0.48 m) per size, with lens: ECU 0.78 (40 to 45 mm), CU 1.75 (35 to 40), MCU 2.5 (30 to 35), MS 3.7 (24 to 30), MWS 5.2 (20 to 24), WS 9 (16 to 20), XWS 14 (13 to 16); distance = width / 2 / tan(hfov / 2). f/2.2 close (f/2.4 dense sets), f/4 MS, f/5 to 7 wides, f/8 to 11 exteriors. Focus: the head the shot is about, a prop's centre for inserts. Pitch 3 to 8 deg down, +14 for sitters in big furniture. Bake per frame: smoothstep eye and target through each flight, log-lerp the lens, creep in holds, key location / rotation / lens / f-stop, then unwrap Z rotation across +-180 deg. Whip moves: key shutter 0.08 on those frames only.

8. **Sitting and contact.** The seat must exist first. Use seats 0.30 to 0.36 m high (0.42 m legs on a 0.45 m seat look standing). Place the root ~5 cm behind the seat centre, facing out; refresh the depsgraph; cast a ray straight down from hip height to find the seat top; put the hips ON it; lay the thighs flat to a knee 6 cm past the seat's front edge; bend down like an L; feet on the floor in front of the knees (seats over 0.75 m: feet dangle at seat top - 0.42).
   ```python
   def seat_top(x, y, ignore_prefix):
       bpy.context.view_layer.update()                    # stale matrices sank sitters 40 cm
       dg = bpy.context.evaluated_depsgraph_get(); o = Vector((x, y, 1.2)); dn = Vector((0, 0, -1))
       for _ in range(24):                                 # step through the character's own parts
           hit, loc, nrm, i, ob, M = bpy.context.scene.ray_cast(dg, o, dn)
           if not hit: return None, None
           if not ob.name.startswith(ignore_prefix) and ob.name != 'set_floor': return loc.z, ob.name
           o = loc + dn * 0.002
       return None, None
   z, name = seat_top(0.42, 0.45, 'hero_')
   print('SEAT', name, round(z, 3) if z else 'NONE: sitting on air')
   ```
   Then every 4th frame sample 12 points along each limb and ray-test against nearby solids: any point over 8 mm inside a mesh, or seated hips over 5 cm above / 3.5 cm into the seat, is a failure; print "CONTACT clean" or the list. Desks need open knee space; floor sitting needs a cushion box 0.46 x 0.46 x 0.11; a skirt cone is hidden and replaced by a lap drape; lap props at seat top + 0.05 to 0.11 m; hands on tables at top + 0.05 m. Sitter bounces are relative (+0.012 m). A driver rides with a position key, never parented to the car.

9. **Grade.** Raw EEVEE frames measure low in saturation and sharpness; the grade is part of the look: bloom 0.5 (values above 72 % blurred 26 px, screen-blended), curve 0/0 0.5/0.575 1/1, saturation 1.2, unsharp 0.9, vignette pi/5, grain 5 (ffmpeg, or compositor Glare threshold 0.72). Probe 2 to 4 variants on every 20th frame and LOOK: red rooms and violet nights want saturation 1.0 and curve 0/0 0.15/0.27 0.5/0.68 0.85/0.91 1/1. Grade per film.

10. **Render budget.** Time the SECOND frame (the first includes the shader compile). On a 16 GB desktop GPU: tests at 30 to 40 % size, 12 samples, 1 to 3 s a frame plus 4 to 8 s build; finals at 48 samples ~2.2 s (day set) to ~6.3 s (dense night) per frame per process; a 60 s film is 35 to 70 min with 4 processes. 48 to 24 samples saves only 16 to 28 % and looks identical (PSNR 44 to 48 dB): drop samples only when a frame passes ~10 s, after cutting decorative shadows and off-camera props. At most 4 Blender processes in total, counting the MCP one (8 to 10 on one card took frames from 2 s to 90 s).

11. **Long renders in the background (never through the MCP call).** `bpy.ops.render.render(animation=True)` inside the MCP session freezes the open Blender and the MCP call times out. Instead: bake everything, save the .blend from MCP, then start a SEPARATE headless Blender from the shell as a background job and poll its output folder:
   ```bash
   blender -b film.blend -o //frames/#### -F PNG -s 1 -e 1350 -a > render.log 2>&1
   # split ranges for 2 to 3 processes: -s 1 -e 450, -s 451 -e 900, -s 901 -e 1350
   ```
   Run it with the shell tool's background option, count PNGs to track progress, read the log for `Traceback` and `Shadow buffer full` (Blender exits 0 on script errors). After an interrupt, delete the last (partial) PNG and resume with `-s <next>`. Test frames: headless with `-f 300`, or inside MCP only when tiny (30 % size, 12 samples, under ~10 s). No tests while a final runs.

12. **Sound, captions, delivery.** Time the words first (`node TOOLS/captions.mjs my-video --audio audio/voice.wav --script script.txt --max-words 3`): they drive the shot plan (L4). After the render, encode the PNGs to mp4 (K6), then `node TOOLS/mix.mjs my-video --voice audio/voice.wav --cues cues.json --mux out/blender.mp4` writes `out/final.mp4`. Captions via the K4 overlay page.
