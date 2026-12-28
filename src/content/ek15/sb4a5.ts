/** 4. SINIF SOSYAL BİLGİLER · 5. ada (Üretim, Dağıtım ve Tüketim) ek soruları */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const SB4A5: Record<string, Gen[]> = {
  'sb4-a5-istek-ihtiyac': [...sec(`
    Paran ya bota ya da oyuncak arabaya yetiyor. Botun yırtık, hava yağmurlu. Hangisini alırsın?|Botu|Oyuncak arabayı;İkisini de almam|Önce karşılanmazsa zorluk çekeceğimiz ihtiyaç alınır.|shoe
    İstek ile ihtiyaç arasındaki fark nedir?|İhtiyaç zorunludur, istek ertelenebilir|İstek zorunludur, ihtiyaç ertelenebilir;İhtiyaç hep daha pahalıdır;İstekler yalnız yiyecektir|İhtiyaçlar karşılanmazsa yaşamımız zorlaşır.
    Tiyatroya gitmek ve kitap okumak hangi tür ihtiyaca örnektir?|Sosyal ve kültürel ihtiyaca|Barınma ihtiyacına;Dengeli beslenme ihtiyacına;Giyinme ihtiyacına|İnsanların yalnız bedeni değil, düşüncesi de gelişmek ister.|theater
    Barınma ihtiyacını karşılayan hangisidir?|Ev|Ekmek;Mont;Bilet|Evlerimiz bizi soğuktan, sıcaktan ve yağıştan korur.|house
    Derya’nın üç kalem kutusu var, dördüncüsünü istiyor. Ona hangi soruyu sormak uygundur?|“Buna gerçekten gerek var mı?”|“Neden beş tane birden almıyorsun?”;“En pahalısı hangisi?”;“Herkeste var mı?”|Bu soru istek ile ihtiyacı ayırmaya yardım eder.|thinking
    Gözlüğü kırılan bir öğrenci için yeni gözlük neden ihtiyaçtır?|Tahtayı görmesi gerektiği için|Moda olduğu için;Rengini sevdiği için;En yakın arkadaşı aldığı için|Aynı eşya bir kişi için istek, başkası için ihtiyaç olabilir.|glasses
    Hangi listede yalnızca temel ihtiyaçlar vardır?|Su, yiyecek, giyecek|Oyuncak, su, tatil;Tablet, bisiklet, ekmek;Mücevher, yiyecek, top|Temel ihtiyaçlar yaşamak için gereklidir.`), ...dy(`
    +İsteklerimizi, ihtiyaçlarımızdan sonraya bırakabiliriz.|Önce zorunlu olanları karşılamak doğru bir seçimdir.
    -Her insanın ihtiyaçları birbirinin aynısıdır.|İhtiyaçlar yaşa, işe ve yaşanan yere göre değişebilir.`)],

  'sb4-a5-uretimden-tuketime': [...sira(`
    Pamuğun havluya dönüşmesini sırala.|Pamuk toplanır > İplik yapılır > Havlu dokunur > Mağazada satılır|Pamuk iplik olmadan kumaş dokunamaz.
    Kitabın bize gelişini sırala.|Yazar kitabı yazar > Matbaada basılır > Kitapçıya taşınır > Okur satın alır|Kitap önce yazılır, sonra basılıp dağıtılır.|books
    Patatesin sofraya gelişini sırala.|Tarlaya ekilir > Toprak altından çıkarılır > Manava taşınır > Yemeği yapılır|Üretim tarlada, tüketim sofrada olur.
    Çayın bardağa ulaşmasını sırala.|Çay yaprakları toplanır > Fabrikada kurutulur > Paketlenip satılır > Evde demlenir|Yeşil yapraklar fabrikada işlenince kuru çay olur.|teapot
    Peynirin sofraya ulaşmasını sırala.|İnek sağılır > Süt mayalanır > Peynir kalıplanır > Markete dağıtılır|Peynirin ham maddesi süttür.|cheese
    Ahşap masanın yapılışını sırala.|Ağaç kesilir > Kereste hazırlanır > Masa yapılır > Mağazada satılır|Marangoz masayı kereste kullanarak yapar.|wood
    Balığın sofraya gelişini sırala.|Balıkçı denize açılır > Balık yakalanır > Balık hâle götürülür > Evde pişirilir|Hâl, balıkların satıcılara dağıtıldığı yerdir.|fish
    Portakal suyunun bize gelişini sırala.|Portakal toplanır > Suyu sıkılır > Şişelenir > Markete taşınır|Meyve fabrikada işlenip içeceğe dönüşür.
    Cam şişenin geri dönüşümünü sırala.|Şişe cam kumbarasına atılır > Fabrikada kırılır > Eritilir > Yeni şişe yapılır|Cam tekrar tekrar eritilip kullanılabilir.|recycle`), ...sec(`
    Ürünlerin kamyonlarla marketlere taşınması hangi aşamadır?|Dağıtım|Üretim;Tüketim|Dağıtım, ürünü üreticiden tüketiciye ulaştırır.|truck
    Fırıncı ekmek yaparken ne yapmış olur?|Üretim|Dağıtım;Tüketim|Fırıncı unu işleyip yeni bir ürün ortaya çıkarır.|bread
    Yoğurdun ham maddesi hangisidir?|Süt|Un;Şeker;Zeytin|Ham madde, ürünün yapıldığı ilk maddedir.|milk
    Hangi ürünün ham maddesi pamuktur?|Tişört|Cam bardak;Peynir;Ahşap sandalye|Pamuk ipliğinden giysiler dokunur.|tshirt
    Kar yolları kapattı, süt kamyonu kasabaya gelemedi. Hangi aşama aksadı?|Dağıtım|Üretim;Tüketim|Süt üretildi ama satış yerine taşınamadı.|snowflake
    Çiftçi yetiştirdiği domatesi kendi de yiyor. Bu sırada çiftçi nedir?|Hem üretici hem tüketici|Yalnızca ürün dağıtıcısı;Yalnızca satıcı;Yalnızca üretici|Bir kişi hem üretebilir hem tüketebilir.|farmer
    Ürünlerimizi başka ülkelere satmaya ne denir?|İhracat|Tasarruf;Bütçe;Tüketim|İhracat ülkemize gelir kazandırır.|ship`), ...dy(`
    +Bir ürünün bize ulaşmasında birçok insanın emeği vardır.|Çiftçi, işçi, sürücü ve satıcı bu yolculukta görev alır.`)],

  'sb4-a5-bilincli-tuketici': [...sec(`
    Yalnızca kampanya var diye hiç kullanmayacağın üç şapka aldın. Bu davranış nedir?|Gereksiz tüketim|Bilinçli alışveriş;Birikim yapmak;Geri dönüşüm|Kullanmayacağımız ürün ucuz da olsa israftır.
    Bozuk çıkan ürünün için satıcı çözüm bulmuyor. Büyüğünle nereye başvurabilirsin?|Tüketici Hakem Heyetine|Meteorolojiye;Halk kütüphanesine;İl müze müdürlüğüne|Bu heyet tüketicilerin sorunlarına çözüm arar.
    Yeni alınan çamaşır makinesinin garanti belgesi ne işe yarar?|Arızalanırsa ücretsiz onarıma|Çamaşırları daha kokulu yıkamaya;Makineyi hızlandırmaya;Elektriği bedava almaya|Garanti süresi içindeki arızaları üretici giderir.|scroll
    Üzerinde üç oklu dönen işaret olan şişe için ne söylenir?|Geri dönüştürülebilir|Yalnız bir kez satılır;İçindeki bozulmuştur;Buzdolabında saklanmaz|Bu işareti görünce ambalajı geri dönüşüm kutusuna atarız.|recycle
    Alerjisi olan biri paketli yiyecek alırken nereye bakmalıdır?|İçindekiler bölümüne|Paketin rengine;Reklam müziğine;Durduğu rafın yüksekliğine|Paketin üzerinde ürünün nelerden yapıldığı yazar.|magnifier
    Hangisi garanti belgesiyle satılır?|Buzdolabı|Ekmek;Domates;Sabun|Garanti belgesi uzun süre kullanılan ürünlere verilir.
    Buzdolabında saklanması gereken yoğurt güneşte bekliyor. Ne yaparsın?|Almam, görevliye söylerim|Ucuzsa hemen alırım;Güneşte bekletmeye devam ederim;Raflara yayarım|Yanlış saklanan yiyecek sağlığımıza zarar verebilir.
    Marketten çıkmadan önce para üstünü neden sayarız?|Yanlışlığı hemen düzeltmek için|Sırayı uzatmak için;Paraları temizleyip düzeltmek için;Fişi atmak için|Kasada fark edilen yanlışlık kolayca düzelir.|coin
    Alışverişte aldığımız fiş ülkemiz için de önemlidir. Neden?|Vergi ödenmesini sağlar|Ürünü ucuzlatır;Kâğıt miktarını çoğaltır;Trafiği azaltır|Vergilerle okul, yol ve hastane yapılır.
    İki defterin yaprak sayısı ve kalitesi aynı. Biri 30, öbürü 45 lira. Bilinçli tüketici ne yapar?|30 liralık olanı alır|45 liralık olanı alır;İkisini de alır;Hiç bakmadan seçer|Aynı nitelikteki ürünün uygun fiyatlısı seçilir.|notebook`), ...dy(`
    +Bir ürünü almadan önce onu kullananların görüşünü sorabiliriz.|Araştırma yapmak yanlış seçimi önler.
    -Son kullanma tarihi yalnızca ilaçlarda yazar.|Paketli yiyeceklerde de bu tarih bulunur.`), ...sira(`
    Bozuk çıkan bir ürünü değiştirmeyi sırala.|Bozukluğu fark et > Ürünü ve fişi al > Mağazaya git > Değişim iste|Fiş, ürünü oradan aldığımızı gösterir.`)],

  'sb4-a5-tasarruf': [...sec(`
    Akşam yemeğinden artan ekmekler bayatladı. Hangisi israfı önler?|Köfte harcına katmak|Çöpe dökmek;Balkonda unutmak;Yenisini alıp bırakmak|Bayat ekmek köftede, çorbada ve tatlıda kullanılabilir.|bread
    Sebze yıkadığın suyu değerlendirmek için ne yaparsın?|Çiçekleri sularım|Lavaboya dökerim;Lavabonun yanına dökerim;Yeniden içerim|Temiz kalan su bitkiler için kullanılabilir.|plant
    Çamaşır makinesini ne zaman çalıştırırsak tasarruf ederiz?|Tamamen dolunca|İçinde bir çorap varken;Her saat başında;Boşken|Az çamaşırla çalıştırmak su ve elektrik israfıdır.
    Küçülen ama sağlam montunu nasıl değerlendirirsin?|İhtiyacı olan birine veririm|Çöpe atarım;Keserek bozarım;Dolabın en arkasında unuturum|Paylaşmak hem israfı önler hem birini sevindirir.
    Kış günü kaloriferler yanarken pencere saatlerce açık kaldı. Ne boşa gitti?|Isı enerjisi|Kâğıt;Yiyecek;Su|Sıcak hava dışarı kaçınca ev daha çok yakıt harcar.
    Defterinin yarısı boş, okul yılı bitti. Ne yaparsın?|Boş yapraklarını not için kullanırım|Defteri çöpe atarım;Boş sayfaları karalarım;Yenisini alıp eskisini dolapta saklarım|Kâğıdı sonuna kadar kullanmak ağaçları korur.|notebook
    Teneffüse çıkarken sınıfta son kişisin ve lambalar açık. Ne yaparsın?|Lambaları söndürürüm|Kapıyı açık bırakırım;Perdeleri kapatırım;Projeksiyonu da açarım|Kullanılmayan ışığı kapatmak elektrik tasarrufudur.|bulb
    Tabağına yiyebileceğinden çok yemek koymak hangi soruna yol açar?|Yiyecek israfına|Elektrik israfına;Su kesintisine;Hava kirliliğine|Az alıp doymazsak yeniden alabiliriz.`), ...sira(`
    Su tasarruflu diş fırçalamayı sırala.|Fırçanı ıslat > Musluğu kapat > Dişlerini fırçala > Musluğu açıp ağzını çalkala|Fırçalarken musluğun kapalı olması suyu korur.|droplet`), ...oku(`Damlayan Musluk|droplet|Okulun musluğu damlıyordu. Mina altına bir kova koydu, bir saat sonra kovada 2 litre su birikti. Durumu müdüre anlattı. Musluk o gün onarıldı. Biriken suyla da bahçedeki güller sulandı.`, `
    Musluk 5 saat damlasaydı kaç litre su boşa giderdi?|10 litre|5 litre;7 litre;20 litre|Bir saatte 2 litre, 5 saatte 10 litre eder.
    Mina biriken suyu nasıl değerlendirdi?|Gülleri suladı|Lavaboya döktü;Yeri yıkadı;Kovada bıraktı|Biriken su boşa gitmemiş oldu.`)],

  'sb4-a5-butcem': [...sec(`
    Haftalık 200 lira harçlığın var. 60 lira kitaba, 90 lira yemeğe harcadın. Geriye kaç lira kalır?|50|40;60;150|60 ile 90’ın toplamı 150’dir. 200’den 150 çıkınca 50 kalır.|banknote
    Her hafta 25 lira biriktiren Toprak dört haftada kaç lira biriktirir?|100|75;50;125|25’i 4 ile çarpınca 100 bulunur.|coin
    300 liralık top için 180 lira biriktirdin. Daha kaç lira gerekir?|120|100;130;480|300’den 180 çıkınca 120 kalır.|ball
    Bir ayın gideri gelirinden çok oldu. Gelecek ay ne yapmak doğrudur?|Zorunlu olmayan harcamayı kısmak|Daha çok gezmek;Yapılan harcamaları hiç yazmamak;Borç alıp oyuncak almak|İstekler azaltılırsa gelir gidere yeter.
    Hangisi ailenin gelirine örnektir?|Kiraya verilen dükkânın kirası|Marketteki haftalık alışveriş;Telefon faturası;Otobüs bileti|Gelir, bütçeye giren paradır.
    Bütçe hazırlamak bize ne sağlar?|Paramızı planlı kullanmayı|Paramızı çoğaltmayı;Hiç harcama yapmamayı;Her istediğimizi hemen almayı|Bütçe, gelecek günler için yapılan para planıdır.
    Aşağıdaki giderlerden hangisi ertelenebilir?|Yeni bir oyun kartı|Evin elektrik faturası;Okul servisinin ücreti;İlaç parası|Oyun kartı bir istektir, ötekiler gereklidir.
    Doğum gününde gelen parayı bütçende hangi bölüme yazarsın?|Gelirler|Giderler;Borçlar|Elimize geçen her para gelirdir.|gift
    Pınar’ın harcama listesi: defter 40, sinema 120, meyve 60 lira. En çok neye harcamış?|Sinemaya|Deftere;Meyveye|120, bu sayıların en büyüğüdür.|chart`), ...dy(`
    +Bir hedef belirlemek para biriktirmeyi kolaylaştırır.|Ne için biriktirdiğimizi bilirsek daha dikkatli harcarız.|piggy
    -Bütçeyi yalnızca çok parası olanlar yapar.|Harçlığı olan bir çocuk da bütçe yapabilir.`), ...oku(`Çınar’ın Haftası||Çınar haftada 150 lira harçlık alıyor. Pazartesi 50 lira harcadı. Salı günü arkadaşında gördüğü çıkartmalara 80 lira verdi. Çarşamba günü silgisi bitti, silgi 30 liraydı.`, `
    Çınar’ın çarşamba günü kaç lirası vardı?|20|30;70;0|50 ile 80’in toplamı 130’dur. 150’den 130 çıkınca 20 kalır.
    Çınar hangi harcamayı yapmasaydı silgisini alabilirdi?|Çıkartma|Silgi;Harçlık;Kumbara|Çıkartma bir istekti, silgi ise ihtiyaçtı.`)],

  'sb4-a5-yoreme-gore-is': [...sec(`
    Bol yağış alan Rize’nin yamaçlarında en çok hangi ürün yetiştirilir?|Çay|Pamuk;Muz;Buğday|Çay bitkisi nemli ve yağışlı havayı sever.
    Giresun denince akla gelen tarım ürünü hangisidir?|Fındık|Pamuk;Muz;Portakal|Fındık, Karadeniz kıyısının önemli geçim kaynağıdır.
    Zonguldak’ta yerin altından çıkarılan maden hangisidir?|Taş kömürü|Tuz;Altın;Mermer|Zonguldak’ta birçok kişi madencilikle geçinir.
    Kış aylarında Antalya’da domates nasıl yetiştirilir?|Seralarda|Buzdolabında;Maden ocaklarında;Dağların tepesinde|Seralar bitkileri soğuktan korur.|tomato
    Geniş çayırları olan yüksek bir köyde hangi geçim kaynağı gelişir?|Büyükbaş hayvancılık|Deniz balıkçılığı;Muz ve çay yetiştiriciliği;Gemi yapımı|İnekler geniş otlaklarda beslenir.|cow
    Deniz, kumsal ve tarihî yerleri olan bir ilçede hangi iş yeri daha çok olur?|Otel|Kömür ocağı;Kereste deposu;Çay fabrikası|Turistlerin kalacak yere ihtiyacı vardır.
    İzmit’te çok sayıda fabrika bulunur. Buna göre halkın çoğu hangi alanda çalışır?|Sanayi|Balıkçılık;Ormancılık;Arıcılık|Fabrikalar sanayi alanında üretim yapar.|factory
    Şanlıurfa’nın pamuğu Gaziantep’teki fabrikalara gidiyor. Orada neye dönüşür?|İpliğe ve kumaşa|Cama ve şişeye;Una ve ekmeğe;Kâğıda ve deftere|Tarım ürünü, sanayide ham madde olur.
    Adıyaman’daki Nemrut Dağı’nı görmeye her yıl çok kişi gelir. Bu durum hangi alanı geliştirir?|Turizmi|Madenciliği;Balıkçılığı;Ormancılığı|Ziyaretçiler otel, lokanta ve dükkânlara iş sağlar.|mountain
    Bir insanın eğitimini alıp geçimini sağladığı işe ne denir?|Meslek|Oyun;Tatil;Bütçe|Öğretmenlik, aşçılık ve mühendislik birer meslektir.
    Denize kıyısı olmayan bozkır bir ilde hangi iş yapılamaz?|Deniz balıkçılığı|Buğday tarımı;Koyun yetiştiriciliği;Esnaflık|Ekonomik işler yörenin coğrafyasına bağlıdır.`), ...dy(`
    +İklim ve yeryüzü şekilleri, insanların yaptığı işleri etkiler.|Aynı ürün her yerde yetişmez.
    -Bir ilde yalnızca tek bir ekonomik faaliyet yapılabilir.|Bir ilde tarım, ticaret ve turizm bir arada olabilir.`)],

  'sb4-a5-tuketici-dogru-yanlis': [...sec(`
    Konserve kutusunun kapağı şişmiş. Ne yaparsın?|Satın almam|İndirim isterim;Açıp tadına bakarım;Evde bekletirim|Şişmiş kutudaki yiyecek bozulmuş olabilir.
    İnternetten alışveriş yapmak isteyen bir çocuk ne yapmalıdır?|Bir büyüğüyle birlikte karar vermeli|Kart bilgisini paylaşmalı;Gizlice sipariş vermeli;Her siteye güvenmeli|İnternette alışveriş büyüklerin yanında yapılır.|laptop
    “Son üç ürün, hemen al!” yazısını gördün. İlk önce ne düşünürsün?|Buna ihtiyacım var mı?|Koşup hepsini alayım;Bunu herkese söyleyeyim;Fiyatına hiç bakmayayım|Acele ettiren reklamlar gereksiz harcama yaptırabilir.
    CE işareti olan bir oyuncağın bu işareti neyle ilgilidir?|Güvenlik kurallarına uyduğuyla|Çok ucuz olduğuyla;Yalnızca evde oynanabildiğiyle;Pil istemediğiyle|Bu işaret, Avrupa Birliği kurallarına uygunluğu gösterir.
    Aldığın kazağın yıkama bilgisi nerede yazar?|İçindeki etikette|Kasadaki fişte;Mağazanın kapısında;Paranın üstünde|Etikete göre yıkanan giysi uzun süre bozulmaz.|tshirt
    Kasada sıra beklerken nasıl davranırız?|Sıramızı bekleriz|Öne geçeriz;Bağırırız;Başkasının sepetini iteriz|Bilinçli tüketici başkalarının hakkına da saygı gösterir.
    Raftan aldığın ürünü almaktan vazgeçtin. Ne yaparsın?|Aldığım rafa geri koyarım|Rastgele bir yere bırakırım;Yere bırakırım;Paketini açarım|Özellikle soğuk ürünler yerine konmazsa bozulur.|store
    Aç karnına markete gitmek neden önerilmez?|Fazladan yiyecek aldırabilir|Marketin rafları boş olur;Fiyatlar yükselir;Etiketler silinir|Açken gereğinden fazla ürün alabiliriz.
    Ürün etiketinde “Yerli üretim” yazıyor. Bu ne demektir?|Ülkemizde üretilmiştir|Bugün üretilmiştir;Evde üretilmiştir;Geri dönüştürülmüştür|Yerli ürün almak ülkemizin ekonomisine katkı sağlar.|trflag`), ...sira(`
    Güvenli yiyecek alışverişini sırala.|Ürünü raftan al > Son kullanma tarihine bak > Kasada öde > Fişini al|Kontroller ödemeden önce yapılır.
    Kırtasiye alışverişini sırala.|Eksiklerini yaz > Fiyatları karşılaştır > Ürününü seç > Ücretini öde|Eksiklerimizi bilirsek gereksiz ürün almayız.|pencil`), ...oku(`İki Oyuncak||Ceylin iki oyuncak robota baktı. Birincisi parlak kutuluydu ama üzerinde üretici adı ve uyarı yazmıyordu. İkincisinin kutusu sadeydi. Üzerinde yaş sınırı, üretici bilgisi ve TSE işareti vardı. Fiyatları aynıydı. Ceylin ikincisini seçti.`, `
    Ceylin seçimini yaparken neye dikkat etti?|Etiketteki bilgilere|Kutunun parlaklığına;Reklamdaki müziğe;Arkadaşının sözüne|Üretici bilgisi ve işaretler ürünün güvenilirliğini gösterir.
    Kutudaki yaş sınırı neden önemlidir?|Oyuncağın kime uygun olduğunu söyler|Oyuncağın ne zaman yapıldığını söyler;Oyuncağın fiyatını belirler;Oyuncağın ağırlığını bildirir|Küçük parçalar bebekler için tehlikeli olabilir.`)],

  'sb4-a5-adim-adim-ekonomi': [...sira(`
    Yünün kazağa dönüşmesini sırala.|Koyun kırkılır > Yün yıkanır > İplik eğrilir > Kazak örülür|Yün temizlenip iplik yapılmadan örülemez.|sheep
    Fındığın kreması olmasını sırala.|Fındık toplanır > Kabuğu kırılır > Ezilip karıştırılır > Kavanoza doldurulur|Kavanoza, hazırlanan krema doldurulur.
    Yeni bir ayakkabı için para biriktirmeyi sırala.|Fiyatını öğren > Her hafta para ayır > Paran tamamlansın > Ayakkabıyı al|Önce ne kadar biriktireceğimizi bilmeliyiz.|shoe
    Sergide satılacak kurabiyenin yolculuğunu sırala.|Malzeme alınır > Kurabiye pişirilir > Tabaklara dizilir > Sergide satılır|Kurabiye üretilmeden satılamaz.
    Plastik şişenin geri dönüşümünü sırala.|Şişe ayrı toplanır > Yıkanıp parçalanır > Eritilir > Yeni ürün yapılır|Geri dönüşüm, atıkları ayırmakla başlar.|recycle
    Elmanın sofraya gelişini sırala.|Ağaç çiçek açar > Elma olgunlaşır > Elma toplanır > Pazarda satılır|Olgunlaşmadan toplanan elma tatlı olmaz.
    Mağazada giysi almayı sırala.|İhtiyacını belirle > Bedenine uygun olanı bul > Kabinde dene > Kasada öde|Denemeden almak yanlış beden seçtirebilir.|tshirt
    Bir çiftçinin yılını sırala.|Toprağı sürer > Tohumu eker > Tarlayı sular > Ürünü hasat eder|Toprak hazırlanmadan tohum ekilmez.|farmer
    Mermerin mutfağa gelişini sırala.|Ocaktan çıkarılır > Atölyede kesilir > Parlatılır > Mutfağa döşenir|Taş önce çıkarılır, sonra işlenir.`), ...sec(`
    “Tarla, fabrika, market, …” sırasını hangi yer tamamlar?|Ev|Maden;Orman;Deniz|Ürün en son tüketiciye ulaşır.
    Ayçiçeğinden yağ elde eden yer hangisidir?|Fabrika|Banka;Okul;Otogar|Tarım ürünleri fabrikada işlenip yeni ürüne dönüşür.|sunflower
    Bir ürünü en son kullanan kişiye ne denir?|Tüketici|Üretici;Dağıtıcı|Satın alıp kullanan kişi tüketicidir.
    Defter fabrikasında ham madde bitti. İlk olarak ne olur?|Üretim durur|Defterler ucuzlar;Okullar kapanır;Marketler çoğalır|Ham madde olmadan ürün yapılamaz.
    Yaz ortasında hangi meyve hem taze hem ucuz olur?|Karpuz|Portakal;Mandalina;Nar|Mevsiminde yetişen ürün daha bol ve uygun fiyatlıdır.|watermelon`)],

  'sb4-a5-oyun-pazar-yeri': [...sec(`
    Pazarda 1 kilogram elma 40 lira. 3 kilogram için kaç lira ödersin?|120|80;43;160|40’ı 3 ile çarpınca 120 bulunur.|apple
    Pazar dağılırken esnafın yerde bıraktığı kasalar için en doğru davranış nedir?|Toplayıp geri dönüşüme vermek|Toplayıp yolun ortasına yığmak;Dereye atmak;Orada bırakmak|Ortak alanları temiz bırakmak hepimizin görevidir.|recycle
    Kendi yaptığı reçeli tezgâhta satan kişi için hangisi söylenir?|Hem üretir hem satar|Yalnızca satın alır;Yalnızca taşır;Yalnızca tüketir|Reçeli yapan da müşteriye ulaştıran da odur.
    Tezgâhtaki çilek çok sulanmış ve küflü görünüyor. Ne yaparsın?|Başka tezgâha bakarım|Ucuzsa alırım;Tadına bakarım;Küfünü temizleyip yerim|Bozuk meyve sağlığa zararlıdır.|strawberry
    Pazara giderken yanına file almak ne sağlar?|Daha az poşet kullanmamızı|Daha çok para harcamamızı;Meyvelerin ucuzlamasını;Pazarın erken açılmasını|Fileyi yıllarca yeniden kullanabiliriz.
    Pazarcı domatesi üreticiden 20 liraya alıp 30 liraya satıyor. Kilosundan kaç lira kazanır?|10|20;30;50|30’dan 20 çıkınca 10 kalır.|tomato`), ...dy(`
    -Pazarda tezgâhtaki ürünlerin fiyatını sormak ayıptır.|Fiyat sormak ve karşılaştırmak tüketicinin hakkıdır.
    +Çevremizde yetişen ürünler daha kısa yoldan pazara gelir.|Yol kısa olunca ürün taze kalır, yakıt az harcanır.`), ...sira(`
    Pazarcının gününü sırala.|Hâlden ürün alır > Tezgâhını kurar > Ürünlerini satar > Tezgâhını toplar|Satış yapmak için önce ürün gerekir.`)],
}
