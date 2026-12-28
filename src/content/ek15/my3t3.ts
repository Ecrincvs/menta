/** 3. SINIF MATEMATİK, 3. ada (dört işlem) ek soruları; sınırlar: docs/meb-kitaplar/analiz/matematik-3.md §3 */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY3T3: Record<string, Gen[]> = {
  'my3-t3-zihinden': [
    ...sec(`
    Bir sayıya 299 eklemenin kolay yolu hangisidir?|300 ekleyip 1 çıkarmak|300 ekleyip 1 eklemek;200 ekleyip 9 eklemek;200 ekleyip 90 çıkarmak|299, 300’den 1 eksiktir. Fazla eklediğimiz 1’i geri çıkarırız.|bulb
    46 + 28 işlemini onluk ve birliklere ayırdık. Hangisi doğrudur?|60 + 14 = 74|60 + 12 = 72;50 + 14 = 64;60 + 4 = 64|40 + 20 = 60 ve 6 + 8 = 14. Toplam 74 eder.
    Umut 430’dan geriye onar onar 4 kez saydı. Hangi sayıya ulaştı?|390|470;420;380|430, 420, 410, 400, 390 diye sayar.
    27 + 45 + 73 işlemini kolayca yapmak için önce hangi iki sayıyı toplarız?|27 ile 73|27 ile 45;45 ile 73|27 + 73 = 100 eder. Sonra 45 ekleriz: 145.
    Nehir 500 − 198 için önce 500 − 200 = 300 buldu. Şimdi ne yapmalı?|2 eklemeli|2 çıkarmalı;8 çıkarmalı;8 eklemeli|198 yerine 200 çıkardı, yani 2 fazla çıkardı. 300 + 2 = 302.|thinking
    125 TL’lik kitap ile 75 TL’lik defteri kâğıt kullanmadan topla. Kaç TL eder?|200|190;210;175|25 + 75 = 100. 100 daha ekleriz: 200.|book
    360 sayısını 400’e tamamlamak için kaç ekleriz?|40|60;140;50|360 + 40 = 400`),
    ...sira(`264 + 123 işlemini zihinden yapıyoruz. Adımları sırala.|100 ekle: 364 > 20 ekle: 384 > 3 ekle: 387|123’ü 100, 20 ve 3 diye ayırıp sırayla ekleriz.`),
    ...dy(`
    +Bir sayıdan 99 çıkarmak için 100 çıkarıp 1 ekleyebiliriz.|100 çıkarınca 1 fazla çıkarmış oluruz, onu geri ekleriz.
    -350 + 50 işleminin sonucu 355’tir.|50, 5 onluktur. 350 + 50 = 400.`),
  ],
  'my3-t3-terimler': [
    ...sec(`
    Çarpma işleminin sonucuna ne ad verilir?|Çarpım|Çarpan;Bölüm;Toplam|Çarpanları çarpınca çarpımı buluruz.
    Çıkan 80, fark 120 ise eksilen kaçtır?|200|40;120;100|Eksileni bulmak için fark ile çıkanı toplarız: 120 + 80 = 200.
    56 ÷ 8 = 7 işleminde bölüm hangi sayıdır?|7|56;8|56 bölünen, 8 bölen, 7 bölümdür.
    Toplananlar 130 ve 45 ise toplam kaçtır?|175|85;165;185|130 + 45 = 175
    Bölen 6 ise kalan hangi sayı olamaz?|6|5;1;0|Kalan her zaman bölenden küçük olmalıdır.
    Hangisi çıkarma işleminin bir ögesi değildir?|Çarpan|Eksilen;Çıkan;Fark|Çarpan, çarpma işleminde kullanılır.
    Hangi işlem ile sonucunun adı doğru eşleşmiştir?|Bölme: bölüm|Toplama: fark;Çıkarma: çarpım;Çarpma: toplam|Toplamanın sonucu toplam, çıkarmanınki fark, çarpmanınki çarpımdır.
    Boşluğa ne gelir? “Eksilen 90, çıkan 35 ise … 55’tir.”|fark|toplam;çarpım;bölüm|90 − 35 = 55. Çıkarmanın sonucuna fark denir.
    Duru 45 ÷ 9 = 5 işlemi için “Bölünen 9” dedi. Doğrusu hangisidir?|Bölünen 45, bölen 9|Bölünen 5, bölen 45;Bölünen 9, bölen 5;Bölünen 45, bölen 5|Paylaştırılan sayı bölünendir: 45. Kaça böldüğümüzü bölen gösterir: 9.
    Çarpanları 6 ve 7 olan işlemin çarpımı kaçtır?|42|13;48;36|6 × 7 = 42`),
    ...sira(`
    80 − 30 = 50 işlemindeki sayıların adlarını soldan sağa sırala.|Eksilen > Çıkan > Fark|80 eksilen, 30 çıkan, 50 farktır.
    24 ÷ 6 = 4 işlemini soldan sağa okuyoruz. Ögelerin adlarını sırala.|Bölünen > Bölen > Bölüm|24 bölünen, 6 bölen, 4 bölümdür.`),
    ...dy(`
    +Toplananların yeri değişince toplam değişmez.|25 + 12 ile 12 + 25 aynı sonucu verir: 37.
    -Bir bölme işleminde kalan, bölenden büyük olabilir.|Kalan bölenden büyükse bir kez daha bölebiliriz. Kalan hep küçük olur.
    -75 − 25 = 50 işleminde eksilen 25’tir.|Eksilen 75’tir. 25, çıkandır.`),
  ],
  'my3-t3-eldeli': [
    ...sec(`
    365 + 278 işleminde birlikler 5 + 8 = 13 eder. Onlar basamağına kaç elde geçer?|1|3;13;8|13 birlik, 1 onluk ve 3 birliktir. 1 onluk elde olur.
    Rüzgâr 248 + 136 işlemini 374 buldu. Neyi unuttu?|Eldeyi eklemeyi|Birlikleri toplamayı;Yüzlükleri toplamayı;Sıfır yazmayı|8 + 6 = 14, elde 1 vardır. Doğru sonuç 384’tür.|thinking
    Hangi toplama işleminde elde oluşur?|157 + 226|142 + 235;310 + 468;221 + 356|7 + 6 = 13 birlik eder, 1 onluk elde oluşur.
    Kütüphanede 287 masal, 345 hikâye kitabı var. Toplam kaç kitap eder?|632|522;622;532|7 + 5 = 12, 1 + 8 + 4 = 13, 1 + 2 + 3 = 6. Toplam 632.|books
    4□6 + 238 = 704 işleminde kutuya hangi rakam gelir?|6|5;7;8|466 + 238 = 704
    468 sayısının 175 fazlası kaçtır?|643|533;543;633|468 + 175 = 643
    Cumartesi 379, pazar 254 bilet satıldı. İki günde kaç bilet satılmıştır?|633|523;623;533|379 + 254 = 633|theater
    Bir dağcı ilk gün 186 metre, ikinci gün 149 metre tırmandı. Toplam kaç metre tırmandı?|335|325;235;345|186 + 149 = 335|mountain
    Kulaklık 268 TL, kılıf 195 TL. İkisini birlikte alan kaç TL öder?|463|453;363;473|268 + 195 = 463|headphone
    327 + 485 toplamını kontrol etmek için 485 + 327 işlemini yaptık. Kaç bulmalıyız?|812|802;712;822|Toplananların yeri değişince toplam değişmez: 485 + 327 = 812.
    Hangi iki sayının toplamı 500 eder?|267 ile 233|267 ile 243;257 ile 233;277 ile 213|267 + 233 = 500
    Hangi işlemin sonucu en büyüktür?|458 + 267|389 + 298;536 + 177;245 + 469|Sonuçlar sırayla 725, 687, 713 ve 714’tür.`),
    ...sira(`178 + 356 işlemini alt alta yapıyoruz. Adımları sırala.|8 ile 6’yı topla: 14 > 4 yaz, elde 1 > 7, 5 ve 1’i topla: 13 > 3 yaz, elde 1 > 1, 3 ve 1’i topla: 5|Birliklerden başlarız, eldeleri unutmayız: 178 + 356 = 534.`),
    ...dy(`
    +195 + 205 işleminin sonucu 400’dür.|5 + 5 = 10, elde 1. 1 + 9 + 0 = 10, elde 1. 1 + 1 + 2 = 4. Sonuç 400.
    -Eldeli toplamaya yüzler basamağından başlarız.|Birler basamağından başlarız, elde bir sonraki basamağa eklenir.`),
  ],
  'my3-t3-onluk-bozma': [
    ...sec(`
    532 − 218 işleminde 2 birlikten 8 birlik çıkmıyor. Ne yaparız?|1 onluğu bozarız|8’den 2’yi çıkarırız;Birler basamağına 0 yazarız;1 yüzlük ekleriz|1 onluk 10 birliktir. 12 birlikten 8 birlik çıkar.
    Barış 623 − 247 için 424 buldu. Her basamakta büyük rakamdan küçüğü çıkarmış. Doğru sonuç kaçtır?|376|386;476;486|Onluk ve yüzlük bozarız: 623 − 247 = 376.|thinking
    Hangi çıkarma işleminde onluk bozmak gerekmez?|487 − 253|461 − 128;540 − 217;673 − 346|7 birlikten 3, 8 onluktan 5 onluk çıkar. Bozmaya gerek yoktur.
    Depoda 500 fidan vardı, 167 tanesi dikildi. Depoda kaç fidan kaldı?|333|343;433;443|500 − 167 = 333|seedling
    806 sayısının 349 eksiği kaçtır?|457|467;557;543|806 − 349 = 457
    412 − 185 = 227 işlemini hangi toplamayla kontrol ederiz?|227 + 185|412 + 185;412 + 227;227 + 227|Fark ile çıkanın toplamı eksileni verir: 227 + 185 = 412.
    352 sayısında 1 onluğu bozarsak hangisi olur?|3 yüzlük, 4 onluk, 12 birlik|3 yüzlük, 5 onluk, 12 birlik;2 yüzlük, 5 onluk, 2 birlik;3 yüzlük, 4 onluk, 2 birlik|Bozduğumuz onluk 10 birlik olur: 2 + 10 = 12 birlik.
    412 TL’lik mont indirimle 385 TL oldu. Fiyatı kaç TL düştü?|27|37;127;173|412 − 385 = 27
    Eksilen 610, çıkan 284 ise fark kaçtır?|326|336;426;474|610 − 284 = 326
    Yürüyüşte Nil 342, Ege 518 adım attı. Ege kaç adım fazla attı?|176|276;186;174|518 − 342 = 176|walking`),
    ...sira(`Çıkarma işlemlerini sonucu küçükten büyüğe olacak biçimde sırala.|250 − 125 > 400 − 250 > 630 − 430 > 900 − 650|Sonuçlar 125, 150, 200 ve 250’dir.`),
    ...dy(`
    +1 yüzlüğü bozunca 10 onluk elde ederiz.|100 = 10 tane 10. Onluk yetmeyince yüzlük bozarız.
    -300 − 1 işleminin sonucu 290’dır.|300’den 1 önceki sayı 299’dur.`),
  ],
  'my3-t3-kat': [
    ...sec(`
    Can 7 yaşında. Antrenörünün yaşı, Can’ın yaşının 5 katı. Antrenör kaç yaşındadır?|35|12;30;42|7 × 5 = 35|running
    Bir sayının 2 katı 18 ise bu sayı kaçtır?|9|36;16;20|2 × 9 = 18
    5 + 5 + 5 + 5 toplamını hangisi anlatır?|5’in 4 katı|5’in 5 katı;4’ün 4 katı;5’in 4 fazlası|4 tane 5 vardır: 5’in 4 katı 20 eder.
    Ela “8’in 3 katı 11’dir” dedi. Hatası nedir?|Çarpmak yerine 3 eklemiş|8’i 3’e bölmüş;8’den 3 çıkarmış;8’i iki kez toplamış|3 katı için 3 ile çarparız: 8 × 3 = 24.|thinking
    Kırmızı kurdele 6 metre, mavi kurdele 24 metredir. Mavi, kırmızının kaç katıdır?|4|3;18;5|6 × 4 = 24
    6’nın 4 katının 2 fazlası kaçtır?|26|24;12;36|6 × 4 = 24, 24 + 2 = 26
    Oya 40 TL biriktirdi. Mete onun 2 katını biriktirdi. İkisinin parası toplam kaç TL’dir?|120|80;42;160|Mete’nin 80 TL’si vardır. 40 + 80 = 120.|coin`),
    ...sira(`Sonuçları küçükten büyüğe olacak biçimde sırala.|3’ün 2 katı > 2’nin 5 katı > 4’ün 4 katı > 5’in 6 katı|Sonuçlar 6, 10, 16 ve 30’dur.`),
    ...dy(`
    +Bir sayının 1 katı kendisidir.|1 ile çarpınca sayı değişmez: 9 × 1 = 9.
    -9’un 4 katı, 4’ün 9 katından büyüktür.|9 × 4 = 36 ve 4 × 9 = 36. İkisi eşittir.`),
  ],
  'my3-t3-on-yuz': [
    ...sec(`
    Bir kutuda 100 ataş var. 6 kutuda kaç ataş vardır?|600|60;106;160|6 × 100 = 600|paperclip
    □ × 10 = 430 işleminde kutuya hangi sayı gelir?|43|430;33;4|43’ün sağına bir 0 yazılınca 430 olur.
    Kerem 25 × 10 için 205 yazdı. Doğru sonuç hangisidir?|250|260;35;520|10 ile çarpınca sayının sağına bir 0 yazarız: 250.
    90 öğrenci onar kişilik gruplara ayrıldı. Kaç grup oldu?|9|80;10;19|90 ÷ 10 = 9|friends
    100 ile çarparken sayının sağına kaç tane sıfır yazarız?|2|1;3;100|100’de iki sıfır vardır: 4 × 100 = 400.
    7’yi önce 10 ile, çıkan sonucu yine 10 ile çarptık. Kaç bulduk?|700|70;170;77|7 × 10 = 70, 70 × 10 = 700
    Kumbarada 32 tane 10 TL var. Toplam kaç TL eder?|320|42;302;32|32 × 10 = 320|banknote
    8 × 100 ile sonucu aynı olan işlem hangisidir?|80 × 10|8 × 10;18 × 10;80 ÷ 10|80 × 10 = 800 ve 8 × 100 = 800`),
    ...sira(`İşlemleri sonucu en küçük olandan başlayarak sırala.|40 ÷ 10 > 3 × 10 > 2 × 100 > 45 × 10|Sonuçlar 4, 30, 200 ve 450’dir.`),
    ...dy(`
    +10 tane 10 toplanınca 100 eder.|10 × 10 = 100
    -60 ÷ 10 işleminin sonucu 600’dür.|10’a bölünce sağdaki bir 0 silinir: 6. 600, 60 × 10’un sonucudur.`),
  ],
  'my3-t3-carpma-tahmin': [
    ...sec(`
    48 × 5 işlemini tahmin ederken 48 yerine hangi sayıyı kullanırız?|50|40;45;60|48’in en yakın onluğu 50’dir. 50 × 5 = 250.
    29 × 6 için tahminimiz 180, gerçek sonuç 174. Aradaki fark kaçtır?|6|16;4;14|180 − 174 = 6
    31 × 7 için 30 × 7 = 210 dedik. Gerçek sonuç bu tahmine göre nasıldır?|Daha büyüktür|Daha küçüktür;Tahmine eşittir|31, 30’dan büyüktür. Gerçek sonuç 217’dir.
    İki basamaklı sayıyı onluğa yuvarlarsak hangi işlemin tahmini 160 olur?|42 × 4|46 × 4;32 × 4;24 × 4|42, 40’a yuvarlanır. 40 × 4 = 160.
    Bir otobüste 47 koltuk var. 3 otobüste yaklaşık kaç koltuk vardır?|150|120;210;50|47, 50’ye yuvarlanır. 50 × 3 = 150.|bus
    Asya 64 × 5 için 70 × 5 = 350 tahmin etti. Neyi yanlış yaptı?|64’ü 60’a yuvarlamalıydı|64’ü 100’e yuvarlamalıydı;64’ü 50’ye yuvarlamalıydı;350 yerine 75 yazmalıydı|Birler basamağı 4 olan sayı kendi onluğuna yuvarlanır. Tahmin 300 olur.|thinking
    Bir bilet 19 TL. Defne 4 bilet için yanına yaklaşık kaç TL almalı?|80 TL|40 TL;120 TL;60 TL|19, 20’ye yuvarlanır. 20 × 4 = 80.|banknote`),
    ...sira(`38 × 6 işlemi için tahmin adımlarını sırala.|38’i 40’a yuvarla > 40 ile 6’yı çarp > Tahminini yaz: 240 > Gerçek sonuçla karşılaştır|Gerçek sonuç 38 × 6 = 228’dir, tahmine yakındır.`),
    ...dy(`
    +58’i 60’a yuvarlarsak 58 × 3 işlemini 180 tahmin ederiz.|60 × 3 = 180
    -Çarpanı daha küçük bir onluğa yuvarlarsak tahmin gerçek sonuçtan büyük çıkar.|Küçük sayıyla çarpınca sonuç da küçülür: 20 × 3 = 60, 22 × 3 = 66.`),
  ],
  'my3-t3-carpma': [
    ...sec(`
    24 × 6 işlemini basamaklara ayırarak yapan hangisidir?|20 × 6 ile 4 × 6’yı toplayan|20 × 6 ile 4’ü toplayan;2 × 6 ile 4 × 6’yı toplayan;20 × 4 ile 6’yı toplayan|120 + 24 = 144 eder.
    Her kolide 36 kutu süt var. 8 kolide kaç kutu süt vardır?|288|248;284;44|36 × 8 = 288|milk
    Kuzey 37 × 4 işlemini 128 buldu. Hatası nedir?|Elde 2’yi eklememiş|Birlikleri çarpmamış;4 yerine 3 ile çarpmış;Onlukları çarpmamış|7 × 4 = 28, elde 2. 3 × 4 = 12, 12 + 2 = 14. Sonuç 148’dir.|thinking
    Parkın çevresinde bir tur 213 metredir. 3 tur atan Ceren kaç metre koşar?|639|216;636;629|213 × 3 = 639|running
    4□ × 3 = 138 işleminde kutuya hangi rakam gelir?|6|4;8;3|46 × 3 = 138
    Hangi çarpma işleminin sonucu en büyüktür?|45 × 7|62 × 5;38 × 8;75 × 4|Sonuçlar sırayla 315, 310, 304 ve 300’dür.
    35’i önce 2 ile, çıkan sonucu yine 2 ile çarptık. Kaç bulduk?|140|70;39;144|35 × 2 = 70, 70 × 2 = 140. Bu, 35 × 4 ile aynıdır.`),
    ...sira(`126 × 4 işlemini alt alta yapıyoruz. Adımları sırala.|6 × 4 = 24 > 4 yaz, elde 2 > 2 × 4 = 8, 2 ekle: 10 > 0 yaz, elde 1 > 1 × 4 = 4, 1 ekle: 5|Birler basamağından başlarız. Sonuç 504 olur.`),
    ...dy(`
    +15 × 6 ile 30 × 3 işlemlerinin sonucu aynıdır.|15 × 6 = 90 ve 30 × 3 = 90
    -Bir sayıyı 0 ile çarpınca sonuç sayının kendisi olur.|0 ile çarpınca sonuç 0 olur. 1 ile çarpınca sayı değişmez.`),
  ],
  'my3-t3-sagla': [
    ...sec(`
    Bölen 6, bölüm 8 ve kalan 3 ise bölünen kaçtır?|51|48;17;54|6 × 8 = 48, 48 + 3 = 51
    Yusuf 45 ÷ 7 için bölüm 6, kalan 2 buldu. Sağlama yaparsa kaç bulur?|44|45;42;15|7 × 6 = 42, 42 + 2 = 44. 45 çıkmadığı için işlem yanlıştır, kalan 3 olmalıdır.|thinking
    26 × 3 = 78 işlemini kontrol ediyoruz. 78’i 3’e bölünce kaç çıkmalı?|26|3;75;78|Çarpım bir çarpana bölününce öteki çarpan bulunur.
    Boşluğa ne gelir? “Bölünen = bölen × bölüm + …”|kalan|çarpan;toplam;fark|Artan miktarı eklemezsek bölünen sayıya ulaşamayız.
    Sağlamasını yap: Hangi bölme işlemi yanlıştır?|52 ÷ 8 = 6, kalan 2|52 ÷ 5 = 10, kalan 2;35 ÷ 4 = 8, kalan 3;29 ÷ 3 = 9, kalan 2|8 × 6 = 48, 48 + 2 = 50 eder. Kalan 4 olmalıdır.
    50 kalem 8 öğrenciye altışar dağıtıldı, 2 kalem arttı. Hangi işlem bunu doğrular?|8 × 6 + 2 = 50|8 × 2 + 6 = 22;8 + 6 + 2 = 16;8 × 6 − 2 = 46|Dağıtılan 48 kalem ile artan 2 kalem toplam 50 eder.|pencil
    □ ÷ 5 = 13 işleminde kutudaki sayı kaçtır?|65|60;18;55|Kalan yoksa bölen ile bölümü çarparız: 5 × 13 = 65.`),
    ...sira(`67 ÷ 9 = 7, kalan 4. Sağlama adımlarını sırala.|9 ile 7’yi çarp: 63 > Kalan 4’ü ekle: 67 > Bölünen 67 ile karşılaştır|Bulduğumuz sayı bölünene eşitse işlem doğrudur.`),
    ...dy(`
    -24 × 4 = 96 işleminin sağlaması 96 + 4 ile yapılır.|Çarpmanın sağlaması bölmeyle yapılır: 96 ÷ 4 = 24.
    +Kalansız bölmenin sağlamasında bölen ile bölümü çarparız.|72 ÷ 9 = 8 işleminde 9 × 8 = 72 buluruz.`),
  ],
  'my3-t3-kalanli-problem': [
    ...sec(`
    35 kişi dörder kişilik kanolara binecek. Herkesin binmesi için en az kaç kano gerekir?|9|8;7;10|35 ÷ 4 = 8, kalan 3. Kalan 3 kişi için bir kano daha gerekir.
    50 cm kurdeleden 8 cm’lik parçalar kesiyoruz. En çok kaç parça çıkar?|6|7;5;8|50 ÷ 8 = 6, kalan 2. Artan 2 cm bir parçaya yetmez.|scissors
    44 bilye 6 çocuğa eşit paylaştırılacak. Hiç bilye artmaması için en az kaç bilye daha gerekir?|4|2;6;3|44 ÷ 6 = 7, kalan 2. 48 bilye olunca herkese 8 düşer, 4 bilye eksiktir.
    Simitler yedişerli 5 pakete kondu, 3 simit arttı. Başta kaç simit vardı?|38|35;15;36|7 × 5 = 35, 35 + 3 = 38
    Fındıkları beşerli gruplara ayırıyoruz. En çok kaç fındık artabilir?|4|5;1;6|Kalan, bölenden küçük olur. 5 fındık artarsa bir grup daha yapılır.
    Hangi paylaşımda hiç ceviz artmaz?|40 cevizi 5 kişiye paylaştırmak|40 cevizi 6 kişiye paylaştırmak;40 cevizi 7 kişiye paylaştırmak;40 cevizi 9 kişiye paylaştırmak|40 ÷ 5 = 8 olur ve kalan 0’dır.
    Pelin günde 6 sayfa okuyor. 46 sayfalık kitabı ne zaman bitirir?|8. günde|7. günde;6. günde;9. günde|46 ÷ 6 = 7, kalan 4. Kalan 4 sayfayı 8. gün okur.|openbook`),
    ...sira(`Bölme işlemlerini kalanı küçükten büyüğe olacak biçimde sırala.|36 ÷ 6 > 37 ÷ 6 > 45 ÷ 6 > 47 ÷ 6|Kalanlar 0, 1, 3 ve 5’tir.`),
    ...dy(`
    +37 kalem 5 kutuya eşit konunca 2 kalem artar.|5 × 7 = 35, 37 − 35 = 2
    -48 fidan 8 sıraya eşit dikilince 6 fidan artar.|48 ÷ 8 = 6. Her sıraya 6 fidan dikilir, hiç artmaz.`),
  ],
  'my3-t3-islem-sec': [
    ...sec(`
    “8 eksiği” ifadesi bize ne yapmamızı söyler?|8 çıkarmamızı|8 eklememizi;8 ile çarpmamızı;8’e bölmemizi|Eksiğini bulmak için çıkarma yaparız.
    3 defterin her biri 40 TL. 200 TL verip para üstü alacağız. Hangi işlemleri yaparız?|Önce çarpma, sonra çıkarma|Önce bölme, sonra çıkarma;Önce toplama, sonra bölme;Önce çıkarma, sonra çarpma|3 × 40 = 120 TL tutar. 200 − 120 = 80 TL kalır.|notebook
    60 cevizin 12’si kırık. Sağlam cevizler 4 tabağa eşit konacak. Sıra nasıl olmalı?|Önce çıkarma, sonra bölme|Önce toplama, sonra bölme;Önce bölme, sonra toplama;Önce çarpma, sonra çıkarma|60 − 12 = 48 sağlam ceviz vardır. 48 ÷ 4 = 12.|plate
    8 + 8 + 8 + 8 işleminin kısa yolu hangisidir?|8 × 4|8 + 4;8 ÷ 4;8 − 4|4 tane 8 toplanıyor: 8 × 4 = 32.
    Hangi problemi bölme ile çözeriz?|30 simit 5 tepsiye eşit dizilecek|30 simidin yanına 5 simit kondu;30 simidin 5 tanesi satıldı;5 tepsinin her birinde 30 simit var|Eşit paylaştırma bölmeyle yapılır: 30 ÷ 5 = 6.
    18 + 7 işlemi hangi duruma uyar?|18 yolcunun yanına 7 yolcu bindi|18 yolcudan 7 tanesi indi;18 yolcu 7 araca paylaştırıldı;7 aracın her birinde 18 yolcu var|Yeni yolcular eklenince toplama yaparız.|bus
    90 − 35 işlemi hangi soruyu cevaplar?|90 sayfanın 35’i okundu, kaçı kaldı?|90 sayfaya 35 sayfa eklendi, kaç oldu?;90 sayfalık 35 kitap toplam kaç sayfa?;90 sayfa 35 güne nasıl bölünür?|Kalanı bulmak için çıkarma yaparız.|openbook
    6 kutunun her birinde 8 boya var. Lina toplam için 6 + 8 yaptı. Ne yapmalıydı?|6 ile 8’i çarpmalıydı|8’den 6’yı çıkarmalıydı;8’i 6’ya bölmeliydi;6’yı iki kez toplamalıydı|6 tane 8 vardır: 6 × 8 = 48 boya.|crayon
    25 kırmızı, 17 mavi balon var. Kırmızıların kaç fazla olduğunu hangi işlem gösterir?|25 − 17|25 + 17;25 × 17;25 ÷ 17|Aradaki farkı çıkarma ile buluruz: 25 − 17 = 8.|balloon
    45 □ 9 = 5 işleminde kutuya hangi işaret gelir?|÷|×;+;−|45 ÷ 9 = 5
    12 □ 7 = 84 eşitliğini hangi işaret doğru yapar?|×|÷;+;−|12 × 7 = 84
    48 kurabiye tabaklara eşit konacak. Bir tabakta kaç kurabiye olacağını bulmak için neyi bilmeliyiz?|Tabak sayısını|Tabakların rengini;Kurabiyelerin tadını;Tabakların fiyatını|48’i tabak sayısına böleriz.|cookie
    “2 katının 10 eksiği” için hangi işlemleri yaparız?|2 ile çarpar, 10 çıkarırız|2 ekler, 10 çıkarırız;2’ye böler, 10 ekleriz;10 ile çarpar, 2 çıkarırız|Katı çarpmayı, eksiği çıkarmayı anlatır.`),
    ...sira(`Bir problemi çözerken izlediğimiz yolu sırala.|Problemi oku ve anla > Yapacağın işlemleri seç > İşlemleri yap > Sonucu kontrol et|Önce ne sorulduğunu anlarsak doğru işlemi seçeriz.|thinking`),
    ...dy(`
    +Bir miktarı eşit gruplara ayırırken bölme yaparız.|20 öğrenciyi 4 gruba ayırınca 20 ÷ 4 = 5 olur.
    -Kumbaradan para alınca kalan parayı çarpmayla buluruz.|Azalma varsa çıkarma yaparız.`),
  ],
}
