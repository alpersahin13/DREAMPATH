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

const ADLAR = ["DEPO", "DUYGULAR", "duyguAdi", "gunAnahtari", "dumpaKayitEkle", "kayitTemalari", "YOK", "dumpFiltrele", "sayimlar", "gunlukSayilar", "ayIzgarasi", "aylikOzet", "eserAnahtari", "eserBul", "klasordeDegistir"];
function yukle(depo) {
  return new Function("localStorage", oku("js/temalar.js") + oku("js/oneriler.js") + oku("js/veri.js") + `; return { ${ADLAR.join(", ")} };`)(depo);
}

let hata = 0;
function kontrol(kosul, ad) {
  console.log((kosul ? "  ok   " : "  HATA ") + ad);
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

console.log(hata ? `${hata} hata` : "Hepsi geçti.");
process.exitCode = hata ? 1 : 0;
