# Afbeeldingen overtrekken (ChatGPT-plaatje → nette SVG)

Werkwijze (gebruikt in `afbeeldingen/zenuwstelsel.svg` en `afbeeldingen/oor.svg`):
1. Plaatje 2× vergroten, elke pixel de dichtstbijzijnde kleur uit een vaste lijst geven (`P={...}` in `overtrek-oor.py`).
2. Haardunne randjes en kleine vlekjes opnemen in de kleur ernaast (opening + kleine stukjes weg).
3. Per kleur de vorm overtrekken met potrace (`pip install potracer`, plus `scipy`, `numpy`, `pillow`).
4. Lagen van groot naar klein stapelen (2 px opgerekt, zodat er geen naden zijn) → één SVG.
5. Zenuwen: losse stukjes vloeiend verbinden (bezier in de looprichting), zie `overtrek-zenuwstelsel.py`.
6. Controle: SVG renderen met Playwright en ingezoomd vergelijken met het origineel.

De scripts verwijzen nog naar tijdelijke bestandsnamen (`orig.webp`, `oor.webp`); pas die aan per afbeelding.
