# BioSphere

Interactieve 3D-biologiemethode voor het voortgezet onderwijs. Je zoomt van organen naar weefsels, cellen, organellen en moleculen, met uitleg, oefeningen en toetsen per niveau en leerjaar.

Open `index.html` in een browser om de site te bekijken (download dan de hele map, niet alleen dit bestand). Het regenwoud werkt alleen als de site online staat.

---

## Zo begin je (eenmalig, ± 10 minuten)

### 1. Zet de bestanden op GitHub
1. Ga naar **github.com** en log in.
2. Klik rechtsboven op **+** → **New repository**.
3. Naam: `biosphere`. Kies **Private** (alleen jij ziet het) of **Public** (zie stap 3). Klik **Create repository**.
4. Klik op de link **uploading an existing file**.
5. Pak het zip-bestand uit en sleep **alle bestanden en mappen** in het venster.
   - Let op: de map `.github` is soms verborgen. Op een Mac: druk in Finder op **Cmd + Shift + punt** om hem te zien. Lukt het niet, geen probleem: de site werkt ook zonder.
6. Klik onderaan op **Commit changes**.

### 2. Verder bouwen met Claude Code
1. Ga naar **claude.ai/code** en koppel je GitHub-account als daarom gevraagd wordt.
2. Kies de repository `biosphere`.
3. Typ bijvoorbeeld: *“Bouw de bloem zoals in CLAUDE.md staat.”*
   Claude leest dan zelf `CLAUDE.md` met alle afspraken.
4. Claude zet de wijzigingen terug op GitHub. Je ziet ze onder **Commits** en kunt een oude versie altijd terugzetten.

**Zuinig met credits**
- Geef één duidelijke opdracht per keer en bundel kleine wensen.
- Begin voor een nieuw onderwerp een nieuwe sessie; `CLAUDE.md` zorgt dat Claude direct weet hoe alles werkt.
- Vraag niet om tussentijdse screenshots als dat niet nodig is.

### 3. (Optioneel) De site online zetten met GitHub Pages
1. Ga in je repository naar **Settings** → **Pages**.
2. Bij *Branch* kies je **main** en **/ (root)** → **Save**.
3. Na een paar minuten staat de site op `https://<jouw-gebruikersnaam>.github.io/biosphere/`.

- Gratis GitHub Pages werkt alleen bij een **Public** repository. Als docent kun je via **GitHub Education** gratis GitHub Pro krijgen; dan kan het ook privé.
- Op GitHub Pages wordt het profiel en de voortgang van leerlingen in hun eigen browser bewaard. Er is nog geen inlog of centrale opslag.
- De huidige versie op claude.ai (artifact) blijft gewoon werken.

---

## Wat staat waar
| Bestand | Wat |
|---|---|
| `index.html` | Startpagina: laadt de opmaak en alle onderdelen hieronder |
| `css/` | Opmaak (kleuren, lettertypes) |
| `js/` | De motor: menu, leerpaneel, opdrachten, camera, klikken |
| `lesstof/` | Alle teksten, leerdoelen, oefeningen en toetsvragen |
| `werelden/` | De 3D-werelden |
| `modellen/` | 3D-modellen uit Blender (regenwoud) |
| `docs/planning.md` | Wat klaar is en wat de volgende stap is |
| `CLAUDE.md` | Werkafspraken voor Claude Code |
| `docs/overdracht.md` | Uitgebreide beschrijving en planning |
| `docs/leerdoelen-koppeling.md` | Welke leerstof bij welk niveau en leerjaar hoort |
| `docs/referenties/` | Referentieafbeeldingen voor de 3D-modellen |
| `tools/` | Controles, test van alle werelden, Blender-scripts, losse versie maken |
| `.github/workflows/controle.yml` | GitHub controleert de code bij elke wijziging (groen vinkje = in orde) |
