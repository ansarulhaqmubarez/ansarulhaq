/* Offline fallback. Network first, so updates always show; the cache is only a safety net.
   Change V to clear old caches (the old site's "mub-v303" cache is removed on activate). */
const V = "cc-n12";
const CORE = [
 "./",
 "index.html",
 "works.html",
 "services.html",
 "academy.html",
 "library.html",
 "certificates.html",
 "about.html",
 "contact.html",
 "compare.html",
 "404.html",
 "data/content.js",
 "data/resources.json",
 "assets/system.css",
 "assets/system.js",
 "assets/ui/cards.css",
 "assets/motion/motion.css",
 "assets/motion/motion.js",
 "assets/layout/layout.css",
 "assets/layout/layout.js",
 "assets/n/n.css",
 "assets/n/soft.css",
 "assets/n/soft-app.css",
 "assets/n/admin-nav.js",
 "assets/n/early.js",
 "assets/n/core.js",
 "assets/n/home.js",
 "assets/n/pages.js",
 "assets/n/compare.js",
 "assets/n/services-data.js",
 "assets/fonts/farhang2fa-regular.woff2",
 "assets/fonts/farhang2fa-bold.woff2",
 "assets/n/fonts/plus-jakarta-sans-latin-wght-normal.woff2",
 "assets/img/me.webp"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r).then(m => m || (r.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
