/** 3. SINIF MATEMATİK, 1. ada (sayılar ≤ 999, yuvarlama, tek-çift, tahmin) ek soruları; sınırlar: docs/meb-kitaplar/analiz/matematik-3.md §3 */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY3T1: Record<string, Gen[]> = {
  'my3-t1-rakamla-yaz': [
    ...sec(`
    Naz, “dört yüz yedi” sayısını 470 diye yazdı. Doğru yazılış hangisidir?|407|47;704;477|4 yüzlük, 0 onluk, 7 birlik vardır: 407.|memo
    “Altı yüz elli” sayısını yazarken birler basamağına hangi rakam gelir?|0|5;6;1|Bu sayıda birlik yoktur. Birler basamağına 0 yazılır: 650.
    Hangi okunuş ile yazılış birbirine uymaz?|dokuz yüz on: 901|üç yüz dört: 304;iki yüz yirmi: 220;beş yüz altmış bir: 561|Dokuz yüz on, 910 diye yazılır. 901 ise dokuz yüz birdir.
    Bir tiyatro salonunda yedi yüz otuz koltuk var. Kapıdaki levhaya hangi sayı yazılmalı?|730|703;713;370|7 yüzlük ve 3 onluk vardır, birlik yoktur: 730.|theater
    Hangi sayıyı rakamla yazarken 0 kullanırız?|altı yüz beş|altı yüz on beş;altı yüz elli beş;altı yüz yirmi beş|Altı yüz beşte onluk yoktur. Onlar basamağına 0 yazılır: 605.
    Rakamla yazınca üç rakamı da aynı olan sayı hangisidir?|dört yüz kırk dört|dört yüz dört;dört yüz on dört;dört yüz kırk|Dört yüz kırk dört, 444 diye yazılır.
    Beş yüz ile kırk dokuzu birleştirip tek bir sayı yazarsak hangisi olur?|549|594;509;945|500 + 49 = 549. 5 yüzlük, 4 onluk ve 9 birlik vardır.
    “Bin” sayısını rakamla yazarken kaç tane 0 kullanırız?|3|2;1;4|Bin, 1000 diye yazılır. İçinde üç tane 0 vardır.`),
    ...sira(`Okunuşu verilen sayıları küçükten büyüğe sırala.|yüz sekiz > yüz seksen > sekiz yüz bir > sekiz yüz on|Rakamla yazınca 108, 180, 801 ve 810 olur.|numbers`),
    ...dy(`
    -Sekiz yüz üç sayısı rakamla 830 diye yazılır.|Sekiz yüz üçte onluk yoktur, doğru yazılış 803’tür.
    +İki yüz on iki sayısını yazarken 2 rakamını iki kez kullanırız.|İki yüz on iki, 212 diye yazılır. İki tane 2 vardır.`),
  ],
  'my3-t1-bloklar': [
    ...sec(`
    30 onluk blok kaç yüzlük blok eder?|3|30;300;10|10 onluk 1 yüzlük eder. 30 onlukta 3 tane 10 onluk vardır.
    4 yüzlük ile 6 birlik aldık, hiç onluk almadık. Hangi sayı oldu?|406|460;46;604|400 + 6 = 406. Onluk olmadığı için onlar basamağı 0’dır.
    Mert’in 5 yüzlük, 12 onluk ve 3 birlik bloğu var. Blokların hepsi kaç eder?|623|515;523;632|12 onluk 120 eder. 500 + 120 + 3 = 623.
    285 sayısını göstermek için hangi blokları alırız?|2 yüzlük, 8 onluk, 5 birlik|2 yüzlük, 5 onluk, 8 birlik;8 yüzlük, 2 onluk, 5 birlik;5 yüzlük, 8 onluk, 2 birlik|285 = 200 + 80 + 5
    370 sayısını yalnız onluk bloklarla göstermek istiyoruz. Kaç onluk gerekir?|37|73;7;370|3 yüzlük 30 onluktur. 30 + 7 = 37 onluk gerekir.
    Defne 436 için 4 yüzlük, 6 onluk ve 3 birlik aldı. Hatası nedir?|Onluk ile birlik sayısını karıştırdı|Yüzlük bloğu eksik aldı;Birlik blokları hiç almadı;Yüzlükleri onluk saydı|436’da 3 onluk ve 6 birlik vardır.|thinking
    Bloklarla 618 yaptık, sonra 2 onluk daha ekledik. Yeni sayı kaçtır?|638|620;818;628|2 onluk 20 eder. 618 + 20 = 638.
    950 sayısını gösteren bloklardan 3 yüzlüğü kaldırdık. Kaç kaldı?|650|920;947;350|3 yüzlük 300 eder. 950 − 300 = 650.`),
    ...sira(`Blokları, gösterdikleri sayı küçükten büyüğe olacak biçimde sırala.|9 birlik > 2 onluk > 15 onluk > 2 yüzlük|Bu bloklar 9, 20, 150 ve 200 sayılarını gösterir.`),
    ...dy(`
    +100 tane birlik blok, 1 yüzlük bloğa eşittir.|10 birlik 1 onluk, 10 onluk 1 yüzlük eder.
    -25 onluk blok, 205 sayısını gösterir.|20 onluk 200, 5 onluk 50 eder. Sayı 250’dir.`),
  ],
  'my3-t1-karsilastir': [
    ...sec(`
    4□5 < 425 ifadesinin doğru olması için kutuya hangi rakam gelebilir?|1|2;3;9|415, 425’ten küçüktür. Öteki rakamlarla sayı 425 ya da daha büyük olur.
    7□0 sayısının 770’ten büyük olması için kutuya ne yazarız?|8|7;5;6|780 > 770 olur. Kutuya 7 yazarsak sayılar eşit olur.
    508 > 580 ifadesi neden yanlıştır?|580’in onlar basamağı daha büyüktür|580’in yüzler basamağı daha büyüktür;508 ile 580 birbirine eşittir;508’in birler basamağı 0’dır|Yüzlükler eşittir, onlara bakarız: 8, 0’dan büyüktür. Bu yüzden 508 < 580 olur.
    Mavi kutuda 346, sarı kutuda 364 boncuk var. Hangisi doğrudur?|Sarı kutuda daha çok boncuk var|Mavi kutuda daha çok boncuk var;İki kutudaki boncuklar eşit;Mavi kutuda 364 boncuk var|Yüzlükler eşit, 6 onluk 4 onluktan çoktur: 364 > 346.
    289, 298, 829 ve 892 sayılarının en büyüğü hangisidir?|892|829;298;289|Yüzler basamağı 8 olan iki sayı vardır. 892’nin onluğu daha büyüktür.
    Aşağıdaki ifadelerden hangisi doğrudur?|605 < 650|605 > 650;605 = 650;650 < 605|Onlar basamağında 0, 5’ten küçüktür: 605 < 650.
    Hangi karşılaştırma yanlış yapılmıştır?|712 < 702|399 < 400;840 > 804;555 = 555|712’de 1 onluk vardır, 702’de onluk yoktur: 712 > 702.
    3 yüzlük ve 4 onluk ile 340 sayısının arasına hangi işaret gelir?|=|<;>|300 + 40 = 340 olduğu için iki taraf eşittir.
    Kitap toplama kampanyasında Çınar Okulu 478, Papatya Okulu 487, Yıldız Okulu 480 kitap topladı. En az kitabı kim topladı?|Çınar Okulu|Papatya Okulu;Yıldız Okulu|478’in onlar basamağı 7’dir, ötekilerde 8’dir. En küçük sayı 478’dir.|books`),
    ...dy(`
    +Üç basamaklı iki sayıdan yüzler basamağı büyük olan daha büyüktür.|Karşılaştırmaya en büyük basamaktan, yani yüzlerden başlarız.
    -Rakamlarının toplamı büyük olan sayı her zaman daha büyüktür.|199’un rakamları toplamı 19, 200’ünki 2’dir. Ama 200 daha büyüktür.`),
  ],
  'my3-t1-sirala': [
    ...sec(`
    312 < □ < 318 ifadesinde kutuya hangi sayı gelebilir?|315|321;310;308|Sayı 312’den büyük, 318’den küçük olmalıdır.
    205, 250, □, 520 sayıları küçükten büyüğe sıralı. Boş yere hangisi gelir?|502|525;245;200|Sayı 250 ile 520 arasında olmalıdır.
    640, 604, 460, 406 sayıları nasıl sıralanmıştır?|Büyükten küçüğe|Küçükten büyüğe;Onar onar azalarak;Yüzer yüzer azalarak|Her sayı bir öncekinden küçüktür ama azalma miktarı aynı değildir.
    731, 317, 713 ve 371 sayılarını küçükten büyüğe sıralarsak ikinci sırada hangisi olur?|371|317;713;731|Sıralama 317, 371, 713, 731 olur.
    480 sayısı hangi iki sayının arasındadır?|470 ile 490|481 ile 490;460 ile 470;490 ile 500|480, 470’ten büyük ve 490’dan küçüktür.
    Umut sayıları küçükten büyüğe 118, 181, 108, 811 diye dizdi. Hangi sayı yanlış yerde?|108|118;181;811|108 en küçük sayıdır, en başta olmalıdır.
    2, 0 ve 7 rakamlarını birer kez kullanarak yazılan en küçük üç basamaklı sayı kaçtır?|207|270;702;720|Yüzler basamağına 0 gelemez. En küçük rakam 2 yazılır, sonra 0 ve 7 gelir.
    3, 9 ve 5 rakamlarıyla, birer kez kullanarak en büyük hangi sayı yazılır?|953|935;593;539|Rakamları büyükten küçüğe dizeriz: 953.`),
    ...sira(`
    Kitapları sayfa sayısı en az olandan başlayarak sırala.|Masal: 96 > Şiir: 124 > Gezi: 142 > Roman: 214|96 iki basamaklıdır, en küçüğüdür. Sonra 124 < 142 < 214 gelir.|books
    Oyuncuları en yüksek puandan başlayarak sırala.|Ada: 905 > Efe: 890 > Nil: 809 > Can: 799|Önce yüzlere, eşitse onlara bakarız: 905 > 890 > 809 > 799.|trophy`),
    ...dy(`+Soldan sağa büyüyen bir sayı doğrusunda 450, 405’in sağında yer alır.|450 daha büyüktür, bu yüzden daha sağdadır.`),
  ],
  'my3-t1-yuvarla-yuzluk': [
    ...sec(`
    Hangi sayı en yakın yüzlüğe yuvarlanınca 500 olur?|468|438;551;559|468’in onlar basamağı 6’dır, bir sonraki yüzlüğe yuvarlanır.
    En yakın yüzlüğe yuvarlanınca 300 olan en küçük sayı kaçtır?|250|251;299;301|250’nin onlar basamağı 5’tir, 300’e yuvarlanır. 249 ise 200’e yuvarlanır.
    En yakın yüzlüğe yuvarlanınca 600 olan en büyük sayı kaçtır?|649|650;600;699|649’un onlar basamağı 4’tür, 600’e yuvarlanır. 650 ise 700’e yuvarlanır.
    820 sayısı hangi iki yüzlüğün arasındadır?|800 ile 900|700 ile 800;900 ile 1000;600 ile 700|820, 800’den büyük ve 900’den küçüktür.
    Kübra 362’yi en yakın yüzlüğe yuvarlayıp 300 buldu. Sonuç neden yanlıştır?|Onlar basamağı 5’ten büyüktür|Birler basamağı 5’ten küçüktür;Yüzler basamağı 3’tür;Sayı üç basamaklıdır|Onlar basamağı 6 olduğu için sonraki yüzlüğe, 400’e yuvarlanır.
    Bir sayıyı en yakın yüzlüğe yuvarlarken hangi basamağa bakarak karar veririz?|Onlar basamağına|Birler basamağına;Yüzler basamağına|Onlar basamağı 5’ten küçükse sayı kendi yüzlüğüne yuvarlanır.
    Bir müzeyi 879 kişi gezdi. En yakın yüzlüğe yuvarlarsak yaklaşık kaç kişi deriz?|900|800;870;880|879’un onlar basamağı 7’dir. 900’e yuvarlanır.|classical
    En yakın yüzlüğe yuvarlanınca hangi sayı ötekilerden farklı sonuç verir?|742|751;780;820|742, 700’e yuvarlanır. Ötekilerin hepsi 800’e yuvarlanır.
    7□8 sayısı yüzlüğe yuvarlanınca 800 oluyor. Kutuda hangi rakam olabilir?|6|4;2;0|Onlar basamağı 5 ya da daha büyük olmalıdır: 768.`),
    ...dy(`
    +96 sayısı en yakın yüzlüğe yuvarlanınca 100 olur.|96, 100’e çok yakındır. Onlar basamağı 9’dur.
    -450 sayısı en yakın yüzlüğe yuvarlanınca 400 olur.|Onlar basamağı 5 ise sonraki yüzlüğe yuvarlarız: 500.`),
  ],
  'my3-t1-tek-cift': [
    ...sec(`
    38□ sayısının çift olması için kutuya hangi rakam yazılabilir?|6|7;5;9|386’nın birler basamağı 6’dır, bu yüzden çifttir.
    245’ten hemen sonra gelen çift sayı hangisidir?|246|247;244;250|245 tektir. Ondan sonra gelen 246 çifttir.
    Hangi gruptaki sayıların hepsi tektir?|17, 231, 905|17, 230, 905;16, 231, 905;17, 231, 904|17, 231 ve 905’in birler basamakları 7, 1 ve 5’tir.
    47 öğrenci ikişerli sıra olursa ne olur?|1 öğrenci eşsiz kalır|Kimse eşsiz kalmaz;2 öğrenci eşsiz kalır;7 öğrenci eşsiz kalır|47 tek sayıdır. 23 çift oluşur, 1 öğrenci kalır.|friends
    Bir sokağın sol yanındaki evler 1, 3, 5 diye numaralanıyor. Hangi ev sol yandadır?|89 numara|88 numara;90 numara;98 numara|Sol yandaki evlerin numarası tektir. 89 tek sayıdır.|houses
    300 ile 310 arasında kaç tane tek sayı vardır?|5|4;6;10|301, 303, 305, 307 ve 309 tektir.
    Bir sayının tek mi çift mi olduğunu anlamak için hangi basamağına bakarız?|Birler|Onlar;Yüzler|Birler basamağındaki rakam çiftse sayı da çifttir.
    5, 8 ve 3 rakamlarıyla yazılan sayılardan hangisi çifttir?|538|583;853;385|538’in birler basamağı 8’dir. Ötekiler 3 ya da 5 ile biter.
    Ece “732 tektir, çünkü 7 ve 3 tek” dedi. Ona ne söylersin?|Çifttir, birler basamağı 2’dir|Tektir, yüzler basamağı 7’dir;Tektir, onlar basamağı 3’tür;Çifttir, üç basamaklıdır|Yalnız birler basamağına bakarız. 2 çift olduğu için 732 de çifttir.`),
    ...sira(`Art arda gelen çift sayıları küçükten büyüğe sırala.|396 > 398 > 400 > 402|Çift sayılar ikişer ikişer artar.|numbers`),
  ],
  'my3-t1-tek-cift-dy': [
    ...dy(`
    +Art arda gelen iki sayıdan biri tek, öteki çifttir.|24 çift, 25 tektir. Sayarken tek ve çift sayılar sırayla gelir.
    -Onlar basamağı çift olan her sayı çifttir.|27’nin onlar basamağı 2’dir ama birler basamağı 7 olduğu için 27 tektir.`),
    ...sec(`
    En küçük üç basamaklı tek sayı hangisidir?|101|100;103;111|En küçük üç basamaklı sayı 100’dür ama çifttir. Sonraki sayı 101 tektir.
    Hangi cümle yanlıştır?|571 çift sayıdır|570 çift sayıdır;573 tek sayıdır;572 çift sayıdır|571’in birler basamağı 1’dir, sayı tektir.
    Hangi cümle doğrudur?|Tek sayıya 1 eklenince çift olur|Çift sayıya 1 eklenince çift olur;Tek sayıya 2 eklenince çift olur;Çift sayıya 2 eklenince tek olur|7 tektir. 7 + 1 = 8 olur, 8 çifttir.
    64 cevizi iki çocuk eşit paylaştı, hiç ceviz artmadı. Bu bize neyi gösterir?|64’ün çift olduğunu|64’ün tek olduğunu;32’nin tek olduğunu;64’ün 3 basamaklı olduğunu|İkiye eşit paylaşılan ve artanı olmayan sayılar çifttir.
    Yumurtalar ikişer ikişer dizilince 1 tanesi açıkta kaldı. Kaç yumurta olabilir?|29|28;30;26|1 yumurta açıkta kaldıysa sayı tektir.|egg
    Üç basamaklı en büyük çift sayı hangisidir?|998|999;990;988|999 tektir. Bir önceki sayı 998 çifttir.
    İki basamaklı bir çift sayıyım. Rakamlarım aynı, 60 ile 80 arasındayım. Kaçım?|66|77;68;88|66 ve 77’nin rakamları aynıdır. Çift olan 66’dır.|detective
    Hangi sayıyı 2’ye bölersek kalan 0 olur?|70|71;73;77|Çift sayılar 2’ye bölününce artan olmaz. 70 çifttir.
    Bir çift sayıdan başlayıp ikişer ikişer ileri sayarsak hangi sayıları söyleriz?|Yalnız çift sayıları|Yalnız tek sayıları;Bir tek, bir çift sayı|Çift sayıya 2 eklenince sonuç yine çift olur: 14, 16, 18.
    Boşluğa ne gelir? “Birler basamağı 1, 5 ya da 9 olan sayılar … sayılardır.”|tek|çift;iki basamaklı;üç basamaklı|1, 5 ve 9 tek rakamlardır. Bu rakamlarla biten sayılar da tektir.`),
  ],
  'my3-t1-tahmin': [
    ...sec(`
    Salonda her sırada 10 sandalye var. 7 sıra dolu, bir sıra da yarıya kadar dolu. Yaklaşık kaç kişi var?|75|50;100;35|7 sıra 70 kişi eder. Yarım sırada yaklaşık 5 kişi vardır.|seat
    Bir avuca yaklaşık 12 fasulye sığıyor. 5 avuç fasulye yaklaşık kaç tanedir?|60|20;100;35|12’yi 5 kez toplarız: 60 eder.
    Kavanozda 64 ceviz var. Selin 50, Kaan 62, Eylül 80, Tuna 70 tahmin etti. En yakın tahmin kimin?|Kaan’ın|Selin’in;Eylül’ün;Tuna’nın|62 ile 64 arasında yalnız 2 fark vardır.|jar
    Kutuda 80 düğme olduğunu tahmin ettim, sayınca 73 çıktı. Aradaki fark kaçtır?|7|17;3;13|80 − 73 = 7
    Dolu bir rafta 30 kitap var. Aynı boydaki ikinci raf yarıya kadar dolu. İki rafta yaklaşık kaç kitap var?|45|30;60;90|Yarım rafta yaklaşık 15 kitap vardır. 30 + 15 = 45.|books
    Sınıfta 28 öğrenci var, herkesin bir çantası var. Çanta sayısı için hangi tahmin mantıklıdır?|Yaklaşık 30|Yaklaşık 3;Yaklaşık 60;Yaklaşık 90|28, 30’a çok yakındır.|backpack
    Zeynep sepette önce 10 elmanın kapladığı yere baktı. Bunu neden yaptı?|Kalanları onarlı düşünmek için|Elmaların tadını anlamak için;Elmaları tek tek saymak için;Sepetin rengini görmek için|10 elmanın yerini bilirsek sepette kaç onluk olduğunu tahmin edebiliriz.|apple`),
    ...sira(`Bir kavanozdaki düğmeler için tahmin çalışmasını sırala.|Düğmelere göz gezdir > Tahminini yaz > Düğmeleri say > Sonuçla tahmini karşılaştır|Önce tahmin ederiz, sonra sayarak tahminimizi sınarız.|jar`),
    ...dy(`
    -Tahmin etmek, nesneleri tek tek saymak demektir.|Tahminde saymadan, yaklaşık bir sayı söyleriz.
    +Tahminimiz sayım sonucuna eşit çıkabilir.|Tahmin az, çok ya da tam isabetli olabilir.
    -Tahmin ile sonuç farklıysa sayımda mutlaka hata vardır.|Tahmin yaklaşık bir sayıdır, sonuçtan farklı çıkması doğaldır.`),
  ],
}
