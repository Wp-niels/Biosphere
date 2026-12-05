import numpy as np, potrace
from scipy import ndimage as nd
from PIL import Image, ImageFilter
S=2
im=Image.open('oor.webp').convert('RGB');W,H=im.size
a=np.asarray(im.resize((W*S,H*S),Image.LANCZOS).filter(ImageFilter.MedianFilter(3))).astype(float)
P={'bg':'#0a1b2f','rand':'#d8eefb','schelp':'#fdab90','lijn':'#b5533f','room':'#fee4c1','roze':'#fe8a82',
   'gang':'#cc5f6a','gang2':'#d4716f','midden':'#833b44','trommel':'#a4d1fd','geel':'#ffd445','lila':'#cbbbec','paars':'#5d4084','roze2':'#fe9c96','gangrand':'#efd6e6'}
names=list(P);C=np.array([[int(P[n][i:i+2],16) for i in (1,3,5)] for n in names],float)
d=((a[:,:,None,:]-C[None,None])**2).sum(-1);lab=d.argmin(-1)
lab[lab==names.index('gang2')]=names.index('gang')
X=np.arange(lab.shape[1])[None,:]/S;I=names.index
rech=(X>645)&((lab==I('schelp'))|(lab==I('roze'))|(lab==I('roze2')));lab[rech]=I('roze2')
lab[(X<645)&(lab==I('roze2'))]=I('schelp')
lab[(X<600)&(lab==I('lila'))]=I('gangrand')
Y=np.arange(lab.shape[0])[:,None]/S;lab[(Y<420)&(lab==I('gangrand'))]=I('rand')
bad=np.zeros(lab.shape,bool)
Y=np.arange(lab.shape[0])[:,None]/S
drum=(X>635)&(X<735)&(Y>465)&(Y<690)
L,n=nd.label((lab==I('rand'))&~drum);sz=nd.sum(np.ones_like(L),L,range(1,n+1))
for j in range(n):
    if sz[j]>20000:lab[L==j+1]=I('bg')
bad|=(lab==I('gangrand'))&(Y>800)
lab[(X>=336)&(X<=356.5)&(Y>=872)&(lab!=I('room'))]=I('bg')
for i in range(len(names)):
    mi=lab==i;bad|=mi&~nd.binary_opening(mi,iterations=2)
    L,n=nd.label(mi)
    if n==0:continue
    sz=nd.sum(np.ones_like(L),L,range(1,n+1));small=np.zeros(n+1,bool);small[1:]=sz<600;bad|=small[L]
ind=nd.distance_transform_edt(bad,return_distances=False,return_indices=True);lab=lab[ind[0],ind[1]]
def clean(m,k=2):
    m=nd.binary_opening(m,iterations=1);im=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(k/2));return np.asarray(im)>127
def trace(mask,turd=30):
    pl=potrace.Bitmap(~mask).trace(turdsize=turd,alphamax=1.0,opticurve=True,opttolerance=0.2)
    f=lambda p:f"{p.x/S:.1f} {p.y/S:.1f}";out=[]
    for c in pl:
        s=f"M{f(c.start_point)}"
        for g in c.segments:s+=f"L{f(g.c)}L{f(g.end_point)}" if g.is_corner else f"C{f(g.c1)} {f(g.c2)} {f(g.end_point)}"
        out.append(s+"Z")
    return "".join(out)
order=sorted([n for n in names if n not in('bg','gang2')],key=lambda n:-(lab==names.index(n)).sum())
thin={'lijn','paars','rand','gangrand'}
out=[]
for n in order:
    m=lab==names.index(n)
    if m.sum()<200:continue
    m=clean(nd.binary_closing(m,iterations=7 if n=="rand" else 3),8 if n=="schelp" else 2)
    if False:
        bgm=clean(nd.binary_opening(lab==I('bg'),iterations=3),4);m=m|(nd.binary_dilation(bgm,iterations=12)&~bgm)
    if n not in thin:m=nd.binary_dilation(m,iterations=2)
    else:m=nd.binary_dilation(m,iterations=1)
    fill='url(#gang)' if n=='gang' else P[n]
    out.append(f'<path id="{n}" fill="{fill}" fill-rule="evenodd" d="{trace(m)}"/>')
    print(n,int(m.sum()))
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<title>Bouw van het oor</title>
<defs><linearGradient id="gang" x1="280" y1="0" x2="700" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#c85567"/><stop offset="1" stop-color="#d6736f"/></linearGradient></defs>
<rect width="{W}" height="{H}" fill="{P['bg']}"/>
{chr(10).join(out)}
</svg>'''
open('/home/user/Biosphere/afbeeldingen/oor.svg','w').write(svg);print(len(svg))
