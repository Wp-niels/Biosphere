/* BioSphere – Werelden: cel, DNA, water, atomen, chromosoom, membraan, replicatie, eiwitsynthese */
function buildCel(){const w=newWorld({minD:1.4,maxD:24,defD:14,has:['cel','celmembraan','cytoplasma','celkern','mitochondrion','ribosoom','er','golgi']});const g=w.group;seed=11;
 const camH=V(.47,0,.88).normalize();
 // membraan
 const mg=new THREE.SphereGeometry(5,low?56:96,low?40:72);const pa=mg.attributes.position,v=V(0,0,0);
 for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i);deform(v);pa.setXYZ(i,v.x,v.y,v.z)}mg.computeVertexNormals();
 const mm=new THREE.ShaderMaterial({uniforms:{uHi:{value:0}},transparent:true,depthWrite:false,side:THREE.DoubleSide,
  vertexShader:'varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);vP=position;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float uHi;varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){float d=abs(dot(normalize(vN),normalize(vV)));float f=pow(1.0-d,2.2);float s=0.5+0.5*sin(vP.x*2.3+vP.y*1.7+vP.z*2.9);vec3 teal=vec3(0.25,0.85,0.82),purp=vec3(0.62,0.5,1.0),oran=vec3(1.0,0.62,0.35);vec3 c=mix(teal,purp,smoothstep(0.2,0.8,f));c=mix(c,oran,f*s*0.45);float a=0.04+f*0.85+uHi*0.12;gl_FragColor=vec4(c*(0.75+f*0.8+uHi*0.6),clamp(a,0.0,0.95));}'});
 const mem=new THREE.Mesh(mg,regMat(w,'celmembraan',mm));mem.renderOrder=10;g.add(pickable(w,mem,'celmembraan'));
 const inner=new THREE.Mesh(new THREE.SphereGeometry(4.82,48,32),new THREE.MeshBasicMaterial({color:'#0f3946',transparent:true,opacity:.2,side:THREE.BackSide,depthWrite:false}));inner.scale.y=.86;g.add(inner);
 // membraaneiwitten
 const d=new THREE.Object3D();[['#43c9be',low?110:220,.055],['#e9a46a',low?30:70,.07]].forEach(([c,n,r])=>{const im=new THREE.InstancedMesh(new THREE.SphereGeometry(r,10,8),regMat(w,'celmembraan',std(c,{bump:0})),n);
  for(let i=0;i<n;i++){const u=deform(V(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize().multiplyScalar(5));d.position.copy(u);d.lookAt(0,0,0);d.scale.set(1,1,1.3);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.userData.prot=1;g.add(pickable(w,im,'celmembraan'));im.userData.decor=1});
 // kern (opengesneden)
 const kc=V(.4,.2,-.3);w.kc=kc;const gapL=V(-Math.SQRT1_2,0,-Math.SQRT1_2),q=new THREE.Quaternion().setFromUnitVectors(gapL,camH.clone().add(V(0,.35,0)).normalize());const gapW=gapL.clone().applyQuaternion(q);
 const nm=regMat(w,'celkern',std('#7d6ff0',{side:THREE.DoubleSide,roughness:.6,bump:.04})),nm2=regMat(w,'celkern',std('#5546c4',{side:THREE.DoubleSide,roughness:.7}));
 [[1.6,nm],[1.5,nm2]].forEach(([r,m])=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,56,40,0,Math.PI*1.5),m);s.position.copy(kc);s.quaternion.copy(q);g.add(pickable(w,s,'celkern'))});
 const npl=new THREE.Mesh(new THREE.SphereGeometry(1.48,32,24),new THREE.MeshBasicMaterial({color:'#2a1f66',transparent:true,opacity:.35,side:THREE.BackSide,depthWrite:false}));npl.position.copy(kc);g.add(npl);
 const chm=regMat(w,'celkern',std('#b892ff',{bump:0,roughness:.5,emissive:'#3a2470'}));
 for(let s=0;s<(low?8:16);s++){const pts=[];let p=V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(1.8);for(let k=0;k<26;k++){p=p.clone().add(V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(.42));if(p.length()>1.35)p.multiplyScalar(1.15/p.length());pts.push(p.clone().add(kc))}
  g.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.02,4),chm),'celkern'))}
 const nlm=regMat(w,'celkern',std('#3a2d96',{bump:.06}));const nl=new THREE.Mesh(new THREE.SphereGeometry(.5,32,24),nlm);nl.position.copy(kc).add(gapW.clone().multiplyScalar(-.25)).add(V(0,.15,0));g.add(pickable(w,nl,'celkern'));
 const pm=regMat(w,'celkern',std('#2a1f66',{bump:0}));const np=low?40:80;const pores=new THREE.InstancedMesh(new THREE.TorusGeometry(.075,.028,6,12),pm,np);let pc=0;
 for(let t=0;t<400&&pc<np;t++){const u=V(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize();const lu=u.clone().applyQuaternion(q.clone().invert());const ph=Math.atan2(lu.z,-lu.x);const phn=(ph+2*Math.PI)%(2*Math.PI);if(phn>Math.PI*1.47||phn<.03)continue;d.position.copy(kc).addScaledVector(u,1.61);d.lookAt(kc);d.scale.set(1,1,1);d.updateMatrix();pores.setMatrixAt(pc++,d.matrix)}pores.count=pc;g.add(pickable(w,pores,'celkern'));
 // ruw ER: geplooide platen rond de kern
 const ca=Math.atan2(camH.z,camH.x)+Math.PI;const em=regMat(w,'er',std('#4a86e8',{side:THREE.DoubleSide,roughness:.42,bump:.03}));const rpos=[];
 const erg=new THREE.Group();erg.position.copy(kc);erg.rotation.set(0,0,0);g.add(erg);
 for(let i=0;i<(low?4:6);i++){const R=1.82+i*.17,arc=Math.PI*(1.38-i*.05),h=1.7+i*.1;const ge=ribbon(R,ca-arc/2,arc,h,5+i,.04,low?60:110,low?10:16,1);const m=new THREE.Mesh(ge,em);erg.add(pickable(w,m,'er'));
  erg.updateMatrixWorld();for(let k=0;k<(low?18:34);k++){const p=ge.userData.f(rnd(),rnd(),.08).applyMatrix4(m.matrixWorld);rpos.push(p)}
  if(i===2)w.anchors.er=ge.userData.f(.5,.95,0).applyMatrix4(m.matrixWorld)}
 const em2=regMat(w,'er',std('#4a86e8',{roughness:.42,bump:0}));
 for(let s=0;s<(low?3:6);s++){const pts=[];const a=ca+(rnd()-.5)*2.4;let p=kc.clone().add(V(Math.cos(a)*3.1,(rnd()-.5)*1.4,Math.sin(a)*3.1));for(let k=0;k<7;k++){pts.push(p.clone());p=p.clone().add(V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(.9));if(p.length()>4.1)p.multiplyScalar(4/p.length())}
  g.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),50,.06,6),em2),'er'))}
 // Golgi-systeem
 const gc=V(-2.7,-1.3,1.6);const gg=new THREE.Group();gg.position.copy(gc);gg.lookAt(kc);g.add(gg);gg.updateMatrixWorld();
 const gm=regMat(w,'golgi',std('#7cc84a',{roughness:.42,bump:.03}));
 for(let i=0;i<5;i++){const ge=new THREE.SphereGeometry(1,40,16);const p=ge.attributes.position;for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k);v.x*=1.1-i*.08;v.y*=.5-i*.03;v.z*=.07;v.z+=.32*v.x*v.x+.1*v.y*v.y;p.setXYZ(k,v.x,v.y,v.z)}ge.computeVertexNormals();
  const m=new THREE.Mesh(ge,gm);m.position.z=i*.2-.45;gg.add(pickable(w,m,'golgi'))}
 for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.09+rnd()*.07,14,10),gm);const sgn=rnd()<.5?-1:1;m.position.set(sgn*(1+rnd()*.45),(rnd()-.5)*.8,(rnd()-.3)*1.1+.3);gg.add(pickable(w,m,'golgi'))}
 // mitochondriën (opengesneden, met cristae)
 const mo=regMat(w,'mitochondrion',std('#f08a4b',{roughness:.45,bump:.03})),mi=regMat(w,'mitochondrion',std('#b9501c',{side:THREE.BackSide,bump:0})),mc=regMat(w,'mitochondrion',std('#ffc08a',{side:THREE.DoubleSide,roughness:.4,bump:0}));
 const mp=[];let tries=0;while(mp.length<(low?6:9)&&tries<3000){tries++;const p=V(rnd()*8-4,(rnd()*8-4)*.8,rnd()*8-4);if(p.length()>3.9||p.distanceTo(kc)<3.2||p.distanceTo(gc)<1.7||mp.some(q2=>q2.distanceTo(p)<1.4))continue;mp.push(p)}
 const shellG=new THREE.SphereGeometry(.42,36,22,0,Math.PI),mat2=regMat(w,'mitochondrion',std('#d9682e',{side:THREE.DoubleSide,roughness:.6,bump:.03}));
 const disc=new THREE.CircleGeometry(.4,40);
 mp.forEach(p=>{const grp=new THREE.Group();grp.position.copy(p);grp.rotation.set(rnd()*3,rnd()*3,rnd()*3);
  const o=new THREE.Mesh(shellG,mo);o.scale.set(2.2,1,1);grp.add(pickable(w,o,'mitochondrion'));
  const m=new THREE.Mesh(disc,mat2);m.scale.set(2.2,1,1);grp.add(pickable(w,m,'mitochondrion'));
  const rim=[];for(let k=0;k<=48;k++){const a=k/48*Math.PI*2;rim.push(V(Math.cos(a)*.84,Math.sin(a)*.34,-.012))}
  grp.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim,true),96,.028,6,true),mc),'mitochondrion'));
  const zz=[];const nz=11;for(let k=0;k<=nz*4;k++){const x=-.78+1.56*k/(nz*4);const ry=.34*Math.sqrt(Math.max(0,1-(x/.84)**2));const ph=(k%4);const y=ph===0?ry*.95:ph===2?-ry*.95:(ph===1?ry*.15:-ry*.15);zz.push(V(x,y*(.6+.4*Math.sin(k*1.7)),-.02))}
  grp.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(zz),220,.03,6),mc),'mitochondrion'));
  (w.mgs=w.mgs||[]).push(grp);g.add(grp)});
 w.view={mitochondrion:V(0,0,-1).applyQuaternion(w.mgs[0].quaternion),celkern:gapW.clone(),golgi:V(.35,1,-.25).normalize().applyQuaternion(gg.quaternion)};
 w.anchors.mitochondrion=mp[0].clone().add(V(0,.55,0));
 // ribosomen
 const fp=[];tries=0;while(fp.length<(low?120:240)&&tries<6000){tries++;const p=V(rnd()*9-4.5,(rnd()*9-4.5)*.8,rnd()*9-4.5);if(p.length()>4.3||p.distanceTo(kc)<1.9||mp.some(q2=>q2.distanceTo(p)<1.0))continue;fp.push(p)}
 const all=rpos.concat(fp);const rm=regMat(w,'ribosoom',std('#f2c14b',{roughness:.35,bump:0}));const rib=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,8,6),rm,all.length);all.forEach((p,i)=>{d.position.copy(p);d.rotation.set(0,0,0);d.scale.set(1,1,1);d.updateMatrix();rib.setMatrixAt(i,d.matrix)});g.add(pickable(w,rib,'ribosoom'));
 // decor: blaasjes en cytoskelet
 const vm=new THREE.MeshPhysicalMaterial({color:lin('#9fd8e8'),transparent:true,opacity:.32,roughness:.15,clearcoat:1,depthWrite:false});
 for(let i=0;i<(low?14:30);i++){const p=V(rnd()*8-4,(rnd()*8-4)*.8,rnd()*8-4);if(p.length()>4||p.distanceTo(kc)<2.2||mp.some(q2=>q2.distanceTo(p)<1.1)||p.distanceTo(gc)<1.3)continue;const s=new THREE.Mesh(new THREE.SphereGeometry(.08+rnd()*.12,16,12),vm);s.position.copy(p);s.userData.decor=1;g.add(s)}
 const lp=[];for(let i=0;i<(low?25:55);i++){let p=V(rnd()*8-4,(rnd()*8-4)*.8,rnd()*8-4);if(p.length()>4.2)continue;const dd=V(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(.5);for(let k=0;k<4;k++){const n=p.clone().add(dd).add(V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(.25));if(n.length()>4.3)break;lp.push(p.x,p.y,p.z,n.x,n.y,n.z);p=n}}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));const cs=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:'#7fe0d6',transparent:true,opacity:.22}));cs.userData.decor=1;g.add(cs);
 const clr=p=>Math.min(p.distanceTo(kc)-1.6,p.distanceTo(gc)-1.2,...mp.map(q2=>q2.distanceTo(p)-.9));/* label-punten zichtbaar vanuit de startcamera: cytoplasma voor de kern langs, niet erachter */const CD=V(.437,.409,.8).normalize(),scr=p=>{const q=p.clone().sub(kc);return q.sub(CD.clone().multiplyScalar(q.dot(CD))).length()};const cy=(fp.filter(p=>p.dot(CD)>0&&scr(p)>2.6&&p.length()<4.2&&p.y>.6).reduce((a,b)=>!a||clr(b)>clr(a)?b:a,null))||fp.filter(p=>p.y>0).reduce((a,b)=>clr(b)>clr(a)?b:a);const rb=(fp.filter(p=>p.y<-.6&&p.y>-2.6&&p.dot(CD)>0&&scr(p)>2.4).reduce((a,b)=>!a||clr(b)>clr(a)&&b.distanceTo(cy)>3?b:a,null))||fp.filter(p=>p.y<-1).reduce((a,b)=>clr(b)>clr(a)&&b.distanceTo(cy)>3?b:a);
 Object.assign(w.anchors,{celmembraan:deform(V(-.574,.812,-.102).normalize().multiplyScalar(5)),cytoplasma:cy.clone(),celkern:kc.clone().add(V(.437,.409,.8).normalize().multiplyScalar(1.2)),golgi:gc.clone().add(V(0,.9,0)),ribosoom:rb});
 w.focus={cel:[V(0,0,0),14],celmembraan:[V(0,0,0),13],cytoplasma:[V(-1.2,1.2,1.6),7],celkern:[kc,4.8],mitochondrion:[mp[0],3.2],er:[kc,6.5],golgi:[gc,3.8],ribosoom:[rb,1.8]};
 return w}
function bokeh(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.55,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);
 const cols=['#2f6fa8','#3f9a86','#7660c8','#3b8a58','#a0603a','#4a7fd0'];const grp=new THREE.Group();
 for(let i=0;i<(low?10:22);i++){const m=new THREE.SpriteMaterial({map:t,color:cols[i%cols.length],transparent:true,opacity:.18+Math.random()*.2,depthWrite:false});const s=new THREE.Sprite(m);const u=V(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize();s.position.copy(u.multiplyScalar(45+Math.random()*30));const sc=10+Math.random()*16;s.scale.set(sc,sc,1);grp.add(s)}
 return grp}

function buildDNA(){const w=newWorld({minD:1.5,maxD:22,defD:11,has:['dna','basenparen']});const g=w.group;
 const seq='ATGCGTACCTGAATCGGCTAATGC',comp={A:'T',T:'A',C:'G',G:'C'},col={A:'#e0393f',T:'#e8a91a',C:'#2f7fe0',G:'#2fb866'};const N=seq.length,rise=.34*1.6,R=1.1,h=N*rise;
 const s1=[],s2=[];const bm={};['A','T','C','G'].forEach(b=>bm[b]=regMat(w,'basenparen',std(col[b])));
 const bb=regMat(w,'dna',std('#1fa8a0',{roughness:.4}));const ph=regMat(w,'dna',std('#d9e3ec'));
 for(let i=0;i<N;i++){const a=i*(2*Math.PI/10.5),y=i*rise-h/2;const p1=V(R*Math.cos(a),y,R*Math.sin(a)),p2=V(R*Math.cos(a+Math.PI*.78),y,R*Math.sin(a+Math.PI*.78));s1.push(p1);s2.push(p2);
  const b1=seq[i],b2=comp[b1];const mid=p1.clone().lerp(p2,.5);
  [[p1,mid,b1],[mid,p2,b2]].forEach(([a1,a2,b])=>{const len=a1.distanceTo(a2);const c=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,len,8),bm[b]);c.position.copy(a1).lerp(a2,.5);c.quaternion.setFromUnitVectors(V(0,1,0),a2.clone().sub(a1).normalize());g.add(pickable(w,c,'basenparen'))});
  [p1,p2].forEach(p=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.17,12,8),ph);s.position.copy(p);g.add(pickable(w,s,'dna'))})}
 [s1,s2].forEach(s=>{const t=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(s),N*6,.09,8),bb);g.add(pickable(w,t,'dna'))});
 w.anchors={dna:s1[N-3].clone().add(V(0,.4,0)),basenparen:s1[8].clone().lerp(s2[8],.5)};
 w.extra=[{p:s2[N-6],x:'fosfaat (wit) + suiker',t:'dna'}];
 w.focus={dna:[V(0,0,0),11],basenparen:[s1[8].clone().lerp(s2[8],.5),3.8]};
 w.legend='<div><span style="background:#e0393f"></span>A adenine</div><div><span style="background:#e8a91a"></span>T thymine</div><div><span style="background:#2f7fe0"></span>C cytosine</div><div><span style="background:#2fb866"></span>G guanine</div><div><span style="background:#1fa8a0"></span>suiker-fosfaatketen</div><div>Zoom in op een basenpaar voor de atomen</div>';
 return w}

function water(w,op,topicO,topicH,topicB){const grp=new THREE.Group();const tr=op<1;const om=tr?new THREE.MeshStandardMaterial({color:'#e5484d',transparent:true,opacity:op}):regMat(w,topicO,std('#e5484d'));const hm=tr?new THREE.MeshStandardMaterial({color:'#eef2f6',transparent:true,opacity:op}):regMat(w,topicH,std('#eef2f6'));const bm=tr?hm:regMat(w,topicB,std('#cfd8e0'));
 const a=104.5*Math.PI/360,L=1.25;const O=new THREE.Mesh(new THREE.SphereGeometry(.5,28,20),om);grp.add(O);const hs=[V(Math.sin(a)*L,-Math.cos(a)*L,0),V(-Math.sin(a)*L,-Math.cos(a)*L,0)];
 hs.forEach(p=>{const H=new THREE.Mesh(new THREE.SphereGeometry(.32,20,14),hm);H.position.copy(p);grp.add(H);const b=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,L,10),bm);b.position.copy(p).multiplyScalar(.5);b.quaternion.setFromUnitVectors(V(0,1,0),p.clone().normalize());grp.add(b);if(!tr){pickable(w,H,topicH);pickable(w,b,topicB)}});
 if(!tr)pickable(w,O,topicO);else grp.children.forEach(c=>pickable(w,c,'water'));return{grp,hs}}
function buildWater(){const w=newWorld({minD:1.2,maxD:18,defD:8,has:['water','zuurstof','waterstof']});const g=w.group;seed=5;
 const c=water(w,1,'zuurstof','waterstof','water');g.add(c.grp);const lm=new THREE.LineDashedMaterial({color:'#9fdcff',dashSize:.12,gapSize:.1});
 const bond=(a,b)=>{const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),lm);l.computeLineDistances();g.add(l)};
 const place=(pos,dirH)=>{const n=water(w,.4);n.grp.position.copy(pos);const q=new THREE.Quaternion().setFromUnitVectors(n.hs[0].clone().normalize(),dirH.clone().normalize());n.grp.quaternion.copy(q);n.grp.rotateOnAxis(n.hs[0].clone().normalize(),rnd()*6);g.add(n.grp)};
 c.hs.forEach(h=>{const u=h.clone().normalize();const o=h.clone().addScaledVector(u,1.85);place(o,u);bond(h,o)});
 const bis=V(0,1,0),nrm=V(0,0,1),t=54.75*Math.PI/180;[1,-1].forEach(s=>{const lp=bis.clone().multiplyScalar(Math.cos(t)).addScaledVector(nrm,s*Math.sin(t)).normalize();const hp=lp.clone().multiplyScalar(2.0);const op=lp.clone().multiplyScalar(2.0+1.25);
  const n=water(w,.4);n.grp.position.copy(op);n.grp.quaternion.setFromUnitVectors(n.hs[0].clone().normalize(),lp.clone().negate());g.add(n.grp);bond(V(0,0,0).addScaledVector(lp,.5),hp)});
 w.anchors={zuurstof:V(0,.75,0),waterstof:c.hs[1].clone().add(V(0,-.45,0)),water:c.hs[0].clone().multiplyScalar(.5).add(V(.35,0,0))};
 w.extra=[{p:c.hs[0].clone().multiplyScalar(1.7),x:'waterstofbrug',t:'water'},{p:c.hs[0].clone().multiplyScalar(.5).add(V(0,0,.3)),x:'',t:'water'}].filter(e=>e.x);
 w.focus={water:[V(0,-.3,0),8],zuurstof:[V(0,0,0),3.2],waterstof:[c.hs[1],2.8]};
 w.legend='<div><span style="background:#e5484d"></span>zuurstofatoom (δ−)</div><div><span style="background:#eef2f6"></span>waterstofatoom (δ+)</div><div>staafje: covalente binding</div><div>- - - waterstofbrug</div>';
 return w}
function buildAtom(sym){const A=ATOMS[sym],tp=A.t;const w=newWorld({minD:1.6,maxD:20,defD:9+A.sh.length*1.5,has:[tp]});const g=w.group;seed=3+A.Z;
 const pr=regMat(w,tp,std('#e5484d')),ne=regMat(w,tp,std('#9aa8b6')),el=regMat(w,tp,std('#2fd0c8',{emissive:new THREE.Color('#0b4a47')}));
 const nA=A.Z+A.N,rc=nA>1?.15*Math.cbrt(nA)*1.25:0;const kinds=shuffle(Array(A.Z).fill(1).concat(Array(A.N).fill(0)));
 kinds.forEach(k=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.16,14,10),k?pr:ne);if(rc)s.position.set(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(Math.cbrt(rnd())*rc);g.add(pickable(w,s,tp))});
 const ring=new THREE.MeshBasicMaterial({color:'#4f6d88'});const es=[];w.extra=[];
 A.sh.forEach((n,si)=>{const r=1.5+si*1.3;const t=new THREE.Mesh(new THREE.TorusGeometry(r,.012,4,96),ring);t.rotation.x=Math.PI/2;g.add(t);w.extra.push({p:V(-r*.71,0,r*.71),x:`schil ${si+1}: ${n} e⁻`,t:tp});for(let k=0;k<n;k++){const e=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),el);g.add(pickable(w,e,tp));es.push({e,r,a:k/n*Math.PI*2,s:.7/(si+1)})}});
 const put=t=>es.forEach(o=>{const a=o.a+t*o.s;o.e.position.set(Math.cos(a)*o.r,0,Math.sin(a)*o.r)});put(0);
 if(!reduce)w.tick=t=>{put(t/1000);return true};
 w.extra.push({p:V(0,-rc-.35,0),x:'kern',t:tp});
 w.anchors={[tp]:V(0,rc+.6,0)};w.focus={[tp]:[V(0,0,0),w.defD]};
 w.legend=`<div><b>${sym}</b> · atoomnummer ${A.Z}</div><div><span style="background:#e5484d"></span>${A.Z} ${A.Z===1?'proton':'protonen'}</div><div><span style="background:#9aa8b6"></span>${A.N} neutronen</div><div><span style="background:#2fd0c8"></span>${A.Z} ${A.Z===1?'elektron':'elektronen'} (${A.sh.join(' + ')})</div><div>Vereenvoudigd model, niet op schaal</div>`;
 return w}
function buildChromo(){const w=newWorld({minD:2,maxD:30,defD:17,has:['chromosoom','gen']});const g=w.group;
 const yc=1.4,y0=-5.2,y1=4.4,ax=(s,y)=>V(s*(.42+.05*(y-yc)**2+(y>yc?.04*(y-yc)**2:0)),y,0);
 const cm=regMat(w,'chromosoom',std('#8f7cf5',{roughness:.55})),bodyM=regMat(w,'chromosoom',std('#6a58d8',{transparent:true,opacity:.28,depthWrite:false})),cen=regMat(w,'chromosoom',std('#4b3bb5')),tel=regMat(w,'chromosoom',std('#3fd0c9'));
 const gm=regMat(w,'gen',std('#f2c14b',{roughness:.4}));const gy=-2.6;
 [-1,1].forEach(s=>{const pts=[],axp=[];const turns=low?20:30,n=low?420:760;
  for(let i=0;i<=n;i++){const t=i/n,y=y0+(y1-y0)*t,a=t*turns*Math.PI*2,c=ax(s,y);const pinch=1-.55*Math.exp(-((y-yc)**2)/.35);pts.push(c.clone().add(V(Math.cos(a)*.42*pinch,0,Math.sin(a)*.42*pinch)))}
  for(let i=0;i<=24;i++){axp.push(ax(s,y0+(y1-y0)*i/24))}
  g.add(pickable(w,new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n*2,.17,6),cm),'chromosoom'));
  const body=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(axp),60,.66,14),bodyM);g.add(body);
  [y0,y1].forEach(y=>{const tm=new THREE.Mesh(new THREE.SphereGeometry(.4,16,12),tel);tm.position.copy(ax(s,y));g.add(pickable(w,tm,'chromosoom'))});
  const band=new THREE.Mesh(new THREE.TorusGeometry(.62,.16,10,32),gm);band.position.copy(ax(s,gy));band.rotation.x=Math.PI/2;g.add(pickable(w,band,'gen'))});
 const cs=new THREE.Mesh(new THREE.SphereGeometry(.42,20,14),cen);cs.position.set(0,yc,0);g.add(pickable(w,cs,'chromosoom'));
 w.anchors={chromosoom:V(0,y1+.9,0),gen:ax(1,gy).add(V(.9,0,0))};
 w.extra=[{p:V(-.7,yc,0),x:'centromeer',t:'chromosoom'},{p:ax(-1,-4).add(V(-.8,0,0)),x:'chromatide',t:'chromosoom'},{p:ax(1,y1).add(V(.6,.2,0)),x:'telomeer',t:'chromosoom'}];
 w.focus={chromosoom:[V(0,-.4,0),17],gen:[ax(1,gy),5.5]};
 w.legend='<div><span style="background:#8f7cf5"></span>opgerolde DNA-draad (chromatine)</div><div><span style="background:#f2c14b"></span>gen (op beide chromatiden)</div><div><span style="background:#4b3bb5"></span>centromeer</div><div><span style="background:#3fd0c9"></span>telomeren</div><div>Chromosoom vlak voor de deling</div>';
 return w}
function buildNucleo(){const w=newWorld({minD:1.2,maxD:20,defD:10,has:['nucleosoom','dna']});const g=w.group;seed=21;
 const hm=regMat(w,'nucleosoom',std('#c08af0',{roughness:.6})),dm=regMat(w,'dna',std('#3fd0c9',{roughness:.4}));
 const path=[V(-8.2,-.6,0.4)];const cs=[];const n=6;
 for(let i=0;i<n;i++){const c=V(-6.2+i*2.5,.9*Math.sin(i*1.3),.9*Math.cos(i*1.1));const axis=V(rnd()-.5,1,rnd()-.5).normalize();cs.push(c);
  const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),axis);const oct=new THREE.Group();oct.position.copy(c);oct.quaternion.copy(q);for(let k=0;k<8;k++){const an=(k%4)*Math.PI/2+(k<4?0:Math.PI/4);const sp=new THREE.Mesh(new THREE.SphereGeometry(.3,18,14),hm);sp.position.set(Math.cos(an)*.3,k<4?-.15:.15,Math.sin(an)*.3);oct.add(pickable(w,sp,'nucleosoom'))}g.add(oct);
  const turns=1.65,steps=40;for(let k=0;k<=steps;k++){const t=k/steps,a=t*turns*Math.PI*2+i;path.push(V(Math.cos(a)*.72,-.3+.6*t,Math.sin(a)*.72).applyQuaternion(q).add(c))}}
 path.push(V(8.4,.4,-.3));
 const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path),low?500:900,.1,8),dm);g.add(pickable(w,tube,'dna'));
 const mid=cs[2].clone().lerp(cs[3],.5);
 w.anchors={nucleosoom:cs[2].clone().add(V(0,1.1,0)),dna:mid.clone().add(V(0,-.9,0))};
 w.extra=[{p:cs[4].clone().add(V(0,1.1,0)),x:'histonen (eiwit)',t:'nucleosoom'},{p:cs[0].clone().lerp(cs[1],.5).add(V(0,-1,0)),x:'linker-DNA',t:'dna'}];
 w.focus={nucleosoom:[cs[2],4.6],dna:[mid,3.4]};
 w.legend='<div><span style="background:#c08af0"></span>histonen (eiwitten)</div><div><span style="background:#3fd0c9"></span>DNA</div><div>"Kralen aan een snoer" = chromatine</div>';
 return w}
/* atomair basenpaar: vereenvoudigde, idealiseerde geometrie (Å) */
const ELC={C:['#6f7c8a',.36],N:['#2f6fe8',.35],O:['#e0353b',.34],P:['#f08a1c',.46],H:['#e8eef4',.22]};
const ELT={C:'koolstof',N:'stikstof',O:'zuurstof',P:'fosfor',H:'waterstof'};
function buildBP(){const pair=S.pair||'AT';const w=newWorld({minD:1.5,maxD:44,defD:30,has:['nucleotide','basenparen','koolstof','stikstof','zuurstof','waterstof','fosfor']});const g=w.group;
 const at=[],bd=[],hb=[];const add=(el,p)=>{at.push({el,p});return at.length-1};const bond=(i,j,o)=>bd.push([i,j,o||1]);
 const ang=d=>d*Math.PI/180,dir=d=>V(Math.cos(ang(d)),Math.sin(ang(d)),0),Z=V(0,0,1);
 const rad=(c,i,L,el)=>{const u=at[i].p.clone().sub(c).normalize();return add(el,at[i].p.clone().addScaledVector(u,L))};
 const rot=(u,deg)=>u.clone().applyAxisAngle(Z,ang(deg));
 const nh2=(cIdx,nIdx)=>{const u=at[nIdx].p.clone().sub(at[cIdx].p).normalize();const hs=[60,-60].map(d=>{const h=add('H',at[nIdx].p.clone().addScaledVector(rot(u,d),1.0));bond(nIdx,h);return h});return hs};
 const near=(hs,acc)=>hs.reduce((a,b)=>at[b].p.distanceTo(at[acc].p)<at[a].p.distanceTo(at[acc].p)?b:a);
 const pur=pair==='AT'?'A':'G',pyr=pair==='AT'?'T':'C';
 // purine
 const cA=V(-2.85,0,0),P={};[['N1',0,'N'],['C6',60,'C'],['C5',120,'C'],['C4',180,'C'],['N3',240,'N'],['C2',300,'C']].forEach(([k,d,e])=>P[k]=add(e,cA.clone().addScaledVector(dir(d),1.4)));
 const M=at[P.C4].p.clone().lerp(at[P.C5].p,.5),out=M.clone().sub(cA).normalize(),pc=M.clone().addScaledVector(out,.9635),R5=1.191;
 const a5=Math.atan2(at[P.C5].p.y-pc.y,at[P.C5].p.x-pc.x);let sg=1;{const t1=pc.clone().add(V(Math.cos(a5+ang(72))*R5,Math.sin(a5+ang(72))*R5,0));if(t1.distanceTo(at[P.C4].p)<.5)sg=-1}
 P.N7=add('N',pc.clone().add(V(Math.cos(a5+sg*ang(72))*R5,Math.sin(a5+sg*ang(72))*R5,0)));P.C8=add('C',pc.clone().add(V(Math.cos(a5+sg*ang(144))*R5,Math.sin(a5+sg*ang(144))*R5,0)));P.N9=add('N',pc.clone().add(V(Math.cos(a5+sg*ang(216))*R5,Math.sin(a5+sg*ang(216))*R5,0)));
 const pb=pur==='A'?{N1C6:2,C2N3:2}:{N1C6:1,C2N3:2};
 bond(P.N1,P.C2);bond(P.C2,P.N3,2);bond(P.N3,P.C4);bond(P.C4,P.C5,2);bond(P.C5,P.C6);bond(P.C6,P.N1,pb.N1C6);bond(P.C5,P.N7);bond(P.N7,P.C8,2);bond(P.C8,P.N9);bond(P.N9,P.C4);
 const h8=rad(pc,P.C8,1.0,'H');bond(P.C8,h8);
 // pyrimidine
 const cT=V(2.85,0,0),Y={};[['N3',180,'N'],['C4',120,'C'],['C5',60,'C'],['C6',0,'C'],['N1',-60,'N'],['C2',-120,'C']].forEach(([k,d,e])=>Y[k]=add(e,cT.clone().addScaledVector(dir(d),1.4)));
 bond(Y.N1,Y.C2);bond(Y.C2,Y.N3);bond(Y.N3,Y.C4,pyr==='C'?2:1);bond(Y.C4,Y.C5);bond(Y.C5,Y.C6,2);bond(Y.C6,Y.N1);
 const O2=rad(cT,Y.C2,1.23,'O');bond(Y.C2,O2,2);const h6=rad(cT,Y.C6,1.0,'H');bond(Y.C6,h6);
 if(pur==='A'){const n6=rad(cA,P.C6,1.34,'N');bond(P.C6,n6);const hs=nh2(P.C6,n6);const h2=rad(cA,P.C2,1.0,'H');bond(P.C2,h2);
  const o4=rad(cT,Y.C4,1.23,'O');bond(Y.C4,o4,2);const c7=rad(cT,Y.C5,1.5,'C');bond(Y.C5,c7);[[0,1,.36],[120,-.5,.36],[240,-.5,-.36]].forEach(([d])=>{const u=at[c7].p.clone().sub(at[Y.C5].p).normalize();const h=add('H',at[c7].p.clone().addScaledVector(rot(u,d===0?0:(d===120?75:-75)),.9).add(V(0,0,d===0?.55:-.4)));bond(c7,h)});
  const h3=rad(cT,Y.N3,1.0,'H');bond(Y.N3,h3);hb.push([near(hs,o4),o4],[h3,P.N1]);}
 else{const o6=rad(cA,P.C6,1.23,'O');bond(P.C6,o6,2);const h1=rad(cA,P.N1,1.0,'H');bond(P.N1,h1);const n2=rad(cA,P.C2,1.34,'N');bond(P.C2,n2);const h2s=nh2(P.C2,n2);
  const n4=rad(cT,Y.C4,1.34,'N');bond(Y.C4,n4);const h4s=nh2(Y.C4,n4);const h5=rad(cT,Y.C5,1.0,'H');bond(Y.C5,h5);
  hb.push([near(h4s,o6),o6],[h1,Y.N3],[near(h2s,O2),O2]);}
 // suiker + fosfaat
 const sugar=(nIdx,d,side)=>{const c1=add('C',at[nIdx].p.clone().addScaledVector(d,1.47));bond(nIdx,c1);const n=d.clone().cross(Z).normalize();const wv=d.clone().multiplyScalar(.45).addScaledVector(Z,side*.9).normalize();const Rs=1.276;const cen=at[c1].p.clone().addScaledVector(wv,Rs);
  const q=wv.clone().cross(n).normalize();const ring=[c1];const els=['C','C','C','O'];for(let k=1;k<5;k++){const ph=k*ang(72);const p=cen.clone().addScaledVector(wv,-Math.cos(ph)*Rs).addScaledVector(q,Math.sin(ph)*Rs);ring.push(add(els[k-1],p))}
  for(let k=0;k<5;k++)bond(ring[k],ring[(k+1)%5]);const [C1,C2,C3,C4,O4]=ring;
  const ou=i=>at[i].p.clone().sub(cen).normalize();
  [n,n.clone().negate()].forEach(v=>{const h=add('H',at[C2].p.clone().addScaledVector(ou(C2).add(v.clone().multiplyScalar(.9)).normalize(),1.0));bond(C2,h)});
  const o3=add('O',at[C3].p.clone().addScaledVector(ou(C3),1.43));bond(C3,o3);const st1=add('stub',at[o3].p.clone().addScaledVector(ou(C3).add(Z.clone().multiplyScalar(side*.4)).normalize(),1.1));bond(o3,st1);
  const c5=add('C',at[C4].p.clone().addScaledVector(ou(C4).add(Z.clone().multiplyScalar(-side*.5)).normalize(),1.52));bond(C4,c5);
  const o5=add('O',at[c5].p.clone().addScaledVector(ou(C4).add(d.clone().multiplyScalar(.6)).normalize(),1.43));bond(c5,o5);
  const pP=add('P',at[o5].p.clone().addScaledVector(d.clone().add(Z.clone().multiplyScalar(-side*.6)).normalize(),1.6));bond(o5,pP);
  const b=at[o5].p.clone().sub(at[pP].p).normalize();let e1=b.clone().cross(Z);if(e1.length()<.1)e1=b.clone().cross(V(1,0,0));e1.normalize();const e2=b.clone().cross(e1).normalize();
  const tet=[0,120,240].map(f=>b.clone().multiplyScalar(-.334).addScaledVector(e1,.943*Math.cos(ang(f))).addScaledVector(e2,.943*Math.sin(ang(f))));
  const op1=add('O',at[pP].p.clone().addScaledVector(tet[0],1.48));bond(pP,op1,2);const op2=add('O',at[pP].p.clone().addScaledVector(tet[1],1.48));bond(pP,op2);const o3p=add('O',at[pP].p.clone().addScaledVector(tet[2],1.6));bond(pP,o3p);const st2=add('stub',at[o3p].p.clone().addScaledVector(tet[2],1.1));bond(o3p,st2);
  return{cen,P:pP,op2}};
 const dPur=at[P.N9].p.clone().sub(pc).normalize(),dPyr=dir(-60);
 const s1=sugar(P.N9,dPur,1),s2=sugar(Y.N1,dPyr,-1);
 // tekenen
 const mats={};const mat=el=>mats[el]||(mats[el]=regMat(w,ELT[el],std(ELC[el][0],{roughness:.45})));
 const bmat=regMat(w,'nucleotide',std('#b9c4ce',{roughness:.5})),smat=new THREE.MeshStandardMaterial({color:'#b9c4ce',transparent:true,opacity:.35});
 const geos={};at.forEach((a,i)=>{if(a.el==='stub')return;const r=ELC[a.el][1];const ge=geos[a.el]||(geos[a.el]=new THREE.SphereGeometry(r,low?14:20,low?10:14));const m=new THREE.Mesh(ge,mat(a.el));m.position.copy(a.p);g.add(pickable(w,m,ELT[a.el]))});
 const cyl=(a,b,r,m,off)=>{const len=a.distanceTo(b);const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,8),m);c.position.copy(a).lerp(b,.5);if(off)c.position.add(off);c.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return c};
 bd.forEach(([i,j,o])=>{const a=at[i].p,b=at[j].p,stub=at[j].el==='stub';const m=stub?smat:bmat;if(o===2){const u=b.clone().sub(a).normalize();let off=u.clone().cross(Z);if(off.length()<.2)off=u.clone().cross(V(1,0,0));off.normalize().multiplyScalar(.11);[off,off.clone().negate()].forEach(v=>g.add(pickable(w,cyl(a,b,.055,m,v),'nucleotide')))}else g.add(pickable(w,cyl(a,b,.085,m),stub?'nucleotide':'nucleotide'))});
 const hbm=regMat(w,'basenparen',std('#9fdcff',{emissive:new THREE.Color('#1d4f66')}));const dg=new THREE.SphereGeometry(.07,8,6);
 hb.forEach(([h,a])=>{const A=at[h].p,B=at[a].p;const n=Math.round(A.distanceTo(B)/.25);for(let k=1;k<n;k++){const d=new THREE.Mesh(dg,hbm);d.position.copy(A).lerp(B,k/n);g.add(pickable(w,d,'basenparen'))}
  const proxy=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,A.distanceTo(B),6),new THREE.MeshBasicMaterial({visible:false}));proxy.position.copy(A).lerp(B,.5);proxy.quaternion.setFromUnitVectors(V(0,1,0),B.clone().sub(A).normalize());g.add(pickable(w,proxy,'basenparen'))});
 const firstOf=el=>at.findIndex(a=>a.el===el);
 const hbMid=at[hb[0][0]].p.clone().lerp(at[hb[0][1]].p,.5);
 w.anchors={nucleotide:s1.cen.clone().add(V(0,-1.6,0)),basenparen:hbMid.clone().add(V(0,.6,.3))};
 const nm={A:'adenine',G:'guanine',T:'thymine',C:'cytosine'};
 w.extra=[{p:cA.clone().add(V(-.4,-.2,1.1)),x:nm[pur]+' (purine)',t:'nucleotide'},{p:cT.clone().add(V(.2,.4,1.1)),x:nm[pyr]+' (pyrimidine)',t:'nucleotide'},{p:at[s2.P].p.clone().add(V(0,0,.9)),x:'fosfaatgroep',t:'fosfor'},{p:s2.cen.clone().add(V(0,0,1.2)),x:'suiker (desoxyribose)',t:'nucleotide'},{p:at[s1.op2].p.clone().add(V(0,0,.6)),x:'O⁻ (negatief)',t:'zuurstof'}];
 const center=V(0,-1.4,0);
 w.home=[.2,1.4];w.focus={nucleotide:[center,30],basenparen:[hbMid,8]};
 ['C','N','O','P','H'].forEach(el=>{const i=at.findIndex(a=>a.el===el&&a.p.distanceTo(hbMid)<6)>=0?at.findIndex(a=>a.el===el&&a.p.distanceTo(hbMid)<6):firstOf(el);w.focus[ELT[el]]=[at[i].p.clone(),6]});
 w.legend=`<div style="pointer-events:auto;display:flex;gap:6px;margin-bottom:4px"><button class="go2" data-pair="AT" style="min-height:34px;padding:0 12px;${pair==='AT'?'border-color:#4bd88a;color:#4bd88a':''}">A–T</button><button class="go2" data-pair="GC" style="min-height:34px;padding:0 12px;${pair==='GC'?'border-color:#4bd88a;color:#4bd88a':''}">C–G</button></div>`+Object.keys(ELT).map(e=>`<div><span style="background:${ELC[e][0]};border-radius:50%"></span>${ELT[e]} (${e})</div>`).join('')+`<div>staafje: covalente binding · dubbel staafje: dubbele binding</div><div>stippels: waterstofbrug (${pair==='AT'?2:3}×)</div><div>Geometrie vereenvoudigd</div>`;
 return w}
/* ---------- processen: hulpfuncties ---------- */
const HT=!!window.THREE,Z0M=HT?new THREE.Matrix4().makeScale(0,0,0):null,QI=HT?new THREE.Quaternion():null,WHT=HT?new THREE.Color(1,1,1):null;
const sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x);const c01=x=>Math.max(0,Math.min(1,x));const seg=(T,a,b)=>sm((T-a)/(b-a));
const wob=(i,T,k)=>Math.sin(T*(2.1+(i*7%5)*.37)*(k||1)+i*1.7)*.6+Math.sin(T*(3.3+(i*3%4)*.29)*(k||1)+i*2.9)*.4;
function batch(w,topic,nS,nC){const mk=(geo,n)=>{const m=new THREE.InstancedMesh(geo,std('#ffffff',{roughness:.42,bump:0}),n);m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);for(let i=0;i<n;i++){m.setMatrixAt(i,Z0M);m.setColorAt(i,WHT)}w.group.add(topic?pickable(w,m,topic):m);return m};
 const S1=mk(new THREE.SphereGeometry(1,14,10),nS),C1=nC?mk(new THREE.CylinderGeometry(1,1,1,10),nC):null;
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Sc=new THREE.Vector3(),C=new THREE.Color(),up=V(0,1,0),d=V(0,0,0),mid=V(0,0,0);
 const col=c=>C.set(c).convertSRGBToLinear();
 return{S:S1,C:C1,
  s(i,p,r,c){Sc.set(r,r,r);M.compose(p,QI,Sc);S1.setMatrixAt(i,M);S1.setColorAt(i,col(c))},
  c(i,a,b,r,c){d.subVectors(b,a);const L=d.length();if(L<1e-4){C1.setMatrixAt(i,Z0M);return}mid.addVectors(a,b).multiplyScalar(.5);Q.setFromUnitVectors(up,d.multiplyScalar(1/L));Sc.set(r,L,r);M.compose(mid,Q,Sc);C1.setMatrixAt(i,M);C1.setColorAt(i,col(c))},
  hs(i){S1.setMatrixAt(i,Z0M)},hc(i){C1.setMatrixAt(i,Z0M)},
  up(){S1.instanceMatrix.needsUpdate=true;S1.instanceColor.needsUpdate=true;if(C1){C1.instanceMatrix.needsUpdate=true;C1.instanceColor.needsUpdate=true}}}}
/* pad van een molecuul dat het membraan oversteekt: cr=[{c,x,z}] in volgorde */
function trav(T,cr,start,walk,mY){let side=start;for(const k of cr){const a=k.c-.45,b=k.c+.45;if(T<a)break;const to=side==='t'?'b':'t';
  if(T<=b){const u=(T-a)/(b-a),e1=V(k.x,side==='t'?mY:-mY,k.z),e2=V(k.x,to==='t'?mY:-mY,k.z);
   if(u<.3)return walk(side,T).lerp(e1,sm(u/.3));if(u<.7)return e1.lerp(e2,sm((u-.3)/.4));return e2.lerp(walk(to,T),sm((u-.7)/.3))}side=to}
 return walk(side,T)}
const lab=(p,x)=>({p:p.clone(),x});const MOB=innerWidth<=760?1.45:1;
const sideAt=(T,cr,start)=>{let s=start;for(const k of cr)if(T>=k.c)s=s==='t'?'b':'t';return s};

/* ---------- wereld: membraan met transportprocessen ---------- */
function buildMembraan(){const w=newWorld({minD:1.6,maxD:32,defD:23,has:['membraan','diffusie','osmose','actief','exocytose'],keep:['membraan'],home:[.42,1.22]});const g=w.group;seed=31;
 const sp=low?.62:.5,HY=1.05,AQ=V(-2.6,0,2.4),PU=V(2.6,0,2.4),SI=V(6.8,0,1.2);
 const L=[];for(let x=-9.4;x<=9.4+1e-6;x+=sp)for(let z=-3.4;z<=3.4+1e-6;z+=sp){const jx=x+(rnd()-.5)*sp*.3,jz=z+(rnd()-.5)*sp*.3;if(Math.hypot(jx-AQ.x,jz-AQ.z)<.95||Math.hypot(jx-PU.x,jz-PU.z)<1.15||Math.hypot(jx+6.3,jz+1.8)<.75)continue;[1,-1].forEach(s=>L.push({x:jx,z:jz,s,ry:rnd()*6.28,tx:(rnd()-.5)*.22,tz:(rnd()-.5)*.22}))}
 const hm=regMat(w,'membraan',std('#43c6db',{roughness:.33})),tm=regMat(w,'membraan',std('#f0cf6a',{roughness:.62,bump:0}));
 const H=new THREE.InstancedMesh(new THREE.SphereGeometry(.22,12,8),hm,L.length),TL=new THREE.InstancedMesh(new THREE.CylinderGeometry(.055,.04,.8,6),tm,L.length*2);
 [H,TL].forEach(m=>{m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);g.add(pickable(w,m,'membraan'))});
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),one=V(1,1,1),tv=V(0,0,0);
 function place(k,dy,hide){const l=L[k];if(hide){H.setMatrixAt(k,Z0M);TL.setMatrixAt(2*k,Z0M);TL.setMatrixAt(2*k+1,Z0M);return}
  M.makeTranslation(l.x,l.s*HY+dy,l.z);H.setMatrixAt(k,M);E.set(l.tx,0,l.tz);Q.setFromEuler(E);
  for(let j=0;j<2;j++){const o=j?.075:-.075;tv.set(l.x+o*Math.cos(l.ry),l.s*(HY-.5)+dy,l.z+o*Math.sin(l.ry));M.compose(tv,Q,one);TL.setMatrixAt(2*k+j,M)}}
 L.forEach((l,k)=>place(k,0,false));
 const near=L.map((l,k)=>[k,Math.hypot(l.x-SI.x,l.z-SI.z)]).filter(a=>a[1]<2.6);
 let siteState='';function site(D,rO){const key=D.toFixed(3)+'|'+rO.toFixed(3);if(key===siteState)return;siteState=key;near.forEach(([k,d])=>place(k,-D*Math.exp(-d*d/1.1),d<rO));H.instanceMatrix.needsUpdate=true;TL.instanceMatrix.needsUpdate=true}
 /* membraaneiwit met suikerketen (decor, hoort bij de bouw) */
 const gp=new THREE.Group();gp.position.set(-6.3,0,-1.8);const gpm=regMat(w,'membraan',std('#7c9cc4'));const b1=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),gpm);b1.scale.set(.62,1.5,.62);gp.add(pickable(w,b1,'membraan'));
 const sgm=regMat(w,'membraan',std('#9ad86b'));[[0,1.75,0],[.18,2.1,.1],[-.2,2.35,-.05],[.3,2.45,.2],[-.05,2.7,.12]].forEach(p=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),sgm);s.position.set(...p);gp.add(pickable(w,s,'membraan'))});g.add(gp);
 /* aquaporine: vier eiwitdelen met een smal kanaal */
 const aqm=regMat(w,'osmose',std('#5b8def',{roughness:.4}));for(let k=0;k<4;k++){const a=Math.PI/4+k*Math.PI/2;const c=new THREE.Mesh(new THREE.CylinderGeometry(.3,.27,2.5,16),aqm);c.position.set(AQ.x+.36*Math.cos(a),0,AQ.z+.36*Math.sin(a));g.add(pickable(w,c,'osmose'))}
 /* ionenpomp: twee helften die kantelen */
 const pm=regMat(w,'actief',std('#b678f0',{roughness:.4})),pm2=regMat(w,'actief',std('#9b5de5',{roughness:.4}));const lobes=[pm,pm2].map((m,k)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,22,16),m);o.scale.set(.46,1.38,.82);o.position.set(PU.x+(k?.44:-.44),0,PU.z);g.add(pickable(w,o,'actief'));return o});
 const setPump=s=>{lobes[0].rotation.z=s*.26;lobes[1].rotation.z=-s*.26};
 /* blaasjes */
 const vm=()=>new THREE.MeshStandardMaterial({color:lin('#43c6db'),roughness:.3,transparent:true,opacity:.42,emissive:lin('#0f4f5a'),depthWrite:false});
 const VA=pickable(w,new THREE.Mesh(new THREE.SphereGeometry(.95,28,20),vm()),'exocytose'),VB=pickable(w,new THREE.Mesh(new THREE.SphereGeometry(.85,28,20),vm()),'exocytose');g.add(VA,VB);
 /* moleculen per proces */
 const bD=batch(w,'diffusie',28),bO=batch(w,'osmose',59),bA=batch(w,'actief',24),bE=batch(w,'exocytose',10);
 const box=(cx,cz,ex,ez)=>(i,side,T)=>V(cx+ex*wob(i,T,1.6),(side==='t'?2.65:-2.65)+.85*wob(i+11,T,1.6),cz+ez*wob(i+23,T,1.6));
 /* diffusie */
 const dW=box(-7.1,.7,1.6,2.2);const dCr=[];for(let i=0;i<14;i++)dCr.push([]);
 [[0,2.05],[1,2.3],[2,2.55],[3,2.8],[4,3.05],[5,3.55],[6,4.05]].forEach(([i,c],n)=>dCr[i].push({c,x:-8.4+n*.45,z:3.05}));dCr[12].push({c:2.95,x:-6.2,z:3.1});dCr[13].push({c:3.8,x:-5.6,z:3.0});
 const dPos=[];const dRun=T=>{let top=0;for(let i=0;i<14;i++){const st=i<12?'t':'b';const p=trav(T,dCr[i],st,(s,t)=>dW(i,s,t),1.62);dPos[i]=p;if(sideAt(T,dCr[i],st)==='t')top++;const a=T*2.2+i,ax=V(Math.cos(a)*.15,Math.sin(a*.7)*.08,Math.sin(a)*.15);bD.s(2*i,p.clone().add(ax),.19,'#e5484d');bD.s(2*i+1,p.clone().sub(ax),.19,'#e5484d')}bD.up();dRun.top=top};
 /* osmose */
 const oW=box(-2.6,.9,1.35,1.6);const oCr=[];for(let i=0;i<16;i++)oCr.push([]);
 [[0,.55],[1,2.1],[2,2.3],[3,2.5],[4,2.7],[5,3.2],[6,3.75]].forEach(([i,c])=>oCr[i].push({c,x:AQ.x,z:AQ.z}));oCr[10].push({c:2.95,x:AQ.x,z:AQ.z});
 const sol=[];for(let i=0;i<11;i++)sol.push({side:i<3?'t':'b'});
 const oRun=T=>{let top=0;for(let i=0;i<16;i++){const st=i<10?'t':'b';const p=trav(T,oCr[i],st,(s,t)=>oW(i,s,t),1.55);if(sideAt(T,oCr[i],st)==='t')top++;const a=T*1.8+i*.9;
   bO.s(3*i,p,.17,'#e5484d');bO.s(3*i+1,p.clone().add(V(Math.cos(a)*.2,.13,Math.sin(a)*.2)),.11,'#eef2f6');bO.s(3*i+2,p.clone().add(V(Math.cos(a+1.8)*.2,.13,Math.sin(a+1.8)*.2)),.11,'#eef2f6')}
  sol.forEach((s,i)=>{let p=oW(i+40,s.side,T);if(i===0){const b=seg(T,.15,.5)*(1-seg(T,.55,.9));p=p.lerp(V(AQ.x+.9,1.55,AQ.z-.2),b)}const pulse=s.side==='b'?1+.22*seg(T,1,1.3)*(1-seg(T,1.7,2))*Math.abs(Math.sin(T*9)):1;bO.s(48+i,p,.3*pulse,'#8b5cf6')});bO.up();oRun.top=top};
 /* actief transport */
 const aW=box(2.6,.6,1.4,1.7);const SITE=k=>V(PU.x+(k-1)*.2,0,PU.z+.05);
 const aU=T=>T<1?0:T<2?(T-1)*.3:T<3?.3+(T-2)*.4:T<4?.7+(T-3)*.3:Math.min(2,1+(T-4)/1.4);
 const aRun=T=>{const u=aU(T),n=Math.min(1,Math.floor(u)),v=u-n;let s=v<.5?-1:v<.7?-1+2*sm((v-.5)/.2):v<.9?1:1-2*sm((v-.9)/.1);if(u>=2)s=-1;setPump(s);aRun.u=u;
  for(let c=0;c<2;c++){const vv=u-c;for(let k=0;k<3;k++){const i=c*3+k;let p;const bs=SITE(k).add(V(0,-.42,0)),ts=SITE(k).add(V(0,.42,0));
    if(vv<0)p=aW(i,'b',T);else if(vv<.2)p=aW(i,'b',T).lerp(bs,sm(vv/.2));else if(vv<.5)p=bs;else if(vv<.7)p=bs.lerp(ts,sm((vv-.5)/.2));else if(vv<.9)p=ts.lerp(aW(i+20,'t',T),sm((vv-.7)/.2));else p=aW(i+20,'t',T);
    bA.s(i,p,.2,'#fbbf24')}
   const dock=V(PU.x,-1.75,PU.z+.1),away=V(PU.x+1.8,-3.4,PU.z-.4),far=V(PU.x-1.6,-3.6,PU.z-1.2+c*.6);let ap;
   if(vv<.2)ap=far.clone().add(V(.3*wob(c,T),.2*wob(c+3,T),0));else if(vv<.4)ap=far.clone().lerp(dock,sm((vv-.2)/.2));else ap=dock.clone();
   const split=vv>=.45,adp=split?dock.clone().lerp(away,sm((vv-.45)/.4)):ap,pp=split?(vv<.9?dock.clone().add(V(.35,.2,0)):dock.clone().add(V(.35,.2,0)).lerp(V(PU.x-.4,-3.2,PU.z+.8),sm((vv-.9)/.3))):ap.clone().add(V(.62,0,0));
   const gone=vv>1.4;const o=16+c*4;
   if(gone){for(let j=0;j<4;j++)bA.hs(o+j)}else{bA.s(o,adp,.26,'#60a5fa');bA.s(o+1,adp.clone().add(V(.36,0,0)),.14,'#f39a3a');bA.s(o+2,adp.clone().add(V(.6,.05,0)),.14,'#f39a3a');bA.s(o+3,pp,.14,'#f39a3a')}}
  for(let i=6;i<16;i++)bA.s(i,aW(i+30,'t',T),.2,'#fbbf24');bA.up()};
 /* endo- en exocytose */
 const eRun=T=>{const yA=T<1?-4.2+2.15*sm(T):T<2?-2.05+.75*seg(T,1,1.5):-1.3;const fade=1-seg(T,1.5,2);VA.visible=fade>.02;VA.position.set(SI.x,yA,SI.z);VA.scale.set(1,1-.55*seg(T,1.5,2),1).multiplyScalar(.3+.7*fade);VA.material.opacity=.42*fade;
  const rO=seg(T,1.45,1.95)*1.05*(1-seg(T,2.4,3));const D=seg(T,3.1,4)*1.85*(1-seg(T,4.05,4.35));site(D,rO);
  for(let i=0;i<6;i++){const a=i*1.05,inV=V(SI.x+.42*Math.cos(a+T),yA+.3*Math.sin(i*2+T*1.3),SI.z+.42*Math.sin(a+T));const out=V(SI.x-1.2+i*.5+.2*wob(i,T),2.1+.5*wob(i+5,T)+i%2*.5,SI.z+.9*wob(i+9,T));bE.s(i,inV.lerp(out,seg(T,2,2.7)),.17,'#4ade80')}
  const pinch=seg(T,4,4.25),yB=-1.55-1.9*seg(T,4.25,4.95);VB.visible=T>4;VB.position.set(SI.x,yB,SI.z);VB.scale.setScalar(.2+.8*pinch);
  for(let i=0;i<4;i++){const a=i*1.57;const free=V(SI.x-.6+i*.4+.15*wob(i+2,T),2.2+.3*wob(i+7,T),SI.z+.5*Math.sin(a));const pit=V(SI.x+.35*Math.cos(a),1.05-D*.95+.25,SI.z+.35*Math.sin(a));const inB=V(SI.x+.35*Math.cos(a+T),yB+.2*Math.sin(a),SI.z+.35*Math.sin(a+T));
   let p=T<3.1?free:T<4?free.lerp(pit,seg(T,3.1,3.8)):T<4.25?pit.lerp(inB,pinch):inB;bE.s(6+i,p,.2,'#f472b6')}bE.up();eRun.yA=yA;eRun.yB=yB};
 const tw=id=>tierOf(id)>=3,tx=(a,b)=>id=>tierOf(id)===1?a:b;
 w.procs={
  diffusie:{run:dRun,steps:()=>[{a:0,b:1,x:['Buiten de cel (boven) zijn veel zuurstofmoleculen, binnen (onder) weinig.','Er is een concentratieverschil: buiten de cel is de concentratie zuurstof hoog, in de cel laag.']},
    {a:1,b:2,x:['De moleculen bewegen steeds, alle kanten op.','Moleculen bewegen willekeurig door hun warmtebeweging.']},
    {a:2,b:3.3,x:['Zuurstof gaat dwars door het membraan. Er gaan meer moleculen naar binnen dan naar buiten.','Zuurstof is klein en apolair en gaat dwars door de fosfolipidenlaag. Netto gaan er meer moleculen van hoog naar laag: diffusie.']},
    {a:3.3,b:4.6,x:['Nu zijn er boven en onder even veel. De moleculen blijven bewegen.','Evenwicht: de concentraties zijn gelijk. Moleculen gaan nog steeds heen en weer, maar netto verandert er niets.']}],
   dyn:T=>{const o=[lab(dPos[0]||V(-7,2.6,.7),'zuurstof (O₂)')];o.push(lab(V(-8.2,3.5,0),`buiten: ${dRun.top} · binnen: ${14-dRun.top}`));return o}},
  osmose:{run:oRun,steps:()=>[{a:0,b:1,x:['Water kan door het eiwitkanaal (aquaporine). De paarse opgeloste deeltjes niet.','Het membraan is selectief permeabel: water gaat door aquaporinen, de opgeloste stof (paars) kan er niet door.']},
    {a:1,b:2,x:['In de cel zitten meer paarse deeltjes dan erbuiten.','In de cel zijn meer opgeloste deeltjes: de osmotische waarde is binnen hoger dan buiten.']},
    {a:2,b:3.5,x:['Er gaat meer water naar binnen dan naar buiten.','Water gaat netto naar de kant met de hoogste osmotische waarde: de cel in. Dat is osmose.']},
    {a:3.5,b:4.5,x:['De cel neemt water op en zwelt op.','De cel zwelt op. Een dierlijke cel kan in een hypotone oplossing barsten; een plantencel krijgt turgor.']}],
   dyn:T=>[lab(V(AQ.x,1.75,AQ.z+.7),'aquaporine'),lab(V(-3.6,3.5,0),`water buiten: ${oRun.top} · binnen: ${16-oRun.top}`),lab(V(-1.6,-3.9,1),'opgeloste stof')]},
  actief:{run:aRun,steps:()=>[{a:0,b:1,x:['Buiten de cel zijn veel natriumionen (geel), binnen weinig.','Buiten de cel is de concentratie Na⁺ hoog, binnen laag. De cel moet toch Na⁺ naar buiten brengen.']},
    {a:1,b:2,x:['Drie ionen binden aan de pomp. Een ATP-molecuul komt eraan.','Drie Na⁺-ionen binden aan de binnenkant van het transporteiwit (ionenpomp). ATP bindt aan de pomp.']},
    {a:2,b:3,x:['ATP geeft energie. De pomp verandert van vorm.','ATP geeft een fosfaatgroep af (ATP → ADP + P). Met die energie verandert de pomp van vorm en gaat open naar buiten.']},
    {a:3,b:4,x:['De ionen komen buiten vrij, waar er al veel zijn.','De ionen komen vrij aan de buitenkant: tegen het concentratieverschil in. Dat is actief transport.']},
    {a:4,b:5.4,x:['Dit gebeurt steeds opnieuw. Elke keer is er nieuwe ATP nodig.','De pomp keert terug en herhaalt de cyclus. Per cyclus is één ATP nodig.']}],
   dyn:T=>{const u=aRun.u||0,v=u-Math.min(1,Math.floor(u)),o=[lab(V(PU.x,1.9,PU.z+.6),tierOf('actief')>=3?'ionenpomp':'pomp (transporteiwit)'),lab(V(1.4,3.6,0),'veel Na⁺ (buiten)'),lab(V(.9,-3.4,.5),'weinig Na⁺ (binnen)')];if(v>.18&&v<.47)o.push(lab(V(PU.x,-2.2,PU.z),'ATP'));if(v>=.47&&v<1.2)o.push(lab(V(PU.x+1.2,-2.9,PU.z),'ADP + P'));return o}},
  exocytose:{run:eRun,steps:()=>[{a:0,b:1,x:['Een blaasje met stoffen komt naar het celmembraan.','Een transportblaasje uit het Golgi-systeem beweegt naar het celmembraan.']},
    {a:1,b:2,x:['Het blaasje smelt samen met het celmembraan.','Het membraan van het blaasje versmelt met het celmembraan.']},
    {a:2,b:3,x:['De stoffen komen buiten de cel. Dat heet exocytose.','De inhoud komt buiten de cel: exocytose. Het membraan van het blaasje is nu deel van het celmembraan.']},
    {a:3,b:5,x:['Andersom kan ook: het membraan stulpt in en neemt iets mee naar binnen. Dat heet endocytose.','Endocytose: het membraan stulpt in rond deeltjes van buiten en snoert een blaasje af naar binnen.']}],
   dyn:T=>{const o=[];if(T<2)o.push(lab(V(SI.x,eRun.yA+1.2,SI.z+.6),'transportblaasje'));else if(T<3)o.push(lab(V(SI.x,3.2,SI.z),'inhoud buiten de cel'));if(T>3.2&&T<4.1)o.push(lab(V(SI.x,.4,SI.z+1),'membraan stulpt in'));if(T>=4.1)o.push(lab(V(SI.x,eRun.yB-1.2,SI.z+.6),tierOf('exocytose')>=3?'endosoom':'nieuw blaasje'));return o}}};
 Object.values(w.procs).forEach(p=>p.run(0));
 w.anchors={membraan:V(-4.6,1.4,3.2),diffusie:V(-7.1,4.6,0),osmose:V(-2.6,4.6,0),actief:V(2.6,4.6,0),exocytose:V(6.8,4.6,0)};
 w.extra=[{p:V(8.6,3.2,0),x:'buiten de cel',t:'membraan'},{p:V(8.6,-3.4,0),x:'in de cel (cytoplasma)',t:'membraan'},{p:V(-4.1,HY+.2,3.3),x:()=>tw('membraan')?'hydrofiele kop':'kop (trekt water aan)',t:'membraan'},{p:V(-3.95,.35,3.3),x:()=>tw('membraan')?'hydrofobe staarten':'staarten (stoten water af)',t:'membraan'},{p:V(-6.3,2.9,-1.8),x:'membraaneiwit',t:'membraan'},{p:V(-6.7,HY+.25,3.45),x:'buitenste laag fosfolipiden',t:'membraan',only:1},{p:V(-6.7,-HY-.15,3.45),x:'binnenste laag fosfolipiden',t:'membraan',only:1}];
 w.focus={membraan:[V(-5.5,.1,2.4),10*MOB],diffusie:[V(-7,.7,1),16.5*MOB],osmose:[V(-2.6,.7,1),16.5*MOB],actief:[V(2.6,.7,1),16.5*MOB],exocytose:[V(6.8,.15,1),17*MOB]};const sv=V(.22,.2,1);w.view={membraan:V(.3,.16,1),diffusie:sv,osmose:sv,actief:sv,exocytose:sv};
 const LG=(a)=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 w.legends={diffusie:LG([['#43c6db','kop van fosfolipide'],['#f0cf6a','staarten'],['#e5484d','zuurstof (O₂)']]),osmose:LG([['#e5484d','water (H₂O)'],['#8b5cf6','opgeloste stof'],['#5b8def','aquaporine']]),actief:LG([['#fbbf24','natriumion (Na⁺)'],['#b678f0','ionenpomp'],['#60a5fa','ATP (met oranje fosfaatgroepen)']]),exocytose:LG([['#43c6db','membraan en blaasje'],['#4ade80','stoffen naar buiten'],['#f472b6','stoffen naar binnen']])};
 w.legend='<div><span style="background:#43c6db"></span>kop van fosfolipide</div><div><span style="background:#f0cf6a"></span>staarten</div><div><span style="background:#e5484d"></span>zuurstof / water</div><div><span style="background:#8b5cf6"></span>opgeloste stof</div><div><span style="background:#fbbf24"></span>natriumion (Na⁺)</div><div><span style="background:#b678f0"></span>ionenpomp</div><div><span style="background:#5b8def"></span>aquaporine</div>';
 return w}

/* ---------- wereld: DNA-replicatie ---------- */
function buildReplicatie(){const V5=isVwo();const w=newWorld({minD:3,maxD:36,defD:24,has:['replicatie'],home:[.12,1.32],vf:V5});const g=w.group;seed=41;
 const seq='ATGCGTACCTGAATCGGCTAATGCATTGCCGATAC',N=seq.length,cp={A:'T',T:'A',C:'G',G:'C'},col={A:'#e0393f',T:'#e8a91a',C:'#2f7fe0',G:'#2fb866'};
 const s=.44,R=1,xs=i=>(i-(N-1)/2)*s,OLD='#1fa8a0',NEW='#a3e635',PRI='#f97316',F=7;
 const b=batch(w,'replicatie',4*N+14,8*N+14);
 const hel=pickable(w,new THREE.Mesh(new THREE.TorusGeometry(1.25,.26,14,40),std('#e879f9')),'replicatie');hel.rotation.y=Math.PI/2;g.add(hel);
 const pmat=()=>new THREE.MeshStandardMaterial({color:lin('#f59e0b'),transparent:true,opacity:.5,roughness:.3,emissive:lin('#5a3300'),depthWrite:false});
 const PL=pickable(w,new THREE.Mesh(new THREE.SphereGeometry(.8,22,16),pmat()),'replicatie'),PG=pickable(w,new THREE.Mesh(new THREE.SphereGeometry(.8,22,16),pmat()),'replicatie');g.add(PL,PG);
 const fT=T=>T<1?N:T<4.6?N-.5-(T-1)/3.6*(N+.5):-1;const fInv=x=>1+(N-.5-x)/(N+.5)*3.6;
 const frag=[];for(let k=0;k*F<N;k++){const hi=N-1-k*F,lo=Math.max(0,hi-F+1);frag.push({hi,lo,t0:Math.max(2,fInv(lo-.6))})}
 const fragOf=i=>frag.find(f=>i>=f.lo&&i<=f.hi);
 const off=[];for(let i=0;i<2*N;i++){const a=rnd()*6.28,e=rnd()*1.2-.6;off.push(V(Math.cos(a)*2.3,e*2,Math.sin(a)*1.6+1.6))}
 const free=[];for(let k=0;k<14;k++)free.push({c:V((rnd()-.5)*13,(rnd()<.5?1:-1)*(3+rnd()*1.3),(rnd()-.5)*4),b:'ATCG'[k%4]});
 let info={};
 const run=T=>{const f=fT(T),gate=T>=2,ext=seg(T,4.7,5.5)*1.1,pl=gate?Math.max(f+1.3,N-1-(T-2)*25):N+5;
  const P={tb:[],bb:[],nt:[],nb:[],ct:[],cb:[]};let lagPos=null;
  for(let i=0;i<N;i++){const x=xs(i),d=i-f,k=d>0?sm(c01(d/2.2)):0,a=i*2*Math.PI/10,sep=Math.min(Math.max(d,0)*.5,1.7)+ext*(d>0?1:0);
   const tc=V(x,R*Math.cos(a),R*Math.sin(a)),bc=V(x,R*Math.cos(a+Math.PI*.8),R*Math.sin(a+Math.PI*.8)),mc=tc.clone().lerp(bc,.5);
   const Yt=.9+sep,Yb=-(.9+sep);const to=V(x,Yt,0),bo=V(x,Yb,0);
   const T1=tc.clone().lerp(to,k),B1=bc.clone().lerp(bo,k),mT=mc.clone().lerp(V(x,Yt-.9,0),k),mB=mc.clone().lerp(V(x,Yb+.9,0),k);
   P.tb[i]=T1;P.bb[i]=B1;
   b.s(i,T1,.17,OLD);b.s(N+i,B1,.17,OLD);b.c(i,T1,mT,.1,col[seq[i]]);b.c(N+i,B1,mB,.1,col[cp[seq[i]]]);
   /* nieuwe nucleotiden */
   const cl=gate&&d>0?c01((i-pl)*1.2):0;const fr=fragOf(i);const pos=gate&&T>=fr.t0?fr.lo+(T-fr.t0)*14:-99;const cb=gate&&d>0?c01((pos-i)*1.2):0;
   if(fr&&pos>fr.lo-1&&pos<fr.hi+1)lagPos={i:pos,Yb};
   [[cl,V(x,Yt-1.8,0),V(x,Yt-.9,0),cp[seq[i]],0,i>=N-2],[cb,V(x,Yb+1.8,0),V(x,Yb+.9,0),seq[i],1,fr&&i<=fr.lo+1]].forEach(([c,bp,mid,base,j,pr])=>{const id=2*N+j*N+i;
    if(c<=.02){b.hs(id);b.hc(2*N+j*N+i);(j?P.cb:P.ct)[i]=0;return}const o=off[j*N+i].clone().multiplyScalar(1-sm(c));const B=bp.clone().add(o),Mi=mid.clone().add(o);
    b.s(id,B,.17,V5&&pr?PRI:NEW);b.c(2*N+j*N+i,B,Mi,.1,col[base]);(j?P.cb:P.ct)[i]=c>.98?B:0;(j?P.nb:P.nt)[i]=B})}
  /* ruggengraat-verbindingen */
  let ci=4*N;for(let i=0;i<N-1;i++){b.c(ci++,P.tb[i],P.tb[i+1],.07,OLD);b.c(ci++,P.bb[i],P.bb[i+1],.07,OLD);
   if(P.ct[i]&&P.ct[i+1])b.c(ci++,P.ct[i],P.ct[i+1],.07,NEW);else b.hc(ci++);
   if(P.cb[i]&&P.cb[i+1]&&fragOf(i)===fragOf(i+1))b.c(ci++,P.cb[i],P.cb[i+1],.07,NEW);else b.hc(ci++)}
  for(;ci<8*N;ci++)b.hc(ci);
  /* vrije nucleotiden */
  free.forEach((n,k)=>{const p=n.c.clone().add(V(.5*wob(k,T,.7),.4*wob(k+4,T,.7),.4*wob(k+8,T,.7)));b.s(4*N+k,p,.17,NEW);b.c(8*N+k,p,p.clone().add(V(.15,-.55*Math.sign(n.c.y),0)),.1,col[n.b])});b.up();
  /* enzymen */
  const fx=xs(Math.max(-1,Math.min(N,f)));hel.visible=T>=.9&&f>-.9;hel.position.set(fx-.15,0,0);hel.rotation.x=T*3;
  PL.visible=gate&&pl<N-.5&&pl>-1.5&&T<4.9;if(PL.visible){const ii=Math.max(0,Math.min(N-1,Math.round(pl+.6)));PL.position.set(xs(pl+.6),(P.tb[ii].y)-.9,0)}
  PG.visible=gate&&!!lagPos&&T<5.3;if(PG.visible)PG.position.set(xs(lagPos.i),lagPos.Yb+.9,0);
  info={f,fx,pl,P,lagPos,T}};
 const st=V5?[{a:0,b:1,x:['Dit is DNA: een dubbele helix. Voor een celdeling moet het gekopieerd worden.','Het DNA wordt verdubbeld in de S-fase, voor de celdeling.']},
   {a:1,b:2,x:['Het DNA gaat open als een rits: de twee strengen gaan uit elkaar.','Helicase ritst het DNA open: de waterstofbruggen tussen de basenparen worden verbroken. Er ontstaat een replicatievork.']},
   {a:2,b:3.3,x:['Losse bouwsteentjes komen tegenover de oude streng: A bij T, C bij G.','DNA-polymerase zet vrije DNA-nucleotiden tegenover elke oude streng volgens de basenparing (A–T, C–G).']},
   {a:3.3,b:4.7,x:['De ene nieuwe streng wordt in één stuk gemaakt, de andere in stukjes.','Leading streng: continu, richting de vork. Lagging streng: in Okazaki-fragmenten van de vork af, elk begint met een primer (oranje). DNA-polymerase werkt alleen van 5′ naar 3′.']},
   {a:4.7,b:5.6,x:['Klaar: twee dezelfde DNA-moleculen, elk met een oude en een nieuwe streng.','Resultaat: twee identieke DNA-moleculen, elk met één oude en één nieuwe streng (semiconservatief). Later worden de primers vervangen en de fragmenten gekoppeld.']}]
  :[{a:0,b:1,x:['Dit is DNA: een dubbele helix. Voor een celdeling moet het gekopieerd worden.','Het DNA wordt verdubbeld in de S-fase, voor de celdeling (M-fase).']},
   {a:1,b:2,x:['Het DNA gaat open als een rits: de twee strengen gaan uit elkaar.','De waterstofbruggen tussen de basenparen worden verbroken: de twee strengen gaan uit elkaar.']},
   {a:2,b:4.7,x:['Losse bouwsteentjes komen tegenover de oude streng: A bij T, C bij G.','DNA-polymerase zet vrije DNA-nucleotiden tegenover elke oude streng (A–T, C–G) en koppelt ze aan elkaar.']},
   {a:4.7,b:5.6,x:['Klaar: twee dezelfde DNA-moleculen, elk met een oude en een nieuwe streng.','Resultaat: twee identieke DNA-moleculen, elk met één oude en één nieuwe streng. Na de replicatie bestaat elk chromosoom uit twee chromatiden.']}];
 w.procs={replicatie:{run,steps:()=>st,dyn:T=>{const I=info,o=[],tr=tierOf('replicatie');if(!I.P)return o;
  if(I.f>6)o.push(lab(V(xs(4),1.7,0),'DNA (dubbele helix)'));
  if(T>=1&&I.f>-.5)o.push(lab(V(I.fx,1.9,0),V5||tr>=3?'helicase: ritst open':'hier gaat het DNA open'));
  if(PL.visible)o.push(lab(PL.position.clone().add(V(0,.9,0)),'DNA-polymerase'));
  const ii=Math.min(N-1,Math.round(I.pl+5));if(T>=2.4&&I.P.ct[ii])o.push(lab(I.P.ct[ii].clone().add(V(0,-.6,0)),'nieuwe streng'));
  if(T>=1.5&&I.P.tb[N-2])o.push(lab(I.P.tb[N-2].clone().add(V(0,.5,0)),'oude streng'));
  if(T>=2&&T<4.7)o.push(lab(free[1].c,'vrije DNA-nucleotiden'));
  if(V5&&T>=3.3&&T<5.6){o.push(lab(V(xs(N-8),I.P.tb[N-8].y-2.3,0),'leading streng'),lab(V(xs(N-8),I.P.bb[N-8].y+.6,0),'lagging streng'));const fd=frag.find(f=>I.P.cb[f.hi]&&I.P.cb[f.lo]);if(fd&&I.P.cb[fd.lo])o.push(lab(I.P.cb[Math.round((fd.lo+fd.hi)/2)].clone().add(V(0,-.5,0)),'Okazaki-fragment'));if(I.lagPos)o.push(lab(V(xs(Math.floor(I.lagPos.i/F)*F),I.lagPos.Yb+2.3,0),'primer'))}
  if(T>=4.9)o.push(lab(V(xs(N/2),3.9,0),'twee identieke DNA-moleculen'));return o}}};
 run(0);w.anchors={};w.focus={replicatie:[V(0,0,0),24*MOB]};
 w.legend='<div><span style="background:#1fa8a0"></span>oude streng</div><div><span style="background:#a3e635"></span>nieuwe streng</div>'+(V5?'<div><span style="background:#f97316"></span>primer</div>':'')+'<div><span style="background:#e0393f"></span>A <span style="background:#e8a91a;margin-left:8px"></span>T <span style="background:#2f7fe0;margin-left:8px"></span>C <span style="background:#2fb866;margin-left:8px"></span>G</div><div><span style="background:#e879f9"></span>'+(V5?'helicase':'openritsen')+'</div><div><span style="background:#f59e0b"></span>DNA-polymerase</div>';
 return w}

/* ---------- wereld: eiwitsynthese ---------- */
function buildEiwit(){const V5=isVwo();const w=newWorld({minD:3,maxD:38,defD:23.5,has:['eiwitsynthese'],home:[.22,1.36],vf:V5});const g=w.group;seed=51;
 const mat='AUGGCUUGGAAAUAA',pre=V5?'AUGGCUGUCCAGUGGAAAUAA':mat,intr=V5?[6,11]:null,M=pre.length,MM=mat.length;
 const toDNA={A:'A',U:'T',G:'G',C:'C'},cpD={A:'T',T:'A',C:'G',G:'C'},cpR={A:'U',U:'A',C:'G',G:'C'};
 const colB={A:'#e0393f',T:'#e8a91a',U:'#fb923c',C:'#2f7fe0',G:'#2fb866'};const AA=[['Met','methionine','#f472b6'],['Ala','alanine','#60a5fa'],['Trp','tryptofaan','#fbbf24'],['Lys','lysine','#34d399']];
 const s=.36,YD=3.7,gp=.5,FL=2,NB=M+2*FL,xg=j=>4.1-(j+FL)*s,Yn=1.6,Ye=.55,Yc=-1.5,xP=4.6;
 const mIdx=[];let mm=0;for(let j=0;j<M;j++){if(intr&&j>=intr[0]&&j<=intr[1])mIdx.push(-1);else mIdx.push(mm++)}
 const b=batch(w,'eiwitsynthese',2*NB+M+12,4*NB+2*M+24);
 /* kernmembraan (twee lagen) met kernporie */
 const em=new THREE.MeshStandardMaterial({color:lin('#7d6ff0'),transparent:true,opacity:.28,roughness:.5,depthWrite:false,side:THREE.DoubleSide});
 [Ye-.15,Ye+.15].forEach(y=>{[[V((-6.8+xP-.55)/2,y,0),V(xP-.55+6.8,.08,6.4)],[V((xP+.55+6.8)/2,y,0),V(6.8-xP-.55,.08,6.4)],[V(xP,y,1.865),V(1.1,.08,2.67)],[V(xP,y,-1.865),V(1.1,.08,2.67)]].forEach(([p,sz])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sz.x,sz.y,sz.z),em);m.position.copy(p);g.add(pickable(w,m,'eiwitsynthese'))})});
 const pore=new THREE.Mesh(new THREE.TorusGeometry(.62,.12,10,28),std('#a99cf5'));pore.rotation.x=Math.PI/2;pore.position.set(xP,Ye,0);g.add(pickable(w,pore,'eiwitsynthese'));
 const tm=(c,op)=>new THREE.MeshStandardMaterial({color:lin(c),transparent:true,opacity:op||.55,roughness:.35,emissive:lin('#1a1a1a'),depthWrite:false});
 const POL=pickable(w,new THREE.Mesh(new THREE.SphereGeometry(.9,24,16),tm('#38bdf8')),'eiwitsynthese');g.add(POL);
 const RS=pickable(w,new THREE.Mesh(new THREE.SphereGeometry(1,24,16),tm('#f2c14b',.62)),'eiwitsynthese'),RL=pickable(w,new THREE.Mesh(new THREE.SphereGeometry(1,24,16),tm('#e5a92c',.5)),'eiwitsynthese');RS.scale.set(1,.48,.82);RL.scale.set(1.2,.85,1);g.add(RS,RL);
 const tTr0=1,tTr1=2.6,tSet=2.9,tSp1=V5?3.7:2.9,tEx1=tSp1+1.2,tTl0=tEx1,tc=c=>tTl0+.35+c*.6,tc4=tc(4),tF=tc4+1.15;
 /* exportpad: kern (naar rechts) -> door de porie omlaag -> cytoplasma (naar links) */
 const X0=xg(MM-1)-1,L1=xP-X0,L2=Yn-Yc,Dmax=L1+L2-.1;
 const path=q=>q<=L1?V(X0+q,Yn,0):q<=L1+L2?V(xP,Yn-(q-L1),0):V(xP-(q-L1-L2),Yc,0);
 const xm=m=>xP-.9-(MM-1-m)*s;
 let info={};
 const run=T=>{
  const pc=T<tTr0?-1.5:T<tTr1?-1+(T-tTr0)/(tTr1-tTr0)*(M+1):M+1.5,on=seg(T,.5,1)*(1-seg(T,tTr1,tTr1+.3));
  const cod=[],tmp=[];
  for(let i=0;i<NB;i++){const j=i-FL,x=xg(j),bse=j>=0&&j<M?toDNA[pre[j]]:'GAT'[i%3],o=on*Math.exp(-Math.pow((j-pc)/1.7,2));
   const ct=V(x,YD+gp+.4*o,0),tt=V(x,YD-gp-.4*o,0);cod[i]=ct;tmp[i]=tt;
   b.s(i,ct,.15,'#1fa8a0');b.s(NB+i,tt,.15,'#178f88');
   b.c(i,ct,V(x,(YD+.02)*(1-o)+(ct.y-.45)*o,0),.085,colB[bse]);b.c(NB+i,tt,V(x,(YD-.02)*(1-o)+(tt.y-.45)*o,0),.085,colB[cpD[bse]])}
  let ci=2*NB;for(let i=0;i<NB-1;i++){b.c(ci++,cod[i],cod[i+1],.06,'#1fa8a0');b.c(ci++,tmp[i],tmp[i+1],.06,'#178f88')}
  /* mRNA */
  const Yp=YD-gp-1.4,R=[];
  for(let j=0;j<M;j++){let p=null;const m=mIdx[j];
   if(pc>j+.5||T>=tTr1){const lag=pc-j;p=V(xg(j),Yp,0).lerp(V(xg(j),Yn,.15*Math.sin(j*1.3)),seg(lag,2.2,3.4));
    if(T>=tTr1)p.z*=1-seg(T,tTr1,tSet);
    if(m<0){p.y+=1.3*seg(T,tSet,tSet+.4);p.z-=.9*seg(T,tSet,tSet+.4)}
    else{if(intr)p.x=xg(j)+(xg(m)-xg(j))*seg(T,tSet+.35,tSet+.75);if(T>tSp1){const q=xg(m)-X0+Dmax*seg(T,tSp1,tEx1);p=path(q)}}}
   R[j]=p;const id=2*NB+j,sc=m<0?1-seg(T,tSet+.2,tSet+.55):1;
   if(!p||sc<.02){b.hs(id);b.hc(4*NB-2+j);continue}
   const dn=p.y<Ye?-1:1;b.s(id,p,.15*sc,m<0&&V5?'#94a3b8':'#fb923c');b.c(4*NB-2+j,p,p.clone().add(V(0,.5*sc*dn,0)),.085*sc,colB[pre[j]])}
  ci=4*NB-2+M;for(let j=0;j<M-1;j++){const a=R[j],c=R[j+1];const ij=mIdx[j]<0||mIdx[j+1]<0;if(a&&c&&a.distanceTo(c)<.9&&(!ij||T<tSet+.2))b.c(ci++,a,c,.055,ij&&V5&&mIdx[j]<0&&mIdx[j+1]<0?'#94a3b8':'#fb923c');else if(a&&c&&a.distanceTo(c)<.9&&T<tSet+.2)b.c(ci++,a,c,.055,'#fb923c');else b.hc(ci++)}
  /* RNA-polymerase */
  POL.visible=T>.2&&T<tTr1+.5;const pj=Math.max(-1,Math.min(M,pc));POL.position.set(xg(pj),YD-.1+(1-seg(T,.2,1))*2.5+seg(T,tTr1,tTr1+.5)*2.5,.2);
  /* ribosoom */
  let cpos=0;if(T>=tc(0)+.4){const r=(T-tc(0)-.4)/.6,n=Math.floor(r);cpos=Math.min(4,n+sm(c01((r-n)/.33)))}
  const rx=xm(3*cpos+1),asm=seg(T,tTl0,tTl0+.35),dis=seg(T,tc4+.2,tc4+.65);
  RS.visible=RL.visible=T>tTl0-.05&&dis<.98;RS.position.set(rx+.8*dis,Yc+.55+2.2*(1-asm)+.9*dis,0);RL.position.set(rx+.8*dis,Yc-.95-2.2*(1-asm)-1.1*dis,-.05);RS.scale.set(1,.48,.82).multiplyScalar(1-.8*dis);RL.scale.set(1.2,.85,1).multiplyScalar(1-.8*dis);
  /* tRNA en aminozuurketen */
  let si=2*NB+M,cy=4*NB-2+2*M;const chain=[];
  for(let c=0;c<4;c++){const t0=tc(c),dX=xm(3*c+1),dock=V(dX,Yc-1.02,0);const arr=seg(T,t0-.15,t0+.2),lv=seg(T,t0+.55,t0+.95);
   const top=V(dX+1.6,Yc-4.6,1.3).lerp(dock,arr).add(V(-1.5*lv,-3.2*lv,1.2*lv));const vis=T>t0-.15&&lv<.99;const anti=[cpR[mat[3*c]],cpR[mat[3*c+1]],cpR[mat[3*c+2]]];
   for(let q=0;q<3;q++){const pq=top.clone().add(V((q-1)*s,0,0));if(vis)b.c(cy+q,pq,pq.clone().add(V(0,.42,0)),.08,colB[anti[q]]);else b.hc(cy+q)}
   if(vis)b.c(cy+3,top,top.clone().add(V(0,-1.3,0)),.13,'#a3e635');else b.hc(cy+3);cy+=4;
   const onT=top.clone().add(V(0,-1.58,0));if(T<t0+.25){if(vis)b.s(si+c,onT,.28,AA[c][2]);else b.hs(si+c)}else chain.push({c,from:onT,tr:seg(T,t0+.25,t0+.4)})}
  const exit=V(rx,Yc-2.15,.35),nC=chain.length,fold=seg(T,tc4+.3,tF),rel=seg(T,tc4+.1,tc4+.45);const FC=V(xm(8),Yc-2.5,.9);const tet=[V(0,0,0),V(.52,-.1,.25),V(.2,-.5,-.35),V(-.1,-.55,.4)];
  chain.forEach((h,k)=>{let p=V(exit.x+.15*Math.sin(k*1.7),exit.y-(nC-1-k)*.52-rel*.6,exit.z+(nC-1-k)*.12);p=h.from.clone().lerp(p,h.tr);p.lerp(FC.clone().add(tet[k]),fold);b.s(si+h.c,p,.28,AA[h.c][2]);h.p=p});
  for(let k=0;k<3;k++){if(chain[k]&&chain[k+1]&&chain[k+1].tr>.95)b.c(cy+k,chain[k].p,chain[k+1].p,.075,'#e2e8f0');else b.hc(cy+k)}
  for(let q=cy+3;q<b.C.count;q++)b.hc(q);for(let q=si+4;q<b.S.count;q++)b.hs(q);b.up();
  info={T,pc,R,rx,chain,FC}};
 const st=[{a:0,b:1,x:['Dit is een gen in het DNA, in de celkern. Een enzym gaat het recept kopiëren.',V5?'RNA-polymerase bindt aan de promotor van het gen, geholpen door transcriptiefactoren. Het DNA gaat daar open.':'RNA-polymerase bindt aan het begin van het gen. Het DNA gaat daar open.']},
  {a:1,b:tSet,x:['Het enzym maakt een kopie van het gen: het mRNA (oranje).','Transcriptie: RNA-polymerase leest de matrijsstreng en koppelt RNA-nucleotiden (A–U, T–A, C–G, G–C). Zo ontstaat '+(V5?'pre-mRNA':'mRNA')+'.']}]
  .concat(V5?[{a:tSet,b:tSp1,x:['Stukjes die niet nodig zijn (grijs) worden eruit geknipt.','Splicing: het intron (grijs) wordt uit het pre-mRNA geknipt. De exons vormen samen het mRNA.']}]:[])
  .concat([{a:tSp1,b:tEx1,x:['Het mRNA gaat door een gaatje in het kernmembraan naar het cytoplasma.','Het mRNA verlaat de kern door een kernporie. Het DNA blijft in de kern.']},
  {a:tTl0,b:tc(1),x:['Een ribosoom pakt het mRNA vast. Het begint bij het startcodon AUG.','Het ribosoom bindt aan het mRNA. Bij het startcodon AUG brengt een tRNA met anticodon UAC het aminozuur methionine.']},
  {a:tc(1),b:tc4,x:['Steeds komt er een tRNA met een bouwsteen. De keten wordt langer.','Translatie: per codon brengt een tRNA met het passende anticodon een aminozuur. Het ribosoom koppelt het aan de keten en schuift één codon op.']},
  {a:tc4,b:tF,x:['Bij het stopcodon is het eiwit klaar. Het eiwit vouwt in zijn vorm.','Bij het stopcodon UAA komt geen tRNA: de keten laat los en het ribosoom valt uiteen. De aminozuurketen vouwt tot een eiwit.']}]);
 w.procs={eiwitsynthese:{run,steps:()=>st,dyn:T=>{const I=info,o=[];if(!I.R)return o;
  o.push(lab(V(-3.9,2.2,0),'celkern'),lab(V(-2.4,-.5,0),'cytoplasma'));if(T<tTr1+.3)o.push(lab(V(xg(M+FL-1),YD+1,0),'DNA (gen)'));if(POL.visible&&T<tTr1)o.push(lab(POL.position.clone().add(V(0,1,0)),'RNA-polymerase'));
  const r=I.R.filter(Boolean);if(r.length>3&&T<tTl0+.6)o.push(lab(r[Math.min(r.length-1,3)].clone().add(V(0,-.5,0)),V5&&T<tSp1?'pre-mRNA':'mRNA'));
  if(V5&&T>tSet&&T<tSp1&&I.R[8])o.push(lab(I.R[8].clone().add(V(0,.6,0)),'intron'));
  if(T>tSp1-.3&&T<tTl0+.4)o.push(lab(V(xP-1.3,Ye+.2,0),'kernporie'));
  if(T>tTl0&&T<tc4+.5)o.push(lab(V(I.rx,Yc+1.4,-.6),'ribosoom'));
  for(let c=0;c<4;c++){const t0=tc(c);if(T>t0&&T<t0+.5){o.push(lab(V(xm(3*c+1)-1.5,Yc-1.7,.3),'tRNA (anticodon '+[cpR[mat[3*c]],cpR[mat[3*c+1]],cpR[mat[3*c+2]]].join('')+')'),lab(V(xm(3*c+1),Yc+.4,.3),'codon '+mat.substr(3*c,3)+(c===0?' (start)':'')),lab(V(xm(3*c+1)+1.1,Yc-2.7,.3),'aminozuur: '+AA[c][1]))}}
  if(T>tc4-.05&&T<tc4+.5)o.push(lab(V(xm(13),Yc+.4,.3),'stopcodon UAA'));
  if(T>=tc4+.5)o.push(lab(I.FC.clone().add(V(.9,.4,0)),'eiwit (echt: honderden aminozuren)'));return o}}};
 run(0);w.anchors={};w.focus={eiwitsynthese:[V(.2,-.35,0),23.5*MOB]};
 w.legend='<div><span style="background:#1fa8a0"></span>DNA</div><div><span style="background:#fb923c"></span>mRNA (U = uracil)</div>'+(V5?'<div><span style="background:#94a3b8"></span>intron</div>':'')+'<div><span style="background:#7d6ff0"></span>kernmembraan</div><div><span style="background:#38bdf8"></span>RNA-polymerase</div><div><span style="background:#e5a92c"></span>ribosoom</div><div><span style="background:#a3e635"></span>tRNA</div><div><span style="background:#f472b6"></span>aminozuren</div>';
 return w}

/* ---------- processpeler ---------- */
/* ---------- wereld: plantencel (bovenste voorkwart weggesneden, doorzichtige celwand), met turgor en plasmolyse ---------- */
