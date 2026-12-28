/** 3. SINIF TÜRKÇE · Tema 7 (Millî Kültürümüz) ek soruları (sınırlar: docs/meb-kitaplar/analiz/turkce-3.md, Tema 7 ve §3) */
import type { Gen } from '../generators/helpers'
import { cumle, dinle, dy, kesme, oku, sec, sira, yazim } from './kit'

export const TR3T7: Record<string, Gen[]> = {
  /* ana fikir (T.O.3.3.c) */
  'tr3-t7-okuma-kilim': [
    ...oku('Suyun Üstündeki Lale|tulip|Kerem, halası ile kültür merkezindeki ebru atölyesine katıldı. Usta, tekneye özel bir su doldurdu. Fırçayla suya yeşil ve kırmızı boya serpti. Kerem çok hızlı davranınca boyalar birbirine karıştı. Usta gülümsedi ve “Ebru acele sevmez.” dedi. Kerem ikinci denemede ince çubuğu yavaşça gezdirdi. Bu kez suyun üstünde bir lale belirdi. Kâğıdı suya yatırıp kaldırınca lale kâğıda geçti.', `
      Kerem’in ilk denemesinde boyalar neden karıştı?|Çok hızlı davrandığı için|Teknedeki su soğuk olduğu için;Boya bittiği için;Fırça kırıldığı için|Metinde Kerem’in hızlı davrandığı söyleniyor.
      “Ebru acele sevmez.” sözüyle usta ne demek istedi?|Ebru yaparken sabırlı olmalısın|Ebruyu yalnızca ustalar yapabilir;Ebru yapmaktan hoşlanmıyorum;Ebru kısa sürede bitmelidir|Usta, sabırlı çalışmak gerektiğini anlatıyor.
      Lale kâğıda nasıl geçti?|Kâğıt suya yatırılıp kaldırıldı|Kerem laleyi kâğıda kalemle çizdi;Usta kâğıda bir lale yapıştırdı;Kâğıt fırçayla boyandı|Suyun üstündeki desen kâğıda alındı.
      Kerem ikinci denemede neyi değiştirdi?|Çubuğu yavaşça gezdirdi|Atölyeyi değiştirdi;Boya kullanmadı;Desen yapmaktan vazgeçti|İlk denemesindeki hatasını düzeltti.
      Suyun Üstündeki Lale metninin ana fikri hangisidir?|Sanat sabır ve özen ister|Laleler suda yetişir;Hatalı işi hemen bırakmalıyız;Boyalar karışınca güzelleşir|Kerem sabırlı davranınca deseni oluşturdu.`),
    ...oku('Taş Çeşme|fountain|Mahallemizin köşesinde çok eski bir taş çeşme vardı. Üzerindeki yazı yosundan okunmuyordu. Çevresi de çöple doluydu. Nil, bu durumu sınıfta anlattı. Öğretmenimiz belediyeye bir mektup yazmamızı önerdi. Birkaç hafta sonra uzmanlar çeşmeyi zarar vermeden temizledi. Yazıda çeşmenin yüz elli yaşında olduğu görüldü. Şimdi çeşmenin önünden geçerken orayı temiz tutmaya özen gösteriyoruz.', `
      Çeşmenin üzerindeki yazı başta neden okunmuyordu?|Yosun tuttuğu için|Çok küçük olduğu için;Boyandığı için;Yükseğe yazıldığı için|Yazının üzerini yosun kaplamıştı.
      Öğretmen öğrencilere ne önerdi?|Belediyeye mektup yazmayı|Çeşmeyi kendilerinin yıkamasını;Yeni bir çeşme yapmayı;Yazıyı silmeyi|Sorun, ilgili kuruma mektupla bildirildi.
      Çeşmeyi neden uzmanlar temizledi?|Eski taşlar zarar görmesin diye|Çocuklar çeşmeyi sevmediği için;Çeşme çok yeni olduğu için;Su boşa aksın diye|Tarihî eserler bilen kişilerce, dikkatle temizlenir.
      Nil’in davranışı onun nasıl biri olduğunu gösterir?|Çevresine duyarlı|Çabuk unutan;Konuşmaktan çekinen;Hep acele eden|Gördüğü soruna çözüm aramak duyarlılıktır.
      Taş Çeşme metninin ana fikri hangisidir?|Tarihî eserlerimizi korumalıyız|Mektup yazmak çok zordur;Her mahallede çeşme olmalıdır;Eski yapıların yerine yenisi yapılmalıdır|Çocuklar eski çeşmenin korunmasını sağladı.`),
    ...oku('Dedemin Türküsü|music|Akşamları dedem bağlamasını alır, köyünün türkülerini söylerdi. Ben bu türküleri dinler ama sözlerini bilmezdim. Bir gün dedemin sesi kısıldı. O akşam ev çok sessizdi. Ertesi gün dedem türkünün sözlerini bana tek tek yazdırdı. Bir hafta çalıştım. Hafta sonu bağlamayı dedem çaldı, türküyü ben söyledim. Dedem, “Artık bu türkünün bir bekçisi daha var.” dedi.', `
      Ev bir akşam neden sessizdi?|Dedenin sesi kısıldığı için|Dedenin bağlaması kaybolduğu için;Herkes uyuduğu için;Misafir gelmediği için|Sesi kısılan dede o akşam türkü söyleyemedi.
      Çocuk türkünün sözlerini nasıl öğrendi?|Dedesi yazdırdı, o da çalıştı|Radyodan dinleyip ezberledi;Bir kitaptan okudu;Okulda arkadaşından duydu|Dedesi sözleri tek tek yazdırdı.
      Dedenin “türkünün bekçisi” dediği kişi kimdir?|Türküyü öğrenen çocuk|Bağlamayı yapan usta;Evin kapıcısı;Köyün muhtarı|Türküyü öğrenen kişi onu yaşatıp korur.
      Hafta sonu dede ile çocuk ne yaptı?|Biri çaldı, öbürü söyledi|Birlikte köye gittiler;Yeni bir bağlama aldılar;Türküyü radyodan dinlediler|Dede bağlama çaldı, çocuk türküyü söyledi.
      Dedemin Türküsü metninin ana fikri hangisidir?|Türküler öğrenen kişilerle yaşar|Bağlama çalmak çok kolaydır;Akşamları sessiz olmalıyız;Türküleri yalnızca büyükler söyler|Çocuk türküyü öğrenince türkü unutulmaktan kurtuldu.`),
  ],

  /* karakter, olay, bilgi, duygu (T.O.3.3.a) */
  'tr3-t7-okuma-mendil': [
    ...oku('Tebeşir Çizgileri|numbers|Yağmur dinince Aras elinde bir tebeşirle bahçeye çıktı. Yere on kare çizdi ve içlerine sayı yazdı. Üst kattaki Zümra pencereden onu izliyordu. Aras el sallayınca Zümra koşarak indi. Zümra’nın taşı iki kez çizgiye geldi, yüzü asıldı. Aras, “Bileğini gevşek tut.” diye fısıldadı. Üçüncü atışta taş tam karenin ortasına düştü. Zümra sevinçle zıpladı.', `
      Aras bahçeye hangi oyunun alanını çizdi?|Seksek|Körebe;Saklambaç;Mendil kapmaca|Sayılı kareler ve taş, seksek oyununda kullanılır.
      Aras oyun alanını ne zaman çizdi?|Yağmur dinince|Yağmur hızla yağarken;Kar yağarken;Gece olunca|Aras yağmur dinince bahçeye çıktı.
      Zümra’nın yüzü neden asıldı?|Taşı çizgiye geldiği için|Aras onu çağırmadığı için;Tebeşiri kırıldığı için;Yağmur başladığı için|İki atışı da başarısız olunca üzüldü.
      Aras, Zümra’ya nasıl yardım etti?|Taşı atmanın yolunu söyledi|Son taşı onun yerine kendisi attı;Kareleri büyüttü;Oyunu hemen bitirdi|“Bileğini gevşek tut.” diyerek ona yol gösterdi.
      Üçüncü atıştan sonra Zümra ne hissetti?|Sevinç|Kızgınlık;Korku;Utanç|Sevinçle zıpladığı söyleniyor.`),
    ...oku('Halayın Son Halkası|party|Okulun kültür şenliğinde sınıfımız halay oynayacaktı. Poyraz adımları karıştırdığı için sıranın sonunda durmak istedi. Gösteri günü elleri terliyordu. Yanındaki Miray, elini sıkıca tuttu ve adımları alçak sesle saydı: “Bir, iki, üç…” Poyraz önce ayaklarına baktı, sonra başını kaldırdı. Davulun sesiyle bütün sınıf aynı anda adım attı. Alkışlar kopunca Poyraz, “Seneye en başta duracağım!” dedi.', `
      Poyraz neden sıranın sonunda durmak istedi?|Adımları karıştırdığı için|En uzun boylu olduğu için;Geç kaldığı için;Davula yakın olmak için|Hata yapmaktan çekiniyordu.
      Poyraz’ın ellerinin terlemesi hangi duyguyu gösterir?|Heyecan|Öfke;Bıkkınlık;Merak|Gösteri öncesinde heyecanlandığı anlaşılıyor.
      Miray, Poyraz’a nasıl destek oldu?|Elini tutup adımları saydı|Onun yerine geçti;Gösteriyi iptal ettirdi;Ona yeni ayakkabı verdi|Adımları alçak sesle sayarak yardım etti.
      Poyraz’ın gösteriden sonraki sözü neyi gösterir?|Kendine güveninin arttığını|Halay çekmekten sıkıldığını;Miray’a küstüğünü;Şenliği hiç beğenmediğini|En başta durmak istemesi güvenini gösterir.
      Gösteri nerede yapıldı?|Okulun kültür şenliğinde|Köy düğününde;Spor salonu açılışında;Müzede|Metnin ilk cümlesinde kültür şenliği geçiyor.`),
    ...oku('Trampetin Ritmi|drum|Asel, okul bandosunda trampet çalıyordu. Bayrama iki gün kala trampetin bir çubuğu kayboldu. Asel çantasını, dolabını ve müzik odasını aradı ama bulamadı. Arkadaşı Rüzgâr kendi yedek çubuğunu ona verdi. Bayram sabahı bando caddede yürürken insanlar pencerelere çıktı. Asel ritmi hiç kaçırmadı. Tören bitince çubuğu sahibine geri götürdü ve ona teşekkür etti.', `
      Asel bandoda hangi çalgıyı çalıyordu?|Trampet|Flüt;Bağlama;Trompet|İlk cümlede trampet çaldığı söyleniyor.
      Bayrama iki gün kala ne oldu?|Trampetin çubuğu kayboldu|Bando dağıldı;Okulun müzik odası kapandı;Tören ertelendi|Asel çubuklardan birini bulamadı.
      Rüzgâr’ın davranışı hangi değeri anlatır?|Yardımlaşma|Tutumluluk;Sabır;Temizlik|Yedek çubuğunu ihtiyacı olan arkadaşına verdi.
      Asel aşağıdakilerden hangisini aramadı?|Okul bahçesini|Çantasını;Dolabını;Müzik odasını|Metinde bahçeyi aradığı söylenmiyor.
      Asel çubuğu geri götürerek nasıl davrandı?|Sorumlu|Kırıcı;Kararsız;Sabırsız|Ödünç alınan eşyayı geri vermek sorumluluktur.`),
  ],

  /* konunun özelliğine göre üslup (T.K.3.1.a) */
  'tr3-t7-uslup': [
    ...sec(`
      “Kapıyı kapat!” sözünün nazik söylenişi hangisidir?|Kapıyı kapatabilir misin, lütfen?|Kapı neden hâlâ açık?;Kapıyı kapatsana artık!;Kapıyı hemen kapatmanı bekliyorum!|“Lütfen” demek ve rica etmek isteği nazikleştirir.
      “Sıra bende, çekil!” yerine ne söylenebilir?|Sıra bende sanırım, geçebilir miyim?|Çekilmezsen seni öğretmene söylerim!;Sen hep sıraya giriyorsun!;Geç kaldım, önümden kalk!|Hakkımızı nazik bir dille de söyleyebiliriz.
      Müdürle konuşan bir öğrencinin hangi sözü üsluba uygun değildir?|Hey, bana baksana!|Günaydın, öğretmenim.;Bir konuda bilgi alabilir miyim?;Zaman ayırdığınız için teşekkür ederim.|Bir büyüğe “hey” diye seslenmek saygılı olmaz.
      Kütüphanede arkadaşına bir şey sormak isteyen Can nasıl konuşmalıdır?|Kısa ve alçak sesle|Bağırarak;Şarkı söyler gibi;Çok uzun ve yüksek sesle|Ses tonumuzu bulunduğumuz yere göre ayarlarız.
      Bahar, üzgün arkadaşının yanına gitti. Hangi sözle başlaması uygundur?|Seni üzgün gördüm, anlatmak ister misin?|Yine ne oldu sana?;Bunda bu kadar üzülecek ne var, anlamadım.;Ağlamayı bırak da oynayalım.|Anlayışlı bir üslup karşımızdakini rahatlatır.
      “Sayın veliler, törenimize hoş geldiniz.” sözü nerede söylenir?|Okuldaki bir törende|Arkadaşla oyun oynarken;Kardeşle kahvaltıda;Teneffüste sohbet ederken|“Sayın” sözü resmî konuşmalarda kullanılır.
      Konuşma üslubumuz en çok neyi etkiler?|Karşımızdakiyle ilişkimizi|Boyumuzun uzunluğunu;Havanın sıcaklığını;Defterimizin sayfa sayısını|Nazik ya da kırıcı konuşmak ilişkimizi değiştirir.
      Tuna, oyunda yenilen arkadaşına ne derse onu kırmaz?|Güzel oynadın, tekrar deneyelim mi?|Zaten hiç kazanamazsın!;Bu oyun sana göre değil, başkasını oyna.;Ben senden çok iyiyim.|Destekleyen sözler arkadaşlığı güçlendirir.
      Komşusu Defne’ye kitap verdi. Defne sayfayı yanlışlıkla yırttı. Ne demelidir?|Çok üzgünüm, sayfası yırtıldı, onaracağım.|Kitabın zaten eskiymiş.;Bana daha sağlam kitap ver.;Ben yapmadım, sayfa kendi kendine yırtıldı.|Hatayı kabul edip çözüm önermek uygun üsluptur.`),
    ...dy(`
      +Aynı isteği arkadaşımıza ve müdürümüze farklı üslupla söyleyebiliriz.|Üslup, konuştuğumuz kişiye ve duruma göre değişir.
      -Nazik sözler kullanınca ses tonumuzun önemi kalmaz.|Sert bir ses tonu nazik sözü bile kırıcı yapabilir.
      +“Sözünü kesmek istemem ama bir sorum var.” nazik bir söz alma biçimidir.|Söz alırken karşımızdakine saygı gösteririz.`),
    ...sira(`
      Misafirle yapılan nazik konuşmayı sırala.|Hoş geldiniz, buyurun. > Ne içmek istersiniz? > Afiyet olsun. > Güle güle, yine bekleriz.|Karşılama sözü başta, uğurlama sözü sonda söylenir.|teapot
      Komşudan yardım isteme konuşmasını sırala.|İyi günler, rahatsız ettim. > Merdiveninizi alabilir miyim? > Teşekkür ederim. > Merdiveni getirdim, sağ olun.|Önce selam verir, sonra rica eder, ardından teşekkür ederiz.`),
  ],

  /* bağlama uygun sözcük (T.Y.3.3.b) */
  'tr3-t7-uygun-sozcuk': [
    ...sec(`
      Hangisi uygun? “Postacı, mektupları mahalleye her sabah ___.”|dağıtır|dokur;eker;pişirir|Mektup dağıtılır.
      Hangisi uygun? “Müzedeki eserlere zarar vermemek için ___ dolaştık.”|dikkatle|gürültüyle;telaşla;dikkatsizce|Eserleri korumak için dikkatli olmalıyız.
      Hangisi uygun? “Halay çekerken davulun ___ ayak uydurduk.”|ritmine|rengine;kokusuna;tadına|Oyunda adımlar ritme uyar.
      “Bahçeye üç fidan ektik.” cümlesinde “ektik” yerine hangisi gelmelidir?|diktik|biçtik;ördük;serdik|Tohum ekilir, fidan dikilir.
      “Ninem bana masal söyledi.” cümlesinde “söyledi” yerine hangisi daha uygundur?|anlattı|çaldı;oynadı;okşadı|Masal anlatılır, türkü söylenir.
      “Duvardaki saati yere serdim.” cümlesinde “serdim” yerine hangisi gelmelidir?|koydum|ördüm;döktüm;içtim|Kilim ya da örtü serilir, saat konur.
      Hangi cümlede “misafirperver” sözcüğü yerinde kullanılmıştır?|Misafirperver köylüler bize çay ikram etti.|Misafirperver taşlar çok ağırdı.;Yıkanınca çantamın rengi misafirperver oldu.;Yağmur misafirperver yağıyordu.|Misafirperver, konuğunu iyi ağırlayan kişidir.
      Hangi cümlede “kutlamak” sözcüğü yanlış kullanılmıştır?|Hasta arkadaşımın öksürüğünü kutladım.|Bayramda komşumuzu kutladım.;Satranç yarışını kazanan Ece’yi kutladım.;Ablamın doğum gününü kutladım.|Kutlama sevinçli olaylar için yapılır.
      “Bando” sözcüğünün yanına hangi söz yakışır?|marş çaldı|kilim dokudu;mektup yazdı;fidan suladı|Bando, törenlerde marş çalan topluluktur.
      “Ninem yünü ___, sonra onunla kilim ___.” Boşluklara sırayla ne gelir?|eğirdi, dokudu|dokudu, eğirdi;pişirdi, okudu;suladı, dikti|Yün önce eğrilip ip yapılır, sonra ip dokunur.
      “Çayı yedik, böreği içtik.” cümlesi nasıl düzelir?|Çayı içtik, böreği yedik.|Çayı ektik, böreği biçtik.;Çayı yedik, böreği yedik.;Çayı içtik, böreği içtik.|Çay içilir, börek yenir.
      “Yıllardır görmediğim komşumu görünce ona ___ sarıldım.” Hangi sözcük özlemi anlatır?|hasretle|isteksizce;kızgınlıkla;şüpheyle|Hasret, özlem demektir.`),
    ...dy(`
      -“Topu serbest bırakınca yukarı düştü.” cümlesindeki sözcükler anlamına uygundur.|Düşmek aşağıya doğrudur, “yukarı düşmek” denmez.
      +“Törende bayrağımız dalgalanıyordu.” cümlesinde “dalgalanıyordu” yerinde kullanılmıştır.|Rüzgârda hareket eden bayrak için dalgalanmak denir.`),
  ],

  /* atasözünü bağlama uygun kullanma (T.K.3.3.d) */
  'tr3-t7-atasozu': [
    ...sec(`
      “Emek olmadan yemek olmaz.” atasözü neyin önemini anlatır?|Çalışmanın|Uyumanın;Beklemenin;Yarışmanın|Bir şeye ulaşmak için çalışmak, emek vermek gerekir.
      Elif yalnız harçlığı kadar harcıyor, borca girmiyor. Hangi atasözüne uyuyor?|Ayağını yorganına göre uzat.|Birlikten kuvvet doğar.;Komşu komşunun külüne muhtaçtır.;Ağaç yaşken eğilir.|Harcamalarımızı elimizdeki paraya göre yapmalıyız.
      “Bir elin nesi var, …” atasözü hangi sözle tamamlanır?|iki elin sesi var|yarına bırakma;gelir başına;külüne muhtaçtır|Birlikte yapılan iş daha kolay ve çabuk biter.
      Mert, düşen komşusuna güldü, sonra kendisi de kaydı. Ona hangi atasözü söylenir?|Gülme komşuna, gelir başına.|Komşu komşunun külüne muhtaçtır.;Birlikten kuvvet doğar.;Emek olmadan yemek olmaz.|Başkasının başına gelen bizim de başımıza gelebilir.
      Tuzu biten Selma Teyze komşusundan bir tutam tuz aldı. Hangi atasözü uygundur?|Komşu komşunun külüne muhtaçtır.|Ağaç yaşken eğilir.;Bugünün işini yarına bırakma.;Vakit nakittir.|Komşular küçük ihtiyaçlarda birbirine destek olur.
      Komşusuna sinirlenip bağıran Orhan sonra pişman oldu. Hangi atasözü uygundur?|Öfkeyle kalkan zararla oturur.|Damlaya damlaya göl olur.;Vakit nakittir.;Üzüm üzüme baka baka kararır.|Öfkeyle davranan kişi sonunda zarar görür.
      “Bakarsan bağ olur, …” atasözünün devamı hangisidir?|bakmazsan dağ olur|komşun mutlu olur;üzümler kararır;iki elin sesi var|Bakılan yer güzelleşir, bakılmayan yer yabanileşir.
      Hangi durumda “Birlikten kuvvet doğar.” denebilir?|Apartmanca kütüphane kurulunca|Bir çocuk tek başına uyuyunca;Kapı zili bozulunca;Komşu tatile çıkınca|Bu atasözü ortak çalışmayla güçlenmeyi anlatır.
      “Komşu komşunun külüne muhtaçtır.” sözündeki “muhtaç” ne demektir?|İhtiyacı olan|Kızgın olan;Uzakta yaşayan;Çok konuşan|Muhtaç, bir şeye gereksinim duyan demektir.
      Lina kitap seven arkadaşlarıyla gezip okumayı sevdi. Hangi atasözü uygundur?|Üzüm üzüme baka baka kararır.|Gülme komşuna, gelir başına.;Ak akçe kara gün içindir.;Öfkeyle kalkan zararla oturur.|İnsan, birlikte olduğu kişilere benzemeye başlar.
      Hangisi bir atasözü değildir?|Komşumuz dün bize geldi.|Ağaç yaşken eğilir.;İşleyen demir ışıldar.;Emek olmadan yemek olmaz.|Atasözleri kalıplaşmış, öğüt veren sözlerdir.
      Ortak bahçeyi her hafta sulayan komşular güzel bir bahçeye kavuştu. Bu neyi gösterir?|Emek verilen yer güzelleşir|Öfke zarar getirir;Bahçeler kendiliğinden büyür;Küçükken öğrenmek kolaydır|“Bakarsan bağ olur” sözü de bunu anlatır.`),
    ...dy(`
      +Atasözlerinin ilk söyleyeni bilinmez, bize atalarımızdan kalmıştır.|Atasözleri kuşaktan kuşağa aktarılmıştır.
      -“Gülme komşuna, gelir başına.” sözü komşumuzla şakalaşmayı yasaklar.|Bu söz, zor durumdaki kişiyle alay etmemeyi öğütler.`),
  ],

  /* benzetme (T.K.3.2.ı) */
  'tr3-t7-benzetme': [
    ...sec(`
      “Ninemin elleri pamuk gibi yumuşaktı.” Eller hangi yönüyle pamuğa benzetilmiş?|Yumuşaklığıyla|Beyaz rengiyle;Çıkardığı sesle;Tadıyla|Cümlede “yumuşaktı” denerek ortak özellik söylenmiş.
      “Dedem çınar gibi dimdik duruyordu.” Dede hangi yönüyle çınara benzetilmiş?|Dik duruşuyla|Yapraklarıyla;Gölgesiyle;Kökleriyle|“Dimdik” sözcüğü benzer yönü gösterir.
      “Bayrak yerindeki kalabalık deniz gibi dalgalanıyordu.” Deniz ile kalabalığın ortak yönü ne?|Hareketli olmaları|Tuzlu olmaları;Mavi olmaları;Soğuk olmaları|Dalgalanmak, ikisinin de hareketini anlatır.
      “Kilim çiçek bahçesi ___ renkliydi.” Benzetme için boşluğa ne gelir?|gibi|için;ama;çünkü|“Gibi” sözcüğü iki varlık arasında benzerlik kurar.
      “Müzenin salonu futbol sahası ___ büyüktü.” Boşluğa hangisi gelir?|kadar|veya;çünkü;ama|“Kadar” sözcüğüyle de benzetme yapılabilir.
      Çok hızlı koşan Emir için hangi benzetme uygundur?|Rüzgâr gibi koşuyor.|Kaplumbağa gibi koşuyor.;Taş gibi koşuyor.;Kütük gibi koşuyor.|Rüzgâr hızı anlatmak için kullanılır.
      Hangi benzetme sessizliği anlatır?|Salon kar yağan bir gece gibiydi.|Salon arı kovanı gibiydi.;Salon kalabalık bir pazar yeri gibiydi.;Salon davul gibi gümlüyordu.|Kar yağarken çevre çok sessiz olur.
      Hangi cümlede benzetme yapılmamıştır?|Davulun sesini uzaktan duyduk.|Davul gök gibi gürledi.;Halay sırası zincir gibi uzadı.;Boyalar inci gibi parladı.|Bu cümlede davul başka bir varlığa benzetilmemiş.
      “Telgraf” için kurulan hangi cümle benzetmedir?|Telgraf, telleri aşan bir kuş gibiydi.|Telgraf müzede sergileniyor.;Eskiden telgrafla uzaklara haber gönderilirdi.;Telgraf çok eskidir.|Telgraf, haberi hızla götürdüğü için kuşa benzetilmiş.
      “Pul, zarfın süslü ___.” Boşluğa hangisi gelirse benzetme olur?|rozeti gibidir|üstüne yapıştırılır;fiyatını gösterir;postanede satılır|Zarfın üstündeki pul rozete benzetilmiş olur.
      “Komşumuz melek gibi bir insandır.” sözü komşu için neyi anlatır?|Çok iyi kalpli olduğunu|Uçabildiğini;Çok uzun olduğunu;Bizden çok uzakta oturduğunu|Benzetme, kişinin iyiliğini güçlü biçimde anlatır.
      Konuşurken neden benzetme yaparız?|Anlatımı canlandırmak için|Cümleyi yarım bırakmak için;Noktayı kaldırmak için;Konuyu değiştirmek için|Benzetme, anlattığımızı zihinde canlandırmayı kolaylaştırır.`),
    ...dy(`
      +“Bayraklar gelincik tarlası gibi kırmızıydı.” cümlesinde renk benzerliği vardır.|Bayraklar kırmızı rengiyle gelincik tarlasına benzetilmiş.
      -“Bayram için yeni ayakkabı aldık.” cümlesinde benzetme vardır.|Bu cümle yalnızca ne yapıldığını bildirir.
      -Benzetmede iki varlığın hiçbir ortak yönü olmaz.|Benzetme ortak bir özelliğe dayanır.`),
  ],

  /* olay sırası (T.O.3.2.ç) */
  'tr3-t7-sirala': [
    ...sira(`
      Ebru yapımını sırala.|Tekneye özel suyu doldur > Boyaları suya serp > İnce çubukla desen ver > Kâğıdı suya yatır > Desenli kâğıdı kaldır|Desen önce suda oluşur, sonra kâğıda geçer.|paint
      Saklambaç oyununu sırala.|Ebeyi sayışmayla seçin > Ebe gözünü yumup saysın > Ebe aramaya çıksın > Ebe bulduğunu sobelesin|Ebe önce sayar, sonra arkadaşlarını arar.|eyes
      Kilim dokumayı sırala.|Yünü eğirip ip yap > İpleri boya > İpleri tezgâha ger > Deseni doku > Kilimi tezgâhtan çıkar|İp hazırlanmadan dokuma başlamaz.
      Müze gezisini sırala.|Giriş bileti alındı > Görevli kuralları anlattı > Bölümler tek tek gezildi > Çıkışta defter imzalandı|Kurallar gezi başlamadan öğrenilir.|classical
      Şiir okuyan Erva’nın tören gününü sırala.|Şiirini son kez çalıştı > Adı okununca sahneye çıktı > Şiirini okudu > Alkışları selamladı|Alkış, şiir okunduktan sonra gelir.|microphone
      Bozulan komşuluğun düzelişini sırala.|Top komşunun camına çarptı > Kaan kapıyı çaldı > Kaan özür diledi > Komşusu onu bağışladı|Bağışlama, özür dilendikten sonra oldu.|ball
      Körebe oyununu sırala.|Bir ebe seçilir > Ebenin gözleri bağlanır > Ebe birini yakalar > Yakalanan kişi yeni ebe olur|Yakalanan oyuncu bir sonraki ebedir.
      Aile albümünün hikâyesini sırala.|Eski fotoğraflar bulundu > Kimlerin olduğu soruldu > Altlarına adlar yazıldı > Albüm akrabalara gösterildi|Adlar, kişiler öğrenildikten sonra yazılır.|camera`),
    ...sec(`
      Bando yürüdü, konuşmalar yapıldı, en son halay çekildi. Halaydan hemen önce ne oldu?|Konuşmalar yapıldı|Bando yürüdü;Tören bitti;Gökyüzüne balonlar uçtu|Olaylar bando, konuşma, halay sırasıyla anlatılmış.
      Zil çaldı, kapıyı açtım, yeni komşumuz elinde tabakla gülümsüyordu. İlk olay hangisidir?|Zilin çalması|Kapının açılması;Komşunun gülümsemesi;Tabağın alınması|Kapı, zil çalınca açılmıştır.
      Ece teyzesine mektup yazdı. Zarfa koydu, pulunu yapıştırdı. Bundan sonra ne yapması beklenir?|Mektubu postaya vermesi|Mektubu yazmaya başlaması;Zarfı seçmesi;Kâğıt araması|Hazır olan mektup postaya verilir.
      Hangi olay bir dokuma sergisinden önce olmuştur?|Kilimlerin dokunması|Ziyaretçilerin kilimlere bakması;Sergi salonunun kapanması;Deftere görüş yazılması|Sergilenecek kilimler önceden dokunur.
      “Önce prova yaptık, ardından sahneye çıktık.” cümlesinde sırayı hangi sözcükler gösterir?|Önce, ardından|Prova, sahne;Yaptık, çıktık;Sahneye, prova|“Önce” ve “ardından” olayların sırasını bildirir.
      Sıralamadaki hata nedir? “Ebe seçildi, oyun bitti, ebe saymaya başladı.”|Oyunun bitişi en sonda olmalı|Ebe oyun bittikten sonra seçilmeli;Sayma en başta olmalı;Ebe hiç seçilmemeli|Oyun ancak oynandıktan sonra biter.
      Bayram sabahı evdekiler bayramlaştı, sonra komşulara gidildi. Akşam eve dönüldü. En son ne oldu?|Eve dönüldü|Komşulara gidildi;Evde bayramlaşıldı;Bayramlıklar alındı|Akşam olan olay en sondadır.`),
  ],

  /* anlamlı ve kurallı cümle (T.K.3.3.g) */
  'tr3-t7-cumle': [
    ...cumle(`
      Postacı kapımızın zilini çaldı.
      Dedem çocukluğunun oyunlarını anlattı.
`),
    ...sec(`
      Hangisi anlamlı ve kurallı bir cümledir?|Bayramda büyüklerimizi ziyaret ettik.|Bayramda ziyaret büyüklerimizi.;Ettik büyüklerimizi bayramda ziyaret.;Büyüklerimizi bayramda ettik.|İş bildiren söz sonda, sözcükler anlamlı sıradadır.
      “türkü, dedem, her akşam, söyler” sözleriyle hangi cümle kurulur?|Dedem her akşam türkü söyler.|Türkü her akşam dedem söyler.;Söyler türkü akşam dedem her.;Her dedem türkü akşam söyler.|Sözler anlamlı bir sırayla dizilmelidir.
      “Müzedeki eski mektupları …” cümlesini hangisi tamamlar?|merakla inceledik.|eski ve sarı;çok güzel müzede;sabah erken vakitte|Cümlede ne yapıldığını bildiren söz eksiktir.
      Hangi sözcük fazladan yazılmış? “Annem kilimi balkona limon serdi.”|limon|kilimi;balkona;serdi|“Limon” çıkarılınca cümle anlamlı olur.
      Hangisi bitmemiş bir cümledir?|Halay çeken çocukların neşeli|Halay çok neşeliydi.;Çocuklar halay çekti.;Davul çalmaya başladı.|Bu söz, neyin anlatıldığını tamamlamıyor.
      “Yarın müzeyi gezdik.” cümlesindeki hata nasıl düzelir?|Yarın müzeyi gezeceğiz.|Dün müzeyi gezeceğiz.;Yarın müzeyi gezmiştik.;Yarın müzede gezdik.|“Yarın” gelecek zamanı bildirir, “gezeceğiz” ile uyuşur.
      “Biz bayram şiirini ezberledi.” Cümle “Biz” diye başlayacaksa doğrusu hangisidir?|Biz bayram şiirini ezberledik.|Biz bayram şiirini ezberledim.;Biz bayram şiirini ezberlediniz.;Biz bayram şiirini ezberledin.|“Biz” ile başlayan cümle “ezberledik” diye biter.
      “Çok yoruldum ___ halayı bırakmadım.” Cümleyi hangi sözcük bağlar?|ama|çünkü;ya da;ile|“Ama”, beklenenin tersini söyleyen iki sözü bağlar.
      “Davul çaldı. Zurna çaldı.” cümleleri tek cümlede nasıl söylenir?|Davul ve zurna çaldı.|Davul zurna ya çaldı.;Davul ama zurna çünkü.;Çaldı davul çaldı ve.|“Ve” sözcüğü iki çalgıyı birleştirir.`),
    ...sec(`
      “Horon oynayan çocuk kimdi?” sorusunun kurallı yanıtı hangisidir?|Horon oynayan çocuk Baran’dı.|Baran’dı kim horon.;Horon çocuk oynayan Baran.;Oynayan Baran horonu çocuk.|Yanıt da anlamlı ve kurallı bir cümle olmalıdır.
      Ömer “Ben kilimi çok beğendi.” dedi. Doğrusu hangisidir?|Ben kilimi çok beğendim.|Ben kilimi çok beğendin.;Biz kilimi çok beğendim.;Ben kilimi çok beğendik.|“Ben” ile başlayan cümle “beğendim” diye biter.`),
    ...dy(`
      -“Sergiyi gezdikten sonra evden sergiye çıktık.” cümlesi anlamca doğrudur.|Sergiye gitmek için önce evden çıkılır, sıra yanlıştır.
      +“Kapıyı açtım, çünkü zil çaldı.” cümlesi anlamlıdır.|Zilin çalması, kapıyı açmanın nedenidir.`),
  ],

  /* bilgileri karşılaştırma, doğru/yanlış (T.O.3.2.g) */
  'tr3-t7-dogru-yanlis': [
    ...sec(`
      “Selim bugün taşındı. Selim beş yıldır bu binada oturuyor.” Çelişki nerede?|Binada oturma süresinde|Selim’in adında;Binanın kaç katlı olduğunda;Günün havasında|Bugün taşınan kişi orada beş yıldır oturuyor olamaz.
      İstiklâl Marşı okunurken hangi davranış yanlıştır?|Yanımızdakiyle konuşmak|Dik durmak;Sessiz olmak;Saygıyla ayakta beklemek|Millî marşımıza saygımızı dik ve sessiz durarak gösteririz.
      “Dün müzede üç saat kaldık, müzeye hiç gitmedik.” sözündeki sorun nedir?|İki bilgi birbirine uymuyor|Cümle çok kısa;Müzenin rengi söylenmemiş;Saat yanlış yazılmış|Müzeye gitmeyen kişi orada üç saat kalamaz.
      Gelenekle ilgili hangi bilgi yanlıştır?|Gelenekler her gün değişir.|Kuşaktan kuşağa aktarılır.;Bayramlaşmak bir gelenektir.;Toplumu birbirine bağlar.|Gelenekler uzun yıllar boyunca yaşatılır.
      Bora “Müzedeki eserlere dokunabiliriz.” dedi. Ona ne söylersin?|Yanlış, eserler zarar görebilir.|Doğru, eserler bizim olur.;Doğru, müzede kural yoktur.;Yanlış, müzede eser bulunmaz.|Müzedeki eserleri korumak için onlara dokunmayız.
      Hangisi Türk bayrağı için doğrudur?|Kırmızı zeminde ay ve yıldız vardır.|Mavi zeminde bir güneş vardır.;Beyaz zeminde iki yıldız vardır.;Kırmızı zeminde üç tane yıldız vardır.|Bayrağımızda beyaz ay ve yıldız bulunur.
      “Seksek oynamak için tablet gerekir.” bilgisi nasıl düzeltilir?|Seksek için bir taş ve çizgi yeter.|Seksek için bilgisayar gerekir.;Seksek için iki tablet gerekir.;Seksek yalnızca denizde oynanır.|Seksek ekransız, bahçede oynanan bir oyundur.
      “Dört bölümlü müzede pul bölümü de var.” Buna göre hangisi kesin doğrudur?|Pul dışında üç bölüm vardır.|Müzede yalnızca pul vardır.;Pul bölümü en büyüktür.;Müzenin iki bölümü vardır.|Dört bölümün biri pulsa geriye üç bölüm kalır.
      23 Nisan için hangi bilgi yanlıştır?|Yalnızca öğretmenler kutlar.|Atatürk’ün çocuklara armağanıdır.;Okullarda gösteriler yapılır.;Ulusal egemenlik bayramıdır.|23 Nisan’ı bütün ülke, en çok da çocuklar kutlar.
      Metinde “Halayı on çocuk oynadı.” yazıyor. Metne göre hangisi yanlıştır?|Halayda beş çocuk vardı.|Halayda on çocuk vardı.;Halayı çocuklar oynadı.;Halay birlikte oynandı.|Metindeki sayı ondur, beş değildir.
      “Ninem kilimi üç haftada dokudu.” bilgisine hangi söz uymaz?|Kilim bir günde bitti.|Kilimi ninem dokudu.;Kilim üç haftada bitti.;Dokuma haftalarca sürdü.|Üç hafta süren iş bir günde bitmiş olamaz.
      Sayışma hakkında hangisi doğrudur?|Oyun başlamadan söylenir.|Yemek tarifinde yazılır.;Oyun bitince okunur.;Mektubun sonuna eklenir.|Sayışma ile oyundan önce ebe seçilir.
      “Mehmet Âkif Ersoy, ödül parasını bağışladı.” Bu bilgi onun hangi yönünü gösterir?|Yardımseverliğini|Unutkanlığını;Meraklılığını;Sabırsızlığını|Bağış yapmak yardımseverlik göstergesidir.`),
  ],

  /* noktalama (T.Y.3.3.g) */
  'tr3-t7-hangi-isaret': sec(`
    “Müzede dört bölüm var( ) posta, telgraf, telefon ve pul.” Ayraca ne gelir?|İki nokta (:)|Nokta (.);Soru işareti (?);Ünlem işareti (!)|Sayılacak örneklerden önce iki nokta konur.
    “Seksek( ) saklambaç ve körebe oynadık.” Ayraca hangi işaret gelir?|Virgül (,)|Nokta (.);İki nokta (:);Ünlem işareti (!)|Sıralanan eş görevli sözcükler virgülle ayrılır.
    Karşılıklı konuşmada satır başına hangi işaret konur?|Konuşma çizgisi|Virgül;Kesme işareti;Üç nokta|Konuşan kişinin sözü konuşma çizgisiyle başlar.
    Ninem ( )Desenlerin dili vardır.( ) dedi. Ayraçlara hangi işaret gelir?|Tırnak işareti (“ ”)|Yay ayraç;Virgül (,);Kesme işareti (’)|Başkasından aktarılan söz tırnak içine alınır.
    “Çantamda kilim, heybe, oya( )” Örnekler sürüp gidiyorsa sona ne konur?|Üç nokta (…)|Kesme işareti (’);İki nokta (:);Virgül (,)|Üç nokta, sözün sürdüğünü gösterir.
    “Eyvah, vazo düşüyor( )” cümlesinin sonuna hangi işaret gelir?|Ünlem işareti (!)|Virgül (,);Soru işareti (?);İki nokta (:)|Telaş ve korku ünlem işaretiyle gösterilir.
    Hangi cümlenin sonuna soru işareti konmalıdır?|Bu kilimi kim dokudu|Kimin dokuduğunu biliyorum;Kilimi ninem dokudu;Kilime dikkat et|“Kim” sözcüğüyle soru sorulmuştur.
    “Ebe (oyunun ilk oyuncusu) saymaya başladı.” Açıklama hangi işaretin içindedir?|Yay ayraç|Tırnak işareti;Kesme işareti;Konuşma çizgisi|Ek açıklamalar yay ayraç içine yazılabilir.
    Hangi cümlede noktalama yanlıştır?|Halay ne zaman başlayacak.|Halay birazdan başlayacak.;Halay çok güzeldi!;Halayı kim başlattı?|Bu cümle soru sorduğu için soru işaretiyle bitmelidir.`),

  /* büyük harf (T.Y.3.3.f) */
  'tr3-t7-dogru-yazim': [
    ...yazim(`
      Postacı mektubu Zehra’ya verdi.
      Bu türküyü kim söylüyor?`),
    ...sec(`
      “Yazın halam ile konya’ya gittik.” Hangi sözcük büyük harfle başlamalıdır?|konya’ya|halam;ile;gittik|Şehir adları özel isimdir, büyük harfle başlar.
      “dedem bağlama çalar.” cümlesindeki yanlış nedir?|Cümlenin ilk harfi küçük yazılmış|“Bağlama” büyük yazılmalı;Sonuna soru işareti gelmeli;“Çalar” büyük harfle başlamalı|Her cümle büyük harfle başlar.
      Şiir yazan Ada, her dizeye nasıl başlamalıdır?|Büyük harfle|Virgülle;Küçük harfle;Kesme işaretiyle|Dize başındaki sözcükler büyük harfle başlar.
      Hangisi her zaman büyük harfle başlar?|Türkiye|kilim;müze;komşu|Ülke adları özel isimdir.
      Kurum adı hangisinde doğru yazılmıştır?|Türk Dil Kurumu|Türk dil kurumu;türk Dil Kurumu;Türk Dil kurumu|Kurum adlarında her sözcük büyük harfle başlar.
      Bayram adı hangisinde doğru yazılmıştır?|Cumhuriyet Bayramı|cumhuriyet bayramı;Cumhuriyet bayramı;cumhuriyet Bayramı|Millî bayram adlarının sözcükleri büyük harfle başlar.
      “Bu Kilim çok eski.” cümlesinde hangi sözcük küçük harfle başlamalıdır?|Kilim|Bu;Çok;Eski|“Kilim” özel isim değildir, cümle içinde küçük yazılır.
      “ali ile ela, bursa’da oturuyor.” cümlesinde kaç sözcük büyük harfle başlamalıydı?|Üç|Bir;İki;Beş|Ali, Ela ve Bursa büyük harfle başlar.
      Komşumuzun adı hangisinde doğru yazılmış?|Selin Kaya|selin Kaya;Selin kaya;selin kaya|Ad da soyad da büyük harfle başlar.`),
    ...dy(`
      +Köyümüzün kedisi Boncuk’un adı büyük harfle başlar.|Hayvanlara verilen adlar da özel isimdir.`),
  ],

  /* kesme işareti (T.Y.3.3.g) */
  'tr3-t7-kesme-sayi': [
    ...kesme(`
      Törende şiiri|Erdem|den|dinledik.
      Halay ekibi|İzmir|den|geldi.`),
    ...sec(`
      Hangi sözcükte kesme işareti eksiktir?|Atatürkün|komşumuzun;müzenin;bayramın|Kişi adına gelen ek kesmeyle ayrılır: Atatürk’ün.
      “Prova saat 3( ) bitti.” Sayıya gelen ek hangisidir?|’te|’de;’da;’ta|Üç, “üçte” diye okunur: 3’te.
      “Tören saat 9( ) başlayacak.” Boşluğa hangisi gelir?|’da|’de;’te;’ta|Dokuz, “dokuzda” diye okunur: 9’da.
      “Yarışmaya 40’dan fazla çocuk katıldı.” Sayının yazımı nasıl düzelir?|40’tan|40tan;40 tan;4’0tan|Kırk, “kırktan” diye okunur.
      Hangi cümlede bütün kesme işaretleri doğrudur?|Deniz’in kilimi Kars’tan geldi.|Deniz’in kilim’i Karstan geldi.;Denizin kilimi Kars’tan geldi.;Deniz’in kilimi Karstan geldi.|Kesme yalnızca özel adlara gelen ekleri ayırır.
      Mert “Müze’ye gittik.” yazdı. Hatası nedir?|Özel ad olmayan sözcüğe kesme koymuş|Cümleyi nokta ile bitirmiş;Cümleye büyük harfle başlamış;Kesmeyi yanlış harften sonra koymuş|“Müze” burada özel ad değildir: Müzeye gittik.
      “Müze 1990’da açıldı.” cümlesinde kesme işareti neyi ayırmıştır?|Sayıya gelen eki|İki ayrı cümleyi;Gün ile ayın adını;Sıralanan sözcükleri|“-da” eki, 1990 sayısından kesme işaretiyle ayrılır.`),
    ...dy(`
      -“Kilim’ler çok renkli.” cümlesinde kesme işareti doğru kullanılmıştır.|Kilim özel ad değildir, eki bitişik yazılır.
      +“Saat 5’te buluşalım.” cümlesinde sayıya gelen ek doğru yazılmıştır.|Beş, “beşte” diye okunur: 5’te.`),
  ],

  /* olayların sonrasını tahmin (T.D.3.2.c) */
  'tr3-t7-dinle-komsu': [
    ...dinle('Yanlış Kapıdaki Paket|package|Ada’nın kapısının önünde büyük bir paket duruyordu. Ada paketin üstündeki adı okudu. Paket, üst kattaki Hikmet Amca’ya gelmişti. Ada annesine haber verdi. Paket ağırdı, birlikte asansöre taşıdılar. Hikmet Amca o sırada merdivende telefonla konuşuyor, “Hediyem hâlâ gelmedi.” diyordu.', `
      Paket aslında kime gelmişti?|Hikmet Amca’ya|Ada’ya;Ada’nın annesine;Postacıya|Paketin üstünde onun adı yazıyordu.
      Bundan sonra ne olması beklenir?|Paketi Hikmet Amca’ya verirler|Paketi açıp kullanırlar;Paketi çöpe atarlar;Paketi yeniden kapıya koyarlar|Ada ile annesi paketi sahibine götürüyor.
      Paketi görünce Hikmet Amca büyük olasılıkla ne hisseder?|Sevinir|Öfkelenir;Korkar;Sıkılır|Hediyesinin gelmesini bekliyordu.
      Ada, paketin kime ait olduğunu nasıl anladı?|Üstündeki adı okuyarak|Paketi açarak;Komşulara tek tek sorarak;Postacıyı arayarak|Paketin üstünde sahibinin adı vardı.
      Ada pakete hiç bakmasaydı ne olabilirdi?|Hikmet Amca daha çok beklerdi|Paket kendiliğinden giderdi;Asansör bozulurdu;Hikmet Amca taşınırdı|Paket yanlış kapıda kalmaya devam ederdi.`),
    ...dinle('Balkondaki Fesleğen|plantpot|Nehir’in komşusu Sevgi Teyze bir haftalığına köyüne gitti. Giderken fesleğenlerini Nehir’e emanet etti. Nehir ilk iki gün onları suladı. Üçüncü gün oyuna dalıp unuttu. Dördüncü gün yaprakların boynu bükülmüştü. Nehir hemen su verdi ve telefonuna her sabah için bir hatırlatma kurdu.', `
      Sevgi Teyze bitkilerini neden Nehir’e bıraktı?|Köyüne gideceği için|Bitkileri sevmediği için;Balkonu olmadığı için;Yeni bitki aldığı için|Bir hafta evde olmayacaktı.
      Hatırlatma kurduktan sonra ne olması beklenir?|Nehir sulamayı unutmaz|Nehir bitkileri atar;Sevgi Teyze geri dönmez;Fesleğenler hiç sulanmaz|Hatırlatma, görevini aksatmamasını sağlar.
      Yaprakların boynu neden bükülmüştü?|Susuz kaldıkları için|Çok sulandıkları için;Kar yağdığı için;Kesildikleri için|Nehir bir gün sulamayı unutmuştu.
      Sevgi Teyze dönünce ne söyleyebilir?|Emanetime iyi baktın, sağ ol.|Bitkilerimi neden kuruttun sen?;Sen kimsin, tanıyamadım.;Neden köyüme geldin?|Bitkilerini sağlıklı bulunca teşekkür etmesi beklenir.
      Nehir hatasını fark edince nasıl davrandı?|Hemen çözüm buldu|Suçu komşusuna attı;Görevi bıraktı;Hatasını sakladı|Bitkileri suladı ve hatırlatma kurdu.`),
    ...dinle('Bayram Öncesi Prova|violin|Alt kattaki Onur, bayram gösterisi için keman çalışıyordu. Akşam geç saatte çalınca üst kattaki bebek uyandı. Bebeğin babası kapıyı çalıp durumu nazikçe anlattı. Onur özür diledi. Sonra eline bir kâğıt aldı ve “Hangi saatlerde çalarsam rahatsız olmazsınız?” diye sordu.', `
      Bebek neden uyandı?|Geç saatte keman çalındığı için|Kapı hızla çarptığı için;Bayram topu atıldığı için;Babası şarkı söylediği için|Keman sesi üst kata ulaştı.
      Onur’un elindeki kâğıda ne yazması beklenir?|Uygun çalışma saatlerini|Marketten alacaklarını sırayla;Bebeğin şarkısını;Kemanın fiyatını|Komşusuna uygun saatleri soruyor.
      Onur bundan sonra nasıl davranır?|Keman çalışmasını gündüz yapar|Gece daha çok çalar;Komşusuyla bir daha hiç konuşmaz;Kemanını bebeğe verir|Komşusunu rahatsız etmemek istiyor.
      Bebeğin babası kızıp bağırsaydı ne olabilirdi?|Aralarında tartışma çıkabilirdi|Keman kendi kendine çalardı;Bebek hemen uyurdu;Bayram erken gelirdi|Kırıcı üslup sorunu büyütebilir.
      Bu olaydan sonra iki komşunun arası nasıl olur?|Anlayışlı ve iyi|Kırgın ve uzak;Kavgalı;İlgisiz|İkisi de birbirine nazik davrandı.`),
  ],

  /* dinleme ortamı (T.D.3.4.a) */
  'tr3-t7-dinleme-ortam': [
    ...sec(`
      Radyo tiyatrosu dinleyeceksin ama perdesi açık pencereden gözüne güneş vuruyor. Ne yaparsın?|Perdeyi biraz çekerim|Sesi tamamen kapatırım;Gözüm yanarak dinlerim;Dinlemekten vazgeçerim|Işık bizi rahatsız etmeyecek biçimde ayarlanır.
      Sınıf çok soğuk olduğu için Ela dinlediğine odaklanamıyor. Sorun hangisidir?|Ortamın sıcaklığı|Metnin uzunluğu;Konunun zorluğu;Sınıfın rengi|Çok soğuk ya da sıcak ortam dikkati dağıtır.
      Emre arkada oturuyor ve öğretmeni duyamıyor. İlk olarak ne yapmalıdır?|Durumu öğretmenine söylemeli|Arkadaşıyla konuşmalı;Sessizce resim yapmaya başlamalı;Anlamış gibi yapmalı|Duyulmayan yer dinleme için uygun değildir, yer değişebilir.
      Hangisi dinleme öncesi yapılacak bir hazırlık değildir?|Dinlerken müzik açmak|Işığı kontrol etmek;Rahat oturmak;Masadaki oyuncağı kaldırmak|İkinci bir ses dinlemeyi zorlaştırır.
      Masal kaydını dinlemek için hangi oturuş uygundur?|Dik ve rahat oturmak|Sandalyede sallanmak;Masanın altına girmek;Sırtını sese dönmek|Rahat oturuş dikkati korumamıza yardım eder.
      Lara, metni oyun parkında dinledi ve çok az şey hatırladı. Bunun nedeni hangisidir?|Çevredeki seslerin dikkatini dağıtması|Parkta ağaç olması;Metnin adının uzun olması;Parkta oyuncakların renkli ve yeni olması|Kalabalık ve sesli yerde odaklanmak zordur.
      Grup olarak bir kayıt dinlenecek. Ses cihazı nereye konmalıdır?|Herkesin duyabileceği yere|Kapının dışına;Dolabın içine;Yalnız bir kişinin yanına|Ses herkese eşit ulaşmalıdır.
      Hangisi dinleyenlerin dikkatini en çok dağıtır?|Sürekli çarpan bir kapı|Duvarda asılı duran harita;Düzenli sıralar;Kapalı dolap|Tekrarlanan ses ve hareket dikkati böler.
      Uygun bir ortamda dinleyen çocuk kendini nasıl hisseder?|Rahat ve ilgili|Gergin ve yorgun;Kızgın ve aceleci;Üşümüş ve bıkkın|Ortam, duygularımızı ve dikkatimizi etkiler.
      Kaydı kulaklıkla dinlerken ses nasıl ayarlanmalıdır?|Anlaşılır ama çok yüksek değil|Olabildiğince yüksek;Hiç duyulmayacak kadar kısık;Sürekli değişen|Çok yüksek ses kulağa zarar verir.
      Mina kontrol listesine “Işık yeterli, sıcaklık iyi, yan sınıf gürültülü.” yazdı. Neyi düzeltmeli?|Sesi|Işığı;Sıcaklığı;Listeyi|Listedeki tek olumsuz durum gürültüdür.`),
    ...dy(`
      +Telefonu sessize almak dinleme ortamına katkı sağlar.|Bildirim sesleri dikkatimizi böler.
      -Dinleme ortamını yalnızca dinleme bitince kontrol ederiz.|Ortam, dinleme başlamadan önce gözden geçirilir.`),
    ...sira(`
      Dinlemeye hazırlanmayı sırala.|Sessiz bir yer seç > Rahat biçimde otur > Kaydı başlat > Dinlediğini kısaca anlat|Ortam hazırlığı kayıt başlamadan yapılır.|headphone`),
  ],

  /* iki metindeki iletileri karşılaştırma (T.O.3.3.ç) */
  'tr3-t7-iki-metin': [
    ...oku('Mektup ve Mesaj|memo|1. metin: Babaannem başka şehirde okuyan kardeşine mektup yazarmış. Zarfa bazen kuru bir çiçek koyarmış. Yanıt gelmesi haftalar sürermiş. Gelen mektupları hâlâ bir kutuda saklıyor. 2. metin: Teyzem başka bir ülkede yaşıyor. Ona tabletten mesaj yazıyoruz. Yanıtı birkaç dakikada geliyor. Bazen fotoğraf da gönderiyor. Eski mesajların çoğu ise silindi.', `
      Mektup ile mesajın ortak yönü nedir?|İkisi de uzaktakiyle haberleştirir|İkisi de zarfla gönderilir;İkisinin yanıtı da haftalar sonra gelir;İkisi de kutuda saklanır|İki metinde de yakınlarla haberleşme anlatılıyor.
      Yanıtın geliş süresi bakımından fark nedir?|Mesajın yanıtı daha çabuk gelir|Mektubun yanıtı dakikalar sürer;İkisinin yanıtı aynı sürede gelir;Mesajın yanıtı hiç gelmez|Mektup haftalar, mesaj dakikalar sürüyor.
      Mektupla çiçek gönderilmesine ikinci metinde ne karşılık gelir?|Fotoğraf gönderilmesi|Tabletin kapanması;Mesajların silinmesi;Teyzenin taşınması|İkisi de yazının yanına eklenen güzel bir paylaşımdır.
      Hangi bilgi yalnızca birinci metinde vardır?|Gelen yazıların kutuda saklanması|Uzaktaki bir akrabaya yazılması;Yanıt beklenmesi;Yakınlarla haberleşilmesi|Mektuplar saklanmış, mesajların çoğu silinmiş.
      İki metinden çıkan ortak ileti hangisidir?|Uzaktaki yakınlarımızı aramalıyız|Eski eşyaları atmalıyız;Tablet kullanmak zordur;Herkes başka bir ülkede yaşamalıdır|Araç değişse de sevdiklerimizi merak ederiz.`),
    ...oku('İki Bayram Sabahı|gift|1. metin: Çınar bayram sabahı köydeydi. Dedesiyle kapı kapı gezip komşuların bayramını kutladı. Her evde ona bir şeker verdiler. 2. metin: Yaren bayramda şehirdeydi. Apartmandaki komşularını asansörde ve bahçede kutladı. Uzaktaki dedesini ise görüntülü aradı. Akşam bahçede ortak sofra kuruldu ve herkes evinden bir yemek getirdi.', `
      İki çocuk bayramda ortak olarak ne yaptı?|Komşularının bayramını kutladı|Köye gitti;Dedesini görüntülü aradı;Ortak sofraya yemek getirdi|İkisi de komşularıyla bayramlaştı.
      İki metnin geçtiği yerler nasıl ayrılır?|Biri köyde, öbürü şehirde geçer|İkisi de köyde geçer;Biri okulda, öbürü evde geçer;İkisi de müzede geçer|Çınar köyde, Yaren şehirdedir.
      Dedeleriyle bayramlaşmaları arasındaki fark nedir?|Yaren dedesiyle ekrandan görüştü|Çınar dedesini hiç görmedi;Yaren dedesiyle kapı kapı gezdi;İkisi de dedesine mektup yazdı|Çınar dedesinin yanında, Yaren ise uzaktaydı.
      Çınar’a verilen şeker ile Yaren’in ortak sofrası neyi gösterir?|İkramı ve paylaşmayı|Yemek yarışmasını;Alışveriş yapmayı;Uzun yolculuğu|İkisinde de komşular ikramda bulunuyor.
      İki metnin ortak iletisi hangisidir?|Bayramlar insanları yakınlaştırır|Bayram yalnızca köyde kutlanır;Şehirde komşuluk olmaz;Şeker yemek zorunludur|Yer değişse de bayram insanları bir araya getiriyor.`),
    ...oku('Eski Halı, Yeni Çanta|backpack|1. metin: Usta Hatice, eskiyen bir halının sökülen iplerini aynı renk yünle onardı. Günlerce çalıştı. Halı yeniden yere serildi. 2. metin: Tasarımcı Eren, onarılamayacak kadar yıpranmış kilimlerin sağlam parçalarını kesti. Bu parçalardan çanta dikti. Çantaların her biri farklı desende oldu.', `
      Hatice ile Eren’in ortak amacı nedir?|Eski dokumaları değerlendirmek|Yeni halı satmak;Çanta yapmayı öğretmek;Dokumaların rengini değiştirmek|İkisi de eskiyen dokumayı çöpe atmadı.
      İkisinin yaptığı iş arasındaki fark hangisidir?|Biri onardı, öbürü başka eşya yaptı|Biri boyadı, öbürü yıkadı;Biri halıyı sattı, öbürü evde sakladı;İkisi de çanta dikti|Halı yine halı kaldı, kilim çantaya dönüştü.
      Eren kilimleri neden onarmadı?|Çok yıpranmış oldukları için|Desenlerini sevmediği için;İpi kalmadığı için;Kilimler yeni olduğu için|Metinde onarılamayacak durumda oldukları yazıyor.
      Halı ile kilimler hangi yönden birbirine benziyordu?|İkisi de eskimişti|İkisi de çantaya dönüşmüştü;İkisi de tek renkti;İkisi de yeni dokunmuştu|İki metinde de eskiyen dokumalar anlatılıyor.
      İki metnin birlikte verdiği ileti hangisidir?|Eskiyen eşya yeniden kullanılabilir|Eski eşya hemen atılmalıdır;Halılar yere serilmemelidir;Çantalar yalnızca kilimden olur|Onarmak da dönüştürmek de eşyayı yaşatır.`),
  ],
}
