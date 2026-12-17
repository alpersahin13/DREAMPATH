// Dreamverse (rüya evreni): kaydedilen rüyalar temalarına göre bir gökyüzü haritasında toplanır.
// Her tema bir yıldız; ne kadar çok rüyada geçtiyse o kadar büyük. Aynı rüyada
// birlikte geçen temalar çizgiyle bağlanır. Küçük noktalar tek tek rüyalar.
// Yerleşim js/veri.js'teki evrenDuzeni() ile hesaplanır; bu dosya çizer.

const SVG_AD = "http://www.w3.org/2000/svg";

function svgOge(etiket, ozellikler = {}) {
  const oge = document.createElementNS(SVG_AD, etiket);
  for (const [ad, deger] of Object.entries(ozellikler)) oge.setAttribute(ad, String(deger));
  return oge;
}

// Uzun tema adlarını iki satıra böler, böylece yıldızların altına sığar.
function adSatirlari(ad, enFazla = 14) {
  if (ad.length <= enFazla) return [ad];
  const kelimeler = ad.split(" ");
  let ilk = "";
  while (kelimeler.length && (ilk + " " + kelimeler[0]).trim().length <= enFazla) ilk = (ilk + " " + kelimeler.shift()).trim();
  if (!ilk) ilk = kelimeler.shift();
  return kelimeler.length ? [ilk, kelimeler.join(" ")] : [ilk];
}

// Yıldızların ışıltısı ve bulutsular için degradeler. Bir kez tanımlanır.
function evrenTanimlari() {
  const defs = svgOge("defs");
  const degrade = (id, duraklar, ek = {}) => {
    const d = svgOge("radialGradient", { id, ...ek });
    for (const [konum, renk, saydamlik] of duraklar) d.append(svgOge("stop", { offset: konum, "stop-color": renk, "stop-opacity": saydamlik }));
    defs.append(d);
  };
  degrade("evren-govde", [["0%", "#fffaf0", 1], ["45%", "#f0d79a", 1], ["100%", "#c9a24f", 1]], { fx: "35%", fy: "35%" });
  degrade("evren-isilti", [["0%", "#f0d79a", 0.55], ["35%", "#d9b96a", 0.18], ["100%", "#d9b96a", 0]]);
  degrade("evren-bulutsu-altin", [["0%", "#d9b96a", 0.16], ["100%", "#d9b96a", 0]]);
  degrade("evren-bulutsu-mavi", [["0%", "#5b7fc4", 0.22], ["100%", "#5b7fc4", 0]]);
  degrade("evren-bulutsu-mor", [["0%", "#8a6bb8", 0.16], ["100%", "#8a6bb8", 0]]);
  degrade("evren-duygu-govde", [["0%", "#f1ecff", 1], ["50%", "#b9acf5", 1], ["100%", "#7d6bd9", 1]], { fx: "35%", fy: "30%" });
  degrade("evren-duygu-isilti", [["0%", "#b9acf5", 0.4], ["40%", "#9887ef", 0.12], ["100%", "#9887ef", 0]]);
  degrade("evren-kusak", [["0%", "#e9e3d3", 0.08], ["55%", "#e9e3d3", 0.04], ["100%", "#e9e3d3", 0]]);
  const kuyruk = svgOge("linearGradient", { id: "evren-kayan-kuyruk", x1: "0", y1: "0", x2: "1", y2: "0" });
  kuyruk.append(svgOge("stop", { offset: "0%", "stop-color": "#f4efe3", "stop-opacity": 0 }), svgOge("stop", { offset: "100%", "stop-color": "#f4efe3", "stop-opacity": 0.9 }));
  defs.append(kuyruk);
  return defs;
}

// Arka plan: bulutsular, Samanyolu gibi soluk bir kuşak, üç katman yıldız ve arada bir
// kayan yıldız. Her seferinde aynı yerde dursunlar diye sabit bir sayı dizisiyle dağıtılır.
// Harita büyüdükçe yıldız sayısı alana göre artar.
function arkaPlanYildizlari(boyut) {
  const grup = svgOge("g", { class: "evren-arka", "aria-hidden": "true" });
  let tohum = 7;
  const sonraki = () => { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; };
  const b = boyut;

  for (const [renk, x, y, r] of [["mavi", 0.22, 0.28, 0.42], ["mor", 0.78, 0.7, 0.38], ["altin", 0.62, 0.22, 0.3]]) {
    grup.append(svgOge("circle", { cx: (x * b).toFixed(1), cy: (y * b).toFixed(1), r: (r * b).toFixed(1), class: `evren-bulutsu ${renk}` }));
  }
  // Köşeden köşeye uzanan soluk kuşak.
  grup.append(svgOge("ellipse", {
    cx: b / 2, cy: b / 2, rx: (b * 0.75).toFixed(1), ry: (b * 0.12).toFixed(1),
    transform: `rotate(-28 ${b / 2} ${b / 2})`, class: "evren-kusak",
  }));

  const adet = Math.round(170 * (b / 360) ** 2);
  for (let i = 0; i < adet; i++) {
    const katman = sonraki();
    // Yıldızların bir kısmı kuşağın içine düşsün, gökyüzü daha derin görünsün.
    let x = sonraki() * b;
    let y = sonraki() * b;
    if (i % 3 === 0) {
      const t = sonraki() * 1.5 - 0.25;
      const sapma = (sonraki() - 0.5) * b * 0.2;
      const aci = (-28 * Math.PI) / 180;
      x = b / 2 + (t - 0.5) * b * 1.5 * Math.cos(aci) - sapma * Math.sin(aci);
      y = b / 2 + (t - 0.5) * b * 1.5 * Math.sin(aci) + sapma * Math.cos(aci);
      if (x < 0 || y < 0 || x > b || y > b) continue;
    }
    const sinif = katman < 0.7 ? "uzak" : katman < 0.95 ? "orta" : "yakin";
    const r = sinif === "uzak" ? 0.3 + sonraki() * 0.4 : sinif === "orta" ? 0.7 + sonraki() * 0.5 : 1.2 + sonraki() * 0.6;
    const renk = sonraki();
    const yildiz = svgOge("circle", {
      cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2),
      class: `${sinif}${renk < 0.12 ? " sicak" : renk < 0.24 ? " soguk" : ""}${sonraki() < 0.35 ? " pirilti" : ""}`,
    });
    // Işıldayanlar aynı anda yanıp sönmesin.
    if (yildiz.classList.contains("pirilti")) {
      yildiz.setAttribute("style", `animation-delay: -${(sonraki() * 6).toFixed(2)}s; animation-duration: ${(3 + sonraki() * 4).toFixed(2)}s`);
    }
    grup.append(yildiz);
  }

  const kayan = svgOge("g", { class: "evren-kayan" });
  kayan.append(svgOge("line", { x1: (b * 0.12).toFixed(1), y1: (b * 0.1).toFixed(1), x2: (b * 0.3).toFixed(1), y2: (b * 0.2).toFixed(1), stroke: "url(#evren-kayan-kuyruk)" }));
  grup.append(kayan);
  return grup;
}

const kisaTarih = new Intl.DateTimeFormat(YEREL, { day: "numeric", month: "long", year: "numeric" });

// Haritada gösterilebilecek dönemler. gun: bugünden geriye kaç gün; null hepsi.
const EVREN_DONEMLERI = [
  { id: "hepsi", ad: D("Tümü", "All"), gun: null },
  { id: "30", ad: D("Son 30 gün", "Last 30 days"), gun: 30 },
  { id: "90", ad: D("Son 90 gün", "Last 90 days"), gun: 90 },
  { id: "180", ad: D("Son 6 ay", "Last 6 months"), gun: 182 },
];

// İki nokta arasında hafif kavisli bir yol ve yolun orta noktası. Kavis yönü kimlikten gelir,
// böylece aynı çizgi hep aynı yana kıvrılır.
function kavisliYol(a, b, anahtar) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const yon = sabitSayi(anahtar) < 0.5 ? -1 : 1;
  const cx = (a.x + b.x) / 2 - dy * 0.14 * yon;
  const cy = (a.y + b.y) / 2 + dx * 0.14 * yon;
  return {
    d: `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
    orta: { x: (a.x + 2 * cx + b.x) / 4, y: (a.y + 2 * cy + b.y) / 4 },
  };
}

// kok: haritanın çizileceği kutu.
// kayitlariAl(): güncel rüyalar. temaRuyalari(id) / duyguRuyalari(id): Dump'ı o filtreyle aç.
// temaOnerileri(id): o temanın önerilerini göster. ruyaAc(id): rüyayı aç.
function evrenKur(kok, { kayitlariAl, temaRuyalari, duyguRuyalari, temaOnerileri, ruyaAc }) {
  let boyut = evrenBoyutu(0);
  const svg = svgOge("svg", { viewBox: `0 0 ${boyut} ${boyut}`, class: "evren-svg", role: "group", "aria-label": D("Rüya Evreni haritası", "Dreamverse map") });
  // Arka plan haritanın boyu değişmedikçe yeniden çizilmez; böylece her adımda
  // ışıltı animasyonları baştan başlamaz. Değişen her şey "katman"ın içinde.
  const katman = svgOge("g", { class: "evren-katman" });
  let arkaBoyu = 0;
  function arkaPlaniHazirla() {
    if (arkaBoyu === boyut) return;
    arkaBoyu = boyut;
    svg.replaceChildren(evrenTanimlari(), arkaPlanYildizlari(boyut), katman);
  }
  // Bir önceki çizimde görünenler. Yeni gelen yıldız, çizgi ve nokta canlanarak belirir.
  let oncekiler = new Set();

  // Üstteki araç çubuğu: dönem ve katmanlar.
  const arac = document.createElement("div");
  arac.className = "evren-arac";
  const donemKutusu = document.createElement("fieldset");
  donemKutusu.className = "evren-secim";
  const donemBaslik = document.createElement("legend");
  donemBaslik.textContent = D("Dönem", "Period");
  donemKutusu.append(donemBaslik);
  for (const d of EVREN_DONEMLERI) {
    const etiket = document.createElement("label");
    const girdi = document.createElement("input");
    girdi.type = "radio";
    girdi.name = "evren-donem";
    girdi.value = d.id;
    girdi.checked = d.id === "hepsi";
    const yazi = document.createElement("span");
    yazi.textContent = d.ad;
    etiket.append(girdi, yazi);
    donemKutusu.append(etiket);
  }
  const katmanKutusu = document.createElement("fieldset");
  katmanKutusu.className = "evren-secim";
  const katmanBaslik = document.createElement("legend");
  katmanBaslik.textContent = D("Göster", "Show");
  katmanKutusu.append(katmanBaslik);
  const katmanSecimi = {};
  for (const [id, ad] of [["duygular", D("Duygular", "Feelings")], ["ruyalar", D("Rüyalar", "Dreams")]]) {
    const etiket = document.createElement("label");
    const girdi = document.createElement("input");
    girdi.type = "checkbox";
    girdi.checked = true;
    katmanSecimi[id] = girdi;
    const yazi = document.createElement("span");
    yazi.textContent = ad;
    etiket.append(girdi, yazi);
    katmanKutusu.append(etiket);
  }
  arac.append(donemKutusu, katmanKutusu);

  // Haritanın özeti: kaç rüya, kaç tema, en bağlantılı tema...
  const istatistik = document.createElement("dl");
  istatistik.className = "evren-istatistik";

  const donemBos = document.createElement("p");
  donemBos.className = "dump-bos";
  donemBos.hidden = true;
  donemBos.textContent = D("Bu dönemde teması bulunan rüya yok. Daha uzun bir dönem seç.", "No dreams with a theme in this period. Pick a longer one.");

  // Harita ve yakınlaştırma düğmeleri.
  const sahne = document.createElement("div");
  sahne.className = "evren-sahne";
  const yakinlik = document.createElement("div");
  yakinlik.className = "evren-yakinlik";
  const yakinlikDugmesi = (yazi, etiket, islem) => {
    const d = document.createElement("button");
    d.type = "button";
    d.className = "ikincil";
    d.textContent = yazi;
    d.setAttribute("aria-label", etiket);
    d.addEventListener("click", islem);
    yakinlik.append(d);
    return d;
  };
  sahne.append(svg, yakinlik);

  const zaman = document.createElement("div");
  zaman.className = "evren-zaman";
  const oynat = document.createElement("button");
  oynat.type = "button";
  oynat.className = "ikincil";
  oynat.textContent = D("Oynat", "Play");
  const kaydirici = document.createElement("input");
  kaydirici.type = "range";
  kaydirici.min = "1";
  kaydirici.id = "evren-kaydirici";
  const kaydiriciEtiket = document.createElement("label");
  kaydiriciEtiket.htmlFor = "evren-kaydirici";
  kaydiriciEtiket.className = "evren-zaman-yazi";
  zaman.append(oynat, kaydirici, kaydiriciEtiket);

  const ayrinti = document.createElement("div");
  ayrinti.className = "evren-ayrinti";
  ayrinti.setAttribute("aria-live", "polite");

  const lejant = lejantYap();

  const yaziliHal = document.createElement("details");
  yaziliHal.className = "evren-yazili";
  const ozet = document.createElement("summary");
  ozet.textContent = D("Haritanın yazılı hâli", "The map as text");
  const yaziliListe = document.createElement("ul");
  yaziliHal.append(ozet, yaziliListe);

  kok.replaceChildren(arac, istatistik, donemBos, sahne, zaman, ayrinti, lejant, yaziliHal);

  let haritalik = [];     // teması olan bütün rüyalar, eskiden yeniye
  let tumKayitlar = [];   // seçilen dönemdeki rüyalar, eskiden yeniye
  let duzen = null;
  let secili = null;      // { tur: "tema" | "duygu" | "ruya", id }
  let oynatici = null;
  let komsular = new Map(); // "t|id", "d|id", "r|id" → komşu anahtarları

  const anahtarOf = (tur, id) => `${tur[0]}|${id}`;

  function gorunenKayitlar() {
    return tumKayitlar.slice(0, Number(kaydirici.value));
  }

  function sec(tur, id) {
    secili = secili && secili.tur === tur && secili.id === id ? null : { tur, id };
    haritayiCiz();
    ayrintiyiCiz();
  }

  function dugumYap(grup, etiket, tur, id) {
    grup.setAttribute("tabindex", "0");
    grup.setAttribute("role", "button");
    grup.setAttribute("aria-label", etiket);
    grup.dataset.tur = tur;
    grup.dataset.id = id;
    grup.dataset.anahtar = anahtarOf(tur, id);
    if (secili && secili.tur === tur && secili.id === id) grup.setAttribute("aria-pressed", "true");
    const baslik = svgOge("title");
    baslik.textContent = etiket;
    grup.prepend(baslik);
  }

  // Bir yıldıza, gezegene ya da rüyaya odaklanınca o ve komşuları öne çıkar, gerisi solar.
  function odakla(anahtar) {
    const komsu = anahtar ? komsular.get(anahtar) || new Set() : null;
    katman.classList.toggle("odakli", Boolean(anahtar));
    for (const oge of katman.querySelectorAll("[data-anahtar]")) {
      oge.classList.toggle("odak", oge.dataset.anahtar === anahtar);
      oge.classList.toggle("komsu", Boolean(komsu && komsu.has(oge.dataset.anahtar)));
    }
    for (const oge of katman.querySelectorAll("[data-uclar]")) {
      oge.classList.toggle("komsu", Boolean(anahtar && oge.dataset.uclar.split(" ").includes(anahtar)));
    }
  }
  const seciliAnahtar = () => (secili ? anahtarOf(secili.tur, secili.id) : null);

  function haritayiCiz() {
    const kayitlar = gorunenKayitlar();
    const sayi = new Map();
    const kenar = new Map();
    const duyguSayi = new Map();
    const duyguKenar = new Map();
    komsular = new Map();
    const bagla = (a, b) => {
      if (!komsular.has(a)) komsular.set(a, new Set());
      if (!komsular.has(b)) komsular.set(b, new Set());
      komsular.get(a).add(b);
      komsular.get(b).add(a);
    };
    for (const k of kayitlar) {
      const temalar = [...new Set(kayitTemalari(k))].filter((id) => TEMALAR.some((t) => t.id === id));
      for (const id of temalar) {
        sayi.set(id, (sayi.get(id) || 0) + 1);
        bagla(`r|${k.id}`, `t|${id}`);
      }
      for (let i = 0; i < temalar.length; i++) {
        for (let j = i + 1; j < temalar.length; j++) {
          const anahtar = [temalar[i], temalar[j]].sort().join("|");
          kenar.set(anahtar, (kenar.get(anahtar) || 0) + 1);
          bagla(`t|${temalar[i]}`, `t|${temalar[j]}`);
        }
      }
      if (DUYGULAR.some((d) => d.id === k.duygu)) {
        duyguSayi.set(k.duygu, (duyguSayi.get(k.duygu) || 0) + 1);
        bagla(`r|${k.id}`, `d|${k.duygu}`);
        for (const id of temalar) {
          duyguKenar.set(`${id}|${k.duygu}`, (duyguKenar.get(`${id}|${k.duygu}`) || 0) + 1);
          bagla(`t|${id}`, `d|${k.duygu}`);
        }
      }
    }
    const gorunenIdler = new Set(kayitlar.map((k) => k.id));
    const konum = new Map(duzen.temalar.map((t) => [t.id, t]));
    const duyguKonum = new Map(duzen.duygular.map((d) => [d.id, d]));

    const simdikiler = new Set();
    let gecikme = 0;
    // Yeni öğe ilk kez görünüyorsa "yeni" sınıfı alır; sekme yeni açıldıysa öğeler
    // sırayla, birbirinin ardından belirir.
    const yeniMi = (anahtar, oge) => {
      simdikiler.add(anahtar);
      if (oncekiler.has(anahtar)) return;
      oge.classList.add("yeni");
      if (oncekiler.size === 0) {
        oge.style.animationDelay = `${Math.min(gecikme, 1600)}ms`;
        gecikme += 45;
      }
    };

    // Tema ile duygu arasındaki kesik çizgiler.
    const duyguBaglari = svgOge("g", { class: "evren-duygu-baglari", "aria-hidden": "true" });
    for (const { tema, duygu } of duzen.duyguKenarlari) {
      const w = duyguKenar.get(`${tema}|${duygu}`);
      if (!w || !sayi.has(tema)) continue;
      const yol = kavisliYol(konum.get(tema), duyguKonum.get(duygu), tema + duygu);
      const cizgi = svgOge("path", { d: yol.d, "stroke-width": (0.7 + Math.min(w, 5) * 0.35).toFixed(2) });
      cizgi.dataset.uclar = `t|${tema} d|${duygu}`;
      yeniMi(`dk|${tema}|${duygu}`, cizgi);
      duyguBaglari.append(cizgi);
    }

    const cizgiler = svgOge("g", { class: "evren-cizgiler", "aria-hidden": "true" });
    for (const { a, b } of duzen.kenarlar) {
      const w = kenar.get([a, b].sort().join("|"));
      if (!w) continue;
      const kalinlik = 0.8 + Math.min(w, 5) * 0.7;
      const yol = kavisliYol(konum.get(a), konum.get(b), a + b);
      const cift = svgOge("g");
      cift.dataset.uclar = `t|${a} t|${b}`;
      // Altta geniş ve soluk bir ışık, üstte asıl çizgi.
      cift.append(svgOge("path", { d: yol.d, "stroke-width": (kalinlik * 4).toFixed(1), class: "isik", pathLength: 1 }));
      cift.append(svgOge("path", { d: yol.d, "stroke-width": kalinlik.toFixed(1), class: "cizgi", pathLength: 1 }));
      // Odaklanınca çizginin ortasında kaç rüyada birlikte geçtikleri görünür.
      const agirlik = svgOge("text", { x: yol.orta.x.toFixed(1), y: (yol.orta.y + 4).toFixed(1), "text-anchor": "middle", class: "agirlik" });
      agirlik.textContent = String(w);
      cift.append(agirlik);
      yeniMi(`k|${a}|${b}`, cift);
      cizgiler.append(cift);
    }

    const ruyaGrubu = svgOge("g", { class: "evren-ruyalar" });
    for (const r of duzen.ruyalar) {
      if (!gorunenIdler.has(r.id)) continue;
      const kayit = kayitlar.find((k) => k.id === r.id);
      const grup = svgOge("g", { class: "evren-ruya" });
      // Dokunması kolay olsun diye görünmez, daha büyük bir alan.
      grup.append(svgOge("circle", { cx: r.x, cy: r.y, r: 9, class: "dokunma" }));
      grup.append(svgOge("circle", { cx: r.x, cy: r.y, r: 5, class: "nokta-isik" }));
      grup.append(svgOge("circle", { cx: r.x, cy: r.y, r: 2.6, class: "nokta" }));
      dugumYap(grup, D("Rüya, ", "Dream, ") + `${kisaTarih.format(new Date(kayit.tarih))}: ${ozetle(kayit.metin, 60)}`, "ruya", r.id);
      yeniMi(`r|${r.id}`, grup);
      ruyaGrubu.append(grup);
    }

    // Duygular halkalı gezegen. Hepsi aynı renkte; hangisi olduğu adından okunur.
    const duyguGrubu = svgOge("g", { class: "evren-duygular" });
    for (const d of duzen.duygular) {
      const adet = duyguSayi.get(d.id);
      if (!adet) continue;
      const r = duyguYaricapi(adet);
      const grup = svgOge("g", { class: "evren-duygu" });
      grup.append(svgOge("circle", { cx: d.x, cy: d.y, r: r * 2.6, class: "isilti" }));
      grup.append(svgOge("circle", { cx: d.x, cy: d.y, r: r + 9, class: "dokunma" }));
      grup.append(svgOge("circle", { cx: d.x, cy: d.y, r, class: "govde" }));
      // Halka eğik bir grubun içinde; CSS'teki salınım grubun eğimini bozmasın.
      const egik = svgOge("g", { transform: `rotate(-18 ${d.x.toFixed(1)} ${d.y.toFixed(1)})` });
      egik.append(svgOge("ellipse", { cx: d.x, cy: d.y, rx: (r * 2).toFixed(1), ry: (r * 0.55).toFixed(1), class: "halka" }));
      grup.append(egik);
      const yazi = svgOge("text", { x: d.x, y: d.y + r + 15, "text-anchor": "middle" });
      yazi.textContent = duyguAdi(d.id);
      grup.append(yazi);
      dugumYap(grup, D("Duygu: ", "Feeling: ") + `${duyguAdi(d.id)}, ${ruyaSay(adet)}`, "duygu", d.id);
      yeniMi(`d|${d.id}`, grup);
      duyguGrubu.append(grup);
    }

    const yildizGrubu = svgOge("g", { class: "evren-yildizlar" });
    for (const t of duzen.temalar) {
      const adet = sayi.get(t.id);
      if (!adet) continue;
      const tema = TEMALAR.find((x) => x.id === t.id);
      const r = yildizYaricapi(adet);
      const grup = svgOge("g", { class: "evren-yildiz" });
      grup.append(svgOge("circle", { cx: t.x, cy: t.y, r: r * 3.2, class: "isilti" }));
      grup.append(svgOge("circle", { cx: t.x, cy: t.y, r: r + 7, class: "hale" }));
      const bagSayisi = [...(komsular.get(`t|${t.id}`) || [])].filter((k) => k.startsWith("t|")).length;
      // Birden çok rüyası olan yıldızın dört kollu bir parıltısı var; kollar rüya sayısıyla uzar.
      if (adet > 1) {
        const kol = (r * (1.8 + Math.min(adet, 8) * 0.18)).toFixed(1);
        grup.append(svgOge("path", { d: `M${t.x - kol} ${t.y} H${t.x + Number(kol)} M${t.x} ${t.y - kol} V${t.y + Number(kol)}`, class: "kollar" }));
      }
      grup.append(svgOge("circle", { cx: t.x, cy: t.y, r, class: "govde" }));
      const yazi = svgOge("text", { x: t.x, y: t.y + r + 14, "text-anchor": "middle" });
      adSatirlari(tema.ad).forEach((satir, i) => {
        const parca = svgOge("tspan", { x: t.x, dy: i === 0 ? 0 : 13 });
        parca.textContent = satir;
        yazi.append(parca);
      });
      grup.append(yazi);
      dugumYap(grup, `${tema.ad}, ${ruyaSay(adet)}, ` + D(`${bagSayisi} temayla bağlı`, `linked to ${bagSayisi} ${bagSayisi === 1 ? "theme" : "themes"}`), "tema", t.id);
      yeniMi(`t|${t.id}`, grup);
      yildizGrubu.append(grup);
    }

    arkaPlaniHazirla();
    katman.replaceChildren(duyguBaglari, cizgiler, ruyaGrubu, duyguGrubu, yildizGrubu);
    oncekiler = simdikiler;
    odakla(seciliAnahtar());

    const sonKayit = kayitlar[kayitlar.length - 1];
    kaydiriciEtiket.textContent = sonKayit
      ? D(`${kisaTarih.format(new Date(sonKayit.tarih))} tarihine kadar ${kayitlar.length} rüya`, `${ruyaSay(kayitlar.length)} up to ${kisaTarih.format(new Date(sonKayit.tarih))}`)
      : "";
    istatistikCiz(kayitlar, sayi, kenar, duyguSayi);
    yaziliCiz(sayi, kenar, duyguSayi, duyguKenar);
  }

  // En çok temayla bağlı tema; eşitlikte listede önce gelen.
  function enBaglantili(sayi) {
    let en = null;
    for (const t of TEMALAR) {
      if (!sayi.has(t.id)) continue;
      const bag = [...(komsular.get(`t|${t.id}`) || [])].filter((k) => k.startsWith("t|")).length;
      if (!en || bag > en.bag) en = { tema: t, bag };
    }
    return en && en.bag > 0 ? en : null;
  }

  function istatistikCiz(kayitlar, sayi, kenar, duyguSayi) {
    const satirlar = [
      [D("Rüya", "Dreams"), String(kayitlar.length)],
      [D("Tema", "Themes"), String(sayi.size)],
      [D("Duygu", "Feelings"), String(duyguSayi.size)],
      [D("Bağ", "Links"), String(kenar.size)],
    ];
    const en = enBaglantili(sayi);
    if (en) satirlar.push([D("En bağlantılı", "Most linked"), `${en.tema.ad} (${en.bag})`]);
    if (kayitlar.length) satirlar.push([D("İlk rüya", "First dream"), kisaTarih.format(new Date(kayitlar[0].tarih))]);
    istatistik.replaceChildren(...satirlar.map(([ad, deger]) => {
      const kutu = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = ad;
      const dd = document.createElement("dd");
      dd.textContent = deger;
      kutu.append(dt, dd);
      return kutu;
    }));
  }

  function yaziliCiz(sayi, kenar, duyguSayi, duyguKenar) {
    const temaAdi = (id) => TEMALAR.find((x) => x.id === id).ad;
    const satirlar = TEMALAR.filter((t) => sayi.get(t.id)).sort((a, b) => sayi.get(b.id) - sayi.get(a.id)).map((t) => {
      const komsuTemalar = [...kenar].filter(([k]) => k.split("|").includes(t.id))
        .map(([k, w]) => `${temaAdi(k.split("|").find((id) => id !== t.id))} (${w})`);
      const duygular = [...duyguKenar].filter(([k]) => k.split("|")[0] === t.id)
        .map(([k, w]) => `${duyguAdi(k.split("|")[1])} (${w})`);
      const satir = document.createElement("li");
      satir.textContent = `${t.ad}: ${ruyaSay(sayi.get(t.id))}.` +
        (komsuTemalar.length ? D(" Birlikte geçtiği temalar: ", " Appears with: ") + `${komsuTemalar.join(", ")}.` : "") +
        (duygular.length ? D(" Duygular: ", " Feelings: ") + `${duygular.join(", ")}.` : "");
      return satir;
    });
    for (const d of DUYGULAR.filter((x) => duyguSayi.has(x.id))) {
      const satir = document.createElement("li");
      satir.textContent = D("Duygu, ", "Feeling, ") + `${d.ad}: ${ruyaSay(duyguSayi.get(d.id))}.`;
      satirlar.push(satir);
    }
    yaziliListe.replaceChildren(...satirlar);
  }

  function dugme(yazi, islem) {
    const d = document.createElement("button");
    d.type = "button";
    d.className = "ikincil";
    d.textContent = yazi;
    d.addEventListener("click", islem);
    return d;
  }

  // Sayım haritasını "Ad (sayı)" listesine çevirir, en çok olan başta, en fazla n tane.
  function siraliListe(harita, adi, n = 4) {
    return [...harita].sort((a, b) => b[1] - a[1]).slice(0, n).map(([id, s]) => `${adi(id)} (${s})`).join(", ");
  }

  function ayrintiyiCiz() {
    if (!secili) {
      ayrinti.replaceChildren();
      ayrinti.hidden = true;
      return;
    }
    ayrinti.hidden = false;
    const kayitlar = gorunenKayitlar();
    const ust = document.createElement("p");
    ust.className = "evren-ayrinti-tur";
    const baslik = document.createElement("h3");
    const bilgi = document.createElement("p");
    const dugmeler = document.createElement("div");
    dugmeler.className = "evren-dugmeler";
    const temaAdi = (id) => TEMALAR.find((t) => t.id === id).ad;

    if (secili.tur === "tema") {
      const tema = TEMALAR.find((t) => t.id === secili.id);
      const buTema = kayitlar.filter((k) => kayitTemalari(k).includes(tema.id));
      ust.textContent = D("Tema yıldızı", "Theme star");
      baslik.textContent = tema.ad;
      const parcalar = [`${ruyaSay(buTema.length)}.`];
      if (buTema.length) {
        const ilk = kisaTarih.format(new Date(buTema[0].tarih));
        const son = kisaTarih.format(new Date(buTema[buTema.length - 1].tarih));
        parcalar.push(D(`İlki ${ilk}, sonuncusu ${son}.`, `First on ${ilk}, last on ${son}.`));
      }
      const { tema: birlikte, duygu } = sayimlar(buTema);
      birlikte.delete(tema.id);
      birlikte.delete(YOK);
      duygu.delete(YOK);
      if (birlikte.size) parcalar.push(D("Birlikte geçtiği temalar: ", "Appears with: ") + `${siraliListe(birlikte, temaAdi)}.`);
      if (duygu.size) parcalar.push(D("Seçtiğin duygular: ", "Feelings you picked: ") + `${siraliListe(duygu, duyguAdi)}.`);
      bilgi.textContent = parcalar.join(" ");
      dugmeler.append(
        dugme(D("Bu temadaki rüyaları gör", "See dreams with this theme"), () => temaRuyalari(tema.id)),
        dugme(D("Önerilere bak", "See suggestions"), () => temaOnerileri(tema.id)),
      );
    } else if (secili.tur === "duygu") {
      const buDuygu = kayitlar.filter((k) => k.duygu === secili.id);
      ust.textContent = D("Duygu gezegeni", "Feeling planet");
      baslik.textContent = duyguAdi(secili.id);
      const { tema } = sayimlar(buDuygu);
      tema.delete(YOK);
      bilgi.textContent = D(`${buDuygu.length} rüyada bu duyguyu seçtin.`, `You picked this feeling in ${ruyaSay(buDuygu.length)}.`) +
        (tema.size ? D(" En sık birlikte geçtiği temalar: ", " Themes it appears with most: ") + `${siraliListe(tema, temaAdi)}.` : "");
      dugmeler.append(dugme(D("Bu duygudaki rüyaları gör", "See dreams with this feeling"), () => duyguRuyalari(secili.id)));
    } else {
      const kayit = kayitlar.find((k) => k.id === secili.id);
      if (!kayit) { secili = null; ayrintiyiCiz(); return; }
      ust.textContent = D("Rüya", "Dream");
      baslik.textContent = kisaTarih.format(new Date(kayit.tarih));
      const adlar = kayitTemalari(kayit).map((id) => TEMALAR.find((t) => t.id === id)).filter(Boolean).map((t) => t.ad);
      bilgi.textContent = ozetle(kayit.metin, 200) + (adlar.length ? D(" Temalar: ", " Themes: ") + `${adlar.join(", ")}.` : "") +
        (duyguAdi(kayit.duygu) ? D(" Duygu: ", " Feeling: ") + `${duyguAdi(kayit.duygu)}.` : "");
      dugmeler.append(dugme(D("Rüyayı aç", "Open dream"), () => ruyaAc(kayit.id)));
    }
    const kapat = document.createElement("button");
    kapat.type = "button";
    kapat.className = "evren-kapat";
    kapat.setAttribute("aria-label", D("Ayrıntıyı kapat", "Close details"));
    kapat.textContent = "×";
    kapat.addEventListener("click", () => { secili = null; haritayiCiz(); ayrintiyiCiz(); });
    ayrinti.replaceChildren(kapat, ust, baslik, bilgi, dugmeler);
  }

  // Yakınlaştırma: viewBox küçülür, harita sürüklenerek gezilir.
  let goruntu = { x: 0, y: 0, g: boyut };
  function goruntuyuUygula() {
    const enAz = boyut / 4;
    goruntu.g = Math.min(boyut, Math.max(enAz, goruntu.g));
    goruntu.x = Math.min(boyut - goruntu.g, Math.max(0, goruntu.x));
    goruntu.y = Math.min(boyut - goruntu.g, Math.max(0, goruntu.y));
    svg.setAttribute("viewBox", `${goruntu.x.toFixed(1)} ${goruntu.y.toFixed(1)} ${goruntu.g.toFixed(1)} ${goruntu.g.toFixed(1)}`);
    const yakin = goruntu.g < boyut - 0.5;
    sahne.classList.toggle("yakin", yakin);
    sigdir.disabled = !yakin;
    uzaklas.disabled = !yakin;
    yakinlas.disabled = goruntu.g <= enAz + 0.5;
  }
  function olcekle(kat) {
    const ox = goruntu.x + goruntu.g / 2;
    const oy = goruntu.y + goruntu.g / 2;
    goruntu.g *= kat;
    goruntu.x = ox - goruntu.g / 2;
    goruntu.y = oy - goruntu.g / 2;
    goruntuyuUygula();
  }
  const yakinlas = yakinlikDugmesi("+", D("Yakınlaştır", "Zoom in"), () => olcekle(0.7));
  const uzaklas = yakinlikDugmesi("−", D("Uzaklaştır", "Zoom out"), () => olcekle(1 / 0.7));
  const sigdir = yakinlikDugmesi(D("Sığdır", "Fit"), D("Haritanın tamamını göster", "Show the whole map"), () => { goruntu = { x: 0, y: 0, g: boyut }; goruntuyuUygula(); });

  let surukleme = null;
  let suruklendi = false;
  svg.addEventListener("pointerdown", (olay) => {
    if (!sahne.classList.contains("yakin") || olay.button !== 0) return;
    surukleme = { x: olay.clientX, y: olay.clientY, gx: goruntu.x, gy: goruntu.y, id: olay.pointerId };
    suruklendi = false;
  });
  svg.addEventListener("pointermove", (olay) => {
    if (!surukleme || olay.pointerId !== surukleme.id) return;
    const dx = olay.clientX - surukleme.x;
    const dy = olay.clientY - surukleme.y;
    if (!suruklendi && Math.hypot(dx, dy) < 5) return;
    if (!suruklendi) { suruklendi = true; svg.setPointerCapture(olay.pointerId); }
    const olcek = goruntu.g / svg.getBoundingClientRect().width;
    goruntu.x = surukleme.gx - dx * olcek;
    goruntu.y = surukleme.gy - dy * olcek;
    goruntuyuUygula();
  });
  const birak = () => { surukleme = null; };
  svg.addEventListener("pointerup", birak);
  svg.addEventListener("pointercancel", birak);

  svg.addEventListener("click", (olay) => {
    if (suruklendi) { suruklendi = false; return; }
    const grup = olay.target.closest("[data-tur]");
    if (grup) sec(grup.dataset.tur, grup.dataset.id);
  });
  svg.addEventListener("keydown", (olay) => {
    if (olay.key !== "Enter" && olay.key !== " ") return;
    const grup = olay.target.closest("[data-tur]");
    if (!grup) return;
    olay.preventDefault();
    sec(grup.dataset.tur, grup.dataset.id);
    // Yeniden çizimden sonra odak aynı yıldızda kalsın.
    svg.querySelector(`[data-tur="${grup.dataset.tur}"][data-id="${CSS.escape(grup.dataset.id)}"]`)?.focus();
  });
  // Üzerine gelince ya da klavyeyle odaklanınca komşular öne çıkar.
  const gecici = (olay) => {
    const grup = olay.target.closest?.("[data-anahtar]");
    odakla(grup ? grup.dataset.anahtar : seciliAnahtar());
  };
  // Açılış animasyonu bitince "yeni" sınıfı kalkar; yoksa animasyonun son karesi
  // odaktaki soluklaştırmayı ezer.
  katman.addEventListener("animationend", (olay) => {
    if (!["evren-dogus", "evren-belir", "evren-ciz"].includes(olay.animationName)) return;
    const oge = olay.target.closest(".yeni");
    if (oge) { oge.classList.remove("yeni"); oge.style.animationDelay = ""; }
  });
  katman.addEventListener("pointerover", gecici);
  katman.addEventListener("focusin", gecici);
  katman.addEventListener("pointerleave", () => odakla(seciliAnahtar()));
  katman.addEventListener("focusout", () => odakla(seciliAnahtar()));

  function durdur() {
    if (oynatici) clearInterval(oynatici);
    oynatici = null;
    oynat.textContent = D("Oynat", "Play");
  }

  kaydirici.addEventListener("input", () => {
    durdur();
    haritayiCiz();
    ayrintiyiCiz();
  });

  // Evrenin ilk rüyadan bugüne nasıl oluştuğunu adım adım gösterir.
  oynat.addEventListener("click", () => {
    if (oynatici) { durdur(); return; }
    const son = tumKayitlar.length;
    const azHareket = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (azHareket) { kaydirici.value = String(son); haritayiCiz(); return; }
    if (Number(kaydirici.value) >= son) kaydirici.value = "1";
    oynat.textContent = D("Durdur", "Stop");
    haritayiCiz();
    // Her adımda yeni yıldızın belirme animasyonu görünsün diye adımlar çok kısa değil.
    const bekleme = Math.max(260, Math.min(700, 6000 / son));
    oynatici = setInterval(() => {
      kaydirici.value = String(Number(kaydirici.value) + 1);
      haritayiCiz();
      if (Number(kaydirici.value) >= son) durdur();
    }, bekleme);
  });

  function katmanlariUygula() {
    svg.classList.toggle("duygusuz", !katmanSecimi.duygular.checked);
    svg.classList.toggle("ruyasiz", !katmanSecimi.ruyalar.checked);
    if (secili && ((secili.tur === "duygu" && !katmanSecimi.duygular.checked) || (secili.tur === "ruya" && !katmanSecimi.ruyalar.checked))) {
      secili = null;
      haritayiCiz();
      ayrintiyiCiz();
    }
  }
  for (const girdi of Object.values(katmanSecimi)) girdi.addEventListener("change", katmanlariUygula);

  // Seçilen döneme giren rüyalarla haritayı baştan kurar.
  function doneminiKur() {
    durdur();
    const donem = EVREN_DONEMLERI.find((d) => d.id === donemKutusu.querySelector("input:checked").value);
    const sinir = donem.gun === null ? null : new Date(Date.now() - donem.gun * 86400000).toISOString();
    tumKayitlar = sinir ? haritalik.filter((k) => k.tarih >= sinir) : haritalik;
    const bos = tumKayitlar.length === 0;
    donemBos.hidden = !bos;
    for (const oge of [sahne, zaman, istatistik, lejant, yaziliHal]) oge.hidden = bos;
    if (bos) { secili = null; ayrintiyiCiz(); return; }
    const temaSayisi = new Set(tumKayitlar.flatMap(kayitTemalari)).size;
    const duyguSayisi = new Set(tumKayitlar.map((k) => k.duygu).filter((d) => DUYGULAR.some((x) => x.id === d))).size;
    // Geniş ekranda harita büyütülerek gösterildiği için çizim alanı da büyür;
    // yoksa yazılar iri durur ve yıldızların arası boş kalır.
    const genis = Math.min(1.45, Math.max(1, (kok.clientWidth || 360) / 440));
    boyut = Math.round((evrenBoyutu(temaSayisi + Math.ceil(duyguSayisi / 2)) * genis) / 10) * 10;
    goruntu = { x: 0, y: 0, g: boyut };
    goruntuyuUygula();
    oncekiler = new Set(); // harita her kurulduğunda evren yeniden doğar
    duzen = evrenDuzeni(tumKayitlar, boyut, boyut, genis);
    kaydirici.max = String(tumKayitlar.length);
    kaydirici.value = String(tumKayitlar.length);
    zaman.hidden = tumKayitlar.length < 2;
    if (secili && secili.tur === "ruya" && !tumKayitlar.some((k) => k.id === secili.id)) secili = null;
    haritayiCiz();
    ayrintiyiCiz();
  }
  donemKutusu.addEventListener("change", doneminiKur);

  // Haritaya girebilen (en az bir teması olan) rüyalar, eskiden yeniye.
  // Döneme bakmadan kaç rüyanın haritaya girebildiğini döndürür.
  function ciz() {
    haritalik = kayitlariAl()
      .filter((k) => kayitTemalari(k).some((id) => TEMALAR.some((t) => t.id === id)))
      .sort((a, b) => a.tarih.localeCompare(b.tarih));
    kok.hidden = haritalik.length === 0;
    if (haritalik.length === 0) return 0;
    doneminiKur();
    katmanlariUygula();
    return haritalik.length;
  }

  return { ciz };
}

// Haritanın altındaki gösterge: her işaretin ne anlama geldiği.
function lejantYap() {
  const liste = document.createElement("ul");
  liste.className = "evren-lejant";
  const ornek = (cizim, yazi) => {
    const satir = document.createElement("li");
    const s = svgOge("svg", { viewBox: "0 0 28 20", width: 28, height: 20, "aria-hidden": "true", class: "lejant-ornek" });
    cizim(s);
    const metin = document.createElement("span");
    metin.textContent = yazi;
    satir.append(s, metin);
    liste.append(satir);
  };
  ornek((s) => s.append(svgOge("circle", { cx: 14, cy: 10, r: 6, class: "lj-yildiz" })), D("Tema yıldızı: büyüdükçe o temada daha çok rüya", "Theme star: the bigger it is, the more dreams with that theme"));
  ornek((s) => {
    s.append(svgOge("circle", { cx: 14, cy: 10, r: 4.5, class: "lj-gezegen" }));
    s.append(svgOge("ellipse", { cx: 14, cy: 10, rx: 10, ry: 2.8, transform: "rotate(-18 14 10)", class: "lj-halka" }));
  }, D("Duygu gezegeni: rüyada seçtiğin duygu", "Feeling planet: the feeling you picked for the dream"));
  ornek((s) => s.append(svgOge("circle", { cx: 14, cy: 10, r: 2.6, class: "lj-ruya" })), D("Rüya", "Dream"));
  ornek((s) => s.append(svgOge("path", { d: "M2 14 Q14 2 26 14", class: "lj-bag" })), D("Aynı rüyada geçen temalar; kalınlaştıkça daha çok rüyada", "Themes in the same dream; thicker means more dreams"));
  ornek((s) => s.append(svgOge("path", { d: "M2 14 Q14 4 26 14", class: "lj-duygu-bag" })), D("Tema ile o rüyalarda seçtiğin duygu", "A theme and the feeling you picked in those dreams"));
  return liste;
}

// Sonuç ekranındaki küçük yıldız haritası. temalar: [{ id, ad }], en çok eşleşen önce.
function takimyildizCiz(temalar, genislik = 340, yukseklik = 150) {
  const duzen = takimyildizDuzeni(temalar.map((t) => t.id), genislik, yukseklik);
  const adlar = duzen.map((y) => temalar.find((t) => t.id === y.id).ad);
  const svg = svgOge("svg", {
    viewBox: `0 0 ${genislik} ${yukseklik}`,
    class: "takimyildiz-svg",
    role: "img",
    "aria-label": D("Bu rüyada bulunan temalar: ", "Themes found in this dream: ") + adlar.join(", "),
  });

  // Atlas çizgileri: iç içe iki çember ve iki eksen.
  const izgara = svgOge("g", { class: "takimyildiz-izgara", "aria-hidden": "true" });
  const ox = genislik / 2, oy = yukseklik / 2;
  izgara.append(
    svgOge("circle", { cx: ox, cy: oy, r: yukseklik * 0.47 }),
    svgOge("circle", { cx: ox, cy: oy, r: yukseklik * 0.31 }),
    svgOge("line", { x1: ox - yukseklik * 0.6, y1: oy, x2: ox + yukseklik * 0.6, y2: oy }),
    svgOge("line", { x1: ox, y1: 0, x2: ox, y2: yukseklik }),
  );
  svg.append(izgara);

  const cizgiler = svgOge("g", { class: "takimyildiz-cizgi", "aria-hidden": "true" });
  for (let i = 1; i < duzen.length; i++) {
    cizgiler.append(svgOge("line", { x1: duzen[i - 1].x, y1: duzen[i - 1].y, x2: duzen[i].x, y2: duzen[i].y }));
  }
  svg.append(cizgiler);

  duzen.forEach((y, i) => {
    const grup = svgOge("g", { class: "takimyildiz-yildiz", "aria-hidden": "true" });
    if (i === 0) grup.append(svgOge("circle", { cx: y.x, cy: y.y, r: y.r * 2, class: "hale" }));
    grup.append(svgOge("circle", { cx: y.x, cy: y.y, r: y.r, class: "govde" }));

    const satirlar = adSatirlari(adlar[i], 16);
    const ustte = y.y < yukseklik / 2;
    const yazi = svgOge("text", {
      "text-anchor": y.x < genislik / 3 ? "start" : y.x > (genislik * 2) / 3 ? "end" : "middle",
    });
    const kenar = y.x < genislik / 3 ? -y.r : y.x > (genislik * 2) / 3 ? y.r : 0;
    satirlar.forEach((satir, s) => {
      const tspan = svgOge("tspan", {
        x: y.x + kenar,
        y: ustte ? y.y - y.r - 8 - 17 * (satirlar.length - 1 - s) : y.y + y.r + 18 + 17 * s,
      });
      tspan.textContent = satir;
      yazi.append(tspan);
    });
    grup.append(yazi);
    svg.append(grup);
  });
  return svg;
}
