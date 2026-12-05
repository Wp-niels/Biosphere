# Algemeen overtrekscript: ChatGPT-plaatje -> nette SVG met alleen kleuren uit docs/kleurenkaart.md.
# Gebruik: python3 tools/afbeeldingen/overtrek.py <naam> [<naam> ...]   (instellingen in instellingen.py)
import sys, re, os, numpy as np, potrace
from scipy import ndimage as nd
from PIL import Image, ImageFilter
HIER = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HIER))
sys.path.insert(0, HIER)
from instellingen import CFG
KAART = set(re.findall(r'`(#[0-9a-f]{6})`', open(f'{ROOT}/docs/kleurenkaart.md').read()))
BG = '#0a1b2f'; S = 2
hx = lambda h: [int(h[i:i+2], 16) for i in (1, 3, 5)]

def trace(mask, turd=30):
    pl = potrace.Bitmap(~mask).trace(turdsize=turd, alphamax=1.0, opticurve=True, opttolerance=0.2)
    f = lambda p: f"{p.x/S:.1f} {p.y/S:.1f}"; out = []
    for c in pl:
        s = f"M{f(c.start_point)}"
        for g in c.segments:
            s += f"L{f(g.c)}L{f(g.end_point)}" if g.is_corner else f"C{f(g.c1)} {f(g.c2)} {f(g.end_point)}"
        out.append(s + "Z")
    return "".join(out)

def smooth(m, k):
    if k <= 0: return m
    im = Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(k/2))
    return np.asarray(im) > 127

def maak(naam):
    c = CFG[naam]
    im = Image.open(f'{HIER}/bronnen/{naam}.webp').convert('RGB'); W, H = im.size
    a = np.asarray(im.resize((W*S, H*S), Image.LANCZOS).filter(ImageFilter.MedianFilter(3))).astype(float)
    src = [s for s, d in c['kleuren']]; doel = [d for s, d in c['kleuren']]
    for d in doel: assert d in KAART or d == BG, f'{naam}: {d} staat niet in de kleurenkaart'
    C = np.array([hx(s) for s in src], float)
    lab = np.zeros(a.shape[:2], int)
    for y0 in range(0, a.shape[0], 256):  # in stroken (geheugen)
        lab[y0:y0+256] = ((a[y0:y0+256, :, None, :]-C[None, None])**2).sum(-1).argmin(-1)
    # bronkleur -> doelkleur (index in lijst unieke doelen)
    U = list(dict.fromkeys(doel + c.get('extra', []))); lab = np.array([U.index(d) for d in doel])[lab]
    X = np.arange(lab.shape[1])[None, :]/S; Y = np.arange(lab.shape[0])[:, None]/S
    if 'fix' in c: lab = c['fix'](lab, X, Y, U.index)
    # oneffenheden: haardunne randjes en kleine vlekjes -> kleur ernaast
    keep = set(c.get('dun', ())); minA = c.get('min', 400)
    bad = np.zeros(lab.shape, bool)
    for i, d in enumerate(U):
        m = lab == i
        if not m.any(): continue
        if d not in c.get('heel', ()): bad |= m & ~nd.binary_opening(m, iterations=1 if d in keep else 2)
        L, n = nd.label(m)
        if n: sz = nd.sum(m, L, range(1, n+1)); sm = np.zeros(n+1, bool); sm[1:] = sz < c.get('mink', {}).get(d, minA/4 if d in keep else minA); bad |= sm[L]
    ind = nd.distance_transform_edt(bad, return_distances=False, return_indices=True); lab = lab[ind[0], ind[1]]
    if 'na' in c: lab = c['na'](lab, X, Y, U.index)
    lagen = [i for i, d in enumerate(U) if d != BG]
    lagen.sort(key=lambda i: (U[i] in keep, -(lab == i).sum()))
    vast = c.get('volgorde', [])  # doelkleuren die bovenop moeten (in deze volgorde)
    lagen = [i for i in lagen if U[i] not in vast] + [U.index(d) for d in vast if d in U]
    fg = smooth(lab != U.index(BG), c.get('glad', 4)) if BG in U else np.ones(lab.shape, bool)
    out = []
    for i in lagen:
        d = U[i]; m = lab == i
        for dl, basis in c.get('onder', {}).items():  # lijnen (bijv. vaatjes) ook onder de basiskleur, zodat er geen naadjes zijn
            if basis == d and dl in U: m = m | ((lab == U.index(dl)) & nd.binary_dilation(m, iterations=10))
        if m.sum() < 100: continue
        dun = d in keep
        m = smooth(nd.binary_closing(m, iterations=1 if dun else 2), 2 if dun else c.get('gladk', {}).get(d, c.get('glad', 4)))
        m = nd.binary_dilation(m, iterations=1 if dun else 2) & (fg | m)
        out.append(f'<path fill="{d}" fill-rule="evenodd" d="{trace(m, 8 if dun else 30)}"/>')
    if 'lijnen' in c:  # eigen nette detaillijnen (kleur uit de kaart)
        kl, bw, d = c['lijnen']; assert kl in KAART
        out.append(f'<path fill="none" stroke="{kl}" stroke-width="{bw}" stroke-linecap="round" stroke-linejoin="round" d="{d}"/>')
    ys, xs = np.nonzero(fg); r = 12  # lege rand wegsnijden (12 px marge)
    x0, y0 = max(0, xs.min()/S-r), max(0, ys.min()/S-r); w, h = min(W, xs.max()/S+r)-x0, min(H, ys.max()/S+r)-y0
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.0f} {y0:.0f} {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}">\n'
           f'<title>{c["titel"]}</title>\n' + "\n".join(out) + '\n</svg>\n')
    open(f'{ROOT}/afbeeldingen/{naam}.svg', 'w').write(svg); print(naam, len(svg)//1024, 'kB')

for n in sys.argv[1:]: maak(n)
