/** 4. SINIF SOSYAL BİLGİLER · 7. ada (Küresel Bağlantılar) ek soruları */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const SB4A7: Record<string, Gen[]> = {
  'sb4-a7-komsularimiz': [...sec(`
    Kara sınırımızın en uzun olduğu komşumuz hangisidir?|Suriye|Yunanistan;Gürcistan;Bulgaristan|Suriye güneyimizde uzun bir sınır boyunca yer alır.
    Kapıkule Sınır Kapısı’ndan çıkan bir otobüs hangi ülkeye girer?|Bulgaristan|Irak;Gürcistan;İran|Kapıkule, Edirne’dedir ve Bulgaristan’a açılır.|bus
    Artvin’deki Sarp Sınır Kapısı bizi hangi ülkeye bağlar?|Gürcistan|Yunanistan;Suriye;Irak|Gürcistan kuzeydoğu komşumuzdur.
    İran’a gidecek bir tır hangi sınır kapısını kullanabilir?|Gürbulak|Kapıkule;İpsala;Sarp|Gürbulak, Ağrı’dadır ve İran’a açılır.|truck
    Habur Sınır Kapısı’ndan hangi komşumuza geçilir?|Irak|Bulgaristan;Gürcistan;Yunanistan|Irak güneydoğumuzdadır.
    Atatürk’ün doğduğu Selanik bugün hangi komşumuzdadır?|Yunanistan|Bulgaristan;Gürcistan;Suriye|Selanik o yıllarda Osmanlı Devleti’nin şehriydi.
    Dilucu Sınır Kapısı, Azerbaycan’ın hangi bölgesine açılır?|Nahçıvan|Bakü;Batum;Selanik|Azerbaycan’la Iğdır’dan, Nahçıvan yoluyla komşuyuz.
    “İki devlet, bir millet” sözü hangi ülkeyle dostluğumuzu anlatır?|Azerbaycan|Bulgaristan;Yunanistan;Irak|Ortak dilimiz, tarihimiz ve kültürümüz vardır.|handshake
    Karadeniz kıyısındaki Batum şehri hangi komşumuzdadır?|Gürcistan|İran;Bulgaristan;Suriye|Batum, Sarp Sınır Kapısı’na çok yakındır.
    Kuzeybatımızdaki iki komşu ülke hangileridir?|Yunanistan ve Bulgaristan|Irak ve Suriye;İran ve Irak;Azerbaycan ve Gürcistan|İkisinin de sınır kapıları Edirne’dedir.`), ...dy(`
    +Ortak tarihimiz nedeniyle komşu ülkelerde Türk eserleri görebiliriz.|Örneğin Bulgaristan’da Osmanlı döneminden camiler vardır.
    -Komşu ülkeler birbirinden hiçbir ürün almaz.|Komşu ülkeler ticaret yaparak ihtiyaçlarını karşılar.`)],

  'sb4-a7-komsu-mu': [...sec(`
    Bir ülkenin komşumuz olması için ne gerekir?|Sınırımızın ortak olması|Dilimizin aynı olması;Bayrağının kırmızı olması;Çok büyük olması|Ortak sınırı olan ülkeler birbirine komşudur.
    İtalya ile aramızda deniz ve başka ülkeler var. İtalya için ne söylenir?|Kara komşumuz değildir|En uzun sınırımız onunladır;Doğu komşumuzdur;Güney komşumuzdur|İtalya ile ortak kara sınırımız yoktur.|pizza
    Hangi üçlünün tamamı kara komşumuzdur?|İran, Irak, Suriye|İran, Çin, Irak;Suriye, Mısır, Irak;Yunanistan, İtalya, İran|Bu üç ülke doğumuzda ve güneyimizdedir.
    Hangi grupta komşumuz olmayan bir ülke vardır?|Bulgaristan, Rusya, İran|Yunanistan, Bulgaristan, Irak;Gürcistan, İran, Suriye;Irak, Suriye, Azerbaycan|Rusya Karadeniz’in karşı kıyısındadır, kara sınırımız yoktur.
    Hem Karadeniz’e kıyısı hem Türkiye’ye kara sınırı olan ülke hangisidir?|Gürcistan|Irak;Suriye;İran|Gürcistan, Karadeniz kıyısının doğu ucunda bize komşudur.
    Kara komşumuz olmayan ama kültürü ve dili bize çok yakın olan ülke hangisidir?|Özbekistan|İran;Yunanistan;Bulgaristan|Özbekistan bir Türk Cumhuriyeti’dir, sınırımız yoktur.
    Bora trenle başka hiçbir ülkeden geçmeden bir ülkeye vardı. Bora nereye gitmiş olabilir?|Bulgaristan’a|Almanya’ya;Fransa’ya;Hindistan’a|Yalnızca komşu ülkeye arada başka ülke olmadan gidilir.|train
    Komşularımızla iyi geçinmek ülkemize ne kazandırır?|Barış ve ticaret|Daha uzun geceler;Daha soğuk kışlar;Daha yüksek dağlar|Dost ülkeler birbirine güvenir ve yardım eder.|handshake`), ...dy(`
    -Haritada yakın görünen her ülke kara komşumuzdur.|Kara komşusu olmak için ortak kara sınırı gerekir.`)],

  'sb4-a7-farkli-kulturler': [...sec(`
    Japonlar selamlaşırken ne yapar?|Eğilerek selam verir|Dil çıkarır;Ayağını yere üç kez vurur;Şapka fırlatır|Bu selama Japonya’da “ojigi” denir.
    Kâğıdı katlayarak kuş, çiçek gibi biçimler yapma sanatı hangisidir?|Origami|Seramik;Heykel;Dokuma|Origami, Japon kültürünün tanınan sanatlarındandır.
    Hindistan’da bir yemeğe davetlisin. Orada sol elle yemek hoş karşılanmıyor. Ne yaparsın?|Sağ elimle yerim|Aldırmadan devam ederim;Yemeğe gülerim;Ev sahibini uyarırım|Gittiğimiz yerin geleneklerine saygı duyarız.
    Tayland’da insanlar iki avucunu birleştirip hafifçe eğiliyor. Bu davranış nedir?|Selamlaşma|Yarışma;Oyun;Ders anlatma|Her toplumun selamlaşma biçimi farklı olabilir.
    Yabancı bir konuğa kültürümüzü tanıtmak için ne ikram edebiliriz?|Türk kahvesi ve lokum|Suşi ve kiraz çiçeği;Pizza ve makarna;Gulaş ve ekmek|Konuğa ikram, Türk konukseverliğinin parçasıdır.|teapot
    Farklı bir ülkenin yemeğini ilk kez görüyorsun. Hangi söz saygılıdır?|“İçinde neler var, merak ettim.”|“Bu da yenir mi hiç?”;“Çok garip, istemem!”;“Bizim yemeğimiz dururken bu ne?”|Merak edip sormak kültürleri tanımanın güzel yoludur.
    Japonya’da yemek çubukla, bizde çatalla yenir. Bu durumdan ne çıkarırız?|Alışkanlıklar değişebilir|Çubukla yemek yanlıştır;Herkes aynı biçimde yer;Çatal, çubuktan daha üstündür|Farklı olmak yanlış olmak demek değildir.
    Macaristan’da oynanan ugroiskola oyunu seksek oyununa benzer. Bu bize neyi gösterir?|Uzak ülkelerin oyunları benzeyebilir|Bütün oyunları Macarlar bulmuştur;Macarlar komşumuzdur;Oyunların kuralı yoktur|Dünyanın birçok yerinde çocuklar benzer oyunlar oynar.
    Bir ülkenin kültürünü tanımak için hangisine bakmak uygundur?|Halk danslarına ve müziğine|Bulutlarına;Dağlarındaki taşların rengine;Yağmur sayısına|Dans, müzik, yemek ve bayramlar kültürün parçasıdır.|music
    Başka ülkeden gelen arkadaşın dilimizi yeni öğreniyor. Ona nasıl yardım edersin?|Yavaş ve açık konuşurum|Sözlerine gülerim;Öğrenene kadar konuşmam;Hızlı konuşurum|Sabırlı davranmak onun öğrenmesini kolaylaştırır.`), ...sira(`
    Başka bir kültürü tanıma çalışmasını sırala.|Merak ettiğin ülkeyi seç > Yaşamını araştır > Bizimkiyle karşılaştır > Benzerlikleri anlat|Karşılaştırmak için önce bilgi toplanır.|globe`), ...oku(`Misafir Aiko||Japonya’dan gelen Aiko, Aydın’daki eve girerken ayakkabılarını çıkardı. Ev sahibi Elif şaşırdı: “Biz de çıkarırız!” Aiko gülümsedi: “Bizde de öyledir.” Akşam sofrada Aiko ilk kez tarhana çorbası içti, Elif de Aiko’dan eğilerek selam vermeyi öğrendi.`, `
    İki kültürün ortak yönü hangisidir?|Eve girerken ayakkabı çıkarmak|Sofrada tarhana çorbası içmek;Eğilerek selam vermek;Aynı dili konuşmak|İki arkadaş bu benzerliği görünce sevindi.
    Aiko ile Elif birbirine ne kazandırdı?|Yeni bir kültürü tanımayı|Birlikte oynanacak yeni bir oyuncağı;Yeni bir evi;Yeni bir okulu|İkisi de ötekinin geleneğinden bir şey öğrendi.`)],

  'sb4-a7-dunya-cocuklari': [...sec(`
    Hangi bayramımızda dünyanın birçok ülkesinden çocuklar Türkiye’ye gelir?|23 Nisan|30 Ağustos;29 Ekim;19 Mayıs|Bu bayram Atatürk’ün çocuklara armağanıdır.|balloon
    Finlandiya’da yazın bazı günler güneş hiç batmaz. Oradaki çocuklar için hangisi doğrudur?|Akşam da aydınlıkta oynayabilirler|Hiç uyumazlar;Yaz boyunca hiç dışarı çıkamazlar;Gündüzleri fenerle dolaşırlar|Bu olaya “gece güneşi” denir.|sun
    Başka ülkeden bir arkadaşa mektup yazacaksın. Hangi bilgiyi yazmak uygun değildir?|Evimin açık adresini|Sevdiğim oyunları;Şehrimin tarihî yerlerini;En sevdiğim yemeği|Kişisel bilgilerimizi tanımadıklarımızla paylaşmayız.|memo
    Japonya’da ilkbaharda insanlar çiçekli ağaçların altında piknik yapar. Bu ağaç hangisidir?|Kiraz|Çam;Zeytin;Palmiye|Kiraz çiçeklerine Japoncada “sakura” denir.|cherryblossom
    Farklı ülkelerden çocuklar aynı şarkıyı kendi dilinde söylüyor. Bu etkinlik neyi gösterir?|Müziğin insanları birleştirdiğini|Dillerin aynı olduğunu;Bütün ülkelerin komşu olduğunu;Şarkıların unutulduğunu|Diller farklı olsa da duygular ortaktır.|music
    Kuraklık yaşayan bir ülkedeki çocukların en acil ihtiyacı hangisidir?|Temiz su|Bilgisayar oyunu;Kalın mont;Kar küresi|Temiz su, sağlıklı yaşam için zorunludur.|droplet
    TİKA başka ülkelerde okul, hastane ve su kuyusu yapımını destekler. Bu çalışma neye örnektir?|Ülkeler arası yardımlaşmaya|Ülkeler arası spor yarışına;Tatil planlamaya;Reklam yapmaya|TİKA, Türkiye’nin yardım ve iş birliği kurumudur.|hug
    Hangi sorun bütün dünya çocuklarını ilgilendirir?|Denizlerin kirlenmesi|Sokağımızdaki lambanın yanmaması;Kalemimin ucunun kırılması;Sınıfımızın tahtasının eskimesi|Denizler ülkeleri birbirine bağlar, kirlilik yayılır.|earth
    “Merhaba” sözünü beş dilde öğrenen Can ne kazanır?|Yeni arkadaşlarla kolay tanışır|Derslerini hiç yapmaz;Kendi dilini kısa sürede unutur;Artık kimseyle konuşmaz|Birkaç sözcük bile dostluğa kapı açar.|wave
    Olimpiyat oyunlarına birçok ülkeden sporcu katılır. Bu oyunların amacı hangisidir?|Dostça yarışmak|Ülkeleri ayırmak;Sınırları değiştirmek;Ürün satmak|Spor, farklı ülkelerden insanları buluşturur.|running`), ...dy(`
    +Dünyanın her yerinde çocuklar oyun oynamayı sever.|Oyunların adı değişse de sevinci ortaktır.
    -Bütün ülkelerde okullar aynı gün açılır.|Okul takvimi ülkeden ülkeye değişebilir.`), ...oku(`Dört Bayrak||Okulda çocuk şenliği vardı. Macar çocuklar halk dansı yaptı, Azerbaycanlı çocuklar şarkı söyledi, Finlandiyalı çocuklar göllerini resimlerle anlattı. Türk çocuklar da zeybek oynadı. En sonunda hepsi el ele tek bir halka oldu.`, `
    Şenlikte ülkesini resimlerle anlatanlar kimlerdi?|Finlandiyalı çocuklar|Macar çocuklar;Azerbaycanlı çocuklar;Türk çocuklar|Finlandiya’da çok sayıda göl vardır.
    Çocukların sonunda tek halka olması neyi anlatır?|Dostluğu|Yarışı;Ayrılığı;Yorgunluğu|El ele tutuşmak birlik ve barışı anlatır.
    Zeybek hangi ülkenin kültürünü tanıtıyor?|Türkiye|Macaristan;Finlandiya;Azerbaycan|Zeybek, Ege yöremizin halk oyunudur.`)],

  'sb4-a7-dunya-baskentleri': [...sec(`
    Özbekistan’ın başkenti hangisidir?|Taşkent|Bişkek;Astana;Aşkabat|Özbekistan bir Türk Cumhuriyeti’dir.
    Bişkek hangi ülkenin başkentidir?|Kırgızistan|Kazakistan;Türkmenistan;Özbekistan|Kırgızistan, Orta Asya’da bir Türk Cumhuriyeti’dir.
    Kazakistan’a gidip başkentini gezeceksin. Hangi şehre gidersin?|Astana|Taşkent;Bakü;Aşkabat|Kazakistan, yüz ölçümü en geniş Türk Cumhuriyeti’dir.|airplane
    Aşkabat, Taşkent ve Astana’nın ortak yönü nedir?|Türk Cumhuriyetlerinin başkentleridir|Avrupa’daki adalardır;Kara sınırımızın olduğu ülkelerdir;Türkiye’nin illeridir|Üçü de Orta Asya’daki Türk Cumhuriyetlerindedir.
    Kuzey Kıbrıs Türk Cumhuriyeti’nin başkenti hangisidir?|Lefkoşa|Batum;Budapeşte;Bakü|KKTC, 15 Kasım 1983’te kurulmuştur.
    Gulaş yemeğiyle tanınan Macaristan’ın başkenti hangisidir?|Budapeşte|Helsinki;Roma;Londra|Macaristan bir Avrupa ülkesidir.
    Göller ülkesi olarak bilinen Finlandiya’nın başkenti hangisidir?|Helsinki|Budapeşte;Paris;Moskova|Finlandiya, Avrupa’nın kuzeyindedir.
    Hangi eşleştirme yanlıştır?|Türkmenistan – Bişkek|Azerbaycan – Bakü;Özbekistan – Taşkent;Kazakistan – Astana|Türkmenistan’ın başkenti Aşkabat’tır.
    Bir ülkenin meclisi ve bakanlıkları genellikle hangi şehirde bulunur?|Başkentinde|En eski şehrinde;En sıcak şehrinde;Sınırdaki şehrinde|Başkent, ülkenin yönetildiği şehirdir.|classical`), ...dy(`
    -Bir ülkenin başkenti her zaman en kalabalık şehridir.|Türkiye’nin en kalabalık şehri İstanbul, başkenti Ankara’dır.
    +Her bağımsız devletin yönetildiği bir merkez vardır.|Bu merkeze başkent denir.`), ...sira(`
    Bir ülkenin başkentini araştırmayı sırala.|Ülkeyi seç > Atlasta ülkeyi bul > Başkentinin adını oku > Defterine yaz|Atlasta başkentler özel bir işaretle gösterilir.|map`)],

  'sb4-a7-kitalar-denizler': [...sec(`
    Olimpiyat bayrağındaki beş halka neyi temsil eder?|Beş kıtayı|Beş denizi;Beş sporu;Beş dili|İç içe halkalar kıtaların dostluğunu anlatır.
    Olimpiyat oyunları kaç yılda bir düzenlenir?|4|1;2;10|Yaz Olimpiyatları dört yılda bir yapılır.|medal
    Macaristan hangi kıtadadır?|Avrupa|Asya;Afrika;Amerika|Macaristan, Avrupa’nın ortalarında yer alır.
    Çevresi tamamen sularla kaplı kara parçasına ne denir?|Ada|Ova;Göl;Plato|Kıbrıs bir adadır.|island
    Japonya’da neden köprü ve gemi çok kullanılır?|Adalardan oluştuğu için|Çok sıcak olduğu için;Denizi olmadığı için;Çölle kaplı olduğu için|Adalar arasında ulaşım köprü ve gemilerle sağlanır.|ship
    Hangisi bir kıta adıdır?|Afrika|Almanya;Akdeniz;Ankara|Almanya ülke, Akdeniz deniz, Ankara şehirdir.
    İki kıta arasındaki dar deniz geçidine ne denir?|Boğaz|Irmak;Ova;Vadi|İstanbul Boğazı da Asya ile Avrupa’yı ayırır.
    Haritada denizin bir bölümü çok koyu mavi boyanmış. Burası için ne söylenir?|Daha derindir|Daha sıcaktır;Balığı daha azdır;Kıyıya daha yakındır|Derinlik arttıkça haritadaki mavi koyulaşır.|map
    Hangisi Türkiye’yi çevreleyen denizlerden değildir?|Kızıldeniz|Karadeniz;Ege Denizi;Akdeniz|Kızıldeniz, Ürdün’ün güneyindedir. Ülkemizin ona kıyısı yoktur.`), ...dy(`
    -Marmara Denizi, ülkemizin sınırları dışındadır.|Marmara Denizi bütünüyle Türkiye’nin içindedir.
    +Bir kıtada birçok ülke bulunabilir.|Avrupa, Asya ve Afrika’da onlarca ülke vardır.`), ...sira(`
    Küçükten büyüğe sırala.|Şehir > Ülke > Kıta > Dünya|Şehirler ülkede, ülkeler kıtada yer alır.|earth`)],

  'sb4-a7-komsu-dogru-yanlis': [...sec(`
    Kapıkule, Hamzabeyli ve İpsala sınır kapıları hangi ilimizdedir?|Edirne|Ağrı;Artvin;Hatay|Edirne hem Yunanistan’a hem Bulgaristan’a komşudur.
    Yolculuğu Iğdır’daki kapıdan yapıp Nahçıvan’a geçen biri hangi yönde ilerlemiştir?|Doğuya|Batıya;Kuzeybatıya;Güneybatıya|Nahçıvan, ülkemizin doğu sınırındadır.
    Bakü–Tiflis–Kars Demir Yolu hangi üç ülkeyi bağlar?|Azerbaycan, Gürcistan, Türkiye|İran, Irak, Türkiye;Bulgaristan, Yunanistan, Türkiye;Suriye, Irak, Türkiye|Bakü Azerbaycan’da, Tiflis Gürcistan’da, Kars Türkiye’dedir.|train
    Bakü–Tiflis–Ceyhan boru hattı ne taşır?|Petrol|Süt;İçme suyu;Zeytinyağı|Azerbaycan petrolü bu hatla Akdeniz kıyısına ulaşır.
    Sınır kapısındaki görevliler yolculardan ne ister?|Kimlik ya da pasaport|Okul karnesi;Market fişi;Kütüphane üyelik kartı|Ülkeye girip çıkanların kimliği denetlenir.
    Komşu bir ülkede büyük bir deprem oldu. Türkiye nasıl davranır?|Arama kurtarma ekibi gönderir|Haberleri kapatır;Sınırını değiştirir;Kendi işine bakıp hiç ilgilenmez|Zor günlerde yardımlaşmak dostluğu güçlendirir.
    Trabzon, Rize ve Artvin’den doğuya, kıyı boyunca gidersek hangi ülkeye varırız?|Gürcistan|Bulgaristan;Yunanistan;Suriye|Karadeniz kıyısından doğuya gidince Gürcistan’a ulaşılır.|car
    Komşu ülkeden gelen konuğun yöresel kıyafeti bizimkinden farklı. Hangisi söylenebilir?|Her ülkenin kendi kıyafeti olabilir|Konuk giyinmeyi hiç bilmiyordur;Bizim kıyafetimiz daha üstündür;Bütün ülkeler aynı kıyafeti giymelidir|Yöresel kıyafetler ülkelerin kültürünü tanıtır.
    Sınır komşuları arasında ticaret yapmanın kolaylığı nedir?|Yolun kısa olması|Paranın kullanılmaması;Ürünlerin bozulması;Sınırın kaldırılması|Yakın yere ürün taşımak daha az zaman ve yakıt ister.|truck`), ...sira(`
    Komşu ülkeye geziyi sırala.|Pasaport hazırlanır > Sınır kapısına gidilir > Belgeler gösterilir > Komşu ülkeye girilir|Belgesi olmayan yolcu sınırdan geçemez.
    Bakü’den gelen trenin yolunu sırala.|Bakü > Tiflis > Kars > Ankara|Tren Azerbaycan’dan Gürcistan’a, oradan Türkiye’ye gelir.|train`)],

  'sb4-a7-avrupa-asya': [...sec(`
    Türkiye’nin iki kıtada toprağı olması ona ne sağlar?|Kıtalar arasında köprü olmasını|Yalnız kış yaşamasını;Hiç denizi olmamasını;Yalnızca tek komşusunun olmasını|Asya ile Avrupa arasındaki yollar ülkemizden geçer.
    Olimpiyat bayrağında mavi halka Avrupa’yı, sarı halka Asya’yı gösterir. Japonya hangi halkadadır?|Sarı|Mavi;Siyah;Kırmızı|Japonya, Asya kıtasının doğusundadır.
    Kazakistan, Özbekistan ve Kırgızistan nerede yer alır?|Orta Asya’da|Kuzey Avrupa’da;Güney Afrika’da;Güney Amerika’da|Üçü de Orta Asya’daki Türk Cumhuriyetleridir.
    Hangi üçlünün tamamı Avrupa ülkesidir?|Finlandiya, Macaristan, Bulgaristan|Macaristan, Japonya, Özbekistan;Finlandiya, Hindistan, Bulgaristan;Bulgaristan, Tayland, Irak|Japonya, Hindistan, Tayland, Irak ve Özbekistan Asya’dadır.
    Hangi üçlünün tamamı Asya ülkesidir?|Japonya, Çin, Hindistan|Japonya, Fransa, Çin;İtalya, Hindistan, İran;Almanya, Irak, Çin|Fransa, İtalya ve Almanya Avrupa’dadır.
    Sabah Avrupa’daki evinden çıkıp vapurla Asya’daki işine giden biri nerede yaşıyor olabilir?|İstanbul|Ankara;Konya;Erzurum|İstanbul iki kıta üzerinde kurulmuştur.|ship
    Finlandiya ile Macaristan’ın ortak yönü nedir?|İkisi de Avrupa ülkesidir|İkisi de Asya ülkesidir;İkisi de komşumuzdur;İkisi de ada ülkesidir|Finlandiya kuzey, Macaristan orta Avrupa’dadır.`), ...dy(`
    +Finlandiya’dan Japonya’ya giden biri Avrupa’dan Asya’ya geçmiş olur.|Finlandiya Avrupa’da, Japonya Asya’dadır.
    -Avrupa ile Asya arasında geçiş yalnızca uçakla yapılabilir.|Köprü, tünel ve vapurla da geçilir.`)],

  'sb4-a7-dunya-adimlari': [...sira(`
    Origami kuş yapmayı sırala.|Kare kâğıt alınır > Kâğıt katlanır > Kanatları açılır > Kuş sergilenir|Kâğıt katlanmadan kanat biçimi oluşmaz.
    Yurt dışına uçakla gitmeyi sırala.|Bilet alınır > Pasaport gösterilir > Uçağa binilir > Ülkeye varılır|Pasaport, uçağa binmeden önce denetlenir.|airplane
    Ülke tanıtım standı hazırlamayı sırala.|Ülke seçilir > Resimler toplanır > Stant süslenir > Konuklara anlatılır|Tanıtım, hazırlık bitince yapılır.
    Avrupa’dan Asya’ya vapur yolculuğunu sırala.|Avrupa iskelesine git > Vapura bin > Boğazı geç > Asya yakasında in|Vapur İstanbul Boğazı’nda iki yakayı bağlar.|ship
    Başkentleri batıdan doğuya sırala.|Paris > Ankara > Bakü > Tokyo|Paris en batıda, Tokyo en doğudadır.|map
    Yabancı konuğu ağırlamayı sırala.|Kapıda karşıla > İçeri davet et > Kahve ikram et > Güler yüzle uğurla|Konukseverlik, güler yüzlü bir karşılamayla başlar.|teapot
    Uluslararası şenliği sırala.|Ülkeler davet edilir > Çocuklar gelir > Gösteriler yapılır > Vedalaşılır|Davet gitmeden konuklar gelemez.|balloon
    Selden zarar gören ülkeye yardımı sırala.|İhtiyaçlar öğrenilir > Yardım toplanır > Uçağa yüklenir > İnsanlara dağıtılır|Neye gerek olduğu bilinirse doğru yardım yapılır.
    Yabancı bir yemeği denemeyi sırala.|Tarifi bulunur > Malzemesi alınır > Yemek pişirilir > Birlikte tadılır|Tarif, hangi malzemenin gerektiğini gösterir.`), ...sec(`
    Ankara’dan kalkan uçak önce Bakü’ye, sonra Taşkent’e gitti. Hangi yöne ilerledi?|Doğuya|Batıya;Güneye;Kuzeybatıya|Bakü Ankara’nın, Taşkent de Bakü’nün doğusundadır.|airplane
    “Macaristan, Bulgaristan, Türkiye, İran” yolunda ilk komşumuz hangisidir?|Bulgaristan|Macaristan;İran|Macaristan’la sınırımız yoktur, Bulgaristan’la vardır.
    “Lokum, zeybek, Kapadokya, suşi” listesinde Türkiye’yi tanıtmayan hangisidir?|Suşi|Lokum;Zeybek;Kapadokya|Suşi, Japon mutfağının yemeğidir.
    Dünyada barışın sürmesi için ülkeler ne yapmalıdır?|Sorunları konuşarak çözmeli|Birbirine küsmeli;Yardımlaşmayı tümüyle bırakmalı;Sınırları kapatmalı|Konuşmak ve anlaşmak barışı korur.
    Petra, kayalara oyulmuş eski bir şehirdir. Bu şehri görmek için hangi ülkeye gidilir?|Ürdün|Japonya;Finlandiya;Macaristan|Petra, Ürdün’ün en tanınmış tarihî yeridir.
    KKTC kısaltmasının ilk iki harfi hangi sözcükleri gösterir?|Kuzey Kıbrıs|Kara Köprü;Kızıl Kum;Kültür Kenti|Açılımı Kuzey Kıbrıs Türk Cumhuriyeti’dir.`)],

  'sb4-a7-oyun-dunya-turu': [...sec(`
    Turda çubukla yemek yiyip sakura festivaline katıldın. Hangi ülkedesin?|Japonya|Macaristan;Finlandiya;Mısır|Sakura, Japonya’nın kiraz çiçeğidir.|cherryblossom
    Turda geceleyin bile güneşi gördün, çevrende yüzlerce göl var. Hangi ülkedesin?|Finlandiya|Hindistan;Mısır;Yunanistan|Finlandiya kuzeyde olduğu için yazın güneş batmayabilir.|sun
    Sofrada gulaş var, çocuklar ugroiskola oynuyor. Hangi ülkedesin?|Macaristan|Japonya;Suriye;Çin|Gulaş, Macarların etli geleneksel yemeğidir.
    Tuz oranı çok yüksek olan Lut Gölü’nde yüzdün, Petra’yı gezdin. Hangi ülkedesin?|Ürdün|İtalya;Fransa;Gürcistan|Lut Gölü ve Petra, Ürdün’ün tanınan yerleridir.
    Dünya turuna çıkarken gideceğin ülkelerin geleneklerini öğrenmek neden önemlidir?|İnsanlara saygılı davranmak için|Bavulu hafifletmek için;Uçağın daha hızlı gitmesi için;Bileti ucuzlatmak için|Bir yerde hoş olan davranış başka yerde kırıcı olabilir.|thinking
    Turdan arkadaşına ülkeyi tanıtan bir armağan alacaksın. Hangisi uygundur?|O ülkenin el işi bir ürünü|Evindeki eski kalem;Yolculuktan kalan uçak bileti;Boş su şişesi|El işi ürünler ülkenin kültürünü yansıtır.|gift`), ...dy(`
    +Farklı ülkeleri gezmeden de kitaplardan tanıyabiliriz.|Kitaplar, belgeseller ve haritalar bize ülkeleri anlatır.|books
    -Her ülkede aynı para kullanılır.|Ülkelerin para birimleri birbirinden farklı olabilir.`), ...sira(`
    Dünya turu planını sırala.|Gezilecek ülkeler seçilir > Rota haritada çizilir > Bavul hazırlanır > Yola çıkılır|Rota belli olunca hazırlık yapmak kolaylaşır.|globe`)],
}
