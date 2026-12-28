/** 4. SINIF TÜRKÇE · Ada 5 (Yazım ve Noktalama) ek soruları (docs/meb-kitaplar/analiz/turkce-4.md) */
import type { Gen } from '../generators/helpers'
import { oku, sec, sira } from './kit'

export const TR4T5: Record<string, Gen[]> = {
  'tr4-t5-okuma-isaret': [
    ...oku('Alışveriş Listesi|cart|Babam alışveriş listesini okudu: pirinç, mercimek, limon… Ben de hepsini defterime yazdım. Sonra “Zeytin de alacak mıyız?” diye sordum. Babam elini alnına vurdu. “Eyvah, onu unutmuşum!” dedi. Çarşıdan saat 10.30’da döndük. Kahvaltımızı Rize’den gelen çayla tamamladık.', `
      Alışveriş Listesi metninde “limon” sözcüğünden sonraki üç nokta neyi gösterir?|Listenin sürdüğünü|Listenin bittiğini;Bir soru sorulduğunu;Babanın kızdığını|Üç nokta, benzer örneklerin devam ettiğini de bildirir.
      Metindeki “10.30” yazımında nokta neden kullanılmıştır?|Saat ile dakikayı ayırmak için|Cümleyi bitirmek için;Sıra bildirmek için;Kısaltma yapmak için|Saat ile dakika arasına nokta konur.`),
    ...sec(`
      “Sevgili Günlük( ) bugün yüzmeyi öğrendim.” Boşluğa hangi işaret gelir?|Virgül|Nokta;İki nokta;Soru işareti|Hitap sözlerinden sonra virgül konur.|notebook
      “Çantamda üç şey var( ) defter, kalem ve silgi.” Boşluğa hangi işaret gelir?|İki nokta|Virgül;Kesme işareti;Soru işareti|Örnekler sıralanmadan önce iki nokta konur.|backpack
      “Yaşasın( ) Okulumuzun bahçesine kar yağdı.” “Yaşasın” sözünden sonra ne gelir?|Ünlem işareti|Soru işareti;İki nokta;Kesme işareti|“Yaşasın” sözü sevinç bildirir.|snowflake
      “Kızım, montunu giy.” cümlesinde virgül neden kullanılmıştır?|Bir kişiye seslenildiği için|Sözcükler sıralandığı için;Söz yarım kaldığı için;Soru sorulduğu için|Seslenme sözlerinden sonra virgül konur.
      “Toplantı 14.00( )te başlayacak.” Boşluğa hangi işaret gelir?|Kesme işareti|Virgül;Nokta;Kısa çizgi|Rakamlara gelen ekler kesme işaretiyle ayrılır.|clock
      Deren “Seninle gelmek isterdim ama…” dedi. Üç nokta bize neyi anlatır?|Deren sözünü tamamlamamış.|Deren bir soru sormuş.;Deren çok sevinmiş.;Deren iki örnek vermiş.|Yarım bırakılan sözün sonuna üç nokta konur.
      “Yazın Bursa( )ya, Konya( )ya ve Sivas( )a uğradık.” Üç boşluğa da ne gelir?|Kesme işareti|Virgül;Tırnak işareti;Nokta|Şehir adları özel addır, ekleri kesmeyle ayrılır.|map
      “Nerede kaldın( ) Seni merak ettim( )” Boşluklara sırayla ne gelir?|Soru işareti – nokta|Nokta – soru işareti;Virgül – soru işareti;İki nokta – nokta|İlk cümle soru sorar, ikincisi bir durumu bildirir.
      “Masada tabak( ) çatal( ) bardak vardı.” İki boşluğa da hangi işaret gelir?|Virgül|İki nokta;Nokta;Ünlem işareti|Art arda sıralanan sözcükler virgülle ayrılır.|forkplate
      Ninem, Ömer’e “Acele etme, düşersin.” dedi. “Düşersin” diyen kimdir?|Ninem|Ömer;Annem;Dedem|Tırnak içindeki söz, onu söyleyen kişiye aittir.|oldwoman
      “Prof. Nil Er okulumuza geldi.” “Prof.” sözünden sonra neden nokta konmuştur?|Kısaltma olduğu için|Cümle bittiği için;Sıra bildirdiği için;Özel ad olduğu için|Profesör sözcüğünün kısaltması “Prof.” biçiminde yazılır.
      “Son başvuru: 12/05/2026” yazısında eğik çizgi ne işe yarar?|Gün, ay ve yılı ayırmaya|Saati ve dakikayı ayırmaya;Konuşmayı göstermeye;Sözü kısaltmaya|Tarihlerde gün, ay, yıl arasına nokta ya da eğik çizgi konur.|calendar`),
  ],
  'tr4-t5-yazim': sec(`
    Hangi sözcük doğru yazılmıştır?|gazete|süpermarkit;dinazor;eşortman|Doğruları: süpermarket, dinozor, eşofman.|newspaper
    “Çarşıdan maydonoz ve domates aldık.” Bu cümlede yanlış yazılan sözcük hangisidir?|maydonoz|çarşıdan;domates;aldık|Doğrusu “maydanoz”dur.
    Yağmurdan sonra çıkan yedi renkli kuşağın adı nasıl yazılır?|gökkuşağı|gök kuşağı;gök-kuşağı|Bu birleşik sözcük bitişik yazılır.
    “Uzun” sözcüğünün pekiştirmeli hâli hangisidir?|upuzun|up uzun;uzunuzun;uzupuzun|Pekiştirmeli sözcükler bitişik yazılır: upuzun.
    Hangi sözcüğün pekiştirmeli hâli yanlış verilmiştir?|temiz → temtemiz|siyah → simsiyah;kara → kapkara;boş → bomboş|“Temiz”in pekiştirmeli hâli “tertemiz”dir.
    349 sayısı yazıyla nasıl yazılır?|üç yüz kırk dokuz|üçyüz kırk dokuz;üçyüzkırkdokuz;üç yüz kırkdokuz|Sayıyı oluşturan her sözcük ayrı yazılır.|numbers
    Hangi sözcükteki “ki” kalıplaştığı için bitişik yazılır?|çünkü|demek ki;öyle ki;gördüm ki|Çünkü, sanki, oysaki gibi sözcükler kalıplaşmıştır.
    “THY” kısaltmasına gelen ek hangi cümlede doğru yazılmıştır?|THY’ye bilet sorduk.|THYye bilet sorduk.;THY’a bilet sorduk.;THY ye bilet sorduk.|THY “te-he-ye” okunur, ek buna göre gelir ve kesmeyle ayrılır.|airplane
    “Altıncı” sözcüğü rakamla nasıl yazılır?|6’ncı|6’ıncı;6.ncı;6 ncı|Altı sözcüğü ünlüyle bittiği için ek “-ncı” olur. “6.” biçimi de doğrudur.
    “Bu gün okula yürüyerek gittim.” cümlesindeki yanlış nasıl düzeltilir?|“Bugün” bitişik yazılır.|“Okula” ayrı yazılır.;“Yürüyerek” ayrı yazılır.;“Gittim” büyük harfle başlar.|İçinde bulunduğumuz günü anlatan “bugün” bitişik yazılır.
    “Kardeşim hergün süt içiyor.” cümlesinin doğru yazılışı hangisidir?|Kardeşim her gün süt içiyor.|Kardeşim hergün süt iciyor.;Kardeşim her gün süt iç iyor.;Kar deşim hergün süt içiyor.|“Her gün” iki ayrı sözcüktür.|milk
    “Kitaplık” sözcüğü satır sonuna sığmadı. Hangisi doğru bölünmüştür?|kitap-lık|kita-plık;kitapl-ık;k-itaplık|Sözcükler satır sonunda hecelerinden bölünür: ki-tap-lık.`),
  'tr4-t5-cumle-sonu': sec(`
    Hangi cümlenin sonundaki işaret yanlıştır?|Okul saat kaçta açılıyor.|Bugün hava çok sıcak.;Ne güzel bir resim bu!;Kapıyı kim çaldı?|Soru soran cümle soru işaretiyle biter.
    “Bu sorunun cevabını bilmiyorum( )” Sonuna neden soru işareti konmaz?|Cümle bir şey sormadığı için|Cümle çok kısa olduğu için;“Soru” sözü geçtiği için;Sevinç bildirdiği için|“Soru” sözcüğünün geçmesi cümleyi soru cümlesi yapmaz. Sonuna nokta konur.
    “Of, ayağım!” cümlesindeki ünlem işareti hangi duyguyu gösterir?|Acı|Sevinç;Özlem;Merak|Ünlem, acı bildiren sözlerden sonra da kullanılır.|bandage
    Kar yağdığına çok sevinen Su, duygusunu göstermek için cümleyi nasıl yazar?|Kar yağıyor!|Kar yağıyor.;Kar yağıyor?|Sevinci ünlem işareti belli eder.|snowman
    “Ne güzel çiçekler bunlar( )” Cümlenin sonuna hangi işaret gelir?|Ünlem işareti|Soru işareti;Virgül;Kesme işareti|“Ne” sözcüğü burada soru sormaz, beğeni bildirir.|flower
    “Kedim kayboldu( ) Onu gören var mı( ) Bana haber verin( )” Sırayla hangileri gelir?|nokta – soru işareti – nokta|soru işareti – nokta – nokta;nokta – nokta – soru işareti;virgül – nokta – soru işareti|Yalnız ortadaki cümle soru sorar.|cat
    Noktalama işareti konmamış hangi cümle soru işaretiyle bitmelidir?|Benimle oynar mısın|Seninle oynamak istiyorum;Oyunu çok sevdim;Haydi, oynayalım|“Mısın” sözündeki soru eki cümleyi soru yapar.
    “Bahçede güller, laleler, papatyalar( )” Örneklerin sürdüğünü hangi işaret gösterir?|Üç nokta|Soru işareti;Kesme işareti;İki nokta|Benzer örnekler sürüyorsa cümlenin sonuna üç nokta konur.|tulip`),
  'tr4-t5-dogru-yanlis': sec(`
    Satır başındaki konuşmalardan önce hangi işaret konur?|Konuşma çizgisi|Eğik çizgi;Kesme işareti;İki nokta|Konuşma çizgisi, karşılıklı konuşmaları gösterir.
    Noktalama ile ilgili hangi bilgi yanlıştır?|Soru cümlesi noktayla biter.|Özel ada gelen ek kesmeyle ayrılır.;Aktarılan söz tırnağa alınır.;Sıralanan sözler virgülle ayrılır.|Soru cümlesinin sonuna soru işareti konur.
    “29.10.1923” yazımındaki noktalar ne işe yarar?|Gün, ay ve yılı ayırır|Sıra bildirir;Cümleyi bitirir;Sözü kısaltır|Tarihlerde gün, ay ve yılın arasına nokta konabilir.|calendar
    Genel ağ adreslerinin bölümlerini hangi işaret ayırır?|Eğik çizgi|Virgül;Tırnak işareti;Ünlem işareti|Eğik çizgi (/) genel ağ adreslerinde kullanılır.|laptop
    Satıra sığmayan sözcüğü bölerken satır sonuna hangi işaret konur?|Kısa çizgi|Nokta;Virgül;Kesme işareti|Sözcük hecesinden bölünür, satır sonuna kısa çizgi konur.
    Hangisinde kesme işareti doğru kullanılmıştır?|Ahmet Bey’in arabası|Kitap’ın kapağı;Masa’nın örtüsü;Okul’un bahçesi|Kesme özel adlarda kullanılır. Kitap, masa ve okul özel ad değildir.
    Hangi cümlede virgül yanlış kullanılmıştır?|Elma, ve armut aldım.|Ali, buraya gelir misin?;Süt, peynir, ekmek aldık.;Evet, seni duydum.|“Ve” sözcüğünden önce virgül konmaz.
    “Sağlam” sözcüğünün pekiştirmeli hâli hangisidir?|sapasağlam|sap sağlam;sağlamsağlam;samsağlam|Bazı pekiştirmelerde araya “a” ya da “e” sesi de girer.
    “Cad.” kısaltması hangi sözcüğün yerine yazılır?|Cadde|Cadı;Cuma;Çarşı|Adres yazarken “cadde” sözcüğü “Cad.” diye kısaltılır.|houses
    Nokta hangisinde kullanılmaz?|Soru cümlesinin sonunda|Saat ile dakika arasında;Sıra bildiren sayıdan sonra;“Dr” kısaltmasının sonunda|Soru cümlesinin kendi işareti vardır.
    Türkiye Büyük Millet Meclisi adının doğru kısaltması hangisidir?|TBMM|T.B.M.M.;TBM;TMBM|Büyük harfli kısaltmalarda harflerin arasına nokta konmaz.
    Noktalama işaretleri en çok ne işe yarar?|Yazının doğru anlaşılmasına|Yazının uzun görünmesine;Sözcüklerin azalmasına;Harflerin büyümesine|İşaretler, okurken nerede duracağımızı ve sözün anlamını gösterir.|memo`),
  'tr4-t5-okuma-isaret-2': [
    ...oku('Tren Yolculuğu|train|Saat 08.15’te gardaydık. Görevli, “Biletler lütfen!” diye seslendi. Kuzenim Yağmur bana dönüp sordu: “Ankara’ya kaç saatte varırız?” Pencerenin önünden tarlalar, köyler, tepeler geçti. İki saat sonra trenimiz Ankara’ya girdi. O sırada Yağmur mışıl mışıl uyuyordu.', `
      Tren Yolculuğu metninde “sordu” sözcüğünden sonra neden iki nokta konmuştur?|Bir söz aktarılacağı için|Saat bildirildiği için;Cümle yarım kaldığı için;Sevinç bildirildiği için|Aktarılacak sözden önce iki nokta konabilir.
      Yağmur, soru işaretiyle biten cümlesinde neyi öğrenmek istiyor?|Yolun kaç saat süreceğini|Biletin kaç lira olduğunu;Trenin kaç vagonu olduğunu;Garın nerede olduğunu|“Kaç saatte varırız?” diye sormuştur.`),
    ...sec(`
      “Evet( ) seni duyuyorum.” Boşluğa hangi işaret gelir?|Virgül|İki nokta;Soru işareti;Kesme işareti|“Evet, hayır, peki” gibi sözlerden sonra virgül konur.
      “Müdür, Kapılar kapandı mı? diye sordu.” Bu cümlede hangi işaret unutulmuştur?|Tırnak işareti|Soru işareti;Kısa çizgi;Kesme işareti|Müdürün sözü tırnak içine alınmalıdır.
      “Aaa( ) Omzuma bir kelebek kondu( )” Boşluklara sırayla ne gelir?|Ünlem işareti – nokta|Nokta – soru işareti;Virgül – soru işareti;İki nokta – virgül|“Aaa” şaşkınlık bildirir, ikinci cümle ise olayı anlatır.|butterfly
      “Masanın boyu 90 cm’dir.” Bu cümlede kesme işareti neden kullanılmıştır?|Kısaltmaya gelen eki ayırmak için|Özel adı göstermek için;Sayıyı yazıya çevirmek için;Cümleyi ikiye bölmek için|Kısaltmalara gelen ekler kesmeyle ayrılır.|ruler
      “Konser 19 Mayıs( )ta, saat 20( )30’da.” Boşluklara sırayla ne gelir?|Kesme işareti – nokta|Nokta – kesme işareti;Virgül – nokta;Kısa çizgi – virgül|Tarihe gelen ek kesmeyle, saat ve dakika noktayla ayrılır.|music
      “Canım Ablacığım, kurabiyeleri dolaba koydum. Mert” Bu notta seslenme sözü hangisidir?|Canım Ablacığım|kurabiyeleri;dolaba koydum;Mert|Seslenme sözü notun kime yazıldığını gösterir, ardından virgül gelir.|cookie
      “Zeynep, Ali ile Kaan’ı oyuna çağırdı.” Virgüle dikkat et: Oyuna çağıran kim?|Zeynep|Ali;Kaan|Virgül, işi yapan Zeynep’i öteki adlardan ayırır.
      “Ninem (82 yaşında) hâlâ bisiklet sürer.” Yay ayraç içinde ne verilmiştir?|Ninenin yaşı|Ninenin adı;Bisikletin fiyatı;Evin numarası|Yay ayraç içindeki söz, cümleye ek bilgi katar.|bicycle
      “Kardeşim 3. sınıfa gidiyor.” cümlesindeki “3.” nasıl okunur?|üçüncü|üç;üçer;üçlü|Sayıdan sonraki nokta sıra bildirir.|school`),
  ],
  'tr4-t5-buyuk-harf': sec(`
    Göl adı hangisinde doğru yazılmıştır?|Van Gölü|van Gölü;Van gölü;van gölü|Göl, dağ, ırmak adlarının her sözcüğü büyük harfle başlar.
    Hayvana verilen ad hangi cümlede doğru yazılmıştır?|Kedimiz Boncuk uyuyor.|Köpeğimiz karabaş havladı.;Atımız yıldırım koştu.;Kuşumuz limon öttü.|Hayvanlara takılan adlar da özel addır.|paw
    Hangi cümlede saygı sözü doğru yazılmıştır?|Selma Hanım bizi çağırdı.|Selma hanım bizi çağırdı.;selma Hanım bizi çağırdı.;selma hanım bizi çağırdı.|Adlardan sonra gelen “Bey, Hanım” sözleri büyük harfle başlar.
    Cadde adı hangisinde doğru yazılmıştır?|Atatürk Caddesi|Atatürk caddesi;atatürk Caddesi;atatürk caddesi|Cadde ve sokak adlarının her sözcüğü büyük harfle başlar.
    Kerem, “… geç kalıyoruz.” dedi. Tırnak içindeki cümle hangi sözcükle başlamalıdır?|Çok|çok;ÇOK|Tırnak içindeki cümlenin ilk harfi büyük yazılır.
    Şiir yazarken büyük harf genellikle nerede kullanılır?|Her dizenin başında|Her sözcüğün başında;Yalnız son dizede;Yalnız başlığın sonunda|Dizeler büyük harfle başlar.|scroll
    Devlet adı hangisinde doğru yazılmıştır?|Türkiye Cumhuriyeti|Türkiye cumhuriyeti;türkiye Cumhuriyeti;türkiye cumhuriyeti|Devlet adlarının her sözcüğü büyük harfle başlar.|trflag
    Hangi sözcük cümlenin neresinde olursa olsun büyük harfle başlar?|İzmir|şehir;okul;öğretmen|İzmir özel addır, ötekiler ortak adlardır.
    “Yarın 30 ağustos zafer bayramı.” Kaç sözcüğün ilk harfi büyük olmalıydı?|Üç|Bir;İki;Dört|Doğrusu: 30 Ağustos Zafer Bayramı.
    Ulus adı hangi cümlede doğru yazılmıştır?|Müzede Türk halılarını gördük.|Dün japon çayı içtik.;Turistler alman kafilesiydi.;O, italyan yemeği pişirdi.|Ulus adları büyük harfle başlar: Japon, Alman, İtalyan.
    “Kar yağdı. okullar tatil edildi.” Bu yazıda hangi yanlış yapılmıştır?|Noktadan sonra küçük harf kullanılmış.|Nokta gereksiz yere konmuş.;“Kar” büyük harfle yazılmış.;“Tatil” küçük harfle yazılmış.|Noktadan sonra başlayan cümlenin ilk harfi büyük yazılır.
    Hangi cümlede büyük harfler doğru kullanılmıştır?|Bugün Tülay teyzem geldi.|Bugün Tülay Teyzem geldi.;Bugün tülay teyzem geldi.;bugün Tülay teyzem geldi.|Akrabalık bildiren sözcükler küçük harfle yazılır, kişi adı büyük harfle başlar.`),
  'tr4-t5-de-ki-mi': sec(`
    “Kitap da çok güzeldi.” cümlesinde “da” yerine hangi sözcük kullanılabilir?|dahi|çünkü;ama;gibi|Bağlaç olan “da” cümleye “bile, dahi” anlamı katar ve ayrı yazılır.
    Hangi cümleden “de” çıkarılırsa anlam bozulmaz?|Ege de geldi.|Köyde kaldım.;Cebimde para var.;Evde bekledim.|Bağlaç olan “de” çıkarılınca cümle bozulmaz, ek olan “-de” çıkarılınca bozulur.
    “Dolapta ki süt bitmiş.” cümlesinin doğru yazılışı hangisidir?|Dolaptaki süt bitmiş.|Dolap ta ki süt bitmiş.;Dolap taki süt bitmiş.;Dolapta-ki süt bitmiş.|Ek olan “-ki” bitişik yazılır.|milk
    “Sende mi geldin? Bende buradayım.” Bu yazıda “de” kaç yerde yanlış yazılmıştır?|İki|Bir;Üç;Hiç|Doğrusu: Sen de mi geldin? Ben de buradayım.
    “Pikniğe … ?” Boşluğa gelecek sözün doğru yazılışı hangisidir?|gelecek misiniz|gelecekmisiniz;gelecek mi siniz;gelecekmi siniz|Soru eki ayrı yazılır ama kendinden sonraki eklerle bitişir.
    Hangi cümledeki boşluğa “ki” ayrı yazılarak gelir?|Bir baktım … kar yağıyor.|Masada… kalem kimin?;Yarın… sınav zor mu?;Köyde… evimiz eski.|Bu cümlede “ki” iki cümleyi bağlar. Ötekilerde sözcüğe eklenir.
    Hangi cümlede soru eki vardır?|Kalemim sende mi?|Annemi aradım.;Kalemimi buldum.;Elimi yıkadım.|Soru eki “mi” ayrı yazılır ve cümleye soru anlamı katar.
    Mustafa “Kitap ta okudum.” yazdı. Yanlışını nasıl düzeltmelidir?|“Kitapta” sözünü bitişik yazmalı|“Kitap” sözünü büyük yazmalı;Sonuna soru işareti koymalı;“Okudum” sözünü ayırmalı|Buradaki “-ta” ektir. Bağlaç olan “da, de” hiçbir zaman “ta, te” olmaz.`),
  'tr4-t5-cumle-kur': [
    ...sira(`
      Parçaları sırala: saat bildiren cümleyi kur.|Tren > saat > 09.45’te > kalkacak.|Saat ile dakika arasına nokta konur, ek kesmeyle ayrılır.
      Parçaları sırala: içinde özel ad olan cümleyi kur.|Antalya’nın > uzun > sahillerini > gezdik.|Şehir adına gelen ek kesmeyle ayrılır.
      Parçaları sırala: seslenmeyle başlayan cümleyi kur.|Arkadaşlar, > lütfen > sıraya > geçelim.|Seslenme sözünden sonra virgül konur.
      Parçaları sırala: sevinç bildiren cümleyi kur.|Yaşasın, > kardan > adam > yapacağız!|Sevinç bildiren cümle ünlemle biter.
      Parçaları sırala: “de” bağlacı olan cümleyi kur.|Bu akşam > biz > de > size geliyoruz.|Bağlaç olan “de” ayrı yazılır.
      Parçaları sırala: Umut’un sorusunu aktaran cümleyi kur.|Umut sordu: > “Masadaki > kitap > kimin?”|Aktarılan söz tırnak içinde verilir.
      Parçaları sırala: “ki” bağlacı olan cümleyi kur.|Öyle çok > güldük > ki > karnımız ağrıdı.|Bağlaç olan “ki” ayrı yazılır.
      Parçaları sırala: tarih bildiren cümleyi kur.|Cumhuriyet, > 29 Ekim 1923’te > ilan > edildi.|Tarihe gelen ek kesmeyle ayrılır.`),
    ...sec(`
      Ninenin sözü hangi cümlede doğru aktarılmıştır?|Ninem, “Hoş geldiniz.” dedi.|“Ninem, Hoş geldiniz.” dedi.;Ninem, “Hoş geldiniz. dedi.”;Ninem, Hoş “geldiniz.” dedi.|Tırnak içine yalnızca ninenin söylediği söz alınır.
      “Kalem, silgi ve defter aldım.” Bu cümleye “cetvel” nasıl eklenir?|Kalem, silgi, cetvel ve defter aldım.|Kalem silgi cetvel ve defter aldım.;Kalem, silgi cetvel, ve defter aldım.;Kalem. Silgi. Cetvel ve defter aldım.|Sıralanan sözcüklerin arasına virgül konur, “ve”den önce konmaz.
      “oynuyor / Kedim / bahçede / topla” Bu parçalardan hangisi cümlenin başına gelir?|Kedim|oynuyor;bahçede;topla|Cümlenin ilk sözcüğü büyük harfle başlar.
      “mısın? / Bana / yardım / eder” Bu parçalardan hangisi cümlenin sonuna gelir?|mısın?|Bana;yardım;eder|Soru işareti cümlenin sonunda bulunur.
      “Buse okula gitti.” cümlesi soru cümlesine nasıl çevrilir?|Buse okula gitti mi?|Buse okula gittimi?;Buse okula gitti mi.;Buse okula gittin.|Soru eki ayrı yazılır, cümle soru işaretiyle biter.
      “Hava karardı eve döndük” İki cümle doğru biçimde nasıl ayrılır?|Hava karardı. Eve döndük.|Hava. Karardı eve döndük.;Hava karardı eve. Döndük.;Hava karardı eve döndük?|Biten her cümlenin sonuna nokta konur, yeni cümle büyük harfle başlar.`),
  ],
  'tr4-t5-yazim-dy': sec(`
    Hangisinde kısaltmaya gelen ek doğru yazılmıştır?|TRT’de film izledik.|TRT’da film izledik.;TRTde film izledik.;TRT de film izledik.|TRT “te-re-te” okunur, ek “-de” olur ve kesmeyle ayrılır.|television
    “On iki santimetre” ölçüsü hangisinde doğru kısaltılmıştır?|12 cm|12 cm.;12 Cm;12 CM|Santimetrenin kısaltması küçük harflerle ve noktasız yazılır.|ruler
    Hangi cümlede sayının yazımı doğrudur?|Cevizleri beşer beşer ayırdık.|Cevizleri 5’er 5’er ayırdık.;Cevizleri 5er 5er ayırdık.;Cevizleri beş er beş er ayırdık.|“Beşer, onar” gibi paylaştırma bildiren sayılar yazıyla yazılır.
    Hangi yazım “dokuzuncu” diye okunur?|9.|9;9’u;9’lar|Sayıdan sonra gelen nokta sıra bildirir.|numbers
    “Elma, armut vb. meyveler” sözünde “vb.” neyi bildirir?|Benzer örneklerin olduğunu|Meyvelerin bittiğini;Yalnız iki meyve olduğunu;Meyvelerin olgunlaştığını|“vb.” kısaltması “ve benzeri” demektir.
    “Av.” kısaltması hangi mesleği anlatır?|Avukat|Avcı;Aşçı;Antrenör|Av. Derya Ak: Avukat Derya Ak.
    Hangi soru cümlesi doğru yazılmıştır?|Hazır mısın?|Hazırmısın?;Hazır mı sın?;Hazır mısın.|Soru eki ayrı yazılır, sonrasındaki ek ona bitişir.
    Hangisi pekiştirmeli bir sözcük değildir?|mavimsi|kıpkırmızı;simsiyah;yusyuvarlak|Mavimsi “maviye yakın” demektir. Pekiştirme ise anlamı güçlendirir.
    Hangi sözün bitişik yazılması doğrudur?|biraz|herzaman;birgün;hiçkimse|Doğruları: her zaman, bir gün, hiç kimse.
    “Evde kimse yoktu, … kaldım.” Boşluğa gelen sözcüğün doğru yazılışı hangisidir?|yalnız|yanlız;yalınız;yanız|“Yalnız” sözcüğü “yalın” sözüyle ilgilidir: önce l, sonra n.
    Hangi sözcük yanlış yazılmıştır?|sipor|kravat;program;tren|Doğrusu “spor”dur. Baştaki iki ünsüzün arasına harf konmaz.
    Deney yapılan yerin adı nasıl yazılır?|laboratuvar|labaratuvar;laboratuar;labratuvar|Doğru yazım: la-bo-ra-tu-var.|testtube`),
}
