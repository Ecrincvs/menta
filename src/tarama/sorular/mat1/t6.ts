/** 1. sınıf Matematik · 6. Tema: Şekiller. Özgün sorular; konu ve düzey: docs/meb/matematik-1-4.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  koseli: { ad: 'Köşeli ve köşesiz nesneler', meb: ['MAT.1.3.3'], etk: 'koseli' },
  ad: { ad: 'Şekillerin adları', meb: ['MAT.1.3.5'], etk: 'sekil-ad' },
  kenar: { ad: 'Kenar ve köşe', meb: ['MAT.1.3.5'], etk: 'kenar-kose' },
  nesne: { ad: 'Çevremizdeki şekiller', meb: ['MAT.1.3.4'], etk: 'nesne-sekil' },
  ozellik: { ad: 'Şekillerin özellikleri', meb: ['MAT.1.3.5'], etk: 'ozellik' },
  sinif: { ad: 'Şekilleri gruplara ayırma', meb: ['MAT.1.3.5'], etk: 'siniflandir' },
}

export const TESTLER: Satir[][] = [
  [
    ['koseli', 'Hangisinin köşeleri vardır?', [{ label: 'Kitap', img: 'book' }, { label: 'Top', img: 'ball' }, { label: 'Kurabiye', img: 'cookie' }], 'Kitabın köşelerine parmağımızla dokunabiliriz. Top ve kurabiye yuvarlaktır.'],
    ['koseli', 'Hangisi köşesiz bir nesnedir?', [{ label: 'Tekerlek', img: 'wheel' }, { label: 'Koli', img: 'package' }, { label: 'Çerçeve', img: 'framed' }], 'Tekerlek yuvarlaktır, köşesi yoktur. Kolinin ve çerçevenin köşeleri vardır.'],
    ['ad', 'Bu şeklin adı nedir?', ['Üçgen', 'Kare', 'Çember'], 'Şeklin 3 kenarı, 3 köşesi vardır. Böyle şekle üçgen deriz.', { kind: 'shape', shape: 'ucgen' }],
    ['kenar', 'Karenin kaç köşesi vardır?', ['4', '3', '5'], 'Köşeleri tek tek sayarız: 1, 2, 3, 4.', { kind: 'shape', shape: 'kare' }],
    ['kenar', 'Üçgeni çizerken üç düz çizgi çekeriz.\nBu çizgilerin her birine ne denir?', ['Kenar', 'Köşe', 'Çember'], 'Şeklin çevresindeki düz çizgiler kenardır. Kenarların birleştiği yer köşedir.'],
    ['nesne', 'Saatin kırmızı çerçevesi hangi şekle benzer?', ['Çember', 'Kare', 'Üçgen'], 'Kırmızı çerçeve yuvarlaktır ve köşesi yoktur. Bu yüzden çembere benzer.', { kind: 'image', img: 'clock' }],
    ['nesne', 'Hangisi üçgene benzer?', [{ label: 'Pizza dilimi', img: 'pizza' }, { label: 'Tabak', img: 'plate' }, { label: 'Defter', img: 'notebook' }], 'Pizza diliminin üç köşesi vardır. Tabak yuvarlaktır, defter dört köşelidir.'],
    ['ozellik', '3 kenarı ve 3 köşesi olan şekil hangisidir?', [{ label: 'Mavi şekil', visual: { kind: 'shape', shape: 'ucgen', color: '#3b82f6' } }, { label: 'Yeşil şekil', visual: { kind: 'shape', shape: 'kare', color: '#5bc236' } }, { label: 'Kırmızı şekil', visual: { kind: 'shape', shape: 'dikdortgen', color: '#e8463c' } }], 'Mavi şekil üçgendir; 3 kenarı, 3 köşesi vardır. Ötekilerin dörder kenarı vardır.'],
    ['ozellik', 'Dört kenarının uzunluğu da aynı olan şekil hangisidir?', ['Kare', 'Dikdörtgen', 'Üçgen'], 'Karenin dört kenarı birbirine eşittir. Dikdörtgenin yalnız karşılıklı kenarları eşittir.'],
    ['sinif', 'Bir kutuya yalnız köşeli şekiller konacak.\nHangi şekil bu kutuya __konmaz__?', ['Çember', 'Kare', 'Üçgen'], 'Çemberin köşesi yoktur. Kare ve üçgen köşeli şekillerdir.'],
  ],
  [
    ['ad', 'Resimdeki şeklin adı hangisidir?', ['Dikdörtgen', 'Kare', 'Üçgen'], 'Şeklin iki uzun, iki kısa kenarı ve dört köşesi vardır. Bu bir dikdörtgendir.', { kind: 'shape', shape: 'dikdortgen' }],
    ['ad', 'Çember hangisidir?', [{ label: 'Mor şekil', visual: { kind: 'shape', shape: 'cember', color: '#8b5cf6' } }, { label: 'Turuncu şekil', visual: { kind: 'shape', shape: 'ucgen', color: '#ff9a2e' } }, { label: 'Mavi şekil', visual: { kind: 'shape', shape: 'kare', color: '#3b82f6' } }], 'Mor şekil yuvarlaktır ve içi boştur. Bu şekil çemberdir.'],
    ['koseli', 'Resimde kaç tane köşeli nesne vardır?', ['2', '3', '5'], 'Kitap ve koli köşelidir: 2 tane. Top, tekerlek ve kurabiye köşesizdir.', { kind: 'images', imgs: ['ball', 'book', 'wheel', 'package', 'cookie'] }],
    ['kenar', 'Dikdörtgenin kaç kenarı vardır?', ['4', '2', '3'], 'İki uzun, iki kısa kenarı vardır. Hepsi birlikte 4 kenar eder.'],
    ['kenar', 'Kaan bu şeklin her köşesine bir düğme koyacak.\nKaan’a kaç düğme gerekir?', ['3', '4', '2'], 'Üçgenin 3 köşesi vardır. Her köşeye bir düğme için 3 düğme gerekir.', { kind: 'shape', shape: 'ucgen', color: '#8bc9a3' }],
    ['nesne', 'Hangisi dikdörtgene benzer?', [{ label: 'Telefon', img: 'phone' }, { label: 'Halka çörek', img: 'donut' }, { label: 'Pizza dilimi', img: 'pizza' }], 'Telefonun iki uzun, iki kısa kenarı vardır. Bu yüzden dikdörtgene benzer.'],
    ['nesne', 'Resmin çerçevesi hangi şekle benzer?', ['Kare', 'Üçgen', 'Çember'], 'Çerçevenin dört köşesi ve birbirine eşit dört kenarı vardır.', { kind: 'image', img: 'framed' }],
    ['ozellik', 'Hangi şeklin 3’ten fazla köşesi vardır?', [{ label: 'Mavi şekil', visual: { kind: 'shape', shape: 'kare', color: '#3b82f6' } }, { label: 'Yeşil şekil', visual: { kind: 'shape', shape: 'ucgen', color: '#5bc236' } }, { label: 'Kırmızı şekil', visual: { kind: 'shape', shape: 'cember', color: '#e8463c' } }], 'Mavi şekil karedir, 4 köşesi vardır. Üçgenin 3 köşesi vardır, çemberin köşesi yoktur.'],
    ['sinif', 'Kare ile dikdörtgen aynı gruba kondu.\nBu grubun adı hangisi olabilir?', ['Dört köşeliler', 'Üç köşeliler', 'Köşesizler'], 'Karenin de dikdörtgenin de dört köşesi vardır.'],
    ['sinif', '△ □ △ ○ △\nBu şekillerin kaç tanesi üç kenarlılar grubuna girer?', ['3', '2', '5'], 'Üç kenarlı şekil üçgendir. Sırada 3 tane üçgen vardır.'],
  ],
  [
    ['koseli', 'Asya gözü kapalı bir nesneye dokundu. Hiç köşe bulamadı.\nBu nesne hangisi olabilir?', [{ label: 'Top', img: 'ball' }, { label: 'Kitap', img: 'book' }, { label: 'Koli', img: 'package' }], 'Topun köşesi yoktur. Kitapta ve kolide köşeler ele gelir.'],
    ['ad', '○ △ □\nBu şekillerin adları soldan sağa doğru hangi sıradadır?', ['Çember, üçgen, kare', 'Çember, kare, üçgen', 'Kare, üçgen, çember'], 'En solda çember, ortada üçgen, en sağda kare vardır.'],
    ['kenar', 'Bir kare ile bir çemberin toplam kaç köşesi vardır?', ['4', '5', '8'], 'Karenin 4, çemberin 0 köşesi vardır: 4 + 0 = 4.'],
    ['kenar', 'Karınca, karenin bir köşesinden yola çıktı. 2 kenar boyunca yürüdü.\nBaşladığı köşeye dönmek için kaç kenar daha yürümelidir?', ['2', '1', '3'], 'Karenin 4 kenarı vardır. Karınca 2 kenar yürüdü, geriye 2 kenar kaldı: 4 − 2 = 2.', { kind: 'shape', shape: 'kare', color: '#8bc9a3' }],
    ['nesne', 'Bir ev çiziminde duvar kare, çatı üçgen, kapı dikdörtgendir.\nBu çizimde hangi şekil yoktur?', ['Çember', 'Üçgen', 'Dikdörtgen'], 'Çatı üçgen, kapı dikdörtgendir. Çizimde yuvarlak bir bölüm, yani çember yoktur.'],
    ['nesne', 'Hangisinde iki nesne de çembere benzer?', ['Yüzük ve bilezik', 'Kapı ve defter', 'Yüzük ve kapı'], 'Yüzük de bilezik de yuvarlaktır. Kapı ve defter köşelidir.'],
    ['ozellik', 'Bir karenin üst kenarı 5 ataş uzunluğundadır.\nBu karenin sağ kenarı kaç ataş uzunluğundadır?', ['5', '4', '10'], 'Karenin bütün kenarları eşit uzunluktadır. Üst kenar 5 ataşsa sağ kenar da 5 ataştır.'],
    ['ozellik', 'Bora bu şekle “kare” dedi ama yanıldı.\nBu şekil neden kare değildir?', ['Dört kenarı birbirine eşit değildir.', 'Yalnız üç köşesi vardır.', 'Kenarları düz çizgi değildir.'], 'Şeklin iki kenarı uzun, iki kenarı kısadır. Karenin ise dört kenarı birbirine eşittir.', { kind: 'shape', shape: 'dikdortgen', color: '#ffd166' }],
    ['sinif', 'Zehra üçgenleri bir kutuya, kareleri ve dikdörtgenleri başka kutuya koydu.\nZehra şekilleri neye göre ayırdı?', ['Köşe sayısına', 'Rengine', 'Büyüklüğüne'], 'Üçgen üç köşelidir. Kare ve dikdörtgen dört köşelidir.'],
    ['sinif', 'Tabloda bir şekil yanlış yere yazılmış.\nBu şekil hangisidir?', ['Çember', 'Kare', 'Üçgen'], 'Çemberin köşesi yoktur. Dört köşeliler arasına yazılamaz.', { kind: 'tablo', satirlar: [['Grup', 'Şekiller'], ['Üç köşeliler', 'Üçgen'], ['Dört köşeliler', 'Kare, çember']] }],
  ],
  [
    ['ad', 'Kare bir kâğıdın sol kenarı sağ kenarının üstüne katlandı.\nKatlanmış kâğıt hangi şekildedir?', ['Dikdörtgen', 'Kare', 'Üçgen'], 'Kâğıdın boyu aynı kalır, eni yarıya iner. İki uzun, iki kısa kenarlı dikdörtgen olur.'],
    ['koseli', 'Hangi gruptaki nesnelerin hepsi köşelidir?', ['Kitap, kapı, koli', 'Top, kitap, kapı', 'Yüzük, top, tabak'], 'Kitap, kapı ve kolinin köşeleri vardır. Top, yüzük ve tabak yuvarlaktır.'],
    ['kenar', 'Bulut iki ayrı üçgen çizdi.\nBulut toplam kaç kenar çizmiştir?', ['6', '3', '8'], 'Her üçgenin 3 kenarı vardır: 3 + 3 = 6.'],
    ['kenar', 'Doruk her kenar için bir çubuk kullanıyor. 7 çubuğun hepsiyle iki ayrı şekil yaptı.\nHangilerini yapmıştır?', ['Bir üçgen, bir kare', 'İki üçgen', 'İki kare'], 'Üçgen için 3, kare için 4 çubuk gerekir: 3 + 4 = 7.'],
    ['nesne', 'Nisa robot resmine 6 çember, 2 kare ve 3 üçgen yapıştırdı.\nRobotta kaç tane köşeli şekil vardır?', ['5', '6', '11'], 'Kareler ve üçgenler köşelidir: 2 + 3 = 5. Çemberler köşesizdir.'],
    ['nesne', 'Yolda iki levha var. Birincinin üç köşesi var, ikincinin hiç köşesi yok.\nLevhalar sırayla hangi şekillere benzer?', ['Üçgen ve çember', 'Çember ve üçgen', 'Kare ve çember'], 'Üç köşeli olan üçgene, köşesiz olan çembere benzer.'],
    ['ozellik', 'Bütün kenarlarım eşittir. Üçgenden 1 fazla köşem vardır.\nBen hangi şekilim?', ['Kare', 'Dikdörtgen', 'Çember'], 'Üçgenin 3 köşesi vardır, 1 fazlası 4’tür. Dört köşeli ve kenarları eşit şekil karedir.'],
    ['ozellik', 'Hangi bilgi yanlıştır?', ['Dikdörtgenin 3 kenarı vardır.', 'Karenin 4 kenarı vardır.', 'Çemberin köşesi yoktur.'], 'Dikdörtgenin 4 kenarı vardır. Öteki iki bilgi doğrudur.'],
    ['sinif', '○ □ △ □ ○ □\nBu sıradan köşesiz şekiller çıkarılıyor.\nGeriye kaç şekil kalır?', ['4', '2', '6'], 'Köşesiz olan 2 çember çıkar. Geriye 3 kare ve 1 üçgen, yani 4 şekil kalır.'],
    ['sinif', 'Şekiller köşeliler ve köşesizler diye iki gruba ayrılıyor.\nDikdörtgen hangileriyle aynı gruptadır?', ['Üçgen ve kare', 'Yalnız çember', 'Çember ve üçgen'], 'Dikdörtgen köşelidir. Üçgen ve kare de köşeli olduğu için aynı gruptadır.'],
  ],
]
