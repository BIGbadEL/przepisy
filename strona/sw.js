// Działanie bez sieci. Plik strona/sw.js robi narzedzia/buduj.mjs z narzedzia/sw.szablon.js, nie zmieniaj go ręcznie.
const NAZWA = 'przepisy-9f107d2f08', CZCIONKI = 'czcionki';
const PLIKI = ["./","app.js","format.js","ikony/ikona-180.png","ikony/ikona-192.png","ikony/ikona-512.png","logika.js","manifest.webmanifest","przepisy.js","rysunki.js","styl.css"];
self.addEventListener('install', e => e.waitUntil(
  caches.open(NAZWA).then(c => c.addAll(PLIKI.map(p => new Request(p, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(all => Promise.all(all.filter(n => n.startsWith('przepisy-') && n !== NAZWA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(CZCIONKI).then(async c => await c.match(r) || fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x; })));
  } else if (u.origin === location.origin) {
    e.respondWith(caches.open(NAZWA).then(async c => await c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true }) || fetch(r)));
  }
});
