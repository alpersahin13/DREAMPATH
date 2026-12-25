# DreamPath nasıl çalışıyor?

## Ana akış

1) **Rüyayı yazarsın.** `index.html` içindeki form rüyayı alır. Kutunun bulut şekli `js/bulut.js` ile çiziliyor. "Sesle yaz" düğmesi `js/ses.js` ile tarayıcının kendi konuşma tanıma özelliğini kullanıyor.
2) **Metin kelimelere ayrılır.** "Temaları bul"a basınca `js/app.js` içindeki `ruyayiIsle` çalışır. `js/eslestir.js` metni kelimelere ayırıp (`kelimelereAyir`) küçük harfe çevirir (`kucult`). Rüya Türkçe harf kullanmadan yazıldıysa listedeki kökleri de "ç" yerine "c" gibi harflerle karşılaştırır (`sadelestir`).
3) **Kelimeler temalarla eşleşir.** `eslestir` her kelimeyi `js/temalar.js` içindeki 55 temanın köklerine bakarak karşılaştırır. "Uçmadım" gibi olumsuz kullanımları `olumsuzMu` ayıklar. Konuşma dilindeki yazımları `yaziDili` düzeltir, bir harflik yazım hatalarını `yakinMi` tanır. Temayı adıyla söylemeyen sözler ("ayaklarım yerden kesildi") ve birlikte geçince anlam kazanan kelimeler `js/anlatim.js` içinde. Hiç tema çıkmazsa kişi isterse `js/anlam.js` cümlelerin anlamına bakan modeli tarayıcıya indirip çalıştırır. İngilizce rüya için aynı işi `js/eslestir-en.js` ve `js/temalar-en.js` yapar.
4) **Öneriler gösterilir.** Her tema için `js/oneriler.js` içinden 5 kitap, 5 film, 5 şarkı ve 2 oyun gelir (`temaKarti`, `eserSatiri`). Rüyada birkaç şey bir arada geçiyorsa en başa "Rüyana özel" kartı konur; bunu `js/ruyana-ozel.js` etiketlerle seçer.
5) **Rüya kaydedilir ve haritalanır.** `js/veri.js` rüyayı tarayıcının `localStorage` alanına yazar (`dumpaKayitEkle`). Kayıtlar Rüyalar sekmesinde listelenir. `js/takvim.js` günleri ve ayları, `js/evren.js` temaları yıldız olarak çizer; yerleşimi `veri.js` içindeki `evrenDuzeni` hesaplar.
6) **İstersen resim çizilir.** `js/dreamscape.js` rüyadaki temaları ve olayları İngilizce kısa bir tarife çevirir ve bu tarifi Pollinations.ai'ye gönderir. Rüya metninin kendisi hiçbir yere gitmez.

Diğer dosyalar: `js/kelimeler.js` rüyadaki yer, eşya, kişi ve his kelimelerini işaretler. `js/dil.js` TR/ENG geçişini, `sw.js` internetsiz çalışmayı, `test/` klasörü saf fonksiyonların testlerini içerir.

## Verdiğim iki teknik karar

### 1) Öneriler için yapay zekâ değil, kelime eşleştirme

- **Ne yaptım:** Rüyadaki kelimeleri hazır bir kök listesiyle eşleştiriyorum. Öneriler elle hazırlanmış listeden geliyor.
- **Neden:** Yapay zekâ kullanınca uydurma veriler verebilirdi, onun yerine bulduğum akademik çalışmayı kullanmayı daha mantıklı buldum. Gizlilik de benim için önemli bir kıstastı. Sonradan "Anlamına göre ara"yı ekledim: sadece kelimeler yetmeyince ve kişi isterse çalışıyor, eser önermiyor, 55 temadan birini seçiyor. Model tarayıcıda çalıştığı için rüya yine cihazda kalıyor.
- **Bedeli:** Listede olmayan bir kelime tanınmıyor. Anlam modeli bu açığın bir kısmını kapatıyor ama ilk seferde 140 MB indiriyor. "Rüyana özel" kartı da sadece etiketlenmiş 122 eseri tanıyor.

### 2) Resim servisine rüya yerine İngilizce tarif göndermek

- **Ne yaptım:** `dreamscape.js` rüyadan çıkan temaları ve olayları kısa bir İngilizce tarife çeviriyor. Servise sadece bu tarif gidiyor.
- **Neden:** Servis Türkçe anlamıyordu, Türkçe metin gönderince rüyayla ilgisiz bir portre çizdi. Tarifi sayfada da gösterdiğim için kullanıcı servise ne gittiğini görebiliyor.
- **Bedeli:** Rüyada sözlükte olmayan kısımlar olabiliyor, bunlar da haliyle resme girmiyor.

## Yapay zekânın yapıp benim düzelttirdiğim yer

Rüyanın resmini çıkarma kısmı iyi çalışmıyordu. Bunu ben ve bir arkadaşım fark ettik: "Okul yıkılıyordu" yazınca sadece bir okul resmi geliyordu. Eylemleri de tanımasını ekleyip bunu düzelttim (commit `4564d5d`).

Arayüzde de butonların üst üste binmesi ve kayma sorunları vardı, bunları da düzelttim (commit `f16c14d`).
