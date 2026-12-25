// Rüyadaki anlamlı kelimelerin yakalanma testi. Çalıştırmak için: node test/kelimeler.test.mjs
// Örnek rüyalar test/ornek-ruyalar.mjs dosyasında; köşeli parantezdeki kelimeler tanınmalı.

import { readFileSync } from "node:fs";
import { GELISTIRME, KONTROL } from "./ornek-ruyalar.mjs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");
const DOSYALAR = ["dil", "temalar", "temalar-en", "anlatim", "gercek-kelimeler", "eslestir", "eslestir-en", "oneriler", "oneriler-en", "veri", "dreamscape", "ruyana-ozel", "kelimeler"];
const X = new Function("localStorage",
  DOSYALAR.map((f) => oku(`js/${f}.js`)).join("\n") +
  "; return { ruyaEslestir, ruyaKelimeleri, ruyaOlaylari, dreamscapeTarifi, ruyanaOzel };",
)({ getItem: () => null, setItem() {}, removeItem() {} });

let hata = 0;
const yaz = (ok, ad, ek = "") => { if (!ok) hata++; console.log((ok ? "  ok   " : "  HATA ") + ad + (ok ? "" : "  →  " + ek)); };
const bul = (metin) => X.ruyaKelimeleri(metin, X.ruyaEslestir(metin)).map((k) => metin.slice(k.bas, k.son));

// "[okulumda] koştum" → metin ve tanınması beklenen yerler.
function ayir(cumle) {
  let metin = "";
  const beklenen = [];
  for (const parca of cumle.split(/(\[[^\]]+\])/)) {
    if (parca.startsWith("[")) { beklenen.push(metin.length); metin += parca.slice(1, -1); } else metin += parca;
  }
  return { metin, beklenen };
}

console.log("Yakalama oranı");
for (const [ad, kume, enAz] of [["geliştirme", GELISTIRME, 0.95], ["kontrol", KONTROL, 0.9]]) {
  for (const dil of ["tr", "en"]) {
    let toplam = 0;
    const kacan = [];
    for (const { metin, beklenen } of kume[dil].map(ayir)) {
      const yerler = new Set(X.ruyaKelimeleri(metin, X.ruyaEslestir(metin)).map((k) => k.bas));
      toplam += beklenen.length;
      for (const bas of beklenen) if (!yerler.has(bas)) kacan.push(metin.slice(bas).match(/^\p{L}+/u)[0]);
    }
    const oran = (toplam - kacan.length) / toplam;
    yaz(oran >= enAz, `${ad} ${dil}: ${toplam - kacan.length}/${toplam} anlamlı kelime (%${Math.round(oran * 100)})`, kacan.join(", "));
  }
}

console.log("\nYanlış yakalamama");
for (const metin of [
  "Bir masal anlattı", "Çok kolay oldu", "Sistem böyle", "Saçma bir şeydi", "Elbette öyle", "Onun yüzünden oldu",
  "Gelince haber verdim", "Başka bir şey başladı", "Yüzlerce tane", "Sonra gittim ve geldim",
  "Filmi sevdim", "Evet dedim", "Dedektif gibi", "Buna kapıldım", "Parçaları topladım", "Gerçekten çok güzeldi",
  "It was really nice and then we left", "I said something about it",
]) yaz(bul(metin).length === 0, `işaret yok: ${metin}`, bul(metin).join(", "));

console.log("\nEkler ve kullanım");
for (const [metin, kelime] of [["Masamızdaydı", "Masamızdaydı"], ["Evlerimizden", "Evlerimizden"], ["kopegimle yuruyordum", "yuruyordum"], ["Gözlerimde", "Gözlerimde"]]) {
  yaz(bul(metin).includes(kelime), `ekli ya da Türkçe karaktersiz: ${metin}`, bul(metin).join(", "));
}
const m = "Okulda oturuyordum, okul yıkıldı.";
const k = X.ruyaKelimeleri(m, X.ruyaEslestir(m));
yaz(k.map((x) => x.tema).join() === "true,false,true,false", "tema kelimesi ve diğer kelimeler ayrılıyor", JSON.stringify(k));
yaz(X.ruyaOlaylari(m).olaylar[0].includes("collapsing"), "büyük olay gündelik hareketten önce", X.ruyaOlaylari(m).olaylar.join("; "));
yaz(X.dreamscapeTarifi("Öğretmen oturuyordu.", "suluboya").includes("classroom"), "gündelik hareket temanın sahnesini çıkarmıyor", X.dreamscapeTarifi("Öğretmen oturuyordu.", "suluboya"));
yaz(X.ruyanaOzel("Eve gelince uyudum", []).etiketler.length === 0, "'gelince' düğün etiketi getirmiyor");

console.log(hata ? `\n${hata} test başarısız.` : "\nHepsi geçti.");
process.exitCode = hata ? 1 : 0;
