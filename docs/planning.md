# BioSphere – planning en keuzes

Dit is het **ene document** waarin staat wat klaar is en wat de volgende stap is. Bijwerken na elke stap. Kort houden.
Hoe de site in elkaar zit: zie `README.md` (plattegrond). Details per wereld: `docs/overdracht.md` (naslag).

## Stand van zaken (3 dec 2026)
- Alle werk uit eerdere sessies staat in `main` (pull requests 1 t/m 5 en het savanne-ontwerp).
- Automatische controle: alle 36 werelden openen zonder fouten.
- De site staat online (gratis, GitHub Pages): https://wp-niels.github.io/Biosphere/ – wordt bijgewerkt bij elke merge naar `main`.

## Klaar
- Afbeeldingen in één huisstijl (5 dec): kleurenkaart `docs/kleurenkaart.md` (1 kleur per onderdeel, geen achtergrond); 11 SVG's in `afbeeldingen/` + `afbeeldingen/overzicht.html`; script `tools/afbeeldingen/overtrek.py`. Keuzes docent: kransslagaders rood, spier ≠ gewrichtskapsel, gehoorbeentjes botkleur, lichaamsomtrek mag blijven, doorzichtige achtergrond.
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
