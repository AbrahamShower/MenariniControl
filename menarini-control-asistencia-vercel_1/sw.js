// Service worker mínimo: permite instalar la web como app. No guarda nada en caché,
// así cada visita carga siempre la última versión publicada.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
