// Red primero (para que los cambios del menú lleguen), caché si no hay conexión.
const CACHE = "quetoca-albita-v2";
const FILES = ["./", "index.html", "plan.js", "recetas.js", "manifest.webmanifest", "icon-192.png", "fonts/texgyreadventor-regular.otf", "fonts/texgyreadventor-bold.otf"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
