/** 3. SINIF HAYAT BİLGİSİ · 5. ada (Doğa ve Çevre) ek soruları — kaynak: docs/meb-kitaplar/analiz/hayat-bilgisi-3.md §2 (5.1–5.4) ve §5; krokiler kurgusaldır, afette korku dili yok, yalnız 112 geçer */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const HB3A5: Record<string, Gen[]> = {
  'hb3-a5-doga-bilgisi': [...sec(`
    Bir bölgede uzun süre yağmur yağmazsa ne olur?|Bitkiler büyümekte zorlanır|Taşlar küçülmeye başlar;Güneş daha geç doğar;Rüzgâr hiç esmez|Bitkiler büyümek için suya ihtiyaç duyar.|droplet
    Ormandaki ağaçlar azaldı. Zincirin devamında ne olabilir?|Kuşlar yuva yapacak yer bulamaz|Kuşlar daha çok yuva yapar;Toprak daha sağlam durur;Hava daha temiz olur|Doğadaki varlıklar bir zincir gibi birbirine bağlıdır.|bird
    Çömlekçinin kullandığı kil doğadaki hangi varlıktan elde edilir?|Toprak|Ağaç;Hava;Hayvan|Toprak ıslatılıp şekil verilerek çömlek yapılır.|jar
    Masa, defter ve kurşun kalemin ortak yanı nedir?|Ağaçtan yapılabilmeleri|Yünden örülmeleri;Taştan oyulmaları;Sütten üretilmeleri|Tahta ve kâğıt ağaçtan elde edilir.|pencil
    Bahar ormanda gezerken çiçekli bir dalı koparmak istedi. Ona ne dersin?|“Dalı bırak, yere düşenleri toplayalım.”|“Daha büyük bir dal kopar.”;“Çiçekleri cebine doldur.”;“Dalı bırak, ağacı sallayıp çiçekleri dökelim.”|Doğadan yararlanırken canlılara zarar vermeyiz.|flower
    Güneş olmasaydı hangi ihtiyacımız karşılanamazdı?|Isınma|Toplama yapma;Masal anlatma;İsim koyma|Güneş dünyamızı ısıtır ve aydınlatır.|sun
    Kompost yapmak için hangisi kullanılabilir?|Kuru yapraklar|Plastik şişeler;Cam kırıkları;Metal kutular|Yapraklar çürüyerek toprağı besleyen gübreye dönüşür.|leaf
    “Doğa bize yiyecek verir, bizim görevimiz ise onu ___.” Boşluğa hangisi gelir?|korumaktır|kirletmektir;unutmaktır;tüketmektir|Doğadan yararlanır, karşılığında onu koruruz.|globe
    Hangisi insanların yaptığı, doğada kendiliğinden bulunmayan bir varlıktır?|Köprü|Göl;Bulut;Kaya|Doğal varlıklar insan etkisi olmadan oluşur.|cloud`), ...dy(`
    +Toprağın altında yaşayan canlılar da doğanın dengesine katkı sağlar.|Solucan ve karınca gibi canlılar toprağı bitkiler için uygun hâle getirir.
    -Bitkilerden yalnızca yiyecek olarak yararlanırız.|Bazı bitkiler ilaç yapımında da kullanılır.`, 'seedling')],
  'hb3-a5-yon-bulmaca': [...sec(`
    Elif okuldan doğuya yürüyüp markete, marketten kuzeye yürüyüp parka vardı. Park okulun hangi yönündedir?|Kuzeydoğu|Güneybatı;Kuzeybatı;Güneydoğu|Önce doğuya, sonra kuzeye gidince kuzeydoğuya ulaşırız.|tree
    Yüzün kuzeye dönük. Sağ kolun hangi yönü gösterir?|Doğu|Batı;Güney;Kuzeybatı|Kuzeye bakınca sağımız doğu, solumuz batıdır.|compass
    Fırın evin batısında, çeşme de fırının batısında. Çeşme evin hangi yönündedir?|Batı|Doğu;Kuzey;Güney|İki adımda da batıya gidiyoruz, yön değişmiyor.|fountain
    Kafe havuzun güneybatısında, bank havuzun kuzeydoğusunda. Kafeden banka hangi yöne gidilir?|Kuzeydoğu|Güneybatı;Kuzeybatı;Güneydoğu|Kafeden havuza, havuzdan banka hep kuzeydoğuya gideriz.|map
    Kaan kütüphaneden iki sokak güneye, sonra iki sokak batıya yürüdü. Şimdi kütüphanenin neresinde?|Güneybatısında|Kuzeydoğusunda;Güneydoğusunda;Kuzeybatısında|Güney ile batı birleşince güneybatı olur.|walking
    Duru okuldan üç sokak kuzeye gitti. Aynı yoldan dönmek için ne yapmalı?|Üç sokak güneye yürümeli|Üç sokak doğuya yürümeli;Üç sokak daha kuzeye yürümeli;Bir sokak batıya yürümeli|Geri dönmek için gittiğimiz yönün tersine gideriz.|school
    Aşağıdakilerden hangisi bir ara yöndür?|Kuzeybatı|Doğu;Güney;Batı|Ara yönler iki ana yönün arasında kalır.|compass
    Deniz “Kuzeyin karşısındaki yön doğudur.” dedi. Doğrusu hangisidir?|Kuzeyin karşısı güneydir|Kuzeyin karşısı batıdır;Kuzeyin karşısı kuzeybatıdır;Deniz’in sözü zaten doğrudur|Kuzey ile güney, doğu ile batı karşılıklı yönlerdir.
    Sinema durağın kuzeybatısında. Duraktan sinemaya hangi iki yöne yürüyerek gidilir?|Kuzeye ve batıya|Güneye ve doğuya;Kuzeye ve doğuya;Güneye ve batıya|Kuzeybatı, kuzey ile batının arasındadır.|busstop
    Okul kütüphanenin doğusunda, park okulun güneyinde. Kütüphaneye göre park hangi yöndedir?|Güneydoğu|Kuzeybatı;Kuzeydoğu;Güneybatı|Önce doğu, sonra güney güneydoğuyu verir.|map
    Bir krokide yön oku silinmiş. En çok hangi iş zorlaşır?|Yerlerin yönünü söylemek|Yolların sayısını saymak;Sembolleri boyamak;Kâğıdı katlamak|Yön oku, kuzeyin neresi olduğunu gösterir.|compass
    Yüzün batıya dönük. Sol kolun hangi yönü gösterir?|Güney|Kuzey;Doğu;Kuzeydoğu|Batıya bakınca solumuz güney, sağımız kuzeydir.|compass`), ...dy(`
    +Bir yer okulun doğusunda, başka bir yerin batısında olabilir.|Yön, hangi yere göre baktığımıza bağlıdır.`, 'compass')],
  'hb3-a5-kroki-kurallari': [...sec(`
    Kroki çizerken kuş bakışı bakmak ne demektir?|Bir yere yukarıdan bakar gibi çizmek|Kuşların resmini çizmek;Bir yere tam karşıdan bakarak çizmek;Yalnız gökyüzünü çizmek|Kuşlar gibi tepeden bakınca yollar ve yapılar birlikte görülür.|bird
    Sarp krokisine yalnız sembol çizdi, arkadaşı sembolleri anlayamadı. Neyi eklemeli?|Sembol anahtarını|Bir hikâyeyi;Daha çok rengi;Kendi fotoğrafını|Sembol anahtarı her işaretin anlamını açıklar.|key
    Krokide uzaklıklar nasıl gösterilir?|Göz kararı|Cetvelle ölçülerek;Terazide tartılarak;Saatle hesaplanarak|Krokide uzunluk ölçüsü kullanılmaz, yaklaşık çizilir.|eyes
    İki kroki var: birinde cadde adları yazılı, diğerinde yazılı değil. Yol bulmak için hangisi daha kullanışlıdır?|Cadde adları yazılı olan|Cadde adı yazılı olmayan;İkisi de hiç işe yaramaz|Cadde ve sokak adları, yerleri bulmamızı kolaylaştırır.|map
    Krokide sağlık ocağını göstermek için hangisi en uygundur?|Küçük ve basit bir sembol|Binanın uzun uzun anlatımı;Doktorun portresi;Boş bir alan|Semboller sade olursa kolay anlaşılır.|hospital
    Hangi cümlede kroki ile ilgili bir yanlış vardır?|Krokide yapılar yandan çizilir|Krokide önemli yerler gösterilir;Krokide semboller kullanılır;Kroki yaklaşık çizilir|Yapılar yandan değil, tepeden görünür gibi çizilir.
    Nehir krokide parkı da okulu da aynı işaretle gösterdi. Bu ne tür bir sorun çıkarır?|İki yer birbirine karışır|Yollar kısalır;Kuzey yer değiştirir;Kâğıt küçülür|Her yer türü için ayrı sembol seçeriz.|school
    Krokide yön oku ne işe yarar?|Kuzeyin nerede olduğunu gösterir|En kısa yolu boyar;Yolların adını söyler;Saatin kaç olduğunu gösterir|Bir yönü bilirsek öteki yönleri de buluruz.|compass
    “Kroki, bir yerin ölçü kullanılmadan ___ çizimidir.” Boşluğa hangisi gelir?|kabataslak|çok ayrıntılı;ölçülü;üç boyutlu|Kroki, yaklaşık ve sade bir çizimdir.|pencil
    Hangisi krokide yer almasına gerek olmayan bir ayrıntıdır?|Sokaktaki kedinin rengi|Okulun, parkın ve evin yeri;Ana caddenin adı;Yön oku|Krokide yer bulmaya yarayan bilgiler gösterilir.|cat
    Krokini gören arkadaşın aradığı yeri hemen buldu. Bu neyi gösterir?|Krokinin anlaşılır olduğunu|Krokinin yanlış olduğunu;Kâğıdın çok büyük olduğunu;Arkadaşının krokiyi çizdiğini|İyi bir kroki yer bulmayı kolaylaştırır.|target
    Kroki ile fotoğraf arasındaki fark hangisidir?|Krokide yerler sembolle gösterilir|Fotoğraf elle çizilir;Krokide hiç yol olmaz;Fotoğrafta sembol anahtarı bulunur|Kroki sade çizgi ve sembollerden oluşur.|camera`), ...dy(`
    +Bir krokide yolları çizgilerle gösterebiliriz.|Çizgiler yolların nereden geçtiğini anlatır.`, 'map')],
  'hb3-a5-kroki-nerede': [...sec(`
    Kerem yeni açılan bir yüzme kursunun yerini öğrenmek istiyor. Hangisinin arkasındaki krokiye bakabilir?|Kursun el ilanına|Okul çantasına;Yemek tarifine;Doğum günü pastasına|El ilanlarında iş yerinin yeri krokiyle gösterilebilir.|newspaper
    Alışveriş merkezinde oyuncakçıyı arıyorsun. Krokiden ilk hangi bilgiyi bulursun?|Oyuncakçının kaçıncı katta olduğunu|Mağazada hangi oyuncakların satıldığını;Hava durumunu;Çalışanların adlarını|Kat krokisi mağazaların yerini gösterir.|store
    Başka şehirden gelen bir turist gezilecek yerleri krokide görmek istiyor. Nereye gitmelidir?|Turizm bürosuna|Diş hekimine;Fırına;Berbere|Turizm bürolarında tarihî ve turistik yerlerin krokileri bulunur.|backpack
    Çok bloklu bir sitede yaşayan teyzene gidiyorsun. Girişteki kroki sana ne kazandırır?|Doğru bloğu çabuk bulmayı|Teyzenin yaşını öğrenmeyi;Asansörü onarmayı;Yemeği seçmeyi|Site krokisi blokların ve otoparkın yerini gösterir.|houses
    Bir mühendis yeni yapılacak park için neden kroki çizer?|Neyin nereye geleceğini göstermek için|Parkı hemen bitirmek için;Ağaçları sulamak için;Parka gelecek çocukların sayısını bulmak için|Kroki, düşüncemizi başkalarına anlatmamızı kolaylaştırır.|construction
    Hangi durumda krokiye ihtiyaç duymayız?|Dişimizi fırçalarken|Yeni bir yeri ararken;Birine yol tarif ederken;Mağaza ararken|Kroki yer ve yön bulmamıza yarar.|toothbrush
    Okulun kapısındaki krokide hangi bilgi ziyaretçinin işine en çok yarar?|Müdür odasının yeri|Öğrencilerin boyları;Yemek tarifleri;Sınav soruları|Ziyaretçi gideceği odayı krokiden bulur.|school`), ...dy(`
    -Krokiyi yalnızca mimarlar kullanabilir.|Sürücüler, mühendisler ve öğrenciler de kroki kullanır.`, 'map')],
  'hb3-a5-kroki-ciziyorum': [...sira(`
    Sınıfının krokisini çizmeyi sırala.|Sınıfı incele > Duvarları ve kapıyı çiz > Sıraları sembolle göster > Sembol anahtarını ekle|Önce dış çizgileri, sonra içindekileri çizeriz.|school
    Fındık Köyü krokisinde okula gitmeyi sırala.|Krokide bulunduğun yeri bul > Oradan okula giden yolu seç > Seçtiğin yolu izle > Okula ulaş|Önce nerede olduğumuzu bilmemiz gerekir.|map
    Oyun parkının krokisini çizmeyi sırala.|Parkı gez, yerleri not et > Parkın sınırını çiz > Oyun araçlarını yerleştir > Krokini kontrol et|Gözlem yapmadan çizersek bazı yerleri unuturuz.|tree
    Krokiyi arkadaşınla denemeyi sırala.|Krokini arkadaşına ver > Bir yeri bulmasını iste > Zorlandığı yeri sor > Krokini düzelt|Başkası anlayabiliyorsa krokimiz açıktır.|friends
    Hazine krokisi hazırlamayı sırala.|Hazineyi sakla > Sakladığın yerin krokisini çiz > Krokide hazineye işaret koy > Krokiyi arkadaşına ver|İşaretin yeri çevredeki yapılara göre belirlenir.|gem`), ...oku('Fındık Köyü|map|Defne, Fındık Köyü’nün krokisini çizdi. Kâğıdın ortasına meydanı koydu. Meydanın kuzeyine okulu, güneyine değirmeni, doğusuna çeşmeyi, batısına fırını yerleştirdi. Okulu bir kitap, değirmeni bir çark, çeşmeyi bir damla, fırını bir ekmekle gösterdi. Yön okunu çizdi ama işaretlerin anlamını hiçbir yere yazmadı.', `
    Defne krokisinde neyi unutmuştur?|Sembol anahtarını|Yön okunu;Köyün kuzeyindeki okulu;Meydanı|Sembollerin anlamı sembol anahtarında yazılmalıdır.
    Değirmenden okula giden biri hangi yöne yürür?|Kuzeye|Güneye;Doğuya;Batıya|Değirmen güneyde, okul kuzeydedir.
    Krokide damla sembolünün olduğu yere gidersen ne bulursun?|Çeşme|Fırın;Değirmen;Okul|Defne çeşmeyi damlayla göstermiştir.
    Fırından çıkıp doğuya yürüyen biri meydanı geçince nereye varır?|Çeşmeye|Okula;Değirmene;Yine fırına|Fırın batıda, çeşme doğudadır. İkisinin arasında meydan vardır.`), ...sec(`
    Kroki çizmeye başlarken ilk karar ne olmalıdır?|Nerenin krokisini çizeceğimiz|Krokiyi kime satacağımız;Hangi şarkıyı dinleyeceğimiz;Kâğıdı nasıl buruşturacağımız|Önce çizilecek yeri belirler, sonra çevresini inceleriz.|pencil
    Çizerken kâğıda sığmayan bir yol oldu. Ne yapmak uygundur?|Yolları daha küçük çizmek|Yolu kâğıttan silip unutmak;Masanın üzerine devam etmek;Okulu yolun üstüne koymak|Kroki göz kararı çizilir, bütün yerler orantılı küçültülür.|scissors
    “Evden çık, köşede sağa dön, ikinci bina okul.” Bu cümle hangi işe yarar?|Yol tarif etmeye|Ölçü almaya;Sembol seçmeye;Resim boyamaya|Krokiye bakıp yolu sözle de tarif edebiliriz.|walking
    Bir köyden okula iki yol var: biri iki sokak, öteki beş sokak. En kısa yol hangisidir?|İki sokaklı yol|Beş sokaklı yol;İkisi aynı uzunlukta|Krokide sokakları sayarak yolları karşılaştırırız.|map
    Ağaçlık bir alan için hangi sembol kolay anlaşılır?|Küçük bir ağaç işareti|Bir uçak işareti;Bir kitap işareti;Bir top işareti|Sembol, gösterdiği yere benzerse kolay anlaşılır.|tree
    Emre krokide okulu nehrin üstüne çizmiş, oysa okul nehrin yanında. Ne yapmalı?|Okulun yerini düzeltmeli|Nehrin adını okul yapmalı;Krokiyi böyle bırakmalı;Gerçek okulu taşımalı|Kroki, yerlerin birbirine göre konumunu doğru göstermelidir.
    Kroki bitti. Son kontrolde hangi soru sorulur?|“Başkası buna bakıp yeri bulabilir mi?”|“Kâğıdın arka yüzü boş mu kaldı?”;“Bu kalemi nereden almıştım?”;“Yarın hangi dersimiz var?”|Krokinin amacı yer bulmayı kolaylaştırmaktır.|target`), ...dy(`
    +Krokiyi çizmeden önce çevreyi gezip gözlem yapmak işimizi kolaylaştırır.|Gözlem yapınca önemli yerleri unutmayız.
    -Kroki çizerken her ağacı ve her taşı tek tek göstermeliyiz.|Kroki kabataslaktır, yalnız önemli yerler gösterilir.`, 'map')],
  'hb3-a5-oncesi-ani-sonrasi': [...sec(`
    Aile afet çantasındaki sütün tarihi geçmiş. Bunu ne zaman fark edip değiştirmek gerekir?|Afet olmadan önce, düzenli kontrolde|Afet sırasında;Afetten sonra toplanma alanında;Hiçbir zaman|Çantayı önceden kontrol edersek ihtiyaç anında hazır olur.|backpack
    Sınıfta duvara sabitlenmemiş bir dolap gördün. Bu gözlem hangi çalışmanın parçasıdır?|Tehlike avının|Toplanma alanına gitmenin;Radyo dinlemenin;Eve geri dönmenin|Tehlike avında riskleri bulur, çözüm öneririz.|magnifier
    Aile bireylerinin nerede buluşacağı en doğru ne zaman konuşulur?|Afet olmadan önce|Afet sürerken;Afetten bir hafta sonra;Okul bittiğinde|Afet eylem planını sakin bir zamanda ailece yaparız.|house
    Acil durum bilgi kartı neden önceden hazırlanır?|Gerektiğinde bilgiler hazır olsun diye|Okulda arkadaşlara dağıtılabilsin diye;Oyunda kullanılsın diye;Duvara süs olsun diye|Kart, görevlilerin bize çabuk yardım etmesini sağlar.|memo
    Afet bitti, herkes güvende. Mert hemen eve koşmak istiyor. Ona ne söylenir?|“Yetkililerin iznini bekleyelim.”|“Koş ama eşyalarını alıp hemen geri gel.”;“Tek başına git, bak.”;“Asansörle çık.”|Güvenli olduğu bildirilene kadar geri dönmeyiz.|speaker
    Afet simülasyon merkezine geziye giden sınıf ne kazanır?|Afet anında ne yapacağını önceden dener|Afetlerin hiç olmamasını sağlar;Afetin hangi gün olacağını önceden öğrenir;Çantasını orada bırakır|Deneyim kazanmak, sakin davranmamıza yardım eder.|school
    “Afetten önce ___, afet anında sakin kalırız.” Boşluğa hangisi gelir?|hazırlık yaparız|geri döneriz;toplanma alanında bekleriz;vanaları kapatırız|Hazırlık, afet gelmeden önceki dönemin işidir.|calendar`), ...dy(`
    -Aile afet planını bir kez konuşmak yeter, bir daha bakmaya gerek yoktur.|Planı zaman zaman ailece gözden geçiririz.
    +Yardım etmeden önce kendimizin güvende olduğundan emin oluruz.|Güvende olursak başkalarına da yardım edebiliriz.`, 'shield')],
  'hb3-a5-afette-dogru': [...sec(`
    Yolda su birikmiş, derinliği belli değil. En güvenli davranış hangisidir?|Suya girmeden başka yol seçmek|Koşarak suyun içinden geçmek;Bisikletle hızla geçmek;Suyun derinliğini ayağımızla ölçmek|Akan ya da biriken sel suyuna kesinlikle girmeyiz.|water2
    Yan odadan duman geliyor. Ne yaparsın?|Kapıyı açmam, hemen büyüğüme söylerim|Duman çıksın diye kapıyı açarım;Odaya girip eşyaları çıkarırım;Kapıyı aralayıp içeride ne olduğuna bakarım|Kapı kapalı kalırsa duman daha geç yayılır.|fire
    Deprem sürerken merdivene koşmak neden yanlıştır?|Düşüp yaralanabiliriz|Merdiven çok uzundur;Merdiven yeni boyanmıştır;Komşular uyanabilir|Sarsıntı bitene kadar bulunduğumuz güvenli yerde kalırız.|house
    Okulda yangın ihbar düğmesi ne için vardır?|Herkesi uyarmak için|Işıkları açmak için;Zili teneffüste çalmak için;Kapıyı kilitlemek için|Düğmeye basınca binadakiler tehlikeyi öğrenir.|firefighter
    Sel sırasında elektrikli aletlerle ilgili hangi davranış doğrudur?|Onlardan uzak durmak|Islak elle fişi çekmek;Aletleri suda yıkamak;Hepsini çalıştırmak|Su ve elektrik bir arada tehlikelidir.|plug
    Dağ yamacından toprak kaydığını gören biri ne yapmalıdır?|Yolundan uzaklaşıp çevresini uyarmalı|Yamaca yaklaşıp olanları kayda almalı;Yamacın altında beklemeli;Toprağın önünden koşmalı|Kayan toprağın geçeceği yerden uzaklaşmak gerekir.|mountain
    Tekerlekli sandalye kullanan biri deprem anında sandalyesiyle ilgili ne yapar?|Tekerleklerini kilitler|Hızla hareket ettirir;Merdivene sürer;Sandalyeyi katlar|Tekerlekler kilitlenince sandalye kaymaz. Sonra baş ve boyun korunur.
    112’yi arayan biri görevliye hangi bilgiyi mutlaka söylemelidir?|Olayın nerede olduğunu|En sevdiği yemeği;Kaçıncı sınıfta olduğunu;Yarın ne yapacağını|Yeri açıkça söylersek yardım çabuk ulaşır.|telephone
    Yemek yaparken eli hafifçe yanan birine ilk ne önerilir?|Elini akan soğuk suya tutması|Elini bir süre sıcak suda bekletmesi;Elini güneşte bekletmesi;Eline diş macunu sürmesi|Soğuk su yanan yeri serinletir. Hemen bir büyüğe de haber veririz.|droplet
    Okulda deprem anında öğretmen “Pencerelerden uzak durun.” dedi. Bunun nedeni nedir?|Camlar kırılabilir|Dışarısı çok güzeldir;Pencere kapalıdır;Perdeler kirlidir|Sarsıntıda camlar kırılıp bize zarar verebilir.|school
    Karlı yamaçta çığ tehlikesi uyarısı var. Doğru karar hangisidir?|O bölgeye gitmemek|Yamaçta kızak kaymak;Yamaca doğru bağırmak;Orada çadır kurmak|Riskli alandan uzak durmak en güvenli davranıştır.|snowman`), ...dy(`
    -Yangın çıkan yere merak edip yaklaşmak doğrudur.|Kendimizi tehlikeye atmadan uzaklaşır, büyüklere haber veririz.
    +Afet anında öğretmenimizin yönlendirmesine uyarız.|Tek bir yönlendirme karışıklığı önler.`, 'shield')],
  'hb3-a5-afet-sonrasi': [...sira(`
    Okuldan tahliyede yapılacakları sırala.|Toplanma alanına sakince yürü > Orada sınıfının yerini bul > Yoklamada adını söyle > Dönüş duyurusunu bekle|Yoklama, herkesin orada olduğunu gösterir.|teacher
    Aile afet eylem planı yapmayı sırala.|Ailece bir araya gelin > Çıkış yollarını belirleyin > Buluşma yerini seçin > Planı evde deneyin|Planı denersek eksiklerini görürüz.|house
    Tehlike avını sırala.|Odaları dolaş > Riskli yerleri not et > Çözüm önerisi yaz > Büyüklerinle önlem al|Riski önce fark eder, sonra gideririz.|magnifier
    Selden sonra eve güvenle dönmeyi sırala.|Yüksek yerde bekle > Radyodan duyuru dinle > “Geri dönün!” uyarısını duy > Büyüklerinle eve dön|Güvenli olduğu duyurulmadan dönmeyiz.|radio
    Yangını fark eden birinin yapacaklarını sırala.|Yangını fark et > Çevreni uyar > Binadan uzaklaş > Güvenli yerden 112’yi arat|Aramayı güvenli bir yerde yaparız.|firefighter`), ...sec(`
    Binadan çıkarken büyüklerimiz neden gazı ve elektriği kapatır?|Yeni bir tehlikeyi önlemek için|Faturaların daha az gelmesi için;Yemeği soğutmak için;Eşyaları saklamak için|Açık kalan gaz ve elektrik yangına yol açabilir.|bulb
    Afetten sonra bilgi almak için hangi kaynağa güveniriz?|Yetkililerin radyodaki duyurularına|Kimin yazdığı bilinmeyen bir mesaja;Kulaktan kulağa gelen söze;Bir oyun videosuna|Doğru bilgi, gereksiz telaşı önler.|radio
    Toplanma alanı seçilirken hangi özelliğe bakılır?|Açık ve geniş olmasına|Dar ve kapalı olmasına;Yüksek binalara yakın olmasına;Az bilinmesine|Açık alanda binalardan gelecek tehlike azdır.|tree
    Tatbikatta Aylin kapıya doğru itişen arkadaşlarını gördü. Doğru çıkış nasıl olur?|Sırayla, itişmeden|En güçlü olan önce;Pencereden atlayarak;Herkes aynı anda kapıya yüklenerek|Sırayla çıkarsak kimse düşmez, kapı tıkanmaz.|walking
    Afet çantasında hangisinin yeri yoktur?|Kumandalı araba|Su;El feneri;Düdük|Çantaya yalnız gerekli malzemeler konur.|backpack
    Okul tahliye edilirken Efe çantasını almak için sınıfa dönmek istiyor. Neden dönmemelidir?|Zaman kaybeder, tehlikede kalır|Çantasını nereye koyduğunu unutmuştur;Dersi bitmemiştir;Bahçede ödev yapacaktır|Tahliyede eşya için geri dönülmez.|school
    “Çıkış kapısına giden, önceden belirlenen yola ___ yolu denir.” Boşluğa hangisi gelir?|tahliye|bisiklet;gezi;oyun|Tahliye yolunu bilirsek binadan güvenle çıkarız.
    Toplanma alanında küçük bir çocuk üzgün görünüyor. Ona nasıl destek olursun?|Yanında durur, sakinleştiririm|Ona korkutucu şeyler anlatırım;Görmezden gelirim;Onu yalnız bırakırım|Sakin sözler ve yanında olmak iyi gelir.|hug
    Afetten sonra yolları boş tutmak neden önemlidir?|Yardım araçları rahat geçsin diye|Yollar daha temiz görünsün diye;Çocuklar yolda oynasın diye;Arabalar yarışsın diye|Ambulans ve itfaiye olay yerine çabuk ulaşmalıdır.|ambulance
    Evde tahliye yolunun önünde büyük bir koltuk duruyor. Ne yapılmalı?|Yol açılmalı, koltuk taşınmalı|Koltuğun üstüne eşya konmalı;Kapı kilitlenmeli;Yol unutulmalı|Çıkış yolları her zaman açık olmalıdır.|seat`), ...dy(`
    +En yakın toplanma alanının yerini önceden öğreniriz.|Yerini bilirsek ihtiyaç anında zaman kaybetmeyiz.
    -Tatbikat yalnızca oyun olduğu için ciddiye almamıza gerek yoktur.|Tatbikat, doğru davranışları öğrenmemizi sağlar.`, 'shield')],
  'hb3-a5-afet-labirenti': [...sec(`
    Labirentte iki kapı var: “Asansöre bin” ve “Merdiveni kullan”. Yangında hangisi seçilir?|“Merdiveni kullan”|“Asansöre bin”;İkisi de aynıdır|Asansör yangında durabilir, içinde kalabiliriz.|houses
    Sarsıntı bitti. Yürümeden önce çevrene bakman neden gerekir?|Yerde kırık ya da devrik eşya olabilir|Dersin bitip bitmediğini görmek için;Oyuncaklarını saymak için;Hava durumunu öğrenmek için|Yere bakarak dikkatle yürürsek yaralanmayız.|eyes
    Bir ailede afet planını yalnız büyükler biliyor. Bu planın eksiği nedir?|Çocuklara da anlatılmamış olması|Bir kâğıda yazılıp asılmış olması;Evde yapılmış olması;Çok kısa olması|Evdeki herkes ne yapacağını bilirse karışıklık olmaz.|houses
    Hangi sıralama doğrudur?|Önce hazırlık, sonra sakin davranış, sonra toplanma|Önce toplanma, sonra hazırlık, sonra afet;Önce geri dönmek, sonra çıkmak, sonra hazırlık|Hazırlık afetten önce, toplanma afetten sonra yapılır.
    Evde kitaplık duvara sabitlendi. Bu önlem hangi tehlikeyi azaltır?|Sarsıntıda devrilmesini|Kitapların okunmasını;Rafların tozlanmasını;Odanın ısınmasını|Sabitlenen eşyalar depremde devrilmez.|books
    Kaya, afeti düşününce endişeleniyor. Onu en çok ne rahatlatır?|Ailece ne yapacaklarını planlamak|Konuyu hiç konuşmamak;Afetle ilgili korkutucu videolar izlemek;Duygusunu saklamak|Hazırlıklı olmak kendimizi daha güvende hissettirir.|heart
    Hangi iki malzeme afet çantasında birbirini tamamlar?|El feneri ve yedek pil|Kaşık ve top;Boya ve balon;Şapka ve kumanda|Pil bitince fener çalışmaz, yedeği gerekir.|bulb
    Bir okulda çıkış kapısı eşyalarla kapanmış. Bunu gören öğrenci ne yapar?|Öğretmenine hemen bildirir|Eşyaların üstünden atlar;Kapıya bir sıra daha koyar;Kimseye söylemez|Çıkışların açık olması herkesin güvenliği içindir.|school
    Hangi davranış orman yangınını önlemeye yardım eder?|Ormanda ateş yakmamak|Cam şişeleri ormanda bırakmak;Kuru otları yakmak;Mangalı söndürmeden gitmek|Küçük bir kıvılcım bile kuru otları tutuşturabilir.|evergreen
    “Afet anında panik yerine ___ davranırız.” Boşluğa hangisi gelir?|sakin|aceleci;kızgın;dalgın|Sakin olursak öğrendiklerimizi hatırlarız.
    Düdük afet çantasına neden konur?|Yerimizi duyurmak için|Maç yönetmek için;Müzik yapmak için;Kuşları çağırmak için|Düdüğün sesi uzaktan duyulur, bizi bulmalarını kolaylaştırır.|speaker
    Bir afişte “Hazırlıklı ol, güvende kal!” yazıyor. Afişe hangi resim uyar?|Çantasını hazırlayan bir aile|Uyuyan bir kedi;Doğum günü pastası kesen çocuklar;Kardan adam|Afet çantası hazırlığın simgesidir.|framed`), ...dy(`
    -Yağmur çok yağınca dere kenarında oynamak güvenlidir.|Yağışta dereler birden taşabilir, uzak dururuz.`, 'water2')],
  'hb3-a5-keremin-baraji': [...oku('Çınar’ın Musluğu|droplet|Belediye, barajdaki suyun azaldığını duyurdu. Çınar o akşam evdeki musluğun damladığını fark etti. Altına bir kova koydu. Sabah kova yarıya kadar dolmuştu. Ailesiyle musluğu onarttılar, kovadaki suyla çiçekleri suladılar. Çınar olanları sınıfta anlattı. Arkadaşları da evlerindeki muslukları kontrol etti.', `
    Çınar kovadaki sudan ne anladı?|Damlayan musluğun çok su harcadığını|Çiçeklerin su sevmediğini;Kovanın çok küçük olduğunu;Barajdaki suyun bir gecede yeniden dolduğunu|Damla damla akan su, bir gecede çok su eder.
    Kovadaki suyun çiçeklere verilmesi neden iyidir?|Su boşa gitmemiş olur|Çiçekler renk değiştirir;Kova temizlenir;Musluk onarılır|Suyu yeniden kullanmak da tasarruftur.
    Çınar’ın olayı sınıfta anlatması neye yaradı?|Arkadaşlarının da önlem almasına|Dersin iptal edilmesine;Belediyenin suyu hemen kesmesine;Musluğun bozulmasına|Bilgi paylaşınca daha çok kişi tasarruf eder.`), ...sec(`
    Belediye neden planlı su kesintisi yapar?|Azalan suyun daha uzun yetmesi için|Barajın daha çabuk boşalmasını sağlamak için;Muslukları denemek için;Yağmur yağdırmak için|Az kalan suyu dikkatli kullanmak gerekir.|calendar
    Baraj suyu mart ayında 60, nisanda 50, mayısta 40 birim. Bu bilgiden ne anlarız?|Barajdaki su azalıyor|Barajdaki su artıyor;Su hiç değişmiyor;Baraj taştı|Sayılar her ay küçüldüğü için su azalıyor.|chart
    Yeşil çatının çevreye katkısı nedir?|Bitkiler havayı temizler|Çatı daha hızlı yıkılır;Evin suyu biter;Şehir daha gürültülü olur|Yeşil çatı, bitkilerle kaplanmış çatıdır.|housegarden
    Çevre broşürü hazırlayan Lina bir bilgiyi iki güvenilir kaynakta da buldu. Bu ne kazandırır?|Bilginin doğru olduğuna güvenini artırır|Broşürün daha ağır olmasını sağlar;Araştırmayı baştan başlatır;Yazım yanlışlarını düzeltir|Bilgiyi farklı kaynaklardan karşılaştırırız.|books
    Hangi araç havayı daha az kirletir?|Elektrikli otobüs|Dumanı çok çıkan kamyon;Eski motorlu araba;Mazotlu iş makinesi|Çevre dostu araçlar havanın temiz kalmasına yardım eder.|bus
    Güneş paneli kullanan bir okul neden çevresel sürdürülebilirliğe örnektir?|Tükenmeyen bir kaynaktan enerji aldığı için|Bahçesi daha küçük olduğu için;Dersleri daha kısa sürdüğü için;Işıkları gece gündüz hiç kapatılmadığı için|Güneş enerjisi doğayı kirletmez.|sun
    Yağmur yağınca barajlar doldu. Tasarrufa devam etmeli miyiz?|Evet, su her zaman değerlidir|Hayır, su artık hiç bitmez;Hayır, yalnız yazın tasarruf edilir;Yalnız okulda devam etmeliyiz|Kaynakları her zaman özenli kullanırız.|umbrella
    Hangi alışkanlık evde en çok su tasarrufu sağlar?|Kısa süreli duş almak|Küveti ağzına kadar doldurmak;Diş fırçalarken suyu akıtmak;Bir tabak için makineyi çalıştırmak|Kısa duşta daha az su harcanır.|shower
    Mahalle halkı fidan dikti ama sonra sulamadı. Sürdürülebilir olması için ne gerekir?|Fidanların bakımını sürdürmek|Fidanları sökmek;Her yıl başka yere taşımak;Fidanları boyamak|Sürdürmek, işi devam ettirmek demektir.|seedling
    “Dünyayı gelecek ___ temiz bırakmalıyız.” Boşluğa hangisi gelir?|nesillere|teneffüse;bayrama;maça|Bizden sonra yaşayacak insanlar da temiz bir dünya ister.|earth`), ...dy(`
    +Az yağış ve su israfı bir araya gelince barajlardaki su daha çabuk azalır.|Yağış azsa suyu daha da dikkatli kullanırız.
    -Yağmur suyunu biriktirip bahçe sulamak israftır.|Yağmur suyunu kullanmak musluk suyundan tasarruf sağlar.`, 'droplet')],
  'hb3-a5-surdurulebilirlik-dy': [...sec(`
    Okulda çöpler ayrıştırılıyor ama kâğıtlar cam kutusuna atılmış. Ne yapmak gerekir?|Kâğıtları kendi kutusuna koymak|Hepsini tek çöpe dökmek;Cam kutusunu kaldırmak;Kâğıtları bahçeye bırakmak|Atıklar türüne göre ayrılırsa geri dönüştürülür.|recycle
    Elif’in cümlesi: “Bir kişinin çabası hiçbir işe yaramaz.” Bu cümleyi hangi örnek çürütür?|Bir öğrencinin projesi bütün okula yayıldı|Bir öğrenci çöpünü okul bahçesine attı;Sınıftan çıkarken kimse ışıkları söndürmedi;Okulda geri dönüşüm kutusu yoktu|İyi bir davranış başkalarına örnek olur.|school
    Odadan çıkarken ışığı kapatmak neden çevreyi korur?|Daha az elektrik üretmek gerekir|Oda daha çok aydınlanır;Lambalar daha parlak yanmaya başlar;Duvarlar temizlenir|Az enerji harcarsak doğal kaynaklar korunur.|bulb
    Kullandığın defterin yarısı boş. Çevreyi düşünen biri ne yapar?|Boş sayfaları kullanır|Defteri çöpe atar;Yeni defter alır;Sayfaları yere saçar|Kâğıdı sonuna kadar kullanınca daha az ağaç kesilir.|notebook
    Hangi cümle yanlıştır?|Plastik şişe toprakta hemen yok olur|Cam şişe yeniden değerlendirilebilir;Ağaçlar havayı temizler;Rüzgârdan enerji üretilir|Plastik doğada çok uzun süre kalır.|bottle
    Pazara giderken bez çanta götürmek neyi azaltır?|Plastik poşet kullanımını|Meyvelerin sayısını;Yolun uzunluğunu;Pazarcının işini|Bez çanta defalarca kullanılır.|basket
    Rüzgârla, güneşle ve suyla enerji üreten sistemlerin ortak yanı nedir?|Doğadaki enerjiyi kullanmaları|Çok duman çıkarmaları;Kömür yakmaları;Yalnız geceleri çalışmaları|Rüzgâr, güneş ve su yenilenen enerji kaynaklarıdır.
    Bir nehre çöp atılmaya devam edilirse zamanla ne olur?|Balıklar ve bitkiler zarar görür|Nehrin suyu içilir hâle gelir;Balıklar çoğalır;Nehir genişler|Kirli suda canlılar yaşamakta zorlanır.|fish
    Küçülen montunu ne yaparsan kaynak israfı önlenir?|İhtiyacı olan birine veririm|Çöpe atarım;Dolapta yıllarca unuturum;Keserek yere atarım|Bir eşya yeniden kullanılınca yenisine gerek kalmaz.|tshirt
    Sıfır Atık Projesi’nin amacı hangisidir?|Atıkları azaltıp yeniden değerlendirmek|Atıkları tek kutuda biriktirmek;Çöpleri açık alanda yakmak;Atıkları denize taşımak|Atık ne kadar azalırsa doğa o kadar temiz kalır.|recycle
    Yakın mesafeye giderken hangi seçim havayı hiç kirletmez?|Yürümek|Arabayla gitmek;Taksi çağırmak;Motosiklete binmek|Yürürken yakıt kullanılmaz.|walking
    “Çevreyi korumak bir günlük değil, ___ bir iştir.” Boşluğa hangisi gelir?|sürekli|bir kerelik;gereksiz;gizli|Sürdürülebilirlik, iyi davranışın devam etmesidir.
    Hangi sınıf kararı çevresel sürdürülebilirliğe en uygundur?|Kâğıtların iki yüzünü de kullanmak|Her gün yeni tabak almak;Pencere açıkken ısıtıcı yakmak;Musluğu açık bırakmak|Kâğıdın iki yüzünü kullanmak israfı azaltır.|memo`), ...dy(`
    -Geri dönüşüm kutusuna attığımız her şey çöp olarak kalır.|Ayrılan kâğıt, cam ve plastik yeni ürünlere dönüştürülür.`, 'recycle')],
}
