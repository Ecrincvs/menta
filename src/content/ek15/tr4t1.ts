/** 4. SINIF TÜRKÇE · Ada 1 (Sözcüklerin Dünyası) ek soruları — eş, zıt ve eş sesli sözcükler, sözlük sırası (docs/meb-kitaplar/analiz/turkce-4.md) */
import type { Gen } from '../generators/helpers'
import { oku, sec, sira } from './kit'

export const TR4T1: Record<string, Gen[]> = {
  'tr4-t1-okuma-sozcuk': [
    ...oku('Eski Saat|clock|Tuna, dedesinin dükkânındaki eski duvar saatini çok merak ediyordu. Saat aylardır susmuştu. Dedesi kapağı sabırla açtı, minik çarkları tek tek temizledi. “Onu çalıştıracağıma ant içtim.” dedi. Akşama doğru sarkaç yavaşça sallandı ve dükkânı tanıdık bir ses doldurdu. Tuna’nın üzüntüsü bir anda sevince dönüştü.', `
      Eski Saat metninde hangi zıt anlamlı sözcükler birlikte geçiyor?|üzüntü – sevinç|eski – yeni;yavaş – hızlı;minik – kocaman|Son cümlede üzüntünün sevince dönüştüğü anlatılıyor.
      Metindeki “ant” sözcüğünün eş anlamlısı hangisidir?|yemin|dilek;öneri;karar|ant – yemin eş anlamlıdır.`),
    ...sec(`
      “Kış uzun sürdü, bahar geç geldi.” “Uzun” yerine zıt anlamlısı gelirse cümle nasıl olur?|Kış kısa sürdü, bahar geç geldi.|Kış uzun sürdü, bahar erken geldi.;Yaz uzun sürdü, bahar geç geldi.;Kış soğuk geçti, bahar geç geldi.|Yalnız “uzun” değişir: uzun – kısa.
      “Komşumuz eski koltuğu verdi, yenisini aldı.” Hangi iki sözcük birbirinin karşıtıdır?|eski – yeni|komşu – koltuk;eski – koltuk;komşu – yeni|Eski ile yeni zıt anlamlıdır.
      “Muallim, talebelere sınıfın kapısını açtı.” Bu cümle bugünkü sözcüklerle nasıl söylenir?|Öğretmen, öğrencilere sınıfın kapısını açtı.|Müdür, öğretmenlere sınıfın kapısını açtı.;Öğretmen, velilere sınıfın kapısını açtı.;Öğrenci, öğretmene sınıfın kapısını açtı.|muallim – öğretmen, talebe – öğrenci eş anlamlıdır.
      “Ege sabah koşusundan döndü. Terlemişti ama keyfi yerindeydi.” “Keyfi yerinde” yerine ne denebilir?|neşeli|üzgün;telaşlı;uykulu|“Ama” sözcüğü ipucu verir: terlemiş olsa da neşelidir.
      “Dalgıç derin bir soluk alıp suya daldı.” “Soluk” burada ne demektir?|Nefes|Rengi açılmış;Uzun yol;Kısa uyku|“Soluk” eş seslidir: nefes ve rengi açılmış.
      “Kestiğimiz karpuz ham çıktı, içi beyazdı.” İpucuna göre “ham” ne demektir?|Olgunlaşmamış|Çok büyük;Çekirdeksiz;Soğutulmuş|İçinin beyaz olması karpuzun olgunlaşmadığını gösterir.
      “Çarşı sabah tenhaydı, öğleyin adım atacak yer kalmadı.” “Tenha” sözcüğünün anlamı nedir?|Kalabalık olmayan|Çok gürültülü;Yeni yapılmış;Uzakta kalan|İki durum karşılaştırılıyor: sabah boş, öğleyin kalabalık.
      “Rafta bir atlas gördüm. Bu harita kitabını çok sevdim.” “Atlas”ı açıklayan söz hangisidir?|harita kitabı|rafta gördüm;çok sevdim;bir tane|Bir sözcüğün anlamını çevresindeki sözler açıklayabilir.
      “Kar bütün gece yağdı. Sabah ova … görünüyordu.” Boşluğa hangisi gelirse anlam bozulur?|kapkara|bembeyaz;apak;ak|Karla kaplı ova beyaz görünür, kara görünmez.
      “Mina boyalarını Kerem’e ödünç verdi.” Bu cümleden ne anlaşılır?|Boyalar geri alınacak.|Boyalar hediye edildi.;Boyalar satıldı.;Boyalar kayboldu.|Ödünç: geri alınmak üzere verilen şey.
      “Serçe ince bir dala kondu.” “Dal” burada hangi anlamdadır?|Ağacın gövdesinden çıkan kol|Suyun içine doğru girme işi;Bir anda uykuya geçme işi;Bir şeyi uzağa atma işi|“Dal” eş seslidir: ağaç dalı ve dalmak işi.|tree
      “Dedem geçmişi anlatmayı, ben geleceği düşünmeyi severim.” Zıtlık hangi sözcükler arasındadır?|geçmiş – gelecek|dede – ben;anlatmak – düşünmek;sevmek – düşünmek|Geçmiş ile gelecek zıt anlamlıdır.`),
  ],
  'tr4-t1-zit-anlam': sec(`
    “kâr” sözcüğünün zıt anlamlısı hangisidir?|zarar|kazanç;para;alışveriş|kâr – zarar zıt anlamlıdır.|coin
    “sıkı” sözcüğünün zıt anlamlısı hangisidir?|gevşek|sağlam;sert;yakın|sıkı – gevşek zıt anlamlıdır.
    Hangi atasözünde zıt anlamlı sözcükler birlikte kullanılmıştır?|Tok, açın hâlini bilmez.|Damlaya damlaya göl olur.;Dost acı söyler.;İşleyen demir ışıldar.|tok – aç zıt anlamlıdır.
    “Irmağın suyu arttı.” cümlesinin zıt anlamlısı hangisidir?|Irmağın suyu azaldı.|Irmağın suyu artmadı.;Irmağın suyu soğudu.;Irmağın suyu çoğaldı.|artmak – azalmak zıttır. “Artmadı” ise yalnızca olumsuzdur.
    “Açmak” sözcüğünün olumsuzu “açmamak”tır. Zıt anlamlısı hangisidir?|kapatmak|açılmak;açtırmak;aralamak|Olumsuzluk eki sözcüğü zıt anlamlı yapmaz: açmak – kapatmak.
    Hangi sözcük çifti zıt anlamlı değildir?|hüzün – keder|ileri – geri;alt – üst;sert – yumuşak|Hüzün ile keder eş anlamlıdır.
    “Bu soru çok …, kimse çözemedi. Öteki çok …, herkes çözdü.” Boşluklara sırayla ne gelir?|zor – kolay|kolay – zor;uzun – kısa;yeni – eski|Çözülemeyen soru zor, herkesin çözdüğü soru kolaydır.
    “Çorba çok sıcaktı, bekleyince …” Cümle zıtlık kurularak nasıl tamamlanır?|soğudu|ısındı;kaynadı;pişti|sıcak – soğuk zıt anlamlıdır.
    “Açık kapı – kapalı kapı” deriz. “Açık renk” sözünün karşıtı hangisidir?|koyu renk|kapalı renk;parlak renk;beyaz renk|Bir sözcüğün anlamına göre zıttı değişebilir: açık – kapalı, açık – koyu.|palette
    Berk zıt anlamlı çiftleri yazdı ama birinde yanıldı. Hatalı çift hangisidir?|neşeli – mutlu|iç – dış;ön – arka;gece – gündüz|Neşeli ile mutlu yakın anlamlıdır, karşıt değildir.
    “Trenin kalkışını izledik.” cümlesindeki “kalkış” sözcüğünün karşıtı hangisidir?|varış|bekleyiş;yolculuk;durak|Tren bir yerden kalkar, öteki yere varır.|train
    Bulanık suyun karşıtı nasıl bir sudur?|duru|derin;soğuk;dalgalı|bulanık – duru zıt anlamlıdır.|droplet`),
  'tr4-t1-es-sesli': sec(`
    “Dil” sözcüğü hangi cümlede tat alma organını anlatır?|Sıcak çorba dilimi yaktı.|Ablam yeni bir dil öğreniyor.;Dünyada pek çok dil konuşulur.;Dilimizi doğru kullanmalıyız.|Dil hem tat alma organı hem de konuştuğumuz lisandır.
    “Yeni yaşını kutladık.” Bu cümledeki “yaş”ın eş seslisi hangi cümlededir?|Yaş odun zor yanar.|Kardeşim altı yaşında.;Ağacın yaşı yüzü geçmiş.;Aynı yaşta iki arkadaşız.|Yaş: geçen yılların sayısı, bir de “ıslak, nemli”.
    Hem bir kuşun adı olan hem de “toprağı eş” anlamına gelen sözcük hangisidir?|kaz|ördek;tavuk;kartal|Kaz gölde yüzüyor. Toprağı kürekle kaz.
    “Kara” sözcüğü hangi cümlede “toprak parçası” anlamındadır?|Gemiciler uzakta karayı gördü.|Kara bulutlar toplandı.;Kara kedi ağaca tırmandı.;Kara üzüm çok tatlıydı.|Öteki cümlelerde “kara” bir renktir.|ship
    “Yanağında küçük bir … var. Bu resmi … çizdim.” İki boşluğa da gelen sözcük hangisidir?|ben|iz;sen;biz|Ben: derideki küçük leke, bir de konuşan kişi.
    “Bahçeye fasulye ekmek istiyoruz.” Bu cümlede “ekmek” ne anlama gelir?|Tohumu toprağa atmak|Fırında pişen yiyecek;Ürünü toplamak;Sofrayı hazırlamak|Ekmek hem yiyecek hem de tohum atma işidir.|seedling
    Hangi cümlede eş sesli sözcükler bir arada kullanılmıştır?|Dizini büküp boncukları ipe diz.|Boncukları ipe tek tek dizdi.;Dizi ağrıyınca yere oturdu.;Boncukları kutuya koydu.|Birinci “diz” bacağın bir bölümü, ikincisi dizmek işidir.
    “Ayı, kışı ininde geçirir.” cümlesindeki “in” ne demektir?|Yabani hayvan yuvası|Aşağı doğru gelme;Kışlık yiyecek;Derin uyku|İn: hayvan yuvası. Eş seslisi: Merdivenden in!|bear
    Hangi ikili eş sesli sözcüklere örnektir?|el (organımız) – el (yabancı)|ev (bina) – konut (bina);sıcak (hava) – soğuk (hava);okul (yapı) – sınıf (oda)|İki “el”in yazılışı aynı, anlamları farklıdır.
    “Dün gece bir düş gördüm.” “Düş” sözcüğünün hangi anlamı kullanılmıştır?|Rüya|Yere yuvarlanma;Birine rastlama;Sayıca azalma|Düş: rüya. Eş seslisi düşmek işidir.|sleepy
    “Asma” sözcüğü hangi cümlede bir bitkiyi anlatır?|Asmanın yaprakları gölge yaptı.|Resmi bu duvara asma.;Islak havluyu buraya asma.;Çantanı kapıya asma.|Üzüm veren bitkiye asma denir.|grapes
    Hem telli bir çalgının hem de su kıyısındaki bir bitkinin adı olan sözcük hangisidir?|saz|ney;gitar;davul|Saz çaldı. Göl kıyısındaki sazlar sallandı.`),
  'tr4-t1-okuma-sozcuk-2': [
    ...oku('Bozkır Treni|train|Makinist Sıtkı Usta her gün aynı köylerden geçerdi. Çocuklar sabah erken kalkıp treni beklerdi. Bir kış günü raylar karla kaplandı. Usta köye geç vardı. Çocuklar yine oradaydı. Karşılamak için küçük bir tören bile hazırlamışlardı. Usta, köylülerin bu iyiliğini hiç unutmadı.', `
      Metindeki “tören” sözcüğünün eş anlamlısı hangisidir?|merasim|yarışma;gezi;düğün|tören – merasim eş anlamlıdır.
      Bozkır Treni metninde “erken” sözcüğünün karşıtı olarak hangi sözcük geçiyor?|geç|yine;küçük;aynı|Çocuklar erken kalkmış, tren köye geç varmıştır.`),
    ...sec(`
      “Göçmen kuşlar güzün gider, ilkbaharda döner.” “Gider” sözcüğünün karşıtı hangisidir?|döner|güzün;göçmen;ilkbaharda|gitmek – dönmek karşıt anlamlıdır.
      “Bu çınar üç asır önce dikilmiş.” “Asır” sözcüğünün eş anlamlısı hangisidir?|yüzyıl|mevsim;hafta;gün|asır – yüzyıl eş anlamlıdır.|tree
      “Terzi düğmeyi dikti.” ve “Çiftçi fidanı dikti.” cümlelerindeki “dikti” için ne söylenir?|Anlamları farklıdır.|Anlamları aynıdır.;Yazılışları farklıdır.;Birbirinin zıttıdır.|Biri iğneyle tutturmak, öteki toprağa yerleştirmektir.
      “Ninem masala ara verdi, bir yudum su içti.” “Ara vermek” ne demektir?|Kısa süre durmak|Baştan başlamak;Sesini yükseltmek;Konuyu değiştirmek|Ninesi su içmek için kısa süre durmuştur.
      “Ormanda kurt izi gördük. Elmadan da kurt çıktı.” Bu metindeki “kurt”lar neyi anlatır?|Biri orman hayvanı, biri kurtçuk|İkisi de orman hayvanı;İkisi de küçük kurtçuk;Biri ağaç, biri meyve|“Kurt” eş sesli bir sözcüktür.
      “Bu dere eskiden coşkun akardı, şimdi ise sakin.” “Sakin” yerine hangisi gelebilir?|durgun|geniş;hırçın;derin|Coşkunun karşıtı sakin, durgun demektir.
      “Gülten Hanım tecrübeli bir aşçı. Tam otuz yıldır yemek yapıyor.” “Tecrübeli” ne demektir?|Deneyimli|Meraklı;Sabırsız;Genç|“Otuz yıldır yapıyor” sözü deneyimli olduğunu sezdirir.
      “Çocuklar kıyıda kabuk topladı, sonra sahil boyunca yürüdü.” Hangi iki sözcük eş anlamlıdır?|kıyı – sahil|kabuk – kıyı;çocuk – kabuk;toplamak – yürümek|Kıyı ile sahil aynı yeri anlatır.
      “Selim öyle dalgındı ki seslendiğimi duymadı.” Metne göre “dalgın” nasıl biridir?|Aklı başka yerde olan|Suya dalmayı seven;Çok yüksek sesle konuşan;Her sesi hemen duyan|Seslenileni duymaması, aklının başka yerde olduğunu gösterir.`),
  ],
  'tr4-t1-es-anlam-sec': sec(`
    “Yarışta büyük çaba gösterdi.” cümlesindeki “çaba” sözcüğünün eş anlamlısı hangisidir?|gayret|başarı;hız;sevinç|çaba – gayret eş anlamlıdır.
    “Bu yapı elli yıllık.” cümlesindeki “yapı” sözcüğünün eş anlamlısı hangisidir?|bina|oda;sokak;usta|yapı – bina eş anlamlıdır.|houses
    Hangi sözcük “lisan” ile aynı anlama gelir?|dil|ses;yazı;kitap|lisan – dil eş anlamlıdır.
    Hangi sözcük çifti eş anlamlıdır?|meşhur – ünlü|sakin – hareketli;ucuz – pahalı;sabah – akşam|Meşhur ile ünlü aynı anlama gelir. Ötekiler karşıttır.
    “Vatanımı çok severim.” cümlesinde “vatan” yerine hangi sözcük kullanılabilir?|yurt|kent;dünya;komşu|vatan – yurt eş anlamlıdır.|trflag
    “Pastadan herkese eşit pay düştü.” Cümle anlamı değişmeden nasıl söylenir?|Pastadan herkese eşit hisse düştü.|Pastadan herkese büyük tabak düştü.;Pastadan bazılarına pay düştü.;Pastadan herkese yarım pay düştü.|pay – hisse eş anlamlıdır.
    Can “Palyaço çok komikti.” dedi. Su aynı şeyi hangi sözcükle söyleyebilir?|gülünç|üzgün;renkli;uzun|komik – gülünç eş anlamlıdır.
    Nil eş anlamlı çiftleri yazdı ama birini karıştırdı. Yanlış çift hangisidir?|sevinç – keder|beden – vücut;anı – hatıra;tutsak – esir|Sevinç ile keder zıt anlamlıdır.
    “Dün garip bir … yaşandı.” Boşluğa “olay” sözcüğünün eş anlamlısı olarak ne gelir?|vaka|yer;kişi;saat|olay – vaka eş anlamlıdır.
    “Al atkısını boynuna doladı.” cümlesinde “al” ne demektir?|kırmızı|yeni;kalın;uzun|al – kırmızı eş anlamlıdır.
    Hangi cümlede “beyaz” yerine “ak” sözcüğü kullanılmıştır?|Dedemin ak sakalı vardı.|Dere denize doğru aktı.;Musluk bütün gece aktı.;Kumlar avucumdan aktı.|ak – beyaz eş anlamlıdır. Öteki cümlelerde akmak işi anlatılır.
    Bir yazıda “görev” sözcüğü çok yinelenmiş. Yerine hangi eş anlamlısı yazılabilir?|vazife|ödül;oyun;gezi|görev – vazife eş anlamlıdır. Eş anlamlı sözcükler yinelemeyi önler.`),
  'tr4-t1-zit-var-mi': sec(`
    Hangi sözcüğün zıt anlamlısı yoktur?|kaşık|kolay;sert;alçak|Kaşık bir eşya adıdır. Kolay – zor, sert – yumuşak, alçak – yüksek zıttır.
    Hangi grupta bütün sözcüklerin zıt anlamlısı vardır?|kirli, kalın, tembel|kapı, bardak, defter;kolay, yastık, balık;yaprak, hızlı, kitap|kirli – temiz, kalın – ince, tembel – çalışkan.
    Can, “balık” sözcüğünün zıt anlamlısını bulamadı. Bunun nedeni nedir?|“Balık” bir varlığın adıdır.|“Balık” kısa bir sözcüktür.;“Balık” suda yaşar.;“Balık” yeni bir sözcüktür.|Varlık adlarının çoğunun zıt anlamlısı yoktur.|fish
    Hangi sözde zıt anlamlısı olan bir sözcük vardır?|tembel kedi|tahta kutu;okul kapısı;masa örtüsü|tembel – çalışkan zıt anlamlıdır.
    Hangi sözcüğün zıt anlamlısı yanlış verilmiştir?|kalın → uzun|dolu → boş;genç → yaşlı;sağ → sol|Kalının zıttı incedir. Uzunun zıttı ise kısadır.
    “Köyde … bir ev gördük.” Boşluğa gelen hangi sözcüğün zıt anlamlısı vardır?|küçük|ahşap;kerpiç;taş|küçük – büyük zıttır. Ötekiler evin neden yapıldığını bildirir.
    Hangi sözcüğün zıt anlamlısı bir yön adıdır?|doğu|köprü;orman;ada|Doğunun karşıtı batıdır.|compass
    Hangi eylemin zıt anlamlısı vardır?|binmek|okumak;yüzmek;boyamak|Otobüse binmek – otobüsten inmek.`),
  'tr4-t1-sozluk-sirasi': [
    ...sira(`
      M ile başlayan sözcükleri sözlük sırasına diz.|makas > masal > mektup > mercimek|İkinci harfi aynı olanlarda üçüncü harfe bakılır: k, s’den önce gelir.
      Meyve adlarını sözlük sırasına diz.|armut > çilek > karpuz > şeftali|İlk harfler farklıdır: a, ç, k, ş.
      Hayvan adlarını sözlük sırasına diz.|aslan > ceylan > kartal > zürafa|İlk harfler farklıdır: a, c, k, z.
      Sınıf listesi hazırlıyoruz. Adları alfabetik sıraya diz.|Arda > Burcu > Çağlar > Derin|Alfabe sırası: a, b, c, ç, d.
      O ve Ö ile başlayan sözcükleri sözlük sırasına diz.|okul > orman > ödev > örnek|Alfabede o, ö’den önce gelir.
      U ve Ü ile başlayan sözcükleri sözlük sırasına diz.|ucuz > uzun > ülke > ütü|Alfabede u, ü’den önce gelir.
      İlk iki harfi aynı olan sözcükleri sözlük sırasına diz.|tabak > tahta > tarak > taş|Üçüncü harfe bakılır: b, h, r, ş.`),
    ...sec(`
      Sözlükte hangisi en önce gelir?|balon|beşik;bina;boya|İkinci harfe bakılır: a, e’den, i’den ve o’dan önce gelir.
      “Gemi” sözcüğü sözlükte hangi iki sözcüğün arasındadır?|geçit – gerçek|gazete – gazoz;gitar – göl;gül – güneş|geç, gem, ger: ç, m, r sırası.
      “Kardeş, karga, kartal” sözcüklerini sıralarken kaçıncı harfe bakılır?|dördüncü|birinci;ikinci;üçüncü|İlk üç harf aynıdır: kar. Dördüncü harfler d, g, t’dir.
      “Çanta, ceket, çilek, cetvel” sözlük sırasına dizilince en sonda hangisi olur?|çilek|çanta;cetvel;ceket|Sıra: ceket, cetvel, çanta, çilek.
      “Kitaplarımız” sözcüğünün anlamına sözlükte bakmak isteyen kişi hangi sözcüğü arar?|kitap|kitaplar;kitabımız;kitaplarım|Sözlükte sözcükler bu eklerini almadan yer alır.|book
      Sözlükte Ş harfinden hemen sonra hangi harfle başlayan sözcükler gelir?|T|S;U;R|Alfabe sırası: r, s, ş, t, u.
      Hangi sıralama sözlükteki sıraya uygundur?|sinek, soba, sürahi|soba, sinek, sürahi;sürahi, soba, sinek;sinek, sürahi, soba|İkinci harfler: i, o, ü.
      Eren, “ılık” sözcüğünü İ harfinin sonunda aradı. Nereye bakmalıydı?|İ harfinden önceye|J harfinden sonraya;K harfinden sonraya;H harfinden önceye|Alfabe sırası: h, ı, i, j.`),
  ],
  'tr4-t1-sozcuk-dy': sec(`
    Hangi bilgi yanlıştır?|Eş anlamlı sözcüklerin yazılışı aynıdır.|Zıt anlamlı sözcükler karşıt anlam taşır.;Eş sesli sözcüklerin okunuşu aynıdır.;Bir sözcüğün birden çok anlamı olabilir.|Eş anlamlıların anlamı aynı, yazılışı farklıdır.
    “Duru – berrak” çiftindeki anlam ilişkisi hangi çiftte de vardır?|özgür – hür|özgür – tutsak;gül – diken;artı – eksi|İki çift de eş anlamlı sözcüklerden oluşur.
    “Tembel – çalışkan” sözcükleri arasında nasıl bir ilişki vardır?|Zıt anlam|Eş anlam;Eş seslilik;Neden-sonuç|Tembel ile çalışkan karşıt anlam taşır.
    “Devamlı konuşuyor.” cümlesiyle aynı anlama gelen cümle hangisidir?|Sürekli konuşuyor.|Ara sıra konuşuyor.;Bazen konuşuyor.;Az konuşuyor.|devamlı – sürekli eş anlamlıdır.
    “Beyaz” sözcüğünün sırayla eş ve zıt anlamlısı hangi seçenektedir?|ak – siyah|siyah – ak;ak – kırmızı;sarı – siyah|Önce eş anlamlısı (ak), sonra zıt anlamlısı (siyah) istenmiştir.
    “Eser” sözcüğü hangi cümlede “yapıt” anlamındadır?|Bu eser bin yıllıkmış.|Akşamları serin rüzgâr eser.;Burada poyraz sert eser.;Yazın hafif bir yel eser.|Öteki cümlelerde rüzgârın esmesi anlatılır.
    “Onlar dosttur, aralarında … yoktur.” Boşluğa dostluğun karşıtı olarak ne gelir?|düşmanlık|yakınlık;arkadaşlık;sevgi|dostluk – düşmanlık zıt anlamlıdır.
    “Savaş bitti, ülkeye … geldi.” Boşluğa “savaş”ın zıttı olarak ne gelir?|barış|harp;asker;haber|savaş – barış zıt anlamlıdır. Harp ise savaşın eş anlamlısıdır.
    Hangi çiftin anlam ilişkisi ötekilerden farklıdır?|ev – konut|dik – yatay;yeni – eski;sıcak – soğuk|Ev ile konut eş anlamlı, öteki çiftler zıt anlamlıdır.
    “Dükkân erken açıldı.” “Erken” ve “açıldı” zıttıyla değişirse cümle nasıl olur?|Dükkân geç kapandı.|Dükkân geç açıldı.;Dükkân erken kapandı.;Dükkân hiç açılmadı.|erken – geç, açılmak – kapanmak zıt anlamlıdır.
    “Yürekli itfaiyeci kediyi kurtardı.” “Yürekli” sözcüğü hangisiyle aynı anlamdadır?|cesur|korkak;hızlı;iri|yürekli – cesur eş anlamlıdır.|firefighter
    “Rüzgâr kuzeyden değil, tam karşıt yönden esiyor.” Rüzgâr nereden esiyor?|güneyden|doğudan;batıdan;yukarıdan|kuzey – güney zıt yönlerdir.|compass`),
}
