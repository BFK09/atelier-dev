/* Service worker : fonctionnement hors ligne. Change VERSION à chaque mise à jour du contenu. */
const VERSION="atelier-v13";
const SHELL = ["./", "index.html", "manifest.webmanifest",
  "content/shared.js", "content/a.js", "content/b.js", "content/c.js", "content/d.js", "content/e.js", "content/extra.js",
  "content/n-outils.js", "content/n-php.js", "content/n-laravel.js", "content/n-js.js", "content/n-autres.js", "content/n-mobile-pro.js",
  "content/enrich.js", "content/ordre.js", "content/plan.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/logo.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
/* Fichiers de l'application : réponse immédiate depuis le cache, mise à jour en arrière-plan.
   Les appels vers d'autres sites (Supabase) ne passent jamais par le cache. */
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
