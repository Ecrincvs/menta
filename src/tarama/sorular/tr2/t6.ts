/** 2. sınıf Türkçe · 6. Tema: Mucit Çocuk. Özgün sorular ve metinler; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  anlama: { ad: 'Okuduğunu anlama', meb: ['T.O.2.3.a', 'T.O.2.2.ç'], etk: 'okuma-olcer' },
  sozcuk: { ad: 'Bilim sözcükleri', meb: ['T.Y.2.3.b'], etk: 'sozluk' },
  baglac: { ad: 've, ile, ama, çünkü', meb: ['T.K.2.3.f'], etk: 'baglac' },
  zit: { ad: 'Zıt anlamlı sözcükler', meb: ['T.K.2.2.d'], etk: 'zit-anlam' },
  yazim: { ad: 'Yazım ve noktalama', meb: ['T.Y.2.3.f', 'T.Y.2.3.ğ'], etk: 'hangi-isaret' },
  grup: { ad: 'Karşılaştırma ve gruplama', meb: ['T.Y.2.2.d', 'T.Y.2.2.e'], etk: 'gecmis-bugun' },
  sira: { ad: 'Adım, hece ve cümle sırası', meb: ['T.Y.2.2.ğ', 'T.K.2.3.e', 'T.O.2.1.c'], etk: 'sirala' },
  tahmin: { ad: 'Başlıktan tahmin', meb: ['T.O.2.2.b', 'T.O.2.2.c'], etk: 'baslik-tahmin' },
}

const GOLGE: Metin = { metin: { title: 'Gölgenin Peşinde', text: 'Defne sabah okul bahçesindeki direğin gölgesini gördü. Gölge upuzundu. Defne gölgenin ucuna tebeşirle bir çizgi çekti. Öğle arasında yeniden baktı. Gölge kısalmış, çizgiden uzaklaşmıştı. Defne bunun nedenini merak etti. Öğretmeniyle her saat başı yeni bir çizgi çizdiler. Güneş’in gökyüzündeki yeri değiştikçe gölge de değişiyordu.' } }
const MATARA: Metin = { metin: { title: 'Devrilmeyen Matara', text: 'Berk’in matarası çantasında sık sık devriliyordu. Bir gün defterleri ıslandı. Berk bu soruna çözüm aradı. Çantanın içine kartondan bir bölme yaptı. Karton birkaç günde yumuşadı ve yırtıldı. Berk vazgeçmedi. Bu kez eski bir plastik kutu kullandı. Şimdi matarası çantada dimdik duruyor.' } }
const NOKTA: Metin = { metin: { title: 'Kütüphanedeki Robot', text: 'Okul kütüphanesine Nokta adlı bir robot geldi. Nokta, aranan kitabın rafını ekranında gösteriyor. Ağır kitap kutularını taşıyor. Ama hangi kitabın seni güldüreceğini bilmiyor. Çocuklar bunu kütüphaneci Suna Hanım’a soruyor. Çünkü Suna Hanım çocuklarla sohbet ediyor, nelerden hoşlandıklarını biliyor.' } }
const KARINCA: Metin = { metin: { title: 'Küçük Yolcular', text: 'Toprak, mutfakta tek sıra yürüyen karıncalar gördü. Nereye gittiklerini merak etti. Büyüteçle onları izledi. Karıncalar yerdeki ekmek kırıntısına ulaşıyordu. Toprak kırıntıyı alıp bahçeye koydu. Ertesi gün mutfakta hiç karınca yoktu. Bahçedeki kırıntının çevresi ise karınca doluydu. Toprak gördüklerini defterine yazdı.' } }

export const TESTLER: Satir[][] = [
  [
    ['anlama', 'Defne gölgenin ucunu neyle işaretledi?', ['Tebeşirle', 'Taşla', 'İple'], 'Metinde, Defne’nin gölgenin ucuna tebeşirle çizgi çektiği yazıyor.', GOLGE],
    ['anlama', 'Öğle arasında gölge sabaha göre nasıldı?', ['Daha kısaydı.', 'Daha uzundu.', 'Aynı boydaydı.'], 'Gölge sabah upuzundu, öğle arasında kısalmıştı.', GOLGE],
    ['anlama', 'Metne göre gölge neden değişti?', ['Güneş’in gökteki yeri değiştiği için', 'Direğin bahçedeki yeri değiştiği için', 'Defne yere çizgi çizdiği için'], 'Defne ile öğretmeni, Güneş’in yeri değiştikçe gölgenin de değiştiğini gördü.', GOLGE],
    ['sozcuk', 'Oya, daha önce kimsenin yapmadığı bir alet yaptı.\nOya gibi yeni şeyler bulan kişilere ne denir?', ['Mucit', 'Pilot', 'Ozan'], 'Yeni bir şey bulan kişiye mucit, bulduğu şeye icat denir.'],
    ['sozcuk', 'Selin büyüyünce uzaya gidip orada araştırma yapmak istiyor.\nSelin hangi mesleği düşünüyor?', ['Astronotluk', 'Kaptanlık', 'Makinistlik'], 'Uzaya giden kişilere astronot denir. Kaptan gemide, makinist trende çalışır.'],
    ['baglac', '“Tableti bütün gece şarj ettim … sabah ekranı açılmadı.”\nBoşluğa hangisi gelmelidir?', ['ama', 'çünkü', 'ile'], 'Şarj edince açılmasını beklerdik, tersi oldu. Beklenmeyen durumu “ama” ile anlatırız.'],
    ['baglac', '“Kaya şemsiyesini açtı … yağmur başlamıştı.”\nBoşluğa hangisi gelmelidir?', ['çünkü', 'ama', 'ile'], 'Yağmur, şemsiyeyi açmanın nedenidir. Nedeni “çünkü” ile söyleriz.'],
    ['zit', '“Büyüteç, küçük yazıları büyük gösterir.”\nBu cümledeki zıt anlamlı sözcükler hangileridir?', ['küçük – büyük', 'büyüteç – yazı', 'büyük – gösterir'], 'Küçük ile büyük birbirinin karşıtıdır.'],
    ['zit', '“Bulmaca ilk bakışta __zor__ görünüyordu.”\nAltı çizili sözcüğün zıt anlamlısı hangisidir?', ['kolay', 'uzun', 'yeni'], 'Zor olmayan bir iş kolaydır. Zor ile kolay zıt anlamlıdır.'],
    ['yazim', '“Ay bazı geceler neden ince görünür ( )”\nAyraç içine hangi işaret gelmelidir?', ['Soru işareti (?)', 'Nokta (.)', 'Ünlem işareti (!)'], '“Neden” sözcüğüyle bir şey soruluyor. Cümle soru işaretiyle biter.'],
    ['yazim', '“Deney için su ( ) tuz ve kaşık hazırladık.”\nAyraç içine hangi işaret gelmelidir?', ['Virgül (,)', 'Nokta (.)', 'Kesme işareti (’)'], 'Malzemeleri art arda sayarken aralarına virgül koyarız.'],
    ['grup', 'Hangisi geçmişte haber göndermek için kullanılırdı?', ['Posta güvercini', 'Cep telefonu', 'Görüntülü arama'], 'Eskiden kısa mektupları güvercinler taşırdı. Öbürleri günümüzde kullanılır.'],
    ['sira', 'Melis kuşlar için bir yemlik tasarlayacak.\nMelis önce hangisini yapmalıdır?', ['Yemliğin planını çizmek', 'Yemliği ağaca asmak', 'Yemliğin içine yem koymak'], 'Önce ne yapacağımızı düşünüp çizeriz. Yemlik bitince asılır ve içine yem konur.'],
    ['sira', 'yeni – Nisa – yaptı – robot – bir\nBu sözcüklerle kurulan anlamlı ve kurallı cümle hangisidir?', ['Nisa yeni bir robot yaptı.', 'Nisa yaptı bir yeni robot.', 'Yeni bir Nisa robot yaptı.'], 'Kurallı cümlede yapılan iş sonda söylenir: Nisa yeni bir robot yaptı.'],
    ['tahmin', '“Yıldızları Sayan Çocuk”\nBaşlığı bu olan metnin konusu hangisi olabilir?', ['Gökyüzünü merak eden bir çocuk', 'Denizde yüzmeyi öğrenen bir çocuk', 'Pazarda sebze satan bir çocuk'], 'Yıldızlar gökyüzünde görülür. Başlık bize gökyüzüyle ilgili bir ipucu verir.'],
  ],
  [
    ['anlama', 'Berk hangi soruna çözüm aradı?', ['Matarasının devrilmesine', 'Çantasının ağır olmasına', 'Defterlerinin yırtılmasına'], 'Matara devrilince defterler ıslanıyordu. Berk matarasını dik tutmak istedi.', MATARA],
    ['anlama', 'Berk’in yaptığı ilk bölme neden işe yaramadı?', ['Karton yumuşayıp yırtıldı.', 'Plastik kutu kırıldı.', 'Bölme çantaya sığmadı.'], 'İlk bölme kartondandı. Karton birkaç günde yumuşadı ve yırtıldı.', MATARA],
    ['anlama', 'Berk için hangisi söylenebilir?', ['Başarana kadar dener.', 'Sorununu hep başkası çözer.', 'İlk denemede vazgeçer.'], 'Karton yırtılınca Berk vazgeçmedi, plastik kutuyla yeniden denedi.', MATARA],
    ['sozcuk', '“Oyuncak arabanın __bataryası__ bitti. Şarj edince araba yeniden çalıştı.”\nAltı çizili sözcük neyi anlatır?', ['Enerji veren parçayı', 'Dönen tekerleği', 'Arabayı süren kişiyi'], 'Batarya, araca çalışması için enerji verir. Bitince şarj edilir.'],
    ['sozcuk', '“Dünya, Mars ve Venüs birer …”\nCümle hangi sözcükle tamamlanmalıdır?', ['gezegendir.', 'yıldızdır.', 'rokettir.'], 'Güneş’in çevresinde dolanan Dünya, Mars ve Venüs birer gezegendir.'],
    ['baglac', '“Defterim … kalemim çantamda duruyor.”\nBoşluğa hangisi gelmelidir?', ['ile', 'ama', 'çünkü'], '“İle” iki varlığı birbirine bağlar: defterim ile kalemim.'],
    ['baglac', 'Hangi cümlede “çünkü” doğru kullanılmıştır?', ['Işığı yaktı çünkü oda karanlıktı.', 'Işığı yaktı çünkü oda aydınlıktı.', 'Işığı yaktı çünkü perde maviydi.'], '“Çünkü” nedeni bildirir. Işığı yakmanın nedeni odanın karanlık olmasıdır.'],
    ['zit', '“Eskiden mektuplar yavaş ulaşırdı. Bugün iletiler … ulaşıyor.”\nBoşluğa “yavaş” sözcüğünün zıt anlamlısı olan hangi sözcük gelmelidir?', ['hızlı', 'sessiz', 'uzun'], 'Yavaş sözcüğünün zıt anlamlısı hızlıdır.'],
    ['zit', 'Hangi sözcükler zıt anlamlı değildir?', ['uzun – yüksek', 'açık – kapalı', 'ileri – geri'], 'Uzun sözcüğünün zıddı kısa, yüksek sözcüğünün zıddı alçaktır.'],
    ['yazim', 'Sonlarına işaret konmamış cümlelerden hangisi noktayla bitmelidir?', ['Mıknatıs demir çiviyi çekti', 'Mıknatıs hangi eşyaları çeker', 'Vay canına, ne güçlü mıknatıs'], 'İlk cümle bir olayı bildirir, noktayla biter. İkincisi soru sorar, üçüncüsü şaşkınlık anlatır.'],
    ['yazim', '“bilim şenliği ankara’da başladı.”\nBu cümlede hangi sözcükler büyük harfle başlamalıdır?', ['bilim ve ankara’da', 'şenliği ve ankara’da', 'bilim ve başladı'], '“Bilim” cümlenin ilk sözcüğüdür. Ankara ise bir şehrin adıdır.'],
    ['grup', 'Hangisini yalnız insan yapabilir, robot yapamaz?', ['Arkadaşını özlemek', 'Ağır yük taşımak', 'Müzik çalmak'], 'Robotlar yük taşıyabilir, müzik çalabilir. Özlemek ise insanın duygusudur.'],
    ['grup', 'Tabloda geçmişte ve bugün kullanılan araçlar var.\nSoru işaretinin yerine hangisi gelmelidir?', ['Otomobil', 'Kağnı', 'Fayton'], 'At arabası bir ulaşım aracıydı. Bugün onun yerine otomobil kullanıyoruz.', { kind: 'tablo', satirlar: [['Geçmişte', 'Bugün'], ['Gaz lambası', 'Elektrikli lamba'], ['At arabası', '?']] }],
    ['sira', 'ma – raş – a – tır\nBu heceler doğru sıralanırsa hangi sözcük oluşur?', ['araştırma', 'alıştırma', 'karıştırma'], 'Heceleri a, raş, tır, ma diye sıralarız: araştırma.'],
    ['tahmin', '“Denizin Dibindeki Sandık”\nBaşlığı bu olan metinde hangi olay geçebilir?', ['Dalgıcın eski bir sandık bulması', 'Çiftçinin tarladan buğday toplaması', 'Çocuğun karda kızakla kayması'], 'Başlıkta deniz ve sandık var. Denizin dibine dalgıçlar iner.'],
  ],
  [
    ['anlama', 'Robot Nokta hangi işi yapabiliyor?', ['Kitabın rafını göstermeyi', 'Çocukları tanıyıp güldürmeyi', 'Çocuklarla sohbet etmeyi'], 'Nokta, aranan kitabın rafını ekranında gösteriyor. Çocuklarla sohbet eden ise Suna Hanım.', NOKTA],
    ['anlama', 'Çocuklar komik kitapları neden Suna Hanım’a soruyor?', ['Suna Hanım onları tanıdığı için', 'Robotun ekranı bozulduğu için', 'Robot kutuları taşıdığı için'], 'Suna Hanım çocuklarla sohbet ediyor ve nelerden hoşlandıklarını biliyor.', NOKTA],
    ['anlama', 'Bu metinden hangi sonuç çıkarılır?', ['Robotlar işe yarar ama insanın yerini tutmaz.', 'Robotlar insanların bütün işlerini yapabilir.', 'Robotlar kütüphanede hiçbir işe yaramaz.'], 'Nokta birçok işe yardım ediyor. Ama çocukları tanıyıp kitap öneren Suna Hanım’dır.', NOKTA],
    ['sozcuk', '“Uzaya gönderilen …, hava durumu bilgilerini Dünya’ya ulaştırıyor.”\nBoşluğa hangi sözcük gelmelidir?', ['uydu', 'gezegen', 'pusula'], 'İnsanların uzaya gönderdiği, Dünya’nın çevresinde dolanan araçlara uydu denir.'],
    ['sozcuk', 'Bilim insanları burada deney yapıyor. Tüplerdeki sıvıları mikroskopla inceliyorlar.\nBurası neresidir?', ['Laboratuvar', 'Müze', 'Kütüphane'], 'Deney ve inceleme yapılan, özel araçları olan yere laboratuvar denir.'],
    ['baglac', '“Mira teleskobu kurdu ( 1 ) gökyüzüne baktı. Ay’ı göremedi ( 2 ) hava bulutluydu.”\nBoşluklara sırasıyla hangileri gelmelidir?', ['ve – çünkü', 'çünkü – ve', 'ama – ile'], 'Art arda yapılan iki işi “ve” bağlar. Bulutlu hava ise Ay’ı görememenin nedenidir.'],
    ['baglac', '“Model uçağımın kanadı kırıktı ama …”\nCümle nasıl tamamlanmalıdır?', ['yine de uçtu.', 'bu yüzden uçmadı.', 'çünkü düşmüştü.'], '“Ama” beklenmeyen durumu anlatır. Kanadı kırık uçağın uçmasını beklemeyiz.'],
    ['zit', 'Hangi cümlede zıt anlamlı iki sözcük vardır?', ['Ağır kutuyu hafif bir arabayla taşıdı.', 'Küçük kutuyu minik bir arabayla taşıdı.', 'Kırmızı kutuyu yeni bir arabayla taşıdı.'], 'Ağır ile hafif zıt anlamlıdır. Küçük ile minik ise birbirine yakın anlamdadır.'],
    ['zit', 'Ece’nin robotu, duyduğu sözcüğün zıt anlamlısını söylüyor.\nEce “boş” ve “kuru” derse robot sırayla ne söyler?', ['dolu – ıslak', 'dolu – sıcak', 'açık – ıslak'], 'Boş sözcüğünün zıddı dolu, kuru sözcüğünün zıddı ıslaktır.'],
    ['yazim', 'Hangi cümlede virgül doğru yerdedir?', ['Kutuya pil, kablo ve ampul koyduk.', 'Kutuya pil kablo, ve ampul koyduk.', 'Kutuya, pil kablo ve, ampul koyduk.'], 'Virgül, art arda sayılan malzemelerin arasına konur. “Ve” sözcüğünün yanında virgül kullanmayız.'],
    ['yazim', 'Hangi cümlenin sonuna soru işareti konmalıdır?', ['Uçaklar havada nasıl durur', 'Uçaklar havada çok hızlı gider', 'Uçakların nasıl uçtuğunu öğrendim'], 'İlk cümlede cevap bekleyen bir soru var. Son cümlede “nasıl” geçse de bir şey sorulmuyor.'],
    ['grup', 'Bir aşçı ile mutfak robotunun ortak yönü hangisi olabilir?', ['İkisi de hamur yoğurur.', 'İkisi de yemeğin tadını sever.', 'İkisi de yorulunca uyur.'], 'Makineler hamur yoğurabilir. Tat almak, sevmek ve uyumak makinelerin yapabileceği işler değildir.'],
    ['sira', '1. Filizin boyunu ölç.\n2. Fasulyeyi ıslak pamuğa koy.\n3. Boş kaba pamuk yerleştirip ıslat.\nDeney için doğru sıra hangisidir?', ['3 – 2 – 1', '2 – 3 – 1', '3 – 1 – 2'], 'Önce pamuk hazırlanır, sonra fasulye konur. Boy ölçmek için filizin çıkması gerekir.'],
    ['sira', 'gökyüzünü – Duru – izler – teleskopla\nBu sözcüklerle kurulan anlamlı ve kurallı cümle hangisidir?', ['Duru teleskopla gökyüzünü izler.', 'Duru izler teleskopla gökyüzünü.', 'Gökyüzünü izler Duru teleskopla.'], 'Kurallı cümlede yapılan iş sonda yer alır. Burada yapılan iş “izler” sözcüğüdür.'],
    ['tahmin', 'Bir metnin başlığı “Bahçedeki Küçük Dünya”dır. Metnin yanında bu görseller var.\nMetnin konusu ne olabilir?', ['Bahçedeki böcekleri incelemek', 'Uzaydaki gezegenleri incelemek', 'Bahçeye yeni bir ev yapmak'], 'Karınca, yaprak ve büyüteç, bahçedeki küçük canlıların inceleneceğini düşündürür.', { kind: 'images', imgs: ['magnifier', 'ant', 'leaf'] }],
  ],
  [
    ['anlama', 'Ertesi gün mutfakta neden karınca yoktu?', ['Kırıntı bahçeye konduğu için', 'Mutfağın kapısı kapandığı için', 'Karıncalar büyüteci gördüğü için'], 'Karıncalar kırıntıya gidiyordu. Kırıntı bahçeye konunca onlar da bahçede toplandı.', KARINCA],
    ['anlama', 'Toprak bu gözlemden ne öğrenmiş olabilir?', ['Karıncalar yiyeceğin olduğu yere gider.', 'Karıncalar yalnız mutfakta yaşar.', 'Karıncalar bahçeye hiç çıkmaz.'], 'Karıncalar kırıntı neredeyse orada toplandı. Demek ki yiyeceğe gidiyorlardı.', KARINCA],
    ['anlama', 'Toprak hangisini en son yaptı?', ['Gördüklerini yazdı.', 'Kırıntıyı bahçeye koydu.', 'Karıncaları büyüteçle izledi.'], 'Toprak önce karıncaları izledi, sonra kırıntıyı taşıdı. En sonunda gördüklerini defterine yazdı.', KARINCA],
    ['sozcuk', 'Hangisi bir icattır?', ['Kendi kendini sulayan saksı', 'Bahçede açan sarı papatya', 'Gökyüzünde parlayan yıldız'], 'İcat, insanın düşünüp yaptığı yeni şeydir. Papatya ve yıldız doğada kendiliğinden vardır.'],
    ['sozcuk', 'Hangi söz __meraklı__ bir çocuğa aittir?', ['“Bu saat nasıl çalışıyor?”', '“Bu saat orada dursun.”', '“Bana saatten söz etme.”'], 'Meraklı kişi öğrenmek ister ve soru sorar.'],
    ['baglac', 'Hangi cümlede bağlayan sözcük yanlış seçilmiştir?', ['Çok yorulmuştum çünkü dinlendim.', 'Çok yorulmuştum ama dinlenmedim.', 'Çok yorulmuştum ve uykum vardı.'], 'Dinlenmek, yorulmanın nedeni olamaz. Bu yüzden orada “çünkü” kullanılmaz.'],
    ['baglac', '“Sarp yarışmaya geç kaldı çünkü …”\nCümle nasıl tamamlanmalıdır?', ['otobüsü kaçırdı.', 'yarışmayı izledi.', 'yarışmayı kazandı.'], '“Çünkü” sözcüğünden sonra neden söylenir. Otobüsü kaçırmak geç kalmanın nedenidir.'],
    ['zit', 'Nil’in ilk çantası ağır ve dardı. İkinci çantasını bunun tam tersi olacak biçimde tasarladı.\nİkinci çanta nasıldır?', ['Hafif ve geniş', 'Hafif ve kısa', 'Eski ve geniş'], 'Ağır sözcüğünün zıddı hafif, dar sözcüğünün zıddı geniştir.'],
    ['zit', '“Robotum __uzun__ yolu __hızlı__ geçti.”\nAltı çizili sözcüklerin zıt anlamlıları kullanılırsa hangi cümle oluşur?', ['Robotum kısa yolu yavaş geçti.', 'Robotum kısa yolu sessiz geçti.', 'Robotum düz yolu yavaş geçti.'], 'Uzun sözcüğünün zıddı kısa, hızlı sözcüğünün zıddı yavaştır.'],
    ['yazim', 'Efe: Bu roketi kim yaptı ( )\nSu: Ablamla ben yaptık ( )\nAyraçlara sırasıyla hangi işaretler gelmelidir?', ['? ve .', '. ve ?', '! ve ?'], 'Efe soru soruyor, cümlesi soru işaretiyle biter. Su bilgi veriyor, cümlesi noktayla biter.'],
    ['yazim', 'Hangi cümlede yazım yanlışı yoktur?', ['Azra, Türkiye’nin haritasını çizdi.', 'Azra, türkiye’nin haritasını çizdi.', 'azra, Türkiye’nin haritasını çizdi.'], 'Azra kişi adı, Türkiye ülke adıdır. İkisi de büyük harfle başlar.'],
    ['grup', 'Eski bir sandıktan gaz lambası, plak ve kömürlü ütü çıktı.\nBu eşyaların ortak yönü hangisidir?', ['Geçmişte daha çok kullanılmaları', 'Haberleşmek için kullanılmaları', 'Elektrikle çalışan araçlar olmaları'], 'Bugün onların yerine elektrikli lamba, dijital müzik ve elektrikli ütü kullanıyoruz.'],
    ['sira', '1. Sorunu belirledi.\n2. Planını çizdi.\n3. …\n4. İcadını deneyip eksiğini düzeltti.\nMucit Mert’in üçüncü adımı hangisidir?', ['Parçaları birleştirdi.', 'Hangi sorunu çözeceğini aradı.', 'Düzelttiği icadı sergiledi.'], 'İcadı denemek için önce plana göre yapmak gerekir. Bu yüzden parçalar birleştirilir.'],
    ['tahmin', '“Pili Biten Robot”\nBaşlığı bu olan metinde hangi olay geçebilir?', ['Robotun yolun ortasında durması', 'Robotun bütün gün dans etmesi', 'Robotun yarışı en önde bitirmesi'], 'Pil robota enerji verir. Pili biten robot hareket edemez.'],
    ['tahmin', 'Bir metinde Ceylin, dedesinin bozuk radyosunun içini merak edip araştırıyor.\nBu metne en uygun başlık hangisidir?', ['Radyonun İçindeki Sır', 'Dedemin Güzel Bahçesi', 'Radyoda Çalan Şarkılar'], 'Metin, radyonun içini araştıran bir çocuğu anlatıyor. Başlık da bunu sezdirmelidir.'],
  ],
]
