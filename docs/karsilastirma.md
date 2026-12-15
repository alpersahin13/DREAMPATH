# **Benzer projeler**
GitHub'da sitesi yayında olan iki rüya günlüğünü sizlerle paylaşıyorum. README'lerini, kodlarını ve sitelerini okudum.

## **1. Dreamingsheep**

- Repo: https://github.com/talpitoo/dreamingsheep
- Site: https://dreamingsheep.net
- Ne yapıyor: Rüyalarını kaydedip sembollerle etiketlediğin ve örüntü aradığın bir çevrimiçi günlük. İçinde "electric sheep" adında, Anthropic API'siyle çalışan bir yapay zekâ yardımcısı var ve kendini "your dream copilot, not an oracle" diye tanıtıyor.
- Nasıl kullanılıyor: E-posta ve şifreyle kayıt olmak gerekiyor. Rüyalar, semboller, istatistik, arama ve ayarlar ekranları var.
- Teknik: Next.js, TypeScript, Prisma, PostgreSQL. Sunucu, veritabanı ve giriş sistemi var.
- Lisans: Açık kaynak değil, "Source Available License". Kodu okumaya izin veriyor ama başka bir yerde yayına almayı ve ticari kullanımı yasaklıyor.
- İyi yaptıkları: İstatistikler ve etiketleme sistemi. Başarılı bir hesap tasarımı yapılmış.
- Gözüme takılanlar: Blog yazıları 2023 tarihli. Denemek için hesap açmak zorunlu.
- Benim uygulamamdan farkı: Daha çok rüyaları açıklamak üzerine. Benim uygulamam gibi Kitap, film ya da şarkı önerisi yok.

## **2. Tell Me Your Dreams**

- Repo: https://github.com/JorgeCJ/tell-me-your-dreams
- Site: https://tell-me-your-dreams.vercel.app
- Ne yapıyor: Rüyaları kaydedip listeleyen ve silen bir uygulama. README'deki tanım: "Full Stack Project to store dreams."
- Teknik: React + Vite arayüz, Express sunucu, Firebase Firestore veritabanı. Giriş sistemi ve yapay zekâ yok. Sunucu, gelen her veriyi kontrol etmeden kaydediyor.
- Lisans: LICENSE dosyası yok, yani kod yasal olarak açık kaynak sayılmıyor.
- İyi yaptıkları: Giriş istemiyor, doğrudan deneniyor.
- Gözüme takılanlar: Arayüz klasöründe hiç değiştirilmemiş şablon metin kullanılmış. Sunucu kodunun son satırı port almadan çalışıyor ve log mesajında "Vercel" sabit yazıyor. Rüyalar herkese ortak bir veritabanına gidiyor gibi görünüyor. Tasarım ve ses sorunları var, amatörce duruyor.

## **DreamPath neyi farklı yapacak**

- İki uygulama da rüyayı kaydediyor ama bir sonraki adımı vermiyor. DreamPath, rüyadaki temaya göre kitap, film, şarkı ve seyahat rotası önerecek.
- Dreamingsheep'teki yapay zekânın neye göre cevap verdiğini kullanıcı göremiyor. DreamPath'te öneriler hem yapay zeka destekli hem de elle seçilmiş olacak. Rüyadaki hangi kelimenin hangi temayla eşleştiği vurgulanacak.
- Dreamingsheep hesap istiyor, Tell Me Your Dreams rüyaları bir veritabanına gönderiyor. DreamPath'te rüyalar sadece senin tarayıcında kalacak.
- DreamPath MIT lisanslı.
