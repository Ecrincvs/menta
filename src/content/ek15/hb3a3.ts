/** 3. SINIF HAYAT BİLGİSİ · 3. ada (Ailem ve Toplum) ek soruları — kaynak: docs/meb-kitaplar/analiz/hayat-bilgisi-3.md §2 (3.1–3.3) ve §5 (aile yapısı ve meslekte kalıp yok) */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const HB3A3: Record<string, Gen[]> = {
  'hb3-a3-aile-toplum': [...oku('Sokağın Bahçesi|housegarden|Gökçe’nin sokağında çöplerle dolu boş bir alan vardı. Muhtar, mahalleliyi toplantıya çağırdı. Alanın bahçe olmasına birlikte karar verdiler. Gökçe’nin ailesi fidan getirdi, komşuları toprağı kazdı, belediye çeşme yaptı. Bahçede bir kural tablosu asıldı: “Çiçek koparma, çöpünü topla.” Şimdi komşular akşamları burada sohbet ediyor.', `
    Bahçeyle ilgili karar nasıl alındı?|Mahalleli birlikte konuşarak|Gökçe tek başına seçerek;Belediye habersizce yaparak;Bir aile herkese emrederek|Toplumda ortak konular birlikte konuşularak çözülür.
    Kural tablosu neden asıldı?|Bahçe herkes için temiz kalsın diye|Bahçeye mahalleden kimse girmesin diye;Çiçekler satılsın diye;Çeşme görünmesin diye|Ortak kurallar toplumda düzeni sağlar.
    Bu olay komşuluk ilişkilerini nasıl etkiledi?|Komşular daha çok bir araya geldi|Komşular birbirine küstü;Komşuların çoğu mahalleden taşındı;Komşular artık konuşmuyor|Birlikte iş yapmak toplumsal bağları güçlendirir.`), ...sec(`
    Bir ailede kimse birbirini dinlemezse en çok ne zarar görür?|Aile üyelerinin birbirine güveni|Evin odalarının sayısı ve büyüklüğü;Mahallenin nüfusu;Okulun ders saati|Aile bağları iletişim, sevgi ve güvenle güçlenir.|house
    Ada ihtiyaç listesi yapıp markete gidiyor, yalnızca listedekileri alıyor. Ada nasıl bir tüketicidir?|Bilinçli tüketici|Aceleci tüketici;Savurgan tüketici;Dikkatsiz tüketici|Bilinçli tüketici ihtiyacı kadar alışveriş yapar.|cart
    Aile bütçesini korumak ülkemize de yarar sağlar. Bunun nedeni hangisidir?|Kaynaklar boşa gitmez|Mağazalar kapanır;İnsanlar çalışmayı bırakır;Paralar hep saklanır|İsraf azalınca ülkemizin kaynakları da korunur.|coin
    Aşağıdakilerden hangisi toplum düzenini sağlayan kurumlardan biridir?|Okul|Oyuncak;Mevsim;Bahçe|Aile, okul ve devlet kurumları toplum düzeninde görev alır.|school
    Trafik kurallarını önce evde öğrenir, sonra okulda pekiştiririz. Bu bize neyi gösterir?|Aile ve okulun birbirini tamamladığını|Okulun aileden önce geldiğini;Kuralların yalnız evde geçtiğini;Ailenin kural koymadığını|Aile ve okul, toplum kurallarını öğrenmemize birlikte yardım eder.|trafficlight
    “Aile üyeleri güven içinde olursa kendilerini aileye ___ hisseder.” Boşluğa hangisi gelir?|ait|uzak;yabancı;kapalı|Güçlü bağlar, aile birliğini korur.|heart
    Komşunun üzüntülü bir günü var. Hangi davranış toplumumuzun değerlerine uyar?|Yanına gidip destek olmak|Bunu herkese yaymak;Sesli müzik açmak;Kapısını hiç çalmamak|Üzüntüyü de sevinci de paylaşmak ortak değerimizdir.|hug
    Toplum neden zamanla değişir ve gelişir?|İnsanlar öğrenip yeni şeyler ürettiği için|Mevsimler hep aynı kaldığı için;Herkes hep aynı işi aynı biçimde yaptığı için;Kurallar hiç olmadığı için|Çalışan, üreten ve öğrenen insanlar toplumu geliştirir.|gear
    Hangisi ailemizin topluma karşı bir görevidir?|Vergisini zamanında vermek|Her gün yeni eşya almak;Musluğu açık bırakmak;Komşulara hiç selam vermemek|Vergilerle okul, hastane ve yol gibi hizmetler yapılır.|banknote`), ...dy(`
    +Akrabalarımız ve komşularımız da toplumun bir parçasıdır.|Ailemiz, akrabalarımız, komşularımız ve bütün insanlar toplumu oluşturur.`, 'houses')],
  'hb3-a3-kose-oyunu': [...sec(`
    Köşe oyununda “Güçlü aileler toplumu güçlendirir.” cümlesini seçtin. Hangi örnek bunu destekler?|Ailenin komşusuna da yardım etmesi|Ailenin komşularıyla hiç konuşmaması;Ailenin çöpünü sokağa bırakması;Ailenin kurallara uymaması|Ailede öğrenilen yardımlaşma topluma da yayılır.|handshake
    Alp evde sofrayı toplamayı öğrendi, okulda da masasını topluyor. Bu neyi gösterir?|Ailede öğrenilen, toplumda da kullanılır|Okulda hiçbir şey öğrenilmez;Kurallar yalnız evde geçerlidir;Okulda evdekinden farklı davranmak gerekir|Davranışlarımızı büyük ölçüde ailemizde kazanırız.|forkplate
    Mahalleye yeni bir metro durağı yapıldı. Can’ın ailesi artık işe daha kısa sürede gidiyor. Bu neye örnektir?|Toplumdaki değişimin aileyi etkilemesine|Ailenin toplumdaki kuralları değiştirmesine;Toplumda hiçbir şeyin değişmemesine;Ailenin toplumdan ayrılmasına|Toplumdaki yenilikler aile yaşamını da değiştirir.|station
    “Kararsızım” köşesindeki Su, arkadaşını dinleyince “Katılıyorum” köşesine geçti. Bu ne anlatır?|Fikrimiz konuşunca değişebilir|Oyunu bitiren kazanır;Kararsız olmak yasaktır;Arkadaşını taklit etmek gerekir|Farklı düşünceleri dinlemek yeniden düşünmemizi sağlar.|thinking
    Evde herkes kendi tabağını kaldırıyor. Bu ev kuralı aileye ne kazandırır?|İşlerin paylaşılmasını|Yemeklerin daha tuzlu olmasını;Tabakların azalmasını;Akşamların uzamasını|Kurallar ev işlerini paylaşmamızı kolaylaştırır.|plate
    Hangi düşünceye katılmak doğru değildir?|“Komşunun derdi beni hiç ilgilendirmez.”|“Kurallar hepimizi korur.”;“Farklı yetenekler toplumu zenginleştirir.”;“Aile içinde konuşmak önemlidir.”|Komşuluk ve dayanışma toplumumuzun değerlerindendir.|houses
    Selen, dedesiyle ve babasıyla yaşıyor. Kerem, annesiyle. Onların aileleri için ne söylenebilir?|İkisi de ailedir, bağları önemlidir|Yalnız Selen’in ailesi vardır;Kalabalık olmayan ev aile değildir;İkisi de toplumun dışındadır|Aileyi güçlü yapan sevgi, saygı ve destektir.|heart
    “Ailem beni dinliyor, bu yüzden kendimi ___ hissediyorum.” Boşluğa hangisi gelir?|değerli|yalnız;önemsiz;yabancı|İletişim, aile üyelerinin kendini değerli hissetmesini sağlar.
    Aile toplantısında tatil yeri için iki farklı görüş var. Hangi yol aile birliğini korur?|Konuşup ortak bir çözüm bulmak|Konuyu hiç açmamak;En yüksek sesle bağırmak;Tatili sessizce iptal etmek|Aileler sorunlarını birlikte konuşarak çözer.|raisedhand
    Bir toplumda herkes aynı işi yapsaydı ne olurdu?|Bazı ihtiyaçlar karşılanamazdı|Her iş daha çabuk biterdi;Hastaneler daha çok olurdu;Kurallara gerek kalmazdı|Farklı yetenekler farklı ihtiyaçları karşılar.|puzzle
    Tartışmada arkadaşın senden farklı düşünüyor. Köşe oyununa uygun davranış hangisidir?|Nedenini sorup onu dinlemek|Sözünü kesip köşesine itmek;Oyundan çıkmasını istemek;Onunla alay etmek|Farklı görüşlere saygı duyar, nedenini merak ederiz.|ear
    Hangi davranış hem aileye hem ülkeye katkı sağlar?|Gereksiz yanan ışığı söndürmek|İhtiyaçtan fazla yemek yapıp dökmek;Musluğu damlatmak;Kullanılmayan eşya almak|Tasarruf aile bütçesini ve ülke ekonomisini korur.|bulb`), ...dy(`
    -Güçlü bir toplum için ailelerin bir önemi yoktur.|Toplum ailelerden oluşur, güçlü aileler toplumu güçlendirir.`, 'house')],
  'hb3-a3-yardim-projesi': [...sira(`
    “Oyuncağım Senin Olsun” projesini sırala.|İhtiyacı öğren > Oyuncakları topla > Temizle ve paketle > Çocuklara ulaştır|Önce neye ihtiyaç olduğunu öğreniriz.|teddy
    Yaşlı komşuya alışveriş yardımını sırala.|İhtiyacını sor > Listeyi yaz > Büyüğünle markete git > Poşetleri kapısına bırak|Yardım, karşımızdakini dinlemekle başlar.|basket
    Okula rampa önerisini sırala.|Zorluğu fark et > Çözüm fikri üret > Öneri mektubu yaz > Müdüre sun|Fark ettiğimiz sorunu ilgili kişiye iletiriz.|construction
    Yardım afişi hazırlamayı sırala.|Konuyu belirle > Konuya uygun slogan bul > Sloganı afişe yaz > Afişi panoya as|Afiş, projeyi herkese duyurur.|paint
    Projeyi değerlendirmeyi sırala.|Yapılanları gözden geçir > Aksayan yanı bul > Çözüm önerisi yaz > Raporu paylaş|Her adımı ekip olarak değerlendiririz.|memo`), ...sec(`
    Ekip kurulmadan önce hangi adım tamamlanmış olmalıdır?|İhtiyacın belirlenmesi|Raporun yazılması;Projenin sunulması;Sonucun kutlanması|Neye yardım edeceğimizi bilirsek uygun ekip kurarız.|friends
    Huzurevindeki büyüklere şiir okunacak bir projede hedef kitle kimdir?|Huzurevindeki büyükler|Şiirleri yazan şairler;Projeyi yapan öğrenciler;Okulun görevlileri|Hedef kitle, projenin ulaşmak istediği kişilerdir.|oldwoman
    Görme yetersizliği olan çocuklar için hazırlanan projeye hangi isim uygundur?|“Sesimle Okuyorum”|“Renkli Resim Yarışı”;“Hızlı Koşucular”;“Sessiz Film Gecesi”|Sesli okunan kitaplar görme yetersizliği olanlara ulaşır.|headphone
    Proje ekibindeki Yiğit hastalandı, görevi yarım kaldı. Ekip ne yapmalı?|Görevi aralarında yeniden paylaşmalı|Yiğit dönmezse projeyi hemen bırakmalı;Yiğit’e kızmalı;İşi eksik sunmalı|Dayanışma, işin birlikte tamamlanmasını sağlar.|handshake
    Bir sınıf ihtiyacı sormadan kalın mont topladı, ama yaz mevsimiydi. Hangi adım eksikti?|İhtiyacı belirlemek|Projeye isim vermek;Afişi boyamak;Raporu yazmak|Önce gerçek ihtiyaç öğrenilir, sonra yardım planlanır.|tshirt
    Proje bitince rapor yazmak ne işe yarar?|İyi ve eksik yanları görmeye|Projeyi yeniden başa almaya;Ekibi dağıtmaya;İsmi değiştirmeye|Rapor, sonraki projelerimizi daha iyi yapmamızı sağlar.|notebook
    Projenin süresini planlarken hangisini düşünmek gerekir?|Her işin kaç gün süreceğini|Hangi rengin güzel olduğunu;Kimin daha uzun boylu olduğunu;Dün havanın nasıl olduğunu|Süreyi planlarsak işler zamanında biter.|calendar
    Hangi görev paylaşımı daha adildir?|Herkesin yapabileceği bir iş alması|Bütün işleri bir kişinin yapması;Görevlerin hiç konuşulmaması;İşlerin son güne bırakılması|İş bölümü yapınca herkes projeye katkı sağlar.|balance
    “Önce ___, sonra ihtiyaçları belirleriz.” Projenin ilk adımını hangisi tamamlar?|çevremizi gözlemleriz|raporu yazarız;projeyi sınıfta sunarız;ödül alırız|Yardım projesi dikkatli bir gözlemle başlar.|eyes
    Ekipte iki öğrenci farklı fikirler söylüyor. Projenin iyi ilerlemesi için ne yaparlar?|Konuşup ortak karar alırlar|Birbirlerini gruptan çıkarırlar;İki fikri de çöpe atarlar;Fikir söylemeyi yasaklarlar|Farklı düşünceler üzerinde uzlaşırız.|bulb`), ...dy(`
    +Yardım ettiğimiz kişiye önce neye ihtiyacı olduğunu sormak doğrudur.|Herkesin ihtiyacı farklıdır, sormak saygılı bir davranıştır.
    -Yardım projesini yalnız yetişkinler yapabilir.|Çocuklar da büyüklerinin desteğiyle yardım projesi hazırlayabilir.`, 'handshake')],
  'hb3-a3-yardimlasma': [...sec(`
    Empati kurmak ne demektir?|Kendini başkasının yerine koymak|Başkasının yerine oturmak;Herkese aynı hediyeyi vermek;Başkasının işini bozmak|Empati kurunca karşımızdakinin duygusunu daha iyi anlarız.|heart
    Kolunu kıran Tunç bir süre çantasını taşıyamıyor. Tunç’un desteğe ihtiyacı nasıldır?|Geçicidir, iyileşince biter|Ömür boyu hep sürer;Hiç yoktur;Yalnız okuldayken ortaya çıkar|Bazı insanlar kısa süreli, bazıları sürekli desteğe ihtiyaç duyabilir.|bandage
    İşitme yetersizliği olan arkadaşınla konuşurken hangisi ona kolaylık sağlar?|Yüzüne dönük, tane tane konuşmak|Arkanı dönüp alçak sesle konuşmak;Ağzını elinle kapatmak;Yalnız başkasıyla konuşmak|Yüzümüzü görmesi, söylediklerimizi anlamasına yardım eder.|ear
    Tekerlekli sandalye kullanan Asel’in önündeki yola bisiklet bırakılmış. Bu durumda ne yapılmalı?|Bisiklet çekilip yol açılmalı|Asel başka yola gönderilmeli;Bisikletin yanına bir tane daha konmalı;Asel’in evde kalması istenmeli|Yolların açık olması herkesin rahatça hareket etmesini sağlar.|bicycle
    Ezgi yardım etmek istediği kişiye “Yardımcı olmamı ister misin?” diye sordu. Bu neden doğrudur?|Karşısındakinin kararına saygı duyduğu için|Yardım etmeden hemen uzaklaşmak istediği için;Yardım etmekten kaçtığı için;Soru sormayı sevdiği için|Yardım ederken karşımızdakinin isteğine saygı gösteririz.|raisedhand
    Bir işi arkadaşlarımızla yapınca hangi duygu güçlenir?|Birbirimize güven|Yalnızlık;Başkalarını kıskanma;İsteksizlik|Yardımlaşmak insanları birbirine yaklaştırır.|friends
    Hangi örnekte yardımlaşma yoktur?|Kitabını kimseyle paylaşmayan Ozan|Arkadaşına konuyu anlatan İpek;Nineye yer veren Burak;Kedilere su koyan Melek|Yardımlaşma, elimizdekini ve emeğimizi paylaşmaktır.|books
    Yangından etkilenen bir köye yardım gidecek. Bu işi düzenli yapan topluluklar hangileridir?|Yardım dernekleri|Spor kulüpleri;Oyuncak mağazaları;Sinema salonları|Yardım dernekleri ihtiyaç sahiplerine destek ulaştırır.|package
    Metin yaşlı komşusuna gazete okuyor. Komşusu da ona eski oyunları anlatıyor. Bu ne gösterir?|Yardımlaşınca iki taraf da mutlu olur|Yardım yalnız para ile yapılır;Yardım eden hep bir karşılık beklemelidir;Yaşlılar yardım istemez|Yardımlaşma insanlar arasındaki bağı güçlendirir.|newspaper
    “Birine yardım ederken ___ ve anlayışlı oluruz.” Boşluğa hangisi gelir?|sabırlı|aceleci;alaycı;öfkeli|Sabır ve anlayış, yardım ederken önemli değerlerdir.|hourglass`), ...dy(`
    -Yardım etmek için mutlaka çok paramız olmalıdır.|Kitap okumak, yer vermek, dinlemek de yardımdır.`, 'handshake')],
  'hb3-a3-meslek-bilmeceleri': [...sec(`
    Çantamda mektuplar, paketler var, adresleri tek tek bulurum. Ben kimim?|Postacı|Polis;Aşçı;Pilot|Postacı mektup ve paketleri sahibine ulaştırır.|package
    Hamuru yoğurur, sabah erkenden sıcacık ekmek çıkarırım. Ben kimim?|Fırıncı|Çiftçi;Bahçıvan;Doktor|Fırıncı, undan ekmek pişirir.|bread
    Atların ayağına nal çakardım, şimdi beni az görürsünüz. Hangi mesleğim?|Nalbant|Semerci;Yorgancı;Esnaf|Atla ulaşım azalınca nalbantlık da azaldı.|horse
    Pamuklu örtüleri elde diker, kışın sizi sıcak tutarım. Hangi mesleğim?|Yorgancı|Nalbant;Fırıncı;Semerci|Yorgancılık bugün daha az karşılaştığımız mesleklerdendir.|bed
    Ekranda kod yazarım, bilgisayar programları hazırlarım. Mesleğim nedir?|Yazılım mühendisi|Hemşire;Postacı;Bilgisayar satıcısı|Yazılım mühendisleri bilgisayar programları geliştirir.|laptop
    Uçağa binmem, uçan aracı yerden kumandayla yönetirim. Mesleğim nedir?|Drone pilotu|Uçak pilotu;Ambulans şoförü;Şehir planlamacısı|İnsansız hava araçlarını kullanan kişi drone pilotudur.
    Budama makası, sulama hortumu ve kürek kullanan kişinin mesleği hangisidir?|Bahçıvan|Aşçı;Polis;Mühendis|Bahçıvan ağaç ve çiçeklerin bakımını yapar.|plantpot
    Tahta, kitap ve kalemle çalışan kişi hangi ihtiyacımızı karşılar?|Eğitim|Ulaşım;Beslenme;Güvenlik|Öğretmenler eğitim alanında çalışır.|teacher
    Dükkânında çeşitli ürünler satan kişiye ne denir?|Esnaf|Hemşire;Pilot;Nalbant|Esnaf, günlük ihtiyaçlarımızı bulmamızı sağlar.|store
    Bozulan robotları onarır, bakımını yaparım. Beni hangi listede bulursun?|Yeni meslekler listesinde|Unutulan meslekler listesinde;Bahçe işleri listesinde;Mutfak işleri listesinde|Robot teknisyenliği yakın zamanda duymaya başladığımız bir meslektir.|robot
    Bilmecede ipuçları şunlar: tencere, önlük, tarif. Hangi mesleği anlatıyor?|Aşçılık|Postacılık;Öğretmenlik;Şoförlük|Aşçı, tarife göre yemek hazırlar.|cook
    Siren çalan araçla hastayı hastaneye hızla ulaştırırım. Ben kimim?|Ambulans şoförü|Servis şoförü;Pilot;Postacı|Ambulans şoförü hastaların tedaviye çabuk ulaşmasını sağlar.|ambulance`), ...dy(`
    +Semercilik ve nalbantlık bugün eskisi kadar sık görülmez.|Teknoloji ve ihtiyaçlar değişince bazı meslekler azalır.`)],
  'hb3-a3-meslekler': [...sec(`
    Şehirde bir gün hiç kimse çöpleri toplamasa ne olurdu?|Çevre kirlenir, sağlığımız bozulurdu|Sokaklar daha geniş olurdu;Çöpler birkaç günde kendiliğinden yok olurdu;Hava daha temiz olurdu|Her meslek toplumun bir ihtiyacını karşılar.|trash
    Bilge meslek seçerken en önce neye bakmalıdır?|İlgi ve yeteneklerine|Arkadaşının seçimine;Mesleğin adının kısa olmasına;İş yerinin rengine|İlgi duyduğumuz ve becerimize uygun işte daha başarılı oluruz.|thinking
    Güneş ve rüzgârdan enerji üretmek için çalışan yeni meslek hangisidir?|Sürdürülebilir enerji mühendisliği|İnsansız hava aracı pilotluğu;Robot teknisyenliği;Yapay zekâ uzmanlığı|Bu mühendisler doğaya zarar vermeyen enerji kaynaklarıyla çalışır.|sun
    Doktor ekmeğini fırından alır, fırıncı hastalanınca doktora gider. Bu iki cümle neyi anlatır?|Mesleklerin birbirine ihtiyaç duyduğunu|Fırıncının doktordan önemli olduğunu;Herkesin aynı işi yaptığını;Doktorun ekmek pişirdiğini|Meslek sahipleri birbirinin ihtiyacını karşılar.|bread
    Bir meslek sahibiyle görüşeceksin. Hangi soru mesleğin topluma katkısını öğrenmeni sağlar?|“İşiniz insanlara nasıl yardım ediyor?”|“Bugün hava sizce nasıl?”;“En sevdiğiniz renk hangisi?”;“Geçen yaz tatilde nerelere gittiniz?”|Doğru soru, konuyla ilgili bilgi almamızı sağlar.|microphone
    Aşağıdaki bilgilerden hangisi yanlıştır?|Bazı meslekler toplum için gereksizdir|Meslek için eğitim almak gerekir;İhtiyaçlar değişince yeni meslekler doğabilir;Meslekler zamanla değişebilir|Bütün meslekler toplum için önemli ve değerlidir.
    Bir köprü yapılırken mühendis, işçi ve şoför birlikte çalışıyor. Bu neye örnektir?|Meslekler arası iş birliğine|Mesleklerin yarışmasına;Herkesin tek başına çalışmasına;Mesleklerin kaybolmasına|Büyük işler farklı meslek sahiplerinin emeğiyle tamamlanır.|construction
    Bugün bazı ameliyatlarda robotlar doktora yardım ediyor. Bundan hangi sonuç çıkar?|Teknoloji mesleklerin yapılışını değiştirir|Artık hastanelerde doktorlara gerek kalmamıştır;Meslekler hiç değişmez;Robotlar hastalanır|Teknoloji meslekleri değiştirir ama insan emeğine ihtiyaç sürer.|robot2
    “Farklı alanlarda ilerleyen toplumlar ___ olur.” Boşluğa hangisi gelir?|güçlü|yalnız;yorgun;sessiz|Bilim, sanat ve sporda ilerlemek ülkemizi güçlendirir.|globe`), ...dy(`
    +Bir mesleği iyi yapabilmek için eğitim almak gerekir.|İnsanlar mesleklerini eğitim alarak öğrenir.
    -Meslekler hiç değişmez, yüz yıl sonra da hepsi aynı kalır.|Teknoloji ve ihtiyaçlar değiştikçe meslekler de değişir.`, 'construction')],
}
