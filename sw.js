// Pagina: eerst het netwerk, zodat een refresh altijd de nieuwste versie toont. Zonder internet: de bewaarde versie.
const CACHE = 'gym-1';
const BESTANDEN = ['./', 'three.module.min.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('gym-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(a => {
      if (a.ok) { const k = a.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./', k))); }
      return a;
    }).catch(() => caches.match('./')));
  } else {
    e.respondWith(caches.match(r).then(a => a || fetch(r)));
  }
});
