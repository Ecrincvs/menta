/** 2. SINIF TÜRKÇE · 3. ve 4. tema ek soruları (metinler özgündür) */
import { cumle, dinle, dy, esle, hece, isaret, oku, sec, sepet, sira, soruEki, yazim } from './kit'

const T3_CUMLE = `
Kelebekler çiçekten çiçeğe uçuyor.
Bu tohum ne zaman filizlenir?
Ne kadar büyük bir çınar!
Göl kışın buz tuttu.
Karıncalar nerede yaşar?
Dikkat, yangın var!
Fidanları okul bahçesine diktik.
Bu yaprağın rengi neden sarı?`
const T4_CUMLE = `
Kütüphanemiz sabah saat dokuzda açılır.
Bu kitabın yazarı kim?
Ne heyecanlı bir macera!
Selin masal kitabını rafa koydu.
Hangi sayfada kalmıştın?
Aman, sayfa yırtılmasın!
Dedem bana fıkra okudu.
Kitabı neden yarım bıraktın?`

export const TR2B = {
  'tr2-t3-okuma-kavanoz': [
    ...oku('Pijamadan Torba|recycle|Nisa’nın pijaması küçülmüştü. Annesi onu atmak yerine makasını çıkardı. Birlikte kumaşı kestiler. Annesi dikti, Nisa da üstüne bir düğme seçti. Eski pijama güzel bir pazar torbası oldu.', `
      Nisa’nın neyi küçülmüştü?|Pijaması|Ayakkabısı;Montu;Şapkası|Nisa’nın pijaması küçülmüştü.
      Eski pijama neye dönüştü?|Pazar torbasına|Perdeye;Yastığa;Oyuncağa|Pijama güzel bir pazar torbası oldu.
      Nisa torbanın üstüne ne seçti?|Bir düğme|Bir çiçek;Bir kurdele;Bir resim|Nisa üstüne bir düğme seçti.
      Kumaşı kim dikti?|Annesi|Nisa;Terzi;Ninesi|Annesi dikti.
      Pijamadan Torba metni en çok neyi anlatıyor?|Eski eşyayı yeniden kullanmayı|Pazardan alışveriş yapmayı;Erken uyumayı;Düğme toplamayı|Eski kumaş yeni bir işe yaradı.`),
    ...oku('Kuş Lokantası|bird|Atlas’ın balkonunda boş bir süt kutusu vardı. Babasıyla kutuya küçük bir pencere açtılar. İçine buğday koyup ağaca astılar. İlk gün hiç kuş gelmedi. Üçüncü gün iki serçe lokantaya kondu.', `
      Atlas’ın balkonunda ne vardı?|Boş bir süt kutusu|Dolu bir sepet;Eski bir kitap;Kırık bir saksı|Balkonda boş bir süt kutusu vardı.
      Kutunun içine ne koydular?|Buğday|Süt;Toprak;Taş|Kuşlar için buğday koydular.
      Serçeler kaçıncı gün geldi?|Üçüncü gün|İlk gün;İkinci gün;Onuncu gün|Üçüncü gün iki serçe kondu.
      Kutuyu nereye astılar?|Ağaca|Kapıya;Duvara;Arabaya|Kutuyu ağaca astılar.
      Atlas’a kim yardım etti?|Babası|Annesi;Öğretmeni;Ablası|Babasıyla kutuya pencere açtılar.`),
  ],
  'tr2-t3-okuma-kar': [
    ...oku('Sarı Halı|fallenleaf|Sonbahar sabahı parkta yürüyorduk. Yapraklar yere sarı bir halı gibi serilmişti. Bastıkça hışır hışır ses çıkıyordu. Kardeşim en büyük yaprağı aradı. Bulduğu yaprak eli kadar kocamandı.', `
      Yere serilen yapraklar neye benzetilmiş?|Sarı bir halıya|Beyaz bir pamuğa;Mavi bir denize;Yeşil bir çimene|“Sarı bir halı gibi serilmişti.”
      Sarı Halı metninde hangi mevsim anlatılıyor?|Sonbahar|Kış;Yaz;İlkbahar|Olay bir sonbahar sabahı geçiyor.
      Yapraklar basınca nasıl ses çıkarıyordu?|Hışır hışır|Tık tık;Şırıl şırıl;Vız vız|Kuru yapraklar hışır hışır ses çıkarır.
      Kardeşi ne aradı?|En büyük yaprağı|Bir kuş;Kayıp topunu;Bir çiçek|Kardeşi en büyük yaprağı aradı.
      Bulunan yaprak ne kadar büyüktü?|Eli kadar|Ev kadar;Parmak ucu kadar;Ağaç kadar|Yaprak eli kadar kocamandı.`),
    ...oku('Dere Kenarında|water2|İlkbaharda köye gittik. Karlar erimiş, dere coşmuştu. Suyun sesi şarkı gibiydi. Dedem bana kurbağa yavrularını gösterdi. Onlara dokunmadan uzun uzun izledik.', `
      Dere neden coşmuştu?|Karlar eridiği için|Rüzgâr estiği için;Balık çok olduğu için;Köprü yapıldığı için|Eriyen karların suyu dereye karışır.
      Suyun sesi neye benzetilmiş?|Şarkıya|Davula;Rüzgâra;Ağlamaya|“Suyun sesi şarkı gibiydi.”
      Dede neyi gösterdi?|Kurbağa yavrularını|Balıkları;Ördekleri;Kelebekleri|Dedesi kurbağa yavrularını gösterdi.
      Yavruları nasıl izlediler?|Dokunmadan|Kavanoza koyarak;Taş atarak;Suya girerek|Canlıları rahatsız etmeden izleriz.
      Köye hangi mevsimde gittiler?|İlkbaharda|Yazın;Sonbaharda;Kışın|İlkbaharda köye gittiler.`),
  ],
  'tr2-t3-benzetme': sec(`
    Gökyüzü ___ gibi masmaviydi. Hangisi gelir?|deniz|kömür;kar;limon|Mavi gökyüzü denize benzetilir.|cloudsun
    Kardeşim ___ gibi hızlı koştu. Hangisi gelir?|rüzgâr|salyangoz;taş;ağaç|Hızlı koşan rüzgâra benzetilir.|running
    Limon ___ gibi sapsarıydı. Hangisi gelir?|güneş|çimen;gece;kar|Sarı renk güneşe benzetilir.|lemon
    Karıncalar yerde ___ gibi sıralanmıştı. Hangisi gelir?|boncuk|dağ;bulut;deniz|Dizili karıncalar ipteki boncuklara benzer.|ant
    Çimenler ___ gibi yemyeşil serilmişti. Hangisi gelir?|halı|kar;ateş;kömür|Yere serilen çimenler halıya benzetilir.|leaf
    Kaplumbağa ___ gibi sert bir kabukla korunur. Hangisi gelir?|taş|pamuk;su;yün|Sert şeyler taşa benzetilir.|turtle
    Yıldızlar ___ gibi parlıyordu. Hangisi gelir?|elmas|kömür;çamur;tahta|Parlak yıldızlar elmasa benzetilir.|glowstar
    Nehir ___ gibi kıvrılıyordu. Hangisi gelir?|yılan|kutu;top;masa|Kıvrılan nehir yılana benzetilir.|water2`),
  'tr2-t3-mi-mi': [...sec(`
    Gölde balık var ___? Boşluğa hangisi gelir?|mı|mi;mu;mü|“Gölde balık var mı?”|fish
    Bu çiçek kokuyor ___? Boşluğa hangisi gelir?|mu|mı;mi;mü|“Bu çiçek kokuyor mu?”|flower
    Gün doğdu ___? Boşluğa hangisi gelir?|mu|mı;mi;mü|“Gün doğdu mu?”|sunrise
    Yaprağın üstü tüylü ___? Boşluğa hangisi gelir?|mü|mı;mi;mu|“Yaprağın üstü tüylü mü?”|leaf`), ...soruEki(`
    Kediye su verdin mi?
    Bu elma tatlı mı?
    Köprü uzun mu?
    Göl derin mi?`)],
  'tr2-t3-atik-sepet': sepet('Atıkları doğru kutuya at.', 'Atıkları ayırırsak geri dönüştürülür.', `
    Cam|glass|#22c55e|Meyve suyu şişesi;Turşu kavanozu;Cam sürahi;Bal kavanozu
    Kâğıt|newspaper|#3b82f6|Eski dergi;Yumurta kolisi;Zarf;Kullanılmış resim kâğıdı
    Plastik|bottle|#f59e0b|Şampuan kutusu;Ayran kabı;Deterjan şişesi;Plastik kova`),
  'tr2-t3-afet': esle('Durumu alınacak önlemle eşleştir.', 'Önlem alırsak zararı azaltırız.', `
    Yıldırım|Ağaç altında durma
    Buzlu yol|Yavaş ve dikkatli yürü
    Çok sıcak hava|Gölgede dur, su iç
    Deprem anı|Çök, kapan, tutun
    Toz fırtınası|Pencereleri kapat
    Yoğun kar|Kalın giyin, evde kal
    Yangın kokusu|Büyüğüne haber ver
    Taşan dere|Yüksek yere çık`),
  'tr2-t3-sirala': sira(`
    Nisa’nın torbasını sırala.|Pijama küçüldü > Kumaşı kestiler > Annesi dikti > Pazar torbası oldu|Eski kumaş işe yaradı.|recycle
    Kuş lokantasını sırala.|Kutuya pencere açtılar > İçine buğday koydular > Ağaca astılar > Serçeler geldi|Sabırla beklediler, kuşlar geldi.|bird
    Fidan dikmeyi sırala.|Çukur kaz > Fidanı çukura koy > Toprakla kapat > Fidanı sula|Dikilen fidana can suyu verilir.|seedling
    Tohumun büyümesini sırala.|Tohum ekildi > Filiz çıktı > Yapraklar açıldı > Çiçek açtı|Bitkiler adım adım büyür.|sunflower
    Yağmurun gelişini sırala.|Bulutlar toplandı > Gök gürledi > Yağmur yağdı > Gökkuşağı çıktı|Yağmurdan sonra gökkuşağı görülebilir.|rainbow
    Kelebeğin büyümesini sırala.|Yumurta > Tırtıl > Koza > Kelebek|Tırtıl kozada kelebeğe dönüşür.|butterfly
    Çiçek sulamayı sırala.|Toprağa dokun > Kuruysa su doldur > Çiçeği sula > Kovayı yerine koy|Önce suya gerek var mı bakarız.|tulip
    Pikniği sırala.|Sepeti hazırladık > Ormana gittik > Yemeğimizi yedik > Çöplerimizi topladık|Doğayı temiz bırakırız.|basket
    Mevsimleri kıştan başlayarak sırala.|Kış > İlkbahar > Yaz > Sonbahar|Kıştan sonra ilkbahar gelir.|snowflake
    Limonata yapmayı sırala.|Limonları yıka > Büyüğünle limonları sık > Su ve bal ekle > Bardağa koy|Bıçak işini büyüğümüz yapar.|lemon
    Kompost yapmayı sırala.|Meyve kabuklarını biriktir > Bahçedeki kutuya koy > Üstünü toprakla ört > Gübre olmasını bekle|Kabuklar toprağa besin olur.|plantpot`),
  'tr2-t3-cumle': cumle(`
    Kuşlar sonbaharda sıcak ülkelere göçer.
    Nisa eski pijamasını değerlendirdi.
    Serçeler buğday tanelerini yedi.
    Yağmurdan sonra gökkuşağı çıktı.
    Bahçeye üç fidan diktik.
    Arılar çiçeklerden bal yapar.
    Karıncalar kışa hazırlanır.
    Dere köyün içinden akıyor.
    Matarama soğuk su doldurdum.`),
  'tr2-t3-dogru-yanlis': dy(`
    +Dişlerimizi fırçalarken musluğu kapatırız.|Böylece su boşa akmaz.
    -Piknikten sonra çöpleri ormanda bırakırız.|Çöplerimizi toplayıp çöp kutusuna atarız.
    +“Bal gibi tatlı” bir benzetmedir.|Tatlılık bala benzetilmiş.
    -Kavanoz kâğıt kutusuna atılır.|Kavanoz camdır, cam kutusuna atılır.
    +Yıldırım varken ağaç altında durmayız.|Ağaç altı yıldırımda tehlikelidir.
    -Kışın ağaçlar meyveyle dolar taşar.|Çoğu ağaç kışın yapraksızdır.
    +Kullanmadığımız ışığı söndürürüz.|Böylece enerji tasarrufu yaparız.`, 'tree'),
  'tr2-t3-hangi-isaret': isaret(T3_CUMLE),
  'tr2-t3-dogru-yazim': yazim(T3_CUMLE),
  'tr2-t3-mi-ayri': soruEki(`
    Dere buz tuttu mu?
    Fidan büyüdü mü?
    Rüzgâr esiyor mu?`),
  'tr2-t3-dinle-agac': [
    ...dinle('Göçmen Leylek|bird|Köyün en yüksek direğinde bir leylek yuvası var. Leylekler her ilkbahar geri gelir. Yazın yavrularını büyütürler. Havalar soğuyunca sıcak ülkelere uçarlar. Köylüler yuvayı kışın da korur.', `
      Leylek yuvası nerede?|Yüksek bir direkte|Bir mağarada;Gölün içinde;Evin salonunda|Yuva köyün en yüksek direğindedir.
      Leylekler köye ne zaman döner?|İlkbaharda|Kışın;Sonbaharda;Gece|Her ilkbahar geri gelirler.
      Leylekler hangi mevsimde yavrularını büyütür?|Yazın|Kışın;Sonbaharda;Karlı günlerde|Yazın yavrularını büyütürler.
      Leylekler neden sıcak ülkelere uçar?|Havalar soğuduğu için|Yuva küçük olduğu için;Köylüler istediği için;Acele ettikleri için|Soğuk havada göç ederler.
      Köylüler kışın ne yapar?|Yuvayı korur|Yuvayı bozar;Leylek arar;Direği keser|Köylüler yuvayı kışın da korur.`),
    ...dinle('Sessiz Şelale|wave|Sınıfça şelaleye gittik. Su yukarıdan köpürerek dökülüyordu. Öğretmenimiz çöplerimizi torbada toplamamızı istedi. Dönüşte yerde tek bir kâğıt bile kalmadı. Bir sincap bizi ağaçtan izledi.', `
      Sınıf nereye gitti?|Şelaleye|Müzeye;Pazara;Stadyuma|Sınıfça şelaleye gittiler.
      Öğretmen ne istedi?|Çöplerin toplanmasını|Suya girilmesini;Bağırılmasını;Dal kırılmasını|Çöpler torbada toplandı.
      Çocukları ağaçtan kim izledi?|Bir sincap|Bir baykuş;Bir kedi;Bir maymun|Bir sincap onları ağaçtan izledi.
      Şelale gezisi metni bize ne söylüyor?|Gezdiğimiz yeri temiz bırakmalıyız|Şelaleler tehlikesizdir;Sincaplar konuşur;Kâğıt toplamak zordur|Dönüşte yerde hiç çöp kalmadı.`),
  ],
  'tr2-t3-konusma-amaci': sec(`
    Arkadaşının başarısını kutlamak istiyorsun. Ne dersin?|Tebrik ederim, çok çalıştın!|Geçmiş olsun.;Kapıyı kapat.;Saat kaç?|Kutlarken güzel söz söyleriz.|trophy
    Yolu bilmiyorsun. Bir polise ne dersin?|Kütüphaneye nasıl gidebilirim?|Tebrik ederim!;İyi uykular.;Top oynayalım mı?|Bilgi almak için soru sorarız.|policeofficer
    Hasta arkadaşına telefon ettin. Ne dersin?|Geçmiş olsun, nasılsın?|Doğum günün kutlu olsun!;Yarışı kazandın mı?;Dur, yaklaşma!|Hastaya iyi dileklerimizi söyleriz.|bandage
    Kardeşini musluğu kapatmaya ikna edeceksin. Hangisi uygun?|Suyu kapatalım, boşa akmasın.|Su çok ıslak.;Musluk parlak.;Sen küçüksün.|İkna ederken nedenini söyleriz.|droplet
    Sınıfa kedini tanıtacaksın. Nasıl başlarsın?|Size kedim Boncuk’u anlatacağım.|İyi geceler.;Kedini bana ver.;Neden geldiniz?|Tanıtırken konuyu baştan söyleriz.|cat
    Arkadaşını tehlikeye karşı uyaracaksın. Ne dersin?|Dikkat, araba geliyor!|Ne güzel bir gün.;Bugün ne yedin?;Arabaları severim.|Uyarı kısa ve net olur.|car
    Komşuna teşekkür edeceksin. Ne dersin?|Çorba için çok teşekkür ederiz.|Çorba tuzluydu.;Tabağı neden verdin?;Kapımız yeşil.|Neye teşekkür ettiğimizi söyleriz.|bowl
    Herkesi güldürmek istiyorsun. Ne anlatırsın?|Komik bir fıkra|Alışveriş listesi;Ders programı;Sınıf kuralları|Fıkra insanları güldürür.|grin
    Yeni gelen arkadaşınla tanışacaksın. Ne dersin?|Merhaba, benim adım Can.|Hoşça kal.;Sıra benim!;Bunu nereden aldın?|Tanışırken adımızı söyleriz.|wave2`),
  'tr2-t3-konusma-duzelt': sec(`
    Nil “Kışın denizde yüzer, yazın kar topu oynarız.” dedi. Nasıl düzeltmeli?|Yazın yüzer, kışın kar topu oynarız.|Kışın yüzer, kışın uyuruz.;Yazın kar yağar.;Kışın yaz gelir.|Mevsimler yer değiştirmiş.|snowflake
    Ozan “Dün sinemaya gideriz.” dedi. Nasıl düzeltmeli?|Dün sinemaya gittik.|Dün sinemaya gideceğiz.;Yarın sinemaya gittik.;Dün sinemaya gidelim.|“Dün” geçmişi anlatır.|theater
    Ada “İneklerden yumurta alırız.” dedi. Nasıl düzeltmeli?|Tavuklardan yumurta alırız.|İneklerden bal alırız.;Arılardan yumurta alırız.;Koyunlardan yumurta alırız.|Yumurtayı tavuk verir.|egg
    Efe “Yarın okula geldim.” dedi. Nasıl düzeltmeli?|Yarın okula geleceğim.|Yarın okula gelmiştim.;Dün okula geleceğim.;Yarın okula geldi.|“Yarın” geleceği anlatır.|school
    Lale “Gece güneş, gündüz ay parlar.” dedi. Nasıl düzeltmeli?|Gündüz güneş, gece ay parlar.|Gece güneş batar, ay söner.;Gündüz yıldızlar parlar.;Gece güneş doğar.|Güneş gündüz görünür.|sun
    Hatanı arkadaşın fark edip söyledi. Ne yaparsın?|Teşekkür edip düzeltirim|Ona küserim;Duymamış olurum;Konuşmayı bırakırım|Hatamızı söyleyen bize yardım eder.|friends
    Deniz “Ben üç kitap okudu.” dedi. Nasıl düzeltmeli?|Ben üç kitap okudum.|Ben üç kitap okudun.;Ben üç kitap okudular.;O üç kitap okudum.|“Ben” ile “okudum” deriz.|books
    Kaan “Arılar süt yapar.” dedi. Nasıl düzeltmeli?|Arılar bal yapar.|Arılar yumurta yapar.;Kuşlar süt yapar.;Arılar peynir yapar.|Arılar bal yapar.|bee
    Sözün yanlış anlaşıldı. Ne dersin?|Şunu demek istedim: ...|Sana ne!;Hiç konuşma.;Boş ver.|Anlatmak istediğimizi yeniden söyleriz.|speaker`),
  'tr2-t3-gorselle-destek': sec(`
    “Orman yangınları” konulu yazına hangi resim uygun?|İtfaiye aracı|Doğum günü pastası;Futbol topu;Diş fırçası|Yangını itfaiye söndürür.|firetruck
    “Sonbahar” yazına hangi resmi koyarsın?|Sarı yapraklar|Kardan adam;Deniz şemsiyesi;Kiraz çiçeği|Sonbaharda yapraklar sararır.|fallenleaf
    “Arılar” yazına hangi resim uygun?|Petek ve bal|Buzdağı;Tren;Gitar|Arılar petekte bal yapar.|honey
    “Diş sağlığı” yazına hangi resim uygun?|Diş fırçası|Uçurtma;Çadır;Çekiç|Dişlerimizi fırçayla temizleriz.|toothbrush
    “Yağmur nasıl oluşur?” yazına hangi resim uygun?|Bulutlar ve damlalar|Kitap rafı;Bisiklet;Ayakkabı|Yağmur bulutlardan yağar.|rain
    “Trafik kuralları” yazına hangi resim uygun?|Trafik lambası|Balina;Kelebek;Davul|Trafik lambası yolu düzenler.|trafficlight
    Yazına eklediğin resmin altına ne yazabilirsin?|Resmi anlatan kısa bir söz|Yarınki yemeği;Telefon numaranı;Alışveriş listesini|Kısa açıklama resmi anlatır.|memo
    “Kedim Pamuk” yazına uymayan resim hangisi?|Uzay roketi|Kedi maması;Yün yumağı;Uyuyan kedi|Roketin kediyle ilgisi yoktur.|cat
    “Bir tohumun büyümesi” yazına kaç resim koymak daha iyi olur?|Her aşama için bir resim|Hiç;Konuyla ilgisiz bir resim;Yalnızca araba resmi|Aşamaları göstermek anlatımı kolaylaştırır.|seedling`),
  'tr2-t3-acik-ileti': sec(`
    Annene not bırakacaksın. Hangi not daha açık?|Anne, Ece’nin evindeyim. Saat beşte dönerim.|Gittim.;Anne, oradayım.;Belki gelirim.|Nerede olduğumuzu ve ne zaman döneceğimizi yazarız.|memo
    Hangi ilan daha anlaşılır?|Kırmızı şapkam bahçede kayboldu. Bulan 2-A’ya getirsin.|Şapkam yok.;Bir şey kayboldu.;Kırmızı.|Neyin, nerede kaybolduğu yazmalı.|notebook
    Arkadaşını oyuna çağıran hangi ileti açık?|Yarın saat üçte parkta top oynayalım mı?|Gel.;Oyun var.;Bir gün buluşalım.|Gün, saat ve yer belli olmalı.|ball
    İletide hangisi eksik? “Doğum günüme gel! Saat ikide başlıyor.”|Hangi gün olduğu|Saatin kaç olduğu;Ne kutlandığı;Davet sözü|Davet eden gün ve yer de yazar.|cake
    Bir iletiyi yazdın. Göndermeden önce ne yaparsın?|Okuyup kontrol ederim|Hemen silerim;Gözümü kapatırım;Resmini boyarım|Kontrol edince hatamızı görürüz.|laptop
    Dedene teşekkür iletisinde hangisi daha açık?|Dedeciğim, gönderdiğin kitap çok güzel. Teşekkür ederim.|Tamam.;Aldım.;Güzel işte.|Neye teşekkür ettiğimizi yazarız.|book
    Kurallar panosuna hangi cümle daha uygun?|Çöpünü kutuya at.|Çöp.;Bir şeyler yapın.;Kutu var.|Kural kısa ve açık yazılır.|wastebasket
    “O onu oraya koydu.” iletisi neden anlaşılmıyor?|Kim, neyi, nereye belli değil|Çok uzun;Büyük harfle başlamış;Noktası var|Kişi, eşya ve yer adı yazılmalı.|thinking
    “O onu oraya koydu.” iletisini hangisi anlaşılır yapar?|Ela topu dolaba koydu.|O onu koydu.;Oraya koydu.;Onu o oraya koydu.|Ad kullanınca ileti anlaşılır.|ball
    Hangi ileti sorusunu açıkça soruyor?|Matematik ödevi hangi sayfada?|Ne var?;Orası mı?;Şey nerede?|Neyi sorduğumuzu açıkça yazarız.|numbers`),

  'tr2-t4-okuma-odunc': [
    ...oku('Yağmurlu Günün Kitabı|umbrella|Dışarıda yağmur yağıyordu. Sude bahçeye çıkamadığı için sıkılmıştı. Ablası ona deniz fenerini anlatan bir kitap verdi. Sude pencerenin yanına oturup okumaya başladı. Akşam olduğunda yağmurun dindiğini bile fark etmemişti.', `
      Sude neden sıkılmıştı?|Bahçeye çıkamadığı için|Kitabı bittiği için;Ablası gittiği için;Uykusu geldiği için|Yağmur yüzünden bahçeye çıkamamıştı.
      Sude’ye kitabı kim verdi?|Ablası|Annesi;Arkadaşı;Öğretmeni|Kitabı ablası verdi.
      Yağmurlu günün kitabı neyi anlatıyordu?|Deniz fenerini|Dinozorları;Arabaları;Çiçekleri|Kitap deniz fenerini anlatıyordu.
      Sude nerede okudu?|Pencerenin yanında|Bahçede;Yatağın altında;Mutfakta|Pencerenin yanına oturdu.
      Sude yağmurun dindiğini neden fark etmedi?|Kitaba daldığı için|Uyuduğu için;Dışarı çıktığı için;Perde kapalı olduğu için|Kitabı çok ilgiyle okuyordu.`),
    ...oku('Gezici Kütüphane|bus|Köye her ay renkli bir otobüs gelir. Otobüsün içi kitap doludur. Halil bu ay bir masal, bir de bilmece kitabı seçti. Şoför amca kitapların adını listeye yazdı. Otobüs giderken çocuklar el salladı.', `
      Köye ne gelir?|Kitap dolu bir otobüs|Oyuncak dolu bir tren;Meyve kamyonu;İtfaiye aracı|Otobüsün içi kitap doludur.
      Otobüs köye ne kadar zamanda bir gelir?|Her ay|Her gün;Her yıl;Her saat|Otobüs her ay gelir.
      Halil bu ay kaç kitap seçti?|İki|Bir;Üç;Beş|Bir masal, bir bilmece kitabı seçti.
      Şoför amca listeye ne yazdı?|Kitapların adını|Çocukların yaşını;Köyün adını;Yemekleri|Kitapların adını listeye yazdı.
      Otobüs giderken çocuklar ne yaptı?|El salladı|Ağladı;Koştu;Uyudu|Çocuklar el salladı.`),
  ],
  'tr2-t4-okuma-berk': [
    ...oku('Sözcük Yarışı|abc|Aylin ile babası yolda bir oyun oynar. Biri bir sözcük söyler, öteki o sözcüğün son harfiyle başlayan yeni bir sözcük bulur. Aylin “masal” dedi. Babası “limon” diye cevap verdi. Yol nasıl bitti, anlamadılar.', `
      Aylin oyunu kiminle oynar?|Babasıyla|Annesiyle;Kardeşiyle;Dedesiyle|Oyunu babasıyla oynar.
      Aylin hangi sözcüğü söyledi?|masal|limon;kitap;nane|Aylin “masal” dedi.
      Babası neden “limon” dedi?|masal, l harfiyle bittiği için|Limonu sevdiği için;Acıktığı için;Limon gördüğü için|Yeni sözcük son harfle başlamalıydı.
      “limon” sözcüğünden sonra hangisi söylenebilir?|nar|elma;masa;kuş|limon, n ile biter; nar n ile başlar.
      Bu oyun Aylin’e ne kazandırır?|Yeni sözcükler|Yeni ayakkabı;Uzun saç;Çok uyku|Oyun oynarken sözcük öğrenir.`),
    ...oku('Sözlükteki Sürpriz|openbook|Mira kitabında “pusula” sözcüğünü gördü. Anlamını bilmiyordu. Önce cümleden tahmin etti, sonra sözlüğe baktı. Pusula, yön gösteren aletti. Mira tahmininin doğru çıkmasına çok sevindi.', `
      Mira hangi sözcüğün anlamını bilmiyordu?|pusula|sözlük;kitap;cümle|“Pusula” sözcüğünü bilmiyordu.
      Pusula ne işe yarar?|Yön gösterir|Zaman ölçer;Işık verir;Yazı yazar|Pusula yön gösteren alettir.
      Mira sözlüğe bakmadan önce ne yaptı?|Anlamını tahmin etti|Kitabı kapattı;Annesine sordu;Uyudu|Önce cümleden tahmin etti.
      Mira neye sevindi?|Tahmininin doğru çıkmasına|Kitabın bitmesine;Sözlüğün ağır olmasına;Yağmurun yağmasına|Tahmini doğru çıktı.
      Bilmediğimiz bir sözcükle karşılaşınca ne yaparız?|Tahmin eder, sözlüğe bakarız|Sayfayı yırtarız;Kitabı bırakırız;Sözcüğü sileriz|Mira da böyle yaptı.`),
  ],
  'tr2-t4-kisaltma': sec(`
    Türkiye Büyük Millet Meclisi nasıl kısaltılır?|TBMM|Tbmm;tbmm;TBM|Dört sözcüğün ilk harfleri: TBMM.|classical
    Kuzey Kıbrıs Türk Cumhuriyeti nasıl kısaltılır?|KKTC|Kktc;kktc;KTC|Dört sözcüğün ilk harfleri: KKTC.|map
    Kuzey yönü nasıl kısaltılır?|K|k;Ku;KZ|Yön adları ilk harfiyle kısaltılır: K.|compass
    Batı yönü nasıl kısaltılır?|B|b;Bt;BA|Batı: B.|compass
    Doğu yönü nasıl kısaltılır?|D|d;Dğ;DO|Doğu: D.|compass
    “TBMM” kısaltmasında kaç sözcük kısaltılmıştır?|4|2;3;5|Türkiye, Büyük, Millet, Meclisi: 4 sözcük.|numbers
    “TDK” hangi kurumun kısaltmasıdır?|Türk Dil Kurumu|Türk Deniz Kulübü;Tarih Ders Kitabı;Türk Doğa Koruma|TDK: Türk Dil Kurumu.|openbook
    “MEB” kısaltmasındaki “E” neyi anlatır?|Eğitim|Ev;Ekmek;Erken|Millî Eğitim Bakanlığı: MEB.|school
    Neden kısaltma kullanırız?|Uzun adları kısa yazmak için|Yazıyı süslemek için;Soru sormak için;Satırı bölmek için|Kısaltma yazmayı kolaylaştırır.|pencil`),
  'tr2-t4-neden-sonuc': sec(`
    “Kitabı ıslandığı için sayfaları kabardı.” Neden hangisi?|Kitabın ıslanması|Sayfaların kabarması;Kitabın okunması;Kitabın alınması|Islanmak neden, kabarmak sonuçtur.|droplet
    “Çok güldüğü için karnı ağrıdı.” Sonuç hangisi?|Karnının ağrıması|Çok gülmesi;Fıkra dinlemesi;Uyuması|Gülmek neden, karın ağrısı sonuçtur.|grin
    “Gözlüğünü unuttuğu için yazıyı okuyamadı.” Neden hangisi?|Gözlüğünü unutması|Yazıyı okuyamaması;Yazının uzun olması;Kitap alması|Gözlüğü unutmak nedendir.|glasses
    “Kitap çok heyecanlıydı, bu yüzden hemen bitirdi.” Sonuç hangisi?|Kitabı hemen bitirmesi|Kitabın heyecanlı olması;Kitabı alması;Kitabı kaybetmesi|Heyecanlı olması neden, bitirmesi sonuçtur.|book
    “Kütüphane kapalıydı, çünkü günlerden pazardı.” Neden hangisi?|Günün pazar olması|Kütüphanenin kapalı olması;Kitapların çok olması;Kapının büyük olması|“Çünkü” nedeni haber verir.|calendar
    “Elleri kirli olduğu için kitaba dokunmadı.” Sonuç hangisi?|Kitaba dokunmaması|Ellerinin kirli olması;Kitabın kirli olması;Kitabın kaybolması|Kirli eller neden, dokunmamak sonuçtur.|hand
    “Pil bittiği için el feneri söndü.” Neden hangisi?|Pilin bitmesi|Fenerin sönmesi;Fenerin yanması;Gecenin bitmesi|Pilin bitmesi nedendir.|battery
    “Kitabı geç getirdiği için özür diledi.” Sonuç hangisi?|Özür dilemesi|Kitabı geç getirmesi;Kitabı okuması;Kitabı seçmesi|Geç getirmek neden, özür dilemek sonuçtur.|books
    “Mum rüzgârdan söndü.” Neden hangisi?|Rüzgâr|Mum;Karanlık;Işık|Rüzgâr mumu söndürdü.|candle
    “Kar yağdığı için yollar kapandı.” Sonuç hangisi?|Yolların kapanması|Karın yağması;Havanın soğuması;Arabaların temizlenmesi|Kar neden, kapanan yollar sonuçtur.|snowflake`),
  'tr2-t4-hata-bul': sec(`
    “bugün hava çok güzel.” Hata nedir?|Büyük harfle başlamamış|Hata yok;Sonunda nokta yok;Virgül eksik|Cümle büyük harfle başlar: Bugün hava çok güzel.|sun
    “Kediler süt içermi?” Hata nedir?|“mi” ayrı yazılmalı|Hata yok;Sonuna nokta gerekir;Büyük harfle başlamamış|Soru eki ayrı yazılır: içer mi?|cat
    “Kitabı masaya koydum” Hata nedir?|Sonunda nokta yok|Hata yok;Büyük harfle başlamamış;Virgül eksik|Bildiren cümle noktayla biter.|book
    “Selin çok güzel okuyor.” Hata nedir?|Hata yok|Kişi adı küçük yazılmış;Sonunda nokta yok;Soru işareti gerekir|Bu cümle doğru yazılmış.|thumbsup
    “Dün zeynep bize geldi.” Hata nedir?|Kişi adı küçük yazılmış|Hata yok;Sonunda nokta yok;Soru işareti gerekir|Kişi adları büyük harfle başlar: Zeynep.|girl
    “Elma armut ve muz aldık.” Hata nedir?|Virgül eksik|Hata yok;Sonunda nokta yok;Büyük harfle başlamamış|Sıralanan sözcükler arasına virgül konur: Elma, armut ve muz.|apple
    “Ankaraya trenle gittik.” Hata nedir?|Kesme işareti eksik|Hata yok;Sonunda nokta yok;Büyük harfle başlamamış|Özel ada gelen ek kesmeyle ayrılır: Ankara’ya.|train
    “Yaşasın, tatil geldi?” Hata nedir?|Sonuna ünlem gerekir|Hata yok;Büyük harfle başlamamış;Kişi adı küçük yazılmış|Sevinç bildiren cümle ünlemle biter.|party
    “Adın ne!” Hata nedir?|Sonuna soru işareti gerekir|Hata yok;Virgül eksik;Büyük harfle başlamamış|Soru cümlesi soru işaretiyle biter.|thinking
    “Köpeğimiz karabaş çok akıllı.” Hata nedir?|Hayvan adı küçük yazılmış|Hata yok;Sonunda nokta yok;Soru işareti gerekir|Hayvanlara verilen adlar büyük harfle başlar: Karabaş.|dog`),
  'tr2-t4-kutuphane': sepet('Davranışları sepetlere ayır.', 'Kütüphanede sessiz ve özenli oluruz.', `
    Kütüphanede yapılır|thumbsup|#22c55e|Fısıldayarak konuşmak;Kitabı yerine koymak;Sayfaları yavaş çevirmek;Sırada beklemek;Yavaş yürümek;Temiz elle dokunmak
    Kütüphanede yapılmaz|thumbsdown|#ef4444|Koşmak;Sayfa yırtmak;Kitaba resim çizmek;Top oynamak;Bağırmak;Sayfanın ucunu kıvırmak`),
  'tr2-t4-kelime-toplama': hece(`
    say-fa
    ka-pak
    öy-kü
    fık-ra
    bil-me-ce
    te-ker-le-me
    baş-lık
    söz-lük`),
  'tr2-t4-sirala': sira(`
    Gezici kütüphane gününü sırala.|Otobüs köye geldi > Halil kitap seçti > Şoför listeye yazdı > Çocuklar el salladı|Önce seçti, sonra kaydettirdi.|bus
    Sözlükten sözcük bulmayı sırala.|Sözcüğün ilk harfine bak > O harfin sayfasını aç > Sözcüğü bul > Anlamını oku|Sözlük alfabe sırasıyla dizilir.|openbook
    Kitap okuma adımlarını sırala.|Kapağa bak > Konuyu tahmin et > Kitabı oku > Arkadaşına anlat|Okuduğumuzu anlatmak öğrenmeyi güçlendirir.|book
    Kitap ayracı yapmayı sırala.|Kartonu kes > Üstüne resim çiz > Resmi boya > Kitabın arasına koy|Ayraç kaldığımız yeri gösterir.|crayon
    Mira’nın sözcük avını sırala.|Pusula sözcüğünü gördü > Anlamını tahmin etti > Sözlüğe baktı > Tahmini doğru çıktı|Önce tahmin, sonra kontrol.|compass
    Yırtılan sayfayı onarmayı sırala.|Yırtığı fark et > Görevliye söyle > Birlikte bantla > Kitabı rafa koy|Kitaba zarar gelirse haber veririz.|books
    Bir hikâyeyi anlatmayı sırala.|Kahramanı tanıt > Olayı anlat > Sonunu söyle > Soruları cevapla|Hikâye baştan sona anlatılır.|theater
    Sude’nin gününü sırala.|Yağmur yağdı > Sude sıkıldı > Ablası kitap verdi > Akşama kadar okudu|Kitap, sıkıntıyı geçirdi.|umbrella
    Kütüphaneye üye olmayı sırala.|Ailenle kütüphaneye git > Üyelik iste > Kartını al > İlk kitabını seç|Üyelik kartıyla kitap ödünç alırız.|key
    Şiir okuma gününü sırala.|Şiirini seç > Evde çalış > Sınıfta oku > Alkışları dinle|Hazırlanan daha rahat okur.|memo
    Okuma köşesi kurmayı sırala.|Sessiz bir köşe seç > Minder koy > Kitapları diz > Oturup oku|Rahat bir köşe okumayı sevdirir.|bulb
    Okuduğun kitabı tanıtmayı sırala.|Kitabın adını söyle > Yazarını söyle > Konusunu kısaca anlat > Arkadaşlarına öner|Tanıtırken kitabın sonunu söylemeyiz.|book`),
  'tr2-t4-cumle': cumle(`
    Halil otobüsten masal kitabı seçti.
    Sude pencerenin yanında kitap okudu.
    Sözlükte sözcüklerin anlamını buluruz.
    Mira sözlükten pusulayı öğrendi.
    Kitabın sayfalarını yavaşça çeviririz.
    Aylin yeni sözcükler buluyor.
    Yazar kitabını çocuklar için yazdı.
    Kitap ayracı kaldığım yeri gösterir.
    Ablam bana bilmece sordu.
    Ödünç kitabı zamanında getirdim.`),
  'tr2-t4-dogru-yanlis': dy(`
    +Kitabın sayfalarını temiz ellerle çeviririm.|Kirli eller sayfaları lekeler.
    -Kaldığım yeri bulmak için sayfayı kıvırırım.|Kitap ayracı kullanırız.
    +Okurken sözcüklerin hiçbirini atlamam.|Sözcük atlarsak anlam bozulur.
    -Bilmediğim sözcüğü görünce okumayı bırakırım.|Anlamını tahmin eder, sözlüğe bakarım.
    +Otobüste okurken midem bulanırsa ara veririm.|Rahatsız olunca dinlenmek gerekir.
    -Soru cümlesini nokta varmış gibi okurum.|Soru cümlesini soran bir sesle okuruz.
    +Okuduğum kitabı arkadaşıma anlatabilirim.|Anlatmak, okuduğumuzu hatırlamamızı sağlar.`, 'openbook'),
  'tr2-t4-hangi-isaret': isaret(T4_CUMLE),
  'tr2-t4-dogru-yazim': yazim(T4_CUMLE),
  'tr2-t4-mi-ayri': soruEki(`
    Bu şiiri sen yazdın mı?
    Kapağı renkli mi?
    Kitabın yeni mi?
    Sayfa yırtıldı mı?
    Kütüphane bugün açık mı?
    Yazarı tanıyor musun?
    Sonunu tahmin ettin mi?
    Fıkra komik mi?
    Masal kısa mı?
    Kahraman güçlü mü?`),
  'tr2-t4-dinle-gercek': [
    ...dinle('Uçan Halı|cloud|Kuzey salondaki halıya oturdu. Halı birden havalandı ve bulutların arasından geçti. Kuzey bir martıyla selamlaştı. Sonra annesinin sesi geldi: “Kuzey, yemek hazır!” Kuzey gülerek mutfağa koştu.', `
      Uçan Halı metninde hangi olay hayal ürünüdür?|Halının havalanması|Annenin seslenmesi;Kuzey’in halıya oturması;Yemeğin hazır olması|Halılar gerçekte uçmaz.
      Uçan Halı metninde hangi olay gerçekte olabilir?|Annenin yemeğe çağırması|Halının uçması;Martının selam vermesi;Bulutlarda oturmak|Anneler çocuklarını yemeğe çağırır.
      Kuzey gerçekte neredeydi?|Salonda|Bulutlarda;Denizde;Ormanda|Kuzey salondaki halının üstündeydi.
      Kuzey hayalinde kiminle selamlaştı?|Bir martıyla|Bir balıkla;Bir pilotla;Annesiyle|Bir martıyla selamlaştı.
      Hayal kurmak hangisine benzer?|Zihnimizde bir hikâye canlandırmaya|Yemek yemeye;Merdiven çıkmaya;Diş fırçalamaya|Hayali zihnimizde canlandırırız.`),
    ...dinle('Konuşan Çınar|tree2|Parktaki yaşlı çınar Ilgaz’a “Bana sarılır mısın?” dedi. Ilgaz ağaca sarıldı. Sonra bir sincap çantasından gözlüğünü çıkardı ve gazete okudu. Ilgaz defterini kapattı. Yazdığı masal bitmişti.', `
      Konuşan Çınar metninde ağacın konuşması gerçek mi?|Hayır, Ilgaz’ın masalında geçiyor|Evet, ağaçlar konuşur;Evet, sincap duydu;Hayır, ağaç uyuyordu|Bunları Ilgaz masalında yazmış.
      Konuşan Çınar metninde hangisi gerçekte olabilir?|Ilgaz’ın masal yazması|Sincabın gazete okuması;Ağacın konuşması;Sincabın gözlük takması|Çocuklar masal yazabilir.
      Gözlüğünü çıkarıp gazete okuyan kimdi?|Sincap|Ilgaz;Çınar;Dede|Masalda sincap gazete okudu.
      Masallarda neden hayvanlar konuşabilir?|Hayal ürünü oldukları için|Hayvanlar okula gittiği için;Gerçek oldukları için;Kısa oldukları için|Masallar hayal gücüyle yazılır.
      Çınarla ilgili hangi bilgi gerçektir?|Çınar bir ağaçtır|Çınar konuşur;Çınar yürür;Çınar gözlük takar|Çınar gerçekte bir ağaç türüdür.`),
  ],
  'tr2-t4-dinleme-ortami': sec(`
    Sınıfta dinleme yapılacak. Masanın üstü nasıl olmalı?|Düzenli ve sade|Oyuncak dolu;Yiyecek dolu;Kâğıtlar saçılmış|Gereksiz eşya dikkatimizi dağıtır.|notebook
    Arkada oturuyorsun ve sesi duyamıyorsun. Ne yaparsın?|Öne geçmek için izin isterim|Uyurum;Yüksek sesle konuşurum;Hiç söylemem|Duyabileceğimiz bir yer seçeriz.|ear
    Dinlerken rahat olmak için nasıl oturursun?|Dik ve rahat|Baş aşağı;Sandalyede sallanarak;Masanın üstünde|Rahat ve dik oturunca iyi dinleriz.|seat
    Dinleme başlamadan önce hangisini yanına alırsın?|Not için kalem kâğıt|Top;Uçurtma;Tabak|Önemli yerleri not alabiliriz.|pencil
    Evde masal dinliyorsun. Çamaşır makinesi çok ses çıkarıyor. Ne yaparsın?|Kapıyı kapatırım|Sesi duymazdan gelip uyurum;Makineye vururum;Masalı bırakırım|Kapı kapanınca gürültü azalır.|house
    Kulaklığın sesi çok yüksek. Ne yaparsın?|Sesini kısarım|Daha da açarım;Kulaklığı atarım;Bağırırım|Yüksek ses kulağa zarar verir.|headphone
    Hangi ortam dinlemeye uygun değildir?|Kalabalık ve gürültülü oyun alanı|Sessiz sınıf;Sakin oda;Kütüphane|Gürültüde sesi iyi duyamayız.|friends
    Dinlerken yanında telefon çalıyor. Ne yapılmalıydı?|Önceden sessize alınmalıydı|Sesi açılmalıydı;Herkes kalkmalıydı;Dinleme bitmeliydi|Dikkat dağıtanları önceden kapatırız.|phone
    Sınıf çok sıcak, herkes bunalmış. Dinlemeden önce ne yapılır?|Sınıf havalandırılır|Perde yıkanır;Işık yakılır;Kapı kilitlenir|Temiz hava dikkatimizi artırır.|thermometer`),
  'tr2-t4-dinleme-hatalari': sec(`
    Nil dinlerken kalemiyle oynadı ve sonunu kaçırdı. Ne yapmalı?|Kalemi bırakıp dinlemeli|Daha çok oynamalı;Gözünü kapatmalı;Kalkıp gitmeli|Elimizdeki eşya dikkatimizi dağıtabilir.|pencil
    Umut konuşmanın yalnız başını dinledi. Ne eksik kaldı?|Metnin sonu|Metnin başlığı;Öğretmenin adı;Sınıfın yeri|Baştan sona dinlemek gerekir.|ear
    Dinlediğini anlamadığını fark ettin. Ne yaparsın?|Yeniden dinlemek isterim|Anlamış gibi yaparım;Başka şey düşünürüm;Uyurum|Yeniden dinlemek hatamızı düzeltir.|headphone
    Ayşe dinlerken önemli yerleri unuttu. Bir dahaki sefere ne yapabilir?|Kısa not alabilir|Hiç dinlemeyebilir;Kulağını kapatabilir;Şarkı söyleyebilir|Not almak hatırlamayı kolaylaştırır.|memo
    Hangi çocuk dinlemesini iyi değerlendiriyor?|“Bir yeri kaçırdım, tekrar dinleyeyim.” diyen Ali|“Dinlemesem de olur.” diyen Can;“Hep ses çıksın.” diyen Ece;“Uyudum ama olsun.” diyen Su|Hatasını fark eden düzeltebilir.|thinking
    Efe dinlerken acıktığını düşünüp durdu. Dinlemeden önce ne yapabilirdi?|Beslenmesini yiyebilirdi|Televizyon açabilirdi;Koşabilirdi;Kitabını saklayabilirdi|Aç karnına dikkat dağılır.|sandwich
    Dinledikten sonra hangisi iyi dinlediğini gösterir?|Metni kendi sözlerinle anlatman|Metnin adını unutman;Konuyu karıştırman;Soruları boş bırakman|Anlatabiliyorsak anlamışızdır.|speaker
    Lina konuşanın yüzüne hiç bakmadı, el hareketlerini göremedi. Hatası neydi?|Konuşana bakmamak|Not almak;Sessiz oturmak;Soru sormak|Hareketler de anlamaya yardım eder.|eyes
    İyi dinledim mi diye anlamak için ne yaparız?|Metinle ilgili soruları cevaplarız|Saatimize bakarız;Pencereyi açarız;Kitabı kapatırız|Cevaplar ne kadar anladığımızı gösterir.|thinking
    Dinlerken arkadaşın sana bir şey sordu. Ne yaparsın?|Bitince konuşuruz işareti yaparım|Yüksek sesle anlatırım;Onunla oyun oynarım;Dışarı çıkarım|Konuşmayı dinlemeden sonraya bırakırız.|shush`),
  'tr2-t4-jest-mimik': sec(`
    “Sessiz ol.” demek için hangi hareketi yaparız?|Parmağımı dudağıma götürürüm|El çırparım;Zıplarım;Kollarımı açarım|Bu hareket sessizlik istediğimizi anlatır.|shush
    “Bilmiyorum.” derken hangi hareket uygun?|Omuzlarımı kaldırırım|Başparmağımı kaldırırım;Alkışlarım;Selam veririm|Omuz kaldırmak bilmediğimizi gösterir.|thinking
    “Gel.” demek için ne yaparız?|Elimizle kendimize doğru çağırırız|Elimizi cebimize koyarız;Gözümüzü kapatırız;Arkamızı döneriz|El hareketi sözümüzü destekler.|hand
    Kocaman bir fili anlatırken ellerin ne yapar?|Kollarımı iki yana açarım|İki parmağımı birleştiririm;Ellerimi saklarım;Yumruğumu sıkarım|Büyüklüğü kollarımızla gösterebiliriz.|elephant
    Minicik bir karıncayı anlatırken ne yaparsın?|Parmaklarımla küçücük gösteririm|Kollarımı iyice açarım;Ayağımı vururum;Başımı sallarım|Küçüklüğü parmaklarımızla gösteririz.|ant
    “Hayır.” derken başımız ne yapar?|İki yana sallanır|Yere eğilir;Hiç oynamaz;Arkaya döner|Başımızı iki yana sallamak “hayır” anlamına gelir.|person
    Gösteriyi beğendin. Hangi hareketi yaparsın?|Alkışlarım|Kulağımı kapatırım;Esnerim;Başımı çeviririm|Alkış beğendiğimizi gösterir.|clap
    Korkunç bir fırtınayı anlatan kahramanın yüzü nasıl olur?|Korkmuş|Neşeli;Uykulu;Sakin|Yüz ifadesi duyguya uygun olmalı.|scared
    Üzgün bir olayı gülerek anlatırsan ne olur?|Dinleyen yanlış anlar|Herkes daha iyi anlar;Konu değişmez;Ses yükselir|Yüzümüz sözümüzle uyumlu olmalı.|sad`),
  'tr2-t4-vurgu-tonlama': sec(`
    “Eyvah, vazo kırıldı!” cümlesini nasıl söyleriz?|Telaşlı bir sesle|Uykulu bir sesle;Gülerek;Fısıldayarak şarkıyla|Cümle telaş bildiriyor.|surprised
    “Bebek uyuyor.” derken sesin nasıl olmalı?|Alçak|Çok yüksek;Bağırarak;Kızgın|Uyuyan bebeği uyandırmayız.|baby
    “Ali yarın gelecek.” Ne zaman geleceğini vurgulamak için hangi sözcüğü güçlü söyleriz?|yarın|Ali;gelecek|Zamanı “yarın” sözcüğü anlatır.|calendar
    “Topu bahçede unuttum.” Yeri vurgulamak için hangi sözcüğü güçlü söyleriz?|bahçede|topu;unuttum|Yeri “bahçede” sözcüğü anlatır.|ball
    Metindeki devi konuşturuyorsun. Sesin nasıl olabilir?|Kalın ve güçlü|İncecik;Hiç duyulmayan;Uykulu|Dev kalın sesle canlandırılabilir.|man
    Metindeki minik fareyi konuşturuyorsun. Sesin nasıl olabilir?|İnce ve hafif|Kalın ve gür;Kaba;Çok kızgın|Küçük fare ince sesle canlandırılabilir.|mouse
    Hep aynı sesle okunan bir masal nasıl olur?|Sıkıcı|Heyecanlı;Çok komik;Canlı|Sesimizi değiştirince masal canlanır.|openbook
    “Nereye gidiyorsun?” cümlesinin sonunda sesimiz nasıl olur?|Soru sorar gibi yükselir|Tamamen kesilir;Ağlar gibi olur;Hiç değişmez|Soru cümlesi soran bir sesle söylenir.|thinking
    Kalabalık bir salonda konuşurken sesin nasıl olmalı?|Herkesin duyacağı kadar güçlü|Yalnız benim duyacağım kadar;Bağırır gibi;Fısıltı gibi|Arkadakiler de duymalı.|speaker`),
  'tr2-t4-brosur-tablo': [
    ...oku('Müze Broşürü|classical|Oyuncak Müzesi salıdan pazara kadar açıktır. Pazartesi günü kapalıdır. Kapılar saat 10.00’da açılır. Çocuklar için kukla gösterisi cumartesi günü yapılır. Eski trenler birinci kattadır.', `
      Broşüre göre müze hangi gün kapalıdır?|Pazartesi|Salı;Cumartesi;Pazar|Müze pazartesi günü kapalıdır.
      Broşüre göre müze saat kaçta açılır?|10.00’da|8.00’de;12.00’de;15.00’te|Kapılar saat 10.00’da açılır.
      Broşüre göre kukla gösterisi hangi gün?|Cumartesi|Pazartesi;Salı;Perşembe|Gösteri cumartesi günü yapılır.
      Broşüre göre eski trenler nerede?|Birinci katta|İkinci katta;Bahçede;Kapıda|Eski trenler birinci kattadır.`),
    ...oku('Hava Tablosu|cloudsun|Tabloda bir haftanın havası gösterildi. Pazartesi ve salı güneşli. Çarşamba yağmurlu. Perşembe bulutlu. Cuma günü ise karlı.', `
      Tabloya göre hangi gün yağmurludur?|Çarşamba|Pazartesi;Perşembe;Cuma|Çarşamba yağmurlu.
      Tabloya göre kaç gün güneşlidir?|2|1;3;4|Pazartesi ve salı güneşli: 2 gün.
      Tabloya göre hangi gün kardan adam yapılabilir?|Cuma|Salı;Çarşamba;Perşembe|Cuma günü karlı.
      Tabloya göre şemsiye hangi gün gerekir?|Çarşamba|Pazartesi;Salı;Perşembe|Yağmurlu günde şemsiye alırız.`),
  ],
}
