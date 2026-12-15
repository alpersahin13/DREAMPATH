// DreamPath verisi: tarayıcıda saklanan kayıtlar ve onları işleyen saf fonksiyonlar.
// Buradaki fonksiyonlar sayfaya dokunmaz, bu yüzden test/veri.test.mjs onları
// tarayıcı olmadan deneyebiliyor.
//
// localStorage gizli sekmede ya da kapalıyken hata verebilir. O zaman kaydetmeden
// devam ediliyor; uygulama yine çalışır, sadece sayfa yenilenince kayıtlar gider.

const ANAHTARLAR = {
  taslak: "dreampath:ruya",
  dump: "dreampath:dump",
  klasor: "dreampath:klasor",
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
  // Klasöre eklenen eserler: [{ anahtar, tarih }], en yeni başta.
  klasorOku() {
    const veri = jsonOku(ANAHTARLAR.klasor);
    return Array.isArray(veri)
      ? veri.filter((k) => k && typeof k.anahtar === "string" && typeof k.tarih === "string")
      : [];
  },
  klasorYaz(liste) {
    jsonYaz(ANAHTARLAR.klasor, liste, liste.length === 0);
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

// Dream Dump filtresi. bas ve son "2026-12-01" biçiminde günler, ikisi de dahil.
// tema ve duygu: "" hepsi, YOK seçilmemiş/bulunamamış olanlar, yoksa bir kimlik.
const YOK = "__yok";

function dumpFiltrele(kayitlar, { bas = "", son = "", tema = "", duygu = "" } = {}) {
  return kayitlar.filter((k) => {
    const gun = gunAnahtari(k.tarih);
    if (bas && gun < bas) return false;
    if (son && gun > son) return false;
    const temalar = kayitTemalari(k);
    if (tema === YOK && temalar.length > 0) return false;
    if (tema && tema !== YOK && !temalar.includes(tema)) return false;
    if (duygu === YOK && duyguAdi(k.duygu)) return false;
    if (duygu && duygu !== YOK && k.duygu !== duygu) return false;
    return true;
  });
}

// Her temanın ve duygunun kaç rüyada geçtiği. Filtre listelerinde sayı göstermek için.
function sayimlar(kayitlar) {
  const tema = new Map();
  const duygu = new Map();
  for (const k of kayitlar) {
    const temalar = kayitTemalari(k);
    for (const id of temalar.length ? temalar : [YOK]) tema.set(id, (tema.get(id) || 0) + 1);
    const d = duyguAdi(k.duygu) ? k.duygu : YOK;
    duygu.set(d, (duygu.get(d) || 0) + 1);
  }
  return { tema, duygu };
}

// Takvim: her gün kaç rüya kaydedilmiş. Anahtar gunAnahtari() biçiminde.
function gunlukSayilar(kayitlar) {
  const sayilar = new Map();
  for (const k of kayitlar) {
    const gun = gunAnahtari(k.tarih);
    sayilar.set(gun, (sayilar.get(gun) || 0) + 1);
  }
  return sayilar;
}

// Bir ayın takvim ızgarası, haftalar pazartesiden başlar. ay: 0 = ocak.
// Ayın dışında kalan kutular null.
function ayIzgarasi(yil, ay) {
  const ilk = new Date(yil, ay, 1);
  const gunSayisi = new Date(yil, ay + 1, 0).getDate();
  const bosluk = (ilk.getDay() + 6) % 7; // pazar 0 geliyor, pazartesiyi 0 yap
  const kutular = Array(bosluk).fill(null);
  for (let g = 1; g <= gunSayisi; g++) kutular.push(gunAnahtari(new Date(yil, ay, g)));
  while (kutular.length % 7) kutular.push(null);
  const haftalar = [];
  for (let i = 0; i < kutular.length; i += 7) haftalar.push(kutular.slice(i, i + 7));
  return haftalar;
}

// En çok geçen kimlik. Eşitlikte sira listesinde önce gelen kazanır, böylece
// sonuç her seferinde aynı çıkar.
function enSik(sayac, sira) {
  let en = null;
  for (const id of sira) {
    const sayi = sayac.get(id) || 0;
    if (sayi > 0 && (!en || sayi > en.sayi)) en = { id, sayi };
  }
  return en;
}

// Son kacAy ayın özeti, eskiden yeniye: kaç rüya, kaç farklı gün, en sık tema ve duygu.
function aylikOzet(kayitlar, sonTarih = new Date(), kacAy = 6) {
  const aylar = [];
  for (let i = kacAy - 1; i >= 0; i--) {
    const t = new Date(sonTarih.getFullYear(), sonTarih.getMonth() - i, 1);
    aylar.push({ yil: t.getFullYear(), ay: t.getMonth() });
  }
  return aylar.map(({ yil, ay }) => {
    const onEk = `${yil}-${String(ay + 1).padStart(2, "0")}-`;
    const buAy = kayitlar.filter((k) => gunAnahtari(k.tarih).startsWith(onEk));
    const { tema, duygu } = sayimlar(buAy);
    return {
      yil,
      ay,
      sayi: buAy.length,
      gunSayisi: gunlukSayilar(buAy).size,
      enSikTema: enSik(tema, TEMALAR.map((t) => t.id)),
      enSikDuygu: enSik(duygu, DUYGULAR.map((d) => d.id)),
    };
  });
}

// Klasör. Eser, türü, adı ve sahibiyle tanınıyor. Klasörde sadece bu anahtar duruyor;
// kapak ve yıl gibi bilgiler her seferinde ONERILER'den okunuyor.
function eserAnahtari(tur, eser) {
  return `${tur}|${eser.ad}|${eser.kim}`;
}

// Anahtardan eseri ve hangi temanın önerisi olduğunu bulur. Bulamazsa null.
function eserBul(anahtar) {
  for (const [temaId, oneriler] of Object.entries(ONERILER)) {
    for (const [tur, liste] of Object.entries(oneriler)) {
      const eser = liste.find((e) => eserAnahtari(tur, e) === anahtar);
      if (eser) return { tur, eser, temaId };
    }
  }
  return null;
}

// Eser klasördeyse çıkarır, değilse en başa ekler. Yeni listeyi döndürür.
function klasordeDegistir(liste, anahtar, simdi = new Date()) {
  if (liste.some((k) => k.anahtar === anahtar)) return liste.filter((k) => k.anahtar !== anahtar);
  return [{ anahtar, tarih: simdi.toISOString() }, ...liste];
}
