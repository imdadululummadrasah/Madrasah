const CACHE_NAME = 'madrasa-app-v44';
const ASSETS = [
  './',
  './index.html',
  './portal.html',
  './result.html',
  './archive.html',
  './hisab.html',
  './staff.html',
  './backup.html',
  './premium-ui.css?v=44',
  './premium-ui.js?v=44',
  './hero-quran.webp',
  './slide-1.jpg',
  './slide-2.jpg',
  './slide-3.jpg',
  './slide-4.jpg',
  './icon-192.png?v=8',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS).catch(() => {})));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
