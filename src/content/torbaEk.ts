/**
 * TORBALARA EK ÖĞELER (2. sınıf, 15 soruluk tur) — torbası küçük kalan sepet / eşleştirme / hafıza / balon etkinliklerine
 * yeni nesne, sözcük ve çiftler. Turda aynı öğe iki kez çıkmaz (tekrarsiz.ts); torba küçükse soru biter, o yüzden buraya eklenir.
 *   sepet    : @torbadaki bir öğe|yeni;yeni   → yeni öğeler, @ ile yazılan öğenin kutusuna girer
 *   eşleştirme / hafıza : sol|sağ
 *   balon    : +doğru;doğru   ·   -yanlış;yanlış
 * MEB SINIRI (proje sahibi 2026-12-24): yalnızca 2026–2027'de okutulan 2. sınıf ders kitaplarında (docs/meb-kitaplar) sözcükleri
 * geçen öğeler yazılır; kitapta yoksa eklenmez, boşluğu aynı adanın kitaptan hazırlanmış soruları doldurur.
 */
export const TORBA_EK: Record<string, string> = {
  /* ------------------------------------------------------------------ Türkçe */
  'tr2-t1-degerler': `
    Yardımseverlik|Zorda olana destek olmak
    Sabır|Beklemeyi bilmek
    Cesaret|Korksa da denemek
    Tasarruf|Elindekini boşa harcamamak
    Temizlik|Kirden uzak durmak
    Vatanseverlik|Ülkesini sevmek
    Dostluk|İyi arkadaş olmak
    Merhamet|Canlıları koruyup gözetmek
    Misafirperverlik|Konuğu güler yüzle ağırlamak`,
  'tr2-t1-sozluk-hafiza': `
    davet|Birini çağırma
    neşe|Sevinç ve keyif
    dost|Yakın arkadaş
    ikram|Konuğa sunulan yiyecek`,
  'tr2-t1-nazik-sepet': `
    @Sıra beklemek|Büyüklere yer vermek;Kapıyı tutmak;Günaydın demek;İzin istemek;Rica ederim demek;Güler yüzlü olmak;Sessizce dinlemek
    @Söz kesmek|Lakap takmak;Dil çıkarmak;Oyuncağı elinden çekmek;Emir vererek konuşmak`,
  'tr2-t1-nazik-balon': `
    +Hoşça kal;İyi günler;Afiyet olsun;Geçmiş olsun;Tebrik ederim`,
  'tr2-t2-sozluk': `
    bayrak|Bir ülkenin simgesi olan kumaş
    tören|Belli kurallarla yapılan kutlama
    komutan|Orduyu yöneten kişi
    asker|Yurdu koruyan görevli
    özgürlük|Kimseye bağlı olmadan yaşama
    başkent|Ülkenin yönetildiği şehir
    ulus|Aynı yurdu paylaşan halk
    anıt|Bir olayı anmak için yapılan yapı
    yolcu|Yolculuk yapan kişi`,
  'tr2-t2-ozel-ad': `
    @Ankara|İzmir;Ayşe;Fatih;Bursa;Kızılay
    @kalem|deniz;çocuk;masa;dağ;öğretmen;araba`,
  'tr2-t2-zit-anlam': `
    kalın|ince
    geniş|dar
    sıcak|soğuk
    uzak|yakın
    temiz|kirli
    ıslak|kuru
    gece|gündüz
    çalışkan|tembel`,
  'tr2-t2-zit-balon': `
    +kalın – ince;sıcak – soğuk;uzak – yakın;temiz – kirli;ıslak – kuru;gece – gündüz
    -kitap – defter;kedi – köpek;göz – kulak;mavi – yeşil;elma – armut;yağmur – bulut`,
  'tr2-t2-ozel-ad-balon': `
    +erzurum;sakarya;ayşe;izmir;türkçe;kızılırmak
    -deniz;masa;okul;çiçek;araba;sokak;ekmek;bulut`,
  'tr2-t3-sozluk': `
    fidan|Yeni yetişen küçük ağaç
    tohum|Toprağa ekilince bitki olan tane
    orman|Ağaçlarla kaplı geniş yer
    hasat|Ürünü toplama
    bahçıvan|Bahçeye bakan kişi
    saksı|İçinde çiçek yetiştirilen kap
    çöl|Kumlarla kaplı susuz yer
    yaprak|Bitkinin yeşil, yassı bölümü
    kovan|Arıların yaşadığı yuva`,
  'tr2-t3-benzetme-esle': `
    sert ekmek|taş
    soğuk el|buz
    ince ip|kıl
    sıcak oda|fırın
    çok konuşan çocuk|papağan
    sessiz yürüyen çocuk|kedi
    parlayan yıldız|elmas
    hafif çanta|tüy`,
  'tr2-t3-doga-balon': `
    +Kuşlara su koymak;Pili pil kutusuna atmak;Toprağı temiz tutmak;Az poşet kullanmak;Işığı kapatmak;Çiçekleri sulamak
    -Çöpü denize atmak;Ağaca kazık çakmak;Musluğu açık bırakmak;Çimlere basmak;Kuş yuvasını bozmak`,
  'tr2-t3-afet': `
    Ev yangını|Kibritle oynama
    Yoğun kar|Yolculuğu ertele`,
  'tr2-t4-sozluk': `
    harita|Yerlerin kâğıda çizilmiş hâli
    ada|Dört yanı suyla çevrili kara
    tayfa|Gemide çalışan kişi
    kütüphane|Kitapların okunduğu yer`,
  'tr2-t4-kisaltma-esle': `
    K|Kuzey
    D|Doğu
    B|Batı
    cm|santimetre
    kg|kilogram
    TL|Türk lirası
    TCDD|Türkiye Cumhuriyeti Devlet Demiryolları
    Dr.|Doktor
    Cad.|Cadde
    Sok.|Sokak`,
  'tr2-t4-zit-anlam': `
    dolu|boş
    uzun|kısa
    aşağı|yukarı
    iç|dış
    zengin|yoksul
    taze|bayat
    gelmek|gitmek
    almak|vermek
    gülmek|ağlamak
    başlamak|bitirmek
    aydınlık|karanlık`,
  'tr2-t5-sozluk': `
    ressam|Resim yapan kişi
    heykel|Taştan ya da kilden yapılan eser
    sahne|Oyunun oynandığı yer
    prova|Gösteriden önce yapılan deneme
    usta|İşini çok iyi bilen kişi
    tezgâh|Üzerinde iş yapılan masa
    yetenek|Bir işi iyi yapabilme gücü
    mektup|Birine gönderilen yazı`,
  'tr2-t5-meslekler': `
    Doktor|Hastaları iyileştirir
    Terzi|Giysi diker
    Çiftçi|Tarlayı eker, biçer
    Polis|Güvenliği sağlar
    Postacı|Mektup dağıtır
    Balıkçı|Balık tutar
    Ressam|Resim yapar`,
  'tr2-t5-oyuncak-sepet': `
    @Topaç|Beş taş
    @Tablet oyunu|Uzaktan kumandalı uçak;Konuşan bebek;Pilli tren;Müzikli klavye;Kumandalı robot köpek`,
  'tr2-t5-kesme-balon': `
    +Ayşe’nin;Bursa’da;Van’dan;Kerem’e;Konya’nın;Elif’i;Adana’ya
    -Ayşenin;Bursada;Vandan;Kereme;Konyanın;Elifi`,
  'tr2-t6-sozluk': `
    roket|Uzaya araç taşıyan taşıt
    deney|Bir şeyi öğrenmek için yapılan deneme
    merak|Öğrenme isteği
    yıldız|Gece gökte parlayan gök cismi
    pil|Küçük aletlere enerji veren parça
    buluş|İlk kez ortaya çıkarılan yenilik`,
  'tr2-t6-zit-anlam': `
    alt|üst
    genç|yaşlı
    doğru|yanlış
    var|yok
    sağ|sol
    inmek|çıkmak
    uyumak|uyanmak
    cesur|korkak
    sevinmek|üzülmek
    sorun|çözüm
    önce|sonra`,
  'tr2-t6-merak-balon': `
    +Balık nasıl nefes alır?;Gemi neden batmaz?;Uçak nasıl uçar?;Arı balı nasıl yapar?;Güneş ne kadar uzakta?
    -Güneş bizi ısıtır.;Arılar bal yapar.;Balıklar suda yaşar.;Gemi limana yanaştı.;Uçak havalandı.;Yıldızlar parlıyor.`,
  'tr2-t7-benzetme-esle': `
    güzel ses|bülbül
    kırmızı yüz|domates
    yumuşak yastık|bulut
    keskin göz|kartal
    neşeli çocuk|kuş
    iyi yüzen çocuk|balık`,
  'tr2-t7-kultur-balon': `
    +Zeybek;Horon;Çini;Mâni;Orta oyunu;Bağlama
    -Pizza;Tablet;Hamburger;Bilgisayar;Robot;Kovboy şapkası;Patlamış mısır`,
  'tr2-t7-ozel-ad-balon': `
    +hacivat;mardin;ege;edirne
    -kilim;masal;köprü;halı;davul;çorba;türkü;pazar`,
  'tr2-t8-sozluk': `
    görev|Yapılması gereken iş
    seçim|Oy vererek belirleme
    kural|Uyulması gereken düzen
    eşitlik|Herkese aynı hakkı verme
    dilek|Olması istenen şey
    ödev|Evde yapılan okul çalışması
    mahalle|Sokaklardan oluşan yerleşim yeri
    öneri|Birine sunulan fikir`,
  'tr2-t8-haklar': `
    Beslenme hakkı|Sağlıklı yemek yemek
    Dinlenme hakkı|Yorulunca uyumak
    İsim hakkı|Bir adının olması
    Korunma hakkı|Tehlikeden uzak tutulmak
    Bilgi edinme hakkı|Merak ettiğini öğrenmek
    Aile hakkı|Ailesiyle birlikte olmak
    Kültür hakkı|Tiyatroya, müzeye gitmek
    Temiz çevre hakkı|Temiz hava solumak
    Özel hayat hakkı|Günlüğünün izinsiz okunmaması
    Spor hakkı|Spor kursuna katılmak`,
  'tr2-t8-hak-balon': `
    +Beslenme;Dinlenme;Korunma;Bir adı olma;Aileyle yaşama;Bilgi edinme;Spor yapma
    -Geç yatma;Alay etme;Yalan söyleme;Eşyaları kırma;Sıraya uymama;Çok şeker yeme`,
  'tr2-t8-canli-cansiz': `
    @Kedi|Karınca;Papatya;Bebek;Kelebek;Çam;Arı;Tavuk
    @Top|Masa;Bulut;Kalem;Gözlük;Uçurtma;Anahtar`,
  /* --------------------------------------------------------------- Matematik */
  'my2-t1-koseli-yuvarlak': `
    @Zar|Sandık;Silgi;Küp şeker;Dolap
    @Top|Karpuz;Bardak;Davul;Madenî para;Mum`,
  'my2-t1-sivi-hafiza': `
    Havuz|Dev gibi
    Çaydanlık|Birkaç bardak dolusu`,
  /* ----------------------------------------------------------- Hayat Bilgisi */
  'hb2-a1-gunun-sepetleri': `
    @Kahvaltı yapmak|Yatağını toplamak;Güne günaydın demek;Uyanmak
    @Ödev yapmak|Öğle yemeği yemek;Parkta oynamak;Okul kıyafetini çıkarmak
    @Pijama giymek|Yatmadan masal dinlemek;İyi geceler demek;Yatağa girmek`,
  'hb2-a1-plan-cozucu': `
    Ödevimi anlamadım|Öğretmenine sor
    Çantam çok ağır|Yalnız gerekeni al
    Kitabımı evde unuttum|Ders programına bak`,
  'hb2-a1-iyi-dinleyici': `
    +Sessizce bekle;Soru sor;Sırasını bekle;Dikkatini ver;Nazikçe gülümse
    -Telefona bak;Arkanı dön;Sözünü kes;Başka şeyle ilgilen;Fısıldaş;Esne;Gürültü yap`,
  'hb2-a1-yuz-dili': `
    Başını aşağı yukarı sallayan|Evet
    Başını iki yana sallayan|Hayır
    Ellerini çırpan|Çok beğendim`,
  'hb2-a1-arkadaslik-terazisi': `
    @Selamlaşmak|Düşeni kaldırmak;Özür dilemek;Sırayla oynamak;Geçmiş olsun demek
    @Alay etmek|Oyunu bozmak;Yalan söylemek`,
  'hb2-a1-davranis-duygu': `
    Hediye almak|Sevinç
    Oyuna alınmamak|Yalnızlık
    Hata yapıp söylememek|Pişmanlık
    Yolculuğu beklemek|Heyecan
    Herkesin içinde düşmek|Utanç
    Uzaktaki dedeyi anmak|Özlem
    Yeni bir şey görmek|Merak
    Güzel bir müzik dinlemek|Huzur`,
  'hb2-a1-duygu-hafiza': `
    Utanç|Kızaran yanak
    Heyecan|Hızlı atan kalp
    Merak|Büyüteçle bakan çocuk
    Gurur|Madalyalı çocuk`,
  'hb2-a1-karar-balon': `
    +Öneri veririm;Söz isterim;Sonuca uyarım;Nedenini anlatırım;Görev alırım;Teşekkür ederim
    -Bağırırım;Küserim;Oyları saklarım;Herkesi sustururum;Kararı tek başıma veririm;Toplantıdan kaçarım`,
  'hb2-a2-saglikli-tabak': `
    @Süt|Muz
    @Şeker|Cips;Hazır meyve suyu`,
  'hb2-a2-alti-aliskanlik': `
    El temizliği|Ellerini sabunla yıkamak
    Göz sağlığı|Ekrana uzaktan bakmak
    Duruş|Sırada dik oturmak
    Saç bakımı|Saçını taramak
    Giysi temizliği|Kirli çorabı değiştirmek
    Dinlenme|Yorulunca mola vermek
    Hastalıktan korunma|Hapşırırken ağzını kapatmak
    Güneşten korunma|Şapka takmak
    Sağlık kontrolü|Doktora muayene olmak
    Kulak sağlığı|Müziği kısık sesle dinlemek
    Mevsime uygun giyinme|Kışın mont giymek`,
  'hb2-a2-saglik-balon': `
    +Bol su iç;Sebze ye;Kahvaltı yap;Dik otur;Temiz hava al
    -Geç yat;Çok şeker ye;Hep ekrana bak;Kahvaltıyı atla;Terliyken soğuk su iç;Kirli elle ye`,
  'hb2-a2-gizli-mi': `
    @Şifrem|T.C. kimlik numaram;Anne babamın telefonu;Evde yalnız olduğum;Apartmanımızın kapı şifresi;Okuldan çıkış saatim;Ailemle tatile gideceğimiz gün
    @Sevdiğim renk|Sevdiğim oyun;Sevdiğim yemek;Sevdiğim ders;Sevdiğim spor;Sevdiğim meyve;Sevdiğim şarkı;Sevdiğim çizgi film`,
  'hb2-a2-guvenli-balon': `
    +Yabancıya cevap vermem;Süreme uyarım;Aileme anlatırım;Bilgimi paylaşmam;İzin alırım;Uygun oyunu seçerim
    -Şifremi söylerim;Adresimi yazarım;Fotoğraf gönderirim;Yabancıyla buluşurum;Her şeye tıklarım;Olanı saklarım`,
  'hb2-a2-levha-eslestir': `
    Dur|Taşıtlar burada durup yola bakar
    Park Yeri|Araçlar buraya bırakılabilir
    Hastane|Yakında hastane var
    Yol Çalışması|İleride yol onarılıyor
    Durak|Otobüs burada yolcu alır
    Kaygan Yol|Yol kayabilir, dikkat
    Girişi Olmayan Yol|Taşıtlar bu yola giremez`,
  'hb2-a2-levha-hafiza': `
    Bisiklet yolu|Bisikletler buradan gider
    Ambulans|Hasta taşır, yol verilir`,
  'hb2-a2-dogru-konusma': `
    @Kendini tanıt|Sorulara cevap ver;Yavaş ve anlaşılır konuş;Yaralı varsa söyle;Kapat denene kadar bekle;Yakındaki yeri tarif et;Ne olduğunu söyle
    @Panikle bağır|Şaka yap;Adresi sakla;Telefonu bırakıp git;Hiç konuşma;Görevliyi dinleme;Müzik aç`,
  'hb2-a2-acil-mi': `
    @Yangın|Bayılan biri;Deprem;Yüksekten düşme;Duman çıkan ev
    @Kalemin ucu kırıldı|Ödevimi unuttum;Canım sıkıldı;Silgim bitti`,
  'hb2-a2-112-balon': `
    +Yavaş konuş;Ne olduğunu anlat;Yaralıyı bildir;Soruları cevapla;Yakındaki yeri söyle;Telefonu hemen kapatma
    -Bağır;Şaka yap;Hemen kapat;Yalan söyle;Adresi sakla;Hiç konuşma;Oyun sor`,
  'hb2-a3-aile-onemli': `
    +Bizi korur;Bizimle ilgilenir;Bize bakar;Doğruyu öğretir
    -Bizi yalnız bırakır;Bizi dinlemez;Bizi üzer;Bize küser;Bizi unutur;Bizi korkutur`,
  'hb2-a3-nerede-nasil': `
    Sinema|Film sırasında konuşmayız
    Hastane|Hastaları rahatsız etmeyiz
    Park|Oyuncakları sırayla kullanırız
    Sınıf|Söz almak için parmak kaldırırız
    Yaya geçidi|Sola, sağa bakıp geçeriz
    Havuz|Kenarında koşmayız
    Cami|Ayakkabımızı çıkarırız
    Misafirlik|İzinsiz eşya karıştırmayız
    Orman|Ateş yakmayız`,
  'hb2-a3-nazik-balon': `
    +Lütfen demek;Günaydın demek;İzin istemek;Gülümsemek;Geçmiş olsun demek;Yaşlıya yardım etmek
    -Kapıyı çarpmak;Söz kesmek;Bağırmak;Alay etmek;Sırayı bozmak;İtmek;Dil çıkarmak`,
  'hb2-a3-sorumluluk-tamamla': `
    Aldığımız kitabı kütüphaneye|gününde geri veririz
    Yere düşen çöpü|çöp kutusuna atarız
    Hata yaptığımızda|özür dileriz
    Balkondaki çiçekleri|düzenli sularız
    Oyun bitince oyuncakları|yerine kaldırırız
    Küçük kardeşimize|göz kulak oluruz
    Verdiğimiz sözü|tutarız
    Yatmadan önce dişlerimizi|fırçalarız`,
  'hb2-a3-ev-okul-toplum': `
    @Odamı toplamak|Yatağımı düzeltmek;Kardeşime masal okumak;Oyuncaklarımı kaldırmak
    @Dersi dikkatle dinlemek|Ödevimi teslim etmek;Sıramı temiz tutmak
    @Markette sıra beklemek|Yaya geçidinden geçmek;Sokak hayvanlarına su koymak;Trafik ışığına uymak;Sinemada sessiz olmak`,
  'hb2-a3-gorev-hafiza': `
    Kuşlara yem vermek|Kuş`,
  'hb2-a4-tarihi-dogal': `
    @Selimiye Camii|Anıtkabir
    @Salda Gölü|Van Gölü`,
  'hb2-a4-hazine-haritasi': `
    Kız Kulesi|İstanbul
    Anıtkabir|Ankara`,
  'hb2-a4-tur-hafiza': `
    Cami|Selimiye
    Saray|Topkapı
    Kule|Galata
    Ova|Çukurova`,
  'hb2-a4-kaynak-balon': `
    +Kütüphane;Öğretmenim;Ansiklopedi;Müze görevlisi;Ders kitabı;Uzman kişi
    -Söylenti;Reklam;Tanımadığım biri;Rüya;Oyun karakteri;Fısıltı;Fal`,
  'hb2-a4-nasil-ogrenci': `
    +Dürüst;Düzenli;Saygılı;Kararlı;Araştırmacı;Başarılı
    -Tembel;Dağınık;İlgisiz;Umursamaz;Yalancı;Kaba;Korkak`,
  'hb2-a4-kutlama-balon': `
    +İstiklal Marşı okuma;Şiir okuma;Resmî geçit;Anıtkabir ziyareti;Bayrak asma;Çocuk şenliği
    -Yılbaşı ağacı;Doğum günü pastası;El öpme;Aşure pişirme;Düğün davulu;Bayram harçlığı`,
  'hb2-a4-milli-dini': `
    @Bayrak töreni|İstiklal Marşı okumak;23 Nisan çocuk şenliği;Atatürk Anıtı’na gitmek;Cumhuriyet yürüyüşü;Okulda şiir okumak;Saygı duruşu;Resmî geçit
    @Baklava ikramı|Bayram şekeri toplamak;Akraba ziyareti;Küslerin barışması`,
  'hb2-a4-bayram-balon': `
    +Bayramlaşmak;Şeker ikram etmek;Harçlık vermek;Yoksula yardım etmek
    -Fener alayı;Çelenk koymak;Karne almak;Karpuz festivali;Resmî geçit;Mezuniyet töreni`,
  'hb2-a5-hava-eslestir': `
    Bulutlu hava|Güneşin önü kapanır
    Gök gürültüsü|Gökten yüksek ses gelir
    Şimşek|Gökte bir an ışık çakar
    Çiy|Sabah yaprakta su damlaları olur
    Hortum|Rüzgâr dönerek yükselir`,
  'hb2-a5-doga-pusulasi': `
    +Karınca yuvası;Harita;Gölgenin yönü;Güneşin doğduğu yer;Güneşin battığı yer
    -Bulut;Taş;Yağmur;Araba;Kelebek;Çiçek;Topaç`,
  'hb2-a5-afet-cantasi': `
    +Battaniye;Maske;Kuru yemiş;Not defteri ve kalem
    -Televizyon;Oyuncak kamyon;Vazo;Dondurma;Yastık;Kum kovası;Bilgisayar`,
  'hb2-a5-tasarruf-dedektifi': `
    +Yarısı kullanılıp atılan defter;Damlayan musluk;Boşa çalışan televizyon;Uzun süren duş
    -Musluğu kapatmak;Yemeği bitirmek;Fişi çekmek;Işığı söndürmek;Eski kutuyu kullanmak;Bez çanta taşımak;Kısa duş almak`,
  'hb2-a5-tasarruf-sepet': `
    @Işığı kapatmak|Kısa duş almak;Kalemi bitene kadar kullanmak;Gündüz perdeyi açmak
    @Akıp duran musluk|Boşa çalışan bilgisayar;Yeni defteri atmak;Gereksiz oyuncak almak`,
  'hb2-a6-bilim-kartlari': `
    Aziz Sancar|Nobel ödüllü kimyacı
    Edison|Elektrik ampulü
    Mimar Sinan|Camiler ve köprüler
    Graham Bell|Telefon`,
  'hb2-a6-bilim-alanlari': `
    @Yıldızlar|Güneş;Uydu fotoğrafları
    @Robot|Bilgisayar;Otomobil
    @Eski paralar|Osmanlı mektupları`,
  'hb2-a6-bilim-gibi-ol': `
    +Araştırır;Deney yapar;Sabırlı;Not alır;Gözlem yapar;Yılmaz
    -Hemen vazgeçer;Merak etmez;Dinlemez;Tembel;Düşünmez;Okumaz;Hep ezberler`,
  'hb2-a6-dunden-bugune': `
    At arabası|Otomobil
    Tel dolap|Buzdolabı
    Kâğıt harita|Navigasyon
    Elde bulaşık yıkamak|Bulaşık makinesi`,
  'hb2-a6-degisen-ayni': `
    @Ekranı büyüdü|Sesi azaldı;Şekli inceldi;Daha hızlı oldu
    @Hâlâ toz çekiyor|Hâlâ saati gösteriyor;Hâlâ odayı aydınlatıyor;Hâlâ yolcu taşıyor`,
  'hb2-a6-gecmis-gunumuz': `
    @At arabası|Gaz lambası;Tüplü televizyon;Yayık
    @Akıllı saat|Tablet;Robot süpürge;Dijital fotoğraf makinesi;Akıllı tahta`,
  'hb2-a6-sanat-nerede': `
    Kukla|İple oynatılan bebek gösterisi
    Tiyatro|Perde ve sahne
    Resim|Tuval ve fırça
    Sinema|Beyaz perdede film
    Halk oyunu|Halay ve horon
    Fotoğraf|Aile albümü
    Şiir|Kısa dizeler ve kafiye
    Hat sanatı|Cami duvarındaki güzel yazı`,
  'hb2-a6-sanat-faydasi': `
    +Duyguları anlatır;Kültürü tanıtır;Güzelliği fark ettirir;Kendimizi tanıtır
    -Hasta eder;Kavga çıkarır;Uykusuz bırakır;Çevreyi kirletir;Bizi üşütür;Karnımızı ağrıtır`,
  'hb2-a6-sanat-dallari': `
    +Şiir;Fotoğraf;Hat
    -Futbol;Matematik;Yemek yemek;Uyumak;Alışveriş;Trafik;Yüzme;Koşu`,
}
