/* BioSphere – Profiel, niveaus en voortgang (S, NIV) */
function infoBlocks(id,tr,part){const I=INFO[id];if(!I)return'';const k=tr>=2?1:0;
 if(part==='intro')return I.life?`<div class="life"><h3>Waarom leer je dit?</h3><p>${I.life}</p></div>`:'';
 const terms=I.terms.filter(t=>tr>=t[2]&&(!t[3]||(typeof t[3]==='string'?ok(t[3]):t[3]===3?FS()>=1:t[3]===2?FS()===2:isVwo())));
 return `<h3>Hoe ziet het eruit?</h3><p>${I.look[0]}</p>${k?`<p>${I.look[1]}</p>`:''}`
  +`<div class="cmpb"><h3>Vergelijk het met…</h3><p>${I.cmp}</p></div>`
  +(terms.length?`<h3>Begrippen</h3><dl class="terms">${terms.map(t=>`<dt>${t[0]}</dt><dd>${t[1]}</dd>`).join('')}</dl>`:'')
  +`<div class="errb"><h3>Let op: veelgemaakte fout</h3><p>${I.err}</p></div>`}


/* ---------- profiel & opslag ---------- */
const NIV={basis:{n:'VMBO basis',y:4},kader:{n:'VMBO kader',y:4},gt:{n:'VMBO gemengd/theoretisch',y:4},havo:{n:'HAVO',y:5},vwo:{n:'VWO',y:6}};
const S={prof:null,prog:{t:{},off:{}},topic:'cel',world:null,tab:'intro',labels:true,pointTask:null,markers:null};
function baseTier(){const p=S.prof;if(!p)return 2;const y=p.jaar;
 if(p.niv==='basis'||p.niv==='kader')return 1;
 if(p.niv==='gt')return 2;
 if(p.niv==='havo')return y>=4?3:2;
 return y>=4?3:2;}
/* leerstof per niveau en leerjaar (bronnen: syllabus vmbo 2026, Bvj 3B/4B, Bvj 1HV, PT havo 3) */
