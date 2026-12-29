const CACHE_NAME = "hiroshima-guide-dojo-v6";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./app.js",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  const newsCacheKey = new URL("./news.json", self.registration.scope).href;

  // news.json（ローカル・raw.githubusercontent.com 含む）は常にネットワーク優先。
  // クエリなしの固定キーに保存し、オフライン時でも最新キャッシュを確実に返す。
  if (url.pathname.endsWith("/news.json") || url.pathname === "/news.json") {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(newsCacheKey, clone).catch(() => {}));
          }
          return res;
        })
        .catch(() => caches.match(newsCacheKey))
    );
    return;
  }

  // 同一オリジンの静的ファイルのみネットワーク優先・オフライン時キャッシュ
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
