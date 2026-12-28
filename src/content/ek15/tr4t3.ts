/** 4. SINIF TÜRKÇE · Ada 3 (Deyimler ve Atasözleri) ek soruları (docs/meb-kitaplar/analiz/turkce-4.md) */
import type { Gen } from '../generators/helpers'
import { oku, sec, sira } from './kit'

export const TR4T3: Record<string, Gen[]> = {
  'tr4-t3-okuma-deyim': [
    ...oku('Masal Akşamı|openbook|Kütüphanede masal akşamı vardı. Masalcı Feride Hanım söze başlayınca çocuklar onu can kulağıyla dinledi. İki saat göz açıp kapayıncaya kadar geçti. Masal bitince küçük Doruk, “Ne olur bitmesin!” diye yalvardı. Feride Hanım güldü, haftaya yeni bir masalla geleceğine söz verdi. Çocuklar evlerine neşeyle döndü.', `
      Masal Akşamı metnindeki “can kulağıyla dinlemek” deyimi ne anlatır?|Çok dikkatli dinlemek|Kulağı ağrımak;Sıkılarak, isteksizce dinlemek;Uzaktan dinlemek|Çocuklar masalı büyük bir ilgiyle dinlemiştir.
      Metindeki “göz açıp kapayıncaya kadar” sözü ne demektir?|Çok kısa sürede|Gözler yorulunca;Uyku gelince;Bütün gece boyunca|İki saat çocuklara çok kısa gelmiştir.`),
    ...sec(`
      “Askerdeki ağabeyi Sude’nin burnunda tütüyordu.” Sude ne hissediyor?|Özlem|Korku;Kızgınlık;Merak|Burnunda tütmek: çok özlemek.
      “Bütün gün yürüdük, ayaklarımıza kara sular indi.” Bu deyim ne anlatır?|Ayakta çok yorulduk.|Suya girip ıslandık.;Çamura bastık.;Ayakkabımız yırtıldı.|Uzun süre ayakta kalıp yorulan kişiler için söylenir.
      “Bayram günü meydanda iğne atsan yere düşmezdi.” Meydan nasılmış?|Çok kalabalık|Bomboş;Oldukça karanlık;Çok temiz|Öyle kalabalıkmış ki iğne düşecek boş yer yokmuş.
      “Selin bilmediğini ustasına sordu, işi kolayca bitirdi.” Hangi atasözü bu durumu anlatır?|Danışan dağı aşmış.|Dost kara günde belli olur.;Damlaya damlaya göl olur.;Sakla samanı, gelir zamanı.|Bilene soran kişi zor işlerin üstesinden gelir.
      “Cem aceleyle çıktı, çantasını evde unuttu.” Ona hangi atasözü söylenir?|Acele işe şeytan karışır.|Tatlı dil yılanı deliğinden çıkarır.;İşleyen demir ışıldar.;Birlikten kuvvet doğar.|Aceleyle yapılan işte hata çok olur.
      “Yardımına güvendiği arkadaşı gelmeyince güvendiği dağlara kar yağdı.” Ne olmuştur?|Umduğu yardımı görememiştir.|Dağa çıkarken üşümüştür.;Kar yağınca çok sevinmiştir.;Arkadaşına yardım etmiştir.|Bu deyim, güvenilen yerden yardım gelmemesini anlatır.
      “Ona sır söyleme, ağzında bakla ıslanmaz.” Bu kişi nasıl biridir?|Sır saklayamayan|Yemek seçen;Herkesten az konuşan;Sözünde duran|Ağzında bakla ıslanmamak: sır tutamamak.
      “Herkes bundan söz ediyorsa bir nedeni vardır.” Hangi atasözü aynı düşünceyi anlatır?|Ateş olmayan yerden duman çıkmaz.|Ayağını yorganına göre uzat.;Tatlı dil yılanı deliğinden çıkarır.;Bugünün işini yarına bırakma.|Duman ateşin belirtisidir. Söylentinin de bir nedeni olabilir.
      “Boş gezmekten bedava çalışmak yeğdir.” diyen kişi ne demek istiyor?|Boş durma, çalış.|Para almadan çalışma.;Gezmek işten yararlıdır.;Yalnız para için çalış.|Yeğ, daha iyi demektir. Çalışan insan bilgi ve beceri kazanır.
      “Teklifi reddetmedi, açık kapı bıraktı.” Bu kişi ne yapmıştır?|Yeniden konuşmaya yer bırakmıştır.|Çıkarken kapıyı kapatmayı unutmuştur.;Teklifi hemen kabul etmiştir.;Odadan çıkıp gitmiştir.|Açık kapı bırakmak: kesin konuşmayıp yeniden görüşmeye yer bırakmak.
      “Gürültüden başım şişti.” diyen kişi ne demek istiyor?|Gürültü beni çok yordu.|Başımı duvara çarptım.;Gürültüyü çok sevdim.;Başıma büyük şapka taktım.|Başı şişmek: gürültüden ya da çok konuşulmasından rahatsız olmak.
      “Birikmiş parasını harcadı, yeni para kazanmadı ve parası bitti.” Hangi atasözü uygundur?|Hazıra dağ dayanmaz.|Komşu komşunun külüne muhtaçtır.;Dost acı söyler.;Akıl yaşta değil baştadır.|Yerine yenisi konmayan her varlık bir gün tükenir.|coin`),
  ],
  'tr4-t3-atasozu': sec(`
    “Lafla peynir gemisi yürümez.” atasözü ne anlatır?|İşler konuşmakla değil, çalışmakla biter|Gemilerde peynir taşınmaz;Gemide çok konuşmak yanlıştır;Peynir, gemide çabuk bozulan bir yiyecektir|Yalnız söz etmek yetmez, çalışmak gerekir.
    “Fidan dikmenin zamanı geldi, gecikirsek tutmaz.” Bu sözü hangi atasözü destekler?|Demir tavında dövülür.|Dost kara günde belli olur.;Akıl yaşta değil baştadır.;Evdeki hesap çarşıya uymaz.|Her iş uygun zamanda yapılmalıdır.|seedling
    Buzda düşen Ferit artık ıslak yerde bile yavaş yürüyor. Bu durumu hangi atasözü anlatır?|Sütten ağzı yanan yoğurdu üfleyerek yer.|Ağaç yaprağıyla, insan dostuyla güzeldir.;Sakla samanı, gelir zamanı.;Tatlı dil yılanı deliğinden çıkarır.|Kötü bir deneyim yaşayan kişi daha dikkatli olur.
    “Keskin sirke küpüne zarar.” atasözü hangi davranışın zararını anlatır?|Öfkeli olmanın|Tutumlu olmanın;Çok çalışmanın;Yardım istemenin|Öfkeli kişi en çok kendine zarar verir.
    “Meyve veren ağaç taşlanır.” atasözünde “meyve veren ağaç” kimi anlatır?|Başarılı kişiyi|Bahçıvanı;Tembel kişiyi;Kıskanç kişiyi|Başarılı kişiler kimi zaman kıskanılır ve eleştirilir.
    “Kusursuz dost arayan dostsuz kalır.” atasözü neyi öğütler?|Dostlarımızı kusuruyla sevmeyi|Hiç arkadaş edinmemeyi;Dostların hatasını saymayı;Her gün başka bir dost aramayı|Herkesin kusuru olabilir. Kusursuz insan arayan yalnız kalır.|friends
    Nermin kızıp kalemini kırdı, sonra yazacak kalem bulamadı. Hangi atasözü uygundur?|Öfkeyle kalkan zararla oturur.|Erken kalkan yol alır.;Dost acı söyler.;Komşu komşunun külüne muhtaçtır.|Öfkeyle davranan kişi sonunda kendisi zarar görür.
    “Görünen … kılavuz istemez.” Boşluğa hangi sözcük gelir?|köy|dağ;orman;deniz|Açıkça belli olan bir şeyi anlatmaya gerek yoktur.
    “İyilik eden iyilik bulur.” atasözüne uygun olay hangisidir?|Yardım ettiği komşusu ona da yardım etti.|Komşusu sabah erkenden işe gitti, geç döndü.;Arkadaşı kalemini sınıfta unuttu.;Kardeşi oyuncaklarını topladı.|Başkasına yaptığımız iyilik bir gün bize de döner.
    “Bin ölçüp bir biçmeli.” diyen terzi, çırağına ne öğretmek ister?|İşe başlamadan iyi düşünmeyi|Kumaşı bin küçük parçaya bölmeyi;Ölçü almadan kesmeyi;İşi başkasına yaptırmayı|Bir işin her yönü önceden düşünülürse hata azalır.|scissors
    “Akan su yosun tutmaz.” atasözünde “akan su” kimi anlatır?|Çalışkan kişiyi|Çok su içen kişiyi;Boş oturan kişiyi;Çok gezen kişiyi|Çalışan insan canlı kalır, kendini geliştirir.
    “Arı söğüdü, akıllı öğüdü sever.” Bu atasözüne uyan kişi ne yapar?|Verilen öğütleri dinler.|Kimseyi dinlemez.;Yalnız arı besler.;Söğüt ağacının altında uyur.|Akıllı kişi yararlı öğütlere kulak verir.`),
  'tr4-t3-dogru-yanlis': sec(`
    Deyimlerle ilgili hangi bilgi yanlıştır?|Tek bir sözcükten oluşurlar.|Kalıplaşmış sözlerdir.;Bir durumu etkili anlatırlar.;Söyleyenleri belli değildir.|Deyimler en az iki sözcükten oluşur.
    “Her işe burnunu sokmak” hangi davranışı anlatır?|Herkesin işine karışmak|Çiçekleri tek tek koklamak;Her işi zamanında yapmak;Komşulara yardım etmek|Bu deyim, kendisini ilgilendirmeyen işlere karışanlar için söylenir.
    Lale “Yine çam devirdim.” dedi. Lale ne yapmış olabilir?|Kırıcı bir söz söylemiştir.|Ormanda ağaç kesmiştir.;Bahçeye yeni bir fidan dikmiştir.;Herkesi güldürmüştür.|Çam devirmek: farkında olmadan karşısındakini kıracak söz söylemek.
    “Başımın etini yeme!” sözü kime söylenir?|Durmadan ısrar edene|Çok yemek yiyene;Hiç konuşmayana;Sırasını bekleyene|Başının etini yemek: sürekli söylenip ısrar ederek bıktırmak.
    Hangi cümlede deyim yoktur?|Ablam mutfakta pilav pişirdi.|Bu konu artık kabak tadı verdi.;Tası tarağı toplayıp gitti.;Çocuk ateş püskürüyordu.|Bu cümledeki sözcükler gerçek anlamıyla kullanılmıştır.
    Atasözlerini deyimlerden ayıran özellik hangisidir?|Genel bir yargı bildirmeleri|Kalıplaşmış olmaları;Halkın ortak sözü olmaları;Birden çok sözcük içermeleri|Atasözü yargı bildirir, öğüt verir. Deyim yalnızca bir durumu anlatır.
    “Kapı açık kalınca çoban keçileri kaçırdı.” Buradaki “keçileri kaçırmak” için hangisi doğrudur?|Gerçek anlamda kullanılmıştır.|Deyim olarak kullanılmıştır.;Bir atasözüdür.;Bir spor terimidir.|Keçiler gerçekten kaçmıştır. Deyim olsaydı “aklını yitirmek” demekti.
    “Kafa tutmak” deyimi hangisini anlatır?|Karşı gelmek|Başını sallamak;Başı ağrımak;Söz dinlemek|Kafa tutmak: birine karşı çıkmak, meydan okumak.
    Hangi deyimin açıklaması yanlış verilmiştir?|Göz gezdirmek: ezberlemek|Can atmak: çok istemek;Baş etmek: üstesinden gelmek;Adını anmak: ondan söz etmek|Göz gezdirmek, bir şeye çabucak bakmaktır.
    Burcu, arkadaşının sırrını bütün ısrarlara karşın söylemedi. Burcu için ne denir?|Ser verip sır vermedi.|Bin dereden su getirdi.;Tası tarağı topladı.;Arkadaşının gözünden düştü.|Ser baş demektir. Bu söz sırrını sıkı sıkı saklayanlar için söylenir.
    “Etekleri zil çalmak” ile “etekleri tutuşmak” arasındaki fark nedir?|İlki sevinci, ikincisi telaşı anlatır.|İlki telaşı, ikincisi sevinci anlatır.;İkisi de öfkeyi anlatır.;İkisi de yorgunluğu anlatır.|Benzer sözcüklerle kurulan deyimlerin anlamı çok farklı olabilir.
    Hangi deyim bir kişinin değerini yitirdiğini anlatır?|gözden düşmek|göze girmek;göz doldurmak;göz kamaştırmak|Gözden düşmek: eski ilgiyi, sevgiyi görmemek.`),
  'tr4-t3-okuma-deyim-2': [
    ...oku('Kaybolan Notalar|music|Koronun notaları konserden bir saat önce kayboldu. Şef ateş püskürüyordu. Herkes her yeri aradı ama bir şey bulamadı. Küçük Nisan ise köşede sessizce oturuyordu. Sonunda baklayı ağzından çıkardı: “Kapaklarını süslemek için ben almıştım.” Şef derin bir nefes aldı, doğruyu söylediği için ona teşekkür etti. Konser zamanında başladı.', `
      Kaybolan Notalar metninde “ateş püskürmek” deyimi ne anlatır?|Çok öfkelenmek|Ocağı yakmak;Çok üzülmek;Şarkı söylemek|Notalar kaybolunca şef çok kızmıştır.
      Metindeki “baklayı ağzından çıkarmak” deyimi ne anlatır?|Sakladığı şeyi sonunda söylemek|Ağzındaki yemeği çıkarmak;Hiç konuşmadan oturmak;Herkese yüksek sesle bağırmak|Nisan, notaları kendisinin aldığını sonunda söylemiştir.`),
    ...sec(`
      “Köpeği yıkayana kadar akla karayı seçtik.” Bu iş nasıl olmuştur?|Çok zor|Çok çabuk;Çok kolay;Çok ucuz|Akla karayı seçmek: bir işi yaparken çok zorlanmak.|dog
      “Odanı topla demekten dilimde tüy bitti.” Bu sözü söyleyen kişi ne yapmıştır?|Aynı şeyi çok kez söylemiştir.|Dilini ısırmıştır.;Odayı tek başına kendisi toplamıştır.;Hiç sesini çıkarmamıştır.|Dilinde tüy bitmek: söylemekten usanmak.
      “Dedem konuşurken ağzından bal damlar.” Dedenin konuşması nasıldır?|Tatlı ve hoş|Kısa ve sert;Yavaş ve sıkıcı;Sessiz ve anlaşılmaz|Bal tatlıdır. Bu deyim güzel konuşanlar için kullanılır.|honey
      “Taşındıktan sonra Koray kabuğuna çekildi.” Koray nasıl davranıyor?|Kimseyle görüşmüyor.|Sık sık geziyor.;Yeni dostlar ediniyor.;Evini boyuyor.|Kabuğuna çekilmek: insanlardan uzaklaşıp yalnız kalmak.|snail
      “Gelmemek için bin dereden su getirdi.” Bu kişi ne yapmıştır?|Türlü bahaneler bulmuştur.|Bahçeyi sulamıştır.;Hemen yola çıkmıştır.;Dereden balık tutmuştur.|Bu deyim, birini kandırmak için türlü nedenler sıralamayı anlatır.
      “Teyzemin mutfağı bal dök yala!” Mutfak nasılmış?|Tertemiz|Dağınık;Küçücük;Bal dolu|Bir yerin çok temiz olduğunu anlatır.|sponge
      “On kişilik yemek yaptık, yirmi kişi geldi.” Hangi atasözü bu durumu anlatır?|Evdeki hesap çarşıya uymaz.|Öfkeyle kalkan zararla oturur.;Dost acı söyler.;Ağaç yaşken eğilir.|İşler her zaman planladığımız gibi gitmez.
      “Üşütüp hastalanınca Alp’in aklı başına geldi, montunu giydi.” Alp ne yapmıştır?|Hatasından ders almıştır.|Aklını yitirmiştir.;Yeni montunu kaybetmiştir.;Hiç hastalanmamıştır.|Aklı başına gelmek: yanlışını anlayıp doğru davranmak.
      “Bu küçücük karıncanın bunu taşıdığını aklım almıyor.” Konuşan kişi ne hissediyor?|İnanmakta zorlanıyor.|Çok kızıyor.;Karıncadan çok korkuyor.;Hemen inanıyor.|Aklı almamak: inanılacak gibi bulmamak.|ant`),
  ],
  'tr4-t3-deyim-sec': sec(`
    Aynı şeyi saatlerce anlatıp dinleyeni bıktırmak anlamına gelen deyim hangisidir?|kafa ütülemek|kulak vermek;el ele vermek;göz atmak|Kafa ütülemek: gereksiz ve çok konuşup bıktırmak.
    “Unu hiç ölçmedim, … koydum.” diyen aşçının cümlesine hangi söz gelir?|göz kararı|can kulağıyla;dört gözle;ağız açtırmadan|Göz kararı: ölçmeden, bakarak yapılan tahmin.|cook
    “Bu tepeye çıkabilirim.” diyen dağcı, tepeyi başarabileceği bir iş olarak görüyor. Ne yapmıştır?|gözüne kestirmiştir|gözden düşmüştür;göz yummuştur;göz boyamıştır|Gözüne kestirmek: bir işi başarabileceğine inanmak.|mountain
    Yaptığı resimle herkesi hayran bırakan birinin yaptığını hangi deyim anlatır?|göz kamaştırmak|gözden düşmek;göz gezdirmek;göz yummak|Göz kamaştırmak: güzelliğiyle, başarısıyla hayran bırakmak.|artist
    Toplantıda hep kendisi konuşup kimseye söz vermeyen kişi ne yapmış olur?|ağız açtırmamış|kulak vermiş;yol göstermiş;söz dinlemiş|Ağız açtırmamak: başkalarının konuşmasına engel olmak.
    “Başın dara düşerse beni ara.” diyen kişi ne zaman aranmak istiyor?|Sıkıntıya düşünce|Şapkan küçük gelince;Keyfin yerine gelince;Yolun kısalınca|Başı dara düşmek: sıkıntıya, zor duruma düşmek.|telephone
    Tatile çıkacağı için coşup yerinde duramayan Ozan’ı hangi cümle anlatır?|Ozan kabına sığmıyor.|Ozan kafa tutuyor.;Ozan kulak asmıyor.;Ozan yaka silkiyor.|Kabına sığmamak: coşkusunu, duygularını tutamamak.
    “Komşular bu gürültüden yaka silkti.” Komşular nasıl hissediyor?|Bıkkın|Sevinçli;Gururlu;Meraklı|Yaka silkmek: bezmek, usanmak.
    Yarışmalarda hep kazanan, yenilmeyen biri için hangi deyim kullanılır?|sırtı yere gelmemek|kabuğuna çekilmek;başı dara düşmek;kulak asmamak|Güreşte yenilenin sırtı yere değer. Deyim de buradan gelir.|trophy
    Kedisi kaybolan Duru’nun kaygılanıp çok üzüldüğünü hangi cümle anlatır?|Duru’nun içi eridi.|Duru’nun yüzü güldü.;Duru’nun gözleri parladı.;Duru’nun etekleri zil çaldı.|İçi erimek: çok üzülmek, kaygılanmak.|cat
    Hangi cümlede deyim duruma uygun kullanılmamıştır?|Çok sevinince ateş püskürdü.|Çok telaşlanınca etekleri tutuştu.;Coşkudan kabına sığmadı.;Çok yürüyünce ayaklarına kara sular indi.|Ateş püskürmek sevinci değil, öfkeyi anlatır.
    Hangi iki deyim aynı duyguyu anlatır?|havalara uçmak – içi içine sığmamak|içi erimek – ağzı kulaklarına varmak;ateş püskürmek – etekleri zil çalmak;akla karayı seçmek – göze girmek|İkisi de büyük bir sevinci anlatır.`),
  'tr4-t3-olay-sirasi': [
    ...sira(`
      Bulunan cüzdan: olayları oluş sırasına göre diz.|Esin yolda bir cüzdan buldu > İçindeki adresi okudu > Cüzdanı sahibine götürdü > Sahibi sevinçten uçtu|Bulmak, araştırmak, teslim etmek ve sevinmek.|banknote
      Aceleci Cem: olayları oluş sırasına göre diz.|Ödevine aceleyle başladı > Yanlış sayfayı çözdüğünü gördü > Ödevi baştan, dikkatle yaptı > Bir daha hiç acele etmedi|Acele işe şeytan karışır.|notebook
      Satranç turnuvası: olayları oluş sırasına göre diz.|Levent ilk maçlarını kaybetti > Bir ay düzenli çalıştı > Turnuvada finale kaldı > Kupayı kazandı|Çalışmak onu başarıya götürdü.|trophy
      Küçük bostan: olayları oluş sırasına göre diz.|İki kardeş toprağı kazdı > Domates fidesi diktiler > Fideleri her gün suladılar > İlk domatesleri topladılar|Bakarsan bağ olur.|tomato
      Karanlık akşam: olayları oluş sırasına göre diz.|Birden ışıklar söndü > Dedem bir mum yaktı > Mum ışığında masal dinledik > Işıklar gelince mumu söndürdük|Işıkların sönmesi başlangıç, gelmesi sonuçtur.|candle
      Atasözünü kur: Uzaktaki şeyler olduğundan güzel görünür.|Davulun > sesi > uzaktan > hoş gelir.|Atasözlerinin sözcükleri ve sırası kalıplaşmıştır.|drum
      Atasözünü kur: Başkasının küçük yardımlarıyla sürekli iş yürütülemez.|Taşıma > suyla > değirmen > dönmez.|Bir işi yürütmek için kendi gücümüz de olmalıdır.|water2
      Atasözünü kur: Dostlar hayatımızı güzelleştirir.|Ağaç > yaprağıyla, > insan > dostuyla güzeldir.|Virgül ve büyük harf sıralamada ipucu verir.|tree`),
    ...sec(`
      “Suna’nın önce etekleri tutuştu, sonra işe dört elle sarıldı, sonunda havalara uçtu.” Sırayla ne oldu?|Telaşlandı, işe girişti, sevindi|Sevindi, işe girişti, telaşlandı;Telaşlandı, sevindi, işe girişti;İşe girişti, telaşlandı, sevindi|Her deyim bir durumu anlatır: telaş, işe başlama, sevinç.
      “Kumbarasını açtı, parasını saydı, kitapçıya koştu.” Bundan sonra ne olması beklenir?|Kitap satın alması|Para biriktirmeye başlaması;Kumbarayı açması;Parasını sayması|Olayların akışı bir sonraki olayı sezdirir.|books
      “Yolda yağmur başladı. Şemsiyemi evde unutmuştum. …” Boşluğa hangi olay gelir?|Sırılsıklam oldum.|Şemsiyemi hemen açtım.;Gökyüzü bulutlandı.;Evden çıkmaya hazırlandım.|Şemsiyesi olmayan kişi yağmurda ıslanır.|rain
      Bir olay yazısında “ertesi gün” sözü neyi bildirir?|Bir gün sonrasını|Bir gün öncesini;Aynı günün akşamını;Bir hafta sonrasını|Zaman bildiren sözler olayları sıraya koymaya yardım eder.|calendar
      “Maçı kazandık. Takım kuruldu. Her gün çalıştık.” Doğru sıralamada ilk cümle hangisidir?|Takım kuruldu.|Maçı kazandık.;Her gün çalıştık.|Önce takım kurulur, sonra çalışılır, sonunda maç kazanılır.|ball
      “Zil çaldı, öğrenciler sınıfa girdi, ders başladı.” İlk olay hangisidir?|Zilin çalması|Dersin başlaması;Sınıfa girilmesi;Dersin bitmesi|Zilin çalması öteki olayları başlatmıştır.|bell
      “Lokantaya girdik. … Yemeğimizi yedik.” Araya hangi olay gelebilir?|Garsona siparişimizi verdik.|Lokantadan ayrıldık.;Yemekten sonra bir de çay içtik.;Eve dönüp dinlendik.|Yemek gelmeden önce sipariş verilir.|forkplate`),
  ],
  'tr4-t3-atasozu-dy': sec(`
    “İşten artmaz, dişten artar.” atasözüne uyan davranış hangisidir?|Tutumlu harcamak|Diş fırçalamak;Çok yemek yemek;Parayı saymamak|“Dişten artırmak” burada harcamalardan kısmak demektir.
    “Arkadaşını söyle, kim olduğunu söyleyeyim.” Bu atasözü hangi konuyla ilgilidir?|Arkadaş seçimi|Sır saklama;Adını söyleme;Soru sorma|İnsan, arkadaşlarına benzer. Bu yüzden arkadaşımızı iyi seçmeliyiz.|friends
    “Dikensiz gül olmaz.” sözünden hangi sonuç çıkar?|Güzel şeylerin zor yanı da olur.|Güller dikensiz yetişir.;Bahçe işleri herkes için kolaydır.;Çiçekler koparılmalıdır.|Gül güzelliği, diken zorluğu anlatır.|rose
    “Doğru söz yemin istemez.” atasözünün konusu nedir?|Dürüstlük|Tutumluluk;Temizlik;Misafirlik|Doğru söyleyen kişinin yemin etmesine gerek yoktur.
    “Akıl akıldan üstündür.” atasözüne inanan kişi ne yapar?|Başkalarının fikrini sorar.|Her kararı tek başına verir.;Kimseyle konuşmaz.;Fikrini hiç söylemez.|Bizim aklımıza gelmeyen, başkasının aklına gelebilir.
    “Güvenme varlığa, düşersin darlığa.” Bu atasözü hangi davranışa karşı uyarır?|Hesapsız harcamaya|Geç yatmaya;Yüksek sesle konuşmaya;Yalnız gezmeye|Çok parası olan da dikkatsiz harcarsa sıkıntıya düşebilir.
    “Ağacı kurt, insanı dert yer.” atasözünde ne anlatılmıştır?|Üzüntü insanı yıpratır.|Kurtlar yalnız ağaç yer.;Ağaçlar çabuk kurur.;Dertli insan çok yer.|Kurdun ağaca verdiği zarar, üzüntünün insana verdiği zarara benzetilmiştir.
    Umudunu yitiren arkadaşına “Gün doğmadan neler doğar.” diyen kişi ne demek ister?|Güzel gelişmeler olabilir.|Erken kalkmalısın.;Yarın güneş geç doğacak.;Artık umut kalmadı.|Beklenmedik anda iyi şeyler olabilir.|sunrise
    “Aklın yolu birdir.” atasözü hangi durumda söylenir?|Herkes aynı doğruda birleşince|Gezgin yolunu şaşırınca;Kimse birbiriyle anlaşmayınca;Köye yeni bir yol yapılınca|Aklını kullanan kişiler aynı doğru sonuca varır.
    Hangi atasözü öğüdünü gerçek anlamlı sözcüklerle, açıkça verir?|Bugünün işini yarına bırakma.|Ağaç yaşken eğilir.;Damlaya damlaya göl olur.;Üzüm üzüme baka baka kararır.|Öteki atasözlerinde ağaç, göl ve üzüm sözcükleri mecazlı kullanılmıştır.
    “İnsan yedisinde ne ise … de odur.” Boşluğa hangi sözcük gelir?|yetmişinde|okulunda;yirmisinde;evinde|Çocuklukta kazanılan alışkanlıklar kolay kolay değişmez.
    “Kaz gelecek yerden tavuk esirgenmez.” atasözüne uyan davranış hangisidir?|Büyük kazanç için küçük harcama|Kümeste kaz ve tavuk besleme;Elindeki parayı hiç harcamama;Kimseden yardım istememe|Daha büyük bir kazanç için küçük harcamalar göze alınır.`),
}
