# Benzer projeler
GitHub'da sitesi yayında olan iki rüya günlüğünü sizlerle paylaşıyorum. README'lerini, kodlarını ve sitelerini okudum.

## 1. Dreamingsheep
- Repo: https://github.com/talpitoo/dreamingsheep
- Site: https://dreamingsheep.net
- Ne yapıyor: Rüyalarını kaydedip sembollerle etiketlediğin ve örüntü aradığın bir çevrimiçi günlük. İçinde "electric sheep" adında, Anthropic API'siyle çalışan bir yapay zekâ yardımcısı var ve kendini "your dream copilot, not an oracle" diye tanıtıyor.
- Nasıl kullanılıyor: E-posta ve şifreyle kayıt olmak gerekiyor. Rüyalar, semboller, istatistik, arama ve ayarlar ekranları var.
- Teknik: Next.js, TypeScript, Prisma, PostgreSQL. Sunucu, veritabanı ve giriş sistemi var.
- Lisans: Açık kaynak değil, "Source Available License". Kodu okumaya izin veriyor ama başka bir yerde yayına almayı ve ticari kullanımı yasaklıyor.
- İyi yaptıkları: İstatistikler ve etiketleme sistemi. Başarılı bir hesap tasarımı yapılmış.
- Gözüme takılanlar: Blog yazıları 2023 tarihli. Denemek için hesap açmak zorunlu.

## 2. Tell Me Your Dreams
- Repo: https://github.com/JorgeCJ/tell-me-your-dreams
- Site: https://tell-me-your-dreams.vercel.app
- Ne yapıyor: Rüyaları kaydedip listeleyen ve silen bir uygulama. README'deki tanım: "Full Stack Project to store dreams."
- Teknik: React + Vite arayüz, Express sunucu, Firebase Firestore veritabanı. Giriş sistemi ve yapay zekâ yok. Sunucu, gelen her veriyi kontrol etmeden kaydediyor.
- Lisans: LICENSE dosyası yok, yani kod yasal olarak açık kaynak sayılmıyor.
- İyi yaptıkları: Giriş istemiyor, doğrudan deneniyor.
- Gözüme takılanlar: Arayüz klasöründe hiç değiştirilmemiş şablon metin kullanılmış. Sunucu kodunun son satırı port almadan çalışıyor ve log mesajında "Vercel" sabit yazıyor. Rüyalar herkese ortak bir veritabanına gidiyor gibi görünüyor. Tasarım ve ses sorunları var, amatörce duruyor.

## 3. DreamMuse
- Site: https://dreammuse.akaai.io
- App Store: https://apps.apple.com/app/id6593669719
- Ne yapıyor: Rüyanı yazarak ya da sesle kaydettiğin, yapay zekânın etiketleyip yorumladığı bir rüya günlüğü.
- Nasıl kullanılıyor: Rüyayı kaydediyorsun, uygulama otomatik etiket atıyor ve geçmiş rüyalarına da bakarak yorum yazıyor. Rüyandan yapay zekâyla görsel üretebiliyor, bir sohbet botuyla rüyanı konuşabiliyorsun. Rüyaya göre tarot kartı ve sembol sözlüğü öneriyor.
- Fiyatlandırma: App Store'da aylık 7,99 ile 9,99 dolar, yıllık 59,99 ile 99,99 dolar arası seçenekler görünüyor.
- Gizlilik: "Offline first" diyor, çoğu işlemin cihazda yapıldığını yazıyor. Ama geliştiricinin kendi açıklamasına göre yorumlar için rüyalar dışarıdaki bir yapay zekâ servisine gönderiliyor.
- İyi yaptıkları: Takvim görünümü, etiket grafikleri, biyometrik kilit, başka rüya uygulamalarından veri aktarma.
- Gözüme takılan: App Store'daki son güncelleme Haziran 2025.

## DreamPath neyi farklı yapacak
- Üç uygulama da rüyayı kaydediyor ama bir sonraki adımı vermiyor. DreamPath, rüyadaki temaya göre kitap, film, şarkı ve oyun önerecek.
- Dreamingsheep'teki yapay zekânın neye göre cevap verdiğini kullanıcı göremiyor. DreamPath'te öneriler elle seçilmiş olacak. Kitap, film ve oyunların yanında temayla nasıl bağlandığını anlatan kısa bir not olacak, şarkılar sadece adıyla görünecek. Rüyadaki hangi kelimenin hangi temayla eşleştiği vurgulanacak.
- Dreamingsheep hesap istiyor, Tell Me Your Dreams rüyaları bir veritabanına gönderiyor. DreamPath'te rüyalar sadece senin tarayıcında kalacak.
- DreamPath MIT lisanslı.
