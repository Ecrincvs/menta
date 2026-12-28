/** 3. SINIF FEN · 4. ünite (Maddeyi Tanıyalım, Karıştırıp Ayıralım) ek soruları — FB.3.4.1–3; tanecik, buharlaştırma ve hâl değişimi yoktur */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN3U4: Record<string, Gen[]> = {
  'fen3-u4-kati-sivi-gaz': [...sec(`
    Ayranı sürahiden uzun bir bardağa boşalttın. Ne değişti?|Ayranın şekli|Ayranın tadı;Ayranın sıvı olması;Ayranın rengi|Sıvılar konduğu kabın şeklini alır, ama yine sıvıdır.|milk
    Kahvaltı masasında üç madde var: peynir, çay, çaydan çıkan buhar. Hâlleri sırayla nedir?|Katı, sıvı, gaz|Sıvı, katı, gaz;Gaz, sıvı, katı;Katı, gaz, sıvı|Peynirin şekli belli, çay kabına uyar, buhar odaya yayılır.|teapot
    Tuz da kabın şeklini alıyor gibi görünür. Neden sıvı değildir?|Taneleri şeklini korur|Tuz çok hafiftir;Tuzun tadı vardır;Tuz beyaz renkli bir maddedir|Tuz, küçük taneli bir katıdır. Her tanesinin kendi şekli vardır.
    Hangi üçlünün hepsi sıvıdır?|Süt, kolonya, sıvı yağ|Su, buz, buhar;Çay, şeker, bal kabağı;Ayran, hava, kum|Üçü de dökülür ve konduğu kabın şeklini alır.|droplet
    Bisiklet lastiği pompayla şişirildi. Lastiğin içine ne dolduruldu?|Gaz|Sıvı;Katı;Kum|Pompa havayı lastiğin içine sıkıştırır. Hava bir gazdır.|bicycle
    Balonun ağzını açınca hava “fıss” diye çıkıp odaya karıştı. Bu, gazların hangi özelliğidir?|Ortama yayılmaları|Şekillerini korumaları;Dibe çökmeleri;Elde tutulabilmeleri|Gazların belirli bir şekli yoktur, bulundukları yere yayılırlar.|balloon
    Deniz: “Çorba tabakta yuvarlak duruyor, demek ki katı.” Ona ne dersin?|Tabağın şeklini alan bir sıvıdır|Haklısın, yuvarlak olan her şey katıdır;Çorba bir gazdır;Çorbanın hâli olmaz|Çorba başka kaba konunca şekli değişir.|bowl`), ...dy(`
    -Göremediğimiz için hava bir madde değildir.|Hava görünmez ama vardır. Balonu şişirir, yaprakları oynatır.`)],

  'fen3-u4-hal-sorulari': [...sec(`
    Lastiği çekip bırakınca eski hâline dönüyor. Bu niteliğin adı nedir?|Esnek|Kırılgan;Pürüzlü;Kokulu|Esnek maddelerin şekli değişir, kuvvet kalkınca eski hâline döner.
    Taşınacak bir cam vazoyu battaniyeye sarmak neden akıllıcadır?|Cam kırılgandır|Cam esnektir;Cam sıvıdır;Cam üşür|Kırılgan maddeler çarpınca kırılır, korumak gerekir.
    Hangi maddede üç nitelik birden var: sert, renkli, tatlı?|Akide şekeri|Sünger;Cam bardak;Pamuk|Akide şekeri sert bir katıdır, renkli ve tatlıdır.|candy
    “Şekli yok, görünmüyor ama kokusunu alıyorum.” Bu madde hangi hâldedir?|Gaz|Katı;Sıvı;Taneli katı|Koku havaya yayılan gazla burnumuza ulaşır.|nose
    Yangın söndürme tüpüne çok miktarda gaz nasıl sığar?|Sıkıştırılarak|Dondurulup kesilerek;Süzgeçten geçirilerek;Kuma karıştırılarak|Gazlar sıkıştırılabilir, küçük yere çok miktarda konabilir.|extinguisher
    Maddeleri iki gruba ayırdık: sünger, pamuk, yastık / taş, çivi, bardak. Neye göre ayırdık?|Yumuşak ya da sert olmalarına|Sıvı ya da gaz olmalarına;Canlı ya da cansız olmalarına;Tatlı ya da ekşi olmalarına|İlk gruptakiler yumuşak, ikinci gruptakiler serttir.|sponge
    Oyun: “Bana bir madde söyle!” Lara “rüzgâr” dedi. Hangi cevap doğrudur?|Gaz, çünkü hareket eden havadır|Katı, çünkü ağaçları sallar;Sıvı, çünkü akıp gider;Madde değil, çünkü gözümüzle görünmez|Rüzgâr hareket eden havadır, hava da gazdır.|cloud
    Bir maddenin katı olduğunu anlamak için en uygun soru hangisi?|Kabı değişince şekli aynı mı?|Rengi koyu mu, açık mı?;Fiyatı pahalı mı?;Evde ya da okulda bulunuyor mu?|Katılar hangi kaba konursa konsun şeklini korur.|thinking`), ...dy(`
    -Bir madde aynı anda hem sert hem renkli olamaz.|Bir maddenin birçok niteliği olabilir. Kırmızı tuğla sert ve renklidir.
    +Sıvı yağın belirli bir şekli yoktur.|Sıvı yağ, şişede şişenin, kaşıkta kaşığın şeklini alır.`)],

  'fen3-u4-ayirma-laboratuvari': [...sec(`
    Kum–su karışımını dinlendirdik, kum dibe çöktü. Suyu nasıl alırız?|Yavaşça başka kaba boşaltırız|Kabı hızla sallarız;Karışımı kaşıkla yeniden karıştırırız;İçine daha çok kum atarız|Kabı sallarsak kum yeniden suya karışır.|water2
    Elekten geçen kum, elekte kalan çakıl. Eleme hangi farktan yararlanır?|Tanelerin büyüklüğünden|Tanelerin renginden;Tanelerin kokusundan;Tanelerin tadından|Küçük taneler delikten geçer, büyükler üstte kalır.
    Mıknatıs hangi karışımı ayıramaz?|Pirinç ile mercimeği|Demir tozu ile kumu;Çivi ile toprağı;Ataş ile düğmeyi|Mıknatıs pirinci de mercimeği de çekmez.|magnet
    Demlenmiş çayı bardağa dökerken çay yaprakları süzgeçte kaldı. Hangi yöntem kullanıldı?|Süzme|Eleme;Yüzdürme;Mıknatısla ayırma|Süzme, katıyı sıvıdan ayırır.|teapot
    Talaş, kum ve demir tozu bir arada. Kuru karışımda önce hangi aleti kullanmak kolaydır?|Mıknatıs|Süzgeç;Kaşık;Peçete|Mıknatıs önce demir tozunu çeker. Kalanı suda yüzdürebiliriz.|magnet
    Hangi işte eleme kullanılır?|Undaki topakları ayırırken|Makarnanın suyunu dökerken;Çivileri talaştan toplarken;Çamurlu suyu beklettiğimizde|Un elekten geçer, büyük topaklar elekte kalır.|cook
    Deney masasında karışımı koklamak ya da tatmak neden yasaktır?|Zararlı olabilir|Tadı güzel olabilir;Deney uzun sürer;Karışım azalır|Tanımadığımız maddeler bize zarar verebilir.|noentry
    Boşluğu doldur: “Suya atınca biri yüzer, biri batar. Bu iki maddeyi … ile ayırırız.”|yüzdürme|eleme;süzme;mıknatıs|Yüzdürmede suda yüzen madde üstten toplanır.
    Hangisi karışım değildir?|Bir kaşık şeker|Mercimek çorbası;Meyve salatası;Deniz suyu|Şeker saf maddedir. Ötekilerde birden fazla madde vardır.
    Meyve salatasına muz da ekledik. Karışımda ne oldu?|Madde çeşidi arttı|Karışım saf madde oldu;Elma muz tadını aldı;Bütün meyveler kayboldu|Karışıma yeni madde eklenebilir. Her meyve kendi tadını korur.|banana
    İki arkadaş aynı karışımı farklı yöntemle ayırdı, ikisi de başardı. Bu mümkün mü?|Evet, birden çok yol olabilir|Hayır, tek bir yol vardır;Hayır, biri mutlaka yanılmıştır;Evet, ama karışım yok olur|Örneğin çivi ile kum hem mıknatısla hem elekle ayrılabilir.
    Nohutları sudan ayırmak için hangi araç en uygundur?|Süzgeç|Mıknatıs;Cetvel;Büyüteç|Nohut süzgeçte kalır, su akar gider.|bowl`), ...dy(`
    -Karışımdaki kum ile su birleşip yeni bir taşa dönüşür.|Karışımda maddeler kendi özelliklerini korur, yeniden ayrılabilir.`)],

  'fen3-u4-deney-tasarla': [...sira(`
    Çivi, talaş ve kum karışımını ayırmayı sırala.|Mıknatısla çivileri al > Kalanı suya koy > Yüzen talaşı topla > Dipteki kumu süz|Önce mıknatıs, sonra yüzdürme, en son süzme kullanılır.|magnet
    Çakıl, kum ve suyu ayırmayı sırala.|Süzgeçle çakılları al > Kumlu suyu beklet > Kum dibe çökünce suyu boşalt|Büyük taneler süzgeçte kalır, küçük kum bekleyince çöker.
    Pirinç–toprak karışımını elemeyi sırala.|Eleğin altına tepsi koy > Karışımı eleğe dök > Eleği hafifçe salla > Üstte kalan pirinci topla|Toprak küçük taneli olduğu için elekten geçer.
    Güvenli bir deneyin adımlarını sırala.|Güvenlik kurallarını oku > Eldivenini tak > Deneyi yap > Eldiveni çıkarıp elini yıka|Güvenlik önlemleri deneyden önce alınır.|gloves
    Deney sonrasını sırala.|Sonucu deftere yaz > Hipotezinle karşılaştır > Araçları topla > Ellerini yıka|Sonucu unutmadan yazar, en sonda temizlik yaparız.|soap`), ...sec(`
    “Talaşı sudan süzerek ayırabilirim çünkü …” Hipotezi tamamla.|talaş süzgecin deliğinden geçmez|talaş süzgeçten suyla birlikte geçer;süzgeç metalden yapılmıştır;su soğuktur|İyi bir hipotezde neden böyle düşündüğümüzü de söyleriz.|wood
    Mercimek ile suyu ayırmak isteyen İdil masaya hangi aracı koymalı?|Süzgeç|Mıknatıs;Büyüteç;Termometre|Mercimek süzgeçte kalır, su alttaki kaba geçer.
    Deneyde demir tozu mıknatısa yapıştı ama talaş da aralarında kaldı. Ne yapılabilir?|Mıknatısı bir kez daha yaklaştırmak|Karışımı çöpe atmak;Sonucu deftere “ayrıldı” diye yazıp bitirmek;Talaşı tatmak|Tekrar denemek ayırmayı daha iyi hâle getirir.
    Suda yüzen talaşı toplamak için hangi araç kullanışlıdır?|Delikli kaşık|Cetvel;Makas;Mıknatıs|Delikli kaşık talaşı tutar, suyu geri akıtır.|wood
    Hangi deney planı kum–su karışımı için işe yaramaz?|Mıknatıs yaklaştırmak|Süzgece ince bez serip süzmek;Filtreden süzmek;Dinlendirip suyu boşaltmak|Mıknatıs ne kumu ne de suyu çeker.
    Yanlış hipotez kuran Ömer üzüldü. Ona ne söylersin?|Bu sonuç yeni bir hipotez kurdurur|Bir daha deney yapma;Defterdeki sonucu sil, kimseye söyleme;Başkasının sonucunu yaz|Bilim insanları da hipotezlerini yeniler ve yeniden dener.|sad
    Cam kap yerine şeffaf plastik kap kullanmanın iyi yanı nedir?|Düşünce kolay kırılmaz|Karışımı kendi ayırır;Suyu renklendirir;Kumu eritir|Güvenli malzeme seçmek deneyin parçasıdır.
    Deneyde ölçüm yapan Işıl, 40 nohut koydu, süzgeçte 37 nohut buldu. Kaç nohut kabın dibinde kaldı?|3|77;7;13|40’tan 37 çıkarılınca 3 kalır.
    Aynı karışımla hem elek hem mıknatıs denendi. Hangisinin daha iyi olduğunu nasıl anlarız?|Sonuçları karşılaştırarak|Aletlerin rengine bakarak;Aletlerin fiyatına bakarak;Kura çekerek|İki yöntemin ne kadar ayırdığını karşılaştırırız.
    Boşluğu doldur: “Deneyden önceki tahminim … , deneyde gördüğüm ise sonuçtur.”|hipotez|karışım;atık;nitelik|Hipotez, bildiklerimize dayanan ve denenebilen bir tahmindir.`), ...dy(`
    -Deneyde sonucu yazmaya gerek yoktur, aklımızda kalır.|Yazılan sonuç unutulmaz ve karşılaştırılabilir.
    +Deneyi tasarlarken hangi yöntemi kullanacağımızı önceden düşünürüz.|Plan yaparsak doğru araçları hazırlarız.
    -Gözümüze toz kaçarsa elimizle ovuştururuz.|Gözümüzü ovuşturmaz, hemen öğretmenimize söyleriz.`)],

  'fen3-u4-hangi-kutu': sec(`
    Cam kutusunun önünde üç atık var: kavanoz, cam şişe, gazete. Hangisi bu kutuya atılmaz?|Gazete|Kavanoz;Cam şişe;Üçü de atılır|Gazete kâğıttır, kâğıt kutusuna atılır.|newspaper
    Kırtasiyeden kalan karton ve eski dergiler için kaç farklı kutu gerekir?|Bir: Kâğıt|İki: Kâğıt ve cam;İki: Kâğıt ve metal;Üç: Kâğıt, cam, pil|Karton da dergi de kâğıt atıktır.
    Ayran kutusu plastikse, konserve kutusu metalse ikisi birlikte neden aynı kutuya atılmaz?|Farklı maddelerden yapılmışlardır|İkisi de çok hafiftir;İkisi de yuvarlaktır;Boyları ve ağırlıkları birbirine benzer|Atıklar yapıldıkları maddeye göre ayrılır.
    Pet şişeyi kutuya atmadan önce ne yapmak iyi olur?|İçini boşaltmak|İçine taş koymak;İçine pil koymak;Üstünü boyamak|İçinde sıvı kalan şişe öteki atıkları kirletir.|bottle
    Zeynep atık pili cebinde topluyor. Doğrusu ne olmalı?|Hemen pil kutusuna bırakmak|Okula getirip oynamak;Toprağa gömüp üstünü kapatmak;Suyla yıkamak|Pilin içinde zararlı maddeler vardır, üstümüzde taşımayız.|battery
    Sınıfta en çok kâğıt atık çıkıyor. Kâğıt kutusunu nereye koymak en akıllıcadır?|Kolay ulaşılan bir yere|Kilitli dolaba;Bahçenin dışına;Öğretmenin çantasına|Kutu yakın olursa herkes atığını doğru yere atar.|wastebasket
    Hangi atık bu dört kutudan hiçbirine uymaz: cam, kâğıt, plastik, metal?|Çürük elma|Cam şişe;Teneke kutu;Yoğurt kabı|Yiyecek artığı organik atıktır. Ondan bitkiler için kompost yapılabilir.|apple
    Aynı büyüklükte 12 kâğıt, 7 plastik, 5 metal atık toplandı. Kutular da eşit büyüklükte. Hangi kutu önce dolar?|Kâğıt|Plastik;Metal;Üçü aynı anda|Atıklar benzer büyüklükteyse sayısı en çok olan kutu önce dolar.|chart`),

  'fen3-u4-ne-kadar-surer': [...sec(`
    Pet şişe doğada yaklaşık 400 yılda yok olur. 400 yıl kaç yüzyıl eder?|4|40;400;14|100 yıl bir yüzyıldır. 400 yılda 4 tane yüzyıl vardır.|bottle
    Muz kabuğu en çok 9 ayda yok oluyor. Bu süre için hangisi doğrudur?|Bir yıldan kısadır|Bir yıldan uzundur;Tam iki yıldır;Bir haftadan kısadır|Bir yıl 12 aydır. 9 ay, 12 aydan azdır.|banana
    Yere atılan bir sakız doğada yaklaşık ne kadar kalır?|5 yıl|1 gün;5 ay;400 yıl|Küçücük sakız bile yıllarca doğayı kirletir.
    Kâğıt en geç 6 ayda, sakız 5 yılda yok oluyor. Hangisi doğada daha uzun kalır?|Sakız|Kâğıt;Eşittir;Bilinmez|5 yıl, 6 aydan çok daha uzundur.
    Bugün denize atılan pet şişeyi ne kadar sonra bulabiliriz?|Yüzlerce yıl sonra bile|Yalnız yarına kadar;En çok bir hafta;En çok bir ay|Pet şişe 400 yıl kadar yok olmaz.|wave
    Atıkların yok olma süresi neden bizi ilgilendirir?|Uzun süre doğada kalıp kirletirler|Atıklar pahalı satılır;Atıklar zamanla büyür;Toprağı bir gecede daha verimli yaparlar|Süre uzadıkça atık daha çok zarar verir.
    Bir piknikçi muz kabuğunu yere atıp “Nasılsa çürür.” dedi. En doğru cevap hangisi?|Aylar sürer, çöpe atmalısın|Haklısın, bir saatte çürür;Haklısın, hiç iz kalmaz;Çürümez, o bir metaldir|Muz kabuğunun yok olması 6–9 ay sürebilir.|banana
    Bez çanta kullanmak neden plastik poşetten iyidir?|Defalarca kullanılabilir|Daha çok atık çıkarır;Bir kez kullanılıp atılır;Doğada hiç bozulmaz|Az plastik kullanırsak doğada uzun süre kalan atık azalır.
    Kâğıt 3–6 ay, muz kabuğu 6–9 ayda yok olur. Bu iki sürenin ortak noktası nedir?|İkisi de bir yıldan kısadır|İkisi de bir yıldan çok uzundur;İkisi de bir gündür;İkisi de beş yıldır|Doğadan gelen bu atıklar plastiğe göre daha çabuk yok olur.
    Toprağa gömülen atıklardan hangisi torunlarımız zamanında bile durur?|Plastik şişe|Muz kabuğu;Kuru yaprak;Kâğıt peçete|Plastik yüzlerce yıl yok olmaz.
    Geri dönüşüme verilen 1 pet şişe doğada kaç yıl kalır?|Hiç kalmaz, işlenir|400 yıl kalır;100 yıl kalır;5 yıl kalır|Geri dönüşen şişe doğaya karışmaz, yeni bir ürün olur.|recycle
    “Ayran kutusu 5–100 yılda yok olur.” cümlesinden ne anlarız?|Süre koşullara göre değişir|Kutu her yerde tam 5 yıl kalır;Kutu bir ayda yok olur;Kutu hiç yok olmaz|Güneş, su ve toprak yok olma süresini etkiler.`), ...sira(`
    Doğada kalma süresini uzundan kısaya sırala.|Pet şişe > Sakız > Muz kabuğu > Kâğıt|400 yıl, 5 yıl, 6–9 ay ve 3–6 ay diye sıralanır.|hourglass2
    Kâğıdın geri dönüşüm yolunu sırala.|Gazete kâğıt kutusuna atılır > Tesise taşınır > Hamur hâline getirilir > Yeni kâğıt yapılır|Kullanılmış kâğıt yeniden kâğıt olabilir.|newspaper
    Plastiği azaltma planını sırala.|Evdeki plastikleri say > En çok kullanılanı bul > Yerine dayanıklı eşya seç > Bir hafta sonra yeniden say|Önce durumu görür, sonra çözüm bulup kontrol ederiz.
    Süreleri kısadan uzuna sırala.|3 ay > 9 ay > 5 yıl > 100 yıl > 400 yıl|Önce aylar, sonra yıllar gelir.`), ...dy(`
    -Küçük atıklar doğaya zarar vermez.|Sakız küçüktür ama yıllarca yok olmaz.
    +Bir atığı yeniden kullanmak, doğada kalmasını önler.|Yeniden kullanılan eşya atık olmaz.`)],

  'fen3-u4-tesis-bandi': sec(`
    Bantta demir içeren teneke kutular ve kâğıtlar karışık geliyor. Mıknatıs ne yapar?|Teneke kutuları çeker|Kâğıtları çeker;İkisini de iter;Kâğıtları ıslatır|Mıknatıs, demir içeren atıkları çeker.|magnet
    Tesiste plastikler suya atıldı, bazıları battı. Bu, hangi sınıf deneyine benzer?|Talaş ile kumu ayırmaya|Ataşları mıknatısla toplamaya;Çayı süzgeçten geçirmeye;Pirinci elekte elemeye|İkisinde de yüzen ve batan maddeler ayrılır.|water2
    Atık su süzgeçten geçti. Süzgecin üstünde ne kaldı?|Katı atık parçaları|Yalnız temiz su;Yalnız hava;Çözülmüş koku|Süzgeç katı parçaları tutar, su geçer.
    Evde ayrılmadan atılan çöpler tesisin işini nasıl etkiler?|Zorlaştırır|Bitirir;Hiç etkilemez;Kolaylaştırır|Karışmış ve kirlenmiş atıkları ayırmak zaman alır.|trash
    Boşluğu doldur: “Tesiste büyük parçalar … üstünde kalır, küçükler alta düşer.”|eleğin|mıknatısın;suyun;fırının|Eleme, parçaları büyüklüğüne göre ayırır.
    Hangi atık tesisteki mıknatısa yapışmaz?|Cam kavanoz|Demir çivi;Teneke kutu;Demir vida|Mıknatıs camı çekmez.|jar
    Tesis görevlileri neden eldiven ve maske takar?|Atıklardan korunmak için|Atıkları elleriyle ısıtmak için;Daha hızlı koşmak için;Müzik dinlemek için|Atıklar mikrop ve keskin parçalar taşıyabilir.|gloves
    Ayrılmış cam şişeler tesiste işlendi. Bunlardan ne yapılabilir?|Yeni cam kavanoz|Yeni gazete;Yeni pil;Yeni tahta masa|Cam atıktan yeniden cam eşya yapılır.|recycle`),

  'fen3-u4-atik-bilgisi': [...sec(`
    Okul bahçesindeki tek kutuya bütün atıklar birlikte atılıyor. En iyi çözüm nedir?|Etiketli ayrı kutular koymak|Kutuyu kaldırıp yerine bank koymak;Atıkları yakmak;Kutunun rengini değiştirmek|Her atık türü için ayrı kutu, ayrıştırmayı kolaylaştırır.|wastebasket
    Kâğıdı geri dönüştürünce ormanlar için ne olur?|Daha az ağaç kesilir|Daha çok ağaç kesilir;Ağaçlar küçülür;Ormana kâğıt dikilir|Kâğıt ağaçtan yapılır. Eski kâğıt kullanılırsa ağaçlar korunur.|tree
    Kolu kopan oyuncak için çevreye en uygun ilk adım hangisidir?|Tamir etmeye çalışmak|Hemen çöpe atmak;Denize bırakmak;Bahçede yakmak|Tamir edilen eşya atık olmaz.|teddy
    Küçülen montunu ihtiyacı olan birine veren Oya neyi sağladı?|Montun yeniden kullanılmasını|Montun geri dönüşüm tesisine gitmesini;Montun çöp olmasını;Montun yeni olmasını|Giyilebilen giysiyi paylaşmak hem yardımdır hem israfı önler.|gift
    Çöplerin yakılması neden istenmez?|Havaya zararlı gaz çıkar|Çöpler büyür;Yağmur azalır;Kâğıt çoğalır|Geri dönüşüm artınca yakılan çöp azalır, hava temiz kalır.|fire
    Boş araziye atılan çöpler zamanla neye yol açar?|Kötü kokuya, kirli toprağa|Verimli bir tarlaya;Temiz havaya;Yeni ormana|Karışık atıklar toprağı, suyu ve havayı kirletir.|trash
    Hangi davranış atık miktarını azaltmaz?|Her gün yeni pet şişe almak|Matara kullanmak;Kâğıdın iki yüzünü kullanmak;Bez çanta taşımak|Tek kullanımlık şişe her gün yeni atık demektir.|bottle
    Geri dönüşümün aile bütçesine katkısı nasıl olur?|Az harcama, az israf olur|Aile her gün para öder;Eşyalar daha pahalı olur;Aile daha çok çöp alır|Eşyaları yeniden kullanmak yeni alma ihtiyacını azaltır.|coin
    Boşluğu doldur: “Atıkları azaltırsak bizden sonraki … için de temiz bir dünya kalır.”|nesiller|oyuncaklar;kutular;mevsimler|Doğal kaynaklar gelecekte yaşayacak insanların da hakkıdır.|earth
    Kartondan araba yapan Emre’ye annesi “Atığı ürüne çevirdin.” dedi. Buna başka örnek hangisi?|Kavanozdan kalemlik yapmak|Kavanozu kırmak;Kavanozu dereye atmak;Kavanozu saklayıp unutmak|Atık eşyaya yeni bir görev vermek onu çöp olmaktan kurtarır.|jar`), ...dy(`
    +Geri dönüştürülen metalden yeni eşya yapılabilir.|Metal atıklar işlenip yeniden kullanılır.
    -Geri dönüşüm yalnız büyüklerin işidir.|Çocuklar da atıkları doğru kutuya atarak katkı sağlar.`), ...sira(`
    Bir çevre sorununu çözmeyi sırala.|Sorunu fark et > Nedenini araştır > Çözüm öner > Çözümü uygula > Sonucu değerlendir|Önce sorunu tanır, sonra çözüm deneriz.`)],
}
