// Uygulamanın dosyalarını telefonda saklar; internet yokken de açılsın diye.
// Önce ağdan dener, olmazsa saklanan kopyayı verir. Böylece yeni sürüm hemen gelir.
// Kapak resimleri ve Dreamscape çizimleri başka sitelerden geldiği için saklanmaz;
// internetsizken görünmezler.
const SURUM = "dreampath-v19";
const DOSYALAR = [
  "./",
  "index.html",
  "style.css",
  "js/dil.js",
  "js/temalar.js",
  "js/temalar-en.js",
  "js/anlatim.js",
  "js/gercek-kelimeler.js",
  "js/eslestir.js",
  "js/eslestir-en.js",
  "js/anlam.js",
  "js/anlam-agirlik.json",
  "js/oneriler.js",
  "js/oneriler-en.js",
  "js/veri.js",
  "js/takvim.js",
  "js/ses.js",
  "js/evren.js",
  "js/dreamscape.js",
  "js/ruyana-ozel.js",
  "js/kelimeler.js",
  "js/bulut.js",
  "js/app.js",
  "manifest.webmanifest",
  "icons/ikon.svg",
  "icons/ikon-192.png",
  "icons/ikon-512.png",
  "icons/apple-touch-icon.png",
  "fonts/nunito-latin.woff2",
  "fonts/nunito-latin-ext.woff2",
];

self.addEventListener("install", (olay) => {
  olay.waitUntil(caches.open(SURUM).then((depo) => depo.addAll(DOSYALAR)));
  self.skipWaiting();
});

self.addEventListener("activate", (olay) => {
  olay.waitUntil(
    caches.keys()
      // Sadece kendi eski sürümlerini siler. Anlam modelinin 118 MB'lık önbelleği kalmalı.
      .then((adlar) => Promise.all(adlar.filter((ad) => ad.startsWith("dreampath-v") && ad !== SURUM).map((ad) => caches.delete(ad))))
      .then(() => self.clients.claim())
  );
});

// Anlam modelini çalıştıran kitaplık (js/anlam.js). Adresinde sürümü yazıyor, dosya değişmez;
// bu yüzden önce saklanan kopya verilir. Modeli ve wasm dosyalarını kitaplık kendi saklıyor.
const KITAPLIK_DEPOSU = "dreampath-anlam";
const KITAPLIK_ADRESI = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@";

async function kitaplikVer(istek) {
  const depo = await caches.open(KITAPLIK_DEPOSU);
  const saklanan = await depo.match(istek.url);
  if (saklanan) return saklanan;
  const yanit = await fetch(istek);
  if (yanit.ok) await depo.put(istek.url, yanit.clone());
  return yanit;
}

self.addEventListener("fetch", (olay) => {
  const istek = olay.request;
  if (istek.method === "GET" && istek.url.startsWith(KITAPLIK_ADRESI)) {
    olay.respondWith(kitaplikVer(istek));
    return;
  }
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
