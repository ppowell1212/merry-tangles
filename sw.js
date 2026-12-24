// Shows the saved copy at once and fetches a newer one for next time.
const BOX = 'merry-tangles', FILES = ['./', 'puzzles.json', 'three.min.js', 'fredoka-500.woff2', 'fredoka-600.woff2', 'fredoka-700.woff2', 'pacifico.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(BOX).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(BOX).then(async c => {
    const old = await c.match(e.request, { ignoreSearch: true }), fresh = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok && !r.redirected) c.put(e.request, r.clone()); return r; });
    if (old) { e.waitUntil(fresh.catch(() => {})); return old; } return fresh;
  }));
});
