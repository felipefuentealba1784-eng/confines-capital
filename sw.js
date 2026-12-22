// Guarda la app en el celular para que abra rápido. Los datos siempre vienen de Firebase.
const V = 'confines-1.0.0-e1';
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(["./", "fb.js", "icono-180.png", "icono-192.png", "icono-512.png", "manifest.webmanifest", "plex-mono-400.woff2", "plex-mono-600.woff2", "plex-sans-400.woff2", "plex-sans-600.woff2", "plex-serif-400.woff2"])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('confines-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const pagina = e.request.mode === 'navigate' || e.request.url.endsWith('config.js'); // primero la red: así llegan las actualizaciones
  e.respondWith(pagina ? fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./'))) : caches.match(e.request).then(r => r || fetch(e.request)));
});
