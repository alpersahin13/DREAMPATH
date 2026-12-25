// Anlam modelinin tarayıcıda çalışan kısmının testleri: node test/anlam.test.mjs
// Model burada indirilmez. test/anlam-ornek.json'da üç cümlenin modelden çıkmış sayıları var.
import { readFileSync } from "node:fs";

const oku = (ad) => readFileSync(new URL(`../${ad}`, import.meta.url), "utf8");
const kaynak = ["dil", "temalar", "temalar-en", "anlatim", "gercek-kelimeler", "eslestir", "eslestir-en", "anlam"].map((d) => oku(`js/${d}.js`)).join("\n");
const depo = new Map();
const M = new Function("localStorage", `${kaynak}; return { TEMALAR, ANLAM_AYAR, anlamCumleleri, anlamAgirlikCoz, anlamOlasiliklari, anlamTemalari };`)({
  getItem: (k) => depo.get(k) ?? null, setItem: (k, v) => depo.set(k, v), removeItem: (k) => depo.delete(k),
});

let hata = 0;
const yaz = (tamam, ad, ayrinti = "") => {
  if (!tamam) hata++;
  console.log(`${tamam ? "  tamam" : "  HATA"} ${ad}${tamam ? "" : "  →  " + ayrinti}`);
};

const ham = JSON.parse(oku("js/anlam-agirlik.json"));
const a = M.anlamAgirlikCoz(ham);
yaz(JSON.stringify([...ham.temalar].sort()) === JSON.stringify(M.TEMALAR.map((t) => t.id).sort()), "ağırlıklar bugünkü temalarla aynı listeden");
yaz(a.w.length === (ham.temalar.length + 1) * 384 && ham.ortalama.length === 384, "ağırlık boyu doğru", String(a.w.length));

for (const { cumle, vektor, beklenen } of JSON.parse(oku("test/anlam-ornek.json"))) {
  const o = M.anlamOlasiliklari(vektor, a);
  yaz(Math.abs(o.reduce((s, x) => s + x, 0) - 1) < 1e-9, "olasılıkların toplamı 1");
  const bulunan = M.anlamTemalari([o], a);
  yaz(bulunan.map((s) => s.tema.id).join() === beklenen.join(), `${cumle} → ${beklenen.join() || "tema yok"}`, bulunan.map((s) => s.tema.id).join());
  yaz(bulunan.every((s) => Array.isArray(s.eslesenler) && s.eslesenler.length === 0), "eşleşen kelime uydurulmuyor");
}

const c = M.anlamCumleleri("Uçuyordum. Çok güzeldi!\nSonra bir ev gördüm... Kapısı yoktu ve içeride annem vardı. 123 ...");
yaz(c.length === 3, "rüya cümlelere bölünüyor, kısa parçalar öncekine ekleniyor", JSON.stringify(c));
yaz(M.anlamCumleleri("  \n 12 . !").length === 0, "harf yoksa cümle yok");
yaz(M.anlamCumleleri("Bir evde yürüyordum. ".repeat(200)).length === 40, "çok uzun rüyada cümle sayısı sınırlı");

yaz(!M.ANLAM_AYAR.acikMi(), "başta kapalı");
M.ANLAM_AYAR.yaz(true);
yaz(M.ANLAM_AYAR.acikMi(), "açılınca hatırlanıyor");
M.ANLAM_AYAR.yaz(false);
yaz(!M.ANLAM_AYAR.acikMi(), "kapatılınca unutuluyor");

console.log(`\n${hata === 0 ? "Hepsi geçti." : hata + " test başarısız."}`);
process.exit(hata === 0 ? 0 : 1);
