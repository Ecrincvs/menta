/** 1. sınıf Türkçe · ilk okuma yazma, 4. harf grubu: ç b g c ş. Özgün sorular; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  ses: { ad: 'ç, b, g, c, ş seslerini tanıma', meb: ['T.D.1.2.a'], etk: 'b-dinle' },
  yer: { ad: 'Sesin sözcükteki yeri', meb: ['T.D.1.2.a'], etk: 'ş-nerede' },
  harf: { ad: 'Büyük ve küçük harfleri tanıma', meb: ['T.O.1.1.a'], etk: 'c-avi' },
  hece: { ad: 'Hece okuma', meb: ['T.O.1.1.a'], etk: 'g-hece' },
  birlestir: { ad: 'Heceleri birleştirme', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'ç-tren' },
  sozcuk: { ad: 'Sözcük okuma', meb: ['T.O.1.1.a'], etk: 'g-resim' },
  kayip: { ad: 'Eksik harfi bulma', meb: ['T.O.1.1.a', 'T.Y.1.3.b'], etk: 'ç-kayip' },
  okuma: { ad: 'Cümle ve kısa metin okuma', meb: ['T.O.1.1.a'], etk: 'ş-okuma' },
}

const GECE: Metin = { metin: { title: 'Gece', text: 'Gece oldu. Ay çıktı. Burcu ile dedesi balkona oturdu. Karşıdaki dalda bir baykuş gördüler.' } }
const GOL: Metin = { metin: { title: 'Göl', text: 'Umut kaskını taktı, bisiklete bindi. Yolda Ceren ile karşılaştı. Birlikte göl kenarına gittiler. Orada ördekleri izlediler.' } }
const BALON: Metin = { metin: { title: 'Balon', text: 'Bora sarı bir balon aldı. Balonu sıkı tutmadı. Balon uçtu, bir dala takıldı. Bora çok üzüldü. Gökçe kendi mor balonunu ona uzattı. Bora gülümsedi.' } }

const BILMECE: Metin = { metin: { title: 'Bilmece', text: 'Çetin bir bilmece sordu: “Geceleri çıkar, bize ışık saçar.” Abisi düşündü ama bilemedi. Gökçe camı açtı, gökyüzüne baktı. “Buldum, bu ay.” dedi.' } }
const BONCUK: Metin = { metin: { title: 'Boncuk', text: 'Selin yerde bir boncuk buldu. Masaları dolaştı, “Bu kimin?” diye sordu. Gonca’nın kolyesinde bir boncuk eksikti. Boncuk oraya uydu. Gonca Selin’e teşekkür etti.' } }

export const TESTLER: Satir[][] = [
  [
    ['ses', 'Hangisinin adı “b” sesiyle başlar?', [{ label: 'Balon', img: 'balloon' }, { label: 'Gemi', img: 'ship' }, { label: 'Kedi', img: 'cat' }], '“Balon” derken ilk duyduğumuz ses “b” sesidir.'],
    ['ses', 'Hangisinin adında “ş” sesi vardır?', [{ label: 'Güneş', img: 'sun' }, { label: 'Saat', img: 'clock' }, { label: 'Muz', img: 'banana' }], '“Güneş” sözcüğünün sonunda “ş” sesi duyulur. Saat ve muz sözcüklerinde “ş” yoktur.'],
    ['yer', 'Hangisinin adı “ç” sesiyle başlar?', [{ label: 'Çilek', img: 'strawberry' }, { label: 'Uçak', img: 'airplane' }, { label: 'Elma', img: 'apple' }], '“Çilek” sözcüğü “ç” ile başlar. “Uçak” sözcüğünde “ç” ortadadır.'],
    ['harf', '“g” harfinin büyüğü hangisidir?', ['G', 'C', 'K'], 'Küçük “g” harfinin büyüğü “G” harfidir. Büyük “C” ise “c” harfinin büyüğüdür.'],
    ['harf', 'Hangi sözcükte “c” harfi vardır?', ['ocak', 'uçak', 'sokak'], '“Ocak” sözcüğünde “c” vardır. “Uçak” sözcüğündeki harfin altında işaret vardır, o “ç” harfidir.'],
    ['hece', 'Resme bak. Adı hangi heceyle başlar?', ['ba', 'da', 'bo'], 'Resimde balık var: ba-lık. İlk hece “ba” olur.', { kind: 'image', img: 'fish' }],
    ['birlestir', '“çi” ve “lek” hecelerini birleştir. Hangi sözcük olur?', ['çilek', 'çiçek', 'melek'], 'Önce “çi”, sonra “lek” okuruz: çilek.'],
    ['sozcuk', 'Resmin adı hangisidir?', ['gözlük', 'günlük', 'gömlek'], 'Resimde gözlük var. Sözcüğü hece hece okuruz: göz-lük.', { kind: 'image', img: 'glasses' }],
    ['kayip', 'Resmin adında eksik harf hangisidir?', ['ş', 's', 'ç'], 'Resimde şeker var. “Şeker” sözcüğü “ş” harfiyle başlar.', { kind: 'word', img: 'candy', word: 'şeker', hide: [0] }],
    ['okuma', 'Resme uyan cümle hangisidir?', ['Bu bir kuş.', 'Bu bir kuzu.', 'Bu bir taş.'], 'Resimde kuş var. “Bu bir kuş.” cümlesi resme uyar.', { kind: 'image', img: 'bird' }],
  ],
  [
    ['ses', 'Hangisinin adında “g” sesi vardır?', [{ label: 'Gitar', img: 'guitar' }, { label: 'Kelebek', img: 'butterfly' }, { label: 'İnek', img: 'cow' }], '“Gitar” sözcüğü “g” sesiyle başlar. Kelebek ve inek sözcüklerinde “k” sesi vardır.'],
    ['yer', 'Hangisinin adı “ş” sesiyle biter?', [{ label: 'Diş', img: 'tooth' }, { label: 'Şemsiye', img: 'umbrella' }, { label: 'Otobüs', img: 'bus' }], '“Diş” sözcüğü “ş” ile biter. “Şemsiye” “ş” ile başlar, “otobüs” ise “s” ile biter.'],
    ['harf', '“Ç” harfinin küçüğü hangisidir?', ['ç', 'c', 'ş'], 'Büyük “Ç” harfinin küçüğü “ç” harfidir. İkisinin de altında işaret vardır.'],
    ['hece', 'Hangi hece resmin adında vardır?', ['bun', 'dun', 'bon'], 'Resimde sabun var: sa-bun. İkinci hece “bun” olur.', { kind: 'image', img: 'soap' }],
    ['hece', '“g” ve “e” harflerini birleştir. Hangi hece olur?', ['ge', 'ke', 'ga'], 'Önce “g”, sonra “e” okuruz: ge.'],
    ['birlestir', '“ba” ve “ca” hecelerini birleştir. Hangi sözcük olur?', ['baca', 'baba', 'koca'], 'Önce “ba”, sonra “ca” okuruz: baca.'],
    ['sozcuk', 'Resmin adı hangisidir?', ['uçak', 'ocak', 'uzak'], 'Resimde uçak var. Sözcüğü hece hece okuruz: u-çak.', { kind: 'image', img: 'airplane' }],
    ['kayip', 'Resmin adında eksik harf hangisidir?', ['b', 'd', 'g'], 'Resimde bulut var. “Bulut” sözcüğü “b” harfiyle başlar.', { kind: 'word', img: 'cloud', word: 'bulut', hide: [0] }],
    ['okuma', '“Can yeni bir şemsiye aldı.”\nCan ne aldı?', [{ label: 'Şemsiye', img: 'umbrella' }, { label: 'Çanta', img: 'backpack' }, { label: 'Gözlük', img: 'glasses' }], 'Cümlede Can’ın şemsiye aldığı yazar. Şemsiye resmini seçeriz.'],
    ['okuma', 'Burcu ile dedesi ne gördü?', ['baykuş', 'bulut', 'uçak'], 'Metnin son cümlesinde dalda bir baykuş gördükleri yazar.', GECE],
  ],
  [
    ['ses', 'Hangisinin adında “c” sesi vardır?', [{ label: 'Karınca', img: 'ant' }, { label: 'Uçak', img: 'airplane' }, { label: 'Çanta', img: 'backpack' }], '“Karınca” sözcüğünde “c” sesi duyulur. Uçak ve çanta sözcüklerinde “ç” sesi vardır.'],
    ['yer', '“ş” harfi “kaşık” sözcüğünün neresindedir?', ['ortasında', 'başında', 'sonunda'], 'Kaşık: k, a, ş, ı, k. “ş” harfinden önce de sonra da iki harf vardır.'],
    ['harf', 'Hangisinde aynı harfin büyüğü ile küçüğü vardır?', ['Ş ş', 'C ç', 'B d'], '“Ş” harfinin küçüğü “ş” harfidir. “C” harfinin küçüğü “c”, “B” harfinin küçüğü “b” olur.'],
    ['hece', 'Resmin adının son hecesi hangisidir?', ['cek', 'çek', 'rüm'], 'Resimde örümcek var: ö-rüm-cek. Son hece “cek” olur.', { kind: 'image', img: 'spider' }],
    ['birlestir', 'Heceler karışmış: “neş”, “gü”\nSıraya koyarsan hangi sözcük olur?', ['güneş', 'güreş', 'geniş'], 'Önce “gü”, sonra “neş” gelir: güneş.'],
    ['sozcuk', 'Resmin adı hangisidir?', ['salyangoz', 'salıncak', 'sarımsak'], 'Resimde salyangoz var. Hece hece okuruz: sal-yan-goz.', { kind: 'image', img: 'snail' }],
    ['kayip', 'Resmin adında eksik harf hangisidir?', ['g', 'k', 'd'], 'Resimde gitar var. “Gitar” sözcüğü “g” harfiyle başlar.', { kind: 'word', img: 'guitar', word: 'gitar', hide: [0] }],
    ['okuma', 'Resme uyan cümle hangisidir?', ['Kuş arabanın üstünde.', 'Kuş arabanın altında.', 'Kuş arabanın yanında.'], 'Kuş arabanın üst tarafında duruyor. Bu yüzden “üstünde” deriz.', { kind: 'position', subject: 'bird', ref: 'car', rel: 'ustunde' }],
    ['okuma', '“Başak acıktı, bir simit …”\nCümle hangi sözcükle tamamlanır?', ['yedi', 'içti', 'okudu'], 'Simit yenir. Cümle şöyle olur: Başak acıktı, bir simit yedi.'],
    ['okuma', 'Umut ile Ceren birlikte nereye gitti?', ['göl kenarına', 'deniz kenarına', 'oyun alanına'], 'Metinde birlikte göl kenarına gittikleri yazar.', GOL],
  ],
  [
    ['ses', 'Hangisinin adında “b” sesi yoktur?', [{ label: 'Ördek', img: 'duck' }, { label: 'Robot', img: 'robot' }, { label: 'Kelebek', img: 'butterfly' }], '“Ördek” sözcüğünde “d” vardır, “b” yoktur. Robot ve kelebek sözcüklerinin içinde “b” duyulur.'],
    ['yer', 'Hangisinin adı “b” ile başlar, “k” ile biter?', [{ label: 'Balık', img: 'fish' }, { label: 'Balon', img: 'balloon' }, { label: 'Kelebek', img: 'butterfly' }], '“Balık” “b” ile başlar, “k” ile biter. “Balon” “n” ile biter, “kelebek” ise “k” ile başlar.'],
    ['harf', '“çiçekçi” sözcüğünde kaç tane “ç” harfi vardır?', ['3', '2', '4'], 'Harfleri tek tek sayarız: ç, i, ç, e, k, ç, i. Üç tane “ç” vardır.'],
    ['hece', 'Hangi hece resmin adında yoktur?', ['sem', 'si', 'ye'], 'Resimde şemsiye var: şem-si-ye. İlk hece “sem” değil, “şem” olur.', { kind: 'image', img: 'umbrella' }],
    ['birlestir', 'Heceler karışmış: “cak”, “sa”, “lın”\nSıraya koyarsan hangi sözcük olur?', ['salıncak', 'sarmaşık', 'oyuncak'], 'Heceleri sıraya koyarız: sa-lın-cak. Sözcük “salıncak” olur.'],
    ['kayip', 'İki boş kutuya da aynı harf gelir.\nBu harf hangisidir?', ['ç', 'c', 'ş'], 'Resimde çiçek var. “Çiçek” sözcüğünde iki tane “ç” vardır.', { kind: 'word', img: 'flower', word: 'çiçek', hide: [0, 2] }],
    ['sozcuk', '“Bizi ısıtır, ışık saçar. Gece görünmez.”\nBu hangisidir?', [{ label: 'Güneş', img: 'sun' }, { label: 'Ay', img: 'moon' }, { label: 'Yıldız', img: 'star' }], 'Bizi ısıtan ve gece görünmeyen güneştir. Ay ile yıldızları gece görürüz.'],
    ['okuma', '“Şule çorbasını içti, sonra masayı sildi.”\nŞule önce ne yaptı?', ['çorba içti', 'masayı sildi', 'süt içti'], '“Sonra” sözcüğü masayı silmenin ikinci iş olduğunu gösterir. Şule önce çorba içti.'],
    ['okuma', 'Bora’nın balonu neden uçtu?', ['Bora onu sıkı tutmadı.', 'Gökçe onu dala attı.', 'Bora onu Gökçe’ye uzattı.'], 'Metinde Bora’nın balonu sıkı tutmadığı, sonra da balonun uçtuğu yazar.', BALON],
    ['okuma', 'Bora sonunda neden gülümsedi?', ['Gökçe ona balon uzattı.', 'Sarı balon daldan indi.', 'Dalda bir kuş gördü.'], 'Gökçe kendi mor balonunu Bora’ya uzattı. Bora buna sevindi ve gülümsedi.', BALON],
  ],
  [
    ['ses', 'Resme bak. Adı hangi sesle başlar?', ['g', 'c', 'k'], 'Resimde gemi var. Gemi derken ilk “g” sesini duyarız.', { kind: 'image', img: 'ship' }],
    ['yer', 'Hangisinin adı “ç” sesiyle biter?', [{ label: 'Ağaç', img: 'tree' }, { label: 'Çiçek', img: 'flower' }, { label: 'Uçak', img: 'airplane' }], 'Ağaç derken en son “ç” sesi çıkar. Çiçek ve uçak “k” ile biter.'],
    ['harf', 'Hangi sözcükte “ş” harfi vardır?', ['beş', 'ses', 'saç'], '“beş” sözcüğünün son harfi “ş” harfidir. Bu harfin altında bir işaret vardır.'],
    ['hece', 'Resmin adı hangi heceyle başlar?', ['bi', 'di', 'be'], 'Resimde bisiklet var: bi - sik - let. İlk hece “bi” olur.', { kind: 'image', img: 'bicycle' }],
    ['birlestir', '“bil” ve “ye” hecelerini birleştir. Hangi sözcük olur?', ['bilye', 'bilgi', 'bölge'], 'Önce “bil”, sonra “ye” okuruz: bilye.'],
    ['sozcuk', 'Resmin adı hangisidir?', ['bebek', 'böcek', 'börek'], 'Resimde bebek var. Hece hece okuruz: be - bek.', { kind: 'image', img: 'baby' }],
    ['kayip', 'Resmin adında son harf hangisidir?', ['Ş', 'S', 'Ç'], 'Resimde güneş var. Güneş derken son ses “ş” sesidir.', { kind: 'word', img: 'sun', word: 'güneş', hide: [4] }],
    ['okuma', '“Dedem okumak için gözlük …”\nCümleyi hangi sözcük tamamlar?', ['taktı', 'içti', 'biçti'], 'Gözlük göze takılır. Cümle “Dedem okumak için gözlük taktı.” olur.'],
    ['okuma', 'Bilmeceyi kim sordu?', ['Çetin', 'Gökçe', 'abisi'], 'Metnin ilk cümlesinde bilmeceyi Çetin’in sorduğu yazıyor.', BILMECE],
    ['okuma', 'Gökçe cevabı bulmak için nereye baktı?', ['gökyüzüne', 'denize', 'sokaklara'], 'Gökçe camı açtı ve gökyüzüne baktı. Orada ayı gördü.', BILMECE],
  ],
  [
    ['ses', 'Üçünün de adı hangi sesle başlar?', ['b', 'd', 'g'], 'Bulut, balık, bisiklet. Üçü de “b” sesiyle başlar.', { kind: 'images', imgs: ['cloud', 'fish', 'bicycle'] }],
    ['yer', 'Hangi ad “c” ile başlar, “z” ile biter?', ['Cengiz', 'Cansu', 'Deniz'], '“Cengiz” adının ilk harfi “C”, son harfi “z” olur. “Deniz” de “z” ile biter ama “D” ile başlar.'],
    ['harf', 'Hangi sözcükte hem “ç” hem “c” vardır?', ['çocuk', 'çorba', 'gece'], '“çocuk” sözcüğü “ç” ile başlar, ortasında “c” vardır.'],
    ['hece', 'Hangi sözcük dört hecelidir?', ['bisikletçi', 'gözlükçü', 'çiçekçi'], 'Hecelerine ayıralım: bi - sik - let - çi. Öbür sözcükler üçer hecelidir.'],
    ['birlestir', 'İki sözcüğe de aynı hece gelir. Hangisidir?', ['cek', 'çek', 'cak'], '“cek” gelince “böcek” ve “örümcek” sözcükleri olur.', { kind: 'sequence', items: ['bö?', 'örüm?'] }],
    ['sozcuk', '“Kanatları renklidir. Çiçeklere konar.”\nHangisi anlatılıyor?', [{ label: 'Kelebek', img: 'butterfly' }, { label: 'Tırtıl', img: 'bug' }, { label: 'Balık', img: 'fish' }], 'Renkli kanatlarıyla çiçeklere konan kelebektir. Tırtılın ve balığın kanadı yoktur.'],
    ['kayip', 'İki sözcüğe de aynı harf gelir. Hangisidir?', ['b', 'g', 'c'], '“b” gelince “beş” ve “tabak” sözcükleri olur.', { kind: 'sequence', items: ['?eş', 'ta?ak'] }],
    ['okuma', 'Sözcükleri sıraya koy. Hangi cümle olur?', ['Barış sıcak çorba içti.', 'Çorba sıcak Barış içti.', 'Barış içti çorba sıcak.'], 'Önce kişiyi, sonra ne içtiğini, en son yaptığı işi söyleriz.', { kind: 'sequence', items: ['çorba', 'Barış', 'içti', 'sıcak'] }],
    ['okuma', 'Selin masaları dolaşırken ne yaptı?', ['Boncuk kimin diye sordu.', 'Masaları tek tek sildi.', 'Kendi kolyesini aradı.'], 'Selin, boncuğun sahibini bulmak için “Bu kimin?” diye sordu.', BONCUK],
    ['okuma', 'Boncuk kimin kolyesindendir?', ['Gonca’nın', 'Selin’in', 'Burcu’nun'], 'Gonca’nın kolyesinde bir boncuk eksikti. Bulunan boncuk oraya uydu.', BONCUK],
  ],
]
