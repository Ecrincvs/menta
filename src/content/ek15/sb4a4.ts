/** 4. SINIF SOSYAL BİLGİLER · 4. ada (Bilim, Teknoloji ve Toplum) ek soruları */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const SB4A4: Record<string, Gen[]> = {
  'sb4-a4-teknoloji-hayatimizda': [...sec(`
    Büyük şehirlerde otomobil sayısı çok arttı. Bu durum hangi sorunu doğurur?|Trafik sıkışıklığını|Su baskınını;Kitap azlığını;Toprak kaymasını|Çok sayıda araç yolların tıkanmasına neden olur.|traffic2
    Sinan başka ülkedeki teyzesiyle görüntülü konuşuyor. Teknoloji hangi ihtiyacını karşılıyor?|Haberleşme|Beslenme;Barınma;Isınma|Görüntülü konuşma, uzaktakilerle iletişim kurmamızı sağlar.|laptop
    Kaan boş zamanının tamamını bilgisayarda geçiriyor. Bunun olumsuz sonucu ne olabilir?|Arkadaşlarına zaman kalmaz|Bilgisayarı hiç eskimez;Dışarıda çok oynar;Uykusu daha düzenli olur|Aşırı ekran kullanımı sosyal yaşamımızı azaltır.
    İlk kez gideceğin bir müzeyi telefonundaki harita uygulamasıyla aramak ne sağlar?|Yolu kolayca bulmamı|Müzeye biletsiz girmemi;Müzenin yerini değiştirmemi;Yolda hiç yürümememi|Harita uygulaması nereden gideceğimizi gösterir.
    Hangisi teknolojinin olumsuz etkilerinden biridir?|Hava kirliliğinin artması|Yolculukların kısalması;Haberlerin çabuk ulaşması;Hastalıkların erken bulunması|Araç ve fabrikalardan çıkan duman havayı kirletir.|factory
    Dağların içinden geçen tüneller yolculara ne kazandırır?|Yolculuk süresi kısalır|Yolculuk daha pahalı olur;Dağlar yükselir;Araçlar ağırlaşır|Tünel, dağın çevresini dolaşmadan geçmeyi sağlar.|car
    Elektrik kesildi. Evdeki hangi eşya çalışmaz?|Buzdolabı|Makas;Cetvel;Çatal|Buzdolabı elektrikle çalışan teknolojik bir üründür.|plug
    Akıllı telefonla yapabildiğimiz hangi iş eski ev telefonlarıyla yapılamazdı?|Fotoğraf çekmek|Uzaktakiyle konuşmak;Numara çevirmek;Zil sesini duymak|Yeni telefonlarda birçok ürünün işi bir aradadır.|telephone`), ...dy(`
    +Bir teknolojik ürünün hem yararlı hem zararlı yönü olabilir.|Önemli olan ürünü doğru ve gerektiği kadar kullanmaktır.
    -Teknolojik ürünleri yalnızca bilim insanları kullanır.|Evde, okulda ve sokakta hepimiz teknoloji kullanırız.
    -Mutfakta yemek hazırlarken teknolojiden yararlanmayız.|Ocak, fırın ve buzdolabı teknolojik ürünlerdir.`, 'gear'), ...sira(`
    Çamaşır makinesiyle çamaşır yıkamayı sırala.|Çamaşırları renklerine ayır > Makineye yerleştir > Programı seç > Yıkananları as|Renkliler ve beyazlar önce ayrılırsa renkler birbirine geçmez.`), ...oku(`İdil’in Sabahı|clock|İdil sabah telefonunun alarmıyla uyandı. Annesi tost makinesinde kahvaltı hazırladı. İdil metroyla okula gitti. Derste öğretmeni etkileşimli tahtada bir belgesel açtı. İdil, “Bugün kaç teknolojik ürün kullandım acaba?” diye düşündü.`, `
    İdil ulaşım için hangi teknolojik üründen yararlandı?|Metro|Telefon;Tost makinesi;Etkileşimli tahta|Metro, şehir içinde yolcu taşır.
    Metinde eğitim için kullanılan ürün hangisidir?|Etkileşimli tahta|Tost makinesi;Metro;Telefonun alarmı|Öğretmen belgeseli tahtada izletti.`)],

  'sb4-a4-icat-fikirleri': [...sec(`
    Can’ın büyükannesi ilacını almayı unutuyor. Hangi icat ona yardım eder?|Saati gelince öten ilaç kutusu|Karanlıkta parlayan spor ayakkabı;Kendi kapanan şemsiye;Müzik çalan kalem|İyi bir icat, belirli bir ihtiyaca çözüm bulur.|pill
    Karanlıkta kapının kilidini bulamayan biri için en yararlı ürün hangisidir?|Ucunda ışık olan anahtar|Kokulu anahtarlık;Çok renkli bir kapı kolu;Uzun saplı süpürge|Işık, kilidin yerini görmeyi sağlar.|key
    Bazı trafik ışıkları geçiş zamanını sesle de bildirir. Bu düzen en çok kimlere yardım eder?|Görme engelli yayalara|Uçak pilotlarına;Tarlada çalışan çiftçilere;Denizdeki kaptanlara|Işığı göremeyenler sesi duyarak güvenle geçer.|trafficlight
    Leonardo da Vinci uçan araçlar tasarlarken hangi canlılardan esinlendi?|Kuşlardan|Balıklardan;Karıncalardan;Atlardan|Mucitler doğayı gözlemleyerek fikir bulabilir.|bird2
    Wright Kardeşler önceki uçma denemelerini inceleyip kendi uçağını yaptı. Bu neyi gösterir?|Buluşlar önceki çalışmalardan yararlanır|Buluşlar hep rastlantıyla olur;Eski çalışmalar yeni buluşlara yaramaz;İcatları yalnız kardeşler yapar|Bilim insanları birbirinin deneyiminden öğrenir.
    Bir buluşun kime ait olduğunu gösteren resmî belgeye ne denir?|Patent|Karne;Bilet;Garanti belgesi|Patent, buluş sahibinin hakkını korur.
    İlk cep telefonu çok büyük ve ağırdı. Neden küçültülmüş olabilir?|Kolay taşınsın diye|Daha az çalsın diye;Kimse almasın diye;Yalnız evde kullanılsın diye|Ürünler, kullananların ihtiyacına göre geliştirilir.|phone
    Edison karbon tel kullanarak ampulün hangi yönünü geliştirdi?|Daha uzun süre yanmasını|Daha ağır olmasını;Yanarken ses çıkarmasını;Suda yüzmesini|Önceki denemelerde ışık kısa sürede sönüyordu.|bulb
    Naylon poşet toprağı kirletiyor. Alışverişte onun yerine ne kullanabiliriz?|Bez çanta|Daha kalın poşet;Plastik kutu;Köpük tabak|Bez çanta yıkanıp yıllarca kullanılabilir.
    Giysilere yapışan pıtrak dikeni hangi ürüne ilham vermiştir?|Cırt cırtlı banda|Düğmeye;Fermuara;Çengelli iğneye|Cırt cırtlı bantta da küçük kancalar vardır.`), ...dy(`
    +Bir icat, başka icatların yapılmasına yol açabilir.|Tekerlek, araba ve değirmen gibi birçok araçta kullanılmıştır.
    -İhtiyaçlar değişse bile ürünler hep aynı kalır.|Yeni ihtiyaçlar ürünlerin değişmesini sağlar.`, 'bulb'), ...oku(`Yağmur Zili|bell|Defne’nin ailesi çamaşırları balkona asıyordu. Ansızın bastıran yağmurda çamaşırlar hep ıslanıyordu. Defne, ıslanınca öten küçük bir zil tasarladı. İlk modeli yağmurda bozuldu. Defne zilin çevresini su geçirmeyen bir kutuyla kapladı. Şimdi ilk damlada zil çalıyor.`, `
    Defne’yi bu zili yapmaya yönelten neydi?|Çamaşırların ıslanması|Zil sesini sevmesi;Yarışmaya katılmak istemesi;Balkonun küçük olması|Evdeki bir sorun, icadın çıkış noktası oldu.
    Defne ilk modelin sorununu nasıl çözdü?|Zili bir kutuyla koruyarak|Zili çöpe atarak;Çamaşırları içeri asarak;Yağmurun durmasını bekleyerek|Sorunun nedenini buldu ve tasarımını geliştirdi.`)],

  'sb4-a4-dogru-kullanim': [...sec(`
    Bir ürünün kullanım kılavuzunda hangisi yazmaz?|Kaç tane satıldığı|Nasıl temizleneceği;Nasıl çalıştırılacağı;Güvenlik uyarıları|Kılavuz satış bilgisini değil, doğru kullanımı anlatır.
    Akşam ders çalışırken masa lambasının ışığı nereye gelmelidir?|Kitabın üzerine|Gözlerimizin içine;Lambanın arkasına;Pencerenin dışına|Göze doğrudan gelen ışık gözü yorar.
    Televizyon izlemek için hangi oturuş daha sağlıklıdır?|Uzakta ve dik oturmak|Ekranın dibinde oturmak;Yerde yüzüstü yatmak;Öne iyice eğilmek|Uygun uzaklık gözümüzü, dik oturmak sırtımızı korur.|television
    Bilgisayar başında hep öne eğilerek oturan birinde ne görülebilir?|Boyun ve sırt ağrısı|Boyunun uzaması;Sesinin kalınlaşması;Saçının kıvrılması|Yanlış oturmak duruş bozukluğuna yol açabilir.
    Bilgisayar ekranını en doğru nereye yerleştiririz?|Göz hizasının biraz altına|Tavana yakın bir yere;Arkamızda kalan bir masaya;Yere, ayağımızın yanına|Böylece boynumuzu zorlamadan ekrana bakarız.
    112’yi şaka yapmak için aramak neden yanlıştır?|Yardım bekleyeni geciktirir|Telefonun rengini soldurur;Arkadaşları güldürmez;Telefonu yavaşlatır|Görevliler gereksiz aramayla uğraşırken biri yardımsız kalabilir.|ambulance
    Televizyon programlarının başında görünen akıllı işaretler neyi bildirir?|Hangi yaşa uygun olduğunu|Saat kaçta biteceğini;Kaç kişinin izlemekte olduğunu;Nerede çekildiğini|Bu işaretlere bakarak yaşımıza uygun programı seçeriz.
    Kulaklıkla uzun süre çok yüksek sesle müzik dinlemek neye zarar verir?|İşitmemize|Tat almamıza;Koku almamıza;Boyumuza|Yüksek ses zamanla işitme kaybına yol açabilir.|headphone
    Gece uyurken telefonu nereye koymalıyız?|Kapatıp yatağımızdan uzağa|Açık hâlde yastığın altına;Elimizin içine;Yorganın içine|Telefon kapalı ve uzakta olursa uykumuz bölünmez.
    Prize takılı bir fişi nasıl çekeriz?|Fişin gövdesinden tutarak|Kablosuna sıkıca asılarak;Islak bezle sararak;Kabloyu keserek|Kablodan çekmek onu koparabilir ve tehlikelidir.|plug
    Tabletin şarjı doldu. Şimdi ne yapmak doğrudur?|Şarj aletini prizden çekmek|Gece boyu takılı bırakmak;Tableti suyla silmek;İkinci bir şarj aleti takmak|Böylece elektrik boşa harcanmaz.|battery2
    Bilgisayarına tanımadığın birinden bir bağlantı geldi. Ne yaparsın?|Açmadan büyüğüme gösteririm|Hemen tıklarım;Arkadaşlarıma da gönderirim;Adresimi yazarım|Güvenli internet için tanımadığımız bağlantıları açmayız.
    İki kardeş aynı tableti kullanmak istiyor. En doğru çözüm hangisi?|Süreyi eşit paylaşmak|Tableti saklamak;Tartışıp küsmek;Tableti ortadan ayırmak|Süre belirlemek hem adil hem sağlıklıdır.`), ...sira(`
    Tableti ölçülü kullanmayı sırala.|Süreni belirle > Uygulamanı aç > Süren dolunca kapat > Dışarı çıkıp oyna|Süreyi baştan belirlersek ekran başında fazla kalmayız.`)],

  'sb4-a4-hangi-alanda': [...sec(`
    Öğretmen bir çalışma kâğıdını otuz öğrenci için çoğaltacak. Hangi aracı kullanır?|Fotokopi makinesi|Mikroskop;Telsiz;Teleskop|Fotokopi makinesi belgenin aynısını kâğıda basar.|printer
    Fırın, ocak ve buzdolabı en çok hangi alandaki ihtiyacımızı karşılar?|Beslenme|Ulaşım;Haberleşme;Eğitim|Bu ürünler yiyecekleri pişirir ya da saklar.
    Doktor kalbinin atışını hangi araçla dinler?|Stetoskop|Projeksiyon aleti;Hesap makinesi;Pusula|Stetoskop vücudumuzdaki sesleri duyurur.|doctor
    Elektrikli süpürge ile çamaşır makinesinin ortak kullanım alanı nedir?|Temizlik|Sağlık;Haberleşme;Tarım|İkisi de evimizde temizlik işini kolaylaştırır.|broom
    Denizdeki kaptan, limandaki görevliyle hangi araçla konuşur?|Telsiz|Daktilo;Yazıcı;Mikroskop|Telsiz, sesi kablosuz olarak iletir.|ship
    Hangi üçlünün tamamı ulaşımda kullanılır?|Metro, gemi, uçak|Metro, ütü, radyo;Gemi, fırın, telefon;Uçak, yazıcı, ocak|Metro, gemi ve uçak insanları ve yükleri taşır.
    Okulun kapısındaki kameralar en çok ne için kullanılır?|Güvenliği sağlamak için|Ders anlatmak için;Yemek pişirmek için;Bahçedeki çiçekleri sulamak için|Kameralar giriş çıkışları izlemeye yarar.|camera
    Hangi ürünle hem haberleri öğrenir hem film izleriz?|Televizyon|Buzdolabı;Ütü;Termometre|Televizyon bilgi edinme ve eğlenme aracıdır.
    Sınıftaki bir videoyu duvara büyüterek yansıtmak için ne gerekir?|Projeksiyon aleti|Fotokopi makinesi;Müzik seti;Telsiz|Projeksiyon aleti görüntüyü büyük bir yüzeye yansıtır.
    Tomografi cihazıyla çalışan bir görevliyi nerede görürüz?|Hastanede|Tren garında;Okulda;Postanede|Tomografi, vücudun içini görüntüleyen bir sağlık cihazıdır.|hospital`), ...dy(`
    -Her teknolojik ürün yalnızca tek bir yerde kullanılabilir.|Bilgisayar okulda, hastanede ve evde kullanılabilir.
    +Tarımda makine kullanmak, işlerin daha kısa sürede bitmesini sağlar.|Traktör, tarlayı elle kazmaktan çok daha hızlı sürer.`, 'gear')],

  'sb4-a4-eskiden-nasildi': [...sec(`
    Elektrikli ütü yokken giysiler neyle ütülenirdi?|Kömürlü ütüyle|Saç kurutma makinesiyle;Tost makinesiyle;Elektrik süpürgesiyle|Ütünün içine konan kor kömür onu ısıtırdı.
    Harita uygulamaları yokken yolcular yolu nasıl bulurdu?|Kâğıt haritaya bakarak|Mesaj göndererek;Uyduya bağlanarak;Akıllı saatine sorarak|Yola çıkarken yanlarına o yerin haritasını alırlardı.|map
    Eski fotoğraf makinelerinin içine ne takılırdı?|Film|Hafıza kartı;Kulaklık;Yazıcı|Çekilen fotoğraflar film banyo edilince görülürdü.|camera
    İnternet yokken tatilde kalacak yer arayan biri nereye bakardı?|Gazete ilanlarına|Sosyal medyaya;Telefon uygulamasına;E-postasına|Gazete ve televizyon reklamları yol gösterirdi.|newspaper
    İlk saç kurutma makinelerini kullanmak neden zordu?|Çok ağır oldukları için|Çok küçük oldukları için;Hiç ısınmadıkları için;Kâğıttan yapıldıkları için|Zamanla hafifleyip elde taşınır hâle geldiler.
    Büyükannen bir haberi mektupla on günde alırdı, sen aynı haberi saniyede alıyorsun. Ne değişti?|Haberleşme hızlandı|Haberler azaldı;İnsanlar yazmayı bıraktı;Yollar uzadı|Bilgi artık çok kısa sürede paylaşılıyor.
    Hangi araç günümüzde neredeyse hiç kullanılmıyor?|Telgraf|Ütü;Yazıcı;Fotoğraf makinesi|Telgrafın yerini telefon ve internet aldı.
    Eskiden komşu illere yolculuk neden günler sürebilirdi?|Araçlar yavaş olduğu için|İller birleşik olduğu için;Saatler olmadığı için;Yollar kısa olduğu için|Hayvanların çektiği araçlar motorlu araçlardan yavaştır.
    Eskiden bilet almak için gişeye gidilirdi. Bugün başka nasıl alabiliriz?|İnternetten|Daktiloyla;Telgrafla;Abaküsle|Sanal bilet almak zaman kazandırır.|train`), ...dy(`
    +Eskiden araştırma ödevleri için çoğunlukla kitaplara bakılırdı.|Kitaplar bugün de önemli bilgi kaynağımızdır.
    -Televizyon yokken insanlar hiç eğlenmezdi.|Masallar, oyunlar ve sohbetlerle eğlenirlerdi.`), ...oku(`Evdeki Tek Telefon|telephone|Büyükbabam anlattı: “Mahallede bir tek bizim evde telefon vardı. Numarayı kadranı çevirerek arardık. Komşulara telefon gelince koşup haber verirdim. Sıra beklerken herkes sohbet ederdi.” Ben de cebimdeki telefona bakıp gülümsedim.`, `
    Metne göre o yıllarda telefon için hangisi söylenebilir?|Çok az evde bulunurdu|Her çocukta vardı;Cepte taşınırdı;Fotoğraf da çekerdi|Mahallede yalnızca bir evde telefon varmış.
    O dönemde telefonla aramak nasıl yapılırdı?|Kadran çevrilerek|Ekrana dokunularak;Sesle komut verilerek;Yüz okutularak|Eski telefonlarda numaralar kadran çevrilerek girilirdi.`)],

  'sb4-a4-mucit-dogru-yanlis': [...sec(`
    Samuel Morse haberleşme için ne geliştirdi?|İşaretlerden oluşan bir alfabe|Kanatlı bir uçma aracı;Karbon telli bir lamba;Görüntü gösteren büyük bir kutu|Mors alfabesinde harfler nokta ve çizgilerle gösterilir.
    “Telgraf” sözcüğü ne anlama gelir?|Uzaktan yazan|Uzaktan gören;Yakından duyan;Hızlı koşan|Telgrafla iletiler uzak yerlere gönderilirdi.
    Lagari Hasan Çelebi gökyüzüne yükselmek için sırtına ne bağlamıştır?|Roket|Balon;Uçurtma;Yelken|Yükseldikten sonra denize indiği anlatılır.|rocket
    Martin Cooper cep telefonunu hangi teknolojiyi geliştirerek yaptı?|Telsiz|Pusula;Buharlı makine;Matbaa|Telsiz de sesi kablosuz iletir.
    Bir bilim insanının deneyi beklediği gibi sonuçlanmadı. Ne yapması doğrudur?|Nedenini araştırması|Sonucu gizlemesi;Çalışmayı bırakması;Sonucu değiştirip yazması|Yanlış sonuçlar da bize yeni şeyler öğretir.|testtube
    Hangi soru bir mucidin aklından geçebilir?|“Bunu nasıl kolaylaştırırım?”|“Bunu neden merak edeyim?”;“Başkası yapsa olmaz mı?”;“Hiç denemesem mi?”|Mucitler çözüm arayan sorular sorar.|thinking
    Hangi çocuk düzenli gözlem yapıyor?|Fidanı her gün ölçen Bora|Fidanı hiç görmeyen Ece;Fidanı unutan Kaya;Fidanın yalnız adını bilen Naz|Gözlem, dikkatle ve düzenli olarak incelemektir.|seedling
    Mucitler fikirlerini neden not alır?|Unutmamak ve geliştirmek için|Defteri bitirmek için;Yazılarını renkli süslemek için;Fikri yok etmek için|Notlar, sonraki denemelerde yol gösterir.|notebook
    Arkadaşının icat fikrini sınıfa anlatacaksın. Nasıl davranırsın?|Fikrin ona ait olduğunu söylerim|Fikri benimmiş gibi anlatırım;Fikriyle alay ederim;Fikri yanlış anlatırım|Başkasının buluşuna saygı göstermek dürüstlüktür.
    Baird’in televizyonu, radyodaki sese neyi eklemiştir?|Görüntüyü|Kokuyu;Tadı;Isıyı|Radyoda yalnız dinler, televizyonda izleriz de.|television
    Tasarladığın ürün çalışıyor ama suyu kirletiyor. Ne yapmalısın?|Zararsız bir yol aramalıyım|Kimseye söylememeliyim;Daha çok üretmeliyim;Suyu suçlamalıyım|İyi bir buluş doğaya da zarar vermemelidir.|droplet`), ...sira(`
    Bir bilim insanının çalışmasını sırala.|Soru sorar > Tahminde bulunur > Deney yapar > Sonucu açıklar|Bilimsel çalışma merak edilen bir soruyla başlar.|scientist`)],

  'sb4-a4-teknoloji-alanlari': [...sec(`
    Telsiz, telefon ve e-postanın ortak görevi nedir?|Haber iletmek|Yük taşımak;Hasta iyileştirmek;Yemek pişirmek|Üçü de iletişim alanında kullanılır.
    Ambulans hangi iki alanı birleştiren bir araçtır?|Sağlık ve ulaşım|Tarım ve eğitim;İletişim ve temizlik;Beslenme ve tarım|Hem taşıma yapar hem de içinde sağlık araçları bulunur.
    Bisiklet neden çevre dostu bir ulaşım aracıdır?|Yakıt kullanmadığı için|Çok hızlı gittiği için;İki tekerlekli olduğu için;Ağır yük taşıdığı için|Bisiklet duman çıkarmaz, havayı kirletmez.|bicycle
    Röntgen filmine bakan doktor neyi görebilir?|Kemikleri|Düşünceleri;Sesleri;Kokuları|Röntgen, kırık kemikleri bulmaya yardım eder.|bone
    “Metro, gemi, stetoskop, otobüs” grubuna uymayan hangisidir?|Stetoskop|Metro;Gemi;Otobüs|Stetoskop sağlıkta, ötekiler ulaşımda kullanılır.
    Bir kasabaya tren yolu yapıldı. Kasabalıların hangi işi en çok kolaylaştı?|Başka yerlere gitmek|Yemek pişirmek;Çamaşırları yıkamak;Ateş ölçmek|Tren, ulaşım alanındaki bir teknolojidir.|train`), ...dy(`
    -Tansiyon aleti haber göndermek için kullanılır.|Tansiyon aleti bir sağlık aracıdır.
    +Telefon, acil bir durumda sağlık ekibine ulaşmamızı sağlar.|İletişim teknolojisi sağlık alanına da yardım eder.`), ...sira(`
    Kolu ağrıyan bir çocuğun hastanedeki işlemlerini sırala.|Muayene olur > Röntgeni çekilir > Doktor röntgene bakar > Tedavisi yapılır|Doktor, neden ağrıdığını öğrenmeden tedaviye başlamaz.|hospital`)],

  'sb4-a4-gelisim-sirasi': [...sira(`
    Ütüleri eskiden yeniye sırala.|Kömürlü ütü > Elektrikli ütü > Buharlı ütü|Elektrikten önce ütüler kömürle ısıtılırdı.
    Uçmanın öyküsünü eskiden yeniye sırala.|Kanat takıp uçma denemeleri > İlk motorlu uçak > Yolcu uçakları > Uzay araçları|Her adım, önceki denemelerden öğrenilerek atıldı.|airplane
    Tekerleği eskiden yeniye sırala.|Dolu tahta tekerlek > Parmaklıklı tahta tekerlek > Havalı lastik tekerlek|Tekerlek zamanla daha hafif ve rahat oldu.|wheel
    Telefonun gelişimini eskiden yeniye sırala.|Bell’in telefonu > İlk cep telefonu > Akıllı telefon|İlk cep telefonu büyük ve ağırdı, zamanla küçülüp akıllandı.|telephone
    Ampulün gelişimini eskiden yeniye sırala.|Kısa ömürlü platin şerit > Cam tüp içinde platin tel > Uzun süre yanan karbon tel|Her mucit bir öncekinin çalışmasını geliştirdi, Edison karbon tel kullandı.|bulb
    Çamaşır yıkamayı eskiden yeniye sırala.|Leğende elle yıkama > Kol gücüyle çalışan makine > Tam otomatik makine|Makineler geliştikçe insanın yaptığı iş azaldı.|soap
    Buluşları tarihlerine bakarak eskiden yeniye sırala.|1793 telgraf > 1802 ilk elektrik ışığı > 1903 ilk motorlu uçuş > 1973 cep telefonu|Yılı küçük olan buluş daha eskidir.|calendar
    Uçmak için çalışanları eskiden yeniye sırala.|Leonardo da Vinci > Hezarfen Ahmet Çelebi > Wright Kardeşler|Leonardo 15., Hezarfen 17., Wright Kardeşler 20. yüzyılda çalıştı.|bird2
    Yolculukta yol bulmayı eskiden yeniye sırala.|Yoldakilere sorma > Kâğıt haritaya bakma > Telefonda harita uygulaması|Harita uygulaması, bulunduğumuz yeri de gösterir.|map
    Fotoğraf makinelerini eskiden yeniye sırala.|Filmli makine > Dijital makine > Telefon kamerası|Fotoğraf çekmek için artık film gerekmiyor.`), ...sec(`
    Radyo, televizyon ve internetten hangisi en son yaygınlaştı?|İnternet|Radyo;Televizyon|Önce radyo, sonra televizyon, en son internet yayıldı.
    İlk motorlu uçuş 1903’te yapıldı. 2023’te üzerinden kaç yıl geçmişti?|120|100;130;20|2023’ten 1903 çıkınca 120 kalır.
    Telgraf 1793’te, cep telefonu 1973’te ortaya çıktı. Arada kaç yıl vardır?|180|80;170;200|1973’ten 1793 çıkınca 180 kalır.
    Elektrikli ev aletlerinin yayılması için önce ne gerekliydi?|Evlere elektrik gelmesi|Telefonun küçülmesi;İnternetin hızlanması;Uçakların hızlı yapılması|Bir gelişme, başka gelişmelerin önünü açar.|zap
    Geleceğin otomobilini tasarlıyorsun. Hangi özellik onu daha iyi yapar?|Havayı kirletmemesi|Daha çok gürültü yapması;Daha çok yakıt harcaması;Daha zor durması|Yeni ürünler eski sorunları çözmelidir.|car`)],

  'sb4-a4-oyun-bilim-fuari': [...sec(`
    Fuardaki robot, sahildeki plastikleri topluyor. Hangi soruna çözüm arıyor?|Çevre kirliliğine|Trafik sıkışıklığına;Uykusuzluğa;Yiyecek israfına|Robot, denize karışabilecek çöpleri toplar.|robot
    Bir stantta merdiven çıkabilen tekerlekli sandalye var. Bu ürün neyi kolaylaştırır?|Binalara girip çıkmayı|Uzaktaki yıldızı görmeyi;Yemek pişirmeyi;Fotoğraf basmayı|İyi tasarımlar herkesin özgürce hareket etmesini sağlar.
    Stanttaki bir düzeneği merak ettin. Önce ne yaparsın?|Görevliden izin isterim|Düğmelere rastgele basarım;Parçalarını sökerim;Fişini çekerim|Bilmediğimiz bir aracı izinsiz kullanmak tehlikeli olabilir.
    Güneş enerjisiyle çalışan bahçe lambasının üstünlüğü nedir?|Fişe takılması gerekmez|Yalnız gündüzleri yanar;Hiç ışık vermez;Pahalı kömür yakar|Gündüz güneşten aldığı enerjiyi gece kullanır.|sun
    Bir düzenek toprağı ölçüyor ve yalnızca kuruyunca sulama yapıyor. Neyi korumuş olur?|Suyu|Kâğıdı;Kömürü;Camı|Gereksiz sulama yapılmaz, su boşa akmaz.|droplet
    Projeni ziyaretçilere tanıtırken önce neyi anlatmalısın?|Hangi ihtiyacı karşıladığını|Masanın kaç ayağının olduğunu;Fuara neyle geldiğini;Afişin kaç lira tuttuğunu|Bir ürünün değeri çözdüğü sorundan anlaşılır.
    Bilim projelerini destekleyen Türkiye Bilimsel ve Teknolojik Araştırma Kurumunun kısa adı nedir?|TÜBİTAK|TBMM;TSE;TİKA|TÜBİTAK bilimsel çalışmaları destekler.|lab`), ...sira(`
    Bilim fuarına hazırlanmayı sırala.|Proje konunu seç > Malzemelerini topla > Projeni yap > Fuarda tanıt|Konu belli olmadan malzeme toplanmaz.`), ...dy(`
    +Atık eşyalar kullanarak yeni bir ürün tasarlayabiliriz.|Böylece hem kaynak korunur hem fikir üretilir.
    -Fuarda bir başkasının projesini sormadan değiştirebiliriz.|Başkalarının emeğine saygı gösteririz.`)],
}
