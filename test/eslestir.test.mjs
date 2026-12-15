// Eşleştirme motorunun testleri. Çalıştırmak için: node test/eslestir.test.mjs
// Paket gerektirmez. js/temalar.js ve js/eslestir.js tarayıcıdaki gibi sırayla yüklenir.

import { readFileSync } from "node:fs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");
const eslestir = new Function(oku("js/temalar.js") + oku("js/eslestir.js") + "; return eslestir;")();

const idler = (metin) => eslestir(metin, 15).map((s) => s.tema.id);

// [cümle, çıkması gereken temalar, çıkmaması gereken temalar]
const temaTestleri = [
  // Temaları yakalamalı
  ["Biri beni kovalıyordu, kaçtım ama yakalandım", ["kovalanmak"], []],
  ["Karanlık bir adam peşimdeydi, saklanacak yer arıyordum", ["kovalanmak"], []],
  ["Uçurumdan aşağı düşüyordum", ["dusmek"], []],
  ["Eski okulumdaydım, öğretmenim beni tahtaya kaldırdı", ["okul"], []],
  ["Treni kaçırdım, işe geç kaldım", ["gec-kalmak"], ["kovalanmak"]],
  ["Annem öldü, rüyada çok ağladım", ["yasayan-olu"], []],
  ["Kapıyı açmaya çalıştım ama bir türlü açamadım, tekrar tekrar denedim", ["tekrar-denemek"], []],
  ["Gökyüzünde uçuyordum, şehrin üstünden süzülüyordum", ["ucmak"], []],
  ["Odada biri vardı ama göremiyordum", ["varlik-hissetmek"], []],
  ["Varlığını hissediyordum ama göremiyordum", ["varlik-hissetmek"], []],
  ["Karanlıkta bir gölge duruyordu", ["varlik-hissetmek"], []],
  ["Birinin beni izlediğini hissediyordum", ["varlik-hissetmek"], []],
  ["Sınava hazırlıksız girdim, hiçbir soruyu bilemedim", ["sinav"], []],
  ["Biri bana bıçakla saldırdı", ["saldiri"], []],
  ["Biri beni vurdu", ["saldiri"], []],
  ["Korkudan donup kaldım, bağıramadım", ["donup-kalmak"], []],
  ["Hareket edemiyordum, sesim çıkmıyordu", ["donup-kalmak"], []],
  ["Bağırmak istedim ama sesim çıkmadı", ["donup-kalmak"], []],
  ["Rahmetli dedem yaşıyormuş, bahçede oturuyordu", ["olu-canli"], []],
  ["Ölen babam hayata dönmüştü", ["olu-canli"], []],
  ["Yeniden çocuk olmuştum, çocukluk evimdeydim", ["cocuk-olmak"], []],
  ["Çocukken uçardım", ["ucmak"], []],
  ["Bir katil beni öldürmeye çalışıyordu", ["oldurulmek"], []],
  ["Öldürüldüm", ["oldurulmek"], ["yasayan-olu"]],
  ["Rüyamda öldüm", ["oldurulmek"], ["yasayan-olu"]],
  ["IRMAKTA YÜZÜYORDUM", ["yuzmek"], []],
  ["Denizde yüzüyordum, suyun altında nefes alabiliyordum", ["yuzmek"], []],

  // Tuzaklar: benzer kelime, başka anlam
  ["Kaç yaşındaydım bilmiyorum", [], ["kovalanmak"]],
  ["Bütün gece sınavı düşündüm", ["sinav"], ["dusmek"]],
  ["Düşmanlarım vardı", [], ["dusmek"]],
  ["Dershaneye gidiyordum", [], ["okul"]],
  ["İş yerindeki müdürüm bağırdı", [], ["okul"]],
  ["Uçağa bindim ve treni kaçırdım", ["gec-kalmak"], ["ucmak", "dusmek"]],
  ["Uçakla tatile gittik", [], ["ucmak"]],
  ["Kaçırıldım ve bir depoya kapatıldım", [], ["gec-kalmak"]],
  ["Kahvaltı yapamadım çünkü geç uyandım", [], ["tekrar-denemek"]],
  ["Masada bir şey vardı", [], ["varlik-hissetmek"]],
  ["Varlıklı bir adamla evlenmiştim", [], ["varlik-hissetmek"]],
  ["Gölgede oturuyordum", [], ["varlik-hissetmek", "yuzmek"]],
  ["Testereyle odun kesiyordum", [], ["sinav"]],
  ["Güneş yüzüme vurdu", [], ["saldiri", "yuzmek"]],
  ["Dondurma yedim", [], ["donup-kalmak"]],
  ["Korkudan kaçtım", ["kovalanmak"], ["donup-kalmak"]],
  ["Bir köyde yaşıyormuşum", [], ["olu-canli"]],
  ["Babam işten geri dönmüş", [], ["olu-canli"]],
  ["Canlı yayında konuşuyordum", [], ["olu-canli"]],
  ["Parkta bir çocuk gördüm", [], ["cocuk-olmak"]],
  ["Deniz'le kahve içtik", [], ["yuzmek"]],
  ["Yüzeyde bir leke vardı", [], ["yuzmek"]],
  ["Kahvaltı yaptım", [], []],

  // Olumsuz cümleler
  ["Kimse beni kovalamıyordu", [], ["kovalanmak"]],
  ["Kimse beni takip etmiyordu", [], ["kovalanmak"]],
  ["Bu sefer düşmedim", [], ["dusmek"]],
  ["Uçmuyordum, sadece yürüyordum", [], ["ucmak"]],
  ["Geç kalmadım", [], ["gec-kalmak"]],
  ["Bana saldırmadı", [], ["saldiri"]],
  ["Okul değildi, bir hastaneydi", [], ["okul"]],
  ["Havuzda yüzmedim", ["yuzmek"], []], // "havuz" yine geçiyor, "yüzmedim" sayılmıyor
  // Olumlu olup "m" ile başlayan ekler sayılmalı
  ["Kaçmaya çalıştım", ["kovalanmak"], []],
  ["Yakalanmamak için koştum", ["kovalanmak"], []],
  ["Uçmuştum", ["ucmak"], []],
  ["Kaçamıyordum", ["kovalanmak"], []],
  ["Treni kaçırmamak için koştum ama yetişemedim", ["gec-kalmak"], []],

  // Türkçe karakter olmadan yazılmış rüyalar
  ["biri beni kovaliyordu ve kactim", ["kovalanmak"], []],
  ["ucurumdan dusuyordum", ["dusmek"], []],
  ["gokyuzunde ucuyordum", ["ucmak"], []],
  ["sinava gec kaldim", ["sinav", "gec-kalmak"], []],
  ["annem hasta oldu", [], ["yasayan-olu"]],
  ["hersey bir anda oldu", [], ["yasayan-olu"]],
  ["topu gole cevirdim", [], ["yuzmek"]],
  ["annemin cenazesindeydik", ["yasayan-olu"], []],
  ["olduruldum", ["oldurulmek"], ["yasayan-olu"]],
  ["kimse beni kovalamiyordu", [], ["kovalanmak"]],
];

let hata = 0;
const yaz = (ok, satir) => { if (!ok) hata++; console.log((ok ? "  ok   " : "  HATA ") + satir); };

console.log("Temalar");
for (const [cumle, olmali, olmamali] of temaTestleri) {
  const bulunan = idler(cumle);
  const eksik = olmali.filter((i) => !bulunan.includes(i));
  const fazla = olmamali.filter((i) => bulunan.includes(i));
  yaz(!eksik.length && !fazla.length,
    cumle + "  →  " + (bulunan.join(", ") || "eşleşme yok") +
    (eksik.length ? "   eksik: " + eksik : "") + (fazla.length ? "   fazla: " + fazla : ""));
}

console.log("\nPuan, sıra ve konum");
{
  yaz(eslestir("").length === 0, "boş metin → boş liste");
  yaz(eslestir("   \n ").length === 0, "sadece boşluk → boş liste");
  yaz(eslestir(null).length === 0, "metin değil → boş liste");

  const r = eslestir("Biri beni kovalıyordu, kaçtım ama yakalandım. Sonra uçurumdan düştüm.");
  yaz(r[0].tema.id === "kovalanmak" && r[0].puan === 3, "3 kelimelik tema 2 kelimelikten önce gelir");
  yaz(r[1].tema.id === "dusmek" && r[1].puan === 2, "ikinci tema dusmek, puan 2");

  const metin = "Biri beni kovalıyordu";
  const e = eslestir(metin)[0].eslesenler[0];
  yaz(metin.slice(e.bas, e.son) === "kovalıyordu", "bas/son asıl metindeki kelimeyi gösteriyor");

  const ifade = eslestir("Odada biri vardı")[0];
  yaz(ifade.puan === 3, "üst üste binen ifadeler (odada biri, biri vardı) kelimeleri bir kez sayar");

  const esit = eslestir("Okulda uçuyordum");
  yaz(esit[0].tema.id === "okul" && esit[1].tema.id === "ucmak", "eşit puanda araştırmada daha yaygın tema önce");

  const cok = eslestir("Okulda sınav vardı, geç kaldım, koşarken düştüm, sonra uçtum, denizde yüzdüm");
  yaz(cok.length === 3, "en fazla 3 tema döner");

  const ozel = eslestir("<img src=x onerror=alert(1)> kovalıyordu")[0];
  yaz(ozel.eslesenler.length === 1 && ozel.eslesenler[0].kelime === "kovalıyordu", "HTML etiketi kelime olarak eşleşmez");
}

console.log(`\n${hata === 0 ? "Hepsi geçti." : hata + " test başarısız."}`);
process.exit(hata === 0 ? 0 : 1);
