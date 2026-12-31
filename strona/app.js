// Strona: ekrany, dotknięcia, minutniki, pamięć telefonu. Wygląd według _projekt/makieta/index.html.
import { PRZEPISY, KATEGORIE, DZIALY } from './przepisy.js';
import { scale } from './format.js';
import { esc, md, plain, duration, timeLeft, END, flat, stepIndex, addToShop, mergeShop } from './logika.js';
import { picture, icon } from './rysunki.js';

const $ = s => document.querySelector(s), app = $('#app');
const FEATURED = 'tiramisu-mango';
const BY_ID = Object.fromEntries(PRZEPISY.map(r => [r.id, r]));

// ---- pamięć telefonu ----
// p: wybór, odhaczone składniki i krok dla każdego przepisu; shop: zakupy; timers: minutniki
const KEY = 'przepisy1';
const S = { p: {}, shop: [], timers: [] };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* uszkodzony zapis: zaczynamy od nowa */ }
S.timers = S.timers.filter(t => BY_ID[t.id]);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* brak miejsca lub tryb prywatny */ } };
const mem = id => S.p[id] ||= { o: {}, tick: {}, nr: 0 };
const progress = id => { const list = flat(scale(BY_ID[id], S.p[id]).steps), i = stepIndex(list, S.p[id]?.nr || 0); return { list, i, going: i > 0 && i < list.length, dla: BY_ID[id].marta === 'wersja' && S.p[id]?.o.dla === 'marta' }; };

// ---- adresy: #tiramisu-mango, #tiramisu-mango/gotuj, #zakupy ----
let view = { name: 'lista' }, cat = 'Wszystkie', query = '';
const trail = [], scrolls = {};
let lastY = 0;
const read = () => {
  const [a, b] = decodeURIComponent(location.hash.slice(1)).split('/');
  return a === 'zakupy' ? { name: 'zakupy' } : BY_ID[a] ? { name: b === 'gotuj' ? 'gotuj' : 'przepis', id: a } : { name: 'lista' };
};
const url = v => v.name === 'lista' ? '' : v.name === 'zakupy' ? 'zakupy' : v.id + (v.name === 'gotuj' ? '/gotuj' : '');
const go = to => { lastY = scrollY; if (trail.at(-2) === to) history.back(); else if (url(view) === to) draw(); else location.hash = to; };
function route() {
  if (trail.length) scrolls[trail.at(-1)] = lastY;
  const cooking = view.name === 'gotuj';
  view = read();
  if (view.name === 'gotuj' && !cooking && S.p[view.id]?.nr === END) S.p[view.id].nr = 0;
  const here = url(view), back = trail.at(-2) === here;
  if (back) trail.pop(); else if (trail.at(-1) !== here) trail.push(here);
  document.title = view.id ? BY_ID[view.id].nazwa : view.name === 'zakupy' ? 'Zakupy' : 'Przepisy';
  $('#toast').hidden = true;
  draw(back ? scrolls[here] || 0 : 0);
  awake();
}

addEventListener('scroll', () => { lastY = scrollY; }, { passive: true });

// ---- kawałki ekranów ----
const press = b => `aria-pressed="${!!b}"`;
const left = () => mergeShop(S.shop, DZIALY).flatMap(g => g.rows).filter(r => !r.done).length;
const shopLabel = () => { const n = left(); return 'Zakupy' + (n ? ` (${n})` : ''); };
const tabs = c => `<nav class="tabs"><button data-go="" ${c === 'lista' ? 'aria-current="page"' : ''}>Przepisy</button><button data-go="zakupy" ${c === 'zakupy' ? 'aria-current="page"' : ''}>${shopLabel()}</button></nav>`;
const clocks = () => `<div class="clock">${S.timers.map((t, i) => `<div class="wrap"><button data-stop="${i}"><span></span><b></b></button></div>`).join('')}</div>`;
const mix = m => m.map(x => `${esc(x.nazwa)} ${x.ile}`).join(', ');
const details = ([q, a], ask) => `<details data-d="${esc(q)}"><summary>${md(q)}${ask || q.startsWith('Czy ') ? '?' : ''}</summary><p>${md(a)}</p></details>`;
const seg = (attr, items, on) => `<div class="seg" style="--n:${items.length > 4 ? 3 : items.length}">${items.map(([v, label]) => `<button data-${attr}="${esc(v)}" ${press(v === on)}>${md(label)}</button>`).join('')}</div>`;

const haystack = Object.fromEntries(PRZEPISY.map(r => [r.id, plain([r.nazwa, r.kategoria, r.opis, ...r.skladniki.flatMap(g => g.lista.map(x => x[1]))].join(' '))]));
const rows = () => {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return KATEGORIE.filter(c => cat === 'Wszystkie' || c === cat).map(c => {
    const found = PRZEPISY.filter(r => r.kategoria === c && words.every(w => haystack[r.id].includes(w)));
    return found.length ? `<section class="group"><h2>${c}</h2><div class="rows">${found.map(r => {
      const p = progress(r.id);
      return `<button data-go="${r.id}">${icon(c)}<span><b>${esc(r.nazwa)}</b>${p.going ? `<small class="now">w trakcie, krok ${p.i + 1} z ${p.list.length}</small>` : `<small>${esc(r.opis)}</small>`}${r.marta === true ? '' : '<small>jest wersja dla Marty</small>'}</span>${approve(r, 'Marta')}</button>`;
    }).join('')}</div></section>` : '';
  }).join('') || '<p class="group">Nie ma takiego przepisu. Spróbuj krótszego słowa.</p>';
};

const approve = (r, text) => r.marta === true ? `<em class="marta"><i></i>${text}</em>` : '';

const V = {
  lista: () => `<main><div class="hero"><div class="wrap"><h1>Co dziś gotujemy?</h1>${BY_ID[FEATURED] ? `<button class="feature" data-go="${FEATURED}">${picture(BY_ID[FEATURED])}<b>${esc(BY_ID[FEATURED].nazwa)}</b></button>` : ''}</div></div>
<div class="wrap"><label class="find"><input id="find" type="search" placeholder="Szukaj przepisu lub składnika" aria-label="Szukaj przepisu lub składnika" autocomplete="off" value="${esc(query)}"></label>
<div class="chips">${['Wszystkie', ...KATEGORIE].map(c => `<button data-cat="${c}" ${press(cat === c)}>${c}</button>`).join('')}</div><div id="rows">${rows()}</div></div></main>
<div class="foot">${clocks()}${tabs('lista')}</div>`,

  przepis: () => {
    const r = BY_ID[view.id], m = mem(r.id), s = scale(r, m), p = progress(r.id);
    const extra = [...r.wiedz || []].map(([t, x]) => details([s.fill(t), s.fill(x)])).join('')
      + (r.zmiany?.length ? `<details data-d="zmiany"><summary>Co zmieniliśmy względem oryginału</summary><ul>${r.zmiany.map(z => `<li>${md(z)}</li>`).join('')}</ul></details>` : '')
      + (r.zrodla?.length ? `<details data-d="zrodla"><summary>Źródła</summary><ul>${r.zrodla.map(z => `<li><a href="${esc(z)}" target="_blank" rel="noreferrer">${esc(new URL(z).hostname.replace(/^www\./, ''))}</a></li>`).join('')}</ul></details>` : '');
    const opt = o => `<fieldset data-opt="${o.id}"><legend>${esc(o.pytanie)}</legend>${seg('o', o.wybory, s.opt[o.id])}</fieldset>`;
    return `<main><div class="hero"><div class="wrap sub"><button class="back" data-go="">‹ Przepisy</button><h1>${esc(r.nazwa)}</h1>
<div class="facts">${r.fakty.map(f => `<span>${md(f)}</span>`).join('')}</div><p>${md(s.fill(r.wstep))}</p>${approve(r, 'Marta approve')}${picture(r)}</div></div>
${r.ostrzezenie ? `<div class="alarm" role="note"><div class="wrap"><h2>Zanim zaczniesz: bezpieczeństwo</h2><p>${md(r.ostrzezenie)}</p></div></div>` : ''}
<div class="panel"><div class="wrap">${(r.opcje || []).filter(o => o.id === 'dla').map(opt).join('')}<fieldset><legend>${esc(r.pytanie)}</legend>${seg('w', r.warianty.map((x, i) => [i, x]), s.w)}</fieldset>
${(r.opcje || []).filter(o => o.id !== 'dla').map(opt).join('')}</div></div>
<div class="wrap two"><section class="ing"><h2>Składniki</h2>
${s.groups.map(g => `<h3>${esc(g.grupa)}</h3><ul>${g.lista.map(x => `<li><button data-tick="${x.id}" ${press(m.tick[x.id])}><i></i><span>${md(x.nazwa)}${x.mieszanka ? `<small>${mix(x.mieszanka)}</small>` : ''}${x.proc && x.proc !== 100 ? `<small>${String(x.proc).replace('.', ',')}% mąki</small>` : ''}</span><em>${md(x.ile)}</em></button></li>`).join('')}</ul>`).join('')}
<button class="big quiet" data-shop>Dodaj do zakupów</button>${p.i > 0 || Object.values(m.tick).some(Boolean) ? '<button class="plain" data-reset>Zacznij od początku</button>' : ''}</section>
<section><h2>Wykonanie</h2>${s.steps.map(e => `<div class="stage"><h3>${esc(e.nazwa)}</h3><ol>${e.kroki.map(k => `<li><span>${md(k.tekst)}${k.daj.length ? `<small>${k.daj.map(d => md(d.nazwa) + (d.ile ? ' ' + md(d.ile) : '')).join(' · ')}</small>` : ''}${k.uwaga ? `<small class="mind">${md(k.uwaga)}</small>` : ''}</span></li>`).join('')}</ol></div>`).join('')}
${r.pomoc?.length ? `<div class="help"><h2>Gdy coś pójdzie nie tak</h2>${r.pomoc.map(h => details(h)).join('')}</div>` : ''}
${extra ? `<div class="help"><h2>Warto wiedzieć</h2>${extra}</div>` : ''}
${r.zrodla?.length && !r.ugotowane ? '<p class="note">Sposób wykonania powstał na podstawie źródeł. Nikt go jeszcze nie wypróbował w naszej kuchni.</p>' : ''}</section></div></main>
<div class="foot">${clocks()}<div class="wrap go"><button class="big hot" data-go="${r.id}/gotuj">${p.going ? `Wróć do gotowania, krok ${p.i + 1}` : 'Zacznij gotować'}</button></div>${tabs('')}</div>`;
  },

  gotuj: () => {
    const r = BY_ID[view.id], { list, i, dla } = progress(r.id), k = list[i];
    const back = `<button class="back" data-go="${r.id}">‹ Przepis</button>`;
    if (!k) {
      const keep = (r.wiedz || []).find(x => x[0] === 'Przechowywanie');
      return `<div class="cook"><header><div class="wrap top">${back}</div></header><section><div class="wrap end"><h1>Gotowe. Smacznego!</h1>${picture(r)}${keep ? `<p><strong>Przechowywanie:</strong> ${md(keep[1])}</p>` : ''}</div></section>${clocks()}<div class="nav wrap"><button class="big quiet" data-step="-1">Wstecz</button><button class="big hot" data-end>Zakończ</button></div></div>`;
    }
    const t = k.minutnik, on = S.timers.some(x => x.id === r.id && x.nr === k.nr);
    return `<div class="cook"><header><div class="wrap top">${back}<b>${esc(k.etap)}, ${k.j + 1} z ${k.of}${dla ? '<small>wersja dla Marty</small>' : ''}</b></div><div class="wrap"><div class="prog" role="progressbar" aria-label="Postęp" aria-valuemin="1" aria-valuemax="${list.length}" aria-valuenow="${i + 1}">${list.map((_, n) => `<i class="${n <= i ? 'on' : ''}"></i>`).join('')}</div></div></header>
<section><div class="wrap">${k.daj.length ? `<ul class="need">${k.daj.map(d => `<li><div><span>${md(d.nazwa)}</span><b>${md(d.ile)}</b></div>${d.mieszanka ? `<small>${mix(d.mieszanka)}</small>` : ''}</li>`).join('')}</ul>` : ''}
<p class="say">${md(k.tekst)}</p>${k.uwaga ? `<p class="warn">${md(k.uwaga)}</p>` : ''}
${t ? `<div class="time"><button class="big quiet" data-timer>${on ? 'Nastaw od nowa: ' : 'Nastaw minutnik: '}${duration(t.min)}</button>${t.min >= 30 ? '<small>Przy długim czekaniu nastaw też budzik w telefonie. Zablokowany telefon może uciszyć aplikację.</small>' : ''}</div>` : ''}
${k.ratunek ? details(k.ratunek, true) : ''}</div></section>
${clocks()}<div class="nav wrap"><button class="big quiet" data-step="-1" ${i ? '' : 'disabled'}>Wstecz</button><button class="big hot" data-step="1">Dalej</button></div></div>`;
  },

  zakupy: () => {
    const groups = mergeShop(S.shop, DZIALY), several = new Set(S.shop.map(x => x.r).filter(Boolean)).size > 1;
    return `<main class="shop wrap"><h1>Zakupy</h1><form id="add"><input id="new" placeholder="Dopisz coś" aria-label="Dopisz do listy" autocomplete="off" enterkeyhint="done" maxlength="80"><button class="hot">Dodaj</button></form>
${groups.length ? groups.map(g => `<h3>${esc(g.d)}</h3><ul>${g.rows.map(x => `<li><button data-buy="${x.ids.join()}" ${press(x.done)}><i></i><span>${md(x.n)}${several && x.from.length ? `<small>${[...new Set(x.from)].map(id => esc(BY_ID[id]?.nazwa || '')).filter(Boolean).join(', ')}</small>` : ''}</span><em>${esc(x.a)}</em></button></li>`).join('')}</ul>`).join('') + '<div class="acts"><button data-clear="done">Usuń kupione</button><button data-clear="all">Wyczyść listę</button></div>'
      : '<div class="void"><h2>Lista jest pusta</h2><p>Otwórz przepis, wybierz ilość i dodaj składniki jednym przyciskiem.</p><button class="big hot" data-go="">Wybierz przepis</button></div>'}</main>
<div class="foot">${clocks()}${tabs('zakupy')}</div>`;
  }
};

// ---- rysowanie ----
const pick = el => el?.dataset && Object.keys(el.dataset).length ? Object.entries(el.dataset).map(([k, v]) => `[data-${k}="${CSS.escape(v)}"]`).join('') : el?.id ? '#' + el.id : '';
let drawn = '';
function draw(y) {
  const sel = pick(document.activeElement), chips = $('.chips')?.scrollLeft;
  const key = url(view) + (view.name === 'gotuj' ? progress(view.id).i : ''), same = key === drawn, keep = same ? scrollY : y || 0;
  const open = same ? [...document.querySelectorAll('details[open]')].map(d => d.dataset.d) : [];
  app.innerHTML = V[view.name]();
  drawn = key;
  document.querySelectorAll('details').forEach(d => { d.open = open.includes(d.dataset.d); });
  if (chips && $('.chips')) $('.chips').scrollLeft = chips;
  tick();
  measure();
  scrollTo(0, keep);
  if (sel) document.querySelector(sel)?.focus({ preventScroll: true });
  save();
}
// Wysokość dolnego paska, żeby nic się pod nim nie schowało (rośnie z każdym minutnikiem).
const measure = () => {
  const el = $('.foot') || $('.cook .clock');
  if (el) document.documentElement.style.setProperty('--foot', Math.max(0, innerHeight - el.getBoundingClientRect().top) + 'px');
};
addEventListener('resize', measure);

// ---- minutniki: liczone od godziny końca ----
let ac;
const sound = () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch { /* bez dźwięku */ } };
const beep = () => {
  try {
    for (let i = 0; i < 4; i++) {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .45;
      o.frequency.value = 880; g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .35);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .36);
    }
  } catch { /* bez dźwięku */ }
  try { navigator.vibrate?.([300, 150, 300]); } catch { /* bez wibracji */ }
};
let lastBeep = 0;
function tick() {
  const now = Date.now();
  document.querySelectorAll('[data-stop]').forEach(b => {
    const t = S.timers[b.dataset.stop], [name, time] = b.children;
    if (!t) return;
    const txt = timeLeft(t.end, now);
    name.textContent = txt ? t.n : t.n + ': gotowe';
    time.textContent = txt || 'Wyłącz';
    b.className = txt ? '' : 'done';
    b.setAttribute('aria-label', txt ? `${t.n}, ${txt}. Wyłącz minutnik` : `${t.n}: gotowe. Wyłącz`);
  });
  // Dzwoni przez 2 minuty co 4 sekundy. Minutnik, który skończył się dawno, tylko pokazuje „gotowe”.
  if (S.timers.some(t => t.end <= now && now - t.end < 120e3) && now - lastBeep >= 4000) { lastBeep = now; beep(); }
}
setInterval(tick, 500);

// ---- ekran nie gaśnie podczas gotowania ----
let lock, asking = false;
async function awake() {
  if (asking) return;
  asking = true;
  try {
    if (view.name === 'gotuj' && !document.hidden) { if (!lock || lock.released) lock = await navigator.wakeLock?.request('screen'); }
    else if (lock) { const l = lock; lock = null; await l.release(); }
  } catch { /* telefon odmówił, np. słaba bateria */ }
  asking = false;
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { awake(); tick(); } });

// ---- komunikaty ----
let toastTimer, action;
function toast(text, label, fn) {
  action = fn;
  const t = $('#toast');
  t.innerHTML = `<span>${esc(text)}</span>${label ? `<button data-action>${label}</button>` : ''}`;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, label ? 7000 : 3500);
}
const undo = (text, restore) => toast(text, 'Cofnij', () => { restore(); draw(); });

// ---- dotknięcia ----
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset, id = view.id, m = id && mem(id);
  if (S.timers.length) sound();
  if ('go' in d) go(d.go);
  else if ('cat' in d) { cat = d.cat; draw(); }
  else if ('w' in d) { m.w = +d.w; draw(); }
  else if ('o' in d) { m.o[b.closest('[data-opt]').dataset.opt] = d.o; draw(); }
  else if ('tick' in d) { m.tick[d.tick] = !m.tick[d.tick]; draw(); }
  else if ('reset' in d) { const old = S.p[id]; S.p[id] = { w: old.w, o: old.o, tick: {}, nr: 0 }; draw(); undo('Zaczynamy od początku.', () => { S.p[id] = old; }); }
  else if ('shop' in d) { const old = S.shop; S.shop = addToShop(old, id, scale(BY_ID[id], m).shop()); draw(); undo('Składniki są na liście zakupów.', () => { S.shop = old; }); }
  else if ('step' in d) { const { list, i } = progress(id), n = Math.max(0, i + +d.step); m.nr = n < list.length ? list[n].nr : END; draw(); }
  else if ('end' in d) { m.nr = 0; m.tick = {}; save(); go(''); }
  else if ('timer' in d) {
    sound();
    const { list, i } = progress(id), k = list[i];
    S.timers = [...S.timers.filter(t => t.id !== id || t.nr !== k.nr), { id, nr: k.nr, n: k.minutnik.nazwa, end: Date.now() + k.minutnik.min * 60e3 }];
    draw();
  }
  else if ('stop' in d) { const old = S.timers, t = old[d.stop], rang = t.end <= Date.now(); S.timers = old.filter(x => x !== t); draw(); if (!rang) undo('Minutnik wyłączony.', () => { S.timers = old; }); }
  else if ('buy' in d) { const done = b.getAttribute('aria-pressed') !== 'true'; for (const i of d.buy.split(',')) S.shop[i] = { ...S.shop[i], done }; draw(); }
  else if ('clear' in d) { const old = S.shop; S.shop = d.clear === 'all' ? [] : old.filter(x => !x.done); draw(); undo('Lista zmieniona.', () => { S.shop = old; }); }
  else if ('action' in d) { $('#toast').hidden = true; action?.(); }
});
document.addEventListener('input', e => { if (e.target.id === 'find') { query = e.target.value; $('#rows').innerHTML = rows(); } });
document.addEventListener('submit', e => {
  e.preventDefault();
  const n = $('#new').value.trim();
  if (n) { S.shop = [...S.shop, { d: 'Dopisane', n, a: '', done: false }]; $('#new').value = ''; draw(); $('#new').focus({ preventScroll: true }); }
});
addEventListener('hashchange', route);

// ---- start ----
history.scrollRestoration = 'manual';
route();
document.fonts?.addEventListener('loadingdone', measure);
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const known = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(reg => {
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
  // Nowa wersja przepisów: na liście odświeża się sama, gdzie indziej pyta, żeby nie przerwać gotowania.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!known) return;
    if (view.name === 'lista' && !query) location.reload(); else toast('Są nowe przepisy.', 'Odśwież', () => location.reload());
  });
}
