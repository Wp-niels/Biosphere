/* BioSphere – Werelden: spier, spiercel, bot, arm */
const spTex=(()=>{const C={};return k=>{if(C[k])return C[k];const c=document.createElement('canvas');const x=c.getContext('2d');
 if(k==='lang'){c.width=256;c.height=64;x.fillStyle='#c4514d';x.fillRect(0,0,256,64);for(let i=0;i<70;i++){const px=Math.random()*256,wd=1+Math.random()*2.5;x.fillStyle=Math.random()<.5?'rgba(255,190,180,.28)':'rgba(110,20,25,.25)';x.fillRect(px,0,wd,64)}}
 else if(k==='pees'){c.width=256;c.height=64;x.fillStyle='#ece5da';x.fillRect(0,0,256,64);for(let i=0;i<60;i++){const px=Math.random()*256;x.fillStyle=Math.random()<.5?'rgba(255,255,255,.6)':'rgba(170,150,130,.3)';x.fillRect(px,0,1+Math.random()*2,64)}}
 else if(k==='spons'){c.width=c.height=128;x.fillStyle='#e9d6a8';x.fillRect(0,0,128,128);for(let i=0;i<70;i++){x.fillStyle='rgba(150,95,60,.55)';x.beginPath();x.ellipse(Math.random()*128,Math.random()*128,2+Math.random()*5,2+Math.random()*4,Math.random()*3,0,6.3);x.fill()}}
 else{/* dwarsstrepen: donkere en lichte banden met Z-lijn */c.width=8;c.height=64;x.fillStyle='#f3b7b1';x.fillRect(0,0,8,64);x.fillStyle='#a83c3c';x.fillRect(0,14,8,36);x.fillStyle='#c25a57';x.fillRect(0,29,8,6);x.fillStyle='#5b1f22';x.fillRect(0,0,8,2);x.fillRect(0,62,8,2)}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;return C[k]=t}})();
function buildSpier(){const CM=MOB>1?MOB*1.6:1;const TP='spier',SW='spierweefsel',SC='spiercel';
 const w=newWorld({minD:1.6,maxD:30*CM,defD:16*CM,home:[.35,.5],has:[TP,SW,SC,'bot']});const g=w.group;seed=101;
 const tw=()=>tierOf(TP),tW=()=>tierOf(SW);
 const bw=()=>tierOf(SW)>=3||(!!S.prof&&(S.prof.niv==='kader'||S.prof.niv==='gt')&&S.prof.jaar>=3);
 const mat=(c,o)=>std(c,Object.assign({roughness:.55,bump:0},o||{}));
 const tex=(k,ru,rv)=>{const t=spTex(k).clone();t.encoding=THREE.sRGBEncoding;t.needsUpdate=true;t.repeat.set(ru,rv);return t};
 /* spierbuik: lathe langs x */
 const XA=-4,XC=3,Rm=1.6;const R=x=>Rm*Math.sqrt(Math.max(0,1-Math.pow((x-.4)/5.2,2)));
 const pr=[];for(let i=0;i<=40;i++){const x=XA+(XC-XA)*i/40;pr.push(new THREE.Vector2(Math.max(.02,R(x)),x))}
 const lg=new THREE.LatheGeometry(pr,56);lg.rotateZ(-Math.PI/2);
 const belly=new THREE.Mesh(lg,mat('#ffffff',{map:tex('lang',1,7),side:THREE.DoubleSide,roughness:.6}));g.add(pickable(w,belly,TP));
 /* pees: van de spier naar het bot, met vezels die nog een stukje over de spier doorlopen */
 const pg=new THREE.CylinderGeometry(.3,1.1,2.75,40,1,true);pg.rotateZ(Math.PI/2);pg.translate(-4.575,0,0);
 const pees=new THREE.Mesh(pg,mat('#ffffff',{map:tex('pees',1,6),roughness:.5}));g.add(pickable(w,pees,TP));
 const ap=new THREE.Mesh(new THREE.LatheGeometry(pr.slice(0,6).map(v=>new THREE.Vector2(v.x+.012,v.y)),56,0,Math.PI*2),mat('#ffffff',{map:tex('pees',1,6),transparent:true,opacity:.6,depthWrite:false}));ap.geometry.rotateZ(-Math.PI/2);g.add(pickable(w,ap,TP));
 /* bot: stuk pijpbeen langs z, voorkant doorgesneden (compact been + sponsachtig been) */
 const BX=-6.65,BY=.25,BR=.78,Z0=-2.6,Z1=1.9;
 const bg=new THREE.CylinderGeometry(BR,BR*.94,Z1-Z0,40,1,true);bg.rotateX(Math.PI/2);bg.translate(BX,BY,(Z0+Z1)/2);g.add(pickable(w,new THREE.Mesh(bg,mat('#e9dcc0',{roughness:.7})),'bot'));
 const ring=new THREE.Mesh(new THREE.RingGeometry(BR*.62,BR,40),mat('#f4ead3',{side:THREE.DoubleSide}));ring.position.set(BX,BY,Z1);g.add(pickable(w,ring,'bot'));
 const sp=new THREE.Mesh(new THREE.CircleGeometry(BR*.62,40),mat('#ffffff',{map:tex('spons',1,1),side:THREE.DoubleSide}));sp.position.set(BX,BY,Z1+.001);g.add(pickable(w,sp,'bot'));
 const cap=new THREE.Mesh(new THREE.CircleGeometry(BR*.94,40),mat('#e2d3b4',{side:THREE.DoubleSide}));cap.position.set(BX,BY,Z0);g.add(pickable(w,cap,'bot'));
 /* doorgesneden uiteinde: spierschede (rand), bindweefsel ertussen, spierbundels met spiervezels */
 const Rc=R(XC),L0=XC-2.6;
 const face=new THREE.Mesh(new THREE.CircleGeometry(Rc-.07,56),mat('#f5e7e1',{roughness:.7}));face.rotation.y=Math.PI/2;face.position.x=XC+.001;g.add(pickable(w,face,SW));
 const sh=new THREE.Mesh(new THREE.RingGeometry(Rc-.08,Rc+.005,56),mat('#f1cfc6'));sh.rotation.y=Math.PI/2;sh.position.x=XC+.004;g.add(pickable(w,sh,SW));
 const FB=[{y:0,z:0,r:.37,x1:XC+2.3}];for(let k=0;k<6;k++){const a=k/6*6.283+.3;FB.push({y:Math.sin(a)*.8,z:Math.cos(a)*.8,r:.36,x1:XC})}
 const rf=low?.085:.065,FV=[];const M=new THREE.Matrix4(),Q=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,Math.PI/2)),Sv=V(1,1,1);
 FB.forEach((f,fi)=>{/* bundelschede (bindweefsel om de bundel) */
  const len=f.x1-L0;const sl=new THREE.Mesh(new THREE.CylinderGeometry(f.r+.025,f.r+.025,len,9,1,true),mat(fi===0?'#f3e4dd':'#f5e7e1',{side:THREE.DoubleSide,transparent:fi===0,opacity:fi===0?.82:1}));sl.rotation.z=Math.PI/2;sl.position.set((f.x1+L0)/2,f.y,f.z);g.add(pickable(w,sl,SW));
  const cp=new THREE.Mesh(new THREE.CircleGeometry(f.r+.025,9),mat('#f8ece7'));cp.rotation.y=Math.PI/2;cp.position.set(f.x1+.006,f.y,f.z);g.add(pickable(w,cp,SW));
  const d=rf*2.25;for(let a=-f.r;a<=f.r;a+=d*.87)for(let b=-f.r;b<=f.r;b+=d){const bb=b+((Math.round((a+f.r)/(d*.87))%2)?d/2:0);if(Math.hypot(a,bb)>f.r-rf*.9)continue;FV.push({x0:L0,x1:f.x1+.02,y:f.y+a,z:f.z+bb})}});
 const fvM=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,8),mat('#cf5a56',{roughness:.5}),FV.length);FV.forEach((q,i)=>{Sv.set(rf,q.x1-q.x0,rf);M.compose(V((q.x0+q.x1)/2,q.y,q.z),Q,Sv);fvM.setMatrixAt(i,M)});g.add(pickable(w,fvM,SW));
 /* één spiervezel steekt verder uit: klikbaar, met dwarsstrepen */
 const f0=FV.filter(q=>q.x1>XC+1).sort((a,b)=>Math.hypot(a.y-.12,a.z-.1)-Math.hypot(b.y-.12,b.z-.1))[0];const XF=XC+4.1;
 const fg=new THREE.CylinderGeometry(rf*1.25,rf*1.25,XF-f0.x1+.4,14,1);const ft=tex('streep',1,(XF-f0.x1)/.09);
 const fib=new THREE.Mesh(fg,mat('#ffffff',{map:ft}));fib.rotation.z=Math.PI/2;fib.position.set((XF+f0.x1-.4)/2,f0.y,f0.z);g.add(pickable(w,fib,SC));
 /* bloedvaten: tussen de bundels en over de spier */
 const bv=[];for(let k=0;k<3;k++){const a=(2*k+1)/6*6.283+.3+.52;bv.push({y:Math.sin(a)*1.0,z:Math.cos(a)*1.0})}
 bv.forEach((p,i)=>[['#c62f2f',.055,0],['#3651b8',.06,.13]].forEach(([c,r,o])=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,XC-L0+.03,10),mat(c,{roughness:.4}));m.rotation.z=Math.PI/2;m.position.set((XC+L0)/2+.015,p.y+o*Math.cos(i),p.z+o*Math.sin(i));g.add(pickable(w,m,SW))}));
 const sv=[];for(let i=0;i<=12;i++){const x=-1.2+i/12*(XC-.02+1.2),a=.95+.06*Math.sin(i*.9);const r=R(x)+.04;sv.push(V(x,Math.sin(a)*r,Math.cos(a)*r))}
 g.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sv),40,.055,8),mat('#c62f2f',{roughness:.4})),TP));
 /* labels */
 const nTP=()=>S.topic===TP,cut=(y,z,dx)=>V(XC+(dx||.02),y,z);const f1=FB[2],f2=FB[4];
 w.extra=[{p:V(BX,BY+BR+.05,0),x:'bot ›',t:'bot',when:()=>S.topic===TP||S.topic==='bot'},
  {p:V(-5.1,.38,0),x:'pees',t:TP,when:nTP},
  {p:V(-.6,R(-.6)+.05,.1),x:'spierschede',t:TP,when:nTP},
  {p:sv[6].clone().add(V(0,.08,0)),x:'bloedvat',t:TP,when:nTP},
  {p:V(XF,f0.y,f0.z),x:'spiervezel (spiercel) ›',t:SC},
  {p:cut(f1.y,f1.z),x:'spierbundel',t:SW},
  {p:cut(FB[0].y+.1,FB[0].z-.1,2.32),x:()=>tW()>=2?'spierbundel, uitgetrokken':'spierbundel',t:SW,when:()=>S.topic===SW},
  {p:cut(Rc*Math.sin(2.3),Rc*Math.cos(2.3)),x:'spierschede',t:SW,when:()=>S.topic===SW},
  {p:cut(f2.y,f2.z),x:'spiervezels',t:SW,when:()=>S.topic===SW},
  {p:cut(bv[1].y,bv[1].z),x:'bloedvat',t:SW,when:()=>S.topic===SW},
  {p:cut(Math.sin(.82)*.82,Math.cos(.82)*.82),x:'bindweefsel',t:SW,when:()=>S.topic!==TP&&bw()}];
 w.anchors={[SW]:cut(-Rc-.05,0)};
 w.focus={bot:[V(BX,BY,0),6*CM],[TP]:[V(.4,.1,0),22*CM],[SW]:[V(XC+.8,0,0),5.2*CM],[SC]:[V(XC+2.7,f0.y,f0.z),3.4*CM]};
 w.view={bot:V(.3,.35,1),[TP]:V(1.05,.4,1),[SW]:V(1,.32,.55),[SC]:V(.45,.38,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#c4514d','spier (met spierschede)'],['#ece5da','pees'],['#e9dcc0','bot'],['#cf5a56','spiervezels'],['#f5e7e1','bindweefsel om bundels'],['#c62f2f','slagader'],['#3651b8','ader']].filter((r,i)=>i!==4||bw()))});
 return w}

/* ---------- spiercel (spiervezel) van dichtbij, met samentrekken ---------- */
function buildSpiercel(){const CM=MOB>1?MOB*1.6:1;const SC='spiercel';
 const w=newWorld({minD:2.4,maxD:30*CM,defD:14*CM,home:[.3,.45],has:[SC]});const g=w.group;seed=113;
 const tw=()=>tierOf(SC);const mat=(c,o)=>std(c,Object.assign({roughness:.5,bump:0},o||{}));
 const XL=-6,XR=6,RF=1.3,FG=new THREE.Group();g.add(FG);
 const CUT=[new THREE.Plane(V(0,0,-1),0)];
 /* celmembraan: achterste helft (voorkant opengesneden) */
 const mem=new THREE.Mesh(new THREE.CylinderGeometry(RF,RF,XR-XL,48,1,true),mat('#e8a29e',{side:THREE.DoubleSide,clippingPlanes:CUT,roughness:.6}));mem.rotation.z=Math.PI/2;FG.add(pickable(w,mem,SC));
 [XL,XR].forEach(x=>{const r=new THREE.Mesh(new THREE.TorusGeometry(RF,.035,6,48,Math.PI),mat('#f2c4bf'));r.rotation.set(0,Math.PI/2,Math.PI);r.position.x=x;FG.add(pickable(w,r,SC))});
 /* spierfibrillen met dwarsstrepen */
 const rb=.19,FBr=[];for(let y=-RF;y<=RF;y+=rb*2.05)for(let z=-RF;z<=RF;z+=rb*2.05*.87){const yy=y+((Math.round((z+RF)/(rb*2.05*.87))%2)?rb:0);if(Math.hypot(yy,z)<RF-rb-.08)FBr.push([yy,z])}
 const ft=spTex('streep').clone();ft.encoding=THREE.sRGBEncoding;ft.needsUpdate=true;ft.repeat.set(1,(XR-XL)/.42);
 const fm=new THREE.InstancedMesh(new THREE.CylinderGeometry(rb,rb,XR-XL-.06,12,1),mat('#ffffff',{map:ft}),FBr.length);const M=new THREE.Matrix4(),Q=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,Math.PI/2));
 FBr.forEach(([y,z],i)=>{M.compose(V(0,y,z),Q,V(1,1,1));fm.setMatrixAt(i,M)});FG.add(pickable(w,fm,SC));
 /* kernen tegen de rand, mitochondriën tussen de fibrillen */
 const NUC=[];[[-4.4,.9],[-1.6,.35],[1.2,1.25],[3.9,.6],[-3.0,-.4],[2.6,1.05]].forEach(([x,a])=>{const d=V(0,Math.sin(a),Math.cos(a));const n=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),mat('#8b7fc9'));n.quaternion.setFromUnitVectors(V(0,1,0),d);n.scale.set(.55,.13,.24);n.position.copy(d.clone().multiplyScalar(RF-.06)).setX(x);FG.add(pickable(w,n,SC));NUC.push(n.position.clone())});
 const MI=[];for(let i=0;i<(low?10:18);i++){const x=XL+.6+rnd()*(XR-XL-1.2),a=(rnd()*2-1)*1.2,r=RF-.1;MI.push(V(x,Math.sin(a)*r,Math.cos(a)*r))}
 const mi=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),mat('#e0823a'),MI.length);MI.forEach((p,i)=>{M.compose(p,new THREE.Quaternion(),V(.3,.08,.08));mi.setMatrixAt(i,M)});FG.add(pickable(w,mi,SC));
 /* zenuw met motorisch eindplaatje bovenop de vezel (bij x = 0, schuift niet mee bij samentrekken) */
 const nv=[V(-2.4,4.6,-1.2),V(-1.4,3.4,-.8),V(-.4,2.1,-.5),V(0,RF+.12,-.35)];const nC=new THREE.CatmullRomCurve3(nv);
 g.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(nC,30,.09,8),mat('#e8c547',{roughness:.4})),SC));
 const pl=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),mat('#e8c547',{roughness:.4}));pl.scale.set(.55,.09,.4);pl.position.set(0,RF+.05,-.35);g.add(pickable(w,pl,SC));
 /* vergroot stukje spierfibril (sarcomeer) met actine en myosine: alleen verdiepend */
 const SG=new THREE.Group();SG.position.set(2.6,3.4,-.6);g.add(SG);
 const zM=mat('#334155'),aM=mat('#7fd3e6',{roughness:.4}),myM=mat('#8e5bd0',{roughness:.45});const ZL=[];
 const zg=new THREE.BoxGeometry(.06,1.5,.5);[-1,1].forEach(s=>{const z=new THREE.Mesh(zg,zM);SG.add(pickable(w,z,SC));ZL.push({m:z,s,act:[]})});
 const rows=[-.54,-.18,.18,.54];
 const myo=[];[-.36,0,.36].forEach(y=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,1.5,8),myM);m.rotation.z=Math.PI/2;m.position.y=y;SG.add(pickable(w,m,SC));myo.push(m);
  for(let k=0;k<12;k++){const x=-.68+k*(1.36/11);if(Math.abs(x)<.12)continue;const hd=new THREE.Mesh(new THREE.SphereGeometry(.045,6,5),myM);hd.position.set(x,y+(k%2?.07:-.07),0);SG.add(pickable(w,hd,SC))}});
 ZL.forEach(z=>rows.forEach(y=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,1.15,6),aM);a.rotation.z=Math.PI/2;a.position.y=y;SG.add(pickable(w,a,SC));z.act.push(a)}));
 const lnM=new THREE.LineDashedMaterial({color:'#f6c6c1',dashSize:.1,gapSize:.07});
 const guide=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([V(2.0,RF*.6,-.3),V(1.0,2.65,-.6),V(2.6,RF*.6,-.3),V(4.2,2.65,-.6)]),lnM);guide.computeLineDistances();g.add(guide);
 const t3=()=>tw()>=3;
 /* stand: k = 0 ontspannen, 1 samengetrokken */
 const setK=k=>{FG.scale.set(1-.22*k,1+.12*k,1+.12*k);const h=1.55-.42*k;ZL.forEach(z=>{z.m.position.x=z.s*h;z.act.forEach(a=>a.position.x=z.s*(h-.6))});SG.visible=guide.visible=t3()};
 /* animatie: rust - impuls - samentrekken - ontspannen */
 const B=batch(w,null,10,0);B.S.userData.fx=1;
 const kAt=T=>T<4.6?seg(T,3.0,4.2):1-seg(T,4.8,6.2);
 function cRun(T){T=Math.max(0,T||0);const k=kAt(T);setK(k);cRun.k=k;const on=T>=1.4&&T<3.4;
  for(let i=0;i<10;i++){if(!on||i>=5){B.hs(i);continue}const u=((T-1.4)*.9+i/5)%1;B.s(i,nC.getPoint(u),.13,'#fff3a3')}B.up()}
 cRun(0);
 const vw=()=>t3()&&isVwo();
 w.procs={[SC]:{run:cRun,steps:()=>[
  {a:0,b:1.4,x:['De spiercel is ontspannen. Hij is lang en dun.',t3()?'De spiervezel is in rust. In elke spierfibril liggen dunne actinedraden en dikke myosinedraden half over elkaar heen.':'De spiercel (spiervezel) is ontspannen: lang en dun. Een spiercel is heel lang en heeft meerdere kernen.']},
  {a:1.4,b:3.0,x:['Vanuit de hersenen komt een signaal via een zenuw naar de spiercel.',t3()?'Een impuls komt via een bewegingszenuwcel bij het motorisch eindplaatje. Daar wordt de impuls doorgegeven aan de spiervezel.':'Vanuit de hersenen komt een signaal (impuls) via een zenuw naar de spiercel. Zonder signaal trekt een skeletspier niet samen.']},
  {a:3.0,b:4.6,x:['De spiercel trekt samen. Hij wordt korter en dikker.',vw()?'De spiervezel trekt samen: de myosinekopjes trekken de actinedraden naar het midden. De draden schuiven over elkaar, ze worden zelf niet korter. Zo wordt elke sarcomeer korter. Dit kost energie (ATP) uit de mitochondriën.':t3()?'De spiervezel trekt samen: de actinedraden schuiven tussen de myosinedraden naar het midden. De draden worden zelf niet korter, maar ze schuiven over elkaar. Dit kost energie uit de mitochondriën.':'De spiercel trekt samen: hij wordt korter en dikker. Alle spiercellen samen maken de spier korter, zodat de pees aan het bot trekt. Dit kost energie.']},
  {a:4.6,b:6.4,x:['Het signaal stopt. De spiercel ontspant. Een andere spier trekt hem weer lang.',t3()?'Stopt de impuls, dan ontspant de vezel. Een spier kan zelf niet langer worden: de tegenspier (antagonist) rekt hem weer uit en de draden schuiven terug.':'Stopt het signaal, dan ontspant de spiercel. Een spier kan alleen trekken, niet duwen: de tegenspier (bijvoorbeeld de strekspier) trekt hem weer lang.']}],
  dyn:T=>{const k=cRun.k||0,o=w.extra.filter(q=>(!q.min||tierOf(q.t)>=q.min)&&(!q.when||q.when())).map(q=>{const p=q.p.clone();if(q.fg)p.set(p.x*(1-.22*k),p.y*(1+.12*k),p.z*(1+.12*k));return lab(p,typeof q.x==='function'?q.x():q.x)});if(T<=0)return o;const e=tw()===1;
   if(T>=1.4&&T<3.0)o.push(lab(nC.getPoint(.35).add(V(-.2,.2,0)),e?'signaal via de zenuw':'impuls via de zenuw'));
   if(T>=3.0&&T<4.6)o.push(lab(V(-1.2,-RF-.9,.4),'korter en dikker'));
   if(T>=4.6)o.push(lab(V(-1.2,-RF-.9,.4),e?'wordt weer lang getrokken':'wordt uitgerekt door de tegenspier'));
   return o}}};
 const at=(x,y,z)=>V(x,y,z);
 w.extra=[{p:at(-5.2,-RF*.72,-RF*.72),x:'celmembraan',t:SC,fg:1},
  {p:NUC[0].clone(),x:()=>tw()===1?'celkernen':'meerdere kernen',t:SC,fg:1},
  {p:at(1.6,-.3,RF-.15),x:()=>tw()>=3?'spierfibrillen':'eiwitdraadjes',t:SC,min:2,fg:1},
  {p:at(4.3,-.75,RF-.4),x:'dwarsstrepen',t:SC,min:2,fg:1},
  {p:(MI.filter(q=>q.x>-1.5&&q.x<1.5).sort((a,b)=>a.y-b.y)[0]||MI[2]).clone(),x:'mitochondriën',t:SC,min:2,fg:1},
  {p:nv[1].clone(),x:()=>tw()>=3?'zenuw met motorisch eindplaatje':'zenuw',t:SC},
  {p:at(2.6,4.35,-.6),x:'één stukje spierfibril, vergroot',t:SC,when:t3},
  {p:at(2.6,3.4+.54,-.55),x:'actine (dun)',t:SC,when:t3},
  {p:at(2.6,3.4,-.55),x:'myosine (dik)',t:SC,when:t3}];
 w.anchors={};w.focus={[SC]:[V(-.4,1.0,0),17.5*CM]};w.view={[SC]:V(.18,.32,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#e8a29e','celmembraan'],['#a83c3c','spierfibrillen met dwarsstrepen'],['#8b7fc9','kernen'],['#e0823a','mitochondriën'],['#e8c547','zenuw']].concat(t3()?[['#7fd3e6','actine'],['#8e5bd0','myosine']]:[]))});
 Object.defineProperty(w,'legends',{get:()=>({[SC]:w.legend})});
 return w}

/* ---------- bot: pijpbeen overlangs doorgesneden, met vergrote stukjes beenweefsel en kraakbeen ---------- */
function buildBot(){const CM=MOB>1?MOB*1.6:1;const TP='bot',BW='botweefsel',KB='kraakbeen';
 const w=newWorld({minD:1.8,maxD:30*CM,defD:16*CM,home:[.25,.55],has:[TP,BW,KB]});const g=w.group;seed=131;
 const tw=()=>tierOf(TP);const mat=(c,o)=>std(c,Object.assign({roughness:.6,bump:0},o||{}));
 const enc=t=>{t.encoding=THREE.sRGBEncoding;return t};
 /* profiel: schacht (x < 0.6) en verbreed uiteinde met kraakbeen (x tot 3.5) */
 const XS=-6,XE=3.5;const R=x=>{if(x<.6)return .85;if(x<3.0){const u=(x-.6)/2.4;return .85+.75*Math.pow(Math.sin(u*Math.PI/2),1.4)}const u=(x-3.0)/(XE-3.0);return 1.6*Math.sqrt(Math.max(0,1-u*u))};
 const tC=x=>x<.6?.3:x<1.6?.3-.2*(x-.6):.1;/* dikte compact been */
 const KB0=2.75;/* vanaf hier kraakbeen over het uiteinde */
 const CUT=[new THREE.Plane(V(0,0,-1),0)];
 const pr=[];const N=70;for(let i=0;i<=N;i++){const x=XS+(XE-XS)*i/N;pr.push(new THREE.Vector2(Math.max(.001,R(x)),x))}
 const lat=(pts,c,o)=>{const gg=new THREE.LatheGeometry(pts,48);gg.rotateZ(-Math.PI/2);return new THREE.Mesh(gg,mat(c,Object.assign({clippingPlanes:CUT,side:THREE.DoubleSide},o||{})))};
 g.add(pickable(w,lat(pr.filter(v=>v.y<=KB0+.05),'#e7dcc2'),TP));
 const kp=[];for(let i=0;i<=24;i++){const x=KB0-.05+(XE+.12-KB0+.05)*i/24;kp.push(new THREE.Vector2(Math.max(.001,(x>XE?0:R(Math.min(x,XE)))+.12*Math.min(1,(x-KB0+.05)/.4)),x))}kp[kp.length-1].x=.001;
 g.add(pickable(w,lat(kp,'#cfe3ee',{roughness:.3}),KB));
 /* snijvlak: één vlak met een geschilderde textuur (compact been, mergholte, sponsachtig been, kraakbeen) */
 const X0=XS,X1=XE+.2,Y0=-1.9,Y1=1.9,CW=1400,CH=Math.round(CW*(Y1-Y0)/(X1-X0));
 const cv=document.createElement('canvas');cv.width=CW;cv.height=CH;const c=cv.getContext('2d');
 const px=x=>(x-X0)/(X1-X0)*CW,py=y=>(Y1-y)/(Y1-Y0)*CH;
 const poly=(f,a,b)=>{c.beginPath();const n=160;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;c.lineTo(px(x),py(f(x)))}for(let i=n;i>=0;i--){const x=a+(b-a)*i/n;c.lineTo(px(x),py(-f(x)))}c.closePath()};
 const RK=x=>x<KB0?R(x):R(Math.min(x,XE))+.12*Math.min(1,(x-KB0)/.4);
 poly(RK,XS,XE+.12);c.fillStyle='#cfe3ee';c.fill();
 poly(R,XS,XE);c.fillStyle='#efe6d0';c.fill();
 const Ri=x=>Math.max(0,R(x)-tC(x));
 c.save();poly(Ri,XS,XE-.08);c.clip();
 c.fillStyle='#efcf63';c.fillRect(0,0,px(1.1),CH);
 const gr=c.createLinearGradient(px(.6),0,px(1.5),0);gr.addColorStop(0,'#efcf63');gr.addColorStop(1,'#b8463f');c.fillStyle=gr;c.fillRect(px(.6),0,px(1.5)-px(.6),CH);c.fillStyle='#b8463f';c.fillRect(px(1.5),0,CW,CH);
 /* balkjes van sponsachtig been */
 c.strokeStyle='#eadfc4';c.lineCap='round';for(let i=0;i<(low?260:420);i++){const x=.9+rnd()*(XE-.9),y=(rnd()*2-1)*R(x);const a=rnd()*Math.PI,l=.1+rnd()*.28;c.lineWidth=2+rnd()*4*(x>1.3?1:.5);c.beginPath();c.moveTo(px(x),py(y));c.lineTo(px(x+Math.cos(a)*l),py(y+Math.sin(a)*l));c.stroke()}
 c.restore();
 /* fijne lijntjes in het compacte been */
 c.strokeStyle='rgba(170,150,110,.35)';c.lineWidth=1;for(let k=0;k<6;k++){const f=x=>R(x)-tC(x)*(k+.5)/6;[1,-1].forEach(s=>{c.beginPath();for(let i=0;i<=120;i++){const x=XS+(1.2-XS)*i/120;c.lineTo(px(x),py(s*f(x)))}c.stroke()})}
 const fT=enc(new THREE.CanvasTexture(cv));
 const sh=new THREE.Shape();const n=200;for(let i=0;i<=n;i++){const x=XS+(XE+.12-XS)*i/n;const p=[px(x),RK(x)];sh.lineTo(x,RK(x))}for(let i=n;i>=0;i--){const x=XS+(XE+.12-XS)*i/n;sh.lineTo(x,-RK(x))}
 const fg=new THREE.ShapeGeometry(sh);const pa=fg.attributes.position,uv=[];for(let i=0;i<pa.count;i++){uv.push((pa.getX(i)-X0)/(X1-X0),(pa.getY(i)-Y0)/(Y1-Y0))}fg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 const face=new THREE.Mesh(fg,mat('#ffffff',{map:fT,side:THREE.DoubleSide,roughness:.7}));face.position.z=.002;g.add(pickable(w,face,TP));
 /* afgezaagd uiteinde van de schacht: halve ring + mergholte */
 const er=new THREE.Mesh(new THREE.RingGeometry(.85-.3,.85,40,1,Math.PI,Math.PI),mat('#efe6d0',{side:THREE.DoubleSide}));er.rotation.y=Math.PI/2;er.position.x=XS;g.add(pickable(w,er,TP));
 const em=new THREE.Mesh(new THREE.CircleGeometry(.55,30,Math.PI,Math.PI),mat('#efcf63',{side:THREE.DoubleSide}));em.rotation.y=Math.PI/2;em.position.x=XS-.001;g.add(pickable(w,em,TP));
 /* ---- vergroot stukje beenweefsel (boven de schacht) ---- */
 const BWp=V(-3.4,3.0,-.3),bx=2.6,by=.8,bz=1.8;
 const oc=document.createElement('canvas');oc.width=520;oc.height=360;const o=oc.getContext('2d');o.fillStyle='#efe3c6';o.fillRect(0,0,520,360);
 const ost=[[120,110,95],[330,90,85],[230,265,100],[450,260,80],[40,290,70]],LAC=[];
 ost.forEach(([x,y,r])=>{for(let k=r;k>14;k-=11){o.strokeStyle=(k/11)%2<1?'rgba(190,165,120,.75)':'rgba(220,200,160,.75)';o.lineWidth=6;o.beginPath();o.arc(x,y,k,0,6.283);o.stroke()}
  o.fillStyle='#7a2626';o.beginPath();o.arc(x,y,12,0,6.283);o.fill();o.fillStyle='#d23b3b';o.beginPath();o.arc(x-3,y-2,5,0,6.283);o.fill();
  for(let k=r-6;k>20;k-=22){const m=Math.round(k/9);for(let j=0;j<m;j++){const a=j/m*6.283+k;const lx=x+Math.cos(a)*k,ly=y+Math.sin(a)*k;if(lx<8||lx>512||ly<8||ly>352)continue;
   o.strokeStyle='rgba(90,60,40,.45)';o.lineWidth=1;for(let q=0;q<4;q++){const b=a+(q-1.5)*.9;o.beginPath();o.moveTo(lx,ly);o.lineTo(lx+Math.cos(b)*9,ly+Math.sin(b)*9);o.stroke()}
   o.fillStyle='#5a3d6e';o.save();o.translate(lx,ly);o.rotate(a+Math.PI/2);o.beginPath();o.ellipse(0,0,6,2.6,0,0,6.283);o.fill();o.restore();LAC.push([lx/520,ly/360])}}});
 const sc=document.createElement('canvas');sc.width=256;sc.height=64;const s2=sc.getContext('2d');s2.fillStyle='#efe3c6';s2.fillRect(0,0,256,64);for(let i=0;i<14;i++){s2.fillStyle=i%2?'rgba(190,165,120,.6)':'rgba(220,200,160,.5)';s2.fillRect(0,i*4.6,256,2.4)}
 [[40,32],[150,32]].forEach(([x])=>{s2.fillStyle='#7a2626';s2.fillRect(0,28,256,8)});
 const topT=enc(new THREE.CanvasTexture(oc)),sideT=enc(new THREE.CanvasTexture(sc));
 const sm=mat('#ffffff',{map:sideT}),tm=mat('#ffffff',{map:topT,roughness:.55});
 const bwb=new THREE.Mesh(new THREE.BoxGeometry(bx,by,bz),[sm,sm,tm,sm,sm,sm]);bwb.position.copy(BWp);g.add(pickable(w,bwb,BW));
 /* botcellen als kleine 3D-puntjes op het bovenvlak (voor het aanwijzen) */
 const bc=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),mat('#5a3d6e'),Math.min(LAC.length,60));const M=new THREE.Matrix4();const BCp=[];
 LAC.slice(0,60).forEach(([u,v],i)=>{const p=V(BWp.x-bx/2+u*bx,BWp.y+by/2+.006,BWp.z-bz/2+v*bz);BCp.push(p);M.compose(p,new THREE.Quaternion(),V(.03,.012,.015));bc.setMatrixAt(i,M)});g.add(pickable(w,bc,BW));
 /* ---- vergroot stukje kraakbeen (boven het uiteinde) ---- */
 const KBp=V(2.9,3.0,-.2),kx=1.9,ky=.7,kz=1.5;
 const kc=document.createElement('canvas');kc.width=380;kc.height=300;const k2=kc.getContext('2d');k2.fillStyle='#d6e7ee';k2.fillRect(0,0,380,300);
 for(let i=0;i<300;i++){k2.fillStyle=`rgba(255,255,255,${.05+rnd()*.08})`;k2.beginPath();k2.arc(rnd()*380,rnd()*300,4+rnd()*14,0,6.283);k2.fill()}
 const KC=[];let tr=0;while(KC.length<16&&tr<2000){tr++;const x=30+rnd()*320,y=30+rnd()*240;if(KC.some(q=>Math.hypot(q[0]-x,q[1]-y)<62))continue;KC.push([x,y])}
 const KCe=[];KC.forEach(([x,y],i)=>{const nn=i%3===0?4:i%3===1?2:1,a=rnd()*3;k2.fillStyle='rgba(175,205,220,.9)';k2.beginPath();k2.ellipse(x,y,nn>2?24:nn>1?20:12,nn>2?20:12,a,0,6.283);k2.fill();
  for(let j=0;j<nn;j++){const dx=nn===1?0:Math.cos(a+j/nn*6.283)*(nn>2?9:7),dy=nn===1?0:Math.sin(a+j/nn*6.283)*(nn>2?8:5);k2.fillStyle='#f4f8fb';k2.beginPath();k2.ellipse(x+dx,y+dy,7,6,0,0,6.283);k2.fill();k2.fillStyle='#6a4f8a';k2.beginPath();k2.arc(x+dx,y+dy,3.2,0,6.283);k2.fill();KCe.push([(x+dx)/380,(y+dy)/300])}});
 const kT=enc(new THREE.CanvasTexture(kc));const ks=mat('#cfe3ee',{roughness:.3}),kt=mat('#ffffff',{map:kT,roughness:.3});
 const kbb=new THREE.Mesh(new THREE.BoxGeometry(kx,ky,kz),[ks,ks,kt,ks,ks,ks]);kbb.position.copy(KBp);g.add(pickable(w,kbb,KB));
 const kcm=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),mat('#6a4f8a'),KCe.length);const KCp=[];KCe.forEach(([u,v],i)=>{const p=V(KBp.x-kx/2+u*kx,KBp.y+ky/2+.006,KBp.z-kz/2+v*kz);KCp.push(p);M.compose(p,new THREE.Quaternion(),V(.03,.012,.03));kcm.setMatrixAt(i,M)});g.add(pickable(w,kcm,KB));
 /* hulplijnen */
 const dl=(a,b)=>{const pts=[];a.forEach((p,i)=>pts.push(p,b[i]));const l=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineDashedMaterial({color:'#f2e9c9',dashSize:.12,gapSize:.08}));l.computeLineDistances();g.add(l)};
 dl([V(-3.9,.7,.01),V(-2.9,.7,.01)],[V(BWp.x-bx/2,BWp.y-by/2,BWp.z+bz/2),V(BWp.x+bx/2,BWp.y-by/2,BWp.z+bz/2)]);
 dl([V(3.15,1.05,.01),V(3.5,.15,.01)],[V(KBp.x-kx/2,KBp.y-ky/2,KBp.z+kz/2),V(KBp.x+kx/2,KBp.y-ky/2,KBp.z+kz/2)]);
 const sq=[V(-3.9,.55,.01),V(-2.9,.55,.01),V(-2.9,.85,.01),V(-3.9,.85,.01)];g.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(sq),new THREE.LineBasicMaterial({color:'#f2e9c9'})));
 /* labels */
 const nb=()=>S.topic===TP,top=(p,dy)=>p.clone().add(V(0,dy||0,0));
 const ost0=ost[0],oc0=V(BWp.x-bx/2+ost0[0]/520*bx,BWp.y+by/2,BWp.z-bz/2+ost0[1]/360*bz);
 w.extra=[{p:V(-1.2,R(-1.2)-.14,.01),x:'compact been',t:TP,when:nb,min:2},
  {p:V(-2.0,0,.01),x:()=>tw()===1?'mergholte met beenmerg':'mergholte met geel beenmerg',t:TP,when:nb},
  {p:V(2.0,-.3,.01),x:()=>tw()===1?'sponsachtig been':'sponsachtig been met rood beenmerg',t:TP,when:nb},
  {p:V(XE+.08,.45,.01),x:'kraakbeen ›',t:KB,when:nb},
  {p:V(-5.2,R(-5.2)+.02,-.3),x:()=>tw()===1?'bot':'pijpbeen (bot)',t:TP,when:nb},
  {p:top(BWp,by/2+.3),x:'beenweefsel, vergroot ›',t:BW,when:nb},
  {p:top(KBp,ky/2+.3),x:'kraakbeenweefsel, vergroot ›',t:KB,when:nb},
  {p:BCp[5]||BCp[0],x:'botcel',t:BW,only:1},
  {p:V(BWp.x+bx*.25,BWp.y+by/2,BWp.z+bz*.3),x:()=>tw()===1?'tussencelstof: kalk en lijmstof':'tussencelstof (kalkzouten en lijmstof)',t:BW,only:1},
  {p:oc0,x:'kanaaltje met bloedvat',t:BW,only:1,min:2},
  {p:KCp[0],x:'kraakbeencel',t:KB,only:1},
  {p:V(KBp.x+kx*.3,KBp.y+ky/2,KBp.z+kz*.3),x:()=>tw()===1?'tussencelstof: lijmstof':'tussencelstof (lijmstof, geen kalk)',t:KB,only:1},
  {p:V(KBp.x-kx/2,KBp.y,KBp.z+kz/2),x:'geen bloedvaten',t:KB,only:1,min:3}];
 w.anchors={};
 w.zoom=[BW,KB];w.focus={[TP]:[V(-1.0,1.0,0),24*CM],[BW]:[BWp.clone(),5.2*CM],[KB]:[KBp.clone(),4.4*CM]};
 w.view={[TP]:V(.05,.32,1),[BW]:V(-.25,1.1,.85),[KB]:V(.2,1.1,.85)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG(tw()===1?[['#efe6d0','bot'],['#efcf63','beenmerg'],['#b8463f','beenmerg (rood)'],['#cfe3ee','kraakbeen'],['#5a3d6e','botcel / kraakbeencel']]:[['#efe6d0','compact been'],['#efcf63','geel beenmerg'],['#b8463f','rood beenmerg'],['#cfe3ee','kraakbeen'],['#5a3d6e','botcellen'],['#6a4f8a','kraakbeencellen'],['#7a2626','kanaaltje met bloedvat']])});
 return w}

/* ---------- arm: buigspier en strekspier (antagonisten) ---------- */
function buildArm(){const CM=MOB>1?MOB*1.5:1;const TP='armspieren';
 const w=newWorld({minD:3,maxD:30*CM,defD:14*CM,home:[.15,.2],has:[TP],noIso:[TP]});const g=w.group;seed=151;
 const tw=()=>tierOf(TP);const mat=(c,o)=>std(c,Object.assign({roughness:.55,bump:0},o||{}));
 const boneM=mat('#ece2cb',{roughness:.6}),tenM=mat('#f4efe6',{roughness:.4});
 const cyl=(a,b,r,m)=>{const d=b.clone().sub(a),L=d.length();const ms=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.92,L,16),m);ms.position.copy(a).add(b).multiplyScalar(.5);ms.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return ms};
 const ball=(p,r,m,s)=>{const b=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),m);b.position.copy(p);if(s)b.scale.copy(s);return b};
 /* schouder (schouderblad, vereenvoudigd) en opperarmbeen */
 const SH=V(0,4.1,0),EL=V(0,0,0);
 g.add(pickable(w,ball(V(-.3,4.0,-.6),1,boneM,V(.85,1.15,.16)),TP));
 g.add(pickable(w,ball(SH,.42,boneM),TP));g.add(pickable(w,cyl(V(0,3.8,0),V(0,.25,0),.2,boneM),TP));
 g.add(pickable(w,ball(V(0,.12,0),.32,boneM,V(1.25,.8,1)),TP));
 /* onderarm draait om de elleboog */
 const FA=new THREE.Group();g.add(FA);
 FA.add(pickable(w,cyl(V(-.04,-.1,.1),V(-.04,-3.3,.12),.13,boneM),TP));FA.add(pickable(w,cyl(V(.06,-.12,-.12),V(.1,-3.3,-.14),.12,boneM),TP));
 FA.add(pickable(w,ball(V(-.27,.08,.08),.17,boneM),TP));/* uitsteeksel van de ellepijp achter de elleboog */
 FA.add(pickable(w,ball(V(.02,-3.55,0),.33,mat('#e9cdb8'),V(1,1.25,.55)),TP));/* hand (vereenvoudigd) */
 /* spier: spoelvorm met pezen aan beide uiteinden */
 const spG=(()=>{const pts=[];for(let i=0;i<=24;i++){const y=i/24;pts.push(new THREE.Vector2(Math.max(.02,Math.pow(Math.sin(Math.PI*y),.75)),y-.5))}return new THREE.LatheGeometry(pts,24)})();
 const mk=(c,r0)=>{const m=mat(c,{roughness:.5});const body=new THREE.Mesh(spG,m);g.add(pickable(w,body,TP));const t1=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,1,8),tenM),t2=new THREE.Mesh(new THREE.CylinderGeometry(.07,.06,1,8),tenM);g.add(pickable(w,t1,TP),pickable(w,t2,TP));return{body,t1,t2,m,r0,c0:new THREE.Color(c)}};
 const BI=mk('#b4524d',.42),TR=mk('#b4524d',.46);
 const place=(o,A,B,tl,L0,act)=>{const d=B.clone().sub(A),L=d.length(),u=d.clone().normalize();const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),u);
  const a=A.clone().add(u.clone().multiplyScalar(tl[0])),b=B.clone().sub(u.clone().multiplyScalar(tl[1]));const bl=a.distanceTo(b);
  const r=o.r0*Math.pow(L0/Math.max(.5,bl),.85);o.body.position.copy(a).add(b).multiplyScalar(.5);o.body.quaternion.copy(q);o.body.scale.set(r,bl,r*.85);
  [[o.t1,A,a],[o.t2,b,B]].forEach(([t,p,s])=>{t.position.copy(p).add(s).multiplyScalar(.5);t.quaternion.copy(q);t.scale.set(1,p.distanceTo(s),1)});
  o.m.color.copy(o.c0).lerp(new THREE.Color('#e5372f'),act).convertSRGBToLinear();o.m.emissive=new THREE.Color('#5a0d0a').multiplyScalar(act*.6);return bl};
 const BO=V(.42,3.85,.12),TO=V(-.42,3.7,-.05);
 const ins=phi=>{const d=V(Math.sin(phi),-Math.cos(phi),0),n=V(Math.cos(phi),Math.sin(phi),0);return{bi:d.clone().multiplyScalar(.75).add(n.clone().multiplyScalar(.2)),tr:n.clone().multiplyScalar(-.27).add(d.clone().multiplyScalar(-.08))}};
 const i0=ins(0);const LB0=BO.distanceTo(i0.bi)-.9,LT0=TO.distanceTo(i0.tr)-.75;
 let st={phi:0,ab:0,at:0};
 const setArm=(phi,ab,at)=>{FA.rotation.z=phi;const I=ins(phi);st={phi,ab,at,lb:place(BI,BO,I.bi,[.45,.45],LB0,ab),lt:place(TR,TO,I.tr,[.35,.4],LT0,at),I}};
 /* animatie */
 const PH=2.15;const phiAt=T=>PH*(T<4.4?seg(T,1.5,3.3):1-seg(T,4.5,6.3));
 const abAt=T=>T<1.4?0:T<4.4?1:1-seg(T,4.4,4.7),atAt=T=>T<4.4?(T<.8?.0:0):seg(T,4.4,4.7);
 /* zenuwsignaal (gele bolletjes) naar de spier die samentrekt */
 const B=batch(w,null,8,0);B.S.userData.fx=1;
 function aRun(T){T=Math.max(0,T||0);setArm(phiAt(T),T>0?abAt(T):0,T>0?atAt(T):0);let n=0;const sig=(T>=1.2&&T<2.2)?BI:(T>=4.2&&T<5.2)?TR:null,t0=sig===BI?1.2:4.2;
  for(let i=0;i<8;i++){if(!sig||i>=4){B.hs(n++);continue}const u=((T-t0)*1.2+i/4)%1;const tgt=sig.body.position;B.s(n++,V(tgt.x+(sig===BI?1.6:-1.6)*(1-u),tgt.y+1.4*(1-u),.6),.1,'#fff3a3')}B.up()}
 aRun(0);
 const t1=()=>tw()===1,t3=()=>tw()>=3;
 w.procs={[TP]:{run:aRun,steps:()=>[
  {a:0,b:1.4,x:['De arm is gestrekt. Voor op de bovenarm ligt de buigspier (biceps), achter de strekspier (triceps).',t3()?'Uitgangshouding: gestrekte arm. Biceps en triceps zijn antagonisten: ze liggen aan weerszijden van het ellebooggewricht (een scharniergewricht) en zijn met pezen aan de botten vastgemaakt.':'De arm is gestrekt. De buigspier (biceps) ligt aan de voorkant van de bovenarm, de strekspier (triceps) aan de achterkant. Beide zitten met pezen vast aan de botten.']},
  {a:1.4,b:3.4,x:['Je buigt je arm. De buigspier krijgt een signaal en trekt samen: hij wordt korter en dikker. De pees trekt de onderarm omhoog.',t3()?'Via een bewegingszenuw komt een impuls bij de biceps: de spiervezels trekken samen. De pees trekt aan het spaakbeen en de onderarm draait om het ellebooggewricht. De triceps is ontspannen en wordt uitgerekt.':'Via een zenuw krijgt de buigspier een signaal. Hij trekt samen en wordt korter en dikker. De pees trekt de onderarm omhoog. De strekspier is ontspannen en wordt uitgerekt.']},
  {a:3.4,b:4.4,x:['De arm is gebogen. De strekspier is nu lang en dun.',t3()?'De arm is gebogen. De biceps houdt spanning; de triceps is passief uitgerekt. Een spier kan alleen trekken, dus om terug te gaan is de andere spier nodig.':'De arm is gebogen. De strekspier is uitgerekt. De buigspier kan de arm niet terugduwen: een spier kan alleen trekken.']},
  {a:4.4,b:6.4,x:['Je strekt je arm. Nu trekt de strekspier samen. De buigspier ontspant en wordt weer lang.',t3()?'Nu krijgt de triceps een impuls en trekt samen; via de pees aan het uitsteeksel van de ellepijp strekt hij de arm. De biceps ontspant en wordt uitgerekt. Zo werken antagonisten steeds om en om.':'Nu krijgt de strekspier een signaal en trekt samen. De arm gaat weer recht. De buigspier ontspant en wordt uitgerekt. Buigspier en strekspier werken elkaar tegen: het zijn antagonisten.']}],
  dyn:T=>{const I=st.I||ins(0),fa=x=>x.clone().applyAxisAngle(V(0,0,1),st.phi);const o=[];
   o.push(lab(BI.body.position.clone().add(V(.75,.35,0)),t1()?'buigspier':'buigspier (biceps)'));
   o.push(lab(TR.body.position.clone().add(V(-.8,.35,0)),t1()?'strekspier':'strekspier (triceps)'));
   o.push(lab(V(0,3.35,.2),t1()?'bovenarmbot':'opperarmbeen'));
   o.push(lab(fa(V(0,-2.2,0)),t1()?'onderarm':'spaakbeen en ellepijp'));
   o.push(lab(V(-.3,-.15,.35),t3()?'elleboog (scharniergewricht)':'elleboog'));
   o.push(lab(I.bi.clone().add(BO).multiplyScalar(.5).lerp(I.bi,.85),'pees'));
   if(T>0){if(T>=1.4&&T<4.4)o.push(lab(BI.body.position.clone().add(V(1.1,-.5,0)),'trekt samen'));if(T>=1.6&&T<4.6)o.push(lab(TR.body.position.clone().add(V(-1.15,-.6,0)),t1()?'wordt uitgerekt':'ontspannen, uitgerekt'));
    if(T>=4.4){o.push(lab(TR.body.position.clone().add(V(-1.15,-.5,0)),'trekt samen'));if(T>=4.6)o.push(lab(BI.body.position.clone().add(V(1.1,-.6,0)),t1()?'wordt uitgerekt':'ontspannen, uitgerekt'))}}
   return o}}};
 w.extra=[{p:V(.9,2.6,0),x:'één spier van dichtbij ›',t:'spier'}];
 w.anchors={};w.focus={[TP]:[V(.5,.6,0),14.5*CM]};w.view={[TP]:V(.12,.12,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#e5372f','spier die samentrekt'],['#b4524d','ontspannen spier'],['#f4efe6','pees'],['#ece2cb','bot'],['#fff3a3','signaal via de zenuw']])});
 Object.defineProperty(w,'legends',{get:()=>({[TP]:w.legend})});
 return w}

/* ---------- bloem (wereld bloem, meeldraad, stamper, zaadbeginsel; 1 dec, naar de referentie van de docent) ---------- */
/* blad/kroonblad als oppervlak: P(u,v) geeft het punt; kleur per hoekpunt (u = lengte 0..1, v = breedte -1..1) */
