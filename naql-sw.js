// Service worker: makes the app installable and ALWAYS loads the newest page from the network.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode === 'navigate' || /\/naql\.(html|webmanifest)/.test(r.url)) {
    e.respondWith(fetch(r.url, {cache: 'no-store', credentials: 'same-origin'}).catch(() => fetch(r)));
  }
});
