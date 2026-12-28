/** 3. SINIF FEN · 1. ünite (Bilimsel Keşif Yolculuğu) ek soruları — FB.3.1.1, FB.3.1.2 (sınırlar: docs/meb-kitaplar/analiz/fen-bilimleri-3.md) */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN3U1: Record<string, Gen[]> = {
  'fen3-u1-hangi-yontem': sec(`
    Nil, eski mahalle haritalarına ve gazetelere bakarak sokağının geçmişini öğrendi. Ne yaptı?|Belge taraması|Deney yapma;Model oluşturma;Tahmin etme|Harita ve gazete birer belgedir. Belgeleri inceleyerek bilgi topladı.|newspaper
    Efe karton ve ipten bir köprü maketi yaptı. Maket ona nasıl yardım eder?|Köprünün yapısını kolayca inceler|Köprüden geçen araçları tek tek sayar;Köprünün yaşını öğrenir;Köprüyü yapanla konuşur|Model, büyük bir şeyi küçük ve basit hâliyle incelememizi sağlar.
    “Kuşlar hangi yemi daha çok sever?” sorusuna kendi verimizle nasıl cevap buluruz?|İki yemden eşit koyar, izleriz|Kuşun resmini boyarız;En pahalı yemi alırız;Sevdiğimiz yemi seçeriz|İki yemi aynı koşulda sunup sonucu izlemek bize veri kazandırır.|bird
    Hangisi deney yapmaya örnektir?|Aynı topu halıda ve taşta yuvarlayıp ölçmek|Topun resmini deftere çizmek;Topun nasıl yapıldığını anlatan bir kitap okumak;Topu kimin aldığını sormak|Deneyde bir şeyi değiştirir, sonucun nasıl değiştiğine bakarız.|ball
    Boşluğu doldur: “Bir arıcıya sorular sorup cevaplarını not almak … yoluyla bilgi toplamaktır.”|iletişim kurma|model oluşturma;deney yapma;tahmin etme|Soru sorup cevap dinlemek iletişim kurmaktır.|bee
    Lina önce gökyüzüne baktı, sonra “Akşama kar yağabilir.” dedi. Hangi iki yöntemi kullandı?|Gözlem ve tahmin|Deney ve belge taraması;Model ve deney;Belge taraması ve iletişim|Gökyüzüne bakmak gözlem, olacağı söylemek tahmindir.|snowflake
    Hangisinde yöntem ile örnek yanlış eşleştirilmiştir?|Model oluşturma: Dergi okumak|Gözlem: Kelebeği izlemek;İletişim: Veterinere soru sormak;Tahmin: “Bence batar.” demek|Dergi okumak belge taramasıdır. Model bir şeyin benzerini yapmaktır.
    Dinozorları canlı görmemiz mümkün değil. Boylarını karşılaştırmak için ne yapabiliriz?|Hamurdan küçük benzerlerini yaparız|Bahçede dinozor ararız;Bir dinozora soru sorarız;Boylarını aklımıza geldiği gibi söyleriz|Göremediğimiz şeyleri model yaparak daha kolay anlarız.|dino
    Umut, dedesinin askerlik günlüğünü okuyarak o yılları araştırıyor. Günlük onun için nedir?|Bir belge|Bir deney;Bir model;Bir tahmin|Günlük, geçmişten bilgi veren yazılı bir belgedir.|notebook
    Berk salyangozu izlerken hangi soruya gözlemle cevap bulamaz?|Dedem çocukken salyangoz sever miydi?|Salyangoz nasıl ilerliyor?;Salyangoz hangi yaprağı yiyor?;Salyangoz günün hangi saatinde saklanıyor?|Dedesinin çocukluğunu izleyemez. Bunu ona sorarak öğrenebilir.|snail
    Sude fasulyelerden birini ışıkta, birini dolapta büyüttü. Bu bir deneydir, çünkü …|değişen koşulun sonucuna baktı|fasulyeleri birine sordu;fasulyenin resmine baktı;fasulyenin benzerini yaptı|Deneyde bir koşulu değiştirip sonucunu karşılaştırırız.|seedling`),

  'fen3-u1-tahmin-gozlem': [...sec(`
    Tahminimizin doğru olup olmadığını nasıl anlarız?|Gözlem ya da deneyle kontrol ederiz|Daha yüksek sesle söyleriz;Çabucak unuturuz;Arkadaşlarımız beğenirse doğru kabul ederiz|Tahmin kontrol edilince bilgiye dönüşür.
    Ada “Bu taş suda batar.” dedi, sonra taşı suya bıraktı ve battığını gördü. Gördüğü an ne yaptı?|Gözlem yaptı|Tahmin etti;Belge taradı;Model yaptı|Taş battığında olanı kendi gözüyle gördü. Bu bir gözlemdir.|stone
    Hangi cümle gözlem yaparken deftere yazılmaz?|Galiba yarın yeni bir yaprak çıkar|Fidanda üç yaprak var;Toprak bugün kuru ve biraz çatlamış;Yaprağın kenarı sarardı|“Galiba” ile başlayan cümle henüz olmamış bir şeyi tahmin eder.|leaf
    Gözlem yaparken hangi soruya cevap aramayız?|Bunu en çok kim beğenir?|Ne oluyor?;Nasıl oluyor?;Ne zaman oluyor?|Gözlemde ne, nasıl ve ne zaman sorularının cevabını ararız.|eyes
    Tahmini rastgele söylemekten ayıran nedir?|Önceki bilgilere dayanması|Çok hızlı söylenmesi;Kimsenin duymaması;Her zaman doğru çıkması|İyi bir tahmin, bildiklerimizden yola çıkar.|thinking
    “Limonun tadı ekşi, kabuğu pürüzlü.” diyen Can hangi duyularını kullandı?|Tatma ve dokunma|Görme ve işitme;İşitme ve koklama;Koklama ve görme|Gözlemde yalnız gözümüzü değil, başka duyularımızı da kullanırız.|lemon
    Mina “Top üç kez zıplar.” dedi. Top beş kez zıpladı. Mina ne yapmalı?|Gördüğünü yazıp tahminiyle karşılaştırmalı|Tahmini doğru çıksın diye deftere üç yazmalı;Topu değiştirmeli;Araştırmayı bırakmalı|Tahmin tutmayabilir. Önemli olan sonucu doğru kaydetmektir.|ball`), ...sira(`
    Tahminden sonuca giden yolu sırala.|“Bence mantar yüzer.” de > Mantarı suya bırak > Ne olduğunu gözle > Sonucu tahminle karşılaştır|Önce tahmin ederiz, sonra gözleyip karşılaştırırız.`)],

  'fen3-u1-guvenilir-kaynak': sec(`
    İki sitede farklı bilgi okudun. Doğrusunu nasıl anlarsın?|Başka güvenilir kaynaklarla karşılaştırırım|Yazısı daha büyük, resmi daha renkli olana inanırım;İlk okuduğumu seçerim;İkisini de yazarım|Bilgiyi birkaç güvenilir kaynaktan kontrol ederiz.|laptop
    Yıldızları merak eden Rüya kiminle görüşürse en güvenilir bilgiyi alır?|Gök bilimciyle|Oyuncak satıcısıyla;Masal yazarıyla;Komşunun bebeğiyle|Bir konuyu, o konuda çalışan kişiden öğrenmek daha güvenilirdir.|star
    Bilgi aldığımız kitabın adını raporumuza neden yazarız?|Okuyan, bilgiyi kontrol edebilsin diye|Rapor daha uzun olsun diye;Kitap satılsın diye;Rapora resim yapmaya gerek kalmasın diye|Kaynağı yazınca herkes bilginin nereden geldiğini görür.|books
    “Bu krem bir gecede boyunu uzatır!” yazısını gördün. İlk sorun hangisi olmalı?|Bunun kanıtı nedir?|Kutusu ne renk?;Kaç tane alabilirim?;Adı neden kısa?|Şaşırtıcı sözlere hemen inanmaz, kanıt ararız.|thinking
    Boşluğu doldur: “Bir bilgi eski olabilir. Bu yüzden kaynağın … bakarız.”|tarihine|rengine;ağırlığına;kokusuna|Yeni araştırmalar eski bilgileri değiştirebilir. Kaynağın tarihi önemlidir.
    Penguenleri araştıran Doruk’un hangi davranışı hatalıdır?|Çizgi filmdeki bilgiyi hemen yazması|Bilim dergisi okuması;Yararlandığı kaynakları tek tek not alması;Öğretmenine danışması|Çizgi film eğlendirmek için yapılır. Bilgisi kontrol edilmelidir.|penguin
    İnternette araştırma yaparken hangisi güvenlidir?|Büyüğümle güvenilir siteleri seçmek|Çıkan her düğmeye basmak;Adımı ve adresimi yazmak;Tanımadığım kişiye sormak|Dijital kaynakları bir büyüğümüzle birlikte seçeriz.|laptop
    Pasta yapmayı ilk kez deneyeceksin. Hangi kaynak en çok işine yarar?|Denenmiş bir yemek tarifi kitabı|Güzel resimleri olan bir masal kitabı;Bir oyuncak reklamı;Bir spor gazetesi|Kaynağı seçerken güvenilir ve konumuza uygun olmasına bakarız.|cake`),

  'fen3-u1-arastirma-adimlari': [...sira(`
    “Hangi kâğıt suyu daha çok emer?” araştırmasını sırala.|Araştırma sorunu yaz > Tahminini söyle > Kâğıtları suya değdir > Emilen suyu karşılaştır > Sonucu arkadaşlarına anlat|Soru ve tahmin deneyden önce, sonuç deneyden sonra gelir.
    Karınca gözlemini sırala.|Defterini ve büyütecini hazırla > Karınca yuvasının yanına git > Karıncaları sessizce izle > Gördüklerini yaz|Önce hazırlanır, sonra gözler ve kaydederiz.|ant
    Bir uzmanla görüşmenin adımlarını sırala.|Sorularını hazırla > Uzmanın yanına git > Sorularını sor > Cevapları not et > Teşekkür et|İletişim kurarken de planlı oluruz.|microphone
    Güneş, Dünya ve Ay modelini yapmayı sırala.|Büyüklüklerini kitaptan öğren > Hamuru üç farklı boyda böl > Parçaları yuvarlayıp top yap > Modelini arkadaşlarına anlat|Model yapmadan önce doğru bilgi toplarız.|earth
    Kütüphanede bilgi aramayı sırala.|Konunu belirle > Uygun kitabı bul > İlgili sayfayı oku > Önemli bilgiyi not al > Kitabın adını kaynağa yaz|Önce ne aradığımızı bilmeliyiz.|book`), ...sec(`
    Defne konusunu seçti: kelebekler. Sıradaki adımı ne olmalı?|Merak ettiği soruyu yazmak|Sonucu sınıfa anlatmak;Poster asmak;Çıkarım yapmak|Soru, araştırmamıza yön verir.|butterfly
    Araştırma raporunda “Çıkarımlarım” bölümüne ne yazılır?|Verilerden ulaştığım sonuç|Yararlandığım kitapların adları;Okulumun adresi;Kullandığım kalemler|Çıkarım, topladığımız bilgileri yorumlayıp sonuca varmaktır.|memo
    Kaan verileri aklında tuttu, yazmadı. Ertesi gün karıştırdı. Hangi adımı atladı?|Veri kaydetmeyi|Konu seçmeyi;Tahmin etmeyi;Soru sormayı|Verileri hemen kaydedersek unutmayız ve karıştırmayız.|pencil
    Hangisi araştırılabilecek açık bir sorudur?|Çimlenmek için fasulyeye su gerekir mi?|Fasulyenin çiçeği ne güzel!;Fasulyeleri çok severim.;Haydi, hep birlikte bahçeye fasulye ekelim.|Araştırma sorusunun cevabı veri toplanarak bulunabilir.|seedling
    Boşluğu doldur: “Soruma cevap bulmak için önce veri toplar, sonra … yaparım.”|çıkarım|alışveriş;temizlik;tekerleme|Topladığımız verilerden sonuç çıkarırız.
    Tuna hem kitap okudu hem deney yaptı. İki yöntem kullanması ne sağlar?|Bilgisini iki yoldan kontrol eder|Araştırması geçersiz olur;Artık hiç soru sormasına gerek kalmaz;Verileri hemen unutur|Farklı yollardan aynı sonuca ulaşmak bilgiyi güçlendirir.
    Deneyde top iki kez farklı uzaklığa gitti. Emin olmak için ne yaparız?|Ölçümü birkaç kez tekrarlarız|Uzun olanı seçeriz;Topu saklarız;Rastgele bir sayı yazarız|Tekrarlanan ölçümler daha güvenilir sonuç verir.|ruler
    Sınıfta tartışma çemberi kurup raporlarımızı paylaşmak ne işe yarar?|Yöntemlerimizi birlikte değerlendiririz|Raporu yazmaktan kurtuluruz;Kimin hızlı yazdığını buluruz;Sorularımızı unuturuz|Farklı görüşleri dinleyince eksiklerimizi görürüz.|friends
    Hangi adım araştırmanın başında yer alır?|Ne merak ettiğini belirlemek|Sonucu tahminle karşılaştırmak;Bulduklarını paylaşmak;Verilerden sonuç çıkarmak|Her araştırma bir merakla başlar.|thinking`), ...dy(`
    +Bir araştırmada birden çok yöntem kullanılabilir.|Örneğin hem kitap okur hem gözlem yaparız.
    -Araştırma sonucumuz tahminimizden farklıysa sonucu değiştiririz.|Sonuç olduğu gibi yazılır. Gerekirse deney tekrarlanır.
    +Araştırmada bulduklarımızı başkalarıyla paylaşırız.|Paylaşınca herkes öğrenir, bilgiyi birlikte kontrol ederiz.`)],

  'fen3-u1-gozlem-defteri': [...sec(`
    Pazartesi 6, salı 9, çarşamba 4 serçe sayıldı. Serçe en az hangi gün görüldü?|Çarşamba|Pazartesi;Salı;Üç gün de eşit|En küçük sayı 4’tür, o da çarşamba gününe aittir.|bird2
    Bir hafta 15, sonraki hafta 24 leylek sayıldı. Sayı nasıl değişti?|9 arttı|9 azaldı;11 arttı;Değişmedi|24’ten 15 çıkarılınca 9 kalır. Sayı büyüdüğü için artmıştır.
    Gözlem defterinin başına hangi bilgiler yazılır?|Yer, tarih ve gözlem konusu|En sevilen renk ve oyun;Defterin fiyatı;Sınıftaki bütün arkadaşların adları|Yer ve tarih yazılırsa gözlem sonradan karşılaştırılabilir.|notebook
    Üç gözlemde 7, 7 ve 10 ördek görüldü. Toplam kaç ördek sayıldı?|24|17;14;27|7, 7 ve 10 toplanınca 24 eder.|duck
    Kerem, uzaktaki kuşları ürkütmeden görmek istiyor. Ne yapmalı?|Uzakta durup dürbünle bakmalı|Koşarak yaklaşmalı;Yüksek sesle seslenip el sallamalı;Yuvalarına taş atmalı|Gözlemde canlıları rahatsız etmeyiz.|bird
    Kuş sayılarını grafikle göstermenin faydası nedir?|Sayıları bir bakışta karşılaştırırız|Kuşlar daha erken gelir;Saymaya gerek kalmaz;Kuşların sesini duyarız|Grafik, verileri kolayca karşılaştırmamızı sağlar.|chart
    Defterde “Bugün epey kuş vardı.” yazıyor. Bu not nasıl daha iyi olur?|Kuşları sayıp sayısını yazarak|Yazıyı biraz büyüterek;Sayfayı boyayarak;Notu silerek|Sayı vermek, “epey” demekten daha açık bir veridir.|memo
    Nisanda 8, mayısta 16 kırlangıç sayıldı. Mayıstaki sayı nisandakinin kaç katıdır?|2|3;4;8|8’in 2 katı 16’dır.
    Leylekler son üç yılda hep mart ayında geldi. Bu bilgiyle ne yapabiliriz?|Gelecek yıl için tahmin yürütürüz|Leyleklerin rengini buluruz;Gelecek yılı görürüz;Yeni bir leylek türü buluruz|Önceki yılların verisi iyi bir tahmin yapmamızı sağlar.|calendar
    İki arkadaş aynı anda saydı: Alp 12, Ela 14 kuş buldu. Ne yapmaları uygundur?|Birlikte yeniden saymaları|Büyük sayıyı yazmaları;Kavga etmeleri;Sayfayı yırtmaları|Sonuçlar farklıysa ölçümü tekrarlarız.
    Kuş gözleminde hangisi veri değildir?|Kuşları görünce sevindim|Saat 10.00’da 5 kuş geldi;Kuşlar göle kondu;Kuşların kanadı siyahtı|Sevinmek duygudur. Veri, gözleyip kaydettiğimiz bilgidir.
    Dört gün boyunca her gün 5 kuş sayan Rana toplam kaç kuş kaydetti?|20|9;15;25|4 kere 5, 20 eder.
    Defterdeki kuşun adını bilmiyorsun. En uygun yol hangisi?|Kuş rehberi kitabına bakmak|Aklına gelen adı yazmak;Kuşu yakalamak;O sayfayı boş bırakıp unutmak|Kitaba bakmak, güvenilir bir belgeden bilgi almaktır.|book`), ...sira(`
    Kuş gözlemi sayfasını hazırlamayı sırala.|Yeri ve tarihi yaz > Kuşları izle > Sayılarını not et > Grafiğe aktar > Grafiği yorumla|Önce veri toplanır, sonra grafik çizilir ve yorumlanır.
    Kuş sayılarını azdan çoğa sırala.|Turna: 3 > Leylek: 11 > Kırlangıç: 18 > Serçe: 26|3, 11, 18, 26 küçükten büyüğe doğru gider.`)],

  'fen3-u1-yontem-dogru-mu': [...sec(`
    Deneyimiz beklediğimiz gibi çıkmadı. Aşağıdaki sözlerden hangisi doğrudur?|Bu sonuç da bana bir şey öğretir|Bu deney boşa gitti;Bir daha deney yapmam;Sonucu kimseye göstermeden saklamalıyım|Beklenmeyen sonuçlar da bilgidir, yeni sorular doğurur.
    Hangi arkadaş gözlemi yanlış anlatıyor?|Selin: Gözlem yapmadan da yazabilirim.|Emir: Gözlem dikkat ister.;Hira: Gözlemi not ederim.;Ozan: Gözlem planlı yapılır.|Gözlem, bakıp incelemeden yazılamaz.|eyes
    “Model gerçeğiyle aynı büyüklükte olmalıdır.” cümlesinin doğrusu hangisi?|Model gerçeğinden küçük olabilir|Model hep gerçeğinden ağırdır;Model yalnız taştan yapılır;Model yapılırken bilgi gerekmez|Dünya modeli bir top kadar olabilir.|globe
    Hangisi veri toplamanın bir yoludur?|Bitkinin boyunu her gün ölçmek|Bitkiye isim vermek;Bitkinin saksısını süslemek;Bitkinin yerini unutmak|Ölçüm yaparak elde edilen bilgi veridir.|ruler
    Yusuf: “Tek bir kitaba baktım, araştırmam bitti.” Ona ne önerirsin?|Başka kaynaklarla karşılaştırmasını|Kitabı kapatıp unutmasını;Kitabın kapağını çizmesini;Araştırmayı arkadaşına vermesini|Bilgiyi farklı kaynaklardan kontrol etmek daha güvenilirdir.|books
    Boşluğu doldur: “İki bitkinin boyunu yan yana koyup farkını bulmak … yapmaktır.”|karşılaştırma|model;tahmin;belge taraması|Karşılaştırınca benzerlikleri ve farkları görürüz.|plant
    Çok eskiden yıldızların yerini izlemek için kullanılan gök aleti hangisidir?|Usturlap|Mikroskop;Termometre;Kronometre|Usturlap, yıldızların konumunu izlemeye yarayan eski bir alettir.|star2
    Neden deney yaparken bir büyüğümüzden yardım alırız?|Güvende olmak için|Sonucu o bulsun diye;Deney uzun sürsün diye;Not tutmamak için|Kesici ve sıcak malzemeler tehlikeli olabilir.|lab
    Deneyde “eldiven” işareti gördün. Ne anlama gelir?|Ellerini korumak için eldiven giy|Ellerini cebine koy;Malzemeleri tatmaya başla;Arkadaşının elini tut|Güvenlik işaretleri bizi korur.|gloves
    Hangi bilgi bilimsel bir çalışmaya dayanır?|Üç ay ölçtük, fidan 12 cm uzadı|Rüyamda fidan bulutlara kadar uzuyordu;Bence en güzel fidan bu;Fidanlar uzamayı sever gibi|Ölçülerek elde edilen bilgi kanıta dayanır.|chart`), ...sira(`
    Bir sorunun bilgiye dönüşmesini sırala.|Merak ederiz > Veri toplarız > Verileri kaydederiz > Çıkarım yaparız|Merakla başlar, verilerle sonuca ulaşırız.
    Yanlış çıkan tahminden sonra yapılacakları sırala.|Sonucu olduğu gibi yaz > Nedenini düşün > Yeni bir tahmin yap > Deneyi yeniden dene|Yanlış tahmin, yeni bir denemenin başlangıcıdır.`)],

  'fen3-u1-bilim-insanlari': sec(`
    Aziz Sancar küçük bir köyde büyüdü, çok okudu ve hayaline ulaştı. Bu bize ne gösterir?|Çalışıp vazgeçmemenin önemini|Bilim yapmak için şehirde doğmak gerektiğini;Okumanın gereksiz olduğunu;Ödülün şansla geldiğini|Çalışkanlık ve sabır, nerede doğarsak doğalım bizi hedefimize yaklaştırır.|books
    Safiye Ali 16 yaşında beş dil biliyor, müziği de seviyordu. Bundan ne anlarız?|Bilim insanının farklı ilgileri olabilir|Doktorlar müzik sevmez;Bilim insanları kendi işinden başkasını bilmez;Dil öğrenmek işe yaramaz|Bilim insanlarının ilgi alanları birbirinden farklı olabilir.|stethoscope
    Edison ampul için yüzlerce deneme yaptı. Bu bize hangi özelliğini gösterir?|Sabırlı olduğunu|Aceleci olduğunu;Kararsız olduğunu;Çekingen olduğunu|Zor işlerden vazgeçmemek sabır ister.|bulb
    Bir araştırmacı sonucu beğenmedi ama değiştirmeden yazdı. Hangi özelliği öne çıkıyor?|Dürüstlüğü|Şakacılığı;Unutkanlığı;Aceleciliği|Bilim insanı sonuçları olduğu gibi paylaşır.|memo
    Hangisi bütün bilim insanlarında ortak olmak zorunda değildir?|Müzikle ilgilenmek|Merak etmek;Kanıt aramak;Planlı çalışmak|Hobiler kişiden kişiye değişir. Merak ve kanıt arama ortaktır.|music
    Arkadaşı deneyi eleştirince Ayla Hanım dinledi ve deneyini düzeltti. Bu nasıl bir davranıştır?|Yeni fikirlere açık olmaktır|Kararsız davranmaktır;Çalışmaktan kaçmaktır;Arkadaşını küçümsemektir|Bilim insanları eleştiriden yararlanır.|friends
    Hangi söz bir bilim insanına yakışmaz?|Kanıta bakmadan karar verdim|Bir de şu yolu deneyeyim;Fikrini duymak isterim;Notlarımı düzenledim|Bilim insanı kararını kanıta dayandırır.
    Yeni bir temizleme robotu tasarlayan ekip hiç denenmemiş bir yol buldu. Bu hangi özelliktir?|Yaratıcılık|Alışkanlık;Sessizlik;Hızlı yürüme|Yaratıcı kişiler farklı ve yeni yollar dener.|robot
    Boşluğu doldur: “Bilim insanları buluşlarını başkalarına açıkça anlatır, etkili … kurar.”|iletişim|oyun;hayal;ev|Bilgi, paylaşıldıkça yararlı olur.|speaker
    İki bilim insanı: Biri denizleri, biri yıldızları inceliyor. Aralarındaki fark nedir?|Çalıştıkları alan|Merak duyguları;Kanıta önem vermeleri;Bilimsel yöntem kullanmaları|Alanları farklı olsa da ikisi de merak eder ve kanıt arar.|telescope
    Sınıfta “Bilim İnsanları” posteri yapılacak. Hangi cümle postere yazılmaz?|Bilim insanları hiç hata yapmaz|Bilim insanları soru sorar;Bilim insanları işini planlar;Bilim insanları sorumludur|Bilim insanları da hata yapar, hatasından öğrenir.|paint`),
}
