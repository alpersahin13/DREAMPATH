// Dreamscape: yazılan rüyadan bir resim çizdirir.
// Resmi Pollinations.ai'nin ücretsiz, anahtarsız görsel servisi çiziyor (bir yapay zekâ
// modeli). Bu servis Türkçe metni anlamadığı için rüya metni gönderilmiyor. Rüyadaki
// temalar, tanıdık kelimeler ve olaylar buradaki tablolarla İngilizce bir tarife çevriliyor,
// servise sadece bu tarif gidiyor. Tarif sayfada "Çizime giden tarif" altında görünüyor.
//
// Bu dosya sayfada dil.js, temalar.js, eslestir.js, eslestir-en.js ve veri.js'ten SONRA
// yüklenmeli: D(), TEMALAR, eslestir(), ruyaEslestir(), kelimelereAyir(), ingilizceKelimeler()
// ve DUYGULAR orada tanımlı.

// Tarz tarifte iki yerde geçiyor: en başta, sahneyle aynı cümlede ("Graphite pencil sketch, …,
// of a dream: …") ve sonda ayrıntılarıyla. Ücretsiz model tarifin başına en çok bakıyor: tarz
// ayrı bir cümleyken sahnenin uzun anlatımı onu bastırıyordu, dört tarzda da hemen hemen aynı
// fotoğraf gibi resim çıkıyordu. Başlangıç sözleri aynı rüyayla tek tek denenerek seçildi.
//   bas : tarifin ilk sözü, "of a dream" ile sahneye bağlanır
//   son : tarzın ayrıntıları ve tarza uymayan şeyler ("not a photo")
//   renksiz: renk istenmez, tek renkli tarz
const DREAMSCAPE_STILLERI = [
  { id: "suluboya", ad: D("Suluboya", "Watercolour"),
    bas: "Loose watercolor painting, soft wet washes and paint bleeding on textured white paper",
    son: "Watercolor on textured cold-press paper: soft transparent washes, wet-on-wet blooms, pigment bleeding at the edges, white paper showing through, faint pencil underdrawing, unfinished edges. Traditional watercolor, not a photo, not 3D, not digital art." },
  { id: "kursun-kalem", ad: D("Kurşun kalem eskizi", "Pencil sketch"), renksiz: true,
    bas: "Graphite pencil sketch, black and white hand drawing on white sketchbook paper",
    son: "Black and white graphite drawing on sketchbook paper: hand-drawn pencil lines, cross-hatching for shadows, smudges, construction lines, grey tones only. Monochrome, no color at all, not a photo, not a painting." },
  { id: "surrealist", ad: D("Sürrealist yağlı boya", "Surrealist oil painting"),
    bas: "Surrealist oil painting in the style of Salvador Dalí and René Magritte",
    son: "Oil on canvas: thick visible brushstrokes, a vast empty plain under a strange sky, long hard shadows, melting and floating impossible objects, uncanny scale, painted canvas texture. Not a photo, not 3D." },
  { id: "minimal", ad: D("Minimal çizgi illüstrasyonu", "Minimal line drawing"), renksiz: true,
    bas: "Minimalist flat vector line art, a few clean bold black outlines, coloring book page, plain white background",
    son: "Only black outlines on white: very few details, simple flat shapes, lots of empty white space. No shading, no fill, no texture, no color, no gradients, not a photograph." },
];

// Her temanın resimde nasıl görüneceği. Anahtarlar js/temalar.js'deki id'ler.
const TEMA_SAHNELERI = {
  kovalanmak: "being chased through dark streets by a shadowy figure",
  cinsel: "two lovers embracing in soft warm light",
  dusmek: "a person falling through an endless sky",
  okul: "an old school classroom with wooden desks and a blackboard",
  "gec-kalmak": "a train pulling away from the platform while a clock shows it is too late",
  "dusmenin-esigi": "a person standing on the very edge of a cliff, about to fall",
  "yasayan-olu": "a funeral with white flowers for a loved one",
  "tekrar-denemek": "endless repeating stairs and doors, trying again and again",
  ucmak: "a person flying above a city at night",
  "varlik-hissetmek": "a dark room with an unseen presence hiding in the shadows",
  sinav: "an exam paper on a desk under a harsh lamp",
  saldiri: "a person defending themselves from a shadowy attacker",
  "donup-kalmak": "a person frozen in place, unable to move or scream",
  "olu-canli": "a grandparent who passed away, alive again and sitting in a garden",
  "cocuk-olmak": "becoming a small child again in a childhood home",
  oldurulmek: "a looming killer's shadow on a corridor wall",
  yuzmek: "swimming in deep clear blue water",
  bocekler: "insects and spiders crawling everywhere",
  ciplak: "a person standing exposed and embarrassed before a staring crowd",
  "uygunsuz-giyinmek": "a person in pajamas at a formal event",
  "yeni-oda": "a hidden room found behind a secret door inside a house",
  "arac-kontrol": "a car skidding out of control on a wet road",
  yemek: "a lavish feast on a long table",
  yangin: "a house engulfed in flames at night",
  "uyku-felci": "a person lying paralyzed in bed with a dark figure at the bedside",
  "para-bulmak": "a pile of glittering coins found on the ground",
  "buyulu-guc": "glowing magic streaming from a person's hands",
  "ustun-zeka": "a mind filled with glowing equations and symbols",
  "birini-oldurmek": "a guilty figure standing over a fallen silhouette",
  "nefes-alamamak": "a person struggling to breathe, bubbles rising",
  "kilitli-kalmak": "a person trapped in a locked cell with a small barred window",
  "kendini-olu": "a person watching their own funeral from above",
  "yakin-yuz": "a strange face looming extremely close",
  yilanlar: "a large snake coiled on the floor",
  "bagli-kalmak": "hands bound with rope and chains",
  deliler: "a surreal asylum corridor with wandering strange figures",
  tuvalet: "searching for a toilet in an endless maze of restrooms",
  dis: "teeth crumbling and falling out of a mouth",
  kasirga: "a tornado tearing across fields under a stormy sky",
  sinema: "sitting alone in an old movie theater facing a glowing screen",
  "yari-hayvan": "a half-human, half-animal creature",
  ayna: "a reflection in a mirror that looks back differently",
  "vahsi-hayvan": "a lion and wolves in a dark forest",
  "ucak-dusmesi": "an airplane falling from the sky trailing smoke",
  sel: "a giant tidal wave flooding a city",
  melek: "an angel with luminous wings",
  "baska-gezegen": "standing on an alien planet under two moons",
  "karsi-cins": "a person meeting an opposite-sex version of themselves in a mirror",
  tanri: "a divine light breaking through the clouds",
  deprem: "an earthquake splitting the ground as buildings collapse",
  uzayli: "strange extraterrestrial beings",
  "hayvan-olmak": "a person turning into a bird",
  ufo: "a glowing flying saucer hovering in the night sky",
  kurtaj: "an empty hospital room in pale light",
  "nesne-olmak": "a person turning into a tree",
  "kotu-guc": "a dark demonic presence looming in smoke",
};

// Rüyada sık geçen yerler, nesneler, canlılar: [İngilizcesi, Türkçe kökler, İngilizce kökler].
// Kök kelimenin başıyla eşleşir. "=" ile başlayan kökler sadece kelimenin tam kendisiyle
// eşleşir, çünkü kısa kökler başka kelimeleri de yakalardı: "ev" → "evet", "oda" → "odak",
// "kar" → "kardeş", "ay" → "ayna", "kurt" → "kurtar"; "plane" → "planet", "car" → "card".
// "~" ile başlayan kökler kelimenin kendisiyle ve isim ekleriyle eşleşir: "~masa" "masada",
// "masamın", "masalarda" kelimelerini yakalar, "masal"ı yakalamaz. İngilizcede "~" çoğul ekidir.
const DREAMSCAPE_SOZLUK = [
  ["a house", ["~ev"], ["house", "=home"]],
  ["a room", ["=oda", "odada", "odaya", "odadan", "odam", "odanın", "odası"], ["=room", "=rooms"]],
  ["a school", ["okul"], ["school"]],
  ["a building", ["bina"], ["building"]],
  ["a roof", ["=çatı", "çatıda", "çatıya", "çatıdan", "çatının", "çatısı"], ["=roof", "rooftop"]],
  ["a wall", ["duvar"], ["=wall", "=walls"]],
  ["a ceiling", ["tavan"], ["ceiling"]],
  ["a bed", ["yatak", "yatağ"], ["=bed"]],
  ["the sea", ["deniz"], ["=sea", "=seas", "seaside"]],
  ["the ocean", ["okyanus"], ["ocean"]],
  ["a forest", ["orman"], ["forest", "=woods"]],
  ["mountains", ["=dağ", "=dağa", "=dağda", "=dağın", "dağlar", "dağdan"], ["mountain"]],
  ["a city", ["şehir", "şehr"], ["=city", "cities"]],
  ["a street", ["sokak", "sokağ"], ["street"]],
  ["a road", ["=yol", "yolda", "yolun", "=yola", "yoldan"], ["=road", "=roads"]],
  ["a car", ["araba"], ["=car", "=cars"]],
  ["a train", ["tren"], ["=train", "=trains"]],
  ["an airplane", ["uçak", "uçağ"], ["=plane", "=planes", "airplane", "aeroplane"]],
  ["a bus", ["otobüs"], ["=bus", "buses"]],
  ["a ship", ["gemi"], ["=ship", "=ships"]],
  ["a small boat", ["tekne", "kayık", "=sandal"], ["=boat", "=boats", "canoe", "rowboat"]],
  ["a bridge", ["köprü"], ["bridge"]],
  ["a river", ["nehir", "nehr", "ırmak"], ["river"]],
  ["a lake", ["=göl", "gölde", "=göle", "gölün"], ["=lake", "=lakes"]],
  ["an island", ["=ada", "adada", "adaya"], ["island"]],
  ["a beach", ["sahil", "kumsal"], ["beach", "=shore"]],
  ["a desert", ["çöl"], ["=desert", "=deserts"]],
  ["a cave", ["mağara"], ["=cave", "=caves", "cavern"]],
  ["a castle", ["kale", "şato"], ["castle"]],
  ["a tower", ["kule"], ["tower"]],
  ["ruins", ["harabe", "yıkıntı"], ["ruin"]],
  ["a garden", ["bahçe"], ["garden"]],
  ["a tree", ["ağaç", "ağac"], ["=tree", "=trees"]],
  ["flowers", ["çiçek"], ["flower"]],
  ["rain", ["yağmur"], ["=rain", "raining", "rained"]],
  ["snow", ["=kar", "karlar", "=karda", "=karla"], ["=snow", "snowing", "snowy"]],
  ["clouds", ["bulut"], ["cloud"]],
  ["a rainbow", ["gökkuşağ"], ["rainbow"]],
  ["the sky", ["gökyüz"], ["=sky", "=skies"]],
  ["the sun", ["güneş"], ["=sun", "sunlight", "sunny"]],
  ["the moon", ["=ay", "=aya", "=ayda", "dolunay"], ["=moon", "moonlight"]],
  ["stars", ["yıldız"], ["=star", "=stars", "starry"]],
  ["night", ["gece"], ["=night", "=nights", "nighttime"]],
  ["darkness", ["karanlık"], ["=dark", "darkness"]],
  ["light", ["ışık"], ["=light", "=lights"]],
  ["fire", ["ateş"], ["=fire", "=fires", "flames"]],
  ["water", ["=su", "suyun", "=suya", "=suda", "sular"], ["water"]],
  ["ice", ["=buz", "buzlar"], ["=ice", "=icy"]],
  ["a door", ["~kapı"], ["=door", "=doors", "doorway"]],
  ["a window", ["pencere", "~cam"], ["window"]],
  ["stairs", ["merdiven"], ["stair"]],
  ["a corridor", ["koridor"], ["corridor", "hallway"]],
  ["an elevator", ["asansör"], ["elevator", "=lift"]],
  ["a hospital", ["hastane"], ["hospital"]],
  ["a library", ["kütüphane"], ["library"]],
  ["a hotel", ["otel"], ["hotel"]],
  ["a station", ["istasyon"], ["station"]],
  ["an airport", ["havaalan", "havalimanı"], ["airport"]],
  ["a labyrinth", ["labirent"], ["labyrinth", "=maze"]],
  ["a graveyard", ["mezarlık"], ["graveyard", "cemetery"]],
  ["a wedding", ["düğün", "gelinlik"], ["wedding"]],
  ["a party", ["parti", "eğlen", "kutla", "=balo", "baloda", "baloya", "mezuniyet", "festival"], ["=party", "=parties", "partying", "celebrat", "=prom", "festival"]],
  ["music", ["müzik"], ["music"]],
  ["dancing", ["dans"], ["danc"]],
  ["a book", ["kitap"], ["=book", "=books"]],
  ["a phone", ["telefon"], ["phone"]],
  ["a mirror", ["ayna"], ["mirror"]],
  ["a clock", ["saat"], ["=clock", "=clocks"]],
  ["a key", ["anahtar"], ["=key", "=keys"]],
  ["a mask", ["maske"], ["=mask", "=masks"]],
  ["toys", ["oyuncak"], ["=toy", "=toys"]],
  ["balloons", ["balon"], ["balloon"]],
  ["a candle", ["=mum", "mumlar"], ["candle"]],
  ["a ghost", ["hayalet"], ["ghost"]],
  ["wings", ["kanat"], ["=wing", "=wings"]],
  ["blood", ["=kan", "=kana", "=kanı", "kanlı", "kanlar"], ["blood"]],
  ["gold", ["=altın", "altınlar"], ["=gold", "golden"]],
  ["a cat", ["kedi"], ["=cat", "=cats", "kitten"]],
  ["a dog", ["köpek", "köpeğ"], ["=dog", "=dogs", "puppy"]],
  ["a horse", ["=at", "=atı", "atlar"], ["horse"]],
  ["birds", ["~kuş"], ["=bird", "=birds"]],
  ["fish", ["balık"], ["=fish", "fishes"]],
  ["a wolf", ["=kurt", "kurtlar", "kurdu", "=kurda"], ["=wolf", "wolves"]],
  ["a grandmother", ["babaanne", "anneanne", "=nine", "ninem"], ["grandmother", "grandma", "granny"]],
  ["a grandfather", ["~dede"], ["grandfather", "grandpa"]],
  ["a mother", ["anne"], ["mother", "=mom", "=mum"]],
  ["a father", ["baba"], ["father", "=dad"]],
  ["a sibling", ["kardeş"], ["brother", "sister", "sibling"]],
  ["a baby", ["bebek", "bebeğ"], ["=baby", "babies"]],
  ["a child", ["çocuk", "çocuğ"], ["=child", "children", "=kid", "=kids"]],
  ["a friend", ["arkadaş"], ["friend"]],
  ["a teacher", ["öğretmen"], ["teacher"]],
  ["a crowd", ["kalabalık"], ["crowd"]],
  ["a stranger", ["yabancı"], ["stranger"]],
  ["an old person", ["yaşlı"], ["=elderly"]],
  ["a man", ["adam"], ["=man", "=men", "=guy"]],
  ["a woman", ["kadın"], ["woman", "women"]],
  ["the police", ["polis"], ["police", "=cop", "=cops"]],
  ["soldiers", ["asker"], ["soldier"]],
  ["a doctor", ["doktor"], ["doctor"]],
  ["a king", ["kral"], ["=king", "=kings"]],
  // Ev ve eşyalar
  ["a kitchen", ["mutfak", "mutfağ"], ["kitchen"]],
  ["a bathroom", ["banyo"], ["bathroom"]],
  ["a living room", ["salon"], []],
  ["a balcony", ["balkon"], ["balcon"]],
  ["an apartment building", ["apartman"], ["apartment"]],
  ["a table", ["~masa"], ["~table", "~desk"]],
  ["a chair", ["sandalye"], ["~chair"]],
  ["a sofa", ["koltuk", "koltuğ", "kanepe"], ["~sofa", "~couch"]],
  ["a pillow", ["yastık", "yastığ"], ["pillow"]],
  ["a blanket", ["battaniye", "yorgan"], ["blanket"]],
  ["a carpet", ["~halı"], ["carpet"]],
  ["a wardrobe", ["dolap", "dolab"], ["wardrobe", "closet"]],
  ["a fridge", ["buzdolab"], ["fridge", "refrigerator"]],
  ["a lamp", ["lamba"], ["~lamp"]],
  ["a television", ["televizyon"], ["television", "=tv"]],
  ["a curtain", ["~perde"], ["curtain"]],
  ["a glass", ["bardak", "bardağ"], ["~cup"]],
  ["a plate", ["~tabak", "tabağ"], ["~plate"]],
  ["a box", ["~kutu"], ["=box", "boxes"]],
  ["a bag", ["~çanta"], ["~bag", "backpack"]],
  ["a suitcase", ["bavul", "valiz"], ["suitcase", "luggage"]],
  ["trash", ["~çöp"], ["trash", "garbage"]],
  ["a basket", ["~sepet"], ["basket"]],
  // Giysi ve takı
  ["shoes", ["ayakkabı"], ["~shoe", "~boot"]],
  ["a dress", ["elbise"], ["=dress", "dresses"]],
  ["clothes", ["gömlek", "gömleğ", "pantolon", "ceket", "~mont", "~etek", "eteğ"], ["clothes", "~shirt", "~jacket", "~coat", "trousers"]],
  ["a hat", ["şapka"], ["~hat"]],
  ["glasses", ["gözlük", "gözlüğ"], ["=glasses"]],
  ["a ring on a finger", ["yüzük", "yüzüğ"], ["=ring", "=rings"]],
  ["a necklace", ["kolye"], ["necklace"]],
  // Nesneler
  ["money", ["~para"], ["money"]],
  ["a passport", ["pasaport"], ["passport"]],
  ["a ticket", ["bilet"], ["ticket"]],
  ["a map", ["~harita"], ["~map"]],
  ["a letter", ["mektup", "mektub"], ["~letter"]],
  ["a notebook", ["defter"], ["notebook"]],
  ["a pen", ["~kalem"], ["~pen", "pencil"]],
  ["paper", ["kağıt", "kağıd"], ["~paper"]],
  ["a photograph", ["fotoğraf"], ["~photo", "photograph"]],
  ["a painting", ["~tablo", "=resim", "resimler", "resmim", "resmini"], ["painting", "~picture"]],
  ["a camera", ["~kamera"], ["camera"]],
  ["a computer", ["bilgisayar"], ["computer", "laptop"]],
  ["a robot", ["robot"], ["robot"]],
  ["a machine", ["makine"], ["machine"]],
  ["a gift", ["hediye"], ["~gift"]],
  ["a tent", ["çadır"], ["~tent"]],
  ["a stone", ["~taş"], ["~stone", "~rock"]],
  ["sand", ["~kum"], ["=sand"]],
  ["soil", ["toprak", "toprağ"], ["=soil"]],
  ["mud", ["çamur"], ["=mud", "muddy"]],
  ["a sword", ["kılıç", "kılıc"], ["~sword"]],
  ["a knife", ["bıçak", "bıçağ"], ["knife", "knives"]],
  ["a ball", ["~top"], ["~ball", "football"]],
  ["a game", ["~oyun"], ["~game"]],
  ["a football match", ["futbol", "~maç", "~gol", "stadyum"], ["soccer", "~match", "stadium"]],
  ["a hole in the ground", ["~çukur", "~kuyu"], ["~hole"]],
  ["a secret", ["=sır", "=sırrı", "=sırrını", "=sırrımı", "=sırlar"], ["~secret"]],
  ["medicine", ["ilaç", "ilac", "~iğne"], ["medicine", "~pill"]],
  ["an eerie sound", ["~ses"], ["~voice", "~sound", "~noise"]],
  // Araçlar
  ["a bicycle", ["bisiklet"], ["bicycle", "~bike"]],
  ["a motorcycle", ["motosiklet", "~motor"], ["motorcycle", "motorbike"]],
  ["a truck", ["kamyon"], ["~truck"]],
  ["a taxi", ["~taksi"], ["~taxi", "~cab"]],
  ["a helicopter", ["helikopter"], ["helicopter"]],
  ["an ambulance", ["ambulans"], ["ambulance"]],
  // Yerler
  ["a village", ["~köy", "köylü"], ["village"]],
  ["a park", ["~park"], ["~park"]],
  ["a shop", ["market", "mağaza", "dükkan", "bakkal", "pazarda", "pazara", "alışveriş", "~avm"], ["~shop", "shopping", "~store", "~market", "supermarket", "~mall"]],
  ["a restaurant", ["restoran", "lokanta", "~kafe"], ["restaurant", "~cafe"]],
  ["an office", ["~ofis", "=iş", "işyer", "=işten"], ["~office", "workplace"]],
  ["a mosque", ["~cami"], ["mosque"]],
  ["a church", ["kilise"], ["church"]],
  ["a palace", ["~saray"], ["palace"]],
  ["a tunnel", ["tünel"], ["tunnel"]],
  ["a town square", ["~meydan"], []],
  ["a theatre stage", ["~sahne", "tiyatro"], ["~stage", "~theater", "~theatre"]],
  ["a museum", ["~müze"], ["museum"]],
  ["an amusement park", ["lunapark"], ["carnival", "rollercoaster"]],
  ["a field", ["~tarla", "çiftlik", "çiftliğ", "çayır"], ["~field", "~farm", "meadow"]],
  ["a waterfall", ["şelale"], ["waterfall"]],
  ["a volcano", ["volkan", "yanardağ"], ["volcano"]],
  ["a cliff", ["uçurum"], ["~cliff"]],
  ["wind", ["rüzgar"], ["=wind", "windy"]],
  ["fog", ["~sis", "sisli"], ["=fog", "foggy"]],
  ["leaves", ["yaprak", "yaprağ"], ["=leaf"]],
  ["freezing cold air", ["soğuk", "soğuğ"], ["=cold", "freezing"]],
  ["hot air", ["sıcak", "sıcağ"], ["=hot"]],
  // Hayvanlar
  ["an animal", ["hayvan"], ["animal"]],
  ["a snake", ["yılan"], ["snake"]],
  ["a spider", ["örümcek", "örümceğ"], ["spider"]],
  ["insects", ["böcek", "böceğ", "karınca"], ["insect"]],
  ["a mouse", ["~fare"], ["=mouse", "=mice", "~rat"]],
  ["a chicken", ["tavuk", "tavuğ", "horoz", "civciv"], ["chicken", "rooster"]],
  ["a cow", ["~inek", "ineğ", "~boğa"], ["~cow", "~bull"]],
  ["a sheep", ["~koyun", "~kuzu", "~keçi"], ["=sheep", "~lamb", "~goat"]],
  ["a donkey", ["eşek", "eşeğ"], ["donkey"]],
  ["a rabbit", ["tavşan"], ["rabbit"]],
  ["a frog", ["kurbağa"], ["~frog"]],
  ["a turtle", ["kaplumbağa"], ["turtle"]],
  ["a monkey", ["maymun"], ["monkey"]],
  ["an elephant", ["=fil", "=filler", "=fili"], ["elephant"]],
  ["a lion", ["aslan"], ["~lion"]],
  ["a bear", ["=ayı", "ayılar", "ayıyı", "ayının"], ["~bear"]],
  ["a fox", ["~tilki"], ["=fox", "foxes"]],
  ["a dragon", ["ejderha"], ["dragon"]],
  ["a dinosaur", ["dinozor"], ["dinosaur"]],
  ["an eagle", ["kartal"], ["eagle"]],
  ["crows", ["~karga"], ["~crow"]],
  ["an owl", ["baykuş"], ["~owl"]],
  ["bats", ["~yarasa"], ["~bat"]],
  ["a butterfly", ["kelebek", "kelebeğ"], ["butterfl"]],
  // İnsanlar ve yaratıklar
  ["a lover", ["sevgili", "=eşim", "=eşimi", "=eşime", "=eşimle", "=eşimin", "kocam", "karıml"], ["lover", "boyfriend", "girlfriend", "husband", "=wife"]],
  ["a girl", ["~kız"], ["~girl", "daughter"]],
  ["a boy", ["oğlan", "oğlum", "=oğlu"], ["~boy", "=son", "=sons"]],
  ["a relative", ["kuzen", "teyze", "halam", "amca", "~dayı", "yenge", "torun"], ["cousin", "~aunt", "~uncle"]],
  ["an elder sibling", ["~abla", "~abi", "ağabey"], []],
  ["a neighbour", ["komşu"], ["neighbour", "neighbor"]],
  ["a boss in a suit", ["patron", "müdür"], ["~boss"]],
  ["students", ["öğrenci"], ["~student"]],
  ["a thief", ["hırsız"], ["thief", "thieves"]],
  ["a nurse", ["hemşire"], ["~nurse"]],
  ["a witch", ["~cadı"], ["~witch", "witches"]],
  ["a princess", ["prenses", "kraliçe"], ["princess", "~queen"]],
  ["a clown", ["palyaço"], ["~clown"]],
  ["a giant", ["=dev", "=devler", "=devin"], ["~giant"]],
  ["a monster", ["canavar", "yaratık", "yaratığ"], ["monster", "creature"]],
  ["a zombie", ["zombi"], ["zombie"]],
  ["a vampire", ["vampir"], ["vampire"]],
  ["a skeleton", ["iskelet"], ["skeleton"]],
  ["a dead body", ["~ceset", "cesed", "~ölü"], ["corpse"]],
  ["a shadow", ["=gölge", "gölgeler", "=gölgeyi", "=gölgenin"], ["~shadow"]],
  ["a crowd of people", ["insanlar"], ["=people"]],
  ["a person ill in bed", ["~hasta", "hastalan"], ["=sick", "=ill"]],
  ["a pregnant woman", ["hamile"], ["pregnan"]],
  // Beden
  ["hands", ["~el"], ["~hand"]],
  ["arms", ["~kol"], ["~arm"]],
  ["legs", ["bacak", "bacağ"], ["~leg"]],
  ["bare feet", ["~ayak", "ayağı"], ["=foot", "=feet", "barefoot"]],
  ["fingers", ["parmak", "parmağ"], ["~finger"]],
  ["eyes", ["~göz"], ["~eye"]],
  ["a face", ["~yüz", "=surat", "suratı"], ["~face"]],
  ["hair", ["~saç"], ["=hair"]],
  ["a mouth", ["~ağız", "~ağzı", "=ağzım", "=ağzımda", "=ağzımdan"], ["~mouth"]],
  ["teeth", ["~diş"], ["teeth", "=tooth"]],
  ["a heart", ["~kalp", "~kalb"], ["~heart"]],
  // Yiyecek
  ["bread", ["ekmek", "ekmeğ"], ["=bread"]],
  ["tea", ["~çay"], ["=tea"]],
  ["coffee", ["~kahve"], ["coffee"]],
  ["breakfast", ["kahvaltı"], ["breakfast"]],
  ["fruit", ["meyve", "~elma", "karpuz", "~üzüm"], ["~fruit", "~apple"]],
  ["food", ["yemek", "yemeğ", "~çorba", "~şeker", "yumurta", "~süt"], ["=food", "=meal", "=soup", "candy"]],
];

// Olayların öznesi olabilen canlılar. "Okulda biri ağlıyordu": ağlayan okul değil, "biri".
const DREAMSCAPE_CANLILAR = new Set(["a ghost", "a cat", "a dog", "a horse", "birds", "fish", "a wolf", "a grandmother",
  "a grandfather", "a mother", "a father", "a sibling", "a baby", "a child", "a friend", "a teacher", "a crowd",
  "a stranger", "an old person", "a man", "a woman", "the police", "soldiers", "a doctor", "a king",
  "an animal", "a snake", "a spider", "insects", "a mouse", "a chicken", "a cow", "a sheep", "a donkey", "a rabbit",
  "a frog", "a turtle", "a monkey", "an elephant", "a lion", "a bear", "a fox", "a dragon", "a dinosaur", "an eagle",
  "crows", "an owl", "bats", "a butterfly", "a lover", "a girl", "a boy", "a relative", "an elder sibling",
  "a neighbour", "a boss in a suit", "students", "a thief", "a nurse", "a witch", "a princess", "a clown", "a giant",
  "a monster", "a zombie", "a vampire", "a skeleton", "a crowd of people", "a robot"]);

// Renkler ayrı tutuluyor: tarifte "Colors: red, blue" diye ayrı bir cümle oluyorlar.
const DREAMSCAPE_RENKLER = [
  ["red", ["kırmızı"], ["=red"]],
  ["blue", ["mavi"], ["blue"]],
  ["green", ["yeşil"], ["green"]],
  ["yellow", ["=sarı"], ["yellow"]],
  ["black", ["siyah"], ["black"]],
  ["white", ["beyaz"], ["white"]],
  ["purple", ["=mor"], ["purple"]],
  ["orange", ["turuncu"], ["=orange"]],
  ["pink", ["pembe"], ["pink"]],
  ["grey", ["=gri"], ["=grey", "=gray"]],
  ["brown", ["kahverengi"], ["=brown"]],
];

// Rüyada olan şeyler: fiiller. Resimde en çok bunlar görünmeli; "okul yıkılıyordu" sadece
// "bir okul" değil, "yıkılan bir okul" demek.
//   en    : olayın İngilizcesi, öznenin arkasına eklenir: "a school" + "collapsing into rubble"
//   kisi  : özne rüyayı gören kişiyse ("yıkılıyordum", "I fell"); yoksa en kullanılır
//   canli : sadece canlı bir özneye bağlanır ("ağlıyordu" bir okula bağlanmaz)
//   bos   : cümlede özne yoksa öznenin yerine geçen söz
//   tr/ing: Türkçe ve İngilizce kökler; haric: sayılmayan kelime başları
//   hafif : gündelik hareket ya da his; tarifte büyük olaylardan sonra gelir
//   m     : "Rüyana özel" önerilerdeki etiketi (js/ruyana-ozel.js)
const DREAMSCAPE_OLAYLAR = [
  { m: "yikim", en: "collapsing into rubble", kisi: "collapsing to the ground", bos: "buildings",
    tr: ["yıkıl", "çöktü", "çöküyor", "çökmüş", "çökece", "göçtü", "göçüyor"], ing: ["collaps", "crumbl", "=caved", "caving"] },
  { m: "yangin", en: "on fire, engulfed in flames", kisi: "surrounded by flames", bos: "everything around",
    tr: ["yanıyor", "yandı", "yanmış", "yanmaya", "yanarken", "yanan", "yanıp", "tutuştu", "tutuşmuş"], ing: ["burn", "ablaze"] },
  { m: "batmak", en: "sinking under the water", tr: ["batıyor", "battı", "batmış", "batarken"], ing: ["=sink", "sinking", "=sank", "=sunk"] },
  { m: "sel", en: "flooded with water", tr: ["taştı", "taşmış", "taşıyordu"], ing: ["flooded", "flooding"], haric: ["taşıyordum"] },
  { m: "ucmak", en: "flying through the air", tr: ["uçuyor", "uçtu", "uçmuş", "uçarak", "uçabil", "uçmaya", "uçmak", "uçarken", "uçup", "uçan", "süzül"],
    ing: ["=fly", "flying", "=flew", "=flown", "soar", "hover", "float"] },
  { m: "dusmek", en: "falling from a great height", kisi: "falling through the air",
    tr: ["düşüyor", "düştü", "düşmüş", "düşerken", "düşecek", "düşmek", "düşüp", "düşen"], ing: ["=fell", "=fall", "falling", "=falls", "fallen", "plung", "plummet", "tumbl"] },
  { m: "kovalanmak", en: "being chased", kisi: "being chased by a shadowy figure", canli: true, tr: ["kovalan"], ing: [] },
  { m: "kovalanmak", en: "chasing someone", kisi: "being chased by a shadowy figure", canli: true, bos: "a shadowy figure",
    tr: ["koval", "peşimde", "peşimden"], ing: ["chas", "pursu"] },
  { m: "kacmak", en: "running away", kisi: "running away in panic", canli: true,
    tr: ["kaçıyor", "kaçtı", "kaçmaya", "kaçarken", "kaçmış", "kaçmak", "kaçıp", "kaçarak", "koşuyor", "koştu", "koşarken", "koşmaya", "koşmak", "koşup", "koşarak"],
    ing: ["=ran", "=run", "running", "escap", "=fled", "flee"] },
  { m: "batmak", en: "drowning", kisi: "drowning under the water", canli: true, tr: ["boğul"], ing: ["drown"] },
  { m: "yuzmek", en: "swimming", canli: true, tr: ["yüzüyor", "yüzdü", "yüzmeye", "yüzerken", "yüzmüş", "yüzebil"], ing: ["swim", "=swam"] },
  { m: "yikim", en: "exploding in a burst of fire", tr: ["patla", "patlıyor"], ing: ["explod", "explosion"] },
  { m: "yikim", en: "shattering into pieces", tr: ["kırıl", "paramparça", "parçalan"], ing: ["shatter", "=broke", "broken", "smash"] },
  { m: "donusum", en: "melting", tr: ["eriyor", "eridi", "erimiş", "eriyen", "eriyip"], ing: ["melt"] },
  { en: "shaking violently", kisi: "trembling with fear", tr: ["sallan", "sarsıl", "titriyor", "titredi"], ing: ["shak", "=shook", "trembl"] },
  { m: "yikim", en: "cracking and splitting apart", tr: ["yarıl", "çatla", "çatlıyor"], ing: ["crack", "=split", "splitting"] },
  { m: "kaybolmak", en: "fading away and disappearing", kisi: "lost and wandering alone", tr: ["kaybol"], ing: ["vanish", "disappear", "=faded", "fading"] },
  { en: "glowing with light", tr: ["parlıyor", "parladı", "ışıldı", "ışıldıyor", "ışıl"], ing: ["glow", "shining", "=shone", "sparkl", "glitter"] },
  { m: "donusum", en: "growing to a gigantic size", tr: ["büyüyor", "büyüdü", "büyümüş", "devleş"], ing: ["=grew", "growing"], haric: ["büyüdüğ"] },
  { m: "donusum", en: "shrinking", tr: ["küçül"], ing: ["shrink", "=shrank", "shrunk"] },
  { en: "turning to ice", kisi: "frozen still, unable to move", tr: ["dondu", "donmuş"], ing: ["=frozen", "=froze", "freez"] },
  { en: "screaming", canli: true, tr: ["bağır", "çığlık"], ing: ["scream", "yell", "shout"] },
  { m: "aglamak", en: "crying", canli: true, tr: ["ağlıyor", "ağladı", "ağlamış", "ağlamaya", "ağlarken", "ağlayan", "ağlayarak", "gözyaşı"],
    ing: ["=cry", "crying", "=cried", "sobb", "weep", "=wept", "=tears"] },
  { m: "gulmek", en: "laughing", canli: true, tr: ["gülüyor", "güldü", "gülmüş", "gülmeye", "gülerken", "gülmek", "gülerek", "kahkaha", "gülümsü", "gülümse"], ing: ["laugh", "smil"] },
  { m: "tirmanmak", en: "climbing", canli: true, tr: ["tırman"], ing: ["climb"] },
  { m: "saklanmak", en: "hiding", canli: true, tr: ["saklan", "gizlen"], ing: ["=hid", "=hide", "hiding"] },
  { m: "kavga", en: "fighting", canli: true, tr: ["kavga", "dövüş", "savaşıyor", "savaştı"], ing: ["fight", "=fought", "battl"] },
  { m: "kavga", en: "attacking", kisi: "under attack", canli: true, tr: ["saldır"], ing: ["attack"] },
  { en: "bleeding", canli: true, tr: ["kanıyor", "kanaması"], ing: ["bleed", "=bled"] },
  { m: "kaza", en: "crashing", tr: ["çarptı", "çarpıyor", "çarpış", "çarpmış"], ing: ["crash", "collid"] },
  { m: "donusum", en: "transforming into something else", tr: ["dönüştü", "dönüşüyor", "dönüşmüş"], ing: ["transform", "=morphed", "morphing"] },
  { en: "swinging open", tr: ["açıldı", "açılıyor", "açılmış"], ing: [] },
  { m: "kilitli-kalmak", en: "locked shut", kisi: "locked inside", tr: ["kilitlen", "kilitli"], ing: ["locked"] },
  // hafif: gündelik hareketler ve hisler. Tarife ancak yukarıdaki büyük olaylardan yer kalırsa
  // girerler ve temanın hazır sahnesini çıkarmazlar: "öğretmen oturuyordu" hâlâ bir sınıf.
  { hafif: true, en: "reaching out but unable to act", canli: true,
    tr: ["bakam", "okuyam", "konuşam", "bulam", "ulaşam", "göremi", "göremed", "açam", "koşam", "yürüyem"], ing: [] },
  { hafif: true, en: "looking terrified", canli: true, tr: ["kork", "ürk", "ürper", "dehşet", "panik"], ing: ["scared", "afraid", "terrif", "frighten", "=fear", "panic"] },
  { hafif: true, en: "looking sad", canli: true, tr: ["üzül", "üzgün", "mutsuz", "hüzün", "özled"], ing: ["=sad", "upset"] },
  { hafif: true, en: "looking happy", canli: true, tr: ["mutluy", "=mutlu", "sevin", "neşe"], ing: ["=happy", "joyful"] },
  { hafif: true, en: "looking angry", canli: true, tr: ["sinirlen", "sinirli", "kızgın", "öfke"], ing: ["angry", "furious"] },
  { hafif: true, en: "looking anxious", canli: true, tr: ["endişe", "kaygı", "telaş", "heyecan"], ing: ["anxious", "worried", "nervous"] },
  { hafif: true, en: "looking embarrassed", canli: true, tr: ["utan"], ing: ["embarrass", "ashamed"] },
  { hafif: true, en: "looking jealous", canli: true, tr: ["kıskan"], ing: ["jealous"] },
  { hafif: true, en: "looking surprised", canli: true, tr: ["şaşır", "şaşkın"], ing: ["surpris", "shocked"] },
  { hafif: true, en: "standing all alone", canli: true, tr: ["=yalnız", "yalnızd", "yalnızlı"], ing: ["=alone", "lonely"] },
  { hafif: true, en: "sitting", canli: true, tr: ["oturu", "oturdu", "oturmuş", "oturan"], ing: ["sitting", "=sat"] },
  { hafif: true, en: "walking", canli: true, tr: ["yürüyor", "yürüdü", "yürürken", "yürümeye", "yürüyüş"], ing: ["walk"] },
  { hafif: true, en: "wandering around", canli: true, tr: ["dolaş", "geziyor", "gezdi", "gezerken"], ing: ["wander"] },
  { hafif: true, en: "staring", canli: true, tr: ["bakıyor", "baktı", "bakarken", "bakan", "izliyor", "izledi", "seyred", "seyret"], ing: ["=look", "looking", "watch", "staring", "=stared"] },
  { hafif: true, en: "searching for something", canli: true, tr: ["arıyor", "aradı", "aramaya", "ararken"], ing: ["search"] },
  { hafif: true, en: "having lost something", canli: true, tr: ["kaybet", "kaybed"], ing: ["=lost", "=lose", "losing"] },
  { hafif: true, en: "having forgotten something", canli: true, tr: ["unut"], ing: ["forgot"] },
  { hafif: true, en: "finding something", canli: true, tr: ["buldu"], ing: ["=found"] },
  { hafif: true, en: "talking", canli: true, tr: ["konuş", "söylüyor", "fısılda", "cevap"], ing: ["talk", "speak", "=spoke", "whisper", "answer"] },
  { hafif: true, en: "waiting", canli: true, tr: ["bekliyor", "bekled", "beklerken"], ing: ["wait"] },
  { hafif: true, en: "sleeping", canli: true, tr: ["uyuyor", "uyudu", "uyurken", "uyuya"], ing: ["sleeping", "=slept"] },
  { hafif: true, en: "waking up", canli: true, tr: ["uyand", "uyanıyor", "uyanınca"], ing: ["=woke", "waking", "=wake"] },
  { hafif: true, en: "hugging someone", canli: true, tr: ["sarıldı", "sarılıyor", "sarılmış", "kucakla", "kucağ"], ing: ["hugg", "=hug", "embrac"] },
  { hafif: true, en: "playing", canli: true, tr: ["oynuyor", "oynadı", "oynarken", "oynayan"], ing: ["playing", "played"] },
  { hafif: true, en: "singing", canli: true, tr: ["şarkı"], ing: ["singing", "=sang"] },
  { hafif: true, en: "jumping", canli: true, tr: ["atladı", "atlıyor", "atlayıp", "zıpla", "zıplıyor"], ing: ["jump"] },
  { hafif: true, en: "coming closer", tr: ["yaklaş"], ing: ["approach"] },
  { hafif: true, en: "opening a door", canli: true, tr: ["açtı", "açıyor", "açmaya"], ing: ["opened", "opening"] },
  { hafif: true, en: "closing", tr: ["kapandı", "kapanıyor", "kapattı", "kapatıyor"], ing: ["closed", "closing"] },
  { hafif: true, en: "holding on tightly", canli: true, tr: ["tuttu", "tutuyor"], ing: ["holding", "=held"] },
  { hafif: true, en: "drinking", canli: true, tr: ["içiyor", "içti", "içmiş"], ing: ["drink", "=drank"] },
  { hafif: true, en: "cooking", canli: true, tr: ["pişir"], ing: ["cooking", "cooked"] },
  { hafif: true, en: "reading", canli: true, tr: ["okuyor", "okudu", "okurken"], ing: ["=read", "reading"] },
  { hafif: true, en: "writing", canli: true, tr: ["yazıyor", "yazdı", "yazmış"], ing: ["=write", "writing", "=wrote"] },
  { hafif: true, en: "washing", canli: true, tr: ["yıkıyor", "yıkadı", "yıkan"], ing: ["wash"] },
  { hafif: true, en: "riding", canli: true, tr: ["sürüyor", "sürerken"], ing: ["riding", "=rode", "driving", "=drove"] },
  { hafif: true, en: "digging", canli: true, tr: ["kazıyor", "kazdı", "kazmaya"], ing: ["digging", "=dug"] },
  { hafif: true, en: "giving birth", canli: true, tr: ["doğur", "doğum"], ing: ["birth"] },
  { hafif: true, en: "being driven away", canli: true, tr: ["kovdu", "kovul"], ing: ["=fired"] },
  { hafif: true, en: "stolen away", tr: ["çalındı", "çalınmış", "çalmış"], ing: ["stolen", "=stole"] },
  { hafif: true, en: "ringing loudly", tr: ["çalıyor", "çaldı"], ing: ["ringing", "=rang"] },
  { hafif: true, en: "broken down", tr: ["bozul", "bozuk"], ing: [] },
  { hafif: true, en: "falling out and scattering", tr: ["dökül"], ing: ["spill"] },
  { hafif: true, en: "torn apart", tr: ["yırtıl", "yırtık"], ing: ["=torn", "ripped"] },
  { hafif: true, en: "pouring down from the sky", tr: ["yağıyor", "yağdı", "yağmış"], ing: ["pouring"] },
  { hafif: true, en: "getting warm", tr: ["ısın"], ing: [] },
  { hafif: true, en: "shivering with cold", canli: true, tr: ["üşü"], ing: ["shiver"] },
];

// Bir olayın arkasından gelince olayı başka bir anlama çeviren kelimeler: "fell asleep", "grew up".
const DREAMSCAPE_OLAY_DEGIL = new Set(["asleep", "love", "apart", "up", "out"]);

// Cümleyi bölen bağlaçlar. "okul yıkılıyordu ve ben kaçtım": iki ayrı olay.
const DREAMSCAPE_BAGLACLAR = new Set(["ve", "sonra", "ama", "fakat", "ancak", "çünkü", "derken", "ardından", "birden",
  "sonunda", "and", "then", "but", "because", "while", "when", "suddenly", "until", "after", "before", "so"]);

// İngilizcede öznenin rüyayı gören kişi olduğunu gösteren kelimeler.
const DREAMSCAPE_BEN = new Set(["i", "we"]);
const DREAMSCAPE_O = new Set(["someone", "somebody", "he", "she", "they", "biri", "birisi", "birileri"]);

// Türkçede fiilin birinci şahıs eki: uçuyor-dum, düş-tüm, kaç-tık, uçuyor-um, koşuyor-uz.
const BIRINCI_SAHIS = /(?:[dt][ıiuü][mk]|[ıiuü]m|yoruz|[ıiuü]z)$/;

const dreamscapeDili = (metin) => (typeof metinDili === "function" ? metinDili(metin) : "tr");

// Metni kelimelere ayırır: Türkçede js/eslestir.js'teki gibi, İngilizcede js/eslestir-en.js'teki gibi.
function dreamscapeKelimeleri(metin, dil, sade) {
  return dil === "en" ? ingilizceKelimeler(metin) : kelimelereAyir(metin, sade);
}

// Türkçe isim ekleri, sırayla: çoğul (-lar), iyelik (-ım, -ın, -ı, -sı, -ımız), hâl (-da, -dan,
// -a, -ı, -ın, -la) ve "-ydı, -ymış". "ev" + "-ler" + "-imiz" + "-de" + "-ydi" gibi.
// Ünsüzle biten kökte -m ve -n'den önce ünlü gerekir: "saçım" olur, "saçma" olmaz.
const isimEki = (unluyleBiter) => new RegExp("^(?:l[ae]r)?(?:[ıiuü]" + (unluyleBiter ? "?" : "") +
  "[mn](?:[ıiuü]z)?|s?[ıiuü])?(?:n?[dt][ae](?:n|ki)?|[ny]?[ae]|n?[ıiuü]n|[ny]?[ıiuü]|y?l[ae])?(?:yd[ıiuü][mk]?|ym[ıiuü][şs])?$");
const ISIM_EKI_UNLU = isimEki(true);
const ISIM_EKI_UNSUZ = isimEki(false);
// Eki isim eki gibi duran ama başka anlama gelen kelimeler: "yağmur yüzünden" bir yüz değil.
const ISIM_DEGIL = new Set(["yüzünden", "yuzunden"]);
const ING_COGUL = /^(?:e?s)?$/;

// Bir kök listesini eşleştirmeye hazırlar: [{ kok, tam, ek }], uzun kök önce, böylece "babaanne"
// "baba"dan önce denenir. sade: Türkçe karakter kullanılmadan yazılmış metin için kökler
// de sadeleştirilir (js/eslestir.js'teki gibi).
function kokHazirla(kokler, dil, sade) {
  return kokler.map((k) => {
    const yalin = k.replace(/^[=~]/, "");
    let kok = dil === "en" ? yalin.toLocaleLowerCase("en") : kucult(yalin);
    if (dil !== "en" && sade) kok = sadelestir(kok);
    return { kok, tam: k.startsWith("="), ek: k.startsWith("~") ? (dil === "en" ? ING_COGUL : /[aeıioöuü]$/.test(kok) ? ISIM_EKI_UNLU : ISIM_EKI_UNSUZ) : null };
  });
}
const kokUyar = (k, x) => (x.tam ? k === x.kok : k.startsWith(x.kok) && (!x.ek || (!ISIM_DEGIL.has(k) && x.ek.test(k.slice(x.kok.length)))));

// Bir sözlüğü kök listesine çevirir: [{ kok, tam, en }], uzun kök önce.
function sozlukKokleri(sozluk, sade, dil = "tr") {
  return sozluk.flatMap(([en, tr, ing = []]) =>
    kokHazirla(dil === "en" ? ing : tr, dil, sade).map((x) => ({ ...x, en })))
    .sort((a, b) => b.kok.length - a.kok.length);
}

// Rüyada geçen tanıdık kelimelerin İngilizcesi, metindeki sıraya göre, tekrarsız.
function ruyaNesneleri(metin, enFazla = 8, sozluk = DREAMSCAPE_SOZLUK) {
  const bulunan = [];
  const dil = dreamscapeDili(metin);
  const sade = !/[çğıöşüÇĞİÖŞÜ]/.test(metin);
  const kokler = sozlukKokleri(sozluk, sade, dil);
  for (const { k } of dreamscapeKelimeleri(metin, dil, sade)) {
    const uyan = kokler.find((x) => kokUyar(k, x));
    if (uyan && !bulunan.includes(uyan.en)) bulunan.push(uyan.en);
    if (bulunan.length >= enFazla) break;
  }
  return bulunan;
}

// Rüyadaki olaylar, öznesiyle birlikte: "a school collapsing into rubble".
// Metin cümlelere bölünür (nokta, virgül ve "ve", "sonra" gibi bağlaçlar). Her olay aynı
// cümlede kendinden önceki en yakın isme bağlanır; Türkçede özne fiilden önce gelir,
// İngilizcede de çoğu zaman öyle. Fiil birinci şahıssa ("düştüm", "I fell") özne kişidir.
// Dönen: { olaylar: ["a school collapsing into rubble", …], konumlar: Set(kullanılan kelimelerin bas'ı),
//          isimler: Set(olaylara bağlanan isimler), motifYerleri: Map(olayın m etiketi → [fiilin bas'ı]),
//          fiiller: Set(tanınan bütün fiillerin bas'ı) }
function ruyaOlaylari(metin, enFazla = 4) {
  const dil = dreamscapeDili(metin);
  const sade = dil !== "en" && !/[çğıöşüÇĞİÖŞÜ]/.test(metin);
  const kelimeler = dreamscapeKelimeleri(metin, dil, sade);
  const isimKokleri = sozlukKokleri(DREAMSCAPE_SOZLUK, sade, dil);
  const olayKokleri = DREAMSCAPE_OLAYLAR.map((olay) => ({
    olay,
    kokler: kokHazirla(dil === "en" ? olay.ing : olay.tr, dil, sade),
    haric: kokHazirla(olay.haric || [], dil, sade),
  }));

  const buyukOlaylar = [];
  const hafifOlaylar = []; // [{ yazi, isim }]
  const konumlar = new Set();
  const isimler = new Set();
  const motifYerleri = new Map();
  const fiiller = new Set();
  let cumle = []; // bu cümlede şimdiye kadar görülen özneler: { tur: "isim" | "ben" | "o", en, canli, bas }

  kelimeler.forEach((w, i) => {
    const onceki = kelimeler[i - 1];
    if (onceki && /[.,;:!?\n]/.test(metin.slice(onceki.son, w.bas))) cumle = [];
    if (DREAMSCAPE_BAGLACLAR.has(w.k)) { cumle = []; return; }
    if (dil === "en" && DREAMSCAPE_BEN.has(w.k)) { cumle.push({ tur: "ben" }); return; }
    if (DREAMSCAPE_O.has(w.k)) { cumle.push({ tur: "o", en: "someone", canli: true, bas: w.bas }); return; }

    const olay = olayKokleri.find((x) => x.kokler.some((kk) => kokUyar(w.k, kk)) && !x.haric.some((h) => kokUyar(w.k, h)));
    if (olay) {
      const sonraki = kelimeler[i + 1];
      const olumsuz = dil === "en" ? ingilizceOlumsuzMu(kelimeler, i)
        : olay.kokler.some((kk) => kokUyar(w.k, kk) && olumsuzMu(w.k, kk.kok));
      if (olumsuz || (dil === "en" && sonraki && DREAMSCAPE_OLAY_DEGIL.has(sonraki.k))) return;
      const o = olay.olay;
      fiiller.add(w.bas);
      if (o.m) motifYerleri.set(o.m, [...(motifYerleri.get(o.m) || []), w.bas]);
      let yazi;
      // Türkçede birinci şahıs eki, İngilizcede en yakın özne "I" ise olay kişinin başına geliyor.
      const ozne = [...cumle].reverse().find((x) => x.tur !== "isim" || !o.canli || x.canli);
      if (dil !== "en" && BIRINCI_SAHIS.test(w.k)) yazi = `a person ${o.kisi || o.en}`;
      else if (ozne && ozne.tur === "ben") yazi = `a person ${o.kisi || o.en}`;
      else if (ozne) {
        yazi = `${ozne.en} ${o.en}`;
        if (!o.hafif) {
          konumlar.add(ozne.bas);
          if (ozne.tur === "isim") isimler.add(ozne.en);
        }
      } else yazi = `${o.bos || (o.canli ? "someone" : "everything around")} ${o.en}`;
      if (o.hafif) {
        if (!hafifOlaylar.some((h) => h.yazi === yazi)) {
          const oznesi = !(dil !== "en" && BIRINCI_SAHIS.test(w.k)) && ozne && ozne.tur === "isim" ? ozne.en : null;
          hafifOlaylar.push({ yazi, isim: oznesi });
        }
        return;
      }
      konumlar.add(w.bas);
      if (!buyukOlaylar.includes(yazi) && buyukOlaylar.length < enFazla) buyukOlaylar.push(yazi);
      return;
    }

    const isim = isimKokleri.find((x) => kokUyar(w.k, x));
    if (isim) cumle.push({ tur: "isim", en: isim.en, canli: DREAMSCAPE_CANLILAR.has(isim.en), bas: w.bas });
  });
  // Büyük olaylardan yer kalırsa en fazla iki gündelik hareket ya da his.
  const eklenen = hafifOlaylar.slice(0, Math.min(2, Math.max(0, enFazla - buyukOlaylar.length)));
  for (const h of eklenen) if (h.isim) isimler.add(h.isim);
  const olaylar = [...buyukOlaylar, ...eklenen.map((h) => h.yazi)];
  return { olaylar, konumlar, isimler, motifYerleri, fiiller };
}

const DUYGU_HAVASI = {
  ofke: "intense and stormy",
  kaygi: "anxious and tense",
  uzuntu: "melancholic and quiet",
  saskinlik: "strange and bewildering",
  mutluluk: "joyful and luminous",
};

// Resim servisine gidecek İngilizce tarif. Rüya metninin kendisi içinde yok.
// Sıra: önce rüyadaki olaylar (en önemli kısım), sonra temaların hazır sahneleri arka plan
// olarak, sonra olaylara bağlanmayan yerler ve nesneler. Bir olay bir temanın kelimesini
// kullandıysa o temanın hazır sahnesi çıkarılır: "okul yıkılıyordu" sıralı bir sınıf değil.
function dreamscapeTarifi(metin, stilId, duygu = null) {
  const stil = DREAMSCAPE_STILLERI.find((s) => s.id === stilId) || DREAMSCAPE_STILLERI[0];
  const temiz = (metin || "").normalize("NFC");
  const bul = typeof ruyaEslestir === "function" ? ruyaEslestir : eslestir;
  const { olaylar, konumlar, isimler } = ruyaOlaylari(temiz);
  const sahneler = bul(temiz, 5)
    .filter((s) => !s.eslesenler.some((e) => konumlar.has(e.bas)))
    .map((s) => TEMA_SAHNELERI[s.tema.id]).filter(Boolean).slice(0, 3);
  const nesneler = ruyaNesneleri(temiz).filter((n) => !isimler.has(n));
  const renkler = ruyaNesneleri(temiz, 3, DREAMSCAPE_RENKLER);
  const parcalar = [];
  const giris = `${stil.bas}, of a dream`;
  if (olaylar.length) {
    parcalar.push(`${giris}: ${olaylar.join("; ")}.`);
    if (sahneler.length) parcalar.push(`In the background: ${sahneler.join("; ")}.`);
    if (nesneler.length) parcalar.push(`Also in the dream: ${nesneler.join(", ")}.`);
  } else if (sahneler.length) {
    parcalar.push(`${giris}: ${sahneler.join("; ")}.`);
    if (nesneler.length) parcalar.push(`Also in the dream: ${nesneler.join(", ")}.`);
  } else if (nesneler.length) {
    parcalar.push(`${giris} with ${nesneler.join(", ")}.`);
  } else {
    parcalar.push(`${giris}: a quiet scene under a night sky, floating shapes.`);
  }
  // Kurşun kalem ve çizgi tarzı tek renk; renk istemek tarzı bozar.
  if (renkler.length && !stil.renksiz) parcalar.push(`Colors: ${renkler.join(", ")}.`);
  parcalar.push(`Mood: ${DUYGU_HAVASI[duygu] || "mysterious and dreamlike"}.`);
  parcalar.push(stil.son);
  parcalar.push("No text, no letters, no words.");
  return parcalar.join(" ");
}

// Aynı tarif hep aynı resmi versin diye sabit bir tohum. deneme her "Yeniden çiz"de artar.
function dreamscapeTohumu(tarif, deneme = 0) {
  let h = 2166136261;
  for (const harf of tarif) h = Math.imul(h ^ harf.codePointAt(0), 16777619);
  return ((h >>> 0) % 900000) + 1 + deneme * 7919;
}

function dreamscapeAdresi(tarif, tohum) {
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(tarif)}?width=768&height=768&nologo=true&seed=${tohum}`;
}

// Ücretsiz servis aynı ağdan 45 saniyede bir resim çiziyor. Her çizimden sonra düğme bu
// kadar kapalı kalır, böylece kullanıcı sınıra takılıp boşuna hata görmez.
const DREAMSCAPE_ARALIK = 45;

// Arayüz. kutu: rüya metni. duyguAl(): seçili duygu.
// Resim sayfaya düz bir <img> olarak yüklenir. Pollinations'ın anahtarsız kullanımı
// böyle belgelenmiş; fetch() ile yapılan istekleri bot doğrulaması istediği için reddediyor.
function dreamscapeKur({ kok, kutu, duyguAl }) {
  const secenekler = kok.querySelector("#stil-secenekleri");
  const cizDugme = kok.querySelector("#dreamscape-ciz");
  const yeniden = kok.querySelector("#dreamscape-yeniden");
  const ac = kok.querySelector("#dreamscape-ac");
  const durum = kok.querySelector("#dreamscape-durum");
  const sahne = kok.querySelector("#dreamscape-sahne");
  const resim = kok.querySelector("#dreamscape-resim");
  const araclar = kok.querySelector("#dreamscape-araclar");
  const tarifBlok = kok.querySelector("#dreamscape-tarif-blok");
  const tarifYazi = kok.querySelector("#dreamscape-tarif");

  for (const [i, stil] of DREAMSCAPE_STILLERI.entries()) {
    const etiket = document.createElement("label");
    etiket.className = "secenek";
    const dugme = document.createElement("input");
    dugme.type = "radio";
    dugme.name = "dreamscape-stil";
    dugme.value = stil.id;
    dugme.checked = i === 0;
    const yazi = document.createElement("span");
    yazi.textContent = stil.ad;
    etiket.append(dugme, yazi);
    secenekler.append(etiket);
  }
  const seciliStil = () => kok.querySelector('input[name="dreamscape-stil"]:checked')?.value;

  let deneme = 0;
  let sonTarif = "";
  let yukleyen = null;   // şu an yüklenen resim
  let sayac = null;      // "Çiziliyor… 12 sn"
  let bekleme = null;    // 45 saniyelik ara
  let beklemeSonu = 0;

  function durumYaz(yazi, hata = false) {
    durum.textContent = yazi;
    durum.classList.toggle("hata", hata);
  }

  function dugmeleriAyarla() {
    const kapali = Boolean(yukleyen) || Date.now() < beklemeSonu;
    cizDugme.disabled = yeniden.disabled = kapali;
    const kalan = Math.ceil((beklemeSonu - Date.now()) / 1000);
    cizDugme.textContent = !yukleyen && kalan > 0 ? D(`Yeni çizim için ${kalan} sn`, `New drawing in ${kalan} s`) : D("Resmini çiz", "Draw it");
  }

  function araVer(saniye) {
    beklemeSonu = Date.now() + saniye * 1000;
    clearInterval(bekleme);
    bekleme = setInterval(() => {
      dugmeleriAyarla();
      if (Date.now() >= beklemeSonu) { clearInterval(bekleme); bekleme = null; }
    }, 1000);
    dugmeleriAyarla();
  }

  function yuklemeyiBitir() {
    clearInterval(sayac);
    sayac = null;
    yukleyen = null;
    sahne.classList.remove("ciziliyor");
  }

  function ciz(yeniDeneme) {
    const metin = kutu.value.trim();
    if (!metin) { durumYaz(D("Önce yukarıya rüyanı yaz.", "Write your dream above first."), true); kutu.focus(); return; }
    if (yukleyen || Date.now() < beklemeSonu) return;
    const stil = DREAMSCAPE_STILLERI.find((x) => x.id === seciliStil()) || DREAMSCAPE_STILLERI[0];
    const tarif = dreamscapeTarifi(metin, stil.id, duyguAl());
    deneme = yeniDeneme ? deneme + 1 : (tarif === sonTarif ? deneme : 0);
    sonTarif = tarif;
    tarifYazi.textContent = tarif;
    tarifBlok.hidden = false;

    const adres = dreamscapeAdresi(tarif, dreamscapeTohumu(tarif, deneme));
    const yeni = new Image();
    yukleyen = yeni;
    sahne.hidden = false;
    sahne.classList.add("ciziliyor");
    const baslangic = Date.now();
    durumYaz(D("Çiziliyor…", "Drawing…"));
    sayac = setInterval(() => durumYaz(D("Çiziliyor… ", "Drawing… ") + `${Math.round((Date.now() - baslangic) / 1000)} ` + D("sn", "s")), 1000);
    const zamanAsimi = setTimeout(() => {
      if (yukleyen !== yeni) return;
      yeni.src = "";
      yuklemeyiBitir();
      if (!resim.getAttribute("src")) sahne.hidden = true;
      durumYaz(D("Çizim çok uzun sürdü. Biraz sonra tekrar dener misin?", "The drawing took too long. Could you try again in a little while?"), true);
      araVer(15);
    }, 120000);
    dugmeleriAyarla();

    yeni.addEventListener("load", () => {
      if (yukleyen !== yeni) return;
      clearTimeout(zamanAsimi);
      resim.src = adres;
      resim.alt = D(`Rüyandan çizilen resim, ${stil.ad.toLocaleLowerCase("tr-TR")} tarzında.`, `A picture drawn from your dream, as a ${stil.ad.toLocaleLowerCase("en")}.`);
      ac.href = adres;
      araclar.hidden = false;
      yuklemeyiBitir();
      durumYaz(D(`${stil.ad} tarzında çizildi. Beğenmezsen biraz sonra "Yeniden çiz"e basabilirsin.`, `Drawn as a ${stil.ad.toLocaleLowerCase("en")}. If you don't like it, you can press "Redraw" in a little while.`));
      araVer(DREAMSCAPE_ARALIK);
    });
    yeni.addEventListener("error", () => {
      if (yukleyen !== yeni) return;
      clearTimeout(zamanAsimi);
      yuklemeyiBitir();
      if (!resim.getAttribute("src")) sahne.hidden = true;
      durumYaz(D(`Resim çizilemedi. Ücretsiz serviste aynı ağdan ${DREAMSCAPE_ARALIK} saniyede bir resim çizilebiliyor ya da servis şu an yoğun olabilir. Biraz bekleyip tekrar dener misin?`, `The picture couldn't be drawn. The free service draws one picture every ${DREAMSCAPE_ARALIK} seconds per network, or it may be busy right now. Could you wait a bit and try again?`), true);
      araVer(DREAMSCAPE_ARALIK);
    });
    yeni.referrerPolicy = "strict-origin-when-cross-origin";
    yeni.src = adres;
  }

  cizDugme.addEventListener("click", () => ciz(false));
  yeniden.addEventListener("click", () => ciz(true));

  // "Tamamını sil"de çizim de temizlenir. 45 saniyelik ara sürer, çünkü servisin sınırı sürüyor.
  function temizle() {
    if (yukleyen) yukleyen.src = "";
    yuklemeyiBitir();
    resim.removeAttribute("src");
    resim.alt = "";
    sahne.hidden = true;
    araclar.hidden = true;
    tarifBlok.hidden = true;
    tarifYazi.textContent = "";
    sonTarif = "";
    deneme = 0;
    durumYaz("");
    dugmeleriAyarla();
  }

  return { temizle };
}
