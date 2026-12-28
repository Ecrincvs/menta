/** 4. SINIF TÜRKÇE · Ada 6 (Metinler ve Anlama) ek soruları (docs/meb-kitaplar/analiz/turkce-4.md) */
import type { Gen } from '../generators/helpers'
import { oku, sec, sira } from './kit'

export const TR4T6: Record<string, Gen[]> = {
  'tr4-t6-okuma-metin': [
    ...oku('Ahtapotun Kolları|octopus|Ahtapotlar denizde yaşayan, sekiz kollu hayvanlardır. Kemikleri olmadığı için çok dar aralıklardan geçebilirler. Tehlike sezince renk değiştirip kayalara benzerler. Bu yetmezse suya koyu renkli bir sıvı bırakır, ortalık bulanınca kaçarlar. Yengeç ve midye yerler.', `
      Ahtapotun Kolları metnine göre ahtapotlar dar yerlerden nasıl geçebilir?|Kemikleri olmadığı için|Kolları kısa olduğu için;Rengi koyu olduğu için;Hızlı yüzdükleri için|Kemiksiz gövdeleri dar aralıklara sığar.
      Bu metin hangi amaçla yazılmıştır?|Ahtapotları tanıtmak için|Bir masal anlatmak için;Bir gezi planlamak için;Balık satmak için|Metin ahtapotlarla ilgili gerçek bilgiler verir.`),
    ...sec(`
      “Pınar, valizini kapıya koydu, sık sık saate bakıyordu.” Pınar için ne söylenebilir?|Yolculuğa çıkacak.|Yeni uyanmış.;Ders çalışıyor.;Yemek pişiriyor.|Valiz ve saat, bir yolculuk beklediğini düşündürür.|clock
      “Penguenler uçamaz ama iyi yüzer.” Bu cümleden hangi sonuç çıkar?|Her kuş uçamaz.|Penguenler kuş değildir.;Bütün kuşlar yüzer.;Penguenler yüzemez.|Penguen de bir kuştur ama uçamaz.|penguin
      “Deve hörgücünde yağ depolar.” Bu cümlede hangi sorunun cevabı vardır?|Deve hörgücünde ne depolar?|Deve kaç yıl yaşar?;Deve ne kadar hızlı koşar?;Deve nerede uyur?|Cevap: yağ.
      “Yarasalar gece avlanır, gündüz dinlenir.” Yarasalar gündüz ne yapar?|Dinlenir|Avlanır;Yuva yapar;Göç eder|Cevap cümlede açıkça söylenmiştir.
      “Dağcılar zirveye varınca birbirlerine sarıldı.” Dağcıların duygusu nedir?|Sevinç|Kıskançlık;Öfke;Can sıkıntısı|Hedefe ulaşınca birbirine sarılmak sevinci gösterir.|mountain
      “Bir varmış, bir yokmuş…” diye başlayan bir metinde ne bulmayı bekleriz?|Olağanüstü olaylar|Hava durumu bilgisi;Yemek malzemeleri;Maç sonuçları|Bu söz masalların başında söylenir.
      “Baykuşun gözleri yuvasında dönmez. Bu yüzden başını çevirir.” Baykuş başını neden çevirir?|Gözleri dönmediği için|Boynu ağrıdığı için;Uykusu geldiği için;Sesi duymadığı için|“Bu yüzden” sözünden önce neden verilmiştir.|owl
      “Çay ilk olarak Asya’da içilmiştir.” Bu cümle hangi başlıklı metinde yer alabilir?|Çayın Yolculuğu|Karlı Bir Gün;Kayıp Köpek;Sınıf Kuralları|Cümle çayın geçmişini anlatır.
      “Sokak sessizdi. Lambalar yanmıştı, gökte ay vardı.” Olay ne zaman geçiyor?|Gece|Sabah;Öğle;İkindi|Yanan lambalar ve ay geceyi gösterir.|moon
      “Kaplumbağa kışı toprağın altında geçirir.” Bunu okuyan kişi hangi sorunun cevabını bulamaz?|Kaplumbağa ne kadar yaşar?|Kaplumbağa kışın nerededir?;Toprağın altına kim girer?;Kaplumbağa hangi mevsimi yer altında geçirir?|Cümlede yaşam süresiyle ilgili bilgi yoktur.|turtle
      “Tarık bisikletini kardeşine verdi, kendisi yürüdü.” Tarık nasıl biridir?|Paylaşmayı seven|Kıskanç;Sabırsız;Unutkan|Kişilerin yaptıkları özelliklerini anlatır.|bicycle
      “Bu köprü 1950’de yapıldı, uzunluğu 80 metredir.” Bu cümle nasıl bir metinden alınmıştır?|Bilgi veren bir metinden|Bir masaldan;Bir şiirden;Bir fıkradan|Tarih ve ölçü gibi kanıtlanabilir bilgiler verilmiştir.`),
  ],
  'tr4-t6-metin-bilgisi': sec(`
    Hikâyede olayı yaşayan kişi ya da varlıklara ne ad verilir?|Kahraman|Başlık;Dize;Yazar|Hikâyedeki olaylar kahramanların başından geçer.
    Dört dizeden oluşan şiir bölümüne ne denir?|Dörtlük|Paragraf;Başlık;Cümle|Dört dize bir dörtlük oluşturur.|scroll
    “Evvel zaman içinde, kalbur saman içinde…” sözü nedir?|Tekerleme|Haber;Atasözü;Ana fikir|Masalların başında böyle tekerlemeler söylenir.
    Hangi yazıda gönderenin ve alıcının adı bulunur?|Mektup|Masal;Fıkra;Fabl|Mektup bir kişiden başka bir kişiye yazılır.
    Hikâye edici metni bilgilendirici metinden ayıran nedir?|Kahramanların yaşadığı bir olay|Başlığının bulunması;Cümlelerden oluşması;Paragraflara ayrılması|Başlık, cümle ve paragraf iki metinde de bulunur.
    Doğum gününe arkadaşlarını çağırmak isteyen Irmak ne yazmalıdır?|Davetiye|Haber;Fabl;Özet|Davetiyede etkinliğin yeri ve zamanı yazar.|balloon
    Hikâyenin gelişme bölümünde ne anlatılır?|Olayın nasıl ilerlediği|Yalnız kişilerin adları;Olayın nasıl bittiği;Kitabın kaç sayfa olduğu|Olay girişte başlar, gelişmede ilerler, sonuçta biter.
    Bir şiirin her bir satırına ne ad verilir?|Dize|Başlık;Paragraf;Konu|Dizeler bir araya gelerek dörtlükleri oluşturur.
    Güncel bir olayı yer ve zaman belirterek duyuran yazı hangisidir?|Haber|Masal;Şiir;Tekerleme|Haber gerçek olayları bildirir.|newspaper
    Bir metni kendi sözlerimizle kısaca anlatmaya ne denir?|Özetlemek|Ezberlemek;Kopyalamak;Hecelemek|Özette yalnız önemli bilgiler yer alır.
    Metnin yazarı, okuyucuya vermek istediği dersi neyle anlatır?|Ana fikirle|Sayfa numarasıyla;Kapak resmiyle;Kahramanın adıyla|Ana fikir, metinde verilmek istenen iletidir.
    Bir bilgi kitabında aradığımız konunun sayfasını en kolay nereden buluruz?|İçindekiler bölümünden|Kitabın kapak renginden;Son sayfadaki resimden;Yazarın adından|İçindekiler bölümünde konular ve sayfa numaraları yazar.|book`),
  'tr4-t6-soru-sepet': sec(`
    “Yarışı Metehan kazandı.” cümlesi hangi soruya cevap verir?|Yarışı kim kazandı?|Yarış nerede yapıldı?;Yarış ne zaman bitti?;Yarış neden ertelendi?|“Metehan” bir kişidir, “Kim?” sorusunun cevabıdır.|medal
    Bir olayın nedenini öğrenmek isteyen kişi hangi soruyu sorar?|Niçin?|Kim?;Nerede?;Ne zaman?|“Niçin?” ve “Neden?” aynı anlamdadır.
    “Dedem peyniri bakkaldan aldı.” Bu cümlede yer bildiren söz hangisidir?|bakkaldan|dedem;peyniri;aldı|“Nereden aldı?” sorusunun cevabı “bakkaldan”dır.|cheese
    “Bayramda köye gittik.” Bu cümleye hangi soru sorulursa cevabı bulunamaz?|Köye nasıl gittiniz?|Nereye gittiniz?;Ne zaman gittiniz?|Neyle ya da nasıl gittikleri söylenmemiştir.
    “Kerem resmini parmak boyasıyla yaptı.” “Parmak boyasıyla” sözü neyi açıklar?|Resmin nasıl yapıldığını|Resmi kimin yaptığını;Resmin nerede yapıldığını;Resmin ne zaman yapıldığını|“Nasıl?” sorusu işin yapılış biçimini öğrenmek için sorulur.|palette
    Bir haberde “Ne oldu?” sorusunun cevabı hangisidir?|Kütüphane açıldı|İlçe merkezinde;Dün sabah;Belediye başkanı|Öteki sözler yeri, zamanı ve kişiyi bildirir.|books
    “… geldiniz?” “Vapurla geldik.” Boşluğa hangi soru sözcüğü gelir?|Nasıl|Neden;Kaçta;Kiminle|“Vapurla” sözü gelme biçimini bildirir.|ship
    Hikâyenin zamanını bulmak isteyen okur hangi söze dikkat etmelidir?|gün batarken|ormanın içinde;yaşlı değirmenci;büyük bir merakla|“Gün batarken” sözü olayın zamanını bildirir.`),
  'tr4-t6-dogru-yanlis': sec(`
    Metinlerle ilgili hangi bilgi yanlıştır?|Her metin bir masaldır.|Metnin bir konusu vardır.;Metin cümlelerden oluşur.;Metne başlık konabilir.|Masal, metin türlerinden yalnızca biridir.
    Bilgilendirici bir metinde hangi cümle bulunmaz?|Dev, bulutları cebine koydu.|Bulutlar su damlacıklarından oluşur.;Yağmur bulutları koyu renklidir.;Bulutlar rüzgârla sürüklenir.|Devin bulutu cebine koyması hayal ürünüdür.|cloud
    Fabldaki karınca ile tilki ne yönden insana benzer?|Konuşup düşünürler|Yuvada yaşarlar;Yiyecek ararlar;Yürüyebilirler|Fabllarda hayvanlar insan gibi davranır.|ant
    Bir şiirin ana duygusunu bulmak için ne sorarız?|Şiir hangi duyguyu uyandırıyor?|Şiir kaç sözcükten oluşuyor?;Şiir hangi sayfada yazıyor?;Şiirin harfleri ne renk?|Ana duygu, şiirde en çok hissettirilen duygudur.
    Hikâyede geçen “iki yıl önce, sahil kasabasında” sözü hangi unsurları verir?|Zaman ve yer|Kişi ve olay;Yer ve kişi;Olay ve zaman|İki yıl önce zaman, sahil kasabası yerdir.
    Fıkraların en belirgin özelliği nedir?|Güldürürken düşündürmesi|Çok uzun olması;Ölçülü dizelerle yazılması;Yalnız hayvanları anlatması|Nasreddin Hoca fıkraları bunun örneğidir.
    “Bu metnin konusu arılar.” diyen kişi neyi söylemiştir?|Metinde neyin anlatıldığını|Metnin verdiği öğüdü;Metnin nasıl bittiğini;Metni kimin yazdığını|Konu, metinde üzerinde durulan şeydir.
    Masalın geçtiği yer ve zaman için hangisi söylenir?|Çoğu zaman belirsizdir.|Gazetelerde yayımlanır.;Her zaman okulda geçer.;Günü ve saati yazılıdır.|“Uzak bir ülkede, bir zamanlar” gibi belirsiz sözler kullanılır.|castle
    Metni okumadan önce hangisi içeriği tahmin etmemize yardım eder?|Görseller|Kâğıdın kalınlığı;Satır sayısı;Kitabın fiyatı|Görseller ve başlık metin hakkında ipucu verir.
    Hangi soru metindeki bir olayın nedenini araştırır?|Ayşe niçin geri döndü?|Ayşe nereye gitti?;Ayşe kiminle karşılaştı?;Ayşe ne zaman döndü?|“Niçin” sözcüğü nedeni sorar.
    Bir metnin özetinde hangisi bulunmalıdır?|En önemli olaylar|Bütün ayrıntılar;Kendi uydurduğumuz sonlar;Her cümlenin aynısı|Özet kısa olur ve metnin aslına bağlı kalır.|memo
    Şiirle hikâye arasındaki fark hangisidir?|Şiir dizelerle yazılır.|Hikâyenin başlığı olmaz.;Şiirde duygu bulunmaz.;Hikâye tek cümledir.|Hikâye ise cümle ve paragraflarla yazılır.`),
  'tr4-t6-okuma-metin-2': [
    ...oku('Deniz Feneri|moon|Kerim Usta otuz yıldır deniz fenerinde çalışıyordu. Bir gece elektrikler kesildi. Açıkta bir tekne vardı, sis de çökmüştü. Kerim Usta eski gaz lambasını yakıp fenerin tepesine çıktı. Sabaha kadar lambayı salladı. Işığı gören balıkçılar limana ulaştı. Ertesi gün kapısında bir sepet balık ve bir teşekkür notu buldu.', `
      Deniz Feneri metninde Kerim Usta nasıl biri olarak anlatılmıştır?|Sorumluluk sahibi|Umursamaz;Korkak;Şakacı|Balıkçılar için sabaha kadar uyanık kalmıştır.
      Deniz Feneri metninde sepeti kapıya kimler bırakmış olabilir?|Kurtulan balıkçılar|Limandaki martılar;Elektrik görevlileri;Kerim Usta’nın kendisi|Sepetteki balık ve teşekkür notu balıkçıları düşündürür.`),
    ...sec(`
      “Ceylin kitabı bitirdi, kapağını okşadı, baştan başladı.” Bundan ne anlarız?|Kitabı çok sevmiştir.|Kitabı anlamamıştır.;Kitabı kaybetmiştir.;Kitaptan sıkılmıştır.|Kişi sevdiği kitabı yeniden okumak ister.|openbook
      “Cam şişe doğada çok uzun süre kalır.” Bu bilgiye dayanarak ne yapmalıyız?|Şişeyi geri dönüşüme atmalıyız.|Şişeyi toprağa gömmeliyiz.;Şişeyi denize atmalıyız.;Şişeyi yolda bırakmalıyız.|Geri dönüşüm camın doğada kalmasını önler.|recycle
      “Rüzgâr çıkınca Ulaş uçurtmasını kaptı, tepeye koştu.” Ulaş’ın tepeye koşma amacı nedir?|Uçurtma uçurmak|Rüzgârdan saklanmak;Arkadaşını aramak;Eve dönmek|Uçurtma uçurmak için rüzgâr gerekir.|kite
      “Defne sahneye çıktı, dizleri titriyordu.” Bu metin parçasında hangi duygu anlatılmıştır?|Heyecan|Öfke;Özlem;Kıskançlık|Dizlerin titremesi sahnede duyulan heyecanı gösterir.
      “Zürafanın dili yaklaşık yarım metredir.” Bu bilgiyi doğrulamak için nereye bakarız?|Hayvanlar ansiklopedisine|Masal kitabına;Yemek kitabına;Telefon rehberine|Ansiklopediler güvenilir bilgi kaynağıdır.|giraffe
      “Kuyruğu kısa tavşan, kargadan özür diledi.” Bu cümle hangi türden alınmış olabilir?|Fabl|Haber;Davetiye;Yemek tarifi|Özür dileyen hayvan, insan gibi davranmaktadır.|rabbit
      “Köyde tek bir çeşme vardı, herkes orada buluşurdu.” Çeşme köylüler için neden önemliydi?|Su alıp bir araya geldikleri için|Çok pahalıya yapıldığı için;Köyden uzak olduğu için;Suyu hiç akmadığı için|Tek çeşme hem su kaynağı hem de buluşma yeridir.
      “İlker, bulduğu yavru kuşu veterinere götürdü.” İlker’in davranışına uygun söz hangisidir?|Hayvanlara karşı duyarlıdır.|Hayvanlardan korkar.;Çok savurgandır.;Sözünü tutmaz.|Yardıma gereksinimi olan kuşla ilgilenmiştir.|chick
      “Otobüs kalktı. Kaan arkasından bakakaldı.” Kaan’a ne olmuştur?|Otobüsü kaçırmıştır.|Otobüse binmiştir.;Otobüsten inmiştir.;Otobüsü kullanmıştır.|Otobüs onu almadan gitmiştir.|bus`),
  ],
  'tr4-t6-ana-fikir': sec(`
    “Su boşa akarsa bir gün musluklar kurur.” Bu cümlenin vermek istediği ileti nedir?|Suyu tutumlu kullanmalıyız.|Muslukları boyamalıyız.;Yağmuru beklemeliyiz.;Çok su içmeliyiz.|Cümle suyun boşa harcanmasına karşı uyarır.|droplet
    Dişsiz aslana yardım eden farenin anlatıldığı bir fablın ana fikri ne olabilir?|Küçükler de büyüklere yardım edebilir.|Aslanlar ormanda yaşar.;Fareler peyniri çok sever.;Dişler her gün fırçalanır.|Ana fikir, olaydan çıkan derstir.|lion
    Karıncaların yuva yapmasını, beslenmesini ve iş bölümünü anlatan metnin konusu nedir?|Karıncaların yaşamı|Ormandaki ağaçlar;Evcil hayvanlar;Böceklerin renkleri|Bütün bilgiler karıncaların yaşamıyla ilgilidir.|ant
    “Köyüm, dağların ardında / Sesin hep kulağımda” dizelerinde hangi duygu ağır basar?|Özlem|Korku;Öfke;Şaşkınlık|Kişi uzaktaki köyünü özlemle anmaktadır.
    Hangisi bir metnin konusu değil, ana fikridir?|Dürüst insan güven kazanır.|Kış sporları;Bir köy düğünü;Denizdeki canlılar|Ana fikir yargı bildirir, konu ise neden söz edildiğini.
    Eski oyuncaklarını onarıp başkalarına veren çocukların hikâyesine hangi başlık uygundur?|Oyuncaklara Yeni Yuva|Kırık Pencere;Uzaydaki Oyun;Yağmurlu Pazar|Başlık metnin konusuyla ilgili olmalıdır.|teddy
    “Maç” başlıklı bir hikâyede hangi cümle konunun dışındadır?|Teyzem dün reçel kaynattı.|Hakem düdüğünü çaldı.;Kalecimiz topu yakaladı.;Seyirciler bizi alkışladı.|Reçel kaynatmanın maçla ilgisi yoktur.|ball
    Trafik kurallarına uyan bir çocuğu anlatan metinde yazar bize ne öğütler?|Kurallara uymak bizi korur.|Arabalar çok hızlıdır.;Yollar taştan yapılır.;Işıklar üç renklidir.|Öteki cümleler bilgi verir, öğüt vermez.|trafficlight
    “Tavşan yarışta uyudu, yavaş ama durmadan yürüyen kaplumbağa kazandı.” Çıkan ders nedir?|Azimle çalışan başarır.|Yarışta uyumak iyidir.;Tavşanlar yavaş koşar.;Yarışlar ormanda yapılır.|Kaplumbağa vazgeçmediği için kazanmıştır.|turtle
    Ana fikri bulmak isteyen okur kendine hangi soruyu sormalıdır?|Yazar bana ne söylemek istiyor?|Metin kaç satırdan oluşuyor?;Kahraman kaç yaşında?;Kitabı kim resimlemiş?|Ana fikir, yazarın vermek istediği iletidir.
    “Bir gülümseme, yorgun birinin gününü değiştirir.” Bu cümleye uygun konu hangisidir?|Güler yüzlü olmak|Erken kalkmak;Sağlıklı beslenmek;Kitap okumak|Cümle gülümsemenin etkisini anlatır.
    Paragrafın ana fikri nerede bulunabilir?|Bir cümlede ya da bütününde|Yalnız başlıktaki harflerde;Yalnız sayfa kenarında;Yalnız kitabın kapağında|Ana fikir kimi zaman açıkça yazılır, kimi zaman metnin bütününden çıkarılır.`),
  'tr4-t6-olay-sirasi': [
    ...sira(`
      Kerim Usta ve sis: olayları oluş sırasına göre diz.|Fenerde elektrik kesildi > Kerim Usta gaz lambası yaktı > Balıkçılar ışığı gördü > Tekne limana ulaştı|Işık söndüğü için lamba yakıldı, lamba da tekneye yol gösterdi.
      Leylek yuvası: olayları oluş sırasına göre diz.|Leylekler baharda köye geldi > Bacaya yuva yaptılar > Yumurtadan yavrular çıktı > Hep birlikte sıcak ülkeye göçtüler|Leylekler baharda gelir, havalar soğumadan göç eder.
      Sınıf gazetesi: yapılış sırasına göre diz.|Konular belirlendi > Haberler yazıldı > Yanlışlar düzeltildi > Gazete panoya asıldı|Yazılar önce hazırlanır, sonra düzeltilip yayımlanır.|newspaper
      Tavşan ile Kaplumbağa: olayları oluş sırasına göre diz.|Yarış başladı > Tavşan öne geçti > Tavşan ağaç altında uyudu > Kaplumbağa yarışı kazandı|Tavşan uyurken kaplumbağa yürümeyi sürdürdü.|rabbit
      Kitap seçimi: yapılış sırasına göre diz.|Kütüphaneye gidilir > Raftan kitap seçilir > Görevliye kaydettirilir > Kitap evde okunur|Kitap, kaydedildikten sonra eve götürülür.|books
      Mektubun yolculuğu: olayları oluş sırasına göre diz.|Mektup yazılır > Zarfa konur > Postaneye verilir > Alıcısına ulaşır|Mektup yazılmadan zarfa konamaz.
      Mektubun bölümleri: yazılış sırasına göre diz.|Seslenme sözü > Anlatılmak istenenler > İyi dilekler > Ad ve imza|Mektup seslenmeyle başlar, imzayla biter.|memo
      Metin okuma: aşamaları sıraya diz.|Başlığa bakıp tahmin ederiz > Metni dikkatle okuruz > Metnin sorularını cevaplarız > Cevaplarımızı kontrol ederiz|Tahmin okumadan önce, özet okuduktan sonra yapılır.|openbook`),
    ...sec(`
      Hangi cümle bir hikâyenin girişine en uygundur?|Bir sabah küçük Yaman ormana gitti.|Böylece herkes evine döndü.;Sonunda aradığını buldu.;O günden sonra hiç ayrılmadılar.|Giriş bölümünde kahraman ve yer tanıtılır.
      “Sonunda kayıp köpek evine kavuştu.” Bu cümle hikâyenin hangi bölümünde yer alır?|Sonuç|Giriş;Gelişme;Başlık|“Sonunda” sözü olayın bittiğini gösterir.|dog
      “Asya tohum ekti. Fide büyüdü. Biber topladı.” Fide büyümeden önce ne oldu?|Asya tohum ekti.|Asya biber topladı.;Biberler pişirildi.;Fide meyve verdi.|Önce tohum ekilir, sonra fide büyür.|seedling
      “Kapı çalındı. … İçeri amcam girdi.” Araya hangi cümle gelirse olay tamamlanır?|Koşup kapıyı açtım.|Amcam evine döndü.;Amcamı uğurladık.;Kapıyı kilitleyip çıktık.|Kapı açılmadan içeri girilemez.
      Hikâyedeki olaylar karışık sırayla anlatılırsa ne olur?|Hikâyeyi anlamak zorlaşır.|Hikâye daha kısa olur.;Kahramanlar değişir.;Hikâye şiire dönüşür.|Olayların sırası neden-sonuç bağını anlamamıza yardım eder.
      Bir masalın en sonunda hangi söz söylenir?|Gökten üç elma düşmüş.|Bir varmış, bir yokmuş.;Evvel zaman içinde…;Günlerden bir gün…|Öteki sözler masalın başında yer alır.|apple
      “Tam o sırada” sözü bir hikâyede ne bildirir?|İki olayın aynı anda olduğunu|Olayın yıllar önce geçtiğini;Hikâyenin sona erdiğini;Olayın yarın olacağını|Bu söz, bir olay sürerken başka bir olayın olduğunu anlatır.`),
  ],
  'tr4-t6-unsur-dy': sec(`
    “Kaptan, fırtınada adaya sığındı.” Bu olay nerede geçmektedir?|Adada|Okulda;Köyde;Ormanda|Yer unsuru “adaya” sözünden anlaşılır.|island
    Hangi soru hikâyedeki olayı bulmaya yardım eder?|Kahramanın başından ne geçti?|Kahramanın adı ne?;Hikâye nerede geçiyor?;Hikâye hangi mevsimde geçiyor?|Öteki sorular kişi, yer ve zamanı buldurur.
    “Bu kış, Uludağ’da, Mira kayak öğrendi.” Hikâyenin kahramanı kimdir?|Mira|Uludağ;Kış;Kayak|Uludağ yer, kış zamandır.
    Hikâyede “yıllar önce”, “o akşam” gibi sözler hangi unsuru gösterir?|Zamanı|Yeri;Kişileri;Başlığı|Bu sözler “Ne zaman?” sorusuna cevap verir.|calendar
    Mert, hikâyesindeki ormanı okul bahçesine çevirdi. Hangi hikâye unsurunu değiştirdi?|Yeri|Zamanı;Olayı;Ana fikri|Yer, olayın geçtiği mekândır.
    Hikâyenin ana kahramanı kimdir?|Olayları en çok yaşayan kişi|Hikâyeyi okuyan kişi;Hikâyeyi yazıp bastıran kişi;Kitabın resimlerini çizen kişi|Hikâyedeki olaylar en çok ana kahramanın çevresinde geçer.
    “Efe topunu yitirdi, aradı ve çatıda buldu.” Bu hikâyede çözülmesi gereken sorun nedir?|Topun kaybolması|Topun bulunması;Çatının yüksek olması;Efe’nin top alması|Sorun kaybolma, çözüm bulunmadır.|ball
    Hangi hikâye kahramanı gerçek hayatta bulunabilir?|Yaşlı bir saat ustası|Konuşan bir çaydanlık;Uçan bir halı;Üç başlı bir dev|Öteki kahramanlar olağanüstüdür.
    “Eski bir değirmende yaşayan iki kedi peynir arar.” Bu cümlede hangi unsur yoktur?|Zaman|Yer;Kahraman;Olay|Olayın ne zaman geçtiği söylenmemiştir.
    Yazar kahramanı “asla yalan söylemezdi” diye tanıtıyorsa onun hangi yönünü anlatmıştır?|Karakterini|Dış görünüşünü;Yaşını;Yaşadığı yeri|Dürüst olmak bir karakter özelliğidir.
    “Kıvırcık saçlı, uzun boylu biriydi.” Bu cümle kahramanın nesini anlatır?|Dış görünüşünü|Duygularını;Alışkanlıklarını;Düşüncelerini|Saç ve boy dışarıdan görülen özelliklerdir.
    Aynı hikâyeyi yazın değil kışın geçiyormuş gibi yazan Rüya hangi unsuru değiştirmiştir?|Zamanı|Yeri;Kahramanları;Başlığı|Mevsim, hikâyenin zamanını bildirir.|snowflake`),
}
