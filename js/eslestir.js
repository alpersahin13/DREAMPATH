// DreamPath eşleştirme motoru.
// Rüya metnini kelimelere ayırır, her kelimeyi js/temalar.js içindeki köklerle
// karşılaştırır ve en çok kelimesi geçen temaları döndürür.
//
// Bu dosya sayfada temalar.js, anlatim.js ve gercek-kelimeler.js'den SONRA yüklenmeli:
// TEMALAR, SADE_MODDA_KULLANILMAYANLAR, ANLATIM ve GERCEK_KELIMELER orada tanımlı.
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
// ed-eme, çık-mı, bırak-m. Bu köklerde olumsuzluk temanın kendisi, kelime sayılır.
const OLUMSUZ_KOK = /(?:[ae]m[aeıiuü]?|m[ıiuü]|[^aeıioöuü]m)$/;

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

// Konuşma dilindeki yazımları yazı diline çevirir. Kök araması kelimenin başına baktığı için
// sadece kökü bozan yazımlar önemli:
//   "kaçtıııım"             → "kaçtım"
//   "kaçıyodum", "düşüyo"   → "kaçıyordum", "düşüyor"
//   "kaçıcam", "ölücektim"  → "kaçacam", "ölecektim"
const YAZIM = { bi: "bir", bişey: "bir şey", bişi: "bir şey", bisey: "bir şey", birşey: "bir şey", birsey: "bir şey",
  herşey: "her şey", hersey: "her şey", hiçbirşey: "hiçbir şey", hicbirsey: "hiçbir şey", hiçbişey: "hiçbir şey",
  biyerde: "bir yerde", biyere: "bir yere", deil: "değil", diil: "değil", deyil: "değil", yanlız: "yalnız",
  yalnış: "yanlış", herkez: "herkes", şöför: "şoför" };

function yaziDili(k) {
  if (Object.hasOwn(YAZIM, k)) return YAZIM[k];
  return k
    .replace(/(\p{L})\1{2,}/gu, "$1")
    .replace(/([ıiuü])yo(?=(?:d[ıiuü]|m[ıiuü]ş|lar|sun|s[ae]|[mz]$|$))/, "$1yor")
    .replace(/(?<=[aeıioöuü]\p{L}+)[ıiuü](c[ae])(?=(?:[mnzk]$|kt[ıi]|kl[ae]r|ğ[ıi]|z$))/u, (tam, c) => (c === "ca" ? "a" : "e") + c);
}

// Metni kelimelere ayırır. Her kelimenin asıl yazılışını ve metindeki yerini saklar,
// eşleştirme için de küçültülmüş (sade modda ayrıca sadeleştirilmiş) halini tutar.
// \p{L} her dildeki harfi kapsar. Rakam, noktalama ve kesme işareti ayırıcıdır:
// "Deniz'le" → "Deniz" + "le".
function kelimelereAyir(metin, sade) {
  const kelimeler = [];
  for (const m of metin.matchAll(/\p{L}+/gu)) {
    // "bişey" gibi bitişik yazımlar iki kelime olur; ikisi de metinde aynı yeri gösterir.
    for (const parca of yaziDili(kucult(m[0])).split(" ")) {
      const k = sade ? sadelestir(parca) : parca;
      kelimeler.push({ asil: m[0], k, bas: m.index, son: m.index + m[0].length });
    }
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
  const anlatim = ANLATIM[tema.id] || {};
  return {
    kokler: tema.kokler.filter(kullan).map((k) => cevir(k, sade)[0]),
    haric: tema.haric.map((k) => cevir(k, sade)[0]),
    ifadeler: [...tema.ifadeler, ...(anlatim.tr || [])].filter(kullan).map((i) => ifadeHazirla(i, cevirici)),
    haricIfadeler: (tema.haricIfadeler || []).map((i) => ifadeHazirla(i, cevirici)),
    birlikte: (anlatim.trBirlikte || []).map((b) => birlikteHazirla(b, cevirici)),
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

// Birlikte geçince temayı gösteren zayıf kelimeler (yazımı js/anlatim.js'te).
const BIRLIKTE_ARALIK = 12;

function birlikteHazirla(satir, cevirici) {
  return satir.split(" + ").map((grup) => grup.split(",").map((ham) => {
    const kelime = ham.trim();
    return { k: kelime.replace(/^=/, "").split(/\s+/).map(cevirici), on: !kelime.startsWith("=") };
  }));
}

const secenekUyar = (kelimeler, i, x) => x.k.every((k, j) => {
  const w = kelimeler[i + j];
  return w && (x.on && j === x.k.length - 1 ? w.k.startsWith(k) : w.k === k);
});

// Her gruptan bir kelimenin en fazla BIRLIKTE_ARALIK kelimelik bir pencerede geçtiği ilk yer.
// Aynı kelime iki grubu birden dolduramaz. Bulamazsa boş liste.
function birlikteBul(kelimeler, gruplar, disarida, olumsuz) {
  const yerler = gruplar.map((grup) => kelimeler.flatMap((w, i) =>
    !disarida.has(i) && grup.some((x) => secenekUyar(kelimeler, i, x) && !olumsuz(i, x)) ? [i] : []));
  if (yerler.some((y) => y.length === 0)) return [];
  const ara = (g, secilen) => {
    if (g === yerler.length) return secilen;
    for (const i of yerler[g]) {
      if (secilen.includes(i)) continue;
      const hepsi = [...secilen, i];
      if (Math.max(...hepsi) - Math.min(...hepsi) > BIRLIKTE_ARALIK) continue;
      const sonuc = ara(g + 1, hepsi);
      if (sonuc.length) return sonuc;
    }
    return [];
  };
  return ara(0, []);
}

// Yazım hatası: bir harf eksik, fazla, yanlış ya da iki harf yer değiştirmiş.
// Kelimenin başı köke tek hatayla uyuyor mu? İlk harf doğru olmalı, kök en az 5 harf.
const YAKIN_KOK_BOYU = 5;

function tekHata(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y || x === y.slice(1) || x.slice(1) === y.slice(1) ||
    (x.length > 1 && x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

function yakinMi(kelime, kok) {
  if (kok.length < YAKIN_KOK_BOYU || kelime[0] !== kok[0] || kelime.length < kok.length - 1) return false;
  // Beş harfli kökte bir harfin değişmesi başka bir kelime demek olabilir ("kaçış" / "kalış"),
  // orada sadece eksik, fazla ve yer değiştirmiş harfler kabul edilir.
  const kisa = kok.length === YAKIN_KOK_BOYU;
  const harfler = (k) => [...k].sort().join("");
  return [0, -1, 1].some((f) => {
    const bas = kelime.slice(0, kok.length + f);
    if (bas.length < kok.length + f || !tekHata(bas, kok)) return false;
    return f !== 0 || !kisa || harfler(bas) === harfler(kok);
  });
}

// Köke benzeyen ama gerçek bir kelime: "yemin" yazan kişi "yemek" demek istemedi.
// Listedeki kelimeyle başlayan kelimeler de sayılır ("yeminli").
const GERCEK_KUME = Object.fromEntries(Object.entries(GERCEK_KELIMELER).map(([dil, liste]) => [dil, new Set(liste.split(" "))]));
function gercekKelimeMi(kelime, dil) {
  for (let n = 4; n <= kelime.length; n++) if (GERCEK_KUME[dil].has(kelime.slice(0, n))) return true;
  return false;
}

// Bulunan kelime sıralarını arayüzün beklediği biçime çevirir, aynı yeri bir kez yazar.
function eslesenleriYaz(kelimeler, bulunan) {
  const yerler = new Map();
  for (const i of [...bulunan].sort((a, b) => a - b)) {
    const { asil, bas, son } = kelimeler[i];
    if (!yerler.has(bas)) yerler.set(bas, { kelime: asil, bas, son });
  }
  return [...yerler.values()];
}

// Ana fonksiyon. Boş metinde boş liste döner, mesajı arayüz gösterir.
// Puan: rüyada bu temaya ait kaç farklı kelime geçtiği. Bir kelime hem bir köke hem
// bir ifadeye uyuyorsa bir kez sayılır. Eşit puanda TEMALAR'daki sıra korunur, yani
// araştırmada daha yaygın çıkan tema önce gelir.
// yazimHatasi false ise sadece doğru yazılmış kelimeler aranır.
function eslestir(metin, enFazla = 3, yazimHatasi = true) {
  if (typeof metin !== "string" || !metin.trim()) return [];

  // Metinde ç, ğ, ö, ş, ü hiç yoksa kişi Türkçe harf kullanmıyor olabilir. O zaman kökleri
  // de sadeleştirip karşılaştırırız. "ı" tek başına yetmez: "ucak dusuyodu, cok agladım".
  const sade = !/[çğöşüÇĞÖŞÜ]/.test(metin);
  const kelimeler = kelimelereAyir(metin, sade);

  // Türkçe harfli bir metinde harfsiz yazılmış kelimeler ("dusuyordum") ve yazım hataları.
  // Bir temanın köküne zaten uyan ya da gerçek olan kelimeler ayrılır.
  const tanidik = (k) => TEMALAR.some((t) => temayiHazirla(t, sade).kokler.some((kok) => k.startsWith(kok)));
  const supheli = kelimeler.map((w) => {
    if (!yazimHatasi || w.k.length < 4 || tanidik(w.k) || gercekKelimeMi(sadelestir(w.k), "tr")) return null;
    return { ...w, harfsiz: !sade && !/[çğıöşü]/.test(w.k) };
  });

  const sonuclar = [];
  TEMALAR.forEach((tema, sira) => {
    const hazir = temayiHazirla(tema, sade);
    const harfsizHazir = temayiHazirla(tema, true);
    const bulunan = new Set();
    const yakin = new Set();
    // "saat kaçtı", "dalga geçti" gibi sözlerin kelimeleri bu temaya sayılmaz.
    const disarida = new Set(hazir.haricIfadeler.flatMap((i) => ifadeYerleri(metin, kelimeler, i)).flat());
    kokleriBul(kelimeler, hazir, bulunan, disarida);
    ifadeleriBul(metin, kelimeler, hazir, bulunan, disarida);
    const olumsuz = (i, x) => olumsuzMu(kelimeler[i].k, x.k[0]) || sonrakiOlumsuzMu(kelimeler[i + 1]);
    for (const gruplar of hazir.birlikte) birlikteBul(kelimeler, gruplar, disarida, olumsuz).forEach((i) => bulunan.add(i));
    supheli.forEach((w, i) => {
      if (!w || bulunan.has(i) || disarida.has(i) || sonrakiOlumsuzMu(kelimeler[i + 1])) return;
      const uygun = (kok, uyar) => uyar && !olumsuzMu(w.k, kok);
      if (hazir.haric.some((h) => w.k.startsWith(h))) return;
      if ((w.harfsiz && harfsizHazir.kokler.some((kok) => uygun(kok, kok.length > 3 && w.k.startsWith(kok)))) ||
        (!OLUMSUZ_EK.test(w.k.slice(1)) && hazir.kokler.some((kok) => yakinMi(w.k, kok)))) { bulunan.add(i); yakin.add(i); }
    });
    if (bulunan.size === 0) return;

    const eslesenler = eslesenleriYaz(kelimeler, bulunan);
    sonuclar.push({ tema, puan: eslesenler.length, yakin: yakin.size, sira, eslesenler });
  });

  // Eşit puanda yazım hatası düzeltilmeden bulunan tema önce gelir.
  sonuclar.sort((a, b) => b.puan - a.puan || a.yakin - b.yakin || a.sira - b.sira);
  return sonuclar.slice(0, enFazla).map(({ tema, puan, eslesenler }) => ({ tema, puan, eslesenler }));
}
