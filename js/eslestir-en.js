// İngilizce yazılan rüyalar için eşleştirme. js/eslestir.js ile aynı sonucu döndürür:
// [{ tema, puan, eslesenler: [{ kelime, bas, son }] }]. Temalar yine TEMALAR'daki nesneler;
// İngilizce kökler js/temalar-en.js'teki TEMALAR_EN'de.
//
// Bu dosya temalar.js, temalar-en.js ve eslestir.js'ten SONRA yüklenmeli.

// Kesme işareti ayırıcı: "couldn't" → "couldn" + "t". Kökler de aynı işlemden geçer.
function ingilizceKelimeler(metin) {
  const kelimeler = [];
  for (const m of metin.matchAll(/\p{L}+/gu)) {
    kelimeler.push({ asil: m[0], k: m[0].toLocaleLowerCase("en"), bas: m.index, son: m.index + m[0].length });
  }
  return kelimeler;
}

const EN_OLUMSUZ = new Set(["not", "never", "no", "cannot", "without", "nor"]);
const EN_OLUMSUZ_YARDIMCI = new Set(["didn", "don", "doesn", "wasn", "weren", "isn", "aren", "can", "couldn",
  "won", "wouldn", "shouldn", "hadn", "haven", "hasn"]);

// Kelimeden önceki üç kelimede bir olumsuzluk var mı? "I didn't fly", "I never fell".
function ingilizceOlumsuzMu(kelimeler, i) {
  for (let j = i - 1; j >= Math.max(0, i - 3); j--) {
    const k = kelimeler[j].k;
    if (EN_OLUMSUZ.has(k)) return true;
    if (k === "t" && j > 0 && EN_OLUMSUZ_YARDIMCI.has(kelimeler[j - 1].k)) return true;
  }
  return false;
}

// "=bear" sadece "bear" kelimesinin kendisiyle eşleşir; "bear" kökü "beard"ı da yakalardı.
const enKok = (k) => ({ kok: k.replace(/^=/, "").toLocaleLowerCase("en"), tam: k.startsWith("=") });
const enKokUyar = (kelime, x) => (x.tam ? kelime === x.kok : kelime.startsWith(x.kok));
// İfadelerin yazımı js/eslestir.js'teki gibi ("*", "..", "="). Kesme işareti ayırıcı olduğu
// için "couldn't" iki kelime: "couldn t".
const enIfade = (i) => ifadeHazirla(i, (k) => k.toLocaleLowerCase("en"));

function eslestirIngilizce(metin, enFazla = 3) {
  if (typeof metin !== "string" || !metin.trim()) return [];
  const kelimeler = ingilizceKelimeler(metin);
  const sonuclar = [];
  TEMALAR.forEach((tema, sira) => {
    const en = TEMALAR_EN[tema.id];
    if (!en) return;
    const kokler = (en.kokler || []).map(enKok);
    const haric = (en.haric || []).map(enKok);
    const bulunan = new Set();

    // "fell asleep" gibi ifadelerin kelimeleri bu temaya sayılmaz.
    const disarida = new Set();
    for (const ifade of (en.haricIfadeler || []).map(enIfade)) {
      for (const yer of ifadeYerleri(metin, kelimeler, ifade)) yer.forEach((i) => disarida.add(i));
    }

    kelimeler.forEach((w, i) => {
      if (disarida.has(i) || haric.some((h) => enKokUyar(w.k, h))) return;
      if (!kokler.some((x) => enKokUyar(w.k, x))) return;
      if (ingilizceOlumsuzMu(kelimeler, i)) return;
      bulunan.add(i);
    });
    // İfadeler olumsuzluğa bakmaz: "couldn't breathe" ifadenin kendisi.
    for (const ifade of (en.ifadeler || []).map(enIfade)) {
      for (const yer of ifadeYerleri(metin, kelimeler, ifade)) {
        if (yer.some((i) => disarida.has(i))) continue;
        yer.forEach((i) => bulunan.add(i));
      }
    }
    if (bulunan.size === 0) return;
    const eslesenler = [...bulunan].sort((a, b) => a - b)
      .map((i) => ({ kelime: kelimeler[i].asil, bas: kelimeler[i].bas, son: kelimeler[i].son }));
    sonuclar.push({ tema, puan: bulunan.size, sira, eslesenler });
  });
  sonuclar.sort((a, b) => b.puan - a.puan || a.sira - b.sira);
  return sonuclar.slice(0, enFazla).map(({ tema, puan, eslesenler }) => ({ tema, puan, eslesenler }));
}

// Metin hangi dilde yazılmış? Türkçe harf varsa Türkçe. Yoksa iki dilin en sık
// kelimelerinden hangisi daha çok geçiyor ona bakılır; eşitlikte Türkçe.
const EN_SIK_INGILIZCE = new Set(["the", "and", "was", "were", "i", "my", "me", "to", "of", "in", "a", "an", "it",
  "is", "we", "he", "she", "they", "had", "there", "that", "with", "on", "at", "then", "but", "for", "from", "into"]);
const EN_SIK_TURKCE = new Set(["ve", "bir", "bu", "cok", "ben", "beni", "bana", "da", "de", "ile", "gibi", "sonra",
  "icin", "ama", "o", "onu", "ki", "ya", "hep", "her", "sey", "vardi", "oldu", "birden", "icinde", "gibiydi"]);

function metinDili(metin) {
  return dilFarki(metin) > 0 ? "en" : "tr";
}

// Artı: İngilizce, eksi: Türkçe, 0: belli değil ("snake" gibi tek kelimeler).
function dilFarki(metin) {
  if (/[çğıöşüÇĞİÖŞÜ]/.test(metin)) return -1;
  let en = 0, tr = 0;
  for (const { k } of ingilizceKelimeler(metin)) {
    if (EN_SIK_INGILIZCE.has(k)) en++;
    if (EN_SIK_TURKCE.has(k)) tr++;
  }
  return en - tr;
}

// Arayüzün kullandığı eşleştirme: metnin dilinde arar. Dil belli değilse ve tema çıkmadıysa
// öbür dile de bakar. Belliyse bakmaz: "her gun"deki "gun" İngilizcede silah demek.
function ruyaEslestir(metin, enFazla = 3) {
  const sira = metinDili(metin) === "en" ? [eslestirIngilizce, eslestir] : [eslestir, eslestirIngilizce];
  const ilk = sira[0](metin, enFazla);
  return ilk.length || dilFarki(metin) !== 0 ? ilk : sira[1](metin, enFazla);
}
