// Bulut biçimli rüya kutusunun çizgisi. Çalıştırmak için: node test/bulut.test.mjs

import { readFileSync } from "node:fs";

const kod = readFileSync(new URL("../js/bulut.js", import.meta.url), "utf8");
const { bulutYolu, BULUT_PAYI } = new Function(kod + "; return { bulutYolu, BULUT_PAYI };")();

let hata = 0;
const kontrol = (ok, ad, ek = "") => { if (!ok) hata++; console.log((ok ? "  ok   " : "  HATA ") + ad + (ok ? "" : "  →  " + ek)); };

// Yoldaki noktalar: M ve her yayın bitiş noktası.
const noktalar = (d) => [...d.matchAll(/(?:M|A[\d.]+ [\d.]+ 0 0 1 )(-?[\d.]+) (-?[\d.]+)/g)].map((m) => ({ x: +m[1], y: +m[2] }));
const yaylar = (d) => (d.match(/A/g) || []).length;

for (const [g, y] of [[350, 230], [696, 260], [300, 120]]) {
  const d = bulutYolu(g, y);
  const n = noktalar(d);
  kontrol(d.startsWith("M") && d.endsWith("Z"), `${g}x${y}: kapalı bir yol`);
  kontrol(n.every((p) => p.x >= BULUT_PAYI.yan - 0.2 && p.x <= g - BULUT_PAYI.yan + 0.2 && p.y >= BULUT_PAYI.ust - 0.2 && p.y <= y - BULUT_PAYI.alt + 0.2),
    `${g}x${y}: kabarcıkların dipleri iç dikdörtgenin üstünde`);
  kontrol(d.split(" ").every((p) => !p.includes("NaN")), `${g}x${y}: sayı olmayan değer yok`);
  const son = n[n.length - 1];
  kontrol(Math.hypot(son.x - n[0].x, son.y - n[0].y) < 0.5, `${g}x${y}: son kabarcık başladığı yere dönüyor`, JSON.stringify([n[0], son]));
}
kontrol(bulutYolu(350, 230) === bulutYolu(350, 230), "aynı boyut hep aynı bulut");
kontrol(yaylar(bulutYolu(696, 260)) > yaylar(bulutYolu(350, 230)), "geniş kutuda daha çok kabarcık");
const kucuk = bulutYolu(10, 10);
kontrol(!kucuk.includes("NaN") && yaylar(kucuk) > 3, "çok küçük kutuda da bozulmuyor");

console.log(hata ? `\n${hata} hata` : "\nHepsi geçti.");
process.exit(hata ? 1 : 0);
