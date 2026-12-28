/** 4. SINIF MATEMATİK · 1. ada (Doğal Sayılar) ek soruları — sayılar en çok altı basamaklı, yuvarlama dört basamağa kadar */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY4T1: Record<string, Gen[]> = {
  'my4-t1-once-sonra': [
    ...sec(`
    Kitaplıkta 3.450 kitap vardı. 100 yeni kitap geldi, sonra 10 kitap ödünç verildi. Şimdi kaç kitap var?|3.540|3.550;3.440;3.560|3.450 + 100 = 3.550 ve 3.550 − 10 = 3.540.|books
    10 fazlası 7.000 olan sayı hangisidir?|6.990|7.010;6.900;6.999|Geriye doğru düşünürüz: 7.000 − 10 = 6.990.
    24.680 sayısından 25.680 sayısına tek adımda nasıl ulaşılır?|1.000 eklenir|100 eklenir;10.000 eklenir;1.000 çıkarılır|Yalnız binler basamağı 4’ten 5’e çıkmıştır: 24.680 + 1.000 = 25.680.
    Mert, 5.950 sayısının 100 fazlasını 5.050 buldu. Neyi unuttu?|Binler basamağını artırmayı|Onlar basamağını yazmayı;Birler basamağını yazmayı;100 yerine 10 eklemeyi|9 yüzlüğe 1 yüzlük eklenince 1 binlik olur: 5.950 + 100 = 6.050.|thinking
    Hangisi yanlıştır?|9.000’in 1 eksiği 8.900’dür|9.000’in 10 eksiği 8.990’dır;9.000’in 100 eksiği 8.900’dür;9.000’in 1.000 eksiği 8.000’dir|9.000 − 1 = 8.999 olur.
    Kapıdaki sayaç her geçen kişide 1 artıyor ve 12.999 gösteriyor. İki kişi daha geçince ne gösterir?|13.001|13.000;12.991;14.001|12.999 + 1 = 13.000 ve 13.000 + 1 = 13.001.
    Bir sayının 1.000 eksiği 46.300’dür. Aynı sayının 100 fazlası kaçtır?|47.400|47.300;46.400;45.400|Sayı 46.300 + 1.000 = 47.300’dür. 47.300 + 100 = 47.400.
    Hangi sayının 10.000 fazlası altı basamaklı olur?|91.250|89.999;80.500;75.000|91.250 + 10.000 = 101.250 altı basamaklıdır. Öbürleri 100.000’e ulaşmaz.
    308.000 sayısının 1 eksiğinde hangi rakam üç kez yazılır?|9|0;7;3|308.000 − 1 = 307.999 olur.`),
    ...sira(`
    8.200 sayısının sırayla 10 eksiğini, 1 eksiğini, 1 fazlasını ve 10 fazlasını diz.|8.190 > 8.199 > 8.201 > 8.210|10 eksiği 8.190, 1 eksiği 8.199, 1 fazlası 8.201, 10 fazlası 8.210’dur.`),
    ...dy(`
    +Bir sayının 100 fazlasını bulup 100 eksiltirsek ilk sayıya döneriz.|Örneğin 2.300 + 100 = 2.400 ve 2.400 − 100 = 2.300.`),
  ],
  'my4-t1-yuvarla-sepet': [
    ...sec(`
    En yakın yüzlüğe yuvarlandığında 4.700 olan en küçük sayı hangisidir?|4.650|4.649;4.651;4.700|Onlar basamağı 5 olunca yukarı yuvarlanır. 4.649 ise 4.600 olur.
    Yüzlüğe yuvarlanınca 2.300 olan en büyük sayı hangisidir?|2.349|2.350;2.399;2.300|2.349 aşağı yuvarlanır. 2.350 ise 2.400 olur.
    Stadyumda 6.382 seyirci var. Sunucu “yaklaşık 6.400” dedi. Sayıyı nasıl yuvarladı?|En yakın yüzlüğe|En yakın onluğa;En yakın binliğe|Onluğa yuvarlasaydı 6.380, binliğe yuvarlasaydı 6.000 derdi.
    1.500 sepetine yüzlüğe yuvarlanan 1.460, 1.549, 1.451 ve 1.550 kondu. Hangisi yanlış sepette?|1.550|1.460;1.549;1.451|1.550 sayısının onlar basamağı 5’tir, 1.600’e yuvarlanır.|basket
    Zeynep 3.845 sayısını en yakın yüzlüğe yuvarlayıp 3.900 yazdı. Doğrusu hangisidir?|3.800, çünkü onlar basamağı 4’tür|3.900, çünkü birler basamağı 5’tir;3.850, çünkü birler basamağı 5’tir;4.000, çünkü yüzler basamağı 8’dir|Yüzlüğe yuvarlarken onlar basamağına bakarız. 4, 5’ten küçük olduğu için aşağı yuvarlarız.
    7.496 sayısı hem en yakın onluğa hem en yakın yüzlüğe yuvarlanıyor. Sonuçlar ne olur?|İkisi de 7.500 olur|İkisi de 7.400 olur;Onlukta 7.490, yüzlükte 7.500 olur;Onlukta 7.500, yüzlükte 7.400 olur|6 birlik onluğu 7.500’e, 9 onluk yüzlüğü 7.500’e yuvarlatır.
    5.260 sayısı 5.200 ile 5.300 arasındadır. Hangisine daha yakındır?|5.300’e, 40 uzaklıktadır|5.200’e, 60 uzaklıktadır;5.200’e, 40 uzaklıktadır;İkisine eşit uzaklıktadır|5.300 − 5.260 = 40, 5.260 − 5.200 = 60. Küçük olan uzaklık daha yakındır.
    En yakın binliğe yuvarlanınca 8.000 olan sayı hangisidir?|7.612|8.504;7.499;8.750|Yüzler basamağına bakarız: 7.612’de 6 vardır, 8.000’e yuvarlanır.
    6.□48 sayısı en yakın yüzlüğe yuvarlanınca 6.500 oluyor. □ yerine hangi rakam gelir?|5|4;6;8|Onlar basamağı 4 olduğu için yüzler değişmez: 6.548 sayısı 6.500 olur.
    Çiftlikte 2.963 yumurta toplandı. Bu sayı en yakın yüzlüğe yuvarlanınca kaç olur?|3.000|2.900;2.960;2.000|Onlar basamağı 6’dır. 29 yüzlük, 30 yüzlük yani 3.000 olur.|egg`),
    ...dy(`
    +En yakın yüzlüğe yuvarlanan bir sayının son iki basamağı 0 olur.|Örneğin 4.873 sayısı 4.900 olur.`),
  ],
  'my4-t1-sayi-dy': [
    ...sec(`
    “Yedi yüz bin kırk iki” sayısı rakamla nasıl yazılır?|700.042|7.042;700.420;70.042|Binler bölüğüne 700, birler bölüğüne 042 yazılır.
    Hangi sayının okunuşu yanlış yazılmıştır?|60.008: altı yüz bin sekiz|13.500: on üç bin beş yüz;200.019: iki yüz bin on dokuz;45.070: kırk beş bin yetmiş|60.008 sayısı “altmış bin sekiz” diye okunur.
    Birler bölüğünde 035, binler bölüğünde 208 yazan sayı hangisidir?|208.035|35.208;208.350;20.835|Önce binler bölüğü, sonra birler bölüğü yazılır.
    Can “doksan bin beş yüz” sayısını 9.500 diye yazdı. Hatası hangisidir?|Binler bölüğüne 90 yerine 9 yazdı|Birler bölüğüne 500 yerine 50 yazdı;Yüzler basamağına yanlış rakam yazdı;Sayının bölüklerini ters yazdı|Doksan bin için binler bölüğüne 90 yazılır: 90.500.|thinking
    5 yüz binlik, 3 binlik ve 7 onluktan oluşan sayı hangisidir?|503.070|530.070;500.370;503.700|500.000 + 3.000 + 70 = 503.070.
    Beş basamaklıyım. Bütün rakamlarım aynı ve birler basamağım 4. Ben kimim?|44.444|4.444;40.004;444.444|Beş basamağın hepsinde 4 vardır.|detective
    99.999 sayısından hemen sonra gelen sayı kaç basamaklıdır?|6|5;4;7|99.999 + 1 = 100.000 altı basamaklıdır.
    831.406 sayısında 0 rakamı hangi basamaktadır?|Onlar|Yüzler;Binler;Birler|Sağdan sola birlerde 6, onlarda 0, yüzlerde 4 vardır.
    72.050 sayısı için hangisi doğrudur?|5 rakamının basamak değeri 50’dir|Sayı altı basamaklıdır;Binler bölüğünde 720 vardır;Yetmiş iki bin beş yüz diye okunur|5 rakamı onlar basamağındadır, değeri 50’dir. Sayı “yetmiş iki bin elli” diye okunur.
    Bir ilçede yüz altı bin dokuz yüz dört kişi yaşıyor. Tabelaya hangi sayı yazılmalıdır?|106.904|160.904;106.940;16.904|Binler bölüğü 106, birler bölüğü 904’tür.|houses
    Hangi sayının rakamlarının toplamı 10’dur?|300.250|41.060;205.004;7.022|3 + 2 + 5 = 10. Öbür sayıların rakamları toplamı 11’dir.`),
    ...sira(`
    320.509 sayısının okunuşunu sırayla kur.|Üç yüz > yirmi bin > beş yüz > dokuz|Önce binler bölüğü 320, sonra birler bölüğü 509 okunur.`),
    ...dy(`
    -405.000 sayısı okunurken sıfır sözcüğü söylenir.|Sayı “dört yüz beş bin” diye okunur, sıfırlar söylenmez.`),
  ],
}
