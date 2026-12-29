/** 3. SINIF TÜRKÇE · 3. tema (Doğayı Tanıyoruz) ek soruları (sınırlar: docs/meb-kitaplar/analiz/turkce-3.md §3 ve §5; metinler özgündür) */
import type { Gen } from '../generators/helpers'
import { cumle, dinle, dy, oku, sec, sira } from './kit'

export const TR3T3: Record<string, Gen[]> = {
  'tr3-t3-okuma-sincap': [
    ...oku('Yolunu Yitiren Karınca|ant|Küçük karınca Nokta, yuvaya bir ekmek kırıntısı taşıyordu. Birden yağmur bastırdı ve izlediği koku silindi. Nokta kırıntıyı bırakmak istemedi, bir mantarın altına sığındı. Yağmur dinince ince ayak sesleri duydu. Arkadaşları onu aramaya çıkmıştı. Kırıntıyı dört karınca birlikte taşıdı. O akşam yuvada herkes payını aldı.', `
      Nokta yolunu neden kaybetti?|Yağmur kokuyu sildiği için|Hava karardığı için;Aniden uykusu bastırdığı için;Yuva taşındığı için|Karıncalar yollarını kokuyla bulur.
      Nokta yağmurda nereye sığındı?|Mantarın altına|Ağaç kovuğuna;Taşın üstüne;Yuvanın içine|Bir mantarın altına sığındı.
      Kırıntıyı yuvaya kim taşıdı?|Dört karınca birlikte|Nokta, hiç yardım almadan;Yağmur suları;Bir kuş|Arkadaşları Nokta’ya yardım etti.
      Olaylardan en son hangisi oldu?|Kırıntının paylaşılması|Yağmurun dinmesi;Kokunun silinmesi;Arkadaşların gelmesi|O akşam yuvada herkes payını aldı.`),
    ...sec(`
      “Ayı, uzun kış uykusundan önce bol bol yedi.” Ayı neden çok yemiştir?|Kışa hazırlanmak için|Yarış kazanmak için;Yazı karşılamak için;Yuvasını satmak için|Kış uykusunda uzun süre yemek yemez.|bear
      “Havalar soğuduğu için leylekler sıcak ülkelere uçtu.” Bu cümlede sonuç hangisidir?|Leyleklerin uçması|Havaların soğuması;Havaların ısınması;Leyleklerin dönmesi|Neden soğuk hava, sonuç leyleklerin gitmesidir.
      Kirpi, tilkiyi görünce top gibi yuvarlandı. Kirpi ne yapmak istiyordu?|Kendini korumak|Tilkiyle oynamak;Yemek aramak;Uykuya dalmak|Dikenleri dışarıda kalınca ona dokunmak zorlaşır.|hedgehog
      Hangi cümlede anlamı kuvvetlendirilmiş bir renk vardır?|Gökyüzü masmavi görünüyordu.|Deniz mavi ve sakindi.;Yapraklar sarıya döndü.;Kapımızı yeşile boyadık.|Masmavi, çok mavi demektir.
      “Baykuş gece avlanır.” Buna göre baykuş gündüz ne yapıyor olabilir?|Dinleniyor|Fındık topluyor;Denizde yüzüyor;Tohum ekiyor|Gece çalışan hayvan gündüz dinlenir.|owl
      “Karlar eriyince dere kabardı.” Derenin kabarmasının nedeni nedir?|Karların erimesi|Derenin donması;Havanın kararması;Balıkların çoğalması|Eriyen kar suya dönüşüp dereye karışır.
      “Yavru tilki karda durup durup kendi izlerine bakıyordu.” Yavru tilki ne hissediyor olabilir?|Merak|Kıskançlık;Öfke;Utanç|İlk kez gördüğümüz şeyi dikkatle inceleriz.|fox
      Sincap, gömdüğü bir palamudu toprakta unuttu. Bahar gelince ne olabilir?|Palamuttan meşe filizlenebilir|Palamut fındığa dönüşebilir;Palamut buluta karışabilir;Palamut balığa dönüşebilir|Palamut, meşe ağacının tohumudur.|squirrel
      “Akşam ormanda bir kurt uludu.” Olayın yerini hangi sözcük bildirir?|ormanda|akşam;kurt;uludu|Nerede sorusunun cevabı ormandadır.
      Kışın pencere önüne kuşlar için yem koyan biri nasıl biridir?|Doğadaki canlıları düşünen|Kuşların sesinden rahatsız olan;Kışı hiç bilmeyen;Yemekleri saklayan|Kışın kuşlar zor yiyecek bulur.`),
    ...sira('Kirpinin yılını sonbahardan başlayarak sırala.|Yapraklardan yuva yaptı > Kış boyunca uyudu > Bahar gelince uyandı > Yazın yavrularını gezdirdi|Sonbahar, kış, ilkbahar, yaz sırası.|hedgehog'),
  ],
  'tr3-t3-okuma-kova': [
    ...oku('Kâğıdın Öbür Yüzü|memo|Sınıfın kâğıt kutusu her hafta doluyordu. Alya bir gün kutuya baktı ve çoğu kâğıdın arka yüzünün boş olduğunu gördü. Arkadaşlarıyla bu kâğıtları seçti, boş yüzlerini üste getirip zımbaladı. Ortaya küçük not defterleri çıktı. Ay sonunda kutu ancak yarısına kadar dolmuştu. Sınıf, o ay hiç yeni not kâğıdı almadı. Öğretmenleri bu fikri öbür sınıflara da anlattı.', `
      Alya kutuya bakınca neyi fark etti?|Çoğu kâğıdın arkasının boş olduğunu|Kutunun altının delik olduğunu;Kâğıtların hepsinin ıslak olduğunu;Kutunun başka sınıfa ait olduğunu|Kâğıtların yalnız bir yüzü kullanılmıştı.
      Seçilen kâğıtlarla ne yapıldı?|Not defteri|Uçurtma;Duvar süsü;Kâğıt gemi|Kâğıtlar zımbalanıp not defteri oldu.
      Ay sonunda kutunun yarım dolması neyi gösterir?|Daha az kâğıt atıldığını|Daha çok ödev yapıldığını;Sınıfın kalabalıklaştığını;Kutunun büyüdüğünü|Kâğıtlar iki yüzüyle kullanılınca atık azaldı.
      Kâğıdın Öbür Yüzü metninin ana fikri nedir?|İşe yarayan şeyi hemen atmamalıyız|Her hafta yeni bir defter almalıyız;Kutular çok büyük olmalıdır;Zımba kullanmak zordur|Bir yüzü boş kâğıt hâlâ kullanılabilir.`),
    ...sec(`
      “Odadan çıkarken ışığı kapatan kişi, doğaya küçük bir iyilik yapar.” Bu sözün ana fikri nedir?|Enerjiyi boşa harcamamalıyız|Karanlıkta oturmalıyız;Odalarda uzun süre kalmalıyız;Lambaları boyamalıyız|Gereksiz yanan ışık enerji harcar.|bulb
      “Bir ağaç kesilince bir kuş evsiz kalır.” Bu cümle bize ne anlatmak istiyor?|Ağaçlar canlılara yuvadır|Kuşlar ağaç dikmeyi sever;Ağaçlar kuşlardan küçüktür;Kuşlar evlerde yaşar|Kuşlar yuvalarını çoğunlukla ağaçlara yapar.
      “Dedem yağmur suyunu fıçıda biriktirip bahçesini suluyor.” Dede ne yapıyor?|Suyu tutumlu kullanıyor|Suyu boşa akıtıyor;Yağmurdan kaçıp saklanıyor;Fıçıyı temizliyor|Biriken yağmur suyu yeniden işe yarıyor.
      Okula asılacak tasarruf afişine hangi slogan uygundur?|Musluğu kapat, suyu koru!|Erken kalk, hızlı koş!;Çantanı al, yola çık!;Topu at, golü say!|Slogan kısa olmalı ve konuyu anlatmalıdır.
      “Çöplerimizi topladık. Arkamızda yalnızca ezilmiş çimen kaldı.” Bu metne hangi başlık uygundur?|İz Bırakmayan Piknik|Yağmurda Islanan Sepet;Kaybolan Top;Uykucu Çimen|Metin, çevreyi temiz bırakmayı anlatıyor.
      Bu ay daha düşük su faturası gelen bir ev ne yapmış olabilir?|Suyu daha az harcamıştır|Musluğu daha uzun açmıştır;Bahçeyi iki kez sulamıştır;Yeni bir havuz doldurmuştur|Az su kullanınca fatura da azalır.
      Hangisi israftır?|Boş odada ışığı açık bırakmak|Kâğıdın iki yüzünü kullanmak;Kalan yemeği dolaba koymak;Kısa süre duş almak|İsraf, bir şeyi gereksiz yere harcamaktır.
      “Çiçekleri koparmadık, yalnızca fotoğraflarını çektik.” Bu metnin konusu nedir?|Doğaya zarar vermeden gezmek|Yeni bir fotoğraf makinesi almak;Çiçek satmak;Bahçe sulamak|Çiçekler yerinde kalmış.
      “Damlayan musluk, sabaha kadar koca bir leğeni doldurdu.” Buradan ne öğreniriz?|Küçük kaçaklar çok su harcatır|Leğenler geceleri büyür;Musluklar yalnız sabah damlar;Su hiçbir zaman bitmez|Damlalar birikince çok su eder.`),
    ...dy('-Tasarruf etmek, hiçbir şeyi kullanmamaktır.|Tasarruf, gerektiği kadar ve boşa harcamadan kullanmaktır.'),
    ...sira('Bir kâğıdın yolculuğunu sırala.|Ön yüzüne ödev yazıldı > Arka yüzüne resim çizildi > Geri dönüşüm kutusuna atıldı > Fabrikada yeni kâğıt oldu|Önce iki yüzü de kullanılır, sonra geri dönüşüme gider.|recycle'),
  ],
  'tr3-t3-canli-cansiz': [
    ...sec(`
      Üçü canlı, biri cansız. Cansız olan hangisidir?|çakıl|papatya;kurbağa;arı|Çakıl beslenmez, büyümez, çoğalmaz.
      “Derede balık, kurbağa ve çakıllar gördüm.” Bu cümlede adı geçenlerin kaçı canlıdır?|İki|Bir;Üç;Hiçbiri canlı değil|Balık ve kurbağa canlıdır.|fish
      Canlıları cansızlardan ayıran özellik hangisidir?|Beslenip büyümeleri|Ağır olmaları;Renkli olmaları;Ormanda bulunmaları|Bütün canlılar beslenir, büyür ve çoğalır.
      Koray “Mantar yürümez, öyleyse cansızdır.” dedi. Yanlışı nedir?|Yürümeyeni cansız sanması|Mantarı hayvan sanması;Mantarı küçük sanması;Yürümeyi zor sanması|Bitkiler ve mantarlar yürümez ama canlıdır.|mushroom
      “Dere durmadan akar ama canlı değildir.” Bunun nedeni hangisidir?|Beslenip çoğalmaması|Çok ses çıkarması;Soğuk olması;Uzun olması|Hareket etmek tek başına canlı olmaya yetmez.
      Hangi listede yalnızca canlılar vardır?|yosun, tilki, meşe|kaya, kurt, çam;su, arı, çiçek;kelebek, kum, gül|Kaya, su ve kum cansızdır.
      Ağaç canlıdır, ondan yapılan sandalye değildir. Neden?|Sandalye artık büyümez|Sandalye daha küçüktür;Sandalye evde durur;Sandalye boyalıdır|Kesilen ağaç artık beslenip büyüyemez.
      Işıl dinlerken yalnızca canlı adlarını not alıyor. Hangisini yazmaz?|kayalık|serçe;eğrelti otu;kertenkele|Kayalık cansızdır.|memo`),
    ...dy('-Bir varlığın hareket etmesi, onun canlı olduğunu kesin olarak gösterir.|Bulut ve rüzgâr da hareket eder ama canlı değildir.'),
  ],
  'tr3-t3-atasozu': [
    ...sec(`
      Kaya, takılan arkadaşına güldü. Az sonra kendi ayağı da aynı taşa takıldı. Bunu hangi atasözü anlatır?|Gülme komşuna, gelir başına.|Ağaç yaşken eğilir.;Birlikten kuvvet doğar.;Ayağını yorganına göre uzat.|Başkasının başına gelen, bir gün bizim de başımıza gelebilir.
      Atasözünü tamamla: “Ağaç yaşken …”|eğilir.|sulanır.;kesilir.;dikilir.|İnsan, birçok alışkanlığı küçükken daha kolay kazanır.
      Atasözünü tamamla: “Ayağını yorganına göre …”|uzat.|ört.;sakla.;yıka.|Herkes elindeki kadar harcamalıdır.
      “Ağaç yaşken eğilir.” sözündeki yaş ağaç ile aslında kim anlatılır?|Küçük çocuk|Yaşlı usta;Bahçıvan;Ormancı|Yaş ağaç genç ve esnektir, çocuk da kolay öğrenir.
      Hangisi atasözü değildir?|Bugün hava çok güzel.|Birlikten kuvvet doğar.;Damlaya damlaya göl olur.;Ağaç yaşken eğilir.|Bu cümle yalnızca havayı anlatır, öğüt vermez.
      Atasözleri için hangi bilgi doğrudur?|İlk kimin söylediği bilinmez|Hepsini bir yazar yazmıştır;Her yıl değiştirilir;Yalnızca hayvanlardan söz eder|Atasözleri eskiden beri dilden dile söylenir.
      Hangi davranış “Birlikten kuvvet doğar.” sözüne ters düşer?|Bütün işi bir kişiye bırakmak|Sırayla iş yapmak;Zorlanan arkadaşına yardım etmek;Görevleri paylaşmak|Atasözü birlikte çalışmayı öğütler.
      Arel, bir haftalık harçlığını ilk gün bitirdi. Ona hangi atasözü söylenir?|Ayağını yorganına göre uzat.|Birlikten kuvvet doğar.;Ağaç yaşken eğilir.;Gülme komşuna, gelir başına.|Harcamamızı paramıza göre yapmalıyız.|coin
      Aylarca bakılmayan bahçeyi otlar sardı. Bu durumu hangi atasözü anlatır?|Bakarsan bağ olur, bakmazsan dağ olur.|Gülme komşuna, gelir başına.;Ayağını yorganına göre uzat.;Damlaya damlaya göl olur.|Bakım görmeyen yer bozulur.
      Nar her gün beş sayfa okudu, yıl sonunda bir raf kitap bitirdi. Hangi atasözü uygundur?|Damlaya damlaya göl olur.|Birlikten kuvvet doğar.;Gülme komşuna, gelir başına.;Ayağını yorganına göre uzat.|Az ama düzenli çalışma zamanla çok olur.|books
      Konuşurken neden atasözü kullanırız?|Düşüncemizi etkili anlatmak için|Konuşmayı uzatmak için;Dinleyenleri biraz şaşırtmak için;Sesimizi yükseltmek için|Atasözü, uzun bir öğüdü kısaca söyler.
      “Birlikten kuvvet doğar.” atasözüne hangi olay örnektir?|Dört çocuğun ağır masayı taşıması|Bir çocuğun kumbarasını doldurması;İki çocuğun aynı top için tartışması;Bir çocuğun erken uyuması|Tek kişinin kaldıramadığı masa, birlikte kolayca taşınır.`),
    ...dy(`
      -Atasözlerinin sözcüklerini istediğimiz gibi değiştirebiliriz.|Atasözleri kalıplaşmıştır, hep aynı biçimde söylenir.
      +Atasözleri çoğunlukla bir öğüt verir.|Büyüklerimizin deneyimleri bize yol gösterir.`),
  ],
  'tr3-t3-sirala': [
    ...sira(`
      Kardan adamın hikâyesini sırala.|Gece boyunca kar yağdı > Sabah kar topları yuvarladık > Topları üst üste koyduk > Güneş çıkınca adamımız eridi|Kar yağar, kardan adam yapılır, sonra erir.|snowman
      Kuşun yuva yapmasını sırala.|İnce dallar topladı > Dalları ağaca yerleştirdi > İçine yumuşak ot koydu > Yumurtalarını bıraktı|Yuva hazır olunca yumurtalar bırakılır.|egg
      Bir elma ağacının yılını ilkbahardan başlayarak sırala.|Dalları çiçek açtı > Elmaları büyüyüp kızardı > Yaprakları sarardı > Dalları karla kaplandı|İlkbahar, yaz, sonbahar, kış sırası.|tree
      Buğdayın ekmek oluşunu sırala.|Tarladaki buğday biçildi > Değirmende un yapıldı > Undan hamur yoğruldu > Hamur fırında pişti|Buğday önce una dönüşür.|wheat
      Orman kampı gününü sırala.|Kamp yerine vardık > Çadırımızı kurduk > Gece yıldızları izledik > Sabah çöpümüzü toplayıp döndük|Kamp varışla başlar, dönüşle biter.|camping
      Gökkuşağının göründüğü günü sırala.|Kara bulutlar toplandı > Sağanak yağmur yağdı > Güneş bulutlardan çıktı > Gökkuşağı göründü|Gökkuşağı, yağmurun ardından güneş çıkınca görülür.|rainbow
      Kıyı temizliğini sırala.|Eldivenlerimizi giydik > Kıyıdaki çöpleri topladık > Çöpleri türüne göre ayırdık > Doğru kutulara attık|Önce toplar, sonra ayırırız.|gloves`),
    ...sec(`
      “tohum, filiz, …, ağaç” sıralamasında boşluğa hangisi gelir?|fidan|meyve;orman;odun|Fidan, ağacın genç hâlidir.
      “Bulutlar karardı, dolu yağdı, ardından hava açtı.” Dolu yağmadan önce ne oldu?|Bulutlar karardı|Hava açtı;Gökkuşağı çıktı;Dolu eridi|Cümlede ilk söylenen olay budur.
      “İtfaiye geldi. Duman görüldü. Ateş söndürüldü.” Bu olaylardan ilki hangisi olmalıdır?|Dumanın görülmesi|İtfaiyenin gelmesi;Ateşin söndürülmesi|Duman görülünce itfaiyeye haber verilir.
      “Kunduz dal taşıdı, dalları ördü ve suyu tuttu.” En son gerçekleşen hangisidir?|Suyun tutulması|Dalların taşınması;Dalların örülmesi;Dalların büyümesi|Set bitince suyu tutar.
      “Bütün gece kar yağdı. … Çocuklar kızaklarını çıkardı.” Araya hangi cümle uygundur?|Her yer bembeyaz oldu.|Kar eriyip gitti.;Kızakları yerine kaldırdılar.;Yaz tatili başladı.|Kızak, kar birikince çıkarılır.
      “Sabah sis vardı, öğlen güneş açtı, akşam rüzgâr çıktı.” Güneşten sonra ne oldu?|Rüzgâr çıktı|Sis bastı;Kar yağdı;Yağmur başladı|Öğlenden sonra akşam gelir.
      Bir kiraz dalında bunlar hangi sırayla görülür?|tomurcuk, çiçek, meyve|çiçek, meyve, tomurcuk;meyve, çiçek, tomurcuk;tomurcuk, meyve, çiçek|Tomurcuk açılıp çiçek olur, çiçekten meyve oluşur.|cherryblossom`),
    ...dy('-Yağmur, bulut oluşmadan önce yağar.|Önce bulut oluşur, sonra yağmur yağar.'),
  ],
  'tr3-t3-cumle': [
    ...cumle(`
      Sarı yapraklar rüzgârda savruldu.
      Arılar çiçeklerden polen toplar.`),
    ...sec(`
      “Dere taşınca tavşanlar yüksek bir yere …” Cümleyi hangisi tamamlar?|çıktı.|yağdı.;esti.;filizlendi.|Yüksek yere çıkılır.
      “Güneş batınca hava yavaş yavaş …” Cümleyi hangisi tamamlar?|karardı.|yüzdü.;dikildi.;uçtu.|Güneş batınca ışık azalır.
      “Tohumları toprağa …, sonra suladık.” Boşluğa hangisi gelir?|ektik|içtik;giydik;okuduk|Tohum toprağa ekilir.|seedling
      “Bugün hava çok sıcak, kalın montumu sıkıca giydim.” Hangi sözcük cümlenin anlamını bozuyor?|sıcak|Bugün;hava;sıkıca|Kalın mont soğuk havada giyilir.
      “arı, çiçek, konmak” sözcükleriyle hangi cümle kurulmuştur?|Arı sarı çiçeğe kondu.|Arı vızıldayarak uçtu.;Çiçek mis gibi koktu.;Kelebek yaprağa kondu.|Üç sözcük de yalnızca bu cümlededir.|bee
      “rüzgâr, dal, sallamak” sözcükleriyle hangi cümle kurulmuştur?|Rüzgâr dalları salladı.|Rüzgâr hızla esti.;Dallar yemyeşil oldu.;Kuş daldan uçtu.|Üç sözcük de yalnızca bu cümlededir.
      Sözcükleri anlamlı sıralanmamış olan hangisidir?|Ağaçta çok orman kuş yuvadır.|Kuşlar ağaçta ötüyor.;Ormanda çok ağaç var.;Ağaçlar kuşlara yuvadır.|Bu sözcükler bir yargı bildirmiyor.
      Hangi cümle kelebeğin “nasıl” konduğunu söyler?|Kelebek yavaşça çiçeğe kondu.|Kelebek dün çiçeğe kondu.;Kelebek bahçedeki çiçeğe kondu.;İki kelebek çiçeğe kondu.|Yavaşça sözcüğü nasıl sorusunun cevabıdır.|butterfly
      “Sonbahar geldi. Yapraklar sarardı.” İki cümle tek cümlede nasıl söylenir?|Sonbahar gelince yapraklar sarardı.|Yapraklar gelince sonbahar sarardı.;Sonbahar yaprak yaprak geldi.;Sonbaharı sarartan yapraklar geldi.|İki olay, anlam değişmeden birleştirilmiş.|mapleleaf
      “Ormanları korumalıyız çünkü …” Cümleyi hangisi tamamlar?|onlar canlılara yuvadır.|kuşlar gece uyur.;ormanlar bize çok uzaktadır.;ağaçlar yavaş büyür.|Çünkü sözcüğünden sonra korumanın nedeni gelir.
      Parkta yere çöp atan birine ne söylemek uygundur?|Çöpünüzü kutuya atar mısınız?|Hemen buradan gidin!;Siz hep böyle yaparsınız.;Ben de yere atayım bari.|Uyarımızı nazik bir cümleyle söyleriz.|wastebasket
      “Kardeşim yarın balık tuttu.” Bu cümlenin doğrusu hangisidir?|Kardeşim yarın balık tutacak.|Yarın balık tutmuştu kardeşim.;Yarın kardeşim balık tuttu.;Kardeşim dün balık tutacak.|Yarın gelecek zamanı anlatır.`),
  ],
  'tr3-t3-dogru-yanlis': sec(`
    Ormanlarla ilgili hangi bilgi yanlıştır?|Ormanlar havayı kirletir.|Ormanlar kuşlara yuva olur.;Ormanlar toprağı korur.;Ormanlardan kereste elde edilir.|Ormanlar havayı temizler.
    Karıncalar yuvalarının yolunu nasıl bulur?|Koku izini takip ederek|Birbirine bağırarak;Kuşların peşinden giderek;Ağaçlara çıkıp bakarak|Karıncalar geçtikleri yola koku bırakır.|ant
    Karınca topluluğunun başında kim bulunur?|Kraliçe karınca|Asker karınca;Yavru karınca;İşçi karınca|Topluluktaki öbür karıncalar kraliçeyi korur.
    Karınca hakkında hangi bilgi doğrudur?|Altı bacağı vardır.|Dört bacağı vardır.;Sekiz bacağı vardır.;İki bacağı vardır.|Karıncanın altı bacağı ve iki anteni vardır.
    Depremden önce hangisini yapmak doğrudur?|Afet çantası hazırlamak|Dolapları sabitlememek;Çıkış kapısının önünü kapatmak;Buluşma yerini kimseye söylememek|Hazırlıklı olmak bizi güvende tutar.
    Afet çantasına hangisi konmaz?|Dondurma|El feneri;Su;Düdük|Dondurma erir. Çantaya dayanıklı ve gerekli şeyler konur.|backpack
    Barlas “Biten pili çöpe atabiliriz.” dedi. Bunun doğrusu hangisidir?|Atık pil kutusuna atmalıyız.|Bahçedeki toprağa gömmeliyiz.;Suya atmalıyız.;Ateşe atmalıyız.|Piller toprağa ve suya zarar verir.|battery
    Toprağın altında tüneller açarak yaşayan canlı hangisidir?|Solucan|Kelebek;Leylek;Sincap|Solucanlar toprağın içinde yaşar.|worm
    Doğa yürüyüşünde hangi davranış yanlıştır?|Kuş yuvasındaki yumurtayı almak|Patikadan yürümek;Çöpünü kendi çantasında taşımak;Kuşları uzaktan izlemek|Yuvaya dokunmak yavrulara zarar verir.
    Hangisi doğal bir kaynaktır?|Su|Plastik şişe;Naylon poşet;Teneke kutu|Suyu insanlar üretmez, doğada bulunur.
    Hangisi ağaçtan elde edilir?|Kâğıt|Cam;Demir;Plastik|Kâğıt, ağaçların odunundan yapılır.|wood
    Piknikte yakılan ateş için hangisi doğrudur?|Ayrılmadan önce iyice söndürülür|Kendi kendine sönsün diye bırakılır;Üstüne kuru yaprak atılır;Rüzgârlı yerde yakılır|Sönmeyen ateş orman yangını çıkarabilir.`),
  'tr3-t3-hangi-isaret': [
    ...sec(`
      “Fırtına ne zaman dindi( ) Kimse bilmiyordu( )” Ayraçlara sırayla hangileri gelir?|Soru işareti, nokta|Nokta, soru işareti;Virgül, nokta;Ünlem, soru işareti|İlk cümle sorar, ikincisi bildirir.
      Hangi cümle şaşkınlık bildirir ve ünlemle biter?|Aa, gökkuşağı çıkmış|Gökkuşağı yedi renklidir;Gökkuşağını kim gördü;Gökkuşağı az sonra kayboldu|Aa sözü şaşırdığımızı gösterir.|rainbow
      Hangi cümle noktayla bitmelidir?|Solucanlar toprakta yaşar|Solucanlar nerede yaşar;Aman, solucana basma;Burada kaç solucan var|Bu cümle bilgi verir.
      Ayda “Karınca çok çalışkandır?” yazdı. Ne yapmalıdır?|Soru işaretini nokta yapmalı|Soru işaretini virgül yapmalı;İlk harfi küçük yazmalı;Bir soru işareti daha koymalı|Cümle bir şey sormuyor, bilgi veriyor.
      Lila, pencereden bakıp “Kar yağıyor” diye sevinçle bağırdı. Bu sözün sonuna hangi işaret konur?|Ünlem işareti|Soru işareti;Virgül;Kesme işareti|Sevinçli seslenişler ünlemle biter.|snowflake
      “Bu ormanda kaç ağaç var?” Cümlenin soru olduğunu hangi sözcük belli eder?|kaç|ormanda;ağaç;Bu|Kaç sözcüğüyle sayı sorarız.
      “Nehir taştı!” yerine “Nehir taştı.” yazarsak ne değişir?|Telaş duygusu azalır|Nehrin adı değişir;Olay soruya dönüşür;Cümle uzar|Ünlem duygu katar, nokta yalnızca bildirir.
      “Güneş battı Baykuş uyandı Gece başladı” Bu yazıda kaç nokta eksiktir?|Üç|Bir;İki;Dört|Üç ayrı cümle var, her birinin sonuna nokta konur.|owl`),
    ...dy('+Soru işareti, karşımızdakinden cevap beklediğimizi gösterir.|Soru sorunca cevap bekleriz.'),
  ],
  'tr3-t3-dogru-yazim': [
    ...sec(`
      Hangi cümlede denizin adı doğru yazılmış?|Dün Karadeniz’de yüzdük.|Dün karadeniz’de yüzdük.;dün Karadeniz’de yüzdük.;Dün KaraDeniz’de yüzdük.|Karadeniz özel isimdir, yalnız ilk harfi büyüktür.
      “sincap fındık topladı” yazan Doğa neleri eklemelidir?|Büyük harf ve nokta|Virgül ve ünlem;Yalnızca virgül;Kesme ve soru işareti|Doğrusu: Sincap fındık topladı.|squirrel
      “Bahçemize Çam diktik.” Bu cümle nasıl düzeltilir?|“çam” küçük harfle yazılır|“Bahçemize” küçük harfle yazılır;Nokta silinir;“diktik” büyük harfle yazılır|Çam bir ağaç türüdür, özel isim değildir.|evergreen
      “Yağmur ne zaman dindi.” Bu cümlede yanlış nerededir?|Sondaki işarette|İlk harfte;Sözcük sırasında;“zaman” sözcüğünde|Soru cümlesi soru işaretiyle biter.
      Gözlem defterine yazılan hangi cümle doğrudur?|Bugün bir kirpi gördüm.|bugün bir kirpi gördüm.;Bugün bir Kirpi gördüm.;Bugün bir kirpi gördüm?|Kirpi hayvan türüdür, küçük harfle yazılır.|hedgehog
      “Kar yağdı her yer beyaz oldu” İki cümle nasıl ayrılır?|Kar yağdı. Her yer beyaz oldu.|Kar yağdı. her yer beyaz oldu.;Kar. Yağdı her yer beyaz oldu.;Kar yağdı her yer. Beyaz oldu.|Nokta ilk cümlenin sonuna gelir, ikinci cümle büyük harfle başlar.
      Hangi sözcük cümlenin ortasında da büyük harfle başlar?|Erciyes|Nehir;Karınca;Yaprak|Erciyes bir dağın özel adıdır.|mountain
      “… , burada ateş yakma!” Boşluğa hangi ad doğru yazımla gelir?|Mete|mete;METE;MeTe|Kişi adının yalnızca ilk harfi büyük yazılır.
      “Göl kenarında Ördekler yüzüyor.” Hangi sözcük düzeltilmelidir?|Ördekler|Göl;kenarında;yüzüyor|Ördek özel isim değildir, cümle ortasında küçük harfle başlar.|duck
      Arkadaşının yazısında bir yanlış gördün. Ne yaparsın?|Yanlışı nazikçe gösteririm|Yazısını yırtarım;Herkese duyururum;Yazıyı baştan ben yazarım|Nazik uyarı, arkadaşımızın öğrenmesine yardım eder.
      “Ne kadar temiz bir göl.” Hayranlığını göstermek isteyen Ali neyi değiştirmelidir?|Noktayı ünlem yapmalı|Noktayı virgül yapmalı;“göl” büyük yazılmalı;İlk harfi küçültmeli|Hayranlık bildiren cümle ünlemle biter.`),
    ...dy('+Köpeğimize verdiğimiz ad büyük harfle başlar.|Hayvanlara verilen adlar özel isimdir: Karabaş.'),
  ],
  'tr3-t3-virgul-yazim': [
    ...sec(`
      “Elma armut ve kiraz topladık.” Virgül hangi sözcükten sonra gelmelidir?|Elma|armut;ve;kiraz|Sıralanan ilk iki sözcüğün arasına virgül konur.|apple
      “Pikniğe su peynir ekmek ve meyve aldık.” Bu cümlede kaç virgül eksiktir?|İki|Bir;Üç;Dört|Doğrusu: Pikniğe su, peynir, ekmek ve meyve aldık.|basket
      Hangi cümlede virgül yanlış yerdedir?|Karınca, ve arı çalışkandır.|Karınca, arı ve kunduz çalışkandır.;Evet, ormana gidiyoruz.;Ece, buraya gelir misin?|“ve” sözcüğünden önce virgül konmaz.
      Okurken virgül görünce ne yaparız?|Kısa bir süre dururuz|Okumayı bitiririz;Sesimizi yükseltiriz;Sayfayı çeviririz|Virgülde soluklanır, okumayı sürdürürüz.
      “Evet( ) bu fidanı ben diktim.” Ayraca hangi işaret gelir?|Virgül|Nokta;Soru işareti;Kesme işareti|Cümle başındaki evet ve hayır sözlerinden sonra virgül konur.
      Hangi cümlede virgül, seslendiğimiz kişiden sonra gelmiştir?|Doruk, çöpleri topla.|Kurt, tilki ve ayı gördük.;Evet, bugün hava serin.;Geldik, oturduk, dinlendik.|Doruk’a sesleniliyor.
      “Ormana Ali, Can ve Ece gitti.” Ormana kaç kişi gitmiştir?|Üç|Bir;İki;Dört|Virgül, Ali ile Can’ın ayrı kişiler olduğunu gösterir.
      Hangi cümlenin noktalaması doğrudur?|Mantar, yosun ve ot gördük.|Mantar yosun, ve ot gördük.;Mantar, yosun, ve ot gördük.;Mantar yosun ve, ot gördük.|Virgül ilk iki sözcüğün arasına gelir, “ve”den önce gelmez.|mushroom
      “Kırmızı. sarı ve mor çiçekler açtı.” Bu cümledeki yanlış nedir?|Virgül yerine nokta konması|Sona nokta konması;Renklerin küçük yazılması;“ve” sözcüğünün kullanılması|Cümle bitmediği için nokta değil virgül gelir.
      “Koştuk( ) zıpladık( ) güldük.” Ayraçlara hangileri gelir?|İki virgül|İki nokta işareti;Önce nokta, sonra virgül;Önce ünlem, sonra nokta|Sıralanan işler de virgülle ayrılır.
      “Mavi yeşil ve sarı kelebekler gördüm.” Eksik virgül neleri ayırmalıdır?|Renkleri|Hayvanları;Kişileri;Yerleri|Doğrusu: Mavi, yeşil ve sarı.|butterfly
      Sıralarken virgül koymayı unutursak ne olabilir?|Sözcükler birbirine karışır|Cümle soruya dönüşür;Harfler küçülür;Yazı kendiliğinden silinir|Okuyan nerede duracağını bilemez.
      “Ormanda geyik, … ve tavşan gördük.” Boşluğa hangisi uygundur?|kirpi|ve kirpi;kirpi,;koştuk|Boşluğa yalnızca bir hayvan adı gelir, sonrasında “ve” vardır.`),
    ...dy(`
      -Virgülden sonra gelen sözcük her zaman büyük harfle başlar.|Cümle sürdüğü için sonraki sözcük, özel isim değilse küçük harfle başlar.
      -Virgül, cümlenin bittiğini gösterir.|Cümlenin bittiğini nokta, soru işareti ya da ünlem gösterir.`),
  ],
  'tr3-t3-dinle-orman': [
    ...dinle('Göl Kıyısında|duck|Güneş doğmadan önce göl sisliydi. İlk ses, sazların arasındaki kurbağadan geldi. Sis dağılınca bir ördek, beş yavrusuyla suya indi. En küçük yavru kıyıda kaldı ve seslendi. Ördek geri dönüp onu bekledi. Öğleye doğru uzun bacaklı bir leylek geldi, tek ayak üstünde kıpırdamadan durdu. Akşamüstü bulutlar pembeye boyandı ve göl yeniden sessizliğe büründü.', `
      Göl kıyısında ilk ses hangi hayvandan geldi?|Kurbağadan|Ördekten;Leylekten;Balıktan|İlk ses, sazların arasındaki kurbağadan geldi.
      Ördeğin kaç yavrusu vardı?|Beş|Üç;Dört;Altı|Ördek, beş yavrusuyla suya indi.
      En küçük yavru kıyıda kalınca ördek ne yaptı?|Dönüp onu bekledi|Yüzüp uzaklaştı;Uçup gitti;Leyleği çağırdı|Ördek geri dönüp yavrusunu bekledi.
      Leylek göle ne zaman geldi?|Öğleye doğru|Gece yarısı;Güneş doğmadan;Akşamüstü|Metinde “öğleye doğru” deniyor.`),
    ...sec(`
      “Sabah çiy düştü, öğlen papatyalar açıldı, akşam kapandı.” Papatyalar ne zaman açıldı?|Öğlen|Sabah;Akşam;Gece|Zaman sözlerini dinlersek sırayı karıştırmayız.
      “Yaprakların hışırtısı, derenin şırıltısı” sözleri hangi duyumuza seslenir?|İşitme|Tatma;Koklama;Dokunma|Hışırtı ve şırıltı duyduğumuz seslerdir.|ear
      Hangi cümle ormanı gözümüzde canlandırır?|Yosunlu taşlar arasından dere akıyordu.|Ormana geçen cumartesi günü otobüsle gittik.;Ormanla ilgili ödev yaptık.;Orman, okulumuza uzaktır.|Ayrıntı veren cümleler betimleme yapar.
      Dinlediğimiz bir yeri anlamadıysak ne yaparız?|Yeniden dinler ya da sorarız|Rastgele bir cevap veririz;Dinlemeyi bırakırız;Konuyu değiştiririz|Anlamadığımızı sormak öğrenmemizi sağlar.
      “Tilkinin ayak izleri karda uzayıp gidiyordu.” Olay hangi mevsimde geçiyor?|Kış|Yaz;İlkbahar;Sonbahar başı|Kar sözcüğü mevsimi gösterir.|fox
      “Uzak bir vadide” sözü olayın nesini bildirir?|Yerini|Zamanını;Nedenini;Kişisini|Vadi bir yerdir, nerede sorusuna cevap verir.
      “Yarasalar, gün batarken mağaradan çıktı.” Bu olay ne zaman olmuştur?|Akşamüstü|Sabah erkenden;Öğle vakti;Gece yarısı|Güneş akşama doğru batar.
      Doğa sesleri kaydında “cik cik” duyan biri hangi canlıyı düşünür?|Serçe|Kurbağa;Arı;Kurt|Serçe cik cik diye öter.|headphone`),
    ...dy('-Dinlerken arkadaşımızla konuşursak metni daha iyi anlarız.|Konuşunca dikkatimiz dağılır, bazı bilgileri kaçırırız.'),
    ...sira('Duyulan sesleri sabahtan geceye doğru sırala.|Sabah horoz öttü > Öğlen arılar vızıldadı > Akşam kuzular eve meledi > Gece baykuş seslendi|Zaman sözleri sırayı gösterir.|rooster'),
  ],
  'tr3-t3-konusma-plan': [
    ...sec(`
      “Beni dinlediğiniz için teşekkür ederim.” sözü konuşmanın neresinde söylenir?|Sonuç bölümünde|Giriş bölümünde;Gelişme bölümünde;Konu seçerken|Teşekkür, konuşma bitince edilir.
      Lara geri dönüşümü anlatacak. Notlarındaki hangi bilgi gereksizdir?|En sevdiği dondurma|Atık kutularının renkleri;Camın yeniden kullanılması;Kâğıdın geri kazanılması|Konuyla ilgisi olmayan bilgi plana alınmaz.
      Arka sıradakiler konuşmacıyı duyamıyor. Konuşmacı ne yapmalıdır?|Sesini biraz yükseltmeli|Daha hızlı konuşmalı;Sırtını dönmeli;Konuyu değiştirmeli|Ses, herkesin duyacağı kadar yüksek olmalıdır.|speaker
      Arıları anlatacak biri bilgiyi nerede bulabilir?|Hayvan ansiklopedisinde|Yemek listesinde;Evdeki telefon rehberinde;Şarkı defterinde|Ansiklopedi güvenilir bilgi verir.|books
      Konuşmadan önce evde alıştırma yapmak ne sağlar?|Daha rahat konuşmamızı|Konuyu unutmamızı;Sesimizin kısılmasını;Konuşmanın hiç bitmemesini|Alıştırma yapınca heyecanımız azalır.
      Konuşmaya “Ormansız bir dünya düşünün!” diye başlamak ne işe yarar?|Dinleyenin ilgisini çeker|Konuşmayı bitirir;Konuyu dinleyenden gizler;Dinleyeni uyutur|İlgi çekici bir başlangıç dinlemeyi artırır.
      Konuşmacı konusundan uzaklaşırsa ne olur?|Dinleyenler anlatılanı takip edemez|Dinleyenler konuyu daha iyi öğrenir;Konuşma daha kısa sürer;Konu daha açık olur|Plan, konudan kopmamamızı sağlar.
      “Örneğin, bizim bahçede üç atık kutusu var.” Bu cümle konuşmaya ne katar?|Bir örnek|Bir başlık;Bir veda;Bir soru|Örnek vermek anlatılanı kolay anlaşılır yapar.
      Göktuğ konuşurken bir arkadaşı söz alıp soru sordu. Göktuğ ne yapmalıdır?|Dinleyip nazikçe cevap vermeli|Duymamış gibi davranmalı;Konuşmayı hemen bırakmalı;Arkadaşına kızmalı|Sorular, konunun ilgi çektiğini gösterir.
      Yalnızca üç dakikan var. Konuşmanı nasıl hazırlarsın?|En önemli bilgileri seçerek|Bütün kitabı okuyarak;Aynı cümleyi yineleyerek;Konuyu söylemeyerek|Kısa sürede önemli bilgiler anlatılır.|stopwatch`),
    ...sira(`
      Göçmen kuşlar konuşmasının cümlelerini sırala.|Bugün göçmen kuşları anlatacağım. > Leylekler kışın sıcağa uçar. > Öyleyse yuvalarını koruyalım. > Dinlediğiniz için sağ olun.|Önce konu, sonra bilgi, öneri ve teşekkür gelir.|bird2
      Geri dönüşüm konuşmasının cümlelerini sırala.|Merhaba, konum geri dönüşüm. > Cam ve kâğıt yeniden kullanılır. > Haydi, atıkları ayıralım! > Teşekkür ederim.|Giriş, gelişme ve sonuç sırası.|recycle`),
    ...dy(`
      +Konuşma planına kısa sözcükler yazmak yeterli olabilir.|Kısa notlar, ne söyleyeceğimizi hatırlatır.
      -Konuşmamızı baştan sona kâğıda bakarak yapmalıyız.|Notlara ara sıra bakar, daha çok dinleyenlere bakarız.`),
  ],
  'tr3-t3-deney-yonerge': [
    ...sec(`
      Bir işin nasıl yapılacağını adım adım anlatan yazıya ne denir?|Yönerge|Şiir;Masal;Mektup|Yönergeyi okuyan kişi işi sırayla yapabilir.
      “Suyu dök. Kavanozu al. Kapağını kapat.” Hangi adım en başta olmalıdır?|Kavanozu al.|Suyu dök.;Kapağını kapat.|Suyu koymak için önce kavanoz gerekir.|jar
      Deneyde gördüklerimizi neden yazarız?|Unutmamak ve karşılaştırmak için|Deneyi daha çabuk bitirmek için;Malzemeleri saklamak için;Defteri doldurmak için|Yazılan gözlemlere sonradan yeniden bakabiliriz.|notebook
      “Biraz su koy.” yerine hangisi daha açık bir adımdır?|Yarım bardak su koy.|Suyu bir ara koy.;Az çok su koy.;Suyu herhâlde koy.|Ne kadar koyacağımızı bilirsek deneyi doğru yaparız.|glass
      Yönergede malzemeler neden önceden yazılır?|İşe başlamadan hazırlansın diye|Deney herkes için uzun sürsün diye;Sonuç önceden bilinsin diye;Adımlar unutulsun diye|Eksik malzemeyle başlayan deney yarım kalır.
      Deney yaparken cam bardak kırıldı. Ne yapmalısın?|Dokunmadan bir büyüğe söylemeliyim|Parçaları elimle tek tek toplamalıyım;Üstünü örtüp gizlemeliyim;Çıplak ayakla yaklaşmalıyım|Kırık cam elimizi kesebilir.
      Asel, deneyi yineleyince başka bir sonuç buldu. Önce neyi kontrol etmelidir?|Adımların sırasını|Defterinin rengini;Arkadaşının adını;Kaleminin markasını|Farklı uygulanan bir adım sonucu değiştirir.
      Yönergedeki “Dikkat!” uyarısı niçin yazılır?|Kazaları önlemek için|Yazıyı süslemek için;Deneyi uzatmak için;Malzemeyi saymak için|Uyarılar güvenliğimiz içindir.`),
    ...sira(`
      Yağmur ölçme deneyinin yönergesini sırala.|Düz bir kavanoz bul > Kavanozu bahçeye koy > Yağmurun dinmesini bekle > Biriken suyu cetvelle ölç|Su birikmeden ölçüm yapılmaz.|rain
      Yaprak baskısı yönergesini sırala.|Damarları belirgin bir yaprak seç > Yaprağın bir yüzünü boya > Boyalı yüzü kâğıda bastır > Yaprağı kaldırıp izine bak|Önce boyanır, sonra bastırılır.|leaf
      Kuş yemliği yapma yönergesini sırala.|Boş ve temiz bir kap bul > Kabın iki yanına ip bağla > Kabı ipinden bir dala as > Asılı kabın içine yem koy|Önce kap hazırlanır, asılınca içine yem konur.|bird
      Yüzen ve batan nesneler yönergesini sırala.|Leğene su doldur > Nesneleri tek tek suya bırak > Batanları ve yüzenleri gözle > Gördüklerini defterine yaz|Önce deney hazırlanır, görülen sonuç en son yazılır.|water2`),
    ...dy('-Yönergedeki adımların yerini değiştirmek sonucu hiç etkilemez.|Adımlar sırayla uygulanmazsa istenen sonuç çıkmayabilir.'),
  ],
  'tr3-t3-afet': [
    ...sec(`
      “Yer birden sallandı, lambalar sağa sola gidip geldi.” Hangi doğa olayı anlatılıyor?|Deprem|Sel;Çığ;Fırtına|Yerin sallanmasına deprem denir.
      Günlerce yağan yağmurdan sonra dere yatağından taştı. Hangi afet oluştu?|Sel|Deprem;Çığ;Yanardağ patlaması|Taşan sular sele yol açar.
      Karlı bir dağ yamacında yüksek sesle bağırmak neden tehlikelidir?|Çığ düşmesine yol açabilir.|Gökkuşağı çıkarabilir.;Karı hemen eritebilir.;Güneşi kapatabilir.|Ses, yamaçta duran karı harekete geçirebilir.
      Yamaçlara ağaç dikmek en çok hangisini önlemeye yardım eder?|Heyelanı|Depremi;Fırtınayı;Yanardağı|Ağaç kökleri toprağı tutar, kaymasını zorlaştırır.
      Hangisi orman yangınına neden olabilir?|Sönmemiş piknik ateşi|Yeni dikilen fidanlar;Yağan ilkbahar yağmuru;Yuva yapan kuşlar|Piknikten sonra ateş tamamen söndürülmelidir.
      Deprem çantasına hangisini koymak gerekmez?|Oyun konsolu|Su;El feneri;Düdük|Çantaya acil durumda işe yarayacak eşyalar konur.
      Fırtına çıktığında en güvenli davranış hangisidir?|Kapalı bir yere girmek|Ağacın altında beklemek;Deniz kıyısına gitmek;Reklam tabelasının dibinde durmak|Rüzgâr dalları ve tabelaları düşürebilir.
      Orman yangını gören biri hangi numarayı arar?|112|182;100;365|Bütün acil durumlarda 112 aranır.
      “Afet” sözcüğünün anlamı hangisidir?|Çok zarar veren doğa olayı|Çok güzel bir manzara;Ormanda yapılan gezi;Yavaş yağan yağmur|Deprem ve sel birer afettir.`),
    ...sira('Sel suları yaklaşırken yapılacakları sırala.|Uyarıyı duy > Yüksek bir yere çık > Yetkilileri bekle|Sel sırasında yüksek yerler daha güvenlidir.'),
    ...dy(`
      -Deprem sırasında asansörle aşağı inmek güvenlidir.|Asansör durabilir ya da düşebilir. Sarsıntıda çök, kapan, tutun.
      +Yanardağdan çıkan kızgın eriyik maddeye lav denir.|Lav soğuyunca taşlaşır.`),
  ],
  'tr3-t3-es-anlam': [
    ...sec(`
      “Karıncalar görevlerini paylaşır.” Bu cümlede “görev” yerine hangisi gelebilir?|vazife|yuva;yemek;yol|Görev ve vazife eş anlamlıdır.
      Hangi ikili eş anlamlıdır?|doğa – tabiat|orman – ağaç;gündüz – gece;deniz – balık|Doğa ile tabiat aynı anlama gelir.
      Hangi ikili eş anlamlı değildir?|ufak – iri|amaç – hedef;adet – tane;ikram – sunma|Ufak ile iri zıt anlamlıdır.
      “Rüzgâr hızlı esti, kuşlar … yuvalarına döndü.” Boşluğa “hızlı” ile eş anlamlı sözcük gelecek. Hangisi?|çabuk|yavaş;sessiz;üzgün|Hızlı ve çabuk eş anlamlıdır.
      “Büyüklerimize hürmet ederiz.” Bu cümlede “hürmet” ne demektir?|saygı|yardım;selam;hediye|Hürmet ve saygı eş anlamlıdır.
      “Kunduz, komşularına yardım etti.” cümlesiyle aynı anlama gelen hangisidir?|Kunduz, komşularına destek oldu.|Kunduz, komşularına kızdı.;Kunduz, komşularını izledi.;Kunduz, komşularını uyandırdı.|Yardım ile destek eş anlamlıdır.
      “Ormanda sevinç vardı.” Hangi sözcük “sevinç” yerine kullanılabilir?|mutluluk|korku;sessizlik;telaş|Sevinç ve mutluluk yakın anlamdadır.
      “Zamanımız azaldı, vakit kaybetmeyelim.” Bu cümledeki eş anlamlı iki sözcük hangisidir?|zaman – vakit|vakit – kaybetmek;zaman – azalmak;azalmak – kaybetmek|Zaman ile vakit aynı anlama gelir.
      Sözlükte “barınak” sözcüğünün karşısında hangisi yazabilir?|Sığınılacak yer, yuva|Akan su, dere;Uzun yol, cadde;Yüksek dağ, tepe|Barınak, canlıların korunduğu yerdir.`),
    ...dy(`
      +“Bana üç adet elma ver.” ile “Bana üç tane elma ver.” aynı anlama gelir.|Adet ve tane eş anlamlıdır.
      -“Güçlü” ile “zayıf” eş anlamlıdır.|Güçlü ile zayıf zıt anlamlıdır.`),
  ],
  'tr3-t3-sozluk': [
    ...sec(`
      “Dişlerini fırçalarken musluğu açık bırakma, bu … olur.” Boşluğa hangisi gelir?|israf|refah;koloni;hasar|Suyu boşa akıtmak israftır.
      “Fırtına, evlerin çatılarında büyük hasara yol açtı.” Bu cümleye göre çatılara ne oldu?|Zarar gördü.|Boyandı.;Yenilendi.;Büyüdü.|Hasar, bir olayın verdiği zarardır.
      Hangisi tasarruf yapan birinin sözüdür?|“Çıkarken ışığı söndürdüm.”|“Muslukta su aksın, kapatmam.”;“Yarım ekmeği attım.”;“Boş odada lamba yansın.”|Tasarruf, elindekini tutumlu kullanmaktır.
      Şiirde dizelerin oluşturduğu bölüme ne denir?|Kıta|Paragraf;Başlık;Sözlük|Kıtalar şiirin bölümleridir.
      Güneşte kuruyan çamaşırdaki suya ne olur?|Buharlaşır.|Donar.;Taşar.;Set olur.|Su ısınır ve havaya karışır.
      Hangi canlılar koloni hâlinde yaşar?|Karıncalar|Kirpiler;Kaplanlar;Baykuşlar|Karıncalar kalabalık bir topluluk olarak birlikte yaşar.
      “Kunduzlar derenin önüne dallardan set yaptı.” Set ne işe yaradı?|Suyu tuttu.|Suyu ısıttı.;Suyu boyadı.;Suyu temizledi.|Set, suyu tutan duvardır.
      Hangisi atık değildir?|Yeni alınmış defter|Boş pil;Muz kabuğu;Yırtık ambalaj|Atık, kullanılıp işe yaramaz hâle gelen maddedir.
      “Refah içinde yaşamak” ne demektir?|Rahat ve bolluk içinde yaşamak|Uzak bir yerde yaşamak;Yalnız başına yaşamak;Ormanda yaşamak|Refah, bolluk ve rahatlıktır.`),
    ...dy(`
      +Ekosistem, canlıların bir arada yaşadığı ortamdır.|Bir göl ya da orman ekosisteme örnektir.
      -“Afet” sözcüğü güzel hava anlamına gelir.|Afet, çok zarar veren doğa olayıdır.
      -Kâğıtları geri dönüşüme vermek israftır.|Geri dönüşüm israfı önler.`),
  ],
  'tr3-t3-zaman': [
    ...sec(`
      “Yarın” sözcüğüyle başlayan cümle nasıl devam etmeli?|fidan dikeceğiz.|fidan diktik.;fidan dikmiştik.;fidan dikiyorduk.|Yarın gelecek zamanı anlatır.
      “… göl kenarında yürüdük.” Boşluğa hangisi gelir?|Dün|Yarın;Haftaya;Birazdan|Yürüdük, geçmiş zamanı anlatır.
      Hangi cümle şu anda olan bir olayı anlatır?|Sincap ağaca tırmanıyor.|Sincap ağaca tırmandı.;Sincap ağaca tırmanacak.;Sincap geçen gün tırmandı.|“-yor” eki olayın şimdi sürdüğünü gösterir.`),
    ...dy('-“Geçen hafta denize gireceğiz.” cümlesi doğru kurulmuştur.|Geçen hafta geçmişi anlatır, “girdik” denmelidir.'),
  ],
}
