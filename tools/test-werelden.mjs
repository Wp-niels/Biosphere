// Opent BioSphere in een browser, bezoekt alle werelden en meldt fouten.
// Gebruik: node tools/test-werelden.mjs [map-voor-schermafbeeldingen]
// Nodig: Playwright met Chromium (npx playwright install chromium).
// Omgeving: THREE_LOKAAL=<map met three@0.128.0-pakket> gebruikt een lokale kopie van three.js in plaats van internet.
import { createRequire } from 'node:module';
import { readFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UIT = process.argv[2];
if (UIT && !existsSync(UIT)) mkdirSync(UIT, { recursive: true });
const NP = process.env.THREE_LOKAAL;
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };

const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 760 } });
const fouten = [];
page.on('pageerror', e => fouten.push('paginafout: ' + e.message));
page.on('console', m => { if (m.type() === 'error' && !/GL Driver|ERR_FAILED|favicon/.test(m.text())) fouten.push('console: ' + m.text().slice(0, 200)); });
if (NP) {
  await page.route(/cdnjs.*three/, r => r.fulfill({ path: path.join(NP, 'build/three.min.js'), contentType: 'text/javascript' }));
  await page.route(/jsdelivr.*three@0\.128\.0\/examples\/js\/(.*)$/, r => r.fulfill({ path: path.join(NP, 'examples/js', r.request().url().match(/examples\/js\/(.*)$/)[1]) }));
}
await page.route(/^http:\/\/biosphere\.test\/(.*)$/, r => {
  const f = decodeURIComponent(new URL(r.request().url()).pathname.slice(1)) || 'index.html';
  const p = path.join(REPO, f);
  if (!existsSync(p)) return r.fulfill({ status: 404, body: 'niet gevonden' });
  r.fulfill({ body: readFileSync(p), contentType: TYPES[path.extname(p)] || 'application/octet-stream' });
});
await page.addInitScript(() => {
  localStorage.setItem('bs_prof', JSON.stringify({ niv: 'havo', jaar: 1 }));
  let s = 12345; Math.random = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
});
await page.goto('http://biosphere.test/index.html');
await page.waitForTimeout(1500);
await page.evaluate(() => { const h = [...document.querySelectorAll('div')].find(e => e.textContent.trim().startsWith('Welkom bij BioSphere') && e.children.length < 12); let m = h; while (m && getComputedStyle(m).position !== 'fixed') m = m.parentElement; if (m) m.remove(); });

// één onderwerp per wereld (gezocht in de broncode), plus de indeling van organismen
const bron = [readFileSync(path.join(REPO, 'index.html'), 'utf8')].concat(['js', 'lesstof', 'werelden'].flatMap(d => {
  const m = path.join(REPO, d); if (!existsSync(m)) return [];
  return readdirSync(m).filter(f => f.endsWith('.js')).map(f => readFileSync(path.join(m, f), 'utf8'));
})).join('\n');
const gezien = {}, lijst = [];
for (const m of bron.matchAll(/\b([a-z][\w]*):\{name:'[^']*',lv:'[^']*',world:'([\w-]+)'/g)) if (!gezien[m[2]]) { gezien[m[2]] = 1; lijst.push(m[1]); }
lijst.push('rijken', 'mens', 'regenwoud', 'jaguar', 'rif', 'clownvis');
let ok = 0;
for (const id of lijst) {
  const voor = fouten.length;
  try { await page.evaluate(id => go(id), id); } catch (e) { fouten.push(`${id}: ${e.message}`); }
  await page.waitForTimeout(id === 'regenwoud' || id === 'rif' ? 8000 : 1800);
  if (UIT) await page.screenshot({ path: path.join(UIT, id + '.png') });
  if (fouten.length === voor) ok++; else console.log(`✗ ${id}: ${fouten.slice(voor).join(' | ')}`);
}
await browser.close();
console.log(`${ok}/${lijst.length} werelden zonder fouten.`);
if (fouten.length) { console.error(fouten.join('\n')); process.exit(1); }
