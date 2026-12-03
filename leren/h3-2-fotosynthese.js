/* BioSphere Leren – 3.2 Fotosynthese. Opbouw: zie js/09-leren.js (varianten A, B, A2, B2, C).
   Rode draad: een tomatenkas in het Westland. De kweker regelt licht, koolstofdioxide, water en temperatuur: precies wat de plant nodig heeft.
   Overlap: bladgroenkorrel in 2.1; bouw van het blad (bladmoes, huidmondjes, houtvaten) in 2.3; energie, producent en autotroof in 3.1;
   verbranding in 3.3; enzymen (temperatuur) in 3.4; assimilatie in 3.5; vwo-details (Z-schema, Calvincyclus) in 3.6; wortel en stengel in 4.1. */
{
/* ---------- A: basis/kader, leerjaar 1–2 ---------- */
const uA=[
 `<h2>Een kas vol tomaten</h2>`,
 St('e',`<p>In het Westland staan grote kassen van glas. Daarin groeien tomatenplanten van wel tien meter lang. Een tomatenkweker zorgt dat zijn planten alles krijgen wat ze nodig hebben: veel licht, water, warmte en koolstofdioxide.</p><p>Waarom juist die dingen? Omdat een plant daarmee zijn eigen voedsel maakt. Dat heet ${Bg('fotosynthese')}.</p>`),
 St('sv',`<p>In het Westland, tussen Den Haag en Rotterdam, staan kilometers aan glazen kassen. In één kas hangen duizenden tomatenplanten aan touwen naar boven. Ze groeien elk jaar meer dan tien meter. In de kas hangen lampen, er lopen buizen met warm water en er wordt zelfs extra koolstofdioxide in de lucht geblazen.</p><p>Die kweker doet dat niet zomaar. Hij geeft zijn planten precies wat ze nodig hebben om hun eigen voedsel te maken. Dat proces heet ${Bg('fotosynthese')}: ‘maken met licht’. Een tomatenplant eet niet, en toch wordt hij steeds groter. Waar komt al dat plantenmateriaal vandaan?</p>`),
 `<h2>Wat heeft een plant nodig?</h2>`,
 St('e',`<p>Voor fotosynthese heeft een plant nodig:</p><ul><li><b>licht</b>: de energie komt uit het licht;</li><li><b>water</b>: neemt de plant op met de wortels;</li><li><b>${Bg('koolstofdioxide')}</b>: een gas uit de lucht. Het gaat het blad in door kleine openingen, de ${Bg('huidmondjes','huidmondje')}.</li></ul><p>Fotosynthese gebeurt in de ${Bg('bladgroenkorrels','bladgroenkorrel')} in de cellen van het blad (${Rf('2.1')}). Daarin zit ${Bg('bladgroen')}. Dat vangt het licht op. Daarom zijn bladeren groen.</p>`),
 St('sv',`<p>Een plant heeft voor fotosynthese drie dingen nodig:</p><ul><li><b>Licht.</b> Licht levert de energie (${Rf('3.1')}). In de kas schijnt de zon, en in de winter branden er lampen.</li><li><b>Water.</b> De wortels nemen water op uit de bodem. Via de ${Bg('houtvaten','houtvat')} in de stengel gaat het naar de bladeren.</li><li><b>${Bg('Koolstofdioxide','koolstofdioxide')}.</b> Dit gas zit in de lucht. Het komt het blad binnen door kleine openingen aan de onderkant: de ${Bg('huidmondjes','huidmondje')} (${Rf('2.3')}).</li></ul><p>De fotosynthese vindt plaats in de ${Bg('bladgroenkorrels','bladgroenkorrel')} van de cellen in het blad (${Rf('2.1')}). Daarin zit de groene kleurstof ${Bg('bladgroen')}. Bladgroen vangt licht op en geeft de energie door. Zonder bladgroen geen fotosynthese: de witte delen van een bontgekleurd blad maken geen voedsel.</p>`),
 `<h2>Wat maakt de plant?</h2>`,
 St('e',`<p>Met de energie uit het licht maakt de plant van water en koolstofdioxide een suiker: ${Bg('glucose')}. Daarbij ontstaat ook ${Bg('zuurstof')}. De zuurstof gaat via de huidmondjes naar buiten.</p><div class="lr-ctx"><b>Onthoud:</b> water + koolstofdioxide → glucose + zuurstof<br>(met lichtenergie, in de bladgroenkorrels)</div>`),
 St('sv',`<p>Met de energie uit het licht zet de plant water en koolstofdioxide om in ${Bg('glucose')} (een suiker) en ${Bg('zuurstof')}. In een woordvergelijking:</p><div class="lr-ctx"><b>water + koolstofdioxide → glucose + zuurstof</b><br>Nodig: lichtenergie en bladgroen. Plaats: de bladgroenkorrels.</div><p>De lichtenergie is daarna opgeslagen als chemische energie in de glucose. De zuurstof heeft de plant niet nodig: die gaat door de huidmondjes naar buiten. Bijna alle zuurstof in de lucht die jij inademt, komt van fotosynthese door planten en algen.</p>`),
 {fig:'blad'},
 `<h2>Wat doet de plant met glucose?</h2>`,
 St('e',`<p>Een plant gebruikt glucose:</p><ul><li>als <b>brandstof</b>: voor energie, net als jij (${Rf('3.3')});</li><li>als <b>bouwstof</b>: om te groeien. De plant maakt er onder andere ${Bg('zetmeel')} en ${Bg('cellulose')} van;</li><li>als <b>voorraad</b>: de plant slaat zetmeel op, bijvoorbeeld in een aardappel of in zaden.</li></ul>`),
 St('sv',`<p>Glucose is het begin van alles wat de plant maakt:</p><ul><li><b>Brandstof.</b> Elke plantencel verbrandt een deel van de glucose voor energie, dag en nacht (${Rf('3.3')}).</li><li><b>Bouwstof.</b> Van glucose maakt de plant ${Bg('cellulose')} voor de celwanden. Met zouten uit de bodem (zoals nitraat) maakt hij ook eiwitten, en verder vetten en vitamines. Zo groeit de tomatenplant.</li><li><b>Reservestof.</b> Wat de plant niet direct nodig heeft, maakt hij om tot ${Bg('zetmeel')}. Dat slaat hij op in bladeren, knollen (aardappel), wortels (wortel) of zaden (graan, boon).</li></ul><p>De glucose wordt via de ${Bg('bastvaten','bastvat')} naar alle delen van de plant vervoerd, ook naar de tomaten (${Rf('4.1')}). Daarom smaakt een rijpe tomaat zoet.</p>`),
 `<h2>Proef: maakt een blad zetmeel?</h2>`,
 St('e',`<p>Zetmeel kun je aantonen met ${Bg('joodoplossing')}. Joodoplossing is bruin. Met zetmeel wordt het <b>blauwzwart</b>.</p><p>Plak een stukje aluminiumfolie op een blad van een plant in de zon. Pluk het blad na een dag, haal het bladgroen eruit en doe er joodoplossing op. Het deel dat in het licht zat, wordt blauwzwart. Het deel onder de folie niet. Conclusie: alleen met licht maakt een blad zetmeel.</p>`),
 St('sv',`<p>Met ${Bg('joodoplossing')} kun je zetmeel aantonen: de bruine joodoplossing kleurt <b>blauwzwart</b> als er zetmeel is.</p><p>Een klassieke proef: zet een plant eerst twee dagen in het donker. Hij verbruikt dan zijn zetmeel in de bladeren. Plak daarna op één blad een strook aluminiumfolie en zet de plant een dag in de zon. Pluk het blad, kook het kort in water en daarna in warme alcohol, zodat het bladgroen eruit gaat. Doe er joodoplossing op. Alleen het deel dat licht kreeg, wordt blauwzwart. Conclusie: zonder licht geen fotosynthese, dus geen zetmeel. Het deel onder de folie is de controle: daar is alleen het licht anders.</p>`),
 {fig:'jodium'},
 St('v',`<div class="lr-ctx"><b>Waar komt de massa vandaan?</b> Rond 1640 plantte de Vlaamse onderzoeker Van Helmont een wilgje van 2 kilo in een pot met 90 kilo aarde. Hij gaf alleen water. Na vijf jaar woog de boom 77 kilo, maar de aarde was maar een paar ons lichter. Hij dacht dat de boom van water was gemaakt. Nu weten we: het grootste deel van de droge massa van een plant komt uit de lucht, uit koolstofdioxide.</div>`)
];

LP['3.2']={
fig:{},
begr:{
 'fotosynthese':'Proces in de bladgroenkorrels waarbij een plant met lichtenergie van water en koolstofdioxide glucose en zuurstof maakt.',
 'bladgroenkorrel':'Groen celdeel in plantencellen met bladgroen; hier vindt fotosynthese plaats.',
 'bladgroen':'Groene kleurstof (chlorofyl) in de bladgroenkorrels die licht opvangt.',
 'koolstofdioxide':'Gas in de lucht (CO₂). Grondstof voor fotosynthese; ontstaat bij verbranding.',
 'zuurstof':'Gas (O₂) dat ontstaat bij fotosynthese en nodig is voor verbranding.',
 'glucose':'Suiker (C₆H₁₂O₆) die bij fotosynthese wordt gemaakt. Brandstof en grondstof voor andere stoffen.',
 'zetmeel':'Reservestof van planten, opgebouwd uit veel glucose-eenheden. Aan te tonen met joodoplossing (blauwzwart).',
 'cellulose':'Stof waarvan de celwand van planten is gemaakt, opgebouwd uit glucose-eenheden.',
 'huidmondje':'Opening in de onderste opperhuid van een blad. Hierdoor gaan koolstofdioxide, zuurstof en waterdamp in en uit.',
 'houtvat':'Vat in een plant dat water en zouten van de wortel naar de bladeren vervoert.',
 'bastvat':'Vat in een plant dat opgeloste stoffen zoals suikers van de bladeren naar andere delen vervoert.',
 'joodoplossing':'Bruine vloeistof waarmee je zetmeel aantoont: met zetmeel wordt hij blauwzwart.',
 'lichtenergie':'Energie in licht. Bij fotosynthese omgezet in chemische energie.',
 'chemische energie':'Energie die is opgeslagen in stoffen, zoals in glucose.',
 'beperkende factor':'De factor die op dat moment de snelheid van de fotosynthese beperkt, omdat er het minst van is. Meer van een andere factor helpt dan niet.',
 'lichtintensiteit':'Hoeveel licht er op een plant valt (de sterkte van het licht).',
 'controle':'Deel van een proef waarin je de factor die je onderzoekt niet verandert, om te kunnen vergelijken.'},
A:{min:20,
 doelen:['Je kunt noemen wat een plant nodig heeft voor fotosynthese: licht, water en koolstofdioxide.','Je kunt noemen wat een plant maakt bij fotosynthese: glucose en zuurstof.','Je kunt uitleggen waar fotosynthese plaatsvindt en wat bladgroen doet.','Je kunt noemen wat een plant met glucose doet.','Je kunt uitleggen hoe je met joodoplossing zetmeel aantoont.'],
 waarom:[St('e',`<p>Al je eten komt uiteindelijk van planten. En de zuurstof die je inademt ook. Fotosynthese is dus heel belangrijk, ook voor jou.</p>`),
  St('sv',`<p>Je ontbijt, je lunch en je avondeten: alles begint bij een plant die met licht voedsel maakte. Ook vlees, want een koe eet gras. En elke ademteug zuurstof komt van planten en algen. Zonder fotosynthese geen leven op het land.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Bonte bladeren.</b> Sommige kamerplanten hebben groen-witte bladeren. Alleen de groene delen hebben bladgroen. Daarom groeien bonte planten langzamer dan helemaal groene planten.</p>`,
  St('sv',`<p><b>Gras onder een tegel.</b> Ligt er een tijdje een tegel op het gras, dan wordt het gras eronder geel. Het krijgt geen licht, maakt geen bladgroen meer aan en kan geen fotosynthese doen.</p>`),
  St('sv',`<p><b>Waterplanten.</b> Op een zonnige dag zie je soms kleine belletjes aan waterplanten in een sloot. Dat is zuurstof van de fotosynthese.</p>`)],
 verdieping:[`<p>Ook in zee vindt veel fotosynthese plaats, door piepkleine algen die in het water zweven. Ongeveer de helft van alle zuurstof op aarde komt van die algen.</p>`],
 kennen:['Nodig: licht, water, koolstofdioxide (en bladgroen).','Gevormd: glucose en zuurstof. Water + koolstofdioxide → glucose + zuurstof.','Plaats: bladgroenkorrels in de cellen van het blad; bladgroen vangt licht op.','Koolstofdioxide in en zuurstof uit via de huidmondjes.','Glucose: brandstof, bouwstof (cellulose), voorraad (zetmeel).','Zetmeel aantonen: joodoplossing wordt blauwzwart.'],
 vragen:[
  {q:'Welke stoffen heeft een plant nodig voor fotosynthese?',g:0,o:[['Water en koolstofdioxide','Plus licht als energiebron.',1],['Glucose en zuurstof','Die maakt de plant juist.'],['Zuurstof en water','Zuurstof ontstaat bij fotosynthese.']]},
  {q:'Welk gas komt vrij bij fotosynthese?',g:1,o:[['Zuurstof','Dat gaat via de huidmondjes naar buiten.',1],['Koolstofdioxide','Dat neemt de plant juist op.'],['Waterdamp','Waterdamp komt wel uit het blad, maar ontstaat niet bij fotosynthese.']]},
  {q:'Waar in de plant vindt fotosynthese plaats?',g:2,o:[['In de bladgroenkorrels','Daar zit het bladgroen.',1],['In de wortels','Wortels zitten in het donker en hebben geen bladgroen.'],['In de bloemen','Bloemen zijn voor de voortplanting.']]},
  {q:'Wat doet bladgroen?',g:2,o:[['Het vangt licht op.','Zo komt de energie in de plant.',1],['Het neemt water op.','Dat doen de wortels.'],['Het maakt de plant stevig.','Dat doet onder andere de celwand.']]},
  {q:'Een aardappel zit vol zetmeel. Wat is dat zetmeel voor de plant?',g:3,o:[['Een voorraad','Zetmeel is een reservestof.',1],['Afval','De plant gebruikt het later.'],['Bladgroen','Bladgroen zit in de bladeren.']]},
  {q:'Je doet joodoplossing op een stukje brood. Het wordt blauwzwart. Wat betekent dat?',g:4,o:[['Er zit zetmeel in.','Joodoplossing kleurt blauwzwart met zetmeel.',1],['Er zit glucose in.','Glucose toon je niet met joodoplossing aan.'],['Het brood is beschimmeld.','Schimmel heeft niets met de kleur te maken.']]},
  {q:'Bij de folieproef wordt het deel onder de folie niet blauwzwart. Waarom niet?',g:4,st:'sv',o:[['Daar kwam geen licht, dus geen fotosynthese en geen zetmeel.','Licht is nodig voor fotosynthese.',1],['De folie haalt het zetmeel weg.','De folie houdt alleen licht tegen.'],['Daar zit geen bladgroen.','Er zit wel bladgroen, maar geen licht.']]},
  {q:'Waarom blaast een tomatenkweker extra koolstofdioxide in zijn kas?',g:0,st:'v',o:[['Dan kunnen de planten meer fotosynthese doen en sneller groeien.','Koolstofdioxide is een grondstof.',1],['Om de kas warmer te maken.','Daarvoor gebruikt hij verwarming.'],['Om insecten te doden.','Zo weinig koolstofdioxide schaadt insecten niet.']]}]},

/* ---------- B: gt/havo/vwo, leerjaar 1–2 ---------- */
B:{min:25,
 doelen:['Je kunt de grondstoffen, de producten, de energiebron en de plaats van fotosynthese noemen.','Je kunt de woordvergelijking van fotosynthese geven.','Je kunt de weg van water, koolstofdioxide, zuurstof en glucose door de plant beschrijven.','Je kunt uitleggen wat de plant met glucose maakt.','Je kunt een proef over fotosynthese uitleggen, met controle.','Je kunt uitleggen welke factoren de snelheid van fotosynthese bepalen.'],
 waarom:[St('e',`<p>Fotosynthese is het belangrijkste proces op aarde: het maakt voedsel en zuurstof voor bijna alle organismen.</p>`),
  St('sv',`<p>Elk jaar maken planten en algen samen ruim 100 miljard ton organische stof. Dat is het voedsel van bijna alle andere organismen. Tegelijk halen ze koolstofdioxide uit de lucht en maken ze zuurstof. Fotosynthese is dus ook belangrijk voor het klimaat (${Rf('7.6')}).</p>`)],
 uitleg:[...uA,
  `<h2>Wat bepaalt hoe snel het gaat?</h2>`,
  St('e',`<p>Hoe meer licht, hoe sneller de fotosynthese. Maar ook water, koolstofdioxide en de temperatuur doen mee. Is er van één ding te weinig, dan gaat de fotosynthese langzaam, hoeveel je ook van de rest geeft.</p>`),
  St('sv',`<p>De snelheid van de fotosynthese hangt af van vier factoren: de ${Bg('lichtintensiteit')}, de hoeveelheid koolstofdioxide, de hoeveelheid water en de temperatuur. Bij een lage temperatuur gaat alles in de plant langzaam; bij te hoge temperatuur raakt de plant beschadigd.</p><p>Is er van één factor te weinig, dan bepaalt die factor de snelheid. Dat heet de ${Bg('beperkende factor')}. In de winter is dat meestal het licht: daarom zet de kweker lampen aan. Op een zonnige zomerdag is het vaak koolstofdioxide: daarom blaast hij extra koolstofdioxide de kas in.</p>`),
  St('v',`<div class="lr-ctx"><b>In formules.</b> Scheikundigen schrijven fotosynthese als: 6 CO<sub>2</sub> + 6 H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub>. Zes moleculen koolstofdioxide en zes moleculen water worden één molecuul glucose en zes moleculen zuurstof. Er verdwijnen geen atomen: ze worden alleen anders gerangschikt.</div>`)],
 voorbeelden:[`<p><b>Belletjes tellen.</b> Zet een takje waterpest (een waterplant) in een bekerglas met water, dicht bij een lamp. Er komen zuurstofbelletjes uit het afgeknipte stengeltje. Zet je de lamp verder weg, dan komen er minder belletjes per minuut. Zo kun je meten hoe snel de fotosynthese gaat.</p>`,
  St('sv',`<p><b>Groenten in de winter.</b> Tomaten, paprika’s en komkommers uit Nederlandse kassen zijn er het hele jaar. In de winter kost dat veel energie voor lampen en verwarming. Daarom zoeken kwekers naar zuinige ledlampen met vooral rood en blauw licht: die kleuren gebruikt bladgroen het best.</p>`)],
 verdieping:[`<p>Bladgroen neemt vooral blauw en rood licht op. Groen licht wordt grotendeels teruggekaatst. Daarom zie je bladeren groen. In de herfst wordt het bladgroen afgebroken; dan worden gele en oranje kleurstoffen zichtbaar die er al die tijd al in zaten.</p>`,
  St('v',`<p>Hoe weet je dat de zuurstof uit het water komt en niet uit de koolstofdioxide? In 1941 gaven onderzoekers planten water met ‘gemerkte’ zuurstofatomen. Die gemerkte zuurstof kwam terug in het zuurstofgas dat de planten afgaven. Het zuurstofgas komt dus uit water.</p>`)],
 kennen:['Grondstoffen: water en koolstofdioxide. Producten: glucose en zuurstof. Energie: licht. Plaats: bladgroenkorrels.','Water + koolstofdioxide → glucose + zuurstof.','Water via wortels en houtvaten; gassen via huidmondjes; glucose via bastvaten.','Glucose → cellulose, zetmeel, eiwitten (met zouten), vetten; ook brandstof.','Zetmeelproef met folie en joodoplossing; de controle.',St('sv','Factoren: lichtintensiteit, koolstofdioxide, water, temperatuur; beperkende factor.')],
 vragen:[
  {q:'Welke woordvergelijking is goed?',g:1,o:[['water + koolstofdioxide → glucose + zuurstof','Met lichtenergie, in de bladgroenkorrels.',1],['glucose + zuurstof → water + koolstofdioxide','Dat is verbranding.'],['water + zuurstof → glucose + koolstofdioxide','Zuurstof is een product, geen grondstof.']]},
  {q:'Hoe komt koolstofdioxide in het blad?',g:2,o:[['Via de huidmondjes','Kleine openingen, vooral aan de onderkant van het blad.',1],['Via de houtvaten','Daardoor gaat water.'],['Via de wortels','Wortels nemen water en zouten op.']]},
  {q:'Hoe komt glucose van het blad in een tomaat?',g:2,o:[['Via de bastvaten','Die vervoeren opgeloste suikers.',1],['Via de houtvaten','Houtvaten vervoeren water naar boven.'],['Via de huidmondjes','Daardoor gaan gassen.']]},
  {q:'Waarvoor heeft een plant zouten uit de bodem nodig, zoals nitraat?',g:3,o:[['Om eiwitten te maken','Eiwitten bevatten stikstof; glucose niet.',1],['Om licht op te vangen','Dat doet bladgroen.'],['Als energiebron','De energie komt van licht.']]},
  {q:'Waarom zet je de plant voor de folieproef eerst twee dagen in het donker?',g:4,o:[['Zodat het blad geen zetmeel meer bevat aan het begin.','Anders weet je niet of het zetmeel nieuw is.',1],['Zodat de plant beter groeit.','In het donker groeit een plant juist niet goed.'],['Om het bladgroen weg te halen.','Dat doe je met alcohol.']]},
  {q:'Op een zonnige zomerdag in de kas geeft extra licht geen snellere fotosynthese. Wat is waarschijnlijk de beperkende factor?',g:5,st:'sv',o:[['Koolstofdioxide','Daarom blaast de kweker koolstofdioxide in de kas.',1],['Licht','Meer licht helpt dan niet, dus licht is niet beperkend.'],['Zuurstof','Zuurstof is een product, geen grondstof.']]},
  {q:'Hoeveel moleculen zuurstof ontstaan er bij de vorming van één molecuul glucose?',g:1,st:'v',o:[['6','6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.',1],['1','Tel de zuurstofatomen: er blijven er 12 over.'],['12','12 zuurstofatomen, dus 6 moleculen O₂.']]}]},

/* ---------- A2: basis/kader, leerjaar 3–4 (examenstof) ---------- */
A2:{min:20,
 voorkennis:`<p>In de onderbouw heb je geleerd dat planten met licht hun eigen voedsel maken. Lees de uitleg nog eens. Nieuw is <b>Examen: factoren en proeven</b>.</p>`,
 doelen:['Je kunt de grondstoffen, de producten en de plaats van fotosynthese noemen.','Je kunt de woordvergelijking van fotosynthese geven.','Je kunt uitleggen wat een plant met glucose doet.','Je kunt de factoren noemen die de fotosynthese beïnvloeden.','Je kunt een proef en een grafiek over fotosynthese uitleggen.'],
 uitleg:uA.concat([`<h2>Examen: factoren en proeven</h2>`,
  St('e',`<p>Hoe snel de fotosynthese gaat, hangt af van: <b>licht</b>, <b>koolstofdioxide</b>, <b>water</b> en <b>temperatuur</b>. Meer licht geeft meer fotosynthese, maar niet eindeloos. Op een gegeven moment helpt meer licht niet meer: dan is er te weinig van iets anders.</p>`),
  St('sv',`<p>De snelheid van de fotosynthese hangt af van de ${Bg('lichtintensiteit')}, de hoeveelheid koolstofdioxide, water en de temperatuur. In de grafiek zie je: hoe meer licht, hoe meer fotosynthese. Maar na een tijd loopt de lijn vlak. Meer licht helpt dan niet meer, omdat er te weinig koolstofdioxide is. Die factor heet dan de ${Bg('beperkende factor')}.</p>`),
  {fig:'grafiek'},
  St('sv',`<div class="lr-ctx"><b>Proeven lezen.</b> Bij een proef verander je maar één ding tegelijk. Bij de belletjesproef met waterpest verander je alleen de afstand tot de lamp. Alles verder blijft gelijk: dezelfde plant, hetzelfde water, dezelfde temperatuur. Dan weet je zeker dat het verschil in belletjes door het licht komt.</div>`)]),
 kennen:['Water + koolstofdioxide → glucose + zuurstof (licht, bladgroen, bladgroenkorrels).','Glucose: brandstof, bouwstof, reservestof (zetmeel).','Factoren: licht, koolstofdioxide, water, temperatuur.','Grafiek: meer licht → meer fotosynthese, tot een maximum.','Zetmeel aantonen met joodoplossing; belletjesproef met waterpest.'],
 vragen:[
  {q:'Examenvraag: welke stof is een product van fotosynthese?',g:0,o:[['Zuurstof','Glucose en zuurstof worden gemaakt.',1],['Water','Water is een grondstof.'],['Koolstofdioxide','Koolstofdioxide is een grondstof.']]},
  {q:'Een leerling zet waterpest steeds dichter bij een lamp. Wat ziet hij?',g:4,o:[['Meer zuurstofbelletjes per minuut','Meer licht, snellere fotosynthese.',1],['Minder belletjes','Meer licht geeft juist meer fotosynthese.'],['Geen verschil','Licht is een factor voor fotosynthese.']]},
  {q:'In de grafiek loopt de lijn na een tijd vlak. Wat betekent dat?',g:4,o:[['Meer licht helpt niet meer; iets anders is beperkend.','Bijvoorbeeld koolstofdioxide.',1],['De plant is dood.','Dan zou de lijn naar nul gaan.'],['De plant maakt geen zuurstof meer.','Hij maakt nog steeds evenveel.']]},
  {q:'Waarom verwarmt een kweker zijn kas in de winter?',g:3,o:[['Bij lage temperatuur gaat de fotosynthese langzaam.','Temperatuur is een factor.',1],['Planten hebben warmte nodig als grondstof.','Warmte is geen grondstof.'],['Om de koolstofdioxide weg te halen.','Verwarmen haalt geen koolstofdioxide weg.']]},
  {q:'Wat maakt een plant van glucose om op te slaan?',g:2,o:[['Zetmeel','Reservestof in bijvoorbeeld een aardappel.',1],['Zuurstof','Zuurstof gaat naar buiten.'],['Bladgroen','Bladgroen vangt licht op.']]},
  {q:'Bij de belletjesproef moet de temperatuur van het water gelijk blijven. Waarom?',g:4,st:'sv',o:[['Anders weet je niet of het verschil door licht of door temperatuur komt.','Verander maar één factor tegelijk.',1],['Anders gaan de belletjes kapot.','Belletjes hebben geen last van de temperatuur.'],['Warm water bevat geen zuurstof.','Daar gaat de proef niet om.']]}]},

/* ---------- B2: gt 3–4 (examenstof) ---------- */
B2:{min:25,
 voorkennis:`<p>Je kent fotosynthese uit de onderbouw. Nu ga je ermee redeneren: welke factor is beperkend, wat zie je in een grafiek, en hoe verhouden fotosynthese en verbranding zich over een dag?</p>`,
 doelen:['Je kunt de woordvergelijking van fotosynthese geven met grondstoffen, producten, energiebron en plaats.','Je kunt het transport van stoffen bij fotosynthese beschrijven.','Je kunt uitleggen wat de plant met glucose maakt.','Je kunt het begrip beperkende factor gebruiken bij een grafiek.','Je kunt uitleggen dat een plant dag en nacht verbrandt, maar alleen overdag fotosynthese doet.','Je kunt een proef over fotosynthese beoordelen.'],
 uitleg:[...uA,
  `<h2>Beperkende factoren</h2>`,
  St('e',`<p>De snelheid van fotosynthese hangt af van licht, koolstofdioxide, water en temperatuur. De factor waarvan er het minst is, bepaalt de snelheid: de ${Bg('beperkende factor')}.</p>`),
  St('sv',`<p>De snelheid hangt af van de ${Bg('lichtintensiteit')}, de concentratie koolstofdioxide, water en de temperatuur. Bij weinig licht stijgt de fotosynthese als je meer licht geeft: licht is dan de ${Bg('beperkende factor')}. Bij veel licht loopt de lijn vlak: nu beperkt iets anders, bijvoorbeeld koolstofdioxide. Geef je dan meer koolstofdioxide, dan komt de lijn hoger te liggen.</p><p>Temperatuur werkt anders: fotosynthese gebeurt met ${Bg('enzymen','enzym')} (${Rf('3.4')}). Tot een bepaalde temperatuur gaat het sneller, daarboven werken de enzymen slechter. Tomaten groeien het best rond 20–25 °C.</p>`),
  {fig:'grafiek'},
  `<h2>Fotosynthese en verbranding over een dag</h2>`,
  St('e',`<p>Een plant doet overdag fotosynthese én verbranding. ’s Nachts alleen verbranding. Overdag maakt de plant meer glucose dan hij verbrandt: zo groeit hij.</p>`),
  St('sv',`<p>Een plant doet overdag fotosynthese: hij neemt koolstofdioxide op en geeft zuurstof af. Maar elke plantencel verbrandt ook dag en nacht glucose: daarbij neemt hij zuurstof op en geeft hij koolstofdioxide af (${Rf('3.3')}). Overdag is de fotosynthese veel sneller dan de verbranding, dus geeft de plant netto zuurstof af. ’s Nachts is er alleen verbranding, dus geeft de plant koolstofdioxide af. Over een hele dag maakt een gezonde plant meer glucose dan hij verbrandt. Het verschil gebruikt hij om te groeien.</p>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: grafiek uitleggen.</b> Noem eerst wat er op de assen staat. Beschrijf dan het verloop in stukken (‘eerst stijgt …, daarna blijft … gelijk’). Geef bij elk stuk de oorzaak: welke factor is daar beperkend? Gebruik de woorden uit de vraag.</div>`)],
 voorbeelden:[`<p><b>Kas-klimaatcomputer.</b> In moderne kassen meet een computer elke minuut licht, temperatuur, luchtvochtigheid en koolstofdioxide. Gaat de zon schijnen, dan wordt er extra koolstofdioxide ingeblazen. Zo is er steeds zo weinig mogelijk een beperkende factor.</p>`,
  St('sv',`<p><b>Planten in de slaapkamer?</b> Planten geven ’s nachts koolstofdioxide af. Maar dat is heel weinig, veel minder dan jijzelf uitademt. Gezond of ongezond maakt het niet uit.</p>`)],
 verdieping:[`<p>Bladgroen neemt vooral blauw en rood licht op; groen licht wordt teruggekaatst. Daarom gebruiken kwekers ledlampen met vooral rood en blauw licht. Die zuinige lampen geven bovendien weinig warmte, zodat de kweker de temperatuur apart kan regelen.</p>`],
 kennen:['Water + koolstofdioxide → glucose + zuurstof; licht, bladgroen, bladgroenkorrels.','Transport: water via houtvaten, gassen via huidmondjes, glucose via bastvaten.','Glucose → zetmeel, cellulose, eiwitten (met zouten), vetten; ook brandstof.','Factoren en beperkende factor; grafiek lichtintensiteit en fotosynthese.','Overdag fotosynthese en verbranding, ’s nachts alleen verbranding.','Een proef: één factor veranderen, controle.'],
 vragen:[
  {q:'Examenvraag: in een kas is op een zonnige dag de lichtintensiteit hoog. Extra licht verhoogt de fotosynthese niet. Welke maatregel helpt wel?',g:3,o:[['Extra koolstofdioxide inblazen','Koolstofdioxide is nu waarschijnlijk beperkend.',1],['Extra lampen aanzetten','Licht is niet beperkend.'],['De huidmondjes dichtmaken','Dan komt er juist geen koolstofdioxide in.']]},
  {q:'Welk gas geeft een plant ’s nachts af?',g:4,o:[['Koolstofdioxide','’s Nachts is er alleen verbranding.',1],['Zuurstof','Zuurstof ontstaat alleen bij fotosynthese, met licht.'],['Geen enkel gas','Verbranding gaat dag en nacht door.']]},
  {q:'Waarom gaat de fotosynthese bij 45 °C langzamer dan bij 25 °C?',g:3,o:[['De enzymen werken slechter bij te hoge temperatuur.','Boven het optimum neemt de snelheid af.',1],['Er is bij 45 °C geen licht.','Temperatuur en licht zijn verschillende factoren.'],['Bladgroen smelt.','Bladgroen smelt niet; enzymen raken beschadigd.']]},
  {q:'Een plant groeit. Wat zegt dat over fotosynthese en verbranding over een hele dag?',g:4,o:[['Er wordt meer glucose gemaakt dan verbrand.','Het overschot gaat naar groei.',1],['Er wordt meer glucose verbrand dan gemaakt.','Dan zou de plant inteeren.'],['Ze zijn precies even groot.','Dan groeit de plant niet.']]},
  {q:'Langs welke weg gaat water van de bodem naar een bladgroenkorrel?',g:1,o:[['Wortel → houtvaten → blad → cel','Houtvaten vervoeren water omhoog.',1],['Wortel → bastvaten → blad → cel','Bastvaten vervoeren suikers.'],['Huidmondje → blad → cel','Door de huidmondjes gaan gassen.']]},
  {q:'Een leerling onderzoekt het effect van licht op waterpest. Hij zet buisje 1 bij de lamp in warm water en buisje 2 ver weg in koud water. Wat is er mis?',g:5,st:'sv',o:[['Hij verandert twee factoren tegelijk.','Dan weet je niet waar het verschil door komt.',1],['Hij heeft te weinig buisjes.','Het belangrijkste probleem is iets anders.'],['Waterpest maakt geen zuurstof.','Waterpest doet wel fotosynthese.']]},
  {q:'Grafiek: bij weinig licht liggen de lijnen voor laag en hoog koolstofdioxide op elkaar. Wat is daar de beperkende factor?',g:3,st:'v',o:[['Licht','Meer koolstofdioxide helpt daar niet.',1],['Koolstofdioxide','Dan zou de lijn met hoog koolstofdioxide hoger liggen.'],['Temperatuur','Daar zegt deze grafiek niets over.']]}]},

/* ---------- C: havo/vwo, leerjaar 4+ (examenstof) ---------- */
C:{min:35,
 voorkennis:`<p>Je kent de woordvergelijking en de beperkende factoren uit de onderbouw. Nu kijk je ín de bladgroenkorrel: in twee stappen wordt lichtenergie vastgelegd in glucose. Ook leer je rekenen met bruto en netto fotosynthese.</p>`,
 doelen:['Je kunt de reactievergelijking van fotosynthese geven en uitleggen dat de zuurstof uit water komt.','Je kunt de bouw van een bladgroenkorrel beschrijven en de plaats van de lichtreacties en de Calvincyclus aangeven.','Je kunt in hoofdlijnen uitleggen wat er in de lichtreacties en in de Calvincyclus gebeurt.','Je kunt het absorptiespectrum van bladgroen uitleggen.','Je kunt beperkende factoren, bruto en netto fotosynthese en het compensatiepunt gebruiken bij grafieken.','Je kunt uitleggen dat fotosynthese de basis is van de assimilatie.'],
 waarom:`<p>Kassen in het Westland produceren per vierkante meter tien keer zoveel tomaten als een veld in de open lucht. Dat lukt alleen omdat kwekers precies weten hoe fotosynthese werkt: welk licht, hoeveel koolstofdioxide, welke temperatuur. Diezelfde kennis gebruiken onderzoekers om gewassen te kweken die beter tegen droogte en hitte kunnen.</p>`,
 uitleg:[
  `<h2>De reactie</h2>`,
  St('e',`<p>${Bg('Fotosynthese','fotosynthese')}: 6 CO<sub>2</sub> + 6 H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub>, met lichtenergie, in de ${Bg('bladgroenkorrels','bladgroenkorrel')}. Het zuurstofgas komt uit het water.</p>`),
  St('sv',`<p>${Bg('Fotosynthese','fotosynthese')} legt lichtenergie vast als chemische energie in glucose:</p><div class="lr-ctx"><b>6 CO<sub>2</sub> + 6 H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></b> (lichtenergie, ${Bg('bladgroen')}, in de ${Bg('bladgroenkorrels','bladgroenkorrel')})</div><p>Proeven met gemerkte zuurstofatomen (<sup>18</sup>O) lieten zien dat het O<sub>2</sub> uit het <b>water</b> komt. De zuurstofatomen uit CO<sub>2</sub> komen terecht in glucose en in nieuw water. Het proces bestaat uit twee gekoppelde delen: de ${Bg('lichtreacties','lichtreactie')} en de ${Bg('Calvincyclus')}.</p>`),
  `<h2>In de bladgroenkorrel</h2>`,
  St('e',`<p>Een bladgroenkorrel heeft twee membranen. Binnenin liggen platte blaasjes, de ${Bg('thylakoïden','thylakoïde')}, vaak gestapeld tot ${Bg('grana','granum')}. In hun membraan zit het bladgroen. Daaromheen ligt de vloeistof ${Bg('stroma')}.</p>`),
  St('sv',`<p>Een bladgroenkorrel (${Rf('2.5')}) is omgeven door twee membranen. Binnenin ligt een stelsel van platte membraanblaasjes: de ${Bg('thylakoïden','thylakoïde')}, op veel plekken opgestapeld tot ${Bg('grana','granum')} (enkelvoud granum). In het thylakoïdmembraan zitten de bladgroenmoleculen (chlorofyl) en de eiwitten van de lichtreacties. De ruimte rondom de thylakoïden is gevuld met ${Bg('stroma')}: een vloeistof met de enzymen van de Calvincyclus, en met eigen DNA en ribosomen.</p>`),
  {fig:'chloroplast'},
  `<h2>Stap 1: de lichtreacties</h2>`,
  St('e',`<p>In het thylakoïdmembraan vangt bladgroen licht op. Met die energie wordt water gesplitst: er komt O<sub>2</sub> vrij. De energie wordt opgeslagen in ${Bg('ATP')} en ${Bg('NADPH')}.</p>`),
  St('sv',`<p>Bladgroen in het thylakoïdmembraan absorbeert licht. De energie maakt elektronen ‘aangeslagen’; ze worden doorgegeven langs een keten van eiwitten. De elektronen die bladgroen kwijtraakt, worden aangevuld uit <b>water</b>. Water wordt daarbij gesplitst: 2 H<sub>2</sub>O → O<sub>2</sub> + 4 H<sup>+</sup> + 4 e<sup>−</sup>. Het O<sub>2</sub> is een afvalproduct en verlaat het blad.</p><p>De energie van de elektronen wordt vastgelegd in twee stoffen: ${Bg('ATP')} (de energiedrager van de cel, ${Rf('3.5')}) en ${Bg('NADPH')} (een drager van waterstof en elektronen). Die twee gaan naar het stroma. De lichtreacties hebben dus licht nodig; ze leveren O<sub>2</sub>, ATP en NADPH.</p>`),
  `<h2>Stap 2: de Calvincyclus</h2>`,
  St('e',`<p>In het stroma wordt CO<sub>2</sub> vastgelegd. Met de energie van ATP en NADPH wordt er een suiker van gemaakt. Daarvan maakt de plant glucose.</p>`),
  St('sv',`<p>In het stroma wordt CO<sub>2</sub> vastgelegd aan een stof met vijf koolstofatomen. Het enzym dat dat doet heet ${Bg('rubisco')}: misschien het meest voorkomende eiwit op aarde. Met de energie uit ATP en het waterstof uit NADPH wordt er een suiker met drie koolstofatomen van gemaakt (triosefosfaat). Een deel daarvan wordt glucose; de rest wordt gebruikt om de stof met vijf koolstofatomen opnieuw te maken, zodat de cyclus kan doorgaan. Voor één glucosemolecuul draait de cyclus zes keer: zes CO<sub>2</sub> erin.</p><p>De Calvincyclus heeft zelf geen licht nodig, maar wel de ATP en NADPH uit de lichtreacties. In het donker stopt hij daarom ook snel.</p>`),
  {v:1,html:`<div class="lr-box lr-vwo"><h3>Vwo: verder in detail</h3><p>Hoe de elektronenoverdracht precies verloopt (fotosysteem II en I, het Z-schema), hoe ATP-synthase werkt en hoe de Calvincyclus stap voor stap loopt, lees je in ${Rf('3.6')}.</p></div>`},
  `<h2>Welk licht gebruikt een plant?</h2>`,
  St('e',`<p>Bladgroen neemt vooral blauw en rood licht op. Groen licht wordt teruggekaatst: daarom zijn bladeren groen. Dit zie je in het ${Bg('absorptiespectrum')}.</p>`),
  St('sv',`<p>Wit licht bestaat uit alle kleuren (golflengtes van ongeveer 400 tot 700 nm). Het ${Bg('absorptiespectrum')} van bladgroen laat zien hoeveel licht van elke golflengte wordt opgenomen: veel blauw (rond 430 nm) en rood (rond 660 nm), weinig groen. Groen licht wordt teruggekaatst of doorgelaten; daarom zien bladeren groen. Hulpkleurstoffen zoals carotenoïden (geel, oranje) vangen extra blauwgroen licht op en geven de energie door. Het ${Bg('werkingsspectrum')} – hoe snel de fotosynthese gaat bij elke golflengte – lijkt daardoor sterk op het absorptiespectrum.</p>`),
  {fig:'spectrum'},
  `<h2>Beperkende factoren, bruto en netto</h2>`,
  St('e',`<p>De snelheid hangt af van licht, CO<sub>2</sub>, temperatuur en water. De ${Bg('beperkende factor')} bepaalt de snelheid. ${Bg('Bruto fotosynthese','bruto fotosynthese')} is alles wat wordt gemaakt; ${Bg('netto fotosynthese','netto fotosynthese')} is bruto min wat de plant zelf verbrandt. Bij het ${Bg('compensatiepunt')} is netto nul.</p>`),
  St('sv',`<p>De snelheid hangt af van de ${Bg('lichtintensiteit')}, de CO<sub>2</sub>-concentratie, de temperatuur en de beschikbaarheid van water (bij watergebrek sluiten de huidmondjes, en komt er geen CO<sub>2</sub> meer binnen). De factor die het verst van zijn optimum is, is de ${Bg('beperkende factor')}. Lichtintensiteit beperkt vooral de lichtreacties; CO<sub>2</sub> en temperatuur vooral de Calvincyclus (enzymen, ${Rf('3.4')}).</p><p>Wat je meet (bijvoorbeeld O<sub>2</sub>-afgifte of CO<sub>2</sub>-opname) is altijd de ${Bg('netto fotosynthese')}: de ${Bg('bruto fotosynthese')} min de verbranding (dissimilatie) van de plant zelf (${Rf('3.3')}). In het donker is de netto fotosynthese negatief: de plant geeft CO<sub>2</sub> af. Bij een bepaalde lichtintensiteit zijn fotosynthese en verbranding precies even groot: het ${Bg('compensatiepunt')}. Pas boven dat punt kan een plant groeien. Schaduwplanten hebben een lager compensatiepunt dan zonplanten.</p>`),
  {fig:'grafiek'},
  St('sv',`<h2>Basis van de assimilatie</h2><p>Glucose is de grondstof voor alle andere organische stoffen van de plant: zetmeel, cellulose, vetten, en met nitraat, fosfaat en sulfaat uit de bodem ook aminozuren, eiwitten en nucleotiden. Het opbouwen van eigen stoffen heet ${Bg('assimilatie')}; fotosynthese is de ${Bg('koolstofassimilatie')} (${Rf('3.5')}).</p>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid.</b> Bij een grafiek met twee lijnen (bijvoorbeeld 0,04% en 0,1% CO<sub>2</sub>): waar de lijnen samenvallen is licht beperkend; waar ze uit elkaar gaan en vlak lopen, is CO<sub>2</sub> beperkend. Bij een vraag over ‘gemeten O<sub>2</sub>-productie’ altijd bedenken dat de verbranding er al vanaf is: het is netto.</div>`)],
 voorbeelden:[`<p><b>Belichten in de kas.</b> Een tomatenkweker zet de lampen niet aan als de zon fel schijnt: dan is licht niet beperkend en kost het alleen geld. Wel blaast hij dan CO<sub>2</sub> in, vaak afkomstig uit zijn eigen verwarmingsketel, tot zo’n 800 ppm: twee keer zoveel als buiten.</p>`,
  St('sv',`<p><b>Algenbloei.</b> In een sloot met veel meststoffen groeien algen explosief. Overdag maken ze veel zuurstof, maar ’s nachts verbruiken ze (en de bacteriën die dode algen afbreken) zoveel zuurstof dat vissen kunnen stikken. Zo zie je het verschil tussen bruto, netto en nacht in het echt.</p>`)],
 verdieping:[`<p>Rubisco is een traag en ‘slordig’ enzym: het bindt soms O<sub>2</sub> in plaats van CO<sub>2</sub>. Dat kost de plant energie (fotorespiratie), vooral bij hoge temperaturen. Planten als maïs en suikerriet (C<sub>4</sub>-planten) hebben een extra stap die CO<sub>2</sub> eerst concentreert rond rubisco. Zij doen het daarom beter in warme, zonnige gebieden.</p>`],
 kennen:['6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂; het O₂ komt uit water.','Bladgroenkorrel: twee membranen, thylakoïden (grana) met bladgroen, stroma.','Lichtreacties (thylakoïdmembraan): licht, splitsing van water, O₂, ATP en NADPH.','Calvincyclus (stroma): CO₂ vastleggen met rubisco, met ATP en NADPH → triosefosfaat → glucose.','Absorptiespectrum: blauw en rood geabsorbeerd, groen teruggekaatst.','Beperkende factor; bruto en netto fotosynthese; compensatiepunt.','Glucose als grondstof voor assimilatie.'],
 begr:{'thylakoïde':'Plat membraanblaasje in de bladgroenkorrel; in het membraan zitten bladgroen en de eiwitten van de lichtreacties.','granum':'Stapel thylakoïden in een bladgroenkorrel. Meervoud: grana.','stroma':'Vloeistof in de bladgroenkorrel rond de thylakoïden; hier verloopt de Calvincyclus.','lichtreactie':'Eerste deel van de fotosynthese, in het thylakoïdmembraan: met lichtenergie wordt water gesplitst; er ontstaan O₂, ATP en NADPH.','Calvincyclus':'Tweede deel van de fotosynthese, in het stroma: CO₂ wordt vastgelegd en met ATP en NADPH omgezet in suiker.','ATP':'Energiedrager van de cel (adenosinetrifosfaat).','NADPH':'Drager van waterstof en elektronen; levert in de Calvincyclus het waterstof voor de suikervorming.','rubisco':'Enzym dat in de Calvincyclus CO₂ vastlegt aan een stof met vijf koolstofatomen.','absorptiespectrum':'Grafiek die laat zien hoeveel licht van elke golflengte een kleurstof opneemt.','werkingsspectrum':'Grafiek die laat zien hoe snel de fotosynthese gaat bij elke golflengte.','bruto fotosynthese':'Alle glucose (of O₂) die bij fotosynthese wordt gemaakt.','netto fotosynthese':'Bruto fotosynthese min wat de plant zelf verbrandt; dit meet je.','compensatiepunt':'Lichtintensiteit waarbij fotosynthese en verbranding (dissimilatie) even groot zijn; netto fotosynthese is nul.','assimilatie':'Opbouw van eigen organische stoffen uit eenvoudiger stoffen; kost energie.','koolstofassimilatie':'Vastleggen van CO₂ in organische stoffen: de fotosynthese.','enzym':'Eiwit dat een reactie in een organisme versnelt (biokatalysator).'},
 vragen:[
  {q:'Planten krijgen water met gemerkte zuurstofatomen (¹⁸O). Waar vind je de gemerkte atomen terug?',g:0,o:[['In het zuurstofgas dat de plant afgeeft','Het O₂ komt uit de splitsing van water.',1],['In de glucose','De O-atomen in glucose komen uit CO₂.'],['In de CO₂ die de plant afgeeft','Bij fotosynthese wordt CO₂ opgenomen.']]},
  {q:'Waar vinden de lichtreacties plaats?',g:1,o:[['In het thylakoïdmembraan','Daar zitten bladgroen en de elektronentransportketen.',1],['In het stroma','Daar loopt de Calvincyclus.'],['In het buitenmembraan','Het buitenmembraan begrenst de bladgroenkorrel.']]},
  {q:'Welke stoffen leveren de lichtreacties aan de Calvincyclus?',g:2,o:[['ATP en NADPH','Energie en waterstof voor de suikervorming.',1],['O₂ en glucose','O₂ is afval; glucose ontstaat pas na de Calvincyclus.'],['CO₂ en water','CO₂ komt van buiten; water wordt in de lichtreacties gesplitst.']]},
  {q:'Een plant krijgt veel licht maar geen CO₂. Wat gebeurt er op den duur?',g:2,o:[['De Calvincyclus stopt; ATP en NADPH stapelen op en de lichtreacties remmen af.','Zonder CO₂ geen vastlegging.',1],['De plant maakt glucose uit water.','Voor glucose is koolstof nodig.'],['Er verandert niets.','CO₂ is een grondstof.']]},
  {q:'Waarom zijn bladeren groen?',g:3,o:[['Bladgroen neemt weinig groen licht op en kaatst het terug.','Je ziet het licht dat niet wordt geabsorbeerd.',1],['Bladgroen neemt vooral groen licht op.','Het is andersom.'],['Groen licht levert de meeste energie.','Blauw en rood worden juist gebruikt.']]},
  {q:'Wat is het compensatiepunt?',g:4,o:[['De lichtintensiteit waarbij fotosynthese en verbranding even groot zijn','Netto fotosynthese is nul.',1],['De lichtintensiteit waarbij de fotosynthese maximaal is','Dat is het verzadigingspunt.'],['De temperatuur waarbij enzymen stoppen','Dat heeft met temperatuur te maken, niet met licht.']]},
  {q:'Je meet de O₂-afgifte van een blad. Wat meet je?',g:4,st:'sv',o:[['De netto fotosynthese','De plant verbruikt zelf ook O₂ bij verbranding.',1],['De bruto fotosynthese','Daarvoor tel je de verbranding er weer bij op.'],['Alleen de verbranding','Bij licht overheerst de fotosynthese.']]},
  {q:'In een grafiek liggen de lijnen voor 0,04% en 0,1% CO₂ bij lage lichtintensiteit op elkaar, bij hoge lichtintensiteit niet. Welke conclusie is juist?',g:4,st:'sv',o:[['Bij weinig licht is licht beperkend, bij veel licht CO₂.','Meer CO₂ helpt alleen als licht niet beperkt.',1],['CO₂ is altijd beperkend.','Bij weinig licht maakt CO₂ niet uit.'],['Licht is altijd beperkend.','Bij veel licht helpt meer CO₂ wel.']]},
  {q:'Waarom stopt de Calvincyclus kort nadat het licht uitgaat, terwijl hij zelf geen licht gebruikt?',g:2,st:'v',o:[['Hij heeft ATP en NADPH nodig, die alleen bij licht worden gemaakt.','De twee delen zijn gekoppeld.',1],['Rubisco breekt in het donker af.','Rubisco blijft bestaan.'],['In het donker komt er geen CO₂ in het blad.','CO₂ is er ook ’s nachts.']]}]}
};

/* ---------- uitlegtekeningen 3.2 ---------- */
const pijl=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const tomaat=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="13" fill="#d8402f"/><path d="M-6 -11L0 -6L6 -11L3 -13L0 -9L-3 -13Z" fill="#3f8a3a"/></g>`;
Object.assign(LP['3.2'].fig,{
blad:{titel:'Fotosynthese in een tomatenplant',vb:'0 0 1000 440',w3d:'fotosynthese',
 bij:'Water komt via de wortels en de houtvaten in het blad, koolstofdioxide via de huidmondjes. Met lichtenergie maken de bladgroenkorrels er glucose van. Zuurstof gaat via de huidmondjes naar buiten; glucose gaat via de bastvaten naar de rest van de plant. Met de 3D-knop zie je fotosynthese in een bladgroenkorrel.',
 alleen:{oB:['B','B2','C']},
 svg:`<defs>${pijl('py32','#f2bf55')}${pijl('pb32','#5aa8e0')}${pijl('pg32','#c9d6e0')}${pijl('pr32','#2fd0c8')}${pijl('pz32','#e07ab0')}</defs>
 <rect x="0" y="360" width="1000" height="80" fill="#3a2a1a"/>
 <circle cx="80" cy="70" r="40" fill="#f2bf55"/>
 <path d="M300 360V120" stroke="#3f8a3a" stroke-width="10"/><g stroke="#c9a77a" stroke-width="3" fill="none"><path d="M300 360L270 400L250 420M300 360L330 410M300 370L300 430"/></g>
 <path d="M300 230C360 180 470 160 560 190C620 210 640 240 640 240C560 270 420 290 300 230Z" fill="#4fae58" stroke="#2e7a36" stroke-width="2"/>
 <path d="M300 230C400 220 520 220 640 240" stroke="#2e7a36" stroke-width="2.5" fill="none"/>
 <path d="M300 150C250 120 200 120 170 140C200 160 250 165 300 150Z" fill="#4fae58"/><path d="M300 300C250 280 210 290 190 310C230 320 270 316 300 300Z" fill="#4fae58"/>
 ${tomaat(318,285)}${tomaat(340,300)}
 <g fill="#2e7a36"><ellipse cx="470" cy="262" rx="7" ry="3.5"/><ellipse cx="540" cy="256" rx="7" ry="3.5"/></g>
 <g stroke="#f2bf55" stroke-width="3.5" fill="none" marker-end="url(#py32)"><path d="M125 90L410 190"/><path d="M120 110L380 205"/></g>
 <g stroke="#5aa8e0" stroke-width="4" fill="none" marker-end="url(#pb32)"><path d="M310 350V250C320 236 360 226 400 224"/></g>
 <g stroke="#c9d6e0" stroke-width="3.5" fill="none" marker-end="url(#pg32)"><path d="M520 380C510 330 500 300 482 270"/></g>
 <g stroke="#2fd0c8" stroke-width="3.5" fill="none" marker-end="url(#pr32)"><path d="M548 262C570 300 600 330 640 350"/></g>
 <g class="oB" stroke="#e07ab0" stroke-width="3.5" fill="none" marker-end="url(#pz32)"><path d="M420 236C360 250 330 262 322 276"/></g>
 <g class="m"><text class="t3" x="80" y="140">licht</text><text class="t1" x="470" y="410">koolstofdioxide</text><text class="t1" x="680" y="380">zuurstof</text><text class="t1" x="200" y="400">water</text>
 <text class="t1" x="830" y="120">water + koolstofdioxide</text><text class="t3" x="830" y="150">↓ licht, bladgroen</text><text class="t1" x="830" y="180">glucose + zuurstof</text></g>`,
 labels:[
  {t:'lichtenergie',x:250,y:135,lx:250,ly:40,r:1},
  {t:'bladgroenkorrel',x:520,y:215,lx:680,ly:230,r:1},
  {t:'huidmondje',x:470,y:262,lx:600,ly:420,r:1},
  {t:'houtvat',x:310,y:330,lx:160,ly:330,v:['B','B2','C']},
  {t:'bastvat',x:372,y:243,lx:200,ly:240,v:['B','B2','C']},
  {t:'glucose',x:330,y:268,lx:200,ly:285}]},
jodium:{titel:'Folieproef: zetmeel alleen waar licht kwam',vb:'0 0 1000 330',
 bij:'Links: een blad met een strook aluminiumfolie staat een dag in de zon. Rechts: na het verwijderen van het bladgroen en het toevoegen van joodoplossing. Alleen het deel dat licht kreeg, is blauwzwart: daar is zetmeel gemaakt.',
 svg:`<defs>${pijl('pa32','#2fd0c8')}</defs>
 <g transform="translate(250 170)"><path d="M-180 0C-120 -90 80 -110 180 0C80 110 -120 90 -180 0Z" fill="#4fae58" stroke="#2e7a36" stroke-width="2"/><path d="M-180 0H180" stroke="#2e7a36" stroke-width="2"/><rect x="-20" y="-100" width="60" height="200" fill="#b9c3cc" opacity=".92"/><text class="t2" x="10" y="125" style="text-anchor:middle">folie</text></g>
 <path d="M455 170H535" stroke="#2fd0c8" stroke-width="4" marker-end="url(#pa32)"/><g class="m"><text class="t2" x="495" y="150">joodoplossing</text></g>
 <g transform="translate(750 170)"><path d="M-180 0C-120 -90 80 -110 180 0C80 110 -120 90 -180 0Z" fill="#2a2850" stroke="#15142e" stroke-width="2"/><path d="M-20 -86C-20 -86 40 -92 40 -90V88C20 90 -20 92 -20 88Z" fill="#d9b25a"/><path d="M-180 0H180" stroke="#15142e" stroke-width="2"/></g>
 <g class="m"><text class="t1" x="250" y="40">voor: blad in de zon</text><text class="t1" x="750" y="40">na: joodoplossing</text></g>`,
 labels:[
  {t:'zetmeel',x:680,y:170,lx:640,ly:305},
  {t:'joodoplossing',x:775,y:120,lx:870,ly:305,r:1}]},
grafiek:{titel:'Lichtintensiteit en snelheid van de fotosynthese',vb:'0 0 1000 430',
 labels:[{t:'beperkende factor',x:720,y:145,lx:720,ly:230,r:1},{t:'compensatiepunt',x:153,y:330,lx:330,ly:375,r:1,v:['C']}],
 bij:'Bij weinig licht is licht de beperkende factor: meer licht geeft meer fotosynthese. Bij veel licht loopt de lijn vlak; dan is iets anders beperkend, bijvoorbeeld koolstofdioxide. Met meer koolstofdioxide komt de lijn hoger te liggen.',
 alleen:{oH:['B2','C'],oN:['A2','B2'],oC:['C']},
 svg:`<defs>${pijl('pas32','#9db0c2')}</defs>
 <g stroke="#9db0c2" stroke-width="2.5" marker-end="url(#pas32)"><path d="M120 390V40"/><path d="M110 330H900"/></g>
 <g class="oN"><path d="M120 330C220 190 330 150 480 140H860" stroke="#2fd0c8" stroke-width="4" fill="none"/></g>
 <g class="oN oH"><path d="M120 330C240 150 380 80 560 70H860" stroke="#f2bf55" stroke-width="4" fill="none" stroke-dasharray="10 6"/></g>
 <g class="oC"><path d="M120 375C220 220 330 160 480 150H860" stroke="#2fd0c8" stroke-width="4" fill="none"/><path d="M120 375C240 190 380 95 560 85H860" stroke="#f2bf55" stroke-width="4" fill="none" stroke-dasharray="10 6"/><circle cx="153" cy="330" r="6" fill="#e07ab0"/><text class="t2" x="130" y="410">donker: netto negatief</text></g>
 <text class="t2" x="900" y="360" style="text-anchor:end">lichtintensiteit →</text><text class="t2" x="135" y="30">snelheid fotosynthese</text><text class="t2 oC" x="135" y="50">(netto, O₂-afgifte)</text>
 <text class="t1" x="870" y="130">laag CO₂</text><g class="oH"><text class="t1" x="870" y="60">hoog CO₂</text></g>
 <g class="t2"><text x="270" y="318">licht beperkend</text><text x="600" y="170">iets anders beperkend</text></g>`},
chloroplast:{titel:'Bladgroenkorrel: lichtreacties en Calvincyclus',vb:'0 0 1000 440',w3d:'chloroplast',
 bij:'In het thylakoïdmembraan (grana) vangt bladgroen licht op; water wordt gesplitst, O₂ komt vrij en er ontstaan ATP en NADPH. In het stroma legt de Calvincyclus CO₂ vast en maakt met ATP en NADPH suiker.',
 svg:`<defs>${pijl('pc32','#e8f0f6')}${pijl('py32b','#f2bf55')}</defs>
 <ellipse cx="500" cy="230" rx="430" ry="170" fill="#2e7a36" stroke="#a7d9a0" stroke-width="5"/><ellipse cx="500" cy="230" rx="418" ry="158" fill="#7cc47f" stroke="#2e7a36" stroke-width="2"/>
 ${[[230,200],[350,260],[300,140]].map(([x,y])=>`<g>${[0,1,2,3,4].map(i=>`<rect x="${x-40}" y="${y-30+i*13}" width="80" height="11" rx="5.5" fill="#1f6b34" stroke="#0f3d1c" stroke-width="1.2"/>`).join('')}</g>`).join('')}
 <path d="M270 200H310M330 160V230" stroke="#1f6b34" stroke-width="4"/>
 <circle cx="680" cy="230" r="80" fill="none" stroke="#0f3d1c" stroke-width="4" stroke-dasharray="14 8"/><text class="t1 dk" x="680" y="226" style="text-anchor:middle;fill:#0f2a16">Calvin-</text><text class="t1" x="680" y="246" style="text-anchor:middle;fill:#0f2a16">cyclus</text>
 <g stroke="#0f2a16" stroke-width="3" fill="none" marker-end="url(#pc32)"><path d="M400 210C480 200 540 200 595 210"/><path d="M595 250C540 262 480 262 400 255"/></g>
 <g class="m" style="font-size:14px"><text x="500" y="196" style="fill:#0f2a16;font-weight:700">ATP, NADPH</text><text x="500" y="282" style="fill:#0f2a16">ADP, NADP⁺</text></g>
 <g stroke="#f2bf55" stroke-width="3.5" marker-end="url(#py32b)"><path d="M120 30L210 120"/></g><text class="t3" x="90" y="24">licht</text>
 <g fill="#0b1722"><text x="140" y="300" style="font-size:15px;font-weight:600">H₂O → O₂</text><text x="700" y="345" style="font-size:15px;font-weight:600">→ suiker</text><text x="740" y="130" style="font-size:15px;font-weight:600">CO₂ →</text></g>`,
 labels:[
  {t:'thylakoïde',x:300,y:140,lx:330,ly:40,r:1},
  {t:'granum',x:230,y:220,lx:80,ly:200},
  {t:'stroma',x:520,y:340,lx:560,ly:425,r:1},
  {t:'lichtreactie',x:350,y:285,lx:300,ly:425},
  {t:'Calvincyclus',x:740,y:190,lx:830,ly:40,r:1},
  {t:'rubisco',k:'rubisco',x:720,y:270,lx:900,ly:425}]},
spectrum:{titel:'Absorptiespectrum van bladgroen (chlorofyl)',vb:'0 0 1000 380',
 bij:'Bladgroen neemt vooral blauw (rond 430 nm) en rood licht (rond 660 nm) op. Groen licht (500–600 nm) wordt nauwelijks opgenomen en teruggekaatst: daarom zie je bladeren groen.',
 svg:`<defs><linearGradient id="sp32" x1="0" x2="1"><stop offset="0" stop-color="#7a3cc8"/><stop offset=".17" stop-color="#2b5be0"/><stop offset=".33" stop-color="#1fb0c8"/><stop offset=".45" stop-color="#3fbf4a"/><stop offset=".6" stop-color="#e6d23a"/><stop offset=".75" stop-color="#f0902a"/><stop offset="1" stop-color="#d0282a"/></linearGradient>${pijl('pas32b','#9db0c2')}</defs>
 <rect x="120" y="310" width="780" height="22" fill="url(#sp32)"/>
 <g stroke="#9db0c2" stroke-width="2.5" marker-end="url(#pas32b)"><path d="M120 310V40"/></g>
 <path d="M120 230C150 170 180 70 205 60C230 55 250 150 290 240C340 290 520 295 600 280C650 270 680 230 720 120C735 90 750 90 765 140C790 230 820 290 900 300" stroke="#e8f0f6" stroke-width="4" fill="none"/>
 <g class="t2"><text x="120" y="356">400</text><text x="500" y="356" style="text-anchor:middle">550</text><text x="900" y="356" style="text-anchor:end">700 nm</text><text x="40" y="30">absorptie</text><text x="500" y="376" style="text-anchor:middle">golflengte</text></g>
 <g class="t1"><text x="180" y="50">blauw</text><text x="700" y="80">rood</text><text x="450" y="260">groen: weinig</text></g>`,
 labels:[
  {t:'absorptiespectrum',x:290,y:240,lx:330,ly:150,r:1},
  {t:'bladgroen',x:745,y:110,lx:840,ly:60,r:1}]}
});
}
