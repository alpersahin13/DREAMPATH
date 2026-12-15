# DreamPath

Gördüğün rüyayı DreamPath'e yazıp bir sonraki kitabını, filmini, şarkısını veya tatil rotasını bulamk isteyenler için rüyadaki temalara göre elle seçilmiş eserleri eşleşme mantığıyla birlikte öneren günlük.

**Canlı link:** henüz yayında değil.

## DreamPath Nasıl çalışıyor?

1. Rüyanı yazıyorsun.
2. Uygulama metindeki kelimeleri tema listesiyle eşleştiriyor.
3. Eşleşen temaya bağlı kitap, film, şarkı ve tatil rotasını seninle eşleştiriyor.

Öneriler bir yapay zekâ modelinden ve benim seçtiklerimden ortak olarak gelecek. Uygulama rüyaları yorumlamayacak, sadece benzer temaları işleyen eserleri gösterecek. Temaları nasıl seçtiğim [docs/tema-arastirmasi.md](docs/tema-arastirmasi.md) dosyasında.

Rüyalar sadece tarayıcında saklanacak, hiçbir sunucuya gönderilmeyecek.

## Kurulum

Derleme adımı yok. Klasörü indirip `index.html` dosyasını tarayıcıda açman yeterli. Yerel sunucu istersen:

```
npx serve .
```

## Lisans

MIT. Ayrıntı için [LICENSE](LICENSE).
