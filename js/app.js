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

  // Başlığın üstündeki tarih: atlas sayfasının künyesi gibi.
  document.getElementById("bugun").textContent =
    new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
  const tumTemalar = document.getElementById("tum-temalar");
  const temaDugmeleri = document.getElementById("tema-dugmeleri");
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

  const tarihBicimi = new Intl.DateTimeFormat("tr-TR", {
    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
  });

  function dumpSatiri(kayit) {
    const satir = dumpKalibi.content.firstElementChild.cloneNode(true);
    satir.dataset.id = kayit.id;
    const zaman = satir.querySelector(".dump-tarih");
    const tarih = new Date(kayit.tarih);
    zaman.dateTime = kayit.tarih;
    zaman.textContent = Number.isNaN(tarih.getTime()) ? "" : tarihBicimi.format(tarih);
    satir.querySelector(".dump-ozet").textContent = ozetle(kayit.metin);
    const adlar = (Array.isArray(kayit.temalar) ? kayit.temalar : [])
      .map((id) => TEMALAR.find((t) => t.id === id))
      .filter(Boolean)
      .map((t) => t.ad);
    satir.querySelector(".dump-temalar").textContent = adlar.length ? adlar.join(", ") : "Tema bulunamadı";
    satir.querySelector(".dump-duygu").textContent = duyguAdi(kayit.duygu);
    satir.querySelector(".dump-sil").setAttribute("aria-label", "Bu rüyayı sil: " + ozetle(kayit.metin).slice(0, 40));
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
      { deger: "", yazi: "Hepsi" },
      ...TEMALAR.filter((t) => sayi.tema.has(t.id)).map((t) => ({ deger: t.id, yazi: `${t.ad} (${sayi.tema.get(t.id)})` })),
      ...(sayi.tema.has(YOK) ? [{ deger: YOK, yazi: `Tema bulunamayan (${sayi.tema.get(YOK)})` }] : []),
    ]);
    secenekleriDoldur(filtreDuygu, [
      { deger: "", yazi: "Hepsi" },
      ...DUYGULAR.filter((d) => sayi.duygu.has(d.id)).map((d) => ({ deger: d.id, yazi: `${d.ad} (${sayi.duygu.get(d.id)})` })),
      ...(sayi.duygu.has(YOK) ? [{ deger: YOK, yazi: `Duygu seçilmemiş (${sayi.duygu.get(YOK)})` }] : []),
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
      ? `${tum.length} rüyadan ${kayitlar.length} tanesi gösteriliyor.`
      : `${tum.length} rüya kayıtlı.`;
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

  // Formdaki duygu seçenekleri. İlki "seçmedim"; duygu seçmek zorunlu değil.
  for (const { id, ad } of [{ id: "", ad: "Seçmedim" }, ...DUYGULAR]) {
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
  // araliklar: [{ bas, son }] metindeki karakter konumları, eslestir() verir.
  function vurguluMetin(metin, araliklar) {
    const parca = document.createDocumentFragment();
    let konum = 0;
    for (const { bas, son } of araliklar) {
      if (bas < konum) continue; // iki tema aynı kelimeyi bulduysa bir kez işaretle
      parca.append(document.createTextNode(metin.slice(konum, bas)));
      const isaret = document.createElement("mark");
      isaret.textContent = metin.slice(bas, son);
      parca.append(isaret);
      konum = son;
    }
    parca.append(document.createTextNode(metin.slice(konum)));
    return parca;
  }

  function kaydetDugmesi(dugme, klasorde) {
    dugme.setAttribute("aria-pressed", String(klasorde));
    dugme.textContent = klasorde ? "Arşivde, çıkar" : "Arşive ekle";
  }

  // temaId verilirse (klasör sayfasında) eserin hangi temanın önerisi olduğu da yazılır.
  function eserSatiri(eser, tur, temaId = null) {
    const satir = eserKalibi.content.firstElementChild.cloneNode(true);
    const anahtar = eserAnahtari(tur, eser);
    const dugme = satir.querySelector(".eser-kaydet");
    dugme.dataset.anahtar = anahtar;
    kaydetDugmesi(dugme, DEPO.klasorOku().some((k) => k.anahtar === anahtar));
    const tema = temaId && TEMALAR.find((t) => t.id === temaId);
    satir.querySelector(".eser-tema").textContent = tema ? "Tema: " + tema.ad : "";
    const kapak = satir.querySelector(".eser-kapak");
    if (eser.kapak) {
      kapak.src = eser.kapak;
      kapak.alt = eser.ad + " kapağı";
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

  // Levha numaraları Roma rakamıyla: 1 → I, 56 → LVI.
  function roma(sayi) {
    const basamaklar = [[50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let yazi = "";
    for (const [deger, harf] of basamaklar) {
      while (sayi >= deger) { yazi += harf; sayi -= deger; }
    }
    return yazi;
  }

  // Bir tema kartı, atlastaki bir levha gibi. sira: [kaçıncı, kaç tane].
  // eslesenler boşsa (tema elle seçildiyse) kelime satırı gizlenir.
  function temaKarti(tema, eslesenler, sira) {
    const kart = temaKalibi.content.firstElementChild.cloneNode(true);
    kart.querySelector(".tema-levha").textContent = `Levha ${roma(sira[0])} / ${roma(sira[1])}`;
    // T56 2003 anketinde yoktu, sonradan eklendi. O yüzden yüzdesi yok.
    const k = tema.kaynak;
    kart.querySelector(".tema-kaynak").textContent = !k ? ""
      : k.yuzde == null ? `TDQ ${k.tdq} · sonradan eklenen madde, yüzdesi yok`
      : `TDQ ${k.tdq} · en az bir kez görenler %${k.yuzde.toLocaleString("tr-TR")}`;
    kart.querySelector(".tema-ad").textContent = tema.ad;
    kart.querySelector(".tema-aciklama").textContent = tema.aciklama;

    const kelimeler = [...new Set(eslesenler.map((e) => e.kelime))];
    kart.querySelector(".tema-kelimeler").textContent =
      kelimeler.length ? "Eşleşen kelimeler: " + kelimeler.join(", ") : "";

    const oneriler = ONERILER[tema.id] || {};
    for (const tur of TUR_SIRASI) {
      const grup = kart.querySelector(`.eser-grubu[data-tur="${tur}"]`);
      const liste = oneriler[tur] || [];
      if (liste.length === 0) { grup.remove(); continue; }
      grup.querySelector("ul").append(...liste.map((eser) => eserSatiri(eser, tur)));
    }
    return kart;
  }

  function temizle() {
    durum.textContent = "";
    vurgulu.replaceChildren();
    vurguluBlok.hidden = true;
    temaListesi.replaceChildren();
    takimyildiz.replaceChildren();
    takimyildiz.hidden = true;
  }

  function sonucuGoster() {
    sonuc.hidden = false;
    sonuc.scrollIntoView({ block: "start" });
  }

  // kaydet: Dream Dump'tan açılan eski bir rüya yeniden kaydedilmez.
  function ruyayiIsle(metin, kaydet = true) {
    temizle();

    if (!metin.trim()) {
      durum.textContent = "Önce rüyanı yaz.";
      sonuc.hidden = false;
      kutu.focus();
      return;
    }

    const sonuclar = eslestir(metin);
    if (kaydet) dumpaEkle(metin, sonuclar.map((s) => s.tema.id));

    if (sonuclar.length === 0) {
      durum.textContent = "Bu rüyada tanıdığım bir tema bulamadım. Aşağıdaki listeden bir tema seçebilirsin.";
      tumTemalar.open = true;
      sonucuGoster();
      return;
    }

    durum.textContent = sonuclar.length === 1
      ? "Rüyanda bir tema buldum."
      : `Rüyanda ${sonuclar.length} tema buldum.`;

    const araliklar = sonuclar
      .flatMap((s) => s.eslesenler)
      .sort((a, b) => a.bas - b.bas);
    vurgulu.append(vurguluMetin(metin, araliklar));
    vurguluBlok.hidden = false;

    takimyildiz.append(takimyildizCiz(sonuclar.map((s) => s.tema)));
    takimyildiz.hidden = false;

    temaListesi.append(...sonuclar.map((s, i) => temaKarti(s.tema, s.eslesenler, [i + 1, sonuclar.length])));
    sonucuGoster();
  }

  function temaSec(id) {
    const tema = TEMALAR.find((t) => t.id === id);
    if (!tema) return;
    temizle();
    durum.textContent = "Seçtiğin tema:";
    temaListesi.append(temaKarti(tema, [], [TEMALAR.indexOf(tema) + 1, TEMALAR.length]));
    sonucuGoster();
  }

  // Bütün temaların düğmeleri
  for (const tema of TEMALAR) {
    const dugme = document.createElement("button");
    dugme.type = "button";
    dugme.textContent = tema.ad;
    dugme.dataset.tema = tema.id;
    temaDugmeleri.append(dugme);
  }

  temaDugmeleri.addEventListener("click", (olay) => {
    const dugme = olay.target.closest("button[data-tema]");
    if (dugme) temaSec(dugme.dataset.tema);
  });

  const sesliYazma = sesliYazmaKur({
    kutu,
    dugme: document.getElementById("ses-dugme"),
    durum: document.getElementById("ses-durum"),
    gorunurler: [document.getElementById("ses-notu")],
    degisti: (metin) => { DEPO.taslakYaz(metin); silDugmesiniGuncelle(); },
  });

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
      ? "Rüya yazısı silindi. Dream Dump'a kaydedilen hâli orada duruyor."
      : "Rüya yazısı silindi.";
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
    if (!window.confirm("Dream Dump'taki bütün rüyalar silinsin mi? Bu geri alınamaz.")) return;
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
    if (!mesaj) { mesajDurumu("Önce bir şey yaz.", true); mesajKutusu.focus(); return; }

    const veri = new FormData(mesajFormu);
    veri.set("message", mesaj);
    mesajDugme.disabled = true;
    mesajDurumu("Gönderiliyor…", false);
    try {
      const cevap = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(veri)),
      });
      const yanit = await cevap.json();
      if (!cevap.ok || !yanit.success) throw new Error("gönderilemedi");
      mesajKutusu.value = "";
      mesajDurumu("Teşekkürler, mesajın ulaştı.", false);
    } catch {
      mesajDurumu("Mesaj gönderilemedi. Biraz sonra tekrar dener misin?", true);
    } finally {
      mesajDugme.disabled = false;
    }
  });

  // Dream Archive: kaydedilen eserler türlerine göre gruplanır, en son eklenen başta.
  const klasorListesi = document.getElementById("klasor-listesi");
  const TUR_BASLIKLARI = { kitap: "Kitaplar", film: "Filmler", sarki: "Şarkılar", oyun: "Oyunlar" };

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
  });
  document.addEventListener("dreampath:sekme", (olay) => {
    if (olay.detail !== "takvim") return;
    document.getElementById("takvim-bos").hidden = DEPO.dumpOku().length > 0;
    takvim.ciz();
  });

  // Dreamverse (rüya evreni).
  const evren = evrenKur(document.getElementById("evren-kutusu"), {
    kayitlariAl: () => DEPO.dumpOku(),
    temaRuyalari: (id) => filtreyleDumpaGit({ tema: id }),
    temaOnerileri: (id) => { sekmeyeGit("yaz"); temaSec(id); },
    ruyaAc: ruyayiDumptanAc,
  });
  document.addEventListener("dreampath:sekme", (olay) => {
    if (olay.detail !== "evren") return;
    const tum = DEPO.dumpOku();
    const haritada = evren.ciz();
    const disarida = tum.length - haritada;
    document.getElementById("evren-bos").hidden = haritada > 0;
    const not = document.getElementById("evren-disarida");
    not.hidden = !(haritada > 0 && disarida > 0);
    not.textContent = `${disarida} rüyada tema bulunamadığı için haritada yok.`;
  });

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
