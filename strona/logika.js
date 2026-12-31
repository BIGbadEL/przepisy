// Drobne obliczenia strony, bez rysowania. Testy: node --test
import { NB, num } from './format.js';

export const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
// Tekst przepisu na HTML: **ważne**, a liczba z jednostką i krótkie słówka nie rozdzielają się na końcu linii.
export const md = s => esc(s)
  .replace(/(\d) (?=[\p{L}°×])/gu, '$1' + NB)
  .replace(/(^|[ (])([aiouwz]) /gi, '$1$2' + NB)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
// Szukanie bez wielkich liter i ogonków: "zurawina" znajdzie żurawinę.
export const plain = s => String(s).toLowerCase().replaceAll('ł', 'l').normalize('NFD').replace(/\p{M}/gu, '');

export function duration(min) {
  if (min < 1) return Math.round(min * 60) + NB + 's';
  const h = Math.floor(min / 60), m = min % 60;
  return [h && h + NB + 'h', m && m + NB + 'min'].filter(Boolean).join(NB);
}
// Napis na minutniku. Długie czekanie pokazuje godzinę końca, a gdy to inny dzień, także dzień tygodnia.
export function timeLeft(end, now) {
  const s = Math.ceil((end - now) / 1000);
  if (s <= 0) return null;
  if (s < 1800) return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const e = new Date(end), other = e.toDateString() !== new Date(now).toDateString();
  return 'do ' + (other ? e.toLocaleDateString('pl-PL', { weekday: 'short' }) + ' ' : '') + e.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
}

export const END = 9999;
// Kroki w jednym rzędzie. `nr` to miejsce w pełnym przepisie, więc zmiana opcji nie przestawia gotowania na inny krok.
export const flat = steps => steps.flatMap(e => e.kroki.map((k, j) => ({ ...k, etap: e.nazwa, j, of: e.kroki.length })));
export const stepIndex = (list, nr) => { const i = list.findIndex(k => k.nr >= nr); return i < 0 ? list.length : i; };

// "17 g" + "20 g" = "37 g". Czego nie da się dodać, zostaje obok siebie: "17 g + szczypta".
export function sum(amounts) {
  const units = new Map(), rest = [];
  for (const a of amounts.filter(Boolean)) {
    const m = a.replaceAll(NB, ' ').match(/^([\d ]*\d(?:,\d+)?) (g|ml|l|szt\.)$/);
    if (m) units.set(m[2], (units.get(m[2]) || 0) + parseFloat(m[1].replaceAll(' ', '').replace(',', '.')));
    else rest.push(a);
  }
  return [...[...units].map(([u, v]) => num(Math.round(v * 10) / 10) + NB + u), ...rest].join(' + ');
}
// Składniki przepisu zastępują jego poprzednie wpisy. To, co już kupione w tej samej ilości, zostaje odhaczone.
export function addToShop(shop, id, items) {
  const had = new Set(shop.filter(x => x.r === id && x.done).map(x => x.n + '|' + x.a));
  return [...shop.filter(x => x.r !== id), ...items.map(z => ({ d: z.dzial, n: z.nazwa, a: z.ile, r: id, done: had.has(z.nazwa + '|' + z.ile) }))];
}
// Ten sam produkt z kilku przepisów to jeden wiersz.
export function mergeShop(shop, order) {
  const rows = new Map();
  shop.forEach((x, i) => {
    const key = x.d + '|' + x.n.toLowerCase(), row = rows.get(key) || { d: x.d, n: x.n, parts: [], ids: [], from: [] };
    row.parts.push(x.a); row.ids.push(i); if (x.r) row.from.push(x.r);
    rows.set(key, row);
  });
  const all = [...rows.values()].map(r => ({ ...r, a: sum(r.parts), done: r.ids.every(i => shop[i].done) }));
  return [...new Set([...order, ...all.map(r => r.d)])].map(d => ({ d, rows: all.filter(r => r.d === d) })).filter(g => g.rows.length);
}
