# CLAUDE.md – werkafspraken voor BioSphere

BioSphere is een interactieve 3D-biologiemethode (Nederlands, voortgezet onderwijs) van een biologiedocent.
De gebruiker is docent, geen programmeur: antwoord **kort, in eenvoudig Nederlands**, zonder vakjargon over code.

## Bestanden
- `index.html` – de hele website in één bestand (~570 kB, ~3200 lange regels). Three.js r128 via cdnjs. Dit is de enige bron: bewerk dit bestand direct.
- `docs/overdracht.md` – uitgebreide beschrijving van alle werelden, keuzes van de docent en de planning. Lees alleen het deel dat je nodig hebt.
- `docs/leerdoelen-koppeling.md` – welke leerstof bij welk niveau/leerjaar hoort (Bvj-leerdoelen, syllabus).
- `docs/referenties/` – referentieafbeeldingen van de docent.
- `tools/check.mjs` – syntaxcontrole: `node tools/check.mjs` (draait ook automatisch op GitHub).

## Zuinig werken (belangrijk: de docent wil weinig credits gebruiken)
- Lees `index.html` **nooit in zijn geheel**. Zoek met `grep -n` naar wat je nodig hebt en lees alleen die regels (regels zijn lang: gebruik `cut -c1-400` of Read met offset/limit).
- Vaste ankers (zoek met grep): `const LEVELS=` (menu, blokken via `LVGROUP`), `const TOP=` (onderwerpen), `const INFO=`, `const ICONX=` (iconen), `const CUR=` (zichtbaarheid), `function refFor` (leerdoelverwijzing), `const LINKS=` (inzoomen), `function newWorld`, `function buildCel`, `function buildBlad`, `function buildSpier`, `function buildBot`, `function buildArm`, `function buildBloem`, `function buildMeeldraad`, `function buildStamper`, `function buildZaadbeginsel`, `function updVbar`, `const req=`, `const BUILD=id=>` (lijst werelden + `depth`), `function procList` (werelden met processtappen), `function renderHint`, `function go(`, `const TAX=` (indeling organismen, datagedreven), `const TAXM=` (modellen), `function buildTax`, `const STEL=` (orgaanstelsels), `function buildStelsel`, `function buildAarde` (biosfeer: aarde met klikgebieden in `const RG=`; kaarten ingebouwd in `const EARTHIMG=`, houd index.html onder ~1 MB anders blijft het voorbeeldvenster leeg), `function buildAmazone` (wereld `amazone`, onderwerp `regenwoud`; dieren in `const AMZD=`; laadt `modellen/amazone.js` = Blender-model, maken met `tools/blender/maak-web.sh`; werkt alleen online, niet in het voorbeeldvenster).
- Bouw een nieuwe wereld door een bestaande als voorbeeld te nemen (bijv. `buildBot` of `buildSpier`), niet door alles opnieuw uit te zoeken.
- Na elke wijziging: `node tools/check.mjs`. Geen zware browsertests tenzij de docent erom vraagt.
- Vraag bij grote of onduidelijke wijzigingen eerst kort wat de docent wil; kleine dingen direct doen. Bundel wensen.

## Opbouw van de code (kort)
- **TOP[id]**: onderwerp met `name, lv` (organisatieniveau), `world, parent, rel, syn` (zoekwoorden), `intro[3], goals[3], th[3]` (index 0/1/2 = eenvoudig/standaard/verdiepend), `deep, ex[]` (oefenen), `toets[]`. Helpers: `P(...)` alinea's, `T('begrip')` begrip, `MC(vraag,[opties],goedIndex,[feedback per optie],{min})`. Opdrachttypen: mc, match (`pairs`), order (`items` in goede volgorde), open (`keys`, `model`), point (`target` = onderwerp-id), label. `min:2/3` = vanaf uitlegniveau; `v:1` alleen vwo; doelen met prefix `V|` alleen vwo.
- **INFO[id]**: `look[2], cmp, life, err, terms[[begrip, uitleg, minNiveau]]`.
- **Uitlegniveau** via `tierOf(id)`: basis/kader 1, gt + havo/vwo 1–3 → 2, havo/vwo 4+ → 3 (leerling kan wisselen). `isVwo()`, `FS()` = diepgang stofwisseling.
- **Alleen verplichte leerstof** (keuze docent, 1 dec): `ok(id)` = `req(id)` = in CUR. Onderdelen, labels en inzoomstappen buiten de leerstof zijn verborgen en niet aanklikbaar (het eerdere oranje verdiepingsbalkje is weer verwijderd). `ALIAS` laat een verborgen onderdeel bij een ander onderwerp horen (bijv. zaadbeginsel → vruchtbeginsel voor basis). Opdrachten: `need:'onderwerp'` toont een opdracht alleen als dat onderwerp leerstof is. INFO-terms: 4e element mag een onderwerp-id zijn.
- **Klikken en inzoomen** (overal gelijk): enkele klik = selecteren + leerpaneel (`selPart`), dubbelklik/dubbeltik = inzoomen (`zoomInto`: naar de wereld uit LINKS met vloeiende camera, of naar het onderdeel zelf). `isZoom(t)` bepaalt of een label het inzoomteken (vergrootglas, turquoise rand) krijgt: LINKS van de wereld, `w.zoom` (inzoomstap binnen de wereld, bijv. helmknop, vruchtbeginsel, beenweefsel) of een label naar een diepere wereld. Alleen hoofdlabels (tekst eindigt op › of `lnk:1`) krijgen het teken. De hintbalk toont ‘Dubbelklik om in te zoomen op …’ met knoppen, of ‘Zoom verder in’, of ‘Zoom uit’ (`upTarget` gaat eerst naar het bovenliggende onderdeel in dezelfde wereld). Labels worden automatisch uit elkaar gezet (langer streepje bij overlap).
- **CUR[niveau][leerjaar]** bepaalt de verplichte leerstof; plant-, weefsel- en orgaanonderwerpen worden er in een lus aan toegevoegd (zoek op `'bladorgaan','spier'`). Nieuw onderwerp: daar toevoegen (2 plekken) + in `LEVELS` + `refFor` + `ICONX`.
- **Werelden**: `newWorld({minD,maxD,defD,home,has:[onderwerpen]})`; zet `w.focus[id]=[punt,afstand]`, `w.view[id]=richting`, `w.extra=[labels]` (`{p,x,t,min,max,only,when}`; label met ander onderwerp `t` = klikbare link), `w.anchors`, `w.legend` (getter). Meshes klikbaar via `pickable(w,mesh,onderwerp)`. Materiaal: `std(kleur,{roughness,bump:0,map,...})`. Canvas-texturen: `encoding=THREE.sRGBEncoding`. Gebruik **geen** `regMat` op hoofdonderwerpen (wordt bleek).
- **Processen/animaties**: `w.procs[id]={run(T), steps:()=>[{a,b,x:[eenvoudig, standaard/verdiepend]}], dyn(T)}`. Tijdens een proces toont de engine alleen labels uit `dyn()`. Wereld toevoegen aan de lijst in `procList`.
- **Zoomroute**: `LINKS[wereld][onderwerp]={w,t,at,note?,via?}` (inzoomen), `TOP[id].parent` (uitzoomen). Nieuwe wereld ook in `BUILD` en `depth` zetten.

## Inhoudelijke regels van de docent
- Wetenschappelijk correct; begrippen volgens de Bvj-leerdoelen (niet de Engelse/Latijnse termen van referentieplaatjes).
- Leerlingen zien alleen leerstof van hun niveau en leerjaar; diepgang groeit mee (zie docs).
- Referentieafbeeldingen van de docent zijn leidend voor uiterlijk en volgorde.
- Bouw (inzoomen) en proces (animatie) gescheiden houden; geen nepknoppen – wat nog niet bestaat heet ‘binnenkort’.
- Donker thema met groen/turquoise; labels kort.

## Volgende stap (afgesproken)
Bloem (bouw) en de animaties **bestuiving** en **bevruchting** zijn klaar (werelden `bloem`, `meeldraad`, `stamper`, `zaadbeginsel`, `bestuiving`, `bevruchting`; zie docs/overdracht.md; ankers `function buildBestuiving`, `function buildBevruchting`). Ook klaar: vrucht (peul), zaad (boon) en kieming (werelden `peul`, `zaad`, `kieming`; ankers `function buildPeul`, `function buildZaad`, `function buildKieming`). Volgende: windbloem. Biosfeer: wereld `aarde` met zes klikgebieden (amazone, serengeti, koraalrif, veluwe, noordpool, eindhoven); inzoomen per gebied is ‘binnenkort’ en wordt stap voor stap gebouwd (via `LINKS.aarde`). Indeling van organismen fase 1 (rijken, dierenrijk, zoogdieren › mens › bewegingsstelsel) wacht op beoordeling door de docent; zie docs/overdracht.md. Zie `docs/leerdoelen-koppeling.md` en `docs/referenties/bloem-meeldraad-stamper.png`.
