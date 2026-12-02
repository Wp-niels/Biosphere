# BioSphere – maquette koraalrif (Great Barrier Reef), gebouwd met Blender (bpy).
# Gebruik: python3 tools/blender/koraalrif.py [uit.png] [samples] [dichtbij]  |  python3 tools/blender/koraalrif.py --web uit.glb
# Referentie: docs/referenties/koraalrif.webp. Hulpfuncties overgenomen uit amazone.py.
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


# ================= koraalrif =================
tr.inputs['Color'].default_value = (.62, .86, .97, 1)
random.seed(11)
X0, X1, Y0, Y1, ZB = -6.5, 6.5, -4.6, 4.6, -4.4
WL = 0.0  # wateroppervlak
# rifbulten: (x, y, rx, ry, top)
BUMPS = [(-3.4, 3.0, 3.3, 1.7, -.75), (.6, 3.3, 3.0, 1.4, -.95), (3.2, 2.2, 1.6, 1.6, -1.3), (-5.4, .6, 1.3, 2.4, -1.5),
         (-1.2, -.2, 1.25, 1.0, -1.75), (2.1, -1.4, .9, .8, -2.25), (5.1, 3.7, 2.1, 1.5, .95)]
ISL = BUMPS[-1]
def sand(x, y):
    p = (x, y, 0); return -3.05 + .22 * (y / 4.6) + .1 * nz(p, .5, 1) + .03 * math.sin(x * 4 + nz(p, .8) * 3)
def reefg(x, y):
    g = 0.0
    for cx, cy, rx, ry, t in BUMPS:
        d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; g = max(g, math.exp(-d * 1.6))
    return g
def H(x, y):
    s = sand(x, y); best = s
    for cx, cy, rx, ry, t in BUMPS:
        d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; g = math.exp(-d * 1.6) ** (.18 if t > 0 else .55)
        best = max(best, s + (t - s) * g)
    return best + .18 * reefg(x, y) * nz((x, y, 0), 1.7, 5)
def isReef(x, y): return H(x, y) > sand(x, y) + .35
def topcol(x, y, z):
    p = (x, y, z)
    if z > WL + .05:  # eiland
        return lin((.32, .52, .2)) if z > .75 + .15 * nz(p, 2) else lin(mix((.62, .56, .46), (.48, .43, .36), .5 + .5 * nz(p, 4)))
    if isReef(x, y):
        return lin(mix((.56, .46, .5), (.7, .6, .52), .5 + .5 * nz(p, 3.2, 2)))
    return lin(mix((.86, .8, .64), (.76, .7, .55), .5 + .5 * nz(p, 2.5, 7)))

# ---------- bodem ----------
NX, NY = (64, 46) if WEB else (130, 92)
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
def strat(p, top):
    d = top - p.z
    if d < .12: return lin((.8, .74, .58))
    b = math.sin(p.z * 7 + nz(p, 1.2) * 2)
    return lin(mix((.72, .66, .54), (.6, .54, .45), .5 + .5 * b))
water = MB()
for k in range(4):
    pts = list(edge_pts(k)); n = len(pts); V, Fc, C = [], [], []; WV, WF = [], []
    for (x, y) in pts:
        top = H(x, y)
        for r in range(6):
            z = ZB + (top - ZB) * r / 5; p = Vector((x, y, z)); V.append(p); C.append(strat(p, top))
        WV += [Vector((x, y, min(top, WL))), Vector((x, y, WL))]
    for i in range(n - 1):
        for r in range(5):
            a = i * 6 + r; Fc.append((a, a + 6, a + 7, a + 1))
        a = i * 2; WF.append((a, a + 2, a + 3, a + 1))
    gm.add(V, Fc, C); water.add(WV, WF, [lin((.4, .7, .85))] * len(WV))
gm.add([Vector((X0, Y0, ZB)), Vector((X1, Y0, ZB)), Vector((X1, Y1, ZB)), Vector((X0, Y1, ZB))], [(0, 3, 2, 1)], [lin((.5, .45, .38))] * 4)
# wateroppervlak met golfjes (gat bij het eiland wordt door het eiland bedekt)
WN = 40 if WEB else 90; V, Fc = [], []
for j in range(WN + 1):
    for i in range(WN + 1):
        x = X0 + (X1 - X0) * i / WN; y = Y0 + (Y1 - Y0) * j / WN
        V.append(Vector((x, y, WL + .035 * nz((x, y, 0), 1.6, 9) + .02 * math.sin(x * 3 + y))))
for j in range(WN):
    for i in range(WN):
        a = j * (WN + 1) + i; Fc.append((a, a + 1, a + WN + 2, a + WN + 1))
water.add(V, Fc, [lin((.4, .7, .85))] * len(V))

# ---------- rotsboog (grot) ----------
rock = MB()
def rockcol(p, t): return lin(mix((.5, .42, .46), (.64, .55, .5), .5 + .5 * nz(p, 3.5)))
ARCH = []
for i in range(15):
    a = math.pi * i / 14; x = 4.55 - 1.15 * math.cos(a); y = -.15 + .25 * math.sin(a * 2); z = sand(x, y) - .1 + 1.55 * math.sin(a)
    ARCH.append(Vector((x, y, z)))
tube(rock, ARCH, [.55 + .12 * nz(p, 2) for p in ARCH], rockcol, k=12)
for p in ARCH[2:13:2]:
    blob(rock, p + Vector((R(-.1, .1), R(-.15, .15), .1)), .45, .5, .4, None, rough=.35, colf=lambda q, d: rockcol(q, 0))

# ---------- koraal ----------
cor = MB(); show = MB()
PAL = [(.95, .35, .55), (.75, .35, .85), (1., .55, .2), (.98, .82, .3), (.95, .45, .35), (.55, .4, .9), (.35, .8, .7)]
def branchy(mb, p, s, col, depth=2, d=Vector((0, 0, 1))):
    cl = lin(col); tip = lin(mix(col, (1, 1, .9), .35))
    def grow(o, d, L, r, k):
        pts = [o + d * L * t + Vector((0, 0, .05 * L * t)) for t in (0, .35, .7, 1)]
        tube(mb, pts, [r, r * .9, r * .8, r * .7], lambda q, t: cl if t < .7 else tip, k=6)
        if k:
            for _ in range(2 if WEB else 3):
                nd = (d + Vector((R(-.8, .8), R(-.8, .8), R(.1, .7)))).normalized(); grow(pts[-1], nd, L * .7, r * .72, k - 1)
    for _ in range(3 if WEB else 5):
        grow(p, (d + Vector((R(-.6, .6), R(-.6, .6), 0))).normalized(), .45 * s, .07 * s, depth)
def brain(mb, p, s, col):
    c1, c2 = lin(col), lin(mix(col, (.2, .25, .15), .45))
    blob(mb, p, .42 * s, .38 * s, .3 * s, None, rough=.1, seg=18, ring=12, top_only=True,
         colf=lambda q, d: c1 if math.sin((q.x * 9 + nz(q, 3) * 4) * 3 / s) > 0 else c2)
def table(mb, p, s, col):
    tube(mb, [p, p + Vector((0, 0, .3 * s))], [.08 * s, .06 * s], lin(mix(col, (.4, .3, .3), .4)), k=6)
    blob(mb, p + Vector((0, 0, .34 * s)), .42 * s, .36 * s, .06 * s, lin(col), rough=.15, seg=16, ring=6)
def fan(mb, p, s, col):
    for k in range(2):
        a = R(0, 6.28); ax = Vector((R(-.2, .2), R(-.2, .2), 1)).normalized()
        leaf(mb, p, ax, Vector((math.cos(a), math.sin(a), 0)), .75 * s, .5 * s, lin(col), bend=.05, fold=0, tip=lin(mix(col, (1, 1, 1), .25)))
def fingers(mb, p, s, col):
    for _ in range(9 if WEB else 14):
        d = Vector((R(-.5, .5), R(-.5, .5), 1)).normalized(); o = p + Vector((R(-.15, .15) * s, R(-.15, .15) * s, 0)); L = R(.2, .4) * s
        tube(mb, [o, o + d * L * .5, o + d * L], [.06 * s, .055 * s, .045 * s], lin(col), k=6)
KINDS = [branchy, branchy, branchy, brain, brain, table, fan, fingers, fingers]
KEEP = [(-2.0, -1.3, 1.1), (-.6, -.9, .9), (2.6, -.9, .8), (.4, -2.6, .9), (1.9, -2.3, .7), (3.6, -.3, 1.2), (1.3, -.6, .6)]
def free_spot(x, y, used, m):
    return all((x - a) ** 2 + (y - b) ** 2 > m * m for a, b in used)
used = []
n_c = 70 if WEB else 140
tries = 0
while len([1 for u in used]) < n_c and tries < 4000:
    tries += 1; x, y = R(X0 + .3, X1 - .3), R(Y0 + .3, Y1 - .3); z = H(x, y)
    if not isReef(x, y) or z > WL - .35 or (x - ISL[0]) ** 2 + (y - ISL[1]) ** 2 < 3.2: continue
    if not free_spot(x, y, used, .42) or any((x - a) ** 2 + (y - b) ** 2 < r * r for a, b, r in KEEP): continue
    used.append((x, y)); kind = random.choice(KINDS); s = R(.7, 1.25)
    kind(cor, Vector((x, y, z - .05)), s, random.choice(PAL))
for p in ARCH[3:12:3]:
    branchy(cor, p + Vector((0, 0, .45)), .7, random.choice(PAL))
# showstuk vooraan (klikbaar als koraal)
branchy(show, Vector((-.9, -1.0, H(-.9, -1.0) - .05)), 1.6, (.98, .38, .6), depth=2)
brain(show, Vector((-1.75, -.6, H(-1.75, -.6) - .08)), 1.3, (.7, .78, .38))
fingers(show, Vector((-.2, -.35, H(-.2, -.35))), 1.2, (1., .6, .22))

# ---------- zeegras ----------
grass = MB()
for k in range(160 if WEB else 420):
    x, y = R(-6.2, -2.4), R(-4.4, -2.0)
    if isReef(x, y): continue
    p = Vector((x, y, H(x, y) - .02)); a = R(0, 6.28)
    leaf(grass, p, Vector((R(-.25, .25), R(-.25, .25), 1)), Vector((math.cos(a), math.sin(a), 0)), R(.6, 1.15), .07, lin((.3, .6, .2)), bend=R(.1, .35), fold=0, tip=lin((.55, .75, .3)))

# ---------- dieren ----------
def fin(F, base, d, L, W, col, tip=None, n=(0, 1, 0)): feather(F, base, d, n, L, W, col, tip=tip, bend=.05)
def clownvis(o, yaw, sc):
    F = Fr(o, yaw, sc)
    def cc(lp, d):
        x = lp.x
        for a, b in ((.1, .14), (-.02, .03), (-.15, -.12)):
            if a - .012 < x < b + .012: return (.05, .05, .05) if (x < a or x > b) else (1, 1, 1)
        return (1, .42, .05)
    ell(F, (0, 0, 0), (.2, .065, .11), None, colf=cc, seg=20, ring=12)
    eye(F, (.14, .045, .025), .018, (1, .6, .2)); eye(F, (.14, -.045, .025), .018, (1, .6, .2))
    fin(F, (-.18, 0, 0), (-1, 0, .15), .12, .15, (1, .42, .05), (.05, .05, .05))
    fin(F, (.02, 0, .09), (-.6, 0, 1), .08, .17, (1, .42, .05), (.05, .05, .05))
    for s_ in (1, -1): fin(F, (.07, .05 * s_, -.03), (-.6, .5 * s_, -.4), .07, .06, (1, .5, .1), n=(0, 0, 1))
def anemoon(p, sc):
    F = Fr(p, 0, sc)
    ell(F, (0, 0, .06), (.22, .22, .09), (.55, .3, .4))
    for i in range(60 if WEB else 110):
        a = R(0, 6.28); r = R(0, .2); b = Vector((math.cos(a) * r, math.sin(a) * r, .12))
        d = Vector((math.cos(a) * (.3 + r * 2), math.sin(a) * (.3 + r * 2), 1)).normalized(); L = R(.18, .3)
        pts = [b, b + d * L * .5 + Vector((R(-.03, .03), R(-.03, .03), 0)), b + d * L]
        limb(F, pts, (.028, .025, .022), lambda q, t: mix((.95, .55, .25), (1, .8, .55), t), k=6)
def vis(F, body, colf, fincol, tipcol=None, tail=.16, dors=.14):
    ell(F, (0, 0, 0), body, None, colf=colf, seg=22, ring=12)
    fin(F, (-body[0] * .92, 0, 0), (-1, 0, .3), tail, tail * .9, fincol, tipcol); fin(F, (-body[0] * .92, 0, 0), (-1, 0, -.3), tail, tail * .9, fincol, tipcol)
    fin(F, (0, 0, body[2] * .9), (-.5, 0, 1), dors * .6, dors * 1.3, fincol, tipcol)
    for s_ in (1, -1): fin(F, (body[0] * .3, body[1] * .9 * s_, -body[2] * .2), (-.6, .6 * s_, -.3), body[0] * .3, body[2] * .4, fincol, n=(0, 0, 1))
def papegaaivis(o, yaw, sc):
    F = Fr(o, yaw, sc)
    vis(F, (.3, .09, .15), lambda lp, d: mix((.2, .75, .7), (.3, .45, .9), .5 + .5 * math.sin(lp.x * 25)) if nz(lp, 30) < .25 else (.95, .5, .7), (.3, .55, .85), (.95, .5, .7))
    ell(F, (.29, 0, -.01), (.05, .05, .045), (.85, .9, .85)); eye(F, (.22, .055, .04), .02, (1, .8, .3)); eye(F, (.22, -.055, .04), .02, (1, .8, .3))
def rifhaai(o, yaw, sc):
    F = Fr(o, yaw, sc, pitch=.05)
    ell(F, (0, 0, 0), (.7, .12, .13), None, colf=lambda lp, d: (.92, .92, .9) if d.z < -.2 else (.48, .52, .56), seg=24, ring=12)
    ell(F, (.66, 0, -.01), (.14, .1, .08), (.48, .52, .56))
    eye(F, (.68, .07, .02), .016); eye(F, (.68, -.07, .02), .016)
    W_ = (.97, .97, .97)
    fin(F, (.05, 0, .1), (-.4, 0, 1), .26, .22, (.48, .52, .56), W_)
    fin(F, (-.68, 0, 0), (-.8, 0, .7), .34, .14, (.48, .52, .56), W_); fin(F, (-.68, 0, 0), (-.8, 0, -.5), .22, .12, (.48, .52, .56))
    for s_ in (1, -1): fin(F, (.3, .1 * s_, -.06), (-.4, 1 * s_, -.3), .3, .14, (.48, .52, .56), n=(0, 0, 1))
def schildpad(o, yaw, sc):
    F = Fr(o, yaw, sc, pitch=-.1)
    def shell(lp, d):
        if d.z < -.3: return (.85, .78, .55)
        v = noise.voronoi(lp * 7)[0][0]; return (.2, .15, .08) if v < .12 else mix((.42, .36, .18), (.58, .48, .25), .5 + .5 * nz(lp, 9))
    ell(F, (0, 0, 0), (.45, .35, .13), None, colf=shell, seg=28, ring=14)
    skin = lambda lp, d: mix((.45, .48, .35), (.6, .62, .48), .5 + .5 * nz(lp, 20))
    ell(F, (.52, 0, .02), (.13, .09, .08), None, colf=skin); eye(F, (.6, .06, .05), .016); eye(F, (.6, -.06, .05), .016)
    for s_ in (1, -1):
        fin(F, (.25, .3 * s_, -.02), (.2, 1 * s_, -.15), .62, .22, (.35, .4, .28), (.5, .55, .4), n=(0, 0, 1))
        fin(F, (-.38, .22 * s_, -.02), (-.6, .7 * s_, -.1), .22, .14, (.5, .52, .38), n=(0, 0, 1))
def doejong(o, yaw, sc):
    F = Fr(o, yaw, sc, pitch=.15)
    gr = lambda lp, d: mix((.6, .55, .5), (.5, .45, .42), .5 + .5 * nz(lp, 6)) if d.z > -.3 else (.72, .66, .6)
    ell(F, (0, 0, 0), (.72, .27, .25), None, colf=gr, seg=28, ring=14); ell(F, (.7, 0, -.04), (.19, .17, .16), None, colf=gr)
    ell(F, (.84, 0, -.13), (.08, .13, .08), (.62, .55, .5)); eye(F, (.8, .1, .03), .014); eye(F, (.8, -.1, .03), .014)
    for s_ in (1, -1): fin(F, (.42, .2 * s_, -.12), (.2, 1 * s_, -.6), .25, .12, (.52, .47, .44), n=(0, 0, 1))
    fin(F, (-.7, 0, 0), (-.6, 1, 0), .38, .2, (.52, .47, .44), n=(0, 0, 1)); fin(F, (-.7, 0, 0), (-.6, -1, 0), .38, .2, (.52, .47, .44), n=(0, 0, 1))
def zeester(o, yaw, sc):
    F = Fr(o, yaw, sc); cc = lambda q, t: mix((.95, .5, .2), (1, .72, .4), t)
    ell(F, (0, 0, .03), (.09, .09, .04), (.95, .5, .2))
    for k in range(5):
        a = 2 * math.pi * k / 5; c, s_ = math.cos(a), math.sin(a)
        limb(F, [(c * .03, s_ * .03, .03), (c * .15, s_ * .15, .03), (c * .28, s_ * .28 + .01, .02), (c * .36, s_ * .36, .015)], (.06, .045, .028, .012), cc)
def zeeegel(o, sc):
    F = Fr(o, 0, sc); ell(F, (0, 0, .06), (.1, .1, .07), (.12, .05, .15))
    for k in range(40 if WEB else 70):
        a = R(0, 6.28); e = R(.05, 1.4); d = Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)))
        limb(F, [Vector((0, 0, .06)) + d * .08, Vector((0, 0, .06)) + d * .36], (.012, .004), (.1, .05, .12), k=4)
def octopus(o, yaw, sc):
    F = Fr(o, yaw, sc); rc = lambda lp, d: mix((.8, .3, .2), (.9, .45, .3), .5 + .5 * nz(lp, 18))
    ell(F, (-.05, 0, .2), (.2, .16, .18), None, colf=rc, rot=(0, -.5, 0)); ell(F, (.08, 0, .1), (.11, .12, .09), None, colf=rc)
    eye(F, (.12, .09, .14), .022, (.95, .85, .4)); eye(F, (.12, -.09, .14), .022, (.95, .85, .4))
    for k in range(8):
        a = 2 * math.pi * (k + .5) / 8; c, s_ = math.cos(a), math.sin(a); cu = R(.6, 1.4) * (1 if k % 2 else -1)
        pts = [(c * .08 + .05, s_ * .08, .05)]
        for i in range(1, 6):
            t = i / 5; aa = a + cu * t * t; pts.append((math.cos(aa) * (.1 + .35 * t) + .05, math.sin(aa) * (.1 + .35 * t), .02 + .05 * t * t))
        limb(F, pts, (.045, .04, .032, .024, .015, .006), lambda q, t: (.85, .38, .26), k=6)
def mossel(o, yaw, sc):
    F = Fr(o, yaw, sc)
    sh = lambda lp, d: mix((.82, .8, .74), (.6, .58, .52), .5 + .5 * math.sin(lp.x * 60))
    for s_ in (1, -1): ell(F, (0, .08 * s_, .1), (.32, .07, .16), None, colf=sh, rot=(.25 * s_, 0, 0))
    ell(F, (0, 0, .2), (.3, .07, .06), None, colf=lambda lp, d: (.1, .7, .75) if nz(lp, 40) > -.1 else (.2, .35, .85))
def garnaal(o, yaw, sc):
    F = Fr(o, yaw, sc, pitch=-.2)
    for i in range(6):
        x = .12 - i * .05; ell(F, (x, 0, .02 * math.sin(i * .6)), (.04, .028, .03), None, colf=lambda lp, d: (1, 1, 1) if abs(d.y) < .25 and d.z > 0 else (.9, .15, .12))
    fin(F, (-.18, 0, .02), (-1, 0, 0), .07, .07, (.9, .15, .12), (1, 1, 1), n=(0, 0, 1))
    for s_ in (1, -1):
        limb(F, [(.15, .015 * s_, .03), (.3, .08 * s_, .12), (.48, .15 * s_, .1)], (.005, .004, .003), (1, 1, 1), k=4)
        for i in range(3): limb(F, [(.08 - i * .05, .02 * s_, -.01), (.09 - i * .05, .07 * s_, -.06)], (.006, .004), (.95, .9, .9), k=4)
def visjes(c, n):
    for _ in range(n):
        F = Fr(c + Vector((R(-.8, .8), R(-.5, .5), R(-.35, .35))), R(.2, .6), .35)
        ell(F, (0, 0, 0), (.1, .03, .045), (1, .5, .25), seg=8, ring=6); fin(F, (-.09, 0, 0), (-1, 0, 0), .06, .06, (1, .55, .3))

def on(x, y, dz=0): return Vector((x, y, H(x, y) + dz))
ap = on(-2.0, -1.3, -.02); anemoon(ap, 1.6); done('zeeanemoon')
clownvis(ap + Vector((.15, -.75, .7)), -.6, 1.6); clownvis(ap + Vector((.6, -.3, 1.0)), -1.0, 1.3); done('clownvis')
garnaal(on(-1.3, -1.55, .02), -.6, 1.8); done('poetsgarnaal')
schildpad(Vector((-.5, -1.0, -.75)), -.5, 1.4); done('zeeschildpad')
rifhaai(Vector((3.6, -.3, -1.75)), 2.6, 1.3); done('rifhaai')
papegaaivis(Vector((1.3, -.6, -1.55)), -2.4, 1.4); done('papegaaivis')
doejong(Vector((-5.4, -3.1, -1.6)), .15, 1.1); done('doejong')
zeester(on(1.0, -3.6, .01), .4, 1.6); done('zeester')
zeeegel(on(1.75, -2.2, -.02), 1.3); zeeegel(on(2.15, -2.5, -.02), 1.0); done('zee_egel')
octopus(on(.4, -2.6, -.02), .5, 1.5); done('octopus')
mossel(on(2.6, -.9, -.06), -.4, 1.5); done('reuzenmossel')
visjes(Vector((.3, 1.2, -.75)), 18 if WEB else 30); visjes(Vector((-3.4, 1.4, -.5)), 10 if WEB else 18)
ani.obj('Visjes', M_ANI); ani = MB()

gm.obj('Bodem', M_SOIL); rock.obj('Rots', M_SOIL); cor.obj('Koraal', M_LEAF); show.obj('org_koraal', M_LEAF); grass.obj('org_zeegras', M_LEAF)
water.obj('Water', M_WATER)
if WEB:
    kw = dict(filepath=sys.argv[-1], export_format='GLB', export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7,
              export_vertex_color='ACTIVE', export_cameras=False, export_lights=False)
    try: bpy.ops.export_scene.gltf(**kw)
    except TypeError: kw.pop('export_vertex_color'); bpy.ops.export_scene.gltf(**kw)
    print('glb', sys.argv[-1], os.path.getsize(sys.argv[-1])); sys.exit(0)

# ---------- licht, camera, render ----------
w = bpy.data.worlds.new('lucht'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (.55, .72, .9, 1); bg.inputs['Strength'].default_value = 1.0
sd = bpy.data.lights.new('zon', 'SUN'); sd.energy = 4.0; sd.angle = .1; sd.color = (1, .97, .9)
so = bpy.data.objects.new('zon', sd); so.rotation_euler = (math.radians(35), 0, math.radians(-30)); sc.collection.objects.link(so)
cd = bpy.data.cameras.new('cam'); cd.lens = 38
co = bpy.data.objects.new('cam', cd); sc.collection.objects.link(co); sc.camera = co
co.location = (-9.8, -14.8, 6.8)
tgt = Vector((-.2, -.2, -1.6)); co.rotation_euler = (tgt - co.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = int(sys.argv[2]) if len(sys.argv) > 2 else 32
sc.cycles.use_denoising = True; sc.render.resolution_x = 1400; sc.render.resolution_y = 950
sc.cycles.transparent_max_bounces = 16
sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'
out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/koraalrif.png'
sc.render.filepath = out; bpy.ops.render.render(write_still=True); print('klaar', out)
if len(sys.argv) > 3:
    for nm, loc, tg in (('dichtbij1', (-5.5, -8.5, -.6), (-2.0, -1.6, -1.9)), ('dichtbij2', (3.0, -8.0, -.5), (2.5, -.8, -1.9))):
        co.location = loc; co.rotation_euler = (Vector(tg) - co.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = out.replace('.png', '_' + nm + '.png'); bpy.ops.render.render(write_still=True)
