# BioSphere

Interactieve 3D-biologiemethode voor het voortgezet onderwijs. Leerlingen zoomen van de aarde naar organismen, organen, weefsels, cellen, moleculen en atomen, met uitleg, oefeningen en toetsen per niveau en leerjaar.

- **Bekijken:** zodra GitHub Pages aan staat: `https://wp-niels.github.io/Biosphere/` (zie onderaan).
- **Wat klaar is en wat de volgende stap is:** `docs/planning.md`.

---

## Plattegrond: hoe de site werkt

Het menu heeft vier blokken. In elk blok staan onderwerpen; elk onderwerp opent een 3D-wereld.
Klik = onderdeel kiezen en uitleg lezen. Dubbelklik = inzoomen naar het kleinere niveau.

```
Leven op aarde
  Biosfeer ........ Aarde ──dubbelklik──> Regenwoud (Amazone)
                                     └──> Koraalrif
                                     └──> Savanne, Veluwe, Noordpool, Eindhoven (binnenkort)
  Ecosystemen ..... Regenwoud, Koraalrif
  Organismen ...... Indeling: rijken > dierenrijk > zoogdieren > mens > bewegingsstelsel

Binnen een organisme
  Organen ......... Blad ──> Bladmoes ──> Plantencel ──> Bladgroenkorrel
                    Bloem ──> Meeldraad / Stamper ──> Zaadbeginsel;  Vrucht (peul) ──> Zaad
                    Spier ──> Spiercel / Bot ──> Beenweefsel
  Cellen .......... Dierlijke cel ──> Celkern ──> Chromosoom ──> Nucleosoom ──> DNA ──> Basenpaar
                                 └──> Cytoplasma ──> Water ──> Atomen (O, H)
                                 └──> Celmembraan
                    Plantencel, Spiercel, Bacterie

Kleinste bouwstenen
  Moleculen, Atomen

Processen (animaties, los van de bouw)
  Transport (diffusie, osmose, plasmolyse, actief transport, endo-/exocytose)
  Fotosynthese · DNA-replicatie · Eiwitsynthese
  Bestuiving · Bevruchting · Kieming
```

Wat een leerling ziet, hangt af van **niveau en leerjaar** (alleen verplichte leerstof) en van het **uitlegniveau** (eenvoudig, standaard, verdiepend).

---

## Wat staat waar

| Map of bestand | Wat erin staat | Wanneer pas je het aan? |
|---|---|---|
| `lesstof/` | Teksten, leerdoelen, oefeningen en toetsvragen, per thema één bestand | Bij nieuwe of betere uitleg en opdrachten |
| `werelden/` | De 3D-werelden, per thema één bestand | Bij een nieuwe of mooiere wereld |
| `modellen/` | 3D-modellen uit Blender (regenwoud, koraalrif) | Bij nieuwe gebieden |
| `js/` | De motor: menu, leerpaneel, opdrachten, camera, klikken | Zelden |
| `css/`, `index.html` | Opmaak en startpagina | Zelden |
| `docs/planning.md` | **Wat klaar is, wat de volgende stap is, keuzes van de docent** | Na elke stap |
| `docs/leerdoelen-koppeling.md` | Welke leerstof bij welk niveau en leerjaar hoort | Bij nieuwe leerstof |
| `docs/overdracht.md` | Naslag: uitgebreide beschrijving per wereld | Alleen opzoeken |
| `docs/referenties/`, `docs/ontwerp/` | Voorbeeldplaatjes van de docent en ontwerpen | Bij een nieuw onderwerp |
| `tools/` | Controles, test van alle werelden, Blender-scripts | Niet nodig |
| `CLAUDE.md` | Werkafspraken die Claude Code zelf leest | Als afspraken veranderen |

---

## Zo werk je verder (met Claude Code)

1. Start een **nieuwe sessie per onderwerp** op claude.ai/code met deze repository.
2. Zeg wat je wilt, bijvoorbeeld: *“Bouw de savanne in, zoals in docs/planning.md staat.”*
3. Claude maakt eerst een ontwerp (plaatje). Na jouw akkoord bouwt Claude het in.
4. Claude maakt een **pull request**. GitHub controleert automatisch of alles werkt (groen vinkje).
5. Jij bekijkt het en klikt op **Merge pull request**. Daarna staat het in `main` en (met Pages aan) op de site.

Zuinig met credits: één duidelijke opdracht per keer, kleine wensen bundelen.

---

## De site online zetten (eenmalig)

1. Ga in GitHub naar je repository → **Settings** → **Pages**.
2. Bij *Source* kies je **Deploy from a branch**, bij *Branch* **main** en **/ (root)** → **Save**.
3. Na een paar minuten staat de site op `https://wp-niels.github.io/Biosphere/`. Bij elke merge naar `main` wordt hij vanzelf bijgewerkt.

Leerlingprofielen en voortgang worden in de eigen browser van de leerling bewaard; er is nog geen inlog.
