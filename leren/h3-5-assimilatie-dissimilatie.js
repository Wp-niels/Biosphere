/* BioSphere Leren – 3.5 Opbouw en afbraak: assimilatie, dissimilatie, ATP. Alleen variant C (havo/vwo 5).
   Rode draad: een kiemende boon wordt eerst lichter en pas later zwaarder. Opbouw en afbraak in één organisme.
   Overlap: autotroof/heterotroof in 3.1; fotosynthese (koolstofassimilatie) in 3.2; dissimilatie aeroob/anaeroob in 3.3;
   enzymen en regulatie in 3.4; lichtreacties, Calvincyclus en ademhalingsketen in detail in 3.6 (vwo); actief transport in 2.5;
   stikstofkringloop in 7.3; voedingsstoffen in 5.3. */
{
LP['3.5']={
fig:{},
begr:{
 'stofwisseling':'Alle chemische processen in een organisme samen: assimilatie en dissimilatie. Ook wel metabolisme.',
 'assimilatie':'Opbouw van organische stoffen uit kleinere moleculen. Kost energie (ATP). Ook wel anabolisme.',
 'dissimilatie':'Afbraak van organische stoffen, waarbij energie vrijkomt (deels vastgelegd in ATP). Ook wel katabolisme.',
 'koolstofassimilatie':'Vastleggen van koolstof uit CO₂ in organische stoffen: fotosynthese of chemosynthese. Alleen bij autotrofe organismen.',
 'voortgezette assimilatie':'Het maken van andere organische stoffen (zetmeel, cellulose, glycogeen, vetten, eiwitten, nucleïnezuren) uit glucose en andere bouwstenen.',
 'fotosynthese':'Koolstofassimilatie met lichtenergie: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.',
 'chemosynthese':'Koolstofassimilatie met energie uit de oxidatie van anorganische stoffen (bijv. ammonium, waterstofsulfide), door sommige bacteriën.',
 'autotroof':'Organisme dat zijn organische stoffen maakt uit anorganische stoffen (CO₂) via koolstofassimilatie.',
 'heterotroof':'Organisme dat organische stoffen uit voedsel moet halen; doet wel voortgezette assimilatie, geen koolstofassimilatie.',
 'ATP':'Adenosinetrifosfaat: energiedrager in alle cellen, opgebouwd uit adenine, ribose en drie fosfaatgroepen. ATP → ADP + Pᵢ levert energie.',
 'ADP':'Adenosinedifosfaat: ATP met één fosfaatgroep minder. Wordt bij dissimilatie weer omgezet in ATP.',
 'energiedrager':'Molecuul dat energie tijdelijk vasthoudt en naar een andere reactie brengt, zoals ATP, NADH en NADPH.',
 'NADH':'Drager van waterstof (elektronen) uit de dissimilatie; geeft die af aan de ademhalingsketen.',
 'NADPH':'Drager van waterstof (elektronen) uit de lichtreacties; levert die voor assimilatie, zoals in de Calvincyclus.',
 'glycogeen':'Reservestof bij dieren en schimmels, opgebouwd uit glucose; opgeslagen in lever en spieren.',
 'zetmeel':'Reservestof bij planten, opgebouwd uit glucose.',
 'cellulose':'Bouwstof van de celwand van planten, opgebouwd uit glucose.',
 'aminozuur':'Bouwsteen van eiwitten; bevat stikstof (N).',
 'nitraat':'Stikstofverbinding (NO₃⁻) die planten uit de bodem opnemen om aminozuren te maken.',
 'droge massa':'Massa van een organisme zonder water; maat voor de hoeveelheid organische stof.',
 'gekoppelde reacties':'Een energieleverende reactie (zoals ATP → ADP + Pᵢ) drijft een energievragende reactie aan.'},
C:{min:40,
 voorkennis:`<p>Je kent fotosynthese (${Rf('3.2')}) en dissimilatie, aeroob en anaeroob (${Rf('3.3')}). Je weet dat enzymen alle reacties in de cel versnellen (${Rf('3.4')}) en dat organismen autotroof of heterotroof zijn (${Rf('3.1')}). In deze paragraaf zet je dit alles in één schema: opbouw en afbraak, gekoppeld door ATP.</p>`,
 doelen:['Je kunt stofwisseling beschrijven als het geheel van assimilatie en dissimilatie, en voorbeelden van beide geven.','Je kunt koolstofassimilatie (fotosynthese, chemosynthese) en voortgezette assimilatie onderscheiden, bij autotrofe en heterotrofe organismen.','Je kunt de bouw en functie van ATP beschrijven en uitleggen hoe ATP dissimilatie en assimilatie (en ander celwerk) aan elkaar koppelt.','Je kunt veranderingen in (droge) massa van een organisme verklaren met de verhouding tussen assimilatie en dissimilatie.'],
 waarom:`<p>Een boon die kiemt, wordt eerst lichter. Een sporter die traint, bouwt spieren op én verbrandt meer. Een boom legt in de zomer koolstof vast en verliest in de winter gewicht. Steeds gaat het om de balans tussen opbouw en afbraak. ATP is daarbij de ‘munteenheid’ van de cel: wie dat begrijpt, kan elk stofwisselingsproces in de biologie plaatsen.</p>`,
 uitleg:[
  `<h2>Een boon die eerst lichter wordt</h2>`,
  St('e',`<p>Een kiemende boon verliest de eerste dagen ${Bg('droge massa')}: hij breekt reservestoffen af (${Bg('dissimilatie')}) voor energie en bouwstenen. Pas als de eerste bladeren fotosynthese doen, gaat de opbouw (${Bg('assimilatie')}) sneller dan de afbraak en neemt de droge massa toe.</p>`),
  St('sv',`<p>Een proef: je laat honderd bonen kiemen. Elke paar dagen droog je er tien in een oven en weeg je ze. Zo meet je de ${Bg('droge massa')}: de hoeveelheid organische stof zonder water.</p><p>De eerste dagen <b>daalt</b> de droge massa, al groeit het kiemplantje wel. Het plantje breekt zetmeel en eiwitten uit de zaadlobben af. Een deel wordt verbrand voor energie (${Bg('dissimilatie')}): dat verdwijnt als CO₂ en water. Een ander deel wordt gebruikt om nieuwe cellen te bouwen (${Bg('assimilatie')}). Netto gaat er organische stof verloren. Na een week of twee vormt het plantje groene bladeren en begint het met fotosynthese. Zodra de opbouw groter is dan de afbraak, <b>stijgt</b> de droge massa.</p>`),
  {fig:'kieming'},
  `<h2>Stofwisseling: opbouw en afbraak</h2>`,
  St('e',`<p>${Bg('stofwisseling')} = ${Bg('assimilatie')} (opbouw, kost energie) + ${Bg('dissimilatie')} (afbraak, levert energie). De twee zijn gekoppeld via ${Bg('ATP')}.</p>`),
  St('sv',`<p>Alle chemische reacties in een organisme samen heten de ${Bg('stofwisseling')} of het metabolisme. Je verdeelt ze in twee groepen:</p><ul><li><b>${Bg('assimilatie')}</b> (anabolisme): de opbouw van grote, energierijke organische moleculen uit kleinere moleculen. Assimilatie <b>kost</b> energie. Voorbeelden: fotosynthese, de synthese van eiwitten, DNA, glycogeen en vetten.</li><li><b>${Bg('dissimilatie')}</b> (katabolisme): de afbraak van organische moleculen tot kleinere moleculen. Dissimilatie <b>levert</b> energie. Voorbeelden: aerobe en anaerobe dissimilatie van glucose en vetzuren (${Rf('3.3')}).</li></ul><p>Vertering is geen dissimilatie in deze zin: daarbij worden grote moleculen buiten de cellen (in het darmkanaal) gesplitst, zonder dat de cel er energie uit haalt (${Rf('5.4')}).</p>`),
  {fig:'schema'},
  `<h2>Twee soorten assimilatie</h2>`,
  St('e',`<ul><li>${Bg('koolstofassimilatie')}: anorganisch CO₂ → organische stof. Via ${Bg('fotosynthese')} (licht) of ${Bg('chemosynthese')} (energie uit anorganische stoffen). Alleen bij ${Bg('autotroof','autotroof')}e organismen.</li><li>${Bg('voortgezette assimilatie')}: uit glucose en andere bouwstenen maken organismen alle andere organische stoffen. Dat doen alle organismen, ook ${Bg('heterotroof')}e.</li></ul>`),
  St('sv',`<p><b>${Bg('koolstofassimilatie')}</b> is het vastleggen van koolstof uit CO₂ in organische stof. Dat kunnen alleen ${Bg('autotrofe','autotroof')} organismen. Planten, algen en cyanobacteriën gebruiken lichtenergie: ${Bg('fotosynthese')} (${Rf('3.2')}). Sommige bacteriën gebruiken energie uit de oxidatie van anorganische stoffen, zoals ammonium of waterstofsulfide: ${Bg('chemosynthese')}. Nitrificerende bacteriën in de bodem doen dat (${Rf('7.3')}).</p><p><b>${Bg('voortgezette assimilatie')}</b> is het maken van alle andere organische stoffen uit glucose en andere bouwstenen. Dat doet elk organisme:</p><table class="lr-tab"><tr><th>Wat wordt gemaakt?</th><th>Uit</th><th>Extra nodig</th></tr><tr><td>zetmeel (plant), glycogeen (dier, schimmel)</td><td>glucose</td><td>ATP</td></tr><tr><td>cellulose (celwand)</td><td>glucose</td><td>ATP</td></tr><tr><td>vetten</td><td>glycerol + vetzuren (gemaakt uit glucose)</td><td>ATP</td></tr><tr><td>aminozuren, eiwitten</td><td>glucose-afbraakproducten + stikstof</td><td>planten: ${Bg('nitraat')} of ammonium; ATP</td></tr><tr><td>DNA, RNA, ATP</td><td>suikers, basen, fosfaat</td><td>N en P; ATP</td></tr></table><p>Een ${Bg('heterotroof')} organisme doet geen koolstofassimilatie. Het haalt de bouwstenen uit zijn voedsel (glucose, aminozuren, vetzuren) en bouwt daar met voortgezette assimilatie zijn eigen stoffen van. Jouw spiereiwit is opgebouwd uit aminozuren uit je eten, maar het is wel jóúw eiwit, gemaakt volgens jouw DNA (${Rf('6.9')}).</p>`),
  `<h2>ATP: de energiemunt van de cel</h2>`,
  St('e',`<p>${Bg('ATP')} = adenine + ribose + drie fosfaatgroepen. ATP → ${Bg('ADP')} + Pᵢ + energie. Dissimilatie maakt ATP uit ADP + Pᵢ; assimilatie, actief transport en spiercontractie gebruiken ATP. ATP is een ${Bg('energiedrager')}, geen opslagstof.</p>`),
  St('sv',`<p>Bij dissimilatie komt energie vrij; bij assimilatie is energie nodig. De cel koppelt die twee met een ${Bg('energiedrager')}: ${Bg('ATP')} (adenosinetrifosfaat). ATP bestaat uit de base adenine, de suiker ribose en een keten van <b>drie fosfaatgroepen</b>.</p><ul><li>Wordt de laatste fosfaatgroep afgesplitst, dan ontstaat ${Bg('ADP')} (adenosinedifosfaat) en een los fosfaat (Pᵢ). Daarbij komt energie vrij die de cel kan gebruiken.</li><li>Bij dissimilatie (en in planten ook bij de lichtreacties) wordt ADP + Pᵢ weer omgezet in ATP. Dat kost energie.</li></ul><p>ATP is dus een oplaadbare batterij. De energie uit ATP wordt gebruikt voor assimilatie, maar ook voor ${Rf('2.5','actief transport')} door membranen, spiercontractie, het doorgeven van impulsen en celdeling. Een reactie die energie kost, wordt aangedreven doordat de cel haar koppelt aan de afbraak van ATP: ${Bg('gekoppelde reacties')}.</p><p>ATP is geen opslagstof: een cel heeft maar een paar seconden voorraad. Een mens maakt en gebruikt per dag ongeveer zijn eigen lichaamsgewicht aan ATP; elk ATP-molecuul wordt dus vele honderden keren per dag opnieuw opgeladen. Voor de lange termijn slaan organismen energie op in ${Bg('glycogeen')}, ${Bg('zetmeel')} en vet.</p>`),
  {fig:'atp'},
  St('sv',`<h2>Andere energiedragers</h2><p>Behalve ATP gebruikt de cel dragers van waterstof (elektronen). ${Bg('NADH')} neemt bij de dissimilatie waterstof op en levert die aan de ademhalingsketen, waar de meeste ATP wordt gemaakt (${Rf('3.3')}). ${Bg('NADPH')} wordt in de lichtreacties van de fotosynthese gevormd en levert waterstof voor assimilatie, zoals het vastleggen van CO₂ in de Calvincyclus (${Rf('3.2')}). Vuistregel: NADH hoort bij afbraak, NADPH bij opbouw.</p>`),
  `<h2>Groei, vasten en energiebalans</h2>`,
  St('e',`<p>Assimilatie &gt; dissimilatie: de droge massa neemt toe (groei). Dissimilatie &gt; assimilatie: de droge massa neemt af (kieming, vasten, winter).</p>`),
  St('sv',`<p>Of een organisme in droge massa toeneemt, hangt af van de balans:</p><ul><li><b>Assimilatie &gt; dissimilatie</b>: er komt organische stof bij. Een groeiend kind, een plant in de zomer, een sporter die spiermassa opbouwt.</li><li><b>Dissimilatie &gt; assimilatie</b>: organische stof verdwijnt (als CO₂, water en, bij eiwitten, ureum). Een kiemend zaad, een plant in het donker, iemand die vast of ziek is, een egel in winterslaap.</li></ul><p>Bij een plant meet je dit als netto fotosynthese (${Rf('3.2')}). Op ecosysteemniveau bepaalt deze balans hoeveel energie en biomassa er beschikbaar is voor consumenten (${Rf('7.3')}).</p>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: is het assimilatie of dissimilatie?</b> Kijk naar de moleculen. Worden kleine moleculen tot grotere samengevoegd (glucose → glycogeen, aminozuren → eiwit, CO₂ → glucose)? Dan is het assimilatie en is er ATP (of NADPH) nodig. Worden grote moleculen in de cel afgebroken met energiewinst (glucose → CO₂ + H₂O, vetzuren → CO₂ + H₂O)? Dan is het dissimilatie. Let op: de afbraak van glycogeen tot glucose in de lever is een afbraakreactie, maar levert zelf nog geen ATP; de glucose wordt pas daarna gedissimileerd.</div>`),
  {v:1,html:`<div class="lr-box lr-vwo"><h3>Vwo: exergoon en endergoon</h3><p>Een reactie waarbij energie vrijkomt, is <b>exergoon</b>; een reactie die energie vraagt, is <b>endergoon</b>. Een endergone reactie verloopt alleen als ze gekoppeld is aan een exergone reactie die meer energie levert. In de cel gebeurt dat meestal doordat een enzym een fosfaatgroep van ATP overdraagt op het substraat (fosforylering). Het gefosforyleerde substraat is energierijker en reageert daardoor wel. Zo bouwt de cel bijvoorbeeld glucose om tot glucosefosfaat, de eerste stap van zowel de glycolyse als de glycogeensynthese. De afbraak van ATP tot ADP + Pᵢ levert onder cellulaire omstandigheden ongeveer 50 kJ per mol.</p></div>`}],
 voorbeelden:[`<p><b>Krachttraining.</b> Na een zware training worden in de spiercellen meer eiwitten opgebouwd (assimilatie), mits er genoeg aminozuren en energie zijn. Tijdens de training zelf overheerst juist de dissimilatie: glycogeen en vetzuren worden afgebroken voor ATP. Spiergroei vindt dus vooral plaats in de rustperiode ná de training.</p>`,
  St('sv',`<p><b>Hete bronnen op de zeebodem.</b> Rond ‘black smokers’ leven bacteriën die met chemosynthese koolstof vastleggen, met energie uit waterstofsulfide. Kokerwormen van twee meter lang hebben die bacteriën in hun lichaam en leven van hun assimilatieproducten. Een ecosysteem zonder zonlicht.</p>`)],
 verdieping:[`<p>Waarom ATP en niet glucose als directe energiebron? Bij de afbraak van één glucosemolecuul komt in één keer veel te veel energie vrij voor één reactie: de rest zou als warmte verloren gaan. ATP levert per molecuul een kleine, vaste hoeveelheid energie, net genoeg voor één stap. Bovendien kan ATP door de cel diffunderen en door vrijwel alle enzymen worden gebruikt. Dat ATP in álle organismen de energiemunt is, wijst op een gemeenschappelijke afstamming (${Rf('1.6')}).</p>`],
 kennen:['Stofwisseling = assimilatie (opbouw, kost energie) + dissimilatie (afbraak, levert energie).','Koolstofassimilatie (fotosynthese, chemosynthese; alleen autotroof) en voortgezette assimilatie (alle organismen); voorbeelden met benodigde stoffen (N, P).','ATP: adenine + ribose + 3 fosfaat; ATP ⇄ ADP + Pᵢ; koppelt dissimilatie aan assimilatie en celwerk; geen opslagstof.','NADH (dissimilatie → ademhalingsketen), NADPH (lichtreacties → assimilatie).','Verandering van droge massa verklaren met de balans tussen assimilatie en dissimilatie.'],
 vragen:[
  {q:'Welk proces is assimilatie?',g:0,o:[['Aminozuren worden aan elkaar gekoppeld tot een eiwit.','Opbouw van een groter molecuul; kost ATP.',1],['Glucose wordt omgezet in CO₂ en water.','Dat is aerobe dissimilatie.'],['Zetmeel wordt in de darm gesplitst in glucose.','Dat is vertering, buiten de cellen.']]},
  {q:'Waarom daalt de droge massa van een kiemende boon de eerste dagen?',g:3,o:[['De dissimilatie van reservestoffen is groter dan de assimilatie.','Een deel verdwijnt als CO₂ en water.',1],['De boon verliest water.','Droge massa is zonder water gemeten.'],['De boon doet fotosynthese.','Zonder bladeren is er nog nauwelijks fotosynthese; fotosynthese zou de massa juist laten stijgen.']]},
  {q:'Welk organisme doet wel voortgezette assimilatie, maar geen koolstofassimilatie?',g:1,o:[['Een champignon','Heterotroof: haalt organische stoffen uit dood materiaal.',1],['Een grassprietje','Een plant doet ook koolstofassimilatie.'],['Een nitrificerende bacterie','Die doet chemosynthese: koolstofassimilatie.']]},
  {q:'Wat heeft een plant naast glucose nodig om aminozuren te maken?',g:1,o:[['Stikstof, bijvoorbeeld als nitraat uit de bodem','Aminozuren bevatten N.',1],['Extra zuurstof','Zuurstof is niet het ontbrekende element.'],['Zetmeel','Zetmeel levert geen stikstof.']]},
  {q:'Waaruit bestaat ATP?',g:2,o:[['Adenine, ribose en drie fosfaatgroepen','Adenosinetrifosfaat.',1],['Adenine, glucose en twee fosfaatgroepen','Ribose, en drie fosfaatgroepen.'],['Drie aminozuren en een fosfaatgroep','ATP is een nucleotide, geen eiwit.']]},
  {q:'Hoe koppelt ATP dissimilatie aan assimilatie?',g:2,o:[['Bij dissimilatie wordt ADP + Pᵢ omgezet in ATP; bij assimilatie wordt ATP gesplitst en levert energie.','ATP brengt de energie over.',1],['ATP wordt bij dissimilatie afgebroken en bij assimilatie gemaakt.','Juist andersom.'],['ATP is een reservestof die bij honger wordt verbrand.','ATP is een drager, geen reservestof.']]},
  {q:'Waarom slaat het lichaam energie niet op als ATP, maar als glycogeen en vet?',g:2,st:'sv',o:[['ATP is een kortlevende drager; glycogeen en vet bevatten veel energie per gram en zijn stabiel.','Een cel heeft maar seconden voorraad ATP.',1],['ATP bevat geen energie.','ATP levert juist energie.'],['ATP kan niet worden gemaakt.','ATP wordt voortdurend gemaakt.']]},
  {q:'Welke drager hoort bij de opbouw van glucose in de Calvincyclus?',g:2,st:'sv',o:[['NADPH (en ATP)','NADPH levert waterstof voor assimilatie.',1],['NADH','NADH hoort vooral bij dissimilatie.'],['ADP','ADP is ‘ontladen’ ATP.']]},
  {q:'Een tuinder zet een plant een week in het donker. Wat gebeurt er met de droge massa, en waarom?',g:3,st:'v',o:[['Die daalt: alleen dissimilatie, geen koolstofassimilatie.','Zonder licht geen fotosynthese.',1],['Die blijft gelijk: de plant ‘slaapt’.','Dissimilatie gaat door.'],['Die stijgt: de plant maakt meer zetmeel.','Zonder licht kan hij geen glucose maken.']]}]}
};

/* ---------- uitlegtekeningen 3.5 ---------- */
const mk=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const doos=(x,y,w,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="44" rx="10" fill="#0f2231" stroke="${c||'#2fd0c8'}" stroke-width="2"/><text class="t1" text-anchor="middle" x="${x+w/2}" y="${y+28}">${t}</text>`;
const fosf=(x,y)=>`<circle cx="${x}" cy="${y}" r="20" fill="#f2bf55" stroke="#a8844a" stroke-width="2.5"/><text text-anchor="middle" x="${x}" y="${y+5}" style="fill:#06121b;font-weight:700;font-size:14px">P</text>`;
Object.assign(LP['3.5'].fig,{
kieming:{titel:'Droge massa van een kiemende boon',vb:'0 0 1000 340',
 bij:'De eerste dagen daalt de droge massa: reservestoffen uit de zaadlobben worden gedissimileerd. Zodra de bladeren fotosynthese doen, is de assimilatie groter dan de dissimilatie en stijgt de droge massa.',
 svg:`<defs>${mk('ax35','#9db0c2')}</defs><path d="M100 30V280H920" stroke="#9db0c2" stroke-width="2.5" fill="none" marker-end="url(#ax35)"/>
 <path d="M100 120C200 140 300 200 400 210S520 190 600 150S800 50 900 40" stroke="#2fd0c8" stroke-width="4" fill="none"/>
 <path d="M400 40V280" stroke="#f2bf55" stroke-width="1.5" stroke-dasharray="6 5"/>
 <g class="t2"><text x="700" y="310">tijd (dagen) →</text><text x="90" y="22">droge massa</text></g>
 <g class="t3"><text x="140" y="260">dissimilatie &gt; assimilatie</text><text x="560" y="260">assimilatie &gt; dissimilatie</text></g>
 <g transform="translate(160 80)"><ellipse rx="26" ry="16" fill="#c9a24a" stroke="#8a6a2a" stroke-width="2"/></g>
 <g transform="translate(400 150)"><path d="M0 40V-10" stroke="#6cbf5a" stroke-width="4"/><path d="M0 -10C-10 -22 -22 -22 -24 -14C-14 -8 -6 -8 0 -10Z" fill="#c9a24a"/><path d="M0 -10C10 -22 22 -22 24 -14C14 -8 6 -8 0 -10Z" fill="#c9a24a"/></g>
 <g transform="translate(800 120)"><path d="M0 60V-30" stroke="#3f8a45" stroke-width="5"/><path d="M0 -10C-30 -20 -44 -40 -46 -50C-20 -48 -4 -30 0 -10Z M0 -24C30 -34 44 -54 46 -64C20 -62 4 -44 0 -24Z" fill="#4fae58"/></g>
 <text class="t2" x="410" y="36">eerste bladeren</text>`,
 labels:[{t:'droge massa',x:300,y:190,lx:200,ly:140,r:1}]},
schema:{titel:'Stofwisseling: assimilatie en dissimilatie, gekoppeld door ATP',vb:'0 0 1000 400',
 bij:'Links: dissimilatie breekt grote energierijke moleculen af en levert ATP (uit ADP + Pᵢ). Rechts: assimilatie bouwt grote moleculen op en gebruikt daarvoor ATP. Bij autotrofe organismen komt de glucose uit koolstofassimilatie; heterotrofe organismen halen de bouwstenen uit voedsel.',
 svg:`<defs>${mk('pa35','#e8f0f6')}${mk('pg35','#f2bf55')}</defs>
 ${doos(60,40,280,'glucose, vetzuren')}${doos(60,300,280,'CO₂ + H₂O')}${doos(660,300,280,'glucose, aminozuren')}${doos(660,40,280,'zetmeel, eiwit, DNA')}
 <g stroke="#e8f0f6" stroke-width="3.5" marker-end="url(#pa35)"><path d="M200 88V294"/><path d="M800 296V90"/></g>
 <g class="t1"><text x="214" y="200">dissimilatie</text><text x="660" y="200" text-anchor="end">assimilatie</text></g>
 <circle cx="500" cy="200" r="70" fill="none" stroke="#f2bf55" stroke-width="3" stroke-dasharray="10 6"/>
 <g class="t3" text-anchor="middle"><text x="500" y="160">ATP</text><text x="500" y="250">ADP + Pᵢ</text></g>
 <g stroke="#f2bf55" stroke-width="3" marker-end="url(#pg35)" fill="none"><path d="M210 240C300 260 380 250 450 160"/><path d="M550 160C620 140 700 150 790 170"/></g>
 <g class="t2"><text x="360" y="290">energie vrij</text><text x="580" y="120">energie nodig</text></g>`,
 labels:[{t:'dissimilatie',x:200,y:240,lx:60,ly:250,r:1},{t:'assimilatie',x:800,y:240,lx:850,ly:250,r:1},{t:'ATP',x:500,y:155,lx:470,ly:30,r:1}]},
atp:{titel:'ATP en ADP: de oplaadbare batterij van de cel',vb:'0 0 1000 330',
 bij:'ATP bestaat uit adenine, ribose en drie fosfaatgroepen. Wordt de laatste fosfaatgroep afgesplitst, dan komt energie vrij voor celwerk en ontstaat ADP. Dissimilatie levert de energie om ADP en fosfaat weer aan elkaar te koppelen.',
 svg:`<defs>${mk('pt35','#e8f0f6')}</defs>
 <g transform="translate(60 80)"><path d="M0 0H70V60H0Z" fill="#6b3fa0"/><text x="35" y="36" text-anchor="middle" style="fill:#fff;font-size:13px">adenine</text><path d="M80 30L110 6L140 30L130 62H90Z" fill="#2fd0c8"/><text x="110" y="40" text-anchor="middle" style="fill:#06121b;font-size:12px">ribose</text></g>
 ${fosf(230,110)}${fosf(280,110)}${fosf(330,110)}<path d="M210 110H350" stroke="#a8844a" stroke-width="3" opacity=".6"/>
 <text class="t1" x="200" y="60">ATP</text>
 <g transform="translate(560 80)"><path d="M0 0H70V60H0Z" fill="#6b3fa0"/><path d="M80 30L110 6L140 30L130 62H90Z" fill="#2fd0c8"/></g>${fosf(730,110)}${fosf(780,110)}<g transform="translate(70 0)">${fosf(830,150)}</g>
 <text class="t1" x="700" y="60">ADP + Pᵢ</text>
 <g stroke="#e8f0f6" stroke-width="3" fill="none" marker-end="url(#pt35)"><path d="M380 100C440 80 500 80 540 100"/><path d="M540 170C500 190 440 190 380 170"/></g>
 <g class="t3" text-anchor="middle"><text x="460" y="70">energie voor celwerk</text><text x="460" y="215">energie uit dissimilatie</text></g>
 <g class="t2"><text x="60" y="270">celwerk: assimilatie, actief transport, spiercontractie, impulsen, celdeling</text><text x="60" y="296">één ATP wordt per dag honderden keren opnieuw opgeladen</text></g>`,
 labels:[{t:'ATP',x:280,y:110,lx:300,ly:30,r:1},{t:'ADP',x:760,y:110,lx:840,ly:40,r:1}]}
});
}
