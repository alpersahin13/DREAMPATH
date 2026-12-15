# Benzer projeler

GitHub'da sitesi yayında olan iki rüya günlüğünü inceledim. README'lerini, kodlarını ve sitelerini okudum. "(Benim testim)" yazan alanlar, siteyi telefondan ve bilgisayardan kendim denedikten sonra doldurulacak.

## 1. Dreamingsheep

- Repo: https://github.com/talpitoo/dreamingsheep
- Site: https://dreamingsheep.net
- Ne yapıyor: Rüyalarını kaydedip sembollerle etiketlediğin ve örüntü aradığın bir çevrimiçi günlük. README'deki tanımı: "log dreams, tag them with symbols, find patterns." İçinde "electric sheep" adında, Anthropic API'siyle çalışan bir yapay zekâ yardımcısı var ve kendini "your dream copilot, not an oracle" diye tanıtıyor.
- Nasıl kullanılıyor: E-posta ve şifreyle kayıt olmak gerekiyor. Rüyalar, semboller, istatistik, arama ve ayarlar ekranları var.
- Teknik: Next.js, TypeScript, Prisma, PostgreSQL. Sunucu, veritabanı ve giriş sistemi var.
- Lisans: Açık kaynak değil, "Source Available License". Kodu okumaya izin veriyor ama başka bir yerde yayına almayı ve ticari kullanımı yasaklıyor.
- İyi yaptığı: İstatistikler (en sık görülen temalar, lucid rüya sayısı) ve etiketleme sistemi.
- Gözüme takılan: Ana sayfadaki "demo" linki `#demo`'ya gidiyor ama sayfada öyle bir bölüm göremedim. Blog yazıları 2023 tarihli. Denemek için hesap açmak şart.
- Kitap, film ya da şarkı önerisi: Yok.
- Ana akış (Benim testim):
- Telefon görünümü (Benim testim):
- Boş / hatalı girdi (Benim testim):
- Metin ve tasarımda slop (Benim testim):

## 2. Tell Me Your Dreams

- Repo: https://github.com/JorgeCJ/tell-me-your-dreams
- Site: https://tell-me-your-dreams.vercel.app
- Ne yapıyor: Rüyaları kaydedip listeleyen ve silen basit bir uygulama. README'deki tek tanım: "Full Stack Project to store dreams."
- Teknik: React + Vite arayüz, Express sunucu, Firebase Firestore veritabanı. Giriş sistemi ve yapay zekâ yok. Sunucu, gelen her veriyi kontrol etmeden kaydediyor.
- Lisans: LICENSE dosyası yok, yani kod yasal olarak açık kaynak sayılmıyor.
- İyi yaptığı: Giriş istemiyor, doğrudan deneniyor.
- Gözüme takılan: Arayüz klasöründeki README, Vite'ın hiç değiştirilmemiş şablon metni. Sunucu kodunun son satırı port almadan çalışıyor ve log mesajında "Vercel" sabit yazıyor. Rüyalar herkese ortak bir veritabanına gidiyor gibi görünüyor, bunu sitede kontrol etmem lazım.
- Kitap, film ya da şarkı önerisi: Yok.
- Ana akış (Benim testim):
- Telefon görünümü (Benim testim):
- Boş / hatalı girdi (Benim testim):
- Metin ve tasarımda slop (Benim testim):

## DreamPath neyi farklı yapacak

- **Öneri:** İki uygulama da rüyayı kaydediyor ama bir sonraki adımı vermiyor. DreamPath, rüyadaki temaya göre kitap, film ve şarkı önerecek.
- **Açıklanabilirlik:** Dreamingsheep'teki yapay zekânın neye göre cevap verdiğini kullanıcı göremiyor. DreamPath'te öneriler elle seçilmiş olacak ve her birinin yanında gerekçesi duracak. Rüyandaki hangi kelimenin hangi temayla eşleştiği vurgulanacak.
- **Giriş yok, sunucu yok:** Dreamingsheep hesap istiyor, Tell Me Your Dreams rüyaları bir veritabanına gönderiyor. DreamPath'te rüyalar sadece senin tarayıcında kalacak.
- **Açık lisans:** DreamPath MIT lisanslı.
