/* BG27 Last Chance offline cache. Bump VERSION when files change. */
const VERSION = 'bg27-v11';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  "fonts/plus-jakarta-sans-latin-400-normal.woff2",
  "fonts/plus-jakarta-sans-latin-500-normal.woff2",
  "fonts/plus-jakarta-sans-latin-600-normal.woff2",
  "fonts/plus-jakarta-sans-latin-700-normal.woff2",
  "fonts/sora-latin-600-normal.woff2",
  "fonts/sora-latin-700-normal.woff2",
  "fonts/sora-latin-800-normal.woff2",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "img/board.jpg",
  "img/sets.jpg",
  "img/rivals.jpg",
  "img/shield.jpg",
  "img/target.jpg",
  "img/threat.jpg",
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Network first so updates show up; fall back to the cached game when offline.
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return r;
    }).catch(() => caches.match('index.html').then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
