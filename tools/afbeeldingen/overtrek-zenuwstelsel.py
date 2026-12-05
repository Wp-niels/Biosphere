import numpy as np, potrace
from PIL import Image, ImageDraw, ImageFilter
S=2
im=Image.open('orig.webp').convert('RGB'); W,H=im.size
big=im.resize((W*S,H*S),Image.LANCZOS)
a=np.asarray(big).astype(int); r,g,b=a[...,0],a[...,1],a[...,2]
yel=(r>140)&(g>110)&(b<140)&(r>b+60)
blue=(b>110)&(b>r+35)&(g>80)&~yel
from scipy import ndimage as nd
def smooth(mask,k=3):
    im=Image.fromarray((mask*255).astype('uint8')).filter(ImageFilter.GaussianBlur(k/2))
    return np.asarray(im)>127
yel=smooth(yel)
_br=nd.binary_dilation(((r>150)&(r>g+45)&(b>70))|((r>70)&(r>g+35)&(r>b+20)&(g<110)),iterations=6)
_br=nd.binary_fill_holes(nd.binary_closing(_br,iterations=8))
_br=_br&(np.arange(_br.shape[0])[:,None]<2*172)
_cut=_br&(np.arange(_br.shape[0])[:,None]<2*150)
yel=yel&~_cut
lab,n=nd.label(yel,structure=np.ones((3,3)))
sz=nd.sum(yel,lab,range(1,n+1));main=lab==(1+int(np.argmax(sz)))
_brd=nd.binary_dilation(_br,iterations=10)
keep=[i+1 for i in range(n) if sz[i]>=40 and not (_brd[lab==i+1].mean()>.3) and i+1!=1+int(np.argmax(sz))]
th=nd.distance_transform_edt(yel)
img=Image.fromarray((yel*255).astype('uint8'));dr=ImageDraw.Draw(img)
print('losse stukken',len(keep))
JOIN=[]
def near(mask,y,x,R):
    y0,x0=max(0,y-R),max(0,x-R);sub=mask[y0:y+R+1,x0:x+R+1];ys,xs=np.nonzero(sub);ys=ys+y0;xs=xs+x0
    k=(ys-y)**2+(xs-x)**2<=R*R;return ys[k],xs[k]
while keep:
    dist,ind=nd.distance_transform_edt(~main,return_indices=True)
    best=min(keep,key=lambda k:dist[lab==k].min())
    cm=lab==best;dd=np.where(cm,dist,1e9);py,px=np.unravel_index(np.argmin(dd),dd.shape)
    # richting van het losse stuk bij zijn uiteinde
    ys,xs=near(cm,py,px,24);d=np.array([px-xs.mean(),py-ys.mean()]);d=d/(np.linalg.norm(d)+1e-9)
    ys2,xs2=near(cm,py,px,8);wp=max(5,2*th[ys2,xs2].max())
    # beste aansluitpunt: kort, en in de looprichting
    D=dist[py,px];ys,xs=near(main,py,px,int(D*2.5+30))
    v=np.stack([xs-px,ys-py],1).astype(float);Lv=np.linalg.norm(v,axis=1)+1e-9;cos=(v@d)/Lv
    j=int(np.argmin(Lv*(1+1.5*(1-cos))));qy,qx=int(ys[j]),int(xs[j]);L=Lv[j]
    # richting van de grote zenuw bij het aansluitpunt
    ys,xs=near(main,qy,qx,22);P=np.stack([xs-xs.mean(),ys-ys.mean()],1);t=np.linalg.eigh(P.T@P)[1][:,1]
    u=np.array([qx-px,qy-py])/L
    if t@u<0:t=-t
    ys3,xs3=near(main,qy,qx,10);wq=max(wp,min(2*th[ys3,xs3].max(),wp*1.6))
    p0=np.array([px,py],float);p3=np.array([qx,qy],float);p1=p0+d*L*.5;p2=p3-t*L*.5
    for i in range(0,61):
        s_=i/60;pt=(1-s_)**3*p0+3*(1-s_)**2*s_*p1+3*(1-s_)*s_**2*p2+s_**3*p3;rr=(wp+(wq-wp)*s_*s_)/2
        dr.ellipse([pt[0]-rr,pt[1]-rr,pt[0]+rr,pt[1]+rr],fill=255)
    JOIN.append((px,py,qx,qy))
    yel=np.asarray(img)>127
    lab2,_=nd.label(yel,structure=np.ones((3,3)));main=lab2==lab2[qy,qx]
    keep=[k for k in keep if not main[lab==k].any()]
import json;json.dump([[int(v) for v in j] for j in JOIN],open('joins.json','w'))
yel=main
print('stukken nu',nd.label(yel,structure=np.ones((3,3)))[1])
lab2,n2=0,0
pink=(r>150)&(r>g+45)&(b>70)
dark=(r>70)&(r>g+35)&(r>b+20)&~pink&~yel
# silhouet: alles wat niet vanaf de rand bereikbaar is zonder blauw te kruisen
m=Image.fromarray(np.where(blue,255,0).astype('uint8')).filter(ImageFilter.MaxFilter(5))
ImageDraw.floodfill(m,(0,0),128)
sil=np.asarray(m)!=128
brain=(pink|dark)&(np.arange(pink.shape[0])[:,None]<2*172)
bm=Image.fromarray((brain*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
ImageDraw.floodfill(bm,(0,0),128); brainf=np.asarray(bm)!=128
def trace(mask,turd=20):
    bmp=potrace.Bitmap(~mask)
    pl=bmp.trace(turdsize=turd,alphamax=1.0,opticurve=True,opttolerance=0.2)
    f=lambda p:f"{p.x/S:.1f} {p.y/S:.1f}"
    out=[]
    for c in pl:
        d=f"M{f(c.start_point)}"
        for s in c.segments:
            if s.is_corner: d+=f"L{f(s.c)}L{f(s.end_point)}"
            else: d+=f"C{f(s.c1)} {f(s.c2)} {f(s.end_point)}"
        out.append(d+"Z")
    return "".join(out)
lab2,n2=nd.label(smooth(yel),structure=np.ones((3,3)));
L=[('#0b2440',trace(smooth(sil,5),200),''),
   ('#6fb3e0',trace(smooth(blue),40),''),
   ('#f9c934',trace(yel,30),' filter="url(#gloed)"'),
   ('#f08a93',trace(smooth(brainf,5),80),''),
   ('#8c2c3a',trace(smooth(dark&brainf,2),12),'')]
body="\n".join(f'<path fill="{c}" fill-rule="evenodd"{x} d="{d}"/>' for c,d,x in L)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<title>Zenuwstelsel van de mens</title>
<defs><filter id="gloed" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<rect width="{W}" height="{H}" fill="#08192e"/>
{body}
</svg>'''
open('/home/user/Biosphere/afbeeldingen/zenuwstelsel.svg','w').write(svg)
print(len(svg))
