/** Serbest oyunların 3. ve 4. sınıf ek soruları (anahtar: etkinlik@sınıf). Sınırlar docs/meb-kitaplar/analiz; metinler özgündür */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const SERBEST: Record<string, Gen[]> = {
  'okuma-hikayesi@3': [
    ...oku('Tamir Günü|bulb|Okulda “Tamir Günü” düzenlendi. Herkes evden bozuk bir eşya getirdi. Tuna’nın lambası yanmıyordu. Gönüllü Leyla Hanım, kablosu gevşemiş lambayı onardı. Tuna onu dikkatle izledi. Günün sonunda yirmi eşya çöpe gitmekten kurtulmuştu. Tuna, eşyalarını atmadan önce onarmayı deneyecekti.', `
      Tuna’nın lambası neden yanmıyordu?|Kablosu gevşediği için|Camı kırıldığı için;Pili bittiği için;Yere düştüğü için|Leyla Hanım kablosu gevşemiş lambayı onardı.
      Tamir Günü’nün sonunda ne oldu?|Yirmi eşya onarıldı|Eşyalar çöpe atıldı;Yeni lambalar alındı;Okula bir atölye kuruldu|Yirmi eşya çöpe gitmekten kurtuldu.
      “Tamir Günü” metninin ana fikri nedir?|Bozulanı atmadan önce onarmayı denemeliyiz.|Eski eşyalar işe yaramaz.;Lambalar çabuk bozulur.;Eşya onarmak yalnız elektrikçilerin işidir.|Tuna, eşyalarını atmadan önce onarmayı denemeye karar verdi.`),
    ...oku('Sisli Sabah|mountain|Yayladaki çadırda uyanan Asya, dışarı çıkınca hiçbir şey göremedi. Her yer beyazdı. “Bulutlar yere mi indi?” diye sordu. Amcası güldü: “Bu sis. Güneş yükselince dağılır.” Beklerken çay içtiler. Bir saat sonra karşıdaki çam ormanı yavaş yavaş ortaya çıktı.', `
      Asya sabah neden hiçbir şey göremedi?|Her yeri sis kapladığı için|Hava karanlık olduğu için;Çadır kapalı olduğu için;Kar yağdığı için|Amcası bunun sis olduğunu söyledi.
      Amcasına göre sis ne zaman dağılacaktı?|Güneş yükselince|Yağmur yağınca;Akşam olunca;Rüzgâr durunca|“Güneş yükselince dağılır.” dedi.
      Sis dağılınca ilk ne göründü?|Çam ormanı|Deniz;Köy okulu;Bir ırmak|Karşıdaki çam ormanı ortaya çıktı.`),
    ...oku('Sessiz Yarış|trophy|Mahallede bisiklet yarışı vardı. Son dönemeçte Poyraz öndeydi. Arkasından gelen Zehra’nın zinciri birden çıktı. Poyraz frene bastı, geri döndü ve zinciri takmasına yardım etti. İkisi de yarışı sonuncu bitirdi. Yine de en çok alkışı onlar aldı.', `
      Zehra neden durmak zorunda kaldı?|Bisikletinin zinciri çıktığı için|Yorulduğu için;Yolu şaşırdığı için;Lastiği patladığı için|Son dönemeçte zinciri çıktı.
      Poyraz’ın davranışı en çok hangi değeri gösterir?|Yardımseverlik|Tasarruf;Temizlik;Merak|Yarışı bırakıp Zehra’ya yardım etti.
      İzleyiciler neden en çok onları alkışladı?|Yardımlaşmaları çok beğenildiği için|En hızlı oldukları için;Yarışı kazandıkları için;Şarkı söyledikleri için|Sonuncu oldular ama yardımlaştılar.
      Olaylar hangi sırayla oldu?|Zincir çıktı, Poyraz döndü, birlikte bitirdiler|Poyraz döndü, zincir çıktı, birlikte bitirdiler;Birlikte bitirdiler, zincir çıktı, Poyraz döndü;Zincir çıktı, birlikte bitirdiler, Poyraz döndü|Önce zincir çıktı, sonra Poyraz geri döndü.`),
  ],
  'okuma-hikayesi@4': [
    ...oku('Eski Radyo|music|Nehir, dedesinin dolabında tozlu bir radyo buldu. Dedesi gençliğinde bütün komşuların bu radyonun başında toplandığını, maçları birlikte dinlediklerini anlattı. Radyo artık çalışmıyordu. Yine de Nehir onu odasının baş köşesine koydu. Arkadaşları “Bozuk radyo ne işe yarar?” diye sorunca gülümsedi: “Bu radyo ses çıkarmıyor ama çok şey anlatıyor.”', `
      Nehir çalışmayan radyoyu neden odasına koydu?|Aile anılarını taşıdığı için|Satmak istediği için;Onarmayı bildiği için;Odası boş olduğu için|Radyo, dedesinin anılarını hatırlatıyordu.
      “Ses çıkarmıyor ama çok şey anlatıyor.” sözüyle Nehir ne demek istiyor?|Radyo geçmişi hatırlatıyor|Radyo bazen çalışıyor;Radyonun üstünde yazı var;Radyo çok ses çıkarıyor|Radyonun hatırlattığı anılardan söz ediyor.
      Dedesinin anlattığına göre komşular radyo başında ne yapardı?|Birlikte maç dinlerdi|Radyoyu onarırdı;Ders çalışırdı;Şarkı yazardı|Komşular toplanıp maçları birlikte dinlerdi.`),
    ...oku('Kum Tepesinin Bekçileri|turtle|Deniz kaplumbağaları yumurtalarını geceleri kumsala bırakır. Yavrular yumurtadan çıkınca denizin parıltısına doğru yürür. Kıyıdaki güçlü ışıklar onları şaşırtıp ters yöne götürebilir. Bu yüzden bir sahil kasabasında gönüllüler, yaz geceleri kumsala bakan ışıkları kapatıyor, yuvaların çevresine küçük işaretler koyuyor. Geçen yıla göre daha çok yavru denize ulaştı.', `
      Kıyıdaki güçlü ışıklar neden zararlıdır?|Yavruların yönünü şaşırtabildiği için|Yumurtaları ısıttığı için;Denizi kuruttuğu için;Kumu sertleştirdiği için|Yavrular ışığa bakıp ters yöne gidebilir.
      Gönüllüler yuvaların çevresine neden işaret koyuyor olabilir?|İnsanlar yuvalara basmasın diye|Yavrular okusun diye;Kumsal süslensin diye;Yumurtalar sayılsın diye|İşaretler yuvaların yerini belli eder ve korunmalarını sağlar.
      Metindeki hangi cümle çalışmanın işe yaradığını gösterir?|Daha çok yavru denize ulaştı.|Yumurtalar kumsala bırakılır.;Yavrular denize yürür.;Işıklar kıyıdadır.|Ulaşan yavru sayısının artması sonucu gösterir.
      “Kum Tepesinin Bekçileri” başlığındaki bekçiler kimlerdir?|Gönüllüler|Yavru kaplumbağalar;Balıkçılar;Turistler|Yuvaları gönüllüler koruyor.`),
    ...oku('Yanlış Tren|train|Alaz ve ablası istasyonda konuşmaya dalıp tabelaya bakmadan trene bindi. Bir süre sonra pencereden denizi görünce şaşırdılar. Oysa gidecekleri yerde deniz yoktu. Görevliye durumu anlattılar. Görevli, bir sonraki durakta inip karşı perondan geri dönmelerini söyledi. O günden sonra Alaz her yolculukta tabelayı iki kez okudu.', `
      Alaz ile ablası yanlış trene bindiklerini nasıl anladı?|Pencereden denizi görünce|Tren durunca;Biletleri kaybolunca;Tabelayı okuyunca|Gidecekleri yerde deniz yoktu.
      Yanlış trene binmelerinin nedeni nedir?|Tabelaya bakmamaları|Trenin geç kalması;Görevlinin yanılması;Biletlerin yanlış olması|Konuşmaya dalıp tabelaya bakmadılar.
      Alaz bu olaydan ne öğrendi?|Yola çıkmadan bilgiyi kontrol etmeyi|Trenle yolculuk etmemeyi;Ablasıyla konuşmamayı;Hep deniz kıyısına gitmeyi|Artık tabelayı iki kez okuyor.`),
  ],
  'islem-robotu@3': [
    ...sec(`
      Bir otoparkta 245 araba vardı. 130 araba daha geldi. Kaç araba oldu?|375|275;365;115|245 + 130 = 375
      Kitaplıktaki 480 kitabın 160’ı ödünç verildi. Kaç kitap kaldı?|320|640;340;220|480 − 160 = 320
      Hangi sayıya 200 eklersek 650 olur?|450|850;400;550|650 − 200 = 450
      Ali 356 + 127 işlemini 473 buldu. Hatası nedir?|Eldeyi eklemeyi unutmuştur|Çıkarma yapmıştır;Yüzlükleri toplamamıştır;Hatası yoktur|6 + 7 = 13 olur, elde 1 onluğa eklenir. Doğrusu 483.
      Sabah 215, öğleden sonra 185 bilet satıldı. Toplam kaç bilet satıldı?|400|390;300;410|215 + 185 = 400
      Farkı 100 olan sayılar hangileridir?|540 ve 440|540 ve 530;504 ve 450;640 ve 440|540 − 440 = 100`),
    ...dy(`
      +350 + 250 ile 250 + 350 aynı sonucu verir.|Toplananların yeri değişince toplam değişmez.
      -700 − 300 işleminin sonucu 500’dür.|700 − 300 = 400
      +Bir sayıdan 0 çıkarırsak sayı değişmez.|Hiçbir şey eksilmez.`),
    ...sira(`Toplamları küçükten büyüğe sırala.|100 + 50 > 120 + 80 > 200 + 100 > 250 + 150|Toplamlar 150, 200, 300 ve 400’dür.`),
  ],
  'carpma-yarisi@3': [
    ...sec(`
      Her masada 6 çocuk var. 7 masada kaç çocuk oturur?|42|13;36;48|7 × 6 = 42
      8 + 8 + 8 + 8 toplamı hangi çarpmaya eşittir?|4 × 8|8 × 8;4 + 8;5 × 8|8 dört kez toplanmıştır.
      Bir paketin içinde 10 kalem var. 9 pakette kaç kalem olur?|90|19;100;80|9 × 10 = 90
      Hangi çarpmanın sonucu 24 değildir?|5 × 5|4 × 6;3 × 8;6 × 4|5 × 5 = 25
      6 × 5 = 30 ise 7 × 5 kaçtır?|35|31;37;42|Bir tane daha 5 eklenir: 30 + 5 = 35
      Bir örümceğin 8 bacağı vardır. 5 örümceğin kaç bacağı olur?|40|13;45;35|5 × 8 = 40`),
    ...dy(`
      +9 × 0 ile 0 × 4 aynı sonucu verir.|Sıfırla çarpılan her sayı sıfır olur.
      -7 × 1 işleminin sonucu 8’dir.|1 ile çarpılan sayı değişmez: 7
      +3 × 9 ile 9 × 3 eşittir.|Çarpanların yeri değişince sonuç değişmez.`),
    ...sira(`Çarpımları küçükten büyüğe sırala.|2 × 7 > 3 × 6 > 5 × 5 > 4 × 8|Çarpımlar 14, 18, 25 ve 32’dir.`),
  ],
  'bolme-paylasma@3': [
    ...sec(`
      28 öğrenci 4 kişilik gruplara ayrıldı. Kaç grup oldu?|7|24;8;6|28 ÷ 4 = 7
      3 kardeş 45 bilyeyi eşit paylaştı. Birine kaç bilye düşer?|15|42;12;18|45 ÷ 3 = 15
      17 kurabiye 5 tabağa eşit konursa kaç kurabiye artar?|2|3;1;5|5 × 3 = 15, 17 − 15 = 2 artar.
      7 × 8 = 56 ise 56 ÷ 8 kaçtır?|7|8;48;6|Çarpma ile bölme birbirinin tersidir.
      23 kişi 5 kişilik arabalarla gidecek. En az kaç araba gerekir?|5|4;3;6|4 araba 20 kişi alır, kalan 3 kişi için bir araba daha gerekir.
      Bölünen 36, bölen 9 ise bölüm kaçtır?|4|27;45;6|9 × 4 = 36`),
    ...dy(`
      +Kalan, bölenden her zaman küçüktür.|Kalan bölene eşit ya da büyükse bölme bitmemiştir.
      -30 ÷ 5 ile 5 ÷ 30 aynı işlemdir.|Bölmede bölünen ile bölenin yeri değiştirilemez.
      +48 ÷ 6 işleminde kalan yoktur.|6 × 8 = 48`),
    ...sira(`Bölümleri küçükten büyüğe sırala.|12 ÷ 6 > 15 ÷ 5 > 20 ÷ 4 > 63 ÷ 9|Bölümler 2, 3, 5 ve 7’dir.`),
  ],
  'kesirler@3': [
    ...sec(`
      Bir pide 8 eş dilime ayrıldı, 3 dilimi yendi. Yenen kısım hangi kesirdir?|3/8|8/3;5/8;3/5|Payda bütün dilimleri, pay yenen dilimleri gösterir.
      8 eş dilimlik pizzanın 3 dilimi yendi. Kalan kısım hangi kesirdir?|5/8|3/8;8/5;5/3|8 − 3 = 5 dilim kalır.
      4/6 kesrinde 6 neyi gösterir?|Bütündeki eş parça sayısını|Boyanan parça sayısını;Kaç bütün olduğunu;Parçaların rengini|6 paydadır.
      “Dörtte üç” kesri nasıl yazılır?|3/4|4/3;3/3;1/4|Payda 4, pay 3’tür.
      Hangisi birim kesirdir?|1/7|2/7;7/7;3/4|Birim kesrin payı 1’dir.
      Bir elma iki eş parçaya bölündü. Parçalardan birine ne denir?|Yarım|Bütün;Çeyrek;Üçte bir|İki eş parçanın biri yarımdır.`),
    ...dy(`
      -Bir kâğıt 4 parçaya yırtılırsa her parça mutlaka çeyrektir.|Çeyrek olması için parçalar eş olmalıdır.
      +Bir bütünde iki yarım vardır.|İki yarım birleşince bir bütün olur.
      +5/5 kesri bir bütünü gösterir.|Beş eş parçanın beşi de alınmıştır.`),
  ],
  'para@3': [
    ...sec(`
      Defter 45 TL, kalem 20 TL. İkisini alan kaç TL öder?|65 TL|25 TL;60 TL;75 TL|45 + 20 = 65
      100 TL ile 60 TL’lik kitap alan kaç TL para üstü alır?|40 TL|160 TL;50 TL;30 TL|100 − 60 = 40
      Üç tane 20 TL kaç TL eder?|60 TL|23 TL;40 TL;80 TL|3 × 20 = 60
      100 TL’yi hangi paralarla bozdurabiliriz?|İki tane 50 TL|İki tane 20 TL;Dört tane 10 TL;Üç tane 50 TL|50 + 50 = 100
      Haftada 30 TL biriktiren çocuk 5 haftada kaç TL biriktirir?|150 TL|35 TL;120 TL;180 TL|5 × 30 = 150
      Ela’nın 80 TL’si var. Oyun 110 TL. Kaç TL daha gerekir?|30 TL|190 TL;40 TL;20 TL|110 − 80 = 30`),
    ...dy(`
      +Beş tane 10 TL, bir tane 50 TL eder.|5 × 10 = 50
      -Cüzdanında daha çok kâğıt para olanın parası hep daha çoktur.|Banknotların değeri önemlidir: bir 100 TL, üç 10 TL’den çoktur.
      -Üç tane 50 TL, 200 TL eder.|3 × 50 = 150`),
    ...sira(`Para miktarlarını azdan çoğa sırala.|Üç tane 5 TL > İki tane 10 TL > Üç tane 20 TL > İki tane 50 TL|Tutarlar 15, 20, 60 ve 100 TL’dir.`),
  ],
  'geometri@3': [
    ...sec(`
      Karenin kaç simetri doğrusu vardır?|4|2;1;3|Kare dikey, yatay ve iki köşegen boyunca katlanabilir.
      Bir kenarı 6 cm olan karenin çevresi kaç cm’dir?|24 cm|12 cm;18 cm;36 cm|4 × 6 = 24
      Kenarları 7 cm ve 3 cm olan dikdörtgenin çevresi kaç cm’dir?|20 cm|10 cm;21 cm;17 cm|7 + 3 + 7 + 3 = 20
      Üçgenin kaç köşesi vardır?|3|4;2;6|Üçgenin üç kenarı, üç köşesi vardır.
      Hangi cismin köşesi yoktur?|Küre|Küp;Üçgen prizma;Dikdörtgen prizma|Kürenin yüzeyi eğridir, köşesi yoktur.
      Hangi eşya silindire benzer?|Konserve kutusu|Zar;Kitap;Futbol topu|Alt ve üst yüzü daire, yanı eğridir.
      Çevresi 20 cm olan karenin bir kenarı kaç cm’dir?|5 cm|4 cm;10 cm;16 cm|20 ÷ 4 = 5
      Küpün bütün yüzleri hangi şekildir?|Kare|Üçgen;Daire;Beşgen|Küpün 6 eş kare yüzü vardır.`),
    ...dy(`
      -Dikdörtgenin köşegeni bir simetri doğrusudur.|Köşegenden katlayınca parçalar üst üste gelmez.
      +Karenin dört kenarı da eşit uzunluktadır.|Karenin kenarları birbirine eşittir.
      +Çevre bulurken her kenarı bir kez toplarız.|Çevre, kenar uzunluklarının toplamıdır.
      -Bütün üçgenlerin kenarları eşittir.|Kenarları farklı uzunlukta üçgenler de vardır.`),
    ...sira(`Kenar sayısı azdan çoğa doğru sırala.|Üçgen > Dikdörtgen > Beşgen > Altıgen|Kenar sayıları 3, 4, 5 ve 6’dır.`),
  ],
  'islem-robotu@4': [
    ...sec(`
      Bir kütüphanede 2450 kitap vardı. 1300 kitap bağışlandı. Kaç kitap oldu?|3750|3650;1150;3850|2450 + 1300 = 3750
      Bir su deposunda 5000 L su vardı, 1750 L kullanıldı. Kaç litre kaldı?|3250|3350;4250;6750|5000 − 1750 = 3250
      Çıkan 1200, fark 2300 ise eksilen kaçtır?|3500|1100;3400;2500|Eksilen, çıkan ile farkın toplamıdır: 1200 + 2300 = 3500
      398 + 203 işleminin en yakın yüzlüğe yuvarlanarak tahmini kaçtır?|600|500;700;601|400 + 200 = 600
      Eda 3004 − 1256 işlemini 1748 buldu. Nasıl kontrol eder?|1748 ile 1256’yı toplar|1748 ile 3004’ü toplar;1256’yı ikiyle çarpar;3004’ü yuvarlar|Fark ile çıkanın toplamı eksileni verir: 3004
      Toplamı 6000 olan iki sayıdan biri 3500 ise öteki kaçtır?|2500|9500;3500;2000|6000 − 3500 = 2500`),
    ...dy(`
      +Toplananlardan biri 100 artarsa toplam da 100 artar.|Toplam, eklenen kadar büyür.
      -4000 − 999 işleminin sonucu 3101’dir.|4000 − 999 = 3001
      +2999 + 1501 toplamı 4500’dür.|3000 + 1500 ile aynı sonucu verir.`),
    ...sira(`Sonuçları küçükten büyüğe sırala.|3000 − 1500 > 900 + 900 > 5000 − 2500 > 1600 + 1600|Sonuçlar 1500, 1800, 2500 ve 3200’dür.`),
  ],
  'carpma-yarisi@4': [
    ...sec(`
      Bir kolide 24 şişe var. 15 kolide kaç şişe olur?|360|39;340;240|24 × 15 = 360
      Bir salonda 18 sıra, her sırada 20 koltuk var. Kaç koltuk vardır?|360|38;380;180|18 × 20 = 360
      36 × 100 kaçtır?|3600|360;136;36000|100 ile çarpınca sayının sağına iki sıfır yazılır.
      25 × 4 = 100 ise 25 × 8 kaçtır?|200|104;800;180|8, 4’ün iki katıdır, sonuç da iki katı olur.
      Can 32 × 21 işleminde 32 × 1 ile 32 × 2’yi toplayıp 96 buldu. Hatası nedir?|2’nin 20 ettiğini unutmuştur|Çıkarma yapmıştır;Eldeyi iki kez yazmıştır;Hatası yoktur|32 × 20 = 640, 640 + 32 = 672
      48 × 19 işleminin tahmini hangisidir?|1000|100;500;5000|48 yaklaşık 50, 19 yaklaşık 20: 50 × 20 = 1000`),
    ...dy(`
      +12 × 30 ile 36 × 10 eşittir.|İkisi de 360 eder.
      -Çarpanlardan biri iki katına çıkarsa çarpım değişmez.|Çarpım da iki katına çıkar.
      +125 × 0 işleminin sonucu 0’dır.|Sıfırla çarpılan sayı sıfır olur.`),
    ...sira(`Çarpımları küçükten büyüğe sırala.|11 × 10 > 15 × 10 > 12 × 20 > 30 × 30|Çarpımlar 110, 150, 240 ve 900’dür.`),
  ],
  'bolme-paylasma@4': [
    ...sec(`
      156 fidan 6 sıraya eşit dikilecek. Her sıraya kaç fidan düşer?|26|25;36;24|6 × 26 = 156
      130 yolcu 8 kişilik tekneler ile taşınacak. En az kaç sefer gerekir?|17|16;18;15|8 × 16 = 128, kalan 2 yolcu için bir sefer daha gerekir.
      Bölen 7, bölüm 12, kalan 3 ise bölünen kaçtır?|87|84;22;81|7 × 12 = 84, 84 + 3 = 87
      4500 ÷ 100 kaçtır?|45|450;4400;5|100’e bölünce sondan iki sıfır silinir.
      Bir bölmede bölen 5 ise kalan hangisi olamaz?|5|0;4;1|Kalan bölenden küçük olmalıdır.
      200 yaprağın her gün 8’i okunuyor. Kitap kaç günde biter?|25|20;28;192|200 ÷ 8 = 25`),
    ...dy(`
      +Kalansız bölmede bölen ile bölüm çarpılınca bölünen bulunur.|Çarpma, bölmenin sağlamasıdır.
      -Bir sayıyı 1’e bölersek sonuç 1 olur.|1’e bölünen sayı değişmez.
      -365 ÷ 5 işleminde kalan 5’tir.|5 × 73 = 365, kalan yoktur.`),
    ...sira(`Bölümleri küçükten büyüğe sırala.|96 ÷ 8 > 100 ÷ 5 > 210 ÷ 7 > 400 ÷ 8|Bölümler 12, 20, 30 ve 50’dir.`),
  ],
  'geometri@4': [
    ...sec(`
      Dik açıdan küçük açıya ne denir?|Dar açı|Geniş açı;Doğru açı;Dik açı|Dar açı, dik açıdan küçüktür.
      Kenarları 5 cm, 5 cm ve 8 cm olan üçgen hangi çeşittir?|İkizkenar|Eşkenar;Çeşitkenar;Dik kenar|İki kenarı eşittir.
      Kısa kenarı 4 cm, uzun kenarı 9 cm olan dikdörtgenin çevresi kaç cm’dir?|26 cm|13 cm;36 cm;22 cm|4 + 9 + 4 + 9 = 26
      Birim karelerden oluşan şekil 3 sıra ve her sırada 6 kareden oluşuyor. Alanı kaç birimkaredir?|18|9;12;24|3 × 6 = 18
      Çevresi 48 cm olan eşkenar üçgenin bir kenarı kaç cm’dir?|16 cm|12 cm;24 cm;45 cm|48 ÷ 3 = 16
      Küpün kaç ayrıtı vardır?|12|6;8;4|Küpün 6 yüzü, 8 köşesi, 12 ayrıtı vardır.`),
    ...dy(`
      +Kare ile dikdörtgenin dört açısı da dik açıdır.|İkisinin de köşeleri dik açılıdır.
      -Çevresi eşit olan dikdörtgenlerin alanı da hep eşittir.|1 × 5 ile 3 × 3’ün çevresi 12’dir, alanları 5 ve 9’dur.
      +Eşkenar üçgenin üç kenarı eşittir.|Adını eşit kenarlarından alır.`),
    ...sira(`Açıları küçükten büyüğe sırala.|Dar açı > Dik açı > Geniş açı|Dar açı dikten küçük, geniş açı dikten büyüktür.`),
  ],
}
