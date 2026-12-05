# Afbeeldingen overtrekken (ChatGPT-plaatje → nette SVG)

Werkwijze (gebruikt in `afbeeldingen/zenuwstelsel.svg` en `afbeeldingen/oor.svg`):
1. Plaatje 2× vergroten, elke pixel de dichtstbijzijnde kleur uit een vaste lijst geven (`P={...}` in `overtrek-oor.py`).
2. Haardunne randjes en kleine vlekjes opnemen in de kleur ernaast (opening + kleine stukjes weg).
3. Per kleur de vorm overtrekken met potrace (`pip install potracer`, plus `scipy`, `numpy`, `pillow`).
4. Lagen van groot naar klein stapelen (2 px opgerekt, zodat er geen naden zijn) → één SVG.
5. Zenuwen: losse stukjes vloeiend verbinden (bezier in de looprichting), zie `overtrek-zenuwstelsel.py`.
6. Controle: SVG renderen met Playwright en ingezoomd vergelijken met het origineel.

De scripts verwijzen nog naar tijdelijke bestandsnamen (`orig.webp`, `oor.webp`); pas die aan per afbeelding.

## Nieuw: één algemeen script (huisstijl)
- Kleuren: alleen uit `docs/kleurenkaart.md` (het script stopt bij een kleur die er niet in staat).
- Bronplaatjes: `tools/afbeeldingen/bronnen/<naam>.webp`. Instellingen per plaatje (bronkleur → kaartkleur, gebieden): `instellingen.py`.
- Maken: `python3 tools/afbeeldingen/overtrek.py <naam>` → `afbeeldingen/<naam>.svg` (doorzichtige achtergrond, lege rand weggesneden).
- Nieuw plaatje: bronkleuren opmeten, een regel in `CFG` toevoegen, script draaien, controleren in `afbeeldingen/overzicht.html`.
- `oor.svg` en `zenuwstelsel.svg` zijn met de hand omgezet naar de kaart (achtergrond weg, gehoorbeentjes in botkleur).
