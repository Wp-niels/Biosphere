# Logo BioSphere (cel met eiwitten, DNA-helix en blad). Gebruik: python3 tools/afbeeldingen/maak-logo.py <kleur> <uitvoer.svg>
import math, sys
K = sys.argv[1] if len(sys.argv) > 1 else '#03897e'
C = (600, 560); R = 235; O = (600, 556)                      # cel
RX, RY, ROT = 470, 140, math.radians(-9)   # baan van het DNA
A, TW = 22, 8                              # halve breedte helix, aantal slagen
T0, T1 = 1.1, 2*math.pi - 0.02              # begin (rechts voor) en eind (rechts achter -> blad)

def P(t):
    x, y = RX*math.cos(t), RY*math.sin(t)
    c, s = math.cos(ROT), math.sin(ROT)
    return O[0] + x*c - y*s, O[1] + x*s + y*c
def N(t):
    a, b = P(t-1e-3), P(t+1e-3); dx, dy = b[0]-a[0], b[1]-a[1]; l = math.hypot(dx, dy)
    return -dy/l, dx/l
def amp(t):
    f = min(1, (t-T0)/0.35, (T1-t)/0.5); return A*max(0, f)
def strand(t, sgn):
    p, n = P(t), N(t); a = amp(t)*math.sin(TW*(t-T0)*1.0)*sgn
    return p[0]+n[0]*a, p[1]+n[1]*a
def pts(ta, tb, f, n=160):
    return [f(ta + (tb-ta)*i/n) for i in range(n+1)]
def d(ps): return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in ps)

voor = lambda t: math.sin(t) > 0   # onderste helft = voor de cel
# delen van de band: voor (0.25..pi) en achter (pi..T1)
delen = [(T0, math.pi, True), (math.pi, T1, False)]
def band(ta, tb):
    s = [d(pts(ta, tb, lambda t: strand(t, 1))), d(pts(ta, tb, lambda t: strand(t, -1)))]
    sp = []; n = int((tb-ta)/0.075)
    for i in range(n+1):
        t = ta + (tb-ta)*i/n; ph = math.sin(TW*(t-T0))
        if abs(ph) < 0.35 or amp(t) < 12: continue
        a, b = strand(t, 1), strand(t, -1)
        k = 0.22; sp.append(f'M{a[0]+(b[0]-a[0])*k:.1f} {a[1]+(b[1]-a[1])*k:.1f}L{b[0]+(a[0]-b[0])*k:.1f} {b[1]+(a[1]-b[1])*k:.1f}')
    return s, ''.join(sp)

# eiwitten: alleen boven, linksboven, rechtsboven, links en rechts (gelijk)
def eiwit(ang):
    a = math.radians(ang); ux, uy = math.cos(a), math.sin(a)
    x1, y1 = C[0]+ux*(R-5), C[1]+uy*(R-5); x2, y2 = C[0]+ux*(R+62), C[1]+uy*(R+62)
    hx, hy = C[0]+ux*(R+92), C[1]+uy*(R+92)
    return (f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}" stroke-width="30"/>'
            f'<ellipse cx="{hx:.1f}" cy="{hy:.1f}" rx="54" ry="38" transform="rotate({ang+90} {hx:.1f} {hy:.1f})" stroke="none"/>')
EIW = ''.join(eiwit(a) for a in (-90, -135, -45, 180, 0))
CEL = f'<circle cx="{C[0]}" cy="{C[1]}" r="{R}" stroke="none"/>' + EIW

# blad: steel vanuit het eind van de band naar rechtsboven
E = P(T1); B = (E[0]+8, E[1]-70); T = (B[0]+150, B[1]-190)
steel = f'M{E[0]:.1f} {E[1]:.1f}C{E[0]+18:.1f} {E[1]-30:.1f} {B[0]-6:.1f} {B[1]+45:.1f} {B[0]:.1f} {B[1]:.1f}'
blad = (f'M{B[0]:.1f} {B[1]:.1f}C{B[0]-5:.1f} {B[1]-120:.1f} {T[0]-95:.1f} {T[1]+20:.1f} {T[0]:.1f} {T[1]:.1f}'
        f'C{T[0]+30:.1f} {T[1]+120:.1f} {B[0]+90:.1f} {B[1]+20:.1f} {B[0]:.1f} {B[1]:.1f}Z')
nerf = f'M{B[0]+10:.1f} {B[1]-12:.1f}C{B[0]+30:.1f} {B[1]-75:.1f} {T[0]-70:.1f} {T[1]+70:.1f} {T[0]-22:.1f} {T[1]+30:.1f}'
voor_s, voor_sp = band(T0, math.pi); ach_s, ach_sp = band(math.pi, T1)
mid_voor = d(pts(T0, math.pi, P)); mid_ach = d(pts(math.pi, T1, P))
G = 14  # witte tussenruimte
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="80 170 1170 650" width="1170" height="650">
<title>BioSphere</title>
<defs>
 <mask id="mCel" maskUnits="userSpaceOnUse" x="0" y="0" width="1300" height="1300"><rect width="1300" height="1300" fill="#fff"/>
  <path d="{mid_voor}" fill="none" stroke="#000" stroke-width="{2*A+16+G}" stroke-linecap="round"/><circle cx="{C[0]-55}" cy="{C[1]-60}" r="92" fill="#000"/></mask>
 <mask id="mBlad" maskUnits="userSpaceOnUse" x="0" y="0" width="1300" height="1300"><rect width="1300" height="1300" fill="#fff"/><path d="{nerf}" fill="none" stroke="#000" stroke-width="9" stroke-linecap="round"/></mask>
 <mask id="mAch" maskUnits="userSpaceOnUse" x="0" y="0" width="1300" height="1300"><rect width="1300" height="1300" fill="#fff"/>
  <g fill="#000" stroke="#000" stroke-linecap="round">{CEL.replace('stroke="none"', f'stroke-width="{G*2}"')}</g></mask>
</defs>
<g fill="none" stroke="{K}" stroke-linecap="round" stroke-linejoin="round">
 <g mask="url(#mAch)"><path d="{ach_s[0]}{ach_s[1][0:0]}" stroke-width="13"/><path d="{ach_s[1]}" stroke-width="13"/><path d="{ach_sp}" stroke-width="11"/>
  <path d="{steel}" stroke-width="14"/></g>
 <g mask="url(#mCel)" fill="{K}">{CEL}</g>
 <path d="M{C[0]-110} {C[1]-50}A55 55 0 0 1 {C[0]-50} {C[1]-112}" stroke-width="17"/>
 <path d="{voor_s[0]}" stroke-width="13"/><path d="{voor_s[1]}" stroke-width="13"/><path d="{voor_sp}" stroke-width="11"/>
 <path d="{blad}" fill="{K}" stroke="none" mask="url(#mBlad)"/>
</g></svg>'''
open(sys.argv[2] if len(sys.argv) > 2 else 'logo.svg', 'w').write(svg)
