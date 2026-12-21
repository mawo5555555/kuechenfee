const CACHE = 'kuechenfee-v2.0.1-u1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'img/kochen.jpg', 'img/backen.jpg', 'img/suppe.jpg', 'img/salat.jpg', 'img/fruehstueck.jpg', 'img/dessert.jpg', 'img/beilage.jpg', 'img/snack.jpg', 'img/getraenk.jpg', 'img/sonstiges.jpg', 'img/kaesekuchen.jpg', 'img/streusel.jpg', 'img/muffins.jpg', 'img/brownies.jpg', 'img/torte.jpg', 'img/hefezopf.jpg', 'img/broetchen.jpg', 'img/pizza.jpg', 'img/waffeln.jpg', 'img/brot.jpg', 'img/kekse.jpg', 'img/lachsroulade.jpg', 'img/schokokuchen.jpg', 'img/marmorkuchen.jpg', 'img/zitronenkuchen.jpg', 'img/ruehrkuchen.jpg', 'img/tiramisu.jpg', 'img/pfannkuchen.jpg', 'img/bolognese.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kuechenfee-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Nur eigene Caches löschen: auf github.io teilen sich alle Apps dieselbe Adresse
// Stale-while-revalidate: sofort aus dem Cache, im Hintergrund aktualisieren
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r && r.ok) caches.open(CACHE).then(c => c.put(e.request, r.clone()));
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
