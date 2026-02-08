const CACHE_NAME = "readify-cache-v1";
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./main.css",
  "./index.js",
  "./Explorer.html",
  "./Explorer.css",
  "./Explorer.js",
  "./Tracker.html",
  "./Tracker.css",
  "./Tracker.js",
  "./Recommender.html",
  "./Recommender.css",
  "./Recommender.js",
  "./Flow.html",
  "./Flow.css",
  "./Flow.js",
  "./Feedback.html",
  "./Feedback.css",
  "./Feedback.js",
  "./books.json",
  "./logo.png",
  "./H.jpg",
  "./M.jpg",
  "./W.jpg",
  "./DM.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE)));
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
