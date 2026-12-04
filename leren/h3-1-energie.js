/* BioSphere Leren – 3.1 Energie: waarom elk organisme voedsel nodig heeft. Opbouw: zie js/09-leren.js (varianten A, B, A2, B2).
   Rode draad: op een koude ochtend fiets je naar school. Waar komt de energie vandaan, en waar blijft ze?
   Overlap: stofwisseling als levenskenmerk in 1.1; bladgroenkorrel en mitochondrion in 2.1; fotosynthese uitgebreid in 3.2, verbranding in 3.3,
   voedingsstoffen in 5.3, energiestroom in een ecosysteem in 7.2/7.3. Hier: het grote plaatje (energie komt van de zon, wordt omgezet, eindigt als warmte). */
{
/* ---------- A: basis/kader, leerjaar 1–2 ---------- */
const uA=[
 `<h2>Fietsen op een koude ochtend</h2>`,
 St('e',`<p>Het is een koude ochtend. Je eet twee boterhammen en fietst naar school. Na een paar minuten heb je het warm. Hoe kan dat?</p><p>Om te fietsen heb je ${Bg('energie')} nodig. Die energie haal je uit je ${Bg('voedsel')}. Je lichaam zet de energie uit je boterham om in beweging. Daarbij komt ook ${Bg('warmte')} vrij. Daarom krijg je het warm.</p>`),
 St('sv',`<p>Het is een koude ochtend in januari. Je eet twee boterhammen met pindakaas, pakt je fiets en trapt tegen de wind in naar school. Na tien minuten heb je het zo warm dat je je sjaal afdoet. In de eerste les heb je alweer trek.</p><p>Wat is hier gebeurd? Om te fietsen heb je ${Bg('energie')} nodig: het vermogen om iets te laten gebeuren, zoals bewegen, groeien of warm worden. Die energie zat opgeslagen in je ${Bg('voedsel')}. Je spieren hebben die energie omgezet in beweging. Daarbij kwam ook veel ${Bg('warmte')} vrij. Daardoor kreeg je het warm. En omdat je energie hebt gebruikt, heeft je lichaam nieuwe brandstof nodig: je krijgt honger.</p>`),
 `<h2>Waarvoor heb je energie nodig?</h2>`,
 St('e',`<p>Elk ${Bg('organisme')} heeft energie nodig. Ook als je slaapt. Je gebruikt energie om:</p><ul><li><b>te bewegen</b>: lopen, fietsen, ademhalen, je hart laten kloppen;</li><li><b>warm te blijven</b>: je lichaam is altijd ongeveer 37 °C;</li><li><b>te groeien en te herstellen</b>: nieuwe cellen maken, een wondje laten genezen;</li><li><b>je organen te laten werken</b>: vooral je hersenen gebruiken veel energie.</li></ul>`),
 St('sv',`<p>Elk ${Bg('organisme')} heeft voortdurend energie nodig, ook als het stilzit of slaapt. Dat hoort bij de levenskenmerken: een levend wezen heeft ${Bg('stofwisseling')} (${Rf('1.1')}). Jij gebruikt energie voor:</p><ul><li><b>Bewegen.</b> Niet alleen fietsen en lopen, maar ook je hartslag en je ademhaling.</li><li><b>Warm blijven.</b> Je lichaamstemperatuur is altijd ongeveer 37 °C, ook als het buiten vriest.</li><li><b>Groeien en herstellen.</b> Je lichaam maakt elke dag miljarden nieuwe cellen, bijvoorbeeld in je huid en je bloed.</li><li><b>Werk in je organen.</b> Je hersenen, lever en nieren werken dag en nacht. Je hersenen alleen gebruiken al ongeveer een vijfde van alle energie die je in rust nodig hebt.</li></ul><p>Zelfs als je de hele dag in bed ligt, gebruik je dus veel energie. Die energie noem je je ${Bg('ruststofwisseling')}.</p>`),
 {fig:'verbruik'},
 `<h2>Energie zit in voedsel</h2>`,
 St('e',`<p>In je voedsel zitten stoffen waar energie in zit. Dat zijn vooral ${Bg('koolhydraten','koolhydraat')} (zoals suiker en zetmeel) en ${Bg('vetten','vet')}. Je lichaam ‘verbrandt’ die stoffen in je cellen. Dat heet ${Bg('verbranding')}. Daarbij komt de energie vrij (${Rf('3.3')}).</p><p>Hoeveel energie er in voedsel zit, staat op de verpakking. Je meet het in ${Bg('kilojoule')} (kJ).</p>`),
 St('sv',`<p>De energie in voedsel zit opgeslagen in stoffen. Je lichaam gebruikt vooral ${Bg('koolhydraten','koolhydraat')} (suikers zoals ${Bg('glucose')}, en zetmeel uit brood, pasta en aardappels) en ${Bg('vetten','vet')} (uit boter, olie en pindakaas) als brandstof. ${Bg('Eiwitten','eiwit')} gebruik je vooral als bouwstof om te groeien. Welke stoffen er in voedsel zitten, leer je in ${Rf('5.3')}.</p><p>In je cellen worden die brandstoffen afgebroken. Dat gebeurt in kleine celdelen: de ${Bg('mitochondriën','mitochondrion')} (${Rf('2.1')}). Daar reageren de brandstoffen met zuurstof. Dat heet ${Bg('verbranding')}. Daarbij komt de energie vrij die je cel kan gebruiken. Hoe dat precies werkt, leer je in ${Rf('3.3')}.</p><p>Op elke verpakking staat hoeveel energie er in het voedsel zit, in ${Bg('kilojoule')} (kJ). Een boterham met pindakaas bevat ongeveer 900 kJ. Een tiener heeft per dag zo’n 9000 tot 12 000 kJ nodig.</p>`),
 `<h2>Waar komt de energie vandaan?</h2>`,
 St('e',`<p>De energie in je boterham komt van de <b>zon</b>. Het brood is gemaakt van graan. De graanplant heeft met zonlicht zelf voedsel gemaakt. Dat heet ${Bg('fotosynthese')} (${Rf('3.2')}).</p><p>Zo gaat de energie van de zon naar de plant, van de plant naar jou, en van jou naar de fiets.</p>`),
 St('sv',`<p>Volg de energie terug. Je boterham is gemaakt van meel, en meel komt van tarwe. Een tarweplant kan niet eten. Hij maakt zelf voedsel: met de energie van zonlicht maakt hij in zijn bladgroenkorrels glucose van water en koolstofdioxide. Dat heet ${Bg('fotosynthese')} (${Rf('3.2')}). Van die glucose maakt de plant zetmeel, dat hij opslaat in de graankorrels.</p><p>Zo reist de energie: de zon geeft ${Bg('lichtenergie')}. De plant zet die om in ${Bg('chemische energie')}: energie die is opgeslagen in stoffen, zoals zetmeel. Jij eet het brood en zet de chemische energie om in ${Bg('bewegingsenergie')} en ${Bg('warmte')}. Bijna alle energie van het leven op aarde komt zo uiteindelijk van de zon.</p>`),
 {fig:'keten'},
 `<h2>Zelf voedsel maken of voedsel eten</h2>`,
 St('e',`<p>Er zijn twee manieren om aan energie te komen:</p><ul><li><b>Zelf voedsel maken.</b> Planten maken zelf voedsel met zonlicht. Ze hoeven niet te eten.</li><li><b>Voedsel eten.</b> Dieren, mensen en schimmels kunnen dat niet. Zij eten andere organismen, of resten ervan. Een koe eet gras, een leeuw eet een zebra, een paddenstoel groeit op een dood blad.</li></ul><p>Ook planten verbranden voedsel om energie te krijgen. Ze maken het alleen eerst zelf.</p>`),
 St('sv',`<p>Organismen komen op twee manieren aan hun energie:</p><ul><li><b>Zelf voedsel maken.</b> Planten, algen en sommige bacteriën maken zelf voedsel met de energie van zonlicht. Ze zijn ${Bg('autotroof')}.</li><li><b>Voedsel van andere organismen.</b> Dieren, mensen, schimmels en de meeste bacteriën kunnen geen voedsel maken. Ze halen het van andere organismen: ze eten planten of dieren, of ze leven van dode resten. Ze zijn ${Bg('heterotroof')}.</li></ul><p>Let op: ook een plant gebruikt de glucose die hij maakt om energie vrij te maken. Een plant verbrandt dus ook, dag en nacht, net als jij (${Rf('3.3')}). Wie eet wie in de natuur, leer je bij voedselketens (${Rf('7.2')}).</p>`),
 {fig:'eters'},
 `<h2>Energie raakt nooit op, maar wordt omgezet</h2>`,
 St('e',`<p>Energie verdwijnt nooit. Ze verandert alleen van vorm. Licht wordt opgeslagen energie in voedsel. Die wordt beweging en warmte. Aan het eind is bijna alle energie warmte geworden. Die warmte kun je niet opnieuw gebruiken. Daarom moet je steeds opnieuw eten.</p>`),
 St('sv',`<p>Energie kan niet verdwijnen en niet uit het niets ontstaan. Ze wordt alleen <b>omgezet</b> van de ene vorm in de andere. Bij elke omzetting komt er warmte vrij. Je spieren zetten maar ongeveer een kwart van de energie uit voedsel om in beweging; de rest wordt warmte. Daarom krijg je het warm als je fietst.</p><p>Die warmte verdwijnt naar de omgeving. Een organisme kan warmte niet opnieuw omzetten in beweging of groei. Daarom moet elk organisme steeds nieuwe energie binnenkrijgen: planten via licht, dieren en mensen via voedsel.</p>`),
 St('v',`<div class="lr-ctx"><b>Warm of koud bloed.</b> Vogels en zoogdieren houden hun lichaam altijd warm. Ze zijn ${Bg('warmbloedig')}. Dat kost heel veel energie. Een spitsmuis moet elke paar uur eten, anders sterft hij. Reptielen zoals een slang of hagedis zijn ${Bg('koudbloedig')}: hun temperatuur gaat mee met de omgeving. Ze warmen op in de zon. Daardoor hebben ze veel minder voedsel nodig. Een grote python kan weken zonder eten.</div>`)];

LP['3.1']={
fig:{},
begr:{
 'energie':'Het vermogen om iets te laten gebeuren, zoals bewegen, groeien of warm worden. Energie verdwijnt nooit, ze wordt omgezet in een andere vorm.',
 'voedsel':'Alles wat een organisme eet of drinkt om aan energie en bouwstoffen te komen.',
 'warmte':'Vorm van energie. Bij elke omzetting van energie in een organisme komt warmte vrij.',
 'organisme':'Een levend wezen: een bacterie, schimmel, plant, dier of mens.',
 'stofwisseling':'Alle processen in een organisme waarbij stoffen worden opgenomen, omgezet en afgegeven. Een levenskenmerk.',
 'ruststofwisseling':'De energie die je lichaam gebruikt als je helemaal rustig ligt: voor hartslag, ademhaling, hersenen, organen en lichaamstemperatuur. Ook wel grondstofwisseling.',
 'koolhydraat':'Brandstof in voedsel, zoals suikers (glucose) en zetmeel. Zit veel in brood, pasta, aardappels en snoep.',
 'vet':'Brandstof in voedsel, zoals boter, olie en het vet in pindakaas. Bevat per gram ruim twee keer zoveel energie als koolhydraten.',
 'eiwit':'Voedingsstof die je vooral als bouwstof gebruikt: om te groeien en cellen te herstellen.',
 'glucose':'Een suiker. Planten maken het bij fotosynthese; alle organismen halen er energie uit bij verbranding.',
 'mitochondrion':'Celdeel (meervoud: mitochondriën) waarin verbranding plaatsvindt; hier komt energie vrij voor de cel.',
 'verbranding':'Proces in de cel waarbij brandstof (zoals glucose) met zuurstof reageert. Er ontstaan koolstofdioxide en water, en er komt energie vrij. Ook wel celademhaling.',
 'kilojoule':'Eenheid waarin je energie meet (kJ). Op verpakkingen staat ook vaak kilocalorie (kcal): 1 kcal = 4,2 kJ.',
 'fotosynthese':'Proces in de bladgroenkorrels waarbij een plant met lichtenergie van water en koolstofdioxide glucose maakt. Daarbij ontstaat zuurstof.',
 'lichtenergie':'Energie in licht, bijvoorbeeld zonlicht. Planten vangen het op met bladgroen.',
 'chemische energie':'Energie die is opgeslagen in stoffen, zoals glucose, zetmeel en vet. Komt vrij bij verbranding.',
 'bewegingsenergie':'Energie van iets dat beweegt, zoals een spier die samentrekt of een draaiend fietswiel.',
 'autotroof':'Een organisme dat zelf voedsel (glucose) maakt uit water en koolstofdioxide, meestal met lichtenergie. Bijvoorbeeld planten en algen.',
 'heterotroof':'Een organisme dat zijn voedsel haalt uit andere organismen of hun resten. Bijvoorbeeld dieren, mensen en schimmels.',
 'warmbloedig':'Met een lichaamstemperatuur die altijd ongeveer gelijk is, ook als het buiten koud is. Vogels en zoogdieren.',
 'koudbloedig':'Met een lichaamstemperatuur die meegaat met de omgeving. Bijvoorbeeld vissen, amfibieën en reptielen. Ook wel wisselwarm.',
 'bladgroenkorrel':'Groen celdeel in plantencellen waarin fotosynthese plaatsvindt.'},
A:{min:20,
 doelen:['Je kunt uitleggen waarom elk organisme energie nodig heeft en waarvoor het die energie gebruikt.','Je kunt vertellen dat energie in voedsel zit en dat die vrijkomt bij verbranding.','Je kunt uitleggen dat de energie in voedsel uiteindelijk van de zon komt.','Je kunt het verschil uitleggen tussen organismen die zelf voedsel maken en organismen die voedsel eten.'],
 waarom:[St('e',`<p>Waarom krijg je honger? En waarom heb je het warm na het sporten? Dat heeft allemaal met energie te maken. In deze paragraaf leer je waar die energie vandaan komt.</p>`),
  St('sv',`<p>Je eet elke dag, maar waarom eigenlijk? Je bent toch al gegroeid tot wat je nu bent? In deze paragraaf ontdek je dat eten vooral nodig is voor energie: om te bewegen, warm te blijven en je lichaam te laten werken. En je volgt de energie in je boterham helemaal terug tot de zon.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Rillen.</b> Heb je het koud, dan ga je rillen. Je spieren trekken dan snel samen en weer ontspannen. Daarbij komt warmte vrij. Zo verwarm je jezelf.</p>`,
  St('sv',`<p><b>Een tuinkers op de vensterbank.</b> Een tuinkersplantje groeit zonder dat je het eten geeft. Het heeft alleen water, licht en lucht nodig. Zet je het in een donkere kast, dan wordt het slap en geel. Zonder licht kan het geen voedsel maken.</p>`)],
 verdieping:[`<p>Er bestaan ook organismen die niet van de zon afhankelijk zijn. Diep in de oceaan, bij hete bronnen op de zeebodem, leven bacteriën die energie halen uit stoffen die uit de bodem komen, zoals waterstofsulfide. Rond die bronnen leven wormen, krabben en mosselen die van deze bacteriën afhankelijk zijn. Een heel ecosysteem zonder zonlicht!</p>`],
 kennen:['Elk organisme heeft energie nodig: om te bewegen, warm te blijven, te groeien en organen te laten werken.','Energie zit in voedsel, vooral in koolhydraten en vetten. Bij verbranding in je cellen komt de energie vrij.','Energie meet je in kilojoule (kJ).','De energie in voedsel komt van de zon: planten maken voedsel met licht (fotosynthese).',St('sv','Autotroof: maakt zelf voedsel (planten). Heterotroof: haalt voedsel van andere organismen (dieren, mens, schimmels).'),'Energie verdwijnt niet, maar wordt omgezet. Uiteindelijk wordt alles warmte.'],
 vragen:[
  {q:'Waarom heb je ook energie nodig als je slaapt?',g:0,o:[['Je hart, ademhaling en hersenen werken door en je lichaam blijft warm.','Dat is je ruststofwisseling.',1],['Dat is niet zo: in je slaap gebruik je geen energie.','Ook in je slaap werkt je lichaam door.'],['Alleen om te dromen.','Je hart, longen en temperatuur kosten veel meer.']]},
  {q:'In welke stoffen in voedsel zit vooral de energie?',g:1,o:[['Koolhydraten en vetten','Dat zijn de brandstoffen.',1],['Water en zouten','Daar zit geen energie in die je kunt gebruiken.'],['Vitamines','Vitamines heb je nodig, maar ze leveren geen energie.']]},
  {q:'Waar komt de energie in een boterham uiteindelijk vandaan?',g:2,o:[['Van de zon','De graanplant heeft met zonlicht voedsel gemaakt.',1],['Van de bakker','De bakker bakt het brood, maar maakt de energie niet.'],['Van de bodem','Uit de bodem haalt een plant water en zouten, geen energie.']]},
  {q:'Welk organisme maakt zelf voedsel?',g:3,o:[['Een eikenboom','Planten maken voedsel met licht.',1],['Een paddenstoel','Schimmels halen voedsel uit dode resten.'],['Een koe','Een koe eet gras.']]},
  {q:'Na het sporten heb je het warm. Hoe komt dat?',g:0,o:[['Bij het omzetten van energie in beweging komt veel warmte vrij.','Een groot deel van de energie wordt warmte.',1],['Je hart pompt warm water rond.','Bloed verdeelt de warmte, maar maakt die niet.'],['Door de zon.','Ook binnen in de gymzaal krijg je het warm.']]},
  {q:'Hoe heet de eenheid voor energie op een verpakking?',g:1,st:'sv',o:[['Kilojoule (kJ)','Soms staat er ook kilocalorie (kcal).',1],['Kilogram (kg)','Dat is massa.'],['Liter (l)','Dat is inhoud.']]},
  {q:'Een slang hoeft veel minder te eten dan een muis die even zwaar is. Waarom?',g:0,st:'v',o:[['Een slang is koudbloedig en gebruikt geen energie om warm te blijven.','Warm blijven kost een muis heel veel energie.',1],['Een slang beweegt nooit.','Een slang beweegt wel, maar warm blijven kost meer.'],['Een slang maakt zelf voedsel.','Een slang is heterotroof: hij eet andere dieren.']]}]},

/* ---------- B: gt/havo/vwo, leerjaar 1–2 ---------- */
B:{min:25,
 doelen:['Je kunt uitleggen waarvoor organismen energie nodig hebben, ook in rust.','Je kunt beschrijven dat energie als chemische energie in voedsel zit en bij verbranding in de mitochondriën vrijkomt.','Je kunt de energieketen van zon tot beweging en warmte beschrijven met de juiste energievormen.','Je kunt autotrofe en heterotrofe organismen onderscheiden en voorbeelden geven.'],
 waarom:[St('e',`<p>Alles wat leeft, heeft energie nodig. In deze paragraaf leer je waar die energie vandaan komt en waar ze blijft.</p>`),
  St('sv',`<p>Een kolibrie drinkt elke dag meer dan zijn eigen gewicht aan nectar. Een python eet een paar keer per jaar. Een eik eet nooit. Toch hebben ze alle drie energie nodig. In deze paragraaf ontdek je hoe organismen aan energie komen, waarvoor ze die gebruiken en waarom energie in de natuur altijd in één richting stroomt: van de zon naar warmte.</p>`)],
 uitleg:[...uA,
  St('sv',`<h2>Energie meten</h2><p>Hoeveel energie in voedsel zit, kun je meten door het te verbranden en te kijken hoeveel warmte vrijkomt. Zo weten we dat 1 gram vet ongeveer 38 kJ bevat, en 1 gram koolhydraten of eiwitten ongeveer 17 kJ. Daarom is vet een goede manier om energie op te slaan: het neemt weinig ruimte in. Dieren die een winterslaap houden, zoals een egel, eten in de herfst een vetlaag aan. Planten slaan energie vaak op als zetmeel, bijvoorbeeld in aardappels en graankorrels. Je kunt dit zelf onderzoeken door een pinda te verbranden onder een buisje water en te meten hoeveel warmer het water wordt. Hoe je zo’n onderzoek opzet, leer je in ${Rf('8.2')}.</p>`)],
 voorbeelden:[`<p><b>Rillen.</b> Heb je het koud, dan ga je rillen. Je spieren trekken snel samen zonder dat je beweegt. Bijna alle energie wordt dan warmte. Zo houd je je temperatuur op 37 °C.</p>`,
  St('sv',`<p><b>Een egel in de herfst.</b> In september en oktober eet een egel zo veel mogelijk slakken, kevers en wormen. Hij legt een dikke vetlaag aan. In zijn winterslaap daalt zijn lichaamstemperatuur naar ongeveer 5 °C en klopt zijn hart nog maar een paar keer per minuut. Zo gebruikt hij weinig energie en kan hij maanden teren op zijn vet.</p>`)],
 verdieping:[`<p>Er bestaan ook organismen die niet van de zon afhankelijk zijn. Bij hete bronnen op de zeebodem leven bacteriën die energie halen uit stoffen zoals waterstofsulfide. Ze zijn ook autotroof: ze maken zelf voedsel, maar zonder licht. Wormen, krabben en mosselen leven daar van die bacteriën.</p>`,
  St('v',`<p>Een kolibrie heeft van alle vogels de snelste stofwisseling. Zijn hart klopt in rust ongeveer 500 keer per minuut, tijdens het vliegen meer dan 1000 keer. Om ’s nachts niet te verhongeren, verlaagt hij zijn lichaamstemperatuur en zijn stofwisseling sterk: hij gaat in een soort mini-winterslaap.</p>`)],
 kennen:['Energie gebruik je om te bewegen, warm te blijven, te groeien en organen te laten werken; ook in rust (ruststofwisseling).','Brandstoffen: koolhydraten en vetten; eiwitten vooral bouwstof. Verbranding in de mitochondriën.','Energieketen: lichtenergie → (fotosynthese) → chemische energie in voedsel → bewegingsenergie + warmte.','Autotroof (zelf voedsel maken) en heterotroof (voedsel van andere organismen), met voorbeelden.','Energie wordt omgezet, niet verbruikt; uiteindelijk wordt alles warmte. Warmbloedig en koudbloedig.'],
 vragen:[
  {q:'Welke vorm van energie zit opgeslagen in een boterham?',g:1,o:[['Chemische energie','Energie opgeslagen in stoffen zoals zetmeel.',1],['Lichtenergie','Licht is door de plant al omgezet.'],['Bewegingsenergie','Een boterham beweegt niet.']]},
  {q:'Waar in de cel komt de energie uit glucose vrij?',g:1,o:[['In de mitochondriën','Daar vindt de verbranding plaats.',1],['In de celkern','De celkern bevat het DNA.'],['In de bladgroenkorrels','Daar wordt glucose juist gemaakt.']]},
  {q:'Welke energieketen is juist?',g:2,o:[['lichtenergie → chemische energie → bewegingsenergie + warmte','Zon → voedsel → spieren.',1],['chemische energie → lichtenergie → warmte','Licht komt aan het begin.'],['warmte → bewegingsenergie → lichtenergie','Warmte staat aan het eind.']]},
  {q:'Welk organisme is heterotroof?',g:3,o:[['Een champignon','Een schimmel haalt voedsel uit dode resten.',1],['Een zonnebloem','Een plant is autotroof.'],['Een zeewier','Algen maken zelf voedsel met licht.']]},
  {q:'Waarom heb je na een uur fietsen opnieuw energie nodig?',g:2,o:[['De energie is omgezet in beweging en warmte, en warmte kun je niet opnieuw gebruiken.','Energie verdwijnt niet, maar wordt onbruikbaar voor je lichaam.',1],['De energie is verdwenen.','Energie kan niet verdwijnen.'],['Je spieren zijn op.','Je spieren zijn er nog; de brandstof is omgezet.']]},
  {q:'Doet een plant ook aan verbranding?',g:3,st:'sv',o:[['Ja, dag en nacht, om energie uit glucose vrij te maken.','Planten hebben ook mitochondriën.',1],['Nee, planten doen alleen fotosynthese.','Ook planten moeten energie vrijmaken uit glucose.'],['Alleen overdag.','Verbranding gaat ook ’s nachts door.']]},
  {q:'Waarom slaan dieren voor de winter liever vet op dan koolhydraten?',g:1,st:'v',o:[['Vet bevat per gram ruim twee keer zoveel energie.','38 kJ per gram tegen 17 kJ.',1],['Vet is makkelijker te verteren.','Daar gaat het niet om.'],['Koolhydraten leveren geen energie.','Koolhydraten zijn ook brandstof.']]}]},

/* ---------- A2: basis/kader, leerjaar 3 (examenstof) ---------- */
A2:{min:20,
 voorkennis:`<p>In de onderbouw heb je geleerd dat elk organisme energie nodig heeft. Lees de uitleg nog eens door. Nieuw zijn de woorden <b>autotroof</b> en <b>heterotroof</b> en het deel <b>Examen: energie volgen</b>.</p>`,
 doelen:['Je kunt uitleggen waarvoor organismen energie gebruiken.','Je kunt uitleggen dat energie in voedsel zit en bij verbranding vrijkomt.','Je kunt de weg van de energie beschrijven: van de zon via planten naar dieren en mensen.','Je kunt bij een organisme zeggen of het autotroof of heterotroof is.'],
 uitleg:uA.concat([`<h2>Autotroof en heterotroof</h2><p>Op het examen gebruik je deze woorden:</p><ul><li>${Bg('autotroof')}: maakt zelf voedsel (glucose) uit water en koolstofdioxide, met lichtenergie. Voorbeelden: planten, algen.</li><li>${Bg('heterotroof')}: haalt voedsel van andere organismen of van dode resten. Voorbeelden: dieren, mensen, schimmels, de meeste bacteriën.</li></ul>`,
  `<h2>Examen: energie volgen</h2><p>Op het examen moet je vaak de weg van de energie beschrijven. Gebruik dit stappenplan:</p><ol><li>Begin bij de <b>zon</b>: lichtenergie.</li><li>Een <b>plant</b> zet licht om in chemische energie (fotosynthese, ${Rf('3.2')}).</li><li>Een <b>dier</b> eet de plant (of een ander dier) en krijgt zo de energie.</li><li>Bij <b>verbranding</b> in de cellen komt de energie vrij voor beweging, groei en warmte (${Rf('3.3')}).</li></ol>`,
  St('sv',`<div class="lr-ctx"><b>Let op.</b> Schrijf niet ‘de energie is op’ of ‘de energie is verbruikt’. Energie verdwijnt nooit. Schrijf: ‘de energie is omgezet in warmte’.</div>`)]),
 kennen:['Elk organisme heeft energie nodig: bewegen, warm blijven, groeien, organen laten werken.','Energie zit in koolhydraten en vetten; vrij bij verbranding in de mitochondriën.','Weg van de energie: zon → plant (fotosynthese) → dier/mens → beweging en warmte.','Autotroof (planten, algen) en heterotroof (dieren, mensen, schimmels).','Energie wordt omgezet, niet verbruikt.'],
 vragen:[
  {q:'Examenvraag: een konijn is …',g:3,o:[['heterotroof','Een konijn eet planten.',1],['autotroof','Een konijn kan geen voedsel maken.'],['allebei','Een konijn maakt nooit zelf voedsel.']]},
  {q:'Examenvraag: een kropsla in een kas is …',g:3,o:[['autotroof','Sla maakt zelf voedsel met licht.',1],['heterotroof','Sla eet geen andere organismen.'],['geen van beide','Elk organisme is autotroof of heterotroof.']]},
  {q:'Zet de weg van de energie in de goede volgorde.',g:2,o:[['zon → gras → koe → mens','De energie gaat van de zon via de plant naar de dieren.',1],['gras → zon → koe → mens','De zon staat aan het begin.'],['mens → koe → gras → zon','Dat is precies andersom.']]},
  {q:'Wat gebeurt er bij verbranding in je cellen?',g:1,o:[['Er komt energie vrij uit voedsel.','Met zuurstof wordt de brandstof afgebroken.',1],['Er wordt voedsel gemaakt.','Dat is fotosynthese.'],['Er wordt zuurstof gemaakt.','Bij verbranding wordt zuurstof juist gebruikt.']]},
  {q:'Waarvoor gebruikt je lichaam energie als je stil op de bank zit?',g:0,o:[['Voor je hartslag, ademhaling, hersenen en lichaamstemperatuur','Dat is je ruststofwisseling.',1],['Nergens voor','Je lichaam werkt altijd door.'],['Alleen voor groeien','Ook je hart en hersenen gebruiken veel energie.']]},
  {q:'Welke zin is goed?',g:2,st:'sv',o:[['De energie uit voedsel wordt omgezet in beweging en warmte.','Energie verdwijnt nooit.',1],['De energie uit voedsel is na het sporten verdwenen.','Energie kan niet verdwijnen.'],['Je spieren maken nieuwe energie.','Spieren zetten energie om, ze maken die niet.']]}]},

/* ---------- B2: gt leerjaar 3 (examenstof) ---------- */
B2:{min:30,
 voorkennis:`<p>Je weet uit de onderbouw dat organismen energie nodig hebben, dat die van de zon komt en dat voedsel chemische energie bevat. Nu ga je ermee redeneren: hoe stroomt energie door organismen, en wat betekent dat voor je energiebalans?</p>`,
 doelen:['Je kunt beschrijven waarvoor organismen energie gebruiken en wat ruststofwisseling is.','Je kunt de energieomzettingen van zon tot warmte beschrijven met de juiste energievormen.','Je kunt autotrofe en heterotrofe organismen onderscheiden en uitleggen dat beide groepen verbranden.','Je kunt met de energiebalans uitleggen waarom iemand aankomt, afvalt of gelijk blijft.'],
 uitleg:[...uA,
  `<h2>Fotosynthese en verbranding: twee kanten van één verhaal</h2>`,
  St('e',`<p>Bij fotosynthese maakt een plant glucose met licht. Bij verbranding komt de energie uit glucose weer vrij. Wat de plant bij fotosynthese maakt, gebruikt een cel bij verbranding.</p>`),
  St('sv',`<p>Fotosynthese en verbranding zijn elkaars spiegelbeeld:</p><ul><li><b>Fotosynthese</b> (alleen in cellen met bladgroenkorrels): water + koolstofdioxide + lichtenergie → glucose + zuurstof (${Rf('3.2')}).</li><li><b>Verbranding</b> (in alle levende cellen): glucose + zuurstof → water + koolstofdioxide + energie (${Rf('3.3')}).</li></ul><p>Autotrofe organismen doen allebei. Heterotrofe organismen doen alleen verbranding: ze halen de glucose (of andere brandstoffen) uit hun voedsel.</p>`),
  {fig:'kringloop'},
  `<h2>De energiebalans</h2>`,
  St('e',`<p>Eet je meer energie dan je gebruikt, dan slaat je lichaam de rest op als vet. Je komt aan. Eet je minder dan je gebruikt, dan gebruikt je lichaam vet. Je valt af. Is het gelijk, dan blijft je gewicht gelijk.</p>`),
  St('sv',`<p>Je ${Bg('energiebalans')} is het verschil tussen de energie die je binnenkrijgt met voedsel en de energie die je gebruikt.</p><ul><li>Binnenkrijgen &gt; gebruiken: je lichaam slaat het overschot op als vet (en een beetje als glycogeen in lever en spieren). Je komt aan.</li><li>Binnenkrijgen &lt; gebruiken: je lichaam gebruikt zijn reserves. Je valt af.</li><li>Gelijk: je gewicht blijft gelijk.</li></ul><p>Hoeveel energie je gebruikt, hangt af van je ruststofwisseling (die is groter bij een groter lichaam en bij jongeren in de groei) en van hoeveel je beweegt. Meer over gezond eten in ${Rf('5.3')}.</p>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: rekenen met energie.</b> Een leerling gebruikt op een dag 10 500 kJ en eet 11 400 kJ. Het overschot is 900 kJ. 1 gram lichaamsvet bevat ongeveer 38 kJ, dus het lichaam slaat ongeveer 900 : 38 ≈ 24 gram vet op. Schrijf bij zo’n som steeds de eenheid erbij.</div>`)],
 voorbeelden:[`<p><b>Een marathonloper.</b> Een marathonloper gebruikt tijdens de wedstrijd ongeveer 12 000 kJ extra, meer dan hij op een gewone dag in totaal gebruikt. Hij eet de dagen ervoor veel pasta, zodat zijn spieren en lever volzitten met glycogeen: een opgeslagen vorm van glucose.</p>`],
 verdieping:[`<p>Waarom staat er op de verpakking ‘energie’ en niet ‘calorieën’? De joule is de officiële eenheid in de wetenschap. De calorie is een oudere eenheid: de energie die nodig is om 1 gram water 1 °C warmer te maken. 1 kilocalorie = 4,2 kilojoule.</p>`],
 kennen:['Energie voor bewegen, warm blijven, groeien, organen; ruststofwisseling.','Energieomzettingen: lichtenergie → chemische energie → bewegingsenergie + warmte.','Fotosynthese en verbranding in woorden; autotroof doet beide, heterotroof alleen verbranding.','Energiebalans: meer binnen dan gebruikt → aankomen (vet), minder → afvallen.','Energie wordt omgezet, niet verbruikt.'],
 begr:{'energiebalans':'Verschil tussen de energie die je binnenkrijgt met voedsel en de energie die je gebruikt. Bepaalt of je aankomt, afvalt of gelijk blijft.','glycogeen':'Opgeslagen vorm van glucose in lever en spieren.'},
 vragen:[
  {q:'Examenvraag: welke energievorm ontstaat bij elke omzetting in een organisme?',g:1,o:[['Warmte','Bij elke omzetting komt warmte vrij.',1],['Lichtenergie','Alleen sommige organismen (zoals vuurvliegjes) maken licht.'],['Chemische energie','Die wordt juist omgezet.']]},
  {q:'Welke organismen doen aan verbranding?',g:2,o:[['Alle organismen, ook planten','Elke levende cel moet energie vrijmaken.',1],['Alleen dieren en mensen','Planten verbranden ook glucose.'],['Alleen heterotrofe organismen','Autotrofe organismen verbranden ook.']]},
  {q:'Iemand eet per dag 9000 kJ en gebruikt 10 000 kJ. Wat gebeurt er op den duur?',g:3,o:[['Hij valt af: het lichaam gebruikt zijn vetreserves.','Er gaat meer uit dan erin komt.',1],['Hij komt aan.','Dan zou hij meer moeten eten dan hij gebruikt.'],['Er verandert niets.','Er is een tekort van 1000 kJ per dag.']]},
  {q:'Welke stoffen gebruikt een plant bij fotosynthese?',g:2,o:[['Water en koolstofdioxide','Met licht maakt de plant er glucose van.',1],['Glucose en zuurstof','Die ontstaan bij fotosynthese.'],['Zuurstof en water','Zuurstof komt juist vrij.']]},
  {q:'Waarom heeft een jongere in de groei per kilo lichaam meer energie nodig dan een volwassene?',g:0,o:[['Groeien kost energie: er worden veel nieuwe cellen en stoffen gemaakt.','Opbouw van nieuw weefsel kost energie.',1],['Jongeren hebben geen ruststofwisseling.','Iedereen heeft een ruststofwisseling.'],['Jongeren hebben meer mitochondriën per cel.','Dat is niet de verklaring.']]},
  {q:'Een egel overleeft de winter zonder te eten. Wat klopt?',g:0,st:'sv',o:[['Hij verlaagt zijn temperatuur en stofwisseling en teert op zijn vetreserve.','Zo gebruikt hij heel weinig energie.',1],['Hij gebruikt in de winterslaap geen energie.','Hij gebruikt wel energie, maar heel weinig.'],['Hij maakt zelf voedsel.','Een egel is heterotroof.']]},
  {q:'Een leerling eet 1520 kJ meer dan ze gebruikt. 1 gram vet bevat 38 kJ. Hoeveel vet slaat haar lichaam ongeveer op?',g:3,st:'v',o:[['40 gram','1520 : 38 = 40 gram.',1],['1520 gram','Je moet delen door de energie per gram.'],['4 gram','Reken nog eens na: 1520 : 38.']]}]}
};

/* ---------- uitlegtekeningen 3.1 ---------- */
const zon=(x,y,r)=>`<g transform="translate(${x} ${y})"><g stroke="#f2bf55" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M${(r+8)*Math.cos(a*Math.PI/180)} ${(r+8)*Math.sin(a*Math.PI/180)}L${(r+20)*Math.cos(a*Math.PI/180)} ${(r+20)*Math.sin(a*Math.PI/180)}"/>`).join('')}</g><circle r="${r}" fill="#f2bf55"/></g>`;
const tarwe=`<g stroke="#c9a54a" stroke-width="3" fill="none"><path d="M0 70V-30M-22 70C-22 30 -18 0 -20 -20M22 70C22 30 18 0 20 -20"/></g><g fill="#e2c46a">${[-30,-18,-6,6].map(y=>`<ellipse cx="-5" cy="${y}" rx="5" ry="8" transform="rotate(-25 -5 ${y})"/><ellipse cx="5" cy="${y}" rx="5" ry="8" transform="rotate(25 5 ${y})"/>`).join('')}${[-38,-26,-14].map(y=>`<ellipse cx="-24" cy="${y}" rx="4" ry="7" transform="rotate(-25 -24 ${y})"/><ellipse cx="-16" cy="${y}" rx="4" ry="7" transform="rotate(25 -16 ${y})"/><ellipse cx="16" cy="${y}" rx="4" ry="7" transform="rotate(-25 16 ${y})"/><ellipse cx="24" cy="${y}" rx="4" ry="7" transform="rotate(25 24 ${y})"/>`).join('')}</g><g fill="#4f9a4a"><path d="M0 40C14 30 26 30 34 24C24 40 12 44 0 46Z"/><path d="M0 56C-14 46 -26 46 -34 40C-24 56 -12 60 0 62Z"/></g>`;
const brood=`<path d="M-40 34V-6C-52 -10 -52 -40 -26 -42C-14 -54 14 -54 26 -42C52 -40 52 -10 40 -6V34Z" fill="#c98a45" stroke="#8a5a2a" stroke-width="3"/><path d="M-32 28V-4C-42 -10 -40 -32 -22 -33C-12 -44 12 -44 22 -33C40 -32 42 -10 32 -4V28Z" fill="#f1dcae"/><path d="M-26 -10C-10 -22 10 -22 26 -10C20 6 -20 6 -26 -10Z" fill="#a8672e" opacity=".55"/>`;
const fietser=`<g fill="none" stroke="#9fb3c4" stroke-width="4"><circle cx="-46" cy="40" r="30"/><circle cx="46" cy="40" r="30"/><path d="M-46 40L-10 40L22 0L-26 0Z M-10 40L-26 -6M22 0L46 40M22 0L20 -12H32"/></g>
 <g stroke="#2fd0c8" stroke-width="9" stroke-linecap="round" fill="none"><path d="M-22 -10L-4 -58"/><path d="M-4 -58L24 -14"/><path d="M-20 -10L-4 18L-12 40"/><path d="M-20 -10L6 12L-2 30"/></g><circle cx="2" cy="-74" r="13" fill="#e8b48c"/><path d="M-10 -80C-8 -94 14 -94 15 -78Z" fill="#6b3fa0"/>`;
const golf=(x,y)=>`<path d="M${x} ${y}c-6 -8 6 -14 0 -22s6 -14 0 -22" stroke="#e05555" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
const plant=`<path d="M0 60V-10" stroke="#3f8a45" stroke-width="5"/><g fill="#4fae58" stroke="#2f7a37" stroke-width="2"><path d="M0 30C-30 26 -44 4 -46 -10C-20 -8 -4 8 0 30Z"/><path d="M0 10C30 6 44 -16 46 -30C20 -28 4 -12 0 10Z"/><path d="M0 -10C-14 -24 -14 -44 0 -58C14 -44 14 -24 0 -10Z"/></g>`;
const konijn=`<ellipse cx="0" cy="20" rx="40" ry="26" fill="#b49a80"/><circle cx="-38" cy="-2" r="18" fill="#b49a80"/><ellipse cx="-44" cy="-36" rx="6" ry="20" fill="#b49a80" transform="rotate(-12 -44 -36)"/><ellipse cx="-32" cy="-38" rx="6" ry="20" fill="#b49a80" transform="rotate(8 -32 -38)"/><circle cx="-44" cy="-4" r="3" fill="#222"/><circle cx="38" cy="14" r="9" fill="#e8e2d0"/><path d="M-56 4C-62 6 -64 10 -60 12" stroke="#4fae58" stroke-width="5" fill="none"/>`;
const paddenstoel=`<path d="M-56 46C-30 30 30 28 60 46C30 54 -30 56 -56 46Z" fill="#8a5a2a"/><path d="M-40 44C-30 36 -20 40 -18 46" stroke="#5a3d24" stroke-width="2" fill="none"/><rect x="-8" y="-4" width="16" height="44" rx="6" fill="#e8e2d0"/><path d="M-38 0C-38 -34 38 -34 38 0Z" fill="#c98a45"/><g fill="#e8e2d0"><circle cx="-16" cy="-14" r="4"/><circle cx="8" cy="-20" r="3"/><circle cx="20" cy="-8" r="3"/></g><g stroke="#e8e2d0" stroke-width="1.4" opacity=".7"><path d="M-6 40L-22 54M4 40L14 56M0 40L0 58"/></g>`;
const pijl=(x1,x2,y,id)=>`<path d="M${x1} ${y}H${x2}" stroke="#2fd0c8" stroke-width="3" marker-end="url(#${id})"/>`;
Object.assign(LP['3.1'].fig,{
keten:{titel:'De energie in je fietstocht komt van de zon',vb:'0 0 1000 320',
 bij:'Lichtenergie van de zon wordt in de tarweplant omgezet in chemische energie (zetmeel). Via het brood komt die energie in jouw spieren. Daar wordt ze omgezet in bewegingsenergie en warmte.',
 svg:`<defs><marker id="p31a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2fd0c8"/></marker></defs>
 ${zon(95,140,42)}<g transform="translate(320 150)">${tarwe}</g><g transform="translate(540 160)">${brood}</g><g transform="translate(800 170)">${fietser}</g>${golf(770,96)}${golf(800,90)}${golf(830,96)}
 ${pijl(170,250,150,'p31a')}${pijl(380,470,150,'p31a')}${pijl(610,690,150,'p31a')}
 <g class="t1" text-anchor="middle"><text x="95" y="232">zon</text><text x="320" y="262">tarwe</text><text x="540" y="232">brood</text><text x="800" y="262">jij op de fiets</text></g>
 <g class="t2" text-anchor="middle"><text x="210" y="134">licht</text><text x="425" y="134">eten</text><text x="650" y="134">eten</text></g>`,
 labels:[
  {t:'lichtenergie',x:95,y:180,lx:60,ly:300,r:1},
  {t:'fotosynthese',x:320,y:150,lx:250,ly:300,r:1,v:['B','B2','A2']},
  {t:'chemische energie',x:540,y:160,lx:450,ly:300,r:1},
  {t:'bewegingsenergie',x:846,y:210,lx:840,ly:300,r:1},
  {t:'warmte',x:800,y:64,lx:880,ly:40,r:1}]},
verbruik:{titel:'Waar blijft de energie van een tiener op een gewone schooldag?',vb:'0 0 1000 300',
 bij:'Ongeveer twee derde van je energie gebruik je in rust: voor je hart, ademhaling, hersenen, organen en lichaamstemperatuur. De rest gaat naar bewegen en het verteren van voedsel. Het precieze deel verschilt per persoon en per dag. Uiteindelijk wordt bijna alles warmte.',
 svg:`<rect x="40" y="110" width="600" height="70" rx="8" fill="#2fd0c8"/><rect x="640" y="110" width="250" height="70" fill="#f2bf55"/><rect x="890" y="110" width="70" height="70" rx="8" fill="#d98a9a"/><path d="M880 110h18v70h-18z" fill="#f2bf55"/>
 <g class="t3" text-anchor="middle" style="fill:#06121b;font-weight:700"><text x="340" y="152">± 65 %</text><text x="765" y="152">± 25 %</text><text x="925" y="152">± 10 %</text></g>
 <g class="t1" text-anchor="middle"><text x="340" y="90">in rust</text><text x="765" y="90">bewegen</text><text x="925" y="90">verteren</text></g>
 <g class="t2" text-anchor="middle"><text x="340" y="215">hart, ademhaling, hersenen, organen, 37 °C</text><text x="765" y="215">fietsen, lopen, sporten</text></g>
 ${golf(300,60)}${golf(340,54)}${golf(380,60)}`,
 labels:[
  {t:'ruststofwisseling',x:200,y:180,lx:120,ly:270,r:1},
  {t:'warmte',x:340,y:20,lx:420,ly:30,r:1}]},
eters:{titel:'Zelf voedsel maken of voedsel van anderen',vb:'0 0 1000 340',
 alleen:{oA:['A'],oB:['B','A2','B2']},
 bij:'De plant maakt met licht zelf voedsel. Het konijn eet planten. De paddenstoel haalt voedsel uit een dood blad. Alle drie verbranden ze voedsel in hun cellen om energie vrij te maken.',
 svg:`${zon(70,60,26)}<path d="M100 82L180 130" stroke="#f2bf55" stroke-width="3" stroke-dasharray="6 6"/>
 <g transform="translate(200 170)">${plant}</g><g transform="translate(520 190)">${konijn}</g><g transform="translate(830 190)">${paddenstoel}</g>
 <path d="M0 250H1000" stroke="#4f9a4a" stroke-width="6"/>
 <g class="t1" text-anchor="middle"><text x="200" y="290">plant</text><text x="520" y="290">konijn</text><text x="830" y="290">paddenstoel</text></g>
 <g class="oA t2" text-anchor="middle"><text x="200" y="314">maakt zelf voedsel</text><text x="520" y="314">eet planten</text><text x="830" y="314">eet dode resten</text></g>
 <g class="oB t2" text-anchor="middle"><text x="200" y="314">autotroof</text><text x="520" y="314">heterotroof</text><text x="830" y="314">heterotroof</text></g>`,
 labels:[
  {t:"lichtenergie",x:140,y:110,lx:250,ly:60,r:1},
  {t:'autotroof',x:200,y:120,lx:300,ly:130,r:1,v:['B','A2','B2']},
  {t:'heterotroof',x:540,y:170,lx:620,ly:100,r:1,v:['B','A2','B2']},
  {t:'heterotroof',x:830,y:170,lx:880,ly:100,r:1,v:['B','A2','B2']}]},
kringloop:{titel:'Fotosynthese en verbranding: elkaars spiegelbeeld',vb:'0 0 1000 300',
 bij:'Bij fotosynthese (bladgroenkorrel) wordt lichtenergie vastgelegd in glucose. Bij verbranding (mitochondrion) komt die energie weer vrij. De stoffen gaan rond; de energie stroomt in één richting: van licht naar warmte.',
 svg:`<defs><marker id="p31b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e8f0f6"/></marker></defs>
 <ellipse cx="260" cy="150" rx="110" ry="58" fill="#3f8a45" stroke="#2f6a35" stroke-width="3"/><g stroke="#9ed49f" stroke-width="5">${[-60,-30,0,30,60].map(d=>`<path d="M${260+d-14} ${150-8}H${260+d+14}M${260+d-14} ${150+8}H${260+d+14}"/>`).join('')}</g>
 <ellipse cx="740" cy="150" rx="110" ry="54" fill="#e0703a" stroke="#a8482a" stroke-width="3"/><path d="M650 150C670 120 680 180 700 150S730 120 740 150 770 180 790 150 820 120 830 150" stroke="#f4c28e" stroke-width="5" fill="none"/>
 <g stroke="#e8f0f6" stroke-width="3" fill="none" marker-end="url(#p31b)"><path d="M380 110C450 70 550 70 620 110"/><path d="M620 190C550 230 450 230 380 190"/></g>
 <g class="t2" text-anchor="middle"><text x="500" y="62">glucose + zuurstof</text><text x="500" y="250">water + koolstofdioxide</text></g>
 <g class="t1" text-anchor="middle"><text x="260" y="240">fotosynthese</text><text x="740" y="240">verbranding</text></g>
 ${zon(80,60,24)}${golf(900,120)}${golf(930,114)}${golf(960,120)}`,
 labels:[
  {t:"lichtenergie",x:80,y:90,lx:30,ly:268,r:1},
  {t:'bladgroenkorrel',x:260,y:110,lx:180,ly:24,r:1},
  {t:'mitochondrion',x:740,y:110,lx:670,ly:24,r:1},
  {t:"warmte",x:930,y:70,lx:860,ly:268,r:1}]}
});
}
