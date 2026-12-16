# DreamPath

Gördüğün rüyayı DreamPath'e yazıp bir sonraki kitabını, filmini, şarkısını veya oyununu bulmak isteyenler için rüyadaki temalara göre elle seçilmiş eserleri eşleşme mantığıyla birlikte öneren günlük.

**Canlı link:** https://alpersahin13.github.io/DREAMPATH/

## DreamPath Nasıl çalışıyor?

1. Rüyanı yazıyorsun.
2. Uygulama metindeki kelimeleri 56 temalık listeyle eşleştiriyor. Temalar, rüya araştırmalarında kullanılan Tipik Rüyalar Anketi'nin bütün maddeleri.
3. Eşleşen her tema için 3 kitap, 3 film, 3 şarkı ve 1 oyun gösteriyor.

Önerileri ben seçeceğim, yapay zekâ modeli kullanılmayacak. Uygulama rüyaları yorumlamayacak, sadece benzer temaları işleyen eserleri gösterecek. Temaları nasıl seçtiğim [docs/tema-arastirmasi.md](docs/tema-arastirmasi.md) dosyasında.

## Bölümler

Uygulamanın altında beş sekme var:

- **Yaz:** Rüyanı yazıyorsun ya da "Sesle yaz"a basıp anlatıyorsun. İstersen rüyada en çok ne hissettiğini seçiyorsun: öfke, kaygı, üzüntü, şaşkınlık ya da mutluluk. Bunlar Hall/Van de Castle kodlama sisteminin beş duygu kategorisi. Duyguyu uygulama tahmin etmiyor, sen seçiyorsun.
- **Dump:** "Temaları bul"a bastığın her rüya burada birikiyor. Tarihe, temaya ve duyguya göre süzebiliyorsun.
- **Takvim:** Hangi günlerde rüya kaydettiğini gösteriyor. Renk parladıkça o gün daha çok rüya var. Altında son altı ayın rüya sayısı, en sık teması ve en sık duygusu var.
- **Evren:** Her tema bir yıldız. Bir temada ne kadar çok rüya gördüysen yıldızı o kadar büyük. Aynı rüyada geçen temalar çizgiyle bağlanıyor. Zaman çubuğuyla evrenin ilk rüyadan bugüne nasıl oluştuğunu oynatabiliyorsun.
- **Klasör:** Önerilerde "Klasöre ekle"ye bastığın kitaplar, filmler, şarkılar ve oyunlar.

## Görünüm

Sayfa eski bir yıldız atlası gibi tasarlandı: gece mavisi zemin, altın çizgiler. Sonuçta bulunan temalar küçük bir yıldız haritasında birbirine bağlanıyor, her tema da atlastaki bir levha gibi ayrı bir kartta duruyor. Yazı tipleri Cormorant Garamond ve Source Sans 3. İkisi de `fonts/` klasöründe, yani Google'a istek gitmiyor ve internetsizken de aynı görünüyor.

## Gizlilik

Rüyaların, seçtiğin duygular ve klasörün sadece tarayıcında (localStorage) saklanıyor, sunucuya gönderilmiyor. Tek istisna sesle yazma: konuşman yazıya çevrilmesi için tarayıcının konuşma tanıma hizmetine gidiyor (Chrome'da Google'a, Safari'de Apple'a). Firefox sesle yazmayı desteklemiyor, orada düğme görünmüyor. Anonim mesaj kutusuna yazdığın mesaj Web3Forms üzerinden bana geliyor; rüyan bu mesajla gitmiyor.

## Telefona uygulama olarak ekleme

DreamPath telefona kurulabilen bir web uygulaması (PWA). Mağazadan indirilmiyor, linkten ekleniyor:

- **Android (Chrome):** Sayfadaki "Telefona uygulama olarak ekle" düğmesine dokun. Düğme görünmüyorsa menüden "Ana ekrana ekle"yi seç.
- **iPhone (Safari):** Paylaş düğmesine, sonra "Ana Ekrana Ekle"ye dokun.

Ana ekrandaki simgeden açınca tarayıcı çubuğu olmadan tam ekran açılıyor. İlk açılıştan sonra internet olmadan da rüya yazıp tema bulabiliyorsun. Kapak resimleri ve anonim mesaj kutusu için internet gerekiyor.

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
```

## Lisans

MIT. Ayrıntı için [LICENSE](LICENSE). Yazı tipleri SIL Open Font License 1.1 ile dağıtılıyor; lisans metinleri `fonts/` klasöründe.
