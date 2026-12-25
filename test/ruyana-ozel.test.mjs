// "Rüyana özel" önerilerinin testleri. Çalıştırmak için: node test/ruyana-ozel.test.mjs

import { readFileSync } from "node:fs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");
const DOSYALAR = ["dil", "temalar", "temalar-en", "anlatim", "gercek-kelimeler", "eslestir", "eslestir-en", "oneriler", "oneriler-en", "veri", "dreamscape", "ruyana-ozel"];
const yukle = (dil) => new Function("localStorage",
  DOSYALAR.map((f) => oku(`js/${f}.js`)).join("\n") +
  "; return { TEMALAR, RUYANA_OZEL, MOTIF_ADLARI, RUYA_MOTIF_SOZLUGU, ozelEser, ruyanaOzel, ruyaEslestir, etiketListesi, eserBul, eserAnahtari };",
)({ getItem: (k) => (k === "dreampath:dil" ? dil : null), setItem() {}, removeItem() {} });
const X = yukle(null);

let hata = 0;
const yaz = (ok, ad, ek = "") => { if (!ok) hata++; console.log((ok ? "  ok   " : "  HATA ") + ad + (ok ? "" : "  →  " + ek)); };
const oner = (metin) => {
  const o = X.ruyanaOzel(metin, X.ruyaEslestir(metin));
  return { ...o, ad: (tur) => (o.gruplar[tur] || []).map((x) => x.eser.ad) };
};

console.log("Veri");
const yeniler = X.RUYANA_OZEL.filter((e) => !e.ref);
yaz(X.RUYANA_OZEL.every((e) => X.ozelEser(e)), "ref'li her eser js/oneriler.js'te bulunuyor",
  X.RUYANA_OZEL.filter((e) => !X.ozelEser(e)).map((e) => e.ref).join(", "));
const etiketler = [...new Set(X.RUYANA_OZEL.flatMap((e) => e.m))];
yaz(etiketler.every((e) => X.MOTIF_ADLARI[e]), "her etiketin görünen adı var", etiketler.filter((e) => !X.MOTIF_ADLARI[e]).join(", "));
const temaIdleri = new Set(X.TEMALAR.map((t) => t.id));
const kaynaksiz = etiketler.filter((e) => !temaIdleri.has(e) && !X.RUYA_MOTIF_SOZLUGU.some(([id]) => id === e)
  && !oku("js/dreamscape.js").includes(`m: "${e}"`));
yaz(kaynaksiz.length === 0, "her etiket rüyadan çıkarılabiliyor (tema, olay ya da sözlük)", kaynaksiz.join(", "));
yaz(yeniler.every((e) => ["kitap", "film", "sarki", "oyun"].includes(e.tur) && e.ad && e.kim && e.yil && e.m.length),
  "yeni eserlerin türü, adı, kimi, yılı, etiketi var");
yaz(yeniler.filter((e) => e.tur !== "sarki").every((e) => e.not && e.en), "kitap, film ve oyunların Türkçe ve İngilizce notu var",
  yeniler.filter((e) => e.tur !== "sarki" && !(e.not && e.en)).map((e) => e.ad).join(", "));
yaz(!yeniler.some((e) => /[çğıöşüÇĞİÖŞÜ]/.test(e.en || "")), "İngilizce notlarda Türkçe harf yok");
yaz(!oku("js/ruyana-ozel.js").includes("utm_"), "kapak adreslerinde izleme eki yok");
const anahtarlar = yeniler.map((e) => X.eserAnahtari(e.tur, e));
yaz(new Set(anahtarlar).size === anahtarlar.length, "yeni eserler tekrar etmiyor");
yaz(yeniler.every((e) => !X.eserBul(e.anahtar) || X.eserBul(e.anahtar).eser === e),
  "yeni eserler js/oneriler.js'teki bir eserin kopyası değil, arşivde de bulunuyor");

console.log("\nEşleştirme");
let o = oner("Eski okulumdaydım, okul yıkılıyordu.");
yaz(o.ad("kitap")[0] === "Carrie" && o.ad("film")[0] === "Rock 'n' Roll High School" && o.ad("sarki")[0] === "School's Out",
  "okul yıkılıyordu → Carrie, Rock 'n' Roll High School, School's Out", JSON.stringify(o.gruplar));
yaz(X.etiketListesi(o.etiketler) === "okul ve yıkılma", "kartta rüyanın etiketleri: okul ve yıkılma", X.etiketListesi(o.etiketler));
yaz(!o.ad("kitap").includes("Harry Potter ve Sırlar Odası"), "aynı etiketin iki kelimesi iki eşleşme sayılmıyor", o.ad("kitap").join(", "));
o = oner("Okulda bir eğlence düzenledim.");
yaz(["Dazed and Confused", "Superbad", "Booksmart"].every((a) => o.ad("film").includes(a)), "okulda eğlence → Dazed and Confused, Superbad, Booksmart", o.ad("film").join(", "));
yaz(o.ad("film").join() !== oner("Eski okulumdaydım, okul yıkılıyordu.").ad("film").join(), "iki okul rüyasının filmleri farklı");
yaz(Object.keys(oner("Okul yıkılmadı.").gruplar).length === 0, "olumsuz fiil sayılmıyor: okul yıkılmadı → kart yok");
yaz(Object.keys(oner("Evimizde oturuyorduk.").gruplar).length === 0, "tek başına 'ev' kart açmıyor");
o = oner("Evde yangın çıktı, ailemle kaçtık.");
yaz(o.ad("kitap")[0] === "Rebecca" && o.ad("sarki")[0] === "Burning Down the House", "ev + yangın, ev + aileden önce geliyor", o.ad("kitap").join(", "));
yaz(!o.ad("film").includes("Apocalypto"), "'kaçtık' tek kelime: kovalanma teması + kaçma olayı iki eşleşme sayılmıyor", o.ad("film").join(", "));
o = oner("Bir partideydim.");
yaz(o.ad("kitap").includes("Muhteşem Gatsby") && !o.ad("kitap").includes("Carrie"), "tek etiketli rüyada o etikete en yakın eserler", o.ad("kitap").join(", "));
o = oner("I was on a train with my girlfriend.");
yaz(o.ad("film")[0] === "Gün Doğmadan" && o.ad("kitap")[0] === "Anna Karenina", "İngilizce rüyada da: tren + aşk", JSON.stringify(o.gruplar));
yaz(Object.values(o.gruplar).every((l) => l.length <= 3) && (o.gruplar.oyun || []).length <= 1, "en fazla 3 kitap, 3 film, 3 şarkı, 1 oyun");

console.log("\nİngilizce arayüz");
const E = yukle("en");
const eo = E.ruyanaOzel("The school was collapsing.", E.ruyaEslestir("The school was collapsing."));
yaz(E.etiketListesi(eo.etiketler) === "school and collapse", "etiketler İngilizce", E.etiketListesi(eo.etiketler));
const parazit = E.RUYANA_OZEL.find((e) => e.anahtar === "film|Parazit|Bong Joon-ho");
yaz(parazit.ad === "Parasite" && parazit.orijinal === "Gisaengchung" && parazit.not.startsWith("A poor family"), "ad ve not İngilizce, orijinal ad duruyor", JSON.stringify(parazit));
yaz(E.eserBul("film|Parazit|Bong Joon-ho")?.eser === parazit, "arşiv anahtarı Türkçe adla kalıyor");
yaz(!E.RUYANA_OZEL.some((e) => !e.ref && / ve /.test(e.kim)), "kim alanında 've' kalmıyor");

console.log(hata ? `\n${hata} test başarısız.` : "\nHepsi geçti.");
process.exitCode = hata ? 1 : 0;
