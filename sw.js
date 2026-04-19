const CACHE_NAME = 'starline-cache-v2';
    const urlsToCache = [
        './index.html',
        './assets/images/bg.png',
        './assets/icons/app-icon.png'
    ];

    self.addEventListener('install', event => {
        event.waitUntil(
            caches.open(CACHE_NAME)
                .then(cache => {
                    console.log('PWA 缓存已开启');
                    // 使用 catch 忽略资源缺失导致的整体缓存失败问题
                    return cache.addAll(urlsToCache).catch(err => console.log('部分资源未找到，跳过缓存', err));
                })
        );
    });

    self.addEventListener('fetch', event => {
        event.respondWith(
            caches.match(event.request)
                .then(response => {
                    // 若命中缓存则直接返回缓存资源
                    if (response) return response;
                    // 否则发起网络请求
                    return fetch(event.request);
                })
        );
    });

    self.addEventListener('activate', event => {
        const cacheWhitelist = [CACHE_NAME];
        event.waitUntil(
            caches.keys().then(cacheNames => {
                return Promise.all(
                    cacheNames.map(cacheName => {
                        if (cacheWhitelist.indexOf(cacheName) === -1) {
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
        );
    });