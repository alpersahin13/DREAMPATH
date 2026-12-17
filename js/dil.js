// Arayüz dili: Türkçe ya da İngilizce. Sağ üstteki TR | ENG düğmesi seçer.
// Seçim bu tarayıcıda saklanır; dil değişince sayfa yeniden yüklenir ve bütün yazılar
// baştan o dille kurulur. Bu dosya bütün betiklerden ÖNCE yüklenmeli: D() ve DIL
// diğer dosyalarda kullanılıyor.
//
// Kodun içindeki yazılar D("Türkçesi", "English") diye iki dilde yan yana yazıldı.
// Sayfadaki sabit yazıların İngilizcesi index.html'de data-en niteliklerinde duruyor.

const DIL_ANAHTARI = "dreampath:dil";

const DIL = (() => {
  try { return localStorage.getItem(DIL_ANAHTARI) === "en" ? "en" : "tr"; } catch { return "tr"; }
})();

// Tarih ve sayı biçimi için.
const YEREL = DIL === "en" ? "en-GB" : "tr-TR";

// D("Oynat", "Play"). İkinci yazı bir fonksiyon da olabilir, o zaman ...d ile çağrılır.
function D(tr, en, ...d) {
  const yazi = DIL === "en" ? en : tr;
  return typeof yazi === "function" ? yazi(...d) : yazi;
}

// "3 rüya" / "3 dreams".
const ruyaSay = (n) => D(`${n} rüya`, n === 1 ? "1 dream" : `${n} dreams`);

// Dil değişince açık olan sonuç, yenilenen sayfada da gösterilsin diye.
const SONUCU_GOSTER = "dreampath:sonucu-goster";

(function () {
  if (typeof document === "undefined") return; // testler

  document.documentElement.lang = DIL;
  if (DIL === "en") {
    // data-en: yazı, data-en-placeholder / -aria-label / -title / -content: nitelik.
    // <template> içleri ayrı bir belge parçası; onlara da bakılır.
    const kokler = [document, ...[...document.querySelectorAll("template")].map((t) => t.content)];
    for (const kok of kokler) {
      for (const oge of kok.querySelectorAll("[data-en]")) oge.textContent = oge.dataset.en;
      for (const nitelik of ["placeholder", "aria-label", "title", "content"]) {
        const ad = "en" + nitelik.replace(/(^|-)(\w)/g, (_, __, h) => h.toUpperCase());
        for (const oge of kok.querySelectorAll(`[data-en-${nitelik}]`)) oge.setAttribute(nitelik, oge.dataset[ad]);
      }
    }
  }

  for (const dugme of document.querySelectorAll("[data-dil]")) {
    dugme.setAttribute("aria-pressed", String(dugme.dataset.dil === DIL));
    dugme.addEventListener("click", () => {
      if (dugme.dataset.dil === DIL) return;
      try {
        localStorage.setItem(DIL_ANAHTARI, dugme.dataset.dil);
        const sonuc = document.getElementById("sonuc");
        if (sonuc && !sonuc.hidden && document.getElementById("ruya")?.value.trim()) {
          sessionStorage.setItem(SONUCU_GOSTER, "1");
        }
      } catch { /* kaydedilemezse sadece bu açılışta değişir */ }
      location.reload();
    });
  }
})();
