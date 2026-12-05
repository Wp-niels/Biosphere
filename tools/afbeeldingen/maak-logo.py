# Logo BioSphere. Cel, kern en eiwitten zijn wiskundig perfect getekend; DNA en blad zijn overgetrokken
# van het ontwerp van de docent (tools/afbeeldingen/bronnen/logo.png), glad gemaakt en zonder losse vlekjes.
# Gebruik: python3 tools/afbeeldingen/maak-logo.py <kleur> <uitvoer.svg>
import math, sys, os, numpy as np, potrace
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
K = sys.argv[1] if len(sys.argv) > 1 else '#2fd0c8'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'logo.svg'
HIER = os.path.dirname(os.path.abspath(__file__))
S = 4                                           # rekenen op 4x de maat van het ontwerp
CX, CY, R = 285, 243, 141                       # cel (perfect rond)
KX, KY, KR = 243, 200, 54                       # kern
HOEK = (-90, -137, -43, 185, -5)                # vijf gelijke eiwitten

im = Image.open(f'{HIER}/bronnen/logo.png').convert('L'); W, H = im.size
g = np.asarray(im.resize((W*S, H*S), Image.BICUBIC)).astype(float)
teal = g < 175                                  # ontwerp: groenblauw = donker, achtergrond = wit
Y, X = np.mgrid[0:H*S, 0:W*S] / S

def vorm(teken):
    m = Image.new('L', (W*S, H*S), 0); teken(ImageDraw.Draw(m)); return np.asarray(m) > 127
def eiwitten(dr, extra=0, k=1.0):
    for a in HOEK:
        r = math.radians(a); ux, uy = math.cos(r), math.sin(r); px, py = -uy, ux
        w = 11*k + extra; p0, p1 = R + 5 - extra, R + 45*k
        dr.polygon([((CX+ux*p0+px*w)*S, (CY+uy*p0+py*w)*S), ((CX+ux*p1+px*w)*S, (CY+uy*p1+py*w)*S),
                    ((CX+ux*p1-px*w)*S, (CY+uy*p1-py*w)*S), ((CX+ux*p0-px*w)*S, (CY+uy*p0-py*w)*S)], fill=255)
        hx, hy = CX+ux*(R+64*k), CY+uy*(R+64*k)
        dr.polygon([((hx + ux*(24*k+extra)*math.cos(t) + px*(40*k+extra)*math.sin(t))*S,
                     (hy + uy*(24*k+extra)*math.cos(t) + py*(40*k+extra)*math.sin(t))*S) for t in np.linspace(0, 2*math.pi, 240)], fill=255)
cel = vorm(lambda d: d.ellipse([(CX-R)*S, (CY-R)*S, (CX+R)*S, (CY+R)*S], fill=255))
EK = 0.72                                       # maat eiwitten (1 = zoals in het ontwerp)
eiw = vorm(lambda d: eiwitten(d, 0, EK))
celzone = vorm(lambda d: (d.ellipse([(CX-R-9)*S, (CY-R-9)*S, (CX+R+9)*S, (CY+R+9)*S], fill=255), eiwitten(d, 9)))
kern = (X-KX)**2 + (Y-KY)**2 < KR**2
def glad(m, k=1.0): return np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(S*k))) > 127
def groot(m, a):
    L, n = nd.label(m); sz = nd.sum(m, L, range(1, n+1)); k = np.zeros(n+1, bool); k[1:] = sz > a*S*S; return k[L]

# witte uitsparing van het DNA binnen de cel (uit het ontwerp)
wit = groot(cel & ~teal & (Y > CY + 60), 150)
wit = glad(nd.binary_closing(nd.binary_opening(wit, iterations=2*S), iterations=S), 1.2)
# DNA en blad: groenblauw buiten de cel, plus de strengen/sporten in de uitsparing
Lw, nw = nd.label(wit); my = nd.mean(Y, Lw, range(1, nw+1)); boog = Lw == 1 + int(np.argmin(my))   # witte boog onder de cel
rij = np.arange(H*S)[:, None]
heeft = boog.any(0); ytop = np.where(heeft, np.where(boog, rij, 10**9).min(0), 10**9).astype(float)
xs_ = np.nonzero(heeft)[0]; ytop[xs_] = nd.gaussian_filter1d(ytop[xs_], 3*S)
ytop = np.interp(np.arange(W*S), xs_, ytop[xs_])                                        # boog doortrekken tot de celrand               # bovenrand van de boog glad
romp = nd.binary_opening(cel & (rij < ytop[None, :]), iterations=6*S)
dna = (teal & ~(celzone & (Y < 322)) & ~cel) | (teal & cel & ~romp)
dna = groot(glad(nd.binary_closing(nd.binary_opening(dna, iterations=S), iterations=S), 0.9), 200)
dna = dna & ~groot(~dna, 0) | ~groot(~dna, 25)
def pad(m):
    pl = potrace.Bitmap(~m).trace(turdsize=60*S, alphamax=1.0, opticurve=True, opttolerance=0.3)
    f = lambda p: f"{p.x/S:.1f} {p.y/S:.1f}"; dd = ''
    for c in pl:
        dd += f"M{f(c.start_point)}"
        for sg in c.segments:
            dd += f"L{f(sg.c)}L{f(sg.end_point)}" if sg.is_corner else f"C{f(sg.c1)} {f(sg.c2)} {f(sg.end_point)}"
        dd += 'Z'
    return dd
def eiwit(a):
    r = math.radians(a); ux, uy = math.cos(r), math.sin(r)
    hx, hy = CX+ux*(R+64*EK), CY+uy*(R+64*EK)
    return (f'<path d="M{CX+ux*(R+5):.1f} {CY+uy*(R+5):.1f}L{CX+ux*(R+45*EK):.1f} {CY+uy*(R+45*EK):.1f}" stroke="{K}" stroke-width="{22*EK:.1f}"/>'
            f'<ellipse cx="{hx:.1f}" cy="{hy:.1f}" rx="{40*EK:.1f}" ry="{24*EK:.1f}" transform="rotate({a+90} {hx:.1f} {hy:.1f})"/>')
wit = ((X-CX)**2 + (Y-CY)**2 < (R+3)**2) & ~romp & ~dna          # iets ruimer dan de cel: geen randlijntje
vol = ((cel | eiw) & ~wit) | dna
ys, xs = np.nonzero(vol); m = 8
x0, y0, x1, y1 = xs.min()/S - m, ys.min()/S - m, xs.max()/S + m, ys.max()/S + m
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.0f} {y0:.0f} {x1-x0:.0f} {y1-y0:.0f}" width="{x1-x0:.0f}" height="{y1-y0:.0f}">\n'
       f'<title>BioSphere</title>\n<defs><mask id="bsUit" maskUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}">'
       f'<rect width="{W}" height="{H}" fill="#fff"/><path fill="#000" d="{pad(wit)}"/><circle cx="{KX}" cy="{KY}" r="{KR}" fill="#000"/></mask></defs>\n'
       f'<g fill="{K}" mask="url(#bsUit)"><circle cx="{CX}" cy="{CY}" r="{R}"/>' + ''.join(eiwit(a) for a in HOEK) + '</g>\n'
       f'<path fill="{K}" fill-rule="evenodd" d="{pad(dna)}"/>\n'
       f'<path fill="none" stroke="{K}" stroke-width="13" stroke-linecap="round" d="M{KX-38} {KY+2}A38 38 0 0 1 {KX+1} {KY-38}"/>\n</svg>\n')
open(OUT, 'w').write(svg); print(OUT, len(svg)//1024, 'kB')
