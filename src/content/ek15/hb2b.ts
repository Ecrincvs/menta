/** 2. SINIF HAYAT BİLGİSİ · 4–6. öğrenme alanı ek soruları (sınırlar: docs/meb-kitaplar/analiz/hayat-bilgisi-2.md §2 ve §5) */
import { dy, sec, sira } from './kit'

export const HB2B = {
  'hb2-a4-kim-yonetir': sec(`
    Belediyeyi kim yönetir?|Belediye başkanı|Vali;Muhtar;Kaymakam|Belediyenin başında belediye başkanı vardır.|person
    Kaymakam nereyi yönetir?|İlçeyi|İli;Köyü;Mahalleyi|İlçeyi kaymakam yönetir.|houses
    Muhtar nereyi yönetir?|Köyü ya da mahalleyi|İli;İlçeyi;Ülkeyi|Köy ve mahalleyi muhtar yönetir.|house
    Vali nereyi yönetir?|İli|Mahalleyi;Köyü;Okulu|İlin yöneticisi validir.|cityscape
    Otobüs seferlerini düzenlemek hangi kurumun işidir?|Belediye|Okul;Hastane;Müze|Belediye ulaşım hizmeti de verir.|bus
    İlde sağlık ve eğitim hizmetlerinin yürütülmesiyle kim ilgilenir?|Vali|Muhtar;Müdür;Şoför|Vali ilin en yetkili yöneticisidir.|hospital
    Mahallenin ihtiyacını önce kime iletebiliriz?|Muhtara|Postacıya;Kaptana;Aşçıya|Muhtar mahallenin ihtiyaçlarıyla ilgilenir.|person
    Yönetim birimleri neden vardır?|Hizmetler herkese ulaşsın diye|Oyun oynansın diye;Yollar kapansın diye;Okullar kapansın diye|Hizmetler düzenli yürütülür.|map`),
  'hb2-a4-yonetici-eslestir': [...sec(`
    İlçenin en yetkili yöneticisi kimdir?|Kaymakam|Vali;Muhtar;Belediye başkanı|İlçeyi kaymakam yönetir.|person
    İlin en yetkili yöneticisi kimdir?|Vali|Kaymakam;Muhtar;Belediye başkanı|İli vali yönetir.|person
    Köy işlerini kim yürütür?|Muhtar|Vali;Kaymakam;Kaptan|Köy ve mahalle işleri muhtarındır.|house
    Temizlik ve ulaşım hizmetleri kimin görevidir?|Belediye başkanı|Muhtar;Kaymakam;Öğretmen|Bu hizmetleri belediye verir.|broom
    Mahalledeki çocuk şenliğini hangi kurum düzenleyebilir?|Belediye|Banka;Fırın;Eczane|Belediye kültürel etkinlikler düzenler.|balloon
    Okulu kim yönetir?|Müdür|Vali;Muhtar;Kaymakam|Okulun yöneticisi müdürdür.|school
    Muhtarla görüşürken hangi soruyu sorabiliriz?|“Görevleriniz nelerdir?”|“Kaç liran var?”;“Şifreniz ne?”;“Neden susuyorsun?”|Görüşmede görevlerini nazikçe sorarız.|microphone
    Valinin çalıştığı yere ne denir?|Valilik|Muhtarlık;Kaymakamlık;Kütüphane|Vali valilikte çalışır.|classical
    Kaymakamın çalıştığı yere ne denir?|Kaymakamlık|Valilik;Muhtarlık;Müze|Kaymakam kaymakamlıkta çalışır.|classical
    Muhtarın çalıştığı yere ne denir?|Muhtarlık|Valilik;Belediye;Kaymakamlık|Muhtar muhtarlıkta çalışır.|house`)],
  'hb2-a4-buyukten-kucuge': [...sira(`
    Bursa örneğini büyükten küçüğe sırala.|Bursa (il) > Keles (ilçe) > Köy|İl en büyük, köy en küçük birimdir.|map
    Tokat örneğini büyükten küçüğe sırala.|Tokat (il) > Zile (ilçe) > Mahalle|İl, ilçe, mahalle sırası.|map
    Yerleşim yerlerini küçükten büyüğe sırala.|Mahalle > İlçe > İl|Mahalle küçük, il büyüktür.|houses
    Yöneticileri küçük birimden büyüğe sırala.|Muhtar > Kaymakam > Vali|Muhtar mahalleyi, vali ili yönetir.|person`), ...sec(`
    En büyük yerleşim birimi hangisidir?|İl|İlçe;Mahalle;Köy|İl hepsinden büyüktür.|cityscape
    Hangisi ilden küçük, mahalleden büyüktür?|İlçe|Köy;Ülke;Sokak|İlçe il ile mahalle arasındadır.|houses
    Mahalle nerenin içinde bulunur?|İlçenin|Evin;Okulun;Köprünün|İlçeler mahallelerden oluşur.|map
    Ankara nasıl bir yerleşim birimidir?|İl|Köy;Mahalle;Sokak|Ankara bir ildir ve başkentimizdir.|cityscape
    Beypazarı, Ankara’nın nesidir?|İlçesi|Köyü;Denizi;Sokağı|Beypazarı Ankara’ya bağlı bir ilçedir.|houses
    Kaymakamın yönettiği yer, valinin yönettiğinden nasıldır?|Daha küçük|Daha büyük;Aynı;Daha uzak|İlçe ilden küçüktür.|map
    Hangisi en küçük yerleşim birimlerindendir?|Köy|İl;İlçe;Ülke|Köy ve mahalle en küçük birimlerdir.|house
    Bir ilin içinde hangisi bulunur?|İlçeler|Kıtalar;Ülkeler;Gezegenler|İller ilçelerden oluşur.|map`)],
  'hb2-a4-ata-okullari': sec(`
    Atatürk’ün ilk gittiği okul hangisidir?|Mahalle Mektebi|Harp Okulu;Harp Akademisi;Askerî İdadi|Öğrenimine Mahalle Mektebi’nde başladı.|school
    Mahalle Mektebi’nden sonra hangi okula gitti?|Şemsi Efendi Okulu|Harp Okulu;Harp Akademisi;Askerî İdadi|İkinci okulu Şemsi Efendi Okulu’dur.|school
    Atatürk en çok hangi derste başarılıydı?|Matematik|Müzik;Resim;Beden eğitimi|Matematik dersini çok severdi.|abacus
    Ona “Kemal” adını kim verdi?|Matematik öğretmeni|Kardeşi;Komşusu;Dedesi|Öğretmeninin adı da Mustafa’ydı.|teacher
    Atatürk hangi şehirde doğdu?|Selanik|Ankara;İzmir;Samsun|Selanik’te doğdu.|map
    Atatürk’ün annesinin adı nedir?|Zübeyde Hanım|Afet Hanım;Jale Hanım;Fatma Hanım|Annesi Zübeyde Hanım’dır.|flower
    Atatürk’ün babasının adı nedir?|Ali Rıza Bey|Şemsi Bey;Kemal Bey;Uluğ Bey|Babası Ali Rıza Bey’dir.|person
    Atatürk nasıl bir öğrenciydi?|Meraklı ve çalışkan|Dağınık;İlgisiz;Sabırsız|Derslerini dikkatle izlerdi.|openbook
    Atatürk çocukken parasının yarısını neye verirdi?|Kitaba|Şekere;Oyuncağa;Topa|Kitap okumayı çok severdi.|books
    Anlamadığı bir konu olunca ne yapardı?|Öğrenmek için çabalardı|Hemen vazgeçerdi;Dersi bırakırdı;Kızardı|Azimli bir öğrenciydi.|thinking
    Harp Okulu hangi şehirdeydi?|İstanbul|Samsun;Bursa;Konya|Harp Okulu’nu İstanbul’da okudu.|school
    Atatürk arkadaşları arasında nasıl tanınırdı?|Güvenilir|Küskün;Kavgacı;Tembel|Arkadaşlarıyla iyi ilişkiler kurardı.|friends
    Atatürk’ün anıt mezarı nerededir?|Anıtkabir’de|Topkapı’da;Selimiye’de;Pamukkale’de|Anıtkabir Ankara’dadır.|classical
    Atatürk’ün kitap sevgisi bize ne öğretir?|Çok okumayı|Çok uyumayı;Acele etmeyi;Ders bırakmayı|Okumak bilgimizi artırır.|book`),
  'hb2-a4-bayram-takvimi': sec(`
    Çocuklara armağan edilen bayram hangisidir?|23 Nisan|30 Ağustos;29 Ekim;19 Mayıs|23 Nisan Ulusal Egemenlik ve Çocuk Bayramı’dır.|trflag
    Gençlik ve Spor Bayramı hangi gündür?|19 Mayıs|23 Nisan;29 Ekim;30 Ağustos|19 Mayıs gençlere armağan edilmiştir.|running
    Cumhuriyet Bayramı hangi gündür?|29 Ekim|23 Nisan;19 Mayıs;30 Ağustos|Cumhuriyet 29 Ekim’de ilan edildi.|trflag
    30 Ağustos’ta hangi bayramı kutlarız?|Zafer Bayramı|Cumhuriyet Bayramı;Çocuk Bayramı;Gençlik Bayramı|30 Ağustos Zafer Bayramı’dır.|trflag`),
  'hb2-a4-bayramlarla-gurur': dy(`
    +Törenlerde İstiklâl Marşı’mızı saygıyla okuruz.|Marşımız okunurken dik ve sessiz dururuz.
    -23 Nisan’da yalnızca büyükler gösteri yapar.|23 Nisan çocukların bayramıdır.
    +19 Mayıs’ta spor gösterileri yapılır.|19 Mayıs Gençlik ve Spor Bayramı’dır.
    -Cumhuriyet Bayramı 23 Nisan’da kutlanır.|Cumhuriyet Bayramı 29 Ekim’dedir.
    +Millî bayramlarda halk oyunları oynanır.|Kutlamalarda gösteriler yapılır.
    -Saygı duruşunda konuşup güleriz.|Saygı duruşunda sessizce dururuz.
    +Fener alayı millî bayram kutlamalarında düzenlenir.|İnsanlar fenerlerle yürüyüş yapar.
    +Bayraklar evleri ve okulları süsler.|Bayrağımızı bayramlarda asarız.`, 'trflag'),
  'hb2-a4-bayram-gelince': sec(`
    Bayram öncesinde evde ne yapılır?|Temizlik ve ikram hazırlığı|Tatbikat;Oylama;Karne töreni|Misafirler için hazırlık yapılır.|broom
    Bayramda misafire ne ikram edilir?|Baklava ve şeker|Defter ve kalem;Taş ve toprak;Boya|Bayramda tatlı ikram edilir.|candy
    Bayram sabahı nasıl giyiniriz?|Temiz ve özenli|Kirli;Pijamayla;Ayakkabısız|Bayram sabahı temiz kıyafet giyeriz.|tshirt
    Yalnız yaşayan yaşlı komşumuz için bayramda ne yaparız?|Ziyaret ederiz|Kapısına not atar, kaçarız;Görmezden geliriz;Gürültü yaparız|Ziyaret onu mutlu eder.|oldman
    Bayramda büyüklerimizi görünce ne yaparız?|Elini öperiz|Saklanırız;Küseriz;Uzaklaşırız|El öpmek bir bayram geleneğidir.|oldwoman
    Kaç dinî bayramımız vardır?|2|4;7;12|Ramazan Bayramı ve Kurban Bayramı.|mosque
    Hangisi millî bayramdır?|Cumhuriyet Bayramı|Ramazan Bayramı;Kurban Bayramı;Kadir Gecesi|Cumhuriyet Bayramı millî bayramdır.|calendar
    Bayramlar komşuluğu nasıl etkiler?|Güçlendirir|Bitirir;Zorlaştırır;Unutturur|Ziyaretler ilişkileri güçlendirir.|houses`),

  'hb2-a5-hava-olaylari': sec(`
    Havada uçuşan yapraklar bize neyi gösterir?|Rüzgârı|Karı;Sisi;Doluyu|Rüzgâr yaprakları savurur.|fallenleaf
    Sisli havada ne zorlaşır?|Uzağı görmek|Yemek yemek;Şarkı söylemek;Uyumak|Sis uzaktaki şeyleri saklar.|cloud
    Yağmurlu günde yanımıza ne alırız?|Şemsiye|Güneş gözlüğü;Kızak;Yelpaze|Şemsiye bizi yağmurdan korur.|umbrella
    Karlı bir günde ne giyeriz?|Mont ve eldiven|Tişört ve şort;Mayo;Terlik|Kışın kalın giyiniriz.|gloves
    Sonbaharın aylarından biri hangisidir?|Ekim|Mart;Temmuz;Ocak|Eylül, ekim, kasım sonbahardır.|calendar
    Mayıs hangi mevsimin ayıdır?|İlkbahar|Kış;Yaz;Sonbahar|Mart, nisan, mayıs ilkbahardır.|flower
    Ağaçlar hangi mevsimde yaprak döker?|Sonbahar|İlkbahar;Yaz;Kış|Sonbaharda yapraklar sararıp dökülür.|fallenleaf
    Yarın havanın nasıl olacağını nereden öğreniriz?|Hava durumu haberinden|Masal kitabından;Alışveriş fişinden;Sözlükten|Hava durumu bizi bilgilendirir.|television`),
  'hb2-a5-mevsim-seridi': [...sira(`
    Marttan başlayarak ayları sırala.|Mart > Nisan > Mayıs > Haziran|İlkbahardan yaza geçeriz.|cherryblossom
    Hazirandan başlayarak ayları sırala.|Haziran > Temmuz > Ağustos > Eylül|Yazdan sonbahara geçeriz.|sun
    Eylülden başlayarak ayları sırala.|Eylül > Ekim > Kasım > Aralık|Sonbahardan kışa geçeriz.|fallenleaf
    Aralıktan başlayarak ayları sırala.|Aralık > Ocak > Şubat > Mart|Kıştan ilkbahara geçeriz.|snowflake
    İlkbahardan başlayarak mevsimleri sırala.|İlkbahar > Yaz > Sonbahar > Kış|Mevsimler sırayla gelir.|calendar
    Yazdan başlayarak mevsimleri sırala.|Yaz > Sonbahar > Kış > İlkbahar|Yazdan sonra sonbahar gelir.|sun2
    Yılın ilk dört ayını sırala.|Ocak > Şubat > Mart > Nisan|Yıl ocakla başlar.|calendar
    Kiraz ağacının yılını sırala.|İlkbaharda çiçek açar > Yazın meyve verir > Sonbaharda yaprak döker > Kışın dinlenir|Ağaç mevsimlere göre değişir.|cherryblossom`), ...sec(`
    Kış ile yaz arasında hangi mevsim vardır?|İlkbahar|Sonbahar;Kış;Yaz|Kış, ilkbahar, yaz.|flower
    Yaz ile kış arasında hangi mevsim vardır?|Sonbahar|İlkbahar;Yaz;Kış|Yaz, sonbahar, kış.|mapleleaf
    Kasımdan sonra hangi ay gelir?|Aralık|Ekim;Ocak;Mart|Eylül, ekim, kasım, aralık.|calendar`)],
  'hb2-a5-mevsim-dy': dy(`
    +Kışın bazı yerlerde kar yağar.|Kışın havalar soğuktur.
    -Yaz ayları aralık, ocak ve şubattır.|Bunlar kış aylarıdır.
    +İlkbaharda çiçekler açar.|Havalar ısınınca doğa canlanır.
    -Bir yılda altı mevsim vardır.|Bir yılda dört mevsim vardır.
    +Rüzgâr her mevsimde esebilir.|Hava olayları birden çok mevsimde görülür.
    -Kışın en ince kıyafetlerimizi giyeriz.|Kışın kalın giyiniriz.
    +Eylül bir sonbahar ayıdır.|Eylül, ekim, kasım sonbahardır.
    -Yazdan sonra ilkbahar gelir.|Yazdan sonra sonbahar gelir.`, 'cloudsun'),
  'hb2-a5-ana-yonler': sec(`
    Doğunun tam karşısındaki yön hangisidir?|Batı|Kuzey;Güney;Doğu|Doğu ile batı karşılıklıdır.|compass
    Kuzeyin tam karşısındaki yön hangisidir?|Güney|Doğu;Batı;Kuzey|Kuzey ile güney karşılıklıdır.|compass
    Sabah Güneş’i hangi yönde görürüz?|Doğuda|Batıda;Kuzeyde;Güneyde|Güneş doğudan doğar.|sunrise
    Yüzün kuzeye dönük. Sol kolun hangi yönü gösterir?|Batı|Doğu;Güney;Kuzey|Sol kol batıyı, sağ kol doğuyu gösterir.|compass
    Yönleri bilmek ne işe yarar?|Yolumuzu bulmaya|Yemek pişirmeye;Şarkı söylemeye;Boy uzatmaya|Yönler bir yere ulaşmamızı sağlar.|map
    Kutup Yıldızı’nı ne zaman görebiliriz?|Bulutsuz gecede|Öğlen;Yağmurda;Sabah|Yıldızlar açık gecelerde görünür.|star
    Saat tahtanın doğusunda, dolap batısında. Dolap hangi yönde?|Batıda|Doğuda;Kuzeyde;Güneyde|Dolap tahtanın batısındadır.|clock
    Pusulanın iğnesi hangi yönü gösterir?|Kuzeyi|Doğuyu;Batıyı;Yukarıyı|Pusula iğnesi kuzeyi gösterir.|compass`),
  'hb2-a5-pusula-kollari': sec(`
    Sağ kolun Güneş’in doğduğu yerde. Sol kolun hangi yönde?|Batı|Doğu;Kuzey;Güney|Sol kol batıyı gösterir.|compass
    Sağ kolun Güneş’in doğduğu yerde. Yüzün hangi yönde?|Kuzey|Güney;Doğu;Batı|Yüzümüz kuzeye bakar.|compass
    Sağ kolun Güneş’in doğduğu yerde. Sırtın hangi yönde?|Güney|Kuzey;Doğu;Batı|Sırtımız güneyi gösterir.|compass
    Sağ kolun Güneş’in doğduğu yerde. Sağ kolun hangi yönde?|Doğu|Batı;Kuzey;Güney|Güneş doğudan doğar.|sunrise
    Bu yöntemde hangi kolumuzu Güneş’in doğduğu yere uzatırız?|Sağ kolumuzu|Sol kolumuzu;İki kolumuzu;Hiç uzatmayız|Sağ kol doğuyu gösterir.|sunrise
    Bu yöntemi günün hangi bölümünde yapmak kolaydır?|Sabah|Gece;Öğle;Gece yarısı|Sabah Güneş’in doğduğu yeri görürüz.|sunrise
    Bulutlu bir günde Güneş görünmüyor. Yönü neyle buluruz?|Pusulayla|Saatle;Cetvelle;Terazi ile|Pusula her havada yön gösterir.|compass
    Güneş’e bakarken neye dikkat ederiz?|Gözümüzü dikip bakmayız|Uzun uzun bakarız;Dürbünle bakarız;Göz kırpmadan bakarız|Güneş’e doğrudan bakmak göze zarar verir.|sun
    Yüzün kuzeye dönükken geri dönersen yüzün nereye bakar?|Güneye|Kuzeye;Doğuya;Batıya|Kuzeyin karşısı güneydir.|compass
    Yüzün kuzeyde. Doğuya gitmek için hangi yana dönersin?|Sağa|Sola;Geriye;Yukarı|Kuzeye bakınca doğu sağdadır.|compass
    Yüzün kuzeyde. Batıya gitmek için hangi yana dönersin?|Sola|Sağa;Geriye;Aşağı|Kuzeye bakınca batı soldadır.|compass
    Akşam Güneş hangi yönde batar?|Batıda|Doğuda;Kuzeyde;Güneyde|Güneş batıdan batar.|sun
    Yön bulmamıza hangisi yardım eder?|Kutup Yıldızı|Papatya;Kelebek;Mantar|Kutup Yıldızı kuzeyi gösterir.|star
    Yön oku bize neyi gösterir?|Ana yönleri|Saati;Sıcaklığı;Kütleyi|Yön okunda doğu, batı, kuzey, güney vardır.|compass`),
  'hb2-a5-golge-cubugu': [...sira(`
    Pusulayla yön bulmayı sırala.|Pusulayı düz tut > İğnenin durmasını bekle > Kuzeyi gör > Gideceğin yönü seç|İğne durunca kuzeyi gösterir.|compass
    Kutup Yıldızı’yla yön bulmayı sırala.|Açık bir gece bekle > Kutup Yıldızı’nı bul > Yüzünü ona dön > Kuzeyi buldun|Kutup Yıldızı kuzeydedir.|star
    Güneş’in bir gününü sırala.|Doğudan doğar > Gökte yükselir > Alçalmaya başlar > Batıdan batar|Güneş doğudan doğar, batıdan batar.|sun`), ...sec(`
    Gölge oluşması için ne gerekir?|Işık|Su;Ses;Rüzgâr|Işık bir cisme çarpınca arkasında gölge oluşur.|sun
    Gölge çubuğunu nereye dikeriz?|Güneş gören toprağa|Odanın ortasına;Dolabın içine;Karanlık yere|Gölge için Güneş gerekir.|sun
    Beklediğimizde gölgenin ucuna ne olur?|Yer değiştirir|Kaybolur;Renklenir;Ses çıkarır|Güneş’in yeri değişince gölge de değişir.|clock
    İki işareti birleştiren çizgi hangi yönleri gösterir?|Doğu ve batı|Yukarı ve aşağı;Kuzey ve güney;Sağ ve sol|Çizgi doğu-batı yönündedir.|compass
    Gölgenin ucunu neyle işaretleyebiliriz?|Küçük bir taşla|Suyla;Sesle;Bulutla|Taş yerini belli eder.|stone
    Gölge çubuğu yöntemi ne zaman işe yaramaz?|Gece|Sabah;Öğleden önce;Güneşli günde|Gece Güneş olmadığı için gölge olmaz.|moon
    İkinci işareti koymadan önce ne yaparız?|Biraz bekleriz|Çubuğu sökeriz;Eve gideriz;Yönü değiştiririz|Gölgenin yer değiştirmesini bekleriz.|clock
    Bu yöntemi kiminle denemek iyi olur?|Bir büyüğümüzle|Yabancıyla;Tek başına uzakta;Hiç kimseyle|Açık havada büyüğümüzle deneriz.|friends
    Gölgen önündeyse Güneş nerededir?|Arkanda|Önünde;Ayağının altında;Cebinde|Gölge, Güneş’in karşı yanına düşer.|sun
    Gölge çubuğuyla neyi buluruz?|Yönleri|Sıcaklığı;Kütleyi;Şehrin adını|Bu bir yön bulma yöntemidir.|compass`)],
  'hb2-a5-yon-dy': dy(`
    +Güneş akşam batıdan batar.|Güneş doğudan doğar, batıdan batar.
    -Beş ana yön vardır.|Dört ana yön vardır.
    +Kuzey ile güney karşılıklı yönlerdir.|Doğu ile batı da karşılıklıdır.
    -Yön bulmak için papatyaya bakarız.|Papatya bize yön göstermez.
    +Açık gecede Kutup Yıldızı’ndan yararlanırız.|Kutup Yıldızı kuzeyi gösterir.
    -Yüzümüz kuzeyde iken sağ kolumuz batıyı gösterir.|Sağ kolumuz doğuyu gösterir.
    +Haritada yön oku bulunabilir.|Yön oku yönleri gösterir.
    -Gölge gece karanlığında oluşur.|Gölge için ışık gerekir.`, 'compass'),
  'hb2-a5-afet-onlem': [...sec(`
    Evimizi hangi yere yapmamalıyız?|Dere yatağına|Sağlam zemine;Düz alana;Okul yakınına|Dere yatağında sel tehlikesi olabilir.|wave2
    Depreme karşı binalarda ne yaptırırız?|Sağlamlık kontrolü|Boya;Perde;Halı|Sağlam bina bizi korur.|house
    Ormanda piknik bitince büyükler ne yapar?|Ateşin söndüğünü kontrol eder|Ateşi açık bırakır;Çöpleri bırakır;Cam şişe bırakır|Sönmemiş ateş yangına yol açabilir.|camping
    Çok kar alan eğimli yerlerde hangi afet olabilir?|Çığ|Orman yangını;Kuraklık;Hortum|Karların kaymasına çığ denir.|mountain
    Eğimli yerde çok yağmur yağınca hangi afet olabilir?|Heyelan|Çığ;Orman yangını;Gökkuşağı|Toprağın kaymasına heyelan denir.|mountain
    Selle ilgili uyarıları nereden öğreniriz?|Radyo ve televizyondan|Masal kitabından;Oyun kartından;Sözlükten|Resmî uyarıları takip ederiz.|radio
    Afet çantası ne işe yarar?|Yardım gelene kadar ihtiyacımızı karşılar|Oyuncak taşır;Okula götürülür;Süs olur|Çantada su, yiyecek, düdük bulunur.|backpack
    Afet çantasına hangisi konur?|El feneri|Oyun konsolu;Top;Dondurma|El feneri karanlıkta işe yarar.|bulb2
    Afet çantasını kaç ayda bir yenileriz?|6 ayda bir|10 yılda bir;Her saat;Hiçbir zaman|İçindekiler bozulmasın diye yenileriz.|calendar
    Afet çantası nerede durmalı?|Kolay ulaşılan yerde|Kilitli depoda;Dolabın en üstünde;Komşuda|Gerektiğinde hemen alırız.|backpack
    Hazırlıklı olmak bize ne sağlar?|Güvende kalmayı|Üzülmeyi;Kaybolmayı;Geç kalmayı|Hazırlıklı olursak daha güvende oluruz.|shield
    Ormana hangisini bırakmak yangına yol açabilir?|Cam şişe|Kozalak;Çakıl taşı;Fidan|Doğaya cam bırakmak tehlikelidir.|tree`)],
  'hb2-a5-tehlike-avi': [...sira(`
    Afet çantası hazırlamayı sırala.|Listeyi yaz > Malzemeleri topla > Çantaya yerleştir > Kolay ulaşılan yere koy|Çantayı ailece hazırlarız.|backpack
    Aile afet planını sırala.|Ailece konuş > Toplanma alanını belirle > Çantayı hazırla > Prova yap|Planı birlikte yaparız.|friends`), ...sec(`
    Devrilebilecek dolap için ne yapılmalı?|Büyükler duvara sabitlemeli|Üstüne eşya koymalı;İçine saklanmalı;Üstüne çıkmalı|Sabitlenen dolap devrilmez.|tools
    Rafın kenarındaki ağır vazo neden tehlikelidir?|Düşüp kırılabilir|Çok renklidir;Boştur;Küçüktür|Ağır eşyalar aşağıya konur.|plantpot
    Ağır eşyaları nereye koymak güvenlidir?|Alt raflara|Dolabın üstüne;Yatağın üstüne;Kapının önüne|Alttaki eşya düşmez.|package
    Kapının önünde eşya olması neden tehlikelidir?|Çıkışı engeller|Kapıyı süsler;Odayı ısıtır;Ses yapar|Çıkış yolları açık olmalı.|house
    Okuldan çıkınca nerede toplanırız?|Toplanma alanında|Kantinde;Tuvalette;Depoda|Toplanma alanı açık ve güvenli yerdir.|school
    Tatbikat ne demektir?|Yapacaklarımızın provası|Bir oyun;Bir yemek;Bir şarkı|Prova yapınca ne yapacağımızı biliriz.|running
    Tatbikatta biraz heyecanlandın. Bu nasıl bir duygudur?|Normal bir duygu|Yanlış bir duygu;Utanılacak bir şey;Gizlenecek bir şey|Heyecanlanmak normaldir, büyüğünle konuşabilirsin.|heart
    Evde tehlikeli bir eşya gördün. Ne yaparsın?|Büyüğüme söylerim|Kendim taşırım;Üstüne çıkarım;Saklarım|Ağır eşyaları büyükler düzenler.|house
    Yerdeki oyuncaklar neden toplanır?|Takılıp düşmemek için|Kaybolsun diye;Eskisin diye;Isınsın diye|Yollar açık olursa güvende oluruz.|teddy
    Yatağın üstündeki rafta ağır kitaplar var. Ne yapılmalı?|Kitaplar alta alınmalı|Daha çok kitap konmalı;Raf sallanmalı;Işık kapatılmalı|Yatağın üstünde ağır eşya durmamalı.|books`)],
  'hb2-a5-kaynak-eslestir': sec(`
    Diş fırçalarken musluğu kapatmak neyi korur?|Suyu|Elektriği;Ormanı;Madeni|Boşa akan su israf olur.|droplet
    Gereksiz yanan lambayı kapatmak neyi korur?|Elektriği|Suyu;Toprağı;Ormanı|Elektriği tasarruflu kullanırız.|bulb
    Kâğıdın iki yüzünü kullanmak neyi korur?|Ormanları|Madenleri;Suyu;Elektriği|Kâğıt ağaçtan yapılır.|tree
    Metal kutuyu geri dönüşüme atmak neyi korur?|Madenleri|Rüzgârı;Güneş’i;Bulutu|Metal, madenlerden elde edilir.|recycle
    Çevreyi temiz tutmak neyi korur?|Toprağı|Ampulü;Televizyonu;Bilgisayarı|Çöpler toprağı kirletir.|seedling
    Tabağına yiyeceğin kadar yemek almak neyi önler?|Gıda israfını|Uykuyu;Oyunu;Temizliği|Yemeği ziyan etmeyiz.|plate
    Okulda musluk damlatıyor. Ne yaparsın?|Öğretmenime haber veririm|Görmezden gelirim;Daha çok açarım;Oyun oynarım|Damlayan su boşa gider.|droplet
    Buzdolabının kapağını açık bırakınca ne olur?|Elektrik boşa gider|Su birikir;Ağaç büyür;Yağmur yağar|Kapağı kısa sürede kapatırız.|house
    Yakındaki parka nasıl gitmek doğaya iyi gelir?|Yürüyerek|Arabayla;Uçakla;Kamyonla|Yürüyünce yakıt harcanmaz.|walking
    Doğal kaynaklar biter mi?|Evet, dikkatli kullanmalıyız|Hayır, hiç bitmez;Hayır, her gün artar;Evet, ama önemli değil|Kaynaklar sınırsız değildir.|earth
    Televizyonu kimse izlemiyor. Ne yaparsın?|Kapatırım|Sesini açarım;Açık bırakırım;Kanal değiştiririm|Boşa çalışan alet elektrik harcar.|television
    Hangisi bir doğal kaynaktır?|Su|Plastik;Oyuncak;Çanta|Su doğada bulunur.|water2
    Küçülen ama temiz giysini ne yapabilirsin?|İhtiyacı olana verebilirim|Çöpe atarım;Yere sererim;Keserim|Paylaşmak israfı önler.|tshirt`),

  'hb2-a6-kim-icat-etti': sec(`
    Temiz enerji üzerine çalışan bilim insanımız kimdir?|Engin Arık|Ali Kuşçu;Vecihi Hürkuş;Uluğ Bey|Engin Arık temiz enerjiyi araştırdı.|sun
    Ünlü matematikçimiz hangisidir?|Cahit Arf|Jale İnan;Alper Gezeravcı;Âşık Veysel|Cahit Arf dünyaca ünlü bir matematikçidir.|numbers
    Nobel ödüllü bilim insanımız kimdir?|Aziz Sancar|Vecihi Hürkuş;Ali Kuşçu;Jale İnan|Aziz Sancar Nobel Ödülü kazandı.|medal
    Afet İnan hangi alanda çalıştı?|Tarih|Havacılık;Müzik;Spor|Afet İnan tarih profesörüdür.|scroll
    Jale İnan nasıl bir bilim insanıdır?|Arkeolog|Astronot;Pilot;Doktor|İlk kadın arkeoloğumuzdur.|classical`),
  'hb2-a6-dunyadan-bilim': [...sec(`
    Albert Einstein hangi alanda çalıştı?|Fizik|Resim;Müzik;Spor|Einstein ünlü bir fizikçidir.|scientist
    İki kez Nobel kazanan bilim insanı kimdir?|Marie Curie|Graham Bell;Thomas Edison;Ali Kuşçu|Marie Curie iki kez Nobel kazandı.|medal
    Thomas Edison’un icadı hangisidir?|Akkor lamba|Telefon;Uçak;Güneş saati|Edison akkor lambayı icat etti.|bulb
    Graham Bell’in icadı hangisidir?|Telefon|Lamba;Robot;Uçak|Bell telefonu icat etti.|telephone
    Bilim insanları nasıl kişilerdir?|Meraklı ve çalışkan|Sabırsız;İlgisiz;Dağınık|Çok soru sorar, araştırırlar.|scientist
    Bilim insanı deneyi olmayınca ne yapar?|Yeniden dener|Hemen bırakır;Kızar;Saklar|Bilim insanları azimlidir.|testtube
    Marie Curie’nin çalışmaları hangi alana yardım etti?|Tıbba|Aşçılığa;Modaya;Spora|Tıpta görüntüleme ve tedaviye katkı sağladı.|hospital
    Lamba icat edilince ne kolaylaştı?|Geceleri aydınlanmak|Uçmak;Yüzmek;Haberleşmek|Lamba geceyi aydınlatır.|bulb
    Telefon icat edilince ne kolaylaştı?|Uzaktakiyle konuşmak|Yemek pişirmek;Yıkanmak;Aydınlanmak|Telefon sesi uzağa taşır.|telephone
    Bilim insanları çalışmalarını nasıl paylaşır?|Kitap ve yazılarla|Hiç anlatmadan;Saklayarak;Silerek|Bilgi paylaşılınca çoğalır.|book
    Bilim insanlarının çalışmaları kimlere yarar sağlar?|Bütün insanlara|Yalnız kendilerine;Hiç kimseye;Yalnız krallara|Buluşlar insanlığa katkı sağlar.|earth
    Bilim insanı olmak isteyen biri ne yapmalı?|Soru sormalı, araştırmalı|Hiç okumamalı;Merak etmemeli;Vazgeçmeli|Merak bilimin başlangıcıdır.|magnifier`)],
  'hb2-a6-merak-sorulari': sec(`
    En küçük kuş hangisidir?|Arı sinek kuşu|Kartal;Leylek;Tavuk|Boyu yaklaşık 5 cm’dir.|bird
    Kutup ayısını soğuktan ne korur?|Kalın kürkü|Şapkası;Ateş;Gölge|Kıllarının içinde hava vardır.|bear
    Hangisi bir merak sorusudur?|Kuşlar nasıl uçar?|Kuş uçtu.;Ne güzel!;Kapıyı kapat.|Merak sorusu bilgi arar.|bird2
    Merak ettiğin bir şeyi nasıl öğrenirsin?|Araştırarak|Unutarak;Uyuyarak;Saklayarak|Kitaplara bakar, büyüklere sorarız.|magnifier
    “Yıldızlar neden parlar?” sorusunun cevabı hangi kitapta olabilir?|Uzay kitabında|Yemek kitabında;Boyama kitabında;Fıkra kitabında|Konuya uygun kaynak seçeriz.|star
    “Arılar nasıl bal yapar?” sorusunu kime sorabiliriz?|Arıcıya|Şoföre;Terziye;Pilota|Uzman kişi doğru bilgi verir.|bee
    “Ne zaman?” sorusu neyi öğrenmek içindir?|Zamanı|Kişiyi;Yeri;Rengi|Ne zaman, zamanı sorar.|clock
    “Nerede?” sorusu neyi öğrenmek içindir?|Yeri|Zamanı;Kişiyi;Nedeni|Nerede, yeri sorar.|map
    “Neden?” sorusu neyi öğrenmek içindir?|Nedeni|Yeri;Kişiyi;Sayıyı|Neden, sebebini sorar.|thinking
    “Kim?” sorusu neyi öğrenmek içindir?|Kişiyi|Yeri;Zamanı;Nedeni|Kim, kişiyi sorar.|person`),
  'hb2-a6-arastirma': [...sira(`
    Kütüphanede araştırmayı sırala.|Konunu söyle > Kitabını bul > Oku ve not al > Kitabı yerine koy|Kitabı düzenli kullanırız.|books
    Bir uzmanla görüşmeyi sırala.|Soruları hazırla > Kendini tanıt > Sorularını sor > Teşekkür et|Sorular önceden hazırlanır.|microphone
    Araştırma sunumunu sırala.|Bilgileri topla > Resim ekle > Kaynağını yaz > Sınıfa sun|Kaynağı yazmayı unutmayız.|chart`), ...sec(`
    Araştırmaya neyle başlarız?|Konuyu belirleyerek|Sunum yaparak;Alkışlayarak;Eve giderek|Önce neyi araştıracağımıza karar veririz.|magnifier
    Sağlıkla ilgili araştırma yapıyorsun. Kime sorarsın?|Hemşireye|Şoföre;Manava;Terziye|Alanında uzman kişiye sorarız.|doctor
    Notlarımızı nasıl tutarız?|Düzenli ve okunaklı|Karışık;Silik;Yarım|Düzenli notları kolay buluruz.|notebook
    Notlarımızı neden alırız?|Bilgiyi unutmamak için|Kâğıt bitsin diye;Defter dolsun diye;Oyun için|Notlar bilgiyi hatırlatır.|memo
    Araştırmana resim eklemek ne işe yarar?|Konuyu daha iyi anlatır|Yazıyı siler;Kaynağı saklar;Süreyi uzatır|Görsel, anlamayı kolaylaştırır.|framed
    İki kaynak farklı şey söylüyor. Ne yaparsın?|Üçüncü bir kaynağa bakarım|İkisini de atarım;Kendim uydururum;Araştırmayı bırakırım|Bilgiyi karşılaştırıp doğrularız.|books
    Hangisi bilgi kaynağıdır?|Ansiklopedi|Yastık;Top;Şemsiye|Ansiklopedide pek çok konu bulunur.|books
    Genel ağda araştırma yaparken yanında kim olmalı?|Bir büyüğüm|Tanımadığım biri;Hiç kimse;Oyundaki biri|Güvenli araştırma büyükle yapılır.|laptop
    Araştırmanın sonunda ne yaparız?|Sonucu paylaşırız|Notları yırtarız;Konuyu değiştiririz;Soruyu sileriz|Öğrendiğimizi paylaşırız.|speaker
    Eski eşyaları araştırıyorsun. Nereye gidebilirsin?|Müzeye|Havuza;Eczaneye;Lunaparka|Müzelerde eski eşyalar sergilenir.|classical`)],
  'hb2-a6-guvenilir-kaynak': sec(`
    Hangisi güvenilir değildir?|Tanımadığım birinin mesajı|Ders kitabı;Ansiklopedi;Öğretmenim|Kimin yazdığını bilmediğimiz bilgiye hemen inanmayız.|phone
    Hayvanlarla ilgili bir soruyu kime sorarız?|Veterinere|Terziye;Marangoza;Kaptana|Veteriner hayvanların doktorudur.|dog
    Reklamdaki her söz doğru mudur?|Hayır, araştırmalıyız|Evet, hepsi doğru;Evet, resim varsa;Evet, sesliyse|Reklam bir şeyi satmak ister.|television
    Hava durumunu nereden öğrenmek güvenilirdir?|Haberlerdeki hava durumundan|Bir masaldan;Oyun kartından;Tahminle|Hava durumunu uzmanlar hazırlar.|cloudsun
    Bilginin yeni olması neden önemlidir?|Bilgiler zamanla değişebilir|Yeni kâğıt güzel kokar;Eski kitap ağırdır;Yazı büyük olur|Güncel kaynak seçeriz.|newspaper
    Okulda güvenilir bilgi için nereye gideriz?|Kütüphaneye|Kantine;Depoya;Otoparka|Kütüphanede kitap ve dergiler vardır.|books
    Bir bilgiyi duydun, emin değilsin. Ne yaparsın?|Doğruluğunu araştırırım|Herkese söylerim;Panoya yazarım;Hemen inanırım|Emin olmadan paylaşmayız.|thinking
    Tarih bilgisi için en uygun kaynak hangisidir?|Tarih kitabı|Yemek tarifi;Oyun kuralı;Market fişi|Konuya uygun kaynak seçeriz.|scroll
    Kaynağın adını neden yazarız?|Bilginin nereden geldiği belli olsun diye|Yazı uzasın diye;Süs olsun diye;Kâğıt bitsin diye|Başkasının emeğine saygı duyarız.|pencil`),
  'hb2-a6-bilmece': sec(`
    Düğmesine basınca odayı aydınlatır. Bu ne?|Lamba|Radyo;Fırın;Makas|Lamba ışık verir.|bulb
    İçine koyduğumuz yiyecekleri soğuk tutar. Bu ne?|Buzdolabı|Fırın;Ütü;Radyo|Buzdolabı yiyecekleri soğutur.|ice
    Kırışık giysileri düzeltir, çok ısınır. Bu ne?|Ütü|Mikser;Saat;Fener|Sıcak ütüyü büyükler kullanır.|tshirt
    Ekranında film ve haber izleriz. Bu ne?|Televizyon|Fırın;Terazi;Ütü|Televizyonda görüntü ve ses vardır.|television
    Akrebi, yelkovanı var; zamanı söyler. Bu ne?|Saat|Terazi;Radyo;Cetvel|Saat zamanı gösterir.|clock
    Bir düğmeye basarız, anı resme dönüştürür. Bu ne?|Fotoğraf makinesi|Mikser;Telefon kablosu;Ütü|Fotoğraf makinesi görüntü kaydeder.|camera
    Klavyesi, faresi var; yazı yazarız. Bu ne?|Bilgisayar|Buzdolabı;Fırın;Fener|Bilgisayarla yazı yazar, araştırırız.|laptop
    Bilgisayardaki yazıyı kâğıda çıkarır. Bu ne?|Yazıcı|Kulaklık;Süpürge;Saat|Yazıcı kâğıda basar.|printer
    Uzaydaki yıldızları yakından gösterir. Bu ne?|Teleskop|Mikser;Gözlük;Ütü|Teleskopla gökyüzüne bakılır.|telescope
    Resmi yok, sesi var; haber ve müzik dinletir. Bu ne?|Radyo|Televizyon;Kamera;Fırın|Radyo yalnızca ses verir.|radio`),
  'hb2-a6-eskisi-yenisi': sec(`
    Eskiden çamaşırlar nasıl yıkanırdı?|Elle|Robotla;Tabletle;Telefonla|Eskiden çamaşır elde yıkanırdı.|soap
    Eski telefonla yeni telefonun ortak işi nedir?|Konuşmayı sağlamak|Çamaşır yıkamak;Yemek pişirmek;Kapı açmak|Görünüş değişti, işi sürdü.|telephone
    Çamaşır makinesine dokunmatik ekran geldi. Hangisi aynı kaldı?|Çamaşır yıkaması|Ekranı;Düğmeleri;Görünüşü|Aynı kalan işidir: süreklilik.|tshirt
    Televizyonlar inceldi. Bu neye örnektir?|Değişime|Sürekliliğe;Uykuya;Oyuna|Görünüşün değişmesi değişimdir.|television
    Eski eşyaları kimden dinleyebiliriz?|Aile büyüklerimizden|Bebeklerden;Kedilerden;Robotlardan|Büyüklerimiz o günleri bilir.|oldman
    Elektrik yokken evler neyle aydınlanırdı?|Gaz lambasıyla|Ampulle;El feneriyle;Televizyonla|Gaz lambası eskiden kullanılırdı.|candle
    Hangisi günümüzde haberleşmeyi en hızlı yapar?|Akıllı telefon|Mektup;Güvercin;Gazete|Mesaj saniyeler içinde ulaşır.|phone
    Eski fotoğraflar nasıldı?|Siyah beyaz|Üç boyutlu;Hareketli;Sesli|Renkli fotoğraf sonradan geldi.|camera`),
  'hb2-a6-zaman-seridi': [...sira(`
    Süpürmeyi eskiden yeniye sırala.|Çalı süpürgesi > Elektrikli süpürge > Süpürge robotu|Aletler gelişti, işi aynı kaldı.|broom
    Çamaşır yıkamayı eskiden yeniye sırala.|Dere kenarında elle > Leğende sabunla > Çamaşır makinesinde|Teknoloji işimizi kolaylaştırdı.|soap
    Yolculuğu eskiden yeniye sırala.|At arabası > Kömürlü tren > Hızlı tren|Yolculuk hızlandı.|train
    Yazı yazmayı eskiden yeniye sırala.|Tüy kalem > Daktilo > Bilgisayar|Yazı araçları değişti.|pencil
    Televizyonu eskiden yeniye sırala.|Siyah beyaz televizyon > Renkli tüplü televizyon > İnce akıllı televizyon|Görünüşü değişti, işi sürdü.|television
    Sinemayı eskiden yeniye sırala.|Sessiz siyah beyaz film > Sesli renkli film > Üç boyutlu film|Sinema siyah beyaz filmlerle başladı.|theater`), ...sec(`
    Hangisi daha eskidir?|Güneş saati|Dijital saat;Akıllı saat;Kol saati|Güneş saati çok eski bir icattır.|sun
    Hangisi daha yenidir?|Akıllı telefon|Mektup;Gaz lambası;At arabası|Akıllı telefon günümüzde kullanılır.|phone
    Mumdan sonra, ampulden önce hangisi kullanıldı?|Gaz lambası|El feneri;Robot;Bilgisayar|Mum, gaz lambası, ampul.|candle
    Zaman şeridi bize neyi gösterir?|Olayların sırasını|Havanın sıcaklığını;Yolun uzunluğunu;Kütleyi|Eskiden yeniye sıralarız.|hourglass
    Zaman şeridinin en sonunda hangisi olur?|En yeni olan|En eski olan;En büyük olan;En ağır olan|Eskiden yeniye doğru ilerleriz.|clock
    At arabasının yerini zamanla ne aldı?|Otomobil|Kızak;Kayık;Bisiklet yolu|Teknoloji taşıtları değiştirdi.|car`)],
}
