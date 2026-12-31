'use strict';

const CACHE_NAME = 'quizlab-pwa-v4.1';
const CORE_ASSETS = [
  './',
  './index.html',
  './outline11-data.js',
  './data-math.js',
  './data-physics.js',
  './data-chem.js',
  './data-study.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './qr-pay.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept cross-origin live APIs (Cloud Run pay API, FormSubmit, VietQR, Gemini)
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML & JS data files (fallback Cache with ignoreSearch for ?v=4.0 queries)
  const isJs = url.pathname.endsWith('.js');
  const isHtml = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (isHtml || isJs) {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return resp;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return isHtml ? caches.match('./index.html', { ignoreSearch: true }) : Response.error();
        }))
    );
    return;
  }

  // Cache-first for static images & icons
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return resp;
      });
    })
  );
});
