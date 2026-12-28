/** 3. SINIF MATEMATİK, 4. ada (cisimler, köşegen, çizim, çevre, litre) ek soruları; sınırlar: docs/meb-kitaplar/analiz/matematik-3.md §3 */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY3T4: Record<string, Gen[]> = {
  'my3-t4-kose-yuz-ayrit': [
    ...sec(`
    Çubuk ve hamurla küp iskeleti yapıyoruz. Her ayrıt için bir çubuk gerekiyor. Kaç çubuk alırız?|12|8;6;4|Küpün 12 ayrıtı vardır.
    Üçgen prizma iskeletinin her köşesine bir boncuk takacağız. Kaç boncuk gerekir?|6|9;5;3|Üçgen prizmanın iki tabanında üçer köşe vardır: 3 + 3 = 6.
    Hangi cismin yüz sayısı ötekilerden farklıdır?|Üçgen prizma|Küp;Kare prizma;Dikdörtgen prizma|Üçgen prizmanın 5, ötekilerin 6 yüzü vardır.
    Küpün köşe sayısı, yüz sayısından kaç fazladır?|2|4;6;14|Küpün 8 köşesi, 6 yüzü vardır: 8 − 6 = 2.
    Dikdörtgen prizma biçimindeki bir kutunun 2 yüzünü boyadık. Kaç yüzü boyasız kaldı?|4|6;2;10|Kutunun 6 yüzü vardır: 6 − 2 = 4.|package
    Cemre “Küpün 6 köşesi, 8 yüzü var” dedi. Hatası nedir?|Köşe ile yüz sayısını karıştırmış|Ayrıtları köşe diye saymış;Yüzleri iki kez saymış;Köşeleri hiç saymamış|Küpün 8 köşesi ve 6 yüzü vardır.|thinking
    Birbirinden ayrı duran iki küpün toplam kaç yüzü vardır?|12|6;8;16|Her küpün 6 yüzü vardır: 6 + 6 = 12.`),
    ...sira(`Sayıları küçükten büyüğe olacak biçimde sırala.|Küpün yüz sayısı > Küpün köşe sayısı > Üçgen prizmanın ayrıt sayısı > Küpün ayrıt sayısı|Bu sayılar 6, 8, 9 ve 12’dir.`),
    ...dy(`
    +Küp ile dikdörtgen prizmanın ayrıt sayıları eşittir.|İkisinin de 12 ayrıtı vardır.
    -Üçgen prizmanın köşe sayısı, küpün köşe sayısından fazladır.|Üçgen prizmanın 6, küpün 8 köşesi vardır.`),
  ],
  'my3-t4-cisim-ozellik': [
    ...sec(`
    Boşluğa ne gelir? “Küpte üç ayrıtın buluştuğu noktaya … denir.”|köşe|yüz;kenar;köşegen|Ayrıtların uçları köşede buluşur.
    Altı yüzüm var. İki yüzüm kare, dört yüzüm birbirinin aynı dikdörtgen. Ben hangi cismim?|Kare prizma|Küp;Üçgen prizma;Silindir|Karşılıklı iki yüzü kare olan bu cisim kare prizmadır. Küpün bütün yüzleri karedir.|detective
    Üçgen prizmanın iki yüzü üçgendir. Öteki üç yüzü hangi şekildedir?|Dikdörtgen|Daire;Beşgen;Üçgen|Üçgen yüzleri birbirine bağlayan üç yüz dikdörtgendir.
    Hem yuvarlanabilen hem de düz yüzü üstünde durabilen cisim hangisidir?|Silindir|Küre;Küp;Kare prizma|Eğri yüzü yuvarlanmasını, düz yüzleri dik durmasını sağlar.
    Kartondan bir küp yapmak için kaç tane eş kare keseriz?|6|4;8;12|Küpün her yüzü bir karedir ve 6 yüzü vardır.|scissors
    Küp ile kare prizmanın ortak özelliği hangisidir?|İkisinin de 8 köşesi vardır|İkisi de her yöne yuvarlanır;İkisinin de eğri yüzü vardır;İkisinin de 5 yüzü vardır|İkisinin de 8 köşesi, 12 ayrıtı ve 6 yüzü vardır.
    Kutuları üst üste diziyoruz. Hangi cismi üst üste dizmek zordur?|Küre|Küp;Kare prizma;Dikdörtgen prizma|Kürenin düz yüzü yoktur, yuvarlanır.
    Silindirin düz yüzünü boyayıp kâğıda bastırdık. Kâğıtta hangi şekil çıkar?|Daire|Kare;Üçgen;Dikdörtgen|Silindirin iki düz yüzü dairedir.|paint`),
    ...sira(`Cisimleri köşe sayısı en az olandan başlayarak sırala.|Küre > Üçgen prizma > Küp|Kürenin köşesi yoktur, üçgen prizmanın 6, küpün 8 köşesi vardır.`),
    ...dy(`
    -Silindirin bütün yüzleri düzdür.|Silindirin iki düz yüzü, bir de eğri yüzü vardır.
    +Dikdörtgen prizmanın karşılıklı yüzleri birbirine eştir.|Bir kutunun altı ile üstü, önü ile arkası aynıdır.
    -Üçgen prizmanın bütün yüzleri üçgendir.|Yalnız iki yüzü üçgendir, üç yüzü dikdörtgendir.`),
  ],
  'my3-t4-kosegen': [
    ...sec(`
    Bir karenin köşeleri sırayla A, B, C, D. A ile hangisini birleştirirsek köşegen olur?|C|B;D|B ve D, A’nın komşusudur. Komşu olmayan köşe C’dir.
    Köşeleri sırayla K, L, M, N olan dikdörtgenin köşegenleri hangileridir?|KM ve LN|KL ve MN;KN ve LM;KL ve LM|K’nin karşısında M, L’nin karşısında N vardır.
    Köşeleri sırayla P, R, S, T olan karede hangisi köşegen değildir?|PR|PS;RT|P ile R komşu köşelerdir. PR karenin bir kenarıdır.
    Bir dikdörtgenin köşegenlerinden biri 13 cm. Öteki köşegen kaç cm’dir?|13|26;6;12|Dikdörtgenin iki köşegeni aynı uzunluktadır.|ruler
    Karenin iki köşegenini de çizdik. Karenin içi kaç parçaya ayrıldı?|4|2;3;8|Köşegenler ortada kesişir ve 4 üçgen oluşur.
    Üçgende neden köşegen çizilemez?|Bütün köşeleri birbirine komşudur|Kenarları çok kısadır;Hiç köşesi yoktur;Kenarları eğridir|Köşegen için komşu olmayan iki köşe gerekir. Üçgende böyle köşe yoktur.|thinking
    Dikdörtgen bir çerçevenin karşılıklı iki köşesi arasına ip gerildi. İp neyi gösterir?|Köşegeni|Kenarı;Ayrıtı;Çevreyi|Komşu olmayan iki köşeyi birleştiren çizgi köşegendir.|framed
    Ozan, ABCD karesinde A ile B’yi birleştirip “Köşegen çizdim” dedi. Neden yanılıyor?|A ile B komşu köşelerdir|Karenin köşegeni yoktur;Köşegen eğri çizilir;Köşegen karenin dışındadır|AB karenin kenarıdır. Köşegen için A ile C’yi birleştirmeliydi.
    Dikdörtgen bir kâğıdı köşegeni boyunca kestik. Hangi parçaları elde ettik?|İki üçgen|İki kare;İki dikdörtgen;İki beşgen|Köşegen, dikdörtgeni iki eş üçgene ayırır.|scissors
    ABCD karesinde AC köşegenini çizdik. İkinci köşegen hangisidir?|BD|AB;CD;AD|Birleştirilmeyen iki karşılıklı köşe B ve D’dir.
    Kare bir uçurtmanın iki köşegenine 30’ar cm çıta konacak. Toplam kaç cm çıta gerekir?|60|30;120;90|Karenin 2 köşegeni vardır: 30 + 30 = 60.|kite`),
    ...sira(`Bir karenin köşegenlerini çiziyoruz. Adımları sırala.|Kareyi cetvelle çiz > Köşelere A, B, C, D yaz > A ile C’yi birleştir > B ile D’yi birleştir|Önce şekli çizer, köşelerini adlandırır, sonra karşılıklı köşeleri birleştiririz.|ruler`),
    ...dy(`
    -Karenin köşegeni, kenarından kısadır.|Karşı köşeye giden yol kenardan uzundur. Cetvelle ölçerek görebiliriz.`),
  ],
  'my3-t4-kosegen-sekil': [
    ...sec(`
    Bir karenin bir kenarı 6 cm ise öteki kenarlarının her biri kaç cm’dir?|6|12;24;3|Karenin bütün kenarları aynı uzunluktadır.|ruler
    Bir dikdörtgenin üç kenarı sırayla 9 cm, 4 cm ve 9 cm. Dördüncü kenarı kaç cm’dir?|4|9;13;5|Dikdörtgende karşılıklı kenarlar eşittir. 4 cm’lik kenarın karşısı da 4 cm’dir.
    Aynı büyüklükte iki kareyi, birer kenarları tam çakışacak biçimde birleştirdik. Hangi şekil oluştu?|Dikdörtgen|Üçgen;Beşgen;Sekizgen|Uzun kenarı, kısa kenarının iki katı olan bir dikdörtgen oluşur.|puzzle
    Kare ile dikdörtgene ortak olarak hangi adı veririz?|Dörtgen|Üçgen;Beşgen;Altıgen|İkisinin de dört kenarı vardır.
    Çubuklarla ayrı ayrı bir beşgen ve bir üçgen yaptık. Her kenar bir çubuk ise kaç çubuk kullandık?|8|5;6;15|Beşgende 5, üçgende 3 kenar vardır: 5 + 3 = 8.
    Hangi şekil ile kenar sayısı doğru eşleşmiştir?|Altıgen: 6 kenar|Beşgen: 4 kenar;Sekizgen: 6 kenar;Üçgen: 5 kenar|Beşgenin 5, sekizgenin 8, üçgenin 3 kenarı vardır.
    Kare kâğıdın bir köşesinden küçük bir üçgen kestik. Kalan parçanın kaç kenarı olur?|5|4;3;6|Karenin 4 kenarı kalır, kestiğimiz yerde yeni bir kenar oluşur.|scissors`),
    ...sira(`Şekilleri kenar sayısı en az olandan başlayarak sırala.|Üçgen > Dörtgen > Beşgen > Altıgen > Sekizgen|Kenar sayıları 3, 4, 5, 6 ve 8’dir.`),
    ...dy(`
    +Karenin de karşılıklı kenarları eşittir.|Karenin bütün kenarları eşit olduğu için karşılıklı olanlar da eşittir.
    -Sekizgenin köşe sayısı, kenar sayısından fazladır.|Sekizgenin 8 kenarı ve 8 köşesi vardır.`),
  ],
  'my3-t4-cizim': [
    ...sec(`
    Eda cetvelin 1 çizgisinden başlayıp 7 çizgisine kadar çizdi. Çizgi kaç cm oldu?|6|7;8;5|7 − 1 = 6. Ölçerken 0 çizgisinden başlamak işi kolaylaştırır.|ruler
    Belimizin çevresini ölçmek için en uygun araç hangisidir?|Mezura|Cetvel;Kırık metre;Kareli kâğıt|Mezura esnektir, vücudu sarar.
    Noktalı kâğıtta üçgen çizmek için köşe olarak kaç nokta seçeriz?|3|2;4;6|Üçgenin üç köşesi vardır. Noktalar aynı doğru üzerinde olmamalıdır.
    Köşeleri K, L ve M olan üçgeni nasıl adlandırırız?|KLM üçgeni|KL üçgeni;ABC üçgeni;MN üçgeni|Üçgeni, üç köşesinin harflerini yan yana yazarak adlandırırız.
    Bilgisayarda şekil çizip köşelerini sürükleyerek değiştirmek için ne kullanırız?|Dinamik geometri yazılımı|Müzik çalma programı;Takvim uygulaması;Hesap makinesi|Bu yazılımlarla şekilleri çizer, büyütür ve inceleriz.|laptop
    Kareli kâğıtta çizgiler üzerinden iki kenarı 3, iki kenarı 7 birim olan dörtgen çizdik. Hangi şekil oldu?|Dikdörtgen|Kare;Üçgen;Altıgen|Karşılıklı kenarları eşit, uzun ve kısa kenarı farklı olan bu şekil dikdörtgendir.`),
    ...sira(`Cetvelle 8 cm’lik çizgi çiziyoruz. Adımları sırala.|Cetveli kâğıda yerleştir > Kalemi 0 çizgisine koy > 8 çizgisine kadar çiz > Çizginin uçlarına harf yaz|Çizmeye 0’dan başlarsak uzunluğu doğrudan okuruz.|ruler`),
    ...dy(`
    +Kareli kâğıda kare çizerken her kenarda aynı sayıda birim sayarız.|Karenin kenarları eşittir. Kareleri sayarak bunu kolayca sağlarız.
    -Okul bahçesinin boyunu ölçmek için en uygun araç 15 cm’lik cetveldir.|Uzun mesafede şerit metre kullanmak daha kolaydır.`),
  ],
  'my3-t4-cevre-birim': [
    ...sec(`
    Masanın uzun kenarı 8 karış, kısa kenarı 5 karış geldi. Çevresi kaç karıştır?|26|13;40;21|8 + 5 + 8 + 5 = 26|hand
    Bir kartın çevresi 18 ataş geldi. Bir ataş 2 cm ise çevre kaç cm’dir?|36|20;9;18|18 tane 2 cm vardır: 18 × 2 = 36.|paperclip
    Aynı masanın çevresi Ece’ye göre 26, öğretmenine göre 20 karış. Bunun nedeni nedir?|Karışlarının uzunluğu farklıdır|Masanın çevresi değişmiştir;Ece masayı ters çevirmiştir;Öğretmen iki kenarı saymamıştır|Öğretmenin eli daha büyüktür, daha az karışla ölçer.|hand
    Kare bir tepsinin çevresi 20 çubuk uzunluğunda. Bir kenarı kaç çubuktur?|5|4;10;16|Karenin 4 eşit kenarı vardır: 20 ÷ 4 = 5.
    Üçgen bir flamanın kenarları 6, 7 ve 7 ataş. Çevresi kaç ataştır?|20|13;14;21|6 + 7 + 7 = 20|paperclip
    Okuldaki kum havuzunun çevresini hangisiyle ölçmek daha kolaydır?|Adım ile|Ataş ile;Silgi ile;Parmak ile|Havuzun çevresi uzundur, büyük birimle daha az sayarız.|walking
    Halının çevresini 30 karış tahmin ettim, ölçünce 27 çıktı. Tahminim kaç karış fazlaydı?|3|57;7;13|30 − 27 = 3`),
    ...sira(`Bir kitabın çevresini ataşla ölçüyoruz. Adımları sırala.|Bir köşeden başla > Ataşları kenarlar boyunca diz > Başladığın köşeye ulaş > Bütün ataşları say|Her kenarı bir kez ölçer, sonra hepsini toplarız.|paperclip`),
    ...dy(`
    +Aynı çevreyi daha kısa bir birimle ölçersek daha çok birim kullanırız.|Ataş karıştan kısadır, bu yüzden daha çok ataş gerekir.
    -Çevreyi ölçerken köşegenin uzunluğunu da ekleriz.|Çevre yalnız kenar uzunluklarının toplamıdır.`),
  ],
  'my3-t4-litre': [
    ...sec(`
    Bidonda 3 litre su var. Yarım litrelik 2 bardak su aldık. Kaç litre su kaldı?|2|1;4;5|İki yarım litre 1 litre eder. 3 − 1 = 2.|water2
    Dolu olduğunda içinde 1 litreden az sıvı bulunan hangisidir?|Çay bardağı|Kova;Küvet;Damacana|Çay bardağı küçüktür, yarım litreden bile az sıvı alır.|glass
    1 litrelik bir kutu ve 3 tane yarım litrelik kutu süt var. Hepsi kaç yarım litre eder?|5|4;3;7|1 litre 2 yarım litredir. 2 + 3 = 5.|milk
    Hangisi 2 litreye eşittir?|4 yarım litre|2 yarım litre;3 yarım litre;1 litre ve 1 yarım litre|Her litre 2 yarım litredir: 2 + 2 = 4.
    Bora her gün 2 litre su içiyor. 4 günde kaç litre su içer?|8|6;4;2|2 × 4 = 8|water2
    Hangisinin miktarını litre ile söylemeyiz?|Karpuz|Süt;Su;Zeytinyağı|Litre sıvıları ölçer. Karpuzun kütlesini kilogramla söyleriz.`),
    ...sira(`Sıvı miktarlarını azdan çoğa doğru sırala.|Yarım litre > 1 litre > 3 yarım litre > 2 litre|3 yarım litre, 1 litre ile yarım litre eder. 2 litreden azdır.|bottle`),
    ...dy(`
    -3 tane yarım litre, 2 litreden fazladır.|2 litre 4 yarım litredir. 3 yarım litre bundan azdır.
    +2 litrelik şişe, yarım litrelik 4 kabı doldurur.|2 litrede 4 tane yarım litre vardır.`),
  ],
}
