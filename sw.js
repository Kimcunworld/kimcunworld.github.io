const CACHE = "kc-world-v14";
const SHELL = ["./","index.html","styles.css","app.js","en.js","zh.js","ko.js","kowrite.js","mock.js","mascots.js","pool.js","practice.js","test.html","manifest.webmanifest","./icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.hostname === "api.github.com") return;
  const same = url.origin === self.location.origin;
  e.respondWith(fetch(same ? new Request(e.request, {cache: "no-cache"}) : e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
