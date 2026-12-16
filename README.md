# DreamPath

Gördüğün rüyayı DreamPath'e yazıp bir sonraki kitabını, filmini, şarkısını veya oyununu bulmak isteyenler için rüyadaki temalara göre elle seçilmiş eserleri eşleşme mantığıyla birlikte öneren günlük.

**Canlı link:** https://alpersahin13.github.io/DREAMPATH/

## DreamPath Nasıl çalışıyor?

1. Rüyanı yazıyorsun.
2. Uygulama metindeki kelimeleri 56 temalık listeyle eşleştiriyor. Temalar, rüya araştırmalarında kullanılan Tipik Rüyalar Anketi'nin bütün maddeleri.
3. Eşleşen her tema için 3 kitap, 3 film, 3 şarkı ve 1 oyun gösteriyor.

Önerileri ben seçeceğim, öneriler için yapay zekâ modeli kullanılmayacak. Yapay zekâ sadece isteğe bağlı Dreamscape çiziminde var (aşağıda). Uygulama rüyaları yorumlamayacak, sadece benzer temaları işleyen eserleri gösterecek. Temaları nasıl seçtiğim [docs/tema-arastirmasi.md](docs/tema-arastirmasi.md) dosyasında.

## Bölümler

Uygulamanın altında beş sekme var:

- **Yaz:** Rüyanı bulut biçimli kutuya yazıyorsun ya da "Sesle yaz"a basıp anlatıyorsun. İstersen rüyada en çok ne hissettiğini seçiyorsun: öfke, kaygı, üzüntü, şaşkınlık ya da mutluluk. Bunlar Hall/Van de Castle kodlama sisteminin beş duygu kategorisi. Duyguyu uygulama tahmin etmiyor, sen seçiyorsun. "Tamamını sil" yazdığın metni, seçtiğin duyguyu ve sonuçları bir kerede siliyor; yanlışlıkla bastıysan "Geri al" ile geri geliyor. Daha önce "Temaları bul"a bastıysan rüyanın kaydı Dump'ta kalıyor, oradan ayrıca silebilirsin. Sonuçta sadece rüyanla eşleşen temalar görünüyor; 56 temanın listesi uygulamada yok, merak edersen [docs/tema-arastirmasi.md](docs/tema-arastirmasi.md) dosyasında.
- **Dreamscape (Yaz sekmesinin altında):** Rüyanı resme çeviriyor. Önce tarzı seçiyorsun: suluboya, kurşun kalem eskizi, sürrealist yağlı boya ya da minimal çizgi illüstrasyonu.
- **Dump:** "Temaları bul"a bastığın her rüya burada birikiyor. Tarihe, temaya ve duyguya göre süzebiliyorsun.
- **Dreamlog:** Hangi günlerde rüya kaydettiğini gösteriyor. Renk parladıkça o gün daha çok rüya var. Altında son altı ayın rüya sayısı, en sık teması ve en sık duygusu var.
- **Dreamverse:** Her tema altın bir yıldız. Bir temada ne kadar çok rüya gördüysen yıldızı o kadar büyük. Rüyalarda seçtiğin duygular mor, halkalı gezegenler. Aynı rüyada geçen temalar altın çizgiyle, bir temayla o rüyalarda seçtiğin duygu kesik çizgiyle bağlanıyor. Bir yıldızın üzerine gelince ya da dokununca bağlı olduğu her şey öne çıkıyor, gerisi soluyor; çizgilerin üstünde kaç rüyada birlikte geçtikleri yazıyor. Haritayı son 30 gün, 90 gün ya da 6 ayla sınırlayabiliyor, duyguları ve rüya noktalarını gizleyebiliyor, yakınlaştırıp sürükleyebiliyorsun. Üstte rüya, tema, duygu ve bağ sayısı, en çok temayla bağlı tema ve ilk rüyanın tarihi var. Bu fikirlerin bir kısmını Leah Vogel'in Dreama projesinin bilgi grafiğinden aldım (https://leahv-studio.github.io/dream-journal-kg/); çizim ve kod DreamPath'in kendi. Arkada katman katman yıldızlar, bulutsular ve ara sıra kayan bir yıldız var; yeni eklenen yıldızlar parlayarak beliriyor. Zaman çubuğuyla haritanın ilk rüyadan bugüne nasıl oluştuğunu oynatabiliyorsun.
- **Dream Archive (sekmede Archive):** Önerilerde "Arşive ekle"ye bastığın kitaplar, filmler, şarkılar ve oyunlar.

## Görünüm

Tasarımın adı "Lila ay": gece moru zemin, lila düğmeler, yuvarlak köşeli kartlar. Yaz sekmesinin başında bir ay, tepeler ve ışığı yanan bir ev var; altında "Bu gece ne gördün?" diye soruyor. Sonuçta bulunan temalar küçük bir yıldız haritasında birbirine bağlanıyor. Birden çok tema varsa üstte her tema için bir sekme var, bir seferde bir tema görünüyor. Her temada Kitap, Film, Şarkı ve Oyun kutucukları var; hangisine dokunursan o türün önerileri altta listeleniyor. Üç tasarım taslağı arasından bunu seçtim. Yazı tipi Nunito, `fonts/` klasöründe; yani Google'a istek gitmiyor ve internetsizken de aynı görünüyor.

## Dreamscape nasıl çiziyor?

Resmi Pollinations.ai'nin ücretsiz görsel servisi çiziyor, yani bu kısım bir yapay zekâ modeli kullanıyor. Servis Türkçe anlamıyor; Türkçe metni gönderince rüyayla ilgisiz bir portre çizdi. Bu yüzden rüya metni gitmiyor. Uygulama tarayıcıda, rüyada bulunan temaların sahnelerinden ve küçük bir Türkçe-İngilizce sözlükten (ev, yılan, deniz, kapı gibi) İngilizce bir tarif kuruyor; seçtiğin duygu da tarife "mood" olarak giriyor. Giden tarifi "Çizime giden tarif" bölümünde görebilirsin.

Sınırları:

- Ücretsiz serviste aynı ağdan 45 saniyede bir resim çizilebiliyor. Düğme bu sürede geri sayıyor.
- Resmin köşesinde servisin adı yazıyor.
- Resimler sayfaya kaydedilmiyor ve internetsiz çalışmıyor. "Resmi büyük aç" resmi yeni sekmede açıyor, oradan kaydedebilirsin.
- Aynı tarif ve tarz aynı resmi verir; "Yeniden çiz" farklı bir resim ister.

## Gizlilik

Rüyaların, seçtiğin duygular ve arşivin sadece tarayıcında (localStorage) saklanıyor, sunucuya gönderilmiyor. Tek istisna sesle yazma: konuşman yazıya çevrilmesi için tarayıcının konuşma tanıma hizmetine gidiyor (Chrome'da Google'a, Safari'de Apple'a). Firefox sesle yazmayı desteklemiyor, orada düğme görünmüyor. Dreamscape'e basarsan rüya metni değil, ondan kurulan İngilizce tarif Pollinations.ai'ye gidiyor. Anonim mesaj kutusuna yazdığın mesaj Web3Forms üzerinden bana geliyor; rüyan bu mesajla gitmiyor.

## Telefona uygulama olarak ekleme

DreamPath telefona kurulabilen bir web uygulaması (PWA). Mağazadan indirilmiyor, linkten ekleniyor:

- **Android (Chrome):** Sayfadaki "Telefona uygulama olarak ekle" düğmesine dokun. Düğme görünmüyorsa menüden "Ana ekrana ekle"yi seç.
- **iPhone (Safari):** Paylaş düğmesine, sonra "Ana Ekrana Ekle"ye dokun.

Ana ekrandaki simgeden açınca tarayıcı çubuğu olmadan tam ekran açılıyor. İlk açılıştan sonra internet olmadan da rüya yazıp tema bulabiliyorsun. Kapak resimleri, Dreamscape ve anonim mesaj kutusu için internet gerekiyor.

## Kurulum

Derleme adımı yok. Klasörü indirip `index.html` dosyasını tarayıcıda açman yeterli. Telefona ekleme ve internetsiz çalışma dosyadan açınca çalışmıyor; onlar için yerel sunucu gerekiyor:

```
npx serve .
```

## Testler

Paket gerektirmiyor, Node ile çalışıyor:

```
node test/eslestir.test.mjs
node test/oneriler.test.mjs
node test/veri.test.mjs
node test/dreamscape.test.mjs
node test/bulut.test.mjs
```

## Lisans

MIT. Ayrıntı için [LICENSE](LICENSE). Yazı tipleri SIL Open Font License 1.1 ile dağıtılıyor; lisans metinleri `fonts/` klasöründe.
