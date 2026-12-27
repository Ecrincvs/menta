/** 2. SINIF HAYAT BİLGİSİ · 1–3. öğrenme alanı ek soruları (sınırlar: docs/meb-kitaplar/analiz/hayat-bilgisi-2.md §2 ve §5) */
import { dy, esle, sec, sepet, sira } from './kit'

export const HB2A = {
  'hb2-a1-fatmanin-plani': [...sira(`
    Ödev yapmayı sırala.|Masanı düzenle > Ödevini oku > Ödevini yap > Çantana koy|Düzenli masada daha rahat çalışırız.|pencil
    Akşam hazırlığını sırala.|Yemeğini ye > Çantanı hazırla > Dişlerini fırçala > Yat|Çantayı akşamdan hazırlarsak sabah acele etmeyiz.|backpack
    Hafta sonu planını sırala.|Yapmak istediklerini yaz > Sıraya koy > Planını uygula > Gününü değerlendir|Plan, önce yazılır sonra uygulanır.|calendar
    Zor bir işi yapmayı sırala.|İşi küçük adımlara böl > İlk adımı yap > Kısa mola ver > Kalan adımları bitir|Zor işleri adım adım yaparız.|puzzle
    Piknik planını sırala.|Günü seç > Listeyi yaz > Sepeti hazırla > Pikniğe git|Önce plan, sonra hazırlık yapılır.|basket`), ...sec(`
    Planlı olmak ne demektir?|İşleri önceden sıraya koymak|Hiç oyun oynamamak;Her işi ertelemek;Çok uyumak|Planlı kişi ne yapacağını önceden belirler.|calendar
    Ders çalışırken yoruldun. Ne yaparsın?|Kısa bir mola veririm|Dersi hiç bitirmem;Saatlerce televizyon izlerim;Defteri atarım|Kısa mola dikkatimizi toplar.|clock
    Ders çalışırken tablet nerede olmalı?|Benden uzakta|Elimde;Defterin üstünde;Kucağımda|Ekran dikkatimizi dağıtır.|laptop
    İşimiz planladığımızdan uzun sürdü. Ne yaparız?|Planı gözden geçiririz|Planı yırtarız;Bütün işleri bırakırız;Kimseye söylemeyiz|Planımızı gerekirse düzeltiriz.|memo
    Planlı olunca neye daha çok zaman kalır?|Oyuna ve sevdiğimiz işlere|Beklemeye;Aramaya;Geç kalmaya|Zamanı iyi kullanınca oyuna da vakit kalır.|kite
    Çantasını akşamdan kontrol eden Işıl sabah ne yaşar?|Kitabını unutmaz|Geç kalır;Kitabını arar;Üzülür|Önceden hazırlık unutmayı önler.|backpack
    Hangisi planlama aracıdır?|Haftalık çizelge|Oyuncak araba;Şemsiye;Top|Çizelgede günlerimizi ve işlerimizi görürüz.|calendar
    “Ödevi hep sonraya bırakırım.” diyen birine ne önerirsin?|Günlük liste yapmasını|Ödevi unutmasını;Daha geç uyumasını;Defterini saklamasını|Liste, işleri ertelememize yardım eder.|memo`)],
  'hb2-a1-iletisim': sec(`
    Arkadaşının omuzları düşmüş, başı önde. Ne hissediyor olabilir?|Üzgün|Çok mutlu;Çok kızgın;Şaşkın|Duruşumuz da duygumuzu anlatır.|sad
    Birini dinlerken yüzümüz nereye dönük olur?|Konuşana|Duvara;Yere;Pencereye|Konuşana dönmek onu dinlediğimizi gösterir.|ear
    Arkadaşının ne dediğini tam anlamadın. Ne yaparsın?|“Şunu mu demek istedin?” diye sorarım|Anlamış gibi yaparım;Kızarım;Giderim|Doğru anlayıp anlamadığımızı sorarız.|thinking
    Gözleri ve ağzı kocaman açılmış birinin duygusu nedir?|Şaşkınlık|Uyku;Kızgınlık;Üzüntü|Yüz ifadesi duyguyu anlatır.|surprised
    Sınıfta konuşurken nasıl cümleler kurarız?|Konuya uygun ve anlaşılır|Konudan uzak;Yarım;Kırıcı|Anlaşılır cümleler iletişimi kolaylaştırır.|speaker
    Arkadaşın anlatırken telefona bakarsan ne hisseder?|Dinlenmediğini|Çok sevildiğini;Uykusunun geldiğini;Kazandığını|Dinlerken başka şeyle ilgilenmeyiz.|phone
    İşitmeyen bir arkadaşınla nasıl anlaşabilirsin?|İşaretlerle ve yazıyla|Bağırarak;Arkamı dönerek;Hiç anlaşamam|El hareketleri ve yazı da iletişim sağlar.|hand
    El sallamak ne anlatabilir?|Selam ya da hoşça kal|Acıktım;Uyuyorum;Yağmur yağıyor|El sallamak sözsüz iletişimdir.|wave`),
  'hb2-a1-bosluk-avcisi': sec(`
    Konuşmak istediğimizde ___ kaldırırız.|parmak|masa;çanta;ayak|Sınıfta söz almak için parmak kaldırırız.|raisedhand
    Dinlerken konuşana ___ dururuz.|dönük|uzak;ters;kapalı|Yüzümüzü konuşana döneriz.|ear
    Birinden bir şey isterken “___” deriz.|lütfen|çabuk;hayır;hadi|Lütfen bir nezaket sözcüğüdür.|happy
    Yardım eden kişiye “___ ederim” deriz.|teşekkür|merak;acele;kavga|Yardım edene teşekkür ederiz.|handshake
    Gülümsemek bir ___ ifadesidir.|yüz|ayak;kitap;kapı|Gülümseme yüzümüzde görülür.|happy
    Dinlediğimizi göstermek için başımızı ___.|sallarız|saklarız;boyarız;yıkarız|Baş sallamak “seni dinliyorum” demektir.|ear
    Sunumda ___ dışına çıkmadan konuşuruz.|konunun|okulun;bahçenin;kapının|Konuşurken konuya bağlı kalırız.|speaker
    Arkadaşımızın ___ anlamaya çalışırız.|duygusunu|çantasını;saatini;ayakkabısını|Duyguyu anlamak iyi bir dinleyici yapar.|heart
    Duygularımızı ___ ile anlatırız.|sözcükler|taşlar;tabaklar;bulutlar|Sözcükler düşünce ve duygularımızı aktarır.|speaker
    Türkçemizi ___ ve güzel kullanırız.|doğru|bozuk;kırıcı;eksik|Türkçeyi doğru kullanmak iletişimi güçlendirir.|abc`),
  'hb2-a1-dinle-konus': [...sepet('Bunu dinlerken mi, konuşurken mi yaparız?', 'Dinlerken dikkatimizi veririz, konuşurken anlaşılır oluruz.', `
    Dinlerken|ear|#0ea5e9|Sessizce beklerim;Konuşana dönerim;Başımı sallarım;Anlatılanı aklımda tutarım;Sözünün bitmesini beklerim
    Konuşurken|speaker|#f97316|Sesimi ayarlarım;Tane tane anlatırım;Uygun sözcük seçerim;Cümlemi tamamlarım;Kendimi tanıtırım`), ...sec(`
    Hangisi iyi bir dinleyicidir?|Konuşana bakan Ece|Resim çizen Can;Pencereye bakan Ali;Söz kesen Ada|İyi dinleyici dikkatini konuşana verir.|ear
    Hangisi iyi bir konuşmacıdır?|Tane tane anlatan Mert|Ağzını kapatan Ali;Bağıran Su;Arkasını dönen Can|Tane tane konuşunca herkes anlar.|speaker
    Dinlerken aklına bir soru geldi. Ne zaman sorarsın?|Konuşan bitirince|Hemen;Eve gidince;Hiçbir zaman|Söz kesmeden bekleriz.|thinking`)],
  'hb2-a1-arkadaslik': sec(`
    Arkadaşın yarışmada birinci oldu. Ne yaparsın?|Onu tebrik ederim|Küserim;Ödülünü saklarım;Görmezden gelirim|Başarıyı kutlamak arkadaşlığı güçlendirir.|trophy
    Arkadaşın düştü ve ağlıyor. Ne yaparsın?|Yanına gider, yardım çağırırım|Gülerim;Oyuna devam ederim;Uzaklaşırım|Zor anında destek oluruz.|bandage
    Arkadaşın sırrını sana anlattı. Ne yaparsın?|Başkalarına anlatmam|Sınıfa duyururum;Panoya yazarım;Onunla dalga geçerim|Güven arkadaşlığın temelidir. Seni üzen bir sırrı ise büyüğüne söyle.|heart`),
  'hb2-a1-birlikte-karar': [...sira(`
    Sınıf gezisine karar vermeyi sırala.|Gezi yerleri önerilir > Öneriler konuşulur > Oylama yapılır > Gezi yeri duyurulur|Önce öneriler, sonra oylama.|bus
    Pano hazırlamayı sırala.|Konuya karar veririz > Görev paylaşırız > Panoyu hazırlarız > Sonucu değerlendiririz|Birlikte karar verip birlikte çalışırız.|framed
    Oyun seçmeyi sırala.|Herkes bir oyun söyler > Oylama yaparız > Oyunu seçeriz > Birlikte oynarız|Herkesin fikri alınır.|ball
    Bayram kutlaması planını sırala.|Fikirler toplanır > En beğenilen seçilir > Prova yapılır > Kutlama yapılır|Karar verince hazırlık başlar.|trflag`), ...sec(`
    Birlikte karar alırken ilk ne yaparız?|Fikrimizi paylaşırız|Oyları sayarız;Kararı asarız;Eve gideriz|Önce herkes düşüncesini söyler.|raisedhand
    Kararı uyguladıktan sonra ne yaparız?|Nasıl gittiğini değerlendiririz|Kararı unuturuz;Oyları saklarız;Kavga ederiz|Neyi iyi yaptığımızı düşünürüz.|thinking
    Toplantıda herkes aynı anda konuşursa ne olur?|Kimse birbirini duymaz|Karar hızlanır;Herkes anlaşır;Oylama biter|Sırayla konuşuruz.|speaker
    Neden herkesin fikrini sorarız?|Herkesin düşüncesi değerlidir|Zaman geçsin diye;Ses çıksın diye;Kural bozulsun diye|Karar hepimizi ilgilendirir.|friends
    Oylamadan önce ne yapmak gerekir?|Önerileri dinlemek|Sonucu yazmak;Kutuyu kaldırmak;Oyları atmak|Önerileri bilmeden seçim yapamayız.|ear
    Sınıf panosu için iki güzel fikir var. Ne yapabiliriz?|İkisini birleştiririz|İkisini de atarız;Bağırırız;Panoyu sökeriz|Bazen fikirler birleşebilir.|bulb
    Grup çalışmasında sessiz kalan arkadaşına ne dersin?|“Senin fikrin nedir?”|“Sen konuşma.”;“Bizi bekleme.”;“Git buradan.”|Herkese söz fırsatı veririz.|handshake
    Birlikte aldığımız kararı kim uygular?|Bütün sınıf|Yalnız başkan;Yalnız öğretmen;Kimse|Kararı hep birlikte alır, birlikte uygularız.|school
    Hangisi sınıfça birlikte karar verilecek bir konudur?|Pano konusu|Ali’nin yemeği;Ece’nin montu;Can’ın uyku saati|Pano hepimizindir.|framed`)],
  'hb2-a1-oy-kutusu': sec(`
    Oyun oylaması: İstop 10 oy, Seksek 8 oy, Körebe 4 oy. Hangisi seçilir?|İstop|Seksek;Körebe;Saklambaç|En çok oyu istop aldı.|ball
    Kitap oylaması: Masal 7, Şiir 3, Bilmece 9 oy. Hangisi seçilir?|Bilmece|Masal;Şiir;Roman|9 en büyük sayıdır.|book
    Aday oylaması: Ada 12, Can 11 oy. Kim başkan olur?|Ada|Can;İkisi de olmaz;Öğretmen|Ada bir oy fazla aldı.|raisedhand
    Oyları neden kutuya atarız?|Karışmadan sayabilmek için|Saklamak için;Atmak için;Süs için|Oylar kutuda toplanır, sonra sayılır.|package
    Bir öğrenci iki kez oy verdi. Bu doğru mu?|Hayır, herkesin bir oyu var|Evet, isterse üç;Evet, hızlıysa;Hayır, hiç oyu yok|Oylar eşittir.|scale
    Seçtiğin öneri kazanmadı. Ne yaparsın?|Ortak karara uyarım|Oyları saklarım;Küserim;Karara karşı çıkarım|Çoğunluğun kararına saygı duyarız.|friends
    20 kişilik sınıfta 20 oy var. 13’ü “Müze” dedi. Kaç kişi başka yer istedi?|7|13;20;33|20 − 13 = 7 kişi.|chart
    Oylamadan sonra ne yaparız?|Oyları sayarız|Kutuyu saklarız;Yeniden öneri isteriz;Eve gideriz|Sayınca sonuç belli olur.|numbers`),
  'hb2-a1-karar-merdiveni': dy(`
    +Fikrimizi uygun zamanda söyleriz.|Arkadaşımız sözünü bitirince konuşuruz.
    -Oylamada bir kişinin üç oyu olur.|Herkesin yalnızca bir oyu vardır.
    +Karar aldıktan sonra süreci değerlendiririz.|Neyi daha iyi yapabileceğimizi düşünürüz.
    -Toplantıda yalnız en yüksek sesli konuşan dinlenir.|Herkesin görüşü değerlidir.
    +Gezi yerine sınıfça karar verebiliriz.|Sınıfı ilgilendiren kararları birlikte alırız.
    -Önerisi seçilmeyen arkadaşımızla alay ederiz.|Her öneriye saygı duyarız.
    +Karar vermek için toplantı yapabiliriz.|Toplantıda görüşlerimizi paylaşırız.`, 'raisedhand'),

  'hb2-a2-saglikli-aliskanliklar': sec(`
    Yemekten önce ne yaparız?|Ellerimizi yıkarız|Top oynarız;Uyuruz;Koşarız|Temiz eller bizi hastalıktan korur.|soap
    Dişlerimizi ne zaman fırçalarız?|Yemeklerden sonra|Yalnız bayramda;Ayda bir;Hiçbir zaman|Düzenli fırçalamak dişleri korur.|toothbrush
    Susayınca en sağlıklı seçim hangisidir?|Su|Gazlı içecek;Şekerli içecek;Kola|Su vücudumuz için gereklidir.|water2`),
  'hb2-a2-cumle-tamamla': [...esle('Cümlenin başını sonuyla eşleştir.', 'Sağlıklı alışkanlıklar bizi korur.', `
    Hasta olmamak için|ellerimizi yıkarız
    Dinç uyanmak için|erken yatarız
    Güçlü kemikler için|süt içeriz
    Temiz hava için|pencereyi açarız
    Dişlerimiz için|diş fırçası kullanırız
    Güçlü kaslar için|spor yaparız
    Temiz bir sınıf için|çöpü kutuya atarız`), ...sec(`
    “Tırnaklarımızı uzayınca ___.” Cümleyi tamamla.|keseriz|boyarız;ısırırız;saklarız|Tırnaklarımız kısa ve temiz olmalı.|hand
    “Banyodan sonra temiz ___ giyeriz.” Cümleyi tamamla.|çamaşır|çamur;çöp;yaprak|Temiz çamaşır sağlığımızı korur.|bathtub
    “Meyveleri yemeden önce ___.” Cümleyi tamamla.|yıkarız|atarız;boyarız;ezeriz|Yıkamak mikropları uzaklaştırır.|apple
    “Hapşırırken ağzımızı ___ ile kapatırız.” Cümleyi tamamla.|mendil|kitap;top;defter|Böylece mikrop yayılmaz.|sneeze
    “Sabahları iyi bir ___ yaparız.” Cümleyi tamamla.|kahvaltı|kavga;gürültü;uyku|Kahvaltı bize enerji verir.|bread
    “Uyumadan önce ekranı ___.” Cümleyi tamamla.|kapatırız|açarız;boyarız;kırarız|Ekransız uyku daha rahattır.|bed
    “Kirlenen ellerimizi ___ ile yıkarız.” Cümleyi tamamla.|sabun|şeker;kum;boya|Sabun mikropları temizler.|soap
    “Sofrada her ___ biraz yeriz.” Cümleyi tamamla.|besinden|tabaktan;peçeteden;sandalyeden|Farklı besinler bizi güçlendirir.|salad
    “Terleyince ___ yaparız.” Cümleyi tamamla.|banyo|resim;ödev;alışveriş|Banyo vücudumuzu temizler.|shower
    “Açık havada ___ oynarız.” Cümleyi tamamla.|oyun|çorba;yastık;kapı|Hareket etmek bizi sağlıklı yapar.|running`)],
  'hb2-a2-cevrim-ici': sec(`
    Oyunda biri seninle alay ediyor. Ne yaparsın?|Konuşmayı bırakır, büyüğüme söylerim|Ben de alay ederim;Saklarım;Adresimi veririm|Rahatsız olunca büyüğümüzden yardım isteriz.|shield
    Güçlü bir şifre nasıl olmalı?|Tahmin edilmesi zor|Adımla aynı;Herkesin bildiği;Kâğıtta panoda asılı|Zor şifre hesabımızı korur.|key
    Yeni bir oyun indirmek istiyorsun. Önce ne yaparsın?|Aileme sorarım|Hemen indiririm;Şifremi yazarım;Arkadaşıma sorarım|Yaş sınırına ailemizle bakarız.|videogame
    Arkadaşının fotoğrafını paylaşmak istiyorsun. Ne yaparsın?|Önce ondan ve büyüklerimizden izin isteriz|Hemen paylaşırım;Gizlice koyarım;Herkese yollarım|İzinsiz paylaşmak doğru değildir.|camera
    İnternette okuduğun bilgi doğru mu, bilmiyorsun. Ne yaparsın?|Bir büyüğümle kontrol ederim|Hemen inanırım;Herkese yayarım;Ödevime yazarım|Bilgiyi başka kaynaklardan kontrol ederiz.|magnifier
    Çevrim içi derste sohbete ne yazarız?|Dersle ilgili soruları|Bol bol emoji;Şaka yazıları;Kırıcı sözler|Çevrim içi derste de kurallara uyarız.|laptop
    Ailen ekran süresi belirledi. Süre doldu. Ne yaparsın?|Kapatıp başka iş yaparım|Gizlice sürdürürüm;Ağlarım;Saati geri alırım|Ailemizle belirlediğimiz kurala uyarız.|clock
    Hangisi kişisel bilgidir?|Ev adresi|En sevdiğim renk;Bir masal adı;Hava durumu|Adresimizi yabancılara söylemeyiz.|house`),
  'hb2-a2-guvende-ol': dy(`
    +Yaş sınırına uygun oyunlar oynarım.|Oyunu büyüğümüzle birlikte seçeriz.
    -Şifremi en yakın arkadaşıma söylerim.|Şifre yalnızca ailemizle paylaşılır.
    +Yanlış bir yere tıklarsam büyüğüme söylerim.|Söylemek çözümü kolaylaştırır, kimse sana kızmaz.
    -Tanımadığım kişiye fotoğrafımı gönderirim.|Fotoğrafımız kişisel bilgidir.
    +Güvensiz bir sayfadan hemen çıkarım.|Sonra bir büyüğümüze haber veririz.
    -Arkadaşımın telefon numarasını izinsiz paylaşırım.|Başkasının bilgisini de koruruz.
    +Beni rahatsız eden mesaja “Hayır” diyebilirim.|Sonra büyüğümüze söyleriz.`, 'lock'),
  'hb2-a2-levha-sepet': sec(`
    Kırmızı çemberli levhalar ne anlatır?|Yasak|Hediye;Dinlenme;Yemek|Kırmızı çember yasağı anlatır.|noentry
    Yaya geçidi levhasını görünce yayalar ne yapar?|Kontrol ederek oradan geçer|Yolda oyun oynar;Koşarak geçer;Yolun ortasında durur|Yine de sağa sola bakarız.|crossing
    “Bisiklet Giremez” levhası ne demektir?|Bu yolda bisiklet sürülmez|Bisiklet satılır;Bisiklet tamir edilir;Bisiklet yarışı var|Levha bisikletlere girişi yasaklar.|bicycle
    “Üst Geçit” levhası bize ne söyler?|Üst geçitten karşıya geçebiliriz|Yolda yürüyebiliriz;Uçak inebilir;Yol kapalı|Üst geçit güvenli geçiş yeridir.|walking
    Işıklı işaret cihazı levhası sürücüye ne söyler?|İleride trafik ışığı var|Yağmur yağacak;Yol bitti;Park var|Sürücü yavaşlar.|trafficlight
    Okul geçidi levhasını gören sürücü ne yapar?|Yavaşlar|Hızlanır;Korna çalar;Gözünü kapatır|Öğrenciler geçebilir.|school
    Mecburi yaya yolu kimler içindir?|Yayalar|Otobüsler;Kamyonlar;Motosikletler|Yayalar bu yolu kullanır.|walking
    Trafik levhalarına uymak ne sağlar?|Herkesin güvenliğini|Daha çok gürültü;Daha çok hız;Oyun alanı|Kurallar hepimizi korur.|traffic2`),
  'hb2-a2-112-telefonu': [...sira(`
    Komşunun bahçesinden duman çıkıyor. Sırala.|Sakin kal > Güvenli yerde dur > Büyüğüne haber ver > Büyüğün 112’yi arar|Önce kendimizi güvene alırız.|cloud
    112’ye bilgi vermeyi sırala.|Adını söyle > Ne olduğunu anlat > Adresi söyle > Görevliyi dinle|Kısa ve açık anlatırız.|telephone
    Parkta biri düşüp yaralandı. Sırala.|Sakin kal > Bir büyük çağır > Olanları anlat > Yardımı bekle|Yaralıyı kendimiz kaldırmayız.|bandage`), ...sec(`
    112 ne zaman aranır?|Yalnız gerçek acil durumda|Canımız sıkılınca;Ödev sormak için;Oyun oynarken|Gereksiz aramalar yardımı geciktirir.|ambulance
    112 aramak için para gerekir mi?|Hayır, ücretsizdir|Evet, çok para;Evet, yalnız gece;Hayır, ama yalnız sabah|112 ücretsiz hizmet verir.|phone
    112 hangi saatlerde hizmet verir?|Günün her saatinde|Yalnız sabah;Yalnız hafta sonu;Yalnız öğlen|7 gün 24 saat hizmet verir.|clock
    Görevli soru sorunca nasıl cevap veririz?|Kısa ve net|Uzun masal gibi;Hiç konuşmadan;Şarkıyla|Net cevap yardımı hızlandırır.|telephone
    Hangisi acil durumdur?|Yangın|Kalemin kırılması;Ödevin bitmesi;Topun kaçması|Yangın acil bir durumdur.|fire
    Hangisi acil durum değildir?|Oyuncağın bozulması|Sel;Yangın;Trafik kazası|Bozulan oyuncak için 112 aranmaz.|teddy
    112 görevlisine yeri nasıl anlatırız?|Adresi ve yakındaki bilinen yeri söyleriz|“Buradayım işte” deriz;Susarız;Renkleri sayarız|Doğru yer bilgisi yardımı çabuk getirir.|map
    Telefonu ne zaman kapatırız?|Görevli söyleyince|Hemen;Adımızı söyleyince;Sıkılınca|Görevlinin başka sorusu olabilir.|phone
    112’yi arayınca gelen araçlardan biri hangisidir?|Ambulans|Çöp kamyonu;Dolmuş;Traktör|Ambulans hastaya yardıma gelir.|ambulance
    Acil durumda neden sakin kalırız?|Olanları doğru anlatabilmek için|Uyumak için;Oyun için;Geç kalmak için|Sakin olunca doğru bilgi veririz.|happy`)],

  'hb2-a3-canim-ailem': sec(`
    Kardeşin üzgün. Ailede ne yaparız?|Onu dinler, destek oluruz|Onunla alay ederiz;Yalnız bırakırız;Oyuncağını alırız|Aile zor zamanda yan yanadır.|sad
    Ablanın odasına girmeden önce ne yaparsın?|Kapıyı çalarım|Kapıyı kırarım;Gizlice girerim;Bağırırım|Ailede kişisel alana saygı duyarız.|house
    Uzakta yaşayan dedenle bağını nasıl güçlendirirsin?|Sık sık arayarak|Hiç aramayarak;Unutarak;Küserek|Aramak ve ziyaret etmek bağımızı güçlendirir.|telephone`),
  'hb2-a3-cekirdek-genis': [...sepet('Bu aile çekirdek mi, geniş mi?', 'Büyükanne, büyükbaba gibi akrabalarla birlikte yaşanıyorsa geniş ailedir.', `
    Çekirdek aile|house|#f97316|Anne, baba, bebek;Anne, baba ve iki kız;Anne, baba ve ikizler;Anne, baba, üç çocuk
    Geniş aile|houses|#8b5cf6|Dede, nine, anne, baba, çocuk;Anne, baba, çocuk ve hala;Nine, anne, baba, ikizler;Anne, baba, çocuk, amca`), ...sec(`
    Ece annesi, babası ve ninesiyle yaşıyor. Ailesi nasıldır?|Geniş aile|Çekirdek aile;Kalabalık sınıf;Komşu ailesi|Nine de aynı evde yaşıyor.|oldwoman
    Can annesi, babası ve kardeşiyle yaşıyor. Ailesi nasıldır?|Çekirdek aile|Geniş aile;Okul ailesi;Komşu ailesi|Evde anne, baba ve çocuklar var.|house
    Geniş ailede hangisi bulunabilir?|Büyükbaba|Postacı;Öğretmen;Komşu|Büyükbaba geniş ailenin bir üyesidir.|oldman
    Babamızın kız kardeşine ne deriz?|Hala|Teyze;Dayı;Amca|Babanın kız kardeşi haladır.|woman
    Annemizin kız kardeşine ne deriz?|Teyze|Hala;Dayı;Amca|Annenin kız kardeşi teyzedir.|woman
    Annemizin erkek kardeşine ne deriz?|Dayı|Amca;Hala;Teyze|Annenin erkek kardeşi dayıdır.|man
    Babamızın erkek kardeşine ne deriz?|Amca|Dayı;Teyze;Hala|Babanın erkek kardeşi amcadır.|man
    Aileler birbirinden farklı olabilir mi?|Evet, her aile özeldir|Hayır, hepsi aynıdır;Hayır, yalnız kalabalık olur;Evet, ama sevgi olmaz|Önemli olan sevgi ve saygıdır.|heart
    Aileyi aile yapan en önemli şey nedir?|Sevgi ve saygı|Evin büyüklüğü;Araba;Çok oyuncak|Sevgi ve saygı aileyi bir arada tutar.|heart
    Selin’in evine ninesi ve dedesi taşındı. Ailesi artık nasıldır?|Geniş aile|Çekirdek aile;Sınıf ailesi;Küçük aile|Büyüklerle birlikte yaşanınca geniş aile olur.|houses
    Ailede işleri nasıl yaparız?|Yardımlaşarak|Yalnız bir kişi yapar;Hiç yapmayız;Kavga ederek|Yardımlaşınca iş kolaylaşır.|handshake`)],
  'hb2-a3-kus-ailesi': [...sira(`
    Aile sofrasını hazırlamayı sırala.|Elleri yıka > Sofrayı kur > Birlikte ye > Sofrayı kaldır|Herkes bir işin ucundan tutar.|forkplate
    Kardeşinle oyunu sırala.|Oyunu birlikte seçin > Sırayla oynayın > Oyuncakları toplayın > Teşekkür et|Sırayla oynamak oyunu güzelleştirir.|teddy
    Dedeni ziyaret etmeyi sırala.|Dedeni ara > Hazırlan > Ziyarete git > Sohbet et|Önce haber veririz.|oldman
    Yavru kuşun büyümesini sırala.|Yumurtadan çıkar > Beslenir > Tüyleri uzar > Uçar|Yavru kuş zamanla büyür.|chick`), ...sec(`
    Kumru nereye yumurtladı?|Balkondaki saksıya|Denize;Çantaya;Buzdolabına|Yağız’ın balkonunda bir saksıya yumurtladı.|egg2
    Anne ve baba kumru yavrulara nasıl baktı?|Sırayla besleyerek|Uzaklaşarak;Yalnız bırakarak;Uyuyarak|Görevleri paylaştılar.|bird
    Balkonunda kuş yuvası gördün. Ne yaparsın?|Uzaktan sessizce izlerim|Yumurtaları alırım;Yuvayı bozarım;Gürültü yaparım|Yuvadaki kuşlar rahatsız edilmez.|bird2
    Kuş ailesi bize neyi hatırlatır?|Ailede yardımlaşmayı|Hızlı koşmayı;Alışverişi;Trafik kurallarını|Anne ve baba kuş birlikte çalıştı.|heart
    Yavru kuş ilk uçuşunda düştü. Ailesi ne yapar?|Yanında olur|Onu terk eder;Ona güler;Yuvayı yıkar|Aile zorlandığımızda destek olur.|chick
    İlk bilgilerimizi kimden öğreniriz?|Ailemizden|Televizyondan;Oyuncaklardan;Yabancılardan|Yürümeyi, konuşmayı ailemizle öğreniriz.|baby
    Ailemizin yanında kendimizi nasıl hissederiz?|Güvende|Kaybolmuş;Yabancı;Korkmuş|Aile bağları bize güven verir.|hug
    Kuşlara nasıl yardım edebiliriz?|Bir büyükle su kabı koyarak|Taş atarak;Kovalayarak;Yuvasını alarak|Canlıları koruruz.|droplet
    Kumru ailesinde yavrular uçunca ne olur?|Kendi hayatlarına başlarlar|Balık olurlar;Yumurtaya dönerler;Hiç uçmazlar|Büyüyen yavrular uçup gider.|bird`)],
  'hb2-a3-nezaket-gorgu': [...sec(`
    Kapıdan girerken arkadan biri geliyor. Ne yaparsın?|Kapıyı tutarım|Kapıyı çarparım;Kapıyı kilitlerim;Önüne geçerim|Kapıyı tutmak nazik bir davranıştır.|house
    Sabah ailene ne dersin?|Günaydın|İyi geceler;Geçmiş olsun;Güle güle|Güne günaydın diyerek başlarız.|sunrise
    Yatmadan önce ailene ne dersin?|İyi geceler|Günaydın;Afiyet olsun;Hoş geldin|Geceleri iyi geceler deriz.|moon
    Yemek yiyen birine ne dersin?|Afiyet olsun|Geçmiş olsun;Güle güle;İyi yolculuklar|Afiyet olsun bir iyi dilektir.|forkplate
    Hasta birine ne dersin?|Geçmiş olsun|Afiyet olsun;Tebrikler;Hoş geldin|İyileşmesini dileriz.|thermometer
    Müzede nasıl davranırız?|Sessiz ve dikkatli|Eserlere dokunarak;Koşarak;Bağırarak|Müzedeki eserleri koruruz.|classical
    Konuşurken karşımızdakine nasıl hitap ederiz?|Kibar sözlerle|Lakap takarak;Bağırarak;Parmakla göstererek|Kibar sözler insanlara değer verdiğimizi gösterir.|happy
    Nezaket ne demektir?|Saygılı ve kibar davranmak|Hızlı koşmak;Çok yemek;Erken kalkmak|Nazik kişi başkalarının duygusunu düşünür.|heart
    Öksürürken ne yaparız?|Ağzımızı kapatırız|Arkadaşımıza döneriz;Gülerek bağırırız;Yemeğe döneriz|Hem görgü hem sağlık kuralıdır.|sneeze
    Hastanede nasıl konuşuruz?|Alçak sesle|Bağırarak;Şarkı söyleyerek;Megafonla|Hastalar dinleniyor olabilir.|hospital
    Birinin eşyasını kullanmak istiyorsun. Ne yaparsın?|İzin isterim|Sormadan alırım;Saklarım;Kırarım|İzin istemek nezakettir.|raisedhand
    Otobüse binerken ne yaparız?|İnenleri bekleriz|İterek bineriz;Kapıda dururuz;Bağırırız|Önce inenlere yol veririz.|bus`)],
  'hb2-a3-ne-yaparsin': sec(`
    Arkadaşının doğum günü. Ne dersin?|“İyi ki doğdun!”|“Geçmiş olsun!”;“Özür dilerim!”;“Güle güle!”|İyi dilekler arkadaşımızı sevindirir.|cake
    Asansörde komşunla karşılaştın. Ne yaparsın?|“İyi günler.” derim|Arkamı dönerim;Bağırırım;Bütün düğmelere basarım|Komşularımıza selam veririz.|happy
    Arkadaşının kalemini kırdın. Ne yaparsın?|Özür diler, telafi ederim|Saklarım;Başkasını suçlarım;Gülerim|Hatamızı kabul edip düzeltiriz.|pencil
    Sofrada tuz uzakta. Ne yaparsın?|“Tuzu uzatır mısın lütfen?” derim|Masaya uzanırım;Bağırırım;Tabağı iterim|Lütfen diyerek isteriz.|forkplate
    Sinemada yerinde başkası oturuyor. Ne yaparsın?|Nazikçe söylerim|Onu iterim;Ağlarım;Filmi durdururum|Sorunu kibarca çözeriz.|theater
    Tekerlekli sandalyedeki kişi kapıda zorlanıyor. Ne yaparsın?|“Yardım edeyim mi?” diye sorarım|Önüne geçerim;Bakıp giderim;Gülerim|Yardım etmeden önce sorarız.|wheel
    Evde ninen uyuyor. Ne yaparsın?|Sessiz oynarım|Davul çalarım;Koşup bağırırım;Televizyonu açarım|Dinlenene saygı gösteririz.|shush
    Sana hediye verildi. Ne yaparsın?|Teşekkür ederim|“Beğenmedim.” derim;Köşeye atarım;Hiç konuşmam|Hediye verenin emeğine teşekkür ederiz.|gift`),
  'hb2-a3-kontrol-listesi': dy(`
    +Otobüste yaşlılara yer veririm.|Bu bir görgü kuralıdır.
    -Kütüphanede koşup bağırırım.|Kütüphanede sessiz oluruz.
    +Komşularıma selam veririm.|Selam vermek güzel bir davranıştır.
    -İzin istemeden başkasının çantasını açarım.|Başkasının eşyasına izinsiz dokunmayız.
    +Birine çarpınca özür dilerim.|Hatamızı kabul etmek nezakettir.
    -Kantinde sıranın önüne geçerim.|Sıramızı bekleriz.
    +Öksürürken ağzımı kapatırım.|Başkalarının sağlığını da koruruz.
    -Hastanede yüksek sesle müzik dinlerim.|Hastaların dinlenmesi gerekir.`, 'happy'),
  'hb2-a3-gorevim': sec(`
    Sınıf bitkisini sulama sırası sende. Ne yaparsın?|Zamanında sularım|Unuturum;Başkasına bırakırım;Yaprağını koparırım|Görevimizi zamanında yaparız.|plantpot
    Hangisi evde bir sorumluluğundur?|Oyuncaklarını toplamak|Araba kullanmak;Sokağı onarmak;Trafiği yönetmek|Eşyamızı biz düzenleriz.|teddy
    Son çıkan sensin, sınıfın ışığı açık. Ne yaparsın?|Işığı kapatırım|Açık bırakırım;Bütün ışıkları yakarım;Kapıyı açık bırakırım|Elektriği tasarruflu kullanırız.|bulb`),
}
