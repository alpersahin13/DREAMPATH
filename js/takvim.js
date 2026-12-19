// Rüya takvimi: hangi günlerde rüya kaydedildiğini ve aylara göre değişimi gösterir.
// Hesaplar js/veri.js'te; bu dosya sadece sayfaya çizer. Yazılar textContent ile girer.

const AY_ADLARI = D(["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz",
  "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"]);
const GUN_ADLARI = D([["Pzt", "Pazartesi"], ["Sal", "Salı"], ["Çar", "Çarşamba"], ["Per", "Perşembe"],
  ["Cum", "Cuma"], ["Cmt", "Cumartesi"], ["Paz", "Pazar"]], [["Mon", "Monday"], ["Tue", "Tuesday"],
  ["Wed", "Wednesday"], ["Thu", "Thursday"], ["Fri", "Friday"], ["Sat", "Saturday"], ["Sun", "Sunday"]]);

function ogeYap(etiket, sinif, yazi) {
  const oge = document.createElement(etiket);
  if (sinif) oge.className = sinif;
  if (yazi !== undefined) oge.textContent = yazi;
  return oge;
}

function gunYazisi(gun) {
  const [yil, ay, g] = gun.split("-").map(Number);
  return `${g} ${AY_ADLARI[ay - 1]} ${yil}`;
}

// Renk koyuluğu: 1, 2 ya da 3 ve üstü rüya. Üç basamak bir bakışta ayırt ediliyor.
const yogunluk = (sayi) => Math.min(sayi, 3);

// kok: takvimin çizileceği kutu.
// kayitlariAl: güncel rüya listesini döndüren fonksiyon.
// gunSecildi(gun): rüyası olan bir güne dokunulunca çağrılır.
// bosGunSecildi(gun): rüyası olmayan geçmiş bir güne ya da bugüne dokunulunca çağrılır.
function takvimKur(kok, { kayitlariAl, gunSecildi, bosGunSecildi }) {
  const bugun = () => new Date();
  let yil = bugun().getFullYear();
  let ay = bugun().getMonth();

  const ust = ogeYap("div", "takvim-ust");
  const onceki = ogeYap("button", "ikincil", "‹");
  const sonraki = ogeYap("button", "ikincil", "›");
  onceki.type = sonraki.type = "button";
  onceki.setAttribute("aria-label", D("Önceki ay", "Previous month"));
  sonraki.setAttribute("aria-label", D("Sonraki ay", "Next month"));
  const baslik = ogeYap("h3", "takvim-baslik");
  baslik.setAttribute("aria-live", "polite");
  ust.append(onceki, baslik, sonraki);

  const tablo = ogeYap("table", "takvim-tablo");
  const ozet = ogeYap("p", "takvim-ozet");
  const lejant = ogeYap("div", "takvim-lejant");
  lejant.append(ogeYap("span", "", D("Rüya sayısı:", "Dreams:")));
  for (const [seviye, yazi] of [[1, "1"], [2, "2"], [3, "3+"]]) {
    const parca = ogeYap("span", "lejant-parca");
    const kutu = ogeYap("span", `lejant-kutu yogunluk-${seviye}`);
    kutu.setAttribute("aria-hidden", "true");
    parca.append(kutu, document.createTextNode(yazi));
    lejant.append(parca);
  }

  const aylarBaslik = ogeYap("h3", "aylar-baslik", D("Son 6 ay", "Last 6 months"));
  const aylarAciklama = ogeYap("p", "kucuk", D("Her ay kaç rüya kaydettiğin, o ay en sık hangi temayı gördüğün ve en sık hangi duyguyu seçtiğin. Bir aya dokununca takvim o aya gider.",
    "How many dreams you saved each month, the theme you saw most and the feeling you picked most. Tap a month to move the calendar there."));
  const aylar = ogeYap("ol", "aylar");

  kok.replaceChildren(ust, tablo, lejant, ozet, aylarBaslik, aylarAciklama, aylar);

  function ayGit(yeniYil, yeniAy) {
    const t = new Date(yeniYil, yeniAy, 1);
    yil = t.getFullYear();
    ay = t.getMonth();
    ciz();
  }

  onceki.addEventListener("click", () => ayGit(yil, ay - 1));
  sonraki.addEventListener("click", () => ayGit(yil, ay + 1));
  tablo.addEventListener("click", (olay) => {
    const dugme = olay.target.closest("button[data-gun]");
    if (!dugme) return;
    if (dugme.dataset.bos) bosGunSecildi(dugme.dataset.gun);
    else gunSecildi(dugme.dataset.gun);
  });
  aylar.addEventListener("click", (olay) => {
    const dugme = olay.target.closest("button[data-ay]");
    if (dugme) ayGit(Number(dugme.dataset.yil), Number(dugme.dataset.ay));
  });

  function tabloyuCiz(sayilar) {
    const bugunAnahtari = gunAnahtari(bugun());
    const baslikSatiri = ogeYap("tr");
    for (const [kisa, uzun] of GUN_ADLARI) {
      const hucre = ogeYap("th", "", kisa);
      hucre.scope = "col";
      hucre.abbr = uzun;
      baslikSatiri.append(hucre);
    }
    const govde = ogeYap("tbody");
    for (const hafta of ayIzgarasi(yil, ay)) {
      const satir = ogeYap("tr");
      for (const gun of hafta) {
        const hucre = ogeYap("td");
        if (gun) {
          const sayi = sayilar.get(gun) || 0;
          const etiket = `${gunYazisi(gun)}: ${sayi ? ruyaSay(sayi) : D("rüya yok", "no dreams")}`;
          const gelecek = gun > bugunAnahtari;
          const icerik = ogeYap(gelecek ? "span" : "button", "takvim-gun" + (sayi ? ` yogunluk-${yogunluk(sayi)}` : gelecek ? " gelecek" : " bos-gun"));
          let aciklama = etiket;
          if (!gelecek) {
            icerik.type = "button";
            icerik.dataset.gun = gun;
            if (!sayi) icerik.dataset.bos = "1";
            aciklama += sayi ? D(". Rüyaları görmek için dokun.", ". Tap to see the dreams.") : D(". Rüya eklemek için dokun.", ". Tap to add a dream.");
            icerik.title = aciklama;
          }
          icerik.setAttribute("aria-label", aciklama);
          if (gun === bugunAnahtari) {
            icerik.classList.add("bugun");
            icerik.setAttribute("aria-current", "date");
          }
          icerik.textContent = String(Number(gun.slice(8)));
          hucre.append(icerik);
        }
        satir.append(hucre);
      }
      govde.append(satir);
    }
    const bas = ogeYap("thead");
    bas.append(baslikSatiri);
    tablo.replaceChildren(bas, govde);
  }

  function ayOzetYazisi(o) {
    if (!o.sayi) return `${AY_ADLARI[o.ay]} ${o.yil}: ` + D("kayıtlı rüya yok.", "no saved dreams.");
    const parcalar = [`${AY_ADLARI[o.ay]} ${o.yil}: ${ruyaSay(o.sayi)}, ` +
      D(`${o.gunSayisi} farklı gün.`, o.gunSayisi === 1 ? "on 1 day." : `on ${o.gunSayisi} different days.`)];
    if (o.enSikTema) parcalar.push(D("En sık tema: ", "Most frequent theme: ") + `${TEMALAR.find((t) => t.id === o.enSikTema.id).ad} (${o.enSikTema.sayi}).`);
    if (o.enSikDuygu) parcalar.push(D("En sık duygu: ", "Most frequent feeling: ") + `${duyguAdi(o.enSikDuygu.id)} (${o.enSikDuygu.sayi}).`);
    return parcalar.join(" ");
  }

  function aylariCiz(kayitlar) {
    const ozetler = aylikOzet(kayitlar, bugun(), 6).reverse(); // en yeni ay üstte
    const enCok = Math.max(1, ...ozetler.map((o) => o.sayi));
    aylar.replaceChildren(...ozetler.map((o) => {
      const satir = ogeYap("li");
      const dugme = ogeYap("button", "ay-satiri");
      dugme.type = "button";
      dugme.dataset.yil = o.yil;
      dugme.dataset.ay = o.ay;
      if (o.yil === yil && o.ay === ay) dugme.setAttribute("aria-current", "true");

      const ad = ogeYap("span", "ay-adi", `${AY_ADLARI[o.ay]} ${o.yil}`);
      const cubukKutu = ogeYap("span", "ay-cubuk-kutu");
      const cubuk = ogeYap("span", "ay-cubuk");
      cubuk.style.width = `${(o.sayi / enCok) * 100}%`;
      cubukKutu.append(cubuk);
      cubukKutu.setAttribute("aria-hidden", "true");
      const sayi = ogeYap("span", "ay-sayi", o.sayi ? ruyaSay(o.sayi) : D("rüya yok", "no dreams"));
      const ayrinti = [];
      if (o.enSikTema) ayrinti.push(TEMALAR.find((t) => t.id === o.enSikTema.id).ad);
      if (o.enSikDuygu) ayrinti.push(duyguAdi(o.enSikDuygu.id));
      const detay = ogeYap("span", "ay-detay", ayrinti.length ? D("En sık: ", "Most frequent: ") + ayrinti.join(" · ") : "");
      dugme.append(ad, cubukKutu, sayi, detay);
      satir.append(dugme);
      return satir;
    }));
  }

  function ciz() {
    const kayitlar = kayitlariAl();
    const simdi = bugun();
    baslik.textContent = `${AY_ADLARI[ay]} ${yil}`;
    sonraki.disabled = yil > simdi.getFullYear() || (yil === simdi.getFullYear() && ay >= simdi.getMonth());
    tabloyuCiz(gunlukSayilar(kayitlar));
    ozet.textContent = ayOzetYazisi(aylikOzet(kayitlar, new Date(yil, ay, 1), 1)[0]);
    aylariCiz(kayitlar);
  }

  return { ciz, ayGit };
}
