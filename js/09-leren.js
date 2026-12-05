/* BioSphere Leren – digitale leeromgeving (hoofdstukken H1–H8, paragrafen, voortgang, 2D/3D-afbeeldingen)
   Inhoud: leren/00-indeling.js (LH) en leren/hX-*.js (LP). Afspraken: docs/leeromgeving-indeling.md.
   Varianten per paragraaf: A (basis/kader, jaar 1–2), B (gt/havo/vwo, jaar 1–2), A2 (basis/kader 3–4), B2 (gt 3–4, havo/vwo 3), C (havo/vwo 4+).
   Ontbrekende velden vallen terug: A2→A, B2→B, C→B2→B. Velden met 'v' (bijv. vwo) alleen voor vwo. */
const Bg=(w,k)=>`<span class="lt" data-k="${(k||w).toLowerCase()}">${w}</span>`;  // begrip (blauw, klikbaar)
const Rf=(id,txt)=>`<a href="#" class="lref" data-p="${id}">${txt||id+' '+lerenPar(id)[1]}</a>`; // verwijzing naar paragraaf
const LR={open:false,par:null,hist:[],data:{p:{},last:null},loaded:false};
const NIVK={basis:'b',kader:'k',gt:'g',havo:'h',vwo:'v'};
function lerenPar(id){for(const h of LH)for(const p of h.p)if(p[0]===id)return p;return null}
function lerenHfd(id){return LH.find(h=>h.p.some(p=>p[0]===id))}
function lerenProf(){return S.prof||{niv:'havo',jaar:1}}
/* welk leerjaar en welke variant hoort bij deze leerling voor paragraaf p */
function lerenStand(p){const pr=lerenProf(),k=NIVK[pr.niv],ys=(p[2][k]||[]);const past=ys.filter(y=>y<=pr.jaar);
 if(!ys.length)return{st:'niet'};if(!past.length)return{st:'later',y:ys[0]};const y=Math.max(...past),vm=['basis','kader','gt'].includes(pr.niv),ab=pr.niv==='basis'||pr.niv==='kader';
 const v=y<=2?(ab?'A':'B'):vm||y===3?(ab?'A2':'B2'):'C';return{st:'ok',y,v,nieuw:y===pr.jaar}}
const VFB={A:['A'],B:['B'],A2:['A2','A'],B2:['B2','B'],C:['C','B2','B']};
function lerenInhoud(id,v){const L=LP[id];if(!L)return null;const o={};for(const k of VFB[v].slice().reverse())Object.assign(o,L[k]||{});o.begr=Object.assign({},L.begr||{},o.begr||{});o.fig=Object.assign({},L.fig||{},o.fig||{});return o}
const LVNAAM={A:'eenvoudig',B:'standaard',A2:'eenvoudig, examenstof',B2:'standaard, examenstof',C:'verdiepend, examenstof'};

/* ---------- opslag ---------- */
async function lerenLaad(){if(LR.loaded)return;LR.loaded=true;const d=await store.get('leren');if(d&&d.p)LR.data={p:d.p,last:d.last||null}}
const lerenBewaar=()=>store.set('leren',LR.data);
const lp=id=>LR.data.p[id]||(LR.data.p[id]={d:0,g:{},q:{}});
const St=(st,html)=>({st,html}); // blok alleen bij stand: e eenvoudig, s standaard, v verdiepend (bijv. 'sv')

/* ---------- opbouw ---------- */
function lerenEl(){let e=document.getElementById('leren');if(e)return e;e=document.createElement('section');e.id='leren';e.hidden=true;e.setAttribute('aria-label','Leeromgeving');
 e.innerHTML=`<div class="lr-top"><button class="lr-menu" id="lrMenu" aria-label="Hoofdstukken tonen">☰ <span>Hoofdstukken</span></button><div class="lr-crumb" id="lrCrumb"></div><button class="lr-x" id="lrX">Naar 3D-werelden</button></div>
 <div class="lr-wrap"><nav class="lr-nav" id="lrNav" aria-label="Hoofdstukken en paragrafen"></nav><article class="lr-main" id="lrMain" tabindex="-1"></article></div>
 <button class="lr-back" id="lrBack" hidden></button><div class="lr-pop" id="lrPop" role="dialog" hidden></div>`;
 document.getElementById('app').appendChild(e);
 e.querySelector('#lrX').onclick=lerenSluit;e.querySelector('#lrMenu').onclick=()=>e.classList.toggle('navopen');
 e.querySelector('#lrBack').onclick=lerenTerug;
 e.addEventListener('click',lerenKlik);return e}
async function lerenOpen(id){await lerenLaad();if(!S.prof){profileModal(true);return}const e=lerenEl();e.hidden=false;LR.open=true;document.body.classList.add('lerenaan');
 if(id)lerenToon(id);else lerenStart()}
function lerenSluit(){if(S.kijk){lerenKijkUit()}const e=lerenEl();e.hidden=true;LR.open=false;document.body.classList.remove('lerenaan')}
function lerenNav(){const nav=document.getElementById('lrNav');const pr=lerenProf();
 nav.innerHTML=`<button class="lr-home${LR.par?'':' on'}" data-home="1">Overzicht</button>`+LH.map(h=>{const ps=h.p.map(p=>[p,lerenStand(p)]).filter(x=>x[1].st==='ok');const af=ps.filter(x=>lp(x[0][0]).d).length;const open=LR.par&&lerenHfd(LR.par)===h;
  return `<details class="lr-h"${open?' open':''}><summary><b>H${h.n}</b> ${h.t}<span>${af}/${ps.length}</span><i class="lr-bar"><i style="width:${ps.length?af/ps.length*100:0}%"></i></i></summary>`
  +(ps.length?ps.map(([p,s])=>`<a href="#" data-p="${p[0]}" class="lr-p${LR.par===p[0]?' on':''}${lp(p[0]).d?' af':''}${LP[p[0]]?'':' bk'}">${p[0]} ${p[1]}${s.nieuw?'':' <small>herhaling</small>'}</a>`).join(''):'<p class="lr-leeg">Nog geen paragrafen in jouw leerjaar.</p>')+'</details>'}).join('');}
function lerenCrumb(h,p){const pr=lerenProf();document.getElementById('lrCrumb').innerHTML=`${NIV[pr.niv].n.replace('VMBO gemengd/theoretisch','VMBO GT')} · leerjaar ${pr.jaar}${h?` › H${h.n} ${h.t}`:''}${p?` › <b>${p[0]}</b>`:''}`}
function lerenStart(){LR.par=null;lerenNav();lerenCrumb();const m=document.getElementById('lrMain');const last=LR.data.last&&lerenPar(LR.data.last);
 m.innerHTML=`<h1>Leren</h1><p class="lr-sub">Bestudeer de lesstof in je eigen tempo. Je ziet alleen wat bij jouw niveau en leerjaar hoort. Lesstof uit eerdere jaren blijft beschikbaar om te herhalen.</p>
 ${last?`<button class="lr-go" data-p="${last[0]}">Verder waar je was: ${last[0]} ${last[1]} →</button>`:''}
 <div class="lr-cards">${LH.map(h=>{const ps=h.p.filter(p=>lerenStand(p).st==='ok');const af=ps.filter(p=>lp(p[0]).d).length;const g=ps.reduce((a,p)=>a+Object.values(lp(p[0]).g).filter(Boolean).length,0);
  return `<div class="lr-card"><h3>H${h.n} ${h.t}</h3><p>${h.d}</p><div class="lr-bar"><i style="width:${ps.length?af/ps.length*100:0}%"></i></div><small>${af} van ${ps.length} paragrafen bestudeerd · ${g} leerdoelen beheerst</small>${ps.length?`<button data-p="${(ps.find(p=>!lp(p[0]).d)||ps[0])[0]}">${af?'Verder':'Beginnen'}</button>`:'<small>Komt in een later leerjaar.</small>'}</div>`}).join('')}</div>`;
 m.scrollTop=0}
function lerenToon(id,keepHist){const p=lerenPar(id);if(!p)return;const s=lerenStand(p);const h=lerenHfd(id);const m=document.getElementById('lrMain');
 if(!keepHist){LR.hist=[];document.getElementById('lrBack').hidden=true}
 LR.par=id;lerenNav();lerenCrumb(h,p);lerenEl().classList.remove('navopen');
 const ps=h.p.filter(x=>lerenStand(x).st==='ok');const i=ps.findIndex(x=>x[0]===id);const vorige=ps[i-1],volgende=ps[i+1];
 const nb=`<div class="lr-pn">${vorige?`<a href="#" data-p="${vorige[0]}">← ${vorige[0]} ${vorige[1]}</a>`:'<span></span>'}${volgende?`<a href="#" data-p="${volgende[0]}">${volgende[0]} ${volgende[1]} →</a>`:'<span></span>'}</div>`;
 if(s.st!=='ok'){m.innerHTML=`<h1>${p[0]} ${p[1]}</h1><p class="lr-sub">${s.st==='later'?`Deze paragraaf komt in leerjaar ${s.y}. Je mag alvast kijken naar de leerdoelen als die er zijn.`:'Deze paragraaf hoort niet bij jouw niveau.'}</p>`;return}
 const c=lerenInhoud(id,s.v);LR.data.last=id;lerenBewaar();
 if(!c){m.innerHTML=`<h1>${p[0]} ${p[1]}</h1><p class="lr-sub">Binnenkort beschikbaar. Deze paragraaf wordt nog geschreven.</p>${nb}`;m.scrollTop=0;return}
 const pd=lp(id),vwo=lerenProf().niv==='vwo';
 const st=pd.s||'s',zie=x=>!x||typeof x==='string'||!x.st||x.st.includes(st);
 const blok=b=>Array.isArray(b)?b.map(blok).join(''):typeof b==='string'?b:!zie(b)?'':b.fig?lerenFig(c.fig[b.fig],s.v):b.v&&!vwo?'':b.html||'';
 const ST=[['e','Eenvoudig','korter, stap voor stap'],['s','Standaard','de gewone uitleg'],['v','Verdiepend','meer achtergrond en moeilijkere vragen']];
 m.innerHTML=`<h1>${p[0]} ${p[1]}</h1><p class="lr-sub">± ${c.min||20} minuten${['A2','B2','C'].includes(s.v)?' · examenstof':''}${s.nieuw?'':' · herhaling uit leerjaar '+s.y}</p>
 <div class="lr-stand" role="group" aria-label="Moeilijkheid van de uitleg"><span>Uitleg:</span>${ST.map(([k,n,u])=>`<button data-st="${k}" aria-pressed="${st===k}" title="${u}">${n}</button>`).join('')}<small>${ST.find(x=>x[0]===st)[2]} · past bij jouw niveau</small></div>
 ${c.voorkennis?`<div class="lr-box lr-vk"><h3>Weet je nog?</h3>${c.voorkennis}</div>`:''}
 <div class="lr-box lr-doel"><h3>Leerdoelen</h3><p class="lr-mini">Vink een leerdoel aan als je het beheerst. Een goed beantwoorde controlevraag vinkt het ook aan.</p>${c.doelen.map((d,j)=>`<label><input type="checkbox" data-g="${j}"${pd.g[j]?' checked':''}> ${d}</label>`).join('')}</div>
 ${c.waarom?`<div class="lr-box lr-waarom"><h3>Waarom leer je dit?</h3>${blok(c.waarom)}</div>`:''}
 <div class="lr-uitleg">${c.uitleg.map(blok).join('')}</div>
 ${c.voorbeelden?`<div class="lr-box lr-vb"><h3>In het dagelijks leven</h3>${blok(c.voorbeelden)}</div>`:''}
 ${c.verdieping?`<details class="lr-box lr-dp"><summary>Wil je meer weten? (verdieping)</summary>${blok(c.verdieping)}</details>`:''}
 <div class="lr-box lr-begr"><h3>Begrippen</h3><dl>${Object.entries(c.begr).filter(([k])=>!c.begrLijst||c.begrLijst.includes(k)).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>
 <div class="lr-box lr-ken"><h3>Dit moet je kennen</h3><ul>${c.kennen.filter(zie).map(k=>`<li>${k.html||k}</li>`).join('')}</ul></div>
 <div class="lr-box lr-vr"><h3>Controlevragen</h3>${c.vragen.map((q,j)=>[q,j]).filter(([q])=>zie(q)).map(([q,j],n)=>`<div class="lr-q" data-q="${j}"><p><b>${n+1}.</b> ${q.q}</p>${q.o.map((o,k)=>`<button data-o="${k}">${o[0]}</button>`).join('')}<div class="lr-fb" hidden></div></div>`).join('')}</div>
 <button class="lr-af${pd.d?' on':''}" id="lrAf">${pd.d?'✓ Bestudeerd':'Markeer als bestudeerd'}</button>${nb}`;
 m.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{pd.s=b.dataset.st;lerenBewaar();const y=m.scrollTop;lerenToon(id,true);m.scrollTop=y});
 m.querySelectorAll('[data-g]').forEach(b=>b.onchange=()=>{pd.g[b.dataset.g]=b.checked?1:0;lerenBewaar();lerenNav()});
 m.querySelectorAll('.lr-q').forEach(qd=>{const q=c.vragen[+qd.dataset.q];qd.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const o=q.o[+b.dataset.o];const fb=qd.querySelector('.lr-fb');fb.hidden=false;fb.className='lr-fb '+(o[2]?'ok':'no');fb.innerHTML=(o[2]?'✔ Goed. ':'✘ Niet goed. ')+o[1];
  qd.querySelectorAll('button').forEach(x=>x.classList.remove('ok','no'));b.classList.add(o[2]?'ok':'no');pd.q[qd.dataset.q]=o[2]?1:0;if(o[2]&&q.g!=null){pd.g[q.g]=1;const cb=m.querySelector(`[data-g="${q.g}"]`);if(cb)cb.checked=true}lerenBewaar();lerenNav()})});
 m.querySelector('#lrAf').onclick=e=>{pd.d=pd.d?0:1;lerenBewaar();e.currentTarget.classList.toggle('on',!!pd.d);e.currentTarget.textContent=pd.d?'✓ Bestudeerd':'Markeer als bestudeerd';lerenNav()};
 if(!keepHist)m.scrollTop=0}

/* ---------- 2D-afbeelding met labels en 3D-knop ---------- */
function lerenFig(f,v){if(!f)return'';const lab=(f.labels||[]).filter(l=>!l.v||l.v.includes(v));
 const L=lab.map(l=>{const w=l.t.length*7.4+16,x=l.c?l.lx-w/2:l.r?l.lx:l.lx-w;return `<g class="lr-lab" data-k="${(l.k||l.t).toLowerCase()}" tabindex="0" role="button"><line x1="${l.x}" y1="${l.y}" x2="${l.r?l.lx:l.lx}" y2="${l.ly}"/><circle cx="${l.x}" cy="${l.y}" r="2.6"/><rect x="${x}" y="${l.ly-12}" width="${w}" height="24" rx="7"/><text x="${x+8}" y="${l.ly+5}">${l.t}</text></g>`}).join('');
 const hv=f.alleen?Object.entries(f.alleen).map(([cls,vs])=>vs.includes(v)?'':`.${cls}{display:none}`).join(''):'';
 return `<figure class="lr-fig"><div class="lr-figtop"><b>${f.titel}</b>${f.w3d?`<div class="lr-tog" role="group" aria-label="Weergave"><button class="on" aria-pressed="true">2D</button><button data-3d="${f.w3d}" aria-pressed="false">3D</button></div>`:''}</div>
 <svg viewBox="${f.vb}" role="img" aria-label="${f.titel}"><style>${hv}</style>${f.svg}${L}</svg><figcaption>${f.bij||''}${lab.length?' <span class="lr-mini">Tik op een label voor uitleg.</span>':''}</figcaption></figure>`}

/* ---------- klikken: begrippen, verwijzingen, navigatie ---------- */
function lerenKlik(e){const t=e.target;const pop=document.getElementById('lrPop');
 const k=t.closest('.lt,.lr-lab');if(k){e.preventDefault();lerenPopup(k.dataset.k,e);return}
 if(!t.closest('.lr-pop'))pop.hidden=true;
 const d3=t.closest('[data-3d]');if(d3){lerenKijk(d3.dataset['3d']);return}
 const r=t.closest('.lref');if(r){e.preventDefault();const m=document.getElementById('lrMain');LR.hist.push({p:LR.par,y:m.scrollTop});lerenToon(r.dataset.p,true);m.scrollTop=0;
  const b=document.getElementById('lrBack');const prev=lerenPar(LR.hist[LR.hist.length-1].p);b.textContent=`↩ Terug naar ${prev[0]} ${prev[1]} (waar je was)`;b.hidden=false;return}
 const a=t.closest('[data-p]');if(a&&!t.closest('.lr-q')){e.preventDefault();lerenToon(a.dataset.p);return}
 if(t.closest('[data-home]')){lerenStart()}}
function lerenTerug(){const h=LR.hist.pop();if(!h)return;lerenToon(h.p,true);document.getElementById('lrMain').scrollTop=h.y;
 const b=document.getElementById('lrBack');if(LR.hist.length){const prev=lerenPar(LR.hist[LR.hist.length-1].p);b.textContent=`↩ Terug naar ${prev[0]} ${prev[1]} (waar je was)`}else b.hidden=true}
function lerenBegrip(k){const s=LR.par&&lerenStand(lerenPar(LR.par));const c=LR.par&&s.st==='ok'&&lerenInhoud(LR.par,s.v);const b=c&&Object.entries(c.begr).find(([n])=>n.toLowerCase()===k);return b||null}
function lerenPopup(k,e){const pop=document.getElementById('lrPop');const b=lerenBegrip(k);if(!b)return;pop.innerHTML=`<b>${b[0]}</b><p>${b[1]}</p><button aria-label="Sluiten">Sluiten</button>`;pop.hidden=false;
 pop.querySelector('button').onclick=()=>pop.hidden=true;const W=innerWidth,H=innerHeight;const x=Math.min(Math.max(8,e.clientX-140),W-300),y=e.clientY+16+170>H?e.clientY-190:e.clientY+16;pop.style.left=x+'px';pop.style.top=Math.max(8,y)+'px'}

/* ---------- 3D-kijkmodel: wel draaien en zoomen, niet doorklikken ---------- */
function lerenKijk(topic){if(!TOP[topic])return;const pr=lerenProf();lerenEl().hidden=true;S.kijk=false;go(topic);S.kijk=true;document.body.classList.add('kijk');
 let bar=document.getElementById('kijkBar');if(!bar){bar=document.createElement('div');bar.id='kijkBar';document.body.appendChild(bar)}
 bar.innerHTML=`<span>3D-kijkmodel · draaien en zoomen · tik op een label voor uitleg</span><button>← Terug naar 2D</button>`;bar.hidden=false;bar.querySelector('button').onclick=lerenKijkUit}
function lerenKijkUit(){S.kijk=false;document.body.classList.remove('kijk');const bar=document.getElementById('kijkBar');if(bar)bar.hidden=true;const p=document.getElementById('kijkPop');if(p)p.hidden=true;lerenEl().hidden=false}
function lerenInfo(id){let p=document.getElementById('kijkPop');if(!p){p=document.createElement('div');p.id='kijkPop';document.body.appendChild(p)}
 const b=lerenBegrip((TOP[id].name||'').toLowerCase())||lerenBegrip(id);const I=INFO[id];const txt=b?b[1]:I?I.look[0]:(TOP[id].intro||[])[0]||'';
 p.innerHTML=`<b>${TOP[id].name}</b><p>${String(txt).replace(/<[^>]+>/g,'').slice(0,260)}</p><button>Sluiten</button>`;p.hidden=false;p.querySelector('button').onclick=()=>p.hidden=true}

/* ---------- knop in de kopbalk ---------- */
(()=>{const top=document.getElementById('top'),ref=document.getElementById('progBtn');if(!top||!ref)return;const b=document.createElement('button');b.className='tbtn lr-knop';b.id='lerenBtn';
 b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/></svg><span class="lbl">Leren</span>';
 b.onclick=()=>LR.open?lerenSluit():lerenOpen();top.insertBefore(b,ref)})();
/* profiel gewijzigd: leeromgeving opnieuw tekenen */
{const o=curChanged;curChanged=function(){o.apply(this,arguments);if(LR.open){if(LR.par)lerenToon(LR.par);else lerenStart()}}}
