/* BioSphere – Wereld: plant */
const seK=(u,n)=>Math.pow(Math.pow(Math.abs(u.x),n)+Math.pow(Math.abs(u.y),n)+Math.pow(Math.abs(u.z),n),1/n);
const seP=(u,E,n)=>{const k=seK(u,n);return V(u.x/k*E[0],u.y/k*E[1],u.z/k*E[2])};
const seN=(p,E,n)=>V(Math.sign(p.x)*Math.pow(Math.abs(p.x/E[0]),n-1)/E[0],Math.sign(p.y)*Math.pow(Math.abs(p.y/E[1]),n-1)/E[1],Math.sign(p.z)*Math.pow(Math.abs(p.z/E[2]),n-1)/E[2]).normalize();
const seIn=(p,E,n,m)=>seK(V(p.x/(E[0]+m),p.y/(E[1]+m),p.z/(E[2]+m)),n)<1;
function seGeo(E,n,ws,hs,dent){const g=new THREE.SphereGeometry(1,ws,hs);const p=g.attributes.position,v=V(0,0,0);
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.copy(seP(v,E,n));if(dent)dent(v);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
/* snijvlak: halve ring in het vlak y=0 (z>0) of z=0 (y>0) */
function capGeo(ax,Eo,no,Ei,ni){const id=ax==='y'?[0,2]:[0,1],N=96,q=(E,n,t)=>{const c=Math.cos(t);return new THREE.Vector2(Math.sign(c)*E[id[0]]*Math.pow(Math.abs(c),2/n),E[id[1]]*Math.pow(Math.sin(t),2/n))};
 const pts=[];for(let k=0;k<=N;k++)pts.push(q(Eo,no,k/N*Math.PI));for(let k=N;k>=0;k--)pts.push(q(Ei,ni,k/N*Math.PI));
 const g=new THREE.ShapeGeometry(new THREE.Shape(pts));const pa=g.attributes.position;
 for(let k=0;k<pa.count;k++){const a=pa.getX(k),b=pa.getY(k);if(ax==='y')pa.setXYZ(k,a,0,b);else pa.setXYZ(k,a,b,0)}g.computeVertexNormals();return g}
function buildPlant(){const w=newWorld({minD:1.2,maxD:30*MOB,defD:20*MOB,home:[.39,.9],
  has:['plantencel','celwand','celmembraan','cytoplasma','vacuole','bladgroenkorrel','plastiden','celkern','mitochondrion','ribosoom','er','golgi','plasmolyse'],
  noIso:['plasmolyse'],keepFor:{vacuole:['celwand','celmembraan'],celmembraan:['celwand'],cytoplasma:['celmembraan','celwand'],er:['ribosoom']}});const g=w.group;seed=61;
 const CL=[new THREE.Plane(V(0,-1,0),0),new THREE.Plane(V(0,0,-1),0)];
 const clip=m=>{m.clippingPlanes=CL;m.clipIntersection=true;return m},nc=m=>{if(m.isMeshPhysicalMaterial)m.clearcoat=0;return m};
 const E0=[4.6,3.1,3.1],E1=[4.3,2.8,2.8],Em=[4.27,2.77,2.77],E2=[4.2,2.7,2.7],E3=[3.3,1.85,1.45],VO=V(.15,-.1,-.6),Emid=[3.83,2.33,2.33],NW=8,NV=5,SG=low?[64,44]:[110,76];
 w.E3=E3;w.NV=NV;w.VO=VO;
 const tag=(m,t,c,surf)=>{if(c)m.userData.clip=1;if(surf)m.userData.surf=surf;return pickable(w,m,t)};
 const inCut=(p,e)=>p.y>-e&&p.z>-e;
 const tr=(c,op,o)=>Object.assign(new THREE.MeshStandardMaterial({color:lin(c),transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false,roughness:.55}),o||{});
 // celwand: doorzichtig groen, snijvlak stevig en dicht
 const wo=regMat(w,'celwand',clip(tr('#58b947',.3,{side:THREE.FrontSide}))),wi=regMat(w,'celwand',clip(tr('#58b947',.13,{side:THREE.BackSide})));
 const wO=new THREE.Mesh(seGeo(E0,NW,...SG),wo);wO.renderOrder=12;g.add(tag(wO,'celwand',1,'wall'));
 const wI=new THREE.Mesh(seGeo(E1,NW,...SG),wi);wI.renderOrder=11;g.add(tag(wI,'celwand',1,'wall'));
 const wc=regMat(w,'celwand',nc(std('#7fc25a',{side:THREE.DoubleSide,roughness:.9,bump:.08})));
 ['y','z'].forEach(a=>g.add(tag(new THREE.Mesh(capGeo(a,E0,NW,E1,NW),wc),'celwand')));
 // protoplast: alles binnen het celmembraan (krimpt bij plasmolyse)
 const PP=new THREE.Group();g.add(PP);w.PP=PP;
 const mm=regMat(w,'celmembraan',clip(tr('#43c9be',.16)));const mS=new THREE.Mesh(seGeo(Em,NW,...SG),mm);mS.renderOrder=10;PP.add(tag(mS,'celmembraan',1,'mem'));
 const mcm=regMat(w,'celmembraan',std('#63e6da',{side:THREE.DoubleSide,bump:0}));
 ['y','z'].forEach(a=>PP.add(tag(new THREE.Mesh(capGeo(a,Em,NW,E2,NW),mcm),'celmembraan')));
 // celkern: voor in het cytoplasma, door het snijvlak half open (zoals bij de dierlijke cel)
 const Nc=V(-1.6,0,1.9),rN=.74;w.Nc=Nc;const ERr=[.13,.26,.39].map(x=>rN+x);
 const dent=v=>{const q=v.clone().add(VO),d=q.distanceTo(Nc),R=ERr[2]+.16;if(d<R){const u=q.clone().sub(Nc).normalize();q.copy(Nc).addScaledVector(u,R);v.copy(q).sub(VO)}};
 const nm=regMat(w,'celkern',clip(std('#7d6ff0',{side:THREE.DoubleSide,roughness:.6,bump:.04}))),nm2=regMat(w,'celkern',clip(std('#5546c4',{side:THREE.DoubleSide,roughness:.7})));
 [[rN,nm],[rN-.05,nm2]].forEach(([r,m])=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,56,40),m);s.position.copy(Nc);PP.add(tag(s,'celkern',1))});
 const npl=new THREE.Mesh(new THREE.SphereGeometry(rN-.06,32,24),clip(new THREE.MeshBasicMaterial({color:'#2a1f66',transparent:true,opacity:.55,side:THREE.BackSide,depthWrite:false})));npl.position.copy(Nc);PP.add(npl);
 const chm=regMat(w,'celkern',clip(std('#b892ff',{bump:0,roughness:.5,emissive:'#3a2470'})));
 for(let s=0;s<(low?8:14);s++){const pts=[];let p=V(rnd()-.5,-rnd()*.5,rnd()-.5).multiplyScalar(.9);for(let k=0;k<24;k++){p=p.clone().add(V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(.22));if(p.length()>.62)p.multiplyScalar(.55/p.length());pts.push(p.clone().add(Nc))}
  PP.add(tag(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),90,.014,4),chm),'celkern'))}
 const nlP=Nc.clone().add(V(.18,-.28,-.1));const nl=new THREE.Mesh(new THREE.SphereGeometry(.24,28,20),regMat(w,'celkern',clip(std('#3a2d96',{side:THREE.DoubleSide,bump:.05}))));nl.position.copy(nlP);PP.add(tag(nl,'celkern'));
 const d=new THREE.Object3D(),Y=V(0,1,0);let poreA=null;
 const pores=new THREE.InstancedMesh(new THREE.TorusGeometry(.05,.02,6,12),regMat(w,'celkern',clip(std('#2a1f66',{bump:0}))),low?40:70);let pc=0;
 for(let t=0;t<600&&pc<pores.count;t++){const u=V(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize();if(u.y>.05)continue;d.position.copy(Nc).addScaledVector(u,rN+.005);d.lookAt(Nc);d.scale.set(1,1,1);d.updateMatrix();pores.setMatrixAt(pc++,d.matrix);if(!poreA&&u.z>.75&&u.y<-.3)poreA=d.position.clone()}
 pores.count=pc;PP.add(tag(pores,'celkern'));
 // vacuole: één afgesloten compartiment, met een deuk waar de celkern ligt
 const VM=low?THREE.MeshStandardMaterial:THREE.MeshPhysicalMaterial;
 const vm=regMat(w,'vacuole',clip(new VM(Object.assign({color:lin('#5fb7e8'),transparent:true,opacity:.3,roughness:.15,side:THREE.DoubleSide,depthWrite:false},low?{}:{clearcoat:1}))));
 const vac=new THREE.Mesh(seGeo(E3,NV,...SG,dent),vm);vac.position.copy(VO);vac.renderOrder=6;PP.add(tag(vac,'vacuole',1,'vac'));
 const spots=[{p:Nc.clone(),r:ERr[2]+.12},{p:V(1.95,-2.15,-1.95),r:.6},{p:V(2.6,-2.3,1.6),r:.45}],res2=(p,r)=>spots.push({p:p.clone(),r});
 const free=(p,r)=>!inCut(p,.55)&&!seIn(p.clone().sub(VO),E3,NV,r+.08)&&seIn(p,E2,NW,-r-.04)&&spots.every(s=>s.p.distanceTo(p)>s.r+r+.06);
 const place=(r,tries)=>{for(let t=0;t<(tries||500);t++){const p=seP(V(rnd()*2-1,rnd()*2-1,rnd()*2-1),Emid,7);if(free(p,r)){res2(p,r);return p}}return null};
 const orient=(p,ang)=>{const n=seN(p,Emid,7);d.position.copy(p);d.quaternion.setFromUnitVectors(Y,n);d.rotateY(ang)};
 // ruw ER: gestapelde platte zakjes naast de kern, bezet met ribosomen; glad ER: buisjes zonder ribosomen
 const em=regMat(w,'er',clip(std('#3f7fe8',{side:THREE.DoubleSide,roughness:.42,bump:.02,emissive:'#0c2350'}))),em2=em;
 const rib=[];let erA=null,erL=null;
 ERr.forEach((R,i)=>{const arc=Math.PI*(1.5-i*.06),a0=-Math.PI/2-arc/2;const ge=ribbon(R,a0,arc,1.25+i*.08,6+i,.03,low?60:110,low?10:16,1);const m=new THREE.Mesh(ge,em);m.position.copy(Nc);PP.add(tag(m,'er',1));
  for(let k=0;k<(low?50:95);k++){const q=ge.userData.f(rnd(),rnd(),(rnd()<.5?-1:1)*.05).add(Nc);rib.push(q)}
  if(i===2){erA=ge.userData.f(.82,.3,0).add(Nc);erL=ge.userData.f(.06,.35,0).add(Nc)}});
 const ER0=Nc.clone();
 const ger=[];for(let s=0;s<(low?3:5);s++){const pts=[];let p=V(Nc.x+ERr[2]-.05,-.25-rnd()*.6,1.75+rnd()*.5);for(let k=0;k<7;k++){pts.push(p.clone());p=p.clone().add(V(.17+rnd()*.1,(rnd()-.5)*.4,(rnd()-.5)*.25));p.z=Math.max(1.6,Math.min(2.55,p.z));p.y=Math.min(.25,Math.max(-1.6,p.y))}
  ger.push(pts[3]);PP.add(tag(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.045,6),em2),'er',1))}
 res2(V(.2,-.6,2.0),.7);
 // Golgi-systeem: komvormige zakjes met blaasjes
 const gm=regMat(w,'golgi',std('#7cc84a',{roughness:.42,bump:.02,side:THREE.DoubleSide}));const gp=V(2.85,-.95,2.3);const gg=new THREE.Group();gg.position.copy(gp);PP.add(gg);
 for(let i=0;i<5;i++){const ge=new THREE.SphereGeometry(1,40,16);const pa=ge.attributes.position,v=V(0,0,0);for(let k=0;k<pa.count;k++){v.fromBufferAttribute(pa,k);v.x*=.48-i*.035;v.y*=.3-i*.02;v.z*=.03;v.z+=.5*v.x*v.x+.6*v.y*v.y;pa.setXYZ(k,v.x,v.y,v.z)}ge.computeVertexNormals();
  const m=new THREE.Mesh(ge,gm);m.position.z=i*.085-.24;gg.add(tag(m,'golgi'))}
 for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.045+rnd()*.03,12,8),gm);const sg=i%2?1:-1;m.position.set(sg*(.5+rnd()*.12),(rnd()-.5)*.4,(rnd()-.3)*.35);gg.add(tag(m,'golgi'))}
 res2(gp,.6);
 // opengesneden lichamen op het snijvlak
 const cutBody=(pos,X,Yn,sc,sm,fm,t,deco)=>{const Z=X.clone().cross(Yn);const grp=new THREE.Group();grp.position.copy(pos);grp.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Yn,Z));
  const sh=new THREE.Mesh(new THREE.SphereGeometry(1,30,18,-Math.PI/2,Math.PI),sm);sh.scale.set(...sc);grp.add(tag(sh,t));
  const fg=new THREE.CircleGeometry(1,40);fg.rotateY(Math.PI/2);const f=new THREE.Mesh(fg,fm);f.scale.set(1,sc[1],sc[2]);f.position.x=.006;grp.add(tag(f,t));if(deco)deco(grp,sc);PP.add(grp);res2(pos,Math.max(...sc));return grp};
 const ko=regMat(w,'bladgroenkorrel',std('#2f9e44',{roughness:.45,bump:.03})),kf=regMat(w,'bladgroenkorrel',std('#6cc77a',{side:THREE.DoubleSide,roughness:.5,bump:0})),kg=regMat(w,'bladgroenkorrel',std('#185c2b',{bump:0})),kl=regMat(w,'bladgroenkorrel',std('#9be3a6',{bump:0}));
 const grana=(grp,sc)=>{const k=sc[2]/.46;const lam=new THREE.Mesh(new THREE.BoxGeometry(.004,.014,1.7*sc[2]),kl);lam.position.x=.01;grp.add(tag(lam,'bladgroenkorrel'));
  [[-.3,.11],[-.15,.17],[0,.19],[.15,.17],[.3,.11]].forEach(([z,h])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.004,h*sc[1]/.15*.85,.085*k),kg);b.position.set(.012,0,z*k);grp.add(tag(b,'bladgroenkorrel'))})};
 const csc=[.3,.15,.46];const yT=(E2[1]+E3[1]+VO.y)/2,zF=(E2[2]+E3[2])/2;
 const C=[[V(-.5,yT,0),V(0,0,1),V(0,1,0)],[V(1.4,yT,0),V(0,0,1),V(0,1,0)],[V(-3.35,0,2.1),V(0,1,0),V(0,0,1)],[V(3.78,0,1.3),V(0,1,0),V(1,0,0)]];
 C.forEach(([p,X,Yn])=>cutBody(p,X,Yn,csc,ko,kf,'bladgroenkorrel',grana));
 // mitochondriën: twee opengesneden met cristae, de rest gesloten
 const mo=regMat(w,'mitochondrion',std('#f08a4b',{roughness:.45,bump:.03})),mf=regMat(w,'mitochondrion',std('#d9682e',{side:THREE.DoubleSide,roughness:.6,bump:0})),mcr=regMat(w,'mitochondrion',std('#ffc08a',{bump:0}));
 const cris=(grp,sc)=>{const n=5;for(let i=0;i<n;i++){const z=(i-(n-1)/2)/(n/2)*sc[2]*.75,h=2*sc[1]*Math.sqrt(Math.max(0,1-(z/sc[2])**2))*.75;const b=new THREE.Mesh(new THREE.BoxGeometry(.004,h,.03),mcr);b.position.set(.012,(i%2?1:-1)*(sc[1]-h/2)*.55,z);grp.add(tag(b,'mitochondrion'))}
  const rim=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),mcr);rim.geometry.rotateY(Math.PI/2);rim.scale.set(1,sc[1],sc[2]);rim.position.x=.01;grp.add(tag(rim,'mitochondrion'))};
 const msc=[.16,.14,.34];const MC0=[V(-2.55,yT,0),V(2.75,yT,0)];MC0.forEach(p=>cutBody(p,V(0,0,1),V(0,1,0),msc,mo,mf,'mitochondrion',cris));
 // plastiden op het snijvlak: kleurstofkorrel en zetmeelkorrel
 const po=regMat(w,'plastiden',std('#f08a2c',{roughness:.5,bump:.04})),pf=regMat(w,'plastiden',std('#ffb766',{side:THREE.DoubleSide,bump:0})),pr=regMat(w,'plastiden',std('#d9452b',{bump:0}));
 const zo=regMat(w,'plastiden',std('#efe6cf',{roughness:.55,bump:.03})),zf=regMat(w,'plastiden',std('#faf4e2',{side:THREE.DoubleSide,bump:0})),zr=regMat(w,'plastiden',std('#bfae84',{side:THREE.DoubleSide,bump:0}));
 const kPos=V(.45,yT,0);w.kp=kPos;
 cutBody(kPos,V(0,0,1),V(0,1,0),[.2,.13,.34],po,pf,'plastiden',grp=>{for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.004,.03,.14),pr);b.position.set(.012,(i%2?.04:-.04),-.24+i*.12);b.rotation.x=(i%2?.5:-.5);grp.add(tag(b,'plastiden'))}});
 cutBody(V(-3.6,yT,0),V(0,0,1),V(0,1,0),[.24,.19,.27],zo,zf,'plastiden',(grp,sc)=>{[.3,.55,.8].forEach(r=>{const g2=new THREE.RingGeometry(r-.05,r,40);g2.rotateY(Math.PI/2);const m=new THREE.Mesh(g2,zr);m.scale.set(1,sc[1],sc[2]);m.position.x=.012;grp.add(tag(m,'plastiden'))})});
 // gesloten organellen in het cytoplasma, op afstand van elkaar en buiten de vacuole
 for(let i=0;i<(low?3:4);i++){const p=place(.36);if(!p)continue;orient(p,rnd()*3);const kk=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),po);kk.position.copy(p);kk.quaternion.copy(d.quaternion);kk.scale.set(.34,.12,.18);PP.add(tag(kk,'plastiden'))}
 for(let i=0;i<(low?3:4);i++){const p=place(.3);if(!p)continue;const z=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),zo);z.position.copy(p);orient(p,rnd()*3);z.quaternion.copy(d.quaternion);z.scale.set(.28,.2,.24);PP.add(tag(z,'plastiden'))}
 const mps=[];for(let i=0;i<(low?5:8);i++){const p=place(.34);if(!p)continue;orient(p,rnd()*3);const m=new THREE.Mesh(new THREE.SphereGeometry(1,18,12),mo);m.position.copy(p);m.quaternion.copy(d.quaternion);m.scale.set(.34,.13,.15);PP.add(tag(m,'mitochondrion'));mps.push(p)}
 const nCh=low?24:38,chp=[];for(let i=0;i<nCh;i++){const p=place(.47);if(p)chp.push(p)}
 const ch=new THREE.InstancedMesh(new THREE.SphereGeometry(1,22,14),ko,chp.length);const col=new THREE.Color();
 chp.forEach((p,i)=>{orient(p,rnd()*Math.PI);d.scale.set(.46,.15,.3);d.updateMatrix();ch.setMatrixAt(i,d.matrix);ch.setColorAt(i,col.setHSL(.36+rnd()*.03,.55,.5+rnd()*.12).convertSRGBToLinear())});PP.add(tag(ch,'bladgroenkorrel'));
 // ribosomen: op het ruw ER en vrij in het cytoplasma
 for(let t=0;t<4000&&rib.length<(low?300:520);t++){const p=seP(V(rnd()*2-1,rnd()*2-1,rnd()*2-1),[3.83+(rnd()-.5)*.6,2.33+(rnd()-.5)*.6,2.33+(rnd()-.5)*.6],7);if(inCut(p,.05)||!free(p,.04))continue;rib.push(p)}
 const rb=new THREE.InstancedMesh(new THREE.SphereGeometry(.032,8,6),regMat(w,'ribosoom',clip(std('#f2c14b',{roughness:.35,bump:0}))),rib.length);rib.forEach((p,i)=>{d.position.copy(p);d.quaternion.identity();d.scale.set(1,1,1);d.updateMatrix();rb.setMatrixAt(i,d.matrix)});PP.add(tag(rb,'ribosoom'));
 w.parts=spots;
 // deeltjes voor de processen: water (blauw) en opgeloste stof/zout (paars)
 const NW1=low?18:30,NS1=low?22:38,NS2=low?18:30;const B=batch(w,null,NW1+NS1+NS2,0);B.S.userData.fx=1;
 const wp=[];for(let i=0;i<NW1;i++){const pl=i%2?'y':'z',a=(rnd()*2-1)*3.2,y0=.4+rnd()*1.1,y1=3.45+rnd()*.5;wp.push({pl,a,y0,y1,ph:rnd()})}
 const so=[];for(let i=0;i<NS1;i++){let p;do{p=seP(V(rnd()*2-1,rnd()*2-1,rnd()*2-1),E0,NW).multiplyScalar(1.1+rnd()*.45)}while(p.y<-2.4);so.push(p)}
 const si=[];for(let i=0;i<NS2;i++)si.push({pl:i%2?'y':'z',a:(rnd()*2-1)*3.3,f:.15+rnd()*.7});
 const onPl=(pl,a,v,o)=>pl==='z'?V(a,v,o):V(a,o,v);
 const pState=T=>{const k=Math.max(0,Math.min(1,.12*seg(T,1.5,2.6)+.88*seg(T,2.6,4.2)-seg(T,4.6,6.0)));
  return{k,so:seg(T,1.2,1.7)*(1-seg(T,4.4,5.0)),si:seg(T,3.0,4.1)*(1-seg(T,4.5,5.4)),dir:T<1.2||T>=4.4?1:-1,amp:T<1.2?.45:T<4.25?1:T<4.4?.2:T<6?1:.35}};
 function pRun(T){const st=pState(T);if(T<=0){st.amp=0;st.so=0}const sx=1-.3*st.k,sy=1-.3*st.k;PP.scale.set(sx,sy,sy);pRun.s=[sx,sy];let n=0;
  wp.forEach((q,i)=>{if(i/NW1>=st.amp){B.hs(n++);return}const u=(T*1.7+q.ph)%1,f=st.dir<0?u:1-u,inner=q.y0*sy;const v=inner+(q.y1-inner)*f;B.s(n++,onPl(q.pl,q.a*sx,v,.07),.1*Math.pow(Math.sin(Math.PI*u),.35)+.015,'#38bdf8')});
  so.forEach((p,i)=>{if(i/NS1>=st.so){B.hs(n++);return}B.s(n++,p.clone().add(V(wob(i,T*3)*.12,wob(i+7,T*3)*.12,wob(i+3,T*3)*.12)),.09*Math.min(1,(st.so-i/NS1)*NS1),'#a78bfa')});
  si.forEach((q,i)=>{const inner=2.77*sy+.06,gap=2.74-inner;if(i/NS2>=st.si||gap<.12){B.hs(n++);return}B.s(n++,onPl(q.pl,q.a*sx,inner+gap*q.f+wob(i,T*3)*.03,.08),.075,'#a78bfa')});
  B.up()}
 const vMap=T=>T<1.2?T:T<3.2?1.2+(T-1.2)*1.6:4.4+(T-3.2)*1.125;
 const tw1=id=>tierOf(id)===1,LV=V(2.2,-1.5,-1.2),LO=V(2.4,3.75,-1.4);
 w.procs={plasmolyse:{run:pRun,steps:()=>[{a:0,b:1.2,x:['De cel ligt in kraanwater. Er gaat water de vacuole in. De vacuole drukt de celinhoud tegen de celwand: turgor.','In kraanwater (hypotoon) neemt de vacuole door osmose water op. De celinhoud drukt tegen de celwand: turgor. De stevige wand houdt tegendruk, dus de cel barst niet.']},
   {a:1.2,b:2.6,x:['Nu ligt de cel in zout water (paars). Er gaat water uit de vacuole naar buiten.','De cel komt in een zoutoplossing (hypertoon). De osmotische waarde buiten is nu hoger dan die van het celvocht: water gaat door osmose de cel uit.']},
   {a:2.6,b:4.4,x:['De vacuole krimpt. Het celmembraan laat los van de celwand: plasmolyse. Het zoute water komt tussen wand en membraan.','De vacuole krimpt en het celmembraan laat los van de celwand: plasmolyse. De celwand is volledig doorlaatbaar, dus de zoutoplossing vult de ruimte tussen wand en membraan.']},
   {a:4.4,b:6.2,x:['Terug in kraanwater gaat het water weer de cel in. De cel wordt weer stevig.','Terug in een hypotone oplossing neemt de vacuole weer water op. Het membraan komt weer tegen de wand en de turgor herstelt (deplasmolyse).']}],
   dyn:T=>{const s=pRun.s||[1,1],e=tw1('plasmolyse');const o=[lab(LO,T<1.2?(e?'kraanwater':'kraanwater (hypotoon)'):T<4.4?(e?'zout water':'zoutoplossing (hypertoon)'):(e?'weer kraanwater':'weer kraanwater (hypotoon)'))];
    if(T<1.2)o.push(lab(V(.9,2.76,.04),'turgor: celinhoud drukt tegen de wand'));else if(T<2.6)o.push(lab(V(1.2,3.3,.08),'water gaat de cel uit'));
    else if(T<4.4){o.push(lab(V(-.9,2.77*s[1],.04),'celmembraan laat los: plasmolyse'));if(T>3.4)o.push(lab(V(2.2,2.62,.08),'zoutoplossing tussen wand en membraan'))}
    else{o.push(lab(V(1.2,3.3,.08),'water gaat de cel in'));if(T>5.7)o.push(lab(V(.9,2.76,.04),'turgor hersteld'))}
    o.push(lab(LV.clone().multiplyScalar(s[0]),'vacuole'));return o}},
  vacuole:{when:()=>!req('plasmolyse'),run:T=>pRun(vMap(T)),steps:()=>[{a:0,b:1.2,x:['De vacuole zit vol celvocht. Hij drukt tegen de celwand. Daardoor is de cel stevig.','De vacuole is gevuld met celvocht en drukt de celinhoud tegen de celwand. Daardoor is de cel stevig.']},
   {a:1.2,b:3.2,x:['In zout water (paars) gaat er water uit de vacuole. De vacuole krimpt en de cel wordt slap.','In zout water gaat er water uit de vacuole naar buiten. De vacuole krimpt, het celmembraan laat los van de celwand en de cel wordt slap.']},
   {a:3.2,b:4.8,x:['In gewoon water gaat het water terug de vacuole in. De cel is weer stevig.','In gewoon water neemt de vacuole weer water op. De celinhoud drukt weer tegen de celwand: de cel is weer stevig.']}],
   dyn:T=>{const P2=vMap(T),s=pRun.s||[1,1],o=[lab(LO,P2<1.2?'gewoon water':P2<4.4?'zout water':'weer gewoon water'),lab(LV.clone().multiplyScalar(s[0]),'vacuole')];
    if(P2<1.2)o.push(lab(V(.9,2.76,.04),'vacuole vol: cel stevig'));else if(P2<2.6)o.push(lab(V(1.2,3.3,.08),'water gaat uit de vacuole'));
    else if(P2<4.4)o.push(lab(V(-.9,2.77*s[1],.04),'celinhoud laat los van de celwand'));else{o.push(lab(V(1.2,3.3,.08),'water gaat de vacuole in'));if(P2>5.7)o.push(lab(V(.9,2.76,.04),'cel weer stevig'))}return o}}};
 Object.values(w.procs).forEach(p=>p.run(0));
 const r0=rib.find((p,i)=>i>=ERr.length*(low?50:95)&&p.y<-1&&p.z>.4&&p.x>-1&&p.x<1.5)||rib[0];
 w.anchors={celwand:V(-1.9,2.95,.02),celmembraan:V(.9,.02,2.735),cytoplasma:V(2.6,-2.3,1.6),vacuole:LV,bladgroenkorrel:C[1][0].clone().add(V(0,0,.02)),plastiden:kPos.clone().add(V(0,0,.02)),celkern:Nc.clone().add(V(0,-.35,0)),mitochondrion:MC0[1].clone().add(V(0,0,.02)),ribosoom:r0,er:erA,golgi:gp.clone()};
 const tC=()=>tierOf('celkern');
 w.extra=[{p:Nc.clone().add(V(rN,.01,0)),x:'kernmembraan',t:'celkern',only:1},{p:nlP.clone(),x:()=>tC()>=3?'kernlichaampje (nucleolus)':'kernlichaampje',t:'celkern',only:1,min:2},{p:poreA||Nc.clone().add(V(0,-.4,.66)),x:'kernporie',t:'celkern',only:1,min:3},{p:Nc.clone().add(V(-.35,-.15,-.2)),x:'kernplasma',t:'celkern',only:1,min:3},
  {p:erL,x:'ruw ER (met ribosomen)',t:'er',only:1},{p:ger[2]||V(1.5,-.8,2.3),x:'glad ER',t:'er',only:1}];
 w.focus={plantencel:[V(0,0,0),20*MOB],celwand:[V(-1,0,0),13*MOB],celmembraan:[V(-1.2,2,1),8.5],cytoplasma:[V(-2.8,-.3,1.6),6.2],vacuole:[V(0,-.3,0),16*MOB],bladgroenkorrel:[C[1][0],3.2],plastiden:[kPos,3],celkern:[Nc,4.4],mitochondrion:[MC0[1],2.6],ribosoom:[r0,1.8],er:[Nc.clone().add(V(.5,-.2,0)),4.4],golgi:[gp,3],plasmolyse:[V(0,-.2,0),17*MOB]};
 w.view={celkern:V(.25,1,.55),bladgroenkorrel:V(.2,.35,1),plastiden:V(.2,.35,1),mitochondrion:V(.2,.35,1),celmembraan:V(.2,.8,.6),cytoplasma:V(.1,.8,.6),er:V(.08,1,.3),golgi:V(.2,1,.35),ribosoom:V(.1,.6,.8)};
 const LG=a=>a.filter(Boolean).map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 const base=()=>[['#58b947','celwand'],['#43c9be','celmembraan'],['#5fb7e8','vacuole (celvocht)'],['#2f9e44','bladgroenkorrels'],ok('plastiden')&&['#f08a2c','kleurstofkorrels'],ok('plastiden')&&['#efe6cf','zetmeelkorrels'],['#7d6ff0','celkern'],ok('mitochondrion')&&['#f08a4b','mitochondriën'],ok('er')&&['#4a86e8','ER'],ok('golgi')&&['#7cc84a','Golgi-systeem'],ok('ribosoom')&&['#f2c14b','ribosomen']];
 Object.defineProperty(w,'legend',{get:()=>LG(base())});
 const pl=LG([['#38bdf8','water'],['#a78bfa','zout (opgeloste deeltjes)'],['#58b947','celwand'],['#43c9be','celmembraan'],['#5fb7e8','vacuole']]);w.legends={plasmolyse:pl,vacuole:pl};
 return w}

