/** 3. SINIF TÜRKÇE · 5. tema (Yeteneklerimizi Kullanıyoruz) ek soruları (sınırlar: docs/meb-kitaplar/analiz/turkce-3.md; metinler özgündür) */
import type { Gen } from '../generators/helpers'
import { cumle, dinle, dy, oku, sec, sira } from './kit'

export const TR3T5: Record<string, Gen[]> = {
  'tr3-t5-okuma-baglama': [
    ...oku('Sessiz Davul|drum|Lina davul çalmayı çok seviyordu. Ama alt katta küçük bir bebek yaşıyordu. Lina, bebek uyurken davulunu çalmıyor, ritimleri yastığın üzerinde çalışıyordu. Komşusu bunu öğrenince ona bir teşekkür notu yazdı. Bahar şenliğinde Lina sahneye çıktı. En önde, kucağında bebeğiyle komşusu oturuyordu.', `
      Lina neden yastığın üzerinde çalıştı?|Bebeği uyandırmamak için|Davulu kırıldığı için;Yastığı sevdiği için;Kolları yorulduğu için|Alt kattaki bebek uyurken gürültü yapmak istemedi.
      Sessiz Davul metninden Lina hakkında ne çıkarırız?|Düşünceli biri olduğunu|Müziği bıraktığını;Komşusuna çok kızdığını;Sahneden korktuğunu|Komşusunu rahatsız etmemek için kendine başka bir yol buldu.
      Komşunun şenliğe gelmesi neyi gösterir?|Lina’ya destek olduğunu|Gürültüden kaçtığını;Davul satın alacağını;Yolunu şaşırdığını|Komşusu en önde oturup Lina’yı izledi.`),
    ...sec(`
      Bağlama hangi sanat dalının aracıdır?|Müzik|Resim;Heykel;Fotoğraf|Bağlama telli bir çalgıdır.|music
      Hangisi telli bir çalgı değildir?|Davul|Bağlama;Gitar;Keman|Davul vurularak, telli çalgılar telleri titreştirilerek çalınır.
      “Türkü bitince salon ayağa kalkıp alkışladı.” Dinleyenler ne hissetti?|Türküyü çok beğendiler|Türküden sıkıldılar;Türküyü duymadılar;Türküye kızdılar|Ayakta alkışlamak büyük beğeniyi gösterir.|clap
      Yeni bir çalgıya başlayan arkadaşın yanlış notaya bastı. Ona ne dersin?|Çalıştıkça daha güzel olacak.|Bu çalgı sana hiç uygun değil.;Çalgını hemen sat.;Bir daha hiç çalma.|Yüreklendiren söz, çalışma isteğini artırır.
      “Can bazen vazgeçmek istedi ama her gün biraz çalıştı.” Can’ın başarısının sırrı nedir?|Düzenli çalışması|Şanslı olması;Bağlamasının pahalı olması;Hiç yorulmaması|Zorlansa da her gün çalışmayı sürdürdü.
      “Eylül piyanoya başladığında tek parça çalıyordu. Şimdi on parça çalıyor.” Aradaki sürede ne olmuştur?|Eylül kendini geliştirmiştir|Eylül piyanoyu bırakmıştır;Piyano küçülmüştür;Parçalar kaybolmuştur|Çaldığı parça sayısının artması gelişmeyi gösterir.
      Müzik metninde “prova” sözcüğü geçiyor. Hangi cümle anlamına uygundur?|Gösteriden önce prova yaptık.|Provayı yıkayıp tabağa koyduk.;Prova sokakta büyüdü.;Provayı saksıya diktik.|Prova, gösteriden önce yapılan hazırlık çalışmasıdır.
      Dedesinden türkü öğrenen bir çocuk büyüyünce türküyü kendi çocuğuna öğretiyor. Bu neyi sağlar?|Türkünün unutulmamasını|Türkünün kısalmasını;Bağlamanın eskimesini;Şarkıların bitmesini|Kültürümüz kuşaktan kuşağa aktarılarak yaşar.
      Boşluğu tamamla: “Türkü söyleyenlerin birlikte oluşturduğu topluluğa ___ denir.”|koro|takvim;sergi;hakem|Birlikte şarkı ya da türkü söyleyen topluluk korodur.|microphone
      “Yağız, konserden bir gün önce çalgısının tellerini denetledi.” Yağız nasıl biridir?|Hazırlıklı|Dalgın;Aceleci;Umursamaz|İşini önceden denetleyen kişi hazırlıklıdır.
      “İlk derste iki, ikinci derste dört, üçüncü derste altı nota öğrendi.” Böyle giderse dördüncü derste kaç nota öğrenir?|8|6;7;10|Sayı her derste iki artıyor: 2, 4, 6, 8.
      Bir metnin ana fikri “Müzik insanları birleştirir.” ise metinde hangi olay geçebilir?|Komşular birlikte türkü söyledi|Çocuk ayakkabısını bağladı;Kedi süt içti;Yağmur bütün gün durmadan yağdı|Birlikte türkü söylemek insanların müzikle buluşmasıdır.`),
  ],
  'tr3-t5-okuma-kale': [
    ...oku('Uçmayan Uçurtma|star|Cumartesi sabahı Meriç, Beste ve Umay tepede buluştu. Meriç’in yaptığı uçurtma bir türlü havalanmadı. Beste uçurtmanın kuyruğunun kısa olduğunu fark etti. Umay saçındaki kurdeleyi çözüp kuyruğa ekledi. Rüzgâr esince uçurtma bulutlara doğru yükseldi. Üç arkadaş ipi sırayla tuttu.', `
      Uçmayan Uçurtma hikâyesinde olay nerede geçiyor?|Tepede|Sahilde;Okulda;Balkonda|Üç arkadaş tepede buluştu.
      Uçmayan Uçurtma hikâyesinde sorun nasıl çözüldü?|Kuyruk uzatıldı|Yeni uçurtma alındı;Rüzgâr durdu;İp kesildi|Umay’ın kurdelesi kuyruğa eklendi.
      Uçmayan Uçurtma hikâyesinin zamanı hangisidir?|Cumartesi sabahı|Pazar günü akşamı;Cuma gecesi;Bayram günü|Hikâyenin ilk sözleri zamanı söyler.`),
    ...sec(`
      Hikâyede olayı yaşayan kişi ya da varlıklara ne denir?|Karakter|Başlık;Yer;Zaman|Karakterler hikâyedeki kişiler ya da konuşan hayvanlar olabilir.
      “Kış akşamı küçük kulübede ateş yanıyordu.” Bu cümlede olayın yeri hangisidir?|Küçük kulübe|Kış akşamı;Yanan ateş;Küçük çocuk|“Nerede?” sorusunun cevabı yeri verir.|hut
      “Sabahın ilk ışıklarında tekne kıyıdan ayrıldı.” Bu cümlede zamanı bildiren söz hangisidir?|Sabahın ilk ışıklarında|Tekne kıyıdan ayrıldı;Kıyıdan ayrıldı;Tekne|“Ne zaman?” sorusunun cevabı zamanı verir.|sunrise
      Hangisi bir hikâyenin olayı olabilir?|Kayıp köpeğin bulunması|Karanlık bir orman;Yağmurlu ve soğuk bir akşam;Yaşlı bir balıkçı|Olay, hikâyede olup bitendir. Öbürleri yer, zaman ve karakterdir.
      “Tırtıl, kelebek olunca arkadaşlarına şaşırtıcı bir gösteri yaptı.” Hikâyenin karakteri kimdir?|Tırtıl|Gösteri;Gökyüzü;Şaşkınlık|Olayı yaşayan varlık tırtıldır.|bug
      Bir takımda herkes aynı işi yapmak istiyor. En doğru çözüm hangisidir?|İşleri sırayla değiştirmek|Çalışmayı bırakmak;En hızlı koşana vermek;Birbirine küsmek|Sırayla yapınca herkes istediği işi dener.
      “Ece planı çizdi, Arda su taşıdı, Nil kumu şekillendirdi.” Takım nasıl çalışmış?|İş bölümü yaparak|Yarışarak;Tek başına;Hep acele ederek|Herkes ayrı bir işi üstlenmiş.
      Hikâyenin sonunu değiştiriyorsun. Hangi son “Dayanışma” başlığına uyar?|Kuleyi el birliğiyle yaptılar.|Herkes kendi evine gitti.;Kulenin üstüne bastılar.;Ödülü tek başına almak istedi.|Dayanışma, birlikte hareket etmektir.
      “Kumdan kalenin çevresine hendek kazdılar. Dalga geldi, kale yıkılmadı.” Hendek ne işe yaradı?|Suyu tuttu|Kumu boyadı;Kaleyi süsledi;Rüzgârı kesti|Dalganın suyu hendekte kaldığı için kale yıkılmadı.|wave
      Aynı hikâyeyi yağmurlu bir ormanda anlatırsak hangi unsur değişir?|Yer|Karakter;Başlık;Yazar|Orman olayın geçtiği yerdir.|tree2
      Hikâyede “Birden kule yıkıldı.” cümlesinden sonra en çok neyi merak ederiz?|Takımın ne yapacağını|Kumun kaç gram geldiğini;Yazarın yaşını;Kitabın kaç sayfa olduğunu|Olayın devamını merak etmek hikâyeyi okutur.`),
  ],
  'tr3-t5-cikarim': [
    ...sec(`
      “Babam kapıdan girince şemsiyesini banyoya bıraktı.” Dışarıda hava nasıldır?|Yağmurlu|Güneşli;Çok sıcak;Sisli|Islak şemsiye banyoya bırakılır, ipucu şemsiyedir.
      “Aras’ın kitabında onlarca renkli ayraç vardı.” Aras kitabı nasıl okumuştur?|Dikkatle|Hiç açmadan;Sıkılarak;Acele ederek|Çok sayıda ayraç, önemli yerleri işaretlediğini gösterir.
      “Çınar maçtan sonra rakip takımın oyuncularını tek tek kutladı.” Çınar için hangisini söyleyebiliriz?|Centilmendir|Kıskançtır;Bencildir;Kızgındır|Rakibini kutlayan sporcu saygılı ve centilmendir.
      Metinde açıkça yazmayan bilgiyi nasıl buluruz?|İpuçlarını birleştirerek|Metni kapatarak;Yalnız başlığa bakarak;Rastgele söyleyerek|Çıkarım yaparken metindeki ipuçlarından yararlanırız.|detective
      “Pencereler buğulanmıştı. Herkes atkısını sarmıştı.” Hangi mevsimdeyiz?|Kış|Yaz;İlkbahar;Yaz sonu|Buğu ve atkı soğuk havanın ipuçlarıdır.
      “Kediler mutfak kapısında bekliyordu. İçeriden balık kokusu geliyordu.” Kediler ne istiyor?|Balık yemek|Uyumak;Dışarı çıkmak;Oyun oynamak|Koku ile bekleme birleşince istekleri anlaşılır.|fish
      “Tuba’nın parmaklarında mavi, sarı ve kırmızı lekeler vardı.” Tuba biraz önce ne yapmış olabilir?|Resim|Yüzme;Dans;Satranç|Renkli lekeler boya kullandığını düşündürür.
      Hangi çıkarım “Bilal her sabah kardeşinin ayakkabısını bağlıyor.” cümlesine uyar?|Bilal kardeşine yardımcı oluyor.|Bilal kardeşinden yardım istiyor.;Bilal kardeşine küsmüş.;Bilal geç uyanıyor.|Her sabah yapılan yardım ilgi ve sevgiyi gösterir.
      Bu cümleden hangi sonuç çıkarılamaz? “Yarışı Selma kazandı, Oya ikinci oldu.”|Oya koşmayı sevmiyor|Selma, Oya’dan hızlı koştu;Yarışa en az iki kişi katıldı;Oya yarışı bitirdi|Cümlede Oya’nın koşmayı sevip sevmediğine dair ipucu yok.
      “Herkes yerine oturdu, ışıklar söndü, perde açıldı.” Bunu yazan kişi nerededir?|Tiyatroda|Fırında;Kütüphanede;Eczanede|Yerine oturmak, sönen ışık ve açılan perde tiyatroyu gösterir.
      “Masada bir pasta, sekiz mum ve paketler vardı.” Ne kutlanıyor olabilir?|Bir doğum günü|Bir spor maçı;Okulun ilk günü;Bir düğün|Mumlu pasta ve paketler doğum gününü düşündürür.
      “Kerem telefonu kapatınca zıpladı, annesine sarıldı.” Telefondaki haber nasıldı?|Sevindirici|Üzücü;Korkutucu;Sıkıcı|Zıplamak ve sarılmak sevinci gösterir.|phone
      Okur, “Ela tiyatroda heyecanlandı.” sonucunu hangi ipucundan çıkarabilir?|Elleri titriyordu.|Elbisesi yeşildi.;Tiyatro saat ikideydi.;Yanında ablası vardı.|Titreyen eller heyecanı gösterir.
      “Bahçe kapısı açıktı, köpeğin tasması yerde duruyordu.” Ne olmuş olabilir?|Köpek dışarı çıkmıştır|Köpek uyumuştur;Köpek kapıyı boyamıştır;Köpek yemek yemiştir|Açık kapı ile boş tasma birlikte bir ipucu verir.|dog`),
  ],
  'tr3-t5-benzetme': sec(`
    “Kardeşim pamuk kadar yumuşak bir sesle konuştu.” Bu cümlede pamuğa benzetilen nedir?|Ses|Kardeş;Kulak;El|Yumuşaklığı yönüyle ses pamuğa benzetilmiştir.
    “Kaplumbağa gibi yavaş yürüyorsun.” Bu söz ne anlatır?|Çok yavaş yürüdüğünü|Kabuğu olduğunu;Denizde yüzdüğünü;Hiç yürümediğini|Benzetme yavaşlığı vurgular.|turtle
    Hangi benzetme sıcaklık için uygundur?|Kum ateş gibiydi.|Kum buz gibiydi.;Kum kar kadar soğuktu.;Kum gece gibi karanlıktı.|Ateş yakıcı sıcaklığı anlatır.
    “Dans eden çocuk” için hangi benzetme uygundur?|Kelebek gibi hafif|Kaya gibi sert;Kütük gibi kıpırtısız;Çivi gibi soğuk|Kelebek hafif hafif uçar, dans eder gibidir.|butterfly
    “Gözleri zeytin gibi simsiyahtı.” Bu benzetme hangi özelliğe dayanır?|Renk|Koku;Tat;Ses|Gözler, siyah rengiyle zeytine benzetilmiştir.
    “Ayla’nın elleri buz gibiydi.” Ayla ne hissetmiş olabilir?|Üşümüştür|Terlemiştir;Acıkmıştır;Uyumuştur|Buz soğuğu anlatır, Ayla’nın elleri üşümüştür.|ice
    “Dedem çınar gibi dimdik duruyor.” Dedesi hangi yönüyle çınara benzer?|Güçlü duruşuyla|Yapraklarıyla;Rengiyle;Köküyle|Çınar uzun yaşayan, dimdik duran bir ağaçtır.|tree
    Bu cümleye en uygun benzetme hangisi? “Yarışçı pistte … koştu.”|rüzgâr gibi|kaya gibi;yorgan gibi;taş gibi|Rüzgâr hızı anlatır.|running
    Hangi cümlede benzetme yoktur?|Kardeşim topu kaleye attı.|Kardeşim aslan gibi cesur.;Yanakları elma gibi kırmızı.;Oda fırın gibi sıcaktı.|Benzetmede bir varlık, başka bir varlığa benzetilir.
    “Kalabalık, karınca yuvası gibi kaynıyordu.” Bu benzetme neyi anlatır?|Çok hareketli olduğunu|Çok sessiz olduğunu;Karınca bulunduğunu;Yerin toprak olduğunu|Karınca yuvası hareketlidir.|ant
    “Kadar” sözcüğüyle kurulmuş bir benzetme hangisidir?|Aslan kadar cesur|Akşama kadar oynadık;Beşe kadar saydım;Kapıya kadar yürüdüm|Burada bir kişi cesaretiyle aslana benzetilir. Öbürlerinde benzetme yoktur.|lion
    “Yıldızlar gökte ___ gibi parlıyordu.” Boşluğa hangisi anlamca uyar?|inci|çamur;toprak;odun|İnci parlak olduğu için yıldıza benzetilebilir.
    Zehra, “Çantam taş gibi.” dedi. Çantası nasıldır?|Çok ağır|Çok renkli;Çok yeni;Çok boş|Taş ağırlığı anlatan bir benzetmedir.|backpack
    Hangi benzetme, benzetilen şeye uymuyor?|Kar kömür gibi beyazdı.|Kar pamuk gibi yumuşaktı.;Ay tabak gibi yuvarlaktı.;Su cam gibi berraktı.|Kömür siyahtır, beyaz kar ona benzetilmez.`),
  'tr3-t5-sirala': [
    ...sira(`
      Sahneye çıkmaya hazırlanmayı sırala.|Rolünü öğren > Provada çalış > Kostümünü giy > Perde açılınca oyna|Önce çalışır, en son sahneye çıkarız.|theater
      Vazo yapımını sırala.|Kili yoğur > Vazoya biçim ver > Kurumasını bekle > Üstünü boya|Yaş kil önce biçimlenir, sonra kuruyunca boyanır.
      Yüzme öğrenmeyi sırala.|Kursa yazıl > Suya alış > Nefes çalış > Tek başına yüz|Yüzme adım adım öğrenilir.
      Koşu yarışını sırala.|Isın > Başlangıç çizgisine geç > İşareti bekle > Bitişe koş|Önce ısınır, sonra yarışa hazır oluruz.|running
      Ebru yapmayı sırala.|Suyu hazırla > Boyayı damlat > Deseni oluştur > Kâğıda aktar|Önce su, en son kâğıt gelir.
      Bir resim sergisi hazırlamayı sırala.|Resimleri yap > Resimleri çerçevele > Duvara as > Kapıyı misafirlere aç|Sergi açılınca misafirler gelir.|framed
      Voleybol maçının akışını sırala.|Takımlar sahaya çıkar > Hakem düdük çalar > Oyun oynanır > Sonuç açıklanır|Sonuç maç bitince belli olur.
      Uçurtma yapmayı sırala.|Çıtaları bağla > Kâğıdı yapıştır > Kuyruk ekle > İple uçur|Önce iskelet kurulur, sonra kaplanır.
      Satranç öğrenmeyi sırala.|Taşların adını öğren > Taşların gidişini öğren > Bir arkadaşınla oyna > Oyun bitince onu kutla|Taşları tanımadan oyuna başlanmaz.
      Fotoğraf çekmeyi sırala.|Neyi çekeceğini seç > Makineyi ona çevir > Düğmeye bas > Fotoğrafa bak|Çekilen fotoğrafa en son bakarız.|camera
      Koro yarışmasını sırala.|Şarkılar seçildi > Aylarca çalışıldı > Sahneye çıkıldı > Ödül verildi|Ödül, gösteriden sonra verilir.|microphone
      Sulu boya yapmayı sırala.|Fırçayı ıslat > Fırçayı boyaya batır > Kâğıda sür > Resmin kurumasını bekle|Sulu boyada fırça önce ıslatılır.|paint`),
    ...sec(`
      “Can önce dinledi, sonra çaldı, en sonunda türküyü besteledi.” İkinci sırada ne yaptı?|Çaldı|Dinledi;Besteledi;Uyudu|“Sonra” ikinci işi gösterir.
      Aşağıdaki işlerden hangisi antrenmandan önce yapılır?|Spor ayakkabısını giymek|Duş almak;Kupayı kaldırmak;Yorgunluktan dinlenmek|Hazırlık, işten önce gelir.
      “Kukla oynatıldı, ışık yandı, kukla yapıldı.” Olayların doğru sırası hangisidir?|yapıldı, yandı, oynatıldı|yandı, oynatıldı, yapıldı;oynatıldı, yapıldı, yandı;yandı, yapıldı, oynatıldı|Kukla önce yapılır, sahne aydınlanır, sonra oynatılır.`),
  ],
  'tr3-t5-cumle': [
    ...cumle(`
      Müzisyenler unutulmaz bir konser verdi.
      Heykeltıraş sevimli bir kedi yaptı.
      Genç yüzücü ilk madalyasını kazandı.`),
    ...sira(`
      Bu sözcüklerden soru cümlesi yap.|Yarışmayı > hangi > takım > kazandı?|Soru işareti son sözcüğe gelir.
      Bu sözcüklerden soru cümlesi yap.|Gösteride > hangi > türküyü > söyleyeceksin?|Doğru cümle: “Gösteride hangi türküyü söyleyeceksin?”`),
    ...sec(`
      “Ressam, … fırçasıyla gökyüzünü boyadı.” Boşluğa en uygun hangisidir?|ince|acıkmış;uykulu;ekşi|Fırça için “ince” denir.|palette
      “sahnede / alkışlandı / uzun süre / dansçılar” sözcükleriyle hangi cümle kurulur?|Dansçılar sahnede uzun süre alkışlandı.|Sahnede uzun dansçılar süre alkışlandı.;Alkışlandı süre dansçılar sahnede uzun.;Uzun sahnede alkışlandı süre dansçılar.|Önce kişi, sonra yer ve süre, en sonda yapılan iş gelir.
      “Antrenör, sporculara oyunun çorbasını anlattı.” Yanlış sözcük hangisidir?|çorbasını|antrenör;sporculara;anlattı|Oyunun çorbası olmaz. “Kuralını” denirse cümle anlamlı olur.
      “Yarın sahnede şiir okudum.” Cümledeki zaman uyumsuzluğu nasıl giderilir?|Yarın sahnede şiir okuyacağım.|Yarın sahnede şiir okumuştum.;Dün sahnede şiir okuyacağım.;Yarın sahnede şiir okudu.|“Yarın” gelecek zamanı anlatır.
      “Boyalar kurumadan resme …” Cümle nasıl tamamlanır?|dokunmamalıyız|acıktınız;yağıyordu;dokunabilmişler|Yaş boyaya dokunursak resim bozulur.
      Bu söz dizilerinden hangisi tamamlanmış cümledir?|Sporcular madalyalarını aldı.|Sporcuların madalyaları;Madalya alan bütün sporcular;Madalyalarını sporcular|Tamamlanmış cümlede yapılan iş belli olur.
      “Çevik sporcu engeli kolayca aştı.” Bu cümlede işi yapan kimdir?|sporcu|engel;çevik;kolayca|“Kim aştı?” sorusunun cevabı sporcudur.
      “Heykeli” sözcüğüyle hangi cümle anlamlı olur?|Heykeli müzede sergilediler.|Heykeli çorbaya kattılar.;Heykeli kulağına fısıldadı.;Heykeli denizden içtiler.|Heykel sergilenen bir eserdir.
      “Takımlar sırayla koştu … herkes çok eğlendi.” Araya hangi sözcük gelir?|ve|ya da;çünkü;veya|İki olay birbirini tamamlar, “ve” ile bağlanır.
      Bu cümleyi kısaltan ama anlamı koruyan hangisidir? “Çok güzel bir resim yapan çocuk, resmini duvara astı.”|Çocuk resmini duvara astı.|Çocuk duvarı resimle boyadı.;Resim çocuğa baktı.;Duvar resim yaptı.|Asıl iş resmi asmaktır.`),
  ],
  'tr3-t5-dogru-yanlis': [
    ...dy(`
      +Takım oyununda sıra beklemek adil davranmaktır.|Herkese eşit fırsat verilir.
      -Yalnız ünlü kişiler resim yapabilir.|Resim yapmayı herkes deneyebilir.`, 'trophy'),
    ...sec(`
      Yetenek hakkında hangisi yanlıştır?|Hiç çalışmadan gelişir|Çalıştıkça gelişir;Herkeste farklı olabilir;Desteklenince artar|Yetenek, düzenli çalışmayla gelişir.
      Satranç için hangi bilgi doğrudur?|İki kişiyle oynanır|On bir kişiyle oynanır;Suyun içinde oynanır;Topla oynanır|Satrançta iki oyuncu karşılıklı oynar.
      Hangi eşleştirme doğrudur?|sakinlik: kişilik özelliği|coşku: hikâyenin yeri;sahil: karakter;gibi: noktalama işareti|Sakin olmak kişinin genel hâlini anlatır.
      Mina, “Olimpiyat yalnızca bir yüzme yarışıdır.” dedi. Doğrusu nedir?|Olimpiyatta birçok spor dalı vardır.|Olimpiyatta yalnızca okçuluk vardır.;Olimpiyat bir çalgının adıdır.;Olimpiyat her akşam yapılır.|Okçuluk, yüzme ve koşu gibi pek çok dalda yarışılır.
      Takım çalışması için söylenenlerden hangisi yanlıştır?|Yalnızca en hızlı kişi önemlidir|Herkesin bir görevi olur;İş bölümü yapılır;Birbirimize her zaman yardım ederiz|Takımda her üyenin katkısı vardır.
      Hangi cümledeki iki bilgi de doğrudur?|Okçu ok atar, ressam resim yapar.|Ressam ok atar, okçu resim yapar.;Yüzücü yüzer, okçu türkü besteler.;Ressam resim yapar, yüzücü ok atar.|Her kişi kendi uğraşıyla eşleşmelidir.
      Yenilen arkadaşımıza ne söylemek yanlış olur?|Sen hiç oynama artık.|İyi mücadele ettin.;Bir dahaki sefere deneriz.;Tebrikler, güzel oynadın.|Kırıcı söz, oyun sevincini bozar.
      Hangi bilgi sek sek oyunu için doğrudur?|Çizgilere basmadan oynanır|Top potaya atılarak oynanır;Suyun altında oynanır;Ata binilir|Sek sek yere çizilen kutularda oynanır.
      “Düzenli çalışmak başarı getirir.” Hangi örnek bu bilgiyi doğrular?|Her gün çalışan Ada yarışı kazandı.|Ada yarış saatini unuttu.;Ada ayakkabısını kaybetti.;Ada yarıştan önce hiç koşmadı, geç kaldı.|Örnek, bilgiyi yaşanan bir olayla destekler.
      Rol model için hangisi doğrudur?|Davranışları örnek alınır|Yarışı hep sonuncu bitirir;Yalnızca filmlerde yaşar;Sahneyi süpürür|Rol model, örnek aldığımız kişidir.`),
  ],
  'tr3-t5-hangi-isaret': sec(`
    “Müzede bekledik ( ) Sergi saat kaçta açılıyor ( )” Sırayla hangi işaretler gelir?|. ve ?|? ve .;! ve ,;? ve !|İlk cümle bildirir, ikinci cümle soru sorar.
    Hangi cümle ünlem işaretiyle bitmelidir?|Vay, ne güzel bir gösteri|Gösteri akşam başladı;Gösteri ne zaman bitti;Gösteriyi babam çekti|“Vay” hayranlık bildirir.|clap
    Hangi cümle soru işaretiyle bitmelidir?|Hangi sporu daha çok seviyorsun|Yüzmeyi koşudan çok seviyorum;Yüzme yarışı bitti;Haydi, yüzelim|“Hangi” sözcüğü soru sorar.
    “Resim ( ) müzik ve tiyatro sanat dallarıdır.” Ayraca ne gelir?|Virgül (,)|Nokta (.);Soru işareti (?);İki nokta (:)|Sıralanan sözcükler virgülle ayrılır.
    “Dikkat! Kaygan zemin.” yazısında ünlem neden kullanılmıştır?|Uyarmak için|Soru sormak için;Cümleyi bağlamak için;Sayı yazmak için|Ünlem uyarı da bildirir.|stopsign
    “Yarışmanın kuralları şunlardır ( ) hile yok, sıra var.” Ayraca ne gelir?|İki nokta (:)|Soru işareti (?);Ünlem işareti (!);Kesme işareti (’)|Sıralama ve açıklamadan önce iki nokta konur.
    Bir işaret yanlış: “Türkü söylemeyi bana dedem öğretti?” Hangisi düzeltilmiş?|Türkü söylemeyi bana dedem öğretti.|Türkü söylemeyi bana dedem öğretti!;Türkü söylemeyi, bana dedem öğretti?;Türkü söylemeyi bana dedem, öğretti|Bu cümle soru değil, bilgi verir.
    “Deniz, sahneye çık!” Bu cümlede “Deniz” adından sonra neden virgül var?|Seslenilen adı ayırmak için|Cümleyi soruya çevirmek için;Cümlenin bittiğini göstermek için;Sayıları ayırmak için|Seslendiğimiz sözcükten sonra virgül konur.
    Bu iki cümleden soru olanı hangisidir ve nasıl biter?|Ödülü kim aldı?|Ödülü kim aldı.;Ödülü Ece aldı?;Ödülü Ece aldı!|“Kim” sözcüğü soru sorar, cümle soru işaretiyle biter.`),
  'tr3-t5-dogru-yazim': sec(`
    Hangi cümlede özel isim yanlış yazılmıştır?|Bugün izmir’de konser var.|Bugün Ankara’da konser var.;Bugün Bursa’da konser var.;Bugün Van’da konser var.|Şehir adları büyük harfle başlar: İzmir.
    Kişi ad ve soyadı hangisinde doğru yazılmıştır?|Selin Aydın|selin Aydın;Selin aydın;selin aydın|Ad da soyad da büyük harfle başlar.
    “Dün Tiyatroya gittik.” Bu cümledeki yanlış nedir?|“Tiyatroya” küçük harfle başlamalı|“Dün” küçük harfle başlamalı;“gittik” büyük harfle başlamalı;Sonunda soru işareti olmalı|Tiyatro özel isim değildir, cümle içinde küçük harfle yazılır.
    Hangisi özel isimdir?|Van Gölü|göl;müze;resim|Van Gölü bir gölün özel adıdır.
    “okçu sporcumuz madalya kazandı.” Bu cümlenin ilk harfi nasıl olmalıdır?|Büyük O|Küçük o;Büyük Ö;Küçük ö|Cümle büyük harfle başlar.
    Hangi cümlede özel isme gelen ek kesmeyle ayrılmıştır?|Ayşe’nin resmi çok renkli.|Ayşenin resmi çok renkli.;Ayşe-nin resmi çok renkli.;Ayşe nin resmi çok renkli.|Özel isme gelen ek kesme işaretiyle ayrılır.
    “Yazarın son kitabının adı Renkli Köprü.” Kitap adı neden büyük harfle başlar?|Kitabın özel adı olduğu için|Cümle sonunda olduğu için;İki sözcük olduğu için;Renkleri anlattığı için|Eser adları özel isimdir.|book
    Hangi cümlede küçük harf doğru kullanılmıştır?|Sahneye küçük bir köpek çıktı.|Sahneye Küçük bir köpek çıktı.;sahneye küçük bir köpek çıktı.;Sahneye küçük bir Köpek çıktı.|“Küçük” ve “köpek” özel isim değildir, cümle içinde küçük harfle yazılır.
    “Dün Karadeniz’de yağmur yağdı.” Hangi sözcük bir yerin özel adıdır?|Karadeniz|dün;yağmur;yağdı|Deniz adları özel isimdir.
    “Kardeşim çok çalıştı. madalya aldı.” Bu yazıda ne düzeltilmelidir?|“madalya” büyük harfle başlamalı|“Kardeşim” küçük harfle başlamalı;“çok” büyük harfle başlamalı;Birinci nokta silinmeli|Noktadan sonraki cümle büyük harfle başlar.
    “Papatya İlkokulu resim yarışması açtı.” Hangi sözler bir okulun özel adıdır?|Papatya İlkokulu|resim yarışması;yarışması açtı;İlkokulu resim|Okul adları özel isimdir, her sözcüğü büyük harfle başlar.
    Hangisinde cümlenin başı ve sonu doğrudur?|Bugün resim yaptık.|bugün resim yaptık.;Bugün resim yaptık;bugün resim yaptık|Cümle büyük harfle başlar, noktayla biter.`),
  'tr3-t5-tirnak-cizgi': sec(`
    Yazar söylenen sözü olduğu gibi yazıyor. Sözü hangi işaretle ayırır?|Tırnak işareti (“ ”)|Nokta (.);Virgül (,);Eğik çizgi (/)|Aynen aktarılan söz tırnak içine alınır.
    “Ela güldü. Çok komiksin, dedi.” cümlesini tırnakla düzelt.|Ela güldü. “Çok komiksin.” dedi.|“Ela güldü. Çok komiksin.” dedi.;Ela güldü. Çok “komiksin”, dedi.|Yalnız Ela’nın sözü tırnak içindedir.
    “- Nereye gidiyorsun? - Tiyatroya. - Ben de geleyim mi?” Burada kaç ayrı konuşma vardır?|3|1;2;4|Her konuşma çizgisi yeni bir konuşmayı başlatır.
    Hangisi başkasının sözünü aynen aktarmaz?|Babam sergiye gideceğimizi söyledi.|Babam, “Sergiye gidelim.” dedi.;Dedem, “Haydi!” diye seslendi.;Ablam, “Tamam.” dedi.|İlk cümlede söz değiştirilerek anlatılmış, tırnak yoktur.
    Mira, “Resmim bitti.” dedi. Bu cümlede “Mira” sözcüğünden sonra hangi işaret vardır?|Virgül|Nokta;Soru işareti;Kısa çizgi|Konuşanın adı ile sözü virgülle ayrılır.
    Karşılıklı konuşma yazıyorsun. Söz öbür kişiye geçince ne yaparsın?|Yeni satıra çizgiyle başlarım|Aynı satırda sürdürürüm;Önceki sözü silerim;Yeni sayfa açarım|Her konuşan için yeni satır ve konuşma çizgisi kullanılır.
    “Koç: Topu bana at! Mert: Tamam!” Bu yazı hangi biçimde de yazılabilir?|Her satır başına çizgi konarak|Her sözcüğe tırnak konarak;Cümleler birleştirilerek;İsimler silinerek|Karşılıklı konuşmada her satır konuşma çizgisiyle başlayabilir.
    Hangi cümlede tırnak yanlış yere konmuştur?|“Melek” ben de çizerim dedi.|Melek, “Ben de çizerim.” dedi.;Dede, “Gel bakalım.” dedi.;Ece, “Harika!” dedi.|Tırnak kişinin adını değil, sözünü içine alır.
    Ali, “Hazır mısın ( )” diye sordu. Tırnak içindeki söz hangi işaretle bitmelidir?|Soru işareti|Nokta;Virgül;İki nokta|Söylenen söz bir sorudur.
    Hikâyede tırnak işareti okura neyi gösterir?|Sözün nerede başlayıp bittiğini|Kitabın kaç sayfa olduğunu;Yazarın kaç yaşında olduğunu;Olayın nerede geçtiğini|Tırnak, söylenen sözü öteki yazıdan ayırır.
    “Şarkı söylemeyi seviyorum” diyen Nil’i anlatan doğru cümle hangisidir?|Nil, “Şarkı söylemeyi seviyorum.” dedi.|Nil “şarkı” söylemeyi seviyorum dedi.;“Nil şarkı söylemeyi” seviyorum dedi.|Nil’in sözünün tamamı tırnak içindedir.
    “- Kitabı bitirdin mi?” Bu soruya konuşma çizgisiyle yazılmış cevap hangisidir?|- Evet, dün bitirdim.|Evet, dün - bitirdim.;Evet, dün bitirdim -;Evet - dün, bitirdim.|Cevap yeni satırda, çizgiyle başlar.
    “Umut bir şiir okudu.” Bu cümlede neden tırnak yoktur?|Kimsenin sözü aktarılmıyor|Cümle noktayla bitiyor;Cümlede kişi adı geçiyor;Cümle çok kısa yazılmış|Tırnak, birinin sözünü aynen aktarırken kullanılır.
    Atasözünü aktarırken doğru yazım hangisidir?|Dedem, “Emek olmadan yemek olmaz.” der.|Dedem “emek” olmadan yemek olmaz der.;“Dedem emek olmadan yemek olmaz” der.|Atasözü tırnak içinde bütün olarak yazılır.`),
  'tr3-t5-dinle-golge': [
    ...dinle('Pofuduk’un Gösterisi|theater|Perde açıldı. Işığın önünde uzun kulaklı, kısa kuyruklu bir gölge belirdi. Gölge önce zıpladı, sonra bir havuç aradı. Ardından boynu çok uzun bir gölge geldi ve en yüksek yapraktan yedi. En sonda kabuğunu sırtında taşıyan yavaş bir gölge göründü. Çocuklar kahkahalarla alkışladı.', `
      Pofuduk’un Gösterisi’nde ilk görünen gölge hangi hayvandır?|Tavşan|Zürafa;Kaplumbağa;Aslan|Uzun kulaklar, kısa kuyruk ve havuç ipucudur.
      Pofuduk’un Gösterisi’nde yüksek yapraktan yiyen hayvan hangisidir?|Zürafa|Tavşan;Kaplumbağa;Penguen|Boynu çok uzun olan zürafadır.`),
    ...sec(`
      Karagöz oyununda gölge nerede görünür?|Perdede|Tavanda;Kitapta;Pencerede|Işık önündeki figürün gölgesi perdeye düşer.
      Karagöz’ün gölge oyunundaki arkadaşı kimdir?|Hacivat|Nasreddin Hoca;Keloğlan;Köroğlu|Gölge oyununda Karagöz ile Hacivat konuşur.
      Dinlediğin tarif hangi çalgıya uyar? “Yuvarlaktır, tokmakla vurulunca güm güm ses çıkarır.”|Davul|Flüt;Keman;Bağlama|Tokmakla vurularak çalınan çalgı davuldur.
      “İki kanadı ve sivri bir gagası var.” Bu tarif hangi kukla içindir?|Kuş|Balık;Kedi;Ayı|Kanat ve gaga kuşu tarif eder.
      Anlatanın söylediği adımı yapabilmek için ne yaparız?|Dikkatle dinleriz|Kulaklarımızı kapatırız;Sözünü keseriz;Başka odaya gideriz|Adımları doğru yapmak için önce dinleriz.|ear
      “Önce kes, sonra boya, en sonra oynat.” Yönergede ikinci adım nedir?|Boyamak|Kesmek;Oynatmak;Çizmek|Sıra: kes, boya, oynat.
      Çubuğu kukladan ayırırsak gösteride ne olur?|Kuklayı hareket ettiremeyiz|Perdedeki ışık daha çok parlar;Perde renk değiştirir;Seyirciler küçülür|Kukla çubukla tutulup hareket ettirilir.
      Karanlık olmazsa gölge oyunu nasıl olur?|Gölge iyi görünmez|Oyun daha uzun sürer;Kukla konuşur;Perde yere düşer|Karanlık ortam gölgenin belirgin olmasını sağlar.
      Tanıtım: “Kostüm ve sahne var, oyuncular rol yapıyor.” Neyi anlatır?|Tiyatroyu|Yüzmeyi;Resmi;Satrancı|Rol yapan oyuncular tiyatroda sahne alır.
      “Kuklanın gözünü siyaha, gagasını sarıya boyayın.” Hangi kukla bu tarife uyar?|Siyah gözlü, sarı gagalı|Sarı gözlü, siyah gagalı;Siyah gözlü, kırmızı gagalı;Mavi gözlü, sarı gagalı|Tarifteki iki rengi de doğru yere eşleştiririz.
      Anlatıcı, “Şapkalı ve bastonlu gölge benim kuklam.” dedi. Kuklayı nasıl buluruz?|Şapka ve bastona bakarak|Perdenin rengine bakarak;Seyircileri sayarak;Işığı kapatarak|Söylenen özellikleri gördüğümüz gölgeyle eşleştiririz.
      “Işığı aç, sonra kuklayı kaldır.” sözünü dinleyen hangi çocuk doğru yapmıştır?|Işığı açıp kuklayı kaldıran|Işığı kapatıp kuklayı kaldıran;Kuklayı kaldırıp ışığı kapatan;Işığı açıp kuklayı indiren|Yaptığı işler ve sıraları yönergeyle aynıdır.|bulb`),
  ],
  'tr3-t5-ornek-ver': sec(`
    “Sabırlı olmak iyi bir özelliktir.” Bunu hangi örnek açıklar?|Mesela sırasını beklemek.|Mesela kapıyı çarpmak.;Mesela sözü kesmek.;Mesela oyunu bozmak.|Sırayı beklemek sabırlı davranıştır.
    “Evimizde de sanat eseri olabilir.” diyen birine örnek hangisi olur?|Duvardaki el dokuması kilim|Mutfaktaki boş kavanoz;Kapıda kuruyan ıslak şemsiye;Masadaki bozuk kalem|Kilim dokumak bir el sanatıdır.
    “Birçok spor dalı bilirim, örneğin çorba.” Bu örnek neden uygun değildir?|Çorba bir spor değildir|Cümle çok kısadır;Çorba soğumuştur;“Örneğin” burada kullanılmaz|Örnek, söylenen düşünceye uymalıdır.
    “Tiyatroda farklı görevler vardır.” Bu düşünceye uygun örnek hangisidir?|Oyuncu, ışıkçı ve yönetmen|Muz, elma ve armut;Masa, sandalye ve lamba;Kar, yağmur ve sis|Bu kişiler tiyatroda ayrı görev yapar.
    Hangi cümlede örnek verilmiştir?|Birçok çalgı var, örneğin keman.|Keman çalmayı herkesten çok severim.;Bugün konsere geç kaldık.;Konser çok kalabalıktı.|“Örneğin” sözcüğü örneği başlatır.
    “Oyunlar bize kurala uymayı öğretir.” Hangi örneği verirsin?|Saklambaçta sayı bitmeden aramayız.|Çantamı kapının arkasına astım.;Akşam yemeğini birlikte yedik.;Yeni topumun rengi çok parlak.|Saklambacın kuralı bu düşünceye örnektir.
    “Emek vermek gerek.” Bu düşünceye hangi örnek uygundur?|Beyza her gün keman çalıştı.|Beyza hiç çalışmadan bekledi.;Beyza kemanı kırdı.;Beyza okula gitmedi.|Her gün çalışmak emeğe örnektir.
    “Mesela” sözcüğünün yerine hangisini kullanabiliriz?|örneğin|ama;çünkü;veya|İki sözcük de örnek verirken kullanılır.
    “Spor yapmak iyi gelir.” Hangi örnek bu düşünceye uymaz?|Bütün gün ekran karşısında kaldım.|Koşunca kendimi dinç hissettim.;Yüzünce uykum düzeldi.;Bisiklet sürünce neşelendim.|Ekran karşısında oturmak spor değildir.
    “Doğada pek çok renk vardır.” Bu söze örnek hangisidir?|Örneğin mor menekşe|Örneğin ağır kaya;Örneğin hızlı tavşan;Örneğin yüksek dağ|“Mor” bir renktir, menekşe de doğadadır.
    Konuşmanda bir örnek vermek istiyorsun. Hangi konuşma daha açıktır?|“Çocuk oyunları var, mesela istop.”|“Çocuk oyunları var, şey, işte.”;“Oyun oyun oyundur.”;“Çocuk var, var.”|İstop, çocuk oyununa açık bir örnektir.
    “Paylaşmak güzeldir.” Bu söze en uygun örneği kim vermiştir?|Berk: Kekimi Ada ile böldüm.|Selim: Kekimi sakladım.;Lale: Kekimin hepsini yedim.;Efe: Kekimi göremedim.|Keki bölmek paylaşmaktır.|cake
    Cümleyi tamamla: “Her boya başka türlü kullanılır, örneğin sulu boya için ___ gerekir.”|su|çivi;ip;kum|Örnek, sulu boyanın nasıl kullanıldığını gösterir.
    “Bazı sporlar suda yapılır.” Hangi çocuk doğru örnek verdi?|Oya: Mesela yüzme.|Kaan: Mesela satranç.;Can: Mesela koşu.;Ela: Mesela güreş.|Yüzme suda yapılan bir spordur.`),
}
