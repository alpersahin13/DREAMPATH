// DreamPath'in 56 teması: Tipik Rüyalar Anketi'nin (TDQ) bütün maddeleri.
// Yüzdeler: Nielsen ve ark. (2003), Tablo 1. T56 sonradan eklendiği için yüzdesi yok.
// Sıra yüzdeye göre, büyükten küçüğe. Ayrıntı: docs/tema-arastirmasi.md
//
// Alanlar:
//   kokler   : Tek kelimenin başı. Rüyadaki bir kelime bunlardan biriyle başlıyorsa eşleşir.
//              Örnek: "koval" kökü "kovalıyordu", "kovaladı", "kovalanıyordum" kelimelerini yakalar.
//   ifadeler : Birkaç kelimenin başı. Metinde bu kelime grubu yan yana geçiyorsa eşleşir.
//              Son kelime devam edebilir: "geç kal" ifadesi "geç kaldım" cümlesini de yakalar.
//              "uçağ* .. düş" gibi yazımlar js/eslestir.js'teki ifadeHazirla'da anlatılıyor.
//   haricIfadeler : Bu sözlerin kelimeleri temaya sayılmaz ("saat kaçtı", "dalga geçti").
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
      "kaçacak", "kaçıp", "kaçarak", "kaçmak", "ensemde",
    ],
    ifadeler: [
      "arkam* .. koş", "izim* .. sür", "beni arıyor", "beni bulacak", "beni bulmas", "beni kıstır",
    ],
    haric: [],
    haricIfadeler: [
      "saat* .. kaç",
    ],
  },
  {
    id: "cinsel",
    ad: "Cinsel deneyimler",
    aciklama: "Sevişmek, öpüşmek ya da biriyle cinsel bir yakınlık yaşadığın rüyalar.",
    kaynak: { tdq: "T32", yuzde: 76.5 },
    kokler: [
      "seviş", "seks", "cinsel",
      "öpüş", "öptü", "öpüyor", "öpmek", "öpmeye",
      "erotik", "orgazm", "koynun",
    ],
    ifadeler: [
      "aynı yatakta .. birlikte", "aynı yatağ* .. gir", "birlikte oluyorduk", "biriyle yat",
      "birisiyle yat", "onunla yat", "sevgili* yat", "dudağ* .. yapış",
    ],
    haric: ["seksen"],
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
      "çakılıyor", "çakıldım", "çakılacak", "dipsiz", "tepetaklak",
    ],
    ifadeler: [
      "dibe vur", "aşağı* .. uçtu", "aşağı* .. uçuyor",
    ],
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
      "tahtaya", "derslik", "mezuniyet", "diploma", "karne", "öğrenci", "tebeşir", "yatakhane",
    ],
    ifadeler: [
      "okul* müdür", "müdür yardımcı", "mezun ol",
    ],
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
      "yetişmeye", "yetişmem", "yetişmek", "yetişecek", "vaktinde", "uyuyakalmış",
    ],
    ifadeler: [
      "geç kal", "son dakika",
      "çok geçti", "artık geçti", "geç oldu", "geç git", "geç var", "geç uyan", "uyuya kal",
      "zamanında git", "zamanında var", "zamanında yetiş", "otobüs* .. kalkmış", "tren* .. kalkmış",
      "uçağ* .. kalkmış", "uçak* .. kalkmış", "gemi* .. kalkmış", "vapur* .. kalkmış",
      "otobüs* .. gitmişt", "tren* .. gitmişt",
    ],
    // "kaçırıldım" kaçırılmak (rehin alınmak) demek, geç kalmakla ilgisi yok.
    haric: ["kaçırıl"],
  },
  {
    id: "dusmenin-esigi",
    ad: "Düşmek üzere olmak",
    aciklama: "Bir uçurumun, çatının ya da yüksek bir yerin kenarında, düşmek üzere olduğun rüyalar.",
    kaynak: { tdq: "T37", yuzde: 57.7 },
    kokler: [
      "tutunmaya", "tutunuyor", "tutundum", "tutunmak", "sendele", "sendeli",
      "sarkıyordum", "sarkıyorduk", "sarktım", "tutunmuş", "tutunacak",
    ],
    ifadeler: [
      "düşmek üzere", "düşecek gibi", "düşmemek için",
      "uçurumun kenar", "çatının kenar", "binanın kenar", "balkonun kenar",
      "dengemi kaybet",
      "asılı kal", "dengem* .. kaybe", "dengem* bozul", "eller* .. kayıyor", "elim* kayıyor",
      "ayağım* kay", "uçurum* .. kenar", "uçurumun eşiğ", "çatı* .. kenar", "altım* .. boşluk",
    ],
    haric: [],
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
      "ölmüş", "ölüyor", "başsağlığı",
    ],
    ifadeler: [
      "ölü gördüm", "ölü buldum", "ölü yatıyor", "ölü olarak",
      "vefat ett", "vefat etmiş", "vefat haber", "ölüm haber", "hayatını kaybe", "canını kaybe",
      "başın* sağ", "annemi kaybet", "babamı kaybet", "kardeşimi kaybet", "dedemi kaybet",
      "ninemi kaybet", "sevgilimi kaybet",
    ],
    // "öldü" kökü "öldürüldüm" ve "öldüm" kelimelerini de yakalıyor. Bunlar
    // "Öldürülmek" temasına ait.
    haric: [
      "öldür", "öldüm",
      "ölmüştüm", "ölmüşüm", "ölüyordum", "ölüyorum",
    ],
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
      "tekrardan", "denesem", "denedikçe",
    ],
    // "yapam" kullanılmadı: "kahvaltı yapamadım" gibi her cümlede geçer. "bir türlü" bu durumu yakalıyor.
    ifadeler: [
      "tekrar tekrar", "bir türlü", "tekrar dene", "yeniden dene", "baştan başla", "yeniden başla",
      "hep yanlış", "numara* .. çevir", "defa dene", "kere dene", "kez dene", "kaç defa .. dene",
      "her seferinde", "her defasında", "ne yaparsam", "ne kadar uğraş", "ne kadar dene",
      "ne kadar çabala", "aynı şeyi .. yap", "başa dön", "başa sar", "tekrar ve tekrar",
      "deneyip dur", "yapıp dur",
    ],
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
      "havalan", "kanad", "uçarak",
    ],
    ifadeler: [
      "yerden yüksel", "yerden kesil", "bulut* .. üst", "bulut* .. arası", "gökyüz* .. yüksel",
      "göğe yüksel", "havada asılı", "havada dur", "kollarımı .. çırp",
    ],
    // "uç" kısa olduğu için kullanılmadı: "uçak", "uçurum", "uçuk" kelimelerini de yakalardı.
    haric: [
      "kanada",
    ],
    haricIfadeler: [
      "aşağı* .. uç", "çatı* uç",
    ],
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
      "görünmeyen", "fısıltı", "tıkırtı",
    ],
    ifadeler: [
      "odada biri", "odada bir şey", "yanımda biri", "başımda biri",
      "biri vardı", "birinin olduğunu", "birinin varlığını",
      "beni izliyor", "beni izled",
      "yalnız değildi", "nefesini duy", "nefesini hisset", "ayak ses", "adım ses", "arkamda biri",
      "arkamda bir şey", "kapıda biri", "görünmez biri", "birinin bakış", "biri .. gözetl",
      "ruhlar* dolaş",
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
      "çalışmamışt", "bütünleme", "yazılıda", "yazılıya", "yazılıdan", "finallerim",
    ],
    ifadeler: [
      "sınıfta kal", "dersten kal", "düşük not", "zayıf aldım", "boş kağıt",
      "finale gir", "finale çalış", "final* .. kal", "final sınav", "kağıdı boş", "kağıt boş",
      "kağıdım boş", "cevap kağıd", "cevap anahtar", "hiç çalışmadan", "matematikten kal",
      "fizikten kal", "kimyadan kal", "türkçeden kal", "derslerden kal", "sıfır al", "sıfır çek",
      "not* .. düşük",
    ],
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
      "dövmeye", "dövmek", "döver", "dayak", "tekme", "tırmala", "ısırdı", "ısırıyor", "ısırmaya",
      "gasp", "işkence", "kurşun", "boğuş", "tartakla", "rehin", "linç",
    ],
    ifadeler: [
      "ateş etti", "boğazımı sık", "bana vur", "beni vur",
      "boğaz* .. yapış", "boğazım* .. sarıl", "üstüme .. atla", "üzerime .. atla", "üstüme yürü",
      "üzerime yürü", "üstüme çullan", "canımı .. yak", "canımı .. acıt", "ateş aç", "bana vurm",
      "beni .. vurdu", "bana .. vurdu", "bana zarar ver",
    ],
    // "vurdu" tek başına kullanılmadı: "güneş yüzüme vurdu" gibi anlamları var.
    haric: [],
    haricIfadeler: [
      "kurşun kalem",
    ],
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
      "donmuştum", "koşam", "kaçamıyor", "kaçamad",
    ],
    ifadeler: [
      "hareket edemi", "hareket edeme", "olduğum yerde", "yerimden kalkam", "sesim çıkmı", "sesim çıkmadı", "dondu kal",
      "bacak* .. gitmi", "bacak* .. gitmed", "bacak* .. tutmu", "bacak* .. tutmad",
      "bacak* .. kımıldam", "ayaklarım .. gitmi", "ayaklarım .. gitmed", "çığlık atam",
      "ses* .. çıkmı", "ses* .. çıkmad", "ses* .. çıkaram", "taş kesil", "buz kesil", "put kesil",
      "dilim tutul", "korku* .. kilitlen", "yerimden kıpır", "yerimden .. oynayam",
    ],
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
      "hortla",
    ],
    ifadeler: [
      "hala yaşıyor", "hayata dön", "hayata geri", "ölümden dön", "yıllar önce öl",
      "ölmüş anne", "ölmüş annean", "ölmüş baba", "ölmüş dede", "ölmüş nine", "ölmüş kardeş",
      "ölmüş arkadaş", "ölmüş akraba", "ölmüş olan", "ölmüş köpe", "ölmüş kedi",
      "kaybettiğ* .. anne", "kaybettiğ* .. baba", "kaybettiğ* .. dede", "kaybettiğ* .. nine",
      "kaybettiğ* .. kardeş", "kaybettiğ* .. arkadaş", "kaybettiğ* .. köpe", "kaybettiğ* .. kedi",
      "ölmesine rağmen", "öldüğü halde", "mezar* .. çık", "aslında ölmüş",
    ],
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
      "küçücüktüm", "küçüklüğ",
    ],
    ifadeler: [
      "çocuk olmuş", "çocuğa dönüş", "küçük bir çocuk",
      "beş yaşındaydım", "altı yaşındaydım", "yedi yaşındaydım", "sekiz yaşındaydım",
      "dokuz yaşındaydım", "on yaşındaydım", "ilkokul çağ", "çocuk hal", "küçük halim",
      "çocuk bedeni", "tekrar çocuk", "yeniden çocuk", "yine çocuk",
    ],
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
      "idam", "infaz", "giyotin", "zehirlen",
    ],
    ifadeler: [
      "can verd", "can veriyor", "kurşuna diz", "beni öldür", "boğazımı kes", "başımı kes",
      "kafamı kes", "vurulup öl", "canımı alacak",
    ],
    // "öldürdüm", "öldürdük" (birini öldürmek) ayrı bir tema: birini-oldurmek.
    haric: ["öldürdüm", "öldürdük"],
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
      "kulaç", "okyanus", "yüzmüş", "yüzüp", "şnorkel", "ırmakta",
    ],
    ifadeler: [
      "suyun altında", "su altında", "suyun içinde",
      "göl* atla", "denize atla", "suya atla", "suya gir", "suya dal", "sulara dal",
    ],
    // "deniz" tek başına kullanılmadı: Deniz yaygın bir isim. "göl" kökü "gölge"
    // kelimesini yakalardı. "yüzer" kökü "yüzey" kelimesini yakalamıyor.
    haric: [],
  },
  {
    id: "bocekler",
    ad: "Böcekler ve örümcekler",
    aciklama: "Böceklerin, örümceklerin, arıların ya da karıncaların çıktığı rüyalar.",
    kaynak: { tdq: "T24", yuzde: 33.8 },
    kokler: [
      "böcek", "hamamböce", "örümcek", "karınca",
      "arılar", "arının", "arıyı", "eşekarı",
      "sinek", "kene", "solucan", "tırtıl", "akrep", "kurtçuk", "pireler",
      "bitler", "bitlen", "böceğ", "örümceğ", "akreb", "tahtakur", "sivrisine", "çekirge", "larva",
      "kırkayak", "çıyan", "güveler",
    ],
    ifadeler: [
      "arı sür", "arı kovan", "arı sok", "hamam böce", "uğur böce",
    ],
    // "arı" tek başına "arıza", "arıyordum" gibi kelimeleri de yakalardı.
    haric: ["kenet", "kenef", "kenevir"],
  },
  {
    id: "ciplak",
    ad: "Çıplak kalmak",
    aciklama: "Başkalarının önünde çıplak ya da yarı çıplak olduğun rüyalar.",
    kaynak: { tdq: "T14", yuzde: 32.6 },
    kokler: [
      "çıplak", "çırılçıplak", "soyun", "üstsüz", "kıyafetsiz",
      "giysisiz", "donla",
    ],
    ifadeler: [
      "üstümde hiçbir şey", "üzerimde hiçbir şey",
      "üst* hiçbir şey", "kıyafet* .. yok", "elbise* yok", "giysi* yok", "üst* .. bir şey yok",
      "üzer* .. bir şey yok", "anadan doğma", "giyinmeyi unut", "kıyafet* giymeyi unut",
      "iç çamaşır* .. kal",
    ],
    haric: [],
    haricIfadeler: [
      "çıplak ayak",
    ],
  },
  {
    id: "uygunsuz-giyinmek",
    ad: "Uygunsuz giyinmek",
    aciklama: "Yanlış kıyafetle, pijamayla ya da yarım giyinik bir yere gittiğin rüyalar.",
    kaynak: { tdq: "T13", yuzde: 32.5 },
    kokler: [
      "pijama", "terlik", "kıyafet", "kostüm", "ayakkabısız",
      "eşofman", "yalınayak", "gecelik", "bornoz",
    ],
    ifadeler: [
      "yanlış kıyafet", "ters giy", "tek ayakkabı", "iç çamaşır",
      "ayakkabı* yok", "ayakkabı* .. unut", "yalın ayak", "çıplak ayak", "elbise* .. uygun",
      "uygun giyin", "farklı ayakkabı", "çorap* .. gel", "çorap* .. git",
    ],
    haric: ["kıyafetsiz"],
  },
  {
    id: "yeni-oda",
    ad: "Yeni bir oda keşfetmek",
    aciklama: "Evde daha önce bilmediğin bir oda, kapı ya da geçit bulduğun rüyalar.",
    kaynak: { tdq: "T53", yuzde: 32.3 },
    // "bodrum" tek başına kullanılmadı: Bodrum bir şehir. "Bodrum'da" kesme işaretiyle
    // "bodrum" ve "da" diye ayrıldığı için "bodrumda" sadece bodrum katını yakalar.
    kokler: [
      "bodruma", "bodrumda", "bodrumdan", "bodrumun",
      "mahzen",
    ],
    ifadeler: [
      "yeni bir oda", "yeni oda", "gizli bir oda", "gizli oda",
      "bilmediğim bir oda", "görmediğim bir oda", "bilmediğim bir kapı",
      "gizli bir kapı", "gizli kapı", "gizli geçit", "tavan arası", "bodrum kat",
      "görmediğ* bir kapı", "bilmediğ* bir kapı", "olmayan bir kapı", "olmayan bir oda",
      "kapı keşfet", "oda keşfet", "odalar .. çıktı", "odalar varmış", "oda varmış", "odası varmış",
      "kat* daha var", "dolab* arkasında", "bilmediğ* oda", "bilmediğ* bir oda", "görmediğ* oda",
      "gizli bir geçi", "gizli merdiven", "gizli bir merdiven",
    ],
    haric: [],
  },
  {
    id: "arac-kontrol",
    ad: "Aracın kontrolünü kaybetmek",
    aciklama: "Kullandığın arabanın frenlerinin tutmadığı ya da aracın savrulduğu rüyalar.",
    kaynak: { tdq: "T33", yuzde: 32.0 },
    kokler: [
      "fren", "direksiyon", "savrul", "kaza", "şarampol", "takla",
      "çarpışma", "devrildi", "şoförsüz",
    ],
    ifadeler: [
      "kontrolü kaybet", "kontrolünü kaybet", "yoldan çık",
      "araba* .. duram", "araba* .. çarpt", "araba* .. çarpı", "araba* .. kaydı",
      "araba* .. kayıyor", "araba* .. devril", "araba* .. durdura", "kendi kendine gid",
      "yokuş aşağı",
    ],
    haric: ["kazan", "kazak", "kazara"],
  },
  {
    id: "yemek",
    ad: "Lezzetli yemek",
    aciklama: "Çok güzel bir şey yediğin ya da kalabalık bir sofraya oturduğun rüyalar.",
    kaynak: { tdq: "T5", yuzde: 30.7 },
    kokler: [
      "yemek", "yemeğ", "yedim", "yedik", "yediğ", "yiyor",
      "ziyafet", "sofra", "lezzet", "nefis",
      "pasta", "tatlılar", "dondurma", "çikolata", "börek", "kebap", "pizza",
      "mantı", "baklava", "köfte", "pilav", "çorba", "burger", "hamburger", "makarna", "kurabiye",
      "künefe", "kahvaltı", "atıştır", "lokanta", "restoran", "lahmacun", "patates", "mangal",
      "yiyecek", "yiyip",
    ],
    ifadeler: [
      "karnım* .. doy", "tatlı ye", "açık büfe",
    ],
    // "kek" kökü "kekik" ve "keklik" kelimelerini, "tatlı" kökü "tatlı bir kız" gibi
    // kullanımları da yakalardı.
    haric: [
      "mantık", "mantığ",
    ],
  },
  {
    id: "yangin",
    ad: "Yangın",
    aciklama: "Bir binanın, evin ya da ormanın yandığı rüyalar.",
    kaynak: { tdq: "T34", yuzde: 27.3 },
    // "alev" tek başına kullanılmadı: Alev bir isim, "alevi" de başka bir kelime.
    // "yandı" da tek başına kullanılmadı: "ışık yandı", "canım yandı" yangın değil.
    kokler: [
      "yangın", "alevler", "alevlen", "itfaiye", "duman", "kundak",
      "tutuşuyor",
    ],
    ifadeler: [
      "alev al", "ateş sar", "ateşe ver",
      "ev yan", "evimiz yan", "bina yan", "binalar yan", "orman yan", "her yer yan",
      "perde* .. tutuş", "ev* .. tutuş", "halı* .. tutuş", "yatak* .. tutuş", "alev alev",
      "ateş yayıl", "ateş* .. yayıl", "cayır cayır", "yanıp kül", "kül oldu", "yanan ev",
      "yanan bina", "yanan orman", "ev* yanıyor", "ev* yandı", "ev* yanmış", "bina* yanıyor",
      "bina* yandı", "okul* yanıyor", "okul* yandı", "orman* yanıyor", "orman* yandı",
      "oda* yanıyor", "mutfa* yanıyor", "araba* yanıyor", "her taraf yanıyor",
    ],
    haric: [],
    haricIfadeler: [
      "el ele tutuş",
    ],
  },
  {
    id: "uyku-felci",
    ad: "Uyku felci",
    aciklama: "Uyanık olduğun halde kıpırdayamadığın, yarı uyanık rüyalar.",
    kaynak: { tdq: "T44", yuzde: 27.2 },
    kokler: [
      "karabasan", "albastı", "uyanam",
      "doğrulam",
    ],
    ifadeler: [
      "uyku felc", "yatakta kıpırdayam", "yarı uyanık", "uyanmaya çalış",
      "vücud* .. oynatam", "vücud* .. kıpırdatam", "vücud* .. kımıldatam", "vücud* .. oynat",
      "vücud* .. kıpırd", "vücud* .. hareket", "vücud* .. kımılda", "bedenim* .. oynat",
      "göğs* .. ağırlık", "göğs* .. oturu", "göğs* .. oturdu", "göğs* .. çök", "üstüm* .. çök",
      "üzerim* .. çök", "yatak* .. kalkam", "gözlerim açıktı", "uyanıktım ama",
    ],
    haric: [],
  },
  {
    id: "para-bulmak",
    ad: "Para bulmak",
    aciklama: "Yerde para, bir hazine ya da para dolu bir şey bulduğun rüyalar.",
    kaynak: { tdq: "T10", yuzde: 25.7 },
    // "altın" tek başına kullanılmadı: "altında" kelimesini de yakalardı.
    kokler: [
      "paralar", "parayı", "parayla", "paranın",
      "altınlar", "hazine", "cüzdan", "zengin", "piyango", "ikramiye",
      "tomar", "miras", "milyoner", "loto", "banknot", "külçe", "defineyi",
    ],
    ifadeler: [
      "para bul", "yerde para", "para dolu", "altın dolu", "altın para",
      "altın çık", "altın bul", "sandık* .. altın", "sandık dolu", "bozuk para", "para kazan",
      "para yağ", "para çant", "para* .. çıktı", "çok param", "dolar çık", "dolar bul", "kasa dolu",
    ],
    haric: [],
  },
  {
    id: "buyulu-guc",
    ad: "Büyülü güçler",
    aciklama: "Büyü yaptığın, görünmez olduğun ya da olağanüstü bir gücün olduğu rüyalar.",
    kaynak: { tdq: "T20", yuzde: 24.9 },
    kokler: [
      "büyülü", "büyücü", "büyüyle", "sihir", "telekinez", "ışınlan", "güçlerim",
      "tılsım", "iksir", "asamı", "asamla", "asayla",
    ],
    ifadeler: [
      "süper güç", "büyü yap", "zihin oku", "zihnini oku", "zamanı durdur",
      "görünmez ol",
      "düşün* .. hareket ettir", "zihn* .. hareket", "aklımla .. hareket", "özel güç",
      "doğaüstü güç", "elimden ışık", "ellerimden ışık", "elimden ateş", "ellerimden ateş",
      "zamanı geri", "geleceği gör", "süper kahraman", "duvarlardan geç",
    ],
    haric: [],
  },
  {
    id: "ustun-zeka",
    ad: "Üstün zekâ",
    aciklama: "Herkesten çok şey bildiğin ya da kimsenin çözemediği bir şeyi çözdüğün rüyalar.",
    kaynak: { tdq: "T16", yuzde: 24.4 },
    // "dahi" kullanılmadı: "ben dahi" gibi cümlelerde "bile" anlamında. "zeki" de bir isim.
    kokler: [
      "zekam", "zekiydim", "deha", "formül", "denklem",
      "icat", "dahiydim", "bulmacay", "zekiydi",
    ],
    ifadeler: [
      "her şeyi bil", "bütün soruları bil", "sırrı çöz", "çok zeki", "dâhi gibi",
      "problemi çöz", "problemleri çöz", "bilmeceyi çöz", "şifreyi çöz", "soruları çöz",
      "bütün diller", "tüm diller", "her dili", "kimsenin çözem", "kimsenin anlam", "bana dahi",
      "dahi di", "çok akıllı",
    ],
    haric: [],
  },
  {
    id: "birini-oldurmek",
    ad: "Birini öldürmek",
    aciklama: "Rüyada birini öldürdüğün ya da bir cesedi saklamaya çalıştığın rüyalar.",
    kaynak: { tdq: "T42", yuzde: 24.3 },
    kokler: [
      "öldürdüm", "öldürdük", "öldürüyordum", "öldürmüşt",
      "bıçakladım", "ceset", "cesed", "öldürmüşüm", "boğdum",
    ],
    ifadeler: [
      "katil oldum", "birini öldür", "onu öldür", "cesedi sakla", "cesedi gizle",
      "eller* .. kan", "elim* .. kan", "ölümüne sebep", "ölümüne neden", "cinayet işle",
    ],
    haric: [
      "cesedim",
    ],
  },
  {
    id: "nefes-alamamak",
    ad: "Nefes alamamak",
    aciklama: "Boğulduğun, havasız kaldığın ya da nefesinin kesildiği rüyalar.",
    kaynak: { tdq: "T39", yuzde: 24.2 },
    kokler: [
      "boğul", "nefessiz", "havasız", "soluksuz", "boğucu",
      "tıkandım", "tıkanıyor", "ciğerlerim", "oksijen",
    ],
    ifadeler: [
      "nefes alam", "nefesim kesil", "nefesim daral", "göğsüm sıkış",
      "soluk alam", "boğaz* .. takıl", "havam bit", "hava kalmad", "hava kalmam", "nefesim bit",
      "nefesim yetm", "nefesim tüken", "nefes* .. zorlan", "nefes nefese", "soluğum kesil",
    ],
    haric: [],
  },
  {
    id: "kilitli-kalmak",
    ad: "Kilitli kalmak",
    aciklama: "Bir odaya, hücreye ya da kafese kapatıldığın, dışarı çıkamadığın rüyalar.",
    kaynak: { tdq: "T8", yuzde: 24.0 },
    kokler: [
      "kilitli", "kilitlen", "hapis", "hapse", "hücre", "kafes", "zindan",
      "mahsur", "kapana", "kapatıl", "esir", "çıkam",
      "tutsak", "hapsed", "hapsol", "tutuluyord", "rehin",
    ],
    ifadeler: [
      "kapıyı açam", "dışarı çıkam",
      "asansörde .. kal", "kapı* .. açılmı", "kapı* .. açılmad", "çıkış yok", "çıkış* .. bulam",
      "sıkışıp kal", "içeride kal", "içerde kal", "kapalı kal",
    ],
    haric: ["esirge"],
  },
  {
    id: "kendini-olu",
    ad: "Kendini ölü görmek",
    aciklama: "Kendi cenazeni, mezarını ya da ölü bedenini gördüğün rüyalar.",
    kaynak: { tdq: "T28", yuzde: 23.8 },
    kokler: [
      "cesedim", "cenazem", "mezarım", "tabuttaydım",
      "ölmüştüm", "ölmüşüm",
    ],
    ifadeler: [
      "kendi cenaze", "kendi mezar", "kendimi ölü", "öldükten sonra",
      "ruhum .. çık", "ruhum .. ayrıl", "kendi beden* .. izl", "kendi beden* .. seyr",
      "kendi beden* .. gör", "kendi cesed", "kendi ceset", "kendi ölüm", "bedenimden çık",
      "bedenimden ayrıl", "cansız bedenim", "tabut* .. ben", "tabut* .. kendim", "kendimi yukarıdan",
    ],
    haric: [],
  },
  {
    id: "yakin-yuz",
    ad: "Çok yakında bir yüz",
    aciklama: "Birinin ya da bir şeyin yüzünü birden yüzüne çok yaklaştırdığı rüyalar.",
    kaynak: { tdq: "T45", yuzde: 23.5 },
    kokler: [],
    ifadeler: [
      "yüzüme yakın", "yüzüme yaklaş", "yüzümün dibinde", "burnumun dibinde",
      "suratıma yaklaş", "yüzünü yaklaştır", "suratını yaklaştır", "bir yüz belirdi",
      "yüzüme .. yakın", "yüzümün .. dibinde", "yüzümün .. önünde", "yüzü yüzüm", "suratıma eğil",
      "yüzüme eğil", "üstüme eğil", "burun buruna", "karşımda bana bak", "yüzüme .. değecek",
      "yüzüme .. değiyor", "nefesi yüz", "dibimde biri", "dibime .. gir", "yüz* .. yaklaştır",
    ],
    haric: [],
  },
  {
    id: "yilanlar",
    ad: "Yılanlar",
    aciklama: "Yılanların çıktığı, sana dolandığı ya da seni soktuğu rüyalar.",
    kaynak: { tdq: "T9", yuzde: 22.1 },
    kokler: [
      "yılan", "kobra", "engerek", "piton",
      "sürüngen", "çıngırak", "anakonda", "tıslı", "tıslam",
    ],
    ifadeler: [],
    haric: [],
  },
  {
    id: "bagli-kalmak",
    ad: "Bağlı kalmak",
    aciklama: "İple ya da zincirle bağlandığın, ellerinin bağlı olduğu rüyalar.",
    kaynak: { tdq: "T15", yuzde: 21.4 },
    kokler: [
      "bağlandım", "bağlanmışt", "bağladı", "bağlıydım", "zincir", "kelepçe", "halat", "iple",
      "bağlamış", "bağlıyım", "ipler", "bantlan",
    ],
    ifadeler: [
      "ellerim bağlı", "ellerimi bağla", "kollarım bağlı", "sandalyeye bağla",
      "eller* .. bağla", "eller* .. bağlı", "kollar* .. bağla", "ayaklarım .. bağlı", "ağaca bağla",
      "sandalye* bağlı", "yatağa bağlı",
    ],
    haric: [],
    haricIfadeler: [
      "ayakkabı* .. bağla",
    ],
  },
  {
    id: "deliler",
    ad: "Aklını yitirmiş insanlar",
    aciklama: "Aklını yitirmiş birini gördüğün ya da bir akıl hastanesinde olduğun rüyalar.",
    kaynak: { tdq: "T43", yuzde: 20.0 },
    kokler: [
      "deli", "delir", "çıldır", "tımarhane", "psikiyatr",
      "kaçık", "meczup", "manyak",
    ],
    ifadeler: [
      "akıl hastane", "akıl hastası", "aklını kaçır", "aklını yitir", "aklımı kaçır",
      "aklı* .. yerinde değil", "kafayı ye", "kafayı sıyır", "aklını oynat", "kendi kendine konuş",
      "kendi kendine gül", "akıl sağlığ", "ruh hastası",
    ],
    // "delik", "delikanlı", "delil", "delip", "deliyor" (delmek) "deli" köküyle başlıyor.
    haric: ["delik", "delil", "delice", "delip", "deliyo", "delin"],
  },
  {
    id: "tuvalet",
    ad: "Tuvalet bulamamak",
    aciklama: "Tuvalet aradığın, bulamadığın ya da herkesin içinde tuvalete girmek zorunda kaldığın rüyalar.",
    kaynak: { tdq: "T30", yuzde: 19.2 },
    kokler: [
      "tuvalet", "hela", "çişim", "çişi", "altıma", "pisuvar",
      "lavabo", "wc", "işemek", "işedim", "işiyor", "klozet",
    ],
    ifadeler: [
      "çok sıkışmış", "altımı ısl", "altını ısl",
    ],
    haric: ["helal"],
  },
  {
    id: "dis",
    ad: "Dişlerin dökülmesi",
    aciklama: "Dişlerinin döküldüğü, kırıldığı ya da sallandığı rüyalar.",
    kaynak: { tdq: "T18", yuzde: 18.8 },
    // "diş" tek başına kullanılmadı: "dişi" kelimesini de yakalardı.
    kokler: [
      "dişler", "dişim", "dişimi", "dişini", "dişçi",
      "dişsiz", "dişin", "dişten",
    ],
    ifadeler: [
      "diş dök", "diş kır",
      "azı diş", "diş* dökül",
    ],
    haric: [],
  },
  {
    id: "kasirga",
    ad: "Fırtına ve kasırga",
    aciklama: "Kasırga, hortum ya da şiddetli bir rüzgârın çıktığı rüyalar.",
    kaynak: { tdq: "T22", yuzde: 17.7 },
    // "rüzgar" tek başına kullanılmadı: hafif bir rüzgâr fırtına değil.
    kokler: [
      "kasırga", "hortum", "fırtına", "tayfun", "tornado", "yıldırım",
      "şimşek", "girdap", "sağanak",
    ],
    ifadeler: [
      "şiddetli rüzgar", "sert rüzgar", "rüzgar beni", "rüzgar her şeyi",
      "rüzgar* .. uçur", "rüzgar* .. savur", "rüzgar* .. sürükl", "gök gür", "dolu yağ",
      "şiddetli yağ", "şiddetli bir rüzgar", "kuvvetli rüzgar", "kuvvetli bir rüzgar",
    ],
    haric: [],
  },
  {
    id: "sinema",
    ad: "Sinemada olmak",
    aciklama: "Bir sinemada film izlediğin ya da kendini bir filmin içinde bulduğun rüyalar.",
    kaynak: { tdq: "T41", yuzde: 16.9 },
    // "film" tek başına kullanılmadı: "film gibi bir rüya" sinemada olmak değil.
    kokler: [
      "sinema", "beyazperde", "filmdeydim",
      "başrol", "senaryo", "oyuncuydum", "yönetmen",
    ],
    ifadeler: [
      "film izl", "filmin içinde", "bir filmde", "film set",
      "film* .. oynuyor", "film* .. oyuncu", "film çek", "filmin .. içinde", "perdede kendi",
      "beyaz perde", "kamera karşı",
    ],
    haric: [],
  },
  {
    id: "yari-hayvan",
    ad: "Yarı insan yarı hayvan",
    aciklama: "Yarı insan yarı hayvan bir yaratık, bir canavar ya da kurt adam gördüğün rüyalar.",
    kaynak: { tdq: "T17", yuzde: 16.8 },
    kokler: [
      "yaratık", "canavar", "minotor", "kentaur", "kurtadam",
      "denizkızı", "şahmaran", "ejderha", "toynak", "boynuzlu", "boynuzlar",
    ],
    ifadeler: [
      "yarı insan", "yarı hayvan", "kurt adam", "deniz kızı",
      "keçi ayak", "at ayak", "keçi bacak", "kurt kafa", "köpek kafa", "keçi kafa", "kuş kafa",
      "boğa kafa", "at kafa", "kedi kafa", "hayvan kafa", "insan yüzlü", "insan başlı", "yarı kadın",
      "yarı balık", "yarı at", "yarı keçi", "yarı kurt", "adam* .. kuyruğ", "kadın* .. kuyruğ",
    ],
    haric: [],
  },
  {
    id: "ayna",
    ad: "Aynada kendini görmek",
    aciklama: "Aynaya baktığın ya da yansımanın tuhaf göründüğü rüyalar.",
    kaynak: { tdq: "T19", yuzde: 15.9 },
    kokler: ["ayna", "yansıma", "aksimi"],
    ifadeler: [
      "cam* .. kendi yüz", "cam* .. kendim", "suda .. kendim", "kendi yüzüm",
    ],
    haric: [],
  },
  {
    id: "vahsi-hayvan",
    ad: "Vahşi hayvanlar",
    aciklama: "Aslan, kurt, ayı ya da köpekbalığı gibi vahşi hayvanların çıktığı rüyalar.",
    kaynak: { tdq: "T40", yuzde: 15.9 },
    kokler: [
      "aslan", "kaplan", "ayılar", "ayıyı", "ayının", "kurtlar", "timsah", "köpekbalı",
      "panter", "leopar", "jaguar", "goril", "sırtlan", "vahşi", "yırtıcı", "kuduz", "pençe",
      "puma", "çita", "vaşak", "gergedan", "yabandomuz",
    ],
    ifadeler: [
      "bir =ayı", "ayı* .. saldır", "boz ayı", "kurt sür", "bir =kurt", "fil* .. üzer",
      "boğa* .. üzer", "boğa* .. koş", "boğa* .. kovala", "yaban domuz", "domuz sür", "su aygır",
      "yabani hayvan",
    ],
    haric: [],
    haricIfadeler: [
      "bir ayı aşkın",
    ],
  },
  {
    id: "ucak-dusmesi",
    ad: "Uçak düşmesi",
    aciklama: "Bir uçağın ya da uçan bir aracın düştüğü rüyalar.",
    kaynak: { tdq: "T54", yuzde: 12.8 },
    kokler: [
      "çakıldı", "enkaz",
      "türbülans",
    ],
    ifadeler: [
      "uçak düş", "uçağın düş", "uçağımız düş", "uçak kaza", "uçak çakıl", "helikopter düş",
      "uçak* .. çakıl", "uçağ* .. çakıl", "uçak* .. düş", "uçağ* .. düş", "uçağ* motor",
      "uçak* .. alev", "uçağ* .. alev", "uçak* .. patla", "uçağ* .. patla", "acil iniş",
      "helikopter* .. düş",
    ],
    haric: [],
    haricIfadeler: [
      "enkaz* alt",
    ],
  },
  {
    id: "sel",
    ad: "Sel ve dev dalgalar",
    aciklama: "Sel, tsunami ya da dev dalgaların geldiği rüyalar.",
    kaynak: { tdq: "T21", yuzde: 12.4 },
    // "dalga" tek başına kullanılmadı: "dalga geçti", "dalgaya aldı" alay etmek demek.
    kokler: ["selde", "seller", "tsunami", "dalgalar", "taşkın"],
    ifadeler: [
      "sel bast", "sel basm", "sel gel", "sele kapıl", "su bast", "su basm", "sular yüksel", "dev dalga",
      "dalga* .. üst", "dalga* .. üzer", "dalga* .. yut", "dalga* .. sürükl", "kocaman .. dalga",
      "büyük .. dalga", "sular altında", "suyla dol", "su* .. yüksel", "deniz* .. yüksel",
      "deniz* taş", "nehir* taş", "su doldu",
    ],
    haric: [],
    haricIfadeler: [
      "dalga geç",
    ],
  },
  {
    id: "melek",
    ad: "Melek görmek",
    aciklama: "Bir melek gördüğün ya da bir meleğin seninle konuştuğu rüyalar.",
    kaynak: { tdq: "T51", yuzde: 12.4 },
    // "melek" tek başına kullanılmadı: Melek bir isim.
    kokler: [
      "melekler", "meleğ", "melekti", "başmelek", "cebrail", "azrail",
      "nurani",
    ],
    ifadeler: [
      "bir melek",
      "beyaz kanat", "kanatlı .. varlık", "kanatlı biri", "melek gibi parla", "melek gel",
      "melek gör", "melek bana", "koruyucu mele",
    ],
    haric: [],
  },
  {
    id: "baska-gezegen",
    ad: "Başka bir gezegende olmak",
    aciklama: "Uzayda ya da başka bir gezegende olduğun rüyalar.",
    kaynak: { tdq: "T48", yuzde: 12.3 },
    kokler: [
      "gezegen", "uzay", "galaksi", "astronot", "roket", "mars",
      "jüpiter", "satürn", "venüs", "yörünge",
    ],
    ifadeler: [
      "=uydu", "uydunun üst", "ay da yürü", "ay* .. yüzeyinde", "aya git", "aya ayak", "aya indi",
      "iki güneş", "iki =ay", "dünya değil", "başka bir dünya", "başka dünya", "yerçekimi yok",
    ],
    // "uzayan", "uzayıp" (uzamak) ve "uzaylı" (ayrı tema) "uzay" ile başlıyor.
    haric: ["uzayan", "uzayıp", "uzayarak", "uzayınca", "uzaylı"],
  },
  {
    id: "karsi-cins",
    ad: "Karşı cins olmak",
    aciklama: "Kendini karşı cinsten biri olarak gördüğün rüyalar.",
    kaynak: { tdq: "T25", yuzde: 11.9 },
    kokler: [
      "cinsiyet",
      "erkektim", "kadındım", "bıyıklarım",
    ],
    ifadeler: [
      "kız olmuş", "erkek olmuş", "kadın olmuş", "karşı cins",
      "erkek beden", "kadın beden", "kız beden", "kıza dönüş", "erkeğe dönüş", "kadına dönüş",
      "sakal* .. çık", "kadın kılığ", "erkek kılığ",
    ],
    haric: [],
  },
  {
    id: "tanri",
    ad: "Tanrı'yı görmek",
    aciklama: "Tanrı'yı bir biçimde gördüğün ya da kutsal bir şeyle karşılaştığın rüyalar.",
    kaynak: { tdq: "T52", yuzde: 11.2 },
    // "Allah" kullanılmadı: "Allah'ım", "Allah Allah" gibi ünlemler çok yaygın.
    kokler: [
      "tanrı", "yaradan", "cennet", "peygamber", "kutsal", "dua",
      "kabe", "namaz", "secde", "cehennem", "mahşer", "ahiret",
    ],
    ifadeler: [
      "allah* .. huzur", "allah* .. gör", "allah* .. konuş", "allah* .. seslen", "gökten .. ses",
      "ilahi ışık",
    ],
    haric: [],
  },
  {
    id: "deprem",
    ad: "Deprem",
    aciklama: "Yerin sallandığı, binaların yıkıldığı rüyalar.",
    kaynak: { tdq: "T23", yuzde: 10.8 },
    kokler: [
      "deprem", "sarsıntı", "zelzele", "artçı",
      "avize", "sallanıyorduk",
    ],
    ifadeler: [
      "yer sarsıl", "yer sallan", "bina yıkıl", "binalar yıkıl",
      "yer* .. yarıl", "yer* .. sallan", "ev* yıkılıyor", "ev* yıkıld", "evler yıkıl",
      "duvar* .. çatla", "enkaz* alt", "beşik gibi", "her şey .. sallan", "bina* .. sallan",
      "bina* yıkıl", "bina* çök", "zemin .. sallan",
    ],
    haric: [],
    haricIfadeler: [
      "salıncak* .. sallan",
    ],
  },
  {
    id: "uzayli",
    ad: "Uzaylılar",
    aciklama: "Dünya dışından gelen varlıklarla karşılaştığın rüyalar.",
    kaynak: { tdq: "T47", yuzde: 9.5 },
    kokler: ["uzaylı", "alien", "marslı"],
    ifadeler: [
      "dünya dışı",
      "yeşil .. yaratık", "başka dünya* .. gelen", "başka gezegen* .. gelen",
      "başka bir gezegen* .. gelen", "uzaydan gelen", "dünya* .. istila", "gemilerine al",
      "uzay* .. yaratık",
    ],
    haric: [],
  },
  {
    id: "hayvan-olmak",
    ad: "Hayvan olmak",
    aciklama: "Kendini bir hayvan olarak gördüğün ya da bir hayvana dönüştüğün rüyalar.",
    kaynak: { tdq: "T49", yuzde: 8.0 },
    kokler: [
      "hayvandım", "kuştum", "kediydim",
      "köpektim", "kurttum", "aslandım", "balıktım", "kuyruğum", "patilerim", "pençelerim", "kürküm",
    ],
    ifadeler: [
      "hayvana dönüş", "kuşa dönüş", "kediye dönüş", "köpeğe dönüş", "kurda dönüş",
      "hayvan olmuş", "kuş olmuş",
      "dört ayak", "ben bir =kedi", "ben bir =köpek", "ben bir =kuş", "ben bir =kurt", "kedi olmuş",
      "köpek olmuş", "kurt olmuş", "aslana dönüş", "kurta dönüş", "kelebeğe dönüş", "balığa dönüş",
      "ata dönüş", "yılana dönüş", "böceğe dönüş", "kurbağaya dönüş",
    ],
    haric: [],
  },
  {
    id: "ufo",
    ad: "UFO görmek",
    aciklama: "Gökyüzünde bir UFO ya da uçan daire gördüğün rüyalar.",
    kaynak: { tdq: "T46", yuzde: 7.7 },
    kokler: [
      "ufo",
      "tanımlanam",
    ],
    ifadeler: [
      "uçan daire", "uzay gemisi",
      "gökyüz* .. ışıklı", "ışıklı bir şey", "ışıklı .. cisim", "garip .. cisim", "parlak .. cisim",
      "uçan cisim", "uçan bir cisim", "uçan disk", "gökyüz* .. cisim", "gök* .. garip ışık",
      "uzay arac", "uzay araç",
    ],
    haric: [],
  },
  {
    id: "kurtaj",
    ad: "Kürtaj",
    aciklama: "Kürtaj olduğun ya da bir kürtaja tanık olduğun rüyalar.",
    kaynak: { tdq: "T55", yuzde: 5.1 },
    kokler: ["kürtaj"],
    ifadeler: [
      "çocuğu aldır", "bebeği aldır",
      "bebe* .. aldır", "çocuğ* .. aldır", "hamileliğ* .. son",
    ],
    haric: [],
  },
  {
    id: "nesne-olmak",
    ad: "Bir nesne olmak",
    aciklama: "Kendini bir ağaç, taş ya da başka bir nesne olarak gördüğün rüyalar.",
    kaynak: { tdq: "T26", yuzde: 3.5 },
    kokler: [
      "masaydım", "sandalyeydim", "ağaçtım", "heykeldim", "duvardım", "kitaptım", "köklerim",
    ],
    ifadeler: [
      "ağaca dönüş", "taşa dönüş", "heykele dönüş", "nesneye dönüş",
      "ağaç olmuş", "taş olmuş",
      "ben bir =masa", "ben bir =ağaç", "ben bir =taş", "ben bir =eşya", "ben bir =heykel",
      "eşyaya dönüş", "oyuncağa dönüş", "bitkiye dönüş", "robota dönüş", "çiçeğe dönüş",
      "kitaba dönüş", "kayaya dönüş", "heykel olmuş", "oyuncak olmuş", "saksı olmuş", "lamba olmuş",
      "masa olmuş", "sandalye olmuş", "çiçek olmuş", "kitap olmuş", "robot olmuş", "eşya olmuş",
    ],
    haric: [],
  },
  {
    id: "kotu-guc",
    ad: "Kötü bir güç",
    aciklama: "Kötü bir güçle, bir şeytanla ya da cinle karşılaştığın rüyalar.",
    // T56 sonradan eklenen madde, 2003 çalışmasında yok. Yüzdesi bilinmiyor.
    kaynak: { tdq: "T56", yuzde: null },
    kokler: [
      "şeytan", "iblis", "cinler", "cinlerin", "cinin", "musallat",
      "lanetli", "lanetlen", "perili", "kötücül", "zebani",
    ],
    ifadeler: [
      "kötü ruh", "kötü bir ruh", "kötü güç", "kötü bir güç", "karanlık güç",
      "kara büyü", "beni ele geçir",
      "içim* cin", "cin gird", "cin çarp", "bir =cin", "cin gör", "kötü .. enerji", "kötü .. varlık",
      "karanlık .. varlık", "karanlık bir şey", "ele geçird", "büyü yapmış",
    ],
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
  "çişim",          // → "cisim"
  "çişi",           // → "cisi" ("cisim" kelimesini yakalardı)
  "kuştum",         // → "kustum"
  "pençe",          // → "pence" ("pencere" kelimesini yakalardı)
  "mars",           // "marş" da "mars" olur
  "donup",          // "dönüp" de "donup" olur
  "dondum",         // "döndüm" de "dondum" olur
  "donduk",         // "döndük" de "donduk" olur
  "ölmüş",          // → "olmuş"
  "ölüyor",         // → "oluyor"
  "ölmüştüm",       // → "olmuştum"
  "ölmüşüm",        // → "olmuşum"
  "ölmüş olan",     // → "olmuş olan"
  "asamı",          // → "aşamı (aşama)"
];
