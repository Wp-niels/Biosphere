# BioNieuws – ontwerp (ter goedkeuring)

Status: **ontwerp, nog niets gebouwd**. Na goedkeuring door de docent wordt fase per fase gebouwd.

BioNieuws is een nieuwsomgeving in BioSphere waarin leerlingen actueel biologisch nieuws lezen, met eigen educatieve uitleg, vragen, een koppeling naar de 3D-leermodules en een volledige APA-bronvermelding.

---

## 1. Uitgangspunten

| # | Eis | Hoe in dit ontwerp |
|---|-----|--------------------|
| 1 | RSS-feeds en nieuws-API's | Ophaalscript ondersteunt RSS/Atom en JSON-API's via één bronnenlijst (§3, §5). |
| 2 | Bronnenbeheer | Bestand `nieuws/bronnen.json` + beheerpagina voor de docent (§4.1, §6.3). |
| 3 | Automatisch ophalen, indelen, controleren | Dagelijkse GitHub-actie: ophalen → filteren → indelen → controleren → in de *inbox* (§5). |
| 4 | Auteursrecht en voorwaarden | Per bron vastgelegd wat mag; het script houdt zich daaraan (§7). |
| 5 | Geen volledige artikelen of beschermde afbeeldingen | Alleen titel, korte omschrijving (max. ±300 tekens) en link; geen afbeeldingen van de bron, tenzij open licentie (§7). |
| 6 | Eigen educatieve uitleg | Uitleg per bericht in drie niveaus, door de docent geschreven of goedgekeurd (§4.2). |
| 7 | Filters onderwerp, leerjaar, moeilijkheid | Sluit aan op bestaande `CUR`, `tierOf` en `TOP` (§6.1). |
| 8 | Koppeling met leermodules | Bericht verwijst naar `TOP`-onderwerpen; knop opent de 3D-wereld (§6.2). |
| 9 | Kennisvragen en verdieping | Zelfde opdrachttypen als in `TOP.ex` (mc, match, order, open) (§4.2). |
| 10 | APA 7 en betrouwbare bronnen | Bronvermelding wordt uit opgeslagen gegevens samengesteld, nooit verzonnen; links worden gecontroleerd (§8). |

**Belangrijkste keuze:** er komt **geen** zichtbaar bericht voor leerlingen zonder goedkeuring van de docent. Automatisering vult alleen een inbox. Dat waarborgt juistheid, auteursrecht en niveau.

---

## 2. Technische architectuur

BioSphere is nu één statisch bestand (`index.html`) zonder server of database; voorkeuren staan in `localStorage`. Dat blijft zo. BioNieuws voegt toe:

```
┌──────────────────────── GitHub (repository) ────────────────────────┐
│                                                                     │
│  nieuws/bronnen.json      ← bronnenlijst (beheer door docent)       │
│        │                                                            │
│  GitHub-actie "BioNieuws ophalen" (dagelijks, 06:00)                │
│  tools/nieuws/haal.mjs                                              │
│   1 ophalen   RSS/Atom/API                                          │
│   2 filteren  op biologische trefwoorden (uit TOP.syn)              │
│   3 indelen   onderwerp, leerjaar, moeilijkheid (voorstel)          │
│   4 controleren  link werkt? dubbel? bron betrouwbaar? DOI?         │
│   5 (optioneel) AI-concept voor uitleg + vragen                     │
│        ▼                                                            │
│  nieuws/inbox.json        ← voorstellen, NIET zichtbaar voor leerling│
│        │  docent keurt goed / past aan (beheerpagina)               │
│        ▼                                                            │
│  nieuws/berichten.json    ← gepubliceerde berichten                 │
│                                                                     │
│  GitHub-actie "Links controleren" (wekelijks) → meldt dode links    │
└─────────────────────────────────────────────────────────────────────┘
                │ (GitHub Pages of eigen hosting)
                ▼
  index.html  ── laadt nieuws/berichten.json alleen als BioNieuws
                 geopend wordt (rest van de site ongewijzigd)
```

Waarom zo:
- **Browsers mogen RSS van andere sites meestal niet direct lezen** (CORS). Ophalen moet dus op een server; een geplande GitHub-actie is gratis, past bij de huidige werkwijze (er draait al `controle.yml`) en vraagt geen eigen server.
- **Geen database nodig**: de "database" bestaat uit drie JSON-bestanden in de repository. Elke wijziging staat in de geschiedenis van GitHub (wie, wat, wanneer) – handig voor verantwoording.
- **Offline/zonder nieuws**: als `berichten.json` niet laadt, toont BioNieuws ‘Nog geen nieuws beschikbaar’; de rest van BioSphere werkt gewoon.
- **Sleutels** (bijv. voor een nieuws-API of de Claude-API) staan als *GitHub Secret*, nooit in de code of in de browser.

Nieuwe bestanden:

| Bestand | Doel |
|---|---|
| `nieuws/bronnen.json` | Nieuwsbronnen + gebruiksvoorwaarden |
| `nieuws/inbox.json` | Automatisch gevonden voorstellen |
| `nieuws/berichten.json` | Goedgekeurde berichten (dit leest de site) |
| `tools/nieuws/haal.mjs` | Ophalen, filteren, indelen, controleren |
| `tools/nieuws/apa.mjs` | APA-bronvermelding samenstellen (ook gebruikt in de site) |
| `tools/nieuws/links.mjs` | Linkcontrole |
| `.github/workflows/nieuws.yml` | Dagelijks ophalen + wekelijkse linkcontrole |
| `beheer.html` | Beheerpagina voor de docent (los van de leerlingensite) |

In `index.html` komt alleen een afgebakend BioNieuws-deel (eigen anker `// === BioNieuws ===`, functies `nwsOpen`, `nwsList`, `nwsShow`, `apaRef`). Bestaande werelden, menu-logica en opdrachten worden **niet** gewijzigd; BioNieuws hergebruikt ze alleen (zie §6.2).

---

## 3. API-integraties

Alleen officiële feeds/API's, geen *scraping* van webpagina's.

**Nieuwsbronnen (voorstel, per bron voorwaarden controleren in fase 0):**

| Soort | Voorbeelden | Toegang |
|---|---|---|
| Nederlandstalig wetenschapsnieuws | NEMO Kennislink, EOS Wetenschap, NOS (rubriek Tech/Wetenschap) | RSS |
| Kennisinstellingen (persberichten) | Wageningen University & Research, Naturalis, RIVM, universiteiten | RSS |
| Internationaal | ScienceDaily, EurekAlert!, *Nature* News | RSS |
| Open access (vrije licentie) | PLOS, *eLife* | RSS/API, CC BY |

**Hulp-API's (geen nieuws, wel controle en bronvermelding):**

| API | Waarvoor |
|---|---|
| Crossref REST API | Bij een DOI: officiële titel, auteurs, tijdschrift, jaar → APA voor de wetenschappelijke bron |
| Europe PMC / PubMed | Vinden van het onderliggende wetenschappelijke artikel |
| Unpaywall | Is het artikel vrij toegankelijk (open access)? |
| Wikimedia Commons API | Afbeeldingen mét vrije licentie + makersnaam (alleen als de docent dat kiest) |
| Claude-API (optioneel) | Concepttekst voor uitleg en vragen; altijd als *concept*, docent keurt goed |

Commerciële nieuws-aggregators (zoals NewsAPI) zijn optioneel en pas na controle van de licentie: vaak verbieden die gebruik in een publieke site zonder betaald abonnement.

---

## 4. Gegevensmodel ("database-aanpassingen")

Er is geen bestaande database. Nieuw zijn drie JSON-bestanden.

### 4.1 Bron (`nieuws/bronnen.json`)

```json
{
  "id": "kennislink",
  "naam": "NEMO Kennislink",
  "uitgever": "NEMO Science Museum",
  "soort": "rss",                       // rss | atom | api
  "url": "https://…/feed",
  "taal": "nl",
  "actief": true,
  "betrouwbaarheid": "wetenschapsjournalistiek", // zie §8.3
  "rechten": {
    "voorwaardenUrl": "https://…",
    "gecontroleerdOp": "2026-12-02",
    "titelEnLink": true,
    "samenvattingMaxTekens": 300,       // 0 = geen tekst overnemen
    "afbeeldingen": "nee",              // nee | open-licentie | toestemming
    "toestemmingNotitie": "",
    "vermeldingVerplicht": "Bron: NEMO Kennislink"
  },
  "filter": { "categorieen": ["biologie","natuur","gezondheid"] }
}
```

Een bron zonder ingevulde `rechten` wordt door het script **overgeslagen**.

### 4.2 Bericht (`nieuws/berichten.json`; inbox gebruikt hetzelfde model met `status`)

```json
{
  "id": "2026-12-01-kennislink-mieren-schimmels",
  "status": "gepubliceerd",             // voorstel | concept | gepubliceerd | gearchiveerd | link-kapot
  "bron": "kennislink",
  "origineel": {                        // alleen bibliografische gegevens, nooit de volledige tekst
    "titel": "…",
    "auteurs": ["Jansen, A."],          // leeg als onbekend – nooit verzinnen
    "datum": "2026-12-01",              // of null
    "site": "NEMO Kennislink",
    "url": "https://…",
    "fragment": "…max. 300 tekens…",
    "linkStatus": { "ok": true, "gecontroleerd": "2026-12-02", "eindUrl": "https://…" }
  },
  "extraBronnen": [                     // aanvullende wetenschappelijke bronnen
    { "soort": "wetenschappelijk", "doi": "10.xxxx/…", "auteurs": [...], "jaar": 2026,
      "titel": "…", "tijdschrift": "…", "jaargang": "12", "nummer": "3", "paginas": "1–10",
      "url": "https://doi.org/10.xxxx/…" }
  ],
  "onderwerpen": ["schimmel","symbiose"],   // TOP-ids → koppeling leermodules
  "niveaus": ["havo","vwo"],               // leeg = alle niveaus
  "leerjaren": [2,3],
  "moeilijkheid": 2,                       // 1 eenvoudig | 2 standaard | 3 verdiepend (= tierOf)
  "uitleg": {                              // eigen tekst, drie niveaus (zoals TOP.intro)
    "1": "…", "2": "…", "3": "…",
    "begrippen": [["symbiose","…"]],
    "bronnen": ["origineel","extra:0"],     // welke bronnen deze uitleg gebruikt
    "maker": "docent",                     // docent | ai-concept-goedgekeurd
    "goedgekeurd": { "door": "docent", "op": "2026-12-02" }
  },
  "opdrachten": [ /* zelfde vorm als TOP.ex: mc, match, order, open; min, v, need */ ],
  "verdieping": [ { "titel": "…", "opdracht": "…", "bronnen": ["extra:0"] } ],
  "afbeelding": null                       // of { url, maker, licentie, licentieUrl, bronUrl }
}
```

### 4.3 Wijzigingen aan bestaande gegevens
Geen. `TOP`, `CUR`, `INFO`, `LEVELS` blijven ongewijzigd; BioNieuws *leest* ze alleen. Leerlingvoorkeuren (gelezen berichten, filterkeuze) gaan in `localStorage` met de bestaande sleutelvorm `bs_nws…`.

---

## 5. Automatisch ophalen, indelen en controleren

Dagelijkse GitHub-actie (`haal.mjs`):

1. **Ophalen** – per actieve bron de feed/API lezen; netjes: eigen *User-Agent* zonder persoonsgegevens, maximaal één keer per dag, `robots.txt` en limieten respecteren.
2. **Dubbels verwijderen** – op URL (zonder trackingparameters) en vrijwel gelijke titel.
3. **Filteren op biologie** – trefwoordenlijst opgebouwd uit `TOP[].name` en `TOP[].syn` plus een vaste lijst (bijv. evolutie, ecosysteem, DNA, virus). Geen treffer → weggelaten.
4. **Indelen (voorstel)** –
   - *onderwerpen*: TOP-ids waarvan trefwoorden voorkomen;
   - *leerjaar/niveau*: afgeleid uit `CUR` (in welk leerjaar is dat onderwerp leerstof);
   - *moeilijkheid*: eenvoudige leesbaarheidsmaat + aantal vakbegrippen.
   De docent past dit aan bij goedkeuring.
5. **Controleren** –
   - link geeft status 200 en de paginatitel lijkt op de feedtitel (juiste artikel);
   - bron heeft ingevulde rechten;
   - DOI gevonden? → gegevens via Crossref ophalen;
   - ontbrekende gegevens worden als *ontbrekend* gemarkeerd, niet aangevuld met gokwerk.
6. **(Optioneel) AI-concept** – uitleg in drie niveaus en 3–5 vragen, gebaseerd op titel, fragment en (open access) wetenschappelijk artikel. Altijd `status: "concept"` en het label ‘door AI opgesteld, gecontroleerd door docent’ na goedkeuring.
7. **Wegschrijven** naar `nieuws/inbox.json` en committen.

Wekelijkse **linkcontrole** (`links.mjs`) loopt alle gepubliceerde berichten na; kapotte of omgeleide links krijgen `link-kapot` en verschijnen bovenaan in de beheerpagina. Leerlingen zien dan een melding ‘link tijdelijk niet bereikbaar’ in plaats van een dode link.

---

## 6. Gebruikerservaring

### 6.1 Leerling
- **Ingang**: knop ‘BioNieuws’ (krant-icoon) in de bovenbalk/menu, náást de bestaande blokken; geen nieuwe 3D-wereld.
- **Overzicht**: kaarten met titel, datum, bron, onderwerp-icoon (bestaande `ICONX`), moeilijkheid (●○○). Geen afbeeldingen van de bron; wel BioSphere-iconen.
- **Filters** (bovenaan):
  - *Onderwerp* – per blok uit `LVGROUP` (Leven op aarde, Binnen een organisme, …) en per onderwerp;
  - *Leerjaar/niveau* – standaard het ingestelde niveau en leerjaar van de leerling (zoals nu in het menu);
  - *Moeilijkheid* – eenvoudig / standaard / verdiepend (standaard = `tierOf`).
  - Standaard toont BioNieuws alleen berichten bij de leerstof van de leerling (zelfde gedachte als `ok(id)`); ‘Toon alles’ kan.
- **Bericht** (paneel in dezelfde stijl als het leerpaneel):
  1. Titel + bron + datum
  2. Kort fragment (gemarkeerd als citaat) + knop **‘Lees het originele artikel ↗’**
  3. **Uitleg** op het niveau van de leerling (wisselbaar 1/2/3), begrippen klikbaar
  4. **Kijk in 3D**: knoppen naar de gekoppelde leermodules (`go(id)`)
  5. **Kennisvragen** (bestaande opdrachtweergave) en **Verdieping**
  6. **Bronvermelding** (APA 7, altijd onderaan, zie §8)
- Onder de uitleg en onder een AI-concept staat steeds een korte regel ‘Gebaseerd op: [1] [2]’ die naar de bronvermelding springt.

### 6.2 Koppeling met leermodules
- Bericht → module: knoppen ‘Kijk in 3D: Bloem’ gebruiken de bestaande navigatie (`go`).
- Module → bericht: in het leerpaneel van een onderwerp verschijnt (alleen als er nieuws is) een regel ‘In het nieuws: 2 berichten’. Dit is de enige kleine toevoeging aan een bestaand paneel; uit te zetten.

### 6.3 Docent (beheerpagina `beheer.html`)
- **Inbox**: voorstellen met bron, fragment, voorgestelde indeling en controle-uitkomst (✓ link, ✓ rechten, ⚠ auteur ontbreekt). Knoppen: *Goedkeuren*, *Bewerken*, *Afwijzen*.
- **Bewerken**: uitleg (3 niveaus), vragen (zelfde invoer als opdrachten), onderwerpen, leerjaren, extra bronnen (DOI plakken → gegevens worden opgehaald), APA-voorbeeld live zichtbaar.
- **Bronnen**: toevoegen, aan/uit, voorwaarden en datum van controle invullen.
- **Opslaan**: de pagina maakt de wijziging in GitHub (via een persoonlijke GitHub-sleutel die alleen in de browser van de docent staat), óf – eenvoudiger – downloadt het bijgewerkte JSON-bestand dat de docent uploadt. Keuze: zie open vragen.

---

## 7. Auteursrecht en gebruiksvoorwaarden

- Per bron vastgelegd (`rechten`) en door de docent gecontroleerd vóór activering; datum van controle wordt bewaard en jaarlijks opnieuw gevraagd.
- Overname beperkt tot **titel, korte omschrijving uit de feed en link** (citaatrecht: kort, met bronvermelding, ter ondersteuning van eigen uitleg).
- **Nooit** volledige artikelteksten ophalen of opslaan.
- **Afbeeldingen**: standaard geen. Alleen met open licentie (bijv. CC BY van PLOS of Wikimedia Commons) of schriftelijke toestemming, en dan altijd met maker, licentie en link.
- Uitleg en vragen zijn **eigen tekst**, niet herschreven artikeltekst.
- Bronnen die het verbieden worden niet gebruikt, ook al hebben ze een RSS-feed.

---

## 8. APA-bronvermelding en betrouwbare bronnen (eis 10)

### 8.1 Opbouw
Onderaan ieder bericht, onder het kopje **Bronvermelding**, in twee groepen:

**Nieuwsbron**
> Jansen, A. (2026, 1 december). *Mieren kweken hun eigen schimmels*. NEMO Kennislink. https://www.nemokennislink.nl/…

**Wetenschappelijke bron(nen)**
> Pietersen, B., & De Vries, C. (2026). Titel van het artikel. *Tijdschrift*, *12*(3), 1–10. https://doi.org/10.xxxx/…

Regels (APA 7, Nederlandse notatie – zie open vraag):
- Titel van een webartikel cursief; website niet cursief; tijdschrift en jaargang cursief.
- Geen auteur → titel vooraan: *Titel*. (2026, 1 december). Site. URL
- Geen datum → (z.d.) en eventueel ‘Geraadpleegd op 2 december 2026, van URL’.
- **Ontbrekende gegevens worden weggelaten, nooit verzonnen.** Het script vult alleen in wat in de feed, op de pagina (metagegevens) of in Crossref staat.
- Iedere URL is een aanklikbare link (`target="_blank" rel="noopener"`).
- Meerdere bronnen → elk afzonderlijk, alfabetisch binnen hun groep, genummerd [1], [2] zodat de uitleg ernaar kan verwijzen.
- Afbeelding met open licentie → aparte regel ‘Afbeelding: maker, licentie, link’.

De APA-tekst wordt **niet** als losse tekst opgeslagen maar steeds uit de velden samengesteld (`apa.mjs`, dezelfde code in site en beheerpagina). Zo is de notatie overal gelijk en blijft ze kloppen na een correctie.

### 8.2 Bronvermelding bij uitleg en AI-teksten
- Uitleg, begrippen, vragen en verdieping hebben een veld `bronnen` met verwijzingen naar [1], [2].
- Onder elk tekstblok staat ‘Gebaseerd op: [1] [2]’; bij AI-teksten: ‘Concepttekst door AI opgesteld op basis van [1] [2], gecontroleerd door de docent’.
- Een AI-concept zonder bronverwijzing kan in de beheerpagina niet worden goedgekeurd.

### 8.3 Betrouwbaarheid
- Elke bron krijgt een categorie: *wetenschappelijk tijdschrift*, *kennisinstelling/universiteit*, *wetenschapsjournalistiek*, *algemeen nieuws*. Leerlingen zien die als klein label (goede oefening in bronnenkritiek).
- Alleen bronnen uit de bronnenlijst; geen sociale media of onbekende sites.
- Optionele vraag bij elk bericht: ‘Hoe betrouwbaar is deze bron? Waarom?’ (koppelt aan vaardigheden).

### 8.4 Linkcontrole
- Bij binnenkomst en wekelijks: status 200, geen omleiding naar een andere pagina (bijv. startpagina), paginatitel komt overeen.
- DOI-links worden via `doi.org` gecontroleerd.
- Mislukt → status `link-kapot`, docent krijgt melding; de site toont de bronvermelding wel, met de mededeling dat de link tijdelijk niet werkt.

---

## 9. Gefaseerd implementatieplan

| Fase | Inhoud | Resultaat | Wat de docent doet |
|---|---|---|---|
| **0 Voorbereiding** | Bronnen kiezen; per bron gebruiksvoorwaarden nalezen en vastleggen in `bronnen.json` | Goedgekeurde bronnenlijst (± 6–10 bronnen) | Bronnenlijst en rechten goedkeuren |
| **1 Leerlingweergave (handmatig)** | BioNieuws-knop, overzicht, berichtpaneel, filters, APA-weergave, koppeling naar 3D-modules; 3–5 voorbeeldberichten met de hand | Werkende BioNieuws in de site, zonder automatisering | Voorbeeldberichten en vormgeving beoordelen |
| **2 Opdrachten** | Kennisvragen en verdieping via bestaande opdrachtweergave; ‘In het nieuws’ in het leerpaneel | Vragen bij berichten | Vragen beoordelen |
| **3 Automatisch ophalen** | GitHub-actie: ophalen, filteren, indelen, controleren → `inbox.json`; Crossref voor DOI's | Dagelijkse inbox met voorstellen | Een week meekijken: klopt de selectie? |
| **4 Beheerpagina** | `beheer.html`: inbox, bewerken, goedkeuren, bronnenbeheer | Docent publiceert zonder Claude | Uitproberen |
| **5 Linkcontrole** | Wekelijkse controle + meldingen | Geen dode links bij leerlingen | – |
| **6 (optioneel) AI-concepten** | Conceptuitleg en -vragen via Claude-API met verplichte bronverwijzing | Minder schrijfwerk | Kiezen of dit gewenst is (kost API-tegoed) |

Elke fase is los bruikbaar; na fase 1 heeft de docent al een werkende nieuwsomgeving.

---

## 10. Open vragen aan de docent

1. **Hosting** – staat BioSphere op GitHub Pages (of komt het daar)? Automatisch ophalen werkt alleen als `index.html` online naast de map `nieuws/` staat.
2. **APA-notatie** – Nederlandse aanpassing (‘z.d.’, ‘1 december’, ‘Geraadpleegd op’) of internationale Engelse notatie?
3. **Taal van bronnen** – alleen Nederlandstalig, of ook Engelstalig (meer en sneller nieuws, met Nederlandse uitleg)?
4. **Beheer** – opslaan via GitHub-sleutel in de beheerpagina (gemakkelijk) of via downloaden/uploaden (geen sleutel nodig)?
5. **AI-concepten (fase 6)** – gewenst? Dit vraagt een Claude-API-sleutel en kost per bericht een klein bedrag.
6. **Afbeeldingen** – helemaal geen, of ook open-licentiebeelden (Wikimedia Commons, CC BY) met bronvermelding?
