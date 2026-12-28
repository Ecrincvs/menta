/** 4. SINIF SOSYAL BİLGİLER · 6. ada (Etkin Vatandaşlık) ek soruları */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const SB4A6: Record<string, Gen[]> = {
  'sb4-a6-cocuk-haklari': [...sec(`
    Dünya Çocuk Hakları Günü ne zaman kutlanır?|20 Kasım|23 Nisan;10 Kasım;19 Mayıs|Çocuk haklarını anlatan sözleşme o gün kabul edildiği için bu tarih seçilmiştir.|calendar
    Yeni doğan bir bebeğe ad verilmesi ve nüfusa yazılması hangi hakkıdır?|İsim ve vatandaşlık|Oyun oynama ve dinlenme;Eğitim;Kültür ve sanat|Her çocuk doğduğu andan başlayarak bu hakka sahiptir.|baby
    Bebeklerin aşılarının yapılması hangi hakla ilgilidir?|Sağlık hakkıyla|Oyun hakkıyla;Eğitim hakkıyla;Düşünceyi söyleme hakkıyla|Aşılar çocukları hastalıklardan korur.
    Bir aile gezi yerini seçerken çocuklarına da soruyor. Hangi hakka saygı gösteriyor?|Görüşünü söyleme hakkına|Sağlık hakkına;İsim hakkına;Güvenli bir evde barınma hakkına|Çocuklar kendilerini ilgilendiren konularda konuşabilir.
    Birinin günlüğünü izinsiz okumak hangi hakka aykırıdır?|Özel yaşamın gizliliğine|Temiz bir çevrede yaşamaya;Oyun oynamaya;Sağlıklı beslenmeye|Günlük kişiye özeldir, izinsiz okunmaz.|notebook
    Bütün öteki hakların temelinde hangi hak vardır?|Yaşama hakkı|Oyun hakkı;Seyahat hakkı;Kültür hakkı|Öteki haklardan yararlanabilmek için önce yaşam gerekir.
    Havası çok kirli bir mahallede oturan çocukların hangi hakkı zarar görür?|Temiz çevrede yaşama|İsim alma;Seçimlerde oy kullanma;Vatandaş olma|Sağlıklı büyümek için temiz hava gerekir.|factory
    Belediye mahalleye park ve çocuk kütüphanesi yapıyor. Çocukların hangi hakları destekleniyor?|Oyun ve kültür|İsim ve vatandaşlık;Seçme ve seçilme;Çalışma ve ücret|Devlet, çocukların haklarını kullanması için yerler hazırlar.
    Tekerlekli sandalye kullanan Ata için okula rampa yapıldı. Bu düzenleme neyi sağlar?|Eğitim hakkını kolay kullanmasını|Derslerin kısalmasını;Ödev yapmamasını;Evine yakın başka bir okula gitmesini|Engeller kaldırılınca herkes haklarından eşit yararlanır.
    Ülkesinden göç etmiş bir çocuk sınıfına geldi. Hangisi doğrudur?|O da aynı haklara sahiptir|Dilimizi öğrenene dek hakkı yoktur;Okula gelmesi gerekmez;Yalnızca dinleyebilir|Çocuk hakları nereli olursa olsun her çocuk içindir.|handshake`), ...dy(`
    -Çocuk hakları yalnızca okulda geçerlidir.|Çocuk hakları evde, sokakta, her yerde geçerlidir.
    +Devletin parasız eğitim vermesi, çocukların okula gitmesini kolaylaştırır.|Temel eğitim devlet okullarında parasızdır.
    -Haklarımız varsa sorumluluğumuz olmaz.|Kendi hakkımızı kullanırken başkasının hakkını korumalıyız.`), ...sira(`
    Bir hakkımız zarar gördüğünde yapılacakları sırala.|Sorunu fark et > Güvendiğin büyüğe anlat > Birlikte ilgili yere başvur > Sonucu izle|Yardım istemek her çocuğun hakkıdır.`)],

  'sb4-a6-okulda-katilim': [...sec(`
    Okulunuzda sıfır atık haftası düzenleniyor. En etkin katılım hangisidir?|Atıkları ayırma görevi almak|Afişe bakıp geçmek;O gün okula gelmemek;Atıkları tek kutuda karıştırmak|Etkin katılım, sorumluluk alıp iş yapmaktır.|recycle
    Kermeste satılan yiyeceklerin geliri okul kütüphanesine verilecek. Bu etkinliğin amacı nedir?|Yardımlaşmak|Yarış kazanmak;Dersi bitirmek;Para saklamak|Kermeslerde herkes ortak bir amaç için çalışır.|cake
    Resim yapmayı seven ama çekingen olan bir arkadaşına ne önerirsin?|Resim kulübüne katılmasını|Resimlerini herkesten saklamasını;Resim yapmayı bırakmasını;Tek başına kalmasını|İlgi duyduğumuz kulüp öz güvenimizi artırır.|palette
    Sosyal kulüpte çalışmak bize hangisini kazandırmaz?|Kurallara uymamayı|İş birliği yapmayı;Planlı çalışmayı;Öz güven duymayı|Kulüpler birlikte ve düzenli çalışmayı öğretir.
    Tiyatro kulübünde rol dağıtılırken iki kişi aynı rolü istedi. Adil çözüm hangisidir?|İkisinin de rolü denemesi|Yüksek sesle isteyenin alması;Oyunun iptal edilmesi;Rolü kimsenin oynamaması|Herkese kendini gösterme fırsatı vermek adildir.|theater
    Okulda ağaç dikme etkinliği var ama kolun incindi. Nasıl katkı sağlayabilirsin?|Fidanların adlarını yazarak|Tek kolla çukur kazarak;Evde uyuyarak;Etkinliği engelleyerek|Herkes yapabildiği işle katkı sunabilir.|seedling
    Kütüphane kulübü çok az kitap okunduğunu fark etti. Hangi çalışma uygundur?|Kitap tanıtım günü düzenlemek|Kütüphaneyi kapatmak;Kitapları kilitlemek;Kitap okumayanlara ceza vermek|Tanıtımlar öğrencilerin ilgisini çeker.|books
    Kulüp toplantısında fikrin kabul edilmedi. Ne yaparsın?|Seçilen fikre de katkı veririm|Kulüpten hemen ayrılıp giderim;Çalışmayı bozarım;Kimseyle konuşmam|Ortak karara saygı duymak birlikte çalışmanın gereğidir.
    Okul panosuna hangi duyuru asılmalıdır?|“Satranç turnuvası cuma günü.”|“Ali satrançta çok kötü oynuyor.”;“Ece’nin notu 50.”;“Can’ın sırrı burada.”|Duyurular herkese yararlı ve saygılı olmalıdır.
    Yeni gelen bir öğrenci hiçbir etkinliğe katılmıyor. En iyi davranış hangisi?|Onu grubumuza davet etmek|Onu yok saymak;Onunla alay etmek;Onu katılmaya zorlamak|İçten bir davet, katılmayı kolaylaştırır.|friends`), ...sira(`
    Okul kermesi hazırlamayı sırala.|Amacı belirlenir > Görevler paylaşılır > Ürünler hazırlanır > Satış yapılır|Kimin ne yapacağı belli olmadan işler yürümez.
    Okul gazetesi çıkarmayı sırala.|Haber konuları seçilir > Haberler yazılır > Yazılar düzeltilir > Gazete basılır|Yazılar basılmadan önce yanlışlar düzeltilir.|newspaper`), ...dy(`
    +Farklı düşünen arkadaşlarımızı dinlemek daha iyi kararlar aldırır.|Farklı görüşler yeni çözümler gösterir.
    -Okuldaki etkinliklere yalnızca başarılı öğrenciler katılabilir.|Her öğrencinin etkinliklere katılma hakkı vardır.`)],

  'sb4-a6-bagimsizlik-ozgurluk': [...sec(`
    Hangi üçlü, ülkemizin bağımsızlığının sembollerindendir?|Bayrak, İstiklal Marşı, TBMM|Kitap, defter, kalem, okul çantası;Dağ, göl, ova;Otobüs, tren, gemi|Bunlar bağımsız bir devlet olduğumuzu gösterir.|trflag
    “Ya istiklal ya ölüm!” sözündeki “istiklal” ne demektir?|Bağımsızlık|Kalabalık;Çok zengin olma;Yolculuk|Millet, bağımsızlık için her şeyi göze almıştır.
    İstiklal Marşı’mızın şairi kimdir?|Mehmet Âkif Ersoy|Yunus Emre;Âşık Veysel;Orhan Veli Kanık|Marşımız, ders kitaplarımızın başında şairinin adıyla yer alır.
    Bir ülke bütün kararlarını başka bir ülkeye sorarak alıyor. Bu ülke için ne söylenir?|Bağımsız değildir|Çok özgürdür;Çok kalabalıktır;Çok büyüktür|Bağımsız devlet kararlarını kendisi verir.
    Özgürlüğümüz nerede sınırlanır?|Başkasının hakkı başlayınca|Evimizin kapısından çıkınca;Hava kararıp gece olunca;Tek başımıza kalınca|Özgürlük, başkasına zarar verme izni değildir.
    Can gece yarısı davul çalıyor ve “Özgürüm!” diyor. Neden haksızdır?|Komşularının hakkını engellediği için|Davulu çok eski olduğu için;Gündüz de davul çaldığı için;Çaldığı şarkının sözlerini bilmediği için|Komşuların da dinlenme hakkı vardır.
    Hangi çocuk özgürlüğünü doğru kullanıyor?|Beğendiği kitabı seçen Ela|Duvarı boyayan Efe;Sırayı bozan Naz;Kitabın sayfasını yırtan Mert|Ela seçimini yaparken kimseye zarar vermiyor.|book
    Egemenliğin millette olması ne demektir?|Ülkeyi milletin seçtikleri yönetir|Ülkeyi her zaman tek bir aile yönetir;Kararları başka ülkeler alır;Hiç kimse karar almaz|Millet, seçtiği temsilcilerle karara katılır.
    İstiklal Marşı okunurken nasıl davranırız?|Hazır olda durup söyleriz|Arkadaşımızla sessizce konuşuruz;Yürümeyi sürdürürüz;Yerimizde otururuz|Marşımıza saygı, bağımsızlığımıza saygıdır.
    Bağımsızlığımız için mücadele edenlere saygımızı nasıl gösteririz?|Tarihimizi öğrenip anarak|Onları unutarak;Anıtlara zarar vererek;Törenlere katılmayarak|Geçmişini bilen, bağımsızlığın değerini de bilir.
    Kişinin istediği mesleği seçebilmesi neye örnektir?|Kişi özgürlüğüne|Ülke bağımsızlığına;Trafik kuralına;Doğal afete|Her insan ilgisine göre meslek seçebilir.`), ...oku(`Kuş Kafesi|bird|Barış, bahçede kanadı incinmiş bir serçe buldu. Veterinerin önerdiği gibi ona baktı. Serçe iyileşince Barış onu bırakmak istemedi. Annesi, “Sen odana kapatılsan ne hissederdin?” diye sordu. Barış ertesi sabah kafesin kapağını açtı.`, `
    Barış kafesi neden açtı?|Serçeye özgürlüğünü vermek istedi|Serçeden sıkıldı;Kafesi arkadaşına armağan edecekti;Serçe çok ses çıkarıyordu|Annesinin sorusu Barış’ın serçeyi anlamasını sağladı.
    Annesi bu soruyla Barış’tan ne yapmasını istedi?|Kendini serçenin yerine koymasını|Odasını toplamasını;Serçeye daha büyük bir kafes almasını;Serçeye ad vermesini|Karşıdakinin duygusunu düşünmek doğru karar aldırır.`)],

  'sb4-a6-sorumlu-davranis': [...sec(`
    Futbol oynarken komşunun camını kırdın, kimse görmedi. Ne yaparsın?|Komşuya gidip durumu anlatırım|Hemen oradan kaçarım;Suçu oynadığım arkadaşıma atarım;Kimseye söylemem|Sorumlu kişi yaptığını kabul eder ve çözüm arar.|house
    Nöbetçi öğrencisin ve teneffüste oyun başladı. Ne yaparsın?|Nöbetimi bitirip sonra oynarım|Nöbeti bırakırım;Nöbeti başka bir arkadaşa yıkarım;Nöbetçi kartını saklarım|Üstlendiğimiz görevi tamamlamak sorumluluktur.
    Hangisi evdeki sorumluluğumuza örnektir?|Yemekten sonra tabağını kaldırmak|Sınıf tahtasını silmek;Otobüste yer vermek;Okul bahçesindeki yaprakları süpürmek|Ötekiler okulda ya da toplumda yapılan davranışlardır.
    Arkadaşının kalemini kaybettin. En doğru davranış hangisidir?|Özür dileyip yenisini vermek|Kalemi hiç görmediğini söylemek;Onu suçlamak;Konuyu değiştirmek|Dürüst olmak ve zararı gidermek güveni korur.|pencil
    Sabah hep geç kalkan ve servisi kaçıran biri ne yapmalıdır?|Alarm kurup erken yatmalı|Servisi suçlamalı;Okula gitmemeli;Servisin geç gelmesini istemeli|Zamanı planlamak kendimize karşı sorumluluğumuzdur.|clock
    Arkadaş grubunda biri hakkında kırıcı bir ileti dolaşıyor. Ne yaparsın?|İletiyi yaymam, büyüğüme söylerim|Gülüp herkese gönderirim;Ona benzer yeni bir ileti de ben yazarım;İletiyi panoya asarım|İnternette de saygılı ve sorumlu davranmalıyız.|phone
    Derste izinsiz konuşan biri kimin hakkını engeller?|Dinlemek isteyenlerin|Yalnızca kendisinin;Okul servisinin;Yan mahallenin|Herkesin dersi öğrenme hakkı vardır.
    Bir işin sorumluluğunu almak ne demektir?|Üstlenip sonucunu da kabul etmek|İşi başkasına yaptırmak;Sonuç kötüyse başkasını suçlamak;İşi yarıda bırakmak|Sorumlu kişi işinin sonucundan kaçmaz.`), ...sira(`
    Sabah hazırlığını sırala.|Yatağını topla > Kahvaltını yap > Dişlerini fırçala > Çantanı alıp çık|Düzenli hazırlık okula vaktinde yetiştirir.`), ...dy(`
    +Sorumluluklarını yerine getiren kişi çevresinde güven kazanır.|Sözünde duran insana herkes güvenir.
    -Sorumluluklarımız yaşımız büyüdükçe hiç değişmez.|Büyüdükçe daha çok sorumluluk üstleniriz.`), ...oku(`Kaan’ın Listesi|memo|Kaan’ın cumartesi üç işi vardı: çiçekleri sulamak, kitabını bitirmek, balığını beslemek. Arkadaşı onu parka çağırdı. Kaan, “Yarım saat sonra geliyorum.” dedi. Önce balığına yem verdi, çiçekleri suladı. Kitabını da akşama ayırıp parka gitti.`, `
    Kaan’ın davranışını en iyi hangisi anlatır?|İşlerini planladı|İşlerini unuttu;Arkadaşını kırdı;Her şeyi erteledi|Hem görevlerine hem oyununa zaman ayırdı.
    Kaan önce canlılarla ilgili işleri yaptı. Bunun nedeni ne olabilir?|Bakımları geciktirilemez|Daha uzun sürerler;Arkadaşı böyle istedi;Kitabı kayboldu|Canlılar, bakımlarını bizden bekler.`)],

  'sb4-a6-sinif-secimi': [...sec(`
    Oylamada Ada 12, Kuzey 9, Lale 7 oy aldı. Başkan kim olur?|Ada|Kuzey;Lale|En çok oyu alan aday seçilir.
    25 kişilik sınıfta herkes oy verdi. Ece 14 oy aldı, kalanı Ali’nin. Ali kaç oy aldı?|11|9;14;39|25’ten 14 çıkınca 11 kalır.
    Bir oy kâğıdına iki adayın adı yazılmış. Bu oy sayılırsa ne olur?|Bir kişi iki oy vermiş olur|Sınıf kalabalıklaşır;Aday sayısı artar;Seçim daha adil olur|Her öğrencinin oyu eşit olmalıdır, bu oy geçersiz sayılır.
    Sınıf başkanının görevi hangisidir?|Sınıfın isteklerini iletmek|Arkadaşlarına not vermek;Dersleri iptal etmek;Kendi istediğini yaptırmak|Başkan arkadaşlarını temsil eder.
    Seçim günü hasta olan arkadaşın için hangisi yapılmamalıdır?|Onun yerine gizlice oy kullanmak|Geçmiş olsun demek;Sonucu ona bildirmek;Seçimde neler olduğunu ona anlatmak|Oy kişiye aittir, izinsiz başkası kullanamaz.
    Aday arkadaşın “Bana oy verirsen çikolata alırım.” dedi. Bu neden yanlıştır?|Seçimin adil olmasını bozar|Çikolata sağlıksızdır;Sınıfta çikolata yemek yasaktır;Çikolata pahalıdır|Oy, armağanla değil düşünülerek verilir.
    Hangi aday sözü daha gerçekçidir?|“Sınıf kitaplığını düzenleyeceğim.”|“Okulu kapatacağım.”;“Ödevleri kaldıracağım.”;“Sınıftaki herkese birer uçak alacağım.”|İyi bir aday yapabileceği işleri söyler.
    Seçimi kaybeden adayın hangi davranışı örnek alınır?|Kazananı kutlaması|Oyları yırtması;Küsüp gitmesi;Oy verenlere kızması|Sonuca saygı duymak demokrasinin gereğidir.|handshake
    İki aday eşit oy aldı. Ne yapmak doğru olur?|Yeniden oylama yapmak|Büyük olanı seçmek;Başkansız kalmak;Oyları saklamak|Yeni oylama kararı yine sınıfa bırakır.
    Seçimlerde oy verirken kapalı bir bölme kullanılmasının amacı nedir?|Kimsenin baskı görmemesi|Oyların süslenmesi;Sıranın uzaması;Oy kâğıtlarının uçmaması|İnsanlar tercihini özgürce yapabilmelidir.`), ...dy(`
    -Başkan seçilen öğrenci sınıf kurallarına uymak zorunda değildir.|Başkan kurallara uyarak örnek olur.
    +Büyüklerimiz de ülkemizi yönetecekleri seçimle belirler.|Sınıf seçimi, demokrasiyi küçük yaşta öğretir.`), ...sira(`
    Oy verme anını sırala.|Oy kâğıdını al > Kapalı bölmeye geç > Tercihini işaretle > Kâğıdı sandığa at|Tercih gizli yapılır, sonra sandığa atılır.`)],

  'sb4-a6-haklar-dogru-yanlis': [...sec(`
    Hangi çift bir hakkı ve onunla ilgili sorumluluğu gösterir?|Eğitim hakkı, derse hazırlıklı gelmek|Oyun hakkı, oyuncakları kırmak;Temiz çevre hakkı, çöpleri yere atmak;Söz hakkı, söz kesmek|Her hakkın yanında bir sorumluluk bulunur.
    Parktaki salıncağı bir saattir kimseye vermeyen çocuk hangi hakkı engelliyor?|Başkalarının oyun hakkını|Kendi eğitim hakkını;Başkalarının isim hakkını;Kendi sağlık hakkını|Ortak oyun alanlarını herkes kullanabilir.
    Kız ve erkek öğrenciler aynı okulda aynı dersleri görüyor. Bu hangi ilkeye örnektir?|Eşitlik|Tasarruf;Gizlilik;Rekabet|Haklar kız erkek ayrımı yapılmadan herkese tanınır.
    Kütüphanede sessiz olmak kimlerin hakkını korur?|Okuyanların|Yalnız görevlinin;Dışarıda oynayanların;Kitap satanların|Okuyanlar sessiz bir ortama ihtiyaç duyar.|books
    Hasta olan bir çocuğu doktora götürmek hangi hakkı korur?|Sağlık|Oyun;Haberleşme;Seçme|Her çocuğun tedavi olma hakkı vardır.|hospital
    Bir çocuk okula gönderilmeyip çalıştırılıyor. Hangi hakkı elinden alınmıştır?|Eğitim|Vatandaşlık;İsim;Seçme|Çocuklar okulda olmalıdır, ağır işlerde çalıştırılamaz.|school
    Mahallenizde kaldırımlar çok bozuk. Büyüklerin hangi yere başvurabilir?|Belediyeye|Müzeye;Postaneye;Kütüphaneye|Vatandaşlar dilek ve şikâyetlerini ilgili kuruma iletebilir.
    “Fotoğrafımı paylaşma.” diyen arkadaşına ne yaparsın?|İsteğine uyarım|Yine de paylaşırım;Başka adla paylaşırım;Herkese basıp dağıtırım|Kişinin özel yaşamına saygı göstermek gerekir.|camera
    Sınıfça karar alınırken Mira’ya söz verilmedi. Hangi cümle Mira’nın hakkını savunur?|“Mira’nın da fikrini dinleyelim.”|“Mira zaten hep susar.”;“Karar çoktan bitti.”;“Mira’nın fikrini sormaya gerek yok.”|Herkesin düşüncesini söyleme hakkı vardır.|raisedhand`), ...sira(`
    Söz hakkını doğru kullanmayı sırala.|Konuşanı dinle > Parmak kaldır > Söz sırasını bekle > Düşünceni söyle|Dinlemek de konuşmak kadar önemlidir.|raisedhand`), ...oku(`Bahçe Saati|ball|Okul bahçesinde büyükler hep top oynuyor, birinci sınıflar kenarda kalıyordu. Öğrenciler toplandı, herkes düşüncesini söyledi. İlk teneffüs küçüklere, ikinci teneffüs büyüklere ayrıldı. Artık kimse kenarda beklemiyor.`, `
    Birinci sınıfların hangi hakkı engelleniyordu?|Oyun oynama|Sağlık;İsim alma;Eğitim|Bahçe herkesin ortak oyun alanıdır.
    Öğrenciler soruna nasıl çözüm buldu?|Konuşup bahçeyi sırayla kullanarak|Birinci sınıfları bahçeden çıkararak;Topu saklayarak;Teneffüsü kaldırarak|Ortak alınan karar iki tarafın da hakkını korudu.`)],

  'sb4-a6-katilim-adimlari': [...sira(`
    Sınıf kuralı oluşturmayı sırala.|Sorunlar konuşulur > Kurallar önerilir > Oylama yapılır > Kurallar panoya asılır|Kuralları birlikte koyarsak onlara daha kolay uyarız.
    Kitap toplama kampanyasını sırala.|Kampanya duyurulur > Kitaplar toplanır > Kitaplar kolilenir > Köy okuluna gönderilir|Duyuru yapılmadan kimse kitap getiremez.|books
    Fidan dikme etkinliğini sırala.|İzin alınır > Fidanlar getirilir > Fidanlar dikilir > Düzenli sulanır|Bir yere fidan dikmek için önce izin gerekir.|seedling
    Kütüphaneden kitap almayı sırala.|Kitabını seç > Görevliye kaydettir > Evde oku > Gününde geri götür|Zamanında iade etmek başkalarının hakkını korur.|book
    Bilgi yarışmasına katılmayı sırala.|Duyuruyu oku > Takımını kur > Takımı kaydettir > Yarışmaya katıl|Takım belli olmadan kayıt yapılamaz.
    Sahil temizliği gününü sırala.|Eldiven takılır > Çöpler toplanır > Türlerine göre ayrılır > Geri dönüşüme verilir|Eldiven, ellerimizi korur. İşe onunla başlarız.|recycle
    Yanlış yaptığında sorumluluk almayı sırala.|Yanlışını fark et > Özür dile > Zararı gider > Bir daha dikkat et|Yanlışını kabul etmek düzeltmenin ilk adımıdır.
    Okul korosunun gösterisini sırala.|Koro üyeleri seçilir > Şarkılar çalışılır > Konser verilir > İzleyenler alkışlar|İyi bir gösteri düzenli çalışmayla hazırlanır.|microphone
    Bir yaşlı evini ziyaret etmeyi sırala.|Randevu alınır > Yaşlı evine gidilir > Birlikte şarkı söylenir > Vedalaşılır|Ziyaret önceden haber verilerek yapılır.|hug
    Grup sunumu hazırlamayı sırala.|Görev bölüşülür > Bilgi toplanır > Bilgiler birleştirilir > Sunum yapılır|Herkes kendi bölümünü araştırır, sonra birleştirilir.`), ...sec(`
    Kampanyanın afişi hazır ama günü yazılmamış. Bu eksik neye yol açar?|Kimse geleceği günü bilemez|Afiş uzaktan daha renkli görünür;Kampanya erken biter;Afişi herkes ezberler|Duyuruda gün, saat ve yer bulunmalıdır.
    Bir etkinlik bitince değerlendirme toplantısı yapmak ne sağlar?|Sonrakini daha iyi hazırlamamızı|Etkinliği baştan yapmamızı;Kimlerin suçlu olduğunu bulmamızı;Dersin uzamasını|Eksikleri konuşmak gelişmemize yardım eder.
    Görev dağılımında bütün işler tek kişiye verildi. Sonuç ne olabilir?|O kişi işleri yetiştiremez|Herkes çok yorulur;İşler daha adil olur;Gruptaki herkes çok şey öğrenir|İşleri paylaşmak hem adil hem kolaydır.
    Grup çalışmasında bir arkadaşın bölümünü yapamadı. Önce ne yaparsınız?|Nedenini sorup yardım ederiz|Onu gruptan çıkarırız;Onu bütün sınıfa şikâyet ederiz;Sunumu iptal ederiz|Yardımlaşan gruplar işini daha iyi bitirir.|friends
    Kermeste 480 lira kazanıldı, 130 liralık malzeme gideri vardı. Bağış için kaç lira kalır?|350|330;450;610|480’den 130 çıkınca 350 kalır.|banknote`)],

  'sb4-a6-oyun-sinif-meclisi': [...sec(`
    Sınıf meclisi toplanmadan önce ne belirlenmelidir?|Konuşulacak konular|Oturulacak sıraların rengi;Kimin haklı çıkacağı;Kimlerin susacağı|Konular belli olunca toplantı düzenli geçer.
    Meclis, gürültü sorununu konuşuyor. Hangi öneri çözüme yardım eder?|Sessizlik işareti belirlemek|Daha yüksek sesle bağırmak;Konuşanı okuldan çıkarmak;Kapıları kilitlemek|Ortak bir işaret herkese kuralı hatırlatır.
    Mecliste karar 15’e karşı 10 oyla kabul edildi. Azınlıkta kalanlar ne yapmalıdır?|Ortak karara uymalı|Kararı yok saymalı;Oyları değiştirmeli;Toplantıyı dağıtmalı|Farklı düşünmek haktır, ortak karara uymak sorumluluktur.
    Sınıf toplantısında alınan kararlar neden yazılır?|Sonradan unutulmasın diye|Toplantı daha uzun sürsün diye;Kimse konuşmasın diye;Defter dolsun diye|Yazılan kararları sonradan yeniden okuyabiliriz.|memo
    Ülkemizde kanunları hangi meclis yapar?|TBMM|Okul meclisi;Sınıf meclisi;Belediye meclisi|TBMM, milletin seçtiği milletvekillerinden oluşur.|trflag
    Hangi konu sınıf meclisinde görüşülmeye uygundur?|Sınıf kitaplığının kullanımı|Bir arkadaşın ailesinin geliri;Öğretmenin evinin yeri;Bir arkadaşın hastalığı|Kişilerin özel bilgileri toplantıda konuşulmaz.`), ...sira(`
    Sınıf meclisi toplantısını sırala.|Konular duyurulur > Öneriler dinlenir > Oylama yapılır > Karar yazılır|Öneriler konuşulmadan oylamaya geçilmez.`), ...dy(`
    +Mecliste söz alan kişinin sözü kesilmez.|Herkesin düşüncesini bitirme hakkı vardır.
    -Sınıf meclisinde yalnızca başkan öneride bulunabilir.|Her öğrenci öneri sunabilir.`)],
}
