/* ---------- wereld: bacterie (staafvormig, voorkant opengesneden; kapsel, celwand, membraan, nucleoid, plasmiden, zweepdraden, pili) ---------- */
function buildBacterie(){const CM=MOB>1?MOB*1.5:1;const B='bacterie';
 const w=newWorld({minD:1.6,maxD:42*CM,defD:20*CM,home:[.32,1.06],has:[B,'kapsel','nucleoid','plasmide','flagel','pili'],keep:[B]});const g=w.group;seed=171;
 const tw=()=>tierOf(B);const mat=(c,o)=>std(c,Object.assign({roughness:.5,bump:0},o||{}));
 /* maten: H = halve lengte van het cilinderdeel; stralen van binnen naar buiten */
 const H=3.2,RM=1.44,RM2=1.52,RW=1.7,RK=2.05;
 /* weggesneden wig (voor-boven), gemeten als hoek phi = atan2(-y, z) in het dwarsvlak */
 const PC=-.6435,HW=.95,P0=PC+HW,PL=Math.PI*2-2*HW,P1=P0+PL;
 const inW=(y,z)=>{let d=Math.atan2(-y,z)-PC;d=Math.atan2(Math.sin(d),Math.cos(d));return Math.abs(d)<HW};
 const NS=low?10:18;
 const prof=r=>{const a=[];for(let i=0;i<=NS;i++){const t=-Math.PI/2+i/NS*Math.PI/2;a.push(new THREE.Vector2(Math.max(.002,r*Math.cos(t)),-H+r*Math.sin(t)))}
  for(let i=1;i<NS;i++)a.push(new THREE.Vector2(r,-H+2*H*i/NS));
  for(let i=0;i<=NS;i++){const t=i/NS*Math.PI/2;a.push(new THREE.Vector2(Math.max(.002,r*Math.cos(t)),H+r*Math.sin(t)))}return a};
 const lathe=r=>new THREE.LatheGeometry(prof(r),low?48:96,P0,PL);
 const cap=(ro,ri,phi)=>{const A=prof(ro),Bp=ri>0?prof(ri):A.map(p=>new THREE.Vector2(0,p.y));const s=Math.sin(phi),c=Math.cos(phi),Pp=[],I=[];
  A.forEach((a,i)=>{const b=Bp[i];Pp.push(a.x*s,a.y,a.x*c,b.x*s,b.y,b.x*c)});for(let i=0;i<A.length-1;i++){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(Pp,3));ge.setIndex(I);ge.computeVertexNormals();return ge};
 const SH=new THREE.Group();SH.rotation.z=-Math.PI/2;g.add(SH);
 const add=(geo,m,t,ud,ro)=>{const o=new THREE.Mesh(geo,m);Object.assign(o.userData,ud||{});if(ro)o.renderOrder=ro;SH.add(pickable(w,o,t));return o};
 /* kapsel (doorzichtig), celwand, celmembraan, binnenkant en snijvlakken van het cytoplasma */
 const mK=regMat(w,'kapsel',std('#9ad9e8',{transparent:true,opacity:.17,depthWrite:false,side:THREE.DoubleSide,roughness:.25,bump:0}));
 const mKc=regMat(w,'kapsel',std('#9ad9e8',{transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide,bump:0}));
 add(lathe(RK),mK,'kapsel',null,12);[P0,P1].forEach(p=>add(cap(RK,RW,p),mKc,'kapsel',{cap:1},11));
 add(lathe(RW),mat('#1fa386',{side:THREE.DoubleSide,roughness:.55,bump:.03}),B);
 const mWc=mat('#2cc29f',{side:THREE.DoubleSide}),mMc=mat('#f08a5d',{side:THREE.DoubleSide,roughness:.42});
 [P0,P1].forEach(p=>{add(cap(RW,RM2,p),mWc,B);add(cap(RM2,RM,p),mMc,B)});
 add(lathe(RM),mat('#2a6a6c',{side:THREE.BackSide,roughness:.75,bump:.025}),B);
 const mCy=std('#a7f0dc',{transparent:true,opacity:.13,depthWrite:false,side:THREE.DoubleSide,bump:0});
 [P0,P1].forEach(p=>add(cap(RM,0,p),mCy,B,{cyto:1},9));
 /* nucleoid: opgevouwen, rond chromosoom zonder kernmembraan */
 const nc=V(-.3,.05,0),NE=[2.25,.74,.74];const inE=(p,s)=>((p.x-nc.x)/NE[0])**2+((p.y-nc.y)/NE[1])**2+((p.z-nc.z)/NE[2])**2<=s;
 const mN=regMat(w,'nucleoid',std('#a78bfa',{bump:0,roughness:.45,emissive:'#33246c'}));
 for(let s=0;s<(low?9:15);s++){const pts=[];let p=nc.clone().add(V((rnd()-.5)*3.4,(rnd()-.5)*.9,(rnd()-.5)*.9));
  for(let k=0;k<30;k++){p=p.clone().add(V((rnd()-.5)*.62,(rnd()-.5)*.42,(rnd()-.5)*.42));if(!inE(p,.85)){const d=p.clone().sub(nc);const L=Math.hypot(d.x/NE[0],d.y/NE[1],d.z/NE[2]);p=nc.clone().addScaledVector(d,.88/L)}pts.push(p.clone())}
  g.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),low?90:170,.036,5),mN),'nucleoid'))}
 /* plasmiden: kleine ringen DNA */
 const mP=regMat(w,'plasmide',std('#f472b6',{bump:0,roughness:.4,emissive:'#4a1230'}));
 const PP=[V(2.5,.45,-.55),V(-2.9,-.5,-.35),V(1.55,-.78,.2)];
 PP.forEach((c,i)=>{const pts=[];for(let k=0;k<36;k++){const a=k/36*Math.PI*2,r=.27+.05*Math.sin(3*a+i);pts.push(V(Math.cos(a)*r,Math.sin(a)*r,.07*Math.sin(2*a)))}
  const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),72,.034,6,true),mP);m.position.copy(c);m.rotation.set(.6+i,.9*i,.4);g.add(pickable(w,m,'plasmide'))});
 const inside=(p,r)=>Math.hypot(Math.max(0,Math.abs(p.x)-H),p.y,p.z)<=r;
 /* reservekorrels */
 const IP=[];let tries=0;while(IP.length<6&&tries<4000){tries++;const p=V((rnd()*2-1)*(H+.7),(rnd()*2-1)*1.1,(rnd()*2-1)*1.1);if(!inside(p,1.08)||inW(p.y,p.z)||inE(p,1.25)||PP.some(c=>c.distanceTo(p)<.7)||IP.some(q=>q.distanceTo(p)<.8))continue;IP.push(p)}
 const mI=mat('#efe3c8',{roughness:.6,bump:.04});IP.forEach(p=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.13+rnd()*.09,16,12),mI);m.position.copy(p);g.add(pickable(w,m,B))});
 /* ribosomen (niet in het weggesneden deel) */
 const RP=[];tries=0;while(RP.length<(low?220:420)&&tries<30000){tries++;const p=V((rnd()*2-1)*(H+1.3),(rnd()*2-1)*1.35,(rnd()*2-1)*1.35);if(!inside(p,1.34)||inW(p.y,p.z)||inE(p,1.1)||PP.some(c=>c.distanceTo(p)<.42)||IP.some(c=>c.distanceTo(p)<.3))continue;RP.push(p)}
 const rib=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,8,6),mat('#f2c14b',{roughness:.35}),RP.length);const d=new THREE.Object3D();RP.forEach((p,i)=>{d.position.copy(p);d.updateMatrix();rib.setMatrixAt(i,d.matrix)});g.add(pickable(w,rib,B));
 /* zweepdraden aan de rechterpool, met motor in de wand; ze draaien rond */
 const mF=regMat(w,'flagel',std('#5eead4',{bump:0,roughness:.35}));const SP=[];let flA=null,flF=null;
 [[-2.3,.42,7.2],[1.4,.5,6]].forEach(([phi,a,Lf],i)=>{const dy=-Math.sin(phi),dz=Math.cos(phi);
  const at=V(H+RW*Math.cos(a),RW*Math.sin(a)*dy,RW*Math.sin(a)*dz);const ax=V(1,.32*dy,.32*dz).normalize();
  const fg=new THREE.Group();fg.position.copy(at);fg.quaternion.setFromUnitVectors(V(1,0,0),ax);g.add(fg);
  const motor=new THREE.Mesh(new THREE.TorusGeometry(.12,.045,8,20),mF);motor.rotation.y=Math.PI/2;fg.add(pickable(w,motor,'flagel'));
  const sp=new THREE.Group();fg.add(sp);SP.push(sp);
  const pts=[V(-.1,0,0),V(.25,0,0)];for(let x=.5;x<=Lf;x+=.12){const A=.42*sm(Math.min(1,(x-.4)/1.6)),u=x/2.3*Math.PI*2+i;pts.push(V(x,A*Math.cos(u),A*Math.sin(u)))}
  sp.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),low?180:340,.055,6),mF),'flagel'));
  const hz=new THREE.Mesh(new THREE.CylinderGeometry(.48,.3,Lf-.4,10,1,true),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false,side:THREE.DoubleSide}));hz.rotation.z=-Math.PI/2;hz.position.x=(Lf+.4)/2;fg.add(pickable(w,hz,'flagel'));
  if(i===0){fg.updateMatrixWorld();flA=fg.localToWorld(V(1.7,-.3,.3));flF=fg.localToWorld(V(2.4,0,0))}});
 if(!reduce)w.tick=t=>{SP.forEach((s,i)=>s.rotation.x=t/1000*(4.2+i*.6));return true};
 /* pili: korte haartjes vanaf de celwand door het kapsel naar buiten */
 const PIp=[],PIt=[];tries=0;const NPI=low?70:130;
 while(PIp.length<NPI&&tries<8000){tries++;let p,n;
  if(rnd()<H/(H+RW)){const x=(rnd()*2-1)*H,a=rnd()*Math.PI*2;n=V(0,Math.cos(a),Math.sin(a));p=V(x,0,0).addScaledVector(n,RW)}
  else{const s=rnd()<.5?-1:1;n=V(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize();n.x=Math.abs(n.x)*s;p=V(s*H,0,0).addScaledVector(n,RW)}
  if(Math.hypot(n.y,n.z)>.15&&inW(n.y,n.z))continue;if(p.x>H+.6&&Math.hypot(n.y,n.z)<.75)continue;
  const L=.6+rnd()*.35;const nn=n.clone().add(V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(.3)).normalize();PIp.push({p:p.clone().addScaledVector(n,-.06),n:nn,L});PIt.push(p.clone().addScaledVector(nn,L-.06))}
 const mPi=regMat(w,'pili',mat('#b4e6d9',{roughness:.55}));const pil=new THREE.InstancedMesh(new THREE.CylinderGeometry(.014,.014,1,5,1),mPi,PIp.length);const M4=new THREE.Matrix4(),Qp=new THREE.Quaternion();
 PIp.forEach((q,i)=>{Qp.setFromUnitVectors(V(0,1,0),q.n);M4.compose(q.p.clone().addScaledVector(q.n,q.L/2),Qp,V(1,q.L,1));pil.setMatrixAt(i,M4)});g.add(pickable(w,pil,'pili'));
 /* één langere conjugatiepilus (onder, naar achteren) */
 const cn=V(-.15,-1,.35).normalize(),cp0=V(-2.4,0,0).addScaledVector(cn,RW-.05);const cpts=[cp0,cp0.clone().addScaledVector(cn,1.1).add(V(-.3,0,0)),cp0.clone().addScaledVector(cn,2.2).add(V(-.5,-.1,.1)),cp0.clone().addScaledVector(cn,3.0).add(V(-.4,-.3,.2))];
 g.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cpts),40,.032,6),mPi),'pili'));
 /* ankers, focus en extra labels */
 const best=(arr,f)=>arr.reduce((a,b)=>f(b)>f(a)?b:a);
 const piA=best(PIt.filter(p=>p.x<1.2&&p.x>-1.2),p=>p.y-.6*Math.abs(p.z));
 const riA=best(RP.filter(p=>p.x>.2&&p.x<1.6),p=>-p.distanceTo(V(.8,-.6,.9)));const ioA=IP.length?best(IP,p=>p.x):V(2,-.6,-.6);
 Object.assign(w.anchors,{kapsel:V(-3.0,(RW+RK)/2,-.04),nucleoid:V(-1.4,.55,.3),plasmide:PP[0].clone().add(V(0,.34,0)),flagel:flA,pili:piA});
 const cA=(rho,x,phi)=>V(x,-rho*Math.sin(phi),rho*Math.cos(phi));
 w.extra=[{p:cA((RW+RM2)/2,-2.5,P0),x:'celwand',t:B},{p:cA((RM2+RM)/2,.9,P1),x:'celmembraan',t:B},{p:cA(.75,2.5,P0),x:'cytoplasma',t:B},
  {p:riA.clone(),x:'ribosomen',t:B,min:2},{p:ioA.clone(),x:'reservekorrel',t:B,min:2},
  {p:cpts[3].clone(),x:'conjugatiepilus',t:'pili',min:3}];
 w.focus={[B]:[V(2.3,-.3,0),21.5*CM],kapsel:[V(-.8,0,0),11.5*CM],nucleoid:[nc,6.2*CM],plasmide:[PP[0],3.4*CM],flagel:[flF,8*CM],pili:[piA,4.2*CM]};
 const vIn=V(.18,.62,.76).normalize();w.view={nucleoid:vIn,plasmide:V(.1,.75,.65).normalize(),kapsel:V(.2,.55,.8).normalize()};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#9ad9e8','kapsel'],['#1fa386','celwand'],['#f08a5d','celmembraan'],['#a78bfa','DNA (nucleoid)']].concat(ok('plasmide')?[['#f472b6','plasmiden']]:[],tw()>=2?[['#f2c14b','ribosomen'],['#efe3c8','reservekorrels']]:[],[['#5eead4','zweepdraden'],['#b4e6d9','pili']]))});
 return w}
