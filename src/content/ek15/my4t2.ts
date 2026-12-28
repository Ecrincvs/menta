/** 4. SINIF MATEMATİK · 2. ada (Toplama ve Çıkarma) ek soruları — en çok dört basamaklı sayılar */
import type { Gen } from '../generators/helpers'
import { dy, esle, sec, sira } from './kit'

export const MY4T2: Record<string, Gen[]> = {
  'my4-t2-toplama': [
    ...sec(`
    3.687 + 1.456 işleminde birler basamağı toplanınca onlar basamağına kaç elde geçer?|1|0;3;6|7 + 6 = 13. 3 birler basamağına yazılır, 1 onluk elde kalır.
    Selin 2.745 + 1.538 işlemini 3.273 buldu. Hatası hangisidir?|Eldeleri eklemeyi unuttu|Toplamak yerine çıkardı;Birler basamağını toplamadı;Binler basamağını toplamadı|Doğru sonuç 4.283’tür. Birlerden ve yüzlerden gelen eldeler eklenmelidir.|thinking
    Bir müzeyi cumartesi 1.875, pazar 2.460 kişi gezdi. İki günde kaç kişi gezdi?|4.335|4.235;3.335;4.325|1.875 + 2.460 = 4.335.
    Hangi toplama işleminde elde oluşmaz?|4.213 + 3.564|2.518 + 1.346;3.472 + 2.190;5.806 + 1.430|4.213 + 3.564 işleminde her basamağın toplamı 10’dan küçüktür.
    2.□86 + 1.325 = 4.111 işleminde □ yerine hangi rakam gelir?|7|6;8;4|2.786 + 1.325 = 4.111 olur.
    Toplamı 6.000 olan sayı çifti hangisidir?|3.250 ve 2.750|3.450 ve 2.650;2.900 ve 3.000;4.150 ve 1.950|3.250 + 2.750 = 6.000.
    Depoda 2.380 kg buğday var. Arpa, buğdaydan 745 kg fazla. Depoda kaç kilogram arpa var?|3.125|1.635;3.025;2.125|2.380 + 745 = 3.125.|wheat
    4.999 + 2.367 ile aynı sonucu veren kolay işlem hangisidir?|5.000 + 2.366|5.000 + 2.368;5.000 + 2.367;4.900 + 2.367|Bir toplanan 1 artıp öbürü 1 azalınca toplam değişmez: 7.366.
    En büyük üç basamaklı sayı ile en küçük dört basamaklı sayının toplamı kaçtır?|1.999|1.099;9.999;2.000|999 + 1.000 = 1.999.
    1.250 ile 84 alt alta toplanırken 8 hangi rakamın altına yazılır?|5|2;1;0|8 onlar basamağındadır. 1.250 sayısının onlar basamağında 5 vardır.`),
    ...sira(`
    1.358 + 2.467 işleminin adımlarını sırala.|Birler: 8 + 7 = 15 > Onlar: 1 + 5 + 6 = 12 > Yüzler: 1 + 3 + 4 = 8 > Binler: 1 + 2 = 3|Toplamaya birlerden başlanır, eldeler sola eklenir: 3.825.`),
  ],
  'my4-t2-cikarma': [
    ...sec(`
    Bora 5.243 − 1.817 işlemini 4.634 buldu. Hatası hangisidir?|Hep büyük rakamdan küçüğü çıkardı|Çıkarmak yerine topladı;Yüzler basamağını atladı;Bir onluğu iki kez bozdu|Üstteki rakam küçükse soldan bozulur, rakamlar yer değiştirmez. Doğru sonuç 3.426’dır.|thinking
    6.304 − 2.158 işleminde birler basamağını çıkarabilmek için ne yaparız?|Önce yüzlük, sonra onluk bozarız|Yalnız bir binlik bozarız;8’den 4’ü çıkarırız;Birler basamağına 0 yazarız|Onlar basamağı 0 olduğu için önce yüzlükten 10 onluk alınır, sonra bir onluk bozulur.
    3.120 metrelik zirveye tırmanan dağcı 1.845 metreye ulaştı. Zirveye kaç metre kaldı?|1.275|1.375;2.725;1.285|3.120 − 1.845 = 1.275.|mountain
    Hangi çıkarma işleminde basamak bozmak gerekmez?|7.685 − 4.253|6.432 − 2.158;5.071 − 1.236;8.314 − 3.142|7.685 sayısının her rakamı, altına gelen rakamdan büyüktür.
    En büyük dört basamaklı sayıdan en küçük dört basamaklı sayı çıkarılırsa kaç kalır?|8.999|9.000;9.999;8.000|9.999 − 1.000 = 8.999.
    8.□20 − 3.540 = 4.680 işleminde □ yerine hangi rakam gelir?|2|3;1;4|8.220 − 3.540 = 4.680 olur.
    Kütüphanedeki 4.050 kitabın 2.675’i çocuk kitabı. Çocuk kitabı olmayan kaç kitap var?|1.375|1.475;2.625;1.425|4.050 − 2.675 = 1.375.|books
    Farkı 2.500 olan sayı çifti hangisidir?|7.250 ile 4.750|6.400 ile 4.900;5.600 ile 2.100;8.150 ile 5.750|7.250 − 4.750 = 2.500.
    Eksilen 100 artar, çıkan aynı kalırsa fark nasıl değişir?|100 artar|100 azalır;200 artar;Değişmez|Örneğin 3.000 − 1.000 = 2.000, 3.100 − 1.000 = 2.100.
    Sude 2.000 − 846 yerine 1.999 − 845 işlemini yaptı. Sonuç değişir mi?|Değişmez, 1.154 olur|Değişir, 1.155 olur;Değişir, 1.153 olur;Değişir, 1.156 olur|İki sayı da 1 azalınca fark aynı kalır. Böylece basamak bozmaya gerek kalmaz.`),
    ...sira(`
    7.452 − 3.786 işleminin adımlarını sırala.|Birler: 12 − 6 = 6 > Onlar: 14 − 8 = 6 > Yüzler: 13 − 7 = 6 > Binler: 6 − 3 = 3|Çıkarmaya birlerden başlanır. Sonuç 3.666’dır.`),
  ],
  'my4-t2-zihinden': [
    ...sec(`
    3.470 + 99 işlemini zihinden yapmanın kolay yolu hangisidir?|100 ekleyip 1 çıkarmak|100 ekleyip 1 eklemek;90 ekleyip 1 çıkarmak;100 çıkarıp 1 eklemek|99, 100’ün 1 eksiğidir: 3.570 − 1 = 3.569.|thinking
    5.260 + 340 işleminde 340 nasıl ayrılırsa önce tam yüzlüğe ulaşılır?|40 ve 300|20 ve 320;30 ve 310;50 ve 290|5.260 + 40 = 5.300 ve 5.300 + 300 = 5.600.
    Nil’in oyunda 4.600 puanı vardı. 500 puan kazandı, sonra 200 puan kaybetti. Şimdi kaç puanı var?|4.900|5.300;4.300;5.100|4.600 + 500 = 5.100 ve 5.100 − 200 = 4.900.
    Arda 6.800 + 400 işlemini zihinden 6.200 buldu. Neyi unuttu?|Oluşan binliği eklemeyi|Yüzlükleri toplamayı;Onlukları toplamayı;Birler basamağını yazmayı|8 yüzlük ile 4 yüzlük 12 yüzlüktür, yani 1 binlik ve 2 yüzlük: 7.200.
    8.500 − 1.998 işlemi için hangi yol doğru sonucu verir?|2.000 çıkar, 2 ekle|2.000 çıkar, 2 çıkar;1.900 çıkar, 98 ekle;2.000 ekle, 2 çıkar|2 fazla çıkardığımız için 2 geri ekleriz: 6.500 + 2 = 6.502.
    Hangi işlemin sonucu 5.000’dir?|4.300 + 700|4.400 + 500;5.600 − 500;3.900 + 1.000|3 yüzlük ile 7 yüzlük 1 binlik eder: 4.300 + 700 = 5.000.
    2.650 sayısını 3.000’e tamamlamak için kaç eklenir?|350|450;250;1.350|2.650 + 50 = 2.700 ve 2.700 + 300 = 3.000.
    İki sayının toplamı 6.000. Biri 200 artar, öbürü 200 azalırsa toplam kaç olur?|6.000|6.200;5.800;6.400|Artan ve azalan miktarlar eşit olduğu için toplam değişmez.
    3.050 metrelik kablodan 60 metre kesiliyor. Zihinden bul: Kaç metre kalır?|2.990|3.110;2.980;3.000|Önce 50, sonra 10 çıkar: 3.050 − 50 = 3.000 ve 3.000 − 10 = 2.990.`),
    ...sira(`
    Ela 4.250 + 1.300 işlemini parçalayarak yaptı. Adımlarını sırala.|1.300’ü 1.000 ve 300’e ayırdı > 4.250 + 1.000 = 5.250 > 5.250 + 300 = 5.550|Sayıyı binlik ve yüzlüklerine ayırıp sırayla ekleriz.`),
    ...dy(`
    +Bir sayıya 300 ekleyip 100 çıkarmak, o sayıya 200 eklemekle aynıdır.|300 − 100 = 200 olduğu için sonuç aynıdır.`),
  ],
  'my4-t2-uc-toplanan': [
    ...sec(`
    1.200 + 2.500 + 800 işleminde önce hangi iki sayıyı toplamak kolaylık sağlar?|1.200 ve 800|1.200 ve 2.500;2.500 ve 800|1.200 + 800 = 2.000 tam binliktir. Sonra 2.500 eklenir: 4.500.
    Kermeste ilk gün 1.150, ikinci gün 1.375, üçüncü gün 1.280 bilet satıldı. Toplam kaç bilet satıldı?|3.805|3.705;2.525;3.795|1.150 + 1.375 = 2.525 ve 2.525 + 1.280 = 3.805.
    1.400 + □ + 600 = 5.000 işleminde □ yerine hangi sayı gelir?|3.000|2.000;4.000;3.600|1.400 + 600 = 2.000 ve 5.000 − 2.000 = 3.000.
    Umut 2.100 + 450 + 1.050 işlemini 2.550 buldu. Neyi unuttu?|Üçüncü sayıyı eklemeyi|Birinci sayıyı eklemeyi;İkinci sayıyı eklemeyi;Onlukları toplamayı|2.100 + 450 = 2.550 eder. 1.050 daha eklenince 3.600 bulunur.|thinking
    Hangi toplam 6.000’den büyüktür?|2.300 + 1.900 + 2.000|1.500 + 2.500 + 1.800;3.000 + 1.200 + 1.700;2.400 + 1.100 + 2.400|2.300 + 1.900 + 2.000 = 6.200. Öbürleri 6.000’den küçüktür.
    999, 1.000 ve 1.001 sayılarının toplamı kaçtır?|3.000|3.001;2.999;3.100|999’a 1.001’den 1 verirsek üç tane 1.000 olur.
    Aynı sayıdan iki tane ile 1.300 toplanınca 4.500 oluyor. Aynı olan sayı kaçtır?|1.600|3.200;1.900;1.500|4.500 − 1.300 = 3.200. İki eş sayıdan biri 1.600’dür.
    Koşucu ilk gün 2.400 m, ikinci gün bundan 300 m fazla, üçüncü gün 1.500 m koştu. Toplam kaç metre koştu?|6.600|4.200;6.300;6.900|İkinci gün 2.700 m koştu: 2.400 + 2.700 + 1.500 = 6.600.|running
    Üç toplanandan biri 50 artar, biri 20 azalırsa toplam nasıl değişir?|30 artar|70 artar;30 azalır;Değişmez|50 artıp 20 azalınca toplam 50 − 20 = 30 artar.`),
    ...sira(`
    1.245 + 830 + 2.125 işlemini baştan başlayarak yap. Adımları sırala.|Sayıları alt alta yaz > 1.245 + 830 = 2.075 > 2.075 + 2.125 = 4.200|Önce ilk iki sayı toplanır, bulunan sonuca üçüncü sayı eklenir.`),
    ...dy(`
    -1.111 + 2.222 + 3.333 işleminin sonucu 6.636’dır.|Her basamakta 1 + 2 + 3 = 6 olur, sonuç 6.666’dır.`),
  ],
  'my4-t2-islem-esle': [
    ...sec(`
    Hangi işlem sonucuyla doğru eşleşmiştir?|7.400 − 600 = 6.800|5.900 + 300 = 5.200;4.250 − 500 = 4.750;3.800 + 700 = 4.400|Doğruları 5.900 + 300 = 6.200, 4.250 − 500 = 3.750 ve 3.800 + 700 = 4.500’dür.
    Hangi işlem sonucuyla yanlış eşleşmiştir?|6.200 − 400 = 6.800|2.700 + 800 = 3.500;8.100 − 300 = 7.800;4.650 + 500 = 5.150|6.200 − 400 = 5.800 olur. Çıkarmada sonuç büyümez.
    5.300 + 900 ile aynı sonucu veren işlem hangisidir?|6.500 − 300|5.900 + 200;7.000 − 900;5.200 + 900|İki işlemin sonucu da 6.200’dür.
    Sonucu 3.450 olan işlem hangisidir?|3.850 − 400|3.050 + 500;2.950 + 400;4.150 − 600|3.850 − 400 = 3.450.
    Kartın önünde 2.□00 + 600, arkasında 3.300 yazıyor. □ yerine hangi rakam gelir?|7|6;9;3|3.300 − 600 = 2.700 olduğu için □ yerine 7 gelir.|puzzle
    “1.900 kitap vardı, 300 kitap daha geldi.” Bu olaya uyan işlem ve sonuç hangisidir?|1.900 + 300 = 2.200|1.900 − 300 = 1.600;1.900 + 300 = 2.100;1.900 + 30 = 1.930|Yeni kitap gelince toplarız. 19 yüzlük ile 3 yüzlük 22 yüzlüktür.
    4.500’ün 600 fazlası ile 600 eksiği arasındaki fark kaçtır?|1.200|600;0;900|5.100 − 3.900 = 1.200.
    6.700’e 500 ekleyip 200 çıkarmak yerine tek adımda ne yapılabilir?|6.700 + 300|6.700 + 700;6.700 − 300;6.700 + 200|500 − 200 = 300 olduğu için 300 eklemek yeter.
    Bir sayı makinesi giren sayıyı 400 azaltıyor. Makineden 3.700 çıktıysa hangi sayı girmiştir?|4.100|3.300;3.740;4.700|Geriye dönmek için ekleriz: 3.700 + 400 = 4.100.|gear`),
    ...esle('Sonuçları aynı olan işlemleri eşleştir.', 'İki işlemi de zihinden yapar, sonuçlarını karşılaştırırız.', `
    2.400 + 300|3.000 − 300
    5.100 + 400|5.900 − 400
    7.200 − 500|6.500 + 200
    3.600 + 800|4.700 − 300
    8.800 + 400|9.500 − 300`),
    ...dy(`
    +2.500 + 900 ile 2.600 + 800 işlemlerinin sonucu aynıdır.|İkisinin sonucu da 3.400’dür.`),
  ],
  'my4-t2-sonuc-sepet': [
    ...sec(`
    3.120 + 1.790 işleminde sayılar en yakın yüzlüğe yuvarlanırsa tahmin kaç olur?|4.900|4.800;5.000;5.900|3.100 + 1.800 = 4.900.
    “5.000’den büyük” sepetinde yanlış duran işlem hangisidir?|9.100 − 4.600|2.800 + 2.900;8.900 − 3.200;4.100 + 1.300|9.100 − 4.600 = 4.500’dür, 5.000’den küçüktür.|basket
    Depo en çok 5.000 kg yük alıyor. Hangi iki yük birlikte depoya sığar?|2.350 kg ve 2.480 kg|3.100 kg ve 2.050 kg;2.700 kg ve 2.600 kg;4.200 kg ve 980 kg|2.350 + 2.480 = 4.830 kg eder. Öbür çiftler 5.000 kg’ı geçer.
    Sayılar en yakın binliğe yuvarlanıyor. Hangi işlemin tahmini 6.000 olur?|3.870 + 2.140|3.420 + 2.310;4.610 + 2.250;1.980 + 3.150|3.870 sayısı 4.000, 2.140 sayısı 2.000 olur: 4.000 + 2.000 = 6.000.
    Eren 6.980 − 1.030 işleminin sonucunu yaklaşık 8.000 tahmin etti. Neden yanıldı?|Çıkarmak yerine topladı|Yalnız ilk sayıyı yuvarladı;Sayıları onluğa yuvarladı;İki sayının yerini değiştirdi|7.000 − 1.000 = 6.000 olmalıydı. 8.000 bulması topladığını gösterir.|thinking
    Hangi işlemin sonucu 5.000’e en yakındır?|7.020 − 2.000|2.600 + 2.100;9.300 − 4.000;3.500 + 1.900|7.020 − 2.000 = 5.020’dir, 5.000’den yalnız 20 uzaktır.
    Su, 2.510 + 2.465 işlemini 5.000 tahmin etti. Tahmini gerçek sonuçtan kaç fazladır?|25|75;125;475|2.510 + 2.465 = 4.975 ve 5.000 − 4.975 = 25.
    3.□00 + 1.600 işleminin sonucu 5.000’den büyüktür. □ yerine hangi rakam gelebilir?|6|1;2;3|3.600 + 1.600 = 5.200 olur. 3.300 + 1.600 ise 4.900’dür.
    5.000 fidan dikilecek. 2.120 ve 1.900 fidan dikildi. Hedefe göre durum nedir?|Yaklaşık 1.000 fidan eksik|Yaklaşık 1.000 fidan fazla;Yaklaşık 100 fidan eksik;Yaklaşık 2.000 fidan eksik|2.100 + 1.900 = 4.000 olur. 5.000’e yaklaşık 1.000 fidan kalır.|seedling
    Hangi durumda kesin sonuç yerine tahmin yeterlidir?|Bir yolun uzunluğunu kabaca söylerken|Kasada para üstünü verirken;Maçın sonucunu tabelaya yazarken;Kapıya takılacak camı kestirirken|Kabaca bilgi verirken tahmin yeter. Öbür işlerde sayının tam olması gerekir.`),
  ],
  'my4-t2-sonuc-sirala': [
    ...sec(`
    Sonucu en büyük olan işlem hangisidir?|6.100 + 700|7.300 − 600;5.900 + 800;7.000 − 400|6.100 + 700 = 6.800’dür. Öbürleri 6.700, 6.700 ve 6.600 eder.
    2.900 + 200, 3.700 − 500 ve 3.000 + 50 sonuçlarına göre sıralanınca hangisi ortada kalır?|2.900 + 200|3.700 − 500;3.000 + 50|Sonuçlar 3.050, 3.100 ve 3.200’dür. Ortadaki 2.900 + 200 işlemidir.
    5.600 − 300 işleminin sonucundan büyük, 5.200 + 400 işleminin sonucundan küçük sayı hangisidir?|5.450|5.300;5.600;5.250|Sayı 5.300 ile 5.600 arasında olmalıdır.
    1.500 + 400 □ 2.300 − 400. Kutuya hangi işaret gelir?|=|<;>|İki işlemin sonucu da 1.900’dür.|balance
    Hangi sıralama doğrudur?|800 + 100 < 1.500 − 500 < 700 + 400|1.500 − 500 < 800 + 100 < 700 + 400;700 + 400 < 1.500 − 500 < 800 + 100;800 + 100 < 700 + 400 < 1.500 − 500|Sonuçlar 900, 1.000 ve 1.100’dür.
    Hangi iki işlemin sonucu aynı olduğu için sırada yan yana durur?|3.300 + 400 ile 4.200 − 500|3.900 − 300 ile 3.200 + 600;3.300 + 400 ile 3.900 − 300;4.200 − 500 ile 3.200 + 600|3.300 + 400 = 3.700 ve 4.200 − 500 = 3.700.
    Lale, 4.100 + 200 sonucunun 5.200 − 800 sonucundan büyük olduğunu söyledi. Hangisi doğrudur?|Yanıldı, 100 küçüktür|Haklı, 100 büyüktür;Yanıldı, ikisi eşittir;Haklı, 300 büyüktür|4.100 + 200 = 4.300 ve 5.200 − 800 = 4.400 olur.|thinking
    A parkuru 2.000 − 300, B parkuru 1.500 + 100, C parkuru 1.900 − 400 metredir. En kısa parkur hangisidir?|C|A;B|A 1.700, B 1.600, C 1.500 metredir.|map`),
    ...sira(`
    Çocukların puanlarını en azdan en çoğa sırala.|Efe: 3.900 − 500 > Ada: 3.400 + 200 > Nur: 3.100 + 700 > Can: 4.000 − 100|Efe 3.400, Ada 3.600, Nur 3.800, Can 3.900 puan aldı.
    9.000 sayısından değişik sayılar çıkarılıyor. Sonuçları büyükten küçüğe sırala.|9.000 − 7 > 9.000 − 70 > 9.000 − 700 > 9.000 − 770|Aynı sayıdan ne kadar az çıkarırsak sonuç o kadar büyük kalır.`),
    ...dy(`
    -4.000 + 90 işleminin sonucu, 4.000 + 200 işleminin sonucundan büyüktür.|4.090, 4.200’den küçüktür.`),
  ],
  'my4-t2-islem-dy': [
    ...sec(`
    Hangi işlemin sonucu yanlıştır?|3.600 + 1.500 = 4.100|2.750 + 1.250 = 4.000;5.500 − 2.500 = 3.000;6.000 − 1.200 = 4.800|3.600 + 1.500 = 5.100 olur.
    Eksilen aynı kalır, çıkan 50 artarsa fark nasıl değişir?|50 azalır|50 artar;100 azalır;Değişmez|Daha çok çıkarınca geriye daha az kalır.
    2.346 − 1.258 işlemi hangi soruya cevap verir?|2.346 ağacın 1.258’i çam, çam olmayan kaç ağaç var?|1.258 çama 2.346 meşe eklendi, kaç ağaç oldu?;Bir bahçede 2.346 ağaç var, iki bahçede kaç ağaç var?;2.346 ağacın yanına 1.258 ağaç dikildi, kaç ağaç oldu?|Bütünden bir parça ayrılınca kalanı çıkarma ile buluruz.
    6.000 − 2.345 işleminde basamaklar bozulunca 6.000 nasıl düşünülür?|5 binlik, 9 yüzlük, 9 onluk, 10 birlik|6 binlik, 9 yüzlük, 9 onluk, 10 birlik;5 binlik, 10 yüzlük, 10 onluk, 10 birlik;5 binlik, 9 yüzlük, 9 onluk, 9 birlik|5.000 + 900 + 90 + 10 = 6.000 eder.
    Yağız 2.300 + 450 işlemini alt alta yazıp 6.800 buldu. Hatası hangisidir?|450’nin basamaklarını kaydırdı|Eldeyi eklemeyi unuttu;Toplamak yerine çıkardı;450 yerine 400 ekledi|4 yüzlüğü binlerin altına yazmıştır. Doğru sonuç 2.750’dir.|thinking
    Toplamı 5.000, farkı 1.000 olan iki sayı hangisidir?|3.000 ve 2.000|4.000 ve 1.000;2.500 ve 2.500;3.500 ve 2.500|3.000 + 2.000 = 5.000 ve 3.000 − 2.000 = 1.000.
    1, 2, 3 ve 4 birer kez kullanılarak yazılan en büyük sayıdan en küçük sayı çıkarılırsa kaç bulunur?|3.087|2.087;3.187;5.555|4.321 − 1.234 = 3.087.
    1.240 öğrencili okuldan 185 öğrenci mezun oldu, 210 öğrenci yeni kaydoldu. Kaç öğrenci oldu?|1.265|1.215;1.055;1.635|1.240 − 185 = 1.055 ve 1.055 + 210 = 1.265.|school
    Hangi eşitlik doğrudur?|2.000 + 800 = 3.000 − 200|2.000 − 800 = 3.000 − 200;2.000 + 800 = 3.000 + 200;2.000 + 80 = 3.000 − 200|İki yanın değeri de 2.800’dür.
    Birler basamakları 6 ve 4 olan iki sayı toplanıyor. Sonucun birler basamağında hangi rakam olur?|0|1;2;5|6 + 4 = 10. Birler basamağına 0 yazılır, 1 onluk elde kalır.
    4.372 sayısından kaç çıkarılırsa yalnız yüzler basamağı 0 olur?|300|3;30;3.000|3 rakamı yüzler basamağındadır, değeri 300’dür: 4.372 − 300 = 4.072.`),
    ...sira(`
    Bir çıkarma problemini çözme basamaklarını sırala.|Verilenleri ve isteneni bul > Yapılacak işlemi seç > İşlemi yap > Toplayarak sonucu kontrol et|Önce problemi anlarız, sonra çözer ve kontrol ederiz.`),
    ...dy(`
    -Dört basamaklı sayıdan üç basamaklı sayı çıkarılırsa sonuç hep dört basamaklıdır.|Örneğin 1.200 − 900 = 300 üç basamaklıdır.`),
  ],
}
