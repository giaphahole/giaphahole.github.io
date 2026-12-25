const CACHE_NAME = 'gia-pha-ho-le-v4';
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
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
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // Không bao giờ cache Supabase API, Realtime hoặc Serverless API (/api/*)
  if (
    url.hostname.includes('supabase') ||
    url.hostname.includes('supabase.in') ||
    (url.origin === self.location.origin && url.pathname.startsWith('/api/'))
  ) {
    return;
  }

  // HTML điều hướng & manifest: Ưu tiên mạng (network-first) để điện thoại nhận bản mới ngay,
  // mất mạng mới rơi về cache offline.
  if (
    request.mode === 'navigate' ||
    (url.origin === self.location.origin &&
      (url.pathname === '/' ||
        url.pathname === '/index.html' ||
        url.pathname === '/manifest.json'))
  ) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return res;
        })
        .catch(() => caches.match(request).then((m) => m || caches.match('/index.html')))
    );
    return;
  }

  // Các gói tĩnh cùng domain:
  // - /assets/* có mã hash của Vite -> cache-first siêu nhanh, không bao giờ cũ.
  // - Tài nguyên khác (ảnh/font/mẫu) -> network-first có fallback cache để không kẹt bản cũ.
  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith('/assets/')) {
      event.respondWith(
        caches.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request).then((res) => {
            if (res && res.ok) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
            }
            return res;
          });
        })
      );
      return;
    }

    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }
});
