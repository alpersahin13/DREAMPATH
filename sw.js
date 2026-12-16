// Uygulamanın dosyalarını telefonda saklar; internet yokken de açılsın diye.
// Önce ağdan dener, olmazsa saklanan kopyayı verir. Böylece yeni sürüm hemen gelir.
// Kapak resimleri ve Dreamscape çizimleri başka sitelerden geldiği için saklanmaz;
// internetsizken görünmezler.
const SURUM = "dreampath-v10";
const DOSYALAR = [
  "./",
  "index.html",
  "style.css",
  "js/temalar.js",
  "js/eslestir.js",
  "js/oneriler.js",
  "js/veri.js",
  "js/takvim.js",
  "js/ses.js",
  "js/evren.js",
  "js/dreamscape.js",
  "js/bulut.js",
  "js/app.js",
  "manifest.webmanifest",
  "icons/ikon.svg",
  "icons/ikon-192.png",
  "icons/ikon-512.png",
  "icons/apple-touch-icon.png",
  "fonts/cormorant-garamond-latin.woff2",
  "fonts/cormorant-garamond-latin-ext.woff2",
  "fonts/cormorant-garamond-italic-latin.woff2",
  "fonts/cormorant-garamond-italic-latin-ext.woff2",
  "fonts/source-sans-3-latin.woff2",
  "fonts/source-sans-3-latin-ext.woff2",
];

self.addEventListener("install", (olay) => {
  olay.waitUntil(caches.open(SURUM).then((depo) => depo.addAll(DOSYALAR)));
  self.skipWaiting();
});

self.addEventListener("activate", (olay) => {
  olay.waitUntil(
    caches.keys()
      .then((adlar) => Promise.all(adlar.filter((ad) => ad !== SURUM).map((ad) => caches.delete(ad))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (olay) => {
  const istek = olay.request;
  // Mesaj gönderme (POST) ve başka sitelerden gelen kapaklar olduğu gibi geçer.
  if (istek.method !== "GET" || new URL(istek.url).origin !== self.location.origin) return;

  olay.respondWith(
    fetch(istek)
      .then((yanit) => {
        if (yanit.ok) {
          const kopya = yanit.clone();
          caches.open(SURUM).then((depo) => depo.put(istek, kopya));
        }
        return yanit;
      })
      .catch(async () => {
        const saklanan = await caches.match(istek, { ignoreSearch: true });
        if (saklanan) return saklanan;
        if (istek.mode === "navigate") return caches.match("index.html");
        return Response.error();
      })
  );
});
