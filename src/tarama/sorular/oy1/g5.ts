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
]
