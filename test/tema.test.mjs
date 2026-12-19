// Tema bulma testi: node test/tema.test.mjs
// Örnek cümlelerde beklenen tema ilk üç sonucun içinde mi, gündelik cümlelerde tema çıkmıyor mu?
import { readFileSync } from "node:fs";
import { TEMA_ORNEKLERI, TUZAKLAR, IKINCI_KONTROL, YENI_TUZAKLAR } from "./tema-ornekleri.mjs";

const oku = (ad) => readFileSync(new URL(`../js/${ad}.js`, import.meta.url), "utf8");
const kaynak = ["dil", "temalar", "temalar-en", "eslestir", "eslestir-en"].map(oku).join("\n");
const M = new Function("localStorage", `${kaynak}; return { ruyaEslestir, TEMALAR };`)({ getItem: () => null });

let hata = 0;
const yaz = (tamam, ad, ayrinti = "") => {
  if (!tamam) hata++;
  console.log(`${tamam ? "  tamam" : "  HATA"} ${ad}${tamam ? "" : "  →  " + ayrinti}`);
};
const temalar = (metin) => M.ruyaEslestir(metin, 3).map((s) => s.tema.id);

yaz(M.TEMALAR.every((t) => TEMA_ORNEKLERI[t.id]), "her temanın örnek cümlesi var");

for (const dil of ["tr", "en"]) {
  const ciftler = [
    ...Object.entries(TEMA_ORNEKLERI).flatMap(([id, o]) => o[dil].map((c) => [id, c])),
    ...IKINCI_KONTROL[dil],
  ];
  const kacan = ciftler.filter(([id, c]) => !temalar(c).includes(id));
  const bulunan = ciftler.length - kacan.length;
  yaz(bulunan / ciftler.length >= 0.95, `${dil}: ${bulunan}/${ciftler.length} cümlede beklenen tema bulundu`,
    kacan.map(([id, c]) => `${id}: ${c}`).join(" | "));

  const tuzaklar = [...TUZAKLAR[dil], ...YENI_TUZAKLAR[dil]];
  const yanlis = tuzaklar.filter((c) => temalar(c).length);
  yaz(yanlis.length === 0, `${dil}: ${tuzaklar.length} gündelik cümlenin hiçbirinde tema çıkmıyor`,
    yanlis.map((c) => `${c} (${temalar(c)})`).join(" | "));
}

// Türkçe harfsiz yazılmış gündelik cümleler ("gün" → "gun", "döndük" → "donduk").
const harfsiz = (s) => s.replace(/[çğıöşüÇĞİÖŞÜ]/g, (h) => "cgiosuCGIOSU"["çğıöşüÇĞİÖŞÜ".indexOf(h)]);
const harfsizYanlis = [...TUZAKLAR.tr, ...YENI_TUZAKLAR.tr].map(harfsiz).filter((c) => temalar(c).length);
yaz(harfsizYanlis.length === 0, "harfsiz yazılmış gündelik cümlelerde de tema çıkmıyor", harfsizYanlis.join(" | "));

// İfade yazımı: "*" kelime devam edebilir, ".." araya en fazla iki kelime girebilir, "=" birebir.
yaz(temalar("Uçağımız düştü").includes("ucak-dusmesi"), "yıldızlı kelime ek alabiliyor");
yaz(temalar("Uçak birden hızla düştü").includes("ucak-dusmesi"), "araya iki kelime girebiliyor");
yaz(!temalar("Uçak geldi. Sonra kar düştü").includes("ucak-dusmesi"), "ifade cümle sınırını aşmıyor");
yaz(!temalar("Bu bir ayıptı").includes("vahsi-hayvan"), "eşittirli kelime birebir aranıyor");
yaz(!temalar("Saat kaçtı bilmiyorum").includes("kovalanmak"), "hariç ifadenin kelimeleri sayılmıyor");

console.log(`\n${hata === 0 ? "Hepsi geçti." : hata + " test başarısız."}`);
process.exit(hata === 0 ? 0 : 1);
