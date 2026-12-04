/* Caches préfixés par variante : la version en ligne (ldt-) et la recette (aplomb-recette-) partagent l'origine github.io,
   donc l'API Cache. Chaque service worker ne supprime que les caches de SON préfixe. */
const PREFIX = 'aplomb-recette-', CACHE = PREFIX + 'mx8szp2v';
const FILES = ['./', './index.html', './manifest.webmanifest', './favicon.svg', './icon-192.png', './icon-512.png', './logo-horizontal.svg', './logo-horizontal-dark.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf(PREFIX) === 0 && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return res; }).catch(() => caches.match('./index.html'))));
});
