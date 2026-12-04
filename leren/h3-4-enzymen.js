/* BioSphere Leren – 3.4 Enzymen. Opbouw: zie js/09-leren.js (varianten A, B, A2, B2, C).
   Rode draad: een gelatinepudding met verse ananas wordt niet stijf, met ananas uit blik wel.
   Overlap: eiwitten in 1.5; verbranding stap voor stap in 3.3; vertering en verteringsenzymen in 5.4; genexpressie in 6.9.
   Hier: wat een enzym is, hoe het werkt (slot-sleutel), invloed van temperatuur en pH; C: activeringsenergie, remmers, regulatie. */
{
/* ---------- A: basis/kader, leerjaar 2 ---------- */
const uA=[
 `<h2>De pudding die niet stijf wilde worden</h2>`,
 St('e',`<p>Sanne maakt een pudding met gelatine. Ze doet er stukjes verse ananas in en zet hem in de koelkast. De volgende dag is de pudding nog steeds vloeibaar! Haar broer doet hetzelfde met ananas uit blik. Zijn pudding wordt wél stijf.</p><p>Hoe kan dat? In verse ananas zit een ${Bg('enzym')}. Dat enzym knipt de gelatine in stukjes. Dan kan de pudding niet stijf worden. In de ananas uit blik is het enzym kapot gegaan door verhitting.</p>`),
 St('sv',`<p>Sanne maakt een toetje met gelatine. Ze roert er stukjes verse ananas door en zet de schaal in de koelkast. De volgende dag is het toetje nog steeds dun en vloeibaar. Haar broer maakt hetzelfde toetje, maar met ananas uit blik. Zijn toetje is mooi stijf.</p><p>Gelatine is een ${Bg('eiwit')} (${Rf('1.5')}). Lange eiwitdraden vormen in de koelkast een netwerk dat het water vasthoudt: zo wordt het toetje stijf. In verse ananas zit een ${Bg('enzym')} dat eiwitten in stukjes knipt. Dat enzym heet bromelaïne. Het knipt de gelatinedraden kapot, zodat er geen netwerk kan ontstaan. Ananas in blik is tijdens het inblikken verhit. Daardoor is het enzym kapot en werkt het niet meer.</p>`),
 {fig:'pudding'},
 `<h2>Wat is een enzym?</h2>`,
 St('e',`<p>Een ${Bg('enzym')} is een stof die een levend wezen zelf maakt. Een enzym zorgt dat een reactie veel sneller gaat. Het enzym zelf raakt niet op. Het kan steeds opnieuw zijn werk doen.</p><p>In elk organisme zitten duizenden verschillende enzymen. Ze helpen bij alles: bij het verteren van voedsel, bij verbranding en fotosynthese, bij groeien.</p>`),
 St('sv',`<p>Een ${Bg('enzym')} is een eiwit dat een reactie in een organisme <b>versnelt</b>. Zonder enzymen zouden de meeste reacties in je cellen zo langzaam gaan dat je niet zou kunnen leven. Het enzym zelf wordt bij de reactie <b>niet verbruikt</b>: na afloop is het weer net als eerst en kan het opnieuw werken. Eén enzymmolecuul kan duizenden reacties per seconde versnellen.</p><p>Elke cel maakt duizenden verschillende enzymen. Ze zijn nodig bij de vertering van voedsel (${Rf('5.4')}), bij verbranding (${Rf('3.3')}), bij fotosynthese (${Rf('3.2')}) en bij het maken van nieuwe stoffen om te groeien. De namen van enzymen eindigen vaak op <i>-ase</i>, zoals amylase en lipase.</p>`),
 `<h2>Hoe werkt een enzym, stap voor stap?</h2>`,
 St('e',`<p>Neem het enzym in je speeksel. Het knipt zetmeel in stukjes suiker. Dat gaat zo:</p><ol><li>Een stukje zetmeel botst tegen het enzym en past precies in een kuiltje van het enzym.</li><li>Het enzym knipt het zetmeel door.</li><li>De stukjes laten los.</li><li>Het enzym is weer vrij en pakt het volgende stukje zetmeel.</li></ol><p>Dat gaat razendsnel: duizenden keren per seconde. Kauw maar eens lang op een stukje brood. Na een tijdje smaakt het zoet. Dat is de suiker die het enzym heeft gemaakt.</p>`),
 St('sv',`<p>Een enzym werkt als een snelle machine aan de lopende band. Neem ${Bg('amylase')}, het enzym in je speeksel dat zetmeel afbreekt:</p><ol><li><b>Binden.</b> Enzym en zetmeel bewegen door elkaar en botsen. Past een stuk zetmeelketen in het kuiltje van het enzym, dan blijft het even vastzitten.</li><li><b>Reageren.</b> Het enzym trekt een binding in het zetmeel uit elkaar. Die reactie zou zonder enzym ook gebeuren, maar duizenden keren langzamer.</li><li><b>Loslaten.</b> De kleinere stukjes (suikers) passen niet meer goed en laten los.</li><li><b>Opnieuw.</b> Het enzym is onveranderd en pakt het volgende substraat.</li></ol><p>Eén enzymmolecuul kan zo honderden tot duizenden reacties per seconde versnellen. Daarom heb je maar weinig van elk enzym nodig. Je kunt het zelf proeven: kauw een minuut op een stukje wit brood zonder te slikken. Het gaat zoet smaken, omdat amylase zetmeel in suiker knipt.</p>`),
 `<h2>Elk enzym heeft één taak</h2>`,
 St('e',`<p>Een enzym past precies op één stof, zoals een sleutel op één slot. Daarom heeft elk enzym maar één taak. Het enzym in ananas knipt eiwitten, maar geen zetmeel. Het enzym in je speeksel knipt zetmeel, maar geen eiwitten.</p>`),
 St('sv',`<p>De stof waarop een enzym werkt, heet het ${Bg('substraat')}. De stoffen die ontstaan, heten de ${Bg('producten','product')}. Een enzym heeft een plek met een precieze vorm, waar het substraat in past. Net als een sleutel in een slot: daarom heet dit het ${Bg('slot-sleutelmodel')}. Omdat de vorm precies moet passen, werkt elk enzym maar op één soort substraat. Het enzym is <b>specifiek</b>.</p><p>Een voorbeeld: in je speeksel zit het enzym ${Bg('amylase')}. Dat knipt zetmeel (substraat) in kleinere suikers (product). Kauw maar eens een minuut op een stukje wit brood: het gaat steeds zoeter smaken.</p>`),
 {fig:'sleutel'},
 `<h2>Enzymen in en buiten de cel</h2>`,
 St('e',`<p>De meeste enzymen werken <b>in</b> je cellen. Ze helpen bijvoorbeeld bij de verbranding (${Rf('3.3')}). Maar sommige enzymen werken <b>buiten</b> de cellen. Verteringsenzymen worden gemaakt door klieren, zoals je speekselklieren. Ze werken in je mond, maag en darmen (${Rf('5.4')}).</p>`),
 St('sv',`<p>Enzymen werken op twee soorten plaatsen:</p><ul><li><b>In de cel.</b> Het grootste deel van je enzymen blijft in de cel waar het gemaakt is. Daar helpen ze bij het bouwen van stoffen en bij het afbreken van stoffen, bijvoorbeeld bij de verbranding van glucose in de mitochondriën (${Rf('3.3')}). Elke stap in die verbranding heeft een eigen enzym.</li><li><b>Buiten de cel.</b> Sommige cellen geven enzymen af. Klieren in je mond, maag, alvleesklier en darmwand maken ${Bg('verteringsenzymen','verteringsenzym')}. Die knippen het voedsel in je verteringskanaal in kleine stukjes, die door de darmwand in je bloed kunnen (${Rf('5.4')}). Schimmels en bacteriën doen het ook: ze geven enzymen af aan hun omgeving en nemen de kleine stukjes op. Zo verteert een schimmel een stuk brood van buitenaf.</li></ul><p>Enzymen zijn eiwitten. De ‘handleiding’ om ze te bouwen staat in het DNA in de kern van de cel (${Rf('2.1')}).</p>`),
 `<h2>Temperatuur</h2>`,
 St('e',`<ul><li><b>Koud</b>: een enzym werkt langzaam. Daarom bederft eten minder snel in de koelkast.</li><li><b>Lichaamstemperatuur (37 °C)</b>: de enzymen in je lichaam werken het best.</li><li><b>Heet</b>: het enzym gaat kapot. Dat kun je niet meer herstellen. Zo ging het enzym in de ananas uit blik kapot.</li></ul>`),
 St('sv',`<p>Enzymen werken het best bij één bepaalde temperatuur: de ${Bg('optimumtemperatuur')}. Voor de meeste enzymen in je lichaam is dat ongeveer 37 °C.</p><ul><li><b>Bij een lagere temperatuur</b> bewegen de moleculen langzamer en botsen enzym en substraat minder vaak. Het enzym werkt langzamer, maar gaat niet kapot. Wordt het weer warmer, dan werkt het weer goed. Daarom bewaar je eten in de koelkast: de enzymen van bacteriën en schimmels werken dan trager.</li><li><b>Bij een hogere temperatuur</b> (voor de meeste menselijke enzymen boven ongeveer 45 °C) verandert de vorm van het enzym. Het substraat past niet meer. Het enzym is ${Bg('gedenatureerd','denatureren')}. Dat is blijvend: ook als het weer afkoelt, werkt het niet meer. Zo ging het enzym in de blikananas kapot.</li></ul>`),
 {fig:'temp'},
 St('sv',`<div class="lr-ctx"><b>Proef: schuim uit een aardappel.</b> In bijna alle cellen zit het enzym ${Bg('katalase')}. Het breekt waterstofperoxide af, een giftige stof die in cellen ontstaat, tot water en zuurstof. Doe een schijfje rauwe aardappel (of een stukje rauwe lever) in een buisje met waterstofperoxide. Het gaat flink schuimen: dat zijn belletjes zuurstof. Een gloeiende houtspaander vlamt erin op. Doe je hetzelfde met een gekookt schijfje aardappel, dan gebeurt er bijna niets. Door het koken is het enzym kapot gegaan (gedenatureerd). Het gekookte schijfje is de <b>controle</b>: zo weet je zeker dat het enzym het schuim veroorzaakt en niet de aardappel zelf.</div>`),
 St('sv',`<h2>Zuur of basisch</h2><p>Ook de ${Bg('zuurgraad','pH')} (de pH) bepaalt hoe goed een enzym werkt. Elk enzym heeft een eigen ${Bg('optimum-pH')}. Amylase in je speeksel werkt het best in een neutrale omgeving (pH ongeveer 7). Het enzym ${Bg('pepsine')} in je maag knipt eiwitten en werkt juist het best in zuur maagsap (pH ongeveer 2). Bij een pH ver van het optimum verandert de vorm van het enzym en werkt het slecht of niet meer.</p>`),
 St('v',`<div class="lr-ctx"><b>Enzymen in de supermarkt.</b> In wasmiddel zitten enzymen die vlekken van eiwit (bloed, ei), vet en zetmeel afbreken. Daarom wast een ‘biologisch’ wasmiddel al schoon op 30 °C. Op 90 °C zouden die enzymen juist denatureren. Kaasmakers gebruiken het enzym stremsel om melkeiwit te laten stollen. Vleesmarinade met verse ananas of papaja maakt vlees malser: de enzymen knippen vleeseiwitten.</div>`)];

LP['3.4']={
fig:{},
begr:{
 'enzym':'Eiwit dat een reactie in een organisme versnelt, zonder zelf te worden verbruikt. Elk enzym werkt op één soort stof.',
 'eiwit':'Stof opgebouwd uit lange ketens aminozuren. Enzymen zijn eiwitten; ook gelatine is een eiwit.',
 'substraat':'De stof waarop een enzym werkt.',
 'product':'Stof die ontstaat bij een reactie die door een enzym wordt versneld.',
 'slot-sleutelmodel':'Model van de werking van een enzym: het substraat past precies in het enzym, zoals een sleutel in een slot.',
 'katalase':'Enzym in bijna alle cellen dat het giftige waterstofperoxide afbreekt tot water en zuurstof.',
 'verteringsenzym':'Enzym dat in het verteringskanaal voedingsstoffen in kleinere stoffen knipt, bijvoorbeeld amylase en pepsine.',
 'amylase':'Enzym dat zetmeel afbreekt tot kleinere suikers (maltose). Zit in speeksel en alvleessap.',
 'pepsine':'Enzym in de maag dat eiwitten afbreekt; werkt het best in zuur (pH ± 2).',
 'optimumtemperatuur':'Temperatuur waarbij een enzym het snelst werkt. Bij de meeste menselijke enzymen ongeveer 37 °C.',
 'denatureren':'Blijvend veranderen van de vorm van een eiwit (bijv. een enzym) door hitte of een sterk zure of basische omgeving. Het enzym werkt daarna niet meer.',
 'pH':'Zuurgraad: maat voor hoe zuur of basisch iets is. pH 7 is neutraal, lager is zuur, hoger is basisch.',
 'optimum-pH':'Zuurgraad waarbij een enzym het snelst werkt.',
 'gelatine':'Eiwit uit botten en huid van dieren; maakt puddingen stijf.'},
A:{min:20,
 doelen:['Je kunt uitleggen wat een enzym is en wat het doet.','Je kunt uitleggen dat elk enzym maar één taak heeft (slot en sleutel).','Je kunt beschrijven wat er met een enzym gebeurt bij kou, bij 37 °C en bij hitte.','Je kunt voorbeelden geven van enzymen in je lichaam en in het dagelijks leven.'],
 waarom:[St('e',`<p>Zonder enzymen kun je je eten niet verteren en geen energie maken. In deze paragraaf leer je wat enzymen zijn en waarom ze kapot kunnen gaan.</p>`),
  St('sv',`<p>Waarom bederft melk buiten de koelkast sneller? Waarom moet je bij koorts oppassen? En waarom wordt een pudding met verse ananas niet stijf? Het antwoord is drie keer hetzelfde: enzymen. Zonder enzymen zou geen enkele cel kunnen leven.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Brood kauwen.</b> Kauw een minuut op een stukje wit brood zonder te slikken. Het gaat zoeter smaken. Het enzym in je speeksel knipt zetmeel in suikers.</p>`,
  St('sv',`<p><b>Een appel wordt bruin.</b> Snijd je een appel door, dan wordt het snijvlak bruin. Een enzym in de appel laat stoffen reageren met zuurstof uit de lucht. Druppel je er citroensap op, dan gebeurt het veel minder: het zure sap remt het enzym.</p>`)],
 verdieping:[`<p>Bacteriën die in hete bronnen leven, hebben enzymen die bij 70 tot 100 °C nog goed werken. Biologen gebruiken zo’n enzym om in het laboratorium DNA te kopiëren bij hoge temperatuur. Zo werkt bijvoorbeeld een coronatest (PCR).</p>`],
 kennen:['Een enzym is een stof (eiwit) die een reactie versnelt en niet wordt verbruikt.','Elk enzym past op één stof, zoals een sleutel op een slot.','Kou: enzym werkt langzaam. 37 °C: best. Heet: enzym gaat blijvend kapot.',St('sv','Substraat, product, optimumtemperatuur, denatureren, pH.'),'Voorbeelden: speeksel (zetmeel → suiker), enzymen in wasmiddel, ananas.'],
 vragen:[
  {q:'Wat doet een enzym?',g:0,o:[['Het versnelt een reactie.','Zonder enzym zou de reactie heel langzaam gaan.',1],['Het levert energie.','Energie komt uit verbranding.'],['Het is voedsel voor de cel.','Een enzym wordt niet verbruikt.']]},
  {q:'Wat gebeurt er met een enzym na de reactie?',g:0,o:[['Het is nog heel en kan opnieuw werken.','Een enzym wordt niet verbruikt.',1],['Het is opgebruikt.','Een enzym raakt niet op.'],['Het is veranderd in het product.','Het substraat verandert, niet het enzym.']]},
  {q:'Waarom knipt het enzym in speeksel wel zetmeel, maar geen eiwitten?',g:1,o:[['Het past alleen op zetmeel, zoals een sleutel op één slot.','Elk enzym heeft één taak.',1],['Eiwitten zijn te groot.','Het gaat om de vorm, niet de grootte.'],['Speeksel is te zuur.','Speeksel is ongeveer neutraal.']]},
  {q:'Je kookt een enzym en laat het afkoelen. Werkt het weer?',g:2,o:[['Nee, het is blijvend kapot.','Hitte verandert de vorm van het enzym.',1],['Ja, als het weer 37 °C is.','Na hitte herstelt het niet.'],['Ja, maar langzamer.','Het werkt helemaal niet meer.']]},
  {q:'Waarom bederft vlees minder snel in de koelkast?',g:2,o:[['De enzymen van bacteriën werken langzamer bij kou.','Bacteriën groeien dan trager.',1],['Bacteriën gaan dood in de koelkast.','Ze leven nog, maar groeien langzaam.'],['De enzymen gaan kapot.','Kou maakt enzymen niet kapot.']]},
  {q:'Waarom wordt een pudding met ananas uit blik wel stijf?',g:3,o:[['Het enzym in de blikananas is door verhitting kapot.','Het kan de gelatine niet meer knippen.',1],['In blik zit geen ananas.','Het is wel ananas.'],['De koelkast maakt het enzym kapot.','Kou maakt enzymen niet kapot.']]},
  {q:'Welke stof is het substraat van amylase?',g:1,st:'sv',o:[['Zetmeel','Amylase knipt zetmeel.',1],['Suiker','Suiker is het product.'],['Eiwit','Eiwit is het substraat van pepsine.']]},
  {q:'Pepsine werkt in de maag. Wat gebeurt er als het in de dunne darm komt, waar het niet zuur is?',g:2,st:'v',o:[['Het werkt dan slecht of niet: de pH is te ver van zijn optimum.','Pepsine werkt het best bij pH ± 2.',1],['Het werkt dan beter.','Pepsine heeft juist zuur nodig.'],['Het verandert in amylase.','Een enzym verandert niet in een ander enzym.']]}]},

/* ---------- B: gt/havo/vwo, leerjaar 2 ---------- */
B:{min:25,
 doelen:['Je kunt uitleggen wat een enzym is, met de begrippen substraat en product.','Je kunt de werking en specificiteit van een enzym uitleggen met het slot-sleutelmodel.','Je kunt de invloed van temperatuur en pH op enzymen beschrijven en in een grafiek aflezen.','Je kunt verschijnselen uit het dagelijks leven verklaren met enzymwerking.'],
 waarom:[St('e',`<p>Enzymen regelen bijna alles wat er in een cel gebeurt. In deze paragraaf leer je hoe ze werken.</p>`),
  St('sv',`<p>In elke cel vinden elke seconde miljoenen reacties plaats, bij maar 37 °C. Zonder enzymen zou dat onmogelijk zijn. Wie weet hoe enzymen werken, snapt waarom hoge koorts gevaarlijk is, waarom eten in de koelkast goed blijft en waarom een wasmiddel op 30 °C schoon wast.</p>`)],
 uitleg:[...uA,
  {fig:'ph',st:'sv'}],
 voorbeelden:[`<p><b>Koorts.</b> Bij koorts stijgt je temperatuur tot 39 of 40 °C. Dat helpt je afweer. Boven 41–42 °C wordt koorts gevaarlijk: belangrijke eiwitten en enzymen in je hersenen beginnen te denatureren.</p>`,
  St('sv',`<p><b>Melk zonder lactose.</b> Melksuiker (lactose) wordt in je darm geknipt door het enzym lactase. Veel volwassenen maken weinig lactase. Ze krijgen buikpijn van melk. In lactosevrije melk heeft de fabriek de lactose al met lactase geknipt.</p>`)],
 verdieping:[`<p>Bacteriën uit hete bronnen hebben enzymen die bij 70 tot 100 °C nog werken. Zo’n enzym (Taq-polymerase) wordt gebruikt bij de PCR-techniek, waarmee je DNA kopieert, bijvoorbeeld voor een coronatest of een DNA-onderzoek bij de politie.</p>`,
  St('v',`<p>Het slot-sleutelmodel is een vereenvoudiging. In werkelijkheid verandert een enzym een beetje van vorm als het substraat bindt, zodat het nóg beter aansluit: als een handschoen om een hand. Dat heet het ‘induced fit’-model.</p>`)],
 kennen:['Enzym: eiwit dat een reactie versnelt, niet verbruikt wordt; substraat → product.','Slot-sleutelmodel; enzymen zijn specifiek.','Optimumtemperatuur (± 37 °C); kou: langzamer, omkeerbaar; hitte: denatureren, blijvend.','Optimum-pH verschilt per enzym (pepsine ± 2, amylase ± 7).','Voorbeelden: speeksel, ananas, wasmiddel, koelkast, koorts.'],
 vragen:[
  {q:'Wat is het substraat van een enzym?',g:0,o:[['De stof waarop het enzym werkt','Die past in het enzym.',1],['De stof die ontstaat','Dat is het product.'],['Het enzym zelf','Het enzym en het substraat zijn verschillende stoffen.']]},
  {q:'Waarom werkt een enzym maar op één soort substraat?',g:1,o:[['Alleen dat substraat past precies in de vorm van het enzym.','Slot-sleutelmodel.',1],['Omdat het enzym na één reactie op is.','Een enzym wordt niet verbruikt.'],['Omdat er maar één substraat in de cel zit.','Er zitten duizenden stoffen in een cel.']]},
  {q:'In een grafiek stijgt de werking van een enzym tot 37 °C en daalt daarna snel. Wat gebeurt er boven 45 °C?',g:2,o:[['Het enzym denatureert: het verandert blijvend van vorm.','Het substraat past niet meer.',1],['Het enzym slaapt.','Het is blijvend beschadigd.'],['Er is te weinig substraat.','Het gaat om het enzym.']]},
  {q:'Wat is het verschil tussen het effect van kou en van hitte op een enzym?',g:2,o:[['Kou maakt het langzamer, maar omkeerbaar; hitte maakt het blijvend kapot.','Denaturatie is blijvend.',1],['Beide maken het blijvend kapot.','Kou niet.'],['Kou maakt het sneller.','Kou maakt het langzamer.']]},
  {q:'Pepsine heeft een optimum-pH van 2. Waar werkt het?',g:2,o:[['In de maag','Maagsap is sterk zuur.',1],['In de mond','Speeksel is ongeveer neutraal.'],['In het bloed','Bloed is licht basisch (pH 7,4).']]},
  {q:'Waarom wast een biologisch wasmiddel op 30 °C beter dan op 90 °C?',g:3,o:[['De enzymen werken goed op 30 °C en denatureren op 90 °C.','Hitte maakt de enzymen kapot.',1],['Bij 90 °C gaan de vlekken nooit weg.','Heet water helpt wel, maar de enzymen werken niet meer.'],['Enzymen werken alleen in koud water.','Ze hebben een optimum, vaak rond 30–40 °C.']]},
  {q:'Je kauwt lang op wit brood en het smaakt zoeter. Welke stof is het product?',g:0,st:'sv',o:[['Suiker (maltose)','Amylase knipt zetmeel in suikers.',1],['Zetmeel','Zetmeel is het substraat.'],['Amylase','Amylase is het enzym.']]},
  {q:'Waarom is koorts boven 42 °C levensgevaarlijk?',g:3,st:'v',o:[['Eiwitten en enzymen in je lichaam gaan denatureren.','Dan werken belangrijke processen niet meer.',1],['Je gaat te snel ademen.','Dat is niet het gevaar.'],['De enzymen werken dan te snel.','Ze werken juist niet meer.']]}]},

/* ---------- A2: kader, leerjaar 4 (examenstof) ---------- */
A2:{min:25,
 voorkennis:`<p>In leerjaar 2 heb je over enzymen geleerd. Lees de uitleg nog eens door. Nieuw zijn de delen <b>Enzymen bij de vertering</b> en <b>Examen: grafieken lezen</b>.</p>`,
 doelen:['Je kunt uitleggen wat een enzym is, met substraat en product.','Je kunt uitleggen dat een enzym specifiek is (slot-sleutelmodel).','Je kunt de invloed van temperatuur en pH op een enzym beschrijven en in een grafiek aflezen.','Je kunt voorbeelden geven van verteringsenzymen en waar ze werken.'],
 uitleg:uA.concat([{fig:'ph'},
  `<h2>Enzymen bij de vertering</h2><p>Bij de vertering knippen enzymen grote voedingsstoffen in kleine stukjes die je bloed kan opnemen (${Rf('5.4')}):</p><table class="lr-tab"><tr><th>Enzym</th><th>Knipt</th><th>Waar?</th></tr><tr><td>koolhydraatverterende enzymen (bijv. amylase)</td><td>zetmeel → suikers</td><td>mond, dunne darm</td></tr><tr><td>eiwitverterende enzymen (bijv. pepsine)</td><td>eiwitten → aminozuren</td><td>maag, dunne darm</td></tr><tr><td>vetverterende enzymen (lipase)</td><td>vetten → vetzuren en glycerol</td><td>dunne darm</td></tr></table>`,
  `<h2>Examen: grafieken lezen</h2><ol><li>Kijk wat er op de assen staat.</li><li>Zoek het hoogste punt: dat is het <b>optimum</b>.</li><li>Daalt de lijn rechts heel steil bij hoge temperatuur? Dan <b>denatureert</b> het enzym.</li><li>Vergelijk twee lijnen: welk enzym werkt het best bij welke pH?</li></ol>`,
  St('sv',`<div class="lr-ctx"><b>Let op.</b> Schrijf niet ‘het enzym gaat dood’. Een enzym is een stof, het leeft niet. Schrijf: ‘het enzym denatureert’ of ‘gaat blijvend kapot’.</div>`)]),
 kennen:['Enzym: versnelt een reactie, wordt niet verbruikt; substraat → product.','Slot-sleutelmodel: elk enzym is specifiek.','Optimumtemperatuur ± 37 °C; kou: langzamer; hitte: denatureren (blijvend).','Optimum-pH: pepsine ± 2 (maag), amylase ± 7 (mond).','Verteringsenzymen voor koolhydraten, eiwitten en vetten.'],
 vragen:[
  {q:'Examenvraag: wat gebeurt er met een enzym bij 80 °C?',g:2,o:[['Het denatureert.','Het verandert blijvend van vorm.',1],['Het werkt sneller.','Boven het optimum daalt de werking.'],['Het gaat dood.','Een enzym leeft niet.']]},
  {q:'Examenvraag: welk enzym breekt eiwitten af in de maag?',g:3,o:[['Pepsine','Werkt in zuur maagsap.',1],['Amylase','Dat breekt zetmeel af.'],['Lipase','Dat breekt vetten af.']]},
  {q:'In een grafiek ligt het hoogste punt van enzym A bij pH 8. Wat betekent dat?',g:2,o:[['Enzym A werkt het best bij pH 8.','Dat is het optimum.',1],['Enzym A werkt alleen bij pH 8.','Het werkt ook bij andere pH, maar minder goed.'],['Enzym A denatureert bij pH 8.','Daar werkt het juist het best.']]},
  {q:'Wat is het product als amylase zetmeel afbreekt?',g:0,o:[['Suikers','Kleinere koolhydraten.',1],['Aminozuren','Die ontstaan uit eiwitten.'],['Vetzuren','Die ontstaan uit vetten.']]},
  {q:'Waarom werkt lipase niet op zetmeel?',g:1,o:[['Zetmeel past niet in lipase: enzymen zijn specifiek.','Slot-sleutelmodel.',1],['Lipase is te klein.','Het gaat om de vorm.'],['Zetmeel is te zuur.','Zetmeel is niet zuur.']]},
  {q:'Een enzym heeft een uur in de koelkast gestaan. Wat gebeurt er als het weer 37 °C wordt?',g:2,st:'sv',o:[['Het werkt weer normaal.','Kou maakt een enzym niet kapot.',1],['Het werkt niet meer.','Alleen hitte maakt het blijvend kapot.'],['Het werkt sneller dan eerst.','Het werkt weer net als eerst.']]}]},

/* ---------- B2: gt leerjaar 4 (examenstof) ---------- */
B2:{min:30,
 voorkennis:`<p>Je kent enzymen uit leerjaar 2. Nu pas je die kennis toe op vertering, op proeven en op grafieken zoals op het examen.</p>`,
 doelen:['Je kunt de werking van een enzym uitleggen met substraat, product en het slot-sleutelmodel.','Je kunt de invloed van temperatuur en pH verklaren en in grafieken aflezen.','Je kunt verteringsenzymen koppelen aan hun substraat, product en plaats.','Je kunt een proef met enzymen opzetten en verklaren, met een controle.'],
 uitleg:[...uA,{fig:'ph'},
  `<h2>Verteringsenzymen</h2>`,
  St('e',`<p>Bij de vertering knippen enzymen zetmeel in suikers, eiwitten in aminozuren en vetten in vetzuren en glycerol (${Rf('5.4')}).</p>`),
  St('sv',`<p>Bij de vertering (${Rf('5.4')}) breken enzymen grote moleculen af tot kleine, die door de darmwand in het bloed kunnen:</p><table class="lr-tab"><tr><th>Enzym</th><th>Substraat → product</th><th>Plaats</th><th>Optimum-pH</th></tr><tr><td>speekselamylase</td><td>zetmeel → maltose</td><td>mond</td><td>± 7</td></tr><tr><td>pepsine</td><td>eiwitten → kortere ketens</td><td>maag</td><td>± 2</td></tr><tr><td>enzymen uit alvleessap en darmsap</td><td>zetmeel, eiwitten, vetten → glucose, aminozuren, vetzuren en glycerol</td><td>dunne darm</td><td>± 8</td></tr></table><p>Gal is geen enzym: het verdeelt vet in kleine druppeltjes, zodat lipase beter kan werken.</p>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: een enzymproef.</b> Je doet zetmeeloplossing met speeksel in buisjes bij 0, 37 en 90 °C. Elke minuut neem je een druppel en test je met joodoplossing. Zolang er zetmeel is, kleurt de druppel blauwzwart. Bij 37 °C kleurt hij het snelst niet meer: het zetmeel is afgebroken. Bij 0 °C gaat het langzaam, bij 90 °C helemaal niet (gedenatureerd). Controle: een buisje met zetmeel en water in plaats van speeksel (${Rf('8.2')}).</div>`)],
 voorbeelden:[`<p><b>Lactosevrije melk.</b> Melksuiker (lactose) wordt in de darm geknipt door het enzym lactase. Veel volwassenen maken weinig lactase en krijgen buikpijn van melk. In lactosevrije melk is de lactose al in de fabriek geknipt met lactase.</p>`],
 verdieping:[`<p>Het slot-sleutelmodel is een vereenvoudiging. Een enzym verandert een beetje van vorm als het substraat bindt, zodat het nog beter aansluit, als een handschoen om een hand (‘induced fit’).</p>`],
 kennen:['Enzym, substraat, product; slot-sleutelmodel; specifiek; niet verbruikt.','Optimumtemperatuur; kou omkeerbaar; denatureren blijvend.','Optimum-pH; pepsine (maag, ± 2), amylase (mond, ± 7), darmenzymen (± 8).','Verteringsenzymen met substraat, product en plaats; gal is geen enzym.','Enzymproef met joodoplossing en controle.'],
 vragen:[
  {q:'Examenvraag: welk enzym werkt het best bij pH 2?',g:2,o:[['Pepsine','Werkt in de zure maag.',1],['Speekselamylase','Werkt bij pH ± 7.'],['Lipase','Werkt in de dunne darm bij pH ± 8.']]},
  {q:'In welk buisje is het zetmeel het eerst afgebroken: speeksel met zetmeel bij 0 °C, 37 °C of 90 °C?',g:3,o:[['37 °C','Optimumtemperatuur van speekselamylase.',1],['0 °C','Bij kou werkt het enzym langzaam.'],['90 °C','Bij 90 °C is het enzym gedenatureerd.']]},
  {q:'Wat is de functie van gal bij de vertering?',g:2,o:[['Het verdeelt vet in kleine druppeltjes, zodat lipase beter werkt.','Gal is geen enzym.',1],['Het breekt vet af tot vetzuren.','Dat doet lipase.'],['Het breekt eiwitten af.','Dat doen eiwitverterende enzymen.']]},
  {q:'Waarom werkt speekselamylase niet meer zodra het in de maag komt?',g:1,o:[['De pH in de maag (± 2) ligt ver van zijn optimum (± 7).','In het zure maagsap verandert de vorm van het enzym.',1],['Er is geen zetmeel in de maag.','Er komt wel zetmeel in de maag.'],['De maag is te warm.','De maag is ook 37 °C.']]},
  {q:'Waarvoor dient het buisje met zetmeel en water (zonder speeksel)?',g:3,o:[['Als controle: zo zie je dat het zetmeel door het enzym wordt afgebroken.','Zonder enzym blijft het zetmeel.',1],['Om te kijken of water zetmeel afbreekt bij 90 °C.','Het is een controle voor de hele proef.'],['Dat buisje is niet nodig.','Zonder controle is de conclusie onbetrouwbaar.']]},
  {q:'Wat zijn de eindproducten van de vertering van eiwitten?',g:2,st:'sv',o:[['Aminozuren','Die gaan in het bloed.',1],['Glucose','Dat komt uit koolhydraten.'],['Vetzuren','Die komen uit vetten.']]},
  {q:'Een enzym werkt na verwarming tot 70 °C en afkoelen niet meer. Hoe verklaar je dat met het slot-sleutelmodel?',g:0,st:'v',o:[['Het ‘slot’ is blijvend vervormd; het substraat past er niet meer in.','Denaturatie verandert de vorm.',1],['De ‘sleutel’ is gesmolten.','Het substraat is niet veranderd.'],['Het enzym is opgebruikt.','Een enzym wordt niet verbruikt.']]}]},

/* ---------- C: havo/vwo, leerjaar 5 (examenstof) ---------- */
C:{min:40,
 voorkennis:`<p>Je weet uit de onderbouw dat een enzym een eiwit is dat een reactie versnelt, dat het specifiek is (slot-sleutelmodel) en dat temperatuur en pH de werking beïnvloeden. Eiwitten en hun ruimtelijke structuur ken je uit ${Rf('1.5')}. Nu ga je verklaren <i>waarom</i> een enzym een reactie versnelt, en hoe de cel de enzymactiviteit regelt.</p>`,
 doelen:['Je kunt uitleggen hoe een enzym als biokatalysator de activeringsenergie verlaagt via een enzym-substraatcomplex in het actief centrum.','Je kunt de invloed van temperatuur, pH, substraat- en enzymconcentratie op de reactiesnelheid verklaren en grafieken interpreteren.','Je kunt de werking van competitieve en niet-competitieve remmers en van cofactoren uitleggen.','Je kunt uitleggen hoe een cel de activiteit van enzymen regelt, onder meer via genexpressie en terugkoppeling.'],
 waarom:`<p>De afbraak van één glucosemolecuul tot CO₂ en water gaat via tientallen stappen, elk met een eigen enzym (${Rf('3.3')}). Medicijnen als aspirine en ibuprofen werken door een enzym te remmen; sommige antibiotica remmen enzymen van bacteriën; zenuwgassen en sommige bestrijdingsmiddelen blokkeren een enzym in de zenuwen. Wie enzymwerking begrijpt, kan zulke effecten verklaren.</p>`,
 uitleg:[
  `<h2>Biokatalysator</h2>`,
  St('e',`<p>Een ${Bg('enzym')} is een ${Bg('biokatalysator')}: het verlaagt de ${Bg('activeringsenergie')}, waardoor een reactie bij 37 °C snel verloopt. Het substraat bindt in het ${Bg('actief centrum')}: er ontstaat een ${Bg('enzym-substraatcomplex')}. Daarna komen de producten vrij en is het enzym onveranderd.</p>`),
  St('sv',`<p>Ook als een reactie energie oplevert, moet er eerst een ‘drempel’ worden genomen: de ${Bg('activeringsenergie')}. Zonder hulp verlopen de meeste reacties in een cel bij 37 °C daardoor extreem langzaam. Een ${Bg('enzym')} is een ${Bg('biokatalysator')}: het <b>verlaagt de activeringsenergie</b>, zodat de reactie miljoenen keren sneller gaat. Het enzym verandert niet hoeveel energie de reactie oplevert, en ook niet de evenwichtsligging: het versnelt alleen.</p><p>Het substraat bindt in een holte met een precieze ruimtelijke vorm en lading: het ${Bg('actief centrum')}. Er ontstaat een ${Bg('enzym-substraatcomplex')}. In dat complex worden bindingen in het substraat onder spanning gezet of komen twee substraten precies goed naast elkaar te liggen. Daarna komen de producten los en is het enzym onveranderd. De vorm van het actief centrum bepaalt welk substraat past: enzymen zijn ${Bg('substraatspecifiek','specifiek')}.</p>`),
  {fig:'activering'},
  {fig:'sleutel'},
  `<h2>Factoren die de reactiesnelheid bepalen</h2>`,
  St('e',`<ul><li><b>Temperatuur</b>: hoger → sneller (meer botsingen), tot het optimum; daarboven ${Bg('denatureren')}.</li><li><b>pH</b>: elk enzym heeft een ${Bg('optimum-pH')}; afwijking verandert de lading in het actief centrum.</li><li><b>Substraatconcentratie</b>: meer substraat → sneller, tot alle enzymen bezet zijn (verzadiging).</li><li><b>Enzymconcentratie</b>: bij voldoende substraat evenredig met de hoeveelheid enzym.</li></ul>`),
  St('sv',`<ul><li><b>Temperatuur.</b> Bij een hogere temperatuur bewegen moleculen sneller en botsen enzym en substraat vaker: de reactie gaat sneller. Boven de ${Bg('optimumtemperatuur')} worden waterstofbruggen en andere zwakke bindingen in het enzym verbroken. De ruimtelijke structuur en dus het actief centrum veranderen: het enzym ${Bg('denatureert','denatureren')}. Dat is meestal onomkeerbaar.</li><li><b>pH.</b> De pH beïnvloedt de lading van aminozuren in het enzym, vooral in het actief centrum. Ver van de ${Bg('optimum-pH')} past het substraat minder goed of denatureert het enzym.</li><li><b>Substraatconcentratie.</b> Meer substraat geeft meer botsingen, dus een hogere snelheid. Maar als alle actieve centra bezet zijn, helpt extra substraat niet meer: de snelheid bereikt een maximum (verzadiging).</li><li><b>Enzymconcentratie.</b> Bij een overmaat substraat is de snelheid evenredig met de hoeveelheid enzym.</li></ul>`),
  {fig:'temp'},{fig:'ph'},{fig:'verzadiging',st:'sv'},
  `<h2>Remmers en cofactoren</h2>`,
  St('e',`<p>Een ${Bg('competitieve remmer')} lijkt op het substraat en bezet het actief centrum. Een ${Bg('niet-competitieve remmer')} bindt elders en vervormt het enzym. Veel enzymen hebben een ${Bg('cofactor')} nodig: een metaalion of een ${Bg('co-enzym')} (vaak afgeleid van een vitamine).</p>`),
  St('sv',`<p>Stoffen kunnen de werking van een enzym verminderen:</p><ul><li>Een ${Bg('competitieve remmer')} lijkt in vorm op het substraat en bindt in het actief centrum. Remmer en substraat ‘concurreren’. Bij een hoge substraatconcentratie wint het substraat vaker: het effect van de remmer wordt kleiner.</li><li>Een ${Bg('niet-competitieve remmer')} bindt op een andere plaats van het enzym en verandert daardoor de vorm van het actief centrum. Extra substraat helpt dan niet.</li></ul><p>Veel enzymen werken pas met een hulpstof, een ${Bg('cofactor')}: een metaalion (zoals Mg²⁺, Zn²⁺ of Fe²⁺) of een organisch ${Bg('co-enzym')}. Veel co-enzymen zijn gemaakt van vitaminen, zoals NAD⁺ (uit vitamine B3, ${Rf('3.3')}). Daarom kan een vitaminetekort de stofwisseling verstoren (${Rf('5.3')}).</p>`),
  {fig:'remmer'},
  St('sv',`<h2>Regeling van enzymactiviteit</h2><p>Een cel regelt welke reacties hoe snel verlopen:</p><ul><li><b>Hoeveel enzym er is</b>, via ${Bg('genexpressie')}: genen voor een enzym worden aan- of uitgezet (${Rf('6.9')}). Zo maakt een bacterie pas lactose-afbrekende enzymen als er lactose is.</li><li><b>Hoe actief het enzym is.</b> Veel enzymen worden gemaakt als inactieve voorloper, zoals pepsinogeen, dat pas in de zure maag wordt omgezet in actief pepsine. Zo verteert de maag zichzelf niet.</li><li><b>Terugkoppeling.</b> In een reeks reacties (A → B → C → D) remt het eindproduct D vaak het eerste enzym. Is er genoeg D, dan stopt de productie: ${Bg('negatieve terugkoppeling')}.</li><li><b>Compartimenten.</b> Enzymen liggen in een bepaald organel, zoals de enzymen van de citroenzuurcyclus in de matrix van het mitochondrion.</li></ul>`),
  St('v',`<div class="lr-ctx"><b>Examenvaardigheid: grafieken met remmers.</b> In een grafiek van reactiesnelheid tegen substraatconcentratie komt de lijn met een competitieve remmer bij hoge substraatconcentratie (bijna) even hoog uit als zonder remmer. Met een niet-competitieve remmer blijft het maximum lager. Benoem in je antwoord wat er met het actief centrum gebeurt.</div>`),
  {v:1,html:`<div class="lr-box lr-vwo"><h3>Vwo: induced fit en allosterische regulatie</h3><p>Het slot-sleutelmodel is te star. Volgens het <b>induced-fit-model</b> past het actief centrum zich bij binding aan het substraat een beetje aan, waardoor de overgangstoestand van de reactie wordt gestabiliseerd. Veel regelenzymen zijn <b>allosterische enzymen</b>: ze hebben naast het actief centrum een regulatieplaats. Binding van een activator of remmer daar verschuift het enzym tussen een actieve en een inactieve vorm. Bij eindproductremming bindt het eindproduct van een reactieketen allosterisch aan het eerste enzym. Een voorbeeld: ATP remt allosterisch een sleutelenzym van de glycolyse (fosfofructokinase); bij veel ATP gaat de afbraak van glucose dus langzamer (${Rf('3.5')}).</p></div>`}],
 voorbeelden:[`<p><b>Methanolvergiftiging.</b> Methanol wordt door het enzym alcoholdehydrogenase omgezet in giftig formaldehyde en mierenzuur, wat blindheid kan veroorzaken. Artsen geven als tegengif ethanol of het medicijn fomepizol. Die binden in het actief centrum van hetzelfde enzym: competitieve remming. Zo wordt de methanol langzaam en onschadelijk uitgescheiden.</p>`,
  St('sv',`<p><b>Pijnstillers.</b> Aspirine remt blijvend het enzym COX, dat stoffen maakt die pijn, koorts en ontsteking veroorzaken. Ibuprofen remt hetzelfde enzym tijdelijk.</p>`)],
 verdieping:[`<p>Niet alle biokatalysatoren zijn eiwitten. In ribosomen wordt de peptidebinding tussen aminozuren gevormd door RNA, niet door eiwit. Zulke katalytische RNA-moleculen heten ribozymen. Ze ondersteunen de hypothese van een ‘RNA-wereld’ aan het begin van het leven (${Rf('1.6')}).</p>`],
 kennen:['Biokatalysator; activeringsenergie verlaagd; actief centrum; enzym-substraatcomplex; specificiteit.','Invloed van temperatuur (botsingen, denaturatie), pH, substraatconcentratie (verzadiging) en enzymconcentratie.','Competitieve en niet-competitieve remming; cofactoren en co-enzymen (vitaminen).','Regeling: genexpressie, inactieve voorlopers, eindproductremming (negatieve terugkoppeling), compartimenten.',St('v','Grafieken met en zonder remmer interpreteren.')],
 begr:{
  'biokatalysator':'Stof uit een organisme (meestal een enzym) die een reactie versnelt door de activeringsenergie te verlagen, zonder zelf te worden verbruikt.',
  'activeringsenergie':'Energie die nodig is om een reactie op gang te brengen. Een enzym verlaagt de activeringsenergie.',
  'actief centrum':'Plaats in een enzym met een precieze vorm en lading, waar het substraat bindt en de reactie plaatsvindt.',
  'enzym-substraatcomplex':'Tijdelijke verbinding van enzym en substraat in het actief centrum.',
  'specifiek':'Een enzym werkt alleen op één (soort) substraat, door de vorm van het actief centrum.',
  'competitieve remmer':'Stof die op het substraat lijkt en het actief centrum bezet; het effect neemt af bij meer substraat.',
  'niet-competitieve remmer':'Stof die buiten het actief centrum bindt en de vorm van het enzym verandert; extra substraat helpt niet.',
  'cofactor':'Niet-eiwit hulpstof die een enzym nodig heeft om te werken: een metaalion of een co-enzym.',
  'co-enzym':'Organische cofactor, vaak gemaakt van een vitamine, bijvoorbeeld NAD⁺.',
  'genexpressie':'Het aflezen van een gen en het maken van het eiwit (bijv. enzym) waarvoor het codeert.',
  'negatieve terugkoppeling':'Het gevolg remt de oorzaak; bijvoorbeeld een eindproduct remt het eerste enzym van zijn eigen productieroute.'},
 vragen:[
  {q:'Hoe versnelt een enzym een reactie?',g:0,o:[['Het verlaagt de activeringsenergie.','Zo verloopt de reactie bij 37 °C snel.',1],['Het levert extra energie aan de reactie.','Een enzym levert geen energie.'],['Het verhoogt de temperatuur.','De temperatuur blijft gelijk.']]},
  {q:'Verandert een enzym de hoeveelheid energie die een reactie oplevert?',g:0,o:[['Nee, alleen de snelheid verandert.','De begin- en eindtoestand blijven gelijk.',1],['Ja, er komt meer energie vrij.','De opbrengst verandert niet.'],['Ja, er komt minder energie vrij.','De opbrengst verandert niet.']]},
  {q:'Waarom daalt de reactiesnelheid boven de optimumtemperatuur?',g:1,o:[['Zwakke bindingen in het enzym verbreken; het actief centrum verandert van vorm (denaturatie).','Het substraat past niet meer.',1],['De moleculen bewegen langzamer.','Ze bewegen juist sneller.'],['Het substraat wordt verbruikt.','Dat is niet de reden van de daling.']]},
  {q:'Je verhoogt de substraatconcentratie, maar de snelheid stijgt niet meer. Wat is de verklaring?',g:1,o:[['Alle actieve centra zijn bezet: het enzym is verzadigd.','Meer enzym zou wel helpen.',1],['Het enzym is gedenatureerd.','Dan zou de snelheid dalen.'],['Er is te veel product.','Dat is bij deze grafiek niet de verklaring.']]},
  {q:'Het effect van een remmer verdwijnt bijna bij een heel hoge substraatconcentratie. Wat voor remmer is het?',g:2,o:[['Een competitieve remmer','Substraat en remmer concurreren om het actief centrum.',1],['Een niet-competitieve remmer','Dan helpt extra substraat niet.'],['Een cofactor','Een cofactor helpt het enzym juist.']]},
  {q:'Waarom kan een tekort aan vitamine B de stofwisseling verstoren?',g:2,o:[['Veel co-enzymen worden van B-vitaminen gemaakt; zonder co-enzym werken enzymen niet.','Bijvoorbeeld NAD⁺ in de dissimilatie.',1],['Vitamine B is een brandstof.','Vitaminen leveren geen energie.'],['Vitamine B is zelf een enzym.','Het is een bouwsteen voor co-enzymen.']]},
  {q:'Waarom maakt de maag pepsinogeen in plaats van pepsine?',g:3,o:[['Zo verteert de cel die het maakt zichzelf niet; pas in het zure maagsap wordt het actief.','Een inactieve voorloper.',1],['Pepsinogeen werkt sneller.','Het werkt pas na omzetting.'],['Pepsine is een vitamine.','Pepsine is een enzym.']]},
  {q:'In een reeks A → B → C → D remt D het enzym dat A omzet. Wat is het gevolg als er veel D is?',g:3,st:'sv',o:[['De productie van D vertraagt: negatieve terugkoppeling.','Zo wordt niet meer D gemaakt dan nodig.',1],['Er wordt meer D gemaakt.','Juist minder.'],['A wordt sneller omgezet.','Het enzym voor A wordt geremd.']]},
  {q:'Een patiënt met methanolvergiftiging krijgt ethanol. Waarom helpt dat?',g:2,st:'v',o:[['Ethanol bezet als competitieve remmer het actief centrum van het enzym dat methanol omzet in giftige stoffen.','Er ontstaan minder giftige stoffen.',1],['Ethanol breekt methanol af.','Ethanol remt juist de afbraak.'],['Ethanol denatureert het enzym.','Het concurreert om het actief centrum.']]}]}
};

/* ---------- uitlegtekeningen 3.4 ---------- */
const mk=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const enz=(x,y,f)=>`<path transform="translate(${x} ${y})" d="M-80 -10C-80 -60 80 -60 80 -10V50H-80Z M-24 -40H24V-10L0 6L-24 -10Z" fill-rule="evenodd" fill="${f||'#2fd0c8'}" stroke="#0e7d78" stroke-width="3"/>`;
const sub=(x,y)=>`<path transform="translate(${x} ${y})" d="M-24 -10L0 6L24 -10V-44H-24Z" fill="#f2bf55" stroke="#a8844a" stroke-width="3"/><path transform="translate(${x} ${y})" d="M0 -44V6" stroke="#a8844a" stroke-width="2" stroke-dasharray="5 4"/>`;
const as=(x0,y0,w,h,xl,yl)=>`<path d="M${x0} ${y0-h}V${y0}H${x0+w}" stroke="#9db0c2" stroke-width="2.5" fill="none" marker-end="url(#ax34)"/><text class="t2" x="${x0+w-160}" y="${y0+46}">${xl}</text><text class="t2" x="${x0-10}" y="${y0-h-12}">${yl}</text>`;
const kom=(x,y,vast)=>`<path d="M${x-90} ${y}H${x+90}C${x+86} ${y+60} ${x+50} ${y+80} ${x} ${y+80}S${x-86} ${y+60} ${x-90} ${y}Z" fill="#c9d6e0" opacity=".9"/><path d="M${x-80} ${y+8}H${x+80}C${x+74} ${y+50} ${x+44} ${y+70} ${x} ${y+70}S${x-74} ${y+50} ${x-80} ${y+8}Z" fill="#e05570" opacity="${vast?1:.75}"/>${vast?`<path d="M${x-60} ${y-28}C${x-60} ${y-50} ${x+60} ${y-50} ${x+60} ${y-28}V${y+8}H${x-60}Z" fill="#e05570"/>`:`<path d="M${x-80} ${y+8}C${x-40} ${y+16} ${x+40} ${y} ${x+80} ${y+8}" stroke="#ff8aa0" stroke-width="3" fill="none"/>`}`;
const ananas=(x,y)=>`<g fill="#f2d05a" stroke="#b8932a" stroke-width="2">${[[-20,0],[0,-6],[20,2],[-8,10]].map(([a,b])=>`<path d="M${x+a-12} ${y+b}L${x+a} ${y+b-14}L${x+a+12} ${y+b}L${x+a} ${y+b+14}Z"/>`).join('')}</g>`;
Object.assign(LP['3.4'].fig,{
pudding:{titel:'Gelatinepudding met verse ananas en met ananas uit blik',vb:'0 0 1000 320',
 bij:'Links: verse ananas bevat een actief enzym dat de eiwitdraden van gelatine knipt; de pudding blijft vloeibaar. Rechts: in ananas uit blik is het enzym door verhitting gedenatureerd; de pudding wordt stijf.',
 svg:`${kom(260,170,0)}${ananas(250,176)}${kom(740,170,1)}${ananas(740,126)}
 <g class="t1" text-anchor="middle"><text x="260" y="40">verse ananas</text><text x="740" y="40">ananas uit blik (verhit)</text></g>
 <g class="t2" text-anchor="middle"><text x="260" y="290">blijft vloeibaar</text><text x="740" y="290">wordt stijf</text></g>`,
 labels:[{t:'enzym',x:250,y:176,lx:360,ly:110,r:1},{t:'gelatine',x:700,y:180,lx:840,ly:90,r:1},{t:'denatureren',k:'denatureren',x:752,y:130,lx:840,ly:150,r:1,v:['B','A2','B2','C']}]},
sleutel:{titel:'Slot-sleutelmodel: zo werkt een enzym',vb:'0 0 1000 300',
 alleen:{oA:['A'],oB:['B','A2','B2'],oC:['C']},
 bij:'1. Het substraat past precies in het enzym. 2. Enzym en substraat vormen even een geheel. 3. Het substraat is geknipt tot producten; het enzym is onveranderd en kan opnieuw.',
 svg:`<defs>${mk('ps34','#e8f0f6')}</defs>
 ${enz(160,190)}${sub(160,80)}<path d="M160 120V140" stroke="#e8f0f6" stroke-width="2.5" marker-end="url(#ps34)"/>
 ${enz(500,190)}${sub(500,184)}
 ${enz(840,190)}<g transform="translate(-10 -40) rotate(-20 800 100)"><path d="M776 100L800 116V82H776Z" fill="#f2bf55" stroke="#a8844a" stroke-width="3"/></g><g transform="translate(20 -40) rotate(20 880 100)"><path d="M880 100L904 84V118H880Z" fill="#f2bf55" stroke="#a8844a" stroke-width="3"/></g>
 <g stroke="#e8f0f6" stroke-width="3" marker-end="url(#ps34)"><path d="M270 180H380"/><path d="M610 180H720"/></g>
 <g class="t1" text-anchor="middle"><text x="160" y="276">1</text><text x="500" y="276">2</text><text x="840" y="276">3</text></g>
 <g class="oB oC t2" text-anchor="middle"><text x="500" y="296">enzym-substraat samen</text></g>`,
 labels:[
  {t:'enzym',x:110,y:200,lx:40,ly:110,r:1},
  {t:'substraat',x:160,y:60,lx:230,ly:40,r:1,v:['B','A2','B2','C']},
  {t:'product',x:800,y:60,lx:700,ly:40,r:1,v:['B','A2','B2','C']},
  {t:'actief centrum',x:160,y:165,lx:230,ly:110,r:1,v:['C']},
  {t:'enzym-substraatcomplex',x:500,y:200,lx:560,ly:110,r:1,v:['C']}]},
temp:{titel:'Werking van een enzym bij verschillende temperaturen',vb:'0 0 1000 340',
 bij:'De werking neemt toe met de temperatuur tot het optimum (± 37 °C bij menselijke enzymen). Daarboven denatureert het enzym en daalt de werking snel. Kou maakt het enzym langzamer, maar niet kapot.',
 svg:`<defs>${mk('ax34','#9db0c2')}</defs>${as(100,290,820,250,'temperatuur (°C) →','enzymwerking')}
 <path d="M100 285C250 270 340 200 430 90C455 58 485 58 510 90C540 140 560 240 590 285" stroke="#2fd0c8" stroke-width="4" fill="none"/>
 <g class="t2" text-anchor="middle">${[0,10,20,30,40,50,60,70].map((t,i)=>`<text x="${100+i*100}" y="310">${t}</text>`).join('')}</g>
 <path d="M470 66V290" stroke="#f2bf55" stroke-width="1.5" stroke-dasharray="6 5"/><text class="t3" x="480" y="56">optimum ± 37 °C</text>
 <g class="t2"><text x="160" y="240">langzaam</text><text x="640" y="200">kapot</text></g>`,
 labels:[{t:'optimumtemperatuur',x:470,y:70,lx:700,ly:90,r:1},{t:'denatureren',x:556,y:210,lx:700,ly:150,r:1}]},
ph:{titel:'Optimum-pH van drie verteringsenzymen',vb:'0 0 1000 340',
 bij:'Elk enzym werkt het best bij een eigen pH. Pepsine werkt in de zure maag (± 2), speekselamylase in de mond (± 7), enzymen uit de alvleesklier in de dunne darm (± 8).',
 svg:`<defs>${mk('ax34','#9db0c2')}</defs>${as(100,290,820,250,'pH →','enzymwerking')}
 <g class="t2" text-anchor="middle">${[1,2,3,4,5,6,7,8,9,10,11].map(p=>`<text x="${100+(p-1)*80}" y="310">${p}</text>`).join('')}</g>
 <path d="M100 280C140 220 160 90 180 90S220 220 300 285" stroke="#e05570" stroke-width="4" fill="none"/>
 <path d="M420 285C480 230 520 100 580 100S660 230 720 285" stroke="#2fd0c8" stroke-width="4" fill="none"/>
 <path d="M500 285C580 230 610 80 660 80S740 230 800 285" stroke="#f2bf55" stroke-width="4" fill="none"/>
 <g class="t3"><text x="140" y="74" style="fill:#e05570">pepsine</text><text x="430" y="92" style="fill:#2fd0c8">speekselamylase</text><text x="680" y="70">darmenzymen</text></g>`,
 labels:[{t:'pepsine',x:180,y:92,lx:260,ly:140,r:1},{t:'amylase',x:580,y:102,lx:400,ly:160,r:1},{t:'optimum-pH',x:660,y:82,lx:800,ly:140,r:1}]},
activering:{titel:'Een enzym verlaagt de activeringsenergie',vb:'0 0 1000 340',
 bij:'Zonder enzym (oranje) moet een hoge energiedrempel worden genomen. Met enzym (turquoise) is de drempel veel lager, dus de reactie verloopt veel sneller. De energie van begin- en eindstoffen verandert niet.',
 svg:`<defs>${mk('ax34b','#9db0c2')}${mk('pa34','#e8f0f6')}</defs><path d="M100 30V290H920" stroke="#9db0c2" stroke-width="2.5" fill="none" marker-end="url(#ax34b)"/>
 <path d="M100 160H250C360 160 380 50 470 50S600 240 700 240H900" stroke="#f2bf55" stroke-width="4" fill="none"/>
 <path d="M100 160H250C340 160 380 120 470 120S600 240 700 240H900" stroke="#2fd0c8" stroke-width="4" fill="none"/>
 <g stroke="#e8f0f6" stroke-width="2" marker-end="url(#pa34)"><path d="M440 160V58"/><path d="M500 160V128"/></g><path d="M250 160H560" stroke="#9db0c2" stroke-dasharray="5 5"/>
 <g class="t2"><text x="110" y="150">substraat</text><text x="760" y="230">producten</text><text x="760" y="320">reactieverloop →</text><text x="90" y="22">energie</text></g>
 <g class="t3"><text x="300" y="40">zonder enzym</text><text x="560" y="116" style="fill:#2fd0c8">met enzym</text></g>`,
 labels:[{t:'activeringsenergie',x:440,y:110,lx:200,ly:260,r:1}]},
verzadiging:{titel:'Reactiesnelheid en substraatconcentratie',vb:'0 0 1000 320',
 bij:'Bij weinig substraat stijgt de snelheid met de substraatconcentratie. Als alle actieve centra bezet zijn, bereikt de snelheid een maximum: het enzym is verzadigd. Met meer enzym ligt het maximum hoger.',
 svg:`<defs>${mk('ax34c','#9db0c2')}</defs><path d="M100 30V270H920" stroke="#9db0c2" stroke-width="2.5" fill="none" marker-end="url(#ax34c)"/>
 <path d="M100 270C200 120 320 70 500 62S800 60 900 60" stroke="#2fd0c8" stroke-width="4" fill="none"/>
 <path d="M100 270C220 170 320 140 500 134S800 132 900 132" stroke="#f2bf55" stroke-width="4" fill="none"/>
 <g class="t3"><text x="760" y="50" style="fill:#2fd0c8">2× zoveel enzym</text><text x="760" y="122">enzym</text></g>
 <g class="t2"><text x="640" y="300">substraatconcentratie →</text><text x="90" y="22">reactiesnelheid</text></g>`,
 labels:[]},
remmer:{titel:'Competitieve en niet-competitieve remming',vb:'0 0 1000 300',
 bij:'Links: een competitieve remmer (rood) lijkt op het substraat en bezet het actief centrum. Rechts: een niet-competitieve remmer bindt elders en vervormt het actief centrum, zodat het substraat niet meer past.',
 svg:`${enz(250,180)}<path d="M226 170L250 186L274 170V140H226Z" fill="#e05555" stroke="#8e2f3a" stroke-width="3"/>${sub(360,80)}
 <path transform="translate(750 180)" d="M-80 -10C-80 -60 80 -60 80 -10V50H-80Z M-30 -42H18V-14L-4 0L-30 -14Z" fill-rule="evenodd" fill="#2fd0c8" stroke="#0e7d78" stroke-width="3"/><circle cx="830" cy="210" r="16" fill="#e05555" stroke="#8e2f3a" stroke-width="3"/>${sub(650,80)}
 <g class="t1" text-anchor="middle"><text x="250" y="270">competitief</text><text x="750" y="270">niet-competitief</text></g>`,
 labels:[{t:'competitieve remmer',x:250,y:160,lx:60,ly:60,r:1},{t:'niet-competitieve remmer',x:830,y:210,lx:780,ly:40,r:1},{t:'actief centrum',x:744,y:160,lx:560,ly:250,r:1}]}
});
}
