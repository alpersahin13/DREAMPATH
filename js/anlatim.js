// Temaların dolaylı anlatımı: rüyayı temanın adını hiç söylemeden anlatan sözler.
// "Ayaklarım yerden kesildi" uçmak, "ne kadar koşsam ilerleyemiyordum" donup kalmak demek.
//
//   tr, en         : ifadeler. Yazımı js/eslestir.js'teki ifadeHazirla'da ("*", "..", "=").
//   trBirlikte,
//   enBirlikte     : tek başına zayıf ama birlikte geçince temayı gösteren kelimeler.
//                    "+" grupları, "," bir gruptaki seçenekleri ayırır. Her gruptan bir
//                    kelime yakın yerde (en fazla BIRLIKTE_ARALIK kelime içinde) geçmeli.
//                    Kelimeler kök, "=" birebir demek.
//
// Bu dosya sayfada temalar.js ve temalar-en.js'ten SONRA, eslestir.js'ten ÖNCE yüklenmeli.

const ANLATIM = {
  kovalanmak: {
    tr: ["peşimi bırakm", "peşimden gel", "arkam* .. geliyor", "arkam* .. geldi", "izimi kaybettir", "nereye gitsem .. geliyor", "nereye gitsem .. çıkıyor", "köşeye sıkıştır", "köşe bucak", "beni ele ver", "canımı zor kurtar", "canımı kurtarmaya", "kurtulmaya çalış", "ondan kurtulam", "onlardan kurtulam", "beni bulursa", "hızlandıkça .. hızlan", "arayı kapat", "tabana kuvvet", "polis* .. arıyor"],
    trBirlikte: ["koşuyor,koştum,koşmaya,koştuk + arkam,ardım,arkama + karanlık,adam,köpek,biri,bakıyor,orman", "gizlen,saklan + bulma,bulur,arıyor,bulaca"],
    en: ["on my tail", "on my heels", "couldn t lose him", "couldn t lose them", "couldn t shake", "searching for me", "gaining on me", "getting closer .. ran", "wouldn t leave me alone", "cornered me", "ran for my life", "running for my life"],
    enBirlikte: ["right behind me + fast,=ran,=run,running,footsteps", "=ran,running,=run + behind,closer + footsteps,=man,=dog,=dark,woods,someone,something", "=hid,hiding,=hide + =find,looking,searching"],
  },
  cinsel: {
    tr: ["tenini hisset", "tutkulu bir gece", "birbirimize dokun", "yatakta sarılıp", "beni arzulu", "onu arzulu", "tutkuyla sarıl", "geceyi birlikte geçir", "geceyi beraber geçir", "aramızda .. yakınlaşma", "aynı yatakta uyan"],
    trBirlikte: ["yatak,yatağ + sevgili,eski sevgili,hoşlan + dokun,okşa,sarıl,yakınlaş"],
    en: ["kissing", "spent the night together", "touching each other", "took off our clothes", "one night stand", "hooked up", "hooking up", "fooling around"],
    enBirlikte: ["=bed + touch,=desire,passion + =ex,boyfriend,girlfriend,stranger,crush"],
  },
  dusmek: {
    tr: ["ayağımın altı .. boşal", "altımdaki zemin .. kay", "altımdaki zemin .. çök", "zemin .. açıldı", "yer altımdan kay", "hızla aşağı", "aşağı doğru gid", "aşağıya doğru gid", "dibi görünm", "bir türlü yere var", "bir türlü dibe", "yere çarpacak", "yere çakıl", "midem kalk", "içim çekil", "merdiven* .. bastım", "aşağı iniyordum hız", "boşluk* .. bırak", "aşağı bırak", "atladım .. aşağı", "aşağı atla"],
    trBirlikte: ["aşağı,aşağıya + yer,zemin,yere + hızla,çarp,yaklaş", "merdiven,basamak + kaydı,kaydım,takıl,bastım + aşağı,yere"],
    en: ["ground vanished", "floor vanished", "ground opened", "floor opened", "ground disappeared", "floor disappeared", "floor gave way", "ground gave way", "ground gave out", "floor gave out", "stomach dropped", "hit the ground", "hit the bottom", "never hit the bottom", "never reached the bottom", "nothing beneath me", "nothing under me", "nothing below me", "missed a step", "through the floor"],
    enBirlikte: ["=down + ground,bottom,=floor + rushing,faster,=fast,closer"],
  },
  okul: {
    tr: ["sıramda otur", "arka sırada otur", "parmak kaldır", "yoklama .. alın", "yoklama .. alıyor", "veli toplantı", "beden eğitim", "müdür* oda", "sıra arkadaş", "tarih hocası", "sözlüye kald", "forma* .. giy"],
    trBirlikte: ["tahta + sıralar,sınıf,anlama,tebeşir", "tahta,sıra,sıralar,zil,defter + hoca,müdür,öğret,arkadaşlar", "ödev,defter,çanta + unut,evde,yapma"],
    en: ["bell rang", "raised my hand", "sat at my desk .. students", "detention", "gym class", "math class", "called on me", "recess", "hall pass"],
    enBirlikte: ["=desk,desks,hallway,=bell + student,=kids,principal,=board"],
  },
  "gec-kalmak": {
    tr: ["bir türlü giyinem", "bir türlü çıkam", "bir türlü hazırlan", "çoktan başlam", "çoktan gitmişt", "çoktan kalkmış", "bensiz başla", "bensiz git", "beni beklemeden", "saate bak* .. geç", "saate baktım .. geçmiş", "vakit daral", "vaktim kalm", "zamanım kalm", "zaman yetm", "alarm* .. çalmam", "alarm* .. duymam", "saat* .. çalmam", "kapılar* .. kapandı ve", "tam vardığımda", "ucu ucuna", "koştur* .. ama", "hazırlanam", "hala hazır değil", "toplayam", "trafik* .. sıkış", "trafik* .. takıl"],
    trBirlikte: ["otobüs,tren,uçak,uçağ,vapur,metro + gitti,gitmiş,kalktı,kalkmış,kalkıyor,gidiyor + durak,istasyon,peron,koş,arkasından,kapı", "saat,vakit,zaman + hazır,valiz,bavul,giyin,trafik + bir türlü,hala,hâlâ,bulam,yetm", "düğün,toplantı,mülakat,sınav,uçak,uçuş + başla,başlamış,kalk + hala,hâlâ,ben,çoktan"],
    en: ["running out of time", "ran out of time", "out of time", "started without me", "gone without me", "had already started", "had already begun", "couldn t get ready", "still wasn t ready", "stuck in traffic", "alarm didn t", "alarm never", "gate had closed", "gate was closing", "couldn t find my ticket", "just pulled away", "pulling away", "about to leave without"],
    enBirlikte: ["=clock,=watch,=time,minutes + =pack,packing,suitcase,=dressed,traffic,=ready", "=bus,=train,=plane,flight + leaving,=gone,departed,pulled + =platform,station,=gate,=stop,without"],
  },
  "dusmenin-esigi": {
    tr: ["kenarında .. sallan", "ip* üstünde yürü", "ip* üzerinde yürü", "tek elimle tutun", "tek elle tutun", "parmaklarımla tutun", "aşağıya bakınca", "aşağı bakınca", "aşağı baktım .. dön", "başım dön* .. aşağı", "bir adım daha at", "bir adım atsam", "ha düştü", "düştüm düşece", "düşmekten kork", "korkuluk* .. yok", "korkuluksuz", "köprü* .. sallan", "köprü* .. dar", "yüksek* .. korku", "yamaç* .. kay", "tutunduğum .. kop"],
    trBirlikte: ["çatı,balkon,köprü,uçurum,yamaç,kule,gökdelen,teras + kenar,korkuluk,uçta,ucunda", "çatı,balkon,köprü,yamaç,kule,merdiven + aşağı,yüksek + kork,denge,titre,sallan,başım"],
    en: ["one more step", "one wrong step", "looking down .. dizzy", "tightrope", "narrow bridge", "no railing", "=railing", "holding onto the", "fingertips", "grip was slipping", "losing my grip", "lost my grip", "afraid of falling", "afraid i would fall", "scared i would fall", "clinging to"],
    enBirlikte: ["=roof,rooftop,balcony,bridge,=tower,skyscraper,mountain + =edge,=high,looking down + scared,dizzy,afraid,balance,shaking,step"],
  },
  "yasayan-olu": {
    tr: ["öldüğünü öğren", "öldüğünü söyle", "ölüm* .. haber", "kalbi durmuş", "kalbi durdu", "nefes almıyordu", "onu toprağa", "toprağa ver", "son nefesini", "gözleri açıldığında .. cansız", "cansız yat", "yoğun bakım* .. çıkam", "artık yok dedi", "aramızdan ayrıl", "sela ok", "yasını tut"],
    trBirlikte: ["annem,babam,kardeş,eşim,arkadaşım,ablam,abim,dedem,ninem,sevgilim,oğlum,kızım + hastane,kaza,doktor,telefon,haber + ağla,kaybet,kurtar,öl", "annem,babam,kardeş,eşim,arkadaşım,ablam,abim,sevgilim + cansız,kefen,toprağ,morg"],
    en: ["wasn t breathing", "stopped breathing and", "had a heart attack", "heart stopped", "was gone forever", "couldn t save", "couldn t be saved", "didn t make it", "attending the funeral", "planning a funeral", "say goodbye to", "at the morgue"],
    enBirlikte: ["=mom,mother,=dad,father,brother,sister,husband,wife,=friend,=son,daughter + hospital,accident,doctor,=phone,=call + crying,=cried,=lost,=gone,=save"],
  },
  "tekrar-denemek": {
    tr: ["olmuyor bir türlü", "tekrar bozul", "yeniden bozul", "tekrar dağıl", "yine aynı yer", "aynı yere geri", "aynı yere dönüyor", "aynı yere çık", "aynı sokağ* .. çık", "aynı gün* .. yaşa", "hiç bitmi", "bitmek bilm", "bitiremiyor", "tamamlayam", "yine olmadı", "tekrar olmadı", "tuşlara basam", "tuşlar* .. basam", "numarayı yanlış", "sil baştan", "en baştan", "yaptıkça .. bozul", "topladıkça .. dağıl", "dairesel* dön", "daire çiz"],
    trBirlikte: ["yine,tekrar,yeniden,sürekli + yanlış,olmad,olmuyor,bozul,açılmı,çalışmı + dene,uğraş,numara,tuş,anahtar,bas"],
    en: ["back where i started", "ended up in the same", "same place again", "same street again", "couldn t finish", "never finished", "couldn t get it right", "couldn t get it to work", "kept breaking", "kept going wrong", "kept ending up", "each time i", "each time it", "going in circles", "from scratch", "start all over"],
    enBirlikte: ["=again,=kept,keep + wrong,=fail,failed,failing,broke,=same + =try,trying,=tried,=number,button,=key"],
  },
  ucmak: {
    tr: ["ayak* .. yerden kes", "yerden havalan", "yerçekimi* .. yok", "kuş gibi", "tüy gibi", "havaya yüksel", "havada yüz", "havada yürü", "havada süz", "gökyüzünde yüz", "gökyüzünde gez", "gökyüzünde dolaş", "şehre yukarıdan", "şehri yukarıdan", "evleri yukarıdan", "her şeyi yukarıdan", "yukarıdan .. bakıyor", "evler* .. küçücük", "çatıların üst", "ağaçların üst", "binaların üst", "zıpladım .. inme", "zıpla* .. yüksel", "yere inme", "rüzgar* .. bıraktım"],
    trBirlikte: ["yüksel,zıpla,hafif + gökyüz,bulut,hava,havada,çatı + altım,aşağı,yukarı,özgür,şehir,evler", "kollarım + aç,çırp + yüksel,hava,gökyüz"],
    en: ["feet left the ground", "feet lifted", "lifted into", "rose into the air", "rising into the air", "like a bird", "above the rooftops", "above the trees", "over the city", "over the rooftops", "looking down at the city", "looking down on the city", "houses looked tiny", "jumped and never came", "didn t come back down", "floated over", "floating over", "floating above", "in midair"],
    enBirlikte: ["=air,=sky,clouds + =float,floating,floated,=rise,rising,=rose + =ground,below,houses,=city,trees,=arms"],
  },
  "varlik-hissetmek": {
    tr: ["biri daha vardı", "bir şey daha vardı", "biri var gibi", "bir şey var gibi", "göz* .. üzerimde", "göz* .. üstümde", "bakışlar* .. hisset", "ensemde .. nefes", "kulağıma .. fısılda", "adımı fısılda", "adımı söyle* .. kimse", "kapı .. kendi kendine", "perde .. kıpırda", "yatağımın ucunda", "yatağımın kenar* .. otur", "orada olduğunu bil", "orada olduğunu hisset", "tüylerim diken", "kimse yoktu ama", "evde başka biri", "dolap* .. biri", "karanlıkta .. duruyor"],
    trBirlikte: ["karanlık,oda,odada,koridor,ev,evde + biri,bir şey,birisi,kimse + hisset,duydum,bakıyor,izli,göremi,görünm,nefes,ses"],
    en: ["someone else was", "something else was", "someone else in", "eyes on me", "eyes on my", "whispered my name", "whispering my name", "whispered in my ear", "foot of my bed", "foot of the bed", "door opened by itself", "opened by itself", "could sense", "sensed someone", "sensed something", "hair stood up", "in the corner of my room", "no one was there but", "nobody was there but"],
    enBirlikte: ["=dark,=room,hallway,=house,corner + someone,something,somebody + =felt,=feel,=heard,=hear,watching,staring,breathing,standing"],
  },
  sinav: {
    tr: ["sorunun cevab* .. bilm", "soruların cevab* .. bilm", "sorular* .. anlam", "sorular* .. bilm", "sorular* .. okuyam", "sorular* .. anlam", "soruyu .. bilem", "hiçbir cevab", "cevapları .. bilm", "cevap yazam", "süre bitti", "süre bitiyor", "sürem yetm", "kalemim yok", "kalemim yazm", "kağıtlar* .. topla", "kağıdım* .. bomboş", "optik form", "çalıştığım yerden", "çalışmadığım yer", "hiç çalışmadığ", "hiç çalışmamış", "gözetmen", "sıfır aldı", "notum .. geld", "sınıfı geçem", "yanlış konuya çalış"],
    trBirlikte: ["kağıt,kağıd,soru,sorular,cevap,not + boş,bilmiyor,yazam,hatırlam,süre,zor,anlam + hoca,öğret,kalem,sınıf,herkes,bitti,sıra,salon"],
    en: ["studied the wrong", "forgot to study", "never studied", "couldn t answer", "couldn t read the questions", "didn t know any", "mind went blank", "pencil broke", "pen didn t work", "pen stopped working", "time was up", "pencils down", "the questions were", "turn in my paper", "all the answers wrong", "got a zero", "pop quiz"],
    enBirlikte: ["question,answer,=paper,pencil + blank,=know,forgot,wrong,remember + =class,teacher,students,everyone,=time,=desk,study,studied"],
  },
  saldiri: {
    tr: ["üstüme .. gel* bıçak", "üstüme saldı", "üzerime saldı", "üstüme sald", "beni itti", "beni ittiler", "beni yere yat", "beni yere ser", "yere yatır", "yere serdi", "saçımdan çek", "saçımı çek", "kolumu bük", "kolumu kır", "boynumu sık", "boğazıma sarıl", "beni sıkıştır", "sopa* .. vur", "taş at", "taşla* vur", "canım* yan* .. vur", "kan revan", "beni hırpala", "üstüme koş", "üzerime koş", "etrafımı sar"],
    trBirlikte: ["adam,adamlar,biri,birileri,kadın,köpek,çete + üstüme,üzerime,bana + vur,atla,çullan,ısır,sopa,itti,çekti"],
    en: ["came at me", "lunged at me", "pushed me", "shoved me", "threw me", "knocked me down", "pinned me down", "pulled my hair", "ganged up on me", "swung at me", "throwing rocks at", "threw a rock", "scratched me", "scratching me", "going to hurt me", "tried to hurt me", "robbed me"],
    enBirlikte: ["=man,=men,stranger,=dog,somebody,someone,=gang + =me + =hit,=bit,=bat,grabbed,pushed,bleeding,weapon"],
  },
  "donup-kalmak": {
    tr: ["ne kadar koşsam", "ilerleyem", "yerimde say", "ağır çekim", "ayaklarım .. çivi", "ayaklarım .. yapış", "ayaklarım .. ağır", "bacaklarım .. ağır", "bacaklarım .. kurşun", "ayaklarım .. kurşun", "bacaklarım tutm", "bacaklarımı hisset", "kolumu kaldıram", "elimi kaldıram", "parmağımı .. oynatam", "kımılda* .. bile", "adım atam", "kaçmam lazım* ama", "yardım isteyem", "seslenem", "ağzımı açam", "çamur* .. koş", "sanki .. yapışmış", "kilitlenip kal", "kalakal", "sesimi .. duyur", "bağır* .. kimse duym"],
    trBirlikte: ["bacak,ayak,ayağ,vücud,bedenim,kolum + ağır,çivi,yapış,taş,kurşun,uyuş + koş,kaç,yürü,adım,gidem", "bağır,çığlık,seslen + ses,duym,kimse + çıkm,duym,edem"],
    en: ["legs felt heavy", "legs were heavy", "legs felt like lead", "slow motion", "running in place", "getting nowhere", "feet were stuck", "feet were glued", "glued to the", "couldn t run away", "couldn t lift my", "couldn t call for help", "couldn t cry out", "couldn t shout", "couldn t yell", "voice was gone", "no voice", "lost my voice", "no one could hear me", "nobody could hear me", "running through mud", "through mud", "stood there frozen"],
    enBirlikte: ["=legs,=feet,=body,=arms + heavy,stuck,=lead,glued,numb,=mud + =run,running,=move,=walk,=step", "scream,shout,=yell + voice,sound,silent,=hear + =no,nobody,nothing"],
  },
  "olu-canli": {
    tr: ["sanki hiç ölmem", "hiç ölmemiş gibi", "ölmemiş gibi", "sapasağlam karşı", "yaşıyormuş gibi", "aramızda olmayan", "artık hayatta olmayan", "hayatta olmayan", "çoktan ölmüş", "yıllar önce kaybet", "seneler önce", "geçen sene kaybet", "geçen yıl kaybet", "onu çok özled* .. sarıl", "öldüğünü biliyordum ama", "ölmüştü ama", "öldü ama rüya", "vefatından sonra", "toprağın altından çık", "bana .. ölmedim de", "ben iyiyim dedi", "merak etme iyi"],
    trBirlikte: ["dedem,dedemi,ninem,anneannem,babaannem,babam,annem,amcam,dayım,teyzem,halam + özle,yıllar,rahmet,kaybet,ölm,ölü + sarıl,konuş,gel,otur,gülümse,canlı,karşı", "kedim,köpeğim,kuşum + ölen,ölmüş,kaybet,yıllar + geri,gel,oyna,sarıl,koş"],
    en: ["as if he never died", "as if she never died", "like he never died", "like she never died", "no longer with us", "long dead", "died years", "died last year", "who has died", "who is dead", "passed away years", "lost years ago", "was alive again", "alive again", "alive and well", "visited me from", "came to visit me and", "told me he was okay", "told me she was okay", "even though he died", "even though she died"],
    enBirlikte: ["grand,father,mother,=dad,=mom,uncle,aunt,=cat,=dog + =died,passed,=late,=lost,=dead + hugged,=hug,talked,talking,smiled,smiling,sitting,=came,=back,visited"],
  },
  "cocuk-olmak": {
    tr: ["yine küçük", "tekrar küçük", "yeniden küçük", "ellerim .. minicik", "ellerim .. küçücük", "boyum .. kısal", "eski mahalle", "çocukluk arkadaş", "eski oyuncak", "oyuncaklarımla", "annemin kucağında", "babamın omzunda", "babamın omuzlarında", "beşiğimde", "beşikte yat", "altı bezli", "ilkokul* git* yaş", "misket oyn", "saklambaç oyn", "yaşlarındaydım", "küçük kız hal", "küçük oğlan"],
    trBirlikte: ["küçük,küçücük,minik + oyuncak,mahalle,beşik,salıncak,parkta + annem,babam,oyna,yine,tekrar", "eski ev,eski evimiz,köydeki + oyun,oyna,oyuncak + annem,babaannem,anneannem,küçük"],
    en: ["i was young", "small again", "little again", "young again", "my hands were tiny", "my hands were small", "my old toys", "old neighborhood", "old neighbourhood", "house i grew up in", "where i grew up", "my mother s lap", "my father s shoulders", "my dad s shoulders", "in my crib", "in a crib", "in kindergarten again", "playing hide and seek"],
    enBirlikte: ["i was + =five,=six,=seven,=eight,=nine,=ten + =again", "=little,=small,=tiny,=young + =toy,toys,playground,=swing,=doll + =mom,mother,=dad,again,=play,playing"],
  },
  oldurulmek: {
    tr: ["ölümle burun", "öleceğimi bil", "öleceğimi anla", "öleceğimi düşün", "öleceğimi hisset", "sıra bana gel", "beni vurdular", "beni vurdu", "bana ateş et", "tetiği çek", "silah* .. dayad", "silah* .. doğrult", "bıçağı .. sapla", "bıçak* .. sapla", "bıçağı .. dayad", "idam sehpa", "kan kaybe", "son nefesim", "gözlerim karar* .. öl", "beni yok et", "canıma kast", "beni ortadan kaldır", "öldüğümü hisset", "öldüğümü gör", "kalbim dur"],
    trBirlikte: ["silah,bıçak,tabanca,tüfek,balta + bana,beni,kafama,göğsüme,karnıma,sırtıma + sapla,sık,ateş,dayad,vurdu,doğrult,öl"],
    en: ["i was dead by", "bleeding out", "bled to death", "gun to my head", "gun at my head", "knife to my throat", "knife at my throat", "pointed a gun", "pointing a gun", "pulled the trigger", "stabbed me", "shot me", "poisoned me", "hired to kill", "wanted to end me", "took my last breath", "my last breath", "knew i would die", "knew i was going to die", "i was next", "firing squad", "electric chair"],
    enBirlikte: ["=gun,knife,=axe,=bullet + =me,=my + =die,=died,dying,=chest,=head,=back,=blood,bleeding"],
  },
  yuzmek: {
    tr: ["suyun üstünde kal", "suyun yüzey", "su üstünde", "suyun dibi", "sırtüstü su", "sırt üstü su", "suda süz", "suya bırak", "kendimi suya", "kendimi sulara", "kendimi dalgalara", "kıyıya .. yüz", "karşı kıyı", "balıklarla birlikte", "yunuslarla", "mercan", "deniz gözlü", "paletler", "mayo* .. giy", "derinlere dal", "derinlere in", "sular* .. altında nefes"],
    trBirlikte: ["su,suda,suyun,suya,sular + balık,berrak,mavi,serin,derin,dip,dalga,kıyı + dal,yüz,atla,süz,nefes,kulaç"],
    en: ["in the pool", "below the surface", "beneath the surface", "under the surface", "surface of the water", "floating on my back", "with dolphins", "coral reef", "across the lake", "across the river", "to the shore", "doing laps", "treading water", "deep water", "crystal clear water", "breathe underwater"],
    enBirlikte: ["=water,=sea,ocean,=lake,river + =fish,=deep,=clear,=blue,surface,dolphin,=waves + floating,=float,jumped,=dove,=breathe,strokes"],
  },
  bocekler: {
    tr: ["kollarımda .. gez", "üstümde .. geziniyor", "üzerimde .. geziniyor", "derimin altında", "saçlarımda .. geziyor", "ağ* .. sarıl", "ağ ördü", "ağına takıl", "vızıl", "yüzlerce ayak", "çok bacaklı", "sekiz bacak", "ısırık* .. dolu", "kovandan", "haşere", "haşarat", "kelebekler", "ateş böce", "peygamberdeve"],
    trBirlikte: ["bacaklı,tüylü,siyah,minik + kaynıyor,geziyor,tırman,üstüme,yatağ + duvar,yatak,yatağ,kol,saç,yüz"],
    en: ["crawling all over", "crawling up my", "crawling under my skin", "under my skin", "crawling out of", "crawling in my hair", "eight legs", "many legs", "=webs", "cobweb", "buzzing around", "infested", "infestation", "creepy crawl", "stung me", "butterflies", "=butterfly", "bees"],
    enBirlikte: ["legs,hairy,=tiny,=black + crawling,crawled + =skin,=bed,=wall,walls,=arm,=hair,=face"],
  },
  ciplak: {
    tr: ["üst* .. çıplak", "örtünecek .. bir şey", "örtünecek .. bulam", "örtünmeye çalış", "havluyla kal", "sadece havlu", "havlum .. düş", "kıyafetlerim .. kaybol", "elbiselerim .. kaybol", "kıyafetlerim .. çalın", "elbiselerim .. çalın", "giyecek .. bulam", "elimle .. kapat", "ellerimle .. kapat", "üstümü örtmeye", "üzerimi örtmeye", "çırıl", "pantolonum yok", "pantolonsuz", "pantolon giymeyi", "eteğim .. düş", "don* kal", "giyinik değil"],
    trBirlikte: ["üstüm,üzerim,kıyafet,giysi,elbise + yok,yoktu,unut,kaybol,açık + utan,herkes,kalabalık,sokak,sınıf,insanlar"],
    en: ["=bare", "wasn t wearing anything", "wearing nothing", "without a shirt", "without pants", "without my pants", "my clothes were gone", "my clothes disappeared", "my clothes had disappeared", "clothes vanished", "cover myself", "covering myself", "only a towel", "just a towel", "in my birthday suit", "forgot to get dressed", "not dressed", "exposed"],
    enBirlikte: ["clothes,=pants,=shirt,=dress + =gone,forgot,=no,missing,nothing + embarrass,everyone,staring,=crowd,=street,=people,laughing"],
  },
  "uygunsuz-giyinmek": {
    tr: ["herkes .. takım elbise* .. ben", "herkes .. smokin", "ters giymiş", "elbisem .. yırt", "pantolonum .. yırt", "gömleğim .. leke", "üstüm başım", "kıyafetim .. uygun", "yanlış giyin", "saçma .. giyin", "tuhaf .. giyin", "mayoyla", "şortla", "parmak arası", "babamın ceket", "annemin elbise", "gelinlikle", "teki yok", "ayakkabımın teki", "ayakkabılarım .. farklı", "çorabım .. delik"],
    trBirlikte: ["düğün,toplantı,iş,okul,ofis,davet,tören + mayo,şort,tişört,çorap,atlet,sabahlık,elbise + herkes,utan,bak,gül,yanlış"],
    en: ["everyone else was dressed", "everyone was in suits", "in a tuxedo", "underdressed", "overdressed", "wore the wrong", "wearing the wrong", "wearing a costume", "my dress was torn", "shirt was stained", "dress ripped", "mismatched", "mismatched shoes", "flip flops", "in a towel at", "wearing my pj", "wedding dress to", "clown suit", "backwards"],
    enBirlikte: ["wedding,meeting,office,interview,=party,=work + wearing,=wore + =shorts,=socks,towel,flip,=robe,swim,wrong"],
  },
  "yeni-oda": {
    tr: ["ev* .. büyüyordu", "evin içinde .. başka bir ev", "duvar* .. arkasında", "kitaplığın arkasında", "halının altında", "yeni bir kat", "gizli bir bölme", "gizli bölme", "gizli bölüm", "odalar bitm", "odadan odaya", "hiç girmediğ", "daha önce fark etmediğ", "daha önce hiç görmediğ", "varlığından haber", "bir kapı daha", "bir oda daha", "fazladan bir oda", "fazladan oda", "evin .. başka bir böl", "kapıyı açınca .. başka", "kapıyı açtım .. kocaman", "koridor uzay", "meğer evimiz"],
    trBirlikte: ["ev,evimiz,evin,evimde,daire + kapı,oda,koridor,merdiven,bölüm,kat + bilmediğ,görmediğ,fark etmem,keşf,gizli,meğer,yeni,ilk kez"],
    en: ["door i had never", "room i had never", "never noticed before", "never noticed", "whole new", "whole other", "part of the house i", "part of my house", "rooms and rooms", "room after room", "behind the bookcase", "behind the bookshelf", "trapdoor", "trap door", "extra floor", "another floor", "bigger than i thought", "bigger on the inside", "kept finding rooms", "doors i didn t"],
    enBirlikte: ["=house,=home,apartment + =door,=room,rooms,hallway,stairs,=wing + =new,never,hidden,secret,discovered,unknown"],
  },
  "arac-kontrol": {
    tr: ["araba* .. hızlan", "araç* .. hızlan", "gaz* .. takıl", "gaza bas", "pedal", "yola .. çıkam", "araba* .. duvara", "araba* .. ağaca", "araba* .. uçuruma", "araba* .. denize", "araba* .. gölün", "arka koltuk* .. sür", "arka koltuktan", "sürücü* yok", "sürücü koltuğu* .. boş", "şoför* .. uyu", "şoför yok", "araba sürmeyi bilm", "kullanmayı bilm", "ters şerit", "karşı şerit", "kamyon* .. geliyor", "bisikletim .. durm", "motor* .. kay", "otobüs* .. devril", "otobüs* .. kay", "virajı alam"],
    trBirlikte: ["araba,arabayı,araç,otobüs,kamyon,motosiklet,direksiyon + duram,durmu,hızlan,kay,yokuş,tutmu,tutmad,viraj + yol,çarp,koltuk,kullan,sür,bas,pedal"],
    en: ["couldn t stop", "couldn t steer", "couldn t control the", "couldn t reach the pedal", "reach the pedals", "from the back seat", "from the backseat", "no one was driving", "nobody was driving", "no driver", "wrong side of the road", "speeding up", "going too fast", "wouldn t slow down", "kept accelerating", "accelerat", "gas pedal", "downhill", "head on", "didn t know how to drive", "drove into", "driving into", "rolled over", "spun out", "spinning on the ice"],
    enBirlikte: ["=car,=bus,truck,driving,=wheel,=bike,motorcycle + =stop,faster,=fast,control,sliding,=slid,=ice + road,=turn,seat,=hill,pedal,=hit,=wall"],
  },
  yemek: {
    tr: ["ağzıma at", "ağzımda dağıl", "tadı .. damağımda", "tadı hala ağzımda", "iştahla", "doyamıyordum", "kaşık kaşık", "tabak tabak", "tabağıma", "fırından yeni", "mis gibi kok", "ekmek kok", "masa* .. donat", "donatılmış", "ne istersem ye", "çok açtım", "acıkmıştım", "karnım aç", "meyve* .. topla", "kiraz yed", "karpuz", "baklavalar", "sarma sar", "iftar"],
    trBirlikte: ["masa,tabak,tabağ,tencere,fırın,mutfak + ekmek,et,meyve,peynir,balık,tatlı,yemişti,yed + yiyor,doy,lezzet,güzel,koku,tad"],
    en: ["starving", "full of food", "tasted like", "tasted so good", "couldn t stop eating", "best meal", "second helping", "table was full", "fresh bread", "strawberr", "cooked for me", "was cooking", "=candy", "all you can eat", "my mouth was full", "my plate", "roast"],
    enBirlikte: ["=table,=plate,kitchen,=oven + bread,cheese,=meat,fruit,=sweet,=sweets,=fish + =taste,tasted,=smell,smelled,hungry,=full"],
  },
  yangin: {
    tr: ["alevler* .. yüksel", "her yer .. alev", "dumandan göz", "yanık kok", "yanmış kok", "ateş* .. sardı", "ateşin ortasında", "ateşin içinde", "ateşler içinde", "alevlerin arasında", "alevlerin ortasında", "yanıyordu* söndür", "söndürmeye çalış", "söndüremi", "söndürem", "soba* .. alev", "gaz patla", "tüp patla", "kıvılcım", "orman* .. yandı", "küle dön", "küller", "yanarak", "elbisem yan", "saçım yan", "saçlarım yan"],
    trBirlikte: ["ateş,alev,yanıyor,yandı,yanan + ev,bina,orman,çatı,oda,perde,mutfak,okul,araba + kaç,söndür,duman,su,sıcak,kurtar", "sıcak,duman,kızıl + yan,ateş,kül + ev,orman,gökyüz"],
    en: ["=smoky", "ashes", "sparks", "put it out", "putting it out", "extinguish", "couldn t put it out", "engulfed", "going up in", "smelled something burning", "scorched", "charred", "house was burning", "wildfire", "heat was unbearable", "exploded", "explosion"],
    enBirlikte: ["=hot,=heat,orange,=glow + =house,building,forest,=roof + =ash,smoke,=burn,flames,=escape"],
  },
  "uyku-felci": {
    tr: ["gözlerimi açabiliyor* .. ama", "gözüm açıktı ama", "gözlerim açıktı ama", "gözlerim açık .. ama", "bilincim yerinde", "bilincim açık", "uyandığımı san", "uyandım sand", "uyandım .. hareket", "uyandım .. kıpır", "uyanıktım .. hareket", "uykuyla uyanıklık", "rüya mı gerçek", "üstüme bir şey otur", "göğsüme .. bastır", "göğsümde bir şey", "yataktan kalkam", "yatağa yapış", "yatağa çivi", "yatağa mıhla", "uyanmak ist* ama", "uyanmak iste* .. uyan", "kendimi uyandır", "gözlerimi açam", "gözümü açam"],
    trBirlikte: ["yatak,yatağ,uyan,gözlerim,uyku + göğs,vücud,bedenim,kolum,üstüm,üzerim + ağırlık,oynat,kıpır,kımıl,hareket,bastır,çök,kalkam"],
    en: ["awake .. couldn t", "awake and couldn t", "eyes were open but", "eyes were open and", "opened my eyes but", "opened my eyes and couldn t", "couldn t open my eyes", "sitting on my chest", "sat on my chest", "pressure on my chest", "heavy on my chest", "pinned down in bed", "held down in bed", "stuck in my bed", "between sleep and", "thought i had woken", "thought i was awake", "thought i woke", "force myself awake", "wake myself up", "glued to the bed", "stuck to the bed"],
    enBirlikte: ["=bed,=awake,=woke,=eyes,=sleep + =chest,=body,=limbs + =heavy,weight,pressing,=move,frozen,paralyzed,pressure"],
  },
  "para-bulmak": {
    tr: ["para* .. topla", "para* .. buldum", "altın* .. buldum", "define* .. bul", "define ara", "hazine* .. bul", "gömülü .. altın", "gömülü .. para", "çanta dolusu", "çuval dolusu", "cebim .. para", "cebime .. doldur", "ceplerime .. doldur", "ceplerimi doldur", "mücevher", "inciler", "kazı kazan", "çekiliş* .. kazan", "yarışma* .. kazan", "büyük ikramiye", "yüzlük", "iki yüzlük", "euro* .. bul", "dolar* .. bul", "hesabıma .. yat"],
    trBirlikte: ["para,altın,dolar,euro,lira + yerde,toprak,sandık,çanta,cep,kutu,kasa + buldum,topla,doldu,dolu,çıkar"],
    en: ["=jewels", "jewelry", "jewellery", "diamonds", "=diamond", "buried gold", "buried money", "pockets full", "filled my pockets", "stuffed my pockets", "dollar bills", "stacks of", "piles of cash", "picking up coins", "picking up money", "money everywhere", "money on the ground", "won the jackpot", "scratch card", "scratch ticket", "suitcase full of", "bag full of", "won the prize"],
    enBirlikte: ["=money,=gold,dollars,=bills,=silver + =found,=picked,=dug,discovered,picking + =ground,=street,=chest,=bag,=box,pocket,buried"],
  },
  "buyulu-guc": {
    tr: ["dokunmadan .. hareket", "dokunmadan .. aç", "dokunmadan .. kaldır", "elimi .. uzatınca", "parmağımı şıklat", "parmak şıklat", "istediğim her şey .. ol", "ne istersem ol", "ne dilersem", "dileğim* gerçek", "dilek* .. gerçekleş", "bakışımla", "bakışlarımla", "zamanda yolculuk", "zamanı yavaşlat", "zaman* .. durdur", "aklından geçenleri", "aklından geçeni", "düşüncelerini duy", "düşüncelerini oku", "suyun üstünde yürü", "suyun üzerinde yürü", "duvarın içinden", "ateşi kontrol", "suyu kontrol", "ateşe hükm", "görünmezdim", "görünmez olmuş", "kimse beni görm", "yaraları iyileştir", "dokununca iyileş", "şekil değiştir"],
    trBirlikte: ["elim,ellerim,parmağ,gözlerim,aklım + eşya,ışık,ateş,su,kapı,nesne + kontrol,yönet,çıkar,hareket,uç,dokunmadan"],
    en: ["move things .. mind", "move objects", "things just by thinking", "by thinking about it", "with my mind", "without touching", "snapped my fingers", "whatever i wished", "my wish came true", "wishes came true", "make a wish", "time travel", "slow down time", "freeze time", "froze time", "hear their thoughts", "hear people s thoughts", "read people s minds", "read people s thoughts", "walk on water", "walked on water", "walked through a wall", "walked through the wall", "through solid", "control fire", "control the fire", "control water", "control the weather", "nobody could see me", "no one could see me", "shapeshift", "shape shift", "heal people", "heal with my", "from my hands", "from my fingers", "super strength", "super speed"],
    enBirlikte: ["=hands,=hand,fingers,=mind + =light,=fire,objects,lightning,=water + =control,=move,shot,shooting,=power,glowing"],
  },
  "ustun-zeka": {
    tr: ["herkes bana danış", "herkes bana sor", "kimse bilm* .. ben", "bir tek ben bil", "sadece ben bil", "cevabı bir tek", "her soruyu .. cevap", "her soruya .. cevap", "her sorunun cevab", "tüm cevapları", "bütün cevapları", "hiç bilmediğim bir dil", "bilmediğim dilde", "kafamdan hesap", "zihnimden hesap", "bir bakışta .. çöz", "bir bakışta anla", "ezbere bil", "evrenin sır", "hayatın anlam", "nobel", "buluş yap", "aklım çok hızlı", "beynim* .. çalış"],
    trBirlikte: ["problem,soru,bilmece,bulmaca,şifre,kod,denklem + çöz,cevapla,bil + kimse,herkes,saniye,hemen,kolay,hayran", "bilim,profesör,icat,makine + hayran,alkış,anlat,çöz"],
    en: ["every answer", "all the answers", "answered every", "answered all", "understood everything", "secret of the universe", "secrets of the universe", "meaning of life", "nobel", "language i don t speak", "language i didn t know", "language i never learned", "cracked the code", "crack the code", "figured it out", "figured out the", "in my head in seconds", "scientists asked me", "everyone asked me", "photographic memory", "discovered the cure", "found the cure", "the cure for"],
    enBirlikte: ["problem,puzzle,riddle,=code,=math,question + =solve,=solved,=knew,answer + =nobody,everyone,seconds,easily,instantly,impressed"],
  },
  "birini-oldurmek": {
    tr: ["öldürmek zorunda kal", "adamı vurdum", "onu vurdum", "birini vurdum", "ateş ettim .. düş", "ateş ettim .. öl", "bıçağı sapladım", "bıçakla* öldür", "boğazını sık", "boğazını kes", "arabayla .. ezd", "arabayla .. çarptım .. öl", "birine çarptım", "adama çarptım", "bir çocuğa çarp", "cesedi", "ölüyü gömd", "gömdüm", "gömdük", "bahçeye göm", "kanı temizle", "kanları temizle", "izleri temizle", "delilleri", "suç* .. gizle", "polis* .. anlaya", "polis* .. öğren", "elimde bıçak", "elimde kanlı", "ben yapmıştım", "pişman* .. öldür", "onu itt* .. düş", "onu uçurumdan it"],
    trBirlikte: ["gömd,sakla,gizle,temizle + kan,ceset,cesed,ölü,bıçak + polis,kimse,suç,bahçe,bagaj,korku", "vurdum,sapladım,ittim,çarptım + öl,ölmüş,yere düş,hareketsiz,kan"],
    en: ["i had murdered", "i had stabbed", "i had shot", "i pushed him off", "i pushed her off", "i ran someone over", "ran over someone", "ran over a", "i ran over", "cover it up", "covering it up", "get rid of the body", "getting rid of the body", "dispose of the", "body in the trunk", "body in my trunk", "buried him", "buried her", "burying a", "washing off the blood", "washing the blood", "clean up the blood", "cleaning up the blood", "clean the blood", "police would find", "police would know", "get away with it", "my fault .. died", "i was a murderer", "i was a killer", "i choked him", "i poisoned"],
    enBirlikte: ["=hid,hide,hiding,=bury,buried,=clean,cleaning + =body,=blood,=knife + police,nobody,=trunk,guilt,evidence,backyard,garden"],
  },
  "nefes-alamamak": {
    tr: ["hava yetm", "hava alam", "havaya ihtiyac", "içime hava çek", "nefesim gitm", "nefesimi tutam", "nefesim çıkm", "nefesim* .. kalm", "boğaz* .. düğüm", "boğaz* .. kapan", "boğaz* .. tıkan", "boğaz* .. sıkıl", "yüzeye çıkam", "yukarı çıkam", "suyun yüzeyine .. ulaşam", "su yut", "ciğerlerime su", "ağzım* .. su dol", "yastık* .. yüzüm", "yüzüme yastık", "göğsüm .. patla", "göğsüm daral", "dumandan .. alam", "kum* .. gömül", "toprağa gömül", "diri diri göm"],
    trBirlikte: ["nefes,hava,soluk,ciğer,boğaz + su,duman,dar,yetm,kes,alam,bit,tıkan,sıkış + çırpın,yukarı,panik,göğs,çıkam,öksür"],
    en: ["gasping", "couldn t get any air", "couldn t get enough air", "not enough air", "lungs were burning", "lungs burned", "lungs filled", "throat closed", "throat was closing", "something in my throat", "pillow over my face", "pillow on my face", "swallowing water", "swallowed water", "reach the surface", "get to the surface", "make it to the surface", "buried alive", "chest tightened", "chest was tight", "holding my breath", "hold my breath", "catch my breath", "wheez", "running out of oxygen"],
    enBirlikte: ["breath,breathe,=air,=lungs,throat + =water,smoke,=tight,surface,burning,closed + =no,panic,=up,struggling,couldn"],
  },
  "kilitli-kalmak": {
    tr: ["kapı* .. kilitlendi", "anahtar* .. dönm", "anahtar* .. bulam", "anahtar* .. yok", "kapı kolu yok", "kapı yoktu", "kapısı yok", "penceresiz", "pencere* .. yok", "duvarlar .. üstüme", "duvarlar .. üzerime", "duvarlar .. daral", "oda .. daral", "oda .. küçül", "labirent", "çıkışı ara", "kimse .. duymu* .. kapı", "parmaklık", "demir parmak", "beni kapat", "beni .. kilitle", "odaya kapat", "hapset", "dört duvar", "bagaj* .. kapat", "bagajda", "dolap* .. kapat", "sandığ* .. kapat", "kuyuda kal", "kuyunun dibinde", "içinde .. kaldım", "kurtaracak kimse", "gardiyan"],
    trBirlikte: ["kapı,oda,odada,asansör,bodrum,bina,kuyu,tünel + kilit,açılm,kapan,sıkış,dar,çıkış + çıkam,kaldım,kimse,yok,bulam,bağır"],
    en: ["maze", "labyrinth", "no doors", "no windows", "no way to get out", "couldn t escape", "couldn t find a way", "couldn t find the way out", "couldn t leave", "wouldn t let me leave", "wouldn t let me out", "let me out", "lock me", "locked me", "shut me in", "shut in", "sealed", "door was shut", "door had vanished", "door disappeared", "=bars", "behind bars", "room was shrinking", "room got smaller", "room kept getting smaller", "walls moved", "key didn t", "key wouldn t", "key broke", "lost the key", "bottom of a well", "held against my"],
    enBirlikte: ["=door,=doors,=room,elevator,basement,tunnel + =lock,=closed,=shut,narrow,=stuck,smaller + =out,exit,=escape,nobody,=key,=alone"],
  },
  "kendini-olu": {
    tr: ["ölmüşüm ama", "ölmüştüm ama", "öldüğümü anla", "öldüğümü fark", "öldüğümü öğren", "ben ölmüş", "ruhum .. havalan", "ruhum .. yüksel", "ruh gibi", "ruh olarak", "hayalet olmuş", "hayalettim", "hayalet gibiyd", "arkamdan ağla", "arkamdan ağlıyor", "herkes .. arkamdan", "bana ağlıyor", "benim için ağla", "benim cenaze", "benim için .. cenaze", "cenazeme", "tabutum", "tabuta koy", "mezara koy", "mezara konul", "mezar taş* .. ad", "mezar taş* ism", "mezar taş* .. benim", "beni göm", "beni toprağa", "beni yıkıyor", "kefene sar", "öbür dünya", "öteki taraf", "beyaz ışığ", "tünelin ucunda ışık", "yerde yatan ben", "kendi ölü"],
    trBirlikte: ["ruhum,bedenim,cansız,kendimi + yukarı,uzaktan,yerde,yatan + izli,gör,seyr,ağla,bak", "mezar,tabut,cenaze,musalla + adım,ismim,benim,kendi,ben + yaz,gör,yat,koy"],
    en: ["realized i was dead", "realised i was dead", "found out i was dead", "told i was dead", "my name on a gravestone", "my name on the gravestone", "my name on a tombstone", "my name on the tombstone", "my gravestone", "my tombstone", "tombstone", "i was a ghost", "crying for me", "crying over me", "mourning me", "out of my body", "above my body", "watching my body", "saw my body", "looked at my body", "my soul", "being buried", "they buried me", "white light at", "tunnel of light", "light at the end", "i had passed away", "on the other side"],
    enBirlikte: ["=my,=myself + =body,=grave,coffin,funeral,=name + =above,floating,watched,watching,crying,lifeless,=dead,stone"],
  },
  "yakin-yuz": {
    tr: ["yüz* .. yaklaş", "yüzünü yüzüme", "suratını suratıma", "suratı suratım", "gözlerimin içine bak", "gözümün içine bak", "gözümün içine .. sok", "göz göze", "nefesini yüzümde", "nefesi* .. yüzümde", "birden yüzüme", "burnu burnum", "alnını alnıma", "üzerime eğil", "tepemde .. bana bak", "tepemde duru", "başımda dik", "bana doğru eğil", "yüzü .. santim", "yüzümün hizasında", "kocaman bir yüz", "dev bir yüz", "gözleri .. kocaman* .. yaklaş", "pencerede bir yüz", "camda bir yüz", "camda .. yüz belir"],
    trBirlikte: ["yüz,surat,gözleri + yakın,yaklaş,dib,burnum,santim + bana,bak,birden,nefes,uyan"],
    en: ["face appeared", "face was right", "a face in the window", "a face at the window", "face at my window", "right up to my face", "up to my face", "right up against", "against my face", "next to my face", "staring into my eyes", "stared into my eyes", "looking into my eyes", "eyes were inches", "inches away", "an inch away", "centimeters from", "giant face", "huge face", "face filled", "could feel his breath", "could feel her breath", "feel its breath", "leaning over me", "bent over me", "hovering over me", "face came closer", "face got closer", "face getting closer", "forehead against"],
    enBirlikte: ["=face,=eyes,=nose + =close,closer,inches,=near + =me,=my,staring,=breath,suddenly"],
  },
  yilanlar: {
    tr: ["bacağıma dolan", "boynuma dolan", "koluma dolan", "vücuduma dolan", "belime dolan", "zehirli .. sok", "çatal dil", "pullu", "sürünerek", "sürünüyor", "sürünen", "ıslık gibi .. tıs", "tıs tıs", "zehirli bir hayvan", "deri değiştir"],
    trBirlikte: ["uzun,kaygan,soğuk,pullu,zehirli,zehir + dolan,sok,ısır,sürün,kıvrıl + bacak,ayak,ayağ,kol,boyn,yatak,yatağ,ot,çim"],
    en: ["wrapped around my leg", "wrapped around my arm", "wrapped around my neck", "wrapped itself around", "coiled", "=coil", "forked tongue", "fangs", "=scales", "scaly", "venom", "slid through the grass", "=hiss", "hissed"],
    enBirlikte: ["=long,scaly,=cold,poison + wrapped,coil,=bit,sliding,=slid + =leg,=neck,=arm,=grass,=bed,ankle"],
  },
  "bagli-kalmak": {
    tr: ["ellerimi çözem", "ellerim .. çözem", "düğümü çözem", "düğüm* .. çözül", "ip* .. çözem", "ip* .. kurtul", "ellerim arkadan", "ellerim .. arkada", "bileklerim* .. sıkı", "bileklerim* .. acı", "direğe bağ", "ranzaya bağ", "sedyeye bağ", "deli gömleğ", "ağzımı bantla", "ağzım bantlı", "ağzım bağlı", "ağzımı bağla", "gözlerim bağlı", "gözlerimi bağla", "gözüm bağlı", "prangalı", "pranga", "tasma", "ağ* .. dolan", "kemerler* .. bağ", "örümcek ağ* .. sarıl", "sımsıkı sar"],
    trBirlikte: ["el,elim,eller,ellerim,kollar,ayak,bilek + ip,bağ,düğüm,zincir,bant + çöz,kurtul,sandalye,oynat,sıkı,arka"],
    en: ["couldn t free", "couldn t get free", "couldn t break free", "break free", "taped my mouth", "mouth was taped", "blindfold", "gagged", "straitjacket", "straightjacket", "=knot", "=knots", "wrapped in ropes", "tied up", "tied to a", "tied to the", "tied me", "=leash", "hands and feet", "couldn t move my hands"],
    enBirlikte: ["=hands,=arms,=ankles,=feet + =tape,=rope,=wire,=belt,=cord + chair,=bed,=pole,=tree,=free,loose"],
  },
  deliler: {
    tr: ["aklı başında değil", "aklını kaybet", "aklımı kaybet", "kendinde değil", "kendini kaybetmiş", "boş boş gül", "deli gibi gül", "anlamsız sesler", "anlamsız anlamsız", "saçma sapan konuş", "kendini duvara vur", "kafasını duvara", "duvarlara konuş", "duvarla konuş", "hayali .. konuş", "olmayan biriyle", "olmayan insanlarla", "beyaz önlük", "deli gömleğ", "ilaç ver* .. sakin", "sinir krizi", "nöbet geçir", "hastane* .. hastalar* .. bağır", "beni deli san", "delirdiğimi san", "bakırköy", "ruh ve sinir", "garip garip bak", "çığlık çığlığa gül", "gözleri dön"],
    trBirlikte: ["adam,kadın,insanlar,hastalar,hasta + gül,kahkaha,bağır,mırılda,konuş + kendi kendi,anlamsız,duvar,garip,tuhaf,boşluğa,önlük"],
    en: ["not in his right mind", "not in her right mind", "wasn t in his right mind", "wasn t in her right mind", "thought i was crazy", "said i was crazy", "told me i was crazy", "laughing hysterically", "laughing maniacally", "laughing for no reason", "talking to the wall", "talking to walls", "talking to nobody", "talking to no one", "rocking back and forth", "banging his head", "banging her head", "padded room", "padded cell", "white coats", "=ward", "nervous breakdown", "mumbling to", "screaming at nothing", "rambling", "hearing voices"],
    enBirlikte: ["=man,=woman,people,patients + laughing,mumbling,screaming,muttering + =nothing,wall,himself,herself,=strange,=weird,=coat"],
  },
  tuvalet: {
    tr: ["çok sıkış", "sıkıştım", "sıkışmıştım", "ihtiyacımı gör", "ihtiyaç mola", "altımdan kaçır", "altıma kaçır", "tutamıyordum", "tutamadım .. ısl", "kabin* .. kapı* yok", "kabin* .. dolu", "kapısı* olmayan .. kabin", "herkes* ortasında .. işe", "sifon", "wc", "alaturka", "tuvalet kağıd", "duşta .. herkes", "idrar", "mesane"],
    trBirlikte: ["sıkış,tutam,ihtiyaç + kapı,kabin,sıra,pis,yer,boş + bulam,ara,yok,herkes,dolu,kilit"],
    en: ["had to go so bad", "had to go really bad", "needed to go so bad", "really had to go", "really needed to go", "couldn t hold it", "hold it in", "holding it in", "flush", "toilet paper", "porta potty", "overflowing", "outhouse", "=potty", "=poop", "=urine", "bladder", "stall had no", "no doors on the", "in front of everyone .. toilet"],
    enBirlikte: ["=stall,=stalls,=door,doors + =dirty,=occupied,broken,overflow,=missing + =go,=pee,=line,hold"],
  },
  dis: {
    tr: ["diş* .. döküldü", "diş* .. elime", "diş* .. avucum", "diş* .. sallan", "diş* .. düştü", "diş* .. çürü", "diş* .. kırıl", "diş* .. ufalan", "diş* .. kan", "diş* .. çek", "diş* .. gıcır", "ağzım* .. kan dol", "ağzım* .. kırıntı", "ağzımdan .. tükür", "diş etlerim", "diş eti", "protez", "takma diş", "diş hekim", "çenem .. kilit", "çenem .. düş"],
    trBirlikte: ["ağzım,ağzımdan,dilim,çene + kırık,parça,kan,cam,çakıl,ufalan + tükür,dök,çık,düş,diş"],
    en: ["fell out of my mouth", "falling out of my mouth", "spitting out", "spit out", "loose in my mouth", "wiggl", "crumbl", "cavity", "cavities", "root canal", "=braces", "denture", "mouth was full of blood", "mouth full of blood", "mouth filled with blood"],
    enBirlikte: ["=mouth,=tongue + =blood,pieces,broken,loose,shards + =spit,=fell,falling,=out,=hand"],
  },
  kasirga: {
    tr: ["rüzgar* .. uçacak", "rüzgar* .. kopar", "rüzgar* .. devir", "rüzgar* .. sök", "rüzgar* .. yürüyem", "rüzgar* .. uğul", "ağaçlar* .. kökünden", "ağaçları sök", "ağaçlar .. devril", "çatı* .. uçtu", "çatı* .. uçuyor", "çatı* .. kop", "gökyüzü .. karar", "kara bulut", "simsiyah bulut", "toz bulut", "kum fırtına", "kar fırtına", "boran", "dolu yağıyor", "bardaktan boşan", "sağanak", "camlar .. patla", "camlar .. titre", "eşyalar havada uç", "göğü yır"],
    trBirlikte: ["rüzgar,hava,bulut,yağmur + karar,siyah,kara,şiddet,uğul,dön,gök + uç,kop,savur,sürükle,sığın,devril,çatı,ağaç"],
    en: ["sky turned black", "sky turned dark", "sky went dark", "sky turned green", "dark clouds", "black clouds", "funnel", "funnel cloud", "=wind howling", "howling wind", "wind was howling", "=gust", "=gusts", "trees were bending", "trees bending", "uprooted", "ripped the roof", "roof flew", "roof blew", "took cover", "taking cover", "=shelter", "storm cellar", "pouring rain", "rain was pouring", "windows shattered", "windows were rattling", "picked up the house", "swept me up"],
    enBirlikte: ["=wind,winds,=sky,clouds,=rain + =dark,=black,howling,spinning,strong,violent + =roof,trees,=blew,flying,hide,shelter,basement"],
  },
  sinema: {
    tr: ["filmin içinde", "filmde gibi", "filmdeymiş", "film sahne", "filmin sahne", "bir dizinin", "dizi* içinde", "dizi* .. oynuyor", "dizi set", "kamera* .. çek", "kameralar vardı", "rolümü .. unut", "repliğ", "replik", "jenerik", "mısır* .. film", "patlamış mısır", "perde açıl", "perde* .. film", "ekranda kendimi", "ekranda .. kendim", "televizyon* içinde", "ünlü bir oyuncu", "ünlü oyuncu", "kırmızı halı", "motor dedi", "kestik dedi", "fragman", "seyirciler* .. izli", "üç boyutlu gözlük", "oscar"],
    trBirlikte: ["salon,koltuk,perde,ekran,seyirci + izli,film,sahne,oyna,ışık + karanlık,patlamış,bilet,kendim,oyuncu,başla"],
    en: ["like a movie", "in a movie", "in a film", "movie scene", "scene from a", "popcorn", "movie ticket", "=screen", "forgot my lines", "=script", "cameras", "tv show", "in a sitcom", "red carpet", "famous actor", "famous actress", "the credits", "end credits", "=theatre", "the premiere", "hollywood"],
    enBirlikte: ["=screen,=seat,seats,=stage + watching,=watch,playing,=scene + =dark,popcorn,myself,ticket,audience"],
  },
  "yari-hayvan": {
    tr: ["insan* .. hayvan karışım", "hayvan insan karışım", "insan yüzü .. hayvan", "kafası .. hayvan", "başı .. hayvan", "yüzü .. kurt* benz", "tırnakları pençe", "pençeleri vardı", "kuyruklu .. adam", "kuyruklu .. kadın", "boynuzu vardı", "boynuzları", "toynakları", "adam* .. kurda dönüş", "adam* .. hayvana dönüş", "kadın* .. kuşa dönüş", "kuş kadın", "at adam", "balık adam", "örümcek adam değil", "yarı yılan", "yarı kuş", "yarı köpek", "vücudu .. yılan", "vücudu .. balık", "belden aşağısı", "belden aşağı", "insan sesiyle konuş", "insan gibi konuşan", "konuşan hayvan", "kürklü bir adam", "tüylü bir adam", "vampir", "zombi", "dev bir yaratık", "melez"],
    trBirlikte: ["adam,kadın,insan,çocuk + kafası,başı,vücudu,bacakları,yüzü,elleri + kurt,keçi,at,köpek,kuş,balık,yılan,hayvan,tüylü,boğa"],
    en: ["part human", "part animal", "part man", "human body with", "with the body of", "with the head of", "body of a", "legs of a goat", "goat legs", "goat man", "=satyr", "=faun", "minotaur", "with a tail", "with claws", "with fur", "with hooves", "with horns", "furry man", "fur all over his", "turned into a beast", "=beast", "transformed into a wolf in front", "vampire", "zombie", "talking animal", "spoke like a human", "hybrid", "sphinx", "bird woman", "fish man"],
    enBirlikte: ["=man,=woman,human,person,=people + =head,=body,=legs,=face,=skin + =goat,=horse,=wolf,=bird,=fish,=bull,=dog,=animal,=fur,feathers"],
  },
  ayna: {
    tr: ["ayna* .. bak", "ayna* .. gör", "ayna* .. başka biri", "ayna* .. kırıl", "yansımam* .. farklı", "yüzüm .. değişmişt", "yüzüm .. değişiyor", "yüzümü tanıyam", "kendimi tanıyam", "kendime baktım", "vitrin* .. kendi", "suda yüzüm", "suyun yüzeyinde yüzüm", "yüzüm yoktu", "yüzümü göremi", "karşımda kendim", "karşımda ben", "ikizim", "kendimin aynısı", "bana benzeyen biri", "yüzüm başkasının"],
    trBirlikte: ["yüzüm,yüzümü,yüzüme,kendimi,kendime + cam,vitrin,suda,ekran,yüzey + yaşlı,başka,farklı,tanı,değiş,bak,gör"],
    en: ["looked back at me", "staring back at me", "stared back at me", "looking back at me", "didn t recognize myself", "couldn t recognize myself", "didn t recognise myself", "didn t recognize my face", "my face was different", "my face looked", "my face had changed", "my face was changing", "my face kept changing", "my face was missing", "had no face", "in the glass", "saw my face", "looked at myself", "looking at myself", "my double", "my twin", "doppelganger", "looked exactly like me", "another me", "other me"],
    enBirlikte: ["=myself,=face + =glass,window,=water,bathroom + =old,different,someone else,strange,changed,recognize"],
  },
  "vahsi-hayvan": {
    tr: ["ormanda .. hayvan", "bir hayvan .. saldır", "vahşi bir", "gözleri parla* .. hayvan", "dişlerini göster", "hırlıyor", "hırlayan", "hırladı", "uluma", "uluyor", "kükre", "yavru* .. koru", "kafesten kaç", "hayvanat bahçe", "sürü* .. üzer", "bufalo", "fil sürü", "filler", "mamut", "dinozor", "orangutan", "yaban köpe", "başıboş köpe", "sokak köpekleri", "köpek sürü", "kartal* .. saldır", "su altında .. köpekbal"],
    trBirlikte: ["hayvan,köpek,kurt,ayı + orman,dağ,sürü,kocaman,dev + diş,hırla,saldır,kork,üzer,takip,karşı"],
    en: ["growl", "=roar", "roared", "roaring", "howling at", "snarl", "bared its teeth", "=beast", "escaped from the zoo", "=zoo", "=jungle", "safari", "elephant", "buffalo", "dinosaur", "=bull", "wild dog", "stray dogs", "a pack of", "=eagle", "=fox", "=coyote", "=gator", "=orca", "circled me", "circling me", "=ape", "=apes"],
    enBirlikte: ["animal,=dog,dogs + =woods,forest,=wild,=huge,=pack + =teeth,charging,stalking,growling,attack,chased,=claws"],
  },
  "ucak-dusmesi": {
    tr: ["uçak* .. sarsıl", "uçak* .. sallan", "uçağ* .. sallan", "uçak* .. alçal", "uçağ* .. alçal", "uçak* .. irtifa", "irtifa kaybe", "uçak* .. parçalan", "uçağ* .. parçalan", "uçak* .. dal", "uçağ* .. kanad", "uçak* .. kanad", "uçağ* .. burn", "oksijen maske", "can yeleğ", "pilot* .. bayıl", "pilot* .. öl", "pilot yok", "pilotsuz", "kokpit", "hostes* .. bağır", "hostes* .. ağla", "kemerlerinizi bağla", "çarpışmaya hazır", "uçak* .. gökdelen", "uçak* .. bina", "uçak* .. inem", "gökten uçak", "paraşüt", "jet* .. düş"],
    trBirlikte: ["pilot,motor,kabin + alçal,sars,çakıl,maske,durdu,durmuş", "uçak,uçağ,uçuş,pilot,helikopter,hostes + salla,sars,motor,kanat,alçal,titre,patla,ateş + düş,çarp,bağır,kork,panik,yere,denize,dua"],
    en: ["plane started shaking", "plane was shaking", "plane shook", "plane .. nosedive", "nosedive", "nose dive", "plane .. dropped", "plane .. going down", "plane .. explode", "oxygen masks", "brace for impact", "brace position", "life jackets", "losing altitude", "lost altitude", "pilot .. passed out", "no pilot", "pilot was gone", "pilot said", "cockpit", "wing broke", "wing fell", "wing caught", "engine caught", "engine failed", "engines failed", "engine .. exploded", "plane .. building", "plane .. from the sky", "parachute"],
    enBirlikte: ["=plane,airplane,aircraft,=jet,flight,pilot + shaking,engine,=wing,dropping,dropped,smoke + =crash,=down,screaming,panic,=ground,ocean,=pray"],
  },
  sel: {
    tr: ["su* .. bastı", "su* .. doluyor", "su* .. dolmuş", "su* .. dizime", "su* .. belime", "su* .. boyum", "su* .. göğs* .. gel", "evi* .. =su", "sokak* .. su dol", "sokaklar nehre", "sokaklar .. nehir", "sular* .. sürükle", "suya kapıl", "akıntı", "akıntıya kapıl", "baraj* .. yıkıl", "baraj* .. patla", "baraj* .. taş", "deniz çekil", "deniz geri çekil", "su duvar", "dalga* .. geliyor", "dalga* .. kaç", "dalga* .. alt", "dalga* .. vur", "dalga* .. kapla", "apartman boyu", "çatıya çık* .. su", "arabalar* .. yüz* .. su", "nuh", "tufan", "yağmur dinm", "her yer su", "şehir* .. sular"],
    trBirlikte: ["su,sular,suyun,deniz,nehir,dalga + yüksel,dol,bas,taş,kapla,dev,kocaman + ev,şehir,sokak,çatı,kaç,sürükle,merdiven,kat"],
    en: ["water was up to", "up to my knees", "up to my waist", "up to my neck", "water came in", "water was coming in", "water poured", "water rushing", "rushing water", "swept away", "swept me away", "carried away by", "dam broke", "dam burst", "=dam", "streets were rivers", "streets turned into rivers", "river overflow", "river burst", "sea pulled back", "ocean pulled back", "wave .. coming", "wave .. crash", "wave .. hit", "wave .. over", "wave .. swallow", "tall as a building", "climbed to the roof", "underwater city", "city was underwater", "house was underwater", "noah", "everything was underwater"],
    enBirlikte: ["=water,=sea,ocean,river,=wave,=waves + rising,=rose,rushing,=giant,=huge,towering,covered + =city,=town,=house,street,streets,=roof,=beach,=run,upstairs"],
  },
  melek: {
    tr: ["kanatları vardı", "kanatlı bir adam", "kanatlı bir kadın", "bembeyaz kanat", "beyazlar içinde .. biri", "beyazlar içinde bir", "beyaz .. elbiseli .. ışık", "beyaz giysili", "beyaz sakallı", "ışıktan bir varlık", "ışıktan yaratıl", "ışık saçan biri", "ışık saçan bir", "parlak bir varlık", "nur yüzlü", "nur* .. içinde", "nurlu", "gökten inen", "gökten .. indi .. bana", "gökten biri in", "başında hale", "başının üstünde hale", "korkma dedi", "seni koruyacağım", "koruyucum", "ölüm mele", "tüyleri bembeyaz"],
    trBirlikte: ["beyaz,ışık,parlak,nur + kanat,gökten,hale,varlık,giysili + bana,dokun,korkma,koru,gülümse,seslen,elim"],
    en: ["man with wings", "woman with wings", "someone with wings", "figure with wings", "being with wings", "being of light", "made of light", "glowing figure", "glowing being", "dressed in white", "all in white", "figure in white", "do not be afraid", "came down from the sky", "came down from heaven", "descended from", "feathered wings", "golden wings", "huge wings", "angel of death", "watching over me", "to protect me", "messenger from"],
    enBirlikte: ["=white,=light,glowing,bright,=golden + =wings,halo,=robe,feathers,=figure + =me,=my,sky,smiled,touched,protect"],
  },
  "baska-gezegen": {
    tr: ["dünya* .. uzaktan", "dünya* .. küçücük", "dünya* .. ayrıl", "dünyayı .. yukarıdan", "dünyayı .. dışarıdan", "yıldızların arasında", "yıldızlar* .. arası", "uzayda", "uzay boşluğ", "uzay gemi* .. içinde", "kırmızı gökyüz", "gökyüzü mor", "gökyüzü .. yeşil", "gökyüzü .. pembe", "mor bir gökyüz", "iki tane ay", "üç güneş", "kırmızı toprak", "ağırlıksız", "yerçekim", "kaskım", "astronot", "krater", "ay yüzey", "aya .. gid", "dünyaya benzem", "burası dünya değil", "dünya dışı bir yer", "kara delik", "samanyolu"],
    trBirlikte: ["gökyüz,toprak,yıldız,güneş,=ay,=aya + mor,kırmızı,iki,üç,yeşil,garip,yabancı + dünya,gezegen,başka,yürü,nefes,oksijen,kask", "dünya + uzak,küçük,arkada,yukarı + yıldız,uzay,gemi,karanlık"],
    en: ["=earth from", "saw earth", "looking at earth", "left earth", "leaving earth", "among the stars", "through the stars", "between the stars", "outer space", "in space", "through space", "purple sky", "red sky", "green sky", "sky was purple", "sky was red", "sky was green", "sky was pink", "three moons", "red sand", "red dust", "=crater", "craters", "zero gravity", "gravity was", "weightless in", "space station", "=nasa", "black hole", "milky way", "alien world", "alien planet", "strange world", "strange planet", "my helmet"],
    enBirlikte: ["=sky,=sun,moons,stars,=sand + purple,=red,=two,=three,=strange,=green + =earth,=world,helmet,breathe,=walked,walking,=landed"],
  },
  "karsi-cins": {
    tr: ["erkek* gibiydim", "kadın* gibiydim", "kız gibiydim", "erkek olarak", "kadın olarak uyan", "kadın olarak", "sesim kalınlaş", "sesim incel", "sesim .. erkek", "sesim .. kadın", "bıyığım", "bıyık* .. çık", "sakalım", "göğüslerim .. çık", "göğüslerim vardı", "göğsüm .. büyü", "vücudum .. erkek", "vücudum .. kadın", "bedenim .. erkek", "bedenim .. kadın", "bana bey", "bana hanımefendi", "bana abla", "bana abi", "erkek kıyafet", "erkek adım", "kız adım", "adım değişmişt", "hamileydim ama erkek", "erkektim ama", "kadındım ama", "etek giy* .. erkek", "cinsiyetim"],
    trBirlikte: ["erkek,kadın,kız,oğlan + vücud,beden,sesim,sakal,göğüs,ayna,uyandı + ben,olmuş,dönüş,değiş,kalın,ince"],
    en: ["i was male", "i was female", "i was a guy", "i was a lady", "i was a boy instead", "i was the opposite", "my voice was deep", "my voice was deeper", "voice got deeper", "i had breasts", "i had a mustache", "i had a moustache", "called me sir", "called me ma am", "called me miss", "called me mister", "body of a man", "body of a woman", "female body", "male body", "as a woman", "as a guy", "switched bodies", "swapped bodies", "switched genders", "pregnant even though", "different sex", "changed sex", "became a girl", "became a boy", "became a guy", "turned into a girl", "turned into a boy", "turned into a guy"],
    enBirlikte: ["=man,=woman,=girl,=boy,=male,=female + =body,voice,mirror,=breasts,beard,=name + =became,turned,changed,=woke,suddenly,=was"],
  },
  tanri: {
    tr: ["allah* .. gör", "allah* .. konuş", "allah* .. huzur", "yüce bir varlık", "yüce varlık", "ilahi", "her şeyin yaratıcı", "yaratıcı* .. konuş", "yaratan", "gökyüzünden .. ses", "gökten gelen ses", "göklerden", "ses* .. gökten", "hazreti", "ayet", "hacca", "hacdayd", "umre", "tövbe", "günahlarım", "sırat", "hesap gün", "kıyamet", "ışığın içinden .. ses", "nura doğru", "secdeye"],
    trBirlikte: ["ses,ışık,huzur + gök,yukarı,yüce,sonsuz + seslen,konuş,günah,affet,huzur,diz"],
    en: ["creator", "the lord", "almighty", "supreme being", "higher power", "higher being", "bright light spoke", "voice from above", "voice from the light", "deep voice from", "=christ", "virgin mary", "=mosque", "temple", "=bible", "quran", "=buddha", "krishna", "gates of heaven", "pearly gates", "my sins", "judged me", "judging me", "the rapture", "end of days", "on my knees", "miracle", "=altar"],
    enBirlikte: ["voice,=light,presence + =sky,=above,infinite,endless,=clouds + =peace,forgive,=sins,spoke,=kneel,knelt,loved"],
  },
  deprem: {
    tr: ["yer* .. oyna", "yer* .. titre", "yer* .. sars", "yer* .. çatla", "zemin .. titre", "zemin .. yarıl", "zemin .. oyna", "bina* .. beşik", "bina* .. eğil", "bina* .. devril", "bina* .. göç", "binalar .. sallan", "binalar .. çök", "tavan* .. çök", "tavan* .. düş", "tavan* .. göç", "duvarlar .. yıkıl", "duvarlar .. sallan", "dolap* .. devril", "raflar* .. düş", "lamba* .. sallan", "masanın altına", "kapı eşiğ* .. dur", "göçük", "moloz", "enkazdan", "toplanma alan", "sallandık", "sallantı", "ev* .. sallan", "ev* .. çök", "şehir* .. yıkıl", "her yer .. yıkıl", "her yer .. sallan"],
    trBirlikte: ["yer,ev,bina,zemin,duvar,tavan + salla,titre,sars,çatla,yıkıl,çök + dışarı,kaç,masa,altında,merdiven,toz,bağır"],
    en: ["floor was shaking", "floor started shaking", "floor started moving", "ground was moving", "ground moved", "ground trembled", "ground started", "ground opened up", "earth shook", "earth was shaking", "earth opened", "cracks in the", "=crack", "ceiling collapsed", "ceiling fell", "ceiling came down", "walls collapsed", "walls crumbled", "walls fell", "house collapsed", "buildings were falling", "buildings fell", "buildings swayed", "building swayed", "swaying", "under a table", "=rubble", "debris", "collapsed on", "richter", "fault line", "things fell off the shelves", "off the shelves"],
    enBirlikte: ["=ground,=earth,=floor,building,buildings,walls + =shake,shaking,trembl,swaying,cracked + =fell,=run,collapse,outside,table,dust,=hide"],
  },
  uzayli: {
    tr: ["dünyalı olmayan", "bu dünyadan değil", "bu dünyadan olmayan", "insan olmayan varlık", "insana benzemeyen", "büyük gözlü", "iri gözlü", "kocaman gözlü", "gri .. varlık", "gri tenli", "yeşil tenli", "yeşil derili", "mavi tenli", "üzerimde deney", "üstümde deney", "gemilerine .. bin", "gemilerine .. çek", "gemiye çek", "gemiye al", "ışıkla .. yukarı çek", "ışık* .. beni çek", "telepati", "dünyayı ele geçir", "dünyayı işgal", "dünyaya in", "başka galaksi", "başka gezegenden", "uzaydan .. gel", "garip dil* .. konuş* .. varlık"],
    trBirlikte: ["yeşil,gri,uzun parmak,gözleri,iri + varlık,yaratık,canlı,kafalı + uzay,gemi,dünya,gökten,ışık,deney,kaçır", "gemi,ışık + gökten,uzay + beni,bizi + aldı,çekti,kaçır,götür"],
    en: ["not human", "weren t human", "wasn t human", "not from this world", "not from this planet", "not of this world", "grey beings", "gray beings", "big black eyes", "huge black eyes", "large black eyes", "green skin", "grey skin", "gray skin", "blue skin", "experimented on me", "experimenting on me", "experiments on me", "probed", "beamed me", "beam of light", "beamed up", "took me aboard", "aboard their ship", "on their ship", "their ship", "invaded earth", "invading earth", "invasion", "telepath", "from space", "visitors from", "from other planets", "otherworldly", "=et"],
    enBirlikte: ["=beings,=creatures,figures,=visitors + =eyes,=skin,=ship,=light,=heads + =space,=planet,=took,=sky,experiment,=earth"],
  },
  "hayvan-olmak": {
    tr: ["ben .. kediydim", "ben .. köpektim", "ben .. hayvan", "bir kediydim", "bir köpektim", "bir kuştum", "bir kurttum", "bir attım ve", "bir balıktım", "bir kelebektim", "kelebektim", "attım .. dörtnala", "tavşandım", "fareydim", "ayıydım", "aslandım", "kartaldım", "yunustum", "karıncaydım", "böcektim", "yılandım", "tilkiydim", "kaplumbağaydım", "maymundum", "kanatlarım .. tüy", "tüylerim* .. çık", "tüylerim vardı", "ellerim .. pati", "ellerim .. pençe", "patilerim", "toynaklarım", "solungaç", "miyavla", "havlıyordum", "havlamaya başla", "havladım", "uluyordum", "kürküm", "burnum .. uzamış", "hayvan gibi .. koş", "hayvan bedeni", "tavşana dönüş", "ayıya dönüş", "fareye dönüş", "kartala dönüş", "kaplumbağaya dönüş", "maymuna dönüş", "yunusa dönüş", "tilkiye dönüş", "kurbağa olmuş", "kelebek olmuş", "at olmuş", "aslan olmuş", "balık olmuş"],
    trBirlikte: ["ellerim,kollarım,vücudum,ayaklarım,bedenim + pati,pençe,tüy,kürk,kanat,toynak + dönüş,olmuş,çık,koş,dört,kapla", "hayvan,kedi,köpek,kuş,kurt + gözünden,bedeni,gibi + ben,koş,gör,kokla"],
    en: ["i was a horse", "i was a lion", "i was a bear", "i was a fox", "i was a rabbit", "i was a mouse", "i was a butterfly", "i was an eagle", "i was a dolphin", "i was a shark", "i was a snake", "i was a frog", "i was an ant", "i was a bee", "i was a monkey", "i was a tiger", "i was a deer", "as a wolf", "as a cat", "as a bird", "as a dog", "as an animal", "body of an animal", "turned into an eagle", "turned into a fox", "turned into a rabbit", "turned into a dolphin", "turned into a deer", "turned into a monkey", "my paws", "my claws", "my tail", "my hooves", "my whiskers", "my feathers", "my beak", "my hands were paws", "hands turned into paws", "grew fur", "grew feathers", "grew a tail", "grew wings and a beak", "i barked", "i meowed", "i growled", "i howled", "barking instead", "howl at the moon", "on four legs", "four legs"],
    enBirlikte: ["=hands,=arms,=body,=skin,=i + =fur,paws,feathers,claws,=tail,beak + turned,=became,=grew,running,covered,changed"],
  },
  ufo: {
    tr: ["gökyüz* .. garip ışık", "gökyüz* .. garip bir ışık", "gökyüz* .. parlak bir ışık", "gökyüz* .. ışıklar", "gökte .. ışıklar", "gökyüz* .. disk", "gökyüz* .. yuvarlak", "gökyüz* .. dev bir gemi", "gökyüz* .. asılı", "gökyüz* .. üçgen", "üçgen .. cisim", "yuvarlak .. cisim", "metal bir cisim", "metalik .. cisim", "zikzak çiz", "sessizce .. havada", "tepemizde .. duruyor", "tepemde .. ışıklar", "evin üstünde .. ışık", "ışıklar saç* .. gemi", "dev gemi* .. gökyüz", "gemi* .. bahçe", "gemi* .. tarla", "tarlaya in", "ekin çember", "çember .. iz"],
    trBirlikte: ["gökyüz,gökte,havada,tepemiz + ışık,cisim,gemi,disk,araç,parlak + garip,dön,sessiz,asılı,hızla,indi,yuvarlak,kaybol"],
    en: ["strange light", "strange lights", "weird lights", "bright lights in the sky", "glowing object", "glowing disc", "glowing disk", "metallic object", "metal object", "metallic disc", "triangular", "triangle in the sky", "round object", "disc in the sky", "disk in the sky", "hovering object", "hovered above", "hovering above", "hovered over", "hovering over the", "huge ship", "giant ship", "ship in the sky", "ships in the sky", "crop circle", "zigzag", "area 51", "silent craft", "flying object", "flying disc"],
    enBirlikte: ["=sky,=above,overhead + =lights,=light,object,=ship,=disc,=craft + strange,hover,silent,glowing,zoomed,vanished,=round,spinning"],
  },
  "nesne-olmak": {
    tr: ["bir eşyaydım", "bir masaydım", "bir ağaçtım", "bir taştım", "bir taş gibi hareket", "bir kitaptım", "bir lambaydım", "bir heykeldim", "bir saattim", "bir bardaktım", "bir arabaydım", "bir topum", "bir çiçektim", "bir oyuncaktım", "bir bebektim oyuncak", "bir robottum", "lambaydım", "çiçektim", "oyuncaktım", "robottum", "taştım", "bardaktım", "koltuktum", "dolaptım", "telefondum", "arabaydım", "kapıydım", "bulut olmuş", "kağıt olmuş", "koltuk olmuş", "duvar olmuş", "kapı olmuş", "araba olmuş", "ayna olmuş", "bardak olmuş", "telefon olmuş", "kuma dönüş", "suya dönüş", "cama dönüş", "tahtaya dönüş", "plastiğe dönüş", "bebeğe dönüş .. oyuncak", "dallarım", "yapraklarım", "gövdem .. ağaç", "cansız bir eşya", "vücudum .. taş* dönüş", "vücudum .. tahta", "üstüme otur* .. sandalye", "raf* .. duruyordum", "beni rafa", "vitrinde .. mankendim", "mankendim", "manken olmuş"],
    trBirlikte: ["ben,vücudum,bedenim,kollarım + ağaç,taş,tahta,heykel,cam,plastik,metal,eşya,sandalye,kukla + dönüş,olmuş,gibi,kimse"],
    en: ["i was a lamp", "i was a door", "i was a wall", "i was a cup", "i was a car", "i was a clock", "i was a phone", "i was a robot", "i was a flower", "i was a puppet", "i was a mannequin", "i was furniture", "i was a piece of", "i was a cloud", "i was a pen", "i was a ball", "i was a painting", "i was made of", "made of stone", "made of glass", "made of wood", "made of plastic", "made of paper", "turned into a lamp", "turned into a table", "turned into a book", "turned into a car", "turned into wood", "turned into glass", "turned into plastic", "turned into sand", "turned into furniture", "turned into a mannequin", "turned into a puppet", "turned into stone", "turning to stone", "turning into stone", "turning into a tree", "turning into a statue", "my branches", "my roots", "my leaves", "sat on a shelf", "put me on a shelf", "inanimate", "=statue"],
    enBirlikte: ["=my,=i + =body,=arms,=skin,=legs + =wood,=stone,=glass,=plastic,branches,=bark,=metal + turned,=became,turning,=made,stiff"],
  },
  "kotu-guc": {
    tr: ["gözleri .. simsiyah", "gözleri simsiyah", "gözleri kırmızı", "gözleri kıpkırmızı", "kırmızı gözlü", "kırmızı gözler", "siyahlar içinde", "siyah pelerin", "siyah cüppe", "kara çarşaf", "karanlık bir varlık", "karanlık bir figür", "karanlık bir güç", "karanlık beni", "içime giriyor", "içime girdi", "içime .. girmiş", "bedenimi ele", "beni kontrol ed", "başkasının sesi", "sesim değiş* .. kalın", "besmele", "nas suresi", "dua oku", "dualar oku", "muska", "kurban et", "cadı", "büyülenmiş", "kötülük", "kötü niyetli", "ters dönmüş .. haç", "ruhumu iste", "ruhumu sat", "anlaşma yap* .. şeytan", "kötü ruh", "ruhlar", "ruh çağır", "tavanda yürü", "tavana tırman", "evde .. cin", "boynuzlu .. adam", "gulyabani"],
    trBirlikte: ["karanlık,siyah,kara,gölge + varlık,figür,şey,pelerin,göz + kötü,korku,içime,ruh,dua,fısılda,çek,ele", "dua,besmele,sure,ayet + korku,gitm,kaç,cin,kötü"],
    en: ["eyes were black", "eyes were completely black", "black eyes and", "eyes were red", "red eyes", "glowing eyes", "eyes glowed", "hooded figure", "cloaked figure", "dark figure", "black figure", "man in black", "figure in black", "dark spirit", "dark being", "dark entity", "=entity", "malevolent", "malicious", "ritual", "=cult", "pentagram", "ouija", "seance", "=priest", "holy water", "inside me", "entered my body", "entered me", "controlling me", "controlled me", "taking over my", "took control of my", "wanted my soul", "take my soul", "steal my soul", "sold my soul", "voice that wasn t mine", "crawled on the ceiling", "crawling on the ceiling", "walking on the ceiling", "pure evil", "=hex", "voodoo", "poltergeist", "the grudge"],
    enBirlikte: ["=dark,=black,shadow,=red + figure,=eyes,creature,=thing,presence + =evil,=soul,whisper,=pray,prayed,terrified,inside,possess"],
  },
};
