/** 3. SINIF HAYAT BİLGİSİ · 6. ada (Bilim, Teknoloji ve Sanat) ek soruları — kaynak: docs/meb-kitaplar/analiz/hayat-bilgisi-3.md §2 (6.1–6.3) ve §5; yıl ve aşı listesi sorulmaz, sanatçılar yalnız kitaptaki bilgilerle anlatılır */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const HB3A6: Record<string, Gen[]> = {
  'hb3-a6-bilimin-izinde': [...sec(`
    Uçmayan kuş olur mu diye merak eden Alya, bilim insanı gibi davranmak için ne yapar?|Güvenilir kaynaklardan araştırır|İlk aklına geleni doğru sayar;Merakını unutur;Arkadaşına kızar|Bilim merakla başlar, araştırmayla sürer.|penguin
    İbni Sina’nın bugün de anılmasının nedeni hangisidir?|Tıp alanındaki önemli eserleri|Uzaya giden ilk insan olması;Telefonu icat etmesi;Büyük köprüler yapması|İbni Sina tıp, astronomi ve müzik gibi alanlarda eserler verdi.|scroll
    Sürücüler kar uyarısını önceden öğrenince ne yapabilir?|Araçlarına zincir alabilir|Karın yağmasını durdurabilir;Yolları kısaltabilir;Mevsimi değiştirebilir|Erken uyarı, önlem almamız için zaman kazandırır.|snowflake
    Aşı olan bir çocuk aynı mikropla yeniden karşılaşırsa vücudu ne yapar?|Mikrobu tanır ve onunla savaşır|Mikrobu hiç fark etmez;Mikroptan arkadaş edinir;Daha önce hiç karşılaşmamış gibi davranır|Aşı, vücudumuzu mikroba karşı hazırlar.|doctor
    Veri bilimci ne iş yapar?|Bilgileri toplar ve bilgisayarla inceler|Eski binaların taşlarını onarır;Hastaneye gelenleri ameliyat eder;Tarlada büyük makinelerle buğday ve mısır toplar|Veri bilimciler verileri inceleyerek sonuçlar çıkarır.|chart
    Göbeklitepe’de bulunan büyük taş yapılar bize ne anlatır?|Çok eskiden de büyük yapılar kurulduğunu|İnsanların o dönemde makineler kullandığını;Orada hiç insan yaşamadığını;Taşların kendiliğinden dizildiğini|Kalıntılar, geçmişte yaşayanlar hakkında bilgi verir.
    Arkeolojik kazıda drone ve uydu görüntüleri neden kullanılır?|Kazılacak yeri belirlemek için|Kazıyı süslemek için;Taşları boyamak için;Kazıyı televizyonda yayımlamak için|Yukarıdan bakınca toprağın altındaki izler fark edilebilir.|satellite
    Şehirde binalar yapılırken deprem biliminden nasıl yararlanılır?|Daha dayanıklı binalar tasarlanır|Binalar daha renkli boyanır;Depremlerin olması tamamen engellenir;Binalara ad verilir|Bilim, güvenli yapılar yapmamızı sağlar.|construction
    Çölde yaşayan bir bitkiyi, bitki uzmanı ile hava durumu uzmanı birlikte inceliyor. Bu neden yararlıdır?|Farklı bilgiler birleşir|İkisi de aynı şeyi bilir;Çalışma daha gizli olur;Bitki daha hızlı yürür|Farklı alanlardan bilim insanları birbirini tamamlar.|cactus
    Mikropların keşfinden sonra insanlar hangi alışkanlığa daha çok önem verdi?|Temizliğe|Geç yatmaya;Hızlı yemeye;Az su içmeye|Mikropların hastalık yaptığı anlaşılınca hijyenin önemi arttı.|soap
    “Bilim insanı düşüncesini ___ destekler.” Boşluğa hangisi gelir?|kanıtla|şansla;şarkıyla;rüyayla|Kanıt, bir düşüncenin doğru olup olmadığını gösterir.|magnifier`), ...dy(`
    +Adımsayar, hareketlerimizi algılayan parçalar sayesinde çalışır.|Algılayıcılar her adımdaki hareketi fark eder.
    -Yapay zekâ hiçbir bilgi verilmeden her şeyi kendiliğinden bilir.|Yapay zekâ, kendisine verilen örneklerden öğrenir.`, 'microscope')],
  'hb3-a6-bilim-labirenti': [...sec(`
    Çiftçi sulama sistemini telefonuyla açıyor. Bu gelişme en çok neyi kazandırır?|Zaman ve emek|Daha çok toz;Daha kısa kış;Daha ağır iş|Bilim ve teknoloji tarım işlerini kolaylaştırır.|tractor
    Umut “Bilim insanları hiç yanılmaz.” dedi. Hangi yanıt doğrudur?|“Yanılabilir, bu yüzden yeniden denerler.”|“Doğru, onların ilk düşüncesi hep doğrudur.”;“Onlar soru sormaz.”;“Yanılınca işi bırakırlar.”|Bilim, deneyip düzelterek ilerler.|microscope
    Balıkçı fırtına uyarısını duydu ama yine de denize açıldı. Hangi hatayı yaptı?|Uyarıya göre önlem almadı|Uyarıyı kendisi yazdı;Balığı denize bıraktı;Teknesini temizledi|Uyarı sistemi haber verir, önlemi bizim almamız gerekir.|wave
    Akıllı ev sistemi olan bir evde hangisi yapılabilir?|Işıkları uzaktan kapatmak|Dışarıdaki yağmuru durdurmak;Günü uzatmak;Mevsimi değiştirmek|Akıllı ev sistemleri günlük işleri kolaylaştırır.|house
    Hangi gelişme işitme güçlüğü olan birinin yaşamını kolaylaştırır?|İşitme cihazı|Buzdolabı;Kamera;Hızlı tren|Bilim, özel gereksinimli bireyler için cihazlar geliştirir.|ear
    Haberde “Yeni ilaç bulundu.” yazıyor. Doğruluğunu anlamak için ne yaparsın?|Haberi güvenilir kaynaktan kontrol ederim|Hemen bütün arkadaşlarıma yayarım;Başlığı büyük yazılmışsa doğru kabul ederim;Hiç okumadan doğru sayarım|Bilimsel bilgi güvenilir kaynaklardan öğrenilir.|newspaper
    Uydular olmasaydı hangisi zorlaşırdı?|Uzak ülkelerle haberleşmek|Parkta bisiklete binmek;Basılı kitap okumak;Evde yemek yapmak|Uydular haberleşme ve gözlem için kullanılır.|satellite
    Hangi cümle bilimsel bir sorudur?|“Bitkiler karanlıkta neden zayıf büyür?”|“Dünyanın en güzel rengi sizce hangisidir?”;“Oyunu bugün kim kazansın?”;“Doğum gününde ne giysem?”|Bilimsel sorunun cevabı gözlem ve deneyle araştırılır.|seedling
    Rüzgâr enerjisini kullanmanın kömüre göre üstünlüğü nedir?|Havayı kirletmemesi|Daha çok duman çıkarması;Bir gün bitmesi;Yalnız evde çalışması|Rüzgâr ve güneş çevre dostu enerji kaynaklarıdır.
    Labirentin son kapısında “Bilim olmasaydı?” yazıyor. Hangi cevap uygundur?|Birçok hastalık tedavi edilemezdi|İnsanların yemek yemesine gerek kalmazdı;Herkes uçabilirdi;Hiç yağmur yağmazdı|Bilimsel çalışmalar yaşamımızı sağlıklı ve kolay yapar.|pill
    Elif deneyinde iki bitkiden birini suladı, birini sulamadı. Neyi öğrenmek istiyor?|Suyun bitkiye etkisini|Saksının rengini ve fiyatını;Bitkinin adını;Günün saatini|İki durumu karşılaştırmak bize kanıt verir.|plantpot
    “Uzaya gönderilen ___ hava durumunu izlememize yardım eder.” Boşluğa hangisi gelir?|uydular|uçaklar;trenler;gemiler|Uydular dünyayı yukarıdan gözlemler.|satellite`), ...dy(`
    -Bilimsel gelişmeler yalnız bilim insanlarının işine yarar.|Sağlık, ulaşım ve tarımdaki gelişmelerden hepimiz yararlanırız.`, 'testtube')],
  'hb3-a6-gozlugun-hikayesi': [...sira(`
    Yara bandı fikrinin doğuşunu sırala.|Küçük yaralar sık sık oluyor > Kolay bir çözüm düşünülüyor > Bant ve gazlı bez birleşiyor > İnsanlar evde kullanıyor|İcatlar çoğu zaman bir ihtiyaçtan doğar.|bandage
    Yapay zekânın kedi resmini tanımasını sırala.|Çok sayıda resim toplanır > Resimler bilgisayara verilir > Bilgisayar örnekleri inceler > Yeni resimdeki kediyi tanır|Yapay zekâ örneklerden öğrenir.|cat
    Fırtına uyarısının balıkçıya ulaşmasını sırala.|Uydu bulutları izler > Uzmanlar verileri inceler > Fırtına uyarısı yayımlanır > Balıkçı limanda kalır|Bilgi toplanır, yorumlanır ve paylaşılır.|satellite
    Bir icat yapmayı sırala.|Bir sorunu fark et > Çözüm fikri düşün > Örneğini yap > Deneyip geliştir|İlk örnek denendikçe daha iyi hâle gelir.|bulb
    Aşının bizi korumasını sırala.|Aşı oluruz > Vücudumuz mikrobu tanır > Mikropla yeniden karşılaşırız > Vücudumuz hemen savunur|Vücudumuz tanıdığı mikroba karşı hazırlıklıdır.|doctor`), ...sec(`
    Sapsız gözlüğün kullanımdaki en büyük zorluğu neydi?|Burundan kolayca düşmesi|Camlarının yazıyı küçültmesi;Pille çalışması;Camının olmaması|Sap eklenince gözlük kulaklara tutunabildi.|glasses
    Gözlüğe kurdele, sonra sap eklenmesi neyi gösterir?|İcatların zamanla geliştiğini|İcatların hiç değişmediğini;Gözlüğün artık kullanılmadığını;Kurdelenin göz için ilaç olduğunu|İhtiyaçlar, icatların yeni biçimler almasını sağlar.|glasses
    Kuvars taşı eskiden okumakta zorlananlara nasıl yardım ediyordu?|Yazıyı büyük gösteriyordu|Yazıyı sesli okuyordu;Yazıyı siliyordu;Yazıları renkli gösteriyordu|Bugün aynı işi büyüteç ve gözlük camı yapar.|gem
    Tarih şeridi hazırlıyorsun. Gözlüğün hangi hâli en sona yazılır?|Bugünkü saplı gözlük|Kuvars taşı;Sapsız gözlük;Kurdeleli gözlük|Tarih şeridi eskiden yeniye doğru ilerler.|clock
    Gazete haberinde “Göbeklitepe’de yeni bir taş bulundu.” yazıyor. “Nerede?” sorusunun cevabı hangisidir?|Göbeklitepe’de|Yeni bir taş;Bulundu;Gazete haberi|“Nerede?” sorusu olayın yerini sorar.|newspaper
    “Öğrenciler dün müzede eski gözlükleri inceledi.” haberinde “Kim?” sorusunun cevabı hangisidir?|Öğrenciler|Dün;Müzede;Eski gözlükleri|“Kim?” sorusu işi yapanı bulmamızı sağlar.|classical
    Bir icat için hangisi en iyi başlangıçtır?|Günlük hayattaki bir sorunu görmek|Hiç soru sormamak;Başkasının icadını kendininmiş gibi anlatmak;Çözüm aramaktan kaçmak|Sorunu fark eden kişi çözüm düşünmeye başlar.|thinking
    İnsanlar gözlüksüz yaşasaydı kimler okumakta zorlanırdı?|Yakını iyi göremeyenler|Yalnız çok koşanlar;Yalnız yüzme bilenler;Yalnız kışı sevenler|Gözlük, görme güçlüğü olanların net görmesini sağlar.|book
    Yara bandını bulan kişi topluma nasıl katkı sağladı?|Küçük yaraların bakımını kolaylaştırdı|Mutfakları kapattı;Herkese yemek pişirdi;Bütün yaraların hiç oluşmamasını sağladı|Basit bir fikir bile pek çok insana yarar sağlayabilir.|bandage
    “Bir icat, bir ___ karşılamak için ortaya çıkar.” Boşluğa hangisi gelir?|ihtiyacı|tatili;oyuncağı;mevsimi|İnsanlar ihtiyaçlarına çözüm ararken icat yapar.
    Çizgi romanında gözlüğün geçmişini anlatıyorsun. Hangi kareden başlarsın?|Taşla yazı büyüten bir insan|Bilgisayar kullanan gözlüklü çocuk;Gözlük mağazası;Saplı gözlük takan dede|Olayı en eski hâlinden başlatırız.|crayon`), ...dy(`
    +Eski bir buluş geliştirilerek bugünkü hâlini alabilir.|Gözlük de zamanla değişerek bugünkü biçimine ulaştı.
    -Bütün icatlar bir günde, hiç denemeden yapılmıştır.|İcatlar denemeler ve düzeltmelerle gelişir.`, 'glasses')],
  'hb3-a6-teknoloji-bilgisi': [...sec(`
    Hiç bilmediği bir şehirde yolunu arayan sürücüye hangisi yardım eder?|Navigasyon|Tomografi;Buzdolabı;Akıllı tahta|Navigasyon gidilecek yolu gösterir.|map
    Kitaptaki karekodu okutunca ne olur?|Ek bilgi ya da videoya ulaşırız|Kitabın sayfaları çoğalır;Kitap kendiliğinden kapanır;Yazılar silinir|Karekod bizi ilgili içeriğe götürür.|phone
    Doktor kemiği ağrıyan hastanın vücudunun içini görmek istiyor. Hangi teknolojiden yararlanır?|Tomografi|Navigasyon;E-posta;Hoparlör|Görüntüleme cihazları doğru teşhise yardım eder.|hospital
    Aysel ailesiyle sofrada otururken herkes telefonuna bakıyor. Teknolojinin hangi olumsuz etkisi görülüyor?|Yüz yüze iletişimin azalması|Uzaktaki akrabalarla görüşebilme;Bilgiye çabuk ulaşma;Yemeğin çabuk pişmesi|Birlikteyken telefonları bırakıp konuşmak bağımızı güçlendirir.|phone
    Uzak bir şehirdeki kuzeninin yüzünü görerek konuşmak istiyorsun. Hangisini kullanırsın?|Görüntülü arama|Mektup;Radyo;Gazete|Görüntülü aramada hem ses hem görüntü iletilir.|phone
    Hızlı trenin eski trenlere göre yararı nedir?|Yolculuğu kısaltması|Daha yavaş gitmesi;Kömür dumanı çıkarması;Daha çok sallanması|Ulaşım teknolojisi zamandan kazandırır.|train
    Boran tableti “araştırma yapacağım” diye açtı, iki saat oyun oynadı. Neye dikkat etmeliydi?|Kullanım amacına ve süresine|Tabletin rengine ve boyuna;Oturduğu koltuğun yerine;Odanın büyüklüğüne|Amacımızı ve süremizi belirlersek zaman kaybetmeyiz.|hourglass
    Aynı anda milyonlarca kişiye haber ulaştıran araç hangisidir?|Televizyon|Mektup;Fısıltı;Kartpostal|Televizyon bir kitle iletişim aracıdır.|television
    “Çevrim içi yazdıklarımız silinse de iz bırakabilir, bu yüzden ___ oluruz.” Boşluğa hangisi gelir?|dikkatli|aceleci;umursamaz;şakacı|Dijital ayak izimiz uzun süre kalabilir.|laptop`), ...dy(`
    +Teknolojik ürünler ihtiyaçlarımıza göre zamanla değişir.|Eskiden yalnız konuşulan telefonlarla bugün fotoğraf da çekiyoruz.
    -Akıllı tahta varken derste öğretmenimizi dinlememize gerek yoktur.|Teknoloji öğrenmeye yardım eder, öğretmenimizin yerini tutmaz.`, 'laptop')],
  'hb3-a6-sanat-dali': [...sec(`
    Sahnede kostüm giyip rol yapan sanatçı hangi sanat dalındadır?|Tiyatro|Mimarlık;Ressamlık;Heykeltıraşlık|Oyuncular bir karakteri sahnede canlandırır.|theater
    Parktaki duvara küçük renkli taşlar dizilerek resim yapılmış. Bu sanat eserinin adı nedir?|Mozaik|Türkü;Hikâye;Opera|Mozaik, küçük parçaların yan yana dizilmesiyle yapılır.|palette
    Meydandaki heykeli yapan sanatçıya ne denir?|Heykeltıraş|Ozan;Yazar;Oyuncu|Heykeltıraş taş, kil ya da metale biçim verir.
    Taner bağlamasını, Oya romanını, Ece fırçasını hazırladı. Hangisi müzikle ilgilenir?|Taner|Oya;Ece|Bağlama, halk müziğinde kullanılan bir çalgıdır.|music
    Bir film çekilirken sinema oyuncusu, müzisyen ve yazar birlikte çalışır. Bu ne gösterir?|Sanat dalları birbirini destekler|Sanat tek kişiyle yapılır;Filmde yalnız oyuncuların emeği vardır;Yazarlar sinemayı sevmez|Filmde hikâye, oyunculuk ve müzik birleşir.|theater
    Mimar ile ressamın ortak yanı hangisidir?|Çizimden yararlanmaları|Sahnede şarkı söylemeleri;Hikâye anlatmaları;Rol yapmaları|Mimar yapısını, ressam tablosunu önce çizerek düşünür.|crayon
    Yıllar önceki bir türküyü bugün de söyleyebiliyoruz. Bu, sanatın hangi yararını gösterir?|Kültürümüzü gelecek nesillere taşımasını|Çalgıların daha ucuza satılmasını;Bütün şarkıların aynı olmasını;İnsanların eski şarkıları zamanla unutmasını|Türküler, geçmişten bugüne gelen kültür varlıklarımızdır.|music`), ...dy(`
    +Sanat, duygularımızı anlatmamıza yardım eder.|Resim, şarkı ya da şiirle duygumuzu ifade edebiliriz.
    -Sanatçı olmak için yalnızca resim yapmak gerekir.|Müzik, tiyatro, edebiyat ve mimari de sanat dallarıdır.`, 'palette')],
  'hb3-a6-ben-kimim': [...sec(`
    Müzede “Mona Lisa” tablosunun önündesin. Bu tabloyu kim yaptı?|Leonardo da Vinci|Vincent van Gogh;Mimar Vedat Tek;Barış Manço|Mona Lisa, Leonardo da Vinci’nin en ünlü eseridir.|framed
    “Yıldızlı Gece” tablosundaki kıvrımlı gökyüzü hangi ressamın elinden çıktı?|Vincent van Gogh|Leonardo da Vinci;Muzaffer Sarısözen;Ömer Seyfettin|Van Gogh hareketli desenler ve parlak renkler kullandı.|star
    “Yurttan Sesler” korosunun kurucusu kimdir?|Muzaffer Sarısözen|Barış Manço;Afife Jale;Neşet Ertaş|Koro, halk türkülerimizi geniş kitlelere duyurdu.|microphone
    “7’den 77’ye” adlı televizyon programını hangi sanatçı hazırladı?|Barış Manço|Neşet Ertaş;Mimar Vedat Tek;Van Gogh|Programın adı, her yaştan insana seslendiğini anlatır.|television
    Bugünkü Cumhuriyet Müzesi binasının mimarı hangi özelliğiyle tanınır?|Yapılarında Türk süslemeleri kullanmasıyla|Halk türkülerini bağlamayla yorumlamasıyla;Kısa hikâyeler yazmasıyla;Televizyon programı yapmasıyla|Mimar Vedat Tek, yapılarında kültürümüzün izlerini kullandı.|construction
    Afife Jale’nin yaşamından hangi değeri örnek alabiliriz?|Cesaret|Savurganlık;Sabırsızlık;İlgisizlik|Zorluklara rağmen sevdiği işten vazgeçmedi.|theater
    Ömer Seyfettin’in hikâyelerini çocuklar neden kolay okur?|Sade bir Türkçeyle yazdığı için|Hiç sözcük kullanmadığı için;Yalnız resim çizdiği için;Yabancı dilde yazdığı için|Sade dil, herkesin anlamasını sağlar.|books
    Neşet Ertaş’ın türküleri konserlerle tanıtması neyi sağladı?|Türkülerin unutulmamasını|Bağlamanın yasaklanmasını;Türkülerin gizlenmesini;Konserlerin bitmesini|Sanatçılar kültürümüzü yaşatır.|music
    Hangi eşleştirme yanlıştır?|Van Gogh: türkü|Barış Manço: müzik;Afife Jale: tiyatro;Ömer Seyfettin: hikâye|Van Gogh türküleriyle değil, tablolarıyla tanınır.
    Hem resim yapan hem heykel ve icatlarla uğraşan sanatçı bize ne öğretir?|İnsan birçok alanla ilgilenebilir|İnsan yalnız bir alanda çalışmalıdır;Bilim ile sanat düşmandır;Resim yapmak gereksizdir|Leonardo da Vinci sanat ile bilimi birlikte yürüttü.|palette
    Halk türkülerini derlemek ne demektir?|Halktan dinleyip kayda geçirmek|Türküleri yabancı dile çevirmek;Türküleri yarıştırmak;Türküleri satmak|Derlenen türküler kaybolmadan bugüne ulaşır.|notebook`), ...dy(`
    +Barış Manço şarkılarında sevgi ve dostluktan söz etti.|Şarkılarıyla barış ve dostluk mesajları verdi.
    -Mimar Vedat Tek tanınmış bir tiyatro oyuncusudur.|Vedat Tek bir mimardır, yapılar tasarlamıştır.`, 'star')],
  'hb3-a6-poster': [...sira(`
    Sınıfta sanat sergisi açmayı sırala.|Eserleri topla > Eserlere etiket yaz > Panoya yerleştir > Sergiyi konuklara gezdir|Etiket, eserin adını ve yapanı gösterir.|framed
    Bir şarkı tanıtımı hazırlamayı sırala.|Tanıtacağın şarkıyı seç > Şarkıyı dikkatle dinle > Dinleyince düşündüklerini yaz > Yazdıklarını sınıfta anlat|Önce eseri tanır, sonra anlatırız.|music
    Mozaik çalışması yapmayı sırala.|Resmini çiz > Renkli parçalar kes > Parçaları yapıştır > Kurumasını bekle|Çizim, parçaların nereye geleceğini gösterir.|scissors
    Sanatçıyla görüşme yapmayı sırala.|Görüşeceğin sanatçıyı seç > Ondan randevu al > Görüşmede sorularını sor > Teşekkür edip ayrıl|Görüşmeye hazırlıklı gitmek saygı göstergesidir.|microphone
    Posterini sunmayı sırala.|Arkadaşlarını selamla > Sanatçıyı tanıt > Eserlerini anlat > Soruları yanıtla|Sunum selamlaşmayla başlar, sorularla biter.|speaker`), ...oku('Toprak’ın Posteri|palette|Toprak, posterine “Rengin Ustası: Van Gogh” yazdı. Kitaplıktan bir sanat ansiklopedisi buldu. Ressamın parlak renklerini anlattı ve “Yıldızlı Gece”ye benzeyen bir resim çizdi. Bir yorumda ressamın aynı zamanda şarkıcı olduğunu okudu. Bu bilgiyi ansiklopedide bulamayınca posterine yazmadı.', `
    Toprak şarkıcılık bilgisini posterine neden yazmadı?|Doğrulayamadığı için|Posterde yer kalmadığı için;Şarkıları sevmediği için;Kalemi bittiği için|Doğruluğundan emin olmadığımız bilgiyi kullanmayız.
    Posterin başlığı hangi özelliği öne çıkarıyor?|Ressamın renkleri kullanışını|Ressamın doğduğu yeri ve yaşını;Ressamın evini;Ressamın şarkılarını|Başlık, posterin ana düşüncesini kısaca anlatır.
    Toprak’ın güvendiği kaynak hangisidir?|Sanat ansiklopedisi|Bulduğu yorum;Kendi tahmini;Bir reklam|Ansiklopediler uzmanlar tarafından hazırlanır.`), ...sec(`
    Bir sanatçı posterinde hangi bilgi gereksizdir?|Posteri hazırlarken ne yediğin|Sanatçının en tanınmış eserleri;Sanatçının katkıları;Sanatçının adı|Posterde yalnız konuyla ilgili bilgiler bulunur.|framed
    Poster uzaktan okunmuyor. Hangi düzeltme işe yarar?|Başlığı büyük ve kalın yazmak|Yazıları küçültmek;Posteri ters asmak;Bütün boşlukları yazıyla doldurmak|Büyük başlık dikkat çeker, kolay okunur.|abc
    Posterin altına kaynakları yazmak neyi gösterir?|Bilgileri nereden aldığımızı|Posteri kimin satacağını;Kaç kalem kullandığımızı;Hangi gün doğduğumuzu|Kaynak göstermek emeğe saygıdır.|books
    Arkadaşının posterini incelerken hangi söz yapıcıdır?|“Renklerin güzel, eser adı da ekleyebilirsin.”|“Benimki seninkinden çok daha güzel.”;“Bunu hiç beğenmedim, hepsini baştan yapmalısın.”;“Neden uğraştın ki, kimse bakmaz.”|Yapıcı söz hem güzel yanı hem öneriyi söyler.|friends
    Okul duvarındaki resmi yapan sanatçıya nasıl değer verdiğimizi gösteririz?|Resmi korur, emeğine teşekkür ederiz|Resmin üstüne büyük harflerle adımızı yazarız;Resmi kazıyıp sileriz;Önüne eşya yığarız|Sanat eserini korumak, sanatçının emeğine saygıdır.|paint
    Sanatçılarımızın yurt dışında sergi açması ülkemize ne kazandırır?|Kültürümüz tanınır|Eserlerimiz kaybolur;Müzelerimiz kapanır;Dilimiz değişir|Sanatçılar eserleriyle ülkemizi temsil eder.|globe
    “Posterde yazıyı destekleyen bir ___ kullanırız.” Boşluğa hangisi gelir?|görsel|oyuncak;yiyecek;şifre|Görsel, konunun daha kolay anlaşılmasını sağlar.|camera
    Posteri iki kişi hazırlayacak. Hangi paylaşım uygundur?|Biri araştırır, biri yazar, ikisi kontrol eder|Biri bütün işi yapar, öteki yalnızca adını yazar;İkisi de aynı cümleyi yazar;İkisi de işi ötekinden bekler|İş bölümü yapılınca iki kişi de katkı sağlar.|handshake`), ...dy(`
    -Posterde sanatçının eserlerinden söz etmeye gerek yoktur.|Sanatçıyı en iyi eserleri tanıtır.
    +Mahallemizdeki bir heykeli de poster konusu yapabiliriz.|Sanat yalnız müzede değil, çevremizde de vardır.`, 'framed')],
}
