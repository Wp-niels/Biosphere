/* BioSphere – Hulpfuncties en het menu (LEVELS) */
const $=s=>document.querySelector(s);
const P=(...a)=>a.map(x=>`<p>${x}</p>`).join('');
const UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const T=w=>`<span class="term">${w}</span>`;

/* ---------- organisatieniveaus ---------- */
/* menu in blokken (g); item = [naam, onderwerp, binnenkort, {k:'p'|'d' (plant / mens & dier), i: inspringen, h: tussenkopje, n: notitie}] */
const LVGROUP={leven:'Leven op aarde',binnen:'Binnen een organisme',klein:'Kleinste bouwstenen',proc:'Processen'};
const LEVELS=[
 {id:'biosfeer',g:'leven',n:'Biosfeer',c:'#3a8fd8',it:[['Aarde','aarde'],['Tropisch regenwoud (Amazone)','amazone',0,{i:1}],['Savanne (Serengeti)','serengeti',0,{i:1}],['Koraalrif (Great Barrier Reef)','koraalrif',0,{i:1}],['Loofbos en zoetwaterplas (Veluwe)','veluwe',0,{i:1}],['Noordpoolgebied','noordpool',0,{i:1}],['Stedelijk gebied (Eindhoven)','eindhoven',0,{i:1}]]},
 {id:'ecosystemen',g:'leven',n:'Ecosystemen',c:'#2fae6a',it:[['Ven',null,1],['Hooiland',null,1],['Regenwoud (Amazone)','regenwoud'],['Koraalrif (Great Barrier Reef)','rif']]},
 {id:'levensgemeenschappen',g:'leven',n:'Levensgemeenschappen',c:'#5bb85c',it:[['Dezelfde plekken, zonder abiotische factoren',null,0,{n:1}],['Ven',null,1],['Hooiland',null,1],['Regenwoud',null,1],['Oceaan',null,1]]},
 {id:'populaties',g:'leven',n:'Populaties',c:'#e59a45',it:[['Kudde schapen',null,1],['Mierenkolonie',null,1]]},
 {id:'organismen',g:'leven',n:'Organismen',c:'#c9884a',it:[]},
 {id:'orgaanstelsels',g:'binnen',n:'Orgaanstelsels',c:'#e0505a',it:[]},
 {id:'organen',g:'binnen',n:'Organen',c:'#6cc04a',it:[['Blad','bladorgaan',0,{k:'p'}],['Bloem ▸','bloem',0,{k:'p'}],['Meeldraad','meeldraad',0,{k:'p',i:1}],['Helmknop','helmknop',0,{k:'p',i:1}],['Stamper','stamper',0,{k:'p',i:1}],['Vruchtbeginsel','vruchtbeginsel',0,{k:'p',i:1}],['Zaadbeginsel','zaadbeginsel',0,{k:'p',i:1}],['Vrucht (peul)','vrucht',0,{k:'p'}],['Zaad (boon)','zaad',0,{k:'p'}],
  ['Spier (skeletspier)','spier',0,{k:'d'}],['Bot (pijpbeen)','bot',0,{k:'d'}],['Hersenen',null,1,{k:'d'}]]},
 {id:'weefsels',g:'binnen',n:'Weefsels',c:'#9a7be0',it:[['Bladmoes','bladmoes',0,{k:'p'}],['Opperhuid met huidmondjes','huidmondje',0,{k:'p'}],['Spierweefsel','spierweefsel',0,{k:'d'}],['Beenweefsel','botweefsel',0,{k:'d'}],['Kraakbeen','kraakbeen',0,{k:'d'}]]},
 {id:'cellen',g:'binnen',n:'Cellen',c:'#7d6ff0',it:[['Dierlijke cel','cel',0,{k:'d'}],['Plantencel','plantencel',0,{k:'p'}],['Spiercel','spiercel',0,{k:'d'}],['Bacterie','bacterie']]},
 {id:'organellen',g:'binnen',n:'Celonderdelen',c:'#f08a4b',it:[['Celmembraan','celmembraan'],['Cytoplasma','cytoplasma'],['Celkern','celkern'],['Mitochondrium','mitochondrion'],['Ribosomen','ribosoom'],['Endoplasmatisch reticulum (ER)','er'],['Golgi-systeem','golgi'],['Alleen bij planten',null,0,{k:'p',h:1}],['Celwand','celwand',0,{k:'p'}],['Vacuole','vacuole',0,{k:'p'}],['Bladgroenkorrels','bladgroenkorrel',0,{k:'p'}],['Bladgroenkorrel van dichtbij','chloroplast',0,{k:'p',i:1}],['Plastiden','plastiden',0,{k:'p'}]]},
 {id:'moleculen',g:'klein',n:'Moleculen',c:'#2fd0c8',it:[['Erfelijk materiaal ▸',null,0,{h:1,hi:1}],['Chromosoom','chromosoom',0,{i:1}],['Gen','gen',0,{i:1}],['Nucleosoom','nucleosoom',0,{i:1}],['DNA','dna',0,{i:1}],['Basenpaar','basenparen',0,{i:1}],['Nucleotide','nucleotide',0,{i:1}],['Plasmide (bacterie)','plasmide',0,{i:1}],['Fosfolipiden','membraan'],['Water','water'],['CO₂',null,1],['Ureum',null,1]]},
 {id:'atomen',g:'klein',n:'Atomen',c:'#e5484d',it:[['Zuurstof (O)','zuurstof'],['Waterstof (H)','waterstof'],['Koolstof (C)','koolstof'],['Stikstof (N)','stikstof'],['Fosfor (P)','fosfor'],['Silicium (Si)','silicium']]},
 {id:'processen',g:'proc',n:'Processen',c:'#f5c542',it:[['Transport',null,0,{h:1}],['Diffusie','diffusie'],['Osmose','osmose'],['Turgor en plasmolyse','plasmolyse'],['Actief transport','actief'],['Endo- en exocytose','exocytose'],
  ['Energie',null,0,{h:1}],['Fotosynthese','fotosynthese'],['Celademhaling',null,1],
  ['Erfelijkheid en eiwitten',null,0,{h:1}],['DNA-replicatie','replicatie'],['Eiwitsynthese','eiwitsynthese'],['ER en Golgi-systeem',null,1],
  ['Voortplanting bloemplant',null,0,{h:1}],['Bestuiving','bestuiving'],['Bevruchting','bevruchting'],['Kieming','kieming']]}
];
const LVNAME=Object.fromEntries(LEVELS.map(l=>[l.id,l.n]));

/* ---------- lesinhoud (3 niveaus: 1 eenvoudig, 2 standaard, 3 verdiepend) ---------- */
