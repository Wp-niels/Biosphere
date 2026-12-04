/* BioSphere Leren – 3.3 Verbranding (celademhaling). Opbouw: zie js/09-leren.js (varianten A, B, A2, B2, C).
   Rode draad: de 400 meter bij gym. Je hijgt, je wordt warm, je benen branden. Wat gebeurt er in je spiercellen?
   Overlap: mitochondrion in 2.1; energie in 3.1; fotosynthese als spiegelbeeld in 3.2; enzymen in 3.4; ATP in 3.5;
   glycolyse, citroenzuurcyclus en ademhalingsketen in 3.6 (vwo); ademhaling en longen in 5.5; bloed in 5.6. */
{
/* ---------- A: basis/kader, leerjaar 2 ---------- */
const uA=[
 `<h2>De 400 meter</h2>`,
 St('e',`<p>Bij gym moet je de 400 meter rennen. Na de finish hijg je. Je hart bonkt. Je hebt het warm en je benen voelen zwaar.</p><p>Je spieren hebben veel ${Bg('energie')} gebruikt. Die energie komt uit ${Bg('glucose')}, een suiker uit je voedsel. Om de energie vrij te maken, is ${Bg('zuurstof')} nodig. Dat heet ${Bg('verbranding')}. Daarom ga je hijgen: je lichaam wil meer zuurstof.</p>`),
 St('sv',`<p>Gymles, de 400 meter. Na de eerste bocht gaat je ademhaling sneller. Op het laatste stuk voelen je benen zwaar en branderig. Na de finish sta je voorovergebogen te hijgen, je hart bonkt en je gezicht is rood. Pas na een paar minuten word je weer rustig.</p><p>Wat gebeurt er? Je beenspieren hebben in korte tijd heel veel ${Bg('energie')} nodig. Die halen ze uit ${Bg('glucose')} en andere brandstoffen. Om de energie uit glucose vrij te maken, hebben je spiercellen ${Bg('zuurstof')} nodig. Dat proces heet ${Bg('verbranding')}, of ook wel celademhaling. Je hijgt om meer zuurstof binnen te krijgen, en je hart pompt sneller om die zuurstof naar je spieren te brengen.</p>`),
 `<h2>Wat is verbranding?</h2>`,
 St('e',`<p>Bij verbranding reageert glucose met zuurstof. Daarbij komt energie vrij. Er ontstaan ook twee afvalstoffen: ${Bg('koolstofdioxide')} en ${Bg('water')}.</p><p><b>glucose + zuurstof → koolstofdioxide + water + energie</b></p><p>Verbranding gebeurt in kleine celdelen: de ${Bg('mitochondriën','mitochondrion')} (${Rf('2.1')}).</p>`),
 St('sv',`<p>Bij ${Bg('verbranding')} reageert glucose met zuurstof. De chemische energie in glucose komt vrij (${Rf('3.1')}). Er ontstaan koolstofdioxide en water:</p><p><b>glucose + zuurstof → koolstofdioxide + water + energie</b></p><p>Het lijkt op een houtvuur: ook daar reageert brandstof met zuurstof en ontstaan koolstofdioxide, water en warmte. Maar in je cel gaat het heel anders. Er zijn geen vlammen. De glucose wordt stap voor stap afgebroken, elke stap geholpen door een ${Bg('enzym')} (${Rf('3.4')}). Zo komt de energie in kleine porties vrij, die de cel kan gebruiken. Een deel wordt toch warmte: daarom word je warm als je rent.</p><p>Verbranding gebeurt in de ${Bg('mitochondriën','mitochondrion')}: kleine celdelen in bijna elke cel (${Rf('2.1')}). Spiercellen die veel werken, hebben er heel veel.</p>`),
 {fig:'cel'},
 `<h2>Hoe komen de stoffen in je cel?</h2>`,
 St('e',`<ul><li><b>Glucose</b> komt uit je voedsel. Na de vertering gaat het via je bloed naar je cellen (${Rf('5.4')}).</li><li><b>Zuurstof</b> adem je in met je longen. Je bloed brengt het naar je cellen (${Rf('5.5')}).</li><li><b>Koolstofdioxide</b> gaat via je bloed naar je longen. Je ademt het uit.</li><li><b>Water</b> gaat in je lichaam op of verlaat je lichaam via urine, zweet en adem.</li></ul>`),
 St('sv',`<p>Je cellen krijgen de grondstoffen via je bloed (${Rf('5.6')}):</p><ul><li><b>Glucose</b> komt uit je voedsel. Zetmeel wordt in je darmen verteerd tot glucose, dat in je bloed wordt opgenomen (${Rf('5.4')}). Je lever en spieren slaan een voorraad glucose op als glycogeen.</li><li><b>Zuurstof</b> komt in je longen in het bloed en wordt door de rode bloedcellen naar alle cellen gebracht (${Rf('5.5')}).</li></ul><p>De afvalstoffen gaan de andere kant op. <b>Koolstofdioxide</b> gaat via het bloed naar de longen en wordt uitgeademd. Het <b>water</b> mengt zich met het lichaamsvocht; je raakt het kwijt via urine, zweet en de waterdamp in je adem. Bij inspanning gaat alles sneller: je ademt sneller en dieper en je hart klopt sneller.</p>`),
 St('sv',`<h2>Je kunt het meten</h2><p>Uitgeademde lucht bevat minder zuurstof en meer koolstofdioxide dan ingeademde lucht. Koolstofdioxide kun je aantonen met ${Bg('kalkwater')}: helder kalkwater wordt troebel (melkachtig) door koolstofdioxide. Blaas je door een rietje in kalkwater, dan wordt het snel troebel. Pomp je gewone lucht erdoor, dan duurt dat heel lang.</p>`),
 {fig:'kalkwater',st:'sv'},
 `<h2>Alle organismen verbranden</h2>`,
 St('e',`<p>Niet alleen jij verbrandt glucose. Elk organisme doet het: dieren, planten, schimmels en bacteriën. Ook planten verbranden glucose, dag en nacht. Overdag maken ze bovendien glucose met fotosynthese (${Rf('3.2')}).</p>`),
 St('sv',`<p>Verbranding gebeurt in <b>elke levende cel</b>, van elk organisme: in jouw spiercellen, in de wortelcellen van een plant, in een gistcel en in een vis. Dag en nacht, want een cel heeft altijd energie nodig. Een plant maakt overdag glucose met fotosynthese en verbrandt die glucose dag en nacht. Fotosynthese en verbranding zijn elkaars spiegelbeeld: wat de ene maakt, gebruikt de andere (${Rf('3.2')}).</p><p>Ook kiemende zaden verbranden: ze teren op hun reservestoffen tot ze bladeren hebben. Doe je kiemende erwten in een thermosfles, dan wordt het daar warmer. En de lucht erboven maakt kalkwater troebel.</p>`),
 St('sv',`<h2>Zonder zuurstof: gisting</h2><p>Sommige organismen kunnen ook zonder zuurstof energie uit glucose halen. Dat heet ${Bg('gisting')}. ${Bg('Gist')}, een schimmel, zet glucose zonder zuurstof om in ${Bg('alcohol')} en koolstofdioxide. Daar maak je bier en wijn mee. Bij het bakken van brood zorgt het koolstofdioxide voor de luchtbelletjes in het deeg: het deeg rijst. De alcohol verdampt in de oven. Gisting levert veel minder energie op dan verbranding met zuurstof.</p>`),
 {fig:'gisting',st:'sv'},
 St('v',`<div class="lr-ctx"><b>Branderige benen.</b> Op het laatste stuk van de 400 meter krijgen je spieren minder zuurstof dan ze nodig hebben. Dan halen spiercellen ook een beetje energie uit glucose zonder zuurstof. Daarbij ontstaat ${Bg('melkzuur')}. Dat proces gaat snel, maar levert weinig energie op. Na de finish adem je nog een tijd extra zuurstof in om alles weer op orde te brengen. Daarom blijf je nahijgen.</div>`)];

LP['3.3']={
fig:{},
begr:{
 'energie':'Het vermogen om iets te laten gebeuren, zoals bewegen, groeien of warm worden.',
 'glucose':'Een suiker. Belangrijkste brandstof voor cellen; planten maken het bij fotosynthese.',
 'zuurstof':'Gas in de lucht (O₂), nodig voor verbranding. Ontstaat bij fotosynthese.',
 'verbranding':'Proces in de mitochondriën waarbij glucose met zuurstof reageert tot koolstofdioxide en water; er komt energie vrij. Ook wel celademhaling of aerobe dissimilatie.',
 'koolstofdioxide':'Gas (CO₂) dat bij verbranding ontstaat. Je ademt het uit. Grondstof voor fotosynthese.',
 'water':'Ontstaat bij verbranding; grondstof voor fotosynthese.',
 'mitochondrion':'Celdeel (meervoud: mitochondriën) waarin verbranding plaatsvindt. Komt voor in cellen van planten, dieren en schimmels.',
 'enzym':'Eiwit dat een reactie in een organisme versnelt zonder zelf te worden verbruikt.',
 'kalkwater':'Helder vloeistof die troebel (melkachtig) wordt door koolstofdioxide. Zo toon je koolstofdioxide aan.',
 'gisting':'Energie uit glucose halen zonder zuurstof. Gist maakt daarbij alcohol en koolstofdioxide. Levert veel minder energie op dan verbranding.',
 'gist':'Eencellige schimmel. Gebruikt bij het maken van brood, bier en wijn.',
 'alcohol':'Stof (ethanol) die gist maakt bij gisting.',
 'melkzuur':'Stof die in spiercellen ontstaat als ze energie uit glucose halen zonder (genoeg) zuurstof. Ook melkzuurbacteriën maken het, bijvoorbeeld in yoghurt.',
 'fotosynthese':'Proces waarbij een plant met lichtenergie van water en koolstofdioxide glucose en zuurstof maakt.'},
A:{min:20,
 doelen:['Je kunt beschrijven wat er bij verbranding gebeurt en de reactie in woorden opschrijven.','Je kunt vertellen waar in de cel verbranding gebeurt en hoe glucose en zuurstof daar komen.','Je kunt uitleggen waarom je sneller gaat ademen als je je inspant.','Je kunt uitleggen dat alle organismen, ook planten, aan verbranding doen.'],
 waarom:[St('e',`<p>Je ademt de hele dag, ook als je slaapt. Waarom eigenlijk? In deze paragraaf ontdek je dat je cellen zuurstof nodig hebben om energie uit je eten te halen.</p>`),
  St('sv',`<p>Je kunt weken zonder eten, dagen zonder drinken, maar maar een paar minuten zonder zuurstof. Elke cel in je lichaam heeft voortdurend zuurstof nodig om energie uit voedsel te halen. In deze paragraaf leer je hoe dat werkt, en waarom je na een sprint zo hijgt.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Een hamster in zijn hok.</b> Een hamster rent ’s nachts kilometers in zijn rad. Hij eet veel, ademt snel en voelt warm aan. Hij verbrandt veel glucose.</p>`,
  St('sv',`<p><b>Een broeiende composthoop.</b> Midden in een composthoop kan het wel 60 °C worden. Bacteriën en schimmels verbranden daar de resten van planten. Bij die verbranding komt warmte vrij.</p>`)],
 verdieping:[`<p>Een duiker houdt zijn adem in. Na een tijdje wil hij heel graag ademen. Dat komt niet vooral door een tekort aan zuurstof, maar door te veel koolstofdioxide in zijn bloed. Je hersenen meten de hoeveelheid koolstofdioxide en geven dan het signaal: ademen! (${Rf('5.5')})</p>`],
 kennen:['Verbranding: glucose + zuurstof → koolstofdioxide + water + energie.','Verbranding gebeurt in de mitochondriën, in alle cellen.','Glucose komt uit voedsel, zuurstof uit de longen; het bloed brengt ze naar de cellen. Koolstofdioxide adem je uit.','Bij inspanning heb je meer energie nodig, dus meer zuurstof: je ademt sneller.','Alle organismen verbranden, ook planten (dag en nacht).',St('sv','Koolstofdioxide aantonen: kalkwater wordt troebel. Gisting: gist maakt zonder zuurstof alcohol en koolstofdioxide.')],
 vragen:[
  {q:'Welke stoffen zijn nodig voor verbranding?',g:0,o:[['Glucose en zuurstof','De brandstof en de zuurstof.',1],['Koolstofdioxide en water','Die ontstaan juist.'],['Water en glucose','Zuurstof is nodig.']]},
  {q:'Welke stoffen ontstaan bij verbranding?',g:0,o:[['Koolstofdioxide en water','En er komt energie vrij.',1],['Glucose en zuurstof','Die worden gebruikt.'],['Alleen energie','Er ontstaan ook stoffen.']]},
  {q:'In welk celdeel gebeurt verbranding?',g:1,o:[['In de mitochondriën','De ‘energiecentrales’ van de cel.',1],['In de celkern','Daar zit het DNA.'],['In de bladgroenkorrels','Daar gebeurt fotosynthese.']]},
  {q:'Waarom ga je sneller ademen als je rent?',g:2,o:[['Je spieren verbranden meer glucose en hebben meer zuurstof nodig.','Meer energie = meer verbranding.',1],['Omdat je het warm hebt.','Warm worden is een gevolg, niet de oorzaak.'],['Om meer koolstofdioxide in te ademen.','Koolstofdioxide adem je juist uit.']]},
  {q:'Hoe komt zuurstof bij je spiercellen?',g:1,o:[['Via de longen en het bloed','Rode bloedcellen vervoeren zuurstof.',1],['Via de maag','Daar wordt voedsel verteerd.'],['Via de huid','Mensen nemen bijna geen zuurstof op via de huid.']]},
  {q:'Doet een plant ook aan verbranding?',g:3,o:[['Ja, dag en nacht','Elke levende cel verbrandt.',1],['Nee, een plant doet alleen fotosynthese','Planten moeten ook energie vrijmaken.'],['Alleen ’s nachts','Ook overdag, maar dan is de fotosynthese sterker.']]},
  {q:'Je blaast door een rietje in helder kalkwater. Wat zie je?',g:0,st:'sv',o:[['Het kalkwater wordt troebel.','Er zit veel koolstofdioxide in je adem.',1],['Het kalkwater blijft helder.','Uitgeademde lucht bevat veel koolstofdioxide.'],['Het kalkwater wordt blauw.','Dat is geen reactie van kalkwater.']]},
  {q:'Waarom rijst brooddeeg met gist?',g:3,st:'sv',o:[['Gist maakt bij gisting koolstofdioxide; dat vormt belletjes in het deeg.','Het gas laat het deeg opzwellen.',1],['Gist maakt zuurstof.','Gist maakt koolstofdioxide.'],['De bakker blaast lucht in het deeg.','Het gas komt van de gist.']]}]},

/* ---------- B: gt/havo/vwo, leerjaar 2 ---------- */
B:{min:25,
 doelen:['Je kunt verbranding beschrijven met grondstoffen, producten en energie, en de plaats in de cel noemen.','Je kunt beschrijven hoe glucose, zuurstof en koolstofdioxide via bloed en longen worden vervoerd.','Je kunt verschillen tussen ingeademde en uitgeademde lucht verklaren en koolstofdioxide aantonen met kalkwater.','Je kunt verbranding vergelijken met fotosynthese en met gisting.'],
 waarom:[St('e',`<p>Elke cel in je lichaam heeft steeds zuurstof nodig. In deze paragraaf leer je waarom.</p>`),
  St('sv',`<p>Verbranding is het proces dat je in leven houdt: elke seconde breken miljarden cellen glucose af om energie vrij te maken. Als je weet hoe dat werkt, snap je waarom je hijgt na een sprint, waarom brooddeeg rijst en waarom het in een composthoop zo warm wordt.</p>`)],
 uitleg:[...uA,
  `<h2>Ingeademde en uitgeademde lucht</h2>`,
  St('e',`<p>Uitgeademde lucht bevat minder zuurstof en meer koolstofdioxide dan ingeademde lucht. Je cellen hebben zuurstof gebruikt en koolstofdioxide gemaakt.</p>`),
  St('sv',`<p>Vergelijk de lucht die je inademt met de lucht die je uitademt:</p><table class="lr-tab"><tr><th>Gas</th><th>Ingeademde lucht</th><th>Uitgeademde lucht</th></tr><tr><td>stikstof</td><td>78%</td><td>78%</td></tr><tr><td>zuurstof</td><td>21%</td><td>ongeveer 16%</td></tr><tr><td>koolstofdioxide</td><td>0,04%</td><td>ongeveer 4%</td></tr><tr><td>waterdamp</td><td>wisselend</td><td>veel (verzadigd)</td></tr></table><p>Je cellen hebben zuurstof verbruikt en koolstofdioxide en water gemaakt. Stikstof gebruikt je lichaam niet. Let op: ook uitgeademde lucht bevat nog veel zuurstof. Daarom werkt mond-op-mondbeademing.</p>`)],
 voorbeelden:[`<p><b>Een broeiende composthoop.</b> Midden in een composthoop kan het 60 °C worden. Bacteriën en schimmels verbranden daar plantenresten. Keer je de hoop om, dan komt er nieuwe zuurstof bij en wordt hij nog warmer.</p>`,
  St('sv',`<p><b>Hoogtetraining.</b> Op 2500 meter hoogte zit er in elke ademteug minder zuurstof. Sporters die daar weken trainen, gaan meer rode bloedcellen maken. Terug op zeeniveau kunnen ze meer zuurstof naar hun spieren vervoeren.</p>`)],
 verdieping:[`<p>Een duiker houdt zijn adem in. Na een tijdje wil hij heel graag ademen. Dat komt vooral door de stijgende hoeveelheid koolstofdioxide in zijn bloed. Je hersenen meten die en sturen je ademhaling (${Rf('5.5')}).</p>`,
  St('v',`<p>Spieren die veel duurwerk doen, zoals de hartspier en de borstspieren van trekvogels, zitten vol mitochondriën en hebben veel bloedvaten. Ze zijn donkerrood. De witte borstspieren van een kip hebben minder mitochondriën. Een kip kan maar een paar seconden fladderen.</p>`)],
 kennen:['Verbranding: glucose + zuurstof → koolstofdioxide + water + energie (deels warmte).','In de mitochondriën, in elke levende cel; stap voor stap met enzymen.','Vervoer: glucose (darm → bloed), zuurstof (longen → bloed), koolstofdioxide (bloed → longen).','Uitgeademd: minder zuurstof (16%), meer koolstofdioxide (4%) en waterdamp. Kalkwater wordt troebel door CO₂.','Verbranding is het spiegelbeeld van fotosynthese. Gisting: zonder zuurstof, weinig energie (gist: alcohol + CO₂).'],
 vragen:[
  {q:'Welke reactie is verbranding?',g:0,o:[['glucose + zuurstof → koolstofdioxide + water + energie','Juist.',1],['koolstofdioxide + water → glucose + zuurstof','Dat is fotosynthese.'],['glucose → alcohol + koolstofdioxide','Dat is gisting.']]},
  {q:'Waarom komt bij verbranding in de cel geen vlam vrij, en bij een houtvuur wel?',g:0,o:[['In de cel wordt glucose stap voor stap afgebroken met enzymen.','De energie komt in kleine porties vrij.',1],['In de cel ontstaat geen warmte.','Er ontstaat wel warmte.'],['In de cel is geen zuurstof.','Er is wel zuurstof nodig.']]},
  {q:'Hoeveel koolstofdioxide zit er ongeveer in uitgeademde lucht?',g:2,o:[['4%','Honderd keer zoveel als in ingeademde lucht.',1],['0,04%','Dat is ingeademde lucht.'],['21%','Dat is zuurstof in ingeademde lucht.']]},
  {q:'Waarom werkt mond-op-mondbeademing?',g:2,o:[['Uitgeademde lucht bevat nog ongeveer 16% zuurstof.','Genoeg om iemand in leven te houden.',1],['Uitgeademde lucht bevat geen koolstofdioxide.','Er zit juist 4% in.'],['Uitgeademde lucht is warmer.','Dat is niet waarom het werkt.']]},
  {q:'Langs welke weg gaat koolstofdioxide van je spiercel naar buiten?',g:1,o:[['spiercel → bloed → longen → uitademen','Via het bloed naar de longen.',1],['spiercel → darm → buiten','Koolstofdioxide gaat niet via de darm.'],['spiercel → huid → buiten','Bijna niets gaat via de huid.']]},
  {q:'Wat is het verschil tussen verbranding en gisting?',g:3,o:[['Gisting gebeurt zonder zuurstof en levert veel minder energie op.','Gist maakt dan alcohol en koolstofdioxide.',1],['Gisting levert meer energie op.','Juist minder.'],['Bij gisting is zuurstof nodig.','Gisting gebeurt zonder zuurstof.']]},
  {q:'Je doet kiemende erwten in een thermosfles. Wat meet je na een dag?',g:3,st:'sv',o:[['Een hogere temperatuur en meer koolstofdioxide','Kiemende zaden verbranden reservestoffen.',1],['Een lagere temperatuur','Bij verbranding komt warmte vrij.'],['Meer zuurstof','Zuurstof wordt verbruikt.']]},
  {q:'Waarom zijn de borstspieren van een gans donkerrood en die van een kip wit?',g:1,st:'v',o:[['Een gans vliegt lang: zijn spieren hebben veel mitochondriën en bloedvaten.','Veel verbranding vraagt veel zuurstof.',1],['Een kip eet minder.','Daar ligt het niet aan.'],['Een gans heeft geen witte spieren nodig.','Het gaat om het aantal mitochondriën en de doorbloeding.']]}]},

/* ---------- A2: basis/kader, leerjaar 4 (examenstof) ---------- */
A2:{min:25,
 voorkennis:`<p>In leerjaar 2 heb je over verbranding geleerd. Lees de uitleg nog eens door. Nieuw zijn de delen <b>Met en zonder zuurstof</b> en <b>Examen: proeven</b>.</p>`,
 doelen:['Je kunt de reactie van verbranding in woorden opschrijven en zeggen waar die plaatsvindt.','Je kunt beschrijven hoe glucose, zuurstof en koolstofdioxide in en uit de cel komen.','Je kunt het verschil uitleggen tussen verbranding met zuurstof en gisting zonder zuurstof.','Je kunt een proef met kalkwater of kiemende zaden uitleggen.'],
 uitleg:uA.concat([`<h2>Met en zonder zuurstof</h2><table class="lr-tab"><tr><th></th><th>Verbranding</th><th>Gisting</th></tr><tr><td>zuurstof nodig?</td><td>ja</td><td>nee</td></tr><tr><td>wat ontstaat?</td><td>koolstofdioxide + water</td><td>gist: alcohol + koolstofdioxide<br>spiercel: melkzuur</td></tr><tr><td>energie</td><td>veel</td><td>weinig</td></tr><tr><td>voorbeeld</td><td>alle cellen</td><td>brood, bier, yoghurt, spieren bij een sprint</td></tr></table>`,
  `<h2>Examen: proeven</h2><ul><li><b>Kalkwater</b> wordt troebel door koolstofdioxide. Zo laat je zien dat verbranding plaatsvindt.</li><li><b>Kiemende zaden in een thermosfles</b> worden warm: bij verbranding komt warmte vrij. Gebruik als controle gekookte (dode) zaden: die worden niet warm.</li><li><b>Gist met suiker in een fles met ballon</b>: de ballon wordt bol door koolstofdioxide.</li></ul>`,
  St('sv',`<div class="lr-ctx"><b>Let op.</b> Verbranding is niet hetzelfde als ademhaling. Ademhaling is lucht in- en uitademen met je longen (${Rf('5.5')}). Verbranding gebeurt in elke cel. Je ademt om je cellen zuurstof te geven voor de verbranding.</div>`)]),
 kennen:['Verbranding: glucose + zuurstof → koolstofdioxide + water + energie; in de mitochondriën.','Vervoer van glucose, zuurstof en koolstofdioxide via bloed en longen.','Alle organismen verbranden, ook planten, dag en nacht.','Gisting: zonder zuurstof, weinig energie; gist maakt alcohol + koolstofdioxide, spiercellen melkzuur.','Proeven: kalkwater (CO₂), thermosfles (warmte), ballon (CO₂ bij gisting).'],
 vragen:[
  {q:'Examenvraag: in welk celdeel vindt verbranding plaats?',g:0,o:[['Mitochondrion','Juist.',1],['Celkern','Daar zit het DNA.'],['Vacuole','Daar zit celvocht.']]},
  {q:'Examenvraag: welke stof toon je aan met kalkwater?',g:3,o:[['Koolstofdioxide','Kalkwater wordt troebel.',1],['Zuurstof','Kalkwater reageert niet op zuurstof.'],['Zetmeel','Zetmeel toon je aan met joodoplossing.']]},
  {q:'In een thermosfles met kiemende erwten stijgt de temperatuur. In een fles met gekookte erwten niet. Wat is de verklaring?',g:3,o:[['Levende zaden verbranden glucose; daarbij komt warmte vrij.','Gekookte zaden zijn dood.',1],['Gekookte erwten zijn al warm.','Ze zijn afgekoeld voor de proef.'],['Kiemende zaden doen aan fotosynthese.','In een thermosfles is het donker.']]},
  {q:'Wat ontstaat er als gist suiker omzet zonder zuurstof?',g:2,o:[['Alcohol en koolstofdioxide','Dat is gisting.',1],['Koolstofdioxide en water','Dat is verbranding met zuurstof.'],['Melkzuur','Dat maken spiercellen en melkzuurbacteriën.']]},
  {q:'Wat is het verschil tussen ademhaling en verbranding?',g:1,o:[['Ademhaling is lucht in- en uitademen; verbranding gebeurt in elke cel.','Je ademt om je cellen zuurstof te geven.',1],['Het is hetzelfde.','Het zijn twee verschillende processen.'],['Verbranding gebeurt alleen in de longen.','Verbranding gebeurt in alle cellen.']]},
  {q:'Waarom krijg je ‘branderige’ benen op het eind van een sprint?',g:2,st:'sv',o:[['Spiercellen krijgen te weinig zuurstof en maken energie zonder zuurstof; daarbij ontstaat melkzuur.','Gisting in de spier.',1],['Je spieren worden echt heet.','Ze worden warm, maar het branderige gevoel komt door melkzuur.'],['Er komt alcohol in je spieren.','Alcohol maakt gist, niet jouw spieren.']]}]},

/* ---------- B2: gt leerjaar 4 (examenstof) ---------- */
B2:{min:30,
 voorkennis:`<p>Je kent verbranding uit leerjaar 2. Nu ga je verbranding met en zonder zuurstof vergelijken, en verbanden leggen met ademhaling, bloedsomloop en fotosynthese.</p>`,
 doelen:['Je kunt verbranding beschrijven met grondstoffen, producten, energie en plaats in de cel.','Je kunt het vervoer van de stoffen beschrijven en het verband leggen met ademhaling en bloedsomloop.','Je kunt aerobe verbranding en anaerobe dissimilatie (gisting, melkzuur) vergelijken.','Je kunt proeven met verbranding opzetten en verklaren, met een controlegroep.'],
 uitleg:[...uA,
  `<h2>Aeroob en anaeroob</h2>`,
  St('e',`<p>Verbranding met zuurstof heet ${Bg('aeroob')}. Energie uit glucose halen zonder zuurstof heet ${Bg('anaeroob')}. Aeroob levert veel meer energie op.</p>`),
  St('sv',`<p>Met zuurstof wordt glucose volledig afgebroken tot koolstofdioxide en water: ${Bg('aerobe dissimilatie','aeroob')}. Dat levert veel energie op. Zonder zuurstof kan een cel glucose maar half afbreken: ${Bg('anaerobe dissimilatie','anaeroob')}. Er blijft dan nog veel energie achter in de stof die ontstaat:</p><ul><li>${Bg('Gist')} maakt ${Bg('alcohol')} en koolstofdioxide (alcoholische gisting). Toepassing: brood, bier, wijn.</li><li>Spiercellen en melkzuurbacteriën maken ${Bg('melkzuur')} (melkzuurgisting). Toepassing: yoghurt, zuurkool, kaas.</li></ul><p>Aerobe verbranding levert ongeveer vijftien keer zoveel bruikbare energie per glucosemolecuul op als anaerobe.</p>`),
  {fig:'lucht'},
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: proef met controle.</b> Je wilt aantonen dat kiemende zaden verbranden. Doe kiemende zaden in fles A en gekookte zaden in fles B. Verbind beide met kalkwater. Alleen bij A wordt het kalkwater troebel en stijgt de temperatuur. Fles B is de controle: zo weet je dat het effect door levende zaden komt. Noem in je antwoord altijd wat je verandert, wat je meet en wat gelijk blijft (${Rf('8.2')}).</div>`)],
 voorbeelden:[`<p><b>Yoghurt maken.</b> Melkzuurbacteriën zetten melksuiker om in melkzuur. De melk wordt zuur en dik. Daarom kun je yoghurt langer bewaren dan melk: in zure yoghurt groeien ziekteverwekkers slecht.</p>`],
 verdieping:[`<p>Een marathonloper loopt bijna helemaal aeroob: rustig genoeg om zijn spieren genoeg zuurstof te geven. Een sprinter op de 100 meter haalt een groot deel van zijn energie anaeroob: snel, maar maar een paar seconden vol te houden.</p>`],
 kennen:['Verbranding in woorden; mitochondriën; elke levende cel.','Vervoer via darm, longen, bloed; verband met ademhaling en bloedsomloop.','Aeroob (met zuurstof, veel energie) en anaeroob (zonder zuurstof, weinig energie): alcohol + CO₂ (gist) of melkzuur (spier, bacteriën).','Ingeademde en uitgeademde lucht; kalkwater.','Proeven met controlegroep.'],
 begr:{'aeroob':'Met zuurstof. Aerobe dissimilatie = verbranding: glucose wordt volledig afgebroken tot koolstofdioxide en water.','anaeroob':'Zonder zuurstof. Anaerobe dissimilatie = gisting: glucose wordt maar deels afgebroken.'},
 vragen:[
  {q:'Examenvraag: welk proces levert per glucosemolecuul de meeste energie?',g:2,o:[['Aerobe verbranding','Glucose wordt volledig afgebroken.',1],['Alcoholische gisting','Daarbij blijft veel energie in alcohol.'],['Melkzuurgisting','Daarbij blijft veel energie in melkzuur.']]},
  {q:'Examenvraag: welke stof ontstaat in spiercellen bij een tekort aan zuurstof?',g:2,o:[['Melkzuur','Anaerobe dissimilatie in de spier.',1],['Alcohol','Dat maakt gist.'],['Glucose','Glucose wordt juist afgebroken.']]},
  {q:'Waarom gaat je hart sneller kloppen bij inspanning?',g:1,o:[['Het bloed moet sneller zuurstof en glucose naar de spieren brengen en CO₂ afvoeren.','Meer verbranding vraagt meer vervoer.',1],['Om warmte te maken.','Warmte ontstaat door verbranding in de spieren.'],['Om meer koolstofdioxide aan te voeren.','Koolstofdioxide moet juist weg.']]},
  {q:'In fles A zitten levende gistcellen met suiker, in fles B gekookte gist met suiker. Waarvoor dient fles B?',g:3,o:[['Als controle: zo zie je dat het gas door levende gist komt.','Alleen de levende gist mag verschillen.',1],['Om meer gas te maken.','Gekookte gist maakt geen gas.'],['Fles B is niet nodig.','Zonder controle weet je niet zeker wat de oorzaak is.']]},
  {q:'Welk verschil tussen ingeademde en uitgeademde lucht komt door verbranding?',g:1,o:[['Minder zuurstof en meer koolstofdioxide','Zuurstof gebruikt, CO₂ gemaakt.',1],['Minder stikstof','Stikstof blijft gelijk.'],['Meer zuurstof','Zuurstof wordt gebruikt.']]},
  {q:'Waarom blijft je ademhaling na de 400 meter nog een tijd versneld?',g:2,st:'sv',o:[['Je lichaam heeft extra zuurstof nodig om melkzuur op te ruimen en de voorraden aan te vullen.','Het herstel kost zuurstof.',1],['Omdat je longen moe zijn.','Het gaat om de zuurstof voor je cellen.'],['Omdat je te veel zuurstof hebt.','Je hebt juist een tekort gehad.']]},
  {q:'Een groente-ondernemer bewaart appels in een koelcel met weinig zuurstof. Waarom?',g:0,st:'v',o:[['De appelcellen verbranden dan minder suikers, dus de appels blijven langer goed.','Minder dissimilatie, minder verlies.',1],['Zo doen de appels aan fotosynthese.','In een donkere koelcel is geen fotosynthese.'],['Zuurstof maakt appels giftig.','Dat is niet zo.']]}]},

/* ---------- C: havo/vwo, leerjaar 5 (examenstof) ---------- */
C:{min:40,
 voorkennis:`<p>Je kent verbranding uit de onderbouw: glucose + zuurstof → koolstofdioxide + water + energie, in de mitochondriën. In de bovenbouw heet dit <b>aerobe dissimilatie</b>. Je kijkt nu naar de reactievergelijking, de plaats in de cel, de energieopbrengst in ATP (${Rf('3.5')}) en anaerobe dissimilatie.</p>`,
 doelen:['Je kunt aerobe dissimilatie beschrijven met de reactievergelijking, en uitleggen dat de vrijkomende energie wordt vastgelegd in ATP.','Je kunt de hoofdfasen van de dissimilatie van glucose aan de juiste plaats in de cel koppelen.','Je kunt aerobe en anaerobe dissimilatie (melkzuurgisting, alcoholische gisting) vergelijken in producten, plaats en ATP-opbrengst.','Je kunt verschijnselen bij inspanning, training en voedselbereiding verklaren met dissimilatie.'],
 waarom:`<p>Een sprinter en een marathonloper gebruiken dezelfde glucose, maar op een heel andere manier. Gist in brooddeeg, bacteriën in yoghurt en jouw beenspieren aan het eind van de 400 meter doen iets wat lijkt op elkaar. Met kennis van dissimilatie verklaar je prestaties in de sport, het werk van een bakker of brouwer en het effect van gif dat de ademhalingsketen blokkeert.</p>`,
 uitleg:[
  `<h2>Aerobe dissimilatie</h2>`,
  St('e',`<p>${Bg('aerobe dissimilatie','aeroob')} (verbranding): C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energie. Een deel van de energie wordt vastgelegd in ${Bg('ATP')}; de rest wordt warmte. ${Bg('dissimilatie')} = afbraak van organische stoffen om energie vrij te maken.</p>`),
  St('sv',`<p>${Bg('dissimilatie')} is de afbraak van organische stoffen waarbij energie vrijkomt. Het tegenovergestelde, opbouw, heet assimilatie (${Rf('3.5')}). De belangrijkste vorm is de ${Bg('aerobe dissimilatie','aeroob')} van glucose:</p><p><b>C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O</b> (+ energie)</p><p>De energie komt niet in één keer vrij, maar in tientallen stappen, elk met een eigen ${Bg('enzym')} (${Rf('3.4')}). Ongeveer 35–40% van de energie wordt vastgelegd in ${Bg('ATP')}, de energiedrager van de cel. De rest komt vrij als warmte. Daardoor blijft je lichaam op 37 °C. Behalve glucose kunnen cellen ook vetzuren en (bij tekort) aminozuren dissimileren.</p>`),
  {fig:'cel'},
  `<h2>Drie fasen, twee plaatsen</h2>`,
  St('e',`<ol><li>${Bg('glycolyse')} (cytoplasma): glucose → 2 ${Bg('pyrodruivenzuur')}; levert 2 ATP; geen zuurstof nodig.</li><li>${Bg('citroenzuurcyclus')} (matrix van het mitochondrion): pyrodruivenzuur wordt volledig afgebroken; CO₂ komt vrij.</li><li>${Bg('ademhalingsketen')} (binnenmembraan van het mitochondrion): waterstof wordt met O₂ omgezet in water; levert de meeste ATP.</li></ol>`),
  St('sv',`<p>De dissimilatie van glucose verloopt in drie hoofdfasen:</p><ol><li><b>${Bg('glycolyse')}</b>, in het <b>cytoplasma</b>. Glucose (6 C-atomen) wordt gesplitst in twee moleculen ${Bg('pyrodruivenzuur')} (3 C). Dit levert netto 2 ATP op, en er wordt waterstof afgegeven aan de drager ${Bg('NAD⁺','NAD')}. Voor de glycolyse is <b>geen zuurstof</b> nodig.</li><li><b>${Bg('citroenzuurcyclus')}</b>, in de <b>matrix</b> van het mitochondrion. Pyrodruivenzuur wordt stap voor stap volledig afgebroken. Alle koolstof komt vrij als <b>CO₂</b>. Er ontstaat weinig ATP, maar veel NADH.</li><li><b>${Bg('ademhalingsketen')}</b> (oxidatieve fosforylering), in het <b>binnenmembraan</b> van het mitochondrion. De waterstof (elektronen) uit NADH wordt doorgegeven en uiteindelijk op <b>zuurstof</b> overgedragen: er ontstaat <b>water</b>. De energie die daarbij vrijkomt, wordt gebruikt voor de productie van de meeste ATP.</li></ol><p>Totaal levert één glucosemolecuul bij aerobe dissimilatie ongeveer 30 ATP op. Zuurstof is dus pas aan het eind nodig, maar zonder zuurstof loopt de hele keten vast. Het binnenmembraan is sterk geplooid (cristae): groot oppervlak voor de ademhalingsketen. Details in ${Rf('3.6')} (vwo).</p>`),
  {fig:'routes'},
  `<h2>Anaerobe dissimilatie</h2>`,
  St('e',`<p>Zonder O₂ stopt de ademhalingsketen. Cellen kunnen dan alleen glycolyse doen (2 ATP). Pyrodruivenzuur wordt omgezet in ${Bg('melkzuur')} (spieren, melkzuurbacteriën) of in ${Bg('ethanol','alcohol')} + CO₂ (gist). Zo komt NAD⁺ weer vrij voor de glycolyse.</p>`),
  St('sv',`<p>Zonder zuurstof kan de ademhalingsketen geen waterstof kwijt. Dan stoppen ook de citroenzuurcyclus en de ATP-productie in het mitochondrion. Alleen de glycolyse kan doorgaan, mits de cel de NADH weer omzet in NAD⁺. Dat gebeurt door de waterstof aan pyrodruivenzuur te geven:</p><ul><li><b>Melkzuurgisting</b>: pyrodruivenzuur → ${Bg('melkzuur')}. In spiercellen bij een zuurstoftekort en in melkzuurbacteriën (yoghurt, zuurkool).</li><li><b>Alcoholische gisting</b>: pyrodruivenzuur → ${Bg('ethanol','alcohol')} + CO₂. In gist (brood, bier, wijn).</li></ul><p>${Bg('Anaerobe dissimilatie','anaeroob')} levert maar 2 ATP per glucose op; er blijft veel energie achter in melkzuur of ethanol. Het voordeel: het gaat snel en zonder zuurstof. Een sprinter haalt zijn energie in de eerste seconden uit opgeslagen ATP en creatinefosfaat, daarna voor een groot deel uit melkzuurgisting.</p>`),
  {fig:'gisting',st:'sv'},
  St('sv',`<h2>Na de inspanning</h2><p>Na een zware inspanning blijf je een tijd sneller ademen. Je neemt extra zuurstof op (‘zuurstofschuld’). Die zuurstof gebruik je om de voorraden ATP en creatinefosfaat aan te vullen, het zuurstof in spieren en bloed weer op peil te brengen en melkzuur op te ruimen. Het grootste deel van het melkzuur wordt in de spieren zelf of in het hart verbrand; een deel wordt in de lever weer omgezet in glucose. De ‘verzuring’ van spieren komt vooral door de ophoping van H⁺-ionen, waardoor de pH in de spiercel daalt en enzymen minder goed werken (${Rf('3.4')}).</p>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: plaats en product.</b> Bij vragen over dissimilatie wordt vaak gevraagd wáár iets gebeurt. Glycolyse: cytoplasma. Citroenzuurcyclus: matrix. Ademhalingsketen: binnenmembraan. Melkzuur- en alcoholische gisting: cytoplasma. CO₂ ontstaat in de citroenzuurcyclus (en bij alcoholische gisting), water in de ademhalingsketen. Een rode bloedcel heeft geen mitochondriën en doet dus alleen anaerobe dissimilatie.</div>`),
  {v:1,html:`<div class="lr-box lr-vwo"><h3>Vwo: het respiratoir quotiënt</h3><p>Het respiratoir quotiënt (RQ) is de verhouding tussen afgegeven CO₂ en opgenomen O₂. Bij verbranding van glucose is RQ = 6 CO₂ / 6 O₂ = 1,0. Vetten bevatten weinig zuurstofatomen en hebben meer O₂ nodig: RQ ≈ 0,7. Eiwitten zitten ertussen (≈ 0,8). Door de in- en uitgeademde lucht te meten, kunnen sportartsen dus zien welke brandstof iemand vooral gebruikt. Bij een heel zware inspanning kan het RQ zelfs boven 1 komen: het bloed buffert dan melkzuur, waarbij extra CO₂ vrijkomt.</p></div>`}],
 voorbeelden:[`<p><b>Cyanide.</b> Het gif cyanide blokkeert een enzym aan het eind van de ademhalingsketen. Dan kan zuurstof geen waterstof meer opnemen, ook al is er zuurstof genoeg. De cellen maken bijna geen ATP meer. Vooral het hart en de hersenen, die veel ATP gebruiken, vallen snel uit.</p>`,
  St('sv',`<p><b>Duurtraining.</b> Door duurtraining krijgen spiercellen meer en grotere mitochondriën en meer haarvaten. Daardoor kunnen ze bij dezelfde inspanning meer aeroob werken en ontstaat er minder melkzuur.</p>`)],
 verdieping:[`<p>Mitochondriën hebben een eigen, kringvormig DNA en eigen ribosomen die lijken op die van bacteriën. Ze zijn waarschijnlijk ontstaan uit bacteriën die meer dan 1,5 miljard jaar geleden door een andere cel werden opgenomen: de endosymbiosetheorie (${Rf('1.6')}). Je mitochondriaal DNA erf je alleen van je moeder.</p>`],
 kennen:['Dissimilatie; aeroob: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O; energie deels in ATP, deels warmte.','Glycolyse (cytoplasma, 2 ATP, geen O₂ nodig), citroenzuurcyclus (matrix, CO₂), ademhalingsketen (binnenmembraan, O₂ → H₂O, meeste ATP); totaal ± 30 ATP.','Anaeroob: melkzuurgisting (spier, melkzuurbacteriën) en alcoholische gisting (gist: ethanol + CO₂); 2 ATP; NAD⁺ teruggevormd.','Zuurstofschuld en verzuring; effect van training.',St('v','Organismen en cellen koppelen aan aeroob/anaeroob (bijv. rode bloedcel alleen anaeroob).')],
 begr:{
  'dissimilatie':'Afbraak van organische stoffen in een organisme, waarbij energie vrijkomt (deels vastgelegd in ATP).',
  'aeroob':'Met zuurstof. Aerobe dissimilatie: glucose wordt volledig afgebroken tot CO₂ en H₂O; ± 30 ATP per glucose.',
  'anaeroob':'Zonder zuurstof. Anaerobe dissimilatie (gisting): alleen glycolyse + omzetting tot melkzuur of ethanol; 2 ATP per glucose.',
  'ATP':'Adenosinetrifosfaat: energiedrager in alle cellen. Ontstaat bij dissimilatie; levert energie voor celprocessen (zie 3.5).',
  'glycolyse':'Eerste fase van de dissimilatie van glucose, in het cytoplasma: glucose → 2 pyrodruivenzuur; netto 2 ATP; geen zuurstof nodig.',
  'pyrodruivenzuur':'Stof met 3 C-atomen die bij de glycolyse ontstaat (ook pyruvaat).',
  'citroenzuurcyclus':'Kringloop van reacties in de matrix van het mitochondrion waarin de koolstof uit pyrodruivenzuur vrijkomt als CO₂ en NADH ontstaat. Ook wel Krebscyclus.',
  'ademhalingsketen':'Reeks eiwitten in het binnenmembraan van het mitochondrion die waterstof (elektronen) van NADH doorgeven aan zuurstof (→ water); levert de meeste ATP.',
  'NAD':'NAD⁺ is een drager die waterstof opneemt (wordt NADH) en afgeeft aan de ademhalingsketen.',
  'ethanol':'Alcohol (C₂H₅OH) die gist maakt bij alcoholische gisting.'},
 vragen:[
  {q:'Welke reactievergelijking hoort bij aerobe dissimilatie van glucose?',g:0,o:[['C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O','Juist.',1],['6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂','Dat is fotosynthese.'],['C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂','Dat is alcoholische gisting.']]},
  {q:'Waar in de cel vindt de glycolyse plaats?',g:1,o:[['In het cytoplasma','Daarom kan elke cel glycolyse doen, ook zonder mitochondriën.',1],['In de matrix van het mitochondrion','Daar vindt de citroenzuurcyclus plaats.'],['Op het binnenmembraan van het mitochondrion','Daar zit de ademhalingsketen.']]},
  {q:'In welke fase ontstaat het CO₂ van de aerobe dissimilatie?',g:1,o:[['Vooral in de citroenzuurcyclus (en de stap ervoor)','Daar wordt de koolstof afgesplitst.',1],['In de ademhalingsketen','Daar ontstaat water.'],['In de glycolyse','Daarbij komt geen CO₂ vrij.']]},
  {q:'Waarom stopt de ATP-productie in het mitochondrion zonder zuurstof?',g:1,o:[['Zuurstof is de laatste waterstofacceptor van de ademhalingsketen; zonder O₂ loopt de keten vast.','Dan stopt ook de citroenzuurcyclus.',1],['Zuurstof is nodig voor de glycolyse.','De glycolyse heeft geen zuurstof nodig.'],['Zonder zuurstof is er geen glucose.','Glucose is er wel.']]},
  {q:'Waarom zetten spiercellen pyrodruivenzuur om in melkzuur bij zuurstoftekort?',g:2,o:[['Zo wordt NAD⁺ teruggevormd, zodat de glycolyse door kan gaan.','Dat levert 2 ATP per glucose.',1],['Melkzuur levert veel ATP op.','Melkzuur bevat juist nog veel energie.'],['Om CO₂ te maken.','Bij melkzuurgisting ontstaat geen CO₂.']]},
  {q:'Hoeveel ATP levert een glucosemolecuul ongeveer bij anaerobe dissimilatie?',g:2,o:[['2','Alleen uit de glycolyse.',1],['30','Dat is aeroob.'],['0','De glycolyse levert netto 2 ATP.']]},
  {q:'Waarom is een duurgetrainde wielrenner bij dezelfde snelheid minder ‘verzuurd’ dan een ongetrainde?',g:3,st:'sv',o:[['Zijn spieren hebben meer mitochondriën en haarvaten en werken langer aeroob.','Minder melkzuurgisting.',1],['Hij heeft geen melkzuurgisting meer.','Bij een sprint gebeurt het nog steeds.'],['Hij ademt minder.','Hij kan juist meer zuurstof opnemen.']]},
  {q:'Rode bloedcellen hebben geen mitochondriën. Wat betekent dat?',g:3,st:'v',o:[['Ze halen hun ATP alleen uit glycolyse en maken melkzuur.','Anaerobe dissimilatie.',1],['Ze hebben geen energie nodig.','Ook rode bloedcellen hebben ATP nodig.'],['Ze verbruiken de zuurstof die ze vervoeren.','Zonder mitochondriën verbruiken ze geen zuurstof.']]}]}
};

/* ---------- uitlegtekeningen 3.3 ---------- */
const mk=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const golf=(x,y)=>`<path d="M${x} ${y}c-6 -8 6 -14 0 -22s6 -14 0 -22" stroke="#e05555" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
const mito=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="70" ry="36" fill="#e0703a" stroke="#a8482a" stroke-width="3"/><path d="M-56 0C-48 -26 -40 26 -30 0S-12 -26 -4 0 14 26 22 0 40 -26 48 0" stroke="#f4c28e" stroke-width="5" fill="none"/></g>`;
const fles=(x,y,troebel)=>`<path d="M${x-14} ${y-90}V${y-50}L${x-46} ${y+20}A16 16 0 0 0 ${x-32} ${y+40}H${x+32}A16 16 0 0 0 ${x+46} ${y+20}L${x+14} ${y-50}V${y-90}" fill="none" stroke="#c9d6e0" stroke-width="3"/><path d="M${x-36} ${y}L${x-46} ${y+20}A16 16 0 0 0 ${x-32} ${y+40}H${x+32}A16 16 0 0 0 ${x+46} ${y+20}L${x+36} ${y}Z" fill="${troebel?'#e8e2d0':'#a9d6f0'}" opacity="${troebel?.95:.55}"/>`;
Object.assign(LP['3.3'].fig,{
cel:{titel:'Verbranding in een spiercel',vb:'0 0 1000 340',w3d:'mitochondrion',
 alleen:{oA:['A','B','A2','B2'],oC:['C']},
 bij:'Glucose en zuurstof komen via het bloed de cel in. In de mitochondriën reageren ze tot koolstofdioxide en water. De energie die vrijkomt, gebruikt de cel; een deel wordt warmte. Met de 3D-knop bekijk je een mitochondrion in de cel.',
 svg:`<defs>${mk('pi33','#2fd0c8')}${mk('pu33','#f2bf55')}</defs>
 <rect x="280" y="60" width="440" height="220" rx="80" fill="#d9707a" fill-opacity=".35" stroke="#a8434e" stroke-width="4"/>
 <ellipse cx="380" cy="120" rx="34" ry="24" fill="#6b3fa0"/>${mito(520,190,1.2)}${mito(640,110,.6)}${mito(360,230,.5)}
 <g stroke="#2fd0c8" stroke-width="3.5" marker-end="url(#pi33)"><path d="M120 130H420"/><path d="M120 220H430"/></g>
 <g stroke="#f2bf55" stroke-width="3.5" marker-end="url(#pu33)"><path d="M600 170H880"/><path d="M600 215H880"/></g>
 <g class="t3"><text x="40" y="122">glucose</text><text x="40" y="212">zuurstof</text><text x="890" y="176">koolstofdioxide</text><text x="890" y="221">water</text></g>
 ${golf(520,120)}${golf(550,114)}${golf(580,120)}
 <g class="oA t1" text-anchor="middle"><text x="500" y="312">energie: bewegen, groeien, warmte</text></g>
 <g class="oC t1" text-anchor="middle"><text x="500" y="312">energie: ATP (± 35–40%) + warmte</text></g>`,
 labels:[{t:'mitochondrion',x:520,y:170,lx:660,ly:40,r:1},{t:'verbranding',x:470,y:200,lx:200,ly:300,r:1}]},
kalkwater:{titel:'Koolstofdioxide aantonen met kalkwater',vb:'0 0 1000 300',
 bij:'Links: gewone lucht wordt door kalkwater gepompt. Het blijft lang helder (0,04% CO₂). Rechts: je blaast uitgeademde lucht door kalkwater. Het wordt snel troebel (± 4% CO₂).',
 svg:`${fles(260,200,0)}${fles(740,200,1)}
 <path d="M260 40V220" stroke="#9db0c2" stroke-width="5"/><path d="M740 40V220" stroke="#9db0c2" stroke-width="5"/>
 <g fill="#e8f0f6" opacity=".8">${[0,1,2,3].map(i=>`<circle cx="${250+i*8}" cy="${200-i*10}" r="4"/><circle cx="${730+i*8}" cy="${205-i*12}" r="5"/>`).join('')}</g>
 <g class="t1" text-anchor="middle"><text x="260" y="30">gewone lucht</text><text x="740" y="30">uitgeademde lucht</text></g>
 <g class="t2" text-anchor="middle"><text x="260" y="285">blijft helder</text><text x="740" y="285">wordt troebel</text></g>`,
 labels:[{t:'kalkwater',x:260,y:225,lx:420,ly:225,r:1},{t:'koolstofdioxide',x:740,y:190,lx:850,ly:120,r:1}]},
gisting:{titel:'Gisting: gist zet suiker om zonder zuurstof',vb:'0 0 1000 320',
 bij:'In de fles zitten gist, suiker en water. Zonder zuurstof maakt gist alcohol en koolstofdioxide. Het gas blaast de ballon op. In brooddeeg zorgt hetzelfde gas voor luchtbelletjes: het deeg rijst.',
 svg:`${fles(260,220,0)}<ellipse cx="260" cy="70" rx="44" ry="50" fill="#e05555" opacity=".9"/><path d="M246 116H274V132H246Z" fill="#b84040"/>
 <g fill="#e8e2d0">${[[236,236],[252,248],[270,238],[286,250],[262,226]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/><circle cx="${x+6}" cy="${y-4}" r="3"/>`).join('')}</g>
 <g transform="translate(720 210)"><path d="M-150 60C-150 -20 -80 -70 0 -70S150 -20 150 60Z" fill="#e2c48a" stroke="#a8844a" stroke-width="4"/><g fill="#0b1722" opacity=".55">${[[-80,10,10],[-30,-20,14],[30,0,9],[80,20,12],[-10,30,8],[50,-36,7],[-60,-30,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g></g>
 <g class="t1" text-anchor="middle"><text x="260" y="300">gist + suiker</text><text x="720" y="300">deeg met gist rijst</text></g>`,
 labels:[{t:'gist',x:262,y:240,lx:380,ly:250,r:1},{t:'koolstofdioxide',x:260,y:70,lx:360,ly:50,r:1},{t:'alcohol',x:280,y:220,lx:380,ly:200,r:1}]},
lucht:{titel:'Ingeademde en uitgeademde lucht',vb:'0 0 1000 300',
 bij:'Je cellen gebruiken zuurstof en maken koolstofdioxide. Daarom bevat uitgeademde lucht minder zuurstof (21% → 16%) en veel meer koolstofdioxide (0,04% → 4%). Stikstof (78%) verandert niet.',
 svg:`<g class="t1"><text x="40" y="90">ingeademd</text><text x="40" y="200">uitgeademd</text></g>
 <rect x="200" y="60" width="${21*30}" height="44" rx="6" fill="#2fd0c8"/><rect x="200" y="112" width="4" height="22" fill="#f2bf55"/>
 <rect x="200" y="170" width="${16*30}" height="44" rx="6" fill="#2fd0c8"/><rect x="200" y="222" width="${4*30}" height="22" rx="4" fill="#f2bf55"/>
 <g class="t3"><text x="${210+21*30}" y="90">21% zuurstof</text><text x="214" y="130">0,04% CO₂</text><text x="${210+16*30}" y="200">16% zuurstof</text><text x="${210+4*30}" y="240">4% CO₂</text></g>`,
 labels:[]},
routes:{titel:'Dissimilatie van glucose: met en zonder zuurstof',vb:'0 0 1000 420',
 bij:'De glycolyse in het cytoplasma levert 2 ATP en pyrodruivenzuur. Met zuurstof wordt pyrodruivenzuur in het mitochondrion volledig afgebroken (citroenzuurcyclus en ademhalingsketen): totaal ± 30 ATP. Zonder zuurstof wordt het omgezet in melkzuur of in ethanol + CO₂: totaal 2 ATP.',
 svg:`<defs>${mk('pr33','#e8f0f6')}</defs>
 <rect x="20" y="20" width="960" height="380" rx="40" fill="#1a2f40" stroke="#2b4a62" stroke-width="3"/>
 <rect x="60" y="60" width="200" height="50" rx="10" fill="#0f2231" stroke="#2fd0c8" stroke-width="2"/><text class="t1" text-anchor="middle" x="160" y="91">glucose (6C)</text>
 <rect x="60" y="210" width="200" height="50" rx="10" fill="#0f2231" stroke="#2fd0c8" stroke-width="2"/><text class="t1" text-anchor="middle" x="160" y="235">2 pyrodruivenzuur</text><text class="t2" text-anchor="middle" x="160" y="252">(3C)</text>
 <path d="M160 112V206" stroke="#e8f0f6" stroke-width="3" marker-end="url(#pr33)"/><text class="t3" x="172" y="165">2 ATP</text>
 ${mito(660,150,2.3)}<text class="t1" text-anchor="middle" x="660" y="64">mitochondrion</text>
 <g fill="#0f2231" stroke="#e8f0f6" stroke-width="1.5"><rect x="520" y="128" width="130" height="44" rx="8"/><rect x="680" y="128" width="130" height="44" rx="8"/></g>
 <g class="t2" text-anchor="middle" style="fill:#e8f0f6"><text x="585" y="146">citroenzuur-</text><text x="585" y="162">cyclus</text><text x="745" y="146">ademhalings-</text><text x="745" y="162">keten</text></g>
 <path d="M262 225C340 200 400 170 480 150" stroke="#e8f0f6" stroke-width="3" marker-end="url(#pr33)" fill="none"/><text class="t3" x="300" y="180">met O₂</text>
 <g class="t3"><text x="520" y="250">CO₂</text><text x="700" y="250">O₂ → H₂O</text><text x="850" y="110">± 28 ATP</text></g>
 <path d="M160 262V320" stroke="#e8f0f6" stroke-width="3" marker-end="url(#pr33)"/><text class="t3" x="172" y="300">zonder O₂</text>
 <rect x="40" y="326" width="200" height="50" rx="10" fill="#0f2231" stroke="#f2bf55" stroke-width="2"/><text class="t1" text-anchor="middle" x="140" y="356">melkzuur</text>
 <rect x="280" y="326" width="220" height="50" rx="10" fill="#0f2231" stroke="#f2bf55" stroke-width="2"/><text class="t1" text-anchor="middle" x="390" y="356">ethanol + CO₂</text>
 <g class="t2"><text x="40" y="392">spier, melkzuurbacterie</text><text x="290" y="392">gist</text></g><text class="t2" x="70" y="44">cytoplasma</text>`,
 labels:[
  {t:'glycolyse',x:160,y:160,lx:260,ly:130,r:1},
  {t:'citroenzuurcyclus',x:585,y:172,lx:520,ly:300,r:1},
  {t:'ademhalingsketen',x:745,y:172,lx:780,ly:300,r:1},
  {t:'pyrodruivenzuur',x:160,y:260,lx:280,ly:280,r:1}]}
});
}
