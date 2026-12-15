// Sesle yazma: konuşulanı yazıya çevirip rüya kutusuna ekler.
// Tarayıcının kendi konuşma tanıma özelliğini (Web Speech API) kullanıyor; DreamPath'e
// ayrı bir model ya da sunucu eklenmedi. Chrome sesi yazıya çevirmek için Google'a,
// Safari Apple'a gönderiyor. Sayfadaki not bunu kullanıcıya söylüyor.
// Firefox bu özelliği desteklemiyor; orada düğme hiç görünmez.

const RUYA_EN_UZUN = 3000;

// Konuşmadan gelen yazıyı mevcut metnin sonuna bir boşlukla ekler.
function metneEkle(mevcut, eklenen) {
  const yeni = eklenen.trim();
  if (!yeni) return mevcut;
  const ayrac = mevcut && !/\s$/.test(mevcut) ? " " : "";
  return (mevcut + ayrac + yeni).slice(0, RUYA_EN_UZUN);
}

const SES_HATALARI = {
  "not-allowed": "Mikrofon izni verilmedi. Tarayıcının adres çubuğundaki izinlerden açabilirsin.",
  "service-not-allowed": "Bu tarayıcı sesle yazmaya izin vermiyor.",
  "no-speech": "Ses duyamadım. Tekrar dokunup konuşabilirsin.",
  "audio-capture": "Mikrofon bulunamadı.",
  network: "Sesi yazıya çevirmek için internet gerekiyor.",
};

// kutu: rüya metni. dugme: başlat/durdur. durum: kısa durum yazısı.
// gorunurler: destek varsa gösterilecek öğeler. degisti(metin): metin değişince.
function sesliYazmaKur({ kutu, dugme, durum, gorunurler = [], degisti = () => {} }) {
  const Tanima = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Tanima) return { durdur() {} };

  dugme.hidden = false;
  for (const oge of gorunurler) oge.hidden = false;
  const dugmeYazisi = dugme.querySelector("span");

  let tanima = null;
  let baslangic = "";
  let hataOldu = false;

  function gorunum(dinliyor) {
    dugme.setAttribute("aria-pressed", String(dinliyor));
    dugmeYazisi.textContent = dinliyor ? "Durdur" : "Sesle yaz";
  }

  function baslat() {
    tanima = new Tanima();
    tanima.lang = "tr-TR";
    tanima.continuous = true;
    tanima.interimResults = true;
    baslangic = kutu.value;
    hataOldu = false;

    // Her sonuçta o ana kadar duyulan her şey baştan birleştirilir. Kesinleşmemiş
    // parçalar da görünür, sonra düzeltilmiş hâlleriyle değişir.
    tanima.addEventListener("result", (olay) => {
      const duyulan = Array.from(olay.results, (sonuc) => sonuc[0].transcript).join(" ").replace(/\s+/g, " ");
      kutu.value = metneEkle(baslangic, duyulan);
      degisti(kutu.value);
    });
    tanima.addEventListener("error", (olay) => {
      hataOldu = true;
      durum.textContent = SES_HATALARI[olay.error] || "Sesle yazma durdu. Tekrar deneyebilirsin.";
    });
    tanima.addEventListener("end", () => {
      tanima = null;
      gorunum(false);
      if (!hataOldu) durum.textContent = "Kayıt durdu. İstersen metni elle düzeltebilirsin.";
    });

    try {
      tanima.start();
    } catch {
      tanima = null;
      durum.textContent = "Sesle yazma başlatılamadı.";
      return;
    }
    gorunum(true);
    durum.textContent = "Dinliyorum. Bitince Durdur'a dokun.";
  }

  function durdur() {
    if (tanima) tanima.stop();
  }

  dugme.addEventListener("click", () => (tanima ? durdur() : baslat()));
  return { durdur };
}
