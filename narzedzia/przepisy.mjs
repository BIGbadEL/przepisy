// Wczytuje i sprawdza wszystkie przepisy z folderu przepisy/.
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { scale } from '../strona/format.js';
export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const KATEGORIE = ['Desery', 'Pizza', 'Chleb i bułki', 'Nabiał', 'Napoje'];
export const DZIALY = ['Owoce i zioła', 'Nabiał i jajka', 'Półki'];

export async function load() {
  const dir = path.join(ROOT, 'przepisy'), out = [];
  for (const f of readdirSync(dir).filter(f => f.endsWith('.mjs')).sort()) {
    const id = f.slice(0, -4), r = { id, ...(await import(pathToFileURL(path.join(dir, f)))).default };
    if (!/^[a-z0-9-]+$/.test(id)) throw Error(f + ': nazwa pliku tylko z małych liter, cyfr i myślników');
    out.push(r);
  }
  return out.sort((a, b) => KATEGORIE.indexOf(a.kategoria) - KATEGORIE.indexOf(b.kategoria) || a.nazwa.localeCompare(b.nazwa, 'pl'));
}
// Każde połączenie wielkości i opcji.
export function* choices(r) {
  let sets = [{}];
  for (const o of r.opcje || []) sets = sets.flatMap(s => o.wybory.map(([v]) => ({ ...s, [o.id]: v })));
  for (let w = 0; w < r.warianty.length; w++) for (const o of sets) yield { w, o };
}
export function check(r) {
  const bad = m => { throw Error(r.id + ': ' + m); };
  for (const p of ['nazwa', 'kategoria', 'opis', 'plik', 'pytanie', 'wstep']) if (!r[p]) bad('brakuje pola ' + p);
  if (!KATEGORIE.includes(r.kategoria)) bad('nieznana kategoria ' + r.kategoria);
  if (r.mnoznik && r.mnoznik.length !== r.warianty.length) bad('mnoznik i warianty mają różną długość');
  for (const g of r.skladniki) for (const [id, , ile] of g.lista) if (Array.isArray(ile) && ile.length !== r.warianty.length) bad(id + ': liczba ilości inna niż liczba wielkości');
  for (const c of choices(r)) {
    const s = scale(r, c), all = JSON.stringify([s.groups, s.steps, s.shop(), (r.wiedz || []).map(x => s.fill(x[1]))]);
    if (/[{]\w+[:}-]|NaN|undefined|null g/.test(all.replace(/"\w+":/g, ''))) bad('niewypełniony tekst przy ' + JSON.stringify(c));
    for (const k of s.steps.flatMap(e => e.kroki)) if (k.ratunek === undefined) bad('zły numer ratunku: ' + k.tekst);
    for (const z of s.shop()) if (!DZIALY.includes(z.dzial)) bad('nieznany dział ' + z.dzial);
  }
}
