/** 4. SINIF SOSYAL BİLGİLER · 2. ada (Kültür ve Miras) ek soruları. Tarih bilgileri çalışma kitabında geçen kesin bilgilerdir. */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const SB4A2: Record<string, Gen[]> = {
  'sb4-a2-aile-tarihi': [...sec(`
    Büyükbabanın anlattıklarını yarın sınıfa aktaracaksın. Görüşmede en çok ne işine yarar?|Not defteri|Cetvel;Pusula;Boya kalemi|Duyduklarımızı not alırsak unutmayız.|notebook
    Sözlü tarih görüşmesinde hangi soruyu sormak uygundur?|“Çocukken nasıl bir evde yaşardınız?”|“Yarın hava nasıl olacak?”;“Yeni tabletler kaç lira?”;“Bu yıl hangi tabletler daha çok satılıyor?”|Sorular, büyüğümüzün geçmişteki yaşamıyla ilgili olmalıdır.
    Kerem, aile tarihi için ilk görüşmeyi beş yaşındaki kardeşiyle yaptı. Hatası nedir?|Geçmişi bilen birini seçmemesi|Evde görüşme yapması;Önceden soru yazması;Kardeşinin sözlerini dikkatle dinlemesi|Aile geçmişini en iyi büyüklerimiz bilir.|thinking
    Büyükannenin gençken ördüğü battaniye bize neyi anlatabilir?|O yılların el işlerini|Yarınki hava durumunu;Komşu ülkelerin sınırlarını;Okulun ders programını|Eski nesneler, yapıldıkları dönemin yaşamını tanıtır.
    Büyüğünün eski nüfus kâğıdına bakan biri hangisini öğrenebilir?|Doğum yılını|En sevdiği yemeği;Çocukken oynadığı oyunu;En yakın arkadaşını|Nüfus kâğıdında doğum tarihi gibi resmî bilgiler yazar.
    Hangi konu aile tarihi araştırmasında yer almaz?|Bu haftaki hava tahmini|Büyüklerin yaptığı işler;Başka ile taşınma;Eski düğünler|Aile tarihi, ailenin geçmişte yaşadıklarını anlatır.
    Eski bir fotoğrafın arkasında “1974, Sivas” yazıyor. Bu yazı bize neyi söyler?|Çekildiği yılı ve yeri|Çeken kişinin kaç yaşında olduğunu;Kaç lira olduğunu;Makinenin rengini|Fotoğrafların arkasındaki notlar önemli ipuçlarıdır.|framed
    Görüştüğün büyüğün bir soruyu yanıtlamak istemedi. Ne yaparsın?|Saygı duyar, başka soruya geçerim|Yanıtlayana kadar sorup ısrar ederim;Yanıtı kendim uydururum;Kızıp görüşmeyi bırakırım|Görüştüğümüz kişinin isteğine saygı gösteririz.`), ...dy(`
    +Göçler, evlilikler ve doğumlar aile tarihinin parçası olabilir.|Bunlar ailenin geçmişindeki önemli olaylardır.
    -Bütün ailelerin tarihi birbirinin aynısıdır.|Her ailenin yaşadıkları kendine özgüdür.`, 'oldwoman'), ...oku(`Tahta Valiz||Arya dolabın üstünde tahta bir valiz buldu. Dayısı anlatmaya başladı: “Büyük deden 1965’te bu valizle trene binip Eskişehir’e gelmiş, burada marangozluk yapmış.” Valizin içinden sararmış bir mektup çıktı. Arya mektubu okudu, dayısının anlattıklarını da defterine yazdı.`, `
    Arya büyük dedesinin mesleğini nasıl öğrendi?|Dayısını dinleyerek|Mektubu okuyarak;Fotoğrafa bakarak;Müzeye giderek|Dayısının anlattıkları sözlü tarih kaynağıdır.
    Metinde geçen yazılı kaynak hangisidir?|Sararmış mektup|Tahta valiz;Tren;Dayının anlattıkları|Mektup, geçmişten kalan yazılı bir kaynaktır.
    Büyük dede Eskişehir’e hangi yıl gelmiştir?|1965|1956;1975;1995|Dayısı bu yılı açıkça söylüyor.`)],

  'sb4-a2-kultur-ogeleri': [...sec(`
    “Kırk yıl hatırı vardır.” sözü hangi içeceğimiz için söylenir?|Türk kahvesi|Limonata;Sıcak çikolata;Portakal suyu|Kahve ikramı, dostluğun ve konukseverliğin simgesidir.|teapot
    Müzede dokuma, yazma, ahşap ve maden eserler salonları var. Bakır ibrik hangisindedir?|Maden eserler salonunda|Dokuma eserler salonunda;Yazma eserler salonunda;Ahşap eserler salonunda|Bakır bir madendir.|classical
    Gelenekler ile kanunlar arasındaki fark hangisidir?|Gelenekler kanunlarda yazmaz|Gelenekleri kimse bilmez;Kanunları çocuklar yazar;Geleneklere hiç kimse uymaz|Geleneklere, yazılı olmasalar da toplumda uyulması beklenir.
    Hangi üçlünün tamamı millî kültürümüzden örneklerdir?|Türkü, çini, halk oyunu|Pizza, sudoku, türkü;Çini, suşi, hamburger;Halk oyunu, tablet, pizza|Türkü, çini ve halk oyunları kültürümüzün ögeleridir.
    Dilimizi özenle konuşup yazmak neden önemlidir?|Dilimiz kültürümüzü yaşatır|Dilimiz her yıl yenilenir;Dilimizi yalnız biz duyarız;Dilimiz bir spor dalıdır|Masallar, türküler ve anılar dille aktarılır.|abc
    Kına gecesinde giyilen yöresel giysiler bize neyi tanıtır?|O yörenin geleneklerini|O yörenin yol durumunu;O günün haberlerini;O ilin nüfusunu|Yöresel giysiler, yörenin kültürünü yansıtır.
    Kültürümüzü tanıtan bir gezi hazırlıyorsun. Hangisini listeye almazsın?|Bilgisayar oyunu salonunu|Etnografya müzesini;Tarihî çarşıyı;Eski bir medreseyi|Müze, çarşı ve medrese geçmişin izlerini taşır.
    “Türkülerimiz, bayramlarımız ve el sanatlarımız … kültürümüzü oluşturur.” Boşluğa ne gelir?|millî|yabancı;dijital;kişisel|Bunlar milletimize ait ortak değerlerdir.`), ...dy(`
    -Halk oyunlarımız düğün dışında hiçbir yerde oynanmaz.|Halk oyunları törenlerde, şenliklerde ve yarışmalarda da oynanır.
    +Her milletin kendine özgü bir dili ve yaşam biçimi olabilir.|Dil, giyim ve gelenekler milletten millete değişir.
    -Hamburger, geleneksel Türk mutfağının yemeklerindendir.|Hamburger başka bir ülkenin mutfağından gelmiştir.`), ...oku(`Renkli Tabak|paint|Mert, tatilde bir çini atölyesine gitti. Usta, tabağın üzerine lale deseni çiziyordu. “Bu sanatı dedemden öğrendim, şimdi de kızıma öğretiyorum.” dedi. Mert de küçük bir tabak boyadı. Eve dönünce tabağı büyükannesine armağan etti.`, `
    Ustanın sözleri çini sanatı için neyi gösterir?|Kuşaktan kuşağa aktarıldığını|Yeni bulunduğunu;Kolayca unutulduğunu;Yalnız çocukların yaptığını|Sanat dededen toruna, ondan da çocuğuna geçmiştir.
    Mert atölyede kültürümüzü nasıl yaşatmış oldu?|Kendisi de çini boyayarak|Tatile çıkarak;Ustayla yarışarak;Yeni tabak satın alarak|El sanatlarını deneyip tanımak onları yaşatır.`)],

  'sb4-a2-milli-mucadele': [...sec(`
    1919’da vatanın bölünmez bir bütün olduğunu vurgulayan kongre hangi ilde toplandı?|Erzurum|Sivas;Samsun;İzmir|Erzurum Kongresi’nde vatanın bütünlüğü vurgulandı.
    Dağınık hâldeki millî cemiyetler hangi kongrede birleştirildi?|Sivas Kongresi|Erzurum Kongresi;İzmir Kongresi;Samsun Kongresi|Sivas Kongresi’nde millî cemiyetler tek çatı altında toplandı.
    Mustafa Kemal, Havza ve Amasya’da genelgeler yayımlayarak ne yapmak istedi?|Halkı durumdan haberdar etmek|Yeni bir vapur satın almak;Bir spor yarışması düzenlemek;Yabancı bir ülkeye gitmek|Genelgeler millete yurdun durumunu ve kurtuluş yolunu anlattı.|scroll
    Antep, Maraş ve Urfa’nın savunulduğu cephe hangisidir?|Güney Cephesi|Batı Cephesi;Doğu Cephesi;Kuzey Cephesi|Bu üç il yurdumuzun güneyindedir.|shield
    İnebolu’dan Ankara’ya cephane taşınan yola ne ad verildi?|İstiklal Yolu|Cumhuriyet Yolu;İpek Yolu;Kral Yolu|Bu yolda kadınlar da kağnılarla cephane taşıdı.
    Şerife Bacı kar altında, gece boyunca cephane taşıdı. Bu davranışı en iyi hangi sözcük anlatır?|Fedakârlık|Sabırsızlık;Dikkatsizlik;Kararsızlık|Şerife Bacı vatanı için canını ortaya koydu.
    Gördesli Makbule ile Tayyar Rahmiye Hanım’ın ortak yönü nedir?|Düşmana karşı savaşmaları|Telefonu icat etmeleri;İlk gazeteyi çıkarmaları;Kongreye başkanlık etmeleri|İkisi de Millî Mücadele’nin kadın kahramanlarındandır.
    Kuvayımilliye birlikleri düşmanı durdurmaya yetmeyince Meclis ne yaptı?|Düzenli orduyu kurdu|Meclisi kapattı;Mücadeleden vazgeçti;Vapur seferlerini başlattı|Batı Cephesi’nde savaşı düzenli ordu sürdürdü.
    İzmir’de ilk kurşunu atan Hasan Tahsin’in mesleği neydi?|Gazeteci|Öğretmen;Denizci;Doktor|Hasan Tahsin bir gazetenin başyazarıydı.|newspaper
    Mustafa Kemal neden kongreler düzenledi?|Birlik ve beraberliği sağlamak için|Yurdun her yerinde yeni okullar açmak için;Savaşı uzatmak için;Tatil yapmak için|Kongrelerde millet birlikte karar aldı.|friends`), ...dy(`
    -Millî Mücadele’de yalnızca askerler görev aldı.|Kadın erkek, genç yaşlı bütün halk mücadeleye katıldı.
    -Millî Mücadele tek bir cephede kazanıldı.|Doğu, Batı ve Güney cephelerinde mücadele edildi.
    +Türk milleti, bağımsızlığını kazanmak için birlik oldu.|Zafer, milletin birlikte mücadele etmesiyle kazanıldı.`, 'trflag')],

  'sb4-a2-milli-mucadele-gunleri': [...sec(`
    Cumhuriyet ilan edildiğinde TBMM açılalı yaklaşık kaç yıl olmuştu?|3 yıl|1 yıl;7 yıl;10 yıl|TBMM 1920’de açıldı, Cumhuriyet 1923’te ilan edildi.
    Hasan Tahsin ilk kurşunu 15 Mayıs 1919’da attı. Samsun’a çıkış bundan kaç gün sonradır?|4 gün|1 gün;10 gün;30 gün|15 Mayıs ile 19 Mayıs arasında 4 gün vardır.|calendar
    Mustafa Kemal, Türk ordusuna “İlk hedefiniz Akdeniz’dir.” emrini hangi zaferin ardından verdi?|Başkomutanlık Meydan Muharebesi|Sakarya Meydan Muharebesi;Birinci İnönü Savaşı;İkinci İnönü Savaşı|Bu emirle ilerleyen ordumuz İzmir’i kurtardı.
    Başkomutanlık Meydan Muharebesi hangi tarihte kazanıldı?|30 Ağustos 1922|19 Mayıs 1919;23 Nisan 1920;29 Ekim 1923|Bu zaferi her yıl 30 Ağustos’ta kutlarız.
    Her yıl 19 Mayıs’ta hangi bayramı kutlarız?|Gençlik ve Spor Bayramı|Ulusal Egemenlik ve Çocuk Bayramı;Cumhuriyet Bayramı;Zafer Bayramı|Tam adı Atatürk’ü Anma, Gençlik ve Spor Bayramı’dır.|running
    Okulun girişine “Yaşasın Cumhuriyet!” yazısı asılıyor. Hangi bayram yaklaşıyor?|29 Ekim|23 Nisan;19 Mayıs;30 Ağustos|29 Ekim, Cumhuriyet Bayramı’dır.
    Hangi bayramımız çocuklara armağan edilmiştir?|23 Nisan|19 Mayıs;30 Ağustos;29 Ekim|Atatürk, Meclisin açıldığı günü çocuklara armağan etti.|balloon
    Sakarya Zaferi’nden sonra Mustafa Kemal’e gazilik unvanıyla birlikte hangi rütbe verildi?|Mareşal|Albay;Binbaşı;Yüzbaşı|Mareşallik, askerlikteki en yüksek rütbedir.|medal
    Hangi tarih millî bayramlarımızdan biri değildir?|1 Ocak|23 Nisan;30 Ağustos;29 Ekim|1 Ocak yılın ilk günüdür, millî bayram değildir.
    Mustafa Kemal, Samsun’a gitmek için Bandırma Vapuru’na hangi şehirde bindi?|İstanbul|İzmir;Ankara;Trabzon|Vapur İstanbul’dan ayrılıp Karadeniz’den Samsun’a ulaştı.|ship`), ...dy(`
    +Millî bayramlarımız geçmişimizi gururla hatırlamamızı sağlar.|Bayramlar birlik ve beraberliğimizi de güçlendirir.
    -Millî Mücadele, Cumhuriyet’in ilanıyla başlamıştır.|Mücadele 1919’da başladı, Cumhuriyet 1923’te ilan edildi.`, 'trflag')],

  'sb4-a2-oyun-bilmeceleri': [...sec(`
    Koyun ya da keçinin diz ekleminden çıkan küçük kemikle oynanır. Bu oyun hangisi?|Aşık oyunu|Mangala;Dalye;Seksek|Oyunda kullanılan kemiğe aşık denir.|bone
    Topu havaya atarken bir arkadaşının adını söylersin. Bu oyun hangisi?|İstop|Yakan top;Halat çekme;Körebe|Adı söylenen oyuncu topu tutmaya çalışır.|ball
    Uzun bir değnekle kısa bir değneğe vurup onu uzağa fırlatırsın. Bu oyun hangisi?|Çelik çomak|İp atlama;Mangala;Dalye|Kısa değneğe çelik, uzun değneğe çomak denir.
    İki takımdan birer kişi ortadaki kumaşı rakibinden önce almaya koşar. Bu oyun hangisi?|Mendil kapmaca|Sandalye kapmaca;Saklambaç;Topaç|Mendili kapan, yakalanmadan takımına döner.
    Türklerin çok eskiden “karaguni” dediği oyun hangisidir?|Saklambaç|Misket;Seksek;Halat çekme|Karaguni, saklambacın eski adıdır.
    Oyuna başlamadan önce ebeyi seçmek için oyuncular ne yapar?|Sayışır|Taş dizer;Göz bağlar;İp çevirir|Sayışma, ebeyi herkese eşit davranarak seçmenin yoludur.
    Eski ahşap topaç döndürülmeden önce nasıl hazırlanırdı?|Gövdesine ip sarılırdı|Altına pil takılırdı;İçine su doldurulurdu;Üstüne bayrak asılırdı|İp hızla çekilince topaç dönmeye başlar.
    Mangala oynayan iki kişi neyi amaçlar?|Hazinesine çok taş toplamayı|Taşları uzağa atmayı;Taşları üst üste dizmeyi;Taşları renklerine göre ayırmayı|Hazinesinde en çok taş olan oyunu kazanır.|stone
    Bugün camdan olan misketin yerine eskiden ne kullanılırdı?|Meyve çekirdeği|Plastik kapak;Cam şişe;Kâğıt top|Yuvarlak çakıllar da misket olarak kullanılırdı.
    Hangisi arkadaşların olmadan tek başına yapılabilir?|Yapboz|Halat çekme;Yakan top;Sandalye kapmaca|Ötekiler grup oyunudur, en az birkaç kişi ister.|puzzle
    Sokakta oynanan geleneksel oyunların azalmasının bir nedeni hangisidir?|Boş alanların azalması|Okulların çoğalması;Topun icat edilmesi;Çocukların büyümesi|Evler ve yollar çoğalınca oyun alanları azaldı.|cityscape`), ...sira(`
    Seksek oyununu sırala.|Yere kareler çizilir > Taş kareye atılır > Tek ayakla sekilir > Taş geri alınır|Taş atılmadan sekmeye başlanmaz.
    Yakan top oyununu sırala.|İki takım kurulur > Takımlar yerini alır > Top oyunculara atılır > Vurulan oyundan çıkar|Önce takımlar kurulur, sonra oyun başlar.|ball`), ...dy(`
    +Grup oyunları bize sıra beklemeyi ve paylaşmayı öğretir.|Birlikte oynarken kurallara uymayı öğreniriz.`, 'friends')],

  'sb4-a2-miras-dogru-yanlis': [...sec(`
    Müzedeki eski bir vazoyu yakından görmek istiyorsun. Ne yaparsın?|Dokunmadan, camın önünden bakarım|Elime alıp her yanını incelerim;Üzerine adımı yazarım;Camına vurup ses çıkarırım|Eserlere dokunmak onlara zarar verebilir.|classical
    Hangisi tarihî bir çeşmeyi gelecek kuşaklara ulaştırır?|Bozulan taşlarını onarmak|Üzerine yazı yazmak;Taşını eve götürmek;Duvarına afiş yapıştırmak|Onarılıp korunan eserler uzun yıllar yaşar.|fountain
    Halı ustaları bildiklerini kimseye öğretmezse bu sanata ne olur?|Zamanla unutulur|Kendiliğinden gelişir;Daha çok yayılır;Hiçbir şey değişmez|El sanatları öğretildikçe yaşar.
    Nil, dedesinden öğrendiği türküyü kardeşine öğretti. Nil ne yapmış oldu?|Kültürümüzü aktarmış|Yeni bir türkü yazmış;Kültürümüzü değiştirmiş;Ödevini tamamlamış|Kültür, büyüklerden küçüklere böyle geçer.|music
    “Eski eşyalar bir işe yaramaz, atalım.” diyen birine ne söylersin?|“Onlar geçmişimizi anlatır.”|“Haklısın, hemen atalım.”;“Eskiler hep çirkindir.”;“Yalnız yeniler değerlidir.”|Eski eşyalar aile ve kültür tarihimizin tanığıdır.
    Hangi kültür ögesini evde değil, çevremizde görürüz?|Meydandaki anıtı|Ninenin çeyiz sandığını;Dedenin cep saatini;El örgüsü sofra örtüsünü|Anıtlar ve tarihî yapılar herkesin görebileceği yerlerdedir.
    Etnografya müzesi bağış topluyor. Hangisi müzeye uygun bir bağıştır?|El işlemesi eski bir örtü|Yeni alınmış bir tablet bilgisayar;Plastik bir oyuncak;Bilgisayar klavyesi|Bu müzeler halkın geçmişteki yaşamını sergiler.
    Bir okul “Geleneksel Oyunlar Günü” düzenledi. Okul neyi amaçlıyor olabilir?|Kültürümüzü yaşatmayı|Dersleri azaltmayı;Yeni oyun satmayı;Bilgisayarları tanıtmayı|Eski oyunları oynayan çocuklar onları unutmaz.|kite
    “Geçmişten bize kalan ortak değerlere … denir.” Boşluğa hangisi gelir?|kültürel miras|kişisel eşya;yeni buluş;hava olayı|Miras, önceki kuşakların bize bıraktıklarıdır.`), ...sira(`
    İşlemeli bir örtünün müzeye ulaşmasını sırala.|Büyükanne örtüyü işler > Örtü sandıkta saklanır > Torun müzeye bağışlar > Müzede sergilenir|Korunan eşyalar yıllar sonra müzelere ulaşabilir.`), ...oku(`Taş Köprü||Köyün girişinde yüzlerce yıllık bir taş köprü vardı. Üzerinden kamyonlar geçtikçe taşları oynuyordu. Çocuklar muhtara mektup yazdı. Köprü onarıldı, kamyonlar için başka bir yol yapıldı. Şimdi köprünün başında onu tanıtan bir levha duruyor.`, `
    Köprüye zarar veren neydi?|Ağır araçların geçmesi|Çocukların yazdığı mektup;Köprüyü tanıtan levha;Muhtarın onarım yaptırması|Kamyonların ağırlığı taşları oynatıyordu.
    Çocukların davranışı hangi düşünceyi destekler?|Ortak mirası herkes korumalıdır|Köprüyü yalnız muhtar korur;Eski yapılar yıkılmalıdır;Mirası korumak çocukların işi değildir|Çocuklar da ortak mirasa sahip çıkabilir.`)],

  'sb4-a2-kaynak-sepetleri': [...sec(`
    Berk önce büyükannesini dinledi, sonra aile albümüne baktı. Hangi kaynakları kullandı?|Sözlü ve görsel|Yazılı ve sözlü;Görsel ve yazılı;Yalnızca yazılı|Anlatılan anı sözlü, albüm görsel kaynaktır.
    Bir mektup ile büyüğümüzün anlattığı bir anının farkı nedir?|Mektup okunur, anı dinlenir|Mektup dinlenir, anı çizilir;İkisi de yalnızca izlenir;Mektup çizilir, anı boyanır|Yazılı kaynağı okur, sözlü kaynağı dinleriz.
    Aynı düğünü halan ve dayın farklı anlattı. Hangisinin doğru olduğunu nasıl araştırırsın?|Fotoğraf ve belgelere bakarım|Daha yüksek sesle konuşana inanırım;İkisini de yok sayarım;Kendim bir şey uydururum|Farklı kaynakları karşılaştırmak doğru bilgiye götürür.|magnifier
    Büyükbabanın ilkokul karnesinden hangisini öğrenirsin?|Derslerdeki başarısını|En sevdiği türküyü;Çocukluk korkularını;Sesinin nasıl olduğunu|Karnede ders notları yazılıdır.|school
    Hangi listede yalnızca görsel kaynaklar vardır?|Fotoğraf, video, portre|Mektup, fotoğraf, diploma;Anı, video, karne;Diploma, karne, mektup|Görsel kaynaklara bakarak bilgi ediniriz.|camera
    Kuzey, dedesinin anlattıklarını telefona kaydetti ve bunu görsel kaynak saydı. Doğrusu nedir?|Sözlü kaynaktır|Yazılı kaynaktır;Kaynak sayılmaz;Hayalî bir hikâyedir|Anlatılan anılar kaydedilse de sözlü kaynaktır.`), ...dy(`
    -Aile tarihini öğrenmek için tek bir kaynak yeterlidir.|Farklı kaynaklar bilgilerimizi tamamlar.
    +Yazılı kaynaklar, anlatanın unuttuğu bir tarihi bize gösterebilir.|Yazılan bilgi yıllar geçse de değişmeden kalır.`), ...sira(`
    Aile tarihi sunumu hazırlamayı sırala.|Kaynakları topla > Bilgileri not et > Notlarını düzenle > Sınıfta sun|Bilgi toplamadan sunum hazırlanmaz.`)],

  'sb4-a2-tarih-seridi': [...sira(`
    Mustafa Kemal’in Millî Mücadele yolculuğunun duraklarını sırala.|Samsun > Amasya > Erzurum > Sivas > Ankara|Yolculuk Samsun’da başladı, Ankara’da Meclisin açılmasıyla sürdü.|map
    Zaferleri eskiden yeniye sırala.|Birinci İnönü > İkinci İnönü > Sakarya > Büyük Zafer|İnönü ve Sakarya zaferleri 1921’de, Büyük Zafer 1922’dedir.|medal
    Önemli tarihlerimizi eskiden yeniye sırala.|19 Mayıs 1919 > 23 Nisan 1920 > 30 Ağustos 1922 > 29 Ekim 1923|Önce yıllara bakarız: 1919, 1920, 1922, 1923.
    Cephanenin İstiklal Yolu’ndaki yolculuğunu sırala.|İstanbul > İnebolu > Kastamonu > Ankara|Cephane denizden İnebolu’ya, oradan karadan Ankara’ya taşındı.
    Mendil kapmaca oyununu sırala.|Takımlar karşılıklı dizilir > Ortaya mendil tutulur > Çağrılanlar koşar > Mendili kapan döner|Oyuncular mendile adları ya da sayıları söylenince koşar.
    Dalye oyununu sırala.|Kiremitler üst üste dizilir > Top yuvarlanır > Kiremitler yıkılır > Kiremitler yeniden dizilir|Kiremitleri yeniden dizebilen takım dalye yapmış olur.
    Bayram gününü oluş sırasıyla diz.|Bayramlıklar giyilir > Evde bayramlaşılır > Akrabalara gidilir > Eve dönülür|Önce evdekilerle, sonra akrabalarla bayramlaşılır.|candy
    Türk kahvesinin yapılışını sırala.|Kahve ve su cezveye konur > Karıştırılır > Ocakta pişirilir > Fincana dökülür|Kahve cezvede pişer, fincanda ikram edilir.`), ...sec(`
    Hangi olay TBMM açılmadan önce yaşandı?|Sivas Kongresi|Sakarya Zaferi;Büyük Taarruz;Cumhuriyet’in ilanı|Sivas Kongresi 1919’da toplandı, TBMM 1920’de açıldı.
    Tarih şeridinde hangisi öbürlerinden daha sonra yer alır?|İzmir’in kurtuluşu|Samsun’a çıkış;Erzurum Kongresi;TBMM’nin açılması|İzmir, Millî Mücadele’nin sonlarında kurtarıldı.
    Hangi olay TBMM’nin açılması ile Cumhuriyet’in ilanı arasında değildir?|Samsun’a çıkış|Sakarya Zaferi;Büyük Taarruz;İzmir’in kurtuluşu|Samsun’a çıkış, Meclis açılmadan önce, 1919’dadır.
    1919’dan 1923’e kadar her yılı bir kutuya yazacaksın. Kaç kutu gerekir?|5|3;4;6|1919, 1920, 1921, 1922 ve 1923 olmak üzere beş yıl vardır.
    Bu topaçlardan hangisi en eski yıllarda kullanılmıştır?|İple çevrilen ahşap topaç|Pille dönen ışıklı plastik topaç;Kurmalı plastik topaç;Müzikli elektronik topaç|Eskiden oyuncaklar doğal malzemelerle, elde yapılırdı.
    Büyükannen 1950’de, annen 1982’de, sen 2016’da doğdun. Şeritte ortada kim yer alır?|Annen|Büyükannen;Sen|1982, 1950 ile 2016’nın arasındadır.
    2023’te Cumhuriyet’imizin kaçıncı yılını kutladık?|100.|50.;75.;90.|1923’ten 2023’e 100 yıl geçti.|fireworks`)],
}
