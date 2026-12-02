#!/bin/sh
# Maakt modellen/amazone.js (lichte webversie van de Amazone-maquette).
# Nodig: pip install bpy ; Node.js (npx haalt @gltf-transform/cli op).
set -e
T=$(mktemp -d)
python3 tools/blender/amazone.py --web "$T/amazone.glb"
npx -y @gltf-transform/cli@4.1.1 weld "$T/amazone.glb" "$T/w.glb"
npx -y @gltf-transform/cli@4.1.1 draco "$T/w.glb" "$T/d.glb"
printf "window.AMAZONE_GLB='%s';\n" "$(base64 -w0 "$T/d.glb")" > modellen/amazone.js
ls -la modellen/amazone.js
