// DreamPath'in önerileri: her tema için 3 kitap, 3 film, 3 şarkı, 1 oyun.
// Anahtarlar js/temalar.js'deki tema id'leri.
//
// Alanlar:
//   ad       : Uygulamada görünen ad. Türkçe baskısı ya da Türkçe adı varsa o.
//   orijinal : Orijinal ad, Türkçe addan farklıysa. Yoksa alan yok.
//   kim      : Kitapta yazar, filmde yönetmen, şarkıda sanatçı, oyunda yapımcı.
//   yil      : İlk yayın yılı.
//   kapak    : Kapak görselinin adresi. Kitaplarda Open Library, oyunlarda Steam, filmlerde TMDB,
//              şarkılarda şarkının ilk çıktığı albümün kapağı (iTunes). Bulunamayanlarda yok.
//   not      : Eserin temayla bağlantısı. Boş olabilir. Şarkılarda yok, şarkılar adıyla ve albüm kapağıyla gösterilir.

const ONERILER = {
  kovalanmak: {
    kitap: [
      { ad: "Yaşlılara Yer Yok", orijinal: "No Country for Old Men", kim: "Cormac McCarthy", yil: 2005, kapak: "https://covers.openlibrary.org/b/id/9296899-M.jpg", not: "Bulduğu bir çanta para yüzünden, hiç durmayan bir tetikçiden kaçan bir adam." },
      { ad: "Koşan Adam", orijinal: "The Running Man", kim: "Stephen King (Richard Bachman adıyla)", yil: 1982, kapak: "https://covers.openlibrary.org/b/id/14651762-M.jpg", not: "Bir televizyon yarışmasında bütün ülke onu avlamaya çalışıyor." },
      { ad: "Otuz Dokuz Basamak", orijinal: "The Thirty-Nine Steps", kim: "John Buchan", yil: 1915, kapak: "https://covers.openlibrary.org/b/id/93020-M.jpg", not: "Bir cinayetin suçu üstüne kalan adam İskoçya'da hem polisten hem katillerden kaçıyor." },
    ],
    film: [
      { ad: "It Follows", kim: "David Robert Mitchell", yil: 2014, kapak: "https://image.tmdb.org/t/p/w185/iwnQ1JH1wdWrGYkgWySptJ5284A.jpg", not: "Yavaş yürüyen ama asla durmayan bir şey peşinde. Kâbusa en çok benzeyen film." },
      { ad: "Duel", kim: "Steven Spielberg", yil: 1971, kapak: "https://image.tmdb.org/t/p/w185/w9Vk1Txx14vWvACELFYFlixrsfr.jpg", not: "Bir kamyon, nedenini hiç öğrenemediğimiz bir şekilde bir sürücüyü otoyolda kovalıyor." },
      { ad: "Hunt for the Wilderpeople", kim: "Taika Waititi", yil: 2016, kapak: "https://image.tmdb.org/t/p/w185/hkmz9rxgcweizXNElozGeKwmAJE.jpg", not: "Bir çocukla amcası ormanda kaçıyor, peşlerinde bütün ülke. Temanın komik tarafı." },
    ],
    sarki: [
      { ad: "Run Boy Run", kim: "Woodkid", yil: 2013, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/8a/bb/b8/8abbb875-e377-2156-e768-9cf3912faba2/00602537276257.rgb.jpg/200x200bb.jpg" },
      { ad: "Run Like Hell", kim: "Pink Floyd", yil: 1979, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3e/17/ec/3e17ec6d-f980-c64f-19e0-a6fd8bbf0c10/886445635850.jpg/200x200bb.jpg" },
      { ad: "Hunted by a Freak", kim: "Mogwai", yil: 2003, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music/48/ef/0b/mzi.miushoja.tif/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Inside", kim: "Playdead", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/304430/library_600x900.jpg", not: "Sessiz bir çocuk, ormanda ve fabrikalarda peşindeki adamlardan ve köpeklerden kaçıyor." },
    ],
  },

  dusmek: {
    kitap: [
      { ad: "Düşüş", orijinal: "La Chute", kim: "Albert Camus", yil: 1956, kapak: "https://covers.openlibrary.org/b/id/8296477-M.jpg", not: "Köprüden düşen bir kadına yardım etmeyen bir adamın itirafı. Düşmeyi ahlaki bir çöküş olarak anlatıyor." },
      { ad: "Falling Man", kim: "Don DeLillo", yil: 2007, kapak: "https://covers.openlibrary.org/b/id/760439-M.jpg", not: "11 Eylül'de kulelerden düşen adamın fotoğrafından yola çıkıyor." },
      { ad: "Yer Çekimli Karanfil", kim: "Edip Cansever", yil: 1957, not: "Şiir kitabı. Yer çekimine karşı koymak üzerine." },
    ],
    film: [
      { ad: "Vertigo", kim: "Alfred Hitchcock", yil: 1958, kapak: "https://image.tmdb.org/t/p/w185/15uOEfqBNTVtDUT7hGBVCka0rZz.jpg", not: "Yükseklik korkusu olan bir dedektif. Bütün film düşme korkusu üzerine." },
      { ad: "Touching the Void", kim: "Kevin Macdonald", yil: 2003, kapak: "https://image.tmdb.org/t/p/w185/fsydA5H8FSDaYlYWddfMpMpDUX.jpg", not: "Gerçek hikâye. And Dağları'nda bir buz yarığına düşen dağcının hayatta kalması." },
      { ad: "The Fall", kim: "Tarsem Singh", yil: 2006, kapak: "https://image.tmdb.org/t/p/w185/ez7xavvDr5yDz4sSvI55xDp0BoU.jpg", not: "Düşüp yaralanan bir dublörün hastanede bir kız çocuğuna anlattığı rüya gibi bir masal." },
    ],
    sarki: [
      { ad: "Falling", kim: "Julee Cruise", yil: 1989, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/39/67/75/396775b5-242b-9235-f3d9-0a6b6d011f04/075992585927.jpg/200x200bb.jpg" },
      { ad: "Falling", kim: "Haim", yil: 2013, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music2/v4/bb/f1/63/bbf163a7-3c82-8766-a2c5-95669018eed5/886443944930.jpg/200x200bb.jpg" },
      { ad: "Falling Slowly", kim: "Glen Hansard ve Markéta Irglová", yil: 2007, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Features125/v4/b9/ac/45/b9ac459d-73cc-d882-2c80-eedff7767565/dj.uyllvkrw.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Downwell", kim: "Ojiro Fumoto", yil: 2015, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/360740/library_600x900.jpg", not: "Bütün oyun bir kuyunun dibine doğru düşmekten ibaret." },
    ],
  },

  okul: {
    kitap: [
      { ad: "Genç Törless", orijinal: "Die Verwirrungen des Zöglings Törleß", kim: "Robert Musil", yil: 1906, kapak: "https://covers.openlibrary.org/b/id/6804658-M.jpg", not: "Yatılı askeri okulda öğrencilerin birbirine uyguladığı baskı." },
      { ad: "Jakob von Gunten", kim: "Robert Walser", yil: 1909, kapak: "https://covers.openlibrary.org/b/id/717543-M.jpg", not: "Uşak yetiştiren tuhaf bir okulda geçen, rüya gibi bir günlük." },
      { ad: "Beni Asla Bırakma", orijinal: "Never Let Me Go", kim: "Kazuo Ishiguro", yil: 2005, kapak: "https://covers.openlibrary.org/b/id/1047334-M.jpg", not: "Mutlu yatılı okul anıları, sonradan çok karanlık bir şeye dönüşüyor." },
    ],
    film: [
      { ad: "Sınıf", orijinal: "Entre les murs", kim: "Laurent Cantet", yil: 2008, kapak: "https://image.tmdb.org/t/p/w185/8yFgK1YgfrnbsRXTg4Hko98nIUt.jpg", not: "Paris'te bir lise sınıfında bir yıl. Oyuncular gerçek öğrenciler." },
      { ad: "Kuru Otlar Üstüne", kim: "Nuri Bilge Ceylan", yil: 2023, kapak: "https://image.tmdb.org/t/p/w185/mUFpdQSFAch1fMUb9MqHoESpmLS.jpg", not: "Doğu Anadolu'da bir köy okulunda öğretmen olmak." },
      { ad: "İki Dil Bir Bavul", kim: "Orhan Eskiköy ve Özgür Doğan", yil: 2008, kapak: "https://image.tmdb.org/t/p/w185/cNBskddl0GbjNV6o8LwZaab2hrV.jpg", not: "Belgesel. Türkçe bilmeyen çocuklara ders veren genç bir öğretmen." },
    ],
    sarki: [
      { ad: "The Headmaster Ritual", kim: "The Smiths", yil: 1985, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/74/1f/ff/741fff7e-e99e-757d-e600-e19d9df0d078/745099189563.jpg/200x200bb.jpg" },
      { ad: "Teacher", kim: "Jethro Tull", yil: 1970, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music/v4/1a/92/74/1a9274e3-05a0-4322-bcf2-a6ba4dae484a/825646408252.jpg/200x200bb.jpg" },
      { ad: "School", kim: "Nirvana", yil: 1989, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/71/fc/61/71fc6147-fa50-2e25-4e42-db8b45e345ab/Nirvana_Bleach_20th_1425px.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Detention", kim: "Red Candle Games", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/555220/library_600x900.jpg", not: "1960'ların Tayvan'ında, gece okulda mahsur kalan iki öğrencinin korku hikâyesi." },
    ],
  },

  "gec-kalmak": {
    kitap: [
      { ad: "Saatleri Ayarlama Enstitüsü", kim: "Ahmet Hamdi Tanpınar", yil: 1961, kapak: "https://covers.openlibrary.org/b/id/12354821-M.jpg", not: "Saatlerin hep yanlış gittiği bir şehir ve onları ayarlamak için kurulan bir enstitü." },
      { ad: "Momo", kim: "Michael Ende", yil: 1973, kapak: "https://covers.openlibrary.org/b/id/8574580-M.jpg", not: "İnsanların zamanını çalan duman adamlar. Herkes sürekli acele ediyor." },
      { ad: "Einstein'ın Düşleri", orijinal: "Einstein's Dreams", kim: "Alan Lightman", yil: 1992, kapak: "https://covers.openlibrary.org/b/id/746912-M.jpg", not: "Her bölüm, zamanın farklı işlediği bir rüya." },
    ],
    film: [
      { ad: "Koş Lola Koş", orijinal: "Lola rennt", kim: "Tom Tykwer", yil: 1998, kapak: "https://image.tmdb.org/t/p/w185/v0giIi4bTILVhNhJajet3WWY3FA.jpg", not: "20 dakikası olan bir kadın, aynı koşuyu üç kez baştan yaşıyor." },
      { ad: "Sliding Doors", kim: "Peter Howitt", yil: 1998, kapak: "https://image.tmdb.org/t/p/w185/s8VOVTywXZIIHqdEjkCZziH0ebq.jpg", not: "Metroyu yakalamak ya da kaçırmak, iki ayrı hayat." },
      { ad: "Cléo de 5 à 7", kim: "Agnès Varda", yil: 1962, kapak: "https://image.tmdb.org/t/p/w185/oelBStY4xpguaplRv15P3Za7Xsr.jpg", not: "Tahlil sonucunu bekleyen bir kadının iki saati, neredeyse gerçek zamanlı." },
    ],
    sarki: [
      { ad: "Time", kim: "Tom Waits", yil: 1985, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/f7/6f/43/f76f4343-8432-d507-26d9-ba136541085b/23UMGIM74399.rgb.jpg/200x200bb.jpg" },
      { ad: "Last Train Home", kim: "Pat Metheny Group", yil: 1987, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2d/bb/13/2dbb1308-84ad-49a9-3c7b-8a4adfd7ed9d/075597994865_Cover.jpg/200x200bb.jpg" },
      { ad: "Waiting Room", kim: "Fugazi", yil: 1988, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/57/63/ce/5763ce8a-c306-dea5-0dd3-39293b4e94a4/dj.exghwciw.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Minit", kim: "Jan Willem Nijman, Kitty Calis, Jukio Kallio, Dominik Johann", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/609490/library_600x900.jpg", not: "Her hayatın 60 saniye sürüyor. Süre bitmeden bir yere yetişmeye çalışıyorsun." },
    ],
  },

  "yasayan-olu": {
    kitap: [
      { ad: "İvan İlyiç'in Ölümü", kim: "Lev Tolstoy", yil: 1886, kapak: "https://covers.openlibrary.org/b/id/12122757-M.jpg", not: "Ölmek üzere olan bir adam ve çevresindekilerin bunu görmezden gelmesi." },
      { ad: "Sessiz Bir Ölüm", orijinal: "Une mort très douce", kim: "Simone de Beauvoir", yil: 1964, kapak: "https://covers.openlibrary.org/b/id/967116-M.jpg", not: "Annesinin son haftalarını anlatıyor." },
      { ad: "Büyülü Düşünce Yılı", orijinal: "The Year of Magical Thinking", kim: "Joan Didion", yil: 2005, kapak: "https://covers.openlibrary.org/b/id/13693-M.jpg", not: "Eşini birden kaybeden bir yazarın ilk yılı." },
    ],
    film: [
      { ad: "The Farewell", kim: "Lulu Wang", yil: 2019, kapak: "https://image.tmdb.org/t/p/w185/7ht2IMGynDSVQGvAXhAb83DLET8.jpg", not: "Aile, ölümcül hastalığını büyükanneden saklayıp onunla vedalaşmak için sahte bir düğün düzenliyor." },
      { ad: "Tokyo Hikâyesi", orijinal: "Tōkyō monogatari", kim: "Yasujirō Ozu", yil: 1953, kapak: "https://image.tmdb.org/t/p/w185/g2YbTYKpY7N2yDSk7BfXZ18I5QV.jpg", not: "Yaşlı bir çiftin çocuklarını ziyareti ve geç fark edilen bir kayıp." },
      { ad: "Amour", kim: "Michael Haneke", yil: 2012, kapak: "https://image.tmdb.org/t/p/w185/19hyCudualHxCD0GrEngqsi0wBF.jpg", not: "Yaşlı bir adam, karısının yavaş yavaş gidişine bakıyor." },
    ],
    sarki: [
      { ad: "Fourth of July", kim: "Sufjan Stevens", yil: 2015, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ba/61/bc/ba61bcaf-2034-f13e-6f66-fdb578d618dc/656605609966.jpg/200x200bb.jpg" },
      { ad: "Who by Fire", kim: "Leonard Cohen", yil: 1974, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/ef/ca/44/efca444c-6a8d-7034-2e94-7e430b3a5638/dj.uavlisiy.jpg/200x200bb.jpg" },
      { ad: "The Funeral", kim: "Band of Horses", yil: 2006 },
    ],
    oyun: [
      { ad: "That Dragon, Cancer", kim: "Numinous Games", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/419460/header.jpg", not: "Bir anne babanın, kansere yakalanan küçük oğullarıyla geçirdiği zamanı anlatan gerçek bir hikâye." },
    ],
  },

  "tekrar-denemek": {
    kitap: [
      { ad: "Sisifos Söyleni", orijinal: "Le Mythe de Sisyphe", kim: "Albert Camus", yil: 1942, kapak: "https://covers.openlibrary.org/b/id/1014395-M.jpg", not: "Taşı sonsuza kadar yukarı itmek." },
      { ad: "Şato", orijinal: "Das Schloss", kim: "Franz Kafka", yil: 1926, kapak: "https://covers.openlibrary.org/b/id/12605605-M.jpg", not: "Bir adam şatoya ulaşmak için her yolu deniyor ama bir türlü varamıyor." },
      { ad: "Life After Life", kim: "Kate Atkinson", yil: 2013, kapak: "https://covers.openlibrary.org/b/id/7268319-M.jpg", not: "Ursula her öldüğünde hayatına baştan başlıyor ve her seferinde biraz farklı yaşıyor." },
    ],
    film: [
      { ad: "Palm Springs", kim: "Max Barbakow", yil: 2020, kapak: "https://image.tmdb.org/t/p/w185/gnAfqiV7yO3Jq9IntTmwkcaICqc.jpg", not: "Aynı düğün gününde sıkışıp kalan iki kişi." },
      { ad: "Triangle", kim: "Christopher Smith", yil: 2009, kapak: "https://image.tmdb.org/t/p/w185/cRlMrbc4Iof7vN0ZqHwJnMBYBLi.jpg", not: "Bir gemide aynı korkunç günü defalarca yaşayan bir kadın." },
      { ad: "Timecrimes", orijinal: "Los cronocrímenes", kim: "Nacho Vigalondo", yil: 2007, kapak: "https://image.tmdb.org/t/p/w185/zdxQRP7mzczMJBwKnv8MCPRq7rQ.jpg", not: "Bir adam aynı saati tekrar tekrar düzeltmeye çalışıp her şeyi daha da karıştırıyor." },
    ],
    sarki: [
      { ad: "Once in a Lifetime", kim: "Talking Heads", yil: 1980, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music/87/5f/5b/mzi.zzquknhm.jpg/200x200bb.jpg" },
      { ad: "Do It Again", kim: "Steely Dan", yil: 1972, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/08/f3/f1/08f3f17c-e92a-516f-57c0-0a5d250c6cdc/22UM1IM01200.rgb.jpg/200x200bb.jpg" },
      { ad: "Sisyphus", kim: "Andrew Bird", yil: 2019, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/3c/60/50/3c60503d-4856-746a-12ab-606cae13065a/18CRGIM07876.rgb.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Outer Wilds", kim: "Mobius Digital", yil: 2019, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/library_600x900.jpg", not: "Güneş her 22 dakikada bir patlıyor, sen de her seferinde aynı sabaha uyanıp yeniden deniyorsun." },
    ],
  },

  ucmak: {
    kitap: [
      { ad: "Gece Uçuşu", orijinal: "Vol de nuit", kim: "Antoine de Saint-Exupéry", yil: 1931, kapak: "https://covers.openlibrary.org/b/id/116397-M.jpg", not: "İlk gece posta uçuşlarını yapan pilotlar." },
      { ad: "Solomon'un Şarkısı", orijinal: "Song of Solomon", kim: "Toni Morrison", yil: 1977, kapak: "https://covers.openlibrary.org/b/id/9317262-M.jpg", not: "Uçarak Afrika'ya döndüğü anlatılan bir atanın efsanesi." },
      { ad: "Kocaman Kanatlı İhtiyar Adam", orijinal: "Un señor muy viejo con unas alas enormes", kim: "Gabriel García Márquez", yil: 1968, kapak: "https://covers.openlibrary.org/b/id/4543341-M.jpg", not: "Kısa öykü. Bir köyün avlusuna kanatlı yaşlı bir adam düşüyor." },
    ],
    film: [
      { ad: "Birdy", kim: "Alan Parker", yil: 1984, kapak: "https://image.tmdb.org/t/p/w185/weIn0Huxx4SQU8PB5ZggzA4PLIE.jpg", not: "Kuş olmak ve uçmak isteyen bir genç, savaştan sonra gerçeklikten kopuyor." },
      { ad: "Rüzgâr Yükseliyor", orijinal: "Kaze tachinu", kim: "Hayao Miyazaki", yil: 2013, kapak: "https://image.tmdb.org/t/p/w185/jfwSexzlIzaOgxP9A8bTA6t8YYb.jpg", not: "Rüyalarında uçaklar tasarlayan bir mühendis." },
      { ad: "Fly Away Home", kim: "Carroll Ballard", yil: 1996, kapak: "https://image.tmdb.org/t/p/w185/obcQJkZB2OsRxd5GWIcQ5Qjv4YW.jpg", not: "Bir kız, küçük bir uçakla kazlara göç yolunu gösteriyor." },
    ],
    sarki: [
      { ad: "Fly", kim: "Nick Drake", yil: 1970, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/f5/94/72/f59472e7-54ff-9b04-6dcd-88055bdebf29/23UMGIM85119.rgb.jpg/200x200bb.jpg" },
      { ad: "Feeling Gravity's Pull", kim: "R.E.M.", yil: 1985, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/f0/9c/88/f09c8861-a12e-232d-16f2-004bf27ba8be/13UABIM11616.rgb.jpg/200x200bb.jpg" },
      { ad: "Flightless Bird, American Mouth", kim: "Iron & Wine", yil: 2007, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/05/00/ab/0500abe0-af92-181d-a1cc-69892cc98d7b/IronAndWine_TheShepherdsDog_1425px.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "AER: Memories of Old", kim: "Forgotten Key", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/331870/library_600x900.jpg", not: "Bir kuşa dönüşüp gökyüzünde yüzen adalar arasında uçuyorsun." },
    ],
  },

  "varlik-hissetmek": {
    kitap: [
      { ad: "Yürek Burgusu", orijinal: "The Turn of the Screw", kim: "Henry James", yil: 1898, kapak: "https://covers.openlibrary.org/b/id/181493-M.jpg", not: "Bir mürebbiye evde hayaletler görüyor, ama gerçekten var mılar, belli değil." },
      { ad: "The Woman in Black", kim: "Susan Hill", yil: 1983, kapak: "https://covers.openlibrary.org/b/id/9959894-M.jpg", not: "Issız bir evde siyahlı bir kadının varlığı." },
      { ad: "Yapraklar Evi", orijinal: "House of Leaves", kim: "Mark Z. Danielewski", yil: 2000, kapak: "https://covers.openlibrary.org/b/id/6450442-M.jpg", not: "İçi dışından büyük olan bir ev. Kitabın sayfa düzeni bile tuhaf." },
    ],
    film: [
      { ad: "Diğerleri", orijinal: "The Others", kim: "Alejandro Amenábar", yil: 2001, kapak: "https://image.tmdb.org/t/p/w185/p8g1vlTvpM6nr2hMMiZ1fUlKF0D.jpg", not: "Bir anne, evde onlardan başka birilerinin olduğundan emin." },
      { ad: "A Ghost Story", kim: "David Lowery", yil: 2017, kapak: "https://image.tmdb.org/t/p/w185/rp5JPIyZi9sMob15l46zNQLe5cO.jpg", not: "Hayaletin gözünden, neredeyse sessiz bir film." },
      { ad: "The Nightmare", kim: "Rodney Ascher", yil: 2015, kapak: "https://image.tmdb.org/t/p/w185/ldof0L20WKBt4H6GKQ6aSHSmsk5.jpg", not: "Belgesel. Uyku felci yaşayanlar odadaki \"gölge adamı\" anlatıyor." },
    ],
    sarki: [
      { ad: "Ghosts", kim: "Japan", yil: 1981, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/4c/ef/58/4cef5804-81e8-7a53-4104-fa970a4f4e26/05099924298551.jpg/200x200bb.jpg" },
      { ad: "Haunted", kim: "Poe", yil: 2000, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music/14/02/b0/mzi.zvzxacmk.jpg/200x200bb.jpg" },
      { ad: "Is There Anybody Out There?", kim: "Pink Floyd", yil: 1979, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3e/17/ec/3e17ec6d-f980-c64f-19e0-a6fd8bbf0c10/886445635850.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Visage", kim: "SadSquare Studio", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/594330/library_600x900.jpg", not: "Boş bir evde, görmediğin ama orada olduğunu hissettiğin bir şeyle baş başasın." },
    ],
  },

  sinav: {
    kitap: [
      { ad: "Çarklar Arasında", orijinal: "Unterm Rad", kim: "Hermann Hesse", yil: 1906, kapak: "https://covers.openlibrary.org/b/id/14029720-M.jpg", not: "Sınav baskısı altında ezilen başarılı bir öğrenci." },
      { ad: "Dava", orijinal: "Der Process", kim: "Franz Kafka", yil: 1925, kapak: "https://covers.openlibrary.org/b/id/997423-M.jpg", not: "Neyle suçlandığını bilmeden yargılanan bir adam. Hazırlanamadığın bir sınava benziyor." },
      { ad: "Sırça Fanus", orijinal: "The Bell Jar", kim: "Sylvia Plath", yil: 1963, kapak: "https://covers.openlibrary.org/b/id/8477115-M.jpg", not: "Başarılı bir öğrencinin bir yaz içinde çöküşü." },
    ],
    film: [
      { ad: "Exam", kim: "Stuart Hazeldine", yil: 2009, kapak: "https://image.tmdb.org/t/p/w185/i1J2zBCyOQJKsQipqJ0qXERC1Ma.jpg", not: "Sekiz aday bir odada, önlerinde boş bir kâğıt ve 80 dakika." },
      { ad: "Bad Genius", kim: "Nattawut Poonpiriya", yil: 2017, kapak: "https://image.tmdb.org/t/p/w185/g1gW6DQ7QFocDn24QBOZqoYpd3O.jpg", not: "Bir sınavda kopya, soygun filmi gibi." },
      { ad: "Sınav", kim: "Ömer Faruk Sorak", yil: 2006, kapak: "https://image.tmdb.org/t/p/w185/t53xz110VXSYtBciCuRkYvZsw9Z.jpg", not: "Üniversite sınavından önce soruları çalmaya çalışan öğrenciler." },
    ],
    sarki: [
      { ad: "Pressure", kim: "Billy Joel", yil: 1982, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c7/46/f6/c746f6f7-b73e-147b-a0a2-687dc60ef823/dj.guhrrlue.jpg/200x200bb.jpg" },
      { ad: "Wonderful World", kim: "Sam Cooke", yil: 1960, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/ac/f9/67/acf96755-6548-014b-cedf-250091a8bed4/886445093063.jpg/200x200bb.jpg" },
      { ad: "Nervous Breakdown", kim: "Black Flag", yil: 1978 },
    ],
    oyun: [
      { ad: "Night in the Woods", kim: "Infinite Fall", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/481510/library_600x900.jpg", not: "Üniversiteyi bırakıp memleketine dönen Mae, başarısız olmanın utancıyla yüzleşiyor." },
    ],
  },

  saldiri: {
    kitap: [
      { ad: "Misery", kim: "Stephen King", yil: 1987, kapak: "https://covers.openlibrary.org/b/id/8259296-M.jpg", not: "Kaza geçiren yazar, onu kurtaran hayranının evinde esir." },
      { ad: "Koleksiyoncu", orijinal: "The Collector", kim: "John Fowles", yil: 1963, kapak: "https://covers.openlibrary.org/b/id/3329936-M.jpg", not: "Kaçırılan bir genç kadın." },
      { ad: "Cujo", kim: "Stephen King", yil: 1981, kapak: "https://covers.openlibrary.org/b/id/8570003-M.jpg", not: "Bir anneyle çocuğu, kuduz bir köpek yüzünden arabada mahsur." },
    ],
    film: [
      { ad: "Wait Until Dark", kim: "Terence Young", yil: 1967, kapak: "https://image.tmdb.org/t/p/w185/cNW3ewCB52KkxzSE47PcE5Bqvmr.jpg", not: "Kör bir kadın, evine giren adamlara karşı tek başına." },
      { ad: "Green Room", kim: "Jeremy Saulnier", yil: 2015, kapak: "https://image.tmdb.org/t/p/w185/evZicaR7nXe4LiD9G6QYTorcJGO.jpg", not: "Bir grup, konser verdikleri yerde bir odaya kapatılıp kuşatılıyor." },
      { ad: "Funny Games", kim: "Michael Haneke", yil: 1997, kapak: "https://image.tmdb.org/t/p/w185/48uCNgdyYIoN4ayWjTpLaqSDcWI.jpg", not: "Bir aileyi tatil evinde iki kibar genç rehin alıyor. Ağır bir film." },
    ],
    sarki: [
      { ad: "Fight Test", kim: "The Flaming Lips", yil: 2002, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/f9/a7/ef/f9a7ef63-ba6e-a0d5-e409-5c27fb766b0b/093624876137.jpg/200x200bb.jpg" },
      { ad: "Knife", kim: "Grizzly Bear", yil: 2006, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5e/ba/8f/5eba8f49-ca0d-28cf-a361-080d4f2b9a9d/mzi.iixiooal.jpg/200x200bb.jpg" },
      { ad: "The Guns of Brixton", kim: "The Clash", yil: 1979, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/45/d7/17/45d71740-b204-de23-3f9e-f2f823296f1d/886443520721.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Darkwood", kim: "Acid Wizard Studio", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/274520/library_600x900.jpg", not: "Gündüz evini güçlendiriyorsun, gece ormandan gelen saldırılara karşı sabaha kadar dayanmaya çalışıyorsun." },
    ],
  },

  "donup-kalmak": {
    kitap: [
      { ad: "Kelebek ve Dalgıç", orijinal: "Le Scaphandre et le Papillon", kim: "Jean-Dominique Bauby", yil: 1997, kapak: "https://covers.openlibrary.org/b/id/974979-M.jpg", not: "Sadece sol gözünü kırpabilen bir adam, kitabı göz kırparak yazdırdı." },
      { ad: "Johnny Askere Gitti", orijinal: "Johnny Got His Gun", kim: "Dalton Trumbo", yil: 1939, kapak: "https://covers.openlibrary.org/b/id/12719037-M.jpg", not: "Savaşta kollarını, bacaklarını, sesini kaybeden bir asker, hareket edemeden düşünüyor." },
      { ad: "The Premature Burial", kim: "Edgar Allan Poe", yil: 1844, kapak: "https://covers.openlibrary.org/b/id/11239784-M.jpg", not: "Kısa öykü. Diri diri gömülmek, kıpırdayamamak ve sesini duyuramamak korkusu." },
    ],
    film: [
      { ad: "Buried", kim: "Rodrigo Cortés", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/lQP2sZngXzjh3NDIWzo9OVK5YVh.jpg", not: "Bütün film, tabuta kapatılmış bir adam." },
      { ad: "İçimdeki Deniz", orijinal: "Mar adentro", kim: "Alejandro Amenábar", yil: 2004, kapak: "https://image.tmdb.org/t/p/w185/mQW1JJKCUg02cmWBzr9JFu9vM1V.jpg", not: "Felçli bir adamın gerçek hikâyesi. Hayalinde pencereden uçup denize gidiyor." },
      { ad: "Jacob's Ladder", kim: "Adrian Lyne", yil: 1990, kapak: "https://image.tmdb.org/t/p/w185/ufLcHIi1aXjjH8MediAMvnwDsVI.jpg", not: "Rüya ile gerçek arasında sıkışıp kalan bir adam." },
    ],
    sarki: [
      { ad: "How to Disappear Completely", kim: "Radiohead", yil: 2000, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/bd/8e/13/bd8e1358-b367-a689-cb84-cebd0b067dc4/634904078263.png/200x200bb.jpg" },
      { ad: "Silent Shout", kim: "The Knife", yil: 2006, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/dd/21/98/dd2198d3-7d38-f3ee-4801-efecfd25b024/5060236630209_1.jpg/200x200bb.jpg" },
      { ad: "Svefn-g-englar", kim: "Sigur Rós", yil: 1999, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/f7/34/fd/f734fd6c-aeca-8052-825c-706d1c665a8b/190296941856.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Amnesia: The Dark Descent", kim: "Frictional Games", yil: 2010, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/57300/library_600x900.jpg", not: "Savaşamıyorsun, sadece saklanabiliyorsun. Yaratığa bakmak bile aklını kaybettiriyor." },
    ],
  },

  "olu-canli": {
    kitap: [
      { ad: "Pedro Páramo", kim: "Juan Rulfo", yil: 1955, kapak: "https://covers.openlibrary.org/b/id/5419076-M.jpg", not: "Babasını aramaya giden bir adam, kasabadaki herkesin çoktan ölmüş olduğunu yavaş yavaş anlıyor." },
      { ad: "Arafta", orijinal: "Lincoln in the Bardo", kim: "George Saunders", yil: 2017, kapak: "https://covers.openlibrary.org/b/id/7909378-M.jpg", not: "Lincoln, ölen oğlunun mezarını ziyaret ediyor. Mezarlıktaki ölüler konuşuyor." },
      { ad: "Sevilen", orijinal: "Beloved", kim: "Toni Morrison", yil: 1987, kapak: "https://covers.openlibrary.org/b/id/8261367-M.jpg", not: "Ölmüş bir kız çocuğu, yıllar sonra genç bir kadın olarak eve geri geliyor." },
    ],
    film: [
      { ad: "Truly Madly Deeply", kim: "Anthony Minghella", yil: 1990, kapak: "https://image.tmdb.org/t/p/w185/jjLEXLTXfJPYtl31knRS8bjclf0.jpg", not: "Yas tutan bir kadının ölen sevgilisi bir gün evde beliriyor." },
      { ad: "Uncle Boonmee Who Can Recall His Past Lives", kim: "Apichatpong Weerasethakul", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/kPFkC9EBvllCIuDTR7A0DSEK6gJ.jpg", not: "Akşam yemeğinde ölmüş karısı sofraya oturuyor." },
      { ad: "After Life", orijinal: "Wandafuru raifu", kim: "Hirokazu Kore-eda", yil: 1998, kapak: "https://image.tmdb.org/t/p/w185/bs2M1hqAQl5LeAOPPRV4drwouZS.jpg", not: "Ölenler sonsuza kadar yanlarına alacakları tek bir anıyı seçiyor." },
    ],
    sarki: [
      { ad: "Bright Horses", kim: "Nick Cave & The Bad Seeds", yil: 2019, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/13/54/56/135456fb-4061-84ad-f75a-90ec8b0bc612/5056167114802_1.jpg/200x200bb.jpg" },
      { ad: "Death with Dignity", kim: "Sufjan Stevens", yil: 2015, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ba/61/bc/ba61bcaf-2034-f13e-6f66-fdb578d618dc/656605609966.jpg/200x200bb.jpg" },
      { ad: "Real Death", kim: "Mount Eerie", yil: 2017, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music91/v4/d7/33/56/d7335696-926b-a533-dd7c-2b8ee2d6a370/191018729622.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Spiritfarer", kim: "Thunder Lotus", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/972660/library_600x900.jpg", not: "Ölmüş insanların ruhlarını gemine alıp son yolculuklarına götürüyorsun. Gitmeden önce onlarla yaşıyor, konuşuyorsun." },
    ],
  },

  "cocuk-olmak": {
    kitap: [
      { ad: "Okyanus Yolun Sonunda", orijinal: "The Ocean at the End of the Lane", kim: "Neil Gaiman", yil: 2013, kapak: "https://covers.openlibrary.org/b/id/7258156-M.jpg", not: "Bir cenaze için çocukluk evine dönen adam, unuttuğu şeyleri hatırlıyor." },
      { ad: "Karahindiba Şarabı", orijinal: "Dandelion Wine", kim: "Ray Bradbury", yil: 1957, kapak: "https://covers.openlibrary.org/b/id/14831327-M.jpg", not: "On iki yaşında bir çocuğun yazı." },
      { ad: "Sevgili Arsız Ölüm", kim: "Latife Tekin", yil: 1983, kapak: "https://covers.openlibrary.org/b/id/5697756-M.jpg", not: "Köyden kente göçen bir ailenin çocukları. Gerçek ile masal karışık." },
    ],
    film: [
      { ad: "Petite Maman", kim: "Céline Sciamma", yil: 2021, kapak: "https://image.tmdb.org/t/p/w185/fMghdAE1eRk8PdpDftsA574zs0S.jpg", not: "Sekiz yaşında bir kız, ormanda kendi yaşındaki annesiyle karşılaşıyor." },
      { ad: "Bal", kim: "Semih Kaplanoğlu", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/1zeG8HGIJI4ae9SI7SGHhHc7pzG.jpg", not: "Babası kaybolan küçük bir çocuğun gözünden." },
      { ad: "El espíritu de la colmena", kim: "Víctor Erice", yil: 1973, kapak: "https://image.tmdb.org/t/p/w185/o6pUTkoCh4r6EA2dHNFKA40OmH2.jpg", not: "Frankenstein filmini izleyen küçük bir kız, canavarı aramaya başlıyor." },
    ],
    sarki: [
      { ad: "Kentucky Avenue", kim: "Tom Waits", yil: 1978, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d3/f3/e0/d3f3e036-e38a-19b7-58e3-cd948e63006f/0045778757008.png/200x200bb.jpg" },
      { ad: "Neighborhood #1 (Tunnels)", kim: "Arcade Fire", yil: 2004, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2b/09/6e/2b096e8c-ae65-fc42-a4b1-19abb4100433/886446576442.jpg/200x200bb.jpg" },
      { ad: "Childhood", kim: "Michael Jackson", yil: 1995, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c5/8d/b1/c58db1f1-0249-7a52-b58c-6f4eb145b06a/884977149166.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Among the Sleep", kim: "Krillbite Studio", yil: 2014, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/250620/library_600x900.jpg", not: "İki yaşında bir çocuksun. Gece evde annesini arayan bir bebeğin gözünden." },
    ],
  },

  oldurulmek: {
    kitap: [
      { ad: "Kırmızı Pazartesi", orijinal: "Crónica de una muerte anunciada", kim: "Gabriel García Márquez", yil: 1981, kapak: "https://covers.openlibrary.org/b/id/8489859-M.jpg", not: "Bütün kasaba onun öldürüleceğini biliyor, sadece kendisi bilmiyor." },
      { ad: "Soğukkanlılıkla", orijinal: "In Cold Blood", kim: "Truman Capote", yil: 1966, kapak: "https://covers.openlibrary.org/b/id/228066-M.jpg", not: "Gerçek olay. Kansas'ta öldürülen bir ailenin hikâyesi." },
      { ad: "The Third Policeman", kim: "Flann O'Brien", yil: 1967, kapak: "https://covers.openlibrary.org/b/id/296165-M.jpg", not: "Anlatıcı ölmüş ama bunu bilmiyor. Saçma ve rüya gibi bir kitap." },
    ],
    film: [
      { ad: "Happy Death Day", kim: "Christopher Landon", yil: 2017, kapak: "https://image.tmdb.org/t/p/w185/cTaEIUYTt52ooq9quVbAQ7NpGwo.jpg", not: "Her gün öldürülüp aynı sabaha uyanmak." },
      { ad: "Spoorloos", kim: "George Sluizer", yil: 1988, kapak: "https://image.tmdb.org/t/p/w185/cyOC0KO1aMikFHPBnZ0OG63TLzO.jpg", not: "Kaybolan sevgilisinin başına ne geldiğini öğrenmeye takıntılı bir adam." },
      { ad: "Carnival of Souls", kim: "Herk Harvey", yil: 1962, kapak: "https://image.tmdb.org/t/p/w185/9ddPGH7kMe81xznwIKCt17VFUPi.jpg", not: "Bir kazadan sağ kurtulan kadın, hâlâ hayatta olup olmadığından şüphe ediyor." },
    ],
    sarki: [
      { ad: "Where the Wild Roses Grow", kim: "Nick Cave & Kylie Minogue", yil: 1995, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/66/93/b2/6693b269-ff76-a922-2c92-4a1a9814cad0/4099964131802.jpg/200x200bb.jpg" },
      { ad: "Knives Out", kim: "Radiohead", yil: 2001, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/43/d8/ec/43d8ec17-0e96-dba9-21d9-4cdf9d98f2bf/634904078362.png/200x200bb.jpg" },
      { ad: "Down by the Water", kim: "PJ Harvey", yil: 1995, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/83/94/c7/8394c78f-e704-c325-7bfc-8217c1e37999/00731452408525.rgb.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Twelve Minutes", kim: "Luís António", yil: 2021, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1097200/library_600x900.jpg", not: "Bir adam evine gelip seni öldürüyor, sen de aynı 12 dakikayı tekrar tekrar yaşıyorsun." },
    ],
  },

  yuzmek: {
    kitap: [
      { ad: "The Swimmer", kim: "John Cheever", yil: 1964, not: "Kısa öykü. Bir adam, mahalledeki havuzlardan geçerek eve yüzmeye karar veriyor. Rüya gibi bir yolculuk." },
      { ad: "Dalgalar", orijinal: "The Waves", kim: "Virginia Woolf", yil: 1931, kapak: "https://covers.openlibrary.org/b/id/119517-M.jpg", not: "Altı kişinin iç sesi, denizin dalgalarıyla değişiyor." },
      { ad: "Havuz Başı", kim: "Sait Faik Abasıyanık", yil: 1952, kapak: "https://covers.openlibrary.org/b/id/12226229-M.jpg", not: "Öykü kitabı." },
    ],
    film: [
      { ad: "Derinlik Sarhoşluğu", orijinal: "Le Grand Bleu", kim: "Luc Besson", yil: 1988, kapak: "https://image.tmdb.org/t/p/w185/3t5t7yaFiTJQlqxiTkXJMFZdkh3.jpg", not: "Derin dalış yapan bir adam, suyun altında kalmak istiyor." },
      { ad: "Deep End", kim: "Jerzy Skolimowski", yil: 1970, kapak: "https://image.tmdb.org/t/p/w185/8pZxUJTgjerjxuifSU13B8pXAJB.jpg", not: "Londra'da bir hamam ve yüzme havuzunda çalışan bir genç." },
      { ad: "Swimming Pool", kim: "François Ozon", yil: 2003, kapak: "https://image.tmdb.org/t/p/w185/10xMAznUxI0LZPYyPxA9WjJsThr.jpg", not: "Bir yazar, yazlık bir evin havuzu başında hayal ile gerçeği karıştırıyor." },
    ],
    sarki: [
      { ad: "Song to the Siren", kim: "This Mortal Coil", yil: 1983, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ef/e1/b2/efe1b283-47f3-be10-05cc-9629d87428fb/652637300468.png/200x200bb.jpg" },
      { ad: "The Swimming Song", kim: "Loudon Wainwright III", yil: 1973, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music/24/1b/f0/mzi.uhmzbljs.jpg/200x200bb.jpg" },
      { ad: "Underwater Love", kim: "Smoke City", yil: 1997, kapak: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0d/4c/ee/0d4cee93-a8a2-e805-0f0d-9baa6ee2b02e/886446674278.jpg/200x200bb.jpg" },
    ],
    oyun: [
      { ad: "Abzû", kim: "Giant Squid", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/384190/library_600x900.jpg", not: "Sessiz bir okyanusun derinliklerinde balık sürüleriyle birlikte yüzüyorsun." },
    ],
  },
};
