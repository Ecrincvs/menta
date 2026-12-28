/** 4. SINIF SOSYAL BİLGİLER · 3. ada (İnsanlar, Yerler ve Çevreler) ek soruları */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const SB4A3: Record<string, Gen[]> = {
  'sb4-a3-yonler': [...sec(`
    Kollarını açtın, sağ kolun doğuyu gösteriyor. Sırtın hangi yöne dönüktür?|Güney|Kuzey;Batı;Doğu|Önümüz kuzey olunca arkamız güney olur.
    Yüzünü güneye dönersen sağ kolun hangi yönü gösterir?|Batı|Doğu;Kuzey;Güney|Güneye bakınca sağımız batı, solumuz doğudur.
    Güney ile batının tam ortasındaki yön hangisidir?|Güneybatı|Güneydoğu;Kuzeybatı;Kuzeydoğu|Ara yönler, arasında kaldıkları iki ana yönün adını alır.
    Kuzeybatının tam karşısında hangi yön vardır?|Güneydoğu|Kuzeydoğu;Güneybatı;Kuzey|Kuzeyin karşısı güney, batının karşısı doğudur.
    Kutup Yıldızı’na halk arasında verilen öbür ad nedir?|Demirkazık|Samanyolu;Gökkuşağı;Dolunay|Kutup Yıldızı yerinden oynamıyormuş gibi göründüğü için bu adı almıştır.|glowstar
    Pusulanın yönü doğru göstermesi için onu nasıl tutarız?|Yere paralel, düz|Ters çevirerek;Sürekli sallayarak;Eğik, yan yatırarak|Pusula yatay durunca iğnesi rahatça döner.
    Gökyüzü bulutlu olduğu için yıldızlar görünmüyor. İzciler yönlerini neyle bulabilir?|Pusulayla|Takvimle;Termometreyle;Teraziyle|Pusula bulutlu havada da çalışır.|cloud
    Ege batıya doğru yürüyüp göle vardı. Aynı yoldan dönerken hangi yöne yürür?|Doğuya|Batıya;Kuzeye;Güneye|Dönüş yönü, gidiş yönünün tersidir.|walking
    Ormanda ağaçların yosunlu yüzü sağında kalıyor. Sen hangi yöne bakıyorsun?|Batıya|Doğuya;Güneye;Kuzeye|Yosun kuzeydedir. Kuzey sağımızdaysa önümüz batıdır.|tree
    Ela sabah erkenden, güneşi tam karşısına alarak yürüyor. Hangi yöne gidiyor?|Doğuya|Batıya;Güneye;Kuzeye|Güneş sabah doğu yönünde görünür.`), ...dy(`
    -Pusulanın renkli ucu hep batıyı gösterir.|Pusulanın renkli ucu kuzeyi gösterir.
    -Kuzeybatı, dört ana yönden biridir.|Ana yönler doğu, batı, kuzey ve güneydir. Kuzeybatı ara yöndür.`, 'compass'), ...sira(`
    Sabah güneşinden yararlanarak yön bulmayı sırala.|Güneşin doğduğu yere bak > Sağ kolunu güneşe uzat > Sol kolunu öbür yana aç > Önünü kuzey say|Sağımız doğu olunca önümüz kuzeydir.|sunrise`)],

  'sb4-a3-kroki-harita': [...sec(`
    Kroki çizerken yolların uzunluğunu nasıl belirleriz?|Göz kararıyla|Metreyle ölçerek;Teraziyle tartarak;Saatle sayarak|Krokide ölçüm yapılmaz, yaklaşık çizilir.
    Kızılırmak, Türkiye fiziki haritasında hangi renkle gösterilir?|Mavi|Yeşil;Sarı;Kahverengi|Akarsular, göller ve denizler maviyle gösterilir.
    Yaz kış erimeyen karlar fiziki haritada hangi renktedir?|Beyaz|Sarı;Yeşil;Mavi|Kalıcı karlar beyazla gösterilir.|snowflake
    Fiziki haritanın köşesindeki renk basamakları ne işe yarar?|Renklerin yükseltisini açıklar|Haritanın fiyatını yazar;Nüfusu gösterir;İllerin adlarını sırayla yazar|Hangi rengin kaç metreyi gösterdiğini oradan öğreniriz.
    Türkiye fiziki haritasının doğusunda kahverengi çok yer kaplar. Bunun nedeni nedir?|Yüksek dağların çok olması|Denizlerin çok olması;Nüfusun çok olması;Geniş çöllerin olması|Doğuya gidildikçe yükselti artar.
    Siyasi haritaya bakan biri hangisini öğrenemez?|Bir dağın yüksekliğini|Bir ilin adını;İllerin sınırlarının yerini;Komşu illeri|Yükseltiler fiziki haritada gösterilir.
    Okulun çevresini gösteren krokiye hangisini çizmek gereksizdir?|Yoldan geçen kediyi|Okulun önündeki caddeyi;Köşedeki eczaneyi;Karşıdaki parkı|Krokiye yerinde duran, yol bulduran yerler çizilir.
    Krokine sokak adlarını yazmadın. Onu kullanan arkadaşın ne yaşayabilir?|Sokakları karıştırabilir|Daha hızlı yürür;Hava durumunu öğrenir;Yolu hemen ezberler|Adlar, benzer sokakları ayırt etmemizi sağlar.
    Kroki tam tepeden bakılıyormuş gibi çizilir. Buna göre bir evin neresi görünür?|Çatısı|Kapısı;Bodrumu;Mutfağı|Yukarıdan bakınca evin üst kısmını görürüz.|house
    Krokinin kenarına yön oku koymak bize ne sağlar?|Yerlerin hangi yönde olduğunu|Binaların kaç katlı yapıldığını;Yolları kimin yaptığını;Havanın nasıl olacağını|Yön oku sayesinde “okulun doğusunda” gibi tarifler yapabiliriz.`), ...sira(`
    Krokiyle adres bulmayı sırala.|Krokiyi incele > Bulunduğun yeri bul > Gideceğin yolu belirle > Yolu izleyerek yürü|Önce nerede olduğumuzu anlar, sonra yola çıkarız.`), ...oku(`Parkın Çevresi|tree|Yaman mahallesinin krokisini çizdi. Ortaya parkı yerleştirdi. Parkın kuzeyine okulu, doğusuna fırını, güneyine marketi, batısına kütüphaneyi çizdi.`, `
    Okuldan çıkıp parkı geçerek markete giden biri hangi yöne yürür?|Güneye|Kuzeye;Doğuya;Batıya|Okul parkın kuzeyinde, market güneyindedir.
    Kütüphaneden çıkıp fırına giden biri hangi yöne yürür?|Doğuya|Batıya;Kuzeye;Güneye|Kütüphane batıda, fırın doğudadır.
    Fırın, okulun hangi yönündedir?|Güneydoğusunda|Kuzeybatısında;Kuzeydoğusunda;Güneybatısında|Fırın okula göre hem güneyde hem doğudadır.`)],

  'sb4-a3-dogal-beseri': [...sec(`
    “Beşerî unsur” sözüyle ne anlatılır?|İnsan emeğiyle yapılanlar|Kendiliğinden oluşanlar;Yalnızca canlılar;Gökyüzünde görülen cisimler|Beşerî, insanla ilgili demektir.
    Bir akarsuyun üzerine baraj yapıldı. Bu yerdeki doğal unsur hangisidir?|Akarsu|Baraj duvarı;Elektrik direği;Servis yolu|Akarsu barajdan önce de oradaydı.
    Peri bacaları neden doğal unsur sayılır?|Rüzgâr ve suyla oluştuğu için|Turistler gezdiği için;Çevresindeki evlerden yüksek olduğu için;İnsanlar boyadığı için|Peri bacalarını insanlar yapmamıştır.
    Hangi üçlüde yalnızca beşerî unsurlar vardır?|Tünel, viyadük, hastane|Mağara, köprü, alışveriş merkezi;Ova, plato, yol;Şelale, cami, okul|Mağara, ova, plato ve şelale doğaldır.
    Defne gezide göl, mağara ve kale gördü. Bunlardan hangisini insanlar yapmıştır?|Kale|Göl;Mağara|Göl ve mağara doğal yollarla oluşmuştur.|castle
    Boş bir ovaya fabrika, yol ve evler yapıldı. Bu yerde ne değişti?|Beşerî unsurlar arttı|Doğal unsurlar çoğaldı;Hiçbir şey değişmedi;Ova dağa dönüştü|İnsanların yaptığı yapılar beşerî unsurdur.|factory
    Bir öğrencinin defterindeki hangi cümle yanlıştır?|“Van Gölü beşerî bir unsurdur.”|“Harran Evleri beşerî bir unsurdur.”;“Toprak doğal bir unsurdur.”;“Galata Kulesi beşerî bir unsurdur.”|Van Gölü kendiliğinden oluşmuş, doğal bir unsurdur.`), ...dy(`
    -Pamukkale travertenlerini insanlar inşa etmiştir.|Travertenler sıcak suyun bıraktığı maddelerle kendiliğinden oluşmuştur.
    +İnsanlar yol ve bina yaparken doğal çevreyi değiştirebilir.|Bu yüzden doğayı koruyarak yapı yapmak önemlidir.`)],

  'sb4-a3-hava-olaylari': [...sec(`
    Yola çıkacak sürücü, kar yağacağını öğrendi. Hangi hazırlık doğrudur?|Aracına zincir almak|Camları açık bırakmak;Daha hızlı gitmek;Farları sökmek|Zincir, lastiklerin karda kaymasını azaltır.|snowflake
    Yollarda buzlanma uyarısı yapıldı. İşe gidecek biri için en güvenli seçim hangisidir?|Toplu taşımayla gitmek|Bisikletle hızlı gitmek;Uyarıyı duymamış olmak;Buzda koşmak|Buzlu yolda dikkatsiz sürüş kazaya yol açar.
    Uçurtma şenliği için hangi hava uygundur?|Hafif rüzgârlı hava|Yoğun sisli hava;Fırtınalı hava;Sağanak yağışlı hava|Uçurtmanın yükselmesi için hafif rüzgâr yeterlidir.|kite
    Dolu yağışı bahçesi olan birini neden üzebilir?|Ürünlere zarar verir|Toprağı ısıtır;Meyvelerin sayısını artırır;Çiçekleri boyar|Hızla düşen buz taneleri dalları ve yaprakları kırabilir.
    Meteoroloji uzmanları tahmin yaparken hangisini ölçmez?|Denizdeki balık sayısını|Havadaki nemi;Hava sıcaklığını;Hava basıncını|Tahminler sıcaklık, nem ve basınç ölçümlerine dayanır.
    Hava pazartesi 12, salı 9, çarşamba 14 derece. En sıcak gün hangisi?|Çarşamba|Pazartesi;Salı|14, üç sayının en büyüğüdür.|thermometer
    Bir hafta içinde 3 gün yağmur, 2 gün kar yağdı, 2 gün güneş açtı. Kaç gün yağış oldu?|5|2;3;7|Yağmur ve kar yağıştır: 3 ile 2’nin toplamı 5’tir.
    Çok sıcak bir yaz öğlesinde dışarı çıkıyorsun. Yanına ne alırsın?|Şapka ve su|Atkı ve eldiven;Kızak ve bere;Yağmurluk ve çizme|Şapka güneşten korur, su susuz kalmamızı önler.|sunface
    Ailen yarın pikniğe gidecekti ama sağanak bekleniyor. En uygun karar hangisi?|Pikniği başka güne almak|Dere kenarına çadır kurmak;Haberi yok saymak;Yağmurda ateş yakmak|Hava tahminleri planlarımızı değiştirmemize yardım eder.
    Hangisi hava olayı değildir?|Toprağın kayması|Sis;Dolu;Rüzgâr|Toprağın kayması yeryüzünde olur, hava olayı değildir.`), ...dy(`
    +Pilotlar uçuştan önce hava durumunu öğrenir.|Fırtına ve sis uçuşu tehlikeli hâle getirebilir.|airplane
    -Hava tahmini yapılınca fırtına kendiliğinden durur.|Tahmin fırtınayı durdurmaz, önlem almamızı sağlar.`), ...oku(`Yarının Havası|cloudsun|Spiker hava durumunu sunuyordu: “Yarın Rize’de sağanak yağış, Erzurum’da kar bekleniyor. Antalya güneşli geçecek. İzmir’de kuvvetli rüzgâr var, denize açılacaklar dikkatli olsun.”`, `
    Yarın hangi ilde bahçede kahvaltı yapmak daha uygundur?|Antalya’da|Rize’de;Erzurum’da;İzmir’de|Güneşli hava yalnızca Antalya’da bekleniyor.
    Spikerin son uyarısı en çok kimleri ilgilendirir?|İzmir’deki balıkçıları|Rize’deki öğrencileri;Antalya’daki aşçıları;Erzurum’daki terzileri|Kuvvetli rüzgâr denizde büyük dalga yapar.`)],

  'sb4-a3-harita-okuyorum': [...sec(`
    Türkiye haritasında İzmir solda, Van sağdadır. İzmir’den Van’a giden biri hangi yöne gider?|Doğuya|Batıya;Kuzeye;Güneye|Haritada sola batı, sağa doğu düşer.|train
    Türkiye haritasında Samsun üstte, Adana alttadır. Samsun, Adana’nın hangi yönündedir?|Kuzeyinde|Güneyinde;Batısında;Güneybatısında|Haritanın üstüne doğru gittikçe kuzeye çıkarız.
    Hatay ülkemizin güneyinde, Kars kuzeydoğusundadır. Hatay’dan Kars’a hangi yöne gidilir?|Kuzeydoğuya|Güneybatıya;Batıya;Güneydoğuya|Kars, Hatay’a göre hem kuzeyde hem doğudadır.
    Bütün ülkeleri ve kıtaları bir arada görmek için neye bakarız?|Dünya siyasi haritasına|Mahalle krokisine;Okul planına;İlçe haritasına|Dünya siyasi haritası ülkelerin sınırlarını gösterir.
    Küre ile duvar haritası arasındaki fark nedir?|Küre yuvarlak, harita düzdür|Küre düz, harita yuvarlaktır;Haritada kara bulunmaz;Kürede deniz bulunmaz|Küre, Dünya’nın biçimine benzer.
    Koca ülkemiz bir kâğıda nasıl sığar?|Küçültülerek çizilir|Parçalara ayrılıp atılır;Yalnız yarısı çizilir;Denizler silinir|Haritalarda uzunluklar belli bir oranda küçültülür.|map
    Fiziki haritada her yanı karayla çevrili mavi bir alan gördün. Bu ne olabilir?|Göl|Ova;Dağ;Plato|Mavi su demektir. Dört yanı kara olan su göldür.
    Fiziki haritada dağdan denize uzanan ince mavi bir çizgi neyi gösterir?|Akarsuyu|İl sınırını;Tren yolunu;Kara yolunu|Akarsular ince mavi çizgilerle çizilir.
    Siyasi haritada sınırları birbirine değen iki il için ne söyleriz?|Komşu illerdir|Aynı ildir;Ada illeridir;Birbirine çok uzaktır|Ortak sınırı olan iller birbirine komşudur.`), ...dy(`
    +Haritalar geniş yerleri tek bakışta görmemizi sağlar.|Bir ülkeyi, hatta Dünya’yı haritada bütün olarak görebiliriz.
    -Küre, Dünya’nın gerçek büyüklükteki kopyasıdır.|Küre, Dünya’nın çok küçültülmüş modelidir.`, 'globe'), ...sira(`
    Merak ettiğin bir ili haritada bulmayı sırala.|Siyasi haritayı aç > İl adlarını oku > Aradığın ili bul > Komşu illerine bak|Aradığımız ili bulmadan komşularını inceleyemeyiz.`), ...oku(`Gezi Yolu|car|Nehir ailesiyle geziye hazırlanıyor. Haritayı açtı. Ankara’dan güneye, Konya’ya gidecekler. Oradan Antalya’ya geçecekler. Fiziki haritada Konya ile Antalya arasında kahverengi yerler gördü. Annesi, “Oradan geçerken yol çok kıvrılacak.” dedi.`, `
    Gezi bitince Konya’dan Ankara’ya hangi yöne doğru dönerler?|Kuzeye|Güneye;Batıya;Güneydoğuya|Giderken güneye indiler, dönüş ters yöndedir.
    Haritadaki kahverengi yerler Nehir’e neyi gösterdi?|Yolun dağlardan geçeceğini|Yolun denizden geçeceğini;Havanın yağmurlu olacağını;Yolda orman bulunmadığını|Fiziki haritada kahverengi, yüksek yerleri anlatır.`)],

  'sb4-a3-afet-bilgisi': [...sec(`
    Deprem olurken otobüstesin. Ne yaparsın?|Yerimde kalır, sıkıca tutunurum|Kapıyı zorlayıp dışarı atlarım;Camdan dışarı sarkarım;Koridorda koşarım|Araç durana ve sarsıntı bitene kadar içeride tutunmak güvenlidir.|bus
    Sarsıntı başladığında sokaktasın. Nerede durman daha güvenlidir?|Binalardan uzak, açık yerde|Balkonun altında;Duvarın dibinde;Elektrik direğinin hemen yanında|Binalardan ve direklerden düşen parçalar yaralayabilir.
    Depremden sonra evimize ne zaman girebiliriz?|Yetkililer izin verince|Sarsıntı biter bitmez, hemen;Karnımız acıkınca;Hava kararınca|Hasarlı binalar sonradan da yıkılabilir.
    Depremden hemen sonra telefonla uzun uzun konuşmak neden doğru değildir?|Hatlar acil aramalara gerekir|Komşular rahatsız olur;Telefon numarası değişir;Konuşmak yasaktır|Yardım bekleyenler hatlara ulaşabilmelidir.|phone
    Karla kaplı dik bir yamacın altından geçen dağcılar neye dikkat etmeli?|Sessiz olmaya|Şarkı söylemeye;Düdük çalmaya;Kar topu atmaya|Gürültü, kar kütlesinin kopmasına yol açabilir.
    Dere boyuna set yapmak hangi afetin zararını azaltır?|Selin|Depremin;Fırtınanın;Çığın|Set, yükselen suyun çevreye taşmasını engeller.
    Heyelan tehlikesi olan bir yamaçta hangisini yapmak yanlıştır?|Yeni evler yapmak|Destek duvarı örmek;Ağaç dikmek;Yamacı teraslamak|Kayan toprak üzerindeki evleri de sürükler.
    Acil bir durumda yardım istemek için hangi numara aranır?|112|123;321;999|112 yalnızca gerçekten yardım gerektiğinde aranır.|ambulance
    Aile afet planında hangi bilgi bulunmalıdır?|Evden çıkınca buluşulacak yer|Haftanın yemek listesi;Televizyon programlarının saatleri;Tatil fotoğrafları|Böylece aile üyeleri birbirini kolayca bulur.
    Piknikten sonra ormanda hangisini yapmak yangını önler?|Ateşi tamamen söndürmek|Cam şişeleri bırakmak;Közleri rüzgâra savurmak;Çöpleri yakmak|Küçük bir köz bile yangın başlatabilir.|extinguisher
    Kendi çevresinde hızla dönen ve önüne geleni savuran hava hareketi hangisidir?|Hortum|Çığ;Sel;Heyelan|Hortum, yıkıcı gücü yüksek bir afettir.`), ...dy(`
    +Sağlam zemine yapılan binalar depremde daha az zarar görür.|Zemin ve bina sağlamsa can kaybı azalır.
    -Sarsıntı sürerken merdivenlerden koşarak inmek en doğrusudur.|Merdivenler sarsıntıda tehlikelidir. Önce sarsıntının bitmesi beklenir.`, 'shield')],

  'sb4-a3-hava-dogru-yanlis': [...sec(`
    Hava tahmininde “parçalı bulutlu” deniyorsa gökyüzü nasıl olur?|Güneş ara sıra görünür|Gün boyu kar yağar;Hiç bulut olmaz;Gün boyu şimşek çakar|Bulutların arasından güneş zaman zaman görünür.
    Yarınki havayı en doğru nereden öğrenebiliriz?|Meteorolojinin duyurularından|Masal kitaplarından;Eski takvimlerden;Mahalle krokisinden|Tahminleri, ölçüm yapan uzmanlar hazırlar.
    Fırtına varken gemiler neden limanda bekler?|Dalgalar tehlikeli olduğu için|Deniz kuruduğu için;Yolcular uykuya daldığı için;Balıklar azaldığı için|Şiddetli rüzgâr denizde büyük dalgalar oluşturur.|ship
    Cem, “Yarın 30 derece olacak, kalın montumu giyeyim.” dedi. Ona ne önerirsin?|İnce giysiler seçmesini|İki mont giymesini;Atkı da takmasını;Kalın yün çoraplar giymesini|30 derece sıcak bir havadır.|thermometer
    Hangisi ilerlemek için rüzgârdan yararlanır?|Yelkenli tekne|Tren;Traktör;Metro|Rüzgâr yelkeni iter, tekne ilerler.
    Aylarca yağmur yağmazsa hangisi yaşanabilir?|Barajlardaki su azalır|Dereler taşar;Toprak çamur olur;Göller büyür|Barajlar yağmur ve kar sularıyla dolar.
    Yağmur yağarken bisiklet süren biri ne yapmalıdır?|Yavaşlayıp dikkat etmeli|Hızlanmalı;Gözlerini kapatmalı;Frenleri sökmeli|Islak yol kaygandır.|bicycle
    Dünya’mızı saran hava katmanına ne denir?|Atmosfer|Plato;Kıta;Küre|Hava olayları atmosferde oluşur.|earth
    Salı sağanak, çarşamba fırtına, perşembe güneş, cuma kar var. Açık hava sergisi hangi gün yapılır?|Perşembe|Salı;Çarşamba;Cuma|Dışarıdaki sergi için yağışsız gün seçilir.
    Meteoroloji fırtına uyarısı yaptı. Yan komşunuz duymamış. Ne yaparsın?|Büyüğümle ona haber veririm|Bunu sır gibi saklarım;Dışarıda oynarım;Uyarıya gülerim|Uyarıları paylaşmak çevremizdekileri korur.`), ...sira(`
    Yağmurlu bir okul sabahını sırala.|Hava durumuna bak > Yağmurluğunu giy > Okula yürü > Yağmurluğunu askıya as|Havayı önceden öğrenirsek hazırlıklı çıkarız.|umbrella
    Hava tahmininin bir balıkçıya yararını sırala.|Balıkçı tahmini dinler > Fırtına çıkacağını öğrenir > Teknesini limana bağlar > Fırtına geçince denize açılır|Tahminler tehlikeden korunmamızı sağlar.|fish`), ...oku(`Kaptanın Defteri|notebook|Yaman Kaptan her sabah gökyüzüne bakar, sonra radyodan hava raporunu dinler. Dün gökyüzü masmaviydi ama raporda öğleden sonra sis bekleniyordu. Kaptan yolculuğu sabaha aldı. Öğleden sonra liman beyaz bir örtüyle kaplandı.`, `
    Kaptan yolculuğu neden sabaha aldı?|Öğleden sonra sis beklendiği için|Sabah uykusu geldiği için;Radyosu bozulduğu için;Yolcular istemediği için|Sis, geminin önünü görmesini zorlaştırır.
    Bu metin bize neyi öğretir?|Yalnız gökyüzüne bakmak yetmez|Gökyüzü maviyse hava hiç bozulmaz;Hava raporları gereksizdir;Sis hiç dağılmaz|Uzman tahmini, gözümüzle göremediğimizi haber verir.`)],

  'sb4-a3-deprem-cantasi': [...sec(`
    Çantaya kuru meyve ve bisküvi gibi yiyecekler koyarız. Bunun nedeni nedir?|Uzun süre bozulmamaları|Çok renkli olmaları;Pişirilmeleri gerekmesi;Ağır olmaları|Çanta aylarca bekler, bu yüzden dayanıklı yiyecek gerekir.
    Pilli radyo depremden sonra en çok ne işimize yarar?|Duyuruları dinlemeye|Karanlığı aydınlatmaya;Yarayı sarmaya;Yemek ısıtmaya|Elektrik kesilse de resmî duyuruları duyabiliriz.|radio
    Çantadaki su ve yiyecekler hangi durumda yenilenmelidir?|Son kullanma tarihi yaklaşınca|Çantanın rengi solunca;Hava yağmurlu olunca;Yaz tatili başlayınca|Tarihi geçen ürünler sağlığımıza zarar verir.
    Deprem çantasını hazırlamak için en doğru zaman hangisidir?|Bugün, hiç beklemeden|Sarsıntı başlayınca;Deprem bittikten sonra;Depremden bir gün önce|Depremin ne zaman olacağını bilemeyiz.
    Evinde bebek olan bir aile çantaya ayrıca ne koymalıdır?|Bebek bezi ve maması|Bebek arabası ve beşik;Boş mama kavanozu;Porselen bebek|Çanta, ailedeki herkesin ihtiyacına göre hazırlanır.|baby
    Zeynep çantaya fener koydu ama yedek pili unuttu. Ne olabilir?|Fener bir süre sonra söner|Fener ısınıp büyür;Düdük çalmaz;Su bozulur|Fenerin pili bitince yenisi gerekir.|battery
    Çantaya kâğıt ve kalem koymak ne işe yarar?|Not bırakıp haber vermeye|Karnımızı doyurmaya;Işık yakmaya;Isınmaya|Ayrılmak gerekirse nereye gittiğimizi yazabiliriz.|pencil`), ...dy(`
    -Deprem çantası ne kadar ağır olursa o kadar iyidir.|Çantayı kolayca taşıyabilmeliyiz.`, 'backpack'), ...sira(`
    Sarsıntıdan sonra yapılacakları sırala.|Sarsıntının bitmesini bekle > Deprem çantanı al > Binadan dikkatle çık > Toplanma alanına git|Sarsıntı bitmeden yerimizden ayrılmayız.`)],

  'sb4-a3-adim-adim-cevrem': [...sira(`
    İlleri batıdan doğuya sırala.|İzmir > Ankara > Sivas > Erzurum|Haritada soldan sağa gittikçe doğuya yaklaşırız.|map
    İlleri kuzeyden güneye sırala.|Samsun > Sivas > Kayseri > Adana|Samsun Karadeniz’e, Adana Akdeniz’e yakındır.
    Selin nasıl oluştuğunu sırala.|Şiddetli yağmur yağar > Dere yükselir > Su yatağından taşar > Sokakları su basar|Fazla su dereye sığmayınca çevreye yayılır.|rain
    Heyelanın nasıl oluştuğunu sırala.|Yağmur toprağa sızar > Toprak ağırlaşır > Toprak yamaçtan kayar > Yol toprakla kapanır|Suyla ağırlaşan toprak eğimde tutunamaz.
    Çığın nasıl oluştuğunu sırala.|Yamaçta kar birikir > Kar kütlesi kopar > Kar hızla aşağı kayar > Kar vadide yığılır|Biriken karın ağırlığı kopmaya yol açar.
    Yamacı korumak için fidan dikmeyi sırala.|Çukur kazılır > Fidan çukura konur > Kökler toprakla örtülür > Fidan sulanır|Büyüyen ağacın kökleri toprağı tutar.|seedling
    Bir köprünün yapılışını sırala.|Yeri seçilir > Planı çizilir > Köprü yapılır > Araçlar geçmeye başlar|Beşerî unsurlar plan yapılarak inşa edilir.|construction
    Geceleyin yön bulmayı sırala.|Kutup Yıldızı’nı bul > Yüzünü yıldıza dön > Önünü kuzey say > Sağını doğu say|Kutup Yıldızı kuzeyi gösterdiği için önümüz kuzey olur.
    Acil yardım çağırmayı sırala.|Sakin ol > 112’yi ara > Görevlinin sorularını yanıtla > Yardımın gelmesini bekle|Görevliye doğru bilgi verirsek yardım çabuk gelir.`), ...sec(`
    Oyunda 3 kare kuzeye, sonra 3 kare güneye gittin. Şimdi neredesin?|Başladığım yerde|Üç kare kuzeyde;Altı kare güneyde;Üç kare doğuda|Kuzey ve güney ters yönlerdir.
    2 kare doğuya, sonra 2 kare güneye gittin. Başlangıca göre hangi yöndesin?|Güneydoğuda|Kuzeybatıda;Kuzeydoğuda;Güneybatıda|Hem doğuya hem güneye ilerledin.
    Ozan kuzeye yürürken sağa döndü. Şimdi hangi yöne gidiyor?|Doğuya|Batıya;Güneye;Kuzeye|Kuzeye bakan birinin sağı doğudur.|walking
    Park evin kuzeyinde, okul parkın doğusundadır. Okul evin hangi yönündedir?|Kuzeydoğusunda|Güneybatısında;Kuzeybatısında;Güneydoğusunda|Okula varmak için önce kuzeye, sonra doğuya gidilir.
    Toplanma alanı okulun güneyinde. Okuldan çıkan sınıf hangi yöne yürür?|Güneye|Kuzeye;Doğuya;Batıya|Alan hangi yöndeyse o yöne yürünür.`)],

  'sb4-a3-oyun-kasif-pusulasi': [...sec(`
    Kâşif çadırını nereye kurarsa daha güvenli olur?|Dereden uzak, düz bir yere|Kuru dere yatağına;Dik yamacın altına;Tek başına duran ağacın altına|Dere taşabilir, yamaçtan taş ve toprak kayabilir.|camping
    Rüzgâr kuzeyden esiyor. Kâşifin şapkası hangi yöne uçar?|Güneye|Kuzeye;Doğuya;Batıya|Rüzgâr geldiği yönün tersine doğru götürür.
    Aynı noktadan Ada kuzeye, Bora güneye yürüyor. Aralarındaki uzaklık nasıl değişir?|Giderek artar|Giderek azalır;Hiç değişmez;Önce azalır, sonra biter|Ters yönlere gidenler birbirinden uzaklaşır.
    Rüzgâr ve su toprağın verimli bölümünü en kolay nereden taşır?|Ağaçsız yamaçlardan|Sık ormanlardan;Çimenli bahçelerden;Kayalık adalardan|Ağaç kökleri toprağı tutar, ağaç yoksa toprak taşınır.
    Kâşif, akan bir ırmağı izleyerek yürüyor. Sonunda nereye ulaşabilir?|Denize ya da göle|Dağın en tepesine;Bulutların üstüne;Çölün ortasına|Akarsular alçak yerlere, çoğu zaman denize akar.
    Hangi yer tarifi daha kolay anlaşılır?|“Parkı geç, ikinci sokaktan sağa dön.”|“Biraz ileride, görürsün işte.”;“Şuradan git, mutlaka bulursun.”;“Orayı bilmeyen yok ki.”|İyi bir tarifte bilinen yerler ve dönüşler söylenir.`), ...dy(`
    +Dört ana yönün yanında dört de ara yön vardır.|Ara yönler kuzeydoğu, kuzeybatı, güneydoğu ve güneybatıdır.
    -Kroki çizebilmek için mutlaka bilgisayar gerekir.|Kroki kâğıt ve kalemle de kolayca çizilir.`, 'compass'), ...sira(`
    Kâşifin kamp gününü sırala.|Hava durumuna bakar > Güvenli yeri seçer > Çadırını kurar > Çadırında uyur|Kamp yeri seçilmeden çadır kurulmaz.|camping`)],
}
