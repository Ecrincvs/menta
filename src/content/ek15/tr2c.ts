/** 2. SINIF TÜRKÇE · 5. ve 6. tema ek soruları (metinler özgündür) */
import { cumle, dinle, dy, hece, isaret, kesme, oku, sec, sepet, sira, yazim } from './kit'

const T5_CUMLE = `
Ablam keman çalmayı öğreniyor.
Bu heykeli kim yaptı?
Ne güzel bir ses!
Sınıfımızda satranç turnuvası var.
Seksek nasıl oynanır?
Yaşasın, takımımız kazandı!
Dedem eskiden çember çevirirmiş.
Provaya kaçta başlayacağız?`
const T6_CUMLE = `
Işık odaya nereden giriyor?
Bilim insanları deney yapar.
Harika, roketimiz uçtu!
Uydular Dünya’nın çevresinde döner.
Bu düğme ne işe yarar?
Dikkat, tel çok sıcak!
Kardeşim küplerle köprü yaptı.
Pili nereye takacağız?`

export const TR2C = {
  'tr2-t5-okuma-topac': [
    ...oku('İlk Kulaç|wave|Doğa yüzmekten korkuyordu. Yüzme öğretmeni ona önce suda nefes vermeyi öğretti. Doğa her hafta biraz daha ilerledi. İki ay sonra havuzun bir ucundan öbür ucuna yüzdü. Annesi onu havluyla sarıp tebrik etti.', `
      Doğa neden korkuyordu?|Yüzmekten|Köpekten;Karanlıktan;Koşmaktan|Doğa yüzmekten korkuyordu.
      Öğretmeni ona önce ne öğretti?|Suda nefes vermeyi|Dalmayı;Atlamayı;Koşmayı|Önce suda nefes vermeyi öğretti.
      Doğa havuzu ne zaman boydan boya yüzdü?|İki ay sonra|İlk gün;Ertesi gün;Beş yıl sonra|İki ay sonra karşı uca yüzdü.
      Doğa’yı kim tebrik etti?|Annesi|Dedesi;Komşusu;Kardeşi|Annesi havluyla sarıp tebrik etti.
      İlk Kulaç metni bize ne söylüyor?|Çalışınca korkumuzu yenebiliriz|Yüzmek gereksizdir;Havuzlar küçüktür;Korkan kişi denememelidir|Doğa her hafta çalıştı ve başardı.`),
    ...oku('Seksek Çizgisi|shoe|Ninem tebeşirle yere sekiz kare çizdi. Sonra küçük bir taş attı ve tek ayakla zıpladı. Ben üçüncü karede dengemi kaybettim. Ninem güldü, “Ben de çok düştüm.” dedi. Akşama kadar birlikte oynadık.', `
      Nine yere ne çizdi?|Sekiz kare|Bir ev;Üç daire;Bir çiçek|Tebeşirle sekiz kare çizdi.
      Çocuk kaçıncı karede dengesini kaybetti?|Üçüncü|Birinci;Beşinci;Sekizinci|Üçüncü karede dengesini kaybetti.
      Seksek nasıl oynanır?|Tek ayakla zıplayarak|Yüzerek;Top atarak;Gözü kapalı koşarak|Nine tek ayakla zıpladı.
      Nine, “Ben de çok düştüm.” diyerek ne yaptı?|Çocuğu cesaretlendirdi|Çocuğa kızdı;Oyunu bitirdi;Eve gitti|Herkes öğrenirken düşebilir.
      Oyun ne zamana kadar sürdü?|Akşama kadar|Sabaha kadar;Öğlene kadar;Bir dakika|Akşama kadar birlikte oynadılar.`),
  ],
  'tr2-t5-okuma-ressam': [
    ...oku('Sahne Arkası|theater|Sınıfımız bir tiyatro oyunu hazırladı. Beren konuşmayı sevdiği için baş kahraman oldu. Utangaç olan Çınar perdeyi açıp kapattı. Lara kostümleri dikti. Oyun bitince hepsi birlikte selam verdi.', `
      Sınıf ne hazırladı?|Tiyatro oyunu|Resim sergisi;Futbol maçı;Kitap fuarı|Sınıf bir tiyatro oyunu hazırladı.
      Beren neden baş kahraman oldu?|Konuşmayı sevdiği için|En uzun olduğu için;Utangaç olduğu için;Dikiş bildiği için|Beren konuşmayı seviyordu.
      Perdeyi kim açıp kapattı?|Çınar|Lara;Beren;Öğretmen|Çınar perdeyi açıp kapattı.
      Lara’nın görevi neydi?|Kostüm dikmek|Perdeyi açmak;Işığı yakmak;Bilet satmak|Lara kostümleri dikti.
      Sahne Arkası metni en çok neyi anlatıyor?|Herkes yeteneğine göre katkı verir|Perdeler ağırdır;Kostümler pahalıdır;Utangaçlar oynamaz|Üç çocuk da oyuna katkı verdi.`),
    ...oku('Ritim Ustası|drum|Demir masaya vurarak sesler çıkarmayı seviyordu. Müzik öğretmeni bunu fark etti ve ona küçük bir davul verdi. Demir her gün on dakika çalıştı. Yıl sonunda okul korosuna davuluyla eşlik etti.', `
      Demir ne yapmayı seviyordu?|Masaya vurup ses çıkarmayı|Resim çizmeyi;Koşmayı;Yemek yapmayı|Masaya vurarak sesler çıkarıyordu.
      Öğretmen Demir’e ne verdi?|Küçük bir davul|Bir gitar;Bir kitap;Bir madalya|Ona küçük bir davul verdi.
      Demir her gün ne kadar çalıştı?|On dakika|İki saat;Bir gün;Hiç çalışmadı|Her gün on dakika çalıştı.
      Demir yıl sonunda ne yaptı?|Koroya eşlik etti|Davulu bıraktı;Resim sergisi açtı;Tiyatro yazdı|Koroya davuluyla eşlik etti.
      Demir’in yeteneğini kim fark etti?|Müzik öğretmeni|Komşusu;Kardeşi;Müdür|Müzik öğretmeni fark etti.`),
  ],
  'tr2-t5-kesme': sec(`
    Kedi adına gelen ek: hangisi doğru?|Pamuk’un|Pamukun;Pamuk-un;pamuk’un|Hayvanlara verilen ada gelen ek kesmeyle ayrılır.|cat
    Hangisinde kesme işareti gerekmez?|bahçede|Bursa’da;Elif’in;Türkiye’ye|“bahçe” özel ad değildir.|housegarden
    Hangisi yanlış yazılmış?|kitap’ın|Selin’in;Sivas’a;Can’dan|“kitap” özel ad olmadığı için kesme almaz.|book
    Bora___ topu nerede? Hangisi doğru?|Bora’nın|Boranın;Bora-nın;bora’nın|Kişi adına gelen ek kesmeyle ayrılır.|ball
    Samsun___ denizi gördük. Hangisi doğru?|Samsun’da|Samsunda;Samsun-da;samsun’da|Şehir adına gelen ek kesmeyle ayrılır.|wave
    “Atatürk’ün” sözcüğünde özel ad hangisi?|Atatürk|ün;Ata;türkün|“Atatürk” özel ad, “ün” ektir.|trflag
    “Deniz’e çiçek verdim.” Burada Deniz nedir?|Bir kişinin adı|Bir su;Bir çiçek;Bir renk|Kesme işareti Deniz’in özel ad olduğunu gösterir.|girl
    Zeynep___ mektup yazdım. Hangisi doğru?|Zeynep’e|Zeynepe;Zeynep-e;zeynep’e|Kişi adına gelen ek kesmeyle ayrılır.|memo
    “masa” sözcüğüne ek gelince nasıl yazılır?|masada|masa’da;masa-da;Masa’da|“masa” özel ad değildir, kesme almaz.|wood
    Hangi cümlede kesme işareti doğru?|Yağız’ın kemanı yeni.|Yağız’ın keman’ı yeni.;Yağızın keman’ı yeni.;Yağız’ın kemanı’ yeni.|Yalnız özel ada gelen ek ayrılır.|violin`),
  'tr2-t5-satir-sonu': sec(`
    “kitaplık” satıra sığmadı. Doğru bölünüş hangisi?|kitap-lık|kitaplı-k;kita-plık;kitapl-ık|ki-tap-lık: heceden böleriz.|books
    “bardak” satıra sığmadı. Doğru bölünüş hangisi?|bar-dak|ba-rdak;bard-ak;barda-k|bar-dak: iki hece.|glass
    “telefon” satıra sığmadı. Doğru bölünüş hangisi?|tele-fon|tel-efon;telef-on;telefo-n|te-le-fon: heceden böleriz.|telephone
    “yaprak” satıra sığmadı. Doğru bölünüş hangisi?|yap-rak|ya-prak;yapr-ak;yapra-k|yap-rak: iki hece.|leaf
    “öğretmen” satıra sığmadı. Doğru bölünüş hangisi?|öğret-men|öğr-etmen;öğre-tmen;öğretm-en|öğ-ret-men: heceden böleriz.|teacher
    “arkadaş” satıra sığmadı. Doğru bölünüş hangisi?|arka-daş|ark-adaş;arkad-aş;a-rkadaş|ar-ka-daş: heceden böleriz.|friends
    “resim” satıra sığmadı. Doğru bölünüş hangisi?|re-sim|res-im;r-esim;resi-m|re-sim: iki hece.|palette
    “çiçekler” satıra sığmadı. Doğru bölünüş hangisi?|çiçek-ler|çiç-ekler;çiçekl-er;çiçekle-r|çi-çek-ler: heceden böleriz.|flower
    Hangi sözcük satır sonunda bölünemez?|top|masa;kalem;pencere|Tek heceli sözcük bölünmez.|ball`),
  'tr2-t5-heceler': hece(`
    sak-lan
    da-vul
    bul-ma-ca
    to-hum
    sa-lın-cak
    u-çurt-ma
    bi-sik-let
    oy-na-mak
    ya-pış-tı-rı-cı`),
  'tr2-t5-mektup': sec(`
    Mektupta tarih nereye yazılır?|Sayfanın üstüne|Zarfın içine;Hiçbir yere;Cümlelerin arasına|Mektuba tarih atarak başlarız.|calendar
    Zarfın üstüne ne yazarız?|Alıcının adını ve adresini|Mektubun tamamını;Yemek tarifini;Bir bilmece|Postacı adrese bakarak mektubu götürür.|package
    Ninene mektup yazıyorsun. Hangi hitap uygun?|Canım Nineciğim,|Sayın Müşterimiz,;Hey sen,;Konu:|Yakınlarımıza sevgi dolu hitap ederiz.|oldwoman
    Mektubun sonuna ne yazarız?|Adımızı|Alıcının adını;Sayfa sayısını;Okulun adını|Mektubu kimin yazdığı belli olsun diye.|pencil
    Hasta arkadaşına kart yazıyorsun. Hangisi uygun?|Geçmiş olsun, seni özledik.|Tebrik ederim!;Mutlu yıllar!;İyi yolculuklar!|Hastaya iyileşme dileği yazarız.|bandage
    Bayram kartına ne yazarsın?|Bayramın kutlu olsun.|Geçmiş olsun.;Özür dilerim.;Yarın sınav var.|Bayramda kutlama yazarız.|candy
    Mektupta halini hatırını nasıl sorarsın?|Nasılsın, iyi misin?|Kaç para?;Saat kaç?;Neredesin sen?|Mektupta önce hal hatır sorarız.|happy
    Doğum günü kartına hangisi uygun değildir?|Geçmiş olsun|İyi ki doğdun;Nice yıllara;Mutlu yıllar|“Geçmiş olsun” hastalara söylenir.|cake
    Hangisi bir davet cümlesidir?|Gösterimize sizi bekliyoruz.|Gösteri bitti.;Dün gösteri vardı.;Gösteriyi sevmedim.|Davetiye birini çağırmak için yazılır.|party
    Dedene yazdığın mektupta neler anlatırsın?|Okulda neler yaptığımı|Otobüs saatlerini;Market fiyatlarını;Ders kitabının sayfalarını|Mektupta haberlerimizi paylaşırız.|oldman`),
  'tr2-t5-sirala': sira(`
    Seksek oyununu sırala.|Yere kareleri çiz > Taşı at > Tek ayakla zıpla > Taşı alıp dön|Kuralı bilince oyun kolaylaşır.|shoe
    Doğa’nın yüzme hikâyesini sırala.|Yüzmekten korktu > Nefes vermeyi öğrendi > Her hafta çalıştı > Havuzu geçti|Adım adım başardı.|wave
    Tiyatro hazırlığını sırala.|Oyunu seçtik > Rolleri paylaştık > Prova yaptık > Sahneye çıktık|Provadan sonra sahneye çıkılır.|theater
    Resim yapmayı sırala.|Kâğıdını hazırla > Kalemle çiz > Boyalarla boya > Resmini duvara as|Önce çizer, sonra boyarız.|palette
    Şarkı öğrenmeyi sırala.|Şarkıyı dinle > Sözlerini ezberle > Ezgiyle söyle > Arkadaşlarına söyle|Önce dinleyerek öğreniriz.|music
    Uçurtma yapmayı sırala.|Çıtaları bağla > Kâğıdı yapıştır > Kuyruğunu tak > Rüzgârda uçur|Uçurtma bitince uçurulur.|kite
    Körebe oyununu sırala.|Ebe seçilir > Ebenin gözü bağlanır > Ebe arkadaşını yakalar > Yakalanan ebe olur|Oyunda herkes sırayla ebe olur.|eyes
    Yarışmaya katılmayı sırala.|Adını yazdır > Her gün çalış > Yarışmaya katıl > Sonucu bekle|Çalışmak yarışmadan önce gelir.|medal
    Mektup yazmayı sırala.|Tarihi yaz > Hitapla başla > Haberlerini anlat > Adını yaz|Mektup tarihle başlar, adla biter.|memo
    Kukla yapmayı sırala.|Eski bir çorap bul > Düğmeden göz dik > İplikten saç yap > Kuklanı konuştur|Dikişte bir büyüğümüz yardım eder.|teddy
    Demir’in hikâyesini sırala.|Masaya vurup ses çıkardı > Öğretmen davul verdi > Her gün çalıştı > Koroya eşlik etti|Yetenek çalışınca büyür.|drum
    Futbol antrenmanını sırala.|Isınma hareketleri yap > Topla çalış > Maç yap > Su içip dinlen|Spora ısınarak başlarız.|ball`),
  'tr2-t5-cumle': cumle(`
    Demir okul korosunda davul çalıyor.
    Doğa sonunda yüzmeyi öğrendi.
    Lara tiyatro için kostüm dikti.
    Ninemle bahçede seksek oynadık.
    Ablam gitar çalmayı biliyor.
    Rüzgârda uçurtmamız çok yükseldi.
    Müzede eski oyuncakları gördük.
    Takımımız bu maçı kazandı.
    Dedeme uzun bir mektup yazdım.
    Çalışınca her gün biraz ilerleriz.`),
  'tr2-t5-dogru-yanlis': dy(`
    +Mektubun üstüne tarih yazarız.|Mektuba tarih atarak başlarız.
    -Herkesin yeteneği aynıdır.|Her insanın farklı yetenekleri vardır.
    +“Elif’in” sözcüğünde kesme işareti doğrudur.|Kişi adına gelen ek kesmeyle ayrılır.
    -Satır sonunda sözcüğü istediğimiz harften böleriz.|Sözcüğü yalnızca heceden böleriz.
    +Saklambaçta ebe gözünü kapatıp sayar.|Diğerleri de saklanır.
    -İlk denemede olmazsa hemen bırakırız.|Yeniden dener, çalışırız.
    +Oyunlarda kurallara uyarız.|Kurallar oyunu eğlenceli yapar.`, 'star'),
  'tr2-t5-hangi-isaret': isaret(T5_CUMLE),
  'tr2-t5-dogru-yazim': yazim(T5_CUMLE),
  'tr2-t5-kesme-yazim': kesme(`
    |Berk|in|kemanı çok güzel.
    Yazın|Antalya|ya|gittik.
    |Selin|e|mektup yazdım.
    |Bursa|nın|parkı çok büyük.
    Halam|Trabzon|dan|geldi.
    |Mert|le|satranç oynadık.
    |Pamuk|un|tüyleri bembeyaz.
    Müzede|Atatürk|ün|kalemini gördük.`),
  'tr2-t5-dinle-oyunlar': [
    ...dinle('Beş Küçük Taş|stone|Annem cebinden beş küçük taş çıkardı. Birini havaya attı, yerdekini aldı, havadakini yakaladı. “Biz bunu okulun merdiveninde oynardık.” dedi. Ben ilk denemede hepsini düşürdüm. Annem elimi tutup yavaşça gösterdi.', `
      Annenin gösterdiği oyun hangisi?|Beştaş|Körebe;Seksek;Saklambaç|Beş taşla oynanan oyun beştaştır.
      Anne bu oyunu nerede oynarmış?|Okulun merdiveninde|Denizde;Mutfakta;Ormanda|“Okulun merdiveninde oynardık.” dedi.
      İlk denemede çocuk ne yaptı?|Taşları düşürdü|Hepsini yakaladı;Taşları sakladı;Oyunu bıraktı|İlk denemede hepsini düşürdü.
      Anne çocuğa nasıl yardım etti?|Yavaşça göstererek|Kızarak;Taşları alarak;Başka oyun açarak|Elini tutup yavaşça gösterdi.
      Beştaş için ne gerekir?|Beş küçük taş|Bir ip;Büyük bir top;Tebeşir|Oyun beş küçük taşla oynanır.`),
    ...dinle('İp Atlama Şarkısı|friends|Teyzem küçükken arkadaşlarıyla ip atlarmış. İki kişi ipi çevirir, biri ortada zıplarmış. Zıplarken hep birlikte tekerleme söylerlermiş. Yanan kişi ipi çevirmeye geçermiş.', `
      İpi kaç kişi çevirirmiş?|İki|Bir;Dört;Beş|İki kişi ipi çevirirmiş.
      Zıplarken ne söylerlermiş?|Tekerleme|Masal;Haber;Yemek tarifi|Birlikte tekerleme söylerlermiş.
      Yanan kişi ne yaparmış?|İpi çevirirmiş|Eve gidermiş;Ağlarmış;Sayı sayarmış|Yanan kişi ipi çevirmeye geçermiş.
      İp atlamayı bilen biri anlatılanlara ne ekleyebilir?|İpe değmeden zıplamak gerekir.|İp yenir.;Oyun suda oynanır.;Oyunda konuşmak yasaktır.|Kendi bildiklerimizi ekleyebiliriz.
      Teyzenin oyunu bugün de oynanabilir mi?|Evet, bir ip yeter|Hayır, ip kalmadı;Hayır, yasak;Evet, ama pil gerekir|Bu oyun için yalnızca bir ip gerekir.`),
  ],
  'tr2-t5-konusma-plani': [...sec(`
    Konuşma planının ilk adımı nedir?|Konuyu seçmek|Selam verip gitmek;Alkışlamak;Afişi sökmek|Önce ne anlatacağımızı seçeriz.|thinking
    “En sevdiğim oyun” konuşması için hangi not uygundur?|Kaç kişiyle oynanır|Yarın hava nasıl;Ayakkabı numaram;Süt kaç lira|Notlar konuyla ilgili olmalı.|memo
    Konuşmanı kaç dakikada bitireceğini bilmek ne işe yarar?|Süreyi iyi kullanmaya|Sesini kısmaya;Konuyu unutmaya;Dinleyiciyi seçmeye|Planlı konuşan zamanında bitirir.|stopwatch
    Konuşma planında “Son” bölümüne ne yazılır?|Teşekkür ve kısa özet|Konunun adı;Dinleyicilerin yaşı;Yemek listesi|Konuşmayı özet ve teşekkürle bitiririz.|clap
    Prova yaparken kimden yardım isteyebilirsin?|Ailemden|Oyuncak arabamdan;Hiç kimseden;Yoldan geçen birinden|Ailemiz dinleyip önerilerini söyler.|friends`), ...sira(`
    “Hayvanım” konuşmanı planla. Sırala.|Hayvanımı seçerim > Neler yediğini yazarım > Resmini hazırlarım > Sınıfa anlatırım|Hazırlık anlatmadan önce yapılır.|dog
    Konuşmanın bölümlerini sırala.|Selam veririm > Konumu söylerim > Konuyu anlatırım > Teşekkür ederim|Konuşma selamla başlar, teşekkürle biter.|speaker
    Prova yapmayı sırala.|Notlarımı okurum > Aynada denerim > Aileme anlatırım > Önerileri uygularım|Denedikçe daha rahat konuşuruz.|memo
    Bir oyunu anlatmayı planla. Sırala.|Oyunun adını söylerim > Kaç kişi gerektiğini söylerim > Kurallarını anlatırım > Birlikte deneriz|Kuralları bilmeden oyun başlamaz.|puzzle`)],
  'tr2-t5-plana-uygun': sec(`
    Konuşurken aklına konuyla ilgisiz bir şey geldi. Ne yaparsın?|Konuma devam ederim|Hemen onu anlatırım;Konuşmayı bırakırım;Şarkı söylerim|Plana uyunca konu dağılmaz.|thinking
    Müdüre okul bahçesi için öneri söyleyeceksin. Nasıl konuşursun?|“Sayın Müdürüm, bir önerim var.”|“Hey, bak şuraya!”;“Bana ne!”;“Çabuk yap!”|Büyüklerle saygılı konuşuruz.|school
    Arkadaşların sıkılmış görünüyor. Ne yaparsın?|Resim gösterip canlandırırım|Onlara kızarım;Daha uzun anlatırım;Arkamı dönerim|Görsel kullanmak ilgiyi artırır.|framed
    Planında resim göstermek vardı ama unuttun. Ne yaparsın?|Uygun yerde gösteririm|Ağlarım;Konuşmayı iptal ederim;Resmi yırtarım|Unuttuğumuzu uygun yerde ekleyebiliriz.|palette
    Dinleyenler soru sordu. Ne yaparsın?|Dinler, cevap veririm|Duymazdan gelirim;Kaçarım;Soruya gülerim|Sorulara saygıyla cevap veririz.|raisedhand
    Kardeşine topaç oyununu anlatıyorsun. Ne yaparsan daha iyi anlar?|Göstererek anlatırsam|Çok hızlı anlatırsam;Topacı saklarsam;Hiç konuşmazsam|Göstermek anlamayı kolaylaştırır.|target
    Konuşman bitti. Son sözün hangisi olur?|“Beni dinlediğiniz için teşekkür ederim.”|“Neden geldiniz?”;“Bugün size anlatacağım.”;“Sıra bende.”|Konuşmayı teşekkürle bitiririz.|clap
    “Seksek” konusunu anlatıyorsun. Hangisi konuya uymaz?|Dün yediğim makarna|Kareler;Taş;Zıplamak|Konuşurken konunun dışına çıkmayız.|shoe
    Velilere gösteriyi tanıtacaksın. Hangi başlangıç uygun?|“Sayın veliler, gösterimize hoş geldiniz.”|“Susun bakalım!”;“Hadi eyvallah!”;“Ben sıkıldım.”|Topluluğa saygılı hitap ederiz.|microphone
    Dinleyicilerin oyunu hiç bilmiyor. Önce ne anlatırsın?|Oyunun nasıl oynandığını|Kimin kazandığını;Saatin kaç olduğunu;Çantamın rengini|Bilmeyen birine önce temel kural anlatılır.|puzzle`),
  'tr2-t5-yazma-ortami': sec(`
    Yazarken kalemin ucu körleşti. Ne yaparsın?|Kalemimi açarım|Yazmayı bırakırım;Parmağımla yazarım;Kalemi atarım|Ucu açık kalemle okunaklı yazarız.|pencil
    Yazarken acıktın ve masada yemek var. Ne yaparsın?|Önce yer, sonra yazarım|Yemeği defterin üstüne koyarım;Yağlı elle yazarım;Yemeği saklarım|Defterimiz temiz kalır.|sandwich
    Sandalyen masaya göre çok alçak. Ne yaparsın?|Uygun bir sandalye isterim|Yerde yazarım;Ayakta sallanırım;Masaya çıkarım|Rahat oturmak yazımızı güzelleştirir.|seat
    Işık hangi durumda gözünü yorar?|Çok az olunca|Yeterli olunca;Gündüz aydınlığında;Masa lambası açıkken|Loş ışık gözümüzü yorar.|bulb
    Yazarken kardeşin yüksek sesle oynuyor. Ne yaparsın?|Sessiz olmasını rica ederim|Ona bağırırım;Oyuncağını kırarım;Defterimi yırtarım|İsteğimizi nazikçe söyleriz.|shush
    Hangisi yazı masasında gerekmez?|Top|Silgi;Defter;Kalemtıraş|Top dikkatimizi dağıtır.|ball
    Yazı bitince ortamı nasıl bırakırız?|Toplu ve düzenli|Kâğıtlar yerde;Işıklar açık;Kalemler dağınık|Araçlarımızı yerine koyarız.|broom
    Defterini yazarken nasıl tutarsın?|Düzgün ve sabit|Buruşturarak;Havada;Ters çevirerek|Sabit defterde yazı düzgün olur.|notebook
    Hangi ortam yazmayı zorlaştırır?|Sallanan bir araç|Sakin bir oda;Aydınlık bir sınıf;Düzenli bir masa|Sallanınca harfler bozulur.|bus`),
  'tr2-t5-anlamli-sozcuk': sec(`
    “Uçurtmam rüzgârda ___.” Hangi sözcük cümleyi anlamlı yapar?|yükseldi|pişti;okudu;eridi|Uçurtma rüzgârla yükselir.|kite
    “Davulcu tokmağıyla davula ___.” Hangi sözcük cümleyi anlamlı yapar?|vurdu|yazdı;içti;giydi|Davul vurularak çalınır.|drum
    “Kalabalık, gösteriyi çok beğenip ___.” Hangi sözcük cümleyi anlamlı yapar?|alkışladı|uyudu;soğudu;döküldü|Beğenilen gösteri alkışlanır.|clap
    “Heykeli ___ ile yaptık.” Hangi sözcük cümleyi anlamlı yapar?|kil|su;ses;rüzgâr|Kil şekil verilebilen bir malzemedir.|stone
    “Şarkıcı sahnede ___ söyledi.” Hangi sözcük cümleyi anlamlı yapar?|şarkı|resim;kitap;top|Şarkıcı şarkı söyler.|microphone
    “Yarışta ilk sırayı alıp ___ kazandı.” Hangi sözcük cümleyi anlamlı yapar?|madalya|yağmur;merdiven;bulut|Birinciye madalya verilir.|medal
    “Seksek oynarken tek ayakla ___.” Hangi sözcük cümleyi anlamlı yapar?|zıpladık|yüzdük;okuduk;uyuduk|Seksek zıplanarak oynanır.|shoe
    “Terzi elbiseyi iğne ve iplikle ___.” Hangi sözcük cümleyi anlamlı yapar?|dikti|pişirdi;suladı;çaldı|Terzi dikiş diker.|tshirt
    “Fotoğrafçı gülümsememizi isteyip fotoğrafımızı ___.” Hangi sözcük cümleyi anlamlı yapar?|çekti|içti;ekti;yedi|Fotoğraf çekilir.|camera`),

  'tr2-t6-okuma-olcer': [
    ...oku('Mıknatıslı Oltalar|magnet|Bartu ataşların halının altına kaçtığını gördü. Bir ipin ucuna mıknatıs bağladı. İpi halının altına uzatınca üç ataş mıknatısa yapıştı. Annesi, “Ne güzel düşündün!” dedi. Bartu bu buluşunun resmini çizdi.', `
      Bartu’nun nesi halının altına kaçtı?|Ataşlar|Kalemler;Düğmeler;Misketler|Ataşlar halının altına kaçtı.
      Bartu ipin ucuna ne bağladı?|Mıknatıs|Taş;Çengel;Düğme|İpin ucuna mıknatıs bağladı.
      Mıknatısa kaç ataş yapıştı?|Üç|Bir;Beş;On|Üç ataş yapıştı.
      Annesi Bartu’ya ne dedi?|Ne güzel düşündün|Çok geç oldu;Halıyı kaldır;Yemek hazır|Annesi fikrini beğendi.
      Bartu sonunda ne yaptı?|Buluşunun resmini çizdi|Ataşları attı;Halıyı yıkadı;Uyudu|Buluşunun resmini çizdi.`),
    ...oku('Buz Deneyi|ice|Hazal iki tabağa birer buz koydu. Birini güneşe, ötekini gölgeye bıraktı. Hangisinin önce eriyeceğini merak ediyordu. Güneşteki buz çabucak su oldu. Hazal sonucu ablasına anlattı.', `
      Hazal tabaklara ne koydu?|Buz|Taş;Şeker;Yaprak|İki tabağa birer buz koydu.
      Hazal neyi merak ediyordu?|Hangi buzun önce eriyeceğini|Tabakların rengini;Ablasının yerini;Suyun tadını|Hangisinin önce eriyeceğini merak etti.
      Hangi buz önce eridi?|Güneşteki|Gölgedeki;İkisi de erimedi;Buzluktaki|Güneşteki buz çabucak su oldu.
      Hazal sonucu kime anlattı?|Ablasına|Dedesine;Öğretmenine;Komşusuna|Sonucu ablasına anlattı.
      Hazal kaç tabak kullandı?|İki|Bir;Üç;Dört|İki tabak kullandı.`),
  ],
  'tr2-t6-okuma-fistik': [
    ...oku('Bozulan Oyuncak Tren|train|Alp’in treni raylarda durup kaldı. Alp hemen üzülmedi, önce pillere baktı. Pillerden biri ters takılmıştı. Babasıyla pili düzelttiler. Tren düdüğünü çalarak yeniden yola çıktı.', `
      Alp’in nesi bozuldu?|Oyuncak treni|Bisikleti;Saati;Radyosu|Tren raylarda durup kaldı.
      Alp önce neye baktı?|Pillere|Raylara;Düdüğe;Kutuya|Önce pillere baktı.
      Trenin durma nedeni neydi?|Ters takılan pil|Kırık tekerlek;Kısa ray;Yağmur|Pillerden biri ters takılmıştı.
      Pili kiminle düzeltti?|Babasıyla|Annesiyle;Kardeşiyle;Tek başına|Babasıyla pili düzelttiler.
      Bozulan Oyuncak Tren metni bize ne söylüyor?|Sorunun nedenini araştırmalıyız|Trenler hep durur;Oyuncaklar atılmalıdır;Piller gereksizdir|Alp nedenini arayıp çözdü.`),
    ...oku('Süpürge Robotu|robot2|Damla’nın evinde yuvarlak bir süpürge robotu var. Robot, duvara gelince dönüyor. Bir gün koltuğun altında sıkıştı ve “Bip bip!” diye ses çıkardı. Damla onu kurtardı. O günden sonra koltuğun altını hep boş bıraktı.', `
      Süpürge robotunun şekli nasıl?|Yuvarlak|Kare;Uzun;Üçgen|Evde yuvarlak bir süpürge robotu var.
      Robot duvara gelince ne yapıyor?|Dönüyor|Duruyor;Uçuyor;Kapanıyor|Duvara gelince dönüyor.
      Robot nerede sıkıştı?|Koltuğun altında|Masanın üstünde;Bahçede;Dolapta|Koltuğun altında sıkıştı.
      Robot yardım isterken nasıl ses çıkardı?|Bip bip|Miyav;Tık tık;Vız vız|“Bip bip!” diye ses çıkardı.
      Damla robotu kurtardıktan sonra ne yaptı?|Koltuğun altını boş bıraktı|Robotu sattı;Koltuğu attı;Pilini çıkardı|Robot yine sıkışmasın diye.`),
  ],
  'tr2-t6-baglac': sec(`
    Elma ___ armut aldık. Hangisi gelir?|ve|ama;çünkü|“ve” iki sözcüğü bağlar.|apple
    Koştum ___ otobüse yetişemedim. Hangisi gelir?|ama|çünkü;ile|“ama” karşıt durumu anlatır.|bus
    Işığı yaktım ___ oda karanlıktı. Hangisi gelir?|çünkü|ama;ile|“çünkü” nedenini anlatır.|bulb
    Dedem ___ balık tuttuk. Hangisi gelir?|ile|ama;çünkü|“ile” birlikteliği anlatır.|fish
    Deney zordu ___ çok eğlenceliydi. Hangisi gelir?|ama|çünkü;ile|“ama” iki farklı durumu bağlar.|testtube
    Montumu giydim ___ hava soğuktu. Hangisi gelir?|çünkü|ama;ile|Giymemin nedeni soğuk havaydı.|snowflake
    Pili taktım ___ düğmeye bastım. Hangisi gelir?|ve|ama;çünkü|“ve” art arda yapılan işleri bağlar.|battery
    Makas ___ kâğıdı kestim. Hangisi gelir?|ile|ama;çünkü|“ile” kullandığımız aracı da anlatır.|scissors
    “çünkü” sözcüğünden sonra ne gelir?|Neden|Soru;Selam;Tarih|“Çünkü” nedeni açıklar.|thinking`),
  'tr2-t6-robot-insan': sepet('Bunu kim yapabilir? Sepetlere ayır.', 'Robotlar iş yapar ama duyguları yoktur.', `
    Yalnız insan yapar|person|#ec4899|Özlemek;Şaka anlayıp gülmek;Rüya görmek;Arkadaşına üzülmek;Sevinçten ağlamak;Merak etmek
    Robot da yapabilir|robot|#06b6d4|Yer süpürmek;Parça taşımak;Düdük çalmak;İleri gitmek;Kapı açmak;Vida sıkmak`),
  'tr2-t6-gecmis-bugun': sepet('Araçları sepetlere ayır.', 'İcatlar yaşamımızı değiştirir.', `
    Geçmişte|hourglass|#a16207|Gaz lambası;Kağnı;Çamaşır tokmağı;Tüy kalem;Kömürlü tren;Taş değirmen
    Günümüzde|satellite|#0ea5e9|Tablet;Çamaşır makinesi;Hızlı tren;Elektrikli süpürge;Robot;Dijital saat`),
  'tr2-t6-heceler': hece(`
    ge-ze-gen
    u-zay
    ma-ki-ne
    mık-na-tıs
    de-ney
    bi-lim
    te-les-kop
    bü-yü-teç
    il-ginç`),
  'tr2-t6-sirala': sira(`
    Buz deneyini sırala.|İki tabağa buz koydu > Birini güneşe bıraktı > Bekleyip gözledi > Sonucu ablasına anlattı|Deneyde önce yapar, sonra gözleriz.|ice
    Bartu’nun buluşunu sırala.|Ataşlar halının altına kaçtı > İpe mıknatıs bağladı > İpi uzattı > Ataşlar yapıştı|Sorunu görüp çözüm buldu.|magnet
    Alp’in trenini sırala.|Tren durdu > Alp pillere baktı > Pili düzelttiler > Tren yola çıktı|Önce neden bulunur, sonra çözülür.|train
    Kâğıt uçak yapmayı sırala.|Kâğıdı ikiye katla > Burnunu katla > Kanatlarını aç > Uçağını uçur|Adımları sırayla yaparız.|airplane
    Bir merakı araştırmayı sırala.|Soru sor > Kitaplara bak > Bulduğunu not al > Arkadaşlarına anlat|Araştırma bir soruyla başlar.|magnifier
    Kutudan robot yapmayı sırala.|Kutuları topla > Kutuları yapıştır > Yüzünü çiz > Robotuna ad ver|Atık kutular işe yarar.|robot
    Roketin yolculuğunu sırala.|Astronotlar rokete bindi > Geri sayım yapıldı > Roket havalandı > Uzaya ulaştı|Geri sayımdan sonra roket kalkar.|rocket
    Gölge oyununu sırala.|Odayı karart > El fenerini yak > Elini ışığa tut > Duvardaki gölgeye bak|Işık olmadan gölge olmaz.|bulb
    El fenerini çalıştırmayı sırala.|Kapağını aç > Pilleri tak > Kapağını kapat > Düğmeye bas|Pil takılınca fener yanar.|battery
    Mucidin gününü sırala.|Aklına bir fikir geldi > Planını çizdi > Parçaları birleştirdi > Buluşunu denedi|Plan, yapmadan önce çizilir.|gear
    Teleskopla gözlemi sırala.|Havanın kararmasını bekle > Teleskobu kur > Aya bak > Gördüğünü çiz|Gökyüzü gece gözlenir.|telescope
    Gökyüzü günlüğünü sırala.|Tarihi yaz > Ayın şekline bak > Ayı çiz > Ertesi gece yeniden bak|Her gece bakınca değişimi görürüz.|moon`),
  'tr2-t6-cumle': cumle(`
    Bartu ipe küçük bir mıknatıs bağladı.
    Güneşteki buz çabucak eridi.
    Robot koltuğun altında sıkıştı.
    Astronotlar uzayda araştırma yapar.
    Alp trenin pilini düzeltti.
    Mucitler sorunlara çözüm arar.
    Hazal deneyinin sonucunu yazdı.
    Büyüteç küçük şeyleri büyük gösterir.
    Bulduğum fikri babama anlattım.
    Teleskopla parlak yıldızlara baktık.`),
  'tr2-t6-dogru-yanlis': dy(`
    +Mıknatıs ataşı çeker.|Ataş metaldir, mıknatısa yapışır.
    -Deney yaparken gördüklerimizi not almayız.|Gördüklerimizi yazarsak unutmayız.
    +“çünkü” sözcüğü nedeni anlatır.|Üşüdüm, çünkü hava soğuktu.
    -Bir buluş ilk denemede mutlaka çalışır.|Mucitler birçok kez dener.
    +“Hızlı” sözcüğünün zıttı “yavaş”tır.|Hızlı ve yavaş zıt anlamlıdır.
    -Prize parmağımızı sokabiliriz.|Elektrik tehlikelidir, prizlere dokunmayız.
    +Buz güneşte erir.|Sıcak, buzu suya dönüştürür.`, 'robot'),
  'tr2-t6-hangi-isaret': isaret(T6_CUMLE),
  'tr2-t6-dogru-yazim': yazim(T6_CUMLE),
  'tr2-t6-virgul-liste': sec(`
    Virgül nereye? “Gökyüzünde …”|Gökyüzünde ay, yıldızlar ve bulutlar var.|Gökyüzünde, ay yıldızlar ve bulutlar var.;Gökyüzünde ay yıldızlar ve, bulutlar var.|Sıralanan sözcüklerin arasına virgül konur.
    Virgül nereye? “Kutudan …”|Kutudan vida, tekerlek ve düğme çıktı.|Kutudan, vida tekerlek ve düğme çıktı.;Kutudan vida tekerlek ve, düğme çıktı.|Sıralanan sözcüklerin arasına virgül konur.
    Virgül nereye? “Robotun gözleri …”|Robotun gözleri mavi, yuvarlak ve parlaktı.|Robotun, gözleri mavi yuvarlak ve parlaktı.;Robotun gözleri mavi yuvarlak ve, parlaktı.|Sıralanan sözcüklerin arasına virgül konur.
    Virgül nereye? “Deneye …”|Deneye Can, Lale ve Mert katıldı.|Deneye, Can Lale ve Mert katıldı.;Deneye Can Lale ve, Mert katıldı.|Sıralanan adların arasına virgül konur.
    Virgül nereye? “Masada …”|Masada pil, ampul ve kablo duruyor.|Masada, pil ampul ve kablo duruyor.;Masada pil ampul ve, kablo duruyor.|Sıralanan sözcüklerin arasına virgül konur.
    Virgül nereye? “Sergide …”|Sergide saat, radyo ve telefon gördük.|Sergide, saat radyo ve telefon gördük.;Sergide saat radyo ve, telefon gördük.|Sıralanan sözcüklerin arasına virgül konur.
    Virgül nereye? “Uzay maketine …”|Uzay maketine Güneş, Dünya ve Ay koyduk.|Uzay maketine, Güneş Dünya ve Ay koyduk.;Uzay maketine Güneş Dünya ve, Ay koyduk.|Sıralanan adların arasına virgül konur.
    Virgül nereye? “Köprüyü …”|Köprüyü çubuk, ip ve bantla yaptık.|Köprüyü, çubuk ip ve bantla yaptık.;Köprüyü çubuk ip ve, bantla yaptık.|Sıralanan sözcüklerin arasına virgül konur.
    Virgül nereye? “Çantama …”|Çantama büyüteç, defter ve kalem koydum.|Çantama, büyüteç defter ve kalem koydum.;Çantama büyüteç defter ve, kalem koydum.|Sıralanan sözcüklerin arasına virgül konur.
    “Pil, tel ve lamba aldık.” cümlesinde virgül neden konmuş?|Sözcükler sıralandığı için|Soru sorulduğu için;Cümle bittiği için;Söz aktarıldığı için|Sıralanan sözcükleri virgülle ayırırız.|battery
    “ve” sözcüğünden önce virgül koyar mıyız?|Hayır, koymayız|Evet, her zaman;Yalnız soruda;Yalnız adlarda|“elma, armut ve muz” gibi yazarız.|pencil`),
  'tr2-t6-dinle-sahne': [
    ...dinle('Gece Lambası|bulb|Ela karanlıkta kitabını göremiyordu. Bir kavanozun içine küçük bir el feneri koydu. Kavanoz oda içinde yıldız gibi parladı. Kedisi de ışığın yanına kıvrıldı.', `
      “Ela karanlıkta kitabını göremiyordu.” cümlesine hangi resim uyar?|Karanlık oda|Güneşli bahçe;Kalabalık sınıf;Karlı yol|Cümle karanlığı anlatıyor.
      “Kavanoz yıldız gibi parladı.” cümlesine hangi resim uyar?|Işık saçan kavanoz|Kırık bardak;Boş sepet;Kapalı kutu|Kavanozun içinde ışık var.
      “Kedisi ışığın yanına kıvrıldı.” cümlesine hangi resim uyar?|Uyuyan kedi|Koşan köpek;Uçan kuş;Yüzen balık|Kıvrılan kedi yatıp dinlenir.
      Ela kavanozun içine ne koydu?|El feneri|Mum;Çiçek;Şeker|Kavanoza küçük bir el feneri koydu.`),
    ...dinle('Rüzgâr Gülü|flower|Kaya renkli kâğıttan bir rüzgâr gülü yaptı. Onu balkona taktı ama hiç dönmedi. Biraz sonra ağaçlar sallanmaya başladı. Rüzgâr gülü fırıl fırıl döndü. Kaya sevinçten zıpladı.', `
      “Ağaçlar sallanmaya başladı.” sözü hangi resimle ilgilidir?|Rüzgâr|Kar;Güneş;Gökkuşağı|Ağaçları rüzgâr sallar.
      “Kaya sevinçten zıpladı.” cümlesine hangi resim uyar?|Mutlu çocuk|Uyuyan çocuk;Ağlayan çocuk;Yemek yiyen çocuk|Sevinen çocuk mutludur.
      Rüzgâr gülü başta neden dönmedi?|Rüzgâr esmediği için|Kâğıttan olduğu için;Renkli olduğu için;Küçük olduğu için|Rüzgâr çıkınca dönmeye başladı.
      Kaya rüzgâr gülünü neyden yaptı?|Renkli kâğıttan|Camdan;Demirden;Kilden|Renkli kâğıttan yaptı.`),
  ],
  'tr2-t6-konusma-ortami': sec(`
    Otobüste arkadaşınla konuşuyorsun. Sesin nasıl olmalı?|Yalnız onun duyacağı kadar|Herkesin duyacağı kadar yüksek;Bağırarak;Şarkı söyler gibi|Başkalarını rahatsız etmeyiz.|bus
    Sinemada film başladı. Ne yaparsın?|Konuşmam, izlerim|Filmi yüksek sesle anlatırım;Telefonla konuşurum;Ayağa kalkarım|Sinemada sessiz oluruz.|theater
    Sunum yaparken arkadaki pencereden güneş giriyor, seni göremiyorlar. Ne yaparsın?|Yerimi değiştiririm|Sunumu bırakırım;Gözümü kapatırım;Işığı kapatırım|Dinleyenler bizi rahat görmeli.|sun
    Mikrofona konuşurken ne yaparız?|Ağzımızı uygun uzaklıkta tutarız|Mikrofona vururuz;Mikrofona bağırırız;Mikrofonu sallarız|Uygun uzaklıkta ses net çıkar.|microphone
    Bahçede rüzgâr var, sesin duyulmuyor. Ne yaparsın?|Arkadaşlarıma yaklaşırım|Daha sessiz konuşurum;Arkamı dönerim;Susarım|Yakın olunca birbirimizi duyarız.|cloud
    Öğretmen konuşurken arkadaşına bir şey söyleyeceksin. Ne yaparsın?|Dersin bitmesini beklerim|Bağırırım;Yerimden kalkarım;Sözünü keserim|Konuşanı bölmeyiz.|teacher
    Sınıfta herkes aynı anda konuşursa ne olur?|Kimse birbirini anlamaz|Daha iyi anlaşırız;Ders çabuk biter;Ses azalır|Sırayla konuşunca anlaşırız.|speaker
    Sunumdan önce resimlerini nereye koyarsın?|Herkesin görebileceği yere|Çantama;Masanın altına;Arkama|Görseller dinleyenler içindir.|framed
    Oyun alanında arkadaşını çağıracaksın. Ne yaparsın?|Yanına gidip seslenirim|Taş atarım;Fısıldarım;İtip çekerim|Yanına gitmek en nazik yoldur.|friends`),
  'tr2-t6-baslik-tahmin': sec(`
    Başlık: “Ay’a Mektup”. Metin ne hakkında olabilir?|Ay’a yazılan hayali bir mektup|Pazarda alışveriş;Dişçiye gitmek;Balık tutmak|Başlık konu hakkında ipucu verir.|moon
    Başlık: “Tekerleğin Hikâyesi”. Metin ne hakkında olabilir?|Tekerleğin bulunuşu|Bir kedinin uykusu;Yemek yapmak;Deniz canlıları|Başlıkta tekerlek geçiyor.|wheel
    Başlık: “Kumda Yürüyen Robot”. Metin ne hakkında olabilir?|Bir robotun yolculuğu|Kış sporları;Bir doğum günü;Diş bakımı|Başlık bir robotu anlatıyor.|robot
    Başlık: “Dürbünüm ve Ben”. Resimde kuşlar var. Metin ne hakkında olabilir?|Kuşları gözlemek|Yemek pişirmek;Otobüse binmek;Saat tamiri|Dürbünle uzaktaki kuşlara bakılır.|bird
    Başlık: “Işığın Peşinde”. Resimde el feneri var. Metin ne hakkında olabilir?|Işıkla ilgili denemeler|Tatlı tarifi;Futbol maçı;Tarla sürmek|Resim ve başlık ışığı anlatıyor.|bulb
    Başlık: “Küçük Marangoz”. Metin ne hakkında olabilir?|Tahtadan eşya yapan bir çocuk|Uçak kullanan biri;Balina avı;Hava durumu|Marangoz tahtayla çalışır.|tools
    Başlık: “Sınıfta Volkan”. Resimde köpüren bir maket var. Metin ne hakkında olabilir?|Sınıfta yapılan bir deney|Bir kar tatili;Bir düğün;Bir kedi|Köpüren maket bir deneydir.|volcano
    Başlık: “Mıknatıs Avı”. Metin ne hakkında olabilir?|Mıknatısın çektiği eşyaları bulmak|Ormanda uyumak;Şarkı yazmak;Çorba içmek|Mıknatısla eşyalar denenir.|magnet
    Başlık: “Tohumdan Ağaca”. Metin ne hakkında olabilir?|Bir bitkinin büyümesi|Bir arabanın hızı;Bir oyunun kuralı;Bir telefonun sesi|Tohum büyüyüp ağaç olur.|seedling`),
  'tr2-t6-olay-tahmin': sec(`
    Başlık: “Kaybolan Anahtar”. Resimde büyüteçli bir çocuk var. Metinde hangi olay geçebilir?|Çocuğun anahtarı araması|Çocuğun yüzmesi;Anahtarın şarkı söylemesi;Çocuğun uyuması|Büyüteç arama yaptığını düşündürür.|key
    Başlık: “Fırtınalı Gece”. Resimde sönmüş bir lamba var. Metinde hangi olay geçebilir?|Elektriklerin kesilmesi|Denizde yüzülmesi;Pikniğe gidilmesi;Güneşin yakması|Fırtınada elektrik kesilebilir.|storm
    Başlık: “Büyük Köprü”. Resimde tahta çubuklar var. Metinde hangi olay geçebilir?|Çocukların maket köprü yapması|Bir balığın uçması;Kar yağması;Bir şarkının bitmesi|Çubuklarla maket yapılabilir.|construction
    Başlık: “Ses Telefonu”. Resimde iki bardak ve ip var. Metinde hangi olay geçebilir?|Çocukların ipli telefonla konuşması|Bardakların kırılması;İpin yenmesi;Sofra kurulması|İpli bardakla ses iletilebilir.|telephone
    Başlık: “Ayda Yürüyüş”. Resimde bir astronot var. Metinde hangi olay geçebilir?|Astronotun Ay’a inmesi|Astronotun balık tutması;Bir köpeğin havlaması;Çiçek sulanması|Astronotlar Ay’a gidebilir.|moon
    Başlık: “Bozuk Saat”. Resimde tornavida var. Metinde hangi olay geçebilir?|Saatin tamir edilmesi|Saatin yıkanması;Pastanın kesilmesi;Topun patlaması|Tornavida tamirde kullanılır.|clock
    Başlık: “Dev Balon”. Resimde bulutlar ve bir sepet var. Metinde hangi olay geçebilir?|Balonla gökyüzüne çıkılması|Denizin dibine inilmesi;Tren beklenmesi;Kardan adam yapılması|Sepetli balon gökyüzünde uçar.|balloon
    Başlık: “Karanlıkta İki Göz”. Resimde bir baykuş var. Metinde hangi olay geçebilir?|Baykuşun gece görülmesi|Baykuşun kitap satması;Güneşin doğudan batması;Bir gemi yolculuğu|Baykuşlar gece uyanıktır.|owl
    Başlık: “Suya Batmayan Elma”. Resimde bir kova var. Metinde hangi olay geçebilir?|Elmanın suda yüzdüğünün görülmesi|Elmanın uçması;Kovanın konuşması;Ağacın koşması|Kova ve elma bir denemeyi düşündürür.|apple
    Başlık: “Pencere Bahçem”. Resimde saksılar var. Metinde hangi olay geçebilir?|Bir çocuğun çiçek yetiştirmesi|Bir maçın kazanılması;Bir geminin batması;Bir dişin düşmesi|Saksıda çiçek yetişir.|plantpot`),
}
