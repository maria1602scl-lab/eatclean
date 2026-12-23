/* Macht die App offline nutzbar. Nach Änderungen an den Lebensmitteldaten die Nummer erhöhen. */
const NAME = 'eatclean-6';
const KERN = ['./', 'schrift.woff2', 'foods.json', 'beliebt.json', 'scanner.js', 'icon-192.png', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(NAME).then(c => c.addAll(KERN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('eatclean-') && n !== NAME).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    /* Seite: zuerst aus dem Netz, damit Updates ankommen, sonst aus dem Speicher */
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(NAME).then(c => c.put('./', k))); }
      return r;
    }).catch(() => caches.match('./')));
    return;
  }
  /* Daten, Schrift, Symbole: zuerst aus dem Speicher */
  e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(NAME).then(c => c.put(e.request, k))); }
    return r;
  })));
});
