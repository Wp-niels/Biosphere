/* BioSphere Leren – 2.3 Weefsels, organen en orgaanstelsels. Opbouw: zie js/09-leren.js (varianten A, B, A2, B2, C).
   Rode draad: je rent naar de bus. Van spiercel via spierweefsel en spier naar het bewegingsstelsel, en alle stelsels werken mee. */
{
/* ---------- A: basis/kader, leerjaar 1–2 ---------- */
const uA=[
 `<h2>Rennen naar de bus</h2>`,
 St('e',`<p>Je ziet de bus al staan. Je moet rennen! Je benen bewegen snel. Je hart klopt harder. Je ademt sneller.</p><p>Dat lukt alleen doordat heel veel ${Bg('cellen','cel')} samenwerken. In ${Rf('2.1')} heb je geleerd dat je lichaam uit cellen bestaat. In deze paragraaf leer je hoe die cellen samen ${Bg('weefsels','weefsel')}, ${Bg('organen','orgaan')} en ${Bg('orgaanstelsels','orgaanstelsel')} vormen.</p>`),
 St('sv',`<p>Je loopt de straat uit en ziet de bus al bij de halte staan. Rennen! Binnen een paar seconden gebeurt er van alles in je lichaam. De spieren in je benen trekken samen en ontspannen, steeds opnieuw. Je hart pompt sneller, zodat er meer bloed naar die spieren gaat. Je ademt dieper, zodat er meer zuurstof in je bloed komt. Je ogen houden de bus in de gaten en je hersenen sturen alles aan.</p><p>Je lichaam bestaat uit ongeveer 30 000 miljard ${Bg('cellen','cel')} (${Rf('2.1')}). Eén cel kan geen bus halen. Maar cellen werken samen in groepen, en die groepen werken weer samen. Zo ontstaat een lichaam dat kan rennen. In deze paragraaf volg je die samenwerking stap voor stap: van <b>cel</b> naar <b>weefsel</b>, naar <b>orgaan</b>, naar <b>orgaanstelsel</b> en ten slotte naar het hele <b>organisme</b>: jij.</p>`),
 `<h2>Weefsel: cellen die samenwerken</h2>`,
 St('e',`<p>In je beenspier liggen heel veel spiercellen naast elkaar. Ze hebben dezelfde vorm: lang en dun. En ze doen hetzelfde werk: samentrekken.</p><p>Een groep cellen met dezelfde vorm en hetzelfde werk heet een ${Bg('weefsel')}. De spiercellen in je been vormen samen ${Bg('spierweefsel')}.</p><p>Tussen de cellen zit soms een stof die de cellen zelf maken. Dat heet ${Bg('tussencelstof')}. In bot zit veel tussencelstof. Daardoor is bot hard.</p>`),
 St('sv',`<p>Kijk je met een microscoop naar een stukje beenspier, dan zie je lange, dunne cellen die netjes naast elkaar liggen. Ze hebben allemaal dezelfde vorm en ze doen allemaal hetzelfde werk: samentrekken. Zo’n groep cellen met dezelfde vorm en dezelfde functie heet een ${Bg('weefsel')}. De cellen in je beenspier vormen samen ${Bg('spierweefsel')}.</p><p>Tussen de cellen van een weefsel kan een stof liggen die de cellen zelf maken: ${Bg('tussencelstof')}. In spierweefsel is er weinig van. In ${Bg('beenweefsel')} juist heel veel: daar bestaat de tussencelstof voor een groot deel uit kalk. Daardoor is bot hard en sterk. In ${Bg('kraakbeenweefsel')} is de tussencelstof stevig maar buigzaam. Voel maar aan je oorschelp of het puntje van je neus.</p><p>Bij mensen en dieren zijn er vier soorten weefsel:</p><ul><li>${Bg('dekweefsel')}: bedekt het lichaam aan de buitenkant (je huid) en de binnenkant van holle organen (je maag, je darmen). De cellen liggen dicht tegen elkaar en beschermen.</li><li>${Bg('steunweefsel')}: geeft stevigheid en houdt delen bij elkaar. Voorbeelden: beenweefsel, kraakbeenweefsel en het taaie weefsel in je pezen.</li><li>${Bg('spierweefsel')}: kan samentrekken en zorgt zo voor beweging.</li><li>${Bg('zenuwweefsel')}: geeft berichten door, als stroompjes. Je hersenen en zenuwen bestaan eruit.</li></ul>`),
 {fig:'weefsels'},
 St('v',`<div class="lr-ctx"><b>Is bloed ook een weefsel?</b> Ja. Bloed bestaat uit bloedcellen die in een vloeistof drijven: het bloedplasma. Dat plasma is de tussencelstof. Omdat die vloeibaar is, kan bloed stromen. Bloed is dus een weefsel met vloeibare tussencelstof.</div>`),
 `<h2>Orgaan: weefsels die samenwerken</h2>`,
 St('e',`<p>Je beenspier bestaat niet alleen uit spierweefsel. Er lopen ook bloedvaatjes door, die voedsel en zuurstof brengen. Er lopen zenuwen in, die zeggen wanneer de spier moet samentrekken. En aan de uiteinden zitten ${Bg('pezen','pees')}. Die maken de spier vast aan het bot.</p><p>Een deel van je lichaam dat uit verschillende weefsels bestaat en een eigen taak heeft, heet een ${Bg('orgaan')}. Een spier is dus een orgaan. Ook je hart, je maag en je huid zijn organen.</p>`),
 St('sv',`<p>Een spier lijkt één ding, maar er zit meer in dan spierweefsel. Om bundels spiercellen heen ligt steunweefsel dat alles bij elkaar houdt. Aan de uiteinden gaat dat over in een ${Bg('pees')}, die de spier vastmaakt aan een bot. Door de spier lopen bloedvaten die voedingsstoffen en zuurstof aanvoeren, en zenuwen die het signaal geven om samen te trekken.</p><p>Een deel van het lichaam dat uit verschillende weefsels bestaat en samen één taak uitvoert, heet een ${Bg('orgaan')}. Een spier is dus een orgaan, met als taak: bewegen. Andere organen zijn je hart (bloed rondpompen), je longen (zuurstof opnemen), je maag (voedsel verteren) en je huid (beschermen). Ja, je huid is een orgaan: het grootste orgaan van je lichaam.</p>`),
 {fig:'niveaus'},
 `<h2>Orgaanstelsel: organen die samenwerken</h2>`,
 St('e',`<p>Een spier kan alleen iets bewegen als hij aan een bot vastzit. Spieren en botten werken dus samen. Samen vormen ze het ${Bg('bewegingsstelsel')}.</p><p>Een groep organen die samen één taak hebben, heet een ${Bg('orgaanstelsel')}. Je lichaam heeft er een heleboel. Een paar voorbeelden:</p>`),
 St('sv',`<p>Een spier alleen kan niets optillen. Hij moet vastzitten aan botten, en die botten moeten scharnieren in een gewricht. Spieren en botten vormen samen het ${Bg('bewegingsstelsel')} (${Rf('5.1')}, ${Rf('5.2')}).</p><p>Een groep organen die samen één grote taak uitvoeren, heet een ${Bg('orgaanstelsel')}. Je lichaam heeft er ongeveer tien. Hieronder staan de belangrijkste.</p>`),
 `<table class="lr-tab"><tr><th>Orgaanstelsel</th><th>Belangrijke organen</th><th>Taak</th></tr>
 <tr><td>bewegingsstelsel</td><td>botten, spieren, gewrichten</td><td>bewegen, stevigheid</td></tr>
 <tr><td>verteringsstelsel</td><td>mond, maag, darmen, lever</td><td>voedsel klein maken en opnemen</td></tr>
 <tr><td>ademhalingsstelsel</td><td>luchtpijp, longen</td><td>zuurstof opnemen, koolstofdioxide afgeven</td></tr>
 <tr><td>bloedvatenstelsel</td><td>hart, bloedvaten</td><td>stoffen door het lichaam vervoeren</td></tr>
 <tr><td>uitscheidingsstelsel</td><td>nieren, blaas</td><td>afvalstoffen uit het bloed halen</td></tr>
 <tr><td>zenuwstelsel</td><td>hersenen, ruggenmerg, zenuwen</td><td>berichten doorgeven, alles aansturen</td></tr>
 <tr><td>voortplantingsstelsel</td><td>eierstokken of zaadballen</td><td>nakomelingen krijgen</td></tr></table>`,
 `<h2>Alles werkt samen</h2>`,
 St('e',`<p>Bij het rennen naar de bus werken alle orgaanstelsels samen:</p><ul><li>Je <b>bewegingsstelsel</b> laat je benen bewegen.</li><li>Je <b>zenuwstelsel</b> stuurt je spieren aan.</li><li>Je <b>ademhalingsstelsel</b> haalt meer zuurstof binnen.</li><li>Je <b>bloedvatenstelsel</b> brengt die zuurstof naar je spieren.</li></ul><p>Samen vormen alle orgaanstelsels één ${Bg('organisme')}: jij.</p>`),
 St('sv',`<p>Terug naar de bus. Je ogen zien de bus en je <b>zenuwstelsel</b> besluit: rennen. Zenuwen geven dat bericht door aan je beenspieren. Je <b>bewegingsstelsel</b> zet je in beweging. Je spiercellen hebben daarvoor energie nodig. Die halen ze uit voedingsstoffen die je <b>verteringsstelsel</b> eerder uit je eten heeft gehaald, en uit zuurstof die je <b>ademhalingsstelsel</b> binnenhaalt. Je <b>bloedvatenstelsel</b> vervoert beide naar de spieren en neemt afvalstoffen mee terug. Je wordt warm en gaat zweten: je huid helpt je af te koelen.</p><p>Geen enkel orgaanstelsel kan het alleen. Pas alle orgaanstelsels samen vormen een ${Bg('organisme')}: een levend wezen dat zelfstandig kan leven. Hoe deze niveaus verder doorlopen, tot groepen organismen en de hele aarde, lees je in ${Rf('1.2')}.</p>`),
 St('v',`<div class="lr-ctx"><b>Organen in een plant.</b> Ook planten hebben weefsels en organen. Een blad, een stengel, een wortel en een bloem zijn de organen van een plant. Een blad bestaat bijvoorbeeld uit opperhuid (een dekweefsel), bladmoes (waar de fotosynthese plaatsvindt) en nerven (vaten voor transport). Je leert er meer over in ${Rf('4.1')}.</div>`),
 `<h2>Op een rij</h2>
 <table class="lr-tab"><tr><th>Niveau</th><th>Wat is het?</th><th>Voorbeeld</th></tr>
 <tr><td>cel</td><td>kleinste levende bouwsteen</td><td>spiercel</td></tr>
 <tr><td>weefsel</td><td>groep cellen met dezelfde vorm en functie (soms met tussencelstof)</td><td>spierweefsel</td></tr>
 <tr><td>orgaan</td><td>deel van het lichaam uit verschillende weefsels, met een eigen taak</td><td>spier</td></tr>
 <tr><td>orgaanstelsel</td><td>groep organen die samen een taak uitvoeren</td><td>bewegingsstelsel</td></tr>
 <tr><td>organisme</td><td>een heel levend wezen</td><td>jij</td></tr></table>`];

/* ---------- B2 en C delen de tabel met stelsels ---------- */
const stelTab=`<table class="lr-tab"><tr><th>Orgaanstelsel</th><th>Organen</th><th>Functie</th></tr>
 <tr><td>bewegingsstelsel</td><td>skelet (botten, gewrichten), skeletspieren, pezen</td><td>steun, bescherming, beweging</td></tr>
 <tr><td>verteringsstelsel</td><td>mond, slokdarm, maag, dunne en dikke darm, lever, alvleesklier</td><td>voedsel verteren, voedingsstoffen opnemen</td></tr>
 <tr><td>ademhalingsstelsel</td><td>neusholte, luchtpijp, bronchiën, longen, middenrif</td><td>gaswisseling: O<sub>2</sub> opnemen, CO<sub>2</sub> afgeven</td></tr>
 <tr><td>bloedvatenstelsel</td><td>hart, slagaders, haarvaten, aders, bloed</td><td>transport van stoffen en warmte</td></tr>
 <tr><td>uitscheidingsstelsel</td><td>nieren, urineleiders, blaas</td><td>afvalstoffen en overtollig water verwijderen</td></tr>
 <tr><td>zenuwstelsel</td><td>hersenen, ruggenmerg, zenuwen, zintuigen</td><td>prikkels verwerken, snel aansturen</td></tr>
 <tr><td>hormoonstelsel</td><td>hypofyse, schildklier, bijnieren, alvleesklier</td><td>langzaam aansturen via hormonen in het bloed</td></tr>
 <tr><td>afweersysteem</td><td>witte bloedcellen, lymfeklieren, milt</td><td>ziekteverwekkers opruimen</td></tr>
 <tr><td>voortplantingsstelsel</td><td>eierstokken, baarmoeder of zaadballen</td><td>voortplanting</td></tr></table>`;

LP['2.3']={
fig:{},
begr:{
 'cel':'Kleinste levende bouwsteen van een organisme.',
 'weefsel':'Groep cellen met dezelfde vorm en dezelfde functie, soms met tussencelstof ertussen.',
 'tussencelstof':'Stof tussen de cellen van een weefsel, gemaakt door die cellen zelf. In bot is het hard (kalk), in bloed vloeibaar (bloedplasma).',
 'orgaan':'Deel van een organisme dat uit verschillende weefsels bestaat en een eigen functie heeft, zoals het hart, een spier of een blad.',
 'orgaanstelsel':'Groep organen die samen één functie uitvoeren, zoals het verteringsstelsel.',
 'organisme':'Een levend wezen: een plant, dier, schimmel, bacterie of mens.',
 'spierweefsel':'Weefsel van lange spiercellen die kunnen samentrekken. Zorgt voor beweging.',
 'dekweefsel':'Weefsel van cellen die dicht tegen elkaar liggen en een laag vormen. Bedekt het lichaam en de binnenkant van holle organen.',
 'steunweefsel':'Weefsel dat stevigheid geeft en delen bij elkaar houdt, zoals beenweefsel, kraakbeenweefsel en het weefsel van pezen. Bevat veel tussencelstof.',
 'zenuwweefsel':'Weefsel van zenuwcellen die berichten (impulsen) doorgeven. Hersenen en zenuwen bestaan eruit.',
 'beenweefsel':'Steunweefsel met harde tussencelstof van kalk en lijmstof. Botten bestaan eruit.',
 'kraakbeenweefsel':'Stevig maar buigzaam steunweefsel. Zit bijvoorbeeld in je oorschelp, je neus en op de uiteinden van botten in een gewricht.',
 'pees':'Taaie, stevige verbinding tussen een spier en een bot.',
 'bewegingsstelsel':'Orgaanstelsel van botten, gewrichten en spieren. Zorgt voor steun en beweging.',
 'spiercel':'Lange cel die kan samentrekken. Ook wel spiervezel.',
 'zenuwcel':'Cel met lange uitlopers die berichten doorgeeft.',
 'opperhuid':'Bovenste en onderste laag cellen van een blad. Een dekweefsel dat het blad beschermt.',
 'bladmoes':'Weefsel binnen in een blad, met veel bladgroenkorrels. Hier vindt de fotosynthese plaats.',
 'nerf':'Streng vaten in een blad. Voert water aan en suikers af.',
 'huidmondje':'Opening in de onderste opperhuid van een blad. Hierdoor gaan gassen en waterdamp in en uit het blad.',
 'houtvaten':'Vaten in een plant die water en zouten van de wortel naar de bladeren vervoeren.',
 'bastvaten':'Vaten in een plant die suikers (opgeloste voedingsstoffen) van de bladeren naar andere delen vervoeren.',
 'longen':'Organen waarin zuurstof uit de lucht in het bloed komt en koolstofdioxide het bloed verlaat.',
 'hart':'Holle spier die het bloed door de bloedvaten pompt.',
 'lever':'Groot orgaan onder het middenrif. Maakt gal, slaat glucose op en ruimt giftige stoffen op.',
 'maag':'Gespierde zak waarin voedsel wordt gekneed en vertering van eiwitten begint.',
 'dunne darm':'Lange buis waarin de vertering wordt afgemaakt en voedingsstoffen in het bloed worden opgenomen.',
 'dikke darm':'Laatste deel van het darmkanaal. Hier wordt water uit de voedselresten opgenomen.',
 'nier':'Orgaan dat afvalstoffen en overtollig water uit het bloed filtert. Zo ontstaat urine.',
 'blaas':'Holle, rekbare zak waarin urine wordt bewaard.',
 'middenrif':'Plaat van spierweefsel onder de longen. Scheidt borstholte en buikholte en helpt bij het ademen.',
 'luchtpijp':'Buis met kraakbeenringen die lucht naar de longen voert.'},
A:{min:25,
 doelen:['Je kunt uitleggen wat een weefsel is en voorbeelden van weefsels noemen.','Je kunt uitleggen wat een orgaan is en voorbeelden van organen noemen.','Je kunt uitleggen wat een orgaanstelsel is en orgaanstelsels met hun taak noemen.','Je kunt de niveaus cel, weefsel, orgaan, orgaanstelsel en organisme op volgorde zetten.'],
 waarom:[St('e',`<p>Je lichaam doet veel tegelijk: bewegen, ademen, eten verteren. Dat kan omdat cellen samenwerken. Als je weet hoe, begrijp je later ook hoe je lichaam werkt en wat er misgaat als je ziek bent.</p>`),
  St('sv',`<p>Een arts die een röntgenfoto bekijkt, een fysiotherapeut die een gescheurde pees behandelt, een sporter die traint: ze denken allemaal in cellen, weefsels en organen. Als je weet welk niveau je bekijkt, snap je beter waar een probleem zit, en waarom een spierblessure iets anders is dan een gebroken bot.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Spierpijn.</b> Na hard rennen kun je een dag later spierpijn hebben. In je spierweefsel zijn dan kleine scheurtjes ontstaan. Je lichaam herstelt die. Daarna is je spier vaak iets sterker.</p>`,
  St('sv',`<p><b>Een gebroken been.</b> Bij een botbreuk is het beenweefsel gebroken. Het gips houdt de stukken stil. Beencellen maken dan nieuwe tussencelstof, zodat de breuk weer aan elkaar groeit. Dat duurt een paar weken.</p><p><b>Je huid als orgaan.</b> Je huid bestaat uit dekweefsel (de opperhuid), steunweefsel, bloedvaatjes, zenuwen en zweetklieren. Hij beschermt je, voelt en helpt je af te koelen. Allemaal weefsels, samen één orgaan.</p>`)],
 verdieping:[`<p>Je lichaam heeft meer dan 200 soorten cellen: spiercellen, zenuwcellen, rode bloedcellen, huidcellen, botcellen en nog veel meer. Ze hebben allemaal hetzelfde DNA, maar ze zien er heel anders uit. Hoe dat kan, leer je in de bovenbouw (${Rf('2.6')}).</p>`],
 kennen:['Weefsel: groep cellen met dezelfde vorm en functie, soms met tussencelstof.','Orgaan: deel van het lichaam uit verschillende weefsels, met een eigen taak (bijv. spier, hart, huid).','Orgaanstelsel: groep organen met samen één taak (bijv. bewegingsstelsel).','Volgorde: cel → weefsel → orgaan → orgaanstelsel → organisme.',St('sv','Vier soorten weefsel bij mens en dier: dekweefsel, steunweefsel, spierweefsel, zenuwweefsel.')],
 vragen:[
  {q:'Wat is een weefsel?',g:0,o:[['Een groep cellen met dezelfde vorm en dezelfde functie','Zoals spiercellen die samen spierweefsel vormen.',1],['Een groep organen die samenwerken','Dat is een orgaanstelsel.'],['Eén heel grote cel','Een weefsel bestaat uit veel cellen.']]},
  {q:'Waarom is een spier een orgaan en geen weefsel?',g:1,o:[['Een spier is groter dan een cel.','Groot zijn maakt iets nog geen orgaan.'],['Een spier bestaat uit verschillende weefsels die samen één taak hebben.','Spierweefsel, steunweefsel, bloedvaten en zenuwen werken samen.',1],['Een spier kan bewegen.','Spierweefsel kan ook samentrekken; dat is het verschil niet.']]},
  {q:'Botten en spieren vormen samen het …',g:2,o:[['verteringsstelsel','Dat zijn maag en darmen.'],['bewegingsstelsel','Spieren trekken aan botten: zo beweeg je.',1],['zenuwstelsel','Dat zijn hersenen en zenuwen.']]},
  {q:'Welke volgorde is goed, van klein naar groot?',g:3,o:[['cel → orgaan → weefsel → organisme','Weefsel komt vóór orgaan.'],['cel → weefsel → orgaan → orgaanstelsel → organisme','Steeds een groep van het vorige niveau.',1],['weefsel → cel → orgaan → organisme','De cel is het kleinste.']]},
  {q:'Waardoor is bot hard?',g:0,st:'sv',o:[['De botcellen zijn heel hard.','Het zit vooral tussen de cellen.'],['Er zit veel tussencelstof met kalk tussen de cellen.','Die tussencelstof maken de botcellen zelf.',1],['Er zit geen water in bot.','Ook bot bevat water.']]},
  {q:'Bij welke soort weefsel hoort je huid aan de buitenkant?',g:0,st:'sv',o:[['Dekweefsel','Dekweefsel bedekt en beschermt.',1],['Zenuwweefsel','Zenuwweefsel geeft berichten door.'],['Spierweefsel','Spierweefsel trekt samen.']]},
  {q:'Bij het rennen gaat je hart sneller kloppen. Welk orgaanstelsel helpt zo je beenspieren?',g:2,st:'v',o:[['Het bloedvatenstelsel: het brengt meer zuurstof en voedingsstoffen naar de spieren.','Hart en bloedvaten vervoeren stoffen.',1],['Het bewegingsstelsel: het hart is een spier.','Het hart is wel een spier, maar hoort bij het bloedvatenstelsel.'],['Het uitscheidingsstelsel','Dat haalt afvalstoffen uit het bloed.']]}]},

/* ---------- B: gt/havo/vwo, leerjaar 1–2 ---------- */
B:{min:30,
 doelen:['Je kunt uitleggen wat een weefsel is en de vier soorten weefsel bij mens en dier beschrijven.','Je kunt uitleggen wat een orgaan is en aangeven welke weefsels in een orgaan samenwerken.','Je kunt orgaanstelsels noemen met hun organen en hun taak.','Je kunt de organisatieniveaus cel, weefsel, orgaan, orgaanstelsel en organisme gebruiken om een voorbeeld te beschrijven.'],
 waarom:[St('e',`<p>Rennen, ademen, eten verteren: je lichaam doet het allemaal tegelijk. In deze paragraaf leer je hoe cellen samenwerken in weefsels, organen en orgaanstelsels.</p>`),
  St('sv',`<p>Een fysiotherapeut moet weten of een blessure in een spier, een pees of een gewricht zit. Een arts die een maagzweer behandelt, moet weten welk weefsel beschadigd is. Denken in niveaus (cel, weefsel, orgaan, orgaanstelsel) helpt je om het lichaam te begrijpen. Je gebruikt het in elk hoofdstuk over de mens.</p>`)],
 uitleg:[...uA.slice(0,19),
  St('v',`<div class="lr-ctx"><b>Ook planten hebben weefsels.</b> In een blad liggen verschillende weefsels: de opperhuid beschermt, het bladmoes maakt voedsel met licht, en in de nerven liggen houtvaten en bastvaten voor transport. Zo is een blad een orgaan van de plant.</div>`),
  {fig:'blad',st:'v'},
  uA[20]],
 voorbeelden:[`<p><b>Een gescheurde pees.</b> Een pees is steunweefsel met veel taaie vezels als tussencelstof. Er lopen weinig bloedvaten door. Daardoor herstelt een pees veel langzamer dan een spier, soms pas na maanden.</p>`,
  St('sv',`<p><b>Transplantatie.</b> Werkt een orgaan niet meer, zoals een nier, dan kan een arts soms een nier van een donor inzetten. Een heel orgaan vervangen is mogelijk omdat het een zelfstandig werkende eenheid is. Je kunt donor worden van organen en weefsels, zoals hoornvlies, huid en hartkleppen.</p>`)],
 verdieping:[`<p>Je lichaam heeft meer dan 200 soorten cellen, die allemaal hetzelfde DNA hebben. Toch ontstaan er zo verschillende weefsels uit. Hoe een cel ‘kiest’ wat hij wordt, leer je in de bovenbouw (${Rf('2.6')}).</p>`,
  St('v',`<p>Onderzoekers kunnen kleine stukjes orgaan in een laboratorium laten groeien uit stamcellen, bijvoorbeeld een mini-darm of een mini-nier van een paar millimeter. Die heten <i>organoïden</i>. Ze gebruiken ze om ziekten te onderzoeken en medicijnen te testen, zonder proefdieren.</p>`)],
 kennen:['Weefsel: groep cellen met dezelfde vorm en functie, eventueel met tussencelstof.','Vier soorten weefsel: dekweefsel, steunweefsel (o.a. been- en kraakbeenweefsel), spierweefsel, zenuwweefsel.','Orgaan: uit verschillende weefsels, met een eigen functie (bijv. spier, hart, huid, blad).','Orgaanstelsel: organen met samen één functie; ken de stelsels uit de tabel met hun organen.','Volgorde: cel → weefsel → orgaan → orgaanstelsel → organisme.'],
 vragen:[
  {q:'Welk weefsel heeft de meeste tussencelstof?',g:0,o:[['Dekweefsel','Bij dekweefsel liggen de cellen juist dicht tegen elkaar.'],['Beenweefsel','De harde tussencelstof van kalk geeft bot zijn stevigheid.',1],['Spierweefsel','Spiercellen liggen dicht op elkaar.']]},
  {q:'Welke weefsels vind je in een spier (het orgaan)?',g:1,o:[['Alleen spierweefsel','Er lopen ook bloedvaten en zenuwen door, en aan de uiteinden zitten pezen.'],['Spierweefsel, steunweefsel (pezen), zenuwweefsel en bloed in bloedvaten','Samen vormen ze één orgaan.',1],['Spierweefsel en beenweefsel','Bot is een apart orgaan.']]},
  {q:'Bij welk orgaanstelsel horen de nieren?',g:2,o:[['Verteringsstelsel','Nieren verteren geen voedsel.'],['Uitscheidingsstelsel','Nieren halen afvalstoffen uit het bloed.',1],['Bloedvatenstelsel','Bloed stroomt wel door de nieren, maar ze horen bij een ander stelsel.']]},
  {q:'Een hersencel, de hersenen, het zenuwstelsel. Welke niveaus zijn dit?',g:3,o:[['cel, orgaan, orgaanstelsel','Juist. Zenuwweefsel zit ertussen.',1],['weefsel, orgaan, organisme','Een hersencel is een cel.'],['cel, weefsel, orgaan','Het zenuwstelsel is meer dan één orgaan.']]},
  {q:'Je huid is een orgaan. Waarom?',g:1,st:'es',o:[['Hij is heel groot.','Grootte bepaalt het niet.'],['Hij bestaat uit verschillende weefsels die samen één functie hebben.','Dekweefsel, steunweefsel, zenuwen en bloedvaatjes werken samen.',1],['Hij zit aan de buitenkant.','Ook organen binnenin, zoals de maag, zijn organen.']]},
  {q:'Bloed is een weefsel. Wat is bij bloed de tussencelstof?',g:0,st:'sv',o:[['De rode bloedcellen','Dat zijn cellen.'],['Het bloedplasma','De vloeibare tussencelstof waarin de cellen drijven.',1],['De bloedvaten','Bloedvaten zijn het ‘buizenstelsel’, niet het bloed.']]},
  {q:'In een blad zijn bladmoes en opperhuid twee …',g:3,st:'v',o:[['organen','Het blad zelf is het orgaan.'],['weefsels','Ze vormen samen met de nerven het orgaan blad.',1],['orgaanstelsels','Een orgaanstelsel bestaat uit organen.']]}]},

/* ---------- A2: basis/kader, leerjaar 3–4 (examenstof) ---------- */
A2:{min:25,
 voorkennis:`<p>In de onderbouw heb je geleerd hoe cellen samen weefsels, organen en orgaanstelsels vormen. Lees de uitleg nog eens door. Nieuw is het deel <b>Waar liggen je organen?</b>. Oefen daarna met de examenvragen.</p>`,
 doelen:['Je kunt uitleggen wat een weefsel, een orgaan en een orgaanstelsel is, met voorbeelden.','Je kunt de vier soorten weefsel bij de mens noemen en herkennen.','Je kunt de belangrijkste organen in de romp aanwijzen en bij het goede orgaanstelsel indelen.','Je kunt de niveaus van cel tot organisme op volgorde zetten.'],
 uitleg:uA.concat([
  `<h2>Waar liggen je organen?</h2><p>Op het examen moet je organen in een tekening kunnen herkennen. Je romp bestaat uit twee holtes. Boven het ${Bg('middenrif')} ligt de <b>borstholte</b>, met je ${Bg('longen')} en je ${Bg('hart')}. Onder het middenrif ligt de <b>buikholte</b>, met je ${Bg('lever')}, ${Bg('maag')}, ${Bg('dunne darm')}, ${Bg('dikke darm')}, ${Bg('nieren','nier')} en ${Bg('blaas')}.</p><p>Let op: in een tekening van de voorkant is links en rechts omgedraaid. Je kijkt naar iemand die tegenover je staat. Het hart ligt iets naar de linkerkant van het lichaam, dus in de tekening aan de rechterkant.</p>`,
  {fig:'romp'}]),
 verdieping:[`<p>Je kunt na je dood organen en weefsels afstaan aan zieke mensen. In Nederland sta je automatisch in het Donorregister. Je kunt zelf aangeven of je wel of geen donor wilt zijn.</p>`],
 kennen:['Weefsel, orgaan, orgaanstelsel en organisme: wat het is, met een voorbeeld.','Vier soorten weefsel: dekweefsel, steunweefsel, spierweefsel, zenuwweefsel.','Borstholte: longen, hart. Buikholte: lever, maag, dunne darm, dikke darm, nieren, blaas. Daartussen het middenrif.','Orgaanstelsels met hun organen: bewegings-, verterings-, ademhalings-, bloedvaten-, uitscheidings-, zenuw- en voortplantingsstelsel.'],
 vragen:[
  {q:'Examenvraag: welk orgaan ligt in de borstholte?',g:2,o:[['De lever','De lever ligt net onder het middenrif, in de buikholte.'],['Het hart','Hart en longen liggen in de borstholte.',1],['De maag','De maag ligt in de buikholte.']]},
  {q:'Examenvraag: welk orgaanstelsel hoort bij de luchtpijp en de longen?',g:2,o:[['Het ademhalingsstelsel','Zij zorgen voor de opname van zuurstof.',1],['Het bloedvatenstelsel','Daar horen hart en bloedvaten bij.'],['Het verteringsstelsel','Daar horen maag en darmen bij.']]},
  {q:'Een groep zenuwcellen die samen berichten doorgeven, is een …',g:0,o:[['orgaan','Een orgaan bestaat uit verschillende weefsels.'],['weefsel','Cellen met dezelfde vorm en functie.',1],['orgaanstelsel','Dat is een groep organen.']]},
  {q:'Welk weefsel zie je: cellen die dicht tegen elkaar liggen en de binnenkant van de darm bekleden?',g:1,o:[['Dekweefsel','Dekweefsel vormt een beschermende laag.',1],['Steunweefsel','Steunweefsel heeft veel tussencelstof.'],['Zenuwweefsel','Zenuwcellen hebben lange uitlopers.']]},
  {q:'Zet op volgorde van klein naar groot: maag – maagcel – verteringsstelsel – maagwand-weefsel.',g:3,o:[['maagcel → weefsel → maag → verteringsstelsel','Juist.',1],['maag → maagcel → weefsel → verteringsstelsel','De cel is het kleinst.'],['maagcel → maag → weefsel → verteringsstelsel','Het weefsel komt vóór het orgaan.']]},
  {q:'Wat scheidt de borstholte van de buikholte?',g:2,st:'sv',o:[['Het middenrif','Een plaat van spierweefsel onder de longen.',1],['De ribben','Die liggen om de borstholte heen.'],['De maag','De maag ligt in de buikholte.']]}]},

/* ---------- B2: gt 3–4 (examenstof) ---------- */
B2:{min:35,
 voorkennis:`<p>Je weet dat cellen samen weefsels vormen, weefsels samen organen en organen samen orgaanstelsels (${Rf('1.2')}). Nu bekijk je de weefsels nauwkeuriger, leer je de organen in de romp aanwijzen en ontdek je hoe orgaanstelsels samenwerken.</p>`,
 doelen:['Je kunt de vier soorten dierlijke weefsels beschrijven, met bouw en functie, en de drie soorten spierweefsel onderscheiden.','Je kunt bij een orgaan aangeven welke weefsels erin samenwerken.','Je kunt de organen in borst- en buikholte aanwijzen en bij hun orgaanstelsel indelen.','Je kunt met een voorbeeld uitleggen hoe orgaanstelsels samenwerken.'],
 uitleg:[
  `<h2>Van cel tot organisme</h2><p>Een ${Bg('weefsel')} is een groep cellen met dezelfde vorm en functie, soms met ${Bg('tussencelstof')} ertussen. Verschillende weefsels vormen samen een ${Bg('orgaan')} met een eigen functie. Organen die samen één taak uitvoeren, vormen een ${Bg('orgaanstelsel')}. Alle orgaanstelsels samen vormen het ${Bg('organisme')}.</p>`,
  {fig:'niveaus'},
  `<h2>Vier soorten weefsel</h2>`,
  St('e',`<ul><li>${Bg('dekweefsel')}: cellen dicht tegen elkaar, weinig tussencelstof. Beschermt (huid) of bekleedt holtes (darm). Kan ook stoffen opnemen of afgeven.</li><li>${Bg('steunweefsel')}: veel tussencelstof. ${Bg('beenweefsel')} (hard), ${Bg('kraakbeenweefsel')} (buigzaam), het weefsel van pezen (taai).</li><li>${Bg('spierweefsel')}: kan samentrekken. Drie soorten: skeletspierweefsel, hartspierweefsel, glad spierweefsel.</li><li>${Bg('zenuwweefsel')}: zenuwcellen met uitlopers geven impulsen door.</li></ul>`),
  St('sv',`<p><b>Dekweefsel</b> (${Bg('dekweefsel')}) bestaat uit cellen die als tegels tegen elkaar liggen, met bijna geen tussencelstof. Het vormt de buitenkant van je huid en bekleedt de binnenkant van holle organen zoals je mond, maag, darmen en bloedvaten. Het beschermt, maar kan ook stoffen opnemen (darm) of afgeven (klieren in de maag).</p>
  <p><b>Steunweefsel</b> (${Bg('steunweefsel')}) heeft juist veel ${Bg('tussencelstof')}. Die bepaalt de eigenschappen. In ${Bg('beenweefsel')} bestaat de tussencelstof uit kalkzouten (hard) en lijmstof (buigzaam), zodat bot sterk is en niet makkelijk breekt. In ${Bg('kraakbeenweefsel')} is ze stevig en glad: ideaal op de uiteinden van botten in een gewricht. In pezen bestaat ze uit lange, taaie vezels.</p>
  <p><b>Spierweefsel</b> (${Bg('spierweefsel')}) bestaat uit cellen die kunnen samentrekken. Er zijn drie soorten. ${Bg('Skeletspierweefsel')} zit in de spieren aan je skelet; je kunt het bewust aansturen. ${Bg('Hartspierweefsel')} zit alleen in je hart en trekt een leven lang samen zonder moe te worden. ${Bg('Glad spierweefsel')} zit in de wand van je maag, darmen en bloedvaten; het werkt vanzelf, zonder dat je erover nadenkt.</p>
  <p><b>Zenuwweefsel</b> (${Bg('zenuwweefsel')}) bestaat uit ${Bg('zenuwcellen','zenuwcel')} met lange uitlopers. Ze geven impulsen door, soms over meer dan een meter afstand: van je ruggenmerg tot je grote teen.</p>`),
  {fig:'weefsels'},
  `<h2>Organen in de romp</h2><p>Boven het ${Bg('middenrif')} ligt de borstholte met de ${Bg('longen')} en het ${Bg('hart')}. Onder het middenrif ligt de buikholte met de ${Bg('lever')}, ${Bg('maag')}, ${Bg('dunne darm')}, ${Bg('dikke darm')}, ${Bg('nieren','nier')} en ${Bg('blaas')}. Een tekening van de voorkant is gespiegeld: wat links in het lichaam ligt, staat in de tekening rechts.</p>`,
  {fig:'romp'},
  `<h2>Orgaanstelsels</h2>`,stelTab,
  `<h2>Samenwerking</h2>`,
  St('e',`<p>Bij inspanning werken stelsels samen: het zenuwstelsel stuurt de spieren aan, het ademhalingsstelsel neemt meer zuurstof op, het bloedvatenstelsel vervoert zuurstof en glucose naar de spieren en voert koolstofdioxide en warmte af.</p>`),
  St('sv',`<p>Neem weer de sprint naar de bus. Je beenspieren (bewegingsstelsel) hebben energie nodig. Die komt uit de verbranding van glucose met zuurstof in de spiercellen (${Rf('3.3')}). De glucose is opgenomen in de dunne darm (verteringsstelsel) en eventueel uit de voorraad in de lever gehaald. De zuurstof komt via de longen (ademhalingsstelsel). Het hart pompt sneller en de bloedvaten naar je spieren worden wijder (bloedvatenstelsel). Je zenuwstelsel regelt dit snel; hormonen zoals adrenaline (hormoonstelsel) helpen mee. Bij de verbranding ontstaan koolstofdioxide en warmte. Je ademt sneller om koolstofdioxide kwijt te raken en je huid gaat zweten om af te koelen.</p><p>Zo houden de stelsels samen de omstandigheden in je lichaam zo constant mogelijk. Daar lees je meer over in ${Rf('5.10')}.</p>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: niveaus herkennen.</b> Krijg je een begrip, bepaal dan eerst het niveau. ‘Rode bloedcel’ = cel. ‘Bloed’ = weefsel. ‘Hart’ = orgaan. ‘Bloedvatenstelsel’ = orgaanstelsel. Een veelgemaakte fout: een orgaan een weefsel noemen omdat er vooral één soort weefsel in zit, zoals bij een spier of een bot.</div>`)],
 voorbeelden:[`<p><b>Kunstknie.</b> Bij artrose is het kraakbeen in de knie versleten. De botten schuren dan over elkaar en dat doet pijn. Een chirurg kan de uiteinden van de botten vervangen door een kunstknie van metaal en kunststof.</p>`,
  St('sv',`<p><b>Hartspier en training.</b> Duursporters hebben vaak een lagere hartslag in rust. Door training wordt de hartspier sterker en pompt hij per slag meer bloed rond. Het hart hoeft dan minder vaak te kloppen.</p>`)],
 verdieping:[`<p>Wat je ‘vlees’ noemt bij een karbonade of een biefstuk, is skeletspierweefsel van een varken of koe. De witte randjes zijn vet en steunweefsel. Een taai stuk vlees bevat veel steunweefsel; daarom wordt het pas zacht als je het lang laat stoven.</p>`],
 kennen:['Weefsel, tussencelstof, orgaan, orgaanstelsel, organisme.','Dekweefsel, steunweefsel (been-, kraakbeen-, peesweefsel), spierweefsel, zenuwweefsel: bouw en functie.','Drie soorten spierweefsel: skeletspierweefsel, hartspierweefsel, glad spierweefsel.','Organen in borst- en buikholte aanwijzen; middenrif als grens.','Orgaanstelsels met organen en functie; samenwerking bij inspanning.'],
 begr:{'skeletspierweefsel':'Spierweefsel van de spieren aan het skelet. Je kunt het bewust aansturen.','hartspierweefsel':'Spierweefsel van het hart. Trekt vanzelf en zonder te vermoeien samen.','glad spierweefsel':'Spierweefsel in de wand van holle organen zoals maag, darmen en bloedvaten. Werkt vanzelf.'},
 vragen:[
  {q:'In welk orgaan vind je glad spierweefsel?',g:0,o:[['In de biceps','Dat is skeletspierweefsel.'],['In de wand van de darm','Het kneedt en duwt voedsel voort, zonder dat je erover nadenkt.',1],['In het hart','Het hart heeft eigen hartspierweefsel.']]},
  {q:'Waarom is kraakbeen geschikt voor de uiteinden van botten in een gewricht?',g:0,o:[['Het is glad en stevig maar iets veerkrachtig.','Zo glijden de botten soepel langs elkaar.',1],['Het is heel hard door veel kalk.','Dat is beenweefsel.'],['Het kan samentrekken.','Dat kan alleen spierweefsel.']]},
  {q:'Examenvraag: in een tekening van de romp (vooraanzicht) ligt een groot orgaan rechtsboven in de buikholte, links in de tekening. Welk orgaan is dat?',g:2,o:[['De lever','De lever ligt rechts in het lichaam, onder het middenrif.',1],['De maag','De maag ligt links in het lichaam.'],['Het hart','Het hart ligt boven het middenrif.']]},
  {q:'De maag bestaat uit dekweefsel, glad spierweefsel, steunweefsel en zenuwweefsel. Waarom is de maag dan een orgaan?',g:1,o:[['Omdat de weefsels samen één functie uitvoeren: voedsel kneden en verteren.','Precies de definitie van een orgaan.',1],['Omdat de maag hol is.','Hol of niet maakt het verschil niet.'],['Omdat er spierweefsel in zit.','Spierweefsel alleen is een weefsel.']]},
  {q:'Bij inspanning ga je sneller ademen. Welke stof moet vooral sneller worden afgevoerd?',g:3,o:[['Koolstofdioxide','Die ontstaat bij de verbranding in de spiercellen.',1],['Glucose','Glucose wordt juist verbruikt.'],['Zuurstof','Zuurstof wordt juist aangevoerd.']]},
  {q:'Welk stelsel regelt snel, en welk langzaam?',g:3,st:'sv',o:[['Zenuwstelsel snel (impulsen), hormoonstelsel langzamer (hormonen via het bloed).','Beide sturen aan, maar op een andere manier.',1],['Hormoonstelsel snel, zenuwstelsel langzaam.','Andersom.'],['Allebei even snel.','Impulsen gaan veel sneller dan hormonen in het bloed.']]},
  {q:'Iemand noemt bloed een orgaan. Wat is er fout?',g:0,st:'v',o:[['Bloed is een weefsel: cellen in vloeibare tussencelstof (plasma).','Het hart en de bloedvaten zijn organen; het bloed zelf is weefsel.',1],['Bloed is een orgaanstelsel.','Bloed bestaat niet uit organen.'],['Er is niets fout.','Bloed heeft geen vaste vorm van verschillende weefsels.']]}]},

/* ---------- C: havo/vwo, leerjaar 4+ (examenstof) ---------- */
C:{min:40,
 voorkennis:`<p>Je kent de niveaus cel, weefsel, orgaan, orgaanstelsel en organisme uit de onderbouw (${Rf('1.2')}). In de bovenbouw gebruik je ze als denkgereedschap: op elk niveau ontstaan nieuwe eigenschappen, en de bouw op het ene niveau verklaart de functie op het volgende.</p>`,
 doelen:['Je kunt de organisatieniveaus van cel tot organisme beschrijven en uitleggen dat op elk hoger niveau nieuwe eigenschappen ontstaan.','Je kunt dierlijke weefseltypen (epitheel, bindweefsel, spierweefsel, zenuwweefsel) en plantaardige weefsels herkennen aan hun bouw en verbinden met hun functie.','Je kunt bij een orgaan, zoals de maag of het blad, de samenwerking van weefsels beschrijven.','Je kunt de samenwerking van orgaanstelsels beschrijven en oppervlaktevergroting gebruiken als voorbeeld van bouw en functie.'],
 waarom:`<p>Een longarts, een patholoog die een stukje weefsel onder de microscoop beoordeelt, een onderzoeker die een mini-orgaan kweekt: allemaal schakelen ze voortdurend tussen niveaus. Op het examen moet je dat ook: een vraag over de darm kan gaan over enzymen (molecuul), de darmvlok (weefsel en orgaan) of de bloedsomloop (orgaanstelsel). Wie de niveaus beheerst, raakt niet de draad kwijt.</p>`,
 uitleg:[
  `<h2>Niveaus en nieuwe eigenschappen</h2><p>Biologen bekijken organismen op ${Bg('organisatieniveaus','organisatieniveau')}: molecuul, organel, cel, weefsel, orgaan, orgaanstelsel, organisme, en daarboven populatie, ecosysteem en biosfeer (${Rf('1.2')}). Elk niveau bestaat uit eenheden van het niveau eronder.</p>`,
  St('e',`<p>Op elk hoger niveau ontstaan eigenschappen die de delen afzonderlijk niet hebben: ${Bg('emergente eigenschappen','emergentie')}. Eén spiercel trekt samen; pas een spier met pezen aan een bot kan een arm buigen.</p>`),
  St('sv',`<p>Op elk hoger niveau verschijnen eigenschappen die je niet in de losse delen terugvindt: ${Bg('emergente eigenschappen','emergentie')}. Eén hartspiercel trekt ritmisch samen, maar pompt geen bloed. Pas als miljarden hartspiercellen samen met steunweefsel, kleppen en zenuwweefsel een hol orgaan vormen, ontstaat een pomp. En pas als dat hart samenwerkt met bloedvaten en bloed, ontstaat transport door het hele lichaam. Daarom kun je een organisme niet volledig begrijpen door alleen de cellen te bestuderen, maar ook niet zonder de cellen.</p>`),
  {fig:'niveaus'},
  `<h2>Dierlijke weefsels</h2><p>Een ${Bg('weefsel')} is een groep cellen met gelijke bouw en functie, met de ${Bg('tussencelstof')} die zij produceren. Bij dieren onderscheid je vier hoofdtypen.</p>`,
  St('e',`<ul><li>${Bg('epitheelweefsel')} (dekweefsel): aaneengesloten cellagen; bescherming, opname, uitscheiding (kliercellen).</li><li>${Bg('bindweefsel')} (steunweefsel): veel tussencelstof; o.a. been-, kraakbeen-, pees- en vetweefsel en bloed.</li><li>${Bg('spierweefsel')}: skeletspier-, hartspier- en glad spierweefsel.</li><li>${Bg('zenuwweefsel')}: neuronen en gliacellen; impulsgeleiding.</li></ul>`),
  St('sv',`<p><b>Epitheelweefsel</b> (${Bg('epitheelweefsel')}, dekweefsel) bestaat uit dicht aaneengesloten cellen op een basaalmembraan. Het vormt grenzen: de opperhuid, de bekleding van darm, luchtwegen en bloedvaten. De vorm past bij de functie. Plat epitheel in longblaasjes en haarvaten is extreem dun en laat gassen snel door. Cilindrisch epitheel in de darm heeft microvilli die het opnameoppervlak vergroten. Trilhaarepitheel in de luchtwegen voert slijm met stofdeeltjes af. Klieren, zoals de maagklieren en zweetklieren, zijn ingezonken epitheel.</p>
  <p><b>Bindweefsel</b> (${Bg('bindweefsel')}, steunweefsel) wordt gekenmerkt door veel tussencelstof met eiwitvezels (vooral collageen). De samenstelling bepaalt de eigenschap: in ${Bg('beenweefsel')} is de tussencelstof verkalkt, in ${Bg('kraakbeenweefsel')} rijk aan water en vezels, in pezen bestaat ze uit parallelle collageenvezels met grote trekkracht. Vetweefsel slaat energie op en isoleert. Ook bloed rekent men tot het bindweefsel: cellen in vloeibare tussencelstof (plasma).</p>
  <p><b>Spierweefsel</b> (${Bg('spierweefsel')}): ${Bg('skeletspierweefsel')} (dwarsgestreept, meerkernige spiervezels, willekeurig), ${Bg('hartspierweefsel')} (dwarsgestreept, vertakte cellen die via tussenschijven elektrisch gekoppeld zijn, onwillekeurig) en ${Bg('glad spierweefsel')} (spoelvormige cellen met één kern, onwillekeurig, in de wand van holle organen) (${Rf('5.2')}).</p>
  <p><b>Zenuwweefsel</b> (${Bg('zenuwweefsel')}) bestaat uit ${Bg('neuronen','neuron')}, die impulsen geleiden, en gliacellen, die neuronen ondersteunen en isoleren (${Rf('5.9')}).</p>`),
  {fig:'weefsels'},
  `<h2>Een orgaan: de maagwand</h2><p>Een ${Bg('orgaan')} is een structuur uit meerdere weefseltypen met een gezamenlijke functie. De maag is een goed voorbeeld, want alle vier de weefseltypen werken er samen.</p>`,
  St('e',`<ul><li>Slijmvlies (epitheel met klieren): maakt maagsap en slijm.</li><li>Bindweefsellaag met bloedvaten en zenuwen.</li><li>Glad spierweefsel in lagen: kneden en voortstuwen.</li><li>Zenuwweefsel: regelt beweging en sapafgifte.</li></ul>`),
  St('sv',`<p>Aan de binnenkant ligt het <b>slijmvlies</b>: epitheel met ingezonken maagklieren. Sommige kliercellen maken zoutzuur, andere pepsinogeen (voorloper van het eiwitverterende enzym pepsine), weer andere beschermend slijm. Daaronder ligt <b>bindweefsel</b> met bloedvaten en lymfevaten. Dan volgen <b>lagen glad spierweefsel</b>, in verschillende richtingen, die de maaginhoud kneden en naar de dunne darm duwen. Tussen de spierlagen liggen netwerken van <b>zenuwweefsel</b> die beweging en sapafgifte regelen. De buitenkant is bekleed met een dun epitheelvlies. Samen maken deze weefsels de functie van de maag mogelijk: opslaan, mengen en de vertering van eiwitten beginnen (${Rf('5.4')}).</p>`),
  {fig:'maagwand'},
  `<h2>Plantenweefsels en het blad</h2>`,
  St('e',`<p>Planten hebben dekweefsel (${Bg('opperhuid')}), grondweefsel (${Bg('parenchym')}, o.a. ${Bg('palissadeparenchym')} en ${Bg('sponsparenchym')}), transportweefsel (${Bg('houtvaten')} en ${Bg('bastvaten')} in ${Bg('vaatbundels','vaatbundel')}) en ${Bg('meristeem')} (deelweefsel). Het blad is een orgaan.</p>`),
  St('sv',`<p>Bij planten ligt de ${Bg('opperhuid')} als dekweefsel om alle organen, aan de bovenkant van een blad met een waslaag tegen uitdroging. ${Bg('Parenchym')} is het ‘vulweefsel’ met allerlei functies: in het blad als ${Bg('palissadeparenchym')} (dicht opeen, veel bladgroenkorrels: hoofdplaats van de fotosynthese) en ${Bg('sponsparenchym')} (losser, met ${Bg('luchtruimtes')} voor gaswisseling). In ${Bg('vaatbundels','vaatbundel')} liggen ${Bg('houtvaten')} (water en mineralen omhoog) en ${Bg('bastvaten')} (suikers naar plekken waar ze nodig zijn). Groei vindt plaats in ${Bg('meristeem')}, deelweefsel in de punten van wortel en stengel (${Rf('2.4')}). ${Bg('huidmondjes','huidmondje')} in de onderste opperhuid regelen de uitwisseling van gassen en waterdamp (${Rf('4.1')}).</p>`),
  {fig:'blad'},
  `<h2>Orgaanstelsels werken samen</h2>`,stelTab,
  St('sv',`<p>Geen stelsel functioneert los van de andere. Bij inspanning stijgt het zuurstofverbruik van de skeletspieren. Het zenuwstelsel en het hormoon adrenaline verhogen hartslag en ademfrequentie; bloedvaten naar de spieren verwijden, die naar het darmkanaal vernauwen. De lever geeft glucose af. Koolstofdioxide en warmte worden afgevoerd via longen en huid. Dit samenspel houdt het ${Bg('interne milieu')} constant: ${Bg('homeostase')} (${Rf('5.10')}).</p>`),
  `<h2>Bouw past bij functie: oppervlaktevergroting</h2><p>Waar veel stoffen moeten worden uitgewisseld, zie je op elk niveau ${Bg('oppervlaktevergroting')}. In de dunne darm: plooien (orgaan), darmvlokken (weefsel) en microvilli (cel) vergroten het opnameoppervlak samen tot zo’n 30 m². In de longen zorgen ongeveer 300 miljoen longblaasjes voor zo’n 70 m² gaswisselingsoppervlak. In een blad maken de luchtruimtes tussen de sponsparenchymcellen het oppervlak voor gaswisseling groot. Hoe groter het oppervlak en hoe dunner de wand, hoe sneller de uitwisseling door diffusie (${Rf('2.5')}).</p>`,
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: welk niveau?</b> Lees een examenvraag en benoem eerst het niveau waarop het antwoord moet liggen. ‘Verklaar waarom de darmwand…’ vraagt meestal een redenering op weefselniveau (epitheel, darmvlokken), aangevuld met cel (microvilli, transport) en molecuul (enzymen). Een volledig antwoord legt het verband tussen bouw op het lagere niveau en functie op het hogere niveau.</div>`),
  {v:1,html:`<div class="lr-box lr-vwo"><h3>Vwo: organoïden en weefselkweek</h3><p>Uit stamcellen (${Rf('2.6')}) kunnen onderzoekers in een gel driedimensionale mini-organen kweken: organoïden. Een darmorganoïde vormt vanzelf crypten en vlokken, met de juiste celtypen op de juiste plaats. Dat laat zien dat de organisatie van een weefsel voor een groot deel ontstaat uit de interacties tussen cellen zelf (zelforganisatie). Organoïden van patiënten met taaislijmziekte worden in Nederland gebruikt om per patiënt te testen welk medicijn werkt.</p></div>`}],
 voorbeelden:[`<p><b>Biopt.</b> Bij een vermoeden van kanker neemt een arts een klein stukje weefsel weg. Een patholoog bekijkt het onder de microscoop: zijn de cellen nog netjes georganiseerd, of groeien ze ongeordend door de lagen heen? De diagnose wordt dus gesteld op weefselniveau.</p>`,
  St('sv',`<p><b>Coeliakie.</b> Bij coeliakie reageert het afweersysteem op gluten. Daardoor worden de darmvlokken in de dunne darm afgevlakt. Het opnameoppervlak neemt sterk af, en mensen krijgen tekorten aan voedingsstoffen, ook al eten ze genoeg. Een stoornis op weefselniveau heeft gevolgen voor het hele organisme.</p>`)],
 verdieping:[`<p>Niet alle organismen hebben weefsels. Sponzen bestaan uit verschillende celtypen, maar die vormen geen echte weefsels met een vaste samenhang: haal je een spons door een zeef, dan kunnen de losse cellen zich weer tot een spons organiseren. Kwallen hebben wel weefsels, maar geen echte orgaanstelsels.</p>`],
 kennen:['Organisatieniveaus; emergente eigenschappen.','Epitheelweefsel (plat, cilindrisch, trilhaar, klier), bindweefsel (been, kraakbeen, pees, vet, bloed), spierweefsel (skelet-, hart-, glad), zenuwweefsel (neuronen, gliacellen): bouw en functie.','Opbouw van de maagwand uit de vier weefseltypen.','Plantenweefsels: opperhuid, palissade- en sponsparenchym, vaatbundel met hout- en bastvaten, meristeem; het blad als orgaan.','Orgaanstelsels en hun samenwerking (homeostase); oppervlaktevergroting op meerdere niveaus.'],
 begr:{'organisatieniveau':'Niveau waarop je naar leven kijkt: molecuul, organel, cel, weefsel, orgaan, orgaanstelsel, organisme, populatie, ecosysteem, biosfeer.','emergentie':'Op een hoger organisatieniveau ontstaan eigenschappen die de losse delen niet hebben (emergente eigenschappen).','epitheelweefsel':'Dekweefsel: aaneengesloten laag cellen op een basaalmembraan, met weinig tussencelstof. Bekleedt oppervlakken en vormt klieren.','bindweefsel':'Weefsel met veel tussencelstof (vaak met collageenvezels): been-, kraakbeen-, pees- en vetweefsel en bloed. Ook wel steunweefsel.','skeletspierweefsel':'Dwarsgestreept spierweefsel met meerkernige spiervezels; willekeurig aangestuurd.','hartspierweefsel':'Dwarsgestreept spierweefsel van vertakte, elektrisch gekoppelde cellen; onwillekeurig.','glad spierweefsel':'Spierweefsel van spoelvormige cellen met één kern, in de wand van holle organen; onwillekeurig.','neuron':'Zenuwcel: cel met uitlopers die impulsen geleidt.','parenchym':'Grondweefsel van planten met dunwandige cellen; o.a. fotosynthese en opslag.','palissadeparenchym':'Laag langwerpige, dicht opeen liggende cellen met veel bladgroenkorrels onder de bovenste opperhuid.','sponsparenchym':'Losliggende cellen met luchtruimtes, onder het palissadeparenchym; belangrijk voor gaswisseling.','luchtruimtes':'Ruimtes tussen de cellen van het sponsparenchym, in verbinding met de buitenlucht via de huidmondjes.','vaatbundel':'Streng met houtvaten en bastvaten (in een blad: de nerf).','meristeem':'Deelweefsel bij planten: groep cellen die blijft delen, bijvoorbeeld in de top van wortel en stengel.','interne milieu':'De weefselvloeistof rond de cellen; de omstandigheden daarin worden constant gehouden.','homeostase':'Het constant houden van het interne milieu, bijvoorbeeld temperatuur en glucosegehalte.','oppervlaktevergroting':'Bouw die het oppervlak voor uitwisseling vergroot, zoals plooien, darmvlokken, microvilli en longblaasjes.','sluitcel':'Een van de twee boonvormige cellen rond een huidmondje; ze openen en sluiten de opening.','waslaag':'Laagje was (cuticula) op de opperhuid van een blad; beperkt verdamping.','slijmvlies':'Binnenste laag van de maag- en darmwand: epitheel met klieren dat slijm en sappen maakt.'},
 vragen:[
  {q:'Eén hartspiercel kan samentrekken, maar geen bloed rondpompen. Welk begrip past hierbij?',g:0,o:[['Emergente eigenschap: pompen ontstaat pas op het niveau van het orgaan.','Het geheel kan iets wat de delen niet kunnen.',1],['Celdifferentiatie','Dat gaat over het ontstaan van verschillende celtypen.'],['Homeostase','Dat gaat over het constant houden van het interne milieu.']]},
  {q:'Op een microscoopfoto zie je een zeer dunne laag platte cellen die een holte bekleden. Waar kun je deze laag verwachten?',g:1,o:[['In de wand van een longblaasje','Plat epitheel: korte diffusieafstand voor gassen.',1],['In een pees','Pezen bestaan uit bindweefsel met collageenvezels.'],['In de spierlaag van de darm','Dat is glad spierweefsel.']]},
  {q:'Welke eigenschap hebben alle soorten bindweefsel gemeen?',g:1,o:[['Veel tussencelstof','De tussencelstof bepaalt de eigenschap: hard, buigzaam, taai of vloeibaar.',1],['Cellen die kunnen samentrekken','Dat is spierweefsel.'],['Een aaneengesloten cellaag','Dat is epitheel.']]},
  {q:'Welk weefsel in de maagwand zorgt voor het mengen van de maaginhoud?',g:2,o:[['Glad spierweefsel','De spierlagen kneden en stuwen de inhoud voort.',1],['Epitheel van het slijmvlies','Dat maakt maagsap en slijm.'],['Skeletspierweefsel','Dat zit in spieren aan het skelet.']]},
  {q:'Waarom liggen de meeste bladgroenkorrels in het palissadeparenchym?',g:2,o:[['Daar valt het meeste licht op, direct onder de doorzichtige opperhuid.','Bouw en functie: dicht opeen, veel bladgroenkorrels, aan de lichtkant.',1],['Daar zijn de luchtruimtes het grootst.','Grote luchtruimtes zitten in het sponsparenchym.'],['Daar lopen de houtvaten.','Die liggen in de vaatbundels.']]},
  {q:'Darmvlokken, plooien en microvilli. Welke bewering klopt?',g:3,o:[['Ze vergroten op verschillende niveaus het oppervlak voor opname.','Plooien (orgaan), vlokken (weefsel), microvilli (cel).',1],['Ze vergroten allemaal het volume van de darm.','Het gaat om oppervlak, niet om volume.'],['Microvilli zijn een weefsel.','Microvilli zijn uitstulpingen van één cel.']]},
  {q:'Bij inspanning vernauwen de bloedvaten naar het darmkanaal. Wat is het voordeel?',g:3,st:'sv',o:[['Meer bloed gaat naar de skeletspieren, die het meest zuurstof nodig hebben.','Een voorbeeld van samenwerking tussen stelsels.',1],['De vertering gaat sneller.','De vertering gaat juist langzamer.'],['Het hart hoeft minder hard te pompen.','Het hart pompt juist harder.']]},
  {q:'Hartspiercellen zijn via tussenschijven elektrisch met elkaar gekoppeld. Verklaar het nut.',g:1,st:'v',o:[['De prikkel verspreidt zich snel, zodat de cellen tegelijk samentrekken en het hart als één pomp werkt.','Bouw (koppeling) verklaart functie (gecoördineerde samentrekking).',1],['Zo kan het hart bewust worden aangestuurd.','Hartspierweefsel is onwillekeurig.'],['Zo raken de cellen minder snel vermoeid.','Dat heeft met mitochondriën en bloedtoevoer te maken.']]}]}
};

/* ---------- uitlegtekeningen 2.3 ---------- */
Object.assign(LP['2.3'].fig,{
niveaus:{titel:'Van cel tot organisme: de beenspier',vb:'0 0 1000 290',w3d:'spier',labels:[],
 bij:'Spiercellen vormen samen spierweefsel. Spierweefsel vormt samen met steunweefsel, bloedvaten en zenuwen de spier: een orgaan. Spieren en botten vormen samen het bewegingsstelsel. Alle orgaanstelsels samen vormen het organisme. Met de 3D-knop bekijk je de spier van dichtbij.',
 svg:`<defs><marker id="pn23" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2fd0c8"/></marker>
 <pattern id="ps23" width="7" height="10" patternUnits="userSpaceOnUse"><path d="M3.5 0V10" stroke="#a8434e" stroke-width="1.6" opacity=".55"/></pattern>
 <g id="sc23"><rect x="-58" y="-9" width="116" height="18" rx="9" fill="#d9707a"/><rect x="-58" y="-9" width="116" height="18" rx="9" fill="url(#ps23)" stroke="#a8434e" stroke-width="1.5"/></g></defs>
 <circle cx="100" cy="130" r="80" fill="#0f2231" stroke="#2b4a62"/>
 <g transform="translate(100 130)"><rect x="-62" y="-14" width="124" height="28" rx="14" fill="#d9707a"/><rect x="-62" y="-14" width="124" height="28" rx="14" fill="url(#ps23)" stroke="#a8434e" stroke-width="2"/>
 <ellipse cx="-30" cy="-6" rx="7" ry="4" fill="#6b3fa0"/><ellipse cx="18" cy="6" rx="7" ry="4" fill="#6b3fa0"/></g>
 <circle cx="300" cy="130" r="80" fill="#0f2231" stroke="#2b4a62"/>
 <g transform="translate(300 130)"><use href="#sc23" y="-44"/><use href="#sc23" x="6" y="-24"/><use href="#sc23" x="-4" y="-4"/><use href="#sc23" x="4" y="16"/><use href="#sc23" x="-2" y="36"/>
 <g fill="#6b3fa0"><ellipse cx="-34" cy="-46" rx="5" ry="3"/><ellipse cx="20" cy="-22" rx="5" ry="3"/><ellipse cx="-12" cy="-2" rx="5" ry="3"/><ellipse cx="34" cy="18" rx="5" ry="3"/><ellipse cx="-26" cy="38" rx="5" ry="3"/></g></g>
 <path d="M415 130L428 130" stroke="#e8e2d0" stroke-width="9" stroke-linecap="round"/><path d="M572 130L585 130" stroke="#e8e2d0" stroke-width="9" stroke-linecap="round"/>
 <path d="M426 130C450 82 550 82 574 130C550 178 450 178 426 130Z" fill="#c9545f" stroke="#8e2f3a" stroke-width="2.5"/>
 <g stroke="#8e2f3a" stroke-width="1.3" fill="none" opacity=".7"><path d="M440 118C470 100 530 100 560 118"/><path d="M436 130H564"/><path d="M440 142C470 160 530 160 560 142"/></g>
 <path d="M455 104C480 118 520 140 548 156" stroke="#e05555" stroke-width="2" fill="none"/><path d="M462 160C490 150 520 120 540 106" stroke="#f2bf55" stroke-width="1.6" fill="none"/>
 <g transform="translate(700 130)"><rect x="-70" y="22" width="110" height="16" rx="8" fill="#efe6cf" stroke="#b9a77d" stroke-width="2"/><circle cx="44" cy="30" r="12" fill="#efe6cf" stroke="#b9a77d" stroke-width="2"/>
 <rect x="40" y="-62" width="16" height="96" rx="8" fill="#efe6cf" stroke="#b9a77d" stroke-width="2" transform="rotate(28 48 30)"/>
 <path d="M-60 20C-40 -14 10 -14 32 14L36 22L-62 22Z" fill="#c9545f" stroke="#8e2f3a" stroke-width="2"/>
 <path d="M-58 42C-30 56 10 56 32 40" fill="none" stroke="#c9545f" stroke-width="9" stroke-linecap="round" opacity=".75"/></g>
 <g transform="translate(900 130)" fill="#2fd0c8" opacity=".9"><circle cx="0" cy="-72" r="15"/><path d="M-22 -52H22L30 10H16L12 -20L10 70H-2V10H2V70H-10L-12 -20L-16 10H-30Z"/></g>
 <g stroke="#2fd0c8" stroke-width="2.5" marker-end="url(#pn23)"><path d="M184 130h28"/><path d="M384 130h24"/><path d="M592 130h24"/><path d="M790 130h50"/></g>
 <g class="t1 m"><text x="100" y="238">cel</text><text x="300" y="238">weefsel</text><text x="500" y="238">orgaan</text><text x="700" y="238">orgaanstelsel</text><text x="900" y="238">organisme</text></g>
 <g class="t2 m"><text x="100" y="260">spiercel</text><text x="300" y="260">spierweefsel</text><text x="500" y="260">spier (met pezen,</text><text x="500" y="276">bloedvaten, zenuwen)</text><text x="700" y="260">bewegingsstelsel</text><text x="700" y="276">(spieren en botten)</text><text x="900" y="260">mens</text></g>`},
weefsels:{titel:'Vier soorten weefsel bij mens en dier (door een microscoop)',vb:'0 0 1000 320',
 bij:'Dekweefsel: cellen dicht tegen elkaar. Steunweefsel (hier beenweefsel): veel tussencelstof met kalk, met botcellen in kringen. Spierweefsel: lange cellen die samentrekken. Zenuwweefsel: zenuwcellen met lange uitlopers.',
 svg:`<defs><clipPath id="cw23a"><circle cx="125" cy="120" r="90"/></clipPath><clipPath id="cw23b"><circle cx="375" cy="120" r="90"/></clipPath><clipPath id="cw23c"><circle cx="625" cy="120" r="90"/></clipPath><clipPath id="cw23d"><circle cx="875" cy="120" r="90"/></clipPath>
 <pattern id="pw23" width="36" height="32" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="34" height="30" rx="5" fill="#f0c9a8" stroke="#c08a62" stroke-width="2"/><ellipse cx="18" cy="16" rx="6" ry="5" fill="#6b3fa0"/></pattern>
 <pattern id="pw23s" width="7" height="10" patternUnits="userSpaceOnUse"><path d="M3.5 0V10" stroke="#a8434e" stroke-width="1.5" opacity=".5"/></pattern></defs>
 <g clip-path="url(#cw23a)"><rect x="30" y="20" width="200" height="200" fill="#123"/><rect x="18" y="56" width="216" height="96" fill="url(#pw23)"/><rect x="30" y="152" width="200" height="70" fill="#1a3346"/></g>
 <g clip-path="url(#cw23b)"><rect x="280" y="20" width="200" height="200" fill="#e8dcb8"/>
 <g fill="none" stroke="#c4b07a" stroke-width="2"><circle cx="375" cy="120" r="18"/><circle cx="375" cy="120" r="36"/><circle cx="375" cy="120" r="54"/><circle cx="375" cy="120" r="72"/></g>
 <circle cx="375" cy="120" r="9" fill="#d98a7a"/>
 <g fill="#8a6d3b"><ellipse cx="375" cy="93" rx="6" ry="3"/><ellipse cx="402" cy="120" rx="3" ry="6"/><ellipse cx="348" cy="120" rx="3" ry="6"/><ellipse cx="375" cy="147" rx="6" ry="3"/><ellipse cx="413" cy="82" rx="6" ry="3" transform="rotate(45 413 82)"/><ellipse cx="337" cy="158" rx="6" ry="3" transform="rotate(45 337 158)"/><ellipse cx="337" cy="82" rx="6" ry="3" transform="rotate(-45 337 82)"/><ellipse cx="413" cy="158" rx="6" ry="3" transform="rotate(-45 413 158)"/><ellipse cx="375" cy="56" rx="6" ry="3"/><ellipse cx="375" cy="184" rx="6" ry="3"/><ellipse cx="311" cy="120" rx="3" ry="6"/><ellipse cx="439" cy="120" rx="3" ry="6"/></g></g>
 <g clip-path="url(#cw23c)"><rect x="530" y="20" width="200" height="200" fill="#5a2830"/>
 <g fill="#d9707a" stroke="#a8434e" stroke-width="1.5"><rect x="520" y="40" width="220" height="24" rx="12"/><rect x="520" y="68" width="220" height="24" rx="12"/><rect x="520" y="96" width="220" height="24" rx="12"/><rect x="520" y="124" width="220" height="24" rx="12"/><rect x="520" y="152" width="220" height="24" rx="12"/><rect x="520" y="180" width="220" height="24" rx="12"/></g>
 <rect x="520" y="40" width="220" height="164" fill="url(#pw23s)"/>
 <g fill="#6b3fa0"><ellipse cx="580" cy="46" rx="7" ry="3"/><ellipse cx="660" cy="86" rx="7" ry="3"/><ellipse cx="600" cy="102" rx="7" ry="3"/><ellipse cx="690" cy="130" rx="7" ry="3"/><ellipse cx="570" cy="170" rx="7" ry="3"/><ellipse cx="650" cy="186" rx="7" ry="3"/></g></g>
 <g clip-path="url(#cw23d)"><rect x="780" y="20" width="200" height="200" fill="#16283a"/>
 <g fill="none" stroke="#f2bf55" stroke-width="3" stroke-linecap="round"><path d="M850 95L812 60M850 95L806 100M850 95L830 135M862 82L880 45M845 82L835 40"/><path d="M866 100C900 110 930 140 990 150"/><path d="M915 150L898 182M915 150L950 190M915 150L940 120"/></g>
 <circle cx="854" cy="94" r="15" fill="#f2bf55"/><circle cx="854" cy="94" r="6" fill="#6b3fa0"/>
 <circle cx="918" cy="150" r="11" fill="#e0a83e"/><circle cx="918" cy="150" r="4.5" fill="#6b3fa0"/></g>
 <g fill="none" stroke="#2b4a62" stroke-width="2"><circle cx="125" cy="120" r="90"/><circle cx="375" cy="120" r="90"/><circle cx="625" cy="120" r="90"/><circle cx="875" cy="120" r="90"/></g>
 <g class="t1 m"><text x="125" y="240">dekweefsel</text><text x="375" y="240">steunweefsel</text><text x="625" y="240">spierweefsel</text><text x="875" y="240">zenuwweefsel</text></g>
 <g class="t2 m"><text x="125" y="260">bedekt en beschermt</text><text x="375" y="260">stevigheid (hier: bot)</text><text x="625" y="260">trekt samen</text><text x="875" y="260">geeft berichten door</text></g>`,
 labels:[{t:'tussencelstof',x:398,y:176,lx:430,ly:296,r:1},{t:'zenuwcel',x:850,y:110,lx:840,ly:296}]},
blad:{titel:'Weefsels in een blad (dwarsdoorsnede)',vb:'0 0 1000 310',w3d:'bladmoes',
 bij:'Een blad is een orgaan van de plant. De opperhuid beschermt, in het bladmoes vindt de fotosynthese plaats, en de nerf voert water aan en suikers af. Door de huidmondjes gaan gassen het blad in en uit.',
 svg:`<defs><pattern id="pb23" width="30" height="72" patternUnits="userSpaceOnUse"><rect x="2" y="1" width="26" height="70" rx="9" fill="#9fd07a" stroke="#4f8a33" stroke-width="1.6"/><g fill="#2f8a3a"><circle cx="9" cy="12" r="3.2"/><circle cx="20" cy="22" r="3.2"/><circle cx="9" cy="34" r="3.2"/><circle cx="20" cy="46" r="3.2"/><circle cx="9" cy="58" r="3.2"/></g></pattern></defs>
 <g transform="translate(150 20) scale(.85)"><rect x="110" y="52" width="780" height="6" rx="3" fill="#cfe9b8" opacity=".8"/>
 <g fill="#e5f2d6" stroke="#8fb575" stroke-width="1.6">${Array.from({length:26},(_,i)=>`<rect x="${110+i*30}" y="58" width="30" height="22" rx="4"/>`).join('')}</g>
 <rect x="110" y="82" width="780" height="72" fill="url(#pb23)"/>
 <g fill="#b8dd98" stroke="#5f9a43" stroke-width="1.5">${[[130,180],[175,200],[225,176],[270,206],[320,182],[520,178],[565,204],[615,180],[660,206],[705,178],[750,204],[800,182],[850,200],[140,228],[245,230],[560,232],[690,232],[790,230],[860,232],[480,206]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="${20+i%3*3}" ry="${15+i%2*3}"/>`).join('')}</g>
 <g fill="#2f8a3a">${[[124,176],[182,204],[230,172],[276,210],[326,186],[526,174],[570,208],[620,184],[666,202],[700,182],[756,200],[796,186],[856,196],[146,232],[250,226],[566,236],[696,228],[786,234],[866,228],[486,210]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.8"/>`).join('')}</g>
 <g fill="#e5f2d6" stroke="#8fb575" stroke-width="1.6">${Array.from({length:26},(_,i)=>i===16||i===17?'':`<rect x="${110+i*30}" y="252" width="30" height="20" rx="4"/>`).join('')}</g>
 <g fill="#9fd07a" stroke="#4f8a33" stroke-width="1.8"><path d="M590 252C604 252 612 262 612 272H600C600 266 596 262 590 262Z"/><path d="M650 252C636 252 628 262 628 272H640C640 266 644 262 650 262Z"/></g>
 <rect x="590" y="252" width="60" height="4" fill="none"/>
 <g transform="translate(400 200)"><circle r="46" fill="#cfe3b8" stroke="#6d9a4e" stroke-width="2"/>
 <g fill="#f4f0dc" stroke="#7a6a3a" stroke-width="1.8"><circle cx="-18" cy="-18" r="10"/><circle cx="4" cy="-24" r="11"/><circle cx="24" cy="-14" r="9"/><circle cx="-6" cy="-4" r="8"/><circle cx="14" cy="4" r="7"/></g>
 <g fill="#e0c9a0" stroke="#9a7a4a" stroke-width="1"><circle cx="-20" cy="18" r="5"/><circle cx="-8" cy="24" r="5"/><circle cx="4" cy="22" r="5"/><circle cx="16" cy="26" r="5"/><circle cx="26" cy="16" r="5"/><circle cx="-14" cy="32" r="4"/><circle cx="8" cy="34" r="4"/></g></g>
</g>
 <g class="t2"><text x="180" y="82">boven</text><text x="180" y="252">onder</text></g>`,
 labels:[
  {t:'waslaag',x:405,y:66,lx:405,ly:28,v:['C']},
  {t:'opperhuid',x:626,y:78,lx:680,ly:28,r:1},
  {t:'bladmoes',x:345,y:122,lx:225,ly:122,v:['A','B','A2','B2']},
  {t:'palissadeparenchym',x:345,y:122,lx:225,ly:122,v:['C']},
  {t:'sponsparenchym',x:299,y:190,lx:225,ly:176,v:['C']},
  {t:'luchtruimtes',x:320,y:202,lx:225,ly:226,v:['C']},
  {t:'nerf',x:507,y:173,lx:430,ly:28,r:1,v:['A','A2']},
  {t:'vaatbundel',k:'nerf',x:507,y:173,lx:430,ly:28,r:1,v:['B','B2','C']},
  {t:'houtvaten',x:493,y:170,lx:530,ly:28,r:1,v:['B','B2','C']},
  {t:'bastvaten',x:498,y:212,lx:450,ly:290,r:1,v:['B','B2','C']},
  {t:'huidmondje',x:677,y:249,lx:700,ly:290,r:1},
  {t:'sluitcel',x:665,y:243,lx:640,ly:290,v:['C']}]},
romp:{titel:'Organen in de romp (vooraanzicht)',vb:'0 0 1000 470',
 bij:'Je kijkt naar iemand die tegenover je staat: wat links in het lichaam ligt, staat rechts in de tekening. Boven het middenrif liggen longen en hart (borstholte), daaronder de organen van de buikholte. De nieren (gestippeld) liggen achter de darmen, tegen de rug.',
 svg:`<path d="M500 20C470 20 462 34 462 52L388 74C356 84 344 110 342 140L338 300C336 360 352 410 380 450H620C648 410 664 360 662 300L658 140C656 110 644 84 612 74L538 52C538 34 530 20 500 20Z" fill="#1b2e40" stroke="#3a5a76" stroke-width="2"/>
 <path d="M500 34V92" stroke="#cfd8dc" stroke-width="12" stroke-linecap="round"/><g stroke="#9fb0b8" stroke-width="2"><path d="M494 46h12M494 56h12M494 66h12M494 76h12"/></g>
 <path d="M500 92L470 112M500 92L530 112" stroke="#cfd8dc" stroke-width="8" stroke-linecap="round"/>
 <path d="M468 104C430 96 392 120 388 170C384 206 396 222 420 224C448 226 468 214 470 190Z" fill="#e6a3a8" stroke="#b56f76" stroke-width="2"/>
 <path d="M532 104C570 96 608 120 612 170C616 206 604 222 580 224C562 225 548 218 540 206C560 196 556 160 532 150Z" fill="#e6a3a8" stroke="#b56f76" stroke-width="2"/>
 <path d="M504 138C522 126 552 134 552 158C552 186 520 206 502 214C490 200 478 182 480 160C482 144 494 136 504 138Z" fill="#c43c4c" stroke="#8a1f2c" stroke-width="2"/>
 <path d="M372 238C420 216 580 216 628 238" fill="none" stroke="#d9707a" stroke-width="5"/>
 <path d="M370 246C410 232 470 236 520 250C510 270 470 288 420 290C390 290 372 276 370 246Z" fill="#8b3a3a" stroke="#5e2020" stroke-width="2"/>
 <path d="M548 244C590 236 616 254 610 280C604 306 572 314 548 302C536 296 534 286 546 280C560 274 566 262 548 256Z" fill="#e8a07a" stroke="#a86a46" stroke-width="2"/>
 <path d="M412 432V330C412 318 420 312 432 312H568C580 312 588 318 588 330V420" fill="none" stroke="#c98b5a" stroke-width="22" stroke-linecap="round"/>
 <path d="M446 340C470 330 490 350 470 360S446 372 470 382S520 372 530 386S506 404 482 400S452 410 470 420M520 340C540 336 556 350 540 362S510 372 534 378S560 396 548 408" fill="none" stroke="#efc29a" stroke-width="9" stroke-linecap="round"/>
 <g fill="#b85a5e" fill-opacity=".7" stroke="#e6a3a8" stroke-width="1.5" stroke-dasharray="4 3"><path d="M404 290C384 292 380 330 396 342C408 350 422 340 418 324C416 314 424 306 420 296C416 290 410 290 404 290Z"/><path d="M596 290C616 292 620 330 604 342C592 350 578 340 582 324C584 314 576 306 580 296C584 290 590 290 596 290Z"/></g>
 <ellipse cx="500" cy="440" rx="24" ry="16" fill="#e7d27a" stroke="#a8963a" stroke-width="2"/>`,
 labels:[
  {t:'luchtpijp',x:500,y:70,lx:430,ly:40},
  {t:'longen',x:410,y:160,lx:320,ly:140},
  {t:'hart',x:528,y:170,lx:690,ly:120,r:1},
  {t:'middenrif',x:620,y:236,lx:690,ly:210,r:1},
  {t:'lever',x:420,y:262,lx:320,ly:250},
  {t:'maag',x:590,y:276,lx:690,ly:270,r:1},
  {t:'nier',x:604,y:318,lx:690,ly:320,r:1},
  {t:'dikke darm',x:412,y:370,lx:320,ly:350},
  {t:'dunne darm',x:500,y:378,lx:690,ly:380,r:1},
  {t:'blaas',x:500,y:440,lx:320,ly:430}]},
maagwand:{titel:'De maagwand: vier weefsels in één orgaan',vb:'0 0 1000 320',labels:[],
 bij:'Doorsnede van een stukje maagwand. Van binnen (boven) naar buiten (onder): slijmvlies van epitheel met maagklieren, bindweefsel met bloedvaten, twee lagen glad spierweefsel en een dun buitenvlies. Tussen de spierlagen ligt een netwerk van zenuwcellen.',
 svg:`<rect x="60" y="30" width="660" height="40" fill="#0f2231"/><text class="t2" x="70" y="56">maagholte (binnenkant)</text>
 <g fill="#f0c9a8" stroke="#c08a62" stroke-width="1.5">${Array.from({length:22},(_,i)=>`<rect x="${60+i*30}" y="70" width="30" height="34" rx="4"/>`).join('')}</g>
 <rect x="60" y="104" width="660" height="50" fill="#e9d7b8" opacity=".9"/><path d="M60 104H720" stroke="#c08a62" stroke-width="1.5"/>
 ${[150,300,450,600].map(x=>`<path d="M${x} 78V140" stroke="#c08a62" stroke-width="20" stroke-linecap="round"/><path d="M${x} 80V134" stroke="#2a3f52" stroke-width="7" stroke-linecap="round"/>`).join('')}
 <path d="M70 140C160 128 240 150 330 138S520 128 710 142" stroke="#e05555" stroke-width="3.5" fill="none"/><path d="M70 148C170 138 260 156 360 146S540 138 710 150" stroke="#5a7ae0" stroke-width="3" fill="none"/>
 <rect x="60" y="154" width="660" height="54" fill="#c9545f"/><g fill="#a8434e">${Array.from({length:11},(_,i)=>`<ellipse cx="${90+i*60}" cy="181" rx="20" ry="9"/>`).join('')}</g>
 <g stroke="#f2bf55" stroke-width="2.2" fill="#f2bf55"><path d="M60 214H720" fill="none"/>${[130,330,530].map(x=>`<circle cx="${x}" cy="214" r="5"/>`).join('')}</g>
 <rect x="60" y="220" width="660" height="50" fill="#d9707a"/><g stroke="#a8434e" stroke-width="2" opacity=".7">${Array.from({length:22},(_,i)=>`<path d="M${74+i*30} 224V266"/>`).join('')}</g>
 <rect x="60" y="270" width="660" height="10" fill="#f0c9a8"/>
 <g class="t1"><text x="745" y="90">slijmvlies (epitheel)</text><text x="745" y="132">bindweefsel</text><text x="745" y="176">glad spierweefsel</text><text x="745" y="219">zenuwweefsel</text><text x="745" y="246">glad spierweefsel</text><text x="745" y="286">buitenvlies</text></g>
 <g class="t2"><text x="745" y="106">maagklieren maken maagsap</text><text x="745" y="148">met bloedvaten</text><text x="745" y="192">kringspieren</text><text x="745" y="262">lengtespieren</text></g>`}
});
}
