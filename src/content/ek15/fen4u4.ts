/** 4. SINIF FEN BİLİMLERİ · 4. ünite ek soruları: maddenin özellikleri, ölçme, hâller, karışımlar (sınırlar: docs/meb-kitaplar/analiz/fen-bilimleri-4.md) */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN4U4: Record<string, Gen[]> = {
  'fen4-u4-kutle-hacim': [...sec(`
    1 kg pamuk ile 1 kg demir için hangisi doğrudur?|Kütleleri eşittir|Demirin kütlesi büyüktür;Pamuğun kütlesi büyüktür;Kapladıkları yer eşittir|İkisi de 1 kilogramdır. Pamuk daha çok yer kaplar.|balance
    3 kg 250 g un kaç gramdır?|3250|325;3025;30250|3 kg 3000 gramdır, 250 gram eklenince 3250 gram olur.
    Bir kutu bisküvinin brüt kütlesi 1100 g, net kütlesi 900 g. Darası kaç gramdır?|200|2000;900;100|Dara, brüt ile net kütlenin farkıdır: 1100 − 900 = 200.|cookie
    120 mL suya 3 özdeş bilye atılınca su 150 mL’ye çıktı. Bir bilyenin hacmi kaç mL’dir?|10|30;50;150|Üç bilyenin hacmi 30 mL, birinin hacmi 30 ÷ 3 = 10 mL olur.
    1 litrelik süt kutusunda kaç mililitre süt vardır?|1000|10;100;500|1 litre 1000 mililitredir.|milk
    2 L limonata 250 mL’lik bardaklara doldurulacak. Kaç bardak dolar?|8|4;6;10|2 L 2000 mL eder. 2000 ÷ 250 = 8 bardak.|lemon
    Hangisinin kütlesini gramla söylemek daha uygundur?|Bir silginin|Bir ineğin;Bir çuval patatesin;Bir otomobilin|Hafif cisimler gramla, ağır cisimler kilogramla ifade edilir.
    Ağzına kadar su dolu kaba taş bırakılınca su neden taşar?|Taş suyun içinde yer kaplar|Taş, suyu ısıtarak çoğaltır;Taş suyu emip şişer;Taşın rengi suya geçer|Taş kendi hacmi kadar suyun yerini alır.|bowl
    Terazinin sol kefesinde 1 kg 500 g, sağ kefesinde 1 kg var. Denge için sağa ne eklenir?|500 g|50 g;1 kg;1 kg 500 g|İki kefenin eşit olması için 500 g daha gerekir.|balance`), ...dy(`
    -Bir maddenin kapladığı yer kilogramla ölçülür.|Kapladığı yer hacimdir. Sıvılarda litre ve mililitre kullanılır.
    +Oyun hamurunun şekli değişince kütlesi değişmez.|Parça koparmadıkça hamurun miktarı aynı kalır.`)],

  'fen4-u4-olcme-adimlari': [...sira(`
    Eşit kollu terazide elma tartma adımlarını sırala.|Boş kefelerin dengesine bak > Elmaları bir kefeye koy > Öbür kefeye kütleler ekle > Denge kurulunca kütleleri topla|Kefeler dengelenince iki yanın kütlesi eşittir.|balance
    Ilık suyun sıcaklığını ölçme adımlarını sırala.|Termometreyi suya daldır > Göstergenin durmasını bekle > Değeri göz hizasından oku > Sonucu birimiyle yaz|Gösterge durmadan okunan değer yanlış olabilir.|thermometer
    Paketleri hafiften ağıra sırala.|75 g çay > 500 g makarna > 1 kg şeker > 1 kg 200 g un|1 kg 1000 gramdır. Hepsini grama çevirip karşılaştırırız.|package
    İçindeki sıvısı az olandan çok olana sırala.|200 mL bardak > 500 mL şişe > 1 L süt kutusu > 5 L su bidonu|1 L 1000 mL’dir, 5 L ise 5000 mL eder.|bottle
    Yerinde durmayan bir kediyi tartma adımlarını sırala.|Önce yalnız başına tartıl > Kediyi kucağına al > İkiniz birlikte tartılın > Büyük değerden küçüğü çıkar|İki ölçüm arasındaki fark kedinin kütlesidir.|cat
    Buz yapma adımlarını sırala.|Kalıba su doldur > Kalıbı dondurucuya koy > Suyun ısı verip donmasını bekle > Buzları kalıptan çıkar|Su ısı verince katı hâle geçer.|ice
    Sıcaklığı düşük olandan yüksek olana sırala.|Buzluktaki buz > Buzdolabındaki süt > Odadaki su > Kaynayan su|Buz en soğuk, kaynayan su en sıcaktır.|thermometer2
    Sıcak süt soğuk su dolu kapta soğutuluyor. Olanları sırala.|Süt şişesi soğuk suya konur > Süt ısı verir, su ısı alır > Süt soğur, su biraz ılır > Sıcaklıkları eşitlenir|Isı, sıcak maddeden soğuk maddeye geçer.|milk`), ...sec(`
    Dereceli kaptaki suyun seviyesi nasıl okunur?|Göz hizasından bakılarak|Kap yana eğilerek;Kabın dibinden bakılarak;Kap hızla sallanarak|Yukarıdan ya da aşağıdan bakmak yanlış okumaya yol açar.|eye
    Taşı suya atan Ali, ilk su seviyesini yazmayı unuttu. Hangi sorunu yaşar?|İki seviyenin farkını bulamaz|Taşı sudan çıkaramaz;Suyun rengini göremez;Taşın kütlesini artıramaz|Hacim, son ve ilk seviyenin farkından bulunur.|rock
    Taş, dereceli kaba neden yavaşça bırakılır?|Su dışarı sıçramasın diye|Taş suda erisin diye;Su daha çok ısınsın diye;Taş yüzeyde kalsın diye|Sıçrayan su, ölçümün yanlış çıkmasına yol açar.
    Boş kabı tartmayı unutan biri, dolu kabı tartınca neyi öğrenir?|Yalnızca brüt kütleyi|Yalnızca net kütleyi;Yalnızca darayı;Sıvının sıcaklığını|Net kütle için dara da bilinmelidir.|scale
    Terazinin kefeleri boşken biri aşağıda duruyor. Ne yapılmalıdır?|Tartmadan önce dengelenmelidir|Ağır cisim yukarıdaki kefeye konmalı;Ölçüm olduğu gibi yapılmalı;Kefelerden biri çıkarılmalı|Dengesiz terazi yanlış sonuç verir.
    Su seviyesi 65 mL’den 90 mL’ye çıktı. Cismin hacmini bulmak için hangi işlem yapılır?|90 − 65|90 + 65;65 + 65;90 + 90|Fark, cismin hacmini verir: 90 − 65 = 25 mL.|numbers
    Küp şekerin hacmini neden suya atarak doğru ölçemeyiz?|Şeker suda çözünür|Şeker çok beyazdır;Şeker çok serttir;Şeker suyu dondurur|Şeker suya karışıp dağıldığı için ölçüm doğru olmaz.
    Aynı topu tartan iki öğrenci 510 g ve 900 g buldu. Ne yapmalılar?|Ölçümü tekrarlamalılar|Büyük olanı seçmeliler;İki sayıyı toplamalılar;Topu değiştirmeliler|Sonuçlar çok farklıysa birinde hata vardır, yeniden ölçülür.|ball
    Suda yüzen tahta küpün hacmi ölçülürken ne yapılmalıdır?|Küpün tamamı suya batırılmalı|Küp suyun üstünde bırakılmalı;Küpün yarısı kesilmeli;Küp önce boyanmalı|Suyun dışında kalan bölüm ölçüme katılmaz.|wood`), ...dy(`
    +Ölçüm sonucunu yazarken birimini de belirtmeliyiz.|Yalnızca 50 yazarsak gram mı, mililitre mi olduğu anlaşılmaz.`)],

  'fen4-u4-kati-sivi-gaz': [...sec(`
    Bisiklet lastiğini dolduran madde için hangisi doğrudur?|Gazdır, lastiğin her yerine yayılır|Sıvıdır, lastiğin altında toplanır;Katıdır, şeklini hep korur;Madde değildir, yer kaplamaz|Lastiğin içinde hava vardır, hava bir gazdır.|bicycle
    Su, mutfakta hangi durumda gaz hâline geçer?|Çaydanlıkta kaynarken|Buz kalıbında beklerken;Musluktan akarken;Buzdolabında dururken|Isı alan su buharlaşarak gaz hâline geçer.
    Elif’in notlarından hangisi hatalıdır?|Bal katıdır, çünkü yavaş akar|Süt sıvıdır, çünkü akar;Taş katıdır, çünkü şekli bellidir;Hava gazdır, çünkü yayılır|Bal yavaş aksa da konduğu kabın şeklini alır, sıvıdır.|notebook
    Mumdan akan sıcak damla tabakta sertleşti. Mum için ne söylenir?|Yalnızca hâli değişti|Cama dönüştü;Suya dönüştü;Hep sıvı kaldı|Isı veren sıvı mum katılaşır ama yine mumdur.|candle
    Kovadaki suyun üstünde buz parçaları yüzüyor. Kovada suyun hangi hâlleri var?|Katı ve sıvı|Yalnızca sıvı;Yalnızca katı;Yalnızca gaz|Buz suyun katı hâli, altındaki su ise sıvı hâlidir.|ice
    Hangi iki madde oda sıcaklığında aynı hâldedir?|Sirke ve ayçiçek yağı|Sirke ve tuğla;Tuğla ve hava;Hava ve ayçiçek yağı|Sirke de ayçiçek yağı da akar, ikisi de sıvıdır.
    Kapalı bir kutuda ne olduğunu bilmiyorsun. Salladıkça “şıp şıp” diye çalkalanıyor. İçinde hangisi olabilir?|Portakal suyu|Tahta küp;Yün yumak;Demir bilye|Çalkalanıp yer değiştiren madde sıvıdır.
    Maden suyu şişesini açınca yükselen kabarcıklar hangi hâldedir?|Gaz|Katı;Sıvı|Kabarcıkların içinde gaz vardır, bu yüzden yukarı çıkıp havaya karışır.|glassbottle
    Hangi üçlüde sırasıyla bir katı, bir sıvı ve bir gaz vardır?|Tuğla, sirke, hava|Buz, taş, su;Süt, su, hava;Demir, tahta, cam|Tuğla katı, sirke sıvı, hava gazdır.
    Pirinç bir kaptan ötekine akarak boşalır. Buna rağmen neden katıdır?|Her tanesinin belirli şekli vardır|Pirinç suda haşlandığı için;Pirincin rengi beyaz olduğu için;Pirinç torbada satıldığı için|Taneler tek tek şeklini korur, bu yüzden pirinç katıdır.`), ...sira(`
    Hâlleri verilen sıraya göre diz: önce katı, sonra sıvı, en son gaz.|Cam şişe > Elma sirkesi > Balondaki hava|Şişe katı, sirke sıvı, hava gazdır.|testtube`), ...dy(`
    -Havası boşalan top ile şişkin topun kütlesi eşittir.|Havanın da kütlesi vardır, şişkin top biraz daha ağırdır.
    -Bütün gazları renklerinden tanıyabiliriz.|Hava gibi birçok gaz renksizdir, gözle görülmez.
    +Cam bir katıdır, çünkü belirli bir şekli vardır.|Cam bardak hangi rafa konursa konsun şekli değişmez.`)],

  'fen4-u4-hal-ozellikleri': [...sec(`
    Bir bardak su geniş bir tabağa dökülürse suyun hacmi nasıl değişir?|Aynı kalır|Artar;Azalır;Sıfır olur|Sıvının şekli değişir ama miktarı ve hacmi değişmez.|glass
    Meyve suyu yıldız biçimli kalıba dökülüp donduruldu. Neden yıldız biçimini aldı?|Sıvılar kabının şeklini alır|Katılar her kaba akar;Meyve suyu hep yıldızdır;Buz kalıbı eritir|Kalıba dolan sıvı, donunca o şekilde katılaşır.|star
    Eriyen çikolata buzdolabında yeniden katılaştı. Bu neyi gösterir?|Hâl değişiminin geri dönebildiğini|Çikolatanın yok olduğunu;Çikolatanın gaza dönüştüğünü;Buzdolabının ısı verdiğini|Madde ısı alınca erir, ısı verince yeniden katılaşır.|chocolate
    Sıcak çaya soğuk bir kaşık konunca ne olur?|Kaşık ısınır, çay biraz soğur|Kaşık soğur, çay ısınır;İkisi de aynı anda soğur;İkisi de aynı anda ısınır|Sıcak çay ısı verir, soğuk kaşık ısı alır.
    “Isı, sıcak maddeden … maddeye geçer.” Boşluğa hangisi gelir?|soğuk|ağır;büyük;parlak|Isı alışverişi sıcaklıklar eşitlenene kadar sürer.
    Aynı iki buzdan biri güneşte, biri gölgede. Hangisi önce erir, neden?|Güneşteki, daha çok ısı alır|Gölgedeki, daha çok ısı alır;Güneşteki, ısı verir;Gölgedeki, ısı verir|Buzun erimesi için ısı alması gerekir.|ice
    Islak çamaşırlar hangi günde en geç kurur?|Soğuk ve rüzgârsız günde|Çok sıcak ve rüzgârlı günde;Sıcak ve güneşli günde;Ilık ve rüzgârlı günde|Sıcaklık ve rüzgâr buharlaşmayı hızlandırır.|tshirt
    Elimize dökülen kolonya bizi neden serinletir?|Buharlaşırken elimizden ısı alır|Donarken elimize ısı verir;Erirken elimizi ıslatır;Katılaşırken elimizi örter|Sıvılar buharlaşırken çevresinden ısı alır.|hand
    Hangi özellik katı, sıvı ve gazların üçünde de vardır?|Kütlesi ve hacmi olması|Belirli bir şekli olması;Kaptan kaba akması;Kolayca sıkıştırılması|Üçü de maddedir ve her maddenin kütlesi ve hacmi vardır.`), ...sira(`
    Dondurulmuş çorbanın ısıtılmasını sırala.|Çorba dondurucuda katıdır > Tencerede ısı almaya başlar > Eriyip sıvı hâle gelir > Kaynarken buhar çıkarır|Isı alan madde önce erir, sonra buharlaşır.|bowl`), ...dy(`
    -Su donunca başka bir maddeye dönüşür.|Buz da sudur, yalnızca hâli değişmiştir.
    +Sıvıların belirli bir hacmi vardır, belirli bir şekli yoktur.|Sıvı, konduğu kabın şeklini alır ama hacmi değişmez.`)],

  'fen4-u4-saf-karisim': [...sec(`
    Tuz suda karışınca görünmez oldu. Tuzun hâlâ orada olduğunu nereden anlarız?|Suyun tuzlu tadından|Suyun kokusuz olmasından;Suyun azalmasından;Bardağın rengi değişince|Karışımdaki maddeler özelliğini korur, tuz tadını suya verir.
    Bahçe toprağı neden bir karışımdır?|Kum, kil ve çakıl içerir|Rengi kahverengidir;Yerin üstünde bulunur;Üstünde ot yetişir|Toprakta birbirinden farklı birçok madde bir aradadır.|plant
    Fındık ile kuru üzüm karıştırıldı. Fındığın tadı neden değişmedi?|Karışımda maddeler özelliğini korur|Fındık üzüme dönüştüğü için;Üzümün tadı olmadığı için;Karışım saf madde olduğu için|Karışımı oluşturan maddeler kendi özelliklerini kaybetmez.
    Saf altın bir kolye eritilip yüzük yapılırsa yüzük için ne söylenir?|Yine saf altındır|Karışıma dönüşmüştür;Gümüş olmuştur;Demire dönüşmüştür|Şekil değişse de madde aynı kalır.|crown
    Hangisi karışımların özelliklerinden değildir?|Tek çeşit maddeden oluşmak|En az iki madde içermek;Bileşenlerine ayrılabilmek;Katı ya da sıvı olabilmek|Tek çeşit maddeden oluşanlara saf madde denir.
    Şekerli çayı karışım yapan nedir?|Birden çok madde içermesi|Sıcak içilmesi;Renginin koyu olması;İnce belli bardakta durması|Çayda su, çay ve şeker bir aradadır.|teapot
    Aynı meyvelerden Aslı bol elmalı, Bora bol muzlu meyve salatası yaptı. Ne söylenebilir?|İkisi de karışımdır|İkisi de saf maddedir;Yalnızca Aslı’nınki karışımdır;Yalnızca Bora’nınki karışımdır|Karışımdaki maddelerin miktarı farklı olabilir.|banana
    Zeynep’in elinde yalnızca şeker var. Bunu karışıma dönüştürmek için ne yapabilir?|Limon suyuna katabilir|İki eşit parçaya bölebilir;Başka kavanoza koyabilir;Üstüne kapak kapatabilir|Başka bir madde ekleyince karışım oluşur.|jar`), ...sira(`
    Bir karışım olan ayranı yapma adımlarını sırala.|Kâseye yoğurt koy > Yoğurda su ve tuz ekle > Hepsini iyice çırp > Ayranı bardaklara doldur|Yoğurt, su ve tuz bir araya gelince karışım oluşur.|glass`), ...dy(`
    +Saf madde tek çeşit maddeden oluşur.|Küçük parçalara ayrılsa da aynı madde olarak kalır.`)],

  'fen4-u4-karisim-ayirma': [...sec(`
    Nohut ve pirinç, delikleri yalnızca pirinci geçiren bir elekten geçirildi. Eleğin üstünde ne kalır?|Nohutlar|Pirinçler;Her ikisi;Hiçbir tane|Küçük taneler geçer, deliklerden büyük olanlar üstte kalır.
    Tuzlu su güneşte bekletildi, kapta beyaz taneler kaldı. Ne oldu?|Su buharlaştı, tuz kaldı|Tuz buharlaştı, su kaldı;Su tuza dönüştü;Tuz suyu içti|Suda çözünen tuz, su buharlaştırılarak elde edilir.|sun
    Hangisi süzgeçle ayrılamaz?|Suda çözünmüş şeker|Haşlama suyundaki makarna;Kompostodaki meyve taneleri;Suda ıslatılmış nohut|Çözünen madde süzgecin deliklerinden suyla birlikte geçer.
    Atık tesisinde karışık gelen çöpler neden ayrılır?|Yeniden işlenebilsin diye|Daha ağır olsunlar diye;Renkleri karışsın diye;Yerde daha çok yer kaplasın diye|Türlerine ayrılan atıklar geri dönüşüme gönderilir.|recycle
    Karışım ve ayırma yöntemi eşleştirmelerinden hangisi yanlıştır?|Tuzlu su: eleme|Su ve çakıl: süzme;Un ve demir tozu: mıknatıs;Kum ve iri taş: eleme|Suda çözünen tuz elekle ayrılmaz, su buharlaştırılır.
    Kuru fasulyenin içindeki birkaç taşı ayırmanın en kolay yolu nedir?|Elle ayıklamak|Mıknatıs gezdirmek;Suyunu buharlaştırmak;Dondurucuda bekletmek|Gözle görülen iri parçalar elle ayrılabilir.|hand
    Süzgeçten su geçer ama makarna geçmez. Neden?|Makarna deliklerden büyüktür|Makarna sudan sıcaktır;Makarna süzgeçteki suda çözünür;Makarna mıknatısa tutunur|Süzmede katı ve iri parçalar süzgecin üstünde kalır.
    Kuru yaprak ve çakıl karışımı suya döküldü ve ayrıldı. Hangi farktan yararlanıldı?|Yüzme ve batma farkından|Tat ve koku farkından;Renk ve parlaklık farkından;Mıknatısa tutunma farkından|Yaprak suda yüzer, çakıl dibe batar.|fallenleaf
    Çamurlu su bezden süzülünce berrak göründü. Bu su içilir mi?|Hayır, mikrop kalmış olabilir|Evet, berrak su hep temizdir;Evet, bez mikropları öldürür;Hayır, çünkü rengi yoktur|Süzme iri parçaları ayırır ama mikropları yok etmez.|droplet`), ...sira(`
    Demir tozu, talaş ve kum karışımını ayırma adımlarını sırala.|Demir tozunu mıknatısla al > Kalan karışımı suya dök > Yüzen talaşı topla > Dibe çöken kumu süz|Her adımda maddelerin farklı bir özelliğinden yararlanılır.|magnet`), ...dy(`
    -Bütün karışımlar aynı yöntemle ayrılır.|Yöntem, karışımdaki maddelerin özelliklerine göre seçilir.
    +Demir ataşlar plastik ataşlardan mıknatısla ayrılabilir.|Mıknatıs demiri çeker, plastiği çekmez.`)],

  'fen4-u4-madde-dogru-mu': [...sec(`
    Hangisi madde değildir?|Gölge|Duman;Toz;Buhar|Gölgenin kütlesi ve hacmi yoktur.
    Tahta bir maddedir. Tahtaya şekil verilerek yapılan masaya ne denir?|Cisim|Gaz;Dara;Sıvı|Maddenin şekil verilmiş hâline cisim denir.|wood
    Mutfağa su döküldü. Hangisini seçersin, neden?|Pamuklu bezi, suyu emer|Naylon poşeti, suyu emer;Plastik tabağı, suyu emmez;Folyoyu, çok parlaktır|Suyu kurulamak için suyu emen madde gerekir.|droplet
    Pencere camı için hangi özellik en önemlidir?|Işığı geçirmesi|Suyu emmesi;Suda yüzmesi;Mıknatısa tutunması|Cam ışığı geçirdiği için içerisi aydınlık olur.|house
    Elini yüzüne doğru salladığında hissettiğin esinti neyin madde olduğunu gösterir?|Havanın|Işığın;Sesin;Gölgenin|Hareket eden havayı tenimizde hissederiz.|hand
    Bir öğrencinin yazdıklarından hangisi hatalıdır?|Su donunca kütlesi yok olur|Toprak bir maddedir;Süt, konduğu kabın şeklini alır;Demir suyu emmez|Hâl değişse de maddenin kütlesi yok olmaz.|memo
    Koca bir kütük yüzer, küçücük bir iğne batar. Bundan ne anlarız?|Yüzmek yalnız ağırlığa bağlı değildir|Ağır olan bütün cisimler suda yüzer;Küçük olan bütün cisimler suda batar;Kütüğün kütlesi iğneden küçüktür|Cismin hangi maddeden yapıldığı da önemlidir.|wood
    Kutuplardaki buzullar neden küçülüyor?|Isı alıp eridikleri için|Isı verip dondukları için;Suyu emip kuruduklarından;Kum gibi elendikleri için|Dünya ısındıkça buzullar ısı alır ve erir.|penguin
    Aynı büyüklükte iki kapalı kutudan biri çok daha ağır. Bunun nedeni ne olabilir?|İçlerindeki madde farklıdır|Biri daha koyu renklidir;Ağır olan daha eskidir;Hafif olan daha soğuktur|Aynı hacimdeki farklı maddelerin kütlesi farklı olabilir.|package`), ...sira(`
    Bir kardan adamın başından geçenleri sırala.|Kar toplanıp kardan adam yapılır > Güneş çıkınca ısı alır > Eriyip su birikintisi olur > Su buharlaşıp havaya karışır|Kar ısı alınca önce sıvı, sonra gaz hâle geçer.|snowman`), ...dy(`
    -Kışın üşümemizin nedeni soğuk havanın bize ısı vermesidir.|Tam tersi olur: Vücudumuz soğuk havaya ısı verir.
    +Çelik tencere suyu emmez.|Metaller suyu içine çekmez, su yüzeyde kalır.`)],

  'fen4-u4-oyun-olcu-ustasi': [...sec(`
    Fındık 1 kg 200 g ceviz ile 800 g üzüm aldı. Sepette kaç kilogram yiyecek var?|2 kg|1 kg;3 kg;2 kg 800 g|1200 g ile 800 g toplamı 2000 g, yani 2 kg eder.|basket
    3 L ayranın 500 mL’si içildi. Geriye ne kadar ayran kaldı?|2 L 500 mL|2 L 50 mL;1 L 500 mL;3 L 500 mL|3000 mL’den 500 mL çıkınca 2500 mL kalır.|glass
    Kavanozun darası 300 g, içindeki balın net kütlesi 1 kg 200 g. Brüt kütle nedir?|1 kg 500 g|900 g;1 kg 200 g;1 kg 230 g|Brüt kütle, net kütle ile daranın toplamıdır.|honey
    Su seviyesi A taşıyla 40 mL’den 55 mL’ye, B taşıyla 40 mL’den 70 mL’ye çıktı. Hangisinin hacmi büyüktür?|B taşının|A taşının;İkisi eşittir;Bu bilgiyle bulunamaz|A taşı 15 mL, B taşı 30 mL yer kaplar.|rock
    Terazide sol kefe aşağı indi. Bu neyi gösterir?|Soldaki cismin kütlesi daha büyüktür|Sağdaki cismin kütlesi daha büyüktür;Soldaki cisim daha sıcaktır;İki cismin kütlesi eşittir|Kütlesi büyük olan cismin bulunduğu kefe aşağı iner.|balance
    Fındık’ın ölçü notlarından hangisinde birim yanlış seçilmiştir?|Süt: 2 kilometre|Elma: 150 gram;Su: 3 litre;Un: 1 kilogram|Sütün hacmi litreyle ölçülür, kilometre uzunluk birimidir.|notebook
    Çayın sıcaklığı önce 70, bir süre sonra 40 derece ölçüldü. Neden düştü?|Çay çevresine ısı verdi|Çay çevresinden ısı aldı;Çayın kütlesi arttı;Çay donmaya başladı|Isı veren maddenin sıcaklığı düşer.|teapot`), ...sira(`
    Kavanozları net kütlesi az olandan çok olana sırala.|250 g bal > 400 g reçel > 1 kg turşu > 1 kg 500 g zeytin|1 kg 1000 g, 1 kg 500 g ise 1500 g eder.|jar`)],
}
