# DreamPath

Gördüğün rüyayı DreamPath'e yazıp bir sonraki kitabını, filmini, şarkısını veya oyununu bulmak isteyenler için rüyadaki temalara göre elle seçilmiş eserleri eşleşme mantığıyla birlikte öneren günlük.

**Canlı link:** https://alpersahin13.github.io/DREAMPATH/

## DreamPath Nasıl çalışıyor?

1. Rüyanı yazıyorsun.
2. Uygulama metindeki kelimeleri tema listesiyle eşleştiriyor.
3. Eşleşen her tema için 3 kitap, 3 film, 3 şarkı ve 1 oyun gösteriyor.

Önerileri ben seçeceğim, yapay zekâ modeli kullanılmayacak. Uygulama rüyaları yorumlamayacak, sadece benzer temaları işleyen eserleri gösterecek. Temaları nasıl seçtiğim [docs/tema-arastirmasi.md](docs/tema-arastirmasi.md) dosyasında.

Rüyalar sadece tarayıcında saklanacak, hiçbir sunucuya gönderilmeyecek.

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

## Lisans

MIT. Ayrıntı için [LICENSE](LICENSE).
