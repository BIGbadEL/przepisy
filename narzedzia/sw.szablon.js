// Działanie bez sieci. Plik strona/sw.js robi narzedzia/buduj.mjs z narzedzia/sw.szablon.js, nie zmieniaj go ręcznie.
const NAZWA = 'przepisy-__WERSJA__';
const PLIKI = __PLIKI__;
self.addEventListener('install', e => e.waitUntil(
  caches.open(NAZWA).then(c => c.addAll(PLIKI.map(p => new Request(p, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(all => Promise.all(all.filter(n => n.startsWith('przepisy-') && n !== NAZWA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method === 'GET' && u.origin === location.origin) {
    e.respondWith(caches.open(NAZWA).then(async c => await c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true }) || fetch(r)));
  }
});
