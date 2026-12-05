// Maakt biosphere-voorbeeld.html: de losse site (zoals tools/maak-los.mjs) die meteen een paragraaf van 'Leren' opent,
// met een balk onderin om per niveau en leerjaar te kijken (en naar andere paragrafen van hetzelfde hoofdstuk te gaan).
// Gebruik: node tools/maak-voorbeeld.mjs 1.1 [niveau] [leerjaar]     bijv. node tools/maak-voorbeeld.mjs 1.3 kader 3
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [par = '2.1', niv = 'havo', jaar = '1'] = process.argv.slice(2);
const b = new URL('../', import.meta.url);
let html = readFileSync(new URL('index.html', b), 'utf8');
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (m, f) => /^https?:/.test(f) ? m : `<style>\n${readFileSync(new URL(f, b), 'utf8')}</style>`);
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, f) => /^https?:/.test(f) ? m : `<script>\n${readFileSync(new URL(f, b), 'utf8').replace(/<\/script/g, '<\\/script')}</script>`);
// afbeeldingen (afbeeldingen/*.svg) in het bestand zelf zetten
html = html.replace('<script>', '<script>window.AFBDATA=' + JSON.stringify(Object.fromEntries(readdirSync(new URL('afbeeldingen/', b)).filter(f => f.endsWith('.svg')).map(f => [f.slice(0, -4), 'data:image/svg+xml;base64,' + readFileSync(new URL('afbeeldingen/' + f, b)).toString('base64')]))) + ';\n');
const voorbeeld = `<style>
#vbBar{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#0b1722ee;border-top:2px solid #2fd0c8;color:#e8f0f6;font:14px system-ui,sans-serif;padding:8px 12px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}
#vbBar b{color:#2fd0c8}#vbBar .g{display:flex;gap:4px;flex-wrap:wrap;align-items:center}#vbBar button{background:#13263a;color:#e8f0f6;border:1px solid #2b4a62;border-radius:8px;padding:4px 9px;cursor:pointer;font:inherit}
#vbBar button.on{background:#2fd0c8;color:#06121b;border-color:#2fd0c8;font-weight:700}#vbBar button:disabled{opacity:.35;cursor:default}#vbBar .v{color:#f2bf55}
#lrMain{padding-bottom:140px!important}
</style>
<script>
(()=>{const VB={par:${JSON.stringify(par)},niv:${JSON.stringify(niv)},jaar:${+jaar}};
 const og=store.get.bind(store);store.get=async k=>k==='profile'?{niv:VB.niv,jaar:VB.jaar}:k==='leren'?null:og(k);
 const zet=()=>{S.prof={niv:VB.niv,jaar:VB.jaar};const m=document.getElementById('modal');if(m)m.hidden=true;try{profLbl()}catch(e){}try{curChanged()}catch(e){}
  if(!LR.open)lerenOpen(VB.par);else lerenToon(VB.par);bar()};
 const bar=()=>{let e=document.getElementById('vbBar');if(!e){e=document.createElement('div');e.id='vbBar';document.body.appendChild(e)}
  const p=lerenPar(VB.par),h=lerenHfd(VB.par),s=lerenStand(p);
  const vt=s.st==='ok'?'variant '+s.v+' ('+LVNAAM[s.v]+')':s.st==='later'?'komt in leerjaar '+s.y:'niet voor dit niveau';
  e.innerHTML='<span><b>Voorbeeld</b> '+p[0]+' '+p[1]+' · <span class="v">'+vt+'</span></span>'
   +'<span class="g">Niveau: '+Object.keys(NIV).map(n=>'<button data-n="'+n+'" class="'+(n===VB.niv?'on':'')+'">'+n+'</button>').join('')+'</span>'
   +'<span class="g">Leerjaar: '+[1,2,3,4,5,6].map(j=>'<button data-j="'+j+'" class="'+(j===VB.jaar?'on':'')+'"'+(j>NIV[VB.niv].y?' disabled':'')+'>'+j+'</button>').join('')+'</span>'
   +'<span class="g">Paragraaf: '+h.p.map(q=>'<button data-p2="'+q[0]+'" class="'+(q[0]===VB.par?'on':'')+'" title="'+q[1]+'">'+q[0]+'</button>').join('')+'</span>';
  e.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>{VB.niv=x.dataset.n;if(VB.jaar>NIV[VB.niv].y)VB.jaar=NIV[VB.niv].y;zet()});
  e.querySelectorAll('[data-j]').forEach(x=>x.onclick=()=>{VB.jaar=+x.dataset.j;zet()});
  e.querySelectorAll('[data-p2]').forEach(x=>x.onclick=()=>{VB.par=x.dataset.p2;zet()})};
 {const o=lerenToon;lerenToon=function(id){if(lerenPar(id))VB.par=id;o.apply(this,arguments);bar()}}
 zet();setTimeout(zet,1500)})();
</script>`;
html = html.replace(/<\/body>/, voorbeeld + '\n</body>');
writeFileSync(new URL('biosphere-voorbeeld.html', b), html);
console.log(`biosphere-voorbeeld.html (${par}, ${niv} ${jaar}): ${(html.length / 1024).toFixed(0)} kB`);
