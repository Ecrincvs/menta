/** 4. SINIF TÜRKÇE · Ada 4 (Cümlenin Anlamı) ek soruları (docs/meb-kitaplar/analiz/turkce-4.md) */
import type { Gen } from '../generators/helpers'
import { oku, sec, sira } from './kit'

export const TR4T4: Record<string, Gen[]> = {
  'tr4-t4-okuma-cumle': [
    ...oku('İskelede Bekleyiş|ship|Fırtına çıktığı için vapur seferleri durduruldu. İskelede bekleyenler çay içip sohbet etti. Martılar rüzgârda kâğıt gibi savruluyordu. Akşama doğru deniz çarşaf gibi oldu ve ilk vapur yanaştı. Hale Hanım, “Bugün dünden daha uzun bekledik.” dedi. Yolcular gülümseyerek vapura bindi.', `
      İskelede Bekleyiş metninde vapur seferleri neden durduruldu?|Fırtına çıktığı için|Vapur bozulduğu için;Yolcu gelmediği için;Akşam olduğu için|Neden: fırtına. Sonuç: seferlerin durması.
      Metindeki “deniz çarşaf gibi oldu” sözü denizin hangi durumunu anlatır?|Dalgasız olmasını|Çok derin olmasını;Bembeyaz olmasını;Kirli olmasını|Dümdüz deniz, serilmiş çarşafa benzetilmiştir.`),
    ...sec(`
      “Serçe, kartaldan daha küçüktür ama ondan daha çeviktir.” İki kuş hangi yönlerden karşılaştırılmıştır?|Büyüklük ve çeviklik|Renk ve ses;Yuva ve yumurta;Yaş ve ağırlık|“Daha küçük” ve “daha çevik” sözlerine dikkat et.|bird
      “Yollar buzlandığından belediye ekipleri tuz döktü.” Bu cümlede sonuç hangisidir?|Tuz dökülmesi|Yolların buzlanması;Karın yağması;Yolların kapanması|Buzlanma neden, tuz dökülmesi sonuçtur.
      “Gökdelen, kentin ortasında bir dağ gibi duruyordu.” Gökdelen neye benzetilmiştir?|Dağa|Kente;Buluta;Kuleye|Gökdelen, büyüklüğü yönünden dağa benzetilmiştir.|cityscape
      “Duvardaki resim bana göz kırptı.” Bu cümle neden hayal ürünüdür?|Resimler göz kırpamaz.|Resim çok eskidir.;Duvara resim asılmaz.;Göz kırpmak zordur.|Gerçekte olamayacak bir olay anlatılmıştır.|framed
      “Ata’nın çantası Elif’inkinden ağır, Can’ınkinden hafif.” En ağır çanta kimindir?|Can’ın|Ata’nın;Elif’in|Sıra hafiften ağıra doğru: Elif, Ata, Can.|backpack
      “Seda derse geç kaldı çünkü saati durmuştu.” Geç kalmasının nedeni nedir?|Saatinin durması|Dersin erken başlaması;Yolun uzun olması;Çantasını unutması|“Çünkü” sözcüğünden sonra neden söylenir.|clock
      “Göl, ay ışığında ayna gibi parladı.” Göl hangi özelliğiyle aynaya benzetilmiştir?|Parlaklığıyla|Derinliğiyle;Soğukluğuyla;Büyüklüğüyle|Benzetmede iki varlığın ortak bir özelliği bulunur.
      “Köpek kuyruğunu salladı, kemiğini kemirdi, sonra gazete okudu.” Hangisi hayal ürünüdür?|Gazete okuması|Kuyruğunu sallaması;Kemiğini kemirmesi|Köpekler gazete okuyamaz.|dog
      “Sınıfımızın en uzun boylusu Barış’tır.” Bu cümleden ne anlaşılır?|Kimse Barış’tan uzun değildir.|Barış sınıfın en yaşlısıdır.;Herkes aynı boydadır.;Barış’tan uzun biri vardır.|“En” sözcüğü Barış’ı bütün sınıfla karşılaştırır.
      “Asansör bozulunca üst kata merdivenden çıktık.” Merdiveni kullanmalarının nedeni nedir?|Asansörün bozulması|Merdivenin geniş olması;Spor yapmak istemeleri;Evin alt katta olması|Asansör bozulmasaydı merdiveni kullanmayacaklardı.
      “Bu yılki fındık, geçen yılki kadar bol.” Bu cümleden ne anlaşılır?|İki yılın ürünü birbirine yakındır.|Geçen yıl ürün daha azdı.;Bu yıl ürün daha azdır.;Bu yıl hiç ürün yoktur.|“Kadar” sözcüğü burada eşitlik bildirir.
      “Dedem, sesimi bülbülünkine benzetti.” Dedesine göre çocuğun sesi nasıldır?|Çok güzel|Çok kısık;Çok kalın;Çok sert|Bülbül güzel ötüşüyle tanınır.|bird2`),
  ],
  'tr4-t4-cumlede-anlam': sec(`
    Hangi cümlede eşitlik bildiren bir karşılaştırma vardır?|Ada, Naz kadar hızlı koşar.|Ada, Naz’dan daha hızlı koşar.;Ada çok hızlı koşar.;Ada koşmayı sever.|“Kadar” sözcüğü ikisinin hızının eşit olduğunu bildirir.|running
    “Telefonu kapandı, bu yüzden bizi arayamadı.” Sonucu hangi söz haber verir?|bu yüzden|telefonu;kapandı;arayamadı|“Bu yüzden” sözünden sonra olayın sonucu söylenir.|phone
    “Fırın bugün kapalıydı.” Bu cümlenin nedenini hangi cümle açıklar?|Çünkü fırıncı hastalanmış.|Ama ekmekleri lezzetlidir.;Yarın yine gideceğiz.;Yanında bir manav var.|“Çünkü” ile başlayan cümle nedeni bildirir.|bread
    Hangi benzetme anlamca yanlış kurulmuştur?|taş gibi yumuşak|tüy gibi hafif;ipek gibi parlak;gece gibi karanlık|Taş serttir. Benzetme ortak bir özelliğe dayanmalıdır.
    “Ekin 8, Defne 10, Umut 12 yaşında.” Hangi karşılaştırma doğrudur?|Defne, Ekin’den büyüktür.|Umut, Defne’den küçüktür.;En büyükleri Ekin’dir.;Ekin ile Umut yaşıttır.|10, 8’den büyüktür.
    Hangi cümlede önce sonuç, sonra neden söylenmiştir?|Gülüyordu çünkü iyi haber almıştı.|İyi haberi alınca güldü.;Üşüdüğü için battaniye aldı.;Yorulduğundan hemen oturdu.|Gülmesi sonuç, iyi haber alması nedendir.
    “Yıldızlar, göğe serpilmiş inciler gibiydi.” Bu cümlede ne neye benzetilmiştir?|Yıldızlar incilere|İnciler yıldızlara;Gökyüzü inciye;Gece gökyüzüne|“Gibi” sözcüğünden önceki varlık, kendisine benzetilendir.|star
    Hangi cümlede hayal ürünü bir olay anlatılmıştır?|Dağlar bize el salladı.|Dağların tepesi karlıydı.;Dağa iki saatte çıktık.;Dağ köyünde kaldık.|Dağlar el sallayamaz.|mountain
    “Gibi” sözcüğü hangi cümlede benzetme yapmıştır?|Kar pamuk gibi yumuşaktı.|Saat üç gibi buluşalım.;Eve geldiği gibi yattı.;Yağmur dinecek gibi.|Kar, yumuşaklığı yönünden pamuğa benzetilmiştir.|snowflake
    “Van Gölü ülkemizin en büyük gölüdür.” Bu cümlede hangi anlam vardır?|Karşılaştırma|Benzetme;Neden-sonuç;Hayal ürünü anlatım|“En” sözcüğü gölü ötekilerle karşılaştırır.
    “Az uyuyan kişi ertesi gün dikkatini toplayamaz.” Dikkatin dağılmasının nedeni nedir?|Az uyumak|Ertesi günün gelmesi;Çok çalışmak;Erken kalkmak|Neden: az uyumak. Sonuç: dikkatin dağılması.|sleepy
    “Güneş bize gülümsedi.” Bu olay gerçek bir ifadeyle nasıl anlatılır?|Güneş bulutların arasından çıktı.|Güneş kahkaha attı.;Güneş bize seslendi.;Güneş uykusundan uyandı.|Güneş gülümseyemez ama bulutların arasından görünebilir.|cloudsun`),
  'tr4-t4-dogru-yanlis': sec(`
    “Fare, filden küçüktür.” cümlesi için hangisi yanlıştır?|Cümlede benzetme vardır.|Cümlede karşılaştırma vardır.;Cümlede iki hayvan anılmıştır.;Cümle gerçek bir bilgidir.|İki hayvan büyüklük yönünden karşılaştırılmıştır, benzetme yoktur.|elephant
    Hangi iki olay arasında neden-sonuç ilişkisi vardır?|Cam kırıldı – içerisi soğudu|Kuş öttü – masa boyandı;Salı geldi – kalem düştü;Kitap kalın – hava açık|Soğuk hava kırılan camdan içeri girer.
    “Ece hızlı koştuğu için birinci oldu.” Kerem “Neden, Ece’nin birinci olmasıdır.” dedi. Hatası nedir?|Nedeni sonuçla karıştırmıştır.|Bir benzetme yapmıştır.;Hayal ürünü konuşmuştur.;İki kişiyi karşılaştırmıştır.|Neden hızlı koşmak, sonuç birinci olmaktır.|medal
    Hangi sözcük karşılaştırma yaparken kullanılmaz?|çünkü|en;daha;kadar|“Çünkü” nedeni bildirir.
    “Çiftçinin elleri ağaç kabuğu gibiydi.” Eller nasıl anlatılmıştır?|Sert ve pürüzlü|Yumuşak ve küçük;Islak ve soğuk;Temiz ve beyaz|Ağaç kabuğu sert ve pürüzlüdür.|farmer
    “Tilki ile karga çay içip dertleşti.” Böyle bir cümleye en çok nerede rastlarız?|Masal kitabında|Haber bülteninde;Yemek tarifinde;Telefon rehberinde|Hayvanların konuşması hayal ürünüdür.|fox
    “Balık sudan çıkınca …” Cümleyi hangisi gerçek bir sonuçla tamamlar?|soluk alamaz|dans eder;şarkı söyler;yürüyüp gider|Balıklar suda solunum yapar. Öteki sonuçlar hayal ürünüdür.|fish
    Hangi cümlede olayın nedeni söylenmemiştir?|Ablam sabah yürüyüşe çıktı.|Tozdan dolayı hapşırdı.;Acıktığından sofraya oturdu.;Lamba yanmadığı için göremedik.|Bu cümle “Neden?” sorusuna cevap vermez.
    “Göl suyu … berraktı.” Boşluğa hangisi gelirse benzetme yapılmış olur?|cam gibi|dünden daha;bugün de;oldukça|Su, saydamlığı yönünden cama benzetilir.|droplet
    “Kağan’ın kitabı 80, Lara’nınki 120 sayfa.” Hangi karşılaştırma yanlıştır?|Kağan’ın kitabı daha çok sayfalıdır.|Lara’nın kitabı daha çok sayfalıdır.;Kitapların sayfa sayısı farklıdır.;Kağan’ınkinin sayfası daha azdır.|80, 120’den küçüktür.|book
    “Çok terledi.” ve “Su içti.” Bu cümleler neden-sonuç kuracak biçimde nasıl birleşir?|Çok terlediği için su içti.|Çok terledi ama su içmedi.;Su içtiği için çok terledi.;Su içmeden önce terledi.|Terlemek neden, su içmek sonuçtur.
    Hangi olay gerçek hayatta yaşanabilir?|Kedi dolabın üstüne çıktı.|Kedi araba kullandı.;Kedi şiir yazdı.;Kedi bulutta uyudu.|Kediler yüksek yerlere tırmanabilir.|cat`),
  'tr4-t4-okuma-cumle-2': [
    ...oku('Tohum Takası|seedling|Kasabamızda yerli tohumları korumak amacıyla bir takas şenliği düzenlendi. Şenliğe elli iki çiftçi katıldı. Nazlı Nine domates tohumlarını ücretsiz dağıttı. Bana kalırsa en hoş köşe onunkiydi. Görevli, “Tohumları kuru yerde saklarsanız gelecek yıl da ekebilirsiniz.” dedi. Biz de iki paket tohum aldık.', `
      Tohum Takası metnine göre tohumların gelecek yıl ekilebilmesi neye bağlıdır?|Kuru yerde saklanmasına|Suda bekletilmesine;Parayla satılmasına;Hemen ekilmesine|“Saklarsanız” sözü koşul bildirir.
      Tohum Takası metnindeki hangi bilgi nesneldir?|Şenliğe elli iki çiftçi katıldı.|En hoş köşe Nazlı Nine’ninkiydi.;Şenlik çok eğlenceliydi.;En güzel tohum domatesinkiydi.|Katılanların sayısı sayılarak kanıtlanabilir.`),
    ...sec(`
      “Lale, kardeşi uyanmasın diye kapıyı yavaşça kapattı.” Lale’nin amacı nedir?|Kardeşini uyandırmamak|Kapıyı kırmamak;Odayı ısıtmak;Dışarı çıkmak|“Diye” sözcüğü burada amaç bildirir.|sleepy
      “Yalnız biletini gösterenler müzeye girebilir.” Müzeye girmenin koşulu nedir?|Bilet göstermek|Erken gelmek;Fotoğraf çekmek;Kalabalık olmak|Bilet yoksa müzeye girilemez.|classical
      “Geçen salı Emir, sahada topu ustaca sürdü.” “Nasıl?” sorusunun cevabı hangisidir?|ustaca|geçen salı;Emir;sahada|“Geçen salı” ne zaman, “sahada” nerede sorusunun cevabıdır.|ball
      “Bu romanı elimden bırakamadım, harikaydı!” Yazan kişi bize neyi bildiriyor?|Kendi görüşünü|Romanın sayfa sayısını;Romanın fiyatını;Romanın yazarını|“Harika” bir beğeni sözüdür, kişiden kişiye değişir.|openbook
      “Şelale kırk metreden dökülür. Görüntüsü büyüleyicidir.” Hangisi ölçülerek kanıtlanabilir?|Kırk metreden dökülmesi|Görüntüsünün büyüleyici olması;Herkesi mutlu etmesi;En güzel şelale olması|Yükseklik ölçülebilir, güzellik ölçülemez.
      “Trene yetişmek üzere yola çıktık.” “Üzere” sözcüğü cümleye hangi anlamı katmıştır?|Amaç|Karşılaştırma;Benzetme;Koşul|Yola çıkmalarının amacı trene yetişmektir.|train
      Arzu “Dedemlerin köyünde.” diye cevap verdi. Ona hangi soru sorulmuştur?|Yazı nerede geçirdin?|Tatile kiminle gittin?;Köyden ne zaman döndün?;Neden geç kaldın?|“Köyünde” sözü yer bildirir.
      “Hülya ile Oya pazar günü parkta çöp topladı.” Bu cümlede hangi sorunun cevabı yoktur?|Neden?|Kim?;Nerede?;Ne zaman?|Çöpü hangi nedenle topladıkları söylenmemiştir.|trash
      “Hava güneşliyse pikniğe, yağmurluysa müzeye gideceğiz.” Yağmur yağarsa ne olur?|Müzeye gidilir.|Pikniğe gidilir.;Evde kalınır.;Gezi ertesi güne kalır.|Gidilecek yer hava koşuluna bağlanmıştır.|umbrella`),
  ],
  'tr4-t4-amac-kosul': sec(`
    “Yarışmayı kazanmak … her gün çalıştı.” Boşluğa hangisi gelirse amaç bildirilir?|amacıyla|kadar;yerine;gibi|“Amacıyla” sözü bir işin hangi hedefle yapıldığını bildirir.|target
    “İçin” sözcüğü hangi cümlede amaç bildirir?|Denizi görmek için tepeye çıktı.|Hasta olduğu için yattı.;Kar yağdığı için yol kapandı.;Geç kaldığı için koştu.|Öteki cümlelerde “için” neden bildirir.
    “Gözlüğünü takarsan yazıyı okuyabilirsin.” Bu cümleden ne anlaşılır?|Gözlüksüz yazıyı okuyamıyor.|Yazıyı çok uzun buluyor.;Yazıyı ezbere biliyor.;Okuma yazma bilmiyor.|Okuyabilmesi gözlük takma koşuluna bağlıdır.|glasses
    Hangi cümlede koşul bildirilmemiştir?|Dün akşam konsere gittik.|Bilet bulursak gideriz.;Hava iyiyse çıkarız.;Erken biterse ararım.|Bu cümlede olmuş bir olay anlatılır, koşul yoktur.
    “Kedimiz çok sevimli.” Aynı kedi için nesnel bir cümle hangisidir?|Kedimiz üç yaşında.|Kedimiz dünyanın en tatlısı.;Kedimiz pek şirin.;Kedimiz bence çok akıllı.|Yaş herkes için aynıdır, beğeniye göre değişmez.|cat
    “…, kek güzel kabarır.” Cümle koşul bildirecek biçimde nasıl tamamlanır?|Hamuru iyi çırparsan|Hamuru iyi çırptığı için;Hamuru çırpmak amacıyla;Hamuru çırptıktan sonra|“-sa, -se” eki koşul bildirir.|cake
    “Dedem, torunları eğlensin diye ağaca salıncak kurdu.” Salıncağın kurulma amacı nedir?|Torunları eğlendirmek|Ağacı süslemek;İpi denemek;Bahçeyi kapatmak|“Diye” sözcüğü amacı bildirir.
    Hangi söz, arkasından kişisel bir görüş geleceğini gösterir?|bana kalırsa|ölçümlere göre;takvime göre;sayılara göre|Ölçüm, takvim ve sayılar kanıt bildirir. “Bana kalırsa” görüş bildirir.
    “Bu elma 150 gram.” cümlesinin doğru olup olmadığını nasıl anlarız?|Elmayı tartarak|Tadına bakarak;Rengine bakarak;Arkadaşımıza sorarak|Nesnel bilgiler ölçülerek ya da sayılarak kanıtlanır.|apple
    “Kütüphaneden kitap almak için üye olmak gerekir.” Kitap almanın koşulu nedir?|Üye olmak|Hızlı okumak;Kitap satın almak;Akşam gelmek|Üye olmayan kişi kitap alamaz.|books
    “Ağaç dört metre boyunda. Erikleri de enfes.” Bu iki cümle için hangisi doğrudur?|İlki nesnel, ikincisi özneldir.|İlki öznel, ikincisi nesneldir.;İkisi de nesneldir.;İkisi de özneldir.|Boy ölçülebilir. Lezzet ise kişiden kişiye değişir.|tree
    “Sinemaya gitmek üzere evden çıktı.” Aynı anlam ilişkisi hangi cümlede vardır?|Su almak için durdu.|Suyu bitince durdu.;Su bulursa durur.;Su gibi akıp gitti.|İki cümlede de yapılan işin amacı söylenmiştir.`),
  'tr4-t4-olay-sirasi': [
    ...sira(`
      Kardan adam: neden–sonuç sırasına göre diz.|Gece boyunca kar yağdı > Bahçe karla kaplandı > Çocuklar kardan adam yaptı > Güneşte kardan adam eridi|Kar yağmasa kardan adam yapılamazdı.|snowman
      Unutulan musluk: neden–sonuç sırasına göre diz.|Musluk açık unutuldu > Lavabo suyla doldu > Su yere taştı > Halı sırılsıklam oldu|Her olay bir sonrakine yol açmıştır.|water2
      Buğdaydan ekmeğe: oluş sırasına göre diz.|Tarladan buğday biçildi > Buğday öğütülüp un oldu > Undan hamur yoğruldu > Hamur fırında ekmek oldu|Un olmadan hamur, hamur olmadan ekmek olmaz.|wheat
      Dedemin gözlüğü: olayları oluş sırasına göre diz.|Dedem gazete okumak istedi > Gözlüğünü bulamadı > Bütün evi birlikte aradık > Gözlük başının üstündeymiş|Arama, gözlüğün bulunamamasının sonucudur.|glasses
      Ağrıyan diş: neden–sonuç sırasına göre diz.|Toprak çok şeker yedi > Dişlerini fırçalamadı > Bir dişi çürüdü > Diş hekimine gitti|Bakımsızlık çürüğe, çürük de hekime gitmeye neden oldu.|tooth
      Elmanın öyküsü: oluş sırasına göre diz.|Ağaç çiçek açtı > Arılar çiçeklere kondu > Çiçekler meyveye döndü > Elmalar kızardı|Önce çiçek, sonra meyve oluşur.|apple
      Cümleyi kur: önce neden, sonra sonuç gelsin.|Yol kapandığı > için > servis > geç geldi.|Yolun kapanması neden, servisin gecikmesi sonuçtur.|bus
      Cümleyi kur: önce koşul, sonra sonuç gelsin.|Erken > kalkarsak > güneşin > doğuşunu izleriz.|“Kalkarsak” sözü koşul bildirir.|sunrise`),
    ...sec(`
      “Sis bastı. Uçak geç kalktı. Yolcular geç vardı.” Olayları başlatan neden hangisidir?|Sis basması|Uçağın geç kalkması;Yolcuların geç varması;Uçağın inmesi|Öteki iki olay sisin sonucudur.|airplane
      “Bisikletimin lastiği patladı. … Eve yürüyerek döndüm.” Araya hangi cümle gelebilir?|Bisikleti süremedim.|Bisikletle hızla indim.;Eve varınca dinlendim.;Bisikletle yarışı kazandım.|Lastiğin patlaması bisikleti kullanılamaz duruma getirmiştir.|bicycle
      Hangi cümlede olaylar önce neden, sonra sonuç sırasıyla verilmiştir?|Acıktı, yemek yedi.|Yemek yedi çünkü acıkmıştı.;Islandı çünkü şemsiyesi yoktu.;Güldü çünkü fıkra duymuştu.|“Çünkü”den sonra neden gelir, bu cümlelerde sonuç öndedir.
      “Fırtına bir ağacı devirdi. Ağaç yolu kapattı.” Bunun sonucunda ne olabilir?|Araçlar başka yoldan gider.|Fırtına yeni başlar.;Ağaç ertesi gün büyür.;Yolda trafik hızlanır.|Kapalı yoldan araç geçemez.|car
      “Buzdolabının kapısı gece boyunca açık kaldı.” En olası sonuç hangisidir?|Yiyecekler bozulur.|Yiyecekler pişer.;Yiyecekler çoğalır.;Mutfak temizlenir.|Yiyecekler soğuk kalmazsa bozulur.|milk
      “Kuşlar pencereye doluştu.” Bu olayın nedeni hangisi olabilir?|Pencereye yem koymuştuk.|Kuşlar doyunca uçtu.;Kuşların resmini çektik.;Yemlik bomboş kaldı.|Neden, sonuçtan önce gerçekleşir.|bird
      “Günü takvime yazdım, böylece unutmadım ve zamanında gittim.” En son olan nedir?|Zamanında gitmesi|Takvime yazması;Günü unutmaması;Takvimi alması|Yazmak neden, unutmamak ve zamanında gitmek sonuçtur.|calendar`),
  ],
  'tr4-t4-oznel-dy': sec(`
    “Oya dün okula bisikletle gitti.” cümlesinde “bisikletle” hangi sorunun cevabıdır?|Nasıl?|Nerede?;Ne zaman?;Neden?|Okula nasıl gitti? Bisikletle.|bicycle
    Bir gazeteci haberinde hangi cümleyi kullanmalıdır?|Yarışa otuz kişi katıldı.|Yarış bence sıkıcıydı.;En güzel yarış buydu.;Yarışı izlemek pek zevkliydi.|Haberlerde kanıtlanabilen, nesnel bilgiler verilir.|newspaper
    Hangi cümledeki yargı kişiden kişiye değişir?|Kışın en güzel yemek çorbadır.|Çorba kaşıkla içilir.;Bir yılda dört mevsim vardır.;Bir gün yirmi dört saattir.|“En güzel” sözü bir beğeni bildirir.
    “Düzenli sularsan fidan tutar.” cümlesi için hangisi yanlıştır?|Cümlede benzetme vardır.|Cümlede koşul vardır.;Koşul, düzenli sulamaktır.;Sonuç, fidanın tutmasıdır.|Cümlede bir şey başka bir şeye benzetilmemiştir.|seedling
    “Param yeterse alacağım.” diyen kişi için hangisi söylenebilir?|Alıp almayacağı kesin değildir.|Onu kesinlikle alacaktır.;Onu almaktan vazgeçmiştir.;Onu çoktan satın almıştır.|Satın alması, parasının yetmesi koşuluna bağlıdır.|coin
    Hangi söz “Neden?” sorusuna cevap verir?|acıktığı için|hızlı hızlı;akşamüstü;lokantada|Hızlı hızlı nasıl, akşamüstü ne zaman, lokantada nerede sorusunun cevabıdır.
    Aynı oda için söylenen hangi cümle özneldir?|Bu oda çok ferah.|Bu odanın iki penceresi var.;Bu oda üst katta.;Bu odanın duvarı beyaz.|Ferah bulmak kişinin görüşüdür. Ötekiler görülerek kanıtlanır.
    “Uykusu geldiği için yattı.” cümlesinde hangi anlam ilişkisi vardır?|Neden-sonuç|Amaç-sonuç;Koşul-sonuç;Karşılaştırma|Uykusunun gelmesi neden, yatması sonuçtur. “İçin” her zaman amaç bildirmez.
    “Öğretmenler odasında.” cevabı hangi soruya verilmiş olabilir?|Müdür Bey nerede?|Müdür Bey kim?;Müdür Bey ne zaman geldi?;Müdür Bey neden geldi?|Cevap bir yer bildirmektedir.|school
    İki arkadaş “en hoş renk” konusunda anlaşamıyor. Bunun nedeni nedir?|Beğeninin kişiye göre değişmesi|Renklerin sayılamaması;Renklerin adının olmaması;Birinin yalan söylemesi|Öznel yargılar kanıtlanamaz, herkesin görüşü farklı olabilir.|palette
    “Geri getirmen şartıyla kitabı alabilirsin.” Kitabı alan kişi ne yapmalıdır?|Kitabı geri getirmelidir.|Kitabı satın almalıdır.;Kitabı başkasına vermelidir.;Kitabı ezberlemelidir.|“Şartıyla” sözü koşul bildirir.|book
    Hangi cümlenin doğruluğu ölçülerek gösterilebilir?|Masa bir metre uzunluğunda.|Masa çok şık duruyor.;Masa odaya pek yakıştı.;Masayı görenler beğenir.|Uzunluk metreyle ölçülür. Öteki cümleler görüş bildirir.|ruler`),
}
