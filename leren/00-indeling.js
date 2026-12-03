/* BioSphere Leren – indeling in hoofdstukken en paragrafen (zie docs/leeromgeving-indeling.md)
   j = leerjaren per niveau: b basis, k kader, g gt, h havo, v vwo. Leeg = niet voor dat niveau.
   Inhoud van een paragraaf staat in LP['2.1'] (bestanden leren/hX-*.js). Zonder inhoud: 'binnenkort'. */
const LP={};
const LH=[
{n:1,t:'Basis van het leven',d:'Wat maakt iets levend, en hoe breng je orde in alles wat leeft?',p:[
 ['1.1','Levenskenmerken',{b:[1,3],k:[1,3],g:[1,3],h:[1,4],v:[1,4]}],
 ['1.2','Organisatieniveaus: van molecuul tot biosfeer',{b:[1,3],k:[1,3],g:[1,3],h:[1,4],v:[1,4]}],
 ['1.3','Ordenen: rijken en soorten',{b:[1,3],k:[1,3],g:[1,3],h:[1],v:[1]}],
 ['1.4','Determineren',{b:[1,3],k:[1,3],g:[1,3],h:[1],v:[1]}],
 ['1.5','Stoffen van het leven',{h:[4],v:[4]}],
 ['1.6','Ontstaan van het leven',{v:[6]}]]},
{n:2,t:'Cel en bouw van organismen',d:'Alles wat leeft is opgebouwd uit cellen.',p:[
 ['2.1','De cel: dier en plant',{b:[1,3],k:[1,3],g:[1,3],h:[1,4],v:[1,4]}],
 ['2.2','Bacteriën, schimmels en virussen',{b:[1,3],k:[1,3],g:[1,3],h:[1,3,4],v:[1,3,4]}],
 ['2.3','Weefsels, organen en orgaanstelsels',{b:[1,3],k:[1,3],g:[1,3],h:[1,4],v:[1,4]}],
 ['2.4','Celdeling en celcyclus',{b:[1],k:[1,3],g:[1,3],h:[1,5],v:[1,5]}],
 ['2.5','Organellen en transport door het membraan',{h:[4,5],v:[4,5]}],
 ['2.6','Celdifferentiatie en stamcellen',{h:[5],v:[5]}]]},
{n:3,t:'Stofwisseling en energie',d:'Hoe organismen energie halen uit voedsel en licht.',p:[
 ['3.1','Energie: waarom elk organisme voedsel nodig heeft',{b:[1,3],k:[1,3],g:[1,3],h:[1],v:[1]}],
 ['3.2','Fotosynthese',{b:[1,4],k:[1,4],g:[1,4],h:[1,5],v:[1,5]}],
 ['3.3','Verbranding (celademhaling)',{b:[2,4],k:[2,4],g:[2,4],h:[2,5],v:[2,5]}],
 ['3.4','Enzymen',{b:[2],k:[2,4],g:[2,4],h:[2,5],v:[2,5]}],
 ['3.5','Opbouw en afbraak: assimilatie, dissimilatie, ATP',{h:[5],v:[5]}],
 ['3.6','Fotosynthese en celademhaling in detail',{v:[5]}]]},
{n:4,t:'Planten, dieren en gedrag',d:'Bouw, leefwijze en gedrag van planten en dieren.',p:[
 ['4.1','Bouw van de plant: wortel, stengel, blad',{b:[1,4],k:[1,4],g:[1,4],h:[1,5],v:[1,5]}],
 ['4.2','Dieren: gewerveld en ongewerveld',{b:[1,3],k:[1,3],g:[1,3],h:[1],v:[1]}],
 ['4.3','Aanpassingen aan de leefomgeving',{b:[1,3],k:[1,3],g:[1,3],h:[1,4],v:[1,4]}],
 ['4.4','Gedrag: prikkel, reactie, aangeboren en aangeleerd',{b:[1],k:[1],g:[1,3],h:[1,4],v:[1,5]}],
 ['4.5','Sociaal gedrag en communicatie',{g:[3],h:[4],v:[5]}]]},
{n:5,t:'Mens en gezondheid',d:'Hoe je lichaam werkt en gezond blijft.',p:[
 ['5.1','Skelet, bot en gewrichten',{b:[1,3],k:[1,3],g:[1,3],h:[1],v:[1]}],
 ['5.2','Spieren en beweging',{b:[1,3],k:[1,3],g:[1,3],h:[1,4],v:[1,5]}],
 ['5.3','Voeding en gezond eten',{b:[2,4],k:[2,4],g:[2,4],h:[2,5],v:[2,6]}],
 ['5.4','Vertering',{b:[2,4],k:[2,4],g:[2,4],h:[2,5],v:[2,6]}],
 ['5.5','Ademhaling en gaswisseling',{b:[2,4],k:[2,4],g:[2,4],h:[2,5],v:[2,6]}],
 ['5.6','Bloed, hart en bloedsomloop',{b:[2,4],k:[2,4],g:[2,4],h:[2,5],v:[2,6]}],
 ['5.7','Uitscheiding: nieren, lever, huid',{b:[4],k:[4],g:[4],h:[5],v:[6]}],
 ['5.8','Zintuigen en waarnemen',{b:[1,4],k:[1,4],g:[1,4],h:[1,4],v:[1,5]}],
 ['5.9','Zenuwstelsel en reflexen',{b:[1,4],k:[1,4],g:[1,4],h:[1,4],v:[1,5]}],
 ['5.10','Hormonen en homeostase',{b:[4],k:[4],g:[4],h:[1,4],v:[1,5]}],
 ['5.11','Afweer en vaccinatie',{b:[4],k:[4],g:[4],h:[5],v:[6]}],
 ['5.12','Leefstijl: alcohol, roken en drugs',{b:[2,4],k:[2,4],g:[2,4],h:[2],v:[2]}]]},
{n:6,t:'Voortplanting, erfelijkheid en evolutie',d:'Hoe leven doorgaat en verandert.',p:[
 ['6.1','Voortplanting bij planten: bloem, zaad, kieming',{b:[1,4],k:[1,4],g:[1,4],h:[1],v:[1,5]}],
 ['6.2','Voortplanting en ontwikkeling bij dieren',{b:[1],k:[1],g:[1],h:[1,4],v:[1,4]}],
 ['6.3','Puberteit en seksualiteit',{b:[2,3],k:[2,3],g:[2,3],h:[2,4],v:[2,4]}],
 ['6.4','Voortplanting bij de mens',{b:[2,3],k:[2,3],g:[2,3],h:[2,4],v:[2,4]}],
 ['6.5','Anticonceptie en soa’s',{b:[2,3],k:[2,3],g:[2,3],h:[2,4],v:[2,4]}],
 ['6.6','DNA, chromosomen en genen',{b:[2],k:[2,3],g:[2,3],h:[2,4],v:[2,4]}],
 ['6.7','Erfelijkheid: kruisingen en stambomen',{b:[2],k:[2,3],g:[2,3],h:[2,4],v:[2,4]}],
 ['6.8','Meiose en recombinatie',{b:[3],k:[3],g:[3],h:[4],v:[4]}],
 ['6.9','Van DNA naar eiwit',{h:[5],v:[5]}],
 ['6.10','Mutaties en biotechnologie',{k:[3],g:[3],h:[4,5],v:[4,5]}],
 ['6.11','Evolutie en soortvorming',{b:[2],k:[2,3],g:[2,3],h:[2,4],v:[2,4]}]]},
{n:7,t:'Ecologie en duurzaamheid',d:'Organismen, hun omgeving en de rol van de mens.',p:[
 ['7.1','Ecosystemen: biotische en abiotische factoren',{b:[2,3],k:[2,3],g:[2,3],h:[2,4],v:[2,4]}],
 ['7.2','Voedselketens, -webben en piramides',{b:[2,3],k:[2,3],g:[2,3],h:[2,4],v:[2,4]}],
 ['7.3','Energiestroom en kringlopen',{b:[3],k:[3],g:[3],h:[2,4],v:[2,4]}],
 ['7.4','Populaties en evenwicht',{b:[3],k:[3],g:[3],h:[4],v:[4]}],
 ['7.5','Biodiversiteit en natuurbeheer',{b:[3],k:[3],g:[3],h:[4],v:[4]}],
 ['7.6','Mens, milieu en klimaat',{b:[2,3],k:[2,3],g:[2,3],h:[2,4],v:[2,4]}],
 ['7.7','Duurzame keuzes: voedsel en energie',{b:[3],k:[3],g:[3],h:[4],v:[4]}]]},
{n:8,t:'Onderzoeken en biologisch denken',d:'Werken en denken als een bioloog.',p:[
 ['8.1','Waarnemen en tekenen, loep en microscoop',{b:[1],k:[1],g:[1],h:[1],v:[1]}],
 ['8.2','Onderzoeksvraag, hypothese en werkplan',{b:[1,3],k:[1,3],g:[1,3],h:[1,4],v:[1,4]}],
 ['8.3','Meten, tabellen en grafieken',{b:[1,2,3],k:[1,2,3],g:[1,2,3],h:[1,2,3,4],v:[1,2,3,4]}],
 ['8.4','Conclusie, betrouwbaarheid en verslag',{b:[3],k:[3],g:[3],h:[4],v:[4]}],
 ['8.5','Ontwerpen en modellen',{g:[3],h:[4],v:[4]}],
 ['8.6','Biologisch denken',{k:[3],g:[3],h:[4,5],v:[4,5,6]}],
 ['8.7','Biologie, ethiek en beroepen',{b:[3],k:[3],g:[3],h:[4],v:[4]}],
 ['8.8','Examentraining',{b:[4],k:[4],g:[4],h:[5],v:[6]}]]}
];
