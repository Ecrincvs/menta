/** 3. SINIF TÜRKÇE · 2. tema (Atatürk ve Kahramanlarımız) ek soruları (sınırlar: docs/meb-kitaplar/analiz/turkce-3.md §3 ve §5; metinler özgündür) */
import type { Gen } from '../generators/helpers'
import { cumle, dinle, dy, kesme, oku, sec, sira } from './kit'

export const TR3T2: Record<string, Gen[]> = {
  'tr3-t2-okuma-fener': [
    ...oku('Balkondaki Boşluk|trflag|29 Ekim sabahı Deniz pencereden sokağa baktı. Hemen her balkonda bir bayrak dalgalanıyordu. Yalnız karşı komşuları Halit Bey’in balkonu boştu. Deniz ile ağabeyi onun kapısını çaldı. Halit Bey, eli yetişmediği için bayrağını asamadığını söyledi. Bayrağı birlikte astılar. Halit Bey’in gözleri doldu, “Sokağımız şimdi tamamlandı.” dedi.', `
      Hangi balkonda bayrak yoktu?|Halit Bey’in balkonunda|Deniz’in balkonunda;Okulun balkonunda;Fırının balkonunda|Yalnız Halit Bey’in balkonu boştu.
      Halit Bey bayrağını neden asamamıştı?|Eli yetişmediği için|Bayrağı olmadığı için;Bayramı unuttuğu için;Evde bulunmadığı için|Boyu bayrak asılacak yere yetişmiyordu.
      Halit Bey’in gözleri neden dolmuş olabilir?|Duygulandığı için|Korktuğu için;Sıkıldığı için;Kızdığı için|Bayrağının da asılması onu çok mutlu etti.
      Balkondaki Boşluk metninin ana duygusu hangisidir?|Bayram sevinci|Yalnızlık korkusu;Yolculuk heyecanı;Kaybetme üzüntüsü|Komşular bayramı birlikte, sevinçle karşılıyor.`),
    ...sec(`
      “Bayrağım, sen dalgalanınca / İçim ısınır.” Bu dizelerin ana duygusu hangisidir?|Bayrak sevgisi|Soğuk korkusu;Yaz özlemi;Oyun isteği|Şair, bayrağı görünce içinin ısındığını söylüyor.
      “Marş başladı, yüzlerce ses tek ses oldu.” Bu cümlede en çok hangi duygu vardır?|Birlik|Kıskançlık;Yalnızlık;Merak|Tek ses olmak, birlikte hissetmektir.
      “Sokak, ışıklarla gündüz gibi aydınlandı.” Sokağın aydınlığı neye benzetilmiştir?|Gündüze|Geceye;Bayrağa;Denize|Benzetme gibi sözüyle yapılmış.
      Hangi cümlede benzetme vardır?|Alan gelincik tarlası gibiydi.|Bayrakları direğe astık.;Bayrağımız kırmızı beyazdır.;Bayrakları okula getirdik.|Kırmızı bayraklarla dolu alan gelincik tarlasına benzetilmiş.
      Bir şiirin okuyana hissettirdiği en güçlü duyguya ne denir?|Ana duygu|Başlık;Dize;Karakter|Metinlerde ana fikir, şiirlerde ana duygu ararız.
      “29 Ekim akşamı şehir ışıl ışıldı.” Bu cümle hangi sorunun cevabını vermez?|Işıkları kim yaktı?|Ne zaman oldu?;Neresi ışıl ışıldı?;Şehir nasıldı?|Cümlede ışıkları yakanlar söylenmemiş.
      Cumhuriyet Bayramı’nı anlatan bir metne hangi başlık uygundur?|Kırmızı Beyaz Bir Gün|Karne Heyecanı;Yılın İlk Karı;Plajda Bir Sabah|Kırmızı ve beyaz, bayrağımızın renkleridir.
      “Yağmur başladı ama kimse tören alanından ayrılmadı.” Bu cümleden ne anlarız?|Törenin herkes için değerli olduğunu|Herkesin şemsiyesini evde unuttuğunu;Törenin iptal edildiğini;Yağmurun hemen durduğunu|İnsanlar değer verdikleri şey için beklerler.`),
    ...dy('-Cumhuriyet Bayramı yalnızca okullarda kutlanır.|Bayram sokaklarda, evlerde ve meydanlarda da kutlanır.'),
    ...sira('Bir şiiri tanıma adımlarını sırala.|Şiirin başlığını oku > Şiiri baştan sona oku > Bilmediğin sözcükleri öğren > Ana duygusunu söyle|Şiiri okuyup anlayınca duygusunu bulabiliriz.|scroll'),
  ],
  'tr3-t2-okuma-kitaplik': [
    ...oku('Gezen Kitaplar|books|Kardelen, okuduğu kitapların rafta beklemesine üzülüyordu. Sınıfa bir öneri getirdi: Herkes sevdiği kitabın içine küçük bir not yazacak, sonra kitabı başka sınıfa verecekti. Bir ay sonra Kardelen’in kitabı beş yeni notla geri döndü. Son notta “Bu kitap yüzünden otobüste durağımı kaçırdım.” yazıyordu. Kardelen güldü ve gezdirmek için yeni bir kitap seçti.', `
      Kardelen neye üzülüyordu?|Kitapların rafta beklemesine|Kitapların çok kalın olmasına;Otobüsün geç gelmesine;Notların silinmesine|Kitapların okunmadan durmasını istemiyordu.
      Öğrenciler kitapların içine ne koydu?|Küçük bir not|Eski bir para;Renkli bir taş;Kuru bir yaprak|Herkes kitaba küçük bir not yazdı.
      “Durağımı kaçırdım.” diyen okur ne anlatmak istiyor?|Kitaba çok daldığını|Otobüsü hiç sevmediğini;Kitabı yarım bıraktığını;Yolunu bilmediğini|Kitap o kadar sürükleyiciymiş ki durağı fark etmemiş.
      Gezen Kitaplar metninin ana fikri nedir?|Kitaplar paylaşılınca çok kişiye ulaşır|Kitaplar her zaman aynı rafta durmalıdır;Otobüste kitap okunmamalıdır;Notlar yalnız deftere yazılmalıdır|Kitap elden ele gezince beş kişi daha okudu.`),
    ...sec(`
      Atatürk hangi konuda bir kitap yazmıştır?|Geometri|Yemek tarifleri;Balıkçılık;Uzay gemileri|Atatürk matematiği severdi, geometri üzerine de kitap yazdı.|ruler
      Kitap okumayı seven Atatürk hangi yabancı dile ilgi duymuştur?|Fransızca|Çince;Japonca;Korece|Fransızcayı öğrenip bu dilde kitaplar okudu.
      Okurken not almak Atatürk’e nasıl yardım etmiş olabilir?|Önemli bilgileri hatırlamasına|Kitabı daha çabuk kapatmasına;Sayfaları saymasına;Kitabı satmasına|Notlar, öğrendiklerimizi yeniden bulmamızı sağlar.
      Atatürk, eline geçen paranın bir bölümünü kitaba ayırırdı. Bu bilgi neyi gösterir?|Kitaba değer verdiğini|Parayı sevmediğini;Kitapları sattığını;Hiç alışveriş yapmadığını|İnsan değer verdiği şeye para ve zaman ayırır.
      “Kütüphane Haftası’nda sınıflar kitap okudu, yazarlarla konuştu.” Bu metnin konusu nedir?|Kütüphane Haftası etkinlikleri|Yazarların çocukluk oyunları;Kütüphane binasının boyanması;Sınıfların temizlik günü|Metin, o haftada yapılanlardan söz ediyor.
      Hangi cümle okumanın yararını anlatır?|Kitaplar yeni sözcükler öğretir.|Kitabın kapağı yeşildir.;Kitabı pazartesi günü okuldan aldım.;Kitap masada duruyor.|Yeni sözcük öğrenmek okumanın kazandırdığı bir şeydir.
      Atatürk yolculuklarında yanına kitap alırdı. Bundan ne anlarız?|Her fırsatta okuduğunu|Yolculuğu hiç sevmediğini;Kitaplarını kaybettiğini;Yalnız evde okuduğunu|Yolda bile kitaplarından ayrılmazmış.
      Okuyacağımız kitap hakkında ilk bilgiyi nereden alırız?|Kapağından ve adından|Ağırlığından;Son sayfasından;Rafın renginden|Kapak ve ad, kitabın konusunu sezdirir.`),
    ...dy(`
      +Atatürk, birçok kitabın dilimize çevrilmesini sağlamıştır.|Böylece daha çok insan bu kitapları okuyabildi.
      -Bir metnin konusu ile ana fikri aynı şeydir.|Konu neyin anlatıldığıdır, ana fikir ise verilmek istenen düşüncedir.`),
    ...sira('Not alarak okuma adımlarını sırala.|Bölümü dikkatle oku > Önemli bilgiyi bul > Kısa bir not yaz > Notlarını gözden geçir|Not almak için önce okur, sonra seçeriz.|memo'),
  ],
  'tr3-t2-sozluk': sec(`
    Cumhuriyetimiz ilelebet yaşayacak. “İlelebet” ne demek?|Sonsuza kadar|Bir gün boyunca;Akşama kadar;Yalnız bayramda|İlelebet, sonsuza kadar demektir.
    Seyirciler sporcuları kıvançla alkışladı. “Kıvanç” ne demek?|Sevinç ve gurur|Telaş ve korku;Öfke ve kırgınlık;Merak ve kuşku|Kıvanç, bir başarıdan duyulan sevinç ve gururdur.
    “Anıta çiçeklerden yapılmış bir … bıraktık.” Boşluğa hangi sözcük gelir?|çelenk|mendil;sandık;çanta|Çelenk, törenlerde bırakılan çiçekli süstür.
    “Bayrak, bağımsızlığın simgesidir.” Bu cümlede “simge” yerine hangisi gelebilir?|sembol|düğme;oyun;renk|Simge ve sembol aynı anlama gelir.
    “Törenlerde hep birlikte söylenen coşkulu ezgi” hangi sözcüğün anlamıdır?|marş|fıkra;masal;bilmece|İstiklâl Marşı bizim millî marşımızdır.
    “Önemli bir günü kutlamak ya da anmak için yapılan toplantı” hangi sözcüğün anlamıdır?|tören|oyun;alışveriş;teneffüs|Bayramlarda okulda tören yaparız.
    Hangi cümlede “devasa” yanlış kullanılmış?|Cebimden devasa bir iğne çıktı.|Stada devasa bir bayrak asıldı.;Limana devasa bir gemi geldi.;Karşımızda devasa bir dağ vardı.|Devasa, çok büyük şeyler için söylenir. İğne küçüktür.
    “Yurdu için mücadele edip geri dönen kişiye … denir.” Boşluğa hangi sözcük gelir?|gazi|çırak;elçi;yolcu|Gazilerimizi saygıyla anarız.|medal
    Hangileri aynı kuşaktandır?|Sınıf arkadaşları|Dede ile torunu;Nine ile bebek;Öğretmen ile öğrencisi|Aynı kuşaktakiler yakın yıllarda doğmuştur.
    “Engin” sözcüğü hangisini anlatmak için en uygundur?|Okyanusu|Düğmeyi;Kaşığı;Kibriti|Engin, ucu görünmeyecek kadar geniş demektir.
    “Meydanda büyük bir coşku vardı.” Meydandaki insanlar nasıldır?|Sevinçli ve heyecanlı|Uykulu ve sessiz;Kırgın ve küs;Telaşlı ve biraz üzgün|Coşku, güçlü bir sevinç ve heyecandır.`),
  'tr3-t2-zit-anlam': [
    ...sec(`
      “Tören sessiz başladı, alkışlarla bitti.” Bu cümlede hangi iki sözcük zıt anlamlıdır?|başladı, bitti|sessiz, başladı;tören, alkışlarla;alkışlarla, bitti|Başlamak ile bitmek birbirinin karşıtıdır.
      “Eski bayrağı kaldırdık, … bayrağı astık.” Boşluğa “eski” sözcüğünün zıddı gelirse hangisi olur?|yeni|büyük;kırmızı;temiz|Eski ve yeni zıt anlamlıdır.
      “Önde çocuklar, … büyükler yürüdü.” Boşluğa “önde” sözcüğünün zıddı gelirse hangisi olur?|arkada|yanda;ortada;uzakta|Ön ve arka zıt anlamlıdır.
      Hangi cümlede zıt anlamlı iki sözcük birlikte kullanılmış?|Uzun yol bize kısa geldi.|Yürekli ve cesur biriydi.;Büyük, kocaman bir pankarttı.;Küçük, minik adımlar attı.|Uzun ve kısa birbirinin karşıtıdır.
      Hangi iki sözcük zıt anlamlı değildir?|önder, lider|yakın, uzak;kalabalık, tenha;sağ, sol|Önder ile lider aynı anlama gelir.
      “Bağımsız” olan, kararlarını kendi verir. Bu sözcüğün zıt anlamlısı hangisidir?|bağımlı|özgür;hür;güçlü|Bağımlı, başkasına bağlı olan demektir.
      Bilmece: Zıt anlamlım “yavaş”. Ben hangi sözcüğüm?|hızlı|ağır;sakin;durgun|Hızlı ile yavaş zıt anlamlıdır.|thinking
      Bilmece: Zıt anlamlım “inmek”. Ben hangi sözcüğüm?|çıkmak|düşmek;kaymak;oturmak|Merdivenden ineriz ya da merdivene çıkarız.|thinking
      “Töreni uzaktan izledik.” Bu cümlenin anlamını tersine çeviren hangisidir?|Töreni yakından izledik.|Töreni dikkatle izledik.;Töreni ayakta izledik.;Töreni akşam izledik.|Uzak sözcüğünün zıddı yakındır.`),
    ...dy('-“almak” sözcüğünün zıt anlamlısı “almamak” sözcüğüdür.|Zıt anlamlısı “vermek” sözcüğüdür. “Almamak” yalnızca işin yapılmadığını bildirir.'),
  ],
  'tr3-t2-mektup': [
    ...sec(`
      Ozan mektubunun en başına “Hoşça kal” yazdı. Yanlışı nedir?|Vedayı başa yazması|Mektubu elle yazması;Kısa cümle kurması;Arkadaşına yazması|Veda sözü mektubun sonunda yer alır.
      Bir mektubu kimin yazdığını anlamak için nereye bakarız?|En sondaki ada|İlk cümleye;Tarihe;Hitaba|Mektubu yazan kişinin adı sonda bulunur.
      Su, uzaktaki ninesine bayramı uzun uzun anlatmak istiyor. Ne yazabilir?|Mektup|Dilekçe;Alışveriş listesi;Yemek tarifi|Mektupla uzaktakilere duygu ve haberlerimizi iletiriz.
      Öğretmene yazılan mektupta hangi hitap uygundur?|Değerli Öğretmenim,|Hey, dostum,;Sayın Müşterimiz,;Sevgili Torunum,|Hitap, yazdığımız kişiye uygun ve saygılı olmalıdır.
      “Önce müzeyi gezdik, sonra marş söyledik.” gibi ayrıntılar mektubun neresindedir?|Gelişmesinde|Hitabında;İmzasında;Tarihinde|Gelişme bölümünde konu ayrıntılarıyla anlatılır.
      Hangi cümle bir mektubun sonuna uygundur?|Sağlıkla kal, yakında görüşelim.|Sana güzel tatilimi anlatacağım.;Merhaba, nasılsın?;Dün sabah yola çıktık.|Mektup iyi dilek ve veda ile biter.
      Zarfın üstüne neden alıcının adresi yazılır?|Mektup ona ulaşsın diye|Zarf güzel görünsün diye;Mektup kısa olsun diye;Pul düşmesin diye|Postacı mektubu adrese bakarak götürür.|package
      “Sevgili Ege, gezimiz çok güzeldi. Görüşmek üzere.” Bu mektupta hangisi unutulmuş?|Yazanın adı|Hitap;Alıcının adı;İyi dilek|Ege, mektubun kimden geldiğini anlayamaz.
      Mektubun telefonla konuşmaktan farkı hangisidir?|Saklanıp yeniden okunabilir|Yalnız çocuklar için yazılır;Duyguları anlatamaz;Hep aynı gün ulaşır|Yazılı olduğu için yıllar sonra bile okunabilir.`),
    ...dy(`
      +Mektupta haberlerimizin yanında duygularımızı da anlatabiliriz.|Mektup, özlem ve sevincimizi iletmenin güzel bir yoludur.
      -Mektup yalnızca bayramlarda yazılır.|İstediğimiz her zaman mektup yazabiliriz.`),
    ...sira(`
      Hediye için yazılan teşekkür mektubunu sırala.|Sevgili Halacığım, > Hediyen için yazıyorum. > Kitabı iki günde bitirdim. > Teşekkürler, sevgiyle kal.|Hitap, neden yazdığımız, ayrıntı, dilek sırası vardır.|gift
      Müze gezisini anlatan mektubu sırala.|Canım Kuzenim, > Sana müze gezimizi anlatacağım. > Orada eski paralar gördük. > Görüşmek üzere, Tan|Mektup hitapla başlar, veda ve adla biter.|classical`),
  ],
  'tr3-t2-sirala': [
    ...sira(`
      Bayrak töreninde yapılanları sırala.|Sınıflar bahçede sıraya girdi > Herkes saygı duruşuna geçti > İstiklâl Marşı söylendi > Sınıflara dönüldü|Marştan önce saygı duruşu yapılır.|trflag
      Şiir okuyan Alya’nın gününü sırala.|Okuyacağı şiiri seçti > Şiiri evde ezberledi > Sahneye çıkıp okudu > Alkışları duydu|Şiir önce seçilir, ezberlenir, sonra okunur.|microphone
      Anıtkabir gezisini sırala.|Otobüsle Ankara’ya vardık > Anıtkabir’in kapısından girdik > Saygı duruşunda bulunduk > Geziyi bitirip eve döndük|Gezi önce varışla başlar, dönüşle biter.|bus
      Süs bayrağı yapımını sırala.|Kâğıdı üçgen kestik > Üçgenleri ipe dizdik > İpi iki duvara gerdik > Süslerin altında poz verdik|Süs önce hazırlanır, sonra asılır.|scissors
      Halk oyunları ekibinin gösterisini sırala.|Perde arkasında giyindiler > Sahneye el ele çıktılar > Müzikle birlikte oynadılar > Selam verip ayrıldılar|Gösteri selamla biter.|drum
      Atatürk’ün yaşamındaki olayları sırala.|Selanik’te doğdu > Okula başladı > Samsun’a çıktı > Cumhuriyeti ilan etti|Samsun’a çıkışıyla Millî Mücadele başladı, sonra Cumhuriyet kuruldu.
      Millî bayramları yılbaşından başlayarak sırala.|23 Nisan > 19 Mayıs > 30 Ağustos > 29 Ekim|Nisan, mayıs, ağustos, ekim sırası.|calendar
      Bayram şarkısı öğrenen sınıfın yaptıklarını sırala.|Şarkının sözlerini yazdık > Sözleri parça parça söyledik > Hepsini birlikte söyledik > Törende yerimizi aldık|Önce öğrenilir, sonra sunulur.|music`),
    ...sec(`
      “Gösteriden önce prova yaptık.” Hangisi daha önce olmuştur?|Prova|Gösteri;Selam;İkisi aynı anda|Önce sözü provanın ilk olduğunu bildirir.
      “Bayrağı astık, sonra fotoğraf çektik, ardından eve döndük.” İkinci sırada ne yapıldı?|Fotoğraf çekildi|Bayrak asıldı;Eve dönüldü;Bayrak indirildi|Sonra sözü ikinci olayı gösterir.
      “Provaya başladık. … Artık sahneye hazırdık.” Araya hangisi gelir?|Günlerce çalıştık.|Perde kapandı.;Seyirciler dağıldı.;Kıyafetleri geri verdik.|Hazır olmak için çalışmak gerekir.
      Önce konuşmalar yapıldı, sonra şiirler okundu, en son halk oyunu vardı. Şiirlerden önce ne yapıldı?|Konuşmalar|Halk oyunu;Yarışma;Yemek|Şiirler konuşmalardan sonra okundu.
      “Fenerler söndü. Fenerler yakıldı. Alay yürüdü.” En başa hangi cümle yazılmalıdır?|Fenerler yakıldı.|Fenerler söndü.;Alay yürüdü.|Yakılmayan fener sönmez.
      Programda saat 10.00 açılış, 10.30 şiir, 11.00 gösteri yazıyor. Açılıştan hemen sonra ne var?|Şiir|Gösteri;Kapanış;Yemek|Saat 10.30, 10.00’dan sonraki ilk saattir.|clock
      Hangisi törenden sonra yapılır?|Sandalyeleri toplamak|Davetiye dağıtmak;Sahneyi kurmak;Şiir ezberlemek|Öbürleri hazırlık işleridir.
      Bayrağı direğe çekmeden önce ip bağlandı. Buna göre hangisi doğrudur?|İp, bayrak çekilirken hazırdı.|Bayrak ipten önce çekildi.;İp hiç kullanılmadı.;Bayrak bağlanmadan indirildi.|İpi bağlamak ilk iştir.`),
  ],
  'tr3-t2-cumle': [
    ...cumle(`
      Bayrağımızın rengi kırmızı ve beyazdır.
      Dedemin bayram anıları çok eğlenceliydi.
      Sınıfımız tören için şiir hazırladı.`),
    ...sec(`
      Hangisi anlamlı ve kurallı bir cümledir?|Öğrenciler bayrakları özenle astı.|Bayrakları öğrenciler özenle.;Astı özen bayrak öğrenciler.;Özenle öğrenciler bayrak.|Sözcükler doğru biçimde ve doğru sırada olmalıdır.
      “bayrak, balkon, asmak” sözcükleriyle hangi cümle kurulmuştur?|Bayrağı balkona astık.|Balkonda çay içtik.;Bayrağı elimize aldık.;Çamaşırı ipe astık.|Üç sözcük de yalnızca bu cümlededir.
      “… söylerken hepimiz ayağa kalktık.” Cümlenin başına hangisi gelir?|İstiklâl Marşı’nı|Akşam yemeğini;Resim defterini;Kırmızı gömleği|Marş söylenir ve ayakta söylenir.
      “Alkışlar bitince sahneden …” Cümleyi hangisi tamamlar?|indik.|pişirdik.;yazdık.;içtik.|Sahneye çıkılır, sahneden inilir.
      “Ressam güzel bir tablo söyledi.” Hangi sözcük değişmelidir?|söyledi|Ressam;güzel;tablo|Tablo söylenmez, yapılır.|palette
      “Bayram sabahı erkenden uyandım.” cümlesi hangi soruya cevap verir?|Ne zaman uyandın?|Neden uyudun?;Kimi uyandırdın?;Nerede uyudun?|Bayram sabahı sözü zamanı bildirir.
      “Törene katıldım. Çok heyecanlandım.” Bu iki cümle tek cümlede nasıl söylenir?|Törene katılınca çok heyecanlandım.|Törene katılmadan heyecanlandım.;Heyecanlanınca törene gitmedim.;Tören çok heyecan katıldı.|Anlam değişmeden iki olay birbirine bağlanmış.
      Hangi cümle bize daha çok bilgi verir?|Küçük kız bayrağıyla alana yürüdü.|Kız yürüdü.;Kız alana yürüdü.;Küçük kız alana yürüdü.|Kimin, neyle ve nereye yürüdüğünü öğreniyoruz.
      “Cesur insanlar zorluklar karşısında …” Cümleyi hangisi tamamlar?|yılmaz.|içilmez.;dikilmez.;okunmaz.|Yılmamak, vazgeçmemek demektir.
      Mina “Dün bayramı kutlayacağız.” dedi. Cümlenin doğrusu hangisidir?|Dün bayramı kutladık.|Yarın bayramı kutladık.;Dün bayram kutlayacak.;Dün bayrama kutlayacağız.|Dün geçmişi anlatır, iş de geçmişte olmalıdır.
      “Ninem bana cumhuriyetin değerini …” Boşluğa hangisi uymaz?|giydi.|anlattı.;öğretti.;açıkladı.|Değer giyilmez, anlatılır ya da öğretilir.
      Derste söz alan Tuna, hangi cümleyi kurarsa kolay anlaşılır?|Bence bayramlar bizi birleştirir.|Bayramlar biz bence birleşmek.;Birleştir bence biz bayram için.;Bizi bence bayramlar o yüzden.|Tamamlanmış ve sırası doğru cümle kolay anlaşılır.`),
  ],
  'tr3-t2-dogru-yanlis': sec(`
    23 Nisan’da hangi bayramı kutlarız?|Ulusal Egemenlik ve Çocuk Bayramı|Cumhuriyet Bayramı;Zafer Bayramı;Atatürk’ü Anma, Gençlik ve Spor Bayramı|Atatürk bu bayramı çocuklara armağan etmiştir.|balloon
    Hangi eşleştirme yanlıştır?|30 Ağustos, Çocuk Bayramı|29 Ekim, Cumhuriyet Bayramı;19 Mayıs, Gençlik ve Spor Bayramı|30 Ağustos, Zafer Bayramı’dır.|calendar
    Atatürk’ün ailesiyle ilgili hangi bilgi doğrudur?|Annesi Zübeyde Hanım’dır.|Annesi Makbule Hanım’dır.;Kardeşi Zübeyde Hanım’dır.;Babası Şemsi Efendi’dir.|Makbule kardeşi, Ali Rıza Bey babasıdır.
    Derya “Atatürk Ankara’da doğdu.” dedi. Doğrusu hangisidir?|Atatürk Selanik’te doğdu.|Atatürk İzmir’de doğdu.;Atatürk Samsun’da doğdu.;Atatürk Erzurum’da doğdu.|Atatürk’ün doğduğu şehir Selanik’tir.
    Atatürk’e “Kemal” adını kim vermiştir?|Matematik öğretmeni|Babası;Mahalle komşusu;Müzik öğretmeni|Öğretmeni ona bu adı okulda vermiştir.|teacher
    Halide Edip, Millî Mücadele’de halka en çok neyle güç vermiştir?|Sözleri ve yazılarıyla|Resim ve heykelleriyle;Yemek ve tatlılarıyla;Oyun ve bilmeceleriyle|Halide Edip bir yazardır, konuşmalarıyla da halkı cesaretlendirmiştir.
    Hangi davranış törende yanlıştır?|Saygı duruşunda konuşmak|Marşı yüksek sesle söylemek;Şiir okuyanı dinlemek;Sırada düzgün durmak|Saygı duruşunda sessiz ve hareketsiz dururuz.
    Bayrağımızı yerde gören biri ne yapmalıdır?|Saygıyla yerden kaldırmalı|Üstünden atlayıp geçmeli;Rüzgâr alsın diye beklemeli;Görmemiş gibi yürümeli|Bayrağımıza saygı gösteririz.
    Millî bayramların ortak özelliği hangisidir?|Milletçe birlikte kutlanması|Hepsinin yazın olması;Yalnız çocukların katılması;Aynı ay içinde olması|Bu günler bütün milletin ortak sevincidir.
    Cumhuriyetle ilgili hangisi yanlıştır?|Kararları tek bir kişi verir.|Yöneticileri millet seçer.;Seçimlerde oy kullanılır.;29 Ekim’de ilan edilmiştir.|Cumhuriyette millet, seçtikleri aracılığıyla kendini yönetir.
    Hangisi günlük yaşamda cesaret örneğidir?|Hatasını herkesin önünde kabul etmek|Kırmızı ışıkta karşıya geçmek;Yüksek duvardan aşağı atlamak;Arkadaşının eşyasını gizlice saklamak|Cesaret, tehlikeye atılmak değil doğru olanı yapabilmektir.
    “Küçük Ülkü, kahverengi ayakkabıları siyaha boyadı. Atatürk ona hiç kızmadı.” Buna göre hangisi doğrudur?|Atatürk çocuklara sabırlıydı.|Atatürk ayakkabı boyacısıydı.;Ülkü boya yapmayı sevmezdi.;Ülkü siyah ayakkabı giymezdi.|Atatürk’ün kızmaması, çocuklara sabırlı ve anlayışlı olduğunu gösterir.`),
  'tr3-t2-hangi-isaret': [
    ...sec(`
      “Törene kimler katıldı.” Bu cümlede hangi düzeltme yapılmalıdır?|Noktanın yerine soru işareti gelmeli|Noktadan önce bir virgül daha gelmeli;Sona bir nokta daha gelmeli;Sondaki nokta silinmeli|Kimler sözüyle soru sorulmuş.
      Hangisi coşku bildirir ve ünlemle biter?|Bayramımız kutlu olsun|Törene ne zaman gidiyoruz;Tören iki saat sürdü;Bayrak töreni nerede|Kutlama sözleri coşku taşır.|party
      “Kırmızı( ) beyaz ve sarı balonlar astık( )” Ayraçlara sırayla hangileri gelir?|Virgül, nokta|Nokta, virgül;Soru işareti, nokta;Ünlem, virgül|Sıralanan renkler virgülle ayrılır, cümle noktayla biter.
      Hangi cümlenin sonuna soru işareti konmaz?|Marşı hep birlikte söyledik|Marşı kim söyledi;Marş kaç dakika sürdü;Marşı nerede söylediniz|Bu cümle bir şey sormaz, bildirir.
      “Törende 3( ) sınıflar şiir okudu.” Ayraca hangi işaret gelir?|Nokta|Virgül;Soru işareti;Ünlem işareti|Üçüncü demek için sayıdan sonra nokta konur: 3. sınıflar.
      “Öğretmenim bayrağı ben taşıyabilir miyim?” Virgül hangi sözcükten sonra gelmelidir?|Öğretmenim|bayrağı;ben;taşıyabilir|Seslendiğimiz kişiden sonra virgül konur.
      “Ey güzel vatanım” seslenişinin sonuna hangi işaret yakışır?|Ünlem işareti|Soru işareti;Virgül ve nokta;Kesme işareti|Coşkulu seslenişlerden sonra ünlem konur.
      Sonunda soru işareti olan cümleyi nasıl okuruz?|Soru sorar gibi|Şarkı söyler gibi;Fısıldar gibi;Ağlar gibi|İşaretler, sesimizi nasıl kullanacağımızı gösterir.`),
    ...dy('-Her cümlenin sonuna hem nokta hem ünlem konur.|Cümlenin anlamına göre tek bir uygun işaret seçeriz.'),
  ],
  'tr3-t2-dogru-yazim': [
    ...sec(`
      Bayramın adı hangisinde doğru yazılmış?|Zafer Bayramı|zafer bayramı;Zafer bayramı;zafer Bayramı|Bayram adlarının her sözcüğü büyük harfle başlar.
      “mustafa kemal atatürk selanik’te doğdu.” Kaç sözcük büyük harfle başlamalıdır?|Dört|Bir;İki;Üç|Kişinin üç adı ve şehrin adı büyük harfle başlar.
      “Bugün 29 ekim, her yer bayrak dolu.” Hangi sözcük düzeltilmelidir?|ekim|Bugün;bayrak;dolu|Belirli bir tarihte ay adı büyük harfle başlar: 29 Ekim.
      “Anıtkabir’i gezdik. çok duygulandık.” Hangi sözcük düzeltilmelidir?|çok|gezdik;duygulandık;Anıtkabir’i|Noktadan sonra yeni cümle büyük harfle başlar.
      Millî Mücadele kahramanımızın adı hangisinde doğru yazılmış?|Nene Hatun|nene hatun;Nene hatun;nene Hatun|Kişi adları büyük harfle başlar.
      “Marşımızı coşkuyla söyledik?” Hangi düzeltme gerekir?|Soru işareti nokta olmalı|“Marşımızı” küçük yazılmalı;Sona virgül konmalı;“coşkuyla” büyük yazılmalı|Cümle soru sormuyor, bildiriyor.
      Hangi cümlede yazım yanlışı vardır?|Gezimiz samsun’da başladı.|Gezimiz Ankara’da bitti.;Kars’ta çok üşüdük.;Çanakkale’yi gezdik.|Samsun bir şehirdir, büyük harfle başlar.
      Millî marşımızın adı hangisinde doğru yazılmış?|İstiklâl Marşı|İstiklâl marşı;istiklâl Marşı;istiklâl marşı|Marşın adındaki iki sözcük de büyük harfle başlar.
      “Dün okulda Tören yapıldı.” Burada “Tören” neden küçük harfle yazılmalıdır?|Özel isim olmadığı için|Çok uzun olduğu için;Cümlenin başında olduğu için;Bayramla ilgili olduğu için|Tören sözcüğü tek bir törenin adı değildir.
      “Bora ve ece bayrakları taşıdı.” Yazımı düzelten Can ne yapmalıdır?|“ece” adını büyük başlatmalı|“bayrakları” büyük başlatmalı;“Bora” adını küçük yazmalı;Noktayı soru işareti yapmalı|İki kişi adı da büyük harfle başlar.
      Panoya asılacak hangi yazı doğrudur?|Cumhuriyetimiz kutlu olsun!|cumhuriyetimiz kutlu olsun!;Cumhuriyetimiz kutlu olsun?;Cumhuriyetimiz Kutlu olsun.|Büyük harfle başlar, coşkulu olduğu için ünlemle biter.`),
    ...dy('+“Cumhuriyet Bayramı” yazarken iki sözcük de büyük harfle başlar.|Bayram adları özel isimdir.'),
  ],
  'tr3-t2-kisaltma-ek': [
    ...sec(`
      “TDK’ya” yazarken eki belirlemek için hangi harfin okunuşuna bakarız?|Son harfin|İlk harfin;Ortadaki harfin;Bütün harflerin|Son harf “ka” diye okunur, ek de -ya olur.
      “kg” kısaltmasına ek getirirken neyi düşünürüz?|“kilogram” sözcüğünün okunuşunu|“kg” harflerinin yan yana sesini;Yalnızca k harfinin okunuşunu;Yalnızca g harfinin okunuşunu|Küçük harfli kısaltmalarda sözcüğün okunuşuna bakılır.
      Türkiye Büyük Millet Meclisini gezen sınıf ne yazmalıdır?|TBMM’ye gittik.|TBMM’ya gittik.;TBMMye gittik.;TBMM-ye gittik.|Son harf “me” diye okunur: TBMM’ye.
      Ek alan kısaltmalardan hangisi yanlış yazılmıştır?|PTT’dan|TRT’den;TDK’da;MEB’in|Son harf “te” diye okunur, doğrusu PTT’den.
      “Bir l’lik şişe” nasıl okunur?|Bir litrelik şişe|Bir liralık şişe;Bir lelik şişe;Bir lirelik şişe|Küçük l, litrenin kısaltmasıdır.
      THY hangi kuruluşun kısaltmasıdır?|Türk Hava Yolları|Türkiye Haber Yayını;Türk Hızlı Yolculuk;Tüm Hava Yolcuları|Her sözcüğün ilk harfi alınmış.|airplane
      Kuruluş adlarının kısaltması nasıl yapılır?|Sözcüklerin ilk harfleri büyük yazılır|Sözcüklerin son harfleri yan yana yazılır;Yalnızca ilk sözcük yazılır;Bütün harfler küçük yazılır|Türk Dil Kurumu, TDK olur.
      “İpin 5 cm’si kesildi.” Bu cümlede “cm’si” nasıl okunur?|santimetresi|cemesi;santimi;metresi|Kısaltma, sözcüğün tamamı gibi okunur.|ruler
      “2 m’lik kurdele” nasıl bir kurdeledir?|İki metre uzunluğunda olan|İki kilogram ağırlığında olan;İki lira değerinde olan;İki dakikada kesilen|m, metrenin kısaltmasıdır.
      “MEB’in” yazan Asya, eki kısaltmadan hangi işaretle ayırmıştır?|Kesme işaretiyle|Virgülle;Noktayla;Kısa çizgiyle|Kısaltmalara gelen ekler kesme işaretiyle ayrılır.`),
    ...dy('-Kilogramın kısaltması büyük harflerle “KG” biçiminde yazılır.|Kilogramın uluslararası kısaltması küçük harflerle “kg” olur.'),
  ],
  'tr3-t2-kesme-yazim': [
    ...kesme(`
      |Şerife Bacı|nın|adını saygıyla anıyoruz.
      Geçen yaz|Çanakkale|yi|gezdik.
      |Zübeyde Hanım|ın|oğlu Mustafa çok çalışkandı.
      Öğrenciler|Anıtkabir|de|saygı duruşunda bulundu.`),
    ...sec(`
      Kahramanın adına gelen ek hangisinde doğru ayrılmıştır?|Gördesli Makbule’nin|Gördesli’ Makbulenin;gördesli Makbule’nin;Gördesli Makbulenin|Ek, adın en sonundan kesmeyle ayrılır.
      “Samsundan Ankaraya trenle gittik.” Kaç sözcükte kesme işareti eksiktir?|İki|Bir;Üç;Eksik yoktur|Doğrusu: Samsun’dan Ankara’ya.|train
      “Atatürk’ün evi” kesmeli, “dedemin evi” kesmesiz yazılır. Bunun nedeni nedir?|Atatürk’ün özel isim olması|Dedemin daha kısa olması;Evin büyük olması;Atatürk’ün cümle başında olması|Yalnızca özel isimlere gelen ekler ayrılır.
      Hangi sözcüğe kesme işareti gerekmez?|kahramanın|Anadolunun;Manisadan;Erzuruma|Kahraman özel isim değildir. Öbürleri yer adıdır.
      “Töreni 23 Nisan… yapacağız.” Noktaların yerine hangisi gelir?|’da|da;-da;,da|Tarihlere gelen ekler de kesmeyle ayrılır: 23 Nisan’da.
      “Ülkü’nün kalemi” sözünde kesmeden sonraki ek neyi bildirir?|Kalemin kime ait olduğunu|Kalemin ne renk olduğunu;Ülkü’nün kaç yaşında olduğunu;Kalemin nerede satıldığını|Kalem Ülkü’ye aittir.
      “Bayrak … kaldı.” Bayrak Ege adlı öğrencideyse boşluğa hangisi gelir?|Ege’de|Egede;ege’de;Ege-de|Kişi adına gelen ek kesmeyle ayrılır.
      Hangi cümlede bütün ekler doğru yazılmıştır?|Ela’nın dedesi Van’da yaşıyor.|Elanın dedesi Van’da yaşıyor.;Ela’nın dede’si Van’da yaşıyor.;Ela’nın dedesi Vanda yaşıyor.|Ela ve Van özel isimdir, dede değildir.
      “Fatma Seher’in cesareti” sözünde kesmeden önce ne yazılmıştır?|Kişinin adı|Kişinin yaşı;Kişinin mesleği;Kişinin şehri|Ad önce tam yazılır, sonra ek ayrılır.`),
    ...dy('-“Vatanımızın” sözcüğü kesme işaretiyle yazılmalıdır.|Vatan özel isim değildir, eki ayrılmaz.'),
  ],
  'tr3-t2-dinle-kose': [
    ...dinle('Perde Arkası|theater|Perde açılmadan önce Çınar elindeki kâğıdı durmadan katlayıp açıyordu. Sesi kısık çıkıyordu. Yaren ona bir bardak su uzattı ve omzuna dokundu. Salon doluydu, ön sırada kırmızı beyaz atkılı çocuklar oturuyordu. Çınar sahneye çıktı. İlk dizede duraksadı, sonra şiirini sonuna kadar okudu. Bütün salon ayağa kalktı. Perde kapanınca Çınar, Yaren’e sarıldı.', `
      Çınar’ın kâğıdı durmadan katlayıp açması neyi gösterir?|Heyecanlandığını|Uykusunun geldiğini;Kâğıdı beğenmediğini;Karnının acıktığını|Heyecanlanan insan elindekiyle oynayabilir.
      Çınar sahnede ne yaptı?|Şiir okudu|Şarkı söyledi;Resim yaptı;Halay çekti|Dizelerden söz edildiği için şiir okuduğunu anlarız.
      Bütün salonun ayağa kalkmasından ne anlarız?|Şiirin çok beğenildiğini|Koltukların ıslak olduğunu;Işıkların söndüğünü;Yağmurun başladığını|Beğenilen gösteri ayakta alkışlanır.
      Çınar, Yaren’e neden sarılmış olabilir?|Ona destek olduğu için|Kâğıdını yırttığı için;Ön sırada oturduğu için;Şiiri o yazdığı için|Yaren su uzatmış, omzuna dokunarak güç vermişti.`),
    ...sec(`
      “Koridorda boya kokusu vardı, kimse duvara yaklaşmıyordu.” Bundan ne anlarız?|Duvarın yeni boyandığını|Koridorun çok uzun olduğunu;Duvarın yıkıldığını;Derslerin bittiğini|Taze boya kokar ve dokununca bulaşır.
      “Zil çaldı, bahçedekiler koşarak sıraya girdi.” Bundan ne anlarız?|Dersin başlayacağını|Okulun tatil olduğunu;Yağmur yağdığını;Topun kaybolduğunu|Ders zili çalınca öğrenciler sıraya girer.|bell
      “Ülkü, ayakkabının her yerini tek tek, dikkatle boyadı.” Ülkü nasıl bir çocuktur?|Özenli|Aceleci;Unutkan;Kıskanç|Dikkatli çalışması özenli olduğunu gösterir.
      “Dedem marşı duyunca radyonun sesini açtı ve gülümsedi.” Dedemle ilgili ne söyleyebiliriz?|Marşı sevdiğini|Marşı hiç duymadığını;Radyoyu kapattığını;Sesten rahatsız olduğunu|Sevdiğimiz müziği daha iyi duymak isteriz.|radio
      Hangi ipucu bir okulda bayram hazırlığı olduğunu düşündürür?|Kapıya asılan bayraklar|Kapalı bahçe kapısı;Boş çöp kutusu;Tahtadaki toplama işlemi|Bayraklar bayram için asılır.
      Metinde söylenmeyen bir şeyi nasıl anlayabiliriz?|İpuçlarını birleştirerek|Metni ters okuyarak;Yalnız başlığı okuyarak;Sayfaları sayarak|İpuçlarından sonuç çıkarmaya çıkarım denir.
      “Beril atkısını çıkardı, alnını sildi.” Beril için hangisi doğru olabilir?|Sıcaklamıştır|Üşümüştür;Atkısını yitirmiştir;Yeni uyanmıştır|Terleyen kişi üstündekini çıkarır.
      “Can, kitabı elinden bırakmadan bir günde bitirdi.” Can kitabı nasıl bulmuştur?|Çok ilgi çekici|Çok sıkıcı;Çok zor;Çok gereksiz|İlgimizi çeken kitabı bırakmak istemeyiz.`),
    ...dy(`
      +Konuşanın ses tonundan duygusunu sezebiliriz.|Neşeli ve üzgün sesler birbirinden farklıdır.
      -Metinde açıkça yazılmayan hiçbir şeyi anlayamayız.|İpuçlarından çıkarım yapabiliriz.`),
  ],
  'tr3-t2-jest-mimik': [
    ...sec(`
      “Hayır, istemiyorum.” derken hangi hareket sözümüze uyar?|Başımızı iki yana sallamak|Başımızı yukarı aşağı sallamak;Elimizi alkışa kaldırmak;Kollarımızı kucaklar gibi açmak|Başı iki yana sallamak “hayır” anlamına gelir.
      Kaşlarını kaldırmak hangisine örnektir?|Mimik|Tekerleme;Jest;Ses tonu|Yüzümüzle yaptığımız anlatıma mimik denir.
      Arkadaşına eliyle “gel” yapmak hangisine örnektir?|Jest|Mimik;Fısıltı;Ses tonu|El ve kol hareketleriyle yapılan anlatım jesttir.|wave
      Kuzey konuşurken hep yere bakıyor. Ona ne önerirsin?|Dinleyenlere de bakmasını|Daha hızlı konuşmasını;Arkasını dönmesini;Gözlerini kapatmasını|Göz teması, dinleyenlerin ilgisini artırır.|eyes
      Bir arkadaşın gülerek “Çok üzgünüm.” diyor. Bu sözü nasıl karşılarsın?|Ciddi olduğuna inanmam zor olur|Çok uzun süre ağladığını düşünürüm;Bağırdığını düşünürüm;Uyuduğunu düşünürüm|Yüz ifadesi ile söz birbirine uymalıdır.
      Sınıfta parmak kaldırmak ne anlatır?|Söz istediğimizi|Üşüdüğümüzü;Kızdığımızı;Eve gittiğimizi|Konuşmadan söz istemenin yolu budur.|raisedhand
      Seni dinlerken ara sıra başını sallayan biri ne anlatmak ister?|Seni takip ettiğini|Seni hiç duymadığını;Yemek istediğini;Yolu bilmediğini|Bu hareket “Dinliyorum, anlıyorum.” demektir.
      “Kitabım nerede?” sorusuna omuz silken arkadaşın ne demek istiyor?|Bilmiyorum|Hemen getiriyorum;Çok sevindim;Sessiz ol|Omuz silkmek çoğunlukla bilmediğimizi anlatır.
      “Rüzgâr ağaçları eğiyordu.” cümlesini hangi hareket canlandırır?|Kolları yana doğru sallamak|Elleri cebe koymak;Gözleri kapatıp uyur gibi yapmak;Parmakla saymak|Hareket, anlatılan olaya benzemelidir.
      Törende konuşan bir öğrenci nasıl durmalıdır?|Dik ve kendine güvenerek|Duvara yaslanıp esneyerek;Sırtını dinleyene dönerek;Ayağını yere vurarak|Güven veren duruş, sözlerimizi etkili yapar.`),
    ...dy(`
      +Konuşmadan da bir şeyler anlatabiliriz.|Beden dilimizle kurduğumuz iletişime sözsüz iletişim denir.
      -Şiir okurken yüz ifademiz hiç değişmemelidir.|Yüzümüz, şiirin duygusunu yansıtmalıdır.`),
  ],
  'tr3-t2-imza': [
    ...sec(`
      Umut Aksoy imzasını “U. Aksoy” diye atıyor. İmzasında ne kullanmış?|Adının ilk harfini ve soyadını|Adının tamamını ve doğum yılını;Yalnızca okulunun adını;Soyadının son harfini|U. harfi Umut adının kısaltmasıdır.
      Hangi yazının altına imza atılır?|Dilekçenin|Alışveriş listesinin;Bilmecenin;Ders programının|Dilekçe bir kuruma verilir, yazan kişi imzalar.
      Bir tablonun köşesindeki imza neyi anlatır?|Tabloyu kimin yaptığını|Tablonun kaç renk olduğunu;Tablonun nereye asılacağını;Tablonun ne kadar ağır olduğunu|Ressamlar eserlerini imzalar.|paint
      Kerem, yorgun arkadaşının yerine imza atmak istiyor. Ona ne dersin?|Herkes kendi imzasını atmalı.|Benimkini de sen at.;Hızlı at, kimse görmesin.;İkinizin adını da yaz.|İmza kişiye özeldir, başkası atamaz.
      Mektuptaki imzanın hemen altında ne bulunur?|Ad ve soyad|Tarih;Hitap;Başlık|Böylece mektubu kimin yazdığı kolayca okunur.
      Umay her gün başka bir imza atıyor. Bunun sonucu ne olabilir?|İmzasını tanımak zorlaşır|Yazısı daha okunaklı olur;Adı ve soyadı değişir;Kâğıtları daha çabuk biter|İmza hep aynı olursa kime ait olduğu bilinir.
      Bir kâğıdı imzalamadan önce ne yapmalıyız?|Okuyup anlamalıyız|Katlayıp saklamalıyız;Arkasını boyamalıyız;Hemen imzalamalıyız|Ne yazdığını bilmediğimiz kâğıdı imzalamayız.
      “İmza” sözcüğü hangi cümlede doğru kullanılmış?|Yazar, kitabımı imzaladı.|Çorbaya biraz imza ekledik.;İmza bugün çok üşüdü.;İmzayı ağaca tırmandırdık.|İmza yazılan, atılan bir işarettir.
      Adı Ada, soyadı Güneş olan birinin imzası hangisi olamaz?|E. Yıldız|A. Güneş;Ada G.;Ada Güneş|İmza, kişinin kendi adından ya da soyadından oluşur.
      Batu dilekçesine adını yazdı ama imzasını unuttu. Hangi bilgi eksik kalır?|Yazıyı onayladığı|Yazının konusu;Hangi gün yazıldığı;Hangi kuruma yazıldığı|İmza, “Bu yazıyı ben yazdım ve onaylıyorum.” demektir.`),
    ...sira(`
      Kendi imzanı oluşturma adımlarını sırala.|Adını ve soyadını yaz > Kullanacağın harfleri seç > Birkaç deneme yap > Beğendiğini hep kullan|Denedikten sonra birini seçer, onu hep kullanırız.|pencil
      Bir mektubun son bölümünü sırala.|Güzel dileğini yaz > İmzanı at > Altına adını ve soyadını yaz|Dilekten sonra imza, altına da ad ve soyad gelir.|memo`),
    ...dy(`
      +Kâğıda attığımız imza kendi el yazımızla olur.|İmza elle atılır, bu yüzden kişiye özeldir.
      -En uzun imza, en doğru imzadır.|İmza kısa da olabilir. Önemli olan sana ait olması ve hep aynı kalmasıdır.`),
  ],
  'tr3-t2-davetiye': [
    ...sira(`
      Fidan dikme gününün davetiyesini sırala.|Değerli Komşularımız, > Pazar 11.00’de fidan dikeceğiz. > Hepinizi parkımıza bekleriz. > Çınar Parkı Gönüllüleri|Hitap, etkinlik, davet sözü ve davet edenin adı sırayla yazılır.|seedling
      Tiyatro gösterisinin davetiyesini sırala.|Sevgili Öğretmenim, > Salı 13.00’te oyunumuz var. > Sizi ön sırada görmek isteriz. > 3-B sınıfı öğrencileri|Davetiye hitapla başlar, davet edenin adıyla biter.|theater`),
    ...sec(`
      “Sevgili Nil, doğum günüme gel. Saat 14.00. Kerem” Bu davetiyede ne eksiktir?|Gün ve yer|Davet edilenin adı;Davet edenin adı;Etkinliğin ne olduğu|Nil hangi gün nereye gideceğini bilemez.|cake
      “Cuma, saat 10.00, okul bahçesi. Kitap şenliğimize bekleriz.” Şenlik nerede yapılacak?|Okul bahçesinde|Kütüphanede;Spor salonunda;Parkta|Yer bilgisi davetiyede yazılıdır.
      Davetiyeyi ne zaman vermek uygundur?|Etkinlikten birkaç gün önce|Etkinlik bittikten sonra;Etkinlik başlarken;Etkinlikten bir yıl önce|Davetliler hazırlanmak için zaman bulmalıdır.
      Davete gidemeyecek biri ne yapmalıdır?|Nazikçe haber vermelidir|Davetiyeyi yırtmalıdır;Hiçbir şey söylememelidir;Başkasını göndermelidir|Haber vermek davet edene saygıdır.
      Yeri yazılmayan bir davetiye neye yol açar?|Davetliler yeri bulamaz|Davetliler çok erken gelir;Etkinlik daha uzun sürer;Davetiye daha güzel görünür|Yer bilgisi olmadan etkinliğe ulaşılamaz.
      Veliler için yazılan davetiyeye hangi söz uygun değildir?|Gelmezseniz küserim, ona göre.|Törenimize davetlisiniz.;Gelişiniz bizi sevindirir.;Sizleri aramızda görmek isteriz.|Davet sözü nazik olmalıdır.
      Hangisi için davetiye hazırlanır?|Yıl sonu gösterisi için|Kaybolan bir kalem için;Kirli tabaklar için;Ev ödevi için|Davetiye insanları bir etkinliğe çağırır.
      Davetiyenin “Tarih” bölümüne hangisi yazılır?|25 Mayıs|Saat 10.00;Okul bahçesi;3-B sınıfı|Tarih, günü ve ayı bildirir.|calendar
      Resim sergisi davetiyesini hangi çizimle süslemek uygundur?|Boya paletiyle|Diş fırçasıyla;Futbol topuyla;Çorba kâsesiyle|Süs, etkinliğin konusuna uygun olmalıdır.
      Gösteri saat 14.00’te başlayacak ama davetiyede 14.30 yazıyor. Ne olabilir?|Davetliler başını kaçırabilir|Davetliler çok erken gelebilir;Gösteri başka güne kalabilir;Salonun yeri değişebilir|Davetiyedeki bilgiler doğru olmalıdır.|clock`),
    ...dy(`
      +Davetiyedeki bilgiler kısa ve açık olmalıdır.|Davetli, gerekli bilgiyi hemen görebilmelidir.
      -Davetiyeye son okuduğumuz kitabın özeti yazılır.|Davetiyede etkinliğin ne, nerede ve ne zaman olduğu yazılır.`),
  ],
  'tr3-t2-es-anlam': [
    ...sec(`
      “Dedem bize eski bir öykü anlattı.” Bu cümlede “öykü” yerine hangisi yazılırsa anlam değişmez?|hikâye|şarkı;bilmece;mektup|Öykü ile hikâye eş anlamlıdır.
      Hangi ikili eş anlamlıdır?|yürek – kalp|yürek – kan;büyük – küçük;okul – öğrenci|Yürek ve kalp aynı anlama gelir.
      Hangi ikili eş anlamlı değildir?|zafer – yenilgi|lisan – dil;ihtiyar – yaşlı;armağan – hediye|Zafer ile yenilgi zıt anlamlıdır.
      “Ninem çok bilge, ihtiyar bir kadındı.” Bu cümlede “yaşlı” ile eş anlamlı sözcük hangisi?|ihtiyar|bilge;kadın;çok|İhtiyar ve yaşlı aynı anlama gelir.
      Eş anlamlı iki sözcük için hangisi doğrudur?|Yazılışları farklı, anlamları aynıdır.|Yazılışları aynı, anlamları farklıdır.;Anlamları birbirinin tersidir.;İkisi de aynı harfle başlar.|Kalp ile yürek gibi: yazılış farklı, anlam aynı.
      “Mert yabancı bir dil öğreniyor.” Cümle hangi sözcükle aynı anlamda kalır?|lisan|kitap;oyun;ders|Dil sözcüğü burada konuşulan dili anlatır, eş anlamlısı lisandır.
      “Atatürk’ün hatıraları” sözünde “hatıra” ne demektir?|anı|resim;söz;ödül|Hatıra ve anı eş anlamlıdır.
      Hangi cümlede eş anlamlı iki sözcük birlikte kullanılmış?|Konuk da misafir de baş tacıdır.|İnce de kalın da işe yarar.;Annem de babam da güldü.;Kedi de köpek de uyudu.|Konuk ile misafir aynı anlama gelir.
      Bir metinde “önemli” sözcüğünü tekrar etmek istemiyorsun. Yerine hangisini yazarsın?|mühim|kolay;uzun;yeni|Mühim, önemli sözcüğünün eş anlamlısıdır.`),
    ...dy(`
      +“Al bayrak” sözünde “al” yerine “kırmızı” denebilir.|Al sözcüğü burada kırmızı renk anlamındadır.
      -“Cesur” ile “korkak” eş anlamlı sözcüklerdir.|Cesur ile korkak zıt anlamlıdır.`),
  ],
  'tr3-t2-kavram': [
    ...sec(`
      “Ayşe Nine, evindeki son ekmeği cepheye giden askerlere verdi.” Bu davranış hangi kavramı anlatır?|Fedakârlık|Merak;Şans;Acelecilik|Kendi ihtiyacından başkası için vazgeçmek fedakârlıktır.
      Hangisi vatansever birinin davranışıdır?|Yurdunun ormanlarını korumak|Çöpünü yere bırakmak;Yalnız kendini düşünmek;Müzedeki eserlere zarar vermek|Yurdunu seven kişi onun doğasını da korur.
      “Yöneticilerimizi seçimle biz seçeriz.” Bu cümle hangi yönetim biçimini anlatır?|Cumhuriyet|Padişahlık;Krallık;Beylik|Cumhuriyette millet kendini yönetecek kişileri seçer.
      Yurdunu korurken yaralanan ya da savaştan sağ dönen kişiye ne denir?|Gazi|Mucit;Çırak;Yolcu|Gazilere saygı duyar, onları minnetle anarız.
      “Halk, bir araya gelip ülkesi için aynı kararı verdi.” Bu cümle hangi kavramla ilgilidir?|Millî irade|Millî park;Millî takım;Millî giysi|Milletin ortak kararına millî irade denir.
      Yurdunu düşmandan korurken hayatını kaybeden kişiye ne denir?|Şehit|Konuk;Başkan;Kâşif|Şehitlerimizi saygıyla anarız.
      Hangi cümlede “cesaret” doğru kullanılmış?|Cesaretini toplayıp sahneye çıktı.|Cesaretini çantasına koydu.;Cesaretini içip doydu.;Cesaretini boyayıp astı.|Cesaret, korkmadan girişme gücüdür.
      Hangisi millî bayramlarımızdan biridir?|Cumhuriyet Bayramı|Yılbaşı;Doğum günü;Karne günü|Cumhuriyet Bayramı’nı 29 Ekim’de kutlarız.
      Kurtuluş Savaşı yıllarında milletimizin birlikte verdiği mücadeleye ne denir?|Millî Mücadele|Bilgi yarışması;Bayrak yarışı;Halk oyunu|Millî Mücadele, yurdumuzu kurtarmak için verildi.`),
    ...dy(`
      +Kahraman, zor bir anda başkaları için cesaretle davranan kişidir.|Kahramanlar yiğit ve cesurdur.
      -Fedakâr insan, her zaman önce kendini düşünür.|Fedakâr insan başkaları için kendi isteğinden vazgeçer.
      +Vatanseverlik, yurdunu sevmek ve ona sahip çıkmaktır.|Vatansever kişi yurdunu korur.`),
  ],
  'tr3-t2-kitap-turu': [
    ...sec(`
      Uras, uzunlukları ölçmeyi ve problem çözmeyi öğrenmek istiyor. Hangi kitabı seçmeli?|Matematik kitabı|Şiir kitabı;Masal kitabı;Yemek kitabı|Ölçme ve problem çözme matematiğin konusudur.
      “Selçuklular bu köprüyü yüzyıllar önce yaptı.” Bu cümle hangi kitaptan olabilir?|Tarih kitabı|Matematik kitabı;Dil kitabı;Bilmece kitabı|Geçmişte olanları tarih kitapları anlatır.
      “Mıknatısı çivilere yaklaştır ve ne olduğunu gözle.” Bu cümle hangi kitapta yer alır?|Bilim kitabı|Şiir kitabı;Tarih kitabı;Masal kitabı|Deneyler bilim kitaplarında bulunur.
      “Bir varmış bir yokmuş” sözüyle başlayan kitap hangisidir?|Masal kitabı|Bilim kitabı;Atlas;Sözlük|Masallar bu tekerlemeyle başlar.
      Bilmediğin bir sözcüğün anlamına hangi kitaptan bakarsın?|Sözlük|Şiir kitabı;Roman;Masal kitabı|Sözlükte sözcükler alfabetik sırayla ve anlamlarıyla yer alır.
      Bir kitabın türünü en iyi nasıl anlarız?|Kapağına ve içindekilere bakarak|Ağırlığını tartarak;Sayfasını koklayarak;Rengini sayarak|Başlık, kapak resmi ve içindekiler bölümü ipucu verir.
      “Kar yağar ince ince / Sevinirim görünce” dizeleri hangi kitaptan alınmıştır?|Şiir kitabı|Matematik kitabı;Sözlük;Bilim kitabı|Dizeler ve uyaklı sözler şiirde bulunur.
      Lina, ünlü ressamların tablolarını merak ediyor. Hangi rafa bakmalı?|Sanat kitapları|Matematik kitapları;Dil kitapları;Yemek kitapları|Resim ve müzik, sanat kitaplarında anlatılır.
      “Hello” sözcüğünün “merhaba” demek olduğunu hangi kitaptan öğreniriz?|Yabancı dil kitabı|Tarih kitabı;Şiir kitabı;Masal kitabı|Başka dilleri dil kitapları öğretir.`),
    ...dy(`
      +Atatürk; tarih, matematik ve şiir gibi farklı türlerde kitaplar okumuştur.|Atatürk okumayı çok sever, farklı konuları merak ederdi.
      -Tarih kitapları gelecekte olacakları anlatır.|Tarih kitapları geçmişte yaşananları anlatır.
      -Kütüphanede bütün kitaplar türüne bakılmadan karışık dizilir.|Kitaplar türlerine göre dizilir, böylece aradığımızı kolay buluruz.`),
  ],
  'tr3-t2-mektup-bolum': [
    ...sec(`
      Mektuba hangi bölümle başlarız?|Hitap|Sonuç;İmza;Gelişme|Önce mektubu kime yazdığımızı belirten hitabı yazarız.
      Mektubun tarihi nereye yazılır?|Sağ üst köşeye|Sol alt köşeye;Zarfın içine;Mektubun ortasına|Tarih, kâğıdın sağ üst köşesinde yer alır.
      Defne mektubunu bitirdi ama kimden geldiği anlaşılmıyor. Neyi unuttu?|Adını ve imzasını|Hitap sözünü;Selam sözünü;Pulun rengini|Mektubun sağ altına ad, soyad ve imza konur.
      Giriş bölümünde ne anlatılır?|Mektubun neden yazıldığı|Mektubun kaç lira olduğu;Postacının adı;Zarfın büyüklüğü|Girişte yazma nedenimizi kısaca söyleriz.
      “Sevgili Teyzeciğim” hitabından sonra hangi işaret konur?|Virgül (,)|Soru işareti (?);İki nokta (:);Kesme işareti (’)|Mektupta hitaptan sonra virgül konur.`),
    ...sira(`
      Mektubun bölümlerini sırala.|Hitap > Giriş > Gelişme > Sonuç > Ad ve imza|Seslenir, nedenini yazar, konuyu anlatır, vedalaşır ve imzalarız.
      Bir mektubu gönderme adımlarını sırala.|Mektubu yaz > Zarfa koy > Adresi yaz > Pulu yapıştır > Postaneye ver|Adresi ve pulu olmayan mektup yerine ulaşamaz.`),
    ...dy(`
      -“Hoşça kal” sözü mektubun hitap bölümünde yer alır.|Vedalaşma sözleri sonuç bölümündedir.
      +Mektubun en uzun bölümü çoğunlukla gelişmedir.|Anlatmak istediklerimizi gelişme bölümünde ayrıntılı yazarız.`),
  ],
  'tr3-t2-olay-sepet': [
    ...sec(`
      “Öğrenciler törenden bir hafta önce her gün prova yaptı.” Bu cümlede anlatılan nedir?|Tören hazırlığı|Tören sırası;Tören sonu;Tatil planı|Prova, tören gününden önce yapılan bir hazırlıktır.
      Tören günü ne zaman alkış duyarız?|Gösteri bitince|Kostüm dikilirken;Davetiye yazılırken;Salon süslenirken|İzleyiciler gösteriyi beğenince alkışlar.
      Okulda Cumhuriyet Bayramı yaklaşıyor. İlk olarak hangisi yapılır?|Görevler paylaşılır.|Seyirciler alkışlar.;Tören bitince eve gidilir.;Törenin fotoğrafları asılır.|Hazırlık, görevlerin paylaşılmasıyla başlar.
      Bayram davetiyesinde hangisi yazmazsa konuklar törene geç kalabilir?|Törenin saati|Davetiyenin rengi;Şairin yaşı;Sınıfın sayısı|Davetiyede tarih, saat ve yer bulunur.
      İstiklâl Marşı okunurken nasıl davranırız?|Ayakta, sessiz ve hazır olda dururuz.|Arkadaşımızla sohbet ederiz.;Oturup kitap okuruz.;Koşarak yer değiştiririz.|Marşımıza ve bayrağımıza saygı gösteririz.`),
    ...sira(`
      Bir tören gününü sırala.|Bayramlıkları giy > Okula git > Saygı duruşunda dur > Şiirini oku > Alkışlarla in|Önce hazırlanır, sonra törende görevimizi yaparız.
      Halk oyunu ekibinin yaptıklarını sırala.|Oyunu seç > Adımları öğren > Prova yap > Törende oyna|Gösteriden önce öğrenmek ve prova yapmak gerekir.`),
    ...dy(`
      +Sınıfı bayraklarla süslemek törenden önce yapılır.|Süsleme bir hazırlık işidir.
      -Şiir ezberleme işi tören bittikten sonra yapılır.|Şiiri törende okuyabilmek için önceden ezberleriz.`),
  ],
}
