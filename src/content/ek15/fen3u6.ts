/** 3. SINIF FEN · 6. ünite (Yaşamımızı Kolaylaştıran Elektrik) ek soruları — FB.3.6.1–3; devre, kutup, iletken yoktur; priz ve kabloda doğru cevap hep uzak durmak ve büyüğe söylemektir */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN3U6: Record<string, Gen[]> = {
  'fen3-u6-fis-pil': [...sec(`
    Aynı radyo evde fişle, piknikte fişsiz çalıştı. Piknikte enerjisini nereden aldı?|Pilden|Radyonun sesinden;Ağaçlardan;Duvardaki prizden|Bazı radyolar hem fişle hem pille çalışabilir.|radio
    Saç kurutma makinesini parkta neden çalıştıramayız?|Fişini takacak priz yoktur|Parkta rüzgâr çok sert eser;Makine çok hafiftir;Parkta ses duyulmaz|Saç kurutma makinesi şehir elektriğiyle çalışır.
    Hangi üçlünün hepsi pille çalışabilir?|Kumanda, el feneri, kol saati|Buzdolabı, ütü, fırın;Makas, cetvel, kumanda;Bulaşık makinesi, saat, tarak|Üçü de taşınabilir ve kabloya bağlı değildir.|battery
    Rendeyle havuç rendeleyen dede enerjiyi nereden alıyor?|Kolunun gücünden|Pilden;Prizden;Havuçtan|Rende, insan gücüyle çalışan elektriksiz bir araçtır.|carrot
    Pilli bir oyuncağın elektrikli araç sayılmasının nedeni nedir?|Pil ona elektrik verir|Oyuncağın rengi parlaktır;Oyuncak hareket eder;Oyuncak plastiktir|Pilli araçlar da elektrikli araç gereçtir.|robot2
    Cep telefonunun pili prizden doldurulur. Dolduktan sonra telefon neyle çalışır?|Kendi piliyle|Yalnız kabloyla;Güneşin sesiyle;Elimizin ısısıyla|Şarj, pili doldurur. Sonra telefon kablosuz çalışır.|phone
    Çırpma teli ile mikser arasındaki fark nedir?|Mikser elektrikle çalışır|Çırpma teli pille çalışır;Mikser daha eskidir;Çırpma teli prize takılır|İkisi de karıştırır, ama çırpma teli kol gücü ister.|cook`), ...dy(`
    -Kablosu olmayan hiçbir araç elektrikli değildir.|Pilli araçların kablosu yoktur ama elektrikle çalışırlar.`)],

  'fen3-u6-elektrikli-mi': [...sec(`
    Elektrik bulunmadan önce insanlar geceleri evlerini neyle aydınlatırdı?|Mum ve gaz lambasıyla|Tavana asılan bir ampulle;El feneriyle;Projektörle|Mum ve gaz lambası elektriksiz çalışır.
    Aşağıdakilerden hangisi ısınmak için kullanılan elektrikli araçtır?|Elektrikli battaniye|Yün hırka;Odun sobası;Projektör|Elektrikli battaniye elektrikle ısınır. Yün hırka vücut ısımızı korur.
    Eskiden çamaşır elde yıkanırdı. Çamaşır makinesi bize ne sağladı?|Zamandan ve güçten tasarruf|Daha lezzetli yemekler;Uzaktaki kişilerle haberleşme;Daha aydınlık odalar|Elektrikli araçlar işleri daha kısa sürede yapmamıza yardım eder.
    Hangi araç bilgisayardaki yazıyı kâğıda aktarır?|Yazıcı|Projektör;Radyo;Ütü|Yazıcı, yazılı iletişimde kullanılan elektrikli bir araçtır.
    Bir aletin üstünde “Pil yuvası” yazıyor. Bundan ne anlarız?|Elektrikle çalıştığını|Kırılmaz olduğunu;Suyla çalıştığını;Yalnız süs olduğunu|Pil, aletin çalışması için gereken elektriği sağlar.|battery2
    Hangi ikili aynı işi yapar ama yalnız biri elektriklidir?|Süpürge ve elektrikli süpürge|Çamaşır makinesi ve ütü;Telefon ve bilgisayar;Makas ve cetvel|İkisi de temizlik yapar, biri kol gücü ister, öbürü elektrik.|broom
    Gece yolda giden otomobilin önünü ne aydınlatır?|Far|Gece lambası;Akıllı tahta;Fırın|Otomobil farı elektrikle çalışan bir aydınlatma aracıdır.|car
    Boşluğu doldur: “Aracın fişi, pili ya da şarj yeri varsa o araç … çalışır.”|elektrikle|rüzgârla;buharla;kendi kendine|Enerji kaynağına bakarak karar veririz.
    Buzdolabı bozuldu. Hangi sorun önce ortaya çıkar?|Yiyecekler çabuk bozulur|Televizyon açılmaz;Evdeki bütün lambalar söner;Telefon çalmaz|Buzdolabı yiyecekleri soğuk tutarak korur.|ice
    Akıllı tahta sınıfta hangi amaçla kullanılır?|Görüntülü anlatım için|Sınıfı soğutmak için;Yemek ısıtmak için;Kıyafet kurutmak için|Akıllı tahta, bilgiyi görüntü ve sesle paylaşmamızı sağlar.|school
    Kırışan gömleğini düzeltmek isteyen biri hangi elektrikli aracı kullanır?|Ütü|Fırın;Yazıcı;Vantilatör|Ütü elektrikle ısınır. Sıcak olduğu için onu büyükler kullanır.|tshirt
    Üç araçtan ikisi elektrikli, biri değil: fırın, cezve, televizyon. Hangisi elektriksizdir?|Cezve|Fırın;Televizyon;Üçü de elektrikli|Cezve bir kaptır, ocakta ısıtılır, kendisi elektrikle çalışmaz.|television`), ...dy(`
    +Aynı iş hem elektrikli hem elektriksiz araçla yapılabilir.|Suyu su ısıtıcısında da çaydanlıkta da ısıtabiliriz.
    -Elektrikli araçların hepsi ışık verir.|Süpürge, ütü, buzdolabı gibi araçlar başka işler yapar.`)],

  'fen3-u6-ne-yapmali': [...sec(`
    Çorbasını içen Derya’nın telefonu kapandı. Şarj aletini takmadan önce ne yapmalı?|Çorbayı uzağa koyup yardım istemeli|Kâseyi prizin hemen yanına, yere bırakmalı;Kâseyi öbür eline almalı;Fişi hızla takmalı|Sıvı ile elektrik yan yana gelmemelidir.|bowl
    Odadaki prizin yuvasından çıktığını gördün. Ne yaparsın?|Dokunmam, büyüğüme söylerim|Elimle iterek yuvasına takarım;Üstüne bant yapıştırırım;İçine bakarım|Bozuk prizi yalnız uzman kişi onarır.|noentry
    Topun trafo kapısının önüne kaçtı. Kapıda “Tehlike” yazıyor. Ne yaparsın?|Uzak durur, yetişkine söylerim|Kapıyı açıp alırım;Topu uzun bir sopayla kendime çekerim;Arkadaşımı gönderirim|Elektrik tehlikesi uyarısı olan yere yaklaşmayız.|ball
    Televizyonun kablosu soyulmuş, içindeki teller görünüyor. Doğru davranış hangisidir?|Televizyonu kullanmayıp haber vermek|Telleri elle düzeltmek;Kabloyu suyla silmek;Kabloyu halının altına saklayıp kullanmak|Zarar gören kablo elektrik çarpmasına yol açabilir.|television
    Kardeşin prize kaşık sokmak üzere. Ne yaparsın?|Uyarır, büyüğümü çağırırım|Ona çatal da veririm;Kaşığı ben sokarım;Gülüp ne yapacağını izlerim|“Dur!” deriz, prize dokunmadan büyüğümüzü çağırırız.|plug
    Oyuncağın pili akmış, içinden bir sıvı çıkmış. Ne yaparsın?|Dokunmam, büyüğüme gösteririm|Sıvıyı koklarım;Pili dişimle sıkarım;Oyuncakla oynamayı sürdürürüm|Pilin içindeki maddeler zararlıdır.|battery
    Tost makinesinden duman çıkıyor. İlk işin ne olmalı?|Hemen büyüğüme haber vermek|Makinenin üstüne bolca su dökmek;Makineyi elimle açmak;Dumanı üflemek|Çalışan elektrikli araca su dökülmez. Büyükler gerekeni yapar.|siren
    Yeni vantilatörünüz yanlış kurulunca takırdadı. Bu sorun baştan nasıl önlenebilirdi?|Kılavuzu önce okuyarak|Vantilatörü boyayarak;Vantilatörü halıya koyarak;Hızını hep en yükseğe alarak|Kılavuz, aracın kurulumunda ve kullanımında dikkat edilecekleri anlatır.
    Uçurtman elektrik teline takıldı. Hangisini yaparsın?|İpi bırakır, haber veririm|Uçurtmanın ipini kuvvetle çekerim;Direğe tırmanırım;Tele taş atarım|Elektrik telleri çok tehlikelidir. Uzaklaşır, bir yetişkine söyleriz.|kite
    Banyoda radyo dinlemek isteyen ablana ne önerirsin?|Radyoyu banyoya sokmamasını|Radyoyu küvetin kenarına koymasını;Radyoyu ıslak elle açmasını;Radyoyu lavaboya koymasını|Elektrikli araçlar su bulunan yerlerde kullanılmaz.|shower
    Boşluğu doldur: “Tehlikeli bir kablo görünce uzaklaşır, … söyleriz.”|bir yetişkine|kabloya;oyuncağımıza;kimseye|Yetişkinler doğru yardımı çağırabilir.
    Uyarı notu hazırlıyorsun. Priz için hangi cümle en uygundur?|Islak elle dokunma!|Buraya çöp atma!;Burada sessiz ol!;Kapıyı kapalı tut!|Uyarı notu, tehlikeyi kısa ve açık anlatmalıdır.|memo`), ...sira(`
    Yerde kopmuş bir elektrik kablosu gördün. Yapılacakları sırala.|Olduğun yerde dur > Kablodan uzaklaş > Bir yetişkine haber ver > Yardım gelene dek uzakta bekle|Kopmuş kabloya yaklaşmayız, önce kendimizi koruruz.`)],

  'fen3-u6-guvenlik-dogru-mu': [...sec(`
    Hangi arkadaş güvenlik kuralını yanlış biliyor?|Rüzgâr: Fişi kablosundan çekerim.|Nisa: Islak elle dokunmam.;Kuzey: Açık kablodan hemen uzaklaşırım.;Ada: Büyüğümden yardım isterim.|Kablodan çekmek kabloya zarar verir. Fişi büyüğümüz gövdesinden tutup çeker.
    Prizlere takılan güvenlik kapağının görevi nedir?|Küçük çocukları korumak|Elektriği artırmak;Prizi ısıtmak;Prizin rengini korumak|Kapak, prizin deliklerine bir şey sokulmasını önler.|lock
    Tek bir prize birçok araç takmak neden risklidir?|Isınıp yangın çıkabilir|Araçlar üşüyebilir;Araçlar hafifler;Ses azalabilir|Bir prize çok araç takmak kabloları aşırı ısıtabilir.|fire
    Güvenli elektrik kullanımı hangisini önler?|Elektrik çarpmasını|Yağmurun yağmasını;Havanın kararmasını;Dişin çürümesini|Kurallara uyunca çarpılma, yangın ve arıza riski azalır.|shield
    “Kablo eski ama çalışıyor, sorun yok.” sözü neden yanlıştır?|Aşınmış kablo çarpabilir|Eski kablo daha renklidir;Eski kablo daha uzundur;Yeni kablo hiç çalışmaz|Çalışması güvenli olduğunu göstermez. Aşınmış kablo değiştirilir.
    Evdeki güvenlik formunda hangi soruya “Evet” demek riski gösterir?|Yıpranmış kablomuz var mı?|Prizlerimiz kapaklı mı?;Kılavuzu okuyor muyuz?;Büyüklerden yardım alıyor muyuz?|Yıpranmış kablo tehlikelidir. Öteki sorularda “Evet” iyi bir cevaptır.|memo
    Elektrikli sobanın üstüne ıslak çorap koymak neden tehlikelidir?|Su ve ısı yangına yol açabilir|Çorap kuruyunca biraz küçülebilir;Soba üşür;Çorabın rengi açılır|Elektrikli araçlar suyla temas etmemeli, üstleri örtülmemelidir.
    Hangi yerde elektrikli araç kullanmak en risklidir?|Dolu küvetin yanında|Kuru çalışma masasında;Oturma odasındaki sehpada;Sınıftaki kuru tezgâhta|Suyun yanında elektrik çarpma tehlikesi artar.|bathtub
    Pili değiştiren büyüğüne yardım eden Sarp, sonra ne yapmalı?|Ellerini yıkamalı|Elini ağzına götürmeli;Eski pili kırmalı;Pili cebine koymalı|Pildeki zararlı maddeler elimize bulaşabilir.
    Şimşek çakarken yüksek elektrik direğinin altında durmak doğru mudur?|Hayır, direkten uzak durulur|Evet, direk bizi korur;Evet, direk ısı verir;Hayır, çünkü direk gölge yapmaz|Direk ve teller tehlikelidir. Kapalı bir binaya gireriz.|storm`), ...dy(`
    -Tablet şarjdayken yastığın altına konabilir.|Üstü örtülen cihaz ısınır ve yangın çıkabilir.
    +Çalışmayan bir prizi yalnız uzman kişi onarmalıdır.|Elektrik onarımı bilgi ve özel araç ister.`), ...sira(`
    Yeni bir aracı güvenle kullanmayı sırala.|Büyüğünle kutusunu aç > Kılavuzu birlikte oku > Büyüğün fişe taksın > Yanında o varken kullan|Kılavuz, araç çalıştırılmadan önce okunur.|package
    Evde güvenlik denetimini sırala.|Büyüğünle formu hazırla > Prizleri uzaktan incele > Riskleri forma yaz > Önlem alın|Önce risk bulunur, sonra önlem alınır.`)],

  'fen3-u6-fatura-modeli': [...sec(`
    Ocakta 750 TL, şubatta 620 TL fatura geldi. Aile kaç TL tasarruf etti?|130 TL|170 TL;30 TL;1370 TL|750’den 620 çıkarılınca 130 kalır.|banknote
    Üç ayın faturası: mart 640, nisan 580, mayıs 510 TL. Tutarlar nasıl değişmiş?|Her ay azalmış|Her ay artmış;Hiç değişmemiş;Önce artıp sonra azalmış|640, 580, 510 sayıları gittikçe küçülüyor.|chart
    Aile her ay 50 TL tasarruf ederse 4 ayda kaç TL biriktirir?|200 TL|54 TL;100 TL;250 TL|4 kere 50, 200 eder.|coin
    Geçen ay 480 TL olan fatura bu ay 530 TL oldu. Elektriğin fiyatı değişmediyse aile ne düşünmeli?|Daha çok elektrik harcamışız|Bu ay 50 TL tasarruf etmişiz;Faturamız hiç değişmemiş;Planımız çok başarılı|Tutar 50 TL arttı. Nedenini araştırmak gerekir.|thinking
    Yazın fatura düşük, kışın yüksek geldi. Evde elektrik sobası var. Olası neden nedir?|Kışın soba çok çalışmıştır|Kışın güneş çok parlaktır;Yazın lambalar kırılmıştır;Kışın kimse evde yoktur|Elektrikli ısıtıcılar çok elektrik harcar.|thermometer
    Faturada en üstteki bilgi ay adı, sonraki tutar. Tasarrufu anlamak için ne yaparız?|İki ayın tutarını karşılaştırırız|Faturaları katlayıp çekmecede saklarız;Kâğıdın boyunu ölçeriz;Yalnız ayın adını okuruz|Eski ve yeni tutarın farkı, ne kadar tasarruf edildiğini gösterir.|magnifier
    Demir ailesi 450 TL, Kaya ailesi 390 TL ödedi. İki faturanın farkı kaç TL’dir?|60 TL|840 TL;140 TL;40 TL|450’den 390 çıkarılınca 60 kalır.
    Çubuk grafikte bu ayın çubuğu geçen ayınkinden kısa. Bu ne anlama gelir?|Bu ay daha az ödenmiş|Bu ay daha çok ödenmiş;İki ay eşit ödenmiş;Bu ay hiç kullanılmamış|Kısa çubuk küçük sayıyı gösterir.|chart
    Tahminim 500 TL idi, fatura 520 TL geldi. Tahminimle gerçek arasındaki fark kaçtır?|20 TL|1020 TL;120 TL;50 TL|520’den 500 çıkarılınca 20 kalır. Oldukça yakın bir tahmin!
    Elektrik tasarrufu yalnız ailemize mi yarar?|Hayır, ülkemize ve doğaya da|Evet, bizden başka kimseye yaramaz;Hayır, yalnız komşumuza;Evet, yalnız büyüklere|Az elektrik harcayınca ülkemizin kaynakları da korunur.|earth
    600 TL’lik faturayı 100 TL azaltmak isteyen aile kaç TL’lik fatura hedefler?|500 TL|700 TL;400 TL;610 TL|600’den 100 çıkarılınca 500 kalır.|target
    Su, güneş ve rüzgâr bize elektrik üretiminde nasıl yardım eder?|Onlardan elektrik elde edilir|Faturayı onlar yazar;Lambaları söndürürler;Bozulan kabloları onlar onarır|Ülkemizde elektriğin bir bölümü bu kaynaklardan üretilir.|sun`), ...sira(`
    Faturaları en düşükten en yükseğe sırala.|Haziran: 290 TL > Mayıs: 340 TL > Nisan: 415 TL > Mart: 560 TL|290, 340, 415, 560 küçükten büyüğe doğrudur.
    Fatura incelemeyi sırala.|İki faturayı yan yana koy > Tutarları bul > Farkı hesapla > Nedenini konuş|Önce veriyi bulur, sonra yorumlarız.`), ...dy(`
    -Bir ay tasarruf edince bütün yıl dikkat etmeye gerek kalmaz.|Tasarruf her gün sürdürülen bir alışkanlıktır.`)],

  'fen3-u6-tasarruf-plani': [...sec(`
    Kontrol listene hangi soruyu yazarsın?|Odadan çıkarken ışığı söndürüyor muyum?|Lambanın rengini ve şeklini seviyor muyum?;Televizyonumuz kaç yaşında?;Prizin üstünde toz var mı?|Listede elektrik kullanma alışkanlıklarımızı sorarız.|memo
    Listede “Bilgisayarı kapatıyor muyum?” sorusuna “Hayır” dedin. Sıradaki adım nedir?|Kapatmayı alışkanlık edinmek|Soruyu listeden silmek;Cevabı silip “Evet” diye değiştirmek;Listeyi yırtmak|“Hayır” cevabı, değiştireceğimiz davranışı gösterir.|laptop
    Gündüz ders çalışırken lamba yerine ne kullanabilirsin?|Pencereden gelen gün ışığını|Televizyonun parlak ekran ışığını;İki tane lambayı;El fenerini|Gün ışığı ücretsizdir ve elektrik harcatmaz.
    Yarısı boş çamaşır makinesini çalıştırmak neden israftır?|Az çamaşıra çok elektrik gider|Makine boş yer olunca hiç çalışmaz;Çamaşırlar üşür;Deterjan artar|Dolu makine, aynı elektrikle daha çok çamaşır yıkar.|tshirt
    Fırını yemek pişmeden biraz önce kapatmak neden işe yarar?|İçindeki sıcaklık pişirmeyi sürdürür|Yemek soğuk kalır;Fırın kendi kendini temizler;Yemeğin tadı ekşir|Fırın kapanınca hemen soğumaz.|cook
    Tasarruf planını yalnız sen değil, bütün aile uygularsa ne olur?|Tasarruf daha da artar|Fatura hızla yükselir;Plan bütünüyle bozulur;Hiçbir şey değişmez|Herkesin küçük katkısı birleşince büyük tasarruf olur.|friends
    Sınıf planına “Teneffüste ışıkları söndürelim.” yazıldı. Bu görev için iyi bir yol hangisi?|Her gün bir nöbetçi seçmek|Lambaları sökmek;Sınıfı kilitlemek;Işığı hiç açmamak|Görev paylaşılırsa kimse unutmaz.|school
    Güneş paneli takan okul enerjisini nereden alır?|Güneş’ten|Aydan;Yağmurdan;Pilden|Güneş paneli, güneş ışığından elektrik üretir.
    Hangi hedefe ulaşıp ulaşmadığımızı sayıyla anlayabiliriz?|Faturayı 50 TL azaltmak|Biraz dikkatli olmak;İyi biri olmak;Elektriği sevmek|İki faturanın farkına bakarsak 50 TL azalıp azalmadığını görürüz.|target
    Yeni buzdolabı alacak aile hangisine bakarsa daha çok tasarruf eder?|Enerji verimliliğine|Kapağının rengine;Kutusunun boyuna;Mağazanın adına|Verimli araç aynı işi daha az elektrikle yapar.
    Ay sonunda fatura beklendiği kadar düşmedi. Planla ne yapmalıyız?|Zayıf yönünü bulup yenilemeliyiz|Planı çöpe atmalıyız;Lambaları daha çok yakmalıyız;Faturayı saklamalıyız|Planlar denendikçe iyileştirilir.
    Boşluğu doldur: “Elektriği tasarruflu kullanırsak kaynaklarımız gelecek … da yeter.”|nesillere|faturalara;prizlere;ampullere|Bugünkü tasarruf yarının çocukları içindir.
    Kardeşin buzdolabının kapağını açık tutup ne yiyeceğini düşünüyor. Ona nazikçe ne dersin?|Önce karar ver, sonra kapağı aç|Kapağı bütün gün açık tut;Buzdolabını kapatıp fişini sök;İstediğin kadar düşün, acele etme|Kapak açık kalınca dolap daha çok çalışır, elektrik harcar.|ice`), ...sira(`
    Odadan ayrılırken yapılacakları sırala.|Oyunu bitir > Oyuncakları topla > Işığı söndür > Odadan çık|İşimiz bitince ışık söndürülür, boş oda aydınlatılmaz.
    Okul tasarruf afişini hazırlamayı sırala.|Tasarruf yollarını araştır > En önemli üç tanesini seç > Seçtiklerini afişe yaz > Afişi koridora as|Önce bilgi toplanır, sonra afiş hazırlanır.|paint
    Saçını tasarruflu kurutmayı sırala.|Saçını havluyla kurula > Büyüğünü çağır > Makineyi kısa süre çalıştırın > Makineyi kapatın|Havluyla kurulanan saç makineyle daha çabuk kurur.`), ...dy(`
    +Tasarruf planını ailemizle birlikte hazırlamak daha iyidir.|Kararı birlikte verince herkes plana uyar.
    -Az ışık yakmak için karanlıkta kitap okumalıyız.|Tasarruf, gerekeni kullanıp fazlasını harcamamaktır. Gözümüzü yormayız.
    +Boş sınıfta çalışan projeksiyonu kapatmak elektrik tasarrufudur.|Kullanılmayan araçlar boşuna elektrik harcar.`)],
}
