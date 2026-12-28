/** 4. SINIF FEN BİLİMLERİ · 7. ünite ek soruları: basit elektrik devreleri (sınırlar: docs/meb-kitaplar/analiz/fen-bilimleri-4.md)
 *  Güvenlik: deneyler yalnız pille ve bir büyükle; priz, ıslak el, çatlak ampul, akmış pil için doğru cevap hep "dokunma, haber ver". */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN4U7: Record<string, Gen[]> = {
  'fen4-u7-devre-elemanlari': [...sec(`
    Kabloların dışı neden plastikle kaplıdır?|Elektrik elimize ulaşmasın diye|Elektrik daha renkli olsun diye;Kablo suda yüzsün diye;Mıknatıs kabloyu çeksin diye|Plastik elektriği iletmez, bizi korur.|plug
    Elektriğin dolaştığı kapalı yola ne ad verilir?|Elektrik devresi|Pil yatağı;Elektrik düğmesi;Kablo kılıfı|Pilden çıkan elektrik devre boyunca dolaşıp pile döner.
    Masada ampul, duy, kablo ve anahtar var. Ampulü yakmak için ne eksiktir?|Pil|İkinci anahtar;Cam bardak;Mıknatıs|Devreye enerji veren eleman pildir.
    Kalem pilin çıkıntılı ucu hangi kutuptur?|Artı (+) kutup|Eksi (−) kutup;Kuzey kutbu;Güney kutbu|Kalem pilde çıkıntılı uç artı, düz uç eksi kutuptur.|battery
    Devre elemanı ve görev eşleştirmelerinden hangisi yanlıştır?|Duy: elektriği üretir|Pil: enerji verir;Ampul: ışık verir;Kablo: elektriği taşır|Duy elektrik üretmez, ampulün takıldığı yerdir.
    Devrede kablo yerine yün iplik kullanılırsa ampul neden yanmaz?|İplik elektriği iletmez|İplik pili ıslatır;İplik ampulden ağırdır;İplik elektriği büyütür|Elektriğin geçmesi için içinde metal tel olan kablo gerekir.
    Bazı el fenerlerinde neden birden çok pil vardır?|Daha çok enerji gerektiği için|Fener daha renkli olsun diye;Piller birbirini soğutsun diye;Ampul hiç yanmasın diye|Daha güçlü ışık için bir pil yeterli olmayabilir.|battery2
    Duy ile pil yatağının ortak yönü nedir?|Bir devre elemanını yerinde tutarlar|İkisi de devreye sürekli enerji verir;İkisi de ışık yayar;İkisi de kendi kendine döner|Duy ampulü, pil yatağı ise pili yerinde tutar.
    Anahtar, açılıp kapanan bir köprüye benzetiliyor. Köprü kalkınca ne olur?|Elektrik karşıya geçemez|Elektrik daha hızlı geçer;Pil daha çok dolar;Ampul büyür|Anahtar açılınca elektriğin yolu kesilir.`), ...sira(`
    Elemanları görevlerine göre diz: önce enerji veren, sonra devreyi açıp kapatan, en son ışık veren.|Pil > Anahtar > Ampul|Pil enerji verir, anahtar yolu açıp kapatır, ampul ışık verir.`), ...dy(`
    -Kabloların içinden su akar.|Kablonun içinde metal tel vardır, elektriği bu tel taşır.
    +Pildeki enerji kullanıldıkça azalır.|Bu yüzden bir süre sonra pil biter ve değiştirilir.`)],

  'fen4-u7-eleman-mi': [...sec(`
    Elif’in devre kutusunda pil, duy, silgi ve kablo var. Hangisi kutuya yanlışlıkla konmuştur?|Silgi|Pil;Duy;Kablo|Silginin basit elektrik devresinde bir görevi yoktur.
    Pil, kablo ve ampulden oluşan devreyi istediğinde söndürmek istiyorsun. Neyi eklersin?|Anahtar|İkinci ampul;Mıknatıs;Cetvel|Anahtar, devreyi kolayca açıp kapatmamızı sağlar.|key2
    Mum da ışık verir. Neden devre elemanı sayılmaz?|Elektrikle çalışmaz|Çok az ışık verir;Beyaz renklidir;Eriyince küçülür|Mum yanarak ışık verir, devrede görev almaz.|candle
    “Pil, makas, ampul, cetvel, duy” sözcüklerinden kaçı devre elemanıdır?|3|2;4;5|Pil, ampul ve duy devre elemanıdır.|numbers
    Bir büyüğünle bozuk oyuncağı söktün. Hangi parça devrende işine yarar?|Pil yatağı|Plastik tekerlek;Boyalı gövde;Lastik bant|Pil yatağı, devrede pili yerinde tutar.|robot
    Bir parçanın devre elemanı olup olmadığını nasıl anlarız?|Devredeki görevine bakarak|Rengine ve biçimine bakarak;Terazide ağırlığını ölçerek;Yaklaşıp kokusuna bakarak|Devre elemanının elektriği taşımak ya da kullanmak gibi bir görevi vardır.
    Hangi seçenekteki iki parça da basit elektrik devresinde kullanılır?|Ampul ve pil yatağı|Ampul ve büyüteç;Makas ve kablo;Defter ve duy|Büyüteç, makas ve defterin devrede görevi yoktur.`), ...dy(`
    +Duy tek başına ışık vermez.|Duy yalnızca ampulün takıldığı yerdir, ışığı ampul verir.
    -Teli kopmuş bir ampul devrede ışık verebilir.|İnce teli kopan ampulden elektrik geçemez.`)],

  'fen4-u7-devre-kur': [...sira(`
    Çalışan devreyi güvenle toplama adımlarını sırala.|Anahtarı aç > Ampulün söndüğünü gör > Kabloları pilden ayır > Elemanları kutuya koy|Önce elektriğin yolu kesilir, sonra parçalar sökülür.
    Elektriğin evdeki lambaya ulaşmasını sırala.|Santralde elektrik üretilir > Kablolarla şehre taşınır > Evdeki düğmeye basılır > Lamba ışık verir|Elektrik santralden evimize kablolarla gelir.|factory
    Büyüklerin evde ampul değiştirirken izlediği adımları sırala.|Elektrik kapatılır > Ampulün soğuması beklenir > Eski ampul çıkarılır > Yeni ampul takılır|Bu işi yalnızca büyükler ve elektrik kapalıyken yapar.|bulb
    El feneri maketi yapma adımlarını sırala (bir büyüğün yardımıyla).|Gerekli malzemeleri listele > Pil ve ampulle devreyi kur > Ampulün yandığını kontrol et > Yanan devreyi gövdeye yerleştir|Devre çalışıyorsa gövdeye yerleştirilir.|tools
    Anahtarın görevini gösteren deneyi sırala.|Devreyi anahtar açıkken kur > Ampulün yanmadığını gör > Anahtarı kapat > Ampulün yandığını gör|Anahtar kapanınca elektriğin yolu tamamlanır.
    Devre deneyinde bilim insanı gibi çalışma adımlarını sırala.|Merak ettiğin soruyu yaz > Tahminini yaz > Devreyi kurup dene > Sonucu tahmininle karşılaştır|Bilimde önce soru sorar, sonra deneyle yanıt ararız.|lab
    Pil, anahtar ve ampul sırayla bağlı. Elektriğin yolunu pilin (+) ucundan başlayarak sırala.|Pilin (+) ucu > Anahtar > Ampul > Pilin (−) ucu|Elektrik bütün elemanlardan geçip pilin öbür ucuna ulaşır.|battery`), ...sec(`
    Kaan iki kabloyu da pilin (+) ucuna bağladı. Ampul neden yanmaz?|Elektrik öbür kutba ulaşamaz|Pil iki kat hızlı dolar;Ampul çok fazla ısınır;Kablolar birbirini iter|Kablolardan biri (+), öbürü (−) uca bağlanmalıdır.
    Bir ampulü yakmak için en az hangileri gerekir?|Pil, kablo ve ampul|Pil, duy ve anahtar;Kablo, duy ve ampul;Anahtar, duy ve kablo|Enerji kaynağı, taşıyıcı ve ampul olmadan ışık olmaz.
    Devreyi kurarken anahtar neden açık tutulur?|Elektrik geçmeden çalışmak için|Pildeki enerjiyi hızla bitirmek için;Ampulü ısıtmak için;Kabloyu uzatmak için|Anahtar açıkken elektrik dolaşmaz, güvenle bağlantı yaparız.
    Pil yatağındaki (+) ve (−) işaretleri ne işe yarar?|Pilin hangi yönde takılacağını gösterir|Pilin kaç lira olduğunu gösterir;Ampulün rengini gösterir;Kablonun uzunluğunu gösterir|Pilin (+) ucu yataktaki (+) işaretine gelmelidir.|battery2
    Devren ilk denemede çalışmadı. En doğru davranış hangisidir?|Bağlantıları tek tek kontrol etmek|Devreyi evdeki prize bağlamak;Ampulü kırıp içine bakmak;Pile çekiçle vurmak|Gevşek bir bağlantı devrenin çalışmasını engelleyebilir.|detective
    Kablonun ucundaki plastik soyulmadan bağlandı. Sonuç ne olur?|Elektrik geçmez, ampul yanmaz|Ampul daha parlak yanar;Pil kendi kendine dolar;Kablo ışık yayar|Metal tel pile ve ampule değmezse elektrik geçemez.
    Bir devrede 3 kablo kullanılıyor. 5 grubun her biri bir devre kurarsa kaç kablo gerekir?|15|3;5;8|5 × 3 = 15 kablo gerekir.|numbers
    Deney bitince devre kapalı ve ampul yanar durumda bırakılırsa ne olur?|Pil boşuna biter|Pil daha çok dolar;Ampul büyür;Kablolar kısalır|Ampul yandıkça pildeki enerji azalır.
    “Elektrik, pilin bir kutbundan çıkar ve … ulaşır.” Boşluğa hangisi gelir?|pilin öbür kutbuna|ampulün camına;masanın üstüne;kablonun dış yüzüne|Devrede elektrik pilden çıkıp yine pile döner.
    Devre kurarken yanımızda kim olmalıdır?|Bir yetişkin|Evcil hayvanımız;Yalnızca arkadaşımız;Hiç kimse|Deneylerimizi hep bir yetişkinin yardımıyla yaparız.|teacher`), ...dy(`
    +Devre kurmadan önce ellerimizin kuru olmasına dikkat ederiz.|Su elektriği iletebilir, bu yüzden ıslak elle çalışılmaz.
    -Ampulü duya gevşek takmak gerekir.|Gevşek ampul bağlantıyı keser ve yanmaz.`)],

  'fen4-u7-ariza-dedektifi': [...sec(`
    El feneri sallandıkça bir yanıp bir sönüyor. En olası neden hangisidir?|Bir bağlantı gevşektir|Pil çok yenidir;Fener çok hafiftir;Oda çok aydınlıktır|Sallanınca elektriğin yolu bir kesilip bir tamamlanıyor.
    Fenerin ışığı günden güne zayıflıyor. Bunun nedeni ne olabilir?|Pilin bitmek üzere olması|Pilin fazla dolması;Düğmenin renginin solması;Camın yeni silinmesi|Pildeki enerji azaldıkça ampul daha az ışık verir.|battery2
    Yalnızca ampul değiştirildi ve devre çalıştı. Arıza neredeydi?|Eski ampulde|Pilde;Anahtarda;Kabloda|Öbür elemanlar değişmediği hâlde ampul yandı.|bulb
    Kumandanın pillerini yeniledin ama kumanda çalışmıyor. Önce neyi kontrol edersin?|Pillerin yönünü|Kumandanın rengini;Televizyonun boyunu;Odanın sıcaklığını|Ters takılan pil devreye enerji veremez.
    Çalışmayan fenerin pilini sağlam bir fenere taktın, o fener yandı. Ne anlarsın?|Pil sağlamdır|Pil bitmiştir;Sağlam fener bozulmuştur;Pil ters üretilmiştir|Pil enerji veriyor, sorun ilk fenerin başka bir yerindedir.|thinking
    Eski fenerin pil yatağında beyaz tozlar ve sızıntı var. Ne yaparsın?|Dokunmam, büyüğüme söylerim|Tozları parmağımla silerim;Pilleri bol suyla yıkarım;Koklayıp ne olduğunu anlarım|Akmış pildeki maddeler cildimize ve gözümüze zarar verir.|noentry
    Ampulün camı çatlamış. Devrede kullanılır mı?|Hayır, kırılıp elimizi kesebilir|Evet, daha çok ışık verir;Evet, bantla sarınca güvenlidir;Hayır, çünkü rengi değişmiştir|Çatlak ampule dokunmaz, bir büyüğe haber veririz.
    Arıza ararken parçaları neden teker teker değiştiririz?|Hangisinin bozuk olduğunu bulmak için|Devreyi daha ağır yapmak için;Bütün parçaları bitirmek için;Bitmiş pili daha çabuk doldurmak için|Hepsini birden değiştirirsek arızalı parçayı bilemeyiz.|detective
    Hangisi ampulün yanmasını engellemez?|Kablonun mavi renkli olması|Pilin bitmiş olması;Ampulün gevşek olması;Kablonun kopuk olması|Plastik kaplamanın rengi elektriğin geçişini etkilemez.`), ...sira(`
    Defne’nin arıza bulma hikâyesini sırala.|Devre kurulur ama ampul yanmaz > Defne önce pili yeniler > Ampul yine yanmaz > Kopuk kablo değişir, ampul yanar|Bir neden elenince sıradaki neden araştırılır.|magnifier`), ...dy(`
    +Dışı yepyeni görünen bir pil bitmiş olabilir.|Pilin bitip bitmediği dış görünüşünden anlaşılmaz.
    -Çalışmayan devreye su dökmek arızayı giderir.|Su ile elektrik bir araya gelirse tehlikeli olur.`)],

  'fen4-u7-evdeki-devre': [...sec(`
    Evimizdeki elektrik kabloları genellikle nerededir?|Duvarların içinde|Su borularında;Perdelerin içinde;Buzdolabında|Kablolar güvenlik için duvarların içinden geçirilir.|house
    Buzdolabı neden kalem pille çalıştırılmaz?|Çok daha fazla enerji ister|Pilin rengi uygun değildir;Buzdolabı elektriksiz çalışır;Pil soğukta kaybolur|Küçük pillerin enerjisi büyük aletlere yetmez.
    Bir hafta tatile çıkan aile, evdeki televizyon için ne yapmalıdır?|Fişini prizden çekmelidir|Sesini kısıp açık bırakmalıdır;Üstünü örtüp açık bırakmalıdır;Kumandanın pilini yenilemelidir|Fişi çekilen alet hiç elektrik harcamaz. Bu işi büyükler yapar.|television
    Islak elle elektrik düğmesine neden dokunmayız?|Elektrik çarpabilir|Düğme paslanıp düşer;Lamba renk değiştirir;Elimiz daha geç kurur|Su elektriği iletebilir, elimizi önce kurularız.|zap
    Bir fiş prizden nasıl çıkarılmalıdır?|Fişin gövdesinden tutularak|Kablosundan hızla çekilerek;Üstüne basılarak;Islak bezle tutularak|Kablodan çekmek kabloyu koparabilir. Küçükler büyüğünden yardım ister.|plug
    Evdeki hangi eşya genellikle pille çalışır?|Duvar saati|Çamaşır makinesi;Fırın;Ütü|Duvar saati az enerji ister, küçük bir pil yeter.|clock
    Bütün mahallede ışıklar aynı anda söndü. En olası neden hangisidir?|Elektrik kesilmiştir|Bütün ampuller eskimiştir;Herkes düğmesini kapatmıştır;Bütün piller bitmiştir|Evlere gelen elektrik kesilince hiçbir lamba yanmaz.
    Öbür odalarda ışık var, yalnızca senin odandaki lamba yanmıyor. En olası neden nedir?|Lambanın ampulü bozulmuştur|Şehirde elektrik kesilmiştir;Santral durmuştur;Komşunun lambası yanmıştır|Evde elektrik olduğuna göre sorun o odadaki lambadadır.|bulb2
    Basit devrede pilin yaptığı işi evimizde ne yapar?|Santralden gelen elektrik|Duvardaki elektrik düğmesi;Tavandaki lamba;Odanın kapısı|İkisi de devreye enerji sağlar.
    Bir masa lambasında hangi devre elemanları bulunur?|Ampul, duy, kablo ve anahtar|Ampul, silgi, cetvel ve kablo;Duy, makas, kalem ve ampul;Kablo, kâğıt, iplik ve anahtar|Lambanın düğmesi anahtardır, ampul de duya takılır.|bulb`), ...sira(`
    Odanın ışığını yakınca olanları sırala.|Düğmeye basılır > Elektriğin yolu tamamlanır > Elektrik lambaya ulaşır > Oda aydınlanır|Düğme, basit devredeki anahtar gibi çalışır.|house`), ...dy(`
    -Bozulan prizi çocuklar kendileri onarabilir.|Priz çok tehlikelidir, onarımı uzman kişiler yapar.
    +Kapı zilinin de bir düğmesi ve devresi vardır.|Düğmeye basınca devre tamamlanır ve zil çalar.`)],

  'fen4-u7-devre-dogru-mu': [...sec(`
    Devre notlarından hangisi yanlıştır?|Ampul pili doldurur|Kablo elektriği taşır;Pil enerji sağlar;Anahtar yolu açıp kapatır|Ampul pili doldurmaz, pildeki enerjiyi kullanır.|notebook
    Devrede “anahtar kapalı” sözü ne anlama gelir?|Elektriğin yolu tamamdır|Elektriğin yolu kesiktir;Pil bitmiştir;Ampul sökülmüştür|Kapı kapalıyken geçilmez ama anahtar kapalıyken elektrik geçer.
    Islak bir masada neden devre kurmayız?|Su elektriği iletebilir|Su ampulü büyütür;Su pili hafifletir;Su kabloyu boyar|Su ve elektrik bir arada tehlikelidir, masa kuru olmalıdır.|water2
    Anahtarı olmayan basit bir devrede ampulü nasıl söndürürsün?|Bir kabloyu pilden ayırarak|Ampule üfleyerek;Masayı sallayarak;Odanın perdesini sonuna dek açarak|Bağlantı ayrılınca elektriğin yolu kesilir.
    Devrede daha uzun kablo kullanmak ampulün yanmasını tümüyle engeller mi?|Hayır, yol tamamsa ampul yanar|Evet, uzun kablodan elektrik geçmez;Evet, uzun kablo pili hemen bitirir;Hayır, çünkü kablo gerekmez|Önemli olan bağlantıların kopuksuz olmasıdır.
    Duy kullanılmayan bir devrede ampul yanabilir mi?|Evet, kablolar ampule değerse yanar|Evet, pil olmasa bile hemen yanar;Hayır, çünkü elektriği duy üretir;Hayır, duy olmazsa pil enerji vermez|Duy yalnızca ampulü yerinde tutar, elektriği kablolar taşır.|bulb2
    Rayın bir parçası eksikse tren geçemez. Devrede rayın görevini hangisi yapar?|Kablolar|Ampulün camı;Pilin rengi;Masanın üstü|Elektrik kablolar boyunca ilerler, kopukluk olunca geçemez.|train
    Yanan bir ampulü hangisi söndürmez?|Devreyi başka odada çalıştırmak|Pili yatağından çıkarmak;Anahtarı açmak;Kabloyu koparmak|Yer değişse de devre tamamsa ampul yanar.
    A: yeni pil, kapalı anahtar. B: bitik pil, kapalı anahtar. C: yeni pil, açık anahtar. Hangi ampul yanar?|Yalnızca A|Yalnızca B;Yalnızca C;A ve C|Ampulün yanması için hem enerji hem kapalı anahtar gerekir.|bulb
    “Ampul yanmıyorsa pil kesin bitmiştir.” diyen Yağız’a ne söylersin?|“Başka nedenler de olabilir.”|“Evet, tek neden budur.”;“Hayır, piller hiç bitmez.”;“Evet, ampuller hiç bozulmaz.”|Gevşek kablo, bozuk ampul ya da açık anahtar da neden olabilir.|thinking`), ...sira(`
    Anahtar açılınca devrede olanları sırala.|Anahtar açılır > Elektriğin yolu kesilir > Ampule elektrik ulaşmaz > Ampul söner|Anahtarın açılması elektriğin yolunu keser.`), ...dy(`
    -Kalem pil ile prizdeki elektrik aynı güçtedir.|Prizdeki elektrik çok daha güçlü ve tehlikelidir, onunla deney yapılmaz.
    +Işıklı oyuncakların içinde de elektrik devresi vardır.|Oyuncaktaki pil, kablo ve lamba birlikte bir devre oluşturur.`)],
}
