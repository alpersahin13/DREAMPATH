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

// Rüyadaki duygu. Kullanıcı seçer, uygulama tahmin etmez. Beş kategori
// Hall/Van de Castle kodlama sisteminden: https://dreams.ucsc.edu/Coding/
const DUYGULAR = [
  { id: "ofke", ad: "Öfke" },
  { id: "kaygi", ad: "Kaygı" },
  { id: "uzuntu", ad: "Üzüntü" },
  { id: "saskinlik", ad: "Şaşkınlık" },
  { id: "mutluluk", ad: "Mutluluk" },
];

function duyguAdi(id) {
  const duygu = DUYGULAR.find((d) => d.id === id);
  return duygu ? duygu.ad : "";
}

// Yeni rüyayı en başa ekler ve listeyi döndürür; listeyi değiştirmez.
// guncellenecekId: Dream Dump'tan açılıp metni değiştirilmeden yeniden gönderilen
// rüya. O zaman yeni kayıt açılmaz, eski kaydın temaları ve duygusu güncellenir.
// Aynı metin arka arkaya gönderilirse de en üstteki kayıt güncellenir.
function dumpaKayitEkle(kayitlar, { metin, temalar, duygu = null, guncellenecekId = null }, simdi = new Date()) {
  const liste = kayitlar.slice();
  const eski = liste.findIndex((k) => k.id === guncellenecekId && k.metin === metin);
  if (eski !== -1) {
    liste[eski] = { ...liste[eski], temalar, duygu };
    return liste;
  }
  const yeni = {
    id: simdi.getTime().toString(36) + Math.random().toString(36).slice(2, 7),
    tarih: simdi.toISOString(),
    metin,
    temalar,
    duygu,
  };
  if (liste[0] && liste[0].metin === metin) liste[0] = { ...yeni, id: liste[0].id };
  else liste.unshift(yeni);
  return liste;
}
