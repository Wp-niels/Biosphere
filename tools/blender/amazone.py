# BioSphere – maquette tropisch regenwoud (Amazonegebied), gebouwd met Blender (bpy).
# Gebruik: python3 tools/blender/amazone.py [uit.png] [uit.glb]
# Referentie: docs/referenties/amazone-maquette.webp
import bpy, math, random, sys
from mathutils import Vector, Matrix, noise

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
    def __init__(s): s.v, s.f, s.c = [], [], []
    def add(s, verts, faces, cols):
        o = len(s.v); s.v += verts; s.c += cols; s.f += [tuple(i + o for i in f) for f in faces]
    def obj(s, name, mat, smooth=True):
        me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in s.v], [], s.f); me.update()
        at = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
        flat = []
        for c in s.c: flat += [c[0], c[1], c[2], 1.0]
        at.data.foreach_set('color', flat)
        me.polygons.foreach_set('use_smooth', [smooth] * len(me.polygons))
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

# ---------- maten ----------
X0, X1, Y0, Y1, ZB = -5.0, 5.0, -3.5, 3.5, -1.5
WL = -0.2  # waterspiegel
def riverT(x, y):
    e = 1.75 + .35 * math.sin(y * .55 + .6)
    return ss(e - .2, e + 1.1, x)
def H(x, y):
    p = (x, y, 0)
    land = .07 * nz(p, .45, 1.3) + .035 * nz(p, 1.6, 2.1) + .05
    bed = -.85 + .06 * nz(p, .8, 4.0)
    return land * (1 - riverT(x, y)) + bed * riverT(x, y)
def onLand(x, y): return H(x, y) > WL + .08 and x < 1.7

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

# ---------- bodemblok ----------
NX, NY, NR = 150, 105, 14
soil = MB()
def topcol(x, y, z):
    p = (x, y, 0)
    if z < WL + .03:
        d = ss(WL, -.85, z); return lin(mix((.66, .6, .42), (.5, .5, .36), d))
    a = .5 + .5 * nz(p, 1.3, 7); b = nz(p, 3.5, 9)
    c = mix((.36, .23, .12), (.22, .14, .08), a)
    if b > .25: c = mix(c, (.30, .38, .14), min(1, (b - .25) * 3))
    return lin(c)
V, F, C = [], [], []
for j in range(NY + 1):
    for i in range(NX + 1):
        x = X0 + (X1 - X0) * i / NX; y = Y0 + (Y1 - Y0) * j / NY; z = H(x, y)
        V.append(Vector((x, y, z))); C.append(topcol(x, y, z))
for j in range(NY):
    for i in range(NX):
        a = j * (NX + 1) + i; F.append((a, a + 1, a + NX + 2, a + NX + 1))
soil.add(V, F, C)
def wallcol(p, top):
    d = top - p.z
    base = mix((.47, .27, .14), (.40, .22, .11), .5 + .5 * nz(p, 1.1, 3))
    if nz(p, 9, 5) > .35: base = mul(base, .75)
    if nz(p, 7, 11) > .45: base = mix(base, (.62, .45, .30), .5)
    c = mix((.17, .11, .07), base, ss(.08, .32, d))
    return lin(mul(c, 1 - .25 * ss(-1.0, -1.5, p.z)))
def wall(edge):
    V, F, C = [], [], []
    n = len(edge)
    for (x, y) in edge:
        t = H(x, y)
        for r in range(NR + 1):
            z = t + (ZB - t) * r / NR; p = Vector((x, y, z)); V.append(p); C.append(wallcol(p, t))
    for i in range(n - 1):
        for r in range(NR):
            a = i * (NR + 1) + r; b = (i + 1) * (NR + 1) + r; F.append((a, a + 1, b + 1, b))
    soil.add(V, F, C)
xs = [X0 + (X1 - X0) * i / NX for i in range(NX + 1)]; ys = [Y0 + (Y1 - Y0) * j / NY for j in range(NY + 1)]
wall([(x, Y0) for x in xs]); wall([(x, Y1) for x in reversed(xs)]); wall([(X0, y) for y in reversed(ys)]); wall([(X1, y) for y in ys])
soil.add([Vector((X0, Y0, ZB)), Vector((X1, Y0, ZB)), Vector((X1, Y1, ZB)), Vector((X0, Y1, ZB))], [(0, 3, 2, 1)], [lin((.2, .12, .07))] * 4)
soil.obj('Bodem', M_SOIL, smooth=True)

# wortels en mierennest in de doorsnede (voorkant en linkerkant)
deco = MB()
rootc = lambda p, t: lin(mix((.62, .46, .30), (.45, .32, .2), t))
def wallroot(fixed, axis_const, a0, depth):
    pts, rr = [], []; a = a0; z = None
    for s in range(12):
        t = s / 11
        if axis_const == 'y': x, y = a, fixed
        else: x, y = fixed, a
        top = H(x, y); z = top - .05 - depth * t
        pts.append(Vector((x, y, z))); rr.append(.035 * (1 - .75 * t) + .006)
        a += R(-.12, .12) + .03 * math.sin(s)
    tube(deco, pts, rr, rootc, k=5)
    if depth > .5:
        b0 = pts[5]; sp = []; a2 = (b0.x if axis_const == 'y' else b0.y)
        for s in range(7):
            a2 += R(.03, .12) * (1 if R(0, 1) > .5 else -1); zz = b0.z - .1 * s
            sp.append(Vector((a2, fixed, zz)) if axis_const == 'y' else Vector((fixed, a2, zz)))
        tube(deco, sp, [.02 * (1 - s / 7) + .005 for s in range(7)], rootc, k=4)
for i in range(22):
    x = R(X0 + .2, 1.4)
    if H(x, Y0) > WL: wallroot(Y0 - .02, 'y', x, R(.3, 1.15))
for i in range(9): wallroot(X0 - .02, 'x', R(Y0 + .3, Y1 - .3), R(.3, 1.1))
# mierennest met schimmeltuin
NC = Vector((-1.5, Y0 - .016, -.82))
V, F, C = [NC], [], [lin((.09, .05, .03))]
for j in range(40):
    a = 2 * math.pi * j / 40; rr = 1 + .08 * math.sin(a * 5)
    V.append(NC + Vector((math.cos(a) * .62 * rr, 0, math.sin(a) * .3 * rr))); C.append(lin((.16, .09, .05)))
for j in range(40): F.append((0, 1 + (j + 1) % 40, 1 + j))
deco.add(V, F, C)
for i in range(70):
    a = R(0, math.pi * 2); r = math.sqrt(R(0, 1))
    p = NC + Vector((math.cos(a) * .42 * r, -.03 - R(0, .03), -.06 + math.sin(a) * .13 * r))
    blob(deco, p, .045, .04, .04, lin((.93, .9, .82)), rough=.3, seg=7, ring=5)
for (x0, x1) in ((-1.75, -1.9), (-1.2, -.95)):
    pts = [Vector((x0 + (x1 - x0) * t, Y0 - .015, NC.z + .25 + (H(x1, Y0) - .05 - NC.z - .25) * t)) for t in [i / 6 for i in range(7)]]
    tube(deco, pts, [.03] * 7, lin((.2, .12, .07)), k=6)
deco.obj('Wortels en nest', M_MISC)

# ---------- water ----------
wat = MB(); wc = [(1, 1, 1)]
xw = min(x for x in xs if any(H(x, y) < WL for y in ys)) - .05
wat.add([Vector((xw, Y0, WL)), Vector((X1, Y0, WL)), Vector((X1, Y1, WL)), Vector((xw, Y1, WL))], [(0, 1, 2, 3)], wc * 4)
def wface(edge, out):
    V, F = [], []
    for (x, y) in edge:
        h = H(x, y); V += [Vector((x + out[0], y + out[1], max(h, ZB))), Vector((x + out[0], y + out[1], WL))]
    for i in range(len(edge) - 1):
        a = 2 * i
        if H(*edge[i]) < WL or H(*edge[i + 1]) < WL: F.append((a, a + 2, a + 3, a + 1))
    wat.add(V, F, wc * len(V))
wface([(x, Y0) for x in xs if x > xw - .1], (0, -.004)); wface([(X1, y) for y in ys], (.004, 0)); wface([(x, Y1) for x in xs if x > xw - .1], (0, .004))
wat.obj('Water', M_WATER, smooth=False)

# ---------- planten ----------
bark = MB(); leaves = MB(); small = MB()
def barkc(p, t):
    c = mix((.36, .27, .19), (.25, .18, .12), .5 + .5 * nz(p, 4, 1))
    if nz(p, 2.2, 6) > .28 and t < .7: c = mix(c, (.26, .36, .13), .75)
    return lin(c)
GREENS = [(.17, .40, .11), (.25, .50, .14), (.34, .57, .17), (.13, .31, .09), (.42, .60, .20), (.22, .45, .16)]
branch_spots = []; trunk_spots = []
def clump(c, rc, n, tint):
    for i in range(n):
        d = Vector((R(-1, 1), R(-1, 1), R(-.45, 1))).normalized()
        r = rc * (.35 + .65 * math.sqrt(R(0, 1)))
        p = c + Vector((d.x * r, d.y * r, d.z * r * .62 + rc * .12))
        hz = Vector((d.x, d.y, 0)); hz = hz.normalized() if hz.length > .1 else Vector((1, 0, 0))
        ax = (hz + Vector((R(-.6, .6), R(-.6, .6), R(-.5, .2)))).normalized()
        nr = (Vector((0, 0, 1)) * 1.2 + d * .6 + Vector((R(-.3, .3), R(-.3, .3), 0))).normalized()
        g = random.choice(GREENS); g = mix(g, tint, .35)
        lit = ss(-.3, .9, (p.z - c.z) / rc); g = mix(mul(g, .7), mix(g, (.6, .75, .3), .15), lit)
        L = rc * R(.13, .2); leaf(leaves, p, ax, nr, L, L * R(.4, .52), lin(g), bend=R(.1, .3))
def tree(x, y, Ht, r0, nb, leavesPer, crown, buttress=False):
    z0 = H(x, y) - .06; lean = Vector((R(-.35, .35), R(-.35, .35), 0)); ph = R(0, 6)
    ts = [i / 13 for i in range(14)]
    pts = [Vector((x, y, z0)) + Vector((0, 0, Ht * .74 * t)) + lean * (t * t) + Vector((.07 * math.sin(t * 6 + ph), .07 * math.cos(t * 5 + ph), 0)) for t in ts]
    rad = [r0 * (1 - .5 * t) * (1 + 1.1 * max(0, .12 - t) / .12) for t in ts]
    tube(bark, pts, rad, barkc, k=14)
    trunk_spots.append((pts, rad))
    if buttress:
        for b in range(5):
            a = 2 * math.pi * b / 5 + R(-.3, .3); d = Vector((math.cos(a), math.sin(a), 0)); pr = Vector((-d.y, d.x, 0))
            Lb = r0 * R(3.2, 4.2); Hb = Ht * R(.13, .17); m = 9; V, F, C = [], [], []
            for i in range(m + 1):
                s = i / m; q = Vector((x, y, 0)) + d * (r0 * .6 + Lb * s) + pr * (.12 * math.sin(s * 3 + a)); g = H(q.x, q.y) - .04
                hz = g + Hb * (1 - s) ** 2.2 + .02; th = r0 * .28 * (1 - .7 * s) + .015
                for side in (-1, 1):
                    V += [Vector((q.x, q.y, g)) + pr * th * side, Vector((q.x, q.y, hz)) + pr * th * side * .4]
                    C += [barkc(Vector((q.x, q.y, g)), .5), barkc(Vector((q.x, q.y, hz)), .5)]
            for i in range(m):
                a0 = i * 4
                F += [(a0, a0 + 4, a0 + 5, a0 + 1), (a0 + 2, a0 + 3, a0 + 7, a0 + 6), (a0 + 1, a0 + 5, a0 + 7, a0 + 3)]
            bark.add(V, F, C)
    tips = []
    for b in range(nb):
        a = 2 * math.pi * b / nb + R(-.35, .35); el = R(.5, .95)
        si = random.randint(int(len(pts) * .68), len(pts) - 1); st = pts[si]
        d = Vector((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el)))
        L = Ht * R(.2, .3) * crown; bp = []; m = 7
        for i in range(m + 1):
            s = i / m; dd = (d + Vector((0, 0, .5 * s))).normalized(); bp.append(st + dd * L * s)
        rr = [rad[si] * .55 * (1 - .65 * s / 1) + .01 for s in [i / m for i in range(m + 1)]]
        tube(bark, bp, rr, barkc, k=8)
        branch_spots.append((bp[3], rr[3]))
        end = bp[-1]; tips.append(end)
        for k in (-1, 1):
            d2 = (Matrix.Rotation(k * R(.5, .9), 3, 'Z') @ d + Vector((0, 0, .25))).normalized(); L2 = L * R(.35, .5)
            sp = [bp[5] + d2 * L2 * (i / 4) + Vector((0, 0, .15 * L2 * (i / 4) ** 2)) for i in range(5)]
            tube(bark, sp, [rr[5] * .6 * (1 - .5 * i / 4) + .006 for i in range(5)], barkc, k=6)
            tips.append(sp[-1])
    tips.append(pts[-1] + Vector((0, 0, Ht * .06)))
    tint = random.choice(GREENS); rc = Ht * .15 * crown
    for t in tips: clump(t, rc * R(.9, 1.2), int(leavesPer * 2.4), tint)
    return pts
TREES = [(-3.4, .9, 9.6, .30, 6, 200, 1.15, True), (-.3, 2.0, 8.8, .27, 6, 190, 1.1, True),
         (-2.0, -1.5, 6.6, .19, 5, 150, 1.0, False), (.9, -.5, 6.0, .17, 5, 140, 1.0, False), (-4.3, -2.3, 5.6, .16, 4, 140, 1.0, False),
         (1.0, 2.7, 6.8, .18, 5, 140, 1.0, False), (-2.6, 2.9, 6.2, .17, 5, 140, 1.0, False), (-4.4, 2.6, 6.0, .17, 4, 130, 1.0, False),
         (-1.0, .2, 3.4, .11, 4, 90, 1.0, False), (-2.8, -.2, 2.9, .10, 3, 80, 1.0, False), (.3, -2.5, 3.1, .10, 4, 90, 1.0, False),
         (-4.6, -.6, 3.2, .10, 3, 80, 1.0, False), (-3.2, -3.0, 2.6, .09, 3, 70, 1.0, False),
         (-1.4, 3.1, 7.2, .2, 5, 140, 1.1, False), (.6, 3.1, 5.4, .16, 4, 120, 1.0, False), (-4.6, .4, 7.0, .2, 5, 140, 1.1, False), (-1.7, -.4, 7.6, .22, 5, 150, 1.1, False)]
TPOS = []
for t in TREES:
    t = list(t); t[3] *= 1.3; t[2] *= .78; t[6] *= 1.25; tree(*t); TPOS.append((t[0], t[1], t[3]))
def free(x, y, m=.35): return onLand(x, y) and all((x - a) ** 2 + (y - b) ** 2 > (m + r) ** 2 for a, b, r in TPOS)

# lianen
lc = lambda p, t: lin(mix((.32, .30, .16), (.24, .26, .12), .5 + .5 * nz(p, 5)))
for i in range(16):
    p0, r0 = random.choice(branch_spots)
    gx, gy = p0.x + R(-.8, .8), p0.y + R(-.8, .8)
    if not onLand(gx, gy): gx, gy = p0.x, p0.y
    p1 = Vector((gx, gy, H(gx, gy) - .02)); m = 18; pts = []
    for k in range(m + 1):
        t = k / m; q = p0.lerp(p1, t); q.z -= math.sin(t * math.pi) * R(.3, .9) * (1 - t)
        q.x += .05 * math.sin(t * 17 + i); q.y += .05 * math.cos(t * 13 + i); pts.append(q)
    tube(bark, pts, [R(.018, .03)] * (m + 1), lc, k=5)
    for k in range(4, m, 3):
        leaf(leaves, pts[k], Vector((R(-1, 1), R(-1, 1), -.4)), Vector((0, 0, 1)), .16, .08, lin(random.choice(GREENS)))
for (pts, rad) in trunk_spots[:3]:
    m = 40; hp = []
    for k in range(m + 1):
        t = k / m; idx = min(len(pts) - 2, int(t * .7 * (len(pts) - 1))); c = pts[idx]; a = t * 14
        hp.append(c + Vector((math.cos(a), math.sin(a), 0)) * (rad[idx] + .03))
    tube(bark, hp, [.025] * (m + 1), lc, k=5)

# ondergroei
def broadleaf(x, y, s):
    z = H(x, y); n = random.randint(5, 8); g0 = random.choice([(.12, .38, .12), (.18, .45, .14), (.1, .32, .1)])
    for i in range(n):
        a = 2 * math.pi * i / n + R(-.3, .3); d = Vector((math.cos(a), math.sin(a), 0)); Ls = s * R(.35, .7)
        st = [Vector((x, y, z)) + d * Ls * t * .6 + Vector((0, 0, Ls * (1.0 * t - .35 * t * t))) for t in [k / 5 for k in range(6)]]
        tube(small, st, [.012 * s] * 6, lin(mix(g0, (.3, .45, .15), .4)), k=4)
        leaf(leaves, st[-1], d + Vector((0, 0, R(-.1, .25))), Vector((0, 0, 1)), s * R(.5, .75), s * R(.22, .32), lin(mix(g0, random.choice(GREENS), .3)), bend=.3, fold=.08)
def fern(x, y, s):
    z = H(x, y); n = random.randint(7, 10); g = random.choice([(.32, .58, .18), (.38, .62, .2), (.27, .5, .15)])
    for i in range(n):
        a = 2 * math.pi * i / n + R(-.2, .2); d = Vector((math.cos(a), math.sin(a), 0)); L = s * R(.5, .8); m = 10
        rib = [Vector((x, y, z)) + d * L * t + Vector((0, 0, L * (.9 * t - .8 * t * t))) for t in [k / m for k in range(m + 1)]]
        tube(small, rib, [.006 * s] * (m + 1), lin(mul(g, .7)), k=3, cap=False)
        side = d.cross(Vector((0, 0, 1)))
        for k in range(1, m):
            w = L * .2 * (1 - k / m) + .02
            for sg in (-1, 1): leaf(leaves, rib[k], side * sg + d * .3, Vector((0, 0, 1)), w, w * .35, lin(g), bend=.15)
def palm(x, y, s):
    z = H(x, y); hgt = s * R(.9, 1.4); top = Vector((x + R(-.1, .1), y + R(-.1, .1), z + hgt))
    tube(bark, [Vector((x, y, z)).lerp(top, t / 6) for t in range(7)], [.035 * s] * 7, lin((.35, .3, .2)), k=6)
    g = (.25, .5, .16)
    for i in range(8):
        a = 2 * math.pi * i / 8 + R(-.2, .2); d = Vector((math.cos(a), math.sin(a), 0)); L = s * R(.7, .95); m = 9
        rib = [top + d * L * t + Vector((0, 0, L * (.5 * t - .75 * t * t))) for t in [k / m for k in range(m + 1)]]
        tube(small, rib, [.008 * s] * (m + 1), lin((.3, .42, .15)), k=3, cap=False)
        side = d.cross(Vector((0, 0, 1)))
        for k in range(1, m):
            w = L * .28 * (1 - .5 * k / m)
            for sg in (-1, 1): leaf(leaves, rib[k], side * sg + d * .5 + Vector((0, 0, -.4)), Vector((0, 0, 1)), w, w * .18, lin(g), bend=.2)
def bromelia(p, s, red=True):
    for i in range(16):
        a = 2 * math.pi * i / 16 * 2.4; th = R(.35, 1.25); d = Vector((math.cos(a) * math.sin(th), math.sin(a) * math.sin(th), math.cos(th)))
        inner = 1 - (th - .35) / .9
        col = mix((.2, .45, .15), (.88, .12, .16), ss(.35, .8, inner)) if red else (.25, .5, .16)
        leaf(leaves, p, d, Vector((0, 0, 1)).cross(d).cross(d) * -1, s * R(.32, .42), s * .07, lin(col), bend=.35, fold=.04, tip=lin(col))
    if red:
        for i in range(5): blob(small, p + Vector((R(-.02, .02) * s, R(-.02, .02) * s, s * (.08 + .04 * i))), .02 * s, .02 * s, .03 * s, lin((.95, .3, .12)), seg=6, ring=4)
def orchid(p, s, out):
    for i in range(3): leaf(leaves, p, out + Vector((R(-.4, .4), R(-.4, .4), -.2)), Vector((0, 0, 1)), s * .25, s * .08, lin((.2, .45, .15)), bend=.3)
    st = [p + out * s * .25 * t + Vector((0, 0, s * .35 * t - s * .1 * t * t)) for t in [k / 6 for k in range(7)]]
    tube(small, st, [.006 * s] * 7, lin((.3, .45, .2)), k=3)
    for k in (3, 4, 5, 6):
        c = st[k] + Vector((0, 0, -.02 * s))
        for j in range(5):
            a = 2 * math.pi * j / 5; d = Vector((math.cos(a), math.sin(a) * .3, math.sin(a))).normalized()
            leaf(leaves, c, d, out, s * .075, s * .05, lin((.86, .4, .78)), bend=.05, tip=lin((.95, .55, .88)))
        blob(small, c + out * .01 * s, .012 * s, .012 * s, .012 * s, lin((.75, .15, .45)), seg=5, ring=4)
def mushroom(p, s):
    st = [p + Vector((0, 0, .14 * s * t / 4)) for t in range(5)]
    tube(small, st, [.022 * s] * 5, lin((.9, .85, .72)), k=6)
    blob(small, st[-1] + Vector((0, 0, .01 * s)), .085 * s, .085 * s, .045 * s, None, rough=.05, seg=12, ring=6,
         colf=lambda q, d: lin((.62, .45, .3)) if d.z > .1 else lin((.88, .82, .7)))

cnt = {'b': 0, 'f': 0}
for i in range(400):
    x, y = R(X0 + .2, 1.5), R(Y0 + .2, Y1 - .2)
    if not free(x, y, .25): continue
    r = R(0, 1)
    if r < .4 and cnt['b'] < 34: broadleaf(x, y, R(.8, 1.3)); cnt['b'] += 1
    elif r < .8 and cnt['f'] < 30: fern(x, y, R(.7, 1.2)); cnt['f'] += 1
for (x, y) in ((-1.6, .9), (-4.0, 1.6), (.6, 1.2), (-2.3, -2.6), (-4.6, -1.5), (.2, -1.5)):
    if free(x, y, .2): palm(x, y, R(1.1, 1.5))
for (x, y, s) in ((-.6, -1.2, 1.5), (-2.9, -1.9, 1.3), (.9, -2.2, 1.2), (-3.9, .1, 1.1)):
    if onLand(x, y): bromelia(Vector((x, y, H(x, y))), s)
for (pts, rad) in trunk_spots[:4]:
    for k in (6, 8):
        a = R(0, 6.28); o = Vector((math.cos(a), math.sin(a), 0))
        bromelia(pts[k] + o * rad[k] * .9, .7)
for (p, r) in random.sample(branch_spots, 6): bromelia(p + Vector((0, 0, r)), .6)
for (pts, rad) in trunk_spots[:3]:
    a = R(0, 6.28); o = Vector((math.cos(a), math.sin(a), 0)); orchid(pts[5] + o * rad[5], 1.2, o)

# omgevallen boomstam met paddenstoelen
lg = [Vector((-4.7 + 2.4 * t, -2.9 + .55 * t, 0)) for t in [k / 10 for k in range(11)]]
for q in lg: q.z = H(q.x, q.y) + .12
tube(bark, lg, [.2 - .03 * k / 10 for k in range(11)], barkc, k=12)
for (k, s) in ((3, 1.0), (4, .8), (5, 1.2), (7, .9)): mushroom(lg[k] + Vector((R(-.05, .05), -.12, .12)), s)
for (x, y, s) in ((-2.0, -2.9, 1.3), (-2.15, -2.75, 1.0), (-1.85, -2.7, .8)): mushroom(Vector((x, y, H(x, y))), s)

# strooisel
LITTER = [(.55, .32, .14), (.45, .25, .1), (.62, .42, .18), (.35, .2, .1), (.5, .38, .15), (.4, .3, .12)]
for i in range(2600):
    x, y = R(X0 + .05, 1.7), R(Y0 + .05, Y1 - .05)
    if H(x, y) < WL + .02: continue
    a = R(0, 6.28); leaf(small, Vector((x, y, H(x, y) + .012)), Vector((math.cos(a), math.sin(a), R(-.05, .05))), Vector((0, 0, 1)), R(.07, .12), R(.035, .06), lin(random.choice(LITTER)), bend=-.05, fold=.04)

# stenen langs de oever
for i in range(40):
    y = R(Y0 + .2, Y1 - .2); e = 1.75 + .35 * math.sin(y * .55 + .6); x = e + R(.05, .75)
    z = H(x, y); s = R(.06, .17)
    blob(small, Vector((x, y, z + s * .2)), s * 1.3, s, s * .65, None, rough=.3, seg=9, ring=6,
         colf=lambda q, d: lin((.32, .38, .18)) if d.z > .6 and nz(q, 9) > 0 else lin(mul((.52, .48, .42), .8 + .3 * nz(q, 6))))

# reuzenwaterlelies
for (x, y, r) in ((3.0, -1.6, .42), (3.9, -.4, .5), (3.2, .9, .36), (4.3, 1.9, .45), (2.7, 2.6, .3), (4.4, -2.5, .38), (3.6, -2.9, .28)):
    c = Vector((x, y, WL + .012)); n = 32; V = [c]; C = [lin((.28, .52, .18))]; F = []
    for j in range(n):
        a = 2 * math.pi * j / n; d = Vector((math.cos(a), math.sin(a), 0))
        V += [c + d * r, c + d * r * 1.05 + Vector((0, 0, .05))]; C += [lin((.3, .55, .2)), lin((.55, .25, .18))]
    for j in range(n):
        a = 1 + 2 * j; b = 1 + 2 * ((j + 1) % n); F += [(0, a, b), (a, a + 1, b + 1, b)]
    small.add(V, F, C)

bark.obj('Stammen en takken', M_BARK); leaves.obj('Bladeren', M_LEAF); small.obj('Kleine planten', M_MISC)

# ---------- licht, camera, render ----------
w = bpy.data.worlds.new('lucht'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (.55, .7, .88, 1); bg.inputs['Strength'].default_value = .9
sd = bpy.data.lights.new('zon', 'SUN'); sd.energy = 3.6; sd.angle = .12; sd.color = (1, .96, .88)
so = bpy.data.objects.new('zon', sd); so.rotation_euler = (math.radians(48), 0, math.radians(-35)); sc.collection.objects.link(so)
cd = bpy.data.cameras.new('cam'); cd.lens = 40
co = bpy.data.objects.new('cam', cd); sc.collection.objects.link(co); sc.camera = co
co.location = (-14.0, -17.0, 12.0)
tgt = Vector((-.2, .3, 1.9)); co.rotation_euler = (tgt - co.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = int(sys.argv[3]) if len(sys.argv) > 3 else 40
sc.cycles.use_denoising = True; sc.render.resolution_x = 1400; sc.render.resolution_y = 950
sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'
out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/amazone.png'
sc.render.filepath = out
bpy.ops.render.render(write_still=True)
print('klaar', out)
if len(sys.argv) > 2 and sys.argv[2].endswith('.glb'):
    bpy.ops.export_scene.gltf(filepath=sys.argv[2], export_format='GLB', use_selection=False, export_draco_mesh_compression_enable=True)
