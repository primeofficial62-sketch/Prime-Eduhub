const CACHE_NAME = "prime-eduhub-static-v4";
const CORE_ASSETS = ["/", "/index.html", "/auth.html", "/about.html", "/support.html", "/terms.html", "/privacy.html", "/styles.css", "/app.js", "/manifest.json", "/icon.svg"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("prime-eduhub-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      // Never cache redirects or error responses; always prefer fresh HTML.
      if (response.ok && !response.redirected && response.type === "basic") {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(async () => (await caches.match(request)) || (await caches.match("/index.html")) || new Response("You are offline. Please reconnect and try again.", {status: 503, headers: {"Content-Type":"text/plain; charset=utf-8"}})));
    return;
  }

  if (["style", "script", "image", "font"].includes(request.destination) || ["/manifest.json", "/icon.svg"].includes(url.pathname)) {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok && !response.redirected && response.type === "basic") {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    })));
  }
});
