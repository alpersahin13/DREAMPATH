// Kelimelerle tema bulunamayan rüyalarda anlama bakan küçük model.
//
// Nasıl çalışıyor:
//   1. Çok dilli bir cümle modeli (ANLAM_MODEL) cümleyi 384 sayıya çevirir. Anlamı yakın
//      cümlelerin sayıları da yakın olur.
//   2. js/anlam-agirlik.json'daki ağırlıklar bu sayılardan her tema için bir olasılık çıkarır.
//      Ağırlıklar temaların kendi ifadeleri, örnek cümleler ve temasız gündelik cümlelerle
//      eğitildi; "hiçbiri" de bir seçenek.
// İkisi de tarayıcıda çalışır, rüya hiçbir yere gönderilmez. İnternetten inen sadece kitaplık
// ve model dosyaları. Kişi düğmeye basmadan hiçbir şey inmez.
//
// Bu dosya sayfada dil.js, temalar.js ve eslestir.js'ten SONRA yüklenmeli.

// Sürümler sabit: dosyalar sonradan değişirse ağırlıklar uymaz.
const ANLAM_KITAPLIK = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";
const ANLAM_MODEL = "Xenova/paraphrase-multilingual-MiniLM-L12-v2";
const ANLAM_SURUM = "2c4055b12046f11709e9df2c122e59ffbdc2f900";
const ANLAM_MB = 140; // hepsi: model dosyaları 135 MB, kitaplık 5 MB
const ANLAM_MODEL_BAYT = 118.3e6; // ilerleme çubuğu en büyük dosyayı izliyor
const ANLAM_ANAHTAR = "dreampath:anlam";

const ANLAM_AYAR = {
  acikMi() {
    try { return localStorage.getItem(ANLAM_ANAHTAR) === "1"; } catch { return false; }
  },
  yaz(acik) {
    try {
      if (acik) localStorage.setItem(ANLAM_ANAHTAR, "1");
      else localStorage.removeItem(ANLAM_ANAHTAR);
    } catch { /* kaydedilemedi, bir dahaki sefere yine sorulur */ }
  },
};

// Rüyayı cümlelere böler. Çok kısa parçalar öncekine eklenir, tek başına anlam taşımıyorlar.
const ANLAM_EN_FAZLA_CUMLE = 40;
function anlamCumleleri(metin) {
  const cumleler = [];
  for (const ham of metin.split(/(?<=[.!?…])\s+|\n+/)) {
    const c = ham.trim();
    if (!/\p{L}/u.test(c)) continue;
    if (cumleler.length && c.split(/\s+/).length < 3) cumleler[cumleler.length - 1] += " " + c;
    else cumleler.push(c);
  }
  return cumleler.slice(0, ANLAM_EN_FAZLA_CUMLE);
}

// agirlik: { temalar, esik, ortalama: [384], olcek, carpan: [tema+1], sapma: [tema+1], w: base64 int8 }
function anlamAgirlikCoz(a) {
  const ikili = atob(a.w);
  return { ...a, w: Int8Array.from(ikili, (h) => h.charCodeAt(0)) };
}

// Bir cümlenin 384 sayısından her tema için olasılık. En sondaki sınıf "hiçbiri".
function anlamOlasiliklari(vektor, a) {
  const boy = a.ortalama.length;
  const x = a.ortalama.map((o, j) => (vektor[j] - o) / a.olcek);
  const puanlar = a.sapma.map((sapma, k) => {
    let t = 0;
    for (let j = 0; j < boy; j++) t += a.w[k * boy + j] * x[j];
    return t * a.carpan[k] + sapma;
  });
  const enBuyuk = Math.max(...puanlar);
  const us = puanlar.map((p) => Math.exp(p - enBuyuk));
  const toplam = us.reduce((s, u) => s + u, 0);
  return us.map((u) => u / toplam);
}

// Cümlelerin olasılıklarından temalar: her temanın en yüksek olasılığı eşiği geçmeli.
function anlamTemalari(olasiliklar, a, enFazla = 3) {
  return a.temalar
    .map((id, k) => ({ tema: TEMALAR.find((t) => t.id === id), puan: Math.max(...olasiliklar.map((o) => o[k])) }))
    .filter((s) => s.tema && s.puan >= a.esik)
    .sort((x, y) => y.puan - x.puan)
    .slice(0, enFazla)
    .map((s) => ({ ...s, eslesenler: [] }));
}

// Modelin bir JSON dosyası: saklanmışsa önbellekten, değilse internetten.
const ANLAM_DEPOSU = "transformers-cache"; // kitaplığın modeli koyduğu önbellek
async function anlamDosyasi(ad) {
  const adres = `https://huggingface.co/${ANLAM_MODEL}/resolve/${ANLAM_SURUM}/${ad}`;
  const depo = typeof caches === "undefined" ? null : await caches.open(ANLAM_DEPOSU);
  const saklanan = await depo?.match(adres);
  if (saklanan) return saklanan.json();
  const yanit = await fetch(adres);
  if (!yanit.ok) throw new Error(ad + " gelmedi");
  // Yer yoksa saklanamaz; model yine çalışır, bir dahaki sefere yeniden iner.
  await depo?.put(adres, yanit.clone()).catch(() => {});
  return yanit.json();
}

// Kitaplığı, modeli ve ağırlıkları bir kez yükler. ilerleme(0..1) indirme sırasında çağrılır.
// Tarayıcı model dosyalarını saklar, sonraki açılışlarda internetten inmezler.
let anlamHazir = null;
function anlamYukle(ilerleme = () => {}) {
  anlamHazir ??= (async () => {
    const [{ XLMRobertaTokenizer, AutoModel, mean_pooling: ortalamaAl, env }, agirlik] = await Promise.all([
      import(ANLAM_KITAPLIK),
      fetch("js/anlam-agirlik.json").then((y) => {
        if (!y.ok) throw new Error("ağırlık dosyası gelmedi");
        return y.json();
      }),
    ]);
    env.allowLocalModels = false;
    const inen = new Map();
    const ayar = {
      revision: ANLAM_SURUM,
      dtype: "q8",
      device: "wasm",
      progress_callback: (d) => {
        if (d.status !== "progress") return;
        inen.set(d.file, d.loaded);
        const toplam = [...inen.values()].reduce((s, b) => s + b, 0);
        ilerleme(Math.min(1, toplam / ANLAM_MODEL_BAYT));
      },
    };
    // Kitaplığın kendi yükleyicisi kelime parçalayıcı için her açılışta internete bir istek
    // atıyor ve internetsizken duruyor. O yüzden bu iki dosyayı anlamDosyasi getiriyor.
    const [parcaSozlugu, parcaAyari, model] = await Promise.all([
      anlamDosyasi("tokenizer.json"),
      anlamDosyasi("tokenizer_config.json"),
      AutoModel.from_pretrained(ANLAM_MODEL, ayar),
    ]);
    const parcala = new XLMRobertaTokenizer(parcaSozlugu, parcaAyari);
    // Cümlelerin sayıları: kelime parçalarının ortalaması, boyu 1'e getirilmiş.
    const sayilar = async (cumleler) => {
      const girdi = parcala(cumleler, { padding: true, truncation: true });
      const { last_hidden_state: cikti } = await model(girdi);
      return ortalamaAl(cikti, girdi.attention_mask).normalize(2, -1).tolist();
    };
    return { sayilar, agirlik: anlamAgirlikCoz(agirlik) };
  })();
  // Yarıda kalan indirme tekrar denenebilsin.
  anlamHazir.catch(() => { anlamHazir = null; });
  return anlamHazir;
}

// Modeli tarayıcının önbelleğinden siler. "dreampath-anlam" sw.js'in kitaplığı koyduğu yer.
async function anlamSil() {
  ANLAM_AYAR.yaz(false);
  anlamHazir = null;
  if (typeof caches === "undefined") return;
  await Promise.all([ANLAM_DEPOSU, "dreampath-anlam"].map((ad) => caches.delete(ad)));
}

// Rüyanın anlamına en yakın temalar: ruyaEslestir ile aynı biçimde, eslesenler boş.
async function anlamdanTemaBul(metin, ilerleme) {
  const cumleler = anlamCumleleri(metin);
  if (!cumleler.length) return [];
  const { sayilar, agirlik } = await anlamYukle(ilerleme);
  const vektorler = await sayilar(cumleler);
  return anlamTemalari(vektorler.map((v) => anlamOlasiliklari(v, agirlik)), agirlik);
}
