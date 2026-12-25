// Dreamscape tarifinin testleri. Çalıştırmak için: node test/dreamscape.test.mjs
// Resim servisine istek atmaz; sadece servise gidecek İngilizce tarifi kontrol eder.

import { readFileSync } from "node:fs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");
const sahteDepo = { getItem: () => null, setItem() {}, removeItem() {} };
const D = new Function("localStorage",
  oku("js/dil.js") + oku("js/temalar.js") + oku("js/temalar-en.js") + oku("js/anlatim.js") + oku("js/gercek-kelimeler.js") + oku("js/eslestir.js") + oku("js/eslestir-en.js") +
  oku("js/veri.js") + oku("js/dreamscape.js") +
  "; return { TEMALAR, DREAMSCAPE_STILLERI, TEMA_SAHNELERI, dreamscapeTarifi, ruyaNesneleri, ruyaOlaylari, dreamscapeTohumu, dreamscapeAdresi };",
)(sahteDepo);

let hata = 0;
const yaz = (ok, ad, ek = "") => { if (!ok) hata++; console.log((ok ? "  ok   " : "  HATA ") + ad + (ok ? "" : "  →  " + ek)); };

console.log("Tarzlar ve temalar");
yaz(D.DREAMSCAPE_STILLERI.map((s) => s.ad).join("|") === "Suluboya|Kurşun kalem eskizi|Sürrealist yağlı boya|Minimal çizgi illüstrasyonu", "dört çizim tarzı, istenen adlarla");
const eksik = D.TEMALAR.filter((t) => !D.TEMA_SAHNELERI[t.id]).map((t) => t.id);
yaz(eksik.length === 0, "55 temanın hepsinin sahnesi var", eksik.join(", "));
yaz(Object.keys(D.TEMA_SAHNELERI).every((id) => D.TEMALAR.some((t) => t.id === id)), "sahne tablosunda olmayan tema yok");

console.log("\nTarif");
const metin = "Evde hiç görmediğim bir oda buldum. Odada bir yılan vardı, sonra bütün dişlerim döküldü.";
const tarif = D.dreamscapeTarifi(metin, "suluboya", "kaygi");
yaz(tarif.startsWith("Loose watercolor painting, soft wet washes and paint bleeding on textured white paper, of a dream: "), "tarif seçilen tarzla başlıyor, sahne tarzın içinde", tarif);
yaz(tarif.includes("cold-press paper") && tarif.indexOf("cold-press") > tarif.indexOf("Mood:"), "tarzın ayrıntıları tarifin sonunda da var", tarif);
const dortTarz = D.DREAMSCAPE_STILLERI.map((s) => D.dreamscapeTarifi(metin, s.id));
yaz(new Set(dortTarz.map((t) => t.slice(0, 30))).size === 4 && new Set(dortTarz.map((t) => t.slice(-200))).size === 4, "dört tarzın tarifi hem başta hem sonda farklı", dortTarz.map((t) => t.slice(0, 30)).join(" | "));
yaz(D.dreamscapeTarifi(metin, "kursun-kalem").includes("no color") && D.dreamscapeTarifi(metin, "minimal").includes("no color"), "tek renkli tarzlarda renk açıkça yasak");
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
yaz(D.dreamscapeTarifi("Hiçbir şey hatırlamıyorum", "minimal").startsWith("Minimalist flat vector line art, a few clean bold black outlines, coloring book page, plain white background, of a dream: a quiet scene"), "tanıdık kelime yoksa genel bir sahne");
yaz(D.dreamscapeTarifi("<img src=x onerror=alert(1)> bir kedi", "suluboya").includes("a cat") && !D.dreamscapeTarifi("<img src=x onerror=alert(1)>", "suluboya").includes("<"), "HTML etiketi tarife girmiyor");

console.log("\nOlaylar");
const sahne = (m) => D.dreamscapeTarifi(m, "suluboya");
const olay = (m) => D.ruyaOlaylari(m).olaylar.join("; ");
yaz(olay("Eski okulumdaydım, okul yıkılıyordu.") === "a school collapsing into rubble", "olay aynı cümledeki isme bağlanıyor: okul yıkılıyordu", olay("Eski okulumdaydım, okul yıkılıyordu."));
yaz(sahne("Eski okulumdaydım, okul yıkılıyordu.").includes("of a dream: a school collapsing") && !sahne("Eski okulumdaydım, okul yıkılıyordu.").includes("desks"), "olay tarifin başında, okulun sıralı sınıf sahnesi çıkıyor", sahne("Eski okulumdaydım, okul yıkılıyordu."));
yaz(olay("Eski okulumdaydim, okul yikiliyordu.") === "a school collapsing into rubble", "Türkçe karaktersiz metinde de", olay("Eski okulumdaydim, okul yikiliyordu."));
yaz(olay("Uçuyordum, sonra denize düştüm.") === "a person flying through the air; a person falling through the air", "birinci şahıs: olay kişinin başına geliyor", olay("Uçuyordum, sonra denize düştüm."));
yaz(olay("Okulda biri ağlıyordu.") === "someone crying", "canlı olaylar okula bağlanmıyor", olay("Okulda biri ağlıyordu."));
yaz(olay("Bir köpek beni kovalıyordu ve ev yanıyordu.") === "a dog chasing someone; a house on fire, engulfed in flames", "bağlaç cümleyi bölüyor, her olay kendi öznesiyle", olay("Bir köpek beni kovalıyordu ve ev yanıyordu."));
yaz(olay("Okul yıkılmadı.") === "", "olumsuz fiil olay sayılmıyor", olay("Okul yıkılmadı."));
yaz(olay("Büyüdüğüm evdeydim.") === "", "büyüdüğüm ev büyüyen bir ev değil", olay("Büyüdüğüm evdeydim."));
yaz(olay("The school was collapsing and I ran away.") === "a school collapsing into rubble; a person running away in panic", "İngilizce rüyada da", olay("The school was collapsing and I ran away."));
yaz(olay("I fell asleep and my teeth were falling out.") === "", "fell asleep, falling out düşmek değil", olay("I fell asleep and my teeth were falling out."));
yaz(olay("I didn't fly.") === "", "İngilizce olumsuz", olay("I didn't fly."));
yaz(D.ruyaNesneleri("We were in a house by the sea with a dog") === undefined || D.ruyaNesneleri("We were in a house by the sea with a dog").join(", ") === "a house, the sea, a dog", "İngilizce nesneler", D.ruyaNesneleri("We were in a house by the sea with a dog").join(", "));
yaz(!/[çğıöşüÇĞİÖŞÜ]/.test(sahne("Annem bağırıyordu, okul yıkılıyordu, ev yanıyordu.")), "olaylı tarifte de Türkçe yok");

console.log("\nAdres ve hatalar");
const t1 = D.dreamscapeTohumu(tarif), t2 = D.dreamscapeTohumu(tarif, 1);
yaz(t1 === D.dreamscapeTohumu(tarif) && t1 !== t2, "aynı tarif aynı tohum, Yeniden çiz başka tohum");
const adres = D.dreamscapeAdresi(tarif, t1);
yaz(adres.startsWith("https://image.pollinations.ai/prompt/") && adres.includes("seed=" + t1) && !adres.includes(" "), "adres Pollinations'a gidiyor ve kodlanmış", adres.slice(0, 80));

console.log(`\n${hata === 0 ? "Hepsi geçti." : hata + " test başarısız."}`);
process.exit(hata === 0 ? 0 : 1);
