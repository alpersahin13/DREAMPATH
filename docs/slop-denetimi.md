# Slop denetimi

Uygulamamdaki yazıların yapay zekâ yazısı gibi okunup okunmadığına Wikipedia'nın "Signs of AI writing" sayfasındaki işaretlerle baktım. Baktığım yerler: sayfada görünen bütün metinler (`index.html`), 56 temanın adı ve açıklamaları, uygulamanın durum ve hata mesajları, README, `docs/` klasörü ve git geçmişindeki commit mesajları.

Sayfanın kendi uyarısına uydum: tek bir kelime ya da kalıp bir şey kanıtlamıyor. Kelimeyi değiştirmek yerine altındaki sorunu aradım. Yani cümle uygulamanın yapmadığı bir şeyi mi söylüyor, kaynağı yok mu, gereksiz mi.

## Temiz çıkanlar

- Sohbet botu kalıntısı yok ("Elbette!", "İşte...", "Umarım yardımcı olur").
- Doldurulmamış yer tutucu, `lorem`, `example.com`, `TODO` yok.
- Uydurma kullanıcı sayısı, yorum, rozet yok. Anketteki yüzdeler Nielsen ve ark. (2003) makalesinden ve her biri tema kartında kaynağıyla yazıyor.
- Commit mesajları somut: `fix: linkten açılan sekme sayfanın ortasından açılıyordu`. "Improved, streamlined, ensured" gibi yığılmış güvence cümleleri yok.
- Arayüz metinleri kısa ve düz: "Bu gece ne gördün?", "Henüz kayıtlı bir rüyan yok.", "Arşive ekle".

## Düzelttiklerim

### 1. Uygulamanın yapmadığı bir şeyi söyleyen cümle

- Önce: "...bir sonraki kitabını, filmini, şarkısını **veya tatil rotasını** bulmak isteyenler için..." ve "kitap, film, şarkı ve **tatil rotasını** seninle eşleştiriyor."
- Sonra: "...şarkısını veya **oyununu**..." ve "Eşleşen her tema için **3 kitap, 3 film, 3 şarkı ve 1 oyun** gösteriyor."
- Neden: Uygulamada tatil rotası yok. Okuyan olmayan bir özelliği bekler. (`b18c813`)

### 2. Yapay zekâ konusunda yanlış söz

- Önce: "Öneriler bir yapay zekâ modelinden ve benim seçtiklerimden ortak olarak gelecek."
- Sonra: "Önerileri ben seçeceğim, yapay zekâ modeli kullanılmayacak."
- Neden: Karar değişmişti, README eski plana göre yazılı kalmıştı. (`e35c2b2`)

### 3. Henüz olmayan özelliği olmuş gibi anlatmak

- Önce: "Duygu etiketlerini kullanıcı seçiyor, uygulama tahmin etmiyor."
- Sonra: "İlk sürümde duygu etiketi yok. İleride eklersem etiketi kullanıcı seçecek."
- Neden: O gün uygulamada duygu etiketi yoktu. Sonra gerçekten ekledim (`c7e6ab8`), şimdi README "Yaz" bölümünde bunu anlatıyor. (`b18c813`)

### 4. Kaynağı adsız bırakan cümle

- Önce: "1966'dan beri rüya içeriğini kişiler, mekânlar, nesneler... kategorilerle kodlayan sistem."
- Sonra: "**Hall/Van de Castle kodlama sistemi:** 1966'dan beri rüya içeriğini..."
- Neden: Hangi sistemden söz edildiği yazmıyordu, okuyan arayıp bulamazdı. (`bb058d7`)

### 5. Başlıklarda ekranda kalan markdown işareti

- Önce: `# **Benzer projeler**`, `## **1. Dreamingsheep**`
- Sonra: `# Benzer projeler`, `## 1. Dreamingsheep`
- Neden: Başlıklar zaten kalın. Fazladan `**` yazı gibi görünen bir süs. (`e35c2b2`)

### 6. README'nin ilk cümlesi belirsizdi

- Önce: "...rüyadaki temalara göre elle seçilmiş eserleri **eşleşme mantığıyla birlikte** öneren günlük."
- Sonra: "Rüyasından sonra ne okuyacağını, izleyeceğini ya da dinleyeceğini bilemeyenler için, rüyada geçen temayı ve olayı yazıdan bulup o rüyaya uyan kitap, film, şarkı ve oyunu gösteren rüya günlüğü."
- Neden: "Eşleşme mantığıyla birlikte" ne yaptığını söylemiyor. Yeni cümle kim için olduğunu, çözdüğü sorunu ve nasıl yaptığını söylüyor.

### 7. Doğrulayamadığım iki eser notu

- Önce: Titanik için "Batan bir gemide başlayıp biten bir aşk." (aşk gemi batmadan önce başlıyor), Hababam Sınıfı için "yeni müdür yardımcısı" (doğrulayamadım).
- Sonra: "Gemide tanışan iki yolcunun aşkı. Gemi buzdağına çarpıp batıyor." ve "...onları yola getirmeye çalışan öğretmenleri."
- Neden: Gerçek bir esere yanlış ya da doğrulanmamış bir ayrıntı yazmamak için.
