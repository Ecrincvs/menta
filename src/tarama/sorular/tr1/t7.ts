/** 1. sınıf Türkçe · 7. Tema: Atalarımızın İzleri. Özgün sorular ve metinler; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  anlama: { ad: 'Okuduğunu anlama', meb: ['T.O.1.3.a', 'T.O.1.2.c'], etk: 'oku-bayram' },
  sira: { ad: 'Olayların sırası', meb: ['T.Y.1.2.e'], etk: 'sirala' },
  hitap: { ad: 'Selamlaşma ve seslenme', meb: ['T.K.1.1.ç', 'T.K.1.1.a'], etk: 'telefon' },
  buyuk: { ad: 'Büyük harfler', meb: ['T.Y.1.3.ı', 'T.Y.1.3.d'], etk: 'buyuk-harf' },
  nokta: { ad: 'Noktalama işaretleri', meb: ['T.Y.1.3.k'], etk: 'noktalama' },
  mi: { ad: 'mı, mi ayrı yazılır', meb: ['T.Y.1.3.j'], etk: 'mi-ayri' },
  benzet: { ad: 'Benzetme', meb: ['T.Y.1.2.h'], etk: 'benzetme' },
  cumle: { ad: 'Sözcük ve cümle tamamlama', meb: ['T.Y.1.2.b', 'T.Y.1.3.a'], etk: 'cumle-kur' },
}

const ZIL: Metin = { metin: { title: 'Zil Çaldı', text: 'Bayram sabahıydı. Zil çaldı. Kapıda Ada ile Kerem duruyordu. İkisi de ninemin elini öptü. Ninem onlara mendil ve şeker verdi. Çocuklar teşekkür edip yan eve gitti.' } }
const KOPRU: Metin = { metin: { title: 'Taş Köprü', text: 'Selin ile dayısı taş bir köprüye gitti. Köprü çok uzun zaman önce yapılmıştı. Selin köprünün kemerlerini saydı. Tam beş kemer vardı. Sonra köprünün resmini defterine çizdi.' } }
const KILIM: Metin = { metin: { title: 'Kilimdeki Kuşlar', text: 'Fatma Nine kilim dokuyordu. Umut desenlere baktı. “Bunlar ne?” diye sordu. Nine, “Onlar kuş. Dokumayı bana annem öğretti.” dedi. Umut da öğrenmek istedi. Ninenin yanına oturdu, eline ipi aldı.' } }
const TOREN: Metin = { metin: { title: 'Törenimiz', text: '23 Nisan yaklaşıyordu. Sınıfımızı bayraklarla süsledik. Arda şiir ezberledi. Nil ile Can halk oyunu çalıştı. Bayram günü çok yağmur yağdı. Bahçe ıslandı. Töreni spor salonunda yaptık. Hepimiz mutluyduk.' } }

const KASIK: Metin = { metin: { title: 'Tahta Kaşık', text: 'Benim adım Yaman. Dedem tahtadan kaşık yapar. Bu işi kendi dedesinden öğrenmiş. Bana da küçük bir kaşık yaptı. Sapına adımın ilk harfini yazdı. Çorbamı hep onunla içiyorum.' } }
const FOTO: Metin = { metin: { title: 'Duvardaki Fotoğraf', text: 'Duvarda eski bir fotoğraf vardı. Fotoğrafta atlı bir adam duruyordu. Selim, “Bu kim?” diye sordu. Halası, “Büyük dedemiz. Köylere atıyla mektup götürürmüş.” dedi. O sırada kapıya postacı geldi. Selim ona gülümsedi.' } }

export const TESTLER: Satir[][] = [
  [
    ['anlama', 'Nine çocuklara ne verdi?', ['Mendil ve şeker', 'Kitap ve şeker', 'Mendil ve para'], 'Metinde ninenin mendil ve şeker verdiği yazıyor.', ZIL],
    ['anlama', 'Bu metin neyi anlatıyor?', ['Bayram ziyaretini', 'Doğum gününü', 'Okulun ilk gününü'], 'Çocuklar bayram sabahı gelip el öpüyor. Metnin konusu bayram ziyaretidir.', ZIL],
    ['cumle', 'Resme bak.\nSözcükteki eksik harfler hangileridir?', ['a ve a', 'e ve e', 'a ve ı'], 'Resimde bayrak var. Harfleri sırayla söyle: b, a, y, r, a, k.', { kind: 'word', img: 'trflag', word: 'bayrak', hide: [1, 4] }],
    ['nokta', 'Dedem bize masal anlattı ( )\nAyraç içine hangi işaret gelmelidir?', ['Nokta (.)', 'Soru işareti (?)', 'Virgül (,)'], 'Bu cümle bir şey bildiriyor ve bitiyor. Sonuna nokta koyarız.'],
    ['buyuk', 'Hangi sözcüğün ilk harfi her zaman büyük yazılmalıdır?', ['ankara', 'sandık', 'bayrak'], 'Ankara bir şehrin adıdır. Şehir adları büyük harfle başlar.'],
    ['sira', 'Ninem hamur yoğurdu. Sonra ekmek pişirdi. En sonunda ekmeği böldü.\nEkmek pişmeden önce ne oldu?', ['Hamur yoğruldu.', 'Ekmek bölündü.', 'Ekmek yendi.'], 'Önce hamur yoğruldu, sonra ekmek pişti. Ekmek en sonunda bölündü.'],
    ['mi', 'Hangisi doğru yazılmıştır?', ['Bayram geldi mi?', 'Bayram geldimi?', 'Bayram gel dimi?'], 'Soru soran “mi” kendinden önceki sözcükten ayrı yazılır: geldi mi.'],
    ['hitap', 'Zeynep dedesini telefonla arıyor.\nKonuşmaya nasıl başlamalıdır?', ['Merhaba dedeciğim.', 'Hoşça kal dedeciğim.', 'Sen kimsin?'], 'Konuşmaya selam vererek başlarız. “Hoşça kal” ayrılırken söylenir.'],
    ['benzet', 'Dedemin sakalı kar gibi beyaz. Ninemin yazması çiçek gibi renkli.\nSakal neye benzetilmiştir?', ['Kar', 'Çiçek', 'Yazma'], 'Sakal, beyaz olduğu için kara benzetilmiştir. Çiçeğe benzetilen ise yazmadır.'],
    ['nokta', 'Hangi cümlenin sonuna soru işareti (?) konur?', ['Bu topaç kimin', 'Topaç hızlı döndü', 'Topacı kutuya koydum'], '“Kimin” diye soruyoruz. Soru cümlesinin sonuna soru işareti konur.'],
  ],
  [
    ['anlama', 'Bu metin neyi anlatıyor?', ['Bir köprü gezisini', 'Bir resim yarışmasını', 'Bir yaz tatilini'], 'Selin ile dayısı köprüye gidiyor ve onu inceliyor. Konu köprü gezisidir.', KOPRU],
    ['sira', 'Selin resim çizmeden önce ne yaptı?', ['Kemerleri saydı.', 'Defterini boyadı.', 'Eve döndü.'], 'Selin önce kemerleri saydı, sonra köprünün resmini çizdi.', KOPRU],
    ['nokta', 'Sandıkta top ( ) topaç ve ip var.\nAyraç içine hangi işaret gelmelidir?', ['Virgül (,)', 'Nokta (.)', 'Ünlem (!)'], 'Oyuncakları arka arkaya sayıyoruz. Sıralanan sözcüklerin arasına virgül koyarız.'],
    ['mi', 'Kapı __çaldımı__?\nAltı çizili bölüm nasıl yazılmalıdır?', ['çaldı mı', 'çal dımı', 'çaldım ı'], 'Soru soran “mı” ayrı yazılır. “Çaldı” sözcüğü ise bölünmez.'],
    ['anlama', 'Bir kitabın adı “Dedemin Eski Topacı”dır.\nBu kitap ne anlatıyor olabilir?', ['Bir oyuncağı', 'Bir yemeği', 'Bir gezegeni'], 'Topaç, çevirerek oynanan bir oyuncaktır. Başlık bize konuyu sezdirir.'],
    ['hitap', 'Bayram sabahı halana gittin. Kapıyı halan açtı.\nOna ne dersin?', ['İyi bayramlar halacığım.', 'Güle güle halacığım.', 'İyi geceler halacığım.'], 'Bayramda büyüklerimizin bayramını kutlarız. “Güle güle” gidene söylenir.'],
    ['benzet', 'Atımız … hızlı koşuyor.\nBoşluğa hangisi yazılırsa benzetme olur?', ['rüzgâr gibi', 'bugün çok', 'tarlada'], 'Atın hızı rüzgâra benzetilir. Benzetme yaparken “gibi” sözcüğünü kullanırız.'],
    ['buyuk', 'kedimizin adı boncuk oldu.\nHangi sözcükler büyük harfle başlamalıdır?', ['kedimizin ve boncuk', 'kedimizin ve adı', 'boncuk ve oldu'], 'Cümlenin ilk sözcüğü ve hayvan adları büyük harfle başlar: Kedimizin, Boncuk.'],
    ['cumle', 'verdi / topunu / Dayım / bana\nBu sözcüklerle kurulan kurallı cümle hangisidir?', ['Dayım topunu bana verdi.', 'Verdi topunu bana dayım.', 'Topunu verdi dayım bana.'], 'Önce kimin yaptığını söyleriz. Yapılan işi cümlenin sonuna yazarız.'],
    ['nokta', 'Kesme işareti (’) hangisinde doğru yerdedir?', ['İzmir’e', 'İzm’ire', 'İzmire’'], 'Şehrin adı İzmir’dir. Kesme işareti addan hemen sonra, ekten önce gelir.'],
  ],
  [
    ['anlama', 'Kilim dokumayı Fatma Nine’ye kim öğretti?', ['Annesi', 'Umut', 'Komşusu'], 'Fatma Nine, dokumayı annesinden öğrendiğini söylüyor.', KILIM],
    ['anlama', 'Umut bundan sonra ne yapacak olabilir?', ['Kilim dokuyacak.', 'Kilimi yıkayacak.', 'Kuş besleyecek.'], 'Umut öğrenmek istiyor ve eline ipi alıyor. Demek ki dokumayı deneyecek.', KILIM],
    ['sira', '1. Mektubu postaya verdi.\n2. Mektubu yazdı.\n3. Mektubu zarfa koydu.\nDoğru sıra hangisidir?', ['2, 3, 1', '1, 2, 3', '3, 2, 1'], 'Önce mektup yazılır, sonra zarfa konur. En sonunda postaya verilir.'],
    ['buyuk', 'Hangi cümle doğru yazılmıştır?', ['Ece Konya’ya gitti.', 'Ece konya’ya gitti.', 'ece Konya’ya gitti.'], 'Ece kişi adı, Konya şehir adıdır. İkisi de büyük harfle başlar.'],
    ['hitap', 'Efe telefonda öğretmeniyle konuşacak.\nHangisini söylemesi uygundur?', ['İyi günler öğretmenim.', 'Selam, ne haber?', 'Alo, çabuk söyle!'], 'Öğretmenimizle saygılı konuşuruz. Selam verir, “öğretmenim” deriz.'],
    ['mi', 'Hangi cümlede yazım yanlışı vardır?', ['Kartı yazdınmı?', 'Dedem uyudu mu?', 'Sandık eski mi?'], 'Doğrusu “Kartı yazdın mı?” olmalıdır. Soru soran “mı” ayrı yazılır.'],
    ['nokta', 'Hangi cümlenin sonundaki işaret doğrudur?', ['Yaşasın, bayram geldi!', 'Bayram ne zaman.', 'Bayrağı duvara astık?'], 'Sevinç bildiren cümleye ünlem konur. “Ne zaman” sorudur, “astık” ise bir şey bildirir.'],
    ['cumle', 'Kilim, mendilden daha … .\nBoşluğa hangisi gelmelidir?', ['büyüktür', 'küçüktür', 'hafiftir'], 'Kilim yere serilir, mendil cebe sığar. Kilim daha büyüktür.'],
    ['benzet', 'Hangi cümlede benzetme vardır?', ['Bayrak gül gibi kırmızı.', 'Bayrak direkte dalgalandı.', 'Bayrağı sınıfa astık.'], 'Bayrağın rengi güle benzetilmiş. “Gibi” sözcüğü bunu gösterir.'],
    ['hitap', 'Telefonda tanımadığın biri ev adresini soruyor.\nNe yapmalısın?', ['Büyüğünü çağırmalısın.', 'Adresini söylemelisin.', 'Okulunu söylemelisin.'], 'Tanımadığımız kişilere bilgi vermeyiz. Telefonu bir büyüğümüze veririz.'],
  ],
  [
    ['anlama', 'Tören neden spor salonunda yapıldı?', ['Bahçe ıslandığı için', 'Arda şiir okuduğu için', 'Sınıf süslendiği için'], 'Bayram günü çok yağmur yağdı ve bahçe ıslandı. Bu yüzden tören içeride yapıldı.', TOREN],
    ['anlama', 'Bu metne başka hangi başlık uygundur?', ['Bayram Günümüz', 'Yağmurda Piknik', 'Arda’nın Yeni Topu'], 'Metin bayram hazırlığını ve törenini anlatıyor. Başlık konuya uymalıdır.', TOREN],
    ['nokta', 'Yaşasın, dedem geliyor ( ) Saat kaçta gelecek ( )\nAyraçlara sırayla hangi işaretler gelir?', ['! ve ?', '? ve !', '? ve .'], 'İlk cümle sevinç bildiriyor, ünlem gelir. İkinci cümle soru soruyor, soru işareti gelir.'],
    ['sira', 'Lale sandığın tozunu sildi. Sonra kapağı açtı. En sonunda topacı aldı.\nKapak açılırken hangi iş bitmişti?', ['Tozu silmek', 'Topacı almak', 'Topacı çevirmek'], 'Lale önce tozu sildi. Topacı ise kapağı açtıktan sonra aldı.'],
    ['benzet', 'Ablam … gibi sessiz yürüdü. Onu kimse duymadı.\nBoşluğa hangisi uygundur?', [{ label: 'kedi', img: 'cat' }, { label: 'davul', img: 'drum' }, { label: 'kamyon', img: 'truck' }], 'Kedi yürürken çok az ses çıkarır. Davul ve kamyon ise gürültülüdür.'],
    ['buyuk', 'ali ile teyzesi bursa’ya gitti.\nBu cümlede kaç sözcük büyük harfle başlamalıdır?', ['2', '1', '3'], 'Ali kişi adı, Bursa şehir adıdır. “Teyzesi” bir ad değildir, küçük yazılır.'],
    ['anlama', 'Derin’in elleri un içindeydi. Fırından börek kokusu geliyordu.\nDaha önce ne olmuş olabilir?', ['Derin hamur açtı.', 'Derin resim yaptı.', 'Derin top oynadı.'], 'Un ve börek kokusu bize ipucu verir. Derin börek için hamur açmış olabilir.'],
    ['mi', 'Topaç döndümü.\nBu soru cümlesinin doğru yazılışı hangisidir?', ['Topaç döndü mü?', 'Topaç döndümü?', 'Topaç döndü mü.'], 'Soru soran “mü” ayrı yazılır. Cümlenin sonuna da soru işareti konur.'],
    ['cumle', 'Atalarımız bu köprüyü yıllar önce … .\nBoşluğa hangisi gelmelidir?', ['yaptı', 'yapacak', 'yapıyor'], '“Yıllar önce” geçmişi anlatır. Bu yüzden “yaptı” deriz.'],
    ['hitap', 'Ninenden mektup geldi. Sen de ona mektup yazıyorsun.\nMektuba nasıl başlarsın?', ['Sevgili nineciğim,', 'Görüşürüz nineciğim,', 'Hoşça kal nineciğim,'], 'Mektuba seslenme sözüyle başlarız. “Görüşürüz” ve “hoşça kal” sonda söylenir.'],
  ],
  [
    ['anlama', 'Kaşığın sapında hangi harf vardır?', ['Y', 'D', 'K'], 'Dede, çocuğun adının ilk harfini yazdı. Çocuğun adı Yaman, ilk harfi Y.', KASIK],
    ['anlama', 'Dede kaşık yapmayı kimden öğrenmiş?', ['Kendi dedesinden', 'Yaman’dan', 'Bir komşusundan'], 'Metinde yazıyor: Bu işi kendi dedesinden öğrenmiş.', KASIK],
    ['sira', 'Bayrak asıldı. Direk dikildi. Bayrak dalgalandı.\nBu olaylardan hangisi en önce olmuştur?', ['Direk dikildi.', 'Bayrak asıldı.', 'Bayrak dalgalandı.'], 'Bayrağı asmak için önce direk gerekir. Bayrak asılınca dalgalanır.'],
    ['hitap', 'Nil telefonda amcasıyla konuştu. Konuşma bitiyor.\nNil ne demelidir?', ['Hoşça kal amcacığım.', 'Hoş geldin amcacığım.', 'Alo, orada mısın?'], 'Konuşma biterken “hoşça kal” deriz. “Hoş geldin” eve gelene söylenir.'],
    ['buyuk', 'Yaşadığımız ülkenin adı hangisinde doğru yazılmıştır?', ['Türkiye', 'türkiye', 'TürkiYe'], 'Ülke adları büyük harfle başlar. Öbür harfler küçük yazılır.'],
    ['nokta', 'Ninem pazardan elma, armut, üzüm aldı.\nBu cümlede kaç virgül vardır?', ['2', '1', '3'], 'Elmadan ve armuttan sonra virgül var. Virgül, sayılan sözcükleri ayırır.'],
    ['nokta', 'Topacı Elif( )e verdim.\nAyraç içine hangi işaret gelmelidir?', ['Kesme işareti (’)', 'Virgül (,)', 'Nokta (.)'], 'Elif bir kişi adıdır. Ada gelen eki kesme işaretiyle ayırırız: Elif’e.'],
    ['mi', 'Hangi cümlede “mi” soru sormak için yazılmıştır?', ['Sandık eski mi?', 'Büyük bir gemi geldi.', 'Yeşil kilimi serdik.'], 'Soru soran “mi” ayrı yazılır. “Gemi” ve “kilimi” sözcüklerinde “mi” sözcüğün parçasıdır.'],
    ['benzet', 'Bu gece ay, top gibi yuvarlak.\nAy hangi yönüyle topa benzetilmiştir?', ['Şekliyle', 'Sesiyle', 'Kokusuyla'], '“Yuvarlak” sözcüğü şekli anlatır. Ay da top da yuvarlaktır.'],
    ['cumle', 'Beni yere sererler. Yünden dokunurum.\nk … l … m\nEksik harfleri tamamlayınca hangi sözcük olur?', ['kilim', 'kalem', 'kilit'], 'Yere serilen dokuma kilimdir. Kalem yazı yazar, kilit ise “t” ile biter.'],
  ],
  [
    ['anlama', 'Fotoğraftaki adam ne iş yaparmış?', ['Mektup götürürmüş.', 'Fotoğraf çekermiş.', 'At satarmış.'], 'Halası söylüyor: Büyük dede köylere atıyla mektup götürürmüş.', FOTO],
    ['anlama', 'Selim postacıyı görünce kimi hatırlamış olabilir?', ['Fotoğraftaki adamı', 'Okuldaki arkadaşını', 'Atlı bir çocuğu'], 'Büyük dede de postacı gibi mektup götürürmüş. İkisi aynı işi yapıyor.', FOTO],
    ['sira', 'Tabloda Umut’un bayram günü var.\nUmut törenden hemen önce ne yaptı?', ['Dedesine gitti.', 'Kahvaltı yaptı.', 'Balon aldı.'], 'Tören en altta yazıyor. Onun hemen üstünde dede ziyareti var.', { kind: 'tablo', satirlar: [['Sıra', 'Umut ne yaptı?'], ['1', 'Kahvaltı yaptı.'], ['2', 'Dedesine gitti.'], ['3', 'Törene katıldı.']] }],
    ['hitap', '“Selam, naber?”\nBu sözü kime söylemek uygundur?', ['Sınıf arkadaşına', 'Okul müdürüne', 'Yaşlı komşuna'], 'Arkadaşlarımızla böyle konuşabiliriz. Büyüklerimize “Merhaba, nasılsınız?” deriz.'],
    ['buyuk', 'mersin, masa, ayşe\nBu sözcüklerden kaçı büyük harfle başlamalıdır?', ['2', '1', '3'], 'Mersin şehir adı, Ayşe kişi adıdır. Masa ise her masa için söylenir, küçük yazılır.'],
    ['nokta', 'Hangi cümlede virgül unutulmuştur?', ['Nar üzüm ve incir yedik.', 'Nar, üzüm ve incir yedik.', 'Nar ve üzüm yedik.'], 'Nar ile üzümün arasında virgül olmalıdır: Nar, üzüm ve incir yedik.'],
    ['nokta', 'Ada( )ya topacı sordum( )\nAyraçlara sırayla hangi işaretler gelir?', ['’ ve .', '’ ve ?', ', ve .'], 'Ada kişi adıdır, eki kesmeyle ayrılır. Cümle bir şey bildirir, noktayla biter.'],
    ['mi', 'Cevap: “Evet, dedem uyudu.”\nBu cevabın sorusu hangisidir?', ['Dedem uyudu mu?', 'Dedem uyudumu?', 'Dedem nerede uyudu?'], '“Evet” diye cevap verilen soruda “mu” vardır. “Mu” ayrı yazılır.'],
    ['benzet', 'Hangi benzetme yanlıştır?', ['Yastık taş gibi yumuşak.', 'Limon güneş gibi sarı.', 'Çorba ateş gibi sıcak.'], 'Taş serttir. Yumuşak bir yastık taşa değil, pamuğa benzetilir.'],
    ['cumle', 'İşini çok iyi bilen ve yapan kişiye … denir.\nBoşluğa hangi sözcük gelmelidir?', ['usta', 'konuk', 'komşu'], 'Örneğin çok güzel kilim dokuyan kişi bir ustadır. Konuk, evimize gelen kişidir.'],
  ],
]
