# DreamPath

Gördüğü rüyayı yazıp bir sonraki kitabını, filmini ya da şarkısını arayanlar için, rüyadaki temalara göre elle seçilmiş eserleri eşleşme nedeniyle birlikte öneren günlük.

> Bu cümle taslak. Kendi cümlemle yeniden yazacağım.

**Canlı link:** henüz yayında değil. Uygulama geliştirme aşamasında, aşağıdaki akış planlanan hâli.

## Nasıl çalışacak

1. Rüyanı yazıyorsun.
2. Uygulama metindeki kelimeleri tema listesiyle karşılaştırıyor (kovalanmak, düşmek, sınav gibi).
3. Eşleşen temaya bağlı kitap, film ve şarkıları, hangi kelimenin eşleştiğini göstererek öneriyor.

Öneriler bir yapay zekâ modelinden gelmeyecek. Eserleri ben seçeceğim ve her birinin yanına neden seçtiğimi yazacağım. Uygulama rüyaları yorumlamayacak, sadece benzer temaları işleyen eserleri gösterecek. Temaları nasıl seçtiğim [docs/tema-arastirmasi.md](docs/tema-arastirmasi.md) dosyasında.

Rüyalar sadece tarayıcında saklanacak, hiçbir sunucuya gönderilmeyecek.

## Kurulum

Derleme adımı yok. Klasörü indirip `index.html` dosyasını tarayıcıda açman yeterli. Yerel sunucu istersen:

```
npx serve .
```

## Lisans

MIT. Ayrıntı için [LICENSE](LICENSE).
