/** 3. SINIF FEN · 8. ünite (Canlıların Yaşam Alanlarına Yolculuk) ek soruları — FB.3.8.1–3; ekosistem, besin zinciri ve tür adları yoktur */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN3U8: Record<string, Gen[]> = {
  'fen3-u8-kim-nerede': sec(`
    Çınar, sincap ve menekşe aynı yerde yaşıyor. Burası neresi olabilir?|Orman|Çöl;Deniz;Göl|Ormanda ağaçlar, çiçekler ve hayvanlar bir arada yaşar.|squirrel
    Aynı listede bir yanlış var: “Deniz: istavrit, kalkan, ceylan, yosun.” Yanlış olan hangisi?|Ceylan|İstavrit;Kalkan;Yosun|Ceylan karada, ağaçlık alanlarda yaşar.|wave
    Sazan balığı bir gün ormandaki ağaca bırakılsa ne olur?|Suda olmadığı için yaşayamaz|Ağaca yuva yapar;Yaprak yiyerek orada büyümeye başlar;Uçmayı öğrenir|Balıklar yalnız suda solunum yapabilir.|fish2
    Deve çölde yaşamaya nasıl uygundur?|Uzun süre susuz kalabilir|Çok iyi yüzer;Çok yüksek ağaçlara tırmanır;Buzda kayar|Çölde su çok azdır. Deve susuzluğa dayanıklıdır.|desert
    Hangi canlı hem gölde yüzebilir hem kıyıda gezebilir?|Kurbağa|Alabalık;Nilüfer;Sincap|Kurbağa suda da karada da yaşayabilir.
    Yaprakların suyun üstünde, köklerin suyun dibinde. Sen hangi canlısın?|Nilüfer|Kaktüs;Meşe;Papatya|Nilüfer gölde yaşayan bir bitkidir.|water2
    Kabuklu, kıskaçlı bir canlı kumsaldan denize yürüdü. Bu canlı hangisidir?|Yengeç|Ahtapot;Akrep;Kaplumbağa|Yengeç deniz kıyısında ve denizde yaşar.
    Kaktüsü çok yağmurlu ve gölgeli bir ormana diksek ne olabilir?|Fazla su ona zarar verir|Suya hiç ihtiyaç duymaz;Bir haftada ağaç olur;Dikenleri çiçeğe dönüşür|Kaktüs bol güneşli ve az yağışlı yere uygundur.|cactus`),

  'fen3-u8-alan-karti': [...sec(`
    Kartta “Su çok az, gündüz kavurucu sıcak” yazıyor. Kartın resminde ne olabilir?|Kum tepeleri|Nilüferli su;Gölgeli ağaçlar;Dalgalı mavi sular|Bu özellikler çölü anlatır, çöl kumla kaplıdır.
    Deniz kartına hangi bilgi yazılırsa yanlış olur?|Suyu tatlıdır|Çok derindir;Bazen dalgalıdır;Birçok balık yaşar|Deniz suyu tuzludur. Göllerin çoğunun suyu tatlıdır.|wave
    Göl ile denizi ayırmak için hangi iki özelliğe bakarsın?|Suyun tadı ve çevresindeki kara|Suyun rengi ve kuşların sesi;Balıkların boyu ve adı;Kumun sayısı ve kokusu|Deniz tuzludur. Göl, her yanından karayla çevrilidir.
    Ormanda gölge çok, çölde ise azdır. Bunun nedeni nedir?|Ormanda çok ağaç bulunur|Ormanda güneş hiç doğmaz;Çölde bulut çoktur;Çölde gece olmaz|Ağaçların dalları güneşi keser, altı gölge olur.|evergreen
    Her karta “Canlılar”, “Özellikler” ve … bölümü eklenecek. Hangisi en uygundur?|Yaşam alanının adı|Kartın fiyatı;Kartı taşıyan çanta;Haftanın filmi|Kart, hangi yaşam alanını anlattığını göstermelidir.|memo
    Bir ağacın gövdesi de küçük bir yaşam alanıdır. Orada kimi görebiliriz?|Karınca ve örümcek|Balina ve hamsi;Deve ve akrep;Ahtapot ve yengeç|Küçük canlılar ağaç kabuğunda beslenir ve saklanır.|wood
    Boşluğu doldur: “Ormanlar genellikle … alan, ağaçlık yerlerdir.”|yağış|tuz;kum;beton|Bol yağış, ağaçların büyümesine yardım eder.`), ...dy(`
    +Çöl gündüz çok sıcakken gece serin olabilir.|Çölde gece ile gündüz sıcaklığı çok farklıdır.`)],

  'fen3-u8-yasam-alani': [...sec(`
    Kutup ayısının beyaz tüylerinin altında siyah bir deri vardır. Bu ona nasıl yardım eder?|Güneşin ısısını daha iyi alır|Karda avından daha iyi saklanır;Daha hızlı koşar;Suyu tatlı yapar|Koyu renk güneş ışığını daha iyi tutar, soğukta işe yarar.|bear
    Küçük bir yaşam alanını gözlemek için hangi araçlar gerekir?|Büyüteç ve not defteri|Ütü ve çekiç;Tencere ve kaşık;Kumanda ve pil|Büyüteçle bakar, gördüklerimizi yazarız.|magnifier
    Göldeki su kuruyunca kurbağalar neden başka yere gider?|Yaşam alanları uygun olmaz|Suyun sesini özlerler;Göl gereğinden çok kalabalıklaşır;Yeni oyun ararlar|Canlılar su ve besin bulabildikleri yerde yaşar.|frog
    Derin denizlere güneş ışığı ulaşmaz. Oradaki bazı canlılar ne yapar?|Kendi ışığını üretir|Lamba yakar;Kıyıda yaşar;Hiç yemek yemez|Bazı derin deniz canlıları ışık saçabilir.|octopus
    Bir karınca kendi ağırlığının 50 katını taşıyabiliyor. Kendisi kadar ağır kırıntılardan en çok kaç tanesini birden kaldırabilir?|50|5;15;500|Her kırıntı bir karınca ağırlığında olduğu için 50 tane eder.|ant
    Aynı yaşam alanında farklı canlılar neden birlikte yaşayabilir?|Orası hepsine uygun olduğu için|Birbirlerine benzedikleri için;Hepsi aynı yiyeceği yediği için;Aynı renkte oldukları için|Aynı ormanda sincap fındık, kurbağa böcek yer.
    Evimiz de bizim yaşam alanımızdır. Bir evi yaşam alanı yapan nedir?|Barınma ve güven sağlaması|Duvarının renkli olması;Kapısının yüksek olması;Sokağının çok kalabalık olması|Yaşam alanında barınır, besleniriz ve güvende oluruz.|house
    Büyüteçle taşın altına bakan Tuna taşı kaldırdı. Gözlem bitince ne yapmalı?|Taşı yavaşça yerine koymalı|Taşı eve götürmeli;Taşı canlıların üstüne atmalı;Taşı boyamalı|Taşın altındaki canlıların evi orasıdır.|rock
    Sıcak bir öğle vakti sincap gölgede dinlenir. Bundan ne anlarız?|Yaşam alanı ihtiyaçlarını karşılar|Sincap bugüne kadar güneşi hiç görmemiştir;Gölge sincabı büyütür;Sincap ağaçları sevmez|Orman sincaba besin, su ve gölge verir.|squirrel
    Bir çocuk çöldeki kertenkeleyi buzlu dağa taşımak istiyor. Ona ne dersin?|Kertenkele orada yaşayamaz|Kertenkele orada daha mutlu olur;Kertenkele buzla beslenir;Kertenkele hemen ayı olur|Her canlı kendi özelliklerine uygun yerde yaşar.|lizard
    Boşluğu doldur: “Yaşam alanı canlıya besin, su ve … sağlar.”|barınak|oyuncak;telefon;kitap|Barınak, canlının güvende dinlendiği yerdir.`), ...sira(`
    Bir yaşam alanını araştırmayı sırala.|Yeri belirle > Canlıları sessizce gözle > Gördüklerini tabloya yaz > Sonucu sınıfta paylaş|Önce yer seçilir, sonra gözlem yapılıp kaydedilir.`), ...dy(`
    -Bir balığın akvaryumu, onun doğal yaşam alanıdır.|Balık doğada denizde ya da gölde yaşar. Akvaryumu insanlar yapar.
    +Çevremizdeki park da birçok canlının yaşam alanıdır.|Parkta kuşlar, böcekler ve ağaçlar yaşar.`)],

  'fen3-u8-hangisi-cesitli': [...sec(`
    A parkı: 30 serçe. B parkı: 2 serçe, 1 kedi, 3 karınca, 1 çam. Hangisi daha çeşitli?|B parkı|A parkı;İkisi eşit;Bilinemez|B parkında dört farklı canlı var, A parkında yalnız bir.|bird
    Tabloda “yengeç 3, midye 5, balık 7” yazıyor. Kaç farklı canlı vardır?|3|15;7;5|Yengeç, midye ve balık olmak üzere üç farklı canlı var.|crab
    Gölette 9 kurbağa, 2 ördek, 6 balık sayıldı. Farklı canlı sayısı için hangisine bakarız?|Kaç ayrı canlı adı olduğuna|En büyük sayının kaç olduğuna;Bütün sayıların toplamına;En küçük canlının boyuna|Kurbağa, ördek ve balık: üç ad, üç farklı canlı demektir.|chart
    Millî parka girerken hangisi kurallara uygundur?|Yürüyüş yolundan ayrılmamak|Çiçek toplamak;Yavru hayvan almak;Ağaç dalı kırmak|Millî parkta canlılar koruma altındadır.|evergreen
    Uludağ’da 46 farklı kelebek, 11 farklı bombus arısı görülmüş. Toplam kaç farklı böcek eder?|57|35;46;47|46 ile 11 toplanınca 57 eder.|butterfly
    Hangi canlı Uludağ’da yaşamaz?|Deniz yıldızı|Tilki;Sincap;Kirpi|Deniz yıldızı denizde yaşar, Uludağ ise bir dağdır.|fox
    Canlı sayarken onları ürkütmemek neden önemlidir?|Kaçarlarsa doğru sayamayız|Kaçarlarsa renkleri değişir;Ürkünce daha çok olurlar;Ürkünce isimleri değişir|Sessiz olmak hem canlılara hem doğru gözleme yarar.
    Bahçemizde yalnız gül var. Canlı çeşitliliğini artırmak için ne yaparız?|Bahçeye lale dikeriz|Bir gül daha dikeriz;Bahçeye taş koyarız;Bahçeye çit çekeriz|Farklı bir canlı geldiğinde çeşitlilik artar, aynı canlı eklenince artmaz.|tulip
    Göl kıyısında 6 ördek, 1 kaplumbağa, 4 nilüfer var. Kaplumbağa gidince farklı canlı sayısı kaça düşer?|2|3;10;1|Ördek ve nilüfer kalır. İki farklı canlı vardır.|duck
    Uludağ’da binden fazla farklı bitki yetişir. Bu bilgi bize neyi gösterir?|Bitki çeşitliliği çok fazladır|Bütün bitkiler aynıdır;Orada bitkiden başka canlı yoktur;Bitkiler çok kısadır|Farklı bitki sayısı fazla olunca çeşitlilik de zengin olur.
    Bir bölge millî park yapılınca hangisi beklenir?|Canlıların korunması|Ağaçların kesilmesi;Canlıların taşınması;Yeni fabrikalar kurulması|Millî parklar doğayı korumak için ayrılır.
    Boşluğu doldur: “Farklı canlıların bir arada bulunması o yerin canlı … gösterir.”|çeşitliliğini|sıcaklığını;yaşını;büyüklüğünü|Canlı çeşitliliği farklı canlı sayısıyla anlatılır.`), ...sira(`
    Canlı çeşitliliğini ölçmeyi sırala.|Bir yaşam alanı seç > Canlıları uzaktan gözle > Her canlıyı tabloya yaz > Farklı canlıları say|Sayı değil, farklı canlı adları çeşitliliği gösterir.
    Farklı canlı sayısı azdan çoğa olacak şekilde sırala.|Çimenlik: 2 farklı canlı > Bahçe: 5 farklı canlı > Göl: 9 farklı canlı > Orman: 14 farklı canlı|2, 5, 9, 14 küçükten büyüğe doğru gider.`)],

  'fen3-u8-cesitlilik-dogru-mu': [...sec(`
    Çeşitlilik için hangi arkadaş doğru söylüyor?|Lara: Farklı canlıları sayarım.|Eren: En çok olanı sayarım.;Naz: En büyüğünü sayarım.;Batu: Yalnız kuşları sayarım.|Çeşitlilik, farklı canlıların sayısıyla ölçülür.
    “Böcekler küçük olduğu için çeşitliliğe sayılmaz.” Doğrusu ne?|Her farklı canlı sayılır|Yalnız büyükler sayılır;Yalnız kuşlar sayılır;Böcekler canlı değildir|Boyu ne olursa olsun her canlı çeşitliliğin parçasıdır.|ladybug
    Hangisi canlı çeşitliliğini azaltır?|Çalıları ve çiçekleri sökmek|Bahçeye birbirinden farklı fidanlar dikmek;Göleti temiz tutmak;Kuşlara yuva asmak|Sökülen bitkilerle birlikte onlarda yaşayan canlılar da gider.
    Kış geldi, bahçede kuş göremedik. Bundan ne anlamalıyız?|Bazı kuşlar başka yere göçmüş olabilir|Kuşlar bütün dünyada bitmiştir;Bahçe artık yaşam alanı değildir;Kuşlar taşa dönüşmüştür|Bazı kuşlar kışın sıcak yerlere gider, baharda döner.|bird2
    Bir ormanda ağaçkakan, meşe, karaca, menekşe, mantar var. Kaç farklı canlı var?|5|4;3;6|Mantar da bir canlıdır. Listede beş farklı canlı vardır.|mushroom
    Uludağ’da görülen sayısı azalmış bir kuşu korumak için ne yapılabilir?|Yuvalarına yaklaşmamak|Yumurtalarını toplamak;Yuvasını taşımak;Onu kafese koymak|Yuvası rahat bırakılan kuş yavrularını büyütebilir.
    Gözlem günlüğünde “Hava çok güzeldi, 4 farklı kuş gördüm.” yazıyor. Çeşitlilik bilgisi hangisi?|4 farklı kuş|Hava çok güzeldi;Gözlem günlüğü;Günün tarihi|Farklı canlıların sayısı, çeşitlilik hakkında bilgi verir.
    Hangi cümle öğrenme günlüğünde yer almaz?|Kapağımı çok pahalıya aldım|Bugün üç farklı canlı gördüm;Merak ettiğim şey kirpiydi;En çok kelebeği sevdim|Günlükte gözlem, soru ve öğrendiklerimiz yazılır.|notebook
    Boşluğu doldur: “Ormanda karaca, tilki ve kuş varsa bu … fazla olduğunu gösterir.”|çeşitliliğin|sıcaklığın;gürültünün;yağmurun|Farklı canlılar, çeşitliliğin göstergesidir.
    Bahçede 8 karınca, 8 arı, 8 kelebek var. Hangi sayı çeşitliliği anlatır?|3|24;8;16|Karınca, arı ve kelebek olmak üzere üç farklı canlı var.|bee
    Farklı bitkilerin yetiştiği çayırda neden farklı böcekler de görülür?|Her böcek kendine besin bulur|Böcekler zamanla bitkiye dönüşür;Bitkiler böcekleri boyar;Çayırda hiç yağmur yağmaz|Bitki çeşidi arttıkça farklı canlılar beslenecek ve barınacak yer bulur.|ladybug
    Kır çiçekleriyle dolu bir arsa betonla kaplandı. Çeşitlilik nasıl değişir?|Azalır|Artar;Aynı kalır;Önce artar, sonra aynı kalır|Beton üstünde bitki yetişmez, orada az sayıda canlı yaşayabilir.`), ...dy(`
    -Millî parkta çiçekleri toplayıp eve götürebiliriz.|Millî parkta canlılar korunur, çiçekler yerinde bırakılır.
    +Bir taşın altında bile birden çok farklı canlı bulunabilir.|Solucan, karınca ve kırkayak aynı taşın altında olabilir.`)],

  'fen3-u8-agac-kesilince': [...sira(`
    Tek bir ağaç kesilince olanları sırala.|Ağaç kesilir > Dallardaki yuva yıkılır > Kuşlar yuvasız kalır > Kuşlar başka orman arar|Bir değişiklik, başka değişikliklere yol açar.|wood
    Yangından sonraki yeşermeyi sırala.|Yanmış alan temizlenir > Yeni fidanlar dikilir > Fidanlar düzenli sulanır > Orman gölgesi geri gelir|Ormanın iyileşmesi uzun yıllar alabilir.
    Ormanı koruma projesini sırala.|Sorunu belirle > Bilgi topla > Çözüm önerisi hazırla > Fidan dikmeye başla|Önce sorunu anlar, sonra çözüm için çalışırız.
    Bir fidanın ağaç olmasını sırala.|Çukur kazılır > Fidan yerleştirilir > Toprakla kapatılır > Düzenli sulanır > Yıllar sonra ağaç olur|Bir ağacın büyümesi yıllar sürer.|tree`), ...sec(`
    Ağaçların gölgesinde yetişen bir bitki, ağaçlar kesilince neden kurur?|Güneşte korumasız kalır|Kuşlar onu yemez;Toprağı eskisinden çok sever;Ağaca dönüşür|Bazı bitkiler gölge ister. Gölge gidince zarar görür.|leaf
    Bir ağacın yapraklarıyla beslenen böcekler, ağaç kesilince ne arar?|Yeni bir besin|Yeni bir oyuncak;Yeni bir kabuk;Yeni bir deniz|Besini kalmayan canlı yaşayacağı başka yer arar.|bug
    Kesilen ağaçların yerine binalar yapılmış. Sincaplar için hangi sorun çıkar?|Besin ve yuva bulamazlar|Daha çok fındık bulurlar;Daha kolay saklanırlar;Yeni ağaçlara tırmanırlar|Fındık ve kovuk ağaçlarda bulunur.|squirrel
    Hangisi ağacın kesilmesiyle ilgili değildir?|Yazıcı kâğıdının boyutu|Kuşun yuvasız kalması;Gölgenin azalması;Böceklerin besinsiz kalması|Kâğıdın boyutu ormandaki değişimin sonucu değildir.
    İki ormandan birinin ağaçları kesildi, öbürü korundu. Canlı çeşitliliği nerede daha fazladır?|Korunan ormanda|Ağaçları kesilen ormanda;İkisinde de eşittir;İkisinde de canlı yoktur|Korunan ormanda canlılar besin, su ve barınak bulur.|evergreen
    Ormanı koruyan hangi davranış yangını önler?|Piknik ateşi yakmamak|Ateşi söndürmeden gitmek;Cam şişeyi bırakmak;Kibriti atmak|Yangın hem ağaçları hem canlıları yok eder.|fire
    Kesilen bir ağacın yerine beş fidan dikildi. Hemen eski orman gibi olur mu?|Hayır, fidanların büyümesi yıllar alır|Evet, fidanlar ertesi gün kocaman ağaç olur;Evet, fidanlar kendi yürür;Hayır, fidanlar ağaç olamaz|Yeni fidan zamanla büyür, bu yüzden var olan ağaçları korumalıyız.|seedling
    Orman küçülünce ayılar köylere inmeye başladı. Bunun nedeni ne olabilir?|Ormanda yeterli besin kalmaması|Ayıların köyde yuva yapması;Köyün ormandan uzak olması;Ayıların kış uykusunu çok sevmesi|Yaşam alanı daralan hayvan, yiyeceği başka yerde arar.|bear
    Bir yılda 40 fidan dikildi, 8’i kurudu. Kaç fidan yaşadı?|32|48;38;28|40’tan 8 çıkarılınca 32 kalır.|seedling
    Boşluğu doldur: “Ağaçlar kesilirse orada yaşayan … çeşitliliği de azalır.”|canlı|taş;bulut;yağmur|Orman, birçok canlının ortak evidir.|tree
    Eski dergileri geri dönüşüme vermek ormanla nasıl ilgilidir?|Kâğıt için daha az ağaç kesilir|Orman daha gürültülü olur;Dergiler ağaca dönüşür;Orman küçülür|Kâğıt ağaçtan yapılır. Eski kâğıt kullanılırsa ağaçlar korunur.|recycle`), ...dy(`
    -Ağaçlar kesilince yalnız kesilen ağaç etkilenir.|Kuşlar, böcekler ve gölgedeki bitkiler de zarar görür.
    +Yaşlı bir ağaç, birçok canlıya aynı anda ev olabilir.|Kovuğunda sincap, dalında kuş, kabuğunda böcek yaşar.
    -Diktiğimiz fidanı bir daha sulamaya gerek yoktur.|Genç fidanlar tutununcaya kadar bakım ister.`)],

  'fen3-u8-yasam-alanini-koru': [...sec(`
    Ormanda kamp yapan bir aile çadırını toplarken ne yapmalı?|Bütün çöplerini yanına almalı|Boş şişeleri çalıların içine saklamalı;Ateşi yanık bırakmalı;Atıkları göle atmalı|Geldiğimiz gibi temiz bırakırsak canlılar zarar görmez.|camping
    Tarım alanını korumak için hangi karar daha doğrudur?|Tarlaya bina yapmamak|Tarlaya otopark yapmak;Tarlaya çöp dökmek;Tarlayı betonlamak|Tarım toprağı korunursa besin yetişmeye devam eder.|tractor
    Yeni kurulan bir mahallede canlıları korumak için ne yapılabilir?|Evleri ağaçları kesmeden yapmak|Bütün ağaçları kesmek;Dereyi betonla örtmek;Kuşların yuvasını kaldırmak|Şehir planlanırken yeşil alanlar korunabilir.|houses
    Derenin yanında oynayan arkadaşların kurbağalara taş atıyor. Ne yaparsın?|Onları nazikçe uyarırım|Ben de taş atarım;Hiç ses çıkarmam;Kurbağaları toplarım|Canlılara zarar vermek onların yaşam alanını bozar.|frog
    Sahilde plastik atık topluyorsun. Eldiven takmayı neden unutmazsın?|Ellerimi korumak için|Atıkları ısıtmak için;Balıkları tutmak için;Kumu boyamak için|Atıkların içinde kesici parçalar olabilir.|gloves
    Boşluğu doldur: “Gelecekte temiz bir çevre için bugün … gerekir.”|doğayı korumak|ağaçları kesmek;denize çöp atmak;suyu boşa akıtmak|Gelecek nesiller de temiz bir dünyada yaşamalıdır.|earth
    Enerjiyi dikkatli kullanmak yaşam alanlarını nasıl korur?|Doğadan daha az kaynak harcanır|Ağaçlar daha çok kesilir;Denizler daha tuzlu olur;Hayvanlar eskisinden daha hızlı koşar|Tasarruf ettikçe doğaya daha az zarar verilir.|bulb
    Bir göldeki su kirlenince balıklar azaldı. Balıkla beslenen kuşlara ne olur?|Besin bulmakta zorlanırlar|Eskisinden daha çok balık yerler;Göle daha çok gelirler;Hiç etkilenmezler|Bir yaşam alanındaki değişim başka canlıları da etkiler.|bird2
    Hangi proje bir okul bahçesindeki canlı çeşitliliğini artırır?|Farklı çiçekler ve kuş yuvası|Bahçeyi tümüyle betonla kaplama;Bütün otları yok etme;Bahçeye çöp yığma|Farklı bitkiler ve yuvalar, farklı canlıları bahçeye çeker.|flower
    Canlılar hakkında okuduğun bir bilgiyi sınıfta sunacaksın. Önce ne yaparsın?|Güvenilir kaynaktan kontrol ederim|Hemen ezberleyip anlatırım;Uydurma bir rakam eklerim;Kaynağı saklarım|Doğru bilgi, doğru koruma yolunu bulmamızı sağlar.|books`), ...sira(`
    Göleti temizleme gününü sırala.|Büyüklerle plan yap > Eldivenleri tak > Kıyıdaki atıkları topla > Atıkları kutulara ayır|Önce plan yapılır, sonra güvenle temizlenir.`), ...dy(`
    -Bir kuş yuvasını yakından görmek için yavruları elimize alabiliriz.|Yavrulara dokunmayız, uzaktan sessizce izleriz.`)],
}
