// HAFI PWA Service Worker - Network-first strategy (auto-update)
const CACHE_NAME = 'hafi-cache-v2';
const OFFLINE_URLS = ['/', '/housing', '/restaurants'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(OFFLINE_URLS))
  );
  self.skipWaiting(); // Tuma SW nshya ihita ikora
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Network-first: shakisha kuri internet mbere, cache ni fallback iyo offline
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Bika muri cache gusa niba ari nziza (status 200)
        if (response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((c) => c || caches.match('/')))
  );
});

// Iyo SW nshya ibonye, ihita ifata control
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
