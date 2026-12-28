/** 4. SINIF FEN BİLİMLERİ · 5. ünite ek soruları: aydınlatma, ışık kirliliği, ses teknolojileri (sınırlar: docs/meb-kitaplar/analiz/fen-bilimleri-4.md) */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const FEN4U5: Record<string, Gen[]> = {
  'fen4-u5-zaman-tuneli': [...sira(`
    Plaktan müzik dinleme adımlarını sırala.|Plak gramofona yerleştirilir > İğne dönen plağın üstüne konur > İğne plaktaki izlerle titreşir > Gramofonun hunisinden ses gelir|Gramofon, plaktaki izleri yeniden sese çevirir.|music
    Müziğin saklandığı araçları eskiden yeniye sırala.|Plak > Kaset > CD > USB bellek|Her yeni araç daha çok müziği daha küçük yere sığdırdı.|music
    Elde taşınan ışık kaynaklarını eskiden yeniye sırala.|Meşale > Mum > El feneri > Telefon ışığı|Önce ateşli, sonra elektrikli kaynaklar kullanıldı.|fire
    Bir evin ışığının yıllar içindeki değişimini sırala.|Odada gaz lambası yakılır > Eve elektrik bağlanır > Tavana akkor ampul takılır > Ampul LED lambayla değiştirilir|Önce yakılan araçlar, sonra elektrikli ve tasarruflu lambalar kullanıldı.|house
    Aynı ışığı veren lambaları çok elektrik harcayandan az harcayana sırala.|Akkor ampul > Floresan lamba > LED lamba|Teknoloji geliştikçe lambalar daha az enerji harcar oldu.|bulb
    Fonografla ses kaydetme adımlarını sırala.|Huniye doğru konuşulur > Ses iğneyi titreştirir > İğne silindire iz bırakır > Kaydedilen ses dinlenir|Fonograf, sesi silindirin üstündeki izlerle saklardı.|speaker
    Eskiden bir kandilin nasıl yakıldığını sırala.|Kaba yağ konur > Fitil yağın içine yerleştirilir > Fitilin ucu yakılır > Kandil çevreyi aydınlatır|Kandil, yağın fitilde yanmasıyla ışık verir.|candle
    Edison’ın ampul denemelerini sırala.|İnce bir teli dener > Tel çok çabuk yanıp biter > Başka malzemeleri dener > Uzun süre yanan ampulü yapar|Edison yılmadan pek çok malzeme denemiştir.|bulb2`), ...sec(`
    Kandil, gaz lambası ve mumun ortak yönü nedir?|Bir maddeyi yakarak ışık vermeleri|Pille çalışarak ışık vermeleri;Düğmeye basınca ışık vermeleri;Güneş ışığını toplayıp saklamaları|Üçü de yağ, gaz yağı ya da mum yakarak aydınlatır.
    Kandilden ampule geçilmesi evlere hangi kolaylığı getirdi?|Dumansız ve güçlü ışık|Daha çok is ve duman;Daha sık yağ doldurma işi;Daha çabuk sönen ışık|Ampul yanarken duman çıkarmaz ve daha güçlü aydınlatır.|house
    Gece elektrik kesildi. Evde en güvenli ışık kaynağı hangisidir?|El feneri|Meşale;Gaz lambası;Mum|El fenerinde ateş yoktur, yangın tehlikesi oluşturmaz.
    Teknolojik araçlar neden zamanla değişir?|İhtiyaçlar ve bilgi arttığı için|Eski araçlar hep kaybolduğu için;Herkes aynı rengi sevdiği için;Yeni araçlar daha ağır olduğu için|İnsanlar öğrendikçe daha kullanışlı araçlar geliştirir.|gear
    Gramofondan dijital müzik çalara geçilince ne değişti?|Araç küçüldü, şarkı sayısı arttı|Araç büyüdü, şarkı sayısı azaldı;Müzik yalnızca evde dinlenir oldu;Müzik dinlemek için ateş gerekti|Dijital çalarlar cebe sığar ve binlerce şarkı saklayabilir.
    Bir kasete 20 şarkı sığıyorsa 100 şarkı için kaç kaset gerekir?|5|2;10;80|100 ÷ 20 = 5 kaset gerekir. Bugün hepsi tek belleğe sığar.|numbers
    Ateşi henüz kullanmayan insanlar geceleri en çok hangi ışıktan yararlanırdı?|Ay ışığından|Mum ışığından;Fener ışığından;Lamba ışığından|Ay ışığı gökyüzünden gelir, insan yapımı bir araç gerekmez.|fullmoon
    Telefon icat edilmeden önce uzaktaki birine nasıl haber gönderilirdi?|Mektupla|Televizyonla;E-postayla;Görüntülü aramayla|Mektup, telefondan çok daha eski bir haberleşme yoludur.|memo
    200 yıl önceki bir evde hangisi bulunamazdı?|LED masa lambası|Mum;Kandil;Yağ ve fitil|O dönemde evlerde elektrikli lamba yoktu.|hourglass2`), ...dy(`
    -Eski aydınlatma araçlarının hiçbiri bugün kullanılmaz.|Mum gibi bazı eski araçları bugün de ara sıra kullanırız.
    +Bir buluş, daha sonraki buluşlara yol açabilir.|Akkor ampulden sonra floresan ve LED lambalar geliştirildi.`)],

  'fen4-u5-aydinlatma': [...sec(`
    Hangisi doğal bir ışık kaynağıdır?|Yıldızlar|El feneri;Mum;Sokak lambası|Yıldızlar ışıklarını kendileri yayar, insan yapımı değildir.
    Hiç ışık olmayan bir odada eşyaları neden göremeyiz?|Görmek için ışık gerektiği için|Eşyalar karanlıkta yok olduğu için;Gözlerimiz gece uyuduğu için;Eşyaların rengi silindiği için|Eşyadan gözümüze ışık gelmezse onu göremeyiz.|eyes
    Apartman merdiveni için en tasarruflu aydınlatma hangisidir?|Yalnızca biri geçince yanan lamba|Gece gündüz hiç sönmeden yanan lamba;Güneş doğunca yanan lamba;Her basamakta güçlü lamba|Gerekmediğinde sönen lamba elektriği boşa harcamaz.
    Yatak odası ile ameliyathanenin aydınlatması neden aynı değildir?|Yapılan işler farklıdır|Duvarları aynı renktedir;Kapıları farklı yöndedir;Biri daha üst kattadır|Dikkat isteyen işlerde daha güçlü ışık gerekir.|hospital
    Akkor ampul 1 yıl, LED lamba 15 yıl dayansın. 15 yılda bir LED yerine kaç akkor ampul gerekir?|15|1;5;30|Her yıl bir akkor ampul gerekir, 15 yılda 15 ampul eder.|bulb2
    Okuma lambasının ışığı nereye düşmelidir?|Kitabın üstüne|Gözlerimizin içine;Odanın tavanına;Kapının arkasına|Işık göze değil, bakılan yere yönelmelidir.|openbook
    Akşam televizyon izlerken oda nasıl olmalıdır?|Hafifçe aydınlık|Zifiri karanlık;Göz alacak kadar parlak;Yalnızca mumla aydınlık|Karanlıkta ekrana bakmak gözleri yorar.|television
    Evin aydınlatması için hangi öneri yanlıştır?|Küçük odaya çok güçlü lamba takmak|Gündüz perdeleri sonuna dek açmak;Lambaların tozunu sık sık almak;Çalışılan masaya ışık koymak|Gereğinden güçlü ışık gözü rahatsız eder ve elektrik harcar.
    Duvarları açık renge boyanan oda neden daha aydınlık görünür?|Açık renk ışığı çok yansıtır|Açık renk kendisi ışık üretir;Açık renk ışığı yutar;Açık renk lambayı büyütür|Işık açık renkli yüzeylerden daha çok yansır.|palette`), ...sira(`
    Akşam ders çalışmaya hazırlık adımlarını sırala.|Hava kararmaya başlar > Masa lambasını yak > Işığı deftere yönelt > İşin bitince lambayı kapat|Işığı ihtiyaç duyunca yakar, işimiz bitince söndürürüz.|pencil`), ...dy(`
    +Araba farları gece yolculuklarını daha güvenli yapar.|Farlar yolu aydınlatır ve aracın görülmesini sağlar.
    -Ampul hiç enerji harcamadan ışık verir.|Ampul ışık verirken elektrik enerjisi harcar.`)],

  'fen4-u5-isik-kirliligi': [...sec(`
    Kumsaldaki güçlü ışıklar, yumurtadan çıkan deniz kaplumbağalarını nasıl etkiler?|Denize değil, ışığa yönelirler|Denizde daha hızlı yüzmeye başlarlar;Yumurtaya geri dönerler;Kabukları renk değiştirir|Yavrular parlak yöne gider. Işıklar onları denizden uzaklaştırır.|turtle
    Bir belediyenin hangi kararı ışık kirliliğini artırır?|Boş otoparkı sabaha dek aydınlatmak|Lambalara siperlik taktırmak;Kullanılmayan tabelaları söndürmek;Sarı ve yumuşak ışık seçmek|Kimsenin kullanmadığı yeri aydınlatmak gereksiz ışıktır.
    Işık kirliliğini karşılaştırmak için öğrenciler hangi gözlemi yapabilir?|Farklı yerlerde yıldız saymak|Gündüz bulutları saymak;Sokaktaki ağaçları ölçmek;Bahçede kuş sesi dinlemek|Işık kirliliği arttıkça görünen yıldız sayısı azalır.|telescope
    Bütün gece güçlü lamba altında kalan bir ağaçta ne görülebilir?|Yapraklarını geç dökebilir|Kökleri havaya çıkabilir;Yıldızlara doğru uzar;Bir gecede meyve verir|Sürekli ışık alan bitkiler mevsimleri karıştırabilir.|tree
    Penceresine reklam panosunun ışığı vuran birinde hangi sorun görülebilir?|Uykusu bölünebilir|Boyu kısalabilir;Kulağı ağrıyabilir;Saçı dökülebilir|Geceleyin odaya giren ışık iyi uyumayı zorlaştırır.|bed
    Hangisi ışık kirliliğine örnek değildir?|Ders için masa lambası yakmak|Projektörü gökyüzüne tutmak;Boş mağazayı gece aydınlatmak;Evin dışını sabaha dek aydınlatmak|Işığı gerektiği yerde ve gerektiği kadar kullanmak kirlilik değildir.
    Gece uyurken odana sokaktan güçlü ışık giriyor. Ne yapmalısın?|Perdeyi kapatmalıyım|Masa lambasını da yakmalıyım;Pencereyi sonuna dek açmalıyım;Yatağımı ışığa yaklaştırmalıyım|Perde dışarıdaki ışığı keser, daha rahat uyuruz.|bed
    Uzaydan gece çekilen fotoğraflarda büyük şehirler parlak görünür. Bu neyi gösterir?|Işığın bir bölümü göğe gidiyor|Şehirlerde Güneş gece doğuyor;Şehirler yıldızlara daha yakın;Binalar geceleri büyüyor|Yukarı giden ışık yeri aydınlatmaz, boşa harcanır.|satellite
    “Işığı doğru yerde, doğru zamanda ve … kullanmalıyız.” Boşluğa hangisi gelir?|gerektiği kadar|bütün gece boyunca;en güçlü biçimde;gökyüzüne doğru|Fazla ışık hem kirlilik hem israftır.`), ...oku('Kısılan Işıklar||Çınar’ın kasabasında bir cumartesi gecesi sokak ışıkları bir saatliğine kısıldı. Herkes parkta toplandı. Gözler karanlığa alışınca, şehir ışığında seçilemeyen yüzlerce yıldız belirdi. Belediye bu geceden sonra vitrin ışıklarının gece yarısı söndürülmesine karar verdi.', `
    Işıklar kısılınca parktakiler ne gördü?|Çok sayıda yıldız|Renkli bir gökkuşağı;Doğan Güneş;Uçan balonlar|Çevre kararınca gökyüzündeki soluk ışıklar da seçilir.
    Belediyenin aldığı karar neyi sağlar?|Gereksiz ışık ve israf azalır|Vitrinler daha çok elektrik harcar;Yıldızlar daha az görünür;Sokaklar tümüyle kapanır|Gece yarısından sonra boşa yanan ışıklar söner.`), ...dy(`
    -Işık kirliliği, yere atılan çöplerden oluşur.|Işık kirliliği, ışığın yanlış ve fazla kullanılmasıdır.`)],

  'fen4-u5-ses-teknolojisi': [...sec(`
    Büyük bir konserde en arkadakiler şarkıyı nasıl duyar?|Hoparlörler sesi güçlendirir|Şarkıcı arkalara doğru koşar;Stetoskoplar sesi yayar;Işıklar sesi taşır|Mikrofonun aldığı ses, hoparlörlerden güçlü biçimde yayılır.|guitar
    Evde davul çalan Rüzgâr, komşularını rahatsız etmemek için ne yapabilir?|Odasını sesi emen köpükle kaplatır|Pencereleri sonuna kadar açar;Davula daha sert vurur;Davulun yanına büyük hoparlör koyar|Yalıtım malzemeleri sesin dışarı yayılmasını azaltır.|drum
    Köyün yaşlı masalcısının sesini yıllar sonra da dinlemek isteyen biri ne yapmalıdır?|Sesini kaydetmeli|Sesini megafonla yaymalı;Masalı dinleyip unutmalı;Odaya yalıtım yapmalı|Ses kayıt araçları sesleri uzun yıllar saklar.|microphone
    İtfaiye sireninin çok güçlü olması ne sağlar?|Araçlar duyup yol açar|İtfaiyeciler dinlenir;Yangın kendiliğinden söner;Araç daha az yakıt harcar|Yüksek ses bazen hayat kurtaran bir uyarıdır.|firetruck
    Hangisi sağlık alanında kullanılan bir ses aracı değildir?|Megafon|Stetoskop;Ultrason;İşitme cihazı|Megafon kalabalığa seslenmek için kullanılır.
    Kalabalık bir yolun kenarındaki okula gelen gürültüyü ne azaltır?|Araya sık ağaçlar dikmek|Okulun pencerelerini açmak;Bahçeye hoparlör koymak;Yolu daha da genişletmek|Ağaçlar sesin bir bölümünü tutar.|school
    Şenlikte hoparlörün dibindesin, kulağın ağrımaya başladı. Ne yaparsın?|Uzaklaşıp sessiz bir yere geçerim|Hoparlöre daha çok yaklaşırım;Sesin açılmasını isterim;Ağrı geçsin diye bağırırım|Şiddetli sesten uzaklaşmak kulağımızı korur.|ear
    Otobüste video izlerken çevreni rahatsız etmemek için hangisini kullanırsın?|Kulaklık|Hoparlör;Megafon;Mikrofon|Kulaklıkla sesi yalnızca sen duyarsın.|bus`), ...sira(`
    Sesleri en hafiften en şiddetliye sırala.|Fısıltı > Normal konuşma > Elektrik süpürgesi > Kalkan uçağın motoru|Uçak motoru gibi çok şiddetli sesler kulağa zarar verir.|speaker
    Telefonla konuşurken olanları sırala.|Ahizeye konuşuruz > Telefon sesi elektriğe çevirir > Elektrik uzağa iletilir > Karşıdaki kişi sesimizi duyar|Telefon sesimizi çok uzaklara ulaştırır.|telephone`)],

  'fen4-u5-tekno-dogru-mu': [...sec(`
    Işık ve ses araçlarıyla ilgili hangi bilgi yanlıştır?|Stetoskop iç organların resmini çeker|El feneri pilin enerjisiyle çalışır;Hoparlör sesin şiddetini artırır;Kulaklık sesi yalnızca bize duyurur|Stetoskopla kalp ve akciğer sesleri dinlenir.
    Komşularımıza saygı için gece geç saatte hangisini çalıştırmamalıyız?|Elektrik süpürgesini|Masa lambasını;Gece lambasını;Dijital saati|Elektrik süpürgesi gürültü çıkarır, insanların uykusunu böler.|sleepy
    Güneşli günlerde neden güneş gözlüğü takarız?|Gözümüzü parlak ışıktan korur|Gözümüzün rengini koyulaştırır;Güneş’i daha yakın gösterir;Güneş ışığını daha çok parlatır|Çok parlak ışık gözümüze zarar verebilir.|sunglasses
    Sürekli gürültülü bir sınıfta çalışan öğrencilerde en çok ne görülür?|Dikkat dağınıklığı|Daha hızlı öğrenme;Daha iyi işitme;Daha uzun boy|Gürültü yorar ve dikkati dağıtır.|openbook
    Yangın alarmı neden hem ses çıkarır hem ışık yakar?|Duyamayanlar da fark etsin diye|Ses daha çabuk bitsin diye;Yangın ışıkla sönsün diye;Alarm daha süslü olsun diye|İki uyarı birlikte olunca daha çok kişi tehlikeyi anlar.
    Yaya geçidindeki sesli uyarı en çok kime kolaylık sağlar?|Görme engellilere|Sürücülere;Bisikletlilere;Kuşlara|Işığı göremeyen kişi, geçiş zamanını sesten anlar.|trafficlight
    Çok gürültülü bir fabrika için en uygun yer neresidir?|Evlerden uzak bir bölge|Hastanenin hemen yan tarafı;Okulun arka bahçesi;Apartmanların arası|Yerleşim yerlerinden uzak fabrika insanları rahatsız etmez.|factory
    Çok parlak bir ışığın altında kitap okumak gözlerimizi nasıl etkiler?|Yorar ve rahatsız eder|Dinlendirir ve güçlendirir;Rengini değiştirir;Daha uzağı gösterir|Işığın azı da fazlası da gözümüzü yorar.|openbook
    Televizyonu en doğru nasıl izleriz?|Uzaktan ve kısık sesle|Çok yakından ve yüksek sesle;Çok yakından ve kısık sesle;Uzaktan ve çok yüksek sesle|Uzaklık gözümüzü, kısık ses kulağımızı korur.|television`), ...sira(`
    “Okulumuzda gürültüyü azaltalım” projesinin adımlarını sırala.|Gürültülü yerleri belirle > Nedenlerini araştır > Çözüm önerisi bul > Uygula ve sonucu gözle|Önce sorunu anlar, sonra çözüm deneriz.|school`), ...dy(`
    +Arabada müziği çok yüksek sesle açmak ses kirliliğine yol açar.|Yüksek ses çevredeki insanları rahatsız eder.
    -Işık ne kadar güçlüyse o kadar iyi görürüz.|Aşırı ışık gözü kamaştırır ve görmeyi zorlaştırır.`)],
}
