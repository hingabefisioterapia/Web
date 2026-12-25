importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js"); // Avisos (OneSignal). Va primero.
// Hingabe app: solo gestiona peticiones de /app/. Todo lo demás pasa sin tocar.
const CACHE = 'hingabe-app-v16';
const ARCHIVOS = [
  '/app/',
  '/app/manifest.webmanifest',
  '/app/logo-horizontal.svg',
  '/app/qr.svg',
  '/app/icons/icon-192-v3.png',
  '/app/icons/apple-touch-icon-180-v3.png',
  '/app/fonts/dm-sans-latin-400-normal.woff2',
  '/app/fonts/dm-sans-latin-600-normal.woff2',
  '/app/fonts/dm-sans-latin-700-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('hingabe-app-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith('/app/')) return;

  if (e.request.mode === 'navigate') {
    // Red primero (siempre la versión al día); sin conexión, la copia guardada
    e.respondWith(
      fetch(e.request)
        .then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put('/app/', c)); return r; })
        .catch(() => caches.match('/app/'))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
