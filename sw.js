/* ============================================================
   NIHONGO PATH — Service Worker
   Caches the static app shell (HTML/CSS/JS/data) on first visit so
   the site keeps working offline afterward. Uses a cache-first
   strategy for same-origin static assets, falling back to network,
   and network-first for navigation so updates are picked up when
   online. Bump CACHE_VERSION whenever core files change.
   ============================================================ */
const CACHE_VERSION = "nihongo-path-v2";
const APP_SHELL = [
  "index.html","roadmap.html","lessons.html","practice.html","flashcards.html",
  "quizzes.html","ai-tutor.html","dictionary.html","games.html","dashboard.html",
  "login.html","signup.html","404.html",
  "css/base.css","css/layout.css","css/components.css",
  "js/main.js","js/auth.js","js/lessons.js","js/practice.js","js/flashcards.js",
  "js/quizzes.js","js/dashboard.js","js/ai-tutor.js","js/dictionary.js","js/games.js",
  "js/data/levels.js",
  "manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(self.location.origin)) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.status === 200){
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
