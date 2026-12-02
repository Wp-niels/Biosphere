// Controle: staan er JavaScript-fouten in de website?
// Gebruik: node tools/check.mjs
// Controleert index.html en alle scriptbestanden waar index.html naar verwijst (js/, lesstof/, werelden/).
import { readFileSync, existsSync } from 'node:fs';
const basis = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', basis), 'utf8');
let fout = 0, n = 0, kb = html.length;
[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, i) => {
  n++; try { new Function(m[1]); } catch (e) { fout++; console.error(`Fout in scriptblok ${i + 1} van index.html: ${e.message}`); }
});
for (const m of html.matchAll(/<script src="([^"]+)"><\/script>/g)) {
  if (/^https?:/.test(m[1])) continue;
  const f = new URL(m[1], basis);
  if (!existsSync(f)) { fout++; console.error(`Bestand ontbreekt: ${m[1]}`); continue; }
  const code = readFileSync(f, 'utf8'); kb += code.length; n++;
  try { new Function(code); } catch (e) { fout++; console.error(`Fout in ${m[1]}: ${e.message}`); }
}
for (const m of html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)) {
  if (!/^https?:/.test(m[1]) && !existsSync(new URL(m[1], basis))) { fout++; console.error(`Bestand ontbreekt: ${m[1]}`); }
}
if (fout) { console.error(`${fout} fout(en) gevonden.`); process.exit(1); }
console.log(`OK: ${n} scriptbestand(en) zonder syntaxfouten (${(kb / 1024).toFixed(0)} kB).`);
