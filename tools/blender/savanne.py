# BioSphere – maquette savanne (Serengeti, droge tijd), gebouwd met Blender (bpy).
# Gebruik: python3 tools/blender/savanne.py [uit.png] [uit.glb]   (ontwerprender)
#          python3 tools/blender/savanne.py --web uit.glb           (lichte versie voor de website)
# Referentie: foto Serengeti van de docent (droge tijd, schermacacia's, goudgeel gras)
import bpy, math, random, sys, os
WEB = '--web' in sys.argv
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


# ---------- maten en terrein ----------
X0, X1, Y0, Y1, ZB = -6.4, 6.4, -4.6, 4.6, -1.3
WL = -0.12                      # waterspiegel van de drinkplaats
PC = Vector((2.7, -0.9, 0)); PR = 1.25   # drinkplaats: midden en straal
ROCKS = [(-4.6, 3.3, .9), (-3.5, 3.9, .6), (-5.4, 2.4, .5)]  # kopje (granietrotsen)
def pdist(x, y):
    dx, dy = x - PC.x, (y - PC.y) * 1.25
    return math.sqrt(dx * dx + dy * dy) * (1 + .12 * nz((x, y, 0), 1.4, 3))
def H(x, y):
    p = (x, y, 0)
    h = .09 * nz(p, .35, 1.3) + .03 * nz(p, 1.5, 2.1) + .06 + .25 * ss(1.5, 4.6, y) * ss(-1, -6, x)
    return h - .55 * ss(PR + .5, PR * .25, pdist(x, y))
def inPool(x, y, m=0.0): return pdist(x, y) < PR + .25 + m
def onRock(x, y, m=0.0): return any((x - a) ** 2 + (y - b) ** 2 < (r * 1.15 + m) ** 2 for a, b, r in ROCKS)

# ---------- materialen ----------
def mat(name, rough=.6, sub=0.0, spec=.3):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; nt.links.new(a.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    for k, v in (('Subsurface Weight', sub), ('Specular IOR Level', spec)):
        if k in b.inputs: b.inputs[k].default_value = v
    if sub and 'Subsurface Radius' in b.inputs: b.inputs['Subsurface Radius'].default_value = (.05, .1, .02)
    return m
M_SOIL = mat('bodem', .95, spec=.1); M_BARK = mat('schors', .9, spec=.1); M_LEAF = mat('blad', .7, sub=.03, spec=.2)
M_GRASS = mat('gras', .8, sub=.12, spec=.2); M_MISC = mat('overig', .7); M_ROCK = mat('rots', .85, spec=.2)
M_WATER = bpy.data.materials.new('water'); M_WATER.use_nodes = True
nt = M_WATER.node_tree; nt.nodes.clear()
o_ = nt.nodes.new('ShaderNodeOutputMaterial'); mx = nt.nodes.new('ShaderNodeMixShader'); tr = nt.nodes.new('ShaderNodeBsdfTransparent')
gl = nt.nodes.new('ShaderNodeBsdfGlossy'); fr = nt.nodes.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.33
tr.inputs['Color'].default_value = (.55, .62, .55, 1); gl.inputs['Roughness'].default_value = .05
nt.links.new(fr.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(gl.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o_.inputs['Surface'])

# ---------- bodemblok (rode savannegrond) ----------
NX, NY, NR = (110, 80, 8) if WEB else (170, 124, 12)
soil = MB()
def topcol(x, y, z):
    p = (x, y, 0); d = pdist(x, y)
    if d < PR + .55:  # modderige oever
        return lin(mix((.40, .30, .20), (.62, .50, .34), ss(PR * .6, PR + .55, d)))
    a = .5 + .5 * nz(p, 1.3, 7)
    return lin(mix((.70, .56, .34), (.60, .43, .26), a))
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
    base = mix((.66, .34, .18), (.55, .27, .14), .5 + .5 * nz(p, 1.1, 3))   # rode lateriet
    if nz(p, 8, 5) > .55: base = mix(base, (.74, .56, .38), .35)              # kalkknollen
    c = mix((.36, .25, .16), base, ss(.05, .22, d))                         # dunne bovenlaag
    return lin(mul(c, 1 - .2 * ss(-.8, -1.3, p.z)))
def wall(edge):
    V, F, C = [], [], []
    for (x, y) in edge:
        t = H(x, y)
        for r in range(NR + 1):
            z = t + (ZB - t) * r / NR; p = Vector((x, y, z)); V.append(p); C.append(wallcol(p, t))
    for i in range(len(edge) - 1):
        for r in range(NR):
            a = i * (NR + 1) + r; b = (i + 1) * (NR + 1) + r; F.append((a, a + 1, b + 1, b))
    soil.add(V, F, C)
xs = [X0 + (X1 - X0) * i / NX for i in range(NX + 1)]; ys = [Y0 + (Y1 - Y0) * j / NY for j in range(NY + 1)]
wall([(x, Y0) for x in xs]); wall([(x, Y1) for x in reversed(xs)]); wall([(X0, y) for y in reversed(ys)]); wall([(X1, y) for y in ys])
soil.add([Vector((X0, Y0, ZB)), Vector((X1, Y0, ZB)), Vector((X1, Y1, ZB)), Vector((X0, Y1, ZB))], [(0, 3, 2, 1)], [lin((.3, .16, .09))] * 4)
soil.obj('Bodem', M_SOIL)

# graswortels in de doorsnede
deco = MB()
for i in range(160):
    x = R(X0 + .1, X1 - .1); t = H(x, Y0)
    if inPool(x, Y0): continue
    for k in range(3):
        pts = [Vector((x + R(-.02, .02) + .03 * k * s, Y0 - .012, t - .02 - s * R(.12, .3))) for s in (0, .33, .66, 1)]
        tube(deco, pts, [.008, .006, .004, .002], lin((.55, .42, .28)), k=3, cap=False)
deco.obj('Graswortels', M_MISC)

# ---------- water ----------
wat = MB(); r = PR + .6
wat.add([Vector((PC.x - r, PC.y - r, WL)), Vector((PC.x + r, PC.y - r, WL)), Vector((PC.x + r, PC.y + r, WL)), Vector((PC.x - r, PC.y + r, WL))], [(0, 1, 2, 3)], [(1, 1, 1)] * 4)
wat.obj('org_drinkplaats', M_WATER, smooth=False)

# ---------- rotsen (kopje) ----------
rk = MB()
for (x, y, s) in ROCKS:
    for k in range(4):
        c = Vector((x + R(-.3, .3) * s, y + R(-.3, .3) * s, H(x, y) + s * R(.1, .3)))
        blob(rk, c, s * R(.55, .8), s * R(.45, .7), s * R(.35, .55), None, rough=.22, seg=16, ring=10,
             colf=lambda p, d: lin(mix((.48, .44, .40), (.62, .58, .52), .5 + .5 * nz(p, 3, 2)) if d.z > -.2 else (.3, .27, .24)))
rk.obj('Rotsen', M_ROCK)

# ---------- termietenheuvel ----------
TM = Vector((-4.5, -2.6, 0)); TM.z = H(TM.x, TM.y)
term = MB()
tc = lambda p, t: lin(mix((.68, .38, .20), (.56, .30, .16), .5 + .5 * nz(p, 4, 8)))
for (dx, dy, h, r0) in ((0, 0, 1.5, .42), (.25, .12, 1.0, .22), (-.2, .18, .75, .2), (.05, -.25, .55, .2)):
    pts = []; rr = []
    for i in range(11):
        t = i / 10; pts.append(Vector((TM.x + dx + .06 * math.sin(t * 5 + dx * 9), TM.y + dy + .05 * math.cos(t * 4), TM.z - .05 + h * t)))
        rr.append(r0 * (1 - t) ** .8 * (1 + .15 * math.sin(t * 13 + dy * 7)) + .02)
    tube(term, pts, rr, tc, k=14)
blob(term, TM + Vector((0, 0, .02)), .75, .7, .25, None, rough=.2, seg=16, ring=10, colf=lambda p, d: tc(p, 0), top_only=True)
term.obj('org_termieten', M_MISC)

# ---------- acacia's (schermacacia) ----------
bark = MB(); leaves = MB(); small = MB()
ACOL = [(.20, .27, .08), (.25, .31, .10), (.17, .23, .07), (.29, .34, .12)]
barkc = lambda p, t: lin(mix((.30, .25, .20), (.20, .16, .13), .5 + .5 * nz(p, 5, 1)))
crowns = []
def acacia(x, y, Ht, Rc, nb, seed):
    random.seed(seed); z0 = H(x, y) - .05
    lean = Vector((R(-.25, .25), R(-.25, .25), 0)); hs = Ht * R(.3, .4)
    pts = [Vector((x, y, z0)) + Vector((0, 0, hs * t)) + lean * t * t for t in [i / 6 for i in range(7)]]
    tube(bark, pts, [Ht * .035 * (1 - .3 * i / 6) for i in range(7)], barkc, k=10)
    top = Ht * .78; base = pts[-1]
    for b in range(nb):  # takken waaieren schuin uit
        a = 2 * math.pi * b / nb + R(-.4, .4); rr = Rc * R(.45, .75)
        end = Vector((x + math.cos(a) * rr, y + math.sin(a) * rr, z0 + top + R(-.1, .1)))
        mid = base.lerp(end, .5) + Vector((R(-.15, .15), R(-.15, .15), -.1))
        bp = [base.lerp(mid, s / 3) if s <= 3 else mid.lerp(end, (s - 3) / 3) for s in range(7)]
        tube(bark, bp, [Ht * .022 * (1 - .7 * s / 6) + .006 for s in range(7)], barkc, k=7)
        for k in (-1, 1):  # zijtakjes onder het bladerdak
            d = (end - mid).normalized(); d2 = (Matrix.Rotation(k * R(.5, .9), 3, 'Z') @ d); d2.z = R(.2, .5)
            sp = [mid.lerp(end, .5) + d2 * Rc * .3 * (i / 3) for i in range(4)]
            tube(bark, sp, [.02, .015, .01, .005], barkc, k=5)
    # plat bladerdak in 2-3 lagen
    for (dz, sc_, n) in ((0, 1.0, 1), (.28, .72, 1), (-.18, .55, 1)):
        cx, cy = x + R(-.2, .2), y + R(-.2, .2); cz = z0 + top + dz; cr = Rc * sc_
        crowns.append((Vector((cx, cy, cz)), cr))
        cnt = int((1400 if WEB else 7000) * sc_ * sc_ * Rc / 2)
        for i in range(cnt):
            a = R(0, 6.28); r = cr * math.sqrt(R(0, 1)) * (1 + .1 * math.sin(a * 5 + seed))
            th = .22 * (1 - (r / cr) ** 2) + .05
            p = Vector((cx + math.cos(a) * r, cy + math.sin(a) * r, cz + R(-.5, 1) * th))
            ax = Vector((R(-1, 1), R(-1, 1), R(-.2, .2))); nr = Vector((R(-.3, .3), R(-.3, .3), 1))
            lit = ss(-th, th, p.z - cz); g = mix(mul(random.choice(ACOL), .55), random.choice(ACOL), lit)
            if R(0, 1) < .12: g = mix(g, (.55, .52, .28), .5)
            L = R(.05, .08); leaf(leaves, p, ax, nr, L, L * .55, lin(g), bend=.05)
    random.seed(seed + 99)
    return z0 + top
A1 = acacia(3.3, 2.4, 4.4, 2.2, 6, 11)   # grote acacia rechts (zoals op de foto)
A2 = acacia(-3.4, 0.9, 3.3, 1.6, 5, 23)  # acacia links
A3 = acacia(0.4, 3.5, 2.5, 1.2, 4, 37)   # jonge acacia (giraf eet ervan)
ACS = [(3.3, 2.4, 2.3), (-3.4, .9, 1.8), (.4, 3.5, 1.4)]

VRIJ = [(1.0, -.85), (.6, -1.9), (1.5, -2.7), (4.3, -2.8), (5.1, -1.7), (4.6, .7), (5.4, .1), (3.9, -3.7)]
# struiken rond de drinkplaats (groener, er is water)
for i in range(14):
    a = R(0, 6.28); r = PR + R(.6, 1.1); x, y = PC.x + math.cos(a) * r, PC.y + math.sin(a) * r / 1.25
    if not (X0 + .3 < x < X1 - .3 and Y0 + .3 < y < Y1 - .3) or R(0, 1) < .4: continue
    if any((x - a) ** 2 + (y - b) ** 2 < .9 ** 2 for a, b in VRIJ): continue  # plek vrijhouden voor dieren
    c = Vector((x, y, H(x, y) + .12)); s = R(.18, .3)
    blob(small, c, s, s, s * .7, None, rough=.4, seg=10, ring=7, colf=lambda p, d: lin(mix((.20, .30, .10), (.36, .44, .16), ss(-.6, .8, d.z) * (.6 + .4 * nz(p, 9)))))
small.obj('Struiken', M_LEAF)

# ---------- gras (olifantsgras / rode haver, goudgeel in de droge tijd) ----------
grass = MB()
GC = [(.86, .70, .40), (.80, .62, .33), (.92, .78, .48), (.74, .58, .30), (.88, .74, .44)]
def tuft(x, y, s):
    z = H(x, y) - .01; base = lin((.45, .36, .2)); n = 6 if WEB else 9
    gc = random.choice(GC)
    for k in range(n):
        a = R(0, 6.28); lean = R(.15, .55); L = s * R(.6, 1.0)
        d = Vector((math.cos(a) * lean, math.sin(a) * lean, 1)).normalized()
        side = Vector((-math.sin(a), math.cos(a), 0)) * .012
        p0 = Vector((x + R(-.03, .03), y + R(-.03, .03), z)); p1 = p0 + d * L * .5; p2 = p0 + d * L + Vector((math.cos(a), math.sin(a), 0)) * L * .25 * lean
        tip = lin(mix(gc, (.97, .9, .7), .35)); mid = lin(gc)
        grass.add([p0 - side, p0 + side, p1 + side * .7, p1 - side * .7, p2], [(0, 1, 2, 3), (3, 2, 4)], [base, base, mid, mid, tip])
NT = 5000 if WEB else 16000
for i in range(NT):
    x, y = R(X0 + .05, X1 - .05), R(Y0 + .05, Y1 - .05)
    if inPool(x, y) or onRock(x, y) or (x - TM.x) ** 2 + (y - TM.y) ** 2 < .7 ** 2: continue
    if nz((x, y, 0), .9, 17) < -.35 and R(0, 1) < .7: continue  # kale plekken
    tuft(x, y, R(.22, .42) * (1 + .3 * nz((x, y, 0), .6, 5)))
grass.obj('org_gras', M_GRASS)

# ---------- dieren ----------
ani = MB()
M_ANI = mat('dier', .6, sub=.04, spec=.3)
def done(nm):
    global ani
    ani.obj('org_' + nm, M_ANI); ani = MB()
class Fr:
    def __init__(s, o, yaw, sc):
        s.o = Vector(o); s.s = sc; s.M = Matrix.Rotation(yaw, 3, 'Z')
    def __call__(s, p): return s.o + s.M @ (Vector(p) * s.s)
    def d(s, v): return (s.M @ Vector(v)).normalized()
def ell(F, c, r, col, rot=(0, 0, 0), seg=18, ring=12, rough=.03, colf=None):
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
def eye(F, c, r=.012):
    ell(F, c, (r, r, r), (.03, .03, .03), seg=8, ring=6)
def legs(F, xs_, ys_, top, col, r0=.04, r1=.025, hoof=(.12, .1, .09)):
    for x in xs_:
        for y in ys_:
            limb(F, [(x, y, top), (x + .02, y, top * .55), (x - .01, y, top * .2), (x, y, .02)], (r0, r0 * .8, r1, r1 * .9), col, k=7)
            ell(F, (x + .01, y, .025), (r1 * 1.2, r1 * 1.1, .025), hoof, seg=8, ring=5)

def giraf(o, yaw, sc):
    F = Fr(o, yaw, sc)
    def pat(lp, d=None):
        v = noise.voronoi(Vector(lp) * 9)[0]
        if d is not None and d.z < -.5: return (.9, .82, .62)
        return (.93, .86, .66) if v[1] - v[0] < .09 else mix((.55, .30, .12), (.62, .36, .15), .5 + .5 * nz(lp, 6))
    ell(F, (0, 0, 1.28), (.5, .21, .26), None, rot=(0, .22, 0), colf=pat, seg=28, ring=18)
    for x, top in ((.3, 1.25), (-.32, 1.15)):
        for y in (-.1, .1):
            limb(F, [(x, y, top), (x + .02, y, top * .55), (x, y, top * .25), (x, y, .03)], (.07, .05, .035, .03), lambda p, t: pat(p) if t < .45 else (.9, .84, .68), k=8)
            ell(F, (x + .01, y, .03), (.04, .035, .03), (.15, .12, .1), seg=8, ring=5)
    nk = [(.36, 0, 1.38), (.5, 0, 1.75), (.63, 0, 2.12), (.76, 0, 2.45)]
    limb(F, nk, (.19, .14, .11, .085), lambda p, t: pat(p), k=12)
    limb(F, [(.3, 0, 1.55), (.5, 0, 1.95), (.7, 0, 2.4)], (.02, .02, .015), (.4, .22, .1), k=5)  # manen
    ell(F, (.84, 0, 2.47), (.17, .065, .075), None, rot=(0, .5, 0), colf=lambda lp, d: (.62, .40, .2) if lp[0] < .9 else (.45, .32, .22))
    for y in (-.04, .04):
        limb(F, [(.76, y, 2.53), (.74, y * 1.3, 2.66)], (.014, .012), (.3, .2, .12), k=5); ell(F, (.74, y * 1.3, 2.67), (.02, .02, .02), (.12, .08, .06))
        ell(F, (.72, y * 2.2, 2.55), (.05, .02, .015), (.62, .42, .22)); eye(F, (.82, y * 1.55, 2.52), .014)
    limb(F, [(-.48, 0, 1.25), (-.55, 0, .95), (-.56, 0, .7)], (.02, .015, .01), (.5, .3, .15), k=5)
    ell(F, (-.56, 0, .66), (.03, .03, .06), (.1, .08, .06))

def zebra(o, yaw, sc, graze=False):
    F = Fr(o, yaw, sc)
    def st(lp, d=None):
        x, z = lp[0], lp[2]
        if d is not None and d.z < -.7: return (.92, .9, .86)
        v = math.sin(x * 52 + z * (18 if x < -.15 else 6) + 2 * nz(lp, 3))
        return (.07, .06, .06) if v > .15 else (.94, .92, .88)
    ell(F, (0, 0, .62), (.34, .15, .17), None, colf=st, seg=36, ring=22)
    legsSt = lambda p, t: (.07, .06, .06) if math.sin(p.z * 70 / sc) > .2 else (.94, .92, .88)
    for x in (.22, -.24):
        for y in (-.075, .075):
            limb(F, [(x, y, .58), (x + .02, y, .32), (x - .01, y, .14), (x, y, .03)], (.055, .042, .028, .025), legsSt, k=8)
            ell(F, (x + .01, y, .03), (.03, .028, .028), (.08, .07, .06), seg=8, ring=5)
    hx = .62 if not graze else .58; hz = .82 if not graze else .22
    nk = [(.24, 0, .68), (.40, 0, (.86 + .68) / 2 if not graze else .45), (hx - .08, 0, hz + .02)]
    limb(F, nk, (.1, .075, .06), lambda p, t: st(F.M.inverted() @ ((p - F.o) / F.s)), k=10)
    limb(F, [(.22, 0, .78), (.42, 0, (.92 if not graze else .55)), (hx - .1, 0, hz + .1)], (.03, .03, .02), (.1, .08, .08), k=6)
    pitch = .5 if not graze else 1.35
    ell(F, (hx, 0, hz), (.17, .055, .065), None, rot=(0, pitch, 0), colf=lambda lp, d: (.12, .1, .1) if (lp[2] < hz - .06 if graze else lp[0] > hx + .08) else st(lp))
    for y in (-.04, .04):
        ell(F, (hx - .1 * (not graze), y * 1.4, hz + (.12 if not graze else .1)), (.02, .018, .05), (.9, .88, .84))
        eye(F, (hx - .03, y * 1.4, hz + .04), .011)
    limb(F, [(-.33, 0, .68), (-.4, 0, .5), (-.42, 0, .36)], (.02, .015, .012), (.9, .88, .84), k=5)
    ell(F, (-.42, 0, .32), (.025, .025, .05), (.08, .07, .06))

def gnoe(o, yaw, sc, graze=False):
    F = Fr(o, yaw, sc)
    body = lambda lp, d: mix((.30, .28, .27), (.40, .37, .34), .5 + .5 * nz(lp, 5)) if not (d.y * d.y > .4 and abs(lp[0]) < .2 and .55 < lp[2] < .72) else (.18, .17, .17)
    ell(F, (0, 0, .64), (.34, .16, .19), None, rot=(0, -.15, 0), colf=body, seg=26, ring=16)
    ell(F, (.18, 0, .74), (.2, .15, .17), None, colf=body, seg=20, ring=12)   # hoge schoft
    legs(F, (.2, -.24), (-.075, .075), .62, (.35, .32, .3), .05, .025, (.1, .09, .08))
    hz = .62 if not graze else .2; hx = .5
    limb(F, [(.25, 0, .8), (.4, 0, (hz + .8) / 2 + .05), (hx - .05, 0, hz + .12)], (.1, .08, .065), (.27, .25, .24), k=9)
    limb(F, [(.18, 0, .9), (.38, 0, (hz + .9) / 2 + .1), (hx - .05, 0, hz + .2)], (.025, .025, .02), (.08, .08, .08), k=5)  # manen
    ell(F, (hx + .05, 0, hz), (.18, .06, .07), None, rot=(0, 1.2 if not graze else 1.45, 0), colf=lambda lp, d: (.12, .11, .11) if lp[2] < hz - .05 else (.3, .28, .27))
    for k in (-1, 1):  # gebogen hoorns
        limb(F, [(hx - .05, k * .04, hz + .17), (hx - .06, k * .12, hz + .17), (hx - .03, k * .16, hz + .24), (hx - .06, k * .14, hz + .3)], (.022, .018, .014, .006), (.15, .13, .12), k=6)
        eye(F, (hx + .02, k * .055, hz + .1), .011)
    limb(F, [(hx, 0, hz - .08), (hx - .04, 0, hz - .2)], (.03, .012), (.8, .78, .72), k=5)  # baard
    limb(F, [(-.33, 0, .7), (-.4, 0, .5), (-.42, 0, .35)], (.02, .015, .012), (.08, .08, .08), k=5)

def olifant(o, yaw, sc):
    F = Fr(o, yaw, sc)
    skin = lambda lp, d: mix((.42, .38, .35), (.52, .47, .42), .5 + .5 * nz(lp, 8)) * 1 if d is None or d.z > -.3 else (.36, .32, .29)
    ell(F, (0, 0, 1.0), (.7, .45, .48), None, colf=skin, seg=36, ring=22, rough=.04)
    ell(F, (.66, 0, 1.18), (.3, .27, .33), None, colf=skin, seg=26, ring=16)
    for x in (.42, -.42):
        for y in (-.24, .24):
            limb(F, [(x, y, .8), (x + .02, y, .45), (x, y, .1), (x, y, .02)], (.18, .15, .14, .15), lambda p, t: skin(p, None), k=12)
    tk = [(.9, 0, 1.15), (1.0, 0, .9), (1.03, 0, .6), (1.02, 0, .35), (1.08, 0, .22), (1.14, 0, .25)]
    limb(F, tk, (.11, .09, .07, .06, .05, .04), lambda p, t: skin(p, None), k=10)
    for k in (-1, 1):
        limb(F, [(.85, k * .12, .95), (1.0, k * .14, .78), (1.13, k * .12, .72)], (.04, .035, .015), (.92, .88, .76), k=7)  # slagtanden
        ell(F, (.55, k * .33, 1.18), (.26, .05, .36), None, rot=(0, 0, k * .5), colf=lambda lp, d: (.40, .36, .34), seg=20, ring=12)  # oren
        eye(F, (.86, k * .2, 1.25), .02)
    limb(F, [(-.68, 0, 1.1), (-.76, 0, .8), (-.78, 0, .55)], (.03, .02, .015), (.4, .36, .33), k=5)

def leeuw(o, yaw, sc):
    F = Fr(o, yaw, sc)
    fur = lambda lp, d: (.88, .74, .5) if d.z < -.3 else mix((.78, .58, .32), (.72, .52, .28), .5 + .5 * nz(lp, 6))
    ell(F, (0, 0, .2), (.42, .17, .17), None, colf=fur, seg=28, ring=16)
    ell(F, (.36, 0, .34), (.16, .2, .2), None, colf=lambda lp, d: mix((.42, .25, .12), (.55, .36, .18), .5 + .5 * nz(lp, 9)), rough=.25, seg=24, ring=14)  # manen
    ell(F, (.47, 0, .36), (.11, .1, .1), None, colf=fur)
    ell(F, (.56, 0, .32), (.06, .06, .05), (.86, .72, .5)); ell(F, (.615, 0, .335), (.015, .022, .012), (.2, .12, .1))
    for y in (-.06, .06): eye(F, (.55, y, .39), .011); ell(F, (.43, y * 1.6, .46), (.02, .03, .035), (.62, .45, .25))
    for y in (-.08, .08):
        limb(F, [(.28, y, .12), (.5, y, .04), (.66, y, .03)], (.05, .04, .035), fur(None, Vector((0, 0, 1))) if False else (.8, .62, .38), k=7)
        limb(F, [(-.3, y, .15), (-.2, y * 1.4, .05), (-.05, y * 1.5, .03)], (.07, .05, .035), (.78, .58, .34), k=7)
    limb(F, [(-.42, 0, .18), (-.65, .1, .05), (-.85, .2, .04)], (.025, .02, .015), (.78, .58, .34), k=5)
    ell(F, (-.88, .21, .045), (.04, .03, .03), (.25, .15, .08))

def gier(o, yaw, sc):
    F = Fr(o, yaw, sc)
    ell(F, (0, 0, .18), (.16, .11, .14), (.38, .30, .22), rot=(0, -.5, 0))
    limb(F, [(.08, 0, .26), (.13, 0, .34), (.16, 0, .36)], (.035, .025, .02), (.78, .65, .6), k=6)
    ell(F, (.18, 0, .36), (.05, .035, .035), (.7, .58, .55)); ell(F, (.235, 0, .35), (.025, .012, .015), (.65, .6, .5))
    ell(F, (.04, 0, .25), (.06, .09, .04), (.9, .86, .8))  # kraag
    for k in (-1, 1): ell(F, (-.04, k * .1, .17), (.17, .03, .1), (.25, .2, .15), rot=(0, -.6, 0))
    limb(F, [(0, -.04, .06), (0, -.04, 0)], (.012, .01), (.4, .4, .4)); limb(F, [(0, .04, .06), (0, .04, 0)], (.012, .01), (.4, .4, .4))

def mestkever(o, yaw, sc):
    F = Fr(o, yaw, sc)
    ell(F, (.12, 0, .08), (.08, .08, .08), (.35, .25, .14), rough=.2)  # mestbal
    ell(F, (0, 0, .03), (.04, .03, .02), (.06, .06, .05)); ell(F, (-.04, 0, .03), (.02, .02, .015), (.08, .08, .06))
    for x in (-.02, .01, .03):
        for k in (-1, 1): limb(F, [(x, k * .02, .02), (x, k * .05, .0)], (.004, .003), (.05, .05, .05), k=4)

def gpt(x, y): return Vector((x, y, H(x, y)))
giraf(gpt(-1.3, 2.3), -.3, 1.0); done('giraf')
olifant(gpt(-1.0, .0), -.75, 1.0); done('olifant')
zebra(gpt(1.0, -.85), 0.05, 1.0, graze=True); zebra(gpt(.6, -1.9), .45, 1.0); zebra(gpt(1.5, -2.7), .9, .95, graze=True); done('zebra')
for (x, y, yw, gz) in ((4.3, -2.8, 2.4, True), (5.1, -1.7, 2.8, False), (4.6, .7, 3.4, True), (5.4, .1, 3.0, True), (3.9, -3.7, 2.0, False)):
    gnoe(gpt(x, y), yw, 1.0, graze=gz)
done('gnoe')
leeuw(gpt(-2.3, -3.3), -1.0, 1.0); done('leeuw')
gier(gpt(-2.9, -1.5), -.9, .75); gier(gpt(-.3, -2.6), 2.2, .75); done('gier')
mestkever(gpt(-.1, -1.9), 1.2, 1.4); done('mestkever')

bark.obj('Stammen en takken', M_BARK); leaves.obj('org_acacia', M_LEAF)

# ---------- controle: geen dier raakt een boom, rots, termietenheuvel of ander dier ----------
from mathutils.kdtree import KDTree
def verts(o): return [o.matrix_world @ v.co for v in o.data.vertices]
vast = [o for o in sc.objects if o.name in ('Stammen en takken', 'org_acacia', 'Rotsen', 'org_termieten', 'Struiken')]
pv = [p for o in vast for p in verts(o)]; kd = KDTree(len(pv))
for i, p in enumerate(pv): kd.insert(p, i)
kd.balance()
dieren = [o for o in sc.objects if o.name.startswith('org_') and o.name not in ('org_acacia', 'org_termieten', 'org_gras', 'org_drinkplaats')]
fout = 0
for o in dieren:
    vs = verts(o); d = min(kd.find(p)[2] for p in vs[::3])
    if d < .12: print('BOTSING', o.name, 'afstand', round(d, 2)); fout += 1
print('controle botsingen:', 'OK' if not fout else str(fout) + ' fout(en)')
if WEB:
    kw = dict(filepath=sys.argv[-1], export_format='GLB', export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7,
              export_vertex_color='ACTIVE', export_cameras=False, export_lights=False)
    try: bpy.ops.export_scene.gltf(**kw)
    except TypeError: kw.pop('export_vertex_color'); bpy.ops.export_scene.gltf(**kw)
    print('glb', sys.argv[-1], os.path.getsize(sys.argv[-1])); sys.exit(0)

# ---------- licht, camera, render ----------
w = bpy.data.worlds.new('lucht'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (.36, .58, .95, 1); bg.inputs['Strength'].default_value = .8
sd = bpy.data.lights.new('zon', 'SUN'); sd.energy = 4.5; sd.angle = .05; sd.color = (1, .95, .84)
so = bpy.data.objects.new('zon', sd); so.rotation_euler = (math.radians(40), 0, math.radians(-50)); sc.collection.objects.link(so)
cd = bpy.data.cameras.new('cam'); cd.lens = 40
co = bpy.data.objects.new('cam', cd); sc.collection.objects.link(co); sc.camera = co
co.location = (-10.5, -16.5, 7.0)
tgt = Vector((.3, .1, .9)); co.rotation_euler = (tgt - co.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = int(sys.argv[3]) if len(sys.argv) > 3 else 40
sc.cycles.use_denoising = True; sc.render.resolution_x = int(sys.argv[4]) if len(sys.argv) > 4 else 1400; sc.render.resolution_y = int(sc.render.resolution_x * .68)
sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'
out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/savanne.png'
sc.render.filepath = out
bpy.ops.render.render(write_still=True)
print('klaar', out)
if len(sys.argv) > 5:
    for nm, loc, tg in (('dichtbij1', (-3.0, -8.5, 2.2), (.8, -1.2, .6)), ('dichtbij2', (-5.0, -4.0, 2.8), (-1.2, 2.0, 1.8))):
        co.location = loc; co.rotation_euler = (Vector(tg) - co.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = out.replace('.png', '_' + nm + '.png'); bpy.ops.render.render(write_still=True)
