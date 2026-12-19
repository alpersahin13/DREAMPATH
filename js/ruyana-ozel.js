// "Rüyana özel" önerileri. Tema kartları bir temanın genel önerilerini gösteriyor:
// "okul yıkılıyordu" da "okulda eğlence düzenledim" de aynı okul filmlerini getiriyordu.
// Burada her eserin etiketleri var (okul, eğlence, yıkılma, yangın…). Rüyadan da aynı
// etiketler çıkarılıyor ve rüyayla en çok etiketi ortak olan eserler seçiliyor:
// okul + yıkılma → Carrie, School's Out; okul + eğlence → Dazed and Confused, Superbad.
// Yapay zekâ yok, rüya hiçbir yere gönderilmiyor.
//
// Rüyadan etiket çıkaran üç kaynak:
//   1. Bulunan temalar (js/temalar.js'deki id'ler: okul, yangin, kasirga…)
//   2. Olaylar: js/dreamscape.js'teki DREAMSCAPE_OLAYLAR'ın m alanı. ruyaOlaylari() olumsuz
//      fiilleri saymıyor: "okul yıkılmadı" yıkılma değil.
//   3. Yerler ve şeyler: aşağıdaki RUYA_MOTIF_SOZLUGU (kök kuralları js/dreamscape.js'teki gibi)
//
// Bu dosya sayfada oneriler.js, oneriler-en.js, veri.js ve dreamscape.js'ten SONRA yüklenmeli.

// [etiket, Türkçe kökler, İngilizce kökler]. "=" ile başlayan kök sadece kelimenin kendisi.
const RUYA_MOTIF_SOZLUGU = [
  ["okul", ["okul", "sınıf", "lise", "üniversite", "öğrenci", "teneffüs", "öğretmen", "=ders", "derste", "dersten"], ["school", "classroom", "teacher", "=class", "~student", "universit"]],
  ["parti", ["parti", "eğlen", "kutla", "=balo", "baloda", "baloya", "mezuniyet", "festival", "=dans", "dans ed"],
    ["=party", "parties", "partying", "celebrat", "=prom", "festival", "danc", "birthday"]],
  ["muzik", ["müzik", "konser", "şarkı", "gitar", "piyano", "keman", "davul"], ["music", "concert", "=song", "=songs", "singing", "guitar", "piano", "=band"]],
  ["dugun", ["düğün", "~gelin", "gelinlik", "damat", "nişan", "evlen"], ["wedding", "=bride", "groom", "marri", "=marry"]],
  ["ev", ["~ev"], ["house", "=home"]],
  ["deniz", ["deniz", "okyanus", "sahil", "kumsal", "~plaj", "gemi", "tekne"], ["=sea", "=seas", "ocean", "beach", "=ship", "=ships", "=boat"]],
  ["orman", ["orman"], ["forest", "=woods", "jungle"]],
  ["sehir", ["şehir", "şehr", "sokak", "sokağ", "cadde"], ["=city", "cities", "street", "downtown"]],
  ["hastane", ["hastane", "doktor", "hemşire", "ameliyat", "ambulans"], ["hospital", "doctor", "nurse", "surgery", "ambulance"]],
  ["araba", ["araba", "otomobil", "~taksi", "otoyol", "otoban", "direksiyon"], ["=car", "=cars", "driving", "=drove", "highway"]],
  ["tren", ["tren", "istasyon", "metro", "vagon"], ["=train", "=trains", "station", "subway", "railway"]],
  ["ucak", ["uçak", "uçağ", "havaalan", "havalimanı"], ["=plane", "=planes", "airplane", "airport"]],
  ["aile", ["anne", "baba", "kardeş", "=aile", "ailem", "ailen", "ailesi", "~dede", "=nine", "ninem", "abla", "~abi", "ağabey", "teyze", "amca", "~dayı", "halam", "kuzen", "oğlum", "=kızım"],
    ["mother", "=mom", "=mum", "father", "=dad", "brother", "sister", "family", "grandm", "grandf", "grandpa", "granny", "~aunt", "~uncle", "cousin", "daughter", "=son"]],
  ["arkadas", ["arkadaş"], ["friend"]],
  ["ask", ["sevgili", "=aşk", "aşkım", "aşık", "öpüş", "öptü", "öpüyor", "flört", "hoşlandığım", "sevdiğim", "=eşim", "=eşimle", "kocam"],
    ["lover", "boyfriend", "girlfriend", "=crush", "husband", "=wife", "=kiss", "kissed", "kissing", "=love"]],
  ["kopek", ["köpek", "köpeğ"], ["=dog", "=dogs", "puppy"]],
  ["kedi", ["kedi"], ["=cat", "=cats", "kitten"]],
  ["savas", ["savaş", "asker", "bomba", "=silah", "silahlı", "tüfek", "tabanca", "=tank"], ["=war", "soldier", "=bomb", "bombs", "=gun", "=guns", "army"]],
  ["kar", ["=kar", "karlar", "=karda", "=karla", "kardan", "=kış", "kışın", "=buz", "buzlu"], ["=snow", "snowing", "snowy", "winter", "=ice", "=icy"]],
  ["firtina", ["fırtına", "yağmur", "şimşek", "yıldırım"], ["storm", "=rain", "raining", "thunder", "lightning"]],
  ["dag", ["=dağ", "=dağa", "=dağda", "=dağın", "dağlar", "dağdan", "zirve", "uçurum"], ["mountain", "=summit", "=peak", "cliff"]],
  ["uzay", ["uzay", "gezegen", "roket", "astronot", "galaksi"], ["=space", "planet", "rocket", "astronaut", "galaxy"]],
  ["olum", ["öldü", "ölmüş", "ölüyor", "ölüm", "cenaze", "mezar"], ["=died", "=dead", "funeral", "grave", "death", "dying"]],
  ["labirent", ["labirent", "koridor"], ["labyrinth", "=maze", "corridor", "hallway"]],
  ["otel", ["otel"], ["hotel"]],
];

// Etiketlerin sayfada görünen adları: "Rüyanla ortak: okul, yıkılma".
const MOTIF_ADLARI = {
  okul: D("okul", "school"), parti: D("eğlence", "a party"), muzik: D("müzik", "music"), dugun: D("düğün", "a wedding"),
  ev: D("ev", "a house"), deniz: D("deniz", "the sea"), orman: D("orman", "a forest"), sehir: D("şehir", "a city"),
  hastane: D("hastane", "a hospital"), araba: D("araba", "a car"), tren: D("tren", "a train"), ucak: D("uçak", "a plane"),
  aile: D("aile", "family"), arkadas: D("arkadaş", "a friend"), ask: D("aşk", "love"), kopek: D("köpek", "a dog"),
  kedi: D("kedi", "a cat"), savas: D("savaş", "war"), kar: D("kar", "snow"),
  firtina: D("fırtına", "a storm"), dag: D("dağ", "a mountain"), uzay: D("uzay", "space"),
  olum: D("ölüm", "death"), labirent: D("labirent", "a maze"), otel: D("otel", "a hotel"),
  // olaylar (DREAMSCAPE_OLAYLAR'ın m alanı)
  yikim: D("yıkılma", "collapse"), yangin: D("yangın", "fire"), batmak: D("batma", "sinking"), sel: D("sel", "a flood"),
  ucmak: D("uçma", "flying"), dusmek: D("düşme", "falling"), kovalanmak: D("kovalanma", "a chase"),
  kacmak: D("kaçma", "running away"), yuzmek: D("yüzme", "swimming"), donusum: D("dönüşme", "transformation"),
  kaybolmak: D("kaybolma", "getting lost"), aglamak: D("ağlama", "crying"), gulmek: D("gülme", "laughter"),
  tirmanmak: D("tırmanma", "climbing"), saklanmak: D("saklanma", "hiding"), kavga: D("kavga", "a fight"),
  kaza: D("kaza", "a crash"), "kilitli-kalmak": D("kilitli kalma", "being locked in"),
  // sadece temadan gelen etiketler
  kasirga: D("kasırga", "a tornado"), deprem: D("deprem", "an earthquake"), "ucak-dusmesi": D("uçak düşmesi", "a plane crash"),
  "baska-gezegen": D("başka bir gezegen", "another planet"), "olu-canli": D("ölmüş biri", "someone who died"),
  "vahsi-hayvan": D("vahşi hayvan", "wild animals"), "buyulu-guc": D("büyü", "magic"), uzayli: D("uzaylı", "aliens"),
  yilanlar: D("yılan", "snakes"), "tekrar-denemek": D("baştan denemek", "trying again"),
  "donup-kalmak": D("kıpırdayamamak", "being unable to move"), "cocuk-olmak": D("çocukluk", "childhood"),
};

// Eserler. m: etiketler. Bir eser js/oneriler.js'te zaten varsa yeniden yazılmaz, anahtarıyla
// kullanılır (kapağı ve notu oradan gelir): { ref: "tür|ad|kim", m: […] }.
// Yeni eserlerde alanlar js/oneriler.js'teki gibi; en: notun İngilizcesi, enAd: İngilizce
// arayüzde gösterilecek ad (orijinal ad İngilizce değilse). Kapaklar: kitaplarda Open Library,
// oyunlarda Steam, filmlerde İngilizce Wikipedia'daki afiş.
const RUYANA_OZEL = [
  // Okul
  { tur: "kitap", ad: "Carrie", kim: "Stephen King", yil: 1974, kapak: "https://covers.openlibrary.org/b/id/9256043-M.jpg", m: ["okul", "parti", "yikim", "yangin", "buyulu-guc"],
    not: "Balo gecesi herkesin önünde rezil edilen bir kız, okulu ve bütün kasabayı yakıp yıkıyor.",
    en: "Humiliated in front of everyone at the prom, a girl burns and wrecks the school and the whole town." },
  { tur: "film", ad: "Rock 'n' Roll High School", kim: "Allan Arkush", yil: 1979, kapak: "https://upload.wikimedia.org/wikipedia/en/c/c8/Rock_%27n%27_Roll_High_SchoolPoster.jpg", m: ["okul", "parti", "muzik", "yikim"],
    not: "Ramones hayranı öğrenciler okulu ele geçiriyor. Film okulun havaya uçmasıyla bitiyor.",
    en: "Ramones fans take over their school. The film ends with the school blown up." },
  { tur: "sarki", ad: "School's Out", kim: "Alice Cooper", yil: 1972, m: ["okul", "parti", "yikim"],
    not: "Okulun son günü şarkısı. Sözlerinde okul paramparça oluyor.", en: "The last-day-of-school song. In the lyrics the school is blown to pieces." },
  { tur: "oyun", ad: "Life is Strange", kim: "Dontnod Entertainment", yil: 2015, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/319630/library_600x900.jpg", m: ["okul", "parti", "kasirga", "firtina", "yikim", "tekrar-denemek"],
    not: "Bir sanat okulunda zamanı geri sarabilen bir öğrenci. Okulun partileri ve kasabaya yaklaşan bir kasırga.",
    en: "A student at an art school who can rewind time. School parties and a tornado heading for the town." },
  { tur: "film", ad: "Dazed and Confused", kim: "Richard Linklater", yil: 1993, kapak: "https://upload.wikimedia.org/wikipedia/en/a/af/Dazed_and_Confused_%281993%29_poster.jpg", m: ["okul", "parti", "arkadas"],
    not: "1976'da okulun son günü ve sabaha kadar süren bir parti.", en: "The last day of school in 1976 and a party that lasts until morning." },
  { tur: "film", ad: "Superbad", kim: "Greg Mottola", yil: 2007, kapak: "https://upload.wikimedia.org/wikipedia/en/8/8b/Superbad_Poster.png", m: ["okul", "parti", "arkadas"],
    not: "Liseden mezun olmak üzere olan iki arkadaş bir partiye yetişmeye çalışıyor.", en: "Two friends about to finish high school try to make it to a party." },
  { tur: "film", ad: "Booksmart", kim: "Olivia Wilde", yil: 2019, kapak: "https://upload.wikimedia.org/wikipedia/en/0/09/Booksmart_%282019_film_poster%29.png", m: ["okul", "parti", "arkadas"],
    not: "Lise boyunca hep ders çalışmış iki arkadaş, mezuniyetten önceki gece hiç gitmedikleri partilere gidiyor.",
    en: "Two friends who studied all through high school go to all the parties they missed on the night before graduation." },
  { tur: "film", ad: "Ferris Bueller's Day Off", kim: "John Hughes", yil: 1986, kapak: "https://upload.wikimedia.org/wikipedia/en/9/9b/Ferris_Bueller%27s_Day_Off.jpg", m: ["okul", "parti", "sehir"],
    not: "Hasta numarası yapıp okulu asan bir öğrenci günü Chicago'da eğlenerek geçiriyor.",
    en: "A student fakes being sick, skips school and spends the day having fun in Chicago." },
  { tur: "sarki", ad: "(You Gotta) Fight for Your Right (To Party!)", kim: "Beastie Boys", yil: 1986, m: ["parti", "okul", "aile"],
    not: "Okula geç kalıp gitmek istemeyen, annesine babasına karşı parti hakkını savunan bir genç.",
    en: "A kid who is late for school, doesn't want to go and defends his right to party against his mum and dad." },
  { tur: "film", ad: "Battle Royale", kim: "Kinji Fukasaku", yil: 2000, kapak: "https://upload.wikimedia.org/wikipedia/en/e/eb/Battle_Royale-japanese-film-poster.jpg", m: ["okul", "kavga", "kovalanmak", "deniz"],
    not: "Bir lise sınıfı ıssız bir adaya bırakılıp birbiriyle savaşmaya zorlanıyor.",
    en: "A high school class is left on a deserted island and forced to fight each other." },
  { tur: "oyun", ad: "Bully", kim: "Rockstar Vancouver", yil: 2006, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12200/library_600x900.jpg", m: ["okul", "kavga"],
    not: "Yatılı bir okula gönderilen bir çocuk, okulun zorbalarıyla başa çıkmaya çalışıyor.",
    en: "A boy sent to a boarding school tries to deal with the school's bullies." },
  { ref: "kitap|Harry Potter ve Sırlar Odası|J. K. Rowling", m: ["okul", "yilanlar", "ucmak", "araba"] },
  { tur: "film", ad: "The Faculty", kim: "Robert Rodriguez", yil: 1998, kapak: "https://upload.wikimedia.org/wikipedia/en/7/79/The_Faculty_movie_poster.jpg", m: ["okul", "uzayli", "kovalanmak"],
    not: "Bir lisede öğretmenler birer birer uzaylıların eline geçiyor.", en: "At a high school, the teachers are taken over by aliens one by one." },
  { tur: "film", ad: "Hababam Sınıfı", kim: "Ertem Eğilmez", yil: 1975, kapak: "https://upload.wikimedia.org/wikipedia/en/2/25/HababamClassTheatricalPoster.jpg", m: ["okul", "gulmek"],
    not: "Özel bir lisenin yaramaz son sınıfı ve onları yola getirmeye çalışan öğretmenleri.",
    en: "The unruly final-year class of a private high school and the teachers who try to tame them.", enAd: "Hababam Class" },
  { tur: "kitap", ad: "Normal İnsanlar", orijinal: "Normal People", kim: "Sally Rooney", yil: 2018, kapak: "https://covers.openlibrary.org/b/id/8794265-M.jpg", m: ["okul", "ask"],
    not: "Aynı lisede başlayan, yıllarca kopup yeniden birleşen bir aşk.", en: "A love that starts at school and keeps breaking off and coming back for years." },
  { tur: "kitap", ad: "Batı Cephesinde Yeni Bir Şey Yok", orijinal: "Im Westen nichts Neues", kim: "Erich Maria Remarque", yil: 1929,
    kapak: "https://covers.openlibrary.org/b/id/15566080-M.jpg", m: ["savas", "okul", "arkadas"], not: "Öğretmeninin sözüyle bütün sınıfıyla birlikte savaşa yazılan bir öğrenci.",
    en: "A student who signs up for the war with his whole class because his teacher told them to.", enAd: "All Quiet on the Western Front" },

  // Ev
  { tur: "kitap", ad: "Usher Evinin Çöküşü", orijinal: "The Fall of the House of Usher", kim: "Edgar Allan Poe", yil: 1839, kapak: "https://covers.openlibrary.org/b/id/11838138-M.jpg", m: ["ev", "yikim", "olu-canli", "aile"],
    not: "Anlatıcı kaçarken ev ikiye yarılıp gölün içine gömülüyor.", en: "As the narrator runs away, the house splits in two and sinks into the lake." },
  { ref: "kitap|Rebecca|Daphne du Maurier", m: ["ev", "yangin", "ask"] },
  { ref: "sarki|Burning Down the House|Talking Heads", m: ["ev", "yangin"] },
  { ref: "kitap|Yapraklar Evi|Mark Z. Danielewski", m: ["ev", "labirent", "kaybolmak"] },
  { ref: "oyun|What Remains of Edith Finch|Giant Sparrow", m: ["ev", "aile", "olum"] },
  { tur: "film", ad: "Parazit", orijinal: "Gisaengchung", kim: "Bong Joon-ho", yil: 2019, kapak: "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png", m: ["ev", "sel", "aile", "saklanmak"],
    not: "Zengin bir ailenin evine sızan yoksul bir aile. Bir sağanakta kendi bodrum katlarını su basıyor.",
    en: "A poor family slips into a rich family's house. In a downpour their own basement flat floods.", enAd: "Parasite" },
  { tur: "film", ad: "Yukarı Bak", orijinal: "Up", kim: "Pete Docter", yil: 2009, kapak: "https://upload.wikimedia.org/wikipedia/en/0/05/Up_%282009_film%29.jpg", m: ["ev", "ucmak"],
    not: "Yaşlı bir adam evini binlerce balona bağlayıp uçuruyor.", en: "An old man ties thousands of balloons to his house and flies away in it." },
  { tur: "film", ad: "Evde Tek Başına", orijinal: "Home Alone", kim: "Chris Columbus", yil: 1990, kapak: "https://upload.wikimedia.org/wikipedia/en/7/76/Home_alone_poster.jpg", m: ["ev", "aile", "kavga", "gulmek"],
    not: "Ailesinin evde unuttuğu bir çocuk, evi iki hırsıza karşı tek başına savunuyor.",
    en: "A boy whose family left him at home defends the house against two burglars on his own." },
  { tur: "kitap", ad: "Anne Frank'in Hatıra Defteri", orijinal: "Het Achterhuis", kim: "Anne Frank", yil: 1947, kapak: "https://covers.openlibrary.org/b/id/13526331-M.jpg", m: ["ev", "saklanmak", "savas", "aile"],
    not: "Savaşta bir evin arka odalarında iki yıl saklanan bir kızın günlüğü.",
    en: "The diary of a girl who hid for two years in the back rooms of a house during the war.", enAd: "The Diary of a Young Girl" },
  { tur: "sarki", ad: "Our House", kim: "Madness", yil: 1982, m: ["ev", "aile"] },
  { tur: "oyun", ad: "Gone Home", kim: "The Fullbright Company", yil: 2013, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/232430/library_600x900.jpg", m: ["ev", "aile", "firtina", "kaybolmak"],
    not: "Fırtınalı bir gece eve dönüyorsun. Ev bomboş, ailen ortada yok.", en: "You come home on a stormy night. The house is empty and your family is gone." },
  { tur: "oyun", ad: "This War of Mine", kim: "11 bit studios", yil: 2014, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/282070/library_600x900.jpg", m: ["savas", "ev", "saklanmak", "sehir", "yikim"],
    not: "Kuşatılmış bir şehirde yarı yıkık bir evde saklanıp hayatta kalmaya çalışan siviller.",
    en: "Civilians hiding in a half-ruined house in a city under siege, trying to survive." },
  { ref: "kitap|Dönüşüm|Franz Kafka", m: ["donusum", "aile", "ev"] },
  { ref: "kitap|Oz Büyücüsü|L. Frank Baum", m: ["ev", "kasirga", "ucmak", "kopek"] },

  // Deniz ve su
  { tur: "film", ad: "Titanik", orijinal: "Titanic", kim: "James Cameron", yil: 1997, kapak: "https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png", m: ["deniz", "batmak", "ask"],
    not: "Gemide tanışan iki yolcunun aşkı. Gemi buzdağına çarpıp batıyor.", en: "Two passengers fall in love on a ship. The ship hits an iceberg and sinks." },
  { ref: "kitap|Moby Dick|Herman Melville", m: ["deniz", "batmak", "vahsi-hayvan"] },
  { ref: "kitap|Pi'nin Yaşamı|Yann Martel", m: ["deniz", "batmak", "vahsi-hayvan"] },
  { ref: "film|The Impossible|J. A. Bayona", m: ["deniz", "sel", "aile", "kaybolmak"] },
  { ref: "film|Kusursuz Fırtına|Wolfgang Petersen", m: ["deniz", "firtina", "batmak"] },
  { tur: "sarki", ad: "The Wreck of the Edmund Fitzgerald", kim: "Gordon Lightfoot", yil: 1976, m: ["batmak", "firtina", "deniz"],
    not: "1975'te bir fırtınada batan gerçek bir yük gemisinin hikâyesi.", en: "The story of a real cargo ship that sank in a storm in 1975." },
  { tur: "sarki", ad: "Beyond the Sea", kim: "Bobby Darin", yil: 1959, m: ["deniz", "ask"] },
  { ref: "oyun|Subnautica|Unknown Worlds Entertainment", m: ["deniz", "yuzmek", "baska-gezegen", "kaza"] },
  { tur: "film", ad: "Kayıp Balık Nemo", orijinal: "Finding Nemo", kim: "Andrew Stanton", yil: 2003, kapak: "https://upload.wikimedia.org/wikipedia/en/2/29/Finding_Nemo.jpg", m: ["deniz", "aile", "kaybolmak", "yuzmek"],
    not: "Okyanusta kaybolan oğlunu arayan bir baba balık.", en: "A father fish searching the ocean for his lost son." },
  { tur: "film", ad: "Ponyo", orijinal: "Gake no Ue no Ponyo", kim: "Hayao Miyazaki", yil: 2008, kapak: "https://upload.wikimedia.org/wikipedia/en/5/51/Ponyo.png", m: ["deniz", "sel", "donusum", "cocuk-olmak"],
    not: "İnsan olmak isteyen bir balık kız. Peşinden gelen dev dalgalar kasabayı su altında bırakıyor.",
    en: "A fish girl who wants to become human. The huge waves that follow her leave the town under water." },
  { ref: "oyun|Spiritfarer|Thunder Lotus", m: ["olum", "deniz", "olu-canli"] },
  { ref: "film|Yeni Hayat|Robert Zemeckis", m: ["ucak-dusmesi", "ucak", "deniz", "kaybolmak"] },
  { tur: "kitap", ad: "Fırtına", orijinal: "The Tempest", kim: "William Shakespeare", yil: 1611, kapak: "https://covers.openlibrary.org/b/id/8155661-M.jpg", m: ["firtina", "deniz", "buyulu-guc", "batmak"],
    not: "Bir büyücünün çıkardığı fırtınada gemileri kazaya uğrayanlar onun adasına düşüyor.",
    en: "A magician raises a storm, and the people on a wrecked ship wash up on his island." },
  { ref: "kitap|Sineklerin Tanrısı|William Golding", m: ["ucak-dusmesi", "deniz", "kavga", "kovalanmak"] },

  // Eğlence, düğün
  { ref: "kitap|Muhteşem Gatsby|F. Scott Fitzgerald", m: ["parti", "ask", "araba", "kaza"] },
  { tur: "kitap", ad: "Traumnovelle", kim: "Arthur Schnitzler", yil: 1926, kapak: "https://covers.openlibrary.org/b/id/107771-M.jpg", m: ["parti", "ask", "sehir"],
    not: "Karısının anlattığı bir rüyadan sonra bir doktor gece maskeli, gizli bir partiye giriyor.",
    en: "After his wife tells him a dream, a doctor slips into a secret masked party at night.", enAd: "Dream Story" },
  { tur: "kitap", ad: "Kızıl Ölümün Maskesi", orijinal: "The Masque of the Red Death", kim: "Edgar Allan Poe", yil: 1842, kapak: "https://covers.openlibrary.org/b/id/11860130-M.jpg", m: ["parti", "olum", "saklanmak"],
    not: "Salgından kaçıp bir şatoya kapanan prensin maskeli balosuna Ölüm de geliyor.",
    en: "A prince locks himself in a castle away from a plague, and Death comes to his masked ball." },
  { tur: "film", ad: "Melancholia", kim: "Lars von Trier", yil: 2011, kapak: "https://upload.wikimedia.org/wikipedia/en/7/71/Melancholia_%282011_film_poster%29.png", m: ["dugun", "baska-gezegen", "uzay", "yikim", "aile"],
    not: "Bir düğün gecesiyle başlıyor. Gökyüzünde Dünya'ya çarpacak bir gezegen büyüyor.",
    en: "It starts with a wedding night. In the sky, a planet that will hit the Earth keeps growing." },
  { tur: "film", ad: "Mezun", orijinal: "The Graduate", kim: "Mike Nichols", yil: 1967, kapak: "https://upload.wikimedia.org/wikipedia/en/8/8b/Graduateposter67.jpg", m: ["dugun", "ask", "kacmak"],
    not: "Sonunda bir adam düğünün ortasına dalıp gelinle birlikte kaçıyor.", en: "In the end a man bursts into a wedding and runs away with the bride." },
  { tur: "film", ad: "Düğün Dernek", kim: "Selçuk Aydemir", yil: 2013, kapak: "https://upload.wikimedia.org/wikipedia/en/3/36/D%C3%BC%C4%9F%C3%BCn_Dernek_poster.jpg", m: ["dugun", "aile", "gulmek"],
    not: "Bir köyde düğün hazırlıkları üzerine bir komedi.", en: "A comedy about getting a wedding ready in a village." },
  { ref: "kitap|Kırmızı Pazartesi|Gabriel García Márquez", m: ["dugun", "olum"] },
  { tur: "sarki", ad: "Chapel of Love", kim: "The Dixie Cups", yil: 1964, m: ["dugun", "ask"] },
  { tur: "sarki", ad: "White Wedding", kim: "Billy Idol", yil: 1982, m: ["dugun"] },
  { tur: "sarki", ad: "Dancing Queen", kim: "ABBA", yil: 1976, m: ["parti", "muzik"] },
  { tur: "sarki", ad: "Celebration", kim: "Kool & the Gang", yil: 1980, m: ["parti"] },
  { tur: "sarki", ad: "Happy", kim: "Pharrell Williams", yil: 2013, m: ["gulmek", "parti"] },
  { tur: "film", ad: "Singin' in the Rain", kim: "Stanley Donen ve Gene Kelly", yil: 1952, kapak: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Singin%27_in_the_Rain_%281952_poster%29.jpg/330px-Singin%27_in_the_Rain_%281952_poster%29.jpg", m: ["firtina", "muzik", "ask"],
    not: "Âşık bir adam yağmurun altında şarkı söyleyip dans ediyor.", en: "A man in love sings and dances in the rain." },
  { tur: "film", ad: "Coco", kim: "Lee Unkrich", yil: 2017, kapak: "https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg", m: ["aile", "olu-canli", "olum", "muzik"],
    not: "Müzisyen olmak isteyen bir çocuk, Ölüler Diyarı'nda ailesinin ölmüş büyükleriyle karşılaşıyor.",
    en: "A boy who wants to be a musician meets his family's dead ancestors in the Land of the Dead." },

  // Aşk
  { ref: "film|Hayalet|Jerry Zucker", m: ["ask", "olum", "olu-canli"] },
  { tur: "sarki", ad: "Fly Me to the Moon", kim: "Frank Sinatra", yil: 1964, m: ["ask", "uzay", "ucmak"] },
  { tur: "film", ad: "Gün Doğmadan", orijinal: "Before Sunrise", kim: "Richard Linklater", yil: 1995, kapak: "https://upload.wikimedia.org/wikipedia/en/d/da/Before_Sunrise_poster.jpg", m: ["tren", "ask", "sehir"],
    not: "Trende tanışan iki genç, sabaha kadar Viyana sokaklarında dolaşıyor.", en: "Two young people meet on a train and walk around Vienna until morning." },
  { tur: "kitap", ad: "Anna Karenina", kim: "Lev Tolstoy", yil: 1878, kapak: "https://covers.openlibrary.org/b/id/15381828-M.jpg", m: ["tren", "ask", "olum"],
    not: "Bir tren istasyonunda başlayıp bir trenin altında biten yasak bir aşk.", en: "A forbidden love that begins at a railway station and ends under a train." },
  { tur: "kitap", ad: "Silahlara Veda", orijinal: "A Farewell to Arms", kim: "Ernest Hemingway", yil: 1929, kapak: "https://covers.openlibrary.org/b/id/7226599-M.jpg", m: ["savas", "ask", "hastane"],
    not: "Birinci Dünya Savaşı'nda yaralanan bir askerle onu hastanede bakan hemşirenin aşkı.",
    en: "A soldier wounded in the First World War and the nurse who looks after him in hospital fall in love." },
  { tur: "kitap", ad: "Aynı Yıldızın Altında", orijinal: "The Fault in Our Stars", kim: "John Green", yil: 2012, kapak: "https://covers.openlibrary.org/b/id/7418786-M.jpg", m: ["hastane", "ask", "olum"],
    not: "Kanser hastası iki gencin bir destek grubunda başlayan aşkı.", en: "Two teenagers with cancer fall in love after meeting at a support group." },
  { tur: "sarki", ad: "Ain't No Mountain High Enough", kim: "Marvin Gaye ve Tammi Terrell", yil: 1967, m: ["dag", "ask"] },
  { tur: "sarki", ad: "Last Kiss", kim: "Pearl Jam", yil: 1999, m: ["araba", "kaza", "ask", "olum"],
    not: "Bir araba kazasında sevgilisini kaybeden birinin şarkısı.", en: "Sung by someone who lost the girl he loved in a car crash." },
  { tur: "sarki", ad: "Cry Me a River", kim: "Justin Timberlake", yil: 2002, m: ["aglamak", "ask"] },
  { tur: "sarki", ad: "Ring of Fire", kim: "Johnny Cash", yil: 1963, m: ["yangin", "ask"] },
  { ref: "film|Vertigo|Alfred Hitchcock", m: ["dusmek", "ask", "kovalanmak"] },

  // Şehir
  { tur: "film", ad: "Lost in Translation", kim: "Sofia Coppola", yil: 2003, kapak: "https://upload.wikimedia.org/wikipedia/en/4/4c/Lost_in_Translation_poster.jpg", m: ["sehir", "otel", "kaybolmak"],
    not: "Tokyo'da aynı otelde kalan ve uyuyamayan iki yabancı.", en: "Two strangers staying at the same Tokyo hotel who can't sleep." },
  { ref: "film|Koş Lola Koş|Tom Tykwer", m: ["sehir", "kacmak", "tekrar-denemek", "ask"] },
  { tur: "film", ad: "Blade Runner", kim: "Ridley Scott", yil: 1982, kapak: "https://upload.wikimedia.org/wikipedia/en/9/9f/Blade_Runner_%281982_poster%29.png", m: ["sehir", "firtina", "kovalanmak"],
    not: "Hep yağmur yağan, gecenin bitmediği bir şehirde bir kovalamaca.", en: "A chase through a city where it always rains and the night never ends." },
  { tur: "sarki", ad: "London Calling", kim: "The Clash", yil: 1979, m: ["sehir", "sel"],
    not: "Sözlerinde Londra suların altında kalıyor.", en: "In the lyrics, London is drowning." },
  { tur: "oyun", ad: "Mirror's Edge", kim: "DICE", yil: 2008, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/17410/library_600x900.jpg", m: ["sehir", "kovalanmak", "kacmak", "tirmanmak", "dusmek"],
    not: "Polisten kaçarken şehrin çatılarında koşup binadan binaya atlıyorsun.", en: "You run across the city's rooftops and jump from building to building to escape the police." },
  { ref: "oyun|Stray|BlueTwelve Studio", m: ["kedi", "sehir", "kaybolmak"] },
  { tur: "sarki", ad: "Beat It", kim: "Michael Jackson", yil: 1982, m: ["kavga", "sehir"] },
  { tur: "kitap", ad: "Kar", kim: "Orhan Pamuk", yil: 2002, kapak: "https://covers.openlibrary.org/b/id/6881426-M.jpg", m: ["kar", "sehir"],
    not: "Kar yüzünden üç gün dünyayla bağlantısı kesilen Kars'ta bir şair.", en: "A poet in Kars while snow cuts the city off from the world for three days.", enAd: "Snow" },

  // Orman, dağ, kar
  { tur: "film", ad: "The Blair Witch Project", kim: "Daniel Myrick ve Eduardo Sánchez", yil: 1999, kapak: "https://upload.wikimedia.org/wikipedia/en/2/26/Blair_Witch_Project.jpg", m: ["orman", "kaybolmak"],
    not: "Ormanda kaybolan üç genç, her gece çadırlarının çevresinde bir şey duyuyor.", en: "Three young people get lost in a forest and hear something around their tent every night." },
  { tur: "film", ad: "Apocalypto", kim: "Mel Gibson", yil: 2006, kapak: "https://upload.wikimedia.org/wikipedia/en/6/62/Apocalypto-poster01.jpg", m: ["orman", "kovalanmak", "kacmak"],
    not: "Ormanda peşindeki savaşçılardan kaçan bir adam.", en: "A man running through the jungle from the warriors hunting him." },
  { tur: "sarki", ad: "A Forest", kim: "The Cure", yil: 1980, m: ["orman", "kaybolmak", "kovalanmak"] },
  { ref: "oyun|Firewatch|Campo Santo", m: ["orman", "yangin"] },
  { ref: "oyun|The Forest|Endnight Games", m: ["orman", "ucak-dusmesi", "ucak", "kaybolmak"] },
  { tur: "oyun", ad: "Celeste", kim: "Maddy Makes Games", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/library_600x900.jpg", m: ["dag", "tirmanmak", "kar", "dusmek", "tekrar-denemek"],
    not: "Karlı bir dağa tırmanan bir kız. Her düştüğünde baştan deniyorsun.", en: "A girl climbing a snowy mountain. Every time you fall, you try again." },
  { ref: "oyun|Getting Over It with Bennett Foddy|Bennett Foddy", m: ["tirmanmak", "dusmek", "dag", "tekrar-denemek"] },
  { tur: "oyun", ad: "A Short Hike", kim: "adamgryu", yil: 2019, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1055540/library_600x900.jpg", m: ["dag", "tirmanmak", "ucmak"],
    not: "Bir adadaki dağın tepesine çıkmaya çalışan bir kuş. Yükseklerden süzülerek uçabiliyorsun.",
    en: "A bird trying to reach the top of a mountain on an island. You can glide down from high places." },
  { ref: "oyun|Journey|thatgamecompany", m: ["dag", "ucmak"] },
  { tur: "film", ad: "Karlar Ülkesi", orijinal: "Frozen", kim: "Chris Buck ve Jennifer Lee", yil: 2013, kapak: "https://upload.wikimedia.org/wikipedia/en/0/05/Frozen_%282013_film%29_poster.jpg", m: ["kar", "buyulu-guc", "aile"],
    not: "Dokunduğu her şeyi donduran bir kraliçe ve onu arayan kız kardeşi.", en: "A queen who freezes everything she touches and the sister who goes looking for her." },
  { tur: "film", ad: "Yarından Sonra", orijinal: "The Day After Tomorrow", kim: "Roland Emmerich", yil: 2004, kapak: "https://upload.wikimedia.org/wikipedia/en/5/58/The_Day_After_Tomorrow_movie.jpg", m: ["sel", "kar", "sehir", "kasirga"],
    not: "New York'u önce dev bir dalga basıyor, sonra bütün şehir buz tutuyor.", en: "First a giant wave floods New York, then the whole city freezes." },

  // Yol, araba, tren, uçak
  { tur: "film", ad: "Mad Max: Fury Road", kim: "George Miller", yil: 2015, kapak: "https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg", m: ["araba", "kovalanmak", "kacmak"],
    not: "Çölde bir tankerle kaçan kadınlar ve peşlerindeki araba ordusu.", en: "Women escaping across the desert in a tanker truck, chased by an army of cars." },
  { tur: "film", ad: "Thelma & Louise", kim: "Ridley Scott", yil: 1991, kapak: "https://upload.wikimedia.org/wikipedia/en/8/8f/Thelma_%26_Louise_poster.png", m: ["araba", "kacmak", "kovalanmak", "arkadas"],
    not: "Polisten kaçan iki arkadaş, arabayla bir uçurumun kenarına kadar gidiyor.", en: "Two friends on the run from the police drive all the way to the edge of a canyon." },
  { tur: "kitap", ad: "Yolda", orijinal: "On the Road", kim: "Jack Kerouac", yil: 1957, kapak: "https://covers.openlibrary.org/b/id/34655-M.jpg", m: ["araba", "arkadas"],
    not: "Arkadaşlarıyla arabayla Amerika'yı boydan boya geçen bir genç.", en: "A young man crossing America by car with his friends." },
  { ref: "sarki|Riders on the Storm|The Doors", m: ["firtina", "araba"] },
  { tur: "kitap", ad: "Yol", orijinal: "The Road", kim: "Cormac McCarthy", yil: 2006, kapak: "https://covers.openlibrary.org/b/id/198120-M.jpg", m: ["yikim", "aile", "yangin", "kar"],
    not: "Her şeyin yanıp kül olduğu bir dünyada güneye yürüyen bir baba ile oğlu.", en: "A father and son walking south through a world where everything has burned to ash." },
  { tur: "film", ad: "Kar Küreyici", orijinal: "Snowpiercer", kim: "Bong Joon-ho", yil: 2013, kapak: "https://upload.wikimedia.org/wikipedia/en/b/b4/Snowpiercer_poster.jpg", m: ["tren", "kar", "kavga"],
    not: "Donmuş bir dünyada hiç durmayan bir trende, arka vagonlardan öne doğru bir isyan.",
    en: "On a train that never stops in a frozen world, a revolt moves from the back carriages to the front." },
  { tur: "kitap", ad: "Ginga Tetsudō no Yoru", kim: "Kenji Miyazawa", yil: 1934, m: ["tren", "uzay", "olum", "arkadas"],
    not: "Bir çocuk ve arkadaşı bir gece Samanyolu'nda giden bir trene biniyor.", en: "A boy and his friend board a train that runs along the Milky Way one night.", enAd: "Night on the Galactic Railroad" },
  { tur: "film", ad: "Kaçak", orijinal: "The Fugitive", kim: "Andrew Davis", yil: 1993, kapak: "https://upload.wikimedia.org/wikipedia/en/c/c7/The_Fugitive_movie.jpg", m: ["kacmak", "kovalanmak", "tren", "kaza"],
    not: "Haksız yere suçlanan bir doktor, bindirildiği otobüse tren çarpınca kaçıyor. Peşinde bir polis.",
    en: "A doctor wrongly convicted escapes when a train hits his prison bus, with a marshal on his trail." },
  { tur: "film", ad: "Hachiko: Bir Köpeğin Hikâyesi", orijinal: "Hachi: A Dog's Tale", kim: "Lasse Hallström", yil: 2009, kapak: "https://upload.wikimedia.org/wikipedia/en/b/be/Hachi_poster.jpg", m: ["kopek", "tren", "olum"],
    not: "Sahibi öldükten sonra yıllarca istasyonda onu bekleyen bir köpek.", en: "A dog that waits at the station for years after its owner has died." },
  { tur: "sarki", ad: "Last Train to Clarksville", kim: "The Monkees", yil: 1966, m: ["tren", "ask", "savas"] },
  { tur: "sarki", ad: "Leaving on a Jet Plane", kim: "Peter, Paul and Mary", yil: 1969, m: ["ucak", "ask"] },
  { ref: "kitap|Küçük Prens|Antoine de Saint-Exupéry", m: ["ucak-dusmesi", "ucak", "uzay", "baska-gezegen"] },

  // Aile, ağlama, gülme
  { tur: "film", ad: "Ters Yüz", orijinal: "Inside Out", kim: "Pete Docter", yil: 2015, kapak: "https://upload.wikimedia.org/wikipedia/en/0/0a/Inside_Out_%282015_film%29_poster.jpg", m: ["aglamak", "gulmek", "aile", "sehir"],
    not: "Yeni bir şehre taşınan bir kızın kafasının içinde Neşe ile Üzüntü.", en: "Joy and Sadness inside the head of a girl whose family moves to a new city." },
  { tur: "film", ad: "Babam ve Oğlum", kim: "Çağan Irmak", yil: 2005, kapak: "https://upload.wikimedia.org/wikipedia/en/0/08/Posterbaba.jpg", m: ["aile", "olum", "ev"],
    not: "Hasta bir adam, küçük oğluyla yıllar sonra köydeki baba evine dönüyor.", en: "A sick man goes back to his father's village house with his little son after many years.", enAd: "My Father and My Son" },
  { tur: "sarki", ad: "Father and Son", kim: "Cat Stevens", yil: 1970, m: ["aile"] },
  { tur: "sarki", ad: "Tears in Heaven", kim: "Eric Clapton", yil: 1992, m: ["aglamak", "olum", "aile"],
    not: "Küçük oğlunu kaybeden Clapton'ın ona yazdığı şarkı.", en: "Clapton wrote it for his young son after the boy died." },
  { tur: "sarki", ad: "Boys Don't Cry", kim: "The Cure", yil: 1979, m: ["aglamak", "ask"] },

  // Hayvanlar
  { tur: "kitap", ad: "Baskervillerin Köpeği", orijinal: "The Hound of the Baskervilles", kim: "Arthur Conan Doyle", yil: 1902, kapak: "https://covers.openlibrary.org/b/id/8063264-M.jpg", m: ["kopek", "kovalanmak", "olum"],
    not: "Bataklıkta bir aileyi kuşaklardır kovaladığı söylenen dev bir köpek.", en: "A giant hound said to have hunted one family across the moor for generations." },
  { tur: "sarki", ad: "Hound Dog", kim: "Elvis Presley", yil: 1956, m: ["kopek"] },

  // Savaş, kavga, saklanma
  { tur: "film", ad: "1917", kim: "Sam Mendes", yil: 2019, kapak: "https://thumb.wikimedia.org/wikipedia/en/thumb/f/fe/1917_%282019%29_Film_Poster.jpeg/330px-1917_%282019%29_Film_Poster.jpeg", m: ["savas", "kacmak", "yangin"],
    not: "İki asker bir mesajı yetiştirmek için cephe hattını koşarak geçiyor.", en: "Two soldiers race across the front line to deliver a message in time." },
  { tur: "film", ad: "Ateş Böceklerinin Mezarı", orijinal: "Hotaru no Haka", kim: "Isao Takahata", yil: 1988, kapak: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grave_of_the_Fireflies_Japanese_poster.jpg", m: ["savas", "yangin", "aile"],
    not: "Şehirleri bombalarla yanan iki kardeşin hayatta kalma çabası.", en: "Two siblings trying to survive after their city is burned by bombs.", enAd: "Grave of the Fireflies" },
  { ref: "sarki|Eye of the Tiger|Survivor", m: ["kavga"] },
  { tur: "sarki", ad: "Hide and Seek", kim: "Imogen Heap", yil: 2005, m: ["saklanmak"] },
  { ref: "oyun|Little Nightmares|Tarsier Studios", m: ["saklanmak", "kacmak", "kovalanmak"] },

  // Yangın, sel, yıkım
  { ref: "kitap|Fahrenheit 451|Ray Bradbury", m: ["yangin", "sehir"] },
  { ref: "sarki|When the Levee Breaks|Led Zeppelin", m: ["sel"] },
  { tur: "sarki", ad: "Have You Ever Seen the Rain", kim: "Creedence Clearwater Revival", yil: 1970, m: ["firtina"] },
  { tur: "sarki", ad: "Purple Rain", kim: "Prince", yil: 1984, m: ["firtina"] },

  // Uzay, hastane, dönüşüm
  { ref: "film|Yıldızlararası|Christopher Nolan", m: ["uzay", "aile", "baska-gezegen"] },
  { ref: "sarki|Space Oddity|David Bowie", m: ["uzay", "kaybolmak", "ucmak"] },
  { ref: "oyun|Outer Wilds|Mobius Digital", m: ["uzay", "tekrar-denemek", "yikim"] },
  { tur: "film", ad: "Awakenings", kim: "Penny Marshall", yil: 1990, kapak: "https://upload.wikimedia.org/wikipedia/en/2/2b/Awakenings.jpg", m: ["hastane", "donup-kalmak"],
    not: "Yıllardır kıpırdayamayan hastalar yeni bir ilaçla bir yaz boyunca uyanıyor.", en: "Patients who have been unable to move for years wake up for a summer thanks to a new drug." },
  { tur: "kitap", ad: "Sahilde Kafka", orijinal: "Umibe no Kafuka", kim: "Haruki Murakami", yil: 2002, m: ["kedi", "kacmak", "kaybolmak"],
    not: "Evden kaçan bir çocuk ve kedilerle konuşabilen yaşlı bir adam.", en: "A boy who runs away from home and an old man who can talk to cats.", enAd: "Kafka on the Shore" },
  { tur: "kitap", ad: "Alice Harikalar Diyarında", orijinal: "Alice's Adventures in Wonderland", kim: "Lewis Carroll", yil: 1865, kapak: "https://covers.openlibrary.org/b/id/10527843-M.jpg", m: ["dusmek", "donusum", "kedi", "kaybolmak"],
    not: "Bir tavşan deliğinden düşen kız durmadan büyüyüp küçülüyor. Yolunu sırıtan bir kediye soruyor.",
    en: "A girl falls down a rabbit hole and keeps growing and shrinking. She asks a grinning cat for directions." },
];

// İngilizce arayüzde yeni eserlerin adı ve notu İngilizce olur (js/oneriler-en.js'teki gibi).
// Anahtar Türkçe adla kalır, böylece arşivdeki eser dil değişince kaybolmaz.
for (const eser of RUYANA_OZEL) {
  if (eser.ref) continue;
  eser.anahtar = `${eser.tur}|${eser.ad}|${eser.kim}`;
  if (DIL !== "en") continue;
  const ad = eser.enAd || eser.orijinal || eser.ad;
  eser.orijinal = eser.orijinal && eser.orijinal !== ad ? eser.orijinal : "";
  eser.ad = ad;
  eser.not = eser.en || "";
  eser.kim = eser.kim.replace(/ ve /g, " and ");
}

// Bir eser kaydının kendisi: ref'li kayıtta js/oneriler.js'teki eser. Bulunamazsa null.
function ozelEser(kayit) {
  if (!kayit.ref) return { tur: kayit.tur, eser: kayit };
  const bulunan = eserBul(kayit.ref);
  return bulunan ? { tur: bulunan.tur, eser: bulunan.eser } : null;
}

// Rüyadaki etiketler ve her birinin rüyada hangi kelimelerden geldiği:
// Map(etiket → { yerler: Set(kelimenin bas'ı), guclu }). guclu: temadan ya da olaydan gelen
// etiket; "yıkılma", "yangın" gibi şeyler "ev", "aile" gibi yerlerden ve kişilerden daha çok şey
// söylüyor. sonuclar: ruyaEslestir()'in sonucu.
function ruyaEtiketleri(metin, sonuclar = []) {
  const temiz = (metin || "").normalize("NFC");
  const etiketler = new Map();
  const ekle = (etiket, bas, guclu) => {
    if (!MOTIF_ADLARI[etiket]) return;
    const e = etiketler.get(etiket) || { yerler: new Set(), guclu: false };
    e.yerler.add(bas);
    e.guclu = e.guclu || guclu;
    etiketler.set(etiket, e);
  };
  for (const s of sonuclar) for (const e of s.eslesenler) ekle(s.tema.id, e.bas, true);
  for (const [etiket, yerler] of ruyaOlaylari(temiz, 99).motifYerleri) for (const bas of yerler) ekle(etiket, bas, true);
  const dil = dreamscapeDili(temiz);
  const sade = dil !== "en" && !/[çğıöşüÇĞİÖŞÜ]/.test(temiz);
  const kokler = sozlukKokleri(RUYA_MOTIF_SOZLUGU, sade, dil);
  for (const w of dreamscapeKelimeleri(temiz, dil, sade)) {
    const uyan = kokler.find((x) => kokUyar(w.k, x));
    if (uyan) ekle(uyan.en, w.bas, false);
  }
  return etiketler;
}

// Tek başına eser getirmeyecek kadar genel etiketler: neredeyse her rüyada bir ev ya da aile var.
const GENEL_ETIKETLER = new Set(["ev", "aile", "sehir", "arkadas"]);

// Rüyaya özel öneriler. Bir eserin rüyanın en az iki ayrı kelimesiyle ortak etiketi olmalı:
// tek başına "okul" zaten okul temasının kartında var; "kaçtık" hem kovalanma teması hem kaçma
// olayı olsa da tek kelime. Bir türde böyle eser yoksa, temalarda olmayan bir olayı ya da yeri
// paylaşan eserler gelir ("eğlence", "köpek").
// Sıralama: rüyadan kaç ayrı kelimeyle örtüştüğü, sonra güçlü etiket sayısı, sonra eserin rüyada
// olmayan etiketlerinin azlığı (bir parti rüyasında Carrie değil Gatsby), sonra listedeki sıra.
// Dönen: { etiketler: kartta kullanılan etiketler, rüyadaki sırayla; gruplar: { kitap: [{ eser, ortak }], … } }
function ruyanaOzel(metin, sonuclar = [], sinir = { kitap: 3, film: 3, sarki: 3, oyun: 1 }) {
  const etiketler = ruyaEtiketleri(metin, sonuclar);
  const ilkYer = (e) => Math.min(...etiketler.get(e).yerler);
  const temaIdleri = new Set(sonuclar.map((s) => s.tema.id));
  const adaylar = [];
  RUYANA_OZEL.forEach((kayit, i) => {
    const ortak = kayit.m.filter((e) => etiketler.has(e)).sort((a, b) => ilkYer(a) - ilkYer(b));
    if (!ortak.length) return;
    const bulunan = ozelEser(kayit);
    if (!bulunan) return;
    // Kaç farklı etiket, rüyanın kaç farklı kelimesinden: "okulumdaydım … okul" iki kelime ama tek etiket.
    const kelime = Math.min(ortak.length, new Set(ortak.flatMap((e) => [...etiketler.get(e).yerler])).size);
    const guclu = ortak.filter((e) => etiketler.get(e).guclu).length;
    adaylar.push({ ...bulunan, ortak, kelime, guclu, fazla: kayit.m.length - ortak.length, i });
  });
  adaylar.sort((a, b) => b.kelime - a.kelime || b.guclu - a.guclu || a.fazla - b.fazla || a.i - b.i);

  const gruplar = {};
  const kullanilan = new Set();
  for (const tur of Object.keys(sinir)) {
    const turdekiler = adaylar.filter((a) => a.tur === tur);
    let secilen = turdekiler.filter((a) => a.kelime >= 2);
    if (!secilen.length) secilen = turdekiler.filter((a) => a.ortak.some((e) => !temaIdleri.has(e) && !GENEL_ETIKETLER.has(e)));
    secilen = secilen.slice(0, sinir[tur]);
    if (!secilen.length) continue;
    gruplar[tur] = secilen.map(({ eser, ortak }) => ({ eser, ortak }));
    secilen.forEach((a) => a.ortak.forEach((e) => kullanilan.add(e)));
  }
  const sirali = [...kullanilan].sort((a, b) => ilkYer(a) - ilkYer(b));
  return { etiketler: sirali, gruplar };
}

// "okul, yıkılma ve eğlence"
function etiketListesi(etiketler) {
  const adlar = etiketler.map((e) => MOTIF_ADLARI[e]);
  if (adlar.length < 2) return adlar.join("");
  return adlar.slice(0, -1).join(", ") + D(" ve ", " and ") + adlar[adlar.length - 1];
}
