# Kacaurus-style 3D test scene — procedural build + idle animation (90f @30fps)
# Runs inside Blender 5.3 on pc2 via execute_blender_code.
import bpy, math, os
from mathutils import Vector, Matrix

# ---------- clean scene ----------
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
for coll in (bpy.data.meshes, bpy.data.curves, bpy.data.materials,
             bpy.data.cameras, bpy.data.lights):
    for item in list(coll):
        if item.users == 0:
            coll.remove(item)

scene = bpy.context.scene

def srgb(hexstr):
    h = hexstr.lstrip('#')
    vals = [int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4)]
    lin = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in vals]
    return (*lin, 1.0)

MATS = {}
def mat(name, color, rough=0.6, emission=0.0):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = srgb(color)
    bsdf.inputs["Roughness"].default_value = rough
    if emission > 0:
        for key in ("Emission Color", "Emission"):
            if key in bsdf.inputs:
                bsdf.inputs[key].default_value = srgb(color)
                break
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emission
    MATS[name] = m
    return m

SKIN   = mat("skin",   "#c47f3d", 0.55)
SKIN_D = mat("skin_d", "#a8682f", 0.6)
HAIR   = mat("hair",   "#232227", 0.42)
BLACK  = mat("black",  "#141416", 0.35)
WHITE  = mat("white",  "#ffffff", 0.4, emission=0.25)
BLUSH  = mat("blush",  "#e8895f", 0.9)
HOODIE = mat("hoodie", "#7e8b96", 0.75)
HOODIE_D = mat("hoodie_d", "#66727d", 0.8)
RED    = mat("red",    "#d63c2e", 0.55)
NAVY   = mat("navy",   "#27356e", 0.5)
CREAM  = mat("cream",  "#f3ead8", 0.7)
SOFA   = mat("sofa",   "#4e6478", 0.85)
SOFA_L = mat("sofa_l", "#5d7488", 0.85)
FLOOR  = mat("floor",  "#d8c39c", 0.9)
WALL   = mat("wall",   "#efe4cd", 0.95)
FRAME  = mat("frame",  "#39414a", 0.6)
SKY    = mat("sky",    "#cfe9f4", 1.0, emission=0.55)
GREEN  = mat("green",  "#4fae57", 0.9)
GREEN_D = mat("green_d", "#4da357", 0.9)
OUTGND = mat("outgnd", "#e2d3ac", 1.0)
DARK   = mat("dark",   "#2c2f36", 0.7)

def finish(obj, material, bevel=0.0):
    if material:
        obj.data.materials.append(material)
    for p in obj.data.polygons:
        p.use_smooth = True
    if bevel > 0:
        mod = obj.modifiers.new("Bevel", 'BEVEL')
        mod.width = bevel
        mod.segments = 4
        mod.limit_method = 'ANGLE'
        try:
            mod.harden_normals = True
        except Exception:
            pass
    return obj

def parent_keep(child, parent):
    bpy.context.view_layer.update()
    child.parent = parent
    child.matrix_parent_inverse = parent.matrix_world.inverted()

def rbox(name, loc, size, material, bevel=0.045, rot=(0, 0, 0), offset=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if offset != (0, 0, 0):
        obj.data.transform(Matrix.Translation(offset))
    obj.rotation_euler = rot
    finish(obj, material, bevel)
    if parent:
        parent_keep(obj, parent)
    return obj

def ellipsoid(name, loc, size, material, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.5, segments=32, ring_count=24, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.rotation_euler = rot
    finish(obj, material, 0.0)
    if parent:
        parent_keep(obj, parent)
    return obj

def cylinder(name, loc, radius, depth, material, rot=(0, 0, 0), parent=None, offset=(0, 0, 0)):
    bpy.ops.mesh.primitive_cylinder_add(radius=radius, depth=depth, vertices=24, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    if offset != (0, 0, 0):
        obj.data.transform(Matrix.Translation(offset))
    obj.rotation_euler = rot
    finish(obj, material, 0.0)
    if parent:
        parent_keep(obj, parent)
    return obj

def torus(name, loc, major, minor, material, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor,
                                     major_segments=40, minor_segments=14, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.rotation_euler = rot
    finish(obj, material, 0.0)
    if parent:
        parent_keep(obj, parent)
    return obj

def empty(name, loc, parent=None):
    obj = bpy.data.objects.new(name, None)
    scene.collection.objects.link(obj)
    obj.location = loc
    obj.empty_display_size = 0.08
    if parent:
        parent_keep(obj, parent)
    return obj

def curve_line(name, points, radius, material, parent=None):
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = radius
    cu.bevel_resolution = 3
    cu.fill_mode = 'FULL'
    sp = cu.splines.new('POLY')
    sp.points.add(len(points) - 1)
    for i, p in enumerate(points):
        sp.points[i].co = (*p, 1.0)
    obj = bpy.data.objects.new(name, cu)
    scene.collection.objects.link(obj)
    cu.materials.append(material)
    if parent:
        parent_keep(obj, parent)
    return obj

D = math.radians

# ---------- room ----------
rbox("Floor", (0, 0.6, -0.03), (14, 12, 0.06), FLOOR, bevel=0.0)
WY = 2.3  # back wall y
# wall segments around window opening x[-1.7,1.7] z[0.5,2.75]
rbox("WallL", (-2.85, WY, 1.9), (2.3, 0.15, 3.8), WALL, bevel=0.0)
rbox("WallR", (2.85, WY, 1.9), (2.3, 0.15, 3.8), WALL, bevel=0.0)
rbox("WallTop", (0, WY, 3.28), (3.4, 0.15, 1.05), WALL, bevel=0.0)
rbox("WallBot", (0, WY, 0.25), (3.4, 0.15, 0.5), WALL, bevel=0.0)
# window mullions
for i, x in enumerate((-1.7, -0.85, 0.0, 0.85, 1.7)):
    rbox(f"MullV{i}", (x, WY, 1.625), (0.075, 0.09, 2.25), FRAME, bevel=0.01)
for i, z in enumerate((0.5, 1.625, 2.75)):
    rbox(f"MullH{i}", (0, WY, z), (3.48, 0.09, 0.075), FRAME, bevel=0.01)
# outside: sky, ground, bushes
rbox("Sky", (0, 3.6, 1.9), (11, 0.1, 4.6), SKY, bevel=0.0)
rbox("OutGround", (0, 2.95, 0.18), (9, 1.4, 0.36), OUTGND, bevel=0.0)
bush_data = [(-1.9, 1.0, 1.2), (-1.05, 0.88, 1.0), (-0.25, 1.05, 1.3),
             (0.65, 0.85, 0.95), (1.45, 1.02, 1.25), (2.2, 0.9, 1.05)]
for i, (x, z, s) in enumerate(bush_data):
    ellipsoid(f"Bush{i}", (x, 2.95, z), (s, 0.55, s * 0.8),
              GREEN if i % 2 == 0 else GREEN_D)

# ---------- sofa ----------
sofa = empty("Sofa", (0, 0, 0))
rbox("SofaBase", (0, 0.05, 0.32), (1.85, 1.05, 0.36), SOFA, bevel=0.06, parent=sofa)
rbox("SofaSeat", (0, -0.02, 0.55), (1.62, 0.92, 0.26), SOFA_L, bevel=0.09, parent=sofa)
rbox("SofaBack", (0, 0.52, 1.0), (1.85, 0.30, 1.0), SOFA, bevel=0.09,
     rot=(D(-6), 0, 0), parent=sofa)
for s in (-1, 1):
    rbox(f"SofaArm{s}", (s * 0.90, 0.0, 0.74), (0.30, 1.05, 0.58), SOFA,
         bevel=0.09, parent=sofa)
    rbox(f"SofaPillow{s}", (s * 0.42, 0.38, 1.02), (0.76, 0.20, 0.68), SOFA_L,
         bevel=0.10, rot=(D(-10), 0, D(s * 2)), parent=sofa)
    for fy in (-0.38, 0.42):
        cylinder(f"SofaLeg{s}_{fy}", (s * 0.80, fy, 0.07), 0.035, 0.15, DARK, parent=sofa)

# ---------- character ----------
root = empty("CharRoot", (0, 0, 0))

# hips / shorts
rbox("Shorts", (0, 0.03, 0.80), (0.54, 0.44, 0.36), HOODIE_D, bevel=0.08, parent=root)
for s in (-1, 1):
    rbox(f"ShortsLeg{s}", (s * 0.17, -0.13, 0.78), (0.29, 0.34, 0.32), HOODIE_D,
         bevel=0.07, parent=root)

# torso (pivot at hips, breathes via scale)
torso = rbox("Torso", (0, 0.0, 0.90), (0.64, 0.47, 0.64), HOODIE, bevel=0.11,
             rot=(D(4), 0, 0), offset=(0, 0, 0.30), parent=root)
# red chest panel (child of torso, local coords)
panel = rbox("ChestPanel", (0, -0.245, 1.24), (0.21, 0.035, 0.36), RED, bevel=0.015)
parent_keep(panel, torso)
# hood collar
hood = torus("Hood", (0, 0.03, 1.50), 0.27, 0.115, HOODIE_D, rot=(D(78), 0, 0))
parent_keep(hood, torso)
# neck
cylinder("Neck", (0, -0.01, 1.54), 0.115, 0.20, SKIN, parent=root)

# head group (pivot at neck)
head = empty("Head", (0, -0.01, 1.58), parent=root)
rbox("HeadBox", (0, -0.01, 1.58), (0.80, 0.68, 0.74), SKIN, bevel=0.13,
     offset=(0, 0, 0.34), parent=head)
# hair: top slab + side panels + back panel + fringe notches
rbox("HairTop", (0, 0.03, 2.30), (0.90, 0.78, 0.32), HAIR, bevel=0.09, parent=head)
for s in (-1, 1):
    rbox(f"HairSide{s}", (s * 0.405, 0.04, 2.00), (0.11, 0.72, 0.66), HAIR,
         bevel=0.05, parent=head)
rbox("HairBack", (0, 0.345, 2.00), (0.86, 0.11, 0.68), HAIR, bevel=0.05, parent=head)
rbox("HairFringe", (0, -0.315, 2.18), (0.84, 0.10, 0.14), HAIR, bevel=0.05, parent=head)
# ears
for s in (-1, 1):
    ellipsoid(f"Ear{s}", (s * 0.44, -0.02, 1.88), (0.09, 0.17, 0.21), SKIN, parent=head)
    ellipsoid(f"EarIn{s}", (s * 0.485, -0.04, 1.88), (0.04, 0.10, 0.12), SKIN_D, parent=head)
# eyes + highlights (blink via scale z)
eyes = {}
for s in (-1, 1):
    eye = ellipsoid(f"Eye{s}", (s * 0.175, -0.345, 1.96), (0.115, 0.055, 0.165),
                    BLACK, parent=head)
    eyes[s] = eye
    ellipsoid(f"EyeHi{s}", (s * 0.155, -0.375, 2.015), (0.045, 0.03, 0.045),
              WHITE, parent=head)
    ellipsoid(f"EyeHi2{s}", (s * 0.20, -0.372, 1.915), (0.025, 0.02, 0.025),
              WHITE, parent=head)
    # worried brow: inner end raised
    pts = []
    for t in range(7):
        u = t / 6.0
        x = s * (0.075 + 0.20 * u)
        z = 2.075 + 0.038 * math.sin(u * math.pi * 0.85) + (0.035 if s * x < 0.12 else 0.0)
        pts.append((x, -0.352, z))
    curve_line(f"Brow{s}", pts, 0.011, BLACK, parent=head)
    # blush
    ellipsoid(f"Blush{s}", (s * 0.27, -0.335, 1.80), (0.17, 0.035, 0.095),
              BLUSH, parent=head)
# frown mouth (small arc, corners down)
pts = []
for t in range(9):
    u = t / 8.0
    ang = math.pi * (0.15 + 0.7 * u)
    pts.append((0.03 + 0.052 * math.cos(ang), -0.358, 1.735 + 0.040 * math.sin(ang)))
curve_line("Mouth", pts, 0.010, mat("mouth", "#7a4a28", 0.7), parent=head)

# arms: upper (sleeve) -> forearm (skin) -> hand
arms = {}
for s in (-1, 1):
    upper = rbox(f"UpperArm{s}", (s * 0.37, -0.03, 1.40), (0.21, 0.23, 0.48),
                 HOODIE, bevel=0.08, rot=(D(-14), 0, D(-s * 8)),
                 offset=(0, 0, -0.20), parent=root)
    # sleeve emblem disc
    emb = cylinder(f"Emblem{s}", (s * 0.115, 0, -0.16), 0.058, 0.025, HOODIE_D,
                   rot=(0, D(90), 0))
    parent_keep(emb, upper)
    bpy.context.view_layer.update()
    elbow_world = upper.matrix_world @ Vector((0, 0, -0.44))
    fore = rbox(f"Forearm{s}", tuple(elbow_world), (0.175, 0.19, 0.44), SKIN,
                bevel=0.07, rot=(D(-78), 0, D(-s * 32)), offset=(0, 0, -0.18))
    parent_keep(fore, upper)
    bpy.context.view_layer.update()
    wrist_world = fore.matrix_world @ Vector((0, 0, -0.42))
    hand = ellipsoid(f"Hand{s}", tuple(wrist_world), (0.16, 0.18, 0.11), SKIN)
    parent_keep(hand, fore)
    arms[s] = (upper, fore, hand)

# prop on lap: white dome + red board + 2 sticks
prop = empty("Prop", (0, 0, 0), parent=root)
ellipsoid("PropDome", (0, -0.40, 0.90), (0.37, 0.31, 0.27), CREAM, parent=prop)
rbox("PropBoard", (0, -0.28, 1.08), (0.23, 0.045, 0.38), RED, bevel=0.02,
     rot=(D(-6), 0, 0), parent=prop)
for s in (-1, 1):
    cylinder(f"PropStick{s}", (s * 0.125, -0.38, 1.10), 0.016, 0.30, mat("wood", "#c9a876", 0.8),
             rot=(D(4), 0, D(-s * 4)), parent=prop)

# legs: thigh (static) -> shin (pivot knee) -> shoe
shins = {}
for s in (-1, 1):
    rbox(f"Thigh{s}", (s * 0.18, -0.16, 0.74), (0.25, 0.54, 0.27), SKIN,
         bevel=0.09, rot=(D(-4), 0, 0), parent=root)
    shin = rbox(f"Shin{s}", (s * 0.19, -0.46, 0.68), (0.23, 0.24, 0.50), SKIN,
                bevel=0.08, offset=(0, 0, -0.25), parent=root)
    shoe = rbox(f"Shoe{s}", (s * 0.19, -0.54, 0.13), (0.24, 0.39, 0.17), NAVY,
                bevel=0.06)
    parent_keep(shoe, shin)
    sole = rbox(f"Sole{s}", (s * 0.19, -0.55, 0.045), (0.26, 0.44, 0.055), WHITE,
                bevel=0.02)
    parent_keep(sole, shin)
    shins[s] = shin

# ---------- lights ----------
world = bpy.data.worlds['World'] if 'World' in bpy.data.worlds else bpy.data.worlds.new('World')
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes['Background']
bg.inputs[0].default_value = (0.72, 0.83, 0.94, 1.0)
bg.inputs[1].default_value = 0.38

def add_light(name, ltype, loc, energy, color=(1, 1, 1), target=(0, 0, 1.1),
              size=2.0, size_y=1.5, angle=0.4):
    data = bpy.data.lights.new(name, ltype)
    data.energy = energy
    data.color = color
    if ltype == 'AREA':
        data.shape = 'RECTANGLE'
        data.size = size
        data.size_y = size_y
    if ltype == 'SUN':
        data.angle = angle
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = loc
    direction = Vector(target) - Vector(loc)
    obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
    return obj

add_light("KeyLight", 'AREA', (2.1, -2.3, 3.1), 260, (1.0, 0.96, 0.89), size=2.4, size_y=1.8)
add_light("FillLight", 'AREA', (-2.4, -1.9, 1.9), 60, (0.9, 0.95, 1.0), size=2.2, size_y=1.6)
add_light("WindowLight", 'AREA', (0.7, 1.85, 2.7), 180, (1.0, 0.97, 0.9),
          target=(0, -0.4, 0.9), size=3.0, size_y=2.2)
add_light("Sun", 'SUN', (1.6, 4.5, 4.2), 2.0, (1.0, 0.96, 0.88),
          target=(-0.3, -1.0, 0), angle=0.38)

# ---------- camera ----------
cam_data = bpy.data.cameras.new("Camera")
cam = bpy.data.objects.new("Camera", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam
cam_data.lens = 40
cam.location = (-0.50, -3.45, 1.66)
cam_target = empty("CamTarget", (0, -0.02, 1.16))
con = cam.constraints.new('TRACK_TO')
con.target = cam_target
con.track_axis = 'TRACK_NEGATIVE_Z'
con.up_axis = 'UP_Y'

# ---------- render settings ----------
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 1080
scene.render.resolution_y = 1920
scene.render.resolution_percentage = 100
scene.render.fps = 30
scene.render.fps_base = 1.0
scene.frame_start = 1
scene.frame_end = 90
scene.render.image_settings.file_format = 'PNG'
scene.render.filepath = r"C:\BlenderWork\kacaurus-test-frames\frame_"
eevee = scene.eevee
for attr, val in (("taa_render_samples", 16), ("taa_samples", 16),
                  ("use_shadow_jitter_viewport", True),
                  ("shadow_ray_count", 1), ("shadow_step_count", 4),
                  ("use_volumetric_shadows", False),
                  ("use_ambient_occlusion", True),
                  ("use_bloom", False), ("use_ssr", False)):
    if hasattr(eevee, attr):
        try:
            setattr(eevee, attr, val)
        except Exception as e:
            print("eevee attr skip", attr, e)
try:
    scene.view_settings.view_transform = 'Standard'
except Exception as e:
    print("view transform skip", e)
scene.view_settings.look = 'None'
scene.view_settings.exposure = -0.25
scene.view_settings.gamma = 1.0

# ---------- animation (idle, 90 frames, loop-ish) ----------
def key(obj, frame, loc=None, rot_deg=None, scale=None):
    if loc is not None:
        obj.location = loc
        obj.keyframe_insert("location", frame=frame)
    if rot_deg is not None:
        obj.rotation_euler = tuple(D(a) for a in rot_deg)
        obj.keyframe_insert("rotation_euler", frame=frame)
    if scale is not None:
        obj.scale = scale
        obj.keyframe_insert("scale", frame=frame)

# breath: torso scale + head bob (head base loc z=1.58)
for f, s, hz in ((1, 1.0, 1.58), (45, 1.0, 1.592), (90, 1.0, 1.58)):
    key(torso, f, scale=(1.0 + 0.012 * (s if f == 45 else 0),
                         1.0 + 0.020 * (s if f == 45 else 0),
                         1.0 + 0.016 * (s if f == 45 else 0)))
    hl = list(head.location); hl[2] = hz
    key(head, f, loc=tuple(hl))
# head nod + tilt (worried sway)
for f, rx, rz in ((1, 2.0, 1.6), (30, 3.4, 0.2), (60, 1.6, -1.2), (90, 2.0, 1.6)):
    key(head, f, rot_deg=(rx, 0, rz))
# blinks ~f27 and ~f69
for s in (-1, 1):
    eye = eyes[s]
    base = tuple(eye.scale)
    for f, k in ((1, 1.0), (24, 1.0), (27, 0.10), (30, 1.0),
                 (66, 1.0), (69, 0.10), (72, 1.0), (90, 1.0)):
        key(eye, f, scale=(base[0], base[1], base[2] * k))
# arm sway (small, opposite phase) — base rot x=28, z=-s*14
for s in (-1, 1):
    upper, fore, hand = arms[s]
    for f, dx in ((1, 0.0), (45, -2.2 * s), (90, 0.0)):
        key(upper, f, rot_deg=(-14 + dx, 0, -s * 8))
    base_local = tuple(math.degrees(a) for a in fore.rotation_euler)
    for f, dx in ((1, 0.0), (38, 3.0 * s), (90, 0.0)):
        key(fore, f, rot_deg=(base_local[0] + dx, base_local[1], base_local[2]))
# prop gentle bob with breath
for f, z in ((1, 0.0), (45, 0.016), (90, 0.0)):
    key(prop, f, loc=(0, 0, z))
# right foot nervous tap
shin_r = shins[1]
for f, rx in ((1, 0.0), (48, 0.0), (54, -7.0), (60, 0.0), (66, -7.0), (72, 0.0), (90, 0.0)):
    key(shin_r, f, rot_deg=(rx, 0, 0))
# camera slow push-in
for f, y in ((1, -3.45), (90, -3.30)):
    key(cam, f, loc=(-0.50, y, 1.66))

scene.frame_set(1)

os.makedirs(r"C:\BlenderWork\kacaurus-test-frames", exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=r"C:\BlenderWork\kacaurus-test.blend")
print("BUILD OK objects=", len(bpy.data.objects),
      "engine=", scene.render.engine,
      "res=", scene.render.resolution_x, scene.render.resolution_y,
      "frames=", scene.frame_start, scene.frame_end, "fps=", scene.render.fps)
