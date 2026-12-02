/* BioSphere – Werelden: bloem, meeldraad, stamper, bestuiving, bevruchting, vrucht, zaad */
function fSurf(P,C,nu,nv){const pos=[],col=[],idx=[];const c=new THREE.Color();
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,v=j/nv*2-1;const p=P(u,v);pos.push(p.x,p.y,p.z);c.copy(C(u,v));col.push(c.r,c.g,c.b)}
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g}
const fMix=(a,b,t)=>lin(a).lerp(lin(b),Math.max(0,Math.min(1,t)));
function fTube(pts,r,m,seg){return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),seg||24,r,10,false),m)}
function fLathe(pts,m,seg){return new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(Math.max(.001,r),y)),seg||40),m)}
/* helmknop: vier helmhokjes rond de y-as (lengte L), optioneel afgesneden op hoogte yc */
function antherGeo(L,R,yc){const pts=[];const n=26,h=L/2;for(let i=0;i<=n;i++){const t=i/n,y=-h+t*L;if(yc!==undefined&&y>yc)break;const e=Math.min(1,(h-Math.abs(y))/(R*1.1));pts.push(new THREE.Vector2(Math.max(.001,R*Math.sqrt(Math.max(0,e*(2-e)))),y))}
 if(yc!==undefined){const last=pts[pts.length-1];if(last.y<yc)pts.push(new THREE.Vector2(last.x,yc))}return new THREE.LatheGeometry(pts,28)}
function buildBloem(){const CM=MOB>1?MOB*1.5:1;const TP='bloem',MD='meeldraad',ST='stamper';
 const w=newWorld({minD:1.1,maxD:22*CM,defD:9.5*CM,home:[.35,1.08],has:[TP,MD,ST]});const g=w.group;seed=171;
 const tw=()=>tierOf(TP);const mat=(c,o)=>std(c,Object.assign({roughness:.55,bump:0},o||{}));
 const A0=Math.PI/2-.35,N=5;/* kroonblad 0 wijst naar de camera (home) en is doorzichtig */
 /* bloemsteel en bloembodem */
 g.add(pickable(w,fTube([V(0,-4.4,0),V(.1,-3.2,.05),V(0,-1.9,0),V(0,-.8,0)],.15,mat('#5f9e3f'),32),TP));
 g.add(pickable(w,fLathe([[.15,-.95],[.24,-.66],[.42,-.42],[.55,-.25],[.53,-.12],[.3,-.07],[.001,-.06]],mat('#79b04c',{side:THREE.DoubleSide}),32),TP));
 /* kelkbladen (tussen de kroonbladen) */
 const kelk=[];for(let k=0;k<N;k++){const a=A0+(k+.5)*2*Math.PI/N,ca=Math.cos(a),sa=Math.sin(a);
  const P=(u,v)=>{const r=.42+1.15*u,y=-.28-.12*u+.18*u*u+.07*v*v,wd=.3*Math.pow(Math.sin(Math.PI*Math.min(1,u*.92+.08)),.9)*(1-.85*u*u*u);return V(r*ca-sa*v*wd,y,r*sa+ca*v*wd)};
  const m=new THREE.Mesh(fSurf(P,(u,v)=>fMix('#4f8f32','#86c457',u*.8+Math.abs(v)*.2),14,6),mat('#ffffff',{vertexColors:true,side:THREE.DoubleSide}));g.add(pickable(w,m,TP));kelk.push(P)}
 /* kroonbladen: trechtervorm, rand iets naar buiten gekruld */
 const hw=u=>(.26+.56*Math.sin(Math.min(u/.75,1)*Math.PI/2))*(u>.78?Math.sqrt(Math.max(0,1-Math.pow((u-.78)/.22,2))):1);
 const kroon=[];for(let k=0;k<N;k++){const a0=A0+k*2*Math.PI/N;
  const P=(u,v)=>{const a=a0+v*hw(u),r=.42+.55*u+1.45*u*u*u+.035*v+.03*Math.sin(6*v+3*u),y=-.15+2.45*u-.35*Math.pow(u,4);return V(r*Math.cos(a),y,r*Math.sin(a))};
  const tr=k===0;const m=new THREE.Mesh(fSurf(P,(u,v)=>fMix('#7d1a4c','#d6448c',u*.8+Math.abs(v)*.3),22,14),mat('#ffffff',Object.assign({vertexColors:true,side:THREE.DoubleSide,roughness:.6},tr?{transparent:true,opacity:.24,depthWrite:false}:{})));
  if(tr)m.renderOrder=2;g.add(pickable(w,m,TP));kroon.push(P)}
 /* nectarklieren */
 const nm=mat('#f4c430',{roughness:.3});const NK=[];for(let k=0;k<N;k++){const a=A0+k*2*Math.PI/N;const s=new THREE.Mesh(new THREE.SphereGeometry(.085,12,8),nm);s.scale.set(1,.55,1);s.position.set(.27*Math.cos(a),-.05,.27*Math.sin(a));g.add(pickable(w,s,TP));NK.push(s.position.clone())}
 /* meeldraden */
 const hd=mat('#d4e39a'),hk=mat('#f2c53d',{roughness:.45});const ag=new THREE.SphereGeometry(1,22,14);{const p=ag.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.2*Math.cos(4*Math.atan2(z,x)+Math.PI/4);p.setXYZ(i,x*.1*f,y*.23,z*.1*f)}ag.computeVertexNormals()}
 const MDp=[];for(let k=0;k<N;k++){const a=A0+(k+.5)*2*Math.PI/N,ca=Math.cos(a),sa=Math.sin(a);const R=(r,y)=>V(r*ca,y,r*sa);
  const pts=[R(.33,-.05),R(.42,.6),R(.58,1.3),R(.74,1.82)];g.add(pickable(w,fTube(pts,.028,hd,20),MD));
  const t=pts[3].clone().sub(pts[2]).normalize();const an=new THREE.Mesh(ag,hk);an.position.copy(pts[3]).addScaledVector(t,.16);an.quaternion.setFromUnitVectors(V(0,1,0),t);g.add(pickable(w,an,MD));MDp.push(an.position.clone())}
 /* stamper */
 const sp=[];for(let i=0;i<=22;i++){const t=i/22;sp.push([Math.max(.075,.4*Math.pow(Math.sin(Math.PI*t),.8)),-.08+1.05*t])}
 sp.push([.068,1.12],[.072,1.6],[.08,1.98],[.001,2.0]);
 g.add(pickable(w,fLathe(sp,mat('#8cc84b'),28),ST));
 const stp=mat('#b5dd6a',{roughness:.8,bump:.05});[-1,1].forEach(s=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.1,14,10),stp);m.scale.set(1.2,.6,.9);m.position.set(s*.08,2.03,0);g.add(pickable(w,m,ST))});
 /* labels */
 const nb=()=>S.topic===TP;const kp=kroon[1](.72,.25),kp2=kelk[0](.75,0);
 const front=MDp.reduce((b,p)=>p.z>b.z?p:b,MDp[0]),side=MDp.reduce((b,p)=>p.x>b.x?p:b,MDp[0]);
 w.anchors={[MD]:side.clone().add(V(.04,.22,0)),[ST]:V(0,1.3,.05)};
 w.extra=[{p:kp,x:()=>tw()===1?'kroonblad':'kroonblad (samen: bloemkroon)',t:TP,when:nb},
  {p:kp2,x:()=>tw()===1?'kelkblad':'kelkblad (samen: bloemkelk)',t:TP,when:nb},
  {p:V(.08,-2.9,.05),x:'bloemsteel',t:TP,when:nb},
  {p:NK[0].clone().add(V(0,.05,0)),x:()=>tw()===1?'nectar':'nectarklier (maakt nectar)',t:TP,when:nb},
  {p:V(.35,-.3,.42),x:'bloembodem',t:TP,when:nb,min:3},
  {p:V(0,.55,.42),x:'vruchtbeginsel',t:ST,when:()=>S.topic===ST,min:1},
  {p:V(0,1.55,.08),x:'stijl',t:ST,when:()=>S.topic===ST,min:2},
  {p:V(.2,2.06,0),x:'stempel',t:ST,when:()=>S.topic===ST,min:2},
  {p:front.clone().add(V(.12,0,0)),x:'helmknop',t:MD,when:()=>S.topic===MD,min:2},
  {p:MDp[0].clone().multiplyScalar(.55).setY(.7),x:'helmdraad',t:MD,when:()=>S.topic===MD,min:2}];
 const ctr=V(0,.6,0);w.focus={[TP]:[ctr,9.5*CM],[MD]:[front.clone().add(V(0,-.35,0)),2.8*CM],[ST]:[V(0,1.0,0),3.6*CM]};
 w.view={[TP]:V(.35,.5,1),[MD]:V(front.x,.7,front.z).normalize().add(V(0,.2,0)),[ST]:V(.3,.35,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#e46aa8','kroonblad'],['#6fae45','kelkblad'],['#f2c53d','meeldraad (helmknop)'],['#8cc84b','stamper'],['#f4c430','nectarklier']])});
 return w}

function buildMeeldraad(){const CM=MOB>1?MOB*1.5:1;const MD='meeldraad',HK='helmknop';
 const w=newWorld({minD:1.1,maxD:24*CM,defD:12*CM,home:[.3,1.2],has:[MD,HK]});const g=w.group;seed=181;
 const tw=()=>tierOf(MD),th=()=>tierOf(HK);const mat=(c,o)=>std(c,Object.assign({roughness:.55,bump:0},o||{}));
 g.add(pickable(w,fTube([V(.2,-5,0),V(.05,-3,0),V(-.15,-1,0),V(-.35,.5,0),V(-.55,1.15,0)],.15,mat('#d4e39a'),40),MD));
 /* helmknop schuin, zoals in de referentie: as van rechtsonder naar linksboven */
 const ax=V(-.62,.78,.12).normalize(),q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),ax);const C0=V(-1.3,2.1,0);
 const L=2.6,Rl=.3,LO=[[.3,.24],[.3,-.24],[-.3,.24],[-.3,-.24]],YC=.25;
 const ag=new THREE.Group(),gI=new THREE.Group(),gC=new THREE.Group();ag.position.copy(C0);ag.quaternion.copy(q);ag.add(gI,gC);g.add(ag);gC.visible=false;
 const lm=mat('#f2c84a',{roughness:.45,bump:.015}),wm=mat('#e8ad3c',{roughness:.5});
 LO.forEach(([x,z])=>{const a=new THREE.Mesh(antherGeo(L,Rl),lm);a.position.set(x,0,z);gI.add(pickable(w,a,HK));const b=new THREE.Mesh(antherGeo(L,Rl,YC),wm.clone());b.material.side=THREE.DoubleSide;b.position.set(x,0,z);gC.add(pickable(w,b,HK))});
 const cn=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,L*.86,16),wm);gI.add(pickable(w,cn,HK));const cn2=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,L/2+YC-.15,16),wm);cn2.position.y=(-L/2+.15+YC)/2;gC.add(pickable(w,cn2,HK));
 /* snijvlak met helmhokjes (canvas-textuur) */
 const S2=512,RR=.68,cv=document.createElement('canvas');cv.width=cv.height=S2;const c=cv.getContext('2d');const px=x=>(x/RR*.5+.5)*S2,pz=z=>(z/RR*.5+.5)*S2,pr=r=>r/RR*.5*S2;
 c.fillStyle='#e8ad3c';c.beginPath();c.arc(px(0),pz(0),pr(.22),0,6.283);c.fill();
 LO.forEach(([x,z])=>{c.fillStyle='#e39a2f';c.beginPath();c.arc(px(x),pz(z),pr(Rl),0,6.283);c.fill();c.fillStyle='#f6c95a';c.beginPath();c.arc(px(x),pz(z),pr(Rl*.86),0,6.283);c.fill();c.fillStyle='#fbf0c4';c.beginPath();c.arc(px(x),pz(z),pr(Rl*.66),0,6.283);c.fill()});
 const cap=new THREE.Mesh(new THREE.PlaneGeometry(RR*2,RR*2),mat('#ffffff',{map:(()=>{const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;return t})(),transparent:true,alphaTest:.5,side:THREE.DoubleSide}));
 cap.rotation.x=-Math.PI/2;cap.position.y=YC+.002;gC.add(pickable(w,cap,HK));
 /* stuifmeelkorrels (3D) in de hokjes en een paar los erboven */
 const pg=new THREE.IcosahedronGeometry(1,1);const pm=mat('#f7d64a',{roughness:.7,bump:.04});const PK=[];
 LO.forEach(([x,z])=>{for(let i=0;i<11;i++){const a=rnd()*6.283,r=Math.sqrt(rnd())*Rl*.52;PK.push(V(x+Math.cos(a)*r,YC+.02+rnd()*.03,z+Math.sin(a)*r))}});
 for(let i=0;i<9;i++)PK.push(V((rnd()-.5)*.9,YC+.25+rnd()*.5,(rnd()-.5)*.9));
 const im=new THREE.InstancedMesh(pg,pm,PK.length);const M=new THREE.Matrix4();PK.forEach((p,i)=>{const s=.045+rnd()*.012;M.compose(p,new THREE.Quaternion(),V(s,s,s));im.setMatrixAt(i,M)});gC.add(pickable(w,im,HK));
 /* hulplijn: wereldpunt uit een punt in de helmknop */
 const WP=p=>p.clone().applyQuaternion(q).add(C0);
 w.tick=()=>{const on=S.topic===HK;if(gC.visible!==on){gC.visible=on;gI.visible=!on;return true}return false};
 w.anchors={[MD]:V(-.05,-2.2,.16)};
 w.extra=[{p:WP(V(.3,.6,.3)),x:()=>tw()===1?'knopje met stuifmeel ›':'helmknop ›',t:HK,when:()=>S.topic!==HK,lnk:1},
  {p:V(-.1,-1,.16),x:'helmdraad',t:MD,when:()=>S.topic===MD,min:2},
  {p:WP(V(LO[0][0],YC+.05,LO[0][1])),x:()=>th()===1?'hokje met stuifmeel':'helmhokje',t:HK,only:1},
  {p:WP(PK[PK.length-1]),x:'stuifmeelkorrels',t:HK,only:1},
  {p:WP(V(.2,-.6,.3)),x:'helmknop (doorgesneden)',t:HK,only:1,min:2}];
 const capC=WP(V(0,YC,0));
 w.zoom=[HK];w.focus={[MD]:[V(-.4,-.6,0),12*CM],[HK]:[capC,3.4*CM]};
 w.view={[MD]:V(.3,.3,1),[HK]:ax.clone().multiplyScalar(1.1).add(V(.25,0,.9))};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG(tw()===1?[['#d4e39a','steeltje'],['#f2c84a','knopje met stuifmeel'],['#f7d64a','stuifmeelkorrels']]:[['#d4e39a','helmdraad'],['#f2c84a','helmknop'],['#fbf0c4','helmhokje'],['#f7d64a','stuifmeelkorrels']])});
 return w}

function buildStamper(){const CM=MOB>1?MOB*1.5:1;const ST='stamper',VB='vruchtbeginsel',ZB='zaadbeginsel';
 const w=newWorld({minD:1.0,maxD:26*CM,defD:13*CM,home:[.3,1.2],has:[ST,VB,ZB]});const g=w.group;seed=191;
 const tw=()=>tierOf(ST),tv=()=>tierOf(VB);const mat=(c,o)=>std(c,Object.assign({roughness:.55,bump:0},o||{}));
 /* profiel vruchtbeginsel (y -2.2 .. .75) */
 const Y0=-2.2,Y1=.75,Rv=y=>{const t=(y-Y0)/(Y1-Y0);return Math.max(.23,1.25*Math.pow(Math.sin(Math.PI*Math.min(1,t*.98+.02)),.75)*(1-.25*t))};
 const vp=[];for(let i=0;i<=30;i++){const y=Y0+(Y1-Y0)*i/30;vp.push([i===0?.3:Rv(y),y])}
 const ovM=mat('#8cc84b',{bump:.012}),gI=new THREE.Group(),gC=new THREE.Group();g.add(gI,gC);gC.visible=false;
 gI.add(pickable(w,fLathe(vp,ovM,48),VB));
 const CUT=[new THREE.Plane(V(0,0,-1),0)];gC.add(pickable(w,fLathe(vp,mat('#8cc84b',{clippingPlanes:CUT,side:THREE.DoubleSide}),48),VB));
 /* stijl en stempel */
 g.add(pickable(w,fLathe([[.24,Y1-.05],[.22,1.2],[.22,2.4],[.25,3.5],[.3,3.62],[.001,3.64]],mat('#9fd35a'),28),ST));
 const stp=mat('#b5dd6a',{roughness:.85,bump:.06});[-1,1].forEach(s=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.38,20,14),stp);m.scale.set(1.15,.45,.85);m.position.set(s*.3,3.68,0);m.rotation.z=-s*.25;g.add(pickable(w,m,ST))});
 /* stukje bloembodem met kelkaanzet en steel */
 g.add(pickable(w,fTube([V(0,-3.9,0),V(0,-2.9,0),V(0,-2.3,0)],.3,mat('#79b04c'),12),ST));
 [-1,1].forEach(s=>{const P=(u,v)=>V(s*(.25+1.6*u),-2.35+.25*u*u+.05*v*v,v*.28*Math.sin(Math.PI*Math.min(1,u*.9+.1))*(1-u*u));g.add(pickable(w,new THREE.Mesh(fSurf(P,(u,v)=>fMix('#4f8f32','#86c457',u),12,6),mat('#ffffff',{vertexColors:true,side:THREE.DoubleSide})),ST))});
 /* snijvlak vruchtbeginsel: wand, holtes, middenschot */
 const X0=-1.4,X1=1.4,ZY0=Y0-.05,ZY1=Y1+.05,CW=700,CH=Math.round(CW*(ZY1-ZY0)/(X1-X0));const cv=document.createElement('canvas');cv.width=CW;cv.height=CH;const c=cv.getContext('2d');
 const px=x=>(x-X0)/(X1-X0)*CW,py=y=>(ZY1-y)/(ZY1-ZY0)*CH;
 const prof=(f,a,b)=>{c.beginPath();for(let i=0;i<=80;i++){const y=a+(b-a)*i/80;c.lineTo(px(f(y)),py(y))}for(let i=80;i>=0;i--){const y=a+(b-a)*i/80;c.lineTo(px(-f(y)),py(y))}c.closePath()};
 prof(Rv,Y0,Y1);c.fillStyle='#86c24a';c.fill();prof(y=>Math.max(0,Rv(y)-.13),Y0+.05,Y1-.02);c.fillStyle='#ecea9a';c.fill();
 const LY0=-1.95,LY1=.25;const loc=s=>{c.beginPath();const n=60;for(let i=0;i<=n;i++){const y=LY0+(LY1-LY0)*i/n;const r=Math.max(0,Rv(y)-.27);const xo=s*Math.max(.16,Math.min(r,r));c.lineTo(px(xo),py(y))}for(let i=n;i>=0;i--){const y=LY0+(LY1-LY0)*i/n;c.lineTo(px(s*.16),py(y))}c.closePath();c.fillStyle='#a9bde0';c.fill();c.strokeStyle='#c9cf7e';c.lineWidth=3;c.stroke()};
 loc(-1);loc(1);
 const fT=new THREE.CanvasTexture(cv);fT.encoding=THREE.sRGBEncoding;
 const sh=new THREE.Shape();for(let i=0;i<=80;i++){const y=Y0+(Y1-Y0)*i/80;sh.lineTo(Rv(y),y)}for(let i=80;i>=0;i--){const y=Y0+(Y1-Y0)*i/80;sh.lineTo(-Rv(y),y)}
 const fg=new THREE.ShapeGeometry(sh);const pa=fg.attributes.position,uv=[];for(let i=0;i<pa.count;i++)uv.push((pa.getX(i)-X0)/(X1-X0),(pa.getY(i)-ZY0)/(ZY1-ZY0));fg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 const face=new THREE.Mesh(fg,mat('#ffffff',{map:fT,side:THREE.DoubleSide,roughness:.7}));face.position.z=.003;gC.add(pickable(w,face,VB));
 /* zaadbeginsels aan het middenschot */
 const zm=mat('#f3edc0',{roughness:.6}),em=mat('#d6609a',{roughness:.4}),fm=mat('#d9d48a');const ZP=[];
 [-1,1].forEach(s=>[-1.6,-1.1,-.6,-.12].forEach(y=>{const r=Math.max(.16,Rv(y)-.27);const x=s*(.16+Math.min(.42,r*.55));const o=new THREE.Mesh(new THREE.SphereGeometry(.17,18,12),zm);o.scale.set(1,1.2,.8);o.position.set(x,y,.03);o.rotation.z=s*.4;gC.add(pickable(w,o,ZB));
  const e=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),em);e.position.set(x+s*.02,y-.08,.16);gC.add(pickable(w,e,ZB));
  gC.add(pickable(w,fTube([V(s*.16,y+.1,.02),V(x-s*.08,y+.12,.04),V(x,y+.08,.05)],.03,fm,8),ZB));ZP.push(V(x,y,.15))}));
 w.tick=()=>{const on=S.topic===VB||S.topic===ZB;if(gC.visible!==on){gC.visible=on;gI.visible=!on;return true}return false};
 const cutOn=()=>S.topic===VB||S.topic===ZB;
 w.anchors={[ST]:V(.5,3.95,0)};
 w.extra=[{p:V(.42,3.72,.1),x:()=>tw()===1?'plakkerige bovenkant':'stempel',t:ST,when:()=>S.topic===ST},
  {p:V(.2,2.2,.1),x:'stijl',t:ST,when:()=>S.topic===ST,min:2},
  {p:V(.95,-.9,.55),x:'vruchtbeginsel ›',t:VB,when:()=>!cutOn(),lnk:1},
  {p:ZP[6],x:()=>tv()===1?'zaadbeginsel: hieruit groeit een zaad':'zaadbeginsel',t:ZB,when:()=>cutOn()&&ok(ZB),lnk:1},
  {p:ZP[6],x:'hieruit groeien zaden',t:VB,when:()=>cutOn()&&!ok(ZB)},
  {p:V(-1.12,-1.0,.02),x:'wand (wordt de vruchtwand)',t:VB,only:1,min:3},
  {p:V(-.55,.15,.02),x:'holte',t:VB,only:1,min:3}];
 w.keepFor={[ST]:[VB],[VB]:[ZB],[ZB]:[VB]};
 w.zoom=[VB];w.focus={[ST]:[V(0,.5,0),13*CM],[VB]:[V(0,-.75,0),6.2*CM],[ZB]:[ZP[6].clone().setZ(0),2.3*CM]};
 w.view={[ST]:V(.3,.25,1),[VB]:V(0,.12,1),[ZB]:V(.08,.1,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG(cutOn()?(tv()===1?[['#86c24a','wand'],['#a9bde0','holte'],['#f3edc0','hieruit groeien zaden']]:tv()===2?[['#86c24a','wand van het vruchtbeginsel'],['#a9bde0','holte'],['#f3edc0','zaadbeginsel']]:[['#86c24a','wand van het vruchtbeginsel'],['#a9bde0','holte'],['#f3edc0','zaadbeginsel'],['#d6609a','eicel']]):(tw()===1?[['#b5dd6a','plakkerige bovenkant'],['#8cc84b','vruchtbeginsel']]:[['#b5dd6a','stempel'],['#9fd35a','stijl'],['#8cc84b','vruchtbeginsel']]))});
 return w}

function buildZaadbeginsel(){const CM=MOB>1?MOB*1.5:1;const ZB='zaadbeginsel';
 const w=newWorld({minD:1.6,maxD:18*CM,defD:9*CM,home:[.25,1.3],has:[ZB]});const g=w.group;seed=201;
 const tz=()=>tierOf(ZB);const mat=(c,o)=>std(c,Object.assign({roughness:.6,bump:0},o||{}));
 const RX=1.5,RY=2.0,CUT=[new THREE.Plane(V(0,0,-1),0)];
 const body=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),mat('#f1e39a',{clippingPlanes:CUT,side:THREE.DoubleSide,bump:.02}));body.scale.set(RX,RY,1.2);g.add(pickable(w,body,ZB));
 /* snijvlak: beschermende lagen met cellen, holte, eicel bij de opening (canvas, doorzichtig buiten de vorm) */
 const S2=768,EX=2.2,cv=document.createElement('canvas');cv.width=cv.height=S2;const c=cv.getContext('2d');const px=x=>(x/EX*.5+.5)*S2,py=y=>(.5-y/EX*.5)*S2,pr=r=>r/EX*.5*S2;
 const ell=(cx,cy,rx,ry)=>{c.beginPath();c.ellipse(px(cx),py(cy),pr(rx),pr(ry),0,0,6.283)};
 ell(0,0,RX,RY);c.fillStyle='#f3e7a6';c.fill();
 c.strokeStyle='rgba(205,180,95,.7)';c.lineWidth=1.4;for(let i=0;i<520;i++){const a=rnd()*6.283,r=Math.sqrt(rnd());const x=Math.cos(a)*r*RX*.96,y=Math.sin(a)*r*RY*.96;const s=.07+rnd()*.03;c.beginPath();c.ellipse(px(x),py(y),pr(s),pr(s*.85),a,0,6.283);c.stroke()}
 c.strokeStyle='rgba(200,170,80,.9)';c.lineWidth=3;ell(0,0,RX*.97,RY*.97);c.stroke();ell(0,0,RX*.8,RY*.84);c.stroke();
 ell(0,-.2,.55,1.05);c.fillStyle='#aab9dc';c.fill();c.strokeStyle='#8b9bc4';c.lineWidth=2;c.stroke();
 c.globalCompositeOperation='destination-out';c.beginPath();c.moveTo(px(-.13),py(-RY-.05));c.lineTo(px(-.06),py(-1.45));c.lineTo(px(.06),py(-1.45));c.lineTo(px(.13),py(-RY-.05));c.closePath();c.fill();c.globalCompositeOperation='source-over';
 const tex=new THREE.CanvasTexture(cv);tex.encoding=THREE.sRGBEncoding;
 const face=new THREE.Mesh(new THREE.PlaneGeometry(EX*2,EX*2),mat('#ffffff',{map:tex,transparent:true,alphaTest:.5,side:THREE.DoubleSide,roughness:.75}));face.position.z=.003;g.add(pickable(w,face,ZB));
 /* eicel met kern, dicht bij de opening */
 const EI=V(0,-.92,.06);const ei=new THREE.Mesh(new THREE.SphereGeometry(.33,22,16),mat('#e7a3c4',{roughness:.35,transparent:true,opacity:.92}));ei.position.copy(EI);g.add(pickable(w,ei,ZB));
 const kn=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),mat('#a23b7a',{roughness:.35}));kn.position.copy(EI).add(V(.05,-.06,.24));g.add(pickable(w,kn,ZB));
 /* steeltje naar de wand van het vruchtbeginsel */
 g.add(pickable(w,fTube([V(-.9,1.55,0),V(-1.6,2.1,0),V(-2.4,2.5,0),V(-3.0,2.6,0)],.28,mat('#e9dc8f',{clippingPlanes:CUT,side:THREE.DoubleSide}),20),ZB));
 const wall=new THREE.Mesh(new THREE.BoxGeometry(1.1,3.4,1.6),mat('#e6dc86',{clippingPlanes:CUT}));wall.position.set(-3.55,2.2,-.2);g.add(wall);
 w.anchors={};
 w.extra=[{p:V(1.15,1.25,.02),x:'zaadbeginsel',t:ZB},
  {p:V(1.05,-.6,.02),x:()=>tz()===1?'wordt na bevruchting een zaad':'beschermende lagen',t:ZB,max:2},
  {p:V(.35,.3,.02),x:'vrouwelijke voortplantingscel',t:ZB,min:2,max:2},
  {p:EI.clone().add(V(-.3,.2,.1)),x:'eicel',t:ZB,min:3},
  {p:kn.position.clone().add(V(.13,-.02,.03)),x:'kern',t:ZB,min:3},
  {p:V(0,-RY,.05),x:'opening (hier komt de stuifmeelbuis binnen)',t:ZB,min:3},
  {p:V(1.3,.3,.02),x:'beschermende lagen (later zaadhuid)',t:ZB,min:3},
  {p:V(-1.25,1.78,.1),x:'steeltje',t:ZB,min:2},
  {p:V(-3.2,3.6,.4),x:'wand van het vruchtbeginsel',t:ZB,min:2}];
 w.focus={[ZB]:[V(-.4,.1,0),9*CM]};w.view={[ZB]:V(.12,.12,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG(tz()<3?[['#f3e7a6','zaadbeginsel'],['#aab9dc','holte'],['#e7a3c4','vrouwelijke voortplantingscel']]:[['#f3e7a6','beschermende lagen'],['#aab9dc','holte'],['#e7a3c4','eicel'],['#a23b7a','kern van de eicel']])});
 return w}

/* ---------- processen bij de bloem: bestuiving en bevruchting (1 dec) ---------- */
/* eenvoudige insectenbloem (zelfde vorm als wereld bloem), geeft wereldposities terug van helmknoppen, stempel en nectar */
function miniBloem(w,g,O,TP,mat){const N=5,A0=Math.PI/2-.35;const G=new THREE.Group();G.position.copy(O);g.add(G);
 G.add(pickable(w,fTube([V(0,-4.4,0),V(.1,-3.2,.05),V(0,-1.9,0),V(0,-.8,0)],.15,mat('#5f9e3f'),24),TP));
 G.add(pickable(w,fLathe([[.15,-.95],[.24,-.66],[.42,-.42],[.55,-.25],[.53,-.12],[.3,-.07],[.001,-.06]],mat('#79b04c',{side:THREE.DoubleSide}),28),TP));
 for(let k=0;k<N;k++){const a=A0+(k+.5)*2*Math.PI/N,ca=Math.cos(a),sa=Math.sin(a);
  const P=(u,v)=>{const r=.42+1.15*u,y=-.28-.12*u+.18*u*u+.07*v*v,wd=.3*Math.pow(Math.sin(Math.PI*Math.min(1,u*.92+.08)),.9)*(1-.85*u*u*u);return V(r*ca-sa*v*wd,y,r*sa+ca*v*wd)};
  G.add(pickable(w,new THREE.Mesh(fSurf(P,(u,v)=>fMix('#4f8f32','#86c457',u*.8+Math.abs(v)*.2),12,5),mat('#ffffff',{vertexColors:true,side:THREE.DoubleSide})),TP))}
 const hw=u=>(.26+.56*Math.sin(Math.min(u/.75,1)*Math.PI/2))*(u>.78?Math.sqrt(Math.max(0,1-Math.pow((u-.78)/.22,2))):1);
 for(let k=0;k<N;k++){const a0=A0+k*2*Math.PI/N;
  const P=(u,v)=>{const a=a0+v*hw(u),r=.42+.55*u+1.45*u*u*u+.035*v+.03*Math.sin(6*v+3*u),y=-.15+2.45*u-.35*Math.pow(u,4);return V(r*Math.cos(a),y,r*Math.sin(a))};
  const tr=k===0;const m=new THREE.Mesh(fSurf(P,(u,v)=>fMix('#7d1a4c','#d6448c',u*.8+Math.abs(v)*.3),18,12),mat('#ffffff',Object.assign({vertexColors:true,side:THREE.DoubleSide,roughness:.6},tr?{transparent:true,opacity:.24,depthWrite:false}:{})));
  if(tr)m.renderOrder=2;G.add(pickable(w,m,TP))}
 const nm=mat('#f4c430',{roughness:.3});for(let k=0;k<N;k++){const a=A0+k*2*Math.PI/N;const s=new THREE.Mesh(new THREE.SphereGeometry(.085,12,8),nm);s.scale.set(1,.55,1);s.position.set(.27*Math.cos(a),-.05,.27*Math.sin(a));G.add(pickable(w,s,TP))}
 const hd=mat('#d4e39a'),hk=mat('#f2c53d',{roughness:.45});const ag=new THREE.SphereGeometry(1,18,12);{const p=ag.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.2*Math.cos(4*Math.atan2(z,x)+Math.PI/4);p.setXYZ(i,x*.1*f,y*.23,z*.1*f)}ag.computeVertexNormals()}
 const AN=[];for(let k=0;k<N;k++){const a=A0+(k+.5)*2*Math.PI/N,ca=Math.cos(a),sa=Math.sin(a);const R=(r,y)=>V(r*ca,y,r*sa);
  const pts=[R(.33,-.05),R(.42,.6),R(.58,1.3),R(.74,1.82)];G.add(pickable(w,fTube(pts,.028,hd,16),TP));
  const t=pts[3].clone().sub(pts[2]).normalize();const an=new THREE.Mesh(ag,hk);an.position.copy(pts[3]).addScaledVector(t,.16);an.quaternion.setFromUnitVectors(V(0,1,0),t);G.add(pickable(w,an,TP));AN.push(an.position.clone().add(O))}
 const sp=[];for(let i=0;i<=18;i++){const t=i/18;sp.push([Math.max(.075,.4*Math.pow(Math.sin(Math.PI*t),.8)),-.08+1.05*t])}
 sp.push([.068,1.12],[.072,1.6],[.08,1.98],[.001,2.0]);G.add(pickable(w,fLathe(sp,mat('#8cc84b'),24),TP));
 const stp=mat('#b5dd6a',{roughness:.8,bump:.05});[-1,1].forEach(s=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.1,14,10),stp);m.scale.set(1.2,.6,.9);m.position.set(s*.08,2.03,0);G.add(pickable(w,m,TP))});
 return{G,AN,ST:V(0,2.08,0).add(O),NK:V(0,-.02,.27).add(O)}}

/* eenvoudig insect (bij-achtig), kijkrichting +x */
/* los onderdeel in een eigen groep: applyVis laat de zichtbaarheid van groepen met rust */
function fHold(m,s){const G=new THREE.Group();if(s)m.scale.setScalar(s);G.add(m);G.m=m;return G}
function miniInsect(mat){const I=new THREE.Group();const dk=mat('#3a2a1a',{roughness:.7}),ye=mat('#e8b43a',{roughness:.6}),br=mat('#9a6a32',{roughness:.9,bump:.05});
 const ell=(p,s,m)=>{const e=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),m);e.position.copy(p);e.scale.copy(s);I.add(e);return e};
 [[-.42,ye,.2],[-.56,dk,.19],[-.7,ye,.15],[-.82,dk,.09]].forEach(([x,m,r])=>ell(V(x,0,0),V(.11,r,r*.95),m));
 ell(V(-.12,.02,0),V(.2,.19,.18),br);ell(V(.15,.03,0),V(.11,.11,.11),dk);
 const lm=mat('#2b2016');for(let i=0;i<3;i++)[-1,1].forEach(s=>{const x=-.2+i*.14;I.add(fTube([V(x,-.08,s*.1),V(x+.04,-.2,s*.24),V(x+.07,-.36,s*.28)],.014,lm,6))});
 [-1,1].forEach(s=>I.add(fTube([V(.2,.1,s*.04),V(.3,.25,s*.1),V(.38,.3,s*.16)],.01,lm,6)));
 const wm=mat('#e8f4ff',{transparent:true,opacity:.45,depthWrite:false,side:THREE.DoubleSide,roughness:.2});const WG=[];
 [-1,1].forEach(s=>{const p=new THREE.Group();p.position.set(-.1,.17,s*.06);const wg=new THREE.Mesh(new THREE.CircleGeometry(1,20),wm);wg.scale.set(.2,.42,1);wg.rotation.x=-Math.PI/2;wg.position.set(-.12,0,s*.4);p.add(wg);I.add(p);WG.push([p,s])});
 I.flap=(T,on)=>WG.forEach(([p,s])=>{p.rotation.x=s*(on?.25+.55*Math.sin(T*130):-.15);p.rotation.y=on?0:s*.55});return I}

function buildBestuiving(){const CM=MOB>1?MOB*1.5:1;const TP='bestuiving';
 const w=newWorld({minD:2,maxD:34*CM,defD:16*CM,home:[.3,1.12],has:[TP],noIso:[TP]});const g=w.group;seed=211;
 const tw=()=>tierOf(TP),t3=()=>tw()>=3;const kz=()=>{const p=S.prof;return !p||['gt','havo','vwo'].includes(p.niv)};
 const mat=(c,o)=>std(c,Object.assign({roughness:.55,bump:0},o||{}));
 const A=V(-2.7,0,0),B=V(2.7,-.2,-.6);const FA=miniBloem(w,g,A,TP,mat),FB=miniBloem(w,g,B,TP,mat);
 const ins=miniInsect(mat);g.add(ins);ins.traverse(o=>{if(o.isMesh)pickable(w,o,TP)});
 /* stuifmeelkorrels op het insect (lokaal) en op de stempels */
 const pm=mat('#f7d64a',{roughness:.7,bump:.04}),pg=new THREE.IcosahedronGeometry(1,1);
 const LP=[];for(let i=0;i<16;i++){const x=-.75+rnd()*.95,a=Math.PI*(.6+rnd()*.8);const r=x>-.3?.21:.2;LP.push(V(x,Math.sin(a)*r*.9-.02,-Math.cos(a)*r))}
 const IP=LP.map(p=>{const m=fHold(new THREE.Mesh(pg,pm),.055);m.position.copy(p);m.visible=false;ins.add(m);return m});
 const mkG=()=>{const m=fHold(pickable(w,new THREE.Mesh(pg,pm),TP),.05);m.visible=false;g.add(m);return m};
 const NT=6,GB=[...Array(NT)].map(mkG),GS=[...Array(4)].map(mkG);
 const stOff=i=>V(((i%3)-1)*.08,.03+(i>2?.03:0),(i%2?.05:-.04));
 /* vliegroute */
 const hA=A.clone().add(V(0,3.1,.5)),lA=A.clone().add(V(0,2.27,.1)),hB=B.clone().add(V(0,3.1,.5)),lB=B.clone().add(V(0,2.27,.1));
 const P0=A.clone().add(V(-3.6,2.6,2.4)),PE=B.clone().add(V(3.4,3.2,1.8));
 const L=(a,b,u)=>a.clone().lerp(b,sm(u));
 const posAt=T=>{if(T<1.2)return L(P0,hA,T/1.2);if(T<1.6)return L(hA,lA,(T-1.2)/.4);if(T<2.8)return lA.clone().add(V(0,.03*Math.sin(T*9),0));if(T<3.2)return L(lA,hA,(T-2.8)/.4);
  if(T<4.2){const u=(T-3.2);return L(hA,hB,u).add(V(0,.9*Math.sin(Math.PI*u),0))}if(T<4.6)return L(hB,lB,(T-4.2)/.4);if(T<6.0)return lB.clone().add(V(0,.03*Math.sin(T*9),0));return L(lB,PE,(T-6.0)/1.1)};
 const flying=T=>T<1.6||(T>=2.8&&T<4.6)||T>=6.0;
 function bRun(T){T=Math.max(0,T||0);ins.position.copy(posAt(T));ins.rotation.set(0,0,flying(T)?.12:0);ins.flap(T,flying(T));ins.updateMatrixWorld(true);
  /* korrels blijven plakken in bloem 1 */
  const nOn=T<1.6?0:Math.round(16*c01((T-1.6)/1.0));
  /* overdracht naar de stempel van bloem 2 */
  for(let i=0;i<16;i++){const tr=i<NT;const t0=5.0+i*.12;IP[i].visible=i<nOn&&!(tr&&T>=t0)}
  GB.forEach((m,i)=>{const t0=5.0+i*.12;if(T<t0){m.visible=false;return}m.visible=true;const from=ins.localToWorld(LP[i].clone()),to=FB.ST.clone().add(stOff(i));m.position.copy(from.lerp(to,sm(c01((T-t0)/.35))))});
  /* zelfbestuiving in bloem 1 (alleen gt, havo, vwo) */
  GS.forEach((m,i)=>{const t0=6.3+i*.22;if(!kz()||T<t0){m.visible=false;return}m.visible=true;const a=FA.AN[(i*2)%5],to=FA.ST.clone().add(stOff(i));const u=sm(c01((T-t0)/.5));m.position.copy(a).lerp(to,u).add(V(0,.25*Math.sin(Math.PI*u),0))})}
 bRun(0);
 const cA=[A.clone().add(V(0,1.9,0)),6.5*CM,V(.3,.6,1)],cB=[B.clone().add(V(0,1.9,0)),6.5*CM,V(-.2,.6,1)],cW=[V(0,1.2,0),16*CM,V(.3,.45,1)];
 w.procs={[TP]:{run:bRun,steps:()=>{const s=[
  {a:0,b:1.2,cam:cW,x:['Twee bloemen van dezelfde soort, op twee verschillende planten. Een insect komt aanvliegen. Het wordt gelokt door de gekleurde kroonbladen, de geur en de nectar.',t3()?'Twee insectenbloemen van dezelfde soort, op verschillende planten. Kleur, geur en nectar lokken een insect. Bloem en insect hebben er allebei voordeel van: het insect krijgt voedsel, de plant wordt bestoven.':'Twee bloemen van dezelfde soort, op twee verschillende planten. Een insect komt aanvliegen. Het wordt gelokt door de kleur van de kroonbladen, de geur en de nectar.']},
  {a:1.2,b:2.8,cam:cA,x:['Het insect kruipt in bloem 1 en drinkt nectar. Daarbij strijkt het langs de helmknoppen. Er blijft stuifmeel aan zijn haren plakken.',t3()?'Het insect zoekt de nectar onder in de bloem en strijkt langs de rijpe, opengesprongen helmknoppen. De kleverige stuifmeelkorrels blijven aan de haren van het insect hangen.':'Het insect kruipt in bloem 1 en drinkt nectar. Het strijkt langs de helmknoppen van de meeldraden. Stuifmeelkorrels blijven aan de haren van het insect plakken.']},
  {a:2.8,b:4.6,cam:cW,x:['Het insect vliegt met het stuifmeel naar bloem 2.','Het insect vliegt met het stuifmeel naar een andere bloem van dezelfde soort.']},
  {a:4.6,b:6.0,cam:cB,x:['In bloem 2 komt stuifmeel van het insect op de plakkerige bovenkant van de stamper (de stempel). Dit heet bestuiving.',kz()?'In bloem 2 strijkt het insect langs de kleverige stempel. Stuifmeelkorrels blijven daar plakken: dat is bestuiving. Het stuifmeel komt van een bloem van een andere plant van dezelfde soort, dus dit is kruisbestuiving.':'In bloem 2 strijkt het insect langs de kleverige stempel. Stuifmeelkorrels blijven daar plakken. Dat heet bestuiving: stuifmeel komt op de stempel van een bloem van dezelfde soort.']}];
  if(kz())s.push({a:6.0,b:7.4,cam:cA,x:['Soms komt stuifmeel op de stempel van dezelfde bloem of van een bloem van dezelfde plant. Dat heet zelfbestuiving.',t3()?'Komt stuifmeel op de stempel van dezelfde bloem of van een andere bloem van dezelfde plant, dan heet dat zelfbestuiving. Bij kruisbestuiving komen erfelijke eigenschappen van twee planten samen; de nakomelingen verschillen daardoor meer van elkaar.':'Komt stuifmeel op de stempel van dezelfde bloem, of van een andere bloem van dezelfde plant? Dan heet dat zelfbestuiving. Bij kruisbestuiving komt het stuifmeel van een andere plant.']});
  return s},
  dyn:T=>{const o=[],p=ins.position;const s=kz()&&tw()>=2;
   if(T<6.0||!kz())o.push(lab(p.clone().add(V(0,.55,0)),'insect'));
   o.push(lab(A.clone().add(V(-1.9,1.3,0)),s?'bloem 1 (plant 1)':'bloem 1'),lab(B.clone().add(V(1.9,1.3,0)),s?'bloem 2 (plant 2, zelfde soort)':'bloem 2'));
   if(T>=1.3&&T<2.9){o.push(lab(FA.AN[1],'helmknop'));if(T>=1.8)o.push(lab(p.clone().add(V(-.5,-.35,.25)),'stuifmeel plakt aan het insect'))}
   if(T>=4.6&&T<6.1){o.push(lab(FB.ST.clone().add(V(.15,.05,.1)),tw()===1?'stempel (plakkerig)':'stempel'));if(T>=5.3)o.push(lab(FB.ST.clone().add(V(-.2,-.4,.3)),kz()?'kruisbestuiving':'bestuiving'))}
   if(kz()&&T>=6.0){o.push(lab(FA.ST.clone().add(V(.15,.05,.1)),'stempel'),lab(FA.AN[0],'helmknop'));if(T>=6.6)o.push(lab(FA.ST.clone().add(V(-.2,-.45,.3)),'zelfbestuiving'))}
   return o}}};
 w.anchors={};w.focus={[TP]:[V(0,1.2,0),16*CM]};w.view={[TP]:V(.3,.45,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#e46aa8','kroonblad'],['#f2c53d','helmknop'],['#f7d64a','stuifmeel'],['#b5dd6a',tw()===1?'stempel (bovenkant stamper)':'stempel'],['#e8b43a','insect']])});
 Object.defineProperty(w,'legends',{get:()=>({[TP]:w.legend})});
 return w}

function buildBevruchting(){const CM=MOB>1?MOB*1.5:1;const TP='bevruchting';
 const w=newWorld({minD:.8,maxD:26*CM,defD:12*CM,home:[.25,1.25],has:[TP],noIso:[TP]});const g=w.group;seed=221;
 const tw=()=>tierOf(TP),t3=()=>tw()>=3;const zbN=()=>ok('zaadbeginsel')?'zaadbeginsel':'bolletje in het vruchtbeginsel';
 const mat=(c,o)=>std(c,Object.assign({roughness:.55,bump:0},o||{}));const CUT=[new THREE.Plane(V(0,0,-1),0)];
 /* doorgesneden stamper (zelfde vorm als wereld stamper) */
 const Y0=-2.2,Y1=.75,Rv=y=>{const t=(y-Y0)/(Y1-Y0);return Math.max(.23,1.25*Math.pow(Math.sin(Math.PI*Math.min(1,t*.98+.02)),.75)*(1-.25*t))};
 const Rs=y=>y<=Y1?Rv(y):y<1.2?.24-.02*(y-Y1)/.45:y<2.4?.22:.22+.03*(y-2.4)/1.1;const YT=3.5;
 const vp=[];for(let i=0;i<=30;i++){const y=Y0+(Y1-Y0)*i/30;vp.push([i===0?.3:Rv(y),y])}
 g.add(pickable(w,fLathe(vp,mat('#8cc84b',{clippingPlanes:CUT,side:THREE.DoubleSide}),48),TP));
 g.add(pickable(w,fLathe([[.24,Y1-.05],[.22,1.2],[.22,2.4],[.25,3.5],[.3,3.62],[.001,3.64]],mat('#9fd35a',{clippingPlanes:CUT,side:THREE.DoubleSide}),28),TP));
 const stp=mat('#b5dd6a',{roughness:.85,bump:.06,clippingPlanes:CUT,side:THREE.DoubleSide});[-1,1].forEach(s=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.38,20,14),stp);m.scale.set(1.15,.45,.85);m.position.set(s*.3,3.68,0);m.rotation.z=-s*.25;g.add(pickable(w,m,TP))});
 g.add(pickable(w,fTube([V(0,-3.9,0),V(0,-2.9,0),V(0,-2.3,0)],.3,mat('#79b04c'),12),TP));
 /* snijvlak: wand, geleidend weefsel in de stijl, holtes, middenschot */
 const X0=-1.4,X1=1.4,ZY0=Y0-.05,ZY1=YT+.05,CW=600,CH=Math.round(CW*(ZY1-ZY0)/(X1-X0));const cv=document.createElement('canvas');cv.width=CW;cv.height=CH;const c=cv.getContext('2d');
 const px=x=>(x-X0)/(X1-X0)*CW,py=y=>(ZY1-y)/(ZY1-ZY0)*CH;
 const prof=(f,a,b)=>{c.beginPath();for(let i=0;i<=120;i++){const y=a+(b-a)*i/120;c.lineTo(px(f(y)),py(y))}for(let i=120;i>=0;i--){const y=a+(b-a)*i/120;c.lineTo(px(-f(y)),py(y))}c.closePath()};
 prof(Rs,Y0,YT);c.fillStyle='#86c24a';c.fill();prof(y=>Math.max(0,Rv(y)-.13),Y0+.05,Y1-.02);c.fillStyle='#ecea9a';c.fill();
 prof(()=>.06,.35,YT);c.fillStyle='#d4e58e';c.fill();
 const LY0=-1.95,LY1=.25;[-1,1].forEach(s=>{c.beginPath();const n=60;for(let i=0;i<=n;i++){const y=LY0+(LY1-LY0)*i/n;c.lineTo(px(s*Math.max(.16,Rv(y)-.27)),py(y))}for(let i=n;i>=0;i--){const y=LY0+(LY1-LY0)*i/n;c.lineTo(px(s*.16),py(y))}c.closePath();c.fillStyle='#a9bde0';c.fill();c.strokeStyle='#c9cf7e';c.lineWidth=3;c.stroke()});
 const fT=new THREE.CanvasTexture(cv);fT.encoding=THREE.sRGBEncoding;
 const sh=new THREE.Shape();for(let i=0;i<=120;i++){const y=Y0+(YT-Y0)*i/120;sh.lineTo(Rs(y),y)}for(let i=120;i>=0;i--){const y=Y0+(YT-Y0)*i/120;sh.lineTo(-Rs(y),y)}
 const fg=new THREE.ShapeGeometry(sh);const pa=fg.attributes.position,uv=[];for(let i=0;i<pa.count;i++)uv.push((pa.getX(i)-X0)/(X1-X0),(pa.getY(i)-ZY0)/(ZY1-ZY0));fg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 const face=new THREE.Mesh(fg,mat('#ffffff',{map:fT,side:THREE.DoubleSide,roughness:.7}));face.position.z=.003;g.add(pickable(w,face,TP));
 /* zaadbeginsels met eicel; opening schuin naar beneden, naar het middenschot */
 const zm=mat('#f3edc0',{roughness:.6}),em=mat('#d6609a',{roughness:.4}),fm=mat('#d9d48a');const ZB=[];
 [-1,1].forEach(s=>[-1.35,-.35].forEach(y=>{const r=Math.max(.16,Rv(y)-.27);const x=s*(.16+Math.min(.42,r*.55));const o=new THREE.Mesh(new THREE.SphereGeometry(.17,22,16),zm.clone());o.scale.set(1,1.2,.8);o.position.set(x,y,.03);o.rotation.z=-s*.4;g.add(pickable(w,o,TP));
  const e=new THREE.Mesh(new THREE.SphereGeometry(.055,14,10),em.clone());const ep=V(x-s*.045,y-.1,.16);e.position.copy(ep);g.add(pickable(w,e,TP));
  g.add(pickable(w,fTube([V(s*.16,y+.12,.02),V(x-s*.05,y+.2,.04),V(x,y+.17,.05)],.03,fm,8),TP));ZB.push({o,e,ep,s,x,y,mic:V(x-s*.093,y-.22,.06)})}));
 const Z=ZB[3];/* rechtsboven: dit zaadbeginsel wordt bevrucht */
 const kv=new THREE.Mesh(new THREE.SphereGeometry(.026,12,8),mat('#7a1f58',{roughness:.35}));kv.position.copy(Z.ep).add(V(0,-.01,.045));g.add(pickable(w,kv,TP));
 /* stuifmeelkorrel en stuifmeelbuis */
 const pm=mat('#f7d64a',{roughness:.7,bump:.04});const GP=V(.32,3.9,.06);
 const pk=new THREE.Mesh(new THREE.IcosahedronGeometry(.09,1),pm);g.add(pickable(w,pk,TP));
 const extra=[V(-.38,3.9,.03),V(-.2,3.86,.08)].map(p=>{const m=fHold(pickable(w,new THREE.Mesh(new THREE.IcosahedronGeometry(.08,1),pm),TP));m.position.copy(p);m.visible=false;g.add(m);return m});
 const path=new THREE.CatmullRomCurve3([GP.clone().add(V(-.04,-.06,0)),V(.18,3.72,.06),V(.04,3.45,.06),V(.02,2.9,.06),V(.02,2.0,.06),V(.02,1.1,.06),V(.04,.6,.06),V(.14,.28,.06),V(.2,0,.06),V(.22,-.3,.06),V(.27,-.55,.06),V(.36,-.67,.06),Z.mic.clone()]);
 const NSEG=220,RAD=8;const tg=new THREE.TubeGeometry(path,NSEG,.018,RAD,false);const tm=mat('#f5e27a',{roughness:.5,emissive:'#3a3000'});const tube=new THREE.Mesh(tg,tm);g.add(pickable(w,tube,TP));
 const tip=fHold(pickable(w,new THREE.Mesh(new THREE.SphereGeometry(.02,10,8),tm),TP));g.add(tip);
 let uO=1;for(let i=0;i<=400;i++){if(path.getPointAt(i/400).y<Y1){uO=i/400;break}}
 const km=fHold(pickable(w,new THREE.Mesh(new THREE.SphereGeometry(.026,12,8),mat('#3b5bb5',{roughness:.35,emissive:'#0c1a40'})),TP));g.add(km);
 const uAt=T=>T<1.2?0:T<3.6?uO*sm((T-1.2)/2.4):T<5.0?uO+(1-uO)*sm((T-3.6)/1.4):1;
 const c0=lin('#f3edc0'),c1=lin('#b98a4e'),e0=lin('#d6609a'),e1=lin('#b0407e');
 let st={u:0};
 function vRun(T){T=Math.max(0,T||0);
  const f=c01(T/.8);pk.position.copy(GP).add(V(.35*(1-f),1.6*(1-sm(f)),0));
  extra.forEach((m,i)=>{m.visible=t3()&&T>=.6+i*.3});
  const u=uAt(T);const n=Math.round(u*NSEG);tg.setDrawRange(0,n*RAD*6);tip.visible=u>0&&u<.999;if(u>0)tip.position.copy(path.getPointAt(u));
  /* mannelijke kern reist mee achter de top van de buis, gaat dan de eicel in */
  const kIn=c01((T-5.0)/.7),kF=c01((T-5.7)/.6);
  if(T<.8||T>=6.3){km.visible=false}else{km.visible=true;if(T<5.0)km.position.copy(u<.02?GP.clone().add(V(0,0,.07)):path.getPointAt(Math.max(0,u-.02)));else km.position.copy(Z.mic).lerp(kv.position,sm(kIn))}
  km.scale.setScalar(1-.6*kF);kv.scale.setScalar(1+.5*sm(kF));
  Z.e.material.color.copy(e0).lerp(e1,sm(kF));
  const gz=sm(c01((T-6.4)/1.0));Z.o.scale.set(1+.22*gz,1.2*(1+.22*gz),.8*(1+.22*gz));Z.o.material.color.copy(c0).lerp(c1,gz*.7);Z.e.position.copy(Z.ep).setZ(Z.ep.z+.05*gz);kv.position.copy(Z.ep).add(V(0,-.01,.045+.05*gz));
  st={u,T}}
 vRun(0);
 const cW=[V(0,.8,0),12*CM,V(.15,.15,1)],cZ=[Z.o.position.clone().add(V(-.12,-.12,0)),3.6*CM,V(.08,.1,1)];
 w.procs={[TP]:{run:vRun,steps:()=>[
  {a:0,b:1.2,cam:cW,x:['Na de bestuiving ligt er een stuifmeelkorrel op de plakkerige stempel. In de stuifmeelkorrel zit een mannelijke voortplantingscel.',t3()?'Na de bestuiving ligt er stuifmeel op de stempel. De stamper is in de lengte doorgesneden. Elke stuifmeelkorrel bevat mannelijke voortplantingscellen. We volgen één korrel.':'Na de bestuiving ligt er een stuifmeelkorrel op de stempel. De stamper is in de lengte doorgesneden. In de stuifmeelkorrel zit een mannelijke voortplantingscel.']},
  {a:1.2,b:3.6,cam:cW,x:['Uit de stuifmeelkorrel groeit een lang buisje: de stuifmeelbuis. Het groeit door de stijl naar beneden.',t3()?'De stuifmeelkorrel ontkiemt: er groeit een stuifmeelbuis uit. Die groeit tussen de cellen van de stijl naar beneden, naar het vruchtbeginsel. De kern van de mannelijke voortplantingscel gaat mee, vlak achter de top van de buis.':'Uit de stuifmeelkorrel groeit een stuifmeelbuis. De buis groeit door de stijl naar beneden, naar het vruchtbeginsel. De mannelijke voortplantingscel gaat mee in de buis.']},
  {a:3.6,b:5.0,cam:cZ,x:['De stuifmeelbuis groeit het vruchtbeginsel in, naar een '+zbN()+'. Daarin ligt de vrouwelijke voortplantingscel.',t3()?'In het vruchtbeginsel groeit de stuifmeelbuis naar een zaadbeginsel en door de kleine opening naar binnen, tot bij de eicel.':'In het vruchtbeginsel groeit de stuifmeelbuis naar een zaadbeginsel. Door een kleine opening komt de buis binnen bij de vrouwelijke voortplantingscel.']},
  {a:5.0,b:6.4,cam:cZ,x:['De kern van de mannelijke voortplantingscel versmelt met de kern van de vrouwelijke voortplantingscel. Dit heet bevruchting.',t3()?'De kern van de mannelijke voortplantingscel versmelt met de kern van de eicel: bevruchting. Er is nu een bevruchte eicel. Voor elk zaadbeginsel is een eigen stuifmeelkorrel nodig.':'De kern van de mannelijke voortplantingscel versmelt met de kern van de vrouwelijke voortplantingscel: dat is bevruchting. Voor elk zaadbeginsel is een eigen stuifmeelkorrel nodig.']},
  {a:6.4,b:7.6,cam:cZ,x:['Na de bevruchting groeit het '+zbN()+' uit tot een zaad. Het vruchtbeginsel groeit uit tot een vrucht.',t3()?'Uit de bevruchte eicel groeit een kiem. De beschermende lagen van het zaadbeginsel worden de zaadhuid: het zaadbeginsel wordt een zaad. De wand van het vruchtbeginsel wordt de vruchtwand.':'Na de bevruchting groeit het zaadbeginsel uit tot een zaad. Het vruchtbeginsel groeit uit tot een vrucht met zaden.']}],
  dyn:T=>{const o=[],u=st.u;const near=T>=3.6;
   o.push(lab(pk.position.clone().add(V(.12,.08,0)),'stuifmeelkorrel'));
   if(!near){o.push(lab(V(-.55,3.72,.1),tw()===1?'stempel (plakkerig)':'stempel'));if(T>=1.2)o.push(lab(V(-.22,2.0,.05),'stijl'));o.push(lab(V(-.95,-.9,.5),'vruchtbeginsel'))}
   if(T>=1.4&&u>.03&&!near)o.push(lab(path.getPointAt(Math.max(.02,u-.06)),'stuifmeelbuis'));
   if(near){o.push(lab(Z.o.position.clone().add(V(.2,.15,.1)),zbN()));if(T<5.0)o.push(lab(path.getPointAt(.86),'stuifmeelbuis'))}
   if(T>=4.4&&T<6.4){o.push(lab(Z.ep.clone().add(V(-.04,.03,.02)),t3()?'eicel':'vrouwelijke voortplantingscel'));if(km.visible&&T<5.6)o.push(lab(km.position,t3()?'mannelijke kern':'kern mannelijke cel'))}
   if(T>=5.9&&T<6.4)o.push(lab(kv.position.clone().add(V(.02,-.04,0)),'bevruchting'));
   if(T>=6.4)o.push(lab(Z.o.position.clone().add(V(-.1,-.25,.12)),'wordt een zaad'));
   return o}}};
 w.anchors={};w.focus={[TP]:[V(0,.8,0),12*CM]};w.view={[TP]:V(.15,.15,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#f7d64a','stuifmeelkorrel'],['#f5e27a','stuifmeelbuis'],['#3b5bb5','kern mannelijke voortplantingscel'],['#d6609a',t3()?'eicel':'vrouwelijke voortplantingscel'],['#f3edc0',ok('zaadbeginsel')?'zaadbeginsel':'wordt een zaad'],['#a9bde0','holte']])});
 Object.defineProperty(w,'legends',{get:()=>({[TP]:w.legend})});
 return w}

/* ---------- vrucht (peul), zaad (boon) en kieming (1 dec) ---------- */
/* boonvorm (nier): s = schaal, zc = alles boven z=zc wordt platgedrukt (zc undefined: hele boon) */
function beanGeo(s,zc,flip){const g=new THREE.SphereGeometry(1,48,32);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x0=p.getX(i),y0=p.getY(i);let z=p.getZ(i);if(zc!==undefined){if(!flip&&z>zc)z=zc;if(flip&&z<-zc)z=-zc}
  const x=x0*1.0*s,y=y0*.62*s-.13*s*Math.exp(-Math.pow(x0/.3,2))*Math.max(0,y0);p.setXYZ(i,x,y,z*.48*s)}
 g.computeVertexNormals();return g}

function buildPeul(){const CM=MOB>1?MOB*1.5:1;const VR='vrucht',ZD='zaad';
 const w=newWorld({minD:1.2,maxD:26*CM,defD:15*CM,home:[.2,1.25],has:[VR,ZD],keepFor:{[VR]:[ZD],[ZD]:[VR]}});const g=w.group;seed=231;
 const tw=()=>tierOf(VR);const mat=(c,o)=>std(c,Object.assign({roughness:.55,bump:0},o||{}));const CUT=[new THREE.Plane(V(0,0,-1),0)];
 /* peul langs de x-as, licht gebogen; bulten waar de zaden liggen */
 const NB=5,UB=[...Array(NB)].map((_,i)=>.17+i*.165);const L=8;
 const cen=u=>V(-L/2+L*u,.55*Math.sin(Math.PI*u)-.1,0);
 const bump=u=>UB.reduce((a,b)=>a+Math.exp(-Math.pow((u-b)/.055,2)),0);
 const rad=u=>{const r=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,u))),.45);return[.5*r*(1+.06*bump(u)),.34*r*(1+.22*bump(u))]};
 const wallP=k=>(u,v)=>{const c=cen(u),[ry,rz]=rad(u),a=Math.PI*v;return c.add(V(0,ry*k*Math.cos(a),rz*k*Math.sin(a)))};
 g.add(pickable(w,new THREE.Mesh(fSurf(wallP(1),(u,v)=>fMix('#4f8f32','#7fbf4f',.5+.4*Math.sin(Math.PI*u)),90,32),mat('#ffffff',{vertexColors:true,clippingPlanes:CUT,side:THREE.DoubleSide,roughness:.5,bump:.01})),VR));
 g.add(pickable(w,new THREE.Mesh(fSurf(wallP(.88),()=>lin('#e3edc2'),90,32),mat('#ffffff',{vertexColors:true,clippingPlanes:CUT,side:THREE.DoubleSide,roughness:.8})),VR));
 /* zaden (bonen) met steeltje naar de bovennaad */
 const bm=mat('#e6d3a8',{roughness:.45}),bg=beanGeo(.42),sm2=mat('#cfe08f');const BP=[];
 UB.forEach(u=>{const c=cen(u);const b=new THREE.Mesh(bg,bm);b.position.copy(c).add(V(0,-.06,-.02));b.rotation.z=.08*(u-.5);g.add(pickable(w,b,ZD));
  const top=c.clone().add(V(0,rad(u)[0]*.86,0));g.add(pickable(w,fTube([top,top.clone().lerp(b.position,.5).add(V(.05,0,.03)),b.position.clone().add(V(0,.17,.05))],.025,sm2,8),VR));BP.push(b.position.clone())});
 /* steel met restje van de kelk, en restje van de stijl aan de punt */
 const gm=mat('#5f9e3f');g.add(pickable(w,fTube([V(-L/2-1.1,-.9,0),V(-L/2-.6,-.35,0),V(-L/2+.02,-.1,0)],.08,gm,12),VR));
 for(let k=0;k<5;k++){const a=k*2*Math.PI/5;const P=(u,v)=>{const r=.1+.28*u;return V(-L/2-.25+.45*u,-.12+r*Math.cos(a+v*.45),r*Math.sin(a+v*.45))};g.add(pickable(w,new THREE.Mesh(fSurf(P,(u)=>fMix('#4a7f2c','#6ea845',u),6,4),mat('#ffffff',{vertexColors:true,side:THREE.DoubleSide})),VR))}
 const tip=cen(1);g.add(pickable(w,fTube([tip.clone().add(V(-.05,0,0)),tip.clone().add(V(.35,.1,0)),tip.clone().add(V(.55,.38,0))],.04,mat('#8aa850'),10),VR));
 const sel=()=>S.topic===ZD;
 w.anchors={};
 w.extra=[{p:wallP(1)(.42,.62).setZ(-.05),x:()=>tw()===1?'vruchtwand (peul)':'vruchtwand',t:VR,when:()=>!sel()},
  {p:BP[2].clone().add(V(0,-.05,.25)),x:'zaad (boon) ›',t:ZD,when:()=>!sel(),lnk:1},
  {p:BP[3].clone().add(V(.05,.22,.08)),x:'steeltje',t:VR,when:()=>!sel(),min:2},
  {p:tip.clone().add(V(.5,.36,0)),x:'restje van de stijl',t:VR,when:()=>!sel(),min:2},
  {p:V(-L/2-.05,-.1,.32),x:'restje van de kelk',t:VR,when:()=>!sel(),min:2},
  {p:BP[1].clone().add(V(0,0,.25)),x:'zaad',t:ZD,only:1}];
 w.focus={[VR]:[V(0,.1,0),19*CM],[ZD]:[BP[1].clone().setZ(0),3.4*CM]};w.view={[VR]:V(.1,.55,1),[ZD]:V(.1,.2,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#6fae45','vruchtwand (peul)'],['#e6d3a8','zaad (boon)'],['#cfe08f','steeltje']])});
 return w}

function buildZaad(){const CM=MOB>1?MOB*1.5:1;const ZD='zaad';
 const w=newWorld({minD:1.4,maxD:20*CM,defD:9*CM,home:[.15,1.2],has:[ZD]});const g=w.group;seed=241;
 const tz=()=>tierOf(ZD);const mat=(c,o)=>std(c,Object.assign({roughness:.6,bump:0},o||{}));
 const S0=2.2;/* lengte van de boon */
 const lobM=mat('#f1e4b8',{roughness:.65,bump:.012}),huidM=mat('#8a4b32',{roughness:.4});
 /* onderste zaadlob met zaadhuid, plat vlak naar de kijker */
 g.add(pickable(w,new THREE.Mesh(beanGeo(S0,0),lobM),ZD));
 const hd=new THREE.Mesh(beanGeo(S0*1.04,-.02),huidM);g.add(pickable(w,hd,ZD));
 /* bovenste zaadlob opengeklapt (scharnier langs de bovenrand), zaadhuid eraf */
 const HY=S0*.47;const UP=new THREE.Group();UP.position.set(0,HY,0);UP.rotation.x=Math.PI*.9;g.add(UP);
 const ul=new THREE.Mesh(beanGeo(S0,0,true),lobM);ul.position.y=-HY;UP.add(pickable(w,ul,ZD));
 /* navel */
 const nv=new THREE.Mesh(new THREE.SphereGeometry(.16,16,10),mat('#f4efe2',{roughness:.5}));nv.scale.set(1.6,.5,.7);nv.position.set(0,S0*.47,-.42);g.add(pickable(w,nv,ZD));
 /* kiem op de onderste zaadlob: kiemwortel, kiemstengel, eerste blaadjes */
 const km=mat('#f6f0d4',{roughness:.5}),bl=mat('#d9df8f',{roughness:.5});const Z0=.05;
 g.add(pickable(w,fTube([V(.35,.85,Z0),V(0,.89,Z0),V(-.45,.83,Z0)],.13,km,16),ZD));
 const kw=new THREE.Mesh(new THREE.ConeGeometry(.13,.5,14),km);kw.position.set(-.68,.77,Z0);kw.rotation.z=Math.PI/2+.25;g.add(pickable(w,kw,ZD));
 [[.62,.8,-.25],[.66,.62,-.55]].forEach(([x,y,a])=>{const P=(u,v)=>V(.38+u*.75*Math.cos(a)-v*.13*Math.sin(Math.PI*u)*Math.sin(a),.85+u*.75*Math.sin(a)+v*.13*Math.sin(Math.PI*u)*Math.cos(a),Z0+.02+.02*(1-v*v));g.add(pickable(w,new THREE.Mesh(fSurf(P,(u)=>fMix('#e3e59a','#b9cf6a',u),10,6),mat('#ffffff',{vertexColors:true,side:THREE.DoubleSide})),ZD))});
 const upP=p=>p.clone().sub(V(0,HY,0)).applyAxisAngle(V(1,0,0),UP.rotation.x).add(V(0,HY,0));
 w.anchors={};
 w.extra=[{p:V(-.9,-.6,.05),x:()=>tz()===1?'zaadlob (voedsel voor de kiem)':'zaadlob (reservevoedsel)',t:ZD},
  {p:upP(V(.6,-.4,-.05)),x:'tweede zaadlob',t:ZD,min:2},
  {p:V(1.95,-.75,-.05),x:'zaadhuid',t:ZD},
  {p:V(-.05,.89,.18),x:()=>tz()===1?'kiem (wordt de nieuwe plant)':'kiem',t:ZD,max:1},
  {p:V(-.78,.75,.1),x:'kiemwortel',t:ZD,min:2},
  {p:V(.05,.89,.18),x:'kiemstengel',t:ZD,min:2},
  {p:V(1.05,.35,.1),x:'eerste blaadjes',t:ZD,min:2},
  {p:nv.position.clone().add(V(0,.08,0)),x:'navel (hier zat het steeltje)',t:ZD,min:3}];
 w.focus={[ZD]:[V(0,.55,0),9*CM]};w.view={[ZD]:V(.05,.45,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG(tz()===1?[['#8a4b32','zaadhuid'],['#f1e4b8','zaadlobben'],['#f6f0d4','kiem']]:[['#8a4b32','zaadhuid'],['#f1e4b8','zaadlobben (reservevoedsel)'],['#f6f0d4','kiemwortel en kiemstengel'],['#d9df8f','eerste blaadjes']])});
 return w}

/* Aarde-kaarten: NASA Blue Marble en Black Marble (publiek domein), verkleind; water afgeleid uit Blue Marble */
