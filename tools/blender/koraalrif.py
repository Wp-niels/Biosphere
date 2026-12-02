# BioSphere – maquette koraalrif (Great Barrier Reef), gebouwd met Blender (bpy).
# Gebruik: python3 tools/blender/koraalrif.py [uit.png] [samples] [onderwater]  |  python3 tools/blender/koraalrif.py --web uit.glb
# Referenties: docs/referenties/koraalrif.webp en koraalrif-sfeer.webp. Modellen in tools/blender/bronnen/koraalrif (zie BRONNEN.md).
import bpy, math, random, sys, os
WEB = '--web' in sys.argv  # lichte versie voor de website (python3 amazone.py --web uit.glb)
from mathutils import Vector, Matrix, Euler, noise

random.seed(7)
R = random.uniform
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def lin(c): return tuple(max(0.0, v) ** 2.2 for v in c)
def mix(a, b, t): return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))
def mul(a, k): return tuple(v * k for v in a)
def ss(a, b, x):
    t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def nz(p, f=1.0, o=0.0): return noise.noise(Vector((p[0] * f + o, p[1] * f - o, p[2] * f + o * .5)))

# ---------- meshbouwer ----------
class MB:
    def __init__(s): s.v, s.f, s.c, s.u = [], [], [], []
    def add(s, verts, faces, cols, uvs=None):
        o = len(s.v); s.v += verts; s.c += cols; s.u += uvs or [(0, 0)] * len(verts); s.f += [tuple(i + o for i in f) for f in faces]
    def obj(s, name, mat, smooth=True):
        me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in s.v], [], s.f); me.update()
        at = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
        flat = []
        for c in s.c: flat += [c[0], c[1], c[2], 1.0]
        at.data.foreach_set('color', flat)
        me.polygons.foreach_set('use_smooth', [smooth] * len(me.polygons))
        if any(u != (0, 0) for u in s.u):
            uvl = me.uv_layers.new(name='UV'); li = [0] * len(me.loops); me.loops.foreach_get('vertex_index', li); fu = []
            for vi in li: fu += s.u[vi]
            uvl.data.foreach_set('uv', fu)
        o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(mat)
        print(name, len(s.v), 'punten', len(s.f), 'vlakken'); return o

def tube(mb, pts, rads, col, k=8, cap=True):
    n = len(pts)
    T = [(pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized() for i in range(n)]
    up = Vector((0, 0, 1)) if abs(T[0].z) < .9 else Vector((1, 0, 0))
    N = T[0].cross(up).normalized(); V, F, C = [], [], []
    for i in range(n):
        if i:
            b = T[i - 1].cross(T[i])
            if b.length > 1e-6: N = Matrix.Rotation(T[i - 1].angle(T[i]), 3, b.normalized()) @ N
        B = T[i].cross(N)
        for j in range(k):
            a = 2 * math.pi * j / k; p = pts[i] + (N * math.cos(a) + B * math.sin(a)) * rads[i]
            V.append(p); C.append(col(p, i / (n - 1)) if callable(col) else col)
    for i in range(n - 1):
        for j in range(k):
            a = i * k + j; b = i * k + (j + 1) % k; F.append((a, b, b + k, a + k))
    if cap:
        V.append(pts[-1] + T[-1] * rads[-1] * .5); C.append(C[-1]); t = len(V) - 1
        for j in range(k): F.append(((n - 1) * k + j, (n - 1) * k + (j + 1) % k, t))
    mb.add(V, F, C)

def leaf(mb, c, axis, nrm, L, W, col, bend=.18, fold=.05, tip=None):
    axis = axis.normalized(); side = axis.cross(nrm).normalized(); n2 = side.cross(axis).normalized()
    ts = (0, .22, .5, .78, 1); wf = (0, .85, 1, .7, 0)
    m = [c + axis * (L * t) - n2 * (bend * L * t * t) for t in ts]
    l = [m[i] + side * (W * .5 * wf[i]) + n2 * (fold * L * wf[i]) for i in (1, 2, 3)]
    r = [m[i] - side * (W * .5 * wf[i]) + n2 * (fold * L * wf[i]) for i in (1, 2, 3)]
    tc = tip or mix(col, (1, 1, .8), .12)
    if WEB:
        mc = mix(col, tc, .5); mb.add([m[0], l[1], m[4], r[1], m[2]], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], [col, mc, tc, mc, mc]); return
    cols = [col, col, mix(col, tc, .5), tc, tc] + [col, mix(col, tc, .5), tc] * 2
    F = [(0, 5, 1), (1, 5, 6), (1, 6, 2), (2, 6, 7), (2, 7, 3), (3, 7, 4),
         (0, 1, 8), (1, 9, 8), (1, 2, 9), (2, 10, 9), (2, 3, 10), (3, 4, 10)]
    mb.add(m + l + r, F, cols)

def blob(mb, c, rx, ry, rz, col, rough=.25, seg=10, ring=7, colf=None, top_only=False):
    V, F, C = [], [], []
    r0 = 0 if not top_only else ring // 2
    for i in range(r0, ring + 1):
        th = math.pi * i / ring
        for j in range(seg):
            ph = 2 * math.pi * j / seg; d = Vector((math.sin(th) * math.cos(ph), math.sin(th) * math.sin(ph), math.cos(th)))
            k = 1 + rough * nz(d * 1.0 + c, 2.3)
            p = c + Vector((d.x * rx * k, d.y * ry * k, d.z * rz * k)); V.append(p)
            C.append(colf(p, d) if colf else col)
    rows = ring + 1 - r0
    for i in range(rows - 1):
        for j in range(seg):
            a = i * seg + j; b = i * seg + (j + 1) % seg; F.append((a, a + seg, b + seg, b))
    mb.add(V, F, C)


# ---------- materialen ----------
def mat(name, rough=.6, sub=0.0, spec=.3):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; nt.links.new(a.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    for k, v in (('Subsurface Weight', sub), ('Specular IOR Level', spec)):
        if k in b.inputs: b.inputs[k].default_value = v
    if sub and 'Subsurface Radius' in b.inputs: b.inputs['Subsurface Radius'].default_value = (.05, .1, .02)
    return m
M_SOIL = mat('bodem', .95, spec=.1); M_BARK = mat('schors', .85, spec=.15); M_LEAF = mat('blad', .5, sub=.15, spec=.35)
M_MISC = mat('overig', .6)
M_WATER = bpy.data.materials.new('water'); M_WATER.use_nodes = True
nt = M_WATER.node_tree; nt.nodes.clear()
o_ = nt.nodes.new('ShaderNodeOutputMaterial'); mx = nt.nodes.new('ShaderNodeMixShader'); tr = nt.nodes.new('ShaderNodeBsdfTransparent')
gl = nt.nodes.new('ShaderNodeBsdfGlossy'); fr = nt.nodes.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.33
tr.inputs['Color'].default_value = (.55, .9, .85, 1); gl.inputs['Roughness'].default_value = .05
nt.links.new(fr.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(gl.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o_.inputs['Surface'])


# ---------- dieren ----------
ani = MB()
def done(nm):
    global ani
    ani.obj('org_' + nm, M_ANI); ani = MB()
M_ANI = mat('dier', .5, sub=.05, spec=.4)
class Fr:
    def __init__(s, o, yaw, sc, pitch=0.0):
        s.o = Vector(o); s.s = sc * 1.8; s.M = Matrix.Rotation(yaw, 3, 'Z') @ Matrix.Rotation(pitch, 3, 'Y')
    def __call__(s, p): return s.o + s.M @ (Vector(p) * s.s)
    def d(s, v): return (s.M @ Vector(v)).normalized()
def ell(F, c, r, col, rot=(0, 0, 0), seg=14, ring=9, rough=.04, colf=None):
    E = Euler(rot).to_matrix(); V, Fc, C = [], [], []
    for i in range(ring + 1):
        th = math.pi * i / ring
        for j in range(seg):
            ph = 2 * math.pi * j / seg; d = Vector((math.sin(th) * math.cos(ph), math.sin(th) * math.sin(ph), math.cos(th)))
            k = 1 + rough * nz(d, 2.5, c[0] * 3)
            lp = Vector(c) + E @ Vector((d.x * r[0] * k, d.y * r[1] * k, d.z * r[2] * k)); V.append(F(lp))
            C.append(lin(colf(lp, d)) if colf else lin(col))
    for i in range(ring):
        for j in range(seg):
            a = i * seg + j; b = i * seg + (j + 1) % seg; Fc.append((a, a + seg, b + seg, b))
    ani.add(V, Fc, C)
def limb(F, pts, rads, col, k=8):
    cf = (lambda p, t: lin(col(p, t))) if callable(col) else lin(col)
    tube(ani, [F(p) for p in pts], [r * F.s for r in rads], cf, k=k)
def feather(F, base, d, n, L, W, col, tip=None, bend=.1):
    leaf(ani, F(base), F.d(d), F.d(n), L * F.s, W * F.s, lin(col), bend=bend, fold=.02, tip=lin(tip) if tip else None)
def eye(F, c, r=.018, ring=None):
    if ring: ell(F, c, (r * 1.5, r * 1.5, r * 1.5), ring, seg=8, ring=6)
    ell(F, (c[0] + r * .4, c[1], c[2]), (r, r, r), (.03, .03, .03), seg=8, ring=6)


# ================= koraalrif (versie 2: diep water, echte modellen) =================
import numpy as np
BRON = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--bron=')), os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bronnen', 'koraalrif'))
ARGS = [a for a in sys.argv if not a.startswith('--')]
tr.inputs['Color'].default_value = (.8, .93, 1, 1)
random.seed(5)
X0, X1, Y0, Y1, ZB = -7.0, 7.0, -5.0, 5.0, -9.0
WL = 0.0
def ccx(y): return .7 * math.sin(y * .45) + .3
def cw(y): return 1.5 + .3 * (y - Y0) / (Y1 - Y0)
def sand(x, y):
    p = (x, y, 0); return -6.3 - 1.0 * ss(-1.5, 5, y) + .12 * nz(p, .5, 1) + .04 * math.sin(x * 5 + nz(p, .8) * 3)
def wallt(x, y):
    d = abs(x - ccx(y)) - cw(y); return ss(-.2, 3.2, d)
def top(x, y):
    return (-2.0 if x < ccx(y) else -2.7) + .5 * nz((x, y, 0), .35, 3) - .6 * ss(2, 5, y)
def H(x, y):
    s = sand(x, y); t = wallt(x, y)
    return s + (top(x, y) - s) * t + .35 * t * nz((x, y, 0), 1.3, 5)
def isReef(x, y): return wallt(x, y) > .1
def topcol(x, y, z):
    p = (x, y, z)
    if isReef(x, y):
        a = nz(p, 3.1, 8)
        return lin(mix((.3, .4, .26), (.44, .5, .3), .5 + .5 * a)) if a > .25 else lin(mix((.36, .3, .36), (.55, .47, .44), .5 + .5 * nz(p, 2.6, 2)))
    return lin(mix((.9, .85, .7), (.8, .74, .6), .5 + .5 * nz(p, 2.5, 7)))

# ---------- bodem en wanden ----------
NX, NY = (70, 50) if WEB else (150, 108)
gm = MB(); V, Fc, C = [], [], []
for j in range(NY + 1):
    for i in range(NX + 1):
        x = X0 + (X1 - X0) * i / NX; y = Y0 + (Y1 - Y0) * j / NY; z = H(x, y); V.append(Vector((x, y, z))); C.append(topcol(x, y, z))
for j in range(NY):
    for i in range(NX):
        a = j * (NX + 1) + i; Fc.append((a, a + 1, a + NX + 2, a + NX + 1))
gm.add(V, Fc, C)
def edge_pts(k):
    n = NX if k in (0, 2) else NY
    for i in range(n + 1):
        t = i / n
        yield ((X0 + (X1 - X0) * t, Y0) if k == 0 else (X1, Y0 + (Y1 - Y0) * t) if k == 1 else (X1 - (X1 - X0) * t, Y1) if k == 2 else (X0, Y1 - (Y1 - Y0) * t))
def strat(p, tp):
    if tp - p.z < .15: return topcol(p.x, p.y, tp)
    b = math.sin(p.z * 6 + .4 * nz(p, .4))
    return lin(mix((.74, .68, .56), (.6, .54, .45), .5 + .5 * b))
water = MB()
for k in range(4):
    pts = list(edge_pts(k)); n = len(pts); V, Fc, C = [], [], []; WV, WF = [], []
    for (x, y) in pts:
        tp = H(x, y)
        for r in range(7):
            z = ZB + (tp - .2 - ZB) * r / 5 if r < 6 else tp; p = Vector((x, y, z)); V.append(p); C.append(strat(p, tp))
        WV += [Vector((x, y, tp)), Vector((x, y, WL))]
    for i in range(n - 1):
        for r in range(6):
            a = i * 7 + r; Fc.append((a, a + 7, a + 8, a + 1))
        a = i * 2; WF.append((a, a + 2, a + 3, a + 1))
    gm.add(V, Fc, C); water.add(WV, WF, [lin((.4, .7, .85))] * len(WV))
gm.add([Vector((X0, Y0, ZB)), Vector((X1, Y0, ZB)), Vector((X1, Y1, ZB)), Vector((X0, Y1, ZB))], [(0, 3, 2, 1)], [lin((.5, .45, .38))] * 4)
WN = 40 if WEB else 110; V, Fc = [], []
for j in range(WN + 1):
    for i in range(WN + 1):
        x = X0 + (X1 - X0) * i / WN; y = Y0 + (Y1 - Y0) * j / WN
        V.append(Vector((x, y, WL + .04 * nz((x, y, 0), 1.4, 9) + .02 * math.sin(x * 3 + y))))
for j in range(WN):
    for i in range(WN):
        a = j * (WN + 1) + i; Fc.append((a, a + 1, a + WN + 2, a + WN + 1))
water.add(V, Fc, [lin((.4, .7, .85))] * len(V))

# ---------- echte modellen inlezen ----------
def load(name, size, decim=None):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(BRON, name + '.glb'))
    new = [o for o in bpy.data.objects if o not in before]
    ms = [o for o in new if o.type == 'MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in ms: o.select_set(True)
    bpy.context.view_layer.objects.active = ms[0]
    for o in ms: o.parent = None if False else o.parent
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    if len(ms) > 1: bpy.ops.object.join()
    ob = bpy.context.view_layer.objects.active
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for o in new:
        if o != ob and o.name in bpy.data.objects: bpy.data.objects.remove(o)
    bb = [Vector(c) for c in ob.bound_box]
    lo = Vector([min(v[i] for v in bb) for i in range(3)]); hi = Vector([max(v[i] for v in bb) for i in range(3)])
    k = size / max(hi - lo)
    ob.data.transform(Matrix.Translation(-Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z))))
    ob.data.transform(Matrix.Scale(k, 4))
    if decim and WEB:
        m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = decim
        bpy.ops.object.modifier_apply(modifier='d')
    ob.location = (0, 0, -50); ob.hide_render = True
    return ob
def tinted(ob, col, lift=.12, tag=''):
    me = ob.data.copy(); mt = me.materials[0].copy(); me.materials[0] = mt
    b = next(n for n in mt.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    ln = b.inputs['Base Color'].links
    if ln and ln[0].from_node.type == 'TEX_IMAGE':
        tn = ln[0].from_node; im = tn.image.copy(); im.name = ob.name + tag
        px = np.empty(len(im.pixels), dtype=np.float32); im.pixels.foreach_get(px); px = px.reshape(-1, 4)
        g = px[:, :3].mean(axis=1, keepdims=True)
        px[:, :3] = np.clip(lift + g * np.array(lin(col), dtype=np.float32) * 1.25, 0, 1)
        im.pixels.foreach_set(px.ravel()); im.pack(); tn.image = im
    else:
        b.inputs['Base Color'].default_value = (*lin(col), 1)
    return me
def place(me, name, p, yaw=0.0, sc=1.0, tilt=0.0, pitch=0.0):
    o = bpy.data.objects.new(name, me); sc_ = bpy.context.scene; sc_.collection.objects.link(o)
    o.location = p; o.rotation_euler = (tilt, pitch, yaw); o.scale = (sc, sc, sc); return o

PAL = [(.95, .45, .62), (.62, .42, .88), (1., .58, .32), (.95, .85, .42), (.62, .74, .42), (.45, .62, .95), (.95, .55, .5)]
CORS = [('Acropora_cervicornis', 1.0, .06), ('Pocillopora_meandrina', .8, .06), ('Pocillopora_damicornis', .8, .06),
        ('Porites_compressa', .9, .06), ('Goniastrea', .8, .06), ('Acropora_palmerae', .9, .06), ('Fungia', .5, .06)]
VAR = []
for nm, sz, dc in CORS:
    t = load(nm, sz, dc)
    for c in random.sample(PAL, 3): VAR.append((tinted(t, c, tag=str(c)), nm))
FAN = load('Stylaster', 1.3, .06); FANV = [tinted(FAN, c) for c in ((.92, .3, .32), (.95, .45, .55))]
KEEP = [(2.9, -2.4, 1.0), (-2.6, -3.0, .9), (1.9, -3.3, .9), (.5, -4.2, .8), (3.7, -.6, .9), (-4.6, -3.6, 1.4)]
used = []; n_c = 0; tries = 0; N_C = 120 if WEB else 260
while n_c < N_C and tries < 6000:
    tries += 1; x, y = R(X0 + .35, X1 - .35), R(Y0 + .35, Y1 - .35)
    if wallt(x, y) < .18: continue
    if any((x - a) ** 2 + (y - b) ** 2 < r * r for a, b, r in KEEP) or any((x - a) ** 2 + (y - b) ** 2 < .42 ** 2 for a, b in used): continue
    used.append((x, y)); n_c += 1
    if random.random() < .14: place(random.choice(FANV), 'Koraal', Vector((x, y, H(x, y) - .05)), R(0, 6.28), R(.8, 1.3), R(-.1, .1)); continue
    me, nm = random.choice(VAR); s = R(.75, 1.5) * (1.4 if y > 2 else 1)
    place(me, 'Koraal', Vector((x, y, H(x, y) - .06)), R(0, 6.28), s, R(-.15, .15), R(-.15, .15))
# showstukken vooraan (klikbaar als koraal)
for (x, y, k, s) in ((-1.6, -2.2, 0, 1.6), (3.9, -3.4, 3, 1.4), (-3.4, -1.0, 6, 1.5)):
    me, nm = VAR[k]; place(me, 'org_koraal__%d' % k, Vector((x, y, H(x, y) - .06)), R(0, 6.28), s)

# ---------- zeegras ----------
grass = MB()
for k in range(240 if WEB else 600):
    x, y = R(-6.7, -3.4), R(-4.8, -2.4); p = Vector((x, y, H(x, y) - .03)); a = R(0, 6.28)
    leaf(grass, p, Vector((R(-.2, .2), R(-.2, .2), 1)), Vector((math.cos(a), math.sin(a), 0)), R(.7, 1.4), .07, lin((.3, .6, .22)), bend=R(.1, .35), fold=0, tip=lin((.6, .78, .32)))
grass.obj('org_zeegras', M_LEAF)

# ---------- zeeanemoon (zelf gebouwd) ----------
def anemoon(p, sc):
    F = Fr(p, 0, sc)
    ell(F, (0, 0, .06), (.22, .22, .09), (.55, .3, .4))
    for i in range(90 if WEB else 200):
        a = R(0, 6.28); r = R(0, .2); b = Vector((math.cos(a) * r, math.sin(a) * r, .12))
        d = Vector((math.cos(a) * (.35 + r * 2.5), math.sin(a) * (.35 + r * 2.5), 1)).normalized(); L = R(.22, .38)
        sw = Vector((R(-.06, .06), R(-.06, .06), 0))
        pts = [b, b + d * L * .35, b + d * L * .7 + sw * .6, b + d * L + sw]
        limb(F, pts, (.017, .016, .014, .008), lambda q, t: mix((.7, .35, .55), (1, .6, .45), min(1, t * 1.3)), k=7)
AP = Vector((2.9, -2.4, H(2.9, -2.4) - .03)); anemoon(AP, 1.0); done('zeeanemoon')

# ---------- dieren (modellen) ----------
def dier(name, size, p, heading, tag='', pitch=0.0, fwd_x=False, decim=None, tint=None):
    o = load(name, size, decim); o.hide_render = False; o.name = 'org_' + name + tag
    if tint: o.data = tinted(o, tint, lift=.05)
    o.location = p; o.rotation_euler = (0, pitch, heading + (0 if fwd_x else math.pi / 2)); return o
def mid(o):
    bb = [o.matrix_world @ Vector(c) for c in o.bound_box]; return sum(bb, Vector()) / 8
dier('clownvis', .3, AP + Vector((-.2, -.42, .5)), -.4)
dier('clownvis', .26, AP + Vector((.25, -.25, .72)), .5, tag='__2')
dier('paletdoktersvis', .5, Vector((3.9, -.5, -2.6)), 2.6)
dier('paletdoktersvis', .42, Vector((3.4, -1.1, -2.3)), 2.9, tag='__2')
dier('paletdoktersvis', .46, Vector((4.3, -1.2, -2.0)), 2.4, tag='__3')
dier('karetschildpad', 1.7, Vector((.3, -.9, -3.4)), .35, pitch=-.08)
dier('egelvis', .55, Vector((-2.6, -3.0, H(-2.6, -3.0) + .85)), .9)
dier('hamerhaai', 2.6, Vector((1.0, 2.6, -4.9)), 3.4)
dier('manta', 3.0, Vector((-2.2, 1.4, -1.5)), -.5, fwd_x=True, pitch=.05)
dier('zeepaardje', .55, Vector((-4.6, -3.6, H(-4.6, -3.6) + .55)), .6)
dier('Tridacna', .8, Vector((1.9, -3.3, H(1.9, -3.3) - .12)), .3, tint=(.72, .75, .7))
dier('Linckia_laevigata', .7, Vector((.5, -4.2, H(.5, -4.2) + .01)), .8, tint=(.25, .45, 1.0))
dier('Acanthaster', .75, Vector((3.7, -.6, H(3.7, -.6) + .05)), .2, tint=(.78, .35, .45))
for o in list(bpy.data.objects):
    if o.name.startswith('org_Tridacna'): o.name = 'org_reuzenmossel'
    if o.name.startswith('org_Linckia'): o.name = 'org_blauwezeester'
    if o.name.startswith('org_Acanthaster'): o.name = 'org_doornenkroon'
for o in list(bpy.data.objects):
    if o.hide_render and o.location.z < -40: bpy.data.objects.remove(o)

gm.obj('Bodem', M_SOIL); water.obj('Water', M_WATER)
if WEB:
    bpy.ops.export_scene.gltf(filepath=ARGS[-1], export_format='GLB', export_cameras=False, export_lights=False)
    print('glb', ARGS[-1], os.path.getsize(ARGS[-1])); sys.exit(0)

# ---------- water als volume (alleen voor plaatjes) ----------
bpy.ops.mesh.primitive_cube_add(size=1); vb = bpy.context.active_object; vb.name = 'Watervolume'
vb.scale = (X1 - X0 - .02, Y1 - Y0 - .02, -ZB - .02); vb.location = ((X0 + X1) / 2, (Y0 + Y1) / 2, ZB / 2)
mv = bpy.data.materials.new('vol'); mv.use_nodes = True; nt2 = mv.node_tree; nt2.nodes.clear()
ou = nt2.nodes.new('ShaderNodeOutputMaterial'); pv = nt2.nodes.new('ShaderNodeVolumePrincipled')
pv.inputs['Color'].default_value = (.15, .5, .85, 1); pv.inputs['Density'].default_value = .03
pv.inputs['Absorption Color'].default_value = (.15, .55, .8, 1)
nt2.links.new(pv.outputs[0], ou.inputs['Volume']); vb.data.materials.append(mv)

w = bpy.data.worlds.new('lucht'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (.6, .74, .9, 1); bg.inputs['Strength'].default_value = 1.0
sd = bpy.data.lights.new('zon', 'SUN'); sd.energy = 5.0; sd.angle = .04; sd.color = (1, .97, .9)
so = bpy.data.objects.new('zon', sd); so.rotation_euler = (math.radians(22), 0, math.radians(-20)); sc.collection.objects.link(so)
cd = bpy.data.cameras.new('cam'); cd.lens = 34
co = bpy.data.objects.new('cam', cd); sc.collection.objects.link(co); sc.camera = co
def shot(loc, tg, fn, lens=34):
    cd.lens = lens; co.location = loc; co.rotation_euler = (Vector(tg) - co.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = fn; bpy.ops.render.render(write_still=True); print('klaar', fn)
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = int(ARGS[2]) if len(ARGS) > 2 else 40
sc.cycles.use_denoising = True; sc.render.resolution_x = 1400; sc.render.resolution_y = 950
sc.cycles.transparent_max_bounces = 16; sc.cycles.volume_bounces = 1
sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'
out = ARGS[1] if len(ARGS) > 1 else '/tmp/koraalrif.png'
shot((-11.5, -16.5, 5.0), (.2, -.2, -4.6), out)
if len(ARGS) > 3:
    bg.inputs['Color'].default_value = (.05, .3, .55, 1)
    shot((.4, -4.85, -4.6), (.8, 3.0, -3.9), out.replace('.png', '_onderwater.png'), 20)
    shot(tuple(AP + Vector((-1.2, -2.0, .9))), tuple(AP + Vector((0, 0, .35))), out.replace('.png', '_anemoon.png'), 35)
