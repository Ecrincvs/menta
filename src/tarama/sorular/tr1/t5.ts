/** 1. sınıf Türkçe · 5. Tema: Yeteneklerimizi Keşfediyoruz. Özgün sorular; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  oku: { ad: 'Okuduğunu anlama', meb: ['T.O.1.3.a', 'T.O.1.2.a'], etk: 'oku-yetenek' },
  tahmin: { ad: 'Başlık ve resimden tahmin', meb: ['T.O.1.2.c'], etk: 'baslik-tahmin' },
  hece: { ad: 'Harf ve hece', meb: ['T.O.1.1.a', 'T.Y.1.1.c'], etk: 'hece-say' },
  sira: { ad: 'Olayların sırası', meb: ['T.Y.1.2.e'], etk: 'sirala' },
  cumle: { ad: 'Anlamlı ve kurallı cümle', meb: ['T.Y.1.3.a'], etk: 'cumle-kur' },
  tamam: { ad: 'Cümleyi tamamlama', meb: ['T.Y.1.2.b'], etk: 'bosluk' },
  yazim: { ad: 'Büyük harf ve nokta', meb: ['T.Y.1.3.d'], etk: 'buyuk-nokta' },
  konus: { ad: 'Konuşma ve dinleme kuralları', meb: ['T.K.1.1.c', 'T.K.1.1.ç'], etk: 'soz-sirasi' },
}

const DANS: Metin = { metin: { title: 'Nehir', text: 'Nehir dans etmeyi çok sever. Halk oyunları çalışmasına katılır. Arkadaşlarıyla el ele tutuşur. Davulun sesine uyarak oynar. Cuma günü gösterileri var. Nehir çok heyecanlı.' } }
const KURABIYE: Metin = { metin: { title: 'Mutfakta', text: 'Kaan yemek yapmayı çok sever. Bugün dedesiyle kurabiye yaptı. Kaan hamura yıldız şekli verdi. Dedesi tepsiyi fırına koydu. Kurabiyeler mis gibi koktu.' } }
const OYUN: Metin = { metin: { title: 'Bil Bakalım', text: 'Bu oyunda bir ebe vardır. Ebe gözlerini kapatır ve sayı sayar. Öbür çocuklar gizlenir. Sonra ebe onları arar.' } }
const PEDAL: Metin = { metin: { title: 'Pedal Çevir', text: 'Ela bisiklete binmeyi öğreniyor. İlk gün iki kez düştü ama vazgeçmedi. Her gün parkta çalıştı. Bir hafta sonra bisikletini tek başına sürdü. Arkadaşları onu alkışladı.' } }
const SENLIK: Metin = { metin: { title: 'Sınıf Şenliği', text: 'Şenlikte herkes sevdiği işi yaptı. İpek şiir okudu. Baran sahneyi süsledi. Lina ile Umut şarkı söyledi. Öğretmenleri “Birlikte ne güzel oldu!” dedi.' } }

export const TESTLER: Satir[][] = [
  [
    ['oku', 'Metne göre Nehir ne yapmayı çok sever?', ['Dans etmeyi', 'Davul çalmayı', 'Şarkı söylemeyi'], 'İlk cümlede yazıyor: Nehir dans etmeyi çok sever. Davulu o çalmaz, sesine uyar.', DANS],
    ['oku', 'Bu metnin konusu nedir?', ['Nehir’in halk oyunları sevgisi', 'Nehir’in davul alması', 'Nehir’in arkadaşına küsmesi'], 'Metin baştan sona Nehir’in halk oyunları çalışmasını anlatıyor.', DANS],
    ['tahmin', 'Metnin başlığı “Minik Ressam”.\nBu metnin yanında hangi resim olabilir?', [{ label: 'boya paleti', img: 'palette' }, { label: 'keman', img: 'violin' }, { label: 'top', img: 'ball' }], 'Ressam resim yapar. Resim yaparken boya paleti kullanır.'],
    ['hece', 'Resimdeki varlığın adı kaç hecelidir?', ['3', '2', '4'], 'Resimde şemsiye var. Heceleyelim: şem-si-ye. 3 hece.', { kind: 'image', img: 'umbrella' }],
    ['hece', '“Keman” sözcüğünde kaç harf vardır?', ['5', '4', '2'], 'Harfleri tek tek sayalım: k, e, m, a, n. 5 harf. Hece sayısı ise 2’dir.', { kind: 'image', img: 'violin' }],
    ['sira', 'Can kâğıdını aldı. Sonra bir çiçek çizdi. En sonunda çiçeği boyadı.\nCan önce ne yaptı?', ['Kâğıdını aldı.', 'Çiçeği boyadı.', 'Bir çiçek çizdi.'], 'Can önce kâğıdını aldı, sonra çizdi, en sonunda boyadı.'],
    ['cumle', 'çalıyor – gitar – Aras\nBu sözcüklerle hangi kurallı cümle kurulur?', ['Aras gitar çalıyor.', 'Çalıyor Aras gitar.', 'Gitar çalıyor Aras.'], 'Önce kimin yaptığını, sonra ne yaptığını yazarız: Aras gitar çalıyor.'],
    ['tamam', 'Mina fırçasıyla güzel bir … yaptı.\nBoşluğa hangi sözcük gelmelidir?', ['resim', 'şarkı', 'oyun'], 'Fırça ile resim yapılır.'],
    ['yazim', 'Hangi cümle doğru yazılmıştır?', ['Bora ip atlıyor.', 'bora ip atlıyor.', 'Bora ip atlıyor'], 'Cümle büyük harfle başlar, sonuna nokta konur.'],
    ['konus', 'Mert çok hızlı konuşuyor. Arkadaşları onu anlamıyor.\nMert ne yapmalıdır?', ['Daha yavaş konuşmalı', 'Daha hızlı konuşmalı', 'Arkasını dönüp konuşmalı'], 'Çok hızlı konuşunca sözcükler anlaşılmaz. Yavaş ve anlaşılır konuşuruz.'],
  ],
  [
    ['oku', 'Kaan kurabiyelere hangi şekli verdi?', [{ label: 'yıldız', img: 'star' }, { label: 'kalp', img: 'heart' }, { label: 'ay', img: 'crescent' }], 'Metinde yazıyor: Kaan hamura yıldız şekli verdi.', KURABIYE],
    ['oku', 'Bu metinde hangi oyun anlatılıyor?', ['Saklambaç', 'Seksek', 'İp atlama'], 'Ebenin saydığı, çocukların gizlendiği oyun saklambaçtır.', OYUN],
    ['tahmin', 'Bir metnin yanında bu resimler var.\nMetin ne anlatıyor olabilir?', ['Müzik aletlerini', 'Spor dallarını', 'Deniz canlılarını'], 'Keman, gitar ve davul müzik aletidir. Resimler konuyu gösterir.', { kind: 'images', imgs: ['violin', 'guitar', 'drum'] }],
    ['hece', 'Hangisinin adı tek hecelidir?', [{ label: 'top', img: 'ball' }, { label: 'kedi', img: 'cat' }, { label: 'balon', img: 'balloon' }], '“Top” derken bir kez el çırparız. Ke-di ve ba-lon iki hecelidir.'],
    ['hece', 'kal – por – ta\nBu heceler hangisinin adını oluşturur?', [{ label: 'portakal', img: 'orange' }, { label: 'karpuz', img: 'watermelon' }, { label: 'çilek', img: 'strawberry' }], 'Heceleri sıraya dizelim: por-ta-kal, portakal.'],
    ['sira', 'Bir resim yapacağız.\nEn son hangisini yaparız?', ['Resmi duvara asarız.', 'Resmi boyarız.', 'Resmi çizeriz.'], 'Önce çizeriz, sonra boyarız. Resim bitince duvara asarız.'],
    ['cumle', 'Hangisi anlamlı ve kurallı bir cümledir?', ['Defne her gün kitap okur.', 'Kitap her okur Defne gün.', 'Her Defne kitap gün okur.'], 'Sözcükler doğru sırada olunca cümle anlamlı olur: Defne her gün kitap okur.'],
    ['tamam', 'Emir okulda … çalıyor.\nResme göre boşluğa hangi sözcük gelmelidir?', ['davul', 'keman', 'gitar'], 'Resimde davul var: Emir okulda davul çalıyor.', { kind: 'image', img: 'drum' }],
    ['yazim', 'Ceylin güzel şarkı söylüyor▲\n▲ yerine hangi işaret gelmelidir?', ['nokta (.)', 'virgül (,)', 'soru işareti (?)'], 'Bu cümle bir bilgi veriyor ve bitiyor. Biten cümlenin sonuna nokta koyarız.'],
    ['konus', 'Arkadaşın sana yaptığı resmi anlatıyor.\nOnu nasıl dinlemelisin?', ['Yüzüne bakarak', 'Sözünü keserek', 'Oyun oynayarak'], 'Bizimle konuşan kişinin yüzüne bakar, sözünü kesmeden dinleriz.'],
  ],
  [
    ['oku', 'Ela bisiklet sürmeyi nasıl öğrendi?', ['Her gün çalışarak', 'Arkadaşını izleyerek', 'Yeni bisiklet alarak'], 'Ela düşünce vazgeçmedi. Her gün parkta çalıştı ve başardı.', PEDAL],
    ['oku', 'Bu metnin konusu nedir?', ['Ela’nın bisiklet sürmeyi öğrenmesi', 'Ela’nın bisikletini tamir etmesi', 'Ela’nın parkta arkadaş araması'], 'Bütün cümleler Ela’nın bisiklet sürmeyi nasıl öğrendiğini anlatıyor.', PEDAL],
    ['tahmin', 'Metnin başlığı “Yağmurda Oyun”.\nBu başlığa en uygun resim hangisidir?', [{ label: 'şemsiye', img: 'umbrella' }, { label: 'kardan adam', img: 'snowman' }, { label: 'güneş gözlüğü', img: 'sunglasses' }], 'Yağmur yağınca şemsiye açarız. Kardan adam karda yapılır.'],
    ['hece', 'Hangi sözcüğün harf sayısı “fırça” sözcüğü ile aynıdır?', ['resim', 'boya', 'defter'], 'Fırça 5 harflidir. Resim de 5 harflidir. Boya 4, defter 6 harflidir.'],
    ['hece', '“Oyuncak” sözcüğü hecelerine nasıl ayrılır?', ['o-yun-cak', 'oy-un-cak', 'oyun-cak'], 'Yavaşça söyleyip el çırpalım: o-yun-cak. 3 hece.'],
    ['sira', 'Toprak çoraba iki göz yapıştırdı. Sonra yünden saç yaptı. En sonunda kuklasını oynattı.\nGözlerden hemen sonra ne yaptı?', ['Yünden saç yaptı.', 'Kuklasını oynattı.', 'İki göz yapıştırdı.'], 'Sıra şöyle: gözler, saç, oynatma. Gözlerden hemen sonra saç yapıldı.'],
    ['cumle', 'yüzmeyi – çok – kardeşim – seviyor\nBu sözcüklerle hangi kurallı cümle kurulur?', ['Kardeşim yüzmeyi çok seviyor.', 'Çok kardeşim yüzmeyi seviyor.', 'Yüzmeyi seviyor çok kardeşim.'], 'Önce kim olduğunu yazarız. Ne yaptığını bildiren sözcük sona gelir.'],
    ['tamam', 'Elif, resimlerini herkes görsün diye bir … açtı.\nBoşluğa hangi sözcük gelmelidir?', ['sergi', 'şemsiye', 'pencere'], 'Resimlerin herkese gösterildiği yere sergi denir.'],
    ['yazim', 'Dün ali parkta koştu.\nBu cümlede hangi sözcük yanlış yazılmıştır?', ['ali', 'parkta', 'koştu'], 'Kişi adları her zaman büyük harfle başlar: Ali.'],
    ['konus', 'Yusuf konuşuyor. Senin aklına bir fikir geldi.\nNe yapmalısın?', ['Yusuf’un sözünün bitmesini beklerim.', 'Yusuf konuşurken fikrimi söylerim.', 'Yusuf’a hemen susmasını söylerim.'], 'Arkadaşımızın sözünü kesmeyiz. Sözü bitince biz konuşuruz.'],
  ],
  [
    ['oku', 'Şiir okumayan ve şarkı söylemeyen çocuk kimdir?', ['Baran', 'İpek', 'Lina'], 'İpek şiir okudu, Lina şarkı söyledi. Baran ise sahneyi süsledi.', SENLIK],
    ['oku', 'Bu metinden ne anlıyoruz?', ['Herkesin sevdiği iş farklı olabilir.', 'Şenlikte herkes aynı işi yapmalıdır.', 'Şenlikte yalnız şarkı söylenmelidir.'], 'Çocuklardan biri okudu, biri süsledi, ikisi şarkı söyledi. Herkes farklı bir iş yaptı.', SENLIK],
    ['tahmin', 'Bir metinde Nil yarışıyor ve madalya alıyor.\nBu metnin başlığı hangisi olabilir?', ['Koşu Günü', 'Piknik Günü', 'Temizlik Günü'], 'Yarış ve madalya koşuda olur. Başlık metnin konusuna uymalıdır.'],
    ['hece', 'Ben 3 heceliyim. 6 harfim var.\nBen hangi sözcüğüm?', ['salata', 'araba', 'boncuk'], 'Sa-la-ta 3 hece ve 6 harftir. Araba 5 harflidir, boncuk 2 hecelidir.'],
    ['hece', 'a, s, m, a\nBu harflerin hepsi bir kez kullanılırsa hangi sözcük yazılır?', ['masa', 'mama', 'kasa'], 'Masa sözcüğünde m, a, s, a harfleri vardır. Mamada iki m, kasada k vardır.'],
    ['sira', '1. Sahneye çıktık.\n2. Alkış aldık.\n3. Kostüm giydik.\nOlayların doğru sırası hangisidir?', ['3, 1, 2', '1, 2, 3', '2, 3, 1'], 'Önce kostüm giyeriz, sonra sahneye çıkarız. Gösteri bitince alkış alırız.'],
    ['cumle', 'Bir cümle karışmış: “Anlatıyor masal bir Ömer.”\nCümlenin doğrusu hangisidir?', ['Ömer bir masal anlatıyor.', 'Bir Ömer masal anlatıyor.', 'Masal bir Ömer anlatıyor.'], 'Önce kimin yaptığını yazarız: Ömer. Sonra ne anlattığını yazarız: bir masal.'],
    ['tamam', 'Kerem … çalıyor, Ada şarkı … .\nBoşluklara sırayla hangi sözcükler gelmelidir?', ['gitar – söylüyor', 'gitar – çiziyor', 'resim – söylüyor'], 'Gitar çalınır, şarkı söylenir: Kerem gitar çalıyor, Ada şarkı söylüyor.'],
    ['yazim', 'bugün ece ile resim yaptık.\nBu cümlede kaç sözcük büyük harfle başlamalıdır?', ['2', '1', '3'], 'Cümlenin ilk sözcüğü ve kişi adı büyük harfle başlar: Bugün, Ece.'],
    ['konus', 'Tuna yeni tanıştığı bir çocukla konuşacak.\nSöze nasıl başlamalıdır?', ['Merhaba, benim adım Tuna.', 'Hoşça kal, ben Tuna.', 'Sus da beni dinle.'], 'Konuşmaya selam vererek başlar, sonra kendimizi tanıtırız.'],
  ],
]
