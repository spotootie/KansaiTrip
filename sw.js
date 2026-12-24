const PREFIX = 'kansai-adventure-';
const VERSION = PREFIX + 'r8-how-to-use-2026-12-24';
const APP_SHELL = [
  "./js/offline.js",
  "./data/howto.js",
  "./js/tour.js",
  "./js/howto-sheet.js",
  "./offline-files.json",
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./skins.js",
  "./manifest.webmanifest",
  "./data/trip.js",
  "./data/trip-meta.js",
  "./data/place-index.js",
  "./data/location-index.js",
  "./data/food-index.js",
  "./data/budget-index.js",
  "./data/encyclopedia-index.js",
  "./data/place-facts.js",
  "./data/place-facts.json",
  "./data/trip.json",
  "./data/place-index.json",
  "./data/location-index.json",
  "./data/food-index.json",
  "./data/budget-index.json",
  "./data/encyclopedia-index.json",
  "./data/trip-schema.json",
  "./data/update-log.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./assets/kansai-adventure-home.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== VERSION).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll())
      .then(clients => clients.forEach(client => client.postMessage({ type: "KansaiAdventureOfflineReady" })))
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (!response || response.status !== 200 || response.type !== "basic") return response;
        const copy = response.clone();
        caches.open(VERSION).then(cache => cache.put(request, copy));
        return response;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
