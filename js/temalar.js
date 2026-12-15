// DreamPath'in ilk sürümündeki 15 tema.
// Temalar ve yüzdeler: Nielsen ve ark. (2003), Tablo 1. Ayrıntı: docs/tema-arastirmasi.md
//
// Alanlar:
//   kokler   : Tek kelimenin başı. Rüyadaki bir kelime bunlardan biriyle başlıyorsa eşleşir.
//              Örnek: "koval" kökü "kovalıyordu", "kovaladı", "kovalanıyordum" kelimelerini yakalar.
//   ifadeler : Birkaç kelimenin başı. Metinde bu kelime grubu yan yana geçiyorsa eşleşir.
//              Son kelime devam edebilir: "geç kal" ifadesi "geç kaldım" cümlesini de yakalar.
//   haric    : Kökle eşleşse bile bu temaya sayılmayacak kelime başları.
//              Örnek: "öldü" kökü "öldürüldüm" kelimesini de yakalar, bu yüzden "öldür" hariç.
//
// Kökler küçük harfle ve Türkçe karakterlerle yazıldı. Metin de eşleştirmeden önce
// toLocaleLowerCase("tr-TR") ile küçültülmeli, yoksa "I" harfi "ı" yerine "i" olur.
//
// Olumsuz çekimleri ("kovalamadı", "düşmedim") js/eslestir.js ayıklıyor. "kaçamı",
// "yetişem" gibi "-am/-em/-amı/-eme/-mı" ile biten köklerde olumsuzluk temanın kendisi
// olduğu için bu kökler olumsuzluk kuralına takılmaz.

const TEMALAR = [
  {
    id: "kovalanmak",
    ad: "Kovalanmak",
    aciklama: "Birinden ya da bir şeyden kaçtığın, peşinden gelindiği rüyalar.",
    kaynak: { tdq: "T1", yuzde: 81.5 },
    kokler: [
      "koval",
      "peşim", "peşinde", "peşinden", "peşine", "peşimiz",
      "kaçıyor", "kaçtı", "kaçmaya", "kaçarken", "kaçabil", "kaçamı", "kaçış",
      "yakala",
      "arkamdan",
      "takip",
      "saklan",
    ],
    ifadeler: [],
    haric: [],
  },
  {
    id: "dusmek",
    ad: "Düşmek",
    aciklama: "Yüksek bir yerden düştüğün ya da düşmek üzere olduğun rüyalar.",
    kaynak: { tdq: "T12", yuzde: 73.8 },
    kokler: [
      "düştü", "düşüyor", "düşer", "düşme", "düşmüş", "düşecek", "düşeceğ", "düşüş",
      "uçurum",
      "boşluğa", "boşlukta",
      "yuvarlan",
    ],
    ifadeler: [],
    // "düş" kısa olduğu için kullanılmadı: "düşündüm", "düşman" ve "düşüm" (rüyam)
    // kelimelerini de yakalardı. Uzun kökler bunları zaten yakalamıyor.
    haric: [],
  },
  {
    id: "okul",
    ad: "Okul ve öğretmenler",
    aciklama: "Okulda, sınıfta ya da bir öğretmenle geçen rüyalar.",
    kaynak: { tdq: "T31", yuzde: 67.1 },
    kokler: [
      "okul", "ilkokul", "ortaokul", "anaokul",
      "lise",
      "üniversite", "fakülte", "kampüs",
      "öğretmen", "hoca",
      "sınıf",
      "ders",
      "teneffüs",
      "ödev",
      "kantin",
    ],
    ifadeler: [],
    // "müdür" kullanılmadı: iş yerindeki müdürü de yakalardı.
    haric: ["dershane"],
  },
  {
    id: "gec-kalmak",
    ad: "Geç kalmak",
    aciklama: "Bir yere yetişemediğin, treni ya da otobüsü kaçırdığın rüyalar.",
    kaynak: { tdq: "T6", yuzde: 59.5 },
    kokler: [
      "yetişem", "yetiştirem",
      "kaçır",
      "gecik",
      "rötar",
      "acele",
    ],
    ifadeler: ["geç kal", "son dakika"],
    // "kaçırıldım" kaçırılmak (rehin alınmak) demek, geç kalmakla ilgisi yok.
    haric: ["kaçırıl"],
  },
  {
    id: "yasayan-olu",
    ad: "Yaşayan birini ölü görmek",
    aciklama: "Hayatta olan birinin rüyada öldüğünü gördüğün rüyalar.",
    kaynak: { tdq: "T36", yuzde: 54.1 },
    kokler: [
      "öldü", "öldüğ",
      "ölüydü", "ölüsü",
      "cenaze", "tabut", "kefen", "mezar",
      "taziye",
    ],
    ifadeler: ["ölü gördüm", "ölü buldum", "ölü yatıyor", "ölü olarak"],
    // "öldü" kökü "öldürüldüm" ve "öldüm" kelimelerini de yakalıyor. Bunlar
    // "Öldürülmek" temasına ait.
    haric: ["öldür", "öldüm"],
  },
  {
    id: "tekrar-denemek",
    ad: "Tekrar tekrar denemek",
    aciklama: "Bir şeyi defalarca yapmaya çalışıp bir türlü başaramadığın rüyalar.",
    kaynak: { tdq: "T3", yuzde: 53.5 },
    kokler: [
      "defalarca",
      "başaram",
      "becerem",
      "döngü",
    ],
    // "yapam" kullanılmadı: "kahvaltı yapamadım" gibi her cümlede geçer. "bir türlü" bu durumu yakalıyor.
    ifadeler: ["tekrar tekrar", "bir türlü", "tekrar dene", "yeniden dene", "baştan başla", "yeniden başla"],
    haric: [],
  },
  {
    id: "ucmak",
    ad: "Uçmak",
    aciklama: "Havada uçtuğun ya da süzüldüğün rüyalar.",
    kaynak: { tdq: "T11", yuzde: 48.3 },
    kokler: [
      "uçuyor", "uçtu", "uçabil", "uçmak", "uçmaya", "uçmuş", "uçar", "uçacak",
      "süzül",
      "kanat",
    ],
    ifadeler: [],
    // "uç" kısa olduğu için kullanılmadı: "uçak", "uçurum", "uçuk" kelimelerini de yakalardı.
    haric: [],
  },
  {
    id: "varlik-hissetmek",
    ad: "Odada bir varlık hissetmek",
    aciklama: "Göremesen de yanında biri ya da bir şey olduğunu hissettiğin rüyalar.",
    kaynak: { tdq: "T29", yuzde: 48.3 },
    kokler: [
      "varlık", "varlığ",
      "gölge",
      "karaltı",
      "silüet",
      "hayalet",
      "izlendiğ", "izleniyor",
    ],
    ifadeler: [
      "odada biri", "odada bir şey", "yanımda biri", "başımda biri",
      "biri vardı", "birinin olduğunu", "birinin varlığını",
      "beni izliyor", "beni izled",
    ],
    // "varlıklı" zengin demek. "gölgede oturduk" gibi cümlelerde gölge serinlik anlamında.
    haric: ["varlıklı", "gölgede", "gölgesinde", "gölgeye", "gölgeli", "gölgelik"],
  },
  {
    id: "sinav",
    ad: "Sınavda başarısız olmak",
    aciklama: "Sınava hazırlıksız girdiğin, soruları bilemediğin ya da kaldığın rüyalar.",
    kaynak: { tdq: "T38", yuzde: 45.0 },
    kokler: [
      "sınav", "imtihan",
      "vize",
      "yks", "lgs", "kpss", "ales",
      "test",
      "sorula", "soruyu",
      "kopya",
      "hazırlıksız",
    ],
    ifadeler: ["sınıfta kal", "dersten kal", "düşük not", "zayıf aldım", "boş kağıt"],
    // "testere" bir alet. "vize" pasaport vizesi de olabilir, öğrenci dilinde ara sınav
    // anlamı daha yaygın olduğu için listede bıraktım.
    haric: ["tester", "testis", "kopyala"],
  },
  {
    id: "saldiri",
    ad: "Saldırıya uğramak",
    aciklama: "Birinin sana vurduğu, saldırdığı ya da zarar vermeye çalıştığı rüyalar.",
    kaynak: { tdq: "T2", yuzde: 42.4 },
    kokler: [
      "saldır",
      "dövü", "dövdü",
      "bıçak",
      "vurul",
      "yumruk", "tokat",
      "silah",
      "yarala",
      "kavga",
      "tecavüz",
      "darp",
    ],
    ifadeler: ["ateş etti", "boğazımı sık", "bana vur", "beni vur"],
    // "vurdu" tek başına kullanılmadı: "güneş yüzüme vurdu" gibi anlamları var.
    haric: [],
  },
  {
    id: "donup-kalmak",
    ad: "Korkudan donup kalmak",
    aciklama: "Korkudan kıpırdayamadığın, bağıramadığın ya da yerinden kalkamadığın rüyalar.",
    kaynak: { tdq: "T4", yuzde: 40.7 },
    kokler: [
      "donup", "donakal", "dondum", "donduk",
      "kıpırdayam", "kımıldayam",
      "hareketsiz",
      "kaskatı",
      "felç",
      "bağıram",
    ],
    ifadeler: ["hareket edemi", "hareket edeme", "olduğum yerde", "yerimden kalkam", "sesim çıkmı", "sesim çıkmadı", "dondu kal"],
    // "dondu" kökü "dondurma" kelimesini yakalardı, bu yüzden "dondum" ve "donduk" kullanıldı.
    haric: [],
  },
  {
    id: "olu-canli",
    ad: "Ölmüş birini canlı görmek",
    aciklama: "Hayatını kaybetmiş birini rüyada yaşıyor gördüğün rüyalar.",
    kaynak: { tdq: "T35", yuzde: 38.4 },
    kokler: [
      "rahmetli", "merhum", "vefat",
      "ölen",
      "diril",
      "canlıyd", "canlıym", "canlanmış",
      "hayattay",
      "yaşıyormuş",
    ],
    ifadeler: ["hala yaşıyor", "hayata dön", "hayata geri", "ölümden dön", "yıllar önce öl"],
    // "canlı" tek başına kullanılmadı: "canlı yayın", "canlı renkler" gibi anlamları var.
    // "yaşıyormuşum": "bir köyde yaşıyormuşum" gibi cümleler bu tema değil.
    haric: ["yaşıyormuşum", "yaşıyormuşuz"],
  },
  {
    id: "cocuk-olmak",
    ad: "Yeniden çocuk olmak",
    aciklama: "Kendini yeniden çocuk olarak gördüğün ya da çocukluğuna döndüğün rüyalar.",
    kaynak: { tdq: "T50", yuzde: 36.7 },
    kokler: [
      "çocukluk", "çocukluğ",
      "çocuktum", "çocuktuk", "çocukken",
      "küçüktüm", "küçükken",
      "bebektim",
    ],
    ifadeler: ["çocuk olmuş", "çocuğa dönüş", "küçük bir çocuk"],
    // "çocuk" tek başına kullanılmadı: rüyada bir çocuk görmek bu tema değil.
    haric: [],
  },
  {
    id: "oldurulmek",
    ad: "Öldürülmek",
    aciklama: "Birinin seni öldürmeye çalıştığı ya da rüyada öldüğün rüyalar.",
    kaynak: { tdq: "T27", yuzde: 34.5 },
    kokler: [
      "öldürül", "öldürecek", "öldürmeye", "öldürmek", "öldürdü",
      "öldüm", "ölüyordum", "ölecekt",
      "katil",
      "cinayet",
    ],
    ifadeler: [],
    // "öldürdüm" (birini öldürmek) ayrı bir TDQ maddesi ve katalog dışında.
    haric: ["öldürdüm"],
  },
  {
    id: "yuzmek",
    ad: "Yüzmek",
    aciklama: "Denizde, havuzda ya da suyun içinde yüzdüğün rüyalar.",
    kaynak: { tdq: "T7", yuzde: 34.3 },
    kokler: [
      "yüzüyor", "yüzdü", "yüzme", "yüzer", "yüzebil",
      "dalış", "dalgıç",
      "havuz",
      "denizde", "denize", "denizin",
      "gölde", "göle", "gölün",
      "nehirde", "nehre",
    ],
    ifadeler: ["suyun altında", "su altında", "suyun içinde"],
    // "deniz" tek başına kullanılmadı: Deniz yaygın bir isim. "göl" kökü "gölge"
    // kelimesini yakalardı. "yüzer" kökü "yüzey" kelimesini yakalamıyor.
    haric: [],
  },
];

// Türkçe karakter kullanılmadan yazılmış rüyalarda (örneğin "dusuyordum") kökler de
// sadeleştirilir: ç→c, ğ→g, ı→i, ö→o, ş→s, ü→u. Aşağıdaki kökler sadeleşince başka
// yaygın bir kelimeye dönüştüğü için o durumda kullanılmaz.
const SADE_MODDA_KULLANILMAYANLAR = [
  "öldü",           // → "oldu"
  "öldüğ",          // → "olduğ"
  "öldüm",          // → "oldum"
  "ölüyordum",      // → "oluyordum"
  "ölüsü",          // → "oluşu"
  "yıllar önce öl", // → "yıllar önce oldu"
  "göle",           // → "gole"
  "gölün",          // → "golün"
];
