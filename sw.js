importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-sw.js');

if (workbox) {
    workbox.core.clientsClaim();

    self.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
      }
    });

    workbox.precaching.precacheAndRoute([
    {
        "url": "icon-72.png",
        "revision": "a8cbba218009fbe2157d70432a992a74"
    },
    {
        "url": "icon-96.png",
        "revision": "efa8769cbf2982fcea5475a5520f1750"
    },
    {
        "url": "icon-128.png",
        "revision": "5aa4ed44445eb6d3b32f64bd688d0271"
    },
    {
        "url": "icon-144.png",
        "revision": "5291001cdec4ede427d7b4b2abdcb2f6"
    },
    {
        "url": "icon-152.png",
        "revision": "515bbac0360c8987410dc108c6476b91"
    },
    {
        "url": "icon-192.png",
        "revision": "282f0ebc9475a145f4900b04f49f390d"
    },
    {
        "url": "icon-384.png",
        "revision": "31a12be11cad808809fd28eab6dbd598"
    },
    {
        "url": "icon-512.png",
        "revision": "7015a3f888f208fa3a7bcd8e931855b6"
    },
    {
        "url": "favicon.ico",
        "revision": "0834349f2a701caf128ca38c944b05a3"
    },
    {
        "url": "pwa-register.js",
        "revision": "9400398bce06d992d42b5281734d1b3b"
    },
    {
        "url": "index.html",
        "revision": "2af1950d0f095a1bc5546ef825c2f4ba"
    },
    {
        "url": "offline.html",
        "revision": "bba8f9aa486d2fa5efc2ba39d8bf2eb9"
    },
    {
        "url": "manifest.json",
        "revision": "5777a75296866cd1fac7f51c69466f86"
    }
]);

    workbox.routing.registerRoute(
        ({url}) => url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com',
        new workbox.strategies.CacheFirst({
            cacheName: 'google-fonts-cache',
            plugins: [
                new workbox.cacheableResponse.CacheableResponsePlugin({ statuses: [0, 200] }),
                new workbox.expiration.ExpirationPlugin({ maxEntries: 40, maxAgeSeconds: 365 * 24 * 60 * 60 })
            ]
        })
    );

    workbox.routing.registerRoute(
        ({url}) => url.origin === 'https://cdn.islamic.network',
        new workbox.strategies.CacheFirst({
            cacheName: 'qari-audio-cache',
            plugins: [
                new workbox.cacheableResponse.CacheableResponsePlugin({ statuses: [0, 200] }),
                new workbox.expiration.ExpirationPlugin({ maxEntries: 100, maxAgeSeconds: 365 * 24 * 60 * 60 })
            ]
        })
    );

    workbox.routing.registerRoute(
        ({request, url}) =>
            request.destination === 'style' ||
            request.destination === 'script' ||
            url.origin === 'https://cdn.tailwindcss.com' ||
            url.origin === 'https://cdn.jsdelivr.net' ||
            url.origin === 'https://unpkg.com',
        new workbox.strategies.StaleWhileRevalidate({
            cacheName: 'asset-cache',
            plugins: [
                new workbox.cacheableResponse.CacheableResponsePlugin({ statuses: [0, 200] })
            ]
        })
    );

    workbox.routing.registerRoute(
        ({request}) => request.destination === 'image',
        new workbox.strategies.CacheFirst({
            cacheName: 'image-cache',
            plugins: [
                new workbox.cacheableResponse.CacheableResponsePlugin({ statuses: [0, 200] }),
                new workbox.expiration.ExpirationPlugin({ maxEntries: 60, maxAgeSeconds: 30 * 24 * 60 * 60 })
            ]
        })
    );

    workbox.routing.setCatchHandler(async ({event}) => {
        if (event.request.destination === 'document') {
            return (await caches.match('offline.html')) || Response.error();
        }
        return Response.error();
    });
}
