// DreamPath eşleştirme motoru.
// Rüya metnini kelimelere ayırır, her kelimeyi js/temalar.js içindeki köklerle
// karşılaştırır ve en çok kelimesi geçen temaları döndürür.
//
// Bu dosya sayfada temalar.js'den SONRA yüklenmeli: TEMALAR ve
// SADE_MODDA_KULLANILMAYANLAR değişkenleri orada tanımlı.
//
// Kullanım:
//   eslestir("Biri beni kovalıyordu, kaçtım")
//   → [{ tema: {id: "kovalanmak", ...}, puan: 2,
//        eslesenler: [{ kelime: "kovalıyordu", bas: 5, son: 16 }, { kelime: "kaçtım", ... }] }]
//   bas/son: kelimenin metindeki yeri. Arayüz bunlarla kelimeyi vurgulayacak.

const SADE_HARF = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };

// Olumsuz çekim ekleri. Kelimenin bu eklerden birini taşıması, rüyada o şeyin
// olmadığını gösterir:
//   kovala-ma-dı, düş-me-den   → m[ae]d
//   kaç-ma-z                   → m[ae]z
//   kaç-ma-yacak, kovala-ma-yan → m[ae]y[ae]c[ae]k, m[ae]y[ae]n
//   uç-ma-mış                  → m[ae]m[ıiuü]ş
//   düş-me-se                  → m[ae]s[ae]
//   uç-mu-yor, kovala-mı-yor   → m[ıiuü]yo
// Olumlu olup "m" ile başlayan ekler bilerek dışarıda: -mış (uçmuştum), -mak (uçmak),
// -maya (kaçmaya çalıştım), -ması (düşmesi), -mamak (yakalanmamak için koştum).
// Sade modda ş harfi s olduğu için [şs] yazıldı.
const OLUMSUZ_EK = /m[ae](?:d|z|y[ae]c[ae]k|y[ae]n|m[ıiuü][şs]|s[ae])|m[ıiuü]yo/;

// Kendisi zaten "yapamamak" anlamı taşıyan kökler: kaç-amı, yetiş-em, başar-am,
// ed-eme, çık-mı. Bu köklerde olumsuzluk temanın kendisi, kelime sayılır.
const OLUMSUZ_KOK = /(?:[ae]m[aeıiuü]?|m[ıiuü])$/;

// Kökten sonra gelen kelime bunlardan biriyse ve olumsuzsa kök sayılmaz:
// "takip etmiyordu", "acele etmedim", "felç olmadım".
const YARDIMCI_FIIL = /^(?:et|ed|ol)/;

function kucult(kelime) {
  // "tr-TR" olmadan "I" harfi "i" olur, "ı" olması gerekir.
  return kelime
    .toLocaleLowerCase("tr-TR")
    .replace(/â/g, "a")
    .replace(/î/g, "i")
    .replace(/û/g, "u");
}

function sadelestir(kelime) {
  return kelime.replace(/[çğıöşü]/g, (harf) => SADE_HARF[harf]);
}

// Metni kelimelere ayırır. Her kelimenin asıl yazılışını ve metindeki yerini saklar,
// eşleştirme için de küçültülmüş (sade modda ayrıca sadeleştirilmiş) halini tutar.
// \p{L} her dildeki harfi kapsar. Rakam, noktalama ve kesme işareti ayırıcıdır:
// "Deniz'le" → "Deniz" + "le".
function kelimelereAyir(metin, sade) {
  const kelimeler = [];
  for (const m of metin.matchAll(/\p{L}+/gu)) {
    let k = kucult(m[0]);
    if (sade) k = sadelestir(k);
    kelimeler.push({ asil: m[0], k, bas: m.index, son: m.index + m[0].length });
  }
  return kelimeler;
}

// Kökler de rüya metniyle aynı işlemden geçer, yoksa "Sınav" ile "sınav" ya da
// sade modda "dusuyordum" ile "düşüyor" eşleşmez.
function cevir(ifade, sade) {
  return kelimelereAyir(ifade, sade).map((x) => x.k);
}

// Kelime, eşleştiği kökten sonra olumsuz bir ek taşıyor mu?
// Kökün son iki harfinden itibaren bakılır, çünkü bazı kökler ekin ortasında biter:
// "düşme" kökü ile "düşmedim" kelimesinde "-me-d" ekinin "me" kısmı kökün içinde.
function olumsuzMu(kelime, kok) {
  if (OLUMSUZ_KOK.test(kok)) return false;
  const kuyruk = kelime.slice(Math.max(0, kok.length - 2));
  return OLUMSUZ_EK.test(kuyruk);
}

// Kökten sonraki kelime "değil" ya da olumsuz bir yardımcı fiil mi?
function sonrakiOlumsuzMu(sonraki) {
  if (!sonraki) return false;
  const s = sadelestir(sonraki.k);
  if (s.startsWith("degil")) return true;
  return YARDIMCI_FIIL.test(s) && OLUMSUZ_EK.test(s);
}

// İfade yazımı. Son kelime devam edebilir, öncekiler birebir aynı olmalı: "geç kal".
//   "uçağ* düş"    : yıldızlı kelime de devam edebilir (uçağın düştü, uçağımız düşüyor)
//   "uçak* .. düş" : araya en fazla iki kelime girebilir (uçak birden yere düştü)
//   "bir =ayı"     : eşittir işaretli kelime birebir aynı olmalı ("bir ayıp" değil)
// cevirici: ifadenin kelimelerini metinle aynı hâle getiren fonksiyon.
function ifadeHazirla(ifade, cevirici) {
  const parcalar = [];
  let aralik = false;
  for (const ham of ifade.split(/\s+/)) {
    if (ham === "..") { aralik = true; continue; }
    parcalar.push({ k: cevirici(ham.replace(/^=|\*$/g, "")), on: ham.endsWith("*"), tam: ham.startsWith("="), aralik });
    aralik = false;
  }
  const son = parcalar[parcalar.length - 1];
  son.on = !son.tam;
  return parcalar;
}

const parcaUyar = (k, x) => (x.on ? k.startsWith(x.k) : k === x.k);

// Aralıklı ifade bir cümlenin içinde kalmalı: iki kelimenin arasında noktalama olmamalı.
const ayniCumlede = (metin, a, b) => !/[.,;:!?\n]/.test(metin.slice(a.son, b.bas));

// İfadenin metinde geçtiği yerler: her biri kelime sıralarının listesi.
function ifadeYerleri(metin, kelimeler, parcalar) {
  const yerler = [];
  for (let i = 0; i < kelimeler.length; i++) {
    if (!parcaUyar(kelimeler[i].k, parcalar[0])) continue;
    const yer = [i];
    for (const parca of parcalar.slice(1)) {
      const onceki = yer[yer.length - 1];
      let bulundu = -1;
      for (let j = onceki + 1; j <= onceki + (parca.aralik ? 3 : 1) && j < kelimeler.length; j++) {
        if (parca.aralik && !ayniCumlede(metin, kelimeler[j - 1], kelimeler[j])) break;
        if (parcaUyar(kelimeler[j].k, parca)) { bulundu = j; break; }
      }
      if (bulundu === -1) break;
      yer.push(bulundu);
    }
    if (yer.length === parcalar.length) yerler.push(yer);
  }
  return yerler;
}

// Bir temanın kök listelerini bu metnin moduna göre hazırlar. Sonuç saklanır, her rüyada
// yeniden hesaplanmaz.
const HAZIR_TEMALAR = new Map();
function temayiHazirla(tema, sade) {
  const anahtar = tema.id + (sade ? "|sade" : "");
  if (!HAZIR_TEMALAR.has(anahtar)) HAZIR_TEMALAR.set(anahtar, temaKokleri(tema, sade));
  return HAZIR_TEMALAR.get(anahtar);
}

function temaKokleri(tema, sade) {
  const cevirici = (k) => cevir(k, sade)[0];
  const kullan = (kok) => !(sade && SADE_MODDA_KULLANILMAYANLAR.includes(kok));
  return {
    kokler: tema.kokler.filter(kullan).map((k) => cevir(k, sade)[0]),
    haric: tema.haric.map((k) => cevir(k, sade)[0]),
    ifadeler: tema.ifadeler.filter(kullan).map((i) => ifadeHazirla(i, cevirici)),
    haricIfadeler: (tema.haricIfadeler || []).map((i) => ifadeHazirla(i, cevirici)),
  };
}

// Temaya ait tek kelimelik kökleri arar. Bulduğu kelimelerin sırasını "bulunan"a ekler.
function kokleriBul(kelimeler, hazir, bulunan, disarida) {
  kelimeler.forEach((w, i) => {
    if (disarida.has(i)) return;
    if (hazir.haric.some((h) => w.k.startsWith(h))) return;
    const kok = hazir.kokler.find((kk) => w.k.startsWith(kk) && !olumsuzMu(w.k, kk));
    if (!kok) return;
    if (sonrakiOlumsuzMu(kelimeler[i + 1])) return;
    bulunan.add(i);
  });
}

// Birkaç kelimelik ifadeleri arar (yazımı ifadeHazirla'da). Son kelime olumsuzsa sayılmaz.
function ifadeleriBul(metin, kelimeler, hazir, bulunan, disarida) {
  for (const ifade of hazir.ifadeler) {
    const sonKok = ifade[ifade.length - 1].k;
    for (const yer of ifadeYerleri(metin, kelimeler, ifade)) {
      const son = yer[yer.length - 1];
      if (yer.some((i) => disarida.has(i)) || olumsuzMu(kelimeler[son].k, sonKok)) continue;
      yer.forEach((i) => bulunan.add(i));
    }
  }
}

// Ana fonksiyon. Boş metinde boş liste döner, mesajı arayüz gösterir.
// Puan: rüyada bu temaya ait kaç farklı kelime geçtiği. Bir kelime hem bir köke hem
// bir ifadeye uyuyorsa bir kez sayılır. Eşit puanda TEMALAR'daki sıra korunur, yani
// araştırmada daha yaygın çıkan tema önce gelir.
function eslestir(metin, enFazla = 3) {
  if (typeof metin !== "string" || !metin.trim()) return [];

  // Metinde hiç Türkçe karakter yoksa kişi Türkçe klavye kullanmıyor olabilir.
  // O zaman kökleri de sadeleştirip karşılaştırırız.
  const sade = !/[çğıöşüÇĞİÖŞÜ]/.test(metin);
  const kelimeler = kelimelereAyir(metin, sade);

  const sonuclar = [];
  TEMALAR.forEach((tema, sira) => {
    const hazir = temayiHazirla(tema, sade);
    const bulunan = new Set();
    // "saat kaçtı", "dalga geçti" gibi sözlerin kelimeleri bu temaya sayılmaz.
    const disarida = new Set(hazir.haricIfadeler.flatMap((i) => ifadeYerleri(metin, kelimeler, i)).flat());
    kokleriBul(kelimeler, hazir, bulunan, disarida);
    ifadeleriBul(metin, kelimeler, hazir, bulunan, disarida);
    if (bulunan.size === 0) return;

    const eslesenler = [...bulunan]
      .sort((a, b) => a - b)
      .map((i) => ({ kelime: kelimeler[i].asil, bas: kelimeler[i].bas, son: kelimeler[i].son }));
    sonuclar.push({ tema, puan: bulunan.size, sira, eslesenler });
  });

  sonuclar.sort((a, b) => b.puan - a.puan || a.sira - b.sira);
  return sonuclar.slice(0, enFazla).map(({ tema, puan, eslesenler }) => ({ tema, puan, eslesenler }));
}
