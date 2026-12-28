const CACHE_NAME = 'finance-encyclopedia-v10';
const APP_SHELL = [
  './',
  './index.html',
  './study-v4.js',
  './courses-v5.js',
  './tax.js',
  './rich-index.js',
  './market-v7.js',
  './guides-v8.js',
  './analyst-v9.js',
  './analyst-v10.js',
  './exam-v10.js',
  './reader-v8.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];
const CDN_ASSETS = [
  'https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(APP_SHELL);
      await Promise.allSettled(
        CDN_ASSETS.map(url => fetch(url, { mode: 'cors' }).then(res => {
          if (res && res.ok) return cache.put(url, res);
        }))
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith('finance-encyclopedia-') && k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Remote articles, images and sync traffic must not enter the offline cache.
  if (url.origin !== self.location.origin && !CDN_ASSETS.includes(url.href)) return;

  // Network-first for HTML pages so pushed updates arrive immediately when online, with offline cache fallback
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, clone));
        }
        return res;
      }).catch(() => caches.match(req).then(cached => cached || caches.match('./index.html')))
    );
    return;
  }

  // Stale-while-revalidate for icons, manifest, and Tailwind CDN
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
