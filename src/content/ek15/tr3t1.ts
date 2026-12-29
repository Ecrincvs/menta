/** 3. SINIF TÜRKÇE · 1. tema (Değerlerimizle Yaşıyoruz) ek soruları (sınırlar: docs/meb-kitaplar/analiz/turkce-3.md §3; metinler özgündür) */
import type { Gen } from '../generators/helpers'
import { cumle, dinle, dy, kesme, oku, sec, sira } from './kit'

export const TR3T1: Record<string, Gen[]> = {
  'tr3-t1-okuma-kapi': [
    ...oku('Kapalı Defter|notebook|Doruk, salondaki masanın üstünde ablası Melis’in günlüğünü gördü. Melis onu orada unutmuştu. Doruk içinde yazanları merak etti ama kapağını açmadı. Defteri ablasının odasına götürdü ve “Bunu salonda buldum, içine bakmadım.” dedi. Melis rahat bir nefes aldı. O akşam kendi isteğiyle kardeşine günlüğünden komik bir gezi yazısı okudu.', `
      Doruk günlüğü nerede buldu?|Salondaki masada|Okul çantasında;Mutfak dolabında;Bahçedeki bankta|Günlük, salondaki masanın üstünde unutulmuştu.
      Melis neden rahat bir nefes aldı?|Günlüğü okunmadığı için|Ödevi bittiği için;Gezi iptal olduğu için;Yeni defter aldığı için|Günlük özeldir. Doruk içine bakmadan getirmişti.
      Melis’in akşam yazısını okuması neyi gösterir?|Kardeşine güvendiğini|Kardeşine kızdığını;Uykusuz kaldığını;Yazısını hiç beğenmediğini|Özeline saygı gösterilen kişi karşısındakine güvenir.
      Kapalı Defter metninin ana fikri nedir?|Özel eşyaya izinsiz bakılmaz|Her gün günlük yazılmalıdır;Geziler çok komik geçer;Defterler hep masada durmalıdır|Doruk merak etti ama ablasının özeline saygı gösterdi.`),
    ...sec(`
      “Arda, serviste yer açan Selim’e teşekkür etti. Selim bütün gün neşeliydi.” Bu metnin ana fikri nedir?|Küçük bir teşekkür insanı mutlu eder|Servise herkesten önce binilmelidir;Yer kapmak eğlenceli bir oyundur;Neşeli insanlar servise biner|Metin, teşekkürün Selim’i nasıl sevindirdiğini anlatıyor.
      “Kütüphanede herkes fısıltıyla konuşuyor, kimse kimseyi rahatsız etmiyordu.” Bu metnin konusu nedir?|Kütüphanede saygılı davranmak|Kütüphaneden ödünç kitap almak;Kitapların nasıl basıldığı;Sınıfta şarkı söylemek|Konu, metinde sözü edilen şeydir.
      “Nil, hasta arkadaşı geri kalmasın diye ona her gün ders notu yazdı.” Bu metne hangi başlık uygun olur?|Dostluk Notları|Uzun Tatil;Kayıp Kalem;Yağmurlu Gün|Başlık, metnin anlattığı arkadaşlıkla ilgili olmalıdır.
      “Dedem konuşurken söze girmedim, bitirmesini bekledim.” Bu cümlede hangi değer anlatılıyor?|Saygı|Tutumluluk;Merak;Cesaret|Birinin sözünü kesmemek ona saygı göstermektir.
      Hangisi bir metnin ana fikri olabilir?|İzin istemek güveni artırır.|Kapının rengi maviydi.;Melis o gün odasında oturuyordu.;Saat tam beş olmuştu.|Ana fikir verilmek istenen düşüncedir. Öbürleri yalnızca ayrıntıdır.
      Bir metnin konusunu bulmak için hangi soruyu sorarız?|Metinde ne anlatılıyor?|Metin kaç satırdan oluşuyor?;Kitap kaç sayfa?;Harfler ne renk?|Konu, metinde üzerinde durulan şeydir.
      “Yuvadaki kuşlar ürkmesin diye pencereyi yavaşça kapattım.” Bunu söyleyen kişi nasıl biridir?|Canlıları düşünen biri|Kuşlardan korkan biri;Çok aceleci biri;Pencere seven biri|Kuşları ürkütmemek için dikkatli davranmış.
      “Kaan, ağabeyinin bisikletini sormadan aldı. Ağabeyi onu her yerde aradı, telaşlandı.” Bu olaydan ne öğreniriz?|İzin almadan eşya almamayı|Bisiklete daha hızlı binmeyi;Eşyaları saklamayı;Sabah erken kalkmayı|Kaan sorsaydı ağabeyi telaşlanmazdı.
      “Sevgi, sınıfa girip herkese günaydın dedi. Bir anda bütün yüzler güldü.” Bu metnin ana duygusu hangisidir?|Neşe|Öfke;Korku;Pişmanlık|Selam, sınıfı neşelendirmiş.`),
    ...dy('-Metnin ana fikri, metindeki kişilerin adlarıdır.|Ana fikir, metnin vermek istediği asıl düşüncedir.'),
    ...sira('Bir metni okuma adımlarını sırala.|Başlığı ve resmi incele > Konuyu tahmin et > Metni sessizce oku > Tahminini metinle karşılaştır|Önce tahmin ederiz, okuyunca tahminimizi kontrol ederiz.|openbook'),
  ],
  'tr3-t1-okuma-para': [
    ...oku('Fazla Para Üstü|coin|Yağız kırtasiyeden iki defter aldı. Yolda para üstünü saydı ve beş lira fazla olduğunu fark etti. Arkadaşı Beren, “Geri dönmek uzun sürer.” dedi. Yağız yine de kırtasiyeye dönüp fazla parayı uzattı. Görevli, “Sen dönmeseydin akşam hesabım tutmayacaktı.” diyerek ona teşekkür etti. Beren o günden sonra para üstünü hep dükkânda saydı.', `
      Yağız fazla parayı nerede fark etti?|Yolda|Dükkânda;Evde;Okulda|Yağız para üstünü yolda saydı.
      Beren neden geri dönmek istemedi?|Yol uzun süreceği için|Parası bittiği için;Defterini kaybettiği için;Dükkân kapandığı için|Beren, “Geri dönmek uzun sürer.” dedi.
      Yağız parayı geri vermeseydi ne olurdu?|Görevlinin hesabı tutmazdı|Defterler geri alınırdı;Dükkân hemen taşınırdı;Beren yolunu şaşırırdı|Kasadaki para eksik çıkardı.
      Bu metinde Yağız’ın hangi özelliği öne çıkıyor?|Dürüstlüğü|Kibri;Tembelliği;Kıskançlığı|Kendisine ait olmayan parayı geri verdi.`),
    ...sec(`
      “Defne, bardağı kendisinin kırdığını söyledi ve özür diledi.” Defne nasıl biridir?|Dürüst|Kibirli;Savurgan;Sabırsız|Hatasını saklamayan kişi dürüsttür.
      “Poyraz, topun kendi eline değdiğini hakeme söyledi.” Poyraz bunu neden yapmıştır?|Doğruyu söylemek istediği için|Oyundan artık çok sıkıldığı için;Kuralları hiç bilmediği için;Topu kaybettiği için|Kimse görmese de doğruyu söylemiş.
      İnci sınıfta unutulmuş bir matara buldu ve adını taşıyan etikete baktı. Bundan sonra ne olması beklenir?|Matarayı sahibine vermesi|Matarayı eve götürmesi;Etiketi söküp çöpe atması;Matarayı saklaması|Etikete bakması, sahibini aradığını gösterir.|bottle
      Toprak bulduğu kolye için panoya bir duyuru astı. Ne yapmak istiyor?|Kolyenin sahibini bulmak|Kolyeyi satmak;Panoyu süslemek;Kendine yeni bir kolye almak|Duyuruyu gören sahibi kolyesini alabilir.
      “Söz verdiğim gibi kitabını bugün getirdim.” Bunu söyleyen kişi ne yapmıştır?|Sözünde durmuştur|Söz kesmiştir;Sözünü unutmuştur;Kitabı kaybetmiştir|Verdiği sözü yerine getirmek güven kazandırır.
      Bir hikâyede olayları yaşayan kişilere ne denir?|Karakter|Başlık;Konu;Satır|Yağız ve Beren, okuduğun hikâyenin karakterleridir.
      Yankı eve geç kalacağını arayıp haber verdi. Evdekiler bunu duyunca ne hisseder?|Rahatlama|Kıskançlık;Utanç;Kibir|Nerede olduğunu bilmek merakı giderir.
      Dürüst biri yerde bulduğu kalem için ne der?|Bu kalem kimin acaba?|Kimse görmedi, benim olsun.;Kalemi çantama saklayayım.;Bulan alır, soran olmaz.|Dürüst kişi eşyanın sahibini arar.
      “Duru yanlış toplanan puanını söyledi. Puanı düştü ama içi rahattı.” Duru’nun içi neden rahattı?|Doğruyu söylediği için|Puanı yükseldiği için;Sınav bittiği için;Kimse duymadığı için|Doğruyu söylemek insanı huzurlu yapar.
      Hangisi başkalarının bize güvenmesini zorlaştırır?|Sık sık yalan söylemek|Sözümüzü tutmak;Hatamızı hemen kabul etmek;Emaneti geri vermek|Yalan, güveni azaltır.`),
    ...sira('Unutulan şemsiyenin hikâyesini sırala.|Esma durakta şemsiye buldu > Onu görevliye teslim etti > Görevli bir duyuru yaptı > Sahibi gelip şemsiyesini aldı|Önce bulunur, sonra teslim edilir, en sonunda sahibine kavuşur.|umbrella'),
  ],
  'tr3-t1-sozluk': [
    ...sec(`
      Sürahiyi masanın ortasına koyduk. “Sürahi” ne demek?|Su konulan kap|Yemek pişirilen ocak;Masaya serilen örtü;Ekmek kesilen bıçak|Sürahiden bardaklara su doldururuz.
      “Yoksul öğrencilere kitap dağıtan bir … kuruldu.” Boşluğa hangi sözcük gelir?|vakıf|vazo;serçe;rüya|Vakıf, toplum yararına çalışan kuruluştur.
      Hangisi merhametli bir davranıştır?|Susuz kediye su koymak|Oyunda en hızlı koşmak;Odasını boyamak;Erkenden uyumak|Merhamet, zor durumdaki canlıya acıyıp yardım etmektir.
      “Kütüphane çok sessizdi.” Bu cümlede “sessiz” ne anlama gelir?|Gürültüsü olmayan|Işığı az olan;Kitabı çok olan;Kapısı kapalı olan|Ses çıkmayan yere sessiz deriz.
      Bilmediğimiz bir sözcüğün anlamını nereden öğreniriz?|Sözlükten|Takvimden;Haritadan;Cetvelden|Sözlük, sözcüklerin anlamlarını verir.
      Hangi cümlede “şen şakrak” yerinde kullanılmış?|Çocuklar şen şakrak oynuyordu.|Taş yolda şen şakrak duruyordu.;Üzgün kedi şen şakrak ağladı.;Masa odada şen şakraktı.|Şen şakrak, neşeli canlılar için söylenir.
      “Üstlendiği işi zamanında ve doğru yapmak” hangi sözcüğün anlamıdır?|sorumluluk|merak;kibir;özlem|Görevini zamanında yapan kişi sorumluluk sahibidir.
      “Herkese hakkını vermek” hangi sözcüğün anlamıdır?|adalet|cesaret;neşe;sabır|Adil davranan kişi kimsenin hakkını yemez.
      “Başarmak için çok çaba harcadı.” Cümlede “çaba” yerine hangisi gelebilir?|emek|şaka;korku;uyku|Çaba, bir işi yapmak için harcanan emektir.
      Dedem bana “Her gün biraz kitap oku.” diye öğüt verdi. “Öğüt” ne demek?|Yol gösteren söz|Komik bir fıkra;Yazılı bir sınav;Uzun bir şarkı|Öğüt, birine doğruyu göstermek için söylenen sözdür.`),
    ...sira('Bir sözcüğü sözlükte bulma adımlarını sırala.|Sözcüğün ilk harfine bak > Sözlükte o harfi bul > Öbür harflere göre ilerle > Sözcüğün anlamını oku|Sözlükte sözcükler alfabetik sıradadır.|book'),
  ],
  'tr3-t1-buyuk-harf': [
    ...sec(`
      “Bu yaz karadeniz kıyısını gezdik.” Hangi sözcük büyük harfle başlamalıdır?|karadeniz|yaz;kıyısını;gezdik|Karadeniz bir denizin özel adıdır.
      “Kedimiz pamuk bugün çok uykulu.” Hangi sözcük büyük harfle başlamalıdır?|pamuk|bugün;çok;uykulu|Hayvanlara verdiğimiz adlar da özel isimdir: Pamuk.
      Hangi sözcük cümlenin ortasında da büyük harfle başlar?|Erzurum|Orman;Kalem;Serçe|Erzurum bir şehrin özel adıdır.
      “Dün aziz sancar hakkında yazı okudum.” Kaç sözcük büyük harfle başlamalıydı?|İki sözcük daha|Bir sözcük daha;Üç sözcük daha;Düzeltme gerekmez|Kişinin adı da soyadı da büyük harfle başlar: Aziz Sancar.
      Hangisi cümle içinde küçük harfle yazılır?|çiçek tarlası|ayşe;ankara;amerika|Çiçek tarlası özel isim değildir. Öbürleri büyük harfle başlamalıdır.
      “Öğretmenimiz Bize güzel bir Masal okudu.” Bu cümlede kaç yanlış büyük harf vardır?|İki|Bir;Üç;Dört|“bize” ve “masal” özel isim değildir, küçük harfle yazılır.
      “Komşumuz Ela geldi.” cümlesinde “Ela” neden büyük harfle yazılır?|Kişi adı olduğu için|Kısa bir sözcük olduğu için;Cümlenin başında olduğu için;Sondan bir önce geldiği için|Kişi adları özel isimdir.
      Gezi defterindeki hangi cümle doğru yazılmış?|Bugün Anıtkabir’i gezdik.|Bugün anıtkabir’i gezdik.;bugün Anıtkabir’i gezdik.;Bugün Anıtkabir’i Gezdik.|Cümle başı ve özel isim büyük harfle başlar.
      “Dün … adlı kitabı bitirdim.” Kitabın adı boşluğa nasıl yazılır?|Turuncu Aslan|turuncu aslan;Turuncu aslan;turuncu Aslan|Kitap adlarındaki sözcükler büyük harfle başlar.
      “serçe pencereye kondu.” Bu cümledeki yanlış nasıl düzeltilir?|“serçe” büyük harfle başlar|“kondu” büyük harfle başlar;Sondaki nokta silinir;“pencere” büyük harfle başlar|Cümlenin ilk harfi büyük yazılır.
      Kulüp listesinde hangi ad doğru yazılmış?|Ömer Yıldız|ömer yıldız;Ömer yıldız;ömer Yıldız|Hem ad hem soyadı büyük harfle başlar.`),
    ...dy(`
      -Bir cümlede yalnızca ilk sözcük büyük harfle başlayabilir.|Özel isimler cümlenin neresinde olursa olsun büyük harfle başlar.
      +Şiirlerde dizeler genellikle büyük harfle başlar.|Dize, şiirin her bir satırıdır.`),
  ],
  'tr3-t1-duygu': [
    ...sec(`
      “Kalbim hızla çarpıyor, birazdan sahneye çıkacağım.” Bu kişi ne hissediyor?|Heyecan|Kıskançlık;Öfke;Bıkkınlık|Kalbin hızlı çarpması ve beklemek heyecanı gösterir.
      “En yakın arkadaşım başka şehre taşındı, onu görmek istiyorum.” Bu kişi ne hissediyor?|Özlem|Gurur;Neşe;Öfke|Uzaktaki sevdiğimizi görmek istemek özlemdir.
      “Keşke kardeşime bağırmasaydım.” Bu cümledeki “keşke” neyi gösterir?|Pişman olduğunu|Çok sevindiğini;Merak ettiğini;Gurur duyduğunu|Keşke, yaptığımız bir şeye üzüldüğümüzde söylenir.
      Hangi cümlede merak vardır?|Acaba kutunun içinde ne var?|Kutuyu rafa koydum.;Kutu çok ağırmış.;Bu kutuyu kimse açmasın, lütfen!|Acaba sözü bir şeyi merak ettiğimizi gösterir.
      Hangi cümle umut bildirir?|Yarın kazanacağıma inanıyorum.|Dünkü maçı son anda kaybettik.;Topumuz patladı.;Maç bir saat sürdü.|Güzel bir şeyin olacağına inanmak umuttur.
      Yaptığından utanan biri hangisini yapabilir?|Gözlerini kaçırabilir|Kahkahalar atabilir;Uykuya dalabilir;Şarkı söyleyebilir|Utanan kişinin yüzü kızarır, bakışlarını kaçırır.
      “Diktiğim fidan çiçek açtı, herkese gösterdim!” Bu sözü söyleyen ne hissediyor olmalı?|Gurur|Korku;Kıskançlık;Pişmanlık|Emeğinin sonucunu gösteren kişi gurur duyar.
      Kaşlarını çatıp sesini yükselten biri çoğunlukla ne hissediyordur?|Öfke|Huzur;Umut;Neşe|Çatık kaş ve yüksek ses kızgınlığı gösterir.
      “Işıklar yanınca hep birlikte bağırdık. Dedemin ağzı açık kaldı.” Dede ne hissetti?|Şaşkınlık|Kıskançlık;Pişmanlık;Bıkkınlık|Beklenmedik bir olay insanı şaşırtır.
      Üzgün bir arkadaşının duygusunu anladığını hangi sözle gösterirsin?|Yanındayım, anlatmak ister misin?|Abartma, geçer gider.;Bunda ağlayacak ne var?;Şimdi oyunum var, sonra gel.|Üzülen kişi dinlenmek ve anlaşılmak ister.
      “Bana yaptığın iyiliği hiç unutmayacağım.” Bu söz hangi duyguyu anlatır?|Minnettarlık|Kızgınlık;Sıkıntı;Korku|İyiliğe karşı duyulan teşekkür duygusu minnettarlıktır.
      Hangi durum insana huzur verir?|Bahçede kuşları dinlemek|Otobüsü kaçırmak;Arkadaşıyla uzun uzun tartışmak;Anahtarını kaybetmek|Huzur, içimizin rahat ve sakin olmasıdır.`),
    ...dy(`
      +Aynı olay iki kişide farklı duygular uyandırabilir.|Kar yağınca biri sevinir, öbürü üşüdüğü için üzülebilir.
      -Duygularımızı yalnızca konuşarak anlatabiliriz.|Yüzümüz, resmimiz ve yazımız da duygumuzu anlatır.`),
    ...sira('Yarışmaya giren Mira’nın duygularını sırala.|Yazılınca heyecanlandı > Çalışırken sabırlı oldu > Sonucu merakla bekledi > Adını duyunca sevindi|Olaylar ilerledikçe duygular da değişir.|medal'),
  ],
  'tr3-t1-alfabe': [
    ...sira(`
      Sınıf eşyalarını alfabetik sıraya diz.|cetvel > defter > kalem > silgi|c, d, k, s sırası.|ruler
      Arkadaşların adlarını alfabetik sıraya diz.|Burak > Ceren > Çınar > Deniz|Alfabede c, ç harfinden önce gelir.|friends
      Çiçek adlarını alfabetik sıraya diz.|gül > lale > papatya > zambak|g, l, p, z sırası.|tulip
      Meyveleri alfabetik sıraya diz.|armut > ayva > elma > erik|İlk harf aynıysa ikinciye bakarız: r, y’den ve l, r’den önce gelir.
      “s” ile başlayan sözcükleri sözlük sırasına diz.|sabır > sepet > sınıf > simit|İkinci harflere bakarız: a, e, ı, i.|abc
      İlk iki harfi aynı olan sözcükleri sözlük sırasına diz.|kabak > kale > kapak > kaşık|Üçüncü harflere bakarız: b, l, p, ş.|abc
      Kitapları yazarların soyadına göre diz.|Akın > Demir > Kaya > Yılmaz|A, D, K, Y sırası.|books
      Hayvanları sözlükte geçtikleri sıraya diz.|keçi > kedi > köpek > kuzu|ç, d’den önce gelir. Sonra ö ve u gelir.|paw`),
    ...sec(`
      Sözlükte hangisi en önce gelir?|balon|bardak;bebek;bisiklet|İkinci harfi a olanlar öne geçer. Üçüncü harfte de l, r’den önce gelir.
      Sözlükte hangisi en sonda yer alır?|üzüm|uçak;tren;şapka|Alfabede ş, t, u, ü sırası vardır.
      Sözlükte “masa” ile “mavi” arasında hangisi bulunur?|matara|makas;mayıs;mısır|Üçüncü harfler s, t, v diye sıralanır.
      Alfabemizde “ö” harfinden hemen sonra hangi harf gelir?|p|o;r;ü|Sıra şöyledir: o, ö, p, r.
      “dal” ile “dere” sözcüklerini sıralarken hangi harfe bakmak yeter?|İkinci harfe|Birinci harfe;Üçüncü harfe;Son harfe|İlk harfler aynıdır. İkinci harfler a ve e’dir.
      “çanta, cam, dolap” sözcüklerinin alfabetik sırası hangisidir?|cam, çanta, dolap|çanta, cam, dolap;dolap, cam, çanta;cam, dolap, çanta|c, ç, d sırası.
      Sınıf listesi alfabetiktir. Irmak, İrem ve Hale’den hangisi en üstte yazılır?|Hale|Irmak;İrem|Alfabede h, ı, i sırası vardır.`),
    ...dy('-Sözlükte “ş” ile başlayanlar “s” ile başlayanlardan önce gelir.|Alfabemizde önce s, sonra ş gelir.'),
  ],
  'tr3-t1-sirala': [
    ...sira(`
      Eda’nın fidan dikme gününü sırala.|Küçük bir çukur kazdı > Fidanı çukura yerleştirdi > Kökünü toprakla örttü > Fidana bolca su verdi|Önce çukur kazılır, dikilen fidan en son sulanır.|seedling
      Unutulan atkının hikâyesini sırala.|Umut atkısını okulda unuttu > Bunu eve gidince fark etti > Ertesi gün görevliye sordu > Atkısını kayıp dolabında buldu|Önce unutulur, sonra fark edilir, en sonunda bulunur.
      Barışan iki arkadaşın hikâyesini sırala.|Oyun sırasında tartıştılar > İkisi de küsüp uzaklaştı > Lara gelip özür diledi > Yeniden oynamaya başladılar|Özür dilemek arkadaşları barıştırdı.|friends
      Sofra hazırlığını sırala.|Masayı sildik > Temiz örtüyü serdik > Tabakları dizdik > Tabaklara çorba koyduk|Örtü tabaklardan önce serilir.|forkplate
      Teşekkür kartının hikâyesini sırala.|Renkli bir kâğıt aldık > Kâğıdı ikiye katladık > İçine dileğimizi yazdık > Kartı öğretmenimize verdik|Kart bitince sahibine verilir.
      Kütüphaneye giden Baran’ın yaptıklarını sırala.|Kütüphaneye girdi > Raftan bir kitap seçti > Kitabı görevliye yazdırdı > Kitabı evde okudu|Kitap, kayıttan sonra eve götürülür.|books
      Ege’nin sabahını sırala.|Çalar saat çaldı > Ege yatağından kalktı > Elini yüzünü yıkadı > Okul yoluna çıktı|Önce uyanırız, hazırlanır, sonra çıkarız.|clock`),
    ...sec(`
      “Önce yağmur yağdı, sonra gökkuşağı çıktı.” Hangisi daha önce olmuştur?|Yağmurun yağması|Gökkuşağının çıkması;Karın yağması;İkisi aynı anda|Önce sözü ilk olayı gösterir.
      “Kitap okumadan önce ödevimi bitirdim.” İlk yapılan iş hangisidir?|Ödevi bitirmek|Kitap okumak;Kitabı kaplamak;Defter almak|Cümlede kitap okumak ikinci iştir.
      “Yemek yedik, bulaşıkları yıkadık, ardından çay içtik.” En son ne yapıldı?|Çay içildi|Yemek yendi;Bulaşık yıkandı;Sofra kuruldu|Ardından sözü sonraki olayı bildirir.
      “Hamuru yoğurduk. … Sıcak ekmeği dilimledik.” Araya hangi olay gelmelidir?|Hamuru fırında pişirdik.|Unu ve mayayı marketten aldık.;Mutfağa girdik.;Ekmeği bitirdik.|Hamur pişmeden dilimlenecek ekmek olmaz.
      “Ayakkabısını giydi, çorabını giydi, kapıdan çıktı.” Hangi iki olay yer değiştirmelidir?|İlk ikisi|Son ikisi;Birinci ile üçüncü|Çorap ayakkabıdan önce giyilir.
      “Tırtıl kelebek oldu, yaprak yedi, koza ördü.” Hangi olay en sona yazılmalıdır?|Kelebek olması|Yaprak yemesi;Koza örmesi|Tırtıl beslenir, koza örer, sonra kelebek olur.
      Hangi söz, bir olayın hemen sonra olduğunu bildirir?|az sonra|çok eskiden;belki;hiçbir zaman|Az sonra, kısa bir süre geçtiğini anlatır.`),
    ...dy('+Olayların sırası değişirse hikâyeyi anlamak zorlaşır.|Okuyan, neyin önce olduğunu karıştırabilir.'),
  ],
  'tr3-t1-cumle': [
    ...cumle(`
      Selin’in komşusu çok nazik biridir.
      Yardım etmek insanı mutlu eder.`),
    ...sec(`
      Hangisi anlamlı ve kurallı bir cümledir?|Dedem bahçede çiçek suluyor.|Bahçede dedem çiçek.;Çiçek dedem suluyor bahçe.;Suluyor bahçe çiçek dedem.|Sözcükler doğru sırada ve doğru biçimde olmalıdır.
      “Yarışı en önde bitiren Efe … oldu.” Boşluğa hangisi gelir?|birinci|sonuncu;seyirci;misafir|En önde bitiren kişi birinci olur.
      “Karnım çok tok olduğu için iki tabak yemek yedim.” Hangi sözcük yanlış kullanılmış?|tok|iki;tabak;yemek|İki tabak yemek yiyen kişi açtır.
      “Kapıyı açınca içeri soğuk hava …” Cümleyi hangisi tamamlar?|doldu.|içti.;yazdı.;okudu.|Hava içeri dolar.
      “çocuk, park, oynamak” sözcükleriyle hangi cümle kurulmuştur?|Çocuklar parkta oynadı.|Çocuklar evde uyudu.;Parkta köpek gezdi.;Topla bahçede oynadık.|Üç sözcük de yalnızca bu cümlededir.
      “kardeş, oyuncak, paylaşmak” sözcükleriyle hangi cümle kurulmuştur?|Oyuncağımı kardeşimle paylaştım.|Kardeşim oyuncağını dolaba sakladı.;Kardeşimle ekmek aldım.;Oyuncaklar rafta duruyor.|Üç sözcük de yalnızca bu cümlededir.
      “Elif çiçekleri suladı.” cümlesinde işi kim yapmıştır?|Elif|Çiçekler;Su;Bahçe|Sulama işini yapan Elif’tir.
      “Teyzem yarın gelecek.” cümlesi hangi soruya cevap verir?|Teyzen ne zaman gelecek?|Teyzen nerede oturuyor?;Teyzen neden üzgün?;Teyzen ne pişirdi?|Yarın sözü zamanı bildirir.
      “Kuşlar gökyüzünde mavi uçuyor.” Bu cümlenin düzgün söylenişi hangisidir?|Kuşlar mavi gökyüzünde uçuyor.|Mavi gökyüzü kuşlarda uçuyor.;Uçuyor kuşlar gökyüzü mavi.;Gökyüzü kuşlar mavi uçuyor.|Mavi olan gökyüzüdür, sözcük onun önüne gelir.
      “Ninem bana güzel bir … anlattı.” Boşluğa hangisi uygun değildir?|şapka|masal;anı;fıkra|Şapka anlatılmaz, giyilir.
      “Kantinde uzun süre sıra …” Cümleyi hangisi tamamlar?|bekledik.|giydik.;okuduk.;içtik.|Sıra beklenir.
      Kapıya bırakılan hangi not en anlaşılır olandır?|Saat beşte döneceğim.|Beşte ben saat dönmek.;Dönecek saat ben beş.;Ben beş dönmek saatte.|Anlaşılır cümlede sözcükler doğru sıradadır.`),
  ],
  'tr3-t1-dogru-yanlis': sec(`
    Hangi cümledeki bilgi yanlıştır?|Kibirli insan herkesi eşit görür.|Alçak gönüllü insan kendini övmez.;Sabırlı insan bekleyebilir.;Çalışkan insan emek verir.|Kibirli insan kendini başkalarından üstün görür.
    Dostlukla ilgili hangi cümle doğrudur?|Dost, zor günde de yanımızdadır.|Dost, yalnızca oyun için gerekir.;Dost, hatamızla alay eder.;Dost, sırrımızı herkese söyler.|Gerçek dost iyi günde de kötü günde de yanımızda olur.
    Mert “Yeni komşuya selam verilmez.” diyor. Ece “Yeni komşuya da selam verilir.” diyor. Kim doğru söylüyor?|Ece|Mert;İkisi de|Selam, yeni tanışacağımız insanlarla aramızı ısıtır.
    Alp özür diledi ama aynı yanlışı yapmayı sürdürdü. Bunun için ne söylenebilir?|Özrü sözde kalmıştır|Yanlışını düzeltmiştir;Herkese örnek olmuştur;Özür dilemesi gereksizdir|Özür dileyen kişi yanlışını düzeltmeye çalışmalıdır.
    Bebek uyurken kapıyı yavaşça kapatmak neden doğrudur?|Uyuyanı rahatsız etmediğimiz için|Kapıyı daha hızlı kapattığımız için;Kapıyı kimse görmediği için;Bebek kapıyı sevdiği için|Başkasını düşünerek davranmak saygıdır.
    Hangisi sınıf için doğru bir kuraldır?|Söz alarak konuşuruz.|Aynı anda konuşuruz.;En sesli olan konuşur.;Dinlemeden cevap veririz.|Söz alınca herkes sırayla dinlenir.
    Ece, metindeki kedinin beyaz olduğunu söyledi. Bu bilginin doğruluğunu nasıl anlarız?|Metni yeniden okuyarak|Kedi resmi çizerek;Yazı tura atarak;Başka bir kitaba bakarak|Metindeki bilgiyi yine metinden kontrol ederiz.
    Hangisi yardımseverliğe örnek değildir?|Arkadaşının ödevini onun yerine yapmak|Düşen birini yerden kaldırmak;Ağır çantayı birlikte taşımak;Yol soran kişiye gideceği yolu göstermek|Ödevi onun yerine yapmak öğrenmesini engeller.
    Hangi sorunun cevabı “hayır” olmalıdır?|Sıra bekleyenlerin önüne geçilir mi?|Yaşlılara yer verilir mi?;Verilen söz tutulur mu?;Kırdığımız kişiden özür dilenir mi?|Öne geçmek, bekleyenlerin hakkını yemektir.
    Sarp çiçek sulama görevini unuttu. Hangisi doğru bir davranış olur?|Unuttuğunu söyleyip hemen sulamak|Suçu arkadaşına atmak;Görevi hiç yokmuş saymak;Bir başkasının gelip sulamasını beklemek|Sorumluluk, hatayı kabul edip işi tamamlamaktır.
    “Paylaşmak, elimizdekini … demektir.” Bu cümleyi hangisi doğru tamamlar?|başkalarıyla bölüşmek|kimseye göstermemek;pahalıya satmak;dolaba kilitlemek|Paylaşınca başkaları da yararlanır.
    Cem “Sabırlı olmak hiç konuşmamaktır.” dedi. Cem’in yanlışı nedir?|Sabrı susmak sanması|Çok kitap okuması;Çok sabırlı olması;Sorusunu geç sorması|Sabır, telaşlanmadan bekleyebilmektir.`),
  'tr3-t1-hangi-isaret': [
    ...sec(`
      Mirza notuna “Ne zaman geleceksin.” yazdı. Neyi düzeltmelidir?|Noktayı soru işareti yapmalı|Noktayı virgül yapmalı;Bir nokta daha koymalı;Cümleye küçük harfle başlamalı|Ne zaman sözüyle soru soruluyor.
      Hangi cümlenin sonuna soru işareti konur?|Bu çantayı kim taşıdı|Çantayı ben taşıdım;Çanta çok ağırmış;Aman, çantaya dikkat et|Kim sözüyle soru sorulmuş.
      Hangi cümle ünlem işaretiyle bitmelidir?|Eyvah, süt taştı|Süt dolapta duruyor;Sütü kim içti;Sabahları süt içerim|Eyvah sözü telaş bildirir.
      Nokta ne işe yarar?|Biten cümlenin sonunu gösterir|Soru sorduğumuzu gösterir;Sevindiğimizi gösterir;Sözcükleri birbirinden ayırır|Bildiren cümle tamamlanınca nokta konur.
      “Aman, kaygan zemine dikkat et!” Bu cümlede neden ünlem vardır?|Uyarı bildirdiği için|Soru sorduğu için;Çok kısa olduğu için;Sıralama yaptığı için|Uyarı ve seslenme cümleleri ünlemle biter.
      “Bugün müzeye gittik( ) Orada ne gördük( )” Ayraçlara sırayla hangileri gelir?|Nokta, soru işareti|Soru işareti, nokta;Ünlem, virgül;Virgül, nokta|İlk cümle bildirir, ikincisi sorar.
      “Çantama defter( ) kalem ve silgi koydum.” Ayraca hangi işaret gelir?|Virgül|Nokta;Soru işareti;Ünlem işareti|Sıralanan sözcükler virgülle ayrılır.
      “Hazırsın.” ile “Hazırsın?” yazıları arasındaki fark nedir?|Biri bildirir, öbürü sorar|Biri bağırır, öbürü susar;Biri uzun, öbürü kısadır;İkisi de aynı anlamdadır|Sondaki işaret cümlenin anlamını değiştirir.`),
    ...dy('-Ünlem işareti yalnızca kızdığımızda kullanılır.|Sevinç, şaşkınlık ve uyarı cümleleri de ünlemle biter.'),
  ],
  'tr3-t1-dogru-yazim': [
    ...sec(`
      “arda bahçede top oynadı” Bu cümlede neler düzeltilmelidir?|İlk harf ve son işaret|Yalnızca son işaret;Yalnızca ilk harf;Yalnızca “top” sözcüğü|Doğrusu: Arda bahçede top oynadı.
      “Dün parkta Nil ile karşılaştım?” Bu cümlenin yanlışı nerededir?|Sondaki işarette|İlk harfte;Kişi adında;Sözcük sırasında|Cümle soru sormuyor, sonuna nokta konur.
      “Yarın ayşe bize gelecek.” Bu cümlenin yanlışı nerededir?|Kişi adında|Sondaki işarette;İlk harfte;Sözcük sırasında|Kişi adı büyük harfle başlar: Ayşe.
      Hangi soru cümlesi doğru yazılmış?|Çiçeği kim suladı?|çiçeği kim suladı?;Çiçeği kim suladı.;Çiçeği Kim suladı?|Büyük harfle başlar, soru işaretiyle biter.
      Hangi uyarı cümlesi doğru yazılmış?|Dikkat, yer ıslak!|dikkat, yer ıslak!;Dikkat, yer ıslak?;dikkat, Yer ıslak.|Uyarı cümlesi ünlemle biter.
      Bir yazıyı bitirince neden yeniden okuruz?|Yanlışları görüp düzeltmek için|Yazıyı uzatmak için;Kâğıdı renkli kalemle süslemek için;Harfleri saymak için|İyi yazanlar yazılarını kontrol eder.
      “Okulda tören vardı herkes çok heyecanlıydı.” Nokta hangi sözcükten sonra gelmelidir?|vardı|Okulda;tören;herkes|İlk cümle vardı sözcüğüyle biter.
      Hangi not doğru yazılmış?|Defterini masana bıraktım.|defterini masana bıraktım.;Defterini Masana bıraktım.;Defterini masana bıraktım?|Büyük harfle başlar, noktayla biter, ortada gereksiz büyük harf yoktur.
      “… çok yoruldu.” Cümlenin başına hangisi doğru yazımla gelir?|Kardeşim|kardeşim;KARDEŞİM;KarDeşim|Yalnızca ilk harf büyük yazılır.
      “Merhaba selin, nasılsın?” iletisinde hangi sözcük düzeltilmelidir?|selin|Merhaba;nasılsın|Kişi adı büyük harfle başlar: Selin.`),
    ...dy('-Noktadan sonra gelen cümle küçük harfle başlar.|Noktadan sonra yeni bir cümle başlar, ilk harfi büyük olur.'),
    ...sira('Bir cümleyi yazma adımlarını sırala.|Ne yazacağını düşün > Büyük harfle başla > Sözcükleri aralıklı yaz > Sonuna uygun işareti koy|Cümle büyük harfle başlar, işaretle biter.|pencil'),
  ],
  'tr3-t1-kesme-yazim': [
    ...kesme(`
      |Deniz|in|defteri bende kaldı.
      Halam|İzmir|den|geldi.
      Kedimiz|Boncuk|a|mama verdik.
      Öğretmenimiz|Kaan|ı|tebrik etti.`),
    ...sec(`
      “Ayşenin çantası yeşil.” Hangi sözcükte kesme işareti eksiktir?|Ayşenin|çantası;yeşil|Kişi adına gelen ek ayrılır: Ayşe’nin.
      Hangi cümlede kesme işareti gereksiz kullanılmış?|Kapı’yı yavaşça kapattım.|Mira’yı bekliyorum.;Yazın trenle Van’a gittik.;Selim’in topu patladı.|Kapı özel isim değildir, eki ayrılmaz.
      Ece “Nil’e” yazacağı yerde “Nile” yazdı. Neyi unuttu?|Eki kesmeyle ayırmayı|Büyük harfle başlamayı;Sona nokta koymayı;Adı yazmayı|Nil kişi adıdır, gelen ek ayrılır.
      “Bu kalem … galiba.” Kalemin sahibi Ozan ise boşluğa hangisi gelir?|Ozan’ın|Ozanın;ozan’ın;Ozan-ın|Kişi adı büyük başlar, ek kesmeyle ayrılır.
      Yazısını kontrol eden Ada, hangi sözcüğe kesme işareti eklemelidir?|Bursada|kalemde;okulda;bahçede|Bursa bir şehrin adıdır: Bursa’da.
      “Lale’nin lalesi açtı.” İkinci “lale” neden kesmesiz yazılmıştır?|Çiçeğin adı olduğu için|Cümlenin sonunda olduğu için;Daha uzun olduğu için;Kişi adı olduğu için|Birinci Lale kişi, ikinci lale çiçektir.
      Hangi ikili doğru yazılmıştır?|Türkiye’nin, ülkenin|Türkiyenin, ülke’nin;türkiye’nin, ülkenin;Türkiyenin, ülkenin|Türkiye özel isimdir, ülke değildir.`),
  ],
  'tr3-t1-dinle-kelebek': [
    ...dinle('Aceleci Tırtıl|bug|Küçük tırtıl bir an önce uçmak istiyordu. Her gün bir dala tırmanıp kendini boşluğa bırakıyor, yumuşak otların üstüne düşüyordu. Yaşlı kaplumbağa ona, “Her işin bir zamanı var.” dedi. Tırtıl önce surat astı, sonra kendine bir koza ördü. Günlerce bekledi, beklemek hiç kolay olmadı. Bir sabah kozası açıldı ve sarı kanatlarıyla gökyüzüne süzüldü.', `
      Tırtıl en çok ne istiyordu?|Uçmak|Yüzmek;Uyumak;Şarkı söylemek|Tırtıl bir an önce uçmak istiyordu.
      Yaşlı kaplumbağa tırtıla ne öğütledi?|Zamanını beklemesini|Daha yükseğe çıkmasını;Yaprak yememesini;Ormandan gitmesini|“Her işin bir zamanı var.” dedi.
      Aceleci Tırtıl metninin ana fikri nedir?|Sabreden, istediğine ulaşır|Kaplumbağalar yavaş yürür;Otların üstü yumuşaktır;Dallara tırmanmak kolaydır|Tırtıl beklemeyi öğrenince uçabildi.
      Tırtıl hikâyenin başında nasıldı?|Sabırsız|Cömert;Tutumlu;Kibirli|Zamanı gelmeden uçmaya çalışıyordu.`),
    ...sec(`
      “Koca filin ayağına diken battı. Dikeni küçücük bir fare çıkardı.” Bu masalın ana fikri nedir?|Küçüklerin de yardımı dokunur|Filler hep dikenli yerde yaşar;Fareler çok hızlı koşar;Güçlüler yardım istemez|Kimseyi küçük görmemeliyiz.
      “Horoz, ötmezse sabah olmaz sanıyordu. Bir gün ötmedi, güneş yine doğdu.” Horoz ne anlamıştır?|Kendini fazla önemli gördüğünü|Güneşin hiç batmadığını;Tavukların daha güzel öttüğünü;Sabahın çok uzun sürdüğünü|Güneş, horoz ötmese de doğar.
      Sınıfta metin dinlerken hangisi uygun bir davranıştır?|Sessizce konuşana bakmak|Defterle oynamak;Arkadaşına bir şeyler fısıldamak;Ayağa kalkıp gezmek|İyi dinleyen kişi dikkatini konuşana verir.
      Dinlerken kısa notlar almak ne işe yarar?|Önemli bilgileri hatırlamaya|Metni daha çabuk bitirmeye;Konuşanı durdurmaya;Yazımızı süslemeye|Notlara bakınca dinlediklerimizi hatırlarız.
      Masal dinlenirken Bulut’un aklına bir soru geldi. Ne yapmalıdır?|Masalın bitmesini beklemeli|Hemen yüksek sesle sormalı;Sorusunu yanındakine anlatmalı;Dinlemeyi bırakıp dışarı çıkmalı|Söz kesmeden dinleriz, sorumuzu sonra sorarız.
      “Dikenleri yüzünden yalnız kalan kirpi, sert kabuklu kaplumbağayla arkadaş oldu.” Masalın başlığı hangisi olabilir?|Kirpinin Yeni Dostu|Kaplumbağa Yarışı;Kaybolan Diken;Karlı Bir Gün|Masal, kirpinin arkadaş bulmasını anlatıyor.
      “Susuz çiçeğe önce arı, sonra bulut yardım etti.” Çiçeğe ilk yardım eden kimdir?|Arı|Bulut;Güneş;Rüzgâr|Önce sözü ilk yardım edeni gösterir.`),
    ...dy(`
      -Masallarda konuşan hayvanlar gerçekte de böyle konuşur.|Masallarda hayalî olaylar anlatılabilir.
      +Dinlediğimiz metnin ana fikrini kendi sözlerimizle anlatabiliriz.|Kendi sözlerimizle anlatmak, metni anladığımızı gösterir.`),
    ...sira('Bir metni dinleme adımlarını sırala.|Sessizce yerine otur > Metni dikkatle dinle > Ana fikri düşün > Düşünceni arkadaşına anlat|Önce hazırlanır, dinler, sonra düşünürüz.|ear'),
  ],
  'tr3-t1-sirayla-yaz': [
    ...sira(`
      Uçurtma gününü yazmak için cümleleri sırala.|Sabah uçurtmamızı yaptık. > Öğleyin tepeye çıktık. > Uçurtmamız göğe yükseldi. > Akşam yorgun eve döndük.|Sabah, öğle, akşam sözleri sırayı gösterir.|kite
      Bisiklet öğrenen Ilgaz’ın yazısını sırala.|Yeni bir bisikletim oldu. > İlk binişte dengem bozuldu. > Günlerce alıştırma yaptım. > Artık rahatça sürüyorum.|Önce zorlandı, çalıştı, sonra başardı.|bicycle
      Kek yapma anısını sırala.|Malzemeleri hazırladık. > Hamuru karıştırdık. > Kalıbı fırına verdik. > Keki dilimleyip paylaştık.|Kek pişmeden paylaşılmaz.|cupcake
      Okuma köşesi yazısını sırala.|Sınıfta boş bir köşe seçtik. > Köşeye bir raf yerleştirdik. > Rafa kitaplar dizdik. > Teneffüste kitapları okuduk.|Raf konmadan kitap dizilmez, köşe hazır olunca kullanılır.|books`),
    ...sec(`
      “Önce tohumu ektim. … onu suladım. En sonunda filiz çıktı.” Boşluğa hangisi gelir?|Sonra|İlk olarak;En son;Fakat|Ortadaki olay sonra sözüyle bağlanır.
      “Sonunda trene bindik.” cümlesinden önce hangisi yazılmalıdır?|Bilet alıp peronda bekledik.|Trenden inip eve gittik.;Yolda dağları izledik.;Gezimiz hepimiz için çok güzel geçti.|Bilet almak trene binmekten önce olur.
      Bir anı yazısına hangi cümleyle başlamak uygundur?|Geçen yaz dedemin köyüne gittim.|Böylece uzun gezimiz de sona erdi.;En sonunda eve döndük.;Daha sonra çok güldük.|İlk cümle olayın ne zaman ve nerede başladığını söyler.
      Hangi cümle bir gezi yazısının sonuna uygundur?|Akşam güzel anılarla eve döndük.|Sabah erkenden yola çıktık.;Önce çantamı hazırladım.;Otobüse binerken heyecanlıydım.|Eve dönmek gezinin son olayıdır.
      Bir olayı yazarken hangisini mutlaka anlatırız?|Kimin ne yaşadığını|Kalemin markasını;Sayfanın numarasını;Harflerin sayısını|Okuyan, olayı ve kişileri bilmek ister.
      Lina yazısında olayları karıştırdığını fark etti. Ne yapmalıdır?|Olayları numaralayıp yeniden yazmalı|Yazının başına bir başlık daha eklemeli;Bütün noktaları silmeli;Yazıyı büyük harflerle yazmalı|Numara vermek olay sırasını bulmayı kolaylaştırır.
      “Maç başladı. Takımlar sahaya çıktı. İlk golü attık.” Hangi iki cümle yer değiştirmelidir?|Birinci ile ikinci|İkinci ile üçüncü;Birinci ile üçüncü|Takımlar sahaya çıkmadan maç başlamaz.
      “Ertesi gün” sözü bir yazıda neyi bildirir?|Bir gün geçtiğini|Yerin değiştiğini;Kişinin üzüldüğünü;Yazının bittiğini|Ertesi gün, bir sonraki gün demektir.`),
    ...dy('+Olayı yazmadan önce kısa notlar almak işimizi kolaylaştırır.|Notlar, olay sırasını unutmamamızı sağlar.'),
  ],
  'tr3-t1-baslik-tahmin': [
    ...sec(`
      “Denizin Sessiz Dostları” adlı kitapta en çok ne anlatılır?|Deniz canlıları|Dağ yolları;Müzik aletleri;Uzay araçları|Başlıktaki deniz sözü konuyu sezdirir.
      “Kaçan Uçurtma” başlıklı hikâyede hangi olay geçebilir?|İpin elden kurtulması|Otobüsün geç gelmesi;Balığın oltaya gelmesi;Çorbanın taşması|Uçurtma, ipi kurtulunca kaçar.|kite
      Kapağında çadır ve yıldızlar olan kitabın adı hangisi olabilir?|Kampta Bir Gece|Mutfaktaki Koku;Kütüphanede Sabah;Sınıfın Balığı|Çadır kampı, yıldızlar geceyi gösterir.
      Kapağında karlı bir tepe ve kızak olan kitabın adı hangisi olabilir?|Beyaz Tepenin Neşesi|Plajdaki Kova;Sarı Yaprak Yağmuru;Kiraz Zamanı|Kızak ve kar kış eğlencesini gösterir.
      “Komşular el ele verip sokağı süpürdü.” diye biten metnin başlığı hangisi olabilir?|Tertemiz Sokağımız|Kayıp Anahtarın Sırrı;Uçan Balon;Uykucu Ayı|Başlık, anlatılan olaya uymalıdır.
      “Teşekkürler Postacı” başlıklı metin kime yazılmış olabilir?|Mektup dağıtan görevliye|Ekmek pişiren fırıncıya;Diş tedavi eden hekime;Tarla süren çiftçiye|Postacı mektup ve paket dağıtır.
      “Nasıl Kek Yapılır?” başlıklı metinde ne bulmayı bekleriz?|Malzemeler ve adımlar|Masal kahramanları;Hava durumu;Maç sonuçları|Başlık bir tarif okuyacağımızı gösterir.
      Tahminimiz okuduğumuz metne uymazsa ne yaparız?|Tahminimizi düzeltiriz|Metni değiştiririz;Okumayı bırakırız;Başlığı sileriz|Tahmin yanılabilir, okudukça düzeltiriz.
      Metni okumadan önce başlığa bakmak ne sağlar?|Konuyu sezmemizi|Metni ezberlememizi;Sayfayı çabuk çevirmemizi;Yazıyı düzeltmemizi|Başlık, metin için ilk ipucudur.
      Hangi başlık bilgi veren bir metne aittir?|Arılar Nasıl Yaşar?|Konuşan Sandalye;Bulutta Yürüyen Kedi;Dev ile Cüce|Bilgi veren metin gerçek bilgiler anlatır.
      “Son Dilim Kek” başlıklı metin iki kardeşi anlatıyor. Metnin konusu hangisi olabilir?|Kalanı bölüşmek|Yeni eve taşınmak;Denizde yüzmek;Ağaç dikmek|Bir dilim kek ve iki kardeş, paylaşmayı düşündürür.
      “Sabırsız Balıkçı” hikâyesinde balıkçı ne yapmış olabilir?|Oltasını hemen geri çekmiş|Saatlerce sessizce beklemiş;Balıkları tek tek saymış;Teknesini özenle boyamış|Sabırsız kişi beklemeyi sevmez.
      Bir kitabın adı “Bilmeceler” ise içindekiler nasıldır?|Cevabı bizden istenen sorular|Uzak ülkeleri anlatan gezi yazıları;Yemek tarifleri;Dizeler hâlinde şarkılar|Bilmecelerde bir şey sorulur, cevabı bulunur.`),
    ...dy('-Yalnızca başlığa bakarak metindeki bütün ayrıntıları bilebiliriz.|Başlık ipucu verir. Ayrıntıları okuyunca öğreniriz.'),
  ],
  'tr3-t1-tahmin-once': [
    ...sec(`
      “Mutfaktan yanık kokusu geliyordu.” Bundan önce ne olmuş olabilir?|Yemek ocakta unutulmuş olabilir|Tabaklar yıkanmış olabilir;Buzdolabı doldurulmuş olabilir;Pencere silinmiş olabilir|Ocakta fazla kalan yemek yanar.
      “Masada kırıntılar vardı, kurabiye tabağı boştu.” Bundan önce ne olmuş olabilir?|Kurabiyeler yenmiş olabilir|Masa silinmiş olabilir;Tabak yeni alınmış olabilir;Kurabiye pişmemiş olabilir|Kırıntılar ve boş tabak bize ipucu verir.|cookie
      “Salondaki herkes ayağa kalkmış alkışlıyordu.” Bundan önce ne olmuş olabilir?|Güzel bir gösteri bitmiş olabilir|Işıklar kesilmiş olabilir;Salonun kapısı hiç açılmamış olabilir;Yolcular inmiş olabilir|Beğenilen gösteri ayakta alkışlanır.|clap
      “Asansör bozuktu. Rüya beşinci kata nefes nefese vardı.” Rüya neden yorulmuştur?|Merdiven çıktığı için|Asansörde beklediği için;Uzun süre uyuduğu için;Kapıyı açamadığı için|Asansör bozuksa merdiven kullanılır.
      “Can, ıslak şemsiyesini kapının yanına bıraktı.” Dışarıda hava nasıldı?|Yağmurlu|Güneşli;Sisli;Rüzgârsız ve kuru|Şemsiye yağmurda ıslanır.
      Kardan adamın yerinde küçük bir su birikintisi ve bir havuç duruyordu. Ne olmuştur?|Hava ısınmıştır|Hava iyice soğumuştur;Yeniden kar yağmıştır;Havuç yeni dikilmiştir|Isınınca kar erir, geriye su ve havuç kalır.
      Nehir’in kumbarası boş, elinde yeni bir kitap var. Nehir ne yapmıştır?|Biriktirdiği parayla kitap almıştır|Kitabını arkadaşına vermiştir;Kumbarasını yeni almıştır;Kitabını okuldaki sırasında unutmuştur|Boş kumbara, paranın harcandığını gösterir.
      Öğretmen kapıyı açınca balonları gördü ve gülümsedi. Çocuklar dersten önce ne yapmıştır?|Sınıfı gizlice süslemiştir|Sınıftan çıkıp gitmiştir;Balonları satmıştır;Tahtayı söküp taşımıştır|Balonlar kendiliğinden gelmez, bir sürpriz hazırlanmış.
      Köpeğin patileri çamurluydu. Köpek eve girmeden önce neredeydi?|Islak bir bahçede|Kuru bir halıda;Temiz bir koltukta;Kapalı bir odada|Çamur, ıslak toprakta olur.|paw
      Aras fırına gitti ama ekmek alamadan döndü. Bunun nedeni hangisi olabilir?|Ekmeğin bitmiş olması|Fırının ekmekle dolu olması;Ekmeği çok sevmesi;Parasının yetmesi|Ekmek kalmadıysa alınamaz.
      Hangi ipucu, evde misafir olduğunu gösterir?|Kapıdaki yabancı ayakkabılar|Kapalı televizyon;Boş duran buzdolabı;Duvarda asılı duran eski saat|Evdekilere ait olmayan ayakkabı misafirindir.
      “Uzun bir özür notu yazıp Rüzgâr’ın sırasına bıraktı.” Daha önce ne yaşanmış olabilir?|Aralarında bir kırgınlık|Birlikte bir kutlama;Okulda bir tatil;Uzun bir yolculuk|Kırdığımız kişiden özür dileriz.
      “Pencere açıktı, perde uçuşuyordu, saksı devrilmişti.” Saksıyı ne devirmiş olabilir?|Rüzgâr|Güneş;Karanlık;Sessizlik|Uçuşan perde rüzgârı gösterir.`),
    ...sira('Doğum gününden önce ve sonra olanları sırala.|Davetiyeler dağıtıldı > Salon süslendi > Misafirler geldi > Mumlar üflendi|Hazırlık, kutlamadan önce yapılır.|candle'),
  ],
  'tr3-t1-devam': [
    ...sec(`
      “Lodos, sınıfın balığına yem vermeyi unuttuğunu akşam hatırladı.” Hikâyenin en uygun devamı hangisi?|Sabah erkenden okula gidip yem verdi.|Balık çantasını alıp eve geldi.;Akvaryum kocaman bir gemiye dönüştü.;Balık ona telefon etti.|Devam, hem olaya hem gerçeğe uygun olmalıdır.
      “Günlerce yağan yağmur sonunda dindi.” Bu hikâye hangi cümleyle güzel sürer?|Çocuklar sevinçle bahçeye koştu.|Yağmur hiç yağmamıştı.;Şemsiyeler gökyüzünü maviye boyadı.;Bahçe gece masal anlattı.|Yağmur dinince dışarı çıkılabilir.
      “Piknik sepetini açtık.” Hikâyenin devamında bir sorun çıksın istiyoruz. Hangisini yazarız?|Tabakları evde unutmuştuk.|Yiyecekler çok lezzetliydi.;Çimenler yemyeşildi.;Hepimiz güzelce doyduk.|Tabakları unutmak, çözülmesi gereken bir sorundur.
      Hikâyesini mutlu bitirmek isteyen biri hangi cümleyi yazar?|Kayıp köpek evine kavuştu.|Köpeği kimse bulamadı.;İki arkadaş küs kaldı.;Yağmur bütün planı bozdu.|Kavuşmak mutlu bir sondur.
      “Eylül yarışmada ödül alamadı.” Eylül’ün vazgeçmediğini gösteren devam hangisidir?|Ertesi gün yeni bir resme başladı.|Boyalarını hemen çöpe attı.;Bir daha resim yapmadı.;Yarışmadan bir daha hiç söz etmedi.|Yeniden başlamak, vazgeçmemektir.
      “Rüzgâr, elimdeki mektubu uçurdu.” Bu olaydan sonra hangisi gelebilir?|Mektup komşunun bahçesine düştü.|Mektubu yazmaya karar verdim.;Rüzgâr mektubu zarfa koydu.;Mektup bir gün önce yazıldı.|Uçan mektup bir yere düşer.
      Bir hikâyeyi sürdürürken kahramanın adı neden değiştirilmez?|Okuyan karıştırmasın diye|Yazı kısa olsun diye;Kahraman üzülmesin diye;Başlık silinmesin diye|Kişiler aynı kalırsa hikâye kolay anlaşılır.
      Hikâyenin devamını yazmadan önce ne yapmalıyız?|Baş bölümünü iyice okumalıyız|Son cümleyi silmeliyiz;Kendimize yeni bir kalem almalıyız;Kişileri unutmalıyız|Devamı, baştaki olaylara bağlanır.
      “… Böylece iki komşu iyi dost oldu.” Boşluğa hangi olay gelmelidir?|Bahçeyi birlikte düzenlediler.|Birbirlerine selam vermediler.;Biri erkenden taşındı.;Kapılarını çarpıp kapattılar.|Birlikte iş yapmak insanları yakınlaştırır.`),
    ...sira(`
      Tozlu kutu hikâyesinin devamını sırala.|Çatıda tozlu bir kutu bulduk. > Kutunun kapağını açtık. > İçinden eski mektuplar çıktı. > Mektupları ninemize okuduk.|Kutu açılmadan içindekiler okunmaz.|package
      Karınca ile güvercin hikâyesinin devamını sırala.|Karınca dereye düştü. > Güvercin ona bir yaprak attı. > Karınca yaprağa tutundu. > Kıyıya çıkıp teşekkür etti.|Sorun çıkar, yardım gelir, hikâye mutlu biter.|ant`),
    ...dy('-Hikâyenin devamı, baştaki olaylarla ilgisiz olmalıdır.|Devam bölümü baştaki kişi ve olaylara bağlanır.'),
  ],
  'tr3-t1-zit-anlam': [
    ...sec(`
      “Gece hava serindi, … ise güneş içimizi ısıttı.” Boşluğa “gece” sözcüğünün zıt anlamlısı gelecek. Hangisi?|gündüz|akşam;yıldız;rüzgâr|Gece ile gündüz zıt anlamlıdır.
      Hangi cümlede “zor” sözcüğünün zıt anlamlısı var?|Bu bulmaca çok kolay.|Bu bulmaca çok uzun.;Bu bulmaca çok renkli.;Bu bulmaca çok eski.|Zor sözcüğünün zıt anlamlısı kolaydır.
      Hangi ikili zıt anlamlıdır?|dost – düşman|dost – arkadaş;yürek – kalp;yuva – barınak|Öbür ikililer yakın ya da aynı anlamdadır.
      Hangi ikili zıt anlamlı değildir?|hızlı – çabuk|ilk – son;genç – yaşlı;gülmek – ağlamak|Hızlı ile çabuk aynı anlama gelir.
      “Bardak boştu, içindeki sütü bitirdim.” Cümlenin anlamlı olması için “boştu” yerine ne gelmeli?|doluydu|küçüktü;temizdi;yeniydi|İçinde süt varsa bardak doludur. Boş ile dolu zıt anlamlıdır.
      “Yemeğini yeni bitirdi, artık aç değil.” Bu kişi için hangisini söyleriz?|Tok|Uykulu;Üzgün;Susuz|Aç sözcüğünün zıt anlamlısı toktur.
      Hangi cümlede birbirine zıt iki sözcük var?|Zengin de fakir de aynı sofraya oturdu.|Güzel ve hoş bir şarkı dinledik.;Ali ve Can parkta top oynadı.;Kırmızı ve sarı çiçekler topladık.|Zengin ile fakir zıt anlamlıdır.
      “Korkak tavşan, sonunda çok … davrandı.” Tavşan değiştiyse boşluğa hangisi gelir?|cesur|ürkek;çekingen;telaşlı|Korkak sözcüğünün zıt anlamlısı cesurdur.
      “Kışın günler kısalır.” Yazın ne olur?|Günler uzar.|Günler soğur.;Günler kararır.;Günler azalır.|Kısalmak ile uzamak zıt anlamlıdır.`),
    ...dy(`
      +“Savaş” ile “barış” zıt anlamlı sözcüklerdir.|Biri kavgayı, öbürü huzuru anlatır.
      -“İri” ile “büyük” zıt anlamlı sözcüklerdir.|İri ile büyük yakın anlamlıdır. İri sözcüğünün zıddı ufaktır.
      -Bir sözcüğün zıt anlamlısı, onunla aynı anlama gelir.|Aynı anlama gelenler eş anlamlıdır. Zıt anlamlılar birbirinin karşıtıdır.`),
  ],
}
