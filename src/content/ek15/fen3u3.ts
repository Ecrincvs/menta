/** 3. SINIF FEN · 3. ünite (Yer Bilimciler İş Başında) ek soruları — FB.3.3.1, FB.3.3.2; fosil çeşitlerine ve kayaç türlerine girilmez */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const FEN3U3: Record<string, Gen[]> = {
  'fen3-u3-madenin-yolculugu': [...sira(`
    Bakırın tencere olma yolunu sırala.|Bakır yatağı bulunur > Bakır yer altından çıkarılır > Fabrikada işlenir > Tencere olur > Mağazada satılır|Maden önce bulunur, sonra çıkarılıp işlenir.
    Mermerin tezgâh olma yolunu sırala.|Mermer ocağı açılır > Büyük bloklar çıkarılır > Bloklar fabrikada kesilir > Tezgâh mutfağa takılır|Mermer, ocaktan büyük bloklar hâlinde çıkar.
    Altının yüzük olma yolunu sırala.|Altın bulunur > Yer altından çıkarılır > İşlenip temizlenir > Kuyumcu şekil verir > Yüzük vitrine konur|Kuyumcu, işlenmiş altına şekil verir.|crown
    Kömürün sobaya gelişini sırala.|Kömür yatağı belirlenir > Kömür çıkarılır > Kamyonlarla taşınır > Sobada yanıp ısı verir|Yanma, yolculuğun son adımıdır.|truck`), ...sec(`
    Madenin yeri bulundu. Hemen kazmaya başlamak yerine ne yapılır?|Nasıl çıkarılacağı planlanır|Maden satışa çıkarılır;Hemen fabrikada işlenip satılır;Maden yeniden gömülür|Plan, madenin güvenli ve uygun biçimde çıkarılmasını sağlar.|memo
    Yer altından yeni çıkmış, henüz işlenmemiş madene ne denir?|Ham madde|Süs eşyası;Atık;Fosil|Ham madde fabrikada işlenince kullanıma hazır olur.|rock
    Fabrika olmasaydı bakır yolculuğunun hangi adımı eksik kalırdı?|İşlenmesi|Yerinin bulunması;Planlanması;Yer altından çıkarılması|Ham bakırı eşyaya dönüştüren iş fabrikada yapılır.|factory
    Yeni maden yataklarını araştırıp bulan kişiler kimlerdir?|Yer bilimciler|Fosil bilimciler;Kuyumcular;Eczacılar|Yer bilimciler yer kabuğunu inceler, maden yerlerini belirler.
    Madenci baret, eldiven ve maske takıyor. Bunun nedeni nedir?|Çalışırken kendini korumak|Madenin rengini değiştirmek;Madeni daha hızlı satmak;Kazıyı süslemek|Maden ocağında güvenlik önlemi almak çok önemlidir.|gloves
    “Kuyumcu altını bileziğe dönüştürdü, sonra altın yer altından çıkarıldı.” Buradaki hata nedir?|Çıkarma işi önce olmalı|Bilezik altından yapılmaz;Kuyumcu altın kullanmaz;Altın yer altında bulunmaz|Maden önce çıkarılır, sonra işlenip eşya olur.
    Bir ocaktan pazartesi 120, salı 150 ton kömür çıkarıldı. Toplam kaç ton eder?|270|30;260;370|120 ile 150 toplanınca 270 eder.|truck
    Maden yatakları ülkemize nasıl katkı sağlar?|Ekonomimizi güçlendirir|Havayı temizler;Yağmuru artırır;Toprağı çoğaltır|Madenlerimiz hem ülkemizde kullanılır hem başka ülkelere satılır.|coin
    Boşluğu doldur: “Türkiye’deki madenleri araştırmak için kurulan enstitünün kısa adı … harfleridir.”|MTA|TRT;PTT;THY|MTA, Maden Tetkik ve Arama sözlerinin kısaltmasıdır.
    Bir dağda bakır olduğu düşünülüyor. Bunu kesinleştirmek için ilk ne yapılır?|Oradaki kayaçlar incelenir|Dağa fabrika kurulur;Tencere satışı başlar;Dağın resmi boyanır|Kayaç örnekleri, yerin altında ne olduğu hakkında bilgi verir.|mountain
    Eski bakır tencereyi çöpe atmak yerine geri dönüşüme vermek neyi sağlar?|Daha az maden çıkarılmasını|Daha çok maden ocağı açılmasını;Bakırın kâğıda dönüşmesini;Tencerenin fosil olmasını|Eski metal yeniden işlenirse doğadaki madenlerimiz korunur.|recycle
    Boşluğu doldur: “Kömür yatakları, uzun yıllar toprak altında … tabakalardan oluşur.”|sıkışan|çiçek açan;yanıp biten;havada uçan|Toprak altında çok uzun süre sıkışan tabakalar kömür yatağını oluşturur.`), ...dy(`
    +Madenler yer altından çıktığı gibi hemen kullanılmaz, işlenir.|Ham maddenin eşyaya dönüşmesi için işlenmesi gerekir.
    -Bir maden yatağından alınan maden ertesi gün yeniden oluşur.|Madenlerin oluşması çok uzun zaman alır. Bu yüzden dikkatli kullanırız.
    +Bir maden ocağının açılması için ön araştırma yapılır.|Önce yer araştırılır, sonra plan yapılır.`)],

  'fen3-u3-bil-bakalim': sec(`
    Bilmece: “Siyahım, sertim. Yanınca ısı veririm.” Ben hangi madenim?|Kömür|Altın;Mermer;Gümüş|Kömür koyu siyahtır ve yanıcıdır.
    Bilmece: “Açık renkliyim, parlatılınca merdivenleri süslerim.” Ben neyim?|Mermer|Kömür;Altın;Kum|Mermer sert ve parlak olduğu için merdiven ve tezgâhta kullanılır.
    Bilmece: “Griyim, metalim, takı olurum. Altın değilim.” Ben neyim?|Gümüş|Bor;Mermer;Kömür|Gümüş, metalik gri renkli bir madendir.|medal
    Kuyumcu altını kolayca yüzük yapabiliyor. Altının hangi özelliği işini kolaylaştırır?|Yumuşak olması|Kokusuz olması;Pahalı olması;Yer altında bulunması|Altın yumuşaktır, kolay şekil verilir. Bu yüzden takı yapımına uygundur.
    Pembe renkli bir kaya tuzuna rengini ne verir?|İçindeki mineraller|Güneş ışığı;Üstüne sürülen boya;Yağmur suyu|Mineraller, kayaçların farklı renklerde olmasını sağlar.
    Aynı çantadan çıkan iki taşın renkleri farklı. Bunun nedeni ne olabilir?|İçlerindeki mineraller farklıdır|Biri daha geç bulunmuştur;Biri canlıdır;Biri çantanın daha altında kalmıştır|Farklı mineraller taşlara farklı renk ve doku kazandırır.|stone
    Bor, içinde bulunduğu kayaca hangi özelliği kazandırır?|Dayanıklılık|Tat;Koku;Ses|Bor, kayacı sertleştirir ve ısıya dayanıklı yapar.
    Hangi eşyanın ana maddesi madenden elde edilmez?|Tahta kaşık|Bakır tava;Gümüş kolye;Mermer lavabo|Tahta kaşık ağaçtan yapılır.
    Boşluğu doldur: “Bir kayacın … değeri varsa ona maden deriz.”|ekonomik|sayı;duygusal;ses|Alınıp satılan, işe yarayan değerli kayaçlar madendir.|coin
    Kuyumcu, mutfak tezgâhı ustası ve tencere ustası sırayla hangi madenleri kullanır?|Altın, mermer, bakır|Mermer, bakır, altın;Bakır, altın, mermer;Kömür, bor, altın|Altından takı, mermerden mutfak tezgâhı, bakırdan tencere yapılır.
    Taşları inceleyen Yağız hangi bilgiyi deftere yazamaz?|Taşın en sevdiği renk|Taşın rengi;Taşın sertliği;Taşın parlaklığı|Taş cansızdır, bir şeyi sevmez. Renk, sertlik ve parlaklık gözlenir.|rock
    Elmastan daha sert bir madde biliniyor mu?|Hayır, bilinen en sert maddedir|Evet, tebeşir daha serttir;Evet, kuyumcudaki altın daha serttir;Evet, kömür daha serttir|Elmas çok sert olduğu için diğer maddeleri çizebilir.|gem
    Üç özellik: “Yer kabuğunda bulunur, sert olabilir, içinde mineral vardır.” Bu ne olabilir?|Kayaç|Yaprak;Bulut;Deniz|Kayaçlar yer kabuğunu oluşturur ve minerallerden meydana gelir.`),

  'fen3-u3-yer-bilimci': [...sec(`
    Kayaç, maden ve mineral için hangi açıklama doğrudur?|Mineraller kayaçların içindedir|Kayaçlar minerallerin içindedir;Her kayaç madendir;Madenler kayaç değildir|Kayaçlar minerallerden oluşur, değerli olan kayaçlara maden denir.
    Her maden bir kayaçtır. Peki her kayaç bir maden midir?|Hayır, yalnız ekonomik değeri olan|Evet, hepsi çok değerlidir;Evet, hepsi yer altından çıkarılıp satılır;Hayır, kayaçlar canlıdır|Yol kenarındaki sıradan bir taş kayaçtır ama maden sayılmaz.|rock
    Hangi kullanım yanlış eşleştirilmiştir?|Kömür: Yüzük yapımı|Mermer: Merdiven yapımı;Bor: Deterjan yapımı;Bakır: Tava yapımı|Yüzük altından ya da gümüşten yapılır. Kömür yakıttır.
    Yer bilimci bir taşı büyüteçle inceliyor. Neye bakmaz?|Taşın kaç kardeşi olduğuna|Taşın içindeki parlak noktalara;Taşın renklerine;Taşın dokusuna|Renk, doku ve parlaklık minerallerle ilgili ipucu verir.|magnifier
    Yer kabuğunda çok çeşitli mineral bulunması neyi sağlar?|Kayaçların farklı özellikte olmasını|Bütün taşların aynı renkte ve sertlikte olmasını;Kayaçların büyüyüp üremesini;Taşların suda erimesini|Minerallerin çeşitliliği kayaçlara değişik renk ve sertlik verir.
    Kömürden elektrik üretilirken hangi özelliğinden yararlanılır?|Yanıp ısı vermesinden|Siyah olmasından;Sert olmasından;Ağır olmasından|Kömürün yanınca verdiği ısı, santralde elektrik üretmekte kullanılır.|fire
    Mira: “Taşlar cansız olduğu için hiç değişmez.” Ona ne dersin?|Rüzgâr ve yağmurla aşınırlar|Haklısın, taşlar her zaman aynı kalır;Taşlar geceleri büyür;Taşlar su içince değişir|Sert taşlar bile çok uzun zamanda yavaş yavaş aşınır.|mountain
    Boşluğu doldur: “Kumsaldaki kum taneleri aslında çok küçük … parçalarıdır.”|kayaç|yaprak;buz;kabuklu yemiş|Kayaçlar zamanla ufalanır, küçük parçaları kumu oluşturur.
    Altın ve gümüş, takıdan başka hangi eşyanın yapımında da kullanılır?|Telefon|Tahta kaşık;Kâğıt defter;Yün atkı|Altın ve gümüş yalnız takı yapımında değil, elektronik eşyada da kullanılır.|phone
    Taş koleksiyonu yapan Ada, taşlarını nasıl gruplayabilir?|Renk ve sertliklerine göre|Yaşadıkları evlere göre;Sevdikleri oyunlara göre;Çıkardıkları seslere göre|Renk, sertlik ve parlaklık kayaçları ayırt etmemize yarar.|stone`), ...sira(`
    Bir taşı incelemenin adımlarını sırala.|Taşı temizle > Renk ve şekline bak > Büyüteçle ayrıntıları gör > Gözlemini yaz|Temiz taşta renk ve parıltılar daha iyi görünür.|magnifier
    Genelden özele doğru sırala.|Yer kabuğu > Kayaç > Mineral|Yer kabuğu kayaçlardan, kayaçlar minerallerden oluşur.`), ...dy(`
    -Kayaçların hepsi siyah renklidir.|Mineraller kayaçlara pembe, beyaz, gri gibi farklı renkler verir.
    +Türkiye’den çıkarılan mermer başka ülkelere de satılır.|Mermer ülkemizin önemli madenlerindendir.`)],

  'fen3-u3-fosil-oykusu': [...sira(`
    Bir balığın fosil oluşunu sırala.|Ölen balık göl dibine çöker > Üstünü çamur kaplar > Çamur katman katman kalınlaşır > Çamur sertleşir, iz kalır|Çamur örtüsü canlıyı korur ve zamanla sertleşir.|fish
    Ayak izinin fosile dönüşmesini sırala.|Hayvan çamura basar > İzin içi yeni toprakla dolar > Toprak çok uzun zamanda sertleşir > Taşlaşan iz kazıda bulunur|Yalnız canlının kendisi değil, izi de fosil olabilir.|paw
    Fosil bilimcinin iş gününü sırala.|Kazı yerini belirler > Toprağı ince ince kaldırır > Fosili bulur > Müzede inceler|Fosil kırılmasın diye kazı yavaş ve dikkatli yapılır.
    Reçinede kalan böceği sırala.|Ağaçtan reçine akar > Böcek reçineye yapışır > Reçine böceği kaplar > Reçine zamanla sertleşir|Sertleşen reçine, içindeki böceği çok uzun süre saklar.|tree`), ...sec(`
    Ölen canlının üstü toprakla hemen örtülmezse ne olabilir?|Çürüyüp yok olabilir|Daha hızlı fosil olur;Yeniden canlanır;Madene dönüşür|Toprak örtüsü canlının izini korur.
    Fosil hikâyesinde toprağın katılaşması neden önemlidir?|İzin bozulmadan kalmasını sağlar|Canlının yeniden büyümesini sağlar;Toprağı renklendirir;Kazıyı eğlenceli yapar|Sertleşen toprak, izi kalıp gibi saklar.
    Barış kumsala bastı, dalga gelince ayak izi kayboldu. Bu iz neden fosil olamadı?|Üstü örtülmeden silindi|Barış’ın ayağı çok küçüktü;Kum sarı renkteydi;Kumsal çok sıcaktı|İzin fosil olabilmesi için örtülüp korunması gerekir.|wave
    “Yaprak düştü. Ertesi gün fosil oldu.” Bu hikâyede hangisi yanlıştır?|Geçen süre|Yaprağın düşmesi;Yaprağın fosil olabilmesi;Olayların doğada geçmesi|Fosilin oluşması bir gün değil, çok uzun zaman ister.|fallenleaf
    Fosil bulan Aslı onu kırmadan çıkarmak istiyor. Hangi araç uygundur?|Yumuşak fırça|Büyük balyoz;Kepçe;Matkap|Yumuşak fırça, fosilin üstündeki toprağı zarar vermeden temizler.
    Çok eskiden yere düşen iki yapraktan yalnız biri fosil oldu. Bunun nedeni ne olabilir?|Yalnız birinin üstü toprakla örtüldü|Yalnız biri yeşil renkli bir yapraktı;Biri ötekinden daha güzel kokuyordu;Biri daha büyük bir ağaçtan düştü|Her canlı fosil olmaz. Örtülmeyen yaprak çürüyüp yok olur.|leaf
    Toprağın altındaki fosili kazı yaparak bulan kişi kimdir?|Fosil bilimci|Kuyumcu;Aşçı;Terzi|Fosili kazıyla bulan ve inceleyen kişi fosil bilimcidir.
    Boşluğu doldur: “Çiçeğin üstünde biriken toprak zamanla …”|katılaşır|çiçek açar;buhar olur;yüzer|Üst üste biriken toprak sıkışır ve sertleşir.
    “Toprak ve çamur, çiçeği örttü.” Fosil oluşurken bundan sonra ne olur?|Toprak sıkışıp sertleşir|Çiçek yeniden açar;Çiçek dalından düşer;Çiçek hemen müzeye konur|Örtülmeden sonra uzun süren katılaşma aşaması gelir.
    Okulda fosil modeli yapıyoruz. Yaprağı neye bastırırsak izi en iyi kalır?|Yumuşak kile|Sert taşa;Suya;Kuru pirince|Yumuşak kil yaprağın şeklini alır, kuruyunca iz kalır.|leaf
    Buzul içinde çok eski bir canlı kalıntısı bulundu. Kalıntı neden bozulmamış?|Soğuk onu korudu|Buz onu büyüttü;Buz onu boyadı;Buz onu besledi|Buzulun içinde kalıntılar uzun süre korunabilir.|ice`), ...dy(`
    -Fosil hikâyesinde kazı, toprağın örtmesinden önce gelir.|Önce toprak örter ve katılaşır, kazı en sonda yapılır.
    +Bir canlının fosil olabilmesi için uygun koşullar gerekir.|Her ölen canlı fosil olmaz. Örtülüp korunması gerekir.
    +Bugün çamurda kalan bir yaprak da çok uzun zaman sonra fosil olabilir.|Uygun koşullar oluşursa yaprağın izi korunabilir.`)],

  'fen3-u3-fosil-nedir': sec(`
    Hangisi fosil değildir?|Dün düşen taze yaprak|Taşta kalmış eski deniz kabuğu izi;Reçinede kalmış çok eski böcek;Kayaçta kalmış yaprak izi|Fosil çok eski canlılardan kalır. Taze yaprak bugünün canlısındandır.|fallenleaf
    Dinozorların yaşadığını nereden biliyoruz?|Fosillerinden|Fotoğraflarından;Videolarından;Mektuplarından|O zamanlar kamera yoktu. Bilgiyi fosiller verir.|dino
    Bir canlının nesli tükenmişse ne anlarız?|Artık hiç yaşamadığını|Çok hızlı koştuğunu;Kış uykusunda olduğunu;Başka eve taşındığını|Nesli tükenen canlının dünyada yaşayan bireyi kalmamıştır.
    Kaan bahçede üzerinde yaprak izi olan bir taş buldu. Bunu en iyi kim inceler?|Paleontolog|Eczacı;Marangoz;Mimar|Paleontolog, fosil bilimci demektir.
    “Fosil” ile “maden” arasındaki fark nedir?|Fosil canlıdan kalan izdir|Fosil fabrikada işlenir;Maden eski canlının izidir;Fosil mücevher yapmaya yarar|Fosil geçmişteki canlıları anlatır. Maden ekonomik değeri olan kayaçtır.
    Bir taşın içinde balık izi gördün. Ne yapmalısın?|Uzmana haber vermeliyim|İzi boyamalıyım;Taşı suya atmalıyım;Taşı çekiçle parçalamalıyım|Fosiller çok değerlidir, uzmanlar onları dikkatle çıkarır.|fish
    Boşluğu doldur: “Ağaçtan akan yapışkan sıvıya … denir, içinde fosil kalabilir.”|reçine|mineral;lav;kil|Sertleşen reçine, içine yapışan canlıyı korur.|tree
    Müzede gördüğün fosil hakkında hangi soru bilimseldir?|Bu canlı ne kadar eski?|Bu taş kaça satılır?;Bu taş beni sever mi?;Camın rengi neden güzel?|Bilimsel sorunun cevabı araştırmayla bulunur.|bone
    Bugünkü filin atalarını merak eden biri neyi inceler?|Eski fil fosillerini|Fil çizgi filmlerini;Oyuncak filleri;Filli masalları|Fosiller, bugün yaşayan canlıların ataları hakkında bilgi verir.|elephant
    Fosil bilimciler neden bir ekiple çalışır?|Zor kazılar iş birliği ister|Fosiller kaçabilir;Tek kişi fosili gözüyle göremez;Kazı bir dakikada biter|Kazmak, temizlemek ve kaydetmek ayrı ayrı emek ister.|friends
    Fosil kabuğa bakan Ela, “Deniz kabuğuna benziyor.” dedi. Ela ne yaptı?|Karşılaştırma|Deney;Oyun;Boyama|Fosili bugünkü canlılarla karşılaştırmak onu tanımaya yarar.`),
}
