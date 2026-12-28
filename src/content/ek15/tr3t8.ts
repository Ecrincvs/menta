/** 3. SINIF TÜRKÇE · Tema 8 (Hak ve Sorumluluklarımız) ek soruları (sınırlar: docs/meb-kitaplar/analiz/turkce-3.md, Tema 8 ve §3) */
import type { Gen } from '../generators/helpers'
import { cumle, dinle, dy, oku, sec, sira, yazim } from './kit'

export const TR3T8: Record<string, Gen[]> = {
  /* ana fikir (T.O.3.3.c) */
  'tr3-t8-okuma-secim': [
    ...oku('Kitap Köşesi Nereye?|books|Sınıfta bir kitap köşesi kurulacaktı. Yarısı köşeyi pencerenin yanına, yarısı kapının yanına istedi. Sesler yükselince Tan, “Herkes nedenini söylesin.” dedi. Pencereyi isteyenler ışığı, kapıyı isteyenler geniş alanı anlattı. İki tarafı da dinleyen İdil ortayı buldu: Köşe, hem ışık alan hem geniş olan arka duvara kurulabilirdi. Bu öneri oylandı ve kabul edildi.', `
      Tartışma nasıl sakinleşti?|Herkes nedenini anlatınca|Köşe kurulmayınca;Öğretmen kızınca;Bütün kitaplar kaldırılınca|Tan’ın önerisiyle herkes nedenini açıkladı.
      Pencerenin yanını isteyenlerin nedeni neydi?|Işık alması|Sıcak olması;Kapıya yakın olması;Manzarasının güzel olması|Metinde pencereyi isteyenlerin ışığı anlattığı söyleniyor.
      İdil’in önerdiği yer neden uygundu?|Hem ışıklı hem genişti|Yalnızca karanlıktı;Sınıfın çok dışındaydı;Kapının tam önündeydi|Arka duvar iki grubun isteğini de karşılıyordu.
      Son karar nasıl verildi?|Öneri oylanarak|Kura çekilerek;En çok bağırana bakılarak;Yazı tura atılarak|Metnin sonunda önerinin oylandığı söyleniyor.
      Kitap Köşesi Nereye? metninin ana fikri hangisidir?|Dinleyerek ortak karar bulunur|Kitaplar pencerede durmalıdır;Tartışmada yüksek ses kazanır;Kararları tek kişi vermelidir|İki tarafı dinlemek ortak çözüm getirdi.`),
    ...oku('Kapıdaki Üç Basamak|school|Okulun kapısında üç basamak vardı. Tekerlekli sandalye kullanan Alya kapıya gelince hep birini beklemek zorunda kalıyordu. Arkadaşı Doruk, bunu okul meclisinde anlattı. “Alya da kapıdan kendi başına girebilmeli.” dedi. Müdür konuyu not aldı. Bir ay sonra basamakların yanına rampa yapıldı. O sabah Alya kimseyi beklemeden içeri girdi. Rampayı bebek arabalı aileler de kullandı.', `
      Alya kapıda neden bekliyordu?|Basamakları tek başına aşamadığı için|Okula her sabah çok erken geldiği için;Kapı kilitli olduğu için;Arkadaşına küstüğü için|Sandalyeyle basamak çıkmak mümkün değildi.
      Doruk sorunu nerede anlattı?|Okul meclisinde|Evde;Parkta;Kütüphanede|Doruk konuyu okul meclisine taşıdı.
      Rampa Alya’ya ne sağladı?|Okula kendi başına girmeyi|Derslerden erken çıkmayı;Yeni bir sandalye almayı;Zili çalmayı|Artık kimseyi beklemesi gerekmiyor.
      Rampayı bebek arabalı ailelerin de kullanması neyi gösterir?|Çözümün başkalarına da yaradığını|Rampanın yanlış yapıldığını;Eski basamakların kaldırıldığını;Okulun kalabalık olduğunu|Herkese uygun çevre pek çok kişiye kolaylık sağlar.
      Kapıdaki Üç Basamak metninin ana fikri hangisidir?|Okula herkes rahatça girebilmeli|Okullarda basamak sayısı artmalı;Zil çalmadan girmek yasaktır;Yalnız büyükler çözüm bulur|Eğitim hakkı için okula ulaşmak kolay olmalıdır.`),
    ...oku('Panodaki Beş Madde|memo|Dönem başında 3-C sınıfı kendi kurallarını yazmaya karar verdi. Herkes bir kâğıda tek bir öneri yazdı. Yirmi dört kâğıdın yedisinde aynı cümle vardı: “Sözüm kesilmesin.” Bu, listenin ilk maddesi oldu. Sonunda beş madde seçildi, altını herkes imzaladı. Bir hafta sonra Ozan arkadaşının sözünü kesti. Kimse ona kızmadı. Ozan panoya baktı ve “Pardon, sen bitir.” dedi.', `
      İlk madde neden “Sözüm kesilmesin.” oldu?|En çok yazılan öneri olduğu için|Listedeki en kısa öneri olduğu için;Öğretmen istediği için;Ozan yazdığı için|Yedi kâğıtta aynı öneri vardı.
      Kuralları kim yazdı?|Sınıftaki öğrenciler|Yalnızca öğretmen;Okul müdürü;Veliler|Herkes bir kâğıda öneri yazdı.
      Ozan hatasını nasıl fark etti?|Panoya bakarak|Öğretmeni uyarınca;Arkadaşı bağırınca;Evde düşünerek|Panodaki maddeleri görünce arkadaşının sözünü bitirmesini istedi.
      Öğrenciler listenin altını neden imzalamış olabilir?|Kurallara uyacaklarına söz vermek için|Yazılarını güzelleştirmek için;Kâğıdı süslemek için;Listeyi başka bir sınıfa armağan etmek için|İmza, kararı kabul ettiğimizi gösterir.
      Panodaki Beş Madde metninin ana fikri hangisidir?|Birlikte konan kurala uymak kolaydır|Kurallar yalnızca panoya asılmalıdır;Hata yapana kızmalıyız;Herkesin tek önerisi olmalıdır|Kuralı kendi yazan öğrenciler ona sahip çıktı.`),
  ],

  /* karakter, olay, duygu (T.O.3.3.a) */
  'tr3-t8-okuma-park': [
    ...oku('Kaydırakta Telaş|party|Parktaki kaydırağın önünde uzun bir sıra vardı. Alp en arkadaydı ve sabırsızlanıyordu. Öndeki küçük kız merdivende durdu. Kaydırak ona yüksek gelmişti. Arkadakiler “Haydi!” diye söylendi. Alp sıradan çıkıp kızın yanına gitti. “İstersen inmene yardım edeyim, acele etme.” dedi. Kız derin bir nefes aldı, sonra güle güle kaydı. Alp sıranın sonuna dönünce çocuklar onu öne çağırdı.', `
      Küçük kız merdivende neden durdu?|Kaydırak ona yüksek geldiği için|Kaymak için sırası gelmediği için;Ayakkabısı çıktığı için;Yağmur başladığı için|Kız yükseklikten çekindi.
      Alp başta nasıl hissediyordu?|Sabırsız|Korkmuş;Uykulu;Gururlu|Uzun sıranın en arkasında sabırsızlanıyordu.
      Alp, kıza nasıl davrandı?|Anlayışlı|Kırıcı;Umursamaz;Alaycı|Ona yardım önerdi ve acele etmemesini söyledi.
      Çocuklar Alp’i neden öne çağırmış olabilir?|İyi davranışını beğendikleri için|Onu tanımadıkları için;Sıra çok kısaldığı için;Onun ağladığını gördükleri için|Alp sırasını bırakıp kıza destek oldu.
      Kızın gülerek kayması neyi gösterir?|Çekincesini yendiğini|Alp’e kızdığını;Parktan sıkıldığını;Sırayı bozduğunu|Derin nefes alıp rahatladı ve kaydı.`),
    ...oku('Kilitli Defter|key|Su, ablası Eylül’ün masasında küçük, kilitli bir defter gördü. Anahtarı da yanındaydı. İçinde ne yazdığını çok merak etti. Anahtarı eline aldı, sonra geri bıraktı. Akşam ablasına, “Defterini gördüm ama açmadım.” dedi. Eylül ona sarıldı. “Teşekkür ederim. Orası benim özel alanım.” dedi. Ertesi gün Su’ya da minik bir defter armağan etti.', `
      Su masada ne gördü?|Kilitli bir defter|Açık bir kitap;Boş bir çanta;Kırık bir kalem|Metnin ilk cümlesinde kilitli defter geçiyor.
      Su anahtarı neden geri bırakmış olabilir?|İzinsiz açmak istemediği için|Kilidi açamadığı için;Defteri sevmediği için;Anahtar kilide uymadığı için|Merak ettiği hâlde ablasının özel alanına saygı duydu.
      Eylül kardeşine sarılınca hangi duyguyu gösterdi?|Mutluluk|Kızgınlık;Korku;Kıskançlık|Kardeşinin saygılı davranışına sevindi.
      Su’nun ablasına olanları anlatması nasıl bir davranıştır?|Dürüst|Sabırsız;Bencil;Aceleci|Olanı saklamadan söyledi.
      Olaylar nasıl sona erdi?|Su’ya defter verildi|Defter kayboldu;Eylül defteri attı;Su kilitli defteri açtı|Eylül ona minik bir defter armağan etti.`),
    ...oku('Son Kalan Bisiklet|bicycle|Belediye, parka çocuklar için on bisiklet koymuştu. Her çocuk yarım saat kullanabiliyordu. Mina son bisikleti aldı ama zamanı dolduğu hâlde bir tur daha atmak istedi. Bankta bekleyen Kuzey’i görünce frene bastı. Bisikleti ona uzattı, selesini de onun boyuna göre alçalttı. Kuzey ilk kez bisiklete binecekti. Mina, düşmesin diye onunla yürüdü. “Bugün iki kez sevindim.” dedi.', `
      Parktaki bisikletleri çocuklar ne kadar kullanabiliyordu?|Yarım saat|On dakika;Bir saat;Bütün gün|Her çocuğun kullanma süresi yarım saatti.
      Mina bisikleti ne zaman bıraktı?|Bekleyen Kuzey’i görünce|Hava kararınca;Bisikletin freni bozulunca;Annesi çağırınca|Kuzey’i görünce frene bastı.
      Mina selenin yüksekliğini neden değiştirdi?|Kuzey rahat binsin diye|Bisiklet daha hızlı gitsin diye;Sele gıcırdadığı için;Kendisi yeniden binecek diye|Seleyi Kuzey’in boyuna göre ayarladı.
      Mina’nın “iki kez sevindim” sözünün nedeni nedir?|Hem bindi hem yardım etti|İki bisikleti oldu;Aynı gün iki ödül kazandı;İki parka gitti|Hem kendi eğlendi hem Kuzey’i sevindirdi.
      Hangisi Mina’nın bir sorumluluğuydu?|Süresi dolunca bisikleti vermek|Bisikletin rengini değiştirmek;Her gün parka gelmek;On bisikletin hepsini kullanmak|Ortak eşyayı süresi kadar kullanmak bir sorumluluktur.`),
  ],

  /* pekiştirmeli sözcükler (T.Y.3.3.e) */
  'tr3-t8-pekistirme': sec(`
    “Dağın tepesi ___ görünüyordu.” Boşluğa “sivri”nin pekiştirilmişi olarak ne gelir?|sipsivri|sisivri;sivsivri;sivri sipri|Sivri sözcüğü “sipsivri” diye pekiştirilir.
    Hangisi “kocaman” sözcüğünün doğru pekiştirilmiş yazımıdır?|koskocaman|kos kocaman;kopkocaman;kocakocaman|Pekiştirmeli sözcük bitişik yazılır: koskocaman.
    “Ebru kâğıdı ipince kesti.” cümlesinde pekiştirilen sözcük hangisidir?|ipince|Ebru;kâğıdı;kesti|“İpince”, çok ince demektir.
    Hangi cümlede pekiştirmeli sözcük vardır?|Çocuk annesine sımsıkı sarıldı.|Çocuk annesine sıkı sarıldı.;Çocuk annesini aradı.;Çocuk annesiyle gezdi.|“Sımsıkı”, sıkı sözcüğünün pekiştirilmiş hâlidir.
    “Bu hikâye büsbütün değişti.” cümlesindeki “büsbütün” ne demektir?|Tamamen|Biraz;Yavaşça;Bazen|Bütün sözcüğü pekiştirilince “tamamen” anlamı güçlenir.
    “Defterim tertemizdi.” yerine “Defterim temizdi.” dersek ne değişir?|Anlatım daha az güçlü olur|Defter kirli olur;Cümle soru olur;Defterin sahibi değişir|Pekiştirme, sözcüğün anlamını güçlendirir.
    Defne “Yollar kup kuruydu.” yazdı. Hatası nasıl düzelir?|kupkuruydu|kukuruydu;kuru kupuydu;kup-kuruydu|“Kupkuru” bitişik yazılır.
    Hangisi pekiştirmeli bir sözcük değildir?|sessiz|upuzun;yepyeni;simsiyah|Upuzun, yepyeni ve simsiyah pekiştirilmiştir, “sessiz” pekiştirilmemiştir.`),

  /* çevrim içi okumada olumlu davranış, gizlilik (T.O.3.5.ç) */
  'tr3-t8-gizlilik': [
    ...sec(`
      Kitap okurken uyguladığın hangi alışkanlık ekranda da işine yarar?|Bilmediğim sözcüğün anlamını aramak|Sayfaların köşesinden tutarak çevirmek;Kitabı rafa koymak;Kapağını kaplamak|Anlamı araştırmak kitapta da ekranda da işe yarar.
      Yirmi dakikadır tabletten okuyan Eren’in gözleri yoruldu. Ne yapmalıdır?|Ara verip uzağa bakmalı|Ekrana daha çok yaklaşmalı;Parlaklığı çok artırmalı;Işığı kapatıp okumalı|Kısa molalar gözleri dinlendirir.
      “Tebrikler! Ödül için adını ve okulunu yaz!” yazısı çıktı. Ne yaparsın?|Kapatıp bir büyüğüme gösteririm|Adımı hemen yazarım;Yalnız kardeşimin adını yazarım;Yalnız okulumu yazarım|Böyle yazılar kişisel bilgilerimizi almak isteyebilir.
      Hangi kullanıcı adı kişisel bilgilerimizi daha iyi korur?|MaviBalon|AyşeKaya3B;AliYılmazİzmir;Ece2019Okulum|Takma ad; adımızı, sınıfımızı ve yerimizi belli etmez.
      Güçlü bir şifre için hangisi en uygundur?|Tahmini zor bir şifre|Kendi adım;Doğduğum gün ve ay;1234|Herkesin bildiği bilgiler şifre olarak güvenli değildir.
      Ortak bilgisayarda işini bitiren Can ne yapmalıdır?|Hesabından çıkmalı|Hesabını açık bırakmalı;Şifresini ekrana yazmalı;Fişi hemen çekmeli|Açık kalan hesaba başkaları girebilir.
      Arkadaşının fotoğrafını genel ağa koymadan önce ne yapmalısın?|Ondan ve ailesinden izin almalıyım|Fotoğrafa adını yazmalıyım;Bunu ona sonra söylemeliyim;Fotoğrafı herkese göndermeliyim|Başkasının fotoğrafı onun özel bilgisidir.
      Hangisi kişisel bir bilgi değildir?|Gökkuşağındaki renkler|Evimin adresi;Kimlik numaram;Annemin telefon numarası|Gökkuşağının renkleri herkesin bildiği genel bir bilgidir.
      Ekranda metin okurken yanıp sönen reklamlar çıktı. Hangisi doğru olur?|Okuduğum bölüme odaklanırım|Bütün reklamlara dokunurum;Metni okumadan geçerim;Reklama adımı yazarım|Dikkatimizi okuduğumuz metinde tutmalıyız.
      Nil, genel ağda bulduğu bilgiden emin değil. Ne yapmalıdır?|Başka kaynağa da bakmalı|Bilgiyi hemen doğru saymalı;Yazıyı ezberlemeli;Herkese göndermeli|Bilgiyi güvenilir kaynaklarla karşılaştırmak gerekir.
      Kitap ile ekrandan okumanın ortak kuralı hangisidir?|Uygun mesafeden okumak|Parlaklığı ayarlamak;Cihazı şarj etmek;Bağlantıyı denetlemek|İki okumada da gözümüzle metin arasına mesafe koyarız.`),
    ...dy(`
      -Oyundaki tanımadığımız bir oyuncuya hangi okulda okuduğumuzu söyleyebiliriz.|Okul adı da kişisel bilgidir, paylaşılmaz.
      +Tablette okurken not almak anlamayı kolaylaştırır.|Kitapta işe yarayan not alma alışkanlığı ekranda da yararlıdır.`),
    ...sira(`
      Bir araştırmayı güvenle yapma adımlarını sırala.|Bir büyüğüne haber ver > Konuyu arama yerine yaz > Bilgiyi oku, not al > Kullandığın kaynağı yaz|Araştırmaya büyüğümüzün bilgisiyle başlarız.|laptop`),
  ],

  /* ayrıntılı yönerge yazma (T.Y.3.2.ğ) */
  'tr3-t8-yonerge': [
    ...sira(`
      Kâğıttan uçak yapma yönergesini sırala.|Kâğıdı uzunlamasına ikiye katla > Üst köşeleri ortaya katla > Kanatları aşağı kıvır > Uçağı hafifçe fırlat|Katlama bitmeden uçak uçurulmaz.|airplane
      Ev resmi çizdirme yönergesini sırala.|Büyük bir kare çiz > Karenin üstüne üçgen çatı koy > Çatıya bir baca ekle > Bacadan çıkan duman çiz|Baca çatıya, duman bacaya bağlıdır.|pencil
      Oy kullanma yönergesini sırala.|Oy kâğıdını al > Seçtiğin adı gizlice yaz > Kâğıdı katla > Sandığa at|Ad yazılmadan kâğıt katlanıp atılmaz.|raisedhand
      Peynirli sandviç yönergesini sırala.|Ellerini yıka > Ekmeğin arasına peyniri koy > Ekmeği kapat > Sandviçi tabağa al|Yiyeceğe dokunmadan önce eller yıkanır.|sandwich
      Kitap ödünç alma yönergesini sırala.|Raftan kitabını seç > Görevliye kitabı kaydettir > Kitabı evde oku > Günü gelince geri getir|Kitap kayıttan sonra eve götürülür.|books
      Alkışla ritim oyununun yönergesini sırala.|Halka biçiminde oturun > İlk oyuncu bir ritim yapsın > Yanındaki ritmi tekrarlasın > Sonra yeni ritim eklesin|Tekrar için önce bir ritim gerekir.|clap
      Mektup gönderme yönergesini sırala.|Mektubunu yaz > Kâğıdı katlayıp zarfa koy > Zarfın ağzını yapıştır > Posta kutusuna at|Mektup konmadan zarf kapatılmaz.
      Top sektirme oyununun yönergesini sırala.|Yere bir daire çiz > Dairenin içine gir > Topu on kez sektir > Topu arkadaşına ver|Oyun alanı çizilmeden oyuna başlanmaz.|ball`),
    ...sec(`
      “Biraz yürü, sonra dön.” yönergesi neden yetersizdir?|Yönü ve uzaklığı belirsiz olduğu için|Okuyanı sıkacak kadar uzun olduğu için;İçinde sayı bulunduğu için;Nazik olmadığı için|Ayrıntılı yönerge yönü ve ölçüyü açıkça söyler.
      Hangisi açık ve ayrıntılı bir yönerge cümlesidir?|Ortaya kırmızı bir daire çiz.|Bir yerlere bir şeyler çiziver.;Şuraya şundan yap.;Güzelce boya işte.|Yer, renk ve şekil açıkça belirtilmiş.
      “Hamuru fırına ver, sonra malzemeleri karıştır.” yönergesinin hatası nedir?|Adımların sırası yanlış|Cümle yalnızca soru soruyor;Fırına hiç gerek yok;Yazı çok kısa|Önce malzemeler karıştırılıp hamur yapılır.
      Yönerge yazarken hangi sözcükler sırayı gösterir?|Önce, sonra, en son|Belki, galiba, sanki;Güzel, büyük, mavi;Ama, çünkü, veya|Bu sözcükler adımların zamanını belirtir.
      Birinci sınıflar için oyun yönergesi yazıyorsun. Cümlelerin nasıl olmalı?|Kısa ve anlaşılır|Çok uzun;Bilmece gibi;Zor sözcüklerle dolu|Yönerge, okuyacak kişiye uygun yazılır.
      Yazdığın yönergenin anlaşılıp anlaşılmadığını nasıl anlarsın?|Bir arkadaşım uygulayınca|Kâğıdı saklayınca;Harfleri daha büyük yazınca;Süs çizince|Arkadaşının takıldığı adım, eksik yeri gösterir.
      “Taşı at. Taşın olduğu kareye basma.” Bu adımlar yönergenin hangi bölümüdür?|Nasıl oynandığı|Gereken malzemeler;Oyunun adı;Yazan kişinin adı|Bu cümleler oyunda ne yapılacağını anlatıyor.`),
    ...dy(`
      -Yönergede hangi malzemelerin gerektiğini yazmaya gerek yoktur.|Malzemeler baştan yazılırsa hazırlık kolay yapılır.`),
  ],

  /* olay sırası (T.O.3.2.ç) */
  'tr3-t8-sirala': [
    ...sira(`
      Bulunan cüzdanın hikâyesini sırala.|Yiğit yerde bir cüzdan buldu > Cüzdanı görevliye verdi > Görevli duyuru yaptı > Sahibi gelip cüzdanı aldı|Duyuru, cüzdan teslim edilince yapıldı.
      Sınıf bitkisinin hikâyesini sırala.|Sulama görevi unutuldu > Yapraklar soldu > Sınıf nöbet listesi yaptı > Bitki yeniden canlandı|Sorun görülünce sorumluluk paylaşıldı.|plantpot
      Yarışmayı kazanan Ayla’nın gününü sırala.|Soruları yanıtladı > Birinci olduğu açıklandı > Ödülünü aldı > Arkadaşlarına teşekkür etti|Ödül, sonuç açıklanınca verilir.|trophy
      Bozulan oyunun hikâyesini sırala.|İki takım maça başladı > Bir gol için tartışma çıktı > Hakem iki tarafı dinledi > Maç kaldığı yerden sürdü|Tartışma dinlenince çözüldü.|ball
      Kütüphane isteğinin hikâyesini sırala.|Çocuklar kitap eksiğini fark etti > Müdüre dilekçe yazdılar > Müdür isteği kabul etti > Yeni kitaplar raflara dizildi|İstek kabul edildikten sonra kitaplar geldi.|books
      Yeni öğrencinin ilk gününü sırala.|Öğretmen onu sınıfa tanıttı > Umay ona yer gösterdi > Teneffüste birlikte oynadılar > Çıkışta “Yarın görüşürüz.” dedi|Tanışma dersin başında, vedalaşma çıkıştadır.|backpack
      Kırılan bardağın hikâyesini sırala.|Bardak masadan düştü > Selim büyüğüne haber verdi > Büyüğü camları topladı > Yerler süpürüldü|Kırık cama çocuklar dokunmaz, haber verir.|broom
      Demet’in kalfa oluşunu sırala.|Atölyeye çırak girdi > Aletleri tanıdı > Ustasıyla yıllarca çalıştı > Kalfa oldu|Meslek, adım adım öğrenilir.|tools`),
    ...sec(`
      Sandıktaki oylar sayıldı. Bundan hemen önce ne yapılmış olmalı?|Herkes oyunu kullanmış olmalı|Kazanan aday ödül almış olmalı;Yeni seçim yapılmalı;Sonuç asılmış olmalı|Sayım, oy verme bittikten sonra başlar.
      Kedi ağaçtan indirildi, çocuklar alkışladı. İlk olay hangisi olabilir?|Kedinin ağaçta kalması|Çocukların alkışlaması;Kedinin eve dönmesi;Herkesin dağılması|Kedi indirilmeden önce ağaçta kalmıştır.
      “Özür diledi, hatasını anladı, topu geri verdi.” Hangi olay en başa gelmelidir?|Hatasını anladı|Özür diledi;Topu geri verdi;Oyun yeniden başladı|İnsan önce hatasını anlar, sonra özür diler.
      Mert çöp torbası aldı, parkı temizledi, ellerini yıkadı. Torbayı alınca ilk ne yaptı?|Parkı temizledi|Ellerini yıkadı;Eve döndü;Torba satın aldı|Olaylar torba, temizlik, el yıkama sırasındadır.
      “Yıllar sonra çırak kendi dükkânını açtı.” Bu cümle hikâyenin neresine uygundur?|Sonuna|En başına;Başlığına;İlk cümlesine|“Yıllar sonra” sözü hikâyenin ilerlediğini gösterir.
      Tuna eve yemekten önce döndü. Parka ise ödevini bitirince gitmişti. İlk ne yaptı?|Ödevini bitirdi|Parka gitti;Eve döndü;Yemek yedi|Olayların sırası ödev, park, eve dönüş ve yemektir.
      “Sözümü bitirince söz ona geçti.” cümlesine göre önce ne oldu?|Ben konuştum|O konuştu;İkimiz sustuk;Toplantı bitti|“Bitirince” sözü ilk konuşanın ben olduğumu gösterir.
      Notlar karışmış: “dilekçe kabul edildi, dilekçe yazıldı, park onarıldı”. İlk olay hangisidir?|Dilekçenin yazılması|Dilekçenin kabulü;Parkın onarılıp açılması;Parkın kapanması|Kabul edilmesi için önce dilekçe yazılmalıdır.`),
  ],

  /* anlamlı ve kurallı cümle (T.K.3.3.g) */
  'tr3-t8-cumle': [
    ...cumle(`
      Sınıfımızın yeni başkanı seçildi.
      Usta çırağının ilk çömleğini beğendi.`),
    ...sec(`
      “Haklarımızı bilmek, onları ___.” Cümleyi hangi söz anlamlı tamamlar?|korumamızı sağlar|korumamız sağlar;koruyup sağladık;korusun sağlayın|Söz, cümlenin başındaki sözcüklerle uyumlu olmalıdır.
      Hangisi kurallı ve anlamlı bir cümledir?|Oyunda herkes sırasını bekledi.|Bekledi oyunda sırasını herkesin.;Sırasını oyunda bekledi herkesi.;Herkes sırasını oyunda beklediler mi.|Ne yapıldığını bildiren söz sonda, sözler uyumludur.
      Hangi sözcük cümleden çıkarılmalı? “Çocuklar parkta şemsiye neşeyle oynadı.”|şemsiye|Çocuklar;parkta;neşeyle|“Şemsiye” cümlenin anlamını bozuyor.
      “Siz fikrinizi rahatça söyleyebilirim.” cümlesi nasıl düzeltilir?|Siz fikrinizi rahatça söyleyebilirsiniz.|Siz fikrimi rahatça söyleyebilirim.;Ben fikrinizi rahatça söyleyebilirsiniz.;Siz fikrinizi rahatça söyleyebiliriz.|“Siz” ile başlayan cümle “söyleyebilirsiniz” diye biter.
      “Geçen hafta sınıf seçimi yapacağız.” cümlesinde uyumsuz olan nedir?|Zaman ile yapılan iş|Sınıf ile seçim;Büyük harf ile nokta;Kişi ile sınıf|“Geçen hafta” geçmişi, “yapacağız” geleceği anlatır.
      “Sıramı arkadaşıma verdim ___ onun acelesi vardı.” Hangi sözcük uygundur?|çünkü|ama;veya;ile|“Çünkü” sözcüğü nedeni bildirir.
      “Adaylar konuştu. Biz dinledik.” Bu iki cümle en iyi nasıl birleşir?|Adaylar konuştu ve biz dinledik.|Adaylar konuştu ya da dinledik biz.;Adaylar ve konuştu biz dinledik.;Konuştu adaylar çünkü dinledik ve.|“Ve” iki olayı bir cümlede birleştirir.
      “Çay ___ süt istersen seç.” İki seçenek sunan söz hangisidir?|ya da|çünkü;ama;için|“Ya da” seçenekleri sunar, birini seçeriz.
      Hangi cümle duyduğunu eksiksiz anlatır?|Müdürümüz, rampanın yapılacağını söyledi.|Müdürümüz, rampanın yapılacağını sözü.;Söyledi, yapılacağını.;Müdürümüz rampa yapılacak diye|Kimin, neyi söylediği bellidir ve cümle bitmiştir.
      “Rengimiz farklı, gülüşümüz” sözünü hangisi tamamlar?|aynıdır.|farklı rengimiz;ve ama;olmadan ki|Cümle, anlamlı bir yargıyla bitmelidir.
      “Can Ela’yı tebrik etti.” cümlesinde iki ad yer değiştirirse hangi cümle oluşur?|Ela Can’ı tebrik etti.|Can Ela’yı tebrik etmedi.;Can’ı Ela’yı tebrik.;Etti tebrik Can.|Tebrik eden ile edilen yer değiştirmiştir.`),
    ...dy(`
      +“Biz sorumluluklarımızı biliyoruz.” kurallı bir cümledir.|“Biz” ile “biliyoruz” birbirine uygundur.
      -“Dün oy vereceğim.” cümlesinde zamanlar birbirine uyuyor.|“Dün” geçmişi anlatır, “vereceğim” geleceği.`),
  ],

  /* bilgileri karşılaştırma, doğru/yanlış (T.O.3.2.g) */
  'tr3-t8-dogru-yanlis': sec(`
    Çocuk hakları için hangi bilgi yanlıştır?|Yalnızca okula giden çocuklar için vardır.|Her çocuk için geçerlidir.;Kız ve erkek ayrımı yapmaz.;Devletlerin korumayı üstlendiği haklardır.|Çocuk hakları okula gitmeyen çocukları da kapsar.
    On sekiz yaşından küçük olan kişi için hangisi doğrudur?|Çocuk sayılır.|Hakları yoktur.;Usta sayılır.;Oyun oynaması yasaktır.|On sekiz yaşından küçük herkes çocuktur.
    “Birlikte güçlüyüz.” diyen sınıfın hangi davranışı bu sözle çelişir?|Bir arkadaşını oyunun dışında bırakmak|Bir arkadaşının başarısını kutlamak;Zorlanana yardım etmek;Görevleri paylaşmak|Birlik, kimseyi dışarıda bırakmamayı gerektirir.
    Bir hakkımızı kullanırken neye dikkat ederiz?|Başkasının hakkına zarar vermemeye|En hızlı olmaya;Herkesin susmasına;Her zaman yalnız kendimizi düşünmeye|Haklar, birbirine saygıyla kullanılır.
    “Rana 24 öğrencinin 15’inden oy aldı.” Buna göre hangisi yanlıştır?|Herkes Rana’ya oy verdi.|Rana 15 oy aldı.;Sınıfta 24 öğrenci var.;Rana’ya oy vermeyen de var.|24 öğrenciden 9’u Rana’ya oy vermemiş.
    “Usta çırağından daha deneyimlidir.” sözü neden doğrudur?|Usta işi yıllarca yapmıştır|Usta hiçbir zaman hata yapmaz;Çırak işi bilemez;Usta daha uzundur|Deneyim, bir işi uzun süre yaparak kazanılır.
    Oy vermek ile ilgili hangi söz doğrudur?|Herkesin oyu eşit değerdedir.|Uzun boylunun iki oyu vardır.;Oylar bağırarak verilir.;Oyunu başkası yazmalıdır.|Seçimde her oy bir sayılır.
    Kaan “Trafik kuralları beni ilgilendirmez.” dedi. Hangi yanıt doğrudur?|Yanlış, kurallar yayaları da korur.|Doğru, kurallar yalnız araçlar içindir.;Doğru, çocuklar kurala uymaz.;Yanlış, yolda kural yoktur.|Trafik kurallarına uymak herkesin sorumluluğudur.
    “Odasını kendi toplar.” diye anlatılan Bilge ile ilgili hangi bilgi çelişir?|Eşyalarını hep başkası toplar.|Sorumluluğunu bilir.;Düzenli bir çocuk olmaya çalışır.;Kendi işini yapar.|İki söz aynı anda doğru olamaz.
    “Sağlıklı beslenmek yalnızca büyüklerin hakkıdır.” sözü nasıl düzelir?|Bütün çocukların da hakkıdır.|Yalnızca bebeklerin hakkıdır.;Yalnızca sporcuların hakkıdır.;Kimsenin hakkı değildir.|Sağlıklı beslenme hakkı her çocuğa aittir.
    Hangi eşleşme yanlıştır?|Şaka: kırıcı söz|Çömlek: topraktan kap;Hatıra: anı;Saygı: hürmet|Şaka güldürmek için yapılır, kırmamalıdır.
    “Park saat 20.00’de kapanır. Efe parktan 21.00’de çıktı.” Bu iki bilgi için ne denir?|Birbiriyle uyuşmuyor|Aynı anlama geliyor;İkisi de soru;İkisi de kural|Kapanan parktan bir saat sonra çıkılması kurala uymaz.`),

  /* noktalama (T.Y.3.3.g) */
  'tr3-t8-hangi-isaret': sec(`
    Öğretmen dedi ki( ) “Sıra sende.” Ayraca hangi işaret gelir?|İki nokta (:)|Virgül (,);Üç nokta (…);Soru işareti (?)|Birinin sözü aktarılmadan önce iki nokta konur.
    “Ela( )ya oy verdim.” Ayraca hangi işaret gelir?|Kesme işareti (’)|Virgül (,);Kısa çizgi (-);İki nokta (:)|Özel ada gelen ek kesme işaretiyle ayrılır.
    “Dürüst( ) çalışkan ve saygılı bir başkan seçtik.” Ayraca ne gelir?|Virgül (,)|Nokta (.);Kesme işareti (’);Soru işareti (?)|Sıralanan özellikler virgülle ayrılır.
    “Bir zamanlar küçük bir köyde( )” Hikâye yarım bırakıldı. Sona ne konur?|Üç nokta (…)|Kesme işareti (’);İki nokta (:);Virgül (,)|Üç nokta, sözün tamamlanmadığını gösterir.
    “Dikkat( ) Merdiven ıslak.” İlk sözcükten sonra hangi işaret gelir?|Ünlem işareti (!)|Soru işareti (?);Kesme işareti (’);Kısa çizgi (-)|Uyarı bildiren sözden sonra ünlem gelir.
    Tarih yazarken gün, ay ve yıl sayılarının arasına hangisi konabilir?|Eğik çizgi (/)|Tırnak işareti;Ünlem işareti (!);Soru işareti (?)|Gün, ay ve yıl eğik çizgiyle ayrılabilir.
    Satır sonuna sığmayan sözcük bölünürken hangi işaret kullanılır?|Kısa çizgi (-)|Yay ayraç;Virgül (,);Üç nokta (…)|Sözcüğün sürdüğü kısa çizgiyle gösterilir.
    Hangi cümlenin sonundaki işaret yanlıştır?|Kimler aday oldu!|Yaşasın, kazandık!;Oylar sayıldı.;Sandık nerede?|Soru soran cümle soru işaretiyle bitmelidir.
    “Usta, ( )Acele etme.( ) dedi.” Ayraçlara hangi işaret gelir?|Tırnak işareti (“ ”)|Kesme işareti (’);Kısa çizgi (-);Yay ayraç|Ustanın sözü aynen aktarıldığı için tırnak içine alınır.`),

  /* büyük harf (T.Y.3.3.f) */
  'tr3-t8-dogru-yazim': [
    ...yazim(`
      Bugün kütüphanede Kerem’le çalıştık.
      Seçimi hangi aday kazandı?`),
    ...sec(`
      “Mevlânâ yüzyıllar önce konya’da yaşamıştır.” Hangi sözcük düzeltilmelidir?|konya’da|Mevlânâ;yüzyıllar;yaşamıştır|Şehir adı büyük harfle başlar: Konya’da.
      Hangisi büyük harfle başlamak zorunda değildir?|sandık|Ankara;Elif;Türkiye|“Sandık” özel isim değildir.
      “Birleşmiş Milletler” yazarken iki sözcük neden büyük harfle başlar?|Bir kuruluşun adı olduğu için|Uzun olduğu için;Çoğul olduğu için;Cümlenin en başında olduğu için|Kurum ve kuruluş adları büyük harfle başlar.
      Defterdeki “Türkçe çalıştım. sonra dinlendim.” yazısında yanlış olan nedir?|“sonra” büyük harfle başlamalı|“Türkçe” küçük yazılmalı;“çalıştım” büyük başlamalı;İlk nokta kaldırılmalı|Noktadan sonra gelen cümle büyük harfle başlar.
      Çocuğun köpeğine seslenişi hangisinde doğru yazılmıştır?|Gel Karabaş!|gel karabaş!;Gel karabaş!;gel Karabaş!|Hayvanın adı özel isimdir, cümle de büyük harfle başlar.
      Kitap adı hangisinde doğru yazılmıştır?|Nasreddin Hoca Fıkraları|Nasreddin hoca fıkraları;nasreddin Hoca Fıkraları;Nasreddin Hoca fıkraları|Kitap adlarının sözcükleri büyük harfle başlar.
      “Oyuna ada, can ve Mira katıldı.” Kaç ad yanlış yazılmış?|İki|Bir;Üç;Dört|Ada ve Can da büyük harfle başlamalıdır.
      Arkadaşın “Başkan’ı seçtik.” yazdı. Doğrusu hangisidir?|Başkanı seçtik.|başkanı Seçtik.;başkan’ı seçtik.;Başkan’ı Seçtik.|“Başkan” burada özel ad değildir, kesme kullanılmaz.
      Mektup “Sevgili Umut,” diye başlıyor. “Umut” neden büyük yazılır?|Bir kişinin adı olduğu için|Duygu anlattığı için;Virgülden önce geldiği için;Kısa olduğu için|Burada “Umut” birine seslenirken söylenen addır.`),
    ...dy(`
      -“Bugün Çok eğlendim.” cümlesinde büyük harfler doğru kullanılmıştır.|“Çok” cümle içinde ve özel ad değil, küçük harfle başlar.`),
  ],

  /* ana fikir (T.D.3.3.b) */
  'tr3-t8-dinle-usta': [
    ...dinle('Yanık Çörekler|bread|Tuna, fırıncı Nermin Usta’nın yanında çırak olarak işe başladı. İlk hafta fırının kapağını sık sık açtı, çörekler bir türlü kabarmadı. İkinci hafta kapağı hiç açmadı ama saate bakmayı unuttu. Bu kez çörekler yandı. Usta ona bir çalar saat verdi. Tuna üçüncü hafta hiç hata yapmadı. O günden sonra yeni gelen çırağa o saati kendisi uzattı.', `
      Çörekler ilk hafta neden kabarmadı?|Fırının kapağı sık açıldığı için|Un eksik olduğu için;Fırın o hafta bozuk olduğu için;Tuna geç kaldığı için|Kapak açılınca fırının ısısı değişti.
      İkinci denemede hata neydi?|Zamanı izlemeyi unutmak|Kapağı sık sık açmak;Şeker koymamak;Ustaya sormak|Tuna saate bakmayı unuttu.
      Nermin Usta, hatadan sonra nasıl davrandı?|Çözüm olacak bir araç verdi|Tuna’yı hemen işten çıkardı;Dükkânı kapattı;Çörekleri sattı|Çalar saat, zamanı izlemeyi kolaylaştırdı.
      Tuna, saati yeni çırağa neden verdi?|Öğrendiğini paylaşmak için|Saatten sıkıldığı için;Saat bozulduğu için;Dükkândan ayrıldığı için|Kendisine yardım eden aracı başkasına uzattı.
      Yanık Çörekler metninin ana fikri hangisidir?|Hatalarımızdan öğrenerek ustalaşırız|Çörek yapmak çok kolaydır;İşe yeni başlayan hata yapmamalıdır;Fırınlar geç açılmalıdır|Tuna her hatasından bir şey öğrendi.`),
    ...dinle('Dedenin Ayakkabıcı Dükkânı|shoe|Ela, dedesinin ayakkabı tamircisi dükkânında bir gün geçirdi. Müşteri, tabanı ayrılmış eski bir ayakkabı getirdi. Ela, “Yenisini alsa olmaz mı?” diye sordu. Dedesi ayakkabıyı yapıştırdı, dikti ve parlattı. Müşteri gelince gözleri doldu. “Bunlar annemin ayakkabılarıydı.” dedi. Ela o zaman dedesinin yalnızca ayakkabı onarmadığını anladı.', `
      Ela dedesine neden soru sordu?|Onarmayı gereksiz buldu|Müşteriyi tanımıyordu;Dükkânı kapatmak istedi;Kendi ayakkabısını aradı|Yeni almanın yeterli olacağını düşündü.
      Müşteri için ayakkabılar neden değerliydi?|Annesinden kaldığı için|Çok pahalı olduğu için;Yeni alındığı için;Rengi parlak olduğu için|Ayakkabılar annesine aitti.
      “Yalnızca ayakkabı onarmadı.” sözüyle ne anlatılıyor?|Bir anıyı da yaşattığı|Çanta da sattığı;Dükkânı boyadığı;Çok para kazandığı|Dede, müşterinin anısını korumuş oldu.
      Müşterinin gözleri neden doldu?|Duygulandığı için|Uykusu geldiği için;Ayakkabı dar geldiği için;Dükkân tozlu olduğu için|Annesinin ayakkabılarını onarılmış görünce duygulandı.
      Dedenin Ayakkabıcı Dükkânı metninin ana fikri hangisidir?|El emeği anılara da değer katar|Eski eşyalar hemen atılmalıdır;Ayakkabı yapmak zordur;Tamirciler geç çalışır|Dede işini özenle yaparak anıyı korudu.`),
    ...dinle('Kaşığın Sapı|wood|Aliye, ahşap ustası Yusuf’un yanında kaşık yapmayı öğreniyordu. İlk kaşığının sapı eğri çıktı. Onu çöpe atacaktı. Yusuf Usta kaşığı duvara astı ve altına “Birinci” yazdı. Aylar geçti, duvarda on iki kaşık oldu. Aliye bir gün birinci ile on ikinci kaşığa yan yana baktı. “Ne kadar ilerlemişim!” dedi.', `
      Aliye ilk kaşığını ne yapmak istedi?|Çöpe atmak|Satmak;Duvara asmak;Boyamak|Sapı eğri çıkınca atacaktı.
      Usta kaşıkları neden duvarda biriktirmiş olabilir?|Aliye gelişimini görsün diye|Dükkânı süslemek için;Gelen müşterilere satmak için;Kaşıklar kurusun diye|Sonunda ilk ve son kaşık yan yana karşılaştırıldı.
      Aliye’nin son sözü hangi duyguyu gösterir?|Mutluluk ve gurur|Korku ve utanç;Kızgınlık;Özlem|Ne kadar ilerlediğini görüp sevindi.
      Metinde anlatılan süre hangisidir?|Aylar|Bir gün;Birkaç dakika;Bir yıldan çok|“Aylar geçti” deniyor.
      Kaşığın Sapı metninin ana fikri hangisidir?|İlk denemeler gelişmenin başlangıcıdır|Kaşıklar tahtadan yapılır;Hatalı yapılan işler saklanmamalıdır;Duvarlar süslenmelidir|İlk kaşık, Aliye’nin nereden başladığını gösterdi.`),
  ],

  /* katılmama nedenini söyleme (T.K.3.2.ğ) */
  'tr3-t8-katilmiyorum': [
    ...sec(`
      “Herkes aynı oyunu sevmeli.” görüşüne hangi nedenle karşı çıkarsın?|Çünkü herkesin zevki farklıdır.|Çünkü oyun adları uzundur.;Çünkü bugün hava güneşli.;Çünkü ben her zaman haklıyım.|Neden, görüşün konusuyla ilgili olmalıdır.
      “Katılmıyorum, çünkü sen küçüksün.” cümlesinin hatası nedir?|Görüş yerine kişiyi eleştiriyor|Çok kısa bir cümle;Sonunda nokta var;“Çünkü” sözcüğünü kullanmıyor|Görüşe yanıt verir, kişiyi küçümsemeyiz.
      “Parkta banklara resim çizelim.” Katılmayan Arya hangi öneriyi sunabilir?|Kâğıtlara çizip panoya asalım.|Bankları kıralım.;Hiç resim yapmayalım, sen de sus.;Gece gizlice çizelim.|Karşı çıkarken başka bir yol önermek yararlıdır.
      “Kimse kimseye yardım etmesin.” Hangi neden buna en iyi yanıttır?|Bazı işleri birlikte yapmak daha kolay.|Yardım etmek zaten kimsenin işi değildir.;Yardım etmek yasaktır.;Ben yardım sevmem.|Neden, görüşün neden yanlış olduğunu açıklamalıdır.
      Cem’in görüşü: “Kütüphanede yüksek sesle konuşabiliriz.” Hangi yanıt nazik ve nedenlidir?|Katılmıyorum, okuyanların dikkati dağılır.|Olmaz işte, sus artık!;Katılmıyorum, çünkü kitapların çoğu ağır.;Sen hiç kitap okumazsın!|Nazik yanıt, konuyla ilgili bir neden söyler.
      Hangi söz görüşe katılmamanın nazik bir başlangıcıdır?|Ben biraz farklı düşünüyorum.|Bu söylediğin çok gülünç.;Bunu kim söyledi sana?;Beni hiç dinlemiyorsun!|Farklı düşündüğümüzü kırıcı olmadan söyleriz.
      Karşı görüşümüzün inandırıcı olması için ne ekleriz?|Örnek ve neden|Yüksek ses;Uzun bekleyiş;Kırıcı söz|Örnekler düşüncemizi açıklar.
      Bir görüşe katılıyorsak hangi sözle başlarız?|Aynı fikirdeyim, çünkü|Katılmıyorum, çünkü;Ben tam tersini düşünüyorum;Buna karşıyım, çünkü|Katıldığımızı da nedeniyle söyleriz.
      Ada “Hafta sonu çiçekleri sulamayalım.” dedi. Hangi söz yanlış bir bilgiye dayanır?|Çünkü çiçekler su istemez.|Çünkü çiçekler susuz solabilir.;Çünkü sulama görevimiz var.;Çünkü hafta sonu hava sıcak.|Çiçeklerin yaşamak için suya ihtiyacı vardır.
      Arkadaşın seninle aynı fikirde değil. Ne yapman uygun olur?|Nedenini dinlerim|Oyunu bırakırım;Arkadaşlığı bitiririm;Onu susturmaya çalışırım|Farklı görüşlere saygı duyarız.
      Tarık’ın sözü: “Çok çalışmak gerekmez, usta olunur.” Hangi örnek bu görüşe karşıdır?|Kaşık ustası yıllarca alıştırma yapmış.|Atölyede çok kaşık var.;Usta bugün dükkâna herkesten erken geldi.;Kaşığın sapı kahverengi.|Yıllarca alıştırma yapmak emek gerektiğini gösterir.`),
    ...dy(`
      +Bir görüşe katılmadığımızda arkadaşlığımızı sürdürebiliriz.|Farklı düşünmek küsmeyi gerektirmez.
      -“Katılmıyorum.” dedikten sonra neden söylemeye gerek yoktur.|Neden söylemek düşüncemizi anlaşılır yapar.`),
    ...sira(`
      Karşı görüş bildirmenin adımlarını sırala.|Arkadaşını sonuna kadar dinle > Söz iste > Farklı düşündüğünü söyle > Nedenini açıkla|Önce dinler, sonra görüşümüzü ve nedenimizi söyleriz.|handshake`),
  ],
}
