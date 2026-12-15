// DreamPath verisi: tarayıcıda saklanan kayıtlar ve onları işleyen saf fonksiyonlar.
// Buradaki fonksiyonlar sayfaya dokunmaz, bu yüzden test/veri.test.mjs onları
// tarayıcı olmadan deneyebiliyor.
//
// localStorage gizli sekmede ya da kapalıyken hata verebilir. O zaman kaydetmeden
// devam ediliyor; uygulama yine çalışır, sadece sayfa yenilenince kayıtlar gider.

const ANAHTARLAR = {
  taslak: "dreampath:ruya",
  dump: "dreampath:dump",
};
const DUMP_EN_FAZLA = 100;

function jsonOku(anahtar) {
  try { return JSON.parse(localStorage.getItem(anahtar) || "null"); } catch { return null; }
}

function jsonYaz(anahtar, deger, bosMu) {
  try {
    if (bosMu) localStorage.removeItem(anahtar);
    else localStorage.setItem(anahtar, JSON.stringify(deger));
  } catch { /* kaydedilemedi, sorun değil */ }
}

// Tarayıcıdan okunan kayıt bozuk ya da elle değiştirilmiş olabilir.
// Kimliği, metni ve tarihi olmayan kayıtlar atlanıyor.
function dumpKaydiGecerli(k) {
  return Boolean(k) && typeof k.id === "string" && typeof k.metin === "string" &&
    typeof k.tarih === "string" && !Number.isNaN(new Date(k.tarih).getTime());
}

const DEPO = {
  taslakOku() {
    try { return localStorage.getItem(ANAHTARLAR.taslak) || ""; } catch { return ""; }
  },
  taslakYaz(metin) {
    try {
      if (metin) localStorage.setItem(ANAHTARLAR.taslak, metin);
      else localStorage.removeItem(ANAHTARLAR.taslak);
    } catch { /* kaydedilemedi, sorun değil */ }
  },
  // En yeni rüya başta.
  dumpOku() {
    const veri = jsonOku(ANAHTARLAR.dump);
    return Array.isArray(veri) ? veri.filter(dumpKaydiGecerli) : [];
  },
  dumpYaz(kayitlar) {
    jsonYaz(ANAHTARLAR.dump, kayitlar.slice(0, DUMP_EN_FAZLA), kayitlar.length === 0);
  },
};

// Bir tarihin, kullanıcının saatine göre hangi güne düştüğü: "2026-12-16".
// toISOString kullanılmıyor; o UTC'ye çevirir ve gece yarısına yakın rüyalar
// bir önceki güne kayar.
function gunAnahtari(tarih) {
  const t = tarih instanceof Date ? tarih : new Date(tarih);
  const ay = String(t.getMonth() + 1).padStart(2, "0");
  const gun = String(t.getDate()).padStart(2, "0");
  return `${t.getFullYear()}-${ay}-${gun}`;
}

function kayitTemalari(kayit) {
  return Array.isArray(kayit.temalar) ? kayit.temalar.filter((id) => typeof id === "string") : [];
}
