// DreamPath'in önerileri: her tema için 5 kitap, 5 film, 5 şarkı, 2 oyun.
// Anahtarlar js/temalar.js'deki tema id'leri.
//
// Alanlar:
//   ad       : Uygulamada görünen ad. Türkçe baskısı ya da Türkçe adı varsa o.
//   orijinal : Orijinal ad, Türkçe addan farklıysa. Yoksa alan yok.
//   kim      : Kitapta yazar, filmde yönetmen, şarkıda sanatçı, oyunda yapımcı.
//   yil      : İlk yayın yılı.
//   kapak    : Kapak görselinin adresi. Kitaplarda Open Library, oyunlarda Steam, filmlerde TMDB ya da İngilizce Wikipedia.
//              Kapağı bulunamayan eserlerde yok. Şarkılarda hiç yok.
//   not      : Eserin temayla bağlantısı. Boş olabilir. Şarkılarda yok, şarkılar sadece adıyla gösterilir.

const ONERILER = {
  kovalanmak: {
    kitap: [
      { ad: "Yaşlılara Yer Yok", orijinal: "No Country for Old Men", kim: "Cormac McCarthy", yil: 2005, kapak: "https://covers.openlibrary.org/b/id/9296899-M.jpg", not: "Bulduğu bir çanta para yüzünden, hiç durmayan bir tetikçiden kaçan bir adam." },
      { ad: "Koşan Adam", orijinal: "The Running Man", kim: "Stephen King (Richard Bachman adıyla)", yil: 1982, kapak: "https://covers.openlibrary.org/b/id/14651762-M.jpg", not: "Bir televizyon yarışmasında bütün ülke onu avlamaya çalışıyor." },
      { ad: "Otuz Dokuz Basamak", orijinal: "The Thirty-Nine Steps", kim: "John Buchan", yil: 1915, kapak: "https://covers.openlibrary.org/b/id/93020-M.jpg", not: "Bir cinayetin suçu üstüne kalan adam İskoçya'da hem polisten hem katillerden kaçıyor." },
      { ad: "Rogue Male", kim: "Geoffrey Household", yil: 1939, kapak: "https://covers.openlibrary.org/b/id/499152-M.jpg", not: "Bir diktatörü vurmaya kalkan avcı, İngiltere kırsalında ajanlardan yer altında saklanıyor." },
      { ad: "The Most Dangerous Game", kim: "Richard Connell", yil: 1924, kapak: "https://covers.openlibrary.org/b/id/8561531-M.jpg", not: "Bir adaya düşen avcı, bu kez kendisi avlanıyor. Kısa bir öykü." },
    ],
    film: [
      { ad: "It Follows", kim: "David Robert Mitchell", yil: 2014, kapak: "https://image.tmdb.org/t/p/w185/iwnQ1JH1wdWrGYkgWySptJ5284A.jpg", not: "Yavaş yürüyen ama asla durmayan bir şey peşinde. Kâbusa en çok benzeyen film." },
      { ad: "Duel", kim: "Steven Spielberg", yil: 1971, kapak: "https://image.tmdb.org/t/p/w185/w9Vk1Txx14vWvACELFYFlixrsfr.jpg", not: "Bir kamyon, nedenini hiç öğrenemediğimiz bir şekilde bir sürücüyü otoyolda kovalıyor." },
      { ad: "Hunt for the Wilderpeople", kim: "Taika Waititi", yil: 2016, kapak: "https://image.tmdb.org/t/p/w185/hkmz9rxgcweizXNElozGeKwmAJE.jpg", not: "Bir çocukla amcası ormanda kaçıyor, peşlerinde bütün ülke. Temanın komik tarafı." },
      { ad: "The Night of the Hunter", kim: "Charles Laughton", yil: 1955, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/The_Night_of_the_Hunter_%281955_poster%29.jpg/250px-The_Night_of_the_Hunter_%281955_poster%29.jpg", not: "İki çocuk, babalarının sakladığı paranın peşindeki sahte vaizden nehir boyunca kaçıyor." },
      { ad: "Gizli Teşkilat", orijinal: "North by Northwest", kim: "Alfred Hitchcock", yil: 1959, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Northbynorthwest1.jpg/250px-Northbynorthwest1.jpg", not: "Casus sanılan bir reklamcı ülkenin bir ucundan öbürüne kaçıyor." },
    ],
    sarki: [
      { ad: "Run Boy Run", kim: "Woodkid", yil: 2013 },
      { ad: "Run Like Hell", kim: "Pink Floyd", yil: 1979 },
      { ad: "Hunted by a Freak", kim: "Mogwai", yil: 2003 },
      { ad: "I Ran (So Far Away)", kim: "A Flock of Seagulls", yil: 1982 },
      { ad: "Run Through the Jungle", kim: "Creedence Clearwater Revival", yil: 1970 },
    ],
    oyun: [
      { ad: "Inside", kim: "Playdead", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/304430/library_600x900.jpg", not: "Sessiz bir çocuk, ormanda ve fabrikalarda peşindeki adamlardan ve köpeklerden kaçıyor." },
      { ad: "Alien: Isolation", kim: "Creative Assembly", yil: 2014, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/214490/library_600x900.jpg", not: "Bir uzay istasyonunda peşini bırakmayan yaratıktan dolaplara ve masa altlarına saklanıyorsun." },
    ],
  },

  dusmek: {
    kitap: [
      { ad: "Düşüş", orijinal: "La Chute", kim: "Albert Camus", yil: 1956, kapak: "https://covers.openlibrary.org/b/id/8296477-M.jpg", not: "Köprüden düşen bir kadına yardım etmeyen bir adamın itirafı. Düşmeyi ahlaki bir çöküş olarak anlatıyor." },
      { ad: "Falling Man", kim: "Don DeLillo", yil: 2007, kapak: "https://covers.openlibrary.org/b/id/760439-M.jpg", not: "11 Eylül'de kulelerden düşen adamın fotoğrafından yola çıkıyor." },
      { ad: "Yer Çekimli Karanfil", kim: "Edip Cansever", yil: 1957, not: "Şiir kitabı. Yer çekimine karşı koymak üzerine." },
      { ad: "Enduring Love", kim: "Ian McEwan", yil: 1997, kapak: "https://covers.openlibrary.org/b/id/6494444-M.jpg", not: "Roman, balonun ipine tutunan bir adamın düşüşüyle başlıyor. Gerisi o anın etkisi." },
      { ad: "The Girl Who Fell from the Sky", kim: "Heidi W. Durrow", yil: 2010, kapak: "https://covers.openlibrary.org/b/id/9700801-M.jpg", not: "Bir çatıdan düşüp ailesinden tek sağ kalan kızın yeni hayatı." },
    ],
    film: [
      { ad: "Vertigo", kim: "Alfred Hitchcock", yil: 1958, kapak: "https://image.tmdb.org/t/p/w185/15uOEfqBNTVtDUT7hGBVCka0rZz.jpg", not: "Yükseklik korkusu olan bir dedektif. Bütün film düşme korkusu üzerine." },
      { ad: "Touching the Void", kim: "Kevin Macdonald", yil: 2003, kapak: "https://image.tmdb.org/t/p/w185/fsydA5H8FSDaYlYWddfMpMpDUX.jpg", not: "Gerçek hikâye. And Dağları'nda bir buz yarığına düşen dağcının hayatta kalması." },
      { ad: "The Fall", kim: "Tarsem Singh", yil: 2006, kapak: "https://image.tmdb.org/t/p/w185/ez7xavvDr5yDz4sSvI55xDp0BoU.jpg", not: "Düşüp yaralanan bir dublörün hastanede bir kız çocuğuna anlattığı rüya gibi bir masal." },
      { ad: "Başlangıç", orijinal: "Inception", kim: "Christopher Nolan", yil: 2010, kapak: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg", not: "Rüyadan uyanmanın yolu düşmek. Bütün plan düşme anlarına göre kuruluyor." },
      { ad: "Cliffhanger", kim: "Renny Harlin", yil: 1993, kapak: "https://upload.wikimedia.org/wikipedia/en/4/4a/Cliffhanger_Poster.jpg", not: "Film, bir dağcının elinden kayıp düşen bir kadınla açılıyor." },
    ],
    sarki: [
      { ad: "Falling", kim: "Julee Cruise", yil: 1989 },
      { ad: "Falling", kim: "Haim", yil: 2013 },
      { ad: "Falling Slowly", kim: "Glen Hansard ve Markéta Irglová", yil: 2007 },
      { ad: "Free Fallin'", kim: "Tom Petty", yil: 1989 },
      { ad: "Fallin'", kim: "Alicia Keys", yil: 2001 },
    ],
    oyun: [
      { ad: "Downwell", kim: "Ojiro Fumoto", yil: 2015, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/360740/library_600x900.jpg", not: "Bütün oyun bir kuyunun dibine doğru düşmekten ibaret." },
      { ad: "Jump King", kim: "Nexile", yil: 2019, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1061090/library_600x900.jpg", not: "Yukarı zıplıyorsun. Bir yanlış zıplayışta tırmandığın her şeyi geri düşebiliyorsun." },
    ],
  },

  okul: {
    kitap: [
      { ad: "Genç Törless", orijinal: "Die Verwirrungen des Zöglings Törleß", kim: "Robert Musil", yil: 1906, kapak: "https://covers.openlibrary.org/b/id/6804658-M.jpg", not: "Yatılı askeri okulda öğrencilerin birbirine uyguladığı baskı." },
      { ad: "Jakob von Gunten", kim: "Robert Walser", yil: 1909, kapak: "https://covers.openlibrary.org/b/id/717543-M.jpg", not: "Uşak yetiştiren tuhaf bir okulda geçen, rüya gibi bir günlük." },
      { ad: "Beni Asla Bırakma", orijinal: "Never Let Me Go", kim: "Kazuo Ishiguro", yil: 2005, kapak: "https://covers.openlibrary.org/b/id/1047334-M.jpg", not: "Mutlu yatılı okul anıları, sonradan çok karanlık bir şeye dönüşüyor." },
      { ad: "Hababam Sınıfı", kim: "Rıfat Ilgaz", yil: 1957, kapak: "https://covers.openlibrary.org/b/id/12309488-M.jpg", not: "Yatılı bir lisede dersi kaynatan bir sınıf ve onlarla baş edemeyen öğretmenler." },
      { ad: "The Prime of Miss Jean Brodie", kim: "Muriel Spark", yil: 1961, kapak: "https://covers.openlibrary.org/b/id/40054-M.jpg", not: "Edinburgh'da bir öğretmen, seçtiği kızları kendine benzetmeye çalışıyor." },
    ],
    film: [
      { ad: "Sınıf", orijinal: "Entre les murs", kim: "Laurent Cantet", yil: 2008, kapak: "https://image.tmdb.org/t/p/w185/8yFgK1YgfrnbsRXTg4Hko98nIUt.jpg", not: "Paris'te bir lise sınıfında bir yıl. Oyuncular gerçek öğrenciler." },
      { ad: "Kuru Otlar Üstüne", kim: "Nuri Bilge Ceylan", yil: 2023, kapak: "https://image.tmdb.org/t/p/w185/mUFpdQSFAch1fMUb9MqHoESpmLS.jpg", not: "Doğu Anadolu'da bir köy okulunda öğretmen olmak." },
      { ad: "İki Dil Bir Bavul", kim: "Orhan Eskiköy ve Özgür Doğan", yil: 2008, kapak: "https://image.tmdb.org/t/p/w185/cNBskddl0GbjNV6o8LwZaab2hrV.jpg", not: "Belgesel. Türkçe bilmeyen çocuklara ders veren genç bir öğretmen." },
      { ad: "Ölü Ozanlar Derneği", orijinal: "Dead Poets Society", kim: "Peter Weir", yil: 1989, kapak: "https://upload.wikimedia.org/wikipedia/en/8/86/Dead_poets_society.png", not: "Katı bir erkek lisesine gelen edebiyat öğretmeni, öğrencilerini sıraların üstüne çıkarıyor." },
      { ad: "Kahvaltı Kulübü", orijinal: "The Breakfast Club", kim: "John Hughes", yil: 1985, kapak: "https://upload.wikimedia.org/wikipedia/en/d/d1/The_Breakfast_Club_poster.jpg", not: "Beş öğrenci cumartesi gününü okul kütüphanesinde cezada geçiriyor." },
    ],
    sarki: [
      { ad: "The Headmaster Ritual", kim: "The Smiths", yil: 1985 },
      { ad: "Teacher", kim: "Jethro Tull", yil: 1970 },
      { ad: "School", kim: "Nirvana", yil: 1989 },
      { ad: "Another Brick in the Wall, Part 2", kim: "Pink Floyd", yil: 1979 },
      { ad: "Be True to Your School", kim: "The Beach Boys", yil: 1963 },
    ],
    oyun: [
      { ad: "Detention", kim: "Red Candle Games", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/555220/library_600x900.jpg", not: "1960'ların Tayvan'ında, gece okulda mahsur kalan iki öğrencinin korku hikâyesi." },
      { ad: "Two Point Campus", kim: "Two Point Studios", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1649080/library_600x900.jpg", not: "Bir üniversite kurup öğrencilerin hem dersini hem yurdunu yönetiyorsun." },
    ],
  },

  "gec-kalmak": {
    kitap: [
      { ad: "Saatleri Ayarlama Enstitüsü", kim: "Ahmet Hamdi Tanpınar", yil: 1961, kapak: "https://covers.openlibrary.org/b/id/12354821-M.jpg", not: "Saatlerin hep yanlış gittiği bir şehir ve onları ayarlamak için kurulan bir enstitü." },
      { ad: "Momo", kim: "Michael Ende", yil: 1973, kapak: "https://covers.openlibrary.org/b/id/8574580-M.jpg", not: "İnsanların zamanını çalan duman adamlar. Herkes sürekli acele ediyor." },
      { ad: "Einstein'ın Düşleri", orijinal: "Einstein's Dreams", kim: "Alan Lightman", yil: 1992, kapak: "https://covers.openlibrary.org/b/id/746912-M.jpg", not: "Her bölüm, zamanın farklı işlediği bir rüya." },
      { ad: "Seksen Günde Devriâlem", orijinal: "Le Tour du monde en quatre-vingts jours", kim: "Jules Verne", yil: 1872, kapak: "https://covers.openlibrary.org/b/id/11531296-M.jpg", not: "Bir iddia yüzünden dünyayı seksen günde dolaşan adamın her aktarmaya yetişmesi gerekiyor." },
      { ad: "Günden Kalanlar", orijinal: "The Remains of the Day", kim: "Kazuo Ishiguro", yil: 1989, kapak: "https://covers.openlibrary.org/b/id/95742-M.jpg", not: "Yaşlı bir uşak, aşkı için ne kadar geç kaldığını yıllar sonra fark ediyor." },
    ],
    film: [
      { ad: "Koş Lola Koş", orijinal: "Lola rennt", kim: "Tom Tykwer", yil: 1998, kapak: "https://image.tmdb.org/t/p/w185/v0giIi4bTILVhNhJajet3WWY3FA.jpg", not: "20 dakikası olan bir kadın, aynı koşuyu üç kez baştan yaşıyor." },
      { ad: "Sliding Doors", kim: "Peter Howitt", yil: 1998, kapak: "https://image.tmdb.org/t/p/w185/s8VOVTywXZIIHqdEjkCZziH0ebq.jpg", not: "Metroyu yakalamak ya da kaçırmak, iki ayrı hayat." },
      { ad: "Cléo de 5 à 7", kim: "Agnès Varda", yil: 1962, kapak: "https://image.tmdb.org/t/p/w185/oelBStY4xpguaplRv15P3Za7Xsr.jpg", not: "Tahlil sonucunu bekleyen bir kadının iki saati, neredeyse gerçek zamanlı." },
      { ad: "Clockwise", kim: "Christopher Morahan", yil: 1986, kapak: "https://upload.wikimedia.org/wikipedia/en/1/1a/Clockwise_poster.jpg", not: "Dakikliğiyle övünen bir okul müdürü yanlış trene biniyor, bütün günü yetişmeye çalışmakla geçiyor." },
      { ad: "Planes, Trains and Automobiles", kim: "John Hughes", yil: 1987, kapak: "https://upload.wikimedia.org/wikipedia/en/d/d6/Planes_trains_and_automobiles.jpg", not: "Bir adam Şükran Günü yemeği için eve yetişmeye çalışıyor, her araç onu yarı yolda bırakıyor." },
    ],
    sarki: [
      { ad: "Time", kim: "Tom Waits", yil: 1985 },
      { ad: "Last Train Home", kim: "Pat Metheny Group", yil: 1987 },
      { ad: "Waiting Room", kim: "Fugazi", yil: 1988 },
      { ad: "Time", kim: "Pink Floyd", yil: 1973 },
      { ad: "It's Too Late", kim: "Carole King", yil: 1971 },
    ],
    oyun: [
      { ad: "Minit", kim: "Jan Willem Nijman, Kitty Calis, Jukio Kallio, Dominik Johann", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/609490/library_600x900.jpg", not: "Her hayatın 60 saniye sürüyor. Süre bitmeden bir yere yetişmeye çalışıyorsun." },
      { ad: "Unrailed!", kim: "Indoor Astronaut", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1016920/library_600x900.jpg", not: "Tren hiç durmuyor. Raylar bitmeden önüne yeni ray yetiştirmen gerekiyor." },
    ],
  },

  "yasayan-olu": {
    kitap: [
      { ad: "İvan İlyiç'in Ölümü", kim: "Lev Tolstoy", yil: 1886, kapak: "https://covers.openlibrary.org/b/id/12122757-M.jpg", not: "Ölmek üzere olan bir adam ve çevresindekilerin bunu görmezden gelmesi." },
      { ad: "Sessiz Bir Ölüm", orijinal: "Une mort très douce", kim: "Simone de Beauvoir", yil: 1964, kapak: "https://covers.openlibrary.org/b/id/967116-M.jpg", not: "Annesinin son haftalarını anlatıyor." },
      { ad: "Büyülü Düşünce Yılı", orijinal: "The Year of Magical Thinking", kim: "Joan Didion", yil: 2005, kapak: "https://covers.openlibrary.org/b/id/13693-M.jpg", not: "Eşini birden kaybeden bir yazarın ilk yılı." },
      { ad: "Canavarın Çağrısı", orijinal: "A Monster Calls", kim: "Patrick Ness", yil: 2011, kapak: "https://covers.openlibrary.org/b/id/7011713-M.jpg", not: "Annesi hasta olan bir çocuk her gece aynı kâbusu görüyor, onu kaybetmekten korktuğunu söyleyemiyor." },
      { ad: "Romeo ve Juliet", orijinal: "Romeo and Juliet", kim: "William Shakespeare", yil: 1597, kapak: "https://covers.openlibrary.org/b/id/8257991-M.jpg", not: "Romeo, uyuyan Juliet'i ölü sanıyor. Bütün trajedi bu yanlıştan çıkıyor." },
    ],
    film: [
      { ad: "The Farewell", kim: "Lulu Wang", yil: 2019, kapak: "https://image.tmdb.org/t/p/w185/7ht2IMGynDSVQGvAXhAb83DLET8.jpg", not: "Aile, ölümcül hastalığını büyükanneden saklayıp onunla vedalaşmak için sahte bir düğün düzenliyor." },
      { ad: "Tokyo Hikâyesi", orijinal: "Tōkyō monogatari", kim: "Yasujirō Ozu", yil: 1953, kapak: "https://image.tmdb.org/t/p/w185/g2YbTYKpY7N2yDSk7BfXZ18I5QV.jpg", not: "Yaşlı bir çiftin çocuklarını ziyareti ve geç fark edilen bir kayıp." },
      { ad: "Amour", kim: "Michael Haneke", yil: 2012, kapak: "https://image.tmdb.org/t/p/w185/19hyCudualHxCD0GrEngqsi0wBF.jpg", not: "Yaşlı bir adam, karısının yavaş yavaş gidişine bakıyor." },
      { ad: "Dick Johnson Is Dead", kim: "Kirsten Johnson", yil: 2020, kapak: "https://upload.wikimedia.org/wikipedia/en/5/59/Dick_Johnson_Is_Dead.jpg", not: "Bir yönetmen, yaşlanan babasının ölümünü onunla birlikte defalarca sahneliyor. Belgesel." },
      { ad: "Yaşamak", orijinal: "Ikiru", kim: "Akira Kurosawa", yil: 1952, kapak: "https://upload.wikimedia.org/wikipedia/en/3/3a/Ikiru_poster.jpg", not: "Birkaç ay ömrü kalan bir memur, ölmeden önce bir işe yaramak istiyor." },
    ],
    sarki: [
      { ad: "Fourth of July", kim: "Sufjan Stevens", yil: 2015 },
      { ad: "Who by Fire", kim: "Leonard Cohen", yil: 1974 },
      { ad: "The Funeral", kim: "Band of Horses", yil: 2006 },
      { ad: "(Don't Fear) The Reaper", kim: "Blue Öyster Cult", yil: 1976 },
      { ad: "What Sarah Said", kim: "Death Cab for Cutie", yil: 2005 },
    ],
    oyun: [
      { ad: "That Dragon, Cancer", kim: "Numinous Games", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/419460/header.jpg", not: "Bir anne babanın, kansere yakalanan küçük oğullarıyla geçirdiği zamanı anlatan gerçek bir hikâye." },
      { ad: "To the Moon", kim: "Freebird Games", yil: 2011, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/206440/library_600x900.jpg", not: "İki doktor, ölmek üzere olan bir adamın anılarına girip son dileğini gerçekleştirmeye çalışıyor." },
    ],
  },

  "tekrar-denemek": {
    kitap: [
      { ad: "Sisifos Söyleni", orijinal: "Le Mythe de Sisyphe", kim: "Albert Camus", yil: 1942, kapak: "https://covers.openlibrary.org/b/id/1014395-M.jpg", not: "Taşı sonsuza kadar yukarı itmek." },
      { ad: "Şato", orijinal: "Das Schloss", kim: "Franz Kafka", yil: 1926, kapak: "https://covers.openlibrary.org/b/id/12605605-M.jpg", not: "Bir adam şatoya ulaşmak için her yolu deniyor ama bir türlü varamıyor." },
      { ad: "Life After Life", kim: "Kate Atkinson", yil: 2013, kapak: "https://covers.openlibrary.org/b/id/7268319-M.jpg", not: "Ursula her öldüğünde hayatına baştan başlıyor ve her seferinde biraz farklı yaşıyor." },
      { ad: "Replay", kim: "Ken Grimwood", yil: 1986, kapak: "https://covers.openlibrary.org/b/id/432217-M.jpg", not: "Bir adam ölüyor, on sekiz yaşında uyanıyor ve hayatını tekrar tekrar yaşıyor." },
      { ad: "Yaşlı Adam ve Deniz", orijinal: "The Old Man and the Sea", kim: "Ernest Hemingway", yil: 1952, kapak: "https://covers.openlibrary.org/b/id/463307-M.jpg", not: "Seksen dört gündür balık tutamayan yaşlı bir balıkçı yeniden denize açılıyor." },
    ],
    film: [
      { ad: "Palm Springs", kim: "Max Barbakow", yil: 2020, kapak: "https://image.tmdb.org/t/p/w185/gnAfqiV7yO3Jq9IntTmwkcaICqc.jpg", not: "Aynı düğün gününde sıkışıp kalan iki kişi." },
      { ad: "Triangle", kim: "Christopher Smith", yil: 2009, kapak: "https://image.tmdb.org/t/p/w185/cRlMrbc4Iof7vN0ZqHwJnMBYBLi.jpg", not: "Bir gemide aynı korkunç günü defalarca yaşayan bir kadın." },
      { ad: "Timecrimes", orijinal: "Los cronocrímenes", kim: "Nacho Vigalondo", yil: 2007, kapak: "https://image.tmdb.org/t/p/w185/zdxQRP7mzczMJBwKnv8MCPRq7rQ.jpg", not: "Bir adam aynı saati tekrar tekrar düzeltmeye çalışıp her şeyi daha da karıştırıyor." },
      { ad: "Bugün Aslında Dündü", orijinal: "Groundhog Day", kim: "Harold Ramis", yil: 1993, kapak: "https://upload.wikimedia.org/wikipedia/en/b/b1/Groundhog_Day_%28movie_poster%29.jpg", not: "Bir hava durumu sunucusu her sabah aynı güne uyanıyor." },
      { ad: "Yarının Sınırında", orijinal: "Edge of Tomorrow", kim: "Doug Liman", yil: 2014, kapak: "https://upload.wikimedia.org/wikipedia/en/f/f9/Edge_of_Tomorrow_Poster.jpg", not: "Bir asker her öldüğünde aynı savaş gününün başına dönüyor." },
    ],
    sarki: [
      { ad: "Once in a Lifetime", kim: "Talking Heads", yil: 1980 },
      { ad: "Do It Again", kim: "Steely Dan", yil: 1972 },
      { ad: "Sisyphus", kim: "Andrew Bird", yil: 2019 },
      { ad: "Try Again", kim: "Aaliyah", yil: 2000 },
      { ad: "Tubthumping", kim: "Chumbawamba", yil: 1997 },
    ],
    oyun: [
      { ad: "Outer Wilds", kim: "Mobius Digital", yil: 2019, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/753640/library_600x900.jpg", not: "Güneş her 22 dakikada bir patlıyor, sen de her seferinde aynı sabaha uyanıp yeniden deniyorsun." },
      { ad: "Super Meat Boy", kim: "Team Meat", yil: 2010, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/40800/library_600x900.jpg", not: "Aynı bölümde yüzlerce kez ölüyorsun, bitirince bütün denemelerin aynı anda oynatılıyor." },
    ],
  },

  ucmak: {
    kitap: [
      { ad: "Gece Uçuşu", orijinal: "Vol de nuit", kim: "Antoine de Saint-Exupéry", yil: 1931, kapak: "https://covers.openlibrary.org/b/id/116397-M.jpg", not: "İlk gece posta uçuşlarını yapan pilotlar." },
      { ad: "Solomon'un Şarkısı", orijinal: "Song of Solomon", kim: "Toni Morrison", yil: 1977, kapak: "https://covers.openlibrary.org/b/id/9317262-M.jpg", not: "Uçarak Afrika'ya döndüğü anlatılan bir atanın efsanesi." },
      { ad: "Kocaman Kanatlı İhtiyar Adam", orijinal: "Un señor muy viejo con unas alas enormes", kim: "Gabriel García Márquez", yil: 1968, kapak: "https://covers.openlibrary.org/b/id/4543341-M.jpg", not: "Kısa öykü. Bir köyün avlusuna kanatlı yaşlı bir adam düşüyor." },
      { ad: "Peter Pan", orijinal: "Peter and Wendy", kim: "J. M. Barrie", yil: 1911, kapak: "https://covers.openlibrary.org/b/id/8237052-M.jpg", not: "Büyümeyen bir çocuk, üç kardeşe uçmayı öğretip onları Varolmayan Ülke'ye götürüyor." },
      { ad: "Martı Jonathan Livingston", orijinal: "Jonathan Livingston Seagull", kim: "Richard Bach", yil: 1970, kapak: "https://covers.openlibrary.org/b/id/12209010-M.jpg", not: "Bir martı, yemek aramak yerine daha iyi uçmayı öğrenmeye çalışıyor." },
    ],
    film: [
      { ad: "Birdy", kim: "Alan Parker", yil: 1984, kapak: "https://image.tmdb.org/t/p/w185/weIn0Huxx4SQU8PB5ZggzA4PLIE.jpg", not: "Kuş olmak ve uçmak isteyen bir genç, savaştan sonra gerçeklikten kopuyor." },
      { ad: "Rüzgâr Yükseliyor", orijinal: "Kaze tachinu", kim: "Hayao Miyazaki", yil: 2013, kapak: "https://image.tmdb.org/t/p/w185/jfwSexzlIzaOgxP9A8bTA6t8YYb.jpg", not: "Rüyalarında uçaklar tasarlayan bir mühendis." },
      { ad: "Fly Away Home", kim: "Carroll Ballard", yil: 1996, kapak: "https://image.tmdb.org/t/p/w185/obcQJkZB2OsRxd5GWIcQ5Qjv4YW.jpg", not: "Bir kız, küçük bir uçakla kazlara göç yolunu gösteriyor." },
      { ad: "İstanbul Kanatlarımın Altında", kim: "Mustafa Altıoklar", yil: 1996, kapak: "https://upload.wikimedia.org/wikipedia/en/9/9d/Istanbul_Kanatlarimin_Altinda.jpg", not: "Hezarfen Ahmed Çelebi'nin Galata Kulesi'nden uçuşu." },
      { ad: "Ejderhanı Nasıl Eğitirsin", orijinal: "How to Train Your Dragon", kim: "Chris Sanders ve Dean DeBlois", yil: 2010, kapak: "https://upload.wikimedia.org/wikipedia/en/9/99/How_to_Train_Your_Dragon_Poster.jpg", not: "Bir Viking çocuğu, vurduğu ejderhayla birlikte uçmayı öğreniyor." },
    ],
    sarki: [
      { ad: "Fly", kim: "Nick Drake", yil: 1970 },
      { ad: "Feeling Gravity's Pull", kim: "R.E.M.", yil: 1985 },
      { ad: "Flightless Bird, American Mouth", kim: "Iron & Wine", yil: 2007 },
      { ad: "Fly Like an Eagle", kim: "Steve Miller Band", yil: 1976 },
      { ad: "Expecting to Fly", kim: "Buffalo Springfield", yil: 1967 },
    ],
    oyun: [
      { ad: "AER: Memories of Old", kim: "Forgotten Key", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/331870/library_600x900.jpg", not: "Bir kuşa dönüşüp gökyüzünde yüzen adalar arasında uçuyorsun." },
      { ad: "Flower", kim: "thatgamecompany", yil: 2009, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/966330/library_600x900.jpg", not: "Rüzgârı yönetip çiçek yapraklarını tarlaların üstünde uçuruyorsun." },
    ],
  },

  "varlik-hissetmek": {
    kitap: [
      { ad: "Yürek Burgusu", orijinal: "The Turn of the Screw", kim: "Henry James", yil: 1898, kapak: "https://covers.openlibrary.org/b/id/181493-M.jpg", not: "Bir mürebbiye evde hayaletler görüyor, ama gerçekten var mılar, belli değil." },
      { ad: "The Woman in Black", kim: "Susan Hill", yil: 1983, kapak: "https://covers.openlibrary.org/b/id/9959894-M.jpg", not: "Issız bir evde siyahlı bir kadının varlığı." },
      { ad: "Yapraklar Evi", orijinal: "House of Leaves", kim: "Mark Z. Danielewski", yil: 2000, kapak: "https://covers.openlibrary.org/b/id/6450442-M.jpg", not: "İçi dışından büyük olan bir ev. Kitabın sayfa düzeni bile tuhaf." },
      { ad: "Tepedeki Ev", orijinal: "The Haunting of Hill House", kim: "Shirley Jackson", yil: 1959, kapak: "https://covers.openlibrary.org/b/id/4289014-M.jpg", not: "Dört kişi perili denen bir evde kalıyor. Evin mi yoksa Eleanor'un mu tuhaf olduğu belli değil." },
      { ad: "Gulyabani", kim: "Hüseyin Rahmi Gürpınar", yil: 1913, kapak: "https://covers.openlibrary.org/b/id/12131037-M.jpg", not: "Issız bir köşkte çalışmaya giden Muhsine, geceleri cinlerin ve gulyabaninin dolaştığına inandırılıyor." },
    ],
    film: [
      { ad: "Diğerleri", orijinal: "The Others", kim: "Alejandro Amenábar", yil: 2001, kapak: "https://image.tmdb.org/t/p/w185/p8g1vlTvpM6nr2hMMiZ1fUlKF0D.jpg", not: "Bir anne, evde onlardan başka birilerinin olduğundan emin." },
      { ad: "A Ghost Story", kim: "David Lowery", yil: 2017, kapak: "https://image.tmdb.org/t/p/w185/rp5JPIyZi9sMob15l46zNQLe5cO.jpg", not: "Hayaletin gözünden, neredeyse sessiz bir film." },
      { ad: "The Nightmare", kim: "Rodney Ascher", yil: 2015, kapak: "https://image.tmdb.org/t/p/w185/ldof0L20WKBt4H6GKQ6aSHSmsk5.jpg", not: "Belgesel. Uyku felci yaşayanlar odadaki \"gölge adamı\" anlatıyor." },
      { ad: "Paranormal Activity", kim: "Oren Peli", yil: 2007, kapak: "https://upload.wikimedia.org/wikipedia/en/5/54/Paranormal_Activity_poster.jpg", not: "Bir çift, geceleri evde ne olduğunu görmek için yatak odasına kamera koyuyor." },
      { ad: "The Babadook", kim: "Jennifer Kent", yil: 2014, kapak: "https://upload.wikimedia.org/wikipedia/en/d/d7/The-Babadook-Poster.jpg", not: "Bir anneyle oğlu, bir çocuk kitabından çıkan varlığın evlerinde olduğuna inanmaya başlıyor." },
    ],
    sarki: [
      { ad: "Ghosts", kim: "Japan", yil: 1981 },
      { ad: "Haunted", kim: "Poe", yil: 2000 },
      { ad: "Is There Anybody Out There?", kim: "Pink Floyd", yil: 1979 },
      { ad: "Somebody's Watching Me", kim: "Rockwell", yil: 1983 },
      { ad: "Every Breath You Take", kim: "The Police", yil: 1983 },
    ],
    oyun: [
      { ad: "Visage", kim: "SadSquare Studio", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/594330/library_600x900.jpg", not: "Boş bir evde, görmediğin ama orada olduğunu hissettiğin bir şeyle baş başasın." },
      { ad: "Phasmophobia", kim: "Kinetic Games", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/739630/library_600x900.jpg", not: "Bir ekiple evlere girip oradaki hayaletin türünü bulmaya çalışıyorsun." },
    ],
  },

  sinav: {
    kitap: [
      { ad: "Çarklar Arasında", orijinal: "Unterm Rad", kim: "Hermann Hesse", yil: 1906, kapak: "https://covers.openlibrary.org/b/id/14029720-M.jpg", not: "Sınav baskısı altında ezilen başarılı bir öğrenci." },
      { ad: "Dava", orijinal: "Der Process", kim: "Franz Kafka", yil: 1925, kapak: "https://covers.openlibrary.org/b/id/997423-M.jpg", not: "Neyle suçlandığını bilmeden yargılanan bir adam. Hazırlanamadığın bir sınava benziyor." },
      { ad: "Sırça Fanus", orijinal: "The Bell Jar", kim: "Sylvia Plath", yil: 1963, kapak: "https://covers.openlibrary.org/b/id/8477115-M.jpg", not: "Başarılı bir öğrencinin bir yaz içinde çöküşü." },
      { ad: "Ender'in Oyunu", orijinal: "Ender's Game", kim: "Orson Scott Card", yil: 1985, kapak: "https://covers.openlibrary.org/b/id/12996033-M.jpg", not: "Bir çocuk uzaydaki savaş okulunda, kuralları sürekli değişen sınavlardan geçiriliyor." },
      { ad: "The Paper Chase", kim: "John Jay Osborn Jr.", yil: 1971, kapak: "https://covers.openlibrary.org/b/id/9054275-M.jpg", not: "Harvard'da birinci sınıf bir hukuk öğrencisi, sınıfı titreten bir hocaya ve finallere hazırlanıyor." },
    ],
    film: [
      { ad: "Exam", kim: "Stuart Hazeldine", yil: 2009, kapak: "https://image.tmdb.org/t/p/w185/i1J2zBCyOQJKsQipqJ0qXERC1Ma.jpg", not: "Sekiz aday bir odada, önlerinde boş bir kâğıt ve 80 dakika." },
      { ad: "Bad Genius", kim: "Nattawut Poonpiriya", yil: 2017, kapak: "https://image.tmdb.org/t/p/w185/g1gW6DQ7QFocDn24QBOZqoYpd3O.jpg", not: "Bir sınavda kopya, soygun filmi gibi." },
      { ad: "Sınav", kim: "Ömer Faruk Sorak", yil: 2006, kapak: "https://image.tmdb.org/t/p/w185/t53xz110VXSYtBciCuRkYvZsw9Z.jpg", not: "Üniversite sınavından önce soruları çalmaya çalışan öğrenciler." },
      { ad: "3 Idiots", kim: "Rajkumar Hirani", yil: 2009, kapak: "https://upload.wikimedia.org/wikipedia/en/d/df/3_idiots_poster.jpg", not: "Mühendislik okulunda not baskısı altında ezilen üç arkadaş." },
      { ad: "Stand and Deliver", kim: "Ramón Menéndez", yil: 1988, kapak: "https://upload.wikimedia.org/wikipedia/en/1/1f/Stand_and_deliver.jpg", not: "Lisedeki matematik öğrencileri zor bir sınavı geçiyor, bu kez de kopya çekmekle suçlanıyorlar." },
    ],
    sarki: [
      { ad: "Pressure", kim: "Billy Joel", yil: 1982 },
      { ad: "Wonderful World", kim: "Sam Cooke", yil: 1960 },
      { ad: "Nervous Breakdown", kim: "Black Flag", yil: 1978 },
      { ad: "Under Pressure", kim: "Queen ve David Bowie", yil: 1981 },
      { ad: "Lose Yourself", kim: "Eminem", yil: 2002 },
    ],
    oyun: [
      { ad: "Night in the Woods", kim: "Infinite Fall", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/481510/library_600x900.jpg", not: "Üniversiteyi bırakıp memleketine dönen Mae, başarısız olmanın utancıyla yüzleşiyor." },
      { ad: "Papers, Please", kim: "Lucas Pope", yil: 2013, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/239030/library_600x900.jpg", not: "Sınır kapısında evrakları süre dolmadan kontrol ediyorsun. Fazla hata yaparsan maaşından kesiliyor." },
    ],
  },

  saldiri: {
    kitap: [
      { ad: "Misery", kim: "Stephen King", yil: 1987, kapak: "https://covers.openlibrary.org/b/id/8259296-M.jpg", not: "Kaza geçiren yazar, onu kurtaran hayranının evinde esir." },
      { ad: "Koleksiyoncu", orijinal: "The Collector", kim: "John Fowles", yil: 1963, kapak: "https://covers.openlibrary.org/b/id/3329936-M.jpg", not: "Kaçırılan bir genç kadın." },
      { ad: "Cujo", kim: "Stephen King", yil: 1981, kapak: "https://covers.openlibrary.org/b/id/8570003-M.jpg", not: "Bir anneyle çocuğu, kuduz bir köpek yüzünden arabada mahsur." },
      { ad: "Otomatik Portakal", orijinal: "A Clockwork Orange", kim: "Anthony Burgess", yil: 1962, kapak: "https://covers.openlibrary.org/b/id/14430663-M.jpg", not: "Geceleri insanlara saldıran bir çetenin lideri, sonunda kendisi savunmasız kalıyor." },
      { ad: "Deliverance", kim: "James Dickey", yil: 1970, kapak: "https://covers.openlibrary.org/b/id/13838279-M.jpg", not: "Nehirde kano gezisine çıkan dört arkadaş ormanda saldırıya uğruyor." },
    ],
    film: [
      { ad: "Wait Until Dark", kim: "Terence Young", yil: 1967, kapak: "https://image.tmdb.org/t/p/w185/cNW3ewCB52KkxzSE47PcE5Bqvmr.jpg", not: "Kör bir kadın, evine giren adamlara karşı tek başına." },
      { ad: "Green Room", kim: "Jeremy Saulnier", yil: 2015, kapak: "https://image.tmdb.org/t/p/w185/evZicaR7nXe4LiD9G6QYTorcJGO.jpg", not: "Bir grup, konser verdikleri yerde bir odaya kapatılıp kuşatılıyor." },
      { ad: "Funny Games", kim: "Michael Haneke", yil: 1997, kapak: "https://image.tmdb.org/t/p/w185/48uCNgdyYIoN4ayWjTpLaqSDcWI.jpg", not: "Bir aileyi tatil evinde iki kibar genç rehin alıyor. Ağır bir film." },
      { ad: "Kuşlar", orijinal: "The Birds", kim: "Alfred Hitchcock", yil: 1963, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/The_Birds_original_poster.jpg/250px-The_Birds_original_poster.jpg", not: "Kuşlar bir sahil kasabasına saldırıyor, nedeni hiç açıklanmıyor." },
      { ad: "Assault on Precinct 13", kim: "John Carpenter", yil: 1976, kapak: "https://upload.wikimedia.org/wikipedia/en/9/9d/Assault_on_precinct_thirteen_movie_poster.jpg", not: "Kapanmak üzere olan bir karakol bütün gece bir çetenin kuşatması altında kalıyor." },
    ],
    sarki: [
      { ad: "Fight Test", kim: "The Flaming Lips", yil: 2002 },
      { ad: "Knife", kim: "Grizzly Bear", yil: 2006 },
      { ad: "The Guns of Brixton", kim: "The Clash", yil: 1979 },
      { ad: "Smooth Criminal", kim: "Michael Jackson", yil: 1987 },
      { ad: "Hit Me with Your Best Shot", kim: "Pat Benatar", yil: 1980 },
    ],
    oyun: [
      { ad: "Darkwood", kim: "Acid Wizard Studio", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/274520/library_600x900.jpg", not: "Gündüz evini güçlendiriyorsun, gece ormandan gelen saldırılara karşı sabaha kadar dayanmaya çalışıyorsun." },
      { ad: "Left 4 Dead 2", kim: "Valve", yil: 2009, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/550/library_600x900.jpg", not: "Dört kişi, dalga dalga gelen zombi saldırılarından geçerek kurtarma aracına ulaşmaya çalışıyor." },
    ],
  },

  "donup-kalmak": {
    kitap: [
      { ad: "Kelebek ve Dalgıç", orijinal: "Le Scaphandre et le Papillon", kim: "Jean-Dominique Bauby", yil: 1997, kapak: "https://covers.openlibrary.org/b/id/974979-M.jpg", not: "Sadece sol gözünü kırpabilen bir adam, kitabı göz kırparak yazdırdı." },
      { ad: "Johnny Askere Gitti", orijinal: "Johnny Got His Gun", kim: "Dalton Trumbo", yil: 1939, kapak: "https://covers.openlibrary.org/b/id/12719037-M.jpg", not: "Savaşta kollarını, bacaklarını, sesini kaybeden bir asker, hareket edemeden düşünüyor." },
      { ad: "The Premature Burial", kim: "Edgar Allan Poe", yil: 1844, kapak: "https://covers.openlibrary.org/b/id/11239784-M.jpg", not: "Kısa öykü. Diri diri gömülmek, kıpırdayamamak ve sesini duyuramamak korkusu." },
      { ad: "I Have No Mouth, and I Must Scream", kim: "Harlan Ellison", yil: 1967, kapak: "https://covers.openlibrary.org/b/id/5540875-M.jpg", not: "Bir bilgisayarın yüz yıldan uzun süredir işkence ettiği son insanlar. Adı bile bağıramamak üzerine." },
      { ad: "Speak", kim: "Laurie Halse Anderson", yil: 1999, kapak: "https://covers.openlibrary.org/b/id/10857543-M.jpg", not: "Başına gelen saldırıyı kimseye anlatamayan bir lise öğrencisi neredeyse hiç konuşmaz oluyor." },
    ],
    film: [
      { ad: "Buried", kim: "Rodrigo Cortés", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/lQP2sZngXzjh3NDIWzo9OVK5YVh.jpg", not: "Bütün film, tabuta kapatılmış bir adam." },
      { ad: "İçimdeki Deniz", orijinal: "Mar adentro", kim: "Alejandro Amenábar", yil: 2004, kapak: "https://image.tmdb.org/t/p/w185/mQW1JJKCUg02cmWBzr9JFu9vM1V.jpg", not: "Felçli bir adamın gerçek hikâyesi. Hayalinde pencereden uçup denize gidiyor." },
      { ad: "Jacob's Ladder", kim: "Adrian Lyne", yil: 1990, kapak: "https://image.tmdb.org/t/p/w185/ufLcHIi1aXjjH8MediAMvnwDsVI.jpg", not: "Rüya ile gerçek arasında sıkışıp kalan bir adam." },
      { ad: "Arka Pencere", orijinal: "Rear Window", kim: "Alfred Hitchcock", yil: 1954, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Rear_Window_film_poster.jpg/250px-Rear_Window_film_poster.jpg", not: "Bacağı alçıda bir fotoğrafçı, karşı dairedeki tehlikeyi yerinden kalkamadan izliyor." },
      { ad: "Sessiz Bir Yer", orijinal: "A Quiet Place", kim: "John Krasinski", yil: 2018, kapak: "https://upload.wikimedia.org/wikipedia/en/a/a0/A_Quiet_Place_film_poster.png", not: "Sese gelen yaratıklar yüzünden bir aile en korktuğu anda bile ses çıkaramıyor." },
    ],
    sarki: [
      { ad: "How to Disappear Completely", kim: "Radiohead", yil: 2000 },
      { ad: "Silent Shout", kim: "The Knife", yil: 2006 },
      { ad: "Svefn-g-englar", kim: "Sigur Rós", yil: 1999 },
      { ad: "Paralyzer", kim: "Finger Eleven", yil: 2007 },
      { ad: "Frozen", kim: "Madonna", yil: 1998 },
    ],
    oyun: [
      { ad: "Amnesia: The Dark Descent", kim: "Frictional Games", yil: 2010, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/57300/library_600x900.jpg", not: "Savaşamıyorsun, sadece saklanabiliyorsun. Yaratığa bakmak bile aklını kaybettiriyor." },
      { ad: "Five Nights at Freddy's", kim: "Scott Cawthon", yil: 2014, not: "Güvenlik odasındaki sandalyeden kalkamıyorsun. Kuklalar yaklaşırken elinde sadece kameralar ve kapılar var." },
    ],
  },

  "olu-canli": {
    kitap: [
      { ad: "Pedro Páramo", kim: "Juan Rulfo", yil: 1955, kapak: "https://covers.openlibrary.org/b/id/5419076-M.jpg", not: "Babasını aramaya giden bir adam, kasabadaki herkesin çoktan ölmüş olduğunu yavaş yavaş anlıyor." },
      { ad: "Arafta", orijinal: "Lincoln in the Bardo", kim: "George Saunders", yil: 2017, kapak: "https://covers.openlibrary.org/b/id/7909378-M.jpg", not: "Lincoln, ölen oğlunun mezarını ziyaret ediyor. Mezarlıktaki ölüler konuşuyor." },
      { ad: "Sevilen", orijinal: "Beloved", kim: "Toni Morrison", yil: 1987, kapak: "https://covers.openlibrary.org/b/id/8261367-M.jpg", not: "Ölmüş bir kız çocuğu, yıllar sonra genç bir kadın olarak eve geri geliyor." },
      { ad: "Hamlet", kim: "William Shakespeare", yil: 1603, kapak: "https://covers.openlibrary.org/b/id/8281954-M.jpg", not: "Ölen kral, oğluna görünüp nasıl öldürüldüğünü anlatıyor." },
      { ad: "Hayvan Mezarlığı", orijinal: "Pet Sematary", kim: "Stephen King", yil: 1983, kapak: "https://covers.openlibrary.org/b/id/12015500-M.jpg", not: "Gömülenlerin geri döndüğü bir mezarlık. Dönenler eskisi gibi değil." },
    ],
    film: [
      { ad: "Truly Madly Deeply", kim: "Anthony Minghella", yil: 1990, kapak: "https://image.tmdb.org/t/p/w185/jjLEXLTXfJPYtl31knRS8bjclf0.jpg", not: "Yas tutan bir kadının ölen sevgilisi bir gün evde beliriyor." },
      { ad: "Uncle Boonmee Who Can Recall His Past Lives", kim: "Apichatpong Weerasethakul", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/kPFkC9EBvllCIuDTR7A0DSEK6gJ.jpg", not: "Akşam yemeğinde ölmüş karısı sofraya oturuyor." },
      { ad: "After Life", orijinal: "Wandafuru raifu", kim: "Hirokazu Kore-eda", yil: 1998, kapak: "https://image.tmdb.org/t/p/w185/bs2M1hqAQl5LeAOPPRV4drwouZS.jpg", not: "Ölenler sonsuza kadar yanlarına alacakları tek bir anıyı seçiyor." },
      { ad: "Altıncı His", orijinal: "The Sixth Sense", kim: "M. Night Shyamalan", yil: 1999, kapak: "https://upload.wikimedia.org/wikipedia/en/a/a4/The_Sixth_Sense_poster.png", not: "Bir çocuk ölüleri görüyor ve bunu bir psikoloğa anlatıyor." },
      { ad: "Volver", kim: "Pedro Almodóvar", yil: 2006, kapak: "https://upload.wikimedia.org/wikipedia/en/2/2b/Volver_Poster.jpg", not: "Yıllar önce ölen bir anne, kızlarının hayatına geri dönüyor." },
    ],
    sarki: [
      { ad: "Bright Horses", kim: "Nick Cave & The Bad Seeds", yil: 2019 },
      { ad: "Death with Dignity", kim: "Sufjan Stevens", yil: 2015 },
      { ad: "Real Death", kim: "Mount Eerie", yil: 2017 },
      { ad: "Wuthering Heights", kim: "Kate Bush", yil: 1978 },
      { ad: "I'll See You in My Dreams", kim: "Bruce Springsteen", yil: 2020 },
    ],
    oyun: [
      { ad: "Spiritfarer", kim: "Thunder Lotus", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/972660/library_600x900.jpg", not: "Ölmüş insanların ruhlarını gemine alıp son yolculuklarına götürüyorsun. Gitmeden önce onlarla yaşıyor, konuşuyorsun." },
      { ad: "Grim Fandango Remastered", kim: "Double Fine Productions", yil: 2015, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/316790/library_600x900.jpg", not: "Ölüler ülkesinde yeni gelenlere yolculuk satan bir iskeletin hikâyesi." },
    ],
  },

  "cocuk-olmak": {
    kitap: [
      { ad: "Okyanus Yolun Sonunda", orijinal: "The Ocean at the End of the Lane", kim: "Neil Gaiman", yil: 2013, kapak: "https://covers.openlibrary.org/b/id/7258156-M.jpg", not: "Bir cenaze için çocukluk evine dönen adam, unuttuğu şeyleri hatırlıyor." },
      { ad: "Karahindiba Şarabı", orijinal: "Dandelion Wine", kim: "Ray Bradbury", yil: 1957, kapak: "https://covers.openlibrary.org/b/id/14831327-M.jpg", not: "On iki yaşında bir çocuğun yazı." },
      { ad: "Sevgili Arsız Ölüm", kim: "Latife Tekin", yil: 1983, kapak: "https://covers.openlibrary.org/b/id/5697756-M.jpg", not: "Köyden kente göçen bir ailenin çocukları. Gerçek ile masal karışık." },
      { ad: "Şeker Portakalı", orijinal: "O Meu Pé de Laranja Lima", kim: "José Mauro de Vasconcelos", yil: 1968, kapak: "https://covers.openlibrary.org/b/id/10413192-M.jpg", not: "Beş yaşındaki Zezé, derdini bahçedeki portakal fidanına anlatıyor." },
      { ad: "Tom's Midnight Garden", kim: "Philippa Pearce", yil: 1958, kapak: "https://covers.openlibrary.org/b/id/3077039-M.jpg", not: "Saat on üçü vurunca açılan bir bahçe, Tom'u geçmişteki bir çocukla buluşturuyor." },
    ],
    film: [
      { ad: "Petite Maman", kim: "Céline Sciamma", yil: 2021, kapak: "https://image.tmdb.org/t/p/w185/fMghdAE1eRk8PdpDftsA574zs0S.jpg", not: "Sekiz yaşında bir kız, ormanda kendi yaşındaki annesiyle karşılaşıyor." },
      { ad: "Bal", kim: "Semih Kaplanoğlu", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/1zeG8HGIJI4ae9SI7SGHhHc7pzG.jpg", not: "Babası kaybolan küçük bir çocuğun gözünden." },
      { ad: "El espíritu de la colmena", kim: "Víctor Erice", yil: 1973, kapak: "https://image.tmdb.org/t/p/w185/o6pUTkoCh4r6EA2dHNFKA40OmH2.jpg", not: "Frankenstein filmini izleyen küçük bir kız, canavarı aramaya başlıyor." },
      { ad: "Stand by Me", kim: "Rob Reiner", yil: 1986, kapak: "https://upload.wikimedia.org/wikipedia/en/7/74/Stand_By_Me_1986_American_Theatrical_Release_Poster.jpg", not: "Bir yazar, on iki yaşındayken arkadaşlarıyla çıktığı yolculuğu hatırlıyor." },
      { ad: "Big", kim: "Penny Marshall", yil: 1988, kapak: "https://upload.wikimedia.org/wikipedia/en/b/be/Big_Poster.jpg", not: "On iki yaşında bir çocuk büyümeyi diliyor ve ertesi sabah yetişkin bedeninde uyanıyor." },
    ],
    sarki: [
      { ad: "Kentucky Avenue", kim: "Tom Waits", yil: 1978 },
      { ad: "Neighborhood #1 (Tunnels)", kim: "Arcade Fire", yil: 2004 },
      { ad: "Childhood", kim: "Michael Jackson", yil: 1995 },
      { ad: "Stressed Out", kim: "Twenty One Pilots", yil: 2015 },
      { ad: "Kids", kim: "MGMT", yil: 2007 },
    ],
    oyun: [
      { ad: "Among the Sleep", kim: "Krillbite Studio", yil: 2014, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/250620/library_600x900.jpg", not: "İki yaşında bir çocuksun. Gece evde annesini arayan bir bebeğin gözünden." },
      { ad: "Costume Quest", kim: "Double Fine Productions", yil: 2010, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/115100/library_600x900.jpg", not: "Cadılar Bayramı'nda kapı kapı dolaşan çocukların kostümleri kavgada gerçeğe dönüşüyor." },
    ],
  },

  oldurulmek: {
    kitap: [
      { ad: "Kırmızı Pazartesi", orijinal: "Crónica de una muerte anunciada", kim: "Gabriel García Márquez", yil: 1981, kapak: "https://covers.openlibrary.org/b/id/8489859-M.jpg", not: "Bütün kasaba onun öldürüleceğini biliyor, sadece kendisi bilmiyor." },
      { ad: "Soğukkanlılıkla", orijinal: "In Cold Blood", kim: "Truman Capote", yil: 1966, kapak: "https://covers.openlibrary.org/b/id/228066-M.jpg", not: "Gerçek olay. Kansas'ta öldürülen bir ailenin hikâyesi." },
      { ad: "The Third Policeman", kim: "Flann O'Brien", yil: 1967, kapak: "https://covers.openlibrary.org/b/id/296165-M.jpg", not: "Anlatıcı ölmüş ama bunu bilmiyor. Saçma ve rüya gibi bir kitap." },
      { ad: "On Kişiydiler", orijinal: "And Then There Were None", kim: "Agatha Christie", yil: 1939, kapak: "https://covers.openlibrary.org/b/id/13622482-M.jpg", not: "Bir adaya çağrılan on kişi, bir çocuk şiirindeki sırayla öldürülüyor." },
      { ad: "İnfaza Çağrı", orijinal: "Priglasheniye na kazn", kim: "Vladimir Nabokov", yil: 1936, kapak: "https://covers.openlibrary.org/b/id/12319409-M.jpg", not: "İdam edilecek bir adam, günün ne zaman geleceğini öğrenemeden hücresinde bekliyor." },
    ],
    film: [
      { ad: "Happy Death Day", kim: "Christopher Landon", yil: 2017, kapak: "https://image.tmdb.org/t/p/w185/cTaEIUYTt52ooq9quVbAQ7NpGwo.jpg", not: "Her gün öldürülüp aynı sabaha uyanmak." },
      { ad: "Spoorloos", kim: "George Sluizer", yil: 1988, kapak: "https://image.tmdb.org/t/p/w185/cyOC0KO1aMikFHPBnZ0OG63TLzO.jpg", not: "Kaybolan sevgilisinin başına ne geldiğini öğrenmeye takıntılı bir adam." },
      { ad: "Carnival of Souls", kim: "Herk Harvey", yil: 1962, kapak: "https://image.tmdb.org/t/p/w185/9ddPGH7kMe81xznwIKCt17VFUPi.jpg", not: "Bir kazadan sağ kurtulan kadın, hâlâ hayatta olup olmadığından şüphe ediyor." },
      { ad: "Sapık", orijinal: "Psycho", kim: "Alfred Hitchcock", yil: 1960, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Psycho_%281960%29_theatrical_poster_%28retouched%29.jpg/250px-Psycho_%281960%29_theatrical_poster_%28retouched%29.jpg", not: "Patronunun parasını çalan bir kadın, gece yanlış motelde duruyor." },
      { ad: "Çığlık", orijinal: "Scream", kim: "Wes Craven", yil: 1996, kapak: "https://upload.wikimedia.org/wikipedia/en/8/86/Scream_%281996_film%29_poster.jpg", not: "Maskeli bir katil, kurbanlarını önce telefonla arayıp korku filmlerinden soru soruyor." },
    ],
    sarki: [
      { ad: "Where the Wild Roses Grow", kim: "Nick Cave & Kylie Minogue", yil: 1995 },
      { ad: "Knives Out", kim: "Radiohead", yil: 2001 },
      { ad: "Down by the Water", kim: "PJ Harvey", yil: 1995 },
      { ad: "Long Black Veil", kim: "Lefty Frizzell", yil: 1959 },
      { ad: "Gallows Pole", kim: "Led Zeppelin", yil: 1970 },
    ],
    oyun: [
      { ad: "Twelve Minutes", kim: "Luís António", yil: 2021, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1097200/library_600x900.jpg", not: "Bir adam evine gelip seni öldürüyor, sen de aynı 12 dakikayı tekrar tekrar yaşıyorsun." },
      { ad: "Among Us", kim: "Innersloth", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/945360/library_600x900.jpg", not: "Uzay gemisindeki mürettebattan biri katil. Kim olduğunu bulamazsan sıra sana geliyor." },
    ],
  },

  yuzmek: {
    kitap: [
      { ad: "The Swimmer", kim: "John Cheever", yil: 1964, not: "Kısa öykü. Bir adam, mahalledeki havuzlardan geçerek eve yüzmeye karar veriyor. Rüya gibi bir yolculuk." },
      { ad: "Dalgalar", orijinal: "The Waves", kim: "Virginia Woolf", yil: 1931, kapak: "https://covers.openlibrary.org/b/id/119517-M.jpg", not: "Altı kişinin iç sesi, denizin dalgalarıyla değişiyor." },
      { ad: "Havuz Başı", kim: "Sait Faik Abasıyanık", yil: 1952, kapak: "https://covers.openlibrary.org/b/id/12226229-M.jpg", not: "Öykü kitabı." },
      { ad: "The Swimmers", kim: "Julie Otsuka", yil: 2022, kapak: "https://covers.openlibrary.org/b/id/11459443-M.jpg", not: "Her gün aynı havuzda yüzen bir grup insan. Havuzun dibinde bir çatlak beliriyor." },
      { ad: "Waterlog", kim: "Roger Deakin", yil: 1999, kapak: "https://covers.openlibrary.org/b/id/71712-M.jpg", not: "Yazar Britanya'yı nehirlerde, göllerde ve denizde yüze yüze geziyor." },
    ],
    film: [
      { ad: "Derinlik Sarhoşluğu", orijinal: "Le Grand Bleu", kim: "Luc Besson", yil: 1988, kapak: "https://image.tmdb.org/t/p/w185/3t5t7yaFiTJQlqxiTkXJMFZdkh3.jpg", not: "Derin dalış yapan bir adam, suyun altında kalmak istiyor." },
      { ad: "Deep End", kim: "Jerzy Skolimowski", yil: 1970, kapak: "https://image.tmdb.org/t/p/w185/8pZxUJTgjerjxuifSU13B8pXAJB.jpg", not: "Londra'da bir hamam ve yüzme havuzunda çalışan bir genç." },
      { ad: "Swimming Pool", kim: "François Ozon", yil: 2003, kapak: "https://image.tmdb.org/t/p/w185/10xMAznUxI0LZPYyPxA9WjJsThr.jpg", not: "Bir yazar, yazlık bir evin havuzu başında hayal ile gerçeği karıştırıyor." },
      { ad: "Nyad", kim: "Elizabeth Chai Vasarhelyi ve Jimmy Chin", yil: 2023, kapak: "https://upload.wikimedia.org/wikipedia/en/7/76/Nyad_film_poster.jpg", not: "Diana Nyad altmış yaşından sonra Küba'dan Florida'ya yüzmeye çalışıyor." },
      { ad: "Yüzücüler", orijinal: "The Swimmers", kim: "Sally El Hosaini", yil: 2022, kapak: "https://upload.wikimedia.org/wikipedia/en/9/99/The_Swimmers.jpg", not: "Suriye'den kaçan yüzücü iki kız kardeş, batan botu yüzerek kıyıya çekiyor. Gerçek bir hikâye." },
    ],
    sarki: [
      { ad: "Song to the Siren", kim: "This Mortal Coil", yil: 1983 },
      { ad: "The Swimming Song", kim: "Loudon Wainwright III", yil: 1973 },
      { ad: "Underwater Love", kim: "Smoke City", yil: 1997 },
      { ad: "Nightswimming", kim: "R.E.M.", yil: 1992 },
      { ad: "Octopus's Garden", kim: "The Beatles", yil: 1969 },
    ],
    oyun: [
      { ad: "Abzû", kim: "Giant Squid", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/384190/library_600x900.jpg", not: "Sessiz bir okyanusun derinliklerinde balık sürüleriyle birlikte yüzüyorsun." },
      { ad: "Beyond Blue", kim: "E-Line Media", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/883360/library_600x900.jpg", not: "Yakın gelecekte bir bilim insanı olarak okyanusta dalıp balinaları izliyorsun." },
    ],
  },

  cinsel: {
    kitap: [
      { ad: "Masumiyet Müzesi", kim: "Orhan Pamuk", yil: 2008, kapak: "https://covers.openlibrary.org/b/id/6306596-M.jpg", not: "Kemal'in Füsun'a duyduğu ve yıllarca bırakamadığı arzu." },
      { ad: "Lady Chatterley'nin Sevgilisi", orijinal: "Lady Chatterley's Lover", kim: "D. H. Lawrence", yil: 1928, kapak: "https://covers.openlibrary.org/b/id/12983362-M.jpg", not: "Cinsel sahneleri yüzünden İngiltere'de 1960'a kadar yasaklı kalan roman." },
      { ad: "Giovanni'nin Odası", orijinal: "Giovanni's Room", kim: "James Baldwin", yil: 1956, kapak: "https://covers.openlibrary.org/b/id/97395-M.jpg", not: "Paris'te bir Amerikalının bir erkeğe duyduğu ve kabullenemediği arzu." },
      { ad: "Aşk-ı Memnu", kim: "Halid Ziya Uşaklıgil", yil: 1900, kapak: "https://covers.openlibrary.org/b/id/10849165-M.jpg", not: "Boğaz'daki bir yalıda, evli bir kadınla kocasının yeğeni arasındaki yasak ilişki." },
      { ad: "Carol", orijinal: "The Price of Salt", kim: "Patricia Highsmith", yil: 1952, kapak: "https://covers.openlibrary.org/b/id/250778-M.jpg", not: "1950'lerin New York'unda iki kadının gizlemek zorunda kaldığı aşk." },
    ],
    film: [
      { ad: "Aşk Zamanı", orijinal: "Huā yàng nián huá", kim: "Wong Kar-wai", yil: 2000, kapak: "https://image.tmdb.org/t/p/w185/8BgGbbWiLNhPtkMkN0gGTnbtvBv.jpg", not: "Hiç dokunmadan geçen bir arzunun filmi." },
      { ad: "Alev Almış Bir Genç Kızın Portresi", orijinal: "Portrait de la jeune fille en feu", kim: "Céline Sciamma", yil: 2019, kapak: "https://image.tmdb.org/t/p/w185/2LquGwEhbg3soxSCs9VNyh5VJd9.jpg", not: "Bir ressamla resmini yaptığı kadın arasında, bakışlarla başlayan bir ilişki." },
      { ad: "Brokeback Mountain", kim: "Ang Lee", yil: 2005, kapak: "https://image.tmdb.org/t/p/w185/aByfQOQBNa4CMFwIgq3QrqY2ZHh.jpg", not: "Bir yaz dağda başlayan ve yirmi yıl gizli kalan bir ilişki." },
      { ad: "Hizmetçi", orijinal: "Ah-ga-ssi", kim: "Park Chan-wook", yil: 2016, kapak: "https://upload.wikimedia.org/wikipedia/en/a/a2/The_Handmaiden_film.png", not: "Bir mirasçıyı dolandırmak için evine giren hizmetçi ona âşık oluyor." },
      { ad: "Weekend", kim: "Andrew Haigh", yil: 2011, kapak: "https://upload.wikimedia.org/wikipedia/en/1/14/Weekend_2011_film_poster.png", not: "Bir gece kulübünde tanışan iki adam, tek bir hafta sonunda birbirine yaklaşıyor." },
    ],
    sarki: [
      { ad: "Sexual Healing", kim: "Marvin Gaye", yil: 1982 },
      { ad: "Je t'aime... moi non plus", kim: "Serge Gainsbourg ve Jane Birkin", yil: 1969 },
      { ad: "Kiss", kim: "Prince", yil: 1986 },
      { ad: "Wicked Game", kim: "Chris Isaak", yil: 1989 },
      { ad: "Justify My Love", kim: "Madonna", yil: 1990 },
    ],
    oyun: [
      { ad: "Florence", kim: "Mountains", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1102130/library_600x900.jpg", not: "Bir ilişkinin ilk karşılaşmadan ayrılığa kadar küçük anları, neredeyse hiç yazı olmadan." },
      { ad: "Catherine Classic", kim: "Atlus", yil: 2019, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/893180/library_600x900.jpg", not: "Sevgilisini aldatan bir adam her gece kâbusunda bir kuleye tırmanıyor." },
    ],
  },

  "dusmenin-esigi": {
    kitap: [
      { ad: "Çavdar Tarlasında Çocuklar", orijinal: "The Catcher in the Rye", kim: "J. D. Salinger", yil: 1951, kapak: "https://covers.openlibrary.org/b/id/9273490-M.jpg", not: "Holden, uçurumun kenarında oynayan çocukları düşmeden yakalayan biri olmayı hayal ediyor." },
      { ad: "San Luis Rey Köprüsü", orijinal: "The Bridge of San Luis Rey", kim: "Thornton Wilder", yil: 1927, kapak: "https://covers.openlibrary.org/b/id/40577-M.jpg", not: "Peru'da bir köprü çöküyor ve üstündeki beş kişi uçuruma düşüyor. Kitap neden onlar olduğunu soruyor." },
      { ad: "D'entre les morts", kim: "Boileau-Narcejac", yil: 1954, kapak: "https://covers.openlibrary.org/b/id/9726489-M.jpg", not: "Yükseklik korkusu olan eski bir polisin hikâyesi. Hitchcock'un Vertigo'su bu romandan." },
      { ad: "Ağaca Tüneyen Baron", orijinal: "Il barone rampante", kim: "Italo Calvino", yil: 1957, kapak: "https://covers.openlibrary.org/b/id/115978-M.jpg", not: "Bir çocuk ağaca çıkıyor ve bir daha yere inmemeye karar veriyor." },
      { ad: "Annapurna", kim: "Maurice Herzog", yil: 1951, kapak: "https://covers.openlibrary.org/b/id/782469-M.jpg", not: "8000 metreyi geçen ilk zirve tırmanışını, dönüş yolunda ölümden dönen ekibin lideri anlatıyor." },
    ],
    film: [
      { ad: "Man on Wire", kim: "James Marsh", yil: 2008, kapak: "https://image.tmdb.org/t/p/w185/1mS4rhIgHZcHIvf1beP9Av0Ui33.jpg", not: "Belgesel. Philippe Petit 1974'te İkiz Kuleler'in arasına gerdiği bir telin üstünde yürüyor." },
      { ad: "Free Solo", kim: "Elizabeth Chai Vasarhelyi ve Jimmy Chin", yil: 2018, kapak: "https://image.tmdb.org/t/p/w185/v4QfYZMACODlWul9doN9RxE99ag.jpg", not: "Belgesel. Alex Honnold 900 metrelik bir kaya duvarına ipsiz tırmanıyor." },
      { ad: "Safety Last!", kim: "Fred C. Newmeyer ve Sam Taylor", yil: 1923, kapak: "https://image.tmdb.org/t/p/w185/fEt5HWJ32ek8ibef7zSZnA00Jp0.jpg", not: "Harold Lloyd bir binanın duvarındaki saatin akrebine asılı kalıyor. Sessiz film." },
      { ad: "Fall", kim: "Scott Mann", yil: 2022, kapak: "https://upload.wikimedia.org/wikipedia/en/2/2a/Fall_%282022_film%29.jpg", not: "İki kadın, 600 metrelik bir kulenin tepesinde merdivensiz kalıyor." },
      { ad: "The Italian Job", kim: "Peter Collinson", yil: 1969, kapak: "https://upload.wikimedia.org/wikipedia/en/b/b3/The_Italian_Job_1969_poster.jpg", not: "Soygun filmi, uçurumun kenarında sallanan bir otobüsle bitiyor." },
    ],
    sarki: [
      { ad: "Livin' on the Edge", kim: "Aerosmith", yil: 1993 },
      { ad: "Vertigo", kim: "U2", yil: 2004 },
      { ad: "Cliffs of Dover", kim: "Eric Johnson", yil: 1990 },
      { ad: "The Edge of Glory", kim: "Lady Gaga", yil: 2011 },
      { ad: "Up on the Roof", kim: "The Drifters", yil: 1962 },
    ],
    oyun: [
      { ad: "Getting Over It with Bennett Foddy", kim: "Bennett Foddy", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/240720/library_600x900.jpg", not: "Elinde bir çekiçle dağa tırmanıyorsun. Tek bir hata seni en başa düşürebilir." },
      { ad: "Jusant", kim: "Don't Nod", yil: 2023, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1977170/library_600x900.jpg", not: "Suyu çekilmiş bir dünyada, bulutlara uzanan bir kuleye iple tırmanıyorsun." },
    ],
  },

  bocekler: {
    kitap: [
      { ad: "Charlotte'un Ağı", orijinal: "Charlotte's Web", kim: "E. B. White", yil: 1952, kapak: "https://covers.openlibrary.org/b/id/8461797-M.jpg", not: "Bir örümcek, kesilmesin diye bir domuzun adını ağına yazıyor." },
      { ad: "The Beetle", kim: "Richard Marsh", yil: 1897, kapak: "https://covers.openlibrary.org/b/id/750958-M.jpg", not: "Londra'da bir böceğe dönüşebilen bir varlık. Yayımlandığı yıl Drakula'dan çok satmıştı." },
      { ad: "G.H.'ye Göre Tutku", orijinal: "A Paixão Segundo G.H.", kim: "Clarice Lispector", yil: 1964, kapak: "https://covers.openlibrary.org/b/id/4141933-M.jpg", not: "Bir kadın, hizmetçi odasının dolabında gördüğü bir hamamböceğiyle yüzleşiyor." },
      { ad: "Karıncalar", orijinal: "Les Fourmis", kim: "Bernard Werber", yil: 1991, kapak: "https://covers.openlibrary.org/b/id/10751960-M.jpg", not: "Hikâyenin yarısı insanların, yarısı bir karınca kolonisinin gözünden." },
      { ad: "James and the Giant Peach", kim: "Roald Dahl", yil: 1961, kapak: "https://covers.openlibrary.org/b/id/8252454-M.jpg", not: "Bir çocuk, dev bir şeftalinin içinde kendi boyundaki böceklerle yolculuk ediyor." },
    ],
    film: [
      { ad: "Sinek", orijinal: "The Fly", kim: "David Cronenberg", yil: 1986, kapak: "https://image.tmdb.org/t/p/w185/8gZWMhJHRvaXdXsNhERtqNHYpH3.jpg", not: "Bir bilim insanı, deneyine karışan bir sinekle yavaş yavaş birleşiyor." },
      { ad: "Arachnophobia", kim: "Frank Marshall", yil: 1990, kapak: "https://image.tmdb.org/t/p/w185/kGKBlytAKCGXwcAzpMFYcjvnIdQ.jpg", not: "Küçük bir kasaba, Venezuela'dan gelen zehirli örümceklerle doluyor." },
      { ad: "Them!", kim: "Gordon Douglas", yil: 1954, kapak: "https://image.tmdb.org/t/p/w185/tP352STF6BvSROi8K3CMM799TVo.jpg", not: "Nükleer denemelerden sonra dev karıncalar ortaya çıkıyor." },
      { ad: "Bir Böceğin Yaşamı", orijinal: "A Bug's Life", kim: "John Lasseter", yil: 1998, kapak: "https://upload.wikimedia.org/wikipedia/en/c/cc/A_Bug%27s_Life.jpg", not: "Bir karınca, çekirgelere karşı koymak için sirk böceklerini savaşçı sanıp koloniye getiriyor." },
      { ad: "Microcosmos", kim: "Claude Nuridsany ve Marie Pérennou", yil: 1996, kapak: "https://upload.wikimedia.org/wikipedia/en/9/9a/Microcosmos.jpg", not: "Bir çayırdaki böceklerin bir günü, yakın çekimle. Neredeyse hiç konuşma yok." },
    ],
    sarki: [
      { ad: "Spiders (Kidsmoke)", kim: "Wilco", yil: 2004 },
      { ad: "The Spider and the Fly", kim: "The Rolling Stones", yil: 1965 },
      { ad: "Bugs", kim: "Pearl Jam", yil: 1994 },
      { ad: "Boris the Spider", kim: "The Who", yil: 1966 },
      { ad: "Human Fly", kim: "The Cramps", yil: 1978 },
    ],
    oyun: [
      { ad: "Hollow Knight", kim: "Team Cherry", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900.jpg", not: "Böceklerin yaşadığı, yerin altına gömülmüş bir krallıkta geçiyor." },
      { ad: "Grounded", kim: "Obsidian Entertainment", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/962130/library_600x900.jpg", not: "Karınca boyuna küçülüp bir evin bahçesinde örümceklerden kaçıyorsun." },
    ],
  },

  ciplak: {
    kitap: [
      { ad: "İmparatorun Yeni Giysileri", orijinal: "Kejserens nye Klæder", kim: "Hans Christian Andersen", yil: 1837, kapak: "https://covers.openlibrary.org/b/id/1363457-M.jpg", not: "Herkesin önünde çıplak yürüyen ama bunu fark etmeyen bir imparator." },
      { ad: "Çıplak Maymun", orijinal: "The Naked Ape", kim: "Desmond Morris", yil: 1967, kapak: "https://covers.openlibrary.org/b/id/12887819-M.jpg", not: "Bir zoolog insanı, tüysüz bir maymun türü gibi inceliyor." },
      { ad: "Manzaralı Oda", orijinal: "A Room with a View", kim: "E. M. Forster", yil: 1908, kapak: "https://covers.openlibrary.org/b/id/1748132-M.jpg", not: "Üç adamın gölde çıplak yüzerken yakalandığı ünlü bir sahnesi var." },
      { ad: "Görme Biçimleri", orijinal: "Ways of Seeing", kim: "John Berger", yil: 1972, kapak: "https://covers.openlibrary.org/b/id/95272-M.jpg", not: "Çıplak olmakla resimde \"nü\" olarak seyredilmek arasındaki farkı anlatan bir bölümü var." },
      { ad: "Naked", kim: "David Sedaris", yil: 1997, kapak: "https://covers.openlibrary.org/b/id/2406053-M.jpg", not: "Kitaba adını veren yazıda Sedaris bir çıplaklar kampına gidiyor." },
    ],
    film: [
      { ad: "The Full Monty", kim: "Peter Cattaneo", yil: 1997, kapak: "https://image.tmdb.org/t/p/w185/fjg4EvzoLZVcZli4BwJIytJ6yjn.jpg", not: "İşsiz kalan altı adam para kazanmak için sahnede soyunmaya karar veriyor." },
      { ad: "La Belle Noiseuse", kim: "Jacques Rivette", yil: 1991, kapak: "https://image.tmdb.org/t/p/w185/n6f7I9RUdoDa9AgM9X2oAc3pk4l.jpg", not: "Bir ressam ile ona günlerce çıplak poz veren bir kadın." },
      { ad: "Extase", kim: "Gustav Machatý", yil: 1933, kapak: "https://image.tmdb.org/t/p/w185/nwCNnXnw0iYsMdWqp4qyGrzHTh0.jpg", not: "Hedy Lamarr'ın göle girdiği sahne yüzünden birçok ülkede yasaklanan bir film." },
      { ad: "Takvim Kızları", orijinal: "Calendar Girls", kim: "Nigel Cole", yil: 2003, kapak: "https://upload.wikimedia.org/wikipedia/en/a/ad/Calendar_Girls.jpg", not: "Orta yaşlı kadınlar, hastaneye para toplamak için çıplak poz verip takvim yapıyor." },
      { ad: "Toni Erdmann", kim: "Maren Ade", yil: 2016, kapak: "https://upload.wikimedia.org/wikipedia/en/7/78/Toni_Erdmann.png", not: "Bir iş kadını, evindeki partinin kapısını konuklarına çıplak açıyor." },
    ],
    sarki: [
      { ad: "Nude", kim: "Radiohead", yil: 2007 },
      { ad: "Naked as We Came", kim: "Iron & Wine", yil: 2004 },
      { ad: "The Emperor's New Clothes", kim: "Sinéad O'Connor", yil: 1990 },
      { ad: "The Streak", kim: "Ray Stevens", yil: 1974 },
      { ad: "Naked in the Rain", kim: "Red Hot Chili Peppers", yil: 1991 },
    ],
    oyun: [
      { ad: "Rust", kim: "Facepunch Studios", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252490/library_600x900.jpg", not: "Herkes oyuna çıplak ve elinde bir taşla başlıyor." },
      { ad: "Conan Exiles", kim: "Funcom", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/440900/library_600x900.jpg", not: "Çölde neredeyse çıplak başlıyorsun. İlk işlerinden biri kendine giysi yapmak." },
    ],
  },

  "uygunsuz-giyinmek": {
    kitap: [
      { ad: "Palto", orijinal: "Shinel", kim: "Nikolay Gogol", yil: 1842, kapak: "https://covers.openlibrary.org/b/id/1825511-M.jpg", not: "Eski paltosu yüzünden alay edilen bir memur, yeni bir palto için her şeyini veriyor." },
      { ad: "Şeytan Marka Giyer", orijinal: "The Devil Wears Prada", kim: "Lauren Weisberger", yil: 2003, kapak: "https://covers.openlibrary.org/b/id/528271-M.jpg", not: "Bir moda dergisine giren genç kadın, kıyafetleri yüzünden ilk günden küçümseniyor." },
      { ad: "Külkedisi", orijinal: "Aschenputtel", kim: "Grimm Kardeşler", yil: 1812, kapak: "https://covers.openlibrary.org/b/id/15099687-M.jpg", not: "Paçavralar içindeki bir kız, bir gece için baloya gidiyor." },
      { ad: "Pippi Uzunçorap", orijinal: "Pippi Långstrump", kim: "Astrid Lindgren", yil: 1945, kapak: "https://covers.openlibrary.org/b/id/12391198-M.jpg", not: "Dünyanın en güçlü kızı, bir ayağında kahverengi, öbüründe siyah çorapla geziyor." },
      { ad: "Don Kişot", orijinal: "Don Quijote de la Mancha", kim: "Miguel de Cervantes", yil: 1605, kapak: "https://covers.openlibrary.org/b/id/13846974-M.jpg", not: "Eski bir zırhı kuşanıp şövalye olduğuna inanan bir adam, yanına komşusunu da katıp yola çıkıyor." },
    ],
    film: [
      { ad: "Bridget Jones'un Günlüğü", orijinal: "Bridget Jones's Diary", kim: "Sharon Maguire", yil: 2001, kapak: "https://image.tmdb.org/t/p/w185/olMTi7uCaec9Yr3Ar07D2SIja1G.jpg", not: "Kostüm partisi sandığı bir davete tavşan kostümüyle gidiyor." },
      { ad: "Kötü Kızlar", orijinal: "Mean Girls", kim: "Mark Waters", yil: 2004, kapak: "https://image.tmdb.org/t/p/w185/2ZkuQXvVhh45uSvkBej4S7Ix1NJ.jpg", not: "Okulun ilk Cadılar Bayramı partisine herkesten farklı giyinmiş olarak gidiyor." },
      { ad: "The Pajama Game", kim: "George Abbott ve Stanley Donen", yil: 1957, kapak: "https://image.tmdb.org/t/p/w185/71Q9f7byPqH8trF4BvZOlXnhO2D.jpg", not: "Bir pijama fabrikasında geçen müzikal." },
      { ad: "Özel Bir Kadın", orijinal: "Pretty Woman", kim: "Garry Marshall", yil: 1990, kapak: "https://upload.wikimedia.org/wikipedia/en/b/b6/Pretty_woman_movie.jpg", not: "Vivian, kıyafeti yüzünden lüks bir mağazadan geri çevriliyor." },
      { ad: "Büyük Lebowski", orijinal: "The Big Lebowski", kim: "Joel Coen", yil: 1998, kapak: "https://upload.wikimedia.org/wikipedia/en/3/35/Biglebowskiposter.jpg", not: "Filmin başında Ahbap, süpermarkete sabahlıkla gidiyor." },
    ],
    sarki: [
      { ad: "Pyjamarama", kim: "Roxy Music", yil: 1973 },
      { ad: "Sharp Dressed Man", kim: "ZZ Top", yil: 1983 },
      { ad: "Dress", kim: "PJ Harvey", yil: 1991 },
      { ad: "Itsy Bitsy Teenie Weenie Yellow Polkadot Bikini", kim: "Brian Hyland", yil: 1960 },
      { ad: "Raspberry Beret", kim: "Prince", yil: 1985 },
    ],
    oyun: [
      { ad: "Pajama Sam: No Need to Hide When It's Dark Outside", kim: "Humongous Entertainment", yil: 1996, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/283960/library_600x900.jpg", not: "Pijamasıyla karanlığın ülkesine giden küçük bir çocuk." },
      { ad: "Hitman World of Assassination", kim: "IO Interactive", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1659040/library_600x900.jpg", not: "Her yere kılık değiştirerek giriyorsun. Yanlış kıyafetle girdiğin yerde hemen fark ediliyorsun." },
    ],
  },

  "yeni-oda": {
    kitap: [
      { ad: "Aslan, Cadı ve Dolap", orijinal: "The Lion, the Witch and the Wardrobe", kim: "C. S. Lewis", yil: 1950, kapak: "https://covers.openlibrary.org/b/id/8441376-M.jpg", not: "Boş bir odadaki gardırobun arkasında başka bir ülke var." },
      { ad: "Coraline", kim: "Neil Gaiman", yil: 2002, kapak: "https://covers.openlibrary.org/b/id/14171421-M.jpg", not: "Yeni evlerindeki tuğlayla örülmüş bir kapının arkasında evin bir benzeri var." },
      { ad: "Piranesi", kim: "Susanna Clarke", yil: 2020, kapak: "https://covers.openlibrary.org/b/id/10226290-M.jpg", not: "Sonsuz salonlardan ve heykellerden oluşan bir evde yaşayan bir adam." },
      { ad: "Gizli Bahçe", orijinal: "The Secret Garden", kim: "Frances Hodgson Burnett", yil: 1911, kapak: "https://covers.openlibrary.org/b/id/12622062-M.jpg", not: "Bir kız, amcasının malikânesinde on yıldır kilitli duran bahçenin anahtarını buluyor." },
      { ad: "Mavi Sakal", orijinal: "La Barbe bleue", kim: "Charles Perrault", yil: 1697, kapak: "https://covers.openlibrary.org/b/id/14841163-M.jpg", not: "Yeni gelin, evde açması yasaklanan tek odanın kapısını açıyor." },
    ],
    film: [
      { ad: "John Malkovich Olmak", orijinal: "Being John Malkovich", kim: "Spike Jonze", yil: 1999, kapak: "https://image.tmdb.org/t/p/w185/31FGQu3OnwdmS4COquENe0vMZc0.jpg", not: "Bir ofis binasının 7½. katındaki küçük bir kapı, bir aktörün kafasının içine açılıyor." },
      { ad: "Pan'ın Labirenti", orijinal: "El laberinto del fauno", kim: "Guillermo del Toro", yil: 2006, kapak: "https://image.tmdb.org/t/p/w185/khBQ6nN5FLfg9XgPXIZDkABJjqo.jpg", not: "Bir kız, yeni evinin bahçesindeki labirentte başka bir dünyaya açılan kapılar buluyor." },
      { ad: "Barbarian", kim: "Zach Cregger", yil: 2022, kapak: "https://image.tmdb.org/t/p/w185/idT5mnqPcJgSkvpDX7pJffBzdVH.jpg", not: "Kiralık bir evin bodrumunda, kimsenin bilmediği koridorlar ve odalar var." },
      { ad: "Sevimli Canavarlar", orijinal: "Monsters, Inc.", kim: "Pete Docter", yil: 2001, kapak: "https://upload.wikimedia.org/wikipedia/en/6/63/Monsters_Inc.JPG", not: "Fabrikadaki her dolap kapısı başka bir çocuğun odasına açılıyor." },
      { ad: "The Skeleton Key", kim: "Iain Softley", yil: 2005, kapak: "https://upload.wikimedia.org/wikipedia/en/0/05/Skeleton_key.jpg", not: "Bir hastabakıcının elindeki anahtar evdeki bütün kapıları açıyor, tavan arasındaki bir oda hariç." },
    ],
    sarki: [
      { ad: "Secret Door", kim: "Arctic Monkeys", yil: 2009 },
      { ad: "In My Room", kim: "The Beach Boys", yil: 1963 },
      { ad: "This Must Be the Place (Naive Melody)", kim: "Talking Heads", yil: 1983 },
      { ad: "The Green Door", kim: "Jim Lowe", yil: 1956 },
      { ad: "Break On Through (To the Other Side)", kim: "The Doors", yil: 1967 },
    ],
    oyun: [
      { ad: "What Remains of Edith Finch", kim: "Giant Sparrow", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/501300/library_600x900.jpg", not: "Ailenin eski evinde, mühürlenmiş odalara gizli geçitlerden giriyorsun." },
      { ad: "Blue Prince", kim: "Dogubomb", yil: 2025, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1569580/library_600x900.jpg", not: "Odaları her gün değişen bir malikânede 46. odayı arıyorsun." },
    ],
  },

  "arac-kontrol": {
    kitap: [
      { ad: "Crash", kim: "J. G. Ballard", yil: 1973, kapak: "https://covers.openlibrary.org/b/id/6484321-M.jpg", not: "Bir trafik kazasından sonra kazalara takıntılı hâle gelen bir adam." },
      { ad: "Le Salaire de la peur", kim: "Georges Arnaud", yil: 1950, kapak: "https://covers.openlibrary.org/b/id/14910920-M.jpg", not: "Dört adam, kötü yollarda patlamaya hazır nitrogliserin yüklü kamyonlar sürüyor." },
      { ad: "Muhteşem Gatsby", orijinal: "The Great Gatsby", kim: "F. Scott Fitzgerald", yil: 1925, kapak: "https://covers.openlibrary.org/b/id/10590366-M.jpg", not: "Romanın sonunu bir gece yolunda olan bir araba kazası belirliyor." },
      { ad: "Ethan Frome", kim: "Edith Wharton", yil: 1911, kapak: "https://covers.openlibrary.org/b/id/8303480-M.jpg", not: "Romanın dönüm noktası, bir kızağın bile isteye ağaca sürülmesi." },
      { ad: "Söğütlükte Rüzgâr", orijinal: "The Wind in the Willows", kim: "Kenneth Grahame", yil: 1908, kapak: "https://covers.openlibrary.org/b/id/13335427-M.jpg", not: "Bay Kurbağa otomobillere kafayı takıyor ve kullandığı her arabayı kazaya sokuyor." },
    ],
    film: [
      { ad: "Hız Tuzağı", orijinal: "Speed", kim: "Jan de Bont", yil: 1994, kapak: "https://image.tmdb.org/t/p/w185/82PkCE4R95KhHICUDF7G4Ly2z3l.jpg", not: "Saatte 80 kilometrenin altına düşerse patlayacak bir otobüs." },
      { ad: "Sorcerer", kim: "William Friedkin", yil: 1977, kapak: "https://image.tmdb.org/t/p/w185/2b7oexm173SF1FSEq0DdgxZZNRH.jpg", not: "Dökülen bir köprünün üstünden geçmeye çalışan dinamit yüklü bir kamyon." },
      { ad: "Christine", kim: "John Carpenter", yil: 1983, kapak: "https://image.tmdb.org/t/p/w185/mMtUJke2TtIoT6JB9hkvERmsSu8.jpg", not: "Kendi kendine giden ve kimsenin durduramadığı bir araba." },
      { ad: "Durdurulamaz", orijinal: "Unstoppable", kim: "Tony Scott", yil: 2010, kapak: "https://upload.wikimedia.org/wikipedia/en/9/9e/Unstoppable_Poster.jpg", not: "Kimyasal madde taşıyan sürücüsüz bir tren, iki demiryolcunun durdurmaya çalıştığı bir hızla gidiyor." },
      { ad: "Küçük Gün Işığım", orijinal: "Little Miss Sunshine", kim: "Jonathan Dayton ve Valerie Faris", yil: 2006, kapak: "https://upload.wikimedia.org/wikipedia/en/1/16/Little_miss_sunshine_poster.jpg", not: "Debriyajı bozulan minibüsü aile her seferinde iterek çalıştırıp koşarak biniyor." },
    ],
    sarki: [
      { ad: "Dead Man's Curve", kim: "Jan and Dean", yil: 1964 },
      { ad: "Drive", kim: "The Cars", yil: 1984 },
      { ad: "Crash", kim: "The Primitives", yil: 1988 },
      { ad: "Always Crashing in the Same Car", kim: "David Bowie", yil: 1977 },
      { ad: "Detroit Rock City", kim: "Kiss", yil: 1976 },
    ],
    oyun: [
      { ad: "BeamNG.drive", kim: "BeamNG", yil: 2015, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/284160/library_600x900.jpg", not: "Arabaların her parçasının gerçekçi biçimde ezilip koptuğu bir sürüş simülasyonu." },
      { ad: "Wreckfest", kim: "Bugbear Entertainment", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/228380/library_600x900.jpg", not: "Kazanın serbest olduğu bir yarış oyunu. Arabalar parça parça dökülüyor." },
    ],
  },

  yemek: {
    kitap: [
      { ad: "Acı Çikolata", orijinal: "Como agua para chocolate", kim: "Laura Esquivel", yil: 1989, kapak: "https://covers.openlibrary.org/b/id/8372632-M.jpg", not: "Tita'nın duyguları pişirdiği yemeklere geçiyor, yiyen herkes aynı şeyi hissediyor." },
      { ad: "Charlie'nin Çikolata Fabrikası", orijinal: "Charlie and the Chocolate Factory", kim: "Roald Dahl", yil: 1964, kapak: "https://covers.openlibrary.org/b/id/12459564-M.jpg", not: "Çikolatadan bir nehrin aktığı bir fabrika." },
      { ad: "Swann'ların Tarafı", orijinal: "Du côté de chez Swann", kim: "Marcel Proust", yil: 1913, kapak: "https://covers.openlibrary.org/b/id/11967344-M.jpg", not: "Çaya batırılan bir madlen bütün bir çocukluğu geri getiriyor." },
      { ad: "Çikolata", orijinal: "Chocolat", kim: "Joanne Harris", yil: 1999, kapak: "https://covers.openlibrary.org/b/id/367685-M.jpg", not: "Bir kadın, küçük bir Fransız kasabasında büyük perhiz sırasında çikolata dükkânı açıyor." },
      { ad: "Mutfak", orijinal: "Kitchin", kim: "Banana Yoshimoto", yil: 1988, kapak: "https://covers.openlibrary.org/b/id/13589701-M.jpg", not: "Büyükannesini kaybeden genç bir kadın, en rahat uykuyu buzdolabının yanında uyuyor." },
    ],
    film: [
      { ad: "Babette'nin Şöleni", orijinal: "Babettes gæstebud", kim: "Gabriel Axel", yil: 1987, kapak: "https://image.tmdb.org/t/p/w185/3ibptSbnAHd0SUBnOKapNZQBpCl.jpg", not: "Piyangodan çıkan bütün parasını bir köye tek bir akşam yemeği hazırlamaya harcayan bir aşçı." },
      { ad: "Ratatouille", kim: "Brad Bird", yil: 2007, kapak: "https://image.tmdb.org/t/p/w185/t3vaWRPSf6WjDSamIkKDs1iQWna.jpg", not: "Paris'te şef olmak isteyen bir fare." },
      { ad: "Tampopo", kim: "Jūzō Itami", yil: 1985, kapak: "https://image.tmdb.org/t/p/w185/ArYdSuX3zY9fMsE4LqmBl7xJq5R.jpg", not: "Bir kadının mükemmel ramen tarifini arayışı." },
      { ad: "Big Night", kim: "Campbell Scott ve Stanley Tucci", yil: 1996, kapak: "https://upload.wikimedia.org/wikipedia/en/7/70/Big_night.jpg", not: "İki kardeş, batmak üzere olan lokantalarını kurtarmak için tek bir akşam yemeğine her şeylerini yatırıyor." },
      { ad: "Sefer Tası", orijinal: "Dabba", kim: "Ritesh Batra", yil: 2013, kapak: "https://upload.wikimedia.org/wikipedia/en/8/81/The_Lunchbox_poster.jpg", not: "Yanlış adrese giden bir öğle yemeği, Mumbai'de iki yabancıyı mektup arkadaşı yapıyor." },
    ],
    sarki: [
      { ad: "Savoy Truffle", kim: "The Beatles", yil: 1968 },
      { ad: "Cheeseburger in Paradise", kim: "Jimmy Buffett", yil: 1978 },
      { ad: "Peaches", kim: "The Presidents of the United States of America", yil: 1995 },
      { ad: "Jambalaya (On the Bayou)", kim: "Hank Williams", yil: 1952 },
      { ad: "Domates Biber Patlıcan", kim: "Barış Manço", yil: 1989 },
    ],
    oyun: [
      { ad: "Venba", kim: "Visai Games", yil: 2023, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1491670/library_600x900.jpg", not: "Kanada'ya göç etmiş bir annenin, kaybolmuş tarifleri yeniden pişirmeye çalışması." },
      { ad: "Dave the Diver", kim: "MINTROCKET", yil: 2023, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1868140/library_600x900.jpg", not: "Gündüz dalıp balık tutuyor, akşam suşi lokantasında servis yapıyorsun." },
    ],
  },

  yangin: {
    kitap: [
      { ad: "Fahrenheit 451", kim: "Ray Bradbury", yil: 1953, kapak: "https://covers.openlibrary.org/b/id/12993656-M.jpg", not: "İtfaiyecilerin yangın söndürmek yerine kitap yaktığı bir gelecek." },
      { ad: "Rebecca", kim: "Daphne du Maurier", yil: 1938, kapak: "https://covers.openlibrary.org/b/id/8238729-M.jpg", not: "Rüyada eve dönüşle başlayan ve büyük bir yangınla biten bir roman." },
      { ad: "Jane Eyre", kim: "Charlotte Brontë", yil: 1847, kapak: "https://covers.openlibrary.org/b/id/8235363-M.jpg", not: "Gece yatak odasındaki perdeler tutuşuyor, evde gizlenen biri var." },
      { ad: "Altın Köşk Tapınağı", orijinal: "Kinkakuji", kim: "Yukio Mishima", yil: 1956, kapak: "https://covers.openlibrary.org/b/id/97144-M.jpg", not: "Genç bir rahip adayı, güzelliğine takıldığı tapınağı yakıyor. Gerçek bir olaydan." },
      { ad: "Little Fires Everywhere", kim: "Celeste Ng", yil: 2017, kapak: "https://covers.openlibrary.org/b/id/8111914-M.jpg", not: "Roman yanan bir evle başlıyor, sonra yangına nasıl gelindiğini anlatıyor." },
    ],
    film: [
      { ad: "Yangın Kulesi", orijinal: "The Towering Inferno", kim: "John Guillermin", yil: 1974, kapak: "https://image.tmdb.org/t/p/w185/mFM1GbrRrT3DWUFFo8koSITFnYe.jpg", not: "Açılış gecesinde yanmaya başlayan dünyanın en yüksek binası." },
      { ad: "Backdraft", kim: "Ron Howard", yil: 1991, kapak: "https://image.tmdb.org/t/p/w185/bymJtYNIdiAiBR1LRetaJXbfryc.jpg", not: "Chicago'da bir kundakçıyı arayan iki itfaiyeci kardeş." },
      { ad: "Burning", orijinal: "Beoning", kim: "Lee Chang-dong", yil: 2018, kapak: "https://image.tmdb.org/t/p/w185/kXiF80o74fE9gf3Utf9moAI7ar0.jpg", not: "Bir adam, ara sıra seralar yaktığını söyleyen gizemli bir tanıdıktan şüpheleniyor." },
      { ad: "Korkusuzlar", orijinal: "Only the Brave", kim: "Joseph Kosinski", yil: 2017, kapak: "https://upload.wikimedia.org/wikipedia/en/e/e9/Only_the_Brave_%282017_film%29.jpg", not: "Arizona'da orman yangınlarıyla savaşan bir ekibin gerçek hikâyesi." },
      { ad: "Roter Himmel", kim: "Christian Petzold", yil: 2023, kapak: "https://upload.wikimedia.org/wikipedia/en/3/32/Afire_film_poster.jpg", not: "Yazlık bir evde dört genç. Orman yangını her gün biraz daha yaklaşıyor." },
    ],
    sarki: [
      { ad: "Burning Down the House", kim: "Talking Heads", yil: 1983 },
      { ad: "Fire", kim: "The Crazy World of Arthur Brown", yil: 1968 },
      { ad: "The Roof Is on Fire", kim: "Rock Master Scott & the Dynamic Three", yil: 1984 },
      { ad: "Smoke on the Water", kim: "Deep Purple", yil: 1972 },
      { ad: "Firestarter", kim: "The Prodigy", yil: 1996 },
    ],
    oyun: [
      { ad: "Firewatch", kim: "Campo Santo", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/383870/library_600x900.jpg", not: "Ormanda bir yangın gözetleme kulesinde geçen bir yaz." },
      { ad: "Embr", kim: "Muse Games", yil: 2021, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1062830/library_600x900.jpg", not: "Yanan binalara girip içeridekileri çıkaran acemi itfaiyecilersiniz." },
    ],
  },

  "uyku-felci": {
    kitap: [
      { ad: "Horla", orijinal: "Le Horla", kim: "Guy de Maupassant", yil: 1887, kapak: "https://covers.openlibrary.org/b/id/4859675-M.jpg", not: "Bir adam her gece göğsüne bir şeyin oturduğunu ve onu boğduğunu hissediyor." },
      { ad: "Uyku", orijinal: "Nemuri", kim: "Haruki Murakami", yil: 1989, not: "Bir gece kâbustan uyanan bir kadın on yedi gün boyunca hiç uyuyamıyor." },
      { ad: "Drakula", orijinal: "Dracula", kim: "Bram Stoker", yil: 1897, kapak: "https://covers.openlibrary.org/b/id/12216503-M.jpg", not: "Lucy geceleri yatağında bitkin yatıyor, kimse ona ne olduğunu anlamıyor." },
      { ad: "Kum Adam", orijinal: "Der Sandmann", kim: "E. T. A. Hoffmann", yil: 1816, kapak: "https://covers.openlibrary.org/b/id/11297872-M.jpg", not: "Çocukken uyumayanların gözlerini çalan Kum Adam'dan korkan bir adam, bu korkudan hiç kurtulamıyor." },
      { ad: "The Terror That Comes in the Night", kim: "David J. Hufford", yil: 1982, kapak: "https://covers.openlibrary.org/b/id/8290838-M.jpg", not: "Uyanıp kıpırdayamayan ve göğsünde bir ağırlık duyan insanların anlattıklarını inceleyen bir araştırma." },
    ],
    film: [
      { ad: "Kapan", orijinal: "Get Out", kim: "Jordan Peele", yil: 2017, kapak: "https://image.tmdb.org/t/p/w185/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg", not: "Hipnozla bedeni felç edilen bir adam her şeyi görüyor ama kıpırdayamıyor." },
      { ad: "Mara", kim: "Clive Tonge", yil: 2018, kapak: "https://image.tmdb.org/t/p/w185/gQDmXAef1Oc1SXci5mui2x5DJwt.jpg", not: "Uyku felci yaşayan insanları gece ziyaret eden bir varlık." },
      { ad: "Dead Awake", kim: "Phillip Guzman", yil: 2016, kapak: "https://image.tmdb.org/t/p/w185/2962UpmXU2flDWCQj9ImeHfWXRG.jpg", not: "Uyku felci sırasında görünen bir yaratıktan kurtulmaya çalışan bir kadın." },
      { ad: "Elm Sokağı Kâbusu", orijinal: "A Nightmare on Elm Street", kim: "Wes Craven", yil: 1984, kapak: "https://upload.wikimedia.org/wikipedia/en/f/fa/A_Nightmare_on_Elm_Street_%281984%29_theatrical_poster.jpg", not: "Bir katil, gençleri rüyalarında öldürüyor. Kurtulmanın yolu uyumamak." },
      { ad: "Come True", kim: "Anthony Scott Burns", yil: 2020, kapak: "https://upload.wikimedia.org/wikipedia/en/7/76/Come_True_%282020%29_poster.jpg", not: "Uyku araştırmasına katılan bir genç kız, herkesin kâbusunda aynı karanlık siluetin olduğunu öğreniyor." },
    ],
    sarki: [
      { ad: "Enter Sandman", kim: "Metallica", yil: 1991 },
      { ad: "Insomnia", kim: "Faithless", yil: 1995 },
      { ad: "Asleep", kim: "The Smiths", yil: 1985 },
      { ad: "Nightmare", kim: "Avenged Sevenfold", yil: 2010 },
      { ad: "Night Terror", kim: "Laura Marling", yil: 2007 },
    ],
    oyun: [
      { ad: "Little Nightmares", kim: "Tarsier Studios", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/424840/library_600x900.jpg", not: "Küçük bir kız, kâbusa benzeyen dev bir gemiden kaçmaya çalışıyor." },
      { ad: "Neverending Nightmares", kim: "Infinitap Games", yil: 2014, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/253330/library_600x900.jpg", not: "Kâbustan uyanıyorsun, uyandığın yer de başka bir kâbus." },
    ],
  },

  "para-bulmak": {
    kitap: [
      { ad: "Monte Kristo Kontu", orijinal: "Le Comte de Monte-Cristo", kim: "Alexandre Dumas", yil: 1844, kapak: "https://covers.openlibrary.org/b/id/14566393-M.jpg", not: "Hapisten kaçan bir adam bir adada gizli bir hazine buluyor." },
      { ad: "Define Adası", orijinal: "Treasure Island", kim: "Robert Louis Stevenson", yil: 1883, kapak: "https://covers.openlibrary.org/b/id/13859660-M.jpg", not: "Bir çocuk eline geçen bir haritayla hazine aramaya çıkıyor." },
      { ad: "Simyacı", orijinal: "O Alquimista", kim: "Paulo Coelho", yil: 1988, kapak: "https://covers.openlibrary.org/b/id/7414780-M.jpg", not: "Bir çoban, rüyasında gördüğü hazineyi bulmak için Mısır'a gidiyor." },
      { ad: "Altın Böcek", orijinal: "The Gold-Bug", kim: "Edgar Allan Poe", yil: 1843, kapak: "https://covers.openlibrary.org/b/id/11777143-M.jpg", not: "Bir adam, şifreli bir parşömeni çözüp gömülü bir korsan hazinesinin yerini buluyor." },
      { ad: "İnci", orijinal: "The Pearl", kim: "John Steinbeck", yil: 1947, kapak: "https://covers.openlibrary.org/b/id/2523104-M.jpg", not: "Yoksul bir dalgıç dev bir inci buluyor, inci ailesinin başına bela oluyor." },
    ],
    film: [
      { ad: "Basit Bir Plan", orijinal: "A Simple Plan", kim: "Sam Raimi", yil: 1998, kapak: "https://image.tmdb.org/t/p/w185/wO2gH7DMqpMeHlj5QmDhW4IkgAr.jpg", not: "Karların içinde düşmüş bir uçakta dört milyon dolar bulan üç adam." },
      { ad: "The Treasure of the Sierra Madre", kim: "John Huston", yil: 1948, kapak: "https://image.tmdb.org/t/p/w185/pWcst7zVbi8Z8W6GFrdNE7HHRxL.jpg", not: "Meksika dağlarında altın bulan üç adam birbirine düşüyor." },
      { ad: "Millions", kim: "Danny Boyle", yil: 2004, kapak: "https://image.tmdb.org/t/p/w185/rypaIocIovS3ICLKKakMvHDDQ0T.jpg", not: "Gökten düşen bir çanta para bulan küçük bir çocuk." },
      { ad: "It's a Mad, Mad, Mad, Mad World", kim: "Stanley Kramer", yil: 1963, kapak: "https://upload.wikimedia.org/wikipedia/en/d/da/It%27s_a_Mad%2C_Mad%2C_Mad%2C_Mad_World_%281963%29_theatrical_poster.jpg", not: "Gömülü 350 bin doları duyan bir grup yabancı, parayı ilk bulan olmak için yarışıyor." },
      { ad: "The Goonies", kim: "Richard Donner", yil: 1985, kapak: "https://upload.wikimedia.org/wikipedia/en/c/c6/The_Goonies.jpg", not: "Çocuklar tavan arasında bir hazine haritası bulup korsan gemisinin peşine düşüyor." },
    ],
    sarki: [
      { ad: "Money (That's What I Want)", kim: "Barrett Strong", yil: 1959 },
      { ad: "If I Had $1,000,000", kim: "Barenaked Ladies", yil: 1992 },
      { ad: "Money, Money, Money", kim: "ABBA", yil: 1976 },
      { ad: "Money for Nothing", kim: "Dire Straits", yil: 1985 },
      { ad: "Billionaire", kim: "Travie McCoy", yil: 2010 },
    ],
    oyun: [
      { ad: "SteamWorld Dig", kim: "Image & Form", yil: 2013, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252410/library_600x900.jpg", not: "Bir madenci robot yerin altında altın ve değerli taşlar arıyor." },
      { ad: "Spelunky 2", kim: "Mossmouth", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/418530/library_600x900.jpg", not: "Mağaralara inip altın ve mücevher topluyorsun. Neredeyse her şey seni öldürebiliyor." },
    ],
  },

  "buyulu-guc": {
    kitap: [
      { ad: "Yerdeniz Büyücüsü", orijinal: "A Wizard of Earthsea", kim: "Ursula K. Le Guin", yil: 1968, kapak: "https://covers.openlibrary.org/b/id/13617691-M.jpg", not: "Gücünü kanıtlamak isteyen genç bir büyücü, yanlışlıkla bir gölge çağırıyor." },
      { ad: "Jonathan Strange ve Bay Norrell", orijinal: "Jonathan Strange & Mr Norrell", kim: "Susanna Clarke", yil: 2004, kapak: "https://covers.openlibrary.org/b/id/525391-M.jpg", not: "1800'lerin İngiltere'sinde büyüyü geri getiren iki büyücü." },
      { ad: "Gece Sirki", orijinal: "The Night Circus", kim: "Erin Morgenstern", yil: 2011, kapak: "https://covers.openlibrary.org/b/id/8773134-M.jpg", not: "Sadece geceleri açık olan bir sirkte büyüyle yarışan iki genç." },
      { ad: "Görünmez Adam", orijinal: "The Invisible Man", kim: "H. G. Wells", yil: 1897, kapak: "https://covers.openlibrary.org/b/id/6419199-M.jpg", not: "Bir bilim insanı kendini görünmez yapıyor ama geri dönmenin yolunu bilmiyor." },
      { ad: "Rüzgârın Adı", orijinal: "The Name of the Wind", kim: "Patrick Rothfuss", yil: 2007, kapak: "https://covers.openlibrary.org/b/id/11480483-M.jpg", not: "Ünlü bir büyücü, gençliğini ve büyü okuduğu üniversiteyi kendi ağzından anlatıyor." },
    ],
    film: [
      { ad: "Chronicle", kim: "Josh Trank", yil: 2012, kapak: "https://image.tmdb.org/t/p/w185/kdyrdFIt29FUmLIKvedAc2j4rpo.jpg", not: "Bir gece eşyaları zihinleriyle oynatabildiklerini fark eden üç lise öğrencisi." },
      { ad: "Matilda", kim: "Danny DeVito", yil: 1996, kapak: "https://image.tmdb.org/t/p/w185/wYoDpWInsBEVSmWStnRH06ddoyk.jpg", not: "Okuma tutkunu bir kız, eşyaları bakışıyla hareket ettirebildiğini keşfediyor." },
      { ad: "Prestij", orijinal: "The Prestige", kim: "Christopher Nolan", yil: 2006, kapak: "https://image.tmdb.org/t/p/w185/Ag2B2KHKQPukjH7WutmgnnSNurZ.jpg", not: "Birbirini geçmeye çalışan iki sihirbaz. Bir numara gerçek bir güce dönüşüyor." },
      { ad: "Yürüyen Şato", orijinal: "Hauru no Ugoku Shiro", kim: "Hayao Miyazaki", yil: 2004, kapak: "https://upload.wikimedia.org/wikipedia/en/a/a0/Howls-moving-castleposter.jpg", not: "Lanetlenip yaşlanan bir kız, bir büyücünün yürüyen şatosuna sığınıyor." },
      { ad: "Ölümsüz", orijinal: "Unbreakable", kim: "M. Night Shyamalan", yil: 2000, kapak: "https://upload.wikimedia.org/wikipedia/en/9/9e/Unbreakableposterwillis.jpg", not: "Tren kazasından tek bir çizik almadan çıkan adam, gücünün farkına varıyor." },
    ],
    sarki: [
      { ad: "Magic", kim: "Pilot", yil: 1974 },
      { ad: "Do You Believe in Magic", kim: "The Lovin' Spoonful", yil: 1965 },
      { ad: "Strange Magic", kim: "Electric Light Orchestra", yil: 1975 },
      { ad: "I Put a Spell on You", kim: "Screamin' Jay Hawkins", yil: 1956 },
      { ad: "Every Little Thing She Does Is Magic", kim: "The Police", yil: 1981 },
    ],
    oyun: [
      { ad: "Noita", kim: "Nolla Games", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/881100/library_600x900.jpg", not: "Büyüleri parça parça kendin birleştiriyorsun. Her piksel yanabilir, eriyebilir." },
      { ad: "Magicka", kim: "Arrowhead Game Studios", yil: 2011, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/42910/library_600x900.jpg", not: "Elementleri birleştirip büyü yapıyorsun. Yanlış birleşim takım arkadaşını da havaya uçuruyor." },
    ],
  },

  "ustun-zeka": {
    kitap: [
      { ad: "Algernon'a Çiçekler", orijinal: "Flowers for Algernon", kim: "Daniel Keyes", yil: 1966, kapak: "https://covers.openlibrary.org/b/id/12947700-M.jpg", not: "Bir ameliyatla birden dâhi olan bir adamın günlüğü." },
      { ad: "Satranç", orijinal: "Schachnovelle", kim: "Stefan Zweig", yil: 1942, kapak: "https://covers.openlibrary.org/b/id/5548285-M.jpg", not: "Hücresinde aklında oynadığı satranç partileriyle ayakta kalan bir adam." },
      { ad: "Babil Kütüphanesi", orijinal: "La biblioteca de Babel", kim: "Jorge Luis Borges", yil: 1941, kapak: "https://covers.openlibrary.org/b/id/3344503-M.jpg", not: "Yazılabilecek bütün kitapların bulunduğu sonsuz bir kütüphane." },
      { ad: "Kızıl Dosya", orijinal: "A Study in Scarlet", kim: "Arthur Conan Doyle", yil: 1887, kapak: "https://covers.openlibrary.org/b/id/13405534-M.jpg", not: "Sherlock Holmes'un ilk romanı. Watson'la tanıştığı an nereden geldiğini anlıyor." },
      { ad: "Boncuk Oyunu", orijinal: "Das Glasperlenspiel", kim: "Hermann Hesse", yil: 1943, not: "Bütün bilimleri ve sanatları birleştiren bir oyunun ustası olan bir adamın hayatı." },
    ],
    film: [
      { ad: "Limit Yok", orijinal: "Limitless", kim: "Neil Burger", yil: 2011, kapak: "https://image.tmdb.org/t/p/w185/r8anWUCVK7MZEolcfPrM9eFkRO4.jpg", not: "Bir hap, beynini sonuna kadar kullanmasını sağlıyor." },
      { ad: "Can Dostum", orijinal: "Good Will Hunting", kim: "Gus Van Sant", yil: 1997, kapak: "https://image.tmdb.org/t/p/w185/z2FnLKpFi1HPO7BEJxdkv6hpJSU.jpg", not: "Üniversitede temizlik yapan bir genç, tahtadaki matematik problemini çözüyor." },
      { ad: "Pi", kim: "Darren Aronofsky", yil: 1998, kapak: "https://image.tmdb.org/t/p/w185/fJA22FjlAW8rzrOw9Mwanl6oTc9.jpg", not: "Borsanın arkasındaki sayıyı bulduğuna inanan bir matematikçi." },
      { ad: "Akıl Oyunları", orijinal: "A Beautiful Mind", kim: "Ron Howard", yil: 2001, kapak: "https://upload.wikimedia.org/wikipedia/en/b/b8/A_Beautiful_Mind_Poster.jpg", not: "Matematikçi John Nash'in dehası ve şizofreniyle geçen hayatı." },
      { ad: "The Imitation Game", kim: "Morten Tyldum", yil: 2014, kapak: "https://upload.wikimedia.org/wikipedia/en/8/87/The_Imitation_Game_%282014%29.png", not: "Alan Turing ve ekibi, Almanların çözülemez denen şifresini kırmaya çalışıyor." },
    ],
    sarki: [
      { ad: "Genius of Love", kim: "Tom Tom Club", yil: 1981 },
      { ad: "She Blinded Me with Science", kim: "Thomas Dolby", yil: 1982 },
      { ad: "E=MC2", kim: "Big Audio Dynamite", yil: 1985 },
      { ad: "Weird Science", kim: "Oingo Boingo", yil: 1985 },
      { ad: "Einstein a Go-Go", kim: "Landscape", yil: 1981 },
    ],
    oyun: [
      { ad: "The Witness", kim: "Thekla", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/210970/library_600x900.jpg", not: "Bir adadaki yüzlerce bulmacanın kuralını kimse anlatmıyor, kendin çözüyorsun." },
      { ad: "Portal 2", kim: "Valve", yil: 2011, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/library_600x900.jpg", not: "Seni sınayan bir yapay zekânın odalarından, iki ucu birbirine bağlı kapılar açarak çıkıyorsun." },
    ],
  },

  "birini-oldurmek": {
    kitap: [
      { ad: "Suç ve Ceza", orijinal: "Prestupleniye i nakazaniye", kim: "Fyodor Dostoyevski", yil: 1866, kapak: "https://covers.openlibrary.org/b/id/13116014-M.jpg", not: "Bir öğrenci yaşlı bir tefeciyi öldürüyor, sonra vicdanıyla baş başa kalıyor." },
      { ad: "Yabancı", orijinal: "L'Étranger", kim: "Albert Camus", yil: 1942, kapak: "https://covers.openlibrary.org/b/id/13151269-M.jpg", not: "Meursault bir plajda, nedenini kendisi de anlatamadan bir adamı öldürüyor." },
      { ad: "The Tell-Tale Heart", kim: "Edgar Allan Poe", yil: 1843, kapak: "https://covers.openlibrary.org/b/id/11851436-M.jpg", not: "Kısa öykü. Öldürdüğü adamın kalbinin döşemenin altında attığını duyan bir anlatıcı." },
      { ad: "Koku", orijinal: "Das Parfum", kim: "Patrick Süskind", yil: 1985, kapak: "https://covers.openlibrary.org/b/id/11796284-M.jpg", not: "Kusursuz kokuyu yapmak isteyen bir parfümcü, bunun için genç kızları öldürüyor." },
      { ad: "Macbeth", kim: "William Shakespeare", yil: 1623, kapak: "https://covers.openlibrary.org/b/id/15342844-M.jpg", not: "Kralı öldüren Macbeth bir daha uyuyamıyor, karısı da elindeki kanı bir türlü çıkaramıyor." },
    ],
    film: [
      { ad: "Plein soleil", kim: "René Clément", yil: 1960, kapak: "https://image.tmdb.org/t/p/w185/xGVRU34izQwG8YQNfVOSfKPhD3S.jpg", not: "Tom Ripley, arkadaşını bir teknede öldürüp onun yerine geçiyor." },
      { ad: "Çifte Tazminat", orijinal: "Double Indemnity", kim: "Billy Wilder", yil: 1944, kapak: "https://image.tmdb.org/t/p/w185/rVNYZZgfhwqVMMWlBmxOfWqnwCj.jpg", not: "Bir sigortacı, âşık olduğu kadının kocasını öldürmeyi kabul ediyor." },
      { ad: "Kutsal Geyiğin Ölümü", orijinal: "The Killing of a Sacred Deer", kim: "Yorgos Lanthimos", yil: 2017, kapak: "https://image.tmdb.org/t/p/w185/e4DGlsc9g0h5AyoyvvAuIRnofN7.jpg", not: "Bir cerrah, ailesinden birini öldürmek zorunda bırakılıyor." },
      { ad: "Blood Simple", kim: "Joel Coen", yil: 1984, kapak: "https://upload.wikimedia.org/wikipedia/en/8/8a/Blood-simple-movie-poster-md.jpg", not: "Bir cinayet, saklanan bir ceset ve herkesin birbirinden yanlış şüphelenmesi." },
      { ad: "Şeytan Ruhlu İnsanlar", orijinal: "Les Diaboliques", kim: "Henri-Georges Clouzot", yil: 1955, kapak: "https://upload.wikimedia.org/wikipedia/en/3/37/Lesdiaboliquesposter.jpg", not: "İki kadın bir adamı öldürüp okulun havuzuna atıyor. Havuz boşaltılınca ceset çıkmıyor." },
    ],
    sarki: [
      { ad: "Bohemian Rhapsody", kim: "Queen", yil: 1975 },
      { ad: "I Shot the Sheriff", kim: "Bob Marley and the Wailers", yil: 1973 },
      { ad: "Hey Joe", kim: "The Jimi Hendrix Experience", yil: 1966 },
      { ad: "Folsom Prison Blues", kim: "Johnny Cash", yil: 1955 },
      { ad: "Stagger Lee", kim: "Lloyd Price", yil: 1958 },
    ],
    oyun: [
      { ad: "Hotline Miami", kim: "Dennaton Games", yil: 2012, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/219150/library_600x900.jpg", not: "Kimin gönderdiği belli olmayan telefonlarla cinayet işleyen birinin, yaptıklarıyla yüzleşmesi." },
      { ad: "Serial Cleaner", kim: "iFun4all", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/522210/library_600x900.jpg", not: "Cinayet yerlerini temizleyip cesetleri polislere görünmeden taşıyorsun." },
    ],
  },

  "nefes-alamamak": {
    kitap: [
      { ad: "Nefes Havaya Karışınca", orijinal: "When Breath Becomes Air", kim: "Paul Kalanithi", yil: 2016, kapak: "https://covers.openlibrary.org/b/id/11463139-M.jpg", not: "Akciğer kanseri olan genç bir beyin cerrahının son yılları." },
      { ad: "Germinal", kim: "Émile Zola", yil: 1885, kapak: "https://covers.openlibrary.org/b/id/8236935-M.jpg", not: "Göçen bir madende havasız kalan işçiler." },
      { ad: "Into Thin Air", kim: "Jon Krakauer", yil: 1997, kapak: "https://covers.openlibrary.org/b/id/241603-M.jpg", not: "1996'da Everest'te oksijeni tükenen dağcıların yaşadığı felaket." },
      { ad: "Denizler Altında Yirmi Bin Fersah", orijinal: "Vingt mille lieues sous les mers", kim: "Jules Verne", yil: 1870, kapak: "https://covers.openlibrary.org/b/id/15048790-M.jpg", not: "Bir bölümde Nautilus Güney Kutbu'nda buzun altında sıkışıyor ve içerideki hava tükeniyor." },
      { ad: "Nefes", orijinal: "Breath", kim: "James Nestor", yil: 2020, kapak: "https://covers.openlibrary.org/b/id/10096454-M.jpg", not: "Nefes almayı nasıl unuttuğumuzu ve yeniden nasıl öğrenebileceğimizi araştıran bir gazetecinin kitabı." },
    ],
    film: [
      { ad: "Yerçekimi", orijinal: "Gravity", kim: "Alfonso Cuarón", yil: 2013, kapak: "https://image.tmdb.org/t/p/w185/kZ2nZw8D681aphje8NJi8EfbL1U.jpg", not: "Uzayda kopan bir astronotun oksijeni azalıyor." },
      { ad: "The Descent", kim: "Neil Marshall", yil: 2005, kapak: "https://image.tmdb.org/t/p/w185/mxFPI4KYBk5ri9cPteIS8jiDFgj.jpg", not: "Bir mağarada dar bir geçitte sıkışan kadınlar." },
      { ad: "Das Boot", kim: "Wolfgang Petersen", yil: 1981, kapak: "https://image.tmdb.org/t/p/w185/hNfAYNCMRthp9iruF5Q6S1z4bVA.jpg", not: "Denizin dibine çöken bir denizaltıda havanın bitmesini bekleyen mürettebat." },
      { ad: "The Abyss", kim: "James Cameron", yil: 1989, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/The_Abyss_poster.jpg/250px-The_Abyss_poster.jpg", not: "Deniz dibindeki bir petrol platformunda geçiyor. Bir sahnede tek bir dalış giysisi iki kişiye yetmiyor." },
      { ad: "Apollo 13", kim: "Ron Howard", yil: 1995, kapak: "https://upload.wikimedia.org/wikipedia/en/9/9e/Apollo_thirteen_movie.jpg", not: "Arızalanan uzay aracındaki üç astronotun havası karbondioksitle doluyor." },
    ],
    sarki: [
      { ad: "Breathe Me", kim: "Sia", yil: 2004 },
      { ad: "Breathing Underwater", kim: "Metric", yil: 2012 },
      { ad: "Breathe", kim: "The Prodigy", yil: 1996 },
      { ad: "The Air That I Breathe", kim: "The Hollies", yil: 1974 },
      { ad: "breathin", kim: "Ariana Grande", yil: 2018 },
    ],
    oyun: [
      { ad: "Subnautica", kim: "Unknown Worlds Entertainment", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/264710/library_600x900.jpg", not: "Yabancı bir gezegenin okyanusunda, oksijen göstergesine bakarak derine dalıyorsun." },
      { ad: "Oxygen Not Included", kim: "Klei Entertainment", yil: 2019, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/457140/library_600x900.jpg", not: "Bir asteroitin içinde koloni kuruyorsun. İlk biten şeylerden biri oksijen." },
    ],
  },

  "kilitli-kalmak": {
    kitap: [
      { ad: "Kumdaki Kadın", orijinal: "Suna no onna", kim: "Kōbō Abe", yil: 1962, kapak: "https://covers.openlibrary.org/b/id/10836985-M.jpg", not: "Böcek toplamaya giden bir adam, bir kum çukurundaki evde mahsur kalıyor." },
      { ad: "Oda", orijinal: "Room", kim: "Emma Donoghue", yil: 2010, kapak: "https://covers.openlibrary.org/b/id/8364817-M.jpg", not: "Bütün hayatını kilitli tek bir odada geçirmiş beş yaşında bir çocuğun anlatımı." },
      { ad: "Papillon", kim: "Henri Charrière", yil: 1969, kapak: "https://covers.openlibrary.org/b/id/8752-M.jpg", not: "Fransız Guyanası'ndaki hapishaneden defalarca kaçmaya çalışan bir adam." },
      { ad: "Gizli Oturum", orijinal: "Huis clos", kim: "Jean-Paul Sartre", yil: 1944, kapak: "https://covers.openlibrary.org/b/id/9935850-M.jpg", not: "Üç ölü, çıkışı olmayan bir odada sonsuza kadar birlikte kalıyor. Tiyatro oyunu." },
      { ad: "İvan Denisoviç'in Bir Günü", orijinal: "Odin den Ivana Denisovicha", kim: "Aleksandr Soljenitsin", yil: 1962, kapak: "https://covers.openlibrary.org/b/id/13669266-M.jpg", not: "Bir Sovyet çalışma kampında, uyanıştan yatışa kadar tek bir gün." },
    ],
    film: [
      { ad: "Cube", kim: "Vincenzo Natali", yil: 1997, kapak: "https://image.tmdb.org/t/p/w185/x4BTjxdrOKC27FcSkBh8KPEgnum.jpg", not: "Neden orada olduklarını bilmeyen insanlar, tuzaklarla dolu küp biçiminde odalarda." },
      { ad: "Panik Odası", orijinal: "Panic Room", kim: "David Fincher", yil: 2002, kapak: "https://image.tmdb.org/t/p/w185/hANYbvfwxmkC9E4yY6YyJxYxlSJ.jpg", not: "Evlerine giren hırsızlardan kaçmak için bir odaya kilitlenen anne ve kızı." },
      { ad: "El ángel exterminador", kim: "Luis Buñuel", yil: 1962, kapak: "https://image.tmdb.org/t/p/w185/qqZXHvBFxUpo8Pfbyvgh4SYMiWm.jpg", not: "Bir yemek davetinden sonra misafirler, açıklanamaz bir şekilde salondan çıkamıyor." },
      { ad: "Esaretin Bedeli", orijinal: "The Shawshank Redemption", kim: "Frank Darabont", yil: 1994, kapak: "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg", not: "İşlemediği bir cinayetten hapse giren bir bankacı, yıllarca kaçmayı planlıyor." },
      { ad: "İhtiyar Delikanlı", orijinal: "Oldeuboi", kim: "Park Chan-wook", yil: 2003, kapak: "https://upload.wikimedia.org/wikipedia/en/6/67/Oldboykoreanposter.jpg", not: "Bir adam on beş yıl boyunca bir odada kilitli tutuluyor, nedenini bilmiyor." },
    ],
    sarki: [
      { ad: "Hotel California", kim: "Eagles", yil: 1976 },
      { ad: "Jailhouse Rock", kim: "Elvis Presley", yil: 1957 },
      { ad: "Locked Up", kim: "Akon", yil: 2004 },
      { ad: "I Want to Break Free", kim: "Queen", yil: 1984 },
      { ad: "Rusty Cage", kim: "Soundgarden", yil: 1991 },
    ],
    oyun: [
      { ad: "The Room", kim: "Fireproof Games", yil: 2012, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/288160/library_600x900.jpg", not: "Kilitli bir kutunun içindeki kutuları açarak ilerlediğin bir bulmaca oyunu." },
      { ad: "Escape Simulator", kim: "Pine Studio", yil: 2021, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1435790/library_600x900.jpg", not: "Kilitli odalardan ipuçlarını birleştirerek çıkıyorsun, tek başına ya da arkadaşlarınla." },
    ],
  },

  "kendini-olu": {
    kitap: [
      { ad: "Benim Adım Kırmızı", kim: "Orhan Pamuk", yil: 1998, kapak: "https://covers.openlibrary.org/b/id/1054459-M.jpg", not: "Roman bir kuyunun dibindeki ölünün ağzından başlıyor: \"Ben şimdi bir ölüyüm.\"" },
      { ad: "Memórias Póstumas de Brás Cubas", kim: "Machado de Assis", yil: 1881, kapak: "https://covers.openlibrary.org/b/id/123152-M.jpg", not: "Anlatıcı hayatını öldükten sonra, kendi cenazesinden başlayarak anlatıyor." },
      { ad: "Döşeğimde Ölürken", orijinal: "As I Lay Dying", kim: "William Faulkner", yil: 1930, kapak: "https://covers.openlibrary.org/b/id/9327716-M.jpg", not: "Ölen bir annenin tabutunu taşıyan aile. Annenin kendisi de bir bölümü anlatıyor." },
      { ad: "Bir Noel Şarkısı", orijinal: "A Christmas Carol", kim: "Charles Dickens", yil: 1843, kapak: "https://covers.openlibrary.org/b/id/15196667-M.jpg", not: "Cimri Scrooge'a gelecekteki kendi mezarı gösteriliyor." },
      { ad: "Cennette Karşılaşacağınız Beş Kişi", orijinal: "The Five People You Meet in Heaven", kim: "Mitch Albom", yil: 2003, kapak: "https://covers.openlibrary.org/b/id/12553870-M.jpg", not: "Lunaparkta çalışan yaşlı bir adam ölüyor ve hayatına dokunmuş beş kişiyle karşılaşıyor." },
    ],
    film: [
      { ad: "Yaban Çilekleri", orijinal: "Smultronstället", kim: "Ingmar Bergman", yil: 1957, kapak: "https://image.tmdb.org/t/p/w185/iyTD2QnySNMPUPE3IedZQipSWfz.jpg", not: "Yaşlı bir profesör rüyasında tabuttaki kendi cesedini görüyor." },
      { ad: "Hayalet", orijinal: "Ghost", kim: "Jerry Zucker", yil: 1990, kapak: "https://image.tmdb.org/t/p/w185/w9RaPHov8oM5cnzeE27isnFMsvS.jpg", not: "Öldürülen bir adam, ruh olarak sevgilisinin yanında kalıyor." },
      { ad: "Defending Your Life", kim: "Albert Brooks", yil: 1991, kapak: "https://image.tmdb.org/t/p/w185/flXJ4AnKYq8DH1f1TmQ4QrqSwsB.jpg", not: "Ölen bir adam, öbür dünyada bir mahkemede hayatını savunmak zorunda." },
      { ad: "Beterböcek", orijinal: "Beetlejuice", kim: "Tim Burton", yil: 1988, kapak: "https://upload.wikimedia.org/wikipedia/en/7/76/Beetlejuice_%281988_film_poster%29.png", not: "Bir çift kazadan sonra eve dönüyor ve yavaş yavaş öldüklerini anlıyor." },
      { ad: "Sunset Bulvarı", orijinal: "Sunset Boulevard", kim: "Billy Wilder", yil: 1950, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Sunset_Boulevard_%281950_poster%29.jpg/250px-Sunset_Boulevard_%281950_poster%29.jpg", not: "Hikâyeyi, filmin başında havuzda ölüsünü gördüğümüz adam anlatıyor." },
    ],
    sarki: [
      { ad: "Knockin' on Heaven's Door", kim: "Bob Dylan", yil: 1973 },
      { ad: "If I Die Young", kim: "The Band Perry", yil: 2010 },
      { ad: "Dead Man's Party", kim: "Oingo Boingo", yil: 1985 },
      { ad: "Dead!", kim: "My Chemical Romance", yil: 2006 },
      { ad: "Lazarus", kim: "David Bowie", yil: 2015 },
    ],
    oyun: [
      { ad: "Ghost Trick: Phantom Detective", kim: "Capcom", yil: 2010, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1967430/library_600x900.jpg", not: "Oyuna ölü olarak başlıyorsun ve kendi ölümünün nedenini çözmeye çalışıyorsun." },
      { ad: "Murdered: Soul Suspect", kim: "Airtight Games", yil: 2014, not: "Oyunun başında öldürülen bir dedektifin hayaletisin, kendi cinayetini çözüyorsun." },
    ],
  },

  "yakin-yuz": {
    kitap: [
      { ad: "Başkasının Yüzü", orijinal: "Tanin no kao", kim: "Kōbō Abe", yil: 1964, kapak: "https://covers.openlibrary.org/b/id/229655-M.jpg", not: "Yüzü yanan bir bilim insanı kendine başka bir yüzden maske yapıyor." },
      { ad: "Mucize", orijinal: "Wonder", kim: "R. J. Palacio", yil: 2012, kapak: "https://covers.openlibrary.org/b/id/8223160-M.jpg", not: "Yüzündeki farklılık yüzünden herkesin dönüp baktığı bir çocuğun okula başlaması." },
      { ad: "Karısını Şapka Sanan Adam", orijinal: "The Man Who Mistook His Wife for a Hat", kim: "Oliver Sacks", yil: 1985, kapak: "https://covers.openlibrary.org/b/id/6986188-M.jpg", not: "Yüzleri tanıyamayan bir adamın da aralarında olduğu nöroloji vakaları." },
      { ad: "Operadaki Hayalet", orijinal: "Le Fantôme de l'Opéra", kim: "Gaston Leroux", yil: 1910, kapak: "https://covers.openlibrary.org/b/id/14666627-M.jpg", not: "Christine, maskesini çekip aldığı adamın yüzünü yakından görüyor." },
      { ad: "Autobiography of a Face", kim: "Lucy Grealy", yil: 1994, kapak: "https://covers.openlibrary.org/b/id/3876549-M.jpg", not: "Çocukken geçirdiği kanser yüzünden yüzü değişen bir şairin anıları." },
    ],
    film: [
      { ad: "Persona", kim: "Ingmar Bergman", yil: 1966, kapak: "https://image.tmdb.org/t/p/w185/cl0HEZT8UfzLqaMrYTvGNHOfPYj.jpg", not: "İki kadının yüzü bir noktada tek bir yüzde birleşiyor." },
      { ad: "Çehresiz Gözler", orijinal: "Les Yeux sans visage", kim: "Georges Franju", yil: 1960, kapak: "https://image.tmdb.org/t/p/w185/8y7Z9Gvcq52uOlJlUWyn2epGGRd.jpg", not: "Bir cerrah, yüzü bozulan kızına başkalarının yüzünü takmaya çalışıyor." },
      { ad: "Gülümse", orijinal: "Smile", kim: "Parker Finn", yil: 2022, kapak: "https://image.tmdb.org/t/p/w185/aPqcQwu4VGEewPhagWNncDbJ9Xp.jpg", not: "Bir psikiyatrın etrafında herkes aynı korkunç gülümsemeyle ona bakmaya başlıyor." },
      { ad: "La Passion de Jeanne d'Arc", kim: "Carl Theodor Dreyer", yil: 1928, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/The_Passion_of_Joan_of_Arc_%281928%29_English_Poster.png/250px-The_Passion_of_Joan_of_Arc_%281928%29_English_Poster.png", not: "Jeanne d'Arc'ın yargılanması, neredeyse baştan sona yakın çekim yüzlerle." },
      { ad: "Yüz Yüze", orijinal: "Face/Off", kim: "John Woo", yil: 1997, kapak: "https://upload.wikimedia.org/wikipedia/en/1/1c/FaceOff_poster.jpg", not: "Bir polisle bir teröristin yüzleri ameliyatla yer değiştiriyor." },
    ],
    sarki: [
      { ad: "Face to Face", kim: "Daft Punk", yil: 2001 },
      { ad: "Close to Me", kim: "The Cure", yil: 1985 },
      { ad: "In Your Eyes", kim: "Peter Gabriel", yil: 1986 },
      { ad: "The First Time Ever I Saw Your Face", kim: "Roberta Flack", yil: 1969 },
      { ad: "I've Just Seen a Face", kim: "The Beatles", yil: 1965 },
    ],
    oyun: [
      { ad: "Layers of Fear", kim: "Bloober Team", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/391720/library_600x900.jpg", not: "Bir ressamın evinde portrelerdeki yüzler sen bakmadığında değişiyor." },
      { ad: "Who's Lila?", kim: "Garage Heathen", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1697700/library_600x900.jpg", not: "Konuşurken cevap seçmiyorsun, karakterin yüzünü elle çekip ifadesini değiştiriyorsun." },
    ],
  },

  yilanlar: {
    kitap: [
      { ad: "Orman Çocuğu", orijinal: "The Jungle Book", kim: "Rudyard Kipling", yil: 1894, kapak: "https://covers.openlibrary.org/b/id/3344204-M.jpg", not: "Mowgli'nin hem dostu hem korkusu olan dev piton Kaa." },
      { ad: "Harry Potter ve Sırlar Odası", orijinal: "Harry Potter and the Chamber of Secrets", kim: "J. K. Rowling", yil: 1998, kapak: "https://covers.openlibrary.org/b/id/15158664-M.jpg", not: "Okulun altında saklanan dev bir yılan ve yılanlarla konuşabilen bir çocuk." },
      { ad: "The Lair of the White Worm", kim: "Bram Stoker", yil: 1911, kapak: "https://covers.openlibrary.org/b/id/2039486-M.jpg", not: "Bir İngiliz kırsalında, insan kılığına girebilen dev bir yılan." },
      { ad: "Dreamsnake", kim: "Vonda N. McIntyre", yil: 1978, kapak: "https://covers.openlibrary.org/b/id/7267148-M.jpg", not: "Hastalarını yılanlarla iyileştiren bir şifacı, en değerli yılanını kaybediyor." },
      { ad: "The Serpent King", kim: "Jeff Zentner", yil: 2016, kapak: "https://covers.openlibrary.org/b/id/11573957-M.jpg", not: "Babası ayinlerde zehirli yılan tutan bir vaiz olan lise öğrencisinin hikâyesi." },
    ],
    film: [
      { ad: "Anaconda", kim: "Luis Llosa", yil: 1997, kapak: "https://image.tmdb.org/t/p/w185/33NysOnLpLZY0ewHTcfpalzAsRG.jpg", not: "Amazon'da bir belgesel ekibini avlayan dev bir yılan." },
      { ad: "Snakes on a Plane", kim: "David R. Ellis", yil: 2006, kapak: "https://image.tmdb.org/t/p/w185/i0ynvZ89tV1t8MAL9FmeQELfXH0.jpg", not: "Adı her şeyi anlatıyor." },
      { ad: "Sssssss", kim: "Bernard L. Kowalski", yil: 1973, kapak: "https://image.tmdb.org/t/p/w185/fIKiHta0LrDpb2f80u7ybPFesoy.jpg", not: "Bir bilim insanı, asistanını yavaş yavaş bir yılana dönüştürüyor." },
      { ad: "Kutsal Hazine Avcıları", orijinal: "Raiders of the Lost Ark", kim: "Steven Spielberg", yil: 1981, kapak: "https://upload.wikimedia.org/wikipedia/en/4/4c/Raiders_of_the_Lost_Ark.jpg", not: "Hiçbir şeyden korkmayan Indiana Jones'un tek korkusu yılanlar ve yılan dolu bir çukura inmesi gerekiyor." },
      { ad: "Barbar Conan", orijinal: "Conan the Barbarian", kim: "John Milius", yil: 1982, kapak: "https://upload.wikimedia.org/wikipedia/en/e/ed/Conan_movie_psoter.jpg", not: "Conan'ın düşmanı bir yılan tarikatının başında. Kulede dev bir yılanla dövüşüyor." },
    ],
    sarki: [
      { ad: "The Snake", kim: "Al Wilson", yil: 1968 },
      { ad: "Rattlesnakes", kim: "Lloyd Cole and the Commotions", yil: 1984 },
      { ad: "Black Snake Moan", kim: "Blind Lemon Jefferson", yil: 1927 },
      { ad: "Crawling King Snake", kim: "John Lee Hooker", yil: 1949 },
      { ad: "Union of the Snake", kim: "Duran Duran", yil: 1983 },
    ],
    oyun: [
      { ad: "Snakebird", kim: "Noumenon Games", yil: 2015, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/357300/library_600x900.jpg", not: "Yılan biçimindeki kuşları bir adadan çıkarmaya çalıştığın bir bulmaca oyunu." },
      { ad: "Snake Pass", kim: "Sumo Digital", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/544330/library_600x900.jpg", not: "Bir yılan olarak direklere dolanıp tırmanıyorsun. Zıplama yok." },
    ],
  },

  "bagli-kalmak": {
    kitap: [
      { ad: "Gerald's Game", kim: "Stephen King", yil: 1992, kapak: "https://covers.openlibrary.org/b/id/10705875-M.jpg", not: "Kocası ölünce, ıssız bir evde yatağa kelepçeli kalan bir kadın." },
      { ad: "Between a Rock and a Hard Place", kim: "Aron Ralston", yil: 2004, kapak: "https://covers.openlibrary.org/b/id/479305-M.jpg", not: "Bir kanyonda kolu kayanın altında sıkışan bir dağcının kendi anlatımı." },
      { ad: "Kökler", orijinal: "Roots", kim: "Alex Haley", yil: 1976, kapak: "https://covers.openlibrary.org/b/id/10027318-M.jpg", not: "Afrika'dan zincirlerle götürülen Kunta Kinte'nin ve torunlarının hikâyesi." },
      { ad: "Gulliver'in Gezileri", orijinal: "Gulliver's Travels", kim: "Jonathan Swift", yil: 1726, kapak: "https://covers.openlibrary.org/b/id/15324517-M.jpg", not: "Gulliver, minicik insanların ülkesinde ipler içinde, yere bağlı uyanıyor." },
      { ad: "12 Yıllık Esaret", orijinal: "Twelve Years a Slave", kim: "Solomon Northup", yil: 1853, kapak: "https://covers.openlibrary.org/b/id/14856045-M.jpg", not: "Özgür bir adam uyutulup zincirlenmiş hâlde uyanıyor ve köle diye satılıyor. Kendi anlatımı." },
    ],
    film: [
      { ad: "127 Saat", orijinal: "127 Hours", kim: "Danny Boyle", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/h0RMdn0rfl9l5hWXz3tUh6QVkhi.jpg", not: "Aron Ralston'ın kanyonda beş gün sıkışıp kalmasının filmi." },
      { ad: "Bağla Beni", orijinal: "¡Átame!", kim: "Pedro Almodóvar", yil: 1989, kapak: "https://image.tmdb.org/t/p/w185/4eNyqA543ixNCME8pcADgP9wb1i.jpg", not: "Bir adam, âşık olduğu oyuncuyu kendisini sevene kadar bağlı tutuyor." },
      { ad: "Tutsak", orijinal: "Prisoners", kim: "Denis Villeneuve", yil: 2013, kapak: "https://image.tmdb.org/t/p/w185/uhviyknTT5cEQXbn6vWIqfM4vGm.jpg", not: "Kızı kaybolan bir baba, şüphelendiği adamı bir eve kapatıp bağlıyor." },
      { ad: "Testere", orijinal: "Saw", kim: "James Wan", yil: 2004, kapak: "https://upload.wikimedia.org/wikipedia/en/5/56/Saw_official_poster.jpg", not: "İki adam, ayaklarından borulara zincirlenmiş hâlde bir banyoda uyanıyor." },
      { ad: "The Defiant Ones", kim: "Stanley Kramer", yil: 1958, kapak: "https://upload.wikimedia.org/wikipedia/en/2/24/Defiant_Ones_poster.jpg", not: "Birbirine zincirli iki mahkûm kaçıyor. Biri siyah, biri beyaz ve birbirlerinden nefret ediyorlar." },
    ],
    sarki: [
      { ad: "Chains", kim: "The Cookies", yil: 1962 },
      { ad: "Unchain My Heart", kim: "Ray Charles", yil: 1961 },
      { ad: "Chain of Fools", kim: "Aretha Franklin", yil: 1967 },
      { ad: "The Chain", kim: "Fleetwood Mac", yil: 1977 },
      { ad: "Chain Gang", kim: "Sam Cooke", yil: 1960 },
    ],
    oyun: [
      { ad: "Chained Together", kim: "Anegar Games", yil: 2024, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2567870/library_600x900.jpg", not: "Oyuncular birbirine zincirle bağlı, cehennemden yukarı birlikte tırmanmak zorunda." },
      { ad: "Bread & Fred", kim: "SandCastles Studio", yil: 2023, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1607680/library_600x900.jpg", not: "Birbirine iple bağlı iki penguen karlı bir dağa tırmanıyor." },
    ],
  },

  deliler: {
    kitap: [
      { ad: "Guguk Kuşu", orijinal: "One Flew Over the Cuckoo's Nest", kim: "Ken Kesey", yil: 1962, kapak: "https://covers.openlibrary.org/b/id/9272688-M.jpg", not: "Bir akıl hastanesinde, sert bir başhemşireye karşı gelen bir hasta." },
      { ad: "Altıncı Koğuş", orijinal: "Palata No. 6", kim: "Anton Çehov", yil: 1892, kapak: "https://covers.openlibrary.org/b/id/12750346-M.jpg", not: "Hastalarıyla konuşmaya başlayan bir doktor sonunda aynı koğuşa kapatılıyor." },
      { ad: "Sarı Duvar Kâğıdı", orijinal: "The Yellow Wallpaper", kim: "Charlotte Perkins Gilman", yil: 1892, kapak: "https://covers.openlibrary.org/b/id/652029-M.jpg", not: "Dinlenmesi için bir odaya kapatılan bir kadın, duvar kâğıdının içinde birini görmeye başlıyor." },
      { ad: "Bir Delinin Hatıra Defteri", orijinal: "Zapiski sumasshedshego", kim: "Nikolay Gogol", yil: 1835, kapak: "https://covers.openlibrary.org/b/id/14193339-M.jpg", not: "Küçük bir memur, günlüğünde yavaş yavaş İspanya kralı olduğuna inanmaya başlıyor." },
      { ad: "Sana Gül Bahçesi Vadetmedim", orijinal: "I Never Promised You a Rose Garden", kim: "Joanne Greenberg", yil: 1964, kapak: "https://covers.openlibrary.org/b/id/293347-M.jpg", not: "Şizofreni tanısıyla hastaneye yatırılan genç bir kızın, doktoruyla birlikte geçirdiği yıllar." },
    ],
    film: [
      { ad: "Zindan Adası", orijinal: "Shutter Island", kim: "Martin Scorsese", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/nrmXQ0zcZUL8jFLrakWc90IR8z9.jpg", not: "Bir adadaki akıl hastanesinden kaybolan bir hastayı arayan iki polis." },
      { ad: "Girl, Interrupted", kim: "James Mangold", yil: 1999, kapak: "https://image.tmdb.org/t/p/w185/dOBdatHIVppvmRFw2z7bf9VKJr9.jpg", not: "1960'larda bir psikiyatri kliniğinde bir buçuk yıl geçiren genç bir kadın." },
      { ad: "Dr. Caligari'nin Muayenehanesi", orijinal: "Das Cabinet des Dr. Caligari", kim: "Robert Wiene", yil: 1920, kapak: "https://image.tmdb.org/t/p/w185/myK9DeIsXWGKgUTZyGXg2IfFk0W.jpg", not: "Çarpık dekorlarıyla, bir akıl hastasının anlattığı sessiz bir korku filmi." },
      { ad: "Cinnet", orijinal: "The Shining", kim: "Stanley Kubrick", yil: 1980, kapak: "https://upload.wikimedia.org/wikipedia/en/1/1d/The_Shining_%281980%29_U.K._release_poster_-_The_tide_of_terror_that_swept_America_IS_HERE.jpg", not: "Kışın kapalı bir otele bakan yazar, ailesinin yanında aklını yitiriyor." },
      { ad: "Shock Corridor", kim: "Samuel Fuller", yil: 1963, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Shock_Corridor_%281963_poster%29.jpg/250px-Shock_Corridor_%281963_poster%29.jpg", not: "Bir gazeteci, cinayeti çözmek için deli numarası yapıp akıl hastanesine yatıyor." },
    ],
    sarki: [
      { ad: "Brain Damage", kim: "Pink Floyd", yil: 1973 },
      { ad: "Crazy", kim: "Gnarls Barkley", yil: 2006 },
      { ad: "Mad World", kim: "Tears for Fears", yil: 1982 },
      { ad: "Basket Case", kim: "Green Day", yil: 1994 },
      { ad: "They're Coming to Take Me Away, Ha-Haaa!", kim: "Napoleon XIV", yil: 1966 },
    ],
    oyun: [
      { ad: "Hellblade: Senua's Sacrifice", kim: "Ninja Theory", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/414340/library_600x900.jpg", not: "Psikozu olan bir savaşçının gözünden. Kafasındaki sesleri kulaklıkla duyuyorsun." },
      { ad: "The Town of Light", kim: "LKA", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/433100/library_600x900.jpg", not: "İtalya'da gerçekten var olmuş bir akıl hastanesinde, orada yatmış bir kızın geçmişini arıyorsun." },
    ],
  },

  tuvalet: {
    kitap: [
      { ad: "Trainspotting", kim: "Irvine Welsh", yil: 1993, kapak: "https://covers.openlibrary.org/b/id/6673876-M.jpg", not: "İçinde \"İskoçya'nın en kötü tuvaleti\" diye anılan bir sahne var." },
      { ad: "Kim Benim Kafama Kaka Yaptı?", orijinal: "Vom kleinen Maulwurf, der wissen wollte, wer ihm auf den Kopf gemacht hat", kim: "Werner Holzwarth", yil: 1989, kapak: "https://covers.openlibrary.org/b/id/906737-M.jpg", not: "Çocuk kitabı. Bir köstebek, kafasına kimin kaka yaptığını arıyor." },
      { ad: "The Big Necessity", kim: "Rose George", yil: 2008, kapak: "https://covers.openlibrary.org/b/id/5431182-M.jpg", not: "Dünyada tuvaletlerin ve kanalizasyonun tarihini anlatan bir inceleme." },
      { ad: "Everyone Poops", orijinal: "Minna Unchi", kim: "Taro Gomi", yil: 1977, kapak: "https://covers.openlibrary.org/b/id/8019631-M.jpg", not: "Her hayvanın kakasını yaptığını gösteren bir çocuk kitabı." },
      { ad: "Captain Underpants and the Attack of the Talking Toilets", kim: "Dav Pilkey", yil: 1999, kapak: "https://covers.openlibrary.org/b/id/6869654-M.jpg", not: "Okuldaki tuvaletler canlanıp öğretmenleri yiyor. Çocuk kitabı." },
    ],
    film: [
      { ad: "Le Fantôme de la liberté", kim: "Luis Buñuel", yil: 1974, kapak: "https://image.tmdb.org/t/p/w185/f6cON5ebistPm6AS1XcZZMmKpIi.jpg", not: "Misafirlerin masa yerine tuvaletlerin üstüne oturduğu bir akşam yemeği sahnesi var." },
      { ad: "Salak ile Avanak", orijinal: "Dumb and Dumber", kim: "Peter Farrelly", yil: 1994, kapak: "https://image.tmdb.org/t/p/w185/4LdpBXiCyGKkR8FGHgjKlphrfUc.jpg", not: "Bozuk bir tuvaletle geçen utandırıcı bir sahnesiyle bilinir." },
      { ad: "Nedimeler", orijinal: "Bridesmaids", kim: "Paul Feig", yil: 2011, kapak: "https://image.tmdb.org/t/p/w185/gJtA7hYsBMQ7EM3sPBMUdBfU7a0.jpg", not: "Gelinlik provasında herkesin aynı anda tuvalete koştuğu bir sahne." },
      { ad: "Perfect Days", kim: "Wim Wenders", yil: 2023, kapak: "https://upload.wikimedia.org/wikipedia/en/c/c9/Perfect_Days_poster.jpg", not: "Tokyo'da umumi tuvaletleri temizleyen bir adamın sakin günleri." },
      { ad: "Gizli Sayılar", orijinal: "Hidden Figures", kim: "Theodore Melfi", yil: 2016, kapak: "https://upload.wikimedia.org/wikipedia/en/4/4f/The_official_poster_for_the_film_Hidden_Figures%2C_2016.jpg", not: "NASA'da çalışan Katherine, siyahlara ayrılan tuvalete gitmek için her gün başka binaya koşuyor." },
    ],
    sarki: [
      { ad: "She Came In Through the Bathroom Window", kim: "The Beatles", yil: 1969 },
      { ad: "Bathroom Wall", kim: "Faster Pussycat", yil: 1987 },
      { ad: "Bathroom", kim: "Archers of Loaf", yil: 1993 },
      { ad: "Flushed from the Bathroom of Your Heart", kim: "Johnny Cash", yil: 1968 },
      { ad: "Smokin' in the Boys' Room", kim: "Brownsville Station", yil: 1973 },
    ],
    oyun: [
      { ad: "Toilet Tycoon", kim: "Anvil-Soft", yil: 2015, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/390220/library_600x900.jpg", not: "Bir şehrin ücretli tuvaletlerini işletiyorsun. Altın klozetler, ipek tuvalet kâğıdı ve rakipler." },
      { ad: "South Park: The Fractured But Whole", kim: "Ubisoft San Francisco", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/488790/library_600x900.jpg", not: "Kasabanın her yerindeki tuvaletler birer mini oyun olarak oynanıyor." },
    ],
  },

  dis: {
    kitap: [
      { ad: "Beyaz Dişler", orijinal: "White Teeth", kim: "Zadie Smith", yil: 2000, kapak: "https://covers.openlibrary.org/b/id/5276331-M.jpg", not: "Londra'da iki ailenin hikâyesi. Bir kahramanı kavgada dişlerini kaybediyor." },
      { ad: "Marathon Man", kim: "William Goldman", yil: 1974, kapak: "https://covers.openlibrary.org/b/id/209951-M.jpg", not: "Bir eski Nazi dişçisi, sorguladığı adamın dişlerine işkence ediyor." },
      { ad: "The Tooth Fairy", kim: "Graham Joyce", yil: 1996, kapak: "https://covers.openlibrary.org/b/id/182670-M.jpg", not: "Bir çocuğun yastığının altına süt dişi koyduktan sonra gördüğü huysuz bir diş perisi." },
      { ad: "McTeague", kim: "Frank Norris", yil: 1899, kapak: "https://covers.openlibrary.org/b/id/5731285-M.jpg", not: "San Francisco'da ruhsatsız bir dişçi. Hayali, dükkânının önüne kocaman altın bir diş asmak." },
      { ad: "Doctor De Soto", kim: "William Steig", yil: 1982, kapak: "https://covers.openlibrary.org/b/id/6303135-M.jpg", not: "Fare bir dişçi, dişi ağrıyan bir tilkiyi tedavi etmek zorunda kalıyor. Resimli çocuk kitabı." },
    ],
    film: [
      { ad: "Little Shop of Horrors", kim: "Frank Oz", yil: 1986, kapak: "https://image.tmdb.org/t/p/w185/iKkbN17OmFosaW6asCNZTTsyvpu.jpg", not: "Hastalarına acı çektirmeyi seven sadist bir dişçi var." },
      { ad: "The Dentist", kim: "Brian Yuzna", yil: 1996, kapak: "https://image.tmdb.org/t/p/w185/4jKZXQy0OJW3B0tt8AdQ8epI9sU.jpg", not: "Aklını kaçıran bir dişçi, koltuğuna oturan herkes için tehlike." },
      { ad: "Yeni Hayat", orijinal: "Cast Away", kim: "Robert Zemeckis", yil: 2000, kapak: "https://image.tmdb.org/t/p/w185/7lLJgKnAicAcR5UEuo8xhSMj18w.jpg", not: "Issız adada çürüyen dişini bir buz pateniyle kendi çekiyor." },
      { ad: "Köpek Dişi", orijinal: "Kynodontas", kim: "Yorgos Lanthimos", yil: 2009, kapak: "https://upload.wikimedia.org/wikipedia/en/a/a8/Dogtooth%282009%29_poster.jpg", not: "Çocuklarını eve kapatan bir baba, köpek dişleri düşünce dışarı çıkabileceklerini söylüyor." },
      { ad: "Diş Perisi", orijinal: "Tooth Fairy", kim: "Michael Lembeck", yil: 2010, kapak: "https://upload.wikimedia.org/wikipedia/en/2/25/Tooth_fairy_promo_poster.jpg", not: "Rakiplerinin dişini kıran bir hokey oyuncusu, ceza olarak diş perisi oluyor." },
    ],
    sarki: [
      { ad: "All I Want for Christmas Is My Two Front Teeth", kim: "Spike Jones and His City Slickers", yil: 1948 },
      { ad: "Teeth", kim: "Lady Gaga", yil: 2009 },
      { ad: "Dentist!", kim: "Steve Martin", yil: 1986 },
      { ad: "Teeth", kim: "5 Seconds of Summer", yil: 2019 },
      { ad: "Mack the Knife", kim: "Bobby Darin", yil: 1959 },
    ],
    oyun: [
      { ad: "Surgeon Simulator", kim: "Bossa Studios", yil: 2013, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/233720/library_600x900.jpg", not: "Her parmağını ayrı bir tuşla oynattığın, beceriksiz bir ameliyat oyunu. Ameliyatlardan biri diş nakli." },
      { ad: "Ginger - The Tooth Fairy", kim: "ERMedia", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1713750/library_600x900.jpg", not: "Diş perisi Ginger olarak diş toplamaya çıktığın çocuklara uygun bir platform oyunu." },
    ],
  },

  kasirga: {
    kitap: [
      { ad: "Oz Büyücüsü", orijinal: "The Wonderful Wizard of Oz", kim: "L. Frank Baum", yil: 1900, kapak: "https://covers.openlibrary.org/b/id/552443-M.jpg", not: "Bir kasırga Dorothy'yi eviyle birlikte başka bir ülkeye uçuruyor." },
      { ad: "Tayfun", orijinal: "Typhoon", kim: "Joseph Conrad", yil: 1902, kapak: "https://covers.openlibrary.org/b/id/1979349-M.jpg", not: "Bir buharlı gemi kaptanının tayfunun ortasına doğru dümen kırması." },
      { ad: "Uğultulu Tepeler", orijinal: "Wuthering Heights", kim: "Emily Brontë", yil: 1847, kapak: "https://covers.openlibrary.org/b/id/12818862-M.jpg", not: "Rüzgârın hiç dinmediği bir bayırdaki ev. Pencereye vuran bir el ile başlıyor." },
      { ad: "Isaac's Storm", kim: "Erik Larson", yil: 1999, kapak: "https://covers.openlibrary.org/b/id/13202042-M.jpg", not: "1900'de Galveston'ı yıkan kasırga ve onu hafife alan meteoroloji görevlisi. Gerçek olay." },
      { ad: "Salvage the Bones", kim: "Jesmyn Ward", yil: 2011, kapak: "https://covers.openlibrary.org/b/id/6906262-M.jpg", not: "Katrina Kasırgası'nın öncesi ve sonrasıyla on iki gün, yoksul bir ailenin içinden." },
    ],
    film: [
      { ad: "Twister", kim: "Jan de Bont", yil: 1996, kapak: "https://image.tmdb.org/t/p/w185/d4ie3f6QTvNw40V770Uzo87SDZn.jpg", not: "Hortumların peşinden giden bir grup fırtına avcısı." },
      { ad: "Take Shelter", kim: "Jeff Nichols", yil: 2011, kapak: "https://image.tmdb.org/t/p/w185/gwNM4SGTSSxAdcz5rej8MMzKhDX.jpg", not: "Bir adam, rüyalarında gördüğü büyük fırtına için bahçesine sığınak kazıyor." },
      { ad: "Kusursuz Fırtına", orijinal: "The Perfect Storm", kim: "Wolfgang Petersen", yil: 2000, kapak: "https://image.tmdb.org/t/p/w185/vJPoxqgpfFNbGi0HyoNsjFeLCio.jpg", not: "Üç fırtınanın birleştiği bir gecede denizde kalan bir balıkçı teknesi." },
      { ad: "Key Largo", kim: "John Huston", yil: 1948, kapak: "https://upload.wikimedia.org/wikipedia/en/5/57/Key_largo432.jpg", not: "Kasırga yaklaşırken bir otelde gangsterlerle birlikte mahsur kalanlar." },
      { ad: "Crawl", kim: "Alexandre Aja", yil: 2019, kapak: "https://upload.wikimedia.org/wikipedia/en/0/09/Crawl_%282019_film%29_poster.jpg", not: "Kasırga sırasında babasını arayan genç kadın, su dolan evde timsahlarla kalıyor." },
    ],
    sarki: [
      { ad: "Riders on the Storm", kim: "The Doors", yil: 1971 },
      { ad: "Thunderstruck", kim: "AC/DC", yil: 1990 },
      { ad: "Shelter from the Storm", kim: "Bob Dylan", yil: 1975 },
      { ad: "Rock You Like a Hurricane", kim: "Scorpions", yil: 1984 },
      { ad: "Stormy Weather", kim: "Ethel Waters", yil: 1933 },
    ],
    oyun: [
      { ad: "The Long Dark", kim: "Hinterland Studio", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/305620/library_600x900.jpg", not: "Kanada'nın ıssız ormanlarında tipiler ve rüzgâr arasında hayatta kalmaya çalışıyorsun." },
      { ad: "Frostpunk", kim: "11 bit studios", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/323190/library_600x900.jpg", not: "Donmuş bir dünyada son şehri yönetiyorsun. Bütün hazırlık yaklaşan büyük fırtına için." },
    ],
  },

  sinema: {
    kitap: [
      { ad: "Örümcek Kadının Öpücüğü", orijinal: "El beso de la mujer araña", kim: "Manuel Puig", yil: 1976, kapak: "https://covers.openlibrary.org/b/id/5443170-M.jpg", not: "Bir hücredeki iki mahkûmdan biri, ötekine sevdiği filmleri sahne sahne anlatıyor." },
      { ad: "The Moviegoer", kim: "Walker Percy", yil: 1961, kapak: "https://covers.openlibrary.org/b/id/291181-M.jpg", not: "Hayattan çok sinemada yaşayan bir adam." },
      { ad: "Hugo Cabret'nin Muhteşem Buluşu", orijinal: "The Invention of Hugo Cabret", kim: "Brian Selznick", yil: 2007, kapak: "https://covers.openlibrary.org/b/id/10986715-M.jpg", not: "Paris'te bir tren garında saklanan çocuk, unutulmuş bir sinemacıyı buluyor." },
      { ad: "The Last Picture Show", kim: "Larry McMurtry", yil: 1966, kapak: "https://covers.openlibrary.org/b/id/10234502-M.jpg", not: "Küçük bir Teksas kasabasında büyüyen gençler ve kapanan tek sinema." },
      { ad: "Yanılsamalar Kitabı", orijinal: "The Book of Illusions", kim: "Paul Auster", yil: 2002, kapak: "https://covers.openlibrary.org/b/id/579994-M.jpg", not: "Ailesini kaybeden bir profesör, ortadan kaybolmuş bir sessiz film oyuncusunun filmlerine sığınıyor." },
    ],
    film: [
      { ad: "Cennet Sineması", orijinal: "Nuovo Cinema Paradiso", kim: "Giuseppe Tornatore", yil: 1988, kapak: "https://image.tmdb.org/t/p/w185/aRgPnx4aPS96f7CnhJH7IG5dN1A.jpg", not: "Bir köy sinemasının makinist odasında büyüyen bir çocuk." },
      { ad: "Sherlock Jr.", kim: "Buster Keaton", yil: 1924, kapak: "https://image.tmdb.org/t/p/w185/1G9r3rqtbFAQuyWKOZm4Y5J5s7Q.jpg", not: "Makinist uyuyakalıyor ve rüyasında perdedeki filmin içine giriyor." },
      { ad: "Mulholland Çıkmazı", orijinal: "Mulholland Drive", kim: "David Lynch", yil: 2001, kapak: "https://image.tmdb.org/t/p/w185/x7A59t6ySylr1L7aubOQEA480vM.jpg", not: "Hollywood'da geçen, nerede rüyanın bittiği belli olmayan bir film." },
      { ad: "Last Action Hero", kim: "John McTiernan", yil: 1993, kapak: "https://upload.wikimedia.org/wikipedia/en/0/0e/Last_action_hero_ver2.jpg", not: "Sihirli bir bilet, bir çocuğu izlediği aksiyon filminin içine sokuyor." },
      { ad: "Elveda Sinema", orijinal: "Bu san", kim: "Tsai Ming-liang", yil: 2003, kapak: "https://upload.wikimedia.org/wikipedia/en/8/89/GDI_Poster_Medium1.jpg", not: "Kapanacak bir sinemanın son gösterimi. Neredeyse bütün film salonda geçiyor." },
    ],
    sarki: [
      { ad: "Life on Mars?", kim: "David Bowie", yil: 1971 },
      { ad: "Celluloid Heroes", kim: "The Kinks", yil: 1972 },
      { ad: "Saturday Night at the Movies", kim: "The Drifters", yil: 1964 },
      { ad: "Movies", kim: "Weyes Blood", yil: 2019 },
      { ad: "Drive-In", kim: "The Beach Boys", yil: 1964 },
    ],
    oyun: [
      { ad: "Immortality", kim: "Sam Barlow", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1350200/library_600x900.jpg", not: "Hiç gösterime girmemiş üç filmin kayıtlarını izleyerek bir oyuncunun başına geleni çözüyorsun." },
      { ad: "The Quarry", kim: "Supermassive Games", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1577120/library_600x900.jpg", not: "Bir gençlik korku filmi gibi oynanıyor. Kimin hayatta kalacağı kararlarına bağlı." },
    ],
  },

  "yari-hayvan": {
    kitap: [
      { ad: "Doktor Moreau'nun Adası", orijinal: "The Island of Doctor Moreau", kim: "H. G. Wells", yil: 1896, kapak: "https://covers.openlibrary.org/b/id/15511467-M.jpg", not: "Bir adada hayvanlardan yarı insan yaratıklar yapan bir bilim insanı." },
      { ad: "Bozkırkurdu", orijinal: "Der Steppenwolf", kim: "Hermann Hesse", yil: 1927, kapak: "https://covers.openlibrary.org/b/id/3221083-M.jpg", not: "Kendini yarı insan yarı bozkır kurdu olarak gören bir adam." },
      { ad: "Küçük Deniz Kızı", orijinal: "Den lille Havfrue", kim: "Hans Christian Andersen", yil: 1837, kapak: "https://covers.openlibrary.org/b/id/313561-M.jpg", not: "Kuyruğunu bacaklarla değiştirmek için sesini veren bir deniz kızı." },
      { ad: "Şimşek Hırsızı", orijinal: "The Lightning Thief", kim: "Rick Riordan", yil: 2005, kapak: "https://covers.openlibrary.org/b/id/7239831-M.jpg", not: "En yakın arkadaşı yarı keçi çıkan Percy, bir Minotor'un saldırısına uğruyor." },
      { ad: "Kanlı Oda", orijinal: "The Bloody Chamber", kim: "Angela Carter", yil: 1979, kapak: "https://covers.openlibrary.org/b/id/96891-M.jpg", not: "Eski masalların yeniden yazımı. Kurt adamlar ve kaplana dönüşen bir kız var." },
    ],
    film: [
      { ad: "An American Werewolf in London", kim: "John Landis", yil: 1981, kapak: "https://image.tmdb.org/t/p/w185/hVEqUASJmCQaolkKFEySCHZ8uKG.jpg", not: "İngiltere'de bir kurt tarafından ısırılan Amerikalı bir öğrenci." },
      { ad: "Suyun Sesi", orijinal: "The Shape of Water", kim: "Guillermo del Toro", yil: 2017, kapak: "https://image.tmdb.org/t/p/w185/9zfwPffUXpBrEP26yp0q1ckXDcj.jpg", not: "Gizli bir laboratuvarda tutulan bir su yaratığına âşık olan dilsiz bir temizlikçi." },
      { ad: "Güzel ve Çirkin", orijinal: "La Belle et la Bête", kim: "Jean Cocteau", yil: 1946, kapak: "https://image.tmdb.org/t/p/w185/iYSe3yrkma0e1B0wWPXgr8w5sDN.jpg", not: "Yarı hayvan bir prensin şatosunda geçen masal." },
      { ad: "Kurt Adam", orijinal: "The Wolf Man", kim: "George Waggner", yil: 1941, kapak: "https://upload.wikimedia.org/wikipedia/en/4/4d/The-wolfman.jpg", not: "Bir kurdun ısırdığı adam dolunayda değişmeye başlıyor." },
      { ad: "Splash", kim: "Ron Howard", yil: 1984, kapak: "https://upload.wikimedia.org/wikipedia/en/a/a3/Splash_ver2.jpg", not: "New York'lu bir adam bir deniz kızına âşık oluyor." },
    ],
    sarki: [
      { ad: "Werewolves of London", kim: "Warren Zevon", yil: 1978 },
      { ad: "Hungry Like the Wolf", kim: "Duran Duran", yil: 1982 },
      { ad: "Wolf Like Me", kim: "TV on the Radio", yil: 2006 },
      { ad: "Lil' Red Riding Hood", kim: "Sam the Sham and the Pharaohs", yil: 1966 },
      { ad: "She Wolf", kim: "Shakira", yil: 2009 },
    ],
    oyun: [
      { ad: "The Wolf Among Us", kim: "Telltale Games", yil: 2013, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/250320/library_600x900.jpg", not: "Masal kahramanlarının New York'ta saklandığı bir dünyada, insan kılığındaki Kurt'u oynuyorsun." },
      { ad: "Monster Prom", kim: "Beautiful Glitch", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/743450/library_600x900.jpg", not: "Baloya götürecek birini arıyorsun. Adaylar arasında bir kurt adam, bir deniz kızı ve bir gorgon var." },
    ],
  },

  "vahsi-hayvan": {
    kitap: [
      { ad: "Moby Dick", kim: "Herman Melville", yil: 1851, kapak: "https://covers.openlibrary.org/b/id/10544254-M.jpg", not: "Bacağını koparan beyaz balinanın peşine düşen bir kaptan." },
      { ad: "Vahşetin Çağrısı", orijinal: "The Call of the Wild", kim: "Jack London", yil: 1903, kapak: "https://covers.openlibrary.org/b/id/12393037-M.jpg", not: "Evinden çalınıp kızağa koşulan bir köpek, kurtların arasına dönüyor." },
      { ad: "Pi'nin Yaşamı", orijinal: "Life of Pi", kim: "Yann Martel", yil: 2001, kapak: "https://covers.openlibrary.org/b/id/12840573-M.jpg", not: "Okyanusta bir filikada bir kaplanla kalan bir çocuk." },
      { ad: "Beyaz Diş", orijinal: "White Fang", kim: "Jack London", yil: 1906, kapak: "https://covers.openlibrary.org/b/id/8236920-M.jpg", not: "Vahşi doğada doğan yarı kurt bir köpek, yavaş yavaş insana alışıyor." },
      { ad: "The Tiger", kim: "John Vaillant", yil: 2010, kapak: "https://covers.openlibrary.org/b/id/8218954-M.jpg", not: "Rusya'nın doğusunda bir kaplan, kendisini yaralayan avcının peşine düşüyor. Gerçek olay." },
    ],
    film: [
      { ad: "Jaws", kim: "Steven Spielberg", yil: 1975, kapak: "https://image.tmdb.org/t/p/w185/lxM6kqilAdpdhqUl2biYp5frUxE.jpg", not: "Bir sahil kasabasını avlayan büyük beyaz köpekbalığı." },
      { ad: "The Grey", kim: "Joe Carnahan", yil: 2011, kapak: "https://image.tmdb.org/t/p/w185/a0Vt3wx8ciKmPt4iXPx9sH4HBVU.jpg", not: "Alaska'da uçak kazasından kurtulanları bir kurt sürüsü avlıyor." },
      { ad: "Grizzly Man", kim: "Werner Herzog", yil: 2005, kapak: "https://image.tmdb.org/t/p/w185/zuZWpcuye25rpsiZ4XzsAvmLDHG.jpg", not: "Belgesel. Yıllarını Alaska'da boz ayıların arasında geçiren bir adam." },
      { ad: "Diriliş", orijinal: "The Revenant", kim: "Alejandro G. Iñárritu", yil: 2015, kapak: "https://upload.wikimedia.org/wikipedia/en/b/b6/The_Revenant_2015_film_poster.jpg", not: "Bir ayının parçaladığı avcı, onu ölüme bırakanların peşine düşüyor." },
      { ad: "The Ghost and the Darkness", kim: "Stephen Hopkins", yil: 1996, kapak: "https://upload.wikimedia.org/wikipedia/en/0/01/Ghostandthedarkness.jpg", not: "1898'de Kenya'da demiryolu işçilerini öldüren iki aslan. Gerçek bir olaydan." },
    ],
    sarki: [
      { ad: "Eye of the Tiger", kim: "Survivor", yil: 1982 },
      { ad: "Wild Thing", kim: "The Troggs", yil: 1966 },
      { ad: "The Lion Sleeps Tonight", kim: "The Tokens", yil: 1961 },
      { ad: "Roar", kim: "Katy Perry", yil: 2013 },
      { ad: "Barracuda", kim: "Heart", yil: 1977 },
    ],
    oyun: [
      { ad: "Shelter", kim: "Might and Delight", yil: 2013, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/244710/library_600x900.jpg", not: "Bir porsuk anne, yavrularını yırtıcı hayvanlardan koruyarak ormanda ilerliyor." },
      { ad: "Far Cry Primal", kim: "Ubisoft Montreal", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/371660/library_600x900.jpg", not: "Taş Devri'nde kurtları, ayıları ve kılıç dişli kaplanları evcilleştiriyorsun." },
    ],
  },

  ayna: {
    kitap: [
      { ad: "Dorian Gray'in Portresi", orijinal: "The Picture of Dorian Gray", kim: "Oscar Wilde", yil: 1890, kapak: "https://covers.openlibrary.org/b/id/14314858-M.jpg", not: "Kendisi hiç yaşlanmayan bir adamın yerine portresi yaşlanıyor." },
      { ad: "Aynanın İçinden", orijinal: "Through the Looking-Glass", kim: "Lewis Carroll", yil: 1871, kapak: "https://covers.openlibrary.org/b/id/11272464-M.jpg", not: "Alice aynanın içinden geçip her şeyin ters olduğu bir ülkeye giriyor." },
      { ad: "Öteki", orijinal: "Dvoynik", kim: "Fyodor Dostoyevski", yil: 1846, kapak: "https://covers.openlibrary.org/b/id/11257679-M.jpg", not: "Bir memur bir gün kendisinin tıpatıp aynısı olan biriyle karşılaşıyor." },
      { ad: "Karlar Kraliçesi", orijinal: "Snedronningen", kim: "Hans Christian Andersen", yil: 1844, kapak: "https://covers.openlibrary.org/b/id/8911754-M.jpg", not: "Her şeyi çirkin gösteren bir ayna kırılıyor, bir parçası bir çocuğun gözüne giriyor." },
      { ad: "Dr. Jekyll ve Mr. Hyde", orijinal: "Strange Case of Dr Jekyll and Mr Hyde", kim: "Robert Louis Stevenson", yil: 1886, kapak: "https://covers.openlibrary.org/b/id/13463447-M.jpg", not: "Jekyll, dönüştüğü adamı ilk kez aynada görüyor." },
    ],
    film: [
      { ad: "Ayna", orijinal: "Zerkalo", kim: "Andrey Tarkovski", yil: 1975, kapak: "https://image.tmdb.org/t/p/w185/q1eQeioabtZaD3hz5Fu3v2s16Ad.jpg", not: "Ölmek üzere olan bir adamın anıları, rüyaları ve aynalarla dolu bir film." },
      { ad: "Oculus", kim: "Mike Flanagan", yil: 2013, kapak: "https://image.tmdb.org/t/p/w185/v4VAZVXH6Odd0QmjdqGNNTNKPy2.jpg", not: "Ailesini yok eden eski bir aynanın sırrını çözmeye çalışan iki kardeş." },
      { ad: "Siyah Kuğu", orijinal: "Black Swan", kim: "Darren Aronofsky", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/viWheBd44bouiLCHgNMvahLThqx.jpg", not: "Bir balerin, aynalardaki yansımasının kendinden ayrı hareket ettiğini görmeye başlıyor." },
      { ad: "Orphée", kim: "Jean Cocteau", yil: 1950, kapak: "https://upload.wikimedia.org/wikipedia/en/1/14/Orpheeposterfrench.jpg", not: "Bir şair, aynaların içinden geçip ölüler dünyasına gidiyor." },
      { ad: "Candyman", kim: "Bernard Rose", yil: 1992, kapak: "https://upload.wikimedia.org/wikipedia/en/8/89/Candymanposter.jpg", not: "Aynaya bakıp adını beş kez söylersen geliyor." },
    ],
    sarki: [
      { ad: "Man in the Mirror", kim: "Michael Jackson", yil: 1988 },
      { ad: "Mirror in the Bathroom", kim: "The Beat", yil: 1980 },
      { ad: "I'll Be Your Mirror", kim: "The Velvet Underground", yil: 1966 },
      { ad: "Mirrors", kim: "Justin Timberlake", yil: 2013 },
      { ad: "Reflection", kim: "Lea Salonga", yil: 1998 },
    ],
    oyun: [
      { ad: "Alice: Madness Returns", kim: "Spicy Horse", yil: 2011, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/19680/library_600x900.jpg", not: "Aynanın öbür yanındaki Harikalar Diyarı'nın karanlık bir hâli." },
      { ad: "Echo", kim: "Ultra Ultra", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/551770/library_600x900.jpg", not: "Düşmanların hepsi senin kopyan ve ne yaparsan onu öğreniyorlar." },
    ],
  },

  "ucak-dusmesi": {
    kitap: [
      { ad: "Sineklerin Tanrısı", orijinal: "Lord of the Flies", kim: "William Golding", yil: 1954, kapak: "https://covers.openlibrary.org/b/id/8684447-M.jpg", not: "Uçakları ıssız bir adaya düşen çocuklar kendi düzenlerini kuruyor." },
      { ad: "Küçük Prens", orijinal: "Le Petit Prince", kim: "Antoine de Saint-Exupéry", yil: 1943, kapak: "https://covers.openlibrary.org/b/id/10708272-M.jpg", not: "Uçağı Sahra'ya düşen bir pilot, başka bir gezegenden gelen bir çocukla tanışıyor." },
      { ad: "Alive", kim: "Piers Paul Read", yil: 1974, kapak: "https://covers.openlibrary.org/b/id/490106-M.jpg", not: "1972'de uçakları And Dağları'na düşen bir rugby takımının 72 gün hayatta kalması." },
      { ad: "Hatchet", kim: "Gary Paulsen", yil: 1986, kapak: "https://covers.openlibrary.org/b/id/11240448-M.jpg", not: "Pilotu kalp krizi geçiren küçük uçak ormana düşüyor, on üç yaşındaki Brian bir baltayla kalıyor." },
      { ad: "Dear Edward", kim: "Ann Napolitano", yil: 2020, kapak: "https://covers.openlibrary.org/b/id/9247193-M.jpg", not: "Bir uçak kazasından sağ çıkan tek yolcu on iki yaşında bir çocuk." },
    ],
    film: [
      { ad: "Uçuş", orijinal: "Flight", kim: "Robert Zemeckis", yil: 2012, kapak: "https://image.tmdb.org/t/p/w185/tFsHDNclXoCKy2xMxskzXXMaFJS.jpg", not: "Bir pilot, kontrolden çıkan uçağını ters çevirerek bir tarlaya indiriyor." },
      { ad: "Sully", kim: "Clint Eastwood", yil: 2016, kapak: "https://image.tmdb.org/t/p/w185/4vs83YcJ8TsabADDtaeCJ6ZTjYY.jpg", not: "2009'da motorları duran bir yolcu uçağının Hudson Nehri'ne inmesi." },
      { ad: "Fearless", kim: "Peter Weir", yil: 1993, kapak: "https://image.tmdb.org/t/p/w185/sFhzvwgv04VUmedB7pOO4cMP9xq.jpg", not: "Bir uçak kazasından sağ çıkan adam, artık hiçbir şeyden korkmuyor." },
      { ad: "Kar Kardeşliği", orijinal: "La sociedad de la nieve", kim: "J. A. Bayona", yil: 2023, kapak: "https://upload.wikimedia.org/wikipedia/en/7/76/Society_of_the_Snow_poster.jpg", not: "1972'de And Dağları'na düşen uçaktan sağ kalanlar kurtarılmayı bekliyor." },
      { ad: "Airplane!", kim: "Jim Abrahams, David Zucker ve Jerry Zucker", yil: 1980, kapak: "https://upload.wikimedia.org/wikipedia/en/2/21/Airplane%21_%281980_film%29.jpg", not: "Pilotlar zehirlenince uçağı, uçmaktan korkan eski bir pilot indirmek zorunda kalıyor. Komedi." },
    ],
    sarki: [
      { ad: "American Pie", kim: "Don McLean", yil: 1971 },
      { ad: "Jet Airliner", kim: "Steve Miller Band", yil: 1977 },
      { ad: "Learning to Fly", kim: "Tom Petty and the Heartbreakers", yil: 1991 },
      { ad: "Flight 505", kim: "The Rolling Stones", yil: 1966 },
      { ad: "This Flight Tonight", kim: "Joni Mitchell", yil: 1971 },
    ],
    oyun: [
      { ad: "The Forest", kim: "Endnight Games", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/242760/library_600x900.jpg", not: "Oyun, uçağının bir ormana düştüğü anla başlıyor." },
      { ad: "Stranded Deep", kim: "Beam Team Games", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/313120/library_600x900.jpg", not: "Uçağın Pasifik'e düşüyor. Can salıyla ulaştığın adalarda hayatta kalmaya çalışıyorsun." },
    ],
  },

  melek: {
    kitap: [
      { ad: "Kıyamet Gösterisi", orijinal: "Good Omens", kim: "Terry Pratchett ve Neil Gaiman", yil: 1990, kapak: "https://covers.openlibrary.org/b/id/10482258-M.jpg", not: "Dünyanın sonunu önlemeye çalışan bir melek ile bir şeytan." },
      { ad: "Duino Ağıtları", orijinal: "Duineser Elegien", kim: "Rainer Maria Rilke", yil: 1923, kapak: "https://covers.openlibrary.org/b/id/6492433-M.jpg", not: "\"Ben bağırsam, meleklerin arasından kim duyar beni?\" diye başlayan şiirler." },
      { ad: "Angels in America", kim: "Tony Kushner", yil: 1991, kapak: "https://covers.openlibrary.org/b/id/786455-M.jpg", not: "Oyun. 1980'lerin New York'unda AIDS'li bir adamın tavanından bir melek iniyor." },
      { ad: "Kayıp Cennet", orijinal: "Paradise Lost", kim: "John Milton", yil: 1667, kapak: "https://covers.openlibrary.org/b/id/5992814-M.jpg", not: "Tanrı'ya baş kaldıran meleklerin cennetten kovulması ve Şeytan'ın intikamı." },
      { ad: "Skellig", kim: "David Almond", yil: 1998, kapak: "https://covers.openlibrary.org/b/id/239603-M.jpg", not: "Bir çocuk, yeni evlerinin garajında kanatları olan tuhaf bir adam buluyor." },
    ],
    film: [
      { ad: "Der Himmel über Berlin", kim: "Wim Wenders", yil: 1987, kapak: "https://image.tmdb.org/t/p/w185/iZQs2vUeCzvS1KfZJ6uYNCGJBBV.jpg", not: "Berlin'in üstünde insanları dinleyen ve bir gün insan olmak isteyen bir melek." },
      { ad: "Şahane Hayat", orijinal: "It's a Wonderful Life", kim: "Frank Capra", yil: 1946, kapak: "https://image.tmdb.org/t/p/w185/bSqt9rhDZx1Q7UZ86dBPKdNomp2.jpg", not: "Bir melek, umudunu kaybeden bir adama o hiç doğmasaydı neler olacağını gösteriyor." },
      { ad: "A Matter of Life and Death", kim: "Michael Powell ve Emeric Pressburger", yil: 1946, kapak: "https://image.tmdb.org/t/p/w185/H74LWKnhOeIFSk9gNjBcPjIov3.jpg", not: "Uçağından atlayan bir pilot ölmüyor, onu almaya gelen melek geç kalmış." },
      { ad: "Dogma", kim: "Kevin Smith", yil: 1999, kapak: "https://upload.wikimedia.org/wikipedia/en/1/1e/Dogma_%28movie%29.jpg", not: "Cennetten kovulan iki melek geri dönmenin yolunu buluyor, ama bu yol dünyayı yok edecek." },
      { ad: "The Bishop's Wife", kim: "Henry Koster", yil: 1947, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/The_Bishop%27s_Wife_%281948_poster%29.jpg/250px-The_Bishop%27s_Wife_%281948_poster%29.jpg", not: "Bir piskoposun yardım duasına karşılık kapıya bir melek geliyor." },
    ],
    sarki: [
      { ad: "Angel", kim: "Massive Attack", yil: 1998 },
      { ad: "Angels", kim: "Robbie Williams", yil: 1997 },
      { ad: "Earth Angel", kim: "The Penguins", yil: 1954 },
      { ad: "There Must Be an Angel (Playing with My Heart)", kim: "Eurythmics", yil: 1985 },
      { ad: "Halo", kim: "Beyoncé", yil: 2008 },
    ],
    oyun: [
      { ad: "Bayonetta", kim: "PlatinumGames", yil: 2009, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/460790/library_600x900.jpg", not: "Bir cadı, cennetin ordusundaki meleklerle savaşıyor." },
      { ad: "El Shaddai: Ascension of the Metatron", kim: "crim", yil: 2021, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1581040/library_600x900.jpg", not: "Tanrı'nın gönderdiği Hanok, dünyaya inen melekleri geri getirmeye çalışıyor." },
    ],
  },

  sel: {
    kitap: [
      { ad: "The Drowned World", kim: "J. G. Ballard", yil: 1962, kapak: "https://covers.openlibrary.org/b/id/5540959-M.jpg", not: "Buzullar eriyince sular altında kalan bir Londra." },
      { ad: "The Mill on the Floss", kim: "George Eliot", yil: 1860, kapak: "https://covers.openlibrary.org/b/id/8236884-M.jpg", not: "Bir nehir kenarındaki değirmen ve sonunda iki kardeşi yutan bir sel." },
      { ad: "Waterland", kim: "Graham Swift", yil: 1983, kapak: "https://covers.openlibrary.org/b/id/4230107-M.jpg", not: "İngiltere'nin sık sık sular altında kalan bataklık bölgesinde geçen bir aile tarihi." },
      { ad: "Wave", kim: "Sonali Deraniyagala", yil: 2013, kapak: "https://covers.openlibrary.org/b/id/10659561-M.jpg", not: "2004 tsunamisinde ailesini kaybeden bir kadının anıları." },
      { ad: "Gazap Üzümleri", orijinal: "The Grapes of Wrath", kim: "John Steinbeck", yil: 1939, kapak: "https://covers.openlibrary.org/b/id/15352855-M.jpg", not: "Kuraklıktan kaçan ailenin hikâyesi, bastıkları her yeri kaplayan bir selle bitiyor." },
    ],
    film: [
      { ad: "The Impossible", kim: "J. A. Bayona", yil: 2012, kapak: "https://image.tmdb.org/t/p/w185/k0DLCiDbnYywOHiISALbl2EH2NE.jpg", not: "2004 tsunamisinde Tayland'da birbirinden ayrılan bir aile." },
      { ad: "Beasts of the Southern Wild", kim: "Benh Zeitlin", yil: 2012, kapak: "https://image.tmdb.org/t/p/w185/nQJmWekGYlXhezGUb21xFfEfwhH.jpg", not: "Bir fırtınadan sonra sular altında kalan bir bataklık köyünde altı yaşında bir kız." },
      { ad: "Bølgen", kim: "Roar Uthaug", yil: 2015, kapak: "https://image.tmdb.org/t/p/w185/nUra0UF9MLlTRZH9LCA8xYvhd6D.jpg", not: "Norveç'te bir fiyorda düşen dağ, köyü dev bir dalgayla yutmak üzere." },
      { ad: "Flow: Bir Kedinin Yolculuğu", orijinal: "Straume", kim: "Gints Zilbalodis", yil: 2024, kapak: "https://upload.wikimedia.org/wikipedia/en/2/2d/Flow_movie_poster.jpg", not: "Sular yükselince bir kedi, başka hayvanlarla aynı tekneye sığınıyor. Konuşma yok." },
      { ad: "The Poseidon Adventure", kim: "Ronald Neame", yil: 1972, kapak: "https://upload.wikimedia.org/wikipedia/en/8/86/PoseidonAdventure.jpg", not: "Dev bir dalga yolcu gemisini ters çeviriyor, yolcular yukarıya, yani geminin dibine tırmanıyor." },
    ],
    sarki: [
      { ad: "When the Levee Breaks", kim: "Led Zeppelin", yil: 1971 },
      { ad: "Before the Deluge", kim: "Jackson Browne", yil: 1974 },
      { ad: "Here Comes the Flood", kim: "Peter Gabriel", yil: 1977 },
      { ad: "Louisiana 1927", kim: "Randy Newman", yil: 1974 },
      { ad: "Texas Flood", kim: "Stevie Ray Vaughan", yil: 1983 },
    ],
    oyun: [
      { ad: "Raft", kim: "Redbeet Interactive", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/648800/library_600x900.jpg", not: "Dünya sular altında. Okyanusun ortasında küçük bir salla hayatta kalmaya çalışıyorsun." },
      { ad: "FAR: Changing Tides", kim: "Okomotive", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1570010/library_600x900.jpg", not: "Sular altında kalmış bir dünyada, bir çocuk bulduğu dev gemiyle yol alıyor." },
    ],
  },

  "baska-gezegen": {
    kitap: [
      { ad: "Marslı", orijinal: "The Martian", kim: "Andy Weir", yil: 2011, kapak: "https://covers.openlibrary.org/b/id/11447888-M.jpg", not: "Mars'ta yalnız kalan bir astronot, patates yetiştirerek yardım bekliyor." },
      { ad: "Solaris", kim: "Stanisław Lem", yil: 1961, kapak: "https://covers.openlibrary.org/b/id/12313764-M.jpg", not: "Bir gezegenin okyanusu, istasyondakilerin anılarından insanlar yaratıyor." },
      { ad: "Dune", kim: "Frank Herbert", yil: 1965, kapak: "https://covers.openlibrary.org/b/id/11481354-M.jpg", not: "Suyun neredeyse hiç olmadığı bir çöl gezegeni." },
      { ad: "Mars Yıllıkları", orijinal: "The Martian Chronicles", kim: "Ray Bradbury", yil: 1950, kapak: "https://covers.openlibrary.org/b/id/9346537-M.jpg", not: "İnsanların Mars'a yerleşmesini anlatan, birbirine bağlı öyküler." },
      { ad: "Hyperion", kim: "Dan Simmons", yil: 1989, kapak: "https://covers.openlibrary.org/b/id/380332-M.jpg", not: "Yedi yolcu, uzak bir gezegendeki ölümcül yaratığa giderken hikâyelerini anlatıyor." },
    ],
    film: [
      { ad: "2001: Bir Uzay Destanı", orijinal: "2001: A Space Odyssey", kim: "Stanley Kubrick", yil: 1968, kapak: "https://image.tmdb.org/t/p/w185/ve72VxNqjGM69Uky4WTo2bK6rfq.jpg", not: "Jüpiter'e giden bir gemi ve sonu rüya gibi biten bir yolculuk." },
      { ad: "Moon", kim: "Duncan Jones", yil: 2009, kapak: "https://image.tmdb.org/t/p/w185/35IU0Mq0zFsN1mYwDGts5mKc77n.jpg", not: "Ay'daki bir maden üssünde üç yıldır yalnız çalışan bir adam." },
      { ad: "Yıldızlararası", orijinal: "Interstellar", kim: "Christopher Nolan", yil: 2014, kapak: "https://image.tmdb.org/t/p/w185/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg", not: "İnsanlığa yeni bir ev aramak için bir solucan deliğinden geçen astronotlar." },
      { ad: "G.O.R.A.", kim: "Ömer Faruk Sorak", yil: 2004, kapak: "https://upload.wikimedia.org/wikipedia/en/1/17/G.O.R.A._%282004_movie_poster%29.jpg", not: "Halı satıcısı Arif uzaylılarca kaçırılıp Gora gezegenine götürülüyor." },
      { ad: "Ay'a Seyahat", orijinal: "Le Voyage dans la Lune", kim: "Georges Méliès", yil: 1902, kapak: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Voyage_dans_la_lune_title_card.png/250px-Voyage_dans_la_lune_title_card.png", not: "Gökbilimciler bir top mermisiyle Ay'a gidiyor. Sessiz, on beş dakika kadar." },
    ],
    sarki: [
      { ad: "Space Oddity", kim: "David Bowie", yil: 1969 },
      { ad: "Rocket Man", kim: "Elton John", yil: 1972 },
      { ad: "Across the Universe", kim: "The Beatles", yil: 1970 },
      { ad: "Planet Caravan", kim: "Black Sabbath", yil: 1970 },
      { ad: "Drops of Jupiter (Tell Me)", kim: "Train", yil: 2001 },
    ],
    oyun: [
      { ad: "No Man's Sky", kim: "Hello Games", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/275850/library_600x900.jpg", not: "Neredeyse sonsuz sayıda gezegenin olduğu bir evrende istediğin gezegene iniyorsun." },
      { ad: "Astroneer", kim: "System Era Softworks", yil: 2019, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/361420/library_600x900.jpg", not: "Gezegenden gezegene gidip toprağı istediğin gibi kazarak üs kuruyorsun." },
    ],
  },

  "karsi-cins": {
    kitap: [
      { ad: "Orlando", kim: "Virginia Woolf", yil: 1928, kapak: "https://covers.openlibrary.org/b/id/3240273-M.jpg", not: "Bir sabah uyandığında kadın olduğunu fark eden ve yüzyıllarca yaşayan bir şair." },
      { ad: "Middlesex", kim: "Jeffrey Eugenides", yil: 2002, kapak: "https://covers.openlibrary.org/b/id/12367196-M.jpg", not: "Kız olarak büyütülüp ergenlikte bedeninin farklı olduğunu öğrenen birinin hikâyesi." },
      { ad: "Karanlığın Sol Eli", orijinal: "The Left Hand of Darkness", kim: "Ursula K. Le Guin", yil: 1969, kapak: "https://covers.openlibrary.org/b/id/10618463-M.jpg", not: "İnsanların ayda bir kadın ya da erkek olduğu bir gezegen." },
      { ad: "On İkinci Gece", orijinal: "Twelfth Night", kim: "William Shakespeare", yil: 1623, kapak: "https://covers.openlibrary.org/b/id/14031730-M.jpg", not: "Gemi kazasından kurtulan Viola erkek kılığına giriyor, bir kadın da ona âşık oluyor." },
      { ad: "Danimarkalı Kız", orijinal: "The Danish Girl", kim: "David Ebershoff", yil: 2000, kapak: "https://covers.openlibrary.org/b/id/402484-M.jpg", not: "Cinsiyet geçiş ameliyatı olan ilk insanlardan ressam Lili Elbe'nin hayatından esinlenen roman." },
    ],
    film: [
      { ad: "Tootsie", kim: "Sydney Pollack", yil: 1982, kapak: "https://image.tmdb.org/t/p/w185/ngyCzZwb9y5sMUCig5JQT4Y33Q.jpg", not: "İş bulamayan bir oyuncu kadın kılığında bir diziye giriyor." },
      { ad: "Bazıları Sıcak Sever", orijinal: "Some Like It Hot", kim: "Billy Wilder", yil: 1959, kapak: "https://image.tmdb.org/t/p/w185/hVIKyTK13AvOGv7ICmJjK44DTzp.jpg", not: "Mafyadan kaçan iki müzisyen kadın kılığına girip bir kadın orkestrasına katılıyor." },
      { ad: "Tomboy", kim: "Céline Sciamma", yil: 2011, kapak: "https://image.tmdb.org/t/p/w185/plEV1Q5u5caYASlG3pq3ON7acN7.jpg", not: "Yeni taşındığı mahallede kendini çocuklara erkek olarak tanıtan on yaşında bir kız." },
      { ad: "Senin Adın", orijinal: "Kimi no Na wa.", kim: "Makoto Shinkai", yil: 2016, kapak: "https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png", not: "Birbirini tanımayan bir kızla bir oğlan, bazı sabahlar öbürünün bedeninde uyanıyor." },
      { ad: "Mulan", kim: "Tony Bancroft ve Barry Cook", yil: 1998, kapak: "https://upload.wikimedia.org/wikipedia/en/a/a3/Movie_poster_mulan.JPG", not: "Genç bir kadın, babasının yerine erkek kılığında orduya katılıyor." },
    ],
    sarki: [
      { ad: "Lola", kim: "The Kinks", yil: 1970 },
      { ad: "Walk on the Wild Side", kim: "Lou Reed", yil: 1972 },
      { ad: "Girls & Boys", kim: "Blur", yil: 1994 },
      { ad: "If I Were a Boy", kim: "Beyoncé", yil: 2008 },
      { ad: "Androgynous", kim: "The Replacements", yil: 1984 },
    ],
    oyun: [
      { ad: "Tell Me Why", kim: "Dontnod Entertainment", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1180660/library_600x900.jpg", not: "Trans bir genç ile ikiz kardeşi, çocukluklarının geçtiği kasabaya dönüyor." },
      { ad: "A Year of Springs", kim: "npckc", yil: 2021, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1688580/library_600x900.jpg", not: "Trans bir kadının ve arkadaşlarının bir kaplıca gezisiyle başlayan hikâyesi." },
    ],
  },

  tanri: {
    kitap: [
      { ad: "Sessizlik", orijinal: "Chinmoku", kim: "Shūsaku Endō", yil: 1966, kapak: "https://covers.openlibrary.org/b/id/8967949-M.jpg", not: "Japonya'ya giden bir rahip, dua ettikçe Tanrı'nın susmasıyla karşılaşıyor." },
      { ad: "Gilead", kim: "Marilynne Robinson", yil: 2004, kapak: "https://covers.openlibrary.org/b/id/1472533-M.jpg", not: "Yaşlı bir papazın küçük oğluna yazdığı uzun bir mektup." },
      { ad: "Aşk", kim: "Elif Şafak", yil: 2009, kapak: "https://covers.openlibrary.org/b/id/10848933-M.jpg", not: "Mevlana ile Şems'in karşılaşması, bugünden bir kadının gözünden." },
      { ad: "Karamazov Kardeşler", orijinal: "Bratya Karamazovy", kim: "Fyodor Dostoyevski", yil: 1880, kapak: "https://covers.openlibrary.org/b/id/13909201-M.jpg", not: "Bir baba cinayetinin çevresinde, Tanrı'nın varlığını tartışan üç kardeş." },
      { ad: "Baraka", orijinal: "The Shack", kim: "William P. Young", yil: 2007, kapak: "https://covers.openlibrary.org/b/id/2700082-M.jpg", not: "Kızını kaybeden bir adam, bir kulübede Tanrı'yla karşılaşıyor." },
    ],
    film: [
      { ad: "Aman Tanrım!", orijinal: "Bruce Almighty", kim: "Tom Shadyac", yil: 2003, kapak: "https://image.tmdb.org/t/p/w185/wqkWrOFtYnZSvIMu8Lsmz7WIvKC.jpg", not: "Tanrı'ya sürekli şikâyet eden bir adama Tanrı bir haftalığına yerini veriyor." },
      { ad: "Ordet", kim: "Carl Theodor Dreyer", yil: 1955, kapak: "https://image.tmdb.org/t/p/w185/c9Oef9uQEuadZlnvv8hphRmTIgx.jpg", not: "Kendini İsa sanan bir genç ve sonunda bir mucize." },
      { ad: "Hayat Ağacı", orijinal: "The Tree of Life", kim: "Terrence Malick", yil: 2011, kapak: "https://image.tmdb.org/t/p/w185/l8cwuB5WJSoj4uMAsnzuHBOMaSJ.jpg", not: "Bir ailenin hikâyesi ile evrenin doğuşu yan yana, bir dua gibi anlatılıyor." },
      { ad: "Yedinci Mühür", orijinal: "Det sjunde inseglet", kim: "Ingmar Bergman", yil: 1957, kapak: "https://upload.wikimedia.org/wikipedia/en/6/69/Seventhsealposter.jpg", not: "Veba yıllarında bir şövalye, Ölüm'le satranç oynarken Tanrı'dan bir işaret bekliyor." },
      { ad: "Yeni Ahit", orijinal: "Le Tout Nouveau Testament", kim: "Jaco Van Dormael", yil: 2015, kapak: "https://upload.wikimedia.org/wikipedia/en/e/e7/The_Brand_New_Testament_poster.png", not: "Tanrı Brüksel'de yaşıyor ve çekilmez biri. Kızı herkese ölüm tarihini mesajla yolluyor." },
    ],
    sarki: [
      { ad: "One of Us", kim: "Joan Osborne", yil: 1995 },
      { ad: "Personal Jesus", kim: "Depeche Mode", yil: 1989 },
      { ad: "God Only Knows", kim: "The Beach Boys", yil: 1966 },
      { ad: "Hallelujah", kim: "Leonard Cohen", yil: 1984 },
      { ad: "My Sweet Lord", kim: "George Harrison", yil: 1970 },
    ],
    oyun: [
      { ad: "Journey", kim: "thatgamecompany", yil: 2012, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/638230/library_600x900.jpg", not: "Çölde uzaktaki bir dağa doğru yürüyorsun. Konuşma yok, sadece yolculuk." },
      { ad: "Hades", kim: "Supergiant Games", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/library_600x900.jpg", not: "Ölüler tanrısının oğlu yeraltından kaçmaya çalışıyor, Olimpos tanrıları da ona yardım ediyor." },
    ],
  },

  deprem: {
    kitap: [
      { ad: "Şili'de Deprem", orijinal: "Das Erdbeben in Chili", kim: "Heinrich von Kleist", yil: 1807, kapak: "https://covers.openlibrary.org/b/id/13737769-M.jpg", not: "İdam edilmek üzere olan iki sevgiliyi bir deprem kurtarıyor." },
      { ad: "Tanrı'nın Bütün Çocukları Dans Eder", orijinal: "Kami no kodomotachi wa mina odoru", kim: "Haruki Murakami", yil: 2000, not: "1995 Kobe depreminden sonra hayatı sarsılan insanların öyküleri." },
      { ad: "The Earthquake Bird", kim: "Susanna Jones", yil: 2001, kapak: "https://covers.openlibrary.org/b/id/691931-M.jpg", not: "Tokyo'da yaşayan bir İngiliz kadın, sık sık sallanan bir şehirde bir cinayetle suçlanıyor." },
      { ad: "Candide", kim: "Voltaire", yil: 1759, kapak: "https://covers.openlibrary.org/b/id/13124134-M.jpg", not: "İyimser Candide, 1755 Lizbon depreminin ortasına düşüyor." },
      { ad: "The Great Quake", kim: "Henry Fountain", yil: 2017, not: "1964'te Alaska'yı vuran 9,2 büyüklüğündeki deprem ve onu çözen jeolog." },
    ],
    film: [
      { ad: "Aftershock", orijinal: "Tangshan dadizhen", kim: "Feng Xiaogang", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/3NOlToQwBfecoTXtYzQmxwM4ID7.jpg", not: "1976 Tangshan depreminde enkaz altında kalan ikizlerden yalnız birini kurtarabilen bir anne." },
      { ad: "Concrete Utopia", kim: "Um Tae-hwa", yil: 2023, kapak: "https://image.tmdb.org/t/p/w185/4l68KHxnPSow8MvnGUpjqLzJtLJ.jpg", not: "Büyük bir depremden sonra Seul'de ayakta kalan tek apartmanın sakinleri." },
      { ad: "San Andreas", kim: "Brad Peyton", yil: 2015, kapak: "https://image.tmdb.org/t/p/w185/2Gfjn962aaFSD6eST6QU3oLDZTo.jpg", not: "Kaliforniya'yı yerle bir eden bir depremin ortasında kızını arayan bir kurtarma pilotu." },
      { ad: "Suzume", orijinal: "Suzume no Tojimari", kim: "Makoto Shinkai", yil: 2022, kapak: "https://upload.wikimedia.org/wikipedia/en/7/7f/Suzume_no_Tojimari_poster.jpg", not: "Bir kız, açık kalırsa depreme yol açan kapıları kapatarak Japonya'yı dolaşıyor." },
      { ad: "Earthquake", kim: "Mark Robson", yil: 1974, kapak: "https://upload.wikimedia.org/wikipedia/en/7/78/Earthquake_movie.jpg", not: "Büyük bir deprem Los Angeles'ı yıkıyor." },
    ],
    sarki: [
      { ad: "I Feel the Earth Move", kim: "Carole King", yil: 1971 },
      { ad: "Whole Lotta Shakin' Goin' On", kim: "Jerry Lee Lewis", yil: 1957 },
      { ad: "Earthquake", kim: "Labrinth", yil: 2011 },
      { ad: "San Andreas Fault", kim: "Natalie Merchant", yil: 1995 },
      { ad: "EARFQUAKE", kim: "Tyler, the Creator", yil: 2019 },
    ],
    oyun: [
      { ad: "Disaster Report 4: Summer Memories", kim: "Granzella", yil: 2018, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1060210/library_600x900.jpg", not: "Büyük bir depremden sonra yıkılmış bir şehirde hayatta kalmaya çalışıyorsun." },
      { ad: "INFRA", kim: "Loiste Interactive", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/251110/library_600x900.jpg", not: "Çökmek üzere olan köprüleri, barajları ve tünelleri inceleyen bir mühendissin." },
    ],
  },

  uzayli: {
    kitap: [
      { ad: "Dünyalar Savaşı", orijinal: "The War of the Worlds", kim: "H. G. Wells", yil: 1898, kapak: "https://covers.openlibrary.org/b/id/36314-M.jpg", not: "Marslılar İngiltere'ye iniyor." },
      { ad: "Çocukluğun Sonu", orijinal: "Childhood's End", kim: "Arthur C. Clarke", yil: 1953, kapak: "https://covers.openlibrary.org/b/id/210200-M.jpg", not: "Dünyanın üstünde beliren uzaylılar insanlara barış getiriyor, ama bir bedeli var." },
      { ad: "Üç Cisim Problemi", orijinal: "Sān tǐ", kim: "Liu Cixin", yil: 2008, kapak: "https://covers.openlibrary.org/b/id/15282926-M.jpg", not: "Uzaydan gelen bir mesaja cevap veren bir Çinli bilim kadını." },
      { ad: "Otostopçunun Galaksi Rehberi", orijinal: "The Hitchhiker's Guide to the Galaxy", kim: "Douglas Adams", yil: 1979, kapak: "https://covers.openlibrary.org/b/id/12986869-M.jpg", not: "Dünya yıkılırken Arthur'u, uzaylı olduğu ortaya çıkan arkadaşı kurtarıyor." },
      { ad: "Mesaj", orijinal: "Contact", kim: "Carl Sagan", yil: 1985, kapak: "https://covers.openlibrary.org/b/id/4143957-M.jpg", not: "Bir gökbilimci, başka bir uygarlıktan gelen ilk sinyali yakalıyor." },
    ],
    film: [
      { ad: "Alien", kim: "Ridley Scott", yil: 1979, kapak: "https://image.tmdb.org/t/p/w185/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg", not: "Bir uzay gemisine girmiş tek bir yaratık ve kaçacak yeri olmayan mürettebat." },
      { ad: "Geliş", orijinal: "Arrival", kim: "Denis Villeneuve", yil: 2016, kapak: "https://image.tmdb.org/t/p/w185/pEzNVQfdzYDzVK0XqxERIw2x2se.jpg", not: "Bir dilbilimci, Dünya'ya inen uzaylıların dilini çözmeye çalışıyor." },
      { ad: "E.T.", orijinal: "E.T. the Extra-Terrestrial", kim: "Steven Spielberg", yil: 1982, kapak: "https://image.tmdb.org/t/p/w185/an0nD6uq6byfxXCfk6lQBzdL2J1.jpg", not: "Dünya'da unutulan küçük bir uzaylı ve onu saklayan bir çocuk." },
      { ad: "Yasak Bölge 9", orijinal: "District 9", kim: "Neill Blomkamp", yil: 2009, kapak: "https://upload.wikimedia.org/wikipedia/en/d/d7/District_nine_ver2.jpg", not: "Johannesburg'da uzaylılar gecekondulara kapatılmış. Onları tahliye eden memur değişmeye başlıyor." },
      { ad: "Şey", orijinal: "The Thing", kim: "John Carpenter", yil: 1982, kapak: "https://upload.wikimedia.org/wikipedia/en/e/e3/The_Thing_%281982_film%29.png", not: "Antarktika'daki bir üste, her canlının kılığına girebilen bir yaratık. Kimse kimseye güvenemiyor." },
    ],
    sarki: [
      { ad: "Calling Occupants of Interplanetary Craft", kim: "Klaatu", yil: 1976 },
      { ad: "Planet Claire", kim: "The B-52's", yil: 1979 },
      { ad: "Aliens Exist", kim: "blink-182", yil: 1999 },
      { ad: "Subterranean Homesick Alien", kim: "Radiohead", yil: 1997 },
      { ad: "The Purple People Eater", kim: "Sheb Wooley", yil: 1958 },
    ],
    oyun: [
      { ad: "XCOM: Enemy Unknown", kim: "Firaxis Games", yil: 2012, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/200510/library_600x900.jpg", not: "Dünya'yı istila eden uzaylılara karşı bir savunma örgütünü yönetiyorsun." },
      { ad: "Prey", kim: "Arkane Studios", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/480490/library_600x900.jpg", not: "Uzay istasyonundaki uzaylılar sandalye ya da bardak gibi eşyaların kılığına girebiliyor." },
    ],
  },

  "hayvan-olmak": {
    kitap: [
      { ad: "Dönüşüm", orijinal: "Die Verwandlung", kim: "Franz Kafka", yil: 1915, kapak: "https://covers.openlibrary.org/b/id/12820198-M.jpg", not: "Gregor Samsa bir sabah uyandığında kendini dev bir böceğe dönüşmüş buluyor." },
      { ad: "Lady into Fox", kim: "David Garnett", yil: 1922, kapak: "https://covers.openlibrary.org/b/id/959639-M.jpg", not: "Bir adamın karısı bir yürüyüş sırasında birden tilkiye dönüşüyor." },
      { ad: "Köpek Kalbi", orijinal: "Sobachye serdtse", kim: "Mihail Bulgakov", yil: 1925, kapak: "https://covers.openlibrary.org/b/id/4040630-M.jpg", not: "Bir sokak köpeği ameliyatla insana dönüştürülüyor." },
      { ad: "Cadılar", orijinal: "The Witches", kim: "Roald Dahl", yil: 1983, kapak: "https://covers.openlibrary.org/b/id/12374442-M.jpg", not: "Cadılar bir çocuğu fareye çeviriyor. O da fare olarak onlara karşı koyuyor." },
      { ad: "The Once and Future King", kim: "T. H. White", yil: 1958, kapak: "https://covers.openlibrary.org/b/id/6630521-M.jpg", not: "Merlin, küçük Arthur'u eğitmek için onu balığa, karıncaya ve kaza dönüştürüyor." },
    ],
    film: [
      { ad: "The Lobster", kim: "Yorgos Lanthimos", yil: 2015, kapak: "https://image.tmdb.org/t/p/w185/7Y9ILV1unpW9mLpGcqyGQU72LUy.jpg", not: "45 günde eş bulamayanların istedikleri bir hayvana dönüştürüldüğü bir otel." },
      { ad: "Wolfwalkers", kim: "Tomm Moore ve Ross Stewart", yil: 2020, kapak: "https://image.tmdb.org/t/p/w185/vqGiNbdc2sDwsnivMMYzwAoSSu6.jpg", not: "Uyuduğunda kurda dönüşen bir kız ile bir kurt avcısının kızı." },
      { ad: "Ladyhawke", kim: "Richard Donner", yil: 1985, kapak: "https://image.tmdb.org/t/p/w185/9gbeNp1SibDT8GyURFebNjwMBrV.jpg", not: "Lanetlenmiş iki sevgiliden biri gündüz şahin, öteki gece kurt oluyor." },
      { ad: "Ayı Kardeş", orijinal: "Brother Bear", kim: "Aaron Blaise ve Robert Walker", yil: 2003, kapak: "https://upload.wikimedia.org/wikipedia/en/8/86/Brother_Bear_Poster.png", not: "Bir ayıyı öldüren genç avcı kendisi ayıya dönüşüyor." },
      { ad: "Kırmızı Kanatlar", orijinal: "Kurenai no Buta", kim: "Hayao Miyazaki", yil: 1992, kapak: "https://upload.wikimedia.org/wikipedia/en/f/fc/Porco_Rosso_%28Movie_Poster%29.jpg", not: "Lanetlenip domuza dönüşmüş bir pilot, Adriyatik'te hava korsanlarıyla savaşıyor." },
    ],
    sarki: [
      { ad: "I Wanna Be Your Dog", kim: "The Stooges", yil: 1969 },
      { ad: "Rock Lobster", kim: "The B-52's", yil: 1978 },
      { ad: "Hounds of Love", kim: "Kate Bush", yil: 1985 },
      { ad: "I Am the Walrus", kim: "The Beatles", yil: 1967 },
      { ad: "Animal I Have Become", kim: "Three Days Grace", yil: 2006 },
    ],
    oyun: [
      { ad: "Stray", kim: "BlueTwelve Studio", yil: 2022, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/library_600x900.jpg", not: "Robotların yaşadığı bir şehirde kaybolmuş bir kediyi oynuyorsun." },
      { ad: "Untitled Goose Game", kim: "House House", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/837470/library_600x900.jpg", not: "Bir köyde herkesin huzurunu kaçıran bir kazsın." },
    ],
  },

  ufo: {
    kitap: [
      { ad: "Stalker: Yol Kenarında Piknik", orijinal: "Piknik na obochine", kim: "Arkadi ve Boris Strugatski", yil: 1972, kapak: "https://covers.openlibrary.org/b/id/6752719-M.jpg", not: "Uzaylıların kısa bir ziyaretten sonra geride bıraktığı tuhaf bölgeler." },
      { ad: "Communion", kim: "Whitley Strieber", yil: 1987, kapak: "https://covers.openlibrary.org/b/id/6980276-M.jpg", not: "Yazarın uzaylılar tarafından kaçırıldığını anlattığı ve tartışılan bir anı kitabı." },
      { ad: "Dünyaya Düşen Adam", orijinal: "The Man Who Fell to Earth", kim: "Walter Tevis", yil: 1963, kapak: "https://covers.openlibrary.org/b/id/209597-M.jpg", not: "Kendi gezegenini kurtarmak için Dünya'ya inen bir uzaylı." },
      { ad: "Uçan Daireler", orijinal: "Ein moderner Mythus", kim: "C. G. Jung", yil: 1958, kapak: "https://covers.openlibrary.org/b/id/266853-M.jpg", not: "Jung, UFO görenlerin anlattıklarını ve UFO'lu rüyaları çağımızın bir söylencesi olarak inceliyor." },
      { ad: "The UFO Experience", kim: "J. Allen Hynek", yil: 1972, kapak: "https://covers.openlibrary.org/b/id/813341-M.jpg", not: "ABD Hava Kuvvetleri için UFO raporlarını inceleyen gökbilimcinin kitabı. \"Üçüncü türden yakınlaşma\" sözü buradan." },
    ],
    film: [
      { ad: "Üçüncü Türden Yakınlaşmalar", orijinal: "Close Encounters of the Third Kind", kim: "Steven Spielberg", yil: 1977, kapak: "https://image.tmdb.org/t/p/w185/dTWvLWur0XM7YezSTSoZxZ7gDfM.jpg", not: "Gördüğü bir UFO'dan sonra aklından bir dağın görüntüsünü çıkaramayan bir adam." },
      { ad: "Kurtuluş Günü", orijinal: "Independence Day", kim: "Roland Emmerich", yil: 1996, kapak: "https://image.tmdb.org/t/p/w185/p0BPQGSPoSa8Ml0DAf2mB2kCU0R.jpg", not: "Dünya'nın büyük şehirlerinin üstünde dev uzay gemileri beliriyor." },
      { ad: "Dünyanın Durduğu Gün", orijinal: "The Day the Earth Stood Still", kim: "Robert Wise", yil: 1951, kapak: "https://image.tmdb.org/t/p/w185/eslDNzf0LF1m9GsgUXlmyfTcC6Y.jpg", not: "Washington'a uçan bir daire iniyor ve içinden bir uyarı çıkıyor." },
      { ad: "Nope", kim: "Jordan Peele", yil: 2022, kapak: "https://upload.wikimedia.org/wikipedia/en/e/e6/Nope_%28film%29_poster.jpg", not: "At yetiştiren iki kardeş, çiftliklerinin üstündeki bulutta saklanan şeyi filme çekmeye çalışıyor." },
      { ad: "The Vast of Night", kim: "Andrew Patterson", yil: 2019, kapak: "https://upload.wikimedia.org/wikipedia/en/2/2a/The_Vast_of_Night_poster.jpg", not: "1950'lerde bir gece, küçük bir kasabadaki iki genç telefon hattında tuhaf bir ses duyuyor." },
    ],
    sarki: [
      { ad: "Flying Saucer Rock 'n' Roll", kim: "Billy Lee Riley", yil: 1957 },
      { ad: "Silver Machine", kim: "Hawkwind", yil: 1972 },
      { ad: "Space Truckin'", kim: "Deep Purple", yil: 1972 },
      { ad: "Mothership Connection (Star Child)", kim: "Parliament", yil: 1975 },
      { ad: "It Came Out of the Sky", kim: "Creedence Clearwater Revival", yil: 1969 },
    ],
    oyun: [
      { ad: "Destroy All Humans!", kim: "Black Forest Games", yil: 2020, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/803330/library_600x900.jpg", not: "1950'lerin Amerika'sına uçan dairesiyle inen bir uzaylıyı oynuyorsun." },
      { ad: "X-COM: UFO Defense", kim: "MicroProse", yil: 1994, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/7760/library_600x900.jpg", not: "Dünyaya gelen UFO'ları düşürüp enkazlarını araştıran bir örgütü yönetiyorsun." },
    ],
  },

  "nesne-olmak": {
    kitap: [
      { ad: "Vejetaryen", orijinal: "Chaesikjuuija", kim: "Han Kang", yil: 2007, not: "Et yemeyi bırakan bir kadın, giderek bir ağaca dönüşmek istiyor." },
      { ad: "Pinokyo", orijinal: "Le avventure di Pinocchio", kim: "Carlo Collodi", yil: 1883, kapak: "https://covers.openlibrary.org/b/id/8597022-M.jpg", not: "Bir odun parçasından oyulan ve gerçek bir çocuk olmak isteyen kukla." },
      { ad: "The Velveteen Rabbit", kim: "Margery Williams", yil: 1922, kapak: "https://covers.openlibrary.org/b/id/11738076-M.jpg", not: "Bir çocuğun sevgisiyle gerçek olmak isteyen kadife bir oyuncak tavşan." },
      { ad: "Cömert Ağaç", orijinal: "The Giving Tree", kim: "Shel Silverstein", yil: 1964, kapak: "https://covers.openlibrary.org/b/id/655727-M.jpg", not: "Bir ağaç, sevdiği çocuğa geriye kütüğü kalana kadar her şeyini veriyor." },
      { ad: "Kurşun Asker", orijinal: "Den standhaftige Tinsoldat", kim: "Hans Christian Andersen", yil: 1838, kapak: "https://covers.openlibrary.org/b/id/10809640-M.jpg", not: "Tek bacaklı bir oyuncak asker, kâğıttan bir balerine âşık oluyor." },
    ],
    film: [
      { ad: "Oyuncak Hikayesi", orijinal: "Toy Story", kim: "John Lasseter", yil: 1995, kapak: "https://image.tmdb.org/t/p/w185/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg", not: "Oyuncakların, odada kimse yokken canlandığı bir dünya." },
      { ad: "Rubber", kim: "Quentin Dupieux", yil: 2010, kapak: "https://image.tmdb.org/t/p/w185/mWgCORI5IC5vOvB2cDVQe0YNtXZ.jpg", not: "Çölde canlanan bir araba lastiği." },
      { ad: "Her Şey Her Yerde Aynı Anda", orijinal: "Everything Everywhere All at Once", kim: "Daniel Kwan ve Daniel Scheinert", yil: 2022, kapak: "https://image.tmdb.org/t/p/w185/u68AjlvlutfEIcpmbYpKcdi09ut.jpg", not: "Bir sahnede anne ve kızı, hayatın hiç başlamadığı bir evrende iki taş olarak konuşuyor." },
      { ad: "Güzel ve Çirkin", orijinal: "Beauty and the Beast", kim: "Gary Trousdale ve Kirk Wise", yil: 1991, kapak: "https://upload.wikimedia.org/wikipedia/en/5/5e/Beauty_and_the_Beast_%281991_film%29_poster.jpg", not: "Şatodaki hizmetçiler bir lanetle şamdana, saate ve çaydanlığa dönüşmüş." },
      { ad: "The Brave Little Toaster", kim: "Jerry Rees", yil: 1987, kapak: "https://upload.wikimedia.org/wikipedia/en/0/05/Brave_Little_Toaster_poster.jpg", not: "Bir ekmek kızartma makinesi ve arkadaşları, sahiplerini bulmak için evden çıkıyor." },
    ],
    sarki: [
      { ad: "I Am a Rock", kim: "Simon & Garfunkel", yil: 1965 },
      { ad: "Wooden Heart", kim: "Elvis Presley", yil: 1960 },
      { ad: "Living Doll", kim: "Cliff Richard", yil: 1959 },
      { ad: "Barbie Girl", kim: "Aqua", yil: 1997 },
      { ad: "The Robots", kim: "Kraftwerk", yil: 1978 },
    ],
    oyun: [
      { ad: "I Am Bread", kim: "Bossa Studios", yil: 2015, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/327890/library_600x900.jpg", not: "Bir dilim ekmeksin ve kızarmak için mutfağın öbür ucundaki tost makinesine gitmen gerekiyor." },
      { ad: "Everything", kim: "David OReilly", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582270/library_600x900.jpg", not: "Bir atomdan bir galaksiye kadar gördüğün her şey olabiliyorsun." },
    ],
  },

  "kotu-guc": {
    kitap: [
      { ad: "Faust", kim: "Johann Wolfgang von Goethe", yil: 1808, kapak: "https://covers.openlibrary.org/b/id/6499459-M.jpg", not: "Bilgi için ruhunu şeytan Mephisto'ya satan bir bilgin." },
      { ad: "Usta ile Margarita", orijinal: "Master i Margarita", kim: "Mihail Bulgakov", yil: 1967, kapak: "https://covers.openlibrary.org/b/id/15013644-M.jpg", not: "Şeytan ve maiyeti 1930'ların Moskova'sına geliyor." },
      { ad: "The Exorcist", kim: "William Peter Blatty", yil: 1971, kapak: "https://covers.openlibrary.org/b/id/12715730-M.jpg", not: "İçine bir iblis girdiğine inanılan on iki yaşında bir kız." },
      { ad: "Rosemary'nin Bebeği", orijinal: "Rosemary's Baby", kim: "Ira Levin", yil: 1967, kapak: "https://covers.openlibrary.org/b/id/15360099-M.jpg", not: "Hamile bir kadın, komşularının bebeği için kötü bir planı olduğundan şüpheleniyor." },
      { ad: "The Screwtape Letters", kim: "C. S. Lewis", yil: 1942, kapak: "https://covers.openlibrary.org/b/id/9779-M.jpg", not: "Kıdemli bir şeytan, acemi yeğenine bir insanı yoldan çıkarmayı mektuplarla öğretiyor." },
    ],
    film: [
      { ad: "Ayin", orijinal: "Hereditary", kim: "Ari Aster", yil: 2018, kapak: "https://image.tmdb.org/t/p/w185/4GFPuL14eXi66V96xBWY73Y9PfR.jpg", not: "Büyükannenin ölümünden sonra bir aileye musallat olan karanlık bir şey." },
      { ad: "Häxan", kim: "Benjamin Christensen", yil: 1922, kapak: "https://image.tmdb.org/t/p/w185/3LtaPLlwlA5HX2FjqAb8lsaBI8P.jpg", not: "Orta Çağ'daki şeytan ve cadı inançlarını canlandıran sessiz bir belgesel." },
      { ad: "Night of the Demon", kim: "Jacques Tourneur", yil: 1957, kapak: "https://image.tmdb.org/t/p/w185/uy3wfu0fXi72R5AypMmV22wS1UN.jpg", not: "Bir şüpheci, üstüne gönderilen bir iblise inanmamaya çalışıyor." },
      { ad: "Baskın: Karabasan", kim: "Can Evrenol", yil: 2015, kapak: "https://upload.wikimedia.org/wikipedia/en/e/ec/Baskin_%28film%29.jpg", not: "Gece nöbetindeki polisler, terk edilmiş bir karakolda cehenneme inen bir kapı buluyor." },
      { ad: "Cadı", orijinal: "The Witch", kim: "Robert Eggers", yil: 2015, kapak: "https://upload.wikimedia.org/wikipedia/en/b/bf/The_Witch_poster.png", not: "1630'larda ormanın kıyısındaki bir aile, içlerinden birinin cadı olduğuna inanmaya başlıyor." },
    ],
    sarki: [
      { ad: "Sympathy for the Devil", kim: "The Rolling Stones", yil: 1968 },
      { ad: "The Devil Went Down to Georgia", kim: "The Charlie Daniels Band", yil: 1979 },
      { ad: "Black Sabbath", kim: "Black Sabbath", yil: 1970 },
      { ad: "Me and the Devil Blues", kim: "Robert Johnson", yil: 1938 },
      { ad: "The Number of the Beast", kim: "Iron Maiden", yil: 1982 },
    ],
    oyun: [
      { ad: "Doom", kim: "id Software", yil: 2016, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/379720/library_600x900.jpg", not: "Mars'taki bir üsse açılan cehennem kapısından gelen iblislerle savaşıyorsun." },
      { ad: "Cuphead", kim: "Studio MDHR Entertainment", yil: 2017, kapak: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/268910/library_600x900.jpg", not: "Şeytanla oynadığı kumarı kaybeden iki kardeş, borçlarını ödemek için onun işini görüyor." },
    ],
  },
};
