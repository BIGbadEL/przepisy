// Robi z przepisów jeden plik strony i nową wersję do pracy bez sieci: node narzedzia/buduj.mjs
// Z dopiskiem --sprawdz niczego nie zapisuje, tylko mówi, czy strona jest aktualna.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { load, check, ROOT, KATEGORIE, DZIALY } from './przepisy.mjs';
import { hasPicture } from '../strona/rysunki.js';
const site = path.join(ROOT, 'strona'), dry = process.argv.includes('--sprawdz');
// Końce linii nie mogą zmieniać wersji (Git na Windows je podmienia).
const bytes = f => { const b = readFileSync(path.join(site, f)); return /\.(png|woff2)$/.test(f) ? b : Buffer.from(b.toString('utf8').replaceAll('\r\n', '\n')); };
let stale = 0;
const write = (f, text) => {
  const p = path.join(site, f);
  if (existsSync(p) && bytes(f).toString('utf8') === text) return;
  stale++;
  if (!dry) writeFileSync(p, text);
};

const recipes = await load();
for (const r of recipes) { check(r); if (!hasPicture(r)) throw Error(r.id + ': nie ma rysunku ' + r.rysunek); }
const data = '// Zrobione przez narzedzia/buduj.mjs z folderu przepisy/. Nie zmieniaj ręcznie.\n'
  + `export const KATEGORIE = ${JSON.stringify(KATEGORIE)};\nexport const DZIALY = ${JSON.stringify(DZIALY)};\nexport const PRZEPISY = [\n`
  + recipes.map(({ plik, ...r }) => JSON.stringify(r)).join(',\n') + '\n];\n';
write('przepisy.js', data);

const files = readdirSync(site, { recursive: true, withFileTypes: true }).filter(f => f.isFile() && f.name !== 'sw.js' && f.name !== 'index.html')
  .map(f => path.relative(site, path.join(f.parentPath, f.name)).replaceAll('\\', '/')).sort();
const template = readFileSync(path.join(ROOT, 'narzedzia/sw.szablon.js'), 'utf8').replaceAll('\r\n', '\n');
const hash = createHash('sha256').update(template);
for (const f of ['index.html', ...files]) hash.update(f).update(f === 'przepisy.js' ? data : bytes(f));
const version = hash.digest('hex').slice(0, 10);
write('sw.js', template.replace('__WERSJA__', version).replace('__PLIKI__', JSON.stringify(['./', ...files])));

console.log(`${recipes.length} przepisów, wersja ${version}, ${dry ? (stale ? 'strona NIEAKTUALNA, uruchom buduj.mjs' : 'strona aktualna') : stale ? 'zapisane' : 'bez zmian'}.`);
if (dry && stale) process.exit(1);
