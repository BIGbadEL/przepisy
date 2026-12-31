// node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { load, choices, check, prepare } from './przepisy.mjs';
import { scale } from '../strona/format.js';
import { md, plain, duration, timeLeft, flat, stepIndex, END, sum, addToShop, mergeShop } from '../strona/logika.js';
const sp = s => s.replaceAll(String.fromCharCode(160), ' ');
const recipes = await load(), get = id => recipes.find(r => r.id === id);

test('tekst: pogrubienie działa, a znaki HTML nie', () => {
  assert.equal(sp(md('Piecz **15 minut w 220°C** <b>')), 'Piecz <strong>15 minut w 220°C</strong> &#60;b&#62;');
});
test('szukanie bez ogonków', () => assert.ok(plain('Tiramisu żurawinowe z Łodzi').includes('zurawinowe z lodzi')));
test('długość minutnika', () => assert.deepEqual([.5, 1, 45, 60, 90, 720].map(m => sp(duration(m))), ['30 s', '1 min', '45 min', '1 h', '1 h 30 min', '12 h']));
test('napis minutnika', () => {
  const now = new Date(2026, 11, 31, 20, 0).getTime();
  assert.equal(timeLeft(now + 65e3, now), '1:05');
  assert.equal(timeLeft(now + 2 * 3600e3, now), 'do 22:00');
  assert.match(timeLeft(now + 12 * 3600e3, now), /^do pt\.? 08:00$/);
  assert.equal(timeLeft(now, now), null);
});
test('zmiana opcji nie przestawia gotowania na inny krok', () => {
  const r = get('tiramisu-mango'), can = flat(scale(r, { o: { mango: 'puszka' } }).steps), fresh = flat(scale(r, { o: { mango: 'swieze' } }).steps);
  assert.equal(fresh.length, can.length + 1);
  for (const k of can) assert.equal(fresh[stepIndex(fresh, k.nr)].tekst, k.tekst);
  assert.equal(stepIndex(can, 0), 0);
  assert.equal(stepIndex(can, END), can.length);
});
test('zakupy: dodawanie ilości', () => {
  assert.equal(sp(sum(['17 g', '25,5 g'])), '42,5 g');
  assert.equal(sp(sum(['2 szt.', '', 'szczypta', '1 szt.'])), '3 szt. + szczypta');
});
test('zakupy: dwa przepisy, ponowne dodanie nie dubluje, dopisane zostają', () => {
  const buy = (id, w) => scale(get(id), { w }).shop();
  let shop = [{ d: 'Dopisane', n: 'kawa', a: '', done: false }];
  shop = addToShop(shop, 'pizza-5-dniowa', buy('pizza-5-dniowa', 1));
  shop = addToShop(shop, 'chleb-dyniowy', buy('chleb-dyniowy', 0));
  const n = shop.length;
  shop.find(x => x.n === 'miód').done = true;
  shop = addToShop(shop, 'chleb-dyniowy', buy('chleb-dyniowy', 0));
  assert.equal(shop.length, n);
  assert.ok(shop.find(x => x.n === 'miód').done);
  const rows = mergeShop(shop, ['Półki', 'Dopisane']).flatMap(g => g.rows);
  assert.equal(sp(rows.find(r => r.n === 'sól').a), '37 g');
  assert.ok(rows.some(r => r.n === 'kawa'));
  shop = addToShop(shop, 'chleb-dyniowy', buy('chleb-dyniowy', 1));
  assert.ok(!shop.find(x => x.n === 'miód').done, 'inna ilość znaczy: kup jeszcze raz');
});
test('mieszanka mąk jest też w kroku, w którym się ją waży', () => {
  for (const r of recipes) for (const c of choices(r)) {
    const s = scale(r, c), g = s.groups.flatMap(g => g.lista).find(x => x.id === 'maka' && x.mieszanka);
    if (g) assert.ok(flat(s.steps).some(k => k.daj.some(d => d.mieszanka?.length === g.mieszanka.length && d.ile === g.ile)), r.id);
  }
});
test('strona jest zbudowana z aktualnych przepisów', () => {
  execFileSync(process.execPath, [fileURLToPath(new URL('./buduj.mjs', import.meta.url)), '--sprawdz']);
});
test('strona nie łączy się z obcymi serwerami, a czcionki działają bez sieci', () => {
  const read = f => readFileSync(new URL('../strona/' + f, import.meta.url), 'utf8');
  for (const f of ['index.html', 'styl.css', 'app.js', 'logika.js', 'format.js', 'rysunki.js', 'sw.js', 'manifest.webmanifest'])
    assert.doesNotMatch(read(f), /https?:\/\//, f);
  const fonts = [...read('styl.css').matchAll(/url\((czcionki\/[^)]+)\)/g)].map(m => m[1]);
  assert.equal(fonts.length, 4);
  for (const f of fonts) {
    assert.equal(readFileSync(new URL('../strona/' + f, import.meta.url)).toString('latin1', 0, 4), 'wOF2', f);
    assert.ok(read('sw.js').includes(JSON.stringify(f)), f + ' nie jest zapamiętywana');
  }
});
test('wersja dla Marty: przełącznik zmienia składniki, kroki i zakupy', () => {
  const raw = { id: 'proba', nazwa: 'Makaron', kategoria: 'Pizza', opis: 'x', plik: 'x', wstep: 'x', pytanie: 'Ile?', warianty: ['1', '2'], mnoznik: [1, 2], marta: 'wersja',
    skladniki: [{ grupa: 'Sos', lista: [['makaron', 'makaron', 100], ['boczek', 'boczek', 50, 'g', { gdy: { dla: 'zwykla' } }], ['krewetki', 'krewetki', 80, 'g', { gdy: { dla: 'marta' } }]] }],
    etapy: [{ nazwa: 'Sos', kroki: [{ tekst: 'Usmaż boczek.', daj: ['boczek'], gdy: { dla: 'zwykla' } }, { tekst: 'Usmaż krewetki.', daj: ['krewetki'], gdy: { dla: 'marta' } }, { tekst: 'Wymieszaj.', daj: ['makaron'] }] }], pomoc: [] };
  const r = prepare(raw), all = o => JSON.stringify((s => [s.groups, s.steps, s.shop()])(scale(r, { w: 1, o })));
  check(r);
  assert.match(all({}), /boczek.*100/); assert.doesNotMatch(all({}), /krewetki/);
  assert.match(all({ dla: 'marta' }), /krewetki.*160/); assert.doesNotMatch(all({ dla: 'marta' }), /boczek/);
  assert.throws(() => check({ ...raw, marta: undefined }), /brakuje pola marta/);
  assert.throws(() => check({ ...raw, marta: true, skladniki: [{ grupa: 'Sos', lista: [['makaron', 'makaron', 100], ['boczek', 'boczek', 50], ['krewetki', 'krewetki', 80]] }], etapy: [] }), /w wersji dla Marty jest „boczek”/);
  assert.throws(() => check(prepare({ ...raw, skladniki: [{ grupa: 'Sos', lista: [['makaron', 'makaron', 100]] }], etapy: [] })), /nie ma żadnego własnego składnika/);
});
