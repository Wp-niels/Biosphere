/* BioSphere – Werelden: bladgroenkorrel, fotosynthese, blad */
function chloroModel(w,g,TP){seed=71;
 const A=[5,1.6,3.1],dM=.16,R1=[A[0]-dM,A[1]-dM,A[2]-dM];const CUT=[new THREE.Plane(V(0,0,-1),0)];
 const tw=()=>tierOf(TP);
 /* membranen: buiten- en binnenmembraan, alleen de achterste helft (z<=0) */
 const ell=r=>{const geo=new THREE.SphereGeometry(1,72,44);geo.scale(r[0],r[1],r[2]);return geo};
 const mO=std('#3fae5a',{transparent:true,opacity:.36,side:THREE.DoubleSide,depthWrite:false,clippingPlanes:CUT,roughness:.5,bump:0});
 const mI=std('#86d993',{transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false,clippingPlanes:CUT,roughness:.5,bump:0});
 const oM=new THREE.Mesh(ell(A),mO);oM.renderOrder=2;const iM=new THREE.Mesh(ell(R1),mI);iM.renderOrder=1;g.add(pickable(w,oM,TP),pickable(w,iM,TP));
 /* snijranden in het vlak z=0: twee dunne ringen met een smalle ruimte ertussen */
 const ringGeo=(a,b,t)=>{const N=160,s=new THREE.Shape(),h=new THREE.Path();for(let k=0;k<=N;k++){const u=k/N*Math.PI*2,x=Math.cos(u)*a,y=Math.sin(u)*b;k?s.lineTo(x,y):s.moveTo(x,y)}for(let k=0;k<=N;k++){const u=-k/N*Math.PI*2,x=Math.cos(u)*(a-t),y=Math.sin(u)*(b-t);k?h.lineTo(x,y):h.moveTo(x,y)}s.holes.push(h);return new THREE.ShapeGeometry(s)};
 const rO=new THREE.Mesh(ringGeo(A[0],A[1],.065),std('#4cc764',{side:THREE.DoubleSide,bump:0,roughness:.55}));
 const rI=new THREE.Mesh(ringGeo(R1[0],R1[1],.065),std('#9be3a6',{side:THREE.DoubleSide,bump:0,roughness:.55}));
 rO.position.z=rI.position.z=.003;g.add(pickable(w,rO,TP),pickable(w,rI,TP));
 /* grana: stapels thylakoïden (schijfjes); de voorste rij wordt door het snijvlak doormidden gesneden */
 const mG=std('#1f8f3e',{roughness:.42,bump:0,clippingPlanes:CUT,side:THREE.DoubleSide}),mL=std('#62c873',{roughness:.5,bump:0,clippingPlanes:CUT,side:THREE.DoubleSide});
 const dr=.44,dt=.072,dg=.045,pitch=dt+dg;const GR=[];
 const yMax=(x,z)=>{const q=1-Math.pow((Math.abs(x)+dr)/R1[0],2)-Math.pow((Math.abs(z)+(z===0?0:dr))/R1[2],2);return q>0?R1[1]*Math.sqrt(q)-.16:0};
 [[0,[-3.25,-1.95,-.65,.65,1.95,3.25]],[-1.35,[-2.6,-1.3,0,1.3,2.6]]].forEach(([z,xs])=>xs.forEach(x=>{const n=Math.max(3,Math.min(z===0?9:8,Math.floor(2*yMax(x,z)/pitch)-(rnd()<.4?1:0)));const y0=(rnd()-.5)*.08;GR.push({x,z,n,y0,top:y0+(n-1)*pitch/2+dt/2,bot:y0-(n-1)*pitch/2-dt/2})}));
 const nD=GR.reduce((a,s)=>a+s.n,0);const disks=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,40),mG,nD);const M4=new THREE.Matrix4(),Qd=new THREE.Quaternion(),Sd=V(1,1,1),Pd=V(0,0,0);let di=0;
 GR.forEach(s=>{for(let k=0;k<s.n;k++){const r=dr*(.9+.12*rnd());Pd.set(s.x+(rnd()-.5)*.03,s.y0+(k-(s.n-1)/2)*pitch,s.z+(s.z?(rnd()-.5)*.03:0));Sd.set(r,dt,r);M4.compose(Pd,QI,Sd);disks.setMatrixAt(di++,M4)}});
 g.add(pickable(w,disks,TP));
 /* lamellen: losse thylakoïden tussen de grana */
 const lam=(a,b,ya,yb)=>{const p=V(a.x,ya,a.z),q=V(b.x,yb,b.z),d=q.clone().sub(p),L=d.length();const m=new THREE.Mesh(new THREE.BoxGeometry(L,.028,.36),mL);m.position.copy(p).add(q).multiplyScalar(.5);m.quaternion.setFromUnitVectors(V(1,0,0),d.normalize());g.add(pickable(w,m,TP));return m.position.clone()};
 const LA=[];const lv=s=>s.y0+((rnd()*s.n|0)-(s.n-1)/2)*pitch;
 for(const z of [0,-1.35]){const row=GR.filter(s=>s.z===z);for(let i=0;i+1<row.length;i++){LA.push(lam(row[i],row[i+1],lv(row[i]),lv(row[i+1])));if(rnd()<.6)LA.push(lam(row[i],row[i+1],lv(row[i]),lv(row[i+1])))}}
 const r0=GR.filter(s=>s.z===0),r1=GR.filter(s=>s.z!==0);r1.forEach((s,i)=>{lam(s,r0[i],lv(s),lv(r0[i]));lam(s,r0[i+1],lv(s),lv(r0[i+1]))});
 /* zetmeelkorrel (met groeilaagjes) en een paar vetdruppeltjes in het stroma */
 const SP=V(.65,-.98,-.95);const st=new THREE.Group();st.position.copy(SP);
 const sm1=new THREE.Mesh(new THREE.SphereGeometry(1,32,22),std('#efe6cf',{roughness:.6,bump:.02}));sm1.scale.set(.56,.27,.4);st.add(pickable(w,sm1,TP));g.add(st);
 const pgm=std('#d9b44a',{bump:0});[[-3.9,-.35,-.9],[-1.95,-.9,-.6],[2.5,-.8,-.7],[3.7,.45,-1.1],[-.4,.8,-1.6]].forEach(p=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.075,12,8),pgm);s.position.set(...p);g.add(pickable(w,s,TP))});
 return{A,R1,GR,r0,LA,SP,st,dr,pitch,G1:r0[3],G2:r0[1]}}
/* ---------- wereld: bladgroenkorrel van dichtbij (bouw; het proces staat apart onder Processen) ---------- */
function buildChloro(){const CM=MOB>1?MOB*1.75:1;const w=newWorld({minD:2.2,maxD:32*CM,defD:17*CM,home:[.24,1.28],has:['chloroplast']});const g=w.group;
 const tw=()=>tierOf('chloroplast');const {A,R1,LA,SP,dr,pitch,G1,G2}=chloroModel(w,g,'chloroplast');
 w.anchors={};
 const yo=x=>A[1]*Math.sqrt(1-x*x/(A[0]*A[0])),yi=x=>R1[1]*Math.sqrt(1-x*x/(R1[0]*R1[0]));
 w.extra=[{p:V(-2.4,yo(-2.4),0),x:()=>tw()===1?'buitenkant (membraan)':'dubbel membraan',t:'chloroplast',max:2},
  {p:V(G1.x,G1.top+.01,-.12),x:()=>tw()===1?'bladgroen (in de stapeltjes)':'stapeltjes met bladgroen',t:'chloroplast',max:2},
  {p:V(SP.x+.1,SP.y+.27,SP.z),x:'zetmeelkorrel',t:'chloroplast'},
  {p:V(-3.7,yo(-3.7),0),x:'buitenmembraan',t:'chloroplast',min:3},{p:V(3.5,yi(3.5),0),x:'binnenmembraan',t:'chloroplast',min:3},
  {p:V(G1.x,G1.top+.01,-.12),x:'granum (stapel thylakoïden)',t:'chloroplast',min:3},{p:V(G2.x-dr*.95,G2.y0+pitch*.5,-.02),x:'thylakoïde',t:'chloroplast',min:3},
  {p:LA[2]||LA[0],x:'lamel',t:'chloroplast',min:3},{p:V(-2.6,-1.0,-.15),x:'stroma',t:'chloroplast',min:3},
  {p:V(-1.6,A[1]+.8,0),x:'▶ Bekijk het proces fotosynthese',t:'fotosynthese'}];
 w.focus={chloroplast:[V(0,-.05,-.3),17*CM]};w.view={chloroplast:V(.2,.24,1)};
 const LG=a=>a.filter(Boolean).map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG(tw()>=3?[['#4cc764','buitenmembraan'],['#9be3a6','binnenmembraan'],['#1f8f3e','thylakoïden (grana)'],['#62c873','lamellen'],['#efe6cf','zetmeelkorrel'],['#d9b44a','vetdruppeltjes']]:[['#4cc764','membraan'],['#1f8f3e','stapeltjes met bladgroen'],['#efe6cf','zetmeelkorrel']])});
 return w}

/* ---------- proceswereld: fotosynthese, in hoofdstukken per niveau (FS 0: kort; FS 1 havo 5: hoofdlijnen; FS 2 vwo 5-6: volledig) ---------- */
function buildFoto(){const CM=MOB>1?MOB*1.75:1;const TP='fotosynthese';
 const w=newWorld({minD:2.2,maxD:42*CM,defD:17*CM,home:[.2,1.3],has:[TP],noIso:[TP]});const g=w.group;
 const SC={ov:new THREE.Group(),z:new THREE.Group(),mem:new THREE.Group(),cal:new THREE.Group()};Object.values(SC).forEach(x=>{x.visible=false;g.add(x)});
 const L=1.3;/* duur van één stap */
 const cO='#e5484d',cH='#eef2f6',cC='#8d99a6',cG='#f5b942',cL='#fde047',cHp='#a5b4fc',cE='#22d3ee',cNp='#93c5fd',cNh='#2563eb',cAD='#60a5fa',cP='#f39a3a';
 /* ---- bouwstenen voor moleculen ---- */
 const b=batch(w,TP,240,140);
 const octM=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,0),std('#ffffff',{roughness:.4,bump:0}),48);octM.frustumCulled=false;octM.instanceMatrix.setUsage(THREE.DynamicDrawUsage);for(let i=0;i<48;i++){octM.setMatrixAt(i,Z0M);octM.setColorAt(i,WHT)}g.add(pickable(w,octM,TP));
 let si=0,ci=0,oi=0;const M4=new THREE.Matrix4(),Sv=V(1,1,1),CL=new THREE.Color();
 const S1=(p,r,c)=>b.s(si++,p,r,c),C1=(a,q,r,c)=>b.c(ci++,a,q,r,c);
 const O1=(p,r,c)=>{Sv.set(r,r*1.25,r);M4.compose(p,QI,Sv);octM.setMatrixAt(oi,M4);octM.setColorAt(oi++,CL.set(c||cP).convertSRGBToLinear())};
 const fin=()=>{for(let i=si;i<b.S.count;i++)b.hs(i);for(let i=ci;i<b.C.count;i++)b.hc(i);b.up();for(let i=oi;i<48;i++)octM.setMatrixAt(i,Z0M);octM.instanceMatrix.needsUpdate=true;if(octM.instanceColor)octM.instanceColor.needsUpdate=true};
 const co2=(p,s)=>{s=s==null?1:s;if(s<.02)return;const a=V(.27*s,0,0);S1(p,.15*s,cC);S1(p.clone().add(a),.13*s,cO);S1(p.clone().sub(a),.13*s,cO)};
 const h2o=(p,s,T,i)=>{s=s==null?1:s;if(s<.02)return;const r=(T||0)*1.3+(i||0);S1(p,.14*s,cO);S1(p.clone().add(V(.17*Math.cos(r)*s,.12*s,.17*Math.sin(r)*s)),.085*s,cH);S1(p.clone().add(V(-.17*Math.cos(r)*s,.12*s,-.17*Math.sin(r)*s)),.085*s,cH)};
 const o2=(p,s)=>{s=s==null?1:s;if(s<.02)return;S1(p.clone().add(V(.11*s,0,0)),.13*s,cO);S1(p.clone().add(V(-.11*s,0,0)),.13*s,cO)};
 const glc=(p,s,T)=>{if(s<.02)return;const q=[];for(let k=0;k<6;k++){const a=k*Math.PI/3+(T||0)*.4;q.push(p.clone().add(V(.3*s*Math.cos(a),.3*s*Math.sin(a)*.55,.3*s*Math.sin(a)*.8)))}q.forEach((x,k)=>{S1(x,.1*s,cG);C1(x,q[(k+1)%6],.035*s,cG)})};
 const adp=(p,n,s)=>{s=s==null?1:s;if(s<.02)return;S1(p,.13*s,cAD);for(let k=0;k<n;k++)S1(p.clone().add(V((.19+k*.15)*s,.02*s,0)),.075*s,cP)};
 const nad=(p,hasH,s)=>{s=s==null?1:s;if(s<.02)return;S1(p,.13*s,hasH?cNh:cNp);S1(p.clone().add(V(-.17*s,-.04*s,0)),.08*s,hasH?cNh:cNp);if(hasH)S1(p.clone().add(V(.15*s,.1*s,0)),.06*s,cH)};
 let SZ=1;const hp=(p,s)=>{if((s==null?1:s)>.02)S1(p,.085*SZ*(s==null?1:s),cHp)};
 const el=(p,s)=>{if((s==null?1:s)>.02)S1(p,.075*SZ*(s==null?1:s),cE)};
 const jit=(i,T,a)=>V(a*wob(i,T,1.2),a*wob(i+7,T,1.2),a*.6*wob(i+13,T,1.2));
 const path=(pts,u)=>{const n=pts.length-1;u=c01(u)*n;const k=Math.min(n-1,Math.floor(u));return pts[k].clone().lerp(pts[k+1],sm(u-k))};
 const LG=a=>a.filter(Boolean).map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 const vw=()=>FS()===2,t1=()=>tierOf(TP)===1;
 /* lichtstralen: korte gele streepjes die naar de doelen bewegen */
 const rays=(T,tg,n,off)=>{off=off||V(2.2,4.6,1.4);for(let i=0;i<n;i++){const t=tg[i%tg.length],f=((T*.75+i*.137)%1+1)%1,src=t.clone().add(off),d=t.clone().sub(src),p=src.clone().addScaledVector(d,f),q=p.clone().addScaledVector(d.clone().normalize(),.5);if(f<.94){C1(p,q,.03,cL);S1(q,.055,cL)}}};

 /* ===================== scène 1: bladgroenkorrel (overzicht) ===================== */
 const CHL=chloroModel(w,SC.ov,TP);const {GR,SP,st,G1}=CHL;
 const LT=GR.filter(s=>s.z===0).map(s=>V(s.x,s.top,-.15)).concat(GR.filter(s=>s.z!==0).map(s=>V(s.x,s.top,s.z)));
 const Cv=V(-2.45,-.95,-.35),CvR=.42;const ring=new THREE.Mesh(new THREE.TorusGeometry(CvR,.03,8,48),std('#fcd34d',{bump:0,transparent:true,opacity:.8}));ring.position.copy(Cv);ring.rotation.x=1.15;SC.ov.add(pickable(w,ring,TP));
 let starch=1;
 /* kort (onderbouw, vmbo, havo/vwo t/m 4): stofstromen */
 const Mi=i=>V(-1.55+i*.62,.98+(i%2)*.14,-.35),RC=V(0,1.02,-.4);
 const cS=i=>V(-4.3+(i%3)*.7,3.0+(i/3|0)*.75,.5),wS=i=>V(-4.4+(i%3)*.7,-2.5-(i/3|0)*.6,.5),oE=i=>V(4.1+(i%2)*.65,-1.95-(i/2|0)*.55,.5);
 const KO=[[0,1],[1,2.2],[2.2,3.4],[3.4,4.6]],kT=t=>{t=Math.max(0,t||0);const k=Math.min(3,Math.floor(t/L)),u=c01((t-k*L)/L);return KO[k][0]+u*(KO[k][1]-KO[k][0])};
 function runKort(t){const T=kT(t);ring.visible=false;rays(T,LT,14);
  for(let i=0;i<6;i++){const k1=seg(T,1+i*.07,1.75+i*.07),k2=seg(T,2.2+i*.04,2.75+i*.04),sh=1-seg(T,2.6,2.95);
   const pc=cS(i).add(jit(i,T,.25)).lerp(Mi(i).add(V(0,.1,0)).add(jit(i,T,.05)),k1).lerp(RC,k2),pw=wS(i).add(jit(i+20,T,.25)).lerp(Mi(i).add(V(.3,-.18,0)).add(jit(i+20,T,.05)),k1).lerp(RC,k2);
   co2(pc,sh);h2o(pw,sh,T,i);
   const go=seg(T,2.8,3.15),out=seg(T,3.45+i*.05,4.25+i*.05);if(go>.01)o2(RC.clone().add(V(Math.cos(i*1.047)*1.1*go,Math.sin(i*1.047)*.3*go+.12,.15)).lerp(oE(i).add(jit(i+40,T,.25)),out),go)}
  const gs=seg(T,2.75,3.2),gm=seg(T,3.5,4.25);if(gs>.01){const via=V(1.25,.2,-.5);glc(gm<.5?RC.clone().lerp(via,gm*2):via.clone().lerp(SP.clone().add(V(0,.05,.35)),(gm-.5)*2),gs*(1-.75*seg(T,4.1,4.35)),T)}
  starch=1+.28*seg(T,4.15,4.5)}
 function dynKort(t){const T=kT(t),o=[],f=FS(),s=t1();o.push(lab(V(2.6,4.4,1.2),'licht'));
  if(T>=.9&&T<2.4){o.push(lab(cS(0).add(V(0,.35,0)).lerp(Mi(0),seg(T,1,1.75)),s?'koolstofdioxide':'koolstofdioxide (CO₂)'));o.push(lab(wS(0).add(V(0,.35,0)).lerp(Mi(0).add(V(.3,-.2,0)),seg(T,1,1.75)),s?'water':'water (H₂O)'))}
  if(T>=2.9&&T<3.6)o.push(lab(RC.clone().add(V(0,.4,0)),'glucose'));
  if(T>=3.05)o.push(lab(T<3.45?RC.clone().add(V(1.25,.5,0)):oE(1).add(V(0,.4,0)),s?'zuurstof':'zuurstof (O₂)'));
  if(T>=3.9)o.push(lab(V(SP.x,SP.y+.35,SP.z),T<4.3?'glucose → zetmeel':'zetmeelkorrel'));
  if(T>=2.3)o.push(lab(V(0,-3.7,0),tierOf(TP)===3?'6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂':'koolstofdioxide + water → glucose + zuurstof'));return o}
 /* overzicht (havo 5, vwo 5-6): lichtreactie in de thylakoïden, donkerreactie in het stroma */
 const gT=V(G1.x,G1.top+.22,-.2),gIn=V(G1.x-.25,G1.y0,.05);
 function runOv(t){const p=t/L;ring.visible=true;rays(t,LT,14);
  const u0=c01(p),u1=c01(p-1),u2=c01(p-2);
  for(let i=0;i<2;i++){const w0=V(-4.2+i*.6,-2.6-i*.3,.5).add(jit(i,t,.15));if(u0<.5)h2o(w0.lerp(gIn,seg(u0,.08,.45)),1-seg(u0,.42,.5),t,i)}
  if(u0>.45){const oa=seg(u0,.5,1);o2(gIn.clone().lerp(V(4.4,-2.3,.5),oa),seg(u0,.45,.55)*(1-seg(u0,.92,1)))}
  const mk=seg(u0,.6,.9),toR=seg(u1,0,.6),back=seg(u2,.2,.8);
  const atpA=gT.clone().add(V(-.25,0,0)),nadA=gT.clone().add(V(.3,0,0)),onR=Cv.clone().add(V(.45,.3,.2)),onR2=Cv.clone().add(V(.55,.05,.2));
  if(mk>.01){let pa=atpA.clone().lerp(onR,toR),pn=nadA.clone().lerp(onR2,toR);if(back>0){pa=onR.clone().lerp(atpA,back);pn=onR2.clone().lerp(nadA,back)}const used=u2>0;adp(pa,used?2:3,mk);nad(pn,!used,mk);if(used)O1(pa.clone().add(V(.5,.2,0)),.07)}
  const cIn=seg(u1,.2,.7);if(u1>0&&u2<.05)co2(V(-5.6,-.6,.5).add(jit(9,t,.15)).lerp(Cv.clone().add(V(-.4,.1,.2)),cIn),1-seg(u1,.85,1));
  const rs=seg(u1,.5,1);for(let k=0;k<6;k++){const a=k*1.047+(rs+u2)*Math.PI*3;const q=V(CvR*Math.cos(a),CvR*Math.sin(a),0).applyEuler(ring.rotation).add(Cv);S1(q,.055,'#fde68a')}
  const gs=seg(u2,0,.3),gm=seg(u2,.3,.85);if(gs>.01)glc(path([Cv.clone(),V(-1.2,-1.2,-.3),SP.clone().add(V(0,.05,.35))],gm),gs*(1-.75*seg(u2,.8,.95)),t);
  starch=1+.28*seg(u2,.8,1)}
 function dynOv(t){const p=t/L,o=[],v=vw(),N=v?'NADPH,H⁺':'NADPH';const L1=(q,x)=>o.push(lab(q,x));
  if(p<1){L1(gT.clone().add(V(0,.35,0)),'lichtreactie (thylakoïden)');if(p<.45)L1(V(-4.2,-2.2,.5),'H₂O');else L1(V(4.2,-1.9,.5),'O₂');if(p>.7){L1(gT.clone().add(V(-.6,.75,0)),'ATP');L1(gT.clone().add(V(.7,.75,0)),N)}}
  else if(p<2){L1(Cv.clone().add(V(0,.5,0)),'donkerreactie: Calvincyclus (stroma)');if(p<1.6)L1(V(-5.2,-.2,.5),'CO₂');else L1(Cv.clone().add(V(1.2,.6,.2)),'ATP en '+N)}
  else{L1(SP.clone().add(V(0,.35,0)),p<2.85?'glucose':'zetmeelkorrel');L1(gT.clone().add(V(.2,.6,0)),'ADP + Pᵢ en NADP⁺ terug');L1(V(0,-3.7,0),'6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂')}return o}

 /* ===================== scène 2: energieverloop (Z-schema), vwo ===================== */
 const ZP={Z:V(-5.8,.2,0),P680:V(-4.35,.7,0),Q:V(-4.35,4.0,0),Pq:V(-2.9,3.3,0),cyt:V(-1.45,2.6,0),Pc:V(0,1.9,0),P700:V(1.45,1.2,0),X:V(1.45,4.8,0),Fd:V(2.9,4.1,0),NR:V(4.35,3.4,0)};
 const zmat=c=>std(c,{roughness:.45,bump:0});const zW=zmat('#e5e7eb');
 const zAdd=(m,p)=>{m.position.copy(p);SC.z.add(pickable(w,m,TP));return m};
 ['Z','Q','X','NR'].forEach(k=>zAdd(new THREE.Mesh(new THREE.BoxGeometry(k==='NR'?.85:.5,.42,.3),zW),ZP[k]));
 ['Pq','Pc','Fd'].forEach(k=>zAdd(new THREE.Mesh(new THREE.SphereGeometry(.24,20,14),zW),ZP[k]));
 zAdd(new THREE.Mesh(new THREE.BoxGeometry(.75,.42,.3),zmat('#fdba74')),ZP.cyt);
 const pC=[zAdd(new THREE.Mesh(new THREE.SphereGeometry(1,24,16),zmat('#16a34a')),ZP.P680),zAdd(new THREE.Mesh(new THREE.SphereGeometry(1,24,16),zmat('#16a34a')),ZP.P700)];pC.forEach(m=>m.scale.set(.42,.27,.27));
 const pan=(c,h)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(1.3,h,.1),new THREE.MeshStandardMaterial({color:lin('#22c55e'),transparent:true,opacity:.16,depthWrite:false}));m.position.copy(c);SC.z.add(m)};pan(V(-4.35,2.35,-.3),4.6);pan(V(1.45,3.0,-.3),4.5);
 const arrMat=()=>new THREE.MeshStandardMaterial({color:lin('#dc2626'),transparent:true,opacity:.25,roughness:.5});
 const arrow=(a,c,r,mat,grp)=>{const d=c.clone().sub(a),Ln=d.length(),dn=d.clone().normalize();const sh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,Ln-.3,10),mat);sh.position.copy(a).addScaledVector(dn,(Ln-.3)/2);sh.quaternion.setFromUnitVectors(V(0,1,0),dn);const hd=new THREE.Mesh(new THREE.ConeGeometry(r*2.6,.3,14),mat);hd.position.copy(c).addScaledVector(dn,-.15);hd.quaternion.copy(sh.quaternion);grp.add(sh,hd);return mat};
 const edge=(a,c,da,dc)=>arrow(ZP[a].clone().add(da||V(0,0,0)),ZP[c].clone().add(dc||V(0,0,0)),.06,arrMat(),SC.z);
 const ZA={zP:edge('Z','P680',V(.3,.1,0),V(-.45,0,0)),PQ:edge('P680','Q',V(0,.3,0),V(0,-.25,0)),QPq:edge('Q','Pq',V(.3,-.1,0),V(-.25,.05,0)),Pqc:edge('Pq','cyt',V(.2,-.1,0),V(-.4,.05,0)),cPc:edge('cyt','Pc',V(.4,-.1,0),V(-.25,.05,0)),PcP:edge('Pc','P700',V(.25,-.05,0),V(-.4,.05,0)),PX:edge('P700','X',V(0,.3,0),V(0,-.25,0)),XF:edge('X','Fd',V(.3,-.1,0),V(-.25,.05,0)),FN:edge('Fd','NR',V(.25,-.1,0),V(-.45,.05,0))};
 const axM=std('#94a3b8',{bump:0});arrow(V(-7,-.7,0),V(-7,5.7,0),.035,axM,SC.z);
 const zig=(a,c)=>{const pts=[],n=9;for(let i=0;i<=n;i++){const p=a.clone().lerp(c,i/n);const d=c.clone().sub(a).normalize(),pr=V(-d.y,d.x,0);pts.push(p.addScaledVector(pr,(i%2?.12:-.12)*(i>0&&i<n?1:0)))}const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.035,6,false),new THREE.MeshBasicMaterial({color:lin(cL),transparent:true,opacity:.3}));SC.z.add(m);return m.material};
 const ZL=[zig(V(-6.0,3.4,.2),V(-4.75,.95,.2)),zig(V(-.3,3.6,.2),V(1.05,1.45,.2))];
 const eZ=(pts,u,i)=>el(path(pts,u).add(V(0,i?.13:-.13,.15)),1);
 function runZ(t){const p=t/L;ring.visible=false;const u=k=>c01(p-k);
  const on=(m,x)=>{m.opacity=.25+.75*x};on(ZA.PQ,seg(u(0),.3,.9));on(ZA.zP,seg(u(1),.5,.9));on(ZA.QPq,seg(u(2),0,.5));on(ZA.Pqc,seg(u(2),.5,1));on(ZA.cPc,seg(u(3),.3,.6));on(ZA.PcP,seg(u(3),.6,1));on(ZA.PX,seg(u(4),.3,.9));on(ZA.XF,seg(u(5),0,.5));on(ZA.FN,seg(u(5),.5,.85));
  ZL[0].opacity=.3+.7*(p<1?1:.2);ZL[1].opacity=.3+.7*(p>=4&&p<5?1:.2);
  pC[0].scale.set(.42,.27,.27).multiplyScalar(1+.25*Math.sin(t*9)*(p<1?seg(u(0),0,.3)*(1-seg(u(0),.8,1)):0));
  pC[1].scale.set(.42,.27,.27).multiplyScalar(1+.25*Math.sin(t*9)*(p>=4&&p<5?seg(u(4),0,.3)*(1-seg(u(4),.8,1)):0));
  /* elektronenpaar A: van P680 tot NADP-reductase */
  const A0=[ZP.P680,ZP.Q],A2=[ZP.Q,ZP.Pq,ZP.cyt],A3=[ZP.cyt,ZP.Pc,ZP.P700],A4=[ZP.P700,ZP.X],A5=[ZP.X,ZP.Fd,ZP.NR];
  let pa=null;if(p<1)pa=[A0,seg(u(0),.3,.9)];else if(p<2)pa=[A0,1];else if(p<3)pa=[A2,u(2)];else if(p<4)pa=[A3,seg(u(3),.35,1)];else if(p<5)pa=[A4,seg(u(4),.3,.9)];else if(u(5)<.75)pa=[A5,seg(u(5),0,.75)];
  if(pa)for(let i=0;i<2;i++)eZ(pa[0],pa[1],i);
  /* elektronenpaar B: uit water naar P680 */
  if(p>=1){const ub=seg(u(1),.5,.9);for(let i=0;i<2;i++)eZ([ZP.Z,ZP.P680],ub,i)}
  /* water splitsen bij Z */
  if(p>=1){const wa=seg(u(1),0,.4);if(wa<1)h2o(V(-5.8,-1.3,.2).lerp(ZP.Z.clone().add(V(0,-.35,.2)),wa),1-seg(u(1),.4,.5),t,0);
   if(u(1)>.45){const s=seg(u(1),.45,.6);S1(ZP.Z.clone().add(V(-.3,-.3,.2)).lerp(V(-6.6,-.6,.2),seg(u(1),.5,.9)),.13*s,cO);for(let i=0;i<2;i++)hp(ZP.Z.clone().add(V(.2,-.3,.2)).lerp(V(-5.0+i*.3,-.7-i*.15,.2),seg(u(1),.5,.9)),s)}}
  /* ATP bij cytochroom-bf */
  const am=seg(u(3),0,.35);adp(ZP.cyt.clone().add(V(-.25,-1.0,.25)),p>=3&&am>.99?3:2,1);if(!(p>=3&&am>.99))O1(ZP.cyt.clone().add(V(.65,-.7,.25)).lerp(ZP.cyt.clone().add(V(.24,-.98,.25)),p>=3?am:0),.075);
  /* NADP⁺ + 2 H⁺ → NADPH,H⁺ */
  const nm=seg(u(5),.65,.9);const np=ZP.NR.clone().add(V(0,-1.0,.25)).lerp(ZP.NR.clone().add(V(.15,1.0,.25)),p>=5?nm:0);nad(np,p>=5&&nm>.5);if(!(p>=5&&nm>.5))for(let i=0;i<2;i++)hp(ZP.NR.clone().add(V(.55+i*.25,-1.15,.25)).lerp(np,p>=5?seg(u(5),.5,.7):0))}
 function dynZ(t){const p=t/L,o=[];const L1=(q,x)=>o.push(lab(q,x));
  [['Z','Z'],['P680','P680'],['Q','Q (feofytine)'],['Pq','plastochinon (Pq)'],['cyt','cytochroom-bf'],['Pc','plastocyanine (Pc)'],['P700','P700'],['X','X (ijzer-zwavel-eiwit)'],['Fd','ferredoxine (Fd)'],['NR','NADP-reductase']].forEach(([k,x])=>L1(ZP[k].clone().add(V(0,.25,0)),x));
  L1(V(-4.0,-.25,-.3),'fotosysteem II');L1(V(1.6,.25,-.3),'fotosysteem I');L1(V(-7,5.75,0),'energie van elektronen');
  if(p<1)L1(V(-5.6,3.3,.2),'licht');else if(p<2){L1(V(-5.8,-1.0,.2),p<1.45?'H₂O':'½ O₂ + 2 H⁺ + 2 e⁻')}else if(p<4&&p>=3)L1(ZP.cyt.clone().add(V(0,-.75,.25)),'ADP + Pᵢ → ATP');else if(p>=4&&p<5)L1(V(-.2,3.5,.2),'licht');else if(p>=5)L1(ZP.NR.clone().add(V(.15,1.3,.25)),'NADP⁺ + 2 H⁺ → NADPH,H⁺');
  return o}

 /* ===================== scène 3: thylakoïdmembraan (fosfolipidendubbellaag) ===================== */
 const HY=.95,X0=-6.3,X1=6.3,Zr=2.1;const holes=[[-5.0,1.35],[-2.2,.85],[.85,1.35],[4.9,.8]];
 (()=>{const sp=low?.6:.5,Lp=[];for(let x=X0;x<=X1+1e-6;x+=sp)for(let z=-Zr;z<=Zr+1e-6;z+=sp){const jx=x+(rnd()-.5)*sp*.3,jz=z+(rnd()-.5)*sp*.3;if(holes.some(([hx,r])=>Math.hypot(jx-hx,jz)<r))continue;[1,-1].forEach(s=>Lp.push({x:jx,z:jz,s,ry:rnd()*6.28,tx:(rnd()-.5)*.2,tz:(rnd()-.5)*.2}))}
  const hm=regMat(w,TP,std('#43c6db',{roughness:.33})),tm=regMat(w,TP,std('#f0cf6a',{roughness:.62,bump:0}));
  const H=new THREE.InstancedMesh(new THREE.SphereGeometry(.22,12,8),hm,Lp.length),TL=new THREE.InstancedMesh(new THREE.CylinderGeometry(.055,.04,.8,6),tm,Lp.length*2);
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),one=V(1,1,1),tv=V(0,0,0);
  Lp.forEach((l,k)=>{M.makeTranslation(l.x,l.s*HY,l.z);H.setMatrixAt(k,M);E.set(l.tx,0,l.tz);Q.setFromEuler(E);for(let j=0;j<2;j++){const o=j?.075:-.075;tv.set(l.x+o*Math.cos(l.ry),l.s*(HY-.5),l.z+o*Math.sin(l.ry));M.compose(tv,Q,one);TL.setMatrixAt(2*k+j,M)}});
  SC.mem.add(pickable(w,H,TP),pickable(w,TL,TP))})();
 const GREY=[];const mm=(c,grey)=>{const m=std(c,{roughness:.42,bump:0,transparent:true,opacity:1});if(grey)GREY.push({m,c:lin(c)});return m};
 const blob=(m,p,s)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,26,18),m);o.position.copy(p);o.scale.set(...s);SC.mem.add(pickable(w,o,TP));return o};
 const cOr='#e8703a';
 const MP={A2:V(-5.65,.05,0),P680:V(-4.95,0,0),Q:V(-4.35,0,0),Z:V(-4.95,-1.38,0),cyt:V(-2.2,0,0),A1:V(.15,.05,0),P700:V(.85,0,0),X:V(1.45,.15,0),Fd:V(2.25,1.48,0),NR:V(3.2,1.38,0),AS:V(4.9,0,0)};
 blob(mm('#4ade80',1),MP.A2,[.6,1.2,.85]);blob(mm('#16a34a',1),MP.P680,[.42,1.05,.7]);blob(mm(cOr,1),MP.Q,[.3,.9,.5]);
 const zb=new THREE.Mesh(new THREE.BoxGeometry(.45,.32,.45),mm('#e2e8f0',1));zb.position.copy(MP.Z);SC.mem.add(pickable(w,zb,TP));
 blob(mm(cOr),MP.cyt,[.55,1.4,.75]);blob(mm('#4ade80'),MP.A1,[.6,1.2,.85]);blob(mm('#16a34a'),MP.P700,[.42,1.05,.7]);blob(mm(cOr),MP.X,[.3,.8,.5]);
 blob(mm('#fb923c'),MP.Fd,[.24,.24,.24]);blob(mm(cOr,1),MP.NR,[.55,.42,.55]);
 const asM=mm(cOr);const fo=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,2.1,22),asM);fo.position.copy(MP.AS);SC.mem.add(pickable(w,fo,TP));
 const stk=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,1.0,10),asM);stk.position.set(4.9,1.55,0);SC.mem.add(pickable(w,stk,TP));
 const hdM=new THREE.Group();hdM.position.set(4.9,2.35,0);for(let k=0;k<6;k++){const m=new THREE.Mesh(new THREE.SphereGeometry(.3,14,10),mm(k%2?'#f59e0b':cOr));m.position.set(.33*Math.cos(k*1.047),0,.33*Math.sin(k*1.047));hdM.add(pickable(w,m,TP))}SC.mem.add(hdM);
 const Pq=blob(mm('#f8fafc'),V(-4.0,.3,.6),[.2,.2,.2]),Pc=blob(mm('#e0f2fe'),V(-2.2,-1.5,.5),[.2,.2,.2]);
 const lumH=i=>V(-4.4+i*1.05,-1.85-(i%2)*.3,.9-(i%3)*.5),PqA=V(-4.0,.3,.6),PqB=V(-2.6,.3,.6),PcA=V(-2.2,-1.5,.5),PcB=V(.6,-1.5,.5);
 const setGrey=k=>GREY.forEach(o=>{o.m.color.copy(o.c).lerp(lin('#6b7280'),k);o.m.opacity=1-.55*k;o.m.depthWrite=k<.5});
 /* fasen: 0 ligging, 1 PSII + water, 2 Pq/cyt-bf/Pc, 3 PSI + NADPH, 4 ATP-synthetase; cyclisch: 10, 11, 12 */
 let lastNP=V(3.9,2.6,.5);
 function memState(ph,t){SZ=1.35;const cyc=ph>=10;setGrey(cyc?1:0);const u=k=>c01(ph-k);const P=ph;
  /* licht */
  if(!cyc&&P>=1&&P<2)rays(t,[MP.A2.clone().add(V(0,1.1,0))],6,V(-1.5,3.6,1.4));
  if((!cyc&&P>=3&&P<4)||(cyc&&P<11))rays(t,[MP.A1.clone().add(V(0,1.1,0))],6,V(-1.5,3.6,1.4));
  /* plastochinon en plastocyanine */
  let pq=PqA.clone(),pc=PcA.clone();
  if(!cyc){if(P>=2&&P<3){const v=u(2);pq=v<.4?PqA.clone().lerp(PqB,seg(v,.05,.4)):v<.7?PqB.clone():PqB.clone().lerp(PqA,seg(v,.7,1));pc=v<.55?PcA.clone():PcA.clone().lerp(PcB,seg(v,.55,.85))}else if(P>=3&&P<4)pc=PcB.clone().lerp(PcA,seg(u(3),0,.5))}
  else if(P>=11&&P<12){const v=u(11);pc=v<.45?PcA.clone():v<.85?PcA.clone().lerp(PcB,seg(v,.45,.85)):PcB.clone().lerp(PcA,seg(v,.85,1))}
  Pq.position.copy(pq);Pc.position.copy(pc);
  /* elektronen (2) */
  let ep=null;
  if(!cyc){if(P>=1&&P<2){const v=u(1);if(v>=.4)ep=path([MP.Z.clone().add(V(0,.2,.3)),MP.P680.clone().add(V(0,.1,.75)),MP.Q.clone().add(V(0,.25,.55))],seg(v,.45,.95))}
   else if(P>=2&&P<3){const v=u(2);ep=v<.4?pq.clone().add(V(0,.25,0)):v<.55?path([PqB.clone().add(V(0,.25,0)),MP.cyt.clone().add(V(0,-.2,.8)),PcA.clone().add(V(0,.25,0))],seg(v,.4,.55)):v<.85?pc.clone().add(V(0,.25,0)):path([PcB.clone().add(V(0,.25,0)),MP.P700.clone().add(V(0,-.2,.75))],seg(v,.85,1))}
   else if(P>=3&&P<4){const v=u(3);if(v<.7)ep=path([MP.P700.clone().add(V(0,0,.75)),MP.X.clone().add(V(0,.2,.55)),MP.Fd.clone().add(V(0,0,.3)),MP.NR.clone().add(V(-.2,0,.6))],seg(v,.05,.7))}
   else if(P<1)ep=null}
  else{if(P<11)ep=path([MP.P700.clone().add(V(0,0,.75)),MP.X.clone().add(V(0,.2,.55)),MP.Fd.clone().add(V(0,0,.3))],seg(u(10),.2,.9));
   else if(P<12){const v=u(11);ep=v<.45?path([MP.Fd.clone().add(V(0,0,.3)),V(.2,2.1,.6),V(-1.6,2.0,.6),MP.cyt.clone().add(V(0,1.0,.8)),MP.cyt.clone().add(V(0,-.9,.8)),PcA.clone().add(V(0,.25,0))],seg(v,0,.45)):v<.85?pc.clone().add(V(0,.25,0)):path([PcB.clone().add(V(0,.25,0)),MP.P700.clone().add(V(0,-.2,.75))],seg(v,.85,1))}
   else ep=MP.P700.clone().add(V(0,-.2,.75))}
  if(ep)for(let i=0;i<2;i++)el(ep.clone().add(V(i?.12:-.12,0,0)));
  /* water splitsen (niet-cyclisch) */
  if(!cyc&&P>=1&&P<2){const v=u(1);const W0=V(-6.1,-2.3,.6).add(jit(3,t,.1));if(v<.45)h2o(W0.lerp(MP.Z.clone().add(V(-.1,-.3,.4)),seg(v,.05,.38)),1-seg(v,.38,.45),t,1);if(v>.4)S1(MP.Z.clone().add(V(-.3,-.3,.4)).lerp(V(-6.4,-2.7,.6),seg(v,.45,.95)),.13*(1-seg(v,.85,1)),cO)}
  /* H⁺ in de thylakoïdruimte: 2 uit water, 2 door cytochroom-bf gepompt (cyclisch alleen die 2) */
  (cyc?[2,3]:[0,1,2,3]).forEach(i=>{const home=lumH(i).add(jit(i+20,t,.12)),wait=V(-2.75+i*.25,2.3+(i%2)*.25,.6).add(jit(i+30,t,.06)),thrPh=cyc?12:4,pumpPh=cyc?11:2;
   if(P>=thrPh){hp(path([home,V(4.9,-1.4,.7),V(4.9,0,.75),V(4.9,1.4,.4),V(5.6+i*.25,2.9+(i%2)*.3,.6)],seg(u(thrPh),.05+i*.06,.6+i*.06)));return}
   if(i<2){if(P<1)return;if(P<2){const v=u(1);hp(MP.Z.clone().add(V(.25,-.25,.4)).lerp(home,seg(v,.45,.9)),seg(v,.42,.5));return}hp(home);return}
   if(P<pumpPh){hp(wait);return}if(P<pumpPh+1){hp(path([wait,MP.cyt.clone().add(V(0,0,.85)),home],seg(u(pumpPh),.3,.7)));return}hp(home)});
  /* NADP⁺ → NADPH,H⁺ (niet-cyclisch) */
  if(!cyc){const v=P>=3&&P<4?u(3):P>=4?1:0;const n0=V(3.9,2.6,.5).add(jit(41,t,.06)),atR=MP.NR.clone().add(V(.1,.45,.45));const made=v>.65;
   const np=v<.3?n0:v<.6?n0.clone().lerp(atR,seg(v,.3,.6)):atR.clone().lerp(V(3.6,3.0,.6),seg(v,.7,1));lastNP=np;nad(np,made,1.3);
   if(!made)for(let i=0;i<2;i++)hp(V(2.6+i*.5,2.4+i*.2,.6).add(jit(50+i,t,.06)).lerp(atR.clone().add(V(-.2+i*.4,-.1,0)),seg(v,.3,.6)))}
  /* ATP-synthetase */
  const av=cyc?(P>=12?u(12):0):(P>=4?u(4):0);const madeA=av>.6;const ap=V(5.75,2.25,.6);adp(ap,madeA?3:2,1.3);if(!madeA)O1(V(6.3,2.65,.6).lerp(ap.clone().add(V(.64,.03,0)),seg(av,.35,.6)),.1);
  hdM.rotation.y=t*.4+(av>.2&&av<.9?t*5:0)}
 /* tijd binnen een hoofdstuk → fase */
 const mapPh=(t,segs)=>{const k=Math.min(segs.length-1,Math.floor(t/L)),v=c01((t-k*L)/L);return segs[k][0]+v*(segs[k][1]-segs[k][0])};
 const MN=[[0,1],[1,2],[2,3],[3,4],[4,5]],MC=[[10,11],[11,12],[12,13]],MH=[[1,2],[2,4],[4,5]];
 function dynMem(ph,havo,tx){const o=[],L1=(q,x)=>o.push(lab(q,x)),cyc=ph>=10,P=ph;const far=(P<1)||tx<-.5&&tx>-1.5;
  if(far||P<1){L1(V(-5.7,2.5,0),'stroma');L1(V(-5.4,-2.1,.9),'thylakoïdruimte')}else{L1(V(tx+2.4,2.4,.4),'stroma');L1(V(tx-2.7,-2.0,.9),'thylakoïdruimte')}
  if(havo){L1(V(-5.1,1.45,0),'fotosysteem II');L1(V(.6,1.45,0),'fotosysteem I');L1(V(-2.2,2.3,0),'elektronentransport');L1(V(4.9,2.85,0),'ATP-synthetase');
   if(P<2){L1(V(-6.0,-2.0,.6),P<1.4?'H₂O':'O₂');if(P>1.5)L1(lumH(0).add(V(0,.3,0)),'H⁺')}else if(P<4){L1(V(3.9,3.0,.5),P<3.65?'NADP⁺':'NADPH');if(P<3)L1(V(-2.6,3.2,.6),'H⁺ wordt gepompt')}else L1(V(5.75,2.65,.6),P<4.6?'ADP + P':'ATP');return o}
  if(P<1){L1(V(-5.0,1.45,0),'fotosysteem II');L1(V(-2.2,1.6,0),'cytochroom-bf');L1(V(3.2,1.85,0),'NADP-reductase');L1(V(4.9,2.85,0),'ATP-synthetase');L1(V(.85,-1.9,.6),'fotosysteem I');L1(V(5.8,-1.9,.6),'thylakoïdmembraan');return o}
  if(!cyc){if(P<2){L1(MP.A2.clone().add(V(0,1.3,0)),'antennecomplex');L1(MP.P680.clone().add(V(0,2.05,.3)),'P680');L1(V(-3.9,1.0,.3),'Q');L1(MP.Z.clone().add(V(0,-.2,.3)),'Z');L1(V(-6.0,-2.0,.6),P<1.42?'H₂O':'½ O₂');if(P>1.5)L1(lumH(1).add(V(0,.3,0)),'2 H⁺')}
   else if(P<3){L1(Pq.position.clone().add(V(0,.35,0)),'plastochinon');L1(MP.cyt.clone().add(V(0,1.6,0)),'cytochroom-bf');L1(Pc.position.clone().add(V(0,-.45,.2)),'plastocyanine');L1(V(-2.9,2.85,.6),'H⁺ naar binnen')}
   else if(P<4){L1(MP.P700.clone().add(V(0,1.15,.3)),'P700');L1(V(1.6,-1.0,.6),'X');L1(MP.Fd.clone().add(V(0,.37,0)),'Fd');L1(MP.NR.clone().add(V(.2,1.1,0)),'NADP-reductase');L1(lastNP.clone().add(V(.35,.35,0)),P<3.65?'NADP⁺ + 2 H⁺':'NADPH,H⁺')}
   else{L1(MP.AS.clone().add(V(0,2.85,0)),'ATP-synthetase');L1(V(5.9,2.75,.6),P<4.6?'ADP + Pᵢ':'ATP');L1(V(4.9,-1.7,.7),'H⁺ stroomt terug')}}
  else{L1(MP.A2.clone().add(V(-.2,2.2,0)),'fotosysteem II doet niet mee');
   if(P<11){L1(MP.P700.clone().add(V(0,1.15,.3)),'P700');L1(V(1.6,-1.0,.6),'X');L1(MP.Fd.clone().add(V(0,.37,0)),'Fd')}
   else if(P<12){L1(MP.cyt.clone().add(V(0,1.6,0)),'cytochroom-bf');L1(Pc.position.clone().add(V(0,-.45,.2)),'plastocyanine');L1(V(-2.9,2.85,.6),'H⁺ naar binnen');L1(V(.3,2.75,.6),'e⁻ terug naar cyt-bf')}
   else{L1(MP.AS.clone().add(V(0,2.85,0)),'ATP-synthetase');L1(V(5.9,2.75,.6),P<12.6?'ADP + Pᵢ':'ATP');L1(V(3.2,2.0,.4),'geen NADPH,H⁺')}}
  return o}

 /* ===================== scène 4: Calvincyclus ===================== */
 const ST={rubp:{p:V(-3.3,3.0,0),n:5,l:1,r:1,c:6,v:'ribulose-1,5-difosfaat',h:'C₅-stof'},g3p:{p:V(3.3,3.0,0),n:3,l:0,r:1,c:12,v:'glycerinezuur-3-fosfaat',h:'C₃-stof'},bpg:{p:V(3.3,1.2,0),n:3,l:1,r:1,c:12,v:'glycerinezuur-1,3-difosfaat',h:'C₃-stof met 2 P'},
  gap:{p:V(3.3,-.6,0),n:3,l:0,r:1,c:12,v:'glyceraldehyde-3-fosfaat',h:'C₃-suiker'},gap10:{p:V(-3.3,-.6,0),n:3,l:0,r:1,c:10,v:'glyceraldehyde-3-fosfaat',h:'C₃-suiker'},r5p:{p:V(-3.3,1.2,0),n:5,l:0,r:1,c:6,v:'ribulose-5-fosfaat',h:'C₅-stof met 1 P'},
  gap2:{p:V(0,-2.2,0),n:3,l:0,r:1,c:2,v:'glyceraldehyde-3-fosfaat',h:'C₃-suiker'},fbp:{p:V(0,-3.4,0),n:6,l:1,r:1,c:1,v:'fructose-1,6-difosfaat',h:'C₆-suiker met 2 P'},glc:{p:V(0,-4.6,0),n:6,l:0,r:0,c:1,v:'glucose',h:'glucose'}};
 const mol=(p,d,s)=>{if(s<.02)return;const sp=.3*s,x0=-(d.n-1)/2*sp;let prev=null;for(let k=0;k<d.n;k++){const q=p.clone().add(V(x0+k*sp,0,0));S1(q,.12*s,cC);if(prev)C1(prev,q,.035*s,cC);prev=q}
  if(d.l){const q=p.clone().add(V(x0-.33*s,0,0));O1(q,.13*s);C1(q,p.clone().add(V(x0,0,0)),.03*s,cC)}if(d.r){const q=p.clone().add(V(-x0+.33*s,0,0));O1(q,.13*s);C1(q,p.clone().add(V(-x0,0,0)),.03*s,cC)}};
 const Q3=(a,c,m)=>new THREE.QuadraticBezierCurve3(a,m,c);
 const AR={a1:Q3(V(-2.0,3.2,0),V(2.2,3.2,0),V(0,4.4,0)),a2:Q3(V(3.3,2.7,0),V(3.3,1.5,0),V(3.65,2.1,0)),a3:Q3(V(3.3,.9,0),V(3.3,-.3,0),V(3.65,.3,0)),a4:Q3(V(2.2,-.8,0),V(-2.2,-.8,0),V(0,-1.5,0)),a5:Q3(V(-3.3,-.3,0),V(-3.3,.9,0),V(-3.65,.3,0)),a6:Q3(V(-3.3,1.5,0),V(-3.3,2.7,0),V(-3.65,2.1,0)),a7:Q3(V(2.9,-.95,0),V(.45,-2.0,0),V(2.4,-2.0,0)),a8:Q3(V(0,-2.45,0),V(0,-3.15,0),V(.12,-2.8,0)),a9:Q3(V(0,-3.65,0),V(0,-4.35,0),V(.12,-4.0,0))};
 const tubeM=new THREE.MeshStandardMaterial({color:lin('#7aa2e3'),transparent:true,opacity:.55,roughness:.5});
 Object.values(AR).forEach(cv=>{SC.cal.add(new THREE.Mesh(new THREE.TubeGeometry(cv,40,.08,8,false),tubeM));const e=cv.getPoint(1),d=e.clone().sub(cv.getPoint(.94)).normalize();const h=new THREE.Mesh(new THREE.ConeGeometry(.2,.32,14),tubeM);h.position.copy(e);h.quaternion.setFromUnitVectors(V(0,1,0),d);SC.cal.add(h)});
 const rub=new THREE.Mesh(new THREE.SphereGeometry(1,22,16),std('#a78bfa',{bump:0,roughness:.4}));rub.position.set(1.4,4.1,0);rub.scale.set(.38,.26,.3);SC.cal.add(pickable(w,rub,TP));
 /* fasen: 0 fixatie, 1 ATP, 2 NADPH, 3 → ribulose-5-fosfaat, 4 ATP → ribulose-1,5-difosfaat, 5 → fructose-1,6-difosfaat, 6 → glucose */
 const shown={rubp:-1,g3p:0,bpg:1,gap:2,gap10:3,gap2:3,r5p:3.75,fbp:5,glc:6};
 const fly=(a,c,u)=>a.clone().lerp(c,sm(c01(u)));
 function calState(ph,t){const u=k=>c01(ph-k);
  for(const k in ST){const d=ST[k],s0=shown[k];let s=1;if(s0>=0){const ph0=Math.floor(s0),f=s0-ph0;s=ph<ph0?0:ph>=ph0+1?1:seg(ph-ph0,f+.7*(1-f)-.001,1)}if(k==='rubp'&&ph>=4&&ph<5)s=1+.25*Math.sin(t*9)*seg(u(4),.5,.7)*(1-seg(u(4),.9,1));mol(d.p,d,s)}
  const ghost=(cv,v,d)=>{if(v>.15&&v<.75)mol(cv.getPoint(seg(v,.15,.75)),d,.55)};
  if(ph<1){const v=u(0);ghost(AR.a1,v,ST.g3p);for(let i=0;i<2;i++){co2(fly(V(-.4+i*.8,5.4,.3),V(-.2+i*.4,4.0,.2),seg(v,0,.4)),1-seg(v,.4,.5))}h2o(fly(V(-1.6,5.2,.3),V(-.6,3.95,.2),seg(v,0,.4)),1-seg(v,.4,.5),t,0);rub.scale.set(.38,.26,.3).multiplyScalar(1+.15*Math.sin(t*8)*seg(v,.2,.4)*(1-seg(v,.7,.8)))}
  else rub.scale.set(.38,.26,.3);
  if(ph>=1&&ph<2){const v=u(1);ghost(AR.a2,v,ST.bpg);if(v<.45)adp(fly(V(5.6,2.35,.3),V(3.8,2.1,.2),seg(v,0,.4)),3);else adp(fly(V(3.8,2.1,.2),V(5.6,1.75,.3),seg(v,.45,.9)),2,1-seg(v,.9,1))}
  if(ph>=2&&ph<3){const v=u(2);ghost(AR.a3,v,ST.gap);if(v<.45)nad(fly(V(5.6,.6,.3),V(3.85,.4,.2),seg(v,0,.4)),1);else{nad(fly(V(3.85,.4,.2),V(5.6,0,.3),seg(v,.45,.9)),0,1-seg(v,.9,1));O1(fly(V(3.5,.3,.2),V(2.0,.3,.3),seg(v,.45,.9)),.13*(1-seg(v,.9,1)))}}
  if(ph>=3&&ph<4){const v=u(3);ghost(AR.a4,seg(v,0,.55),ST.gap10);ghost(AR.a7,seg(v,0,.55),ST.gap2);if(v>.5){ghost(AR.a5,seg(v,.5,1),ST.r5p);for(let i=0;i<2;i++)O1(fly(V(-3.65,.25+i*.2,.2),V(-5.2,.15+i*.3,.3),seg(v,.55,.95)),.12*(1-seg(v,.92,1)))}}
  if(ph>=4&&ph<5){const v=u(4);ghost(AR.a6,v,ST.rubp);if(v<.45)adp(fly(V(-5.9,2.35,.3),V(-4.1,2.1,.2),seg(v,0,.4)),3);else adp(fly(V(-4.1,2.1,.2),V(-5.9,1.75,.3),seg(v,.45,.9)),2,1-seg(v,.9,1))}
  if(ph>=5&&ph<6)ghost(AR.a8,u(5),ST.fbp);
  if(ph>=6&&ph<7){const v=u(6);ghost(AR.a9,v,ST.glc);if(v>.4)for(let i=0;i<2;i++)O1(fly(V(.2,-4.0,.2),V(1.9,-3.85-i*.3,.3),seg(v,.45,.9)),.12*(1-seg(v,.9,1)))}}
 function dynCal(ph,havo){const o=[],L1=(q,x)=>o.push(lab(q,x)),u=k=>c01(ph-k);
  for(const k in ST){const d=ST[k],s0=shown[k];if(s0>=0&&ph<s0+.85)continue;L1(d.p.clone().add(V(0,.2,0)),`${d.c} × ${havo?d.h:d.v}`)}
  L1(V(0,.9,0),havo?'Calvincyclus (stroma)':'Calvincyclus (stroma)');
  if(ph<1){L1(V(.2,5.5,.3),'6 CO₂');L1(V(-1.8,5.35,.3),'6 H₂O');L1(rub.position.clone().add(V(.2,.3,0)),havo?'enzym rubisco':'rubisco')}
  else if(ph<2)L1(u(1)<.45?V(5.4,2.65,.3):V(5.4,2.05,.3),u(1)<.45?(havo?'ATP':'12 ATP'):(havo?'ADP':'12 ADP'));
  else if(ph<3){if(u(2)<.45)L1(V(5.4,.9,.3),havo?'NADPH':'12 NADPH,H⁺');else{L1(V(5.4,.3,.3),havo?'NADP⁺':'12 NADP⁺');L1(V(2.0,.6,.3),havo?'P':'12 Pᵢ')}}
  else if(ph<4){if(u(3)>.55)L1(V(-5.2,.65,.3),havo?'P':'4 Pᵢ')}
  else if(ph<5)L1(u(4)<.45?V(-5.6,2.65,.3):V(-5.6,2.05,.3),u(4)<.45?(havo?'ATP':'6 ATP'):(havo?'ADP':'6 ADP'));
  if(ph>=6.5)L1(V(2.6,-5.35,0),'6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂');return o}
 const CA=[[0,1],[1,2],[2,3],[3,4],[4,5]],CG=[[5,6],[6,7]],CHv=[[0,1],[1,3],[3,5],[5,7]];

 /* ===================== hoofdstukken ===================== */
 const cam=(x,y,z,d,vx,vy,vz)=>[V(x,y,z),d*CM,V(vx,vy,vz)];
 const C={
  kort:{sc:'ov',cam:cam(0,.35,-.3,16.5,.2,.28,1),run:runKort,dyn:dynKort,lg:()=>[[cL,'licht'],[cC,'koolstofatoom (C)'],[cO,'zuurstofatoom (O)'],[cH,'waterstofatoom (H)'],[cG,'glucose (ring)'],['#efe6cf','zetmeel']],
   x:[['Licht valt op de bladgroenkorrel. Het bladgroen in de groene stapeltjes vangt het licht op.','Licht valt op de bladgroenkorrel. Het bladgroen in de stapeltjes membraanzakjes vangt de lichtenergie op.'],
    ['Koolstofdioxide (uit de lucht) en water (uit de bodem) komen de bladgroenkorrel in.','Koolstofdioxide komt via de huidmondjes uit de lucht, water via de wortels en vaten uit de bodem. Beide gaan de bladgroenkorrel in.'],
    ['Van koolstofdioxide en water maakt de bladgroenkorrel glucose. Er komt zuurstof vrij.','Met de lichtenergie worden 6 koolstofdioxide en 6 water omgezet in 1 glucose en 6 zuurstof: koolstofdioxide + water → glucose + zuurstof.'],
    ['De zuurstof gaat naar buiten. Glucose is voedsel voor de plant. Wat over is, wordt opgeslagen als zetmeel.','Zuurstof verlaat de bladgroenkorrel en via de huidmondjes het blad. De plant gebruikt glucose als brandstof en bouwstof; wat over is, slaat hij tijdelijk op als zetmeel.']]},
  ov:{h:'Overzicht: lichtreactie en donkerreactie',sc:'ov',cam:cam(-.7,.2,-.3,17,.2,.28,1),run:runOv,dyn:dynOv,lg:()=>[[cL,'licht'],[cO,'O rood · H wit · C grijs'],[cAD,'ATP / ADP (oranje = fosfaat)'],[cNh,'NADPH (lichtblauw: NADP⁺)'],['#fcd34d','Calvincyclus'],[cG,'glucose']],
   x:()=>{const v=vw();return[['Lichtreactie: in de thylakoïden vangt bladgroen licht op. Water wordt gesplitst: er komt zuurstof vrij en er ontstaan ATP en NADPH.',v?'Lichtreactie (thylakoïdmembraan): chlorofyl absorbeert licht. Water wordt gesplitst en O₂ komt vrij. De energie wordt vastgelegd in ATP en NADPH,H⁺.':'Lichtreactie (in de thylakoïden): bladgroen absorbeert licht. Water wordt gesplitst, zuurstof komt vrij en de lichtenergie wordt vastgelegd in ATP en NADPH.'],
    ['ATP en NADPH gaan naar het stroma. Daar wordt CO₂ vastgelegd: de donkerreactie.',v?'ATP en NADPH,H⁺ gaan naar het stroma. Daar vindt de donkerreactie plaats: in de Calvincyclus wordt CO₂ vastgelegd.':'ATP en NADPH gaan naar het stroma. Daar vindt de donkerreactie (Calvincyclus) plaats: CO₂ wordt vastgelegd.'],
    ['Er ontstaat glucose. ADP en NADP⁺ gaan terug naar de thylakoïden.','Er ontstaat glucose, dat als zetmeel kan worden opgeslagen. ADP + Pᵢ en NADP⁺ gaan terug naar de lichtreactie. Netto: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.']]}},
  z:{h:'Niet-cyclische fotofosforylering: energieverloop',sc:'z',cam:cam(-1.4,2.55,0,21,0,.06,1),run:runZ,dyn:dynZ,lg:()=>[['#16a34a','reactiecentrum (P680, P700)'],['#dc2626','weg van de elektronen'],[cE,'elektron (e⁻)'],[cHp,'H⁺']],
   x:[['Licht valt op fotosysteem II. P680 raakt aangeslagen en geeft 2 elektronen af aan Q.','Het antennecomplex van fotosysteem II vangt licht op en geeft de energie door aan P680. P680 raakt aangeslagen en geeft 2 e⁻ af aan de primaire elektronenacceptor Q (feofytine): de elektronen komen op een hoog energieniveau.'],
    ['Water wordt gesplitst. De elektronen uit water vullen P680 weer aan.','Z, een elektronendonor met mangaan, splitst water: H₂O → ½ O₂ + 2 H⁺ + 2 e⁻. Deze 2 e⁻ vullen P680 weer aan. O₂ komt vrij als bijproduct.'],
    ['Van Q gaan de elektronen via plastochinon naar cytochroom-bf. Ze verliezen energie.','Q geeft de elektronen via plastochinon (Pq) door aan het cytochroom-bf-complex. Bij elke stap komen de elektronen op een lager energieniveau.'],
    ['Met die energie wordt ATP gemaakt. Via plastocyanine gaan de elektronen naar fotosysteem I.','De vrijkomende energie wordt gebruikt om ATP te vormen uit ADP + Pᵢ (via H⁺: zie de membraanreacties). Plastocyanine (Pc) brengt de elektronen naar P700 in fotosysteem I.'],
    ['Licht valt op fotosysteem I. De elektronen krijgen opnieuw energie.','Het antennecomplex van fotosysteem I vangt licht op. P700 raakt aangeslagen en geeft de elektronen af aan X, de primaire elektronenacceptor met een ijzer-zwavel-eiwit.'],
    ['Via ferredoxine gaan de elektronen naar NADP⁺. Zo ontstaat NADPH,H⁺.','Via ferredoxine (Fd) gaan de elektronen naar NADP-reductase: NADP⁺ + 2 H⁺ + 2 e⁻ → NADPH,H⁺. De elektronen gaan in één richting, van water naar NADP⁺: niet-cyclisch.']]},
  memN:{h:'Niet-cyclische fotofosforylering: membraanreacties',sc:'mem',cam:cam(-.4,.3,0,25,.2,.26,1),run:t=>memState(mapPh(t,MN),t),dyn:(t,tx)=>dynMem(mapPh(t,MN),0,tx),cams:[cam(-.4,.3,0,25,.2,.26,1),cam(-4.5,0,.3,11,.2,.22,1),cam(-2.5,0,.3,11.5,.2,.22,1),cam(1.9,.4,.3,11.5,.2,.22,1),cam(4.3,.5,.3,11,.2,.22,1)],lg:()=>LGmem(),
   x:[['De thylakoïdmembraan is een dubbele laag fosfolipiden. Daarin liggen fotosysteem II, cytochroom-bf, fotosysteem I en ATP-synthetase.','Ligging in de thylakoïdmembraan: boven het stroma, onder de thylakoïdruimte. In de fosfolipidendubbellaag liggen fotosysteem II, het cytochroom-bf-complex, fotosysteem I, NADP-reductase en ATP-synthetase. Plastochinon beweegt in de membraan, plastocyanine aan de kant van de thylakoïdruimte.'],
    ['Licht valt op fotosysteem II. Water wordt gesplitst in de thylakoïdruimte: er komen zuurstof en H⁺ vrij.','Het antennecomplex geeft de lichtenergie door aan P680; de elektronen gaan naar Q (feofytine). Z splitst water aan de kant van de thylakoïdruimte: H₂O → ½ O₂ + 2 H⁺ + 2 e⁻. De H⁺ blijven in de thylakoïdruimte.'],
    ['Plastochinon brengt de elektronen naar cytochroom-bf. Daarbij gaat H⁺ de thylakoïdruimte in.','Plastochinon (Pq) brengt de elektronen door de membraan naar cytochroom-bf. Daarbij wordt H⁺ uit het stroma de thylakoïdruimte in gebracht. Plastocyanine (Pc) brengt de elektronen naar fotosysteem I.'],
    ['Licht valt op fotosysteem I. Via ferredoxine gaan de elektronen naar NADP⁺: er ontstaat NADPH,H⁺.','Licht op fotosysteem I: P700 geeft de elektronen via X aan ferredoxine (Fd). NADP-reductase maakt in het stroma NADP⁺ + 2 H⁺ + 2 e⁻ → NADPH,H⁺.'],
    ['In de thylakoïdruimte is veel H⁺. Het stroomt door ATP-synthetase terug naar het stroma. Daarbij ontstaat ATP.','De H⁺-concentratie in de thylakoïdruimte is nu hoog. H⁺ stroomt door ATP-synthetase terug naar het stroma; die energie koppelt ADP + Pᵢ tot ATP. Dit heet fotofosforylering.']]},
  memC:{h:'Cyclische fotofosforylering',sc:'mem',cam:cam(-.4,.3,0,25,.2,.26,1),run:t=>memState(mapPh(t,MC),t),dyn:(t,tx)=>dynMem(mapPh(t,MC),0,tx),cams:[cam(1.3,.4,.3,11.5,.2,.22,1),cam(-.8,.4,.3,15,.2,.22,1),cam(4.3,.5,.3,11,.2,.22,1)],lg:()=>LGmem(1),
   x:[['Bij cyclische fotofosforylering werkt alleen fotosysteem I. Licht geeft de elektronen energie.','Cyclische fotofosforylering: alleen fotosysteem I doet mee. Licht valt op het antennecomplex; P700 geeft de elektronen via X aan ferredoxine (Fd). Fotosysteem II en NADP-reductase doen niet mee (grijs).'],
    ['Ferredoxine geeft de elektronen terug aan cytochroom-bf. Via plastocyanine gaan ze weer naar P700: een kringloop.','Ferredoxine geeft de elektronen niet aan NADP⁺, maar terug aan cytochroom-bf. Daarbij wordt H⁺ de thylakoïdruimte in gebracht. Via plastocyanine (Pc) keren de elektronen terug naar P700: ze gaan in een kring.'],
    ['H⁺ stroomt door ATP-synthetase: er ontstaat ATP. Er ontstaat geen NADPH,H⁺ en geen zuurstof.','H⁺ stroomt door ATP-synthetase terug naar het stroma: ADP + Pᵢ → ATP. Er wordt geen water gesplitst; er ontstaan geen O₂ en geen NADPH,H⁺. Zo maakt de plant extra ATP: de Calvincyclus gebruikt per CO₂ 3 ATP en maar 2 NADPH,H⁺.']]},
  memH:{h:'Lichtreactie (thylakoïdmembraan)',sc:'mem',cam:cam(-.4,.3,0,25,.2,.26,1),run:t=>memState(mapPh(t,MH),t),dyn:(t,tx)=>dynMem(mapPh(t,MH),1,tx),cams:[cam(-4.5,0,.3,12,.2,.22,1),cam(-.6,.3,.3,19,.2,.24,1),cam(4.3,.5,.3,11.5,.2,.22,1)],lg:()=>LGmem(),
   x:[['Licht valt op fotosysteem II. Water wordt gesplitst: zuurstof en H⁺ komen vrij.','Lichtreactie in de thylakoïdmembraan (een dubbele laag fosfolipiden): fotosysteem II vangt licht op met bladgroen. Water wordt gesplitst: zuurstof komt vrij, H⁺ blijft in de thylakoïdruimte en de elektronen worden doorgegeven.'],
    ['De elektronen gaan via de membraan naar fotosysteem I en dan naar NADP⁺: er ontstaat NADPH.','De elektronen gaan via een elektronentransportketen naar fotosysteem I. Daarbij wordt H⁺ de thylakoïdruimte in gepompt. Fotosysteem I vangt opnieuw licht op; de elektronen komen bij NADP⁺ terecht en er ontstaat NADPH.'],
    ['H⁺ stroomt door ATP-synthetase terug: er ontstaat ATP.','In de thylakoïdruimte zit nu veel H⁺. Het stroomt door ATP-synthetase terug naar het stroma; met die energie wordt ADP + P omgezet in ATP.']]},
  calV:{h:'Donkerreactie: Calvincyclus',sc:'cal',cam:cam(.2,.7,0,19.5,0,.05,1),run:t=>calState(mapPh(t,CA),t),dyn:t=>dynCal(mapPh(t,CA),0),lg:()=>LGcal(),
   x:[['CO₂ wordt gebonden aan ribulose-1,5-difosfaat. Er ontstaat glycerinezuur-3-fosfaat.','Koolstoffixatie: het enzym rubisco (ribulosedifosfaat-carboxylase) bindt 6 CO₂ aan 6 ribulose-1,5-difosfaat (C₅). Er ontstaan 12 glycerinezuur-3-fosfaat (C₃).'],
    ['ATP geeft een fosfaatgroep af: er ontstaat glycerinezuur-1,3-difosfaat.','12 ATP leveren energie en een fosfaatgroep: 12 glycerinezuur-3-fosfaat → 12 glycerinezuur-1,3-difosfaat. Er ontstaan 12 ADP.'],
    ['NADPH,H⁺ levert waterstof: er ontstaat glyceraldehyde-3-fosfaat.','12 NADPH,H⁺ zetten dit om in 12 glyceraldehyde-3-fosfaat (een C₃-suiker). Er komen 12 NADP⁺ en 12 Pᵢ vrij.'],
    ['10 glyceraldehyde-3-fosfaat worden omgebouwd tot ribulose-5-fosfaat. Er gaan er 2 de cyclus uit.','Van de 12 glyceraldehyde-3-fosfaat blijven er 10 in de cyclus. Die worden omgebouwd tot 6 ribulose-5-fosfaat (10 × C₃ = 6 × C₅); er komen 4 Pᵢ vrij. 2 glyceraldehyde-3-fosfaat verlaten de cyclus.'],
    ['Met ATP ontstaat weer ribulose-1,5-difosfaat. De cyclus is rond.','6 ATP zetten 6 ribulose-5-fosfaat om in 6 ribulose-1,5-difosfaat; er ontstaan 6 ADP. De CO₂-acceptor is weer terug: de cyclus kan opnieuw beginnen.']]},
  glcV:{h:'Van glyceraldehyde-3-fosfaat naar glucose',sc:'cal',cam:cam(.2,-1.1,0,19.5,0,.05,1),run:t=>calState(mapPh(t,CG),t),dyn:t=>dynCal(mapPh(t,CG),0),lg:()=>LGcal(),
   x:[['2 glyceraldehyde-3-fosfaat vormen samen fructose-1,6-difosfaat.','De 2 glyceraldehyde-3-fosfaat die de cyclus verlaten (2 × C₃), vormen samen 1 fructose-1,6-difosfaat (C₆).'],
    ['Daarvan wordt glucose gemaakt.','De fosfaatgroepen worden afgesplitst en er ontstaat 1 glucose (C₆H₁₂O₆). Voor 1 glucose zijn 6 CO₂, 18 ATP en 12 NADPH,H⁺ nodig. Netto: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.']]},
  calH:{h:'Donkerreactie: Calvincyclus (stroma)',sc:'cal',cam:cam(.2,.3,0,21,0,.05,1),run:t=>calState(mapPh(t,CHv),t),dyn:t=>dynCal(mapPh(t,CHv),1),lg:()=>LGcal(),
   x:[['CO₂ wordt vastgelegd aan een C₅-stof. Er ontstaan C₃-stoffen.','Donkerreactie in het stroma: het enzym rubisco bindt CO₂ aan een stof met 5 C-atomen (C₅). Uit 6 CO₂ en 6 C₅-stoffen ontstaan 12 stoffen met 3 C-atomen (C₃).'],
    ['Met ATP en NADPH worden de C₃-stoffen omgezet in C₃-suikers.','Met energie uit ATP en waterstof uit NADPH worden de C₃-stoffen omgezet in C₃-suikers. ADP, P en NADP⁺ gaan terug naar de lichtreactie.'],
    ['De meeste C₃-suikers worden weer C₅-stoffen. De cyclus is rond.','10 van de 12 C₃-suikers worden met ATP weer omgebouwd tot 6 C₅-stoffen. Daarmee kan opnieuw CO₂ worden vastgelegd: een kringloop (cyclus).'],
    ['2 C₃-suikers vormen samen glucose.','De 2 overige C₃-suikers vormen samen 1 glucose (C₆). Netto: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.']]}};
 const LGmem=cy=>[['#43c6db','fosfolipiden (kop + staarten)'],['#4ade80','antennecomplex / fotosysteem'],[cOr,'eiwitcomplexen'],[cE,'elektron (e⁻)'],[cHp,'H⁺'],!cy&&[cNh,'NADPH (lichtblauw: NADP⁺)'],[cAD,'ATP / ADP (oranje = fosfaat)'],cy&&['#6b7280','doet niet mee']];
 const LGcal=()=>[[cC,'koolstofatoom (C)'],[cP,'fosfaatgroep (P)'],[cAD,'ATP / ADP'],[cNh,'NADPH (lichtblauw: NADP⁺)']];
 const order=()=>{const f=FS();return f===2?['ov','z','memN','memC','calV','glcV']:f===1?['ov','memH','calH']:['kort']};
 let STEPS=null,SK='';
 const steps=()=>{const key=order().join()+'|'+FS();if(SK===key&&STEPS)return STEPS;SK=key;STEPS=[];let T=0;order().forEach((id,ci)=>{const c=C[id];const xs=typeof c.x==='function'?c.x():c.x;xs.forEach((x,k)=>{STEPS.push({a:T,b:T+L,x,h:c.h||null,ci,cam:c.cams?c.cams[k]:c.cam,id});T+=L})});return STEPS};
 const chAt=T=>{const st=steps();let s=st[0];for(const q of st)if(T>=q.a-1e-6)s=q;return s};
 w.chAt=chAt;
 const runF=T=>{T=T||0;si=ci=oi=0;SZ=1;const on=S.topic===TP&&S.world==='foto'&&ok(TP);if(!on){Object.values(SC).forEach(x=>x.visible=false);fin();return}
  const s=chAt(T),c=C[s.id],st=steps();const a0=st.find(q=>q.id===s.id).a;for(const k in SC)SC[k].visible=k===c.sc;
  starch=1;c.run(T-a0);CHL.st.scale.setScalar(starch);fin();w.T=T};
 w.procs={[TP]:{run:runF,steps:()=>steps(),
  dyn:T=>{T=T||0;const s=chAt(T),c=C[s.id],a0=steps().find(q=>q.id===s.id).a;return c.dyn(T-a0,s.cam[0].x)}}};
 Object.defineProperty(w.focus,TP,{enumerable:true,get:()=>{const c=chAt(S.pt||0).cam;return[c[0],c[1]]}});
 w.view={};Object.defineProperty(w.view,TP,{enumerable:true,get:()=>chAt(S.pt||0).cam[2]});
 w.legends={};Object.defineProperty(w.legends,TP,{get:()=>LG(C[chAt(S.pt||0).id].lg())});w.legend='';
 w.anchors={};runF(0);return w}

/* ---------- wereld: bladmoes (weefselniveau), opengesneden blok blad zoals een leerboekmodel ---------- */
function buildBlad(){const CM=MOB>1?MOB*1.6:1;const TP='bladmoes';
 const w=newWorld({minD:2.4,maxD:36*CM,defD:19*CM,home:[-.5,1.2],has:[TP,'huidmondje'],noIso:['huidmondje']});const HM='huidmondje';const g=w.group;seed=83;
 /* twee snijvlakken: voorkant (z = ZC) en linkerkant (x = XC) */
 const ZC=2.3,XC=-4.4,X1=4.9,Zb=-2.9,CUT=[new THREE.Plane(V(0,0,-1),ZC),new THREE.Plane(V(1,0,0),-XC)];
 const tw=()=>tierOf(TP);
 const sq=(e,ws,hs)=>{const geo=new THREE.SphereGeometry(1,ws||22,hs||16),p=geo.attributes.position,v=V(0,0,0);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const f=c=>Math.sign(c)*Math.pow(Math.abs(c),e);p.setXYZ(i,f(v.x),f(v.y),f(v.z))}geo.computeVertexNormals();return geo};
 const mat=(c,o)=>{const m=std(c,Object.assign({roughness:.6,bump:0,clippingPlanes:CUT},o||{}));if(m.isMeshPhysicalMaterial)m.clearcoat=.15;return m};
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),Sv=V(1,1,1);
 /* een cel = groene wand (beide kanten) + kleinere lichte binnenschil: doorgesneden zie je een groene rand met een lichte binnenkant */
 const cellSet=(geo,wallC,inC,k,list)=>{[[wallC,THREE.DoubleSide,1],[inC,THREE.BackSide,k]].forEach(([c,side,f])=>{const im=new THREE.InstancedMesh(geo,mat(c,{side}),list.length);list.forEach((cl,i)=>{E.set(cl.rx||0,cl.ry||0,cl.rz||0);Q.setFromEuler(E);Sv.set(cl.sx*f,cl.sy*f,cl.sz*f);M.compose(cl.p,Q,Sv);im.setMatrixAt(i,M)});g.add(pickable(w,im,TP))})};
 const CP=[],NU=[],nC=low?7:14;
 const addCP=(c,n,f)=>{for(let k=0;k<n;k++){const d=V(rnd()*2-1,(rnd()*2-1)*.9,rnd()*2-1).normalize();CP.push({p:c.p.clone().add(V(d.x*c.sx*f,d.y*c.sy*f,d.z*c.sz*f)),n:d})}};
 /* lagen (y) */
 const YU=2.95,YP0=.45,YP1=2.5,YS0=-1.85,YS1=.3,YL=-2.25;
 /* huidmondjes: één op het voorvlak, één op het linkervlak (allebei doorgesneden), één aan de onderkant */
 const ST=[{x:-1.0,z:ZC,ax:'z'},{x:XC,z:-.4,ax:'x'},{x:1.0,z:-1.6,ax:'z'}];
 /* nerf (vaatbundel) loopt van voor naar achter */
 const VX=2.55,VY=-.75,VR=1.05;
 /* bovenste en onderste opperhuid */
 const epi=[];for(const y of [YU,YL])for(let x=XC-.45;x<=X1;x+=.98)for(let z=Zb+.45;z<=ZC+.5;z+=.9){const jx=x+(rnd()-.5)*.06,jz=z+(rnd()-.5)*.06;if(y===YL&&ST.some(s=>Math.abs(jx-s.x)<(s.ax==='z'?.85:1.1)&&Math.abs(jz-s.z)<(s.ax==='z'?1.1:.85)))continue;epi.push({p:V(jx,y,jz),sx:.47,sy:.3,sz:.43});NU.push(V(jx+.18,y+(y>0?-.12:.12),jz-.12))}
 cellSet(sq(.32),'#58a865','#dcefd8',.8,epi);
 /* waslaag (cuticula) boven en onder */
 [YU+.34,YL-.33].forEach(y=>{const c=new THREE.Mesh(new THREE.BoxGeometry(X1-XC+1.2,.05,ZC-Zb+1.1),mat('#dff5c0',{transparent:true,opacity:.45,depthWrite:false}));c.position.set((X1+XC)/2,y,(ZC+Zb)/2);g.add(pickable(w,c,TP))});
 /* palissadeparenchym */
 const pal=[];let zr=0;for(let z=Zb+.4;z<=ZC+.45;z+=.8,zr++)for(let x=XC-.3+(zr%2)*.42;x<=X1-.2;x+=.84){const c={p:V(x+(rnd()-.5)*.05,(YP0+YP1)/2+(rnd()-.5)*.05,z+(rnd()-.5)*.05),sx:.37+rnd()*.03,sy:(YP1-YP0)/2*(.95+rnd()*.05),sz:.34+rnd()*.03,ry:rnd()*.4};pal.push(c);
  for(let k=0;k<nC+4;k++){const a=rnd()*6.283,h=(rnd()*2-1)*.85,rad=V(Math.cos(a),0,Math.sin(a));CP.push({p:c.p.clone().add(V(rad.x*c.sx*.9,h*c.sy,rad.z*c.sz*.9)),n:rad})}NU.push(c.p.clone().add(V(c.sx*.62,-.3,0)))}
 cellSet(sq(.62,20,18),'#2e8a40','#dcefd6',.8,pal);
 /* sponsparenchym: ronde, losse cellen; vrij laten rond de nerf en boven de huidmondjes (luchtholte) */
 const spo=[];let tries=0;while(spo.length<(low?40:62)&&tries<8000){tries++;const p=V(XC-.3+rnd()*(X1-XC+.1),YS0+rnd()*(YS1-YS0),Zb+.3+rnd()*(ZC+.55-Zb-.3));
  if(Math.hypot(p.x-VX,p.y-VY)<VR+.5)continue;if(ST.some(s=>Math.hypot(p.x-s.x,p.z-s.z)<1.05&&p.y<-.7))continue;if(spo.some(c=>c.p.distanceTo(p)<1.12))continue;
  const s=.44+rnd()*.1,c={p,sx:s*(1+rnd()*.2),sy:s*(.85+rnd()*.2),sz:s*(.9+rnd()*.2),rx:rnd()*.5,ry:rnd()*6};spo.push(c);addCP(c,nC-3,.88);NU.push(c.p.clone().add(V(0,c.sy*.6,0)))}
 cellSet(sq(.9,20,16),'#3c9a4c','#e0f1dc',.78,spo);
 /* bladgroenkorrels en celkernen (in de groene rand) */
 const cpM=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),mat('#1d7a31',{roughness:.4}),CP.length);CP.forEach((c,i)=>{Q.setFromUnitVectors(V(0,1,0),c.n);Sv.set(.1,.04,.1);M.compose(c.p,Q,Sv);cpM.setMatrixAt(i,M)});g.add(pickable(w,cpM,TP));
 const nuM=new THREE.InstancedMesh(new THREE.SphereGeometry(.1,10,8),mat('#8b7fc9',{roughness:.5}),NU.length);NU.forEach((p,i)=>{M.makeTranslation(p.x,p.y,p.z);nuM.setMatrixAt(i,M)});g.add(pickable(w,nuM,TP));
 /* nerf: schede van cellen, houtvaten (boven, holle buizen) en bastvaten (onder) */
 const zl=ZC+.6-Zb,zm=(ZC+.6+Zb)/2;const tube=(r,c,list)=>{const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,zl,14,1,true),mat(c,{side:THREE.DoubleSide}),list.length);list.forEach((q,i)=>{Q.setFromEuler(E.set(Math.PI/2,0,0));Sv.set(q.r||r,1,q.r||r);M.compose(V(q.x,q.y,zm),Q,Sv);im.setMatrixAt(i,M)});g.add(pickable(w,im,TP));return im};
 const sh=[];for(let k=0;k<16;k++){const a=k/16*6.283;sh.push({x:VX+Math.cos(a)*(VR-.17),y:VY+Math.sin(a)*(VR-.17)})}tube(.2,'#c7a45e',sh);tube(.13,'#e7d8b0',sh);
 const xy=[],ph=[];for(let yy=-VR+.3;yy<=VR-.3;yy+=.2)for(let xx=-VR+.3;xx<=VR-.3;xx+=.2){const x=xx+(rnd()-.5)*.05,y=yy+(rnd()-.5)*.05;if(Math.hypot(x,y)>VR-.42)continue;(y>.0?xy:ph).push({x:VX+x,y:VY+y,r:y>0?.075+rnd()*.03:.06+rnd()*.02})}
 tube(0,'#e59ab4',xy);tube(0,'#55b25f',ph);
 /* huidmondjes: twee sluitcellen (halve torus) rond een spleetvormige opening */
 const gcM=mat('#c9a227',{side:THREE.DoubleSide,roughness:.45,emissive:'#2a2000'});
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 const GC=[];ST.forEach(s=>[-1,1].forEach(sd=>{const grp=new THREE.Group();grp.position.set(s.x,YL-.02,s.z);g.add(grp);
  const geo=new THREE.TorusGeometry(.44,.22,16,28,Math.PI);geo.rotateX(Math.PI/2);geo.rotateY(s.ax==='z'?sd*Math.PI/2:(sd>0?0:Math.PI));const m=new THREE.Mesh(geo,gcM);if(s.ax==='z')m.scale.z=1.45;else m.scale.x=1.45;grp.add(pickable(w,m,HM));
  for(let k=0;k<5;k++){const a=(sd>0?0:Math.PI)+(rnd()-.5)*2.2;const r=.44;const p=s.ax==='z'?V(Math.cos(a)*r,.14,Math.sin(a)*r*1.45):V(Math.sin(a)*r*1.45,.14,Math.cos(a)*r);const cm=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),mat('#2f7a2a'));cm.position.copy(p);grp.add(pickable(w,cm,HM))}
  GC.push({grp,m,sd,s})}));
 /* open (o = 1) of dicht (o = 0): sluitcellen schuiven naar elkaar toe en worden slapper */
 const setOpen=o=>{GC.forEach(q=>{const off=-.19+.21*o,sw=.88+.14*o;q.grp.position.set(q.s.x+(q.s.ax==='z'?q.sd*off:0),YL-.02,q.s.z+(q.s.ax==='x'?q.sd*off:0));q.grp.scale.set(q.s.ax==='z'?sw:1,sw,q.s.ax==='x'?sw:1)})};
 /* animatie: open -> droogte -> dicht -> weer open */
 const sF0=ST[0],PZ=ZC-.14,NG=low?7:12,NW=low?5:8;const PB=batch(w,null,2*NG+4*NW,0);PB.S.userData.fx=1;
 const cCO='#9aa5b1',cWD='#7dd3fc',cW='#38bdf8',cK='#fb923c';
 const oAt=T=>T<4.6?1-seg(T,2.0,3.2):seg(T,5.0,6.3);
 const jx=i=>((i*37)%11/11-.5);
 function hRun(T){T=Math.max(0,T||0);const o=oAt(T);setOpen(o);hRun.o=o;let n=0;const on=T>0,gf=on?Math.pow(o,1.3):0;
  for(let i=0;i<NG;i++){const u=(T*.55+i/NG)%1,lo=V(sF0.x+jx(i)*1.3,YL-1.45,PZ),mid=V(sF0.x+jx(i)*.12,YL,PZ),hi=V(sF0.x+.3+jx(i)*1.1,-1.0+jx(i+3)*.35,PZ-.2);
   if(i/NG>=gf){PB.hs(n++);continue}const p=u<.5?lo.lerp(mid,u*2):mid.lerp(hi,(u-.5)*2);PB.s(n++,p,.085*Math.min(1,Math.sin(Math.PI*u)*3),cCO)}
  for(let i=0;i<NG;i++){const u=(T*.5+i/NG+.5/NG)%1,hi=V(sF0.x-.25+jx(i+5)*1.1,-1.05+jx(i+1)*.35,PZ-.2),mid=V(sF0.x+jx(i+2)*.12,YL,PZ),lo=V(sF0.x+jx(i+4)*1.4,YL-1.45,PZ);
   if(i/NG>=gf){PB.hs(n++);continue}const p=u<.5?hi.lerp(mid,u*2):mid.lerp(lo,(u-.5)*2);PB.s(n++,p,.075*Math.min(1,Math.sin(Math.PI*u)*3),cWD)}
  /* water (en bij vwo kaliumionen) tussen opperhuidcellen en sluitcellen */
  const wOut=T>=1.7&&T<3.3,wIn=T>=4.7&&T<6.1,kOn=on&&isVwo()&&tierOf(HM)>=3;
  [-1,1].forEach(sd=>{for(let i=0;i<NW;i++){const ph=(T*.9+i/NW)%1,inner=V(sF0.x+sd*.46,YL+.02+jx(i)*.2,PZ),outer=V(sF0.x+sd*1.45,YL+.05+jx(i+2)*.2,PZ);
    if(!(wOut||wIn)){PB.hs(n++);PB.hs(n++);continue}const a=wIn?outer:inner,b=wIn?inner:outer;PB.s(n++,a.clone().lerp(b,ph),.075*Math.min(1,Math.sin(Math.PI*ph)*3),cW);
    const kp=(ph+.5)%1;if(kOn&&((wIn&&T<5.5)||(wOut&&T<2.6)))PB.s(n++,a.clone().lerp(b,kp).add(V(0,.08,0)),.06*Math.min(1,Math.sin(Math.PI*kp)*3),cK);else PB.hs(n++)}});
  PB.up()}
 hRun(0);
 const t1=()=>tierOf(HM)===1,t3=()=>tierOf(HM)>=3,vw=()=>t3()&&isVwo();
 w.procs={[HM]:{run:hRun,steps:()=>[
   {a:0,b:1.6,x:['Het huidmondje is open. Koolstofdioxide (grijs) gaat het blad in. Die heeft het blad nodig voor de fotosynthese. Waterdamp (lichtblauw) gaat eruit.',
     t3()?'Bij licht en genoeg water staat de spleet open. CO₂ diffundeert via de spleet en de luchtholte naar de intercellulaire ruimten en de cellen van het bladmoes. Waterdamp diffundeert de andere kant op: verdamping. Opname van CO₂ gaat dus altijd samen met verlies van water.':'Overdag, met licht en genoeg water, staat het huidmondje open. Koolstofdioxide gaat het blad in: dat is nodig voor de fotosynthese. Tegelijk verdampt er water: waterdamp gaat naar buiten.']},
   {a:1.6,b:3.4,x:['Het is lang droog. De sluitcellen verliezen water (blauw) en worden slap. Het gaatje wordt kleiner.',
     vw()?'Bij watertekort verlaten kaliumionen (paars) de sluitcellen. De osmotische waarde in de sluitcellen daalt, dus water gaat door osmose naar de opperhuidcellen ernaast. De turgor van de sluitcellen daalt en de spleet sluit.':t3()?'Bij watertekort verliezen de sluitcellen water aan de cellen ernaast. Hun turgor daalt, ze worden slap en buigen naar elkaar toe: de spleet sluit.':'Bij droogte verliezen de sluitcellen water. Ze worden slap en buigen naar elkaar toe. Het huidmondje gaat dicht.']},
   {a:3.4,b:4.6,x:['Het huidmondje is dicht. Er verdampt bijna geen water meer. Maar er komt ook geen koolstofdioxide meer in.',
     t3()?'De spleet is gesloten. De verdamping via de huidmondjes stopt bijna, maar de CO₂-opname ook. De fotosynthese daalt. Een plant moet steeds kiezen tussen water sparen en CO₂ opnemen.':'Het huidmondje is dicht. De plant verliest nu bijna geen water meer. Maar er komt ook geen koolstofdioxide meer binnen, dus de fotosynthese gaat langzamer.']},
   {a:4.6,b:6.6,x:['Er is weer water en licht. De sluitcellen nemen water op en worden bol. Het huidmondje gaat weer open.',
     vw()?'Bij licht pompen de sluitcellen actief kaliumionen naar binnen. De osmotische waarde stijgt en water volgt door osmose. De turgor stijgt. De celwand aan de kant van de spleet is dikker en rekt minder, daardoor buigen de sluitcellen uit elkaar: de spleet gaat open.':t3()?'Bij licht en voldoende water nemen de sluitcellen water op. Hun turgor stijgt. De celwand aan de kant van de spleet is dikker en rekt minder, daardoor buigen de sluitcellen uit elkaar: de spleet gaat open.':'Is er weer genoeg water en licht, dan nemen de sluitcellen water op. Ze worden stevig, buigen uit elkaar en het huidmondje gaat open.']}],
  dyn:T=>{const o=[],e=t1(),y0=YL-1.15;const sc=GC.filter(q=>q.s===sF0);sc.forEach(q=>o.push(lab(q.grp.position.clone().add(V(q.sd*.42,.12,ZC-q.s.z-.02)),'sluitcel')));if(T<=0)return o;
   if(T<1.8||T>=5.8){o.push(lab(V(sF0.x-1.25,y0,PZ),e?'koolstofdioxide gaat erin':'CO₂ naar binnen'));o.push(lab(V(sF0.x+1.25,y0,PZ),e?'waterdamp gaat eruit':'waterdamp naar buiten'))}
   if(T>=1.7&&T<3.4)o.push(lab(V(sF0.x-.35,YL+.95,PZ),vw()&&T<2.6?'kaliumionen en water de sluitcel uit':'water gaat de sluitcellen uit'));
   if(T>=3.4&&T<4.6)o.push(lab(V(sF0.x,YL-.6,PZ),e?'huidmondje dicht':'spleet gesloten: geen gaswisseling'));
   if(T>=4.7&&T<6.1)o.push(lab(V(sF0.x-.35,YL+.95,PZ),vw()&&T<5.5?'kaliumionen en water de sluitcel in':'water gaat de sluitcellen in'));
   return o}}};
 Object.defineProperty(w,'legends',{get:()=>({[HM]:LG([['#c9a227','sluitcellen'],['#9aa5b1','koolstofdioxide'],['#7dd3fc','waterdamp'],['#38bdf8','water']].concat(vw()?[['#fb923c','kaliumionen']]:[]))})});
 /* labels */
 const fz=ZC+.02,pf=pal.filter(c=>c.p.z>ZC-.5).sort((a,b)=>Math.abs(a.p.x+1.6)-Math.abs(b.p.x+1.6))[0];
 const sF=ST[0],sL=ST[1];
 const nb=()=>S.topic!==HM;
 w.extra=[{p:V(pf.p.x,pf.p.y+.3,fz),x:'één cel: Plantencel ›',t:'plantencel',when:nb},
  {p:V(2.2,YU+.25,fz),x:()=>tw()>=3?'bovenste opperhuid (dekweefsel)':'opperhuid',t:TP,when:nb},
  {p:V(.6,YU+.38,-.6),x:'waslaagje (cuticula)',t:TP,min:2,when:nb},
  {p:V(XC,1.7,1.3),x:()=>tw()===1?'bladmoes':tw()===2?'bladmoes: cellen dicht op elkaar':'palissadeparenchym',t:TP,when:nb},
  {p:V(XC,-.6,1.4),x:()=>tw()===2?'bladmoes: losse cellen':'sponsparenchym',t:TP,min:2,when:nb},
  {p:V(sF.x+.2,-1.2,fz-.05),x:()=>tw()>=3?'intercellulaire ruimte':'luchtruimte',t:TP,when:nb},
  {p:V(sF.x,YL-.3,fz),x:'huidmondje ›',t:HM,when:nb},{p:V(sL.x,YL-.3,sL.z),x:'huidmondje ›',t:HM,when:nb},
  {p:V(3.9,YL+.1,fz),x:()=>tw()>=3?'onderste opperhuid':'opperhuid (onderkant)',t:TP,when:nb},
  {p:V(VX,VY+VR,fz),x:()=>tw()===1?'nerf':'nerf (vaatbundel)',t:TP,when:nb},
  {p:V(VX-.35,VY+.35,fz),x:'houtvaten',t:TP,min:3,when:nb},{p:V(VX+.45,VY-.45,fz),x:'bastvaten',t:TP,min:3,when:nb},
  {p:V(pf.p.x+.8,pf.p.y-.4,fz),x:'bladgroenkorrels',t:TP,max:2,when:nb},
  /* close-up huidmondje */
  {p:V(sF.x-.44,YL+.1,fz),x:'sluitcel',t:HM,only:1},{p:V(sF.x+.44,YL+.1,fz),x:'sluitcel',t:HM,only:1},
  {p:V(sF.x,YL-.25,fz),x:()=>tw()>=3?'spleet (opening)':'opening',t:HM,only:1},
  {p:V(sF.x+.3,-1.0,fz-.2),x:()=>tw()>=3?'luchtholte (intercellulaire ruimte)':'luchtruimte',t:HM,only:1},
  {p:V(sF.x+1.5,YL+.15,fz),x:()=>tw()>=2?'opperhuidcel (zonder bladgroenkorrels)':'opperhuid',t:HM,only:1}];
 w.zoom=[HM];w.anchors={};w.focus={[TP]:[V(.3,.1,0),25*CM],[HM]:[V(sF.x+.15,YL-.3,ZC-.3),6.4*CM]};w.view={[TP]:V(-.55,.45,1),[HM]:V(-.1,.07,1)};
 Object.defineProperty(w,'legend',{get:()=>LG(tw()>=3?[['#6fb57a','opperhuid (dekweefsel)'],['#3f9a4e','palissadeparenchym'],['#4ea85c','sponsparenchym'],['#b0962e','sluitcellen (huidmondje)'],['#e59ab4','houtvaten'],['#55b25f','bastvaten'],['#c7a45e','vaatbundelschede'],['#1d7a31','bladgroenkorrels']]:[['#6fb57a','opperhuid'],['#3f9a4e','cellen van het bladmoes'],['#b0962e','sluitcellen (huidmondje)'],['#c7a45e','nerf'],['#1d7a31','bladgroenkorrels']])});
 return w}

/* ---------- wereld: blad als orgaan (orgaanniveau); een uitvergroot stukje (bladmoes) zweeft boven het blad ---------- */
function buildOrgBlad(){const CM=MOB>1?MOB*1.6:1;const TP='bladorgaan',BM='bladmoes';
 const w=newWorld({minD:2.0,maxD:30*CM,defD:15*CM,home:[-.35,1.05],has:[TP,BM]});const g=w.group;seed=97;
 const tw=()=>tierOf(TP);
 const mat=(c,o)=>std(c,Object.assign({roughness:.62,bump:0},o||{}));
 /* bladvorm: x van X0 (voet) tot X1 (top); halve breedte W(u); lichte holling en welving */
 const X0=-4.3,X1=4.6,Wm=2.55;
 const Wd=u=>u<=0||u>=1?0:Wm*Math.pow(Math.sin(Math.PI*Math.pow(u,.78)),.9);
 const uOf=x=>(x-X0)/(X1-X0);
 const Yf=(x,z)=>{const u=uOf(x);return .075*z*z+.42*Math.sin(Math.PI*Math.min(1,Math.max(0,u)))-.25*u*u};
 const P=(u,v)=>{const x=X0+u*(X1-X0),z=v*Wd(u);return V(x,Yf(x,z),z)};
 /* bladschijf: rooster in (u, v) */
 const NU=low?40:70,NV=low?14:24,pos=[],idx=[];
 for(let i=0;i<=NU;i++)for(let j=0;j<=NV;j++){const u=i/NU,v=j/NV*2-1;const p=P(u,v);/* fijne kartelrand */const e=Math.abs(v)>.97?.035*Math.sin(u*90):0;pos.push(p.x,p.y,p.z+Math.sign(v)*e)}
 for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+NV+1;idx.push(a,a+1,b,b,a+1,b+1)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
 const top=new THREE.Mesh(geo,mat('#2b7330',{side:THREE.FrontSide,roughness:.75})),bot=new THREE.Mesh(geo,mat('#78ad5c',{side:THREE.BackSide,roughness:.8}));
 /* zorg dat de voorkant naar boven wijst */
 const nTest=V(geo.attributes.normal.getX(Math.floor(pos.length/6)),geo.attributes.normal.getY(Math.floor(pos.length/6)),0);if(nTest.y<0){top.material.side=THREE.BackSide;bot.material.side=THREE.FrontSide}
 g.add(pickable(w,top,TP));g.add(pickable(w,bot,TP));
 /* nerven: hoofdnerf, zijnerven, bladsteel */
 const vMat=mat('#b3cf7a',{roughness:.6});const tubeAlong=(pts,r,tp)=>{const c=new THREE.CatmullRomCurve3(pts);const m=new THREE.Mesh(new THREE.TubeGeometry(c,Math.max(8,pts.length*3),r,7,false),vMat);g.add(pickable(w,m,tp||TP));return c};
 const mid=[];for(let i=0;i<=24;i++){const u=i/24*.985;const p=P(u,0);p.y+=.04;mid.push(p)}tubeAlong(mid,.085);
 const side=[];for(let k=0;k<7;k++){const u0=.1+k*.115;for(const sg of [-1,1]){const pts=[];for(let t=0;t<=1.0001;t+=.125){const uu=Math.min(.97,u0+.2*t),vv=sg*.9*Math.pow(t,.75);const p=P(uu,vv);p.y+=.03;pts.push(p)}side.push({k,sg,c:tubeAlong(pts,.038)})}}
 const stem=[V(X0-2.1,-.55,.25),V(X0-1.3,-.28,.12),V(X0-.6,-.08,.03),P(0,0).add(V(0,.03,0))];const stemC=new THREE.CatmullRomCurve3(stem);g.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(stemC,24,.11,9,false),mat('#5e9e45')),TP));
 /* uitsnede: rechthoek op het blad, over een zijnerf heen */
 const sv=side.find(q=>q.k===3&&q.sg<0).c;const H0=sv.getPoint(.55),tg=sv.getTangent(.55);let th=Math.atan2(tg.x,tg.z);if(Math.sin(th)*-.25+Math.cos(th)*.97<0)th+=Math.PI;
 const hw=.42,hd=.36;const rot=(dx,dz)=>V(dx*Math.cos(th)+dz*Math.sin(th),0,-dx*Math.sin(th)+dz*Math.cos(th));
 const corner=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]].map(([a,b])=>{const d=rot(a,b);const x=H0.x+d.x,z=H0.z+d.z;return V(x,Yf(x,z)+.05,z)});
 const lnM=new THREE.LineBasicMaterial({color:'#f2f7a1'});g.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(corner),lnM));
 /* het uitvergrote blokje: zelfde opbouw en kleuren als de weefselwereld */
 const B=new THREE.Group();const BH=2.05,K=2.35;B.position.set(H0.x+.4,H0.y+BH,H0.z-1.5);B.rotation.y=th;g.add(B);
 const bx=hw*K,bz=hd*K,hh=.55;/* halve maten van het blokje */
 const yLo=-hh,yHi=hh,eT=.12,yE1=yHi-eT,yP0=yE1-.42,yS0=yLo+eT;
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Sv=V(1,1,1);
 const inst=(geo,c,list,f)=>{const im=new THREE.InstancedMesh(geo,mat(c),list.length);list.forEach((q,i)=>{f(q);im.setMatrixAt(i,M)});B.add(pickable(w,im,BM));return im};
 const box=new THREE.BoxGeometry(1,1,1),sph=new THREE.SphereGeometry(1,10,8),cyl=new THREE.CylinderGeometry(1,1,1,9);
 /* opperhuid boven en onder: platte cellen */
 const ep=[];const ncx=low?6:8,ncz=low?5:7;for(const y of [yHi-eT/2,yLo+eT/2])for(let i=0;i<ncx;i++)for(let j=0;j<ncz;j++)ep.push(V(-bx+(i+.5)*2*bx/ncx,y,-bz+(j+.5)*2*bz/ncz));
 inst(box,'#7cc487',ep,p=>{Sv.set(2*bx/ncx*.94,eT*.9,2*bz/ncz*.94);M.compose(p,QI,Sv)});
 /* waslaag */
 [yHi+.012,yLo-.012].forEach(y=>{const c=new THREE.Mesh(new THREE.BoxGeometry(2*bx,.02,2*bz),mat('#e6f6c9',{transparent:true,opacity:.6,depthWrite:false}));c.position.y=y;B.add(pickable(w,c,BM))});
 /* palissadecellen */
 const pa=[];const px=low?9:12,pz=low?7:10;for(let i=0;i<px;i++)for(let j=0;j<pz;j++)pa.push(V(-bx+(i+.5)*2*bx/px,(yE1+yP0)/2,-bz+(j+.5)*2*bz/pz));
 inst(cyl,'#2f8a41',pa,p=>{Sv.set(bx/px*.82,yE1-yP0-.02,bz/pz*.82);M.compose(p,QI,Sv)});
 /* nerf in het blokje (langs z, zoals de zijnerf) */
 const vx=.18*bx,vy=(yP0+yS0)/2+.02,vr=.2;
 /* sponscellen, met ruimte rond de nerf */
 const sp=[];let tr=0;while(sp.length<(low?26:44)&&tr<4000){tr++;const p=V((rnd()*2-1)*bx*.92,yS0+.08+rnd()*(yP0-yS0-.16),(rnd()*2-1)*bz*.92);if(Math.hypot(p.x-vx,p.y-vy)<vr+.12)continue;if(sp.some(q=>q.distanceTo(p)<.2))continue;sp.push(p)}
 inst(sph,'#4aa35a',sp,p=>{Sv.set(.1,.085,.1);M.compose(p,QI,Sv)});
 const vt=(r,c,x,y)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,2*bz,14),mat(c));m.rotation.x=Math.PI/2;m.position.set(x,y,0);B.add(pickable(w,m,BM));return m};
 vt(vr,'#c7a45e',vx,vy);vt(vr*.55,'#e59ab4',vx,vy+.07).position.z=.01;vt(vr*.45,'#55b25f',vx,vy-.1).position.z=.012;
 /* twee huidmondjes aan de onderkant */
 [[-.35,.55],[.55,-.4]].forEach(([a,b])=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.07,.035,8,16),mat('#c9a227',{emissive:'#2a2000'}));t.rotation.x=Math.PI/2;t.scale.set(1,1.4,1);t.position.set(a*bx,yLo-.02,b*bz);B.add(pickable(w,t,BM))});
 /* hulplijnen van de rechthoek naar het blokje */
 B.updateMatrix();const bc=[[-bx,-bz],[bx,-bz],[bx,bz],[-bx,bz]].map(([a,b])=>V(a,yLo,b).applyMatrix4(B.matrix));
 const lp=[];corner.forEach((c,i)=>lp.push(c,bc[i]));const ln=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(lp),new THREE.LineDashedMaterial({color:'#f2f7a1',dashSize:.12,gapSize:.08,transparent:true,opacity:.8}));ln.computeLineDistances();g.add(ln);
 /* labels */
 const Bc=B.position.clone();const at=(u,v,dy)=>P(u,v).add(V(0,dy||.12,0));const nb=()=>S.topic!==BM;
 const L=(x,y,z)=>V(x,y,z).applyMatrix4(B.matrix);
 w.extra=[{p:L(-bx-.05,-hh*.3,bz),x:'uitsnede (vergroot)',t:BM,when:nb},
  {p:at(.62,.55),x:'bladschijf',t:TP,when:nb},
  {p:stem[1].clone().add(V(0,.15,0)),x:'bladsteel',t:TP,when:nb},
  {p:at(.42,0,.16),x:()=>tw()===1?'nerf':'hoofdnerf',t:TP,when:nb},
  {p:side.find(q=>q.k===2&&q.sg>0).c.getPoint(.6).add(V(0,.1,0)),x:()=>tw()>=3?'zijnerf (vaatbundel)':'zijnerf',t:TP,min:2,when:nb},
  {p:at(.3,.97,.08),x:'bladrand',t:TP,min:2,when:nb},
  {p:at(.985,0,.08),x:'bladtop',t:TP,min:3,when:nb},
  {p:L(-bx*.55,yHi-eT/2,bz+.02),x:'opperhuid',t:BM,only:1},
  {p:L(-bx*.55,(yE1+yP0)/2,bz+.02),x:()=>tw()>=3?'palissadeparenchym':'bladmoes',t:BM,only:1},
  {p:L(-bx*.55,(yP0+yS0)/2-.05,bz+.02),x:'sponsparenchym',t:BM,only:1,min:3},
  {p:L(vx,vy,bz+.02),x:()=>tw()>=3?'nerf: houtvaten en bastvaten':'nerf',t:BM,only:1},
  {p:L(-.35*bx,yLo-.04,.55*bz),x:'huidmondjes ›',t:'huidmondje',when:()=>S.topic===BM}];
 w.anchors={[BM]:L(bx*.6,yHi+.05,-bz*.6)};
 const vB=V(-.3,.45,1).applyAxisAngle(V(0,1,0),th);
 w.focus={[TP]:[V(-.7,.6,-.4),19*CM],[BM]:[Bc.clone(),5.2*CM]};w.view={[TP]:V(-.2,1.05,.78),[BM]:vB};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG(tw()>=3?[['#2b7330','bladschijf (bovenkant)'],['#b3cf7a','nerven (vaatbundels)'],['#f2f7a1','uitsnede, vergroot'],['#2f8a41','palissadeparenchym'],['#4aa35a','sponsparenchym'],['#e59ab4','houtvaten'],['#55b25f','bastvaten']]:[['#2b7330','bladschijf'],['#b3cf7a','nerven'],['#f2f7a1','uitsnede, vergroot'],['#2f8a41','bladmoes']])});
 return w}

/* ---------- spier: skeletspier met pees aan het bot, doorgesneden uiteinde (naar het leerboekmodel van de docent) ---------- */
