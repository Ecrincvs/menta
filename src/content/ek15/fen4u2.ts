/** 4. SINIF FEN BİLİMLERİ · 2. ünite ek soruları: besin içerikleri, dengeli beslenme, taze besin, zararlı alışkanlıklar (sınırlar: docs/meb-kitaplar/analiz/fen-bilimleri-4.md) */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const FEN4U2: Record<string, Gen[]> = {
  'fen4-u2-besin-icerikleri': [...sec(`
    Mira’nın dizi sıyrıldı. Yaranın onarılmasında en çok hangi besin içeriği görev alır?|Protein|Karbonhidrat;Su;Yağ|Proteinler vücudumuzu yapar ve onarır.|bandage
    Ayı, kış uykusuna yatmadan önce bol bol yer. Vücudunda en çok hangisini depolar?|Yağ|Vitamin;Mineral;Su|Depolanan yağ, uzun süre aç kalınca enerji verir.|bear
    Kış aylarında bol sebze ve meyve yememiz neden önerilir?|Vitaminler vücut direncini artırır|Vitaminler vücudu ağırlaştırır;Vitaminler uyku ihtiyacını bitirir;Vitaminler susuzluğu artırır|Vitaminler hastalıklara karşı direncimizi artırır.|snowflake
    Hangi besin içeriği vücudumuza enerji vermez?|Mineral|Yağ;Karbonhidrat;Protein|Mineraller enerji vermez, vücudun düzenli çalışmasına yardım eder.
    Gereğinden fazla yenen ekmek ve makarnadaki karbonhidrat vücutta neye dönüşür?|Yağa|Suya;Minerale;Vitamine|Kullanılmayan karbonhidrat yağa dönüşerek depolanır.
    Besin içeriği ve görev eşleştirmelerinden hangisi yanlıştır?|Vitamin: enerji verir|Protein: onarır;Karbonhidrat: enerji verir;Su: vücudu düzenler|Vitaminler enerji vermez, düzenleyici olarak görev yapar.
    Uzun bir doğa yürüyüşüne çıkacak Eren’e hangi öğün daha çok enerji sağlar?|Bulgur pilavı ve ekmek|Salatalık, marul ve roka;Domates ve su;Maydanoz ve limon|Bulgur ve ekmek karbonhidrat bakımından zengindir.|walking
    Spor yaparken çok terleyen biri en çok neyi yerine koymalıdır?|Suyu|Yağı;Şekeri;Proteini|Terle birlikte vücudumuz su kaybeder.|running`), ...sira(`
    Vücudumuz enerji için besin içeriklerini hangi sırayla kullanır?|Karbonhidratlar > Yağlar > Proteinler|Enerji için önce karbonhidratlar, sonra yağlar, en son proteinler kullanılır.|zap`), ...dy(`
    -Kuru fasulyenin içinde hiç su yoktur.|Kuru görünen besinlerde bile az miktarda su bulunur.
    +Yağlar, bazı vitaminlerin vücuda alınmasına yardım eder.|Bazı vitaminler yağ ile birlikte vücuda alınır.`)],

  'fen4-u2-hangi-icerik': [...sec(`
    “Bir besinde en çok hangi içerik varsa onu o içerikle anarız.” Buna göre ayçiçeği çekirdeği neyle anılır?|Yağ|Karbonhidrat;Su;Mineral|Ayçiçeği çekirdeği bol yağ içerir, ondan sıvı yağ elde edilir.|sunflower
    Kahvaltıda yalnızca reçelli ekmek yedin. Hangi içeriği az almış olursun?|Protein|Karbonhidrat;Şeker;Nişasta|Yanına peynir ya da yumurta eklersen protein de alırsın.
    Patates dilimine lügol çözeltisi damlatıldı, damlanan yer mavi-mor oldu. Bu neyi gösterir?|Karbonhidrat bulunduğunu|Vitamin bulunmadığını;Besinin bozulduğunu;Yalnızca su bulunduğunu|Lügol çözeltisi karbonhidratlı besinde mavi-mor renk oluşturur.|testtube
    Ezilen ceviz kâğıda sürülünce kâğıtta yarı saydam bir leke kaldı. Bu leke neyi gösterir?|Yağ bulunduğunu|Tuz bulunduğunu;Şeker bulunduğunu;Hava bulunduğunu|Yağ kâğıtta kurumayan, yarı saydam bir leke bırakır.
    Hangi iki besin aynı besin içeriği bakımından zengindir?|Mercimek ve yumurta|Mercimek ve tereyağı;Ekmek ve balık;Pirinç ve zeytinyağı|Mercimek de yumurta da protein bakımından zengindir.
    “Ekmekte yalnızca karbonhidrat vardır.” diyen birine ne söylersin?|“Ekmekte başka içerikler de vardır.”|“Ekmekte hiçbir içerik yoktur.”;“Ekmekte yalnızca yağ vardır.”;“Ekmekte yalnızca su vardır.”|Besinlerin çoğunda birden çok içerik bulunur, biri daha fazladır.|bread
    Et yemeyen biri protein ihtiyacını hangisiyle karşılayabilir?|Kuru fasulye|Pirinç;Ayçiçek yağı;Bal|Kuru baklagiller bitkisel protein kaynağıdır.
    Tabağında karbonhidrat, protein ve yağ bir arada olsun istiyorsun. Hangisini seçersin?|Bulgur, nohut, zeytinyağı|Bulgur, makarna, ekmek;Balık, yumurta, tavuk;Tereyağı, zeytinyağı, ceviz|Bulgurda karbonhidrat, nohutta protein, zeytinyağında yağ boldur.|plate
    Lügol çözeltisi damlatılan pirinç mavi-mor oldu, yumurta akı ise mavi-mor olmadı. Hangi sonuç çıkar?|Pirinçte karbonhidrat boldur|Yumurta akı bir bitkidir;Pirinçte hiç su yoktur;İki besinin içeriği aynıdır|Mavi-mor renk, karbonhidratın bol olduğunu gösterir.`), ...sira(`
    Bir besinde karbonhidrat arama deneyini sırala (bir büyüğün yardımıyla).|Besinden küçük bir dilim al > Üzerine lügol çözeltisi damlat > Renk değişimini gözle > Gördüğünü deftere yaz|Deneyde önce uygular, sonra gözler ve kaydederiz.|lab`)],

  'fen4-u2-bitkisel-hayvansal': [...sec(`
    Tereyağı hangisinden elde edilir?|Sütten|Zeytinden;Mısırdan;Buğdaydan|Tereyağı sütün yağından yapılır, bu yüzden hayvansaldır.
    Ekmek, zeytin ve domatesten oluşan kahvaltıya hangisi eklenirse hayvansal besin de olur?|Haşlanmış yumurta|Fındık ezmesi;Üzüm pekmezi;Dilimlenmiş salatalık|Yumurta tavuktan elde edilen bir besindir.|egg
    Ekmek yapılan unun kaynağı hangisidir?|Buğday|Süt;Bal;Yumurta|Un, buğday tanelerinin öğütülmesiyle elde edilir.|wheat
    Hangi yemekte hem bitkisel hem hayvansal besin vardır?|Kıymalı ıspanak|Meyve salatası;Izgara balık;Zeytinyağlı taze fasulye|Ispanak bitkisel, kıyma hayvansal besindir.
    Çiçeklerden gelen bir tatlı olsa da bal neden hayvansal besin sayılır?|Onu arılar ürettiği için|Tadı şekerli olduğu için;Kavanozda satıldığı için;Rengi sarı olduğu için|Arılar çiçek özünü bala dönüştürür.|bee
    Ece’nin bitkisel besinler listesi: nohut, ceviz, peynir, pirinç. Hangisi listeden çıkarılmalı?|Peynir|Nohut;Ceviz;Pirinç|Peynir sütten yapılır, yani hayvansaldır.|memo
    Kuraklıkta otlar azalırsa inek sütü bundan nasıl etkilenir?|Süt miktarı azalabilir|Süt bitkiye dönüşür;Süt miktarı iki kat artar;Süt tümüyle suya dönüşür|İnekler bitkiyle beslenir. Yem azalınca süt de azalabilir.|cow`), ...sira(`
    Yoğurdun sofraya gelişini sırala.|İnek sağılır > Süt kaynatılır > Ilıyan süt mayalanır > Yoğurt buzdolabında bekletilir|Yoğurt sütten yapılır, bu yüzden hayvansal bir besindir.|cow`), ...dy(`
    -Fındık ezmesi hayvansal bir besindir.|Fındık bir bitkinin meyvesidir, ezmesi de bitkiseldir.`)],

  'fen4-u2-saglikli-secim': [...sec(`
    Doğum günü masasına gazlı içecek yerine hangisini koymak daha sağlıklıdır?|Ev yapımı ayran|Enerji içeceği;Şekerli soğuk çay;Boyalı meyve şurubu|Ayran yoğurt ve sudan yapılır, eklenmiş şeker içermez.|party
    Kantinde ara öğün alacaksın. Hangisi en besleyici seçimdir?|Peynirli sandviç|Büyük, renkli lolipop;Bir paket cips;Kremalı gofret|Peynir ve ekmek bize protein ve enerji verir.|sandwich
    Cips ve gofret gibi paketli yiyecekleri sık yemek neden önerilmez?|Çok yağ, tuz ya da şeker içerebilirler|Hiç enerji vermedikleri için aç bırakırlar;İçlerinde yalnızca su bulunduğu için;Paketleri çok renkli olduğu için|Fazla yağ, tuz ve şeker sağlığımıza zarar verir.
    Atakan her gün cips, haftada bir sebze yiyor. Hangi değişiklik daha sağlıklıdır?|Her gün sebze, ara sıra az cips|Her gün iki paket cips;Cipsi de sebzeyi de tümüyle bırakmak;Sebze yerine şekerleme yemek|Sebzeyi her gün, cipsi ara sıra ve az yemeliyiz.
    Birinde süt ve maya, öbüründe süt, şeker ve boya olan iki yoğurt var. Hangisi seçilmeli?|Yalnızca süt ve maya içeren|Şeker ve boya içeren;Kapağı daha renkli olan;Televizyonda reklamı çok yapılan|İçindekiler listesi sade olan ürün daha doğaldır.
    Ekran karşısında sürekli atıştırmak neden sağlıksızdır?|Ne kadar yediğimizi fark etmeyiz|Yediklerimiz hemen buharlaşır;Dişlerimiz daha hızlı uzar;Yemekler ekranda soğur|Dikkatimiz ekrandayken gereğinden fazla yiyebiliriz.|television
    Portakalın kendisini yemek, şekerli portakallı içeceğe göre neden daha iyidir?|Eklenmiş şeker almayız|Hiç vitamin almayız;Daha çok boya alırız;Hiç su almamış oluruz|Meyvede vitamin ve doğal şeker vardır, içeceğe ise şeker eklenmiştir.|orange`), ...dy(`
    +Çikolata ara sıra ve az miktarda yenebilir.|Şekerli yiyecekleri tümüyle yasaklamak yerine azaltmak yeterlidir.
    -Renkli şekerlemeler taze meyvenin yerini tutar.|Şekerlemede bol şeker, meyvede ise vitamin bulunur.`)],

  'fen4-u2-dengeli-beslenme': [...sec(`
    Tabağında pilav ve makarna var. Dengeyi sağlamak için hangisini eklersin?|Izgara tavuk ve salata|Ekmek ve börek;Patates ve bulgur;Erişte ve simit|Tavuk protein, salata vitamin sağlar, tabak çeşitlenir.
    Hangisi dengeli beslenmeyi yanlış anlatır?|Her besinden eşit miktarda yemektir|Farklı çeşitte besinler yemektir;Vücudun ihtiyacı kadar yemektir;Öğünleri düzenli yemektir|Besinlerin her birine ihtiyacımız aynı miktarda değildir.
    Bütün gün yük taşıyan biri ile masada çalışan birinin enerji ihtiyacı neden farklıdır?|Harcadıkları enerji farklıdır|Yaşadıkları şehirler farklıdır;Sevdikleri yemekler farklıdır;Giydikleri kıyafetler farklıdır|Çok hareket eden kişi daha çok enerji harcar.
    Aşırı kilo en çok hangi organımızı yorar?|Kalbimizi|Saçımızı;Kulağımızı;Tırnaklarımızı|Aşırı kiloda kalp kanı pompalamak için daha çok çalışır.
    Kilosu için endişelenen bir çocuk ailesiyle birlikte ne yapmalıdır?|Bir sağlık uzmanına danışmalıdır|Bütün gün aç kalmalıdır;Yalnızca su içmelidir;Tek çeşit besin yemelidir|Büyüme çağında beslenmeyi uzmanla planlamak gerekir.|doctor
    Kışın pazara giden biri hangi ikiliyi kendi mevsiminde bulur?|Portakal ve pırasa|Karpuz ve kiraz;Kavun ve şeftali;Çilek ve taze mısır|Portakal ve pırasa kış aylarında yetişir.|basket
    Haftanın her günü yalnızca köfte yiyen birinin beslenmesinde sorun nedir?|Besin çeşidi çok azdır|Hiç protein almaz;Yemekleri fazla sıcaktır;Öğün sayısı çok fazladır|Tek besin, ihtiyacımız olan bütün içerikleri veremez.`), ...sira(`
    Bir günün öğünlerini sırala.|Kahvaltı > Öğle yemeği > İkindi ara öğünü > Akşam yemeği|Öğünleri düzenli yemek gün boyu enerjimizi korur.|clock`), ...oku('Selim’in Bir Günü||Selim sabah kahvaltı etmeden okula gitti. Öğlen yalnızca patates kızartması yedi, yanında gazlı içecek içti. Okuldan sonra üç saat tablet başında oturdu. Akşam yemeğinde makarnasını bitirdi ama ıspanağı tabağında bıraktı.', `
    Selim o gün hangi besinlerden hiç yememiştir?|Sebze yemeği ve meyve|Yağlı yiyecekler;Şekerli içecekler;Karbonhidratlı yiyecekler|Ispanağı bırakmış, meyve de yememiştir. Vitamini eksik kalmıştır.
    Selim yarın için hangi planı yaparsa daha sağlıklı olur?|Kahvaltı edip okuldan sonra oynamak|Öğle yemeğini de atlayıp oturmak;İki bardak gazlı içecek içmek;Yalnızca akşam makarna yemek|Düzenli öğün ve hareket birlikte sağlığımızı korur.`), ...dy(`
    +Dengeli beslenmek hastalıklardan korunmamıza yardım eder.|Yeterli ve çeşitli beslenen vücut daha dirençli olur.
    -Hareketsiz kalmak obezite riskini azaltır.|Hareketsizlik obezite riskini artırır, hareket ise azaltır.`)],

  'fen4-u2-taze-besin': [...sec(`
    Dondurucudan çıkarılıp buzu çözülen et için hangisi doğrudur?|Yeniden dondurulmaz|Tezgâhta bir hafta bekler;Çiğ olarak yenebilir;Güneşte saklanır|Çözülen besinde mikroplar çoğalabilir, yeniden dondurmak güvenli değildir.
    Salatalığı tuzlu suda bekletip kışa hazırlama yönteminin adı nedir?|Turşu kurma|Dondurma;Kızartma;Haşlama|Tuzlu su, sebzelerin uzun süre bozulmadan kalmasını sağlar.|jar
    Buzdolabı yokken balıkları uzun süre saklamak için en çok hangisi kullanılırdı?|Tuz|Un;Nane;Süt|Tuzlama, çok eski bir besin saklama yöntemidir.|fish
    Besinler soğukta neden daha geç bozulur?|Mikroplar daha yavaş çoğalır|Besinler daha ağır olur;Besinlerin rengi değişir;Mikroplar besine dönüşür|Soğuk ortam mikropların çoğalmasını yavaşlatır.|microbe
    Ekmeğin bir köşesinde yeşil küf var. Ne yapılmalıdır?|Ekmeğin hiçbir yeri yenmemeli|Küflü köşe kesilip kalanı yenmeli;Ekmek kızartılıp yenmeli;Üstüne bal sürülüp yenmeli|Küf, göremediğimiz biçimde ekmeğin içine yayılmış olabilir.|bread
    Akşam yemeğinden artan çorba nasıl saklanmalıdır?|Kapaklı kapta, buzdolabında|Kapaksız kapta, balkonda;Kapaksız tencerede, ocak üstünde;Bardakta, pencere önünde|Kapalı kap ve soğuk ortam çorbanın bozulmasını geciktirir.
    Nohut ve mercimek gibi kuru gıdalar nerede saklanmalıdır?|Serin ve kuru bir dolapta|Islak bir tezgâhta;Güneş alan balkonda;Sıcak fırının içinde|Nem ve sıcak, kuru gıdaların bozulmasına yol açar.
    Sütün son kullanma tarihi 12 Mayıs, bugün 14 Mayıs. Ne yapılmalıdır?|Süt içilmemelidir|Koklanıp içilmelidir;Kaynatılıp içilmelidir;Yarısı içilmelidir|Tarihi geçen besin güzel görünse bile tüketilmez.|milk
    Tezgâhtaki balığın taze olduğunu hangisi gösterir?|Parlak gözler|Keskin kötü koku;Soluk renk;Dağılan et|Taze balığın gözleri parlak, eti sıkıdır.|fish2`), ...sira(`
    Kayısı kurutma adımlarını sırala.|Kayısılar yıkanır > Çekirdekleri çıkarılır > Tepsilere dizilip güneşe konur > Kuruyunca kavanoza doldurulur|Suyu azalan kayısı uzun süre bozulmadan kalır.|sun`), ...dy(`
    -Kurutulan meyvenin içindeki su miktarı artar.|Kurutma sırasında su azalır, bu yüzden meyve geç bozulur.`)],

  'fen4-u2-market-kontrol': [...sira(`
    Marketteki ürünleri sepete koyma sırasını düzenle.|Kuru gıdalar > Meyve ve sebzeler > Süt ürünleri > Dondurulmuş ürünler|Soğuk kalması gerekenler en son alınır, böylece daha az ısınır.|cart
    Eve gelince önce yerleştirilmesi gerekenden başlayarak sırala.|Dondurulmuş bezelye > Süt ve et > Kuru makarna|En çabuk etkilenen dondurulmuş ürün ilk yerleştirilir.|house
    Salata yapma adımlarını sırala.|Eller sabunla yıkanır > Sebzeler bol suda yıkanır > Bir büyükle birlikte doğranır > Kâsede karıştırılır|Önce temizlik, sonra hazırlık yapılır.|salad
    Pazardan elma alma adımlarını sırala.|Elmaların tazeliğine bak > Çürük olmayanları seç > Satıcı elmaları tartsın > Ücreti öde ve elmaları al|Önce seçer, sonra tarttırıp öderiz.|apple
    Bozuk çıkan ürün için yapılacakları sırala.|Ürünün bozuk olduğunu fark et > Alışveriş fişini bul > Ürünü ve fişi markete götür > Ürün değiştirilsin|Fiş, ürünü nereden ve ne zaman aldığımızı kanıtlar.|store
    Yoğurtların son kullanma tarihleri belli. Önce yenmesi gerekenden başla.|5 Mart > 9 Mart > 20 Mart > 2 Nisan|Tarihi daha yakın olan yoğurt önce tüketilir.|calendar
    Beslenme çantanı hazırlama adımlarını sırala.|Ellerini yıka > Sandviçini hazırla > Temiz bir kutuya yerleştir > Kutunun kapağını sıkıca kapat|Temiz eller ve kapalı kutu yiyeceği mikroptan korur.|sandwich`), ...sec(`
    Paketli besinlerin üzerinde hangi bakanlığın onayına bakarız?|Tarım ve Orman Bakanlığı|Kültür ve Turizm Bakanlığı;Gençlik ve Spor Bakanlığı;Ulaştırma ve Altyapı Bakanlığı|Besinlerin üretimini Tarım ve Orman Bakanlığı denetler.
    Peynirin yavaş yendiği bir evde hangi peynir alınmalıdır?|Tarihine 30 gün kalan|Tarihine 2 gün kalan;Tarihi silinip okunmayan;Tarihi dün biten|Yavaş tüketilen üründe tarihi uzak olan seçilir.|cheese
    Paketli bir ürünün üzerinde TSE damgası olması neyi gösterir?|Belirlenen kurallara uygun üretildiğini|Marketteki en ucuz ürün olduğunu;Son kullanma tarihinin hiç geçmeyeceğini;Yalnızca çocuklar için üretildiğini|TSE damgası, ürünün belirli kurallara uyduğunu anlatır.
    Alışverişe liste yaparak gitmek bize ne sağlar?|Gereksiz ürün almamızı önler|Ürünlerin tarihini uzatır;Marketteki fiyatları düşürür;Besinlerin tadını güzelleştirir|Listedeki ürünleri alınca evde fazla besin birikip bozulmaz.|memo
    İndirimdeki yoğurtların son kullanma tarihi yarın. Doğru davranış hangisidir?|Bugün yenecek kadar almak|On tane alıp bir ay bekletmek;Tarihi kalemle değiştirmek;Yoğurtları güneşte saklamak|İndirimli ürünü zamanında tüketebileceğimiz kadar alırız.
    Günlük süt, marketin güneş alan vitrininde duruyor. Neden almamalıyız?|Sıcakta bozulmuş olabilir|Şişesi çok parlak görünür;Süt yalnızca akşam satılır;Güneş sütü suya çevirir|Günlük süt soğukta tutulmazsa çabuk bozulur.|milk
    Tozlu bir yolda, üstü açık satılan yiyecek neden güvenli değildir?|Toz ve mikrop bulaşabilir|Tadı daha şekerli olur;Rengi güneşte daha parlak olur;Paketi daha ağır olur|Açıktaki yiyeceklere toz, sinek ve mikrop ulaşabilir.
    Bir besin paketinde hangisini bulmayı beklemeyiz?|Kasiyerin adını|Üretim tarihini;İçindekileri;Net miktarını|Pakette ürünle ilgili bilgiler yazar.|package
    Pakette “eksi 18 derecede saklayınız” yazıyor. Bu ürün nereye konur?|Dondurucuya|Kiler rafına;Mutfak masasına;Fırının içine|Eksi 18 derece, dondurucunun sıcaklığıdır.|ice
    Bisküvi paketinde sevdiğin çizgi kahraman var. Sağlıklı olup olmadığını nasıl anlarsın?|İçindekiler yazısını okuyarak|Kahramanın gülüşüne bakarak;Paketi sallayıp dinleyerek;Paketin rengini beğenerek|Paketin resmi değil, içindekiler yazısı bilgi verir.|cookie
    Kabuğunu soyacağımız portakalı da yıkarız. Neden?|Kabuktaki kir ellerimize geçer|Yıkanan portakal tatlanır;Portakalın suyu çoğalır;Kabuk kendiliğinden soyulur|Kabuktaki kir ve mikrop, soyarken meyveye bulaşabilir.|orange`), ...dy(`
    +Üzerinde hiçbir tarih yazmayan paketli ürünü almamalıyız.|Tarihi bilinmeyen ürünün taze olup olmadığını anlayamayız.
    -Yırtık paketteki bisküvi yeni poşete konursa güvenli olur.|Paket yırtıldığında içine çoktan kir ve mikrop girmiş olabilir.`)],

  'fen4-u2-besin-dogru-mu': [...sec(`
    Sofrada söylenenlerden hangisi yanlıştır?|“Gazlı içecek suyun yerini tutar.”|“Yemeği yavaş yemeliyiz.”;“Sofraya temiz elle oturmalıyız.”;“Tabağımızda sebze olmalı.”|Vücudumuzun su ihtiyacını en iyi su karşılar.
    Lokmaları iyice çiğnemek neden önemlidir?|Sindirimi kolaylaştırır|Yemeği soğutur;Besini çoğaltır;Boyu hemen uzatır|Küçülen lokmaları midemiz daha kolay sindirir.|tooth
    Beslenmeye hangileri ihtiyaç duyar?|Bütün canlılar|Yalnızca insanlar;Yalnızca çocuklar;Yalnızca hayvanlar|Canlılar yaşamak ve büyümek için beslenir.|friends
    Eşit miktarda alınan bu besinlerden hangisinde en çok su bulunur?|Karpuz|Kraker;Kuru fasulye;Ekmek|Karpuzun büyük bölümü sudur.|watermelon
    Doyduğu hâlde tabağını yeniden dolduran Arda’ya ne söylersin?|“Doyduysan artık durabilirsin.”|“Tencere boşalana kadar yemelisin.”;“Bu tabağı çok hızlı bitir.”;“Üstüne bir paket gofret de ye.”|İhtiyacımızdan fazla yersek gereksiz kilo alırız.|plate
    Sebze yemeklerini pek sevmeyen Sena ne yapabilir?|Farklı tarifler deneyebilir|Hiç sebze yemeyebilir;Onun yerine şekerleme yiyebilir;Öğünü tümüyle atlayabilir|Çorba, fırın ya da salata gibi farklı tarifler sebzeyi sevdirebilir.|broccoli
    Su içmek için susamayı beklemeli miyiz?|Hayır, gün boyu düzenli içmeliyiz|Evet, günde bir kez içmek yeter;Hayır, yalnızca yazın içmeliyiz;Evet, kışın hiç içmesek olur|Vücudumuz gün boyu su kaybeder, düzenli içmek gerekir.|glass
    Süt içmeyi sevmeyen biri kemikleri için hangisini yiyebilir?|Yoğurt ve peynir|Gofret ve şekerleme;Un ve nişasta;Cips ve kraker|Yoğurt ve peynirde de kalsiyum bulunur.|bone
    “Gece geç saatte çok yedim, bu yüzden …” Cümleyi hangisi doğru tamamlar?|uyumakta zorlandım|boyum hemen uzadı;gözlerim keskinleşti;saçım renk değiştirdi|Dolu mideyle yatmak uykumuzu bozar.|sleepy`), ...sira(`
    Yemek saatinde yapılacakları sırala.|Eller yıkanıp sofraya oturulur > Yemek yavaşça yenir > Sofra birlikte toplanır > Dişler fırçalanır|Yemekten önce ellerimizi, yemekten sonra dişlerimizi temizleriz.|forkplate`), ...dy(`
    -Şekerli yiyecekler dişlerimizi güçlendirir.|Şeker dişlerimizin çürümesine yol açar.
    +Çok tuzlu yiyecekleri az tüketmeliyiz.|Fazla tuz sağlığımızı olumsuz etkiler.`)],

  'fen4-u2-zararli-aliskanlik': [...sec(`
    Sigara paketlerinin üzerinde neden uyarı resimleri vardır?|Zararlarını hatırlatmak için|Paketi süslemek için;Satışını artırmak için;Paketin fiyatını göstermek için|Uyarılar insanları sigaradan uzaklaştırmayı amaçlar.|noentry
    Evinize gelen biri salonda sigara yakmak istiyor. Hangisi söylenebilir?|“Evimizde içilmiyor, lütfen yakmayın.”|“Pencere kapalıyken içebilirsiniz.”;“Çocukların yanında içebilirsiniz.”;“Bize de duman gelsin.”|Kimsenin başkasını dumana maruz bırakmaya hakkı yoktur.
    Sigarayı bırakmak isteyen bir yakınımıza nasıl destek oluruz?|Onu yüreklendirip uzman öneririz|Yanında sigaradan övgüyle söz ederiz;Ona yeni bir paket hediye ederiz;Bırakamayacağını söyleriz|Uzman desteği ve moral, bırakmayı kolaylaştırır.|handshake
    Yeşilay Haftası için hangi slogan uygundur?|“Temiz nefes, sağlıklı yaşam!”|“Bir kereden bir şey olmaz!”;“Herkes içiyor, sen de dene!”;“Büyüyünce içebilirsin!”|Slogan zararlı alışkanlıktan uzak durmaya çağırmalıdır.|speaker
    Uzun yıllar sigara içen birinin ağzında hangi sorun görülebilir?|Diş eti hastalığı|Daha beyaz dişler;Daha sağlam dişler;Daha ferah bir nefes|Sigara dişlere ve diş etlerine zarar verir.|tooth
    Alkol midenin iç yüzeyini nasıl etkiler?|Tahriş eder, yaraya yol açabilir|Güçlendirir, daha sert yapar;Temizler, parlak hâle getirir;Büyütür, iki katına çıkarır|Alkol midenin iç yüzeyine zarar verir.
    Sigarayı özendiren bir video karşına çıktı. Ne yaparsın?|Kapatır, büyüğüme anlatırım|Arkadaşlarıma gönderirim;Sonuna kadar izlerim;Videodaki kişiyi taklit ederim|Özendirici içeriklerden uzak durur, güvendiğimiz büyüğe haber veririz.|phone
    Uzun süredir sigara içen biri merdiven çıkarken neden çabuk yorulur?|Akciğerleri iyi çalışmadığı için|Ayakkabısı ağır olduğu için;Merdivenler uzadığı için;Kemikleri kısaldığı için|Zarar gören akciğerler vücuda yeterince oksijen sağlayamaz.
    Sigarayla ilgili hangi düşünce yanlıştır?|“İstediğim an kolayca bırakırım.”|“Dumanı sağlığıma zarar verir.”;“Yanımdakileri de etkiler.”;“Hiç başlamamak en iyisidir.”|Sigara bağımlılık yapar, bırakmak zordur.|thinking
    On sekiz yaşından küçüklere sigara satılması yasaktır. Bu kuralın amacı nedir?|Çocukları sigaradan korumak|Sigaranın fiyatını ucuzlatmak;Marketleri erken kapatmak;Büyüklere daha çok sigara satmak|Sigaraya erken yaşta başlamak bağımlılığa yol açar.|noentry`), ...sira(`
    Yeşilay Haftası için afiş hazırlama adımlarını sırala.|Konuyu araştır > Kısa bir slogan bul > Resmini çiz, sloganını yaz > Afişi okul panosuna as|Önce bilgi toplar, sonra afişi hazırlarız.|palette`), ...dy(`
    +Sigaraya hiç başlamamak, onu bırakmaktan daha kolaydır.|Bağımlılık oluşunca bırakmak zorlaşır.
    -Alkol, sporcuların daha güçlü olmasını sağlar.|Alkol dengeyi ve algılamayı bozar, vücudu zayıflatır.`)],

  'fen4-u2-zarar-dogru-mu': [...sec(`
    Sigara içenlerde daha sık görülen akciğer hastalığı hangisidir?|KOAH|Suçiçeği;Kabakulak;Kızamık|KOAH, nefes almayı zorlaştıran bir akciğer hastalığıdır.|hospital
    Sigara içen biri bırakmakta neden zorlanır?|Vücudu nikotine alışmıştır|Vücudu dumanla beslenir;Akciğeri iyice güçlenmiştir;Kemikleri nikotinden oluşur|Nikotin, vücudun sigarayı yeniden istemesine yol açar.
    Aynı yaştaki iki koşucudan sigara içen 1 km’de, içmeyen 4 km’de yoruldu. Ne çıkarılır?|Sigara dayanıklılığı azaltır|Sigara koşuyu hızlandırır;Koşmak zararlıdır;Sigaranın etkisi yoktur|Sigara, akciğerlerin çalışmasını zorlaştırır.|running
    Hangi yerde başkasının sigara dumanını soluma olasılığı en azdır?|Dumansız bir parkta|Sigara içilen kapalı bir odada;Sigara içilen bir arabada;Sigara içilen bir salonda|Temiz havada, sigara içilmeyen yerlerde bulunmak bizi korur.|tree
    Sigarayı bırakan Halil Bey’in vücudunda zamanla ne beklenir?|Nefesinin rahatlaması|Dişlerinin daha çok sararması;Öksürüğünün sürekli artması;Koku alamaması|Sigara bırakılınca vücut kendini onarmaya başlar.
    Sigara içmek, kanın vücutta dolaşmasını nasıl etkiler?|Zorlaştırır|Kolaylaştırır;Güçlendirir;Hiç etkilemez|Sigara kan dolaşımını bozar, bu yüzden kalp de zarar görür.|heart
    Alkol kullanımının topluma verdiği zarar hangisidir?|Trafik kazalarının artması|Kütüphanelerin çoğalması;Havanın temizlenmesi;Spor alanlarının çoğalması|Alkol dikkati ve tepki hızını azaltır, kazalara yol açar.
    Alkol alan bir kişinin en çok neyi bozulur?|Yürürken dengesi|Saçının rengi;Boyunun uzunluğu;Kulağının biçimi|Alkol beynin çalışmasını etkiler, kişi dengesini kaybedebilir.
    “Büyükler içiyor, demek ki zararsız.” diyen arkadaşına hangi yanıtı verirsin?|“Her yaşta zararlıdır.”|“Evet, yalnızca çocuklara zararlı.”;“Haklısın, büyüklere yarar.”;“Kokusu güzelse zararsızdır.”|Sigara ve alkol yaşa bakmadan herkese zarar verir.
    Hangi davranış hem bizi hem arkadaşlarımızı zararlı alışkanlıklardan korur?|Birlikte bir spor kulübüne katılmak|Sigara içenlerin yanında oturmak;Özendirici videoları paylaşmak;“Bir kez denesek” demek|Birlikte sağlıklı uğraşlar edinmek bizi güçlü kılar.|ball`), ...sira(`
    Biri sana zararlı bir madde uzatırsa yapacaklarını sırala.|Kararlı biçimde “Hayır” de > Oradan hemen uzaklaş > Güvendiğin bir büyüğe anlat|Önce reddeder, sonra uzaklaşır ve haber veririz.|raisedhand`), ...dy(`
    -Pencere açılınca sigara dumanı tamamen zararsız olur.|Pencere açık olsa da dumandaki zararlı maddeler odada kalır.
    +Yeşilay, bağımlılıklar konusunda bilgi ve destek verir.|Yeşilay insanları bağımlılıklardan korumak için çalışır.`)],
}
