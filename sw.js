// Offline support. The cache name changes whenever the app changes.
// Design: the app page is the only file that MUST be cached; icons etc. are best-effort,
// and the app is served from the cache first (then refreshed in the background), so a weak
// or missing connection can never block it from opening.
const CACHE = 'devops-tracker-399082c99e';
const EXTRA = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.add(new Request('./index.html', { cache: 'reload' }));
    await Promise.allSettled(EXTRA.map(u => c.add(new Request(u, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    let done; e.waitUntil(new Promise(r => { done = r; }));
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const hit = (await c.match('./index.html')) || (await c.match('./')) || (await c.match(req, { ignoreSearch: true }));
      const update = fetch(req).then(r => { if (r && r.ok) c.put('./index.html', r.clone()); return r; }).catch(() => null).finally(done);
      if (hit) return hit;
      const r = await update;
      return r || new Response('Offline and not saved yet. Open the app once while online, then try again.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
    })());
    return;
  }
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { const r = await fetch(req); if (r && r.ok) c.put(req, r.clone()); return r; }
    catch (err) { return new Response('', { status: 504 }); }
  })());
});
