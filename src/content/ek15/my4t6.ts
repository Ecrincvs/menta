/** 4. SINIF MATEMATİK · 6. ada (Geometri ve Uzunluk) ek soruları */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY4T6: Record<string, Gen[]> = {
  'my4-t6-aci': [
    ...sec(`
    Bir açı, gönyenin dik köşesiyle karşılaştırıldı. Açıklığı gönyeninkinden az çıktı. Çeşidi nedir?|Dar açı|Dik açı;Geniş açı|Dik açıdan küçük olan açılar dar açıdır.
    Dizüstü bilgisayarın ekranı klavyeyle dik açı yapıyor. Ekran biraz daha geriye yatırılırsa aradaki açı hangi çeşit olur?|Geniş açı|Dar açı;Dik açı|Açıklık dik açıyı geçince geniş açı oluşur.
    Açının köşesi neresidir?|İki kenarın birleştiği nokta|Kenarların en uzak noktası;İki kenarın arasındaki boşluk;Daha uzun olan kenar|Açının iki kenarı köşe denilen noktada birleşir.
    Makasın kolları açıldıkça kolların arasındaki açı nasıl değişir?|Büyür|Küçülür;Değişmez|Kollar birbirinden uzaklaştıkça açıklık artar.|scissors
    Efe “Kenarları uzun çizilen açı daha büyüktür.” dedi. Ona ne söylenmelidir?|Açının büyüklüğünü açıklığı belirler|Kısa kenarlı açı daha büyüktür;Bütün açılar aynı büyüklüktedir;Açının büyüklüğünü köşesi belirler|Kenarlar uzatılsa da açıklık değişmez, açı aynı kalır.|thinking
    Saat 9.00’da akrep ile yelkovan arasında bir açı oluşur. Saat 10.00 olunca bu açı nasıl değişir?|Dik açıdan dar açıya döner|Dar açıdan dik açıya döner;Dik açıdan geniş açıya döner;Dik açı olarak kalır|Saat 10.00’da akrep yelkovana yaklaşır, açıklık azalır.|clock
    Dik açı iki eş parçaya ayrılırsa her parça hangi çeşit açı olur?|Dar açı|Dik açı;Geniş açı|Her parça dik açıdan küçüktür.
    Bir dik açının yanına bir dar açı eklenince oluşan büyük açı hangi çeşittir?|Geniş açı|Dar açı;Dik açı|Dik açıya ekleme yapılınca dik açıdan büyük bir açı oluşur.
    Hangisinde geniş açı görülür?|Arkaya yatırılmış koltukta|Defterin köşesinde;Az aralanmış makasta;Cetvelin köşesinde|Koltuğun sırtlığı arkaya yatınca oturma yeriyle dik açıdan büyük bir açı yapar.`),
    ...sira(`
    Açıları açıklığı en az olandan en çok olana sırala.|20° > 65° > 90° > 130°|20° ve 65° dar, 90° dik, 130° geniş açıdır.`),
    ...dy(`
    +Bütün dik açılar birbirine eşittir.|Nerede olursa olsun dik açının ölçüsü 90°’dir.`),
  ],
  'my4-t6-ucgen': [
    ...sec(`
    Eşkenar üçgenin bir kenarı 9 cm’dir. Öbür iki kenarının toplamı kaç santimetredir?|18|9;27;12|Bütün kenarlar 9 cm’dir: 9 + 9 = 18.
    Hangi çubuklarla ikizkenar ama eşkenar olmayan bir üçgen yapılır?|6 cm, 6 cm ve 4 cm|5 cm, 6 cm ve 7 cm;8 cm, 8 cm ve 8 cm;4 cm, 5 cm ve 6 cm|Yalnız iki çubuğun boyu eşit olmalıdır.
    Üçgenlere eşkenar, ikizkenar, çeşitkenar adları neye bakılarak verilir?|Kenar uzunluklarına|Köşe sayılarına;Boyandıkları renge;Çizildikleri yöne|Adların içindeki “kenar” sözcüğü bunu anlatır.
    Toprak “Üçgeni ters çevirince çeşidi değişir.” dedi. Hangisi doğrudur?|Çeşidi değişmez, kenarları aynı kalır|Çeşidi değişir, köşe sayısı azalır;Eşkenar olur, köşesi aşağı bakar;Çeşitkenar olur, kenarları eğilir|Döndürmek kenar uzunluklarını değiştirmez.|thinking
    Çeşitkenar üçgenin çevresi 24 cm, iki kenarı 7 cm ve 8 cm’dir. Üçüncü kenarı kaç santimetredir?|9|15;8;7|7 + 8 = 15 ve 24 − 15 = 9.
    Eşkenar üçgen için hangisi yanlıştır?|Bir açısı geniş açıdır|Üç kenarı eşittir;Üç köşesi vardır;Üç açısı vardır|Eşkenar üçgenin üç açısı da eşit ve dar açıdır.
    Kenarları 10 cm, 10 cm ve 5 cm olan üçgenin kısa kenarı 10 cm yapılırsa çeşidi nasıl değişir?|İkizkenardan eşkenara döner|Eşkenardan ikizkenara döner;Çeşitkenardan eşkenara döner;İkizkenardan çeşitkenara döner|Üç kenar da 10 cm olunca üçgen eşkenar olur.
    Köşeleri A, B ve C olan üçgenin kenarları hangileridir?|AB, BC ve CA|A, B ve C;AB, AC ve AA;ABC, BCA ve CAB|Her kenar, iki köşeyi birleştirir.
    Kare bir kâğıt, karşılıklı iki köşesini birleştiren çizgi boyunca kesiliyor. Oluşan üçgenler hangi çeşittir?|İkizkenar üçgen|Eşkenar üçgen;Çeşitkenar üçgen|İki kenarı karenin eş kenarlarıdır, kesim çizgisi ise onlardan uzundur.
    36 cm uzunluğundaki telin tamamıyla eşkenar üçgen yapılıyor. Bir kenarı kaç santimetre olur?|12|9;18;6|36 ÷ 3 = 12.`),
    ...dy(`
    -Bir üçgen hem eşkenar hem çeşitkenar olabilir.|Eşkenarda bütün kenarlar eşit, çeşitkenarda bütün kenarlar farklıdır.`),
  ],
  'my4-t6-sekil-bilgi': [
    ...sec(`
    Kare ile dikdörtgenin ortak özelliği olmayan hangisidir?|Dört kenarının da eşit olması|Dört köşesinin olması;Açılarının dik olması;Karşılıklı kenarlarının eşit olması|Dört kenarın da eşit olması karenin özelliğidir.
    Bir dikdörtgenin iki komşu kenarı 8 cm ve 5 cm’dir. Öbür iki kenarı kaç santimetredir?|8 cm ve 5 cm|8 cm ve 8 cm;5 cm ve 5 cm;4 cm ve 3 cm|Karşılıklı kenarlar eşit olduğu için aynı uzunluklar tekrar eder.
    İki eş kare, birer kenarları tam çakışacak biçimde birleştirilirse hangi şekil oluşur?|Dikdörtgen|Kare;Üçgen;Küp|Eni bir kare, boyu iki kare kenarı kadar olan bir dikdörtgen oluşur.
    Masadaki zarın kaç yüzü masaya değmez?|5|6;4;3|Küpün 6 yüzü vardır, biri masaya değer: 6 − 1 = 5.
    Dikdörtgen prizma biçimindeki bir kutunun kaç yüzü vardır?|6|4;8;12|Alt, üst, ön, arka ve iki yan olmak üzere 6 yüzü vardır.|package
    Silindirin açınımında hangi şekiller bulunur?|2 daire ve 1 dikdörtgen|2 üçgen ve 3 dikdörtgen;1 daire ve 2 kare;6 kare|Alt ve üst yüz dairedir, yan yüz açılınca dikdörtgen olur.
    Açınımı 2 üçgen ve 3 dikdörtgenden oluşan cisim hangisidir?|Üçgen prizma|Kare prizma;Silindir;Küp|İki üçgen alt ve üst yüz, üç dikdörtgen yan yüzdür.
    Işık, 5 kareden oluşan bir açınımı katlayıp küp yapmak istiyor. Ne olur?|Küpün bir yüzü açık kalır|Küpün iki yüzü açık kalır;Küp tam olarak kapanır;Karelerden biri artar|Küp için 6 kare gerekir, 1 kare eksiktir.|thinking
    4 köşem ve 4 dik açım var ama 4 kenarım birbirine eşit değil. Ben hangi şeklim?|Dikdörtgen|Kare;Üçgen;Daire|Yalnız karşılıklı kenarları eşit olan şekil dikdörtgendir.|detective
    Noktalı kâğıtta bir dikdörtgenin 3 köşesi işaretlendi. Kaç köşe daha işaretlenmelidir?|1|2;3;4|Dikdörtgenin 4 köşesi vardır: 4 − 3 = 1.
    Kare kâğıt, bir kenarı karşı kenarın üstüne gelecek biçimde katlanıp kesiliyor. Ne oluşur?|İki eş dikdörtgen|İki eş kare;İki eş üçgen;Dört eş kare|Kâğıt tam ortadan ikiye ayrılır.
    12 eş çubuğun tamamıyla bir kare yapılıyor. Karenin her kenarında kaç çubuk olur?|3|4;2;6|Dört kenar eşittir: 12 ÷ 4 = 3.`),
    ...sira(`
    Kartondan küp yapma adımlarını sırala.|Açınımı kartona çiz > Çevresinden kes > Çizgilerden katla > Kenarları birbirine yapıştır|Önce açınım çizilip kesilir, sonra katlanıp yapıştırılır.`),
    ...dy(`
    -Bir kare döndürülüp eğik durursa artık kare olmaz.|Dönünce kenarları ve açıları değişmez, yine karedir.`),
  ],
  'my4-t6-simetri': [
    ...sec(`
    Hangi harf, tam ortasından yukarıdan aşağı çizilen doğruya göre simetriktir?|A|F;N;P|A harfi ortadan katlanınca iki yanı üst üste gelir.
    Hangi büyük harfin simetri doğrusu yoktur?|Z|M;V;T|M, V ve T dikey doğru boyunca katlanınca üst üste gelir. Z ise hiçbir katlamada üst üste gelmez.
    Hangi harfin hem yatay hem dikey simetri doğrusu vardır?|O|A;B;Y|O harfi iki yönde de katlanınca üst üste gelir.
    Kâğıt ikiye katlandı ve kat yerinden yarım kalp kesildi. Kesilen parça açılınca ne görülür?|Tam bir kalp|İki ayrı yarım kalp;Yarım bir kalp;İki tam kalp|Kat yeri simetri doğrusudur, öbür yarım kendiliğinden oluşur.|heart
    Simetrik bir desende simetri doğrusunun sağında 3 çiçek var. Solunda kaç çiçek olmalıdır?|3|0;1;6|Doğrunun iki yanı birbirinin eşidir.|flower
    Nil aynaya bir adım yaklaştı. Aynadaki görüntüsü ne yapar?|O da aynaya yaklaşır|Aynadan uzaklaşır;Olduğu yerde kalır;İki katına çıkar|Görüntü ile Nil, aynaya hep eşit uzaklıktadır.
    Kanatları açık bir kelebek 8 cm genişliğinde. Simetri doğrusu ortadan geçiyor. Doğrunun bir yanı kaç santimetredir?|4|8;16;2|İki yan eşittir: 8 ÷ 2 = 4.|butterfly
    Doruk, simetri doğrusunun 5 birim solundaki noktanın simetriğini 4 birim sağa çizdi. Nereye çizmeliydi?|5 birim sağa|5 birim sola;10 birim sağa;4 birim sola|Nokta ve simetriği, doğruya eşit uzaklıkta ve karşı yanlardadır.|thinking
    Eş kenarları 6 cm, üçüncü kenarı 4 cm olan üçgenin kaç simetri doğrusu vardır?|1|0;2;3|İkizkenar üçgen yalnız eş kenarları üst üste gelecek biçimde katlanabilir.
    Simetri doğrusunun tam üzerinde duran bir noktanın simetriği nerededir?|Aynı yerde, doğrunun üzerinde|Doğrunun 1 birim sağında;Doğrunun 1 birim solunda;Şeklin en uzak köşesinde|Noktanın doğruya uzaklığı 0’dır. Katlayınca da yeri değişmez.
    Desenin yalnız sol yarısı çizildi: 4 mavi, 2 sarı kare. Simetriği tamamlanınca kaç mavi kare olur?|8|4;6;12|Sağ yarıda da 4 mavi kare olur: 4 + 4 = 8.
    Bir doğru, şekli iki parçaya ayırıyor ama şekil katlanınca parçalar üst üste gelmiyor. Ne söylenir?|Bu doğru simetri doğrusu değildir|Parçalar birbirinin eşidir;Şekil ikiye katlanamaz;Bu doğru şekli kesmiyordur|Simetri doğrusundan katlanınca iki parça tam üst üste gelir.`),
    ...sira(`
    Kareli kâğıtta bir noktanın simetriğini çizme adımlarını sırala.|Doğruya kaç kare olduğunu say > Doğrunun öbür yanına geç > Aynı sayıda kare ilerle > Yeni noktayı işaretle|Nokta ile simetriği doğruya eşit uzaklıkta olmalıdır.`),
    ...dy(`
    -Simetri doğrusu her zaman yukarıdan aşağı çizilir, yatay olamaz.|Simetri doğrusu yatay da eğik de olabilir. Dikdörtgenin hem dikey hem yatay simetri doğrusu vardır.`),
  ],
  'my4-t6-aci-sepet': [
    ...sec(`
    Açıölçerle 48° ölçülen açının dik açı olması için kaç derece büyümesi gerekir?|42°|52°;132°;90°|90 − 48 = 42.
    Hangi sepete yanlış açı konmuştur?|Dar açı: 35° ve 92°|Dar açı: 10° ve 88°;Dik açı: 90°;Geniş açı: 100° ve 170°|92°, 90°’den büyüktür. Geniş açı sepetine konmalıdır.|basket
    Ölçüsü tam sayı olan en büyük dar açı kaç derecedir?|89°|90°;99°;45°|Dar açı 90°’den küçüktür. 90’dan bir önceki sayı 89’dur.
    120° ölçüsündeki açı kaç derece küçültülürse dik açı olur?|30°|20°;60°;40°|120 − 90 = 30.
    30°, 90° ve 140° açılarının çeşitleri sırayla hangisidir?|Dar, dik, geniş|Dar, geniş, dik;Dik, dar, geniş;Geniş, dik, dar|30° dik açıdan küçük, 140° dik açıdan büyüktür.
    45° ölçüsünde iki açı yan yana birleştirilirse hangi çeşit açı oluşur?|Dik açı|Dar açı;Geniş açı|45 + 45 = 90 derece eder.
    Masal, 130° ölçüsündeki açıya dar açı dedi. Neden yanıldı?|130°, 90°’den büyüktür|130°, 90°’den küçüktür;130°, 90°’ye eşittir;Dar açılar ölçülemez|90°’den büyük açılar geniş açıdır.|thinking
    Geniş açı sepetinde 95°, 110° ve □ var. □ yerine hangisi gelebilir?|160°|60°;90°;85°|Geniş açının ölçüsü 90°’den büyük olmalıdır.
    Hangi iki açı aynı çeşittendir?|70° ve 15°|90° ve 91°;100° ve 80°;89° ve 90°|70° ve 15° dar açıdır. Öbür çiftlerde çeşitler farklıdır.
    Bir rampa yerle 15° açı yapıyor. Rampa 25° olacak biçimde dikleştirilirse açının çeşidi ne olur?|Dar açı kalır|Dik açı olur;Geniş açı olur|15° de 25° de 90°’den küçüktür.
    Dar açı sepetindeki en büyük açı 75°, en küçük açı 20°. Aralarındaki fark kaç derecedir?|55°|95°;45°;65°|75 − 20 = 55.`),
    ...sira(`
    Açıları dik açıya en yakın olandan en uzak olana sırala.|88° > 95° > 70° > 150°|90°’ye uzaklıkları sırayla 2, 5, 20 ve 60 derecedir.`),
    ...dy(`
    -İki dar açı birleştirilince her zaman dar açı oluşur.|Örneğin 60 + 50 = 110 derece eder, bu geniş açıdır.`),
  ],
  'my4-t6-uzunluk-sirala': [
    ...sec(`
    Hangi uzunluk en büyüktür?|3 m 20 cm|315 cm;3.000 mm;3 m|3 m 20 cm 320 cm eder. 3.000 mm ise 3 metredir.|ruler
    1 km □ 999 m. Kutuya hangi işaret gelir?|>|<;=|1 km 1.000 metredir ve 1.000 > 999.
    Ela 1 m 32 cm, Can 129 cm, Su 1 m 35 cm boyundadır. En kısa olan kimdir?|Can|Ela;Su|Ela 132, Can 129, Su 135 santimetredir.
    Rana “90 mm, 10 cm’den uzundur, çünkü 90 sayısı 10’dan büyüktür.” dedi. Doğrusu hangisidir?|10 cm daha uzundur, 100 mm eder|İkisi eşittir, 10 cm 90 mm eder;90 mm daha uzundur, 9 m eder;10 cm daha uzundur, 1.000 mm eder|Sayılara bakmadan önce birimler aynı yapılmalıdır: 10 cm = 100 mm.|thinking
    2 km 300 m ile 2.500 m arasında olan uzunluk hangisidir?|2.400 m|2.250 m;2 km 550 m;2 km 30 m|2 km 300 m 2.300 metredir. 2.400, 2.300 ile 2.500 arasındadır.
    Birimleri farklı uzunlukları sıralamadan önce ne yaparız?|Aynı birime çeviririz|Hepsini toplarız;Birimleri sileriz;Sayıları yuvarlarız|Aynı birimle yazılan uzunluklar kolayca karşılaştırılır.
    Kısadan uzuna sıralanan 30 cm, 5 m, 45 cm, 1 m, 2 m uzunluklarından hangisi yanlış yerdedir?|5 m|30 cm;45 cm;2 m|5 m hepsinden uzundur, en sonda olmalıdır.
    Yollar: A 1 km 200 m, B 1.150 m, C 1 km 50 m. En kısadan en uzuna sıralama hangisidir?|C, B, A|A, B, C;B, C, A;C, A, B|C 1.050, B 1.150, A 1.200 metredir.|map`),
    ...sira(`
    Şeritleri en kısadan en uzuna sırala.|Mavi: 45 mm > Sarı: 6 cm > Yeşil: 75 mm > Kırmızı: 1 m|Milimetreye çevirince 45, 60, 75 ve 1.000 mm olur.
    Uzunlukları en kısadan en uzuna sırala.|Karınca: 4 mm > Silgi: 5 cm > Kapı: 2 m > Köprü: 1 km|En küçük birim milimetre, en büyük birim kilometredir.`),
    ...dy(`
    +1 m 5 cm, 1 m 5 mm uzunluğundan büyüktür.|5 cm 50 mm eder, 5 mm’den uzundur.`),
  ],
  'my4-t6-geometri-dy': [
    ...sec(`
    Küpün bir köşesinde kaç ayrıt birleşir?|3|2;4;6|Odanın köşesinde olduğu gibi üç ayrıt bir noktada buluşur.
    2 üçgen ve 3 karenin toplam kaç kenarı vardır?|18|5;15;17|2 × 3 = 6 ve 3 × 4 = 12. Toplam 18 kenar eder.
    Dört açısı dik, kenarları 10 cm, 6 cm, 10 cm ve 6 cm olan şekil için hangisi doğrudur?|Dikdörtgendir ama kare değildir|Hem kare hem dikdörtgendir;Karedir ama dikdörtgen değildir;Kare de dikdörtgen de değildir|Karşılıklı kenarları eşittir ama dört kenarı eşit değildir.
    Hangi eşitlik yanlıştır?|6 m = 60 cm|7 cm = 70 mm;2 km = 2.000 m;300 cm = 3 m|1 m 100 cm’dir, 6 m 600 cm eder.|ruler
    Bir küpün açınımındaki her karenin kenarı 5 cm’dir. Küpün bir ayrıtı kaç santimetredir?|5|10;20;30|Karelerin kenarları katlanınca küpün ayrıtları olur.
    Bir kare, köşelerinden geçen iki çizgiyle çarpı biçiminde kesiliyor. Kaç üçgen oluşur?|4|2;3;8|İki kesim çizgisi ortada kesişir ve kareyi 4 eş üçgene ayırır.
    Poyraz “Her dikdörtgen karedir.” dedi. Hangi örnek yanıldığını gösterir?|Kenarları 3 cm ve 7 cm olan dikdörtgen|Kenarları 5 cm ve 5 cm olan dikdörtgen;Bir kenarı 4 cm olan kare;Bir kenarı 6 cm olan eşkenar üçgen|Kenarları 3 cm ve 7 cm olan dikdörtgenin dört kenarı eşit değildir.|thinking
    V biçimindeki iki çubuk, L biçimini alana kadar açılıyor. Aradaki açı nasıl değişir?|Dar açıdan dik açıya döner|Dik açıdan dar açıya döner;Dar açıdan geniş açıya döner;Geniş açıdan dik açıya döner|V harfinde dar açı, L harfinde dik açı vardır.
    Hangi bilgi yanlıştır?|Her üçgenin simetri doğrusu vardır|Her karenin dört dik açısı vardır;Her küpün altı yüzü vardır;Her üçgenin üç köşesi vardır|Çeşitkenar üçgenin simetri doğrusu yoktur.
    3 eş kare yan yana eklenip dikdörtgen yapılıyor. Kısa kenar 4 cm ise uzun kenar kaç santimetredir?|12|7;8;16|Uzun kenar üç kare kenarından oluşur: 3 × 4 = 12.
    İki eş küp birer yüzünden yapıştırılıyor. Dışarıda kaç kare yüz kalır?|10|12;11;8|İki küpün 12 yüzü vardır. Yapışan 2 yüz görünmez: 12 − 2 = 10.`),
    ...sira(`
    Köşe sayısı en az olandan en çok olana sırala.|Daire > Üçgen > Kare > Küp|Dairenin köşesi yoktur, üçgenin 3, karenin 4, küpün 8 köşesi vardır.`),
    ...dy(`
    +Bir üçgenin iki kenarı 6 cm ise üçüncü kenarı da 6 cm olabilir.|Üç kenarı da 6 cm olursa eşkenar üçgen olur.`),
  ],
}
