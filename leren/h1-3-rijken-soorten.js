/* BioSphere Leren – 1.3 Ordenen: rijken en soorten. Opbouw: zie js/09-leren.js (varianten A, B, A2, B2; geen C: havo/vwo alleen leerjaar 1).
   Rode draad: een BioBlitz (soortenjacht) op het schoolplein. Hoe orden je alles wat je vindt?
   Overlap: bouw van bacteriën en schimmels staat in 2.2; hier alleen de kenmerken waarmee je indeelt. Gewervelden/ongewervelden: 4.2. */
{
/* ---------- A: basis/kader, leerjaar 1–2 ---------- */
const uA=[
 `<h2>Soortenjacht op het schoolplein</h2>`,
 St('e',`<p>Je klas doet een soortenjacht. In één uur zoek je zo veel mogelijk soorten op het schoolplein. Je vindt een madeliefje, mos, een mier, een merel, een paddenstoel en een pissebed. In een plas zitten ook nog heel veel ${Bg('bacteriën','bacterie')}, maar die zie je niet.</p><p>Al die organismen moet je ordenen. Dat doe je door ze in groepen te verdelen. Organismen in dezelfde groep hebben dezelfde ${Bg('kenmerken','kenmerk')}.</p>`),
 St('sv',`<p>Je klas doet mee aan een BioBlitz: een soortenjacht. In één uur noteer je alles wat leeft op het schoolplein en in het plantsoen ernaast. Na een uur staat er een lange lijst: madeliefje, paardenbloem, mos, gras, een eik, mieren, een merel, een pissebed, een regenworm, een inktzwam (een paddenstoel) en groene aanslag op een muur. In een plas zitten miljoenen ${Bg('bacteriën','bacterie')} die je niet kunt zien.</p><p>Hoe breng je orde in zo’n lijst? Net als in een supermarkt: daar liggen niet alle producten door elkaar, maar zuivel bij zuivel en groente bij groente. Biologen ordenen organismen ook in groepen. Organismen in dezelfde groep hebben dezelfde ${Bg('kenmerken','kenmerk')}. Een kenmerk is een eigenschap die je kunt waarnemen, zoals ‘heeft bladgroen’ of ‘heeft zes poten’.</p>`),
 `<h2>Vier rijken</h2>`,
 St('e',`<p>De grootste groepen heten ${Bg('rijken','rijk')}. Er zijn vier rijken:</p><ul><li>${Bg('bacteriën','bacterie')}: heel klein, één cel, <b>geen celkern</b>.</li><li>${Bg('schimmels','schimmel')}: geen bladgroen, leven van resten van andere organismen. Paddenstoelen en gist zijn schimmels.</li><li>${Bg('planten','plant')}: hebben ${Bg('bladgroen')} en maken zelf hun voedsel met licht.</li><li>${Bg('dieren','dier')}: geen bladgroen, eten planten of andere dieren, kunnen zich meestal verplaatsen.</li></ul>`),
 St('sv',`<p>De grootste groepen in de indeling heten ${Bg('rijken','rijk')}. In deze methode gebruiken we er vier. Om te bepalen bij welk rijk een organisme hoort, kijk je naar een paar kenmerken: heeft de cel een ${Bg('celkern')}? Een ${Bg('celwand')}? ${Bg('bladgroen')}? En hoe komt het organisme aan voedsel?</p>
 <p><b>Bacteriën</b> (${Bg('bacteriën','bacterie')}) bestaan uit één cel zonder celkern. Ze zijn zo klein dat je een microscoop nodig hebt. Ze leven overal: in de bodem, in water, in je darmen (${Rf('2.2')}).</p>
 <p><b>Schimmels</b> (${Bg('schimmels','schimmel')}) hebben cellen met een celkern en een celwand, maar geen bladgroen. Ze kunnen dus geen voedsel maken. Ze halen voedingsstoffen uit dode resten of uit levende organismen. De inktzwam op het schoolplein is het deel van een schimmel dat sporen maakt; de rest bestaat uit dunne ${Bg('schimmeldraden','schimmeldraad')} in de grond. Ook gist en broodschimmel zijn schimmels.</p>
 <p><b>Planten</b> (${Bg('planten','plant')}) hebben cellen met een celkern, een celwand en ${Bg('bladgroenkorrels','bladgroen')}. Met de energie van licht maken ze zelf voedsel (${Rf('3.2')}). Ze staan vast op één plek. Madeliefje, mos, gras en eik zijn planten.</p>
 <p><b>Dieren</b> (${Bg('dieren','dier')}) hebben cellen met een celkern, maar zonder celwand en zonder bladgroen. Ze eten planten, andere dieren of resten. De meeste dieren kunnen zich verplaatsen. Mier, merel, pissebed en regenworm zijn dieren. En jij ook.</p>`),
 {fig:'rijken'},
 `<table class="lr-tab"><tr><th>Kenmerk</th><th>bacteriën</th><th>schimmels</th><th>planten</th><th>dieren</th></tr>
 <tr><td>celkern</td><td>nee</td><td>ja</td><td>ja</td><td>ja</td></tr>
 <tr><td>celwand</td><td>ja</td><td>ja</td><td>ja</td><td>nee</td></tr>
 <tr><td>bladgroen</td><td>nee (een paar soorten wel)</td><td>nee</td><td>ja</td><td>nee</td></tr>
 <tr><td>voedsel</td><td>meestal uit resten of andere organismen</td><td>uit resten of andere organismen</td><td>maken ze zelf met licht</td><td>eten planten of dieren</td></tr>
 <tr><td>aantal cellen</td><td>één</td><td>één (gist) of veel</td><td>veel</td><td>veel</td></tr></table>`,
 St('v',`<div class="lr-ctx"><b>En virussen?</b> Virussen horen bij geen enkel rijk. Ze bestaan niet uit een cel en hebben niet alle levenskenmerken (${Rf('1.1')}, ${Rf('2.2')}). Biologen noemen ze daarom meestal geen organismen.</div>`),
 `<h2>Soorten</h2>`,
 St('e',`<p>Binnen een rijk zijn er heel veel kleinere groepen. De kleinste groep is de ${Bg('soort')}. Organismen van dezelfde soort lijken op elkaar en kunnen samen jongen krijgen. Die jongen kunnen later zelf ook weer jongen krijgen.</p><p>Een paard en een ezel kunnen samen een jong krijgen: een muilezel. Maar een muilezel kan zelf geen jongen krijgen. Daarom zijn paard en ezel twee verschillende soorten.</p><p>Alle honden zijn één soort, hoe verschillend ze er ook uitzien. Een labrador en een poedel kunnen samen jongen krijgen die zelf ook weer jongen kunnen krijgen. De verschillende groepen honden heten ${Bg('rassen','ras')}.</p>`),
 St('sv',`<p>Elk rijk is verdeeld in steeds kleinere groepen. Hoe kleiner de groep, hoe meer kenmerken de organismen gemeen hebben. De kleinste groep is de ${Bg('soort')}: organismen die met elkaar <b>vruchtbare nakomelingen</b> kunnen krijgen. Vruchtbaar betekent: de jongen kunnen later zelf ook weer jongen krijgen.</p><p>Een paard en een ezel lijken op elkaar en kunnen samen een jong krijgen: een muilezel. Maar een muilezel is (bijna altijd) onvruchtbaar. Paard en ezel zijn dus twee verschillende soorten.</p><p>Een chihuahua en een Duitse herder zien er heel anders uit. Toch kunnen ze samen vruchtbare pups krijgen. Alle honden horen dus tot één soort. De verschillende groepen honden zijn ${Bg('rassen','ras')}: groepen binnen een soort die mensen hebben gefokt op bepaalde kenmerken (${Rf('6.10')}).</p>`),
 {fig:'soort'},
 `<h2>Namen van soorten</h2>`,
 St('e',`<p>Elke soort heeft een Nederlandse naam, zoals ‘madeliefje’. Maar in andere landen heet die plant anders. Daarom heeft elke soort ook een ${Bg('wetenschappelijke naam')} in het Latijn. Die is overal op de wereld hetzelfde. Het madeliefje heet <i>Bellis perennis</i>. De mens heet <i>Homo sapiens</i>.</p>`),
 St('sv',`<p>Een merel heet in het Engels <i>blackbird</i> en in het Duits <i>Amsel</i>. Om verwarring te voorkomen heeft elke soort een ${Bg('wetenschappelijke naam')}, die overal ter wereld hetzelfde is. Die naam bestaat uit twee delen en wordt schuin geschreven. De merel heet <i>Turdus merula</i>, het madeliefje <i>Bellis perennis</i> en de mens <i>Homo sapiens</i>. De Zweedse bioloog Carl Linnaeus bedacht dit systeem rond 1750.</p>`)];

/* ---------- B en B2: indeling van rijk tot soort ---------- */
const trap=[
 `<h2>Van rijk tot soort</h2>`,
 St('e',`<p>Tussen rijk en soort liggen nog meer groepen: rijk → stam → klasse → orde → familie → geslacht → soort. Hoe lager in het rijtje, hoe meer de organismen op elkaar lijken.</p>`),
 St('sv',`<p>Tussen rijk en soort liggen nog vijf niveaus. Samen vormen ze een vaste volgorde: ${Bg('rijk')} → ${Bg('stam')} → ${Bg('klasse')} → ${Bg('orde')} → ${Bg('familie')} → ${Bg('geslacht')} → ${Bg('soort')}. Je kunt het vergelijken met een adres: land, provincie, stad, wijk, straat, huisnummer. Hoe verder je komt, hoe kleiner de groep en hoe meer kenmerken de organismen gemeen hebben. Bij planten heet de stam een <i>afdeling</i>.</p><p>Zo is de indeling van de huiskat:</p>`),
 `<table class="lr-tab"><tr><th>Groep</th><th>Huiskat</th><th>Wie horen er nog meer bij?</th></tr>
 <tr><td>rijk</td><td>dieren</td><td>alle dieren: mier, merel, regenworm …</td></tr>
 <tr><td>stam</td><td>chordadieren (gewervelde dieren)</td><td>vissen, kikkers, slangen, vogels, zoogdieren</td></tr>
 <tr><td>klasse</td><td>zoogdieren</td><td>hond, koe, walvis, mens</td></tr>
 <tr><td>orde</td><td>roofdieren</td><td>hond, vos, beer, zeehond</td></tr>
 <tr><td>familie</td><td>katachtigen</td><td>leeuw, tijger, lynx</td></tr>
 <tr><td>geslacht</td><td><i>Felis</i></td><td>wilde kat, zandkat</td></tr>
 <tr><td>soort</td><td><i>Felis catus</i> (huiskat)</td><td>alleen huiskatten</td></tr></table>`,
 {fig:'trechter'},
 St('sv',`<p>Nu snap je ook de wetenschappelijke naam beter. Het eerste deel is de naam van het ${Bg('geslacht')} (met een hoofdletter), het tweede deel geeft de soort binnen dat geslacht aan (met een kleine letter). Leeuw (<i>Panthera leo</i>) en tijger (<i>Panthera tigris</i>) horen tot hetzelfde geslacht. Aan de naam zie je dus meteen dat ze nauw verwant zijn.</p>`)];

LP['1.3']={
fig:{},
begr:{
 'kenmerk':'Eigenschap van een organisme die je kunt waarnemen of meten, zoals ‘heeft bladgroen’ of ‘heeft zes poten’.',
 'rijk':'Grootste groep in de indeling van organismen. Wij gebruiken vier rijken: bacteriën, schimmels, planten en dieren.',
 'bacterie':'Organisme van één cel zonder celkern. Bacteriën vormen een eigen rijk.',
 'schimmel':'Organisme met cellen met een celkern en celwand, zonder bladgroen. Leeft van dode resten of andere organismen. Paddenstoelen, broodschimmel en gist zijn schimmels.',
 'plant':'Organisme met cellen met een celkern, celwand en bladgroenkorrels. Maakt zelf voedsel met licht (fotosynthese).',
 'dier':'Organisme met cellen met een celkern, zonder celwand en bladgroen. Eet andere organismen; kan zich meestal verplaatsen.',
 'celkern':'Deel van de cel met het DNA. Bacteriën hebben geen celkern.',
 'celwand':'Stevige laag om de cel van bacteriën, schimmels en planten. Dierlijke cellen hebben geen celwand.',
 'bladgroen':'Groene kleurstof in de bladgroenkorrels van planten. Vangt licht op voor de fotosynthese.',
 'schimmeldraad':'Dunne draad van schimmelcellen. Veel schimmeldraden samen heten een zwamvlok.',
 'soort':'Groep organismen die met elkaar vruchtbare nakomelingen kunnen krijgen. De kleinste groep in de indeling.',
 'ras':'Groep binnen een soort met eigen kenmerken, meestal door mensen gefokt. Bijvoorbeeld labrador of poedel.',
 'wetenschappelijke naam':'Naam van een soort in het Latijn, uit twee delen: geslacht + soortaanduiding. Bijvoorbeeld Homo sapiens. Overal ter wereld hetzelfde.'},
A:{min:20,
 doelen:['Je kunt uitleggen waarom biologen organismen ordenen in groepen.','Je kunt de vier rijken noemen en bij elk rijk kenmerken en voorbeelden geven.','Je kunt uitleggen wat een soort is.','Je kunt uitleggen waarom een soort een wetenschappelijke naam heeft.'],
 waarom:[St('e',`<p>Er leven miljoenen soorten op aarde. Als je ze in groepen verdeelt, kun je ze beter leren kennen en terugvinden.</p>`),
  St('sv',`<p>Biologen kennen nu ongeveer 2 miljoen soorten, en elk jaar komen er duizenden bij. Zonder ordening zou je door de bomen het bos niet meer zien. Door organismen in groepen te verdelen, kun je ze terugvinden en vergelijken. En als je weet bij welke groep een onbekend organisme hoort, weet je meteen al veel over hoe het leeft.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Waarneming.nl.</b> Bij een soortenjacht gebruiken mensen vaak een app die een foto herkent. De app geeft de Nederlandse én de wetenschappelijke naam. Zo kunnen onderzoekers alle waarnemingen in Nederland samenvoegen.</p>`,
  St('sv',`<p><b>Champignons in de groenteafdeling.</b> In de supermarkt liggen champignons bij de groente. Maar biologisch gezien is een champignon geen plant: hij heeft geen bladgroen en maakt zelf geen voedsel. Het is een schimmel.</p>`)],
 verdieping:[`<p>De meeste soorten op aarde zijn insecten. Van de kevers alleen zijn al ongeveer 400 000 soorten beschreven. Onderzoekers denken dat er in totaal misschien wel 8 miljoen soorten zijn, waarvan de meeste nog geen naam hebben.</p>`],
 kennen:['Vier rijken: bacteriën, schimmels, planten, dieren, met kenmerken (celkern, celwand, bladgroen, voedsel) en voorbeelden.','Soort: organismen die samen vruchtbare nakomelingen kunnen krijgen.','Rassen horen bij dezelfde soort.','Een soort heeft een wetenschappelijke naam, overal ter wereld hetzelfde.',St('v','Virussen horen bij geen enkel rijk.')],
 vragen:[
  {q:'Bij welk rijk hoort een paddenstoel?',g:1,o:[['Planten','Een paddenstoel heeft geen bladgroen.'],['Schimmels','Hij leeft van resten en heeft geen bladgroen.',1],['Dieren','Een paddenstoel eet niet en beweegt niet.']]},
  {q:'Welk kenmerk hebben alleen planten?',g:1,o:[['Bladgroen','Daarmee maken ze zelf voedsel.',1],['Een celkern','Ook schimmels en dieren hebben een celkern.'],['Een celwand','Ook schimmels en bacteriën hebben een celwand.']]},
  {q:'Welk organisme heeft geen celkern?',g:1,o:[['Een bacterie','Het DNA ligt los in de cel.',1],['Een mier','Dieren hebben cellen met een celkern.'],['Gras','Planten hebben cellen met een celkern.']]},
  {q:'Een paard en een ezel krijgen een muilezel. De muilezel kan geen jongen krijgen. Wat zeg je over paard en ezel?',g:2,o:[['Het zijn twee verschillende soorten.','Ze krijgen geen vruchtbare nakomelingen.',1],['Het is één soort.','Dan zou de muilezel vruchtbaar zijn.'],['Het zijn twee rassen.','Rassen horen bij dezelfde soort.']]},
  {q:'Waarom heeft een soort een wetenschappelijke naam?',g:3,o:[['Die is overal op de wereld hetzelfde.','Zo begrijpen biologen uit alle landen elkaar.',1],['Omdat Nederlandse namen te kort zijn.','Het gaat om verwarring tussen talen.'],['Omdat alleen biologen de soort mogen noemen.','Iedereen mag de naam gebruiken.']]},
  {q:'Waarom ordenen biologen organismen?',g:0,o:[['Om ze beter te kunnen vergelijken en terugvinden','Net als producten in een supermarkt.',1],['Om te weten welke het grootst is','Grootte is niet de reden.'],['Omdat de wet dat zegt','Er is geen wet voor.']]},
  {q:'Een labrador en een poedel krijgen pups die later zelf ook pups krijgen. Wat weet je dan?',g:2,st:'sv',o:[['Ze horen tot dezelfde soort; het zijn verschillende rassen.','Vruchtbare nakomelingen: één soort.',1],['Het zijn verschillende soorten.','Dan zouden de pups onvruchtbaar zijn.'],['Het zijn verschillende rijken.','Beide zijn dieren.']]},
  {q:'Bij welk rijk horen virussen?',g:1,st:'v',o:[['Bij geen enkel rijk','Ze bestaan niet uit een cel.',1],['Bij de bacteriën','Bacteriën zijn cellen, virussen niet.'],['Bij de dieren','Virussen zijn geen dieren.']]}]},

/* ---------- B: gt/havo/vwo, leerjaar 1–2 ---------- */
B:{min:30,
 doelen:['Je kunt uitleggen hoe biologen organismen ordenen op grond van kenmerken.','Je kunt de vier rijken noemen en organismen indelen met de kenmerken celkern, celwand, bladgroen en voedselopname.','Je kunt de indeling van rijk tot soort op volgorde zetten en uitleggen dat organismen in een kleinere groep meer kenmerken gemeen hebben.','Je kunt uitleggen wat een soort is en hoe een wetenschappelijke naam is opgebouwd.'],
 waarom:[St('e',`<p>Er zijn miljoenen soorten. Door ze te ordenen in groepen, leer je ze kennen en kun je ze vergelijken.</p>`),
  St('sv',`<p>Ongeveer 2 miljoen soorten zijn beschreven, en elk jaar komen er zo’n 15 000 nieuwe bij. Een goede ordening werkt als een kaart: als je weet in welke groep een onbekend organisme hoort, kun je al veel voorspellen. Is het een zoogdier, dan weet je dat het jongen zoogt en een constante lichaamstemperatuur heeft, ook als je het dier zelf nog nooit hebt gezien.</p>`)],
 uitleg:[...uA,...trap,
  St('v',`<div class="lr-ctx"><b>Ordenen is verwantschap.</b> Vroeger deelden biologen organismen alleen in op uiterlijk. Tegenwoordig vergelijken ze ook het DNA. Organismen in dezelfde groep stammen af van een gemeenschappelijke voorouder. Daarom is een walvis een zoogdier en geen vis, ook al zwemt hij: hij ademt met longen en zoogt zijn jongen. Soms leidt DNA-onderzoek tot verrassingen: schimmels blijken nauwer verwant aan dieren dan aan planten (${Rf('6.11')}).</div>`)],
 voorbeelden:[`<p><b>Spin of insect?</b> Een spin heeft acht poten en twee lichaamsdelen, een insect zes poten en drie lichaamsdelen. Daarom horen ze in een andere klasse, al horen ze allebei tot de stam geleedpotigen (${Rf('4.2')}).</p>`,
  St('sv',`<p><b>Mensapen.</b> De mens (<i>Homo sapiens</i>) hoort tot de familie mensachtigen, samen met de chimpansee (<i>Pan troglodytes</i>), de gorilla en de orang-oetan. Het DNA van mens en chimpansee is voor ongeveer 98 procent hetzelfde.</p>`)],
 verdieping:[`<p>Niet alle biologen gebruiken vier rijken. Veel boeken noemen ook de <b>protisten</b>: organismen met een celkern die niet in de andere rijken passen, zoals het pantoffeldiertje en veel algen. En de <b>archaea</b> lijken op bacteriën, maar verschillen er in hun stofwisseling en DNA zo sterk van dat ze een eigen groep vormen. De indeling verandert dus mee met nieuwe kennis.</p>`,
  St('v',`<p>Sommige bacteriën hebben wel bladgroen-achtige kleurstoffen en doen aan fotosynthese: de cyanobacteriën. Ze maakten miljarden jaren geleden de eerste zuurstof op aarde. De bladgroenkorrels van planten zijn waarschijnlijk ontstaan uit zulke bacteriën.</p>`)],
 kennen:['Vier rijken met kenmerken (celkern, celwand, bladgroen, voedsel) en voorbeelden.','Indeling: rijk → stam → klasse → orde → familie → geslacht → soort; kleinere groep = meer gemeenschappelijke kenmerken.','Soort: organismen die samen vruchtbare nakomelingen kunnen krijgen; rassen.','Wetenschappelijke naam: geslachtsnaam + soortaanduiding, schuin geschreven.',St('v','Indeling weerspiegelt verwantschap; virussen horen bij geen rijk.')],
 begr:{'stam':'Groep in de indeling tussen rijk en klasse, bijvoorbeeld chordadieren of geleedpotigen. Bij planten: afdeling.','klasse':'Groep in de indeling tussen stam en orde, bijvoorbeeld zoogdieren of insecten.','orde':'Groep in de indeling tussen klasse en familie, bijvoorbeeld roofdieren.','familie':'Groep in de indeling tussen orde en geslacht, bijvoorbeeld katachtigen.','geslacht':'Groep nauw verwante soorten. Het eerste deel van de wetenschappelijke naam, bijvoorbeeld Panthera.'},
 vragen:[
  {q:'Een organisme heeft cellen met een celkern en een celwand, maar geen bladgroen. Bij welk rijk hoort het?',g:1,o:[['Schimmels','Celkern + celwand, geen bladgroen.',1],['Planten','Planten hebben bladgroen.'],['Bacteriën','Bacteriën hebben geen celkern.']]},
  {q:'Welke volgorde is goed?',g:2,o:[['rijk → stam → klasse → orde → familie → geslacht → soort','Van groot naar klein.',1],['rijk → klasse → stam → familie → orde → geslacht → soort','Stam komt vóór klasse, orde vóór familie.'],['soort → geslacht → rijk → familie','Dat klopt niet.']]},
  {q:'Leeuw en tijger horen tot hetzelfde geslacht, huiskat en leeuw tot dezelfde familie. Welke twee zijn het nauwst verwant?',g:2,o:[['Leeuw en tijger','Hetzelfde geslacht is een kleinere groep dan dezelfde familie.',1],['Huiskat en leeuw','Familie is een grotere groep dan geslacht.'],['Huiskat en tijger','Die delen alleen de familie.']]},
  {q:'Wat betekent ‘Panthera’ in de naam Panthera leo?',g:3,o:[['De naam van het geslacht','Het eerste deel, met hoofdletter.',1],['De naam van de familie','De familie is katachtigen.'],['De naam van de soort','De soort is Panthera leo: beide delen samen.']]},
  {q:'Wanneer horen twee organismen tot dezelfde soort?',g:3,o:[['Als ze samen vruchtbare nakomelingen kunnen krijgen','Dat is de definitie van een soort.',1],['Als ze er hetzelfde uitzien','Rassen zien er heel verschillend uit en horen toch tot één soort.'],['Als ze in hetzelfde gebied leven','Ook verschillende soorten leven samen.']]},
  {q:'Hoe hoger een groep in de indeling, hoe …',g:2,st:'es',o:[['meer soorten erin en hoe minder kenmerken ze gemeen hebben','Een rijk is groot en divers.',1],['minder soorten erin','Een rijk bevat juist de meeste soorten.'],['meer kenmerken gemeen','Dat geldt juist voor kleine groepen.']]},
  {q:'Hoe kan het dat een walvis een zoogdier is en geen vis?',g:0,st:'sv',o:[['Hij heeft de kenmerken van zoogdieren: longen, haar (bij de geboorte) en hij zoogt zijn jongen.','Indelen gaat op kenmerken en verwantschap, niet op leefomgeving.',1],['Omdat hij te groot is voor een vis.','Grootte telt niet.'],['Omdat hij in zout water leeft.','Ook veel vissen leven in zout water.']]},
  {q:'Waarom gebruiken biologen tegenwoordig ook DNA bij het indelen?',g:0,st:'v',o:[['DNA laat zien hoe nauw organismen verwant zijn.','Uiterlijk kan misleiden; DNA toont gemeenschappelijke afstamming.',1],['Omdat je DNA met het blote oog kunt zien.','DNA zie je niet met het blote oog.'],['Omdat alleen dieren DNA hebben.','Alle organismen hebben DNA.']]}]},

/* ---------- A2: basis/kader, leerjaar 3–4 (examenstof) ---------- */
A2:{min:20,
 voorkennis:`<p>In de onderbouw heb je de vier rijken en het begrip soort geleerd. Lees de uitleg nog eens door. Nieuw is het deel <b>Examen: bij welk rijk?</b>. Oefen daarna met de examenvragen.</p>`,
 doelen:['Je kunt de vier rijken noemen met hun kenmerken.','Je kunt een organisme bij het goede rijk indelen met behulp van kenmerken.','Je kunt uitleggen wat een soort is.','Je kunt de wetenschappelijke naam van een soort herkennen.'],
 uitleg:uA.concat([`<h2>Examen: bij welk rijk?</h2><p>Op het examen krijg je vaak een beschrijving van een organisme. Werk dan met vragen:</p><ol><li>Heeft de cel een celkern? Nee → <b>bacteriën</b>.</li><li>Heeft het bladgroen? Ja → <b>planten</b>.</li><li>Heeft het een celwand? Ja → <b>schimmels</b>. Nee → <b>dieren</b>.</li></ol><p>Dit is eigenlijk al een kleine determineertabel (${Rf('1.4')}).</p>`,
  St('sv',`<div class="lr-ctx"><b>Valkuilen.</b> Een paddenstoel lijkt op een plant, maar is een schimmel (geen bladgroen). Een spons of koraal lijkt op een plant, maar is een dier (geen celwand, geen bladgroen). Gist is een schimmel van één cel, maar geen bacterie: gist heeft een celkern.</div>`)]),
 kennen:['Vier rijken met kenmerken en voorbeelden.','Indelen met vragen: celkern? bladgroen? celwand?','Soort: vruchtbare nakomelingen. Rassen horen bij één soort.','Wetenschappelijke naam uit twee delen.'],
 vragen:[
  {q:'Examenvraag: een organisme bestaat uit één cel met een celkern en een celwand, zonder bladgroen. Wat is het?',g:1,o:[['Een gist (schimmel)','Eencellig, met celkern en celwand, zonder bladgroen.',1],['Een bacterie','Een bacterie heeft geen celkern.'],['Een plant','Een plant heeft bladgroen.']]},
  {q:'Examenvraag: koraal ziet eruit als een plant. Bij welk rijk hoort het?',g:1,o:[['Dieren','Koraal heeft geen celwand en geen bladgroen; het vangt voedsel.',1],['Planten','Koraal maakt zelf geen voedsel met bladgroen.'],['Schimmels','Koraalcellen hebben geen celwand.']]},
  {q:'Welke kenmerken hebben planten?',g:0,o:[['Celkern, celwand en bladgroen','Daarmee maken ze zelf voedsel.',1],['Geen celkern, wel celwand','Dat zijn bacteriën.'],['Celkern, geen celwand, geen bladgroen','Dat zijn dieren.']]},
  {q:'Een tijger en een leeuw krijgen in een dierentuin een jong (een tijgon). Tijgons zijn meestal onvruchtbaar. Wat betekent dat?',g:2,o:[['Tijger en leeuw zijn verschillende soorten.','Geen vruchtbare nakomelingen.',1],['Tijger en leeuw zijn één soort.','Dan zouden de jongen vruchtbaar zijn.'],['Tijgons zijn een nieuw rijk.','Ze zijn dieren.']]},
  {q:'Welke naam is een wetenschappelijke naam?',g:3,o:[['Bellis perennis','Twee delen, Latijn, overal hetzelfde.',1],['Madeliefje','Dat is de Nederlandse naam.'],['Daisy','Dat is de Engelse naam.']]},
  {q:'Welk organisme hoort niet bij hetzelfde rijk als de andere drie?',g:1,st:'sv',o:[['Champignon','Een schimmel; de andere drie zijn planten.',1],['Mos','Een plant.'],['Gras','Een plant.']]}]},

/* ---------- B2: gt 3–4 (examenstof) ---------- */
B2:{min:30,
 voorkennis:`<p>Je kent de vier rijken en het begrip soort uit de onderbouw. Nu werk je met de hele indeling van rijk tot soort en leer je examenvragen over indelen beantwoorden.</p>`,
 doelen:['Je kunt organismen met kenmerken indelen in de vier rijken.','Je kunt de indeling van rijk tot soort gebruiken en uitleggen wat dat zegt over verwantschap.','Je kunt uitleggen wat een soort is en het verschil tussen soort en ras.','Je kunt uit een wetenschappelijke naam afleiden welke soorten tot hetzelfde geslacht horen.'],
 uitleg:[`<h2>Ordenen op kenmerken</h2><p>Biologen delen organismen in op grond van ${Bg('kenmerken','kenmerk')}. De grootste groepen zijn de vier ${Bg('rijken','rijk')}: ${Bg('bacteriën','bacterie')}, ${Bg('schimmels','schimmel')}, ${Bg('planten','plant')} en ${Bg('dieren','dier')}. Je deelt in met de kenmerken ${Bg('celkern')}, ${Bg('celwand')}, ${Bg('bladgroen')} en de manier van voedsel opnemen.</p>`,
  {fig:'rijken'},uA[7],
  ...trap,
  `<h2>Soort en ras</h2><p>Een ${Bg('soort')} is een groep organismen die met elkaar vruchtbare nakomelingen kunnen krijgen. Een ${Bg('ras')} is een groep binnen een soort met eigen, meestal door de mens geselecteerde kenmerken. Rassen van één soort kunnen met elkaar vruchtbare nakomelingen krijgen.</p>`,
  {fig:'soort'},
  St('sv',`<p>Waarom is ‘vruchtbare nakomelingen’ het criterium, en niet ‘lijken op elkaar’? Omdat uiterlijk misleidt. Mannetjes en vrouwtjes van een soort kunnen heel verschillend zijn (denk aan de fazant), en verschillende soorten kunnen sterk op elkaar lijken (fitis en tjiftjaf, twee zangvogeltjes, herken je vooral aan hun zang). Alleen als twee groepen geen vruchtbare nakomelingen meer kunnen krijgen, blijven hun eigenschappen gescheiden. Zo ontstaan nieuwe soorten (${Rf('6.11')}).</p>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: verwantschap aflezen.</b> Krijg je een tabel met de indeling van een paar soorten, zoek dan de kleinste groep die ze gemeen hebben. Hoe kleiner die groep, hoe nauwer de verwantschap. Twee soorten met dezelfde geslachtsnaam zijn nauwer verwant dan twee soorten die alleen dezelfde familie delen.</div>`)],
 voorbeelden:[`<p><b>De wolf terug in Nederland.</b> Sinds 2015 leven er weer wolven (<i>Canis lupus</i>) in Nederland. De hond stamt af van de wolf en hoort tot hetzelfde geslacht <i>Canis</i>. Honden en wolven kunnen zelfs vruchtbare jongen krijgen. Daarom beschouwen veel biologen de hond als een gedomesticeerde vorm van de wolf.</p>`],
 kennen:['Vier rijken met kenmerken en voorbeelden; indelen met kenmerken.','Indeling rijk → stam → klasse → orde → familie → geslacht → soort; verwantschap aflezen.','Soort en ras.','Wetenschappelijke naam: geslachtsnaam + soortaanduiding.'],
 begr:{'stam':'Groep in de indeling tussen rijk en klasse, bijvoorbeeld chordadieren of geleedpotigen. Bij planten: afdeling.','klasse':'Groep in de indeling tussen stam en orde, bijvoorbeeld zoogdieren of insecten.','orde':'Groep in de indeling tussen klasse en familie, bijvoorbeeld roofdieren.','familie':'Groep in de indeling tussen orde en geslacht, bijvoorbeeld katachtigen.','geslacht':'Groep nauw verwante soorten. Het eerste deel van de wetenschappelijke naam, bijvoorbeeld Panthera.'},
 vragen:[
  {q:'Examenvraag: welke twee organismen zijn het nauwst verwant? Bruine beer (Ursus arctos), ijsbeer (Ursus maritimus), reuzenpanda (Ailuropoda melanoleuca).',g:3,o:[['Bruine beer en ijsbeer','Zelfde geslacht Ursus.',1],['IJsbeer en reuzenpanda','Ander geslacht.'],['Bruine beer en reuzenpanda','Ander geslacht.']]},
  {q:'Welke groep is het kleinst?',g:1,o:[['Geslacht','Alleen soort is nog kleiner.',1],['Orde','Een orde bevat meerdere families.'],['Klasse','Een klasse bevat meerdere ordes.']]},
  {q:'Een organisme heeft cellen zonder celkern. Bij welk rijk hoort het?',g:0,o:[['Bacteriën','Als enige rijk zonder celkern.',1],['Schimmels','Schimmels hebben een celkern.'],['Dieren','Dieren hebben een celkern.']]},
  {q:'Fitis en tjiftjaf lijken sterk op elkaar maar krijgen samen geen jongen. Wat concludeer je?',g:2,o:[['Het zijn twee soorten.','Geen (vruchtbare) nakomelingen.',1],['Het zijn twee rassen.','Rassen krijgen wel vruchtbare jongen.'],['Het is één soort, want ze lijken op elkaar.','Uiterlijk is niet het criterium.']]},
  {q:'Waarom zijn alle hondenrassen één soort?',g:2,o:[['Ze kunnen met elkaar vruchtbare nakomelingen krijgen.','Dat is het criterium voor een soort.',1],['Ze zien er hetzelfde uit.','Hondenrassen zien er juist heel verschillend uit.'],['Ze leven allemaal bij mensen.','Leefplaats is geen criterium.']]},
  {q:'Hoe schrijf je een wetenschappelijke naam?',g:3,st:'sv',o:[['Schuin; geslachtsnaam met hoofdletter, soortaanduiding met kleine letter','Bijvoorbeeld Homo sapiens.',1],['Allebei met hoofdletters','De soortaanduiding begint met een kleine letter.'],['Alleen de soortaanduiding','Het zijn altijd twee delen.']]}]}
};

/* ---------- uitlegtekeningen 1.3 ---------- */
Object.assign(LP['1.3'].fig,{
rijken:{titel:'Vier rijken: een voorbeeld van elk',vb:'0 0 1000 330',w3d:'rijken',
 bij:'Links een bacterie (sterk vergroot; geen celkern). Dan een schimmel: de paddenstoel boven de grond en schimmeldraden in de grond. Dan een plant met bladgroen. Rechts een dier: een mier. Met de 3D-knop bekijk je de rijken in 3D.',
 svg:`<g fill="#0f2231" stroke="#2b4a62" stroke-width="2"><rect x="10" y="20" width="235" height="250" rx="14"/><rect x="258" y="20" width="235" height="250" rx="14"/><rect x="506" y="20" width="235" height="250" rx="14"/><rect x="754" y="20" width="235" height="250" rx="14"/></g>
 <circle cx="128" cy="140" r="86" fill="#16283a" stroke="#3a5a76" stroke-dasharray="5 4"/>
 <rect x="70" y="118" width="116" height="44" rx="22" fill="#c9a46a" stroke="#8a6a35" stroke-width="3"/><rect x="78" y="125" width="100" height="30" rx="15" fill="#f3e6c4"/><path d="M110 140q6-8 12 0t12 0t12 0" fill="none" stroke="#6b3fa0" stroke-width="2.4"/><path d="M186 140c10-10 20 10 30 0" fill="none" stroke="#d8b77a" stroke-width="2.5"/>
 <rect x="258" y="190" width="235" height="80" fill="#3a2a1a"/><path d="M290 190V270M258 190H493" stroke="none"/>
 <g fill="none" stroke="#e8e2d0" stroke-width="1.6" opacity=".85"><path d="M376 196C350 210 320 220 290 244M376 196C380 220 360 240 340 262M376 196C400 214 430 222 470 232M376 196C392 226 410 246 440 262M376 196C360 230 380 250 370 266"/></g>
 <rect x="366" y="130" width="20" height="62" rx="6" fill="#efe6cf"/><path d="M320 140C320 96 432 96 432 140Z" fill="#c8955a" stroke="#8a6036" stroke-width="2"/><g fill="#efe6cf"><circle cx="350" cy="120" r="5"/><circle cx="394" cy="112" r="4"/><circle cx="410" cy="128" r="3.5"/></g>
 <rect x="506" y="214" width="235" height="56" fill="#3a2a1a"/>
 <path d="M624 214V120" stroke="#4f8a33" stroke-width="5"/><g fill="#4fae58"><ellipse cx="596" cy="186" rx="26" ry="10" transform="rotate(-25 596 186)"/><ellipse cx="652" cy="166" rx="26" ry="10" transform="rotate(25 652 166)"/></g>
 <g fill="#fff"><ellipse cx="624" cy="94" rx="6" ry="16"/><ellipse cx="624" cy="94" rx="6" ry="16" transform="rotate(45 624 110)"/><ellipse cx="624" cy="94" rx="6" ry="16" transform="rotate(90 624 110)"/><ellipse cx="624" cy="94" rx="6" ry="16" transform="rotate(135 624 110)"/><ellipse cx="624" cy="94" rx="6" ry="16" transform="rotate(180 624 110)"/><ellipse cx="624" cy="94" rx="6" ry="16" transform="rotate(225 624 110)"/><ellipse cx="624" cy="94" rx="6" ry="16" transform="rotate(270 624 110)"/><ellipse cx="624" cy="94" rx="6" ry="16" transform="rotate(315 624 110)"/></g><circle cx="624" cy="110" r="9" fill="#f2bf55"/>
 <g transform="translate(872 150) scale(1.7)"><g stroke="#3a2a1a" stroke-width="3" fill="none"><path d="M-8 6L-28 30M-8 6L-30 -14M0 8L-4 36M0 8L2 -22M10 6L30 30M10 6L32 -12"/></g><ellipse cx="-34" cy="2" rx="16" ry="12" fill="#5a2e1a"/><ellipse cx="0" cy="4" rx="12" ry="9" fill="#5a2e1a"/><ellipse cx="40" cy="0" rx="22" ry="15" fill="#5a2e1a"/><path d="M-46 -6L-62 -24M-44 -10L-54 -30" stroke="#3a2a1a" stroke-width="2.2"/></g>
 <g class="t1 m"><text x="128" y="296">bacteriën</text><text x="376" y="296">schimmels</text><text x="624" y="296">planten</text><text x="872" y="296">dieren</text></g>
 <g class="t2 m"><text x="128" y="316">geen celkern</text><text x="376" y="316">geen bladgroen</text><text x="624" y="316">bladgroen</text><text x="872" y="316">geen celwand</text></g>`,
 labels:[{t:'schimmeldraden',k:'schimmeldraad',x:440,y:258,lx:478,ly:236},{t:'bladgroen',x:600,y:184,lx:730,ly:246}]},
trechter:{titel:'Van rijk tot soort: de huiskat',vb:'0 0 1000 380',labels:[],
 bij:'Elke stap omlaag is een kleinere groep met meer gemeenschappelijke kenmerken. Rechts zie je een paar soorten die op dat niveau nog met de huiskat in één groep zitten.',
 svg:`${[['rijk','dieren','mier · merel · regenworm · mens'],['stam','chordadieren','vis · kikker · slang · vogel'],['klasse','zoogdieren','koe · walvis · vleermuis · mens'],['orde','roofdieren','hond · vos · beer · zeehond'],['familie','katachtigen','leeuw · tijger · lynx'],['geslacht','Felis','wilde kat · zandkat'],['soort','Felis catus','huiskat']].map(([g,n,v],i)=>`<path d="M${40+i*26} ${20+i*50}H${620-i*26}L${620-(i+1)*26} ${64+i*50}H${40+(i+1)*26}Z" fill="${['#1d4a5e','#1f5566','#22616e','#256d76','#28797e','#2b8586','#2fd0c8'][i]}" stroke="#0b1722" stroke-width="2"/><text class="t1" text-anchor="middle" x="330" y="${48+i*50}"${i===6?' style="fill:#06121b"':''}>${g}: ${i>=5?`<tspan font-style="italic">${n}</tspan>`:n}</text><text class="t2" x="640" y="${48+i*50}">${v}</text>`).join('')}`},
soort:{titel:'Eén soort of twee soorten?',vb:'0 0 1000 300',labels:[],
 bij:'Links: paard × ezel geeft een muilezel, die (bijna altijd) onvruchtbaar is. Paard en ezel zijn dus twee soorten. Rechts: twee hondenrassen krijgen vruchtbare pups. Alle honden zijn één soort.',
 svg:`<defs><g id="hd13"><ellipse cx="0" cy="0" rx="30" ry="16"/><rect x="-26" y="10" width="7" height="24" rx="3"/><rect x="18" y="10" width="7" height="24" rx="3"/><ellipse cx="34" cy="-14" rx="14" ry="10"/><path d="M28 -24L32 -34L38 -24"/></g></defs>
 <rect x="10" y="10" width="480" height="280" rx="14" fill="#0f2231" stroke="#2b4a62"/><rect x="510" y="10" width="480" height="280" rx="14" fill="#0f2231" stroke="#2b4a62"/>
 <g fill="#8a5a3a"><use href="#hd13" x="110" y="80"/></g><g fill="#9a9aa0"><use href="#hd13" x="330" y="80"/></g><text class="t1 m" x="220" y="90">×</text>
 <g class="t2 m"><text x="110" y="140">paard</text><text x="330" y="140">ezel</text></g>
 <path d="M220 150V180" stroke="#2fd0c8" stroke-width="3"/><g fill="#7a6a5a"><use href="#hd13" x="210" y="214"/></g>
 <text class="t1" x="290" y="210">muilezel</text><text class="t3" x="290" y="234">onvruchtbaar ✗</text><text class="t2" x="40" y="276">→ paard en ezel zijn twee soorten</text>
 <g fill="#e2c27a"><use href="#hd13" x="610" y="80" transform="scale(1)"/></g><g fill="#3a2a20"><use href="#hd13" x="830" y="80"/></g><text class="t1 m" x="720" y="90">×</text>
 <g class="t2 m"><text x="610" y="140">labrador</text><text x="830" y="140">poedel</text></g>
 <path d="M720 150V180" stroke="#2fd0c8" stroke-width="3"/><g fill="#a8824a"><use href="#hd13" x="710" y="214"/></g>
 <text class="t1" x="790" y="210">pups</text><text class="t3" x="790" y="234">vruchtbaar ✓</text><text class="t2" x="540" y="276">→ alle honden zijn één soort (verschillende rassen)</text>`}
});
}
