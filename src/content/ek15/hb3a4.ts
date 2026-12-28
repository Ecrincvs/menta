/** 3. SINIF HAYAT BİLGİSİ · 4. ada (Yaşadığım Yer ve Ülkem) ek soruları — kaynak: docs/meb-kitaplar/analiz/hayat-bilgisi-3.md §2 (4.1–4.4); yıl verilmez, Atatürk ve bayram bilgileri yalnız kitapta geçenlerdir */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const HB3A4: Record<string, Gen[]> = {
  'hb3-a4-gezgin-kartlari': [...oku('Gezi Defterimden|notebook|Bugün ailemle Nevşehir’deydik. Sabah Uçhisar Kalesi’nin tepesine çıktık, Kapadokya ayaklarımızın altındaydı. Öğleden sonra peri bacalarının arasında yürüdük. Bir çocuk kayaya adını kazımak istedi. Rehberimiz ona, bu kayaları yağmurun ve rüzgârın çok uzun zamanda oluşturduğunu anlattı. Çocuk elindeki taşı yere bıraktı.', `
    Gezide görülen doğal güzellik hangisidir?|Peri bacaları|Uçhisar Kalesi;Selimiye Camisi;Efes Antik Kenti|Peri bacaları doğada kendiliğinden oluşmuştur, kaleyi ise insanlar yapmıştır.
    Çocuk neden taşı yere bıraktı?|Kayaya zarar vereceğini anladığı için|Elindeki taş ona çok ağır gelmeye başladığı için;Yağmur başladığı için;Kalem bulamadığı için|Doğal güzelliklerin neden değerli olduğunu bilince onları koruruz.
    Yazarın “Kapadokya ayaklarımızın altındaydı.” sözü ne anlatır?|Kaleden bütün bölgenin göründüğünü|Kalenin Kapadokya’dan küçük olduğunu;Kapadokya’nın yıkıldığını;Yolda düştüklerini|Kale, şehrin en yüksek yerlerindendir.`), ...sec(`
    Efes Antik Kenti hangi şehrimizin sınırları içindedir?|İzmir|Nevşehir;Edirne;Kütahya|Efes Antik Kenti İzmir’in Selçuk ilçesindedir.|classical
    Efes’te tiyatro ve kütüphane kalıntıları bulunuyor. Bundan hangi sonuç çıkar?|Halkı sanata ve bilgiye önem verirdi|Eskiden burada hiç kimse yaşamamıştı;Burası yeni kurulmuş bir şehirdir;Burada eskiden yalnızca çiftçiler yaşardı|Kalıntılar, geçmişte yaşayan insanların yaşamını anlatır.|theater
    Selimiye Camisi’ni görmek isteyen bir turist hangi şehrimize gitmelidir?|Edirne’ye|İstanbul’a;Manisa’ya;Bursa’ya|Mimar Sinan’ın eseri olan Selimiye Camisi Edirne’dedir.|mosque
    Mimar Sinan’ın eserleri yüzyıllardır neden ayaktadır?|Sağlam ve özenli yapıldıkları için|Hiç kimse görmediği için;Yeni malzemeyle örtüldükleri için;Çok küçük oldukları için|Mimar Sinan yapılarını iyi planlamış, önlemlerini önceden almıştır.
    Yaşlı ağaç, kale, cami. Bunlardan hangisi doğal bir varlıktır?|Yaşlı ağaç|Kale;Cami|Kale ve camiyi insanlar yapmıştır, ağaç doğada büyür.|tree
    Müzeye giden Defne eserlere dokunmadan geziyor. Bunun nedeni nedir?|Eserler dokunmaktan zarar görebilir|Eserlere yalnız büyükler dokunabilir;Müze çok karanlıktır;Eserler çok sıcaktır|Eserleri geleceğe zarar görmeden ulaştırmak isteriz.|classical
    Yakın çevrendeki eski bir çeşmeyi tanıtacaksın. Tanıtım yazısında hangi bilgi en gereklidir?|Çeşmenin nerede olduğu ve özelliği|O gün ne yediğin;Çeşmenin başında kaç kuş olduğu;Arkadaşının ayakkabı rengi|Tanıtım yazısı yeri ve önemini açıklamalıdır.|fountain
    “Tarihî eserleri korumak, ___ saygı duymaktır.” Boşluğa hangisi gelir?|geçmişimize|oyunumuza;yemeğimize;mevsimlere|Tarihî mekânlar bize geçmişte yaşayanlardan kalmıştır.
    Ayasofya Camisi’nde bakım ve onarım yapılıyor. Bu çalışmanın amacı nedir?|Yapının uzun yıllar yaşamasını sağlamak|Yapının parçalarını başka şehre taşımak;Yapıyı yıkıp yenisini yapmak;Yapıyı küçültmek|Onarım, tarihî yapıların ayakta kalmasını sağlar.|construction`), ...dy(`
    -Tarihî mekânları yalnızca turistler korumalıdır.|Tarihî mekânlar hepimizindir, onları birlikte koruruz.`, 'castle')],
  'hb3-a4-koruma-labirenti': [...sec(`
    Kalenin duvarına adını yazan birini gördün. En doğru davranış hangisidir?|Görevliye haber vermek|Ben de altına yazmak;Fotoğraf çekip gülmek;Yazıyı taşla kazıyıp silmek|Görevliler tarihî eserin zarar görmesini önler.|castle
    Ormanda piknik yapan ailenin çöpleri rüzgârla dağıldı. Ne yapmalılar?|Çöpleri toplayıp götürmeli|Çöpleri dere kenarına itmeli;Üzerlerini yaprakla örtmeli;Rüzgârın taşımasını beklemeli|Ormanda kalan çöp hayvanlara ve bitkilere zarar verir.|trash
    Gölün kıyısına deterjan döken biri en çok kimlere zarar verir?|Suda yaşayan canlılara|Uçaklara;Yıldızlara;Yalnızca kendisine|Kirli su, balıkların ve öteki canlıların yaşamını bozar.|fish
    Çiçekleri koparmak yerine fotoğrafını çekmek neden daha iyidir?|Çiçek yaşar, başkaları da görür|Fotoğraf daha güzel kokar;Fotoğraf çekince çiçek daha çabuk büyür;Fotoğraf çiçeği sular|Koparılan çiçek solar, tohum veremez.|flower
    Mahalledeki eski köprünün korkuluğu kırılmış. Bunu hangi kuruma bildirmek uygundur?|Belediyeye|Oyuncak mağazasına;Spor kulübüne;Fırına|Şehirdeki ortak yapıların bakımıyla belediye ilgilenir.|construction
    Hangi afiş sözü doğal güzellikleri korumaya çağırır?|“Ormanı koru, nefesini koru!”|“Çiçek topla, evini süsle!”;“Çöpünü bırak, rüzgâr götürsün!”;“Ateşini yak, keyfine bak!”|Ormanlar havayı temizler ve canlılara yuva olur.|evergreen
    Ela “Tek başıma bir şey değiştiremem.” diyor. Ona hangi yanıtı verirsin?|“Herkes küçük bir şey yapsa çok şey değişir.”|“Haklısın, hiç uğraşma.”;“Doğru, böyle işleri yalnızca büyükler çözebilir.”;“Çöpünü sen de yere at.”|Küçük davranışlar birleşince büyük yarar sağlar.
    Aşağıdaki davranışlardan hangisi hem doğayı hem tarihî mekânı korur?|Çöpümüzü yanımızda götürmek|Duvarlara tırmanmak;Kayalardan parça koparmak;Merdivenlere resim yapmak|Temizlik iki alanda da en temel sorumluluktur.|backpack
    Yakındaki parka arabayla değil bisikletle giden Yaman iki yarar sağladı. Bunlar hangileridir?|Havayı kirletmedi ve spor yaptı|Yolu uzattı ve yoruldu;Yakıt harcadı ve hızlandı;Trafiği artırdı ve bekledi|Kısa yolda yürümek ya da bisiklete binmek doğaya iyi gelir.|bicycle
    Sanal müze gezisi yaptıktan sonra gerçek müzeye giden bir çocuk ne yapmalıdır?|Oradaki kurallara uymalı|Eserleri elleyerek incelemeli;Koşarak dolaşmalı;Yüksek sesle bağırmalı|Müze kuralları eserleri ve ziyaretçileri korur.|classical`), ...sira(`
    Eski bir çeşmeyi korumak için yapılacakları sırala.|Çeşmeyi incele > Sorunu not et > Belediyeye bildir > Sonucu takip et|Sorunu fark eder, ilgili kuruma iletiriz.|fountain`), ...dy(`
    +Göl, dağ ve orman da ülkemizin hazinelerindendir.|Doğal güzellikler ülkemizin değerli varlıklarıdır.`, 'mountain')],
  'hb3-a4-cumhuriyet': [...sec(`
    29 Ekim’i her yıl neden kutlarız?|Cumhuriyetin ilan edildiği gün olduğu için|Okulların açıldığı gün olduğu için;Yeni yılın ilk günü olduğu için;Meclisimizin ilk kez açıldığı gün olduğu için|Cumhuriyetin ilanını Meclis bu günde kabul etti.|trflag
    Ülkemizle ilgili önemli kararları alan ve devleti yöneten kişi kimdir?|Cumhurbaşkanı|Muhtar;Okul müdürü;Belediye işçisi|Cumhurbaşkanı devletin düzenli yönetilmesini sağlar.
    Halkın sorununu meclise taşımak hangi görevlinin işidir?|Milletvekilinin|Bakkalın;Sınıf başkanının;Muhtarın|Milletvekilleri halkı mecliste temsil eder.|raisedhand
    Sağlık alanındaki çalışmaları yürüten bakan kime bağlı olarak görev yapar?|Cumhurbaşkanına|Muhtara;Okul müdürüne;Hastane doktoruna|Bakanlar kendi alanlarında, Cumhurbaşkanına bağlı çalışır.
    Vatandaşların hakları hangi belgede yazar?|Anayasada|Takvimde;Haritada;Oyun kitabında|Anayasa devletin yapısını ve vatandaşların haklarını belirler.|scroll
    “Milletin yöneticilerini oy vererek belirlemesine ___ denir.” Boşluğa hangisi gelir?|seçim|bayram;gezi;ders|Seçimde herkes oyunu kullanır ve sonuç buna göre belirlenir.|memo
    Bir köyün işleriyle ilgilenen, köyün yönetiminden sorumlu kişi kimdir?|Muhtar|Milletvekili;Bakan;Cumhurbaşkanı|Muhtar, mahalle ya da köyün yönetiminden sorumludur.|houses
    Sınıf başkanı seçimi ile ülkedeki seçimlerin ortak yanı nedir?|İkisinde de oy kullanılır|İkisini de öğretmen kazanır;İkisi de her gün yapılır;İkisinde de yalnız bir aday olur|Oy kullanarak bizi temsil edecek kişiyi seçeriz.
    Egemenliğin millete ait olması ne demektir?|Yönetimde söz sahibi milletin olması|Kararları tek bir ailenin alması;Yönetimin başka ülkede olması;Kimsenin kurallara uymaması|Millet, seçimle yöneticilerini belirleyerek söz sahibi olur.|friends
    Aşağıdakilerden hangisi cumhuriyetin yurttaşlara verdiği bir haktır?|Seçimde aday olabilmek|Her gün tatil yapmak;Vergi vermemek;Trafik kurallarına uymamak|18 yaşını dolduran yurttaşlar seçimlerde oy kullanabilir ve aday olabilir.
    Meclisimizin açılışını hangi millî bayramda kutlarız?|23 Nisan|29 Ekim;19 Mayıs;30 Ağustos|Meclisin açıldığı 23 Nisan’ı Ulusal Egemenlik ve Çocuk Bayramı olarak kutlarız.|balloon`), ...dy(`
    -Cumhuriyette yöneticilik babadan çocuğa geçer.|Cumhuriyette yöneticileri halk seçimle belirler.`, 'trflag')],
  'hb3-a4-cumhuriyet-dy': [...sec(`
    Elif “Cumhuriyette herkes aynı düşünmek zorundadır.” yazdı. Cümle nasıl düzeltilir?|Herkes düşüncesini özgürce söyler|Yalnız büyükler düşünür;Herkes düşüncesini gizli tutmalıdır;Düşünceler oylanmaz|Cumhuriyet özgürlük ve eşitlik üzerine kurulmuştur.|pencil
    Ülkemizin yönetimini araştırıyorsun. Hangi kaynak en güvenilirdir?|Resmî kurumların yayınları|Kimin yazdığı belirsiz bir yorum;Bir oyunun reklamı;Komşu çocuğunun tahmini|Resmî kurumlar doğru ve güncel bilgi verir.|books
    Oy verme yaşında olmayan çocuklar yönetime nasıl katkı sağlayabilir?|Okul seçimlerine katılıp görüş bildirerek|Sandıkta büyüklerin yerine oy atarak;Kurallara uymayarak;Hiçbir konuyla ilgilenmeyerek|Okulda söz almak ve oy kullanmak bizi yurttaşlığa hazırlar.|raisedhand
    Hangi cümlede bir yanlış vardır?|Meclis bir spor kulübüdür|Bayrağımızda ay ve yıldız vardır;Anayasa en üst yasadır;Seçimde oy kullanılır|Mecliste ülkemizin geleceğiyle ilgili çalışmalar yapılır.
    Sınıf oylamasında istediğin aday kazanmadı. Cumhuriyetin değerlerine uygun davranış hangisidir?|Sonuca saygı duymak|Oyları saklamak;Seçilenle konuşmamak;Oylamayı yok saymak|Seçim sonucuna saygı göstermek eşitliğin gereğidir.|handshake
    Cumhuriyet döneminde kadınlar yönetime katılmak için hangi hakkı kazandı?|Seçme ve seçilme hakkını|Vergi vermeme hakkını;Kurallara uymama hakkını;Okula gitmeme hakkını|Kadınlar da oy verip aday olabildi, yönetime katıldı.
    Baran iki cümle yazdı: “Halk yöneticisini seçer.” ve “Milletvekili meclistedir.” Baran için ne söylenir?|İki cümlesi de doğru|Yalnız ilk cümlesi doğru;Yalnız ikinci cümlesi doğru;İki cümlesi de yanlış|Halk oy verir, seçilen milletvekilleri mecliste çalışır.
    Araştırma raporuna “Kaynaklar” bölümü eklemek neden gereklidir?|Bilginin nereden alındığını göstermek için|Raporu daha renkli yapmak için;Raporun daha uzun ve daha kalın görünmesi için;Raporu saklamak için|Kaynağı yazınca okuyan bilginin doğruluğunu inceleyebilir.|notebook
    Cumhuriyet Bayramı töreninde hangi davranış güne yakışır?|İstiklâl Marşı’nı saygıyla söylemek|Marş sırasında arkadaşımızla konuşmak;Tören bitmeden bağırmak;Bayrağı yere bırakmak|Törenlerde millî değerlerimize saygı gösteririz.|trflag
    “Cumhuriyet, eşitlik ve ___ üzerine kuruludur.” Boşluğa hangisi gelir?|özgürlük|korku;yarış;şans|Cumhuriyette insanlar eşittir, düşüncelerini söyleyebilir.
    Bir öğrenci “Atatürk cumhuriyeti ilan etti, sonra halk hiç oy kullanmadı.” dedi. Yanlış olan bölüm hangisidir?|Halkın oy kullanmadığı bölümü|Atatürk’ün cumhuriyeti ilan ettiği bölümü;Cümlenin tamamı|Cumhuriyetin temelinde halkın seçimle yönetime katılması vardır.
    Meclisteki kararlar kimin yararı için alınır?|Bütün milletin|Yalnız bir kişinin;Yalnız bir mahallenin;Yalnız bir takımın|Milletvekilleri bütün halkı temsil eder.|globe`), ...dy(`
    +Halk seçimlerde oy vererek yönetimde söz sahibi olur.|Oy kullanmak yurttaşların hem hakkı hem görevidir.`, 'trflag')],
  'hb3-a4-ataturkun-kisiligi': [...sec(`
    Manastır Askerî İdadisindeki arkadaşı Ömer Naci, Atatürk’te hangi sevgiyi geliştirdi?|Edebiyat ve hitabet sevgisini|Yüzme sevgisini;Yemek yapma sevgisini;Resim ve heykel yapma sevgisini|Hitabet, topluluk önünde etkili konuşma sanatıdır.|microphone
    Atatürk yazları tatilde bile yabancı dil çalıştı. Bu onun hangi yönünü gösterir?|Çalışkanlığını|Unutkanlığını;Aceleciliğini;Kararsızlığını|Zamanını boşa harcamaz, öğrenmeye önem verirdi.|book
    Atatürk, Millî Mücadele’de hangi amaç için çalıştı?|Milletimizin bağımsızlığı için|Büyük bir saray yaptırmak için;Yeni bir spor bulmak için;Yeni denizler keşfetmek için|Millî Mücadele, Türk milletinin bağımsızlığı için yapıldı.|trflag
    “Bir olayın nedenini araştırır, sonucunu düşünürdü.” Bu hangi özelliktir?|Analitik düşünme|Sanatseverlik;Misafirperverlik;Cömertlik|Analitik düşünen kişi olaylar arasında neden sonuç ilişkisi kurar.|magnifier
    Atatürk’ün yeni alfabeyi halka tanıtması en çok neyi kolaylaştırdı?|Okuma yazma öğrenmeyi|Yolculuk yapmayı;Yemek pişirmeyi;Bina yapmayı|Yeni harfler, Türkçeye uygun ve öğrenmesi kolay harflerdi.|abc
    Atatürk’ü örnek alan bir öğrenci zor bir ödevde nasıl davranır?|Yılmadan yeniden dener|Ödevi hemen bırakır;Başkasına yaptırır;Yarına erteleyip unutur|Azimli kişi zorlukta vazgeçmez.|pencil
    Atatürk’ün “Yurtta barış, dünyada barış.” sözü bize neyi öğütler?|İnsanlarla iyi geçinmeyi|Yalnız kendimizi düşünmeyi;Tartışmayı büyütmeyi;Kimseyle konuşmamayı|Barış, hem ülkemizde hem dünyada huzur demektir.|earth
    “Zor günlerde bile çözümün bulunacağına inanırdı.” Bu cümle hangi özelliği anlatır?|Olumlu bakış açısını|Disiplinli çalışmayı;Sanat sevgisini;Kalabalığı sevmesini|Umudunu yitirmeyen kişi olumlu bakar.|sunrise
    Hangi davranış Atatürk’ün adaletli olmasına örnek gösterilebilir?|Haksızlığa karşı çıkması|Fransızca öğrenmesi;Fabrika açması;Şiir okumayı sevmesi|Adaletli kişi herkesin hakkını korur.|balance
    Atatürk ülkemizin fabrikaları olmasını neden istedi?|Ülkemiz kendi üretimini yapsın diye|İnsanlar tarlada hiç çalışmasın diye;Şehirler daha gürültülü olsun diye;Okullar kapansın diye|Fabrikalar ülkenin ekonomisini güçlendirir.|factory
    İki özellik: Sözünde durur, dürüst davranır. Bunlar Atatürk’ün hangi yönünü anlatır?|Doğru ve güvenilir olmasını|İleri görüşlü olmasını;Sporu sevmesini;Çok yönlü olmasını|Sözünde duran kişiye insanlar güvenir.|handshake`), ...dy(`
    +Atatürk sanata ve sanatçılara değer verirdi.|Sanatın gelişmesi için yenilikler yaptı, sanatçıları destekledi.
    -Atatürk ülkemiz için yaptığı işleri hiç plan yapmadan gerçekleştirdi.|Atatürk ileri görüşlüydü, uzun vadeli planlar yapardı.`, 'star')],
  'hb3-a4-birlikte-gucluyuz': [...sec(`
    Karşı köyde yangın çıktı, evler zarar gördü. Birlik içindeki bir toplum ne yapar?|İhtiyaçları toplayıp köye ulaştırır|Köyün yolunu kapatır;Haberi değiştirip yayar;Yardımı yalnız görevlilerden bekler|Zor günde birbirimize destek olmak dayanışmadır.|package
    Voleybol millî takımımız maçı kaybetti. Birlik duygusuna uygun söz hangisidir?|“Emeğiniz için teşekkürler, yanınızdayız.”|“Kazanamadınız, artık maçlarınızı izlemem.”;“Zaten hiç kazanamazsınız.”;“Başka takımı tutacağım.”|Birlik, yalnız kazanınca değil her zaman yanında olmaktır.|ball
    10 Kasım’da nasıl bir tören yapılır?|Atatürk’ü saygıyla andığımız bir tören|Şarkılı, danslı, neşeli bir bayram kutlaması;Bilgi yarışması ödül töreni;Spor şenliği|10 Kasım, Atatürk’ü andığımız gündür.
    Bir projede emeği geçenler karşılık beklemeden çalışıyor. Bu çalışmanın adı nedir?|Sosyal sorumluluk projesi|Ücretli satış kampanyası;Televizyon reklam çekimi;Okullar arası oyun turnuvası|Gönüllüler toplum için severek çalışır.|handshake
    Yerli ve millî uydumuzun uzaya gönderilmesi neden gururlandırır?|Kendi bilgi ve emeğimizle üretildiği için|Gökyüzünde geceleri çok parlak göründüğü için;Uzayda yalnız kalmadığı için;Başka bir ülke hazırladığı için|Kendi teknolojimizi üretmek ülkemizi güçlendirir.|satellite
    Sınıfınız 15 Temmuz için bir resim sergisi açacak. Hangi resim konuya en uygundur?|El ele tutuşmuş insanlar ve bayrak resmi|Deniz altındaki balıklar resmi;Karda kayan çocuklar ve kardan adam resmi;Meyve dolu bir sepet resmi|Demokrasi ve Millî Birlik Günü’nde milletçe bir oluşumuzu hatırlarız.|artist
    Okulun bahçe duvarı zarar gördü. Öğrenciler, veliler ve öğretmenler birlikte onardı. Bu ne kazandırdı?|Dayanışma bağı güçlendi|Okul küçüldü;Dersler iptal oldu;Herkes birbirinden uzaklaştı|Ortak amaç için çalışınca sevgi ve saygı artar.|school
    Hangi örnek yardımseverliğe değil, millî bir değere saygıya örnektir?|İstiklâl Marşı okunurken hareketsiz durmak|Hasta olan bir komşuya sıcak çorba götürmek;Aç bir kediyi doyurmak;Yere düşen birini kaldırmak|İstiklâl Marşı ve bayrağımız millî değerlerimizdendir.|trflag
    Gazi bir komşunu ziyaret ettin. Ona nasıl davranmalısın?|Saygılı davranıp teşekkür etmeliyim|Sözünü kesip kendi oyunumu anlatmalıyım;Hiç konuşmadan çıkmalıyım;Anılarıyla alay etmeliyim|Gaziler vatanımız için fedakârlık yapmıştır.|heart
    “El ele verince ___ kolaylaşır.” Boşluğa hangisi gelir?|zor işler|bulutlar;rakamlar;renkler|Birlikte çalışmak işleri hafifletir.
    Alper Gezeravcı uzayda ne yaptı?|Bilimsel deneyler yaptı|Futbol maçı yönetti;Bahçe düzenledi;Bina yaptı|Ülkemizin hazırladığı deneyleri uzayda gerçekleştirdi.|rocket`), ...dy(`
    +Mutlu günleri paylaşmak da birlik duygumuzu güçlendirir.|Sevinçler de üzüntüler de paylaşıldıkça bağlarımız güçlenir.
    -Afette zarar görenlere yalnız akrabaları yardım etmelidir.|Milletçe birlikte hareket eder, ihtiyaç sahiplerine destek oluruz.`, 'handshake')],
  'hb3-a4-toren-hazirligi': [...sira(`
    29 Ekim için sınıf süslemeyi sırala.|Süsleme planı yap > Bayrak ve kâğıtları hazırla > Süsleri as > Yerleri topla|Önce plan yapar, iş bitince ortalığı toparlarız.|trflag
    Törende şiir okumayı sırala.|Şiirini seç > Ezberle > Provada oku > Törende okuyup selam ver|Prova, törende rahat olmamızı sağlar.|microphone
    Gaziyi törene davet etmeyi sırala.|Davet kartını yaz > Kartı ulaştır > Kapıda karşıla > Yerine kadar eşlik et|Konuklarımızı saygıyla ağırlarız.|memo
    Bayram panosu hazırlamayı sırala.|Konuyu seç > Yazı ve resim topla > Kartona yerleştir > Panoya as|Önce ne anlatacağımızı belirleriz.|framed
    Millî maçı sınıfça izlemeyi sırala.|Fikrini öğretmenine söyle > İzin çıkınca yeri belirle > Sınıfı bayraklarla süsle > Maçı birlikte izle|Birlikte izlemek birlik duygumuzu güçlendirir.|television`), ...sec(`
    Törenden önce neden prova yapılır?|Eksikleri görüp düzeltmek için|Töreni kısaltmak için;Konukları eve göndermek için;Görevleri iptal etmek için|Provada aksayan yanları fark ederiz.|theater
    Tören görevleri nasıl paylaşılmalıdır?|İlgi ve yeteneğe göre|Yalnız boy uzunluğuna göre;Hiç konuşulmadan;Hepsi bir kişiye verilerek|Şiiri seven okur, çizmeyi seven afiş hazırlar.|friends
    23 Nisan töreninde hangi gösteri güne uygundur?|Çocukların halk oyunları gösterisi|Evcil hayvanlar için koşu yarışması;Araba yarışı;Yemek satışı|23 Nisan’da çocuklar coşkulu gösteriler hazırlar.|balloon
    Törende kullanılacak kıyafetler konusunda kime danışılır?|Öğretmenimize|Tanımadığımız birine;Reklam afişine;Hiç kimseye|İçerik ve kıyafetler için öğretmenimizin onayını alırız.|teacher
    Prova günü iki öğrenci aynı anda sahneye çıktı. Bu sorun nasıl önlenir?|Sıra listesi hazırlayarak|Işıkları kapatarak;Töreni iptal ederek;Müziği yükselterek|Akış listesi, herkesin ne zaman çıkacağını gösterir.|calendar
    Tören sırasında İstiklâl Marşı okunuyor. Nasıl durursun?|Dik, sessiz ve hareketsiz|Arkadaşımla konuşarak;Yürüyerek;Oturup kitap okuyarak|Marşımıza saygımızı duruşumuzla gösteririz.|trflag
    Etkinliklere karar vermeden önce hangi adım yapılır?|Fikirlerin yazılması|Törenin kutlanması;Provanın yapılması;Konukların uğurlanması|Önce fikirler toplanır, içlerinden uygun olanlar seçilir.|bulb
    Şiir okuyacak Işıl heyecanlandı ve sözleri unuttu. Arkadaşları nasıl destek olur?|Sakinleştirip yeniden denemesini bekler|Kendi aralarında gülüp onu taklit eder;Sormadan hemen yerine geçer;Onu sahneden aşağı indirir|Dayanışma, birbirimizi yüreklendirmektir.
    Bayram kutlaması bitti, bahçede çöpler kaldı. Tören ekibinin son işi ne olmalıdır?|Bahçeyi birlikte temizlemek|Çöpleri yarına bırakmak;Çöpleri duvarın dibine itmek;Hemen eve gitmek|Çevremizi temiz bırakmak da görevimizdir.|broom
    18 Mart töreninde hangi duygular öne çıkar?|Saygı ve minnet|Korku ve öfke;Kıskançlık;İlgisizlik|18 Mart’ta şehitlerimizi saygıyla anarız.|tulip
    Anı defterine 19 Mayıs için bir sayfa ayırdın. Hangi not bu sayfaya uygundur?|“Gençlerin gösterilerini izledik.”|“Meclisin açılışını kutladık.”;“Cumhuriyetin ilanını kutladık.”;“Okulun ilk gününü yaşadık.”|19 Mayıs gençlik ve spor bayramımızdır, Atatürk’ü de anarız.|notebook`), ...dy(`
    +Törende görev almayanlar da sessizce izleyerek katkı sağlar.|İyi bir izleyici olmak görevlilere saygıdır.
    -Millî bayramlarda bayrağımızı asmaya gerek yoktur.|Millî bayramlarda evlerimizi ve okullarımızı bayrağımızla donatırız.`, 'trflag')],
}
