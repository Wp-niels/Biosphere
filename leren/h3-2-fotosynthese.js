/* BioSphere Leren – 3.2 Fotosynthese. Opbouw: zie js/09-leren.js (varianten A, B, A2, B2, C).
   Rode draad: de wilg van Van Helmont (ca. 1640). Waar komt al het hout van een boom vandaan? Uit de lucht!
   Overlap: bladgroenkorrel in 2.1; bouw van het blad in 2.3 en 4.1; energie van de zon in 3.1; verbranding in 3.3;
   voortgezette assimilatie in 3.5; lichtreacties en Calvincyclus in detail in 3.6 (vwo); aantonen van zetmeel in 1.5. */
{
/* ---------- A: basis/kader, leerjaar 1 ---------- */
const uA=[
 `<h2>Waar komt het hout vandaan?</h2>`,
 St('e',`<p>Een grote boom weegt duizenden kilo’s. Waar komt al dat hout vandaan? Uit de grond, denk je misschien. Bijna 400 jaar geleden deed de Vlaamse arts Jan Baptist van Helmont een proef. Hij plantte een klein wilgje in een pot met aarde. Vijf jaar lang gaf hij het alleen water.</p><p>Na vijf jaar woog de wilg 74 kilo meer. Maar de aarde in de pot was bijna even zwaar als eerst. Het hout kwam dus <b>niet</b> uit de grond. Waar dan wel vandaan? Dat leer je in deze paragraaf.</p>`),
 St('sv',`<p>De kastanjeboom op het schoolplein weegt misschien wel 5000 kilo. Toen hij begon, was hij een kastanje van een paar gram. Waar komt al dat hout vandaan? Uit de grond, zou je denken.</p><p>Rond 1640 zocht de Vlaamse arts Jan Baptist van Helmont dat uit. Hij woog een pot met 90,7 kilo gedroogde aarde en plantte er een wilgje van 2,3 kilo in. Vijf jaar lang gaf hij alleen regenwater en dekte hij de pot af, zodat er geen stof in kon waaien. Daarna woog de wilg 76,8 kilo: ruim 74 kilo meer. De aarde was maar 57 gram lichter geworden.</p><p>Van Helmont concludeerde dat de boom van water was gemaakt. Dat was maar half goed. Nu weten we dat het grootste deel van het hout uit de <b>lucht</b> komt: uit het gas ${Bg('koolstofdioxide')}. Hoe een plant van lucht, water en licht hout maakt, heet ${Bg('fotosynthese')}.</p>`),
 {fig:'wilg',st:'sv'},
 `<h2>Wat heeft een plant nodig?</h2>`,
 St('e',`<p>Een plant maakt zelf voedsel. Dat heet ${Bg('fotosynthese')}. Daarvoor heeft de plant nodig:</p><ul><li>${Bg('licht','lichtenergie')}: van de zon of een lamp;</li><li>${Bg('water')}: dat neemt de plant op met de wortels;</li><li>${Bg('koolstofdioxide')}: een gas uit de lucht. Dat gaat het blad in door kleine gaatjes: de ${Bg('huidmondjes','huidmondje')}.</li></ul><p>Daarvan maakt de plant ${Bg('glucose')}, een soort suiker. Daarbij komt ${Bg('zuurstof')} vrij. Die gaat de lucht in.</p>`),
 St('sv',`<p>Bij ${Bg('fotosynthese')} maakt een plant zelf voedsel. Hij gebruikt daarvoor drie dingen:</p><ul><li><b>${Bg('Lichtenergie','lichtenergie')}</b> van de zon (of van een lamp). Die wordt opgevangen door ${Bg('bladgroen')}, de groene kleurstof in de ${Bg('bladgroenkorrels','bladgroenkorrel')} (${Rf('2.1')}).</li><li><b>${Bg('Water','water')}</b>. Dat neemt de plant op met zijn wortels. Via buisjes in de stengel, de ${Bg('houtvaten','houtvat')}, gaat het naar de bladeren.</li><li><b>${Bg('Koolstofdioxide','koolstofdioxide')}</b> uit de lucht. Dat komt het blad binnen door de ${Bg('huidmondjes','huidmondje')}: kleine openingen, vooral aan de onderkant van het blad.</li></ul><p>Van water en koolstofdioxide maakt de plant ${Bg('glucose')}. Daarbij ontstaat ${Bg('zuurstof')}, die via de huidmondjes naar buiten gaat. Bijna alle zuurstof die jij inademt, is ooit door fotosynthese gemaakt.</p>`),
 `<h2>Huidmondjes: de deurtjes van het blad</h2>`,
 St('e',`<p>Aan de onderkant van een blad zitten heel veel ${Bg('huidmondjes','huidmondje')}. Je ziet ze alleen met een microscoop. Elk huidmondje heeft twee ${Bg('sluitcellen','sluitcel')}. Die werken als deurtjes: ze kunnen het gaatje open en dicht doen.</p><p>Staat het huidmondje open, dan kan koolstofdioxide naar binnen. Maar dan ontsnapt er ook waterdamp naar buiten. Dat heet ${Bg('verdamping')}. Als het heel droog en warm is, gaan de huidmondjes dicht. Dan droogt de plant niet uit, maar kan hij ook minder fotosynthese doen.</p>`),
 St('sv',`<p>Een blad heeft aan de buitenkant een waslaagje dat bijna geen water en gas doorlaat. Toch moet er koolstofdioxide in en zuurstof uit. Dat gaat door de ${Bg('huidmondjes','huidmondje')}: kleine openingen, vooral aan de onderkant van het blad. Op één vierkante millimeter blad zitten er vaak honderden.</p><p>Elk huidmondje wordt omringd door twee boonvormige ${Bg('sluitcellen','sluitcel')}. Zuigen die cellen water op, dan worden ze bol en gaat er een spleet tussen open. Verliezen ze water, dan worden ze slap en sluit de spleet. Zo kan de plant zelf regelen hoe ver de huidmondjes openstaan.</p><p>Een plant moet steeds kiezen. Open huidmondjes laten koolstofdioxide binnen, maar er ontsnapt ook veel waterdamp: ${Bg('verdamping')}. Een grote boom verdampt op een zomerdag honderden liters water. Bij droogte en hitte sluit de plant daarom zijn huidmondjes. Hij droogt dan niet uit, maar er komt ook bijna geen koolstofdioxide meer binnen en de fotosynthese gaat langzamer. In het donker zijn de huidmondjes meestal ook dicht: zonder licht heeft de plant geen koolstofdioxide nodig.</p>`),
 `<h2>Van de wortel naar het blad en terug</h2>`,
 St('e',`<p>Water komt de plant binnen via de wortels. Aan de wortels zitten heel dunne ${Bg('wortelharen','wortelhaar')}. Die nemen water en ${Bg('mineralen','mineraal')} uit de bodem op. Door buisjes in de stengel gaat het water omhoog naar de bladeren: de ${Bg('houtvaten','houtvat')}.</p><p>De glucose die in het blad wordt gemaakt, is nodig in de hele plant. Andere buisjes, de ${Bg('bastvaten','bastvat')}, brengen de suiker van het blad naar de wortels, de bloemen en de vruchten.</p>`),
 St('sv',`<p>Een plant heeft een eigen vervoerssysteem, een beetje zoals jouw bloedvaten (${Rf('2.3')}).</p><ul><li><b>Opnemen.</b> Wortels hebben duizenden ${Bg('wortelharen','wortelhaar')}: lange, dunne uitstulpingen van wortelcellen. Daardoor is het oppervlak van de wortel heel groot en kan hij veel water en ${Bg('mineralen','mineraal')} opnemen.</li><li><b>Omhoog.</b> Water met mineralen gaat door de ${Bg('houtvaten','houtvat')} omhoog: lange, dode buisjes van de wortel via de stengel tot in de nerven van het blad. De motor is vooral de ${Bg('verdamping')} bij de huidmondjes. Verdampt er boven water, dan wordt er van onderen water bijgezogen, zoals bij een rietje.</li><li><b>Rondbrengen.</b> In het blad gebruikt de plant een klein deel van het water voor fotosynthese. De glucose die ontstaat, wordt omgezet in suiker die goed oplost (sacharose). Via de ${Bg('bastvaten','bastvat')} gaat die naar delen die zelf geen of weinig fotosynthese doen: wortels, knoppen, bloemen, vruchten en zaden.</li></ul><p>Houtvaten en bastvaten liggen samen in de ${Bg('vaatbundels','vaatbundel')}. In een blad zie je ze als de nerven.</p>`),
 {fig:'plant'},
 `<h2>Fotosynthese in één zin</h2>`,
 St('e',`<p class="lr-mini">Onthoud dit rijtje:</p><p><b>water + koolstofdioxide + licht → glucose + zuurstof</b></p><p>Fotosynthese gebeurt alleen als er licht is, en alleen in de groene delen van een plant.</p>`),
 St('sv',`<p>Je kunt fotosynthese opschrijven als een reactie in woorden:</p><p><b>water + koolstofdioxide —(lichtenergie, bladgroen)→ glucose + zuurstof</b></p><p>Links staan de stoffen die de plant gebruikt, rechts de stoffen die ontstaan. De lichtenergie wordt in de glucose vastgelegd als ${Bg('chemische energie')} (${Rf('3.1')}). Fotosynthese gebeurt alleen <b>in het licht</b> en alleen in cellen <b>met bladgroenkorrels</b>: vooral in de bladeren, soms ook in groene stengels. Wortels doen niet aan fotosynthese.</p>`),
 `<h2>Hoe ontdekten ze het?</h2>`,
 St('e',`<p>Na Van Helmont deden andere onderzoekers proeven. In 1771 zette de Engelsman Joseph Priestley een kaars onder een glazen stolp. De kaars ging snel uit. Zette hij er ook een plantje onder, dan bleef de lucht goed. Een muis kon er dan ook in leven blijven. De plant maakte de lucht dus weer ‘goed’. Wij weten nu: de plant maakt zuurstof.</p><p>Jan Ingenhousz ontdekte in 1779 dat dit alleen werkt in het <b>licht</b>, en alleen met de <b>groene delen</b> van de plant.</p>`),
 St('sv',`<p>Van Helmont wist dat het hout niet uit de grond kwam, maar hij dacht ten onrechte dat het van water was gemaakt. Andere onderzoekers vulden het verhaal stap voor stap aan:</p><ul><li><b>Joseph Priestley (1771)</b> zette een brandende kaars onder een glazen stolp. Na korte tijd ging de kaars uit, en een muis onder zo’n stolp ging dood. Zette hij een takje munt onder de stolp, dan kon na een paar dagen de kaars weer branden en bleef de muis leven. De plant ‘herstelde’ de lucht. Nu weten we: de kaars en de muis gebruiken zuurstof, de plant maakt zuurstof.</li><li><b>Jan Ingenhousz (1779)</b> ontdekte dat planten de lucht alleen herstellen in het <b>licht</b>, en alleen met hun <b>groene delen</b>. In het donker maken planten de lucht juist ‘slechter’, net als dieren.</li><li>Later bleek dat planten daarbij <b>koolstofdioxide</b> uit de lucht opnemen. De koolstof uit dat gas is het bouwmateriaal van het hout. De wilg van Van Helmont was dus voor het grootste deel gemaakt van lucht!</li></ul><p>Zo werkt wetenschap: elke onderzoeker bouwt verder op de proeven van anderen (${Rf('1.6')}).</p>`),
 `<h2>Wat doet de plant met glucose?</h2>`,
 St('e',`<p>Met de glucose doet de plant drie dingen:</p><ul><li><b>Energie.</b> De plant verbrandt een deel van de glucose. Zo krijgt hij energie (${Rf('3.3')}).</li><li><b>Bouwen.</b> Van glucose maakt de plant nieuwe stoffen om te groeien, zoals hout.</li><li><b>Bewaren.</b> De plant maakt van glucose ${Bg('zetmeel')}. Dat bewaart hij voor later, bijvoorbeeld in een aardappel of een graankorrel.</li></ul>`),
 St('sv',`<p>Een plant gebruikt de glucose op drie manieren:</p><ul><li><b>Als brandstof.</b> Dag en nacht verbrandt de plant glucose in zijn mitochondriën om energie vrij te maken (${Rf('3.3')}).</li><li><b>Als bouwstof.</b> Van glucose maakt de plant ${Bg('cellulose')}, de stof van de celwanden. Hout bestaat vooral uit cellulose. Samen met ${Bg('mineralen','mineraal')} uit de bodem maakt de plant ook eiwitten, vetten en andere stoffen. Daarom groeide de wilg van Van Helmont, en werd de aarde een heel klein beetje lichter.</li><li><b>Als reservestof.</b> Glucose die de plant niet meteen nodig heeft, maakt hij om tot ${Bg('zetmeel')}. Dat slaat hij op, bijvoorbeeld in aardappels, graankorrels en de zaden van bonen. Glucose wordt via de ${Bg('bastvaten','bastvat')} door de plant vervoerd (${Rf('4.1')}).</li></ul>`),
 St('e',`<h2>Waarom is fotosynthese zo belangrijk?</h2><p>Zonder fotosynthese zou er bijna geen leven op aarde zijn:</p><ul><li><b>Voedsel.</b> Al jouw eten komt van planten. Ook vlees, want een koe eet gras.</li><li><b>Zuurstof.</b> De zuurstof die je inademt, is gemaakt door planten en algen.</li><li><b>Minder koolstofdioxide.</b> Planten halen koolstofdioxide uit de lucht. Dat is goed voor het klimaat.</li></ul>`),
 St('sv',`<h2>Waarom is fotosynthese zo belangrijk?</h2><p>Fotosynthese is misschien wel het belangrijkste proces op aarde:</p><ul><li><b>Voedsel voor iedereen.</b> Planten en algen zijn ${Bg('autotroof')}: ze maken hun eigen voedsel. Alle andere organismen eten planten, of eten dieren die planten hebben gegeten (${Rf('3.1')}, ${Rf('7.2')}). Elke hap eten begon dus ooit als zonlicht op een blad.</li><li><b>Zuurstof.</b> Bijna alle zuurstof in de lucht komt van fotosynthese. Ongeveer de helft wordt gemaakt door piepkleine algen in de zee.</li><li><b>Koolstofdioxide uit de lucht.</b> Planten halen elk jaar enorm veel koolstofdioxide uit de lucht en leggen de koolstof vast in hout en andere stoffen. Daarom helpen bossen tegen klimaatverandering (${Rf('7.6')}).</li><li><b>Brandstof van vroeger.</b> Steenkool, aardolie en aardgas zijn ontstaan uit planten en algen van miljoenen jaren geleden. De energie erin is dus heel oud zonlicht.</li></ul>`),
 St('sv',`<h2>Zetmeel aantonen</h2><p>Je kunt laten zien dat een blad zetmeel maakt. Plak een stukje aluminiumfolie over een deel van een blad en zet de plant een dag in het licht. Haal het groen uit het blad met warme alcohol en druppel er ${Bg('joodoplossing')} op. Waar zetmeel zit, kleurt het blad blauwzwart (${Rf('1.5')}). Het stuk onder de folie blijft bruingeel: daar was geen licht, dus geen fotosynthese.</p>`),
 {fig:'joodproef',st:'sv'},
 St('v',`<div class="lr-ctx"><b>Dag en nacht.</b> Overdag doet een plant aan fotosynthese én verbranding. De fotosynthese is dan veel sterker, dus de plant neemt koolstofdioxide op en geeft zuurstof af. ’s Nachts is er alleen verbranding: dan neemt de plant zuurstof op en geeft hij koolstofdioxide af, net als jij.</div>`)];

LP['3.2']={
fig:{},
begr:{
 'fotosynthese':'Proces in de bladgroenkorrels waarbij een plant met lichtenergie van water en koolstofdioxide glucose maakt. Daarbij ontstaat zuurstof.',
 'lichtenergie':'Energie in licht, bijvoorbeeld zonlicht. Planten vangen het op met bladgroen.',
 'water':'Grondstof voor fotosynthese. Een plant neemt water op met de wortels.',
 'koolstofdioxide':'Gas in de lucht (CO₂). Grondstof voor fotosynthese; ontstaat bij verbranding.',
 'zuurstof':'Gas in de lucht (O₂). Ontstaat bij fotosynthese; nodig voor verbranding.',
 'glucose':'Een suiker. Planten maken het bij fotosynthese; alle organismen halen er energie uit bij verbranding.',
 'bladgroen':'Groene kleurstof (chlorofyl) in de bladgroenkorrels. Vangt lichtenergie op.',
 'bladgroenkorrel':'Groen celdeel in plantencellen waarin fotosynthese plaatsvindt. Ook wel chloroplast.',
 'huidmondje':'Opening in de opperhuid van een blad, vooral aan de onderkant. Hier gaan koolstofdioxide in en zuurstof en waterdamp uit. Twee sluitcellen kunnen het huidmondje openen en sluiten.',
 'houtvat':'Buisje in wortel, stengel en blad dat water en mineralen van de wortels naar de bladeren vervoert.',
 'bastvat':'Buisje in de plant dat suikers (opgeloste glucose) van de bladeren naar andere delen vervoert.',
 'chemische energie':'Energie die is opgeslagen in stoffen, zoals glucose en zetmeel.',
 'zetmeel':'Reservestof van planten, gemaakt van glucose. Zit in aardappels, graan en zaden. Kleurt blauwzwart met joodoplossing.',
 'cellulose':'Stof van de celwand van planten, gemaakt van glucose. Hout en katoen bestaan er grotendeels uit.',
 'mineraal':'Stof uit de bodem die een plant opneemt met water, zoals nitraat en fosfaat. Nodig om eiwitten en andere stoffen te maken. Ook wel voedingszout.',
 'joodoplossing':'Bruingele vloeistof waarmee je zetmeel aantoont: zetmeel kleurt blauwzwart.',
 'wortelhaar':'Uitstulping van een cel van de wortel; vergroot het oppervlak voor de opname van water en mineralen.',
 'sluitcel':'Een van de twee boonvormige cellen rond een huidmondje. Door water op te nemen of af te staan openen of sluiten ze het huidmondje.',
 'verdamping':'Het ontsnappen van waterdamp uit een plant, vooral via de huidmondjes. Zorgt ervoor dat water door de houtvaten omhoog wordt gezogen.',
 'vaatbundel':'Streng in wortel, stengel en blad met houtvaten en bastvaten. In een blad zie je ze als nerven.',
 'beperkende factor':'De factor die het meest tekortschiet en daardoor de snelheid van een proces bepaalt.',
 'autotroof':'Organisme dat zelf voedsel maakt uit water en koolstofdioxide, meestal met lichtenergie.'},
A:{min:20,
 doelen:['Je kunt noemen wat een plant nodig heeft voor fotosynthese en wat er ontstaat.','Je kunt uitleggen waar in de plant fotosynthese gebeurt en dat er licht voor nodig is.','Je kunt vertellen wat een plant met de glucose doet.','Je kunt uitleggen waarom planten belangrijk zijn voor mensen en dieren.'],
 waarom:[St('e',`<p>Alles wat je eet, komt uiteindelijk van planten. En de zuurstof die je inademt ook. In deze paragraaf leer je hoe planten dat doen.</p>`),
  St('sv',`<p>Een plant eet niet en drinkt alleen water. Toch groeit hij uit tot een boom van duizenden kilo’s. Planten maken met zonlicht hun eigen voedsel. Daarmee voeden ze ook bijna al het andere leven op aarde, en ze maken de zuurstof die jij inademt.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Een plant in een donkere kast.</b> Zet je een plant een week in een donkere kast, dan wordt hij geel en slap. Zonder licht kan hij geen voedsel maken. Hij teert op zijn reserves tot die op zijn.</p>`,
  St('sv',`<p><b>Kassen in het Westland.</b> Tuinders laten tomaten en paprika’s groeien in kassen. Ze zetten in de winter lampen aan en blazen extra koolstofdioxide de kas in. Zo kan de fotosynthese sneller gaan en groeien de planten harder.</p>`)],
 verdieping:[`<p>Niet alleen planten doen aan fotosynthese. Ook algen in zee en sommige bacteriën (cyanobacteriën) doen het. Zij maken samen ongeveer de helft van alle zuurstof op aarde.</p>`],
 kennen:['Fotosynthese: water + koolstofdioxide + licht → glucose + zuurstof.','Fotosynthese gebeurt in de bladgroenkorrels, alleen in het licht.','Water komt via de wortels; koolstofdioxide komt via de huidmondjes het blad in.','Glucose gebruikt de plant voor energie, om te groeien en om zetmeel te maken (bewaren).',St('sv','Zetmeel aantonen: joodoplossing kleurt blauwzwart.')],
 vragen:[
  {q:'Welke stoffen heeft een plant nodig voor fotosynthese?',g:0,o:[['Water en koolstofdioxide','Met lichtenergie maakt de plant er glucose van.',1],['Glucose en zuurstof','Die ontstaan juist bij fotosynthese.'],['Aarde en zuurstof','De plant haalt geen voedsel uit de aarde.']]},
  {q:'Welk gas komt vrij bij fotosynthese?',g:0,o:[['Zuurstof','Die gaat via de huidmondjes naar buiten.',1],['Koolstofdioxide','Dat neemt de plant juist op.'],['Stikstof','Dat ontstaat niet bij fotosynthese.']]},
  {q:'Waar in de plant gebeurt fotosynthese?',g:1,o:[['In de bladgroenkorrels, vooral in de bladeren','Daar zit het bladgroen dat licht opvangt.',1],['In de wortels','Wortels zitten in het donker en hebben geen bladgroen.'],['In de bloemen','Bloemen zijn voor de voortplanting.']]},
  {q:'Hoe komt koolstofdioxide in het blad?',g:1,o:[['Via de huidmondjes','Kleine openingen in het blad.',1],['Via de wortels','Via de wortels komt water binnen.'],['Via de bloemen','Daar gaat het niet naar binnen.']]},
  {q:'Wat doet een aardappelplant met zetmeel in de aardappel?',g:2,o:[['Hij bewaart het als reserve voor later.','Zetmeel is een reservestof.',1],['Hij maakt er zuurstof van.','Zuurstof ontstaat bij fotosynthese, niet uit zetmeel.'],['Niets, zetmeel is afval.','Zetmeel is juist waardevolle opgeslagen energie.']]},
  {q:'Waarom heb je planten nodig, ook als je nooit groente eet?',g:3,o:[['Ze maken zuurstof, en ook vlees en melk komen van dieren die planten eten.','Al het voedsel begint bij planten.',1],['Dat is niet zo.','Ook een koe eet gras.'],['Alleen voor de schaduw.','Planten maken voedsel en zuurstof.']]},
  {q:'Van Helmont gaf zijn wilg vijf jaar alleen water. De wilg werd 74 kilo zwaarder. Waar kwam de meeste massa vandaan?',g:0,st:'sv',o:[['Uit koolstofdioxide uit de lucht','Samen met water werd dat glucose en daarna hout.',1],['Uit de aarde','De aarde werd maar 57 gram lichter.'],['Uit het zonlicht','Licht levert energie, geen massa.']]},
  {q:'Een blad is half afgedekt met folie. Na de joodproef kleurt alleen het niet-afgedekte deel blauwzwart. Wat laat dit zien?',g:1,st:'v',o:[['Voor fotosynthese (en dus zetmeel) is licht nodig.','Onder de folie kwam geen licht.',1],['Folie maakt zetmeel kapot.','Folie houdt alleen het licht tegen.'],['Zetmeel ontstaat in het donker.','Juist andersom.']]}]},

/* ---------- B: gt/havo/vwo, leerjaar 1 ---------- */
B:{min:25,
 doelen:['Je kunt de grondstoffen, producten en voorwaarden van fotosynthese noemen en de reactie in woorden opschrijven.','Je kunt beschrijven hoe water, koolstofdioxide en zuurstof de plant in en uit gaan.','Je kunt uitleggen wat een plant met glucose doet en hoe je zetmeel aantoont.','Je kunt uitleggen hoe licht, koolstofdioxide en temperatuur de snelheid van fotosynthese beïnvloeden.'],
 waarom:[St('e',`<p>Planten maken voedsel van lucht, water en licht. Daar leven bijna alle organismen op aarde van.</p>`),
  St('sv',`<p>Fotosynthese is misschien wel het belangrijkste proces op aarde. Het levert bijna al het voedsel en bijna alle zuurstof. Ook steenkool, aardolie en aardgas zijn resten van planten en algen die miljoenen jaren geleden fotosynthese deden. Als je fotosynthese begrijpt, snap je hoe een tuinder in een kas meer tomaten kweekt.</p>`)],
 uitleg:[...uA,
  `<h2>Wat bepaalt hoe snel het gaat?</h2>`,
  St('e',`<p>Fotosynthese gaat sneller met meer licht, meer koolstofdioxide en een fijne temperatuur. Als één ervan te weinig is, gaat het langzaam. Ook al is er van de rest genoeg.</p>`),
  St('sv',`<p>Hoe snel fotosynthese gaat, hangt af van:</p><ul><li><b>Lichtsterkte.</b> Meer licht geeft meer fotosynthese, tot een maximum.</li><li><b>Hoeveelheid koolstofdioxide.</b> In de lucht zit maar ongeveer 0,04% koolstofdioxide. Meer koolstofdioxide geeft meer fotosynthese.</li><li><b>Temperatuur.</b> De reacties worden geregeld door enzymen (${Rf('3.4')}). Tot ongeveer 25–30 °C gaat het bij warmte sneller; bij veel hogere temperaturen juist langzamer.</li><li><b>Water.</b> Bij droogte sluit de plant zijn huidmondjes om water te sparen. Dan komt er ook minder koolstofdioxide binnen.</li></ul><p>De factor die het meest tekortschiet, bepaalt de snelheid. Die heet de ${Bg('beperkende factor')}. Op een zonnige zomerdag is dat vaak koolstofdioxide, in de winter licht.</p>`),
  {fig:'factoren',st:'sv'}],
 voorbeelden:[`<p><b>Kassen in het Westland.</b> Tuinders verhogen in de kas de hoeveelheid koolstofdioxide tot ongeveer 0,1%. Ze gebruiken daarvoor de uitstoot van hun eigen verwarmingsketel. In de winter branden ze extra lampen. Zo halen ze veel meer tomaten van een vierkante meter dan buiten.</p>`,
  St('sv',`<p><b>Waterpest in een bekerglas.</b> Zet een takje waterpest onder een lamp in water. Je ziet belletjes opstijgen: zuurstof. Zet de lamp verder weg, dan komen er minder belletjes. Zo meet je hoe snel fotosynthese gaat bij verschillende lichtsterktes (${Rf('8.3')}).</p>`)],
 verdieping:[`<p>Ook algen in zee en cyanobacteriën doen aan fotosynthese. Ze maken samen ongeveer de helft van alle zuurstof op aarde. Ongeveer 2,4 miljard jaar geleden zorgden cyanobacteriën ervoor dat er voor het eerst zuurstof in de lucht kwam (${Rf('1.6')}).</p>`,
  St('v',`<p>Waarom zijn bladeren groen? Bladgroen vangt vooral rood en blauw licht op. Groen licht wordt grotendeels teruggekaatst of doorgelaten. Dat groene licht zie jij. In de herfst wordt het bladgroen afgebroken en worden andere kleurstoffen zichtbaar: geel en oranje.</p>`)],
 kennen:['Fotosynthese: water + koolstofdioxide —(lichtenergie, bladgroen)→ glucose + zuurstof.','Alleen in het licht, in cellen met bladgroenkorrels. Lichtenergie wordt chemische energie.','Water via wortels en houtvaten; koolstofdioxide in en zuurstof uit via huidmondjes.','Glucose: brandstof, bouwstof (cellulose), reservestof (zetmeel). Zetmeel + joodoplossing → blauwzwart.','Licht, koolstofdioxide, temperatuur en water bepalen de snelheid; de beperkende factor.'],
 vragen:[
  {q:'Welke reactie is juist?',g:0,o:[['water + koolstofdioxide → glucose + zuurstof','Met lichtenergie en bladgroen.',1],['glucose + zuurstof → water + koolstofdioxide','Dat is verbranding.'],['water + zuurstof → glucose + koolstofdioxide','Zuurstof ontstaat, en koolstofdioxide wordt gebruikt.']]},
  {q:'In welke energievorm legt de plant lichtenergie vast?',g:0,o:[['Chemische energie in glucose','Energie opgeslagen in stoffen.',1],['Warmte','Warmte kan een plant niet opslaan.'],['Bewegingsenergie','Een plant slaat geen beweging op.']]},
  {q:'Langs welke weg komt water in het blad?',g:1,o:[['wortelharen → houtvaten → blad','Houtvaten vervoeren water omhoog.',1],['huidmondjes → houtvaten → blad','Via de huidmondjes gaat waterdamp juist naar buiten.'],['bastvaten → wortels → blad','Bastvaten vervoeren suikers.']]},
  {q:'Waarvoor gebruikt een plant glucose NIET?',g:2,o:[['Om zuurstof van te maken','Zuurstof komt uit het water bij fotosynthese.',1],['Als brandstof','Dat doet hij wel: verbranding.'],['Om cellulose te maken','Dat doet hij wel: voor celwanden.']]},
  {q:'Je druppelt joodoplossing op een blad. Waar zetmeel zit, wordt het …',g:2,o:[['blauwzwart','Kenmerkende reactie van zetmeel.',1],['rood','Dat is geen zetmeelreactie.'],['wit','Joodoplossing zelf is bruingeel.']]},
  {q:'Op een zonnige dag in een gewone kas gaat de fotosynthese niet sneller als je meer lampen aanzet. Wat is dan waarschijnlijk de beperkende factor?',g:3,o:[['Koolstofdioxide','Er is genoeg licht, maar te weinig CO₂.',1],['Licht','Meer licht helpt dan niet, dus licht is niet beperkend.'],['Zuurstof','Zuurstof is geen grondstof.']]},
  {q:'Waarom sluit een plant bij droogte zijn huidmondjes, en wat is het gevolg?',g:3,st:'sv',o:[['Om water te sparen; daardoor komt er minder CO₂ binnen en gaat de fotosynthese langzamer.','Water en CO₂ gaan door dezelfde openingen.',1],['Om zuurstof vast te houden; de fotosynthese gaat sneller.','Zuurstof is een afvalproduct.'],['Om licht tegen te houden.','Huidmondjes hebben niets met licht te maken.']]},
  {q:'Waarom zien bladeren er groen uit?',g:0,st:'v',o:[['Bladgroen vangt rood en blauw licht op en laat groen licht grotendeels terugkaatsen.','Je ziet het licht dat niet wordt opgevangen.',1],['Bladgroen vangt vooral groen licht op.','Juist andersom.'],['Bladeren maken groen licht.','Bladeren maken geen licht.']]}]},

/* ---------- A2: basis/kader, leerjaar 4 (examenstof) ---------- */
A2:{min:25,
 voorkennis:`<p>In leerjaar 1 heb je geleerd hoe een plant voedsel maakt. Lees de uitleg nog eens door. Nieuw zijn de delen <b>Wat bepaalt hoe snel het gaat?</b> en <b>Examen: proeven en grafieken</b>.</p>`,
 doelen:['Je kunt de grondstoffen, producten en voorwaarden van fotosynthese noemen.','Je kunt beschrijven hoe water, koolstofdioxide en zuurstof de plant in en uit gaan.','Je kunt uitleggen wat een plant met glucose doet en hoe je zetmeel aantoont.','Je kunt bij een proef of grafiek uitleggen welke factor de fotosynthese beperkt.'],
 uitleg:uA.concat([`<h2>Wat bepaalt hoe snel het gaat?</h2><p>Fotosynthese gaat sneller bij meer <b>licht</b>, meer <b>koolstofdioxide</b> en een gunstige <b>temperatuur</b> (rond 25 °C). De factor die het meest tekortschiet, remt het hele proces. Dat is de ${Bg('beperkende factor')}.</p>`,
  {fig:'factoren'},
  `<h2>Examen: proeven en grafieken</h2><p>Op het examen krijg je vaak een proef. Stel jezelf deze vragen:</p><ol><li>Wat wordt er veranderd? (licht, koolstofdioxide, temperatuur)</li><li>Wat wordt er gemeten? (belletjes zuurstof, zetmeel, groei)</li><li>Stijgt de lijn in de grafiek nog? Dan is de veranderde factor beperkend. Loopt de lijn vlak? Dan is een andere factor beperkend.</li></ol>`,
  St('sv',`<div class="lr-ctx"><b>Let op.</b> Een plant doet dag en nacht aan verbranding, maar alleen overdag aan fotosynthese. Schrijf dus niet ‘planten ademen alleen ’s nachts’.</div>`)]),
 kennen:['Fotosynthese: water + koolstofdioxide + licht → glucose + zuurstof; in bladgroenkorrels.','Water via wortels en houtvaten; koolstofdioxide in en zuurstof uit via de huidmondjes.','Glucose: brandstof, bouwstof, zetmeel (reserve). Zetmeel + joodoplossing → blauwzwart.','Licht, koolstofdioxide en temperatuur bepalen de snelheid; beperkende factor.','Fotosynthese alleen in het licht; verbranding dag en nacht.'],
 vragen:[
  {q:'Examenvraag: welke twee stoffen ontstaan bij fotosynthese?',g:0,o:[['Glucose en zuurstof','Juist.',1],['Water en koolstofdioxide','Dat zijn de grondstoffen.'],['Zetmeel en water','Zetmeel wordt later van glucose gemaakt.']]},
  {q:'Examenvraag: door welke openingen gaat zuurstof het blad uit?',g:1,o:[['Huidmondjes','Ook koolstofdioxide komt hier binnen.',1],['Houtvaten','Die vervoeren water.'],['Wortelharen','Die nemen water op.']]},
  {q:'Een tuinder zet in de winter lampen aan in de kas. Waarom?',g:3,o:[['Licht is in de winter de beperkende factor.','Meer licht geeft meer fotosynthese.',1],['Om de planten warm te houden.','Daar heeft hij de verwarming voor.'],['Om zuurstof te maken.','De planten maken zelf zuurstof.']]},
  {q:'Een waterplant staat eerst dicht bij een lamp en daarna ver weg. Wat zie je?',g:3,o:[['Ver weg komen er minder zuurstofbelletjes.','Minder licht, minder fotosynthese.',1],['Ver weg komen er meer belletjes.','Juist minder.'],['Er verandert niets.','Licht is hier de beperkende factor.']]},
  {q:'Welke kleur krijgt een aardappel met joodoplossing?',g:2,o:[['Blauwzwart','In een aardappel zit veel zetmeel.',1],['Groen','Dat is geen zetmeelreactie.'],['Rood','Dat is geen zetmeelreactie.']]},
  {q:'Wat doet een plant ’s nachts?',g:2,st:'sv',o:[['Alleen verbranding: hij neemt zuurstof op en geeft koolstofdioxide af.','Zonder licht geen fotosynthese.',1],['Alleen fotosynthese.','Fotosynthese heeft licht nodig.'],['Niets: de plant slaapt.','Verbranding gaat altijd door.']]}]},

/* ---------- B2: gt leerjaar 4 (examenstof) ---------- */
B2:{min:30,
 voorkennis:`<p>Je kent fotosynthese uit leerjaar 1. Nu ga je ermee redeneren: met beperkende factoren, de gaswisseling van dag en nacht, en proeven zoals op het examen.</p>`,
 doelen:['Je kunt fotosynthese beschrijven met grondstoffen, producten, voorwaarden en plaats in de cel.','Je kunt de weg van water, koolstofdioxide, zuurstof en glucose door de plant beschrijven.','Je kunt de gaswisseling van een plant overdag en ’s nachts verklaren met fotosynthese en verbranding.','Je kunt bij een proef of grafiek de beperkende factor aanwijzen en een conclusie trekken.'],
 uitleg:[...uA,
  `<h2>Beperkende factoren</h2>`,
  St('e',`<p>Fotosynthese gaat sneller met meer licht, meer koolstofdioxide en een gunstige temperatuur. De factor die het meest tekortschiet, is de ${Bg('beperkende factor')}.</p>`),
  St('sv',`<p>De snelheid van fotosynthese hangt af van lichtsterkte, koolstofdioxide, temperatuur en water. In de grafiek zie je: bij weinig licht stijgt de lijn als je meer licht geeft. Dan is licht de ${Bg('beperkende factor')}. Bij veel licht loopt de lijn vlak. Meer licht helpt dan niet meer; een andere factor (bijvoorbeeld koolstofdioxide) is nu beperkend. Geef je meer koolstofdioxide, dan komt het hele plafond hoger te liggen.</p>`),
  {fig:'factoren'},
  `<h2>Gaswisseling bij dag en nacht</h2>`,
  St('e',`<p>Overdag is de fotosynthese sterker dan de verbranding. De plant neemt koolstofdioxide op en geeft zuurstof af. ’s Nachts is er alleen verbranding: de plant neemt zuurstof op en geeft koolstofdioxide af.</p>`),
  St('sv',`<p>Een plant doet altijd aan verbranding (${Rf('3.3')}). Overdag, bij genoeg licht, gaat de fotosynthese veel sneller dan de verbranding. Netto neemt de plant dan koolstofdioxide op en geeft hij zuurstof af. ’s Nachts is er alleen verbranding: netto neemt de plant zuurstof op en geeft hij koolstofdioxide af. Bij schemering zijn fotosynthese en verbranding precies even snel. Dan merk je van buiten geen gaswisseling.</p>`),
  {fig:'dagnacht'},
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: proef met een indicator.</b> In een proef zet je bladeren in buisjes met een indicator die van kleur verandert door koolstofdioxide. Buisje in het licht: koolstofdioxide neemt af. Buisje in het donker: koolstofdioxide neemt toe. Leg bij zo’n vraag altijd uit wélk proces er wint: fotosynthese of verbranding. Een goede proef heeft ook een controlebuisje zonder blad (${Rf('8.2')}).</div>`)],
 voorbeelden:[`<p><b>Kassen in het Westland.</b> Tuinders meten in de kas voortdurend licht, temperatuur en koolstofdioxide. Een computer regelt de lampen, de verwarming en de toevoer van koolstofdioxide (ongeveer 0,1%), zodat er zo weinig mogelijk een beperkende factor is.</p>`],
 verdieping:[`<p>Ongeveer 2,4 miljard jaar geleden zorgden cyanobacteriën voor de eerste zuurstof in de lucht. Daarvoor bestond er geen leven dat zuurstof nodig had (${Rf('1.6')}).</p>`],
 kennen:['Fotosynthese in woorden, met lichtenergie, bladgroen, bladgroenkorrels.','Weg van stoffen: water (wortelharen, houtvaten), koolstofdioxide/zuurstof (huidmondjes), glucose (bastvaten).','Glucose: brandstof, bouwstof (cellulose), reservestof (zetmeel). Joodproef.','Beperkende factor; grafiek lezen.','Gaswisseling dag/nacht verklaren met fotosynthese en verbranding.'],
 vragen:[
  {q:'Examenvraag: in de grafiek loopt de lijn bij hoge lichtsterkte vlak. Wat betekent dat?',g:3,o:[['Licht is niet meer beperkend; een andere factor is beperkend.','Bijvoorbeeld koolstofdioxide.',1],['De plant is dood.','Er is nog steeds fotosynthese.'],['Licht is beperkend.','Dan zou de lijn nog stijgen.']]},
  {q:'Overdag neemt een plant netto koolstofdioxide op. Hoe komt dat?',g:2,o:[['De fotosynthese gaat sneller dan de verbranding.','Er wordt meer CO₂ verbruikt dan gemaakt.',1],['Een plant doet overdag niet aan verbranding.','Verbranding gaat altijd door.'],['Koolstofdioxide is nodig voor de verbranding.','Bij verbranding ontstaat CO₂.']]},
  {q:'Langs welke weg gaat glucose van het blad naar de aardappel?',g:1,o:[['Via de bastvaten','Bastvaten vervoeren suikers.',1],['Via de houtvaten','Die vervoeren water en mineralen omhoog.'],['Via de huidmondjes','Dat zijn openingen voor gassen.']]},
  {q:'Bij schemering is er geen gaswisseling te meten. Waarom?',g:2,o:[['Fotosynthese en verbranding zijn even snel.','Ze heffen elkaar op.',1],['Beide processen staan stil.','De verbranding gaat altijd door.'],['De huidmondjes zijn dicht.','Dat is niet de reden.']]},
  {q:'Welke stof maakt de plant van glucose voor zijn celwanden?',g:0,o:[['Cellulose','Hout is grotendeels cellulose.',1],['Zetmeel','Dat is een reservestof.'],['Eiwit','Daarvoor zijn ook mineralen nodig, en het is geen celwandstof.']]},
  {q:'Een tuinder verhoogt het koolstofdioxide in de kas, maar het is bewolkt. Wat verwacht je?',g:3,st:'sv',o:[['Weinig effect: licht is dan waarschijnlijk de beperkende factor.','Eerst de beperkende factor oplossen.',1],['De fotosynthese verdubbelt.','Alleen als CO₂ beperkend was.'],['De planten gaan dood.','Zo veel CO₂ gebruikt een tuinder niet.']]},
  {q:'In een proef staat een buisje met blad in het licht en een buisje met blad in het donker. Waarvoor dient een derde buisje zonder blad?',g:3,st:'v',o:[['Als controle: zo zie je dat de verandering door het blad komt.','Een controlegroep sluit andere oorzaken uit.',1],['Om meer koolstofdioxide te maken.','Een leeg buisje maakt niets.'],['Dat is niet nodig.','Zonder controle is de conclusie onbetrouwbaar.']]}]},

/* ---------- C: havo/vwo, leerjaar 5 (examenstof) ---------- */
C:{min:40,
 voorkennis:`<p>Je kent fotosynthese uit de onderbouw: water + koolstofdioxide → glucose + zuurstof, met lichtenergie. In de bovenbouw kijk je naar de reactievergelijking, de bouw van het blad, de gaswisseling, beperkende factoren en het compensatiepunt. Je weet uit ${Rf('2.1')} dat de bladgroenkorrel (chloroplast) een organel is met een dubbel membraan.</p>`,
 doelen:['Je kunt fotosynthese beschrijven met de reactievergelijking en uitleggen dat het een vorm van koolstofassimilatie is.','Je kunt de bouw van een blad en een bladgroenkorrel in verband brengen met hun functie bij fotosynthese.','Je kunt in hoofdlijnen de lichtreacties en de lichtonafhankelijke reacties (Calvincyclus) beschrijven.','Je kunt met beperkende factoren en het compensatiepunt de netto fotosynthese verklaren en grafieken interpreteren.'],
 waarom:`<p>Van Helmont dacht dat zijn wilg van water was gemaakt. Pas 150 jaar later toonden Ingenhousz en anderen aan dat planten koolstofdioxide uit de lucht vastleggen en dat daar licht voor nodig is. Nu kun je een kas zo instellen dat er bijna geen beperkende factor meer is. Fotosynthese is het begin van vrijwel elke voedselketen en van de koolstofkringloop (${Rf('7.3')}).</p>`,
 uitleg:[
  `<h2>De reactievergelijking</h2>`,
  St('e',`<p>${Bg('fotosynthese')}: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂, met ${Bg('lichtenergie')} en ${Bg('bladgroen')}. Het is een vorm van ${Bg('koolstofassimilatie')}: anorganisch koolstof (CO₂) wordt omgezet in organische stof (glucose). Planten zijn daardoor ${Bg('autotroof')} (${Rf('3.1')}).</p>`),
  St('sv',`<p>De reactievergelijking van ${Bg('fotosynthese')} is:</p><p><b>6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂</b> (met ${Bg('lichtenergie')}, in ${Bg('bladgroenkorrels','bladgroenkorrel')})</p><p>Fotosynthese is een vorm van ${Bg('koolstofassimilatie')}: koolstof uit een anorganische stof (CO₂) wordt vastgelegd in een organische stof (glucose). Organismen die dat kunnen, zijn ${Bg('autotroof')} (${Rf('3.1')}). De lichtenergie wordt vastgelegd als chemische energie in glucose. Glucose is het beginpunt voor de ${Bg('voortgezette assimilatie')}: de plant maakt er zetmeel, cellulose, vetten en, met nitraat en andere ${Bg('mineralen','mineraal')}, aminozuren en eiwitten van (${Rf('3.5')}).</p>`),
  `<h2>Het blad als fotosynthesefabriek</h2>`,
  St('e',`<p>Een blad is plat (groot oppervlak voor licht). In het ${Bg('palissadeparenchym')} liggen de meeste bladgroenkorrels. Het ${Bg('sponsparenchym')} heeft veel holten voor gaswisseling. ${Bg('huidmondjes','huidmondje')} met ${Bg('sluitcellen','sluitcel')} regelen de uitwisseling van CO₂, O₂ en waterdamp. ${Bg('Vaatbundels','vaatbundel')} voeren water aan (hout) en suikers af (bast).</p>`),
  St('sv',`<p>De bouw van een blad past bij zijn functie (vorm-functie, ${Rf('2.3')}):</p><ul><li><b>Plat en dun</b>: groot oppervlak om licht op te vangen, korte afstand voor diffusie van gassen.</li><li><b>Opperhuid met waslaag (cuticula)</b>: doorzichtig en waterdicht, dus licht komt erdoor en het blad droogt niet uit.</li><li><b>${Bg('palissadeparenchym')}</b>: langwerpige cellen vlak onder de bovenkant, vol bladgroenkorrels. Hier gebeurt de meeste fotosynthese.</li><li><b>${Bg('sponsparenchym')}</b>: losse cellen met grote holten met lucht. CO₂ diffundeert van de huidmondjes door deze holten naar de cellen.</li><li><b>${Bg('huidmondjes','huidmondje')}</b>: twee ${Bg('sluitcellen','sluitcel')} openen en sluiten de opening. Open: CO₂ in, O₂ en waterdamp uit. Dicht: water sparen, maar ook minder CO₂.</li><li><b>${Bg('vaatbundels','vaatbundel')}</b> (nerven): houtvaten voeren water en mineralen aan, bastvaten voeren suikers (vooral sacharose) af.</li></ul>`),
  {fig:'blad'},
  `<h2>Twee fasen in de bladgroenkorrel</h2>`,
  St('e',`<p>In de ${Bg('thylakoïden','thylakoïd')} vinden de ${Bg('lichtreacties')} plaats: lichtenergie splitst water, er komt O₂ vrij en er ontstaan ATP en NADPH. In het ${Bg('stroma')} gebruikt de ${Bg('Calvincyclus')} die ATP en NADPH om CO₂ vast te leggen in suikers.</p>`),
  St('sv',`<p>Fotosynthese verloopt in twee gekoppelde fasen:</p><ol><li><b>${Bg('lichtreacties')}</b> in de membranen van de ${Bg('thylakoïden','thylakoïd')} (platte zakjes, gestapeld tot grana). Bladgroen vangt lichtenergie op. Daarmee wordt water gesplitst: er komt <b>zuurstof</b> vrij, en de energie wordt vastgelegd in de energiedragers ${Bg('ATP')} en ${Bg('NADPH')}.</li><li><b>Lichtonafhankelijke reacties (${Bg('Calvincyclus')})</b> in het ${Bg('stroma')}, de vloeistof rond de thylakoïden. Hier wordt CO₂ vastgelegd (door het enzym rubisco) en met de energie van ATP en NADPH omgezet in suikers. Daaruit maakt de cel glucose.</li></ol><p>De zuurstof komt dus uit <b>water</b>, niet uit CO₂. De koolstof en de meeste zuurstofatomen in glucose komen uit CO₂. De Calvincyclus heet ook wel ‘donkerreactie’, maar hij draait in werkelijkheid vooral overdag, omdat hij ATP en NADPH uit de lichtreacties nodig heeft. ${Rf('3.6')} gaat hier dieper op in (vwo).</p>`),
  {fig:'chloroplast'},
  `<h2>Beperkende factoren en compensatiepunt</h2>`,
  St('e',`<p>${Bg('Bruto fotosynthese','bruto fotosynthese')} = alle CO₂ die wordt vastgelegd. ${Bg('Netto fotosynthese','netto fotosynthese')} = bruto fotosynthese min verbranding. Bij het ${Bg('compensatiepunt')} is de netto fotosynthese nul. De factor die het meest tekortschiet, is de ${Bg('beperkende factor')}.</p>`),
  St('sv',`<p>Wat je meet aan een plant (CO₂-opname of O₂-afgifte), is de ${Bg('netto fotosynthese','netto fotosynthese')}: de ${Bg('bruto fotosynthese')} min wat de plant tegelijk verbruikt bij verbranding (${Rf('3.3')}).</p><ul><li>In het donker is de netto fotosynthese <b>negatief</b>: de plant geeft CO₂ af.</li><li>Bij een bepaalde lichtsterkte zijn fotosynthese en verbranding even snel: het ${Bg('compensatiepunt')}. Netto is er geen gaswisseling.</li><li>Boven het compensatiepunt neemt de plant netto CO₂ op en groeit hij.</li></ul><p>Bij meer licht stijgt de lijn, tot een andere factor beperkend wordt (${Bg('beperkende factor')}: CO₂, temperatuur, water, mineralen). ${Bg('Schaduwplanten','schaduwplant')} (zoals varens op de bosbodem) hebben een laag compensatiepunt: hun verbranding is laag, dus ze groeien al bij weinig licht. ${Bg('Zonplanten','zonplant')} hebben een hoger compensatiepunt, maar halen bij veel licht een hogere fotosynthese.</p>`),
  {fig:'factoren'},
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: grafieken met twee lijnen.</b> Twee lijnen (bijvoorbeeld 0,04% en 0,1% CO₂) lopen bij weinig licht samen: daar is licht beperkend en maakt CO₂ niet uit. Waar ze uit elkaar gaan, wordt CO₂ beperkend. Noem in je antwoord altijd welke factor beperkend is en waaraan je dat in de grafiek ziet. Let op of de y-as bruto of netto fotosynthese geeft: alleen netto kan onder nul komen.</div>`),
  {v:1,html:`<div class="lr-box lr-vwo"><h3>Vwo: waar komt de zuurstof vandaan?</h3><p>In 1941 gaven Ruben en Kamen algen water waarin de zuurstofatomen van een zwaardere isotoop waren (¹⁸O). De zuurstof die vrijkwam, bevatte die zware isotoop. Gaven ze ¹⁸O juist in CO₂, dan kwam het niet terug in het O₂. Conclusie: het vrijkomende zuurstofgas komt uit water. Daarom schrijven biologen de vergelijking soms als 6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O. Zo zie je dat alle 12 zuurstofatomen van het O₂ uit water komen. Ook C4- en CAM-planten (maïs, cactussen) hebben aanpassingen om bij hitte en droogte toch CO₂ vast te leggen. Meer in ${Rf('3.6')}.</p></div>`}],
 voorbeelden:[`<p><b>Glastuinbouw.</b> In moderne kassen is de CO₂-concentratie 0,08–0,1%. LED-lampen geven vooral rood en blauw licht, precies de kleuren die bladgroen het best opvangt. De temperatuur wordt overdag hoger gehouden dan ’s nachts: ’s nachts is er alleen verbranding, en een lagere temperatuur beperkt het verlies van suikers.</p>`,
  St('sv',`<p><b>Bosbodem in het voorjaar.</b> Bosanemonen bloeien in maart en april, voordat de bomen hun bladeren krijgen. Dan valt er nog veel licht op de bodem. Zodra het bladerdak dicht is, komt de lichtsterkte op de bosbodem onder hun compensatiepunt. Ze hebben dan al genoeg zetmeel opgeslagen in hun wortelstok.</p>`)],
 verdieping:[`<p>Van al het zonlicht dat op een blad valt, wordt maar 1 tot 2% vastgelegd in suikers. Een deel wordt teruggekaatst of doorgelaten, een deel heeft de verkeerde golflengte, en bij elke stap in de lichtreacties en de Calvincyclus gaat energie verloren als warmte. Onderzoekers proberen het enzym rubisco efficiënter te maken. Rubisco is waarschijnlijk het meest voorkomende eiwit op aarde, maar het werkt traag en bindt soms O₂ in plaats van CO₂ (fotorespiratie).</p>`],
 kennen:['6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂; koolstofassimilatie; autotroof; voortgezette assimilatie.','Bladbouw: opperhuid, palissade- en sponsparenchym, huidmondjes met sluitcellen, vaatbundels; relatie met functie.','Lichtreacties (thylakoïden: water gesplitst, O₂, ATP, NADPH) en Calvincyclus (stroma: CO₂-fixatie, suikers).','Bruto en netto fotosynthese, compensatiepunt, beperkende factoren, zon- en schaduwplanten.'],
 begr:{
  'koolstofassimilatie':'Vastleggen van koolstof uit CO₂ in organische stoffen, bijvoorbeeld door fotosynthese.',
  'voortgezette assimilatie':'Het maken van andere organische stoffen (zetmeel, cellulose, vetten, eiwitten) uit glucose, met energie uit ATP.',
  'palissadeparenchym':'Laag langwerpige cellen onder de bovenste opperhuid van een blad, met veel bladgroenkorrels.',
  'sponsparenchym':'Losse bladcellen met grote luchtholten; voor de gaswisseling in het blad.',
  'sluitcel':'Een van de twee boonvormige cellen rond een huidmondje; ze openen en sluiten het huidmondje.',
  'vaatbundel':'Bundel van houtvaten en bastvaten; in een blad zichtbaar als nerf.',
  'thylakoïd':'Plat membraanzakje in een bladgroenkorrel met bladgroen; hier vinden de lichtreacties plaats. Gestapeld vormen ze grana.',
  'stroma':'Vloeistof in de bladgroenkorrel rond de thylakoïden; hier vindt de Calvincyclus plaats.',
  'lichtreacties':'Eerste fase van fotosynthese, in de thylakoïden: met lichtenergie wordt water gesplitst; er ontstaan O₂, ATP en NADPH.',
  'Calvincyclus':'Tweede fase van fotosynthese, in het stroma: CO₂ wordt vastgelegd en met ATP en NADPH omgezet in suikers. Ook wel lichtonafhankelijke reacties.',
  'ATP':'Adenosinetrifosfaat: energiedrager in alle cellen. Bij het afsplitsen van een fosfaatgroep komt energie vrij (zie 3.5).',
  'NADPH':'Energierijke drager van waterstof (elektronen) uit de lichtreacties; nodig in de Calvincyclus.',
  'bruto fotosynthese':'Totale hoeveelheid CO₂ die een plant vastlegt (of O₂ die hij maakt) per tijdseenheid.',
  'netto fotosynthese':'Bruto fotosynthese min de verbranding. Is wat je meet aan gaswisseling.',
  'compensatiepunt':'Lichtsterkte waarbij fotosynthese en verbranding even snel gaan; netto geen gaswisseling.',
  'opperhuid':'Buitenste cellaag van een blad, met een waslaag (cuticula) die het blad tegen uitdrogen beschermt.',
  'schaduwplant':'Plant met een laag compensatiepunt; groeit goed bij weinig licht.',
  'zonplant':'Plant met een hoger compensatiepunt en een hoge maximale fotosynthese bij veel licht.'},
 vragen:[
  {q:'Waarom is fotosynthese een vorm van koolstofassimilatie?',g:0,o:[['Koolstof uit CO₂ (anorganisch) wordt vastgelegd in glucose (organisch).','Assimilatie = opbouw van organische stof.',1],['Omdat er koolstofdioxide ontstaat.','CO₂ wordt juist gebruikt.'],['Omdat glucose wordt afgebroken.','Afbraak is dissimilatie.']]},
  {q:'Welke bladlaag bevat de meeste bladgroenkorrels?',g:1,o:[['Palissadeparenchym','Langwerpige cellen vlak onder de bovenkant.',1],['Sponsparenchym','Daar zitten minder bladgroenkorrels en veel luchtholten.'],['Opperhuid','De opperhuidcellen (behalve sluitcellen) hebben vrijwel geen bladgroenkorrels.']]},
  {q:'Waar komt het O₂ vandaan dat bij fotosynthese vrijkomt?',g:2,o:[['Uit water, gesplitst in de lichtreacties','Dat toonden isotopenproeven aan.',1],['Uit CO₂','De zuurstofatomen uit CO₂ komen in glucose en water.'],['Uit glucose','Glucose wordt gemaakt, niet afgebroken.']]},
  {q:'Wat levert de lichtreactie aan de Calvincyclus?',g:2,o:[['ATP en NADPH','Energie en waterstof voor het vastleggen van CO₂.',1],['Glucose en zuurstof','Glucose ontstaat juist in de Calvincyclus; O₂ gaat naar buiten.'],['CO₂ en water','CO₂ komt van buiten, via de huidmondjes.']]},
  {q:'Een plant staat precies bij zijn compensatiepunt. Wat meet je?',g:3,o:[['Geen netto opname of afgifte van CO₂','Fotosynthese = verbranding.',1],['Geen fotosynthese','Er is wel fotosynthese, maar die is even groot als de verbranding.'],['Maximale groei','Netto groeit de plant niet.']]},
  {q:'Twee lijnen (0,04% en 0,1% CO₂) vallen bij lage lichtsterkte samen. Wat concludeer je?',g:3,o:[['Bij lage lichtsterkte is licht de beperkende factor.','Extra CO₂ helpt dan niet.',1],['CO₂ is daar beperkend.','Dan zouden de lijnen verschillen.'],['De temperatuur is daar beperkend.','Daarover zegt deze grafiek niets.']]},
  {q:'Waarom kan een varen op de bosbodem groeien, en een maïsplant daar niet?',g:3,st:'sv',o:[['De varen heeft een laag compensatiepunt; bij weinig licht houdt hij netto nog suikers over.','Schaduwplant tegenover zonplant.',1],['De varen doet niet aan verbranding.','Elke plant verbrandt.'],['De varen gebruikt geen licht.','Ook een varen doet aan fotosynthese.']]},
  {q:'Waarom houden tuinders de kas ’s nachts koeler dan overdag?',g:3,st:'v',o:[['’s Nachts is er alleen verbranding; bij lagere temperatuur gaan minder suikers verloren.','Netto blijft er meer over.',1],['Fotosynthese gaat ’s nachts beter bij kou.','’s Nachts is er geen fotosynthese.'],['Om stookkosten te sparen; voor de plant maakt het niets uit.','Het maakt voor de suikerbalans wel uit.']]}]}
};

/* ---------- uitlegtekeningen 3.2 ---------- */
const zon=(x,y,r)=>`<g transform="translate(${x} ${y})"><g stroke="#f2bf55" stroke-width="4" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `<path d="M${(r+8)*c} ${(r+8)*s}L${(r+20)*c} ${(r+20)*s}"/>`}).join('')}</g><circle r="${r}" fill="#f2bf55"/></g>`;
const mk=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const blad=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C20 -22 60 -24 90 0C60 24 20 22 0 0Z" fill="#4fae58" stroke="#2f7a37" stroke-width="2"/><path d="M0 0H86" stroke="#2f7a37" stroke-width="2"/></g>`;
const wilg=s=>`<g transform="scale(${s})"><path d="M-6 0C-6 -40 -4 -70 0 -90M6 0C6 -40 4 -70 0 -90" stroke="#7a5233" stroke-width="8" fill="#7a5233"/><g fill="none" stroke="#6cbf5a" stroke-width="3">${[-50,-30,-10,10,30,50].map(d=>`<path d="M0 -90C${d} -110 ${d*1.4} -80 ${d*1.5} -30"/>`).join('')}</g><ellipse cx="0" cy="-95" rx="40" ry="22" fill="#4fae58"/></g>`;
const pot=(x,y)=>`<path d="M${x-60} ${y}H${x+60}L${x+48} ${y+90}H${x-48}Z" fill="#b5653a" stroke="#7a3e20" stroke-width="3"/><rect x="${x-66}" y="${y-10}" width="132" height="16" rx="4" fill="#c97a4a"/><path d="M${x-56} ${y+4}H${x+56}" stroke="#5a3d24" stroke-width="6"/>`;
Object.assign(LP['3.2'].fig,{
wilg:{titel:'De proef van Van Helmont (rond 1640)',vb:'0 0 1000 330',
 bij:'Na vijf jaar alleen water was de wilg ruim 74 kilo zwaarder, terwijl de aarde maar 57 gram lichter was. De massa kwam vooral uit koolstofdioxide uit de lucht (en water), vastgelegd door fotosynthese.',
 svg:`<defs>${mk('pw32','#2fd0c8')}</defs>
 ${pot(220,210)}<g transform="translate(220 210)">${wilg(.45)}</g>
 ${pot(720,210)}<g transform="translate(720 210)">${wilg(1.15)}</g>
 <path d="M340 180H580" stroke="#2fd0c8" stroke-width="3" marker-end="url(#pw32)"/><text class="t1" text-anchor="middle" x="460" y="168">5 jaar alleen water</text>
 <g class="t2" text-anchor="middle"><text x="220" y="325">wilg 2,3 kg · aarde 90,7 kg</text><text x="720" y="325">wilg 76,8 kg · aarde 90,6 kg</text></g>
 <g fill="#5aa8e0"><path d="M470 210c-6 10 -10 16 -10 22a10 10 0 0 0 20 0c0 -6 -4 -12 -10 -22z"/></g>
 <g class="t3"><text x="830" y="60">CO₂ uit de lucht</text></g><path d="M880 70L790 110" stroke="#9db0c2" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#pw32)"/>`,
 labels:[{t:'koolstofdioxide',x:800,y:106,lx:860,ly:150,r:1}]},
plant:{titel:'Fotosynthese: wat gaat de plant in en uit?',vb:'0 0 1000 440',w3d:'fotosynthese',
 alleen:{oA:['A','B'],oB:['A2','B2','C']},
 bij:'Licht valt op het blad. Water komt via de wortels en houtvaten naar het blad, koolstofdioxide via de huidmondjes. In de bladgroenkorrels ontstaan glucose en zuurstof. Zuurstof gaat via de huidmondjes naar buiten; glucose wordt in de plant vervoerd en bijvoorbeeld als zetmeel opgeslagen. Met de 3D-knop zie je fotosynthese in de bladgroenkorrel.',
 svg:`<defs>${mk('pp32','#e8f0f6')}${mk('pb32','#5aa8e0')}${mk('pg32','#9db0c2')}${mk('po32','#2fd0c8')}</defs>
 ${zon(90,70,34)}<g stroke="#f2bf55" stroke-width="3" stroke-dasharray="8 6"><path d="M130 95L330 128"/><path d="M125 115L395 150"/></g>
 <rect x="0" y="330" width="1000" height="110" fill="#5a3d24"/><path d="M0 330H1000" stroke="#4f9a4a" stroke-width="6"/>
 <path d="M480 330V110" stroke="#3f8a45" stroke-width="10"/><path d="M480 330V110" stroke="#5aa8e0" stroke-width="3" stroke-dasharray="10 8" class="oB"/>
 ${blad(480,170,2.2,-160)}${blad(480,230,2.2,-20)}${blad(480,120,1.6,-110)}
 <g stroke="#c9a37a" stroke-width="5" fill="none"><path d="M480 330C470 360 440 380 420 420M480 330C490 370 520 390 560 410M480 330V430"/></g>
 <ellipse cx="610" cy="390" rx="36" ry="26" fill="#d9b77a" stroke="#a8844a" stroke-width="3"/><path d="M500 340C540 350 570 360 590 370" stroke="#c9a37a" stroke-width="4" fill="none"/>
 <g stroke="#5aa8e0" stroke-width="3" fill="none" marker-end="url(#pb32)"><path d="M420 425C430 395 460 370 476 345"/></g>
 <g stroke="#9db0c2" stroke-width="3" marker-end="url(#pg32)"><path d="M830 262L665 200"/></g><text class="t3" x="838" y="268">koolstofdioxide in</text>
 <g stroke="#2fd0c8" stroke-width="3" marker-end="url(#po32)"><path d="M660 178L830 128"/></g><text class="t3" x="838" y="128">zuurstof uit</text>
 <g class="t2"><text x="640" y="430">opslag: zetmeel</text><text x="250" y="395">water uit de bodem</text></g>`,
 labels:[
  {t:'lichtenergie',x:200,y:130,lx:60,ly:200,r:1},
  {t:'bladgroenkorrel',x:570,y:198,lx:700,ly:300,r:1},
  {t:'huidmondje',x:645,y:190,lx:860,ly:200,r:1},
  {t:'houtvat',x:480,y:300,lx:300,ly:300,r:1,v:['A2','B2','C']},
  {t:'water',x:440,y:395,lx:250,ly:350,r:1,v:['A','B']},
  {t:'zetmeel',x:610,y:390,lx:760,ly:380,r:1}]},
joodproef:{titel:'Zetmeel aantonen: de proef met aluminiumfolie',vb:'0 0 1000 300',
 bij:'Links: een blad waarvan een deel een dag met folie is afgedekt. Rechts: hetzelfde blad na uitkoken in alcohol en joodoplossing. Waar licht kwam, is zetmeel gemaakt (blauwzwart). Onder de folie niet (bruingeel).',
 svg:`<defs>${mk('pj32','#2fd0c8')}</defs>
 <g transform="translate(120 150)"><path d="M0 0C40 -90 220 -90 280 0C220 90 40 90 0 0Z" fill="#4fae58" stroke="#2f7a37" stroke-width="3"/><path d="M0 0H272" stroke="#2f7a37" stroke-width="3"/><rect x="110" y="-70" width="70" height="140" fill="#c9d0d6" stroke="#8a949c" stroke-width="2" opacity=".95"/></g>
 <path d="M440 150H540" stroke="#2fd0c8" stroke-width="3" marker-end="url(#pj32)"/><text class="t2" text-anchor="middle" x="490" y="135">alcohol + jood</text>
 <g transform="translate(600 150)"><path d="M0 0C40 -90 220 -90 280 0C220 90 40 90 0 0Z" fill="#1d2440" stroke="#0c1020" stroke-width="3"/><clipPath id="cj32"><path d="M0 0C40 -90 220 -90 280 0C220 90 40 90 0 0Z"/></clipPath><rect x="110" y="-80" width="70" height="160" fill="#c9a24a" clip-path="url(#cj32)"/><path d="M0 0H272" stroke="#0c1020" stroke-width="3"/></g>
 <g class="t2" text-anchor="middle"><text x="260" y="270">deel onder folie: geen licht</text><text x="740" y="270">blauwzwart = zetmeel</text></g>`,
 labels:[{t:'zetmeel',x:660,y:150,lx:620,ly:40,r:1},{t:'joodoplossing',x:490,y:150,lx:430,ly:40,r:1}]},
factoren:{titel:'Beperkende factor: lichtsterkte en koolstofdioxide',vb:'0 0 1000 380',
 alleen:{cC:['C'],cN:['A','B','A2','B2']},
 bij:'Bij weinig licht stijgt de fotosynthese als het lichter wordt: licht is beperkend. Daarna loopt de lijn vlak: nu is koolstofdioxide beperkend. Met meer koolstofdioxide (bovenste lijn) komt het maximum hoger te liggen.',
 svg:`<defs>${mk('ax32','#9db0c2')}</defs>
 <path d="M120 40V330H900" stroke="#9db0c2" stroke-width="2.5" fill="none" marker-end="url(#ax32)"/>
 <g class="cC"><path d="M120 280H900" stroke="#9db0c2" stroke-width="1.5" stroke-dasharray="6 6"/><text class="t2" x="60" y="285">0</text><circle cx="176" cy="280" r="6" fill="#e05555"/></g>
 <path class="cN" d="M120 330C220 250 300 180 420 160S760 150 880 150" stroke="#f2bf55" stroke-width="4" fill="none"/>
 <path class="cN" d="M120 330C240 220 340 120 480 90S760 80 880 80" stroke="#2fd0c8" stroke-width="4" fill="none"/>
 <path class="cC" d="M120 315C220 235 300 180 420 160S760 150 880 150" stroke="#f2bf55" stroke-width="4" fill="none"/>
 <path class="cC" d="M120 315C240 205 340 120 480 90S760 80 880 80" stroke="#2fd0c8" stroke-width="4" fill="none"/>
 <g class="t2"><text x="700" y="360">lichtsterkte →</text><text x="0" y="30">fotosynthese</text><text x="0" y="48" class="cN">(snelheid)</text><text x="0" y="48" class="cC">(netto CO₂-opname)</text></g>
 <g class="t3"><text x="900" y="76" text-anchor="end">0,1% CO₂</text><text x="900" y="176" text-anchor="end">0,04% CO₂</text></g>
 <text class="t1" x="170" y="120">licht beperkend</text><path d="M240 130L230 230" stroke="#e8f0f6" stroke-width="1.5"/>
 <text class="t1" x="560" y="200">CO₂ beperkend</text><path d="M620 182L640 156" stroke="#e8f0f6" stroke-width="1.5"/>`,
 labels:[{t:'beperkende factor',x:640,y:152,lx:620,ly:250,r:1},{t:'compensatiepunt',x:176,y:280,lx:250,ly:300,r:1,v:['C']}]},
dagnacht:{titel:'Gaswisseling van een plant: overdag en ’s nachts',vb:'0 0 1000 330',
 bij:'Overdag is de fotosynthese sterker dan de verbranding: de plant neemt netto koolstofdioxide op en geeft zuurstof af. ’s Nachts is er alleen verbranding: de plant neemt zuurstof op en geeft koolstofdioxide af.',
 svg:`<defs>${mk('pd32','#e8f0f6')}</defs><rect x="0" y="0" width="500" height="330" fill="#183a52"/><rect x="500" y="0" width="500" height="330" fill="#0a1420"/>
 ${zon(80,70,28)}<g fill="#e8f0f6"><path d="M920 60a30 30 0 1 0 22 50a24 24 0 1 1 -22 -50z"/></g>
 ${[250,750].map(x=>`<path d="M${x} 300V140" stroke="#3f8a45" stroke-width="8"/>${blad(x,200,1.4,-150)}${blad(x,170,1.4,-30)}`).join('')}
 <g stroke="#e8f0f6" stroke-width="3" marker-end="url(#pd32)"><path d="M90 230H190"/><path d="M310 160H420"/><path d="M590 230H690"/><path d="M810 160H920"/></g>
 <g class="t3"><text x="60" y="220">CO₂ in</text><text x="330" y="150">O₂ uit</text><text x="560" y="220">O₂ in</text><text x="830" y="150">CO₂ uit</text></g>
 <g class="t1" text-anchor="middle"><text x="250" y="30">overdag</text><text x="750" y="30">’s nachts</text></g>
 <g class="t2" text-anchor="middle"><text x="250" y="322">fotosynthese &gt; verbranding</text><text x="750" y="322">alleen verbranding</text></g>`,
 labels:[]},
blad:{titel:'Doorsnede van een blad',vb:'0 0 1000 380',
 bij:'Licht valt van boven in. Het palissadeparenchym zit vol bladgroenkorrels. CO₂ komt via een huidmondje binnen en diffundeert door de luchtholten van het sponsparenchym. De vaatbundel voert water aan en suikers af.',
 svg:`<rect x="60" y="60" width="880" height="22" fill="#cde8c8" stroke="#8fb98a"/><rect x="60" y="300" width="880" height="20" fill="#cde8c8" stroke="#8fb98a"/>
 <path d="M60 56H940" stroke="#e8f0f6" stroke-width="4" opacity=".6"/>
 <g fill="#7fc47a" stroke="#3f8a45" stroke-width="2">${Array.from({length:22},(_,i)=>`<rect x="${64+i*40}" y="86" width="34" height="96" rx="12"/>`).join('')}</g>
 <g fill="#2f7a37">${Array.from({length:22},(_,i)=>[0,1,2,3].map(j=>`<ellipse cx="${72+i*40+(j%2)*16}" cy="${100+j*22}" rx="6" ry="4"/>`).join('')).join('')}</g>
 <g fill="#9ed49f" stroke="#3f8a45" stroke-width="2">${[[100,215],[170,250],[250,212],[330,262],[560,215],[640,255],[720,214],[800,262],[880,220]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="34" ry="22"/>`).join('')}</g>
 <g fill="#2f7a37">${[[100,215],[250,212],[560,215],[720,214],[880,220]].map(([x,y])=>`<ellipse cx="${x-10}" cy="${y}" rx="5" ry="3.5"/><ellipse cx="${x+10}" cy="${y+4}" rx="5" ry="3.5"/>`).join('')}</g>
 <circle cx="450" cy="235" r="48" fill="#d9c27a" stroke="#a8844a" stroke-width="3"/><g fill="#5aa8e0"><circle cx="438" cy="222" r="10"/><circle cx="462" cy="226" r="8"/></g><g fill="#e0a05a"><circle cx="440" cy="256" r="7"/><circle cx="460" cy="254" r="6"/></g>
 <g fill="#7fc47a" stroke="#3f8a45" stroke-width="2"><path d="M612 300C612 286 636 286 636 300C636 314 612 314 612 300Z"/><path d="M644 300C644 286 668 286 668 300C668 314 644 314 644 300Z"/></g>
 <path d="M640 360V300" stroke="#9db0c2" stroke-width="2.5" stroke-dasharray="5 5"/><text class="t2" x="652" y="352">CO₂</text>
 <g stroke="#f2bf55" stroke-width="3" stroke-dasharray="7 6"><path d="M300 0L320 50"/><path d="M700 0L680 50"/></g>`,
 labels:[
  {t:'opperhuid',x:900,y:71,lx:960,ly:30,r:0},
  {t:'palissadeparenchym',x:300,y:150,lx:300,ly:30,r:1},
  {t:'sponsparenchym',x:170,y:250,lx:80,ly:360,r:1},
  {t:'vaatbundel',x:450,y:240,lx:400,ly:360,r:1},
  {t:'huidmondje',x:640,y:300,lx:700,ly:360,r:1},
  {t:'sluitcel',x:656,y:300,lx:820,ly:280,r:1}]},
chloroplast:{titel:'Bladgroenkorrel: lichtreacties en Calvincyclus',vb:'0 0 1000 360',w3d:'bladgroenkorrel',
 bij:'In de thylakoïden vangt bladgroen licht op; water wordt gesplitst, O₂ komt vrij en ATP en NADPH worden gemaakt. In het stroma gebruikt de Calvincyclus ATP en NADPH om CO₂ vast te leggen in suikers. ADP en NADP⁺ gaan terug naar de thylakoïden.',
 svg:`<defs>${mk('pc32','#e8f0f6')}</defs>
 <ellipse cx="500" cy="190" rx="440" ry="150" fill="#2e6b38" stroke="#1d4a26" stroke-width="5"/><ellipse cx="500" cy="190" rx="428" ry="138" fill="#bfe3a8" opacity=".25"/>
 ${[[230,150],[330,230],[230,250]].map(([x,y])=>[0,1,2,3,4].map(i=>`<rect x="${x-50}" y="${y-30+i*13}" width="100" height="11" rx="5" fill="#3f8a45" stroke="#1d4a26" stroke-width="1.5"/>`).join('')).join('')}
 <circle cx="700" cy="190" r="72" fill="none" stroke="#f2bf55" stroke-width="5" stroke-dasharray="14 8"/><text class="t1" text-anchor="middle" x="700" y="186">Calvin-</text><text class="t1" text-anchor="middle" x="700" y="206">cyclus</text>
 <g stroke="#e8f0f6" stroke-width="2.5" marker-end="url(#pc32)" fill="none"><path d="M390 160C460 140 540 140 620 160"/><path d="M620 230C540 250 460 250 390 230"/><path d="M700 40V108"/><path d="M780 210H900"/><path d="M180 60L210 112"/><path d="M180 330L210 280"/><path d="M260 110L270 40"/></g>
 <g class="t3"><text x="440" y="132">ATP + NADPH</text><text x="430" y="272">ADP + NADP⁺</text><text x="710" y="34">CO₂</text><text x="800" y="200">suikers</text><text x="120" y="52">licht</text><text x="140" y="350">H₂O</text><text x="276" y="34">O₂</text></g>`,
 labels:[
  {t:'thylakoïd',x:230,y:150,lx:60,ly:120,r:1},
  {t:'lichtreacties',x:330,y:230,lx:380,ly:330,r:1},
  {t:'stroma',x:560,y:300,lx:600,ly:330,r:1},
  {t:'Calvincyclus',x:700,y:260,lx:820,ly:300,r:1}]}
});
}
