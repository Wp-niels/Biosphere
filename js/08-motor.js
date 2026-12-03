/* BioSphere – 3D-motor: werelden laden, camera, inzoomen, labels, klikken en opstarten */
const BUILD=id=>id.startsWith('atoom-')?buildAtom(id.slice(6)):TAXW[id]?buildTax(id):STELW[id]?buildStelsel(id):({cel:buildCel,dna:buildDNA,water:buildWater,chromo:buildChromo,nucleo:buildNucleo,bp:buildBP,membraan:buildMembraan,replicatie:buildReplicatie,eiwit:buildEiwit,plant:buildPlant,chloro:buildChloro,foto:buildFoto,blad:buildBlad,orgblad:buildOrgBlad,spier:buildSpier,spiercel:buildSpiercel,bot:buildBot,arm:buildArm,bloem:buildBloem,meeldraad:buildMeeldraad,stamper:buildStamper,zaadbeginsel:buildZaadbeginsel,bestuiving:buildBestuiving,bevruchting:buildBevruchting,peul:buildPeul,zaad:buildZaad,kieming:buildKieming,aarde:buildAarde,amazone:buildAmazone,koraalrif:buildKoraalrif,bacterie:buildBacterie})[id]();

function init3D(){try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({canvas:$('#cv'),antialias:!low,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,low?1.25:1.75));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.localClippingEnabled=true}catch(e){$('#noGL').style.display='grid';return false}
 scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(45,1,.05,200);ray=new THREE.Raycaster();cam.tg=V(0,0,0);
 scene.add(new THREE.HemisphereLight('#d8ecff','#18202c',1.0));const dl=new THREE.DirectionalLight('#fff4e6',1.5);dl.position.set(5,8,7);scene.add(dl);const dl2=new THREE.DirectionalLight('#5fd0ff',.7);dl2.position.set(-7,-2,-5);scene.add(dl2);const dl3=new THREE.DirectionalLight('#b59cff',.45);dl3.position.set(-3,6,-8);scene.add(dl3);scene.add(bokeh());
 new ResizeObserver(resize).observe($('#stage'));resize();requestAnimationFrame(frame);bind3D();return true}
function resize(){if(!R)return;const s=$('#stage');const w=s.clientWidth,h=s.clientHeight;R.setSize(w,h,false);const pn=$('#panel'),cl=pn.classList.contains('closed');let ox=0,oy=0;if(innerWidth>760){if(!cl)ox=Math.round((pn.offsetWidth+16)/2);if(cl&&document.body.classList.contains('proc'))ox=Math.round(($('#proc').offsetWidth+16)/2)}else{oy=Math.round((cl?60:pn.offsetHeight)/2)-20}camera.fov=w<h?58:45;camera.aspect=w/Math.max(h,1);camera.setViewOffset(w+2*ox,h+2*Math.max(oy,0),2*ox,2*Math.max(oy,0),w,h);camera.updateProjectionMatrix();dirty=true}
function camUpdate(){const t=cam.tg;camera.position.set(t.x+cam.d*Math.sin(cam.ph)*Math.sin(cam.th),t.y+cam.d*Math.cos(cam.ph),t.z+cam.d*Math.sin(cam.ph)*Math.cos(cam.th));camera.lookAt(t)}
function frame(now){requestAnimationFrame(frame);if(tween){const k=Math.min(1,(now-tween.s)/tween.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;cam.tg.lerpVectors(tween.t0,tween.t1,e);cam.d=tween.d0+(tween.d1-tween.d0)*e;if(tween.a1!=null){cam.th=tween.a0+(tween.a1-tween.a0)*e;cam.ph=tween.p0+(tween.p1-tween.p0)*e}dirty=true;if(k>=1){tween=null;syncSlider()}}
 if(cur&&cur.tick&&cur.tick(now))dirty=true;if(procTick(now))dirty=true;if(dirty&&R){camUpdate();R.render(scene,camera);drawLabels();dirty=false}}
function fly(p,d,dur,dir){if(!cam.tg)return;if(S.focus)d=Math.min(d*(innerWidth<=760?2.3:1.7),cur?cur.maxD:d*2);tween={t0:cam.tg.clone(),t1:p.clone(),d0:cam.d,d1:d,s:performance.now(),dur:reduce?1:(dur||650)};if(dir){const n=dir.clone().normalize();let th1=Math.atan2(n.x,n.z);while(th1-cam.th>Math.PI)th1-=2*Math.PI;while(th1-cam.th<-Math.PI)th1+=2*Math.PI;Object.assign(tween,{a0:cam.th,a1:th1,p0:cam.ph,p1:Math.max(.2,Math.min(Math.PI-.2,Math.acos(Math.max(-1,Math.min(1,n.y)))))})}}
function syncSlider(){if(!cur)return;$('#zr').value=Math.round(100*(Math.log(cur.maxD)-Math.log(cam.d))/(Math.log(cur.maxD)-Math.log(cur.minD)))}
function applyHi(){if(!cur)return;for(const k in cur.mats){const l=k===S.topic?1:k===hover?.5:0;cur.mats[k].forEach(m=>{if(m.uniforms)m.uniforms.uHi.value=l;else if(m.emissive){m.emissive.copy(m.color).multiplyScalar(l*.4)}})}dirty=true}
let trans=false;
function enterWorld(id,topic,dir,after,from){if(!R){if(after)after();return}if(trans){setTimeout(()=>enterWorld(id,topic,dir,after,from),350);return}if(from&&topic&&from!==topic&&!chain(from).includes(topic))S.via[topic]=from;const doit=()=>{if(cur)scene.remove(cur.group);if(W[id]&&W[id].vf!==undefined&&W[id].vf!==isVwo()){scene.remove(W[id].group);delete W[id]}if(!W[id])W[id]=BUILD(id);cur=W[id];S.world=id;applyVis(cur);scene.add(cur.group);$('#legend').innerHTML=cur.legend||'';
  const tpc=topic&&cur.has.includes(topic)?topic:cur.has[0];const f=cur.focus[tpc]||[V(0,0,0),cur.defD];cam.tg.copy(f[0]);const hm=cur.home||[.5,1.15];cam.th=hm[0];cam.ph=hm[1];cam.d=dir==='in'?cur.maxD*.95:dir==='out'?cur.minD*1.2:f[1];fly(f[0],f[1],900,cur.view&&cur.view[tpc]);
  if(topic){setTopic(topic)}else{applyHi();renderHint();procReset()}if(after)after()};
 if(dir&&!reduce){trans=true;$('#fade').classList.add('on');setTimeout(()=>{doit();$('#fade').classList.remove('on');setTimeout(()=>trans=false,300)},280)}else doit()}
const worldOf=id=>TOP[id].world==='cel'&&chain(id).includes('plantencel')?'plant':TOP[id].world;
function go(id){if(!TOP[id])return;if(S.kijk){if(TOP[id].world===S.world&&typeof lerenInfo==='function')lerenInfo(id);return}if(id==='cel'||id==='bot')delete S.via[id];if(S.via[id]&&TOP[S.via[id]]&&TOP[S.via[id]].world==='bacterie'&&!chain(S.topic).includes(S.via[id]))delete S.via[id];if(!ok(id)){toast('Dit onderwerp hoort niet bij jouw leerstof.');return}const t=TOP[id];
 if(R&&cur&&cur.has.includes(id)&&t.world==='cel'&&id!==cur.has[0])S.via[id]=cur.has[0];
 if(R&&(!cur||!cur.has.includes(id))){const wd=worldOf(id);const dir=cur?(depth(wd)>depth(S.world)?'in':depth(wd)<depth(S.world)?'out':null):null;enterWorld(wd,id,dir);return}
 setTopic(id);if(R&&cur.focus[id])fly(cur.focus[id][0],cur.focus[id][1],null,cur.view&&cur.view[id])}
const depth=w=>w.startsWith('atoom-')?6:TAXD[w]!==undefined?TAXD[w]:({aarde:-8,amazone:-7,koraalrif:-7,peul:-1.5,zaad:-1,kieming:-2,bestuiving:-2,bevruchting:-1.5,bloem:-2,meeldraad:-1.5,stamper:-1.5,zaadbeginsel:-1,arm:-3,bot:-2,spier:-2,spiercel:0,bacterie:0,orgblad:-2,blad:-1,cel:0,plant:0,chromo:1,chloro:1,foto:2,membraan:1,water:2,nucleo:2,eiwit:2,dna:3,replicatie:3,bp:4})[w];
function upTarget(){const c=chain(S.topic);const pp=c[c.length-2];if(pp&&ok(pp)&&cur.has.includes(pp))return pp;for(let i=c.length-2;i>=0;i--){if(ok(c[i])&&!cur.has.includes(c[i]))return c[i]}return null}
function isoOn(){return S.focus&&!S.markers&&!S.pointTask}
function applyVis(w){if(!w)return;const iso=isoOn()&&w===cur&&S.topic!==w.has[0]&&!(w.noIso||[]).includes(S.topic);const kf=(w.keepFor||{})[S.topic]||[];w.group.traverse(o=>{if(o.isGroup||o===w.group)return;const t=o.userData.topic;let v=o.userData.decor?FULL():t?!!res(t):true;
 if(iso){if(S.topic==='cytoplasma'&&w.has[0]==='cel')v=v&&(!t||t==='celmembraan'||!!o.userData.decor);else v=v&&(!!o.userData.fx||!!t&&(res(t)===S.topic||(w.keep||[]).includes(t)||kf.includes(t)))}o.visible=v});dirty=true}
function setFocus(on){if(S.focus===on)return;S.focus=on;document.body.classList.toggle('focus',on);if(innerWidth<=760&&on){$('#panel').classList.remove('closed','full');document.body.classList.remove('sheetmin')}applyVis(cur);drawLabels();setTimeout(()=>{resize();if(cur&&cur.focus[S.topic])fly(cur.focus[S.topic][0],cur.focus[S.topic][1],500,cur.view&&cur.view[S.topic])},330)}
$('#panel').addEventListener('pointerdown',e=>{if(e.target.closest('#unfocus,.x,#sheetBtn'))return;setFocus(true)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&S.focus&&$('#modal').hidden)setFocus(false)});
function curChanged(){Object.values(W).forEach(applyVis);if(cur&&cur.vf!==undefined&&cur.vf!==isVwo()&&ok(S.topic)){enterWorld(S.world,S.topic,null);return}if(!ok(S.topic)){if(R)enterWorld('cel','cel',null);else setTopic('cel')}else{renderNav();renderPanel();renderPath();renderHint();procReset()}drawLabels()}
function goUp(){const a=upTarget();if(a){if(cur.has.includes(a))go(a);else enterWorld(worldOf(a),a,'out');return true}return false}
function goIn(l){if(l.note)toast(l.note);if(l.via)S.via[l.t]=l.via;enterWorld(l.w,l.t,'in',null,S.topic)}
function setTopic(id){if(S.pointTask){S.pointTask=null}const changed=S.topic!==id;S.topic=id;tp(id).seen=true;if(changed)S.tab=S.tab==='oefenen'||S.tab==='toets'?'intro':S.tab;
 try{history.replaceState(null,'','#'+id)}catch(e){}
 renderNav();renderPanel();renderPath();renderHint();if(S.focus)applyVis(cur);applyHi();procReset();
 if(innerWidth<=760&&$('#panel').classList.contains('closed')){$('#panel').classList.remove('closed');document.body.classList.remove('sheetmin');setTimeout(resize,230)}}
function renderHint(){_renderHint();placeLegend()}
function _renderHint(){const h=$('#hint');if(!cur){h.innerHTML='';return}const l=lk((LINKS[S.world]||{})[S.topic]);const up=upTarget();
 if(l&&l.at){h.innerHTML=`<span>Zoom verder in: ${TOP[l.t].name}</span><button id="hgo">${ZMI}Inzoomen</button>`;$('#hgo').onclick=()=>zoomInto(S.topic);return}
 const zt=zoomTargets();
 if(zt.length){h.innerHTML=`<span>${innerWidth<=760?'Tik twee keer':'Dubbelklik'} om in te zoomen op</span>`+zt.slice(0,4).map(t=>`<button class="zt" data-t="${t}">${ZMI}${TOP[t].name}</button>`).join('');h.querySelectorAll('.zt').forEach(b=>b.onclick=()=>zoomInto(b.dataset.t));return}
 if(up){h.innerHTML=`<span>Zoom uit: terug naar ${TOP[up].name}</span><button id="hgo">Terug</button>`;$('#hgo').onclick=goUp}
 else h.innerHTML=''}
function placeLegend(){const lg=$('#legend'),h=$('#hint');if(!lg)return;if(innerWidth>760&&!document.body.classList.contains('proc')&&h.innerHTML){const r=h.getBoundingClientRect(),l=lg.getBoundingClientRect();lg.style.top=(r.width&&r.left<l.right+8?h.offsetTop+h.offsetHeight+10:16)+'px'}else lg.style.top=''}
let lastUpToast=0;
function zoomTo(want,user){if(!cur||trans)return;tween=null;
 if(user){const l=lk((LINKS[S.world]||{})[S.topic]);if(l&&l.at&&want<l.at){goIn(l);return}
  if(want>cur.maxD*1.001&&cam.d>=cur.maxD*.98){if(goUp())return;if(Date.now()-lastUpToast>4000){lastUpToast=Date.now();toast(S.world==='cel'?'Uitzoomen naar weefsels kan via de spiercel: kies Cellen › Spiercel en zoom daar in of uit.':S.world==='orgblad'?'Verder uitzoomen (naar de hele plant) komt later.':S.world==='spier'?'Verder uitzoomen: bekijk Buigspier en strekspier (Organen) voor de spier aan het skelet.':S.world==='bot'||S.world==='arm'?'Verder uitzoomen (naar het hele skelet) komt later.':S.world==='bacterie'?'Verder uitzoomen (naar een kolonie bacteriën) komt later.':'Verder uitzoomen komt later.')}}}
 cam.d=Math.max(cur.minD,Math.min(cur.maxD,want));syncSlider();dirty=true}
$('#zIn').onclick=()=>zoomTo(cam.d/1.25,true);$('#zOut').onclick=()=>zoomTo(cam.d*1.25,true);
$('#zr').oninput=e=>{if(!cur)return;const k=e.target.value/100;zoomTo(Math.exp(Math.log(cur.maxD)-k*(Math.log(cur.maxD)-Math.log(cur.minD))),false)};
$('#upBtn').onclick=()=>{if(!cur)return;if(!goUp()){if(['bot','arm','spier','orgblad','bloem','bestuiving','bevruchting','peul','kieming','bacterie'].includes(S.world))toast('Verder uitzoomen komt later.');else go(cur.has[0]==='plantencel'?'plantencel':'cel')}};
$('#legend').addEventListener('click',e=>{const b=e.target.closest('[data-pair]');if(!b||!R)return;S.pair=b.dataset.pair;delete W.bp;if(S.world==='bp')enterWorld('bp',S.topic,null)});
$('#labBtn').onclick=e=>{S.labels=!S.labels;e.currentTarget.setAttribute('aria-pressed',S.labels);drawLabels()};
/* labels van de huidige wereld: [onderwerp, tekst, klasse, punt] (alleen verplichte leerstof) */
function labelList(){return cur.has.filter(t=>ok(t)&&cur.anchors[t]&&(!isoOn()||t===S.topic)).map(t=>[t,TOP[t].name,t===S.topic?'sel':'',null,1]).concat((cur.extra||[]).filter(e=>res(e.t)&&(!isoOn()||res(e.t)===S.topic)&&(!e.only||res(e.t)===S.topic)&&(!e.min||tierOf(e.t)>=e.min)&&(!e.max||tierOf(e.t)<=e.max)&&(!e.when||e.when())).map(e=>{const x=String(typeof e.x==='function'?e.x():e.x);/* alleen hoofdlabels (met › of naar een ander onderwerp) krijgen het inzoomteken, geen detaillabels */return[res(e.t),x.replace(/\s*›\s*$/,''),'lx',e.p,e.lnk||/›\s*$/.test(x)||!cur.has.includes(e.t)?1:0]}))}
/* inzoomstap: kan de leerling vanuit de huidige wereld op onderwerp t verder inzoomen? (naar een diepere wereld, of een inzoomstap binnen de wereld: w.zoom) */
const ZMI='<svg class="zmi" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/></svg>';
function isZoom(t){if(!cur||!t||!TOP[t]||!ok(t)||TOP[t].lv==='processen')return false;if(lk((LINKS[S.world]||{})[t]))return true;if(t===S.topic)return false;if((cur.zoom||[]).includes(t))return true;if(!cur.has.includes(t)){const a=depth(worldOf(t)),b=depth(S.world);return a!==undefined&&b!==undefined&&a>b}return false}
function zoomTargets(){if(!cur)return[];const seen=new Set();labelList().forEach(([t,,,,m])=>{if(m&&t!==S.topic&&isZoom(t))seen.add(t)});return[...seen]}
/* inzoomen (dubbelklik, hintknop): naar de volgende wereld met een vloeiende camerabeweging, of naar het onderdeel zelf */
let lastTap=null;
function selPart(t){if(S.kijk){if(typeof lerenInfo==='function')lerenInfo(t);return}const root=cur.has[0];if(t!==root&&!chain(root).includes(t))S.via[t]=root;setTopic(t)}
function zoomInto(t,h){if(S.kijk)return;if(!cur||trans||!TOP[t]||!ok(t))return;const l=lk((LINKS[S.world]||{})[t]);
 if(l){if(cur.has.includes(t)&&S.topic!==t)selPart(t);const f=cur.focus[t];if(f&&!reduce){fly(f[0],Math.max(cur.minD,(l.at||f[1])*.8),420,cur.view&&cur.view[t]);setTimeout(()=>goIn(l),400)}else goIn(l);return}
 if(h&&cur.has.includes(t)){selPart(t);const f=cur.focus[t];const d=t==='celmembraan'||t==='cytoplasma'?(f?f[1]:cam.d):(f?f[1]:Math.min(cam.d,4));fly(t==='celmembraan'?V(0,0,0):h.p,d,null,h.n||(cur.view&&t==='celkern'?cur.view.celkern:null));return}
 if(cur.has.includes(t)){selPart(t);const f=cur.focus[t];if(f)fly(f[0],f[1],null,cur.view&&cur.view[t]);return}
 go(t)}
function drawLabels(){const box=$('#labels');if(!cur||!camera){box.innerHTML='';return}const s=$('#stage'),W2=s.clientWidth,H2=s.clientHeight;let h='';
 const markers=S.markers&&S.world===(S.mworld||'cel')?S.markers:null;
 const list=markers?markers.map((t,i)=>[t,String(i+1),'num']):(S.labels&&!S.pointTask?labelList().map(([t,x,cl,p,m])=>m&&isZoom(t)?[t,x+ZMI,cl+' zm',p]:[t,x,cl,p]):[]);
 const pr=procOf();if(pr&&pr.dyn&&S.labels&&!S.pointTask&&!markers){const keep=list.filter(x=>/\bzm\b/.test(x[2]));list.length=0;pr.dyn(S.pt).forEach(d=>list.push([S.topic,d.x,'lx',d.p]));keep.forEach(x=>list.push(x))}
 const L=[];list.forEach(([t,txt,cl,pp])=>{const a=pp||cur.anchors[t];if(!a)return;const p=a.clone().project(camera);if(p.z>1)return;const x=(p.x+1)/2*W2,y=(1-p.y)/2*H2;if(x<0||x>W2||y<0||y>H2)return;
  const n=String(txt).replace(/<[^>]*>/g,'').length,wd=n*7.3+28+(/zmi/.test(txt)?18:0);L.push({t,txt,cl,x,y,wd,pr:/num/.test(cl)?0:1})});
 /* eenvoudige ontwarring (vaste volgorde, zodat een klik de labels niet verschuift): van boven naar beneden; bij overlap gaat het label een stap omhoog */
 const B=[];L.sort((a,b)=>a.pr-b.pr||a.y-b.y).forEach(o=>{let e=0;for(let k=0;k<5;k++){const bt=o.y-18-e,tp=bt-30,l=o.x-o.wd/2,r=o.x+o.wd/2;if(!B.some(q=>l<q.r&&r>q.l&&tp<q.b&&bt>q.t)||k===4){B.push({l,r,t:tp,b:bt});o.e=e;break}e+=32}});
 L.forEach(o=>{h+=`<div class="lab ${o.cl}" style="left:${o.x}px;top:${o.y}px" data-t="${markers?'':o.t}"><span>${o.txt}</span><i${o.e?` style="height:${18+o.e}px"`:''}></i><b></b></div>`});box.innerHTML=h}
$('#labels').addEventListener('click',e=>{const l=e.target.closest('.lab');if(!l||!l.dataset.t||!cur)return;const t=l.dataset.t,now=performance.now(),dbl=lastTap&&lastTap.topic===t&&now-lastTap.t<450;lastTap=dbl?null:{t:now,topic:t,x:e.clientX,y:e.clientY};
 if(dbl||(!cur.has.includes(t)&&l.classList.contains('zm'))){zoomInto(t);return}if(cur.has.includes(t))selPart(t);else go(t)});
function hit(ev){const r=$('#cv').getBoundingClientRect();const m=new THREE.Vector2((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);ray.setFromCamera(m,camera);const hs=ray.intersectObjects(cur.picks.filter(o=>{for(let x=o;x;x=x.parent)if(!x.visible)return false;return true}),false);if(!hs.length)return null;
 if(S.world==='cel'){for(const x of hs){if(x.object.userData.prot)return{topic:'celmembraan',p:x.point};if(x.object.userData.topic!=='celmembraan')return mkHit(x)}const m0=hs[0];const n=m0.face.normal.clone();const dt=Math.abs(n.dot(ray.ray.direction));
  if(dt<.42)return{topic:'celmembraan',p:m0.point};const p=m0.point.clone().addScaledVector(ray.ray.direction,1.6);return{topic:'cytoplasma',p}}
 if(S.world==='plant'){const vis=hs.filter(x=>!(x.object.userData.clip&&x.point.y>1e-3&&x.point.z>1e-3));if(!vis.length)return null;
  const ORG=['celkern','bladgroenkorrel','plastiden','mitochondrion','ribosoom','er','golgi'],dir=ray.ray.direction;let first=null,vac=null;
  const front=x=>x.face&&x.face.normal.clone().transformDirection(x.object.matrixWorld).dot(dir)<0;
  const pick=x=>{const t=x.object.userData.surf==='wall'?'celwand':x.object.userData.surf==='mem'?'celmembraan':x.object.userData.topic;return{topic:t,p:V(0,0,0)}};
  for(const x of vis){const u=x.object.userData,t=u.topic;
   if(u.surf==='wall'||(u.surf==='mem'&&front(x))){if(!first){first=x;if(x===vis[0]&&Math.abs(x.face.normal.clone().transformDirection(x.object.matrixWorld).dot(dir))<.35)return pick(x)}continue}
   if(u.surf==='mem'){if(vac)return mkHit(vac);return{topic:'cytoplasma',p:x.point.clone()}}
   if(u.surf==='vac'){if(!vac)vac=x;continue}
   if(ORG.includes(t)&&res(t))return mkHit(x);
   if(vac)return mkHit(vac);if(first)return pick(first);return mkHit(x)}
  if(vac)return mkHit(vac);if(first)return pick(first);return null}
 if(S.world==='bacterie'){const dir=ray.ray.direction;let cy=null,kp=null;for(const x of hs){const u=x.object.userData;if(u.cyto){if(!cy)cy=x;continue}
  if(u.topic==='kapsel'&&!u.cap){const gz=x.face?Math.abs(x.face.normal.clone().transformDirection(x.object.matrixWorld).dot(dir)):1;if(x===hs[0]&&gz<.4)return mkHit(x);if(!kp)kp=x;continue}return mkHit(x)}
  if(cy)return mkHit(cy);if(kp)return mkHit(kp);return null}
 return mkHit(hs[0])}
function mkHit(h){const o=h.object;let p=new THREE.Vector3();if(o.isInstancedMesh&&h.instanceId!=null){const mx=new THREE.Matrix4();o.getMatrixAt(h.instanceId,mx);p.setFromMatrixPosition(mx)}else o.getWorldPosition(p);let n=null;if(o.userData.topic==='mitochondrion'&&S.world==='cel'&&o.parent&&o.parent.type==='Group'){o.parent.getWorldPosition(p);n=V(0,0,-1).applyQuaternion(o.parent.quaternion)}return{topic:res(o.userData.topic),p,n}}
function bind3D(){const c=$('#cv'),pts=new Map();let down=null,pinch=null;
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===1)down={x:e.clientX,y:e.clientY,t:Date.now(),moved:false};else{down=null;const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),cd:cam.d}}});
 let lastHov=0;c.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)){if(e.pointerType==='mouse'&&cur){if(performance.now()-lastHov<45)return;lastHov=performance.now();const h=hit(e);const t=h?h.topic:null;if(t!==hover){hover=t;applyHi()}const tip=$('#tip');if(t){tip.style.display='block';tip.textContent=TOP[t].name+(isZoom(t)?' · dubbelklik om in te zoomen':'');const r=$('#stage').getBoundingClientRect();tip.style.left=e.clientX-r.left+14+'px';tip.style.top=e.clientY-r.top+10+'px'}else tip.style.display='none';c.style.cursor=t?'pointer':'grab'}return}
  const p=pts.get(e.pointerId);const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(pinch&&pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);zoomTo(pinch.cd*pinch.d/Math.max(d,1),true);return}
  if(down){if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>6)down.moved=true;if(down.moved){tween=null;cam.th-=dx*.008;cam.ph=Math.max(.15,Math.min(Math.PI-.15,cam.ph-dy*.008));dirty=true}}});
 const end=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(down&&!down.moved&&Date.now()-down.t<500&&e.type==='pointerup')click(e);if(!pts.size)down=null};
 c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
 c.addEventListener('pointerleave',()=>{if(hover){hover=null;applyHi()}$('#tip').style.display='none'});
 c.addEventListener('wheel',e=>{e.preventDefault();zoomTo(cam.d*Math.exp(e.deltaY*.0012),true)},{passive:false});
 c.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowLeft')cam.th+=.12;else if(k==='ArrowRight')cam.th-=.12;else if(k==='ArrowUp')cam.ph=Math.max(.15,cam.ph-.12);else if(k==='ArrowDown')cam.ph=Math.min(Math.PI-.15,cam.ph+.12);else if(k==='+'||k==='=')zoomTo(cam.d/1.2,true);else if(k==='-')zoomTo(cam.d*1.2,true);else return;e.preventDefault();dirty=true})}
function click(e){if(!cur||trans)return;const h=hit(e);
 if(S.pointTask){if(!h)return;const pt=S.pointTask;S.pointTask=null;S.labels=true;$('#labBtn').setAttribute('aria-pressed','true');pt.done({ok:h.topic===pt.it.target,name:TOP[h.topic].name});applyVis(cur);if(innerWidth<=760){$('#panel').classList.remove('closed');document.body.classList.remove('sheetmin')}drawLabels();return}
 if(!h){lastTap=null;if(S.focus)setFocus(false);return}
 const now=performance.now(),dbl=lastTap&&lastTap.topic===h.topic&&now-lastTap.t<450&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<40;lastTap=dbl?null:{t:now,topic:h.topic,x:e.clientX,y:e.clientY};
 if(dbl){zoomInto(h.topic,h);return}selPart(h.topic)}

/* ---------- start ---------- */
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(TOP[id]&&id!==S.topic)go(id)});
(async()=>{const h=location.hash.slice(1);S.topic=TOP[h]?h:'cel';renderNav();renderPanel();renderPath();
 const ok=init3D();if(ok)enterWorld(TOP[S.topic].world,S.topic,null);
 await store.init();saveState();const p=await store.get('profile');const g=await store.get('progress');
 if(g&&g.t)S.prog={t:g.t||{},off:g.off||{}};if(p&&NIV[p.niv]&&p.jaar>=1&&p.jaar<=NIV[p.niv].y)S.prof={niv:p.niv,jaar:+p.jaar};
 profLbl();curChanged();if(!S.prof)profileModal(true)})();
