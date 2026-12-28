/** 4. SINIF TÜRKÇE · Ada 2 (Gerçek, Mecaz ve Terim) ek soruları (docs/meb-kitaplar/analiz/turkce-4.md) */
import type { Gen } from '../generators/helpers'
import { oku, sec, sira } from './kit'

export const TR4T2: Record<string, Gen[]> = {
  'tr4-t2-okuma-anlam': [
    ...oku('İlk Maç|ball|Nehir, okulun futbol takımına yeni girmişti. Maç başlamadan önce heyecandan elleri titredi. Arkadaşı Toprak, “Topa rahat vur, gerisini düşünme.” dedi. Nehir’in ilk vuruşunu kaleci tuttu ama arkadaşları onu yüreklendirdi. Son dakikada attığı golle maçı kazandılar. Nehir o günden sonra takımın parlayan yıldızı oldu.', `
      İlk Maç metninde hangi iki sözcük futbol terimidir?|kaleci – gol|arkadaş – gün;el – okul;son – yıldız|Kaleci ve gol, futbolda özel anlamı olan sözcüklerdir.
      Metindeki “takımın parlayan yıldızı” sözüyle ne anlatılmıştır?|Takımın başarılı oyuncusu|Gökyüzündeki bir yıldız;Formadaki bir işaret;Salonun güçlü lambası|“Yıldız” burada mecaz anlamdadır: çok başarılı kişi.`),
    ...sec(`
      “Rıza Usta yıllar içinde bu meslekte pişti.” “Pişmek” burada ne demektir?|Deneyim kazanmak|Fırında ısınmak;Çok yorulmak;Yemek hazırlamak|Pişmek burada mecaz anlamdadır: işi yapa yapa öğrenmek.
      “Toplantıda sert bir tartışma çıktı.” “Sert” sözcüğü hangi anlamı taşır?|Kırıcı, hırçın|Taş gibi katı;Soğuk, karlı;Kalın, dayanıklı|Tartışmaya dokunulamaz, “sert” burada mecaz anlamdadır.
      “Oyuncular kostümlerini giydi, dekor sahneye taşındı.” Terimler hangi sanat dalına aittir?|Tiyatro|Müzik;Resim;Heykel|Kostüm, dekor ve sahne tiyatro terimleridir.|theater
      “Haberi duyunca dünyalar onun oldu.” Bu cümle kişinin hangi duygusunu anlatır?|Sevinç|Korku;Öfke;Üzüntü|Dünyalar onun olmak: çok sevinmek.
      “Kâmil amca ulu bir ağaçtı, herkes onun gölgesine sığınırdı.” Bu sözle ne anlatılmıştır?|Herkesi koruyup kolladığı|Çok uzun boylu olduğu;Bahçede çalıştığı;Güneşi sevmediği|Kâmil amca, gölgesi olan bir ağaca benzetilmiştir.
      “Rüzgâr çıktı, çocuklar uçurtmalarını gökyüzüne bıraktı.” Bu cümle için hangisi doğrudur?|Sözcükler gerçek anlamdadır.|Cümlede bir atasözü vardır.;Cümlede bir spor terimi vardır.;Sözcükler mecaz anlamdadır.|Anlatılan olay sözcüklerin akla ilk gelen anlamlarıyla verilmiştir.
      “Dilimizi korumak, köklerimizi korumaktır.” “Kökler” sözüyle ne anlatılmıştır?|Geçmişimiz|Ağaçlarımız;Bahçemiz;Evimiz|Kök burada mecaz anlamdadır: geldiğimiz yer, geçmişimiz.
      “Mektuplar, uzaktaki iki dost arasında köprü oldu.” “Köprü olmak” ne anlatır?|Birbirine bağlamak|Irmaktan geçirmek;Yolu kapatmak;Araları bozmak|Mektuplar iki dostun bağını sürdürmüştür.
      “Haritada bir ova, bir yayla ve bir körfez bulduk.” Cümlede hangi alanın terimleri vardır?|Coğrafya|Müzik;Spor;Tiyatro|Ova, yayla ve körfez yeryüzü şekilleriyle ilgili terimlerdir.|map
      “Işıl’ın gözleri parladı, resmi sergiye seçilmişti.” Işıl için ne söylenebilir?|Çok mutluydu.|Gözleri ağrıyordu.;Elinde fener vardı.;Çok uykuluydu.|Gözleri parlamak: çok sevinmek, sevinci gözlerinden belli olmak.
      “Yusuf’un keskin bir zekâsı var.” “Keskin” burada ne demektir?|Çabuk kavrayan|İyi kesen, bilenmiş;Çok acı, ekşi;Durmadan unutan|Zekâ bıçak gibi kesmez. “Keskin” burada mecaz anlamdadır.
      “Filiz’in tatlı sözleri herkesi gülümsetti.” “Tatlı” burada ne demektir?|Hoşa giden|Bol şekerli;Yemekten sonra yenen;Yüksek sesli|Sözün tadına bakılmaz. “Tatlı” burada mecaz anlamdadır.`),
  ],
  'tr4-t2-terim': sec(`
    Hangi sözcük dil bilgisiyle ilgili bir terimdir?|hece|pencere;yokuş;komşu|Hece, sözcüğün bir solukta söylenen parçasıdır.
    Hangi sözcük şiirle ilgili bir terimdir?|dize|kalem;sayfa;kapak|Dize, şiirin her bir satırıdır.
    “Penaltı, gol, kaleci” terimleri hangi spor dalında birlikte kullanılır?|Futbol|Yüzme;Güreş;Koşu|Kaleci, penaltıda topun gol olmasını önlemeye çalışır.|ball
    “Pay” sözcüğü hangi cümlede matematik terimi olarak kullanılmıştır?|Kesrin payı üçtür.|Herkes payını aldı.;Ona büyük pay düştü.;Kardeşine de pay ayırdı.|Kesir çizgisinin üstündeki sayıya pay denir.|numbers
    “Doğru” sözcüğü hangi cümlede matematik terimi olarak kullanılmıştır?|Cetvelle bir doğru çizdi.|Doğru söyleyeni severler.;Doğru yoldan gittik.;Soruyu doğru cevapladı.|Doğru, iki yönde de sonsuza uzanan düz çizgidir.|ruler
    “Ay” sözcüğü hangi cümlede gök bilimi terimidir?|Ay, Dünya’nın uydusudur.|Gelecek ay taşınıyoruz.;Bir ay sonra tatil başlar.;Ocak yılın ilk ayıdır.|Öteki cümlelerde “ay” yılın bölümlerini anlatır.
    “Reçete, muayene, ameliyat” sözcükleri en çok hangi mesleğin terimleridir?|Doktorluk|Aşçılık;Marangozluk;Çiftçilik|Mesleklerin de kendine özgü terimleri vardır.|stethoscope
    “Boğaz” sözcüğü hangi cümlede coğrafya terimidir?|Gemi, boğazdan geçti.|Boğazım ağrıyor.;Şişenin boğazı kırıldı.;Boğazına atkı sardı.|Boğaz, iki denizi birleştiren dar su geçididir.|ship
    Hangi cümlede terim anlamlı bir sözcük vardır?|Karenin dört kenarı eşittir.|Kardeşim erken uyudu.;Sokakta iki kedi gördüm.;Komşumuz bana gülümsedi.|Kare ve kenar matematik terimleridir.
    Hangi terim yanlış alanla eşleştirilmiştir?|nota – tiyatro|toplama – matematik;palet – resim;gol – futbol|Nota bir müzik terimidir.
    “Kostüm, dekor, sahne, …” Aynı alanın terimleri sıralanıyor. Boşluğa hangisi gelir?|perde|palet;kesir;penaltı|Hepsi tiyatro terimidir.|theater
    Hangi grubun tamamı resim sanatıyla ilgilidir?|tuval, palet, fırça|tuval, file, gol;nota, palet, kesir;dize, fırça, gol|Tuvale resim yapılır, boyalar palette karıştırılır.|palette`),
  'tr4-t2-dogru-yanlis': sec(`
    Hangi sözün açıklaması yanlıştır?|Temiz kalpli: kalbi yıkanmış|Güler yüzlü: sevimli, içten;Sıkı dost: çok yakın arkadaş;Altın öğüt: çok değerli öğüt|Temiz kalpli, iyi niyetli kişi demektir. “Temiz” mecazdır.
    Hangi sözde mecaz anlamlı sözcük yoktur?|yeşil elma|kara haber;sıcak yuva;acı söz|Elma gerçekten yeşildir. Ötekilerde sözcükler mecaz anlamdadır.|apple_green
    “Balon patladı.” ve “Sıkıntıdan patladım.” İkinci cümlede “patlamak” ne demektir?|Çok bunalmak|Gürültü çıkarmak;Parçalanmak;Çok gülmek|Aynı sözcük ikinci cümlede mecaz anlam kazanmıştır.
    “Kitap okumak ufkumuzu genişletir.” cümlesinden ne anlaşılır?|Yeni düşünceler kazandırır.|Uzağı görmemizi sağlar.;Gözümüzü çok fazla yorar.;Gideceğimiz yolu kısaltır.|“Ufku genişlemek” mecazdır: yeni bilgi ve düşünceler kazanmak.|openbook
    “Çamaşırlar kuru.” ve “Konuşması çok kuru.” “Kuru” için hangisi doğrudur?|İlki gerçek, ikincisi mecaz|İlki mecaz, ikincisi gerçek;İkisi de gerçek anlamda;İkisi de mecaz anlamda|Çamaşır gerçekten kurudur. Kuru konuşma, tatsız konuşmadır.
    “Mantıya bayılırım.” diyen kişi ne demek istiyor?|Mantıyı çok severim.|Mantı midemi ağrıtır.;Mantı uykumu getirir.;Mantıyı hiç sevmem.|Bayılmak burada mecazdır: çok beğenmek, çok sevmek.
    Hangi cümle gerçek anlamıyla düşünülürse gülünç olur?|Kardeşim işe dört elle sarıldı.|Kardeşim topu bana doğru attı.;Kardeşim kapıyı yavaşça araladı.;Kardeşim elini sabunla yıkadı.|İnsanın dört eli yoktur. Bu söz bir işi istekle yapmayı anlatır.
    “Rakibimiz dişli çıktı.” cümlesinde rakip nasıl anlatılmıştır?|Güçlü|Uykulu;Büyük dişli;Çok yaşlı|“Dişli” burada mecazdır: kolay yenilmeyen.
    “Altın gibi bir kalbi var.” denen kişi nasıl biridir?|İyi yürekli|Çok zengin;Çabuk öfkelenen;Altın satan|Altın değerlidir. Kişinin iyiliği altına benzetilmiştir.
    “Tatilde zaman uçup gitti.” cümlesinden ne anlaşılır?|Zaman çabuk geçmiş.|Uçak zamanında kalkmış.;Zaman hiç geçmemiş.;Saat kaybolmuş.|“Uçmak” mecazdır: zaman çok hızlı geçmiş gibi gelmiştir.
    “Ateşli bir taraftar” sözünde “ateşli” hangi anlamda kullanılmıştır?|Çok coşkulu|Hastalanmış;Üşümüş;Sessiz|Ateşi çıkan kişi için gerçek anlam olurdu. Burada coşku anlatılır.
    “Kemal dışarıya boş gözlerle bakıyordu.” Kemal nasıl bakıyordu?|Dalgın|Gözleri kapalı;Çok dikkatli;Öfkeli|“Boş” burada mecazdır: bakıyor ama ilgilenmiyor.`),
  'tr4-t2-okuma-anlam-2': [
    ...oku('Gökyüzü Gecesi|telescope|Okulun bahçesine büyük bir teleskop kuruldu. Gök bilimci Nevra Hanım önce Dünya’nın uydusu Ay’ı gösterdi. Sonra uzak bir gezegenin halkalarını bulduk. Işıklar kapanınca gökyüzü önümüzde bir kitap gibi açıldı. Umay, “Merakım bu gece kanatlandı.” dedi. Eve dönerken kimsenin uykusu yoktu.', `
      Gökyüzü Gecesi metninde hangi sözcükler gök bilimi terimidir?|uydu – gezegen|bahçe – okul;kitap – kanat;uyku – ev|Uydu ve gezegen gök bilimine özgü sözcüklerdir.
      Umay, “Merakım kanatlandı.” sözüyle ne anlatmak istiyor?|Daha çok öğrenmek istediğini|Kuşları çok sevdiğini;Uçağa bineceğini;Eve gitmek istediğini|“Kanatlanmak” mecazdır: merakı artıp coşmuştur.`),
    ...sec(`
      “Kasım, çıraklıktan ustalığa basamakları tek tek çıktı.” Bu söz ne anlatır?|Adım adım ilerlediğini|Merdiven temizlediğini;Yüksek yerde çalıştığını;Hızla koştuğunu|“Basamak” burada mesleğindeki aşamaları anlatır.
      “Yalanı ortaya çıkınca maskesi düştü.” “Maskesi düşmek” ne demektir?|Gerçek kişiliği anlaşılmak|Yüzünü yıkamak;Maskesini kaybetmek;Oyunu bitirmek|Maske burada mecazdır: gizlenen gerçek ortaya çıkmıştır.|mask
      “Dedemle komşumuz koyu bir sohbete daldı.” Sohbet nasılmış?|Uzun ve içten|Kısa ve sıkıcı;Sert ve kırıcı;Sessiz ve durgun|“Koyu” burada renk değil, sohbetin yoğunluğunu anlatır.
      “Halk oyunları ekibi sahneye çıkınca salon alkıştan yıkıldı.” Salonda ne olmuş?|Çok güçlü alkış kopmuş.|Binanın duvarı çökmüş.;Herkes salondan çıkmış.;Bütün ışıklar sönmüş.|“Yıkılmak” mecazdır: alkış çok güçlüymüş.
      “Köyün yaşlıları birer canlı kütüphaneydi.” Yaşlıların hangi özelliği anlatılmıştır?|Çok şey bilmeleri|Kitap satmaları;Az konuşmaları;Çok gezmeleri|Kütüphane bilgi doludur, yaşlılar da öyledir.|oldman
      “Pınar’ın bugün dünya kadar işi var.” Pınar için ne söylenebilir?|İşi çoktur.|Dünyayı gezecektir.;Haritaya bakacaktır.;İşini bitirmiştir.|“Dünya kadar” burada mecazdır: pek çok.|globe
      “Umut, karanlık günlerin feneridir.” Umudun hangi yönü anlatılmıştır?|Yol göstermesi|Pille çalışması;Elde taşınması;Gündüz sönmesi|Fener karanlıkta yol gösterir. Umut ona benzetilmiştir.
      “Kaleci penaltıyı kurtardı, maç berabere bitti.” Bu cümleyi kim söylemiş olabilir?|Spor sunucusu|Orkestra şefi;Tiyatro oyuncusu;Ressam|Kaleci ve penaltı futbol terimleridir.
      “Yeni köşe yazıları dergiye renk kattı.” “Renk katmak” ne demektir?|İlgi çekici yapmak|Sayfaları boyamak;Kapağını yırtmak;Yazıları silmek|“Renk” burada canlılık, ilgi çekicilik anlamındadır.`),
  ],
  'tr4-t2-gercek-mecaz-sec': sec(`
    “Bozulmak” sözcüğü hangi cümlede mecaz anlamda kullanılmıştır?|Şakama bozuldu, küstü.|Süt sıcakta bozuldu.;Saatim dün bozuldu.;Dolap bozuldu.|Şakaya bozulmak: gücenmek, alınmak.
    “Kaynamak” sözcüğü hangi cümlede mecaz anlamda kullanılmıştır?|Meydan insan kaynıyordu.|Çorba ocakta kaynıyordu.;Su çaydanlıkta kaynadı.;Süt kaynayınca taştı.|İnsan kaynamak: çok kalabalık olmak.
    “Toplamak” sözcüğü hangi cümlede gerçek anlamda kullanılmıştır?|Bahçeden ceviz topladık.|Aklını başına topladı.;Kısa sürede kendini topladı.;Cesaretini topladı.|Cevizler gerçekten yerden ya da daldan toplanmıştır.
    Hangi cümlede mecaz anlamlı bir sözcük kullanılmıştır?|Sözleri içimi ısıttı.|Soba odayı ısıttı.;Güneş kumları ısıttı.;Babam sütü ısıttı.|İç ısıtmak: mutluluk ve yakınlık duygusu vermek.
    “Okumak bize yeni kapılar açar.” cümlesinde “kapı” hangi anlamdadır?|Fırsat|Evin girişi;Anahtar deliği;Bahçe duvarı|Kapı burada mecazdır: yeni olanaklar, fırsatlar.|book
    “Dedem boğazına çok düşkündür.” Dedesi nasıl biridir?|Yemeyi seven|Boğazı ağrıyan;Çok az konuşan;Denizi seven|“Boğaz” burada mecazdır: yeme içme.
    “Uzak” sözcüğü hangi cümlede ilgisizliği anlatır?|Bana uzak davranıyor.|Okulumuz eve uzak.;Uzak bir köye gittik.;Deniz buradan uzak.|Uzak davranmak: içten olmamak. Ötekilerde yol uzunluğu anlatılır.
    Hangisinde “kara” sözcüğü renk değil, sıkıntı bildirir?|kara gün|kara kalem;kara kedi;kara üzüm|Kara gün: üzüntülü, zor gün.
    Ata, “yakın” sözcüğünü mecaz anlamda kullanmak istiyor. Hangi cümleyi kurmalıdır?|Mete benim en yakın dostum.|Fırın evimize çok yakın.;Yakın bir parkta buluştuk.;Koltuğu pencereye yakın koy.|Yakın dost: çok sevilen, içten arkadaş.
    “Ne ince bir davranış!” cümlesinde “ince” ne demektir?|Nazik|Zayıf;Hızlı;Kalın olmayan|İnce davranış: karşısındakini düşünen, kibar davranış.
    “Dostluğun tohumları okulda atılır.” Bu cümlede ne anlatılmıştır?|Dostluk okulda başlar.|Okulda ağaç dikilir.;Dostlar bahçede çalışır.;Okulda sebze yetişir.|Tohum atmak burada mecazdır: başlatmak.|seedling
    “Rafı sağlam taktı.” ve “Ece sağlam bir dosttur.” İkinci cümledeki “sağlam” ne demektir?|Güvenilir|İri yapılı;Hiç kırılmayan;Çok ağır|Sağlam dost: her zaman güvenilen arkadaş.`),
  'tr4-t2-terim-sepet': sec(`
    Bir şarkıyı birlikte söyleyen topluluğa müzikte ne ad verilir?|koro|takım;ordu;sürü|Koro, birlikte şarkı söyleyen topluluktur.|microphone
    Hakem “Gol!” diye işaret verdi. Topu atan takım ne kazanmıştır?|Bir sayı|Bir kupa;Bir madalya;Bir ceza|Futbolda topun kaleye girmesine gol denir.|ball
    “Bölme” sözcüğü hangi cümlede matematik terimi olarak kullanılmıştır?|Bölme işleminde kalan ikidir.|Dolabın bölmesini temizledi.;Odayı ince bir bölme ayırıyor.;Vagonun ön bölmesi boştu.|Bölme, dört işlemden biridir.
    “Toplama, basamak değeri, …” Aynı alanın terimleri sıralanıyor. Boşluğa ne gelir?|kesir|beste;penaltı;nakarat|Üçü de matematik terimidir.|numbers
    Hangi terim ötekilerden farklı bir alana aittir?|ritim|penaltı;kaleci;gol|Ritim müzik, ötekiler spor terimidir.
    Ezgi, bir şiire müzik yaptı. Yaptığı işin müzikteki adı nedir?|beste|nota;koro;ritim|Beste, bir müzik parçası oluşturmaktır.|music
    Hangi cümleyi bir spor sunucusu maç anlatırken söyler?|Takım penaltı kazandı.|Solist şarkıya geç girdi.;Bu sayının böleni dörttür.;Yazar üç dize eklemiş.|Penaltı bir spor terimidir.
    Şarkıların yinelenen bölümüne “nakarat” denir. Bu terim hangi alana aittir?|Müzik|Resim;Matematik;Spor|Nakarat müzikle ilgili bir terimdir.`),
  'tr4-t2-olay-sirasi': [
    ...sira(`
      Tiyatro günü: olayları oluş sırasına göre diz.|Biletleri aldık > Salonda yerimize oturduk > Perde açıldı, oyun başladı > Oyuncuları alkışladık|Bilet önce alınır, alkış oyunun sonunda gelir.|theater
      Fotoğraf sergisi: olayları oluş sırasına göre diz.|Öğrenciler fotoğraf çekti > En güzelleri seçildi > Seçilenler duvara asıldı > Sergi konuklara açıldı|Önce hazırlık yapılır, sonra sergi açılır.|camera
      Voleybol maçı: olayları oluş sırasına göre diz.|Takımlar sahaya çıktı > Hakem düdüğü çaldı > Maç bir saat sürdü > Kazanana kupa verildi|Kupa, maç bitince verilir.|trophy
      Küs arkadaşlar: olayları oluş sırasına göre diz.|İki arkadaş küstü > Günlerce konuşmadılar > Biri özür diledi > Yeniden birlikte oynadılar|Özür dilemek küslüğü bitirmiştir.|friends
      Susan radyo: olayları oluş sırasına göre diz.|Radyo birden sustu > Usta arka kapağı açtı > Kopan teli onardı > Radyo yeniden çaldı|Önce sorun çıkar, sonra çözülür.|radio
      Olayları günün saatlerine göre sırala.|Sabah yola çıktık > Öğleyin mola verdik > Akşamüstü köye vardık > Gece yıldızları izledik|Sabah, öğle, akşamüstü, gece sırası.|car
      Bir şiiri ezberleme basamaklarını sırala.|Şiiri baştan sona oku > Dizeleri bölüm bölüm yinele > Bakmadan söylemeyi dene > Sınıfta ezbere oku|Önce okunur, sonra yinelenip denenir.|scroll
      Sıra bildiren sözlere bakarak cümleleri diz.|Önce hamuru yoğurduk > Sonra şekil verdik > Ardından fırına sürdük > Sonunda çayla yedik|Önce, sonra, ardından, sonunda.|cookie`),
    ...sec(`
      “Kaan önce sözlüğe baktı, sonra cümleyi yazdı, en son ödevi teslim etti.” İkinci iş hangisidir?|Cümleyi yazmak|Sözlüğe bakmak;Ödevi teslim etmek;Sözlüğü kapatmak|“Sonra” sözcüğü ikinci işi gösterir.
      “Yemekten önce elimi yıkadım. Ondan da önce sofrayı kurdum.” İlk yapılan iş hangisidir?|Sofrayı kurmak|Elini yıkamak;Yemek yemek;Sofrayı toplamak|Sıra: sofrayı kurmak, el yıkamak, yemek yemek.
      “Otobüs yola çıktı. … Öğleyin müzeye vardık.” Boşluğa hangi olay gelebilir?|Yolda şarkılar söyledik.|Müzeden çıktık.;Otobüse bindik.;Evde çantamızı hazırladık.|Yola çıkmak ile varmak arasında yolda olanlar anlatılır.|bus
      Hangi söz, bir olayın en sonda gerçekleştiğini bildirir?|sonunda|önce;başlangıçta;ilk olarak|Bu sözler olayların sırasını anlamamızı sağlar.
      “Tohumu ekti. Fidesi büyüdü. Toprağı kazdı.” Hangi cümle yanlış yerdedir?|Toprağı kazdı.|Tohumu ekti.;Fidesi büyüdü.|Toprak, tohum ekilmeden önce kazılır.
      “Yarışma bitti, ödüller dağıtıldı.” Bunlardan önce ne olmuş olabilir?|Yarışmacılar soruları yanıtladı.|Kazananlar eve döndü.;Ödül törenini alkışladık.;Salon temizlenip kapatıldı.|Sorular, yarışma sürerken yanıtlanır.|medal
      “Dilek mektubu postaya verdi.” Dilek bundan hemen önce ne yapmış olabilir?|Zarfa pul yapıştırmıştır.|Gelen cevabı okumuştur.;Mektup yerine ulaşmıştır.;Arkadaşı teşekkür etmiştir.|Zarf, postaya verilmeden önce hazırlanır.`),
  ],
  'tr4-t2-terim-dy': sec(`
    Hangi bilgi yanlıştır?|“Gol” bir müzik terimidir.|“Dize” bir şiir terimidir.;“Kostüm” bir tiyatro terimidir.;“Ova” bir coğrafya terimidir.|Gol bir spor terimidir.
    “Kök” sözcüğü hangi cümlede dil bilgisi terimidir?|“Kitaplık” sözünün kökü “kitap”tır.|Kökler, kocaman ağacı ayakta tutar.;Otları kökünden söktü.;Çiçeğin kökü çürümüş.|Sözcüğün ek almamış hâline kök denir.
    “Yıldız” sözcüğü hangi cümlede gök bilimi terimidir?|Güneş bir yıldızdır.|Deftere beş yıldız çizdi.;O, filmin yıldızıdır.;Kutuda sarı yıldızlar vardı.|Kendi ışığını yayan gök cismine yıldız denir.|sun
    “Ağabeyim dün penaltı kaçırdı.” cümlesinde futbol terimi hangisidir?|penaltı|ağabeyim;dün;kaçırdı|Penaltı, futbolda özel anlamı olan bir sözcüktür.
    Hangi cümlede terim yoktur?|Kardeşim sandalyeye oturdu.|Koro yeni bir beste söyledi.;Karenin çevresini ölçtük.;Kaleci penaltıyı kurtardı.|Bu cümledeki sözcükler bir bilim, sanat ya da spor dalına özgü değildir.
    Ders terimlerini öğrenmek en çok ne işimize yarar?|Dersi daha iyi anlamamıza|Daha hızlı yazmamıza;Daha az okumamıza;Dersi erken bitirmemize|Terimleri bilen kişi konuyu kolay kavrar.|openbook
    “Çıkarma” sözcüğü hangi cümlede matematik terimi değildir?|Şapkanı çıkarma, hava soğuk.|Çıkarma işlemini yaptım.;Çıkarmada eksileni yazdım.;Çıkarmanın sonucu beş oldu.|Bu cümlede şapkayı baştan almak anlatılır.
    “Hastaya teşhis koymak” hangi meslekte kullanılan bir terimdir?|Hekimlik|Aşçılık;Terzilik;Pilotluk|Teşhis, hastalığın ne olduğunu belirlemektir.|doctor
    “Donma, erime, hâl değişimi” terimleri en çok hangi derste geçer?|Fen bilimleri|Müzik;Beden eğitimi;Görsel sanatlar|Maddenin hâl değişimi fen bilimlerinin konusudur.|ice
    “Dörtlük, dize, …” Şiirle ilgili terimler sıralanıyor. Boşluğa ne gelir?|mısra|penaltı;çember;file|Mısra, şiirin bir satırıdır. Dize ile eş anlamlıdır.
    “Prova” sözcüğü tiyatroda ne anlama gelir?|Gösteriden önceki çalışma|Oyunun son bölümü;Sahnenin perdesi;Oyuncunun sahnedeki giysisi|Oyuncular gösteriye provalarla hazırlanır.|theater
    Bir haberde “raket, kort, servis” sözcükleri geçiyor. Haber hangi sporla ilgilidir?|Tenis|Güreş;Yüzme;Okçuluk|Raket ve kort tenis terimleridir.`),
}
