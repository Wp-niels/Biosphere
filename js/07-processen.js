/* BioSphere – Processen en animaties (procList) */
const PR={};
const procOf=()=>{const p=cur&&cur.procs&&ok(S.topic)?cur.procs[S.topic]:null;return p&&(!p.when||p.when())?p:null};
function procSteps(p){return p.steps()}
function chapRange(st,k){if(st[k].ci===undefined)return[0,st.length-1];let a=k,b=k;while(a>0&&st[a-1].ci===st[k].ci)a--;while(b<st.length-1&&st[b+1].ci===st[k].ci)b++;return[a,b]}
function procStep(p,T){const st=procSteps(p);let k=0;st.forEach((s,i)=>{if(T>=s.a-1e-6)k=i});return k}
function procReset(force){const p=procOf();const was=document.body.classList.contains('proc');document.body.classList.toggle('proc',!!p);if(was!==!!p)setTimeout(resize,0);if(!p){$('#proc').hidden=true;if(cur)$('#legend').innerHTML=cur.legend||'';if(cur&&cur.procs&&PR.world===S.world&&PR.topic){for(const k in cur.procs)cur.procs[k].run(0);PR.topic=null;dirty=true}return}
 if(force||PR.topic!==S.topic||PR.world!==S.world){if(cur.procs)for(const k in cur.procs)if(k!==S.topic){cur.procs[k].run(0)}PR.topic=S.topic;PR.world=S.world;S.pt=0;S.pplay=!reduce;p.run(0);p.lastT=0;
  if(innerWidth>760)setTimeout(()=>{resize();const f=cur&&cur.focus[S.topic];if(!f)return;const pn=$('#panel'),av=$('#stage').clientWidth-(pn.classList.contains('closed')?$('#proc').offsetWidth+16:pn.offsetWidth+16);fly(f[0],f[1]*Math.min(1.7,Math.max(1,560/Math.max(av,200))),500,cur.view&&cur.view[S.topic])},40)}
 $('#proc').hidden=false;$('#prT').textContent=TOP[S.topic].name;$('#legend').innerHTML=(cur.legends&&cur.legends[S.topic])||cur.legend||'';
 PR.ci=undefined;PR.cam=undefined;updPlayer(true)}
function updPlayer(force){const p=procOf();if(!p)return;const st=procSteps(p),k=procStep(p,S.pt),s=st[k],end=st[st.length-1].b;
 if(force||PR.k!==k){PR.k=k;const r=chapRange(st,k);$('#prN').textContent=`Stap ${k-r[0]+1} van ${r[1]-r[0]+1}`;$('#prT').textContent=s.h||TOP[S.topic].name;$('#prX').textContent=s.x[tierOf(S.topic)===1?0:1];if(PR.ci!==s.ci||force){const first=PR.ci===undefined;const chg=PR.ci!==s.ci;PR.ci=s.ci;$('#prBar').innerHTML=st.slice(r[0],r[1]+1).map((q,j)=>`<button data-s="${r[0]+j}" aria-label="Stap ${j+1}"><i></i></button>`).join('');$('#legend').innerHTML=(cur.legends&&cur.legends[S.topic])||cur.legend||'';}if(s.cam&&PR.cam!==s.cam){const first=PR.cam===undefined;PR.cam=s.cam;if(!first){const pn=$('#panel'),av=$('#stage').clientWidth-(pn.classList.contains('closed')?$('#proc').offsetWidth+16:pn.offsetWidth+16);fly(s.cam[0],s.cam[1]*(innerWidth>760?Math.min(1.7,Math.max(1,560/Math.max(av,200))):1),750,s.cam[2])}}document.querySelectorAll('.steps li').forEach((li,i)=>li.classList.toggle('on',i===k))}
 $('#prBar').querySelectorAll('button').forEach(b=>{const i=+b.dataset.s,t=st[i];if(!t)return;b.querySelector('i').style.width=(100*c01((S.pt-t.a)/(t.b-t.a)))+'%';b.classList.toggle('on',i===k)});
 const done=S.pt>=end-1e-3;$('#prPlay').innerHTML=S.pplay?'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>':done?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>':'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>';
 $('#prPlay').setAttribute('aria-label',S.pplay?'Pauzeer':done?'Opnieuw afspelen':'Afspelen')}
function procSeek(k,play){const p=procOf();if(!p)return;const st=procSteps(p);k=Math.max(0,Math.min(st.length-1,k));S.pt=st[k].a+1e-4;if(play!==undefined)S.pplay=play;PR.k=-1;p.run(S.pt);p.lastT=S.pt;dirty=true;updPlayer(true)}
let lastNow=0;
function procTick(now){const dt=Math.min(.1,(now-(lastNow||now))/1000);lastNow=now;const p=procOf();if(!p)return false;const st=procSteps(p),end=st[st.length-1].b;
 if(S.pplay){const r=chapRange(st,procStep(p,S.pt)),ce=st[r[1]].b-1e-4;S.pt=Math.min(ce,S.pt+dt/(S.pslow?6.4:3.4));if(S.pt>=ce)S.pplay=false;updPlayer()}
 if(p.lastT!==S.pt){p.run(S.pt);p.lastT=S.pt;return true}return false}
$('#prPlay').onclick=()=>{const p=procOf();if(!p)return;const st=procSteps(p),k=procStep(p,S.pt),r=chapRange(st,k);if(!S.pplay&&S.pt>=st[r[1]].b-2e-3){procSeek(r[1]<st.length-1?r[1]+1:(st[k].ci===undefined?0:r[0]),true);return}S.pplay=!S.pplay;updPlayer()};
$('#prPrev').onclick=()=>{const p=procOf();if(!p)return;const k=procStep(p,S.pt);const st=procSteps(p);procSeek(S.pt-st[k].a>.35?k:k-1,false)};
$('#prNext').onclick=()=>{const p=procOf();if(!p)return;procSeek(procStep(p,S.pt)+1,false)};
$('#prSlow').onclick=e=>{S.pslow=!S.pslow;e.currentTarget.setAttribute('aria-pressed',S.pslow)};
$('#prBar').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)procSeek(+b.dataset.s,true)});
function procList(id){const t=TOP[id];if(!t||!['membraan','replicatie','eiwit','plant','chloro','foto','blad','spiercel','arm','bestuiving','bevruchting','kieming'].includes(t.world))return'';if(!R)return'';const w=W[t.world]||(W[t.world]=BUILD(t.world));const p=w.procs&&w.procs[id];if(!p||(p.when&&!p.when()))return'';const tr=tierOf(id);
 let h='<h3>Het proces stap voor stap</h3>',pv;procSteps(p).forEach((s,i)=>{if(i===0||s.h!==pv){if(i)h+='</ol>';if(s.h)h+=`<h4 class="chap">${s.h}</h4>`;h+='<ol class="steps">';pv=s.h}h+=`<li><button data-step="${i}"><span>${s.x[tr===1?0:1]}</span><small>Bekijk in 3D ›</small></button></li>`});return h+'</ol>'}

/* ---------- gedeeld model van een overlangs doorgesneden bladgroenkorrel (bouw) ---------- */
