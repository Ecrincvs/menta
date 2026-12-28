/** 3. SINIF FEN · 7. ünite (Toprağı Tanıyorum, Tarımı Keşfediyorum) ek soruları — FB.3.7.1, FB.3.7.2; bitkinin kısımları, erozyon ve humus terimleri yoktur */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN3U7: Record<string, Gen[]> = {
  'fen3-u7-toprak-nasil-olusur': [...sec(`
    Kayaçları zamanla parçalayan doğa olayları hangileridir?|Yağmur, rüzgâr, sıcaklık değişimi|Gece, gündüz, sabah;Gökkuşağı, parlak yıldızlar, beyaz bulutlar;Ses, koku, renk|Bu olaylar kayaçları uzun yıllar boyunca aşındırır.|rain
    Boşluğu doldur: “Toprağın ana maddesi, parçalanan … gelir.”|kayaçlardan|bulutlardan;yıldızlardan;balıklardan|Kayaçlar aşınır, ufalanır ve toprağa dönüşmeye başlar.
    Yere düşen yapraklar toprağa nasıl karışır?|Çürüyüp küçük parçalara ayrılır|Taşa dönüşüp yıllarca orada kalır;Rüzgârda erir;Yeniden dala çıkar|Çürüyen bitki kalıntıları toprağın bir parçası olur.|fallenleaf
    Toprağın oluşması çok uzun sürer. Bu bilgiden ne sonuç çıkar?|Kaybolan toprak çabuk yenilenmez|Toprağı istediğimiz gibi harcayabiliriz;Toprak her gün iki katına çıkar;Toprak bir yazda oluşur|Yerine yenisi kolay gelmediği için toprağı koruruz.|hourglass
    Yaşlı bir kayanın üstünde çatlaklar, dibinde kum taneleri var. Ne olmuştur?|Kaya zamanla ufalanmıştır|Kaya bir gecede yeni oluşmuştur;Kum kayaya tırmanmıştır;Kaya çiçek açmıştır|Kumlar, aşınan kayadan kopan küçük parçalardır.|rock
    İki tebeşiri kutuya koyup çok salladık, kutuda toz oluştu. Bu, doğadaki hangi olaya benzer?|Kayaçların ufalanmasına|Tohumun çimlenmesine;Yağmurun yağmasına;Yaprakların çürümesine|Tebeşirler birbirine sürtününce aşınır. Kayaçlar da çok yavaş aşınır.
    Yalnız kum ve taştan oluşan yere yaprak, su ve hava da karışırsa ne olmaya başlar?|Toprak oluşmaya başlar|Deniz oluşmaya başlar;Maden oluşmaya başlar;Buz oluşmaya başlar|Toprak; kayaç parçaları, hava, su ve canlı kalıntılarının karışımıdır.
    Hangisi toprağın oluşumunda yer almaz?|Plastik poşetlerin erimesi|Kayaçların yavaşça parçalanması;Yaprakların çürümesi;Suyun karışması|Plastik toprağın parçası değildir, onu kirletir.|trash
    Toprak oluşumunu anlatan Aylin “En son kayaçlar parçalanır.” dedi. Düzelt.|Parçalanma ilk adımdır|Kayaçlar hiç parçalanmaz;Parçalanma toprağın içinde biter;Parçalanma yağmurdan öncedir|Önce kayaçlar ufalanır, öteki maddeler sonra karışır.
    Bir avuç toprağın oluştuğu süreyi hangisi en iyi anlatır?|Birçok insan ömründen uzun|Bir ders saati kadar;Bir yaz tatili kadar;Yalnızca bir hafta sonu kadar|Toprağın oluşması binlerce yıl sürebilir.|hourglass2`), ...sira(`
    Bir yaprağın toprağa karışmasını sırala.|Yaprak dalından düşer > Yerde ıslanır > Çürüyüp parçalanır > Toprağa karışır|Çürüyen yapraklar toprağı besler.|fallenleaf
    Kayadan kuma doğru sırala.|Büyük kaya > Taş > Küçük çakıl > Kum tanesi|Kaya aşındıkça parçaları küçülür.|mountain
    Yaşlı bir kayanın öyküsünü sırala.|Kaya yağmur ve rüzgârda kalır > Kayada çatlaklar oluşur > Çatlayan yerden parçalar kopar > Kopan parçalar kuma dönüşür|Kayaçlar uzun yıllar boyunca yavaş yavaş parçalanır.|rock
    Kavanozda toprak modeli yapmayı sırala.|Kavanozun dibine çakıl koy > Üstüne kum ekle > Kuru yaprakları serp > Biraz su dök|Kayaç parçalarını, canlı kalıntılarını ve suyu bir araya getirdik.|jar`), ...dy(`
    +Sıcaklığın çok değişmesi kayaçları çatlatabilir.|Isınıp soğuyan kayaçlar zamanla parçalanır.
    -Toprak, fabrikada bir günde yapılabilir.|Toprak doğada, çok uzun yıllarda oluşur.
    +Ölen canlıların kalıntıları da toprağa karışır.|Bitki ve hayvan kalıntıları çürüyerek toprağa katılır.
    -Yağmur ve rüzgâr kayaçlara hiçbir şey yapmaz.|Yağmur ve rüzgâr kayaçları yavaş yavaş aşındırır.`)],

  'fen3-u7-kim-ne-yapar': sec(`
    Bahçedeki solucanlar yok olsaydı toprak için ne değişirdi?|Toprak daha az havalanırdı|Toprak daha çok havalanırdı;Toprak altına dönerdi;Toprak hiç ısınmazdı|Solucanlar açtıkları yollarla toprağı havalandırır.|worm
    Yaprakları çürüyen ağacın altındaki toprak neden daha verimlidir?|Canlı kalıntıları onu besler|Gölge toprağı renklendirir;Yapraklar toprağı sertleştirir;Yapraklar suyu yok eder|Çürüyen kalıntılar toprağa besin verir.|leaf
    Toprağın içindeki hava biterse kim zorlanır?|Toprakta yaşayan canlılar|Gökteki bulutlar;Yoldaki arabalar;Çakıl taşları|Solucan ve böcekler solunum için topraktaki havadan yararlanır.|ant
    Bitkinin ihtiyaç duyduğu maddeleri topraktan bitkiye ne taşır?|Su|Kum;Taş;Güneş|Maddeler bitkiye suyla birlikte ulaşır.
    Can’ın avucunda küçük taşlar, kum ve kil var. Bunlar toprağın nesidir?|Ana maddesi|Canlı bölümü;Suyu;Havası|Bu maddeler parçalanan kayaçlardan gelir.
    Boşluğu doldur: “Solucan toprakta yollar açar, bu yollardan toprağa … girer.”|hava|ışık;ses;renk|Bu yüzden solucanlar bahçıvanların dostudur.|worm
    Sulanan toprakta küçük kabarcıklar çıktı. Bu kabarcıklar ne olabilir?|Topraktaki hava|Topraktaki taşlar;Topraktaki sıcaklık;Topraktaki tohumlar|Su, tanelerin arasındaki havanın yerini alır, hava kabarcık olur.|water2
    Hangi ikili toprağın canlı üyelerindendir?|Karınca ve solucan|Kum ve kil;Su ve hava;Çakıl ve taş|Toprakta hem canlılar hem cansız maddeler bulunur.`),

  'fen3-u7-toprak-labirenti': [...sec(`
    Doğru yolu bul: Toprak için hangi cümle doğrudur?|Bazı topraklar suyu tutar|Her toprak siyahtır;Toprakta hiç hava yoktur;Toprak yalnız kumdan oluşur|Suyu tutan topraklar da vardır, çabucak süzen topraklar da.
    Çıkış kapısında soru var: Toprak kaybolursa ilk hangi iş zorlaşır?|Sebze yetiştirmek|Balık tutmak;Yıldızlara bakmak;Müzik dinlemek|Besinlerimizin çoğu toprakta yetişir.|carrot
    İki toprak örneği sıkıldı. Biri topak oldu, biri dağıldı. Bu neyi gösterir?|Toprakların yapısı farklıdır|İki örnek de tamamen aynı topraktır;Topak olan canlıdır;Dağılan toprak değildir|Kumlu toprak kolay dağılır, killi toprak topak olabilir.
    Labirentte yanlış tabela hangisi?|Toprak saf bir maddedir|Toprakta su bulunur;Toprakta kökler olur;Toprağın kokusu vardır|Toprak, birçok maddenin karışımıdır.
    “Toprak cansız olduğu için içinde canlı olmaz.” sözündeki hata nedir?|Toprakta birçok canlı yaşar|Toprak aslında bir hayvandır;Toprakta yalnız balık yaşar;Toprağın içi boştur|Solucan, karınca ve gözle görülmeyen canlılar toprakta yaşar.|ant
    Sağlıklı toprağın çiftçiye faydası nedir?|İyi ürün verir|Yağmur yağdırır;Tarlayı küçültür;Güneşi yaklaştırır|Verimli toprakta bitkiler daha iyi gelişir.|farmer
    Yolda iki kapı var: “Toprak çabuk yenilenir” ve “Toprağı korumalıyız”. Hangisi doğru yoldur?|Toprağı korumalıyız|Toprak çabuk yenilenir;İkisi de yanlış yoldur;İkisi de doğru yoldur|Toprak çok yavaş oluştuğu için korumamız gerekir.|key
    Boşluğu doldur: “Toprak; kum, kil, su, hava ve kalıntılardan oluşan bir …”|karışımdır|madendir;gazdır;fosildir|İçinde birden çok madde bir arada bulunur.
    Kazılan çukurun üst kısmında kökler, altında iri taşlar görüldü. Ne anlarız?|Toprağın her yeri aynı değildir|Taşlar kökleri doğurur;Toprağın içinde yalnız taş bulunur;Kökler taşa dönüşür|Toprağın rengi, sertliği ve içindekiler yer yer değişir.
    Hangi soruyu toprağa bakarak cevaplayamayız?|Bu toprağın sahibi kaç yaşında?|Bu toprak ne renk?;Bu toprak nemli mi?;Bu toprakta küçük taşlar var mı?|Renk, nem ve içindekiler gözlenebilir.|magnifier`), ...sira(`
    Bir solucanın toprağa yardımını sırala.|Solucan toprağı kazar > İnce yollar açılır > Yollara hava dolar > Toprak daha verimli olur|Solucanın yolları toprağı havalandırır.|worm`), ...dy(`
    +Farklı bahçelerin toprağı farklı renkte olabilir.|Toprağın rengi içindeki maddelere göre değişir.
    +Toprağın içinde bitki kökleri de bulunur.|Bitkiler kökleriyle toprağa tutunur.`)],

  'fen3-u7-toprak-dedektifi': [...sec(`
    Büyüteçle bakan dedektif toprakta parlak küçük taneler gördü. Bunlar ne olabilir?|Kum taneleri|Yıldız tozu;Kar taneleri;Cam boncuk tohumu|Kum, kayaçlardan kopan çok küçük parçalardır.|magnifier
    İpucu: “Avucumda sıkınca çamur gibi topak oldu.” Toprak nasıldır?|Nemlidir|Kupkurudur;Donmuştur;Yanmıştır|Su, toprak tanelerini bir arada tutar.
    Gözlem tablosuna hangi başlık yazılmaz?|Toprağın sevdiği şarkı|Toprağın rengi;Toprağın kokusu;Toprağın nemi|Tabloya gözleyebildiğimiz özellikleri yazarız.|memo
    Üç kavanozdaki toprağa 1 bardak su döktük. İlkinden 5, ikincisinden 20, üçüncüsünden 60 saniyede geçti. Suyu en uzun süre tutan hangisi?|Üçüncü|Birinci;İkinci;Üçü eşit|Suyun en yavaş geçtiği toprak suyu en uzun süre tutar.|stopwatch
    Suyu tutamayan toprağa ekilen marul için ne yapmak gerekir?|Daha sık sulamak|Hiç sulamamak;Üstünü betonla örtmek;Işığını kapatmak|Su hemen süzülünce marul susuz kalabilir.|salad
    Örneklerin karışmaması için kavanozlara ne yazarız?|Toprağın alındığı yeri|Arkadaşımızın yaşını;En sevdiğimiz rengi;Haftanın yemeğini|Etiket, hangi örneğin nereden geldiğini hatırlatır.|jar
    Ormandan alınan toprak koyu renkli ve yaprak kırıntılı. Koyu rengin nedeni ne olabilir?|Çürümüş bitki kalıntıları|Gece alınmış olması;Kavanozun kapağı;Güneşin parlaklığı|Çürüyen kalıntılar toprağın rengini koyulaştırabilir.|fallenleaf
    Toprağın içinde minik bir böcek buldun. Ne yaparsın?|Gözler, sonra aldığım yere bırakırım|Kavanoza koyar, günlerce orada tutarım;Üstüne su dökerim;Elimle ezerim|Dedektif canlılara zarar vermez.|bug
    Örnek alırken toprakta kırık cam gördün. Doğrusu nedir?|Dokunmayıp öğretmenime söylemek|Camı cebime koymak;Camı elimle çıkarıp kenara koymak;Camı daha derine gömmek|Cam eli keser ve toprağın parçası değildir.|noentry
    Dedektif iki örneği aynı koşulda inceliyor. Neden ikisine de eşit su döküyor?|Karşılaştırma adil olsun diye|Su hemen bitsin diye;Toprak renklensin diye;Bardaklar dolsun diye|Eşit su dökmezsek farkın topraktan geldiğini bilemeyiz.|scale
    Parmağınla bastırınca toprak kolayca çöktü. Tablonun hangi bölümünü doldurursun?|Sert mi, yumuşak mı?|Ne kokuyor?;Hangi renkte?;Nereden alındı?|Kolay çöken toprak yumuşaktır.
    Bahçe toprağında taş 3, kök 4, solucan 2 tane sayıldı. Hepsi toplam kaç tane eder?|9|7;6;24|3, 4 ve 2 toplanınca 9 eder.`), ...sira(`
    Toprağın suyu geçirme deneyini sırala.|Bardaklara farklı toprak koy > Hepsine eşit su dök > Suyun geçişini gözle > Süreleri karşılaştır|Su miktarı eşit olursa toprakları doğru karşılaştırırız.
    Toprak tanelerini ayırmayı sırala.|Eleğin altına kâğıt ser > Kuru toprağı eleğe dök > Eleği salla > Taşlarla kumu karşılaştır|Eleme, taneleri büyüklüğüne göre ayırır.`), ...dy(`
    -Toprağın içinde ne olduğunu anlamak için tadına bakarız.|Toprağı asla tatmayız. Bakar, eldivenle dokunur, büyüteçle inceleriz.`)],

  'fen3-u7-tohum-ekme': [...sira(`
    Fasulyenin bardaktaki büyümesini sırala.|Tohum su alıp şişer > Kabuğu çatlar > Filiz uzar > İlk yapraklar açılır|Tohum önce suyu alır, sonra filizlenir.|seedling
    Domatesin bahçedeki yolculuğunu sırala.|Fide dikilir > Sarı çiçek açar > Yeşil domates oluşur > Domates kızarır > Domates toplanır|Ürün, çiçekten sonra oluşur ve olgunlaşır.|tomato
    Bahçeyi ekime hazırlamayı sırala.|Yerdeki çöpleri topla > Toprağı kabartıp havalandır > Tohumları ek > Üstünü toprakla ört|Toprak hazır olunca tohum ekilir.|farmer
    Ata tohumunu gelecek yıla saklamayı sırala.|Olgun domatesi topla > İçinden tohumlarını ayır > Tohumları kurut > Kuru bir yerde sakla > İlkbaharda yeniden ek|Saklanan tohumlar her yıl yeniden ekilebilir.|tomato
    Bitki günlüğü tutmayı sırala.|Bitkinin yanına git > Boyunu cetvelle ölç > Ölçümü günlüğe yaz > Geçen haftayla karşılaştır|Günlük, bitkinin nasıl büyüdüğünü gösterir.|notebook`), ...sec(`
    Tohum bardakta filizlendi. Sıradaki doğru adım hangisidir?|Işık alan saksıya geçirmek|Karanlık dolaba kaldırmak;Topraktan çıkarıp kurutmak;Üstüne taş koymak|Filizlenen bitki besin yapmak için ışığa ihtiyaç duyar.|plantpot
    Tohumu çok derine gömen Rüzgâr’a ne önerirsin?|Uygun derinliğe ekmesini|Daha da derine gömmesini;Tohumu boyamasını;Tohumu yıkayıp yemesini|Çok derindeki tohumun filizi yüzeye çıkmakta zorlanır.
    Tohumun üstünü neden hafifçe örteriz?|Filiz kolay çıksın diye|Tohum üşüyüp taş olsun diye;Toprak bitsin diye;Bitki küçük kalsın diye|İnce toprak örtüsü tohumu korur, filizi engellemez.
    Fide ile tohum arasındaki fark nedir?|Fide, yaprakları çıkmış genç bitkidir|Fide, kurumuş yaşlı bitkidir;Tohum, fideden daha uzundur;Tohum, toprağın adıdır|Tohum önce filizlenir, büyüyünce fide olur.|seedling
    Hangi yanlış, tohumun çimlenmesini engeller?|Tohumu hiç sulamamak|Tohumu ılık yerde tutmak;Tohumu nemli toprağa koymak;Tohumu toprakla örtmek|Tohum su almadan çimlenemez.
    Turp ektin, komşun domates ekti. Turp önce çıktı. Bunun nedeni nedir?|Bitkilerin büyüme hızı farklıdır|Domatesin tohumu yoktur;Turp hiç su istemeyen bir bitkidir;Komşunun bahçesi uzaktır|Her bitkinin çimlenme ve ürün verme süresi başkadır.
    Boşluğu doldur: “Tohumun içinde yeni bir … oluşturacak yapılar vardır.”|bitki|hayvan;taş;bulut|Bu yüzden küçücük tohumdan koca bir bitki çıkar.
    Bezelye 5 günde filizlendi, biber 12 günde. Biber kaç gün daha geç filizlendi?|7|17;5;8|12’den 5 çıkarılınca 7 kalır.|calendar
    Eldeki tohumların hepsi aynı mevsimde ekilmez. Doğru zamanı nereden öğrenirsin?|Paketindeki bilgiden|Tohumun sesinden;Komşunun arabasından;Saksının renginden|Tohum paketinde ekim zamanı yazar. Çiftçilere de sorabiliriz.|package
    Saksıya bitkinin adını yazmak ne işe yarar?|Bitkileri karıştırmayız|Bitki daha hızlı büyür;Bitki adını öğrenir;Toprak nemli kalır|Küçük fideler birbirine çok benzer.|pencil`), ...dy(`
    -Tohum filizlenene kadar mutlaka güneşte durmalıdır.|Tohum toprağın altında filizlenir. Filiz çıkınca ışığa ihtiyaç duyar.
    +Ekim yaparken makas gibi kesici aletleri büyüğümüzle kullanırız.|Bahçede güvenlik de önemlidir.`)],

  'fen3-u7-sulamali-miyim': sec(`
    Toprağa parmağını batırdın, hâlâ nemli. Ne yaparsın?|Yarın yeniden bakarım|Üç bardak su dökerim;Saksıyı suya batırırım;Bitkiyi yerinden sökerim|Nemli toprakta bitkinin suyu vardır, fazlası zarar verir.|plantpot
    Bitkinin yaprakları sarkmış, toprağı da çatlamış. Neye ihtiyacı var?|Suya|Karanlığa;Daha küçük saksıya;Gürültüye|Çatlamış toprak susuzluğun işaretidir.
    Bitkinin toprağı nemli ama yaprakları soluk, dolabın içinde duruyor. Ne yapmalı?|Işık alan yere koymalı|Daha çok sulamalı;Yapraklarını koparmalı;Dolabı kilitlemeli|Suyu var, eksik olan ışıktır.
    Soğuk balkonda büyümeyen fesleğeni içeri aldık, gelişmeye başladı. Eksik olan neydi?|Uygun sıcaklık|Fazla su;Gürültü;Karanlık|Fesleğen ılık havayı sever, soğukta gelişemez.|thermometer
    Kaktüs ile marulu yan yana koyan Işık ikisini de her gün suluyor. Hatası nedir?|Su ihtiyaçlarının farklı olması|İkisinin de su sevmemesi;Marulun hiç su istememesi;Kaktüsün bitki olmaması|Kaktüs az, marul daha çok su ister. Her bitkiye uygun su verilir.|cactus
    Tatile çıkarken bitkini kime emanet edersin?|Ne zaman sulanacağını bilen komşuya|Onu hiç görmeyecek birine;Boş bir kutuya;Hiç kimseye|Bitki düzenli bakım ister, sulama günlerini yazıp veririz.|house
    Her gün bolca sulanan bitkinin toprağı çamur gibi oldu, bitki solmaya başladı. Neden?|Fazla su köklere zarar verdi|Bitki daha çok su istedi;Çamur bitkiyi çok ısıttı;Saksının rengi bitkiye geçti|Bitkiyi düzenli ama ölçülü sularız.
    Bitki yetiştirirken üç temel ihtiyaçtan biri unutulmuş: su, ışık, …|uygun sıcaklık|yüksek ses;renkli saksı;koyu gölge|Su, ışık ve uygun sıcaklık bütün bitkilerin ortak ihtiyacıdır.
    Beyza saksısını pazartesi, perşembe ve cumartesi suladı. Haftada kaç kez sulamış oldu?|3|2;4;7|Üç farklı gün sayılmıştır.|calendar
    Gübre seçerken çevreye en dost olan hangisidir?|Kompost|Kırık plastik;Deterjanlı su;Eski pil|Kompost, bitki artıklarından oluşan doğal gübredir.|recycle
    Çiftçi, ata tohumunu saklayıp gelecek yıl ekiyor. Bunun faydası nedir?|Bu bitki yok olmadan sürer|Tohum taş gibi sertleşir;Tarla daha küçük olur;Bitkiler hiç ürün vermez|Saklanan tohumlar gelecek nesillere miras kalır.|farmer`),
}
