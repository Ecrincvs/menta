/** 1. sınıf Türkçe · İlk okuma yazma, 3. harf grubu (ü s ö y d z). Özgün sorular; şık ve metinlerde yalnız a n e t i l o k u r ı m ü s ö y d z harfleri. */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  ses: { ad: 'ü, s, ö, y, d, z seslerini tanıma', meb: ['T.D.1.2.a'], etk: 's-dinle' },
  yer: { ad: 'Sesin sözcükteki yerini bulma', meb: ['T.D.1.2.a'], etk: 'z-nerede' },
  harf: { ad: 'Büyük ve küçük harfleri tanıma', meb: ['T.O.1.1.a'], etk: 'ö-avi' },
  hece: { ad: 'Hece okuma', meb: ['T.O.1.1.a'], etk: 'd-hece' },
  birles: { ad: 'Heceleri birleştirme', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'y-tren' },
  eksik: { ad: 'Eksik harfi bulma', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'ü-kayip' },
  sozcuk: { ad: 'Sözcük okuma', meb: ['T.O.1.1.a'], etk: 'y-resim' },
  cumle: { ad: 'Cümle ve kısa metin okuma', meb: ['T.O.1.1.a'], etk: 'z-okuma' },
}

const SANDAL: Metin = { metin: { title: 'Sandal', text: 'Eda ile dedesi sandalda. Sandal kırmızı. Eda suda altı ördek saydı. Dedesi Eda’ya sarı elma uzattı.' } }
const KAR: Metin = { metin: { title: 'Suna', text: 'Suna uyandı. Yollar karla doluydu. Suna mor atkısını taktı. Sonra Ozan ile karda oynadı.' } }

const KULE: Metin = { metin: { title: 'Kule', text: 'Naz kumdan yüksek kule kurdu. Deniz kuleyi yıktı. Naz üzülmedi. Denizden uzakta yeni kule kurdu. O kule yıkılmadı.' } }

export const TESTLER: Satir[][] = [
  [
    ['ses', 'Resme bak. Adı hangi sesle başlar?', ['ö', 'o', 'ü'], 'Resimde ördek var. Ördek derken ilk “ö” sesini söyleriz.', { kind: 'image', img: 'duck' }],
    ['ses', 'Hangisinin adı “s” sesiyle başlar?', [{ label: 'Saat', img: 'clock' }, { label: 'Zebra', img: 'zebra' }, { label: 'Yıldız', img: 'star' }], 'Saat “s” ile başlar. Zebra “z” ile, yıldız “y” ile başlar.'],
    ['yer', 'Hangisinin adı “z” sesiyle biter?', [{ label: 'Muz', img: 'banana' }, { label: 'Zürafa', img: 'giraffe' }, { label: 'Domates', img: 'tomato' }], 'Muz derken son ses “z”dir. Zürafada “z” sesi baştadır, domates “s” ile biter.'],
    ['harf', 'Bu harfin büyüğü hangisidir?', ['Ü', 'U', 'Ö'], 'Küçük “ü” iki noktalıdır. Büyüğü “Ü” de iki noktalıdır.', { kind: 'sequence', items: ['ü'] }],
    ['harf', 'Hangi sözcükte “y” harfi vardır?', ['yol', 'kol', 'sol'], 'Yol sözcüğü “y” harfiyle başlar. Öbürlerinde “y” yoktur.'],
    ['hece', 'Hangi hece resmin adında vardır?', ['zü', 'zu', 'sü'], 'Resimde zürafa var. Heceleri: zü - ra - fa.', { kind: 'image', img: 'giraffe' }],
    ['birles', 'Heceleri birleştir. Hangi sözcük olur?', ['masal', 'masa', 'salam'], 'Önce “ma”, sonra “sal” okuruz: masal.', { kind: 'sequence', items: ['ma', 'sal'] }],
    ['eksik', 'Eksik harf hangisidir?', ['Z', 'S', 'D'], 'Resimde üzüm var. Ü ile Ü harflerinin arasına Z gelir.', { kind: 'word', img: 'grapes', word: 'üzüm', hide: [1] }],
    ['sozcuk', 'Resmin adı hangisidir?', ['ayı', 'arı', 'ada'], 'Resimde ayı var. Sözcüğün ortasında “y” harfi vardır.', { kind: 'image', img: 'bear' }],
    ['cumle', '“Dede üzüm yedi.”\nDede ne yedi?', [{ label: 'Üzüm', img: 'grapes' }, { label: 'Muz', img: 'banana' }, { label: 'Domates', img: 'tomato' }], 'Cümlede “üzüm” sözcüğü geçer. Dede üzüm yemiş.'],
  ],
  [
    ['ses', 'Resme bak. Adı hangi sesle başlar?', ['y', 'z', 'ı'], 'Resimde yıldız var. İlk ses “y”, son ses “z”dir.', { kind: 'image', img: 'star' }],
    ['ses', 'Hangisinin adı “d” sesiyle başlar?', [{ label: 'Domates', img: 'tomato' }, { label: 'Tilki', img: 'fox' }, { label: 'Kedi', img: 'cat' }], 'Domates “d” ile başlar. Kedide de “d” vardır ama başta değildir.'],
    ['yer', 'Hangisinin adı “s” sesiyle biter?', [{ label: 'Makas', img: 'scissors' }, { label: 'Saat', img: 'clock' }, { label: 'Muz', img: 'banana' }], 'Makas “s” ile biter. Saatte “s” baştadır, muz “z” ile biter.'],
    ['harf', 'Bu harfin küçüğü hangisidir?', ['d', 't', 'a'], 'Büyük “D” harfinin küçüğü “d” harfidir.', { kind: 'sequence', items: ['D'] }],
    ['harf', 'Hangi sözcükte “ö” harfi vardır?', ['ödül', 'odun', 'ütü'], 'Ödül “ö” ile başlar. Odun noktasız “o” ile, ütü “ü” ile başlar.'],
    ['hece', 'Hangi hece resmin adında vardır?', ['yu', 'yo', 'yü'], 'Resimde yumurta var. Heceleri: yu - mur - ta.', { kind: 'image', img: 'egg' }],
    ['birles', 'Heceleri birleştir. Hangi sözcük olur?', ['örtü', 'ütü', 'ördek'], 'Önce “ör”, sonra “tü” okuruz: örtü.', { kind: 'sequence', items: ['ör', 'tü'] }],
    ['eksik', 'Eksik harf hangisidir?', ['Y', 'Z', 'D'], 'Resimde yatak var. Yatak “y” harfiyle başlar.', { kind: 'word', img: 'bed', word: 'yatak', hide: [0] }],
    ['sozcuk', 'Resmin adı hangisidir?', ['saat', 'sanat', 'sayı'], 'Resimde saat var. Harfleri sırayla okuruz: s, a, a, t.', { kind: 'image', img: 'clock' }],
    ['cumle', 'Resme uyan cümle hangisidir?', ['Kedi yatakta.', 'Kedi masada.', 'Ördek yatakta.'], 'Resimde bir kedi var. Kedi yatağın üstünde duruyor.', { kind: 'position', subject: 'cat', ref: 'bed', rel: 'ustunde' }],
  ],
  [
    ['ses', 'Hangisinin adında “ü” sesi vardır?', [{ label: 'Otobüs', img: 'bus' }, { label: 'Okul', img: 'school' }, { label: 'Muz', img: 'banana' }], 'Otobüs derken son hecede “ü” sesini duyarız. Okul ve muzda “u” vardır.'],
    ['yer', 'Hangisinin adında “y” sesi ortadadır?', [{ label: 'Ayı', img: 'bear' }, { label: 'Yumurta', img: 'egg' }, { label: 'Yıldız', img: 'star' }], 'Ayı derken “y” sesi ortadadır. Yumurta ve yıldızda “y” baştadır.'],
    ['harf', 'Hangisi aynı harfin büyüğü ve küçüğüdür?', ['Ö ö', 'O ö', 'Ü u'], '“Ö” ile “ö” ikisi de noktalıdır ve aynı harftir.'],
    ['harf', 'Hangi sözcükte iki tane “s” harfi vardır?', ['süslü', 'sulu', 'sözlü'], 'Süslü: s, ü, s, l, ü. İki tane “s” vardır. Öbürlerinde bir tane vardır.'],
    ['hece', 'Harfleri birleştir. Hangi hece olur?', ['sö', 'so', 'sü'], '“s” ile “ö” yan yana gelince “sö” okunur.', { kind: 'sequence', items: ['s', 'ö'] }],
    ['birles', 'Heceler karışmış. Hangi sözcük olur?', ['domates', 'dondurma', 'madalya'], 'Heceleri sıraya koyarız: do - ma - tes. Domates olur.', { kind: 'sequence', items: ['tes', 'do', 'ma'] }],
    ['eksik', 'Eksik harf hangisidir?', ['Ü', 'U', 'Ö'], 'Resimde kaktüs var. Son hecesi “tüs” olduğu için Ü gelir.', { kind: 'word', img: 'cactus', word: 'kaktüs', hide: [4] }],
    ['sozcuk', 'Resmin adı hangisidir?', ['kamyon', 'kanyon', 'koyun'], 'Resimde kamyon var. İlk hecesi “kam”dır, “m” ile biter.', { kind: 'image', img: 'truck' }],
    ['cumle', 'Eda suda ne saydı?', [{ label: 'Ördek', img: 'duck' }, { label: 'Balık', img: 'fish' }, { label: 'Kurbağa', img: 'frog' }], 'Metinde Eda’nın suda altı ördek saydığı yazıyor.', SANDAL],
    ['cumle', 'Elma ne renktir?', ['sarı', 'kırmızı', 'mor'], 'Dedesi Eda’ya sarı elma uzattı. Kırmızı olan sandaldır.', SANDAL],
  ],
  [
    ['ses', 'Üçünün de adı hangi sesle başlar?', ['s', 'z', 'y'], 'Salyangoz, sincap, saat. Üçü de “s” sesiyle başlar.', { kind: 'images', imgs: ['snail', 'squirrel', 'clock'] }],
    ['yer', 'Hangisinin adında “ö” sesi başta değildir?', [{ label: 'Traktör', img: 'tractor' }, { label: 'Ördek', img: 'duck' }, { label: 'Örümcek', img: 'spider' }], 'Traktörde “ö” sesi son hecededir. Ördek ve örümcek “ö” ile başlar.'],
    ['harf', 'Bu sözcüğün küçük harflerle yazılışı hangisidir?', ['yüzük', 'yüzlük', 'yazık'], 'Harfleri tek tek eşleriz: Y-y, Ü-ü, Z-z, Ü-ü, K-k.', { kind: 'sequence', items: ['YÜZÜK'] }],
    ['hece', 'Hangi hece iki resmin de adında vardır?', ['di', 'ke', 'no'], 'Ke - di ve di - no - zor. İkisinde de “di” hecesi vardır.', { kind: 'images', imgs: ['cat', 'dino'] }],
    ['birles', 'Soru işaretinin yerine hangi hece gelir?', ['dur', 'dır', 'dör'], 'Don - dur - ma. Ortaya “dur” gelince dondurma olur.', { kind: 'sequence', items: ['don', '?', 'ma'] }],
    ['eksik', 'Hangi harf iki sözcüğü de tamamlar?', ['s', 'y', 'd'], '“s” gelince su ve masa olur. “y” yalnız ikincisini tamamlar.', { kind: 'sequence', items: ['?u', 'ma?a'] }],
    ['sozcuk', 'Resmin adı hangisidir?', ['maymun', 'memnun', 'madem'], 'Resimde maymun var. Heceleri: may - mun.', { kind: 'image', img: 'monkey' }],
    ['cumle', '“Suda yüzer. Kanatlıdır.”\nHangisi anlatılıyor?', [{ label: 'Ördek', img: 'duck' }, { label: 'Yunus', img: 'dolphin' }, { label: 'Arı', img: 'bee' }], 'Ördek hem yüzer hem kanatlıdır. Yunusun kanadı yoktur, arı yüzmez.'],
    ['cumle', 'Suna en önce ne yaptı?', ['uyandı', 'atkı taktı', 'karda oynadı'], 'Önce uyandı, sonra atkısını taktı, en son karda oynadı.', KAR],
    ['cumle', 'Yollar neyle doluydu?', ['karla', 'suyla', 'kumla'], 'Metinde “Yollar karla doluydu.” yazıyor. Suna da karda oynadı.', KAR],
  ],
  [
    ['ses', 'Resmin adında hangi ses iki kez vardır?', ['ü', 'z', 'm'], 'Resimde üzüm var. Üzüm derken “ü” sesini hem başta hem ortada duyarız.', { kind: 'image', img: 'grapes' }],
    ['ses', 'Hangisinin adında “d” sesi vardır?', [{ label: 'Radyo', img: 'radio' }, { label: 'Robot', img: 'robot' }, { label: 'Traktör', img: 'tractor' }], 'Radyo derken ortada “d” sesini duyarız. Robot ve traktör adlarında “t” vardır.'],
    ['yer', 'Hangisinin adında “z” sesi ortadadır?', [{ label: 'Üzüm', img: 'grapes' }, { label: 'Zebra', img: 'zebra' }, { label: 'Yıldız', img: 'star' }], 'Üzüm derken “z” ortadadır. Zebra “z” ile başlar, yıldız “z” ile biter.'],
    ['harf', 'Hangi sözcükte hem “ü” hem “z” vardır?', ['düz', 'dün', 'saz'], '“düz” sözcüğünde “ü” ile “z” yan yanadır. “dün” sözcüğünde “z”, “saz” sözcüğünde “ü” yoktur.'],
    ['hece', 'Resmin adının son hecesi hangisidir?', ['dek', 'tek', 'dik'], 'Resimde ördek var. Hecelerine ayıralım: ör - dek.', { kind: 'image', img: 'duck' }],
    ['birles', 'Heceleri birleştir. Hangi sözcük olur?', ['sandalye', 'sandal', 'salata'], 'Heceleri sırayla okuruz: san - dal - ye. “ye” olmasa “sandal” olurdu.', { kind: 'sequence', items: ['san', 'dal', 'ye'] }],
    ['eksik', 'Eksik harf hangisidir?', ['Y', 'Z', 'D'], 'Resimde maymun var: may - mun. İlk hece “y” ile biter.', { kind: 'word', img: 'monkey', word: 'maymun', hide: [2] }],
    ['sozcuk', 'Resmin adı hangisidir?', ['yunus', 'yumak', 'yanak'], 'Resimde yunus var. Hecelerini okuyalım: yu - nus.', { kind: 'image', img: 'dolphin' }],
    ['cumle', '“Selim dün deniz kenarında yürüdü.”\nSelim nerede yürüdü?', ['deniz kenarında', 'orman yolunda', 'okul yolunda'], 'Cümlede “deniz kenarında” yazıyor. Bu söz yeri bildirir.'],
    ['cumle', '“Suna yoruldu, erkenden …”\nBoş yere hangisi gelir?', ['uyudu', 'yazdı', 'sordu'], 'Yorulan kişi dinlenmek ister. Suna erkenden uyumuş.'],
  ],
  [
    ['ses', 'Hangisinin adı “s” sesiyle başlamaz?', [{ label: 'Zürafa', img: 'giraffe' }, { label: 'Sincap', img: 'squirrel' }, { label: 'Salyangoz', img: 'snail' }], 'Zürafa “z” sesiyle başlar. Sincap ve salyangoz “s” ile başlar.'],
    ['yer', 'Üçünün de adı hangi sesle biter?', ['s', 'z', 'y'], 'Otobüs, makas, yunus. Üçü de “s” sesiyle biter.', { kind: 'images', imgs: ['bus', 'scissors', 'dolphin'] }],
    ['harf', 'Hangisi aynı harfin büyüğü ve küçüğü değildir?', ['O ö', 'Ü ü', 'D d'], 'Büyük “O” noktasızdır, küçüğü “o” olur. “ö” harfinin büyüğü “Ö” harfidir.'],
    ['hece', '“yıldız” sözcüğünün ikinci hecesi hangisidir?', ['dız', 'yıl', 'zıl'], '“yıldız” sözcüğünü ayıralım: yıl - dız. İkinci hece “dız” olur.'],
    ['hece', 'Resmin adı kaç hecelidir?', ['3', '2', '4'], 'Resimde domates var: do - ma - tes. Üç hecesi vardır.', { kind: 'image', img: 'tomato' }],
    ['birles', 'İki sözcüğe de aynı hece gelir. Hangisidir?', ['man', 'sız', 'dun'], '“man” gelince “orman” ve “duman” sözcükleri olur.', { kind: 'sequence', items: ['or?', 'du?'] }],
    ['eksik', 'Eksik harfler sırayla hangisidir?', ['Y, Z', 'Z, Y', 'Y, S'], 'Resimde yıldız var. Yıldız “y” ile başlar, “z” ile biter.', { kind: 'word', img: 'star', word: 'yıldız', hide: [0, 5] }],
    ['sozcuk', '“Uzundur. Sarıdır. Maymun onu soyar.”\nHangisi anlatılıyor?', [{ label: 'Muz', img: 'banana' }, { label: 'Limon', img: 'lemon' }, { label: 'Üzüm', img: 'grapes' }], 'Uzun, sarı ve soyularak yenen meyve muzdur. Limon da sarıdır ama uzun değildir.'],
    ['cumle', 'Naz’ın ilk kulesini ne yıktı?', ['deniz', 'ördek', 'kedi'], 'Metinde “Deniz kuleyi yıktı.” yazıyor.', KULE],
    ['cumle', 'Yeni kule neden yıkılmadı?', ['Denizden uzaktaydı.', 'Kumdan kurulmadı.', 'Naz onu yıktı.'], 'Naz yeni kuleyi denizden uzakta kurdu. Su oraya ulaşamadı.', KULE],
  ],
]
