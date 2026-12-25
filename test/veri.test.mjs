// js/veri.js testleri: kayıtlar, filtreler, takvim ve evren hesapları.
// Çalıştırmak için: node test/veri.test.mjs  (paket gerektirmez)

import { readFileSync } from "node:fs";

const oku = (yol) => readFileSync(new URL("../" + yol, import.meta.url), "utf8");

// Tarayıcıdaki localStorage yerine basit bir sözlük.
function sahteDepo(baslangic = {}) {
  const veri = { ...baslangic };
  return {
    veri,
    getItem: (k) => (k in veri ? veri[k] : null),
    setItem: (k, v) => { veri[k] = String(v); },
    removeItem: (k) => { delete veri[k]; },
  };
}

const ADLAR = ["DEPO", "DUYGULAR", "duyguAdi", "gunAnahtari", "dumpaKayitEkle", "eskiRuyaEkle", "kayitTemalari", "YOK", "dumpFiltrele", "sayimlar", "gunlukSayilar", "ayIzgarasi", "aylikOzet", "eserAnahtari", "eserBul", "klasordeDegistir", "evrenDuzeni", "evrenBoyutu", "ozetle", "takimyildizDuzeni", "TEMALAR"];
function yukle(depo) {
  return new Function("localStorage", oku("js/dil.js") + oku("js/temalar.js") + oku("js/oneriler.js") + oku("js/veri.js") + `; return { ${ADLAR.join(", ")} };`)(depo);
}

let hata = 0;
function kontrol(kosul, ad, ek = "") {
  console.log((kosul ? "  ok   " : "  HATA ") + ad + (kosul ? "" : " " + ek));
  if (!kosul) hata++;
}

const V = yukle(sahteDepo());

// Gün anahtarı yerel saate göre olmalı, UTC'ye göre değil.
kontrol(V.gunAnahtari(new Date(2026, 11, 16, 0, 30)) === "2026-12-16", "gece yarısından sonraki rüya aynı güne düşüyor");
kontrol(V.gunAnahtari(new Date(2026, 0, 5, 23, 59)) === "2026-01-05", "ay ve gün iki haneli");

// Duygular
kontrol(V.DUYGULAR.length === 5, "beş duygu var");
kontrol(V.duyguAdi("kaygi") === "Kaygı" && V.duyguAdi("yok") === "" && V.duyguAdi(null) === "", "duygu adı, bilinmeyen duygu boş");

// Kayıt ekleme
{
  const t1 = new Date(2026, 11, 10, 8);
  let liste = V.dumpaKayitEkle([], { metin: "Uçuyordum", temalar: ["ucmak"], duygu: "mutluluk" }, t1);
  kontrol(liste.length === 1 && liste[0].duygu === "mutluluk" && liste[0].tarih === t1.toISOString(), "ilk kayıt duygusuyla ekleniyor");

  const ayni = V.dumpaKayitEkle(liste, { metin: "Uçuyordum", temalar: ["ucmak"], duygu: "kaygi" }, new Date(2026, 11, 11));
  kontrol(ayni.length === 1 && ayni[0].id === liste[0].id && ayni[0].duygu === "kaygi", "aynı metin arka arkaya gelince yeni kayıt açılmıyor");

  liste = V.dumpaKayitEkle(liste, { metin: "Düşüyordum", temalar: ["dusmek"] }, new Date(2026, 11, 12));
  kontrol(liste.length === 2 && liste[0].metin === "Düşüyordum" && liste[0].duygu === null, "yeni rüya başa ekleniyor, duygu seçilmediyse boş");

  const eskiId = liste[1].id;
  const guncel = V.dumpaKayitEkle(liste, { metin: "Uçuyordum", temalar: ["ucmak"], duygu: "saskinlik", guncellenecekId: eskiId }, new Date(2026, 11, 13));
  kontrol(guncel.length === 2 && guncel[1].duygu === "saskinlik" && guncel[1].tarih === liste[1].tarih,
    "Dump'tan açılan rüya değişmeden gönderilince o kayıt güncelleniyor, tarihi değişmiyor");

  const degisti = V.dumpaKayitEkle(liste, { metin: "Uçuyordum, sonra düştüm", temalar: ["ucmak", "dusmek"], guncellenecekId: eskiId }, new Date(2026, 11, 13));
  kontrol(degisti.length === 3, "açılan rüyanın metni değiştiyse yeni kayıt açılıyor");
  kontrol(liste.length === 2, "verilen liste değiştirilmiyor");
}

// Depo: bozuk veri
{
  const depo = sahteDepo({ "dreampath:dump": JSON.stringify([
    { id: "a", metin: "x", tarih: "2026-12-01T08:00:00Z" },
    { id: "b", metin: "y", tarih: "dün" },
    null, 5,
  ]) });
  const D = yukle(depo).DEPO;
  kontrol(D.dumpOku().length === 1, "tarihi okunamayan ve bozuk kayıtlar atlanıyor");
  D.dumpYaz([]);
  kontrol(!("dreampath:dump" in depo.veri), "boş liste yazılınca anahtar siliniyor");
  const D2 = yukle(sahteDepo({ "dreampath:dump": "{bozuk" })).DEPO;
  kontrol(Array.isArray(D2.dumpOku()) && D2.dumpOku().length === 0, "JSON bozuksa boş liste");
}

// Filtreler
{
  const k = (id, gun, temalar, duygu) => ({ id, metin: id, tarih: new Date(2026, 11, gun, 9).toISOString(), temalar, duygu });
  const liste = [
    k("a", 15, ["ucmak", "dusmek"], "mutluluk"),
    k("b", 10, ["dusmek"], "kaygi"),
    k("c", 3, [], null),
    k("d", 1, ["okul"], "bilinmeyen-duygu"),
  ];
  const idler = (f) => V.dumpFiltrele(liste, f).map((x) => x.id).join("");
  kontrol(idler({}) === "abcd", "filtre yokken hepsi");
  kontrol(idler({ bas: "2026-12-03", son: "2026-12-10" }) === "bc", "tarih aralığının iki ucu da dahil");
  kontrol(idler({ tema: "dusmek" }) === "ab", "temaya göre");
  kontrol(idler({ tema: V.YOK }) === "c", "tema bulunamayanlar");
  kontrol(idler({ duygu: "kaygi" }) === "b", "duyguya göre");
  kontrol(idler({ duygu: V.YOK }) === "cd", "duygusu seçilmemiş ya da tanınmayanlar");
  kontrol(idler({ tema: "dusmek", duygu: "mutluluk", bas: "2026-12-12" }) === "a", "filtreler birlikte çalışıyor");
  const s = V.sayimlar(liste);
  kontrol(s.tema.get("dusmek") === 2 && s.tema.get(V.YOK) === 1 && s.duygu.get(V.YOK) === 2, "sayımlar");
}

// Takvim
{
  const aralik = V.ayIzgarasi(2026, 11);
  kontrol(aralik.every((h) => h.length === 7), "her hafta yedi gün");
  kontrol(aralik[0][0] === null && aralik[0][1] === "2026-12-01", "1 Aralık 2026 salı, haftanın ikinci kutusu");
  kontrol(aralik.flat().filter(Boolean).length === 31, "Aralık'ta 31 gün");
  const subat = V.ayIzgarasi(2027, 1);
  kontrol(subat.flat().filter(Boolean).length === 28 && subat[0][0] === "2027-02-01", "Şubat 2027 pazartesi başlıyor, 28 gün");
  kontrol(V.ayIzgarasi(2028, 1).flat().filter(Boolean).length === 29, "artık yılda Şubat 29 gün");

  const k = (gun, ay, temalar, duygu) => ({ id: "" + gun + ay, metin: "x", tarih: new Date(2026, ay, gun, 22, 50).toISOString(), temalar, duygu });
  const liste = [k(16, 11, ["dusmek"], "kaygi"), k(16, 11, ["ucmak"], "mutluluk"), k(2, 11, ["ucmak"], "mutluluk"), k(20, 10, ["okul"], null)];
  const sayi = V.gunlukSayilar(liste);
  kontrol(sayi.get("2026-12-16") === 2 && sayi.get("2026-12-02") === 1, "aynı gündeki rüyalar sayılıyor");

  const ozet = V.aylikOzet(liste, new Date(2026, 11, 16), 3);
  kontrol(ozet.map((o) => o.ay).join() === "9,10,11", "son üç ay, eskiden yeniye");
  const aralikOzet = ozet[2];
  kontrol(aralikOzet.sayi === 3 && aralikOzet.gunSayisi === 2, "Aralık: 3 rüya, 2 gün");
  kontrol(aralikOzet.enSikTema.id === "ucmak" && aralikOzet.enSikTema.sayi === 2, "en sık tema");
  kontrol(aralikOzet.enSikDuygu.id === "mutluluk", "en sık duygu");
  kontrol(ozet[1].enSikDuygu === null && ozet[0].sayi === 0 && ozet[0].enSikTema === null, "duygusuz ve boş aylar");
  const yilDonumu = V.aylikOzet([], new Date(2027, 0, 10), 2);
  kontrol(yilDonumu[0].yil === 2026 && yilDonumu[0].ay === 11, "yıl dönümünde önceki ay Aralık 2026");
}

// Klasör
{
  const film = { ad: "It Follows", kim: "David Robert Mitchell" };
  const anahtar = V.eserAnahtari("film", film);
  const bulunan = V.eserBul(anahtar);
  kontrol(bulunan && bulunan.tur === "film" && bulunan.eser.yil === 2014 && bulunan.temaId === "kovalanmak", "anahtardan eser ve teması bulunuyor");
  kontrol(V.eserBul("film|Yok Böyle|Kimse") === null, "olmayan eser null");
  let liste = V.klasordeDegistir([], anahtar, new Date(2026, 11, 16));
  kontrol(liste.length === 1 && liste[0].anahtar === anahtar, "ekleniyor");
  liste = V.klasordeDegistir(liste, "kitap|A|B");
  kontrol(liste[0].anahtar === "kitap|A|B", "yeni eklenen başta");
  kontrol(V.klasordeDegistir(liste, anahtar).length === 1, "ikinci kez basınca çıkıyor");
  const depo = sahteDepo({ "dreampath:klasor": '[{"anahtar":"a","tarih":"x"},{"anahtar":5},null]' });
  kontrol(yukle(depo).DEPO.klasorOku().length === 1, "bozuk klasör kayıtları atlanıyor");
}

// Rüya evreni
{
  const k = (id, temalar, gun) => ({ id, metin: id, tarih: new Date(2026, 11, gun).toISOString(), temalar });
  const liste = [k("a", ["kovalanmak", "dusmek"], 1), k("b", ["okul", "gec-kalmak", "sinav"], 2), k("c", ["yuzmek"], 3),
    k("d", ["ucmak"], 4), k("e", ["ucmak"], 5), k("f", ["dusmek", "tekrar-denemek"], 6), k("g", [], 7), k("h", ["yok-boyle"], 8)];
  const d = V.evrenDuzeni(liste, 360, 360);
  kontrol(d.temalar.length === 8, "sadece rüyası olan temalar yıldız oluyor");
  kontrol(d.ruyalar.length === 6, "teması olmayan ya da tanınmayan rüyalar haritada yok");
  kontrol(d.kenarlar.length === 5, "aynı rüyadaki temalar arasında çizgi var");
  kontrol(d.temalar.find((t) => t.id === "ucmak").sayi === 2 && d.temalar.find((t) => t.id === "ucmak").r > d.temalar.find((t) => t.id === "yuzmek").r,
    "çok rüyası olan yıldız daha büyük");
  kontrol(JSON.stringify(V.evrenDuzeni(liste, 360, 360)) === JSON.stringify(d), "aynı kayıtlar hep aynı haritayı veriyor");
  const icinde = d.temalar.every((t) => t.x - t.r >= 0 && t.x + t.r <= 360 && t.y - t.r >= 0 && t.y + t.r <= 360) &&
    d.ruyalar.every((r) => r.x >= 0 && r.x <= 360 && r.y >= 0 && r.y <= 360);
  kontrol(icinde, "her şey çerçevenin içinde");
  let enYakin = Infinity;
  for (const a of d.temalar) for (const b of d.temalar) if (a !== b) enYakin = Math.min(enYakin, Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r);
  kontrol(enYakin > 30, "yıldızlar birbirine değmiyor", enYakin);
  const hepsi = V.evrenDuzeni([k("t", ["kovalanmak", "dusmek", "okul", "gec-kalmak", "yasayan-olu", "tekrar-denemek", "ucmak", "varlik-hissetmek", "sinav", "saldiri", "donup-kalmak", "olu-canli", "cocuk-olmak", "oldurulmek", "yuzmek"], 1)], 360, 360);
  kontrol(hepsi.temalar.length === 15 && hepsi.temalar.every((t) => Number.isFinite(t.x) && Number.isFinite(t.y)), "15 tema birden sorun çıkarmıyor");
  kontrol(V.evrenBoyutu(1) === 360 && V.evrenBoyutu(15) === 360 && V.evrenBoyutu(56) === 700, "harita 15 temadan sonra büyüyor");
  for (const n of [20, 30, 55]) {
    const ids = V.TEMALAR.map((t) => t.id).slice(0, n);
    const B = V.evrenBoyutu(n);
    const dd = V.evrenDuzeni(ids.map((id, i) => k("c" + i, [id, ids[(i + 1) % n]], 1)), B, B);
    let m = Infinity;
    for (const a of dd.temalar) for (const b of dd.temalar) if (a !== b) m = Math.min(m, Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r);
    kontrol(dd.temalar.length === n && m > 30, `${n} temada da yıldızlar birbirine değmiyor`, m);
  }
  kontrol(V.evrenDuzeni([], 360, 360).temalar.length === 0, "boş liste boş harita");
  const dk = (id, temalar, duygu) => ({ ...k(id, temalar, 1), duygu });
  const dd = V.evrenDuzeni([dk("a", ["dusmek", "ucmak"], "kaygi"), dk("b", ["dusmek"], "kaygi"), dk("c", ["yuzmek"], "mutluluk"), dk("d", ["okul"], "uydurma"), dk("e", [], "ofke")], 360, 360);
  kontrol(dd.duygular.map((d) => d.id).join(",") === "kaygi,mutluluk", "sadece teması olan rüyalarda seçilen gerçek duygular gezegen oluyor", dd.duygular.map((d) => d.id));
  kontrol(dd.duygular.find((d) => d.id === "kaygi").sayi === 2, "duygu gezegeni kaç rüyada seçildiğini biliyor");
  const dusmekKaygi = dd.duyguKenarlari.find((e) => e.tema === "dusmek" && e.duygu === "kaygi");
  kontrol(dusmekKaygi && dusmekKaygi.w === 2 && dd.duyguKenarlari.length === 3, "tema ile duygu arasındaki bağ sayılıyor");
  const hepsiIcinde = [...dd.temalar, ...dd.duygular].every((n) => n.x - n.r >= 0 && n.x + n.r <= 360 && n.y - n.r >= 0 && n.y + n.r <= 360);
  kontrol(hepsiIcinde, "gezegenler de çerçevenin içinde");
  let gm = Infinity;
  const hepsiD = [...dd.temalar, ...dd.duygular];
  for (const a of hepsiD) for (const b of hepsiD) if (a !== b) gm = Math.min(gm, Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r);
  kontrol(gm > 30, "gezegenler yıldızlara değmiyor", gm);
  const genis = V.evrenDuzeni(liste, 520, 520, 1.45);
  kontrol(genis.temalar.every((t) => t.x - t.r >= 0 && t.x + t.r <= 520), "geniş ekran ölçeğinde de çerçevenin içinde");
  kontrol(V.ozetle("a  b\n c") === "a b c" && V.ozetle("x".repeat(200), 10) === "x".repeat(10) + "…", "özet");
}

// Sonuçtaki küçük yıldız haritası
{
  const d = V.takimyildizDuzeni(["ucmak", "dusmek", "yuzmek"], 340, 150);
  kontrol(d.length === 3 && d[0].r > d[1].r, "üç tema üç yıldız, ilki en büyük");
  kontrol(d.every((y) => y.x - y.r >= 0 && y.x + y.r <= 340 && y.y - y.r >= 0 && y.y + y.r <= 150), "yıldızlar çerçevenin içinde");
  kontrol(JSON.stringify(V.takimyildizDuzeni(["ucmak", "dusmek", "yuzmek"])) === JSON.stringify(V.takimyildizDuzeni(["ucmak", "dusmek", "yuzmek"])), "aynı temalar aynı resim");
  kontrol(V.takimyildizDuzeni([]).length === 0 && V.takimyildizDuzeni(["okul", "okul"]).length === 1, "boş liste boş, tekrar eden tema bir kez");
  kontrol(V.takimyildizDuzeni(["a", "b", "c", "d"]).length === 3, "en fazla üç yıldız");
  const tek = V.takimyildizDuzeni(["sinav"], 340, 150)[0];
  kontrol(Math.abs(tek.x - 170) < 20 && Math.abs(tek.y - 75) < 20, "tek tema ortada");
}

// Takvimden eski rüya ekleme.
{
  const simdi = new Date(2026, 11, 19, 10, 0);
  const k = (id, ...t) => ({ id, metin: id, temalar: [], tarih: new Date(...t).toISOString() });
  const liste = [k("yeni", 2026, 11, 18, 9), k("eski", 2026, 10, 1, 9)];
  const ekle = (gun) => V.eskiRuyaEkle(liste, { metin: "x", temalar: ["okul"], duygu: "kaygi", gun }, simdi);
  const o = ekle("2026-12-05");
  kontrol(o.liste.map((x) => x.id).join() === `yeni,${o.kayit.id},eski`, "eski rüya tarih sırasına göre araya giriyor");
  kontrol(V.gunAnahtari(o.kayit.tarih) === "2026-12-05" && o.kayit.saatsiz === true, "seçilen güne, saatsiz kaydediliyor");
  kontrol(liste.length === 2, "verilen liste değişmiyor");
  kontrol(ekle("2020-01-01").liste.at(-1).metin === "x", "en eski rüya sona gidiyor");
  kontrol(ekle("2026-12-19").liste[0].metin === "x", "bugün eklenebiliyor");
  kontrol(["2026-12-20", "", "2026-02-31", "dün"].every((g) => ekle(g) === null), "gelecek ve geçersiz günler reddediliyor");
}

console.log(hata ? `${hata} hata` : "Hepsi geçti.");
process.exitCode = hata ? 1 : 0;
