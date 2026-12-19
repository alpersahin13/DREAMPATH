# DreamPath

Rüyasından sonra ne okuyacağını, izleyeceğini ya da dinleyeceğini bilemeyenler için, rüyada geçen temayı ve olayı yazıdan bulup o rüyaya uyan kitap, film, şarkı ve oyunu gösteren rüya günlüğü.

**Canlı link:** https://dreampath-mu.vercel.app/

<p>
  <img src="docs/ekran/yaz.jpg" width="31%" alt="Yaz sekmesi: bulut biçimli rüya kutusu ve alttaki sekmeler">
  <img src="docs/ekran/temalar.jpg" width="31%" alt="Sonuç: rüyada bulunan üç tema, yıldız haritası ve işaretlenen kelimeler">
  <img src="docs/ekran/evren.jpg" width="31%" alt="Evren sekmesi: temalar yıldız, duygular gezegen olarak bağlanıyor">
</p>
<p>
  <img src="docs/ekran/kitaplar.jpg" width="31%" alt="Başka bir gezegen rüyası için önerilen kitaplar">
  <img src="docs/ekran/filmler.jpg" width="31%" alt="Geç kalma rüyası için önerilen filmler">
</p>

## DreamPath Nasıl çalışıyor?

1. Rüyanı yazıyorsun.
2. Uygulama metindeki kelimeleri 56 temalık listeyle eşleştiriyor ve tanıdığı kelimeleri metinde işaretliyor. Temalar, rüya araştırmalarında kullanılan Tipik Rüyalar Anketi'nin bütün maddeleri.
3. Eşleşen her tema için 3 kitap, 3 film, 3 şarkı ve 1 oyun gösteriyor.
4. Rüyanda birkaç şey bir arada geçiyorsa en başa bir "Rüyana özel" kartı koyuyor.

Önerileri ben seçiyorum, öneriler için yapay zekâ modeli kullanılmıyor. Yapay zekâ sadece isteğe bağlı Rüya Resmi çiziminde var (aşağıda). Uygulama rüyaları yorumlamıyor, sadece benzer temaları işleyen eserleri gösteriyor. Temaları nasıl seçtiğim [docs/tema-arastirmasi.md](docs/tema-arastirmasi.md) dosyasında. Aldığım geri bildirimler ve hangi commit'lerle çözdüğüm [docs/feedback.md](docs/feedback.md), uygulamanın ve README'nin yapay zekâ yazısı gibi okunan yerlerini nasıl ayıkladığım [docs/slop-denetimi.md](docs/slop-denetimi.md) dosyasında. Benzer rüya günlüklerine bakıp DreamPath'i onlardan nasıl ayırdığım [docs/karsilastirma.md](docs/karsilastirma.md), uygulamanın adım adım nasıl çalıştığı [docs/nasil-calisiyor.md](docs/nasil-calisiyor.md), başka sitelerde bulduğum yapay zekâ yazısı gibi okunan üç örnek [docs/slop-ornekleri.md](docs/slop-ornekleri.md) dosyasında.

## Bölümler

Uygulamanın altında beş sekme var. Sağ üstteki "?" uygulamanın nasıl kullanıldığını beş adımda anlatıyor. Sağ üstteki TR | ENG düğmesi dili değiştiriyor: Türkçede uygulamanın adı dışında her şey Türkçe, İngilizcede her şey İngilizce. Sekmeler Türkçede Yaz, Rüyalar, Takvim, Evren ve Arşiv; İngilizcede Write, Dump, Dreamlog, Dreamverse ve Archive. İngilizcede 56 temanın adı ve açıklaması, öneri notları ve duygular da İngilizce; kitaplar ve filmler bilinen İngilizce adlarıyla, altında orijinal adlarıyla görünüyor. Rüyayı İngilizce de yazabilirsin. Uygulama metnin hangi dilde olduğuna bakıp önce o dilin kökleriyle eşleştiriyor, metnin dili anlaşılmıyorsa öbür dile de bakıyor. Seçtiğin dil bu tarayıcıda saklanıyor.

- **Yaz:** Rüyanı bulut biçimli kutuya yazıyorsun ya da "Sesle yaz"a basıp anlatıyorsun. İstersen rüyada en çok ne hissettiğini seçiyorsun: öfke, kaygı, üzüntü, şaşkınlık ya da mutluluk. Bunlar Hall/Van de Castle kodlama sisteminin beş duygu kategorisi. Duyguyu uygulama tahmin etmiyor, sen seçiyorsun. "Tamamını sil" yazdığın metni, seçtiğin duyguyu ve sonuçları bir kerede siliyor; yanlışlıkla bastıysan "Geri al" ile geri geliyor. Daha önce "Temaları bul"a bastıysan rüyanın kaydı Rüyalar sekmesinde kalıyor, oradan ayrıca silebilirsin. Sonuçta sadece rüyanla eşleşen temalar görünüyor; 56 temanın listesi uygulamada yok, merak edersen [docs/tema-arastirmasi.md](docs/tema-arastirmasi.md) dosyasında.
- **Rüya Resmi (Yaz sekmesinin altında, İngilizcede Dreamscape):** Rüyanı resme çeviriyor. Önce tarzı seçiyorsun: suluboya, kurşun kalem eskizi, sürrealist yağlı boya ya da minimal çizgi illüstrasyonu.
- **Rüyalar (Dump):** "Temaları bul"a bastığın her rüya burada birikiyor. Tarihe, temaya ve duyguya göre süzebiliyorsun.
- **Takvim (Dreamlog):** Hangi günlerde rüya kaydettiğini gösteriyor. Renk parladıkça o gün daha çok rüya var. Boş bir güne dokununca o gün gördüğün rüyayı sonradan ekleyebiliyorsun. Altında son altı ayın rüya sayısı, en sık teması ve en sık duygusu var.
- **Evren (Dreamverse):** Her tema altın bir yıldız. Bir temada ne kadar çok rüya gördüysen yıldızı o kadar büyük. Rüyalarda seçtiğin duygular mor, halkalı gezegenler. Aynı rüyada geçen temalar altın çizgiyle, bir temayla o rüyalarda seçtiğin duygu kesik çizgiyle bağlanıyor. Bir yıldızın üzerine gelince ya da dokununca bağlı olduğu her şey öne çıkıyor, gerisi soluyor; çizgilerin üstünde kaç rüyada birlikte geçtikleri yazıyor. Haritayı son 30 gün, 90 gün ya da 6 ayla sınırlayabiliyor, duyguları ve rüya noktalarını gizleyebiliyor, yakınlaştırıp sürükleyebiliyorsun. Üstte rüya, tema, duygu ve bağ sayısı, en çok temayla bağlı tema ve ilk rüyanın tarihi var. Bu fikirlerin bir kısmını Leah Vogel'in Dreama projesinin bilgi grafiğinden aldım (https://leahv-studio.github.io/dream-journal-kg/); çizim ve kod DreamPath'in kendi. Arkada katman katman yıldızlar, bulutsular ve ara sıra kayan bir yıldız var; yeni eklenen yıldızlar parlayarak beliriyor. Zaman çubuğuyla haritanın ilk rüyadan bugüne nasıl oluştuğunu oynatabiliyorsun.
- **Arşiv (Archive):** Önerilerde "Arşive ekle"ye bastığın kitaplar, filmler, şarkılar ve oyunlar.

## Görünüm

Gece mavisi zemin, ay beyazı düğmeler ve çizgiler, yuvarlak köşeli kartlar. İlk hâli çok mor bulunduğu için moru azalttım, lila artık sadece küçük vurgularda. Yaz sekmesinin başında bir ay, tepeler ve ışığı yanan bir ev var; altında "Bu gece ne gördün?" diye soruyor. Sonuçta bulunan temalar küçük bir yıldız haritasında birbirine bağlanıyor. Birden çok tema varsa üstte her tema için bir sekme var, bir seferde bir tema görünüyor. Her temada Kitap, Film, Şarkı ve Oyun kutucukları var; hangisine dokunursan o türün önerileri altta listeleniyor. Üç tasarım taslağı arasından bunu seçtim. Yazı tipi Nunito, `fonts/` klasöründe; yani Google'a istek gitmiyor ve internetsizken de aynı görünüyor.

## "Rüyana özel" kartı nasıl seçiyor?

Tema önerileri rüyanın ayrıntısına bakmıyor: "okul yıkılıyordu" da "okulda eğlence düzenledim" de okul temasının aynı filmlerini getiriyordu. Bu kart için 122 eseri etiketledim (okul, eğlence, yıkılma, yangın, deniz gibi). Uygulama rüyadan da aynı etiketleri çıkarıyor ve en çok etiketi ortak olan eserleri gösteriyor. "Okul yıkılıyordu" Carrie ile School's Out'u, "okulda eğlence düzenledim" Dazed and Confused ile Superbad'i getiriyor. Her eserin altında rüyanla ortak yanı yazıyor.

- Bir eserin rüyadaki en az iki farklı şeyle eşleşmesi gerekiyor. Bir türde böyle eser yoksa tek bir olay ya da yerle eşleşenler geliyor; "ev", "aile", "şehir" ve "arkadaş" tek başına yetmiyor.
- "Yıkılmadı" gibi olumsuz fiiller sayılmıyor.
- Sadece listedeki etiketleri tanıyor. Rüyada onlardan hiçbiri yoksa kart çıkmıyor, bazı birleşimlerde de bir türde tek eser var.

## Hangi kelimeleri tanıyor?

Sonuçta tanınan kelimeler rüyanın içinde işaretleniyor. Dolu işaretliler bir temaya ait. Altı çizililer yer, kişi, eşya, hayvan, hareket ve his kelimeleri; bunlar "Rüyana özel" kartında ya da resmin tarifinde kullanılıyor. "Dün", "birden", "gittim" gibi her rüyada geçen kelimeler işaretlenmiyor.

Bunu ölçmek için `test/ornek-ruyalar.mjs` dosyasına uydurma rüyalar yazıldı ve tanınması gereken kelimeler işaretlendi. Sözlükler 40 rüyaya bakılarak genişletildi, ayrı tutulan 21 rüya kontrol için kullanıldı. Kontrol rüyalarında ekranda işaretlenen anlamlı kelime oranı Türkçede %15'ten %92'ye, İngilizcede %10'dan %95'e çıktı. Örnek sayısı küçük; gerçek rüyalarda oran daha düşük olabilir.

Temaları bulmak için 56 temanın kelime ve ifade listeleri de genişletildi. Bir ifadenin kelimeleri artık ek alabiliyor ve araya en fazla iki kelime girebiliyor: "uçağımız birden düştü" uçak kazası temasını buluyor. Listeler bittikten sonra 109 yeni cümle yazılıp ilk ölçüm bunlarla yapıldı. Beklenen temanın ilk üç sonuçta çıktığı cümle sayısı Türkçede 63'te 50'den 55'e çıktı, İngilizcede 46'da 42 olarak kaldı. Kaçan cümleler sonradan listelere eklendi. Cümleler uydurma; gerçek rüyalarda oran farklı olabilir. Tema çıkmaması gereken 97 gündelik cümle de `test/tema-ornekleri.mjs` içinde.

## Rüya Resmi nasıl çiziyor?

Resmi Pollinations.ai'nin ücretsiz görsel servisi çiziyor, yani bu kısım bir yapay zekâ modeli kullanıyor. Servis Türkçe anlamıyor; Türkçe metni gönderince rüyayla ilgisiz bir portre çizdi. Bu yüzden rüya metni gitmiyor. Uygulama tarayıcıda İngilizce bir tarif kuruyor ve giden tarifi "Çizime giden tarif" bölümünde görebilirsin. Tarif üç parçadan oluşuyor:

1. **Olaylar.** Küçük bir fiil sözlüğü (yıkılmak, yanmak, uçmak, düşmek, kaçmak, boğulmak, ağlamak gibi) rüyada ne olduğunu buluyor. Her fiil aynı cümlede kendinden önce gelen isme bağlanıyor: "okul yıkılıyordu" tarife "a school collapsing into rubble" olarak giriyor. Fiil birinci şahıssa ("düştüm", "I fell") olay kişinin başına geliyor. "Yıkılmadı" gibi olumsuz fiiller sayılmıyor. Olaylar tarifin başında, çünkü resimde en çok onlar görünmeli.
2. **Temaların sahneleri.** Her temanın hazır bir sahnesi var, bunlar arka plana giriyor. Bir olay bir temanın kelimesini kullandıysa o temanın sahnesi çıkıyor. Bunu bir kullanıcının geri bildirimiyle ekledim: "okul yıkılıyordu" yazınca resimde sadece sıralar ve bir sınıf çıkıyordu, çünkü tarifte okul temasının "sıralı eski bir sınıf" sahnesi vardı ama yıkılma yoktu.
3. **Yerler, nesneler, renkler ve duygu.** Küçük bir sözlük (ev, yılan, deniz, kapı gibi) rüyadaki tanıdık kelimeleri İngilizceye çeviriyor; seçtiğin duygu tarife "mood" olarak giriyor.

Seçtiğin tarz tarifin en başında ve en sonunda yazıyor. Eskiden tek bir cümleydi, uzun sahne anlatımı onu bastırıyor ve dört tarzda da benzer resimler çıkıyordu.

Sınırları:

- Minimal çizgi tarzında model bazen gölge ve ayrıntı ekliyor.
- Ücretsiz serviste aynı ağdan 45 saniyede bir resim çizilebiliyor. Düğme bu sürede geri sayıyor.
- Resmin köşesinde servisin adı yazıyor.
- Resimler sayfaya kaydedilmiyor ve internetsiz çalışmıyor. "Resmi büyük aç" resmi yeni sekmede açıyor, oradan kaydedebilirsin.
- Aynı tarif ve tarz aynı resmi verir; "Yeniden çiz" farklı bir resim ister.

## Gizlilik

Rüyaların, seçtiğin duygular ve arşivin sadece tarayıcında (localStorage) saklanıyor, sunucuya gönderilmiyor. Tek istisna sesle yazma: konuşman yazıya çevrilmesi için tarayıcının konuşma tanıma hizmetine gidiyor (Chrome'da Google'a, Safari'de Apple'a). Firefox sesle yazmayı desteklemiyor, orada düğme görünmüyor. "Resmini çiz"e basarsan rüya metni değil, ondan kurulan İngilizce tarif Pollinations.ai'ye gidiyor. Anonim mesaj kutusuna yazdığın mesaj Web3Forms üzerinden bana geliyor; rüyan bu mesajla gitmiyor.

## Telefona uygulama olarak ekleme

DreamPath telefona kurulabilen bir web uygulaması (PWA). Mağazadan indirilmiyor, linkten ekleniyor:

- **Android (Chrome):** Sayfadaki "Telefona uygulama olarak ekle" düğmesine dokun. Düğme görünmüyorsa menüden "Ana ekrana ekle"yi seç.
- **iPhone (Safari):** Paylaş düğmesine, sonra "Ana Ekrana Ekle"ye dokun.

Ana ekrandaki simgeden açınca tarayıcı çubuğu olmadan tam ekran açılıyor. İlk açılıştan sonra internet olmadan da rüya yazıp tema bulabiliyorsun. Kapak resimleri, Rüya Resmi ve anonim mesaj kutusu için internet gerekiyor.

## Kurulum

Derleme adımı yok. Klasörü indirip `index.html` dosyasını tarayıcıda açman yeterli. Telefona ekleme ve internetsiz çalışma dosyadan açınca çalışmıyor; onlar için yerel sunucu gerekiyor:

```
npx serve .
```

## Testler

Paket gerektirmiyor, Node ile çalışıyor:

```
node test/eslestir.test.mjs
node test/eslestir-en.test.mjs
node test/tema.test.mjs
node test/oneriler.test.mjs
node test/veri.test.mjs
node test/dreamscape.test.mjs
node test/ruyana-ozel.test.mjs
node test/kelimeler.test.mjs
node test/bulut.test.mjs
```

## Lisans

MIT. Ayrıntı için [LICENSE](LICENSE). Yazı tipleri SIL Open Font License 1.1 ile dağıtılıyor; lisans metinleri `fonts/` klasöründe.
