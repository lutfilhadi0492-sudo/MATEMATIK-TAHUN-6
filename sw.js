const CACHE_NAME = "math-thn6-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./visuals.js",
  "./chapters.js",
  "./game.js",
  "./manifest.json",
 "./icon-512.png.jpg"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
