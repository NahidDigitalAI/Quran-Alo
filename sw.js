/* Quran Alo Service Worker — release 86
 * Bump STATIC_CACHE when publishing a new app shell so installed users receive updates.
 */
const STATIC_CACHE = 'quran-alo-static-v86';
const USER_LIBRARY_CACHE = 'quran-alo-user-library-v86';
const API_CACHE = 'quran-alo-api-v2';
const PREVIOUS_USER_LIBRARY_CACHES = ['quran-alo-user-library-v83','quran-alo-user-library-v82','quran-alo-user-library-v81','quran-alo-user-library-v80','quran-alo-user-library-v79','quran-alo-user-library-v78'];
const PDF_CACHE = 'quran-alo-offline-pdfs-v1';

const APP_SHELL = [
  './',
  './index.html',
  './all-inline.js',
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
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    // Keep app-shell files together; a missing asset must not silently leave a partial install.
    await cache.addAll(APP_SHELL);
    await Promise.allSettled(EXTERNAL_PRECACHE.map(async (url) => {
      const response = await fetch(url, { mode: 'cors' });
      if (response && response.ok) await cache.put(url, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Migrate saved offline resources from the two previous releases before cleanup.
    for (const legacyUserCache of [...PREVIOUS_USER_LIBRARY_CACHES, 'quran-alo-user-library-v77']) {
      if (!keys.includes(legacyUserCache)) continue;
      const oldCache = await caches.open(legacyUserCache);
      const newCache = await caches.open(USER_LIBRARY_CACHE);
      for (const request of await oldCache.keys()) {
        if (!(await newCache.match(request))) {
          const response = await oldCache.match(request);
          if (response) await newCache.put(request, response);
        }
      }
      await caches.delete(legacyUserCache);
    }
    const keep = new Set([STATIC_CACHE, API_CACHE, PDF_CACHE, USER_LIBRARY_CACHE]);
    await Promise.all(keys.filter((key) => key.startsWith('quran-alo-') && !keep.has(key)).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;

  const url = new URL(request.url);
  if (url.hostname.includes('mp3quran.net')) return;

  // Offline PDFs are kept in their own cache and are never removed during app-shell upgrades.
  if (url.pathname.toLowerCase().endsWith('.pdf')) {
    event.respondWith((async () => {
      const cache = await caches.open(PDF_CACHE);
      const saved = await cache.match(request);
      if (saved) return saved;
      try { return await fetch(request); }
      catch { return new Response('', { status: 503, statusText: 'Offline PDF' }); }
    })());
    return;
  }

  // Always try the live page first, then fall back to the cached app shell while offline.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.status === 200) {
          const cache = await caches.open(STATIC_CACHE);
          await cache.put('./index.html', response.clone());
        }
        return response;
      } catch {
        const cache = await caches.open(STATIC_CACHE);
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }

  // Quran and prayer APIs: network-first with cached response fallback.
  if (url.hostname.includes('api.alquran.cloud') || url.hostname.includes('api.aladhan.com') || url.hostname.includes('cdn.jsdelivr.net') || url.hostname.includes('quranenc.com') || url.hostname.includes('hadeethenc.com') || url.hostname.includes('api3.islamhouse.com')) {
    event.respondWith((async () => {
      const cache = await caches.open(API_CACHE);
      try {
        const response = await fetch(request);
        if (response && response.status === 200) await cache.put(request, response.clone());
        return response;
      } catch {
        return (await cache.match(request)) || new Response(JSON.stringify({ code: 503, offline: true, data: null }), {
          status: 503, headers: { 'Content-Type': 'application/json' }
        });
      }
    })());
    return;
  }

  // Static assets: stale-while-revalidate.
  event.respondWith((async () => {
    const cache = await caches.open(STATIC_CACHE);
    const cached = await cache.match(request);
    const network = fetch(request).then(async (response) => {
      if (response && (response.status === 200 || response.type === 'opaque')) await cache.put(request, response.clone());
      return response;
    }).catch(() => cached);
    return cached || (await network) || Response.error();
  })());
});
