/* BioSphere – Wereld: koraalrif (laadt modellen/koraalrif.js, gemaakt met tools/blender/koraalrif.py en maak-web-koraalrif.sh) */
function rifLoad(){const sl=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>ko(src);document.head.appendChild(s)});
 const CDN='https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/';
 return (THREE.GLTFLoader&&THREE.DRACOLoader?Promise.resolve():sl(CDN+'loaders/GLTFLoader.js').then(()=>sl(CDN+'loaders/DRACOLoader.js')))
  .then(()=>window.KORAALRIF_GLB?0:sl('modellen/koraalrif.js'))
  .then(()=>new Promise((ok,ko)=>{const b=atob(window.KORAALRIF_GLB),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
   const L=new THREE.GLTFLoader(),D=new THREE.DRACOLoader();D.setDecoderPath(CDN+'libs/draco/gltf/');L.setDRACOLoader(D);L.parse(u.buffer,'',ok,ko)}))}
function buildKoraalrif(){const CM=MOB>1?MOB*1.5:1;const W='rif';
 const w=newWorld({minD:1.2,maxD:60*CM,defD:27*CM,home:[-.6,1.2],has:[W].concat(RIFIDS),noIso:[W]});const g=w.group;
 let st=0,ch=false;const B=(x,y,z)=>V(x,z,-y);/* Blender (z omhoog) naar three (y omhoog) */
 w.anchors={};w.focus={[W]:[B(0,-.2,-4.4),27*CM]};w.view={[W]:V(-.52,.4,.75)};
 const Z=(p,x,min)=>({p,x,t:W,min,when:()=>st>0});
 w.extra=[Z(B(.4,-3.6,-6.2),'zandbodem',0),Z(B(-5.6,1.5,-2.2),'rifwand',0),Z(B(5.4,1.8,-2.8),'rifwand',0),Z(B(.8,4.6,-6.8),'dieper water',2),
  Z(B(-1,0,.7),'licht van de zon',2),Z(B(5.5,-4.6,-.6),'warm, zout zeewater',2),
  {p:B(0,0,-3),x:()=>st<0?'Het 3D-model kon niet laden. Open BioSphere online.':'3D-model laden…',t:W,when:()=>st<1}];
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#e8648a','koraal (dieren)'],['#f08a3c','vissen en andere dieren'],['#4f9a3a','zeegras (plant)'],['#e6d6ad','zand'],['#3a8fd8','zeewater']])+'<div style="opacity:.7;font-size:.85em">Koraal, reuzenmossel en zeesterren: 3D-scans Smithsonian (CC0).</div>'});
 rifLoad().then(gl=>{const s=gl.scene,byId={};
  s.traverse(o=>{if(!o.isMesh)return;const m=o.material,nm=o.name||'';
   if(m.name==='water'){o.material=new THREE.MeshStandardMaterial({color:'#2f8fc4',transparent:true,opacity:.22,roughness:.1,depthWrite:false,side:THREE.DoubleSide});o.renderOrder=2;pickable(w,o,W);return}
   m.side=THREE.DoubleSide;if(m.map)m.map.encoding=THREE.sRGBEncoding;
   const id=nm.startsWith('org_')?nm.slice(4).split('__')[0]:nm.startsWith('Koraal')?'koraal':'';const t=TOP[id]?id:W;
   if(t!==W)(byId[t]=byId[t]||[]).push(o);pickable(w,o,t)});
  g.add(s);s.updateMatrixWorld(true);const bx=new THREE.Box3();
  RIFIDS.forEach(id=>{const os=byId[id];if(!os)return;const o=os.find(q=>/^org_/.test(q.name))||os[0];bx.setFromObject(o);const c=bx.getCenter(V());const ap=V(c.x,bx.max.y,c.z);
   w.extra.push({p:ap,x:TOP[id].name,t:id,when:()=>S.topic===id||camera.position.distanceTo(ap)<20*CM});w.focus[id]=[c,Math.max(2.2,bx.getSize(V()).length()*2.4)]});
  st=1;ch=true}).catch(e=>{console.warn('Koraalrif-model',e);st=-1;ch=true});
 w.tick=()=>{if(ch){ch=false;return true}return false};
 return w}
