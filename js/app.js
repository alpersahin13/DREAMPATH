// DreamPath arayüzü.
// Formdan rüyayı alır, eslestir() ile temaları bulur, sonuçları sayfaya çizer.
//
// Güvenlik: Kullanıcının yazdığı metin sayfaya sadece textContent ve createTextNode
// ile girer. innerHTML hiç kullanılmıyor, yani rüyaya yazılan bir <script> ya da
// <img onerror> etiketi çalışmaz, düz yazı olarak görünür.

(function () {
  "use strict";

  const KAYIT_ANAHTARI = "dreampath:ruya";
  const TUR_SIRASI = ["kitap", "film", "sarki", "oyun"];

  const form = document.getElementById("ruya-formu");
  const kutu = document.getElementById("ruya");
  const sonuc = document.getElementById("sonuc");
  const durum = document.getElementById("durum");
  const vurguluBlok = document.getElementById("vurgulu-blok");
  const vurgulu = document.getElementById("vurgulu");
  const temaListesi = document.getElementById("tema-listesi");
  const tumTemalar = document.getElementById("tum-temalar");
  const temaDugmeleri = document.getElementById("tema-dugmeleri");
  const temaKalibi = document.getElementById("tema-kalibi");
  const eserKalibi = document.getElementById("eser-kalibi");

  // localStorage gizli sekmede ya da kapalıyken hata verebilir. O zaman kaydetmeden devam.
  const depo = {
    oku() {
      try { return localStorage.getItem(KAYIT_ANAHTARI) || ""; } catch { return ""; }
    },
    yaz(metin) {
      try {
        if (metin) localStorage.setItem(KAYIT_ANAHTARI, metin);
        else localStorage.removeItem(KAYIT_ANAHTARI);
      } catch { /* kaydedilemedi, sorun değil */ }
    },
  };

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

  function eserSatiri(eser) {
    const satir = eserKalibi.content.firstElementChild.cloneNode(true);
    satir.querySelector(".eser-ad").textContent = eser.ad;
    satir.querySelector(".eser-orijinal").textContent = eser.orijinal || "";
    satir.querySelector(".eser-kim").textContent = `${eser.kim}, ${eser.yil}`;
    satir.querySelector(".eser-not").textContent = eser.not || "";
    return satir;
  }

  // Bir tema kartı. eslesenler boşsa (tema elle seçildiyse) kelime satırı gizlenir.
  function temaKarti(tema, eslesenler) {
    const kart = temaKalibi.content.firstElementChild.cloneNode(true);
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
      grup.querySelector("ul").append(...liste.map(eserSatiri));
    }
    return kart;
  }

  function temizle() {
    durum.textContent = "";
    vurgulu.replaceChildren();
    vurguluBlok.hidden = true;
    temaListesi.replaceChildren();
  }

  function sonucuGoster() {
    sonuc.hidden = false;
    sonuc.scrollIntoView({ block: "start" });
  }

  function ruyayiIsle(metin) {
    temizle();

    if (!metin.trim()) {
      durum.textContent = "Önce rüyanı yaz.";
      sonuc.hidden = false;
      kutu.focus();
      return;
    }

    const sonuclar = eslestir(metin);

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

    temaListesi.append(...sonuclar.map((s) => temaKarti(s.tema, s.eslesenler)));
    sonucuGoster();
  }

  function temaSec(id) {
    const tema = TEMALAR.find((t) => t.id === id);
    if (!tema) return;
    temizle();
    durum.textContent = "Seçtiğin tema:";
    temaListesi.append(temaKarti(tema, []));
    sonucuGoster();
  }

  // 15 temanın düğmeleri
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

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    // Kopyalanan metinlerde "ü" bazen "u" + iki nokta olarak iki karakter gelir ve motor
    // kelimeyi ikiye böler. NFC harfleri birleştirir. Vurgulanan konumlar bu metne göre
    // hesaplandığı için ekrana da aynı metin basılıyor.
    ruyayiIsle(kutu.value.normalize("NFC"));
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

  // Yazılan rüya sayfa yenilenince kaybolmasın.
  kutu.value = depo.oku();
  kutu.addEventListener("input", () => depo.yaz(kutu.value));
})();
