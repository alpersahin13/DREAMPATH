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

// Uzun rüyayı listede göstermek için kısaltır.
function ozetle(metin, uzunluk = 140) {
  const tek = metin.replace(/\s+/g, " ").trim();
  return tek.length > uzunluk ? tek.slice(0, uzunluk).trimEnd() + "…" : tek;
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

// Rüya evreni yerleşimi. Her tema bir yıldız; aynı rüyada birlikte geçen temalar
// birbirine çekilir, diğerleri birbirini iter. Rastgelelik yok: aynı kayıtlar hep
// aynı haritayı verir, yeni rüya eklenince evren yerinden oynamadan büyür.
// Dönen: { temalar: [{ id, x, y, sayi, r }], kenarlar: [{ a, b, w }], ruyalar: [{ id, x, y, temalar }] }

function yildizYaricapi(sayi) {
  return 6 + 3.2 * Math.sqrt(sayi);
}

// Kimlikten 0-1 arası sabit bir sayı; rüya noktalarının konumunu dağıtmak için.
function sabitSayi(metin) {
  let h = 2166136261;
  for (const harf of metin) h = Math.imul(h ^ harf.codePointAt(0), 16777619);
  return ((h >>> 0) % 10000) / 10000;
}

// Haritanın kenar uzunluğu. 15 temaya kadar 360. Daha çok temada yıldızlar birbirine
// değmesin diye alan tema sayısının kareköküyle büyür: 30 temada 510, 56 temada 700.
function evrenBoyutu(temaSayisi) {
  return Math.max(360, Math.round((360 * Math.sqrt(temaSayisi / 15)) / 10) * 10);
}

function evrenDuzeni(kayitlar, genislik = 400, yukseklik = 400) {
  const sayi = new Map();
  const kenar = new Map();
  for (const k of kayitlar) {
    const temalar = [...new Set(kayitTemalari(k))].filter((id) => TEMALAR.some((t) => t.id === id));
    for (const id of temalar) sayi.set(id, (sayi.get(id) || 0) + 1);
    for (let i = 0; i < temalar.length; i++) {
      for (let j = i + 1; j < temalar.length; j++) {
        const [a, b] = [temalar[i], temalar[j]].sort();
        kenar.set(`${a}|${b}`, (kenar.get(`${a}|${b}`) || 0) + 1);
      }
    }
  }

  const ortaX = genislik / 2;
  const ortaY = yukseklik / 2;
  const yanPay = 52;  // iki satıra bölünen yıldız adının yarısı yanlara sığsın
  const altPay = 34;  // yıldız adı alta sığsın
  const temalar = TEMALAR.map((t, sira) => ({ id: t.id, sira })).filter((t) => sayi.has(t.id)).map((t) => {
    const aci = (t.sira / TEMALAR.length) * Math.PI * 2 - Math.PI / 2;
    return {
      id: t.id,
      x: ortaX + Math.cos(aci) * genislik * 0.3,
      y: ortaY + Math.sin(aci) * yukseklik * 0.3,
      sayi: sayi.get(t.id),
      r: yildizYaricapi(sayi.get(t.id)),
    };
  });
  const kenarlar = [...kenar].map(([anahtar, w]) => {
    const [a, b] = anahtar.split("|");
    return { a, b, w };
  });

  if (temalar.length === 1) {
    temalar[0].x = ortaX;
    temalar[0].y = ortaY;
  }
  const bul = new Map(temalar.map((t) => [t.id, t]));

  for (let adim = 0; adim < 300 && temalar.length > 1; adim++) {
    const soguma = 1 - adim / 300;
    const itki = temalar.map(() => ({ x: 0, y: 0 }));
    for (let i = 0; i < temalar.length; i++) {
      for (let j = i + 1; j < temalar.length; j++) {
        const a = temalar[i];
        const b = temalar[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        if (d < 0.01) { dx = 0.01 * (j - i); dy = 0.01; d = Math.hypot(dx, dy); }
        const asgari = a.r + b.r + 46; // iki yıldız ve adları birbirine değmesin
        let f = 4200 / (d * d);
        if (d < asgari) f += (asgari - d) * 0.5;
        itki[i].x -= (dx / d) * f; itki[i].y -= (dy / d) * f;
        itki[j].x += (dx / d) * f; itki[j].y += (dy / d) * f;
      }
    }
    for (const { a, b, w } of kenarlar) {
      const ta = bul.get(a);
      const tb = bul.get(b);
      const dx = tb.x - ta.x;
      const dy = tb.y - ta.y;
      const d = Math.max(Math.hypot(dx, dy), 0.01);
      const f = (d - (ta.r + tb.r + 60)) * 0.02 * Math.min(w, 4);
      const ia = temalar.indexOf(ta);
      const ib = temalar.indexOf(tb);
      itki[ia].x += (dx / d) * f; itki[ia].y += (dy / d) * f;
      itki[ib].x -= (dx / d) * f; itki[ib].y -= (dy / d) * f;
    }
    temalar.forEach((t, i) => {
      itki[i].x += (ortaX - t.x) * 0.006;
      itki[i].y += (ortaY - t.y) * 0.006;
      const adimBoyu = Math.min(Math.hypot(itki[i].x, itki[i].y), 12) * soguma;
      const boy = Math.hypot(itki[i].x, itki[i].y) || 1;
      t.x += (itki[i].x / boy) * adimBoyu;
      t.y += (itki[i].y / boy) * adimBoyu;
      t.x = Math.min(genislik - yanPay, Math.max(yanPay, t.x));
      t.y = Math.min(yukseklik - altPay - t.r, Math.max(16 + t.r, t.y));
    });
  }

  // Tek temalı rüyalar yıldızının çevresinde döner; çok temalılar temalarının ortasında durur.
  const yorungeSirasi = new Map();
  const ruyalar = [];
  for (const k of kayitlar.slice().sort((a, b) => a.tarih.localeCompare(b.tarih))) {
    const temaIdleri = kayitTemalari(k).filter((id) => bul.has(id));
    if (temaIdleri.length === 0) continue;
    const s = sabitSayi(k.id);
    if (temaIdleri.length === 1) {
      const t = bul.get(temaIdleri[0]);
      const i = yorungeSirasi.get(t.id) || 0;
      yorungeSirasi.set(t.id, i + 1);
      const aci = i * 2.39996 + s; // altın açı: noktalar üst üste binmesin
      const uzaklik = t.r + 7 + 4 * Math.floor(i / 7);
      ruyalar.push({ id: k.id, x: t.x + Math.cos(aci) * uzaklik, y: t.y + Math.sin(aci) * uzaklik, temalar: temaIdleri });
    } else {
      const xs = temaIdleri.map((id) => bul.get(id).x);
      const ys = temaIdleri.map((id) => bul.get(id).y);
      const aci = s * Math.PI * 2;
      ruyalar.push({
        id: k.id,
        x: xs.reduce((a, b) => a + b) / xs.length + Math.cos(aci) * 9,
        y: ys.reduce((a, b) => a + b) / ys.length + Math.sin(aci) * 9,
        temalar: temaIdleri,
      });
    }
  }

  return { temalar, kenarlar, ruyalar };
}

// Sonuç ekranındaki küçük yıldız haritası: bu rüyada bulunan 1-3 tema.
// Konumlar sabit bir kalıptan gelir, temanın kimliğine göre biraz kayar;
// aynı rüya hep aynı resmi verir. İlk tema (en çok eşleşen) en büyük yıldız.
const TAKIMYILDIZ_KALIPLARI = [
  [[0.5, 0.5]],
  [[0.3, 0.38], [0.7, 0.64]],
  [[0.24, 0.32], [0.53, 0.66], [0.79, 0.38]],
];

function takimyildizDuzeni(temaIdleri, genislik = 340, yukseklik = 150) {
  const idler = [...new Set(temaIdleri)].slice(0, 3);
  if (idler.length === 0) return [];
  const kalip = TAKIMYILDIZ_KALIPLARI[idler.length - 1];
  return idler.map((id, i) => {
    const s = sabitSayi(id);
    const kayma = (s - 0.5) * 0.08;
    return {
      id,
      x: Math.round((kalip[i][0] + kayma) * genislik),
      y: Math.round((kalip[i][1] - kayma) * yukseklik),
      r: i === 0 ? 7.5 : 5.5,
    };
  });
}
