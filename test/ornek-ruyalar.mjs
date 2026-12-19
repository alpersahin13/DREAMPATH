// Kelime yakalama testi için örnek rüyalar (uydurma, kimsenin gerçek rüyası değil).
// [köşeli] kelimeler rüya hakkında bir şey söylüyor: yer, kişi, eşya, hayvan, hareket, his.
// Uygulamanın bunları tanıması bekleniyor. Köşesiz kelimeler bağlaç, zaman ya da "gittim",
// "oldu" gibi her rüyada geçen sözler.
//
// GELISTIRME: sözlükler bu cümlelerde kaçan kelimelere bakılarak genişletildi.
// KONTROL: sözlüklere dokunmadan önce ayrıldı, ilk ölçüm bunlarla yapıldı.

export const GELISTIRME = {
  tr: [
    "Dün gece eski [okulumda] [koşarken] birden [yağmur] başladı.",
    "[Annem] [mutfakta] [yemek] yapıyordu, ben [masada] [oturuyordum].",
    "Büyük bir [köpek] [bahçede] beni [kovaladı], [ağaca] [tırmandım].",
    "[Telefonum] [çalıyordu] ama bir türlü [cevap] veremiyordum.",
    "[Arkadaşlarımla] [denizde] [yüzüyorduk], su çok [soğuktu].",
    "[Öğretmen] bana [bağırdı], bütün [sınıf] [güldü].",
    "[Asansör] [bozuldu] ve [karanlıkta] kaldık, çok [korktum].",
    "[Dedem] bana eski bir [anahtar] verdi, [kapıyı] [açtım].",
    "[Otobüste] [uyuyakalmışım], [uyandığımda] yabancı bir [şehirdeydim].",
    "[Elimde] bir [çanta] vardı, içinden [kuşlar] [uçtu].",
    "[Merdivenlerden] [düştüm], [bacağım] [kırıldı].",
    "Bir [kadın] [pencereden] bana [bakıyordu], [yüzü] görünmüyordu.",
    "[Sevgilim] bana [sarıldı], sonra [ağlamaya] başladı.",
    "[Markette] [alışveriş] yapıyordum, [paramı] [unutmuştum].",
    "[Kardeşimle] [oyun] [oynuyorduk], [oyuncaklar] canlandı.",
    "[Gökyüzü] [kırmızıydı], [yıldızlar] [düşüyordu].",
    "[Hastanede] bir [doktor] [elimi] tuttu ve [gülümsedi].",
    "[Saçlarım] [dökülüyordu], [aynaya] [bakamıyordum].",
    "[Köyde] [dedemin] [evindeydik], [tavuklar] [odaya] girdi.",
    "[Trende] [bavulumu] [kaybettim], [polisler] beni [arıyordu].",
    "[İş] [yerinde] [patronum] beni [kovdu], çok [üzüldüm].",
    "[Kar] [yağıyordu], [yolda] tek başıma [yürüyordum].",
    "Bir [bebek] [doğurdum], [bebek] [konuşuyordu].",
    "[Kedim] [konuşuyordu], bana [sır] verdi.",
    "[Düğünüme] [geç] [kaldım], [gelinliğim] [yırtılmıştı].",
    "[Futbol] [maçında] [gol] attım, [kalabalık] [bağırıyordu].",
    "[Uçağa] binecektim ama [pasaportumu] bulamadım.",
    "[Mağarada] bir [ışık] gördüm, [yaklaştıkça] [ısındı].",
    "[Komşumuz] [bahçeye] [çukur] [kazıyordu].",
    "[Parkta] [bisiklet] [sürüyordum], [frenler] tutmadı.",
  ],
  en: [
    "My [mother] was [cooking] in the [kitchen] and I was [sitting] at the [table].",
    "A big [dog] [chased] me in the [garden] and I [climbed] a [tree].",
    "My [phone] was [ringing] but I couldn't [answer].",
    "I was [scared] because the [elevator] was [broken] and it was [dark].",
    "I [lost] my [suitcase] on the [train] and the [police] were [looking] for me.",
    "My [hair] was falling out and I couldn't [look] in the [mirror].",
    "I was [riding] a [bicycle] in the [park] and it started to [rain].",
    "My [boss] [fired] me and I [cried] in my [office].",
    "A [woman] was [watching] me from the [window], her [face] was [white].",
    "I was [shopping] at the [market] and I had [forgotten] my [money].",
  ],
};

export const KONTROL = {
  tr: [
    "[Babamla] [arabada] gidiyorduk, birden [köprü] [çöktü].",
    "[Lisedeki] [arkadaşım] bana bir [mektup] verdi, [okuyamadım].",
    "Bir [otelde] kalıyordum, [koridorda] [çocuk] [sesleri] duydum.",
    "[Balkonda] [çay] [içiyorduk], [karşı] [bina] [yandı].",
    "[Ayakkabılarımı] [kaybettim], [çıplak] [ayak] [yürüyordum].",
    "[Ninem] [mezardan] çıkıp bana [ekmek] verdi.",
    "[Ormanda] [kayboldum], bir [kurt] beni [takip] ediyordu.",
    "[Sahnede] [şarkı] [söylüyordum] ama [sesim] çıkmıyordu.",
    "[Bilgisayarım] [patladı], bütün [odayı] [duman] kapladı.",
    "Eski [sevgilim] [evlenmişti], çok [kıskandım].",
    "[Havuzun] [dibinde] bir [kutu] buldum, içinde [fotoğraflar] vardı.",
    "[Ellerim] [kan] içindeydi, [yıkıyordum] ama geçmiyordu.",
    "[Fareler] [yatağımın] üstünde [dolaşıyordu], [çığlık] attım.",
    "[Camiden] çıkınca [ayakkabım] [çalınmıştı].",
    "[Uzun] bir [tünelden] [geçtim], sonunda [deniz] vardı.",
  ],
  en: [
    "My [father] was [driving] the [car] when the [bridge] [collapsed].",
    "An old [friend] gave me a [letter] but I couldn't [read] it.",
    "I was [singing] on a [stage] and everyone was [laughing].",
    "There were [mice] in my [bed] and I [screamed].",
    "I found a [box] at the bottom of the [pool] with [photos] inside.",
    "I was [walking] [barefoot] through a long [tunnel].",
  ],
};
