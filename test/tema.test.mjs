// Tema bulma testi: node test/tema.test.mjs
// Örnek cümlelerde beklenen tema ilk üç sonucun içinde mi, gündelik cümlelerde tema çıkmıyor mu?
import { readFileSync } from "node:fs";
import { TEMA_ORNEKLERI, TUZAKLAR, IKINCI_KONTROL, YENI_TUZAKLAR, DOLAYLI, TEMASIZ } from "./tema-ornekleri.mjs";

const oku = (ad) => readFileSync(new URL(`../js/${ad}.js`, import.meta.url), "utf8");
const kaynak = ["dil", "temalar", "temalar-en", "anlatim", "gercek-kelimeler", "eslestir", "eslestir-en"].map(oku).join("\n");
const M = new Function("localStorage", `${kaynak}; return { ruyaEslestir, TEMALAR, ANLATIM, yaziDili };`)({ getItem: () => null });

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

  // Dolaylı anlatımların hepsi kelimeyle bulunamıyor; kalanlara js/anlam.js'teki model bakıyor.
  const dolayli = DOLAYLI[dil].filter(([id, c]) => temalar(c).includes(id)).length;
  yaz(dolayli / DOLAYLI[dil].length >= 0.8, `${dil}: dolaylı ve hatalı yazılmış ${dolayli}/${DOLAYLI[dil].length} anlatımda beklenen tema bulundu`);

  const tuzaklar = [...TUZAKLAR[dil], ...YENI_TUZAKLAR[dil], ...TEMASIZ[dil]];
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

yaz(M.TEMALAR.every((t) => ["tr", "trBirlikte", "en", "enBirlikte"].every((a) => M.ANLATIM[t.id]?.[a]?.length)), "her temanın dolaylı anlatımı var");

// Yazım hataları ve konuşma dili.
for (const [metin, id] of [
  ["biri beni kovlıyordu", "kovalanmak"], ["yüzüyodum denizde", "yuzmek"], ["kaçıcam sandım, kovalıyolardı", "kovalanmak"],
  ["Düşüyoooordum", "dusmek"], ["ucak dusuyodu, cok agladım", "ucak-dusmesi"], ["Çok korktum, ucuyordum", "ucmak"],
  ["I couldnt breathe", "nefes-alamamak"], ["There were spidrs in my bed", "bocekler"],
]) yaz(temalar(metin).includes(id), `yazım hatasıyla bulunuyor: ${metin}`, temalar(metin).join());
for (const metin of ["Yemin ederim gelmedi", "Uçmuyordum", "Filmi sevdim", "Toplantıya katıldım", "Bütün gün kalıştık"])
  yaz(temalar(metin).length === 0, `benzer kelime sayılmıyor: ${metin}`, temalar(metin).join());
for (const [yazilan, dogru] of [["düşüyodum", "düşüyordum"], ["kaçıcam", "kaçacam"], ["ucak", "ucak"], ["sıcak", "sıcak"], ["bişey", "bir şey"]])
  yaz(M.yaziDili(yazilan) === dogru, `${yazilan} → ${dogru}`, M.yaziDili(yazilan));

// Tek başına zayıf kelimeler ancak yakın yerde birlikte geçince sayılır.
const uzak = " sonra eve gidip çay demledim, televizyonu açtım, biraz oturdum, camdan baktım, kitabımı aldım ve";
yaz(temalar("Karanlıkta koşuyordum, arkamda biri vardı").includes("kovalanmak"), "birlikte geçen zayıf kelimeler temayı buluyor");
yaz(!temalar("Karanlık çökmüştü").includes("kovalanmak"), "zayıf kelime tek başına sayılmıyor");
yaz(!temalar(`Sabah koştum${uzak} arkamı döndüm, adam gitmişti`).includes("kovalanmak"), "uzak kelimeler birlikte sayılmıyor");

console.log(`\n${hata === 0 ? "Hepsi geçti." : hata + " test başarısız."}`);
process.exit(hata === 0 ? 0 : 1);
