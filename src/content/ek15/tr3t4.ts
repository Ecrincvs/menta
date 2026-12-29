/** 3. SINIF TÜRKÇE · 4. tema (Bilgi Hazinemiz) ek soruları (sınırlar: docs/meb-kitaplar/analiz/turkce-3.md; metinler özgündür) */
import type { Gen } from '../generators/helpers'
import { cumle, dy, oku, sec, sira } from './kit'

export const TR3T4: Record<string, Gen[]> = {
  'tr3-t4-okuma-kart': [
    ...oku('Sıradaki Okur|umbrella|Hasan yağmurlu bir günde mahalle kütüphanesine gitti. Şemsiyesini askıya astı, ıslak ellerini kuruladı. Kütüphaneci Nur Hanım, “Kitaplar sudan hoşlanmaz.” diyerek gülümsedi. Hasan kuşları anlatan bir kitap arıyordu ama kitabı başka biri almıştı. Nur Hanım onun adını sıraya yazdı. Üç gün sonra Hasan’a haber geldi. Kitap artık raftaydı.', `
      Hasan kütüphaneye girince neden ellerini kuruladı?|Kitaplar ıslanmasın diye|Elleri soğuktan üşüdüğü için;Yemek yiyeceği için;Resim yapacağı için|Nur Hanım’ın sözü ipucudur: Kitaplar sudan zarar görür.
      Hasan aradığı kitabı o gün neden alamadı?|Kitabı başka biri almıştı|Kütüphane erken kapanmıştı;Kartını unutmuştu;Kitap ıslanmıştı|Kitap o sırada başka bir okurdaydı.
      Sıradaki Okur metninin konusu nedir?|Hasan’ın istediği kitabı beklemesi|Yağmurun nasıl oluştuğu;Kuşların nasıl uçtuğu;Hasan’ın şemsiyesinin kaybolması|Metin, Hasan’ın istediği kitaba kavuşmasını anlatır.`),
    ...sec(`
      Penguenlerin yaşamını merak ediyorsun. Kütüphanede hangi rafa bakarsın?|Hayvanlar|Masallar;Yemek tarifleri;Spor dalları|Penguen bir hayvandır, kitabı o konunun rafında durur.|penguin
      Bugün ayın 3’ü. Ödünç kitabı 14 gün sonra geri vereceksin. Ayın kaçında getirirsin?|17’sinde|10’unda;14’ünde;27’sinde|3 ile 14’ü toplarız: 17.|calendar
      “Toprak, ödünç kitabın bir sayfasını yanlışlıkla yırttı ve bunu kütüphaneciye söyledi.” Toprak nasıl davrandı?|Dürüst|Şakacı;Telaşlı;Umursamaz|Hatasını saklamadan söylemek dürüstlüktür.
      Hangisi kütüphanecinin görevi değildir?|Öğrencilere karne vermek|Kitapları raflara dizmek;Aranan kitabı bulmak;Ödünç kitapları kaydetmek|Karneyi öğretmen verir. Kütüphaneci kitaplarla ve okurlarla ilgilenir.
      Ödünç alma süresi doldu ama kitabı bitiremedin. Ne yaparsın?|Kütüphaneciden süre isterim|Kitabı evde saklarım;Kalan sayfaları koparırım;Kitabı bir arkadaşıma satarım|Kitap başkalarının da hakkıdır, bu yüzden süreyi izin alarak uzatırız.
      Boşluğu tamamla: “Geri vermek üzere aldığımız kitaba ___ kitap denir.”|ödünç|hediye;satılık;kayıp|Ödünç, geri vermek üzere alınan demektir.
      Raftan aldığın kitap ilgini çekmedi. Onu ne yaparsın?|Aldığım yere geri koyarım|Masanın altına bırakırım;Başka bir rafa sıkıştırırım;Pencerenin önüne koyarım|Yerine konan kitabı sonraki okur kolayca bulur.
      Raflara konu adlarının yazılması en çok neyi kolaylaştırır?|Aranan kitabı bulmayı|Kitabı hızlı okumayı;Kitabı ezberlemeyi;Rafları boyamayı|Konu adı, kitabın nerede olduğunu gösterir.|magnifier
      Hangi kitap “Bilim” rafında durmaz?|Keloğlan ile Dev|Gezegenleri Tanıyalım;Suyun Yolculuğu;Makineler Nasıl Çalışır?|Keloğlan bir masal kahramanıdır, kitabı masallar rafında durur.
      “Arya kitabın kapağına baktı, arka yazısını okudu, birkaç sayfa çevirdi.” Arya ne yapıyor?|Okuyacağı kitabı seçiyor|Kitabı onarıyor;Kitabı kütüphaneye geri veriyor;Kitaba ad buluyor|Kapak ve arka yazı kitabın konusu hakkında fikir verir.
      “Tuna, kütüphane kitabının kenarlarına resim çizdi.” Tuna’nın yanlışı nedir?|Ortak kitaba zarar vermesi|Resim yapmayı sevmesi;Kitap okumak istemesi;Kütüphaneye tek başına gitmesi|Kütüphane kitabını bizden sonra başkaları da okur.
      “Kütüphaneci fısıldayarak konuştu, çocuklar da sesini alçalttı.” Çocuklar neden böyle yaptı?|Okuyanları düşündükleri için|Boğazları ağrıdığı için;Birbirlerine küstükleri için;Acele ettikleri için|Kütüphanede başkalarının okuma hakkına saygı gösteririz.|shush`),
  ],
  'tr3-t4-okuma-sayfa': [
    ...oku('Sayfadan Taşan Dalga|crab|Cem masal kitabını açınca odaya deniz kokusu yayıldı. Sayfadan küçük bir dalga taşıp halıyı ıslattı. Dalgayla gelen yengeç, “Masalımın sonunu unuttum, bana okur musun?” dedi. Cem son sayfayı ona okudu. Yengeç teşekkür edip dalgaya atladı. Cem gözlerini ovuşturdu. Halı kupkuruydu, kitap da dizlerinin üstünde açık duruyordu.', `
      Yengeç, Cem’den ne istedi?|Masalın sonunu okumasını|Halıyı kurutmasını;Kitabı kapatıp uyumasını;Denize gitmesini|Yengeç masalının sonunu unutmuştu.
      Halının kuru olması bize ne düşündürür?|Olanların bir hayal olduğunu|Güneşin çok yaktığını;Halının değiştirildiğini;Yengecin halıyı sildiğini|Dalga gerçek olsaydı halı ıslak kalırdı.
      Sayfadan Taşan Dalga metninde hangisi gerçekte olabilir?|Cem’in kitabı dizinde tutması|Yengecin konuşması;Sayfadan dalga taşması;Kitabın içinden yengeç çıkması|Kitabı dizimize koyup okuyabiliriz, öbürleri hayal ürünüdür.`),
    ...sec(`
      Hangi söz bir masalın başında söylenir?|Bir varmış, bir yokmuş|Gereğini arz ederim;Sayın yolcularımız;Sevgili günlüğüm|Masallar kalıplaşmış sözlerle başlar.
      “Kurbağa kuyunun başında prensese şarkı söyledi.” Bu cümleyi hayal ürünü yapan nedir?|Kurbağanın şarkı söylemesi|Kuyunun başında durulması;Prensesin orada olması;Kuyuda su bulunması|Kurbağalar vraklar ama sözlü şarkı söyleyemez.|frog
      Masaldaki çocuk uçan halıya bindi. Masalın devamında ne olmasını bekleriz?|Uzak bir ülkeye uçmasını|Halıyı satıp eve dönmesini;Halının altını süpürmesini;Matematik ödevi yapmasını|Uçan halı bizi bir yolculuğa hazırlar, tahminimizi bu ipucuna göre yaparız.
      Masaldaki baykuş ders verebilir. Gerçek baykuş hangisini yapar?|Geceleri avlanır|Kitap okur;Sözcük öğretir;Gözlük takar|Baykuşlar gece avlanan kuşlardır.
      Hangisi bir masal kitabının adı olabilir?|Konuşan Ay ile Küçük Ayı|Evde Sebze Yetiştirme;Trafik Kuralları;Vücudumuzu Tanıyalım|Ay’ın konuşması masallarda olur. Öbür adlar bilgi kitabına uyar.
      Yaşanmış bir olayı anlatan metinde hangisi bulunmaz?|Yürüyen bir dağ|Yağan bir yağmur;Uçan bir martı;Kaybolan bir çanta|Dağların yürümesi yalnızca masallarda olur.
      “Kitabı açınca kendimi ormanda buldum.” diyen biri aslında ne anlatmak ister?|Okurken ormanı hayal ettiğini|Yolunu kaybettiğini;Ormanda eski bir kitap bulduğunu;Kitabı ağaca astığını|Kitaplar bizi hayalimizde başka yerlere götürür.
      Resmi olmayan bir masal okuyorsun. Kahramanları nasıl görürsün?|Zihnimde canlandırarak|Kitabı ters çevirerek;Sayfaları atlayarak;Kitabı uzağa koyarak|Okuduklarımızı zihnimizde resme dönüştürürüz.|thinking
      “Evvel zaman içinde…” sözü masalda neyi anlatır?|Zamanın belli olmadığını|Olayın dün geçtiğini;Saatin kaç olduğunu;Masalın bittiğini|Masallarda olayın ne zaman geçtiği belirsizdir.
      “Rüyasında balina ile yarışan Ömer, sabah yüzme kursuna yazılmak istedi.” Rüya, Ömer’i nasıl etkiledi?|Yüzmeye istek duydu|Denizden korktu;Uyumaktan vazgeçti;Balinaya kızdı|Rüyası onda yüzme isteği uyandırdı.
      Hangi çocuk hayal gücünü kullanıyor?|Buluttan bir ejderha masalı uyduran|Sıranın boyunu cetvelle ölçen;Çantasını programa göre hazırlayan;Raftaki kitapları sayan|Olmayan bir şeyi zihinde kurmak hayal gücüdür.
      “Kaan, masaldaki devi kahverengi sakallı çizdi. Oysa masalda sakaldan söz edilmiyor.” Kaan sakalı nasıl buldu?|Kendi hayalinden ekledi|Masalda okudu;Devi gerçekten gördü;Kitaptan kopyaladı|Metinde yazmayanı hayalimizle tamamlayabiliriz.`),
  ],
  'tr3-t4-neden-sonuc': [
    ...sec(`
      “Pencere açık kaldığı için oda soğudu.” Bu cümlede neden hangisidir?|Pencerenin açık kalması|Odanın soğuması;Odanın büyük olması;Pencerenin kapanması|“İçin” sözünden önce neden söylenmiştir.
      “Rüzgâr çok esti, bu yüzden vapur seferleri durdu.” Bu cümlede sonuç hangisidir?|Vapur seferlerinin durması|Rüzgârın çok esmesi;Vapurun çok yeni ve büyük olması;Denizin tuzlu olması|“Bu yüzden” sözünden sonra sonuç gelir.|ship
      Hangisi neden–sonuç cümlesi değildir?|Dedem bahçede çay içiyor.|Acıktığım için yemek yedim.;Yorulduk, bu yüzden dinlendik.;Üşüdüm çünkü montum yoktu.|Bu cümle bir işi bildirir, nedenini söylemez.
      “Şemsiyemi açtım. Yağmur başladı.” Bu cümleler “çünkü” ile nasıl birleşir?|Şemsiyemi açtım çünkü yağmur başladı.|Yağmur başladı çünkü şemsiyemi açtım.;Çünkü şemsiyemi açtım yağmur başladı.;Şemsiyemi çünkü açtım yağmur başladı.|“Çünkü” sözünden sonra neden yazılır. Neden, yağmurun başlamasıdır.|umbrella
      “Sınav bitti. Herkes derin bir nefes aldı.” İki cümleyi en uygun hangi söz bağlar?|bu nedenle|çünkü;ya da;veya|İkinci cümle birincinin sonucudur, onu “bu nedenle” bağlar.
      “Saksıdaki çiçek soldu.” Bu olayın nedeni hangisi olabilir?|Uzun süre sulanmaması|Saksının sarı olması;Çiçeğin güzel kokması;Pencerenin temiz olması|Bitkiler susuz kalınca solar.|plantpot
      “Gece boyunca lapa lapa kar yağdı.” Bu olayın sonucu hangisi olabilir?|Sabah her yer bembeyazdı.|Ağaçların yaprakları yeşerdi.;Göl ısındı.;Çiçekler açtı.|Yağan kar yerleri örter.|snowflake
      Hangi cümlede “çünkü” yanlış yerde kullanılmıştır?|Hastalandım çünkü okula gidemedim.|Okula gidemedim çünkü hastalandım.;Sevindim çünkü kitabım geldi.;Koştum çünkü zil çaldı.|Hastalanmak nedendir, bu yüzden “çünkü” sözünden sonra gelmeliydi.
      Boşluğa hangisi gelir? “Elektrik kesildiği ___ ışıklar söndü.”|için|ama;veya;çünkü|“Kesildiği için” sözü ışıkların sönme nedenini bildirir.|bulb
      “Cemre düştü, hava ısındı, dağdaki karlar eridi.” Karlar neden eridi?|Hava ısındığı için|Dağ yüksek olduğu için;Kar beyaz olduğu için;Gece olduğu için|Olaylar zincir gibidir: Isınan hava karı eritir.
      “Saat çalmadı, Umut geç uyandı, servisi kaçırdı.” Olayların ilk nedeni hangisidir?|Saatin çalmaması|Umut’un geç uyanması;Servisin kaçması;Umut’un acele etmesi|Her şey saatin çalmamasıyla başladı.|clock
      Bir olayın nedenini öğrenmek için hangi soruyu sorarız?|Niçin geç kaldın?|Saat kaçta geldin?;Yanında kim vardı?;Nereye oturdun?|“Niçin” ve “neden” sözcükleri nedeni sorar.
      Cümleyi tamamla: “Masalın sonunu merak ettiğim için …”|kitabı elimden bırakamadım|kitabın kapağı maviydi;raflar çok yüksekti;kalemim kırıldı|Merak etmek neden, okumayı sürdürmek sonuçtur.
      Cümleyi tamamla: “Kitabın sayfaları ıslandı, bu nedenle …”|onları havluyla kuruttuk|kitap dün basılmıştı;yazar çok ünlüydü;kütüphane o gün kalabalıktı|“Bu nedenle” sözünden sonra sonuç söylenir.`),
  ],
  'tr3-t4-baglac': sec(`
    “Tatlı olarak elma veya armut alabilirsin.” Bu cümleden ne anlarız?|İkisinden birini seçeceğimizi|İkisini de alacağımızı;İkisini de alamayacağımızı;Yalnızca elma olduğunu|“Veya” seçenek sunar.|apple
    “Çay ya da ıhlamur içelim.” Bu cümlede “ya da” yerine hangisi gelebilir?|veya|çünkü;ama;fakat|“Ya da” ile “veya” seçenek bildirir, birbirinin yerine kullanılır.
    “Koştum ama yetişemedim.” Bu cümlede “ama” yerine hangisi gelebilir?|fakat|çünkü;veya;ile|“Ama” ile “fakat” aynı görevi yapar, karşıt durumları bağlar.
    “Ceren ile Kuzey satranç oynadı.” Bu cümlede “ile” yerine hangisi gelebilir?|ve|ama;çünkü;fakat|Burada “ile” iki kişiyi birbirine bağlar, “ve” de aynı işi görür.
    Hangi cümlede “ama” doğru kullanılmıştır?|Kitap kalındı ama çabuk bitti.|Kalem ama silgi aldım.;Uyudum ama uykum vardı diye.;Ali ama Ece geldi.|“Ama” beklenmeyen, karşıt bir durumu bağlar.
    Hangi cümlede bir seçim yapmamız isteniyor?|Şiir veya masal okuyalım.|Şiir ve masal okuduk.;Şiiri okudum çünkü kısaydı.;Şiir uzun ama güzeldi.|“Veya” seçenek sunar.
    “Kalem ___ silgi aldım ___ defter almayı unuttum.” Boşluklara sırayla ne gelir?|ve, ama|ama, ve;çünkü, ve;veya, çünkü|“Ve” iki eşyayı, “ama” karşıt iki durumu bağlar.
    “Hava güneşliydi fakat …” Cümle nasıl devam etmelidir?|rüzgâr çok sertti|herkes ısındı;güneş parlıyordu;gökyüzü açıktı|“Fakat” sözünden sonra beklenmeyen bir durum söylenir.|cloudsun
    “Raftan şiir kitabı ve sözlük aldım.” Hangi sözcük iki adı birbirine bağlıyor?|ve|raftan;kitabı;aldım|“Ve” tek başına anlam taşımaz, sözcükleri bağlar.
    Tek başına anlamı olmayan, sözcükleri bağlayan söz hangisidir?|ile|defter;okumak;mavi|“İle” sözcükleri birbirine bağlar. Öbürlerinin kendi anlamı vardır.
    Boşluğa hangi sözcük gelir? “Bu kitabı çok sevdim ___ kahramanı bana benziyor.”|çünkü|veya;ile;ama|Kahramanın benzemesi, kitabı sevmenin nedenidir.
    “Kapıyı çaldım. Kimse açmadı.” Bu iki cümle en iyi nasıl birleşir?|Kapıyı çaldım ama kimse açmadı.|Kapıyı çaldım çünkü kimse açmadı.;Kapıyı çaldım ya da kimse açmadı.;Kapıyı çaldım ile kimse açmadı.|Beklenen kapının açılmasıydı. Karşıt durumu “ama” bağlar.|bell
    Hangi cümlede bağlayan söz yanlış seçilmiştir?|Uyudum veya çok yorgundum.|Uyudum çünkü yorgundum.;Yoruldum ama uyumadım.;Annem ve babam uyudu.|Yorgunluk uyumanın nedenidir, araya “çünkü” gelmeliydi.
    “ve”, “veya”, “çünkü” sözcüklerinin ortak görevi nedir?|Söz ya da cümleleri bağlamak|Cümleyi soruya çevirmek;Kişilerin adını söylemek;Cümlenin sonunu göstermek|Bunlar bağlama ögeleridir.|link`),
  'tr3-t4-dilekce': [
    ...sec(`
      Dilekçede isteğimizi nasıl anlatırız?|Kısa, açık ve saygılı|Uzun ve bilmeceli;Şakacı ve bol sorulu;Resimli ve süslü|Kurum, isteğimizi hemen anlayabilmelidir.
      Hangisi dilekçenin sonunda yazılan sözdür?|Gereğini bilgilerinize arz ederim.|Gözlerinden öperim.;Kendine iyi bak, yakında görüşürüz!;Gökten üç elma düşmüş.|Bu söz dilekçelerde kullanılan saygı ifadesidir.
      Sınıfça okul bahçesine bank istiyorsunuz. Dilekçeyi nereye yazarsınız?|Okul müdürlüğüne|Sınıf arkadaşınıza;Bir yazara;Spor kulübüne|Okulla ilgili isteği okulu yöneten kuruma iletiriz.|school
      Mahalle parkındaki salıncak kırılmış. Dilekçe hangi kuruma yazılır?|Belediyeye|Kütüphaneye;Hastaneye;Postaneye|Parkların bakımını belediye yapar.
      Hangi isteğimizi dilekçeyle bildiririz?|Okula yeni kitap alınmasını|Kardeşimizin ışığı kapatmasını;Arkadaşımızın oyuna gelmesini;Ablamızın masal okumasını|Dilekçe, kurumlardan bir şey isterken yazılır.
      “Hey müdürüm, bize top alın artık!” Bu dilekçe cümlesinin hatası nedir?|Saygılı olmaması|Çok kısa olması;Top istenmesi;Müdüre yazılması|Dilekçede resmî ve saygılı bir dil kullanılır.
      Bir dilekçede kurum adı, istek, saygı sözü ve tarih var. Hangi bölüm eksik?|Ad, soyad ve imza|Başlık resmi;Kitap özeti;Masal girişi|Dilekçeyi kimin yazdığı ad ve imzadan anlaşılır.|memo
      Dilekçeye neden tarih yazılır?|Yazıldığı gün bilinsin diye|Yazanın yaşı anlaşılsın diye;Dilekçe daha uzun olsun diye;Hava durumu belli olsun diye|Tarih, dilekçenin hangi gün yazıldığını gösterir.|calendar
      Dilekçeyi mektuptan ayıran özellik hangisidir?|Resmî bir kuruma yazılması|Kâğıda elle ve özenle yazılması;Üzerinde tarih olması;Cümlelerden oluşması|Mektup tanıdıklarımıza, dilekçe kurumlara yazılır.
      Hangi cümle dilekçeye en uygun istek cümlesidir?|Sınıfımıza kitaplık konulmasını istiyorum.|Kitaplık koysanıza bize!;Kitaplık olsa ne süper olurdu.;Of, sınıfta bir kitaplığımız bile yok bizim!|İstek açık ve saygılı söylenmiştir.
      Dilekçede geçen “arz ederim” sözü ne demektir?|Saygıyla bildiririm|Hemen getiririm;Çok merak ederim;Sizi beklerim|“Arz etmek” bir isteği ya da bilgiyi saygıyla sunmaktır.
      Bu isteklerden biri dilekçeyle yapılmaz. Hangisi?|Dedemden bir masal istemek|Okuldan belge istemek;Belediyeden ağaç dikmesini istemek;Müdürlükten kurs açmasını istemek|Aile büyüklerimize isteğimizi konuşarak söyleriz.`),
    ...sira(`
      Dilekçe hazırlama sürecini sırala.|Ne isteyeceğine karar ver > Hangi kuruma yazacağını bul > Dilekçeyi yaz > Yazım yanlışlarını düzelt > İmzala ve kuruma ver|Önce karar verir, en son imzalayıp teslim ederiz.
      Belediyeye yazılan dilekçeyi sırala.|BELEDİYE BAŞKANLIĞINA > Parkımıza çöp kutusu istiyoruz. > Gereğini arz ederim. > Tarih, ad ve imza|Önce kurumun adı, sonra istek ve saygı sözü, en sonda tarih ile imza bulunur.`),
  ],
  'tr3-t4-sirala': [
    ...sira(`
      Kitap ayracı yapmayı sırala.|Kalın bir karton seç > Uzun bir şerit kes > Şeridi boya > Kaldığın sayfaya koy|Önce malzeme hazırlanır, ürün en son kullanılır.|crayon
      Okuma köşesi kurmayı sırala.|Sessiz bir köşe bul > Yere minder koy > Kitapları yanına diz > Oturup okumaya başla|Önce yeri seçer, sonra köşeyi hazırlarız.
      Yırtılan sayfanın onarılmasını sırala.|Yırtık sayfayı fark et > Kütüphaneciye haber ver > Sayfa bantla onarılır > Kitap rafına döner|Onarma işini kütüphaneci yapar, biz haber veririz.
      Bir hikâye yazmayı sırala.|Konunu belirle > Kahramanlarını düşün > Olayları sırayla yaz > Yazdıklarını okuyup düzelt|Yazmadan önce konu ve kahraman düşünülür.|pencil
      Anlamını bilmediğin sözcük için yapılacakları sırala.|Sözcüğün altını çiz > Anlamını tahmin et > Sözlükten bak > Bir cümlede kullan|Önce tahmin eder, sonra sözlükten denetleriz.
      Kitap kapağı tasarlamayı sırala.|Kitabı oku > En güzel olayı seç > Resmini çiz > Kitabın adını üstüne yaz|Kitabı bilmeden kapağı çizemeyiz.|palette
      Sınıfta kitap tanıtmayı sırala.|Tanıtacağın kitabı seç > Kısa notlar al > Kitabı arkadaşlarına anlat > Soruları yanıtla|Hazırlık önce, sorular en sonda gelir.
      Çiçeğin açmasını sırala.|Cemre düştü > Hava ısındı > Tohum filizlendi > Çiçek açtı|Isınan hava toprağı ve tohumu uyandırır.|seedling
      Bir kitabın yolculuğunu sırala.|Yazar kitabı yazar > Çizer resimler > Matbaada basılır > Kitapçıya gelir > Okur satın alır|Kitap yazardan okura adım adım ulaşır.
      Ailece okuma saatini sırala.|Televizyon kapatılır > Herkes kitabını alır > Yarım saat okunur > Okunanlar anlatılır|Önce sessiz ortam hazırlanır.|television
      Bir şiiri ezberlemeyi sırala.|Şiirin tamamını oku > İlk kıtayı tekrarla > Öbür kıtaları ekle > Bakmadan söyle|Şiiri parça parça öğreniriz.
      Kitap bağışlamayı sırala.|Okuduğun kitapları ayır > Sağlam olanları seç > Bir kutuya yerleştir > Kütüphaneye teslim et|Önce ayırır, sonra seçip teslim ederiz.|package`),
    ...sec(`
      Hikâyede Can önce kitabı buldu, sonra okudu, en son arkadaşına verdi. Arkadaşına vermeden hemen önce ne yaptı?|Kitabı okudu|Kitabı buldu;Kitabı kaybetti;Kitabı satın aldı|“Sonra” ve “en son” sözleri sırayı gösterir.
      Hangi söz bir olayın en başta olduğunu bildirir?|ilk olarak|en sonunda;daha sonra;ardından|“İlk olarak” başlangıcı bildirir.
      “Ödevimi bitirdim, dişlerimi fırçaladım, sonra kitabımı açtım.” İkinci sırada ne yapıldı?|Dişler fırçalandı|Ödev bitti;Kitap açıldı;Yatağa yatıldı|Cümlede işler yapılış sırasıyla söylenmiştir.|toothbrush
      Bir metindeki olayları sıralarken hangisi bize yardım eder?|“önce”, “sonra” gibi sözler|Kitabın kapak rengi;Sayfaların kalınlığı;Cümlelerin uzun ya da kısa olması|Zaman bildiren sözler oluş sırasını gösterir.`),
  ],
  'tr3-t4-cumle': [
    ...cumle(`
      Yazarlar güzel hayaller kurar.
      Kütüphanemiz çocuklar için çok önemlidir.
      Okuma köşemize yeni minderler koyduk.`),
    ...sira(`
      Sözcükleri sırala, soru cümlesi kur.|Bu > masalın > yazarı > kim?|Soru sözcüğü “kim” burada en sonda yer alır.
      Sözcükleri sırala, soru cümlesi kur.|En > sevdiğin > masal > kahramanı > hangisi?|Doğru cümle: “En sevdiğin masal kahramanı hangisi?”`),
    ...sec(`
      “okudum / bir / dün / masal” Bu sözcüklerle kurulan anlamlı cümle hangisidir?|Dün bir masal okudum.|Bir okudum dün masal.;Masal dün bir okudum.;Okudum masal bir dün.|İşi bildiren sözcük “okudum” cümlenin sonuna gelir.
      “Kitabı rafa dikkatle yağmur koydum.” Hangi sözcük cümlenin anlamını bozuyor?|yağmur|kitabı;rafa;dikkatle|“Yağmur” çıkınca cümle anlamlı olur: Kitabı rafa dikkatle koydum.
      Hangisi tamamlanmış bir cümledir?|Şair yeni şiirini okudu.|Şairin yeni şiiri;Yeni şiirini okuyan;Şair yeni şiirini|Tamamlanmış cümle bir işi ya da durumu bildirir.
      “Kitabımı bitirdikten sonra …” Cümle en uygun nasıl tamamlanır?|arkadaşıma ödünç verdim|henüz başlamadım;ilk sayfayı açacaktım;kapağını hiç görmedim|Kitap bittiğine göre onu ödünç verebiliriz.
      “Dün kütüphaneye gideceğiz.” Bu cümlenin doğrusu hangisidir?|Dün kütüphaneye gittik.|Dün kütüphaneye gidelim.;Yarın kütüphaneye gittik.;Dün kütüphaneye gideceğim.|“Dün” geçmişi anlatır, iş bitmiş olmalıdır.
      “yazar” ve “kitap” sözcükleri hangi cümlede anlamlı kullanılmıştır?|Yazar yeni kitabını imzaladı.|Kitap yazarı yeni içti.;Yazar kitabı pişirip uçtu.;Kitap yazarın içinde yüzdü.|Cümledeki sözcükler anlamca birbirine uymalıdır.
      “Kütüphanede … bir ortam vardır.” Boşluğa en uygun sözcük hangisidir?|sessiz|gürültülü;tozlu;ıslak|Kütüphanede okuyabilmek için sessizlik gerekir.
      “gözlüğünü / takıp / dedem / okur / gazetesini” Kurallı cümlenin ilk sözcüğü hangisidir?|Dedem|Okur;Gazetesini;Takıp|Cümle: Dedem gözlüğünü takıp gazetesini okur.|glasses
      Hangi cümlede sözcükler yerinde kullanılmıştır?|Şiiri yüksek sesle okudum.|Şiiri yüksek boyla okudum.;Şiiri uzun kokuyla okudum.;Şiiri derin renkle okudum.|Ses için “yüksek” deriz.
      “Bana masal ninem anlattı güzel bir.” Bu cümlenin düzgün yazılışı hangisidir?|Ninem bana güzel bir masal anlattı.|Güzel ninem bir anlattı masal bana.;Bir masal bana ninem güzel anlattı bir.;Anlattı ninem masal bir bana güzel.|Kim, kime, neyi, ne yaptı sırası cümleyi anlaşılır yapar.`),
  ],
  'tr3-t4-dogru-yanlis': [
    ...dy(`
      +Kitaplık, kitapların düzenli durduğu yerdir.|Evde ya da sınıfta kitaplık kurabiliriz.
      -Her kitap yalnızca hayal ürünü olaylar anlatır.|Bilgi kitapları gerçek bilgiler verir.`, 'books'),
    ...sec(`
      Kitap okumakla ilgili hangi bilgi yanlıştır?|Yalnızca tatilde yapılır|Yeni sözcükler öğretir;Belleği güçlendirir;Dikkati artırır|Her gün, her yerde kitap okuyabiliriz.
      Şiirle ilgili hangi bilgi doğrudur?|Dizelerden oluşur|Yalnızca sayılarla yazılır;Bir kuruma verilir;Hep çok uzun olur|Şiirin her satırına dize denir.
      “Konuşan tilki masalda olur, gerçekte olmaz.” diyen çocuk için ne söyleriz?|Doğru düşünüyor|Masalı hiç anlamamış;Tilkiyi tanımıyor;Gerçekle hayali karıştırmış|Hayvanlar yalnızca masallarda bizim gibi konuşur.|fox
      Hangi eşleştirme yanlıştır?|kütüphaneci: şiir yazan kişi|yazar: kitap yazan kişi;okur: kitap okuyan kişi;çizer: kitaba resim çizen kişi|Şiir yazan kişiye şair denir.
      Sözlük için hangisi doğrudur?|Sözcükler alfabe sırasındadır|Sözcükler uzunluğuna göre dizilir;Yalnızca masallar yazılıdır;Yalnızca kişi adları bulunur|Alfabe sırası, aradığımız sözcüğü kolayca buldurur.
      Zeynep, “Şarkı sözleri yazan kişiye kütüphaneci denir.” dedi. Doğrusu nedir?|Kütüphaneci kitapları düzenler.|Kütüphaneci şarkı söyler.;Kütüphaneci evlere gazete dağıtır.;Kütüphaneci kitap basar.|Kütüphaneci, kütüphanedeki kitapları düzenleyen kişidir.
      Masal kahramanları için söylenenlerden hangisi yanlıştır?|Hepsi yaşamış kişilerdir|Hayvan da olabilirler;İyi ya da kötü olabilirler;Olayları yaşarlar|Masal kahramanlarının çoğu hayal ürünüdür.
      Hangi iki bilginin ikisi de doğrudur?|Masal anlatılır, şiir okunur|Harita koklanır, sözlük içilir;Kitap yüzer, defter uçar;Kalem okur, silgi yazar|Masal da şiir de sözcüklerle kurulur.
      Kitabın kapağında hangisi bulunmaz?|Okurun ev adresi|Kitabın adı;Yazarın adı;Bir resim|Kapak kitabı tanıtır, okurun bilgileri yazılmaz.
      Kitap ile tablet karşılaştırılıyor. Hangi bilgi doğrudur?|Kitabı okumak için pil gerekmez|Tabletin sayfaları kâğıttandır;Kitap elektrikle çalışır;Tablet hiç şarj edilmez|Basılı kitap elektriğe gerek duymaz.|battery`),
  ],
  'tr3-t4-hangi-isaret': sec(`
    Hangi cümlenin sonuna ünlem işareti gelir?|Eyvah, kitabım suya düştü|Kitabım çantamda duruyor;Kitabın nerede duruyor;Kitabı yarın getireceğim|Korku ve şaşkınlık bildiren cümle ünlemle biter.
    Hangi cümlenin sonuna soru işareti gelir?|Bu şiiri kim yazdı|Bu şiiri dayım yazdı;Ne güzel bir şiir bu;Şiiri deftere yazdım|“Kim” sözcüğüyle soru sorulmuştur.
    “Nereye gidiyorsun ( ) Kütüphaneye gidiyorum ( )” Ayraçlara sırayla ne gelir?|? ve .|. ve ?;! ve ?;. ve .|İlk cümle soru, ikinci cümle cevaptır.|walking
    “Çantama kalem ( ) silgi ve kitap koydum.” Ayraca hangi işaret gelir?|Virgül (,)|Nokta (.);Soru işareti (?);Ünlem işareti (!)|Sıralanan sözcükler virgülle ayrılır.|backpack
    “Kaç sayfa okudun!” Bu cümlede yanlış olan nedir?|Sonunda soru işareti olmalı|Başında ünlem olmalı;Sonunda iki tane ünlem olmalı;“Kaç” küçük yazılmalı|Cümle soru soruyor, soru işaretiyle bitmelidir.
    Hangi cümlede nokta doğru kullanılmıştır?|Okuma saatimiz yarım saat sürer.|Okuma saatimiz ne kadar sürer.;Yaşasın, okuma saati geldi mi.;Kitabını nerede unuttun.|Bildiren cümle noktayla biter. Öbürleri soru cümlesidir.
    “Sınıfımızın adı 3 ( ) A.” Sınıf ile şube arasına hangi işaret gelir?|Eğik çizgi (/)|Ünlem işareti (!);Virgül (,);Üç nokta (…)|Sınıf ve şube arasına eğik çizgi konur: 3/A.
    “Kitap okuyalım mı?” cümlesi soru değil istek olsaydı nasıl yazılırdı?|Kitap okuyalım.|Kitap okuyalım?;Kitap okur mu?;Kitap mı okuyalım?|Soru sözü çıkınca cümle noktayla biter.
    Yüksek sesle, sevinçle söylenen “Kazandık” sözü nasıl yazılır?|Kazandık!|Kazandık?;Kazandık,;Kazandık:|Coşku bildiren söz ünlem işareti alır.|party`),
  'tr3-t4-dogru-yazim': sec(`
    Hangi cümlede büyük harf yanlışı vardır?|Bu masalı murat dedem anlattı.|Bu masalı ablam anlattı.;Bu masalı Ece anlattı.;Dün akşam güzel bir masal dinledik.|Kişi adları büyük harfle başlar: Murat.
    “Yazın trabzon’da bir kitapçıya girdik.” Hangi sözcük büyük harfle başlamalıdır?|trabzon’da|bir;kitapçıya;girdik|Şehir adları özel isimdir, büyük harfle başlar.
    “Kardeşim Bir Masal okudu.” Bu cümlede yanlış olan nedir?|“Bir Masal” küçük harfle yazılmalı|“Kardeşim” küçük harfle yazılmalı;“okudu” büyük harfle yazılmalı;Sonunda soru işareti olmalı|Cümle içinde özel isim olmayan sözcükler küçük harfle başlar.
    Şiirde dizeler genellikle nasıl başlar?|Büyük harfle|Virgülle;Sayıyla;Noktayla|Şiirde dizelerin ilk harfi genellikle büyük yazılır.
    Okul adı hangisinde doğru yazılmıştır?|Çınar İlkokulu|çınar ilkokulu;Çınar ilkokulu;çınar İlkokulu|Okul adı özel isimdir, her sözcüğü büyük harfle başlar.|school
    Hangisi cümle içinde de her zaman büyük harfle başlar?|Türkiye|Kitap;Kütüphane;Defter|Ülke adları özel isimdir.|trflag
    “masal kitabımı Defne’ye verdim.” Bu cümlenin hatası nedir?|İlk sözcük büyük harfle başlamalı|“Defne” küçük harfle yazılmalı;Sonunda ünlem olmalı;“verdim” büyük harfle yazılmalı|Her cümle büyük harfle başlar.
    Hangi cümlede kişi adına gelen ek doğru ayrılmıştır?|Zeynep’in şiiri çok güzel.|Zeynepin şiiri çok güzel.;Zeynep-in şiiri çok güzel.;Zeynepi’n şiiri çok güzel.|Özel isme gelen ek kesme işaretiyle ayrılır.
    “ali ile veli konya’ya gitti.” Kaç sözcük büyük harfle başlamalıdır?|3|1;2;4|Ali, Veli ve Konya özel isimdir.
    “Bizim Çocuk dergisini aldım.” Dergi adı neden büyük harfle başlar?|Özel isim olduğu için|Uzun bir ad olduğu için;Cümlenin sonunda olduğu için;Kâğıda basıldığı için|Kitap ve dergi adları özel isimdir.|newspaper
    İki cümle yan yana doğru yazılmış olan hangisidir?|Kitabı bitirdim. Çok beğendim.|Kitabı bitirdim. çok beğendim.;kitabı bitirdim. Çok beğendim.;Kitabı bitirdim çok beğendim|Noktadan sonra yeni cümle büyük harfle başlar.
    Bu soru cümlelerinden hangisi kurallara uygundur?|Selin bu kitabı okudu mu?|Selin bu kitabı okudumu?;selin bu kitabı okudu mu?;Selin bu kitabı okudu mu.|Ad büyük harfle başlar, “mu” ayrı yazılır, sona soru işareti gelir.`),
  'tr3-t4-yazim-yanlisi': sec(`
    Hangisi doğru yazılmış? (birbirinin üzerinde)|üst üste|üstüste;üsdüste;üst-üste|“Üst üste” iki ayrı sözcüktür.|books
    Hangisi doğru yazılmış? (yanında kimse olmayan)|yalnız|yanlız;yalınız;yannız|“Yalnız” sözcüğünde önce “l”, sonra “n” yazılır.
    Hangisi doğru yazılmış? (bütün insanlar)|herkes|herkez;herkeş;her kez|“Herkes” sözcüğü “s” ile biter.
    “Beyinimiz kitap okudukça gelişir.” Altı çizilecek yanlış sözcük nasıl düzeltilir?|Beynimiz|Beynimis;Beyınımiz;Beyniymiz|“Beyin” sözcüğü ek alınca “i” düşer: beynimiz.
    Hangi cümlede yazım yanlışı yoktur?|Bilgileri aklımızda tutabiliriz.|Bilgileri aklımızda tuta biliriz.;Bilgileri aklımızda tutabilirik.;Bilgileri aklımız da tutabiliriz.|“Tutabiliriz” bitişik yazılır.
    Ege, “şiyir” yazdı. Ona ne söylersin?|“Şiir” yazmalısın, “y” yok.|“Şiyr” yazmalısın.;“Şir” yazmalısın.;Doğru yazmışsın.|“Şiir” sözcüğünde iki “i” yan yana gelir.
    Hangi sözcük çifti doğru yazılmıştır?|pek çok, ders kitabı|pekçok, ders kitabı;pek çok, derskitabı;pekçok, derskitabı|İkisi de ayrı yazılan söz gruplarıdır.
    Yazdığın sözcükten emin değilsin. En doğru yol hangisidir?|Yazım kılavuzuna bakmak|Sözcüğü rastgele yazmak;Sözcüğün üstünü karalamak;Cümleyi yarım bırakmak|Yazım kılavuzu sözcüklerin doğru yazılışını gösterir.|openbook`),
  'tr3-t4-dinle-karsilastir': sec(`
    “Basılı kitap pil istemez. Tablet ise elektrikle çalışır.” İkisi hangi yönüyle karşılaştırılmış?|Elektriğe gerek duyması|Kapağının rengi;Okurun yaşı;Kitabın hangi konuyu anlattığı|Her iki cümle de elektrik kullanımını anlatıyor.|battery2
    “Mira masalı dinledi. Alp aynı masalı kendisi okudu.” İkisinin ortak yönü nedir?|Aynı masalı öğrenmeleri|İkisinin de dinlemesi;İkisinin de okuması;İkisinin de yazması|Yolları farklı ama masal aynıdır.
    “Şiir kısaydı ve dizelerden oluşuyordu. Hikâye uzundu ve bir olay anlatıyordu.” Hangisi yalnızca şiir için söylenmiş?|Dizelerden oluşması|Uzun olması;Olay anlatması;Kahramanının olması|“Dizelerden oluşuyordu” sözü yalnız şiir cümlesinde geçer.
    İki metni karşılaştırırken ilk ne yaparız?|İkisini de dikkatle dinleriz|Yalnızca kısa olanını dinleriz;Hemen birini seçeriz;Başlıklarını karalarız|İki metni bilmeden benzerlik ve fark bulamayız.|ear
    “Ada kitabını sabah, Kerem gece okur. İkisi de her gün yirmi sayfa okur.” Farkları nedir?|Okuma zamanları|Okudukları sayfa sayısı;Kitap okumaları;Her gün okumaları|Biri sabah, öbürü gece okuyor.|sunrise
    Hangi söz iki şey arasındaki farkı anlatırken kullanılır?|oysa|ikisi de;birlikte;aynı şekilde|“Ali koşar, oysa Can yürür.” cümlesi farkı gösterir.
    “Pera kitabı yerde bıraktı. Yiğit kitabı rafına koydu.” Karşılaştırınca hangisini söyleriz?|Yiğit kitabı korumuştur|Pera kitabı korumuştur;İkisi aynı davranmıştır;Yiğit kitabı yere atmıştır|Kitabı yerine koymak onu yıpranmaktan korur.
    “Birinci çocuk okuyarak, ikinci çocuk gezerek bilgi ediniyor.” Bu iki çocuk neyde benzer?|Bilgi edinmede|Kitap okumada;Gezi yapmada;Evde kalmada|Yolları farklı, amaçları aynıdır.
    “Eski kütüphanede kartlar elle yazılırdı. Yenisinde bilgisayar kullanılıyor.” Ne değişmiş?|Kayıt tutma yolu|Kitap okuma isteği;Kitapların dili;Okurların adı|Kartların yerini bilgisayar almış.|laptop
    “Ece: Kitap beni eğlendiriyor. Rüzgâr: Kitap bana bilgi veriyor.” İki çocuk hangi konuda konuşuyor?|Kitabın yararları|Kitabın fiyatı;Kitabın kapağı;Kitabın kaybolması|İkisi de kitabın kendisine ne kattığını söylüyor.
    “İki masalda da tilki var. Birinde kurnaz, öbüründe yardımsever.” İki masal için hangisi yanlıştır?|İki tilki de aynı huydadır|İkisinde de tilki vardır;Tilkilerin huyu farklıdır;Tilkilerden biri yardımseverdir|Tilkilerden biri kurnaz, öbürü yardımseverdir.|fox
    Boşluğu tamamla: “Roman ile hikâye ___ çünkü ikisi de bir olay anlatır.”|birbirine benzer|birbirinden farklıdır;hiç benzemez;birbirine karşıttır|“İkisi de” sözü benzerlik bildirir.`),
  'tr3-t4-gorus': [
    ...sec(`
      Hangi cümle bir kişinin görüşünü bildirir?|Bence en güzel hediye kitaptır.|Kitap kâğıttan yapılır.;Kitabın yüz sayfası var.;Kütüphane saat dokuzda açılır.|“Bence” sözü görüş bildirir, herkes farklı düşünebilir.|gift
      Mert, “Bu görüşe katılmıyorum.” dedi ve sustu. Mert neyi söylemeyi unuttu?|Nedenini|Adını;Yaşını;Kitabın adını|Görüşümüzü nedeniyle birlikte söyleriz.
      Hangi çocuk farklı düşündüğünü nazikçe söylüyor?|Sana katılmıyorum, çünkü şiir de öğretir.|Saçmalama, söylediklerinin hiçbiri doğru değil.;Sen bu konuyu bilemezsin.;Sus artık, ben haklıyım.|Farklı düşünürken karşımızdakini kırmayız.
      “Çocuklar yalnızca resimli kitap okumalı.” Bu görüşe katılmayan biri hangi nedeni söyler?|Resimsiz kitaplar da hayal kurdurur.|Resimli kitaplar daha renkli ve güzeldir.;Resim yapmak eğlencelidir.;Resimler kitabı güzelleştirir.|Katılmayan kişi, resimsiz kitabın da yararını söyler.
      “Her sınıfta kitaplık olmalı.” Hangi neden bu görüşü desteklemez?|Kitaplık sınıfta yer kaplar.|Kitaba kolayca ulaşırız.;Teneffüste de okuruz.;Kitaplarımızı paylaşırız.|Yer kaplaması görüşe karşı bir nedendir.
      Boşluğu tamamla: “Sana ___, çünkü ben de her gece okuyorum.”|katılıyorum|katılmıyorum;şaşırıyorum;kızıyorum|“Ben de” sözü aynı şeyi düşündüğünü gösterir.
      “Doruk: Kitaplar paylaşılmalı. Asel: Bence de, çünkü paylaşınca çoğalır.” Asel ne yapıyor?|Görüşe katılıyor|Görüşe karşı çıkıyor;Soru soruyor;Konuyu değiştiriyor|“Bence de” katıldığını, “çünkü” nedenini gösterir.|handshake
      Arkadaşın görüşünü söylerken sen farklı düşünüyorsun. Ne yaparsın?|Sözünü bitirmesini beklerim|Hemen sözünü kesip konuşurum;Kulaklarımı kapatırım;Yanından uzaklaşırım|Dinler, sonra kendi görüşümüzü söyleriz.
      “Eski kitaplar atılmalıdır.” Hangi cümle bu görüşe karşıdır?|Onarılırsa yeniden okunabilir.|Yenileri daha parlaktır.;Eski kitaplar rafta çok yer tutar.;Sayfaları sararmıştır.|Onarma önerisi, atmaya karşı bir nedendir.
      “Yalnızca ders kitabı okumak yeterlidir.” Lara buna katılmıyor. Lara hangisini söyler?|Masallar da bana çok şey katıyor.|Ders kitabım bana hep yetiyor.;Başka bir kitaba hiç gerek duymuyorum.;Ders kitabımdan ötesi boş.|Katılmayan kişi başka kitapların da yararını söyler.
      Görüşümüzü anlatırken hangi söz nedenimizi başlatır?|çünkü|merhaba;belki;yarın|“Çünkü” sözcüğünden sonra nedenimizi söyleriz.
      Hangi cümlede görüş ile nedeni birbirine uyuyor?|Sesli okumalıyız, çünkü vurgu öğreniriz.|Sesli okumalıyız, çünkü kitap mavi.;Sesli okumalıyız, çünkü yarın pazar.;Sesli okumalıyız, çünkü kalem uzun.|Neden, görüşü gerçekten açıklamalıdır.
      Ela önce “Şiir sıkıcı.” diyordu. Bir şiir dinleyince “Şiiri sevdim.” dedi. Ela’ya ne oldu?|Görüşü değişti|Şiiri unuttu;Arkadaşına küstü;Görüşünü sakladı|Yeni deneyimler görüşümüzü değiştirebilir.`),
    ...sira(`
      Bir görüşe katılıp katılmadığını söylemeyi sırala.|Görüşü dinle > Üzerinde düşün > Katılıp katılmadığını söyle > Nedenini açıkla|Önce dinler ve düşünürüz, sonra nedeniyle söyleriz.`),
  ],
  'tr3-t4-neden-soyle': sec(`
    Olay: “Defterin kapağı açık kaldı, kâğıtlar uçtu.” Kâğıtların uçmasını “bu yüzden” ile nasıl söyleriz?|Kapak açık kaldı, bu yüzden kâğıtlar uçtu.|Kâğıtlar uçtu, bu yüzden kapak açık kaldı.;Kapak uçtu, bu yüzden kâğıtlar kaldı.;Bu yüzden kapak açık kaldı, kâğıtlar.|“Bu yüzden” sözünden sonra sonucu söyleriz.
    “Neden erken yattın?” sorusuna hangi cevap neden bildirir?|Yarın geziye gideceğim için.|Saat dokuzda yattım.;Dün gece kendi yatağımda yattım.;Kardeşimle birlikte.|“Gideceğim için” sözü erken yatmanın nedenidir.|bed
    “Bugün parka gidemedik.” Bu cümleye hangisi neden olarak eklenir?|çünkü yağmur hiç durmadı|çünkü park çok güzel;ama salıncak kırmızı;ve eve gazete geldi|Yağmur, parka gitmeyi engelleyen nedendir.|rain
    Hangi konuşmada neden söylenmiştir?|Kitabı sevdim, çünkü çok komikti.|Kitabı dün akşam yemekten sonra bitirdim.;Kitabın adı Mavi Kedi.;Kitabı rafa koydum.|Komik olması, sevmesinin nedenidir.
    “Arkadaşıma teşekkür ettim.” Bu işin nedeni hangisi olabilir?|Kalemini benimle paylaşması|Saçının uzun olması;Yan sınıfta okuması;Çantasının yeni ve mavi olması|Birine yaptığı iyilik için teşekkür ederiz.
    “bu nedenle” sözünün yerine hangisini söyleyebiliriz?|bu yüzden|buna rağmen;bundan önce;bunun gibi|İki söz de arkasından sonucu getirir.
    Kuzey, “Karnım ağrıyor çünkü çok dondurma yedim.” dedi. Bu cümlenin sonucu hangisidir?|Karnının ağrıması|Çok dondurma yemesi;Dondurmanın soğuk olması;Kuzey’in konuşması|Ağrı, çok dondurma yemenin sonucudur.|icecream
    “Işığı kapattı çünkü …” Konuşmayı hangisi doğru tamamlar?|uyumak istiyordu|bu yüzden karanlık oldu;lamba tavandaydı;ışık söndü|“Çünkü” sözünden sonra ışığı kapatma nedeni söylenir.|bulb2
    Hangi cümlede neden ile sonuç yer değiştirmiş, anlam bozulmuştur?|Islandığım için yağmur yağdı.|Yağmur yağdığı için ıslandım.;Koştuğum için terledim.;Üşüdüğüm için hırka giydim.|Önce yağmur yağar, sonra ıslanırız.
    Sude heyecanla konuşuyor: “Birinci oldum …” Hangi devam nedeni bildirir?|çünkü her gün çalıştım|ve kupayı aldım;ama sıra bana geldi;sonra eve gittim|Her gün çalışmak, birinci olmanın nedenidir.|trophy
    “Otobüs bozuldu. Yolcular bekledi.” Bu iki olayı tek cümlede nasıl anlatırız?|Otobüs bozulduğu için yolcular bekledi.|Yolcular beklediği için otobüs bozuldu.;Otobüs bozuldu çünkü yolcular bekledi.;Otobüs ya da yolcular bekledi.|Neden, otobüsün bozulmasıdır. Beklemek onun sonucudur.|bus
    “Dişlerimi fırçalıyorum, bu sayede …” Cümlenin devamında ne söylenir?|dişlerim çürümüyor|diş fırçam yeşil;sabunum bitti;aynam kırıldı|Bir işin iyi sonucunu “bu sayede” ile bağlarız.|tooth
    Annen “Üstün neden çamurlu?” diye sordu. Hangi cevap soruya uygundur?|Bahçede düştüğüm için.|Bahçe okulun arkasında.;Üstümü yeni aldık.;Çamur kahverengidir.|“Neden” sorusuna nedeni söyleyerek cevap veririz.`),
  'tr3-t4-kaynak': [
    ...sec(`
      Bilgiyi bir kitaptan aldın. Kaynakta hangi bilgiler bulunur?|Kitabın ve yazarının adı|Kitabın ağırlığı ve rengi;Kitabı aldığın gün hava;Kitabı okuduğun oda|Bu bilgilerle isteyen herkes kitabı bulabilir.
      Hangisi bilgi için en güvenilir kaynaktır?|Ansiklopedi|Masal kitabı;Reklam kâğıdı;Fıkra kitabı|Ansiklopedi, uzmanların hazırladığı bilgileri verir.
      İki kaynakta farklı bilgi buldun. Ne yaparsın?|Üçüncü bir kaynağa bakarım|Daha kısa olanı seçip yazarım;İkisini de silerim;Yazı tura atarım|Bilgiyi başka kaynaklardan denetleriz.|magnifier
      “Beren, dergiden aldığı yazıyı kendi yazmış gibi okudu.” Beren’in yanlışı nedir?|Kaynağı söylememesi|Dergi okuması;Yüksek sesle okuması;Araştırma yapması|Başkasının emeğini kaynak göstererek belirtiriz.
      Araştırmandaki bilgiyi ninen anlattı. Kaynağa ne yazarsın?|Ninemle yaptığım görüşme|Hiçbir şey yazmam;Kendi adımı yazarım;Bir masal adı yazarım|Kişiler de bilgi kaynağı olabilir.|oldwoman
      Kitaptan öğrendiğimiz bilgiyi ödeve nasıl yazarız?|Kendi cümlelerimizle|Bütün sayfayı kopyalayarak;Sayfayı kesip yapıştırarak;Hiç okumadan|Anladığımızı kendi cümlemizle yazar, kaynağı ekleriz.
      Boşluğu tamamla: “Bilgiyi aldığımız kitap, dergi ya da kişiye ___ denir.”|kaynak|başlık;kapak;özet|Kaynak, bilginin geldiği yerdir.
      Ay’ın evrelerini araştırıyorsun. Hangi kitap işine en çok yarar?|Gökyüzü Atlası|Ay Dede Masalları;Uyku Şarkıları;Gece Hırsızı Kedi|Bilgi veren kitap seçilir. Masal ve şarkılar hayal ürünü olabilir.|moon
      Hangi soru bir kaynağın güvenilir olup olmadığını anlamamıza yardım eder?|Bunu kim yazmış?|Kapağı ne renk?;Kaç gram geliyor?;Harfleri büyük mü?|Yazanın konuyu bilen biri olması güven verir.
      Afişinin altına “Kaynaklar” yazıp üç kitap adı ekledin. Bu ne gösterir?|Üç kitaptan yararlandığını|Üç kitap yazdığını;Üç kitap sattığını;Üç kitap kaybettiğini|Kaynaklar bölümü yararlanılan yayınları sıralar.
      Genel ağda yazarı belli olmayan bir bilgi buldun. En doğrusu hangisidir?|Kitaptan doğruluğuna bakmak|Hiç düşünmeden ödevime yazmak;Bilgiyi herkese yaymak;Bilgiyi ezberlemek|Yazanı bilinmeyen bilgi yanlış olabilir.|laptop
      Hangisi bir kaynak bilgisidir?|Kuşların Dünyası, Ayla Demir|Kuşlar güzel uçar.;Kuşları izlemeyi çok severim.;Kuş resmi çizdim.|Kitabın adı ve yazarı verilmiştir.`),
    ...dy(`
      +Aynı konuda birden çok kaynaktan yararlanabiliriz.|Farklı kaynaklar bilgimizi tamamlar.
      -Kaynağı yazmak yalnızca öğretmenlerin işidir.|Bilgi aktaran herkes kaynağını belirtir.`),
  ],
  'tr3-t4-hata-bul': sec(`
    Hangi cümlede yazım yanlışı vardır?|Yarın dedeme gidicem.|Yarın dedeme gideceğim.;Dün dedeme gittim.;Dedeme gitmek istiyorum.|Konuşurken “gidicem” desek de “gideceğim” yazarız.
    “Kardeşim resim yapıyo.” Bu cümledeki sözcük nasıl düzeltilir?|yapıyor|yapıyoo;yapiyor;yapıyör|“Yapıyor” sözcüğünün sonundaki “r” yazılmalıdır.|crayon
    “Hoşgeldiniz sevgili konuklar.” Yanlış yazılan söz nasıl olmalıdır?|Hoş geldiniz|Hoşgeldinis;Hoş-geldiniz;Hoşgel diniz|“Hoş geldiniz” ayrı yazılır.|hand
    “birgün ormanda bir tavşan yaşarmış.” Bu cümlede kaç yazım yanlışı vardır?|2|1;3;4|“Bir gün” ayrı yazılır ve cümle büyük harfle başlar: Bir gün.|rabbit
    Bu yazıdaki yanlış yazılmış sözcük hangisi? “Çantamda hiçbirşey kalmadı, hepsini dağıttım.”|hiçbirşey|çantamda;kalmadı;dağıttım|Doğrusu “hiçbir şey”dir, “şey” ayrı yazılır.
    Bu yazıdaki yanlış yazılmış sözcük hangisi? “Dün akşam ailece sinamaya gittik.”|sinamaya|akşam;ailece;gittik|Doğrusu “sinemaya”dır.
    “Kitap çok güzelmiş. ben de okuyacağım.” Bu yazının hatası nedir?|“ben” büyük harfle başlamalı|“güzelmiş” ayrı yazılmalı;“Kitap” küçük harfle başlamalı;“okuyacağım” ayrı yazılmalı|Noktadan sonra yeni cümle başlar.
    Tuana “öretmen” yazdı. Hangi harfi unuttu?|ğ|y;h;r|Doğrusu “öğretmen”dir.|teacher
    Hangi cümlede yanlış yoktur?|Mavi kalemimi evde unuttum.|Mavi kalemimi evde unuttum?;Mavi kalemimi evde unutdum.;mavi kalemimi evde unuttum|Cümle büyük harfle başlar, noktayla biter, sözcükler doğru yazılmıştır.
    Hatalı sözcüğü düzelten öğrenci hangisidir?|Ada: “yağmır” değil “yağmur”|Can: “kalem” değil “galem”;Ece: “defter” değil “tefter”;Efe: “masa” değil “massa”|Yalnızca Ada yanlış sözcüğü doğrusuyla değiştirmiştir.
    “Koşarak geldim ve arkadaşımı gördüm mutlu oldum” Bu yazıda hangi eksik vardır?|Sonunda nokta yok|Başında büyük harf yok;Kişi adı yok;Soru işareti yok|Biten cümlenin sonuna nokta konur.
    Yazını bitirdin. Yanlışlarını bulmak için ilk ne yaparsın?|Baştan dikkatle okurum|Defteri kapatırım;Yazıyı silerim;Yeni bir konu seçerim|Yazımızı gözden geçirince yanlışları görürüz.|eye`),
  'tr3-t4-dilekce-uygun': [
    ...sec(`
      Dilekçe ne için yazılır?|Bir kuruma isteğimizi bildirmek için|Arkadaşımıza şaka yapmak için;Masal anlatmak için;Günümüzü anlatmak için|Dilekçe, kurumlara yazılan resmî bir yazıdır.
      Sınıfına yeni bir kitaplık isteyen öğrenciler dilekçeyi kime yazar?|Okul müdürlüğüne|Kitap kahramanına;Yan sınıftaki arkadaşına;Mahalle bakkalına|İsteği yerine getirebilecek kuruma yazılır.
      Dilekçede nasıl bir dil kullanılır?|Saygılı, kısa ve açık|Şakacı ve uzun;Kızgın ve sert;Uyaklı ve süslü|Resmî yazıda istek saygıyla ve açıkça söylenir.
      “Bahçemize bisiklet yeri yapılmasını …” Dilekçedeki bu cümle nasıl tamamlanır?|rica ediyorum.|hemen yapın!;yoksa küserim.;canım istedi.|İstekler dilekçede kibarca söylenir.
      Dilekçenin sonunda hangisi mutlaka bulunur?|Ad, soyad ve imza|Bir bilmece;Şiirin adı;Kitap resmi|İmzasız dilekçe geçerli sayılmaz.`),
    ...sira('Dilekçenin bölümlerini sırala.|Kurumun adı > İstek > Saygı sözü > Ad, soyad ve imza|Önce kime yazdığımızı belirtir, sonra isteğimizi anlatırız.'),
    ...dy(`
      -Dilekçede arkadaşımıza yazar gibi “Selam canım!” deriz.|Dilekçe resmî bir yazıdır, saygılı hitap kullanılır.
      +Dilekçeye yazıldığı günün tarihi yazılır.|Tarih, isteğin ne zaman yapıldığını gösterir.`),
  ],
  'tr3-t4-gercek-hayal': [
    ...sec(`
      “Halı havalandı, Keloğlan bulutların üstünden geçti.” Bu cümledeki hayal ürünü nedir?|Halının uçması|Bulutların olması;Halının serilmesi;Birinin yolculuk etmesi|Halılar gerçekte uçmaz. Bu, masallarda olur.
      Hangi cümle gerçekte olabilecek bir olayı anlatır?|Kütüphaneci kitapları rafa dizdi.|Kitap yürüyerek rafa çıktı.;Raf, çocuğa masal anlattı.;Kalem kendi kendine güldü.|Kütüphaneciler kitapları düzenler. Öbürleri hayal ürünüdür.
      Bir metindeki olayın hayal ürünü olduğunu nasıl anlarız?|Gerçekte olur mu, düşünürüz.|Kaç satır olduğunu sayarız.;Yazarın yaşına bakarız.;Kapağın rengine bakarız.|Gerçek yaşamda olamayan olaylar hayal ürünüdür.
      “Karınca, ağustos böceğine nasihat etti.” Neden hayal ürünüdür?|Karıncalar konuşamadığı için|Karıncalar küçük olduğu için;Böcekler yazın yaşadığı için;Karıncalar çalıştığı için|Hayvanların konuşması masal ve fabllarda olur.
      Hangi kitapta hayal ürünü olaylara rastlamayı beklemezsin?|Hayvanlar ansiklopedisi|Masal kitabı;Fabl kitabı;Keloğlan kitabı|Ansiklopedi gerçek bilgiler verir.
      “Yağmur yağınca Asya şemsiyesini açtı. Şemsiye ona teşekkür etti.” Hangi bölüm gerçekte olamaz?|Şemsiyenin teşekkür etmesi|Yağmurun yağması;Asya’nın yürümesi;Şemsiyenin açılması|Eşyalar konuşamaz.`),
    ...dy(`
      +Bir masalda hem gerçek hem hayal ürünü olaylar bulunabilir.|Masalda çocuk ekmek yer (gerçek), sonra dev ile konuşur (hayal).
      -Devler ve periler gerçek yaşamda karşımıza çıkar.|Dev ve periler masal kahramanıdır.
      +Okuma saatinde sınıfça sessizce kitap okumak gerçekte olabilir.|Bu, her okulda yapılabilen bir etkinliktir.`),
  ],
  'tr3-t4-kitap-fayda': [
    ...sec(`
      “Okuduğum kitaptan üç yeni sözcük öğrendim.” Bu cümle kitabın hangi yanını anlatır?|Öğretici yanını|Pahalı yanını;Ağır yanını;Eski yanını|Yeni sözcük öğrenmek kitabın öğretici yanıdır.
      “Kitaptaki palyaço beni kahkahalarla güldürdü.” Bu okur ne yaşamış?|Eğlenmiş|Korkmuş;Üzülmüş;Kızmış|Güldüren kitaplar bizi eğlendirir.
      Düzenli kitap okuyan birinde hangisi beklenir?|Kendini daha iyi ifade etmesi|Boyunun hemen uzaması;Sözcükleri unutması;Daha az düşünmesi|Okudukça sözcük dağarcığımız gelişir.
      “Kitaplar arkadaş gibidir.” Bu söz neyi anlatır?|Kitaplar bize eşlik eder.|Kitaplar okula yürür.;Kitaplar yemek yer.;Kitaplar bizimle konuşur.|Kitap yalnız kaldığımızda bize arkadaşlık eder.
      “Kitap okurum … yeni bilgiler öğrenmek hoşuma gider.” Boşluğa hangisi gelir?|çünkü|ama;veya;fakat|Nedeni açıklarken çünkü kullanırız.
      Hangi cümle kitap okumanın sonucudur?|Çok okuduğu için bilgisi arttı.|Yağmur yağdığı için ıslandı.;Geç yattığı için uyanamadı.;Koştuğu için terledi.|Okumak bilgimizi artırır.
      Hangisi iyi bir okurun davranışıdır?|Kitabın sayfalarını temiz tutmak|Kitabın kenarını yırtmak;Kitabın resimlerini kesmek;Kitabı yağmurda bırakmak|Kitabı korursak başkaları da okuyabilir.`),
    ...dy(`
      +Bir kitap hem eğlendirebilir hem öğretebilir.|Pek çok kitapta ikisi bir aradadır.
      -Kitaplar yalnız ders çalışırken okunur.|Kitaplar dinlenirken, yolculukta, istediğimiz her zaman okunabilir.
      +Kitap okurken anlatılanları gözümüzde canlandırırız.|Böylece hayal gücümüz gelişir.`),
  ],
  'tr3-t4-sozluk': [
    ...sec(`
      “Gemiciler yönlerini … ile buldu.” Boşluğa hangisi gelir?|pusula|destan;cemre;derya|Pusula yön gösterir.
      Hangisi cehaleti azaltır?|Okuyup öğrenmek|Uzun süre uyumak;Soru sormamak;Kitapları saklamak|Cehalet bilgisizliktir, okudukça azalır.
      Dedem “Cemre düştü.” dedi. Ne anlatmak istedi?|Havalar ısınmaya başladı.|Kar fırtınası başladı.;Yapraklar sarardı.;Okullar kapandı.|Cemre, kış sonunda havanın ısınmasını anlatır.
      Kafdağı adını en çok nerede duyarız?|Masallarda|Hava durumunda;Matematik dersinde;Alışveriş listesinde|Kafdağı masallardaki hayalî bir dağdır.
      “Ressam, … denizin renginden aldı.” Boşluğa hangisi gelir?|ilhamını|pusulasını;dilekçesini;cemresini|İlham, içe doğan yaratıcı düşüncedir.
      Kütüphanede kitapları düzenleyen ve okurlara yardım eden kişi kimdir?|Kütüphaneci|Yazar;Ressam;Postacı|Aradığımız kitabı kütüphaneciye sorabiliriz.
      Tabletin “belleği doldu” uyarısı ne demektir?|Bilgi saklanan yer doldu.|Tabletin pili bitti.;Tabletin ekranı kırıldı.;Tablet suya düştü.|Bellek, cihazda bilgilerin saklandığı bölümdür.
      “Bilgi deryası” sözü bir kütüphane için neden kullanılır?|İçinde çok fazla bilgi olduğu için|Denize yakın olduğu için;Duvarları mavi olduğu için;İçinde balık olduğu için|Derya deniz demektir, burada çokluğu anlatır.
      Bilmediğin bir sözcükle karşılaştın. İlk ne yaparsın?|Cümleden anlamını tahmin ederim.|Kitabı kapatıp kaldırırım.;O sayfayı atlarım.;Sözcüğün üstünü çizerim.|Tahmin eder, sonra sözlükten kontrol ederiz.`),
    ...dy(`
      +Sözlükte “destan” sözcüğü “pusula” sözcüğünden önce gelir.|D harfi alfabede P harfinden öncedir.
      -Destan, yemek tariflerinin yazıldığı kitaptır.|Destan, kahramanlıkları anlatan uzun halk şiiridir.
      +Ömer Seyfettin gibi yazarlar edebiyatımızın önemli kişileridir.|Hikâyeleriyle dilimize değer katmıştır.`),
  ],
}
