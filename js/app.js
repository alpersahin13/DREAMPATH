// DreamPath arayüzü.
// Formdan rüyayı alır, eslestir() ile temaları bulur, sonuçları sayfaya çizer.
//
// Güvenlik: Kullanıcının yazdığı metin sayfaya sadece textContent ve createTextNode
// ile girer. innerHTML hiç kullanılmıyor, yani rüyaya yazılan bir <script> ya da
// <img onerror> etiketi çalışmaz, düz yazı olarak görünür.

(function () {
  "use strict";

  const TUR_SIRASI = ["kitap", "film", "sarki", "oyun"];

  const form = document.getElementById("ruya-formu");
  const kutu = document.getElementById("ruya");
  const sonuc = document.getElementById("sonuc");
  const durum = document.getElementById("durum");
  const vurguluBlok = document.getElementById("vurgulu-blok");
  const vurgulu = document.getElementById("vurgulu");
  const temaListesi = document.getElementById("tema-listesi");
  const takimyildiz = document.getElementById("takimyildiz");

  // "Bu gece ne gördün?" başlığının üstündeki tarih: "Salı, 16 Aralık".
  const simdi = new Date();
  document.getElementById("bugun").textContent =
    simdi.toLocaleDateString(YEREL, { weekday: "long" }) + ", " +
    simdi.toLocaleDateString(YEREL, { day: "numeric", month: "long" });
  const temaKalibi = document.getElementById("tema-kalibi");
  const eserKalibi = document.getElementById("eser-kalibi");
  const dumpListesi = document.getElementById("dump-listesi");
  const dumpBos = document.getElementById("dump-bos");
  const dumpTemizle = document.getElementById("dump-temizle");
  const dumpKalibi = document.getElementById("dump-kalibi");
  const duyguSecenekleri = document.getElementById("duygu-secenekleri");
  const filtreKutusu = document.getElementById("dump-filtre");
  const filtreBas = document.getElementById("filtre-bas");
  const filtreSon = document.getElementById("filtre-son");
  const filtreTema = document.getElementById("filtre-tema");
  const filtreDuygu = document.getElementById("filtre-duygu");
  const filtreOzet = document.getElementById("filtre-ozet");
  const filtreTemizle = document.getElementById("filtre-temizle");
  const filtreBos = document.getElementById("filtre-bos");

  // Dream Dump'tan açılan rüyanın kimliği. Metni değişmeden yeniden gönderilirse
  // yeni kayıt açılmaz, o kaydın duygusu ve temaları güncellenir.
  let acikKayitId = null;

  // Sekmeler. Adres çubuğundaki #dump gibi bir parça hangi bölümün açık olduğunu
  // söyler; böylece telefondaki geri tuşu da bir önceki bölüme döner.
  const paneller = [...document.querySelectorAll("[data-panel]")];
  const sekmeBaglantilari = [...document.querySelectorAll("[data-sekme]")];
  const SEKMELER = paneller.map((p) => p.dataset.panel);
  let acikSekme = null;

  function sekmeyiGoster(ad) {
    if (!SEKMELER.includes(ad)) ad = SEKMELER[0];
    if (ad === acikSekme) return;
    const ilkAcilis = acikSekme === null;
    acikSekme = ad;
    for (const panel of paneller) panel.hidden = panel.dataset.panel !== ad;
    for (const baglanti of sekmeBaglantilari) {
      if (baglanti.dataset.sekme === ad) baglanti.setAttribute("aria-current", "page");
      else baglanti.removeAttribute("aria-current");
    }
    if (!ilkAcilis) window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent("dreampath:sekme", { detail: ad }));
  }

  // Kod içinden sekme değiştirmek için. Adres değişince hashchange de gelebilir,
  // ama sekme zaten açık olduğu için ikinci kez çizilmez.
  function sekmeyeGit(ad) {
    if (location.hash !== "#" + ad) history.pushState(null, "", "#" + ad);
    sekmeyiGoster(ad);
  }

  const hashtenSekme = () => decodeURIComponent(location.hash.slice(1));
  window.addEventListener("hashchange", () => sekmeyiGoster(hashtenSekme()));
  window.addEventListener("popstate", () => sekmeyiGoster(hashtenSekme()));

  const tarihBicimi = new Intl.DateTimeFormat(YEREL, {
    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
  const gunBicimi = new Intl.DateTimeFormat(YEREL, { day: "numeric", month: "long", year: "numeric" });

  function dumpSatiri(kayit) {
    const satir = dumpKalibi.content.firstElementChild.cloneNode(true);
    satir.dataset.id = kayit.id;
    const zaman = satir.querySelector(".dump-tarih");
    const tarih = new Date(kayit.tarih);
    zaman.dateTime = kayit.tarih;
    zaman.textContent = Number.isNaN(tarih.getTime()) ? "" : (kayit.saatsiz ? gunBicimi : tarihBicimi).format(tarih);
    satir.querySelector(".dump-ozet").textContent = ozetle(kayit.metin);
    const adlar = (Array.isArray(kayit.temalar) ? kayit.temalar : [])
      .map((id) => TEMALAR.find((t) => t.id === id))
      .filter(Boolean)
      .map((t) => t.ad);
    satir.querySelector(".dump-temalar").textContent = adlar.length ? adlar.join(", ") : D("Tema bulunamadı", "No theme found");
    satir.querySelector(".dump-duygu").textContent = duyguAdi(kayit.duygu);
    satir.querySelector(".dump-sil").setAttribute("aria-label", D("Bu rüyayı sil: ", "Delete this dream: ") + ozetle(kayit.metin).slice(0, 40));
    return satir;
  }

  const filtreDegerleri = () => ({
    bas: filtreBas.value, son: filtreSon.value, tema: filtreTema.value, duygu: filtreDuygu.value,
  });

  // Seçili değer yeni listede de varsa korunur; yoksa (o rüyalar silindiyse) "Hepsi"ne döner.
  function secenekleriDoldur(liste, secenekler) {
    const secili = liste.value;
    liste.replaceChildren(...secenekler.map(({ deger, yazi }) => {
      const secenek = document.createElement("option");
      secenek.value = deger;
      secenek.textContent = yazi;
      return secenek;
    }));
    liste.value = secenekler.some((s) => s.deger === secili) ? secili : "";
  }

  // Listelerde sadece Dump'ta gerçekten geçen temalar ve duygular, kaç rüyada geçtikleriyle.
  function filtreListeleriniDoldur(tum) {
    const sayi = sayimlar(tum);
    secenekleriDoldur(filtreTema, [
      { deger: "", yazi: D("Hepsi", "All") },
      ...TEMALAR.filter((t) => sayi.tema.has(t.id)).map((t) => ({ deger: t.id, yazi: `${t.ad} (${sayi.tema.get(t.id)})` })),
      ...(sayi.tema.has(YOK) ? [{ deger: YOK, yazi: D("Tema bulunamayan", "No theme") + ` (${sayi.tema.get(YOK)})` }] : []),
    ]);
    secenekleriDoldur(filtreDuygu, [
      { deger: "", yazi: D("Hepsi", "All") },
      ...DUYGULAR.filter((d) => sayi.duygu.has(d.id)).map((d) => ({ deger: d.id, yazi: `${d.ad} (${sayi.duygu.get(d.id)})` })),
      ...(sayi.duygu.has(YOK) ? [{ deger: YOK, yazi: D("Duygu seçilmemiş", "No feeling picked") + ` (${sayi.duygu.get(YOK)})` }] : []),
    ]);
  }

  function dumpCiz() {
    const tum = DEPO.dumpOku();
    filtreListeleriniDoldur(tum);
    const kayitlar = dumpFiltrele(tum, filtreDegerleri());
    const filtreVar = Object.values(filtreDegerleri()).some(Boolean);

    dumpListesi.replaceChildren(...kayitlar.map(dumpSatiri));
    dumpBos.hidden = tum.length > 0;
    filtreKutusu.hidden = tum.length === 0;
    filtreBos.hidden = tum.length === 0 || kayitlar.length > 0;
    filtreOzet.textContent = filtreVar
      ? D(`${tum.length} rüyadan ${kayitlar.length} tanesi gösteriliyor.`, `Showing ${kayitlar.length} of ${tum.length} dreams.`)
      : D(`${tum.length} rüya kayıtlı.`, tum.length === 1 ? "1 dream saved." : `${tum.length} dreams saved.`);
    filtreTemizle.hidden = !filtreVar;
    dumpTemizle.hidden = tum.length === 0;
  }

  // Takvimden ya da rüya evreninden Dump'a belli bir filtreyle gelmek için.
  function filtreyleDumpaGit({ bas = "", son = "", tema = "", duygu = "" }) {
    filtreBas.value = bas;
    filtreSon.value = son;
    filtreListeleriniDoldur(DEPO.dumpOku());
    filtreTema.value = tema;
    filtreDuygu.value = duygu;
    dumpCiz();
    sekmeyeGit("dump");
  }

  for (const kontrol of [filtreBas, filtreSon, filtreTema, filtreDuygu]) {
    kontrol.addEventListener("change", dumpCiz);
  }
  filtreTemizle.addEventListener("click", () => {
    filtreBas.value = filtreSon.value = filtreTema.value = filtreDuygu.value = "";
    dumpCiz();
  });
  filtreKutusu.querySelector(".hazir-araliklar").addEventListener("click", (olay) => {
    const dugme = olay.target.closest("button[data-aralik]");
    if (!dugme) return;
    const bugun = new Date();
    const bas = new Date(bugun);
    if (dugme.dataset.aralik === "ay") bas.setDate(1);
    else bas.setDate(bas.getDate() - Number(dugme.dataset.aralik) + 1);
    filtreBas.value = gunAnahtari(bas);
    filtreSon.value = gunAnahtari(bugun);
    dumpCiz();
  });

  // Formdaki duygu seçenekleri. Sonuncusu "seçmedim" ve baştan seçili; duygu seçmek zorunlu değil.
  for (const { id, ad } of [...DUYGULAR, { id: "", ad: D("Seçmedim", "Not sure") }]) {
    const etiket = document.createElement("label");
    etiket.className = "secenek";
    const dugme = document.createElement("input");
    dugme.type = "radio";
    dugme.name = "duygu";
    dugme.value = id;
    dugme.checked = id === "";
    const yazi = document.createElement("span");
    yazi.textContent = ad;
    etiket.append(dugme, yazi);
    duyguSecenekleri.append(etiket);
  }

  const seciliDuygu = () => form.elements.duygu.value || null;
  function duyguyuSec(id) {
    for (const dugme of form.elements.duygu) dugme.checked = dugme.value === (id || "");
  }

  function dumpaEkle(metin, temaIdleri) {
    const kayitlar = dumpaKayitEkle(DEPO.dumpOku(), {
      metin, temalar: temaIdleri, duygu: seciliDuygu(), guncellenecekId: acikKayitId,
    });
    DEPO.dumpYaz(kayitlar);
    dumpCiz();
  }

  // Rüya metnini, eşleşen kelimeler <mark> içinde olacak şekilde parçalara böler.
  // araliklar: [{ bas, son, tema }] metindeki karakter konumları, ruyaKelimeleri() verir.
  function vurguluMetin(metin, araliklar) {
    const parca = document.createDocumentFragment();
    let konum = 0;
    for (const { bas, son, tema } of araliklar) {
      if (bas < konum) continue; // iki tema aynı kelimeyi bulduysa bir kez işaretle
      parca.append(document.createTextNode(metin.slice(konum, bas)));
      const isaret = document.createElement("mark");
      if (!tema) isaret.className = "diger";
      isaret.textContent = metin.slice(bas, son);
      parca.append(isaret);
      konum = son;
    }
    parca.append(document.createTextNode(metin.slice(konum)));
    return parca;
  }

  function kaydetDugmesi(dugme, klasorde) {
    dugme.setAttribute("aria-pressed", String(klasorde));
    dugme.textContent = klasorde ? D("Arşivde, çıkar", "In archive, remove") : D("Arşive ekle", "Add to archive");
  }

  // temaId verilirse (klasör sayfasında) eserin hangi temanın önerisi olduğu da yazılır.
  // altYazi verilirse onun yerine o yazılır ("Rüyana özel" kartında rüyayla ortak yanı).
  function eserSatiri(eser, tur, temaId = null, altYazi = "") {
    const satir = eserKalibi.content.firstElementChild.cloneNode(true);
    const anahtar = eserAnahtari(tur, eser);
    const dugme = satir.querySelector(".eser-kaydet");
    dugme.dataset.anahtar = anahtar;
    kaydetDugmesi(dugme, DEPO.klasorOku().some((k) => k.anahtar === anahtar));
    const tema = temaId && TEMALAR.find((t) => t.id === temaId);
    satir.querySelector(".eser-tema").textContent = altYazi || (tema ? D("Tema: ", "Theme: ") + tema.ad : "");
    const kapak = satir.querySelector(".eser-kapak");
    if (eser.kapak) {
      kapak.src = eser.kapak;
      kapak.alt = D(eser.ad + " kapağı", "Cover of " + eser.ad);
      // Görsel silinmiş ya da internet yoksa boş bir kutu kalmasın.
      kapak.addEventListener("error", () => kapak.remove(), { once: true });
    } else {
      kapak.remove();
    }
    satir.querySelector(".eser-ad").textContent = eser.ad;
    satir.querySelector(".eser-orijinal").textContent = eser.orijinal || "";
    satir.querySelector(".eser-kim").textContent = `${eser.kim}, ${eser.yil}`;
    satir.querySelector(".eser-not").textContent = eser.not || "";
    return satir;
  }

  // Sekme listesi: bir seferde bir panel açık. Ok tuşları, Home ve End sekmeler
  // arasında dolaşır (WAI-ARIA sekme kalıbı). sec(i) dışarıdan da çağrılabilir.
  function sekmeleriBagla(dugmeler, paneller) {
    function sec(i, odakla = false) {
      dugmeler.forEach((d, j) => {
        d.setAttribute("aria-selected", String(i === j));
        d.tabIndex = i === j ? 0 : -1;
        paneller[j].hidden = i !== j;
      });
      if (odakla) dugmeler[i].focus();
    }
    dugmeler.forEach((d, i) => {
      d.addEventListener("click", () => sec(i));
      d.addEventListener("keydown", (olay) => {
        const n = dugmeler.length;
        const hedef = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[olay.key];
        if (hedef === undefined) return;
        olay.preventDefault();
        sec((hedef + n) % n, true);
      });
    });
    sec(0);
    return sec;
  }

  function sekmeDugmesi(kimlik, panelKimligi) {
    const d = document.createElement("button");
    d.type = "button";
    d.id = kimlik;
    d.setAttribute("role", "tab");
    d.setAttribute("aria-controls", panelKimligi);
    return d;
  }

  // Tür kutucuklarındaki simgeler (24x24, çizgi).
  const TUR_SIMGELERI = {
    kitap: [["path", { d: "M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1V5Z" }], ["path", { d: "M12 6v14" }]],
    film: [["rect", { x: 3, y: 6, width: 18, height: 13, rx: 2 }], ["path", { d: "M3 10h18M8 6l2 4M14 6l2 4" }]],
    sarki: [["path", { d: "M9 18V5l11-2v13" }], ["circle", { cx: 6.5, cy: 18, r: 2.5 }], ["circle", { cx: 17.5, cy: 16, r: 2.5 }]],
    oyun: [["rect", { x: 2, y: 7, width: 20, height: 11, rx: 5 }], ["path", { d: "M7 11v3M5.5 12.5h3M16 12h.01M18 14h.01" }]],
  };
  const TUR_ADLARI = D({ kitap: "Kitap", film: "Film", sarki: "Şarkı", oyun: "Oyun" }, { kitap: "Book", film: "Film", sarki: "Song", oyun: "Game" });

  // Bir tema kartı: ad, anketteki yüzdesi, açıklama, sonra tür kutucukları.
  // Kutucuğa dokununca o türün önerileri altta listelenir.
  // eslesenler boşsa (tema elle seçildiyse) kelime satırı gizlenir.
  function temaKarti(tema, eslesenler) {
    const kart = temaKalibi.content.firstElementChild.cloneNode(true);
    kart.id = "tema-" + tema.id;
    // T56 2003 anketinde yoktu, sonradan eklendi. O yüzden yüzdesi yok.
    const k = tema.kaynak;
    kart.querySelector(".tema-kaynak").textContent = !k ? ""
      : k.yuzde == null ? D(`Ankete sonradan eklenen madde, yüzdesi yok (TDQ ${k.tdq})`, `Added to the survey later, no percentage (TDQ ${k.tdq})`)
      : D(`Ankette bu rüyayı en az bir kez görenler: %${k.yuzde.toLocaleString("tr-TR")} (TDQ ${k.tdq})`, `People in the survey who had this dream at least once: ${k.yuzde.toLocaleString("en-GB")}% (TDQ ${k.tdq})`);
    kart.querySelector(".tema-ad").textContent = tema.ad;
    kart.querySelector(".tema-aciklama").textContent = tema.aciklama;

    const kelimeler = [...new Set(eslesenler.map((e) => e.kelime))];
    kart.querySelector(".tema-kelimeler").textContent =
      kelimeler.length ? D("Eşleşen kelimeler: ", "Matched words: ") + kelimeler.join(", ") : "";

    const oneriler = ONERILER[tema.id] || {};
    turSekmeleri(kart, tema.id, tema.ad, (tur) => (oneriler[tur] || []).map((eser) => eserSatiri(eser, tur)));
    return kart;
  }

  // Kartın tür kutucukları (Kitap · 3, Film · 3 …) ve altlarındaki listeler.
  // satirlar(tur): o türün <li> satırları; boşsa o tür kartta gösterilmez.
  function turSekmeleri(kart, onEk, baslik, satirlar) {
    const secici = document.createElement("div");
    secici.className = "tur-secici";
    secici.setAttribute("role", "tablist");
    secici.setAttribute("aria-label", D(baslik + " için öneri türü", "Suggestion type for " + baslik));
    const dugmeler = [];
    const gruplar = [];
    for (const tur of TUR_SIRASI) {
      const grup = kart.querySelector(`.eser-grubu[data-tur="${tur}"]`);
      const liste = satirlar(tur);
      if (liste.length === 0) { grup.remove(); continue; }
      grup.querySelector("ul").append(...liste);
      grup.id = `oneri-${onEk}-${tur}`;
      grup.setAttribute("role", "tabpanel");
      const dugme = sekmeDugmesi(`oneri-${onEk}-${tur}-dugme`, grup.id);
      grup.setAttribute("aria-labelledby", dugme.id);
      const simge = svgOge("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
      for (const [ad, nitelikler] of TUR_SIMGELERI[tur]) simge.append(svgOge(ad, nitelikler));
      dugme.append(simge, document.createTextNode(`${TUR_ADLARI[tur]} · ${liste.length}`));
      secici.append(dugme);
      dugmeler.push(dugme);
      gruplar.push(grup);
    }
    if (dugmeler.length) {
      kart.querySelector(".eserler").before(secici);
      sekmeleriBagla(dugmeler, gruplar);
    }
  }

  // "Rüyana özel" kartı: rüyadaki birkaç şeyi birden paylaşan eserler (js/ruyana-ozel.js).
  const OZEL_AD = D("Rüyana özel", "Picked for your dream");
  function ozelKart(ozel) {
    const kart = temaKalibi.content.firstElementChild.cloneNode(true);
    kart.id = "tema-ruyana-ozel";
    kart.classList.add("tema-ozel");
    kart.querySelector(".tema-ad").textContent = OZEL_AD;
    kart.querySelector(".tema-kaynak").textContent = "";
    kart.querySelector(".tema-aciklama").textContent = D(
      `Rüyanda geçenlere göre seçildi: ${etiketListesi(ozel.etiketler)}.`,
      `Picked from what happens in your dream: ${etiketListesi(ozel.etiketler)}.`);
    kart.querySelector(".tema-kelimeler").textContent = "";
    turSekmeleri(kart, "ruyana-ozel", OZEL_AD, (tur) => (ozel.gruplar[tur] || []).map(({ eser, ortak }) =>
      eserSatiri(eser, tur, null, D("Rüyanla ortak: ", "In common with your dream: ") + etiketListesi(ortak))));
    return kart;
  }

  // Birden çok tema bulunduysa üstte tema sekmeleri; her seferinde bir tema kartı görünür.
  function temaSekmeleri(kartlar, adlar) {
    const liste = document.createElement("div");
    liste.className = "tema-sekmeleri";
    liste.setAttribute("role", "tablist");
    liste.setAttribute("aria-label", D("Rüyandaki temalar", "Themes in your dream"));
    const dugmeler = kartlar.map((kart, i) => {
      kart.setAttribute("role", "tabpanel");
      const dugme = sekmeDugmesi(kart.id + "-dugme", kart.id);
      kart.setAttribute("aria-labelledby", dugme.id);
      dugme.textContent = adlar[i];
      return dugme;
    });
    liste.append(...dugmeler);
    sekmeleriBagla(dugmeler, kartlar);
    return liste;
  }

  function temizle() {
    durum.textContent = "";
    durum.classList.remove("baslik");
    vurgulu.replaceChildren();
    vurguluBlok.hidden = true;
    temaListesi.replaceChildren();
    takimyildiz.replaceChildren();
    takimyildiz.hidden = true;
    anlamSira++;
    anlamBlok.hidden = true;
  }

  // Kelimelerle tema bulunamayınca çıkan "Anlamına göre ara" bölümü (js/anlam.js).
  // Kişi bir kez açtıysa model sonraki rüyalarda kendiliğinden çalışır.
  const anlamBlok = document.getElementById("anlam-blok");
  const anlamYazi = document.getElementById("anlam-yazi");
  const anlamCubuk = document.getElementById("anlam-cubuk");
  const anlamDugme = document.getElementById("anlam-dugme");
  const anlamKapat = document.getElementById("anlam-kapat");
  let anlamSira = 0; // temizle() artırır; eski bir aramanın sonucu yeni rüyaya yazılmaz
  let anlamMetni = "";

  function anlamYaz(yazi, { cubuk = false, dugme = false, kapat = false } = {}) {
    anlamYazi.textContent = yazi;
    anlamCubuk.hidden = !cubuk;
    anlamDugme.hidden = !dugme;
    anlamKapat.hidden = !kapat;
    anlamBlok.hidden = false;
  }

  function anlamOner(metin) {
    anlamMetni = metin;
    // anlamHazir doluysa model zaten iniyor ya da indi, yeniden sorma.
    if (ANLAM_AYAR.acikMi() || anlamHazir) { anlamAra(); return; }
    anlamYaz(D(`İstersen kelimelere değil anlama bakan küçük bir yapay zekâ modeliyle de arayabilirim. İlk seferde yaklaşık ${ANLAM_MB} MB indirir, Wi-Fi'da açmanı öneririm. Model tarayıcında çalışır, rüyan cihazından çıkmaz.`,
      `I can also search with a small AI model that looks at meaning instead of words. The first time it downloads about ${ANLAM_MB} MB, so Wi-Fi is best. The model runs in your browser and your dream never leaves your device.`), { dugme: true });
  }

  async function anlamAra() {
    const metin = anlamMetni;
    const sira = ++anlamSira;
    anlamCubuk.removeAttribute("value");
    anlamYaz(D("Rüyanın anlamına bakıyorum…", "Looking at what your dream means…"), { cubuk: true });
    let bulunan;
    try {
      bulunan = await anlamdanTemaBul(metin, (oran) => {
        if (sira !== anlamSira) return;
        anlamCubuk.value = oran;
        anlamYazi.textContent = oran < 1 && !ANLAM_AYAR.acikMi() ? D(`Model iniyor: %${Math.floor(oran * 100)}`, `Downloading the model: ${Math.floor(oran * 100)}%`)
          : D("Rüyanın anlamına bakıyorum…", "Looking at what your dream means…");
      });
    } catch {
      if (sira !== anlamSira) return;
      anlamYaz(D("Model yüklenemedi. İnternet bağlantını kontrol edip yeniden dene.",
        "The model couldn't be loaded. Check your connection and try again."), { dugme: true });
      return;
    }
    if (anlamHazir) ANLAM_AYAR.yaz(true); // arada "modeli sil"e basılmadıysa
    if (sira !== anlamSira) return;
    if (!bulunan.length) {
      anlamYaz(D("Anlamına da baktım, bildiğim temalardan birine yeterince yakın değil.",
        "I looked at the meaning too, but it isn't close enough to any theme I know."), { kapat: true });
      return;
    }
    const kayitlar = DEPO.dumpOku();
    const kayit = kayitlar.find((k) => k.metin === metin);
    if (kayit) {
      kayit.temalar = bulunan.map((s) => s.tema.id);
      DEPO.dumpYaz(kayitlar);
      dumpCiz();
    }
    temaListesi.replaceChildren();
    temalariGoster(bulunan, ruyanaOzel(metin, bulunan));
    durum.textContent = bulunan.length === 1
      ? D("Kelimelerden tema çıkmadı ama rüyanın anlamı bu temaya yakın:", "The words didn't point to a theme, but the meaning is close to this one:")
      : D(`Kelimelerden tema çıkmadı ama rüyanın anlamı bu ${bulunan.length} temaya yakın:`, `The words didn't point to a theme, but the meaning is close to these ${bulunan.length}:`);
    anlamYaz(D("Bu eşleşmeyi tarayıcındaki yapay zekâ modeli buldu, yanılabilir.", "The AI model in your browser found this match. It can be wrong."), { kapat: true });
  }

  anlamDugme.addEventListener("click", anlamAra);
  anlamKapat.addEventListener("click", async () => {
    anlamSira++;
    await anlamSil();
    anlamYaz(D("Model silindi. İstediğin zaman yeniden indirebilirsin.", "The model is deleted. You can download it again whenever you like."), { dugme: true });
  });

  // Rüyada tanınan bütün kelimeler; tema bulunamasa da gösterilir.
  function kelimeleriGoster(metin, sonuclar) {
    const kelimeler = ruyaKelimeleri(metin, sonuclar);
    if (!kelimeler.length) return;
    vurgulu.append(vurguluMetin(metin, kelimeler));
    document.getElementById("vurgulu-lejant").hidden = !kelimeler.some((k) => !k.tema);
    vurguluBlok.hidden = false;
  }

  function sonucuGoster(kaydir = true) {
    sonuc.hidden = false;
    if (kaydir) sonuc.scrollIntoView({ block: "start" });
  }

  // kaydet: Dream Dump'tan açılan eski bir rüya yeniden kaydedilmez.
  // kaydir: dil değişip sayfa yenilendiğinde sonuç gösterilir ama sayfa kaymaz.
  function ruyayiIsle(metin, kaydet = true, kaydir = true) {
    temizle();

    if (!metin.trim()) {
      durum.textContent = D("Önce rüyanı yaz.", "Write your dream first.");
      sonuc.hidden = false;
      kutu.focus();
      return;
    }

    const sonuclar = ruyaEslestir(metin);
    if (kaydet) dumpaEkle(metin, sonuclar.map((s) => s.tema.id));
    const ozel = ruyanaOzel(metin, sonuclar);
    const ozelVar = Object.keys(ozel.gruplar).length > 0;
    kelimeleriGoster(metin, sonuclar);

    if (sonuclar.length === 0 && ozelVar) {
      durum.textContent = D("Tanıdık bir tema bulamadım ama rüyandaki şeylere göre birkaç eser seçtim.",
        "I couldn't find a theme I know, but I picked a few works from the things in your dream.");
      durum.classList.add("baslik");
      temaListesi.append(ozelKart(ozel));
      anlamOner(metin);
      sonucuGoster(kaydir);
      return;
    }

    if (sonuclar.length === 0) {
      durum.textContent = D("Bu rüyada tanıdığım bir tema bulamadım. Biraz daha ayrıntı yazmayı dene: nerede olduğunu, kimlerin olduğunu, neler olduğunu.",
        "I couldn't find a theme I know in this dream. Try adding more detail: where you were, who was there, what happened.");
      anlamOner(metin);
      sonucuGoster(kaydir);
      return;
    }

    durum.textContent = sonuclar.length === 1
      ? D("Rüyanda bir tema buldum.", "I found one theme in your dream.")
      : D(`Rüyanda ${sonuclar.length} tema buldum.`, `I found ${sonuclar.length} themes in your dream.`);
    temalariGoster(sonuclar, ozel);
    sonucuGoster(kaydir);
  }

  // Takımyıldızı ve temaların kartlarını basar; "Rüyana özel" kartı varsa en öne gelir.
  function temalariGoster(sonuclar, ozel) {
    durum.classList.add("baslik");
    takimyildiz.append(takimyildizCiz(sonuclar.map((s) => s.tema)));
    takimyildiz.hidden = false;

    const kartlar = sonuclar.map((s) => temaKarti(s.tema, s.eslesenler));
    const adlar = sonuclar.map((s) => s.tema.ad);
    if (Object.keys(ozel.gruplar).length > 0) { kartlar.unshift(ozelKart(ozel)); adlar.unshift(OZEL_AD); }
    if (kartlar.length > 1) temaListesi.append(temaSekmeleri(kartlar, adlar));
    temaListesi.append(...kartlar);
  }

  function temaSec(id) {
    const tema = TEMALAR.find((t) => t.id === id);
    if (!tema) return;
    temizle();
    durum.textContent = D("Seçtiğin tema:", "Theme you picked:");
    temaListesi.append(temaKarti(tema, []));
    sonucuGoster();
  }

  const sesliYazma = sesliYazmaKur({
    kutu,
    dugme: document.getElementById("ses-dugme"),
    durum: document.getElementById("ses-durum"),
    gorunurler: [document.getElementById("ses-notu")],
    degisti: (metin) => { DEPO.taslakYaz(metin); silDugmesiniGuncelle(); },
  });

  bulutKur(kutu);

  const dreamscape = dreamscapeKur({
    kok: document.getElementById("dreamscape"),
    kutu,
    duyguAl: () => seciliDuygu(),
  });

  // "Tamamını sil": rüya kutusunu, sonuçları ve Dreamscape resmini temizler.
  // Dream Dump'a kaydedilmiş rüyalara dokunmaz. Yanlışlıkla basılırsa birkaç saniye
  // "Geri al" ile metin geri gelir.
  const silDugme = document.getElementById("ruya-sil");
  const silDurum = document.getElementById("sil-durum");
  const silYazi = document.getElementById("sil-yazi");
  let silinen = null;
  let silZamani = null;

  function silDugmesiniGuncelle() {
    silDugme.hidden = !kutu.value;
  }

  function silDurumunuKapat() {
    clearTimeout(silZamani);
    silDurum.hidden = true;
    silinen = null;
  }

  silDugme.addEventListener("click", () => {
    sesliYazma.durdur();
    const metin = kutu.value;
    if (!metin) return;
    silinen = { metin, duygu: seciliDuygu(), kayitId: acikKayitId };
    kutu.value = "";
    DEPO.taslakYaz("");
    acikKayitId = null;
    duyguyuSec(null);
    temizle();
    sonuc.hidden = true;
    dreamscape.temizle();
    silDugmesiniGuncelle();
    const dumpta = DEPO.dumpOku().some((k) => k.metin === metin.normalize("NFC"));
    silYazi.textContent = dumpta
      ? D("Rüya yazısı silindi. Rüyalar sekmesine kaydedilen hâli orada duruyor.", "Dream text cleared. The copy saved in Dream Dump is still there.")
      : D("Rüya yazısı silindi.", "Dream text cleared.");
    silDurum.hidden = false;
    clearTimeout(silZamani);
    silZamani = setTimeout(silDurumunuKapat, 10000);
    kutu.focus();
  });

  document.getElementById("sil-geri").addEventListener("click", () => {
    if (!silinen) return;
    kutu.value = silinen.metin;
    DEPO.taslakYaz(silinen.metin);
    acikKayitId = silinen.kayitId;
    duyguyuSec(silinen.duygu);
    silDurumunuKapat();
    silDugmesiniGuncelle();
    kutu.focus();
  });

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    sesliYazma.durdur();
    // Kopyalanan metinlerde "ü" bazen "u" + iki nokta olarak iki karakter gelir ve motor
    // kelimeyi ikiye böler. NFC harfleri birleştirir. Vurgulanan konumlar bu metne göre
    // hesaplandığı için ekrana da aynı metin basılıyor.
    ruyayiIsle(kutu.value.normalize("NFC"));
  });

  dumpListesi.addEventListener("click", (olay) => {
    const satir = olay.target.closest(".dump-kayit");
    if (!satir) return;
    const kayit = DEPO.dumpOku().find((k) => k.id === satir.dataset.id);
    if (!kayit) return;
    if (olay.target.closest(".dump-sil")) {
      DEPO.dumpYaz(DEPO.dumpOku().filter((k) => k.id !== kayit.id));
      dumpCiz();
    } else if (olay.target.closest(".dump-ac")) {
      ruyayiDumptanAc(kayit.id);
    }
  });

  // Kayıtlı bir rüyayı yazma bölümünde açar ve temalarını yeniden gösterir.
  function ruyayiDumptanAc(id) {
    const kayit = DEPO.dumpOku().find((k) => k.id === id);
    if (!kayit) return;
    kutu.value = kayit.metin;
    DEPO.taslakYaz(kayit.metin);
    acikKayitId = kayit.id;
    duyguyuSec(kayit.duygu);
    sekmeyeGit("yaz");
    ruyayiIsle(kayit.metin, false);
  }

  dumpTemizle.addEventListener("click", () => {
    if (!window.confirm(D("Kayıtlı bütün rüyalar silinsin mi? Bu geri alınamaz.", "Delete every dream in Dream Dump? This can't be undone."))) return;
    DEPO.dumpYaz([]);
    dumpCiz();
  });

  // Mesaj kutusu (Web3Forms). Sadece mesaj gider, rüya metni göndermeye karışmaz.
  const mesajFormu = document.getElementById("mesaj-formu");
  const mesajKutusu = document.getElementById("mesaj");
  const mesajDurum = document.getElementById("mesaj-durum");
  const mesajDugme = mesajFormu.querySelector('button[type="submit"]');

  function mesajDurumu(yazi, hata) {
    mesajDurum.textContent = yazi;
    mesajDurum.classList.toggle("hata", Boolean(hata));
  }

  mesajFormu.addEventListener("submit", async (olay) => {
    olay.preventDefault();
    const mesaj = mesajKutusu.value.trim();
    if (!mesaj) { mesajDurumu(D("Önce bir şey yaz.", "Write something first."), true); mesajKutusu.focus(); return; }

    const veri = new FormData(mesajFormu);
    veri.set("message", mesaj);
    mesajDugme.disabled = true;
    mesajDurumu(D("Gönderiliyor…", "Sending…"), false);
    try {
      const cevap = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(veri)),
      });
      const yanit = await cevap.json();
      if (!cevap.ok || !yanit.success) throw new Error("gönderilemedi");
      mesajKutusu.value = "";
      mesajDurumu(D("Teşekkürler, mesajın ulaştı.", "Thanks, your message arrived."), false);
    } catch {
      mesajDurumu(D("Mesaj gönderilemedi. Biraz sonra tekrar dener misin?", "The message couldn't be sent. Could you try again in a little while?"), true);
    } finally {
      mesajDugme.disabled = false;
    }
  });

  // Dream Archive: kaydedilen eserler türlerine göre gruplanır, en son eklenen başta.
  const klasorListesi = document.getElementById("klasor-listesi");
  const TUR_BASLIKLARI = D({ kitap: "Kitaplar", film: "Filmler", sarki: "Şarkılar", oyun: "Oyunlar" }, { kitap: "Books", film: "Films", sarki: "Songs", oyun: "Games" });

  function klasorCiz() {
    const kayitlar = DEPO.klasorOku().map((k) => eserBul(k.anahtar)).filter(Boolean);
    document.getElementById("klasor-bos").hidden = kayitlar.length > 0;
    klasorListesi.replaceChildren(...TUR_SIRASI.flatMap((tur) => {
      const buTur = kayitlar.filter((k) => k.tur === tur);
      if (buTur.length === 0) return [];
      const grup = document.createElement("section");
      grup.className = "klasor-grubu eser-grubu";
      const baslik = document.createElement("h3");
      baslik.textContent = `${TUR_BASLIKLARI[tur]} (${buTur.length})`;
      const liste = document.createElement("ul");
      liste.append(...buTur.map((k) => eserSatiri(k.eser, k.tur, k.temaId)));
      grup.append(baslik, liste);
      return [grup];
    }));
  }

  // Öneri kartında da klasör sayfasında da aynı düğme: eser klasörde değilse ekler, varsa çıkarır.
  document.addEventListener("click", (olay) => {
    const dugme = olay.target.closest(".eser-kaydet");
    if (!dugme) return;
    const liste = klasordeDegistir(DEPO.klasorOku(), dugme.dataset.anahtar);
    DEPO.klasorYaz(liste);
    if (acikSekme === "klasor") klasorCiz();
    else kaydetDugmesi(dugme, liste.some((k) => k.anahtar === dugme.dataset.anahtar));
  });
  document.addEventListener("dreampath:sekme", (olay) => {
    if (olay.detail === "klasor") klasorCiz();
  });

  // Dreamlog (rüya takvimi). Sekme her açıldığında güncel kayıtlarla yeniden çizilir.
  const takvim = takvimKur(document.getElementById("takvim-kutusu"), {
    kayitlariAl: () => DEPO.dumpOku(),
    gunSecildi: (gun) => filtreyleDumpaGit({ bas: gun, son: gun }),
    bosGunSecildi: (gun) => eskiFormuAc(gun),
  });

  // Takvimden eski bir rüya eklemek. "Temaları bul" her rüyayı o ana kaydediyor; bu form
  // kullanıcının seçtiği güne kaydediyor.
  const eskiAc = document.getElementById("eski-ac");
  const eskiForm = document.getElementById("eski-form");
  const eskiGun = document.getElementById("eski-gun");
  const eskiMetin = document.getElementById("eski-metin");
  const eskiDuygu = document.getElementById("eski-duygu");
  const eskiDurum = document.getElementById("eski-durum");
  const eskiOneriler = document.getElementById("eski-oneriler");
  let eskiKayitId = null;

  eskiDuygu.append(...[{ id: "", ad: D("Seçmedim", "Not sure") }, ...DUYGULAR].map(({ id, ad }) => {
    const secenek = document.createElement("option");
    secenek.value = id;
    secenek.textContent = ad;
    return secenek;
  }));

  function eskiDurumYaz(yazi, hata = false) {
    eskiDurum.textContent = yazi;
    eskiDurum.classList.toggle("hata", hata);
    eskiOneriler.hidden = true;
  }

  function eskiFormuAc(gun) {
    const bugun = gunAnahtari(new Date());
    const dun = new Date();
    dun.setDate(dun.getDate() - 1);
    eskiGun.max = bugun;
    eskiGun.value = gun || eskiGun.value || gunAnahtari(dun);
    eskiForm.hidden = false;
    eskiAc.hidden = true;
    eskiAc.setAttribute("aria-expanded", "true");
    eskiDurumYaz("");
    eskiForm.scrollIntoView({ block: "center" });
    eskiMetin.focus({ preventScroll: true });
  }

  function eskiFormuKapat() {
    eskiForm.hidden = true;
    eskiAc.hidden = false;
    eskiAc.setAttribute("aria-expanded", "false");
  }

  eskiAc.addEventListener("click", () => eskiFormuAc());
  document.getElementById("eski-vazgec").addEventListener("click", () => {
    eskiFormuKapat();
    eskiDurumYaz("");
    eskiAc.focus();
  });
  eskiForm.addEventListener("submit", (olay) => {
    olay.preventDefault();
    const metin = eskiMetin.value.normalize("NFC");
    if (!metin.trim()) { eskiDurumYaz(D("Önce rüyanı yaz.", "Write your dream first."), true); eskiMetin.focus(); return; }
    const sonuclar = ruyaEslestir(metin);
    const gun = eskiGun.value;
    const eklenen = eskiRuyaEkle(DEPO.dumpOku(), {
      metin, temalar: sonuclar.map((s) => s.tema.id), duygu: eskiDuygu.value || null, gun,
    });
    if (!eklenen) { eskiDurumYaz(D("Bugün ya da daha önceki bir gün seç.", "Pick today or an earlier day."), true); eskiGun.focus(); return; }
    DEPO.dumpYaz(eklenen.liste);
    if (!DEPO.dumpOku().some((k) => k.id === eklenen.kayit.id)) {
      eskiDurumYaz(D("Rüya kaydedilemedi. Tarayıcının saklama alanı dolu ya da kapalı olabilir.", "The dream couldn't be saved. Your browser's storage may be full or turned off."), true);
      return;
    }
    dumpCiz();
    const [yil, ay] = gun.split("-").map(Number);
    document.getElementById("takvim-bos").hidden = true;
    takvim.ayGit(yil, ay - 1);
    eskiMetin.value = "";
    eskiDuygu.value = "";
    eskiGun.value = "";
    eskiFormuKapat();
    const adlar = sonuclar.map((s) => s.tema.ad).join(", ");
    eskiDurumYaz(D(`Rüyan ${gunYazisi(gun)} gününe kaydedildi.`, `Your dream was saved on ${gunYazisi(gun)}.`) + " " +
      (adlar ? D("Temalar: ", "Themes: ") + adlar + "." : D("Tanıdık bir tema bulamadım.", "I couldn't find a theme I know.")));
    eskiKayitId = eklenen.kayit.id;
    eskiOneriler.hidden = false;
  });
  eskiOneriler.addEventListener("click", () => ruyayiDumptanAc(eskiKayitId));
  document.addEventListener("dreampath:sekme", (olay) => {
    if (olay.detail !== "takvim") return;
    eskiDurumYaz("");
    document.getElementById("takvim-bos").hidden = DEPO.dumpOku().length > 0;
    takvim.ciz();
  });

  // Dreamverse (rüya evreni).
  const evren = evrenKur(document.getElementById("evren-kutusu"), {
    kayitlariAl: () => DEPO.dumpOku(),
    temaRuyalari: (id) => filtreyleDumpaGit({ tema: id }),
    duyguRuyalari: (id) => filtreyleDumpaGit({ duygu: id }),
    temaOnerileri: (id) => { sekmeyeGit("yaz"); temaSec(id); },
    ruyaAc: ruyayiDumptanAc,
  });
  document.addEventListener("dreampath:sekme", (olay) => {
    if (olay.detail !== "evren") return;
    document.getElementById("evren-bos").hidden = evren.ciz() > 0;
  });

  // "?" düğmesi: ortada açılan kullanım adımları. Esc ile ve pencerenin dışına basınca da kapanır.
  const yardim = document.getElementById("yardim");
  document.getElementById("yardim-ac").addEventListener("click", () => yardim.showModal());
  document.getElementById("yardim-kapat").addEventListener("click", () => yardim.close());
  yardim.addEventListener("click", (olay) => { if (olay.target === yardim) yardim.close(); });

  // Yazılan rüya sayfa yenilenince kaybolmasın.
  kutu.value = DEPO.taslakOku();
  silDugmesiniGuncelle();
  kutu.addEventListener("input", () => {
    DEPO.taslakYaz(kutu.value);
    silDugmesiniGuncelle();
    if (kutu.value) silDurumunuKapat();
  });
  dumpCiz();
  sekmeyiGoster(hashtenSekme());

  // Dil düğmesine basılınca sayfa yenilenir; o sırada sonuç açıksa yeni dilde yine açılsın.
  try {
    if (sessionStorage.getItem(SONUCU_GOSTER)) {
      sessionStorage.removeItem(SONUCU_GOSTER);
      if (kutu.value.trim()) ruyayiIsle(kutu.value.normalize("NFC"), false, false);
    }
  } catch { /* sessionStorage yoksa sonuç yeniden gösterilmez */ }

  // Telefona uygulama olarak ekleme. Service worker dosyaları saklar,
  // böylece ana ekrandan açılan uygulama internet yokken de çalışır.
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  const uygulamaAcik =
    (window.matchMedia?.("(display-mode: standalone)").matches ?? false) || navigator.standalone === true;
  const yukleDugme = document.getElementById("yukle");
  let yuklemeIstegi = null;

  // Android ve masaüstü Chrome bu olayı kurulabilir olduğunda gönderir.
  window.addEventListener("beforeinstallprompt", (olay) => {
    olay.preventDefault();
    yuklemeIstegi = olay;
    yukleDugme.hidden = false;
  });
  yukleDugme.addEventListener("click", async () => {
    if (!yuklemeIstegi) return;
    yuklemeIstegi.prompt();
    await yuklemeIstegi.userChoice;
    yuklemeIstegi = null;
    yukleDugme.hidden = true;
  });
  window.addEventListener("appinstalled", () => { yukleDugme.hidden = true; });

  // iPhone'da bu olay yok; Safari'de ekleme yolunu yazıyla gösteriyoruz.
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent);
  if (iphone && !uygulamaAcik) document.getElementById("ios-ipucu").hidden = false;
})();
