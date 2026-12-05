/* BioSphere Leren – 5.1 Skelet, bot en gewrichten. Opbouw: zie js/09-leren.js (varianten A, B, A2, B2; geen C volgens de indeling).
   Rode draad: Sem valt met zijn skateboard en breekt zijn pols. Op de röntgenfoto zie je botten, gewrichten en de breuk.
   Overlap: weefsels (beenweefsel, kraakbeen) in 2.3; inwendig/uitwendig skelet bij dieren in 4.2; spieren en pezen in 5.2;
   calcium en vitamine D in 5.3; rode bloedcellen uit het beenmerg in 5.6. */
{
const bot='#e8dcc0',bs='#b8a57e';
const B=(x1,y1,x2,y2,w)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${bs}" stroke-width="${w+3}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${bot}" stroke-width="${w}" stroke-linecap="round"/>`;
const ribben=[0,1,2,3,4,5,6,7,8].map(i=>{const y=156+i*14,w=58+Math.min(i,5)*6-(i>6?(i-6)*10:0);return `<path d="M496 ${y}C${496-w} ${y-10} ${500-w-8} ${y+26} ${488-w/3} ${y+34}" stroke="${bot}" stroke-width="5" fill="none"/>`}).join('');
const arm=`${B(430,146,408,268,11)}${B(398,272,378,388,6)}${B(412,272,396,390,7)}
 <g fill="${bot}" stroke="${bs}">${[[378,398],[388,396],[398,398],[383,407],[394,407]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
 ${[[372,412,362,452],[380,414,376,462],[389,414,390,466],[398,413,402,460],[367,405,348,428]].map(([a,b,c,d])=>B(a,b,c,d,4)).join('')}
 ${B(462,372,456,508,13)}<ellipse cx="456" cy="520" rx="9" ry="11" fill="${bot}" stroke="${bs}"/>${B(460,530,464,648,10)}${B(444,532,440,646,5)}
 <path d="M440 652L410 668L470 670L472 652Z" fill="${bot}" stroke="${bs}"/>`;

const uA=[
 `<h2>Au, mijn pols!</h2>`,
 St('e',`<p>Sem doet een trucje op zijn skateboard. Hij valt en vangt zich op met zijn hand. Zijn pols doet heel erg pijn en wordt dik. In het ziekenhuis maken ze een ${Bg('röntgenfoto')}. Daarop zie je zijn botten wit. In een van de botten van zijn onderarm zit een scheur: het bot is gebroken.</p><p>Sem krijgt gips. Na zes weken is het bot weer heel. Hoe kan dat? En waarom breekt een bot niet elke keer als je valt? Dat leer je in deze paragraaf.</p>`),
 St('sv',`<p>Sem doet een ollie op zijn skateboard, landt verkeerd en vangt zich op met gestrekte arm. Zijn pols zwelt op en doet vreselijk pijn. Op de ${Bg('röntgenfoto')} in het ziekenhuis zijn de botten wit, want röntgenstraling gaat slecht door de kalk in bot. Vlak boven zijn pols loopt een donkere lijn dwars door het ${Bg('spaakbeen')}: een botbreuk.</p><p>De arts zegt: ‘Over zes weken is dit weer helemaal vastgegroeid.’ Bot is dus geen dood materiaal, maar levend weefsel dat kan groeien en zichzelf kan herstellen. In deze paragraaf leer je hoe je skelet is gebouwd, waarom bot hard én een beetje buigzaam is, en hoe je botten met ${Bg('gewrichten','gewricht')} kunnen bewegen.</p>`),
 `<h2>Wat doet je skelet?</h2>`,
 St('e',`<p>Je ${Bg('skelet')} (geraamte) bestaat uit ongeveer 206 botten. Het heeft drie belangrijke taken:</p><ol><li><b>Steun.</b> Je skelet houdt je lichaam overeind en geeft het een vorm.</li><li><b>Bescherming.</b> Je ${Bg('schedel')} beschermt je hersenen. Je ${Bg('ribben','rib')} beschermen je hart en longen.</li><li><b>Beweging.</b> Spieren zitten vast aan botten. Als een spier trekt, beweegt het bot (${Rf('5.2')}).</li></ol><p>Je skelet zit binnen in je lichaam. Dat heet een ${Bg('inwendig skelet')}. Een kever heeft een harde buitenkant: een uitwendig skelet (${Rf('4.2')}).</p>`),
 St('sv',`<p>Je ${Bg('skelet')} bestaat uit ongeveer 206 botten (een baby heeft er meer dan 270; tijdens het groeien vergroeien er veel). Samen met je spieren vormt het je ${Bg('bewegingsstelsel')}. Het skelet heeft vier taken:</p><table class="lr-tab"><tr><th>Taak</th><th>Voorbeeld</th></tr><tr><td><b>steun en vorm</b></td><td>je wervelkolom en benen dragen je gewicht</td></tr><tr><td><b>bescherming</b></td><td>schedel om de hersenen, ribben en borstbeen om hart en longen, wervels om het ruggenmerg</td></tr><tr><td><b>beweging</b></td><td>spieren zitten met pezen vast aan botten en trekken eraan (${Rf('5.2')})</td></tr><tr><td><b>aanmaak van bloedcellen</b></td><td>in het ${Bg('rode beenmerg')} worden elke seconde miljoenen bloedcellen gemaakt (${Rf('5.6')})</td></tr></table><p>Je hebt een ${Bg('inwendig skelet')}: het groeit met je mee. Insecten hebben een uitwendig skelet dat ze moeten afwerpen om te groeien (${Rf('4.2')}).</p>`),
 `<h2>De delen van je skelet</h2>`,
 St('e',`<p>Je skelet heeft drie grote delen:</p><ul><li>de <b>${Bg('schedel')}</b> om je hersenen;</li><li>de <b>romp</b>: je ${Bg('wervelkolom')} (ruggengraat), je ${Bg('ribben','rib')} en je ${Bg('borstbeen')};</li><li>de <b>ledematen</b>: je armen en benen.</li></ul><p>Je armen zitten aan je romp vast met je ${Bg('sleutelbeen')} en je ${Bg('schouderblad')}. Je benen zitten vast aan je ${Bg('bekken')}. Bekijk de tekening en tik op de namen.</p>`),
 St('sv',`<p>Je skelet bestaat uit drie delen:</p><ul><li><b>${Bg('schedel')}</b>: schedelbeenderen die de hersenen omsluiten, plus de gezichtsbeenderen en de onderkaak (het enige beweegbare bot van je schedel);</li><li><b>romp</b>: de ${Bg('wervelkolom')} van 33–34 ${Bg('wervels','wervel')}, 12 paar ${Bg('ribben','rib')} en het ${Bg('borstbeen')}. Ribben en borstbeen vormen samen de borstkas;</li><li><b>ledematen</b>: armen en benen, die met een <b>gordel</b> aan de romp vastzitten. De <b>schoudergordel</b> bestaat uit ${Bg('sleutelbeen')} en ${Bg('schouderblad')}; de <b>bekkengordel</b> is het ${Bg('bekken')}.</li></ul><p>In je arm zit één bot in de bovenarm (${Bg('opperarmbeen')}) en twee in de onderarm (${Bg('spaakbeen')} aan de duimkant en ${Bg('ellepijp')} aan de pinkkant). Je been is net zo gebouwd: ${Bg('dijbeen')}, en in het onderbeen ${Bg('scheenbeen')} (dik, aan de binnenkant) en ${Bg('kuitbeen')} (dun, aan de buitenkant). Voor de knie ligt de ${Bg('knieschijf')}.</p>`),
 {fig:'skelet'},
 St('sv',`<div class="lr-ctx"><b>Je wervelkolom: een dubbele S.</b> Van opzij gezien is je wervelkolom niet recht, maar S-vormig gebogen. Je hebt 7 halswervels, 12 borstwervels (met ribben), 5 lendenwervels, het heiligbeen (5 vergroeide wervels) en het stuitje. Door de S-vorm vangt je wervelkolom schokken op, net als een veer. Tussen de wervels liggen ${Bg('tussenwervelschijven','tussenwervelschijf')} van kraakbeen: schokdempers die ook buigen mogelijk maken. Door een gat in elke wervel loopt het ruggenmerg (${Rf('5.9')}).</div>`),
 `<h2>Bot: hard én een beetje buigzaam</h2>`,
 St('e',`<p>Bot is hard, maar niet zo bros als glas. Dat komt doordat er twee stoffen in zitten:</p><ul><li>${Bg('kalkzouten','kalkzout')} maken bot <b>hard</b> en stevig;</li><li>${Bg('lijmstof')} maakt bot een beetje <b>buigzaam</b>, zodat het niet meteen breekt.</li></ul><p>Tussen die stoffen leven ${Bg('beencellen','beencel')}. Die maken het bot en kunnen het ook herstellen.</p><p>Kinderen hebben veel lijmstof in hun botten. Hun botten buigen daardoor makkelijk. Oude mensen hebben minder lijmstof. Hun botten breken sneller.</p>`),
 St('sv',`<p>${Bg('Beenweefsel')} bestaat uit ${Bg('beencellen','beencel')} met daartussen veel ${Bg('tussencelstof')} (${Rf('2.3')}). In die tussencelstof zitten twee stoffen:</p><ul><li><b>${Bg('kalkzouten','kalkzout')}</b> (vooral calciumfosfaat): maken bot hard en drukvast;</li><li><b>${Bg('lijmstof')}</b> (collageen, een eiwit): maakt bot taai en een beetje buigzaam, zodat het niet bij elke klap breekt.</li></ul><p>Het is net gewapend beton: beton (kalk) kan veel druk hebben, de staaldraden (lijmstof) zorgen dat het niet knapt als het buigt.</p><p>De verhouding verandert met je leeftijd. Bij een kind is er relatief veel lijmstof: botten buigen eerder dan dat ze breken (soms breekt een kinderbot maar aan één kant, als een groen takje). Bij ouderen is er minder lijmstof en vaak ook minder kalk. Hun botten zijn brozer en breken sneller. Als er veel kalk uit de botten verdwijnt, heet dat ${Bg('botontkalking')} (osteoporose). Voldoende calcium, vitamine D (${Rf('5.3')}) en bewegen houden je botten sterk.</p>`),
 {fig:'botproef',st:'sv'},
 `<h2>De bouw van een pijpbeen</h2>`,
 St('e',`<p>Lange botten, zoals je dijbeen, heten ${Bg('pijpbeenderen','pijpbeen')}. Ze zijn van binnen hol, zoals een pijp. Daardoor zijn ze licht en toch stevig.</p><ul><li>Om het bot zit het ${Bg('beenvlies')}. Daarin lopen bloedvaten.</li><li>In het midden zit de ${Bg('mergholte')} met ${Bg('beenmerg')}.</li><li>In de uiteinden zit ${Bg('sponsachtig bot')}: bot met veel gaatjes.</li><li>Op de uiteinden zit glad ${Bg('kraakbeen')}.</li></ul>`),
 St('sv',`<p>Lange botten in armen en benen heten ${Bg('pijpbeenderen','pijpbeen')}. Hun bouw past precies bij hun functie:</p><ul><li><b>Holle schacht.</b> De schacht bestaat uit een buis van ${Bg('compact bot')}. Een holle buis is bijna net zo sterk als een massieve staaf, maar veel lichter. In de ${Bg('mergholte')} zit bij volwassenen geel ${Bg('beenmerg')} (vooral vet).</li><li><b>Sponsachtige uiteinden.</b> In de verbrede uiteinden zit ${Bg('sponsachtig bot')}: dunne botbalkjes die precies in de richting van de grootste krachten liggen. Tussen de balkjes zit ${Bg('rode beenmerg')}, waar bloedcellen worden gemaakt.</li><li><b>${Bg('Beenvlies')}.</b> Een stevig vlies om het bot, met bloedvaten en zenuwen (daarom doet een breuk zoveel pijn). Pezen en kapselbanden zijn erin vastgegroeid. Het beenvlies bevat cellen die bot kunnen aanmaken: belangrijk bij groei in de dikte en bij herstel.</li><li><b>${Bg('Kraakbeen')}.</b> Een glad, buigzaam laagje op de gewrichtsvlakken, zodat de botten soepel over elkaar glijden.</li></ul>`),
 {fig:'pijpbeen'},
 St('sv',`<p><b>Hoe groeit een bot in de lengte?</b> Bij kinderen en jongeren zit vlak bij elk uiteinde van een pijpbeen een ${Bg('groeischijf')}: een plaatje kraakbeen. Daarin delen cellen; het nieuwe kraakbeen wordt aan de kant van de schacht omgezet in bot. Zo wordt het bot langer. Rond je 18e–21e jaar verbeent de groeischijf helemaal. Daarna groei je niet meer in lengte. Op een röntgenfoto kan een arts aan de groeischijven zien of iemand nog groeit.</p>`),
 `<h2>Verbindingen tussen botten</h2>`,
 St('e',`<p>Botten zitten op drie manieren aan elkaar:</p><ol><li><b>Vergroeid</b>: de botten zitten muurvast, zoals de botten van je schedel (naden).</li><li><b>Met kraakbeen</b>: een beetje beweegbaar, zoals tussen je wervels en tussen ribben en borstbeen.</li><li><b>Met een ${Bg('gewricht')}</b>: goed beweegbaar, zoals je knie en je schouder.</li></ol>`),
 St('sv',`<p>Botten zijn op drie manieren met elkaar verbonden, van vast naar beweeglijk:</p><table class="lr-tab"><tr><th>Verbinding</th><th>Beweging</th><th>Voorbeeld</th></tr><tr><td>vergroeid (${Bg('naad')})</td><td>niet</td><td>schedelbeenderen, heiligbeen</td></tr><tr><td>${Bg('kraakbeenverbinding')}</td><td>een beetje</td><td>tussenwervelschijven, ribben aan borstbeen (daardoor kan je borstkas bij het ademen uitzetten, ${Rf('5.5')})</td></tr><tr><td>${Bg('gewricht')}</td><td>veel</td><td>schouder, elleboog, knie, vingers</td></tr></table><p>Bij een pasgeboren baby zitten de schedelbeenderen nog niet vast: er zitten zachte plekken tussen (fontanellen). Zo kan het hoofdje bij de geboorte een beetje vervormen.</p>`),
 `<h2>De bouw van een gewricht</h2>`,
 St('e',`<p>In een gewricht past de ${Bg('gewrichtskop')} van het ene bot in de ${Bg('gewrichtskom')} van het andere bot. Op allebei zit glad kraakbeen. Om het gewricht zit een stevig zakje: het ${Bg('gewrichtskapsel')}. Daarin zit ${Bg('gewrichtssmeer')}: een vloeistof die het gewricht soepel laat bewegen, zoals olie in een fietsketting. ${Bg('Kapselbanden','kapselband')} houden de botten bij elkaar.</p>`),
 St('sv',`<p>Elk gewricht is op dezelfde manier gebouwd:</p><ul><li>De ${Bg('gewrichtskop')} (bol) van het ene bot past in de ${Bg('gewrichtskom')} (hol) van het andere bot.</li><li>Beide gewrichtsvlakken zijn bedekt met glad ${Bg('kraakbeen')}: weinig wrijving, en het vangt schokken op.</li><li>Het ${Bg('gewrichtskapsel')} sluit het gewricht af. De binnenkant maakt ${Bg('gewrichtssmeer')}, dat de ${Bg('gewrichtsholte')} vult en het kraakbeen soepel en gevoed houdt (in kraakbeen lopen geen bloedvaten).</li><li>${Bg('Kapselbanden','kapselband')} van stevig bindweefsel zitten aan de buitenkant van het kapsel en houden de botten bij elkaar. Ze bepalen ook hoe ver het gewricht kan bewegen.</li></ul>`),
 {fig:'gewricht'},
 `<h2>Soorten gewrichten</h2>`,
 St('e',`<ul><li>Een ${Bg('kogelgewricht')} kan alle kanten op draaien. Voorbeelden: je schouder en je heup.</li><li>Een ${Bg('scharniergewricht')} kan maar in één richting buigen en strekken, zoals een deur. Voorbeelden: je elleboog, je knie en je vingers.</li></ul><p>Probeer het zelf: draai rondjes met je arm. Dat lukt in je schouder, maar niet in je elleboog.</p>`),
 St('sv',`<ul><li><b>${Bg('Kogelgewricht')}</b>: een bolle kop in een holle kom. Beweging in alle richtingen, ook draaien. Schouder en heup. De schouder heeft een ondiepe kom: heel beweeglijk, maar hij schiet makkelijk uit de kom. De heup heeft een diepe kom: minder beweeglijk, maar heel stevig.</li><li><b>${Bg('Scharniergewricht')}</b>: beweging in één vlak (buigen en strekken). Elleboog, knie, vingerkootjes.</li><li><b>${Bg('Draaigewricht')}</b>: het ene bot draait om zijn lengteas ten opzichte van het andere. Tussen de bovenste twee halswervels (nee schudden) en tussen spaakbeen en ellepijp (je hand omdraaien, handpalm naar boven of naar beneden).</li><li><b>${Bg('Zadelgewricht')}</b>: twee gebogen vlakken als een ruiter op een zadel; beweging in twee richtingen. Het onderste gewricht van je duim: daardoor kun je je duim tegenover je vingers zetten en dingen vastpakken.</li></ul>`),
 {fig:'typen'},
 `<h2>Blessures: breuk, verstuiking en ontwrichting</h2>`,
 St('e',`<ul><li>Bij een ${Bg('botbreuk')} is het bot gebroken. Gips of een spalk houdt het bot stil, zodat het weer aan elkaar groeit.</li><li>Bij een ${Bg('verstuiking')} zijn de kapselbanden te ver uitgerekt, bijvoorbeeld als je door je enkel gaat.</li><li>Bij een ${Bg('ontwrichting')} schiet de gewrichtskop uit de kom. Een arts zet hem terug.</li></ul>`),
 St('sv',`<ul><li><b>${Bg('Botbreuk')}.</b> Bij een breuk scheuren ook bloedvaten: er ontstaat een bloeduitstorting. Daarna maken cellen uit het beenvlies eerst zacht bindweefsel en kraakbeen tussen de breukstukken (een ‘eeltknobbel’). Dat wordt in een paar weken omgezet in bot. Gips of een spalk houdt de stukken stil en in de goede stand; anders groeit het bot scheef aan elkaar.</li><li><b>${Bg('Verstuiking')}.</b> De kapselbanden worden te ver uitgerekt of scheuren een beetje, bijvoorbeeld als je door je enkel gaat. Het gewricht wordt dik en blauw. Eerste hulp: koelen, rust en het gewricht hoog leggen.</li><li><b>${Bg('Ontwrichting')}</b> (luxatie). De gewrichtskop schiet uit de kom; kapsel en banden scheuren. Komt vooral voor bij de schouder. Een arts zet het gewricht terug.</li><li><b>Kneuzing.</b> Door een klap is weefsel beschadigd, met een bloeduitstorting, maar er is niets gebroken of gescheurd.</li></ul>`)
];
const vgA=[
 {q:'Welke drie taken heeft je skelet?',g:0,o:[['Steun, bescherming en beweging','Het rode beenmerg maakt ook bloedcellen.',1],['Verteren, ademen en bewegen','Verteren en ademen doen andere organen.'],['Alleen steun','Het skelet beschermt ook en maakt beweging mogelijk.']]},
 {q:'Welk bot beschermt je hersenen?',g:1,o:[['De schedel','De schedelbeenderen zitten vast aan elkaar.',1],['Het borstbeen','Dat beschermt samen met de ribben je hart en longen.'],['De wervelkolom','Die beschermt het ruggenmerg.']]},
 {q:'Welke stof maakt bot hard?',g:2,o:[['Kalkzouten','Kalk maakt bot hard en stevig.',1],['Lijmstof','Lijmstof maakt bot juist buigzaam.'],['Kraakbeen','Kraakbeen is buigzaam.']]},
 {q:'Waarom breken de botten van oude mensen sneller?',g:2,o:[['Ze hebben minder lijmstof, dus de botten zijn brozer.','Ook kalk verdwijnt vaak.',1],['Ze hebben meer lijmstof.','Meer lijmstof maakt bot juist buigzamer.'],['Hun botten zijn hol.','Pijpbeenderen zijn bij iedereen hol.']]},
 {q:'Wat zit er op de uiteinden van een bot in een gewricht?',g:3,o:[['Glad kraakbeen','Daardoor bewegen de botten soepel.',1],['Beenmerg','Beenmerg zit binnen in het bot.'],['Beenvlies','Het beenvlies zit om de schacht.']]},
 {q:'Wat doet gewrichtssmeer?',g:3,o:[['Het maakt het gewricht soepel.','Zoals olie in een fietsketting.',1],['Het houdt de botten bij elkaar.','Dat doen de kapselbanden.'],['Het maakt bloedcellen.','Dat gebeurt in het rode beenmerg.']]},
 {q:'Welk gewricht is een kogelgewricht?',g:4,o:[['De schouder','Je kunt je arm rond draaien.',1],['De elleboog','Dat is een scharniergewricht.'],['De knie','Dat is een scharniergewricht.']]},
 {q:'Je gaat door je enkel. De banden zijn uitgerekt. Hoe heet dat?',g:4,o:[['Een verstuiking','De kapselbanden zijn te ver uitgerekt.',1],['Een botbreuk','Dan is het bot gebroken.'],['Een ontwrichting','Dan schiet de kop uit de kom.']]},
 {q:'Welke twee botten zitten in je onderarm?',g:1,st:'sv',o:[['Spaakbeen en ellepijp','Het spaakbeen zit aan de duimkant.',1],['Scheenbeen en kuitbeen','Die zitten in je onderbeen.'],['Opperarmbeen en sleutelbeen','Het opperarmbeen zit in je bovenarm.']]}];

LP['5.1']={
fig:{},
begr:{
 'röntgenfoto':'Foto gemaakt met röntgenstraling. Bot houdt de straling tegen en is wit; zachte delen zijn donker.',
 'skelet':'Geraamte: alle botten en het kraakbeen van je lichaam samen. Taken: steun, bescherming, beweging en aanmaak van bloedcellen.',
 'inwendig skelet':'Skelet binnen in het lichaam, met spieren eromheen. Groeit mee. Mens en andere gewervelde dieren hebben dit.',
 'bewegingsstelsel':'Orgaanstelsel van botten, gewrichten, spieren en pezen samen.',
 'schedel':'Botten van het hoofd. De schedelbeenderen zitten met naden aan elkaar en beschermen de hersenen.',
 'wervelkolom':'Ruggengraat: een rij van 33–34 wervels. Draagt de romp en beschermt het ruggenmerg.',
 'wervel':'Een van de botten van de wervelkolom. Door het gat in de wervel loopt het ruggenmerg.',
 'rib':'Gebogen bot van de borstkas. Je hebt 12 paar ribben; ze beschermen hart en longen.',
 'borstbeen':'Plat bot midden voor op je borst, waar de meeste ribben met kraakbeen aan vastzitten.',
 'sleutelbeen':'Bot tussen borstbeen en schouder; hoort bij de schoudergordel.',
 'schouderblad':'Plat, driehoekig bot aan de achterkant van je schouder; hier zit de kom van het schoudergewricht.',
 'bekken':'Bekkengordel: grote botten waar de wervelkolom op rust en waar de benen aan vastzitten. Beschermt de organen in de onderbuik.',
 'opperarmbeen':'Het bot in je bovenarm.',
 'spaakbeen':'Bot in je onderarm aan de duimkant. Kan om de ellepijp draaien.',
 'ellepijp':'Bot in je onderarm aan de pinkkant. Vormt het scharnier van de elleboog.',
 'dijbeen':'Het bot in je bovenbeen: het langste en sterkste bot van je lichaam.',
 'knieschijf':'Plat botje voor op de knie, in de pees van de dijspier.',
 'scheenbeen':'Het dikke bot aan de voorkant/binnenkant van je onderbeen; draagt je gewicht.',
 'kuitbeen':'Het dunne bot aan de buitenkant van je onderbeen.',
 'handwortelbeentjes':'Acht kleine botjes in je pols.',
 'vingerkootjes':'De botjes van je vingers; duim twee, andere vingers drie.',
 'tussenwervelschijf':'Schijf van kraakbeen tussen twee wervels; vangt schokken op en maakt buigen mogelijk.',
 'beenweefsel':'Weefsel van beencellen met veel harde tussencelstof (kalkzouten en lijmstof).',
 'beencel':'Levende cel in bot die tussencelstof maakt en onderhoudt.',
 'tussencelstof':'Stof tussen de cellen van een weefsel. In bot: kalkzouten en lijmstof.',
 'kalkzout':'Harde stof in bot (vooral calciumfosfaat). Maakt bot hard en drukvast.',
 'lijmstof':'Eiwit (collageen) in bot en kraakbeen. Maakt bot taai en een beetje buigzaam.',
 'botontkalking':'Osteoporose: er verdwijnt veel kalk uit de botten, zodat ze broos worden en snel breken. Vooral bij ouderen.',
 'pijpbeen':'Lang bot met een holle schacht en verbrede uiteinden, zoals dijbeen en opperarmbeen.',
 'beenvlies':'Stevig vlies om een bot, met bloedvaten en zenuwen. Kan nieuw bot maken (groei in dikte, herstel van breuken).',
 'mergholte':'Holte in de schacht van een pijpbeen, gevuld met geel beenmerg.',
 'beenmerg':'Zacht weefsel binnen in botten. Geel beenmerg (vet) in de mergholte; rood beenmerg maakt bloedcellen.',
 'rode beenmerg':'Beenmerg in sponsachtig bot (uiteinden van pijpbeenderen, ribben, borstbeen, wervels, bekken) waarin bloedcellen worden gemaakt.',
 'compact bot':'Massief bot in de wand van de schacht van een pijpbeen.',
 'sponsachtig bot':'Bot met een netwerk van dunne botbalkjes, in de uiteinden van pijpbeenderen. Licht en toch sterk.',
 'kraakbeen':'Stevig maar buigzaam weefsel zonder bloedvaten. Op gewrichtsvlakken, in oor, neus, tussenwervelschijven en ribben.',
 'groeischijf':'Plaatje kraakbeen bij het uiteinde van een pijpbeen waar het bot in de lengte groeit. Verbeent na de groei.',
 'naad':'Vergroeide, onbeweeglijke verbinding tussen botten, zoals tussen de schedelbeenderen.',
 'kraakbeenverbinding':'Verbinding tussen botten met kraakbeen; een beetje beweegbaar.',
 'gewricht':'Beweegbare verbinding tussen twee botten, met kop, kom, kraakbeen, kapsel, kapselbanden en gewrichtssmeer.',
 'gewrichtskop':'Het bolle uiteinde van een bot in een gewricht.',
 'gewrichtskom':'Het holle uiteinde van een bot waarin de gewrichtskop past.',
 'gewrichtskapsel':'Zakje van bindweefsel om een gewricht; maakt aan de binnenkant gewrichtssmeer.',
 'gewrichtssmeer':'Vloeistof in de gewrichtsholte die het gewricht soepel laat bewegen en het kraakbeen voedt.',
 'gewrichtsholte':'Ruimte tussen kop en kom, binnen het kapsel, gevuld met gewrichtssmeer.',
 'kapselband':'Stevige band van bindweefsel die de botten van een gewricht bij elkaar houdt.',
 'kogelgewricht':'Gewricht met een bolle kop in een holle kom; beweging in alle richtingen (schouder, heup).',
 'scharniergewricht':'Gewricht dat alleen in één vlak kan buigen en strekken (elleboog, knie, vingers).',
 'draaigewricht':'Gewricht waarbij een bot om zijn lengteas draait (bovenste halswervels; spaakbeen om ellepijp).',
 'zadelgewricht':'Gewricht met twee zadelvormige vlakken; beweging in twee richtingen (onderste duimgewricht).',
 'botbreuk':'Breuk in een bot. Geneest doordat cellen uit het beenvlies nieuw bot maken.',
 'verstuiking':'Blessure waarbij kapselbanden te ver zijn uitgerekt of een beetje gescheurd.',
 'ontwrichting':'Blessure waarbij de gewrichtskop uit de kom schiet (luxatie).',
 'hernia':'Uitstulping van een beschadigde tussenwervelschijf die op een zenuw drukt; geeft pijn, vaak tot in het been.'},

/* ---------- A: basis/kader, leerjaar 1 ---------- */
A:{min:20,
 doelen:['Je kunt de taken van het skelet noemen.','Je kunt de belangrijkste botten van het skelet aanwijzen en noemen.','Je kunt uitleggen waardoor bot hard en een beetje buigzaam is.','Je kunt de delen van een pijpbeen en een gewricht noemen.','Je kunt soorten gewrichten en blessures herkennen.'],
 waarom:[St('e',`<p>Zonder skelet zou je slap als een pudding zijn. In deze paragraaf leer je welke botten je hebt en hoe je kunt bewegen.</p>`),
  St('sv',`<p>Elke stap die je zet, elke bal die je gooit: je skelet doet mee. In deze paragraaf leer je hoe je botten zijn gebouwd, waarom ze zo sterk zijn en wat er gebeurt als je iets breekt.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Melk en bewegen.</b> In melk en kaas zit veel kalk (calcium). Dat heb je nodig voor sterke botten. Ook bewegen is goed: botten worden sterker als je ze gebruikt.</p>`,
  St('sv',`<p><b>Astronauten.</b> In de ruimte weeg je niets. Botten worden dan niet belast en verliezen kalk. Astronauten sporten daarom elke dag twee uur in het ruimtestation.</p>`)],
 verdieping:[`<p>Je kleinste bot is de stijgbeugel in je oor: maar 3 millimeter. Je grootste bot is je dijbeen: bij een volwassene bijna een halve meter.</p>`],
 kennen:['Taken skelet: steun, bescherming, beweging (en bloedcellen maken in het rode beenmerg).','Botten: schedel, wervelkolom, ribben, borstbeen, sleutelbeen, schouderblad, bekken, opperarmbeen, spaakbeen, ellepijp, dijbeen, knieschijf, scheenbeen, kuitbeen.','Kalkzouten: hard. Lijmstof: buigzaam. Kind: veel lijmstof. Oudere: minder lijmstof, broos.','Pijpbeen: beenvlies, mergholte met beenmerg, sponsachtig bot, kraakbeen.','Gewricht: kop, kom, kraakbeen, kapsel, kapselbanden, gewrichtssmeer. Kogelgewricht (schouder, heup), scharniergewricht (elleboog, knie).','Blessures: botbreuk, verstuiking, ontwrichting.'],
 vragen:vgA},

/* ---------- B: gt/havo/vwo, leerjaar 1 ---------- */
B:{min:25,
 doelen:['Je kunt de vier taken van het skelet noemen en met voorbeelden uitleggen.','Je kunt de delen van het skelet (schedel, romp, gordels, ledematen) en de belangrijkste botten noemen.','Je kunt de samenstelling van bot verklaren met kalkzouten en lijmstof, en uitleggen hoe die verandert met de leeftijd.','Je kunt de bouw van een pijpbeen en van een gewricht in verband brengen met de functie.','Je kunt soorten verbindingen en gewrichten herkennen en blessures beschrijven.'],
 waarom:[St('e',`<p>Bot lijkt dood, maar het groeit, herstelt en maakt bloedcellen. In deze paragraaf leer je hoe dat kan.</p>`),
  St('sv',`<p>Een dijbeen kan een paar ton gewicht dragen, maar weegt minder dan een halve kilo. Hoe kan bot zo licht en toch zo sterk zijn? En waarom groeit een gebroken bot vanzelf weer aan elkaar? In deze paragraaf koppel je de bouw van bot en gewrichten aan hun functie.</p>`)],
 uitleg:uA,
 voorbeelden:[`<p><b>Groeipijn en groeischijven.</b> Een kinderarts kan op een röntgenfoto van je hand zien hoe oud je botten zijn. Zolang de groeischijven er nog zijn, kun je nog langer worden.</p>`,
  St('sv',`<p><b>Kunstheup.</b> Bij oudere mensen slijt het kraakbeen van de heup soms helemaal (artrose). Bot schuurt dan over bot, en dat doet veel pijn. Een chirurg vervangt kop en kom dan door een kunstheup van metaal en kunststof.</p>`)],
 verdieping:[St('sv',`<p>Bot wordt je hele leven afgebroken en opnieuw opgebouwd: in ongeveer tien jaar is je hele skelet vernieuwd. Waar het bot zwaar belast wordt, wordt meer bot gemaakt. Tennissers hebben daardoor een dikker opperarmbeen in hun slagarm dan in hun andere arm.</p>`)],
 kennen:['Taken: steun, bescherming, beweging, bloedcellen maken (rood beenmerg).','Schedel; romp (wervelkolom: 7 hals-, 12 borst-, 5 lendenwervels, heiligbeen, stuitje; 12 paar ribben; borstbeen); schoudergordel (sleutelbeen, schouderblad), bekkengordel (bekken); ledematen (opperarmbeen, spaakbeen, ellepijp, handwortelbeentjes, vingerkootjes; dijbeen, knieschijf, scheenbeen, kuitbeen).','Beenweefsel: beencellen + tussencelstof met kalkzouten (hard) en lijmstof (buigzaam). Proef: in zoutzuur verdwijnt kalk (buigzaam), bij verhitten verdwijnt lijmstof (bros).','Pijpbeen: beenvlies, compact bot, mergholte (geel merg), sponsachtig bot (rood merg), kraakbeen, groeischijf.','Verbindingen: naad, kraakbeenverbinding, gewricht. Gewricht: kop, kom, kraakbeen, kapsel, gewrichtssmeer, gewrichtsholte, kapselbanden.','Gewrichten: kogel, scharnier, draai, zadel. Blessures: breuk, verstuiking, ontwrichting, kneuzing.'],
 vragen:vgA.concat([
  {q:'Een bot ligt een paar dagen in zoutzuur. Wat zie je daarna?',g:2,o:[['Het bot is buigzaam: de kalkzouten zijn opgelost.','Alleen de lijmstof blijft over.',1],['Het bot is bros: de lijmstof is weg.','Dat gebeurt bij verhitten.'],['Er verandert niets.','Zoutzuur lost kalk op.']]},
  {q:'Waarom is de schacht van een pijpbeen hol?',g:3,o:[['Zo is het bot licht en toch stevig.','Een holle buis is bijna zo sterk als een massieve staaf.',1],['Zodat er lucht in kan.','In de holte zit beenmerg.'],['Zodat het makkelijker breekt.','Het is juist sterk.']]},
  {q:'Waar groeit een pijpbeen in de lengte?',g:3,st:'sv',o:[['In de groeischijven bij de uiteinden','Daar delen kraakbeencellen.',1],['In het midden van de schacht','Daar zit de mergholte.'],['In het gewrichtskapsel','Het kapsel sluit het gewricht af.']]},
  {q:'Je draait je hand om, van handpalm boven naar handpalm onder. Welk gewricht gebruik je?',g:4,st:'sv',o:[['Een draaigewricht tussen spaakbeen en ellepijp','Het spaakbeen draait om de ellepijp.',1],['Een kogelgewricht in de pols','De pols is geen kogelgewricht.'],['Een scharniergewricht in de elleboog','Het scharnier buigt en strekt alleen.']]},
  {q:'Waarom schiet een schouder vaker uit de kom dan een heup?',g:4,st:'sv',o:[['De kom van de schouder is ondieper.','Daardoor is de schouder beweeglijker maar minder stevig.',1],['De schouder heeft geen kraakbeen.','Ook de schouder heeft kraakbeen.'],['De heup is een scharniergewricht.','Beide zijn kogelgewrichten.']]}])},

/* ---------- A2: basis/kader, leerjaar 3 ---------- */
A2:{min:25,
 voorkennis:`<p>Je weet dat je skelet je steunt en beschermt en dat je botten hebt in je romp, armen en benen. Je kent weefsels zoals beenweefsel en kraakbeen (${Rf('2.3')}).</p>`,
 doelen:['Je kunt de taken van het skelet noemen.','Je kunt de belangrijkste botten aanwijzen en noemen.','Je kunt de proeven met bot (zoutzuur en verhitten) uitleggen.','Je kunt de bouw van een pijpbeen en een gewricht beschrijven.','Je kunt uitleggen hoe je blessures en rugklachten voorkomt.'],
 waarom:[St('e',`<p>Werk je later in de zorg, de bouw of de sport? Dan moet je weten hoe je botten en gewrichten gezond houdt. Hier herhaal je de bouw en leer je hoe je goed tilt.</p>`),
  St('sv',`<p>Rugklachten zijn de meest voorkomende reden voor ziekteverzuim. In deze paragraaf herhaal je de bouw van je skelet en leer je hoe je je botten en gewrichten gezond houdt, op school, bij sport en straks op je werk.</p>`)],
 uitleg:uA.concat([
  `<h2>Gezonde houding en goed tillen</h2>`,
  St('e',`<p>Tussen je wervels zitten ${Bg('tussenwervelschijven','tussenwervelschijf')} van kraakbeen. Als je met een kromme rug tilt, worden ze aan één kant platgedrukt. Na jaren kunnen ze kapot gaan. Een kapotte schijf kan op een zenuw drukken: een ${Bg('hernia')}.</p><p><b>Zo til je goed:</b></p><ol><li>ga dicht bij het voorwerp staan;</li><li>buig door je knieën, houd je rug recht;</li><li>houd het voorwerp dicht tegen je lichaam;</li><li>til met de kracht uit je benen en draai niet met je rug.</li></ol>`),
  St('sv',`<p>De ${Bg('tussenwervelschijven','tussenwervelschijf')} bestaan uit een stevige ring van kraakbeen met een geleiachtige kern. Tilt of buigt je met een kromme rug, dan worden ze aan de voorkant samengedrukt en wordt de kern naar achteren geduwd. Na jaren verkeerd belasten kan de ring scheuren. De kern puilt dan uit en drukt op een zenuw uit het ruggenmerg: een ${Bg('hernia')}, met pijn die tot in je been kan uitstralen.</p><p><b>Goed tillen:</b> dicht bij de last staan, door de knieën zakken met rechte rug, de last dicht tegen je lichaam houden, met je beenspieren omhoog komen en niet draaien met je romp (draai met je voeten). <b>Goed zitten:</b> voeten plat op de grond, rug tegen de leuning, beeldscherm op ooghoogte, en elk half uur even bewegen.</p>`),
  `<h2>Examen: proeven met bot</h2>`,
  St('esv',`<p>Op het examen krijg je vaak deze proeven:</p><ul><li><b>Bot in zoutzuur of azijn.</b> Na een paar dagen kun je het bot buigen, zelfs in een knoop leggen. Het zuur heeft de <b>kalkzouten</b> opgelost. Wat overblijft is <b>lijmstof</b>: die maakt bot buigzaam.</li><li><b>Bot verhitten</b> (gloeien). Het bot behoudt zijn vorm, maar verkruimelt als je erop drukt. De <b>lijmstof</b> is verbrand. Wat overblijft is <b>kalk</b>: die maakt bot hard, maar bros.</li></ul><p>Conclusie: een gezond bot heeft beide stoffen nodig. Kalk voor hardheid, lijmstof voor buigzaamheid.</p>`)]),
 voorbeelden:[`<p><b>Sporten met beschermers.</b> Skaters dragen polsbeschermers. Die vangen de klap op als je valt, zodat je pols niet breekt.</p>`,
  St('sv',`<p><b>Op je werk.</b> In de zorg til je vaak mensen. Daarom zijn er tilliften en draaischijven. Volgens de regels mag je niet zomaar zware lasten tillen; vanaf 23 kilo moet je een hulpmiddel gebruiken.</p>`)],
 verdieping:[`<p>Je bent ’s ochtends ongeveer 1 centimeter langer dan ’s avonds. Overdag worden je tussenwervelschijven een beetje samengedrukt; ’s nachts nemen ze weer vocht op.</p>`],
 kennen:['Taken skelet: steun, bescherming, beweging, bloedcellen maken.','Botten: schedel, wervelkolom, ribben, borstbeen, sleutelbeen, schouderblad, bekken, opperarmbeen, spaakbeen, ellepijp, dijbeen, knieschijf, scheenbeen, kuitbeen.','Kalkzouten maken bot hard; lijmstof maakt bot buigzaam. Zoutzuur lost kalk op; verhitten verbrandt lijmstof.','Pijpbeen: beenvlies, mergholte, beenmerg, sponsachtig bot, kraakbeen. Gewricht: kop, kom, kraakbeen, kapsel, kapselbanden, gewrichtssmeer.','Kogelgewricht (schouder, heup), scharniergewricht (elleboog, knie). Verstuiking, ontwrichting, botbreuk.','Goed tillen: door de knieën, rechte rug, last dicht bij je lichaam. Hernia: beschadigde tussenwervelschijf drukt op een zenuw.'],
 vragen:vgA.concat([
  {q:'Een bot is verhit in een vlam. Wat is er met het bot gebeurd?',g:2,o:[['De lijmstof is verbrand; het bot is bros.','Alleen de kalk blijft over.',1],['De kalk is opgelost; het bot is buigzaam.','Dat gebeurt in zoutzuur.'],['Het bot is sterker geworden.','Zonder lijmstof breekt het juist makkelijk.']]},
  {q:'Wat is de beste manier om een zware doos op te tillen?',g:4,o:[['Door je knieën zakken, rechte rug, doos dicht tegen je lichaam','Zo belast je je tussenwervelschijven gelijkmatig.',1],['Met gestrekte benen voorover buigen','Dan druk je je tussenwervelschijven scheef.'],['Snel optillen en tegelijk draaien','Draaien met een last is extra slecht voor je rug.']]},
  {q:'Wat is een hernia?',g:4,o:[['Een beschadigde tussenwervelschijf drukt op een zenuw.','Dat geeft pijn, vaak tot in het been.',1],['Een gebroken wervel','Bij een hernia is de schijf beschadigd, niet het bot.'],['Een ontwrichte schouder','Dat heeft met de rug niets te maken.']]}])},

/* ---------- B2: gt, leerjaar 3 ---------- */
B2:{min:30,
 voorkennis:`<p>Je kent de taken en delen van het skelet, de bouw van een pijpbeen en van een gewricht uit leerjaar 1. Je kent beenweefsel en kraakbeen (${Rf('2.3')}).</p>`,
 doelen:['Je kunt de taken en delen van het skelet beschrijven en de belangrijkste botten noemen.','Je kunt de samenstelling van bot verklaren en proeven met bot (zoutzuur, verhitten) interpreteren.','Je kunt de bouw van een pijpbeen en een gewricht in verband brengen met de functie, inclusief lengtegroei en herstel.','Je kunt soorten verbindingen en gewrichten onderscheiden.','Je kunt uitleggen hoe blessures en rugklachten ontstaan en hoe je ze voorkomt.'],
 waarom:[St('e',`<p>Op het examen krijg je vragen over botten, gewrichten en proeven met bot. Ook leer je hoe je je rug gezond houdt.</p>`),
  St('sv',`<p>Een sportarts, fysiotherapeut of verpleegkundige moet weten hoe bot groeit en herstelt en hoe gewrichten werken. Op het examen krijg je proeven en röntgenfoto’s te zien. Hier leer je die te verklaren.</p>`)],
 uitleg:uA.concat([
  `<h2>Gezonde rug en goed tillen</h2>`,
  St('esv',`<p>Een ${Bg('tussenwervelschijf')} heeft een stevige ring van vezelig kraakbeen met een geleiachtige kern. Tillen met een kromme rug drukt de schijf aan de voorkant samen en duwt de kern naar achteren. Bij herhaalde overbelasting scheurt de ring en puilt de kern uit tegen een zenuw: een ${Bg('hernia')}. Daarom: door de knieën, rechte rug, last dicht bij het lichaam, niet draaien met de romp. Bij zitten: steun in de onderrug, voeten plat, scherm op ooghoogte en regelmatig bewegen.</p>`),
  `<h2>Examenvaardigheid: proeven met bot verklaren</h2>`,
  St('esv',`<div class="lr-ctx"><b>Uitgewerkt voorbeeld.</b> Een leerling legt drie kippenbotjes klaar. Botje 1 blijft onbehandeld. Botje 2 ligt vier dagen in azijn. Botje 3 wordt tien minuten in een vlam gegloeid. Daarna probeert ze elk botje te buigen.<br><b>Waarneming:</b> 1 is hard en breekt pas bij veel kracht; 2 is buigzaam als rubber; 3 verkruimelt bij lichte druk.<br><b>Verklaring:</b> azijn (zuur) lost de kalkzouten op: zonder kalk is bot slap. Verhitten verbrandt de lijmstof (een eiwit): zonder lijmstof is bot bros.<br><b>Conclusie:</b> kalkzouten zorgen voor hardheid, lijmstof voor buigzaamheid. Botje 1 is de <b>controle</b>: daarmee vergelijk je.</div>`)]),
 voorbeelden:[`<p><b>Röntgenfoto van de hand.</b> Bij een kind zie je tussen de schacht en de uiteinden van de vingerkootjes donkere streepjes: de groeischijven. Kraakbeen houdt röntgenstraling minder tegen dan bot. Bij een volwassene zijn die streepjes weg.</p>`,
  St('sv',`<p><b>Stressfractuur.</b> Hardlopers die te snel te veel trainen, krijgen soms een haarscheurtje in hun scheenbeen of middenvoet. Het bot wordt sneller beschadigd dan het zich herstelt. Rust en langzaam opbouwen helpen.</p>`)],
 verdieping:[St('sv',`<p>Het rode beenmerg maakt elke seconde ongeveer 2 miljoen rode bloedcellen. Bij volwassenen zit het vooral in platte botten (borstbeen, bekken, ribben, wervels) en in de uiteinden van opperarmbeen en dijbeen. Bij een beenmergpunctie prikt een arts in het bekken om merg te onderzoeken.</p>`)],
 kennen:['Taken: steun, bescherming, beweging, bloedcellen maken. Delen: schedel, romp (wervelkolom, ribben, borstbeen), schoudergordel, bekkengordel, ledematen; namen van de botten.','Bot = beencellen + tussencelstof met kalkzouten (hard) en lijmstof (buigzaam). Zoutzuur/azijn: kalk weg → buigzaam. Verhitten: lijmstof weg → bros. Met de leeftijd minder lijmstof; botontkalking.','Pijpbeen: beenvlies (groei in dikte, herstel), compact bot, mergholte met geel merg, sponsachtig bot met rood merg, kraakbeen, groeischijf (lengtegroei).','Verbindingen: naad, kraakbeenverbinding, gewricht. Gewricht: kop, kom, kraakbeen, kapsel, gewrichtssmeer, kapselbanden. Kogel-, scharnier-, draai- en zadelgewricht.','Breuk (genezing via beenvlies, gips houdt stil), verstuiking (banden), ontwrichting (kop uit kom). Tussenwervelschijf, hernia, goed tillen.'],
 vragen:vgA.concat([
  {q:'In een proef ligt botje 2 in azijn en wordt botje 3 gegloeid. Botje 1 krijgt geen behandeling. Waarom?',g:1,o:[['Botje 1 is de controle om mee te vergelijken.','Zo zie je wat de behandeling heeft veranderd.',1],['Botje 1 is reserve als er een breekt.','Het is een onderdeel van de proefopzet.'],['Botje 1 wordt later in zoutzuur gelegd.','Dan is er geen vergelijking meer.']]},
  {q:'Welke stof verdwijnt als je bot gloeit?',g:1,o:[['Lijmstof','Lijmstof is een eiwit en verbrandt.',1],['Kalkzouten','Kalk verbrandt niet; die blijft over.'],['Water alleen','Het bot verliest vooral lijmstof en wordt bros.']]},
  {q:'Welk deel van een bot zorgt ervoor dat een breuk weer aan elkaar groeit?',g:2,o:[['Het beenvlies','Daarin zitten cellen die nieuw bot maken.',1],['Het gele beenmerg','Dat bestaat vooral uit vet.'],['Het gewrichtssmeer','Dat zit in het gewricht.']]},
  {q:'Waarom zie je op een röntgenfoto van een kind donkere streepjes bij de uiteinden van de botten?',g:2,o:[['Dat zijn de groeischijven van kraakbeen, die minder straling tegenhouden.','Daar groeit het bot in de lengte.',1],['Dat zijn breuken.','Bij elk kind zie je ze bij alle botten.'],['Dat is beenmerg.','Beenmerg zit in de schacht en in sponsachtig bot.']]},
  {q:'Hoe ontstaat een hernia?',g:4,o:[['De ring van een tussenwervelschijf scheurt en de kern drukt op een zenuw.','Vaak na jaren verkeerd belasten.',1],['Een wervel breekt doordat er te weinig kalk is.','Dat is een gevolg van botontkalking.'],['Een kapselband van de knie scheurt.','Dat is een knieblessure.']]}])}
};

Object.assign(LP['5.1'].fig,{
skelet:{titel:'Het skelet van de mens (vooraanzicht)',vb:'0 0 1000 690',w3d:'bewegingsstelsel',
 bij:'Schedel, romp (wervelkolom, ribben, borstbeen) en ledematen. De armen zitten met de schoudergordel aan de romp, de benen met het bekken.',
 svg:`<ellipse cx="500" cy="62" rx="40" ry="46" fill="${bot}" stroke="${bs}" stroke-width="2"/><path d="M470 92Q500 128 530 92" fill="${bot}" stroke="${bs}" stroke-width="2"/>
 <ellipse cx="485" cy="62" rx="9" ry="8" fill="#0b1722"/><ellipse cx="515" cy="62" rx="9" ry="8" fill="#0b1722"/><path d="M500 72L494 86H506Z" fill="#0b1722"/>
 <path d="M440 148L472 152L458 222Z" fill="#d3c39f" stroke="${bs}" opacity=".7"/><path d="M560 148L528 152L542 222Z" fill="#d3c39f" stroke="${bs}" opacity=".7"/>
 ${[...Array(17)].map((_,i)=>`<rect x="492" y="${112+i*13}" width="16" height="10" rx="3" fill="${bot}" stroke="${bs}"/>`).join('')}
 ${ribben}<g transform="matrix(-1 0 0 1 1000 0)">${ribben}</g>
 <rect x="494" y="148" width="12" height="82" rx="5" fill="#f2e8d0" stroke="${bs}"/>
 ${B(498,142,430,136,8)}${B(502,142,570,136,8)}
 <path d="M500 332C470 318 432 318 424 344C420 372 448 388 470 392L500 378L530 392C552 388 580 372 576 344C568 318 530 318 500 332Z" fill="${bot}" stroke="${bs}" stroke-width="2"/>
 <ellipse cx="500" cy="352" rx="22" ry="14" fill="#0b1722"/>
 ${arm}<g transform="matrix(-1 0 0 1 1000 0)">${arm}</g>`,
 labels:[
  {t:'schedel',x:470,y:40,lx:300,ly:40},
  {t:'sleutelbeen',x:460,y:139,lx:300,ly:100},
  {t:'schouderblad',x:452,y:170,lx:300,ly:150},
  {t:'opperarmbeen',x:418,y:205,lx:300,ly:205},
  {t:'spaakbeen',x:386,y:330,lx:300,ly:300},
  {t:'ellepijp',x:405,y:340,lx:300,ly:350},
  {t:'handwortelbeentjes',x:384,y:400,lx:300,ly:400,v:['B','B2']},
  {t:'vingerkootjes',x:376,y:445,lx:300,ly:448,v:['B','B2']},
  {t:'dijbeen',x:541,y:440,lx:640,ly:450,r:1},
  {t:'knieschijf',x:452,y:520,lx:300,ly:520},
  {t:'kuitbeen',x:442,y:600,lx:300,ly:600},
  {t:'scheenbeen',x:538,y:590,lx:640,ly:600,r:1},
  {t:'wervelkolom',x:508,y:300,lx:640,ly:290,r:1},
  {t:'ribben',k:'rib',x:560,y:215,lx:640,ly:215,r:1},
  {t:'borstbeen',x:504,y:185,lx:640,ly:160,r:1},
  {t:'bekken',x:560,y:350,lx:640,ly:350,r:1}]},

pijpbeen:{titel:'Lengtedoorsnede van een pijpbeen',vb:'0 0 1000 380',w3d:'bot',
 alleen:{gs:['B','B2']},
 bij:'De schacht is een holle buis van compact bot. In de uiteinden zit sponsachtig bot met rood beenmerg. Kraakbeen bedekt de gewrichtsvlakken.',
 svg:`<defs><pattern id="spo51" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#c0505a"/><path d="M0 8Q8 0 16 8M8 0V16" stroke="${bot}" stroke-width="2.4" fill="none"/></pattern></defs>
 <path d="M130 130C90 120 70 150 72 190C74 232 96 262 134 252C170 244 196 222 230 218H770C804 222 830 244 866 252C904 262 926 232 928 190C930 150 910 120 870 130C834 138 806 158 770 162H230C196 158 166 138 130 130Z" fill="${bot}" stroke="${bs}" stroke-width="3"/>
 <path d="M140 150C112 146 98 168 100 192C102 220 118 236 140 230C168 224 190 206 214 196V184C190 174 168 154 140 150Z" fill="url(#spo51)"/>
 <path d="M860 150C888 146 902 168 900 192C898 220 882 236 860 230C832 224 810 206 786 196V184C810 174 832 154 860 150Z" fill="url(#spo51)"/>
 <rect x="230" y="178" width="540" height="24" rx="10" fill="#f2d46a"/>
 <path d="M86 150C70 172 70 210 86 236" stroke="#9fd3e6" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M914 150C930 172 930 210 914 236" stroke="#9fd3e6" stroke-width="9" fill="none" stroke-linecap="round"/>
 <path d="M230 158H770M230 222H770" stroke="#e8a0a8" stroke-width="3"/>
 <path d="M420 120L436 158" stroke="#d9443a" stroke-width="3"/>
 <g class="gs"><path d="M198 146C206 170 206 210 198 236M802 146C794 170 794 210 802 236" stroke="#9fd3e6" stroke-width="5" fill="none" stroke-dasharray="6 4"/></g>
 <g class="t2"><text x="230" y="330">compact bot = de dikke wand van de schacht</text></g>`,
 labels:[
  {t:'kraakbeen',x:80,y:190,lx:60,ly:60,r:1},
  {t:'sponsachtig bot',x:140,y:200,lx:40,ly:330,r:1},
  {t:'rode beenmerg',x:160,y:190,lx:230,ly:60,r:1},
  {t:'groeischijf',x:200,y:150,lx:390,ly:60,r:1,v:['B','B2']},
  {t:'beenvlies',x:600,y:158,lx:640,ly:60,r:1},
  {t:'mergholte',x:600,y:190,lx:600,ly:290,r:1},
  {t:'compact bot',x:700,y:212,lx:770,ly:330,r:1}]},

botproef:{titel:'Proef: waaruit bestaat bot?',vb:'0 0 1000 330',
 bij:'Links een gewoon bot (controle). Midden: na enkele dagen in zoutzuur of azijn is de kalk opgelost en kun je het bot buigen. Rechts: na gloeien is de lijmstof verbrand en verkruimelt het bot.',
 svg:`<g class="t1 m"><text x="170" y="40">onbehandeld</text><text x="500" y="40">in zoutzuur</text><text x="830" y="40">gegloeid</text></g>
 <path d="M100 160H240" stroke="${bs}" stroke-width="22" stroke-linecap="round"/><path d="M100 160H240" stroke="${bot}" stroke-width="18" stroke-linecap="round"/>
 <path d="M430 200C450 110 550 110 570 200" stroke="#d8cfb0" stroke-width="18" fill="none" stroke-linecap="round" opacity=".85"/>
 <path d="M760 160H880" stroke="#9a948a" stroke-width="18" stroke-linecap="round" stroke-dasharray="26 6"/>${[[790,190],[812,196],[840,188],[860,198]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#9a948a"/>`).join('')}
 <g class="t2 m"><text x="170" y="240">hard én buigzaam</text><text x="500" y="240">kalk weg → buigzaam</text><text x="830" y="240">lijmstof weg → bros</text>
 <text x="170" y="270">kalkzouten + lijmstof</text><text x="500" y="270">alleen lijmstof over</text><text x="830" y="270">alleen kalkzouten over</text></g>`,
 labels:[{t:'kalkzout',x:830,y:160,lx:900,ly:100,r:1},{t:'lijmstof',x:500,y:130,lx:600,ly:90,r:1}]},

gewricht:{titel:'Bouw van een gewricht (doorsnede)',vb:'0 0 1000 440',
 bij:'De bolle gewrichtskop past in de holle gewrichtskom. Kraakbeen en gewrichtssmeer laten de botten soepel bewegen; kapsel en kapselbanden houden ze bij elkaar.',
 svg:`<path d="M440 20V150C440 190 460 212 500 212C540 212 560 190 560 150V20Z" fill="${bot}" stroke="${bs}" stroke-width="3"/>
 <path d="M446 150C446 186 466 204 500 204C534 204 554 186 554 150" stroke="#9fd3e6" stroke-width="9" fill="none"/>
 <path d="M420 420V236C420 226 430 224 440 226C460 238 480 244 500 244C520 244 540 238 560 226C570 224 580 226 580 236V420Z" fill="${bot}" stroke="${bs}" stroke-width="3"/>
 <path d="M428 232C460 246 480 252 500 252C520 252 540 246 572 232" stroke="#9fd3e6" stroke-width="9" fill="none"/>
 <path d="M434 140C420 180 420 220 430 232C470 250 530 250 570 232C580 220 580 180 566 140" fill="#7ec8e3" opacity=".35"/>
 <path d="M436 120C400 170 400 240 420 268M564 120C600 170 600 240 580 268" stroke="#e0c27a" stroke-width="7" fill="none"/>
 <path d="M424 110C380 170 380 250 412 286M576 110C620 170 620 250 588 286" stroke="#c9a14a" stroke-width="5" fill="none"/>`,
 labels:[
  {t:'gewrichtskop',x:500,y:180,lx:300,ly:60},
  {t:'kraakbeen',x:452,y:170,lx:300,ly:140},
  {t:'gewrichtssmeer',k:'gewrichtssmeer',x:470,y:222,lx:300,ly:220},
  {t:'gewrichtskom',x:500,y:300,lx:300,ly:330},
  {t:'gewrichtskapsel',x:596,y:200,lx:680,ly:150,r:1},
  {t:'kapselband',x:612,y:240,lx:680,ly:240,r:1},
  {t:'gewrichtsholte',x:540,y:224,lx:680,ly:320,r:1,v:['B','B2']}]},

typen:{titel:'Kogelgewricht en scharniergewricht',vb:'0 0 1000 340',
 bij:'Links: een kogelgewricht (schouder, heup) kan alle kanten op. Rechts: een scharniergewricht (elleboog, knie) buigt en strekt in één vlak.',
 svg:`<defs><marker id="pt51" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2fd0c8"/></marker></defs>
 <path d="M160 90H300V150H267A42 42 0 0 0 193 150H160Z" fill="${bot}" stroke="${bs}" stroke-width="3"/><circle cx="230" cy="170" r="38" fill="${bot}" stroke="${bs}" stroke-width="3"/><path d="M216 200L196 310H264L244 200Z" fill="${bot}" stroke="${bs}" stroke-width="3"/>
 <path d="M150 230A90 90 0 0 0 310 230" stroke="#2fd0c8" stroke-width="3" fill="none" marker-start="url(#pt51)" marker-end="url(#pt51)"/>
 <ellipse cx="230" cy="280" rx="70" ry="16" stroke="#2fd0c8" stroke-width="3" fill="none" stroke-dasharray="8 6"/>
 <path d="M640 40V140C640 165 660 175 690 175H720V40Z" fill="${bot}" stroke="${bs}" stroke-width="3"/><circle cx="690" cy="170" r="26" fill="${bot}" stroke="${bs}" stroke-width="3"/>
 <path d="M690 200L860 260L850 290L680 225Z" fill="${bot}" stroke="${bs}" stroke-width="3"/>
 <path d="M860 200A170 170 0 0 1 820 320" stroke="#2fd0c8" stroke-width="3" fill="none" marker-start="url(#pt51)" marker-end="url(#pt51)"/>
 <g class="t1 m"><text x="230" y="30">kogelgewricht</text><text x="760" y="30">scharniergewricht</text></g>
 <g class="t2 m"><text x="230" y="335">alle richtingen</text><text x="760" y="335">één vlak: buigen en strekken</text></g>`,
 labels:[{t:'kogelgewricht',x:230,y:170,lx:330,ly:200,r:1},{t:'scharniergewricht',x:690,y:170,lx:560,ly:220}]}
});
}
