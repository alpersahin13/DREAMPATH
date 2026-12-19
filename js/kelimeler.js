// Rüyada tanınan bütün kelimeler, metindeki yerleriyle: [{ bas, son, tema }].
// Sonuç ekranındaki "Rüyanda bulduğum kelimeler" bölümü bunları işaretliyor.
//   tema: true  → kelime, kartı açılan temalardan birine ait
//   tema: false → kelime "Rüyana özel" etiketlerinde ya da resim tarifinin sözlüklerinde var
// Buraya sadece bir işe yarayan kelimeler giriyor. "dün", "birden", "gittim" gibi her rüyada
// geçen sözler işaretlenmiyor.
//
// Bu dosya sayfada eslestir-en.js, dreamscape.js ve ruyana-ozel.js'ten SONRA yüklenmeli.

function ruyaKelimeleri(metin, sonuclar = []) {
  const bulunan = new Map();
  for (const s of sonuclar) for (const e of s.eslesenler) bulunan.set(e.bas, { bas: e.bas, son: e.son, tema: true });

  // Resim tarifi ilk beş temanın sahnesine bakıyor; kartı açılmayan temaların kelimeleri de tanındı.
  for (const s of ruyaEslestir(metin, 5)) for (const e of s.eslesenler) {
    if (!bulunan.has(e.bas)) bulunan.set(e.bas, { bas: e.bas, son: e.son, tema: false });
  }

  const dil = dreamscapeDili(metin);
  const sade = dil !== "en" && !/[çğıöşüÇĞİÖŞÜ]/.test(metin);
  const kokler = [DREAMSCAPE_SOZLUK, DREAMSCAPE_RENKLER, RUYA_MOTIF_SOZLUGU].flatMap((s) => sozlukKokleri(s, sade, dil));
  const { fiiller } = ruyaOlaylari(metin);
  for (const w of dreamscapeKelimeleri(metin, dil, sade)) {
    if (bulunan.has(w.bas)) continue;
    if (fiiller.has(w.bas) || kokler.some((x) => kokUyar(w.k, x))) bulunan.set(w.bas, { bas: w.bas, son: w.son, tema: false });
  }
  return [...bulunan.values()].sort((a, b) => a.bas - b.bas);
}
