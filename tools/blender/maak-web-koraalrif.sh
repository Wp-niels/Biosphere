#!/bin/sh
# Maakt modellen/koraalrif.js (lichte webversie van de koraalrif-maquette).
# Nodig: pip install bpy (Blender) ; Node.js. Bronmodellen: tools/blender/bronnen/koraalrif (zie BRONNEN.md).
set -e
T=$(mktemp -d)
python3 tools/blender/koraalrif.py --web "$T/rif.glb"
cp tools/blender/web-optimaliseer.mjs "$T/"
(cd "$T" && npm init -y >/dev/null && npm i -s @gltf-transform/core@4.1.1 @gltf-transform/extensions@4.1.1 @gltf-transform/functions@4.1.1 draco3dgltf@1.5.7 sharp@0.33.5 && node web-optimaliseer.mjs rif.glb rif-web.glb 512)
printf "window.KORAALRIF_GLB='%s';\n" "$(base64 -w0 "$T/rif-web.glb")" > modellen/koraalrif.js
ls -la modellen/koraalrif.js
