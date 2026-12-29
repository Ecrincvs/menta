/** 1. sınıf Türkçe, ilk okuma yazma · 5. Harf Grubu: p h v ğ f j. Özgün sorular; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  ses: { ad: 'p, h, v, ğ, f, j seslerini tanıma', meb: ['T.D.1.2.a'], etk: 'p-nerede' },
  harf: { ad: 'Küçük ve büyük harfleri tanıma', meb: ['T.O.1.1.a'], etk: 'j-avi' },
  hece: { ad: 'Hece okuma', meb: ['T.O.1.1.a'], etk: 'ğ-hece' },
  birlestir: { ad: 'Ses ve heceleri birleştirme', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'p-tren' },
  eksik: { ad: 'Eksik harfi bulma', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'v-kayip' },
  sozcuk: { ad: 'Sözcük okuma ve resimle eşleştirme', meb: ['T.O.1.1.a'], etk: 'h-resim' },
  cumle: { ad: 'Cümle okuma ve noktalama', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'f-cumle' },
  metin: { ad: 'Kısa metni okuyup anlama', meb: ['T.O.1.1.a'], etk: 'h-okuma' },
}

const PARK: Metin = { metin: { title: 'PARKTA', text: 'Jale parka gitti. Cebinde üç jeton vardı. Jale önce minik trene bindi.' } }
const YAGMUR: Metin = { metin: { title: 'YAĞMUR', text: 'Hafize dışarı çıktı. Birden yağmur başladı. Hafize şemsiyesini evde unutmuştu. Saçları ıslandı.' } }
const PIDE: Metin = { metin: { title: 'SICAK PİDE', text: 'Havva fırından pide aldı. Yolda kar başladı. Havva pideyi paltosunun altına sakladı. Pide eve kadar sıcak kaldı.' } }
const SEPET: Metin = { metin: { title: 'BOŞ SEPET', text: 'Ferhat bahçeden havuç topladı. Havuçları sepete koydu. Sonra su içmeye gitti. O sırada bir tavşan geldi. Ferhat döndü. Sepet boştu!' } }

const JUDO: Metin = { metin: { title: 'JUDO', text: 'Jülide judo kursuna gitti. İlk gün minderde ayağı kaydı. Hocası gülümsedi: “Önce düşmeyi öğreneceğiz.” Jülide ayağa kalktı, yeniden denedi.' } }
const POGACA: Metin = { metin: { title: 'ÜÇ POĞAÇA', text: 'Vefa’nın üç poğaçası vardı. Parkta Hira ile Yiğit’i gördü. Onlara da birer poğaça verdi. Üçü çimene oturdu. Sonra Hira çantasından üç mandalina çıkardı.' } }

export const TESTLER: Satir[][] = [
  [
    ['ses', 'Resme bak. Adı hangi sesle başlar?', ['f', 'v', 'p'], 'Resimde fil var. “Fil” derken ilk duyduğumuz ses f’dir.', { kind: 'image', img: 'elephant' }],
    ['ses', 'Hangisinin adı “h” sesiyle başlar?', [{ label: 'Horoz', img: 'rooster' }, { label: 'Tavşan', img: 'rabbit' }, { label: 'Kurbağa', img: 'frog' }], '“Horoz” h sesiyle başlar. Tavşan t, kurbağa k sesiyle başlar.'],
    ['harf', '“ğ” harfinin büyüğü hangisidir?', ['Ğ', 'G', 'Y'], 'Büyük Ğ harfinin de üstünde küçük ğ gibi bir işaret vardır. G harfinde bu işaret yoktur.'],
    ['harf', 'Hangi sözcükte “j” harfi vardır?', ['garaj', 'karga', 'gazoz'], '“Garaj” sözcüğünün son harfi j’dir.'],
    ['hece', 'Hangi hece resmin adında vardır?', ['fa', 'va', 'pa'], 'Resimde fare var. Fare: fa - re. İlk hece “fa”dır.', { kind: 'image', img: 'mouse' }],
    ['birlestir', 'Heceleri birleştir. Hangi sözcük olur?', ['paten', 'pasta', 'keten'], '“pa” ile “ten” birleşince “paten” olur.', { kind: 'sequence', items: ['pa', 'ten'] }],
    ['eksik', 'Eksik harf hangisidir?', ['V', 'F', 'P'], 'Resimde tavşan var. “Tav” derken sonda v sesini duyarız.', { kind: 'word', img: 'rabbit', word: 'tavşan', hide: [2] }],
    ['sozcuk', 'Resmin adı hangisidir?', ['dağ', 'bağ', 'yağ'], 'Resimde tepesi karlı bir dağ var. Sözcük d harfiyle başlar.', { kind: 'image', img: 'mountain' }],
    ['cumle', 'Resme uyan cümle hangisidir?', ['Pastada üç mum var.', 'Pastada beş mum var.', 'Pastada hiç mum yok.'], 'Pastanın üstündeki mumları sayarız: bir, iki, üç.', { kind: 'image', img: 'cake' }],
    ['metin', 'Jale’nin cebinde ne vardı?', ['jeton', 'pijama', 'pil'], 'Metinde Jale’nin cebinde üç jeton olduğu yazıyor.', PARK],
  ],
  [
    ['ses', 'Hangisinin adında “ğ” sesi vardır?', [{ label: 'Ağaç', img: 'tree' }, { label: 'Çiçek', img: 'flower' }, { label: 'Çilek', img: 'strawberry' }], '“Ağaç” sözcüğünün ortasında ğ vardır. Çiçek ve çilek sözcüklerinde ğ yoktur.'],
    ['ses', 'Resme bak. Adı hangi sesle biter?', ['p', 'b', 'f'], 'Resimde top var. “Top” derken en son p sesini duyarız.', { kind: 'image', img: 'ball' }],
    ['harf', '“F” harfinin küçüğü hangisidir?', ['f', 't', 'j'], 'Büyük F harfinin küçüğü f’dir.'],
    ['hece', 'Hangi hece resmin adında vardır?', ['por', 'bor', 'for'], 'Resimde portakal var. Portakal: por - ta - kal.', { kind: 'image', img: 'orange' }],
    ['hece', '“pijama” sözcüğünde hangi hece vardır?', ['ja', 'ca', 'şa'], 'Pijama: pi - ja - ma. Ortadaki hece “ja”dır.'],
    ['birlestir', 'Heceleri birleştir. Hangi sözcük olur?', ['fidan', 'fincan', 'vatan'], '“fi” ile “dan” birleşince “fidan” olur.', { kind: 'sequence', items: ['fi', 'dan'] }],
    ['eksik', 'Eksik harf hangisidir?', ['H', 'K', 'B'], 'Resimde havuç var. “Havuç” h sesiyle başlar.', { kind: 'word', img: 'carrot', word: 'havuç', hide: [0] }],
    ['sozcuk', 'Resmin adı hangisidir?', ['eldiven', 'merdiven', 'elbise'], 'Resimde eldiven var. Eldiven: el - di - ven.', { kind: 'image', img: 'gloves' }],
    ['cumle', '“Vapur ne zaman gelir”\nBu cümlenin sonuna hangi işaret gelir?', ['?', '.', ','], 'Bu cümle bir şey soruyor. Soru soran cümlenin sonuna soru işareti konur.'],
    ['metin', 'Hafize evde ne unutmuştu?', ['şemsiye', 'çizme', 'hırka'], 'Metinde Hafize’nin şemsiyesini evde unuttuğu yazıyor. Saçları bu yüzden ıslandı.', YAGMUR],
  ],
  [
    ['ses', 'Resme bak. “p” sesi adının neresindedir?', ['ortasında', 'başında', 'sonunda'], 'Resimde köpek var. Köpek k ile başlar, k ile biter. p sesi ortadadır.', { kind: 'image', img: 'dog' }],
    ['harf', 'Hangisi aynı harfin büyüğü ve küçüğüdür?', ['J j', 'Ğ g', 'P b'], 'J ile j aynı harftir. Ğ harfinin küçüğü ğ, P harfinin küçüğü p’dir.'],
    ['hece', 'Hangi sözcükte “vi” hecesi vardır?', ['kivi', 'kova', 'kafa'], 'Kivi: ki - vi. Kova sözcüğünde “va”, kafa sözcüğünde “fa” hecesi vardır.'],
    ['birlestir', 'Heceleri birleştir. Hangi sözcük olur?', ['kurbağa', 'kurabiye', 'kaplumbağa'], '“kur”, “ba” ve “ğa” sırayla birleşince “kurbağa” olur.', { kind: 'sequence', items: ['kur', 'ba', 'ğa'] }],
    ['birlestir', 'Heceler karışmış. Sıraya koy. Hangi sözcük olur?', ['pijama', 'piyano', 'papatya'], 'Heceleri “pi”, “ja”, “ma” diye sıralarsak “pijama” olur.', { kind: 'sequence', items: ['ma', 'pi', 'ja'] }],
    ['eksik', 'Eksik harf hangisidir?', ['Ğ', 'G', 'L'], 'Resimde ağaç var. İki a arasında yumuşak g, yani ğ yazılır.', { kind: 'word', img: 'tree', word: 'ağaç', hide: [1] }],
    ['sozcuk', 'Hangi resim “harita” sözcüğüne uyar?', [{ label: 'Harita', img: 'map' }, { label: 'Hediye', img: 'gift' }, { label: 'Horoz', img: 'rooster' }], 'Üçünün adı da h ile başlar. Sözcüğü sonuna kadar okuyunca “harita” olduğunu anlarız.'],
    ['sozcuk', 'Resmin adı hangisidir?', ['telefon', 'televizyon', 'teleskop'], 'Üç sözcük de “tele” diye başlar. Resimdeki telefonun adı “fon” ile biter.', { kind: 'image', img: 'telephone' }],
    ['cumle', '“Fırıncı sabah taze … pişirdi.”\nBoşluğa hangi sözcük gelir?', ['poğaça', 'pijama', 'fidan'], 'Fırında poğaça pişer. Pijama giyilir, fidan dikilir.'],
    ['metin', 'Havva pideyi nereye sakladı?', ['paltosunun altına', 'çantasının içine', 'fırının önüne'], 'Kar başlayınca Havva pideyi paltosunun altına sakladı.', PIDE],
  ],
  [
    ['ses', 'Hangisinin adında “v” sesi yoktur?', [{ label: 'Zürafa', img: 'giraffe' }, { label: 'Civciv', img: 'chick' }, { label: 'Eldiven', img: 'gloves' }], '“Zürafa” sözcüğünde v değil, f sesi vardır. Civciv ve eldiven sözcüklerinde v vardır.'],
    ['harf', 'Hangi sözcüğün ilk harfi büyük yazılmalıdır?', ['fatma', 'fasulye', 'fırça'], 'Fatma bir kişinin adıdır. Kişi adları büyük harfle başlar.'],
    ['hece', 'İki resmin adında da hangi hece vardır?', ['ğa', 'ga', 'fa'], 'Kaplumbağa ve kurbağa sözcüklerinin ikisi de “ğa” hecesiyle biter.', { kind: 'images', imgs: ['turtle', 'frog'] }],
    ['birlestir', 'Resimlerin ilk seslerini birleştir. Hangi sözcük olur?', ['pil', 'fil', 'pul'], 'Penguen p, inek i, limon l sesiyle başlar. Bu sesler birleşince “pil” olur.', { kind: 'images', imgs: ['penguin', 'cow', 'lemon'] }],
    ['eksik', 'Üç sözcükte de aynı harf eksik. Hangisidir?', ['f', 'v', 'p'], 'f harfini koyunca “defter”, “fırın” ve “köfte” sözcükleri olur.', { kind: 'sequence', items: ['de_ter', '_ırın', 'kö_te'] }],
    ['sozcuk', '“Yağmurda açarız. Hava güzelse kapatırız.”\nBu hangisidir?', [{ label: 'Şemsiye', img: 'umbrella' }, { label: 'Eldiven', img: 'gloves' }, { label: 'Çanta', img: 'backpack' }], 'Şemsiyeyi yağmurda ıslanmamak için açarız.'],
    ['cumle', '“Eyvah, bardağım düştü”\nBu cümlenin sonuna hangi işaret gelir?', ['!', '?', ','], 'Bu cümlede birden duyulan bir üzüntü var. Böyle cümlelerin sonuna ünlem işareti konur.'],
    ['cumle', 'Resme uyan cümle hangisidir?', ['Köpek ağacın altında.', 'Köpek ağacın üstünde.', 'Köpek evin altında.'], 'Resimde bir ağaç var. Köpek de ağacın altında duruyor.', { kind: 'position', subject: 'dog', ref: 'tree', rel: 'altinda' }],
    ['metin', 'Havuçları kim yemiş olabilir?', ['tavşan', 'horoz', 'Ferhat'], 'Ferhat su içmeye gidince tavşan geldi. Sonra sepet boş kaldı. Demek ki havuçları tavşan yemiştir.', SEPET],
    ['metin', 'Bu metinde en önce ne oldu?', ['Ferhat havuç topladı.', 'Tavşan sepete geldi.', 'Ferhat su içti.'], 'Ferhat önce havuç topladı. Sonra su içmeye gitti. Tavşan ondan sonra geldi.', SEPET],
  ],
  [
    ['ses', 'Hangisinin adı “p” sesiyle başlar?', [{ label: 'Penguen', img: 'penguin' }, { label: 'Balon', img: 'balloon' }, { label: 'Top', img: 'ball' }], 'Penguen derken ilk “p” sesini duyarız. Balon “b” ile başlar, top “p” ile biter.'],
    ['ses', 'Resme bak. Adı hangi sesle biter?', ['v', 'f', 'e'], 'Resimde ev var. Ev derken en son “v” sesi çıkar.', { kind: 'image', img: 'house' }],
    ['harf', 'Alfabede “h” harfinden hemen sonra hangi harf gelir?', ['ı', 'i', 'j'], 'Alfabeyi sırayla söyleyelim: g, ğ, h, ı, i, j. “h” harfinden sonra “ı” gelir.'],
    ['hece', 'Resmin adı hangi heceyle biter?', ['puz', 'buz', 'pus'], 'Resimde karpuz var. Hecelerine ayıralım: kar - puz.', { kind: 'image', img: 'watermelon' }],
    ['birlestir', 'Heceleri birleştir. Hangi sözcük olur?', ['havlu', 'havuz', 'hamur'], '“hav” ile “lu” birleşince “havlu” olur.', { kind: 'sequence', items: ['hav', 'lu'] }],
    ['eksik', 'Eksik harf hangisidir?', ['F', 'V', 'P'], 'Resimde telefon var: te - le - fon. Son hece “f” ile başlar.', { kind: 'word', img: 'telephone', word: 'telefon', hide: [4] }],
    ['sozcuk', 'Resmin adı hangisidir?', ['kirpi', 'kirpik', 'köprü'], 'Resimde kirpi var: kir - pi. Sonuna “k” gelseydi “kirpik” olurdu.', { kind: 'image', img: 'hedgehog' }],
    ['cumle', '“Ferit hızlı koştu çünkü …”\nCümleyi hangisi tamamlar?', ['geç kalmıştı.', 'hiç acelesi yoktu.', 'evde uyuyordu.'], 'Geç kalan kişi acele eder. Ferit bu yüzden hızlı koşmuş.'],
    ['cumle', 'Hangi cümle doğru yazılmıştır?', ['Hülya Ankara’ya gitti.', 'hülya Ankara’ya gitti.', 'Hülya ankara’ya gitti.'], 'Kişi ve şehir adları büyük harfle başlar: Hülya, Ankara.'],
    ['metin', 'Jülide judoda önce neyi öğrenecek?', ['düşmeyi', 'yüzmeyi', 'zıplamayı'], 'Hocası “Önce düşmeyi öğreneceğiz.” dedi.', JUDO],
  ],
  [
    ['ses', 'Hangisinin adında “h” sesi başta değildir?', [{ label: 'Ahtapot', img: 'octopus' }, { label: 'Horoz', img: 'rooster' }, { label: 'Harita', img: 'map' }], 'Ahtapot “a” ile başlar, “h” sesi içindedir. Horoz ve harita “h” ile başlar.'],
    ['harf', 'Hangi sözcükte hem “h” hem “f” vardır?', ['hafta', 'hava', 'fidan'], '“hafta” sözcüğü h ile başlar, içinde f de vardır. “hava” sözcüğünde f, “fidan” sözcüğünde h yoktur.'],
    ['hece', 'Hangisinin adı iki hecelidir?', [{ label: 'Köpek', img: 'dog' }, { label: 'Fil', img: 'elephant' }, { label: 'Zürafa', img: 'giraffe' }], 'Kö - pek iki hecelidir. Fil tek, zürafa üç hecelidir.'],
    ['birlestir', 'İki sözcüğe de aynı hece gelir. Hangisidir?', ['fa', 'va', 'ğa'], '“fa” gelince “kafa” ve “fare” sözcükleri olur.', { kind: 'sequence', items: ['ka?', '?re'] }],
    ['eksik', 'Eksik harfler sırayla hangisidir?', ['T, P', 'D, P', 'T, B'], 'Resimde kitap var. Ortasında “t”, sonunda “p” vardır.', { kind: 'word', img: 'book', word: 'kitap', hide: [2, 4] }],
    ['sozcuk', '“Pastanın üstünde yanar. Üfleyince söner.”\nBu hangisidir?', [{ label: 'Mum', img: 'candle' }, { label: 'Güneş', img: 'sun' }, { label: 'Yıldız', img: 'star' }], 'Doğum günü pastasında mum yanar, üfleyince söner. Güneş ve yıldız gökyüzündedir.'],
    ['cumle', '“Topum nerede ( ) Yaşasın, buldum ( )”\nBoş yerlere sırayla hangi işaretler gelir?', ['? !', '! ?', '. ?'], 'İlk cümle soru sorar. İkinci cümle sevinç anlatır, sonuna ünlem konur.'],
    ['cumle', 'Sözcükleri sıraya koy. Hangi cümle olur?', ['Pazar günü pikniğe gideceğiz.', 'Pikniğe günü gideceğiz pazar.', 'Pazar pikniğe gideceğiz günü.'], 'Önce ne zaman, sonra nereye, en son ne yapacağımızı söyleriz.', { kind: 'sequence', items: ['pikniğe', 'gideceğiz', 'pazar', 'günü'] }],
    ['metin', 'Vefa’ya kaç poğaça kaldı?', ['bir', 'iki', 'üç'], 'Üç poğaçadan birini Hira’ya, birini Yiğit’e verdi. Kendisine bir tane kaldı.', POGACA],
    ['metin', 'Hira mandalinaları neden çıkarmış olabilir?', ['Paylaşmak için', 'Saklamak için', 'Saymak için'], 'Üç çocuk ve üç mandalina var. Vefa gibi Hira da yiyeceğini paylaşmak istemiştir.', POGACA],
  ],
]
