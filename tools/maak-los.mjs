// Maakt biosphere-los.html: de hele website in één bestand (voor het voorbeeldvenster of om te mailen).
// Gebruik: node tools/maak-los.mjs   (het regenwoud-model werkt hierin niet: dat staat in modellen/)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const b = new URL('../', import.meta.url);
let html = readFileSync(new URL('index.html', b), 'utf8');
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (m, f) => /^https?:/.test(f) ? m : `<style>\n${readFileSync(new URL(f, b), 'utf8')}</style>`);
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, f) => /^https?:/.test(f) ? m : `<script>\n${readFileSync(new URL(f, b), 'utf8').replace(/<\/script/g, '<\\/script')}</script>`);
// afbeeldingen (afbeeldingen/*.svg) in het bestand zelf zetten
html = html.replace('<script>', '<script>window.AFBDATA=' + JSON.stringify(Object.fromEntries(readdirSync(new URL('afbeeldingen/', b)).filter(f => f.endsWith('.svg')).map(f => [f.slice(0, -4), 'data:image/svg+xml;base64,' + readFileSync(new URL('afbeeldingen/' + f, b)).toString('base64')]))) + ';\n');
writeFileSync(new URL('biosphere-los.html', b), html);
console.log(`biosphere-los.html: ${(html.length / 1024).toFixed(0)} kB`);
