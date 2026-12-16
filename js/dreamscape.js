// Dreamscape: yazılan rüyadan bir resim çizdirir.
// Resmi Pollinations.ai'nin ücretsiz, anahtarsız görsel servisi çiziyor (bir yapay zekâ
// modeli). Bu servis Türkçe metni anlamadığı için rüya metni gönderilmiyor. Rüyadaki
// temalar ve tanıdık kelimeler buradaki tablolarla İngilizce bir tarife çevriliyor,
// servise sadece bu tarif gidiyor. Tarif sayfada "Çizime giden tarif" altında görünüyor.
//
// Bu dosya sayfada temalar.js, eslestir.js ve veri.js'ten SONRA yüklenmeli:
// TEMALAR, eslestir(), kelimelereAyir() ve DUYGULAR orada tanımlı.

const DREAMSCAPE_STILLERI = [
  { id: "suluboya", ad: "Suluboya",
    en: "Watercolor painting, soft translucent washes of pigment, visible paper texture, colors bleeding into each other, loose brushwork" },
  { id: "kursun-kalem", ad: "Kurşun kalem eskizi",
    en: "Graphite pencil sketch on paper, monochrome grey, cross-hatching, visible pencil strokes, sketchbook drawing", renksiz: true },
  { id: "surrealist", ad: "Sürrealist yağlı boya",
    en: "Surrealist oil painting on canvas, thick visible brushstrokes, impossible dreamlike perspective, melting and floating forms, in the spirit of 1930s surrealism" },
  { id: "minimal", ad: "Minimal çizgi illüstrasyonu",
    en: "Minimal line illustration, thin continuous black lines on a plain off-white background, lots of empty space, no shading, no color", renksiz: true },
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

// Rüyada sık geçen kelimeler. Kök kelimenin başıyla eşleşir. "=" ile başlayan kökler
// sadece kelimenin tam kendisiyle eşleşir, çünkü kısa kökler başka kelimeleri de yakalardı:
// "ev" → "evet", "oda" → "odak", "kar" → "kardeş", "ay" → "ayna", "kurt" → "kurtar".
const DREAMSCAPE_SOZLUK = [
  ["a house", ["=ev", "=evde", "=eve", "=evden", "=evin", "=evi", "evim", "evimiz"]],
  ["a room", ["=oda", "odada", "odaya", "odadan", "odam", "odanın", "odası"]],
  ["a school", ["okul"]],
  ["the sea", ["deniz"]],
  ["the ocean", ["okyanus"]],
  ["a forest", ["orman"]],
  ["mountains", ["=dağ", "=dağa", "=dağda", "=dağın", "dağlar", "dağdan"]],
  ["a city", ["şehir", "şehr"]],
  ["a street", ["sokak", "sokağ"]],
  ["a road", ["=yol", "yolda", "yolun", "=yola", "yoldan"]],
  ["a car", ["araba"]],
  ["a train", ["tren"]],
  ["an airplane", ["uçak", "uçağ"]],
  ["a bus", ["otobüs"]],
  ["a ship", ["gemi"]],
  ["a small boat", ["tekne", "kayık", "=sandal"]],
  ["a bridge", ["köprü"]],
  ["a river", ["nehir", "nehr", "ırmak"]],
  ["a lake", ["=göl", "gölde", "=göle", "gölün"]],
  ["an island", ["=ada", "adada", "adaya"]],
  ["a beach", ["sahil", "kumsal"]],
  ["a desert", ["çöl"]],
  ["a cave", ["mağara"]],
  ["a castle", ["kale", "şato"]],
  ["a tower", ["kule"]],
  ["ruins", ["harabe", "yıkıntı"]],
  ["a garden", ["bahçe"]],
  ["a tree", ["ağaç", "ağac"]],
  ["flowers", ["çiçek"]],
  ["rain", ["yağmur"]],
  ["snow", ["=kar", "karlar", "=karda", "=karla"]],
  ["clouds", ["bulut"]],
  ["a rainbow", ["gökkuşağ"]],
  ["the sky", ["gökyüz"]],
  ["the sun", ["güneş"]],
  ["the moon", ["=ay", "=aya", "=ayda", "dolunay"]],
  ["stars", ["yıldız"]],
  ["night", ["gece"]],
  ["darkness", ["karanlık"]],
  ["light", ["ışık"]],
  ["fire", ["ateş"]],
  ["water", ["=su", "suyun", "=suya", "=suda", "sular"]],
  ["ice", ["=buz", "buzlar"]],
  ["a door", ["kapı"]],
  ["a window", ["pencere"]],
  ["stairs", ["merdiven"]],
  ["a corridor", ["koridor"]],
  ["an elevator", ["asansör"]],
  ["a hospital", ["hastane"]],
  ["a library", ["kütüphane"]],
  ["a hotel", ["otel"]],
  ["a station", ["istasyon"]],
  ["an airport", ["havaalan", "havalimanı"]],
  ["a labyrinth", ["labirent"]],
  ["a graveyard", ["mezarlık"]],
  ["a wedding", ["düğün", "gelinlik"]],
  ["a party", ["parti"]],
  ["music", ["müzik"]],
  ["dancing", ["dans"]],
  ["a book", ["kitap"]],
  ["a phone", ["telefon"]],
  ["a mirror", ["ayna"]],
  ["a clock", ["saat"]],
  ["a key", ["anahtar"]],
  ["a mask", ["maske"]],
  ["toys", ["oyuncak"]],
  ["balloons", ["balon"]],
  ["a candle", ["=mum", "mumlar"]],
  ["a ghost", ["hayalet"]],
  ["wings", ["kanat"]],
  ["blood", ["=kan", "=kana", "=kanı", "kanlı", "kanlar"]],
  ["gold", ["=altın", "altınlar"]],
  ["a cat", ["kedi"]],
  ["a dog", ["köpek", "köpeğ"]],
  ["a horse", ["=at", "=atı", "atlar"]],
  ["birds", ["kuş"]],
  ["fish", ["balık"]],
  ["a wolf", ["=kurt", "kurtlar", "kurdu", "=kurda"]],
  ["a grandmother", ["babaanne", "anneanne", "=nine", "ninem"]],
  ["a grandfather", ["dede"]],
  ["a mother", ["anne"]],
  ["a father", ["baba"]],
  ["a sibling", ["kardeş"]],
  ["a baby", ["bebek", "bebeğ"]],
  ["a child", ["çocuk", "çocuğ"]],
  ["a friend", ["arkadaş"]],
  ["a teacher", ["öğretmen"]],
  ["a crowd", ["kalabalık"]],
  ["a stranger", ["yabancı"]],
  ["an old person", ["yaşlı"]],
  ["the police", ["polis"]],
  ["soldiers", ["asker"]],
  ["a doctor", ["doktor"]],
  ["a king", ["kral"]],
];

// Renkler ayrı tutuluyor: tarifte "Colors: red, blue" diye ayrı bir cümle oluyorlar.
const DREAMSCAPE_RENKLER = [
  ["red", ["kırmızı"]],
  ["blue", ["mavi"]],
  ["green", ["yeşil"]],
  ["yellow", ["=sarı"]],
  ["black", ["siyah"]],
  ["white", ["beyaz"]],
  ["purple", ["=mor"]],
  ["orange", ["turuncu"]],
  ["pink", ["pembe"]],
];

const DUYGU_HAVASI = {
  ofke: "intense and stormy",
  kaygi: "anxious and tense",
  uzuntu: "melancholic and quiet",
  saskinlik: "strange and bewildering",
  mutluluk: "joyful and luminous",
};

// Bir sözlüğü kök listesine çevirir: [{ kok, tam, en }], uzun kök önce, böylece
// "babaanne" "baba"dan önce denenir. sade: Türkçe karakter kullanılmadan yazılmış metin
// için kökler de sadeleştirilir (js/eslestir.js'teki gibi).
function sozlukKokleri(sozluk, sade) {
  return sozluk.flatMap(([en, kokler]) => kokler.map((k) => {
    const kok = kucult(k.replace(/^=/, ""));
    return { kok: sade ? sadelestir(kok) : kok, tam: k.startsWith("="), en };
  })).sort((a, b) => b.kok.length - a.kok.length);
}

// Rüyada geçen tanıdık kelimelerin İngilizcesi, metindeki sıraya göre, tekrarsız.
function ruyaNesneleri(metin, enFazla = 6, sozluk = DREAMSCAPE_SOZLUK) {
  const bulunan = [];
  const sade = !/[çğıöşüÇĞİÖŞÜ]/.test(metin);
  const kokler = sozlukKokleri(sozluk, sade);
  for (const { k } of kelimelereAyir(metin, sade)) {
    const uyan = kokler.find((x) => (x.tam ? k === x.kok : k.startsWith(x.kok)));
    if (uyan && !bulunan.includes(uyan.en)) bulunan.push(uyan.en);
    if (bulunan.length >= enFazla) break;
  }
  return bulunan;
}

// Resim servisine gidecek İngilizce tarif. Rüya metninin kendisi içinde yok.
function dreamscapeTarifi(metin, stilId, duygu = null) {
  const stil = DREAMSCAPE_STILLERI.find((s) => s.id === stilId) || DREAMSCAPE_STILLERI[0];
  const temiz = (metin || "").normalize("NFC");
  const sahneler = eslestir(temiz).map((s) => TEMA_SAHNELERI[s.tema.id]).filter(Boolean);
  const nesneler = ruyaNesneleri(temiz);
  const renkler = ruyaNesneleri(temiz, 3, DREAMSCAPE_RENKLER);
  const parcalar = [stil.en + "."];
  if (sahneler.length) {
    parcalar.push(`A dream scene: ${sahneler.join("; ")}.`);
    if (nesneler.length) parcalar.push(`Also in the dream: ${nesneler.join(", ")}.`);
  } else if (nesneler.length) {
    parcalar.push(`A dream scene with ${nesneler.join(", ")}.`);
  } else {
    parcalar.push("A quiet dreamlike scene under a night sky, floating shapes.");
  }
  // Kurşun kalem ve çizgi tarzı tek renk; renk istemek tarzı bozar.
  if (renkler.length && !stil.renksiz) parcalar.push(`Colors: ${renkler.join(", ")}.`);
  parcalar.push(`Mood: ${DUYGU_HAVASI[duygu] || "mysterious and dreamlike"}.`);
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
    cizDugme.textContent = !yukleyen && kalan > 0 ? `Yeni çizim için ${kalan} sn` : "Resmini çiz";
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
    if (!metin) { durumYaz("Önce yukarıya rüyanı yaz.", true); kutu.focus(); return; }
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
    durumYaz("Çiziliyor…");
    sayac = setInterval(() => durumYaz(`Çiziliyor… ${Math.round((Date.now() - baslangic) / 1000)} sn`), 1000);
    const zamanAsimi = setTimeout(() => {
      if (yukleyen !== yeni) return;
      yeni.src = "";
      yuklemeyiBitir();
      if (!resim.getAttribute("src")) sahne.hidden = true;
      durumYaz("Çizim çok uzun sürdü. Biraz sonra tekrar dener misin?", true);
      araVer(15);
    }, 120000);
    dugmeleriAyarla();

    yeni.addEventListener("load", () => {
      if (yukleyen !== yeni) return;
      clearTimeout(zamanAsimi);
      resim.src = adres;
      resim.alt = `Rüyandan çizilen resim, ${stil.ad.toLocaleLowerCase("tr-TR")} tarzında.`;
      ac.href = adres;
      araclar.hidden = false;
      yuklemeyiBitir();
      durumYaz(`${stil.ad} tarzında çizildi. Beğenmezsen biraz sonra "Yeniden çiz"e basabilirsin.`);
      araVer(DREAMSCAPE_ARALIK);
    });
    yeni.addEventListener("error", () => {
      if (yukleyen !== yeni) return;
      clearTimeout(zamanAsimi);
      yuklemeyiBitir();
      if (!resim.getAttribute("src")) sahne.hidden = true;
      durumYaz(`Resim çizilemedi. Ücretsiz serviste aynı ağdan ${DREAMSCAPE_ARALIK} saniyede bir resim çizilebiliyor ya da servis şu an yoğun olabilir. Biraz bekleyip tekrar dener misin?`, true);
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
