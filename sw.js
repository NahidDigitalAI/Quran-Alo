const STATIC_CACHE = 'quran-alo-static-v50';
const API_CACHE = 'quran-alo-api-v2';
const PDF_CACHE = 'quran-alo-offline-pdfs-v1';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './surah-pdfs.json',
  './favicon.ico',
  './icons/favicon-32x32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

const EXTERNAL_PRECACHE = [
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(async (cache) => {
      await cache.addAll(APP_SHELL);
      await Promise.allSettled(
        EXTERNAL_PRECACHE.map((extUrl) =>
          fetch(extUrl, { mode: 'cors' })
            .then((res) => {
              if (res && res.ok) return cache.put(extUrl, res);
            })
            .catch(() => {})
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== STATIC_CACHE && key !== API_CACHE && key !== PDF_CACHE)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (
    request.method !== 'GET' ||
    request.headers.has('range') ||
    url.hostname.includes('mp3quran.net')
  ) {
    return;
  }

  // Offline-saved PDFs: Cache-First so saved notes work without internet
  if (url.pathname.toLowerCase().endsWith('.pdf')) {
    event.respondWith(
      caches.open(PDF_CACHE).then((cache) =>
        cache.match(request).then((cachedPdf) => {
          if (cachedPdf) return cachedPdf;
          return fetch(request).catch(() => new Response('', { status: 503, statusText: 'Offline PDF' }));
        })
      )
    );
    return;
  }

  // Navigation requests: Network-First with guaranteed offline index.html fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put('./index.html', clone));
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // Quran & Prayer API responses: Network-First with cached fallback
  if (url.hostname.includes('api.alquran.cloud') || url.hostname.includes('api.aladhan.com') || url.hostname.includes('cdn.jsdelivr.net')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(API_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then(
            (cached) =>
              cached ||
              new Response(JSON.stringify({ code: 503, offline: true, data: null }), {
                headers: { 'Content-Type': 'application/json' }
              })
          )
        )
    );
    return;
  }

  // Fonts, Tailwind CDN, Icons & App Assets: Stale-While-Revalidate + resilient fallback
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const networkFetch = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
            const clone = networkResponse.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || networkFetch;
    })
  );
});
