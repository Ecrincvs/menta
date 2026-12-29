/** 4. SINIF FEN BİLİMLERİ · 6. ünite ek soruları: bilinçli tüketim, tasarruf, geri dönüşüm, çevre (sınırlar: docs/meb-kitaplar/analiz/fen-bilimleri-4.md) */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const FEN4U6: Record<string, Gen[]> = {
  'fen4-u6-tasarruf-israf': [...sec(`
    Damlatan bir musluktan günde 20 litre su akıyor. 10 günde kaç litre su boşa gider?|200|20;30;2000|20 × 10 = 200 litre su israf olur.|droplet
    Küvette 150 litre, kısa duşta 50 litre su kullanılıyor. Duşu seçen kaç litre su kazandırır?|100|50;150;200|150 − 50 = 100 litre su korunur.|shower
    “Faturayı büyükler ödüyor, bana ne?” diyen arkadaşına hangi yanıtı verirsin?|“Kaynaklar hepimizin, korumalıyız.”|“Haklısın, istediğin gibi harca.”;“Kaynaklar hiç bitmez, merak etme.”;“Yalnızca büyükler tasarruf eder.”|Su ve enerji herkesin ortak kaynağıdır.
    Buzdolabı neden kalorifer peteğinin yanına konmaz?|Soğutmak için daha çok elektrik harcar|Kalorifer buzdolabının içini dondurur;Buzdolabı peteğin suyunu içine çeker;Petek buzdolabının sesini iyice artırır|Sıcak yerde duran buzdolabı daha çok çalışır.
    Bu ayın elektrik faturası çok yüksek geldi. Nedeni hangisi olabilir?|Klimanın boş evde açık kalması|Çamaşırların balkonda kurutulması;Merdivenin elle süpürülmesi;Perdelerin gündüz açılması|Kimse yokken çalışan cihaz elektriği boşa harcar.|plug
    Kışın hangi davranış evdeki ısının boşa gitmesini önler?|Pencere aralıklarını bantlamak|Kapıyı aralık bırakmak;Petekleri eşyayla örtmek;Pencereyi bütün gün açmak|Aralıklardan sızan sıcak hava daha çok yakıt harcatır.|house
    Montun sağlam ama sana küçük geliyor. İsraf olmaması için ne yaparsın?|İhtiyacı olan birine veririm|Eskidi diye çöpe atarım;Bahçede yağmurun altına bırakırım;Dolabın dibinde unuturum|Kullanılabilir eşyayı paylaşmak israfı önler.`), ...sira(`
    En az su harcayan davranıştan en çok harcayana doğru sırala.|Bir bardak su içmek > Kovayla araba yıkamak > Hortumla araba yıkamak|Sürekli akan hortum, kovadan çok daha fazla su harcar.|car`), ...dy(`
    -Okulda boşa akan suyu kapatmak bizim görevimiz değildir.|Nerede olursak olalım boşa akan suyu kapatmalıyız.`)],

  'fen4-u6-uc-kaynak': [...sec(`
    Hangi davranış aynı anda hem su hem elektrik tasarrufu sağlar?|Çamaşırları makine dolunca yıkamak|Boş odada yanan lambaları söndürmek;Tabaktaki yemeği bitirmek;Bayat ekmekten köfte yapmak|Makine daha az çalışır, böylece su da elektrik de azalır.
    Sebzelerin haşlama suyunu çorbaya katmak hangi iki kaynağı korur?|Su ve besin|Su ve kâğıt;Elektrik ve cam;Besin ve metal|Sudaki vitaminler de boşa gitmemiş olur.|bowl
    Torbası dolmuş elektrik süpürgesini kullanmayı sürdürmek neye yol açar?|Daha çok elektrik harcanmasına|Daha az su kullanılmasına;Besinlerin bozulmasına;Süpürgenin daha sessiz çalışmasına|Dolu torba çekişi azaltır, süpürge daha uzun süre çalışır.|broom
    Musluğa takılan tasarruf başlığı neyi azaltır?|Akan su miktarını|Suyun temizliğini;Musluğun sayısını;Besin çeşidini|Başlık, suyu havayla karıştırıp daha az akıtır.|droplet
    Yazın bahçeyi hangi vakitte sularsak su en az buharlaşır?|Sabah erken|Öğle vakti;Öğleden hemen sonra;En sıcak saatte|Serin saatlerde su havaya karışmadan toprağa geçer.|plant
    Elektriği boşa harcamak doğayı neden etkiler?|Üretilirken kaynaklar kullanılır|Kablolar toprağa karışıp erir;Lambalar yağmurun yağmasını keser;Prizler havayı aşırı soğutur|Elektrik üretmek için su ve yakıt gibi kaynaklar harcanır.|factory
    İki bardak çay yapacaksın. Su ısıtıcısına ne kadar su koymalısın?|İki bardak kadar|Ağzına kadar;On bardak kadar;Yarım kova kadar|Gereğinden çok suyu ısıtmak elektriği boşa harcar.|teapot`), ...sira(`
    Yemek israfını önleme adımlarını sırala.|Kaç kişi yiyecek, belirle > Yetecek kadar pişir > Tabağına yiyeceğin kadar al > Artanı dolaba kaldır|Planlı pişirmek ve artanı saklamak besinleri korur.|cook`), ...dy(`
    -Her gömlek için ütüyü yeniden ısıtmak tasarruftur.|Ütülenecekler biriktirilip bir kerede ütülenirse daha az elektrik harcanır.`)],

  'fen4-u6-bilincli-tuketici': [...sec(`
    Bozuk çıkan ürünü mağaza geri almıyor. Tüketici nereye başvurabilir?|Tüketici Hakem Heyetine|İtfaiye Müdürlüğüne;Halk Kütüphanesine;Meteoroloji Müdürlüğüne|Tüketici Hakem Heyeti, alışverişteki anlaşmazlıkları çözer.
    Ünlü bir sporcu reklamda bir ayakkabıyı övüyor. Bilinçli tüketici ne yapar?|Özelliklerini ve fiyatını araştırır|Reklamı görür görmez mağazaya koşar;Aynısından iki çift birden alır;Arkadaşlarına da aldırır|Reklam satmayı amaçlar, doğru bilgiye araştırarak ulaşırız.|television
    5 sabun gerekiyor. Tanesi 12 lira, 5’li paketi 50 lira. Hangisi doğrudur?|Paket 10 lira daha ucuzdur|Tek tek almak 10 lira daha ucuzdur;İkisinin fiyatı aynıdır;Paket 2 lira daha ucuzdur|Tek tek 5 × 12 = 60 lira eder. Paket 50 liradır.|soap
    Alışveriş fişini ve garanti belgesini neden saklarız?|Sorun çıkarsa hakkımızı aramak için|Evde süs olarak kullanmak için;Ürünü daha hızlı eskitmek için;Mağazaya reklam yapmak için|Belgeler, ürünü nereden ve ne zaman aldığımızı gösterir.|memo
    Ayakkabıları sağlam olan Toprak, moda diye bir çift daha almak istiyor. Bu nedir?|İstek|İhtiyaç;Tasarruf;Geri dönüşüm|İhtiyaç, gerçekten gerekli olandır. Bu yalnızca bir istektir.|shoe
    Alışverişe bez çantayla gitmek ne sağlar?|Plastik poşet kullanımını azaltır|Ürünlerin fiyatını yarıya düşürür;Ürünlerin son tarihini uzatır;Kasadaki uzun sırayı kısaltır|Bez çanta defalarca kullanılır, poşet atığı azalır.|basket
    A sınıfı makine biraz pahalı olsa da neden uzun sürede kazandırır?|Daha az elektrik harcar|Hiç elektrik kullanmadan çalışır;Daha büyük yer kaplar;Her yıl ucuzlar|Her ay daha düşük fatura gelir, aradaki fark kapanır.
    Çok pil harcayan bir oyuncak için en bilinçli seçim hangisidir?|Şarj edilebilir pil|Her gün yeni pil;Tarihi geçmiş pil;Akmış eski pil|Şarj edilebilir pil defalarca kullanılır, atık pil azalır.|battery
    Hangisi bilinçli tüketicinin davranışı değildir?|İndirim diye gereksiz ürün almak|Etiketi okuyup fiyata bakmak;Alışveriş listesine uymak;Yerli ve kaliteli ürünü araştırmak|İhtiyacımız olmayan ürün, indirimde bile olsa israftır.|cart`), ...dy(`
    +Bilinçli tüketici ülke ekonomisine de katkı sağlar.|Boşa harcanmayan kaynaklar ülkemizin kazancıdır.
    -Fiyatı yüksek olan ürün her zaman daha kalitelidir.|Kaliteyi fiyat değil, ürünün özellikleri gösterir.`)],

  'fen4-u6-donusum-kutulari': [...sec(`
    Yoğurdu biten kabı geri dönüşüm kutusuna atmadan önce ne yapmalıyız?|Çalkalayıp temizlemeliyiz|İçine başka çöp doldurmalıyız;Kâğıda sarmalıyız;Suyla doldurmalıyız|Yemek artığı, kutudaki öbür atıkları da kirletir.|jar
    Kâğıt kutusu ağzına kadar dolmuş. Elindeki eski gazeteyi ne yaparsın?|Kutu boşalana kadar saklarım|Kutunun yanına, yere bırakırım;Cam atık kutusuna atarım;Bahçede yakıp kül ederim|Beklersek kâğıt yine doğru kutuya gider ve çevre kirlenmez.|newspaper
    Kâğıt, plastik ve metal kutuları var. Kırık porselen tabak hangisine atılır?|Hiçbirine atılmaz|Kâğıt kutusuna;Plastik kutusuna;Metal kutusuna|Porselen bu kutularda toplanan maddelerden değildir.|plate
    Metal kapaklı cam kavanozu kutulara nasıl ayırırız?|Kapağı metale, kavanozu cama|Hepsini kâğıda;Kapağı cama, kavanozu metale;Hepsini plastiğe|Farklı maddelerden yapılan parçalar ayrı ayrı toplanır.
    Atıklar kutulara karışık atılırsa ne olur?|Ayırmak için fazladan emek harcanır|Atıklar kutuda kendiliğinden ayrılır;Bütün atıklar cama dönüşür;Kutular daha hafif olur|Baştan doğru ayırmak tesisteki işi kolaylaştırır.
    Sınıfta 14 eski defter, 9 pet şişe ve 6 teneke kutu toplandı. Kâğıt kutusuna kaç parça gider?|14|9;6;29|Yalnızca defterler kâğıttır. Şişeler plastik, tenekeler metal kutusuna gider.|numbers
    Geri dönüşüm kutuları neden okul ve park gibi yerlere konur?|Herkes kolayca ulaşsın diye|Kutular Güneş’ten ısınsın diye;Çocuklar içine saklansın diye;Çöpler dağılsın diye|Kutu yakın olunca atıklarımızı ayırmak kolaylaşır.|recycle2`), ...sira(`
    Bir pet şişeyi kutuya atma adımlarını sırala.|İçindekini tümüyle boşalt > Suyla çalkala > Ezip küçült > Plastik kutusuna at|Temiz ve ezilmiş şişe kutuda az yer kaplar.|bottle`), ...dy(`
    -Muz kabuğu kâğıt kutusuna atılır.|Meyve kabuğu kâğıt değildir, kutudaki kâğıtları kirletir.`)],

  'fen4-u6-geri-donusum': [...sec(`
    Boş cam şişeler geri dönüştürülünce hangisi üretilebilir?|Yeni bir cam kavanoz|Bir gazete;Bir tahta kaşık;Bir yün kazak|Cam eritilir ve yeniden cam eşyaya dönüşür.
    Parktaki hangi eşya, geri dönüştürülen pet şişelerden yapılmış olabilir?|Plastik çöp kovası|Demirden bir salıncak;Taş çeşme;Cam lamba|Pet şişe plastiktir, eritilince yeni plastik eşyaya dönüşür.
    Hangisi yeniden kullanım değil, geri dönüşümdür?|Eski gazeteden yeni kâğıt üretmek|Kavanozda düğme saklamak;Kutudan kalemlik yapmak;Eski çarşaftan birkaç toz bezi kesmek|Geri dönüşümde atık işlenir ve yeniden üretime girer.|newspaper
    Hangi davranış atığın hiç oluşmamasını sağlar?|Okula matarayla su götürmek|Pet şişeyi kutuya atmak;Poşeti çöpe atmak;Teneke kutuyu ezmek|En iyisi, atığı oluşmadan önlemektir.|backpack
    Hangisi geri dönüşümün yararlarından değildir?|Çöp miktarını artırması|Enerji tasarrufu sağlaması;Doğal kaynakları koruması;Ülke ekonomisine katkısı|Geri dönüşüm çöp miktarını azaltır.
    Teneke kutular geri dönüştürülünce hangi doğal kaynak daha az kullanılır?|Yer altındaki madenler|Ormandaki yaşlı ağaçlar;Tarladaki pamuklar;Denizdeki balıklar|Teneke metaldir, metal de yer altından çıkarılan madenlerden üretilir.|can
    Piller neden öbür çöplerden ayrı toplanır?|Zararlı maddeleri toprağa karışmasın diye|Toprağın altında bitkiye dönüşsün diye;Öbür çöplerden daha hızlı çürüsün diye;Çöp kutuları daha renkli görünsün diye|Pildeki maddeler toprağı ve suyu kirletir.|battery2
    “Geri dönüşümde atık, yeniden … olur.” Boşluğa hangisi gelir?|ham madde|çöp;fosil;toz|Tesislerde işlenen atık, yeni ürün yapımında kullanılır.`), ...oku('Okulda Atık Haftası||Ihlamur İlkokulu öğrencileri beş gün boyunca atık kâğıt topladı. İlk gün 8 kilogram, son gün 20 kilogram kâğıt getirdiler. Belediyenin aracı kâğıtları tesise götürdü. Öğrenciler hafta sonunda sınıflara, tek yüzü boş kâğıtlar için ayrı bir kutu koydu.', `
    Son gün ilk günden kaç kilogram fazla kâğıt toplanmıştır?|12|8;20;28|20 − 8 = 12 kilogram fazla toplanmıştır.
    Tek yüzü boş kâğıtlar neden ayrı kutuya konmuştur?|Boş yüzleri de kullanılsın diye|Hepsi hemen yakılsın diye;Kâğıtlar tesise hiç gitmesin diye;Kutular dolu görünsün diye|Önce boş yüz kullanılır, sonra kâğıt geri dönüşüme gider.`), ...dy(`
    -Geri dönüşüm için evde yapabileceğimiz bir şey yoktur.|Evde atıkları türlerine göre ayırmak ilk ve önemli adımdır.
    +Aynı kâğıt birden çok kez geri dönüştürülebilir.|Kâğıt her seferinde yeniden hamur yapılıp kullanılabilir.`)],

  'fen4-u6-cevre-adimlari': [...sira(`
    Cam şişenin geri dönüşümünü sırala.|Şişe cam atık kutusuna atılır > Tesiste temizlenip kırılır > Fırında eritilir > Yeni şişe biçimi verilir|Cam, eritilerek defalarca yeniden kullanılabilir.|glassbottle
    Bir pet şişenin yeni eşyaya dönüşmesini sırala.|Pet şişeler toplanır > Yıkanıp küçük parçalara ayrılır > Parçalar eritilir > Yeni plastik eşya yapılır|Plastik atık böylece yeni bir ürüne dönüşür.|recycle
    Teneke kutuların geri dönüşümünü sırala.|Kutular toplanıp tesise gider > Mıknatısla ayrılır > Fırında eritilir > Yeni metal eşya yapılır|Demir içeren tenekeler mıknatısla kolayca ayrılır.|can
    Kızartmadan kalan yağın doğru yolculuğunu sırala.|Yağın soğuması beklenir > Kapaklı kaba doldurulur > Toplama noktasına götürülür > Tesiste biyodizele dönüşür|Atık yağ lavaboya dökülmez, yakıta dönüştürülebilir.|cook
    Fidan dikme adımlarını sırala.|Toprakta çukur aç > Fidanı çukura yerleştir > Köklerin üstünü toprakla ört > Fidana su ver|Dikimden sonra verilen ilk su fidanın tutunmasını sağlar.|seedling
    Piknik bitince yapılacakları sırala.|Çöpleri yerden topla > Dönüşebilenleri ayır > Kutulara götürüp at > Alanı son kez kontrol et|Alanı bulduğumuzdan daha temiz bırakmalıyız.|basket
    Bulaşık makinesini tasarruflu kullanma adımlarını sırala.|Bulaşıkları yerleştir > Makinenin dolmasını bekle > Tasarruflu programı seç > Makineyi çalıştır|Dolu makine su ve elektriği boşa harcamaz.|plate
    Bir kâğıdı en verimli kullanma adımlarını sırala.|Bir yüzüne yaz > Öbür yüzünü de kullan > İki yüzü dolunca kutuya at|İki yüzü de kullanmak ağaçları korur.|memo
    Çevre için en iyi seçimden en kötüsüne doğru sırala.|Hiç atık çıkarmamak > Eşyayı yeniden kullanmak > Atığı geri dönüştürmek > Atığı çöpe atmak|Önce atığı önler, sonra yeniden kullanır, sonra dönüştürürüz.|recycle`), ...sec(`
    Geri dönüşüm kutusundan alınan atıklar önce nereye götürülür?|Ayrıştırma tesisine|Deniz kıyısına;Oyun parkına;Alışveriş merkezine|Tesiste atıklar türlerine göre ayrılır.|truck
    Cam atıklar eritilmeden önce neden temizlenir?|Kir, yeni camı bozmasın diye|Cam daha ağır olsun diye;Cam suda çözünsün diye;Cam yumuşak kalsın diye|Temiz ham maddeden sağlam ürün yapılır.
    Diktiğin fidanın yaşaması için sonraki aylarda ne yapmalısın?|Düzenli sulamalısın|Yapraklarını koparmalısın;Yerini her gün değiştirmelisin;Üstünü taşla örtmelisin|Küçük fidanların suya ve bakıma ihtiyacı vardır.|plant
    Kızgın yağı hemen plastik şişeye doldurmak neden yanlıştır?|Şişe eriyip bizi yakabilir|Yağ şişede anında buz gibi donar;Yağ suya dönüşüp akar;Şişe yağı içine çeker|Yağ önce soğutulmalı ve bu işi bir büyük yapmalıdır.|noentry
    Okulda tasarruf kampanyası başlatacaksınız. İlk adım hangisidir?|İsraf olan yerleri belirlemek|Kampanyanın sonucunu kutlamak;Kazananlara ödül dağıtmak;Afişleri panodan indirmek|Sorunu bilmeden doğru çözüm bulunamaz.
    Derin, yarısı dolu meyve suyu kutusunu geri dönüşüm kutusuna attı. Hangi adımı atladı?|Kutuyu boşaltmayı|Kutuyu boyamayı;Kutuyu tartmayı;Kutuyu ısıtmayı|İçinde sıvı kalan kutu öbür atıkları kirletir.
    Okuldan ilk ay 90 kg, ikinci ay 60 kg çöp çıktı. Çöp kaç kilogram azaldı?|30|60;90;150|90 − 60 = 30 kilogram azalmıştır.|chart
    Sınıftan en son çıkan çevre nöbetçisi ne yapmalıdır?|Işıkları kapatmalıdır|Musluğu açmalıdır;Bilgisayarı açmalıdır;Çöpü yere dökmelidir|Boş sınıfta yanan lamba elektriği boşa harcar.|school`), ...dy(`
    +Yeniden kullanmak, geri dönüştürmekten daha az enerji harcatır.|Yeniden kullanırken eritme ve taşıma gibi işler gerekmez.`)],

  'fen4-u6-cevre-koruma': [...sec(`
    Kirli atık su bir dereye bırakılırsa ilk olarak kimler zarar görür?|Derede yaşayan canlılar|Dağdaki kayaçlar;Gökyüzündeki bulutlar;Kutuptaki penguenler|Kirlenen suda balıklar ve bitkiler yaşayamaz.|fish
    Fabrika bacalarına filtre takmak en çok neyi korur?|Soluduğumuz havayı|Yer altındaki madenleri;Evdeki eşyaları;Sokaktaki ışıkları|Filtre, dumandaki zararlı maddelerin havaya karışmasını azaltır.|factory
    Hangisi hava kirliliğine yol açmaz?|Bisiklete binmek|Egzoz dumanı;Fabrika bacası dumanı;Orman yangını|Bisiklet yakıt kullanmaz, duman çıkarmaz.|bicycle
    Ormanda bırakılan kırık cam şişe neden tehlikelidir?|Hayvanları yaralayabilir|Toprağı gübreler;Ağaçları sular;Kuşlara yuva olur|Cam doğada çok uzun süre kalır ve canlılara zarar verir.|fox
    Göl kıyısında her hafta çöp birikiyor. En iyi çözüm hangisidir?|Çöpü toplayıp kıyıya çöp kutusu koymak|Çöplerin üstünü kalın bir kumla örtmek;Çöpleri suya atıp uzaklaştırmak;Kıyıyı kirli bırakıp başka göle gitmek|Çöp kutusu olunca insanlar çöpünü yere bırakmaz.|wastebasket
    Bir şehrin nüfusu artınca su ve enerji kullanımı nasıl değişir?|Artar|Azalır;Durur;Hiç değişmez|Daha çok insan daha çok kaynak kullanır, tasarruf önem kazanır.|cityscape
    Dünya’yı korumak neden çok önemlidir?|Yaşayabildiğimiz tek yerdir|En büyük gök cismidir;Işığını kendisi üretir;Hiç kirlenmez|Canlıların yaşadığını bildiğimiz başka bir gezegen yoktur.|earth
    Evine 500 metre uzaktaki okula gitmenin en çevreci yolu hangisidir?|Yürümek|Otomobille gitmek;Taksiyle gitmek;Motosikletle gitmek|Yürürken yakıt harcanmaz, hava kirlenmez.|walking
    Okul şenliğinde çöpü en çok hangisi azaltır?|Yıkanabilir tabak kullanmak|Plastik çatal dağıtmak;Kâğıt bardağı artırmak;Her yiyeceği ayrı poşetlemek|Tekrar kullanılan eşya atık oluşturmaz.|party`), ...sira(`
    Sokağa atılan bir poşetin yolculuğunu sırala.|Poşet sokağa atılır > Yağmur onu dereye sürükler > Dere onu denize taşır > Deniz canlıları zarar görür|Karada atılan çöp denizi de kirletebilir.|wave`), ...dy(`
    -Doğaya atılan plastik birkaç günde yok olur.|Plastik doğada yüzlerce yıl kalabilir.
    +Çevreyi korumak, gelecekte yaşayacak insanlar için de önemlidir.|Temiz su, hava ve toprak onların da ihtiyacıdır.`)],

  'fen4-u6-cevre-dogru-mu': [...sec(`
    Çevre kulübünün notlarından hangisi yanlıştır?|Kâğıdı bol kullanmak ağaçları çoğaltır|Toplu taşıma kullanmak havayı korur;Ağaçların kökleri toprağı tutar;Biten pil atık pil kutusuna atılır|Kâğıt ağaçlardan üretilir, fazla kullanım ağaçları azaltır.|notebook
    Yağış olmadı, barajdaki su çok azaldı. Hangi ikisinde sıkıntı yaşanabilir?|İçme suyu ve elektrikte|Rüzgâr ve güneşte;Ses ve ışıkta;Demir ve bakırda|Barajlar hem su sağlar hem elektrik üretiminde kullanılır.
    Dakikada 6 litre akan musluk 3 dakika boşa açık kaldı. Kaç litre su harcandı?|18|9;6;36|6 × 3 = 18 litre su boşa gitmiştir.|droplet
    Telefon dolduktan sonra şarj aletini prizde bırakmak neye yol açar?|Az da olsa elektrik harcanır|Telefon daha hızlı çalışır;Evdeki su azalır;Priz kendini kapatır|Fişte kalan aletler boş yere elektrik çeker.|plug
    “Tek başıma hiçbir şeyi değiştiremem.” diyen birine ne söylenir?|“Küçük adımlar birleşince büyür.”|“Evet, hiç uğraşma.”;“Çevre yalnızca büyüklerin işidir.”;“Başkaları kirletiyorsa sen de kirlet.”|Herkes küçük bir şey yaparsa sonuç büyük olur.|friends
    Su ısıtan aletin ayarını gereğinden çok yükseltmek neye yol açar?|Boşa enerji harcanmasına|Suyun hiç bitmemesine;Faturanın sıfıra inmesine;Muslukların tamir olmasına|Suyu gerektiğinden fazla ısıtmak enerji israfıdır.|thermometer
    Doğaya atılan bu atıklardan hangisi en uzun süre yok olmadan kalır?|Cam şişe|Elma kabuğu;Kuru yaprak;Kâğıt peçete|Cam doğada binlerce yıl bozulmadan kalabilir.|glassbottle
    Doğa yürüyüşünde çok güzel bir çiçek gördün. Çevreye zarar vermeyen davranış hangisidir?|Fotoğrafını çekmek|Kökünden sökmek;Yapraklarını koparmak;Üstüne basıp geçmek|Çiçekler böceklerin besini ve doğanın parçasıdır.|flower
    Kâğıt ağaçtan yapılır, ağaçlar havayı temizler. Bu iki bilgiden hangi sonuç çıkar?|Kâğıdı özenli kullanmak havayı da korur|Kâğıt havayı ağaçlardan iyi temizler;Ağaçlar kâğıttan yapılır;Havanın kâğıtla ilgisi yoktur|Daha az kâğıt harcarsak daha çok ağaç yerinde kalır.|evergreen`), ...sira(`
    Buzdolaplarını enerji sınıfına göre az harcayandan çok harcayana sırala.|A sınıfı > B sınıfı > D sınıfı > E sınıfı|Harf A’dan uzaklaştıkça harcanan elektrik artar.|chart`), ...dy(`
    +Sıcak suyu boşa akıtmak hem suyu hem enerjiyi israf eder.|Suyu ısıtmak için de enerji harcanır.
    -Geri dönüşüm olduğu için istediğimiz kadar çöp çıkarabiliriz.|Geri dönüşüm de enerji harcar, en iyisi az atık çıkarmaktır.`)],
}
