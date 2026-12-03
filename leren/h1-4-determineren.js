/* BioSphere Leren – 1.4 Determineren. Opbouw: zie js/09-leren.js (varianten A, B, A2, B2; geen C: havo/vwo alleen leerjaar 1).
   Rode draad: beestjes onder een stoeptegel. Wie zijn ze? Met een zoekkaart en een determineertabel vind je de naam.
   Sluit aan op 1.3 (ordenen op kenmerken) en 8.1 (waarnemen met loep). */
{
/* determineertabel bodemdieren (gedeeld door alle varianten) */
const tabDier=`<table class="lr-tab lr-det"><tr><th>Stap</th><th>Kenmerk</th><th>Ga naar / naam</th></tr>
 <tr><td>1a</td><td>Het dier heeft poten.</td><td>→ 2</td></tr>
 <tr><td>1b</td><td>Het dier heeft geen poten.</td><td>→ 6</td></tr>
 <tr><td>2a</td><td>Het dier heeft 6 poten (3 paar).</td><td><b>insect</b></td></tr>
 <tr><td>2b</td><td>Het dier heeft meer dan 6 poten.</td><td>→ 3</td></tr>
 <tr><td>3a</td><td>Het dier heeft 8 poten (4 paar).</td><td><b>spin</b></td></tr>
 <tr><td>3b</td><td>Het dier heeft meer dan 8 poten.</td><td>→ 4</td></tr>
 <tr><td>4a</td><td>Het dier heeft 14 poten (7 paar) en een ovaal, grijs lichaam.</td><td><b>pissebed</b></td></tr>
 <tr><td>4b</td><td>Het dier heeft veel meer dan 14 poten en een lang lichaam.</td><td>→ 5</td></tr>
 <tr><td>5a</td><td>Eén paar poten per lichaamsring; lichaam plat; loopt snel.</td><td><b>duizendpoot</b></td></tr>
 <tr><td>5b</td><td>Twee paar poten per lichaamsring; lichaam rond; loopt langzaam.</td><td><b>miljoenpoot</b></td></tr>
 <tr><td>6a</td><td>Het lichaam bestaat uit ringen; geen slijmspoor.</td><td><b>regenworm</b></td></tr>
 <tr><td>6b</td><td>Het lichaam heeft geen ringen; maakt slijm.</td><td>→ 7</td></tr>
 <tr><td>7a</td><td>Het dier heeft een huisje.</td><td><b>huisjesslak</b></td></tr>
 <tr><td>7b</td><td>Het dier heeft geen huisje.</td><td><b>naaktslak</b></td></tr></table>`;
/* determineertabel bladeren van bomen (A2/B2, en verdiepend bij B) */
const tabBlad=`<table class="lr-tab lr-det"><tr><th>Stap</th><th>Kenmerk</th><th>Ga naar / naam</th></tr>
 <tr><td>1a</td><td>De boom heeft naalden.</td><td>→ 2</td></tr>
 <tr><td>1b</td><td>De boom heeft bladeren.</td><td>→ 3</td></tr>
 <tr><td>2a</td><td>De naalden staan met twee tegelijk bij elkaar.</td><td><b>grove den</b></td></tr>
 <tr><td>2b</td><td>De naalden staan los rondom de tak.</td><td><b>fijnspar</b></td></tr>
 <tr><td>3a</td><td>Het blad is samengesteld: meerdere blaadjes aan één bladsteel.</td><td>→ 4</td></tr>
 <tr><td>3b</td><td>Het blad is enkelvoudig: één bladschijf aan de bladsteel.</td><td>→ 5</td></tr>
 <tr><td>4a</td><td>De blaadjes staan als vingers van een hand uit één punt.</td><td><b>paardenkastanje</b></td></tr>
 <tr><td>4b</td><td>De blaadjes staan in twee rijen langs de bladsteel.</td><td><b>es</b></td></tr>
 <tr><td>5a</td><td>Het blad heeft diepe inkepingen (lobben).</td><td>→ 6</td></tr>
 <tr><td>5b</td><td>Het blad heeft geen lobben.</td><td>→ 7</td></tr>
 <tr><td>6a</td><td>De lobben zijn rond.</td><td><b>zomereik</b></td></tr>
 <tr><td>6b</td><td>De lobben zijn puntig; het blad lijkt op een hand.</td><td><b>esdoorn</b></td></tr>
 <tr><td>7a</td><td>Het blad is ovaal met een gladde, golvende rand.</td><td><b>beuk</b></td></tr>
 <tr><td>7b</td><td>Het blad is driehoekig met een gezaagde rand.</td><td><b>berk</b></td></tr></table>`;

/* ---------- A: basis/kader, leerjaar 1–2 ---------- */
const uA=[
 `<h2>Wie woont er onder de stoeptegel?</h2>`,
 St('e',`<p>Je tilt een losse stoeptegel op. Daaronder krioelt het van de beestjes. Grijze bolletjes, iets met heel veel pootjes, een slak, een worm. Hoe heten ze?</p><p>De naam van een organisme opzoeken heet ${Bg('determineren')}. Dat kan op twee manieren: met een ${Bg('zoekkaart')} of met een ${Bg('determineertabel')}.</p>`),
 St('sv',`<p>Tijdens de biologieles til je een losse stoeptegel op. Daaronder is het vochtig en donker, en het krioelt er van de beestjes. Grijze ovale diertjes die wegschieten, iets roodbruins met ontelbaar veel pootjes, een glimmende slak, een regenworm die zich snel ingraaft. Je wilt weten wat je ziet. Maar hoe kom je achter de naam?</p><p>De naam van een organisme opzoeken met behulp van zijn kenmerken heet ${Bg('determineren')}. Je gebruikt daarvoor een ${Bg('zoekkaart')} of een ${Bg('determineertabel')}. Allebei werken ze met ${Bg('kenmerken','kenmerk')}: dingen die je kunt zien, tellen of meten, zoals het aantal poten (${Rf('1.3')}).</p>`),
 `<h2>De zoekkaart</h2>`,
 St('e',`<p>Op een ${Bg('zoekkaart')} staan tekeningen of foto’s met de namen erbij. Je zoekt het plaatje dat het meest lijkt op jouw beestje. Dat is makkelijk, maar je kunt je vergissen als twee beestjes op elkaar lijken.</p>`),
 St('sv',`<p>Een ${Bg('zoekkaart')} is een kaart met tekeningen of foto’s van organismen, met hun naam. Je vergelijkt jouw beestje met de plaatjes en zoekt het plaatje dat het meest lijkt. Dat gaat snel. Het nadeel: je kijkt vooral naar het totaalplaatje, en organismen die op elkaar lijken haal je makkelijk door elkaar. Een duizendpoot en een miljoenpoot zien er op het eerste gezicht hetzelfde uit.</p>`),
 {fig:'zoekkaart'},
 `<h2>De determineertabel</h2>`,
 St('e',`<p>In een ${Bg('determineertabel')} staan bij elke stap <b>twee</b> zinnen. Je kiest de zin die past bij jouw beestje. Achter die zin staat waar je verder moet gaan. Zo kom je stap voor stap bij de naam.</p><p>Begin altijd bij stap 1. Kijk goed, met een ${Bg('loep')} als het beestje klein is (${Rf('8.1')}).</p>`),
 St('sv',`<p>Een ${Bg('determineertabel')} werkt nauwkeuriger. Bij elke stap staan <b>twee</b> beschrijvingen die elkaar uitsluiten: a of b. Je kijkt goed naar je organisme en kiest de beschrijving die klopt. Achter die beschrijving staat het nummer van de volgende stap, of de naam van het organisme. Zo werk je stap voor stap naar de naam toe.</p><p>Werk zo:</p><ol><li>Begin altijd bij stap 1.</li><li>Lees a én b, en kijk dan pas naar je beestje. Gebruik een ${Bg('loep')} als het klein is (${Rf('8.1')}).</li><li>Kies a of b en ga naar het nummer dat erachter staat.</li><li>Schrijf je route op, bijvoorbeeld 1a → 2b → 3b → 4a. Zo kan iemand anders controleren of je goed hebt gekeken.</li></ol>`),
 tabDier,
 `<h2>Zo werkt het: een voorbeeld</h2>`,
 St('e',`<p>Je vindt een grijs, ovaal beestje. Je telt 14 poten.</p><ul><li>Stap 1: het heeft poten → <b>1a</b>, ga naar 2.</li><li>Stap 2: meer dan 6 poten → <b>2b</b>, ga naar 3.</li><li>Stap 3: meer dan 8 poten → <b>3b</b>, ga naar 4.</li><li>Stap 4: 14 poten, ovaal en grijs → <b>4a</b>: het is een <b>pissebed</b>.</li></ul>`),
 St('sv',`<p>Het grijze, ovale beestje dat wegschoot, zet je in een bakje. Met de loep tel je zijn poten: 14.</p><ul><li><b>1a</b>: het dier heeft poten → ga naar 2.</li><li><b>2b</b>: meer dan 6 poten → ga naar 3.</li><li><b>3b</b>: meer dan 8 poten → ga naar 4.</li><li><b>4a</b>: 14 poten, ovaal en grijs → <b>pissebed</b>.</li></ul><p>Je route is 1a → 2b → 3b → 4a. De pissebed is trouwens geen insect, maar familie van de krabben en garnalen. Hij ademt met kieuwen en heeft vocht nodig. Daarom leeft hij onder stenen.</p>`),
 {fig:'route'},
 St('v',`<div class="lr-ctx"><b>Let op de grenzen van de tabel.</b> Deze tabel is gemaakt voor beestjes onder een stoeptegel. Vind je een vlinder, dan kom je via 2a bij ‘insect’ uit, en dat klopt. Maar vind je een stukje touw, dan kom je via 1b en 6a uit bij ‘regenworm’. Een determineertabel werkt alleen voor de groep organismen waarvoor hij gemaakt is.</div>`)];

LP['1.4']={
fig:{},
begr:{
 'determineren':'De naam van een organisme opzoeken met behulp van zijn kenmerken, met een zoekkaart of een determineertabel.',
 'zoekkaart':'Kaart met tekeningen of foto’s van organismen en hun namen. Je zoekt het plaatje dat het meest lijkt.',
 'determineertabel':'Tabel waarin je bij elke stap kiest uit twee beschrijvingen van kenmerken, tot je bij de naam van het organisme komt.',
 'kenmerk':'Eigenschap van een organisme die je kunt zien, tellen of meten, zoals het aantal poten.',
 'loep':'Vergrootglas waarmee je kleine dingen tot ongeveer 10 keer vergroot bekijkt.',
 'insect':'Geleedpotig dier met 6 poten (3 paar) en een lichaam uit drie delen: kop, borststuk en achterlijf.',
 'spin':'Geleedpotig dier met 8 poten (4 paar) en een lichaam uit twee delen: kopborststuk en achterlijf.',
 'pissebed':'Klein grijs geleedpotig diertje met 14 poten. Familie van krabben en garnalen; leeft op vochtige plekken.',
 'duizendpoot':'Plat, snel diertje met één paar poten per lichaamsring. Roofdier.',
 'miljoenpoot':'Rond, langzaam diertje met twee paar poten per lichaamsring. Eet rottende plantenresten.',
 'regenworm':'Worm zonder poten met een lichaam van ringen. Graaft gangen in de bodem.',
 'kop':'Voorste deel van het lichaam van een insect, met ogen, monddelen en voelsprieten.',
 'borststuk':'Middelste deel van het lichaam van een insect. Hier zitten de poten en de vleugels.',
 'achterlijf':'Achterste deel van het lichaam van een insect of spin.',
 'kopborststuk':'Voorste deel van het lichaam van een spin: kop en borststuk zijn vergroeid. Hier zitten de poten.',
 'voelspriet':'Lange, dunne uitloper aan de kop van een insect, waarmee het voelt en ruikt. Spinnen hebben geen voelsprieten.'},
A:{min:20,
 doelen:['Je kunt uitleggen wat determineren is.','Je kunt een organisme opzoeken met een zoekkaart.','Je kunt een organisme opzoeken met een determineertabel en je route opschrijven.','Je kunt uitleggen waarom je goed moet kijken naar kenmerken.'],
 waarom:[St('e',`<p>Als je de naam van een organisme weet, kun je er meer over opzoeken. Is het giftig? Wat eet het? Determineren helpt je om de naam te vinden.</p>`),
  St('sv',`<p>Een paddenstoel in het bos: eetbaar of giftig? Een rups in de tuin: onschuldig of een eikenprocessierups met brandharen? Een plant in de sloot: zeldzaam of een woekeraar? Om dat te weten, moet je eerst de naam weten. Determineren is de vaardigheid die je daarvoor nodig hebt. Natuuronderzoekers, boswachters en tuinders doen het elke dag.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Eikenprocessierups.</b> Gemeenten vragen inwoners om nesten van de eikenprocessierups te melden. Die rupsen hebben brandharen die jeuk en ontstekingen veroorzaken. Om ze te herkennen, gebruiken mensen een zoekkaart met foto’s van rupsen en nesten.</p>`,
  St('sv',`<p><b>Paddenstoelen plukken.</b> Sommige giftige paddenstoelen lijken sterk op eetbare. Een fout bij het determineren kan dodelijk zijn. Daarom zeggen paddenstoelenkenners: eet nooit een paddenstoel die je niet met zekerheid hebt gedetermineerd.</p>`)],
 verdieping:[`<p>Op je telefoon kun je apps gebruiken die een organisme herkennen aan een foto. Die apps vergelijken jouw foto met miljoenen andere foto’s. Ze zijn handig, maar maken ook fouten. Controleer het antwoord daarom altijd met een tabel of een boek, en kijk zelf goed naar de kenmerken.</p>`],
 kennen:['Determineren: de naam van een organisme opzoeken met zijn kenmerken.','Zoekkaart: plaatjes vergelijken. Determineertabel: steeds kiezen uit twee beschrijvingen.','Bij een tabel altijd beginnen bij 1, a én b lezen, route opschrijven.',St('sv','Een tabel werkt alleen voor de groep organismen waarvoor hij gemaakt is.')],
 vragen:[
  {q:'Wat is determineren?',g:0,o:[['De naam van een organisme opzoeken met zijn kenmerken','Met een zoekkaart of determineertabel.',1],['Een organisme tekenen','Tekenen helpt wel bij waarnemen, maar is geen determineren.'],['Een organisme in een potje bewaren','Dat is verzamelen.']]},
  {q:'Bij welke stap begin je in een determineertabel?',g:2,o:[['Altijd bij stap 1','Anders sla je kenmerken over.',1],['Bij de stap die het meest lijkt','Je moet de volgorde aanhouden.'],['Bij de laatste stap','Dan mis je de route.']]},
  {q:'Gebruik de tabel. Een beestje heeft 8 poten. Wat is het?',g:2,o:[['Een spin','1a → 2b → 3a.',1],['Een insect','Insecten hebben 6 poten.'],['Een pissebed','Een pissebed heeft 14 poten.']]},
  {q:'Gebruik de tabel. Een dier heeft geen poten, maakt slijm en heeft een huisje. Wat is de route?',g:2,o:[['1b → 6b → 7a: huisjesslak','Juist.',1],['1a → 2a: insect','Het dier heeft geen poten.'],['1b → 6a: regenworm','Een regenworm maakt geen slijmspoor en heeft ringen.']]},
  {q:'Wat is een nadeel van een zoekkaart?',g:1,o:[['Organismen die op elkaar lijken, haal je makkelijk door elkaar.','Je vergelijkt vooral het totaalplaatje.',1],['Er staan geen plaatjes op.','Een zoekkaart heeft juist plaatjes.'],['Je moet heel veel stappen doen.','Dat is bij een tabel.']]},
  {q:'Waarom gebruik je een loep bij het determineren van kleine beestjes?',g:3,st:'sv',o:[['Om kleine kenmerken goed te zien, zoals het aantal poten','Goed kijken is de basis van determineren.',1],['Omdat het beestje dan stilzit','Dat helpt een loep niet.'],['Om het beestje te verwarmen','Een loep is geen verwarming.']]},
  {q:'Je vindt een stukje touw en komt met de tabel uit bij ‘regenworm’. Wat ging er mis?',g:3,st:'v',o:[['De tabel is alleen gemaakt voor bodemdiertjes; touw hoort daar niet bij.','Een tabel werkt alleen voor zijn eigen groep.',1],['Je hebt de poten verkeerd geteld.','Touw heeft geen poten; dat was goed.'],['Niets: touw is een regenworm.','Touw leeft niet.']]}]},

/* ---------- B: gt/havo/vwo, leerjaar 1–2 ---------- */
B:{min:30,
 doelen:['Je kunt uitleggen wat determineren is en het verschil tussen een zoekkaart en een determineertabel.','Je kunt een organisme determineren met een determineertabel en je route noteren.','Je kunt kenmerken van insecten en spinnen herkennen en gebruiken.','Je kunt een eenvoudige determineertabel maken met goed waarneembare kenmerken.'],
 waarom:[St('e',`<p>Om meer te weten over een organisme, heb je eerst de naam nodig. Determineren helpt je die te vinden.</p>`),
  St('sv',`<p>Is die paddenstoel eetbaar? Is die rups een eikenprocessierups met brandharen? Is dat plantje in de sloot een beschermde soort of een woekeraar die moet worden verwijderd? Pas als je de naam weet, kun je dat opzoeken. Determineren is daarom een basisvaardigheid van elke bioloog, boswachter en natuuronderzoeker. En het traint je om nauwkeurig te kijken.</p>`)],
 uitleg:[...uA,
  `<h2>Insect of spin?</h2>`,
  St('e',`<p>Een ${Bg('insect')} heeft 6 poten en drie lichaamsdelen: ${Bg('kop')}, ${Bg('borststuk')} en ${Bg('achterlijf')}. Het heeft ${Bg('voelsprieten','voelspriet')}. Een ${Bg('spin')} heeft 8 poten en twee lichaamsdelen: ${Bg('kopborststuk')} en achterlijf. Een spin heeft geen voelsprieten.</p>`),
  St('sv',`<p>Insecten en spinnen worden vaak door elkaar gehaald. Toch zijn ze makkelijk te onderscheiden. Een ${Bg('insect')} heeft 6 poten en een lichaam uit drie delen: ${Bg('kop')}, ${Bg('borststuk')} en ${Bg('achterlijf')}. Aan de kop zitten ${Bg('voelsprieten','voelspriet')}; aan het borststuk de poten en meestal vleugels. Een ${Bg('spin')} heeft 8 poten en een lichaam uit twee delen: een ${Bg('kopborststuk')} en een ${Bg('achterlijf')}. Spinnen hebben geen voelsprieten en geen vleugels. Allebei horen ze tot de geleedpotigen (${Rf('4.2')}).</p>`),
  {fig:'bouw'},
  St('sv',`<h2>Zelf een determineertabel maken</h2><p>Een goede determineertabel maak je zo:</p><ul><li>Kies kenmerken die je <b>duidelijk kunt waarnemen</b>: tellen (aantal poten), zien (wel of geen huisje) of meten.</li><li>Maak bij elke stap <b>twee tegengestelde</b> keuzes: ‘6 poten’ tegenover ‘meer dan 6 poten’.</li><li>Vermijd vage woorden als ‘groot’, ‘mooi’ of ‘donker’. Wat de een groot vindt, vindt de ander klein. Schrijf liever ‘langer dan 2 cm’.</li><li>Gebruik geen kenmerken die veranderen, zoals ‘beweegt’ (ook een slapend dier is een dier) of ‘bloeit’ (alleen in de lente).</li><li>Elk organisme moet via precies één route bij zijn naam uitkomen.</li></ul>`),
  St('v',`<div class="lr-ctx"><b>Determineren met DNA.</b> Soms zijn organismen niet op uiterlijk te onderscheiden, bijvoorbeeld larven, eitjes of een stukje vis in een vissticks. Onderzoekers vergelijken dan een klein stukje van het DNA met een grote databank: <i>DNA-barcoding</i>. Zo is ontdekt dat in restaurants soms goedkope vis wordt verkocht als dure vis.</div>`)],
 voorbeelden:[`<p><b>Watervlo of muggenlarve?</b> Bij het onderzoeken van slootwater gebruiken leerlingen een determineertabel voor waterdiertjes. Aan de diertjes die je vindt, kun je zien hoe schoon het water is: sommige soorten leven alleen in schoon water.</p>`,
  St('sv',`<p><b>Tellen voor de wetenschap.</b> Elk jaar tellen tienduizenden Nederlanders de vogels in hun tuin en de vlinders in hun buurt. Omdat ze goed determineren, weten onderzoekers welke soorten vooruit- en achteruitgaan.</p>`)],
 verdieping:[`<p>Zo ziet een determineertabel voor bladeren van bomen eruit. Probeer hem eens in een park of op het schoolplein.</p>${tabBlad}`],
 kennen:['Determineren; zoekkaart en determineertabel, met voor- en nadelen.','Werken met een tabel: bij 1 beginnen, a én b lezen, route noteren.','Insect: 6 poten, kop–borststuk–achterlijf, voelsprieten. Spin: 8 poten, kopborststuk–achterlijf, geen voelsprieten.',St('sv','Eisen aan een eigen tabel: waarneembare, tegengestelde, niet-vage en niet-veranderende kenmerken.')],
 vragen:[
  {q:'Wat is het verschil tussen een zoekkaart en een determineertabel?',g:0,o:[['Op een zoekkaart vergelijk je plaatjes; in een tabel kies je steeds uit twee beschrijvingen.','De tabel is nauwkeuriger.',1],['Een zoekkaart is alleen voor planten.','Er zijn zoekkaarten voor allerlei organismen.'],['Er is geen verschil.','Ze werken heel verschillend.']]},
  {q:'Gebruik de tabel. Een lang dier met twee paar poten per lichaamsring en een rond lichaam. Welke route?',g:1,o:[['1a → 2b → 3b → 4b → 5b: miljoenpoot','Twee paar per ring: miljoenpoot.',1],['1a → 2b → 3b → 4b → 5a: duizendpoot','Een duizendpoot heeft één paar per ring.'],['1a → 2b → 3b → 4a: pissebed','Een pissebed heeft 14 poten.']]},
  {q:'Een diertje heeft 8 poten en twee lichaamsdelen. Wat is het?',g:2,o:[['Een spin','Kopborststuk en achterlijf.',1],['Een insect','Insecten hebben 6 poten en drie lichaamsdelen.'],['Een pissebed','Een pissebed heeft 14 poten.']]},
  {q:'Welk lichaamsdeel heeft een insect wel en een spin niet?',g:2,o:[['Voelsprieten','Spinnen hebben geen voelsprieten.',1],['Een achterlijf','Beide hebben een achterlijf.'],['Poten','Beide hebben poten.']]},
  {q:'Welke keuze is het best bruikbaar in een determineertabel?',g:3,o:[['a. lichaam langer dan 2 cm / b. lichaam korter dan 2 cm','Meetbaar en tegengesteld.',1],['a. groot / b. klein','Vaag: wat is groot?'],['a. beweegt / b. beweegt niet','Een dier kan ook stilzitten.']]},
  {q:'Waarom schrijf je je route op?',g:1,st:'es',o:[['Zodat iemand anders kan controleren of je goed hebt gekeken','Bij een fout zie je waar het misging.',1],['Omdat de tabel anders niet werkt','De tabel werkt ook zonder.'],['Omdat de naam anders verkeerd is','De route helpt je een fout te vinden.']]},
  {q:'Waarom is ‘bloeit’ geen goed kenmerk in een determineertabel voor planten?',g:3,st:'sv',o:[['Een plant bloeit maar een deel van het jaar.','Een kenmerk moet altijd waarneembaar zijn.',1],['Planten bloeien nooit.','De meeste planten bloeien wel.'],['Bloemen zijn te klein.','Het gaat om het moment.']]},
  {q:'Hoe kun je een eitje van een vlinder op soort brengen als je het uiterlijk niet kunt gebruiken?',g:0,st:'v',o:[['Met DNA-barcoding: een stukje DNA vergelijken met een databank','DNA verschilt per soort.',1],['Wachten tot het een rups is en dan raden','Raden is geen determineren.'],['Het eitje wegen','Gewicht is geen betrouwbaar kenmerk.']]}]},

/* ---------- A2: basis/kader, leerjaar 3–4 (examenstof) ---------- */
A2:{min:20,
 voorkennis:`<p>In de onderbouw heb je leren determineren. Op het examen krijg je vaak een determineertabel en een tekening. Lees de uitleg nog eens door. Nieuw is de tabel voor <b>bladeren van bomen</b>. Oefen daarna met de examenvragen.</p>`,
 doelen:['Je kunt uitleggen wat determineren is.','Je kunt met een determineertabel en een tekening de naam van een organisme vinden.','Je kunt je route door een determineertabel opschrijven.','Je kunt kenmerken van insecten en spinnen herkennen.'],
 uitleg:uA.concat([`<h2>Examen: bladeren determineren</h2><p>Op het examen gaat het niet alleen over dieren. Hieronder staat een tabel voor bladeren van bomen. Let op woorden als <b>samengesteld</b> (meerdere blaadjes aan één bladsteel) en <b>enkelvoudig</b> (één bladschijf).</p>`,tabBlad,{fig:'bladeren'},
  `<h2>Insect of spin?</h2><p>Een ${Bg('insect')} heeft 6 poten, voelsprieten en drie lichaamsdelen: ${Bg('kop')}, ${Bg('borststuk')}, ${Bg('achterlijf')}. Een ${Bg('spin')} heeft 8 poten, geen voelsprieten en twee lichaamsdelen: ${Bg('kopborststuk')} en achterlijf.</p>`,{fig:'bouw'}]),
 kennen:['Determineren met zoekkaart en determineertabel.','Route noteren, bijvoorbeeld 1b → 3a → 4a.','Begrippen bij bladeren: naalden, enkelvoudig, samengesteld, lobben, gezaagde rand.','Insect: 6 poten, 3 lichaamsdelen, voelsprieten. Spin: 8 poten, 2 lichaamsdelen.'],
 vragen:[
  {q:'Examenvraag: gebruik de bladerentabel. Een blad bestaat uit vijf blaadjes die als vingers uit één punt komen. Welke boom is het?',g:1,o:[['Paardenkastanje','1b → 3a → 4a.',1],['Es','Bij de es staan de blaadjes in twee rijen.'],['Esdoorn','Een esdoornblad is enkelvoudig, met lobben.']]},
  {q:'Examenvraag: gebruik de bladerentabel. Een enkelvoudig blad met ronde lobben. Welke route klopt?',g:2,o:[['1b → 3b → 5a → 6a: zomereik','Juist.',1],['1b → 3a → 4b: es','Het blad is enkelvoudig.'],['1b → 3b → 5b → 7a: beuk','Het blad heeft lobben.']]},
  {q:'Gebruik de diertjestabel. Een diertje heeft 6 poten. Wat is het?',g:1,o:[['Een insect','1a → 2a.',1],['Een spin','Spinnen hebben 8 poten.'],['Een duizendpoot','Die heeft veel meer poten.']]},
  {q:'Welk diertje heeft een kopborststuk?',g:3,o:[['Een spin','Kop en borststuk zijn bij een spin vergroeid.',1],['Een mier','Een mier is een insect: kop en borststuk zijn apart.'],['Een regenworm','Een regenworm heeft ringen.']]},
  {q:'Wat betekent ‘samengesteld blad’?',g:1,o:[['Meerdere blaadjes aan één bladsteel','Zoals bij de es en de paardenkastanje.',1],['Een blad met diepe inkepingen','Dat zijn lobben.'],['Een blad met een gezaagde rand','Dat is de bladrand.']]},
  {q:'Wat is determineren?',g:0,st:'sv',o:[['De naam van een organisme opzoeken met zijn kenmerken','Met zoekkaart of tabel.',1],['Organismen indelen in rijken','Dat is ordenen.'],['Een organisme onder de microscoop leggen','Dat is waarnemen.']]}]},

/* ---------- B2: gt 3–4 (examenstof) ---------- */
B2:{min:30,
 voorkennis:`<p>Je kunt al determineren met een zoekkaart en een determineertabel. Nu oefen je met examenvragen, ook over planten, en leer je zelf een determineertabel beoordelen en maken.</p>`,
 doelen:['Je kunt organismen determineren met een determineertabel en je route noteren.','Je kunt bladkenmerken (enkelvoudig, samengesteld, lobben, bladrand) herkennen en gebruiken.','Je kunt insecten en spinnen onderscheiden met hun kenmerken.','Je kunt een determineertabel beoordelen en verbeteren.'],
 uitleg:[`<h2>Determineren</h2><p>${Bg('determineren')} is de naam van een organisme opzoeken met behulp van zijn ${Bg('kenmerken','kenmerk')}. Een ${Bg('zoekkaart')} werkt met plaatjes; een ${Bg('determineertabel')} met steeds twee tegengestelde beschrijvingen. Begin altijd bij stap 1, lees a én b, en noteer je route.</p>`,
  {fig:'zoekkaart'},tabDier,{fig:'route'},
  `<h2>Bladeren determineren</h2><p>Bij bomen kijk je naar de bladeren: naalden of bladeren, ${Bg('enkelvoudig')} of ${Bg('samengesteld')}, wel of geen ${Bg('lobben','lob')}, en de vorm van de bladrand.</p>`,tabBlad,{fig:'bladeren'},
  `<h2>Insect of spin?</h2><p>Een ${Bg('insect')} heeft 6 poten, ${Bg('voelsprieten','voelspriet')} en drie lichaamsdelen: ${Bg('kop')}, ${Bg('borststuk')}, ${Bg('achterlijf')}. Een ${Bg('spin')} heeft 8 poten, geen voelsprieten en twee lichaamsdelen: ${Bg('kopborststuk')} en ${Bg('achterlijf')}.</p>`,{fig:'bouw'},
  `<h2>Een determineertabel beoordelen</h2>`,
  St('e',`<p>Een goede tabel gebruikt kenmerken die je duidelijk kunt waarnemen, met steeds twee tegengestelde keuzes. Vage woorden (groot, mooi) en kenmerken die veranderen (bloeit, beweegt) zijn niet goed.</p>`),
  St('sv',`<p>Op het examen moet je soms beoordelen of een kenmerk geschikt is. Een goede determineertabel voldoet aan deze eisen:</p><ul><li>De kenmerken zijn <b>goed waarneembaar</b> (tellen, zien, meten) bij elk exemplaar.</li><li>Bij elke stap zijn a en b <b>tegengesteld</b>: elk organisme past bij precies één van de twee.</li><li>Er staan <b>geen vage woorden</b> in. ‘Groot blad’ wordt ‘blad langer dan 10 cm’.</li><li>De kenmerken zijn <b>niet afhankelijk van het moment</b>: niet ‘bloeit’, ‘heeft vruchten’ of ‘zit stil’.</li><li>Kenmerken van <b>jonge exemplaren</b> kunnen afwijken. Een rups heeft andere kenmerken dan een vlinder.</li></ul>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid.</b> Werk een determineertabel nooit uit je hoofd af. Schrijf bij elke stap het nummer en de letter op en kijk na elke keuze opnieuw naar de tekening. De meeste fouten ontstaan doordat leerlingen een stap overslaan of b niet lezen.</div>`)],
 voorbeelden:[`<p><b>Waterkwaliteit.</b> Waterschappen bepalen hoe schoon een sloot is door de waterdiertjes te determineren. Larven van haften en steenvliegen leven alleen in schoon, zuurstofrijk water. Vind je vooral rode muggenlarven en wormen, dan is het water vervuild.</p>`],
 kennen:['Determineren met zoekkaart en tabel; route noteren.','Bladkenmerken: naalden, enkelvoudig, samengesteld, lobben, bladrand.','Insect versus spin.','Eisen aan een determineertabel.'],
 begr:{'enkelvoudig':'Blad met één bladschijf aan de bladsteel.','samengesteld':'Blad dat bestaat uit meerdere blaadjes aan één bladsteel.','lob':'Diepe uitstulping van de bladrand, tussen twee inkepingen. Een eikenblad heeft ronde lobben.'},
 vragen:[
  {q:'Examenvraag: gebruik de bladerentabel. Een driehoekig blad met een gezaagde rand. Welke boom?',g:1,o:[['Berk','1b → 3b → 5b → 7b.',1],['Beuk','Een beukenblad is ovaal met een gladde rand.'],['Esdoorn','Een esdoornblad heeft lobben.']]},
  {q:'Examenvraag: welk kenmerk is niet geschikt voor een determineertabel van bomen?',g:3,o:[['De boom heeft bloemen.','Bloemen zijn er maar een deel van het jaar.',1],['De naalden staan met twee tegelijk.','Goed waarneembaar.'],['Het blad is samengesteld.','Goed waarneembaar.']]},
  {q:'Gebruik de diertjestabel. Je komt uit bij 5a. Wat weet je over het dier?',g:0,o:[['Het is een duizendpoot: plat, snel, één paar poten per ring.','5a = duizendpoot.',1],['Het is een miljoenpoot.','Dat is 5b.'],['Het heeft 14 poten.','Dat is 4a.']]},
  {q:'Een diertje heeft voelsprieten en drie lichaamsdelen. Hoeveel poten verwacht je?',g:2,o:[['6','Het is een insect.',1],['8','Dat zijn spinnen, zonder voelsprieten.'],['14','Dat is een pissebed.']]},
  {q:'Hoe verbeter je de keuze ‘a. groot blad / b. klein blad’?',g:3,o:[['a. blad langer dan 10 cm / b. blad korter dan 10 cm','Meetbaar maakt het eenduidig.',1],['a. heel groot blad / b. heel klein blad','Nog steeds vaag.'],['Gewoon laten staan','Vage keuzes geven fouten.']]},
  {q:'Waarom kan een determineertabel voor vlinders niet gebruikt worden voor rupsen?',g:3,st:'sv',o:[['Jonge exemplaren (rupsen) hebben andere kenmerken dan volwassen dieren.','Een rups heeft bijvoorbeeld geen vleugels.',1],['Rupsen zijn geen insecten.','Rupsen zijn larven van insecten.'],['Rupsen zijn te klein.','Grootte is het probleem niet.']]}]}
};

/* ---------- uitlegtekeningen 1.4 ---------- */
const kaart=(x,y,naam,ic)=>`<rect x="${x-110}" y="${y-80}" width="220" height="170" rx="12" fill="#0f2231" stroke="#2b4a62"/><g transform="translate(${x} ${y-8})">${ic}</g><text class="t1" text-anchor="middle" x="${x}" y="${y+76}">${naam}</text>`;
const pootjes=(n,dx,len,c)=>Array.from({length:n},(_,i)=>`<path d="M${-dx*(n-1)/2+i*dx} 0l-4 ${-len}M${-dx*(n-1)/2+i*dx} 0l-4 ${len}" stroke="${c}" stroke-width="2"/>`).join('');
Object.assign(LP['1.4'].fig,{
zoekkaart:{titel:'Zoekkaart: beestjes onder een stoeptegel',vb:'0 0 1000 420',labels:[],
 bij:'Een zoekkaart: vergelijk jouw beestje met de tekeningen (niet op schaal). Duizendpoot en miljoenpoot lijken op elkaar; met de determineertabel kijk je preciezer.',
 svg:`${kaart(125,100,'insect (mier)',`<g stroke="#3a2a1a" stroke-width="3" fill="none"><path d="M-8 6L-28 30M-8 6L-30 -14M0 8L-4 36M0 8L2 -22M10 6L30 30M10 6L32 -12"/></g><ellipse cx="-34" cy="2" rx="16" ry="12" fill="#7a3a1a"/><ellipse cx="0" cy="4" rx="12" ry="9" fill="#7a3a1a"/><ellipse cx="40" cy="0" rx="22" ry="15" fill="#7a3a1a"/><path d="M-46 -6L-62 -24M-44 -10L-54 -30" stroke="#7a3a1a" stroke-width="2.2"/>`)}
 ${kaart(375,100,'spin',`<g stroke="#5a4a3a" stroke-width="3" fill="none">${[-1,1].map(s=>`<path d="M0 0L${s*40} -30L${s*54} -4M0 0L${s*44} -12L${s*62} 14M0 4L${s*42} 14L${s*56} 40M0 6L${s*32} 30L${s*40} 52"/>`).join('')}</g><ellipse cx="0" cy="-2" rx="16" ry="14" fill="#6a5a4a"/><ellipse cx="0" cy="30" rx="22" ry="24" fill="#8a7a5a"/>`)}
 ${kaart(625,100,'pissebed',`<ellipse rx="48" ry="26" fill="#8a8f96" stroke="#5c6168" stroke-width="2"/><g stroke="#5c6168" stroke-width="2">${Array.from({length:7},(_,i)=>`<path d="M${-30+i*10} -24V24"/>`).join('')}</g><g stroke="#5c6168" stroke-width="2">${Array.from({length:7},(_,i)=>`<path d="M${-30+i*10} 24l-3 10"/>`).join('')}</g><path d="M-46 -8L-62 -22M-46 6L-62 18" stroke="#5c6168" stroke-width="2"/>`)}
 ${kaart(875,100,'duizendpoot',`<rect x="-80" y="-9" width="160" height="18" rx="7" fill="#b06a2a"/><g>${pootjes(15,10.5,14,'#b06a2a')}</g><g stroke="#7a4a1a" stroke-width="1.4">${Array.from({length:15},(_,i)=>`<path d="M${-73+i*10.5} -9V9"/>`).join('')}</g><path d="M-80 -4L-96 -16M-80 4L-96 16" stroke="#b06a2a" stroke-width="2"/>`)}
 ${kaart(125,310,'miljoenpoot',`<rect x="-80" y="-10" width="160" height="20" rx="10" fill="#4a2a1a"/><g>${pootjes(30,5.2,9,'#7a5a3a')}</g><g stroke="#2a1a10" stroke-width="1.2">${Array.from({length:15},(_,i)=>`<path d="M${-73+i*10.5} -10V10"/>`).join('')}</g>`)}
 ${kaart(375,310,'regenworm',`<path d="M-80 10C-50 -20 -20 30 10 0S60 -20 80 6" stroke="#d98a9a" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-40 6C-34 0 -28 -4 -22 -4" stroke="#e8a0b0" stroke-width="18" fill="none" stroke-linecap="round"/>`)}
 ${kaart(625,310,'huisjesslak',`<path d="M-60 26C-60 14 40 14 60 26Z" fill="#a89a7a"/><path d="M-54 22C-62 10 -70 -6 -62 -12" stroke="#a89a7a" stroke-width="5" fill="none"/><circle cx="6" cy="-6" r="32" fill="#c8955a" stroke="#8a6036" stroke-width="2"/><path d="M6 -6m-22 0a22 22 0 1 1 22 22a14 14 0 1 1 -14 -14a7 7 0 1 1 7 7" fill="none" stroke="#8a6036" stroke-width="2.5"/>`)}
 ${kaart(875,310,'naaktslak',`<path d="M-70 20C-70 -10 -20 -16 30 -10C60 -6 76 6 76 20Z" fill="#c0612a"/><ellipse cx="0" cy="-6" rx="26" ry="10" fill="#d0713a"/><path d="M-62 4L-76 -14M-58 2L-66 -18" stroke="#c0612a" stroke-width="3"/>`)}`},
route:{titel:'Route door de tabel: de pissebed',vb:'0 0 1000 200',labels:[],
 bij:'Bij elke stap kies je a of b. De route van de pissebed is 1a → 2b → 3b → 4a.',
 svg:`<defs><marker id="pr14" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2fd0c8"/></marker></defs>
 ${[['1a','heeft poten'],['2b','meer dan 6 poten'],['3b','meer dan 8 poten'],['4a','14 poten, ovaal, grijs']].map(([s,t],i)=>`<rect x="${20+i*200}" y="60" width="170" height="80" rx="12" fill="#0f2231" stroke="#2fd0c8" stroke-width="2"/><text class="t3" text-anchor="middle" x="${105+i*200}" y="92">stap ${s}</text><text class="t2" text-anchor="middle" x="${105+i*200}" y="116">${t}</text>`).join('')}
 <g stroke="#2fd0c8" stroke-width="2.5" marker-end="url(#pr14)">${[0,1,2,3].map(i=>`<path d="M${192+i*200} 100h24"/>`).join('')}</g>
 <rect x="820" y="60" width="160" height="80" rx="12" fill="#2fd0c8"/><text class="t1" text-anchor="middle" x="900" y="106" style="fill:#06121b">pissebed</text>`},
bouw:{titel:'Insect en spin vergeleken',vb:'0 0 1000 330',
 bij:'Links een insect (mier): drie lichaamsdelen, 6 poten aan het borststuk, voelsprieten. Rechts een spin: twee lichaamsdelen, 8 poten aan het kopborststuk, geen voelsprieten.',
 svg:`<rect x="10" y="10" width="480" height="310" rx="14" fill="#0f2231" stroke="#2b4a62"/><rect x="510" y="10" width="480" height="310" rx="14" fill="#0f2231" stroke="#2b4a62"/>
 <g transform="translate(250 170) scale(2.6)"><g stroke="#3a2a1a" stroke-width="1.6" fill="none"><path d="M-8 6L-28 30M-8 6L-30 -14M0 8L-4 36M0 8L2 -22M10 6L30 30M10 6L32 -12"/></g><ellipse cx="-34" cy="2" rx="16" ry="12" fill="#9a5a2a"/><ellipse cx="0" cy="4" rx="12" ry="9" fill="#9a5a2a"/><ellipse cx="40" cy="0" rx="22" ry="15" fill="#9a5a2a"/><path d="M-46 -6L-62 -24M-44 -10L-54 -30" stroke="#9a5a2a" stroke-width="1.4"/></g>
 <g transform="translate(750 150) scale(1.9)"><g stroke="#5a4a3a" stroke-width="2" fill="none">${[-1,1].map(s=>`<path d="M0 0L${s*40} -30L${s*54} -4M0 0L${s*44} -12L${s*62} 14M0 4L${s*42} 14L${s*56} 40M0 6L${s*32} 30L${s*40} 52"/>`).join('')}</g><ellipse cx="0" cy="-2" rx="16" ry="14" fill="#8a7a6a"/><ellipse cx="0" cy="30" rx="22" ry="24" fill="#a89a7a"/></g>
 <g class="t1 m"><text x="250" y="40">insect</text><text x="750" y="40">spin</text></g>`,
 labels:[
  {t:'kop',x:162,y:175,lx:110,ly:250},
  {t:'borststuk',x:250,y:180,lx:190,ly:300},
  {t:'achterlijf',x:354,y:170,lx:340,ly:270,r:1},
  {t:'voelspriet',x:115,y:100,lx:40,ly:70,r:1},
  {t:'kopborststuk',x:750,y:146,lx:600,ly:64},
  {t:'achterlijf',x:762,y:216,lx:830,ly:300,r:1}]},
bladeren:{titel:'Bladeren bij de tabel',vb:'0 0 1000 300',labels:[],
 bij:'Van links naar rechts: grove den (naalden met twee tegelijk), paardenkastanje en es (samengesteld), zomereik en esdoorn (gelobd), beuk en berk (enkelvoudig, geen lobben).',
 svg:`<g transform="translate(70 130)"><path d="M0 70V-60" stroke="#7a5233" stroke-width="4"/>${[-50,-30,-10,10,30,50].map(y=>`<path d="M0 ${y}l-30 -26M0 ${y}l-26 -32M0 ${y}l30 -26M0 ${y}l26 -32" stroke="#2f7a3a" stroke-width="2.5"/>`).join('')}</g>
 <g transform="translate(200 140)"><path d="M0 80V0" stroke="#4f8a33" stroke-width="3"/>${[-60,-30,0,30,60].map(a=>`<ellipse cx="0" cy="-40" rx="11" ry="40" fill="#4fae58" transform="rotate(${a})"/>`).join('')}</g>
 <g transform="translate(330 140)"><path d="M0 90V-80" stroke="#4f8a33" stroke-width="3"/>${[-60,-25,10,45].map(y=>`<ellipse cx="-22" cy="${y}" rx="20" ry="8" fill="#4fae58" transform="rotate(-20 -22 ${y})"/><ellipse cx="22" cy="${y}" rx="20" ry="8" fill="#4fae58" transform="rotate(20 22 ${y})"/>`).join('')}<ellipse cx="0" cy="-92" rx="8" ry="18" fill="#4fae58"/></g>
 <g transform="translate(470 140)"><path d="M0 -80C14 -80 12 -60 24 -56C36 -50 30 -34 20 -30C34 -24 36 -6 22 -2C36 6 34 26 18 28C30 36 24 54 10 54L0 80L-10 54C-24 54 -30 36 -18 28C-34 26 -36 6 -22 -2C-36 -6 -34 -24 -20 -30C-30 -34 -36 -50 -24 -56C-12 -60 -14 -80 0 -80Z" fill="#5a9a3a"/><path d="M0 -76V90" stroke="#3a6a24" stroke-width="2"/></g>
 <g transform="translate(610 140)"><path d="M0 60L-14 30L-56 20L-40 -4L-66 -36L-26 -30L-20 -70L0 -40L20 -70L26 -30L66 -36L40 -4L56 20L14 30Z" fill="#6aa84a"/><path d="M0 60V100" stroke="#4f8a33" stroke-width="3"/></g>
 <g transform="translate(750 140)"><path d="M0 -70C40 -50 44 30 0 70C-44 30 -40 -50 0 -70Z" fill="#4f9a3a"/><path d="M0 -66V90" stroke="#2f6a24" stroke-width="2"/></g>
 <g transform="translate(890 140)"><path d="M0 -70L46 30L-46 30Z" fill="#7ab84a" stroke="#4f8a33" stroke-width="2" stroke-dasharray="3 2"/><path d="M0 30V90" stroke="#4f8a33" stroke-width="3"/></g>
 <g class="t2 m"><text x="70" y="280">grove den</text><text x="200" y="280">paardenkastanje</text><text x="330" y="280">es</text><text x="470" y="280">zomereik</text><text x="610" y="280">esdoorn</text><text x="750" y="280">beuk</text><text x="890" y="280">berk</text></g>`}
});
}
