/** 2. SINIF TÜRKÇE · 7. ve 8. tema ek soruları (metinler özgündür) */
import { cumle, dinle, dy, isaret, oku, sec, sepet, sira, yazim } from './kit'

const T7_CUMLE = `
Ninem kilim dokumayı biliyor.
Davulu kim çalacak?
Bu türkü ne kadar güzel!
Komşularımıza aşure dağıttık.
Hangi yemeği seversin?
Yaşasın, şenlik başlıyor!
Kardeşim ebru yapmayı öğrendi.
Bu çini tabak nerede yapıldı?`
const T8_CUMLE = `
Oyun alanını birlikte temizledik.
Senin fikrin nedir?
Yaşasın, okulumuz açıldı!
Muhtarımız bizi dikkatle dinledi.
Sıra kimde?
Dikkat, yerler ıslak!
Kardeşimin de oy hakkı var.
Bu kuralı neden koyduk?`

export const TR2D = {
  'tr2-t7-okuma-bayram': [
    ...oku('Aşure Günü|bowl|Mutfakta kocaman bir tencere kaynıyordu. İçinde buğday, nohut ve kuru kayısı vardı. Annem aşureyi kâselere koydu, ben üstüne nar taneleri serptim. Sonra kapı kapı dolaşıp komşulara dağıttık. Fatma Teyze kâsemizi boş göndermedi, içine ceviz koydu.', `
      Tencerede ne pişiyordu?|Aşure|Çorba;Pilav;Reçel|Buğday, nohut ve kayısıyla aşure pişti.
      Çocuk aşurenin üstüne ne serpti?|Nar taneleri|Tuz;Şeker;Ceviz|Üstüne nar taneleri serpti.
      Aşureyi kimlere dağıttılar?|Komşulara|Öğretmenlere;Kuşlara;Turistlere|Kapı kapı dolaşıp komşulara dağıttılar.
      Fatma Teyze kâseye ne koydu?|Ceviz|Elma;Para;Çiçek|Kâseyi cevizle geri verdi.
      Aşure Günü metni en çok neyi anlatıyor?|Paylaşma geleneğini|Tencere yıkamayı;Ceviz toplamayı;Merdiven çıkmayı|Aşure komşularla paylaşılır.`),
    ...oku('Misafir Odası|teapot|Akşam misafirlerimiz geldi. Babam kapıyı açıp “Hoş geldiniz!” dedi. Ablam misafirlere kolonya ve şeker ikram etti. Ben terlikleri dizdim. Misafirler giderken “Bize de bekleriz.” dediler.', `
      Misafirlere kapıyı kim açtı?|Baba|Abla;Anne;Dede|Babası kapıyı açtı.
      Abla ne ikram etti?|Kolonya ve şeker|Çorba ve ekmek;Su ve simit;Pilav|Kolonya ve şeker ikram etti.
      Anlatan çocuk ne yaptı?|Terlikleri dizdi|Çay yaptı;Kapıyı kapattı;Uyudu|Terlikleri dizdi.
      Misafir gelince ne deriz?|Hoş geldiniz|Güle güle;Geçmiş olsun;İyi uykular|Gelen misafire “Hoş geldiniz.” deriz.
      Misafirler giderken ne dediler?|Bize de bekleriz|Bir daha gelmeyiz;Çok geç oldu;Kapıyı kapatın|Onlar da evlerine davet ettiler.`),
  ],
  'tr2-t7-okuma-halay': [
    ...oku('Perdedeki Gölgeler|theater|Okula bir Karagöz ustası geldi. Beyaz bir perdenin arkasında ışık yaktı. Renkli figürleri perdeye tutunca gölgeler canlandı. Karagöz her sözü yanlış anlıyor, hepimiz gülüyorduk. Gösteri bitince usta figürleri bize gösterdi.', `
      Okula kim geldi?|Bir Karagöz ustası|Bir doktor;Bir aşçı;Bir pilot|Okula bir Karagöz ustası geldi.
      Usta perdenin arkasında ne yaktı?|Işık|Ateş;Mumlu pasta;Soba|Perdenin arkasında ışık yaktı.
      Karagöz neden herkesi güldürdü?|Sözleri yanlış anladığı için|Uyuduğu için;Hiç konuşmadığı için;Ağladığı için|Her sözü yanlış anlıyordu.
      Perde hangi renkti?|Beyaz|Siyah;Kırmızı;Yeşil|Beyaz bir perde kullanıldı.
      Gösteri bitince usta ne yaptı?|Figürleri gösterdi|Perdeyi yırttı;Hemen gitti;Şarkı söyledi|Usta figürleri çocuklara gösterdi.`),
    ...oku('Suda Açan Çiçek|paint|Ebru ustası geniş bir kaba koyu bir su doldurdu. Fırçayla suyun üstüne boya serpti. İnce bir çubukla boyalardan bir lale yaptı. Kâğıdı suyun üstüne yatırıp kaldırdı. Lale artık kâğıdın üstündeydi.', `
      Usta boyayı neyin üstüne serpti?|Suyun|Taşın;Kumaşın;Camın|Boyayı suyun üstüne serpti.
      Usta hangi çiçeği yaptı?|Lale|Gül;Papatya;Menekşe|İnce bir çubukla lale yaptı.
      Desen kâğıda nasıl geçti?|Kâğıt suyun üstüne yatırıldı|Kâğıda çizildi;Kâğıt kesildi;Kâğıt katlandı|Kâğıt suya yatırılıp kaldırıldı.
      Bu sanatın adı ne?|Ebru|Halay;Fıkra;Kilim|Su üstünde boyayla yapılan sanat ebrudur.
      Usta boyayı neyle serpti?|Fırçayla|Kaşıkla;Eliyle;Süngerle|Fırçayla suyun üstüne boya serpti.`),
  ],
  'tr2-t7-benzetme': sec(`
    Ninemin saçları ___ gibi bembeyaz. Hangisi gelir?|kar|gece;kömür;toprak|Beyaz saç kara benzetilir.|oldwoman
    Davulun sesi ___ gibi gürledi. Hangisi gelir?|gök|karınca;tüy;kelebek|Gür ses gök gürültüsüne benzetilir.|drum
    Kilimin renkleri ___ gibiydi. Hangisi gelir?|gökkuşağı|duman;kömür;sis|Çok renkli şeyler gökkuşağına benzetilir.|rainbow
    Dedem ___ gibi sağlam yürüyor. Hangisi gelir?|çınar|yaprak;köpük;duman|Güçlü yaşlılar çınara benzetilir.|oldman
    Halay ekibi ___ gibi yan yana dizildi. Hangisi gelir?|inci|bulut;dağ;fırtına|Düzgün dizilenler inciye benzetilir.|friends
    Yufka ___ gibi incecik açıldı. Hangisi gelir?|kâğıt|taş;kütük;yastık|İnce şeyler kâğıda benzetilir.|bread
    Çocuğun sesi ___ gibi tatlıydı. Hangisi gelir?|bal|biber;tuz;limon|Tatlı ses bala benzetilir.|music
    Köyün havası ___ gibi serindi. Hangisi gelir?|pınar|fırın;soba;ateş|Serin hava pınara benzetilir.|mountain`),
  'tr2-t7-alfabe': sira(`
    Hayvanları alfabe sırasına diz.|arı > kedi > ördek > tavşan|a, k, ö, t sırası.|paw
    Oyunları alfabe sırasına diz.|beştaş > körebe > misket > seksek|b, k, m, s sırası.|ball
    Renkleri alfabe sırasına diz.|beyaz > kırmızı > mavi > yeşil|b, k, m, y sırası.|palette
    Yemekleri alfabe sırasına diz.|dolma > mantı > sarma > tarhana|d, m, s, t sırası.|bowl
    Eşyaları alfabe sırasına diz.|ayna > halı > masa > sandık|a, h, m, s sırası.|house
    Şehirleri alfabe sırasına diz.|Ankara > Bursa > Konya > Sivas|A, B, K, S sırası.|map
    Adları alfabe sırasına diz.|Can > Elif > Mert > Zehra|C, E, M, Z sırası.|friends
    Çiçekleri alfabe sırasına diz.|gül > lale > nergis > papatya|g, l, n, p sırası.|flower
    Sebzeleri alfabe sırasına diz.|biber > havuç > patates > soğan|b, h, p, s sırası.|carrot
    Taşıtları alfabe sırasına diz.|araba > gemi > otobüs > tren|a, g, o, t sırası.|car
    Giysileri alfabe sırasına diz.|atkı > ceket > gömlek > yelek|a, c, g, y sırası.|tshirt`),
  'tr2-t7-kultur': sec(`
    Ebru nedir?|Su üstünde yapılan resim|Bir oyun;Bir yemek;Bir çalgı|Ebruda boya suyun üstüne serpilir.|paint
    Hangisi bir çalgıdır?|Davul|Kilim;Mantı;Fıkra|Davul vurularak çalınan bir çalgıdır.|drum
    Karagöz’ün arkadaşının adı ne?|Hacivat|Keloğlan;Nasreddin;Köroğlu|Karagöz ile Hacivat gölge oyununda birliktedir.|theater
    Aşure nasıl bir gelenektir?|Komşulara dağıtılan bir tatlı|Tek başına oynanan oyun;Bir yarış;Bir çalgı|Aşure pişirilip komşularla paylaşılır.|bowl
    Türkü nedir?|Halk ezgisi|Halk oyunu;Yemek;Giysi|Türkü, halkın söylediği ezgidir.|music
    Keloğlan nerede karşımıza çıkar?|Masallarda|Haberlerde;Haritalarda;Tariflerde|Keloğlan bir masal kahramanıdır.|openbook
    Bayramda büyüklerimize ne yaparız?|Elini öperiz|Ödev veririz;Küseriz;Telefon kapatırız|El öpmek bir bayram geleneğidir.|oldwoman
    Çini nedir?|Süslü seramik|Tahta kaşık;Yün çorap;Kâğıt gemi|Çini, renkli desenlerle süslü seramiktir.|plate`),
  'tr2-t7-bayram-sepet': sepet('Davranışları sepetlere ayır.', 'Bayramda ziyaret eder, kutlar ve paylaşırız.', `
    Bayramla ilgili|gift|#f97316|Bayram harçlığı almak;“Bayramın kutlu olsun” demek;Akrabaları aramak;Kolonya tutmak;Bayram sofrası kurmak;Bayram kartı yazmak
    Bayramla ilgisiz|thinking|#64748b|Kalem açmak;Merdiven inmek;Pil değiştirmek;Kitap ayracı bulmak;Saat kurmak;Bahçe sulamak`),
  'tr2-t7-sirala': sira(`
    Aşure gününü sırala.|Aşure pişti > Kâselere konuldu > Üstüne nar serpildi > Komşulara dağıtıldı|Süsledikten sonra dağıttılar.|bowl
    Misafir ağırlamayı sırala.|Kapıyı aç > Hoş geldiniz de > İkramda bulun > Kapıya kadar uğurla|Misafiri güler yüzle karşılarız.|teapot
    Ebru yapmayı sırala.|Kaba suyu doldur > Boyayı serp > Çubukla şekil ver > Kâğıdı üstüne yatır|Desen en son kâğıda geçer.|paint
    Karagöz gösterisini sırala.|Perde kuruldu > Işık yandı > Gölgeler oynatıldı > Usta alkışlandı|Işık yanınca gölgeler görünür.|theater
    Kilim dokumayı sırala.|Yün eğrilir > İpler boyanır > Tezgâha gerilir > Kilim dokunur|Kilim emekle dokunur.|framed
    Ayran yapmayı sırala.|Yoğurdu kaba koy > Su ve tuz ekle > Çırp > Bardağa dök|Çırpınca ayran köpürür.|milk
    Şenlik gününü sırala.|Bayraklar asıldı > Davullar çalındı > Halay çekildi > Meydan temizlendi|Şenlik bitince çevre toplanır.|drum
    Masal dinlemeyi sırala.|Ninenin yanına otur > Bir varmış bir yokmuş > Masalı dinle > Teşekkür et|Masallar “Bir varmış, bir yokmuş” diye başlar.|openbook
    Mendil kapmacayı sırala.|İki takım kurulur > Mendil ortada tutulur > Adın söylenince koş > Mendili kapıp dön|Oyunda herkes sırasını bekler.|running
    Bayram kartı yazmayı sırala.|Kartını seç > Bayram dileğini yaz > Adını ekle > Akrabana gönder|Kart, uzaktakileri sevindirir.|memo
    Düğün gününü sırala.|Davetiyeler dağıtıldı > Konuklar geldi > Halay çekildi > Konuklar uğurlandı|Önce davet edilir, sonra kutlanır.|party
    Türkü öğrenmeyi sırala.|Türküyü dinle > Sözlerini öğren > Ezgisiyle söyle > Sınıfta seslendir|Dinleyerek öğreniriz.|music`),
  'tr2-t7-cumle': cumle(`
    Komşularımıza bir kâse aşure götürdük.
    Karagöz her sözü yanlış anlıyor.
    Usta suyun üstüne boya serpti.
    Dedem saz çalıp türkü söyler.
    Ninem renkli bir kilim dokudu.
    Misafirlerimize soğuk bir şerbet verdik.
    Bayramda mahallemiz çok neşeliydi.
    Nasreddin Hoca eşeğine ters bindi.
    Masallar bir varmışla başlar.
    Ebruda her desen farklı olur.`),
  'tr2-t7-dogru-yanlis': dy(`
    +Karagöz ve Hacivat gölge oyununun kahramanlarıdır.|Gölgeleri perdede oynatılır.
    -Sözlükte “kilim”, “bayrak” sözcüğünden önce gelir.|b harfi k harfinden önce gelir.
    +Misafire “Hoş geldiniz.” deriz.|Misafirimizi güler yüzle karşılarız.
    -Mantı bir halk oyunudur.|Mantı geleneksel bir yemektir.
    +Aşure komşularla paylaşılır.|Paylaşmak güzel bir geleneğimizdir.
    -Türküyü yalnızca yabancılar söyler.|Türküler bizim halk ezgilerimizdir.
    +“Kar gibi beyaz” bir benzetmedir.|Beyazlık kara benzetilmiş.`, 'gift'),
  'tr2-t7-hangi-isaret': isaret(T7_CUMLE),
  'tr2-t7-dogru-yazim': yazim(T7_CUMLE),
  'tr2-t7-konusma-uslubu': sec(`
    Kardeşine ninni söylüyorsun. Nasıl söylersin?|Yumuşak ve yavaş|Bağırarak;Çok hızlı;Kızgın|Ninni uyutmak için söylenir.|baby
    Maçta takımını destekliyorsun. Nasıl konuşursun?|Coşkulu ama saygılı|Kırıcı;Uykulu;Çok üzgün|Desteklerken kimseyi incitmeyiz.|ball
    Müze görevlisine soru soruyorsun. Hangisi uygun?|“Bu eser ne zaman yapılmış acaba?”|“Şunu söyle çabuk!”;“Hey, gel buraya!”;“Bu ne işe yarar be!”|Nazik soru sorarız.|classical
    Masal anlatırken nasıl konuşursun?|Merak uyandırarak|Alışveriş listesi okur gibi;Hiç durmadan;Kızarak|Masal, sesle canlanır.|openbook
    Arkadaşının üzücü haberini dinledin. Nasıl konuşursun?|Yumuşak ve anlayışlı|Gülerek;Şaka yaparak;Bağırarak|Üzgün kişiye anlayışla yaklaşırız.|sad
    Bilgi yarışmasında cevap veriyorsun. Nasıl konuşursun?|Kısa ve net|Şarkıyla;Fısıldayarak;Uzun uzun|Net cevap kolay anlaşılır.|trophy
    Yemek tarifi anlatırken nasıl konuşursun?|Adım adım ve açık|Sırayı karıştırarak;Çok hızlı;Bilmece gibi|Tarifte sıra önemlidir.|cook
    Müdürünle konuşurken hangi söz uygundur?|“Müsaade eder misiniz?”|“Çekil bakayım!”;“N’aber?”;“Bana ne!”|Büyüklerimizle saygılı konuşuruz.|school
    Bilmece sorarken nasıl konuşursun?|Eğlenceli ve merak uyandıran|Çok üzgün;Kızgın;Ağlamaklı|Bilmece eğlence içindir.|puzzle`),
  'tr2-t7-dinle-gorus': [
    ...dinle('Eski Oyunlar Şenliği|friends|Mahallede eski oyunlar şenliği yapıldı. Büyükler çocuklara çelik çomak ve mendil kapmaca öğretti. Muhtar, “Bu oyunlar unutulmasın.” dedi. Akşam herkes terli ama mutluydu.', `
      Muhtarın görüşüne katılan biri ne der?|“Katılıyorum, çünkü bu oyunlar bizim kültürümüz.”|“Katılmıyorum, çünkü katılıyorum.”;“Akşam oldu.”;“Muhtar kim?”|Görüşümüzü nedeniyle söyleriz.
      Muhtar neyin unutulmamasını istedi?|Eski oyunların|Yemek tariflerinin;Sokak adlarının;Telefon numaralarının|“Bu oyunlar unutulmasın.” dedi.
      “Tablet oyunu daha güzel.” diyen Can nedenini nasıl söyler?|“Çünkü onu tek başıma da oynayabiliyorum.”|“Çünkü öyle.”;“Bilmem.”;“Sana ne!”|Farklı görüşün de bir nedeni olur.
      Arkadaşın senden farklı düşünüyor. Ne yaparsın?|Dinler, nedenini sorarım|Ona küserim;Sözünü keserim;Onunla alay ederim|Farklı görüşlere saygı duyarız.
      Eski oyunları çocuklara kim öğretti?|Büyükler|Öğretmenler;Polisler;Bebekler|Büyükler çocuklara öğretti.`),
    ...dinle('Düşünen Hoca|grin|Hoca pazarda konuşan bir papağan görmüş. Papağan çok pahalıymış. Hoca evden hindisini getirip aynı fiyatı istemiş. “Hindi konuşmaz ki!” demişler. Hoca, “Konuşmaz ama düşünür!” demiş.', `
      Hoca hindisi için ne söyledi?|Konuşmaz ama düşünür|Çok hızlı koşar;Güzel şarkı söyler;Uçar|“Konuşmaz ama düşünür!” dedi.
      Hoca’nın sözünü komik bulan biri nedenini nasıl söyler?|“Çünkü hindinin düşündüğünü bilemeyiz.”|“Çünkü pazartesi.”;“Çünkü hindi mavi.”;“Neden yok.”|Nedenimiz metne uygun olmalı.
      “Düşünmek konuşmak kadar değerlidir.” görüşüne katılan ne der?|“Katılıyorum, çünkü önce düşünür sonra konuşuruz.”|“Papağan yeşildir.”;“Pazar uzaktır.”;“Hindi büyüktür.”|Görüşümüzü nedeniyle destekleriz.
      Hoca hindisini nereye getirdi?|Pazara|Okula;Denize;Eve|Hindisini pazara getirdi.
      Pazardaki papağan neden pahalıydı?|Konuşabildiği için|Çok büyük olduğu için;Uyuduğu için;Hoca’nın olduğu için|Papağan konuşabiliyordu.`),
  ],
  'tr2-t7-gorus-yaz': sec(`
    “Oyuncaklar paylaşılmalı.” görüşüne katıldığını en iyi yazan cümle hangisi?|Katılıyorum, çünkü paylaşınca oyun güzelleşir.|Katılıyorum.;Oyuncak plastiktir.;Çünkü paylaşmak.|Görüş nedeniyle birlikte yazılır.|teddy
    “Eski oyunlar unutulsun.” görüşüne katılmadığını en iyi yazan cümle hangisi?|Katılmıyorum, çünkü onlar kültürümüzün parçası.|Katılmıyorum işte.;Oyun oynadım.;Eski oyun var.|Nedenini de yazarız.|ball
    Görüş yazısında “bence” sözcüğü ne anlatır?|Benim düşüncem olduğunu|Sorunun cevabını;Tarihi;Başkasının sözünü|“Bence” kendi düşüncemizi bildirir.|thinking
    “Masallar güzeldir.” görüşünü hangi neden destekler?|Çünkü hayal gücümüzü geliştirir.|Çünkü kapı kapalı.;Çünkü bugün salı.;Çünkü masa kahverengi.|Neden, görüşle ilgili olmalı.|openbook
    “Her gün tatlı yemeliyiz.” görüşüne katılmadığını en iyi yazan cümle hangisi?|Katılmıyorum, çünkü çok şeker dişlere zarar verir.|Katılmıyorum, çünkü tabak beyaz.;Tatlı yedim.;Belki.|Nedeni açık ve doğru.|cupcake
    “Müzeleri gezmeliyiz.” görüşüne katıldığını en iyi yazan cümle hangisi?|Katılıyorum, çünkü geçmişimizi öğreniriz.|Müze büyüktür.;Katılıyorum, çünkü katılıyorum.;Müzeye gittik.|Nedeni görüşü destekliyor.|classical
    Görüş yazarken hangisi doğru değildir?|Kırıcı söz yazmak|Nedenini yazmak;Büyük harfle başlamak;Sonuna nokta koymak|Görüşümüzü saygılı yazarız.|pencil
    “Hava kirliliği önemli değil.” görüşüne katılmadığını en iyi yazan cümle hangisi?|Katılmıyorum, çünkü temiz hava sağlığımız için gerekli.|Hava var.;Katılmıyorum, çünkü olmaz.;Bulut geçti.|Nedeni açıkça yazılmış.|cloud
    “Türk kahvaltısı çok zengindir.” görüşünü hangi örnek destekler?|Peynir, zeytin, bal ve yumurta vardır.|Kahvaltı sabahtır.;Masa dört ayaklıdır.;Çay bardağı camdır.|Örnek görüşü güçlendirir.|egg2
    Arkadaşın görüşünü yazmış ama nedeni yok. Ona ne önerirsin?|“Çünkü” ile nedenini ekle|Yazını sil;Daha büyük yaz;Resmini çıkar|Neden, görüşü güçlendirir.|memo`),
  'tr2-t7-okuma-hatalari': sec(`
    Nil “kitap” yazan yeri “kapı” diye okudu. Ne yapmalı?|Dönüp doğru okumalı|Devam etmeli;Kitabı kapatmalı;Sayfayı atlamalı|Yanlış sözcük anlamı değiştirir.|book
    Efe noktada durmadan okudu, cümleler karıştı. Ne yapmalı?|Noktada kısa durmalı|Daha hızlı okumalı;Sözcük atlamalı;Sesini kısmalı|Noktada durunca anlam belli olur.|stopsign
    Lina okurken hep aynı sesle okudu. Neyi düzeltmeli?|Tonlamasını|Oturduğu yeri;Kitabın rengini;Saatini|Ses duyguya göre değişmeli.|speaker
    Ozan sözcüklerin son hecesini yuttu. Hatası neydi?|Sözcükleri eksik okumak|Çok yavaş okumak;Dik oturmak;Kitabı tutmak|Sözcükler sonuna kadar okunur.|abc
    Okurken anlamadığın bir paragraf oldu. Ne yaparsın?|Yeniden okurum|Atlarım;Kitabı atarım;Uyurum|Yeniden okumak anlamayı sağlar.|openbook`),

  'tr2-t8-okuma-salincak': [
    ...oku('Sınıfın Oyunu|raisedhand|Sınıf hangi oyunu oynayacağına karar veremedi. Kimi yakan top, kimi istop istedi. Öğretmen, “Oylama yapalım.” dedi. Herkes parmak kaldırdı ve istop kazandı. Yakan top isteyenler de karara saygı duydu.', `
      Sınıf neye karar veremedi?|Hangi oyunu oynayacağına|Nereye oturacağına;Ne yiyeceğine;Kimin geleceğine|Oyun seçmekte zorlandılar.
      Karar nasıl verildi?|Oylamayla|Kavgayla;Kurayla;Öğretmenin seçimiyle|Herkes parmak kaldırıp oy verdi.
      Hangi oyun seçildi?|İstop|Yakan top;Saklambaç;Körebe|Oylamada istop kazandı.
      Yakan top isteyenler ne yaptı?|Karara saygı duydu|Küstü;Ağladı;Oyunu bozdu|Çoğunluğun kararına uydular.
      Sınıfın Oyunu metni en çok neyi anlatıyor?|Birlikte karar vermeyi|Hızlı koşmayı;Top almayı;Parmak saymayı|Oylama ile ortak karar verildi.`),
    ...oku('Kütüphane Köşesi|books|Teneffüste kitap köşesi hep kalabalık oluyordu. Birinci sınıflar yer bulamıyordu. Aslı müdüre bir öneri yazdı: Pazartesi ve salı günleri köşe birinci sınıfların olsun. Müdür öneriyi beğendi. Artık herkese yer var.', `
      Kitap köşesinde sorun neydi?|Çok kalabalık olması|Kitapların bitmesi;Işığın yanmaması;Kapının kapanması|Köşe hep kalabalıktı.
      Kimler yer bulamıyordu?|Birinci sınıflar|Öğretmenler;Veliler;Dördüncü sınıflar|Birinci sınıflar yer bulamıyordu.
      Aslı ne yaptı?|Müdüre öneri yazdı|Kitapları sakladı;Köşeyi kapattı;Küsüp gitti|Çözüm için öneri yazdı.
      Köşe hangi günler birinci sınıfların oldu?|Pazartesi ve salı|Çarşamba ve cuma;Cumartesi ve pazar;Her gün|Pazartesi ve salı günleri onların.
      Aslı’nın davranışı için ne söylersin?|Sorunu kibarca çözdü|Herkese bağırdı;Hiçbir şey yapmadı;Kuralı bozdu|Önerisini yazarak çözüm buldu.`),
  ],
  'tr2-t8-okuma-kedi': [
    ...oku('Rampa|wheel|Sınıfımıza tekerlekli sandalye kullanan Tuna geldi. Okulun girişinde yalnızca merdiven vardı. Sınıfça müdürle konuştuk. Bir hafta sonra girişe bir rampa yapıldı. Tuna artık okula kendi başına girebiliyor.', `
      Tuna ne kullanıyor?|Tekerlekli sandalye|Bisiklet;Kaykay;Araba|Tuna tekerlekli sandalye kullanıyor.
      Okulun girişinde başta ne vardı?|Yalnızca merdiven|Asansör;Rampa;Havuz|Girişte yalnızca merdiven vardı.
      Sınıf kiminle konuştu?|Müdürle|Şoförle;Doktorla;Muhtarla|Sınıfça müdürle konuştular.
      Girişe ne yapıldı?|Rampa|Duvar;Çeşme;Salıncak|Girişe bir rampa yapıldı.
      Rampa metni en çok neyi anlatıyor?|Herkesin okula rahatça girme hakkını|Merdiven saymayı;Tamir yapmayı;Bisiklet sürmeyi|Rampa Tuna’nın hakkını korudu.`),
    ...oku('Sessiz Saat|baby|Üst katımıza yeni bir bebek geldi. Bebek öğle vakti uyuyordu. Ablamla o saatte top oynamamaya karar verdik. Bunun yerine resim yaptık. Bebeğin annesi bize teşekkür etmek için kurabiye getirdi.', `
      Üst kata kim geldi?|Yeni bir bebek|Bir kedi;Bir öğretmen;Bir doktor|Üst kata yeni bir bebek geldi.
      Bebek ne zaman uyuyordu?|Öğle vakti|Sabah;Gece yarısı;Akşam|Bebek öğle vakti uyuyordu.
      Kardeşler o saatte neyi oynamadı?|Top|Resim;Bilmece;Kukla|O saatte top oynamadılar.
      Top yerine ne yaptılar?|Resim|Yemek;Müzik;Koşu|Bunun yerine resim yaptılar.
      Bebeğin annesi neden kurabiye getirdi?|Teşekkür etmek için|Satmak için;Şikâyet etmek için;Oyun oynamak için|Sessiz oldukları için teşekkür etti.`),
  ],
  'tr2-t8-durumlar': sec(`
    Sınıfta herkes aynı anda konuşuyor. Ne yaparsın?|Parmak kaldırıp sıramı beklerim|Daha yüksek bağırırım;Masaya vururum;Dışarı çıkarım|Herkesin konuşma hakkı vardır.|raisedhand
    Oylamada senin istediğin seçilmedi. Ne yaparsın?|Karara saygı duyarım|Oyunu bozarım;Küserim;Oyları yırtarım|Çoğunluğun kararına uyarız.|friends
    Kardeşin de televizyon izlemek istiyor. Ne yaparsın?|Sırayla izleriz|Kumandayı saklarım;Onu odadan çıkarırım;Bağırırım|Hakça paylaşırız.|television
    Biri arkadaşına kırıcı bir lakap taktı. Ne yaparsın?|Bunun üzücü olduğunu söylerim|Ben de söylerim;Gülerim;Alkışlarım|Kimse kırıcı sözü hak etmez.|sad
    Yeni gelen arkadaşın Türkçeyi yeni öğreniyor. Ne yaparsın?|Yavaş konuşur, yardım ederim|Onunla konuşmam;Ona gülerim;Onu yalnız bırakırım|Herkesin eğitim hakkı vardır.|globe
    Parkta çeşme boşa akıyor. Ne yaparsın?|Musluğu kapatırım|Suyla oynarım;Görmezden gelirim;Taş atarım|Suyu korumak sorumluluğumuzdur.|droplet
    Kendini hasta hissediyorsun. Ne yaparsın?|Bir büyüğüme söylerim|Kimseye söylemem;Ağır spor yaparım;Kendim ilaç alırım|Sağlık hakkımız için büyüğümüze haber veririz.|thermometer
    Biri seni rahatsız eden bir şey yapıyor. Ne yaparsın?|“Hayır.” der, büyüğüme anlatırım|Susup saklarım;Ona hediye veririm;Kimseye söylemem|“Hayır” deme ve yardım isteme hakkımız var.|shield
    Arkadaşının resmini beğenmedin. Ne dersin?|“Emek vermişsin, renkleri güzel.”|“Çok çirkin!”;“Çöpe at!”;“Ben daha iyiyim!”|Emeğe saygı duyarız.|palette`),
  'tr2-t8-mektup': sec(`
    E-postada “Kime” bölümüne ne yazılır?|Alıcının e-posta adresi|Yemek listesi;Doğum günüm;Bir şarkı adı|E-posta oraya yazdığımız adrese gider.|laptop
    Okul müdürüne yazarken hangi hitap uygundur?|Sayın Müdürüm,|Canım arkadaşım,;Selam millet,;Hey,|Resmî yazıda saygılı hitap kullanırız.|school
    Arkadaşına yazdığın mektupta hangisi yer alabilir?|Tatilde yaptıkların|Evinin şifresi;Annenin kart numarası;Kapı kodunuz|Özel bilgiler mektupta yazılmaz.|lock
    Mektup ile e-postanın ortak yönü ne?|İkisiyle de haber veririz|İkisi de zarfa konur;İkisi de pille çalışır;İkisi de sesli okunur|İkisi de iletişim kurmamızı sağlar.|memo
    E-posta mektuptan nasıl farklıdır?|Çok daha hızlı ulaşır|Postacı getirir;Pulu vardır;Zarfa konur|E-posta saniyeler içinde ulaşır.|zap
    Gelen mektuba cevap yazarken ne yaparız?|Önce teşekkür ederiz|Mektubu yırtarız;Adımızı saklarız;Hiç yazmayız|Mektup için teşekkür etmek naziktir.|heart
    Bir öneri mektubunda ne bulunmalı?|Önerimiz ve nedeni|Bir bilmece;Oyun kuralı;Yemek tarifi|Nedenini yazınca önerimiz anlaşılır.|bulb
    “Görüşmek üzere,” sözü mektubun neresinde yer alır?|Sonunda|Başında;Ortasında;Zarfın üstünde|Bu bir kapanış sözüdür.|wave2
    E-postayı göndermeden önce ne yaparsın?|Büyüğümle birlikte kontrol ederim|Gözümü kapatırım;Herkese yollarım;Bilgisayarı kapatırım|E-postayı bir büyüğümüzle göndeririz.|laptop
    Mektupta paragrafa nasıl başlarız?|Büyük harfle|Küçük harfle;Noktayla;Virgülle|Her cümle büyük harfle başlar.|abc`),
  'tr2-t8-noktalama': sec(`
    12( )30’da buluşalım. Boşluğa ne gelir?|Nokta|Virgül;Kesme işareti;Ünlem|Saat ile dakika arasına nokta konur: 12.30.|clock
    Sayın Müdürüm( ) Boşluğa ne gelir?|Virgül|Soru işareti;Kısa çizgi;Nokta|Hitaptan sonra virgül konur.|school
    Muhtar( ) “Sizi dinliyorum.” dedi. Boşluğa ne gelir?|Virgül|Nokta;Soru işareti;Kısa çizgi|Aktarılan sözden önce virgül konur.|person
    Ne zaman geleceksin( ) Boşluğa ne gelir?|Soru işareti|Nokta;Virgül;Kesme işareti|“Ne zaman” sözü soru sorar.|calendar
    Haklarımız( ) eğitim, oyun, sağlık. Boşluğa ne gelir?|İki nokta|Soru işareti;Ünlem;Kısa çizgi|Örnekler sayılmadan önce iki nokta konur.|raisedhand
    Can( )a selam söyle. Boşluğa ne gelir?|Kesme işareti|Virgül;Nokta;Kısa çizgi|Kişi adına gelen ek kesmeyle ayrılır: Can’a.|boy
    Defter( ) kalem ve kitap getirdim. Boşluğa ne gelir?|Virgül|Nokta;Ünlem;Kesme işareti|Sıralanan sözcüklerin arasına virgül konur.|notebook
    2( ) sınıf öğrencisiyim. Boşluğa ne gelir?|Nokta|Virgül;Soru işareti;Kesme işareti|Sıra bildiren sayıdan sonra nokta konur.|backpack
    Ah( ) dizim acıdı. Boşluğa ne gelir?|Ünlem|Soru işareti;Kısa çizgi;İki nokta|Acı bildiren sözden sonra ünlem konur.|bandage`),
  'tr2-t8-sirala': sira(`
    Oylama yapmayı sırala.|Seçenekler söylenir > Herkes oy verir > Oylar sayılır > Sonuca uyulur|Oylar sayılmadan sonuç belli olmaz.|raisedhand
    Rampa hikâyesini sırala.|Tuna okula geldi > Sınıf sorunu fark etti > Müdürle konuştular > Rampa yapıldı|Birlikte çözüm buldular.|wheel
    Sınıf kuralı koymayı sırala.|Sorunu konuşuruz > Öneri getiririz > Oylarız > Kuralı panoya yazarız|Birlikte koyduğumuz kurala uyarız.|memo
    Aslı’nın önerisini sırala.|Sorunu gördü > Çözüm düşündü > Müdüre yazdı > Öneri kabul edildi|Hakkını kibarca aradı.|books
    Tartışmayı çözmeyi sırala.|Sakinleşiriz > Birbirimizi dinleriz > Çözüm buluruz > Barışırız|Sakin konuşunca anlaşırız.|handshake
    Muhtarla görüşmeyi sırala.|Randevu alırız > Kendimizi tanıtırız > İsteğimizi söyleriz > Teşekkür ederiz|İsteğimizi saygıyla söyleriz.|person
    Davetiye hazırlamayı sırala.|Kimi çağıracağını seç > Yeri ve saati yaz > Süsle > Davetiyeyi ver|Davetiyede yer ve saat yazar.|party
    Afiş hazırlamayı sırala.|Konuyu seç > Kısa bir söz yaz > Resim ekle > Afişi panoya as|“Her çocuk oynar!” gibi kısa söz seçeriz.|palette
    Yaz tatili planını sırala.|İsteklerini yaz > Günlere böl > Planı uygula > Yaptıklarını işaretle|Plan yapmak zamanı iyi kullandırır.|calendar
    Kayıp eşyayı bulmayı sırala.|Eşyanı ara > Öğretmenine söyle > Kayıp kutusuna bak > Bulunca teşekkür et|Bulamayınca yardım isteriz.|magnifier`),
  'tr2-t8-cumle': cumle(`
    Sınıfımız oylamayla karar verdi.
    Okulumuzun girişine rampa yapıldı.
    Kurallara hep birlikte uyarız.
    Aslı müdüre öneri yazdı.
    Bebek uyurken sessizce resim yaptık.
    Hakkımı kibarca ararım.
    Arkadaşımın fikrini sonuna kadar dinledim.
    Her çocuk okula gitmelidir.
    Öğretmenimize teşekkür mektubu yazdık.
    Oyuncakları sırayla kullandık.`),
  'tr2-t8-dogru-yanlis': dy(`
    +Oylamada herkesin bir oy hakkı vardır.|Her oy eşittir.
    -Farklı düşünen arkadaşımızla konuşmayız.|Farklı düşüncelere saygı duyarız.
    +E-postayı bir büyüğümüzle birlikte göndeririz.|Böylece güvende oluruz.
    -Oyunda kuralları yalnız kazanan bilir.|Kurallar herkes içindir.
    +Hasta olunca doktora gitmek hakkımızdır.|Sağlık her çocuğun hakkıdır.
    -Resmî yazıya “Selam dostum” diye başlarız.|Resmî yazıda “Sayın ...” deriz.
    +Rahatsız olduğumuz bir şeyi güvendiğimiz büyüğe anlatırız.|Yardım istemek hakkımızdır.`, 'raisedhand'),
  'tr2-t8-hangi-isaret': isaret(T8_CUMLE),
  'tr2-t8-dogru-yazim': yazim(T8_CUMLE),
  'tr2-t8-mektup-yazim': sec(`
    Hangisi mektup sonu için doğru yazılmış?|Seni özleyen arkadaşın Ada|seni özleyen arkadaşın ada;Seni özleyen Arkadaşın ada;seni özleyen arkadaşın Ada|Cümle başı ve kişi adı büyük harfle yazılır.|heart
    Tarih hangisinde doğru yazılmış?|5 Haziran|5 haziran;5, haziran;haziran 5|Belirli bir tarihte ay adı büyük harfle yazılır.|calendar
    Mektuptaki soru hangisinde doğru yazılmış?|Bize gelir misin?|Bize gelirmisin?;Bize gelir mi sin?;Bize gelir misin.|Soru eki ayrı yazılır.|thinking
    Dedeye hitap hangisinde doğru yazılmış?|Canım Dedeciğim,|canım dedeciğim;Canım Dedeciğim?;canım, dedeciğim|Hitap büyük harfle başlar, virgülle biter.|oldman
    Zarfta şehir adı hangisinde doğru yazılmış?|Bursa|bursa;bUrsa;BursA|Şehir adı büyük harfle başlar.|package`),
  'tr2-t8-konusma-turu': sec(`
    Hangisi seçim konuşmasında verilebilecek dürüst bir sözdür?|“Sınıf kitaplığını düzenli tutacağım.”|“Okulu uzaya taşıyacağım.”;“Herkese araba alacağım.”;“Dersleri yok edeceğim.”|Yapabileceğimiz sözler veririz.|books
    Röportajda ilk ne yaparız?|Kendimizi tanıtırız|Hemen gideriz;Alkışlarız;Not kâğıdını atarız|Önce kendimizi ve konuyu tanıtırız.|microphone
    Hangisi iyi bir röportaj sorusudur?|“Mesleğinizi neden seçtiniz?”|“Tamam mı?”;“Ha?”;“Gidiyor musun?”|Açık sorular bilgi almamızı sağlar.|thinking
    Bir açılışta kısa konuşma yapacaksın. Nasıl başlarsın?|“Hepiniz hoş geldiniz.”|“Güle güle.”;“Bitti.”;“Afiyet olsun.”|Topluluğu selamlayarak başlarız.|speaker
    Rakibin konuşurken ne yaparsın?|Saygıyla dinlerim|Sözünü keserim;Gülerim;Gürültü yaparım|Herkesin konuşma hakkı vardır.|ear
    Seçimi arkadaşın kazandı. Ona ne dersin?|“Tebrik ederim, başarılar.”|“Sen kazanmamalıydın.”;“Ben oynamıyorum.”;“Hiç konuşma.”|Kazananı kutlarız.|handshake
    Hangisi bilgi veren bir konuşmadır?|Arıların nasıl bal yaptığını anlatmak|Şaka yapmak;Şarkı söylemek;Selam vermek|Bilgi veren konuşma bir konuyu öğretir.|bee
    Telefonda konuşmaya nasıl başlarsın?|“Alo, ben Can. İyi günler.”|“Sen kimsin?”;“Kapat!”;“Neden aradın?”|Telefonda önce kendimizi tanıtırız.|telephone
    Oy verirken neye bakarız?|Sınıf için neler yapacağına|Ayakkabısının rengine;Boyuna;Çantasına|Adayın düşüncelerine göre seçeriz.|raisedhand`),
  'tr2-t8-okuma-ortami': sec(`
    Okurken kitabı gözünden ne kadar uzakta tutarsın?|Kolumu biraz bükünce olduğu kadar|Burnuma değecek kadar;Odanın öbür ucunda;Sırtımın arkasında|Uygun uzaklık gözümüzü korur.|eye
    Yatarak okuyunca kolun ağrıyor. Ne yaparsın?|Kalkıp oturarak okurum|Daha çok yatarım;Kitabı atarım;Işığı kapatırım|Doğru duruş rahat okutur.|seat
    Uzun süre okudun, gözün yoruldu. Ne yaparsın?|Uzağa bakıp dinlenirim|Kitaba yaklaşırım;Işığı kısarım;Gözümü ovuştururum|Kısa molalar gözü dinlendirir.|eyes
    Bahçede okuyorsun, güneş gözüne geliyor. Ne yaparsın?|Gölgeye geçerim|Güneşe bakarım;Kitabı ıslatırım;Okurken koşarım|Çok parlak ışık gözü yorar.|tree
    Okuma köşende hangisi bulunabilir?|Rahat bir minder|Çalan davul;Açık televizyon;Akan su|Rahat ve sessiz bir köşe seçeriz.|books
    Teneffüste okumak istiyorsun, sınıf gürültülü. Nereye gidersin?|Kütüphaneye|Top sahasına;Kantin sırasına;Merdivene|Kütüphane sessizdir.|school
    Okurken yanında yiyecek olursa ne olabilir?|Kitap lekelenebilir|Kitap uzar;Daha hızlı okunur;Sayfa çoğalır|Yiyecek sayfaları kirletir.|cookie
    Odayı okumadan önce neden havalandırırız?|Temiz hava dikkatimizi artırır|Kitap uçsun diye;Üşümek için;Işık azalsın diye|Temiz havada daha dinç oluruz.|house
    Işık, okurken nereden gelmeli?|Sayfayı aydınlatacak yerden|Yalnız gözümüze;Hiçbir yerden;Kapının altından|Işık sayfaya düşmeli.|bulb`),
  'tr2-t8-iyi-aliskanlik': sec(`
    Her akşam aynı saatte okumak ne işe yarar?|Okumayı alışkanlık yapar|Kitabı küçültür;Uykuyu bitirir;Sayfayı siler|Düzenli okuma alışkanlık olur.|clock
    Bitirdiğin kitapları bir listeye yazarsan ne olur?|Ne okuduğumu görürüm|Kitaplar kaybolur;Okumayı unuturum;Defterim küçülür|Liste bizi yeni kitaplara özendirir.|memo
    Mira kitabı bitirince arkadaşına anlattı. Bu ne kazandırır?|Kitabı daha iyi hatırlatır|Kitabı eskitir;Zamanı durdurur;Kitabı kısaltır|Anlatmak öğrenmeyi güçlendirir.|friends
    Hangisi iyi bir okuma alışkanlığıdır?|Ayraç kullanmak|Sayfa kıvırmak;Kitaba yazı karalamak;Kitabı yere atmak|Ayraç sayfaları korur.|book
    Kitap çok zor geldi. Ne yaparsın?|Düzeyime uygun kitap seçerim|Bir daha okumam;Kitabı saklarım;Sayfaları yırtarım|Uygun kitap okumayı sevdirir.|books
    Yeni öğrendiğin sözcüğü ne yaparsın?|Bir cümlede kullanırım|Hemen unuturum;Üstünü çizerim;Kimseye söylemem|Kullandığımız sözcüğü unutmayız.|pencil
    Kaan her gün on sayfa okuyor. Bu hafta ne yapmalı?|Bunu sürdürmeli|Bırakmalı;Kitabı kapatmalı;Yalnız resme bakmalı|İyi alışkanlıklar sürdürülür.|calendar
    Okurken sorular düşünmek ne işe yarar?|Metni daha iyi anlamaya|Kitabı ağırlaştırmaya;Işığı artırmaya;Okumayı bitirmeye|“Şimdi ne olacak?” diye düşünürüz.|thinking
    Ela farklı türde kitaplar okuyor: masal, şiir, bilgi. Bu ona ne kazandırır?|Yeni şeyler öğrenmeyi|Hep aynı şeyi;Hiçbir şeyi;Uyumayı|Her tür bize başka şeyler katar.|openbook
    Kitaplarımızı okuyunca ne yaparız?|Yerine koyarız|Yere bırakırız;Islatırız;Bahçede unuturuz|Kitaplarımıza özen gösteririz.|books`),
  'tr2-t8-yazma-plani': [...sec(`
    Yazma planında “Konu” bölümüne ne yazılır?|Ne hakkında yazacağım|Kaç yaşında olduğum;Saatin kaç olduğu;Kalemin rengi|Önce konumuzu belirleriz.|pencil
    “Parkımız temiz olsun” yazısının planında hangisi yer alabilir?|Çöp kutusu sayısı artmalı.|Balinalar çok büyüktür.;Dün çorba içtim.;Ay gece görünür.|Düşünceler konuyla ilgili olmalı.|wastebasket
    Planındaki düşünceleri nasıl sıralarsın?|Önemlisinden başlayarak|Gözüm kapalı;Hiç sıralamam;Rastgele|Sıralı düşünce kolay anlaşılır.|numbers
    Yazdıktan sonra planına neden bakarsın?|Eksik kalan var mı görmek için|Planı yırtmak için;Resim yapmak için;Yazıyı silmek için|Plan, unuttuğumuzu gösterir.|memo
    Yazının giriş bölümünde ne yaparız?|Konuyu tanıtırız|Teşekkür edip bitiririz;Adresi yazarız;Resmi keseriz|Okuyan ne anlatacağımızı girişte öğrenir.|book`), ...sira(`
    “Oyun hakkım” yazısı için sırala.|Konumu yazarım > Düşüncelerimi sıralarım > Cümlelerimi kurarım > Hatalarımı düzeltirim|Yazmadan önce planlarız.|ball
    Teşekkür yazısı planla. Sırala.|Kime yazacağımı seçerim > Neye teşekkür edeceğimi düşünürüm > Yazımı yazarım > Yazımı veririm|Kime yazdığımızı bilmek sözümüzü seçtirir.|heart
    Afiş yazısı planla. Sırala.|Konuyu belirlerim > Kısa bir söz bulurum > Kâğıda yazarım > Yazım hatasına bakarım|Afişte kısa ve net yazılır.|palette
    Tatil yazısı planla. Sırala.|Tatilimi düşünürüm > Üç olay seçerim > Olayları sırayla yazarım > Yazıma başlık koyarım|Olaylar oluş sırasıyla anlatılır.|sun2`)],
  'tr2-t8-kime-yaziyorum': sec(`
    Yurt dışındaki kuzenine yazıyorsun. Neyi anlatırsın?|Buradaki haberleri|Sınıftaki sıra sayısını;Trafik levhalarını;Kalem fiyatlarını|Uzaktaki yakınımız haberlerimizi merak eder.|globe
    Öğretmenine not yazıyorsun. Hangisi uygun?|Öğretmenim, yarın doktora gideceğim.|Yarın yokum ha!;Hey, gelmiyorum.;Sana ne.|Öğretmenimize saygılı yazarız.|teacher
    Sınıf panosuna duyuru yazıyorsun. Okuyan kim?|Bütün sınıf|Yalnız annem;Yalnız ben;Kedim|Duyuruyu herkes okur.|notebook
    Belediyeye park isteği yazıyorsun. Hangi söz uygun?|Mahallemize park yapılmasını rica ederiz.|Hemen park yapın!;Park yoksa küserim.;Bana park alın.|İsteğimizi “rica ederiz” diye bildiririz.|tree
    Ninen gözlüksüz okuyamıyor. Mektubunu nasıl yazarsın?|Büyük ve okunaklı|Minicik harflerle;Karalayarak;Çok açık renkle|Okuyanı düşünerek yazarız.|oldwoman
    Kendine günlük yazıyorsun. Neler yazabilirsin?|Bugün hissettiklerimi|Resmî istekleri;Otobüs saatlerini;Market fişini|Günlük duygularımızı yazdığımız defterdir.|notebook
    Arkadaşın doğum günü davetine gelemeyecek. Ona ne yazarsın?|Üzüldüm, sana pasta ayıracağım.|Bir daha konuşmayalım.;Zaten istemiyordum.;Bana ne.|Anlayışlı sözler yazarız.|cake
    Bir yazara mektup yazıyorsun. Hangisi uygun?|Kitabınızı çok sevdim, teşekkür ederim.|Kitabın sayfası çok.;Bana bak.;Kapağı ver.|Emeğe teşekkür ederiz.|book
    Küçük kardeşine yazdığın notta neyi kullanmazsın?|Bilmediği zor sözcükleri|Kısa cümleleri;Resimleri;Büyük harfleri|Okuyanın yaşına uygun yazarız.|baby
    Mektubu kime yazdığını okuyan nereden anlar?|Hitap sözünden|Kâğıdın renginden;Kalemin ucundan;Nokta sayısından|“Sevgili Ayşe,” kime yazıldığını gösterir.|memo`),
}
