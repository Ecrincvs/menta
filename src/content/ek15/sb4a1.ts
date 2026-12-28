/** 4. SINIF SOSYAL BİLGİLER · 1. ada (Birey ve Toplum) ek soruları (sınırlar: docs/meb-kitaplar/analiz/sosyal-bilgiler-4.md) */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const SB4A1: Record<string, Gen[]> = {
  'sb4-a1-kimligim': [...sec(`
    İkiz kardeşler Ada ile Aras’ın kimlik kartlarında hangisi farklıdır?|Seri numarası|Doğum tarihi;Uyruğu;Soyadı|İkizler aynı gün doğar ama her kartın seri numarası ayrıdır.|friends
    Kimlik kartıyla ilgili konuşurken “yonga” dersek neyi anlatmış oluruz?|Kartın çipini|Kartın rengini;Kartın kılıfını;Kartın fotoğrafını|Yonga, bilgilerin saklandığı elektronik çipin öbür adıdır.
    İnternette tanımadığın biri kimlik numaranı istedi. Ne yaparsın?|Vermem, bir büyüğüme söylerim|Hemen yazıp gönderirim;Arkadaşımınkini veririm;Yarısını yazarım|Kimlik numarası özel bilgidir, yabancılarla paylaşılmaz.|laptop
    Zehra muayene olacak. Hastanedeki görevli kimlik kartını neden ister?|Kim olduğunu doğrulamak için|Boyunu öğrenmek için;Okulunu öğrenmek için;Hangi sınıfa gittiğini öğrenmek için|Kimlik kartı kim olduğumuzu resmî olarak gösterir.|hospital
    Kimlik kartındaki “Uyruğu” bölümü bize neyi bildirir?|Hangi ülkenin vatandaşı olduğumuzu|Hangi mahallede oturduğumuzu;Hangi okula gittiğimizi;Hangi dersi sevdiğimizi|Uyruk, vatandaşlık bağıyla bağlı olduğumuz ülkeyi bildirir.
    Hangisini yaparken kimlik kartı göstermemiz gerekmez?|Mahalle parkında oynarken|Pasaport başvurusu yaparken;Okula kayıt olurken;Hastanede muayene olurken|Kimlik kartı resmî işlemlerde istenir, parkta oynamak için gerekmez.
    Deniz, “Kimlik kartımda adım, boyum, doğum tarihim ve uyruğum yazıyor.” dedi. Hangisinde yanıldı?|Boyu|Adı;Doğum tarihi;Uyruğu|Boyumuz zamanla değişir ve kimlik kartında yazmaz.|thinking
    Kimlik kartımızı neden özenle saklarız?|Resmî işlerimizde gerektiği için|Rengi çok güzel olduğu için;Oyunlarda kullanıldığı için;Her gün yenilendiği için|Kaybolan kimlik kartı resmî işlerimizi zorlaştırır.|key`), ...dy(`
    -T.C. kimlik numaramız her doğum günümüzde değişir.|Kimlik numaramız yaşamımız boyunca aynı kalır.
    +Vatandaşlık, her insanın sahip olduğu haklardan biridir.|Bu hak, İnsan Hakları Evrensel Beyannamesi’nde yer alır.
    -Arkadaşımızın kimlik kartıyla kendi resmî işimizi yaptırabiliriz.|Kimlik kartı kişiye özeldir, başkası adına kullanılamaz.`)],

  'sb4-a1-farkliliklara-saygi': [...sec(`
    Nasrettin Hoca damdan düşünce, damdan düşmüş bir başkasını çağırtmış. Sence neden?|Onu en iyi o kişi anlayacağı için|Yıkılan damı ona onartmak istediği için;Suçu ona atmak için;Onunla yarışmak için|Aynı şeyi yaşayan kişi, Hoca’nın ne hissettiğini daha iyi anlar.
    Efe hızlı, Mina yavaş okuyor. Mina okurken Efe’ye ne yapmak yakışır?|Sabırla dinlemek|Kitabı elinden almak;Yüksek sesle gülmek;Sınıftan çıkmak|Herkesin öğrenme ve okuma hızı farklı olabilir.|openbook
    Hangi söz farklılıklara saygı göstermez?|“Bizim gibi giyinmeyen oynayamaz.”|“Sen de bize fikrini söyler misin?”;“Bunu bana öğretir misin?”;“İki yolu da deneyelim.”|Birini giyimi yüzünden dışlamak saygısızlıktır.
    Bir grupta herkesin yeteneği farklı. Bu durum gruba ne kazandırır?|Herkes ayrı bir katkı yapar|Kimse çalışmak istemez;İşi tek kişi yapar;Çalışma hiç bitmez|Farklı yetenekler birleşince iş kolaylaşır.|puzzle
    Aynı odadaki iki kardeşten biri sessizliği, öbürü müziği seviyor. En uygun çözüm hangisi?|Müziği kulaklıkla dinlemek|Müziği iyice açmak;Birbirine küsmek;Odadan birini çıkarmak|İki tarafın isteğini gözeten çözüm saygılı bir çözümdür.|headphone
    “Birbirinin farklılığını kabul eden insanlar … yaşar.” Boşluğa hangisi uygundur?|huzur içinde|korku içinde;öfke içinde;yalnızlık içinde|Saygı, birlikte huzurla yaşamamızı sağlar.
    Hangisi bireysel farklılıklarımıza örnek olamaz?|Hepimizin suya ihtiyaç duyması|Saçlarımızın renginin değişik olması;İlgilerimizin ayrı olması;Yürüyüşümüzün ayrı olması|Su bütün insanların ortak ihtiyacıdır, farklılık değildir.`), ...dy(`
    -Farklı inançları olan insanlara saygı göstermek gerekmez.|Hoşgörülü insan, başkalarının inancına da saygı duyar.
    +Bizde olmayan bir özellik, kötü bir özellik olmak zorunda değildir.|Farklı olmak yanlış olmak demek değildir.`), ...oku(`Okul Bahçesi|plant|Sınıf, okul bahçesine çiçek dikecekti. Asel konuşmayı sevdiği için komşulardan fide istedi. Poyraz az konuşurdu ama çok güzel çizerdi. Bahçenin planını o yaptı. Tuna işin başında “Benim gibi düşünmeyen gelmesin.” dedi. Sonra planı görünce fikrini değiştirdi, Poyraz’a teşekkür etti. Bahçe bir haftada hazırdı.`, `
    Tuna’nın işin başındaki hatası neydi?|Farklı düşünenleri istememesi|Komşulardan çok fazla fide istemesi;Bahçenin planını yanlış çizmesi;Fideleri erkenden dikmesi|Farklı düşünenleri istememek hoşgörüyle bağdaşmaz.
    Bahçenin kısa sürede hazır olmasını en çok ne sağladı?|Farklı yeteneklerin birleşmesi|Herkesin aynı işi yapması;Tuna’nın her işi tek başına yapması;Komşuların bahçeyi yapması|Asel konuşarak, Poyraz çizerek katkı sağladı.`)],

  'sb4-a1-kronoloji': [...sira(`
    Bir çocuğun hareketlerini öğrenme sırasına göre diz.|Emekledi > Yürüdü > Koştu > Bisiklete bindi|Önce emekler, sonra yürür ve koşarız.|baby
    Ceren’in yüzme serüvenini eskiden yeniye sırala.|Kursa yazıldı > İlk dersine girdi > Yüzmeyi öğrendi > Yarışmaya katıldı|Yarışmadan önce yüzmeyi öğrenmesi gerekir.|medal
    Bir kitabın okura ulaşmasını oluş sırasıyla diz.|Yazar öyküyü yazdı > Kitap basıldı > Kitapçıya geldi > Okur satın aldı|Yazılmayan kitap basılamaz, basılmayan satılamaz.|book
    Yeni bir evin öyküsünü eskiden yeniye sırala.|Arsa alındı > Temel atıldı > Duvarlar örüldü > Aile eve taşındı|Ev temelden başlanarak yapılır, sonra oturulur.|construction
    Okul gezisinin olaylarını sırala.|Otobüse binildi > Müzeye varıldı > Eserler gezildi > Okula dönüldü|Geziye yolculukla başlanır, dönüşle bitirilir.|bus
    İki arkadaşın öyküsünü oluş sırasına göre diz.|Okulda tanıştılar > Yakın arkadaş oldular > Biri başka ile taşındı > Mektuplaştılar|Tanışmadan arkadaş olunmaz, mektup ayrılıktan sonra gelir.|friends
    Kütüphane kitabının yolculuğunu sırala.|Kitabı seçtim > Ödünç aldım > Evde okudum > Geri verdim|Kitap okunduktan sonra kütüphaneye geri verilir.|books
    Doğum günü partisini oluş sırasına göre diz.|Davetiye yazıldı > Konuklar geldi > Mumlar üflendi > Konuklar uğurlandı|Davetiye partiden önce, uğurlama en son olur.|cake`), ...sec(`
    “Önce, sonra, en sonunda” sözcükleri bir metinde neyi anlamamızı sağlar?|Olayların sırasını|Kişilerin yaşını;Yerlerin uzaklığını;Eşyaların rengini|Bu sözcükler olayların hangi sırayla olduğunu gösterir.
    Elif 2019’da okula başladı, 2017’de yüzme öğrendi, 2021’de taşındı. Hangisi ilk oldu?|Yüzme öğrenmesi|Okula başlaması;Taşınması;Üçü aynı anda oldu|2017, öteki yıllardan daha eskidir.
    Hangisi annenin doğumundan önce olmuştur?|Anneannenin doğumu|Senin doğumun;Kardeşinin doğumu;Annenin okula başlaması|Anneanne, anneden önce doğmuştur.
    “Mezun oldu, okula başladı, okumayı öğrendi.” Bu sıralama nasıl düzelir?|Mezun olmak sona alınır|Okula başlamak sona alınır;Okumayı öğrenmek başa alınır;Değişiklik gerekmez|Önce okula başlanır, okuma öğrenilir, en son mezun olunur.
    Can 8, ablası 12, kardeşi 5 yaşında. Doğumlar eskiden yeniye yazılırsa ortada kim olur?|Can|Ablası;Kardeşi|En büyük olan en önce doğmuştur: ablası, Can, kardeşi.
    Hangi iki olayın sırası kişiden kişiye değişebilir?|Yüzmek ve bisiklete binmek|Doğmak ve yürümek;Okula başlamak ve mezun olmak;Emeklemek ve koşmak|Bazı çocuklar önce yüzmeyi, bazıları önce bisikleti öğrenir.
    Yürümeye başladığın tarihi merak ettin. En doğru bilgiyi nasıl alırsın?|Aile büyüklerime sorarak|Hava durumuna bakarak;Sınıf arkadaşıma sorarak;Tahminde bulunarak|Küçükken yaşadıklarımızı en iyi ailemiz hatırlar.
    2015’te doğan Naz 2021’de okula başladı. O yıl kaç yaşına girdi?|6|5;7;8|2021 ile 2015 arasında 6 yıl vardır.
    Albümdeki fotoğrafları eskiden yeniye dizmek için en çok hangisi işimize yarar?|Çekildikleri tarih|Çerçevelerinin rengi;Kâğıtlarının kalınlığı;Albümün kapağı|Tarih, hangi fotoğrafın daha eski olduğunu kesin olarak gösterir.|framed`)],

  'sb4-a1-duygular-ve-empati': [...sec(`
    Kardeşinin yaptığı kule yıkıldı, kardeşin ağlıyor. Hangi söz ona iyi gelir?|“İstersen yeniden yapalım.”|“Zaten çirkindi.”;“Ağlamak çok saçma.”;“Ben daha iyisini yaparım.”|Üzüntüsünü anlayıp destek olmak onu rahatlatır.
    Arkadaşın kaşlarını çattı, kollarını bağladı ve sustu. Ne hissediyor olabilir?|Kızgınlık|Sevinç;Merak;Gurur|Yüzümüz ve duruşumuz duygularımızı ele verebilir.
    Emre’nin kedisi kayboldu. Seda, kuşunu kaybettiği günü düşündü. Seda bunu neden yaptı?|Emre’yi daha iyi anlamak için|Emre’yi unutmak için;Emre’yi güldürüp oyalamak için;Emre’yle yarışmak için|Benzer bir anımızı düşünmek empati kurmamıza yardım eder.|cat
    Sahneye çıkacak arkadaşının elleri titriyor. Ona nasıl destek olursun?|“Çok çalıştın, yanındayım.” derim|“Kesin unutacaksın.” derim;Elleriyle dalga geçerim;Yanından uzaklaşırım|Heyecanlanan birine güven vermek ona iyi gelir.|theater
    Hangisi empati kurmamızı zorlaştırır?|Karşımızdakini dinlememek|Nasıl olduğunu sormak;Yüzüne bakmak;Benzer bir anımızı düşünmek|Dinlemeden kimsenin duygusunu anlayamayız.|ear
    “Empati kurmak için önce karşımızdakini …” Cümle nasıl tamamlanmalı?|dikkatle dinleriz|hemen eleştiririz;susturmaya çalışırız;başkasıyla kıyaslarız|Dinlemek, duyguyu anlamanın ilk adımıdır.
    En yakın arkadaşın başka bir ile taşınıyor, ikiniz de üzgünsünüz. Hangisi iyi gelir?|Haberleşmek için plan yapmak|Birbirinize küsüp uzaklaşmak;Hiç konuşmamak;Üzgün olduğunu gizlemek|Arkadaşlık, uzaktan haberleşerek de sürebilir.
    Koşarken yanlışlıkla arkadaşına çarptın. Onu önemsediğini nasıl gösterirsin?|İyi olup olmadığını sorup özür dilerim|Arkama bakmadan koşmayı sürdürürüm;Suçu ona atıp kızarım;Gülüp arkadaşlarıma anlatırım|Özür dilemek ve hâlini sormak duygusunu önemsediğimizi gösterir.`), ...dy(`
    +Bir insan aynı anda hem heyecanlı hem mutlu olabilir.|Birden çok duyguyu birlikte yaşayabiliriz.
    -Üzgün birine “Bunda üzülecek ne var?” demek onu rahatlatır.|Duygusu küçümsenen kişi anlaşılmadığını düşünür.
    +Duygularımızı kırıcı olmadan söylemek arkadaşlığımızı güçlendirir.|Duygusunu söyleyen kişiyi anlamak kolaylaşır.`, 'hug'), ...oku(`Kırmızı Atkı||Teneffüste Lale atkısını bulamadı. Gözleri doldu, sesi kısıldı. Onur, “Alt tarafı bir atkı.” deyip geçti. Bade ise Lale’nin yanına oturdu. Lale, atkıyı büyükannesinin ördüğünü anlattı. Bade, “Senin için çok değerli olmalı, birlikte arayalım.” dedi. İkisi atkıyı spor salonunda buldu.`, `
    Lale atkısı kaybolunca neden bu kadar üzüldü?|Büyükannesi ördüğü için|Çok pahalı olduğu için;Bade’nin olduğu için;Hava sıcak olduğu için|Eşyanın değeri bazen onunla ilgili anılardan gelir.
    Metinde empati kuran kimdir?|Bade|Onur;Büyükanne;Spor öğretmeni|Bade, Lale’yi dinledi ve duygusunu anladığını gösterdi.`)],

  'sb4-a1-ilgime-gore': [...sec(`
    Yağız hamurdan yaptığı minik heykellerle herkesi şaşırtıyor. Hangi kurs ona uygundur?|Seramik kursu|Yüzme kursu;Satranç kursu;Gitar kursu|Seramik, ellerle biçim verme becerisi ister.
    Işıl, bozuk oyuncakların içini açıp nasıl çalıştığını inceliyor. Hangi kulüp ona göredir?|Bilim kulübü|Tiyatro kulübü;Müzik kulübü;Halk oyunları kulübü|Araştırıp inceleyen biri bilim kulübünde kendini geliştirir.|gear
    Baran bir ay satranca gitti ama hiç hoşlanmadı. En uygun davranış hangisi?|Başka bir etkinlik denemek|Bir daha hiçbir şey denememek;Satranç oynayanlara kızmak;Yeteneksiz olduğunu düşünmek|İlgimizi bulmak için farklı etkinlikler deneyebiliriz.
    Derin futbol maçlarını izlemeyi çok seviyor ama hiç oynamıyor. Bu durum neyi gösterir?|Futbola ilgi duyduğunu|Futbolda yetenekli olduğunu;Futbolu bilmediğini;Sporu sevmediğini|İlgi, bir şeye yakınlık duymaktır. Yetenek ise yapınca görülür.|ball
    Hangi öğrencinin dansa hem ilgisi hem yeteneği vardır?|Dansı seven ve ödül kazanan Su|Dansı izlemeyi seven Arda;Danstan sıkılan Melis;Dansı hiç denemeyen Kaya|Sevmesi ilgisini, ödülü ise yeteneğini gösterir.
    Öyküler yazan Eylül, okulda hangi işte görev alırsa kendini geliştirir?|Okul dergisinde|Spor turnuvasında;Çiçek sulamada;Kapı nöbetinde|Yazmayı seven biri dergide yazı hazırlayabilir.|pencil
    Umut, köy okullarına kitap gönderen bir kampanya düzenlemek istiyor. Hangi kulüpte çalışmalı?|Yardımlaşma kulübünde|Satranç kulübünde;Spor kulübünde;Tiyatro kulübünde|Yardımlaşma kulübü, ihtiyacı olanlara destek olur.|gift
    Bir kursa yazılmadan önce sorulacak hangi soru işimize yaramaz?|“Kursun kapısı ne renk?”|“Bunu yapmayı seviyor muyum?”;“Buna zaman ayırabilir miyim?”;“Orada neler öğreneceğim?”|Kapının rengi ilgimizle ilgili bir şey söylemez.
    Arkadaşların seni hiç ilgini çekmeyen bir kursa çağırdı. Ne yaparsın?|Teşekkür edip ilgimi anlatırım|İstemeden kaydolurum;Kursla alay ederim;Onlarla konuşmam|Kendi ilgimizi nazikçe söyleyebiliriz.`), ...dy(`
    +İlgimize uyan etkinliklere katılmak bizi mutlu eder.|Sevdiğimiz işi yaparken hem eğlenir hem öğreniriz.
    -Aynı sınıftaki bütün öğrenciler aynı kulübü seçmek zorundadır.|Herkes kendi ilgi ve yeteneğine göre seçim yapar.`, 'palette'), ...sira(`
    Kendine uygun kulübü bulmanın adımlarını sırala.|İlgilerini düşün > Kulüpleri araştır > Birini seç > Çalışmalara katıl|Önce kendimizi tanır, sonra seçim yaparız.|friends`), ...oku(`Kuş Defteri|bird|Selin sabahları pencereden kuşları izler, gördüklerini defterine yazar. Önceleri çizimleri pek benzemezdi. Her gün çalıştı. Şimdi kuşları öyle güzel çiziyor ki öğretmeni çizimlerini sınıf panosuna astı. Selin okuldaki doğa gözlem grubuna da katıldı.`, `
    Metindeki hangi bilgi Selin’in ilgisini gösterir?|Her sabah kuşları izlemesi|Çizimlerinin panoya asılması;Sınıfta bir pano olması;Eski çizimlerinin benzememesi|Severek yaptığı gözlemler ilgisini gösterir.
    Selin’in çizimleri nasıl güzelleşti?|Her gün çalışarak|Defterini değiştirerek;Kuşları kafese koyarak;Çizmeyi bırakarak|Yetenek düzenli çalışınca gelişir.`)],

  'sb4-a1-zaman-seridi': [...sec(`
    Kendi yaşamının zaman şeridini çiziyorsun. İlk sıraya hangisini yazarsın?|Doğduğum günü|İlk karnemi;İlk adımımı;Okula başladığım günü|Yaşamımızın ilk olayı doğumumuzdur.
    Zaman şeridinde 2018 ile 2022 arasına hangi yıl yazılabilir?|2020|2016;2023;2012|2020, 2018’den büyük ve 2022’den küçüktür.
    Şeritte iki olay var: 2014 ve 2024. Aralarında kaç yıl geçmiştir?|10|5;12;20|2024’ten 2014 çıkınca 10 kalır.|numbers
    10 Haziran’daki gezi, 5 Haziran’daki sergiden kaç gün sonradır?|5|10;15;6|10’dan 5 çıkınca 5 gün kalır.|calendar
    Bir müzenin zaman şeridine bakan ziyaretçi ne öğrenir?|Olayların hangi yıllarda olduğunu|Müzenin kapanış saatini;Bilet parasının ne kadar olduğunu;Görevlilerin adlarını|Zaman şeridi olayları tarihleriyle birlikte gösterir.|classical
    Bir olayın tarihini bilmiyorsak zaman şeridinde ne yapmak zorlaşır?|Olayı doğru yere koymak|Olayın adını şeride yazmak;Şeridi boyamak;Şeridi duvara asmak|Olayın yeri tarihine göre belirlenir.
    Bir şeritte sırayla 2010, 2012, 2014, 2009, 2016 yazıyor. Yanlış yerde duran hangisi?|2009|2010;2012;2016|2009 en eski yıldır, şeridin başında olmalıydı.
    “Dün, bugün, yarın” sözcüklerinden hangisi geçmişi anlatır?|Dün|Bugün;Yarın|Dün geçti, bugün yaşanıyor, yarın ise gelecek.
    3 Mart 2022 ile 3 Kasım 2021 tarihlerinden hangisi daha eskidir?|3 Kasım 2021|3 Mart 2022;İkisi de aynı gün;Tarihe bakınca anlaşılmaz|Önce yıllara bakılır. 2021, 2022’den öncedir.
    Aile şeridinde büyükannenle büyükbabanın evlendiği gün nerede durur?|Senin doğumundan önce|Senin doğumundan sonra;Senin okula başlamandan sonra;Kardeşinin doğumundan sonra|Onların evliliği, torunlarının doğumundan eskidir.`), ...sira(`
    Zaman şeridi hazırlamanın adımlarını sırala.|Olayları belirle > Tarihlerini öğren > Eskiden yeniye diz > Şeride yaz|Tarihler bilinmeden olaylar sıralanamaz.|scroll`), ...oku(`Toprak’ın Şeridi|calendar|Toprak kendi zaman şeridini hazırladı. 2013’te doğdu. 2016’da kardeşi dünyaya geldi. 2019’da okula başladı. 2023’te satranç turnuvasına katıldı.`, `
    Kardeşi doğduğu yıl Toprak kaç yaşına girdi?|3|2;5;6|2016’dan 2013 çıkınca 3 kalır.
    Okula başlamasıyla turnuva arasında kaç yıl vardır?|4|3;7;10|2023’ten 2019 çıkınca 4 kalır.
    Şeritte turnuvadan hemen önceki olay hangisidir?|Okula başlaması|Doğması;Kardeşinin doğması;Mezun olması|2019’daki olay, 2023’tekinden hemen önce gelir.`)],

  'sb4-a1-zamani-sirala': [...sira(`
    Mevsimleri ilkbahardan başlayarak sırala.|İlkbahar > Yaz > Sonbahar > Kış|İlkbahardan sonra yaz, sonbahar ve kış gelir.|cherryblossom
    Günün bölümlerini sırala.|Sabah > Öğle > Akşam > Gece|Gün sabahla başlar, geceyle sürer.|sunrise
    2023’teki günleri eskiden yeniye sırala.|5 Ocak > 5 Şubat > 5 Mart > 5 Nisan|Yıl aynıysa aylara bakarız.|calendar
    Tarihleri eskiden yeniye sırala.|7 Mayıs 2018 > 7 Eylül 2018 > 2 Ocak 2019 > 4 Mart 2021|Önce yıla, yıl aynıysa aya bakılır.
    Zaman birimlerini kısadan uzuna sırala.|Gün > Hafta > Ay > Yıl|Yedi gün bir hafta, on iki ay bir yıldır.|hourglass
    Bir okul yılını baştan sona sırala.|Okullar açılır > Yarıyıl tatili gelir > Yaz tatili başlar|Yarıyıl tatili okul yılının ortasındadır.|school
    Yaz aylarını yıl içindeki sırasına göre diz.|Haziran > Temmuz > Ağustos|Yaz haziranda başlar, ağustosla biter.|sun
    Duru’nun öğleden sonrasını saatlere göre sırala.|15.00 okuldan çıktı > 16.00 dinlendi > 17.30 ödev yaptı > 19.00 yemek yedi|Saatler ilerledikçe sayılar büyür.|clock`), ...sec(`
    Hangi üç yıl eskiden yeniye doğru yazılmıştır?|1998, 2005, 2017|2005, 1998, 2017;2017, 2005, 1998;1998, 2017, 2005|Yılların küçükten büyüğe gitmesi gerekir.
    Bugün cuma. İki gün sonra hangi gün olur?|Pazar|Cumartesi;Pazartesi;Perşembe|Cumadan sonra cumartesi, sonra pazar gelir.
    Şubattan sonraki üçüncü ay hangisidir?|Mayıs|Mart;Nisan;Haziran|Mart birinci, nisan ikinci, mayıs üçüncü aydır.
    Hangi ay yılın ilk yarısındadır?|Nisan|Ağustos;Ekim;Aralık|İlk altı ay ocaktan hazirana kadardır.
    Dün 30 Nisan’dı. Bugünün tarihi nedir?|1 Mayıs|31 Nisan;29 Nisan;1 Mart|Nisan 30 gün sürer, ardından mayıs gelir.
    Hangisi yılda yalnızca bir kez olur?|Doğum günün|Pazartesi günü;Akşam yemeği;Hafta sonu|Doğum günümüzün tarihi yılda bir kez gelir.
    2. sınıfı 2023’te bitiren Ece, ara vermeden okursa 4. sınıfı hangi yıl bitirir?|2025|2024;2026;2027|İki sınıf daha okur: 2023’e 2 yıl eklenir.`)],

  'sb4-a1-oyun-ben-ve-biz': [...sec(`
    Hangi üçlünün tamamı fiziksel özelliktir?|Ten rengi, yüz şekli, boy|Neşe, boy uzunluğu, cömertlik;Dürüstlük, kilo, merak;Sabır, saç rengi, ses|Fiziksel özellikler dış görünüşümüzle ilgilidir.
    Aylin yeşil gözlü, uzun boylu, kıvırcık saçlı ve sabırlı. Kişisel özelliği hangisidir?|Sabırlı olması|Uzun boylu olması;Yeşil gözlü olması;Kıvırcık saçlı olması|Sabır, davranışlarımızla ilgili bir özelliktir.
    Telefonda arkadaşını görmeden tanıdın. Hangi özelliği sana yardım etti?|Sesi|Boyu;Göz rengi;Yüz şekli|Sesimiz de bizi başkalarından ayıran özelliklerdendir.|telephone
    Biri maket yapmayı, öbürü şarkı söylemeyi seven iki arkadaş için hangisi doğrudur?|Birbirlerine yeni şeyler öğretebilirler|Arkadaş kalmaları mümkün değildir;Aynı etkinliği sevmek zorundadırlar;Birbirlerini hiç anlayamazlar|Farklı ilgiler arkadaşlığı zenginleştirir.
    Hangisi ilgi değil, ihtiyaçtır?|Susayınca su içmek|Pul biriktirmek;Belgesel izlemek;Gitar dinlemek|Su içmeden yaşayamayız, bu yüzden ihtiyaçtır.
    Oyun grubuna ad ararken iki öneri çıktı. En adil yol hangisi?|Fikirleri dinleyip oylamak|En uzun boylu olanın seçmesi;Yüksek sesle bağırmak;Gruptan ayrılmak|Oylama, herkesin görüşüne eşit değer verir.|raisedhand`), ...sira(`
    “Ben Kimim?” kartı hazırlamayı sırala.|Özelliklerini düşün > Kartına yaz > Kartını süsle > Sınıfta tanıt|Önce düşünür, sonra yazar ve paylaşırız.|pencil`), ...dy(`
    -Yardımsever ve dürüst olmak fiziksel özelliklerimizdendir.|Bunlar davranışlarımızla ilgili kişisel özelliklerdir.
    +Kalp atışımız da bizi başkalarından ayıran özelliklerdendir.|Parmak izi gibi kalp atışı da kişiye özgüdür.`)],
}
