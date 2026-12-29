/** 1. SINIF TORBALARINA (ve 2. sınıfta küçük kalanlara) EK ÖĞELER — biçim ./torbaEk3.ts ile aynı; denetim: node scripts/torba-denetle.mjs 1
 *  1. sınıf okumayı yeni öğrenir: yazılar kısa tutulur, sepet öğelerinin çoğunda resim vardır. */
export const TORBA_EK1: Record<string, string> = {
  /* ------------------------------------------------------------------ 1. sınıf Hayat Bilgisi */
  'hb-a1-kibar-balon': `
    +El salla;Hâlini hatırını sor;Sırayla konuş;Teşekkür et;Adını sor;“Günaydın” de
    -Lakap tak;Dil çıkar;Elini itele`,
  'hb-a1-okul-balon': `
    +Kitaplık;Spor salonu;Merdiven;Koridor;Resim odası
    -Tren garı;Çiftlik;Otel;Orman`,
  'hb-a1-sinif-okul': `
    @Derse zamanında gir|Parmak kaldır~raisedhand;Sıranı düzenle~seat;Tahtayı koru
    @Koridorda koşma|Bayrak töreninde sessiz dur~trflag;Bahçede dikkatli oyna~ball;Kütüphanede sessiz ol~books
    @Çöpü çöp kutusuna at|Kibar konuş~handshake;Arkadaşına yardım et~friends`,
  'hb-a1-kural-balon': `
    +Eşyayı koru;Sessizce dinle;Arkadaşına yardım et;Parmak kaldır;Selam ver;Sıranı temiz tut
    -Arkadaşını it;Kitabı yırt;Söz kes`,
  'hb-a1-duygu-hafiza': `
    Uykulu|Esneyen yüz
    Heyecanlı|Hızlı atan kalp
    Meraklı|Büyüteçle bakan çocuk
    Gururlu|Madalya takan çocuk
    Sevgi dolu|Sarılan çocuk`,
  'hb-a1-ozellik-duygu': `
    @Boy|Kulak~ear;Burun~nose;El~hand;Ten rengi;Düz saç
    @Mutluluk|Korku~scared;Kızgınlık~angry;Sevgi~heart;Merak~magnifier;Gurur~medal`,
  'hb-a2-saglikli-tabak': `
    @Elma|Domates~tomato;Armut~pear;Portakal~orange;Balık~fish
    @Lolipop|Cips;Pasta~cake;Hamburger~hamburger;Kurabiye~cookie`,
  'hb-a2-temizlik': `
    +Tırnağını kes;Temiz giyin;Sebze ye;Yürüyüş yap;Yüzünü yıka
    -Çok ekrana bak;Kirli elle ye;Dişini fırçalama`,
  'hb-a2-kahvalti': `
    +Zeytin;Reçel;Salatalık;Tereyağı;Pekmez;Yoğurt
    -Çikolata;Dondurma;Pasta;Gofret`,
  'hb-a2-cember': `
    @Annem|Ablam~girl;Abim~boy;Teyzem~woman;Amcam~man
    @Sokakta biri|İnternette yabancı~laptop;Parkta yabancı;Kapıyı çalan yabancı;Arabadaki yabancı~car`,
  'hb-a2-saygi': `
    @Lakap takmak|Kalemi izinsiz almak~pencil;Saç çekmek;Günlüğünü okumak~notebook;Çok yakına sokulmak
    @Eşyaya izinle dokunmak|Kapıyı çalıp girmek;Sırasını beklemek~hourglass;Selam vermek~wave;Araya mesafe koymak`,
  'hb-a2-trafik-balon': `
    +Yeşilde geç;Kaldırımda yürü;Büyüğünün elini tut;Otobüste otur;Kask tak
    -Yolda oyna;Arabadan sark;Araba arasından geç`,
  'hb-a2-yardim-hafiza': `
    Yangın gördüm|İtfaiyeci
    Karnım çok ağrıyor|Doktor
    Dişim ağrıyor|Diş hekimi
    Kedim hastalandı|Veteriner`,
  'hb-a3-aile-turu': `
    @Anne ve kızı|Anne ve oğlu~boy;Anne, baba, üç kardeş;Baba ve kızı~girl;Anne, baba ve bebek~baby
    @Anne, baba, çocuk ve nine|Amcayla birlikte yaşayan aile;Dede, nine, anne, baba, çocuk;Halayla birlikte yaşayan aile;Dayıyla birlikte yaşayan aile`,
  'hb-a3-degerler': `
    +Güven;Dürüstlük;Sabır;Paylaşma;Hoşgörü
    -Kabalık;Küslük;İnat`,
  'hb-a3-ailece': `
    +Yemek hazırlamak;Büyükleri ziyaret;Piknik yapmak;Kitap okumak;Evi toplamak;Ağaç dikmek
    -Birbirine bağırmak;Hep ekrana bakmak;Yardım etmemek`,
  'hb-a3-nezaket-balon': `
    +İyi günler;Hoş geldiniz;Geçmiş olsun;İyi geceler;Kolay gelsin
    -Sus!;Bekleyemem!;Benim, vermem!`,
  'hb-a3-gorev': `
    @Araba kullanmak|Ütü yapmak;Lamba takmak~bulb
    @Çiçekleri sulamak|Kitaplarını dizmek~books
    @Evi temizlemek|Piknik hazırlamak~basket`,
  'hb-a4-mars-balon': `
    +Beyaz;İstiklâl Marşı;Bayrak töreni;Saygı duruşu;Ay;Yıldız
    -Oyuncak;Şapka;Yeşil`,
  'hb-a4-kutlama': `
    +Balon asmak;Çelenk koymak;Törene katılmak;Alkışlamak;Resim yapmak;Bayrak sallamak
    -Çiçek koparmak;Törende konuşmak;Yere çöp atmak`,
  'hb-a5-renkler': `
    @Yaprak|Çimen~plant;Çam ağacı~evergreen
    @Deniz|Yunus~dolphin;Mavi balık~fish2
    @Güneş|Kuru yaprak~fallenleaf;Uğur böceği~ladybug;Papatya~flower;Kar~snowflake`,
  'hb-a5-doga-kartlari': `
    Balık|Suda yüzer
    Yağmur|Buluttan yağar
    Kedi|Miyavlar
    Güneş|Işık ve ısı verir
    İnek|Süt verir`,
  'hb-a5-olay-afet': `
    @Gökkuşağı|Rüzgâr~wave2;Bulutlu hava~cloud;Sis;Çiy~droplet
    @Deprem|Yanardağ patlaması~volcano;Kasırga~tornado`,
  'hb-a6-merak': `
    +Kar neden beyaz?;Balık nasıl nefes alır?;Dünya nasıl döner?;Kediler neden mırlar?;Gece neden olur?;Gemi neden batmaz?
    -Sütümü içtim.;Hava çok soğuk.;Parka gittik.`,
  'hb-a6-tekno-balon': `
    +Tablet;Buzdolabı;Çamaşır makinesi;Kamera;Tren
    -Kum;Bulut;Kuş`,
  'hb-a6-sanat-balon': `
    +Sinema;Fotoğraf;Seramik;Halk oyunu;Şarkı söylemek
    -Market alışverişi;Koşmak;Yemek yemek`,
  'hb-a6-bilim-sanat': `
    @Resim|Heykel;Dans;Seramik
    @Robot|Uçak~airplane;Bilgisayar~laptop;Telefon~phone
    @Deney|Teleskopla gökyüzüne bakmak~telescope;Ölçüm yapmak~ruler`,

  /* ------------------------------------------------------------------ 1. sınıf Türkçe */
  'ty1-t5-hece-sepet': `
    @kuş|diş~tooth;kurt~wolf;arp;muz~banana
    @kitap|araba~car;armut~pear;kaşık;tavşan~rabbit`,
  'ty1-t6-yumusak-sert': `
    @Sünger|Pamuk;Yastık;Atkı;Çorap;Yün~sheep
    @Taş|Çekiç~tools;Tencere~cook;Masa;Kaşık;Cetvel~ruler`,
  'ty1-t7-ozel-sepet': `
    @ankara (şehir)|ayşe (kız adı)~girl;ali (erkek adı)~boy;izmir (şehir)~cityscape;boncuk (kedinin adı)~cat;pamuk (tavşanın adı)~rabbit
    @masa|araba~car;kitap~book;çiçek~flower;top~ball;ev~house`,
  'ty1-t8-sorumluluk': `
    @Odamı toplarım|Çantamı hazırlarım~backpack;Yatağımı düzeltirim~bed;Kedime mama veririm~cat;Işığı kapatırım~bulb;Ellerimi yıkarım~soap
    @Çöpü yere atarım|Işığı açık bırakırım~bulb;Yemeğimi israf ederim~plate;Dişlerimi fırçalamam~toothbrush;Çiçekleri koparırım~flower;Okula geç kalırım~clock`,
  'ty1-t8-haklar': `
    Dinlenme hakkı|Yorulunca uyumak
    İsim hakkı|Bir ada sahip olmak
    Korunma hakkı|Tehlikeden uzak olmak
    Aile hakkı|Anne babayla yaşamak
    Bilgi hakkı|Merak ettiğini sormak`,

  /* ------------------------------------------------------------------ 2. sınıf (sözcükler MEB kitaplarından) */
  'hb2-a1-plan-cozucu': `
    Sabah geç kalkıyorum~bed|Akşam erken uyu
    Çantamı hazırlamayı unutuyorum~backpack|Akşamdan hazırla
    Kalemimi bulamıyorum~pencil|Kalemliğine koy`,
  'hb2-a1-dinle-konus': `
    @Söz isterim|Kısa ve açık konuşurum;Kibar sözcükler seçerim;Düşüncemi söylerim~memo;Dinleyenlere bakarım~eyes
    @Sözünü kesmem|Sessizce beklerim;Anlamaya çalışırım~thinking;Göz teması kurarım~eyes;Dikkatimi veririm~ear`,
  'hb2-a1-yuz-dili': `
    Düşünen yüz~thinking|Merak ediyorum
    Parmağını ağzına götüren~shush|Sessiz ol
    El sallayan~wave|Merhaba`,
  'hb2-a2-saglikli-tabak': `
    @Elma|Domates~tomato;Portakal~orange;Balık~fish;Ekmek~bread
    @Çikolata|Pasta~cake;Dondurma~icecream;Kurabiye~cookie`,
  'hb2-a2-cumle-tamamla': `
    Güne iyi başlamak için|kahvaltı yaparız
    Susadığımızda|su içeriz
    Hasta olunca|doktora gideriz
    Soğuk havada|kalın giyiniriz`,
  'hb2-a2-levha-sepet': `
    @Hastane|Okul Geçidi~school;Durak~busstop;Yaya Geçidi~crossing
    @Dur|Yol Ver;Taşıt Giremez~noentry;Park Etmek Yasaktır;Bisiklet Giremez~bicycle`,
  'hb2-a3-cekirdek-genis': `
    @Anne ve iki çocuğu|Anne, baba, üç kardeş;Anne, baba ve bebek~baby;Baba ve iki çocuğu;Anne ve oğlu~boy
    @Teyzeyle birlikte yaşayan aile|Halayla birlikte yaşayan aile;Dayıyla birlikte yaşayan aile;Dede, nine, anne, baba, çocuk;Anneanneyle yaşayan aile~oldwoman`,
  'hb2-a3-nezaket-gorgu': `
    @Kütüphanede sessiz olmak|Kapıyı çalarak girmek;Sofrada ağzı kapalı yemek~forkplate;Hapşırırken ağzı kapatmak~sneeze;Misafiri kapıda karşılamak~house
    @Teşekkür etmek|“Lütfen” demek;Güler yüzlü olmak~happy;Selam vermek~wave;İzin istemek~raisedhand`,
  'hb2-a3-gorev-hafiza': `
    Diş fırçalamak|Diş fırçası
    Kitapları dizmek|Kitap
    Yatağı toplamak|Yatak
    Çantayı hazırlamak|Okul çantası`,
  'hb2-a4-yonetici-eslestir': `
    Cumhurbaşkanı|Ülkeyi yönetir`,
  'hb2-a5-afet-onlem': `
    Çatıyı sağlamlaştırmak~house|Fırtına`,
  'hb2-a5-kaynak-eslestir': `
    Tabağa yiyeceğin kadar almak~plate|Besin`,
  'tr2-t3-atik-sepet': `
    @Cam şişe|Su bardağı~glass;Turşu kavanozu~jar
    @Yoğurt kabı|Plastik kapak;Plastik tabak
    @Gazete|Dergi;Eski kitap~book;Kâğıt torba`,
  'tr2-t3-afet': `
    Heyelan|Yamaca ev yapma
    Şiddetli yağmur|Evde kal
    Sıcak hava|Bol su iç`,
  'tr2-t4-kutuphane': `
    @Yemek yemek|Koşmak~running;Kitabın sayfasını yırtmak~openbook;Müzik açmak~music;Kitaba yazı yazmak~pencil
    @Sessiz okumak|Kitabı yerine koymak~books;Sıranı beklemek~hourglass;Alçak sesle konuşmak~shush;Kitabı görevliye göstermek~book`,
  'tr2-t5-oyuncak-sepet': `
    @Topaç|Tahta kılıç;Tahta araba;Bilye;Uçurtma~kite
    @Pilli tren|Işıklı ayakkabı;Konuşan robot~robot;Oyun tableti;Kumandalı gemi~ship`,
  'tr2-t6-robot-insan': `
    @Yük taşımak|Yeri süpürmek~broom;Hesap yapmak~abacus;Kapı açmak;Resim çekmek~camera
    @Hayal kurmak|Üzülmek~sad;Merak etmek~thinking;Sevmek~heart;Özlemek`,
  'tr2-t6-gecmis-bugun': `
    @Uçak|Bilgisayar~laptop;Metro~train;Televizyon~television;Çamaşır makinesi
    @Kandil|Gaz lambası;Su kuyusu;Mum ışığı~candle`,
  'tr2-t7-bayram-sepet': `
    @El öpmek|Bayramlaşmak~handshake;Harçlık almak~coin;Tatlı ikram etmek~cake;Bayrak asmak~trflag
    @Diş fırçalamak|Kitap okumak~book;Çiçek sulamak~flower;Okula gitmek~school;Top oynamak~ball`,
}
