// Dreamscape tarifinin testleri. Çalıştırmak için: node test/dreamscape.test.mjs
// Resim servisine istek atmaz; sadece servise gidecek İngilizce tarifi kontrol eder.

import { readFileSync } from "node:fs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");
const sahteDepo = { getItem: () => null, setItem() {}, removeItem() {} };
const D = new Function("localStorage",
  oku("js/temalar.js") + oku("js/eslestir.js") + oku("js/veri.js") + oku("js/dreamscape.js") +
  "; return { TEMALAR, DREAMSCAPE_STILLERI, TEMA_SAHNELERI, dreamscapeTarifi, ruyaNesneleri, dreamscapeTohumu, dreamscapeAdresi };",
)(sahteDepo);

let hata = 0;
const yaz = (ok, ad, ek = "") => { if (!ok) hata++; console.log((ok ? "  ok   " : "  HATA ") + ad + (ok ? "" : "  →  " + ek)); };

console.log("Tarzlar ve temalar");
yaz(D.DREAMSCAPE_STILLERI.map((s) => s.ad).join("|") === "Suluboya|Kurşun kalem eskizi|Sürrealist yağlı boya|Minimal çizgi illüstrasyonu", "dört çizim tarzı, istenen adlarla");
const eksik = D.TEMALAR.filter((t) => !D.TEMA_SAHNELERI[t.id]).map((t) => t.id);
yaz(eksik.length === 0, "56 temanın hepsinin sahnesi var", eksik.join(", "));
yaz(Object.keys(D.TEMA_SAHNELERI).every((id) => D.TEMALAR.some((t) => t.id === id)), "sahne tablosunda olmayan tema yok");

console.log("\nTarif");
const metin = "Evde hiç görmediğim bir oda buldum. Odada bir yılan vardı, sonra bütün dişlerim döküldü.";
const tarif = D.dreamscapeTarifi(metin, "suluboya", "kaygi");
yaz(tarif.startsWith("Watercolor painting"), "tarif seçilen tarzla başlıyor", tarif);
yaz(tarif.includes("hidden room") && tarif.includes("snake") && tarif.includes("teeth"), "eşleşen üç temanın sahnesi tarifte", tarif);
yaz(tarif.includes("anxious"), "seçilen duygu tarifte", tarif);
yaz(!/[çğıöşüÇĞİÖŞÜ]/.test(tarif) && !tarif.includes("Evde") && !tarif.includes("yılan"), "rüya metni tarife girmiyor, sadece İngilizce", tarif);
yaz(tarif.endsWith("No text, no letters, no words."), "resimde yazı istenmiyor");

const nesne = (m) => D.ruyaNesneleri(m).join(", ");
yaz(nesne("Babaannemle arabayla dağa gittik, yolda kar vardı") === "a grandmother, a car, mountains, a road, snow", "tanıdık kelimeler sırayla", nesne("Babaannemle arabayla dağa gittik, yolda kar vardı"));
yaz(nesne("Evet, odak noktam kardeşimdi, gölgede oturduk, kurtarıldım, ayna gibi") === "a sibling, a mirror", "kısa kök tuzakları: evet, odak, kardeş, gölge, kurtar", nesne("Evet, odak noktam kardeşimdi, gölgede oturduk, kurtarıldım, ayna gibi"));
yaz(nesne("babaannemle ucakla denize gittik, kopek vardi") === "a grandmother, an airplane, the sea, a dog", "Türkçe karaktersiz metin", nesne("babaannemle ucakla denize gittik, kopek vardi"));
yaz(D.dreamscapeTarifi("Kırmızı bir araba", "suluboya").includes("Colors: red"), "renkler ayrı cümlede");
yaz(!D.dreamscapeTarifi("Kırmızı bir araba", "kursun-kalem").includes("Colors"), "kurşun kalemde renk istenmiyor");
yaz(D.dreamscapeTarifi("Hiçbir şey hatırlamıyorum", "minimal").includes("quiet dreamlike scene"), "tanıdık kelime yoksa genel bir sahne");
yaz(D.dreamscapeTarifi("<img src=x onerror=alert(1)> bir kedi", "suluboya").includes("a cat") && !D.dreamscapeTarifi("<img src=x onerror=alert(1)>", "suluboya").includes("<"), "HTML etiketi tarife girmiyor");

console.log("\nAdres ve hatalar");
const t1 = D.dreamscapeTohumu(tarif), t2 = D.dreamscapeTohumu(tarif, 1);
yaz(t1 === D.dreamscapeTohumu(tarif) && t1 !== t2, "aynı tarif aynı tohum, Yeniden çiz başka tohum");
const adres = D.dreamscapeAdresi(tarif, t1);
yaz(adres.startsWith("https://image.pollinations.ai/prompt/") && adres.includes("seed=" + t1) && !adres.includes(" "), "adres Pollinations'a gidiyor ve kodlanmış", adres.slice(0, 80));

console.log(`\n${hata === 0 ? "Hepsi geçti." : hata + " test başarısız."}`);
process.exit(hata === 0 ? 0 : 1);
