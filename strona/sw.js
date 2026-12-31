// Działanie bez sieci. Plik strona/sw.js robi narzedzia/buduj.mjs z narzedzia/sw.szablon.js, nie zmieniaj go ręcznie.
const NAZWA = 'przepisy-b6425a86a1';
const PLIKI = ["./","app.js","czcionki/nunito-sans-latin-ext.woff2","czcionki/nunito-sans-latin.woff2","czcionki/young-serif-latin-ext.woff2","czcionki/young-serif-latin.woff2","format.js","ikony/ikona-180.png","ikony/ikona-192.png","ikony/ikona-512.png","logika.js","manifest.webmanifest","przepisy.js","rysunki.js","styl.css"];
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
