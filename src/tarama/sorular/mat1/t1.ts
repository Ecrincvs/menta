/** 1. sınıf Matematik · 1. Tema: Nesnelerin Geometrisi (1). Özgün sorular; konu ve düzey: docs/meb/matematik-1-4.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  ustalt: { ad: 'Üstünde, altında, yüksekte, alçakta', meb: ['MAT.1.3.1'], etk: 'ust-alt' },
  onarka: { ad: 'Önünde ve arkasında', meb: ['MAT.1.3.1'], etk: 'on-arka' },
  icdis: { ad: 'İçinde ve dışında', meb: ['MAT.1.3.1'], etk: 'ic-dis' },
  sagsol: { ad: 'Sağında ve solunda', meb: ['MAT.1.3.1'], etk: 'sag-sol' },
  arasinda: { ad: 'Arasında, etrafında, yakında, uzakta', meb: ['MAT.1.3.1'], etk: 'arasinda' },
  yol: { ad: 'Yönergeyle yol bulma', meb: ['MAT.1.3.1'], etk: 'yol-kisa' },
  es: { ad: 'Eş nesneler', meb: ['MAT.1.3.2'], etk: 'es-bul' },
  esyok: { ad: 'Eşi olmayan nesne', meb: ['MAT.1.3.2'], etk: 'es-yok' },
}

export const TESTLER: Satir[][] = [
  [
    ['ustalt', 'Resme bak.\nKedi nerededir?', ['Yatağın altında', 'Yatağın üstünde', 'Yatağın arkasında'], 'Yatak yukarıda, kedi aşağıdadır. Kedi yatağın altındadır.', { kind: 'position', subject: 'cat', ref: 'bed', rel: 'altinda' }],
    ['onarka', 'Tavşan evin neresindedir?', ['Önünde', 'Arkasında', 'Üstünde'], 'Tavşanın tamamını görüyoruz. Tavşan evin bir kısmını kapatıyor. Demek ki evin önündedir.', { kind: 'position', subject: 'rabbit', ref: 'house', rel: 'onunde' }],
    ['icdis', 'Oyuncak ayı nerededir?', ['Sepetin dışında', 'Sepetin içinde', 'Sepetin üstünde'], 'Ayı sepete konmamış, sepetin yanında duruyor. Demek ki sepetin dışındadır.', { kind: 'position', subject: 'teddy', ref: 'basket', rel: 'disinda' }],
    ['sagsol', 'Resme bak.\nArabanın hemen sağında hangi oyuncak vardır?', [{ label: 'Davul', img: 'drum' }, { label: 'Top', img: 'ball' }, { label: 'Uçurtma', img: 'kite' }], 'Resme bakarken sağ elinin olduğu taraf sağdır. Arabanın sağında davul vardır.', { kind: 'row', imgs: ['kite', 'ball', 'car', 'drum'] }],
    ['arasinda', 'Kurbağa nerededir?', ['Ağaç ile evin arasında', 'Ağacın üstünde', 'Evin arkasında'], 'Kurbağanın bir yanında ağaç, öbür yanında ev var. Kurbağa ikisinin arasındadır.', { kind: 'position', subject: 'frog', ref: 'tree', third: 'house', rel: 'arasinda' }],
    ['yol', 'Tilki 3 kare sağa gidiyor.\nTilki hangi resmin olduğu karede durur?', [{ label: 'Elma', img: 'apple' }, { label: 'Çiçek', img: 'flower' }, { label: 'Top', img: 'ball' }], 'Tilkinin durduğu kareyi saymayız. Sağa doğru 1, 2, 3 deyince elmaya geliriz.', { kind: 'grid', cols: 5, rows: 3, start: [0, 1], items: [{ img: 'apple', at: [3, 1] }, { img: 'flower', at: [2, 1] }, { img: 'ball', at: [4, 1] }] }],
    ['yol', 'Tilki topun olduğu kareye gidecek.\nTilki nasıl gitmelidir?', ['2 kare yukarı', '1 kare yukarı', '2 kare sağa'], 'Top tilkinin üst tarafındadır. Tilki yukarı doğru 2 kare gider.', { kind: 'grid', cols: 5, rows: 4, start: [2, 2], items: [{ img: 'ball', at: [2, 0] }, { img: 'mushroom', at: [4, 2] }, { img: 'leaf', at: [0, 1] }] }],
    ['es', 'Resimdeki nesnenin eşi hangisidir?', [{ label: 'Kırmızı elma', img: 'apple' }, { label: 'Yeşil elma', img: 'apple_green' }, { label: 'Domates', img: 'tomato' }], 'Eş nesnelerin rengi de biçimi de aynıdır. Yeşil elmanın rengi, domatesin biçimi farklıdır.', { kind: 'image', img: 'apple' }],
    ['es', 'İki oyuncak birbirinin eşidir.\nBu oyuncaklar için hangisi doğrudur?', ['Bütün özellikleri aynıdır.', 'Yalnız renkleri aynıdır.', 'Yalnız biçimleri aynıdır.'], 'Eş olmak için renk, biçim ve büyüklük, yani bütün özellikler aynı olmalıdır.'],
    ['esyok', 'Resme bak.\nHangi hayvanın eşi yoktur?', [{ label: 'Kurbağa', img: 'frog' }, { label: 'Ördek', img: 'duck' }, { label: 'Kedi', img: 'cat' }], 'İki ördek ve iki kedi eşleşir. Kurbağa tek kalır.', { kind: 'row', imgs: ['duck', 'cat', 'duck', 'frog', 'cat'] }],
  ],
  [
    ['ustalt', 'Güvercin evin neresindedir?', ['Üstünde', 'Altında', 'İçinde'], 'Ev aşağıda, güvercin yukarıdadır. Güvercin evin üstündedir.', { kind: 'position', subject: 'bird2', ref: 'house', rel: 'ustunde' }],
    ['onarka', 'Hangi cümle resme uygundur?', ['Ördek kutunun önündedir.', 'Ördek kutunun arkasındadır.', 'Ördek kutunun üstündedir.'], 'Ördeğin tamamını görüyoruz. Ördek, kutunun bir kısmını kapatıyor. Demek ki öndedir.', { kind: 'position', subject: 'duck', ref: 'package', rel: 'onunde' }],
    ['icdis', 'Yağmur başlayınca Ela eve girdi.\nEla şimdi evin neresindedir?', ['İçinde', 'Dışında', 'Arkasında'], 'Eve giren kişi evin içinde olur.'],
    ['sagsol', 'Resme bak.\nSalyangoz mantarın neresindedir?', ['Solunda', 'Sağında', 'Üstünde'], 'Resme bakarken salyangoz sol elinin olduğu taraftadır.', { kind: 'position', subject: 'snail', ref: 'mushroom', rel: 'solunda' }],
    ['arasinda', 'Çocuklar el ele tutuşup halka oldu. Ağaç, halkanın ortasında kaldı.\nÇocuklar ağacın neresindedir?', ['Etrafında', 'Üstünde', 'İçinde'], 'Halka ağacı çepeçevre sarıyor. Çocuklar ağacın etrafındadır.'],
    ['yol', 'Tilki 2 kare sağa, 1 kare aşağı gidiyor.\nTilki hangisine ulaşır?', [{ label: 'Havuç', img: 'carrot' }, { label: 'Çilek', img: 'strawberry' }, { label: 'Limon', img: 'lemon' }], 'Önce sağa 2 kare sayarız, sonra 1 kare aşağı ineriz. Orada havuç vardır.', { kind: 'grid', cols: 5, rows: 4, start: [1, 1], items: [{ img: 'carrot', at: [3, 2] }, { img: 'strawberry', at: [3, 0] }, { img: 'lemon', at: [2, 3] }] }],
    ['yol', 'Tilki bal kavanozuna gidiyor. Önce 3 kare sola gitti.\nŞimdi nasıl gitmelidir?', ['2 kare aşağı', '2 kare yukarı', '2 kare sağa'], '3 kare sola gidince bal tam altında kalır. Tilki 2 kare aşağı inince bala ulaşır.', { kind: 'grid', cols: 5, rows: 3, start: [4, 0], items: [{ img: 'honey', at: [1, 2] }, { img: 'flower', at: [3, 1] }] }],
    ['es', 'Resimdeki kitabın eşi hangisidir?', [{ label: 'Kapalı kitap', img: 'book' }, { label: 'Açık kitap', img: 'book2' }, { label: 'Üst üste kitaplar', img: 'books' }], 'Resimde bir tane kapalı, yeşil kitap var. Eşi de tıpatıp aynı görünmelidir.', { kind: 'image', img: 'book' }],
    ['es', 'Cem’in büyük ve mavi bir topu var.\nHangi top bu topun eşi olabilir?', ['Büyük mavi top', 'Küçük mavi top', 'Büyük sarı top'], 'Eş topların hem büyüklüğü hem rengi aynıdır.'],
    ['esyok', 'Nesneleri eşleriyle eşleştir.\nKaç nesnenin eşi yoktur?', ['2', '1', '4'], 'Anahtarlar ve ayakkabılar eşleşir. Zil ile davul tek kalır. 2 nesnenin eşi yoktur.', { kind: 'row', imgs: ['key', 'bell', 'shoe', 'key', 'drum', 'shoe'] }],
  ],
  [
    ['ustalt', 'Uçurtma bulutların yanında uçuyor. Kelebek çimenin üstünde duruyor.\nHangisi en alçaktadır?', [{ label: 'Kelebek', img: 'butterfly' }, { label: 'Uçurtma', img: 'kite' }, { label: 'Bulut', img: 'cloud' }], 'Yere yakın olan alçaktadır. Çimenin üstündeki kelebek en alçaktadır.'],
    ['onarka', 'Kantin sırasında Can, Elif’in önünde duruyor.\nElif nerededir?', ['Can’ın arkasında', 'Can’ın önünde', 'Can’ın üstünde'], 'Can öndeyse Elif onun arkasında kalır.'],
    ['icdis', 'Umut evden çıktı ve kapıyı kapattı.\nUmut için hangisi doğrudur?', ['Evin dışındadır.', 'Evin içindedir.', 'Evin üstündedir.'], 'Evden çıkan kişi artık evin dışındadır.'],
    ['sagsol', 'Resme bak.\nİneğin hemen solundaki hayvan hangisidir?', [{ label: 'Koyun', img: 'sheep' }, { label: 'At', img: 'horse' }, { label: 'Ördek', img: 'duck' }], 'Resme bakarken ineğin sol tarafında koyun, sağ tarafında at vardır.', { kind: 'row', imgs: ['sheep', 'cow', 'horse', 'duck'] }],
    ['arasinda', 'Hangi hayvan maymun ile aslanın arasındadır?', [{ label: 'Ayı', img: 'bear' }, { label: 'Fil', img: 'elephant' }, { label: 'Zürafa', img: 'giraffe' }], 'Ayının bir yanında maymun, öbür yanında aslan vardır.', { kind: 'row', imgs: ['elephant', 'monkey', 'bear', 'lion', 'giraffe'] }],
    ['yol', 'Tilki 2 kare aşağı, 3 kare sola gidiyor.\nTilki neyi bulur?', [{ label: 'Yıldız', img: 'star' }, { label: 'Anahtar', img: 'key' }, { label: 'Balon', img: 'balloon' }], 'Önce 2 kare aşağı ineriz. Sonra sola 1, 2, 3 sayınca yıldıza geliriz.', { kind: 'grid', cols: 5, rows: 4, start: [3, 0], items: [{ img: 'star', at: [0, 2] }, { img: 'key', at: [1, 2] }, { img: 'balloon', at: [1, 3] }] }],
    ['yol', 'Hangi yönerge tilkiyi eve götürür?', ['3 kare sola, 1 kare yukarı', '1 kare sola, 3 kare yukarı', '3 kare sağa, 1 kare yukarı'], 'Ev tilkinin sol tarafında ve bir sıra yukarıdadır: 3 kare sola, 1 kare yukarı.', { kind: 'grid', cols: 5, rows: 4, start: [4, 3], items: [{ img: 'house', at: [1, 2] }, { img: 'tree', at: [3, 0] }] }],
    ['es', 'İki bardak da sarı ve aynı biçimde. Biri büyük, öbürü küçük.\nBu bardaklar neden eş değildir?', ['Büyüklükleri farklıdır.', 'Renkleri farklıdır.', 'Biçimleri farklıdır.'], 'Renkleri ve biçimleri aynı olsa da büyüklükleri farklıdır. Bu yüzden eş olmazlar.'],
    ['es', 'Hangi ikili birbirinin eşidir?', [{ label: 'Balıklar', visual: { kind: 'images', imgs: ['fish', 'fish'] } }, { label: 'Elmalar', visual: { kind: 'images', imgs: ['apple', 'apple_green'] } }, { label: 'Kuşlar', visual: { kind: 'images', imgs: ['bird', 'bird2'] } }], 'İki balığın her özelliği aynıdır. Elmaların rengi, kuşların rengi ve biçimi farklıdır.'],
    ['esyok', 'Resme dikkatle bak.\nHangisinin eşi yoktur?', [{ label: 'Yeşil elma', img: 'apple_green' }, { label: 'Kırmızı elma', img: 'apple' }, { label: 'Domates', img: 'tomato' }], 'İki domates ve iki kırmızı elma var. Yeşil elma ise bir tanedir.', { kind: 'row', imgs: ['tomato', 'apple', 'apple_green', 'tomato', 'apple'] }],
  ],
  [
    ['ustalt', 'Kırmızı kutunun üstünde mavi kutu var. Mavi kutunun üstünde sarı kutu var.\nEn altta hangi kutu vardır?', ['Kırmızı kutu', 'Mavi kutu', 'Sarı kutu'], 'Aşağıdan yukarıya kırmızı, mavi, sarı diye dizilirler. En altta kırmızı kutu vardır.'],
    ['onarka', 'Çocuklar arka arkaya yürüyor. Ada, Efe’nin arkasında. Mina, Ada’nın arkasında.\nEn önde kim vardır?', ['Efe', 'Ada', 'Mina'], 'Önden arkaya sıra Efe, Ada, Mina olur. En önde Efe vardır.'],
    ['icdis', 'Kutuda top ve araba var. Naz topu kutudan çıkardı, kutuya uçak koydu.\nŞimdi hangisi kutunun dışındadır?', [{ label: 'Top', img: 'ball' }, { label: 'Araba', img: 'car' }, { label: 'Uçak', img: 'airplane' }], 'Naz topu dışarı çıkardı. Araba ile uçak kutunun içindedir.'],
    ['sagsol', 'Bu hayvan tavşanın sağında, kirpinin solundadır.\nBu hayvan hangisidir?', [{ label: 'Kaplumbağa', img: 'turtle' }, { label: 'Sincap', img: 'squirrel' }, { label: 'Ördek', img: 'duck' }], 'Tavşanın sağına, kirpinin soluna bakarız. İkisine de uyan hayvan kaplumbağadır.', { kind: 'row', imgs: ['squirrel', 'rabbit', 'turtle', 'hedgehog', 'duck'] }],
    ['arasinda', 'Resme bak.\nHangisi tilkiden en uzaktadır?', [{ label: 'Ağaç', img: 'tree' }, { label: 'Mantar', img: 'mushroom' }, { label: 'Çiçek', img: 'flower' }], 'Kareleri sayarız: Çiçeğe 1, mantara 2, ağaca 3 kare var. En uzakta ağaç vardır.', { kind: 'grid', cols: 6, rows: 1, start: [2, 0], items: [{ img: 'mushroom', at: [0, 0] }, { img: 'flower', at: [3, 0] }, { img: 'tree', at: [5, 0] }] }],
    ['yol', 'Tilki 2 kare aşağı, 3 kare sağa, 1 kare yukarı gidiyor.\nTilki yolun sonunda nereye varır?', [{ label: 'Hediyeye', img: 'gift' }, { label: 'Topa', img: 'ball' }, { label: 'Zile', img: 'bell' }], 'Yönergeleri sırayla uygularız. Son adımda 1 kare yukarı çıkınca hediyeye varırız.', { kind: 'grid', cols: 5, rows: 3, start: [0, 0], items: [{ img: 'gift', at: [3, 1] }, { img: 'ball', at: [3, 2] }, { img: 'bell', at: [2, 1] }] }],
    ['yol', 'Nil, oyunda 4 adım ileri gitti. Sonra 1 adım geri geldi.\nNil, başladığı yerden kaç adım ileridedir?', ['3 adım', '4 adım', '5 adım'], '4 adım ileri gidip 1 adım geri dönünce 3. adımın olduğu yerde kalır.'],
    ['es', 'Defne’nin iki kalemi birbirinin eşidir. Kalemlerden biri kısa ve yeşildir.\nÖbür kalem nasıldır?', ['Kısa ve yeşil', 'Uzun ve yeşil', 'Kısa ve mavi'], 'Eş kalemlerin boyu da rengi de aynıdır. Öbürü de kısa ve yeşil olur.'],
    ['es', 'Resimdeki meyvelere bak.\nElmalar ile armutlar için hangisi doğrudur?', ['Sayıları eşittir ama eş değildirler.', 'Sayıları eşit olduğu için eştirler.', 'Sayıları da özellikleri de farklıdır.'], '3 elma, 3 armut var. Sayıları eşittir. Renkleri ve biçimleri farklı olduğu için eş değildirler.', { kind: 'compare', left: { img: 'apple', count: 3 }, right: { img: 'pear', count: 3 } }],
    ['esyok', 'Çorapların boyu aynı, renkleri şöyle: kırmızı, mavi, sarı, mavi, kırmızı.\nHangi çorabın eşi kayıptır?', ['Sarı çorabın', 'Mavi çorabın', 'Kırmızı çorabın'], 'İki kırmızı ve iki mavi çorap eşleşir. Sarı çorap tek kalır.'],
  ],
]
