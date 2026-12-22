/** 2. SINIF TÜRKÇE · 1. ve 2. tema ek soruları (sınırlar: docs/meb-kitaplar/analiz/turkce-2.md §3; metinler özgündür) */
import { cumle, dinle, dy, hece, isaret, oku, sec, sira, yazim } from './kit'

const T1_CUMLE = `
Yaşlı komşumuza yardım ettik.
Bana kalemini verir misin?
Bu sürprize çok sevindim!
Selin kardeşine masal okudu.
Neden özür diledin?
Aman, dikkat et!
Sırada sessizce bekledik.
Oyuncağını kiminle paylaştın?`
const T2_CUMLE = `
Bugün hangi bayramı kutluyoruz?
Çocuklar törende şiir okudu.
Yaşasın, bayram geldi!
Dedem bana Atatürk’ü anlattı.
Bayrağı nereye astınız?
Bu şiire bayıldım!
Okulumuz Ankara’da bir caddededir.
Törene kimler katıldı?`

export const TR2A = {
  'tr2-t1-okuma-semsiye': [
    ...oku('Ağır Poşetler|basket|Bora okuldan dönerken alt kat komşuları Nermin Teyze’yi gördü. Nermin Teyze’nin elinde iki ağır poşet vardı. Bora, “Birini ben taşıyabilirim.” dedi. Birlikte yavaş yavaş merdivenleri çıktılar. Nermin Teyze ona taze bir mandalina ikram etti.', `
      Nermin Teyze’nin elinde ne vardı?|İki ağır poşet|Bir çiçek;Bir şemsiye;Bir kedi|Nermin Teyze’nin elinde iki ağır poşet vardı.
      Bora, Nermin Teyze’ye ne dedi?|Birini ben taşıyabilirim|Ben çok yorgunum;Acele etmelisin;Yarın görüşürüz|Bora yardım etmek istedi.
      Bora ile Nermin Teyze nereden çıktılar?|Merdivenlerden|Asansörden;Bahçeden;Pencereden|Birlikte yavaş yavaş merdivenleri çıktılar.
      Nermin Teyze, Bora’ya ne ikram etti?|Mandalina|Çikolata;Süt;Kurabiye|Ona taze bir mandalina ikram etti.
      Ağır Poşetler metni en çok neyi anlatıyor?|Komşuya yardım etmeyi|Alışverişe gitmeyi;Meyve yemeyi;Okula geç kalmayı|Bora komşusuna yardım etti.`),
    ...oku('Teneffüste Yeni Arkadaş|school|Sınıfa yeni bir öğrenci geldi. Adı Umut’tu. Teneffüste Umut bankta tek başına oturuyordu. İpek yanına gidip “Bizimle ip atlar mısın?” diye sordu. Umut gülümsedi ve oyuna katıldı. O gün eve mutlu döndü.', `
      Sınıfa yeni gelen öğrencinin adı ne?|Umut|İpek;Kaan;Ece|Yeni öğrencinin adı Umut’tu.
      Umut teneffüste nerede oturuyordu?|Bankta|Sınıfta;Merdivende;Çimende|Umut bankta tek başına oturuyordu.
      İpek, Umut’u hangi oyuna çağırdı?|İp atlamaya|Saklambaca;Futbola;Körebeye|“Bizimle ip atlar mısın?” diye sordu.
      Umut o gün eve nasıl döndü?|Mutlu|Kızgın;Üzgün;Korkmuş|Oyuna katıldığı için mutlu döndü.
      İpek’in davranışı için ne söylersin?|İyi bir arkadaş gibi davrandı|Umut’u üzdü;Oyunu bozdu;Kimseyi umursamadı|Yalnız kalan arkadaşını oyuna çağırdı.`),
  ],
  'tr2-t1-okuma-defne': [
    ...oku('Fidanın Bekçisi|seedling|Okul bahçesine bir elma fidanı dikildi. Öğretmen, fidanı sulama görevini Tuna’ya verdi. Tuna her pazartesi ve perşembe fidanı suladı. Bir perşembe hastalanınca arkadaşı Derya’yı aradı. O gün fidanı Derya suladı. Fidan ilkbaharda ilk yapraklarını açtı.', `
      Okul bahçesine ne dikildi?|Elma fidanı|Gül;Çam ağacı;Domates|Bahçeye bir elma fidanı dikildi.
      Sulama görevi kime verildi?|Tuna’ya|Derya’ya;Müdüre;Bahçıvana|Öğretmen görevi Tuna’ya verdi.
      Tuna hastalanınca ne yaptı?|Derya’yı aradı|Görevini unuttu;Fidanı söktü;Öğretmene kızdı|Fidan susuz kalmasın diye arkadaşını aradı.
      Fidan ne zaman yaprak açtı?|İlkbaharda|Kışın;Yazın;Sonbaharda|Fidan ilkbaharda ilk yapraklarını açtı.
      Fidanın Bekçisi metni en çok neyi anlatıyor?|Görevine sahip çıkmayı|Hasta olmayı;Elma yemeyi;Telefonla konuşmayı|Tuna hastayken bile görevini düşündü.`),
    ...oku('Kayıp Eldiven|gloves|Asya servisin koltuğunda kırmızı bir eldiven buldu. Eldiven çok güzeldi ama onun değildi. Eldiveni şoför amcaya teslim etti. Ertesi sabah küçük bir çocuk eldivenine kavuştu. Çocuk, Asya’ya “Çok teşekkür ederim.” dedi.', `
      Asya eldiveni nerede buldu?|Servisin koltuğunda|Okul bahçesinde;Sınıfta;Markette|Eldiven servisin koltuğundaydı.
      Bulunan eldiven ne renkti?|Kırmızı|Mavi;Yeşil;Sarı|Asya kırmızı bir eldiven buldu.
      Asya eldiveni ne yaptı?|Şoföre teslim etti|Eline taktı;Çöpe attı;Kardeşine verdi|Eldiveni şoför amcaya teslim etti.
      Çocuk eldivenine ne zaman kavuştu?|Ertesi sabah|Aynı gece;Bir hafta sonra;Bayramda|Ertesi sabah eldivenine kavuştu.
      Asya nasıl bir çocuktur?|Dürüst|Sabırsız;Dağınık;Kırıcı|Kendisinin olmayan eşyayı teslim etti.`),
  ],
  'tr2-t1-noktalama': sec(`
    Okulumuz 1( ) caddededir. Boşluğa ne gelir?|Nokta|Virgül;Soru işareti;Ünlem|Sıra bildiren sayıdan sonra nokta konur: 1. cadde.|school
    Adın ne( ) Sona ne gelir?|Soru işareti|Nokta;Virgül;Ünlem|Soru cümlesinin sonuna soru işareti konur.|thinking
    Canım Ninem( ) seni çok özledim. Boşluğa ne gelir?|Virgül|Nokta;Soru işareti;İki nokta|Hitap sözünden sonra virgül konur.|oldwoman
    Film saat 14( )15’te bitti. Boşluğa ne gelir?|Nokta|Virgül;Soru işareti;Ünlem|Saat ile dakika arasına nokta konur: 14.15.|clock
    Masada tabak( ) çatal ve kaşık var. Boşluğa ne gelir?|Virgül|Nokta;Soru işareti;Ünlem|Sıralanan sözcüklerin arasına virgül konur.|forkplate
    Komşumuza selam verdik( ) Sona ne gelir?|Nokta|Virgül;Soru işareti;Tırnak işareti|Bildiren cümlenin sonuna nokta konur.|wave2
    Koşuda 3( ) olan çocuk da alkışlandı. Boşluğa ne gelir?|Nokta|Virgül;Soru işareti;Ünlem|Sıra bildiren sayıdan sonra nokta konur: 3. olan.|medal`),
  'tr2-t1-hece': [...sec(`
    “arkadaş” sözcüğü kaç hecelidir?|3|1;2;4|ar-ka-daş: 3 hece.|friends
    “kuş” sözcüğü kaç hecelidir?|1|2;3;4|kuş: 1 hece.|bird
    “televizyon” sözcüğü kaç hecelidir?|4|1;2;3|te-le-viz-yon: 4 hece.|television`), ...hece(`
    sev-gi
    say-gı
    kar-deş-lik
    yar-dım-laş-ma`)],
  'tr2-t1-sirala': sira(`
    Bora’nın yardımını sırala.|Komşusunu gördü > Poşetin birini aldı > Birlikte merdiven çıktılar > Mandalina ikram edildi|Önce gördü, sonra yardım etti.|basket
    Yeni arkadaşla tanışmayı sırala.|Yanına gideriz > Adımızı söyleriz > Onun adını sorarız > Birlikte oynarız|Tanışmak bir selamla başlar.|handshake
    Özür dilemeyi sırala.|Hatamızı fark ederiz > Arkadaşımızın yanına gideriz > Özür dileriz > Barışırız|Özür dilemek arkadaşlığı korur.|hug
    Fidanın hikâyesini sırala.|Fidan dikildi > Tuna fidanı suladı > Fidan büyüdü > İlk yapraklarını açtı|Bakılan fidan büyür.|seedling
    Eldivenin hikâyesini sırala.|Eldiven serviste kaldı > Asya onu buldu > Şoföre teslim etti > Sahibi eldivenine kavuştu|Dürüst davranmak herkesi mutlu eder.|gloves
    Sofra kurmaya yardımı sırala.|Ellerini yıka > Tabakları koy > Kaşıkları diz > Ailenle sofraya otur|İşe temiz ellerle başlarız.|forkplate
    Hediye hazırlamayı sırala.|Arkadaşına bir resim yap > Resmi zarfa koy > Zarfın üstüne adını yaz > Arkadaşına ver|En güzel hediye emek verilendir.|gift
    Sırada beklemeyi sırala.|Sıranın sonuna geç > Sabırla bekle > Sıran gelince iste > Teşekkür et|Sırayı bozmadan bekleriz.|raisedhand
    Kitap ödünç almayı sırala.|Arkadaşından izin iste > Kitabı temiz tut > Okuyup bitir > Teşekkür ederek geri ver|Ödünç aldığımız eşyaya özen gösteririz.|book
    Hasta ziyaretini sırala.|Arkadaşının hasta olduğunu öğren > Ailenle telefon et > Uygun zamanda git > Geçmiş olsun de|Hastaya geçmiş olsun deriz.|bandage
    Oda toplamayı sırala.|Oyuncakları kutuya koy > Kitapları rafa diz > Yatağını düzelt > Temiz odanda dinlen|Odamızı toplamak sorumluluğumuzdur.|bed`),
  'tr2-t1-cumle': cumle(`
    Bora komşusunun poşetini taşıdı.
    Tuna fidanı düzenli olarak sular.
    Asya eldiveni şoföre verdi.
    Arkadaşlarımızı dikkatle dinleriz.
    Oyuncaklarımı kardeşimle paylaşırım.
    Yeni arkadaşımız oyuna katıldı.
    Hata yapınca özür dileriz.
    Dedem bana masal anlatır.
    Güler yüz herkesi sevindirir.`),
  'tr2-t1-dogru-yanlis': dy(`
    +Birinden bir şey isterken “lütfen” deriz.|“Lütfen” nazik bir sözdür.
    -Arkadaşımız düşünce ona güleriz.|Düşen arkadaşımıza yardım ederiz.
    +Verdiğimiz sözü tutmaya çalışırız.|Sözünde duran kişiye güvenilir.
    -Bulduğumuz eşya bizim olur.|Bulduğumuz eşyayı bir büyüğe teslim ederiz.
    +Sıralanan sözcüklerin arasına virgül konur.|Elma, armut ve muz gibi.
    +Cümle büyük harfle başlar.|Her cümlenin ilk harfi büyük yazılır.
    -Kapalı bir kapıyı çalmadan açarız.|Önce kapıyı çalar, izin isteriz.`, 'heart'),
  'tr2-t1-hangi-isaret': isaret(T1_CUMLE),
  'tr2-t1-dogru-yazim': yazim(T1_CUMLE),
  'tr2-t1-virgul-tirnak': sec(`
    Virgül nereye? “Beslenmeme …”|Beslenmeme peynir, zeytin ve ekmek koydum.|Beslenmeme, peynir zeytin ve ekmek koydum.;Beslenmeme peynir zeytin, ve ekmek koydum.|Sıralanan sözcüklerin arasına virgül konur.
    Dedem ne dedi? Doğru yazılmış olanı seç.|Dedem, “Gel, oturalım.” dedi.|“Dedem, gel oturalım” dedi.;Dedem, Gel, oturalım. dedi.|Dedemin sözü tırnak içine yazılır.
    Virgül nereye? “Kutuda …”|Kutuda mavi, sarı ve yeşil boya var.|Kutuda, mavi sarı ve yeşil boya var.;Kutuda mavi sarı ve, yeşil boya var.|Sıralanan sözcüklerin arasına virgül konur.
    Hangisinde hitaptan sonra virgül doğru kullanılmış?|Sevgili Anneciğim, seni seviyorum.|Sevgili, Anneciğim seni seviyorum.;Sevgili Anneciğim seni, seviyorum.|Hitap sözü bitince virgül konur.
    İpek ne sordu? Doğru yazılmış olanı seç.|İpek, “Bizimle oynar mısın?” diye sordu.|“İpek, bizimle oynar mısın?” diye sordu.;İpek, Bizimle oynar mısın? diye sordu.|Yalnızca İpek’in sözü tırnak içine alınır.
    Virgül nereye? “Parkta …”|Parkta kaydırak, salıncak ve tahterevalli var.|Parkta, kaydırak salıncak ve tahterevalli var.;Parkta kaydırak salıncak, ve tahterevalli var.|Sıralanan sözcüklerin arasına virgül konur.`),
  'tr2-t1-dinle-iyilik': [
    ...dinle('Paylaşılan Kurabiye|cookie|Nehir beslenme çantasını açtı. İçinde iki kurabiye vardı. Yanındaki Ozan beslenmesini evde unutmuştu. Nehir kurabiyenin birini ona uzattı. Ertesi gün Ozan iki elma getirdi ve birini Nehir’e verdi.', `
      Nehir’in çantasında kaç kurabiye vardı?|İki|Bir;Üç;Beş|Çantada iki kurabiye vardı.
      Ozan neyi evde unutmuştu?|Beslenmesini|Kalemini;Kitabını;Montunu|Ozan beslenmesini evde unutmuştu.
      Ozan ertesi gün ne getirdi?|İki elma|İki kurabiye;Bir kitap;Bir top|Ertesi gün iki elma getirdi.
      Nehir ile Ozan’ın metni en çok neyi anlatıyor?|Paylaşmayı|Yemek yapmayı;Okula gitmeyi;Elma toplamayı|İkisi de yiyeceğini paylaştı.`),
    ...dinle('Buğulu Cam|bus|Yağmurlu bir sabah otobüs çok doluydu. Yaşlı bir amca ayakta kalmıştı. Doruk yerinden kalkıp “Buyurun, siz oturun.” dedi. Amca teşekkür etti. Doruk’un babası oğluna gururla baktı.', `
      Otobüste ayakta kalan kimdi?|Yaşlı bir amca|Doruk’un babası;Bir öğretmen;Şoför|Yaşlı bir amca ayakta kalmıştı.
      Doruk ne yaptı?|Yerini verdi|Uyudu;Camı açtı;Otobüsten indi|Yerinden kalkıp yerini amcaya verdi.
      Doruk’un babası ne hissetti?|Gurur|Kızgınlık;Korku;Utanma|Oğluna gururla baktı.
      Doruk’un metni hangi değeri anlatıyor?|Saygıyı|Temizliği;Çalışkanlığı;Tutumlu olmayı|Büyüklerimize yer vermek saygıdır.`),
  ],
  'tr2-t1-dinle-oncesi': [
    ...dinle('Islak Yavru|dog|Poyraz kapıyı açtı. Eşikte titreyen bir yavru köpek vardı. Tüyleri çamur içindeydi, boynunda mavi bir tasma sallanıyordu. Annesi hemen bir havlu getirdi.', `
      Yavru köpek kapıya gelmeden önce ne olmuş olabilir?|Çamurlu yolda yürümüş|Banyo yapmış;Evde uyumuş;Havluya sarılmış|Tüyleri çamur içinde olduğuna göre çamurlu yerden geçmiş.
      Yavru köpeğin boynundaki tasma bize ne düşündürür?|Bir sahibi olduğunu|Çok yaşlı olduğunu;Uçabildiğini;Aç olmadığını|Tasmayı ona birisi takmış olmalı.
      Anne havluyu neden getirmiş olabilir?|Köpeği kurulamak için|Yeri boyamak için;Denize gitmek için;Oyun oynamak için|Islak ve titreyen yavruyu kurulamak istedi.`),
    ...dinle('Un İçinde Mutfak|cake|Babam mutfak kapısını açınca güldü. Tezgâh un içindeydi. Ablamın burnu bembeyazdı. Fırından mis gibi bir koku geliyordu.', `
      Baba gelmeden önce mutfakta ne yapılmış olabilir?|Kek ya da çörek|Resim;Temizlik;Tamir|Un ve fırındaki koku hamur işi yapıldığını gösterir.
      Ablanın burnu neden beyaz olmuş olabilir?|Una dokunduğu için|Kar yağdığı için;Üşüdüğü için;Boya yaptığı için|Mutfakta unla çalışmış.
      Fırından koku gelmeden önce ne yapılmış olabilir?|Hamur fırına konmuş|Fırın kapatılmış;Tabaklar yıkanmış;Kapı açılmış|Önce hamur fırına konur, sonra koku gelir.`),
    ...dinle('Boş Kumbara|coin|Rüzgâr kumbarasını salladı, hiç ses çıkmadı. Masanın üstünde yeni bir kitap duruyordu. Kitabın içinde de alışveriş fişi vardı. Rüzgâr mutlulukla ilk sayfayı açtı.', `
      Kumbara neden boş olabilir?|Parayla kitap alınmış|Kumbara yeniymiş;Paralar uçmuş;Kumbara kırılmış|Yeni kitap ve fiş paranın kitaba harcandığını gösterir.
      Rüzgâr kitabı okumadan önce nereye gitmiş olabilir?|Kitapçıya|Havuza;Hastaneye;Ormana|Fişe göre kitap satın alınmış.
      Rüzgâr kitabı almadan önce ne yapmış olabilir?|Para biriktirmiş|Kitabı okumuş;Fişi yırtmış;Masayı boyamış|Kumbarada para biriktirilir.
      Rüzgâr ilk sayfayı açınca ne yapacak?|Kitabını okuyacak|Uyuyacak;Kitabı satacak;Kumbarayı atacak|Kitabın ilk sayfasını açan kişi okumaya başlar.`),
  ],
  'tr2-t1-dinle-sec': sec(`
    Kedilerin nasıl beslendiğini öğrenmek istiyorsun. Ne izlersin?|Kedilerle ilgili bir belgesel|Yarış arabası çizgi filmi;Hava durumu;Yemek tarifi|Merak ettiğimiz konuyu anlatan yayını seçeriz.|cat
    Bilmece çözmek istiyorsun. Ne dinlersin?|Bilmece programını|Haberleri;Hava durumunu;Trafik bilgisini|Amacımıza uygun yayını seçeriz.|puzzle
    Sabah sporu yapmak istiyorsun. Ne izlersin?|Çocuklar için spor videosunu|Resim yapma videosunu;Masalı;Kek tarifini|Hareketleri gösteren video işimize yarar.|running
    Kâğıttan gemi yapmayı öğrenmek istiyorsun. Ne izlersin?|Kâğıt katlama videosunu|Futbol maçını;Hava durumunu;Çocuk şarkısını|Yapılışını adım adım gösteren videoyu seçeriz.|ship
    Atatürk’ün çocukluğunu öğrenmek istiyorsun. Ne dinlersin?|Atatürk’ün çocukluk anısını|Yemek tarifini;Hava durumunu;Bilmeceyi|Öğrenmek istediğimiz konuyu dinleriz.|trflag
    İngilizce bir şarkı öğrenmek istiyorsun. Ne dinlersin?|İngilizce çocuk şarkısını|Türkçe masalı;Haberleri;Kuş seslerini|Amacımıza uygun şarkıyı seçeriz.|music
    Kardeşin uyuyacak. Onun için ne açarsın?|Yumuşak bir ninni|Hızlı bir marş;Araba yarışı;Haberler|Uyku için sakin sesler uygundur.|baby
    Gezegenleri merak ediyorsun. Ne izlersin?|Uzayla ilgili çocuk belgeseli|Kukla gösterisi;Dans yarışması;Yemek programı|Merak ettiğimiz konuyu anlatan yayını seçeriz.|planet
    Dinleyeceğimiz şeyi seçerken önce ne düşünürüz?|Neyi öğrenmek istediğimizi|Saatin rengini;Koltuğun yerini;Ne giyeceğimizi|Önce amacımızı belirleriz.|headphone`),
  'tr2-t1-goz-temasi': sec(`
    Sen anlatırken Efe sana bakıp gülümsüyor. Bu ne gösterir?|Seni dinlediğini|Uyuduğunu;Kızdığını;Gitmek istediğini|Bakan ve gülümseyen kişi bizi dinliyordur.|happy
    Kalabalık bir gruba konuşuyorsun. Nasıl bakarsın?|Herkese sırayla bakarım|Yalnız tavana bakarım;Gözümü kapatırım;Hep bir kişiye bakarım|Bütün dinleyicilerle göz teması kurarız.|friends
    Şiir okurken kâğıttan başını hiç kaldırmayan Naz’a ne önerirsin?|Arada dinleyenlere bak|Daha hızlı oku;Arkanı dön;Kâğıdı yüzüne tut|Arada başımızı kaldırıp dinleyenlere bakarız.|memo
    Göz teması kuran konuşmacı dinleyenlerde ne uyandırır?|Dinleme isteği|Uyku;Korku;Kızgınlık|Bize bakan kişiyi daha ilgiyle dinleriz.|eyes
    Öğretmenine soru soruyorsun. Nereye bakarsın?|Öğretmenimin yüzüne|Ayakkabıma;Pencereye;Sıranın altına|Konuştuğumuz kişinin yüzüne bakarız.|teacher
    Hangisi göz teması değildir?|Duvara bakarak konuşmak|Annene bakarak konuşmak;Arkadaşına bakıp gülümsemek;Dinleyenlere bakmak|Duvara bakınca dinleyenle bağ kuramayız.|eye
    Utandığın için kimseye bakamıyorsun. Ne yapabilirsin?|Önce bir arkadaşıma bakarak başlarım|Konuşmaktan vazgeçerim;Arkamı dönerim;Masanın altına girerim|Tanıdık bir yüze bakmak bizi rahatlatır.|friends
    Arkadaşın anlatırken sen nereye bakarsın?|Arkadaşıma|Tabletime;Tavana;Dışarıya|Dinlerken de konuşana bakarız.|ear
    Göz teması kurarken yüzümüz nasıl olmalı?|Güler yüzlü|Asık;Kızgın;Uykulu|Güler yüz dinleyenleri rahatlatır.|happy
    Ali sunumda arkasını dönüp tahtaya konuştu. Ne oldu?|Arkadaşları iyi duyamadı|Herkes çok iyi anladı;Sunum kısaldı;Tahta silindi|Yüzümüz dinleyenlere dönük olmalı.|speaker`),
  'tr2-t1-okumaya-hazirlik': [...sec(`
    Başlık “Karınca ile Güvercin”. Metin ne hakkında olabilir?|İki hayvan hakkında|Bir araba hakkında;Bir yemek hakkında;Uzay hakkında|Başlık bize metnin konusunu sezdirir.|ant
    Kapakta karlı dağ ve kızak var. Kitap hangi mevsimi anlatıyor olabilir?|Kışı|Yazı;İlkbaharı;Sonbaharı|Kar ve kızak kış mevsimini düşündürür.|snowflake
    Okumadan önce tahmin ettin ama metin başka çıktı. Ne yaparsın?|Tahminimi düzeltirim|Kitabı atarım;Okumayı bırakırım;Üzülürüm|Okudukça tahminimizi değiştirebiliriz.|thinking
    Okumaya başlamadan önce ortamı nasıl hazırlarız?|Işığı ve sessizliği ayarlarız|Müziği sonuna kadar açarız;Işığı kapatırız;Koşarız|Aydınlık ve sessiz yerde rahat okuruz.|bulb
    Başlık “Mis Kokulu Bahçe”. Resimde hangisini görmeyi beklersin?|Çiçekleri|Gemileri;Robotları;Kardan adamı|Mis kokulu bahçede çiçekler olur.|flower
    Kapağa bakınca hangisini öğrenebiliriz?|Kitabın adını|Son cümleyi;Kaç kişinin okuduğunu;Yarınki dersi|Kitabın adı kapakta yazar.|book`), ...sira(`
    Şiir okumaya hazırlan. Sırala.|Şiirin adını okurum > Resmine bakarım > Sessizce bir kez okurum > Sesli okurum|Önce tanır, sonra okuruz.|openbook
    Kütüphanede kitap seçip okumaya hazırlan. Sırala.|Rafa bakarım > Bir kitap seçerim > Kapağını incelerim > Sessiz bir yere otururum|Kitabı seçince önce kapağına bakarız.|books
    Okuma saatine hazırlan. Sırala.|Kitabımı çıkarırım > Dik otururum > Kaldığım sayfayı bulurum > Okumaya başlarım|Hazırlık okumayı kolaylaştırır.|book`)],
  'tr2-t1-yazmaya-hazirlik': [...sec(`
    Yazmaya başlamadan önce masada ne olmalı?|Kalem, silgi ve defter|Top ve ip;Tabak ve kaşık;Kumanda|Yazmak için gerekenleri önceden hazırlarız.|pencil
    Kedini anlatan bir yazı yazacaksın. Önce ne düşünürsün?|Kedimin nasıl olduğunu|Yarın ne yiyeceğimi;Denizin rengini;Saatin kaç olduğunu|Yazacağımız konuyu düşünürüz.|cat
    Aklına güzel bir fikir geldi. Unutmamak için ne yaparsın?|Not alırım|Uyurum;Beklerim;Başka oyun oynarım|Kısa notlar yazarken işimize yarar.|memo
    Yazı yazarken nasıl otururuz?|Dik ve rahat|Yatarak;Ayakta sallanarak;Masanın altında|Doğru oturunca yazımız güzel olur.|seat
    “Yaz Tatilim” başlıklı yazıya hangisi uygun bir nottur?|Denizde yüzdüm|İki kere iki dört eder;Robotun pili bitti;Kar topu oynadım|Notlarımız konuya uygun olmalı.|sun
    Yazını kime yazdığını bilmek neden önemlidir?|Uygun sözler seçmek için|Kalemi açmak için;Hızlı koşmak için;Defteri kaplamak için|Dedeye ve arkadaşa farklı sözlerle yazarız.|thinking`), ...sira(`
    Doğum günü davetiyesi yazacaksın. Sırala.|Kimi çağıracağımı düşünürüm > Gün ve saati belirlerim > Davetiyeyi yazarım > Yazım hatası var mı bakarım|Davetiyede gün ve saat unutulmaz.|cake
    Günlük yazmaya hazırlan. Sırala.|Günümü hatırlarım > Önemli olayı seçerim > Tarihi yazarım > Yaşadığımı anlatırım|Günlükte önce tarih yazılır.|notebook
    Alışveriş listesi yazacaksın. Sırala.|Dolaba bakarım > Eksikleri bulurum > Listeye yazarım > Listeyi kontrol ederim|Liste yapmak unutmayı önler.|cart`)],
  'tr2-t1-eksik-cumle': sec(`
    “Bardak masanın kenarındaydı. ___ Su yere döküldü.” Boşluğa hangi cümle gelir?|Kedi bardağa çarptı.|Bardak dolaba kondu.;Herkes uyudu.;Kar yağdı.|Bardak devrilince su döküldü.|glass
    “Nil çok susamıştı. ___ Sonra oyuna devam etti.” Boşluğa hangi cümle gelir?|Bir bardak su içti.|Kitabını açtı.;Montunu giydi.;Işığı kapattı.|Susayan kişi su içer.|water2
    “Hava karardı. ___ Oda aydınlandı.” Boşluğa hangi cümle gelir?|Annem lambayı yaktı.|Babam perdeyi çekti.;Kardeşim uyudu.;Kapı kapandı.|Lamba yanınca oda aydınlanır.|bulb
    “Otobüs durağa geldi. ___ Şoföre günaydın dedik.” Boşluğa hangi cümle gelir?|Sırayla otobüse bindik.|Eve geri döndük.;Durakta uyuduk.;Otobüsü yıkadık.|Bindikten sonra şoförü selamladık.|bus
    “Elim çamur oldu. ___ Artık ellerim tertemiz.” Boşluğa hangi cümle gelir?|Ellerimi sabunla yıkadım.|Çamurla oynadım.;Eldivenimi kaybettim.;Resim yaptım.|Yıkayınca eller temizlenir.|soap
    “Kalemimin ucu kırıldı. ___ Yazmaya devam ettim.” Boşluğa hangi cümle gelir?|Kalemtıraşla ucunu açtım.|Defterimi kapattım.;Pencereyi açtım.;Kalemi attım.|Ucu açılınca kalem yeniden yazar.|pencil
    “Arkadaşım okula gelmedi. ___ Hasta olduğunu öğrendim.” Boşluğa hangi cümle gelir?|Annemle onu aradık.|Oyun oynadım.;Resmini sildim.;Yemek yedim.|Arayınca hasta olduğunu öğrendi.|telephone
    “Tohumu toprağa ektik. ___ Bir hafta sonra filizlendi.” Boşluğa hangi cümle gelir?|Onu düzenli suladık.|Saksıyı kırdık.;Tohumu yedik.;Toprağı boşalttık.|Tohum sulanınca filizlenir.|seedling
    “Yapbozun bir parçası eksikti. ___ Resim tamamlandı.” Boşluğa hangi cümle gelir?|Parçayı halının altında bulduk.|Yapbozu topladık.;Kutuyu kapattık.;Oyunu bıraktık.|Eksik parça bulununca resim tamamlandı.|puzzle`),
  'tr2-t1-yarim-metin': sec(`
    “Ege parkta bir cüzdan buldu. Etrafına baktı…” (Konu: dürüstlük) Hikâye nasıl sürmeli?|Cüzdanı babasıyla polise teslim etti.|Parayı harcadı.;Cüzdanı sakladı.;Salıncağa bindi.|Dürüst insan bulduğunu teslim eder.|policeofficer
    “Miray’ın sınıfına yeni bir kız geldi. Kız çok utangaçtı…” (Konu: arkadaşlık) Hikâye nasıl sürmeli?|Miray onu oyuna çağırdı.|Miray ona sırtını döndü.;Herkes ona güldü.;Miray eve gitti.|Arkadaşlık bir davetle başlar.|friends
    “Dedem gözlüğünü bulamıyordu. Gazetesini okuyamadı…” (Konu: yardımseverlik) Hikâye nasıl sürmeli?|Gözlüğü birlikte aradık ve bulduk.|Gazeteyi yırttım.;Televizyon izledim.;Dedeme kızdım.|Yardımsever kişi destek olur.|glasses
    “Kerem’in kulesi üçüncü kez yıkıldı…” (Konu: sabır) Hikâye nasıl sürmeli?|Derin nefes alıp yeniden kurdu.|Küpleri fırlattı.;Ağlayıp gitti.;Kardeşine bağırdı.|Sabırlı kişi yeniden dener.|construction
    “Ninem anlatırken telefonum çaldı…” (Konu: saygı) Hikâye nasıl sürmeli?|Ninemin sözünün bitmesini bekledim.|Ninemi dinlemedim.;Odadan koşarak çıktım.;Yüksek sesle konuştum.|Saygı, karşımızdakini dinlemektir.|oldwoman
    “İki arkadaşın tek bir topu vardı…” (Konu: paylaşma) Hikâye nasıl sürmeli?|Topla sırayla oynadılar.|Topu birbirinden kaçırdılar.;Topu patlattılar.;Küsüp gittiler.|Paylaşınca ikisi de oynar.|ball
    “Zil çaldı ama kitaplık çok dağınıktı…” (Konu: sorumluluk) Hikâye nasıl sürmeli?|Kitapları rafa dizip çıktılar.|Kitapları yere attılar.;Görmezden geldiler.;Işığı kapatıp gittiler.|Dağıttığımızı toplamak sorumluluğumuzdur.|books
    “Yaşlı komşumuz merdivende durdu, nefes nefeseydi…” (Konu: yardımseverlik) Hikâye nasıl sürmeli?|Çantasını taşımasına yardım ettik.|Yanından koşup geçtik.;Kapıyı kapattık.;Oyun oynadık.|Büyüklerimize yardım ederiz.|oldman
    “Selim yanlışlıkla arkadaşının resmine su döktü…” (Konu: özür dileme) Hikâye nasıl sürmeli?|Özür diledi ve yeni resme yardım etti.|Suçu başkasına attı.;Güldü ve kaçtı.;Hiçbir şey söylemedi.|Hatamızı kabul edip düzeltiriz.|palette
    “Lale flüt çalmayı öğreniyordu. İlk gün hiç ses çıkmadı…” (Konu: azim) Hikâye nasıl sürmeli?|Her gün çalıştı ve sonunda çaldı.|Flütü çöpe attı.;Bir daha denemedi.;Kardeşine kızdı.|Azimli kişi çalışmaya devam eder.|music`),

  'tr2-t2-okuma-bayrak': [
    ...oku('Çocukların Bayramı|balloon|23 Nisan sabahı okul bahçesi balonlarla süslüydü. Melis halk oyunları ekibindeydi. Kardeşi Alp de mavi bir pelerinle şiir okudu. Törenden sonra bütün çocuklar bahçede oyun oynadı. Melis, “Bu bizim bayramımız!” dedi.', `
      Çocukların Bayramı metninde hangi gün anlatılıyor?|23 Nisan|29 Ekim;30 Ağustos;24 Kasım|Olay 23 Nisan sabahı geçiyor.
      Okul bahçesi neyle süslüydü?|Balonlarla|Karla;Çiçeklerle;Kitaplarla|Bahçe balonlarla süslüydü.
      Melis hangi ekipteydi?|Halk oyunları|Futbol;Koro;Resim|Melis halk oyunları ekibindeydi.
      Alp törende ne yaptı?|Şiir okudu|Koştu;Resim yaptı;Davul çaldı|Alp mavi bir pelerinle şiir okudu.
      Törenden sonra çocuklar ne yaptı?|Oyun oynadı|Eve koştu;Ders çalıştı;Uyudu|Bütün çocuklar bahçede oyun oynadı.`),
    ...oku('Anıtkabir Gezisi|classical|Emre ailesiyle Ankara’ya gitti. Anıtkabir’de uzun bir yoldan yürüdüler. Emre elindeki kırmızı karanfili saygıyla bıraktı. Müzede Atatürk’ün kitaplarını gördü. Eve dönünce gezisini defterine yazdı.', `
      Emre ailesiyle hangi şehre gitti?|Ankara’ya|İzmir’e;Bursa’ya;Sivas’a|Emre ailesiyle Ankara’ya gitti.
      Emre Anıtkabir’e ne bıraktı?|Kırmızı karanfil|Mavi balon;Bir kitap;Bir resim|Kırmızı karanfili saygıyla bıraktı.
      Emre müzede ne gördü?|Atatürk’ün kitaplarını|Dinozorları;Balıkları;Oyuncakları|Müzede Atatürk’ün kitaplarını gördü.
      Emre eve dönünce ne yaptı?|Gezisini yazdı|Televizyon izledi;Kek yaptı;Top oynadı|Gezisini defterine yazdı.
      Emre Anıtkabir’de nasıl davrandı?|Saygılı|Gürültücü;Aceleci;Kızgın|Karanfili saygıyla bıraktı.`),
  ],
  'tr2-t2-okuma-zehra': [
    ...oku('Minik Doktor|stethoscope|Eren’in oyuncak bir doktor çantası var. Dedesinin elini tutup nabzını dinler gibi yapar. Sonra “Bol su için!” der. Dedesi her seferinde güler. Eren büyüyünce çocuk doktoru olmak istiyor.', `
      Eren’in nasıl bir çantası var?|Oyuncak doktor çantası|Okul çantası;Alışveriş çantası;Spor çantası|Eren’in oyuncak bir doktor çantası var.
      Eren kimi muayene eder gibi yapar?|Dedesini|Öğretmenini;Kedisini;Komşusunu|Dedesinin nabzını dinler gibi yapar.
      Eren dedesine ne öneriyor?|Bol su içmesini|Çok koşmasını;Erken kalkmasını;Resim yapmasını|“Bol su için!” der.
      Dede her seferinde ne yapar?|Güler|Kızar;Uyur;Gider|Dedesi her seferinde güler.
      Eren büyüyünce ne olmak istiyor?|Çocuk doktoru|Aşçı;Pilot;Marangoz|Eren çocuk doktoru olmak istiyor.`),
    ...oku('Gökyüzü Defteri|airplane|İrem’in evi havaalanına yakındır. İrem geçen her uçağı küçük bir deftere çizer. Teyzesi pilottur ve ona uçakları anlatır. İrem, “Bulutların üstü nasıl?” diye sordu. Teyzesi, “Bembeyaz bir tarla gibi.” dedi.', `
      İrem’in evi nereye yakındır?|Havaalanına|Denize;Ormana;Okula|İrem’in evi havaalanına yakındır.
      İrem deftere ne çizer?|Uçakları|Çiçekleri;Arabaları;Kuşları|Geçen her uçağı deftere çizer.
      İrem’in teyzesinin mesleği ne?|Pilot|Öğretmen;Doktor;Aşçı|Teyzesi pilottur.
      Teyzesi bulutların üstünü neye benzetti?|Beyaz bir tarlaya|Mavi bir denize;Yeşil bir ormana;Karanlık bir geceye|“Bembeyaz bir tarla gibi.” dedi.
      “Bulutların üstü nasıl?” cümlesinin sonunda hangi işaret var?|Soru işareti|Nokta;Virgül;Ünlem|Soru cümlesi soru işaretiyle biter.`),
  ],
  'tr2-t2-buyuk-harf': sec(`
    Kişi adı hangisinde doğru yazılmış?|Elif|elif;eLif;ELif|Kişi adları büyük harfle başlar.|girl
    Sokak adı hangisinde doğru yazılmış?|Papatya Sokağı|papatya sokağı;Papatya sokağı;papatya Sokağı|Sokak adlarının her sözcüğü büyük harfle başlar.|houses
    Kitap adı hangisinde doğru yazılmış?|Mutlu Karınca|mutlu karınca;mutlu Karınca;mutLu karınca|Kitap adları büyük harfle başlar.|book
    Dil adı hangisinde doğru yazılmış?|Türkçe|türkçe;tÜrkçe;türkÇe|Dil adları büyük harfle başlar.|abc
    “köpeğimiz karabaş çok akıllı.” Hangileri büyük harfle başlamalı?|köpeğimiz ve karabaş|Yalnız akıllı;Yalnız çok;çok ve akıllı|Cümle başı ve hayvan adı büyük harfle başlar: Köpeğimiz Karabaş.|dog
    Hangi sözcük büyük harfle başlar?|İzmir|masa;çiçek;bulut|İzmir bir şehir adıdır.|cityscape
    Hangi sözcük küçük harfle yazılır?|pencere|Mustafa;Bursa;Azerbaycan|pencere bir özel ad değildir.|house
    Mahalle adı hangisinde doğru yazılmış?|Çamlık Mahallesi|çamlık mahallesi;Çamlık mahallesi;çamlık Mahallesi|Mahalle adlarının her sözcüğü büyük harfle başlar.|housegarden`),
  'tr2-t2-unlem-soru': sec(`
    Eyvah( ) Kalemimi unuttum. İlk boşluğa ne gelir?|Ünlem|Soru işareti;Virgül;İki nokta|Şaşkınlık ve telaş sözünden sonra ünlem konur.|surprised
    Kaç yaşındasın( ) Boşluğa hangi işaret gelir?|Soru işareti|Ünlem;Nokta;Virgül|Soru cümlesinin sonuna soru işareti konur.|cake
    Dikkat( ) Zemin ıslak. İlk boşluğa ne gelir?|Ünlem|Soru işareti;Virgül;İki nokta|Uyarı sözünden sonra ünlem konur.|stopsign
    Mevsimler şunlardır( ) ilkbahar, yaz, sonbahar, kış. Boşluğa ne gelir?|İki nokta|Ünlem;Soru işareti;Virgül|Örnekler sıralanmadan önce iki nokta konur.|leaf
    Bu resmi kim çizdi( ) Boşluğa hangi işaret gelir?|Soru işareti|Ünlem;Nokta;Virgül|“Kim” sözcüğü soru sorar.|palette
    Oh, ne güzel koktu( ) Boşluğa hangi işaret gelir?|Ünlem|Soru işareti;Virgül;İki nokta|Beğenme bildiren cümleden sonra ünlem konur.|flower
    Tren ne zaman gelecek( ) Boşluğa hangi işaret gelir?|Soru işareti|Ünlem;Nokta;İki nokta|“Ne zaman” sözü soru sorar.|train
    Çantamda üç şey var( ) defter, kalem, silgi. Boşluğa ne gelir?|İki nokta|Soru işareti;Ünlem;Tırnak işareti|Sayılacak şeylerden önce iki nokta konur.|backpack
    İmdat( ) Kedim ağaçta kaldı. İlk boşluğa ne gelir?|Ünlem|Soru işareti;Virgül;İki nokta|Yardım çağrısından sonra ünlem konur.|cat`),
  'tr2-t2-neden-sonuc': sec(`
    Hava karardığı için ... Hangisi gelir?|lambayı yaktık|güneş gözlüğü taktık;perdeyi boyadık;çiçek topladık|Karanlık, lambayı yakmamızın nedenidir.|bulb
    Ödevini bitirdiği için ... Hangisi gelir?|oyun oynayabildi|ödevini yeniden aradı;okula geç kaldı;defterini kaybetti|İşini bitiren kişinin oyuna zamanı kalır.|ball
    Defne neden alkışlandı?|Şiiri güzel okuduğu için|Uyuduğu için;Geç kaldığı için;Susadığı için|Güzel şiir okumak alkışın nedenidir.|clap
    Kedi neden miyavladı?|Acıktığı için|Kitap okuduğu için;Şarkı bildiği için;Okula gittiği için|Acıkan kedi miyavlar.|cat
    Yerler ıslak olduğu için ... Hangisi gelir?|yavaş yürüdük|koşarak geçtik;yere oturduk;uçurtma uçurduk|Islak zemin kaygandır, yavaş yürürüz.|droplet
    Bisikletin lastiği indiği için ... Hangisi gelir?|bisiklete binemedik|daha hızlı gittik;denize girdik;şarkı söyledik|İnik lastikle bisiklet sürülmez.|bicycle
    Dondurma neden eridi?|Güneşte kaldığı için|Buzlukta durduğu için;Tabağa konduğu için;Tatlı olduğu için|Sıcak, dondurmayı eritir.|icecream
    Atatürk çocukları çok sevdiği için ... Hangisi gelir?|onlara bir bayram armağan etti|onlardan uzak durdu;okulları kapattı;oyunları yasakladı|23 Nisan’ı çocuklara armağan etti.|trflag
    Sınıfı topladığımız için ... Hangisi gelir?|öğretmenimiz teşekkür etti|sınıf dağıldı;yağmur yağdı;zil bozuldu|Sınıfı toplamak teşekkürün nedenidir.|broom`),
  'tr2-t2-bayramlar': sec(`
    Ekmek pişirip satarım. Ben kimim?|Fırıncı|Doktor;Ressam;Pilot|Fırıncı ekmek pişirir.|bread
    Yangını söndürürüm. Ben kimim?|İtfaiyeci|Manav;Öğretmen;Aşçı|İtfaiyeci yangınları söndürür.|firefighter
    Tarlada buğday yetiştiririm. Ben kimim?|Çiftçi|Pilot;Polis;Berber|Çiftçi toprağı eker, ürün yetiştirir.|farmer
    Uçağı ben kullanırım. Ben kimim?|Pilot|Şoför;Manav;Ressam|Pilot uçak kullanır.|airplane
    Hangi bayram 23 Nisan’da kutlanır?|Çocuk Bayramı|Zafer Bayramı;Cumhuriyet Bayramı;Ramazan Bayramı|23 Nisan Ulusal Egemenlik ve Çocuk Bayramı’dır.|balloon`),
  'tr2-t2-sirala': sira(`
    Bayram törenini sırala.|Bahçede toplandık > İstiklâl Marşı okundu > Öğrenciler şiir okudu > Tören alkışlarla bitti|Tören marşımızla başlar.|trflag
    Bayrak asmayı sırala.|Bayrağı dolaptan çıkar > Bayrağı ütület > Büyüğünle balkona as > Rüzgârda dalgalanışını izle|Balkonda bir büyüğümüzle çalışırız.|trflag
    Melis’in 23 Nisan’ını sırala.|Süslü bahçeye geldi > Halk oyunu oynadı > Alp’i dinledi > Arkadaşlarıyla oyun oynadı|Önce gösteri, sonra oyun!|balloon
    Emre’nin gezisini sırala.|Ankara’ya gitti > Anıtkabir’e yürüdü > Müzeyi gezdi > Evde defterine yazdı|Gezi dönüşü anılarını yazdı.|classical
    Şiir ezberlemeyi sırala.|Şiiri oku > Birinci kıtayı tekrarla > İkinci kıtayı tekrarla > Şiiri ezbere söyle|Bölüm bölüm ezberlemek kolaydır.|memo
    Okul sabahını sırala.|Uyan > Yüzünü yıka > Kahvaltını yap > Okula git|Güne temiz ve tok başlarız.|school
    Tören kartı yapmayı sırala.|Kartonu katla > Üstüne bayrak çiz > İçine kutlama yaz > Kartı öğretmenine ver|Yazmadan önce kartı hazırlarız.|crayon
    Tren yolculuğunu sırala.|Bilet aldık > Perona geçtik > Trene bindik > Yerimize oturduk|Trene binmeden önce bilet alınır.|train
    Öğretmenler Günü’nü sırala.|Kartlarımızı hazırladık > Sınıfı süsledik > Öğretmenimiz geldi > Günü birlikte kutladık|Hazırlığı öğretmen gelmeden yaptık.|teacher
    Eren’in oyununu sırala.|Çantasını açtı > Dedesinin nabzını dinledi > Su içmesini söyledi > Dedesi güldü|Eren doktorculuk oynadı.|stethoscope
    Sınıfı süslemeyi sırala.|Süsleri hazırladık > Süsleri duvara astık > Yerleri süpürdük > Sınıfımıza hayran kaldık|İş bitince ortalığı temizleriz.|party
    Mektup göndermeyi sırala.|Mektubu yaz > Zarfa koy > Adresi yaz > Postaya ver|Adressiz mektup yerine ulaşmaz.|package`),
  'tr2-t2-cumle': cumle(`
    Emre Anıtkabir’e karanfil bıraktı.
    Çocuklar bahçede şiir okudu.
    Öğretmenimiz bize Atatürk’ü anlattı.
    Bayrağımız rüzgârda dalgalanıyor.
    Melis halk oyunu oynadı.
    Eren doktor olmak istiyor.
    Törende hep birlikte marş söyledik.
    Tren istasyona yavaşça yaklaştı.
    İrem uçakların resmini çizer.
    Bayram sabahı erken kalktık.`),
  'tr2-t2-dogru-yanlis': dy(`
    +Kişi adları büyük harfle başlar.|Elif, Yusuf, Zehra gibi.
    -“kalem” sözcüğü her zaman büyük harfle başlar.|“kalem” özel ad değildir.
    +“İleri” sözcüğünün zıttı “geri”dir.|İleri ve geri zıt anlamlıdır.
    -23 Nisan Zafer Bayramı’dır.|Zafer Bayramı 30 Ağustos’tadır.
    +Anıtkabir Ankara’dadır.|Atatürk’ün anıt mezarı Ankara’dadır.
    -“Yaşasın” sözünden sonra soru işareti konur.|Sevinç bildiren sözden sonra ünlem konur.
    +Örnekler sıralanmadan önce iki nokta konabilir.|Renkler: mavi, sarı, yeşil.`, 'trflag'),
  'tr2-t2-hangi-isaret': isaret(T2_CUMLE),
  'tr2-t2-dogru-yazim': yazim(T2_CUMLE),
  'tr2-t2-gorselden-tahmin': sec(`
    Resimde kumdan kale yapan çocuklar var. Dinleyeceğin metin ne hakkında olabilir?|Deniz kıyısında bir gün|Karlı bir gün;Bir müze gezisi;Uzay yolculuğu|Kumdan kale deniz kıyısında yapılır.|castle
    Resimde pasta ve mumlar var. Dinleyeceğin metin ne hakkında olabilir?|Bir doğum günü|Bir spor maçı;Bir yağmur günü;Bir ders|Mumlu pasta doğum gününü düşündürür.|cake
    Resimde raflar dolusu kitap var. Dinleyeceğin metin ne hakkında olabilir?|Kütüphane|Hayvanat bahçesi;Pazar yeri;Havuz|Raflarda kitaplar kütüphanede olur.|books
    Resimde tarla süren bir traktör var. Dinleyeceğin metin ne hakkında olabilir?|Köyde çalışan bir çiftçi|Bir balıkçı;Bir astronot;Bir ressam|Traktör tarlada kullanılır.|tractor
    Resimde kardan adam yapan çocuklar var. Dinleyeceğin metin ne hakkında olabilir?|Kış eğlencesi|Yaz tatili;Pikniğe gitmek;Denizde yüzmek|Kardan adam kışın yapılır.|snowman
    Resimde diş fırçası ve gülümseyen bir çocuk var. Dinleyeceğin metin ne hakkında olabilir?|Diş sağlığı|Trafik kuralları;Uçurtma yapımı;Balık tutmak|Diş fırçası diş sağlığını düşündürür.|toothbrush
    Resimde sahnede kuklalar var. Dinleyeceğin metin ne hakkında olabilir?|Bir kukla gösterisi|Bir yangın;Bir ormanda yürüyüş;Bir alışveriş|Kuklalar sahnede oynatılır.|theater
    Resimde yuvasında yumurtalarını bekleyen bir kuş var. Dinleyeceğin metin ne hakkında olabilir?|Bir kuşun yavrularını beklemesi|Bir balığın yüzmesi;Bir arabanın bozulması;Bir çocuğun koşması|Yumurtalardan yavru kuşlar çıkar.|egg
    Resimde kasklı bir çocuk ve bisiklet var. Dinleyeceğin metin ne hakkında olabilir?|Güvenle bisiklet sürmek|Yemek pişirmek;Çiçek sulamak;Piyano çalmak|Bisiklete kaskla bineriz.|bicycle`),
  'tr2-t2-dinle-dusunce': [
    ...dinle('Sokaktaki Kitaplık|books|Mahallemize küçük bir kitaplık kuruldu. İsteyen bir kitap alıyor, okuyunca yerine koyuyor. Duygu iki kitabını kitaplığa bağışladı. Komşular her akşam kitaplığın önünde sohbet ediyor.', `
      Sokaktaki kitaplıkla ilgili hangisi bir düşünce bildirir?|Bence her mahallede kitaplık olmalı.|Kitaplık mahallededir.;Duygu iki kitap verdi.;Komşular sohbet ediyor.|“Bence” sözcüğü düşüncemizi anlatır.
      Kitaplığı beğenen biri ne söyler?|Bu çok güzel bir fikir.|Kitaplar kâğıttandır.;Akşam oldu.;Kitaplık küçüktür.|Beğeni bir düşüncedir.
      Duygu’nun yaptığı için düşünceni nasıl söylersin?|Kitap bağışlaması bence çok güzel.|İki kitap verdi.;Adı Duygu.;Mahallede oturuyor.|Düşüncemizi “bence” ile söyleyebiliriz.
      Hangi söz kitaplığın bize ne hissettirdiğini anlatır?|Kitaplığı görünce mutlu oldum.|Kitaplık ahşaptır.;Kitaplar raftadır.;Akşam komşular geldi.|“Mutlu oldum” bir duygudur.
      Metni dinleyen Ali, “Ben de kitap götürmek istiyorum.” dedi. Ali ne yaptı?|İsteğini söyledi|Soru sordu;Metni okudu;Kural koydu|Ali metinden etkilenip isteğini anlattı.`),
    ...dinle('Okul Korosu|music|Okul korosu bayram için üç şarkı hazırladı. Prova sırasında Bilge heyecandan sözleri unuttu. Arkadaşları ona gülmedi, birlikte yeniden başladılar. Gösteride hepsi çok güzel söyledi.', `
      Koronun davranışıyla ilgili hangisi bir düşünce bildirir?|Bence gülmemeleri çok nazikti.|Üç şarkı hazırladılar.;Bilge korodadır.;Prova yapıldı.|“Bence” ile düşüncemizi söyleriz.
      Bilge’ye ne hissettiğini soran biri hangi cümleyi kurar?|Heyecanlandın mı?|Kaç şarkı var?;Prova nerede?;Okul büyük mü?|Heyecan bir duygudur.
      Hangi söz Bilge’yi rahatlatır?|Bence yeniden denersen başarırsın.|Sen hiç söyleme.;Sözleri hep unutursun.;Koro sensiz daha iyi.|Destekleyen söz cesaret verir.
      Metni dinleyince “Ben de böyle arkadaşlar isterim.” diyen çocuk ne düşünüyor?|Bu arkadaşlığı beğeniyor|Şarkıyı sevmiyor;Korodan korkuyor;Okuldan sıkılıyor|Beğendiği davranışı kendisi için de istiyor.
      Koro metniyle ilgili hangisi düşünce değil, metindeki bir bilgidir?|Koro üç şarkı hazırladı.|Bence çok güzeldi.;Bana göre harikaydı.;Ben çok beğendim.|Şarkı sayısı metinde geçen bir bilgidir.`),
  ],
  'tr2-t2-dinle-yasanti': [
    ...dinle('Ninemin Oyuncağı|teddy|Ninem küçükken bez bebekle oynarmış. Bebeği kendi annesi dikmiş. Saçları yünden, gözleri düğmedenmiş. Ninem her gece bebeğine ninni söylermiş.', `
      Ninenin bebeğini kim dikmiş?|Annesi|Öğretmeni;Komşusu;Terzi|Bebeği kendi annesi dikmiş.
      Bez bebeğin saçları neydenmiş?|Yünden|Kâğıttan;Telden;Ottan|Saçları yünden, gözleri düğmedenmiş.
      Ninenin bebeği ile bugünkü bebeklerin ortak yönü ne?|İkisiyle de oynanır|İkisi de pillidir;İkisi de konuşur;İkisi de yünlüdür|Bebekler her zaman oyun içindir.
      Ninenin bebeği bugünkü oyuncaklardan nasıl farklıdır?|Evde elle dikilmiş|Mağazadan alınmış;Pille çalışıyor;Işık saçıyor|Ninenin bebeğini annesi evde dikmiş.
      Sen de uyurken oyuncağına sarılıyorsan nineye ne açıdan benziyorsun?|Oyuncağını sevmek|Yün eğirmek;Düğme dikmek;Köyde yaşamak|Nine de bebeğini çok severmiş.`),
    ...dinle('İlk Diş|tooth|Yaman elma yerken dişi sallandı. Biraz korktu ama annesi ona gülümsedi. Akşam diş kendiliğinden düştü. Yaman dişini küçük bir kutuya koydu. Ertesi gün sınıfta herkese anlattı.', `
      Yaman’ın dişi ne yerken sallandı?|Elma|Çorba;Muz;Yoğurt|Elma yerken dişi sallandı.
      Yaman dişini nereye koydu?|Küçük bir kutuya|Çöpe;Bardağa;Çantasına|Dişini küçük bir kutuya koydu.
      Yaman neden korkmuş olabilir?|İlk kez dişi sallandığı için|Elma ekşi olduğu için;Karanlık olduğu için;Okula geç kaldığı için|İlk kez yaşadığımız şeyler bizi korkutabilir.
      Dişi düşen başka bir çocuk Yaman’ı dinleyince ne der?|Benim de dişim düşmüştü.|Ben hiç elma görmedim.;Benim kutum yok.;Dişler hiç düşmez.|Kendi yaşadığıyla karşılaştırır.
      Yaman yaşadığını kimlere anlattı?|Sınıf arkadaşlarına|Yalnız kedisine;Şoföre;Kimseye anlatmadı|Ertesi gün sınıfta herkese anlattı.`),
  ],
  'tr2-t2-benzer-farkli': [
    ...oku('Bahar ile Yağız|friends|Bahar da Yağız da ikinci sınıfa gider. Bahar köyde, Yağız şehirde yaşar. İkisi de kitap okumayı sever. Bahar okula yürüyerek, Yağız servisle gider.', `
      Bahar ile Yağız’ın benzer yönü hangisi?|İkisi de kitap sever|İkisi de köyde yaşar;İkisi de servise biner;İkisi de şehirde yaşar|İkisi de kitap okumayı sever.
      Bahar ile Yağız’ın farklı yönü hangisi?|Yaşadıkları yer|Gittikleri sınıf;Kitap sevgileri;Öğrenci olmaları|Biri köyde, öteki şehirde yaşar.
      Hangisi yalnızca Yağız için doğrudur?|Servisle gider|İkinci sınıftadır;Kitap sever;Yürüyerek gider|Yağız okula servisle gider.
      Hangisi yalnızca Bahar için doğrudur?|Köyde yaşar|Şehirde yaşar;Servise biner;Kitap sever|Bahar köyde yaşar.
      Bahar ile Yağız için hangisi ortaktır?|İkinci sınıfa gitmeleri|Okula gidiş biçimleri;Köyde oturmaları;Servis kullanmaları|İkisi de ikinci sınıfa gider.`),
    ...oku('Pamuk ile Boncuk|cat|Pamuk bir kedi, Boncuk bir köpektir. İkisinin de tüyleri beyazdır. Pamuk evde, Boncuk bahçedeki kulübede uyur. İkisi de Selin’in yanına koşmayı sever.', `
      Pamuk ile Boncuk’un benzer yönü hangisi?|Tüylerinin rengi|Uyudukları yer;Türleri;Adları|İkisinin de tüyleri beyazdır.
      Pamuk ile Boncuk’un farklı yönü hangisi?|Uyudukları yer|Tüylerinin rengi;Selin’i sevmeleri;Hayvan olmaları|Pamuk evde, Boncuk kulübede uyur.
      Hangisi yalnızca Boncuk için doğrudur?|Kulübede uyur|Tüyleri beyazdır;Evde uyur;Selin’i sever|Boncuk bahçedeki kulübede uyur.
      Hangisi yalnızca Pamuk için doğrudur?|Kedidir|Köpektir;Tüyleri beyazdır;Kulübesi vardır|Pamuk bir kedidir.
      İkisi de ne yapmayı sever?|Selin’e koşmayı|Yüzmeyi;Uçmayı;Kulübede uyumayı|İkisi de Selin’in yanına koşmayı sever.`),
  ],
  'tr2-t2-eksik-metin': sec(`
    “Kar yağınca kalın montumu ve ___ giydim.” Boşluğu tahmin et.|botlarımı|mayomu;terliğimi;şortumu|Karda ayaklarımızı bot korur.|snowflake
    “Bahçıvan çiçekleri ___. Çiçekler canlandı.” Boşluğu tahmin et.|suladı|kopardı;sakladı;boyadı|Su alan çiçek canlanır.|tulip
    “Kütüphanede herkes ___ konuşuyordu. Kimse rahatsız olmadı.” Boşluğu tahmin et.|fısıldayarak|bağırarak;koşarak;şarkıyla|Kütüphanede sessiz oluruz.|books
    “Törende hepimiz ayağa kalkıp ___ söyledik.” Boşluğu tahmin et.|İstiklâl Marşı’nı|ninniyi;tekerlemeyi;masalı|İstiklâl Marşı ayakta söylenir.|trflag
    “Kapı ___. Babam işten gelmişti.” Boşluğu tahmin et.|çaldı|uçtu;güldü;uyudu|Gelen kişi kapıyı çalar.|bell
    “Çok acıkmıştım. Annem bana ___ hazırladı.” Boşluğu tahmin et.|sandviç|kitap;çanta;yastık|Acıkınca yemek yeriz.|sandwich
    “Işık ___ yanınca yolun karşısına geçtik.” Boşluğu tahmin et.|yeşil|kırmızı;mor;siyah|Yayalar yeşil ışıkta geçer.|trafficlight
    “Kuşlar kışın yem bulamaz. Biz de pencereye ___ koyduk.” Boşluğu tahmin et.|yem|kalem;taş;halı|Kuşlara yem vererek yardım ederiz.|bird
    “Yarışı kazanan Ela’ya bir ___ verdiler.” Boşluğu tahmin et.|madalya|şemsiye;süpürge;tabak|Kazanana madalya verilir.|medal`),
  'tr2-t2-ornek-ver': sec(`
    “Kışın kalın giyiniriz. Örneğin ___” Hangisi uygun bir örnektir?|mont ve atkı|şort ve terlik;mayo ve gözlük;tişört ve şapka|Mont ve atkı kalın giysilerdir.|snowflake
    “Evcil hayvanlar evde yaşar. Örneğin ___” Hangisi uygun bir örnektir?|kedi ve muhabbet kuşu|aslan ve fil;balina ve ayı;kurt ve zürafa|Kedi evde beslenebilir.|cat
    “Bazı taşıtlar havada gider. Örneğin ___” Hangisi uygun bir örnektir?|uçak ve helikopter|tren ve otobüs;gemi ve kayık;kamyon ve taksi|Uçak havada gider.|airplane
    “Nazik sözler söyleriz. Örneğin ___” Hangisi uygun bir örnektir?|lütfen, teşekkür ederim|çekil, sus;bana ne, sana ne;ver, git|Nazik sözler karşımızdakini mutlu eder.|heart
    “Meyveler vitaminlidir. Örneğin ___” Hangisi uygun bir örnektir?|portakal ve kivi|ekmek ve makarna;peynir ve süt;çikolata ve şeker|Portakal ve kivi birer meyvedir.|orange
    Hangi cümlede örnek verilmiştir?|Bazı hayvanlar uçar; örneğin serçe, kartal.|Kuşları çok severim.;Serçe pencereye kondu.;Kartal yükseğe uçtu.|“Örneğin” sözü örneği haber verir.|bird
    Neden örnek veririz?|Anlattığımız daha iyi anlaşılsın diye|Yazı çok uzasın diye;Kalem bitsin diye;Kimse anlamasın diye|Örnek, düşüncemizi açıklar.|bulb
    “Okulda uyduğumuz kurallar vardır. Örneğin ___” Hangisi uygun bir örnektir?|parmak kaldırmak|denizde yüzmek;pijama giymek;balık tutmak|Söz almak için parmak kaldırırız.|raisedhand
    “Sebzeler sağlığımızı korur. Örneğin ___” Hangisi uygun bir örnektir?|havuç ve ıspanak|pasta ve kek;gofret ve şeker;süt ve ayran|Havuç ve ıspanak sebzedir.|carrot`),
  'tr2-t2-ileti-karsilastir': sec(`
    Metinde “23 Nisan çocuklara armağan edildi.” yazıyor. Bildiklerine göre bu doğru mu?|Evet, doğru.|Hayır, yetişkinlere verildi.;Hayır, 23 Nisan yoktur.;Hayır, kışın kutlanır.|Atatürk 23 Nisan’ı çocuklara armağan etti.|balloon
    Bir yazıda “Balıklar ağaçta yaşar.” yazıyor. Bildiklerine göre bu doğru mu?|Hayır, balıklar suda yaşar.|Evet, doğru.;Hayır, yuvada yaşar.;Hayır, karda yaşar.|Bildiklerimiz yanlış bilgiyi bulmamızı sağlar.|fish
    Defne, “Bayrağımızda ay ve yıldız var.” dedi. Bildiklerine göre bu doğru mu?|Evet, doğru.|Hayır, güneş var.;Hayır, çiçek var.;Hayır, hiç şekil yok.|Bayrağımızda beyaz ay ve yıldız vardır.|trflag
    Bir afişte “Kırmızı ışıkta karşıya geçilir.” yazıyor. Bildiklerine göre bu doğru mu?|Hayır, yeşil ışıkta geçilir.|Evet, doğru.;Hayır, hiç geçilmez.;Hayır, mavi ışıkta geçilir.|Yayalar yeşil ışıkta geçer.|trafficlight
    Metinde “Türkiye’nin başkenti Ankara’dır.” yazıyor. Bildiklerine göre bu doğru mu?|Evet, doğru.|Hayır, İzmir’dir.;Hayır, Bursa’dır.;Hayır, Antalya’dır.|Başkentimiz Ankara’dır.|classical
    Bir yazıda “Dişlerimizi yılda bir fırçalarız.” yazıyor. Ne düşünürsün?|Yanlış, her gün fırçalarız.|Doğru, bir kez yeter.;Doğru, fırça zararlıdır.;Yanlış, hiç fırçalamayız.|Dişlerimizi her gün düzenli fırçalarız.|toothbrush
    Okuduğun bilgi bildiklerine uymuyor. Ne yaparsın?|Güvenilir bir kaynağa bakarım|Hemen inanırım;Kitabı yırtarım;Herkese yayarım|Emin olmadığımız bilgiyi araştırırız.|magnifier
    Metinde “Bir haftada yedi gün vardır.” yazıyor. Bildiklerine göre bu doğru mu?|Evet, doğru.|Hayır, beş gün vardır.;Hayır, on gün vardır.;Hayır, altı gün vardır.|Bir hafta yedi gündür.|calendar
    Kerem, “Penguenler çok iyi uçar.” dedi. Bildiklerine göre bu doğru mu?|Hayır, penguenler uçamaz.|Evet, doğru.;Hayır, onlar balıktır.;Hayır, çölde yaşarlar.|Penguenler uçamaz ama çok iyi yüzer.|penguin`),
  'tr2-t2-konusma-hizi': sec(`
    Bir masal anlatıyorsun. Heyecanlı yerde ne yaparsın?|Hızımı biraz değiştiririm|Hiç durmadan bağırırım;Susup giderim;Hep aynı hızla okurum|Hız değişince anlatım canlanır.|openbook
    Arkadaşın “Ne dedin, anlamadım.” dedi. Ne yaparsın?|Daha yavaş tekrar ederim|Daha hızlı söylerim;Ona kızarım;Konuşmayı bırakırım|Yavaş ve açık söyleyince anlaşılırız.|ear
    Kardeşin çok küçük. Onunla nasıl konuşursun?|Yavaş ve anlaşılır|Çok hızlı;Fısıldayarak ve hızlı;Hiç durmadan|Küçükler yavaş konuşunca daha iyi anlar.|baby
    Cümlenin sonunda nokta var. Konuşurken ne yaparız?|Kısa bir süre dururuz|Hızlanırız;Bağırırız;Uyuruz|Noktada kısa bir ara veririz.|stopsign
    Telefonda adres söylüyorsun. Nasıl söylersin?|Tane tane|Çok hızlı;Şarkıyla;Sözleri yutarak|Tane tane söyleyince karşıdaki not alabilir.|telephone
    Heyecanlanınca hızlı konuşuyorsun. Ne yapabilirsin?|Derin nefes alırım|Daha da hızlanırım;Gözümü kapatırım;Zıplarım|Nefes almak bizi yavaşlatır.|thinking
    Bilmece sorarken nasıl konuşuruz?|Herkesin duyacağı hızda|Kimse anlamasın diye hızlı;Çok uzun ara vererek;Sözleri atlayarak|Bilmeceyi anlayan cevap verebilir.|puzzle
    Hangisi çok hızlı konuşmanın sonucudur?|Sözler anlaşılmaz|Herkes iyi anlar;Ses güzelleşir;Konu değişir|Çok hızlı konuşunca sözler birbirine karışır.|speaker
    Ece sunumunu evde prova etti. Bu ne işe yarar?|Hızını ayarlamasına|Konuyu unutmasına;Sesinin kısılmasına;Geç kalmasına|Prova, uygun hızı bulmamızı sağlar.|stopwatch
    Dinleyenler not alıyor. Ne yaparsın?|Yavaşlar, beklerim|Hızlanırım;Konuyu değiştiririm;Sessizce okurum|Not alanlara zaman tanırız.|memo`),
}
