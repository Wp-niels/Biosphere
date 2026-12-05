# Logo BioSphere: ronde cel met kern en vijf gelijke eiwitten, DNA-helix ervoor die overgaat in een blad.
# Gebruik: python3 tools/afbeeldingen/maak-logo.py <kleur> <uitvoer.svg>   (maat: ontwerp van de docent, 562 x 475)
import math, sys
K = sys.argv[1] if len(sys.argv) > 1 else '#2fd0c8'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'logo.svg'
CX, CY, R = 285, 243, 141                      # cel (perfect rond)
KERN = (243, 200, 54)                          # kern (doorzichtig) met glimlijn

# ---- eiwitten: alle vijf precies gelijk
def eiwit(ang):
    a = math.radians(ang); ux, uy = math.cos(a), math.sin(a)
    x1, y1 = CX+ux*(R+5), CY+uy*(R+5); x2, y2 = CX+ux*(R+44), CY+uy*(R+44)
    hx, hy = CX+ux*(R+64), CY+uy*(R+64)
    return (f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}" stroke-width="22" stroke-linecap="butt"/>'
            f'<ellipse cx="{hx:.1f}" cy="{hy:.1f}" rx="40" ry="24" transform="rotate({ang+90} {hx:.1f} {hy:.1f})" stroke="none"/>')
EIW = ''.join(eiwit(a) for a in (-90, -137, -43, 185, -5))

# ---- middenlijn van de DNA-helix (Catmull-Rom door vaste punten)
PT = [(150, 268), (110, 280), (70, 296), (46, 318), (52, 344), (95, 362), (150, 371), (210, 378), (300, 380), (396, 372)]
def spline(p, n=40):
    q = [p[0]] + p + [p[-1]]; out = []
    for i in range(1, len(q)-2):
        p0, p1, p2, p3 = q[i-1], q[i], q[i+1], q[i+2]
        for k in range(n):
            t = k/n; t2, t3 = t*t, t*t*t
            out.append(tuple(0.5*((2*p1[j]) + (-p0[j]+p2[j])*t + (2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2 + (-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3) for j in (0, 1)))
    out.append(p[-1]); return out
M = spline(PT)
S = [0.0]
for i in range(1, len(M)): S.append(S[-1] + math.dist(M[i-1], M[i]))
def nearest(pt): return min(range(len(M)), key=lambda i: math.dist(M[i], pt))
i_dun, i_vol, i210 = nearest((52, 344)), nearest((120, 368)), nearest((210, 378))
HALF = S[-1] - S[i210]                         # halve slag: kruisingen bij x=210 en aan het eind
def amp(i):
    s = S[i]
    if s <= S[i_dun]: return 11
    if s >= S[i_vol]: return 44
    f = (s - S[i_dun]) / (S[i_vol] - S[i_dun]); return 11 + 33*(0.5 - 0.5*math.cos(math.pi*f))
def norm(i):
    a, b = M[max(0, i-1)], M[min(len(M)-1, i+1)]; dx, dy = b[0]-a[0], b[1]-a[1]; l = math.hypot(dx, dy)
    return -dy/l, dx/l
def freq(i):  # dunne deel: korte slagen, dikke deel: lange slag
    f = (amp(i) - 11) / 33; return math.pi/30*(1-f) + math.pi/HALF*f
PH = [0.0]*len(M)
for i in range(i210+1, len(M)): PH[i] = PH[i-1] + freq(i)*(S[i]-S[i-1])
for i in range(i210-1, -1, -1): PH[i] = PH[i+1] - freq(i)*(S[i+1]-S[i])
def off(i, sgn, extra=0.0):
    ph = PH[i]; a = amp(i)*math.sin(ph)*sgn; n = norm(i)
    return M[i][0]+n[0]*a, M[i][1]+n[1]*a
def d(ps): return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in ps)
def dik(i): return 4.5 if S[i] < S[i_dun] + 20 else (4.5 + 6.5*min(1, (S[i]-S[i_dun]-20)/60))

# strengen in stukjes met eigen dikte
def streng(sgn, a, b):
    out = []
    for i in range(a, b):
        out.append(f'<path d="{d([off(i, sgn), off(i+1, sgn)])}" stroke-width="{dik(i):.1f}"/>')
    return ''.join(out)
def sporten(a, b):
    out = []; stap = 26
    s = S[a] + 8
    while s < S[b] - 6:
        i = min(range(a, b), key=lambda k: abs(S[k]-s))
        p, q = off(i, 1), off(i, -1); L = math.dist(p, q)
        w = 3 if amp(i) < 15 else 7.5
        inset = (dik(i)/2 + (w*0.4 + 3 if w > 4 else 1.5))
        if L > 2*inset + (12 if w > 4 else 4):
            ux, uy = (q[0]-p[0])/L, (q[1]-p[1])/L
            out.append(f'<path d="M{p[0]+ux*inset:.1f} {p[1]+uy*inset:.1f}L{q[0]-ux*inset:.1f} {q[1]-uy*inset:.1f}" stroke-width="{w}" stroke-linecap="butt"/>')
        s += stap if amp(i) >= 15 else 13
    return ''.join(out)
N = len(M) - 1
i_voor = nearest((52, 344))                   # vanaf hier ligt de helix vóór de cel
GAP = 7
# vorm van de helix (strengen + ruimte ertussen) om uit de cel te sparen
A_ = [off(i, 1) for i in range(i_voor, N+1)]; B_ = [off(i, -1) for i in range(i_voor, N+1)]
omh = d(A_ + B_[::-1]) + 'Z'
omh_lijn = d(A_) + d(B_)
strengA = d([off(i, 1) for i in range(i_vol, N+1)])  # bovenliggende streng bij de kruising

# ---- blad: steel uit het eind van de helix
B = M[-1]
blad = (f'M{B[0]-6:.1f} {B[1]+4:.1f}C{B[0]+4:.1f} {B[1]-40:.1f} {B[0]+40:.1f} {B[1]-80:.1f} {B[0]+90:.1f} {B[1]-88:.1f}'
        f'C{B[0]+115:.1f} {B[1]-92:.1f} {B[0]+135:.1f} {B[1]-95:.1f} {B[0]+150:.1f} {B[1]-100:.1f}'
        f'C{B[0]+142:.1f} {B[1]-50:.1f} {B[0]+115:.1f} {B[1]+5:.1f} {B[0]+45:.1f} {B[1]+14:.1f}'
        f'C{B[0]+22:.1f} {B[1]+17:.1f} {B[0]+5:.1f} {B[1]+14:.1f} {B[0]-6:.1f} {B[1]+4:.1f}Z')
nerf = f'M{B[0]+12:.1f} {B[1]-4:.1f}C{B[0]+45:.1f} {B[1]-30:.1f} {B[0]+80:.1f} {B[1]-55:.1f} {B[0]+120:.1f} {B[1]-72:.1f}'

CEL = f'<circle cx="{CX}" cy="{CY}" r="{R}" stroke="none"/>' + EIW
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 0 530 450" width="530" height="450">
<title>BioSphere</title>
<defs>
 <mask id="bsCel" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="500"><rect width="600" height="500" fill="#fff"/>
  <path d="{omh}" fill="#000"/><path d="{omh_lijn}" fill="none" stroke="#000" stroke-width="{11+2*GAP}"/><circle cx="{KERN[0]}" cy="{KERN[1]}" r="{KERN[2]}" fill="#000"/>
  <path d="{blad}" fill="#000" stroke="#000" stroke-width="{2*GAP}"/></mask>
 <mask id="bsAchter" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="500"><rect width="600" height="500" fill="#fff"/>
  <g fill="#000" stroke="#000">{CEL.replace('stroke="none"', f'stroke-width="{2*GAP}"').replace('stroke-width="22"', f'stroke-width="{22+2*GAP}"')}</g></mask>
 <mask id="bsStreng" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="500"><rect width="600" height="500" fill="#fff"/>
  <path d="{strengA}" fill="none" stroke="#000" stroke-width="{11+2*GAP}" stroke-linecap="round"/></mask>
 <mask id="bsBlad" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="500"><rect width="600" height="500" fill="#fff"/>
  <path d="{nerf}" fill="none" stroke="#000" stroke-width="7" stroke-linecap="round"/></mask>
</defs>
<g fill="{K}" stroke="{K}" stroke-linecap="round" stroke-linejoin="round">
 <g fill="none" mask="url(#bsAchter)">{streng(-1, 0, i_voor)}{streng(1, 0, i_voor)}{sporten(0, i_voor)}</g>
 <g mask="url(#bsCel)">{CEL}</g>
 <path d="M{KERN[0]-38} {KERN[1]+2}A38 38 0 0 1 {KERN[0]+1} {KERN[1]-38}" fill="none" stroke-width="13"/>
 <g fill="none"><g mask="url(#bsStreng)">{streng(-1, i_voor, N)}{sporten(i_voor, N)}</g>{streng(1, i_voor, N)}</g>
 <path d="{blad}" stroke="none" mask="url(#bsBlad)"/>
</g></svg>
'''
open(OUT, 'w').write(svg); print(OUT, len(svg)//1024, 'kB')
