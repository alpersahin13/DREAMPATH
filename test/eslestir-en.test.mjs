// İngilizce eşleştirmenin ve dil seçiminin testleri. Çalıştırmak için: node test/eslestir-en.test.mjs

import { readFileSync } from "node:fs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");
const M = new Function(
  oku("js/dil.js") + oku("js/temalar.js") + oku("js/temalar-en.js") + oku("js/anlatim.js") + oku("js/gercek-kelimeler.js") + oku("js/eslestir.js") + oku("js/eslestir-en.js") +
  "; return { TEMALAR, TEMALAR_EN, eslestirIngilizce, ruyaEslestir, metinDili };",
)();

let hata = 0;
const yaz = (ok, ad, ek = "") => { if (!ok) hata++; console.log((ok ? "  ok   " : "  HATA ") + ad + (ok ? "" : "  →  " + ek)); };
const idler = (m) => M.eslestirIngilizce(m, 100).map((s) => s.tema.id);

console.log("Veri");
const eksik = M.TEMALAR.filter((t) => !M.TEMALAR_EN[t.id] || !M.TEMALAR_EN[t.id].ad || !M.TEMALAR_EN[t.id].aciklama);
yaz(eksik.length === 0, "55 temanın hepsinin İngilizce adı ve açıklaması var", eksik.map((t) => t.id).join(", "));
const koksuz = M.TEMALAR.filter((t) => !(M.TEMALAR_EN[t.id].kokler || []).length && !(M.TEMALAR_EN[t.id].ifadeler || []).length);
yaz(koksuz.length === 0, "her temanın İngilizce kökü ya da ifadesi var", koksuz.map((t) => t.id).join(", "));
yaz(Object.values(M.TEMALAR_EN).every((t) => !/[çğıöşüÇĞİÖŞÜ]/.test(t.ad + t.aciklama)), "İngilizce ad ve açıklamalarda Türkçe harf yok");
yaz(M.TEMALAR[0].ad === "Kovalanmak", "Türkçe arayüzde tema adları Türkçe kalıyor", M.TEMALAR[0].ad);

console.log("\nTemalar");
// [cümle, çıkması gerekenler, çıkmaması gerekenler]
const testler = [
  ["I was being chased through my old school.", ["kovalanmak", "okul"], []],
  ["I fell off a cliff.", ["dusmek", "dusmenin-esigi"], []],
  ["I fell asleep in class.", ["okul"], ["dusmek"]],
  ["I fell in love with a stranger.", [], ["dusmek"]],
  ["My teeth were falling out.", ["dis"], ["dusmek"]],
  ["I didn't fly, I just stood there.", [], ["ucmak"]],
  ["I was flying over the city.", ["ucmak"], []],
  ["I saw a flying saucer.", ["ufo"], ["ucmak"]],
  ["I couldn't breathe, I was drowning.", ["nefes-alamamak"], []],
  ["I was late for my exam.", ["gec-kalmak", "sinav"], []],
  ["A bear and a lion in the forest.", ["vahsi-hayvan"], []],
  ["He had a beard.", [], ["vahsi-hayvan"]],
  ["We went down to the cellar.", [], ["kilitli-kalmak"]],
  ["I was locked in a cell.", ["kilitli-kalmak"], []],
  ["The plane crashed into the sea.", ["ucak-dusmesi"], ["arac-kontrol"]],
  ["My grandmother, who died years ago, was alive.", ["olu-canli"], []],
  ["I saw my own funeral.", ["kendini-olu"], ["yasayan-olu"]],
  ["The ground was shaking and buildings collapsed.", ["deprem"], []],
  ["A huge snake was in the bathroom.", ["yilanlar", "tuvalet"], []],
  ["I couldn't move, something was sitting on my chest.", ["donup-kalmak", "uyku-felci"], []],
  ["There was a fire and the house was burning.", ["yangin"], []],
  ["I found money on the street.", ["para-bulmak"], []],
];
for (const [m, var_, yok] of testler) {
  const bulunan = idler(m);
  yaz(var_.every((id) => bulunan.includes(id)) && yok.every((id) => !bulunan.includes(id)), m, bulunan.join(", "));
}

console.log("\nDil seçimi");
yaz(M.metinDili("I was at school and the teacher was angry.") === "en", "İngilizce metin");
yaz(M.metinDili("Okuldaydım, öğretmen kızgındı.") === "tr", "Türkçe harfli metin");
yaz(M.metinDili("okuldaydim ve ogretmen cok kizgindi") === "tr", "Türkçe karaktersiz metin");
yaz(M.ruyaEslestir("I was flying").map((s) => s.tema.id).includes("ucmak"), "İngilizce rüya İngilizce köklerle eşleşiyor");
yaz(M.ruyaEslestir("Uçuyordum").map((s) => s.tema.id).includes("ucmak"), "Türkçe rüya Türkçe köklerle eşleşiyor");
yaz(M.ruyaEslestir("snake").map((s) => s.tema.id).includes("yilanlar"), "tek kelimede öbür dile de bakılıyor");
const r = M.ruyaEslestir("I fell into the sea.")[0];
yaz(r && r.eslesenler[0].kelime === "fell" && r.eslesenler[0].bas === 2, "eşleşen kelimenin yeri doğru", JSON.stringify(r && r.eslesenler));

console.log(`\n${hata === 0 ? "Hepsi geçti." : hata + " test başarısız."}`);
process.exit(hata === 0 ? 0 : 1);
