/* BioSphere – 3D: basis en hulpfuncties (newWorld, pickable, std) */
let R,scene,camera,ray,W={},cur=null,dirty=true,hover=null;
const cam={th:.5,ph:1.15,d:13,tg:null};let tween=null;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const low=(navigator.hardwareConcurrency||4)<=4||innerWidth<760;
let seed=11;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
/*std: zie hieronder*/
function regMat(w,topic,m){(w.mats[topic]=w.mats[topic]||[]).push(m);return m}
function pickable(w,mesh,topic){mesh.userData.topic=topic;w.picks.push(mesh);return mesh}
function newWorld(o){return Object.assign({group:new THREE.Group(),picks:[],mats:{},anchors:{},focus:{},tick:null},o)}

let NT=null;function noiseTex(){if(NT)return NT;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,256,256);
 for(let i=0;i<1800;i++){const r=2+Math.random()*9,px=Math.random()*256,py=Math.random()*256,g=x.createRadialGradient(px,py,0,px,py,r);const v=Math.random()<.5?255:0;g.addColorStop(0,`rgba(${v},${v},${v},.12)`);g.addColorStop(1,`rgba(${v},${v},${v},0)`);x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)}
 NT=new THREE.CanvasTexture(c);NT.wrapS=NT.wrapT=THREE.RepeatWrapping;NT.repeat.set(3,3);return NT}
const lin=c=>c&&c.isColor?c.clone().convertSRGBToLinear():new THREE.Color(c).convertSRGBToLinear();
const std=(c,o)=>{o=Object.assign({},o||{});const bump=o.bump!==undefined?o.bump:.02;delete o.bump;if(o.emissive)o.emissive=lin(o.emissive);
 const base={color:lin(c),roughness:.48,metalness:0};if(bump){base.bumpMap=noiseTex();base.bumpScale=bump}
 return low?new THREE.MeshStandardMaterial(Object.assign(base,o)):new THREE.MeshPhysicalMaterial(Object.assign(base,{clearcoat:.35,clearcoatRoughness:.45},o))};
function ribbon(R,a0,arc,h,folds,amp,nu,nv,sph){const P=[],U=[],I=[];const f=(u,v,dr)=>{const a=a0+u*arc,taper=1-.35*Math.pow(2*u-1,4),y=(v-.5)*h*taper,b=sph?Math.sqrt(Math.max(.04,R*R-y*y)):R,r=b+amp*Math.sin(u*folds*Math.PI*2)+(sph?.025:.06)*Math.sin(v*7+u*11)+(dr||0);return V(r*Math.cos(a),y,r*Math.sin(a))};
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=f(i/nu,j/nv);P.push(p.x,p.y,p.z);U.push(i/nu*4,j/nv)}
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();g.userData.f=f;return g}
const deform=v=>{const n=1+.035*Math.sin(v.x*1.3+1)*Math.sin(v.y*1.1)+.025*Math.sin(v.z*1.7+v.x*.6)+.012*Math.sin(v.x*4.1)*Math.sin(v.z*3.7);v.multiplyScalar(n);v.y*=.86;return v};
