// Öneri verisinin testleri. Çalıştırmak için: node test/oneriler.test.mjs

import { readFileSync } from "node:fs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");
const { TEMALAR, ONERILER } = new Function(
  oku("js/temalar.js") + oku("js/oneriler.js") + "; return { TEMALAR, ONERILER };"
)();

const BEKLENEN = { kitap: 5, film: 5, sarki: 5, oyun: 2 };
const hatalar = [];
const goruldu = new Map();

for (const tema of TEMALAR) {
  const o = ONERILER[tema.id];
  if (!o) { hatalar.push(`${tema.id}: önerisi yok`); continue; }
  for (const [tur, sayi] of Object.entries(BEKLENEN)) {
    const liste = o[tur] || [];
    if (liste.length !== sayi) hatalar.push(`${tema.id}.${tur}: ${liste.length} eser var, ${sayi} olmalı`);
    for (const e of liste) {
      if (!e.ad || !e.kim) hatalar.push(`${tema.id}.${tur}: adı ya da kişisi eksik bir eser`);
      if (!Number.isInteger(e.yil) || e.yil < 1500 || e.yil > 2026) hatalar.push(`${tema.id}.${tur}: "${e.ad}" yılı hatalı (${e.yil})`);
      if (tur === "sarki" && "not" in e) hatalar.push(`${tema.id}.sarki: "${e.ad}" şarkılarda not olmamalı`);
      if (tur !== "sarki" && typeof e.not !== "string") hatalar.push(`${tema.id}.${tur}: "${e.ad}" not alanı yok`);
      if ("kapak" in e && !/^https:\/\/(covers\.openlibrary\.org|shared\.akamai\.steamstatic\.com|image\.tmdb\.org|upload\.wikimedia\.org)\//.test(e.kapak)) hatalar.push(`${tema.id}.${tur}: "${e.ad}" kapak adresi beklenmeyen bir yerden: ${e.kapak}`);
      if (tur === "sarki" && "kapak" in e) hatalar.push(`${tema.id}.sarki: "${e.ad}" şarkılarda kapak olmamalı`);
      if (e.orijinal === e.ad) hatalar.push(`${tema.id}.${tur}: "${e.ad}" orijinal adı aynıysa alan yazılmamalı`);
      const anahtar = `${tur}|${e.ad}|${e.kim}`;
      if (goruldu.has(anahtar)) hatalar.push(`"${e.ad}" iki temada: ${goruldu.get(anahtar)} ve ${tema.id}`);
      goruldu.set(anahtar, tema.id);
    }
  }
}
for (const id of Object.keys(ONERILER)) {
  if (!TEMALAR.some((t) => t.id === id)) hatalar.push(`ONERILER'de olup TEMALAR'da olmayan id: ${id}`);
}

const toplam = [...goruldu.keys()].length;
const notsuz = Object.values(ONERILER).flatMap((o) => [...o.kitap, ...o.film, ...o.oyun]).filter((e) => !e.not).length;
console.log(`${toplam} eser, ${notsuz} kitap/film/oyunun notu boş.`);
// İngilizce notlar: js/oneriler-en.js. Sıra ve sayılar oneriler.js ile aynı olmalı.
const EN = new Function(oku("js/oneriler.js") + oku("js/oneriler-en.js") + "; return ONERILER_EN;")();
for (const tema of TEMALAR) {
  for (const tur of ["kitap", "film", "oyun"]) {
    const tr = ONERILER[tema.id]?.[tur] || [];
    const en = EN[tema.id]?.[tur] || [];
    if (tr.length !== en.length) hatalar.push(`${tema.id} ${tur}: ${tr.length} eser, ${en.length} İngilizce not`);
    for (const [not, ad] of en) {
      if (!not) hatalar.push(`${tema.id} ${tur}: boş İngilizce not`);
      if (/[çğıöşüÇĞİ]/.test(not) && !/Füsun|Törless/.test(not)) hatalar.push(`${tema.id} ${tur}: notta Türkçe harf: ${not}`);
      if (ad !== undefined && !ad.trim()) hatalar.push(`${tema.id} ${tur}: boş İngilizce ad`);
    }
  }
}

// İngilizce arayüzde eserlerin adı değişse de arşiv anahtarı Türkçe hâlinden kalmalı.
const enDepo = { getItem: (k) => (k === "dreampath:dil" ? "en" : null), setItem() {}, removeItem() {} };
const ENG = new Function("localStorage", oku("js/dil.js") + oku("js/temalar.js") + oku("js/temalar-en.js") + oku("js/oneriler.js") +
  oku("js/oneriler-en.js") + oku("js/veri.js") + "; return { TEMALAR, ONERILER, DUYGULAR, eserAnahtari, eserBul };")(enDepo);
const chute = ENG.ONERILER.dusmek.kitap[0];
if (chute.ad !== "The Fall" || chute.orijinal !== "La Chute") hatalar.push(`İngilizce ad/orijinal yanlış: ${chute.ad} / ${chute.orijinal}`);
if (ENG.eserAnahtari("kitap", chute) !== "kitap|Düşüş|Albert Camus") hatalar.push("İngilizce modda arşiv anahtarı değişti: " + ENG.eserAnahtari("kitap", chute));
if (!ENG.eserBul("kitap|Düşüş|Albert Camus")) hatalar.push("İngilizce modda Türkçe anahtarla eser bulunamıyor");
if (ENG.TEMALAR[0].ad !== "Being chased") hatalar.push("İngilizce modda tema adı çevrilmedi: " + ENG.TEMALAR[0].ad);
if (ENG.DUYGULAR[0].ad !== "Anger") hatalar.push("İngilizce modda duygu adı çevrilmedi");
const turkceKim = Object.values(ENG.ONERILER).flatMap((o) => Object.values(o).flat()).filter((e) => / ve |adıyla|Kardeşler/.test(e.kim));
if (turkceKim.length) hatalar.push("İngilizce modda Türkçe kim: " + turkceKim.map((e) => e.kim).join(", "));

if (hatalar.length) { console.log(hatalar.map((h) => "  HATA " + h).join("\n")); process.exit(1); }
console.log("Hepsi geçti.");
