/** 3. SINIF FEN · 2. ünite (Canlılar Dünyasına Yolculuk) ek soruları — FB.3.2.1, FB.3.2.2, FB.3.2.3; mikroskobun parçaları, tür/âlem terimleri ve mantar çeşitleri yoktur */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN3U2: Record<string, Gen[]> = {
  'fen3-u2-canli-cansiz': [...sec(`
    Pilli oyuncak köpek yürüyor ve havlıyor. Neden canlı değildir?|Beslenmez, büyümez, üremez|Rengi gerçeğine benzemez;Gerçeğinden küçüktür;Sesi çok yüksek çıkar|Canlı olmak için hareket yetmez. Canlılar beslenir, büyür, solunum yapar ve ürer.|robot
    Bir varlığın canlı olduğunu anlamak için hangi soruyu sormayız?|Rengi güzel mi?|Büyüyor mu?;Besleniyor mu?;Tepki veriyor mu?|Renk hem canlılarda hem cansızlarda bulunur, ayırt etmeye yaramaz.|magnifier
    Aras “Ağaç yürümüyor, demek ki cansız.” dedi. Hatası nedir?|Bitkilerin de hareket ettiğini unutmak|Ağacı çok uzun sanmak;Ağacın kaç yaprağı olduğunu hiç saymamak;Ağacın adını bilmemek|Bitkiler yer değiştirmez ama Güneş’e yönelir, uzar, sarılır.|tree
    Kardan adam büyüyor gibi görünebilir. Bu, canlıların büyümesinden neden farklıdır?|Biz kar ekleyince büyür|Kardan adam yavaş büyür;Kardan adam gece büyür;Kardan adam çok yemek yer|Canlılar beslenerek kendileri büyür. Kardan adama karı biz ekleriz.|snowman
    Deniz kıyısında yan yana üç varlık var: yengeç, çakıl taşı, martı. Hangisi cansızdır?|Çakıl taşı|Yengeç;Martı;Üçü de canlıdır|Yengeç de martı da hayvandır. Taş canlılık özelliği göstermez.|crab
    Hangi ikili yalnız canlılardan oluşur?|Papatya ve karınca|Bulut ve kuş;Kedi ve sandalye;Çimen ve taş|Papatya da karınca da büyür, beslenir ve ürer.|ant
    Boşluğu doldur: “Akarsu hareket eder ama … için cansızdır.”|üremediği ve büyümediği|çok ıslak ve serin olduğu;sesi çıktığı;bazen durulduğu|Yalnız hareket etmek canlı olmak için yeterli değildir.|water2`), ...dy(`
    -Kışın yapraklarını döken ağaç artık cansızdır.|Ağaç kışın da yaşar, ilkbaharda yeniden yaprak açar.`)],

  'fen3-u2-canlilar-dunyasi': sec(`
    Bitkiler için hangi cümle doğrudur?|Başka canlılara besin olurlar|Toprağı yiyerek beslenirler;Yalnız bahçelerde yaşarlar;Hepsi aynı boya kadar büyür|Birçok hayvan bitkilerle beslenir. Bitkiler ise besinini kendisi üretir.|seedling
    Canlıları gruplara ayırmak neden işimize yarar?|Onları daha kolay tanırız|Onları daha hızlı büyütürüz;Sayılarını azaltırız;Yerlerini değiştiririz|Bir canlının grubunu bilince benzerlerini ve özelliklerini kolayca öğreniriz.
    Mantarlarla ilgili hangi cümle yanlıştır?|Bütün mantarlar güvenle yenir|Mantarlar canlıdır;Bazı mantarlar zehirlidir;Mantarlar ağaç gövdesinde olabilir|Bazı mantarlar zehirlidir. Doğada gördüğümüze dokunmayız.|mushroom
    Bir gruba balık, tavuk ve keçi yazıldı. Bu grubun adı ne olabilir?|Hayvanlar|Suda yaşayanlar;Bitkiler;Uçan canlılar|Üçü de farklı yerlerde yaşar ama hepsi hayvandır.|fish
    Keçi ot, aslan et yer. Ayı ise hem et hem ot yer. Bundan ne anlarız?|Hayvanların beslenmesi farklıdır|Bütün hayvanlar yalnız ot ile beslenir;Hayvanlar besin yemez;Et yiyen hayvan yoktur|Hayvanlar aynı grupta olsa da farklı besinler yer.|bear
    Panoda “Bitkiler” tabağına çimen, papatya, kaktüs ve kurbağa yapıştırıldı. Hangisi yanlış yerde?|Kurbağa|Çimen;Papatya;Kaktüs|Kurbağa hayvandır, “Hayvanlar” tabağına yapıştırılmalıdır.|frog
    Boşluğu doldur: “Ağaç, solunumunu … ve gövdesiyle yapar.”|yaprakları|taşları;meyve suyu;gölgesi|Bitkiler de solunum yapar.|leaf
    Hangi canlı çıplak gözle görülemeyecek kadar küçüktür?|Su damlasındaki minik canlı|Bahçedeki karınca;Yaprakta gezen küçük uğur böceği;Çiçekteki arı|Bazı canlılar o kadar küçüktür ki onları ancak mikroskopla görürüz.|microbe
    Bir canlı besinini kendisi üretiyor, tohumla çoğalıyor. Hangi gruptadır?|Bitkiler|Hayvanlar;Mantarlar;Mikroskopla görülebilen canlılar|Kendi besinini üretmek ve tohumla çoğalmak bitkileri tanımamızı sağlar.|sunflower`),

  'fen3-u2-mikroskop-masasi': [...sec(`
    Lamın üzerine kapatılan küçük ve ince cam hangisidir?|Lamel|Büyüteç;Damlalık;Bardak|Lamel, örneğin üstünü örten küçük camdır.|microscope
    Suyu lamın üzerine damla damla koymak için ne kullanırız?|Damlalık|Makas;Kepçe;Süzgeç|Damlalıkla az miktarda suyu kolayca aktarırız.|droplet
    Lam ve lameli tutarken neden dikkatli oluruz?|Cam oldukları için|Çok ağır oldukları için;Pahalı göründükleri için;Yapışkan oldukları için|İnce cam kolay kırılır ve elimizi kesebilir.|glass
    Lam yere düşüp kırıldı. Ne yaparsın?|Dokunmam, öğretmenime söylerim|Parçaları elimle toplar, çöpe atarım;Ayağımla iterim;Kimseye söylemem|Kırık cam eli keser. Toplamayı bir büyüğe bırakırız.|raisedhand
    Büyüteç ile mikroskop arasındaki fark nedir?|Mikroskop çok daha küçükleri gösterir|Büyüteç yalnız gece kullanılır;Mikroskop yalnız sesleri duyurur;Büyüteç canlıları olduğundan küçük gösterir|Büyüteç karıncayı büyütür. Gözle görülmeyenler için mikroskop gerekir.|magnifier
    Vazo dibindeki suyu mikroskopta inceleyen Ahu ne görebilir?|Çok küçük canlılar|Uzaktaki yıldızlar;Suyun sıcaklığı;Suyun sesi|Bekleyen suda gözle görülmeyen çok küçük canlılar yaşar.|microscope
    Mikroskop icat edilmeden önce insanlar neyi bilmiyordu?|Gözle görülmeyen canlıları|Ağaçların yavaş yavaş büyüdüğünü;Kuşların uçtuğunu;Balıkların yüzdüğünü|Mikroskop sayesinde yepyeni bir canlı grubu tanındı.
    Hangisini görmek için mikroskoba gerek yoktur?|Kelebeğin kanadındaki renkler|Su damlasındaki minik canlılar;Topraktaki gözle görülmeyen canlılar;Havadaki çok küçük canlılar|Kelebeğin renklerini gözümüzle görebiliriz.|butterfly
    İnceleme bitti. Gördüklerimizi neden hemen çizeriz?|Unutmadan kaydetmek için|Mikroskop dinlensin diye;Su çabuk kurusun diye;Kalem alışsın diye|Çizim de bir veri kaydetme yoludur.|pencil
    Su örneğini inceledik, masayı topladık. Şimdi ne yapmalıyız?|Ellerimizi sabunla yıkamalıyız|Yıkanmamış elimizle yemek yemeliyiz;Gözümüzü ovuşturmalıyız;Vazo suyunu içmeliyiz|Bekleyen suda gözle görülmeyen canlılar olabilir.
    Boşluğu doldur: “Mikroskopla görülebilen canlılar suda, toprakta, … ve canlıların vücudunda yaşar.”|havada|Güneş’te;ateşte;camın içinde|Bu canlılar çevremizin her yerinde bulunabilir.
    Ali lameli kapatmadan önce ne yapmış olmalı?|Suyu lama damlatmış olmalı|Gördüğünü çizmiş olmalı;Lamı yıkayıp kaldırmış olmalı;Raporu bitirmiş olmalı|Lamel, damlanın üstüne kapatılır. Önce damla gerekir.
    Bir su damlasında 3, başka bir damlada 5 minik canlı görüldü. İki damlada toplam kaç canlı görüldü?|8|2;15;5|3 ile 5 toplanınca 8 eder.|microbe
    Hangi eşleştirme yanlıştır?|Lam: Suyu çeken araç|Mikroskop: Büyüten araç;Lamel: Üste kapatılan cam;Damlalık: Damla bırakan araç|Lam, örneğin konduğu uzun camdır. Suyu çeken araç damlalıktır.
    Grup arkadaşın mikroskoba bakmak için sıra bekliyor. Ne yaparsın?|İncelememi bitirip sırayı veririm|Mikroskobu saklarım;Onu iterek uzaklaştırırım;Bütün ders ben bakarım|Araçları paylaşınca herkes gözlem yapabilir.|friends`), ...sira(`
    Bir su örneğini hazırlamayı sırala.|Lamı düz masaya koy > Üstüne su damlat > Lameli yavaşça kapat > Mikroskoba yerleştir|Örnek hazır olmadan mikroskoba konmaz.
    İnceleme sonrasını sırala.|Gördüğünü çiz > Araçları öğretmenine ver > Masayı temizle > Ellerini yıka|Son iş el temizliğidir.|soap
    Büyükten küçüğe sırala.|Kedi > Serçe > Karınca > Mikroskopla görülen canlı|En küçüğünü ancak mikroskop yardımıyla görürüz.`), ...dy(`
    -Gözümüzle göremiyorsak orada canlı yoktur.|Çok küçük canlıları gözümüz göremez, mikroskop gösterir.`)],

  'fen3-u2-duyular-birlikte': sec(`
    Gözün kapalı, eline pamuk verildi. Yumuşak olduğunu hangi organınla anlarsın?|Deri|Göz;Kulak;Burun|Deri yumuşak, sert, sıcak ve soğuğu algılar.|hand
    Parkta simit yiyen Ege, kuş sesi dinliyor. Hangi iki duyusunu kullanıyor?|Tatma ve işitme|Yalnız görme;Görme ve dokunma;Yalnız koklama|Simidin tadını diliyle, kuş sesini kulağıyla algılar.|bird
    Yusufçuğun gözleri binlerce küçük gözden oluşur. Bu ona ne kazandırır?|Birçok yönü aynı anda görmeyi|Çok hızlı koşmayı;Kokuları çok uzaktan daha iyi almayı;Su altında uyumayı|Yusufçuk önünden geçen böceği kolayca fark eder.|eyes
    Sinekkapan bitkisi yaprağına sinek konunca ne yapar?|Yaprağını kapatır|Yaprağını döker;Ses çıkarır;Yer değiştirir|Yapraktaki tüyler dokunmayı algılar, bitki tepki verir.|bug
    Hangi işte koklama duyusu bizi tehlikeden korur?|Yanık kokusunu fark etmek|Zil sesini duymak;Kırmızı ışığı görmek;Sivri ucu hissetmek|Yanık kokusu yangının habercisi olabilir.|nose
    Boşluğu doldur: “Çevremizdeki ses, koku, ışık gibi etkilere … denir.”|uyaran|besin;döngü;mineral|Duyu organlarımız uyaranları algılar, biz de tepki veririz.
    Portakalı görmeden tanımak istiyorsun. En iyi hangi ikili işe yarar?|Koklama ve dokunma|Görme ve işitme;İşitme ve görme;Yalnız işitme|Kokusu ve pürüzlü kabuğu portakalı ele verir.|orange
    Gözü bağlı Yaren, burnu açıkken üzümü bildi, burnu kapalıyken bilemedi. Neyi öğrendi?|Kokunun tadı tanımaya yardım ettiğini|Kokunun tadı tanımayı hep zorlaştırdığını;Gözün tat aldığını;Kulağın koku aldığını|Tat ve koku duyusu birlikte çalışır.|grapes
    Göz sağlığı için hangi davranış doğrudur?|Ekrana ara verip uzağa bakmak|Öğle vakti Güneş’e çıplak gözle bakmak;Kirli elle gözü ovmak;Karanlıkta ekran izlemek|Ekrana uzun süre bakmak gözü yorar.|eye
    Nehir’in kulağı ağrıyor. En doğru davranış hangisidir?|Büyüğüyle doktora gitmek|Kulağına çubuk sokmak;Yüksek sesle müzik açmak;Ağrıyı kimseye söylememek|Duyu organımız hastalanınca doktora gideriz.|stethoscope
    “Kedi karanlıkta fare arıyor.” Kedi fareyi bulmak için hangi duyuyu kullanmaz?|Tatma|İşitme;Koklama;Görme|Kedi dinler, koklar ve bakar. Fareyi aramak için tat almaz.|cat`),

  'fen3-u2-dongu-sirala': [...sira(`
    Yumurtadan çıkıştan başlayarak kaplumbağanın yaşam döngüsünü sırala.|Yumurtadan yavru çıkar > Yavru beslenip büyür > Yetişkin kaplumbağa olur > Yumurtlar|Yetişkin yumurtlayınca döngü yeniden başlar.|turtle
    Doğumdan başlayarak koyunun yaşam döngüsünü sırala.|Kuzu doğar > Annesinden süt emer > Otlayarak büyür > Kendi yavrusu olur|Koyun yavrusunu doğurur ve sütle besler.|sheep
    Ekimden başlayarak mısırın yaşam döngüsünü sırala.|Mısır tanesi ekilir > Topraktan filiz çıkar > Bitki uzar, koçan verir > Olgun taneler ayrılır|Ayrılan taneler yeniden ekilebilir.
    Çekirdekten başlayarak şeftali ağacının yaşam döngüsünü sırala.|Çekirdek toprağa düşer > Küçük bir fidan çıkar > Ağaç büyür, çiçek açar > Meyvesi olgunlaşır|Meyvenin içindeki çekirdek yeni bir ağaç olabilir.|tree
    Yumurtlamadan başlayarak ördeğin yaşam döngüsünü sırala.|Ördek yumurtlar > Yumurtadan yavru çıkar > Yavru yüzüp beslenerek büyür > Yetişkin ördek olur|Yetişkin ördek yumurtlar ve döngü sürer.|duck
    Çimlenmeden başlayarak ayçiçeğinin yaşam döngüsünü sırala.|Çekirdek çimlenir > Filiz uzar > Tomurcuk oluşur > Çiçek açar > Yeni çekirdekler olgunlaşır|Ayçiçeğinin tohumu, yediğimiz çekirdektir.|sunflower`), ...sec(`
    Yaşam döngüsü neden çember gibi çizilir?|Yeni canlılarla yeniden başladığı için|Canlılar yuvarlak olduğu için;Dünya döndüğü için;Çizmesi kolay olduğu için|Yavrular büyür, çoğalır ve döngü sürer.
    Güvercin döngüsünü çizen Tuna “tohum” resmi de ekledi. Neden yanlıştır?|Güvercin yumurtadan çıkar|Güvercin tohum yemez;Tohum çok küçüktür;Tohum kuşlara zararlıdır|Tohumdan bitkiler çıkar, güvercin yavrusu ise yumurtadan çıkar.|bird2
    Yavru güvercin yumurtadan yeni çıktı. Onu kim besler?|Anne ve babası|Başka kuşlar;Komşu kediler;Hiç beslenmez|Yavru ilk günlerde uçamaz, anne babası besler.|bird
    Fide aşamasındaki salatalıktan ne bekleriz?|Büyüyüp çiçek açmasını|Yumurta bırakmasını;Hemen tohum olmasını;Tekrar tohuma girmesini|Fide büyür, sarı çiçek açar, sonra salatalık verir.|seedling
    Boşluğu doldur: “Salatalığın içindeki tohumlar yeni … oluşturur.”|bitkiler|yumurtalar;taşlar;yavrular|Tohumlar ekilince yeni salatalık bitkileri çıkar.
    Hangi aşama kedinin yaşam döngüsünde yoktur?|Yumurtadan çıkmak|Doğmak;Büyümek;Yavrulamak|Kedi yavrusunu doğurur, yumurtlamaz.|cat
    Fasulyenin filizini gören Beren sıradaki aşamayı merak ediyor. Ne olacak?|Yaprakları çoğalacak|Kuruyup tohum olacak;Hemen fasulye verecek;Toprağa geri dönecek|Filiz önce büyür ve yapraklanır, ürün sonra gelir.|seedling
    Kuzu ile fidanın yaşam döngüsünde hangisi ortaktır?|İkisi de büyür|İkisi de süt emer;İkisi de çiçek açar;İkisi de yürür|Büyüme her canlının döngüsünde vardır.|sheep
    Bahçedeki yaşlı ağaç kurudu ama dibinde küçük fidanlar var. Bu neyi gösterir?|Yeni canlılarla yaşamın sürdüğünü|Ağaçların hiç ölmediğini;Fidanların cansız olduğunu;Döngünün bittiğini|Yaşlı canlı ölür, yavruları döngüyü sürdürür.|tree2`), ...dy(`
    -Bütün canlıların yaşam döngüsü aynı sürede tamamlanır.|Marul birkaç ayda, zeytin ağacı yüzyıllarda yaşamını tamamlar.
    +Bir canlının yavrusu büyüyünce kendisi de çoğalabilir.|Böylece yaşam döngüsü yeniden başlar.`)],

  'fen3-u2-yumurta-tohum': sec(`
    Yılan, güvercin ve kaplumbağa hangi yönden birbirine benzer?|Yavruları yumurtadan çıkar|Yavrularını sütle beslerler;Tohumla çoğalırlar;Kendi besinlerini üretirler|Üçünün de yavrusu yumurtadan çıkar.
    Kümeste 6 yumurtadan 4 civciv çıktı. Kaç yumurta henüz açılmadı?|2|4;6;10|6’dan 4 çıkarılınca 2 kalır.|chick
    “Kuzu yumurtadan çıktı.” cümlesini düzelt.|Kuzuyu annesi doğurdu|Kuzu tohumdan çıktı;Kuzu fideden büyüdü;Kuzu yuvadan uçtu|Koyunlar yavrularını doğurur.|sheep
    Erik çekirdeğini toprağa gömen Mira ne olmasını bekler?|Bir fidan çıkmasını|Bir civciv çıkmasını;Bir taş oluşmasını;Çekirdeğin uçmasını|Çekirdeğin içindeki tohumdan yeni bir bitki çıkar.|seedling
    Yumurta ile tohum hangi yönden birbirine benzer?|İkisinden de yeni canlı çıkabilir|İkisi de ağaçta büyür;İkisi de toprağa ekilir;İkisinden de kuş çıkar|Yumurtadan yavru, tohumdan bitki gelişir.|egg
    Annesinin sütüyle beslenen yavru hangisidir?|Buzağı|Civciv;Kaplumbağa yavrusu;Güvercin yavrusu|İnek doğurur ve yavrusu buzağıyı sütüyle besler.|cow
    Hangi üçlü tohumla çoğalan canlılardan oluşur?|Marul, mısır, ayçiçeği|Kaz, mısır, inek;Yılan, marul, tavuk;Koyun, domates, kaz|Bu üç bitkinin de yeni bitkisi tohumundan çıkar.|sunflower
    Boşluğu doldur: “Akbaş köpeği yavrularını …”|doğurur|yumurtlar;tohumlar;eker|Köpekler yavrularını doğurarak çoğalır.|dog`),

  'fen3-u2-kim-ne-kadar': [...sira(`
    Ömrü kısa olandan uzun olana sırala.|Marul > Güvercin > Kaplumbağa > Zeytin ağacı|Marul en çok bir yıl, zeytin ağacı yüzlerce yıl yaşar.|hourglass
    Ömrü uzun olandan kısa olana sırala.|Zeytin ağacı > Kaplumbağa > Akbaş köpeği > Marul|Kaplumbağa yaklaşık 80, akbaş 10–15 yıl yaşar.|hourglass2`), ...sec(`
    Akbaş köpeği ortalama kaç yıl yaşar?|10–15 yıl|1–2 yıl;80–90 yıl;500 yıl|Akbaş yaklaşık güvercin kadar yaşar.|dog
    2 yaşındaki bir güvercin en çok 15 yıl yaşarsa önünde kaç yıl vardır?|13 yıl|17 yıl;12 yıl;15 yıl|15’ten 2 çıkarılınca 13 kalır.|bird2
    Dedesi doğduğunda dikilen zeytin ağacı hâlâ yaşıyor. Bu şaşırtıcı mı?|Hayır, zeytin çok uzun yaşar|Evet, zeytin bir yıl yaşar;Evet, ağaçlar yaşlanamaz;Hayır, ağaçlar canlı değildir|Zeytin ağaçları insanlardan çok daha uzun yaşayabilir.|tree
    Güvercin yavrusu yaklaşık ne zaman kendi yemini yemeye başlar?|1 aylıkken|1 günlükken;5 yaşında;10 yaşında|Önce anne babası besler, sonra kendi yer.|bird
    İlkbaharda ekilen marul yazın sofraya geldi. Bu, marul hakkında ne söyler?|Kısa sürede büyür|Hiç büyümez;Yüz yıl yaşar;Yumurtadan çıkar|Marulun yaşamı birkaç ay ile bir yıl arasında sürer.|salad
    Kaplumbağa 80, güvercin 15 yıl yaşarsa aradaki fark kaç yıldır?|65|95;75;55|80’den 15 çıkarılınca 65 kalır.|turtle
    Hangi soru yaşam süresiyle ilgilidir?|Kaplumbağa kaç yıl yaşar?|Kaplumbağa ne yer?;Kaplumbağa nerede uyur?;Kaplumbağa ne renktir?|“Kaç yıl” sözü bize süreyi sorar.|turtle
    Bir ağaç 500 yaşında. Kaç yüzyıldır yaşıyor?|5|50;500;1|100 yıl bir yüzyıldır. 500 yılda 5 tane yüzyıl vardır.|tree2
    Küçük bir kaplumbağa, iri bir akbaş köpeğinden daha uzun yaşayabilir. Bundan ne anlarız?|Ömür yalnız boya bağlı değildir|İri hayvanlar her zaman uzun yaşar;Bütün canlılar eşit süre yaşar;Küçük canlılar hiç yaşlanmaz|Kaplumbağa yaklaşık 80, akbaş 10–15 yıl yaşar.|turtle
    Boşluğu doldur: “Yaşam süreleri farklı olsa da her canlı doğar, büyür, … ve ölür.”|çoğalır|uçar;yüzer;uyur|Çoğalma, yaşam döngüsünün ortak aşamasıdır.
    Ela’nın köpeği 12 yaşında. Köpeklerin ömrünü bilen Ela ne düşünür?|Köpeğim yaşlandı, iyi bakmalıyım|Köpeğim daha yeni doğdu;Köpeğim 80 yıl daha yaşar;Köpeğim bitki gibi büyür|Köpekler ortalama 10–15 yıl yaşar. 12 yaş ileri bir yaştır.|dog`), ...dy(`
    -Yavru canlı ile yetişkini her zaman aynı büyüklüktedir.|Canlılar beslenip büyür. Yavru akbaş 2–3 kg gelirken yetişkini çok daha ağır olur.
    +Bir bitkinin ömrü, bir hayvanınkinden uzun olabilir.|Zeytin ağacı birçok hayvandan daha uzun yaşar.`)],
}
