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
        "revision": "dc9567cc56b9d405435c7323ca0070fc"
    },
    {
        "url": "offline.html",
        "revision": "bba8f9aa486d2fa5efc2ba39d8bf2eb9"
    },
    {
        "url": "audio/ar/alhamdulillah.mp3",
        "revision": "d03cb9a05c927dd32388e5a0f9b07698"
    },
    {
        "url": "audio/ar/allahuakbar.mp3",
        "revision": "2a87325636ea1d4cf7474b27c8423818"
    },
    {
        "url": "audio/ar/asma_ya_hayyu.mp3",
        "revision": "f977fcea95b3c51128df671be214755a"
    },
    {
        "url": "audio/ar/asma_ya_latif.mp3",
        "revision": "bcc17b8cb2657b92ed9801b2be53a60b"
    },
    {
        "url": "audio/ar/asma_ya_razzaq.mp3",
        "revision": "fc5499a55ebb116294e059a3c5600eae"
    },
    {
        "url": "audio/ar/asma_ya_shafi.mp3",
        "revision": "3d6243ef52f5fac1206e1972b11a8383"
    },
    {
        "url": "audio/ar/astaghfirullah.mp3",
        "revision": "e3f0b34de040fc6b0bd5d596b9fe3b7f"
    },
    {
        "url": "audio/ar/ayat_kursi.mp3",
        "revision": "e15e747ca93ad85a77ad6cbe9a80c18a"
    },
    {
        "url": "audio/ar/bismillah_layadurru.mp3",
        "revision": "485e1c4fcad575ba7ce258552a458207"
    },
    {
        "url": "audio/ar/dua_afini_badani.mp3",
        "revision": "00c75554dc4c6d8422d49b3a3b65620d"
    },
    {
        "url": "audio/ar/dua_alimal_ghayb.mp3",
        "revision": "addf2a09c8cff81ff051d531993feb4a"
    },
    {
        "url": "audio/ar/dua_kufri_wal_faqr.mp3",
        "revision": "8b42267fe05cae80425e59e45dba13f2"
    },
    {
        "url": "audio/ar/dua_rizq.mp3",
        "revision": "3dd459b8ad31fc11c94a5f996a755517"
    },
    {
        "url": "audio/ar/dua_ya_hayyu_aslih.mp3",
        "revision": "bd9704f1545d4ad4f7678161238822ab"
    },
    {
        "url": "audio/ar/dua_yunus.mp3",
        "revision": "cadc533c560c441dba7b3f148e283164"
    },
    {
        "url": "audio/ar/durood_ibrahim.mp3",
        "revision": "fb906bf023cce796a6dec96cc6b693cd"
    },
    {
        "url": "audio/ar/durood_short.mp3",
        "revision": "4cc2054cf515a5fe0a448e52e83fc829"
    },
    {
        "url": "audio/ar/hasbiyallah_7.mp3",
        "revision": "1c7a88ab3a5fb8e66d71f6ff4e8fcd43"
    },
    {
        "url": "audio/ar/hasbunallah.mp3",
        "revision": "21b0747b4f692f81ad0cc7b03f019439"
    },
    {
        "url": "audio/ar/lahawla.mp3",
        "revision": "a283918c5f2e4b505916c46d86958dc7"
    },
    {
        "url": "audio/ar/lailahaillallah.mp3",
        "revision": "bd69f53e2d45f19bafbae445e1b5844e"
    },
    {
        "url": "audio/ar/raditu_billah.mp3",
        "revision": "716cfaf9e2f9f7ea712f01345478fe11"
    },
    {
        "url": "audio/ar/salah_salam.mp3",
        "revision": "e440e65c344710b2d05cd72f72406469"
    },
    {
        "url": "audio/ar/sayyidul_istighfar.mp3",
        "revision": "31fe3b04da8cc561f17df71dafa1e497"
    },
    {
        "url": "audio/ar/shaam_afiyah.mp3",
        "revision": "3dcc810a1fde440b2a7ee7a2ec411243"
    },
    {
        "url": "audio/ar/shaam_amsayna.mp3",
        "revision": "06cd336167ec4df1369d5638a660e51b"
    },
    {
        "url": "audio/ar/shaam_bika_amsayna.mp3",
        "revision": "8a6c92af09706e88b68827e8f8f6b4b2"
    },
    {
        "url": "audio/ar/shaam_kalimat.mp3",
        "revision": "277d279e3657c023e5925cdd6b108f4a"
    },
    {
        "url": "audio/ar/shaam_nimah.mp3",
        "revision": "ac80849a8a8cca52b3fd3c4059a02e8c"
    },
    {
        "url": "audio/ar/shaam_ushhiduka.mp3",
        "revision": "a07fbcd9dace70bafb493bb72332e5a6"
    },
    {
        "url": "audio/ar/sleep_dua.mp3",
        "revision": "a41266bfbc4180bd852a36cef7c4cc4c"
    },
    {
        "url": "audio/ar/subah_asbahna.mp3",
        "revision": "474ccf9f4060659f56f3e2d6ce3b5567"
    },
    {
        "url": "audio/ar/subah_bika_asbahna.mp3",
        "revision": "b21bc0bf8f13ee9a2f883e1d61bfa221"
    },
    {
        "url": "audio/ar/subah_fathahu.mp3",
        "revision": "66add9186c6d67e3ae73b9882890ae38"
    },
    {
        "url": "audio/ar/subah_nimah.mp3",
        "revision": "14c38517d0d4c1a5ba040057a9d9a04c"
    },
    {
        "url": "audio/ar/subah_ushhiduka.mp3",
        "revision": "22431051dc40fa8c00a6585c76c4627e"
    },
    {
        "url": "audio/ar/subhanallah.mp3",
        "revision": "f7b610af795b5e6aa32b0431e1c0b63f"
    },
    {
        "url": "audio/ar/subhanallah_adada.mp3",
        "revision": "9b4f4595e9d27d8070eda57943f976a1"
    },
    {
        "url": "audio/ar/subhanallah_bihamdihi.mp3",
        "revision": "be0f3b15fb9168c8b911eff5af76504f"
    },
    {
        "url": "audio/ar/surah_falaq.mp3",
        "revision": "14323602c51a1a401dc7fc6e7ccb88be"
    },
    {
        "url": "audio/ar/surah_ikhlas.mp3",
        "revision": "d5ed5d83c575d5ef3b4bb13e4b37655f"
    },
    {
        "url": "audio/ar/surah_nas.mp3",
        "revision": "59dd9e44c13d2da639c3eade34e51d03"
    },
    {
        "url": "audio/ar/wake_dua.mp3",
        "revision": "6f90061d462488a85ff984e69e0ec33b"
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
