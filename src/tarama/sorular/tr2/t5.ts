/** 2. sınıf Türkçe · 5. Tema: Yeteneklerimizi Tanıyoruz. Özgün sorular ve metinler; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  anlama: { ad: 'Okuduğunu anlama', meb: ['T.O.2.3.b', 'T.O.2.3.c'], etk: 'okuma-topac' },
  sozcuk: { ad: 'Sözcüklerin anlamı', meb: ['T.Y.2.3.b', 'T.Y.2.2.f'], etk: 'sozluk' },
  kesme: { ad: 'Kesme işareti', meb: ['T.Y.2.3.ğ'], etk: 'kesme' },
  satir: { ad: 'Heceler ve satır sonu', meb: ['T.Y.2.3.g'], etk: 'satir-sonu' },
  yazim: { ad: 'Büyük harf ve noktalama', meb: ['T.Y.2.3.f', 'T.Y.2.3.ğ'], etk: 'hangi-isaret' },
  mektup: { ad: 'Mektup ve tebrik', meb: ['T.Y.2.1.c'], etk: 'mektup' },
  sira: { ad: 'Yönerge, olay ve cümle sırası', meb: ['T.K.2.2.e', 'T.K.2.3.e'], etk: 'sirala' },
  plan: { ad: 'Konuşma ve yazma hazırlığı', meb: ['T.K.2.1.f', 'T.K.2.3.b', 'T.Y.2.4.a'], etk: 'konusma-plani' },
}

const TEF: Metin = { metin: { title: 'Umut’un Tefi', text: 'Umut boş kutulara vurarak ritim tutmayı çok severdi. Bir gün ablası ona eski bir tef verdi. Umut tefi ilk çaldığında sesler birbirine karıştı. Ama vazgeçmedi, her akşam on dakika çalıştı. Bir ay sonra okuldaki şenlikte sahneye çıktı. Arkadaşları onun ritmine alkışla eşlik etti.' } }
const ATOLYE: Metin = { metin: { title: 'Sanat Atölyesinde', text: 'Asya ile Kerem hafta sonları sanat atölyesine gidiyor. İkisinin de en sevdiği konu hayvanlar. Asya kilden minik kaplumbağalar hazırlıyor. Kerem ise büyük kâğıtlara atlar çiziyor. Asya sessizce çalışıyor, Kerem çizerken şarkı mırıldanıyor. İşleri bitince masalarını birlikte temizliyorlar.' } }
const ZIL: Metin = { metin: { title: 'Zil Nerede?', text: 'Bu oyunda çocuklar halka olur. Ebe, halkanın ortasında gözlerini kapatır. Öbür çocuklar küçük bir zili ses çıkarmadan elden ele dolaştırır. Zil çalarsa ebe sesin geldiği yönü gösterir. Doğru gösterirse zili çaldıran çocuk yeni ebe olur. Yanlış gösterirse ebe değişmez, oyun sürer.' } }
const BEBEK: Metin = { metin: { title: 'Camın Arkasındaki Bebek', text: 'Elif, büyükannesiyle oyuncak müzesine gitti. Dolaplarda tahta atlar ve tenekeden arabalar vardı. Büyükannesi bez bir bebeğin önünde durdu. “Çocukken benim de böyle bir bebeğim vardı.” dedi ve uzun uzun gülümsedi. Eve dönünce Elif, dikiş kutusunu ve eski kumaşları masaya koydu. “Haydi büyükanne, bir tane de birlikte yapalım!” dedi.' } }
const GAZETE: Metin = { metin: { title: 'Can’ın Köşesi', text: 'Sınıfta bir gazete hazırlanıyordu. Zehra haberleri yazacak, Ali resimleri çizecekti. Can, “Benim yeteneğim yok.” diye üzüldü. Zehra, “Herkese çok güzel sorular soruyorsun. Söyleşileri sen yap!” dedi. Can, okulun bahçıvanına çiçekler hakkında sorular sordu. Aldığı cevapları gazeteye yazdı. En çok okunan köşe Can’ın köşesi oldu.' } }

export const TESTLER: Satir[][] = [
  [
    ['anlama', 'Tefi Umut’a kim verdi?', ['Ablası', 'Arkadaşı', 'Öğretmeni'], 'Metinde, ablasının Umut’a eski bir tef verdiği yazıyor.', TEF],
    ['anlama', 'Umut şenliğe kadar ne yaptı?', ['Her akşam tef çaldı.', 'Her akşam şarkı yazdı.', 'Yeni bir tef aradı.'], 'Umut vazgeçmedi ve her akşam on dakika tef çalıştı.', TEF],
    ['anlama', 'Bu metnin konusu nedir?', ['Umut’un tef çalmayı öğrenmesi', 'Umut’un boş kutu biriktirmesi', 'Umut’un arkadaşlarını alkışlaması'], 'Metin, Umut’un ilk denemesinden sahneye çıkışına kadar tef çalmayı öğrenmesini anlatıyor.', TEF],
    ['sozcuk', 'Tuna, okul binasının küçük bir modelini kartondan yaptı.\nTuna’nın yaptığı şeye ne denir?', ['Maket', 'Afiş', 'Müze'], 'Bir şeyin küçültülmüş modeline maket denir.'],
    ['sozcuk', 'Defne, eskiden kullanılan oyuncakları sergilendikleri yerde görmek istiyor.\nDefne nereye gitmelidir?', ['Müzeye', 'Kütüphaneye', 'Tiyatroya'], 'Geçmişten kalan değerli eşyalar müzelerde sergilenir.'],
    ['kesme', '“Panodaki resim … resmi.”\nBoşluğa hangisi yazılmalıdır?', ['Elif’in', 'Elifin', 'Eli’fin'], 'Elif bir kişi adıdır. Özel ada gelen eki kesme işaretiyle ayırırız: Elif’in.'],
    ['kesme', 'Hangi cümlede kesme işareti doğru kullanılmıştır?', ['Yarın İzmir’e gideceğiz.', 'Yarın orman’a gideceğiz.', 'Yarın sinema’ya gideceğiz.'], 'İzmir bir şehrin özel adıdır. “Orman” ve “sinema” özel ad değildir, ekleri ayrılmaz.'],
    ['satir', '“Pencere” sözcüğü satır sonuna sığmadı.\nSözcük nasıl bölünmelidir?', ['pen-cere', 'penc-ere', 'pencer-e'], 'Sözcüğün heceleri pen, ce, re’dir. Sözcüğü yalnız hecelerin arasından böleriz.'],
    ['satir', 'Satır sonunda bölünen sözcüğün ilk parçasından sonra hangi işaret konur?', ['Kısa çizgi (-)', 'Virgül (,)', 'Kesme işareti (’)'], 'Kısa çizgi, sözcüğün alt satırda devam ettiğini gösterir.'],
    ['yazim', 'Nehir sevinçle bağırdı:\n“Yaşasın, uçurtmam havalandı ( )”\nAyraç içine hangi işaret gelmelidir?', ['Ünlem işareti (!)', 'Soru işareti (?)', 'Virgül (,)'], 'Nehir çok seviniyor. Sevinç anlatan cümlenin sonuna ünlem işareti koyarız.'],
    ['yazim', '“Dün akşam zeynep güzel bir türkü söyledi.”\nBu cümlede hangi sözcük büyük harfle başlamalıdır?', ['zeynep', 'akşam', 'türkü'], 'Zeynep bir kişi adıdır. Kişi adları büyük harfle başlar.'],
    ['mektup', 'Yusuf, dedesine mektup yazacak.\nMektubuna nasıl başlamalıdır?', ['Sevgili Dedeciğim,', 'Hoşça kal dedeciğim.', 'Torunun Yusuf'], 'Mektuba, yazdığımız kişiye seslenerek başlarız. Vedayı ve adımızı sona yazarız.'],
    ['sira', 'arkadaşlarıyla – Mert – paylaştı – topunu\nBu sözcüklerle kurulan anlamlı ve kurallı cümle hangisidir?', ['Mert topunu arkadaşlarıyla paylaştı.', 'Mert paylaştı arkadaşlarıyla topunu.', 'Topunu Mert paylaştı arkadaşlarıyla.'], 'Kurallı cümlede yapılan iş en sonda söylenir. Burada yapılan iş “paylaştı” sözcüğüdür.'],
    ['sira', 'Hacer kuklasını tamamlayıp bir gösteri yapacak.\nHacer en son hangisini yapmalıdır?', ['Kuklayı sahnede oynatmak', 'Kuklanın kumaşını kesmek', 'Kuklanın gözlerini dikmek'], 'Önce kumaş kesilir, sonra gözler dikilir. Gösteri, kukla bitince yapılır.'],
    ['plan', 'Ada, sınıfa topaç çevirmeyi anlatacak ve konuşma planı hazırlıyor.\nAda planına hangisini yazmalıdır?', ['Konuşmasının süresini', 'Dinleyicilerin boylarını', 'O günkü hava durumunu'], 'Konuşma planında konu, dinleyiciler, süre ve anahtar sözcükler bulunur.'],
  ],
  [
    ['anlama', 'Asya ile Kerem’in ortak yönü hangisidir?', ['İkisi de hayvanları sever.', 'İkisi de kille çalışır.', 'İkisi de şarkı mırıldanır.'], 'Metinde, ikisinin de en sevdiği konunun hayvanlar olduğu yazıyor.', ATOLYE],
    ['anlama', 'Hangisi yalnız Kerem’in yaptığı bir iştir?', ['Büyük kâğıtlara at çizmek', 'Kilden kaplumbağa yapmak', 'Çalıştığı masayı temizlemek'], 'Atları Kerem çiziyor. Kaplumbağaları Asya yapıyor, masaları ise birlikte temizliyorlar.', ATOLYE],
    ['anlama', 'Bu metin en çok neyi anlatıyor?', ['İki çocuğun atölye çalışmalarını', 'İki çocuğun beslediği hayvanları', 'İki çocuğun birlikte yazdığı şarkıyı'], 'Metin boyunca Asya ile Kerem’in atölyede neler yaptığı anlatılıyor.', ATOLYE],
    ['sozcuk', '“Kaan ıslak … yoğurdu, ona elleriyle kâse biçimi verdi.”\nBoşluğa hangi sözcük gelmelidir?', ['kili', 'camı', 'ipi'], 'Kil, ıslakken yoğrulup biçim verilebilen bir topraktır.'],
    ['sozcuk', 'Sevgi Hanım, yapılacak evlerin planını çiziyor. Odaların yerini belirliyor.\nSevgi Hanım’ın mesleği nedir?', ['Mimar', 'Bahçıvan', 'Veteriner'], 'Binaların planını mimarlar çizer. Bahçıvan bitkilerle, veteriner hayvanlarla ilgilenir.'],
    ['kesme', '“Teyzem … oturuyor.”\nBoşluğa hangisi yazılmalıdır?', ['Mardin’de', 'Mardinde', 'mardin’de'], 'Mardin bir şehir adıdır. Büyük harfle başlar, eki kesme işaretiyle ayrılır.'],
    ['kesme', 'Hangi cümlede kesme işareti unutulmuştur?', ['Selinin kalemi masada kaldı.', 'Kedinin tüyleri yumuşacıktı.', 'Defterin kapağı kırmızıydı.'], 'Selin bir kişi adıdır, doğrusu “Selin’in” olmalıdır. “Kedi” ve “defter” özel ad değildir.'],
    ['satir', 'Hangi sözcük satır sonunda yanlış bölünmüştür?', ['oyu-ncak', 'sin-cap', 'kale-min'], 'Oyuncak sözcüğünün heceleri o, yun, cak’tır. Doğru bölünüş “oyun-cak” olur.'],
    ['satir', 'baç – sak – lam\nBu heceler doğru sıralanırsa hangi oyunun adı oluşur?', ['Saklambaç', 'Körebe', 'Seksek'], 'Heceleri sak, lam, baç diye sıralarız: saklambaç.'],
    ['yazim', 'Eren, arkadaşının maketini gösterdi:\n“Bunu sen mi yaptın ( )”\nAyraç içine hangi işaret gelmelidir?', ['Soru işareti (?)', 'Nokta (.)', 'Virgül (,)'], '“Sen mi yaptın” sözüyle bir şey soruluyor. Soru cümlesi soru işaretiyle biter.'],
    ['mektup', 'Hangisi bir mektubun sonuna yazılır?', ['Hoşça kal, seni özledim.', 'Merhaba Dayıcığım,', 'Sevgili Dayım,'], 'Mektubu veda sözüyle ve güzel bir dilekle bitiririz. Öbürleri başta kullanılan seslenmelerdir.'],
    ['mektup', 'Arkadaşın Ilgaz resim yarışmasında birinci oldu.\nOna göndereceğin karta hangisini yazarsın?', ['Başarını kutlarım!', 'Geçmiş olsun!', 'İyi yolculuklar!'], 'Birinin başarısına sevindiğimizi onu kutlayarak anlatırız.'],
    ['sira', '1. İpin iki ucunu bağla.\n2. İpi ölçüp kes.\n3. Boncukları ipe diz.\nBoncuk kolye yapmak için doğru sıra hangisidir?', ['2 – 3 – 1', '1 – 3 – 2', '3 – 1 – 2'], 'Önce ip kesilir, sonra boncuklar dizilir. Boncuklar düşmesin diye uçlar en son bağlanır.'],
    ['plan', 'Bora bir hikâye yazacak.\nÇalışmak için en uygun yer hangisidir?', ['Aydınlık ve sessiz bir oda', 'Televizyonu açık bir salon', 'Loş ve dağınık bir masa'], 'Yazı yazarken ışığın yeterli, ortamın sessiz ve düzenli olması işimizi kolaylaştırır.'],
    ['plan', 'Eda, birinci sınıflara ip atlama oyununu anlatacak.\nEda nasıl konuşmalıdır?', ['Kolay sözcüklerle, göstererek', 'Zor sözcüklerle, çok hızlı', 'Yere bakarak, fısıldayarak'], 'Dinleyiciler küçük olduğu için kolay sözcükler seçer. Göstererek anlatmak da onlara yardım eder.'],
  ],
  [
    ['anlama', 'Hangi durumda ebe değişir?', ['Ebe, sesin yönünü bilirse', 'Ebe, yanlış yönü gösterirse', 'Zil hiç ses çıkarmazsa'], 'Ebe doğru yönü gösterirse zili çaldıran çocuk yeni ebe olur.', ZIL],
    ['anlama', 'Bu oyunda ebenin en çok neye ihtiyacı vardır?', ['Dikkatle dinlemeye', 'Hızlı koşmaya', 'Uzağı iyi görmeye'], 'Ebenin gözleri kapalıdır. Zilin yerini yalnız dikkatle dinleyerek bulabilir.', ZIL],
    ['anlama', 'Halkadaki çocuklar zili neden ses çıkarmadan dolaştırır?', ['Ebe zilin yerini bulmasın diye', 'Ebe gözlerini açmasın diye', 'Zil yere düşüp kırılmasın diye'], 'Zil çalarsa ebe sesin yönünü anlayabilir. Çocuklar bu yüzden sessiz davranır.', ZIL],
    ['sozcuk', 'Tiyatro kulübü gösteriden önce her gün __prova__ yaptı. Çocuklar rollerini tekrar tekrar oynadı.\nAltı çizili sözcüğün anlamı hangisidir?', ['Gösteriye hazırlık çalışması', 'Gösterinin sonundaki alkış', 'Gösteriye giriş bileti'], 'Çocuklar gösteriden önce rollerini tekrar ediyor. Bu hazırlık çalışmasına prova denir.'],
    ['sozcuk', '“Satranç oynarken her … öncesinde iyice düşünürüm.”\nBoşluğa hangi sözcük gelmelidir?', ['hamle', 'ödül', 'sergi'], 'Oyunda sırası gelen kişinin yaptığı harekete hamle denir.'],
    ['kesme', '“Kaanın kardeşi Bursaya gitti, amcasına sarıldı.”\nBu cümlede kaç sözcükte kesme işareti eksiktir?', ['2', '1', '3'], 'Kaan ve Bursa özel addır: Kaan’ın, Bursa’ya. “Amca” burada özel ad değildir.'],
    ['kesme', 'Kedimizin adı Pamuk.\nHangisi doğru yazılmıştır?', ['Pamuk’un tasması', 'Kedi’nin tasması', 'Tasma’nın rengi'], 'Pamuk, kedinin özel adıdır. “Kedi” ve “tasma” özel ad olmadığı için ekleri ayrılmaz.'],
    ['satir', 'Satır sonuna “arkadaş” sözcüğünün yalnız ilk iki hecesi sığıyor.\nSözcük nasıl bölünmelidir?', ['arka-daş', 'ar-kadaş', 'arkad-aş'], 'Heceler ar, ka, daş’tır. İlk iki hece “arka” olur, “daş” alt satıra geçer.'],
    ['satir', 'Hangi sözcük satır sonunda iki ayrı yerden bölünebilir?', ['tekerlek', 'çember', 'topaç'], 'Tekerlek üç hecelidir: te-kerlek ya da teker-lek. Öbürleri iki hecelidir, tek yerden bölünür.'],
    ['yazim', 'Hangi cümlede noktalama doğrudur?', ['Dedem, “Topaç nerede?” diye sordu.', 'Dedem, “Topaç nerede!” diye sordu.', 'Dedem, “Topaç nerede.” diye sordu.'], 'Dedenin sözü bir sorudur. Bu yüzden tırnak içindeki söz soru işaretiyle biter.'],
    ['yazim', 'Mert defterine şöyle yazdı: “Dün efes’te uzun bir Geziye çıktık.”\nMert bu cümlede neyi düzeltmelidir?', ['“Efes’te” büyük, “geziye” küçük harfle başlamalı', '“Efes’te” büyük, “dün” küçük harfle başlamalı', '“Uzun” büyük, “geziye” küçük harfle başlamalı'], 'Efes bir yerin özel adıdır, büyük harfle başlar. “Gezi” özel ad değildir, cümle içinde küçük yazılır.'],
    ['mektup', 'Rüzgâr, halasına yazdığı mektubu postayla gönderecek.\nMektubun halasına ulaşması için zarfın üstüne ne yazmalıdır?', ['Halasının adını ve adresini', 'Mektubun ilk cümlesini', 'Halasının sevdiği yemekleri'], 'Postacı mektubu zarfın üstündeki ada ve adrese götürür.'],
    ['sira', 'sırayla – çocuklar – ip – atladı\nBu sözcüklerle kurulan anlamlı ve kurallı cümle hangisidir?', ['Çocuklar sırayla ip atladı.', 'Çocuklar ip atladı sırayla.', 'İp sırayla atladı çocuklar.'], 'Yapılan iş “atladı” sözcüğüdür ve kurallı cümlede sonda yer alır.'],
    ['plan', 'Tabloda Nehir’in konuşma planı var.\nNehir konuşmasında hangi cümleyi kullanabilir?', ['Taşları kuyulara tek tek bırakırız.', 'Uçurtmanın ipini yavaşça salarız.', 'Topu arkadaşımıza yuvarlarız.'], 'Planın konusu mangaladır. Taş ve kuyu, plandaki anahtar sözcüklerdir.', { kind: 'tablo', satirlar: [['Bölüm', 'Plan'], ['Konu', 'Mangala oyunu'], ['Dinleyiciler', '2/B sınıfı'], ['Süre', '5 dakika'], ['Anahtar sözcükler', 'taş, kuyu']] }],
    ['plan', 'Atlas, uçurtma yapmayı anlatacak.\nPlanına hangi anahtar sözcükleri yazmalıdır?', ['çıta, ip, kâğıt', 'kumaş, düğme, pamuk', 'tahta, tekerlek, çivi'], 'Anahtar sözcükler konuyla ilgili olmalıdır. Uçurtma çıta, ip ve kâğıtla yapılır.'],
  ],
  [
    ['anlama', 'Büyükanne bez bebeğe bakınca neden gülümsedi?', ['Çocukluğunu hatırladığı için', 'Bebeği kendisi diktiği için', 'Bebeği Elif’e aldığı için'], 'Çocukken onun da böyle bir bebeği varmış. Bebek ona o günleri hatırlatmış.', BEBEK],
    ['anlama', 'Metnin devamında hangisinin olması beklenir?', ['Birlikte bir bebek dikmeleri', 'Müzeden bir bebek almaları', 'Tenekeden bir araba yapmaları'], 'Elif kumaşları ve dikiş kutusunu hazırladı, bebeği birlikte yapmayı önerdi.', BEBEK],
    ['anlama', 'Zehra, Can’ın hangi yeteneğini fark etti?', ['Güzel soru sormasını', 'Güzel resim çizmesini', 'Güzel çiçek yetiştirmesini'], 'Zehra, Can’a herkese çok güzel sorular sorduğunu söyledi.', GAZETE],
    ['anlama', 'Can artık bir yeteneği olduğuna inanıyor.\nBunun nedeni hangisi olabilir?', ['Yaptığı iş çok beğenildiği için', 'Resimleri Ali ile çizdiği için', 'Haberleri Zehra yazdığı için'], 'Can önce yeteneği olmadığını sanıyordu. En çok onun köşesi okununca kendine güvendi.', GAZETE],
    ['sozcuk', 'Hangi durum “Birlikten kuvvet doğar.” sözüne uygundur?', ['Dört arkadaş ağır sandığı el ele verip taşıdı.', 'Selim ağır sandığı tek başına itmeye çalıştı.', 'Dört arkadaş sandığı kim taşıyacak diye tartıştı.'], 'Bu söz, birlikte çalışınca daha güçlü olduğumuzu anlatır.'],
    ['sozcuk', 'Hangi cümlede “tasarlamak” anlamına uygun kullanılmıştır?', ['Mimar, yeni parkı kâğıtta tasarladı.', 'Postacı, mektupları evlere tasarladı.', 'Bahçıvan, çiçekleri suyla tasarladı.'], 'Tasarlamak, yapılacak bir şeyi önceden düşünüp planlamaktır. Mimar da parkın planını yapıyor.'],
    ['kesme', 'Hangi cümlede kesme işareti yanlış kullanılmıştır?', ['Dağ’ın tepesi karla kaplıydı.', 'Ali’nin sesi çok gür çıkıyordu.', 'Konya’nın yolları kalabalıktı.'], '“Dağ” özel ad değildir, “dağın” yazılır. Ali ve Konya ise özel addır.'],
    ['kesme', 'Bir müze etiketi yazılıyor. Ayraçlardan birine kesme işareti gelmeyecek.\nBu ayraç hangisindedir?', ['tahta( )nın rengi', 'Sivas( )ın topacı', 'Hasan( )ın bebeği'], 'Sivas yer adı, Hasan kişi adıdır. “Tahta” özel ad değildir, “tahtanın” yazılır.'],
    ['satir', 'Sergide renkli uçurt-\nmalar vardı. Çocuklar kocam-\nan bir balığa bakıp gü-\nlümsedi.\nBu yazıda hangi sözcük yanlış bölünmüştür?', ['kocaman', 'uçurtmalar', 'gülümsedi'], 'Kocaman sözcüğünün heceleri ko, ca, man’dır. Doğrusu “koca-man” olur.'],
    ['yazim', '“Eyvah, ipimiz koptu ( ) Yeni ipin var mı ( )”\nAyraçlara sırasıyla hangi işaretler gelmelidir?', ['! ve ?', '? ve !', '? ve .'], '“Eyvah” bir telaş anlatır, ünlem gelir. İkinci cümle sorudur, soru işaretiyle biter.'],
    ['yazim', 'Hangi cümlede yazım yanlışı yoktur?', ['Bu yaz Rize’de Leyla ile tanıştım.', 'Bu yaz rize’de Leyla ile tanıştım.', 'Bu yaz Rize’de leyla ile tanıştım.'], 'Rize bir şehrin, Leyla bir kişinin adıdır. İkisi de büyük harfle başlar.'],
    ['mektup', 'Sevgili Nineciğim,\nGönderdiğin topaç için teşekkür ederim. Onu her gün çeviriyorum.\n( … )\nTorunun Kerem\n( … ) yerine hangisi yazılmalıdır?', ['Ellerinden öperim.', 'Merhaba Nineciğim,', 'Sevgili Kerem,'], 'Mektup bitiyor, altında yalnız ad var. Buraya bir veda sözü yakışır.'],
    ['sira', '1. Boş şişeler yan yana dizilir.\n2. …\n3. Devrilen şişeler sayılır.\nOyunun ikinci adımı hangisidir?', ['Top şişelere yuvarlanır.', 'En çok deviren alkışlanır.', 'Şişeler toplanıp kaldırılır.'], 'Şişelerin devrilmesi için önce topun yuvarlanması gerekir. Sayma işi bundan sonra gelir.'],
    ['sira', 'Arda selam verdikten sonra çiçek aldı. Selamdan önce dans etti. Dans etmeden önce de ısındı.\nArda’nın yaptığı üçüncü iş hangisidir?', ['Selam vermek', 'Dans etmek', 'Çiçek almak'], 'Sıra şöyledir: ısındı, dans etti, selam verdi, çiçek aldı.'],
    ['plan', 'Ege’nin planında süre 3 dakikadır. Evde denediğinde konuşması 8 dakika sürdü.\nEge ne yapmalıdır?', ['Konuşmasını kısaltmalı', 'Konuşmasına bilgi eklemeli', 'Anlaşılmayacak kadar hızlanmalı'], 'Konuşma plandaki süreye uymalıdır. Kısaltınca hem süreye uyar hem de anlaşılır konuşur.'],
  ],
]
