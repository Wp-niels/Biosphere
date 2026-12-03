/* BioSphere – Opslag, menu, zoeken, leerpaneel, opdrachten en profiel */
const store={db:null,id:null,mode:'lokaal',
 async init(){try{const c=window.claude;if(c&&c.use){const tm=new Promise(r=>setTimeout(()=>r(null),10000));const [db,u]=await Promise.race([Promise.all([c.use('db'),c.use('user')]),tm.then(()=>[null,null])]);if(db&&u){this.id=await u.id();if(this.id){this.db=db;this.mode='account';}}}}catch(e){this.db=null}},
 col(){return this.db.collection('data/users/'+this.id)},
 async get(k){if(this.db){try{const r=await this.col().doc(k).get();if(!r)return null;if(typeof r.data==='function')return r.exists===false?null:r.data();return r}catch(e){}}
  try{const v=localStorage.getItem('bs_'+k);return v?JSON.parse(v):null}catch(e){return null}},
 q:{},
 async set(k,v){try{localStorage.setItem('bs_'+k,JSON.stringify(v))}catch(e){}
  if(this.db){const prev=this.q[k]||Promise.resolve();this.q[k]=prev.then(()=>this.col().doc(k).set(JSON.parse(JSON.stringify(v)))).catch(()=>{this.mode='lokaal';saveState()});return this.q[k]}}
};
function saveState(){$('#saveState').textContent=store.mode==='account'?'Profiel en voortgang worden opgeslagen in je account.':'Opgeslagen op dit apparaat (inloggen bij Claude bewaart het in je account).'}
const saveProg=()=>store.set('progress',S.prog);
function tp(id){return S.prog.t[id]||(S.prog.t[id]={ex:{},toets:null,seen:false})}

/* ---------- toast & helpers ---------- */
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>t.style.display='none',3600)}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[₂]/g,'2').trim();

/* ---------- topic icons (svg) ---------- */
function icon(id){const b='<svg viewBox="0 0 50 50" aria-hidden="true">';const m={
 cel:'<circle cx="25" cy="25" r="20" fill="#1d4a5a" stroke="#3fd0c9" stroke-width="2"/><circle cx="27" cy="24" r="8" fill="#7d6ff0"/><ellipse cx="14" cy="30" rx="4" ry="2" fill="#f08a4b"/><ellipse cx="35" cy="34" rx="4" ry="2" fill="#f08a4b"/>',
 celmembraan:'<circle cx="25" cy="25" r="19" fill="none" stroke="#3fd0c9" stroke-width="4"/>',
 cytoplasma:'<circle cx="25" cy="25" r="19" fill="#174250"/><circle cx="18" cy="20" r="2" fill="#9fd"/><circle cx="31" cy="29" r="2" fill="#9fd"/><circle cx="24" cy="33" r="2" fill="#9fd"/>',
 celkern:'<circle cx="25" cy="25" r="17" fill="#7d6ff0"/><circle cx="29" cy="22" r="6" fill="#3c2f9a"/>',
 mitochondrion:'<ellipse cx="25" cy="25" rx="18" ry="9" fill="#f08a4b"/><path d="M12 25c3-6 5 6 8 0s5 6 8 0 5 6 8 0" stroke="#7a3510" stroke-width="2" fill="none"/>',
 ribosoom:'<circle cx="20" cy="22" r="7" fill="#f2c14b"/><circle cx="28" cy="29" r="9" fill="#e5a92c"/>',
 er:'<path d="M10 18c10-8 20 8 30 0M10 26c10-8 20 8 30 0M10 34c10-8 20 8 30 0" stroke="#3f7fe0" stroke-width="4" fill="none"/>',
 golgi:'<path d="M12 18q13 8 26 0M12 25q13 8 26 0M12 32q13 8 26 0" stroke="#7cc84a" stroke-width="4" fill="none"/>',
 dna:'<path d="M17 8c16 8 0 26 16 34M33 8c-16 8 0 26-16 34" stroke="#3fd0c9" stroke-width="3" fill="none"/><path d="M20 15h10M19 25h12M20 35h10" stroke="#f2c14b" stroke-width="2"/>',
 basenparen:'<rect x="9" y="21" width="16" height="8" fill="#f06a6a"/><rect x="25" y="21" width="16" height="8" fill="#f2c14b"/>',
 water:'<circle cx="25" cy="22" r="10" fill="#e5484d"/><circle cx="14" cy="32" r="6" fill="#eef2f6"/><circle cx="36" cy="32" r="6" fill="#eef2f6"/>',
 zuurstof:'<circle cx="25" cy="25" r="5" fill="#e5484d"/><circle cx="25" cy="25" r="11" fill="none" stroke="#6b8aa6"/><circle cx="25" cy="25" r="19" fill="none" stroke="#6b8aa6"/><circle cx="44" cy="25" r="2.5" fill="#2fd0c8"/><circle cx="25" cy="14" r="2.5" fill="#2fd0c8"/>'};
 Object.assign(m,{chromosoom:'<path d="M15 8q10 17 0 34M35 8q-10 17 0 34" stroke="#8f7cf5" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="25" cy="22" r="4" fill="#5b48c9"/>',
  gen:'<path d="M19 6q8 19 0 38" stroke="#8f7cf5" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="12" y="28" width="16" height="6" rx="2" fill="#f2c14b"/>',
  nucleosoom:'<path d="M4 34q6-12 12-4t12-4 12-4 8-6" stroke="#3fd0c9" stroke-width="2.5" fill="none"/><circle cx="16" cy="29" r="6" fill="#c08af0"/><circle cx="34" cy="22" r="6" fill="#c08af0"/>',
  nucleotide:'<path d="M18 14l8-5 8 5v10l-8 5-8-5z" fill="none" stroke="#4f86f0" stroke-width="3"/><circle cx="12" cy="36" r="5" fill="#f39a3a"/><path d="M18 24l-4 8" stroke="#8d99a6" stroke-width="3"/><path d="M34 19h8" stroke="#eef2f6" stroke-width="2" stroke-dasharray="2 2"/>'});
 const AT={waterstof:'#eef2f6',koolstof:'#8d99a6',stikstof:'#4f86f0',fosfor:'#f39a3a',silicium:'#b9a27a'};
 if(AT[id])m[id]=`<circle cx="25" cy="25" r="6" fill="${AT[id]}"/><circle cx="25" cy="25" r="13" fill="none" stroke="#6b8aa6"/><circle cx="38" cy="25" r="2.5" fill="#2fd0c8"/>`;
 return b+(m[id]||ICONX[id]||'<circle cx="25" cy="25" r="16" fill="#33506a"/>')+'</svg>'}
function lvIcon(c){return `<svg class="ico" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12" fill="${c}" opacity=".25"/><circle cx="15" cy="15" r="7" fill="${c}"/></svg>`}

/* ---------- navigatie ---------- */
let navK=(()=>{try{return localStorage.getItem('bs_navK')||'d'}catch(e){return 'd'}})();
function navKFor(id){let p=0,d=0;LEVELS.forEach(l=>l.it.forEach(([n,t,s,o])=>{if(t===id&&o&&o.k){o.k==='p'?p++:d++}}));return p&&!d?'p':d&&!p?'d':null}
let navTop=null;
function renderNav(){const cur=TOP[S.topic].lv;if(navTop!==S.topic){navTop=S.topic;const kk=navKFor(S.topic);if(kk)navK=kk}let g0='';
 const vis=([n,id,soon,o])=>(!o||!o.k||o.k===navK)&&(soon||(o&&(o.h||o.n))||id&&ok(id));
 const clean=it=>it.filter((x,i)=>{const o=x[3];if(!o||!(o.h||o.n))return true;const nx=it[i+1],no=nx&&nx[3]||{};return nx&&!no.h&&(!o.hi||no.i)});
 $('#levels').innerHTML=LEVELS.map(l=>({...l,it:clean(l.it.filter(vis))})).filter(l=>l.it.some(x=>!(x[3]&&(x[3].h||x[3].n)))).map(l=>{const open=l.id===cur||l.open;
  let hd='';if(l.g!==g0){g0=l.g;hd=`<div class="lvg lvg-${l.g}"><span>${LVGROUP[l.g]}</span>${l.g==='binnen'?`<span class="kseg" role="group" aria-label="Plant of mens en dier"><button data-k="p" class="${navK==='p'?'on':''}">Plant</button><button data-k="d" class="${navK==='d'?'on':''}">Mens &amp; dier</button></span>`:''}</div>`}
  return hd+`<div class="lv${l.id===cur?' cur':''}${open?' open':''}" data-l="${l.id}"><button aria-expanded="${open}">${lvIcon(l.c)}<span>${l.n}</span><svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg></button><ul>${l.it.map(([n,id,soon,o])=>{o=o||{};const ic=o.i?` class="ind" style="padding-left:${16*o.i}px"`:'';
   if(o.h)return `<li class="sub">${n}</li>`;if(o.n)return `<li class="note">${n}</li>`;
   return id&&!soon?`<li${ic}><button data-t="${id}" class="${id===S.topic?'on':''}"><span>${n}</span>${S.prog.t[id]&&S.prog.t[id].toets!=null?'<span class="done">✓ toets</span>':''}</button></li>`:`<li${ic}><span class="na">${n}<span class="tag">binnenkort</span></span></li>`}).join('')}</ul></div>`}).join('')}
$('#levels').addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k){navK=k.dataset.k;try{localStorage.setItem('bs_navK',navK)}catch(_){}LEVELS.forEach(l=>{if(l.g==='binnen')l.open=true});renderNav();return}
 const t=e.target.closest('[data-t]');if(t){go(t.dataset.t);document.body.classList.remove('navopen');return}
 const b=e.target.closest('.lv>button');if(b){const lv=b.parentElement;const L=LEVELS.find(x=>x.id===lv.dataset.l);lv.classList.toggle('open');L.open=lv.classList.contains('open');b.setAttribute('aria-expanded',L.open)}});
$('#navMin').onclick=()=>{document.body.classList.toggle('navmin');setTimeout(resize,30)};
$('#navBtn').onclick=()=>document.body.classList.toggle('navopen');
$('#homeBtn').onclick=()=>{const r0=chain(S.topic)[0];go(r0==='plantencel'||r0==='bacterie'?r0:'cel');document.body.classList.remove('navopen')};

/* ---------- zoeken ---------- */
function lev(a,b){const m=[];for(let i=0;i<=b.length;i++)m[i]=[i];for(let j=0;j<=a.length;j++)m[0][j]=j;for(let i=1;i<=b.length;i++)for(let j=1;j<=a.length;j++)m[i][j]=b[i-1]===a[j-1]?m[i-1][j-1]:Math.min(m[i-1][j-1],m[i][j-1],m[i-1][j])+1;return m[b.length][a.length]}
const IDX=[];for(const id in TOP){for(const w of [TOP[id].name,...TOP[id].syn])IDX.push({w:norm(w),id})}
const NA=[];LEVELS.forEach(l=>l.it.forEach(([n,id,soon,o])=>{if(!id&&!(o&&(o.h||o.n)))NA.push({w:norm(n),n,l:l.n})}));
function search(q){q=norm(q);if(!q)return{hits:[],na:[]};const sc={};
 for(const e of IDX){let s=99;if(e.w===q)s=0;else if(q.length>=3&&e.w.startsWith(q))s=1;else if(q.length>=3&&e.w.includes(q))s=2;else if(q.length>=5&&Math.abs(e.w.length-q.length)<=2&&lev(e.w,q)<=2)s=3;if(s<99&&(sc[e.id]==null||s<sc[e.id]))sc[e.id]=s}
 const hits=Object.keys(sc).filter(ok).sort((a,b)=>sc[a]-sc[b]).slice(0,7);
 const na=[];return{hits,na}}
let qsel=0;
function showRes(){const r=search($('#q').value);const box=$('#qres');
 if(!$('#q').value.trim()){box.innerHTML='';return}
 box.innerHTML=r.hits.map((id,i)=>`<button data-t="${id}" class="${i===qsel?'on':''}">${TOP[id].name}<small>${LVNAME[TOP[id].lv]}</small></button>`).join('')+r.na.map(e=>`<div class="na">${e.n}<small>${e.l} · nog niet beschikbaar (fase 7)</small></div>`).join('')+(r.hits.length||r.na.length?'':'<div class="na">Dit onderwerp hoort niet bij jouw leerstof, of bestaat nog niet. Probeer bijvoorbeeld "celkern".</div>')}
$('#q').addEventListener('input',()=>{qsel=0;showRes()});
$('#q').addEventListener('keydown',e=>{const r=search($('#q').value).hits;if(e.key==='ArrowDown'){qsel=Math.min(qsel+1,r.length-1);showRes();e.preventDefault()}else if(e.key==='ArrowUp'){qsel=Math.max(qsel-1,0);showRes();e.preventDefault()}else if(e.key==='Enter'&&r.length){go(r[qsel]);$('#q').value='';showRes();$('#q').blur()}else if(e.key==='Escape'){$('#q').value='';showRes()}});
$('#qres').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){go(b.dataset.t);$('#q').value='';showRes()}});
document.addEventListener('click',e=>{if(!e.target.closest('.search'))$('#qres').innerHTML=''});

/* ---------- pad ---------- */
S.via={};
const par=x=>S.via[x]!==undefined?S.via[x]:TOP[x].parent;
function chain(id){const c=[],seen=new Set();let x=id;while(x&&!seen.has(x)){seen.add(x);c.unshift(x);x=par(x)}return c}
const AL=(at)=>({koolstof:{w:'atoom-C',t:'koolstof',at},stikstof:{w:'atoom-N',t:'stikstof',at},zuurstof:{w:'atoom-O',t:'zuurstof',at},waterstof:{w:'atoom-H',t:'waterstof',at},fosfor:{w:'atoom-P',t:'fosfor',at}});
const LINKS={aarde:{amazone:{w:'amazone',t:'regenwoud',at:3.2},koraalrif:{w:'koraalrif',t:'rif',at:3.2}},cel:{celkern:{w:'chromo',t:'chromosoom',at:2.7},cytoplasma:{w:'water',t:'water',at:1.6},celmembraan:{w:'membraan',t:'membraan',at:7.6}},
 chromo:{chromosoom:{w:'nucleo',t:'nucleosoom',at:5,alt:{w:'dna',t:'dna'}},gen:{w:'dna',t:'dna',at:2.2}},
 nucleo:{nucleosoom:{w:'dna',t:'dna',at:2},dna:{w:'dna',t:'dna',at:1.5}},
 dna:{dna:{w:'bp',t:'nucleotide',at:4},basenparen:{w:'bp',t:'nucleotide',at:2.2}},
 water:{zuurstof:{w:'atoom-O',t:'zuurstof',at:1.3},waterstof:{w:'atoom-H',t:'waterstof',at:1.1}},
 bp:AL(2.4)};
LINKS.plant={celkern:LINKS.cel.celkern,cytoplasma:LINKS.cel.cytoplasma,celmembraan:LINKS.cel.celmembraan,bladgroenkorrel:{w:'chloro',t:'chloroplast',at:2.05}};LINKS.blad={bladmoes:{w:'plant',t:'plantencel',at:4.8}};LINKS.orgblad={bladmoes:{w:'blad',t:'bladmoes',at:3.0}};LINKS.spiercel={spiercel:{w:'cel',t:'cel',at:3.4,note:'Een spiercel is een dierlijke cel. Je ziet nu het algemene model van een dierlijke cel, met de organellen die ook in een spiercel zitten.'}};LINKS.bloem={meeldraad:{w:'meeldraad',t:'meeldraad',at:1.9},stamper:{w:'stamper',t:'stamper',at:2.4}};LINKS.stamper={zaadbeginsel:{w:'zaadbeginsel',t:'zaadbeginsel',at:1.5}};LINKS.peul={zaad:{w:'zaad',t:'zaad',at:1.9}};STELIDS.forEach(t=>{const pw=taxWorld(STEL[t].org);(LINKS[pw]=LINKS[pw]||{})[t]={w:STEL[t].world,t,at:4}});STELIDS.forEach(t=>{const L=LINKS[STEL[t].world]=LINKS[STEL[t].world]||{};STEL[t].organs.forEach(o=>{if(TOP[o.t])L[o.t]={w:TOP[o.t].world,t:o.t,at:2.5}})});TAXIDS.forEach(id=>{const d=TAX[id];if(d.world&&d.parent){const pw=taxWorld(d.parent);(LINKS[pw]=LINKS[pw]||{})[id]={w:d.world,t:id,at:4.5}}});LINKS.spier={bot:{w:'bot',t:'bot',at:3.4,via:'spier'},spiercel:{w:'spiercel',t:'spiercel',at:2.1},spierweefsel:{w:'spiercel',t:'spiercel',at:2.6}};
LINKS.bacterie={nucleoid:{w:'dna',t:'dna',at:2.4,note:'Bacterie-DNA is net zo gebouwd als jouw DNA: een dubbele helix met de basen A, T, C en G. Alleen is het rond en ligt het los in het cytoplasma.'},plasmide:{w:'dna',t:'dna',at:1.5,note:'Ook een plasmide is een dubbele helix van DNA, alleen veel korter en rond.'}};
function lk(l){if(!l)return null;if(ok(l.t))return l;if(l.alt&&ok(l.alt.t))return Object.assign({at:l.at},l.alt);return null}
function linkOf(id,w){w=w||S.world;return lk((LINKS[w]||{})[id]||(LINKS[TOP[id].world]||{})[id]||null)}
function nextOf(id){const l=linkOf(id);return l&&l.t!==id?l.t:null}
function renderPath(){const c=chain(S.topic).filter(ok);const nx=nextOf(S.topic);
 $('#hereLv').textContent=LVNAME[TOP[S.topic].lv];
 const nodes=c.map(id=>({id,cl:id===S.topic?'cur':''}));if(nx)nodes.push({id:nx,cl:'next'});
 $('#pnodes').innerHTML=nodes.map((n,i)=>(i?`<span class="pl${n.cl==='next'?' dash':''}"></span>`:'')+`<button class="pn ${n.cl}" data-t="${n.id}" aria-label="${TOP[n.id].name}${n.cl==='cur'?' (huidig)':''}">${icon(n.id)}<span>${TOP[n.id].name}</span></button>`).join('')}
$('#pnodes').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)go(b.dataset.t)});

/* ---------- leerpaneel ---------- */
const TABS=[['intro','Introductie'],['doelen','Leerdoelen'],['theorie','Theorie'],['video','Video'],['oefenen','Oefenen'],['toets','Toets'],['verdieping','Verdieping']];
function renderPanel(){const id=S.topic,t=TOP[id],tr=tierOf(id),bt=baseTier();
 const p=S.prof;const pf=p?`${NIV[p.niv].n} ${p.jaar}`:'geen profiel';
 const ref=refFor(id).replace(/\.$/,'');
 $('#phead').innerHTML=`<div class="ph1">${icon(id)}<div><small>${LVNAME[t.lv]}</small><h2>${t.name}</h2><div class="meta">${pf}${ref?' · '+ref:''}</div></div><button class="hbtn unf" id="unfocus">Hele wereld</button><button class="x" id="closeP" aria-label="Leerpaneel sluiten"><svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
 <div class="seg"><span>Uitleg</span><div role="group" aria-label="Uitlegniveau">${[1,2,3].map(n=>`<button data-tier="${n}" aria-pressed="${tr===n}">${TIERN[n]}</button>`).join('')}</div></div>`;
 $('#tabs').innerHTML=TABS.filter(([k])=>k!=='video').map(([k,n])=>`<button role="tab" data-k="${k}" aria-selected="${S.tab===k}">${n}</button>`).join('');
 $('#phead').querySelectorAll('[data-tier]').forEach(b=>b.onclick=()=>{const n=+b.dataset.tier;S.prog.off[id]=n-bt;saveProg();renderPanel()});
 requestAnimationFrame(()=>{const a=$('#tabs [aria-selected=true]');if(a){const T=$('#tabs');T.scrollLeft=Math.max(0,a.offsetLeft-(T.clientWidth-a.offsetWidth)/2)}tabArrows()});
 $('#unfocus').onclick=e=>{e.stopPropagation();setFocus(false)};
 $('#closeP').onclick=()=>{$('#panel').classList.add('closed');resize()};
 renderTab()}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){S.tab=b.dataset.k;renderPanel()}});
function tabArrows(){const T=$('#tabs'),w=T.parentElement;w.classList.toggle('cl',T.scrollLeft>4);w.classList.toggle('cr',T.scrollLeft+T.clientWidth<T.scrollWidth-4)}
$('#tabs').addEventListener('scroll',tabArrows,{passive:true});addEventListener('resize',tabArrows);
$('#tabs').addEventListener('wheel',e=>{const T=$('#tabs');if(T.scrollWidth<=T.clientWidth)return;if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){T.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
$('#tabL').onclick=()=>{$('#tabs').scrollLeft-=160};$('#tabR').onclick=()=>{$('#tabs').scrollLeft+=160};
$('#openPanel').onclick=()=>{$('#panel').classList.remove('closed');resize()};
$('#sheetBtn').onclick=()=>{const p=$('#panel');if(p.classList.contains('closed')){p.classList.remove('closed')}else if(!p.classList.contains('full')){p.classList.add('full')}else{p.classList.remove('full');p.classList.add('closed')}document.body.classList.toggle('sheetmin',p.classList.contains('closed'));setTimeout(resize,230)};
const K4={et:'BI/K/4.2',lw:'bkg',bvj:{b3:'Bvj 3B leerdoel 1.4.1'}};
const K13={et:'BI/K/13.2',lw:'kg',n:'Voor kader is dit schoolexamenstof, voor GT centraal examen.',bvj:{b3:'In Bvj 3B alleen als extra stof (E8 Celdeling, 6.2.2 erfelijke eigenschappen).'}};
const EXAM={cel:{et:'BI/K/4.2 en 4.3',lw:'bkg',bvj:{b3:'Bvj 3B leerdoelen 1.4.1 en 3.1.2'}},celmembraan:K4,cytoplasma:K4,celkern:K4,
 mitochondrion:{et:'BI/K/4.4 (verbranding)',lw:'bkg',n:'De verbranding is examenstof; het woord mitochondrion zelf staat niet in de syllabus.',bvj:{b4:'Bvj 4B leerdoel 7.3.1'}},
 chromosoom:K13,gen:K13,dna:{et:'BI/K/13.2',lw:'kg',n:'"Chromosomen bestaan o.a. uit DNA." Voor kader schoolexamen, voor GT centraal examen.',bvj:{b3:'In Bvj 3B als extra stof (E8 Celdeling, begrip DNA).'}}};
const HV={cel:{y1:'leerdoelen 2.4.7 en 2.4.8 (kerndoelen 1.2.1–1.2.5)'},celmembraan:{y1:'leerdoel 2.4.7 (kerndoel 1.2.3)'},cytoplasma:{y1:'leerdoel 2.4.7 (kerndoel 1.2.3)'},celkern:{y1:'leerdoel 2.4.7, met het begrip kernmembraan (kerndoel 1.2.3–1.2.4)'},
 chromosoom:{y1:'leerdoel 2.5.9 (kerndoel 1.2.4)'},dna:{y1:'leerdoel 2.5.10 (kerndoel 1.2.4)'},basenparen:{y1:'leerdoel 2.5.10: basen en basenpaar'},gen:{y1:'leerdoel 2.5.10: gen en erfelijke eigenschappen'},
 mitochondrion:{h3:'De verbranding hoort bij je PT havo 3: digitaal proefwerk periode 1 (thema 1, paragraaf 1 en 2).'}};
function extraNote(id,tr){return ''}
function moreLinks(id){const kids=Object.keys(TOP).filter(k=>(TOP[k].parent===id||(TOP[k].rel||[]).includes(id))&&ok(k));const nx=nextOf(id);const pp=chain(id).filter(ok).slice(-2,-1)[0];const l=[...new Set([...(nx?[nx]:[]),...kids])].filter(k=>k!==pp&&k!==id);
 return `<h3>Verder ontdekken</h3><div class="more">${l.map(k=>`<button data-t="${k}"><span>${k===nx?'Zoom in: ':''}${TOP[k].name}</span><span>›</span></button>`).join('')}${pp?`<button data-t="${pp}"><span>Terug naar: ${TOP[pp].name}</span><span>‹</span></button>`:''}</div>`}
function renderTab(){const id=S.topic,t=TOP[id],tr=tierOf(id),i=tr-1,b=$('#pbody');S.markers=null;setTimeout(()=>{if(S.focus)applyVis(cur)},0);let h='';
 if(S.tab==='intro')h=extraNote(id,tr)+P(t.intro[i])+(t.procLink&&ok(t.procLink)?`<div class="more"><button data-t="${t.procLink}" class="plink"><span>▶ Bekijk het proces: ${TOP[t.procLink].name}</span><span>›</span></button></div>`:'')+procList(id)+infoBlocks(id,tr,'intro')+(t.world===S.world&&!tp(id).tipped&&(tp(id).tipped=1)?'<p style="color:var(--mut);font-size:.85em">Tip: sleep om te draaien, scroll of knijp om te zoomen. Klik op een onderdeel voor uitleg; dubbelklik om verder in te zoomen.</p>':'')+moreLinks(id);
 else if(S.tab==='doelen')h=extraNote(id,tr)+'<p>Na dit onderwerp:</p>'+vf(t.goals[i]).map(g=>`<div class="goal">${g}</div>`).join('');
 else if(S.tab==='theorie')h=extraNote(id,tr)+'<h3>Uitleg</h3>'+(typeof t.th[i]==='function'?t.th[i]():t.th[i])+procList(id)+infoBlocks(id,tr,'th')+moreLinks(id);
 else if(S.tab==='video')h=`<div class="empty"><b>Nog geen video beschikbaar.</b><br>Voor dit onderwerp is nog geen video gekoppeld. In de docentenomgeving (fase 6) kan je docent hier video’s toevoegen, afgestemd op niveau en leerjaar.<br><br>Gebruik ondertussen de 3D-wereld als interactieve visualisatie: draai, zoom en klik op de onderdelen.</div>`;
 else if(S.tab==='verdieping')h=`<p>${t.deep}</p>`;
 b.innerHTML=h;b.scrollTop=0;
 if(S.tab==='oefenen')renderEx(b,id,tr);
 if(S.tab==='toets')renderToets(b,id,tr);
 b.querySelectorAll('.more [data-t]').forEach(x=>x.onclick=()=>go(x.dataset.t));
 b.querySelectorAll('.steps [data-step]').forEach(x=>x.onclick=()=>{const k=+x.dataset.step,w=TOP[id].world;if(!R)return;if(S.world!==w||S.topic!==id)enterWorld(w,id,S.world===w?null:'in',()=>setTimeout(()=>procSeek(k,true),60));else procSeek(k,true)});
 if(procOf())updPlayer(true);
 drawLabels()}

/* ---------- opdrachten ---------- */
const KIND={mc:'Meerkeuzevraag',match:'Begrippen koppelen',order:'Volgordeopdracht',point:'3D-aanwijsopdracht',label:'Labelopdracht',open:'Open vraag'};
function widget(it,id){const el=document.createElement('div');el.className='ex';el.innerHTML=`<div class="kind">${KIND[it.t]}</div><div class="q">${it.q}</div><div class="w"></div>`;const w=el.querySelector('.w');
 if(it.t==='mc'){const nm='m'+Math.random().toString(36).slice(2);w.innerHTML=it.o.map((o,k)=>`<label class="opt"><input type="radio" name="${nm}" value="${k}"><span>${o}</span></label>`).join('');
  return{el,check(){const c=w.querySelector('input:checked');w.querySelectorAll('.opt').forEach(o=>o.classList.remove('ok','no'));if(!c)return{s:0,m:1,cls:'bad',fb:'Je hebt nog geen antwoord gekozen.'};const k=+c.value;const ok=k===it.a;
   w.querySelectorAll('.opt')[it.a].classList.add('ok');if(!ok)c.parentElement.classList.add('no');
   return{s:ok?1:0,m:1,cls:ok?'good':'bad',fb:ok?it.f[k]:`<b>Niet juist.</b> ${it.f[k]}<br><b>Juist is:</b> ${it.o[it.a]}. ${it.f[it.a]}`}}}}
 if(it.t==='open'){w.innerHTML='<textarea aria-label="Jouw antwoord" placeholder="Typ hier je antwoord in je eigen woorden"></textarea>';
  return{el,check(){const v=norm(w.querySelector('textarea').value);if(v.length<4)return{s:0,m:it.keys.length,cls:'bad',fb:'Schrijf eerst een antwoord.'};
   const got=it.keys.filter(k=>k.w.some(x=>v.includes(norm(x))));const miss=it.keys.filter(k=>!got.includes(k));
   return{s:got.length,m:it.keys.length,cls:miss.length?(got.length?'part':'bad'):'good',fb:(got.length?`<b>Dit noem je:</b> ${got.map(k=>k.l).join('; ')}.<br>`:'')+(miss.length?`<b>Hier mis je nog iets over:</b> ${miss.map(k=>k.l).join('; ')}.<br>`:'<b>Je noemt alle kernpunten.</b><br>')+`<b>Modelantwoord:</b> ${it.model}<br><small style="color:var(--mut)">De controle zoekt naar kernbegrippen. Vergelijk je antwoord ook zelf met het modelantwoord.</small>`}}}}
 if(it.t==='point'){w.innerHTML=`<button class="go2">Start: klik in de 3D-wereld</button>`;let res=null;
  w.querySelector('button').onclick=()=>{const wd=it.world||(TOP[id]&&TOP[id].world)||'cel';const start=()=>{setTimeout(()=>applyVis(cur),0);S.pointTask={it,done:r=>{res=r;el.querySelector('.fb').className='fb '+(r.ok?'good':'bad');el.querySelector('.fb').innerHTML=r.ok?`<b>Goed!</b> ${it.why}`:`<b>Je klikte op: ${r.name}.</b> Dat is niet ${TOP[it.target].name.toLowerCase()}. ${it.why} Probeer het nog eens.`;if(r.ok)markEx(id,el.dataset.i)}};S.labels=false;$('#labBtn').setAttribute('aria-pressed','false');drawLabels();toast('Klik in de 3D-wereld op: '+TOP[it.target].name.toLowerCase());if(innerWidth<=760){$('#panel').classList.add('closed');document.body.classList.add('sheetmin')}};
   if(S.world!==wd){enterWorld(wd,null,'in',start)}else start()};
  return{el,check:null,point:true}}
 // plaatsopdrachten: match, order, label
 let slots,chips;
 if(it.t==='match'){slots=it.pairs.map(p=>p[1]);chips=it.pairs.map((p,k)=>({x:p[0],k}))}
 else if(it.t==='order'){slots=it.items.map((_,k)=>`Stap ${k+1}`);chips=it.items.map((x,k)=>({x,k}))}
 else{slots=it.parts.map((_,k)=>`Punt ${k+1}`);chips=it.parts.map((p,k)=>({x:TOP[p].name,k}))}
 let pool=shuffle(chips.map(c=>c.k));if(it.t==='order'&&pool.every((v,k)=>v===k))pool.reverse();
 const place=slots.map(()=>null);let sel=null,marks=null;
 function draw(){w.innerHTML=`<div class="slots">${slots.map((s,k)=>`<div class="slot"><span class="sl">${s}</span><div class="drop${marks?(marks[k]?' ok':' no'):''}" data-i="${k}">${place[k]!=null?chipH(place[k]):''}</div></div>`).join('')}</div><div class="pool" aria-label="Keuzes">${pool.map(chipH).join('')}</div>`}
 const chipH=k=>`<button class="chip${sel===k?' sel':''}" data-k="${k}">${chips.find(c=>c.k===k).x}</button>`;
 function put(k,i){marks=null;const j=place.indexOf(k);if(j>=0)place[j]=null;pool=pool.filter(x=>x!==k);if(i==null){pool.push(k)}else{if(place[i]!=null)pool.push(place[i]);place[i]=k}sel=null;draw()}
 let drag=null;
 w.addEventListener('pointerdown',e=>{const c=e.target.closest('.chip');if(!c)return;drag={k:+c.dataset.k,x:e.clientX,y:e.clientY,moved:false,g:null,src:c};});
 const mv=e=>{if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6){drag.moved=true;const g=drag.src.cloneNode(true);g.classList.add('ghost');document.body.appendChild(g);drag.g=g}
  if(drag.g){drag.g.style.left=e.clientX-30+'px';drag.g.style.top=e.clientY-18+'px';w.querySelectorAll('.drop').forEach(d=>d.classList.remove('hot'));const t=document.elementFromPoint(e.clientX,e.clientY);const d=t&&t.closest('.drop');if(d&&w.contains(d))d.classList.add('hot');e.preventDefault()}};
 const up=e=>{if(!drag)return;const d0=drag;drag=null;if(d0.g){d0.g.remove();const t=document.elementFromPoint(e.clientX,e.clientY);const d=t&&t.closest('.drop');if(d&&w.contains(d))put(d0.k,+d.dataset.i);else if(t&&t.closest('.pool')&&w.contains(t))put(d0.k,null);else draw()}
  else{if(place.includes(d0.k))put(d0.k,null);else{sel=sel===d0.k?null:d0.k;draw()}}};
 document.addEventListener('pointermove',mv,{passive:false});document.addEventListener('pointerup',up);
 w.addEventListener('click',e=>{const d=e.target.closest('.drop');if(d&&sel!=null&&!e.target.closest('.chip'))put(sel,+d.dataset.i)});
 draw();
 if(it.t==='label')el.dataset.label='1';
 return{el,label:it.t==='label'?it.parts:null,check(){marks=place.map((v,k)=>v===k);draw();const s=marks.filter(Boolean).length;const n=slots.length;let fb=`${s} van ${n} goed.`;
  if(s<n){const wrong=slots.map((sl,k)=>marks[k]?null:(it.t==='match'?`Bij “${sl}” hoort <b>${it.pairs[k][0]}</b>.${it.pairs[k][2]?' '+it.pairs[k][2]:''}`:it.t==='order'?`Stap ${k+1} is <b>${it.items[k]}</b>.`:`Punt ${k+1} is <b>${TOP[it.parts[k]].name}</b>.`)).filter(Boolean);fb+='<br>'+wrong.join('<br>')}
  if(it.why)fb+='<br>'+it.why;return{s,m:n,cls:s===n?'good':s?'part':'bad',fb}}}}
function markEx(id,i){const p=tp(id);p.ex[i]=true;saveProg()}
function renderEx(b,id,tr){const t=TOP[id];const list=t.ex.map((it,i)=>({it,i})).filter(o=>fitsTier(o.it,tr)&&refsOk(o.it));
 b.innerHTML=extraNote(id,tr)+`<p style="color:var(--mut);font-size:.85em">${list.length} opdrachten op jouw niveau. Je krijgt bij elke opdracht uitleg.</p>`;
 list.forEach(({it,i})=>{const wd=widget(it,id);wd.el.dataset.i=i;wd.el.insertAdjacentHTML('beforeend',(wd.check?'<div class="act"><button class="go">Controleer</button></div>':'')+'<div class="fb"></div>');
  if(tp(id).ex[i])wd.el.querySelector('.kind').insertAdjacentHTML('beforeend',' · <span class="done">eerder goed gemaakt</span>');
  if(wd.check)wd.el.querySelector('.go').onclick=()=>{const r=wd.check();const f=wd.el.querySelector('.fb');f.className='fb '+r.cls;f.innerHTML=r.fb;if(r.s===r.m)markEx(id,i)};
  if(wd.label){S.markers=wd.label;S.mworld=it.world||'cel';if(S.world!==S.mworld)enterWorld(S.mworld,null,S.mworld==='plant'&&S.world==='cel'?null:'out');}
  b.appendChild(wd.el)});
 if(!list.length)b.insertAdjacentHTML('beforeend','<div class="empty">Er zijn nog geen oefenopdrachten op dit niveau. Probeer "Leg makkelijker uit" of "Meer uitdaging".</div>');
 drawLabels()}
function renderToets(b,id,tr){const t=TOP[id];const list=t.toets.filter(it=>fitsTier(it,tr)&&refsOk(it));const p=tp(id);
 b.innerHTML=extraNote(id,tr)+`<p>Kennistoets <b>${t.name}</b> · ${list.length} vragen op jouw niveau.${p.toets!=null?` Je beste score: <b>${p.toets}%</b>.`:''}</p>`;
 const ws=list.map(it=>{const wd=widget(it,id);wd.el.insertAdjacentHTML('beforeend','<div class="fb"></div>');b.appendChild(wd.el);return wd});
 const res=document.createElement('div');res.innerHTML='<div class="act"><button class="go">Lever toets in</button></div><div id="tres"></div>';b.appendChild(res);
 res.querySelector('.go').onclick=()=>{let s=0,m=0;ws.forEach(wd=>{const r=wd.check();s+=r.s;m+=r.m;const f=wd.el.querySelector('.fb');f.className='fb '+r.cls;f.innerHTML=r.fb});
  const pc=Math.round(s/m*100);p.toets=Math.max(p.toets||0,pc);saveProg();renderNav();
  res.querySelector('#tres').innerHTML=`<div class="score">${pc}%</div><p>${pc>=80?'Sterk gedaan! Je beheerst dit onderwerp.':pc>=55?'Voldoende. Lees de uitleg bij de fouten en probeer de oefenopdrachten nog eens.':'Nog niet voldoende. Bekijk de theorie en de feedback hierboven, en probeer daarna opnieuw.'}</p><button class="go2">Opnieuw maken</button>`;
  res.querySelector('.go2').onclick=()=>renderTab()}}

/* ---------- profiel-modal & voortgang ---------- */
function profileModal(first){const m=$('#modal');let niv=S.prof?S.prof.niv:null,jaar=S.prof?S.prof.jaar:null;
 const draw=()=>{const maxY=niv?NIV[niv].y:0;if(jaar>maxY)jaar=null;
  m.innerHTML=`<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="mt"><h2 id="mt">${first?'Welkom bij BioSphere':'Mijn profiel'}</h2><p>Kies je onderwijsniveau en leerjaar. Dan passen uitleg, leerdoelen, opdrachten en toetsvragen zich aan. Je kunt dit altijd wijzigen.</p>
  <h3 style="font-size:16px;margin-bottom:8px">Onderwijsniveau</h3><div class="choice">${Object.entries(NIV).map(([k,v])=>`<button data-n="${k}" aria-pressed="${niv===k}">${v.n}</button>`).join('')}</div>
  ${niv?`<h3 style="font-size:16px;margin-bottom:8px">Leerjaar</h3><div class="yrs">${Array.from({length:maxY},(_,i)=>`<button data-y="${i+1}" aria-pressed="${jaar===i+1}">${i+1}</button>`).join('')}</div>`:''}
  <div class="act"><button class="go" id="psave" ${niv&&jaar?'':'disabled style="opacity:.5"'}>Opslaan</button>${first?'':'<button class="go2" id="pcan">Annuleren</button>'}</div></div>`;
  m.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{niv=b.dataset.n;draw()});
  m.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{jaar=+b.dataset.y;draw()});
  const c=m.querySelector('#pcan');if(c)c.onclick=()=>{m.hidden=true};
  m.querySelector('#psave').onclick=()=>{if(!(niv&&jaar))return;S.prof={niv,jaar};S.prog.off={};store.set('profile',S.prof);saveProg();curChanged();m.hidden=true;profLbl();renderPanel();toast('Profiel opgeslagen: '+NIV[niv].n+' '+jaar)}};
 draw();m.hidden=false;const f=m.querySelector('button');if(f)f.focus()}
function profLbl(){$('#profLbl').textContent=S.prof?`${NIV[S.prof.niv].n.replace('VMBO gemengd/theoretisch','VMBO GT')} ${S.prof.jaar}`:'Profiel'}
$('#setBtn').onclick=()=>profileModal(false);
$('#progBtn').onclick=()=>{const m=$('#modal');const rows=Object.keys(TOP).filter(req).map(id=>{const p=S.prog.t[id]||{ex:{}};const tr=tierOf(id);const tot=TOP[id].ex.filter(it=>fitsTier(it,tr)).length;const ok=TOP[id].ex.map((it,i)=>fitsTier(it,tr)&&p.ex&&p.ex[i]).filter(Boolean).length;const pc=tot?Math.round(ok/tot*100):0;
  return `<div class="prow"><button class="go2" style="min-height:36px;border:0;padding:0;text-align:left" data-t="${id}">${TOP[id].name}</button><span style="margin-left:auto;color:var(--mut);font-size:14px">${ok}/${tot} oefeningen · toets ${p.toets!=null?p.toets+'%':'–'}</span><span class="bar"><i style="width:${pc}%"></i></span></div>`}).join('');
 m.innerHTML=`<div class="mbox" role="dialog" aria-modal="true"><h2>Mijn voortgang</h2><p>${store.mode==='account'?'Opgeslagen in je account.':'Opgeslagen op dit apparaat.'}</p>${rows}<div class="act"><button class="go" id="pclose">Sluiten</button></div></div>`;m.hidden=false;
 m.querySelector('#pclose').onclick=()=>m.hidden=true;m.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{m.hidden=true;go(b.dataset.t)})};
$('#modal').addEventListener('keydown',e=>{if(e.key==='Escape'&&S.prof)$('#modal').hidden=true});

/* ---------- 3D ---------- */
