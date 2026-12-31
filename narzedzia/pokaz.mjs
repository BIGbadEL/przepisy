// Wypisuje przepis tak, jak widzi go aplikacja: node narzedzia/pokaz.mjs <id> [numer wielkości] [opcja=wybór ...]
import { load } from './przepisy.mjs';
import { scale } from '../strona/format.js';
const [id, w, ...o] = process.argv.slice(2);
const r = (await load()).find(r => r.id === id);
if (!r) { console.log((await load()).map(r => r.id).join('\n')); process.exit(1); }
const s = scale(r, { w: w === undefined ? undefined : +w, o: Object.fromEntries(o.map(x => x.split('='))) });
console.log(`${r.nazwa} (${r.warianty[s.w]}, ${JSON.stringify(s.opt)})`);
for (const g of s.groups) console.log(`[${g.grupa}] ` + g.lista.map(x => `${x.nazwa}: ${x.ile}` + (x.mieszanka ? ' = ' + x.mieszanka.map(m => m.nazwa + ' ' + m.ile).join(' + ') : '')).join('; '));
for (const e of s.steps) { console.log('- ' + e.nazwa); for (const k of e.kroki) console.log('   * ' + k.tekst + (k.daj.length ? '  <' + k.daj.map(d => d.nazwa + ' ' + d.ile).join('; ') + '>' : '')); }
console.log('Zakupy: ' + s.shop().map(z => `${z.nazwa} ${z.ile}`).join('; '));
