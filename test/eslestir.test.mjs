// Eşleştirme motorunun testleri. Çalıştırmak için: node test/eslestir.test.mjs
// Paket gerektirmez. js/temalar.js ve js/eslestir.js tarayıcıdaki gibi sırayla yüklenir.

import { readFileSync } from "node:fs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");
const eslestir = new Function(oku("js/temalar.js") + oku("js/anlatim.js") + oku("js/gercek-kelimeler.js") + oku("js/eslestir.js") + "; return eslestir;")();

const idler = (metin) => eslestir(metin, 100).map((s) => s.tema.id);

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
  ["Denizde yüzüyordum, suyun altında nefes alabiliyordum", ["yuzmek"], ["nefes-alamamak"]],
  ["Eski sevgilimle sevişiyorduk", ["cinsel"], []],
  ["Biri beni öptü", ["cinsel"], []],
  ["Çatının kenarındaydım, düşmek üzereydim", ["dusmenin-esigi"], []],
  ["Her yer örümcek ve karınca doluydu", ["bocekler"], []],
  ["Sınıfta çırılçıplak kaldım", ["ciplak", "okul"], []],
  ["Düğüne pijamayla gitmişim", ["uygunsuz-giyinmek"], []],
  ["Evde hiç görmediğim bir oda buldum", ["yeni-oda"], []],
  ["Frenler tutmadı, araba savruldu", ["arac-kontrol"], []],
  ["Çok güzel bir ziyafet sofrası vardı", ["yemek"], []],
  ["Ev yanıyordu, itfaiye geldi", ["yangin"], []],
  ["Uyandım ama yatakta kıpırdayamıyordum, karabasan bastı", ["uyku-felci"], []],
  ["Yerde para buldum", ["para-bulmak"], []],
  ["Görünmez olmuştum, sihir yapabiliyordum", ["buyulu-guc"], []],
  ["Her şeyi biliyordum, çok zekiydim", ["ustun-zeka"], []],
  ["Birini öldürdüm, cesedi saklamaya çalışıyordum", ["birini-oldurmek"], ["oldurulmek"]],
  ["Nefes alamıyordum, boğuluyordum", ["nefes-alamamak"], []],
  ["Bir hücreye kilitlendim, dışarı çıkamıyordum", ["kilitli-kalmak"], []],
  ["Kendi cenazemi izliyordum", ["kendini-olu"], []],
  ["Biri yüzüme çok yaklaştı, burnumun dibindeydi", ["yakin-yuz"], []],
  ["Bacağıma bir yılan dolandı", ["yilanlar"], []],
  ["Ellerim bağlıydı, sandalyeye bağlanmıştım", ["bagli-kalmak"], []],
  ["Bir akıl hastanesindeydim, herkes delirmişti", ["deliler"], []],
  ["Tuvalet arıyordum ama hiçbir yerde yoktu", ["tuvalet"], []],
  ["Bütün dişlerim döküldü", ["dis"], []],
  ["Bir kasırga evi uçurdu", ["kasirga"], []],
  ["Sinemada film izliyordum", ["sinema"], []],
  ["Yarı insan yarı hayvan bir yaratık gördüm", ["yari-hayvan"], []],
  ["Bir aslan peşimdeydi", ["vahsi-hayvan", "kovalanmak"], []],
  ["Aynaya baktım, yansımam bana gülümsedi", ["ayna"], []],
  ["Bindiğim uçak düştü", ["ucak-dusmesi"], []],
  ["Bir melek bana bir şey söyledi", ["melek"], []],
  ["Şehri sel bastı, dev dalgalar geliyordu", ["sel"], []],
  ["Mars'ta yaşıyordum, başka bir gezegendeydim", ["baska-gezegen"], []],
  ["Rüyamda kız olmuştum", ["karsi-cins"], []],
  ["Tanrı benimle konuştu", ["tanri"], []],
  ["Deprem oldu, binalar yıkıldı", ["deprem"], []],
  ["Uzaylılar beni kaçırdı", ["uzayli"], ["baska-gezegen"]],
  ["Bir kuşa dönüşmüştüm", ["hayvan-olmak"], []],
  ["Gökyüzünde bir UFO gördüm", ["ufo"], []],
  ["Bir ağaca dönüşmüştüm", ["nesne-olmak"], []],
  ["Odamda bir şeytan vardı, kötü bir güç beni ele geçirmişti", ["kotu-guc"], []],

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
  ["Seksen yaşında bir adam gördüm", [], ["cinsel"]],
  ["Işık yandı ve herkes sustu", [], ["yangin"]],
  ["Canım çok yandı", [], ["yangin"]],
  ["Hafif bir rüzgar esiyordu", [], ["kasirga"]],
  ["Film gibi bir rüyaydı", [], ["sinema"]],
  ["El ele tutuştuk", [], ["yangin"]],
  ["Piyangodan para kazandım", ["para-bulmak"], ["arac-kontrol"]],
  ["Masanın altında bir kedi vardı", [], ["para-bulmak"]],
  ["Ben dahil herkes oradaydı", [], ["ustun-zeka"]],
  ["Duvarda bir delik vardı", [], ["deliler"]],
  ["Delikanlı bir çocukla konuştum", [], ["deliler"]],
  ["Helal olsun dedim", [], ["tuvalet"]],
  ["Arkadaşım benimle dalga geçti", [], ["sel"]],
  ["Gölgem uzayıp gidiyordu", [], ["baska-gezegen"]],
  ["Allah'ım ne kadar korktum", [], ["tanri"]],
  ["Uçakla tatile gittik", [], ["ucak-dusmesi"]],
  ["Alev'le kahve içtik", [], ["yangin"]],
  ["Melek'le okula gittik", ["okul"], ["melek"]],
  ["Bodrum'da tatildeydik", [], ["yeni-oda"]],
  ["Kekikli bir çay içtim", [], ["yemek"]],
  ["Dişi bir kedi gördüm", [], ["dis"]],
  ["Ben dahi şaşırdım", [], ["ustun-zeka"]],
  ["Eski bir arkadaşı arıyordum", [], ["bocekler"]],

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
  ["pencereden baktim", [], ["vahsi-hayvan"]],
  ["bir cisim gordum", [], ["tuvalet"]],
  ["sabah kustum", [], ["hayvan-olmak"]],
  ["mars caliyordu", [], ["baska-gezegen"]],
  ["yerde para buldum", ["para-bulmak"], []],
  ["butun dislerim dokuldu", ["dis"], []],
  ["bir yilan gordum", ["yilanlar"], []],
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
