/** 3. SINIF FEN · 5. ünite (Hareketi Keşfediyorum) ek soruları — FB.3.5.1, FB.3.5.2; hareket durumu yalnız beş tanedir, kuvvetin birimi ve sürtünme yoktur */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const FEN3U5: Record<string, Gen[]> = {
  'fen3-u5-hangi-hareket': sec(`
    Topaç masada durmadan kendi etrafında hareket ediyor. Bu hangi hareket durumudur?|Dönme|Sallanma;Yavaşlama;Yön değiştirme|Kendi etrafında yapılan dairesel hareket dönmedir.
    Köpek koşarken birden sağa saptı. Hangi hareket durumu oluştu?|Yön değiştirme|Dönme;Sallanma;Yavaşlama|Bir yöne giderken başka yöne geçti.|dog
    Beşikteki bebek bir ileri bir geri gidiyor. Aynı hareketi hangisi yapar?|Duvar saatinin sarkacı|Kalkan uçak;Matkabın ucu;Durağa yanaşan tramvay|İkisi de ileri geri tekrarlanan sallanma hareketi yapar.|baby
    Dönme dolap ile tekerleğin ortak hareketi nedir?|Dönme|Sallanma;Yön değiştirme;Yavaşlama|İkisi de kendi etrafında döner.|wheel
    Kaykayı dik yokuştan aşağı bıraktık. Kaykay inerken ne yapar?|Hızlanır|Yavaşlar;Olduğu yerde sallanır;Olduğu yerde döner|Yokuş aşağı giden cisim gittikçe daha hızlı ilerler.
    Havaya atılan top yükselirken hızı nasıl değişir?|Azalır|Artar;Hiç değişmez;Bir artar bir azalır|Top yükseldikçe yavaşlar, sonra yere doğru düşer.|ball
    Üçü yavaşlama, biri hızlanma örneği. Hızlanma olan hangisi?|Yarışa başlayan koşucu|Garaja giren kamyon;Kırmızı ışıkta duran taksi;Yokuş çıkan yorgun bisikletli|Koşucu hareketsizken harekete geçer ve hızlanır.|running
    Bir salyangoz ilerlerken önüne taş çıktı, yandan dolaştı. Salyangozun hareketinde ne değişti?|Yönü|Rengi;Boyu;Canlı olması|Engeli görünce başka yöne geçti.|snail
    Boşluğu doldur: “Bir varlığın yerini ya da konumunu değiştirmesine … denir.”|hareket|durma;şekil;renk|Yer veya konum değişikliği harekettir.
    Tren istasyona yaklaşırken makinist ne yapar ki yolcular güvenle insin?|Treni yavaşlatır|Treni hızlandırır;Treni sallar;Treni yoldan çıkarır|Tren yavaşlayıp durunca yolcular güvenle iner.|train
    “Rüzgârda hamak bir o yana bir bu yana gitti.” Cümledeki hareket hangisidir?|Sallanma|Dönme;Hızlanma;Yavaşlama|İleri geri tekrar eden hareket sallanmadır.
    Hızlanan bir araba için hangisi doğrudur?|Aynı sürede daha uzak gider|Giderek daha yavaş gider;Yerinden kıpırdamaz;Kendi etrafında döner|Hızlanan varlık, aynı sürede daha çok yol alır.|car
    Çamaşır makinesi çalışırken içindeki kazan hangi hareketi yapar?|Dönme|Yön değiştirme;Yavaşlama;Durma|Kazan kendi etrafında döner, çamaşırlar yıkanır.`),

  'fen3-u5-parkta-hareket': [...oku(`Uçurtma Günü|kite|Toprak uçurtmasını alıp çimenlikte koşmaya başladı. Uçurtma havalandı. Bir ağaca yaklaşınca Toprak adımlarını ağırlaştırdı. Sonra sola sapıp boş alana geçti. Uçurtmanın renkli kuyruğu rüzgârda bir sağa bir sola gidip geliyordu. Toprak çok sevindi, kollarını açıp olduğu yerde iki tur attı.`, `
    “Toprak koşmaya başladı.” Bu hangi hareket durumudur?|Hızlanma|Sallanma;Dönme;Yavaşlama|Hareketsizken harekete geçmek hızlanmadır.
    Ağaca yaklaşınca Toprak ne yaptı?|Yavaşladı|Hızlandı;Yerinde döndü;Sallandı|Adımlarını ağırlaştırmak yavaşlamaktır.
    Uçurtmanın kuyruğu hangi hareketi yaptı?|Sallanma|Dönme;Hızlanma;Yavaşlama|Bir sağa bir sola gidip gelmek sallanmadır.
    Toprak olduğu yerde iki tur atınca hangi hareketi yaptı?|Dönme|Yavaşlama;Hızlanma;Sallanma|Kendi etrafında tur atmak dönmedir.`), ...oku(`Bisiklet Turu|bicycle|Işık kaskını taktı, bisikletine bindi ve pedalları çevirdi. Bisiklet hızlandı. Yolun ortasında bir güvercin vardı. Işık frene hafifçe dokundu, bisiklet yavaşladı. Güvercin uçup gidince Işık havuzun yanındaki yola saptı. Turu bitince bisikletini park etti ve kaskını çıkardı.`, `
    Işık güvercini görünce neden doğru davrandı?|Yavaşlayıp kazayı önledi|Hızlanıp yanından geçti;Zil çalmadan üstüne sürdü;Gözlerini kapattı|Zamanında yavaşlamak hem canlıyı hem sürücüyü korur.
    Bisikletin yön değiştirdiği an hangisidir?|Havuzun yanındaki yola saptığı an|Kaskını taktığı an;Pedalları çevirdiği an;Bisikleti park ettiği an|Başka yola geçmek yön değiştirmedir.
    Bu metinde hangi hareket durumu yoktur?|Bisikletin sallanması|Bisikletin hızlanması;Bisikletin yavaşlaması;Bisikletin yön değiştirmesi|Metinde hızlanma, yavaşlama ve yön değiştirme anlatılıyor.`), ...sira(`
    Kaydırakta olanları sırala.|Merdiveni tırman > Üstte otur > Hızlanarak kay > Aşağıda yavaşlayıp dur|Kayarken hızlanırız, sonunda yavaşlayıp dururuz.
    Salıncakta olanları sırala.|Salıncağa otur > Arkadaşın seni itsin > İleri geri sallan > Durunca salıncaktan in|Salıncak tam durmadan inilmez.
    Parktaki top oyununu sırala.|Topa vur > Top hızlanır > Top duvara çarpar > Top yön değiştirir|Duvara çarpan top başka yöne gider.|ball
    Köpek gezisini sırala.|Tasmayı tak > Parka doğru yürü > Köpekle birlikte koş > Yavaşlayıp dinlen|Gezi yürüyüşle başlar, dinlenmeyle biter.|dog`), ...sec(`
    Parkta tahterevalli hangi hareketi yapar?|Aşağı yukarı sallanır|Kendi etrafında döner;Hep aynı yönde ilerler;Hiç hareket etmez|Yalnız ileri geri değil, aşağı yukarı tekrarlanan hareket de sallanmadır.
    Atlıkarınca çalışırken çocuklar neden sıkıca tutunur?|Dönerken savrulup düşmemek için|Atlıkarınca uçmasın diye;Daha hızlı dönsün diye;Renkleri daha iyi görmek için|Dönen oyuncakta tutunmak bizi düşmekten korur.
    Salıncak sallanıyorken nerede beklemeliyiz?|Uzakta, yan tarafta|Hemen önünde;Hemen arkasında;Salıncağın altında|Sallanan salıncak önündeki ya da arkasındaki kişiye çarpabilir.
    Parkta uçan yaprak nasıl hareket eder?|Rüzgâr onu iter|Kendi isteğiyle uçar;Ağaç onu çağırır;Güneş onu çeker|Kopan yaprak kendiliğinden gitmez, rüzgârın etkisiyle hareket eder.|fallenleaf
    Parkta koşan Arya, yerdeki su birikintisini görünce hangi hareketi yapmalı?|Yavaşlamalı|Hızlanmalı;Gözünü kapatmalı;Yerinde dönmeli|Islak zeminde hızlı koşarsak kayıp düşebiliriz.`), ...dy(`
    -Parkta duran bir bank hızlanma hareketi yapar.|Bank yerinde durur. Hareket etmesi için ona bir etki gerekir.
    +Parkta top oynarken topun peşinden yola koşmamalıyız.|Yola aniden çıkmak kazaya yol açabilir. Topu bir büyüğümüz alır.
    -Kaydıraktan inince kaydırağın ucunda beklemek güvenlidir.|Hızla kayan arkadaşımız bize çarpabilir. İnince hemen kenara çekiliriz.`)],

  'fen3-u5-hareket-dogru-mu': [...sec(`
    Hangi cümlede hareket durumu yanlış yazılmış?|Pervane çalışınca sallandı|Top yokuştan inerken hızlandı;Bayrak rüzgârda sallandı;Araç kavşakta yön değiştirdi|Pervane kendi etrafında döner.|wheel
    “Hızlanma her zaman iyidir.” diyen Koray’a ne dersin?|Okul koridorunda tehlikelidir|Haklısın, her yerde hızlan;Yavaşlama hep kötüdür;Hızlanan hiç kaza yapmaz|Hareketin sonucu yere ve duruma göre değişir.|school
    Rüzgâr türbininin dönmesi neden olumlu bir sonuçtur?|Elektrik üretir|Rüzgârı durdurur;Kuşları kaçırır;Yağmur yağdırır|Dönen kanatlar sayesinde temiz enerji elde edilir.|wheel
    Sürücü dönmeden önce neden sinyal verir?|Yön değiştireceğini bildirmek için|Aracı süslemek için;Daha hızlı gitmek için;Yolu aydınlatmak için|Öteki sürücüler ve yayalar buna göre dikkat eder.|car
    Hangi hareketin sonucu olumsuzdur?|Aniden yola fırlamak|Uçağın hızlanıp havalanması;Saatin yelkovanının dönmesi;Yangında düzenli dışarı çıkmak|Ani hareket trafikte kazaya yol açabilir.|crossing
    Merve “Ağaç rüzgârda kendiliğinden sallanıyor.” dedi. Cümleyi düzelt.|Ağacı rüzgâr sallıyor|Ağaç uyurken sallanıyor;Ağaç sevindiği için sallanıyor;Ağaç hiç sallanmıyor|Dalların bu hareketine rüzgârın etkisi neden olur.|tree
    Taş ile kedi arasındaki hareket farkı nedir?|Kedi kendiliğinden hareket eder|Taş daha hızlı koşar;Kedi hareket etmek için itilir;Taş geceleri yürür|Cansız varlıklar bir etki olmadan harekete geçmez.|cat
    En hızlı koşan kara hayvanı hangisidir?|Çita|Kaplumbağa;Fil;Kirpi|Çita, karada en hızlı koşan hayvandır.|paw
    Kuş sürüsü uçarken hep birlikte sola döndü. Sürü hangi hareketi yaptı?|Yön değiştirme|Yavaşlama;Sallanma;Durma|Sürüdeki kuşlar aynı anda yön değiştirebilir.|bird
    Boşluğu doldur: “Çalışan vantilatörün kanatlarına … çünkü bizi yaralayabilir.”|dokunmayız|üfleriz;bakmayız;yaklaşırız|Dönen parçalar hızlıdır ve tehlikelidir.
    Yaya geçidine yaklaşan otobüs için doğru sıralama hangisidir?|Yavaşlar, durur, yayayı bekler|Hızlanır, geçer, bekler;Döner, sallanır, durur;Durur, hızlanır, yayayı görür|Araç önce yavaşlar, sonra durur ve yayaya yol verir.|bus`), ...dy(`
    +Koşan biri duruyorsa önce yavaşlar.|Hız azala azala durulur.
    -Bir varlık aynı anda yalnız bir tür hareket yapabilir.|Bisiklet ilerlerken tekerlekleri de döner.
    +Hareket etmek ve spor yapmak bizi neşelendirebilir.|Hareket hem bedenimize hem ruh hâlimize iyi gelir.`)],

  'fen3-u5-ne-olacak': [...sec(`
    Kâğıdı iki ucundan ters yönlere kuvvetle çekersen ne olur?|Yırtılır|Kalınlaşır;Rengi değişir;Sertleşir|Çekme kuvveti kâğıdın şeklini bozar.|notebook
    Top cama hızla çarparsa ne olabilir?|Cam kırılabilir|Cam uzayabilir;Top cama dönüşebilir;Cam yumuşayabilir|Cam kırılgandır. Hızlı gelen top ona kuvvet uygular.|ball
    Duvara doğru yuvarladığın top duvara değince ne yapar?|Yön değiştirir|Duvarın içinden geçer;Havada durur;Daha büyük olur|Duvar topu durdurur ve başka yöne gönderir.
    Yayı kendine çekip bırakırsan ok ne yapar?|İleri fırlar|Yerinde döner;Sana doğru gelir;Yayın içine girer|Çekilen yay eski hâline dönerken oku iter.|target
    Dolu alışveriş arabası ile boş arabayı aynı kuvvetle ittin. Hangisi daha kolay hızlanır?|Boş araba|Dolu araba;İkisi de hareket etmez;Dolu araba uçar|Ağır arabayı hareket ettirmek için daha çok kuvvet gerekir.|cart
    Suya bıraktığın kâğıt gemiye üflersen ne olur?|İlerler|Batıp taş olur;Geri küçülür;Hiç kıpırdamaz|Üflediğin hava gemiyi iter.|ship
    Silgiyi parmaklarınla büküp bıraktın. Ne beklersin?|Eski şekline döner|Kaleme dönüşür;Sonsuza kadar bükülü kalır;Suya dönüşür|Silgi esnektir, kuvvet kalkınca eski hâline gelir.
    Yarış arabası bayrağı görünce fren yaptı. Sırayla ne olur?|Yavaşlar, sonra durur|Hızlanır, sonra döner;Durur, sonra hızlanır;Sallanır, sonra uçar|Fren kuvveti hızı azaltır ve aracı durdurur.|racecar
    Tahmin: “Yastığa oturursam çöker.” Kalkınca ne görmeyi beklersin?|Yastık yeniden kabarır|Yastık taş gibi sertleşir;Yastık ikiye bölünür;Yastık havalanır|Yastık yumuşak ve esnektir, kuvvet kalkınca kabarır.
    Çivinin ucuna çekiçle vurunca çivi tahtaya girdi. Çekiç çiviye ne uyguladı?|İtme kuvveti|Çekme kuvveti;Isı;Renk|Çekiç çiviyi tahtaya doğru iter. Bu işi büyükler yapar.|tools
    Boşluğu doldur: “Pencereyi kendime doğru çekince pencere bana doğru …”|hareket eder|uzaklaşır;erir;kırılır|Çekme, cismi bize yaklaştırır.
    Kuvvet uygulanan yay uzadı. Kuvveti kaldırdık. Şimdi ne olur?|Yay kısalıp eski hâlini alır|Yay daha da uzar;Yay kopup sıvı olur;Yay kendi kendine döner|Yay esnektir. Kuvvet kalkınca eski hâline döner.`), ...sira(`
    Bowling oynarken olanları sırala.|Topu ellerinle it > Top hızlanarak yuvarlanır > Top lobutlara çarpar > Lobutlar devrilir|Kuvvet topu, top da lobutları hareket ettirir.`)],

  'fen3-u5-balonun-degisimi': [...sec(`
    Balonu şişirdikçe balona ne olur?|Büyür ve gerilir|Küçülür ve sertleşir;Rengi siyahlaşır;Sıvıya dönüşür|İçeri dolan hava balonu dışa doğru iter.|balloon
    Şişmemiş balonla başlamak neden önemlidir?|İlk hâliyle son hâlini karşılaştırırız|Balonun fiyatını öğreniriz;Balon daha kolay patlar;Balonun rengini seçeriz|Değişimi görmek için önceki hâlini bilmeliyiz.
    Balona iki elinle hafifçe bastırdın, yanlara doğru genişledi. Buna ne neden oldu?|Uyguladığın kuvvet|Balonun rengi;Odanın ışığı;Balonun adı|Kuvvet, cisimlerin şeklini değiştirebilir.
    Bastırdığın elini çekince balon neden eski hâline döner?|Balon esnektir|Balon kırılgandır;Balon canlıdır;Balon sıvıdır|Esnek maddeler kuvvet kalkınca eski şeklini alır.
    Balona çok kuvvetli bastırırsak ne olabilir?|Patlayabilir|Ağırlaşabilir;Uzayıp ip olabilir;Donabilir|Fazla kuvvet balonu patlatabilir. Bu yüzden hafifçe bastırırız.
    Hamuru yuvarlarken uyguladığın kuvvet hamuru nasıl etkiler?|Hem hareket ettirir hem şekil verir|Yalnız rengini değiştirir;Yalnız kokusunu artırır;Hamuru küçük taşlara böler|Kuvvet, hareketi ve şekli birlikte değiştirebilir.
    Üç cisim sıkıldı: sünger, oyun hamuru, taş. Hangisinin şekli elle değişmez?|Taş|Sünger;Oyun hamuru;Üçü de değişir|Taş serttir, elimizin kuvveti şeklini değiştirmeye yetmez.|rock
    Sıkılan sünger ile sıkılan oyun hamuru arasındaki fark nedir?|Sünger eski hâline döner|Hamur eski hâline döner;Sünger suya dönüşür;Hamur hiç değişmez|Sünger esnektir. Hamur ise verilen şekilde kalır.|sponge
    “Lastik uzadı çünkü …” cümlesini tamamla.|onu iki yana çektim|onu masaya koydum;ona uzaktan baktım;onu boyadım|Lastiğin şeklini çekme kuvveti değiştirdi.
    Arkadaşınla düşüncelerini paylaştın, ikiniz farklı şey söylediniz. Sonra ne yaparsınız?|Birlikte yeniden deneriz|Oyunu bırakırız;Daha çok bağıran kazanır;Malzemeleri saklarız|Hangi düşüncenin doğru olduğunu gözlem gösterir.|friends
    Çömlek ustası kile elleriyle bastırıp vazo yapıyor. Bu, balon etkinliğine nasıl benzer?|İkisinde de kuvvet şekli değiştirir|İkisinde de hava üflenir;İkisinde de cisim patlar;İkisinde de renk değişir|Usta kile, biz balona kuvvet uyguladık.
    Boşluğu doldur: “Balonun şekli değişti çünkü ona … uyguladım.”|kuvvet|boya;soru;gölge|Şekil değişikliği için kuvvet gerekir.`), ...sira(`
    Kâğıttan top yapıp atmayı sırala.|Kâğıdı avucunda sık > Top şekli ver > Kolunu geriye çek > Topu ileri fırlat|Önce şekil, sonra hareket değişir.
    Lastik gözlemini sırala.|Lastiğin boyunu ölç > İki ucundan çek > Uzadığını gör > Bırakınca yeniden ölç|Bırakınca lastik eski boyuna döner.|ruler
    Bir kurabiyenin şekil almasını sırala.|Hamuru yoğur > Merdaneyle incelt > Kalıbı hamura bastır > Şekilli hamuru tepsiye koy|Her adımda hamura kuvvet uygularız.|cookie`), ...dy(`
    -Elimizle bastırdığımız balonun şekli hiç değişmez.|Bastırmak bir kuvvettir, balonun şeklini değiştirir.
    +Balonu şişirirken içine üflediğimiz hava da bir maddedir.|Hava gaz hâlindeki bir maddedir ve balonu doldurur.
    -Kuvvet uygulanan her cisim eski hâline döner.|Hamur, kâğıt gibi maddeler yeni şekliyle kalabilir.`)],

  'fen3-u5-kuvvet-dogru-mu': [...sec(`
    Hangi eylem için yanlış kuvvet yazılmış?|Topa vurmak: Çekme|Kapı zilinin düğmesine basmak: İtme;Kızağı ipinden götürmek: Çekme;Uçurtma ipini toplamak: Çekme|Topa vururken onu kendimizden uzaklaştırırız. Bu itmedir.
    Lina: “Duvarı ittim ama kıpırdamadı, demek ki kuvvet uygulamadım.” Doğrusu nedir?|Kuvvet uyguladı ama yetmedi|Duvar onu itmediği için haklı;Duvar canlı olduğu için durdu;İtmek kuvvet sayılmaz|Her kuvvet cismi hareket ettiremez. Duvar çok ağırdır.
    Kuvvetin etkileri arasında hangisi yoktur?|Cismin adını değiştirmek|Cismi durdurmak;Cismin yönünü değiştirmek;Cismin şeklini değiştirmek|Kuvvet hareketi, yönü ve şekli etkiler.
    Kaleci, gelen topu elleriyle tuttu. Kuvvet topa ne yaptı?|Topu durdurdu|Topu hızlandırdı;Topu döndürdü;Topu büyüttü|Kuvvet, hareket eden bir cismi durdurabilir.|gloves
    Voleybolcu gelen topu başka tarafa gönderdi. Kuvvetin hangi etkisi görüldü?|Yönü değiştirme|Durdurma;Şekli bozma;Yavaşlatıp bekletme|Oyuncunun kuvveti topu başka yöne yolladı.
    Halat çekme oyununda iki takım ne uygular?|Çekme kuvveti|İtme kuvveti;Dönme kuvveti;Sallanma kuvveti|İki takım da halatı kendine doğru çeker.|biceps
    Bebek arabasını parkta ileri sürüyoruz. Kuvvetin türü nedir?|İtme|Çekme;Eleme;Süzme|Arabayı kendimizden ileriye doğru iteriz.|baby
    “Mıknatıs ataşa dokunmadan onu kendine çeker.” Mıknatıs ataşa ne uygular?|Çekme kuvveti|İtme kuvveti;Isı;Rüzgâr|Mıknatıs demir içeren cisimleri çeker.|magnet
    Boşluğu doldur: “Duran bir cismi harekete geçirmek için ona … uygulamalıyız.”|kuvvet|renk;ses;ışık|Cansız cisimler etki olmadan harekete geçmez.
    Buzdolabı kapısını önce açtın, sonra kapattın. Sırayla hangi kuvvetleri uyguladın?|Çekme, itme|İtme, çekme;Çekme, çekme;İtme, itme|Açarken kendimize çeker, kapatırken iteriz.
    Yumuşacık hamur ile sert kurabiyeye aynı kuvvetle bastın. Hangisi doğrudur?|Hamur ezilir, kurabiye kırılabilir|İkisi de uzar;İkisi de büyür;Kurabiye ezilir, hamur kırılır|Kuvvet, farklı maddelerin şeklini farklı biçimde değiştirir.|cookie`), ...dy(`
    -Kuvvet uygulanan cisim her zaman hızlanır.|Kuvvet bir cismi yavaşlatabilir, durdurabilir ya da şeklini değiştirebilir.
    -Yalnız insanlar kuvvet uygulayabilir.|Rüzgâr yaprağı, su tekneyi, at da arabayı hareket ettirir.
    +Bir cismi iki kişi iterse daha kolay hareket eder.|İki kişinin kuvveti birleşir.`)],
}
