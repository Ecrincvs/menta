/** 3. SINIF TÜRKÇE · 6. tema (Bilim Yolculuğu) ek soruları (sınırlar: docs/meb-kitaplar/analiz/turkce-3.md; metinler özgündür) */
import type { Gen } from '../generators/helpers'
import { cumle, dinle, dy, oku, sec, sira } from './kit'

export const TR3T6: Record<string, Gen[]> = {
  'tr3-t6-okuma-teleskop': [
    ...oku('Karıncaların Yolu|ant|Yaman bahçede tek sıra yürüyen karıncalar gördü. “Yollarını nasıl buluyorlar?” diye merak etti. Bir hafta boyunca aynı saatte bahçeye çıktı ve gördüklerini yazdı. Yağmurlu günde hiç karınca yoktu. Yaman notlarını sınıfta okudu. Öğretmeni, “İşte bir araştırmacı böyle çalışır.” dedi.', `
      Yaman araştırmasına nasıl başladı?|Merak edip soru sorarak|Notlarını okuyarak;Karınca toplayarak;Yağmuru bekleyerek|İlk adım, “Yollarını nasıl buluyorlar?” sorusudur.
      Yaman neden aynı saatte bahçeye çıktı?|Düzenli gözlem yapmak için|Oyun oynamak için;Çiçek sulamak için;Sabahları uykusu kaçtığı için|Her gün aynı saatte bakınca günleri karşılaştırabildi.
      Yaman’ın notlarına göre hangi gün karınca görülmedi?|Yağmurlu gün|İlk gün;Güneşli gün;Rüzgârlı gün|Metinde yağmurlu günde hiç karınca olmadığı yazar.`),
    ...sec(`
      Bilim insanı gördüklerini neden yazar?|Sonra inceleyebilmek için|Defteri bitirmek için;Yazısını güzelleştirmek için;Kalemini denemek için|Yazılan gözlem unutulmaz, yeniden incelenebilir.|notebook
      “Asya mikroskoptan baktı, sonra şaşkınlıkla arkadaşlarını çağırdı.” Asya ne yapmak istedi?|Gördüğünü paylaşmak|Mikroskobu saklamak;Arkadaşlarına kızmak;Eve dönmek|Arkadaşlarını çağırması, onların da görmesini istediğini gösterir.|microscope
      Hangi soru bir bilim merakını gösterir?|Gökkuşağı nasıl oluşur?|Silgimi kim almış olabilir?;Sıra bende mi?;Yemekte ne var?|Bilim, doğada olanların nedenini ve nasılını sorar.|rainbow
      “Işıklar sönünce daha çok yıldız gördük.” Bu cümleye göre yıldızları görmeyi ne zorlaştırır?|Çevredeki ışıklar|Gecenin karanlığı;Teleskobun camı;Yıldızların sayısı|Işıklar sönünce yıldızlar daha kolay görünmüş.
      Yıldızları anlatan bir hikâyede hangisi karakter olabilir?|Meraklı bir çocuk|Yaz gecesi;Dağ evi;Karanlık gökyüzü|Karakter, olayı yaşayan kişidir.
      “Zehra her gece Ay’a baktı, bıkmadı.” Zehra’nın hangi özelliği anlatılıyor?|Sabırlı olması|Çabuk sıkılması;Karanlıktan korkması;Unutkan olması|Uzun süre bıkmadan gözlem yapmak sabır ister.
      Merak ettiğin konuda kitap bulamadın. Araştırmayı nasıl sürdürürsün?|Bilen birine sorarak|Konuyu unutarak;Tahminimi doğru sayarak;Kitaplığı kapatarak|Bilgiye uzman kişilerden de ulaşabiliriz.
      “Teleskop icat edilince uzak gök cisimleri incelenmeye başlandı.” Bu cümle neyi anlatır?|Bir buluşun bilime katkısını|Teleskobun fiyatını;Gök cisimlerinin adlarını;Bir oyunun kuralını|Teleskop, uzayı tanımamıza yardım etmiştir.|telescope
      “Deniz deneyde yanıldı ama yeniden denedi.” Deniz’e hangi söz uyar?|Hata yapmak da öğretir.|Yanılan hemen bırakmalı.;Deney bir kez yapılır.;Deneyi başkası yapmalı.|Bilim insanları da deneye deneye öğrenir.|testtube
      “Bir gökbilimci Ay’a hiç gitmeden Ay’ı inceleyebilir.” Bunu nasıl yapar?|Teleskopla gözleyerek|Haritayı katlayarak;Gözlerini kapatarak;Pusulaya bakarak|Teleskop uzaktaki gök cisimlerini yakın gösterir.
      “Rüya’nın defterinde beş gece, beş ayrı Ay çizimi vardı.” Rüya neyi göstermek istemiştir?|Ay’ın görünüşünün değiştiğini|Defterinin kalın olduğunu;Ay’ın her gece aynı olduğunu;Beş tane Ay bulunduğunu|Çizimler farklıysa Ay’ın görünüşü geceden geceye değişmiştir.|crescent
      Bir gözlem metnine en uygun başlık hangisidir? Metin, salyangozun bir günde aldığı yolu anlatıyor.|Salyangozun Günlük Yolu|Denizin Büyük Dalgaları;Uçakların Hızı;Kış Uykusu|Başlık metnin konusunu yansıtır.|snail`),
  ],
  'tr3-t6-okuma-eatik': [
    ...oku('Pil Kavanozu|battery|Asel çekmecede bitmiş altı pil buldu. Ağabeyi, pillerin çöpe karışmaması gerektiğini söyledi. Asel boş bir kavanozun üstüne “Atık Pil” yazdı. Kavanozu apartmanın girişine koydu. Bir ayda komşular kavanozu doldurdu. Asel ile ağabeyi pilleri okuldaki atık pil kutusuna boşalttı ve kavanozu yeniden yerine koydu.', `
      Asel kavanozun üstüne neden yazı yazdı?|Ne için konduğu bilinsin diye|Kavanoz güzel görünsün diye;Yazısını geliştirsin diye;Kavanoz kaybolmasın diye|Yazıyı gören komşular kavanoza pil atacaklarını anladı.
      Asel kavanozu neden yeniden yerine koydu?|Pil toplamayı sürdürmek için|Kavanozu komşudan saklamak için;İçine su doldurmak için;Kapıyı tutmak için|Komşular yeni atık pillerini de getirebilsin istedi.
      Pil Kavanozu metninin ana fikri hangisidir?|Atıkları birlikte ayırabiliriz|Kavanozlar cam olur;Apartmanlar çok katlıdır;Çekmeceler düzenli olmalıdır|Bütün komşular pil toplamaya katılmıştır.`),
    ...sec(`
      Hangisi elektronik atıktır?|Bozuk bilgisayar|Kırık vazo;Eski gazete;Boş cam kavanozu|Elektrikle ya da pille çalışan bozuk aletler e-atıktır.|laptop
      “E-atık” sözündeki “e” neyin kısaltmasıdır?|elektronik|eski;ekmek;enerjik|E-atık, elektronik atık demektir.
      Hangisi e-atık değildir?|Muz kabuğu|Bozuk televizyon;Çalışmayan radyo;Eski kulaklık|Muz kabuğu elektronik bir alet değildir.|banana
      E-atıklar toprağa atılırsa ne olur?|Zararlı maddeler toprağa karışır|Toprak daha verimli olur;Atıklar birkaç günde yok olup gider;Orada yeni telefon yetişir|İçlerindeki zehirli maddeler toprağı kirletir.
      Çalışan ama artık kullanmadığın tablet için en iyi davranış hangisidir?|İhtiyacı olana vermek|Bahçeye gömmek;Çöp kutusuna atmak;Sobada yakmak|Çalışan alet yeniden kullanılırsa atık azalır.
      Boşluğu tamamla: “Atıkların işlenip yeniden kullanılmasına ___ denir.”|geri dönüşüm|gökyüzü;gözlem;güneş enerjisi|Geri dönüşüm doğal kaynakları korur.|recycle
      Okulda e-atık kampanyası için hangi afiş sözü uygundur?|Bozuk aletini çöpe değil, kutumuza at!|Haydi, aletlerini kır da gel!;Eski telefonunu denize bırak, kurtul!;Çöp kutusu her şeyi yutar!|Afiş, doğru davranışı kısa ve açık anlatmalıdır.
      “E-atıkların içinde yeniden işlenebilen değerli parçalar da vardır.” Bu cümleden ne çıkarırız?|Geri dönüşüm kazanç sağlar|E-atıklar evde saklanmalıdır;Bütün parçalar işe yaramazdır;E-atıklar doğada kaybolur|Değerli parçalar yeniden kullanılınca kaynaklar boşa gitmez.
      E-atıkları yakmak neden yanlıştır?|Zehirli gaz çıkardığı için|Çok ses çıkardığı için;Işığı az olduğu için;Uzun sürdüğü için|Çıkan zehirli gazlar havayı kirletir.|factory
      Doğa için hangi davranış yanlıştır?|Telefonu her ay değiştirmek|Bozulan aleti onartmak;Atık pili kutusuna atmak;Kâğıdı ayrı toplamak|Gereksiz yere yeni alet almak atığı artırır.
      Bir metinde e-atıkların zararları, sonra toplama yerleri anlatılıyor. Metnin konusu nedir?|Elektronik atıklar|Televizyon dizileri;Bilgisayar oyunları;Telefonun icadı|Konu, metinde sözü edilen şeydir.
      “Radyomuz bozuldu. Babam tamirciye götürdü, yeniden çalıştı.” Bu davranış neyi sağladı?|Yeni bir atığın oluşmamasını|Radyonun hemen çöpe gitmesini;Yeni radyo alınmasını;Radyonun küçülmesini|Onarılan alet atık olmaz.|radio`),
  ],
  'tr3-t6-atasozu': sec(`
    “Bakarsan bağ olur, …” Atasözünün devamı hangisidir?|bakmazsan dağ olur|bakmazsan göl olur;sularsan dal olur;bakmazsan yol olur|Emek verilen yer güzelleşir, bakılmayan yer bozulur.
    “Gülme komşuna, …” Atasözünün devamı hangisidir?|gelir başına|gider yoluna;güler sana;bakar yüzüne|Başkasının başına gelen bizim de başımıza gelebilir.
    “Güneş girmeyen eve doktor girer.” atasözü ne anlatır?|Güneş ışığı sağlığa iyi gelir|Doktorlar güneşi çok sever;Evin kapısı açık durmalıdır;Güneşte uzun süre kalmalıyız|Güneş alan evler daha sağlıklıdır.|sun
    “Öfkeyle kalkan zararla oturur.” Bu öğüde uyan çocuk hangisidir?|Kızınca önce sakinleşen Eren|Kızınca kapıyı çarpan Can;Kızınca oyuncağını kıran Ela;Kızınca arkadaşını iten Mert|Öfkeyle yapılan işin sonunda pişman olabiliriz.
    “Mina arı gibi çalışkan arkadaşlarıyla oturunca o da ders çalışmaya başladı.” Hangi atasözü uygundur?|Üzüm üzüme baka baka kararır.|Vakit nakittir.;Ak akçe kara gün içindir.;Güneş girmeyen eve doktor girer.|İnsan yanındaki arkadaşlarından etkilenir.|grapes
    “Vakit nakittir.” diyen biri bize ne öğütler?|Zamanımızı boşa harcamamayı|Paramızla yeni saat almayı;Çok geç uyumayı;Hızlı konuşmayı|Zaman para kadar değerlidir.|hourglass
    “Unumuz bitmişti, yan komşumuz bir kâse un verdi.” Hangi atasözü bu olaya uyar?|Komşu komşunun külüne muhtaçtır.|İşleyen demir ışıldar.;Vakit nakittir.;Üzüm üzüme baka baka kararır.|Komşular en küçük şeyde bile birbirine gerek duyar.|houses
    Duru her gün kumbarasına biraz para attı. Yıl sonunda istediği kitapları aldı. Hangi atasözünü söyleriz?|Damlaya damlaya göl olur.|Gülme komşuna, gelir başına.;Ağaç yaşken eğilir.;Komşu komşunun külüne muhtaçtır.|Küçük birikimler zamanla büyür.|coin
    Hangi söz bir atasözüdür?|Er olan ekmeğini taştan çıkarır.|Taşlar yola dizilmişti.;Ekmek çok sıcaktı.;Fırından iki sıcak ekmek aldım.|Atasözleri öğüt veren, kalıplaşmış sözlerdir.
    “Bir elin nesi var, …” Atasözünün devamı hangisidir?|iki elin sesi var|iki elin izi var;üç elin gücü var;iki elin işi var|Bu atasözü birlikte çalışmanın gücünü anlatır.|clap
    Atasözleri için hangisi doğrudur?|Söyleyeni belli değildir|Her gün yeniden yazılır;Yalnız masallarda geçer;Hep soru cümlesidir|Atasözleri geçmişten bugüne, dilden dile gelmiştir.
    “Atanın sanatı oğla mirastır.” sözüne uyan durum hangisidir?|Dedesinin mesleğini öğrenen torun|Kütüphaneye yeni üye olan çocuk;Her sabah koşan sporcu;Komşusunu ziyaret eden aile|Bu atasözünde miras, büyüklerden öğrenilen iştir.`),
  'tr3-t6-sirala': [
    ...sira(`
      Bir icadın ortaya çıkışını sırala.|Bir sorun fark edilir > Çözüm düşünülür > İlk örnek yapılır > Denenip geliştirilir|İcat bir gereksinimle başlar.|gear
      Kâğıttan uçak denemesini sırala.|Kâğıdı katla > Uçağı fırlat > Uçtuğu yeri ölç > Sonucu yaz|Ölçüm, uçak indikten sonra yapılır.
      Aydınlatmanın değişimini eskiden yeniye sırala.|Mum > Gaz lambası > Elektrikli ampul|Elektrikten önce mum ve gaz lambası kullanılırdı.|bulb
      Haberleşmeyi eskiden yeniye sırala.|Mektup > Ev telefonu > Cep telefonu|Haberler önce kâğıtla, sonra telefonla iletildi.
      Roketin yolculuğunu sırala.|Roket hazırlanır > Geri sayım yapılır > Roket havalanır > Uydu yörüngeye bırakılır|Uydu, roket uzaya çıkınca bırakılır.|rocket
      Bilim şenliğine katılmayı sırala.|Projeni seç > Malzemeni topla > Projeni hazırla > Şenlikte anlat|Anlatmak için önce proje hazır olmalıdır.
      Robotu çalıştırmayı sırala.|Parçaları birleştir > Pilini tak > Düğmesine bas > Hareketini izle|Pil takılmadan robot çalışmaz.|robot
      Tohum gözlemini sırala.|Tohumu ıslak pamuğa koy > Filizin çıkmasını bekle > Çıkan filizi ölç > Ölçtüğünü deftere yaz|Filiz ancak bekledikten sonra ölçülür.|seedling
      Not alarak okumayı sırala.|Metni oku > Önemli yerleri bul > Kısa notlar yaz > Notlarını gözden geçir|Önemli yerler bulunmadan not alınmaz.|memo
      Çamaşır makinesini kullanmayı sırala.|Çamaşırları makineye koy > Kapağını kapat > Düğmesine bas > Yıkananları as|Çamaşırlar yıkandıktan sonra asılır.
      Bir soru için kitap taramayı sırala.|Sorunu yaz > İçindekilere bak > İlgili sayfayı aç > Cevabı not al|İçindekiler bölümü doğru sayfayı buldurur.|openbook
      Hazırladığın konuşmayı sunmayı sırala.|Konunu tanıt > Düşünceni açıkla > Düşünceni özetle > Teşekkür et|Konuşmanın girişi, gelişmesi ve sonucu olur.|microphone`),
    ...sec(`
      “Alper önce gözlem yaptı, ardından deneyi kurdu, son olarak sonucu yazdı.” Gözlemden hemen sonra ne oldu?|Deney kuruldu|Sonuç yazıldı;Gözlem bitmedi;Alper uyudu|“Ardından” sözü ikinci adımı gösterir.
      Hangi iş deneyin en sonunda yapılır?|Sonucu arkadaşlara anlatmak|Malzemeleri masaya dizmek;Merak edilen soruyu bulmak;Deney önlüğünü giymek|Sonuç, deney bittikten sonra anlatılır.
      Sokak lambası yakıcısı, akşam lambaları yakardı. Sabah olunca ne yapardı?|Lambaları söndürürdü|Lambaları yeniden yakardı;Lambaları satardı;Yeni lamba icat ederdi|Gündüz ışığa gerek kalmadığı için sıradaki iş söndürmektir.`),
  ],
  'tr3-t6-cumle': [
    ...cumle(`
      Bilim insanları bu soruyu araştırdı.
      Robot süpürge odanın tozunu aldı.
      Minik kâşif büyük bir harita çizdi.`),
    ...sira(`
      Verilenlerle bir soru cümlesi oluştur.|Uzay > gemisi > saat > kaçta > kalkacak?|Soru işareti olan sözcük sona gelir.
      Verilenlerle bir soru cümlesi oluştur.|İlk > teleskobu > kim > yaptı?|Doğru cümle: “İlk teleskobu kim yaptı?”`),
    ...sec(`
      “Mucit, … bir araç yaptı.” Boşluğa hangi sözcük anlamca uyar?|kullanışlı|uykucu;tuzlu;gürbüz|Araç için “kullanışlı” denir.
      “uyduyu / uzaya / mühendisler / gönderdi” Bu sözcüklerle kurulan kurallı cümle hangisidir?|Mühendisler uyduyu uzaya gönderdi.|Uyduyu gönderdi uzaya mühendisler.;Gönderdi mühendisler uzaya uyduyu.;Uzaya uyduyu gönderdi mühendisler.|İşi bildiren “gönderdi” sözcüğü cümlenin sonundadır.|satellite
      “Deney tüpünü masaya şarkı koydum.” Fazla olan sözcük hangisidir?|şarkı|deney;masaya;koydum|“Şarkı” çıkarılınca cümle düzelir.|testtube
      “Gelecek yıl Ay’a bir araç gönderildi.” Bu cümle nasıl düzeltilir?|Gelecek yıl Ay’a bir araç gönderilecek.|Gelecek yıl Ay’a bir araç gönderilmişti.;Geçen yıl Ay’a bir araç gönderilecek.;Gelecek yıl Ay’a bir araç gönderdik.|“Gelecek yıl” henüz olmamış bir işi anlatır.
      “Telefonun pili bitince …” Cümleyi hangisi anlamlı tamamlar?|onu şarja taktım|sesini çok açtım;uzun uzun konuştum;fotoğraf çektim|Pili biten telefon çalışmaz, önce şarj edilir.|battery2
      “Merak eden çocuk yeni şeyler öğrenir.” cümlesinde öğrenen kimdir?|Merak eden çocuk|Yeni şeyler;Yeni bir öğretmen;Eski bir kitap|“Kim öğrenir?” sorusunu sorarız.
      Hangisi cümle değil, söz grubudur?|Uzaydaki parlak yıldızlar|Yıldızlar parlıyor.;Gökyüzü bu gece açık.;Yıldızları saydık.|Söz grubu bir yargı bildirmez, tamamlanmamıştır.|star
      “Deney” ve “gözlük” sözcükleri hangi cümlede yerindedir?|Deneyde koruyucu gözlük taktım.|Gözlük deneyi yemeğe kattı.;Deney gözlüğü uykuya yatırdı.;Gözlük içip deney giydim.|Deneyde gözümüzü korumak için gözlük takarız.|lab
      “… yeni bir alet icat etti.” İşi yapan kişiyi bildirmek için boşluğa ne gelir?|Mucit|Dün;Yavaşça;Orada|“Mucit” kişiyi bildirir. Öbürleri zaman, durum ve yer bildirir.
      “Bilgisayar çalışıyor hızlı çok.” Bu cümlenin kurallı yazılışı hangisidir?|Bilgisayar çok hızlı çalışıyor.|Çok bilgisayar hızlı çalışıyor.;Hızlı bilgisayar çalışıyor çok.;Çalışıyor çok hızlı bilgisayar.|“Çok” sözcüğü “hızlı” sözcüğünden önce, yapılan iş en sonda söylenir.|laptop`),
  ],
  'tr3-t6-dogru-yanlis': [
    ...dy(`
      +Çamaşır makinesi hayatımızı kolaylaştırır.|Eskiden çamaşırlar elde yıkanırdı, şimdi bu işi makine yapıyor.
      -Robotların hepsi iki kollu ve iki bacaklıdır.|Robot süpürge gibi farklı biçimde robotlar da vardır.`, 'robot'),
    ...sec(`
      Pîrî Reis hakkında hangisi doğrudur?|Denizci ve haritacıydı|Uzaya giden astronottu;Masal yazarıydı;Futbolcuydu|Pîrî Reis çizdiği haritalarla tanınır.|map
      Eski mesleklerle ilgili hangisi yanlıştır?|Uyandırıcı, insanları telefonla uyandırırdı|Buz satıcısı buz satardı;Lamba yakıcısı sokakları aydınlatırdı;Uyandırıcı kapıları çalardı|Uyandırıcılık, telefon yaygınlaşmadan önce yapılırdı.
      Hangi eşleştirme yanlıştır?|astronot: deniz altında çalışan|gökbilimci: gökyüzünü inceleyen;haritacı: harita çizen;mühendis: makine tasarlayan|Astronot uzaya giden kişidir.
      Trafik lambası için hangisi doğrudur?|Ne zaman geçeceğimizi gösterir|Yağmurda ıslanan yolu kurutur;Sokağın adını söyler;Otobüse bilet satar|Yeşil yaya ışığını bekler, sonra dikkatle geçeriz.|trafficlight
      Onur, “Uçak denizde yüzen bir araçtır.” dedi. Bu cümlenin doğrusu nedir?|Uçak havada uçan bir araçtır.|Uçak rayda giden bir araçtır.;Uçak toprağı kazan bir araçtır.;Uçak buzda kayan bir araçtır.|Denizde yüzen araçlar gemi ve teknelerdir.|airplane
      “Doğru söyleyeni dokuz köyden kovarlar.” için hangisi doğrudur?|Bir atasözüdür|Bir haber başlığıdır;Bir dilekçe sözüdür;Bir bilmecedir|Kalıplaşmış, geçmişten gelen bir sözdür.
      Hangi cümlede doğru bilgi vardır?|Deneyde sonuç yazılır.|Deneyde yalnızca masal anlatılır.;Deney, gözler kapalı yapılır.;Deney hiçbir zaman yinelenmez.|Sonuç yazılırsa başkaları da ondan yararlanır.
      Genel ağda bulduğumuz bilgi için hangisi yanlıştır?|Her bilgi kesin doğrudur|Kaynağına bakılır;Başka kaynakla karşılaştırılır;Bir büyüğe sorulur|Genel ağda yanlış bilgiler de olabilir.
      Hangi iki bilgi birbirine uymaz?|Mucit icat yapar. Mucit hiç merak etmez.|Kâşif gezer. Kâşif yeni yer bulur.;Astronot eğitim alır. Astronot uzaya gider.;Haritacı ölçer. Haritacı çizer.|İcat yapmak merakla başlar.
      Bu bilgilerden hangisi günümüz için doğrudur?|Uydular uzaydan görüntü gönderir|Mektup yalnız atla taşınır;Buz satıcıları her sokaktadır;Sokakları mumla aydınlatırız|Uydular günümüzün teknolojisidir.|satellite`),
  ],
  'tr3-t6-hangi-isaret': sec(`
    Hangi cümlenin sonunda soru işareti olmalıdır?|Robotun pili ne zaman bitti|Robotun pili dün bitti;Robotun pilini değiştirdim;Keşke robotum olsa|“Ne zaman” sözü soru sorar.
    “Eyvah ( ) Deney tüpü devrildi ( )” Ayraçlara sırayla ne gelir?|! ve .|. ve ?;? ve !;, ve ?|“Eyvah” korku bildirir, ikinci cümle bir olayı anlatır.|testtube
    “Festivalde robotlar ( ) roketler ve uydular sergilendi.” Ayraca ne gelir?|Virgül (,)|Soru işareti (?);Nokta (.);Ünlem işareti (!)|Sıralanan varlıklar virgülle ayrılır.
    Hangi cümle şaşkınlık bildirdiği için ünlemle biter?|Aa, yıldız kaydı|Yıldızlar uzaktadır;Yıldızlar neden parlar;Yıldızları çizdim|“Aa” şaşkınlık sözüdür.|shootingstar
    “Uzaya kim gidecek.” cümlesinde hangi işaret düzeltilmelidir?|Nokta, soru işareti olmalı|Nokta, ünlem işareti olmalı;Başa ünlem gelmeli;Nokta silinmeli|“Kim” sözcüğü soru sorar.|rocket
    “Anneciğim ( ) teleskobumu gördün mü?” Ayraca hangi işaret gelir?|Virgül (,)|Nokta (.);Üç nokta (...);İki nokta (:)|Seslenme sözünden sonra virgül gelir.
    Hangi cümlede nokta gereken yerdedir?|Uydu Dünya’nın çevresinde döner.|Uydu neyin çevresinde döner.;Hangi uydu daha hızlı döner.;Uydu ne zaman döndü.|Bildiren cümle noktayla biter, öbürleri soru cümlesidir.
    “Pîrî Reis’in haritasını gördüm.” Bu cümledeki kesme işaretinin görevi nedir?|Özel isme gelen eki ayırmak|Cümleyi sona erdirmek;Soru sormak;Sıralanan sözcükleri ayırmak|Özel isimlere gelen ekler kesme işaretiyle ayrılır.|map
    “Okulumuzun 3 ( ) bilim şenliği yarın başlıyor.” Üçüncü demek için sayıdan sonra ne gelir?|Nokta (.)|Soru işareti (?);Ünlem işareti (!);Kesme işareti (’)|Sıra bildiren sayıdan sonra nokta konur: 3. bilim şenliği.`),
  'tr3-t6-dogru-yazim': sec(`
    Hangi cümlede gezegen adı doğru yazılmıştır?|Bu akşam Mars’ı gözledik.|Bu akşam mars’ı gözledik.;Bu akşam Marsı gözledik.;Bu akşam marsı gözledik.|Gezegen adları özel isimdir, gelen ek kesmeyle ayrılır.|planet
    “Bu kitabı Ece Toprak yazdı.” Hangi sözler bir kişinin adıdır?|Ece Toprak|Bu kitabı;Toprak yazdı;kitabı Ece|Ad da soyad da büyük harfle başlar.
    “Yarın Çocuk Bilim Festivali başlıyor.” Festivalin adı neden büyük harflidir?|Belirli bir etkinliğin adı olduğu için|Cümlenin ortasında yer aldığı için;Üç sözcükten oluştuğu için;Yarın başlayacağı için|Özel etkinlik adları büyük harfle başlar.
    “Mucit yeni bir Robot yaptı.” Bu cümlede yanlış olan nedir?|“Robot” küçük harfle başlamalı|“Mucit” küçük harfle başlamalı;“yaptı” büyük harfle başlamalı;“yeni” büyük harfle başlamalı|“Robot” özel isim değildir.|robot
    Hangisinde ülke adı doğru yazılmıştır?|Japonya’dan bir robot geldi.|japonya’dan bir robot geldi.;Japonyadan bir robot geldi.;Japonya-dan bir robot geldi.|Ülke adı büyük harfle başlar, ek kesmeyle ayrılır.
    “uydumuz çalışıyor. herkes sevindi.” Kaç harf büyük yazılmalıdır?|2|1;3;4|İki cümle var, ikisinin de ilk harfi büyük olur.
    Hangi cümlede hem cümle başı hem şehir adı doğru yazılmıştır?|Gemi Antalya’dan ayrıldı.|Gemi antalya’dan ayrıldı.;Gemi Antalyadan ayrıldı.;gemi Antalya’dan ayrıldı.|Cümle başı ve şehir adı büyük harfle başlar, şehir adına gelen ek kesmeyle ayrılır.|ship
    Hangisi cümle ortasında küçük harfle yazılır?|teleskop|Venüs;Zehra;Karadeniz|Teleskop bir alet adıdır, özel isim değildir.
    “Ankara Bilim Merkezi bugün açıldı.” Bu cümlede kaç sözcük büyük harfle başlar?|3|1;2;4|Ankara, Bilim ve Merkezi sözcükleri özel adın parçasıdır.
    Hangi yazıda yanlış yoktur?|Elif Ay’ı inceledi.|Elif ay’ı inceledi.;elif Ay’ı inceledi.;Elif Ayı inceledi.|“Ay” burada gök cisminin özel adıdır, eki kesmeyle ayrılır.|moon
    Robotuna “minik kâşif” adını veren çocuk bu adı nasıl yazmalıdır?|Minik Kâşif|minik Kâşif;Minik kâşif;minik kâşif|Verilen özel adın her sözcüğü büyük harfle başlar.
    Yeni cümleye doğru başlayan hangisidir?|Deney bitti. Herkes alkışladı.|Deney bitti. herkes alkışladı.;deney bitti. Herkes alkışladı.;Deney bitti, Herkes alkışladı.|Noktadan sonraki sözcük büyük harfle başlar.`),
  'tr3-t6-iki-nokta': sec(`
    “Gözüm uykudan kapanıyor, ama belgesel çok güzel ( )” Sözü bitirmeden susarsa sona ne gelir?|Üç nokta (...)|İki nokta (:);Kesme işareti (’);Eğik çizgi (/)|Yarım kalan söz üç noktayla gösterilir.
    Hangisinde iki nokta yerindedir?|Şunları aldım: kalem, pil, kâğıt.|Şunları: aldım kalem, pil, kâğıt.;Şunları aldım kalem: pil, kâğıt.;Şunları aldım kalem, pil: kâğıt.|İki nokta sıralamanın hemen önündedir.
    Yay ayraç ( ) hangi cümlede doğru kullanılmıştır?|Atlas (harita kitabı) masadaydı.|Atlas harita (kitabı masadaydı).;Atlas harita kitabı (masadaydı.;(Atlas harita) kitabı masadaydı.|Ek açıklama yay ayraç içine yazılır.
    “Festival günü: 10/06” Buradaki eğik çizgi neyi ayırır?|Gün ile ayı|Sınıf ile şubeyi;Soru ile cevabı;Ad ile soyadı|Sayılar gün ve ay olarak ayrılmıştır.|calendar
    “Öğretmen dedi ki ( ) Yarın deney yapacağız.” Bu cümlede boşluğa ne gelir?|İki nokta (:)|Eğik çizgi (/);Üç nokta (...);Kısa çizgi (-)|“Dedi ki” sözünden sonra aktarılacak söz gelir.
    “Kitapları, haritaları, uyduları ( )” Liste daha uzayacaksa sona hangi işaret gelir?|Üç nokta (...)|Kesme işareti (’);İki nokta (:);Soru işareti (?)|Üç nokta, benzer örneklerin sürdüğünü gösterir.
    “Bilgisayar” sözcüğü satıra sığmadı, “bilgi” yukarıda, “sayar” aşağıda kaldı. “Bilgi”den sonra ne konur?|Kısa çizgi (-)|İki nokta (:);Üç nokta (...);Eğik çizgi (/)|Satır sonunda bölünen sözcüğe kısa çizgi konur.
    Hangi listede iki nokta gereksizdir?|Annem: çok güzel yemek yaptı.|İhtiyaçlar: su, ekmek, süt.;Kural: sırayı bekleyin.;Seçenekler: çay, süt.|Annem sözünden sonra açıklama başlamıyor, iki nokta gereksizdir.
    “Uydu (gezegenin çevresinde dönen araç) fırlatıldı.” Yay ayraç içindeki söz ne işe yarar?|Sözcüğü açıklar|Soru sorar;Sözü yarım bırakır;Cümleyi bitirir|Ek açıklamalar yay ayraç içine yazılır.|satellite
    “- Robot çalıştı mı?” Satırın başındaki çizgi neyi gösterir?|Birinin konuşmaya başladığını|Sözcüğün ikiye bölündüğünü;Sözün yarım kaldığını;Bir sıralama yapıldığını|Bu, konuşma çizgisidir. Söylenen sözün başına konur.
    İki noktadan sonra ne gelmesini bekleriz?|Açıklama ya da örnekler|Yeni bir sayfanın başı;Yalnızca bir sayı;Bir çizim|İki nokta, okura arkasında bilgi olduğunu haber verir.
    “Üç mucit konuştu ( ) Alp, Naz ve Rüzgâr.” Boşluğa hangi işaret gelir?|İki nokta (:)|Virgül (,);Üç nokta (...);Ünlem işareti (!)|Adların açıklanacağını bildirir.
    “Evden çıktım, okula vardım ve ...” Okur, üç noktayı görünce ne düşünür?|Olayın devamı var|Olay burada bitti;Bir soru soruldu;Bir liste başlıyor|Üç nokta, anlatımın tamamlanmadığını gösterir.`),
  'tr3-t6-dinle-gokyuzu': [
    ...dinle('Çatıdaki Köşe|star2|Dedem çatı katına küçük bir gözlem köşesi kurdu. Köşede bir dürbün, bir yıldız haritası ve iki sandalye var. Hava açık olunca kuzenim Lale ile çıkıyoruz. Dedem yıldızların adlarını söylüyor, biz haritada buluyoruz. Dün gece bulutlar göğü kapladı. Biz de dedemin yıldız masallarını dinledik.', `
      Çatıdaki Köşe metninin konusu nedir?|Gökyüzünü gözledikleri köşe|Bulutların nasıl oluştuğu;Sandalyelerin yapılışı;Lale’nin okul yolu|Metin, dedenin kurduğu gözlem köşesini anlatır.
      Çatıdaki Köşe metninde dün gece neden masal dinlediler?|Bulutlar yıldızları kapattığı için|Dürbün ile harita kaybolduğu için;Lale o gece gelmediği için;Dedesi yorgun olduğu için|Yıldızlar görünmeyince gözlem yapamadılar.`),
    ...sec(`
      Bilmece: “Gökte açar, renkleri var, yağmurdan sonra köprü kurar.” Bu nedir?|Gökkuşağı|Bulut;Ay;Yıldırım|Yağmur ve güneş birlikte olunca gökkuşağı görülür.
      Bilmece: “Pamuk gibiyim, gökte gezerim, bazen yağmur taşırım.” Ben kimim?|Bulut|Güneş;Yıldız;Roket|Yağmur bulutlardan yağar.
      Bilmece: “Kuş değilim, uçarım. Karnımda yolcu taşırım.” Ben kimim?|Uçak|Balon;Uydu;Kuyruklu yıldız|Yolcu taşıyan hava aracı uçaktır.
      Bir metin yıldızları, Ay’ı ve gezegenleri anlatıyor. Bu metnin konusu hangisidir?|Gökyüzü|Deniz;Orman;Şehir|Üçü de gökyüzünde görülür.
      Dinlediğimiz metnin konusunu bulmak için hangi soruyu sorarız?|Metin neyi anlatıyor?|Metin kaç satır?;Kim okudu?;Harfler büyük mü?|Konu, metinde anlatılan şeydir.|ear
      “Gündüz yıldızları göremeyiz, ama onlar gökyüzündedir.” Bunu dinleyen çocuk ne anlar?|Yıldızlar gündüz de vardır|Yıldızlar gündüz yok olur;Yıldızlar yalnız yazın çıkar;Yıldızlar yere düşer|Söz, görünmeseler de yerlerinde olduklarını anlatıyor.
      Anlatıcı “parlak, yuvarlak, geceleri görünür” dedi. En çok neyi anlatmış olabilir?|Ay’ı|Güneş’i;Ağacı;Balığı|Güneş gece görünmez, yuvarlak olan Ay’dır.
      “Kedi pencereye çıktı, gökyüzüne baktı. Sonra yıldızları saydı.” Bu metnin en uygun başlığı hangisidir?|Yıldız Sayan Kedi|Uyuyan Köpek;Yağmurlu Sokak;Kedinin Yemeği|Başlık, anlatılan olayı yansıtır.|cat
      Dinlerken “Bugün hava kapalı.” sözünü duydun. Bu geceyle ilgili tahminin ne olur?|Yıldızları görmek zor olacak|Yıldızlar daha parlak olacak;Ay gündüze kalacak;Güneş gece doğacak|Kapalı hava, bulutların göğü örttüğünü gösterir.
      Dinlediğin metni arkadaşına anlatıyorsun. Hangi bilgiyi en önce verirsin?|Metnin neyi anlattığını|Okuyanın ses tonunu;Metnin kaç dakika sürdüğünü;Dinlerken oturduğun yeri|Dinleyen önce konuyu bilmek ister.
      “Yıldız kayarken dilek tuttuk.” Bu cümleyi dinleyen biri zamanı nasıl tahmin eder?|Gece|Öğle;Sabah;Öğleden sonra|Yıldız kayması en çok karanlıkta görülür.|shootingstar
      “Gökyüzü yorganım, yıldızlar yastığım.” Bu sözü söyleyen kişi ne yapıyor olabilir?|Açık havada kamp|Sınıfta ders;Mutfakta yemek;Denizde yüzme|Yorgan ve yastık, gökyüzü altında uyumayı anlatır.|camping`),
  ],
  'tr3-t6-dinleme-yontem': [
    ...sec(`
      “Dinlerken parmak kaldırıp soru sorabilirim.” Bunu diyen hangi yöntemi anlatıyor?|Katılımlı dinleme|Katılımsız dinleme;Not alarak dinleme;Göz atarak okuma|Katılımlı dinlemede soru sorar, düşüncemizi söyleriz.|raisedhand
      Efe tarihleri, adları ve önemli sözcükleri deftere yazıyor. Efe hangi yöntemi kullanıyor?|Not alarak dinleme|Katılımsız dinleme;Göz atarak okuma;İşaretleyerek okuma|Dinlerken yazılan kısa bilgiler nottur.|memo
      Hangi durumda katılımsız dinleme uygundur?|Tiyatroda oyunu izlerken|Tartışmada söz isterken;Tarifi yazarken;Konuşmacıya soru sorarken|Tiyatroda konuşmadan, yalnızca oyuna odaklanırız.|theater
      Hangisi bir dinleme yöntemi değildir?|İşaretleyerek okuma|Katılımlı dinleme;Not alarak dinleme;Katılımsız dinleme|İşaretleyerek okuma, metni okurken kullanılır.
      Müze görevlisi “Sorularınızı sonra alacağım.” dedi. Şimdi hangi davranış doğrudur?|Sormayı sona bırakmak|Hemen soru sormak;Yanındakiyle konuşmak;Müzeden çıkmak|Konuşmacının isteğine uyarız.
      Arkadaşın üzgün olduğunu anlatıyor. Onun duygusunu anlamak için nasıl dinlersin?|Kendimi onun yerine koyarak|Konuşurken sözünü keserek;Başka şeyler düşünerek;Söylediklerini sayarak|Empati kurarak dinlemek, karşımızdakinin duygusunu anlamaktır.|heart
      Tartışma saatinde herkes görüşünü söylüyor. Hangi yöntem uygundur?|Katılımlı dinleme|Katılımsız dinleme;Göz atarak okuma;Sessiz okuma|Söz alıp görüşümüzü paylaşacağımız için katılırız.
      “Radyodaki uzay haberini dinleyip sınıfta anlatacağım.” diyen çocuk dinlerken ne yapmalıdır?|Kısa notlar almalı|Radyoyu kapatmalı;Haberi uydurmalı;Arkadaşıyla konuşmalı|Notlar, bilgileri sınıfa doğru taşımasını sağlar.|radio
      Not alarak dinlerken hangisi doğrudur?|Önemli sözcükleri yazmak|Her sözü yazmaya çalışmak;Hiç yazmamak;Konuşanı durdurmak|Kısa not, dinlemeyi kaçırmamızı önler.
      Katılımlı dinlemede soru sormanın doğru yolu hangisidir?|Söz alıp sıramızı beklemek|Hep birlikte konuşmak;Konuşanın sözünü kesmek;Soruyu yanımızdakine sormak|Uygun zamanda söz alınca konuşma bölünmez.
      “Şarkıyı gözlerimi kapatıp sadece dinledim.” Bu hangi dinleme yöntemine örnektir?|Katılımsız dinleme|Katılımlı dinleme;Not alarak dinleme;İşaretleyerek okuma|Konuşmadan, yalnızca dinleyerek odaklanmıştır.|headphone`),
    ...sira(`
      Bir söyleşiyi katılımlı dinlemeyi sırala.|Konuşmacıyı dinle > Aklına gelen soruyu düşün > Söz iste > Sorunu sor|Önce dinler, sözü alınca sorarız.
      Not alarak dinlemeyi sırala.|Kalem ve defteri hazırla > Dikkatle dinle > Önemli bilgileri yaz > Notlarını oku|Notlar dinlerken yazılır, sonra okunur.`),
    ...dy(`
      -Uygun dinleme yöntemi her konuda aynıdır.|Konu ve amaç değişince yöntem de değişir.`),
  ],
  'tr3-t6-yontem-neden': sec(`
    Naz soru sormadan yalnızca dinledi. Seçimini nasıl açıklar?|Olayı kaçırmak istemedim.|Tüm bilgileri yazmak istedim.;Görüşümü söylemek istedim.;Konuşmacıyla tartışmak istedim.|Katılımsız dinleyen, anlatılana odaklanmak ister.
    Onur’un notları karışıktı, kendisi bile okuyamadı. Bir dahaki sefere ne yapmalı?|Kısa ve düzenli yazmalı|Hiç dinlememeli;Her sözü eksiksiz yazmalı;Defterini atmalı|Düzenli not sonra işimize yarar.
    Can, “Hem dinledim hem soru sordum.” dedi. Bu yöntem ona ne kazandırdı?|Anlamadığını öğrendi|Dinlemekten kurtuldu;Defteri boş kaldı;Uyumayı başardı|Soru sormak, anlaşılmayanı açıklar.
    Dinlediğin tarif çok uzundu ve malzemeyi unuttun. Hangi yöntem bunu önlerdi?|Not alarak dinleme|Katılımsız dinleme;Göz atarak okuma;Sessiz kalmak|Yazılan malzemeler unutulmaz.|memo
    Hangi açıklama seçilen yöntemle uyumlu değildir?|Not aldım, çünkü yazmayı unuttum.|Soru sordum, çünkü merak ettim.;Sessizce dinledim, çünkü masaldı.;Not aldım, çünkü sınav vardı.|Yazmayı unutan kişi not almış olamaz.
    Bir kişi yönteminin nedenini söyleyince neyi anlarız?|Hangi amaçla dinlediğini|Kaç yaşında olduğunu;Evinin yerini;Sesinin yüksekliğini|Neden, amacı ortaya koyar.
    Derya’nın sınavı yarın. Bugünkü anlatımı nasıl dinlemesi daha yararlıdır, neden?|Not alarak, akşam tekrar etmek için|Katılımsız, hiç yazı yazmamak için;Göz atarak, dersi çabuk bitirmek için;Katılımlı, konuyu değiştirmek için|Notlarıyla akşam yeniden çalışabilir.
    Ilgaz masalda sürekli soru sordu, arkadaşları olayı kaçırdı. Hangi yöntem daha uygundu?|Katılımsız dinleme|Katılımlı dinleme;Not alarak okuma;İşaretleyerek okuma|Masalda yalnızca dinlemek olayı bütünüyle duymayı sağlar.
    “Ben not aldım, arkadaşım soru sordu.” İki çocuk için ne söyleriz?|Amaçları farklı olabilir|Biri yanlış yaptı;İkisi de dinlemedi;Yöntem önemli değil|Aynı konuşmada amaca göre farklı yöntem seçilebilir.
    Sınıfça bir yöntem seçeceksiniz, görüşler ayrı. En uygun yol nedir?|Nedenleri dinleyip ortak karar vermek|En yüksek sesle konuşanın dediğini yapmak;Hiç dinlememek;Herkesi susturmak|Tercihlere saygı gösterip birlikte karar veririz.|friends
    Hangi cümle yöntemin yararını anlatır?|Not alınca konuyu kolayca hatırladım.|Not defterim kırmızıydı.;Not defterimi evde, masada unuttum.;Konuşma saat ikideydi.|Yarar, yöntemin bize ne kazandırdığıdır.
    Bir yöntemden memnun kalmadın. Bir sonraki dinlemede ne yaparsın?|Başka yöntem denerim|Dinlemekten vazgeçerim;Konuşmacıyı suçlarım;Hep aynısını sürdürürüm|Dinlemeyi değerlendirmek bizi geliştirir.
    Cümleyi tamamla: “Soru sorarak dinledim, bu sayede …”|merak ettiğimi öğrendim|konuşmayı hiç duymadım;notlarımı kaybettim;masal erken bitti|“Bu sayede” sözünden sonra yöntemin yararı gelir.
    Ayla: “Kursta not aldım.” Öğretmeni: “Neden?” Ayla’nın en açık cevabı hangisidir?|Adımları evde yineleyeceğim.|Kalemim çok güzel yazıyor.;Defterim boş duruyordu.;Yanımdaki de yazıyordu.|İyi bir neden, amacı açıkça söyler.`),
}
