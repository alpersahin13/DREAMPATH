# Slop denetimi

Uygulamamdaki yazıların yapay zekâ yazısı gibi okunup okunmadığına Wikipedia'nın "Signs of AI writing" sayfasındaki işaretlerle baktım. Baktığım yerler sayfada görünen bütün metinler (`index.html`), 56 temanın adı ve açıklamaları, uygulamanın durum ve hata mesajları, README, `docs/` klasörü ve git geçmişindeki commit mesajları.

Sayfanın kendi uyarısına uydum: tek bir kelime ya da kalıp bir şey kanıtlamıyor. Kelimeyi değiştirmek yerine altındaki sorunu aradım. Yani cümle uygulamanın yapmadığı bir şeyi mi söylüyor, kaynağı yok mu, gereksiz mi.

## Temiz çıkanlar

- Sohbet botu kalıntısı yok ("Elbette!", "İşte...", "Umarım yardımcı olur").
- Doldurulmamış yer tutucu, `lorem`, `example.com`, `TODO` yok.
- Uydurma kullanıcı sayısı, yorum, rozet yok. Anketteki yüzdeler Nielsen ve ark. makalesinden ve her biri tema kartında kaynağıyla yazıyor.
- Commit mesajları somut: `fix: linkten açılan sekme sayfanın ortasından açılıyordu`. "Improved, streamlined, ensured" gibi yığılmış güvence cümleleri yok.
- Arayüz metinleri kısa ve düz: "Bu gece ne gördün?", "Henüz kayıtlı bir rüyan yok.", "Arşive ekle".
