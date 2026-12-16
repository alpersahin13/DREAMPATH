// Rüya kutusunun bulut biçimi. Kutunun çevresine, boyutuna göre hesaplanan kabarık
// bir çizgi çizilir; kutu büyüyüp küçüldükçe bulut yeniden çizilir.

// genislik x yukseklik alanın içine bulut yolu. Kabarcıklar iç dikdörtgenin çevresi
// boyunca, saat yönünde dizilir: üstte büyük ve düzensiz, yanlarda orta boy, altta basık
// dalgalar. PAY her kenarda kabarcığın taşabileceği boşluk. Aynı boyut hep aynı bulutu verir.
const BULUT_PAYI = { ust: 34, yan: 20, alt: 12 };

function bulutYolu(genislik, yukseklik, pay = BULUT_PAYI) {
  const sol = pay.yan, ust = pay.ust;
  const ic = { g: Math.max(genislik - 2 * pay.yan, 40), y: Math.max(yukseklik - pay.ust - pay.alt, 40) };
  const cevre = 2 * (ic.g + ic.y);

  // Çevre üzerindeki s uzaklığındaki nokta ve hangi kenarda olduğu.
  const nokta = (s) => {
    s = ((s % cevre) + cevre) % cevre;
    if (s < ic.g) return { x: sol + s, y: ust, kenar: "ust" };
    s -= ic.g;
    if (s < ic.y) return { x: sol + ic.g, y: ust + s, kenar: "yan" };
    s -= ic.y;
    if (s < ic.g) return { x: sol + ic.g - s, y: ust + ic.y, kenar: "alt" };
    s -= ic.g;
    return { x: sol, y: ust + ic.y - s, kenar: "yan" };
  };

  let tohum = 11;
  const sonraki = () => { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; };
  // Kabarcığın kiriş boyu; yarım daire olduğunda kenardan taşması kirişin yarısı kadar.
  const kirisBoyu = (kenar) => kenar === "ust" ? pay.ust * 2 * (0.55 + sonraki() * 0.45)
    : kenar === "yan" ? pay.yan * 2 * (0.8 + sonraki() * 0.2)
    : 70 + sonraki() * 45;

  // Önce boyları çıkar, sonra toplam çevreye tam otursun diye ölçekle. Başlangıç sol üst
  // köşenin biraz gerisinde, böylece köşeler bir kabarcığın ortasına düşer.
  const baslangic = -pay.yan * 0.9;
  const boylar = [];
  let s = 0;
  while (s < cevre) {
    const boy = kirisBoyu(nokta(baslangic + s + 8).kenar);
    boylar.push(boy);
    s += boy;
  }
  const oran = cevre / s;

  const ilk = nokta(baslangic);
  const parcalar = [`M${ilk.x.toFixed(1)} ${ilk.y.toFixed(1)}`];
  let yer = baslangic;
  for (const boy of boylar) {
    const bas = nokta(yer);
    yer += boy * oran;
    const son = nokta(yer);
    const kiris = Math.hypot(son.x - bas.x, son.y - bas.y);
    // Altta yarıçap kirişten büyük: kabarcık değil, hafif bir dalga. Köşeyi dönen uzun
    // bir yay yarım daire olursa kutunun çok dışına taşar; onun yüksekliği yan payla sınırlı.
    const yariKiris = kiris / 2;
    const yukseklik = bas.kenar !== son.kenar ? Math.min(yariKiris, pay.yan * 1.1) : yariKiris;
    const r = bas.kenar === "alt" && son.kenar === "alt" ? kiris * 0.9
      : (yukseklik * yukseklik + yariKiris * yariKiris) / (2 * yukseklik);
    parcalar.push(`A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${son.x.toFixed(1)} ${son.y.toFixed(1)}`);
  }
  parcalar.push("Z");
  return parcalar.join(" ");
}

// kutu: textarea. Kutu, içinde SVG bulunan .bulut sarmalayıcısının içinde olmalı.
function bulutKur(kutu) {
  const sarmal = kutu.closest(".bulut");
  if (!sarmal) return;
  const svg = sarmal.querySelector(".bulut-sekil");
  const yollar = svg.querySelectorAll("path");
  const ciz = () => {
    const g = Math.round(sarmal.clientWidth);
    const y = Math.round(sarmal.clientHeight);
    if (!g || !y) return;
    svg.setAttribute("viewBox", `0 0 ${g} ${y}`);
    const d = bulutYolu(g, y);
    for (const yol of yollar) yol.setAttribute("d", d);
  };
  ciz();
  if ("ResizeObserver" in window) new ResizeObserver(ciz).observe(sarmal);
  else window.addEventListener("resize", ciz);
}
