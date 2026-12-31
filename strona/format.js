// Liczenie ilości i wypełnianie tekstów przepisu. Używa tego strona i narzędzia sprawdzające.
// Opis formatu: FORMAT.md
export const NB = String.fromCharCode(160);
export const num = n => String(n).replace('.', ',').replace(/^(\d{2})(\d{3})/, '$1' + NB + '$2');
const half = n => n % 1 ? (n >= 1 ? Math.floor(n) : '') + '½' : String(n);
export const plural = (n, one, few, many) =>
  n % 1 ? few : n === 1 ? one : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? few : many;
const SPOON = ['łyżka', 'łyżki', 'łyżek'], TEA = ['łyżeczka', 'łyżeczki', 'łyżeczek'], CUP = ['szklanka', 'szklanki', 'szklanek'];
const roundWeight = v => v < 10 ? Math.round(v * 10) / 10 : Math.round(v);
const roundHalf = v => Math.max(.5, Math.round(v * 2) / 2);

const UNITS = {
  g: v => num(v) + NB + 'g', ml: v => num(v) + NB + 'ml', l: v => num(v) + NB + 'l',
  lyzka: v => half(v) + NB + plural(v, ...SPOON), lyzeczka: v => half(v) + NB + plural(v, ...TEA),
  szklanka: v => half(v) + NB + plural(v, ...CUP), szt: v => num(v) + NB + 'szt.'
};
// Zaokrąglanie ilości przeliczanych. Wartości z kolumn właściciela idą bez zmian.
const ROUND = { g: roundWeight, ml: roundWeight, l: v => Math.round(v * 10) / 10, lyzka: roundHalf, lyzeczka: roundHalf, szklanka: Math.ceil, szt: Math.ceil };
// Skróty w tekstach: {g:450} {ml:100} {lyzka:1} {n:36} {szklanka:1}
const COUNT = v => num(Math.round(v));

export function scale(recipe, choice = {}) {
  const w = Math.min(choice.w ?? recipe.start ?? 0, recipe.warianty.length - 1);
  const opt = {};
  for (const o of recipe.opcje || []) opt[o.id] = o.wybory.some(x => x[0] === choice.o?.[o.id]) ? choice.o[o.id] : o.wybory[0][0];
  const rows = recipe.skladniki.flatMap(g => g.lista.map(([id, nazwa, ile, jedn = 'g', x = {}]) => ({ id, nazwa, ile, jedn, ...x, grupa: g.grupa })));
  const base = recipe.baza && rows.find(r => r.id === recipe.baza).ile;
  const k = recipe.mnoznik ? recipe.mnoznik[w] : base ? base[w] / base[0] : 1;
  const fits = x => !x.gdy || Object.entries(x.gdy).every(([a, b]) => opt[a] === b);
  const value = r => Array.isArray(r.ile) ? r.ile[w] : typeof r.ile === 'number' ? ROUND[r.jedn](r.ile * k) : r.ile;
  const shown = r => fits(r) && value(r) !== null;
  const find = id => { const r = rows.find(r => r.id === id && shown(r)); if (!r) throw Error(recipe.id + ': brak składnika ' + id); return r; };
  const show = (v, unit) => typeof v === 'number' ? UNITS[unit](v) : fill(v);
  const amount = r => show(value(r), r.jedn);
  function fill(text) {
    return String(text)
      .replace(/\{v:([^}]*)\}/g, (_, s) => { const a = s.split('|'); if (a.length !== recipe.warianty.length) throw Error(recipe.id + ': zła liczba wersji w {v:' + s + '}'); return a[w]; })
      .replace(/\{(\w+):([\d.]+)\}/g, (_, u, n) => { if (u === 'n') return COUNT(n * k); if (!UNITS[u]) throw Error(recipe.id + ': nieznana jednostka ' + u); return UNITS[u](ROUND[u](n * k)); })
      .replace(/\{(\w+)(?:-([\d.]+))?\}/g, (_, id, minus) => { const r = find(id); return minus ? UNITS[r.jedn](roundWeight(value(r) - roundWeight(minus * k))) : amount(r); });
  }
  const mix = r => r.mieszanka?.map(([n, p]) => ({ nazwa: n, ile: UNITS.g(roundWeight(value(r) * p / 100)), proc: p }));
  const need = d => typeof d === 'string' ? { nazwa: fill(find(d).nazwa), ile: amount(find(d)), mieszanka: mix(find(d)) } : { nazwa: fill(d[0]), ile: fill(d[1]) };
  const groups = recipe.skladniki.map(g => ({ grupa: g.grupa, lista: rows.filter(r => r.grupa === g.grupa && shown(r)).map(r => ({
    id: r.id, nazwa: fill(r.nazwa), ile: amount(r), proc: r.proc, mieszanka: mix(r) })) })).filter(g => g.lista.length);
  let nr = 0;
  const steps = recipe.etapy.map(e => ({ nazwa: e.nazwa, kroki: e.kroki.map(s => ({ ...s, nr: nr++ })).filter(fits).map(s => ({
    nr: s.nr,
    tekst: fill(s.tekst), daj: (s.daj || []).map(need), uwaga: s.uwaga && fill(s.uwaga), ratunek: s.ratunek === undefined ? null : recipe.pomoc[s.ratunek],
    minutnik: s.minutnik && { min: Array.isArray(s.minutnik[0]) ? s.minutnik[0][w] : s.minutnik[0], nazwa: s.minutnik[1] } })) })).filter(e => e.kroki.length);
  // Zakupy: własna lista przepisu albo suma składników. Woda i zakwas nie trafiają na listę.
  const shop = () => {
    if (recipe.zakupy) return recipe.zakupy.filter(fits).map(z => ({ dzial: z.dzial, nazwa: z.nazwa,
      ile: z.paczka ? Math.ceil(z.razem * k / z.paczka) + NB + 'szt.' : fill(z.ile) }));
    const sum = new Map();
    const add = (nazwa, dzial, v, unit) => { const o = sum.get(nazwa) || { nazwa, dzial, v: 0, unit }; if (typeof v === 'number') o.v += v; else o.v = v; sum.set(nazwa, o); };
    for (const r of rows) {
      if (!shown(r) || r.sklep === false) continue;
      const v = value(r), dz = r.sklep || 'Półki';
      if (r.mieszanka) for (const [n, p] of r.mieszanka) add('mąka ' + n, dz, v * p / 100, 'g'); else add(r.kup || r.nazwa, dz, r.kupIle ?? v, r.jedn);
    }
    return [...sum.values()].map(o => ({ dzial: o.dzial, nazwa: o.nazwa, ile: typeof o.v === 'number' ? UNITS[o.unit](o.unit === 'g' ? roundWeight(o.v) : o.v) : fill(o.v) }));
  };
  return { w, opt, k, groups, steps, shop, fill };
}
