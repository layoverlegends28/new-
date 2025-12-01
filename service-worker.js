self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("ll-pwa-v1").then((cache) => {
      return cache.addAll([".", "index.html", "app.js", "questions.json", "manifest.json"]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((resp) => {
      return resp || fetch(event.request);
    })
  );
});
