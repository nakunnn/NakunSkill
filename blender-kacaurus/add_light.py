import bpy, math, random, time, os
from mathutils import Vector

SRC = r"C:\BlenderWork\kacaurus-test-shader.blend"
DST = r"C:\BlenderWork\kacaurus-test-light.blend"
# open shader scene fresh, save as light copy, work there
bpy.ops.wm.open_mainfile(filepath=SRC)
bpy.ops.wm.save_as_mainfile(filepath=DST)
sc = bpy.context.scene
sc.frame_start, sc.frame_end = 1, 90
random.seed(7)

# ---------- SUN PATCH: let sun through window ----------
for name in ['Sky','OutGround'] + [f'Bush{i}' for i in range(6)]:
    o = bpy.data.objects.get(name)
    if o: o.visible_shadow = False
sun = bpy.data.objects['Sun']
sun.data.energy = 3.6
sun.data.color = (1.0, 0.80, 0.52)
sun.data.angle = 0.16
wl = bpy.data.objects['WindowLight']
wl.data.energy = 220
wl.data.color = (1.0, 0.88, 0.70)
key = bpy.data.objects['KeyLight']
key.data.color = (1.0, 0.93, 0.82)

# ---------- fake shaft material ----------
def shaft_material(name, strength, color=(1.0,0.72,0.42)):
    m = bpy.data.materials.new(name); m.use_nodes = True
    try: m.surface_render_method = 'BLENDED'
    except Exception as e: print('surface_render_method', e)
    try: m.use_transparency_overlap = True
    except Exception: pass
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    emit = nt.nodes.new('ShaderNodeEmission'); emit.inputs['Color'].default_value = (*color,1); emit.inputs['Strength'].default_value = 1.35
    transp = nt.nodes.new('ShaderNodeBsdfTransparent')
    mix = nt.nodes.new('ShaderNodeMixShader')
    tc = nt.nodes.new('ShaderNodeTexCoord')
    sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['UV'], sep.inputs['Vector'])
    def mathnode(op, a=None, b=None):
        n = nt.nodes.new('ShaderNodeMath'); n.operation = op
        if a is not None:
            if hasattr(a,'name') or str(type(a)).endswith("NodeSocket'>"): nt.links.new(a, n.inputs[0])
            else: n.inputs[0].default_value = a
        if b is not None:
            if hasattr(b,'name') or str(type(b)).endswith("NodeSocket'>"): nt.links.new(b, n.inputs[1])
            else: n.inputs[1].default_value = b
        return n.outputs[0]
    # across: sin(pi*u)^1.4 ; along: (1-v)^1.5 ; fade in near window too
    across = mathnode('POWER', mathnode('SINE', mathnode('MULTIPLY', sep.outputs['X'], math.pi)), 1.4)
    along  = mathnode('POWER', mathnode('SUBTRACT', 1.0, sep.outputs['Y']), 1.5)
    fadein = mathnode('MINIMUM', mathnode('MULTIPLY', sep.outputs['Y'], 6.0), 1.0)
    alpha = mathnode('MULTIPLY', mathnode('MULTIPLY', mathnode('MULTIPLY', across, along), fadein), strength)
    nt.links.new(alpha, mix.inputs['Fac'])
    nt.links.new(transp.outputs[0], mix.inputs[1])
    nt.links.new(emit.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs['Surface'])
    return m

mat_shaft_h = shaft_material('SunShaftH', 0.20)
mat_shaft_v = shaft_material('SunShaftV', 0.12)
mat_haze    = shaft_material('WindowHaze', 0.16, color=(1.0,0.80,0.55))

# remove previous light fx if rerun
for o in list(bpy.data.objects):
    if o.name.startswith(('SunShaft','WindowHaze','Dust')):
        bpy.data.objects.remove(o, do_unlink=True)

def make_quad(name, verts, mat):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], [(0,1,2,3)]); me.update()
    uv = me.uv_layers.new(name='UV')
    for loop, co in zip(me.loops, [(0,0),(1,0),(1,1),(0,1)]):
        uv.data[loop.index].uv = co
    ob = bpy.data.objects.new(name, me)
    sc.collection.objects.link(ob)
    ob.data.materials.append(mat)
    ob.visible_shadow = False
    try: ob.visible_diffuse = False
    except Exception: pass
    return ob

d = Vector((-0.265,-0.767,-0.585)).normalized()
cols = [(-0.81,-0.04),(0.04,0.81),(0.89,1.66)]  # center+right panes (sun from upper right)
L = 2.65
for i,(x0,x1) in enumerate(cols):
    ztop, zbot, y = 2.68, 1.70, 2.20
    # horizontal sheet from top edge of pane
    a = Vector((x0+0.05,y,ztop)); b = Vector((x1-0.05,y,ztop))
    make_quad(f'SunShaftH{i}', [tuple(a),tuple(b),tuple(b+d*L),tuple(a+d*L)], mat_shaft_h)
    # vertical sheet from right edge of pane
    a = Vector((x1-0.05,y,zbot)); b = Vector((x1-0.05,y,ztop))
    make_quad(f'SunShaftV{i}', [tuple(a),tuple(b),tuple(b+d*L),tuple(a+d*L)], mat_shaft_v)
# one lower-right shaft toward floor
x0,x1,ztop,y = 0.89,1.66,1.58,2.20
a = Vector((x0+0.05,y,ztop)); b = Vector((x1-0.05,y,ztop))
make_quad('SunShaftHlow', [tuple(a),tuple(b),tuple(b+d*2.9),tuple(a+d*2.9)], mat_shaft_h)

# window haze plane just inside window
make_quad('WindowHaze', [(-1.65,2.18,0.55),(1.65,2.18,0.55),(1.65,2.18,2.72),(-1.65,2.18,2.72)], mat_haze)

# ---------- dust motes (3 drifting layers) ----------
def dust_material():
    m = bpy.data.materials.new('DustMat'); m.use_nodes=True
    try: m.surface_render_method='BLENDED'
    except Exception: pass
    nt=m.node_tree; nt.nodes.clear()
    out=nt.nodes.new('ShaderNodeOutputMaterial')
    emit=nt.nodes.new('ShaderNodeEmission'); emit.inputs['Color'].default_value=(1.0,0.85,0.62,1); emit.inputs['Strength'].default_value=1.6
    transp=nt.nodes.new('ShaderNodeBsdfTransparent')
    mix=nt.nodes.new('ShaderNodeMixShader'); mix.inputs['Fac'].default_value=0.38
    nt.links.new(transp.outputs[0],mix.inputs[1]); nt.links.new(emit.outputs[0],mix.inputs[2]); nt.links.new(mix.outputs[0],out.inputs['Surface'])
    return m
mat_dust = dust_material()
for layer in range(3):
    verts=[]; faces=[]
    for j in range(55):
        # concentrate in shaft region: right/center window slanting down-left
        t = random.random()
        cx = random.uniform(-0.7,1.55) - 0.55*t
        cy = 2.05 - 1.75*t + random.uniform(-0.15,0.15)
        cz = random.uniform(0.75,2.6) - 0.85*t
        s = random.uniform(0.004,0.011)
        base=len(verts)
        verts += [(cx-s,cy,cz-s),(cx+s,cy,cz-s),(cx+s,cy,cz+s),(cx-s,cy,cz+s)]
        faces.append((base,base+1,base+2,base+3))
    me=bpy.data.meshes.new(f'Dust{layer}'); me.from_pydata(verts,[],faces); me.update()
    ob=bpy.data.objects.new(f'Dust{layer}',me); sc.collection.objects.link(ob)
    ob.data.materials.append(mat_dust); ob.visible_shadow=False
    # slow drift animation, gentle loop-ish
    dx,dz = [(-0.05,-0.03),(0.04,-0.05),(-0.03,0.02)][layer]
    for fr,off in [(1,(0,0,0)),(45,(dx,0,dz)),(90,(dx*1.8,0,dz*1.8))]:
        ob.location=off; ob.keyframe_insert('location',frame=fr)
    ob.location=(0,0,0)

# ---------- compositor: denoise -> glare -> warm grade -> out ----------
ng = sc.compositing_node_group
# find existing nodes
rl = next(n for n in ng.nodes if n.bl_idname=='CompositorNodeRLayers')
den = next(n for n in ng.nodes if n.bl_idname=='CompositorNodeDenoise')
outn = next(n for n in ng.nodes if n.bl_idname=='NodeGroupOutput')
for n in list(ng.nodes):
    if n.name.startswith(('SunGlare','WarmGrade')): ng.nodes.remove(n)
glare = ng.nodes.new('CompositorNodeGlare'); glare.name='SunGlare'
print('GLARE props', [(p.identifier, getattr(glare,p.identifier,None)) for p in glare.bl_rna.properties if p.identifier not in ('rna_type',)])
try:
    print('glare_type items', [i.identifier for i in glare.bl_rna.properties['glare_type'].enum_items])
except Exception as e: print('glare enum err',e)
grade = ng.nodes.new('CompositorNodeColorBalance'); grade.name='WarmGrade'
print('GRADE props', [(p.identifier, getattr(grade,p.identifier,None)) for p in grade.bl_rna.properties if p.identifier not in ('rna_type',)])
bpy.ops.wm.save_as_mainfile(filepath=DST)
print('SAVED', DST)

# --- wire compositor (appended: settings via input sockets, Blender 5) ---
def set_in(node, name, value, occurrence=0):
    seen=0
    for i in node.inputs:
        if i.name==name:
            if seen==occurrence:
                i.default_value=value; return True
            seen+=1
    print('socket not found',node.name,name); return False
for typ in ['Fog Glow','Bloom','Glare']:
    try:
        set_in(glare,'Type',typ); print('glare type set',typ); break
    except Exception as e: print('glare type fail',typ,e)
set_in(glare,'Threshold',0.72)
set_in(glare,'Strength',0.55)
set_in(glare,'Size',0.65)
set_in(glare,'Tint',(1.0,0.82,0.58,1.0))
set_in(glare,'Saturation',0.9)
set_in(grade,'Factor',0.9)
grade.inputs[6].default_value=(1.03,1.0,0.96,1.0)   # Gamma RGBA
grade.inputs[8].default_value=(1.07,1.0,0.90,1.0)   # Gain RGBA
# relink: denoise -> glare -> grade -> output
for l in list(ng.links):
    if l.to_node==outn: ng.links.remove(l)
ng.links.new(den.outputs['Image'], glare.inputs['Image'])
ng.links.new(glare.outputs['Image'], grade.inputs['Image'])
ng.links.new(grade.outputs['Image'], outn.inputs['Image'])
sc.frame_set(1)
sc.render.filepath=r"C:\BlenderWork\light-still.png"
t0=time.time(); bpy.ops.render.render(write_still=True); print('STILL_SECONDS',round(time.time()-t0,3))
bpy.ops.wm.save_as_mainfile(filepath=DST)
print('DONE_LIGHT_SETUP')
