// Porównuje przepisy aplikacji z plikami .md, z których powstały. Uruchom po każdej zmianie przepisu.
// 1. Tabele: każda komórka z ilością musi być taka sama. 2. Tekst: każda liczba z pliku .md musi wystąpić w aplikacji.
// 3. Temperatury, czasy, procenty i centymetry: razem z jednostką i zakresem. Kontrola nie wykryje zamiany dwóch wartości miejscami.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { load, check, choices, ROOT } from './przepisy.mjs';
import { scale } from '../strona/format.js';

// Liczby świadomie nieprzeniesione, z powodem.
const POMINIETE = {
  'pizza-5-dniowa': { 932: 'uwaga o przeliczeniu 932°F na 500°C' },
  'chleb-orkisz-owies': { '2842,5': 'uwaga o błędnej sumie w arkuszu', '2992,5': 'uwaga o błędnej sumie w arkuszu', 1500: 'suma mieszanki mąk, jest w składnikach' },
  'chleb-dyniowy': { '2,2': 'jest dokładniej, jako 2220 g' },
  'chleb-orzech-wloski-zurawina': Object.fromEntries(['1,5', '2062,5', '4125', '23'].map(n => [n, 'uwaga o błędnej sumie w arkuszu']))
};
const numbers = t => new Set((t.match(/\d+(?:,\d+)?/g) || []));
const measures = t => new Set([...t.replaceAll('*', '').matchAll(/(\d+(?:,\d+)?(?:[–-]\d+(?:,\d+)?)?)\s*(°C|min|h(?![a-ząćęłńóśźż])|godzin|sekund|cm|%)/g)].map(m => m[1] + ' ' + ({ godzin: 'h' }[m[2]] || m[2])));
const nb = String.fromCharCode(160);
let errors = 0, cells = 0, seen = 0, units = 0;
const fail = m => { errors++; console.log('BŁĄD ' + m); };

for (const r of await load()) {
  try { check(r); } catch (e) { fail(e.message); continue; }
  const file = path.join(ROOT, '..', r.plik);
  if (!existsSync(file)) { fail(r.id + ': nie ma pliku ' + r.plik); continue; }
  const md = readFileSync(file, 'utf8');
  // tabela składników
  const rows = md.split('\n').filter(l => /^\|/.test(l)).slice(2).map(l => l.split('|').slice(1, -1).map(c => c.trim())).filter(c => !/razem/.test(c[0]));
  if (rows.length) {
    const mine = r.skladniki.filter(g => !/^Zaczyn/.test(g.grupa)).flatMap(g => g.lista).filter(x => Array.isArray(x[2]));
    if (mine.length !== rows.length) fail(`${r.id}: tabela ma ${rows.length} wierszy, przepis ${mine.length}`);
    rows.forEach((c, i) => r.warianty.forEach((_, w) => {
      const want = c[w + 1] === '–' ? null : parseFloat(c[w + 1].replace(',', '.'));
      cells++;
      if (mine[i]?.[2][w] !== want) fail(`${r.id}: ${c[0]}, ${r.warianty[w]}: w pliku ${want}, w aplikacji ${mine[i]?.[2][w]}`);
      const p = c[r.warianty.length + 1];
      if (p && w === 0 && parseFloat(p.replace(',', '.')) !== mine[i]?.[4]?.proc) fail(`${r.id}: ${c[0]}: % mąki ${p}, w aplikacji ${mine[i]?.[4]?.proc}`);
    }));
  }
  // mieszanka mąk podana w procentach: te same wartości w tej samej kolejności
  const mix = md.match(/\*\*Mieszanka mąk:\*\* (.*%)/)?.[1], mineMix = r.skladniki[0].lista[0][4]?.mieszanka;
  if (mix && mix.match(/\d+(?=%)/g).join() !== mineMix?.map(m => m[1]).join()) fail(`${r.id}: mieszanka mąk w pliku: ${mix}`);
  if (mineMix && mineMix.reduce((a, m) => a + m[1], 0) !== 100) fail(r.id + ': mieszanka mąk nie daje 100%');
  // liczby w tekście
  const src = md.split(/^## (?:Źródł|Co zmieni|Notatki)/m)[0].split('\n').filter(l => !/^\||Kalkulator:|razem|Mieszanka mąk:.*%/.test(l)).map(l => l.replace(/^#+ \d\.|^\s*\d+\. /, '')).join('\n').replace(/`[^`]*`/g, '');
  const app = [];
  for (const c of choices(r)) { const s = scale(r, c); app.push(JSON.stringify([s.groups, s.steps, s.shop(), r.fakty, r.wstep, r.ostrzezenie, r.warianty, r.opis, r.pomoc, (r.wiedz || []).map(x => x.map(s.fill))]).replaceAll(nb, ' ').replace(/(\d) (\d{3})\b/g, '$1$2')); }
  const haveM = measures(app.join(' '));
  for (const m of measures(src)) { units++; if (!haveM.has(m) && !POMINIETE[r.id]?.[m]) fail(`${r.id}: "${m}" z pliku nie ma w aplikacji: "${src.split('\n').find(l => measures(l).has(m)).trim().slice(0, 100)}"`); }
  const have = numbers(app.join(' ').replaceAll('½', ',5').replace(/(^|\D),5/g, '$10,5'));
  for (const n of numbers(src)) { seen++; if (!have.has(n) && !POMINIETE[r.id]?.[n]) fail(`${r.id}: liczby ${n} z pliku nie ma w aplikacji: "${src.split('\n').find(l => numbers(l).has(n)).trim().slice(0, 90)}"`); }
}
console.log(`Sprawdzone: ${cells} komórek tabel, ${seen} liczb i ${units} temperatur, czasów i miar w tekście. Błędy: ${errors}.`);
process.exit(errors ? 1 : 0);
