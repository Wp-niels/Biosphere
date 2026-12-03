/* BioSphere Leren – 3.1 Energie: waarom elk organisme voedsel nodig heeft. Opbouw: zie js/09-leren.js (varianten A, B, A2, B2).
   Rode draad: een koolmees in de winter bij het vogelvoer. Waar haalt hij zijn energie vandaan, en waar blijft die?
   Overlap: stofwisseling als levenskenmerk staat in 1.1; bladgroenkorrel en mitochondrion in 2.1; fotosynthese en verbranding
   uitgebreid in 3.2 en 3.3; voedingsstoffen en etiket in 5.3; voedselketens en energiestroom in 7.2/7.3. Hier: het grote verhaal. */
{
/* ---------- A: basis/kader, leerjaar 1–2 ---------- */
const uA=[
 `<h2>Een koolmees in de winter</h2>`,
 St('e',`<p>Het is januari en het vriest. In de tuin hangt een netje met pinda’s en zonnebloempitten. Een ${Bg('koolmees')} komt de hele dag eten. Hij weegt maar zo veel als vier suikerklontjes.</p><p>Waarom eet hij zo veel? Het antwoord is: <b>energie</b>. Zonder energie kan geen enkel organisme leven.</p>`),
 St('sv',`<p>Het is januari en het vriest. Aan de schutting hangt een netje met pinda’s en een bakje zonnebloempitten. Vanaf het eerste licht tot de schemering vliegt er steeds een ${Bg('koolmees')} heen en weer. Hij weegt nog geen 20 gram, maar eet op een koude dag een groot deel van zijn eigen gewicht.</p><p>In een lange winternacht teert hij in op zijn voorraad: ’s ochtends is hij soms bijna een tiende lichter. Als hij dat overdag niet aanvult, overleeft hij de volgende nacht niet. Waarom heeft zo’n klein vogeltje zo veel voedsel nodig? Daarvoor moet je weten wat ${Bg('energie')} is.</p>`),
 `<h2>Wat is energie?</h2>`,
 St('e',`<p>${Bg('Energie','energie')} is wat je nodig hebt om iets te laten gebeuren: bewegen, groeien, warm blijven. Je kunt energie niet zien, maar je merkt het wel.</p><p>Er zijn verschillende vormen van energie:</p><ul><li>${Bg('lichtenergie')}: de energie in zonlicht.</li><li>${Bg('chemische energie')}: energie die opgeslagen zit in stoffen, zoals in voedsel.</li><li>${Bg('bewegingsenergie')}: de energie van iets dat beweegt.</li><li>${Bg('warmte')}: ook warmte is een vorm van energie.</li></ul>`),
 St('sv',`<p>${Bg('Energie','energie')} is het vermogen om iets te laten gebeuren: iets bewegen, iets maken, iets verwarmen. Energie kun je niet vastpakken, maar je ziet wel wat het doet. Energie komt in verschillende vormen voor:</p><ul><li>${Bg('lichtenergie')}: de energie in zonlicht.</li><li>${Bg('chemische energie')}: energie die is opgeslagen in stoffen. Voedsel zit vol chemische energie, net als benzine en hout.</li><li>${Bg('bewegingsenergie')}: de energie van alles wat beweegt, zoals de vleugels van de koolmees.</li><li>${Bg('warmte')}: ook warmte is energie.</li></ul><p>Energie kan niet uit het niets ontstaan en ook niet verdwijnen. Energie kan wel van de ene vorm in de andere worden <b>omgezet</b>. Bij elke omzetting komt een deel vrij als warmte.</p>`),
 `<h2>Waarvoor heeft een organisme energie nodig?</h2>`,
 St('e',`<p>De koolmees gebruikt de energie uit de pinda’s voor:</p><ul><li><b>bewegen</b>: vliegen, hippen, pikken;</li><li><b>warm blijven</b>: zijn lichaam moet ongeveer 40 °C blijven, ook als het vriest;</li><li><b>groeien en herstellen</b>: nieuwe veren maken, wondjes laten genezen;</li><li><b>alles in het lichaam draaiende houden</b>: zijn hart klopt, hij ademt, zijn hersenen werken. Dat gaat ook door als hij slaapt.</li></ul><p>Jij gebruikt energie voor precies dezelfde dingen.</p>`),
 St('sv',`<p>Alle levensprocessen kosten energie. De koolmees gebruikt zijn energie voor:</p><ul><li><b>Bewegen.</b> Vliegen kost veel energie: zijn vliegspieren zetten chemische energie om in bewegingsenergie.</li><li><b>Warm blijven.</b> Een koolmees is, net als jij, ${Bg('warmbloedig')}: zijn lichaamstemperatuur blijft ongeveer 40 °C. Hoe kouder het is, hoe meer warmte hij verliest en hoe meer hij moet eten.</li><li><b>Groeien en herstellen.</b> Nieuwe veren, nieuwe cellen, een genezende wond: voor het maken van nieuwe stoffen is energie nodig.</li><li><b>In leven blijven.</b> Ook in rust klopt het hart, werken de hersenen en houden alle cellen zichzelf in stand. Deze processen samen heten de ${Bg('stofwisseling')} (${Rf('1.1')}). Die gaat dag en nacht door.</li></ul><p>Een hagedis is ${Bg('koudbloedig')}: zijn temperatuur gaat mee met de omgeving. Hij gebruikt geen energie om warm te blijven. Daarom kan een hagedis met vijf tot tien keer minder voedsel toe dan een even zwaar zoogdier.</p>`),
 {fig:'waarvoor'},
 `<h2>Waar komt de energie vandaan?</h2>`,
 St('e',`<p>De koolmees haalt zijn energie uit de zonnebloempitten. Maar waar haalde de zonnebloem die energie vandaan? Uit het <b>zonlicht</b>!</p><p>Een plant vangt licht op met zijn groene bladeren. Met die lichtenergie maakt de plant zijn eigen voedsel. Dat heet ${Bg('fotosynthese')} (${Rf('3.2')}). Een deel van dat voedsel stopt de plant in zijn zaden, als voorraad voor het kiemplantje.</p><p>Een plant maakt zelf voedsel: een plant is een ${Bg('producent')}. Een dier moet voedsel eten: een dier is een ${Bg('consument')}.</p>`),
 St('sv',`<p>De energie in de zonnebloempit komt van de zon. Een zonnebloem vangt met de ${Bg('bladgroenkorrels','bladgroenkorrel')} in zijn bladeren zonlicht op (${Rf('2.1')}). Met die ${Bg('lichtenergie')} maakt hij van water en koolstofdioxide de suiker ${Bg('glucose')}. Dat proces heet ${Bg('fotosynthese')} (${Rf('3.2')}). De lichtenergie is daarna opgeslagen als chemische energie in de glucose.</p><p>Van glucose maakt de plant andere stoffen, zoals zetmeel en olie. Die slaat hij op in zijn zaden: een voorraad voor het kiemplantje. Precies die voorraad eet de koolmees.</p><p>Organismen die zelf hun voedsel maken met lichtenergie, heten ${Bg('producenten','producent')}: planten, algen en sommige bacteriën. Organismen die hun voedsel moeten eten, heten ${Bg('consumenten','consument')}: alle dieren, en dus ook jij. Schimmels en veel bacteriën halen hun energie uit dode resten; zij heten ${Bg('reducenten','reducent')}.</p>`),
 {fig:'stroom'},
 `<h2>Van voedsel naar energie: verbranding</h2>`,
 St('e',`<p>In het lichaam van de koolmees wordt het voedsel verteerd. De voedingsstoffen gaan met het bloed naar alle cellen. In elke cel wordt een deel van het voedsel ‘verbrand’ met zuurstof. Daarbij komt de energie vrij. Dat heet ${Bg('verbranding')} (${Rf('3.3')}).</p><p>Er komt altijd ook warmte vrij. Daarom word je warm als je hard rent.</p>`),
 St('sv',`<p>Na de vertering komen de voedingsstoffen in het bloed en zo in elke cel. In de cellen wordt glucose met zuurstof afgebroken tot koolstofdioxide en water. Daarbij komt de chemische energie vrij. Dit proces heet ${Bg('verbranding')} (${Rf('3.3')}). Het gebeurt in elke levende cel, dag en nacht, bij planten én dieren.</p><p>Een deel van de vrijgekomen energie gebruikt de cel voor beweging, groei en onderhoud. De rest komt vrij als ${Bg('warmte')}. Een koolmees gebruikt die warmte om op temperatuur te blijven; zijn dikke, opgezette veren houden de warmte vast.</p>`),
 St('v',`<div class="lr-ctx"><b>Energie stroomt, stoffen gaan rond.</b> De energie van de zon gaat van de plant naar de koolmees, en verdwijnt uiteindelijk als warmte in de omgeving. Die warmte kan geen organisme meer gebruiken als voedsel. Daarom is er steeds nieuw zonlicht nodig. Dat heet de ${Bg('energiestroom')}. Stoffen zoals water en koolstofdioxide gaan wél steeds rond: de plant gebruikt ze opnieuw voor fotosynthese (${Rf('7.3')}).</div>`)
];

LP['3.1']={
fig:{},
begr:{
 'energie':'Het vermogen om iets te laten gebeuren, zoals bewegen, groeien of verwarmen. Energie kan niet ontstaan of verdwijnen, wel worden omgezet in een andere vorm.',
 'lichtenergie':'Energie in licht, bijvoorbeeld zonlicht. Planten zetten lichtenergie om in chemische energie.',
 'chemische energie':'Energie die is opgeslagen in stoffen, zoals in voedsel (glucose, zetmeel, vet).',
 'bewegingsenergie':'Energie van iets dat beweegt. Spieren zetten chemische energie om in bewegingsenergie.',
 'warmte':'Vorm van energie. Bij elke energieomzetting in een organisme komt warmte vrij.',
 'stofwisseling':'Alle processen in een organisme waarbij stoffen worden opgenomen, omgezet en afgegeven.',
 'fotosynthese':'Proces in bladgroenkorrels: van water en koolstofdioxide wordt met lichtenergie glucose gemaakt; er komt zuurstof vrij.',
 'verbranding':'Proces in elke levende cel: glucose wordt met zuurstof afgebroken tot koolstofdioxide en water; er komt energie vrij.',
 'glucose':'Suiker die planten maken bij fotosynthese. De belangrijkste brandstof voor cellen.',
 'bladgroenkorrel':'Groen celdeel in plantencellen waarin fotosynthese plaatsvindt.',
 'producent':'Organisme dat zelf voedsel maakt met lichtenergie, zoals een plant of alg.',
 'consument':'Organisme dat andere organismen (of delen ervan) eet, zoals een dier.',
 'reducent':'Organisme dat dode resten afbreekt, zoals een schimmel of bacterie.',
 'warmbloedig':'Met een lichaamstemperatuur die (bijna) gelijk blijft, ook als het buiten koud is. Vogels en zoogdieren.',
 'koudbloedig':'Met een lichaamstemperatuur die meegaat met de omgeving, zoals vissen, amfibieën en reptielen.',
 'koolmees':'Kleine zangvogel (ongeveer 18 gram) met een zwarte kop, witte wangen en een gele buik. Overwintert in Nederland.',
 'energiestroom':'De weg die energie aflegt: van de zon via producenten naar consumenten, en uiteindelijk als warmte naar de omgeving.'},
A:{min:20,
 doelen:['Je kunt uitleggen dat elk organisme energie nodig heeft en waarvoor.','Je kunt vier vormen van energie noemen: lichtenergie, chemische energie, bewegingsenergie en warmte.','Je kunt uitleggen dat de energie in voedsel van de zon komt.','Je kunt het verschil tussen een producent en een consument uitleggen.','Je kunt uitleggen dat er bij verbranding in je cellen energie vrijkomt.'],
 waarom:[St('e',`<p>Zonder energie kun je niet bewegen, niet denken en niet warm blijven. Je haalt die energie uit je eten. Hier leer je waar die energie vandaan komt.</p>`),
  St('sv',`<p>Je hart klopt, je hersenen denken en je lichaam blijft precies 37 °C, ook nu je stilzit. Dat kost allemaal energie. In deze paragraaf ontdek je waar die energie vandaan komt, en waarom je uiteindelijk ook op zonne-energie werkt.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Je ontbijt.</b> Een boterham met pindakaas is gemaakt van tarwe en pinda’s: allebei planten. De energie in je ontbijt is dus ooit zonlicht geweest.</p>`,
  St('sv',`<p><b>Koud of warm?</b> Na de gymles heb je het warm, ook als het buiten koud is. Je spieren hebben hard gewerkt. Daarbij is veel energie vrijgekomen als warmte. Daarom ga je ook zweten: zo raak je de warmte kwijt.</p>`),
  St('sv',`<p><b>Vogels voeren.</b> Vogelbescherming raadt aan om in strenge winters vetbollen en zonnebloempitten op te hangen. Vet en pitten bevatten veel energie. Zo hoeven vogels minder lang te zoeken.</p>`)],
 verdieping:[`<p>Een kolibrie (een heel klein vogeltje uit Amerika) heeft zo veel energie nodig dat hij elke dag meer nectar drinkt dan hij zelf weegt. ’s Nachts laat hij zijn lichaamstemperatuur zakken, zodat hij minder energie verbruikt.</p>`],
 kennen:['Energie heb je nodig om te bewegen, warm te blijven, te groeien en te herstellen, en om alles in je lichaam draaiende te houden.','Vormen van energie: lichtenergie, chemische energie, bewegingsenergie, warmte.','De energie in voedsel komt van de zon; planten maken voedsel met fotosynthese.','Producent: maakt zelf voedsel (plant). Consument: eet voedsel (dier).','Bij verbranding in je cellen komt energie vrij, en altijd ook warmte.'],
 vragen:[
  {q:'Waarom eet een koolmees in de winter extra veel?',g:0,o:[['Hij heeft veel energie nodig om warm te blijven.','Hoe kouder het is, hoe meer warmte hij verliest.',1],['Hij wil dikker worden voor de zomer.','In de zomer is er juist veel voedsel.'],['Vogels eten alleen in de winter.','Vogels eten het hele jaar.']]},
  {q:'Welke vorm van energie zit er in een pinda?',g:1,o:[['Chemische energie','Energie die opgeslagen zit in een stof.',1],['Lichtenergie','Die zit in zonlicht, niet in de pinda zelf.'],['Bewegingsenergie','Een pinda beweegt niet.']]},
  {q:'Waar komt de energie in een zonnebloempit oorspronkelijk vandaan?',g:2,o:[['Van de zon','De plant heeft lichtenergie opgeslagen in de pit.',1],['Uit de bodem','Uit de bodem haalt een plant water en zouten, geen energie.'],['Uit de lucht','Uit de lucht haalt een plant koolstofdioxide, maar de energie komt van het licht.']]},
  {q:'Welk organisme is een producent?',g:3,o:[['Een zonnebloem','Een plant maakt zelf voedsel met licht.',1],['Een koolmees','Die moet voedsel eten: een consument.'],['Een kat','Ook een kat eet voedsel: een consument.']]},
  {q:'Wat komt er altijd vrij bij verbranding in je cellen?',g:4,o:[['Warmte','Een deel van de energie komt vrij als warmte.',1],['Licht','Je lichaam geeft geen licht.'],['Zonlicht','Zonlicht komt van de zon.']]},
  {q:'Je zit stil op de bank. Gebruik je dan energie?',g:0,st:'sv',o:[['Ja, je hart klopt, je ademt en je hersenen werken.','Ook in rust gaat je stofwisseling door.',1],['Nee, alleen als je beweegt.','Ook in rust heb je energie nodig.'],['Alleen als je eet.','Ook tussen de maaltijden door gebruik je energie.']]},
  {q:'Een hagedis eet veel minder dan een muis die even zwaar is. Hoe komt dat?',g:0,st:'v',o:[['Een hagedis gebruikt geen energie om warm te blijven.','Een hagedis is koudbloedig.',1],['Een hagedis beweegt nooit.','Een hagedis beweegt wel, maar houdt zich niet warm.'],['Een hagedis maakt zelf voedsel.','Een hagedis is een consument.']]}]},

/* ---------- B: gt/havo/vwo, leerjaar 1–2 ---------- */
B:{min:25,
 doelen:['Je kunt uitleggen waarvoor organismen energie nodig hebben.','Je kunt vormen van energie noemen en uitleggen dat energie wordt omgezet, niet gemaakt of vernietigd.','Je kunt de weg van de energie beschrijven: van de zon via planten naar dieren.','Je kunt producenten, consumenten en reducenten onderscheiden en uitleggen wat autotroof en heterotroof betekent.','Je kunt het verschil tussen organische en anorganische stoffen uitleggen.','Je kunt uitleggen dat energie stroomt en stoffen rondgaan.'],
 waarom:[St('e',`<p>Alles wat leeft gebruikt energie. Waar komt die vandaan, en waar blijft hij? Als je dat snapt, snap je de hele natuur een stukje beter.</p>`),
  St('sv',`<p>Je fietst naar school, je denkt na over een som, je lichaam blijft 37 °C. Allemaal energie. Hier leer je dat bijna alle energie van het leven van de zon komt, en dat een plant de schakel is tussen zon en dier. Dat is de basis voor fotosynthese (${Rf('3.2')}), verbranding (${Rf('3.3')}) en voedselketens (${Rf('7.2')}).</p>`)],
 uitleg:[...uA,
  `<h2>Organische en anorganische stoffen</h2>`,
  St('e',`<p>Stoffen die organismen maken, zoals suiker, zetmeel, vet en eiwit, heten ${Bg('organische stoffen','organische stof')}. Er zit veel energie in. Stoffen als water, koolstofdioxide, zuurstof en zouten heten ${Bg('anorganische stoffen','anorganische stof')}. Daar zit (bijna) geen bruikbare energie in.</p><p>Een plant maakt van anorganische stoffen organische stoffen. Dat noem je ${Bg('autotroof')}: zelfvoedend. Een dier moet organische stoffen eten. Dat noem je ${Bg('heterotroof')}.</p>`),
  St('sv',`<p>Koolhydraten (zoals glucose en zetmeel), vetten en eiwitten heten ${Bg('organische stoffen','organische stof')}. Ze worden in de natuur door organismen gemaakt, ze bevatten koolstofatomen en er zit veel chemische energie in. Water, koolstofdioxide, zuurstof en zouten (mineralen) heten ${Bg('anorganische stoffen','anorganische stof')}: daar zit geen energie in die een organisme kan gebruiken.</p><p>Planten en algen maken met lichtenergie organische stoffen uit anorganische stoffen. Zulke organismen zijn ${Bg('autotroof')} (‘zelfvoedend’). Dieren, schimmels en de meeste bacteriën moeten organische stoffen opnemen die andere organismen hebben gemaakt. Zij zijn ${Bg('heterotroof')} (‘andersvoedend’).</p><p>Elk organisme, autotroof of heterotroof, verbrandt organische stoffen om energie vrij te maken. Ook een plant doet dat, dag en nacht.</p>`),
  {fig:'kringloop'},
  St('sv',`<div class="lr-ctx"><b>Energie stroomt, stoffen gaan rond.</b> De koolstofdioxide en het water die de koolmees uitademt, kan de zonnebloem in de zomer opnieuw gebruiken. Stoffen gaan dus rond in een ${Bg('kringloop')}. Energie niet: die komt binnen als licht en gaat weg als warmte. Daarom stopt het leven op aarde als de zon zou uitgaan, ook al zijn er nog genoeg stoffen (${Rf('7.3')}).</div>`)],
 voorbeelden:[`<p><b>Pindakaas.</b> Een pinda is het zaad van de pindaplant. In het zaad zit veel olie: een voorraad energie voor het kiemplantje. Daarom zit er in 100 gram pindakaas ongeveer net zoveel energie als in 300 gram brood.</p>`,
  St('sv',`<p><b>Zonnepaneel en blad.</b> Een zonnepaneel zet lichtenergie om in elektrische energie. Een blad zet lichtenergie om in chemische energie. Het verschil: het blad kan die energie opslaan in stoffen, en die stoffen kun je eten.</p>`),
  St('v',`<p><b>Leven zonder zon.</b> Diep in de oceaan, bij hete bronnen op de bodem, leven bacteriën die geen licht gebruiken. Ze halen energie uit stoffen die uit de bodem komen, zoals waterstofsulfide. Ook zij zijn autotroof: ze maken zelf organische stoffen. Kokerwormen en krabben leven weer van die bacteriën.</p>`)],
 verdieping:[`<p>Van alle zonne-energie die op een blad valt, legt een plant maar een klein deel vast in stoffen: meestal minder dan 2 procent. Een zonnepaneel haalt zo’n 20 procent. Toch maken alle planten en algen op aarde samen ieder jaar meer dan 100 miljard ton organische stof.</p>`,
  St('v',`<p>Wetenschappers drukken energie uit in <b>joule</b> (J). Op voedselverpakkingen staat de energie in kilojoule (kJ) en in kilocalorie (kcal). 1 kcal is ongeveer 4,2 kJ. Hoe je een etiket leest, leer je in ${Rf('5.3')}.</p>`)],
 kennen:['Waarvoor organismen energie nodig hebben: bewegen, warm blijven, groeien en herstellen, stofwisseling in stand houden.','Vormen van energie en energieomzetting; bij elke omzetting komt warmte vrij.','Zon → plant (fotosynthese) → dier; verbranding in elke cel.','Producent, consument, reducent; autotroof en heterotroof.','Organische stoffen (energierijk, door organismen gemaakt) en anorganische stoffen.',St('sv','Energie stroomt (van zon naar warmte), stoffen gaan rond (kringloop).')],
 vragen:[
  {q:'Welke energieomzetting vindt plaats in een blad?',g:1,o:[['Lichtenergie → chemische energie','Bij fotosynthese wordt licht vastgelegd in glucose.',1],['Chemische energie → lichtenergie','Andersom: het blad vangt licht op.'],['Warmte → chemische energie','Planten kunnen geen warmte omzetten in voedsel.']]},
  {q:'De vliegspieren van een koolmees zetten chemische energie om in …',g:1,o:[['bewegingsenergie en warmte','Bij elke omzetting komt ook warmte vrij.',1],['alleen bewegingsenergie','Er komt altijd ook warmte vrij.'],['lichtenergie','Spieren geven geen licht.']]},
  {q:'Welke stof is organisch?',g:4,o:[['Zetmeel','Gemaakt door een plant, bevat veel energie.',1],['Water','Anorganisch.'],['Koolstofdioxide','Bevat wel koolstof, maar is anorganisch: er zit geen bruikbare energie in.']]},
  {q:'Een paddenstoel groeit op een dode boomstam. De paddenstoel is …',g:3,o:[['heterotroof, een reducent','Hij breekt dode resten af en maakt zelf geen voedsel.',1],['autotroof, een producent','Een paddenstoel heeft geen bladgroen.'],['heterotroof, een producent','Een producent maakt zelf voedsel.']]},
  {q:'Welke organismen verbranden glucose om energie vrij te maken?',g:2,o:[['Alle organismen, ook planten','Ook een plant heeft energie nodig voor groei en onderhoud.',1],['Alleen dieren','Planten verbranden ook.'],['Alleen planten','Dieren verbranden juist veel.']]},
  {q:'Waarom is er steeds nieuw zonlicht nodig, maar geen nieuw water?',g:5,st:'sv',o:[['Energie verdwijnt als warmte, water gaat rond in een kringloop.','Energie stroomt, stoffen gaan rond.',1],['Water komt steeds opnieuw uit de regen.','Ook regen is water dat al rondging.'],['Zonlicht wordt opgegeten door dieren.','Dieren eten geen licht.']]},
  {q:'Een koolmees eet 10 gram pitten. Na een week weegt hij nog steeds hetzelfde. Wat is er met de meeste energie uit de pitten gebeurd?',g:5,st:'v',o:[['Die is als warmte en beweging gebruikt en uiteindelijk als warmte naar de omgeving gegaan.','Energie wordt omgezet; uiteindelijk wordt alles warmte.',1],['Die is verdwenen.','Energie kan niet verdwijnen.'],['Die is opgeslagen in zijn veren.','Dan zou hij zwaarder worden.']]}]},

/* ---------- A2: basis/kader, leerjaar 3–4 (examenstof) ---------- */
A2:{min:20,
 voorkennis:`<p>In de onderbouw heb je geleerd dat elk organisme energie nodig heeft en dat die energie van de zon komt. Lees de uitleg nog eens door. Nieuw is het deel <b>Examen: brandstof en bouwstof</b>.</p>`,
 doelen:['Je kunt uitleggen waarvoor organismen energie nodig hebben.','Je kunt energieomzettingen benoemen (licht, chemisch, beweging, warmte).','Je kunt uitleggen dat de energie in voedsel van de zon komt (producent → consument).','Je kunt brandstoffen, bouwstoffen en reservestoffen onderscheiden.','Je kunt met een voedseletiket uitrekenen hoeveel energie er in voedsel zit.'],
 uitleg:uA.concat([`<h2>Examen: brandstof en bouwstof</h2>`,
  St('e',`<p>Voedsel heeft twee taken:</p><ul><li>${Bg('brandstof')}: je verbrandt het voor energie. Vooral koolhydraten (suiker, zetmeel) en vetten.</li><li>${Bg('bouwstof')}: je maakt er nieuwe cellen van. Vooral eiwitten.</li></ul><p>Eet je meer brandstof dan je gebruikt? Dan slaat je lichaam het op als vet: een ${Bg('reservestof')}.</p>`),
  St('sv',`<p>Voedingsstoffen hebben in je lichaam verschillende taken (${Rf('5.3')}):</p><ul><li>${Bg('brandstof','brandstof')}: wordt verbrand en levert energie. Koolhydraten en vetten zijn de belangrijkste brandstoffen.</li><li>${Bg('bouwstof','bouwstof')}: daarmee maak je nieuwe cellen en herstel je weefsels. Vooral eiwitten, maar ook water en mineralen zoals kalk.</li><li>${Bg('reservestof','reservestof')}: een voorraad voor later. Dieren en mensen slaan vooral vet op, onder de huid. Planten slaan zetmeel of olie op, bijvoorbeeld in zaden en knollen.</li></ul><p>Neem je meer energie op dan je gebruikt, dan word je zwaarder: het teveel wordt als vet opgeslagen. Gebruik je meer dan je opneemt, dan teert je lichaam in op de reserves.</p>`),
  {fig:'etiket'},
  St('sv',`<div class="lr-ctx"><b>Rekenen met een etiket.</b> Op het etiket staat hoeveel energie er in <b>100 gram</b> zit. Eet je een reep van 25 gram, dan deel je door 4. Voorbeeld: 1850 kJ per 100 g → 1850 : 4 ≈ 460 kJ in de reep. Lees altijd goed of het getal per 100 g of per portie is.</div>`)]),
 kennen:['Waarvoor energie nodig is: bewegen, warm blijven, groeien en herstellen, stofwisseling.','Energieomzettingen: licht → chemisch (plant), chemisch → beweging + warmte (dier).','Producent → consument; de energie in voedsel komt van de zon.','Brandstof (koolhydraten, vetten), bouwstof (eiwitten), reservestof (vet, zetmeel).','Energie uitrekenen met een etiket (per 100 g).'],
 vragen:[
  {q:'Examenvraag: welke energieomzetting vindt plaats in de beenspieren van een fietser?',g:1,o:[['Chemische energie → bewegingsenergie en warmte','Er komt altijd ook warmte vrij.',1],['Bewegingsenergie → chemische energie','Andersom.'],['Lichtenergie → bewegingsenergie','Spieren gebruiken geen licht.']]},
  {q:'Welke voedingsstof is vooral een bouwstof?',g:3,o:[['Eiwit','Daarvan maak je nieuwe cellen.',1],['Suiker','Suiker is een brandstof.'],['Vet','Vet is een brandstof en reservestof.']]},
  {q:'Een reep weegt 50 gram. Op het etiket staat: energie 1850 kJ per 100 g. Hoeveel energie zit er in de reep?',g:4,o:[['925 kJ','50 g is de helft van 100 g: 1850 : 2.',1],['1850 kJ','Dat is voor 100 gram.'],['3700 kJ','Je moet delen, niet vermenigvuldigen.']]},
  {q:'Iemand eet elke dag meer energie dan hij gebruikt. Wat gebeurt er?',g:3,o:[['Hij wordt zwaarder, want het teveel wordt opgeslagen als vet.','Vet is een reservestof.',1],['Er gebeurt niets.','Het teveel wordt opgeslagen.'],['Hij krijgt meer spieren.','Spieren groeien door training en eiwit, niet door een teveel aan energie.']]},
  {q:'Waar komt de energie in een boterham uiteindelijk vandaan?',g:2,o:[['Van de zon','Het graan heeft met fotosynthese lichtenergie vastgelegd.',1],['Van de bakker','De bakker zet geen energie in het brood.'],['Uit de bodem','Uit de bodem komen water en zouten, geen energie.']]},
  {q:'Waarvoor gebruikt een slapende kat energie?',g:0,st:'sv',o:[['Om warm te blijven en zijn hart, ademhaling en hersenen te laten werken.','De stofwisseling gaat ook in rust door.',1],['Nergens voor.','Ook in rust is energie nodig.'],['Alleen om te dromen.','Er gebeurt veel meer in een slapend lichaam.']]}]},

/* ---------- B2: gt 3–4 (examenstof) ---------- */
B2:{min:25,
 voorkennis:`<p>Je weet uit de onderbouw dat energie van de zon via planten naar dieren gaat. Nu ga je er examenvragen mee oplossen: energieomzettingen benoemen, brandstof en bouwstof onderscheiden en rekenen met een etiket.</p>`,
 doelen:['Je kunt uitleggen waarvoor organismen energie nodig hebben, ook in rust.','Je kunt energieomzettingen benoemen en uitleggen dat er bij elke omzetting warmte vrijkomt.','Je kunt autotroof en heterotroof, organisch en anorganisch onderscheiden.','Je kunt de taken van voedingsstoffen noemen: brandstof, bouwstof, reservestof.','Je kunt rekenen met de energie-inhoud van voedsel en de energiebalans uitleggen.','Je kunt uitleggen dat energie stroomt en stoffen rondgaan.'],
 uitleg:[...uA,
  `<h2>Autotroof en heterotroof</h2>`,
  St('e',`<p>Een plant maakt van anorganische stoffen (water, koolstofdioxide) organische stoffen (glucose): ${Bg('autotroof')}. Een dier eet organische stoffen: ${Bg('heterotroof')}. ${Bg('Organische stoffen','organische stof')} bevatten veel energie, ${Bg('anorganische stoffen','anorganische stof')} niet.</p>`),
  St('sv',`<p>${Bg('Organische stoffen','organische stof')} (koolhydraten, vetten, eiwitten) worden door organismen gemaakt en bevatten veel chemische energie. ${Bg('Anorganische stoffen','anorganische stof')} (water, koolstofdioxide, zuurstof, mineralen) bevatten geen bruikbare energie. ${Bg('Autotrofe','autotroof')} organismen (planten, algen) maken organische stoffen uit anorganische stoffen met lichtenergie. ${Bg('Heterotrofe','heterotroof')} organismen (dieren, schimmels, de meeste bacteriën) nemen organische stoffen op. Alle organismen verbranden organische stoffen om energie vrij te maken.</p>`),
  {fig:'kringloop'},
  `<h2>Brandstof, bouwstof, reservestof</h2>`,
  St('e',`<p>Koolhydraten en vetten zijn vooral ${Bg('brandstof')}. Eiwitten zijn vooral ${Bg('bouwstof')}. Wat je over hebt, slaat je lichaam op als vet: een ${Bg('reservestof')}.</p>`),
  St('sv',`<p>Koolhydraten en vetten zijn de belangrijkste ${Bg('brandstoffen','brandstof')}. Eiwitten zijn vooral ${Bg('bouwstof')}: je maakt er nieuwe cellen, enzymen en spierweefsel van. Ook water en mineralen (zoals kalk voor botten) zijn bouwstoffen. Een overschot aan energie wordt opgeslagen als ${Bg('reservestof')}: bij dieren vooral vet, bij planten zetmeel of olie.</p><p><b>Energie-inhoud.</b> 1 gram koolhydraat of eiwit levert ongeveer 17 kJ, 1 gram vet ongeveer 37 kJ: ruim twee keer zoveel. Daarom slaan vogels die moeten overwinteren of trekken vet op, en zitten er in zaden veel oliën.</p>`),
  {fig:'etiket'},
  St('sv',`<div class="lr-ctx"><b>Energiebalans.</b> Neem je evenveel energie op als je gebruikt, dan blijft je gewicht gelijk. Neem je meer op, dan sla je het teveel op als vet. Gebruik je meer, dan verbrand je je reserves. Een tiener gebruikt ongeveer 8000 tot 12 000 kJ per dag. Ruim de helft daarvan gaat op aan rustprocessen: hart, ademhaling, hersenen en warm blijven.</div>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: rekenen.</b> Schrijf altijd de stappen op. Voorbeeld: een reep van 40 g, 1850 kJ per 100 g. Stap 1: 1850 : 100 = 18,5 kJ per gram. Stap 2: 18,5 × 40 = 740 kJ. Rustig fietsen kost ongeveer 1200 kJ per uur, dus de reep levert genoeg energie voor 740 : 1200 × 60 ≈ 37 minuten fietsen.</div>`)],
 voorbeelden:[`<p><b>Trekvogels.</b> Een boerenzwaluw vliegt in het najaar van Nederland naar Zuid-Afrika. Voor vertrek eet hij zich vol en slaat hij vet op onder zijn huid: zijn reservestof voor de reis.</p>`,
  St('sv',`<p><b>Sportdrank of water?</b> Bij een uur rustig sporten heb je genoeg aan water: je lichaam heeft voldoende reserves. Alleen bij lange, zware inspanning (bijvoorbeeld een marathon) helpt extra suiker tijdens het sporten.</p>`)],
 verdieping:[`<p>Van de energie die een koolmees eet, gebruikt hij het grootste deel voor beweging en warmte. Maar een klein deel legt hij vast in nieuwe stoffen (groei, veren, eieren). Alleen dat deel kan een sperwer die de koolmees vangt nog gebruiken. Daarom zijn er in een gebied veel minder roofvogels dan zangvogels (${Rf('7.2')}).</p>`],
 kennen:['Waarvoor energie nodig is; ook in rust gaat de stofwisseling door.','Energieomzettingen; bij elke omzetting komt warmte vrij.','Autotroof/heterotroof, organisch/anorganisch, producent/consument/reducent.','Brandstof (koolhydraten, vetten), bouwstof (eiwitten, water, mineralen), reservestof (vet, zetmeel, olie).','Energie-inhoud: 17 kJ/g koolhydraat of eiwit, 37 kJ/g vet; rekenen met een etiket; energiebalans.','Energie stroomt, stoffen gaan rond.'],
 vragen:[
  {q:'Examenvraag: een zonnebloem groeit in de zon. Welke energieomzetting vindt plaats in zijn bladeren?',g:1,o:[['Lichtenergie → chemische energie','Fotosynthese legt licht vast in glucose.',1],['Chemische energie → lichtenergie','Andersom.'],['Warmte → chemische energie','Planten gebruiken licht, geen warmte.']]},
  {q:'Welke uitspraak is juist?',g:2,o:[['Een plant is autotroof, maar verbrandt ook glucose.','Ook een plant heeft energie nodig.',1],['Een plant is heterotroof.','Een plant maakt zelf organische stoffen.'],['Alleen heterotrofe organismen hebben energie nodig.','Alle organismen hebben energie nodig.']]},
  {q:'Hoeveel energie levert 10 gram vet ongeveer?',g:4,o:[['370 kJ','10 × 37 kJ.',1],['170 kJ','Dat is voor 10 gram koolhydraat of eiwit.'],['37 kJ','Dat is voor 1 gram.']]},
  {q:'Een reep van 40 g bevat 1850 kJ per 100 g. Hoeveel kJ zit er in de reep?',g:4,o:[['740 kJ','1850 : 100 × 40.',1],['1850 kJ','Dat is per 100 g.'],['462 kJ','Dat is voor 25 g.']]},
  {q:'Waarom slaan trekvogels vet op en niet zetmeel?',g:3,o:[['Vet bevat per gram ruim twee keer zoveel energie.','Zo hoeft de vogel minder gewicht mee te slepen.',1],['Vogels kunnen geen koolhydraten verteren.','Vogels eten juist veel zaden.'],['Vet is een bouwstof.','Vet is vooral brandstof en reservestof.']]},
  {q:'Welke stof wordt in een kringloop hergebruikt, en wat niet?',g:5,st:'sv',o:[['Koolstofdioxide wordt hergebruikt; de energie gaat weg als warmte.','Stoffen gaan rond, energie stroomt.',1],['Energie wordt hergebruikt; koolstofdioxide gaat verloren.','Andersom.'],['Allebei worden hergebruikt.','Warmte kan een plant niet gebruiken voor fotosynthese.']]},
  {q:'Een leerling gebruikt 10 000 kJ per dag en eet 11 000 kJ per dag. Wat is het gevolg op lange termijn?',g:4,st:'v',o:[['Hij wordt zwaarder: het teveel wordt opgeslagen als vet.','Positieve energiebalans.',1],['Hij gaat meer bewegen.','Dat gebeurt niet vanzelf.'],['Zijn lichaamstemperatuur stijgt.','De temperatuur blijft gelijk; het teveel wordt opgeslagen.']]}]}
};

/* ---------- uitlegtekeningen 3.1 ---------- */
const mees=`<g><path d="M-30 8C-44 14 -56 16 -62 12C-54 6 -44 2 -34 -2Z" fill="#3d6b7a"/><ellipse cx="0" cy="4" rx="34" ry="24" fill="#f2d24a"/><path d="M-30 -4C-16 -20 18 -22 26 -6C14 4 -14 8 -30 -4Z" fill="#5f8a6a"/><path d="M-26 -2C-14 -10 6 -10 16 -2" stroke="#9cc4d6" stroke-width="3" fill="none"/><path d="M12 -2C8 8 6 18 2 26C0 18 2 8 4 -2Z" fill="#1a1a1a"/><circle cx="30" cy="-16" r="18" fill="#1a1a1a"/><ellipse cx="32" cy="-12" rx="9" ry="7" fill="#f4f4f4"/><circle cx="36" cy="-21" r="2.4" fill="#fff"/><path d="M46 -16L56 -13L46 -10Z" fill="#2a2a2a"/><path d="M-6 26l-4 10M8 26l4 10" stroke="#8a8a8a" stroke-width="2.5"/></g>`;
const zonnebloem=`<g><path d="M0 0V170" stroke="#3f8a3a" stroke-width="8"/><path d="M0 90C-30 70 -54 80 -60 96C-36 104 -14 100 0 92Z M0 120C30 100 54 108 62 124C38 132 16 130 0 122Z" fill="#4fae58"/><g fill="#f2bf55">${[...Array(16)].map((_,i)=>`<ellipse cx="0" cy="-40" rx="9" ry="18" transform="rotate(${i*22.5})"/>`).join('')}</g><circle r="26" fill="#6b4423"/><g fill="#3a2410">${[...Array(12)].map((_,i)=>`<circle cx="${Math.cos(i*.52)*14}" cy="${Math.sin(i*.52)*14}" r="3"/>`).join('')}<circle r="3"/></g></g>`;
const golf=(x,y,c)=>`<path d="M${x} ${y}c6 -8 12 8 18 0s12 8 18 0" stroke="${c}" stroke-width="3" fill="none"/>`;
Object.assign(LP['3.1'].fig,{
stroom:{titel:'De weg van de energie: van de zon via de zonnebloem naar de koolmees',vb:'0 0 1000 380',
 bij:'De zonnebloem legt lichtenergie vast als chemische energie in zijn pitten. De koolmees eet de pitten en zet de chemische energie om in bewegingsenergie en warmte. Uiteindelijk gaat alle energie als warmte naar de omgeving.',
 svg:`<defs><marker id="pe31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f2bf55"/></marker><marker id="pw31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e0703a"/></marker></defs>
 <rect x="0" y="320" width="1000" height="60" fill="#3a2a1a"/>
 <circle cx="80" cy="80" r="44" fill="#f2bf55"/><g stroke="#f2bf55" stroke-width="4">${[...Array(10)].map((_,i)=>{const a=i*.628;return `<path d="M${80+Math.cos(a)*54} ${80+Math.sin(a)*54}L${80+Math.cos(a)*68} ${80+Math.sin(a)*68}"/>`}).join('')}</g>
 <g stroke="#f2bf55" stroke-width="3" fill="none" marker-end="url(#pe31)"><path d="M140 100L250 150"/><path d="M130 130L240 185"/></g>
 <g transform="translate(320 150)">${zonnebloem}</g>
 <g transform="translate(520 120)"><rect x="-4" y="-120" width="3" height="120" fill="#9db0c2"/><path d="M-30 0H30L22 30H-22Z" fill="#7a5233"/><g fill="#3a2410"><ellipse cx="-12" cy="-2" rx="5" ry="3"/><ellipse cx="0" cy="-4" rx="5" ry="3"/><ellipse cx="12" cy="-2" rx="5" ry="3"/></g></g>
 <path d="M370 150C420 120 460 110 500 112" stroke="#f2bf55" stroke-width="3" fill="none" stroke-dasharray="7 6" marker-end="url(#pe31)"/>
 <g transform="translate(700 210) scale(1.5)">${mees}</g>
 <path d="M548 128C600 150 630 170 650 190" stroke="#f2bf55" stroke-width="3" fill="none" stroke-dasharray="7 6" marker-end="url(#pe31)"/>
 <g stroke="#2fd0c8" stroke-width="3" fill="none" marker-end="url(#pe31)"><path d="M700 160C690 120 720 90 760 80"/></g>
 <g>${golf(790,200,'#e0703a')}${golf(800,230,'#e0703a')}${golf(790,260,'#e0703a')}</g>
 <g stroke="#e0703a" stroke-width="3" marker-end="url(#pw31)"><path d="M840 230H930"/></g>
 <g class="m"><text class="t3" x="80" y="160">zon</text><text class="t1" x="320" y="350">zonnebloem</text><text class="t1" x="700" y="350">koolmees</text><text class="t2" x="520" y="180">voederbakje</text><text class="t2" x="940" y="270">omgeving</text></g>`,
 labels:[
  {t:'lichtenergie',x:190,y:125,lx:120,ly:210},
  {t:'chemische energie',x:320,y:150,lx:400,ly:40,r:1},
  {t:'producent',x:290,y:250,lx:180,ly:290},
  {t:'consument',x:680,y:240,lx:560,ly:300},
  {t:'bewegingsenergie',x:760,y:80,lx:800,ly:50,r:1},
  {t:'warmte',x:880,y:230,lx:880,ly:160,r:1}]},
waarvoor:{titel:'Waarvoor gebruikt een koolmees energie?',vb:'0 0 1000 340',labels:[],
 bij:'Alle levensprocessen kosten energie. Ook als de koolmees slaapt, gaat de stofwisseling door.',
 svg:`<g transform="translate(500 170) scale(1.8)">${mees}</g>
 <g class="m">
 <g transform="translate(140 80)"><rect x="-120" y="-50" width="240" height="100" rx="16" fill="#0f2231" stroke="#2fd0c8" stroke-width="2"/><path d="M-90 -6C-70 -30 -50 -30 -40 -6C-30 -30 -10 -30 0 -6" stroke="#2fd0c8" stroke-width="4" fill="none"/><text class="t1" x="40" y="-4">bewegen</text><text class="t2" x="0" y="30">vliegen, hippen, pikken</text></g>
 <g transform="translate(860 80)"><rect x="-120" y="-50" width="240" height="100" rx="16" fill="#0f2231" stroke="#e0703a" stroke-width="2"/><rect x="-96" y="-34" width="10" height="44" rx="5" fill="none" stroke="#e8f0f6" stroke-width="2"/><circle cx="-91" cy="14" r="9" fill="#e0703a"/><rect x="-93" y="-14" width="4" height="22" fill="#e0703a"/><text class="t1" x="20" y="-4">warm blijven</text><text class="t2" x="10" y="30">lichaam ± 40 °C</text></g>
 <g transform="translate(140 270)"><rect x="-120" y="-50" width="240" height="100" rx="16" fill="#0f2231" stroke="#4fae58" stroke-width="2"/><path d="M-92 20V-20M-92 -20C-104 -26 -110 -10 -100 -6M-92 -10C-80 -18 -74 0 -86 2" stroke="#4fae58" stroke-width="3" fill="none"/><text class="t1" x="20" y="-4">groeien, herstellen</text><text class="t2" x="10" y="30">veren, cellen, wondjes</text></g>
 <g transform="translate(860 270)"><rect x="-120" y="-50" width="240" height="100" rx="16" fill="#0f2231" stroke="#d9707a" stroke-width="2"/><path d="M-92 -8C-102 -22 -116 -10 -108 2L-92 16L-76 2C-68 -10 -82 -22 -92 -8Z" fill="#d9707a"/><text class="t1" x="20" y="-4">in leven blijven</text><text class="t2" x="10" y="30">hart, ademen, hersenen</text></g></g>
 <g stroke="#9db0c2" stroke-width="2" stroke-dasharray="5 5"><path d="M262 100L420 140M738 100L590 140M262 250L420 200M738 250L590 200"/></g>`},
kringloop:{titel:'Stoffen gaan rond, energie stroomt',vb:'0 0 1000 400',
 bij:'De plant maakt van anorganische stoffen (koolstofdioxide en water) organische stoffen (glucose). De koolmees verbrandt die weer tot koolstofdioxide en water. De stoffen gaan rond (groene pijlen); de energie komt binnen als licht en gaat weg als warmte (gele en oranje pijl).',
 svg:`<defs><marker id="pg31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#4fae58"/></marker><marker id="py31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f2bf55"/></marker><marker id="po31" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e0703a"/></marker></defs>
 <circle cx="60" cy="200" r="34" fill="#f2bf55"/><path d="M100 200H190" stroke="#f2bf55" stroke-width="5" marker-end="url(#py31)"/>
 <g transform="translate(270 140) scale(.6)">${zonnebloem}</g>
 <g transform="translate(730 210) scale(1.2)">${mees}</g>
 <path d="M800 200H900" stroke="#e0703a" stroke-width="5" marker-end="url(#po31)"/>
 <g fill="none" stroke="#4fae58" stroke-width="4" marker-end="url(#pg31)"><path d="M340 90C440 30 560 30 660 110"/><path d="M660 300C560 370 440 370 340 300"/></g>
 <g class="m"><rect x="410" y="30" width="180" height="56" rx="10" fill="#0f2231" stroke="#4fae58"/><text class="t1" x="500" y="54">glucose + zuurstof</text><text class="t2" x="500" y="75">organische stof</text>
 <rect x="410" y="316" width="180" height="56" rx="10" fill="#0f2231" stroke="#4fae58"/><text class="t1" x="500" y="340">koolstofdioxide + water</text><text class="t2" x="500" y="361">anorganische stoffen</text>
 <text class="t3" x="60" y="260">licht</text><text class="t3" x="940" y="190">warmte</text><text class="t1" x="270" y="275">autotroof</text><text class="t1" x="730" y="290">heterotroof</text></g>`,
 labels:[
  {t:'fotosynthese',x:300,y:120,lx:180,ly:60},
  {t:'verbranding',x:700,y:190,lx:820,ly:120,r:1},
  {t:'organische stof',x:590,y:58,lx:640,ly:30,r:1},
  {t:'anorganische stof',x:410,y:350,lx:395,ly:380}]},
etiket:{titel:'Voedingswaarde op het etiket van een mueslireep',vb:'0 0 1000 360',
 bij:'Op het etiket staat de energie per 100 gram, in kilojoule (kJ) en kilocalorie (kcal). Koolhydraten en vetten zijn vooral brandstof, eiwitten vooral bouwstof.',
 svg:`<rect x="300" y="20" width="400" height="320" rx="10" fill="#f4f1e8"/><g class="dk"><text x="320" y="56" style="font-size:20px;font-weight:700">Voedingswaarde</text><text x="560" y="56" style="font-size:15px">per 100 g</text></g>
 <path d="M320 70H680" stroke="#3a2a20" stroke-width="3"/>
 ${[['Energie','1850 kJ / 440 kcal',100,1],['Vetten','17 g',140],['Koolhydraten','60 g',180],['  waarvan suikers','25 g',214],['Voedingsvezel','6 g',248],['Eiwitten','9 g',282],['Zout','0,3 g',316]].map(([a,b,y,bo])=>`<g class="dk"><text x="320" y="${y}" style="font-size:16px;${bo?'font-weight:700':''}">${a}</text><text x="680" y="${y}" style="font-size:16px;text-anchor:end;${bo?'font-weight:700':''}">${b}</text></g><path d="M320 ${y+10}H680" stroke="#b8ae98" stroke-width="1"/>`).join('')}`,
 labels:[
  {t:'kilojoule',x:640,y:84,lx:730,ly:60,r:1},
  {t:'brandstof',x:316,y:135,lx:200,ly:140},
  {t:'brandstof',x:316,y:175,lx:200,ly:190},
  {t:'bouwstof',x:316,y:277,lx:200,ly:280}]}
});
Object.assign(LP['3.1'].begr,{
 'organische stof':'Stof die door organismen wordt gemaakt, met koolstofatomen en veel chemische energie: koolhydraten, vetten, eiwitten.',
 'anorganische stof':'Stof zonder bruikbare chemische energie voor organismen, zoals water, koolstofdioxide, zuurstof en mineralen.',
 'autotroof':'Maakt zelf organische stoffen uit anorganische stoffen, met lichtenergie (planten, algen).',
 'heterotroof':'Moet organische stoffen opnemen die andere organismen hebben gemaakt (dieren, schimmels, de meeste bacteriën).',
 'kringloop':'Stoffen worden steeds opnieuw gebruikt: van anorganisch naar organisch en weer terug.',
 'brandstof':'Voedingsstof die wordt verbrand om energie vrij te maken, vooral koolhydraten en vetten.',
 'bouwstof':'Voedingsstof waarmee nieuwe cellen en weefsels worden gemaakt, vooral eiwitten, maar ook water en mineralen.',
 'reservestof':'Voorraad voor later: vet bij dieren en mensen, zetmeel of olie bij planten.',
 'kilojoule':'Eenheid van energie (kJ). Op etiketten staat ook kilocalorie (kcal): 1 kcal ≈ 4,2 kJ.'});
}
