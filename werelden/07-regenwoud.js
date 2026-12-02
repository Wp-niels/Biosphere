/* BioSphere – Wereld: tropisch regenwoud (laadt modellen/amazone.js) */
function amzLoad(){const sl=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>ko(src);document.head.appendChild(s)});
 const CDN='https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/';
 return (THREE.GLTFLoader?Promise.resolve():sl(CDN+'loaders/GLTFLoader.js').then(()=>sl(CDN+'loaders/DRACOLoader.js')))
  .then(()=>window.AMAZONE_GLB?0:sl('modellen/amazone.js'))
  .then(()=>new Promise((ok,ko)=>{const b=atob(window.AMAZONE_GLB),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
   const L=new THREE.GLTFLoader(),D=new THREE.DRACOLoader();D.setDecoderPath(CDN+'libs/draco/gltf/');L.setDRACOLoader(D);L.parse(u.buffer,'',ok,ko)}))}
function buildAmazone(){const CM=MOB>1?MOB*1.5:1;const W='regenwoud';
 const w=newWorld({minD:1.5,maxD:50*CM,defD:24*CM,home:[-.6,1.25],has:[W].concat(AMZIDS),noIso:[W]});const g=w.group;
 const tw=()=>tierOf(W);let st=0,ch=false;const B=(x,y,z)=>V(x,z,-y);/* Blender (z omhoog) naar three (y omhoog) */
 w.anchors={};w.focus={[W]:[B(-.9,.3,2.8),24*CM]};w.view={[W]:V(-.58,.3,.78)};
 const L0=(z,x,min,y)=>({p:B(-6.95,y,z),x,t:W,min,when:()=>st>0});/* boslagen als trap langs de linkerkant */
 w.extra=[L0(-.1,'bodem en strooisel',0,-4.4),L0(.5,'kruidlaag',0,-2.9),L0(1.6,'struiklaag',0,-1.4),L0(3.2,'boomlaag',0,.1),L0(4.9,'kronendak',0,1.6),L0(8.4,()=>tw()===1?'reuzenbomen':'uitstekende reuzenbomen',0,3.1),
  {p:B(-1,0,11),x:'licht van de zon',t:W,min:2,when:()=>st>0},{p:B(-5.6,-4.5,-.9),x:'arme bodem',t:W,min:2,when:()=>st>0},{p:B(3.9,-1.8,-.2),x:'rivier (zoet water)',t:W,min:2,when:()=>st>0},
  {p:B(-1,0,3),x:()=>st<0?'Het 3D-model kon niet laden. Open BioSphere online.':'3D-model laden…',t:W,when:()=>st<1}];
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#3f8a34','planten'],['#c9893a','dieren'],['#e6dcc2','schimmels'],['#7a4a26','bodem'],['#7fd3c8','rivier']])});
 amzLoad().then(gl=>{const s=gl.scene;
  s.traverse(o=>{if(!o.isMesh)return;const m=o.material,nm=o.name||'';
   if(m.name==='water'){o.material=new THREE.MeshStandardMaterial({color:'#3e9f96',transparent:true,opacity:.55,roughness:.08,depthWrite:false});o.renderOrder=2}
   else{m.side=THREE.DoubleSide;if(!m.userData.lit){m.userData.lit=1;m.color.multiplyScalar(1.45)}if(m.name==='kroon'){m.transparent=false;m.alphaTest=.45}}
   const id=nm.startsWith('org_')?nm.slice(4):'';pickable(w,o,TOP[id]?id:W)});
  g.add(s);s.updateMatrixWorld(true);const bx=new THREE.Box3();
  AMZIDS.forEach(id=>{const o=s.getObjectByName('org_'+id);if(!o)return;bx.setFromObject(o);const c=bx.getCenter(V());const ap=V(c.x,bx.max.y,c.z);w.extra.push({p:ap,x:TOP[id].name,t:id,when:()=>S.topic===id||camera.position.distanceTo(ap)<12});w.focus[id]=[c,Math.max(2.4,bx.getSize(V()).length()*2.2)]});
  st=1;ch=true}).catch(e=>{console.warn('Amazone-model',e);st=-1;ch=true});
 w.tick=()=>{if(ch){ch=false;return true}return false};
 return w}

