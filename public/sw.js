const CACHE_VERSION = "__BUILD_ID__";
const CACHE_PREFIX = "chunl-static-";
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;
const BASE_PATH = new URL("./", self.location.href).pathname;

function isCacheable(pathname) {
    return (
        pathname.startsWith(`${BASE_PATH}assets/`) ||
        pathname.startsWith(`${BASE_PATH}home/`)
    );
}

self.addEventListener("install", (event) => {
    event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter(
                            (key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME
                        )
                        .map((key) => caches.delete(key))
                )
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    const request = event.request;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin || !isCacheable(url.pathname)) return;

    event.respondWith(
        (async () => {
            const cache = await caches.open(CACHE_NAME);
            const cached = await cache.match(request);
            if (cached) return cached;

            const response = await fetch(request);
            if (response.ok && response.type === "basic") {
                await cache.put(request, response.clone());
            }
            return response;
        })()
    );
});
