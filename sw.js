const CACHE_NAME = 'hoyocodes-cache-v10';
const ASSETS_TO_CACHE = [
  '/Hoyocodes/',
  '/Hoyocodes/index.html',
  '/Hoyocodes/icons/icon.png',
  '/Hoyocodes/icons/icon-192.png',
  '/Hoyocodes/icons/icon2.png',
  '/Hoyocodes/assets/primogem.png',
  '/Hoyocodes/assets/stellarjade.png',
  '/Hoyocodes/assets/polychrome.png',
  '/Hoyocodes/assets/crystal.png',
  '/Hoyocodes/assets/schip.png',
  '/Hoyocodes/assets/lucasprout.png',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// Install event: Cache the core UI assets
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(ASSETS_TO_CACHE);
      })
  );
});

// Activate event: Clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch event: Serve from cache, but always fetch fresh codes from the API
self.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);

  // Do not cache the ennead.cc API calls
  if (requestUrl.hostname === 'api.ennead.cc') {
    return; // Let the browser handle it normally over the network
  }

  // Use network-first for HTML navigations so updates propagate promptly
  if (event.request.mode === 'navigate' || requestUrl.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // For everything else, try the cache first, then fall back to network
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});
