// Controle: staat er een JavaScript-fout in index.html?
// Gebruik: node tools/check.mjs
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let fout = 0;
blocks.forEach((code, i) => {
  try { new Function(code); }
  catch (e) { fout++; console.error(`Fout in scriptblok ${i + 1}: ${e.message}`); }
});
if (fout) { console.error(`${fout} fout(en) gevonden.`); process.exit(1); }
console.log(`OK: ${blocks.length} scriptblok(ken) zonder syntaxfouten (${(html.length / 1024).toFixed(0)} kB).`);
