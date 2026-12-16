// Rüya evreni: kaydedilen rüyalar temalarına göre bir gökyüzü haritasında toplanır.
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

// Arka plandaki soluk yıldızlar. Her seferinde aynı yerde dursunlar diye sabit bir dizi.
function arkaPlanYildizlari(boyut) {
  const grup = svgOge("g", { class: "evren-arka", "aria-hidden": "true" });
  let tohum = 7;
  const sonraki = () => { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; };
  for (let i = 0; i < 70; i++) {
    grup.append(svgOge("circle", { cx: (sonraki() * boyut).toFixed(1), cy: (sonraki() * boyut).toFixed(1), r: (0.4 + sonraki() * 0.8).toFixed(2) }));
  }
  return grup;
}

const kisaTarih = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" });

// kok: haritanın çizileceği kutu.
// kayitlariAl(): güncel rüyalar. temaRuyalari(id): Dump'ı o temayla aç.
// temaOnerileri(id): o temanın önerilerini göster. ruyaAc(id): rüyayı aç.
function evrenKur(kok, { kayitlariAl, temaRuyalari, temaOnerileri, ruyaAc }) {
  let boyut = evrenBoyutu(0);
  const svg = svgOge("svg", { viewBox: `0 0 ${boyut} ${boyut}`, class: "evren-svg", role: "group", "aria-label": "Rüya evreni haritası" });
  const zaman = document.createElement("div");
  zaman.className = "evren-zaman";
  const oynat = document.createElement("button");
  oynat.type = "button";
  oynat.className = "ikincil";
  oynat.textContent = "Oynat";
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

  const yaziliHal = document.createElement("details");
  yaziliHal.className = "evren-yazili";
  const ozet = document.createElement("summary");
  ozet.textContent = "Haritanın yazılı hâli";
  const yaziliListe = document.createElement("ul");
  yaziliHal.append(ozet, yaziliListe);

  kok.replaceChildren(svg, zaman, ayrinti, yaziliHal);

  let tumKayitlar = [];   // eskiden yeniye
  let duzen = null;
  let secili = null;      // { tur: "tema" | "ruya", id }
  let oynatici = null;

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
    if (secili && secili.tur === tur && secili.id === id) grup.setAttribute("aria-pressed", "true");
    const baslik = svgOge("title");
    baslik.textContent = etiket;
    grup.prepend(baslik);
  }

  function haritayiCiz() {
    const kayitlar = gorunenKayitlar();
    const sayi = new Map();
    const kenar = new Map();
    for (const k of kayitlar) {
      const temalar = [...new Set(kayitTemalari(k))];
      for (const id of temalar) sayi.set(id, (sayi.get(id) || 0) + 1);
      for (let i = 0; i < temalar.length; i++) {
        for (let j = i + 1; j < temalar.length; j++) {
          const anahtar = [temalar[i], temalar[j]].sort().join("|");
          kenar.set(anahtar, (kenar.get(anahtar) || 0) + 1);
        }
      }
    }
    const gorunenIdler = new Set(kayitlar.map((k) => k.id));
    const konum = new Map(duzen.temalar.map((t) => [t.id, t]));

    const cizgiler = svgOge("g", { class: "evren-cizgiler", "aria-hidden": "true" });
    for (const { a, b } of duzen.kenarlar) {
      const w = kenar.get([a, b].sort().join("|"));
      if (!w) continue;
      const ta = konum.get(a);
      const tb = konum.get(b);
      const vurgulu = secili && secili.tur === "tema" && (secili.id === a || secili.id === b);
      cizgiler.append(svgOge("line", {
        x1: ta.x, y1: ta.y, x2: tb.x, y2: tb.y,
        "stroke-width": (0.8 + Math.min(w, 5) * 0.7).toFixed(1),
        class: vurgulu ? "vurgulu" : "",
      }));
    }

    const ruyaGrubu = svgOge("g", { class: "evren-ruyalar" });
    for (const r of duzen.ruyalar) {
      if (!gorunenIdler.has(r.id)) continue;
      const kayit = kayitlar.find((k) => k.id === r.id);
      const grup = svgOge("g", { class: "evren-ruya" });
      // Dokunması kolay olsun diye görünmez, daha büyük bir alan.
      grup.append(svgOge("circle", { cx: r.x, cy: r.y, r: 9, class: "dokunma" }));
      grup.append(svgOge("circle", { cx: r.x, cy: r.y, r: 2.6, class: "nokta" }));
      dugumYap(grup, `Rüya, ${kisaTarih.format(new Date(kayit.tarih))}: ${ozetle(kayit.metin, 60)}`, "ruya", r.id);
      ruyaGrubu.append(grup);
    }

    const yildizGrubu = svgOge("g", { class: "evren-yildizlar" });
    for (const t of duzen.temalar) {
      const adet = sayi.get(t.id);
      if (!adet) continue;
      const tema = TEMALAR.find((x) => x.id === t.id);
      const r = yildizYaricapi(adet);
      const grup = svgOge("g", { class: "evren-yildiz" });
      grup.append(svgOge("circle", { cx: t.x, cy: t.y, r: r + 7, class: "hale" }));
      grup.append(svgOge("circle", { cx: t.x, cy: t.y, r, class: "govde" }));
      const yazi = svgOge("text", { x: t.x, y: t.y + r + 14, "text-anchor": "middle" });
      adSatirlari(tema.ad).forEach((satir, i) => {
        const parca = svgOge("tspan", { x: t.x, dy: i === 0 ? 0 : 13 });
        parca.textContent = satir;
        yazi.append(parca);
      });
      grup.append(yazi);
      dugumYap(grup, `${tema.ad}, ${adet} rüya`, "tema", t.id);
      yildizGrubu.append(grup);
    }

    svg.replaceChildren(arkaPlanYildizlari(boyut), cizgiler, ruyaGrubu, yildizGrubu);

    const sonKayit = kayitlar[kayitlar.length - 1];
    kaydiriciEtiket.textContent = sonKayit
      ? `${kisaTarih.format(new Date(sonKayit.tarih))} tarihine kadar ${kayitlar.length} rüya`
      : "";
    yaziliCiz(sayi, kenar);
  }

  function yaziliCiz(sayi, kenar) {
    const satirlar = TEMALAR.filter((t) => sayi.get(t.id)).sort((a, b) => sayi.get(b.id) - sayi.get(a.id)).map((t) => {
      const komsular = [...kenar].filter(([k]) => k.split("|").includes(t.id))
        .map(([k, w]) => `${TEMALAR.find((x) => x.id === k.split("|").find((id) => id !== t.id)).ad} (${w})`);
      const satir = document.createElement("li");
      satir.textContent = `${t.ad}: ${sayi.get(t.id)} rüya` + (komsular.length ? `. Birlikte geçtiği temalar: ${komsular.join(", ")}.` : ".");
      return satir;
    });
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

  function ayrintiyiCiz() {
    if (!secili) {
      ayrinti.replaceChildren();
      ayrinti.hidden = true;
      return;
    }
    ayrinti.hidden = false;
    const kayitlar = gorunenKayitlar();
    const baslik = document.createElement("h3");
    const bilgi = document.createElement("p");
    const dugmeler = document.createElement("div");
    dugmeler.className = "evren-dugmeler";

    if (secili.tur === "tema") {
      const tema = TEMALAR.find((t) => t.id === secili.id);
      const buTema = kayitlar.filter((k) => kayitTemalari(k).includes(tema.id));
      baslik.textContent = tema.ad;
      const parcalar = [`${buTema.length} rüya.`];
      if (buTema.length) {
        parcalar.push(`İlki ${kisaTarih.format(new Date(buTema[0].tarih))}, sonuncusu ${kisaTarih.format(new Date(buTema[buTema.length - 1].tarih))}.`);
      }
      const { tema: birlikte, duygu } = sayimlar(buTema);
      birlikte.delete(tema.id);
      birlikte.delete(YOK);
      const komsu = enSik(birlikte, TEMALAR.map((t) => t.id));
      if (komsu) parcalar.push(`En sık birlikte geçtiği tema: ${TEMALAR.find((t) => t.id === komsu.id).ad} (${komsu.sayi}).`);
      const enDuygu = enSik(duygu, DUYGULAR.map((d) => d.id));
      if (enDuygu) parcalar.push(`En sık seçtiğin duygu: ${duyguAdi(enDuygu.id)} (${enDuygu.sayi}).`);
      bilgi.textContent = parcalar.join(" ");
      dugmeler.append(
        dugme("Bu temadaki rüyaları gör", () => temaRuyalari(tema.id)),
        dugme("Önerilere bak", () => temaOnerileri(tema.id)),
      );
    } else {
      const kayit = kayitlar.find((k) => k.id === secili.id);
      if (!kayit) { secili = null; ayrintiyiCiz(); return; }
      baslik.textContent = kisaTarih.format(new Date(kayit.tarih));
      const adlar = kayitTemalari(kayit).map((id) => TEMALAR.find((t) => t.id === id)).filter(Boolean).map((t) => t.ad);
      bilgi.textContent = ozetle(kayit.metin, 200) + (adlar.length ? ` Temalar: ${adlar.join(", ")}.` : "") +
        (duyguAdi(kayit.duygu) ? ` Duygu: ${duyguAdi(kayit.duygu)}.` : "");
      dugmeler.append(dugme("Rüyayı aç", () => ruyaAc(kayit.id)));
    }
    ayrinti.replaceChildren(baslik, bilgi, dugmeler);
  }

  svg.addEventListener("click", (olay) => {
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

  function durdur() {
    if (oynatici) clearInterval(oynatici);
    oynatici = null;
    oynat.textContent = "Oynat";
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
    oynat.textContent = "Durdur";
    haritayiCiz();
    const bekleme = Math.max(120, Math.min(600, 4000 / son));
    oynatici = setInterval(() => {
      kaydirici.value = String(Number(kaydirici.value) + 1);
      haritayiCiz();
      if (Number(kaydirici.value) >= son) durdur();
    }, bekleme);
  });

  // Haritaya girebilen (en az bir teması olan) rüyalar, eskiden yeniye.
  function ciz() {
    durdur();
    tumKayitlar = kayitlariAl()
      .filter((k) => kayitTemalari(k).some((id) => TEMALAR.some((t) => t.id === id)))
      .sort((a, b) => a.tarih.localeCompare(b.tarih));
    kok.hidden = tumKayitlar.length === 0;
    if (tumKayitlar.length === 0) return 0;
    const temaSayisi = new Set(tumKayitlar.flatMap(kayitTemalari)).size;
    boyut = evrenBoyutu(temaSayisi);
    svg.setAttribute("viewBox", `0 0 ${boyut} ${boyut}`);
    duzen = evrenDuzeni(tumKayitlar, boyut, boyut);
    kaydirici.max = String(tumKayitlar.length);
    kaydirici.value = String(tumKayitlar.length);
    zaman.hidden = tumKayitlar.length < 2;
    if (secili && secili.tur === "ruya" && !tumKayitlar.some((k) => k.id === secili.id)) secili = null;
    haritayiCiz();
    ayrintiyiCiz();
    return tumKayitlar.length;
  }

  return { ciz };
}

// Sonuç ekranındaki küçük yıldız haritası. temalar: [{ id, ad }], en çok eşleşen önce.
function takimyildizCiz(temalar, genislik = 340, yukseklik = 150) {
  const duzen = takimyildizDuzeni(temalar.map((t) => t.id), genislik, yukseklik);
  const adlar = duzen.map((y) => temalar.find((t) => t.id === y.id).ad);
  const svg = svgOge("svg", {
    viewBox: `0 0 ${genislik} ${yukseklik}`,
    class: "takimyildiz-svg",
    role: "img",
    "aria-label": "Bu rüyada bulunan temalar: " + adlar.join(", "),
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
