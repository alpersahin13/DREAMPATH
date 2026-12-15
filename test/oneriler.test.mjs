// Öneri verisinin testleri. Çalıştırmak için: node test/oneriler.test.mjs

import { readFileSync } from "node:fs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");
const { TEMALAR, ONERILER } = new Function(
  oku("js/temalar.js") + oku("js/oneriler.js") + "; return { TEMALAR, ONERILER };"
)();

const BEKLENEN = { kitap: 3, film: 3, sarki: 3, oyun: 1 };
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
      if (!Number.isInteger(e.yil) || e.yil < 1800 || e.yil > 2026) hatalar.push(`${tema.id}.${tur}: "${e.ad}" yılı hatalı (${e.yil})`);
      if (tur === "sarki" && "not" in e) hatalar.push(`${tema.id}.sarki: "${e.ad}" şarkılarda not olmamalı`);
      if (tur !== "sarki" && typeof e.not !== "string") hatalar.push(`${tema.id}.${tur}: "${e.ad}" not alanı yok`);
      if ("kapak" in e && !/^https:\/\/(covers\.openlibrary\.org|shared\.akamai\.steamstatic\.com|image\.tmdb\.org)\//.test(e.kapak)) hatalar.push(`${tema.id}.${tur}: "${e.ad}" kapak adresi beklenmeyen bir yerden: ${e.kapak}`);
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
if (hatalar.length) { console.log(hatalar.map((h) => "  HATA " + h).join("\n")); process.exit(1); }
console.log("Hepsi geçti.");
