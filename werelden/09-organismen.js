/* BioSphere – Werelden: indeling van organismen en orgaanstelsels */
const tE=(m,p,s,r)=>{const e=new THREE.Mesh(new THREE.SphereGeometry(1,28,20),m);e.position.set(...p);e.scale.set(...s);if(r)e.rotation.set(...r);return e};
const tLimb=(m,a,b,r1,r2)=>{a=V(...a);b=V(...b);const d=b.clone().sub(a),L=d.length();const c=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,L,20),m);c.position.copy(a).add(b).multiplyScalar(.5);c.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return c};
const tTube=(m,pts,r,n)=>fTube(pts.map(p=>V(...p)),r,m,n||24);
const TAXM={
 bacStaaf:M=>{const G=new THREE.Group(),m=M('#6fd3c3',{roughness:.35,transparent:true,opacity:.92});G.add(tE(m,[0,0,0],[1,.36,.36]));for(let i=0;i<3;i++)G.add(tTube(M('#a7e6dc'),[[-.95,(i-1)*.15,0],[-1.4,(i-1)*.3+.15,.1],[-1.8,(i-1)*.25-.1,-.1],[-2.3,(i-1)*.35+.1,0]],.025,20));G.add(tE(M('#2f8f86'),[.1,0,0],[.5,.14,.14]));return G},
 bacBol:M=>{const G=new THREE.Group(),m=M('#8fb7e8',{roughness:.35});for(let i=0;i<7;i++){const a=i*.55;G.add(tE(m,[Math.cos(a)*i*.12-.4,i*.42,Math.sin(a)*.2],[.3,.3,.3]))}return G},
 bacSpiraal:M=>{const pts=[];for(let i=0;i<=60;i++){const t=i/60;pts.push([t*2.6-1.3,.22*Math.cos(t*Math.PI*6),.22*Math.sin(t*Math.PI*6)])}const G=new THREE.Group();G.add(tTube(M('#c08fe0',{roughness:.35}),pts,.11,120));return G},
 paddenstoel:M=>{const G=new THREE.Group();G.add(fLathe([[.22,0],[.2,.6],[.17,1.2],[.2,1.5],[.001,1.52]],M('#f3ede0'),24));G.add(fLathe([[.45,1.0],[.43,1.03],[.001,1.03]],M('#f6f0dc'),24));
  G.add(fLathe([[.001,1.42],[.85,1.45],[.95,1.55],[.85,1.85],[.55,2.08],[.001,2.15]],M('#d33a2c',{roughness:.4}),36));G.add(fLathe([[.12,1.44],[.86,1.47],[.001,1.47]],M('#efe3c4'),36));
  const wm=M('#fbf6ea');for(let i=0;i<14;i++){const a=i*2.4,r=.25+.6*((i*37%10)/10);const y=2.12-r*r*.6;G.add(tE(wm,[Math.cos(a)*r,y,Math.sin(a)*r],[.07,.03,.07]))}return G},
 broodschimmel:M=>{const G=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(2.2,.4,1.8),M('#e8cf98',{roughness:.9}));G.add(b);const k=new THREE.Mesh(new THREE.BoxGeometry(2.3,.38,1.9),M('#a8682f',{roughness:.9}));k.position.y=-.03;G.add(k);
  const hm=M('#f4f4ee',{roughness:.6});for(let i=0;i<22;i++){const x=-.8+(i*0.37%1.6),z=-.6+(i*0.53%1.2);const h=.25+(i%5)*.07;G.add(tTube(hm,[[x,.2,z],[x+.04,.2+h*.5,z+.03],[x,.2+h,z]],.012,6));G.add(tE(M(i%3?'#2a2a2a':'#4a5a3a'),[x,.22+h,z],[.05,.05,.05]))}
  for(let i=0;i<10;i++){const x=-.9+i*.2;G.add(tTube(hm,[[x,.21,-.7],[x+.1,.22,-.2],[x-.05,.21,.3],[x+.08,.22,.7]],.008,10))}return G},
 gist:M=>{const G=new THREE.Group(),m=M('#efd9a0',{roughness:.45});[[0,0,0,1],[.75,.35,.1,.8],[-.6,.55,-.1,.85],[.2,1,0,.6],[1.25,.75,.05,.4]].forEach(([x,y,z,s])=>G.add(tE(m,[x,y,z],[.42*s,.32*s,.32*s],[0,0,x*.6])));return G},
 bloemplant:(M,w,t)=>{const G=new THREE.Group();miniBloem(w,G,V(0,4.4,0),t,M);const lm=M('#5f9e3f',{side:THREE.DoubleSide});[[1,.9],[-1,1.9]].forEach(([s,y])=>{const P=(u,v)=>V(s*(.1+u*1.3),y+u*.6-u*u*.4,v*.32*Math.sin(Math.PI*u));G.add(new THREE.Mesh(fSurf(P,()=>lin('#5f9e3f'),10,4),M('#ffffff',{vertexColors:true,side:THREE.DoubleSide})))});return G},
 varen:M=>{const G=new THREE.Group(),sm=M('#3f7f2a'),pm=M('#5fae3f',{side:THREE.DoubleSide});for(let f=0;f<5;f++){const a=f/5*6.283,ca=Math.cos(a),sa=Math.sin(a);const pts=[];for(let i=0;i<=8;i++){const u=i/8;pts.push(V(ca*u*1.6,u*2.2-u*u*1.0,sa*u*1.6))}G.add(fTube(pts,.03,sm,16));
   for(let i=1;i<9;i++){const u=i/10,p=V(ca*u*1.6,u*2.2-u*u*1.0,sa*u*1.6),L=.42*(1-u*.8);[-1,1].forEach(s=>{const e=tE(pm,[p.x-sa*s*L*.5,p.y,p.z+ca*s*L*.5],[L*.55,.02,.08]);e.rotation.y=-a+(s>0?Math.PI/2:-Math.PI/2);G.add(e)})}}
  const cu=[];for(let i=0;i<=30;i++){const t=i/30,r=.35*(1-t*.8);cu.push(V(.1,.9+t*.4+r*Math.sin(t*9),r*Math.cos(t*9)))}G.add(fTube(cu,.035,sm,40));return G},
 mos:M=>{const G=new THREE.Group();G.add(tE(M('#6a4a2a',{roughness:1}),[0,0,0],[1.3,.25,1.1]));const lm=M('#4f9a32',{roughness:.8}),sm=M('#8a6a3a');for(let i=0;i<70;i++){const a=i*2.4,r=Math.sqrt(i/70)*1.1;const x=Math.cos(a)*r,z=Math.sin(a)*r*.85,y=.2-r*r*.12;G.add(tTube(lm,[[x,y,z],[x*1.03,y+.18,z*1.03],[x*1.06,y+.32,z]],.04,4));G.add(tE(lm,[x*1.06,y+.34,z],[.07,.06,.07]))}
  for(let i=0;i<6;i++){const a=i*1.1,x=Math.cos(a)*.5,z=Math.sin(a)*.4;G.add(tTube(sm,[[x,.3,z],[x+.05,.8,z],[x+.12,1.2,z]],.012,8));G.add(tE(M('#9a6a2a'),[x+.14,1.27,z],[.05,.1,.05],[0,0,-.4]))}return G},
 zoogdier:M=>{const G=new THREE.Group(),f=M('#b08a63',{roughness:.85,bump:.03}),d=M('#6e5236');G.add(tE(f,[0,1.1,0],[.95,.42,.4]));G.add(tE(f,[.95,1.45,0],[.3,.27,.26]));G.add(tE(f,[1.22,1.38,0],[.16,.12,.13]));G.add(tE(d,[1.37,1.4,0],[.04,.04,.05]));
  [-1,1].forEach(s=>{G.add(tE(d,[1.12,1.52,s*.13],[.035,.035,.035]));const e=new THREE.Mesh(new THREE.ConeGeometry(.1,.22,12),f);e.position.set(.88,1.75,s*.14);G.add(e)});
  [[.6,.18],[.6,-.18],[-.6,.18],[-.6,-.18]].forEach(([x,z])=>{G.add(tLimb(f,[x,1.0,z],[x+.05,.35,z],.12,.09));G.add(tLimb(f,[x+.05,.35,z],[x+.02,.03,z],.09,.07));G.add(tE(d,[x+.07,.03,z],[.1,.05,.08]))});
  G.add(tTube(f,[[-.9,1.2,0],[-1.3,1.25,0],[-1.6,1.5,0],[-1.7,1.85,.05]],.06,16));return G},
 vogel:M=>{const G=new THREE.Group(),b=M('#5a7fc0',{roughness:.6,bump:.03}),br=M('#e9b87a'),bk=M('#f0a030',{roughness:.4});G.add(tE(b,[0,1,0],[.55,.42,.38],[0,0,.25]));G.add(tE(br,[.2,.88,0],[.38,.3,.3],[0,0,.25]));G.add(tE(b,[.55,1.4,0],[.26,.25,.24]));
  const k=new THREE.Mesh(new THREE.ConeGeometry(.07,.3,12),bk);k.position.set(.84,1.38,0);k.rotation.z=-Math.PI/2;G.add(k);[-1,1].forEach(s=>{G.add(tE(M('#111111'),[.68,1.47,s*.15],[.04,.04,.03]));G.add(tE(b,[-.05,1.08,s*.36],[.5,.12,.2],[s*.2,0,.35]));G.add(tLimb(bk,[.05,.62,s*.12],[.08,.05,s*.13],.03,.025))});
  const tl=tE(M('#3f5f9a'),[-.65,1.15,0],[.4,.06,.18],[0,0,.45]);G.add(tl);return G},
 reptiel:M=>{const G=new THREE.Group(),s=M('#6b8f3a',{roughness:.55,bump:.06}),bl=M('#a9b86a');G.add(tE(s,[0,.35,0],[.85,.2,.3]));G.add(tE(bl,[0,.27,0],[.75,.13,.24]));G.add(tE(s,[.95,.42,0],[.32,.15,.2]));G.add(tE(M('#111'),[1.08,.48,.12],[.03,.03,.03]));G.add(tE(M('#111'),[1.08,.48,-.12],[.03,.03,.03]));
  for(let i=0;i<8;i++){const u=i/8;G.add(tE(s,[-.8-u*1.6,.3-u*.15,Math.sin(u*3)*.25],[.22*(1-u*.8)+.03,.13*(1-u*.7),.15*(1-u*.8)+.02]))}
  [[.45,1],[.45,-1],[-.5,1],[-.5,-1]].forEach(([x,z])=>{G.add(tLimb(s,[x,.33,z*.2],[x+.05,.3,z*.55],.07,.06));G.add(tLimb(s,[x+.05,.3,z*.55],[x+.12,.02,z*.62],.06,.045))});return G},
 amfibie:M=>{const G=new THREE.Group(),g=M('#4fae5a',{roughness:.3}),y=M('#e4dc7a',{roughness:.4});G.add(tE(g,[0,.45,0],[.6,.32,.48],[0,0,.25]));G.add(tE(y,[.1,.32,0],[.5,.2,.4],[0,0,.2]));G.add(tE(g,[.52,.6,0],[.3,.2,.36]));
  [-1,1].forEach(s=>{G.add(tE(g,[.55,.8,s*.2],[.11,.11,.11]));G.add(tE(M('#1a1a1a'),[.6,.84,s*.24],[.07,.07,.06]));G.add(tE(g,[-.35,.35,s*.45],[.42,.16,.14],[0,s*.3,.2]));G.add(tE(g,[-.05,.1,s*.62],[.35,.05,.16],[0,s*-.4,0]));G.add(tLimb(g,[.35,.35,s*.3],[.55,.03,s*.42],.07,.05))});return G},
 vis:M=>{const G=new THREE.Group(),o=M('#d98a3a',{roughness:.35,bump:.04}),fn=M('#e8a860',{side:THREE.DoubleSide,transparent:true,opacity:.85});G.add(tE(o,[0,1,0],[1,.45,.22]));G.add(tE(M('#f3d9b0'),[.1,.86,0],[.8,.25,.18]));
  const fin=pts=>{const s=new THREE.Shape();s.moveTo(...pts[0]);pts.slice(1).forEach(p=>s.lineTo(...p));return new THREE.Mesh(new THREE.ShapeGeometry(s),fn)};G.add(fin([[-.9,1],[-1.6,1.45],[-1.45,1],[-1.6,.55]]));G.add(fin([[-.3,1.4],[.2,1.75],[.4,1.4]]));G.add(fin([[-.2,.62],[.1,.35],[.25,.62]]));
  [-1,1].forEach(s=>{G.add(tE(M('#111'),[.72,1.1,s*.15],[.06,.06,.03]));const p=fin([[.35,.9],[.05,.7],[.1,.95]]);p.position.z=s*.2;G.add(p);G.add(tTube(M('#b06a2a'),[[.45,1.3,s*.17],[.5,1,s*.2],[.45,.75,s*.17]],.015,10))});return G},
 insect:M=>{const I=miniInsect(M);I.position.y=.45;const G=new THREE.Group();G.add(I);I.flap(0,false);return G},
 slak:M=>{const G=new THREE.Group(),sh=M('#b5793a',{roughness:.45}),bd=M('#c9b08a',{roughness:.3});G.add(tE(bd,[0,.15,0],[1.1,.17,.32]));G.add(tE(bd,[.95,.35,0],[.22,.22,.2]));
  [-1,1].forEach(s=>{G.add(tTube(bd,[[1.05,.5,s*.06],[1.15,.8,s*.12],[1.2,1.0,s*.16]],.025,8));G.add(tE(M('#3a2a1a'),[1.2,1.02,s*.16],[.04,.04,.04]))});
  for(let i=0;i<46;i++){const t=i/45,a=t*Math.PI*5.2,r=.75*Math.exp(-t*1.25);G.add(tE(i%4?sh:M('#8a5528'),[-.1+r*Math.cos(a),.85+r*Math.sin(a),-.05+t*.3],[.36*Math.exp(-t*1.4)+.04,.36*Math.exp(-t*1.4)+.04,.3*Math.exp(-t*1.2)+.04]))}return G},
 zeester:M=>{const G=new THREE.Group(),o=M('#e0663a',{roughness:.6,bump:.08});G.add(tE(o,[0,.12,0],[.32,.12,.32]));for(let k=0;k<5;k++){const a=k*2*Math.PI/5;const e=tE(o,[Math.cos(a)*.6,.1,Math.sin(a)*.6],[.62,.09,.17]);e.rotation.y=-a;G.add(e);for(let i=1;i<5;i++)G.add(tE(M('#f2a070'),[Math.cos(a)*(.2+i*.22),.19-i*.015,Math.sin(a)*(.2+i*.22)],[.035,.03,.035]))}return G},
 kwal:M=>{const G=new THREE.Group(),bm=M('#e7a3e0',{roughness:.2,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false});G.add(fLathe([[.001,2.2],[.5,2.15],[.85,1.95],[1.0,1.6],[.95,1.45],[.7,1.55],[.001,1.6]],bm,40));G.add(fLathe([[.001,1.95],[.35,1.9],[.45,1.7],[.001,1.72]],M('#d070c0',{roughness:.4}),24));
  const tm=M('#f0c0ea',{transparent:true,opacity:.8});for(let i=0;i<12;i++){const a=i/12*6.283;const pts=[];for(let j=0;j<=6;j++){const u=j/6;pts.push([Math.cos(a)*(.9-u*.2)+.08*Math.sin(u*8+i),1.48-u*1.4,Math.sin(a)*(.9-u*.2)])}G.add(tTube(tm,pts,.012,16))}
  for(let i=0;i<4;i++){const a=i/4*6.283+.4;G.add(tTube(M('#d070c0'),[[Math.cos(a)*.15,1.6,Math.sin(a)*.15],[Math.cos(a)*.25,1.1,Math.sin(a)*.25],[Math.cos(a)*.15,.6,Math.sin(a)*.2]],.05,12))}return G},
 spons:M=>{const G=new THREE.Group(),m=M('#e8c24a',{roughness:.95,bump:.1,side:THREE.DoubleSide});G.add(fLathe([[.5,0],[.7,.4],[.78,1.2],[.7,1.9],[.62,2.1],[.48,2.1],[.52,1.8],[.55,1.0],[.4,.3],[.001,.25]],m,36));
  const hm=M('#8a6a1a');for(let i=0;i<40;i++){const y=.3+(i%10)*.17,a=i*2.4;const r=.62+.12*Math.sin(Math.PI*y/2.1);G.add(tE(hm,[Math.cos(a)*r,y,Math.sin(a)*r],[.05,.05,.05]))}return G},
 worm:M=>{const G=new THREE.Group(),m=M('#c97a7a',{roughness:.35}),c=M('#a85a5a',{roughness:.35});for(let i=0;i<40;i++){const t=i/39;const x=-1.8+t*3.6,y=.18+.12*Math.sin(t*9),z=.35*Math.sin(t*5);const r=.13*(t<.05||t>.95?.75:1);G.add(tE(i>=10&&i<=14?c:m,[x,y,z],[.1,r,r]))}return G},
 /* mens: figuur in de stijl van een anatomisch model (hoogte 6) */
 mens:M=>{const G=new THREE.Group(),s=M('#d9b59a',{roughness:.55,bump:.012});const tor=fLathe([[.001,2.75],[.5,2.8],[.62,3.05],[.6,3.4],[.52,3.75],[.6,4.15],[.7,4.45],[.62,4.7],[.35,4.85],[.16,4.9],[.001,4.92]],s,40);tor.scale.z=.62;G.add(tor);
  G.add(tLimb(s,[0,4.8,0],[0,5.15,0],.15,.13));G.add(tE(s,[0,5.47,.02],[.31,.4,.35]));G.add(tE(s,[0,5.28,.12],[.2,.15,.22]));[-1,1].forEach(k=>G.add(tE(s,[k*.31,5.45,0],[.05,.1,.07])));
  [-1,1].forEach(k=>{const sh=[k*.7,4.55,0],el=[k*.86,3.45,.05],wr=[k*.93,2.5,.12];G.add(tE(s,sh,[.2,.2,.2]));G.add(tLimb(s,sh,el,.16,.11));G.add(tE(s,el,[.11,.11,.11]));G.add(tLimb(s,el,wr,.11,.075));G.add(tE(s,[k*.95,2.27,.14],[.08,.2,.06]));
   const hp=[k*.3,2.85,0],kn=[k*.33,1.55,.02],an=[k*.3,.22,-.02];G.add(tE(s,hp,[.26,.26,.26]));G.add(tLimb(s,hp,kn,.25,.15));G.add(tE(s,kn,[.15,.15,.15]));G.add(tLimb(s,kn,an,.14,.08));G.add(tE(s,[k*.3,.08,.12],[.11,.08,.26]))});
  G.add(tE(s,[0,2.82,0],[.55,.3,.35]));return G}};
/* model ophalen (code of GLB) en passend maken (grootste maat = size, onderkant op y=0) */
function taxModel(key,M,w,t){const f=TAXM[key];let G;if(typeof f==='function')G=f(M,w,t);else{G=new THREE.Group();G.add(tE(M('#7c8fa3'),[0,.5,0],[.5,.5,.5]));if(typeof f==='string'&&THREE.GLTFLoader)new THREE.GLTFLoader().load(f,r=>{G.clear();G.add(r.scene);G.traverse(o=>{if(o.isMesh)pickable(w,o,t)});dirty=true})}return G}
function taxFit(G,size){G.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(G),sz=b.getSize(V(0,0,0)),k=size/Math.max(sz.x,sz.y,sz.z,1e-3);const c=b.getCenter(V(0,0,0));const H=new THREE.Group();G.position.set(-c.x,-b.min.y,-c.z);H.add(G);H.scale.setScalar(k);H.h=sz.y*k;return H}

/* algemene wereld voor een groep: de onderliggende groepen staan elk op een eigen eiland */
/* skelet (zelfde maten als TAXM.mens, hoogte 6); spieren alleen aan één kant als mus=true. part = klikbaar orgaan */
TAXM.skelet=(M,w,t,mus)=>{const G=new THREE.Group(),b=M('#ece2cb',{roughness:.6,bump:.02}),dk=M('#3a3530');const tag=(o,p)=>{o.userData.part=p;G.add(o);return o};
 tag(tE(b,[0,5.5,0],[.27,.32,.3]));tag(tE(b,[0,5.2,.08],[.17,.1,.17]));[-1,1].forEach(k=>tag(tE(dk,[k*.1,5.5,.25],[.065,.06,.03])));
 for(let i=0;i<24;i++){const y=2.95+i*.09,z=-.16+.06*Math.sin((y-2.9)*2.2);const v=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.06,12),b);v.position.set(0,y,z);tag(v)}
 for(let i=0;i<10;i++){const y=4.5-i*.1,f=.72+.28*Math.sin(Math.min(1,(i+1)/5)*Math.PI/2);[-1,1].forEach(k=>tag(tTube(b,[[k*.07,y,-.18],[k*.38*f,y-.04,-.14],[k*.5*f,y-.12,.05],[k*.4*f,y-.2,.24],[k*.12,y-.24,.29]],.025,16)))}
 tag(tLimb(b,[0,4.52,.3],[0,3.62,.3],.05,.045));
 [-1,1].forEach(k=>{tag(tLimb(b,[k*.05,4.62,.24],[k*.66,4.6,.02],.035,.035));tag(tE(b,[k*.42,4.3,-.3],[.2,.28,.04]));
  tag(tE(b,[k*.24,3.0,-.02],[.24,.22,.1],[0,k*.5,0]));
  const sh=[k*.7,4.55,0],el=[k*.86,3.45,.05],wr=[k*.93,2.5,.12],hp=[k*.24,2.85,0],kn=[k*.33,1.55,.02],an=[k*.3,.22,-.02];
  tag(tE(b,sh,[.1,.1,.1]),'bot');tag(tLimb(b,sh,el,.07,.055),'bot');tag(tE(b,el,[.075,.07,.07]),'bot');
  tag(tLimb(b,[el[0]-.02,el[1],el[2]+.03],[wr[0]-.02,wr[1],wr[2]+.03],.035,.03),'bot');tag(tLimb(b,[el[0]+.02,el[1],el[2]-.03],[wr[0]+.02,wr[1],wr[2]-.03],.035,.03),'bot');tag(tE(b,[k*.95,2.3,.14],[.06,.13,.04]));
  tag(tE(b,[k*.3,2.85,0],[.1,.1,.1]),'bot');tag(tLimb(b,[k*.3,2.85,0],kn,.085,.07),'bot');tag(tE(b,kn,[.09,.08,.08]),'bot');tag(tE(b,[k*.33,1.55,.11],[.06,.07,.04]));
  tag(tLimb(b,kn,an,.065,.05),'bot');tag(tLimb(b,[kn[0]+k*.08,kn[1]-.1,kn[2]-.04],[an[0]+k*.07,an[1]+.05,an[2]-.04],.03,.025),'bot');tag(tE(b,[k*.3,.07,.12],[.08,.05,.22]))});
 tag(tE(b,[0,2.9,-.15],[.12,.15,.06]));tag(tLimb(b,[-.15,2.72,.16],[.15,2.72,.16],.04,.04));
 if(mus){const m=M('#b4524d',{roughness:.5}),pe=M('#f4efe6',{roughness:.4});const k=-1;
  tag(tE(m,[k*.74,4.47,0],[.17,.2,.17]),'spier');tag(tE(m,[k*.79,4.0,.1],[.09,.36,.09],[0,0,k*.14]),'armspieren');tag(tE(m,[k*.79,4.0,-.1],[.1,.38,.1],[0,0,k*.14]),'armspieren');
  tag(tLimb(pe,[k*.84,3.62,.09],[k*.87,3.32,.07],.02,.018),'armspieren');
  tag(tE(m,[k*.33,2.2,.1],[.16,.58,.13]),'spier');tag(tE(m,[k*.32,2.2,-.11],[.14,.56,.11]),'spier');tag(tE(m,[k*.31,.98,-.1],[.11,.38,.11]),'spier');
  tag(tLimb(pe,[k*.31,.62,-.12],[k*.3,.12,-.14],.025,.02),'spier');tag(tLimb(pe,[k*.33,1.66,.15],[k*.33,1.42,.15],.03,.03),'spier')}
 return G};
/* algemene wereld voor een orgaanstelsel: model met klikbare organen; dubbelklik → bestaande wereld van dat orgaan */
function buildStelsel(wid){const CM=MOB>1?MOB*1.5:1;const N=STELW[wid],D=STEL[N];const org=D.organs.filter(o=>TOP[o.t]);
 const w=newWorld({minD:1.5,maxD:30*CM,defD:12*CM,home:[.15,1.22],has:[N].concat(org.map(o=>o.t))});const g=w.group;seed=321;
 const M=(c,o)=>std(c,Object.assign({roughness:.6,bump:0},o||{}));
 const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.9,2.1,.25,56),M('#1d4a55',{roughness:.8}));ped.position.y=-.13;g.add(ped);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.0,.035,8,72),M('#43c6db',{emissive:'#0d4f5a'}));ring.rotation.x=Math.PI/2;g.add(ring);
 const raw=TAXM[D.show](M,w,N,true);const H=taxFit(raw,6);g.add(H);const k=H.scale.x;
 H.traverse(o=>{if(o.isMesh){const p=o.userData.part;pickable(w,o,p&&org.some(x=>x.t===p)?p:N)}});
 w.anchors={};w.focus={[N]:[V(0,3,0),12*CM]};w.view={[N]:V(.12,.12,1)};
 org.forEach(o=>{const p=V(...o.p).multiplyScalar(k);w.anchors[o.t]=p;w.focus[o.t]=[p.clone().setX(p.x*.7),4.5*CM];w.view[o.t]=V(p.x*.15,.1,1)});
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#ece2cb','botten (skelet)'],['#b4524d','skeletspieren'],['#f4efe6','pezen']])});return w}
function buildTax(wid){const CM=MOB>1?MOB*1.5:1;const N=TAXW[wid],D=TAX[N];if(D.org)return buildTaxOrg(wid);const kids=(D.kids||[]).filter(k=>TAX[k]);
 const w=newWorld({minD:2.5,maxD:60*CM,defD:22*CM,home:[0,1.12],has:[N].concat(kids)});const g=w.group;seed=301;
 const M=(c,o)=>std(c,Object.assign({roughness:.6,bump:0},o||{}));
 const floor=new THREE.Mesh(new THREE.CircleGeometry(30,64),M('#11303a',{roughness:1,transparent:true,opacity:.55,depthWrite:false}));floor.rotation.x=-Math.PI/2;floor.position.y=-.2;g.add(floor);
 w.extra=[];const isl=kids.map(k=>{const d=TAX[k],G=new THREE.Group();g.add(G);const R=1.9;
  G.add(pickable(w,new THREE.Mesh(new THREE.CylinderGeometry(R,R*1.08,.22,56),M(d.col,{roughness:.8})),k));
  const ring=new THREE.Mesh(new THREE.TorusGeometry(R*1.04,.035,8,72),M('#43c6db',{emissive:'#0d4f5a',roughness:.3}));ring.rotation.x=Math.PI/2;ring.position.y=.12;G.add(pickable(w,ring,k));
  const sh=d.show||[];const n=sh.length;sh.forEach((key,i)=>{const raw=taxModel(key,M,w,k);const H=taxFit(raw,n===1?2.6:n<=3?1.55:1.15);const a=-Math.PI/2+i/n*Math.PI*2,r=n===1?0:n<=3?.8:1.05;H.position.set(Math.cos(a)*r*1.05,.11,Math.sin(a)*r*.9+(n>1?.15:0));H.rotation.y=-.5+(i%2)*.4;G.add(H);H.traverse(o=>{if(o.isMesh)pickable(w,o,k)})});
  const top=V(0,2.9,0),lk=(d.org?[]:d.links||[]).map((l,i)=>{const e={p:V(0,0,0),x:l.x,t:l.t,when:()=>S.topic===k};w.extra.push(e);return[e,V(i?-1.1:1.1,1.7,1.2)]});
  return{k,G,top,lk}});
 let sig='';const lay=()=>{const vis=isl.filter(i=>ok(i.k)),n=vis.length,two=n>=5,cols=two?Math.ceil(n/2):n,sp=n<=2?5.6:4.4;
  vis.forEach((i,j)=>{const r=two&&j>=cols?1:0,c=r?j-cols:j,nr=r?n-cols:cols;const x=(c-(nr-1)/2)*sp+(two?(r?.9:-.9):0),z=two?(r?2.3:-2.3):-.06*x*x;i.G.position.set(x,0,z);w.anchors[i.k]=V(x,3.2,z);w.focus[i.k]=[V(x,1.2,z),8.5*CM];w.view[i.k]=V(x*.04,.35,1);i.lk.forEach(([e,o])=>e.p.copy(i.G.position).add(o))});
  w.focus[N]=[V(0,1.2,0),Math.max(17,cols*sp*1.75)*CM];return vis.map(i=>i.k).join()};
 w.anchors={};w.focus={};w.view={[N]:V(0,.42,1)};sig=lay();
 w.tick=()=>{const s=isl.filter(i=>ok(i.k)).map(i=>i.k).join();if(s!==sig){sig=lay();return true}return false};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG(isl.filter(i=>ok(i.k)).map(i=>[TAX[i.k].col,TAX[i.k].name]))});
 return w}
/* wereld van één organisme: groot model met labels naar bestaande werelden (organen) */
function buildTaxOrg(wid){const CM=MOB>1?MOB*1.5:1;const N=TAXW[wid],D=TAX[N];
 const sys=(D.sys||[]).filter(t=>STEL[t]&&TOP[t]);
 const w=newWorld({minD:2.5,maxD:34*CM,defD:13*CM,home:[.15,1.22],has:[N].concat(sys)});const g=w.group;seed=311;
 const M=(c,o)=>std(c,Object.assign({roughness:.6,bump:0},o||{}));
 const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.9,2.1,.25,56),M('#1d4a55',{roughness:.8}));ped.position.y=-.13;g.add(ped);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.0,.035,8,72),M('#43c6db',{emissive:'#0d4f5a'}));ring.rotation.x=Math.PI/2;g.add(ring);
 const raw=taxModel(D.show[0],M,w,N);const H=taxFit(raw,6);g.add(H);const body=[];H.traverse(o=>{if(o.isMesh){pickable(w,o,N);o.material.transparent=true;body.push(o)}});const k=H.scale.x;
 w.anchors={};w.extra=(D.links||[]).map(l=>({p:V(...l.p).multiplyScalar(k),x:l.x,t:l.t}));
 w.focus={[N]:[V(0,3,0),13*CM]};w.view={[N]:V(.15,.12,1)};
 /* orgaanstelsels in het lichaam: zichtbaar als het lichaam doorzichtig wordt */
 sys.forEach(t=>{const sk=TAXM[STEL[t].show](M,w,t,false);sk.position.copy(raw.position);H.add(sk);sk.traverse(o=>{if(o.isMesh)pickable(w,o,t)});w.anchors[t]=V(...STEL[t].at).multiplyScalar(k);w.focus[t]=[V(0,3,0),11*CM];w.view[t]=V(.12,.12,1)});
 let on=null;w.tick=()=>{const s=sys.includes(S.topic);if(s===on)return false;on=s;body.forEach(o=>{o.material.opacity=s?.16:1;o.material.depthWrite=!s;o.renderOrder=s?2:0});return true};
 Object.defineProperty(w,'legend',{get:()=>''});return w}
