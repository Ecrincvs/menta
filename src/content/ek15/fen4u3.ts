/** 4. SINIF FEN BİLİMLERİ · 3. ünite ek soruları: kuvvetin etkileri, mıknatıs (sınırlar: docs/meb-kitaplar/analiz/fen-bilimleri-4.md) */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN4U3: Record<string, Gen[]> = {
  'fen4-u3-kuvvet-etkisi': [...sec(`
    Lastik tokayı gerip bıraktın, hemen eski hâline döndü. Bu cisim için ne denir?|Esnektir|Kırılgandır;Sıvıdır;Serttir|Kuvvet kalkınca eski hâline dönen cisimler esnektir.
    Yere düşüp kırılan tabaktaki şekil değişikliği nasıldır?|Kalıcıdır|Geçicidir;Birazdan düzelir;Hiç olmamıştır|Kırılan tabak kendiliğinden eski hâline dönmez.|plate
    Yelkenli bir tekneyi denizde ilerleten kuvveti ne uygular?|Rüzgâr|Denizin tuzu;Yelkenin rengi;Güneş ışığı|Rüzgâr yelkeni iterek tekneyi hareket ettirir.|ship
    Buz üstünde kayan diske, gidişine ters yönde hafifçe dokunuldu. Diske ne olur?|Yavaşlar|Hızlanır;Hafifler;Büyür|Hareketin tersi yönündeki kuvvet cismi yavaşlatır.|ice
    Topacı parmaklarınla çevirdin. Kuvvetin hangi etkisi görüldü?|Döndürme|Şekil değiştirme;Durdurma;Yavaşlatma|Kuvvet cisimleri döndürebilir de.
    Düz gelen tüylü top, esen rüzgârla sola savruldu. Bu hangi etkidir?|Yön değiştirme|Şekil değiştirme;Durdurma;Eski hâline dönme|Rüzgârın uyguladığı kuvvet topun gidiş yönünü değiştirdi.
    Düz bir yerde duran kutuya hiç kimse dokunmazsa kutuya ne olur?|Durmayı sürdürür|Kendiliğinden kayar;Yavaş yavaş yükselir;Dönmeye başlar|Duran cismin hareketlenmesi için kuvvet gerekir.|package
    Arda ağır kutuyu tek başına oynatamadı. Ne yaparsa kutu daha kolay hareket eder?|Arkadaşıyla aynı yöne iterse|Arkadaşıyla zıt yönlerden iterse;Kutunun üstüne oturursa;Kutunun rengini değiştirirse|Aynı yöndeki kuvvetler birleşince etki büyür.|friends
    Ani frende emniyet kemeri bizi nasıl korur?|Öne savrulmamızı durdurur|Arabayı daha hızlı yapar;Koltuğu geriye çevirir;Frenin sesini azaltır|Kemer bize kuvvet uygulayarak hareketimizi durdurur.|car
    Kâğıdı buruşturup sepete attın. Kâğıtta hangi iki etki görüldü?|Şekil değişimi ve hareket|Isınma ve renk değiştirme;Erime ve durma;Büyüme ve yavaşlama|Buruşturmak şekli değiştirir, atmak kâğıdı harekete geçirir.|wastebasket`), ...sira(`
    Scooter yolculuğunu sırala.|Scooter yerinde duruyor > Yeri ayakla itince harekete geçer > Frene basınca yavaşlar > Ayak yere konunca durur|Kuvvet önce harekete geçirir, sonra yavaşlatıp durdurur.|scooter`), ...dy(`
    -Kuvvetin kendisini gözümüzle görebiliriz.|Kuvveti göremeyiz, yalnızca cisimlerdeki etkilerini görürüz.`)],

  'fen4-u3-kuvvet-dogru-mu': [...sec(`
    Kuvvetle ilgili hangi cümle hatalıdır?|Cismi durdurmak için gittiği yöne iteriz|Kuvvet cisimleri hızlandırabilir;Rüzgâr da kuvvet uygulayabilir;Bastırmak bir kuvvet uygulamaktır|Durdurmak için hareketin tersi yönde kuvvet uygularız.
    Islak kumda ayak izinin kalması kuvvetin hangi etkisini gösterir?|Şekil değiştirme|Hızlandırma;Yön değiştirme;Döndürme|Ayağımızla bastırınca kumun şekli değişir.|shoe
    Hangisini sıkıp bıraktığında eski hâline döner?|Sünger|Oyun hamuru;Alüminyum folyo;Yaş kil|Sünger esnektir, öbürleri yeni şeklinde kalır.|sponge
    “Ağacı ittim, kıpırdamadı. Demek ki kuvvet uygulamadım.” Bu düşünceyi hangisi düzeltir?|Kuvvetin ağacı oynatmaya yetmedi|Ağaçlara kuvvet uygulanamaz;Kuvvet yalnızca topa uygulanır;İtmek kuvvet değildir|Kuvvet uygulanan her cisim hareket etmeyebilir.|tree2
    Yokuştan hızla inen bir kaykayı elinle durdurmaya çalışmak neden yanlıştır?|Yaralanabilirsin|Kaykay küçülür;Yokuş düzleşir;Kaykay daha çok hızlanır|Hızlı cisimleri durdurmak büyük kuvvet ister ve tehlikelidir.|noentry
    Traktör, arkasına bağlı römorku nasıl götürür?|Çekerek|İterek;Ezerek;Döndürerek|Römork traktörün arkasındadır, traktör onu kendine doğru çeker.|tractor
    Kar temizleme aracı önündeki karı yoldan nasıl uzaklaştırır?|İterek|Çekerek;Eriterek;Tartarak|Aracın önündeki geniş kürek karı ileri ve yana iter.|snowflake
    Hangisini yaparken kitaba kuvvet uygulamayız?|Kapağının rengine bakarken|Raftan indirirken;Sayfasını çevirirken;Masada kaydırırken|Yalnızca bakmak cisme itme ya da çekme uygulamaz.|book
    Kâğıttan uçak yaparken kâğıdın nesi değişir?|Şekli|Kütlesi;Rengi;Yapıldığı madde|Katlama kuvveti kâğıdın yalnızca şeklini değiştirir.|airplane
    Trambolinde zıplayınca kumaş çöker, sonra düzleşir. Bu nasıl bir değişikliktir?|Geçici şekil değişikliği|Kalıcı şekil değişikliği;Geçici renk değişikliği;Kalıcı yön değişikliği|Kuvvet kalkınca kumaş eski hâline döner.`), ...sira(`
    Kaldırmak için gereken kuvveti azdan çoğa sırala.|Bir silgi > Dolu bir su bardağı > Dolu bir okul çantası > Bir buzdolabı|Daha ağır cisimleri kaldırmak için daha büyük kuvvet gerekir.|biceps`), ...dy(`
    +Aynı topa daha büyük kuvvetle vurursak top daha hızlı gider.|Uygulanan kuvvet büyüdükçe etkisi de büyür.
    -Çimde yuvarlanıp yavaşlayan topa hiçbir kuvvet etki etmez.|Çim topa hareketinin tersi yönünde kuvvet uygular.`)],

  'fen4-u3-miknatis-ceker-mi': [...sec(`
    Kâğıttan yaptığın balıkları mıknatıslı oltayla tutmak istiyorsun. Balıklara ne takmalısın?|Ataş|Düğme;İplik;Plastik pul|Ataşın içinde demir vardır, mıknatıs onu çeker.|fish
    Dördü de metal olan bu eşyalardan mıknatıs hangisini çeker?|Demir çekiç başı|Altın bilezik;Bakır cezve;Alüminyum folyo|Mıknatıs demiri çeker. Altın, bakır ve alüminyumu çekmez.
    Mıknatıs, tahta kutunun yalnızca köşelerine tutundu. Bunun nedeni ne olabilir?|Köşelerde demir çivi vardır|Köşeler daha koyu renklidir;Tahta köşelerde yumuşaktır;Köşeler daha soğuktur|Mıknatıs tahtayı değil, tahtanın içindeki demiri çeker.|wood
    Renkli plastikle kaplı bir ataşı mıknatıs çeker mi?|Evet, içinde demir tel vardır|Hayır, plastik çekmeyi durdurur;Evet, plastik de çekilir;Hayır, ataş çok hafiftir|Mıknatısın etkisi ince plastik kaplamadan geçer.|paperclip
    Kutuda cam boncuk, plastik düğme, demir bilye ve tahta küp var. Mıknatıs gezdirilince kutuda kaç cisim kalır?|3|1;2;4|Mıknatıs yalnızca demir bilyeyi alır, öbür üç cisim kalır.
    Nisa folyonun çekileceğini tahmin etti ama folyo çekilmedi. Deftere ne yazmalıdır?|Gördüğü sonucu|Tahminine uyan sonucu;Arkadaşının istediği sonucu;Hiçbir şey|Bilimde sonuç, beklediğimiz gibi çıkmasa da olduğu gibi yazılır.|notebook
    Mıknatıslı süs dolap kapağında duruyor ama pencere camında durmuyor. Neden?|Dolap kapağında demir vardır|Cam süsten daha eskidir;Süs yalnızca mutfakta çalışır;Cam çok parlaktır|Mıknatıs demir içeren yüzeye tutunur, cama tutunmaz.|magnet
    Terzi, halıya dökülen iğneleri en güvenli nasıl toplar?|Mıknatıs gezdirerek|Çıplak ayakla arayarak;Elini halıya sürterek;Halıyı silkeleyerek|Mıknatıs iğneleri çeker, elimize batma tehlikesi kalmaz.
    Dikiş kutusundan iki şey mıknatısa tutundu. Hangileri olabilir?|Çengelli iğne ve toplu iğne|Kumaş parçası ve iplik;Plastik düğme ve boncuk;Kurdele ve kâğıt mezura|İğneler çelikten yapılır, çelikte demir vardır.`), ...dy(`
    -Bir cisim parlaksa mıknatıs onu mutlaka çeker.|Önemli olan parlaklık değil, cismin hangi maddeden yapıldığıdır.`)],

  'fen4-u3-miknatis': [...sec(`
    Bir çubuk mıknatıs ortadan ikiye bölünürse ne olur?|İki küçük mıknatıs oluşur|İki parça da çekmez olur;Biri yalnız N, biri yalnız S olur;Parçalar plastiğe dönüşür|Her parçanın yine N ve S kutbu vardır.
    Çubuk mıknatısın çekme gücü en çok neresindedir?|Uçlarında|Tam ortasında;Üst yüzünde;Gölgesinde|Mıknatısın etkisi kutuplarında en güçlüdür.
    Harfi silinmiş bir uç, başka bir mıknatısın N kutbunu itti. Bu uç hangi kutuptur?|N|S;Kutupsuz;İkisi birden|Aynı kutuplar birbirini iter, demek ki silinen harf N’dir.|thinking
    Mıknatısı hangisinden uzak tutmalıyız?|Cep telefonundan|Tahta cetvelden;Cam bardaktan;Plastik toptan|Mıknatıs elektronik aletlere zarar verebilir.
    Mıknatısların uyguladığı kuvvete ne ad verilir?|Manyetik kuvvet|Kas kuvveti;Rüzgâr kuvveti;Su kuvveti|Mıknatısın itme ve çekme kuvveti manyetik kuvvettir.
    Mıknatısların biçimi için hangisi doğrudur?|Çubuk, halka ya da at nalı olabilir|Hepsi yalnızca çubuk biçimindedir;Hepsi yalnızca top biçimindedir;Hepsi yalnızca yıldız biçiminde olur|Mıknatıslar kullanılacakları yere göre farklı biçimlerde yapılır.
    Buzdolabının kapağı itilince neden sıkıca kapalı kalır?|Kenarında mıknatıslı şerit vardır|Kapağı her zaman kilitlidir;İçindeki yemekler onu çeker;Kapağı çok soğuktur|Kapağın kenarındaki mıknatıs, dolabın demir gövdesine tutunur.
    Pusulanın yanına güçlü bir mıknatıs konursa ne olur?|İbresi yanlış yöne sapar|İbresi hiç etkilenmez;Pusula daha iyi çalışır;Pusulanın camı renk değiştirir|Pusulanın ibresi de mıknatıstır, yanındaki mıknatıstan etkilenir.|compass
    Camın dışındaki mıknatıs, akvaryumun içindeki mıknatıslı sileceği hareket ettiriyor. Bu neyi gösterir?|Mıknatısın etkisi camdan geçer|Akvaryumun camı bir mıknatıstır;Su demirden yapılmıştır;Silecek kendi kendine yüzer|Manyetik kuvvet ince camın arkasına da etki eder.|fish2
    Manyetiti, fabrikada yapılan mıknatıslardan ayıran özellik nedir?|Doğada kendiliğinden bulunması|Demiri hiç çekmemesi;Tek kutuplu olması;Plastikten yapılmış olması|Manyetit doğal, fabrikada üretilenler yapay mıknatıstır.|rock`), ...dy(`
    +Mıknatısın iki ucu da demir çiviyi çeker.|N kutbu da S kutbu da demiri çeker.`)],

  'fen4-u3-miknatis-deneyi': [...sira(`
    Mıknatısın kutuplarını tanıma deneyini sırala.|İki mıknatısı masaya koy > N uçlarını birbirine yaklaştır > Birbirlerini ittiklerini gözle > Birini çevirip yeniden dene|Aynı uçlar iter, biri çevrilince çekme görülür.|magnet
    “Mıknatıs kâğıdın arkasından çeker mi?” deneyini sırala.|Ataşı masanın üstüne koy > Ataşın üstünü kâğıtla ört > Mıknatısı kâğıdın üstünde gezdir > Ataşın hareketini gözle|Mıknatısın etkisi ince kâğıttan geçer.|paperclip
    Pusulayla yön bulma adımlarını sırala.|Pusulayı düz tut > İbrenin durmasını bekle > Kuzeyi gösteren ucu bul > Gideceğin yönü belirle|İbre durduğunda bir ucu kuzeyi gösterir.|compass
    Mıknatıslı balık tutma oyununu hazırlama adımlarını sırala.|Kartondan balıklar kes > Balıklara ataş tak > Balıkları yere diz > Mıknatıslı oltayla balıkları tut|Mıknatıs, balıklara takılan ataşları çeker.|fish
    Dört mıknatısın çektiği ataş sayısı: A 4, B 9, C 2, D 6. En zayıftan en güçlüye sırala.|C mıknatısı > A mıknatısı > D mıknatısı > B mıknatısı|Daha çok ataş çeken mıknatıs daha güçlüdür: 2, 4, 6, 9.
    Oyuncak arabanın başından geçenleri sırala.|Araba halıda hareketsiz bekler > Elle itilince harekete geçer > Halıda giderek yavaşlar > Yastığa değip durur|Kuvvet arabayı önce hareketlendirir, sonra yavaşlatıp durdurur.|racecar`), ...sec(`
    Deneye başlamadan önce tahminimizi yazmak ne işe yarar?|Sonuçla karşılaştırmamızı sağlar|Deneyi yapmamıza gerek bırakmaz;Sonucu istediğimiz gibi yapar;Malzemeleri hafifletir|Tahminimizle sonucu karşılaştırarak öğreniriz.
    İki mıknatısın gücünü karşılaştırırken hangisi aynı olmalıdır?|Kullanılan ataşların türü|Mıknatısların rengi;Deneyi yapanların yaşı;Odanın genişliği|Aynı ataşları kullanırsak karşılaştırma adil olur.
    Mıknatıs ataşı 2 santimetreden çekti, 20 santimetreden çekemedi. Ne sonuç çıkar?|Uzaklaştıkça etkisi azalır|Uzaklaştıkça etkisi artar;Uzaklık hiç önemli değildir;Ataş uzakta plastikleşir|Mıknatısın çekme etkisi yakında güçlü, uzakta zayıftır.|ruler
    Su dolu bardağın dibine ataş düştü. Elini ıslatmadan nasıl çıkarırsın?|Mıknatısı bardağın dışında kaydırarak|Suya bol bol tuz dökerek;Suyu uzun süre karıştırarak;Bardağı masaya hafifçe vurarak|Mıknatısın etkisi cam ve sudan geçer, ataş mıknatısı izler.|glass
    Aynı deneyi neden birkaç kez tekrarlarız?|Sonuçtan emin olmak için|Malzemeler bitsin diye;Sonuç her seferinde değişsin diye;Mıknatıs büyüsün diye|Benzer sonuçlar çıkarsa deneyimize daha çok güveniriz.
    Oyuncak arabaya mıknatıs yapıştırdın. Onu başka bir mıknatısla dokunmadan itmek için hangi uçları yaklaştırırsın?|Aynı kutupları|Zıt kutupları;Orta kısımları;Boyasız yerleri|Aynı kutuplar birbirini iter, araba öne gider.|car
    Deney bitince küçük mıknatıslar nereye kaldırılmalıdır?|Küçük çocukların ulaşamadığı yere|Oyun halısının üstüne;Bilgisayarın üstüne;Yemek tabaklarının arasına|Küçük mıknatıslar yutulursa çok tehlikelidir.
    Hangisi bir gözlem cümlesidir?|“Mıknatıs 5 ataş topladı.”|“Sanırım çiviyi çekecek.”;“Belki silgiyi çekmez.”;“Bence kalemi çekmeyecek.”|Gözlem, gerçekten gördüğümüz ya da ölçtüğümüz şeydir.|eyes
    Hangi soruyu mıknatısla deney yaparak yanıtlayabiliriz?|“Kalın kartondan da çeker mi?”|“En güzel mıknatıs hangi renktir?”;“Mıknatısı en çok kim sever?”;“Mıknatısa hangi ad yakışır?”|Deneyle ölçebildiğimiz sorulara yanıt buluruz.|lab
    Bir mıknatıs 4 ataş, üst üste konan iki mıknatıs 7 ataş çekti. Ne söylenebilir?|İkisi birlikte daha güçlü çekti|İkisi birbirinin gücünü bitirdi;Tek mıknatıs daha güçlü çekti;Sayı, sonucu hiç değiştirmedi|7 ataş, 4 ataştan çoktur. Birlikte etkileri artmıştır.
    Araya 1 kâğıt konunca ataş çekildi, 60 kâğıt konunca çekilmedi. Neden?|Aradaki kalınlık arttığı için|Kâğıtlar mıknatısı erittiği için;Ataş kâğıda dönüştüğü için;Kâğıtlar beyaz olduğu için|Mıknatıs ile ataş arasındaki uzaklık büyüyünce etki azalır.|memo`), ...dy(`
    +Yanlış çıkan tahmin de bize yeni bir şey öğretir.|Tahminimiz tutmayınca nedenini araştırır ve öğreniriz.`)],

  'fen4-u3-miknatis-dogru-mu': [...sec(`
    Kapı zili, hoparlör ve pusulanın ortak yönü nedir?|İçlerinde mıknatıs bulunması|Hepsinin ses çıkarması;Hepsinin yön göstermesi;Hepsinin tahtadan yapılması|Üç araç da mıknatısın özelliklerinden yararlanır.
    Mıknatıslı bir çantanın iki yanı yaklaştırılınca çanta kapandı. Bu neyi gösterir?|Zıt kutupların birbirini çektiğini|Aynı kutupların birbirini çektiğini;Mıknatısın kumaşı çektiğini;Mıknatısın kutbu olmadığını|Çantanın iki yanındaki mıknatısların zıt kutupları karşı karşıya gelir.
    Maglev treni raya değmeden nasıl ilerleyebilir?|Mıknatıslar treni iterek havada tutar|Trenin altındaki balonlar onu kaldırır;Rayların altındaki su treni taşır;Rüzgâr treni yukarıda tutar|Mıknatısların itme ve çekme kuvveti treni rayın üstünde tutar.|train
    Banka kartını güçlü bir mıknatısın yanında tutarsak ne olabilir?|Kart bozulabilir|Kart mıknatısı eritir;Kart daha hızlı çalışır;Kartın rengi koyulaşır|Kartın manyetik şeridindeki bilgiler silinebilir.
    İki mıknatıs birbirini itiyordu, birini ters çevirince yapıştılar. Neden?|Zıt kutuplar karşı karşıya geldi|Mıknatıslardan biri ısındı;Kutuplardan biri yok oldu;Mıknatıslar hafifledi|N ile S karşı karşıya gelince çekme görülür.
    “Serbestçe dönen pusula ibresinin bir ucu hep … gösterir.” Boşluğa ne gelir?|kuzeyi|gökyüzünü;en yakın evi;Güneş’i|Pusulanın ibresi kuzey ve güney doğrultusunda durur.
    Eski denizciler bulutlu gecelerde yönlerini hangi araçla bulurdu?|Pusula|Termometre;Büyüteç;Terazi|Yıldızlar görünmese de pusula yönü gösterir.|ship
    Atık tesisindeki mıknatıs, plastik şişeleri neden ayıramaz?|Plastiği çekmediği için|Şişeler çok renkli olduğu için;Şişeler çok hafif olduğu için;Mıknatıs ıslandığı için|Mıknatıs demir içeren atıkları çeker, plastiği çekmez.
    Ucu mıknatıslı tornavida ustaya nasıl kolaylık sağlar?|Vidayı düşürmeden tutar|Vidayı biraz küçültür;Tahtayı tek başına deler;Vidayı parlak renge boyar|Demir vida mıknatıslı uca tutunur.|tools`), ...sira(`
    Hurdalıkta demirlerin mıknatısla ayrılmasını sırala.|Mıknatıs hurda yığınına yaklaşır > Demir parçalar ona tutunur > Demirler ayrı bir yere taşınır > Demirler eritilmeye gönderilir|Mıknatıs demiri çeker, plastik ve cam parçalar yığında kalır.|magnet`), ...dy(`
    +Mıknatıslı oyuncakları bilgisayardan uzak tutmalıyız.|Mıknatıs elektronik aletlerin çalışmasını bozabilir.
    -Mıknatıs, araya ince bir kumaş girince ataşı çekemez.|Mıknatısın etkisi ince kumaştan geçer.`)],
}
