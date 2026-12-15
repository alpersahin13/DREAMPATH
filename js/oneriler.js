// DreamPath'in önerileri: her tema için 3 kitap, 3 film, 3 şarkı, 1 oyun.
// Anahtarlar js/temalar.js'deki tema id'leri.
//
// Alanlar:
//   ad       : Uygulamada görünen ad. Türkçe baskısı ya da Türkçe adı varsa o.
//   orijinal : Orijinal ad, Türkçe addan farklıysa. Yoksa alan yok.
//   kim      : Kitapta yazar, filmde yönetmen, şarkıda sanatçı, oyunda yapımcı.
//   yil      : İlk yayın yılı.
//   kapak    : Kapak görselinin adresi. Kitaplarda Open Library, oyunlarda Steam, filmlerde TMDB.
//              Kapağı bulunamayan eserlerde yok. Şarkılarda hiç yok.
//   not      : Eserin temayla bağlantısı. Boş olabilir. Şarkılarda yok, şarkılar sadece adıyla gösterilir.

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
      { ad: "Run Boy Run", kim: "Woodkid", yil: 2013 },
      { ad: "Run Like Hell", kim: "Pink Floyd", yil: 1979 },
      { ad: "Hunted by a Freak", kim: "Mogwai", yil: 2003 },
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
      { ad: "Falling", kim: "Julee Cruise", yil: 1989 },
      { ad: "Falling", kim: "Haim", yil: 2013 },
      { ad: "Falling Slowly", kim: "Glen Hansard ve Markéta Irglová", yil: 2007 },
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
      { ad: "The Headmaster Ritual", kim: "The Smiths", yil: 1985 },
      { ad: "Teacher", kim: "Jethro Tull", yil: 1970 },
      { ad: "School", kim: "Nirvana", yil: 1989 },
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
      { ad: "Time", kim: "Tom Waits", yil: 1985 },
      { ad: "Last Train Home", kim: "Pat Metheny Group", yil: 1987 },
      { ad: "Waiting Room", kim: "Fugazi", yil: 1988 },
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
      { ad: "Fourth of July", kim: "Sufjan Stevens", yil: 2015 },
      { ad: "Who by Fire", kim: "Leonard Cohen", yil: 1974 },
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
      { ad: "Once in a Lifetime", kim: "Talking Heads", yil: 1980 },
      { ad: "Do It Again", kim: "Steely Dan", yil: 1972 },
      { ad: "Sisyphus", kim: "Andrew Bird", yil: 2019 },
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
      { ad: "Fly", kim: "Nick Drake", yil: 1970 },
      { ad: "Feeling Gravity's Pull", kim: "R.E.M.", yil: 1985 },
      { ad: "Flightless Bird, American Mouth", kim: "Iron & Wine", yil: 2007 },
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
      { ad: "Ghosts", kim: "Japan", yil: 1981 },
      { ad: "Haunted", kim: "Poe", yil: 2000 },
      { ad: "Is There Anybody Out There?", kim: "Pink Floyd", yil: 1979 },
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
      { ad: "Pressure", kim: "Billy Joel", yil: 1982 },
      { ad: "Wonderful World", kim: "Sam Cooke", yil: 1960 },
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
      { ad: "Fight Test", kim: "The Flaming Lips", yil: 2002 },
      { ad: "Knife", kim: "Grizzly Bear", yil: 2006 },
      { ad: "The Guns of Brixton", kim: "The Clash", yil: 1979 },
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
      { ad: "How to Disappear Completely", kim: "Radiohead", yil: 2000 },
      { ad: "Silent Shout", kim: "The Knife", yil: 2006 },
      { ad: "Svefn-g-englar", kim: "Sigur Rós", yil: 1999 },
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
      { ad: "Bright Horses", kim: "Nick Cave & The Bad Seeds", yil: 2019 },
      { ad: "Death with Dignity", kim: "Sufjan Stevens", yil: 2015 },
      { ad: "Real Death", kim: "Mount Eerie", yil: 2017 },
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
      { ad: "Kentucky Avenue", kim: "Tom Waits", yil: 1978 },
      { ad: "Neighborhood #1 (Tunnels)", kim: "Arcade Fire", yil: 2004 },
      { ad: "Childhood", kim: "Michael Jackson", yil: 1995 },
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
      { ad: "Where the Wild Roses Grow", kim: "Nick Cave & Kylie Minogue", yil: 1995 },
      { ad: "Knives Out", kim: "Radiohead", yil: 2001 },
      { ad: "Down by the Water", kim: "PJ Harvey", yil: 1995 },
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
      { ad: "Song to the Siren", kim: "This Mortal Coil", yil: 1983 },
      { ad: "The Swimming Song", kim: "Loudon Wainwright III", yil: 1973 },
      { ad: "Underwater Love", kim: "Smoke City", yil: 1997 },
    ],
    oyun: [
      { ad: "Abzû", kim: "Giant Squid", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/384190/library_600x900.jpg", not: "Sessiz bir okyanusun derinliklerinde balık sürüleriyle birlikte yüzüyorsun." },
    ],
  },
};
