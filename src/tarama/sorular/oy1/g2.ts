/** 1. sınıf Türkçe · İlk okuma yazma, 2. harf grubu (o k u r ı m). Özgün sorular; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  ses: { ad: 'o, k, u, r, ı, m seslerini tanıma', meb: ['T.D.1.2.a'], etk: 'k-nerede' },
  harf: { ad: 'Büyük ve küçük harfler', meb: ['T.O.1.1.a'], etk: 'ı-avi' },
  hece: { ad: 'Heceleri okuma', meb: ['T.O.1.1.a'], etk: 'u-hece' },
  sozcuk: { ad: 'Sözcüğü okuyup resmini bulma', meb: ['T.O.1.1.a'], etk: 'm-resim' },
  kur: { ad: 'Heceleri birleştirme ve eksik harf', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'm-tren' },
  cumle: { ad: 'Cümle okuma ve kurma', meb: ['T.Y.1.3.b'], etk: 'm-cumle' },
  metin: { ad: 'Kısa metni anlama', meb: ['T.O.1.1.a'], etk: 'm-okuma' },
}

export const TESTLER: Satir[][] = [
  [
    ['ses', 'Hangisinin adı “r” sesiyle başlar?', [{ label: 'Roket', img: 'rocket' }, { label: 'Limon', img: 'lemon' }, { label: 'Kedi', img: 'cat' }], 'Roket “r” sesiyle başlar. Limon “l”, kedi “k” sesiyle başlar.'],
    ['ses', 'Resme bak. Adı hangi sesle başlar?', ['m', 'n', 'r'], 'Bu bir mantar. Mantar derken ilk “m” sesini duyarız.', { kind: 'image', img: 'mushroom' }],
    ['harf', '“k” harfinin büyüğü hangisidir?', ['K', 'R', 'T'], '“k” harfinin büyüğü “K” harfidir. “R” harfinin küçüğü “r”, “T” harfinin küçüğü “t” olur.'],
    ['hece', 'Harfleri birleştir. Hangi hece olur?', ['ır', 'rı', 'ir'], 'Önce “ı”, sonra “r” okunur: “ır”. Noktasız “ı” ile “i” farklı harflerdir.', { kind: 'sequence', items: ['ı', 'r'] }],
    ['hece', 'Hangi hece resmin adında vardır?', ['ki', 'ik', 'ku'], 'Bu bir kilit. Hecelerine ayıralım: ki - lit.', { kind: 'image', img: 'lock' }],
    ['sozcuk', 'Resmin adı hangisidir?', ['arı', 'ara', 'anı'], 'Resimde arı var. Sözcük “a”, “r”, “ı” harfleriyle yazılır.', { kind: 'image', img: 'bee' }],
    ['kur', 'Eksik harf hangisidir?', ['o', 'u', 'a'], 'Resimde okul var. Okul sözcüğü “o” harfiyle başlar.', { kind: 'word', word: 'okul', hide: [0], img: 'school' }],
    ['kur', 'Heceleri birleştir. Hangi sözcük olur?', ['kalem', 'kale', 'elma'], '“ka” ile “lem” yan yana gelince “kalem” olur.', { kind: 'sequence', items: ['ka', 'lem'] }],
    ['cumle', 'Resme uyan cümle hangisidir?', ['İki armut al.', 'Altı armut al.', 'İki limon al.'], 'Resimde armut var. Sayalım: bir, iki. İki armut var.', { kind: 'objects', img: 'pear', count: 2 }],
    ['metin', 'Metni oku. Meltem ne alır?', ['ekmek', 'armut', 'limon'], 'İkinci cümlede “Meltem ekmek alır.” yazıyor. Armut alan Onur’dur.', { metin: { title: 'Market', text: 'Onur marketten armut alır. Meltem ekmek alır.' } }],
  ],
  [
    ['ses', 'Hangisinin adında “ı” sesi vardır?', [{ label: 'Balık', img: 'fish' }, { label: 'Kedi', img: 'cat' }, { label: 'Gemi', img: 'ship' }], 'Balık derken “ı” sesini duyarız. Kedi ve gemi sözcüklerinde “i” sesi vardır.'],
    ['ses', 'Hangisinin adı “o” sesiyle başlar?', [{ label: 'Otobüs', img: 'bus' }, { label: 'Uçak', img: 'airplane' }, { label: 'Ayı', img: 'bear' }], 'Otobüs “o” sesiyle başlar. Uçak “u”, ayı “a” sesiyle başlar.'],
    ['harf', '“M” harfinin küçüğü hangisidir?', ['m', 'n', 'r'], 'Büyük “M” harfinin küçüğü “m” harfidir. “m” iki tepeli, “n” tek tepelidir.'],
    ['hece', 'Hangi hece resmin adında vardır?', ['mut', 'tum', 'mat'], 'Bu bir armut. Hecelerine ayıralım: ar - mut.', { kind: 'image', img: 'pear' }],
    ['sozcuk', 'Resmin adı hangisidir?', ['mum', 'kum', 'mor'], 'Resimde mum var. Mum “m” ile başlar, “m” ile biter.', { kind: 'image', img: 'candle' }],
    ['sozcuk', '“kutu” sözcüğünün resmi hangisidir?', [{ label: 'Kutu', img: 'package' }, { label: 'Kulak', img: 'ear' }, { label: 'Kilit', img: 'lock' }], 'Heceleri okuyalım: ku - tu. Kutunun resmini seçeriz.'],
    ['kur', 'Eksik harf hangisidir?', ['k', 't', 'r'], 'Resimde tilki var: til - ki. İkinci hece “k” harfiyle başlar.', { kind: 'word', word: 'tilki', hide: [3], img: 'fox' }],
    ['kur', 'Heceleri birleştir. Hangi sözcük olur?', ['limon', 'liman', 'lokum'], '“li” ile “mon” yan yana gelince “limon” olur.', { kind: 'sequence', items: ['li', 'mon'] }],
    ['cumle', 'Resme bak. “Emre … alır.”\nCümleyi hangi sözcük tamamlar?', ['ekmek', 'erik', 'etek'], 'Resimde ekmek var. Cümle “Emre ekmek alır.” olur.', { kind: 'image', img: 'bread' }],
    ['metin', 'Metni oku. Atkı ne renktir?', ['mor', 'kara', 'krem'], 'Metinde “Atkı mor.” yazıyor. Atkının rengi mordur.', { metin: { title: 'Atkı', text: 'Mine atkı alır. Atkı mor. Mine atkı takar.' } }],
  ],
  [
    ['ses', 'Hangisinin adı “k” sesiyle biter?', [{ label: 'İnek', img: 'cow' }, { label: 'Kalem', img: 'pencil' }, { label: 'Kuş', img: 'bird' }], 'İnek derken en son “k” sesini duyarız. Kalem ve kuş “k” sesiyle başlar.'],
    ['ses', 'Hangisinin adında “u” sesi yoktur?', [{ label: 'Kilit', img: 'lock' }, { label: 'Kulak', img: 'ear' }, { label: 'Mum', img: 'candle' }], 'Kilit sözcüğünde “u” sesi yok. Kulak ve mum sözcüklerinde “u” sesi vardır.'],
    ['harf', 'Hangisi aynı harfin büyüğü ve küçüğüdür?', ['I ı', 'I i', 'İ ı'], 'Büyüğü noktasızsa küçüğü de noktasızdır: “I ı”. Noktalı olan çift “İ i” olur.'],
    ['hece', 'Harfleri birleştir. Hangi hece olur?', ['kul', 'kol', 'luk'], 'Harfleri sırayla okuruz: “k”, “u”, “l”. Hepsi birlikte “kul” olur.', { kind: 'sequence', items: ['k', 'u', 'l'] }],
    ['hece', 'Resmin adı hangi heceyle biter?', ['lem', 'mel', 'lam'], 'Bu bir kalem. Hecelerine ayıralım: ka - lem. Son hece “lem” hecesidir.', { kind: 'image', img: 'pencil' }],
    ['sozcuk', 'Resmin adı hangisidir?', ['tırtıl', 'tatil', 'tatlı'], 'Resimde tırtıl var. Hecelerini okuyalım: tır - tıl.', { kind: 'image', img: 'bug' }],
    ['kur', 'Heceler karışmış. Hangi sözcük olur?', ['mantar', 'market', 'marul'], 'Önce “man”, sonra “tar” gelir: “mantar”.', { kind: 'sequence', items: ['tar', 'man'] }],
    ['kur', 'Eksik harf hangisidir?', ['u', 'o', 'ı'], 'Resimde kulak var: ku - lak. İlk hecede “u” harfi vardır.', { kind: 'word', word: 'kulak', hide: [1], img: 'ear' }],
    ['cumle', 'Hangi cümlenin sonuna soru işareti konur?', ['Kim limon alır', 'Emre limon alır', 'İki limon al'], '“Kim” sözcüğü soru sorar. Bu yüzden “Kim limon alır?” diye yazarız.'],
    ['metin', 'Metni oku. Meral neyi koklar?', ['nane', 'nar', 'lale'], 'Kokan şey nanedir. Meral “onu”, yani naneyi koklar.', { metin: { title: 'Nane', text: 'Meral nar ile nane alır. Nane tatlı tatlı kokar. Meral onu koklar.' } }],
  ],
  [
    ['ses', 'Resme bak. Hangisi aynı sesle başlar?', [{ label: 'Radyo', img: 'radio' }, { label: 'Kitap', img: 'book' }, { label: 'Limon', img: 'lemon' }], 'Üstteki resim roket. Roket de radyo da “r” sesiyle başlar.', { kind: 'image', img: 'rocket' }],
    ['ses', 'Hangisinin adında “m” sesi ortadadır?', [{ label: 'Elma', img: 'apple' }, { label: 'Mantar', img: 'mushroom' }, { label: 'Kalem', img: 'pencil' }], 'Elma derken “m” ortadadır. Mantar “m” ile başlar, kalem “m” ile biter.'],
    ['harf', '“IRMAK” küçük harflerle nasıl yazılır?', ['ırmak', 'irmak', 'ırnak'], 'Büyük “I” noktasızdır, küçüğü de noktasız “ı” olur. “M” harfinin küçüğü “m” harfidir.'],
    ['hece', 'İki resmin adında da hangi hece vardır?', ['ki', 'til', 'lit'], 'Tilki: til - ki. Kilit: ki - lit. İkisinde de “ki” hecesi vardır.', { kind: 'images', imgs: ['fox', 'lock'] }],
    ['sozcuk', 'Resimlere bak. Hangisinin resmi yoktur?', ['erik', 'lale', 'tren'], 'Resimlerde limon, lale ve tren var. Erik resmi yok.', { kind: 'images', imgs: ['lemon', 'tulip', 'train'] }],
    ['kur', 'Heceler karışmış. Hangi sözcük olur?', ['lokanta', 'makarna', 'limonata'], 'Heceleri sıraya koyalım: lo - kan - ta. Sözcük “lokanta” olur.', { kind: 'sequence', items: ['ta', 'lo', 'kan'] }],
    ['kur', '“kum” sözcüğünde “k” yerine “m” yaz.\nHangi sözcük olur?', ['mum', 'kul', 'mor'], 'İlk harf değişir, “um” aynı kalır. “kum” sözcüğü “mum” olur.'],
    ['cumle', 'Resme bak. Doğru cümle hangisidir?', ['Murat iki elma alır.', 'Rana iki elma alır.', 'Murat altı armut alır.'], 'Murat’ın yanında iki elma var. Armutları alan Rana’dır.', { kind: 'pictograph', rows: [{ label: 'Murat', img: 'apple', count: 2 }, { label: 'Rana', img: 'pear', count: 6 }] }],
    ['cumle', 'Hangisi gerçekte olabilir?', ['İnek ot koklar.', 'Kilit erik koklar.', 'Kutu nota okur.'], 'İnek bir hayvandır, otu koklayabilir. Kilit koklayamaz, kutu okuyamaz.'],
    ['metin', 'Metni oku. En çok eriği kim alır?', ['Rana', 'Onur', 'Murat'], 'Rana altı, Onur iki erik alır. Altı ikiden çoktur. Murat erik almaz.', { metin: { title: 'Erik', text: 'Onur iki erik alır. Rana altı erik alır. Murat limon alır.' } }],
  ],
]
