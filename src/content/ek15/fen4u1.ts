/** 4. SINIF FEN BİLİMLERİ · 1. ünite ek soruları: kayaç, maden, fosil, Dünya’nın hareketleri (sınırlar: docs/meb-kitaplar/analiz/fen-bilimleri-4.md) */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const FEN4U1: Record<string, Gen[]> = {
  'fen4-u1-kayac-maden': [...sec(`
    Heykeltıraş Yonca, parlatılabilen bir kayaçtan heykel yapacak. Hangisini seçer?|Mermer|Grafit;Tungsten;Taş kömürü|Mermer işlenip parlatılabildiği için heykel yapımında kullanılır.
    Mineral ile kayaç arasındaki ilişkiyi hangisi doğru anlatır?|Kayaçlar minerallerden oluşur|Mineraller fosillerden oluşur;Kayaçlar canlı varlıklardır;Kayaçta mineral bulunmaz|Bir kayacın yapısında bir ya da birkaç mineral vardır.|rock
    Maden ve kullanım alanı eşleştirmelerinden hangisi yanlıştır?|Grafit: ampulün ince teli|Altın: kolye ve küpe;Demir: bina iskeleti;Bakır: elektrik kablosu teli|Ampulün ince teli tungstenden yapılır, grafit kalem ucunda kullanılır.
    Ege, “Yerdeki her taş madendir.” dedi. Ege’ye ne söylersin?|“Maden, ekonomik değeri olan kayaçtır.”|“Maden yalnızca denizde bulunur.”;“Maden, canlıların kalıntısıdır.”;“Taş ile maden aynı şeydir.”|Her kayaç maden değildir. Ekonomik değer taşıyanlara maden deriz.
    “Taş kömürü evlerde ve santrallerde … amacıyla kullanılır.” Boşluğa hangisi gelir?|ısınma ve enerji|süs ve takı;yazı yazma ve çizim;yön bulma|Taş kömürü yanınca ısı verir. Bu ısıdan enerji elde edilir.|factory
    Parlaktır, değerlidir, kolye ve küpe yapımında kullanılır. Bu maden hangisidir?|Altın|Demir;Taş kömürü;Bor|Altın parlak ve değerli olduğu için takı yapımında kullanılır.
    Beton binaların sağlam olması için kolonların içine hangi madenden çubuk konur?|Demir|Altın;Grafit;Gümüş|Demir sert ve dayanıklıdır, binaları güçlendirir.|construction
    Hangisi iki kayacı birbirinden ayırmamıza yardım etmez?|Onları kimin bulduğu|Renkleri;Sertlikleri;Parlaklıkları|Kayaçlar renk, sertlik ve parlaklık gibi özellikleriyle ayırt edilir.|magnifier
    Kayaçlar nerelerde bulunur?|Dağda, kıyıda ve deniz tabanında|Yalnızca yüksek dağların tepesinde;Yalnızca müze dolaplarında;Yalnızca sıcak çöllerde|Yer kabuğu kayaçlardan oluştuğu için onları her yerde görebiliriz.|mountain`), ...dy(`
    +Madenler doğada sınırlı miktarda bulunur.|Madenler tükenebilir, bu yüzden onları özenli kullanırız.
    -Kum tanelerinin içinde mineral bulunmaz.|Kum, kayaçların küçülmüş parçalarıdır ve mineral içerir.`)],

  'fen4-u1-madenden-mi': [...sec(`
    Mutfaktaki hangi iki eşyanın ikisi de yer altından çıkarılan maddelerden üretilir?|Çelik tencere ve cam sürahi|Tahta kaşık ve kumaş peçete;Kâğıt havlu ve hasır sepet;Bez önlük ve tahta kaşık|Çelik demirden, cam ise kumdan üretilir.
    Cam yapılırken hangisi eritilir?|Kum|Pamuk;Odun;Yün|Cam, özel bir kumun çok sıcak fırınlarda eritilmesiyle yapılır.
    Hangisinin ham maddesi bitkiden gelir?|Hasır sepet|Cam şişe;Gümüş yüzük;Çelik kaşık|Hasır, bitki sapları örülerek yapılır.
    Madenî paralar neden metalden yapılır?|Uzun süre dayansın diye|Suda yüzsün diye;Kolay yırtılsın diye;Karanlıkta parlasın diye|Metal sert ve dayanıklıdır, elden ele dolaşırken kolay yıpranmaz.|coin
    Çivi, anahtar ve kapı menteşesinin ortak özelliği nedir?|Metalden üretilmeleri|Ağaçtan üretilmeleri;Kumaştan üretilmeleri;Topraktan sökülmeleri|Üçü de madenlerden elde edilen metallerle yapılır.|key
    Eski metal eşyaların yeniden işlenmesi madenleri nasıl korur?|Yer altından daha az maden çıkarılır|Yer altındaki madenler hızla çoğalır;Madenler zamanla fosile dönüşür;Metal eşyalar taşa dönüşür|Eski metal yeniden kullanılınca yeni maden çıkarma ihtiyacı azalır.
    Bir eşyanın madenden yapıldığını anlamak için hangi soruyu sormalıyız?|“Ham maddesi nereden çıkarılıyor?”|“Bu eşya hangi renge boyanmış?”;“Bu eşyayı kim satın almış?”;“Bu eşya evin neresinde duruyor?”|Bir eşyanın madenden üretilip üretilmediğini ham maddesi gösterir.|thinking`), ...sira(`
    Demir bir çivinin hikâyesini baştan sona sırala.|Demir yer altından çıkarılır > Fabrikada ısıtılıp eritilir > Çivi biçimi verilir > Paketlenip mağazaya gider|Madenler çıkarılır, işlenir, sonra eşyaya dönüşür.`)],

  'fen4-u1-fosil-olusumu': [...sira(`
    Bir yaprağın taşta iz bırakmasını sırala.|Yaprak çamurun üstüne düşer > Yaprağı yeni çamur kaplar > Çamur katmanları taşlaşır > Taşın içinde yaprak izi kalır|Bitkiler de taşlaşan katmanların arasında iz bırakabilir.|leaf
    Reçine içindeki böcek fosilinin oluşumunu sırala.|Ağaçtan yapışkan reçine akar > Böcek reçineye yapışır > Reçine böceği tümüyle sarar > Reçine zamanla sertleşir|Reçine böceğin havayla temasını keser, böylece böcek korunur.|bug
    Bir dinozor kemiğinin başından geçenleri sırala.|Dinozor ölür > Kemikleri toprakla örtülür > Kemikler zamanla taşlaşır > Kazıda gün yüzüne çıkar|Kemikler ancak üstleri örtülür ve taşlaşırsa fosil olur.|dino
    Sınıfta fosil modeli yapıyoruz. Adımları sırala.|Oyun hamurunu düzleştir > Deniz kabuğunu hamura bastır > Kabuğu yavaşça kaldır > Hamurda kalan izi incele|Model, taşta iz fosilinin nasıl kaldığını gösterir.
    Kum katmanları üst üste birikti. En eski katmandan en yeniye sırala.|En alttaki katman > Ortadaki katman > En üstteki katman|Önce biriken katman altta, son biriken katman üstte kalır.
    Yer altındaki bir fosilin bulunuşunu sırala.|Fosil kayacın içinde gizlidir > Yağmur üst toprağı aşındırır > Fosilin bir ucu görünür > Gören kişi müzeye haber verir|Yağmur ve rüzgâr üst katmanları aşındırınca fosil ortaya çıkabilir.`), ...sec(`
    Bir kalıntının üstü hızla kum ve çamurla örtülürse hangisi engellenmiş olur?|Havayla teması|Taşlaşması;Sertleşmesi;Kayaç içinde kalması|Hava ile teması kesilen kalıntı çürümeden kalabilir.
    Hangisinin fosile dönüşme olasılığı daha yüksektir?|Midyenin kabuğu|Denizanasının gövdesi;Solucanın gövdesi;Balığın kasları|Sert parçalar, yumuşak parçalar gibi çabucak çürümez.|bone
    Fosiller en çok nerelerde oluşur?|Deniz ve göl tabanlarında|Rüzgârlı tepelerin üstünde;Ağaçların dallarında;Yağmur bulutlarında|Su tabanında kalıntının üstü kum ve çamurla çabuk örtülür.|fish
    Bir dağın yamacında balık fosili bulundu. Bu ne düşündürür?|Orasının eskiden suyla kaplı olduğunu|Balıkların dağa tırmanabildiğini;Dağda bugün balık yaşadığını;Fosilin gökten düştüğünü|Fosiller, bir yerin geçmişte nasıl olduğunu anlatır.|mountain
    “Üst üste biriken kum, kil ve çamur katmanları zamanla …” Cümleyi hangisi tamamlar?|taşlaşır|buharlaşır;yeşerir;canlanır|Altta kalan katmanlar çok uzun sürede sertleşip taşlaşır.
    Ölen canlıların çoğu neden fosile dönüşmez?|Gerekli koşullar her zaman oluşmaz|Canlıların hiçbirinde kemik yoktur;Fosiller yalnızca buzda oluşur;Kalıntılar hep uzaya gider|Kalıntının üstü örtülmezse hava ve küçük canlılar onu çürütür.
    Ormanda toprağın üstünde, açıkta kalan bir yaprağa genellikle ne olur?|Çürür|Fosilleşir;Madene dönüşür;Taşlaşır|Üstü örtülmeyen yaprak havayla temas ettiği için çürür.|fallenleaf
    Kazıda fosilin üstündeki toprağı alırken neden yumuşak fırça kullanılır?|Fosil zarar görmesin diye|Fosil renklensin diye;Fosil hızla büyüsün diye;Toprak ıslansın diye|Fosiller kırılabilir, bu yüzden dikkatle temizlenir.
    Hangisi fosil değildir?|Geçen hafta kuruyan yaprak|Taşlaşmış deniz kabuğu;Taştaki çok eski yaprak izi;Taşlaşmış dinozor dişi|Fosil, çok eski canlıların taşlaşmış kalıntısı ya da izidir.
    Aynı kayaç katmanında bulunan iki fosil için ne düşünülür?|Yakın zamanlarda yaşadıkları|Aynı ağırlıkta oldukları;Aynı türden oldukları;Aynı boyda oldukları|Bir katman aynı dönemde biriktiği için içindekiler de o döneme aittir.
    Taşta kemik yok, yalnızca çok eski bir ayak izi var. Bu iz fosil sayılır mı?|Evet, canlı izleri de fosildir|Hayır, mutlaka kemik gerekir;Hayır, taşta iz kalmaz;Evet, çünkü iz çok yenidir|Fosiller hem kalıntı hem de iz biçiminde olabilir.|paw
    Reçinenin içinde kalan böcek neden bozulmadan günümüze ulaşabilir?|Reçine havayı böcekten uzak tutar|Böcek reçineyle beslenmeyi sürdürür;Reçine böceği hep sıcak tutar;Böcek reçinede uyur|Havayla temas kesilince böcek çürümeden korunur.`)],

  'fen4-u1-fosil-dogru-mu': [...sec(`
    Bir fosile bakarak hangisini öğrenemeyiz?|O gün kaçta uyandığını|Yaklaşık ne kadar büyük olduğunu;Nasıl bir yerde yaşadığını;Hangi dönemde yaşadığını|Fosil bize boy, yaşam yeri ve dönem hakkında ipucu verir.
    Bir fosilde iri, sivri ve keskin dişler görülüyor. Bu hayvan için ne tahmin edilir?|Et yediği|Yalnızca ot yediği;Hiç beslenmediği;Yalnızca su içtiği|Keskin dişler et koparmaya yarar. Bilim insanları dişlerden beslenmeyi tahmin eder.|tooth
    Hangisi paleontoloğun işlerinden değildir?|Hava durumunu tahmin etmek|Fosil kazısı yapmak;Fosilleri gruplara ayırmak;Kalıntıları incelemek|Paleontolog geçmişte yaşamış canlıların kalıntılarını inceler.
    “Fosilleri gök bilimciler inceler.” diyen arkadaşını nasıl düzeltirsin?|“Fosilleri paleontologlar inceler.”|“Fosilleri veteriner hekimler inceler.”;“Fosilleri eczacılar inceler.”;“Fosilleri mimarlar inceler.”|Gök bilimciler gök cisimlerini, paleontologlar fosilleri inceler.|scientist
    Bugün çok soğuk olan bir bölgede sıcak iklim bitkilerinin fosili bulundu. Ne çıkarılır?|İklimin geçmişte farklı olduğu|Bitkilerin karda büyüdüğü;Fosilin yeni oluştuğu;Bölgede hiç yağmur yağmadığı|Bitki fosilleri, bir yerin eski iklimi hakkında bilgi verir.|snowflake
    Yürüyüşte fosile benzeyen bir taş gördün. En doğru davranış hangisidir?|Yerini not edip müzeye bildirmek|Taşla vurup içine bakmak;Boyayıp odama süs yapmak;Suya atıp yüzdürmeye çalışmak|Fosilleri uzmanlar incelemelidir, kırılırsa bilgi kaybolur.
    Fosillerle ilgili hangi cümle hatalıdır?|Fosiller taze ve yumuşaktır|Fosiller kayaçlarda bulunur;Fosiller müzede sergilenir;Fosiller çok eskidir|Fosiller zamanla taşlaşmış, sert kalıntılardır.
    Bugünkü bir kaplumbağa ile çok eski bir kaplumbağa fosili karşılaştırılırsa ne öğrenilir?|Türün zamanla nasıl değiştiği|Kaplumbağanın adını kimin koyduğu;Yarın havanın nasıl olacağı;Kaç yumurta bulunacağı|Fosiller geçmişteki canlılarla bugünküleri karşılaştırmamızı sağlar.|turtle`), ...oku('Deren’in Müze Defteri||Bugün müzede üç fosil gördüm. İlki, taşın üstünde kalmış çok eski bir yaprak iziydi. İkincisi sarmal biçimli bir deniz kabuğuydu. Üçüncüsü kocaman bir dinozor dişiydi. Rehberimiz bu kalıntıların farklı kayaç katmanlarından çıkarıldığını anlattı.', `
    Deren’in gördüğü fosillerden hangisi bir bitkiye aittir?|Birincisi|İkincisi;Üçüncüsü;Üçü de|Yaprak, bitkinin bir parçasıdır. Bitkilerin de taşta izi kalabilir.
    Metne göre fosiller nereden çıkarılmıştır?|Farklı kayaç katmanlarından|Derin bir gölün suyundan;Yaşlı ağaçların kovuğundan;Müzenin arka bahçesinden|Rehber, fosillerin farklı kayaç katmanlarından çıktığını söylüyor.`), ...dy(`
    +Hayvanların boynuzları da fosilleşebilir.|Boynuz da diş ve kemik gibi sert bir kısımdır, zamanla taşlaşabilir.`)],

  'fen4-u1-dunya-hareketleri': [...sec(`
    Dünya kendi çevresinde tam bir tur attı. Takvimde ne kadar zaman geçmiştir?|Bir gün|Bir ay;Bir hafta;Bir yıl|Dünya’nın kendi çevresindeki bir turu bir gün sürer.|calendar
    Duru 10. yaş gününü kutluyor. Doğduğundan beri Dünya, Güneş’in çevresinde kaç tur atmıştır?|10|24;365;3650|Güneş’in çevresindeki her tur bir yıldır. 10 yılda 10 tur tamamlanır.|cake
    Bir haftada Dünya kendi etrafında kaç tam dönüş yapar?|7|1;24;52|Bir hafta 7 gündür ve her gün bir dönüş tamamlanır.
    48 saatte Dünya kendi etrafında kaç kez döner?|2|1;4;48|Bir dönüş 24 saattir. 48 saatin içinde 24 saat 2 kez vardır.|stopwatch
    Bir topaç hem kendi çevresinde dönüyor hem masada daire çiziyor. Kendi çevresindeki dönüşü neye benzer?|Dünya’nın dönme hareketine|Dünya’nın dolanma hareketine;Güneş’in batmasına;Mevsimlerin değişmesine|Topacın kendi çevresinde dönmesi dönmeye, daire çizmesi dolanmaya benzer.
    Fener Güneş, top Dünya olsun. Bu modelle gece ve gündüzü göstermek için ne yaparsın?|Topu kendi çevresinde döndürürüm|Feneri kapatıp beklerim;Topu fenerin arkasına saklarım;Feneri tavana doğru tutarım|Top döndükçe ışık alan ve karanlıkta kalan yüzü değişir.
    Hangisi Dünya’nın dönme hareketiyle açıklanamaz?|Yazdan sonra sonbaharın gelmesi|Akşam olunca havanın kararması;Güneş’in batıyor gibi görünmesi;Sabah havanın aydınlanması|Mevsimlerin değişmesi dolanma hareketiyle ilgilidir.
    Dünya’nın dönme ve dolanma hareketleri için hangisi doğrudur?|İkisi aynı anda sürer|Biri bitince öbürü başlar;Biri yalnızca gece olur;Biri yalnızca yazın olur|Dünya kendi çevresinde dönerken Güneş’in çevresinde de dolanır.
    “Dünya’nın çevresinde döndüğü düşünülen çizgiye … denir.” Boşluğa ne gelir?|eksen|gölge;ufuk;kıta|Eksen, Dünya’nın ortasından geçtiği düşünülen hayalî çizgidir.|globe
    Hangi iki bilgi aynı harekete aittir?|Dolanma ve bir yıl|Dönme ve bir yıl;Dolanma ve bir gün;Dönme ve dört mevsim|Dolanmanın bir turu bir yıl, dönmenin bir turu bir gün sürer.`), ...sira(`
    Süreleri kısadan uzuna sırala.|Bir ders saati > Dünya’nın bir dönüşü > Bir ay > Dünya’nın bir dolanımı|Bir dönüş bir gün, bir dolanım bir yıl sürer.|hourglass`)],

  'fen4-u1-gunes-ve-golge': [...sec(`
    Sabah okula giderken gölgen batıya doğru uzanıyor. Güneş hangi yöndedir?|Doğuda|Batıda;Kuzeyde;Gölgenin ucunda|Gölge, Güneş’in tersi yöne düşer.
    Öğleden sonra aynı yerde duran bir direğin gölgesi akşama doğru nasıl değişir?|Uzar|Kısalır;Kaybolur;Renklenir|Güneş alçaldıkça gölgeler uzar.
    Gölge nasıl oluşur?|Cisim ışığın yolunu keser|Cisim karanlık yayar;Zemin kendiliğinden kararır;Rüzgâr ışığı dağıtır|Işığın ulaşamadığı yerde gölge oluşur.
    Çok bulutlu bir günde gölgemizi neden belirgin görmeyiz?|Bulutlar Güneş ışığını engeller|Dünya o gün dönmez;Güneş o gün doğmaz;Bulutlar gölgemizi yutar|Belirgin gölge için parlak ışık gerekir, bulutlar ışığı dağıtır.|cloud
    Tuana, ağacın gölgesini saat 9’da ve 12’de işaretledi. Hangi sonucu görür?|Saat 12’deki gölge daha kısadır|Saat 9’daki gölge daha kısadır;İki gölge aynı boydadır;Saat 12’de iki gölge vardır|Öğleye doğru Güneş yükselir, gölge kısalır.|tree
    Sabah batıya düşen gölge, akşamüstü hangi yöne düşer?|Doğuya|Batıya;Gökyüzüne;Güneş’e|Akşamüstü Güneş batıda olduğu için gölge doğuya uzanır.|compass
    Penceresi doğuya bakan bir oda Güneş ışığını en çok ne zaman alır?|Sabah|Akşamüstü;Gece yarısı;Gün batarken|Güneş sabah doğudan yükselir, ışığı doğuya bakan pencereden girer.|house
    Güneş ve gölge için hangisi yanlıştır?|Gölge, Güneş’in olduğu yana düşer|Gölgenin boyu gün içinde değişir;Gölge oluşması için ışık gerekir;Gölge cismin biçimine benzer|Gölge her zaman ışık kaynağının tersi yanına düşer.
    Gölge gözlemi yaparken hangisinden kaçınmalıyız?|Güneş’e doğrudan bakmaktan|Gölgenin ucunu işaretlemekten;Saatleri deftere yazmaktan;Şapka takmaktan|Güneş’e çıplak gözle bakmak gözlerimize zarar verir.|sunglasses
    Eskiden insanlar yere diktikleri çubuğun gölgesine bakarak neyi tahmin ederdi?|Günün hangi vakti olduğunu|Yarın yağmur yağacağını;Çubuğun kaç yaşında olduğunu;Rüzgârın ne zaman eseceğini|Gölgenin yeri gün boyunca değiştiği için vakit hakkında bilgi verir.`), ...dy(`
    -Gece olmasının nedeni Güneş’in sönmesidir.|Güneş ışık vermeyi sürdürür. Gece, yaşadığımız yer Güneş’i görmez.`)],

  'fen4-u1-gun-boyu': [...sira(`
    Günün bölümlerini gün doğumundan başlayarak sırala.|Sabah > Öğle > İkindi > Akşam > Gece|Dünya dönerken yaşadığımız yer bu bölümleri sırayla geçirir.
    Gölge gözlemi yapacağız. Adımları sırala.|Çubuğu düz bir yere dik > Sabah gölgenin ucunu işaretle > Öğlen yeni bir işaret koy > İki işareti karşılaştır|Aynı çubuğun gölgesini farklı saatlerde işaretleyince değişimi görürüz.
    Gece yarısından başlayarak şehrimizin durumunu sırala.|Şehir karanlık taraftadır > Güneş ufukta görünür > Şehir tam aydınlıktadır > Güneş ufukta kaybolur|Dünya döndükçe şehrimiz karanlıktan aydınlığa, sonra yine karanlığa geçer.|cityscape
    Aynı ağacın gölgelerini kısadan uzuna sırala.|Öğle gölgesi > İkindi gölgesi > Gün batarkenki gölge|Öğleden sonra Güneş alçaldıkça gölge uzar.|tree
    Güneş’in doğuşunu önce gören ilden sonra görene doğru sırala.|Van > Erzincan > Ankara > İzmir|Dünya batıdan doğuya döndüğü için doğudaki iller Güneş’i önce görür.|map
    Akşam olurken yaşananları sırala.|Güneş alçalmaya başlar > Gölgeler iyice uzar > Güneş ufukta kaybolur > Hava tamamen kararır|Yaşadığımız yer yavaş yavaş Dünya’nın karanlık tarafına geçer.`), ...sec(`
    Saat 20.00’den başlayarak Dünya tam bir dönüş yaparsa saat kaç olur?|Ertesi gün 20.00|Aynı gün 24.00;Ertesi gün 08.00;Ertesi gün 12.00|Tam dönüş 24 saattir, saat yine 20.00’yi gösterir.|clock
    Gece göremediğimiz Güneş o sırada ne yapar?|Dünya’nın öbür yüzünü aydınlatır|Denizin içine girip dinlenir;Ay’ın arkasında sabahı bekler;Işığını kapatıp soğumaya başlar|Güneş hep ışık verir, o sırada Dünya’nın diğer yüzü gündüzdür.|crescent
    Yıldızları gündüz neden göremeyiz?|Güneş ışığı gökyüzünü çok aydınlatır|Yıldızlar gündüzleri tamamen söner;Yıldızlar gündüz yere iner;Gündüz gökyüzü boşalır|Yıldızlar yerindedir, ama aydınlık gökyüzünde seçilemezler.|star
    Yaşadığın yerde öğle vakti. 12 saat sonra orada ne yaşanır?|Gece|Öğle;Sabah;İkindi|12 saatte Dünya yarım tur döner, yaşadığımız yer karanlık tarafa geçer.
    Bir çubuğun gölgesi sabah 2 metre, öğlen 60 santimetre ölçüldü. Gün batarken ne beklenir?|Öğledekinden uzun bir gölge|Öğledekinden kısa bir gölge;Tam 60 santimetrelik bir gölge;Yalnızca çubuğun üstünde bir gölge|Öğlen en kısa olan gölge, akşama doğru yeniden uzar.|ruler
    Güneş’in doğuşundan batışına kadar geçen aydınlık bölüme ne denir?|Gündüz|Gece;Hafta;Mevsim|Aydınlık bölüm gündüz, karanlık bölüm gecedir.
    “Bir tam gün, bir gündüz ile bir … toplamıdır.” Boşluğa ne gelir?|gecenin|haftanın;mevsimin;yılın|Gündüz ve gece birlikte 24 saat eder.
    Parktaki bank sabah ağacın gölgesindeydi, öğleden sonra güneşte kaldı. Neden?|Ağacın gölgesi yer değiştirdi|Ağacın yaprakları büyüdü;Bank kendi kendine kaydı;Güneş ağaca yaklaştı|Dünya döndükçe gölgelerin yeri de değişir.
    Telefonda konuşan iki kişiden birinin ülkesinde sabah, öbüründe akşam. Neden?|Güneş’i farklı zamanlarda görürler|Ülkelerin birinde Güneş hiç doğmaz;Telefon sesi yarım gün gecikir;Dünya bazı ülkelerde durur|Dünya dönerken ülkeler Güneş’in önünden sırayla geçer.|telephone
    Gün boyu gökyüzünü izleyen biri hangisini yazmış olamaz?|“Öğlen Güneş batıdan doğdu.”|“Öğlen gölgem çok kısaldı.”;“Sabah Güneş doğudaydı.”;“Akşama doğru gölgem uzadı.”|Güneş sabah doğudan yükselir, akşam batıda gözden kaybolur.
    Kaan, “Güneş battı ve hava aydınlandı.” yazmış. Hangi düzeltme cümleyi doğru yapar?|“battı” yerine “doğdu”|“hava” yerine “deniz”;“Güneş” yerine “rüzgâr”;“aydınlandı” yerine “doğdu”|Hava, Güneş doğunca aydınlanır.|pencil`), ...dy(`
    +Biz uyurken de Dünya dönmeyi sürdürür.|Dünya hiç durmadan döner, bu yüzden sabah yeniden olur.
    -Güneş, öğle vakti gökyüzünde en alçak yerdedir.|Güneş öğle vakti gökyüzünde en yüksek görünür.`)],

  'fen4-u1-dunya-dogru-mu': [...sec(`
    Dünya’nın şekli en çok hangisine benzer?|Topa|Tepsiye;Çubuğa;Kutuya|Dünya küreye benzer, kutuplardan hafifçe basıktır.
    Kıyıdan uzaklaşan geminin önce gövdesi, en son direği gözden kaybolur. Bu neyi gösterir?|Dünya’nın yuvarlak olduğunu|Geminin suya battığını;Denizin kuruduğunu;Dünya’nın düz olduğunu|Dünya düz olsaydı geminin bütünü aynı anda küçülerek kaybolurdu.|ship
    Bir gezgin hep aynı yönde giderse Dünya’yı dolaşıp başladığı yere varır. Neden?|Dünya küre biçiminde olduğu için|Dünya çok küçük olduğu için;Gezgin yolunu şaşırdığı için;Dünya hareketsiz olduğu için|Küre üzerinde aynı yöne giden biri başladığı noktaya döner.|airplane
    Dünya’nın şeklini bize en açık hangisi gösterir?|Uzaydan çekilen fotoğraf|Mahallenin krokisi;Duvardaki saat;Takvim yaprağı|Uydulardan çekilen fotoğraflarda Dünya’nın yuvarlaklığı görülür.|satellite
    Dünya’nın küçültülmüş, yuvarlak modeline ne denir?|Yer küre modeli|Pusula;Teleskop;Termometre|Yer küre modeli Dünya’nın şeklini ve kıtaları gösterir.
    Bir öğrencinin yazdığı cümlelerden hangisi hatalıdır?|Dünya bir saatte tam tur döner|Dünya sürekli hareket eder;Güneş bize ışık ve ısı verir;Dünya’nın şekli küreye benzer|Dünya’nın kendi çevresinde bir dönüşü 24 saat sürer.|memo
    Dünya’ya ışık ve ısı veren gök cismi hangisidir?|Güneş|Ay;Mars;Kutup Yıldızı|Güneş, Dünya’nın ışık ve ısı kaynağıdır.
    Eskiden bazı insanlar Dünya’yı düz sanırdı. Bu düşünce nasıl değişti?|Gözlem ve kanıtlar arttıkça|Dünya sonradan yuvarlaklaştıkça;İnsanlar oylama yaptıkça;Denizler büyüdükçe|Bilimsel bilgi, yeni gözlem ve kanıtlarla gelişir.|telescope
    Haziranda yaz tatiliydi, altı ay sonra kış geldi. Bu sürede Dünya yaklaşık ne yapmıştır?|Güneş çevresinde yarım tur atmıştır|Güneş çevresinde iki tur atmıştır;Kendi çevresinde yarım tur atmıştır;Kendi çevresinde tek tur atmıştır|Tam tur 12 ay sürer, 6 ayda yarım tur tamamlanır.|snowman
    Hareket ve sonuç eşleştirmelerinden hangisi doğrudur?|Dönme: gece ve gündüz|Dönme: dört mevsim;Dolanma: gece ve gündüz;Dolanma: gölgenin gün içinde kısalması|Dönme gece ve gündüzü, dolanma mevsimleri oluşturur.`), ...sira(`
    Mevsimleri ilkbahardan başlayarak sırala.|İlkbahar > Yaz > Sonbahar > Kış|Dünya Güneş’in çevresinde dolanırken mevsimler bu sırayla yaşanır.|cherryblossom`), ...dy(`
    -Dünya’nın Güneş çevresindeki bir turu bir ay sürer.|Bu tur 365 gün 6 saat, yani bir yıl sürer.`)],

  'fen4-u1-oyun-kazi-alani': [...sec(`
    Kazıda dört şey bulundu. Hangisi fosil olabilir?|Taşlaşmış kemik|Cam şişe;Islak çakıl;Plastik kapak|Fosil, çok eski bir canlıdan kalan taşlaşmış parçadır.
    Kamptaki Fındık doğan Güneş’e bakıyor. Yüzü hangi yöne dönüktür?|Doğuya|Batıya;Güneye;Kuzeye|Güneş’in doğduğu yön doğudur.
    Kazıda bulunan her parçanın yeri ve boyu neden deftere yazılır?|Bilgiler sonra karşılaştırılsın diye|Parçalar daha ağır olsun diye;Toprak hızla kurusun diye;Defter çabuk bitsin diye|Bilim insanları gözlemlerini kaydeder, sonra karşılaştırır.|notebook
    Kazıda bulunan eski para neden fosil sayılmaz?|Canlı kalıntısı değildir|Çok küçük bir parçadır;Toprağın altından çıkmıştır;Yuvarlak bir biçimi vardır|Fosil yalnızca canlıların kalıntısı ya da izidir.
    Kazı alanında gölgen giderek kısalıyor. Hangi vakit yaklaşıyor?|Öğle|Gece yarısı;Akşam;Gün batımı|Gölgeler sabahtan öğleye kadar kısalır.
    Fındık bir maden ocağını geziyor. Orada hangisinin çıkarıldığını görebilir?|Demir içeren kayaçların|Pamuk balyalarının;Arı kovanlarının;Buğday başaklarının|Madenler yer altındaki ya da yüzeydeki kayaçlardan çıkarılır.|tools
    Kazı tam 3 gün sürdü. Bu sürede Dünya kendi çevresinde kaç kez döndü?|3|1;24;72|Her gün bir dönüş tamamlanır, 3 günde 3 dönüş olur.`), ...sira(`
    Kazı gününü baştan sona sırala.|Kazı aletleri hazırlanır > Alan iplerle bölünür > Toprak ince ince alınır > Bulunanlar kutulara konur|Düzenli çalışınca hiçbir parça kaybolmaz ve zarar görmez.|tools`), ...dy(`
    -Fosil bulmak için taşlara rastgele çekiçle vurmalıyız.|Fosiller kırılabilir. Toprak yavaşça ve dikkatle alınır.`)],
}
