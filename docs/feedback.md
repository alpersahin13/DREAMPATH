# Geri bildirimler ve yaptıklarım

DreamPath'i grupta paylaştıktan sonra gelen geri bildirimleri ve her birine karşılık yaptığım değişikliği buraya yazdım. Her değişiklik ayrı bir commit.

| # | Geri bildirim | Ne yaptım | Commit |
|---|---|---|---|
| 1 | "Uygulama yarı Türkçe, yarı İngilizce." | Sağ üste TR \| ENG düğmesi koydum. Türkçede uygulamanın adı dışında her şey Türkçe, İngilizcede her şey İngilizce: sekme adları, 56 temanın adı ve açıklaması, öneri notları, duygular, tarihler, hata mesajları. Dili değiştirince yazdığın rüya ve açık sonuç kalıyor, arşivdeki eserler iki dilde de duruyor. | `30ffeab` |
| 2 | (1. geri bildirimin devamı) İngilizce arayüzde rüyanı da İngilizce yazabilmek gerekiyor. | İngilizce kelime kökleri ekledim. Uygulama metnin dilini anlayıp önce o dilde arıyor. "I didn't fly" gibi olumsuz cümleleri ve "fell asleep" gibi kalıpları düşme ya da uçma saymıyor. | `e14655a` |
| 3 | Biri "okul yıkılıyordu" yazmış, resimde sadece sıralar ve bir okul var, yıkılan bir şey yok. | Resme giden tarifte sadece isimler ve temanın hazır sahnesi vardı, fiil yoktu. 33 olaylık bir fiil sözlüğü ekledim. Fiil, aynı cümledeki isme bağlanıyor: "a school collapsing into rubble". | `4564d5d` |
| 4 | Çizim tarzı seçmenin etkisi yok, dört tarzda da benzer resim çıkıyor. | Tarz sözlerini tarifin en başına aldım, ayrıntılarını da sonuna yazdım. Aynı rüyayı dört tarzla çizdirip karşılaştırdım. | `1fad216` |
| 5 | Filmler (ve diğer öneriler) rüyaya göre değil, sadece temaya göre geliyor: "okul yıkılıyordu" ve "okulda eğlence düzenledim" aynı okul filmlerini getiriyor. | Tema kartlarının önüne "Rüyana özel" kartı koydum. 122 eseri okul, eğlence, yıkılma, yangın gibi etiketlerle işaretledim. Rüyadan da aynı etiketleri çıkarıp en çok ortak etiketi olan eserleri gösteriyorum. | `a22992d` |
| 6 | Uygulama fazla mor. | Zemini gece mavisine çektim. Ana düğmeler, bulutun çizgisi, seçili öğeler ve kenarlar beyaz oldu. Lila sadece küçük vurgularda kaldı. | `f16c14d` |

5. maddenin sonucu, aynı iki rüya için:

- "Okul yıkılıyordu" → Carrie, Rock 'n' Roll High School, School's Out
- "Okulda eğlence düzenledim" → Dazed and Confused, Superbad, Booksmart

## Kendi fark ettiklerim

- Birkaç sefer boyunca, cümledeki kelimeleri daha iyi anlaması için geliştirdim. (`ac57740`, `d222f85`)
- Rüya Takvimi'ne eski rüyaları da ekleyebileceğimiz bir özellik ekledim. (`f16c14d`)
- Ana sayfaya "?" butonuyla açılan bir pencere ekleyip uygulamayı kısaca anlattım. (`f16c14d`)
- TR/ENG ve tarih kısmındaki kaymaları ve üst üste binmeleri düzelttim. (`f16c14d`)

## Yapmadıklarım

- Minimal çizgi tarzında model hâlâ bazen gölge ve ayrıntı ekliyor. Ücretsiz resim modeli tarifi her zaman aynı sıkılıkta izlemiyor.
- "Rüyana özel" kartı sadece listedeki etiketleri tanıyor. Rüyada hiçbiri geçmiyorsa kart çıkmıyor.
