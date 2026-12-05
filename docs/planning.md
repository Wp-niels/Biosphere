# BioSphere – planning en keuzes

Dit is het **ene document** waarin staat wat klaar is en wat de volgende stap is. Bijwerken na elke stap. Kort houden.
Hoe de site in elkaar zit: zie `README.md` (plattegrond). Details per wereld: `docs/overdracht.md` (naslag).

## Stand van zaken (3 dec 2026)
- Alle werk uit eerdere sessies staat in `main` (pull requests 1 t/m 5 en het savanne-ontwerp).
- Automatische controle: alle 36 werelden openen zonder fouten.
- De site staat online (gratis, GitHub Pages): https://wp-niels.github.io/Biosphere/ – wordt bijgewerkt bij elke merge naar `main`.

## Klaar
- Afbeeldingen in één huisstijl (5 dec): kleurenkaart `docs/kleurenkaart.md` (1 kleur per onderdeel, geen achtergrond); 11 SVG's in `afbeeldingen/` + `afbeeldingen/overzicht.html`; script `tools/afbeeldingen/overtrek.py`. Keuzes docent: kransslagaders rood, spier ≠ gewrichtskapsel, gehoorbeentjes botkleur, lichaamsomtrek mag blijven, doorzichtige achtergrond.
- Nieuwe afbeeldingen ingebouwd in Leren H5 (5 dec): `leren/h5-afbeeldingen.js` vervangt 11 figuren (skelet, gewricht, soorten gewrichten, kruisbrugcyclus, verteringsstelsel, hart, oog, oor, zenuwstelsel, zenuwcel, hersenen); labels opnieuw geplaatst met `Afb()` (punten in de afbeelding, labels automatisch). Hart: kleppen niet zichtbaar (buitenkant), labels zeilklep/halvemaanvormige klep vervallen. `maak-los`/`maak-voorbeeld` zetten de afbeeldingen in het bestand.
- Nog 4 afbeeldingen in huisstijl (5 dec): arm (buig-/strekspier, 5.2), spier-fibril (5.2), hormoonklieren (5.10) ingebouwd met labels; hersenen-voor in 5.9 naast zijaanzicht; 5.6 toont nu hart van buiten én de schematische tekening met kleppen. Nieuwe kaartkleuren: ontspannen spier, spierlijn, bindweefsel, nier, baarmoeder.
| Blok | Wat werkt |
|---|---|
| Kleinste bouwstenen | Atomen (O, H, C, N, P, Si), water, DNA, basenparen, nucleosoom, chromosoom; DNA-replicatie, eiwitsynthese |
| Cellen | Dierlijke cel, plantencel, spiercel, membraan van dichtbij, bladgroenkorrel; bacterie (kapsel, celwand, nucleoïde, plasmiden, zweepdraden, pili – nog geen leerdoelverwijzing) |
| Weefsels en organen | Blad en bladmoes; spier, bot en beenweefsel, buigspier/strekspier (arm) |
| Bloemplant | Bloem, meeldraad, stamper, zaadbeginsel; bestuiving, bevruchting, vrucht (peul), zaad (boon), kieming |
| Processen | Diffusie, osmose, turgor/plasmolyse, actief transport, endo-/exocytose, fotosynthese |
| Organismen | Indeling fase 1: rijken, dierenrijk, zoogdieren › mens › bewegingsstelsel (**wacht op beoordeling docent**) |
| Biosfeer | Aarde met zes klikgebieden. Ingebouwd: regenwoud (Amazone, 15 organismen) en koraalrif (13 organismen). Beide werken alleen online. |

## Ontwerpen (nog niet ingebouwd)
- **Savanne (Serengeti):** Blender-maquette `tools/blender/savanne.py` (droge tijd: gras, 3 schermacacia's, drinkplaats, termietenheuvel, rotsen; giraf, olifant, zebra, gnoe, leeuw, gier, mestkever). Wacht op akkoord docent.
- **BioNieuws:** `docs/bionieuws-ontwerp.md`. Wacht op antwoorden docent.

## Volgende stappen (in deze volgorde)
1. ~~Site online zetten~~ (klaar, 3 dec).
2. **Docent bekijkt de online site** en noteert per blok wat goed is en wat beter moet (vooral: indeling organismen fase 1, bacterie).
3. Savanne: na akkoord inbouwen zoals het koraalrif.
4. Regenwoud verbeteren: rivier mooier, dieren (luiaard, toekan, brulaap).
5. Overige klikgebieden één voor één (Veluwe, Noordpool, Eindhoven).
6. Windbloem.

## Werkwijze (afgesproken)
- Eén onderwerp per sessie en per pull request. Pas samenvoegen na bekijken op de online site.
- Eerst ontwerp (plaatje), na akkoord pas inbouwen.
- Werkwijze die goed werkte voor gebieden: referentieplaatjes van de docent + echte 3D-modellen (docent of Smithsonian CC0) in Blender.
- Automatische controle op GitHub bij elke wijziging (groen vinkje = in orde).

## Keuzes van de docent
- Alleen verplichte leerstof zichtbaar per niveau en leerjaar.
- Referentieafbeeldingen zijn leidend; dieren per gebied alleen als ze daar echt leven.
- Geen zoekopdracht ‘vind van elke diergroep een dier’.
- Koraalrif: zwaardvis en witte haai niet gebruikt (leven niet op het rif). Doejong of dolfijn kan erbij als er een model is.

## Bewaarpunten
- **Versie 1** – commit `c88930f` (2 dec 2026): aarde, klikgebieden, regenwoud. Alles nog in één bestand.
- **Versie 2** – commit `734fbe5`: code opgesplitst in losse bestanden. De site werkt hetzelfde.
- **Versie 3** – na deze opruimronde (3 dec 2026): alles samengevoegd, overzicht in README.

## Leeromgeving (nieuw, 3 dec)
- Stap 1: 8 thematische hoofdstukken (H1 Basis van het leven … H8 Onderzoeken) met paragrafen per niveau/leerjaar en syllabuskoppeling in `docs/leeromgeving-indeling.md` (concept 2, wacht op docent). Syllabus leidend, Bvj inspiratie; bronnen lokaal in `docs/bronnen/` (niet in git).
- Volgende: ontwerpplaatje schermen → lege leeromgeving → proefparagraaf L1 §2.2 Plantencel → per hoofdstuk vullen.
- Afbeeldingen: vooral 2D (SVG, labels per niveau); knop 2D⇄3D waar een wereld bestaat; 3D = kijkmodel zonder doorklikken; labels klikbaar voor korte uitleg, geen navigatie (keuze docent 3 dec).
- Besluiten 3 dec: meiose/populaties ook basis; los van PTA; kruisverwijzingen als link met knop ‘Terug naar waar je was’; begrippen blauw. Volgende: ontwerpplaatje paragraafpagina (2.1 De cel).
- Stap 3 klaar (3 dec): leeromgeving ingebouwd. Knop ‘Leren’ in de kopbalk. Bestanden: `leren/00-indeling.js` (LH: hoofdstukken/paragrafen/leerjaren), `leren/h2-cel-en-bouw.js` (LP['2.1'] volledig: varianten A/B/A2/B2/C, 2D-tekening met labels per niveau), `js/09-leren.js` (motor), `css/leren.css`. Voortgang in opslag ‘leren’ (bestudeerd, leerdoelen, vragen). 3D-kijkmodel via `S.kijk` (go/selPart/zoomInto geblokkeerd in 08-motor). Overige paragrafen: ‘binnenkort’.
- 2.2 klaar (3 dec, akkoord docent): `leren/h2-2-micro-organismen.js` (LP['2.2'], rode draad ‘vergeten lunchtrommel’; tekeningen bacterie (3D-knop), deling, schimmel, virus, resistentie). Havo/vwo leerjaar 3 krijgt de examenversie B2 (keuze docent; leerjaren 2.2 nu h/v 1,3,4). Begrippen die meerdere varianten delen staan in de gemeenschappelijke `begr` (varianten erven elkaars begr niet). Volgende: 2.3–2.6, elk in een eigen bestand `leren/h2-x-*.js`; vraag de docent of havo/vwo 3 ook bij 2.1 en 2.3 de examenversie krijgt.
- 2.3–2.6 geschreven (3 dec, wacht op beoordeling docent), elk een eigen bestand en zelfde opbouw als 2.2 (St-blokken e/s/v, examenvragen, begrippen):
  - 2.3 `leren/h2-3-weefsels-organen.js` (A, B, A2, B2, C; rode draad ‘rennen naar de bus’; tekeningen cel→organisme (3D spier), vier weefsels, blad (3D bladmoes), romp met organen (A2/B2), maagwand (C)).
  - 2.4 `leren/h2-4-celdeling.js` (A, B, A2, B2, C; rode draad ‘schaafwond’; tekeningen mitose (fasenamen alleen bij C), celcyclus, chromosoom (3D), mitose vs. reductiedeling (A2/B2), dier/plant, DNA-diagram (C)).
  - 2.5 `leren/h2-5-membraantransport.js` (alleen C; rode draad ‘infuus 0,9%’; membraan (3D), vier transportvormen, osmose; vwo: secundair actief transport).
  - 2.6 `leren/h2-6-differentiatie-stamcellen.js` (alleen C; rode draad ‘beenmergtransplantatie’; genexpressie, zygote→bloedcellen, worteltop; vwo: epigenetica).
  - Open vraag docent: krijgt havo/vwo 3 bij 2.1 en 2.3 ook de examenversie (zoals bij 2.2)?
- Volgende: docent beoordeelt 2.1; daarna per hoofdstuk vullen (nieuw gesprek per hoofdstuk, voorbeeld = LP['2.1']).
- 2.1 herschreven (uitgebreider, verhaal, begrippen in de tekst uitgelegd, voorbeelden) + knoppen Eenvoudig/Standaard/Verdiepend per paragraaf (blokken met `St(stand,html)`; keuze bewaard per paragraaf). Wacht op beoordeling docent.
- Uitlegtekeningen bij 2.1: inzoomen hand→cel, cel als bedrijf (metafoor), stevig/slap (vacuole als waterballon), fotosynthese↔verbranding (B2), route eiwit (C). Tekeningen alleen waar ze helpen (keuze docent).
- Tekeningen 2.1 kritisch herzien (docent): plantencel langwerpig, labels precies op het onderdeel, ER vast aan kernmembraan, inzoomen nu via ui (geen huidcellen), bedrijf-metafoor met gemarkeerde celdelen, lekke band, energie in één cel, exocytose.
- H1 geschreven (3 dec, wacht op beoordeling docent), elk een eigen bestand en zelfde opbouw als 2.2/2.3 (St-blokken e/s/v, tekeningen met labels, begrippen, ‘Dit moet je kennen’, controlevragen met uitleg). Alleen de varianten die de indeling vraagt:
  - 1.1 `leren/h1-1-levenskenmerken.js` (A, B, A2, B2, C; rode draad ‘Leeft het?’ kat, kiemende boon, robotstofzuiger, kaarsvlam; C: Marsrover, open systeem, virussen als grensgeval; vwo: entropie).
  - 1.2 `leren/h1-2-organisatieniveaus.js` (A, B, A2, B2, C; rode draad ‘honingbij in de boomgaard’; molecuul → biosfeer (3D aarde); cel → organisme kort met verwijzing naar 2.3; B2/C: systeemdenken, keten bestrijdingsmiddel → bij → volk → bestuiving; vwo: reductionisme/holisme).
  - 1.3 `leren/h1-3-rijken-soorten.js` (A, B, A2, B2; rode draad ‘soortenjacht op het schoolplein’; vier rijken (3D rijken) zoals TAX; soort/ras (paard × ezel); rijk → soort met de huiskat; bouw van bacterie/schimmel staat in 2.2).
  - 1.4 `leren/h1-4-determineren.js` (A, B, A2, B2; rode draad ‘beestjes onder een stoeptegel’; zoekkaart, determineertabel bodemdiertjes, route, insect/spin; A2/B2: tabel bladeren van bomen, eisen aan een tabel).
  - 1.5 `leren/h1-5-stoffen-van-het-leven.js` (alleen C; rode draad ‘je ontbijt’; water (3D), condensatie/hydrolyse, koolhydraten, vetten/fosfolipiden, eiwitten, DNA/RNA (3D), aantoningsreacties; vwo: vier structuurniveaus eiwit).
  - 1.6 `leren/h1-6-ontstaan-van-het-leven.js` (alleen C, vwo 6; rode draad ‘zwanenhalskolf van Pasteur’; Miller-Urey, RNA-wereld, protocel, LUCA, Grote Oxidatie, endosymbiose, 24-uursklok).
- Nieuw hulpmiddel: `node tools/maak-voorbeeld.mjs 1.3 [niveau] [leerjaar]` maakt `biosphere-voorbeeld.html` (losse site die meteen de paragraaf opent, met knoppen voor niveau, leerjaar en paragraaf). Niet in git.
- Volgende: docent beoordeelt H1 (voorbeeldlinks per paragraaf); daarna H3 vullen (nieuw gesprek, voorbeeld = LP['2.2'] en LP['2.3']).
- H3 geschreven (4 dec, wacht op beoordeling docent), elk een eigen bestand, zelfde opbouw als H1 (St-blokken e/s/v, tekeningen met klikbare labels, begrippen, ‘Dit moet je kennen’, controlevragen met uitleg). Alleen de varianten die de indeling vraagt:
  - 3.1 `leren/h3-1-energie.js` (A, B, A2, B2; rode draad ‘fietsen op een koude ochtend’; energieketen zon → fiets, waar blijft je energie, autotroof/heterotroof, fotosynthese ↔ verbranding, energiebalans (B2)).
  - 3.2 `leren/h3-2-fotosynthese.js` (A, B, A2, B2, C; rode draad ‘de wilg van Van Helmont’; plant in/uit (3D fotosynthese), joodproef, beperkende factor, dag/nacht; C: bladdoorsnede, lichtreacties/Calvincyclus in hoofdlijnen (3D bladgroenkorrel), compensatiepunt; vwo: isotopenproef).
  - 3.3 `leren/h3-3-verbranding.js` (A, B, A2, B2, C; rode draad ‘de 400 meter’; spiercel (3D mitochondrion), kalkwater, gisting, in-/uitgeademde lucht; C: glycolyse/citroenzuurcyclus/ademhalingsketen, melkzuur- en alcoholische gisting; vwo: RQ).
  - 3.4 `leren/h3-4-enzymen.js` (A, B, A2, B2, C; rode draad ‘pudding met verse ananas’; slot-sleutel, temperatuur, pH, verteringsenzymen; C: activeringsenergie, verzadiging, remmers, cofactoren, regulatie; vwo: induced fit, allosterie).
  - 3.5 `leren/h3-5-assimilatie-dissimilatie.js` (alleen C; rode draad ‘kiemende boon wordt eerst lichter’; stofwisselingsschema, ATP/ADP, koolstof- en voortgezette assimilatie; vwo: exergoon/endergoon).
  - 3.6 `leren/h3-6-fotosynthese-celademhaling-detail.js` (alleen C, vwo 5; rode draad ‘bruin vet van een baby’; chemiosmose, mitochondrion (3D), glycolyse t/m oxidatieve fosforylering met balans, lichtreacties, Calvincyclus, fotorespiratie, C4/CAM).
  - Verwijzingen naar nog niet geschreven paragrafen (o.a. 5.3, 5.4, 5.5, 6.9, 7.2, 7.3, 8.2) tonen nu nog ‘binnenkort’.
- Volgende: docent beoordeelt H1 en H3 (voorbeeldlinks); daarna H4 vullen.

**H3 uitgebreid (4 dec, na feedback docent ‘te weinig uitleg’):** meer uitleg in alle paragrafen. 3.1: wat is energie (geld-metafoor, vormen), energie per activiteit, voedingsstoffen + etiket, nieuwe tekening ‘Van boterham tot spiercel’, energie in planten, verlies per schakel. 3.2: huidmondjes/sluitcellen/verdamping, vervoer (wortelharen, hout- en bastvaten), proeven van Priestley en Ingenhousz, waarom fotosynthese belangrijk is. 3.3: verbranding vs. vuur, ademhaling/hartslag bij inspanning, verzopen kamerplant, gisting ook eenvoudig. 3.4: werking stap voor stap, enzymen in/buiten de cel, katalaseproef met controle. 3.5: uitgewerkt voorbeeld boterham → spier. 3.6: oxidatie en reductie. Tekeningen opnieuw nagelopen; pijlen/labels verbeterd (3.1 route, 3.2 plant, 3.3 cel, 3.4 pudding, 3.6 lichtreacties). Wacht op beoordeling docent.

**H4 geschreven (4 dec, wacht op beoordeling docent):** elk een eigen bestand, zelfde opbouw als H1–H3, alle niveaus die de indeling vraagt.
- 4.1 Bouw van de plant (A, B, A2, B2, C) – rode draad tomatenplant op het balkon. Organen, wortel (wortelharen, groeipunt, wortelmutsje), stengel, blad, vervoer door hout- en bastvaten, kleurstofproef, welk deel eet je; B: jaarringen; A2/B2: verdamping en proeven, doorsnede stengel; C: weefsels, opname in de wortel (endodermis, bandje van Caspary, worteldruk), cohesie-spanningstheorie, bron/verbruiker, cambium. Tekeningen: plant, wortelpunt, vervoer, kleurproef, stengel, jaarring, wortel-doorsnede.
- 4.2 Dieren: gewerveld en ongewerveld (A, B, A2, B2) – rode draad slootonderzoek. Inwendig/uitwendig skelet, vijf klassen met tabel, ongewervelde groepen, lastige gevallen. Tekeningen: skelet, vijf klassen (3D: gewervelden), ongewervelden (3D), insect en spin.
- 4.3 Aanpassingen (A, B, A2, B2, C) – rode draad poolvos en fennek. Bouw/gedrag/werking, kou, hitte/droogte, water, voedsel (snavels), schutkleur/waarschuwingskleur/nabootsing; B2: oppervlak/inhoud; C: endotherm/ectotherm, Bergmann/Allen, tegenstroom, xerofyten/hydrofyten. Steeds de uitleg ‘aanpassing ontstaat door natuurlijke selectie’.
- 4.4 Gedrag (A, B, B2, C) – rode draad puppy Bo. Prikkel-reactie, motivatie, objectief beschrijven, ethogram, aangeboren gedrag en sleutelprikkel (Tinbergen), leervormen; B2: gedragsketen, conflictgedrag, gedragsonderzoek; C: vier vragen van Tinbergen.
- 4.5 Sociaal gedrag (B2, C) – rode draad wolven op de Veluwe. Groepsleven, rangorde, dreigen/onderwerpen, territorium, communicatie, honingbij en kwispeldans; C: kosten/baten, ritualisering, altruïsme en verwantenselectie.
- Verwijzingen naar nog niet geschreven paragrafen (H5–H8) tonen ‘binnenkort’.

**H5 geschreven (4 dec, wacht op beoordeling docent):** elk een eigen bestand (`leren/h5-1` t/m `h5-12`), zelfde opbouw als H1–H4, alle niveaus die de indeling vraagt. Havo/vwo (C, stand ‘verdiepend’) bewust veel uitgebreider: mechanismen stap voor stap, Binas-getallen, verbanden met andere paragrafen, en per paragraaf minstens één uitgewerkt voorbeeld of examenvaardigheid (grafiek, proef of berekening).
- 5.1–5.4: skelet, spieren, voeding, vertering (zie commits).
- 5.5 Ademhaling – 5.6 Bloed en hart (rode draad opa met hartinfarct; drukgrafiek, hartminuutvolume, bloedgroepen; vwo: Frank-Starling, foetale bloedsomloop) – 5.7 Uitscheiding (rode draad 40 km wandelen; nefronberekening, ADH/aldosteron, temperatuurregeling, dialyse) – 5.8 Zintuigen (rode draad festival; dioptrieën, decibel, absorptiegrafiek; vwo: laterale remming).
- 5.9 Zenuwstelsel (rode draad hete pan; C: rustpotentiaal, actiepotentiaal met grafiek, geleidingssnelheid berekenen, synaps met EPSP/IPSP en tabel drugs/gifstoffen, mono-/polysynaptische reflex, autonoom zenuwstelsel, hersenen, reactietijd t = √(2d/g)).
- 5.10 Hormonen (B, A2, B2, C; rode draad Sem met diabetes type 1; glucoseregeling, terugkoppeling schildklier, glucosetolerantietest; C: eiwit- vs steroïdhormonen, hypothalamus/hypofyse, berekening glucose in bloed, diabetes type 1/2, stress (adrenaline, cortisol); vwo: signaalcascade).
- 5.11 Afweer (A2, B2, C; rode draad vuile schaafwond en mazelen; barrières, fagocytose, antistoffen, grafiek eerste/tweede reactie; B2: groepsimmuniteit, allergie, vaccinonderzoek; C: MHC, T-helper, klonale selectie, plasmacellen, cytotoxische T-cellen, vaccintypen incl. mRNA, berekening 1 − 1/R₀, transplantatie, anti-D, hiv; vwo: monoklonale antistoffen).
- 5.12 Leefstijl (A, B, A2, B2; rode draad feest na de toetsweek; verslaving, alcohol met promillageberekening en grafiek, roken/vapen, drugs en lachgas; B2: beloningssysteem en dopamine, onderzoek roken en longkanker).
- Verwijzingen naar H6–H8 tonen ‘binnenkort’.

**H3/H4 havo/vwo (C) aangevuld (4 dec):** 3.2 licht en pigmenten (absorptie-/werkingsspectrum, Engelmann), berekening bruto/netto fotosynthese, proef waterpest; 3.3 energierendement (32% vs 2%), drie energiesystemen in de spier, training, proef met gist; 3.4 proef met amylase (snelheid = 1000/t, Q₁₀), beginsnelheid, enzymen in de praktijk; 3.5 berekening energiebalans; 3.6 gifstoffen en de ademhalingsketen (cyanide, oligomycine, DNP); 4.1 potometer met berekening; 4.3 berekening oppervlak/inhoud, thermoneutrale zone; 4.4 habituatie/sensitisatie, tijdsbudget berekenen; 4.5 regel van Hamilton met berekening, optimale groepsgrootte. Extra controlevragen bij 3.2–3.5, 4.3 en 4.5.
- Volgende: docent beoordeelt H5 en de aanvullingen; daarna H6.
