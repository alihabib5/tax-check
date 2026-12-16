// Offline support: stale-while-revalidate for this site's own files, so the app opens with no signal.
// shortcut: one cache, no precache list beyond "/", bump CACHE to force a refresh after a breaking release.
const CACHE = "taxcheck-pk-v1";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.add("/")).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req);
      const net = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
      e.waitUntil(net);
      return hit || (await net) || (req.mode === "navigate" ? await cache.match("/") : null) || Response.error();
    }),
  );
});
