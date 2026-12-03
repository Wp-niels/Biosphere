// Maakt een glb licht voor de website: geen AO/ruwheid-plaatjes, plaatjes verkleind naar JPEG, Draco-compressie.
// Gebruik: node web-optimaliseer.mjs in.glb uit.glb [plaatjesmaat]  (via maak-web-koraalrif.sh)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, weld, draco, textureCompress } from '@gltf-transform/functions';
import draco3d from 'draco3dgltf'; import sharp from 'sharp';
const [inp, out, size] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'draco3d.decoder': await draco3d.createDecoderModule(), 'draco3d.encoder': await draco3d.createEncoderModule() });
const doc = await io.read(inp);
for (const m of doc.getRoot().listMaterials()) {
  m.setOcclusionTexture(null); m.setMetallicRoughnessTexture(null); m.setEmissiveTexture(null);
  if (m.getMetallicFactor() > .2) m.setMetallicFactor(0); m.setRoughnessFactor(Math.max(m.getRoughnessFactor(), .6));
}
await doc.transform(prune(), dedup(), weld(), textureCompress({ encoder: sharp, targetFormat: 'jpeg', resize: [+size, +size], quality: 78 }), draco({ quantizePosition: 13 }));
await io.write(out, doc);
