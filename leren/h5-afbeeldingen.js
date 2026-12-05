/* Afbeeldingen in de huisstijl (afbeeldingen/*.svg, kleuren: docs/kleurenkaart.md) voor H5.
   Vervangt de getekende figuren; labels wijzen naar punten in de afbeelding (p = [x,y] in de eigen maat van de afbeelding)
   en worden automatisch links/rechts (z:'l'/'r') of boven/onder (z:'t'/'b') netjes onder elkaar gezet. */
const AFBVB={'actine-myosine':[112,154,1550,610],gewricht:[424,0,660,1024],gewrichtstypen:[24,148,1730,688],hart:[60,128,866,1224],
 hersenen:[227,34,1044,947],oog:[188,48,1168,918],oor:[0,0,1536,1024],skelet:[176,24,672,1432],spijsvertering:[219,17,584,1477],
 zenuwcel:[20,17,1962,606],zenuwstelsel:[0,0,1199,1312],hormoonklieren:[94,32,919,1302],'spier-fibril':[25,216,1407,629],
 'hersenen-voor':[287,42,961,945],arm:[55,104,1599,616]};
const afbSrc=n=>(window.AFBDATA&&AFBDATA[n])||`afbeeldingen/${n}.svg`;
function Afb(o){const [ax,ay,aw,ah]=AFBVB[o.n],[cx,cy,cw,ch]=o.crop||[ax,ay,aw,ah];
 const W=1000,top=o.top||20;let s=(o.h||600)/ch;if(cw*s>(o.bw||600))s=(o.bw||600)/cw;
 const iw=cw*s,ih=ch*s,ix=(W-iw)/2,iy=top,X=x=>+(ix+(x-cx)*s).toFixed(1),Y=y=>+(iy+(y-cy)*s).toFixed(1);
 const lw=t=>t.length*7.4+16,G=30,labs=[];
 const zij={l:[],r:[],t:[],b:[]};
 (o.labels||[]).forEach(l=>{const L={t:l.t,x:X(l.p[0]),y:Y(l.p[1])};if(l.k)L.k=l.k;if(l.v)L.v=l.v;
  if(l.l){L.lx=X(l.l[0]);L.ly=Y(l.l[1]);L.c=1;labs.push(L);return}
  zij[l.z||(L.x<W/2?'l':'r')].push(L);labs.push(L)});
 const H0=iy+ih;
 // links/rechts: onder elkaar, minstens G uit elkaar, binnen de figuur
 [['l',ix-28],['r',ix+iw+28]].forEach(([k,lx])=>{const a=zij[k].sort((p,q)=>p.y-q.y);a.forEach((L,i)=>{L.lx=lx;if(k==='r')L.r=1;L.ly=Math.max(L.y,i?a[i-1].ly+G:14)});
  for(let i=a.length-1;i>=0;i--){const max=i===a.length-1?H0+6:a[i+1].ly-G;if(a[i].ly>max)a[i].ly=max}});
 // boven/onder: naast elkaar
 let extra=0;[['t',iy-22],['b',H0+26]].forEach(([k,ly])=>{const a=zij[k].sort((p,q)=>p.x-q.x);a.forEach((L,i)=>{L.c=1;L.ly=ly;L.lx=L.x;
  if(i){const m=a[i-1].lx+lw(a[i-1].t)/2+8+lw(L.t)/2;if(L.lx<m)L.lx=m}});if(k==='b'&&a.length)extra=40});
 const tx=(o.tx||[]).map(([t,x,y,c,st])=>`<text x="${X(x)}" y="${Y(y)}" class="${c||'t2'}"${st?` style="${st}"`:''}>${t}</text>`).join('');
 const hT=Math.ceil(Math.max(H0+(o.onder||16)+extra,...labs.map(l=>l.ly+16)));
 const img=o.crop?`<svg x="${ix}" y="${iy}" width="${iw}" height="${ih}" viewBox="${cx} ${cy} ${cw} ${ch}"><image href="${afbSrc(o.n)}" x="${ax}" y="${ay}" width="${aw}" height="${ah}"/></svg>`
  :`<image href="${afbSrc(o.n)}" x="${ix}" y="${iy}" width="${iw}" height="${ih}"/>`;
 const f={titel:o.titel,vb:`0 0 ${W} ${hT}`,bij:o.bij,svg:img+(o.g?`<g${o.g}>${tx}</g>`:tx),labels:labs};
 if(o.w3d)f.w3d=o.w3d;if(o.alleen)f.alleen=o.alleen;return f}

Object.assign(LP['5.1'].fig,{
skelet:Afb({n:'skelet',h:700,titel:'Het skelet van de mens (vooraanzicht)',w3d:'bewegingsstelsel',
 bij:'Schedel, romp (wervelkolom, ribben, borstbeen) en ledematen. De armen zitten met de schoudergordel aan de romp, de benen met het bekken. Lichtblauw: kraakbeen in de gewrichten.',
 labels:[{t:'schedel',p:[470,70]},{t:'sleutelbeen',p:[400,289]},{t:'schouderblad',p:[404,330]},{t:'opperarmbeen',p:[329,412]},
  {t:'spaakbeen',p:[278,621]},{t:'ellepijp',p:[303,621]},{t:'handwortelbeentjes',p:[258,715],v:['B','B2']},{t:'vingerkootjes',p:[228,808],v:['B','B2']},
  {t:'knieschijf',p:[434,995]},{t:'kuitbeen',p:[413,1159]},
  {t:'borstbeen',p:[512,382],z:'r'},{t:'ribben',k:'rib',p:[590,375]},{t:'wervelkolom',p:[512,547],z:'r'},{t:'bekken',p:[594,621]},
  {t:'dijbeen',p:[605,883]},{t:'scheenbeen',p:[579,1159]}]}),
gewricht:Afb({n:'gewricht',h:520,titel:'Bouw van een gewricht (doorsnede)',
 bij:'De bolle gewrichtskop past in de holle gewrichtskom. Kraakbeen (blauw) en gewrichtssmeer laten de botten soepel bewegen; kapsel en kapselbanden houden ze bij elkaar.',
 labels:[{t:'gewrichtskop',p:[754,300],z:'l'},{t:'kraakbeen',p:[644,469]},{t:'gewrichtssmeer',k:'gewrichtssmeer',p:[640,513]},{t:'gewrichtskom',p:[754,700],z:'l'},
  {t:'gewrichtskapsel',p:[1010,440]},{t:'kapselband',p:[1058,470]},{t:'gewrichtsholte',p:[900,513],v:['B','B2']}]}),
typen:Afb({n:'gewrichtstypen',bw:900,top:50,titel:'Kogelgewricht, scharniergewricht en draaigewricht',
 bij:'Links: een kogelgewricht (schouder, heup) kan alle kanten op. Midden: een scharniergewricht (elleboog, knie) buigt en strekt in één vlak. Rechts: bij een draaigewricht draait het ene bot om het andere (onderarm).',
 labels:[{t:'kogelgewricht',p:[176,353],l:[300,95]},{t:'scharniergewricht',p:[744,363],l:[880,95]}],
 tx:[['draaigewricht',1400,105,'t1 m'],['alle richtingen',300,860,'t2 m'],['één vlak: buigen en strekken',880,860,'t2 m'],['draaien om een as',1450,860,'t2 m']],onder:30})});

Object.assign(LP['5.2'].fig,{
kruisbrug:Afb({n:'actine-myosine',bw:740,top:30,titel:'De kruisbrugcyclus',
 bij:'1 binden (kruisbrug) · 2 krachtslag: ADP en Pi laten los, actine schuift naar het midden · 3 ATP bindt, de kop laat los · 4 ATP wordt gesplitst, de kop wordt opnieuw gespannen. Rood: actine, blauw: myosine.',
 labels:[{t:'kruisbrug',p:[440,209],l:[560,130]},{t:'actine',p:[269,183],z:'l'},{t:'myosine',p:[269,345],z:'l'}],
 tx:[['1 binden',150,420,'t1'],['2 krachtslag',1100,420,'t1'],['4 ATP → ADP + Pi: spannen',150,810,'t1'],['3 ATP bindt: loslaten',1100,810,'t1'],
  ['ADP+Pi',520,280,'t2'],['ADP+Pi',520,670,'t2'],['ATP',1420,670,'t2'],['Ca²⁺ aanwezig',800,470,'t3']],onder:40})});

Object.assign(LP['5.4'].fig,{
kanaal:Afb({n:'spijsvertering',crop:[219,17,584,960],h:640,titel:'Het verteringsstelsel',
 bij:'Het voedsel gaat van mond via slokdarm, maag, dunne darm en dikke darm naar de anus. Speekselklieren, lever (met galblaas) en alvleesklier maken verteringssappen.',
 labels:[{t:'mond',k:'verteringskanaal',p:[421,232]},{t:'speekselklier',p:[535,202]},{t:'slokdarm',p:[517,360],z:'l'},{t:'lever',p:[440,550]},
  {t:'galblaas',p:[447,602]},{t:'dikke darm',p:[407,742]},{t:'blindedarm',k:'dikke darm',p:[438,838],v:['B','B2','C']},{t:'anus',k:'endeldarm',p:[509,908],z:'l'},
  {t:'maag',p:[594,565]},{t:'twaalfvingerige darm',p:[469,642],z:'r',v:['B','B2','C']},{t:'alvleesklier',p:[560,648]},{t:'dunne darm',p:[530,765]},{t:'endeldarm',p:[509,868],z:'r'}]})});

Object.assign(LP['5.6'].fig,{
hartbuiten:Afb({n:'hart',h:600,titel:'Het hart van buiten (vooraanzicht)',
 bij:'Blauw: zuurstofarm bloed (rechterhelft). Rood: zuurstofrijk bloed (linkerhelft). Je kijkt tegen de voorkant van iemand aan: de rechterhelft van het hart zie je links. De kleppen zitten binnenin: die zie je in de schematische tekening hieronder.',
 labels:[{t:'holle ader',p:[282,306]},{t:'rechterboezem',k:'boezem',p:[224,672]},{t:'rechterkamer',k:'kamer',p:[301,951]},{t:'tussenschot',p:[436,1143],z:'l'},
  {t:'aorta',p:[580,354]},{t:'longslagader',p:[734,450]},{t:'longader',p:[868,585]},{t:'linkerboezem',k:'boezem',p:[734,633]},{t:'kransslagader',p:[637,903]},{t:'linkerkamer',k:'kamer',p:[734,1143]}]})});

Object.assign(LP['5.8'].fig,{
oog:Afb({n:'oog',h:460,titel:'Horizontale doorsnede van het oog',
 bij:'Licht komt van links door hoornvlies, pupil en lens en vormt een scherp beeld op het netvlies. In de gele vlek zie je het scherpst; bij de blinde vlek verlaat de oogzenuw het oog.',
 labels:[{t:'hoornvlies',p:[264,483]},{t:'regenboogvlies',p:[342,418]},{t:'pupil',p:[399,515]},{t:'lens',p:[509,560],z:'l'},{t:'straalvormig lichaam',p:[480,300],z:'l',v:['B','B2','C']},
  {t:'netvlies',p:[1088,444]},{t:'vaatvlies',p:[1124,400],v:['B','B2','C']},{t:'harde oogvlies',p:[1147,360],v:['B','B2','C']},{t:'gele vlek',p:[1079,540],v:['B','B2','C']},
  {t:'blinde vlek',p:[1088,599],v:['B','B2','C']},{t:'oogzenuw',p:[1242,605]},{t:'glasachtig lichaam',p:[830,700]}]}),
oor:Afb({n:'oor',h:420,bw:520,titel:'Bouw van het oor',
 bij:'Geluid gaat door de gehoorgang naar het trommelvlies. De gehoorbeentjes geven de trilling door aan het slakkenhuis. De halfcirkelvormige kanalen horen bij het evenwichtsorgaan.',
 labels:[{t:'oorschelp',p:[102,348]},{t:'gehoorgang',p:[461,570],z:'l'},{t:'trommelvlies',p:[683,570],z:'l'},{t:'gehoorbeentjes',k:'gehoorbeentje',p:[743,433],z:'l'},
  {t:'buis van Eustachius',p:[1024,809],z:'r'},{t:'ovaal venster',p:[973,518],v:['C']},{t:'halfcirkelvormige kanalen',k:'halfcirkelvormig kanaal',p:[1093,262]},{t:'slakkenhuis',p:[1127,570]},{t:'gehoorzenuw',p:[1366,459]}],
 tx:[['buitenoor',220,1010,'t2 m'],['middenoor',830,1010,'t2 m'],['binnenoor',1180,1010,'t2 m']],onder:30})});

Object.assign(LP['5.9'].fig,{
stelsel:Afb({n:'zenuwstelsel',h:640,titel:'Het zenuwstelsel',
 bij:'De hersenen en het ruggenmerg vormen samen het centraal zenuwstelsel. Zenuwen lopen naar alle delen van het lichaam.',
 labels:[{t:'hersenen',p:[620,93],z:'r'},{t:'ruggenmerg',p:[600,467],z:'r'},{t:'zenuw',p:[507,1074],z:'l'},{t:'centraal zenuwstelsel',p:[600,268],z:'l',v:['B','B2','C']}]}),
zenuwcel:Afb({n:'zenuwcel',bw:860,top:50,titel:'Bouw van een zenuwcel (bewegingszenuwcel)',
 bij:'Dendrieten vangen impulsen op; het cellichaam bevat de kern; de zenuwvezel (axon) voert de impuls af, omhuld door een myelineschede. Aan het eind liggen synapsen met een spier of een andere zenuwcel. Rechts: een stukje zenuwvezel uitvergroot.',
 labels:[{t:'dendriet',p:[100,235],z:'t',v:['B','B2','C']},{t:'uitloper',p:[100,235],z:'t',v:['A','A2']},{t:'cellichaam',p:[252,398],z:'b'},
  {t:'zenuwvezel',p:[1575,343],z:'t',v:['A','B','A2','B2']},{t:'axon',p:[1575,343],z:'t',v:['C']},{t:'myelineschede',p:[686,376],z:'b',v:['B','B2','C']},
  {t:'knoop van Ranvier',p:[762,376],z:'t',v:['C']},{t:'synaps',p:[1195,488],z:'b',v:['B','B2','C']}]}),
hersenen:Afb({n:'hersenen',h:440,titel:'De hersenen (zijaanzicht, links)',
 bij:'De grote hersenen met de sterk geplooide schors; daaronder achteraan de kleine hersenen; de hersenstam gaat over in het ruggenmerg.',
 alleen:{cvt:['C']},g:' class="cvt" style="font-weight:700"',
 tx:[['plannen',400,390,'t2','fill:#4a0f1c;font-weight:700;font-size:17px'],['motorisch',650,193,'t2','fill:#4a0f1c;font-weight:700;font-size:17px'],['gevoel',820,230,'t2','fill:#4a0f1c;font-weight:700;font-size:17px'],
  ['zien',1120,529,'t2','fill:#4a0f1c;font-weight:700;font-size:17px'],['horen',760,600,'t2','fill:#4a0f1c;font-weight:700;font-size:17px']],
 labels:[{t:'grote hersenen',p:[480,280],z:'l'},{t:'hersenstam',p:[783,761],z:'l'},{t:'kleine hersenen',p:[1038,796],z:'r'},{t:'ruggenmerg',p:[852,935],z:'r'}]})});

Object.assign(LP['5.2'].fig,{
arm:Afb({n:'arm',bw:600,top:20,titel:'Buigspier en strekspier in de arm',w3d:'armspieren',
 bij:'Links: buigen. De tweehoofdige armspier (buigspier) trekt samen (donkerrood) en de driehoofdige armspier (strekspier) is ontspannen (lichtrood). Rechts: strekken, andersom. Een spier kan alleen trekken, niet duwen.',
 labels:[{t:'tweehoofdige armspier',p:[359,472],z:'l'},{t:'driehoofdige armspier',p:[239,520],z:'l'},{t:'pees',p:[383,536],z:'l'},
  {t:'opperarmbeen',p:[279,424],z:'l',v:['B','B2','C']},{t:'gewricht',p:[351,624],z:'l',v:['B','B2','C']},
  {t:'tweehoofdige armspier',p:[1070,456],z:'r'},{t:'driehoofdige armspier',p:[950,504],z:'r'}],
 tx:[['buigen',420,740,'t1 m'],['strekken',1250,740,'t1 m']],onder:34}),
bouw:Afb({n:'spier-fibril',bw:860,top:46,titel:'Van spier tot spierfibril',w3d:'spier',alleen:{sc:['C']},
 bij:'Een spier bestaat uit spierbundels, een bundel uit spiervezels (lange cellen met veel kernen), en een vezel uit spierfibrillen met een streeppatroon.',
 labels:[{t:'pees',p:[138,258],z:'t'},{t:'spierschede',p:[447,413],z:'t'},{t:'spierbundel',p:[503,533],z:'t'},{t:'spiervezel',p:[813,518],z:'t'},
  {t:'spierfibril',p:[1263,518],z:'t',v:['B','B2','C']},{t:'spier',p:[109,638],z:'b'},{t:'kern',k:'spiervezel',p:[778,462],z:'b'}]})});

Object.assign(LP['5.10'].fig,{
klieren:Afb({n:'hormoonklieren',h:620,titel:'De hormoonklieren',
 bij:'De hormoonklieren (geel) liggen verspreid door het lichaam. Ze geven hun hormonen af aan het bloed. De nieren (donkerrood) zijn geen hormoonklier; de bijnieren liggen er bovenop.',
 labels:[{t:'hypothalamus',p:[526,202],z:'l',v:['C']},{t:'hypofyse',p:[512,239],z:'r'},{t:'schildklier',p:[328,459],z:'l'},{t:'bijnier',p:[287,639],z:'l'},
  {t:'nier',p:[273,680],z:'l'},{t:'alvleesklier',p:[333,689],z:'r'},{t:'zaadbal',k:'geslachtsklier',p:[315,845],z:'l'},{t:'eierstok',k:'geslachtsklier',p:[751,813],z:'r'}]})});

Object.assign(LP['5.9'].fig,{
hersenenvoor:Afb({n:'hersenen-voor',h:420,titel:'De hersenen (vooraanzicht)',
 bij:'Van voren zie je de twee hersenhelften met daartussen een diepe groef. Je kijkt iemand aan: de rechterhersenhelft zie je links. Onderaan de kleine hersenen en de hersenstam.',
 labels:[{t:'rechterhersenhelft',k:'grote hersenen',p:[500,400]},{t:'kleine hersenen',p:[560,820],z:'l'},
  {t:'linkerhersenhelft',k:'grote hersenen',p:[1000,400]},{t:'hersenstam',p:[760,820],z:'r'}]})});
