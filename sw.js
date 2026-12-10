const CACHE_NAME = 'etherea-v4';
const SHELL_ASSETS = [
    '/',
    '/index.html',
    '/trail.html',
    '/login.html',
    '/register.html',
    '/account.html',
    '/admin.html',
    '/css/etherea.css',
    '/js/etherea-auth.js',
    '/js/etherea-main.js',
    '/js/etherea-trail.js',
    '/js/etherea-cord.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_ASSETS).catch(() => null))
    );
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.pathname.startsWith('/api/') || url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(event.request)
            .then(resp => {
                const clone = resp.clone();
                caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
                return resp;
            })
            .catch(() => caches.match(event.request))
    );
});
