# BioSphere – overdracht

> Vanaf 1 dec staat de code op GitHub: `index.html` in deze repository is de bron. Werkafspraken staan in `CLAUDE.md`. Delen hieronder over artifacts, `/home/claude/...` en patch.py gaan over de oude werkwijze in claude.ai; de losse bestanden daaruit zitten al in `index.html`.

Lees dit eerst. Daarna: `leerdoelen-koppeling-biosphere.md` (wie wat ziet, onderbouwd met Bvj-leerdoelen en syllabus).

## Waar staat het (VEROUDERD: de site staat nu op GitHub, zie README.md)
- Live pagina (artifact): https://claude.ai/artifact/VHcMfqcaaoaqyPRjNbG49z
- Slug: `e511926a-91e3-4f3d-92f2-f2ac91e5248d` · laatste versie bij overdracht: `1796124114-b635`
- Eén bestand: `index.html` (~580 kB). Ophalen met read_file (paths → lokaal bestand). Bewerken, lokaal testen en daarna publish_files (mode patch, base_version = live versie).
- Three.js r128 via cdnjs. Opslag: artifact-capabilities `db` en `user` (profiel + voortgang per leerling in `data/users/<id>/`); fallback localStorage.

## Opbouw van de code (sinds 2 dec opgesplitst in losse bestanden, zie CLAUDE.md)
- **TOP**: onderwerpen met name, lv, world, parent, (rel), syn, intro[3], goals[3], th[3], deep, ex[], toets[]. Index 0/1/2 = uitlegniveau eenvoudig/standaard/verdiepend. `th` mag een functie zijn. Een doel met prefix `V|` en items met `v:1` zijn alleen voor vwo; items met `d5:1` alleen voor vwo 5–6; items met `h5:1` voor havo 5 en vwo 5–6. Niveau-afhankelijke teksten kunnen via getters (Object.defineProperty op intro/goals index 2). `procLink` op een onderwerp geeft in de introductie een knop ‘▶ Bekijk het proces’.
- **FS()** = diepgang stofwisseling: 0 (onderbouw, vmbo, havo/vwo t/m 4), 1 (havo 5), 2 (vwo 5–6).
- **INFO**: per onderwerp look[2], cmp, life, err en terms[[begrip, betekenis, minTier, (1 = alleen vwo, 2 = alleen vwo 5–6, 3 = havo 5 + vwo 5–6)]].
- **CUR[niveau][leerjaar]**: welke onderwerpen zichtbaar zijn (plantonderwerpen worden er na de definitie in een lus aan toegevoegd: PL, chloroplast, fotosynthese, bladmoes, huidmondje, bladorgaan, spier, spierweefsel, spiercel, bot, botweefsel, kraakbeen, armspieren, plastiden, plasmolyse). **refFor(id)** geeft de leerdoelverwijzing; plantonderwerpen via **plantRef()**, chloroplast en fotosynthese via **chloroRef()**, bladorgaan, bladmoes, huidmondje en spier/spierweefsel/spiercel in refFor zelf.
- **LEVELS**: het navigatiemenu. Een item `[naam, null, 1]` toont ‘binnenkort’ (nu: Bloem, Hersenen, Ledemaat, Botweefsel, Spierweefsel, Celademhaling, Processen bij ER en Golgi-systeem).
- **3D-werelden** lui gebouwd via BUILD(id): arm, bot, spier, spiercel, orgblad, blad, cel, plant, chloro, foto, chromo, nucleo, dna, bp, water, atoom-X, membraan, replicatie, eiwit. `depth()`: arm −3, bot −2, spier −2, spiercel 0, orgblad −2, blad −1, cel/plant 0, enz. Elke wereld heeft has[], focus, view, anchors, extra, legend (en evt. legends per onderwerp) en eventueel procs. Opties: `noIso`, `keepFor`, `userData.fx` (deeltjes blijven zichtbaar in focusmodus), `proc.when()`. Extra labels kunnen `only`, `min`, `max` en `when` hebben; een extra label met een ander onderwerp (t) is een klikbare link. hit() negeert meshes in een onzichtbare groep.
- **Let op met regMat**: materialen die met regMat aan het hoofdonderwerp van een wereld hangen, gloeien op (emissive) zodra dat onderwerp gekozen is; daardoor werd alles bleek. In `chloro`, `foto`, `blad` en `orgblad` worden modelmaterialen daarom niet via regMat geregistreerd. Vlakken die naar boven wijzen worden fel belicht: gebruik daar donkere kleuren (bladschijf #2b7330).
- **ribbon(R,a0,arc,h,folds,amp,nu,nv,sph)**: band rond de y-as; met `sph=1` volgt de band een bol met straal R.
- **Gedeelde organellen**: celkern, celmembraan, cytoplasma, mitochondrion enz. hebben world 'cel', maar staan ook in de plantwereld. `worldOf(id)` kiest 'plant' als het pad via de plantencel loopt (S.via).
- **LINKS[wereld][onderwerp]** regelt inzoomen; LINKS.plant: zelfde als dierlijke cel + bladgroenkorrel → chloro (at 2.05). LINKS.blad: bladmoes → plantencel (at 4.8). LINKS.orgblad: bladmoes (het uitvergrote blokje) → wereld blad (at 3.0). LINKS.spier: spiercel (uitstekende vezel, at 2.1) en spierweefsel (at 2.6) → wereld spiercel. LINKS.spier.bot → wereld bot (at 3.4, `via:'spier'`: goIn zet dan S.via.bot, zodat uitzoomen terug naar de spier gaat; go('bot') vanuit het menu wist die). LINKS.spiercel: spiercel → cel (at 3.4) met `note` (goIn toont die als melding: ‘Een spiercel is een dierlijke cel…’). `nextOf()` slaat een link naar hetzelfde onderwerp over (anders stond Bladmoes dubbel in het pad).
- **Uitzoomen**: plantencel.parent = bladmoes, bladmoes.parent = bladorgaan. Route: bladgroenkorrel › plantencel › bladmoes › blad (orgaan). Spier: spiercel.parent = spierweefsel, spierweefsel.parent = spier. Via de spiercel naar de dierlijke cel zet S.via.cel = 'spiercel', dus uitzoomen vanaf de cel gaat dan terug naar de spiercel en het pad toont Spier › Spierweefsel › Spiercel › Dierlijke cel. go('cel') vanuit het menu wist S.via.cel (dan weer los, met melding bij maximaal uitzoomen). Verder uitzoomen vanaf het blad geeft een melding (‘naar de hele plant komt later’); bij de dierlijke cel een melding dat dierlijke weefsels binnenkort komen.
- **Processen** (`w.procs[onderwerp] = {run(T), steps(), dyn(T), when?}`). Stap-tekst x = [eenvoudig, standaard/verdiepend]; voor een aparte verdiepende tekst bouwt steps() de tekst bij elke aanroep opnieuw met tierOf/isVwo. Stappen mogen `h`, `ci` en `cam` hebben (hoofdstukken, close-ups). procList() toont de stappenlijst alleen voor werelden in de lijst ['membraan','replicatie','eiwit','plant','chloro','foto','blad','spiercel','arm'].
- **Labels tijdens een proces**: zolang een proces actief is, toont de engine alleen de labels uit `dyn()`. Wil je vaste labels houden, voeg ze dan in dyn toe (zo gedaan bij spiercel en huidmondje).
- Canvas-texturen altijd `encoding = THREE.sRGBEncoding` geven, anders worden kleuren bleek.
- Opdrachttypen: mc, match, order, label (met `world`), point (met `world`), open.

## Dierlijke cel (aanpassing 28 nov)
- Ruw ER als bolvormige schillen die de kern volgen (R = 1.82 + i·0.17, geen kanteling), met ribosomen erop. Glad ER in hetzelfde blauw als het ruw ER (#4a86e8).

## Plantencel (versie 2, 28 nov)
- Wereld `plant`: hoekige cel (superellipsoïde). Het bovenste voorkwart is over de hele lengte weggesneden (clipping-vlakken y>0 én z>0; snijvlakken op y=0 en z=0 alleen voor celwand en celmembraan). Celwand doorzichtig groen (buitenkant FrontSide, binnenkant BackSide); celmembraan doorzichtig.
- Vacuole kleiner getekend (3.3×1.85×1.45) en iets naar achteren geschoven (VO = 0.15, −0.1, −0.6), met een kuil rond kern + ER. De tekst bij de vacuole zegt dat hij kleiner is getekend. Alle organellen liggen aantoonbaar buiten de vacuole (per vertex gecontroleerd; `place()`/`free()` borgen afstand en ligging). Let op bij `dent`: eerst de richting berekenen, dan pas `copy(Nc)` (eerder fout gegaan).
- Celkern (straal 0.74) voor in het cytoplasma, door het snijvlak half open: dubbel kernmembraan, kernplasma, chromatine, kernlichaampje, kernporiën. Labels bij onderwerp Celkern: kernmembraan, kernlichaampje (vanaf standaard), kernporie en kernplasma (verdiepend).
- Ruw ER: drie schillen om de kern (ERr = rN + 0.13/0.26/0.39) met ribosomen; glad ER: buisjes zonder ribosomen in hetzelfde blauw (#3f7fe8); Golgi-systeem: komvormige zakjes met blaasjes. Labels 'ruw ER (met ribosomen)' en 'glad ER' bij onderwerp ER.
- Opengesneden op het snijvlak: 4 bladgroenkorrels (grana + lamellen), 2 mitochondriën (cristae), een kleurstof- en een zetmeelkorrel; daarnaast gesloten exemplaren.
- Klikregels plantwereld (hit): door doorzichtige wand en membraan wordt heen gekeken; wand alleen bij scherende hoek, via het snijvlak of via het label; membraan van binnenuit = cytoplasma; vacuole, tenzij er een organel achter ligt. Achter de label-ankers van vacuole en cytoplasma wordt ruimte vrijgehouden (spots).
- Onderwerpen: plantencel, celwand, vacuole, bladgroenkorrel, plastiden, plasmolyse (Turgor en plasmolyse). Animatie plasmolyse (havo/vwo 4+); eenvoudige versie bij Vacuole voor de rest.

## Spier (werelden `spier` en `spiercel`, 1 dec; naar de tekening van de docent ‘Structure of a Skeletal Muscle’)
- Begrippen volgens Bvj, niet de Engelse/Latijnse uit de tekening: bot, pees, spierschede (epimysium), spierbundel (fascicle + perimysium), spiervezel = spiercel, bloedvat; ‘bindweefsel’ (endo/perimysium) alleen voor kader/gt 3+ en uitlegniveau verdiepend (Bvj 3K/3GT 5.4.1). Leerdoelen: Bvj 1 4.4.9/4.4.10, 3B 4.4.1/4.4.2, 3K/3GT 5.4.1, havo 4 5.6.1/5.6.2, vwo 5 7.6.1/7.6.2.
- Wereld `spier`: has [spier, spierweefsel, spiercel]. Spierbuik (lathe langs x, rode streeptextuur), pees (kegel) naar een stuk pijpbeen (langs z, voorkant doorgesneden: compact been + sponsachtig been), bloedvat over de spier. Doorgesneden uiteinde x = 3: spierschede-rand, bindweefsel, 7 bundels met spiervezels (instanced), slagader/ader-paren. Middelste bundel steekt 2.3 uit, één vezel nog verder (klikbaar = spiercel, met dwarsstrepen).
- Onderwerpen: `spier` (Organen), `spierweefsel` (Weefsels; close-up van het snijvlak; theorie verdiepend: dwarsgestreept, glad, hartspier), `spiercel` (Cellen; eigen wereld).
- Wereld `spiercel`: spiervezel langs x, voorkant celmembraan weggesneden; spierfibrillen met dwarsstreeptextuur, meerdere kernen aan de rand, mitochondriën, zenuw met motorisch eindplaatje (op x = 0). Verdiepend: vergroot stukje spierfibril met Z-lijnen, actine (lichtblauw) en myosine met kopjes (paars).
- Animatie spiercel (4 stappen): rust → impuls via de zenuw → samentrekken (vezel korter en dikker, actine schuift naar het midden) → ontspannen, uitgerekt door de tegenspier. Vwo verdiepend: myosinekopjes, ATP.
- Het bot in de spierwereld is onderwerp `bot` (staat in has van spier): ‘bot ›’ en inzoomen → wereld `bot`.
- Spier heeft procLink → `armspieren`.

## Bot, beenweefsel, kraakbeen (wereld `bot`, 1 dec)
- Onderwerpen `bot` (Organen › Bot (pijpbeen)), `botweefsel` (Weefsels › Beenweefsel) en `kraakbeen` (Weefsels › Kraakbeenweefsel). Leerdoelen: Bvj 3B 4.2.1, 3K/3GT 5.1.3 + 5.2.1, Bvj 1 4.2.4/4.2.5, havo/vwo 4 1.2.2.
- Pijpbeen langs x, overlangs doorgesneden (clipping z>0). Snijvlak = één ShapeGeometry met een geschilderde canvas-textuur: compact been, mergholte met geel beenmerg (schacht), sponsachtig been met balkjes en rood beenmerg (uiteinde), kraakbeen (lichtblauw) over het uiteinde (ook als aparte lathe). Afgezaagde schacht links.
- Boven het bot twee vergrote blokjes met stippellijnen: beenweefsel (ringen rond kanaaltjes met bloedvat, botcellen als 3D-puntjes; zijkant met lagen) en kraakbeen (cellen in groepjes van 1, 2 of 4 in lichte tussencelstof). Labels per niveau: botcel, tussencelstof (kalk(zouten) en lijmstof), kanaaltje met bloedvat (standaard+), kraakbeencel, tussencelstof (lijmstof), geen bloedvaten (verdiepend).

## Buigspier en strekspier (wereld `arm`, 1 dec)
- Onderwerp `armspieren` (Organen). Leerdoelen: Bvj 1 4.4.9, 3B 4.4.2, 3K/3GT 5.4.1, havo 4 5.6.2, vwo 5 7.6.2.
- Model: schouderblad (plaat), opperarmbeen, elleboog; onderarm (spaakbeen + ellepijp met uitsteeksel achter de elleboog, vereenvoudigde hand) draait om z. Biceps (pees op het spaakbeen) en triceps (pees op het uitsteeksel van de ellepijp) als spoelvorm + twee pezen; dikte ∝ (L0/L)^0.85 (iets aangezet). Spier die samentrekt kleurt feller rood; geel zenuwsignaal.
- Animatie (4 stappen): gestrekt → buigen (biceps trekt samen, triceps uitgerekt) → gebogen → strekken (triceps trekt samen). Label ‘één spier van dichtbij ›’ → spier.
- Upknop: in werelden zonder upTarget (bot, arm, spier, orgblad) een melding in plaats van naar de cel springen.

## Blad: orgaanniveau (wereld `orgblad`, 1 dec)
- Onderwerp `bladorgaan` (‘Blad (orgaan)’, menu Organen › Blad), voor iedereen (Bvj 1 2.2.3 en 2.2.4: bladschijf, bladsteel, nerven, vaatbundels; 4K 8.1.1 / 4GT 9.1.1; havo/vwo 4 1.2.2; vwo 5 thema 11).
- Model: bladschijf (rooster, eironde vorm, fijne kartelrand, bovenkant donkergroen, onderkant lichter), bladsteel, hoofdnerf en 7 paar zijnerven (buizen). Op een zijnerf aan de verre kant een gele rechthoek; daarboven zweeft een uitvergroot blokje (stippellijnen) met dezelfde opbouw en kleuren als de weefselwereld: opperhuid, palissade (cilinders), spons (bolletjes), nerf met houtvaten (roze) en bastvaten (groen), waslaag, twee huidmondjes onderaan. Het blokje is gedraaid langs de zijnerf.
- Het blokje hoort bij onderwerp `bladmoes` (staat in has van orgblad): klikken = close-up met labels opperhuid, bladmoes/palissadeparenchym, sponsparenchym (verdiepend), nerf (verdiepend: houtvaten en bastvaten), huidmondjes ›. Verder inzoomen of ‘Ga erheen’ → wereld blad. Let op: kies je Bladmoes in het menu terwijl je in orgblad bent, dan vlieg je eerst naar het blokje.
- Labels blad: bladschijf, bladsteel, nerf/hoofdnerf, zijnerf (vanaf standaard; verdiepend ‘zijnerf (vaatbundel)’), bladrand (vanaf standaard), bladtop (verdiepend), ‘uitsnede (vergroot)’.
- Inhoud: intro/doelen/theorie per uitlegniveau (orgaan = weefsels samen; transport via houtvaten en bastvaten; plat en dun; verdiepend: dek-, vul- en transportweefsel, sacharose, transpiratie trekt water omhoog). Oefenen: aanwijzen, mc, koppelen, volgorde organisme → organel, open vraag, mc bastvaten (verdiepend). Toets met casus verdamping.

## Bladmoes: weefselniveau (wereld `blad`, 1 dec; versie 2 naar het leerboekmodel van de docent)
- Voor iedereen zichtbaar (weefsel: BI/K/4.5 voor vmbo, Bvj 1 havo/vwo 2.3.6, Bvj 4 havo/vwo 1.2.2; bladmoes: Bvj 1 2.2.3).
- Gemaakt naar het referentiebeeld van de docent (‘Leaf Tissue Anatomy’): blok blad met twee snijvlakken (voorkant z = 2.3, linkerkant x = −4.4). Elke cel = groene wand (DoubleSide) + kleinere lichte binnenschil (BackSide). Lagen: waslaag boven en onder, bovenste opperhuid, palissadeparenchym, sponsparenchym met luchtruimtes, onderste opperhuid. Nerf (vaatbundel) van voor naar achter (x 2.55, y −0.75): schede, houtvaten boven (roze), bastvaten onder (groen).
- Huidmondjes: drie (voorvlak, linkervlak, onderkant). Elke sluitcel is een groep (halve torus + bladgroenkorrels), goudgeel gekleurd voor de zichtbaarheid (tekst zegt: in het echt groen). `setOpen(o)` schuift de sluitcellen naar elkaar toe en maakt ze slapper (o = 0 dicht, 1 open); alle drie bewegen mee.
- Eigen onderwerp `huidmondje` (noIso) met close-up van het voorste huidmondje (focus iets onder de onderste opperhuid, zodat de gasstromen onder het blad zichtbaar zijn).
- **Animatie huidmondje** (proces op het onderwerp zelf, 4 stappen, ~6.6 s): open (CO₂ grijs naar binnen, waterdamp lichtblauw naar buiten) → droogte: water (blauw) uit de sluitcellen, spleet sluit → dicht (geen gaswisseling) → licht en water: water de sluitcellen in, spleet opent. Verdiepend: turgor, dikkere wand aan de spleetkant, CO₂-opname vs. waterverlies; alleen vwo verdiepend: kaliumionen (oranje) en osmotische waarde. Eigen legenda tijdens het proces.
- Labels bladmoes per uitlegniveau: 1 opperhuid, bladmoes, luchtruimte, huidmondje ›, nerf, bladgroenkorrels; 2 + waslaagje, ‘cellen dicht op elkaar’ / ‘losse cellen’, nerf (vaatbundel); 3 palissadeparenchym, sponsparenchym, intercellulaire ruimte, bovenste opperhuid (dekweefsel), onderste opperhuid, houtvaten, bastvaten. Label ‘één cel: Plantencel ›’ en inzoomen brengen je naar de plantencel.

## Bladgroenkorrel: bouw (wereld `chloro`, 29 nov)
- `chloroModel(w,g,topic)` bouwt de overlangs doorgesneden bladgroenkorrel (lens 5×1.6×3.1, clipping z>0 weg): buiten- en binnenmembraan met snijranden, grana, lamellen, zetmeelkorrel, vetdruppeltjes. Gebruikt in `chloro` en `foto`.
- Wereld `chloro` toont alleen de bouw (onderwerp `chloroplast`, voor iedereen). Labels niveau 1–2: buitenkant/dubbel membraan, stapeltjes met bladgroen, zetmeelkorrel. Niveau 3: buitenmembraan, binnenmembraan, granum, thylakoïde, lamel, stroma. Een 3D-label en een knop in het leerpaneel openen het proces.

## Proces fotosynthese (wereld `foto`, 29 nov): los van de bouw (wens docent)
- Staat onder Processen in de cel. Parent `bladgroenkorrel`, rel `chloroplast`. Vier scènes (ov, z = energieverloop, mem = thylakoïdmembraan, cal = Calvincyclus); per hoofdstuk één scène zichtbaar.
- Opbouw volgens de referenties van de docent:
  - FS 0: ‘Fotosynthese in het kort’ (4 stappen, stofstromen).
  - FS 1 (havo 5): Overzicht (3) · Lichtreactie in de thylakoïdmembraan (3) · Calvincyclus met C₅/C₃-namen (4).
  - FS 2 (vwo 5–6): Overzicht (3) · Niet-cyclische fotofosforylering: energieverloop (Z-schema; 6) · Membraanreacties (5, close-ups) · Cyclische fotofosforylering (3) · Calvincyclus (5) · Van glyceraldehyde-3-fosfaat naar glucose (2).
- Kleuren: e⁻ cyaan, H⁺ lila, C grijs, fosfaat oranje, ATP/ADP blauw met oranje, NADPH donkerblauw (NADP⁺ lichtblauw), eiwitcomplexen oranje, fotosystemen groen.

## Membraan van dichtbij (29 nov)
- Blijft havo/vwo 4+ (keuze docent). Opent ingezoomd op de dubbellaag, met labels ‘buitenste/binnenste laag fosfolipiden’, hydrofiele kop en hydrofobe staarten.

## Alleen verplichte leerstof, klikken en inzoomen (1 dec, tweede wens docent; vervangt het vrije ontdekken hieronder)
- Leerlingen zien alleen onderdelen, labels en inzoomstappen van hun eigen leerstof; de rest is verborgen en niet aanklikbaar. Het oranje verdiepingsbalkje is verwijderd.
- Overal hetzelfde: enkele klik = uitleg in het leerpaneel; dubbelklik (telefoon: twee keer tikken) = inzoomen naar de volgende stap, met vloeiende camerabeweging. Labels waarop je verder kunt inzoomen hebben een vergrootglas en een turquoise rand; de hintbalk bovenaan noemt ze als knoppen. Is er geen volgende stap binnen de leerstof, dan wordt die ook niet getoond.
- Labels overlappen niet meer (automatisch uit elkaar gezet); de legenda schuift onder de hintbalk. Labels in de dierlijke cel verplaatst (cytoplasma wees naar de kern, celmembraan naar het midden).
- Inhoud gecontroleerd (alle 52 onderwerpen): celkern op eenvoudig niveau zonder chromosomen voor basis 1/3/4; opdrachten met `need`; ‘zoom in’-zinnen vervangen door ‘dubbelklik’; kleine correcties (kraakbeen geen kalk, elektronenmicroscoop membraan, zeep en virussen, taalfouten).

## (Vervallen) Vrij ontdekken en het verdiepingsbalkje
- Leerlingen mochten overal vrij verder inzoomen en klikken, ook buiten hun verplichte leerstof. Alle onderwerpen zijn bereikbaar (menu, zoeken, inzoomen); de 3D-modellen tonen alle onderdelen.
- `req(id)` = verplichte leerstof volgens CUR (niveau + leerjaar); `vd(id)` = verdieping. Op een verdiepingsonderwerp staat bovenaan de wereld een compact oranje balkje met kompas: ‘Verdieping – Ontdek gerust verder. Dit behoort niet tot de verplichte leerstof.’ Het verdwijnt vanzelf terug op verplichte leerstof. Het balkje vangt geen klikken op (pointer-events: none) en schuift de hint en legenda iets omlaag.
- Zelfde oranje kompasje (`VDI`, kleur `--vd`) in menu, zoekresultaten, ‘Verder ontdekken’, de kop van het leerpaneel (‘verdieping, geen verplichte leerstof’) en bij 3D-labels (oranje stippelrand).
- Opdrachten en toetsen blijven op de verplichte leerstof gefilterd (refsOk → req); ‘Mijn voortgang’ telt alleen verplichte onderwerpen.
- Labels binnen een onderwerp hangen nog steeds af van het uitlegniveau (min/max), los van het balkje.

## Bloem (werelden `bloem`, `meeldraad`, `stamper`, `zaadbeginsel`, 1 dec; naar `docs/referenties/bloem-meeldraad-stamper.png`)
- Zoomroute = de pijlen in de referentie: Bloem › Meeldraad › Helmknop (doorgesneden, helmhokjes met stuifmeelkorrels) en Bloem › Stamper › Vruchtbeginsel (lengtedoorsnede met zaadbeginsels) › Zaadbeginsel (eicel met kern).
- Onderwerpen: `bloem`, `meeldraad`, `helmknop` (‘Helmknop en stuifmeel’), `stamper`, `vruchtbeginsel`, `zaadbeginsel` (alle in menu Organen). Verplicht voor iedereen (FLW), `zaadbeginsel` niet voor basis (daar verdieping). refFor via `flowerRef()`: Bvj 1 6.1.1–6.4.7, 4B 7.4.2–7.5.3, 4K 8.4.2–8.5.2, 4GT 9.4.2–9.5.2.
- `bloem`: insectenbloem op bloemsteel, bloembodem, 5 kelkbladen, 5 roze kroonbladen in trechtervorm (voorste doorzichtig), 5 meeldraden, stamper, 5 nectarklieren. Labels: kroonblad, kelkblad, bloemsteel, nectar (1); + ‘samen: bloemkroon/bloemkelk’, nectarklier (2); + bloembodem (3). Bij Stamper: vruchtbeginsel, stijl, stempel; bij Meeldraad: helmknop, helmdraad. LINKS.bloem: meeldraad (at 1.9), stamper (at 2.4).
- `meeldraad`: grote meeldraad; helmknop schuin met vier helmhokjes. Onderwerp helmknop → doorgesneden versie (groep gC, wissel in `w.tick`), snijvlak als canvas-textuur + 3D-stuifmeelkorrels.
- `stamper`: stempel (twee lobben), stijl, vruchtbeginsel, stukje bloembodem. Onderwerp vruchtbeginsel of zaadbeginsel → doorgesneden vruchtbeginsel (clipping z>0, snijvlak canvas: wand, holtes blauw, middenschot) met 8 zaadbeginsels (roze stipje = eicel). LINKS.stamper.zaadbeginsel → wereld zaadbeginsel (at 1.5).
- `zaadbeginsel`: doorgesneden zaadbeginsel met beschermende lagen (cellen), holte, opening onderaan, eicel (roze) met kern, steeltje naar de wand. Labels: zaadbeginsel (1), ‘wordt na bevruchting een zaad’ (1), steeltje en ‘vrouwelijke voortplantingscel’ (2), eicel, kern, opening, beschermende lagen (3).
- Processen (1 dec): onderwerpen `bestuiving` (wereld `bestuiving`) en `bevruchting` (wereld `bevruchting`), in menu Organen, verplicht voor iedereen (in FLW). procLink: bloem/meeldraad/helmknop → bestuiving; stamper/vruchtbeginsel/zaadbeginsel → bevruchting.
- `bestuiving`: twee insectenbloemen (`miniBloem`) en een insect (`miniInsect`). Stappen: insect gelokt → stuifmeel plakt aan insect in bloem 1 → vliegt naar bloem 2 → stuifmeel op de stempel (bestuiving; bij gt/havo/vwo ‘kruisbestuiving’) → alleen gt/havo/vwo: zelfbestuiving in bloem 1.
- `bevruchting`: doorgesneden stamper (vorm als wereld stamper) met 4 zaadbeginsels. Stappen: stuifmeelkorrel op stempel → stuifmeelbuis groeit door de stijl → naar zaadbeginsel en door de opening → mannelijke kern versmelt met kern van de eicel → zaadbeginsel wordt zaad. Basis: ‘bolletje in het vruchtbeginsel’ i.p.v. zaadbeginsel; ‘eicel’ en ‘mannelijke kern’ pas op verdiepend niveau.
- Losse onderdelen die verschijnen/verdwijnen zitten in een eigen groep (`fHold`), omdat `applyVis` de zichtbaarheid van meshes terugzet.
- Vrucht en zaad (1 dec, voorbeeld boon, keuze docent): onderwerp `vrucht` (wereld `peul`: opengesneden peul met 5 bonen aan steeltjes, restje stijl en kelk; dubbelklik op een boon → wereld `zaad`), `zaad` (wereld `zaad`, parent vrucht: opengeklapte boon met zaadhuid, twee zaadlobben, kiem met kiemwortel, kiemstengel, eerste blaadjes; navel op verdiepend niveau) en proces `kieming` (wereld `kieming`: boon in de grond achter glas; water opnemen en zwellen → kiemwortel → kiemstengel in een haak, zaadlobben boven de grond, zijwortels → eerste blaadjes groen, zaadlobben krimpen). Alle drie verplicht voor iedereen (in FLW). procLink zaad → kieming.
- Hersteld: klik-opdrachten (`t:'point'`) zonder `world` openen nu de wereld van het eigen onderwerp (was: altijd de cel).
- Nog niet: windbloem.

## Gemaakte keuzes (niet terugdraaien zonder te vragen)
- Donker thema met groen en turquoise; leerpaneel rechts (breed), padbalk onderaan, zoomschuif.
- Klik in het leerpaneel = focusmodus. Compacte kop; tabbalk horizontaal scrollbaar; geen lettergrootteknop.
- Leerlingen zien alleen hun eigen leerstof (niveau + leerjaar); nieuwe onderdelen en processen volgen de Bvj-leerdoelen. Op havo/vwo standaard het verdiepende uitlegniveau vanaf leerjaar 4. Uitzondering: havo 5 krijgt lichtreactie en Calvincyclus in hoofdlijnen.
- Bouw (inzoomen) en proces (onder Processen in de cel) los van elkaar, met een knop van bouw naar proces. Uitzondering: kleine processen die bij één onderwerp horen (plasmolyse, huidmondje open/dicht) zitten op dat onderwerp zelf. Referenties van de docent zijn leidend.
- Ruw en glad ER dezelfde blauwe kleur. Sluitcellen goudgeel in het model.
- In het plantcelmodel staan bladgroen-, kleurstof- en zetmeelkorrels samen; de tekst zegt dat ze in een echte plant meestal in verschillende cellen zitten.
- Testen: lokaal kopie naar /tmp/t/index.html met lokale three.min.js (npm three@0.128.0) en playwright (Chrome, swiftshader); desktop 1280×800 en mobiel 390×844. Testhaakje `window.__b={S,go,…}` alleen in de testkopie. Test ook met `navigator.hardwareConcurrency=8`. Op de telefoon is het beeld bij weefsel/orgaan krap zolang het leerpaneel open is (bekend; inklappen helpt).

## Gebouwd
- Fase 1–5 voor de dierlijke cel; zoomketen tot atomen; water; profielen; differentiatie; opdrachten en toetsen.
- Membraanwereld met diffusie, osmose, actief transport en endo-/exocytose. Processen DNA-replicatie en eiwitsynthese.
- Plantencel versie 2 met turgor en plasmolyse.
- Bladgroenkorrel (bouw) en proces fotosynthese met hoofdstukken (29 nov).
- Weefselniveau: bladmoes en huidmondje (1 dec), met animatie huidmondje open/dicht.
- Orgaanniveau: blad, met uitgelicht blokje bladmoes; volledige zoomroute blad › bladmoes › plantencel › bladgroenkorrel (1 dec).
- Spier › spierweefsel › spiercel met animatie samentrekken; spiercel → dierlijke cel (1 dec).
- Bot met beenweefsel en kraakbeen; buigspier en strekspier met animatie (1 dec).
- Bloem met meeldraad, helmknop, stamper, vruchtbeginsel en zaadbeginsel; vrij ontdekken met oranje verdiepingsbalkje (1 dec).
- Animaties bestuiving (kruis- en zelfbestuiving) en bevruchting met stuifmeelbuis (1 dec).
- Vrucht (peul), zaad (boon) en animatie kieming (1 dec).

## Nog te doen (afgesproken met de docent)
Diepgang groeit mee met het niveau en volgt de Bvj-leerdoelen. Eén wereld per sessie.
1. Klaar (1 dec): botweefsel, kraakbeen, buig/strek. Mogelijk: gewricht (kogel/scharnier, gewrichtskapsel, -smeer; Bvj 3K/3GT 5.3.x) en het hele skelet als organisme-niveau.
2. Daarna overige weefsels bij de mens (dek-, zenuw-, bindweefsel; havo/vwo 4 Bvj 1.2.2) en organen (hart – sluit aan op de havo 3-lessenreeks bloedsomloop). Bij de plant eventueel later: hele plant boven het blad.
3. Zoomwereld mitochondrion + proces celademhaling (nu ‘binnenkort’); eerst nakijken wat havo 5 (Bvj 8.5.1) en vwo 5 (Bvj 9.5.1) moeten kennen; vraag om referentieafbeeldingen.
4. Zoomwereld ER/Golgi + proces ‘Processen bij ER en Golgi-systeem’ (nu ‘binnenkort’).
5. Daarna: celdeling/mitose; bacterie- en schimmelcel; docentenomgeving (fase 6).
Nog open uit de prompt: onderdelen tijdelijk uitlichten of transparant maken. Advies aan de docent (1 dec): ook een proefles met een eigen klas.

## Werkwijze die de docent prettig vindt
- Bij grotere of onduidelijke wijzigingen eerst kort checken; bij kleine dingen direct bouwen.
- Wensen bundelen; kort antwoorden in het Nederlands.

## Indeling van organismen (1 dec, fase 1 – wacht op beoordeling docent)
- Datagedreven: `const TAX=` (één regel per rijk/groep/organisme: name, parent, kids, world, show, col, niv, lead[3], k[[kenmerk, vanaf niveau]], vb, links). TOP-onderwerpen, menu Organismen, iconen, LINKS (inzoomen), CUR (niveaufilter via `niv`, erft van bovenliggende groep), diepte en werelden worden hieruit automatisch gemaakt.
- Eén algemene wereld `buildTax(wereld)`: de kinderen van een groep staan elk op een eiland (bij 5+ in twee rijen), herschikt zich als groepen door het niveaufilter verborgen zijn. Organisme-wereld `buildTaxOrg`: groot model + labels (`links`) naar bestaande werelden.
- Modellen: `const TAXM=` (voorlopige modellen in code: bacterievormen, paddenstoel, broodschimmel, gist, bloemplant (hergebruikt miniBloem), varen, mos, zoogdier, vogel, reptiel, amfibie, vis, insect (hergebruikt miniInsect), slak, zeester, kwal, spons, worm, mens). Een waarde mag later een GLB-pad zijn; dan is wel `GLTFLoader` nodig (script three@0.128.0/examples/js/loaders/GLTFLoader.js toevoegen) en werkt het niet meer als los bestand (file://).
- Route: Vier rijken › Dierenrijk › Gewervelde/Ongewervelde dieren › diergroep › organisme (nu alleen Zoogdieren › Mens) › arm (buigspier en strekspier), skeletspier, bot (pijpbeen) › weefsels › cellen. `armspieren`, `spier` en `bot` hebben nu parent `mens` (uitzoomen gaat naar de mens).
- Niveaufilter (voorstel, nog te controleren door docent): stekelhuidigen, neteldieren en sponzen alleen gt/havo/vwo; de rest voor iedereen, alle leerjaren. Leerdoelverwijzing algemeen: ‘leerjaar 1: indeling van organismen (ordenen)’ – exacte Bvj-nummers nog invullen.
- Nog niet: echte 3D-modellen (GLB), organismen bij de andere diergroepen, organismen bij bacteriën/schimmels/planten (planten heeft labels naar bloem en blad).

## Orgaanstelsels (1 dec)
- Datagedreven: `const STEL=` (per orgaanstelsel: org, world, show (model uit TAXM), at (label in het organisme), organs [{t,p}]). TAX-organisme krijgt `sys:[...]`. LINKS, CUR (voor iedereen), diepte en menu worden hieruit gemaakt.
- Mens-wereld (`buildTaxOrg`): het skelet zit in het lichaam; kies je het orgaanstelsel, dan wordt het lichaam doorzichtig. Dubbelklik → wereld `beweging` (`buildStelsel`): skelet met aan één kant spieren (TAXM.skelet; onderdelen met userData.part = 'bot' / 'spier' / 'armspieren' zijn klikbaar als dat orgaan) → bestaande werelden bot, spier, arm.
- Route: Mens › Bewegingsstelsel › Bot / Spier / Buigspier en strekspier › weefsels › cellen; `armspieren`, `spier`, `bot` hebben nu parent `bewegingsstelsel`.
- Menu Orgaanstelsels: Bewegingsstelsel; spijsverterings-, ademhalings-, bloedvatenstelsel, zenuwstelsel, bebladering en bloeiwijze ‘binnenkort’. Planten bewust niet via orgaanstelsels (Bvj behandelt plantenorganen direct bij de plant).
- Nieuw orgaanstelsel: regel in STEL + model in TAXM + TOP-tekst, en naam in `sys` van het organisme.

## Menu in blokken (2 dec)
- `const LVGROUP=` + `g` per niveau in `LEVELS`: Leven op aarde (biosfeer → organismen), Binnen een organisme (orgaanstelsels → celonderdelen, met schakelaar **Plant | Mens & dier**), Kleinste bouwstenen (moleculen, atomen), Processen (apart blok met tussenkopjes Transport, Energie, Erfelijkheid en eiwitten, Voortplanting bloemplant).
- Menu-item: `[naam, onderwerp, binnenkort, {k:'p'|'d', i, h, hi, n}]` – k = alleen plant / mens & dier, i = ingesprongen, h = tussenkopje, hi = kopje alleen tonen als er ingesprongen items onder staan, n = notitie. De schakelaar springt automatisch naar de kant van het gekozen onderwerp (`navKFor`), keuze onthouden in localStorage `bs_navK`.
- Organismen: Mens + ‘Indeling van organismen ▸’ met daaronder de hele indeling (rijken → diergroepen → organismen, ingesprongen per laag); Boom, Schaap, Schapenteek, Eencelligen ‘binnenkort’. Bestuiving, bevruchting, kieming staan nu onder Processen › Voortplanting bloemplant; vrucht en zaad bij Organen (plant). ‘Organellen’ heet in het menu ‘Celonderdelen’ (id blijft `organellen`).
- Nog te bouwen in dit blok: Aarde, ecosystemen/levensgemeenschappen (Ven, Hooiland, Regenwoud, Oceaan), populaties (kudde schapen, mierenkolonie), Boom/Schaap/Schapenteek/Amoebe, Zenuwstelsel, Hersenen, CO₂, Ureum, celademhaling, ER en Golgi.
