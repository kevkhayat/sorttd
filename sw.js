const CACHE = 'sorttd-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './Sorttd_Logo_Final_2x.png',
  './sorttd_complete.m4a',
  './sorttd_complete.mp3',
  './sorttd_complete.ogg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
});
