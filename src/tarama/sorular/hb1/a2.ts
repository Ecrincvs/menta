/** 1. sınıf Hayat Bilgisi · 2. Öğrenme Alanı: Sağlığım ve Güvenliğim. Özgün sorular; konu ve düzey: docs/meb/hayat-bilgisi-1-3.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  beslenme: { ad: 'Sağlıklı beslenme', meb: ['HB.1.2.1'], etk: 'saglikli-tabak' },
  bakim: { ad: 'Temizlik ve kişisel bakım', meb: ['HB.1.2.1'], etk: 'temizlik' },
  uyku: { ad: 'Uyku, spor ve düzenli gün', meb: ['HB.1.2.1'], etk: 'gunum' },
  kisisel: { ad: 'Kişisel alan', meb: ['HB.1.2.2'], etk: 'kisisel-alan' },
  yaya: { ad: 'Yaya kuralları', meb: ['HB.1.2.3'], etk: 'trafik' },
  yolcu: { ad: 'Yolcu kuralları', meb: ['HB.1.2.3'], etk: 'yaya-yolcu' },
  acil: { ad: 'Acil durumlar', meb: ['HB.1.2.4'], etk: 'acil' },
}

export const TESTLER: Satir[][] = [
  [
    ['beslenme', 'Ara öğünde hangisini yemek daha sağlıklıdır?', [{ label: 'Elma', img: 'apple' }, { label: 'Lolipop', img: 'lollipop' }, { label: 'Patates kızartması', img: 'fries' }], 'Meyveler büyümemize yardım eder. Çok şekerli ve çok yağlı yiyecekler ise sağlığımıza iyi gelmez.'],
    ['bakim', 'Elif kirli ellerini suyla ıslattı, sonra havluyla kuruladı.\nElif neyi unuttu?', ['Ellerini sabunlamayı', 'Ellerini kurulamayı', 'Ellerini ıslatmayı'], 'Yalnız su yetmez. Sabun, elimizdeki kiri ve mikropları temizlemeye yardım eder.'],
    ['uyku', 'Emre gece çok geç yattı, sabah erken kalktı.\nEmre derste nasıl olur?', ['Yorgun ve uykulu', 'Dinlenmiş ve dinç', 'Hızlı ve dikkatli'], 'Az uyuyunca vücudumuz dinlenemez. Bu yüzden erken yatarız.'],
    ['kisisel', 'Biri sana sarılmak istiyor ama sen istemiyorsun.\nNe yaparsın?', ['“Hayır, istemiyorum.” derim.', 'İstemesem de sarılırım.', 'Susup beklerim.'], 'Kişisel alanımız bize aittir. İstemediğimiz davranışa “Hayır” diyebiliriz.'],
    ['kisisel', 'Sırada beklerken arkadaşına çok yaklaştın. Arkadaşın rahatsız oldu.\nNe yaparsın?', ['Biraz geri çekilirim.', 'Daha çok yaklaşırım.', 'Onu öne doğru iterim.'], 'Herkesin çevresinde kişisel alanı vardır. Araya biraz boşluk bırakınca arkadaşımız rahat eder.'],
    ['yaya', 'Yaya ışığı kırmızı yanıyor.\nNe yaparız?', ['Durup bekleriz.', 'Koşarak geçeriz.', 'Yavaşça geçeriz.'], 'Kırmızı ışık “dur” demektir. Yeşil yanana kadar kaldırımda bekleriz.'],
    ['yaya', 'Karşıya geçmek için hangi yeri seçeriz?', ['Yaya geçidini', 'Yolun virajını', 'İki aracın arasını'], 'Yaya geçidi, yayaların karşıya geçmesi için yapılmıştır. Virajda ve araç arasında sürücüler bizi göremez.'],
    ['yolcu', 'Arabaya bindin ve yerine oturdun.\nYola çıkmadan ne yaparsın?', ['Emniyet kemerimi takarım.', 'Elimi camdan çıkarırım.', 'Kapıyı aralık bırakırım.'], 'Emniyet kemeri bizi yolculukta korur. Araç hareket etmeden önce takarız.', { kind: 'image', img: 'car' }],
    ['acil', 'Acil Çağrı Merkezinin numarası kaçtır?', ['112', '121', '211'], 'Acil durumlarda 1-1-2’yi ararız. Bu numarayı gereksiz yere aramayız.', { kind: 'image', img: 'telephone' }],
    ['acil', 'Hangisi acil bir durumdur?', ['Evde gaz kokusu olması', 'Kalemin ucunun kırılması', 'Oyuncağın pilinin bitmesi'], 'Gaz kokusu tehlikelidir, hemen önlem alınmalıdır. Öbürleri bekleyebilir.'],
  ],
  [
    ['beslenme', 'Hangi çocuk öğün atlamıştır?', ['Kahvaltı yapmayan Can', 'Öğlen çorba içen Ece', 'Akşam pilav yiyen Ali'], 'Sabah, öğle ve akşam yemek yeriz. Kahvaltı yapmayan Can bir öğünü atlamıştır.'],
    ['beslenme', 'Duru her gün cips yiyor, hiç sebze yemiyor.\nDuru’ya ne önerirsin?', ['Sebze ve meyve yemesini', 'Daha çok cips yemesini', 'Cipsin yanında şeker yemesini'], 'Sağlıklı büyümek için farklı ve yararlı besinler yeriz. Abur cuburdan uzak dururuz.'],
    ['bakim', 'Ellerimizi ne zaman mutlaka yıkarız?', ['Tuvaletten çıkınca', 'Bir resme bakınca', 'Bir şarkı söyleyince'], 'Tuvaletten sonra ellerimizde mikrop olabilir. Sabunla yıkayınca temizlenir.'],
    ['bakim', 'Resimdeki eşyayı ne zaman kullanırız?', ['Yemekten sonra', 'Yemek yerken', 'Top oynarken'], 'Yemekten sonra dişlerimizin arasında yiyecek kalır. Fırçalayınca dişlerimiz temizlenir.', { kind: 'image', img: 'toothbrush' }],
    ['uyku', 'Nil bütün gün oturdu.\nŞimdi ne yaparsa vücudu en çok hareket eder?', ['Bahçede koşarsa', 'Ayakta beklerse', 'Kitap okursa'], 'Koşarken kollarımız ve bacaklarımız çalışır. Spor bizi güçlendirir.'],
    ['kisisel', 'Tanımadığın biri ev adresini sordu.\nNe yaparsın?', ['Söylemem, uzaklaşırım.', 'Adresimi söylerim.', 'Evimizi gösteririm.'], 'Adres kişisel bilgimizdir. Tanımadığımız kişilere vermeyiz ve büyüğümüze anlatırız.'],
    ['yaya', 'Kaldırımdasın, karşıya geçeceksin.\nİlk önce nereye bakarsın?', ['Sol tarafa', 'Sağ tarafa', 'Arka tarafa'], 'Önce sola, sonra sağa, sonra yeniden sola bakarız. Araç yoksa dikkatle geçeriz.'],
    ['yolcu', 'Servis giderken Ela ayağa kalktı.\nEla ne yapmalıdır?', ['Yerine oturmalı', 'Koridorda beklemeli', 'Şoförün yanına gitmeli'], 'Araç birden durursa ayaktaki kişi düşebilir. Yerimizde kemerimiz takılı otururuz.', { kind: 'image', img: 'bus' }],
    ['acil', 'Okul bahçesinde düştün. Ayağın çok ağrıyor.\nKime haber verilmesini istersin?', ['Öğretmenime', 'Yoldan geçen birine', 'Yalnız sıra arkadaşıma'], 'Okulda acil bir durum olunca öğretmenimizden yardım isteriz.'],
    ['acil', 'Acil bir durumla karşılaşınca önce nasıl davranırız?', ['Sakin oluruz.', 'Bir yere saklanırız.', 'Bağırarak kaçarız.'], 'Sakin olursak doğru düşünür ve yardım isteyebiliriz.'],
  ],
  [
    ['beslenme', 'Tabloda üç çocuğun öğle yemeği var.\nEn dengeli beslenen çocuk kimdir?', ['Ömer', 'İpek', 'Koray'], 'Ömer çorba, salata ve yoğurt yemiştir. Bunlar farklı ve yararlı besinlerdir.', { kind: 'tablo', satirlar: [['Çocuk', 'Yemeği'], ['İpek', 'Cips, şeker'], ['Ömer', 'Çorba, salata, yoğurt'], ['Koray', 'Kek, gazlı içecek']] }],
    ['bakim', 'Utku’nun tırnakları uzamış, içleri toprak dolmuş.\nUtku ne yapmalıdır?', ['Tırnaklarını kestirmeli', 'Tırnaklarını ısırmalı', 'Ellerini cebinde saklamalı'], 'Uzun tırnakların içinde kir ve mikrop birikir. Tırnaklarımız kısa ve temiz olmalıdır.'],
    ['uyku', 'Bir akşam yapılacaklar: uyku, yemek, diş fırçalama.\nDoğru sıra hangisidir?', ['Yemek, diş fırçalama, uyku', 'Diş fırçalama, uyku, yemek', 'Uyku, yemek, diş fırçalama'], 'Önce yemek yer, sonra dişlerimizi fırçalarız. En son temiz dişlerle uyuruz.'],
    ['uyku', 'Yarın okul var. Akşam saat 9 oldu.\nSarp ne yapmalıdır?', ['Yatağına yatmalı', 'Uzun bir filme başlamalı', 'Bahçede top oynamalı'], 'Erken yatan çocuk uykusunu alır, sabah dinç kalkar.', { kind: 'clock', h: 9, m: 0 }],
    ['kisisel', 'Hangisi kişisel alana saygılı bir davranıştır?', ['Sarılmadan önce sormak', 'Arkadaşına lakap takmak', 'İzinsiz fotoğraf çekmek'], 'Herkes sarılmak istemeyebilir. Önce sorarsak arkadaşımızın alanına saygı göstermiş oluruz.'],
    ['kisisel', 'Bir çocuk seninle alay ediyor. “Yapma!” dedin ama durmadı.\nŞimdi ne yaparsın?', ['Güvendiğim büyüğe söylerim.', 'Ben de onunla alay ederim.', 'Bunu herkesten saklarım.'], 'Rahatsız eden davranış sürerse güvendiğimiz bir büyükten yardım isteriz.'],
    ['yaya', 'Geniş bir yolda araçlar hızla geçiyor. Yakında üst geçit var.\nKarşıya nasıl geçeriz?', ['Üst geçitten yürüyerek', 'Araçların arasından', 'Yolun ortasından koşarak'], 'Üst geçit yolun üstünden geçer. Orada araçlarla karşılaşmayız.'],
    ['yolcu', 'Mert, araba giderken sürücüye bağırıp duruyor.\nBu davranış neden tehlikelidir?', ['Sürücünün dikkati dağılır.', 'Arabanın yakıtı çabuk biter.', 'Emniyet kemerleri açılır.'], 'Sürücü yola bakmalıdır. Dikkati dağılırsa kaza olabilir.'],
    ['yolcu', 'Bu çocuklardan hangisi yolcudur?', ['Serviste oturan Ada', 'Kaldırımda yürüyen Can', 'Üst geçitten geçen Eren'], 'Bir aracın içinde giden kişi yolcudur. Yürüyen kişi yayadır.'],
    ['acil', 'Kalabalık bir şenlikte büyüğünü kaybettin.\nKimden yardım istersin?', ['Görevli polisten', 'Tanımadığım birinden', 'Benden küçük bir çocuktan'], 'Kaybolunca polis ya da güvenlik görevlisi bize yardım eder.'],
  ],
  [
    ['beslenme', 'Derya ilk derste çok acıktı ve yoruldu.\nBunun nedeni ne olabilir?', ['Kahvaltı yapmaması', 'Gece erken yatması', 'Dişini fırçalaması'], 'Kahvaltı bize enerji verir. Kahvaltı yapmayınca çabuk acıkır ve yoruluruz.'],
    ['bakim', 'Selin her gece şeker yiyor ve dişlerini fırçalamadan uyuyor.\nBunun sonucu ne olabilir?', ['Dişleri çürüyebilir.', 'Dişleri güçlenebilir.', 'Saçları dökülebilir.'], 'Şeker dişte kalırsa dişi çürütür. Yatmadan önce dişlerimizi fırçalarız.'],
    ['uyku', 'Tabloya göre hem spor yapan hem erken yatan çocuk kimdir?', ['Arya', 'Cem', 'Naz'], 'Cem geç yatmış, Naz spor yapmamış. İkisini de yapan Arya’dır.', { kind: 'tablo', satirlar: [['Çocuk', 'Spor', 'Uyku'], ['Cem', 'Yaptı', 'Geç yattı'], ['Naz', 'Yapmadı', 'Erken yattı'], ['Arya', 'Yaptı', 'Erken yattı']] }],
    ['kisisel', 'Tanımadığın biri “Gel, sana oyuncak alayım.” dedi.\nEn güvenli davranış hangisidir?', ['Uzaklaşıp büyüğüme söylemek', 'Oyuncağı alıp hemen dönmek', 'Durup onunla sohbet etmek'], 'Tanımadığımız kişilerle bir yere gitmeyiz. Uzaklaşır, güvendiğimiz büyüğe söyleriz.'],
    ['kisisel', 'Arkadaşın “Bunu anlatmak istemiyorum.” dedi.\nOna nasıl saygı gösterirsin?', ['Israr etmem.', 'Anlatana dek sorarım.', 'Başkalarından öğrenirim.'], 'Herkes neyi anlatacağını kendi seçer. Israr etmemek kişisel alana saygıdır.'],
    ['yaya', 'Yaya ışığı yeşil yandı ama bir araba durmadan geliyor.\nNe yaparsın?', ['Arabanın durmasını beklerim.', 'Yeşil yandığı için geçerim.', 'Arabadan önce koşarım.'], 'Yeşil ışıkta da çevremize bakarız. Araçlar durduktan sonra geçeriz.'],
    ['yaya', 'Oynarken topun yola kaçtı.\nNe yaparsın?', ['Büyüğümden yardım isterim.', 'Yola koşup topu alırım.', 'Araçlara el sallayıp geçerim.'], 'Yola birden çıkmak çok tehlikelidir. Top beklesin, büyüğümüzden yardım isteriz.', { kind: 'image', img: 'ball' }],
    ['yolcu', 'Atlas “Yolumuz kısa, kemer takmam.” dedi.\nAtlas’a hangisini söylersin?', ['Kısa yolda da kemer takılır.', 'Kemer uzun yolda gerekir.', 'Arka koltukta kemer gerekmez.'], 'Kaza kısa yolda da olabilir. Her yolculukta, her koltukta kemer takarız.'],
    ['acil', 'Evde büyüğünle birliktesin. Mutfaktan gaz kokusu geldi.\nİlk ne yaparsın?', ['Hemen büyüğüme söylerim.', 'Kokunun yerini kendim ararım.', 'Odama gidip oyun oynarım.'], 'Gaz kokusu tehlikelidir. Kendimiz uğraşmayız, hemen büyüğümüze haber veririz.'],
    ['acil', 'Mira 112’yi aradı ve yardım istedi.\nYardımın gelmesi için hangisini söylemelidir?', ['Bulunduğu yerin adresini', 'En sevdiği oyunun adını', 'Sınıfındaki çocuk sayısını'], 'Görevliler adresi bilirse çabuk gelir. Bu yüzden ev adresimizi öğreniriz.'],
  ],
]
