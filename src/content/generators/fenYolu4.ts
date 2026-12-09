/**
 * FEN BİLİMLERİ YOLU — 4. sınıf Fen Bilimleri çalışma kitabının 7 ünitesi, her ünite bir "ada":
 * konu konu sıralı etkinlikler + sonda 2 oyun. Kaynak: docs/meb-kitaplar/analiz/fen-bilimleri-4.md
 * İçerik kitabın ölçtüğü bilgilerin özgün sorularıdır (kitap sorusu kopyalanmadı, kitap karakterleri yok).
 * Kazanım kodu kitapta yazmıyor: `FB.4.<ünite>.<sıra>` ünite içindeki konu sırasına göre verildi.
 * Kapsam dışı: kayaçların parçalanma etkenleri, Dünya'nın iç katmanları, besin piramidi görselleri,
 * katkı maddeleri, su döngüsü şeması, devre şeması okuma (görsele bağlı sorular).
 * Güvenlik: deneyler "bir büyüğün yardımıyla" ve yalnızca pille; priz, soyuk kablo, kırık cam, akmış pil
 * için doğru cevap hep "dokunma, haber ver"; sigara/alkol için doğru cevap hep "hayır de, uzaklaş".
 */
import type { SortQ } from '../../games/quiz/types'
import { ch, img, karma, mem, mt, ord, pop, srt, tf, type Alan, type O, type P, type Q, type TF } from './yolKit'
export type { Act, Alan } from './yolKit'

/* ================================================================================================
 * 1. ÜNİTE · YER KABUĞU VE DÜNYA’MIZIN HAREKETLERİ
 * ================================================================================================ */
/* --- FB.4.1.1 Yer kabuğunun yapısı: kayaç, mineral, maden --- */
const KAYAC_Q: Q[] = [
  { q: 'Bir ya da birkaç mineralden oluşan taş ve kaya parçalarına ne denir?', a: 'Kayaç', w: ['Fosil', 'Maden', 'Toprak'], ex: 'Kayaçlar minerallerden oluşur ve yer kabuğunu meydana getirir.', img: 'rock' },
  { q: 'Kayaçlara renk, sertlik ve parlaklık kazandıran madde hangisidir?', a: 'Mineral', w: ['Fosil', 'Su', 'Hava'], ex: 'Kayaçların birbirinden farklı olmasını mineraller sağlar.', img: 'gem' },
  { q: 'Ekonomik değeri olan kayaçlara ne ad verilir?', a: 'Maden', w: ['Fosil', 'Çakıl', 'Kum'], ex: 'Altın, demir, bakır gibi değerli kayaçlar madendir.', img: 'coin' },
  { q: 'Dünya’nın üzerinde yaşadığımız en dış katmanı hangisidir?', a: 'Yer kabuğu', w: ['Hava katmanı', 'Bulutlar', 'Okyanus suyu'], ex: 'Yer kabuğu Dünya’nın en dış katmanıdır ve kayaçlardan oluşur.', img: 'mountain' },
  { q: 'Kurşun kalemin ucunda hangi mineral kullanılır?', a: 'Grafit', w: ['Tungsten', 'Altın', 'Kuvars'], ex: 'Kalem ucundaki siyah madde grafittir.', img: 'pencil' },
  { q: 'Ampulün içindeki ince tel hangi mineralden yapılır?', a: 'Tungsten', w: ['Grafit', 'Mermer', 'Bor'], ex: 'Ampulün içindeki ince tel tungstenden yapılır.', img: 'bulb' },
  { q: 'Dünya’da en çok ülkemizde bulunan ve uzay teknolojisinde de kullanılan maden hangisidir?', a: 'Bor', w: ['Altın', 'Gümüş', 'Bakır'], ex: 'Bor, ülkemizin çok değerli bir madenidir.', img: 'rocket' },
  { q: 'Yan yana duran iki taşın rengi farklı. Bunun temel nedeni nedir?', a: 'İçlerindeki mineraller farklıdır', w: ['Biri daha çok ıslanmıştır', 'Biri daha eskidir', 'Biri güneşte kalmıştır'], ex: 'Taşların rengini yapılarındaki mineraller belirler.', img: 'stone' },
  { q: 'Elektrik kablolarının içindeki tel çoğunlukla hangi madenden yapılır?', a: 'Bakır', w: ['Mermer', 'Grafit', 'Bor'], ex: 'Bakır elektriği iyi iletir; kablolarda kullanılır.', img: 'plug' },
]
const KAVRAM_P: P[] = [
  ['Kayaç', 'Minerallerden oluşan taş, kaya', 'rock'],
  ['Mineral', 'Kayaca renk ve sertlik verir', 'gem'],
  ['Maden', 'Ekonomik değeri olan kayaç', 'coin'],
  ['Fosil', 'Taşlaşmış canlı kalıntısı', 'bone'],
  ['Yer kabuğu', 'Dünya’nın en dış katmanı', 'mountain'],
  ['Paleontoloji', 'Fosilleri inceleyen bilim dalı', 'magnifier'],
  ['Paleontolog', 'Fosil bilimci', 'scientist'],
]
const MADEN_P: P[] = [
  ['Altın', 'Kuyumculuk, mücevher', 'crown'],
  ['Demir', 'İnşaat ve otomobil', 'construction'],
  ['Bakır', 'Elektrik kabloları', 'plug'],
  ['Bor', 'Cam, seramik, deterjan', 'glass'],
  ['Mermer', 'Heykel ve yapı taşı', 'stone'],
  ['Grafit', 'Kurşun kalem ucu', 'pencil'],
  ['Tungsten', 'Ampulün ince teli', 'bulb'],
]
const URETIM_BINS: SortQ['bins'] = [
  { id: 'maden', label: 'Madenden üretilir', img: 'rock', color: '#8d6e63' },
  { id: 'degil', label: 'Madenden üretilmez', img: 'plant', color: '#22c55e' },
]
const URETIM_ITEMS: SortQ['items'] = [
  { label: 'Elektrik teli', img: 'plug', bin: 'maden' },
  { label: 'Altın yüzük', img: 'crown', bin: 'maden' },
  { label: 'Demir köprü', img: 'construction', bin: 'maden' },
  { label: 'Bakır cezve', img: 'teapot', bin: 'maden' },
  { label: 'Madenî para', img: 'coin', bin: 'maden' },
  { label: 'Cam bardak', img: 'glass', bin: 'maden' },
  { label: 'Toz şeker', img: 'candy', bin: 'degil' },
  { label: 'Pamuklu tişört', img: 'tshirt', bin: 'degil' },
  { label: 'Tahta masa', img: 'wood', bin: 'degil' },
  { label: 'Ekmek', img: 'bread', bin: 'degil' },
  { label: 'Kâğıt defter', img: 'notebook', bin: 'degil' },
  { label: 'Bal', img: 'honey', bin: 'degil' },
]
/* --- FB.4.1.2 Fosiller --- */
const FOSIL_HIT = ['Taşlaşmış kalıntıdır', 'Çok uzun sürede oluşur', 'Geçmişi anlatır', 'Bitkilerden de olur', 'Paleontolog inceler', 'Kayaç içinde bulunur']
const FOSIL_WRONG = ['Bir günde oluşur', 'Sadece hayvandan olur', 'Canlıdır, büyür', 'Fabrikada üretilir', 'Açık havada oluşur', 'Hep tam vücut çıkar']
const FOSIL_O: O[] = [
  { q: 'Bir deniz canlısının fosile dönüşmesini sırala.', s: ['Canlı ölür, deniz dibine çöker', 'Üstü kum ve çamurla örtülür', 'Katmanlar zamanla taşlaşır', 'Kalıntı sertleşip fosil olur', 'Yıllar sonra fosil yüzeye çıkar'], ex: 'Fosilleşme milyonlarca yıl süren bir olaydır.', img: 'bone' },
  { q: 'Fosil bilimcinin çalışmasını sırala.', s: ['Kazı alanı belirlenir', 'Toprak dikkatle kazılır', 'Fosil fırçayla temizlenir', 'Fosil incelenir, kaydedilir', 'Müzede sergilenir'], ex: 'Paleontologlar fosilleri zarar vermeden çıkarır ve inceler.', img: 'dino' },
]
const FOSIL_TF: TF[] = [
  ['Fosiller çok kısa sürede oluşur.', false, 'Fosilleşme milyonlarca yıl sürer.'],
  ['Fosiller yalnızca hayvanlardan oluşur.', false, 'Bitkilerin de fosili olur.'],
  ['Fosilleri inceleyen bilim dalına paleontoloji denir.', true, 'Fosil bilimcilere paleontolog denir.'],
  ['Diş ve kemik gibi sert kısımlar fosilleşebilir.', true, 'Diş, kemik, boynuz gibi sert kısımlar fosilleşir.'],
  ['Fosiller, geçmişte yaşamış canlılar hakkında bilgi verir.', true, 'Fosiller Dünya’nın geçmişini anlamamızı sağlar.'],
  ['Fosilleşme için kalıntının hava ile teması sürmelidir.', false, 'Kalıntının havayla teması hemen kesilmelidir.'],
  ['Bir fosilde canlının her zaman bütün vücudu bulunur.', false, 'Çoğu zaman yalnızca bir parça ya da iz kalır.'],
  ['Nesli tükenmiş canlıları fosiller sayesinde tanırız.', true, 'Dinozorları fosilleri sayesinde biliyoruz.'],
  ['Bütün kayaçlar aynı minerallerden oluşur.', false, 'Kayaçların mineralleri farklıdır; bu yüzden görünüşleri de farklıdır.'],
]
/* --- FB.4.1.3 Dünya’nın hareketleri --- */
const HAREKET_BINS: SortQ['bins'] = [
  { id: 'donme', label: 'Dönme (kendi ekseninde)', img: 'earth', color: '#3b82f6' },
  { id: 'dolanma', label: 'Dolanma (Güneş çevresinde)', img: 'sun', color: '#f59e0b' },
]
const HAREKET_ITEMS: SortQ['items'] = [
  { label: 'Bir tur 24 saat sürer.', bin: 'donme' },
  { label: 'Gece ile gündüz oluşur.', bin: 'donme' },
  { label: 'Bir tur bir gündür.', bin: 'donme' },
  { label: 'Güneş doğup batıyor gibi görünür.', bin: 'donme' },
  { label: 'Gölge boyu gün içinde değişir.', bin: 'donme' },
  { label: 'Bir tur bir yıldır.', bin: 'dolanma' },
  { label: '365 gün 6 saatte tamamlanır.', bin: 'dolanma' },
  { label: 'Mevsimler oluşur.', bin: 'dolanma' },
  { label: 'Güneş’in çevresinde yapılır.', bin: 'dolanma' },
  { label: 'Doğum günümüz yeniden gelir.', bin: 'dolanma' },
]
const DUNYA_Q: Q[] = [
  { q: 'Dünya’nın kendi ekseni etrafındaki hareketine ne denir?', a: 'Dönme', w: ['Dolanma', 'Sallanma', 'Kayma'], ex: 'Dünya kendi ekseni etrafında döner.', img: 'earth' },
  { q: 'Dünya’nın Güneş etrafındaki hareketine ne denir?', a: 'Dolanma', w: ['Dönme', 'Durma', 'Zıplama'], ex: 'Dünya, Güneş’in etrafında dolanır.', img: 'sun' },
  { q: 'Dünya kendi etrafındaki bir turunu ne kadar sürede tamamlar?', a: '24 saat', w: ['12 saat', '7 gün', '365 gün'], ex: 'Bir tam dönüş 24 saat, yani bir gün sürer.', img: 'clock' },
  { q: 'Dünya, Güneş’in etrafındaki bir turunu ne kadar sürede tamamlar?', a: '365 gün 6 saat', w: ['24 saat', '30 gün', '7 gün'], ex: 'Bu süre bir yıldır.', img: 'calendar' },
  { q: 'Gece ile gündüzün oluşmasının nedeni nedir?', a: 'Dünya’nın kendi etrafında dönmesi', w: ['Güneş’in Dünya çevresinde dönmesi', 'Ay’ın Güneş’i kapatması', 'Bulutların çoğalması'], ex: 'Dünya dönerken Güneş gören yüzü gündüz, diğer yüzü gece olur.', img: 'sunrise' },
  { q: 'Dünya’nın Güneş etrafında bir tam tur dolanması hangi zaman dilimidir?', a: 'Bir yıl', w: ['Bir gün', 'Bir hafta', 'Bir ay'], ex: 'Bir dolanım bir yıl sürer.', img: 'calendar' },
  { q: 'Dünya kendi etrafında hangi yöne doğru döner?', a: 'Batıdan doğuya', w: ['Doğudan batıya', 'Kuzeyden güneye', 'Güneyden kuzeye'], ex: 'Dünya batıdan doğuya döndüğü için Güneş doğudan doğuyor görünür.', img: 'compass' },
  { q: 'Dünya’nın Güneş etrafında dolanması sonucunda ne oluşur?', a: 'Mevsimler', w: ['Gece ve gündüz', 'Bir günlük süre', 'Gölgeler'], ex: 'Mevsimler dolanma hareketiyle ilgilidir.', img: 'snowflake' },
  { q: 'Dünya, Güneş çevresinde bir kez dolanırken kendi etrafında yaklaşık kaç kez döner?', a: '365', w: ['24', '12', '7'], ex: 'Bir yılda yaklaşık 365 gün vardır; her gün bir dönüştür.', img: 'earth' },
]
const GOLGE_Q: Q[] = [
  { q: 'Güneş sabah hangi yönden doğar?', a: 'Doğu', w: ['Batı', 'Kuzey', 'Güney'], ex: 'Güneş doğudan doğar.', img: 'sunrise' },
  { q: 'Güneş akşam hangi yönde batar?', a: 'Batı', w: ['Doğu', 'Kuzey', 'Güney'], ex: 'Güneş batıdan batar.', img: 'sun' },
  { q: 'Güneşli bir günde gölgemiz en kısa ne zaman olur?', a: 'Öğle vakti', w: ['Sabah erken', 'Akşamüstü', 'Gün batarken'], ex: 'Öğle vakti Güneş tepededir; gölge en kısadır.', img: 'sun' },
  { q: 'Sabah erken saatte gölgemizin boyu nasıldır?', a: 'Uzundur', w: ['En kısadır', 'Hiç yoktur', 'Öğledekiyle aynıdır'], ex: 'Sabah ve akşam gölgeler uzundur.', img: 'walking' },
  { q: 'Güneş’i gün içinde gökyüzünde farklı yerlerde görmemizin nedeni nedir?', a: 'Dünya’nın kendi etrafında dönmesi', w: ['Güneş’in Dünya çevresinde gezmesi', 'Bulutların hareket etmesi', 'Ay’ın yer değiştirmesi'], ex: 'Hareket eden Güneş değil, dönen Dünya’dır.', img: 'earth' },
  { q: 'Ülkemizin doğusundaki bir şehirde Güneş, batıdaki şehre göre ne zaman doğar?', a: 'Daha erken', w: ['Daha geç', 'Aynı anda', 'Hiç doğmaz'], ex: 'Dünya batıdan doğuya döndüğü için doğudaki yerler Güneş’i önce görür.', img: 'map' },
  { q: 'Dünya kendi etrafında dönmeseydi ne olurdu?', a: 'Bir yüzü hep gündüz, öbür yüzü gece olurdu', w: ['Her yer hep gündüz olurdu', 'Günler kısalırdı', 'Gölgeler hızlanırdı'], ex: 'Dünya’nın hep aynı yüzü Güneş’i görürdü.', img: 'globe' },
  { q: 'Gün içinde bir direğin gölgesinin yeri ve boyu neden değişir?', a: 'Dünya döndüğü için', w: ['Direk hareket ettiği için', 'Rüzgâr estiği için', 'Güneş küçüldüğü için'], ex: 'Dünya döndükçe Güneş ışıkları farklı açıyla gelir.', img: 'clock' },
  { q: 'Dünya’nın Güneş gören yarısında hangisi yaşanır?', a: 'Gündüz', w: ['Gece', 'Kış', 'Bir yıl'], ex: 'Güneş gören yarı aydınlıktır: gündüz.', img: 'sunface' },
]
const ZAMAN_P: P[] = [
  ['Bir gün', 'Dünya’nın bir tam dönüşü', 'clock'],
  ['Bir yıl', 'Güneş çevresinde bir tam tur', 'calendar'],
  ['Gündüz', 'Güneş gören aydınlık yarı', 'sun'],
  ['Gece', 'Karanlıkta kalan yarı', 'crescent'],
  ['Doğu', 'Güneş’in doğduğu yön', 'sunrise'],
  ['Batı', 'Güneş’in battığı yön', 'compass'],
  ['24 saat', 'Bir günün süresi', 'stopwatch'],
]
const GUN_O: O[] = [
  { q: 'Güneşli bir günde direğin gölgesini izledik. Sabahtan akşama sırala.', s: ['Sabah: gölge uzun', 'Öğleye doğru kısalır', 'Öğle: gölge en kısa', 'İkindi: yeniden uzar', 'Akşam: gölge çok uzun'], ex: 'Gölge öğle vakti en kısa, sabah ve akşam uzundur.', img: 'sun' },
  { q: 'Güneş’in gökyüzündeki görünen yolunu sırala.', s: ['Doğudan doğar', 'Gökyüzünde yükselir', 'Öğle vakti en tepededir', 'Alçalmaya başlar', 'Batıdan batar'], ex: 'Dünya döndüğü için Güneş böyle hareket ediyor gibi görünür.', img: 'sunrise' },
]
const DUNYA_TF: TF[] = [
  ['Güneş, Dünya’nın etrafında döner.', false, 'Dünya Güneş’in etrafında dolanır; Güneş doğup batıyor gibi görünür.'],
  ['Bir gün 24 saattir.', true, 'Dünya kendi etrafındaki turunu 24 saatte tamamlar.'],
  ['Dünya hem kendi etrafında döner hem Güneş’in etrafında dolanır.', true, 'Dünya’nın iki hareketi vardır: dönme ve dolanma.'],
  ['Gölge boyu gün boyunca hiç değişmez.', false, 'Gölge sabah uzun, öğle kısa, akşam yine uzundur.'],
  ['Mevsimler, Dünya’nın kendi etrafında dönmesiyle oluşur.', false, 'Mevsimler Dünya’nın Güneş etrafında dolanmasıyla ilgilidir.'],
  ['Dünya’nın bir yarısında gündüzken diğer yarısında gecedir.', true, 'Güneş aynı anda Dünya’nın yalnızca bir yarısını aydınlatır.'],
  ['Bir yıl yaklaşık 365 gündür.', true, 'Dünya’nın Güneş çevresindeki turu 365 gün 6 saat sürer.'],
  ['Öğle vakti gölgeler en uzun hâlindedir.', false, 'Öğle vakti gölgeler en kısadır.'],
]

/* ================================================================================================
 * 2. ÜNİTE · BESİNLERİMİZ
 * ================================================================================================ */
/* --- FB.4.2.1 Besinler ve içerikleri --- */
const ICERIK_Q: Q[] = [
  { q: 'Yapıcı ve onarıcı olan, büyümemizi sağlayan besin içeriği hangisidir?', a: 'Protein', w: ['Karbonhidrat', 'Yağ', 'Su'], ex: 'Proteinler yapıcı ve onarıcıdır.', img: 'egg' },
  { q: 'Ekmek, makarna ve pilavda en çok hangi besin içeriği bulunur?', a: 'Karbonhidrat', w: ['Protein', 'Vitamin', 'Mineral'], ex: 'Tahıllar karbonhidrat bakımından zengindir.', img: 'bread' },
  { q: 'Vücudumuzun büyük bölümünü oluşturan besin içeriği hangisidir?', a: 'Su', w: ['Yağ', 'Protein', 'Karbonhidrat'], ex: 'Vücudumuzun büyük bölümü sudur.', img: 'water2' },
  { q: 'Kemik ve dişlerimizin güçlenmesi için hangisini içmeliyiz?', a: 'Süt', w: ['Gazlı içecek', 'Hazır meyve suyu', 'Çay'], ex: 'Süt ve süt ürünleri kemik ve dişleri güçlendirir.', img: 'milk' },
  { q: 'Taze sebze ve meyveler en çok hangi besin içeriği bakımından zengindir?', a: 'Vitamin', w: ['Yağ', 'Protein', 'Karbonhidrat'], ex: 'Sebze ve meyveler vitamin deposudur.', img: 'orange' },
  { q: 'Et, balık, yumurta ve kuru baklagillerde en çok hangisi bulunur?', a: 'Protein', w: ['Karbonhidrat', 'Vitamin', 'Su'], ex: 'Bu besinler protein bakımından zengindir.', img: 'fish' },
  { q: 'Demir ve kalsiyum hangi besin içeriğine örnektir?', a: 'Mineral', w: ['Vitamin', 'Protein', 'Yağ'], ex: 'Demir, kalsiyum, potasyum birer mineraldir.', img: 'milk' },
  { q: 'Koşarken ve oynarken gereken enerjiyi öncelikle hangi besin içeriğinden alırız?', a: 'Karbonhidrat', w: ['Vitamin', 'Su', 'Mineral'], ex: 'Karbonhidratların öncelikli görevi enerji vermektir.', img: 'running' },
  { q: 'Zeytin, ceviz ve tereyağı hangi besin içeriği bakımından zengindir?', a: 'Yağ', w: ['Vitamin', 'Karbonhidrat', 'Su'], ex: 'Yağlar da vücudumuza enerji verir.', img: 'bottle' },
  { q: 'Vitamin, su ve mineraller vücudumuzda hangi görevi yapar?', a: 'Düzenleyici', w: ['Enerji verici', 'Yapıcı', 'Onarıcı'], ex: 'Vitamin, su ve mineraller düzenleyicidir.', img: 'apple' },
]
const ICERIK_P: P[] = [
  ['Karbonhidrat', 'Ekmek ve makarnada bol', 'bread'],
  ['Protein', 'Yapıcı ve onarıcıdır', 'egg'],
  ['Yağ', 'Zeytin ve cevizde bol', 'bottle'],
  ['Vitamin', 'Sebze ve meyvede bol', 'orange'],
  ['Su', 'Vücudumuzun büyük bölümü', 'water2'],
  ['Mineral', 'Demir, kalsiyum gibi maddeler', 'rock'],
  ['Kalsiyum', 'Kemik ve dişi güçlendirir', 'tooth'],
]
const BESIN_BINS: SortQ['bins'] = [
  { id: 'karbon', label: 'Karbonhidrat', img: 'bread', color: '#f59e0b' },
  { id: 'protein', label: 'Protein', img: 'egg', color: '#ef4444' },
  { id: 'yag', label: 'Yağ', img: 'bottle', color: '#84cc16' },
]
const BESIN_ITEMS: SortQ['items'] = [
  { label: 'Ekmek', img: 'bread', bin: 'karbon' },
  { label: 'Makarna', img: 'bowl', bin: 'karbon' },
  { label: 'Pilav', img: 'plate', bin: 'karbon' },
  { label: 'Bulgur', img: 'wheat', bin: 'karbon' },
  { label: 'Patates', img: 'fries', bin: 'karbon' },
  { label: 'Yumurta', img: 'egg', bin: 'protein' },
  { label: 'Balık', img: 'fish', bin: 'protein' },
  { label: 'Tavuk eti', img: 'chicken', bin: 'protein' },
  { label: 'Kırmızı et', img: 'forkplate', bin: 'protein' },
  { label: 'Nohut', img: 'bowl', bin: 'protein' },
  { label: 'Zeytinyağı', img: 'bottle', bin: 'yag' },
  { label: 'Tereyağı', img: 'cheese', bin: 'yag' },
  { label: 'Ceviz', img: 'squirrel', bin: 'yag' },
  { label: 'Fındık', img: 'squirrel', bin: 'yag' },
  { label: 'Ayçiçek yağı', img: 'sunflower', bin: 'yag' },
]
const KAYNAK_BINS: SortQ['bins'] = [
  { id: 'bitki', label: 'Bitkisel besin', img: 'plant', color: '#22c55e' },
  { id: 'hayvan', label: 'Hayvansal besin', img: 'cow', color: '#f59e0b' },
]
const KAYNAK_ITEMS: SortQ['items'] = [
  { label: 'Elma', img: 'apple', bin: 'bitki' },
  { label: 'Havuç', img: 'carrot', bin: 'bitki' },
  { label: 'Mercimek', img: 'bowl', bin: 'bitki' },
  { label: 'Domates', img: 'tomato', bin: 'bitki' },
  { label: 'Brokoli', img: 'broccoli', bin: 'bitki' },
  { label: 'Çilek', img: 'strawberry', bin: 'bitki' },
  { label: 'Süt', img: 'milk', bin: 'hayvan' },
  { label: 'Yumurta', img: 'egg', bin: 'hayvan' },
  { label: 'Bal', img: 'honey', bin: 'hayvan' },
  { label: 'Peynir', img: 'cheese', bin: 'hayvan' },
  { label: 'Balık', img: 'fish', bin: 'hayvan' },
  { label: 'Yoğurt', img: 'jar', bin: 'hayvan' },
]
/* --- FB.4.2.2 Dengeli beslenme, taze ve sağlıklı besin --- */
const SECIM_BINS: SortQ['bins'] = [
  { id: 'iyi', label: 'Sağlıklı seçim', img: 'thumbsup', color: '#22c55e' },
  { id: 'az', label: 'Az tüket', img: 'stopsign', color: '#ef4444' },
]
const SECIM_ITEMS: SortQ['items'] = [
  { label: 'Taze meyve', img: 'pear', bin: 'iyi' },
  { label: 'Ev yoğurdu', img: 'jar', bin: 'iyi' },
  { label: 'Haşlanmış sebze', img: 'broccoli', bin: 'iyi' },
  { label: 'Su', img: 'water2', bin: 'iyi' },
  { label: 'Mercimek çorbası', img: 'bowl', bin: 'iyi' },
  { label: 'Salata', img: 'salad', bin: 'iyi' },
  { label: 'Patates kızartması', img: 'fries', bin: 'az' },
  { label: 'Gazlı içecek', img: 'soda', bin: 'az' },
  { label: 'Şekerleme', img: 'candy', bin: 'az' },
  { label: 'Hamburger', img: 'hamburger', bin: 'az' },
  { label: 'Kremalı pasta', img: 'cake', bin: 'az' },
  { label: 'Paketli çikolata', img: 'chocolate', bin: 'az' },
]
const DENGE_Q: Q[] = [
  { q: 'Her besin içeriğinden vücudumuzun ihtiyacı kadar almaya ne denir?', a: 'Dengeli beslenme', w: ['Tek yönlü beslenme', 'Öğün atlama', 'Aşırı beslenme'], ex: 'Dengeli beslenmede her besinden yeterince alırız.', img: 'forkplate' },
  { q: 'Hareketsiz yaşam ve dengesiz beslenme sonucu aşırı kilo almaya ne denir?', a: 'Obezite', w: ['Vitamin', 'Bağışıklık', 'Sindirim'], ex: 'Obezite birçok hastalığa yol açabilir.', img: 'scale' },
  { q: 'Obeziteden korunmak için hangisi yapılmalıdır?', a: 'Düzenli spor yapmak', w: ['Öğün atlamak', 'Çok şekerli içmek', 'Hep oturmak'], ex: 'Hareket etmek ve dengeli beslenmek bizi korur.', img: 'running' },
  { q: 'Hangisi dengeli bir kahvaltı tabağıdır?', a: 'Yumurta, peynir, domates, ekmek', w: ['Cips ve gazlı içecek', 'Yalnızca çikolata', 'Yalnızca şekerli kek'], ex: 'Dengeli tabakta farklı besin içerikleri bulunur.', img: 'plate' },
  { q: 'Yemekleri hazırlarken hangisi daha sağlıklıdır?', a: 'Haşlamak', w: ['Bol yağda kızartmak', 'Yakarak pişirmek', 'Çok tuzlamak'], ex: 'Kızartmak yerine haşlamak daha sağlıklıdır.', img: 'cook' },
  { q: 'Sebze ve meyveleri ne zaman tüketmek en sağlıklısıdır?', a: 'Kendi mevsiminde', w: ['Yalnızca kışın', 'Çürüdükten sonra', 'Hiçbir zaman'], ex: 'Mevsiminde yetişen besinler daha taze ve besleyicidir.', img: 'strawberry' },
  { q: 'Gün içinde susadığımızda en sağlıklı seçim hangisidir?', a: 'Su', w: ['Gazlı içecek', 'Enerji içeceği', 'Şekerli şurup'], ex: 'Vücudumuzun sıvı ihtiyacını en iyi su karşılar.', img: 'glass' },
  { q: 'Vücuda alınan enerji, harcanandan hep fazla olursa ne olur?', a: 'Kilo alınır', w: ['Boy kısalır', 'Kilo verilir', 'Hiçbir şey olmaz'], ex: 'Harcanmayan enerji vücutta depolanır.', img: 'scale' },
  { q: 'Hangisi sağlıklı bir ara öğündür?', a: 'Bir avuç fındık ve meyve', w: ['Bir paket cips', 'Şekerleme', 'Kremalı pasta'], ex: 'Meyve ve kuruyemiş sağlıklı ara öğünlerdir.', img: 'apple' },
]
const SAKLA_Q: Q[] = [
  { q: 'Paketli bir yiyecek alırken ilk olarak neye bakmalıyız?', a: 'Son kullanma tarihine', w: ['Paketin rengine', 'Reklamına', 'Oyuncağına'], ex: 'Tarihi geçmiş ürün alınmaz, yenmez.', img: 'calendar' },
  { q: 'Hangisi besinleri uzun süre saklamak için kullanılan bir yöntemdir?', a: 'Kurutma', w: ['Güneşte açık bırakma', 'Islak tutma', 'Paketini yırtma'], ex: 'Kurutma, tuzlama ve dondurma saklama yöntemleridir.', img: 'sun' },
  { q: 'Et ve balık uzun süre saklanacaksa nereye konur?', a: 'Derin dondurucuya', w: ['Mutfak tezgâhına', 'Balkona', 'Güneş alan pencereye'], ex: 'Dondurmak besinlerin bozulmasını geciktirir.', img: 'snowflake' },
  { q: 'Markette ambalajı şişmiş, yırtılmış bir ürün gördün. Ne yaparsın?', a: 'Almam, görevliye haber veririm', w: ['Hemen yerim', 'İndirimde diye alırım', 'Tadına bakarım'], ex: 'Ambalajı bozuk ürün sağlığımıza zarar verebilir.', img: 'package' },
  { q: 'Kokusu ve rengi değişmiş bir yiyecek için hangisi doğrudur?', a: 'Bozulmuştur, yenmez', w: ['Daha lezzetlidir', 'Isıtınca düzelir', 'Çocuklar yiyebilir'], ex: 'Bozulmuş besin yenmez; bir büyüğe haber veririz.', img: 'noentry' },
  { q: 'Yazın bol bulunan biber ve patlıcan kışa nasıl saklanabilir?', a: 'Kurutularak', w: ['Suda bekletilerek', 'Açıkta bırakılarak', 'Poşette unutularak'], ex: 'Kurutma geleneksel bir saklama yöntemidir.', img: 'sun' },
  { q: 'Süt ve yoğurt gibi besinler nerede saklanmalıdır?', a: 'Buzdolabında', w: ['Kitaplıkta', 'Güneş alan masada', 'Kalorifer üstünde'], ex: 'Soğuk ortam besinlerin bozulmasını geciktirir.', img: 'milk' },
  { q: 'Paketli besinlerin üzerinde hangisi mutlaka bulunmalıdır?', a: 'Üretim ve son kullanma tarihi', w: ['Çizgi film resmi', 'Bilmece', 'Şarkı sözü'], ex: 'Tarihler besinin taze olup olmadığını gösterir.', img: 'memo' },
  { q: 'Taze besinler için hangisi doğrudur?', a: 'Besin değeri daha yüksektir', w: ['Hiç vitamin içermez', 'Bayat olandan değersizdir', 'Yıkanmadan yenir'], ex: 'Besinler bekledikçe besin değerini kaybeder.', img: 'tomato' },
]
const MARKET_O: O[] = [
  { q: 'Paketli bir ürün alırken yapılacakları sırala.', s: ['Ürünü rafından al', 'Ambalaj sağlam mı, bak', 'Son kullanma tarihini oku', 'İçindekiler yazısını oku', 'Uygunsa sepete koy'], ex: 'Bilinçli tüketici ambalajı ve tarihi kontrol eder.', img: 'cart' },
  { q: 'Meyve yemeden önce yapılacakları sırala.', s: ['Ellerini sabunla yıka', 'Meyveyi bol suyla yıka', 'Temiz bir tabağa koy', 'Afiyetle ye'], ex: 'Meyve ve sebzeler yenmeden önce mutlaka yıkanır.', img: 'apple' },
]
const BESIN_TF: TF[] = [
  ['Tek çeşit besinle beslenmek sağlıklıdır.', false, 'Her besin içeriğinden yeterince almalıyız.'],
  ['Su, besinlerin içinde de bulunur.', true, 'Meyve, sebze, süt gibi besinlerde su vardır.'],
  ['Et ve yumurta bol protein içerir.', true, 'Et, balık, yumurta protein kaynağıdır.'],
  ['Kahvaltıyı atlamak derslerde başarıyı artırır.', false, 'Kahvaltı güne enerjik başlamamızı sağlar.'],
  ['Meyveleri yemeden önce yıkamalıyız.', true, 'Yıkamak mikropları ve kirleri uzaklaştırır.'],
  ['Kızartmalar her gün yenmesi gereken besinlerdir.', false, 'Kızartmalar az tüketilmelidir.'],
  ['Besinler bitkisel ve hayvansal olarak ikiye ayrılır.', true, 'Elma bitkisel, süt hayvansal besindir.'],
  ['Son kullanma tarihi geçmiş besinler yenmez.', true, 'Tarihi geçmiş besin bizi hasta edebilir.'],
  ['Dengeli beslenmek için yalnızca karbonhidrat yeterlidir.', false, 'Protein, yağ, vitamin, su ve mineral de gerekir.'],
]
/* --- FB.4.2.3 Alkol ve sigaranın zararları --- */
const ZARAR_Q: Q[] = [
  { q: 'Sigaradan en çok zarar gören organ hangisidir?', a: 'Akciğer', w: ['Saç', 'Tırnak', 'Kulak'], ex: 'Sigara dumanı en çok akciğerlere zarar verir.', img: 'noentry' },
  { q: 'Sigara içmediği hâlde dumanı soluyan kişiye ne denir?', a: 'Pasif içici', w: ['Sporcu', 'Tiryaki', 'Gözlemci'], ex: 'Pasif içiciler de dumandan zarar görür.', img: 'mask' },
  { q: 'Sigarada bağımlılık yapan madde hangisidir?', a: 'Nikotin', w: ['Kalsiyum', 'Vitamin', 'Protein'], ex: 'Nikotin bağımlılığa yol açar.', img: 'noentry' },
  { q: 'Bağımlılıkla mücadele eden kurum hangisidir?', a: 'Yeşilay', w: ['Kızılay', 'AFAD', 'TEMA'], ex: 'Yeşilay zararlı alışkanlıklarla mücadele eder.', img: 'shield' },
  { q: 'Biri sana sigara uzatırsa ne yaparsın?', a: '“Hayır” der, uzaklaşırım', w: ['Bir kez denerim', 'Saklayıp sonra bakarım', 'Arkadaşıma veririm'], ex: 'Kararlı bir “Hayır” en doğru cevaptır; büyüğümüze de söyleriz.', img: 'stopsign' },
  { q: 'Sigara içilen bir odadasın. En doğru davranış hangisidir?', a: 'Odadan çıkar, büyüğüme söylerim', w: ['Dumanı koklarım', 'Pencereyi kapatırım', 'Orada oturmaya devam ederim'], ex: 'Dumanlı ortamdan uzaklaşmak sağlığımızı korur.', img: 'walking' },
  { q: 'Alkol en çok hangi organlara zarar verir?', a: 'Karaciğer ve beyin', w: ['Saç ve tırnak', 'Kirpik ve kaş', 'Yalnızca tırnak'], ex: 'Alkol karaciğere, beyne ve sinirlere zarar verir.', img: 'hospital' },
  { q: 'Sigara ve alkol aile bütçesini nasıl etkiler?', a: 'Bütçeye zarar verir', w: ['Bütçeyi artırır', 'Hiç etkilemez', 'Tasarruf sağlar'], ex: 'Zararlı alışkanlıklar hem sağlığa hem bütçeye zarar verir.', img: 'banknote' },
  { q: 'Kapalı alanlarda sigara içilmesinin yasaklanmasının amacı nedir?', a: 'İçmeyenleri dumandan korumak', w: ['Odaları ısıtmak', 'Elektrik tasarrufu', 'Gürültüyü azaltmak'], ex: 'Yasak, herkesin temiz hava solumasını sağlar.', img: 'shield' },
]
const SAGLIK_HIT = ['Spor yapmak', 'Bol su içmek', 'Dengeli beslenmek', 'Erken uyumak', 'Temiz havada oynamak', 'Sigaraya hayır demek', 'Kahvaltı yapmak']
const SAGLIK_WRONG = ['Öğün atlamak', 'Dumanlı odada durmak', 'Hep cips yemek', 'Geç saatte uyumak', 'Hiç hareket etmemek', 'Çok gazoz içmek']
const SOZLUK2_P: P[] = [
  ['Nikotin', 'Bağımlılık yapan madde', 'noentry'],
  ['Pasif içici', 'Başkasının dumanını solur', 'mask'],
  ['Yeşilay', 'Bağımlılıkla mücadele eder', 'shield'],
  ['Akciğer', 'Sigaradan en çok zarar görür', 'hospital'],
  ['Obezite', 'Aşırı kilo alma', 'scale'],
  ['Dengeli beslenme', 'Her besinden yeterince yemek', 'forkplate'],
  ['Son kullanma tarihi', 'Pakette mutlaka bakılır', 'calendar'],
]
const ZARAR_TF: TF[] = [
  ['Sigara dumanı yalnızca içen kişiye zarar verir.', false, 'Dumanı soluyan pasif içiciler de zarar görür.'],
  ['Sigara kalp krizi riskini artırır.', true, 'Sigara kan dolaşımını olumsuz etkiler.'],
  ['Alkollü araç kullanmak trafik kazalarına yol açar.', true, 'Alkol dikkati ve algılamayı bozar.'],
  ['Sigara dişleri sarartır, nefesi kötü kokutur.', true, 'Sigara ağız ve diş sağlığını da bozar.'],
  ['Sigarayı bir kez denemek zararsızdır.', false, 'Bağımlılık “bir kereden bir şey olmaz” diye başlar. Hiç denemeyiz.'],
  ['Spor yapmak zararlı alışkanlıklardan uzak durmaya yardım eder.', true, 'Spor ve hobiler bizi sağlıklı tutar.'],
  ['Sigara içmek sporcuların daha hızlı koşmasını sağlar.', false, 'Sigara nefesi daraltır, gücü azaltır.'],
  ['Alkol, algılamayı ve konuşmayı yavaşlatır.', true, 'Alkol beyne ve sinirlere zarar verir.'],
]

/* ================================================================================================
 * 3. ÜNİTE · KUVVETİN ETKİLERİ
 * ================================================================================================ */
/* --- FB.4.3.1 Kuvvetin cisimler üzerindeki etkileri --- */
const KUVVET_Q: Q[] = [
  { q: 'Duran cismi harekete geçiren, hareketli cismi durdurabilen etkiye ne denir?', a: 'Kuvvet', w: ['Hacim', 'Kütle', 'Sıcaklık'], ex: 'İtme ve çekme birer kuvvettir.', img: 'biceps' },
  { q: 'Duran topa ayağınla vurdun. Kuvvet topa ne yaptı?', a: 'Harekete geçirdi', w: ['Durdurdu', 'Küçülttü', 'Yavaşlattı'], ex: 'Kuvvet duran cismi harekete geçirebilir.', img: 'ball' },
  { q: 'Kaleci üzerine gelen topu tuttu. Kuvvetin hangi etkisi görüldü?', a: 'Durdurma', w: ['Hızlandırma', 'Şekil değiştirme', 'Döndürme'], ex: 'Kuvvet hareketli cismi durdurabilir.', img: 'gloves' },
  { q: 'Boş bir içecek kutusunu elinle sıkıp ezdin. Hangi etki görüldü?', a: 'Şekil değiştirme', w: ['Hızlandırma', 'Yön değiştirme', 'Durdurma'], ex: 'Kuvvet cisimlerin şeklini değiştirebilir.', img: 'can' },
  { q: 'Salıncaktaki arkadaşını gittiği yönde ittin. Salıncağa ne olur?', a: 'Hızlanır', w: ['Yavaşlar', 'Durur', 'Şekli değişir'], ex: 'Hareket yönünde uygulanan kuvvet cismi hızlandırır.', img: 'friends' },
  { q: 'Masa tenisinde raketle karşılanan topta kuvvetin hangi etkisi görülür?', a: 'Yön değiştirme', w: ['Şekil değiştirme', 'Durdurma', 'Erime'], ex: 'Raket topun yönünü değiştirir.', img: 'ball' },
  { q: 'Bisiklette frene basınca kuvvet bisiklete ne yapar?', a: 'Yavaşlatır', w: ['Hızlandırır', 'Büyütür', 'Yön verir'], ex: 'Fren, bisikleti yavaşlatır ve durdurur.', img: 'bicycle' },
  { q: 'Kapıyı kendine doğru açarken hangi kuvveti uygularsın?', a: 'Çekme', w: ['İtme', 'Sıkma', 'Ezme'], ex: 'Bir cismi kendimize yaklaştırmak çekmedir.', img: 'key' },
  { q: 'Hangisinde kuvvet cismin şeklini değiştirir?', a: 'Hamuru yoğurmak', w: ['Topa vurmak', 'Arabayı itmek', 'Kapıyı kapatmak'], ex: 'Yoğrulan hamurun şekli değişir.', img: 'cook' },
]
const HIZ_BINS: SortQ['bins'] = [
  { id: 'hiz', label: 'Hızlandırır', img: 'racecar', color: '#22c55e' },
  { id: 'yavas', label: 'Yavaşlatır ya da durdurur', img: 'stopsign', color: '#ef4444' },
]
const HIZ_ITEMS: SortQ['items'] = [
  { label: 'Pedalı daha hızlı çevirmek', img: 'bicycle', bin: 'hiz' },
  { label: 'Kayan kızağı arkadan itmek', img: 'snowflake', bin: 'hiz' },
  { label: 'Yuvarlanan topa aynı yönde vurmak', img: 'ball', bin: 'hiz' },
  { label: 'Scooterda yeri ayakla itmek', img: 'scooter', bin: 'hiz' },
  { label: 'Salıncağı gittiği yöne itmek', img: 'friends', bin: 'hiz' },
  { label: 'Bisikletin frenini sıkmak', img: 'bicycle', bin: 'yavas' },
  { label: 'Gelen topu elle tutmak', img: 'gloves', bin: 'yavas' },
  { label: 'Market arabasını geri çekmek', img: 'cart', bin: 'yavas' },
  { label: 'Kayan arkadaşı kolundan tutmak', img: 'handshake', bin: 'yavas' },
  { label: 'Yuvarlanan topun önüne ayak koymak', img: 'shoe', bin: 'yavas' },
]
const YON_BINS: SortQ['bins'] = [
  { id: 'yon', label: 'Yön değiştirir', img: 'compass', color: '#3b82f6' },
  { id: 'sekil', label: 'Şekil değiştirir', img: 'sponge', color: '#a855f7' },
]
const YON_ITEMS: SortQ['items'] = [
  { label: 'Raketle topu karşılamak', img: 'ball', bin: 'yon' },
  { label: 'Topa kafa vurmak', img: 'ball', bin: 'yon' },
  { label: 'Direksiyonu çevirmek', img: 'wheel', bin: 'yon' },
  { label: 'Duvara çarpıp dönen top', img: 'ball', bin: 'yon' },
  { label: 'Bisiklet gidonunu döndürmek', img: 'bicycle', bin: 'yon' },
  { label: 'Süngeri sıkmak', img: 'sponge', bin: 'sekil' },
  { label: 'Oyun hamurunu yoğurmak', img: 'palette', bin: 'sekil' },
  { label: 'Kâğıdı buruşturmak', img: 'memo', bin: 'sekil' },
  { label: 'Pet şişeyi ezmek', img: 'bottle', bin: 'sekil' },
  { label: 'Balonu elle bastırmak', img: 'balloon', bin: 'sekil' },
]
const ITME_BINS: SortQ['bins'] = [
  { id: 'itme', label: 'İtme', img: 'hand', color: '#f59e0b' },
  { id: 'cekme', label: 'Çekme', img: 'link', color: '#14b8a6' },
]
const ITME_ITEMS: SortQ['items'] = [
  { label: 'Market arabasını ileri sürmek', img: 'cart', bin: 'itme' },
  { label: 'Kapı ziline basmak', img: 'bell', bin: 'itme' },
  { label: 'Topa tekme atmak', img: 'ball', bin: 'itme' },
  { label: 'Çekmeceyi kapatmak', img: 'package', bin: 'itme' },
  { label: 'Bozulan arabayı arkadan yürütmek', img: 'car', bin: 'itme' },
  { label: 'Çekmeceyi açmak', img: 'package', bin: 'cekme' },
  { label: 'Halat yarışında ipe asılmak', img: 'link', bin: 'cekme' },
  { label: 'Çantadan kitap almak', img: 'backpack', bin: 'cekme' },
  { label: 'Uçurtmanın ipini toplamak', img: 'kite', bin: 'cekme' },
  { label: 'Valizi arkandan sürüklemek', img: 'package', bin: 'cekme' },
]
const ETKI_P: P[] = [
  ['Duran topa vurmak', 'Harekete geçme', 'ball'],
  ['Pedalı hızlı çevirmek', 'Hızlanma', 'bicycle'],
  ['Frene hafifçe basmak', 'Yavaşlama', 'stopsign'],
  ['Kalecinin topu tutması', 'Durma', 'gloves'],
  ['Raketle topu geri yollamak', 'Yön değiştirme', 'compass'],
  ['Kili elle yoğurmak', 'Şekil değiştirme', 'palette'],
  ['Yastığa yumruk atmak', 'Şekil değiştirme', 'bed'],
  ['Kayan sandalı küreksiz bırakmak', 'Yavaşlama', 'ship'],
]
const KUVVET_TF: TF[] = [
  ['İtme ve çekme birer kuvvettir.', true, 'Kuvvet, itme ya da çekme olarak uygulanır.'],
  ['Kuvvet, duran bir cismi harekete geçirebilir.', true, 'Duran topa vurunca top hareket eder.'],
  ['Kuvvet uygulanan her cisim mutlaka şekil değiştirir.', false, 'Bazı cisimler yalnızca hareket eder, şekli değişmez.'],
  ['Hareket eden bir cisim kuvvetle durdurulabilir.', true, 'Kaleci topu tutarak durdurur.'],
  ['Sünger sıkılınca şekli değişir.', true, 'Kuvvet süngerin şeklini değiştirir.'],
  ['Kuvvet cisimlerin yönünü değiştiremez.', false, 'Raket topun yönünü değiştirir.'],
  ['Hareket yönünde itilen araba yavaşlar.', false, 'Hareket yönünde itilen cisim hızlanır.'],
  ['Bir cismi kendimize yaklaştırmak için çekme kuvveti uygularız.', true, 'Çekmeceyi açarken çekeriz.'],
]
/* --- FB.4.3.2 Mıknatıslar --- */
const CEKER_BINS: SortQ['bins'] = [
  { id: 'ceker', label: 'Mıknatıs çeker', img: 'magnet', color: '#ef4444' },
  { id: 'cekmez', label: 'Mıknatıs çekmez', img: 'thumbsdown', color: '#64748b' },
]
const CEKER_ITEMS: SortQ['items'] = [
  { label: 'Demir çivi', img: 'tools', bin: 'ceker' },
  { label: 'Ataş', img: 'paperclip', bin: 'ceker' },
  { label: 'Toplu iğne', img: 'paperclip', bin: 'ceker' },
  { label: 'Demir tozu', img: 'magnet', bin: 'ceker' },
  { label: 'Dikiş iğnesi', img: 'scissors', bin: 'ceker' },
  { label: 'Demir vida', img: 'gear', bin: 'ceker' },
  { label: 'Plastik kaşık', img: 'forkplate', bin: 'cekmez' },
  { label: 'Tahta kalem', img: 'pencil', bin: 'cekmez' },
  { label: 'Cam bardak', img: 'glass', bin: 'cekmez' },
  { label: 'Silgi', img: 'crayon', bin: 'cekmez' },
  { label: 'Altın yüzük', img: 'crown', bin: 'cekmez' },
  { label: 'Bakır tel', img: 'plug', bin: 'cekmez' },
  { label: 'Kâğıt', img: 'memo', bin: 'cekmez' },
]
const MIKNATIS_Q: Q[] = [
  { q: 'Mıknatısın uç kısımlarına ne ad verilir?', a: 'Kutup', w: ['Köşe', 'Kenar', 'Tepe'], ex: 'Mıknatısın iki ucuna kutup denir.', img: 'magnet' },
  { q: 'Bir mıknatısın kaç kutbu vardır?', a: 'İki', w: ['Bir', 'Üç', 'Dört'], ex: 'Mıknatısın N ve S olmak üzere iki kutbu vardır.', img: 'magnet' },
  { q: 'İki mıknatısın aynı kutupları yaklaştırılırsa ne olur?', a: 'Birbirini iter', w: ['Birbirini çeker', 'Hiçbir şey olmaz', 'İkisi de erir'], ex: 'Aynı kutuplar birbirini iter.', img: 'magnet' },
  { q: 'Bir mıknatısın N kutbu, diğerinin S kutbuna yaklaşırsa ne olur?', a: 'Birbirini çeker', w: ['Birbirini iter', 'Kutuplar kaybolur', 'Renk değiştirir'], ex: 'Zıt kutuplar birbirini çeker.', img: 'magnet' },
  { q: 'Doğada bulunan mıknatıs taşına ne denir?', a: 'Manyetit', w: ['Grafit', 'Mermer', 'Kuvars'], ex: 'Manyetit, mıknatıs özelliği olan doğal bir taştır.', img: 'rock' },
  { q: 'Mıknatısların itme ve çekme özelliğiyle çalışan hızlı tren hangisidir?', a: 'Maglev treni', w: ['Kara tren', 'Tramvay', 'Teleferik'], ex: 'Maglev treni mıknatısların itme ve çekmesinden yararlanır.', img: 'train' },
  { q: 'Mıknatıs aşağıdaki maddelerden hangisini çeker?', a: 'Demir', w: ['Altın', 'Bakır', 'Alüminyum'], ex: 'Mıknatıs demir, nikel ve kobaltı çeker.', img: 'tools' },
  { q: 'Yön bulmamızı sağlayan mıknatıslı araç hangisidir?', a: 'Pusula', w: ['Termometre', 'Terazi', 'Büyüteç'], ex: 'Pusula, mıknatısın en eski kullanım alanlarındandır.', img: 'compass' },
  { q: 'Mıknatıs ataşı dokunmadan çekebilir. Bu bize neyi gösterir?', a: 'Mıknatıs kuvveti temas gerektirmez', w: ['Ataş canlıdır', 'Mıknatıs yapışkandır', 'Hava ataşı iter'], ex: 'Mıknatısın uyguladığı kuvvet temas gerektirmeyen bir kuvvettir.', img: 'paperclip' },
]
const KUTUP_P: P[] = [
  ['N kutbu', 'Kuzeyi gösteren uç', 'magnet'],
  ['S kutbu', 'Güneyi gösteren uç', 'magnet'],
  ['N ile N', 'Birbirini iter'],
  ['N ile S', 'Birbirini çeker'],
  ['Manyetit', 'Doğal mıknatıs taşı', 'rock'],
  ['Pusula', 'Yön bulmaya yarar', 'compass'],
  ['Maglev', 'Mıknatısla çalışan tren', 'train'],
]
const KULLANIM_HIT = ['Pusula', 'Buzdolabı kapağı', 'Hoparlör', 'Maglev treni', 'Banka kartı şeridi', 'Hurda vinci', 'Kapı zili']
const KULLANIM_WRONG = ['Tahta cetvel', 'Cam bardak', 'Silgi', 'Yün atkı', 'Kâğıt uçak', 'Plastik tarak']
const KULLANIM_IMG: Record<string, string> = { Pusula: 'compass', Hoparlör: 'speaker', 'Maglev treni': 'train', 'Kapı zili': 'bell', 'Tahta cetvel': 'ruler', 'Cam bardak': 'glass', 'Kâğıt uçak': 'airplane' }
const TEMAS_BINS: SortQ['bins'] = [
  { id: 'temas', label: 'Temas gerektirir', img: 'hand', color: '#f59e0b' },
  { id: 'temassiz', label: 'Temas gerektirmez', img: 'magnet', color: '#ef4444' },
]
const TEMAS_ITEMS: SortQ['items'] = [
  { label: 'Topa ayakla vurmak', img: 'ball', bin: 'temas' },
  { label: 'Kapıyı elle itmek', img: 'hand', bin: 'temas' },
  { label: 'Hamuru yoğurmak', img: 'cook', bin: 'temas' },
  { label: 'Oyuncak arabayı iple çekmek', img: 'car', bin: 'temas' },
  { label: 'Sırt çantasını kaldırmak', img: 'backpack', bin: 'temas' },
  { label: 'Mıknatısın ataşı uzaktan çekmesi', img: 'paperclip', bin: 'temassiz' },
  { label: 'Pusula iğnesinin dönmesi', img: 'compass', bin: 'temassiz' },
  { label: 'İki mıknatısın birbirini itmesi', img: 'magnet', bin: 'temassiz' },
  { label: 'Mıknatısın çiviyi kâğıt arkasından çekmesi', img: 'memo', bin: 'temassiz' },
  { label: 'Mıknatısın demir tozunu toplaması', img: 'magnet', bin: 'temassiz' },
]
const MIKNATIS_O: O[] = [
  { q: '“Mıknatıs neyi çeker?” deneyini sırala (bir büyüğün yardımıyla).', s: ['Malzemeleri masaya diz', 'Tahminini deftere yaz', 'Mıknatısı her birine yaklaştır', 'Çekilenleri ve çekilmeyenleri ayır', 'Sonucu tabloya yaz'], ex: 'Önce tahmin eder, sonra dener ve sonucu kaydederiz.', img: 'magnet' },
  { q: 'Futbol sahasında topun başına gelenleri sırala.', s: ['Top yerde duruyor', 'Oyuncu vurur, top harekete geçer', 'Top çimde yavaşlar', 'Başka oyuncu vurur, top yön değiştirir', 'Kaleci tutar, top durur'], ex: 'Kuvvet cismi hareket ettirir, yavaşlatır, yönünü değiştirir ve durdurur.', img: 'ball' },
]
const MIKNATIS_TF: TF[] = [
  ['Mıknatıs bütün metalleri çeker.', false, 'Demir, nikel ve kobaltı çeker; altın, bakır ve alüminyumu çekmez.'],
  ['Mıknatısın N ve S olmak üzere iki kutbu vardır.', true, 'N kuzey, S güney kutbudur.'],
  ['Aynı kutuplar birbirini çeker.', false, 'Aynı kutuplar iter, zıt kutuplar çeker.'],
  ['Mıknatıs demiri dokunmadan da çekebilir.', true, 'Mıknatıs kuvveti temas gerektirmez.'],
  ['Pusulanın içinde mıknatıslı bir iğne vardır.', true, 'Pusula iğnesi hep kuzey-güney yönünü gösterir.'],
  ['Mıknatıs tahtayı ve plastiği çeker.', false, 'Tahta, plastik, cam ve kâğıt mıknatısla çekilmez.'],
  ['Hurdalıkta demir atıklar mıknatısla ayrılabilir.', true, 'Büyük mıknatıslı vinçler demir hurdaları toplar.'],
  ['Mıknatıs nikel ve kobaltı da çeker.', true, 'Mıknatıs demir, nikel ve kobaltı çeker.'],
  ['Küçük mıknatısları ağzımıza almayız.', true, 'Mıknatıs yutmak çok tehlikelidir; asla ağza alınmaz.'],
]

/* ================================================================================================
 * 4. ÜNİTE · MADDENİN ÖZELLİKLERİ
 * ================================================================================================ */
/* --- FB.4.4.1 Maddeyi niteleyen özellikler --- */
const MADDE_HIT = ['Hava', 'Su', 'Taş', 'Süt', 'Kalem', 'Tahta', 'Demir']
const MADDE_WRONG = ['Işık', 'Ses', 'Isı', 'Gölge', 'Sevgi', 'Rüya', 'Düşünce']
const MADDE_IMG: Record<string, string> = { Su: 'water2', Taş: 'rock', Süt: 'milk', Kalem: 'pencil', Tahta: 'wood', Işık: 'bulb', Ses: 'speaker', Isı: 'fire', Sevgi: 'heart' }
const YUZME_BINS: SortQ['bins'] = [
  { id: 'yuzer', label: 'Suda yüzer', img: 'duck', color: '#3b82f6' },
  { id: 'batar', label: 'Suda batar', img: 'rock', color: '#64748b' },
]
const YUZME_ITEMS: SortQ['items'] = [
  { label: 'Tahta parçası', img: 'wood', bin: 'yuzer' },
  { label: 'Plastik top', img: 'ball', bin: 'yuzer' },
  { label: 'Mantar tıpa', img: 'bottle', bin: 'yuzer' },
  { label: 'Kuru yaprak', img: 'fallenleaf', bin: 'yuzer' },
  { label: 'Kapağı kapalı boş şişe', img: 'bottle', bin: 'yuzer' },
  { label: 'Taş', img: 'rock', bin: 'batar' },
  { label: 'Demir çivi', img: 'tools', bin: 'batar' },
  { label: 'Madenî para', img: 'coin', bin: 'batar' },
  { label: 'Cam bilye', img: 'gem', bin: 'batar' },
  { label: 'Metal anahtar', img: 'key', bin: 'batar' },
]
const EMME_BINS: SortQ['bins'] = [
  { id: 'emer', label: 'Suyu emer', img: 'sponge', color: '#f59e0b' },
  { id: 'emmez', label: 'Suyu emmez', img: 'umbrella', color: '#3b82f6' },
]
const EMME_ITEMS: SortQ['items'] = [
  { label: 'Sünger', img: 'sponge', bin: 'emer' },
  { label: 'Havlu', img: 'shower', bin: 'emer' },
  { label: 'Kâğıt peçete', img: 'toiletpaper', bin: 'emer' },
  { label: 'Pamuk', img: 'cloud', bin: 'emer' },
  { label: 'Pamuklu tişört', img: 'tshirt', bin: 'emer' },
  { label: 'Yağmurluk', img: 'rain', bin: 'emmez' },
  { label: 'Şemsiye', img: 'umbrella', bin: 'emmez' },
  { label: 'Plastik poşet', img: 'package', bin: 'emmez' },
  { label: 'Cam bardak', img: 'glass', bin: 'emmez' },
  { label: 'Lastik çizme', img: 'shoe', bin: 'emmez' },
]
/* --- FB.4.4.2 Kütle ve hacim ölçme --- */
const OLCME_Q: Q[] = [
  { q: 'Katı bir maddenin kütlesini hangi araçla ölçeriz?', a: 'Eşit kollu terazi', w: ['Dereceli silindir', 'Termometre', 'Cetvel'], ex: 'Kütle terazi ile ölçülür.', img: 'balance' },
  { q: 'Sıvıların hacmini ölçmek için hangi araç kullanılır?', a: 'Dereceli kap', w: ['Terazi', 'Termometre', 'Pusula'], ex: 'Dereceli kap (dereceli silindir) hacmi ölçer.', img: 'testtube' },
  { q: '1 kilogram kaç gramdır?', a: '1000', w: ['10', '100', '500'], ex: '1 kilogram 1000 gramdır.', img: 'scale' },
  { q: 'Boş kavanoz 200 g, bal dolu kavanoz 700 g geliyor. Balın net kütlesi kaç gramdır?', a: '500', w: ['900', '700', '200'], ex: 'Net kütle = brüt kütle − dara: 700 − 200 = 500 g.', img: 'honey' },
  { q: 'Dereceli kapta 40 mL su var. Taş atılınca su 70 mL’ye yükseliyor. Taşın hacmi kaç mL’dir?', a: '30', w: ['110', '70', '40'], ex: '70 − 40 = 30 mL. Su, taşın hacmi kadar yükselir.', img: 'rock' },
  { q: 'Boş kabın kütlesine ne ad verilir?', a: 'Dara', w: ['Brüt kütle', 'Net kütle', 'Hacim'], ex: 'Dara, boş kabın kütlesidir.', img: 'jar' },
  { q: 'Kap ile içindeki maddenin toplam kütlesine ne denir?', a: 'Brüt kütle', w: ['Dara', 'Net kütle', 'Sıcaklık'], ex: 'Brüt kütle = dara + net kütle.', img: 'scale' },
  { q: 'Darası 100 g olan kaba 400 g pirinç konuyor. Brüt kütle kaç gramdır?', a: '500', w: ['300', '400', '100'], ex: '100 + 400 = 500 g.', img: 'bowl' },
  { q: 'Sıvıların hacmi hangi birimle ölçülür?', a: 'Litre ve mililitre', w: ['Kilogram', 'Metre', 'Santigrat derece'], ex: 'Hacim litre (L) ve mililitre (mL) ile ölçülür.', img: 'milk' },
]
const OLCME_P: P[] = [
  ['Eşit kollu terazi', 'Kütleyi ölçer', 'balance'],
  ['Dereceli silindir', 'Sıvının hacmini ölçer', 'testtube'],
  ['Termometre', 'Sıcaklığı ölçer', 'thermometer'],
  ['Dara', 'Boş kabın kütlesi', 'jar'],
  ['Brüt kütle', 'Kap ve maddenin toplam kütlesi', 'scale'],
  ['Net kütle', 'Yalnızca maddenin kütlesi', 'honey'],
  ['Kilogram', '1000 gram', 'numbers'],
  ['Hacim', 'Maddenin kapladığı yer', 'package'],
]
const OLCME_O: O[] = [
  { q: 'Bir taşın hacmini dereceli kapla ölçme adımlarını sırala.', s: ['Dereceli kaba su koy', 'Su seviyesini oku ve yaz', 'Taşı yavaşça suya bırak', 'Yeni seviyeyi oku', 'İki değerin farkını bul'], ex: 'Su, taşın hacmi kadar yükselir.', img: 'testtube' },
  { q: 'Bir sıvının net kütlesini bulma adımlarını sırala.', s: ['Boş kabı tart (dara)', 'Sıvıyı kaba koy', 'Dolu kabı tart (brüt kütle)', 'Brüt kütleden darayı çıkar', 'Net kütleyi yaz'], ex: 'Net kütle = brüt kütle − dara.', img: 'balance' },
  { q: 'Bir buz parçasının yolculuğunu sırala.', s: ['Buz buzluktan çıkarılır', 'Ortamdan ısı alır', 'Eriyip suya dönüşür', 'Su ısınmaya devam eder', 'Buharlaşıp havaya karışır'], ex: 'Madde ısı alınca erir, sonra buharlaşır.', img: 'ice' },
]
/* --- FB.4.4.3 Maddenin hâlleri --- */
const HAL_BINS: SortQ['bins'] = [
  { id: 'kati', label: 'Katı', img: 'rock', color: '#8d6e63' },
  { id: 'sivi', label: 'Sıvı', img: 'droplet', color: '#3b82f6' },
  { id: 'gaz', label: 'Gaz', img: 'cloud', color: '#94a3b8' },
]
const HAL_ITEMS: SortQ['items'] = [
  { label: 'Taş', img: 'rock', bin: 'kati' },
  { label: 'Kalem', img: 'pencil', bin: 'kati' },
  { label: 'Buz', img: 'ice', bin: 'kati' },
  { label: 'Demir çivi', img: 'tools', bin: 'kati' },
  { label: 'Tahta masa', img: 'wood', bin: 'kati' },
  { label: 'Su', img: 'water2', bin: 'sivi' },
  { label: 'Süt', img: 'milk', bin: 'sivi' },
  { label: 'Zeytinyağı', img: 'bottle', bin: 'sivi' },
  { label: 'Meyve suyu', img: 'glass', bin: 'sivi' },
  { label: 'Kolonya', img: 'bottle', bin: 'sivi' },
  { label: 'Hava', img: 'cloud', bin: 'gaz' },
  { label: 'Su buharı', img: 'teapot', bin: 'gaz' },
  { label: 'Balonun içindeki hava', img: 'balloon', bin: 'gaz' },
  { label: 'Doğal gaz', img: 'fire', bin: 'gaz' },
  { label: 'Soluduğumuz oksijen', img: 'nose', bin: 'gaz' },
]
const HAL_Q: Q[] = [
  { q: 'Belirli bir şekli olan, kaptan kaba şekli değişmeyen madde hangi hâldedir?', a: 'Katı', w: ['Sıvı', 'Gaz', 'Buhar'], ex: 'Katıların belirli bir şekli vardır.', img: 'rock' },
  { q: 'Konulduğu kabın şeklini alan ve akabilen madde hangi hâldedir?', a: 'Sıvı', w: ['Katı', 'Gaz', 'Toz'], ex: 'Sıvılar akışkandır, kabın şeklini alır.', img: 'glass' },
  { q: 'Bulunduğu ortama yayılan ve sıkıştırılabilen madde hangi hâldedir?', a: 'Gaz', w: ['Katı', 'Sıvı', 'Buz'], ex: 'Gazlar bulundukları kabı doldurur ve sıkıştırılabilir.', img: 'balloon' },
  { q: 'Mutfaktaki yemek kokusunun salona kadar gelmesi gazların hangi özelliğidir?', a: 'Ortama yayılması', w: ['Şeklinin belli olması', 'Suda batması', 'Elle tutulması'], ex: 'Gazlar bulundukları ortama yayılır.', img: 'nose' },
  { q: 'Kütlesi ve hacmi olan her şeye ne denir?', a: 'Madde', w: ['Işık', 'Ses', 'Isı'], ex: 'Madde yer kaplar ve kütlesi vardır.', img: 'package' },
  { q: 'Su bardaktan sürahiye boşaltılınca hangisi değişir?', a: 'Şekli', w: ['Kütlesi', 'Hacmi', 'Rengi'], ex: 'Sıvı, konulduğu kabın şeklini alır; miktarı değişmez.', img: 'water2' },
  { q: 'Hangisi sıvı maddelerin özelliği değildir?', a: 'Belirli bir şekli vardır', w: ['Akışkandır', 'Kabının şeklini alır', 'Dökülebilir'], ex: 'Sıvıların belirli bir şekli yoktur.', img: 'droplet' },
  { q: 'Şişirilmiş balonu sıkınca küçülmesi, içindeki gazın hangi özelliğini gösterir?', a: 'Sıkıştırılabilmesi', w: ['Akmaması', 'Görünür olması', 'Donması'], ex: 'Gazlar sıkıştırılabilir.', img: 'balloon' },
  { q: 'Buz, su ve su buharı için hangisi doğrudur?', a: 'Aynı maddenin üç hâlidir', w: ['Üç ayrı maddedir', 'Hepsi katıdır', 'Hepsi gazdır'], ex: 'Su; katı (buz), sıvı (su) ve gaz (su buharı) hâlinde bulunur.', img: 'ice' },
]
/* --- FB.4.4.4 Maddenin ısı etkisiyle değişimi --- */
const DEGISIM_P: P[] = [
  ['Erime', 'Katının sıvıya dönüşmesi', 'icecream'],
  ['Donma', 'Sıvının katıya dönüşmesi', 'snowflake'],
  ['Buharlaşma', 'Sıvının gaza dönüşmesi', 'teapot'],
  ['Isınma', 'Isı alınca sıcaklığın artması', 'fire'],
  ['Soğuma', 'Isı verince sıcaklığın düşmesi', 'thermometer2'],
  ['Buz', 'Suyun katı hâli', 'ice'],
  ['Su buharı', 'Suyun gaz hâli', 'cloud'],
]
const ISI_BINS: SortQ['bins'] = [
  { id: 'alir', label: 'Isı alır', img: 'fire', color: '#ef4444' },
  { id: 'verir', label: 'Isı verir', img: 'snowflake', color: '#3b82f6' },
]
const ISI_ITEMS: SortQ['items'] = [
  { label: 'Avuçta eriyen buz', img: 'ice', bin: 'alir' },
  { label: 'Güneşte kuruyan çamaşır', img: 'tshirt', bin: 'alir' },
  { label: 'Tavada eriyen tereyağı', img: 'cook', bin: 'alir' },
  { label: 'Ocakta ısınan çorba', img: 'bowl', bin: 'alir' },
  { label: 'Kuruyan su birikintisi', img: 'sun', bin: 'alir' },
  { label: 'Buzlukta donan su', img: 'snowflake', bin: 'verir' },
  { label: 'Bardakta soğuyan çay', img: 'teapot', bin: 'verir' },
  { label: 'Buzdolabına konan süt', img: 'milk', bin: 'verir' },
  { label: 'Kışın donan göl', img: 'snowman', bin: 'verir' },
  { label: 'Kalıpta katılaşan çikolata', img: 'chocolate', bin: 'verir' },
]
/* --- FB.4.4.5 Saf madde ve karışım --- */
const SAF_BINS: SortQ['bins'] = [
  { id: 'saf', label: 'Saf madde', img: 'gem', color: '#14b8a6' },
  { id: 'karisim', label: 'Karışım', img: 'salad', color: '#f59e0b' },
]
const SAF_ITEMS: SortQ['items'] = [
  { label: 'Saf su', img: 'droplet', bin: 'saf' },
  { label: 'Şeker', img: 'candy2', bin: 'saf' },
  { label: 'Tuz', img: 'jar', bin: 'saf' },
  { label: 'Altın', img: 'crown', bin: 'saf' },
  { label: 'Demir', img: 'tools', bin: 'saf' },
  { label: 'Ayran', img: 'glass', bin: 'karisim' },
  { label: 'Limonata', img: 'lemon', bin: 'karisim' },
  { label: 'Salata', img: 'salad', bin: 'karisim' },
  { label: 'Tuzlu su', img: 'water2', bin: 'karisim' },
  { label: 'Çorba', img: 'bowl', bin: 'karisim' },
  { label: 'Kuruyemiş tabağı', img: 'plate', bin: 'karisim' },
]
const AYIRMA_Q: Q[] = [
  { q: 'Un ile kepeği ayırmak için hangi yöntem kullanılır?', a: 'Eleme', w: ['Süzme', 'Mıknatısla ayırma', 'Dondurma'], ex: 'Tane büyüklüğü farklı katılar elenerek ayrılır.', img: 'wheat' },
  { q: 'Haşlanmış makarnayı suyundan ayırmak için ne yapılır?', a: 'Süzülür', w: ['Elenir', 'Mıknatıs tutulur', 'Dondurulur'], ex: 'Katı, sıvıdan süzülerek ayrılır. Sıcak suyu bir büyüğümüz süzer.', img: 'bowl' },
  { q: 'Kum ile demir tozu karışımını ayırmanın en kolay yolu hangisidir?', a: 'Mıknatısla ayırma', w: ['Süzme', 'Elle tek tek toplama', 'Üfleme'], ex: 'Mıknatıs demir tozunu çeker, kum geride kalır.', img: 'magnet' },
  { q: 'Çay bardağa konurken çay yaprakları hangi araçla ayrılır?', a: 'Süzgeç', w: ['Mıknatıs', 'Terazi', 'Termometre'], ex: 'Süzgeç çay yapraklarını tutar, çay geçer.', img: 'teapot' },
  { q: 'İnşaatta iri çakılı ince kumdan ayırmak için hangi araç kullanılır?', a: 'Elek', w: ['Süzgeç kâğıdı', 'Mıknatıs', 'Huni'], ex: 'İnce kum elekten geçer, çakıl üstte kalır.', img: 'construction' },
  { q: 'Eleme yöntemi karışımdaki maddelerin hangi farkından yararlanır?', a: 'Tane büyüklüğü', w: ['Renk', 'Koku', 'Sıcaklık'], ex: 'Küçük taneler eleğin deliklerinden geçer.', img: 'magnifier' },
  { q: 'Talaş ile kum karışımı suya atılırsa hangisi olur?', a: 'Talaş yüzer, kum batar', w: ['İkisi de yüzer', 'İkisi de batar', 'Kum yüzer, talaş batar'], ex: 'Yüzen ve batan maddeler suyla ayrılabilir.', img: 'wood' },
  { q: 'Toplu iğneler pirincin içine döküldü. Güvenli ve kolay ayırma yolu hangisidir?', a: 'Mıknatıs gezdirmek', w: ['Elle karıştırmak', 'Suya dökmek', 'Üfleyerek ayırmak'], ex: 'Mıknatıs iğneleri toplar; elimize batmaz.', img: 'magnet' },
  { q: 'Birden çok maddenin kendi özelliğini kaybetmeden bir araya gelmesiyle ne oluşur?', a: 'Karışım', w: ['Saf madde', 'Mineral', 'Kütle'], ex: 'Ayran; su, yoğurt ve tuzun karışımıdır.', img: 'salad' },
]
const MADDE_TF: TF[] = [
  ['Katıların belirli bir şekli vardır.', true, 'Taş, kalem gibi katıların şekli bellidir.'],
  ['Gazların kütlesi yoktur.', false, 'Gazlar da maddedir; kütlesi ve hacmi vardır.'],
  ['Buz ısı alınca erir.', true, 'Katının ısı alarak sıvıya dönüşmesi erimedir.'],
  ['Su ısı verince buharlaşır.', false, 'Su ısı alınca buharlaşır, ısı verince donar.'],
  ['Ayran bir karışımdır.', true, 'Ayran su, yoğurt ve tuzdan oluşur.'],
  ['Sıcaklık termometre ile ölçülür.', true, 'Sıcaklığın birimi santigrat derecedir (°C).'],
  ['Net kütle, brüt kütleye dara eklenerek bulunur.', false, 'Net kütle için brüt kütleden dara çıkarılır.'],
  ['Tahta parçası suda yüzer.', true, 'Tahta yüzer; taş ve metal batar.'],
  ['Işık ve ses birer maddedir.', false, 'Işık ve sesin kütlesi ve hacmi yoktur; madde değildir.'],
]

/* ================================================================================================
 * 5. ÜNİTE · AYDINLATMA VE SES TEKNOLOJİLERİ
 * ================================================================================================ */
/* --- FB.4.5.1 Aydınlatma teknolojileri --- */
const DONEM_BINS: SortQ['bins'] = [
  { id: 'gecmis', label: 'Geçmişte', img: 'candle', color: '#b45309' },
  { id: 'bugun', label: 'Günümüzde', img: 'bulb', color: '#f5b301' },
]
const DONEM_ITEMS: SortQ['items'] = [
  { label: 'Meşale', img: 'fire', bin: 'gecmis' },
  { label: 'Kandil', img: 'candle', bin: 'gecmis' },
  { label: 'Mum', img: 'candle', bin: 'gecmis' },
  { label: 'Gaz lambası', img: 'fire', bin: 'gecmis' },
  { label: 'Lüks lambası', img: 'glowstar', bin: 'gecmis' },
  { label: 'LED lamba', img: 'bulb2', bin: 'bugun' },
  { label: 'Floresan lamba', img: 'bulb', bin: 'bugun' },
  { label: 'El feneri', img: 'battery', bin: 'bugun' },
  { label: 'Masa lambası', img: 'bulb', bin: 'bugun' },
  { label: 'Telefon ışığı', img: 'phone', bin: 'bugun' },
]
/** sepet: araç adları yerine özellikler (aydınlatma sorularıyla aynı adları dönmesin) */
const DONEM_OZELLIK_ITEMS: SortQ['items'] = [
  { label: 'Ateşle yanar', img: 'fire', bin: 'gecmis' },
  { label: 'Yağ ve fitille yanar', img: 'candle', bin: 'gecmis' },
  { label: 'İs ve duman çıkarır', img: 'cloud', bin: 'gecmis' },
  { label: 'Rüzgârda sönebilir', img: 'candle', bin: 'gecmis' },
  { label: 'Kibritle yakılır', img: 'fire', bin: 'gecmis' },
  { label: 'Elektrikle çalışır', img: 'plug', bin: 'bugun' },
  { label: 'Düğmeyle açılır', img: 'bulb', bin: 'bugun' },
  { label: 'Pille çalışabilir', img: 'battery', bin: 'bugun' },
  { label: 'Duman çıkarmaz', img: 'bulb2', bin: 'bugun' },
  { label: 'Uzaktan kumandayla açılabilir', img: 'zap', bin: 'bugun' },
]
const AYDIN_P: P[] = [
  ['Meşale', 'Ucunda ateş yanan sopa', 'fire'],
  ['Kandil', 'Yağ ile yanan eski lamba', 'candle'],
  ['Mum', 'Fitili yanarak ışık verir', 'candle'],
  ['Gaz lambası', 'Gaz yağı ile yanar', 'fire'],
  ['Akkor ampul', 'Edison’ın geliştirdiği lamba', 'bulb'],
  ['LED lamba', 'En tasarruflu, uzun ömürlü', 'bulb2'],
  ['Floresan', 'Uzun tüp biçimli lamba', 'zap'],
  ['El feneri', 'Pille çalışan taşınır ışık', 'battery'],
]
const TUNEL_O: O[] = [
  { q: 'Aydınlatma araçlarını eskiden yeniye sırala.', s: ['Meşale', 'Gaz lambası', 'Akkor ampul', 'Floresan lamba', 'LED lamba'], ex: 'Aydınlatma teknolojisi ateşten LED’e doğru gelişti.', img: 'bulb' },
  { q: 'Ses kaydetme ve dinleme araçlarını eskiden yeniye sırala.', s: ['Fonograf', 'Gramofon', 'Kasetçalar', 'Dijital müzik çalar'], ex: 'Ses teknolojisi de zamanla gelişti.', img: 'music' },
]
const AYDIN_Q: Q[] = [
  { q: 'Ampulü geliştirerek aydınlatmada çığır açan mucit kimdir?', a: 'Thomas Edison', w: ['Graham Bell', 'Mimar Sinan', 'Piri Reis'], ex: 'Edison binlerce deneme sonunda ampulü geliştirdi.', img: 'bulb' },
  { q: 'Hangisi en tasarruflu ve uzun ömürlü lambadır?', a: 'LED lamba', w: ['Akkor ampul', 'Gaz lambası', 'Mum'], ex: 'LED lambalar az elektrik harcar, uzun süre dayanır.', img: 'bulb2' },
  { q: 'Elektrik yokken insanlar hangisiyle aydınlanırdı?', a: 'Kandil', w: ['LED lamba', 'Floresan lamba', 'El feneri'], ex: 'Geçmişte meşale, kandil, mum ve gaz lambası kullanılırdı.', img: 'candle' },
  { q: 'Sağ eliyle yazan biri için masa lambası nerede durmalıdır?', a: 'Sol tarafta', w: ['Sağ tarafta', 'Tam arkada', 'Gözünün önünde'], ex: 'Işık soldan gelirse elin gölgesi yazının üstüne düşmez.', img: 'pencil' },
  { q: 'Sol eliyle yazan biri için ışık hangi yönden gelmelidir?', a: 'Sağdan', w: ['Soldan', 'Arkadan', 'Tam karşıdan'], ex: 'Işık, yazan elin karşı tarafından gelmelidir.', img: 'hand' },
  { q: 'Gündüz ders çalışırken en uygun aydınlatma hangisidir?', a: 'Gün ışığı', w: ['Mum ışığı', 'Televizyon ışığı', 'El feneri'], ex: 'Gün ışığı hem göz dostu hem de bedavadır.', img: 'sun' },
  { q: 'Yetersiz ışıkta uzun süre kitap okumak en çok neyi yorar?', a: 'Gözlerimizi', w: ['Kulaklarımızı', 'Dişlerimizi', 'Saçlarımızı'], ex: 'Uygun aydınlatma göz sağlığımızı korur.', img: 'eye' },
  { q: 'Uygun aydınlatma için hangisi doğrudur?', a: 'Işık ne az ne çok, yeterli olmalı', w: ['Işık göze doğru tutulmalı', 'Oda hep loş olmalı', 'Bütün lambalar hep yanmalı'], ex: 'Uygun aydınlatma: yeterli, doğru yönde ve tasarruflu ışık.', img: 'bulb' },
  { q: 'Akkor ampulden sonra, LED’den önce yaygınlaşan lamba hangisidir?', a: 'Floresan lamba', w: ['Meşale', 'Kandil', 'Gaz lambası'], ex: 'Sıra: akkor ampul, floresan lamba, LED lamba.', img: 'zap' },
]
/* --- FB.4.5.2 Uygun aydınlatma --- */
const UYGUN_BINS: SortQ['bins'] = [
  { id: 'uygun', label: 'Uygun aydınlatma', img: 'thumbsup', color: '#22c55e' },
  { id: 'degil', label: 'Uygun değil', img: 'thumbsdown', color: '#ef4444' },
]
const UYGUN_ITEMS: SortQ['items'] = [
  { label: 'Ders çalışırken masa lambası yakmak', img: 'bulb', bin: 'uygun' },
  { label: 'Gündüz perdeyi açıp gün ışığı kullanmak', img: 'sun', bin: 'uygun' },
  { label: 'Sağ elle yazarken ışığı soldan almak', img: 'pencil', bin: 'uygun' },
  { label: 'Çıkarken odanın ışığını kapatmak', img: 'house', bin: 'uygun' },
  { label: 'Tasarruflu LED lamba seçmek', img: 'bulb2', bin: 'uygun' },
  { label: 'Loş ışıkta kitap okumak', img: 'book', bin: 'degil' },
  { label: 'Göz kamaştıran ışığa bakmak', img: 'eye', bin: 'degil' },
  { label: 'Karanlık odada ekrana bakmak', img: 'television', bin: 'degil' },
  { label: 'Boş odada lambayı açık bırakmak', img: 'zap', bin: 'degil' },
  { label: 'Feneri arkadaşının gözüne tutmak', img: 'battery', bin: 'degil' },
]
/* --- FB.4.5.3 Işık kirliliği --- */
const ISIKKIR_Q: Q[] = [
  { q: 'Işığın yanlış yerde, yanlış yönde ve gereğinden fazla kullanılmasına ne denir?', a: 'Işık kirliliği', w: ['Ses kirliliği', 'Hava kirliliği', 'Su kirliliği'], ex: 'Gereksiz ve yanlış ışık kullanımı ışık kirliliğidir.', img: 'cityscape' },
  { q: 'Şehir merkezinde geceleri yıldızların az görünmesinin nedeni nedir?', a: 'Şehrin fazla ışığı', w: ['Yıldızların sönmesi', 'Havanın soğuması', 'Ay’ın büyümesi'], ex: 'Işık kirliliği gökyüzünü aydınlatır, yıldızlar seçilmez.', img: 'star' },
  { q: 'Gözlemevleri neden şehirden uzak, yüksek yerlere kurulur?', a: 'Işık kirliliği az olduğu için', w: ['Yollar geniş olduğu için', 'Daha sıcak olduğu için', 'Market yakın olduğu için'], ex: 'Karanlık gökyüzünde gök cisimleri daha iyi gözlenir.', img: 'telescope' },
  { q: 'Işık kirliliği göçmen kuşları nasıl etkiler?', a: 'Yönlerini şaşırırlar', w: ['Daha hızlı uçarlar', 'Renkleri değişir', 'Daha güzel öterler'], ex: 'Fazla ışık göçmen kuşların yön bulmasını zorlaştırır.', img: 'bird' },
  { q: 'Sokak lambası ışığını nereye yöneltmelidir?', a: 'Yere, yola doğru', w: ['Gökyüzüne', 'Evlerin penceresine', 'Her yöne'], ex: 'Işık yalnızca aydınlatılacak yere yönelmelidir.', img: 'bulb' },
  { q: 'Hangisi ışık kirliliğini azaltır?', a: 'Gereksiz ışıkları söndürmek', w: ['Daha parlak lamba takmak', 'Projektörü göğe çevirmek', 'Tabelaları çoğaltmak'], ex: 'Işığı gerektiği kadar ve doğru yönde kullanırız.', img: 'thumbsup' },
  { q: 'Işık kirliliği en çok kimlerin gökyüzü çalışmalarını zorlaştırır?', a: 'Gök bilimcilerin', w: ['Diş hekimlerinin', 'Aşçıların', 'Terzilerin'], ex: 'Gök bilimciler gözlem için karanlık gökyüzüne ihtiyaç duyar.', img: 'milkyway' },
  { q: 'Gereğinden fazla ışık kullanmak ayrıca neye yol açar?', a: 'Enerji israfına', w: ['Su tasarrufuna', 'Temiz havaya', 'Yağmura'], ex: 'Boşa yanan ışık elektrik israfıdır.', img: 'zap' },
  { q: 'Gece boyu yanan güçlü ışıklar horozları nasıl etkileyebilir?', a: 'Yanlış zamanda öterler', w: ['Uçmaya başlarlar', 'Yüzmeyi öğrenirler', 'Renk değiştirirler'], ex: 'Işık kirliliği canlıların gece-gündüz düzenini bozar.', img: 'rooster' },
]
const KIRLILIK_BINS: SortQ['bins'] = [
  { id: 'yapar', label: 'Işık kirliliği yapar', img: 'cityscape', color: '#ef4444' },
  { id: 'onler', label: 'Işık kirliliğini önler', img: 'milkyway', color: '#22c55e' },
]
const KIRLILIK_ITEMS: SortQ['items'] = [
  { label: 'Gökyüzüne dönük projektör', bin: 'yapar' },
  { label: 'Gece boyu yanan reklam panosu', bin: 'yapar' },
  { label: 'Gereğinden parlak sokak lambası', bin: 'yapar' },
  { label: 'Boş bahçede sabaha dek yanan ışık', bin: 'yapar' },
  { label: 'Işığı her yöne saçan lamba', bin: 'yapar' },
  { label: 'Işığı yere yönelten sokak lambası', bin: 'onler' },
  { label: 'Gerektiği kadar ışık kullanmak', bin: 'onler' },
  { label: 'Hareket olunca yanan lamba', bin: 'onler' },
  { label: 'Gece tabela ışığını söndürmek', bin: 'onler' },
  { label: 'Lambaya siperlik takmak', bin: 'onler' },
]
/* --- FB.4.5.4 Ses teknolojileri --- */
const SESARAC_P: P[] = [
  ['Megafon', 'Sesi yükseltip uzağa iletir', 'speaker'],
  ['Stetoskop', 'Kalp atışını dinletir', 'stethoscope'],
  ['İşitme cihazı', 'Az duyanlara yardım eder', 'ear'],
  ['Telefon', 'Uzaktaki kişiyle konuşturur', 'telephone'],
  ['Fonograf', 'Sesi kaydedip dinletir', 'music'],
  ['Ultrason', 'Sesle iç organları görüntüler', 'hospital'],
  ['Mikrofon', 'Sahnede sesi güçlendirir', 'microphone'],
  ['Kulak koruyucu', 'Gürültüden korur', 'headphone'],
]
const SES_Q: Q[] = [
  { q: 'Telefonu icat eden bilim insanı kimdir?', a: 'Graham Bell', w: ['Thomas Edison', 'Mimar Sinan', 'Piri Reis'], ex: 'Telefonu Alexander Graham Bell icat etti.', img: 'telephone' },
  { q: 'Doktorların kalp ve akciğer seslerini dinlediği araç hangisidir?', a: 'Stetoskop', w: ['Megafon', 'Mikrofon', 'Hoparlör'], ex: 'Stetoskop vücudun içindeki sesleri duyulur yapar.', img: 'stethoscope' },
  { q: 'Sesi kaydedip yeniden dinleten fonografı kim icat etti?', a: 'Thomas Edison', w: ['Graham Bell', 'Cahit Arf', 'Ali Kuşçu'], ex: 'Fonograf, Edison’ın icatlarından biridir.', img: 'music' },
  { q: 'İnsanı rahatsız eden, yüksek ve düzensiz seslere ne denir?', a: 'Gürültü', w: ['Melodi', 'Fısıltı', 'Sessizlik'], ex: 'Gürültü ses kirliliğine yol açar.', img: 'siren' },
  { q: 'Uzun süre şiddetli sese maruz kalmak hangisine yol açabilir?', a: 'İşitme kaybına', w: ['Boy uzamasına', 'Göz renginin değişmesine', 'Diş çürümesine'], ex: 'Şiddetli ses kulağa zarar verir; baş ağrısı ve dikkat dağınıklığı yapar.', img: 'ear' },
  { q: 'Sesin dışarı yayılmasını önlemek için duvarların özel malzemeyle kaplanmasına ne denir?', a: 'Ses yalıtımı', w: ['Ses kaydı', 'Ses yükseltme', 'Ses kirliliği'], ex: 'Köpük, elyaf gibi malzemeler sesi yalıtır.', img: 'house' },
  { q: 'Çok gürültülü yerde çalışanlar kulaklarını nasıl korur?', a: 'Kulak koruyucu takarak', w: ['Bağırarak konuşarak', 'Müziği açarak', 'Megafon kullanarak'], ex: 'Kulak koruyucu, şiddetli sesin zararını azaltır.', img: 'headphone' },
  { q: 'Hangi araç ses dalgalarıyla iç organların görüntüsünü oluşturur?', a: 'Ultrason', w: ['Megafon', 'Gramofon', 'Telefon'], ex: 'Ultrason hastanelerde kullanılan bir ses teknolojisidir.', img: 'hospital' },
  { q: 'Kulaklıkla müzik dinlerken ses düzeyi nasıl olmalıdır?', a: 'Kısık', w: ['En yüksek', 'Kulağı acıtacak kadar', 'Dışarıdan duyulacak kadar'], ex: 'Yüksek ses kulağımıza zarar verir.', img: 'headphone' },
  { q: 'Plaktaki sesi dinlememizi sağlayan eski araç hangisidir?', a: 'Gramofon', w: ['Stetoskop', 'Megafon', 'Ultrason'], ex: 'Gramofon plakları çalar.', img: 'radio' },
]
const SIDDET_BINS: SortQ['bins'] = [
  { id: 'artar', label: 'Sesi güçlendirir', img: 'speaker', color: '#f59e0b' },
  { id: 'azalir', label: 'Gürültüyü azaltır', img: 'shush', color: '#22c55e' },
]
const SIDDET_ITEMS: SortQ['items'] = [
  { label: 'Megafon', img: 'speaker', bin: 'artar' },
  { label: 'Mikrofon', img: 'microphone', bin: 'artar' },
  { label: 'Hoparlör', img: 'speaker', bin: 'artar' },
  { label: 'İşitme cihazı', img: 'ear', bin: 'artar' },
  { label: 'Konser ses sistemi', img: 'guitar', bin: 'artar' },
  { label: 'Kulak koruyucu', img: 'headphone', bin: 'azalir' },
  { label: 'Ses yalıtım köpüğü', img: 'sponge', bin: 'azalir' },
  { label: 'Çift camlı pencere', img: 'house', bin: 'azalir' },
  { label: 'Kalın perde ve halı', img: 'bed', bin: 'azalir' },
  { label: 'Yol kenarına dikilen ağaçlar', img: 'tree', bin: 'azalir' },
]
/* --- FB.4.5.5 Ses kirliliği --- */
const GURULTU_HIT = ['Kısık sesle müzik', 'Yalıtımlı pencere', 'Ağaç dikmek', 'Kornaya az basmak', 'Alçak sesle konuşmak', 'Kulak koruyucu takmak']
const GURULTU_WRONG = ['Gece yüksek müzik', 'Sürekli korna çalmak', 'Bağırarak konuşmak', 'Sonuna dek açık TV', 'Gece matkap kullanmak', 'Egzozu bozuk motor']
const TEKNO_TF: TF[] = [
  ['Mum ve kandil günümüzde en çok kullanılan aydınlatma araçlarıdır.', false, 'Günümüzde LED ve floresan lambalar kullanılır.'],
  ['LED lambalar elektrik tasarrufu sağlar.', true, 'LED lambalar az elektrik harcar ve uzun ömürlüdür.'],
  ['Işık kirliliği yıldızları görmeyi zorlaştırır.', true, 'Aydınlık gökyüzünde yıldızlar seçilmez.'],
  ['Megafon sesin şiddetini azaltmak için kullanılır.', false, 'Megafon sesi güçlendirir ve uzağa iletir.'],
  ['Şiddetli ses insan sağlığını olumsuz etkiler.', true, 'İşitme kaybı, baş ağrısı ve dikkat dağınıklığı yapabilir.'],
  ['Ağaçlar gürültüyü azaltmaya yardım eder.', true, 'Ağaçlandırma ses kirliliğini azaltır.'],
  ['Gözümüzü korumak için parlak ışığa doğrudan bakmalıyız.', false, 'Parlak ışığa doğrudan bakmak göze zarar verir.'],
  ['İşitme cihazı az duyan kişilerin daha iyi duymasını sağlar.', true, 'İşitme cihazı sesi güçlendirir.'],
  ['Sokak lambaları ışığını gökyüzüne yöneltmelidir.', false, 'Işık yere, yola doğru yöneltilmelidir.'],
]

/* ================================================================================================
 * 6. ÜNİTE · İNSAN VE ÇEVRE
 * ================================================================================================ */
/* --- FB.4.6.1 Bilinçli tüketici, kaynakların tasarruflu kullanımı --- */
const ISRAF_BINS: SortQ['bins'] = [
  { id: 'tasarruf', label: 'Tasarruf', img: 'thumbsup', color: '#22c55e' },
  { id: 'israf', label: 'İsraf', img: 'thumbsdown', color: '#ef4444' },
]
const ISRAF_ITEMS: SortQ['items'] = [
  { label: 'Bulaşık makinesini dolunca çalıştırmak', img: 'plate', bin: 'tasarruf' },
  { label: 'Arabayı kovayla yıkamak', img: 'car', bin: 'tasarruf' },
  { label: 'Gündüz gün ışığından yararlanmak', img: 'sun', bin: 'tasarruf' },
  { label: 'Artan yemeği dolapta saklamak', img: 'bowl', bin: 'tasarruf' },
  { label: 'Kâğıdın iki yüzünü de kullanmak', img: 'memo', bin: 'tasarruf' },
  { label: 'Şarj bitince fişi çekmek', img: 'plug', bin: 'tasarruf' },
  { label: 'Musluğu açık unutmak', img: 'droplet', bin: 'israf' },
  { label: 'Tabakta yemek bırakmak', img: 'forkplate', bin: 'israf' },
  { label: 'Gündüz lambaları yakmak', img: 'bulb', bin: 'israf' },
  { label: 'Yarısı boş defteri atmak', img: 'notebook', bin: 'israf' },
  { label: 'Buzdolabı kapağını açık tutmak', img: 'snowflake', bin: 'israf' },
  { label: 'Gereksiz yere çok oyuncak almak', img: 'teddy', bin: 'israf' },
]
const UCKAYNAK_BINS: SortQ['bins'] = [
  { id: 'elektrik', label: 'Elektrik tasarrufu', img: 'zap', color: '#f5b301' },
  { id: 'su', label: 'Su tasarrufu', img: 'droplet', color: '#3b82f6' },
  { id: 'besin', label: 'Besin tasarrufu', img: 'bread', color: '#22c55e' },
]
const UCKAYNAK_ITEMS: SortQ['items'] = [
  { label: 'Boş odanın ışığını kapatmak', img: 'bulb', bin: 'elektrik' },
  { label: 'LED ampul kullanmak', img: 'bulb2', bin: 'elektrik' },
  { label: 'İzlenmeyen televizyonu kapatmak', img: 'television', bin: 'elektrik' },
  { label: 'A sınıfı buzdolabı seçmek', img: 'snowflake', bin: 'elektrik' },
  { label: 'Saçı önce havluyla kurulamak', img: 'shower', bin: 'elektrik' },
  { label: 'Diş fırçalarken musluğu kapatmak', img: 'toothbrush', bin: 'su' },
  { label: 'Damlatan musluğu tamir ettirmek', img: 'tools', bin: 'su' },
  { label: 'Kısa süre duş almak', img: 'shower', bin: 'su' },
  { label: 'Yağmur suyu biriktirmek', img: 'rain', bin: 'su' },
  { label: 'Sebze yıkama suyuyla çiçek sulamak', img: 'plantpot', bin: 'su' },
  { label: 'Tabağa yiyeceğin kadar almak', img: 'forkplate', bin: 'besin' },
  { label: 'Bayat ekmeği değerlendirmek', img: 'bread', bin: 'besin' },
  { label: 'Son kullanma tarihine bakmak', img: 'calendar', bin: 'besin' },
  { label: 'Yemeği uygun koşulda saklamak', img: 'jar', bin: 'besin' },
  { label: 'İhtiyacın kadar yiyecek almak', img: 'cart', bin: 'besin' },
]
const TUKETICI_Q: Q[] = [
  { q: 'Kaynakları ihtiyacı kadar kullanan, israf etmeyen kişiye ne denir?', a: 'Bilinçli tüketici', w: ['Savurgan', 'Koleksiyoncu', 'Satıcı'], ex: 'Bilinçli tüketici kaynakları tasarruflu kullanır.', img: 'cart' },
  { q: 'Yeni buzdolabı alırken enerji etiketinde hangi sınıf tercih edilmelidir?', a: 'A sınıfı', w: ['E sınıfı', 'G sınıfı', 'D sınıfı'], ex: 'A sınıfı cihazlar daha az enerji harcar.', img: 'zap' },
  { q: 'Market alışverişine çıkmadan önce ne yapmak israfı önler?', a: 'İhtiyaç listesi yazmak', w: ['Aç karnına gitmek', 'Her reklama inanmak', 'Rastgele ürün almak'], ex: 'Liste, gereksiz alışverişi önler.', img: 'memo' },
  { q: 'Diş fırçalarken musluğu kapatmak hangi kaynağı korur?', a: 'Su', w: ['Elektrik', 'Besin', 'Kâğıt'], ex: 'Boşa akan su israftır.', img: 'droplet' },
  { q: 'Hangisi elektrik tasarrufu sağlar?', a: 'Kullanılmayan cihazı kapatmak', w: ['Buzdolabı kapağını açık tutmak', 'Gündüz lambaları yakmak', 'TV’yi izlemeden açık bırakmak'], ex: 'Kullanmadığımız elektrikli araçları düğmesinden kapatırız.', img: 'plug' },
  { q: 'Tabağımıza yiyebileceğimiz kadar yemek almak hangi tasarruftur?', a: 'Besin tasarrufu', w: ['Su tasarrufu', 'Elektrik tasarrufu', 'Kâğıt tasarrufu'], ex: 'Yemek artığı bırakmamak besin israfını önler.', img: 'forkplate' },
  { q: 'Kaynakların gereksiz ve fazla kullanılmasına ne denir?', a: 'İsraf', w: ['Tasarruf', 'Geri dönüşüm', 'Yatırım'], ex: 'İsrafın tersi tasarruftur.', img: 'trash' },
  { q: 'Besin kaynaklarını dikkatsizce tüketirsek ileride hangi sorunla karşılaşabiliriz?', a: 'Kıtlık', w: ['Sel', 'Deprem', 'Gürültü'], ex: 'Kaynaklar sınırlıdır; dikkatli kullanmalıyız.', img: 'wheat' },
  { q: 'Bilinçli tüketici bir ürünü almadan önce kendine ne sorar?', a: '“Buna gerçekten ihtiyacım var mı?”', w: ['“Arkadaşımda var mı?”', '“Paketi parlak mı?”', '“Reklamı güzel mi?”'], ex: 'İhtiyaç ile isteği ayırmak bilinçli tüketicinin işidir.', img: 'thinking' },
]
/* --- FB.4.6.2 Geri dönüşüm ve yeniden kullanım --- */
const KUTU_BINS: SortQ['bins'] = [
  { id: 'kagit', label: 'Kâğıt kutusu', img: 'newspaper', color: '#3b82f6' },
  { id: 'plastik', label: 'Plastik kutusu', img: 'bottle', color: '#f5b301' },
  { id: 'metal', label: 'Metal kutusu', img: 'can', color: '#64748b' },
]
const KUTU_ITEMS: SortQ['items'] = [
  { label: 'Gazete', img: 'newspaper', bin: 'kagit' },
  { label: 'Karton kutu', img: 'package', bin: 'kagit' },
  { label: 'Eski defter', img: 'notebook', bin: 'kagit' },
  { label: 'Dergi', img: 'openbook', bin: 'kagit' },
  { label: 'Kâğıt torba', img: 'memo', bin: 'kagit' },
  { label: 'Pet şişe', img: 'bottle', bin: 'plastik' },
  { label: 'Yoğurt kabı', img: 'jar', bin: 'plastik' },
  { label: 'Şampuan kutusu', img: 'soap', bin: 'plastik' },
  { label: 'Plastik kapak', img: 'bottle', bin: 'plastik' },
  { label: 'Deterjan bidonu', img: 'bottle', bin: 'plastik' },
  { label: 'Konserve kutusu', img: 'can', bin: 'metal' },
  { label: 'Alüminyum içecek kutusu', img: 'soda', bin: 'metal' },
  { label: 'Metal kapak', img: 'coin', bin: 'metal' },
  { label: 'Teneke kutu', img: 'can', bin: 'metal' },
  { label: 'Eski tencere', img: 'cook', bin: 'metal' },
]
const DONUSUR_HIT = ['Gazete', 'Cam şişe', 'Pet şişe', 'Konserve kutusu', 'Karton kutu', 'Cam kavanoz', 'İçecek kutusu']
const DONUSUR_WRONG = ['Islak mendil', 'Muz kabuğu', 'Kirli peçete', 'Sakız', 'Yemek artığı', 'Çay posası']
const DONUSUR_IMG: Record<string, string> = { Gazete: 'newspaper', 'Cam şişe': 'bottle', 'Pet şişe': 'bottle', 'Konserve kutusu': 'can', 'Karton kutu': 'package', 'Cam kavanoz': 'jar', 'İçecek kutusu': 'soda', 'Muz kabuğu': 'banana', 'Kirli peçete': 'toiletpaper', 'Yemek artığı': 'forkplate', 'Çay posası': 'teapot' }
const DONUSUM_Q: Q[] = [
  { q: 'Kullanılmış kâğıt, cam, plastik ve metalin işlenip yeniden ürüne dönüştürülmesine ne denir?', a: 'Geri dönüşüm', w: ['İsraf', 'Tüketim', 'Kirlilik'], ex: 'Geri dönüşümle atıklar yeniden ham madde olur.', img: 'recycle' },
  { q: 'Bir eşyayı atmadan aynı ya da farklı amaçla tekrar kullanmaya ne denir?', a: 'Yeniden kullanım', w: ['Geri dönüşüm', 'Tüketim', 'Üretim'], ex: 'Yeniden kullanımda eşya işlenmeden tekrar kullanılır.', img: 'recycle2' },
  { q: 'Biten piller nereye atılmalıdır?', a: 'Atık pil kutusuna', w: ['Çöp kovasına', 'Lavaboya', 'Bahçeye'], ex: 'Piller toprağı ve suyu kirletir; ayrı toplanır.', img: 'battery' },
  { q: 'Kızartmadan kalan atık yağ ne yapılmalıdır?', a: 'Biriktirip toplama noktasına verilir', w: ['Lavaboya dökülür', 'Toprağa dökülür', 'Çöpe dökülür'], ex: 'Atık yağ suya ve toprağa dökülmez; büyüklerimiz toplama noktasına verir.', img: 'bottle' },
  { q: 'Geri dönüşüm işareti nasıl bir şekildir?', a: 'Birbirini izleyen üç ok', w: ['Kırmızı bir çarpı', 'Sarı bir yıldız', 'Mavi bir daire'], ex: 'Üç ok, atığın yeniden ürüne dönüştüğünü anlatır.', img: 'recycle' },
  { q: 'Kâğıdı geri dönüştürmek en çok hangisini korur?', a: 'Ağaçları', w: ['Taşları', 'Bulutları', 'Yıldızları'], ex: 'Kâğıt ağaçtan üretilir; geri dönüşüm ağaçları korur.', img: 'tree' },
  { q: 'Hangisi yeniden kullanıma örnektir?', a: 'Eski kot pantolondan çanta dikmek', w: ['Pantolonu çöpe atmak', 'Yenisini satın almak', 'Dolapta unutmak'], ex: 'Eski eşyaya yeni bir görev vermek yeniden kullanımdır.', img: 'backpack' },
  { q: 'Atık yağlardan elde edilen yakıt hangisidir?', a: 'Biyodizel', w: ['Kömür', 'Odun', 'Doğal gaz'], ex: 'Atık yağlar biyodizel yakıtına dönüştürülebilir.', img: 'truck' },
]
const YENIDEN_P: P[] = [
  ['Cam kavanoz', 'Kalemlik olur', 'jar'],
  ['Eski tişört', 'Toz bezi olur', 'tshirt'],
  ['Karton kutu', 'Oyuncak sandığı olur', 'package'],
  ['Pet şişe', 'Saksı olur', 'bottle'],
  ['Küçülen kıyafet', 'İhtiyacı olana verilir', 'gift'],
  ['Okunmuş kitap', 'Kütüphaneye bağışlanır', 'book'],
  ['Sebze haşlama suyu', 'Çorbaya katılır', 'bowl'],
  ['Bayat ekmek', 'Galeta unu yapılır', 'bread'],
]
const CEVRE_P: P[] = [
  ['Çevre', 'Canlı ve cansızların ortamı', 'earth'],
  ['Tasarruf', 'Gerektiği kadar kullanmak', 'thumbsup'],
  ['İsraf', 'Gereksiz yere harcamak', 'thumbsdown'],
  ['Geri dönüşüm', 'Atığı işleyip yeniden kullanmak', 'recycle'],
  ['Atık', 'İşe yaramayan artık madde', 'trash'],
  ['Bilinçli tüketici', 'İhtiyacı kadar alan kişi', 'cart'],
  ['Çevre kirliliği', 'Hava, su, toprağın kirlenmesi', 'factory'],
]
const CEVRE_O: O[] = [
  { q: 'Atık kâğıdın geri dönüşüm yolculuğunu sırala.', s: ['Kâğıtlar ayrı biriktirilir', 'Geri dönüşüm kutusuna atılır', 'Araçla tesise taşınır', 'Tesiste işlenir', 'Yeni kâğıt ürün olur'], ex: 'Geri dönüşüm, atığı ayrı toplamakla başlar.', img: 'recycle' },
  { q: 'Bilinçli alışverişin adımlarını sırala.', s: ['İhtiyaç listesi yaz', 'Ürünleri karşılaştır', 'Son kullanma tarihine bak', 'İhtiyacın kadar al', 'Fişini alıp sakla'], ex: 'Bilinçli tüketici planlı alışveriş yapar.', img: 'cart' },
  { q: 'Biten pille ne yapılır? Sırala.', s: ['Bir büyüğünle pili cihazdan çıkar', 'Çöpe atma, ayrı bir kapta biriktir', 'Atık pil kutusuna götür', 'Pili kutuya at'], ex: 'Atık piller çöpe atılmaz, atık pil kutusunda toplanır.', img: 'battery' },
]
/* --- FB.4.6.3 Çevre kirliliği ve korunma --- */
const CEVRE_Q: Q[] = [
  { q: 'Canlı ve cansız varlıkların bir arada bulunduğu, etkileştiği ortama ne denir?', a: 'Çevre', w: ['Atık', 'Kaynak', 'Tüketim'], ex: 'Çevremizi korumak hepimizin görevidir.', img: 'earth' },
  { q: 'Hangisi hava kirliliğini azaltır?', a: 'Toplu taşıma kullanmak', w: ['Filtresiz baca', 'Çöp yakmak', 'Egzozu bozuk araç'], ex: 'Daha az araç, daha temiz hava demektir.', img: 'bus' },
  { q: 'Piknikten ayrılırken ne yapmalıyız?', a: 'Çöplerimizi toplayıp götürmeliyiz', w: ['Çöpleri ağaç dibine bırakmalıyız', 'Ateşi yanar bırakmalıyız', 'Şişeleri dereye atmalıyız'], ex: 'Doğayı bulduğumuz gibi temiz bırakırız.', img: 'camping' },
  { q: 'Çevre kirliliğinin sonuçlarından biri hangisidir?', a: 'Canlıların zarar görmesi', w: ['Ormanların çoğalması', 'Suların temizlenmesi', 'Havanın tazelenmesi'], ex: 'Kirlilik bitkilere, hayvanlara ve insanlara zarar verir.', img: 'fish' },
  { q: 'Yağışların azalması sonucu yaşanan su sıkıntısına ne denir?', a: 'Kuraklık', w: ['Sel', 'Heyelan', 'Fırtına'], ex: 'Kuraklıkta su kaynakları azalır; suyu tasarruflu kullanmalıyız.', img: 'desert' },
  { q: 'Parkta yerde cam kırıkları gördün. Ne yaparsın?', a: 'Dokunmam, bir büyüğe haber veririm', w: ['Elimle toplarım', 'Üstüne basarım', 'Yanında top oynarım'], ex: 'Kırık cam keser; dokunmadan bir büyüğe haber veririz.', img: 'noentry' },
  { q: 'Toprak, hava ve su için hangisi doğrudur?', a: 'Canlıların yaşamı için gereklidir', w: ['Hiç tükenmez, kirlenmez', 'Yalnızca insanlara aittir', 'Korunması gerekmez'], ex: 'Bu kaynaklar bütün canlılar için önemlidir.', img: 'seedling' },
  { q: 'Ağaç dikmek çevreye nasıl katkı sağlar?', a: 'Havayı temizler', w: ['Suyu kirletir', 'Gürültüyü artırır', 'Toprağı kurutur'], ex: 'Ağaçlar havayı temizler, toprağı korur.', img: 'tree' },
  { q: 'Deniz kıyısında hangisi doğru davranıştır?', a: 'Çöpü çöp kutusuna atmak', w: ['Poşeti denize bırakmak', 'Kumlara şişe gömmek', 'Balıklara plastik atmak'], ex: 'Denize atılan çöpler deniz canlılarına zarar verir.', img: 'wave' },
]
const CEVRE_TF: TF[] = [
  ['Su hiç tükenmez; istediğimiz kadar harcayabiliriz.', false, 'Kullanılabilir su sınırlıdır; tasarruflu kullanmalıyız.'],
  ['LED ampuller akkor ampullere göre daha az elektrik harcar.', true, 'LED ampul tasarrufludur.'],
  ['Atık pilleri çöp kutusuna atmalıyız.', false, 'Piller atık pil kutusuna atılır.'],
  ['Cam, kâğıt, plastik ve metal geri dönüştürülebilir.', true, 'Bu atıkları ayrı kutularda toplarız.'],
  ['Atık yağı lavaboya dökmek suları kirletir.', true, 'Atık yağ ayrı biriktirilir ve toplama noktasına verilir.'],
  ['Geri dönüşüm doğal kaynakların korunmasına yardım eder.', true, 'Geri dönüşüm ham madde ve enerji tasarrufu sağlar.'],
  ['Çamaşır makinesini yarı boş çalıştırmak tasarruftur.', false, 'Makine tam dolunca çalıştırılmalıdır.'],
  ['Kaynakları tasarruflu kullanmak hepimizin görevidir.', true, 'Gelecek için kaynakları korumalıyız.'],
  ['E sınıfı cihazlar A sınıfına göre daha az enerji harcar.', false, 'A sınıfı cihazlar daha verimlidir.'],
]

/* ================================================================================================
 * 7. ÜNİTE · BASİT ELEKTRİK DEVRELERİ
 * ================================================================================================ */
/* --- FB.4.7.1 Devre elemanları ve görevleri --- */
const DEVRE_Q: Q[] = [
  { q: 'Basit elektrik devresine enerji veren eleman hangisidir?', a: 'Pil', w: ['Ampul', 'Anahtar', 'Duy'], ex: 'Pil devrenin enerji kaynağıdır.', img: 'battery' },
  { q: 'Elektrik enerjisini ışığa dönüştüren devre elemanı hangisidir?', a: 'Ampul', w: ['Pil', 'Kablo', 'Anahtar'], ex: 'Ampul elektrik enerjisini ışık enerjisine çevirir.', img: 'bulb' },
  { q: 'Devreyi açıp kapatmaya yarayan eleman hangisidir?', a: 'Anahtar', w: ['Duy', 'Pil yatağı', 'Ampul'], ex: 'Anahtar devreyi kontrol eder.', img: 'key2' },
  { q: 'Ampulün takıldığı devre elemanına ne denir?', a: 'Duy', w: ['Pil yatağı', 'Anahtar', 'Kablo'], ex: 'Duy, ampulün devrede sabit durmasını sağlar.', img: 'bulb2' },
  { q: 'Pilin devrede sabit durmasını sağlayan eleman hangisidir?', a: 'Pil yatağı', w: ['Duy', 'Ampul', 'Anahtar'], ex: 'Piller pil yatağına yerleştirilir.', img: 'battery2' },
  { q: 'Devre elemanlarını birbirine bağlayıp elektriği taşıyan hangisidir?', a: 'İletken kablo', w: ['Duy', 'Pil yatağı', 'Plastik ip'], ex: 'Kablo, pildeki enerjiyi diğer elemanlara taşır.', img: 'plug' },
  { q: 'Pilin kaç kutbu vardır?', a: 'İki: artı (+) ve eksi (−)', w: ['Bir', 'Üç', 'Hiç yoktur'], ex: 'Pillerde artı ve eksi olmak üzere iki kutup vardır.', img: 'battery' },
  { q: 'Hangisi olmadan da basit bir devre kurulup ampul yakılabilir?', a: 'Anahtar', w: ['Pil', 'Ampul', 'İletken kablo'], ex: 'Anahtarsız devre de çalışır; ama ampulü söndürmek zorlaşır.', img: 'key2' },
]
const ELEMAN_P: P[] = [
  ['Pil', 'Devreye enerji verir', 'battery'],
  ['Ampul', 'Elektriği ışığa çevirir', 'bulb'],
  ['Anahtar', 'Devreyi açıp kapatır', 'key2'],
  ['İletken kablo', 'Elektrik enerjisini taşır', 'plug'],
  ['Duy', 'Ampulün takıldığı yuva', 'bulb2'],
  ['Pil yatağı', 'Pilin yerleştiği yuva', 'battery2'],
]
const BILMECE_P: P[] = [
  ['Pil', '(+) ve (−) kutbum var'],
  ['Ampul', 'Elektrik gelince parlarım'],
  ['Anahtar', 'Aç-kapa görevlisiyim'],
  ['Kablo', 'Elemanları birbirine bağlarım'],
  ['Duy', 'Ampul bana takılır'],
  ['Pil yatağı', 'Piller bende sabit durur'],
  ['El feneri', 'Pilli, taşınır bir devreyim'],
]
const ELEMANMI_BINS: SortQ['bins'] = [
  { id: 'eleman', label: 'Devre elemanı', img: 'bulb', color: '#f5b301' },
  { id: 'degil', label: 'Devre elemanı değil', img: 'backpack', color: '#64748b' },
]
const ELEMANMI_ITEMS: SortQ['items'] = [
  { label: 'Pil', img: 'battery', bin: 'eleman' },
  { label: 'Ampul', img: 'bulb', bin: 'eleman' },
  { label: 'Anahtar (düğme)', img: 'key2', bin: 'eleman' },
  { label: 'İletken kablo', img: 'plug', bin: 'eleman' },
  { label: 'Duy', img: 'bulb2', bin: 'eleman' },
  { label: 'Pil yatağı', img: 'battery2', bin: 'eleman' },
  { label: 'Silgi', img: 'crayon', bin: 'degil' },
  { label: 'Cetvel', img: 'ruler', bin: 'degil' },
  { label: 'Su bardağı', img: 'glass', bin: 'degil' },
  { label: 'Makas', img: 'scissors', bin: 'degil' },
  { label: 'Defter', img: 'notebook', bin: 'degil' },
  { label: 'Büyüteç', img: 'magnifier', bin: 'degil' },
]
/* --- FB.4.7.2 Çalışan bir devre kurma --- */
const KUR_O: O[] = [
  { q: 'Pilli basit devre kurma adımlarını sırala (bir büyüğün yardımıyla).', s: ['Pili pil yatağına yerleştir', 'Ampulü duya tak', 'Kabloları pile ve duya bağla', 'Anahtarı devreye ekle', 'Anahtarı kapat, ampul yansın'], ex: 'Devre deneylerini yalnızca pille ve bir büyüğümüzle yaparız.', img: 'bulb' },
  { q: 'El fenerinin pilini değiştirme adımlarını sırala.', s: ['Feneri kapat', 'Pil kapağını aç', 'Biten pilleri çıkar', 'Yeni pilleri (+) (−) yönüne göre tak', 'Kapağı kapat ve dene'], ex: 'Piller artı ve eksi kutuplarına dikkat edilerek takılır.', img: 'battery' },
  { q: 'Çalışan devrede elektriğin izlediği yolu sırala.', s: ['Pilin (+) kutbundan çıkar', 'Kablo boyunca ilerler', 'Ampulden geçer, ampul ışık verir', 'Pilin (−) kutbuna ulaşır'], ex: 'Elektrik, pilin bir kutbundan çıkıp diğerine dönen tam bir yol izler.', img: 'zap' },
]
const ARIZA_Q: Q[] = [
  { q: 'Devre doğru kurulmuş ama ampul yanmıyor; pil çok eski. En olası neden nedir?', a: 'Pil bitmiştir', w: ['Ampul çok yenidir', 'Kablo çok kısadır', 'Anahtar çok büyüktür'], ex: 'Biten pil devreye enerji veremez.', img: 'battery' },
  { q: 'Anahtar açık konumdayken ampul neden yanmaz?', a: 'Elektriğin yolu kesildiği için', w: ['Pil bittiği için', 'Ampul eridiği için', 'Kablo uzadığı için'], ex: 'Açık anahtar devreyi keser; elektrik geçemez.', img: 'key2' },
  { q: 'Çalışan devrede kablolardan biri pilden ayrıldı. Ampule ne olur?', a: 'Söner', w: ['Daha parlak yanar', 'Rengi değişir', 'Büyür'], ex: 'Bağlantı kopunca elektriğin yolu kesilir.', img: 'bulb' },
  { q: 'Ampulün yanması için anahtar hangi konumda olmalıdır?', a: 'Kapalı', w: ['Açık', 'Yarı açık', 'Sökülmüş'], ex: 'Anahtar kapalıyken devre tamamlanır, ampul yanar.', img: 'key2' },
  { q: 'Çalışan devreden pil çıkarılırsa ne olur?', a: 'Ampul söner', w: ['Ampul daha parlak yanar', 'Anahtar kendiliğinden kapanır', 'Hiçbir şey değişmez'], ex: 'Enerji kaynağı olmadan ampul yanmaz.', img: 'battery2' },
  { q: 'Her şey bağlı, pil yeni, anahtar kapalı; ama ampul yanmıyor. Önce neyi kontrol edersin?', a: 'Ampul sağlam mı?', w: ['Masa düz mü?', 'Oda sıcak mı?', 'Pilin rengi ne?'], ex: 'Patlak ampul ışık vermez.', img: 'detective' },
  { q: 'Ampulün ışık vermesi için elektriğin izlediği yol nasıl olmalıdır?', a: 'Kesintisiz, tam bir yol', w: ['Yarıda kesilen bir yol', 'Yalnızca tek kablo', 'Pile hiç değmeyen yol'], ex: 'Devre tamamlanmazsa ampul yanmaz.', img: 'link' },
  { q: 'Çalışan bir devrede ampul bir süre sonra ısınır. Neden?', a: 'Elektrik ışığa ve ısıya dönüşür', w: ['Oda sıcaktır', 'Pil soğumuştur', 'Kablo çok uzundur'], ex: 'Ampul ışıkla birlikte ısı da yayar; yanan ampule dokunmayız.', img: 'fire' },
  { q: 'Devrendeki kablonun plastiği soyulmuş. Ne yaparsın?', a: 'Kullanmam, büyüğüme gösteririm', w: ['Dişimle düzeltirim', 'Islak elle tutarım', 'Prize takıp denerim'], ex: 'Hasarlı kablo kullanılmaz; bir büyüğe haber verilir.', img: 'noentry' },
]
const ARIZA_HIT = ['Bitmiş pil', 'Kopuk kablo', 'Patlak ampul', 'Açık anahtar', 'Gevşek bağlantı', 'Çıkarılmış pil']
const ARIZA_WRONG = ['Dolu pil', 'Sağlam ampul', 'Kapalı anahtar', 'Sıkı bağlantı', 'Sağlam kablo', 'Doğru takılmış pil']
const GUVENLI_BINS: SortQ['bins'] = [
  { id: 'guvenli', label: 'Güvenli', img: 'shield', color: '#22c55e' },
  { id: 'tehlike', label: 'Tehlikeli', img: 'noentry', color: '#ef4444' },
]
const GUVENLI_ITEMS: SortQ['items'] = [
  { label: 'Deneyde yalnızca pil kullanmak', img: 'battery', bin: 'guvenli' },
  { label: 'Bir büyüğün yanında devre kurmak', img: 'teacher', bin: 'guvenli' },
  { label: 'Kopuk kabloyu büyüğüne göstermek', img: 'raisedhand', bin: 'guvenli' },
  { label: 'Akmış pile dokunmadan haber vermek', img: 'battery2', bin: 'guvenli' },
  { label: 'Deney bitince anahtarı açmak', img: 'key2', bin: 'guvenli' },
  { label: 'Kabloyu prize sokmak', img: 'plug', bin: 'tehlike' },
  { label: 'Pili ağzına götürmek', img: 'battery', bin: 'tehlike' },
  { label: 'Islak elle düğmeye dokunmak', img: 'droplet', bin: 'tehlike' },
  { label: 'Pili ateşe atmak', img: 'fire', bin: 'tehlike' },
  { label: 'Soyulmuş kabloya dokunmak', img: 'zap', bin: 'tehlike' },
]
/* --- FB.4.7.3 Evdeki elektrik ve basit devre --- */
const EV_Q: Q[] = [
  { q: 'Evdeki elektrik düğmesi, basit devredeki hangi elemanın görevini yapar?', a: 'Anahtar', w: ['Pil', 'Duy', 'Ampul'], ex: 'Elektrik düğmeleri anahtar gibi çalışır.', img: 'house' },
  { q: 'Odanın tavanındaki lamba, basit devredeki hangi elemana benzer?', a: 'Ampul', w: ['Pil', 'Anahtar', 'Pil yatağı'], ex: 'Lamba da ampul gibi elektriği ışığa çevirir.', img: 'bulb' },
  { q: 'El fenerinin düğmesine basınca ışık yanar. Düğme ne yapmıştır?', a: 'Devreyi tamamlamıştır', w: ['Pili doldurmuştur', 'Ampulü büyütmüştür', 'Kabloyu kesmiştir'], ex: 'Düğme (anahtar) kapanınca elektrik ampule ulaşır.', img: 'zap' },
  { q: 'El fenerinde devreye enerji veren hangisidir?', a: 'Pil', w: ['Düğme', 'Cam', 'Kapak'], ex: 'El feneri pille çalışan basit bir devredir.', img: 'battery' },
  { q: 'Televizyon kumandasında piller nereye yerleştirilir?', a: 'Pil yatağına', w: ['Duya', 'Anahtara', 'Ampule'], ex: 'Kumandanın arkasındaki bölme pil yatağıdır.', img: 'television' },
  { q: 'Odadan çıkarken düğmeye basıp lambayı söndürdün. Devreye ne oldu?', a: 'Devre açıldı, elektrik kesildi', w: ['Pil bitti', 'Ampul patladı', 'Kablo koptu'], ex: 'Düğme devreyi açınca lamba söner.', img: 'key2' },
  { q: 'Arkadaşın prizle deney yapmak istiyor. Ona ne dersin?', a: '“Tehlikeli! Yalnızca pille deneriz.”', w: ['“Hadi prize kablo sokalım.”', '“Islak elle deneyelim.”', '“Kimseye söylemeyelim.”'], ex: 'Prizdeki elektrik çok tehlikelidir; deneyler yalnızca pille yapılır.', img: 'stopsign' },
  { q: 'Evdeki elektrik sistemi neye benzer?', a: 'Büyük bir elektrik devresine', w: ['Su borusuna', 'Kum saatine', 'Mıknatısa'], ex: 'Evdeki sistem de düğme, kablo ve lambalardan oluşan bir devredir.', img: 'houses' },
]
const DEVRE_TF: TF[] = [
  ['Pil olmadan basit devredeki ampul yanmaz.', true, 'Devreye enerjiyi pil verir.'],
  ['Anahtar açıkken ampul ışık verir.', false, 'Anahtar açıkken devre kesiktir; ampul yanmaz.'],
  ['Duy, ampulün takıldığı yuvadır.', true, 'Ampul duya takılır.'],
  ['Anahtar olmayan devrede ampul hiçbir zaman yanmaz.', false, 'Kablolar tam bağlıysa anahtarsız devrede de ampul yanar.'],
  ['Pilin artı ve eksi olmak üzere iki kutbu vardır.', true, 'Piller (+) ve (−) yönüne dikkat edilerek takılır.'],
  ['Kablosu kopuk devrede ampul yanar.', false, 'Kopuk kablo elektriğin yolunu keser.'],
  ['Evdeki elektrik düğmeleri anahtar gibi çalışır.', true, 'Düğme devreyi açıp kapatır.'],
  ['Devre deneylerini prizdeki elektrikle yaparız.', false, 'Asla! Deneyler yalnızca pille ve bir büyüğün yanında yapılır.'],
]

/* ================================================================================================
 * ADALAR
 * ================================================================================================ */
const T = 6 // tur sayısı
const OYUN = 8

export const FEN4_ADALAR: Alan[] = [
  {
    id: 'u1',
    no: 1,
    title: 'Yer Kabuğu ve Dünya’mızın Hareketleri',
    color: '#8d6e63',
    dark: '#5d4037',
    icon: 'earth',
    acts: [
      { kind: 'kayac-maden', title: 'Kayaç, Mineral, Maden', icon: 'rock', total: T, meb: 'TODO-dogrula', gen: ch(KAYAC_Q), ders: 'Yer kabuğu kayaçlardan oluşur. Kayaçların içinde mineraller vardır; ekonomik değeri olan kayaçlara maden denir.', points: ['Kayaç: taş ve kaya', 'Mineral: renk ve sertlik verir', 'Maden: değerli kayaç'], visual: img('rock') },
      { kind: 'yer-sozlugu', title: 'Yer Bilimi Sözlüğü', icon: 'link', total: 4, meb: 'TODO-dogrula', gen: mt('Kavramı anlamıyla eşleştir.', 'Kayaç, mineral, maden ve fosil birbirinden farklıdır.', KAVRAM_P), ders: 'Kayaç minerallerden oluşur; maden değerli kayaçtır; fosil taşlaşmış canlı kalıntısıdır.', visual: img('link') },
      { kind: 'maden-kartlari', title: 'Maden Kartları', icon: 'puzzle', total: 3, meb: 'TODO-dogrula', gen: mem('Madeni kullanım alanıyla eşleştir!', 'Her madenin farklı bir kullanım alanı var.', MADEN_P), ders: 'Altın mücevherde, bakır kabloda, bor camda, grafit kalem ucunda kullanılır.', visual: img('coin') },
      { kind: 'madenden-mi', title: 'Madenden mi Üretildi?', icon: 'factory', total: 4, meb: 'TODO-dogrula', gen: srt('Bu ürün madenden mi üretilir?', 'Tel, para, cam madenlerden; şeker, ekmek, kâğıt bitkilerden üretilir.', URETIM_BINS, URETIM_ITEMS), ders: 'Madenler sanayide çok önemlidir: kablolar, köprüler, mücevherler ve cam madenlerden üretilir.', visual: img('factory') },
      { kind: 'fosil-balonlari', title: 'Fosil Balonları', icon: 'balloon', total: 4, meb: 'TODO-dogrula', gen: pop('Fosillerle ilgili doğru bilgileri patlat!', 'Fosiller çok uzun sürede oluşan taşlaşmış kalıntılardır.', FOSIL_HIT, FOSIL_WRONG), ders: 'Fosil, çok eski zamanlarda yaşamış bitki ve hayvanların taşlaşmış kalıntısı ya da izidir.', visual: img('bone') },
      { kind: 'fosil-olusumu', title: 'Fosil Nasıl Oluşur?', icon: 'dino', total: 3, meb: 'TODO-dogrula', gen: ord(FOSIL_O), ders: 'Fosilleşme için kalıntının üstü hemen örtülmeli, havayla teması kesilmelidir. Bu olay milyonlarca yıl sürer.', visual: img('dino') },
      { kind: 'fosil-dogru-mu', title: 'Fosil Dedektifi', icon: 'detective', total: T, meb: 'TODO-dogrula', gen: tf(FOSIL_TF, 'bone'), ders: 'Fosilleri paleontologlar inceler. Fosiller, nesli tükenmiş canlıları tanımamızı sağlar.', visual: img('detective') },
      { kind: 'donme-dolanma', title: 'Dönme mi, Dolanma mı?', icon: 'earth', total: 4, meb: 'TODO-dogrula', gen: srt('Bu bilgi Dünya’nın hangi hareketiyle ilgili?', 'Dönme 24 saat sürer, gece-gündüz oluşur; dolanma bir yıl sürer.', HAREKET_BINS, HAREKET_ITEMS), ders: 'Dünya kendi ekseni etrafında döner (1 gün), Güneş’in etrafında dolanır (1 yıl).', points: ['Dönme: 24 saat', 'Dolanma: 365 gün 6 saat'], visual: img('earth') },
      { kind: 'dunya-hareketleri', title: 'Dünya’nın Hareketleri', icon: 'globe', total: T, meb: 'TODO-dogrula', gen: ch(DUNYA_Q), ders: 'Dünya batıdan doğuya doğru döner. Bu dönüş gece ile gündüzü oluşturur.', visual: img('globe') },
      { kind: 'zaman-eslestir', title: 'Gün ve Yıl', icon: 'calendar', total: 4, meb: 'TODO-dogrula', gen: mt('Sözcüğü açıklamasıyla eşleştir.', 'Bir gün bir dönüş, bir yıl bir dolanımdır.', ZAMAN_P), ders: 'Dünya’nın kendi etrafındaki bir turu bir gün, Güneş çevresindeki bir turu bir yıldır.', visual: img('calendar') },
      { kind: 'gunes-ve-golge', title: 'Güneş ve Gölge', icon: 'sun', total: T, meb: 'TODO-dogrula', gen: ch(GOLGE_Q), ders: 'Güneş doğudan doğar, batıdan batar gibi görünür. Aslında dönen Dünya’dır. Gölgeler öğle vakti en kısadır.', visual: img('sun') },
      { kind: 'gun-boyu', title: 'Gün Boyu Gökyüzü', icon: 'sunrise', total: 3, meb: 'TODO-dogrula', gen: ord(GUN_O), ders: 'Gün içinde Güneş’in gökyüzündeki yeri ve gölgelerin boyu değişir.', visual: img('sunrise') },
      { kind: 'dunya-dogru-mu', title: 'Dünya Doğru mu?', icon: 'checkered', total: T, meb: 'TODO-dogrula', gen: tf(DUNYA_TF, 'earth'), ders: 'Dünya’nın iki hareketi vardır. Bu hareketlerin sonuçlarını karıştırmayalım!', visual: img('earth') },
      { kind: 'oyun-kazi-alani', title: 'Fındık’ın Kazı Alanı', icon: 'dino', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(KAYAC_Q), ord(FOSIL_O), tf(FOSIL_TF, 'bone'), mem('Maden kartlarını eşleştir!', 'Maden ve kullanım alanı.', MADEN_P), srt('Madenden mi üretilir?', 'Maden ürünleri.', URETIM_BINS, URETIM_ITEMS), pop('Doğru fosil bilgilerini patlat!', 'Fosiller taşlaşmış kalıntılardır.', FOSIL_HIT, FOSIL_WRONG)), ders: 'Fındık kazı alanında! Kayaçları tanı, fosilleri bul, madenleri eşleştir.', visual: img('dino') },
      { kind: 'oyun-dunya-turu', title: 'Dünya Turu', icon: 'rocket', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(DUNYA_Q), ch(GOLGE_Q), srt('Dönme mi, dolanma mı?', 'Dünya’nın iki hareketi.', HAREKET_BINS, HAREKET_ITEMS), ord(GUN_O), tf(DUNYA_TF, 'earth'), mt('Sözcüğü açıklamasıyla eşleştir.', 'Gün ve yıl.', ZAMAN_P)), ders: 'Uzaydan Dünya’yı izle! Dönme ve dolanmayı, gece ve gündüzü, gölgeleri hatırla.', visual: img('rocket') },
    ],
  },
  {
    id: 'u2',
    no: 2,
    title: 'Besinlerimiz',
    color: '#4caf50',
    dark: '#2e7d32',
    icon: 'apple',
    acts: [
      { kind: 'besin-icerikleri', title: 'Besin İçerikleri', icon: 'apple', total: T, meb: 'TODO-dogrula', gen: ch(ICERIK_Q), ders: 'Besinlerde karbonhidrat, protein, yağ, vitamin, su ve mineral bulunur. Her birinin vücudumuzda ayrı bir görevi vardır.', points: ['Karbonhidrat ve yağ: enerji', 'Protein: yapım ve onarım', 'Vitamin, su, mineral: düzenleme'], visual: img('apple') },
      { kind: 'icerik-eslestir', title: 'İçerik Eşleştir', icon: 'link', total: 4, meb: 'TODO-dogrula', gen: mt('Besin içeriğini bilgisiyle eşleştir.', 'Her besin içeriği farklı besinlerde bol bulunur.', ICERIK_P), ders: 'Ekmekte karbonhidrat, yumurtada protein, zeytinde yağ, meyvede vitamin boldur.', visual: img('link') },
      { kind: 'hangi-icerik', title: 'Hangi İçerik Bol?', icon: 'bread', total: 4, meb: 'TODO-dogrula', gen: srt('Bu besinde en çok hangi içerik bulunur?', 'Tahıllar karbonhidrat, et-yumurta-baklagil protein, zeytin-ceviz yağ bakımından zengindir.', BESIN_BINS, BESIN_ITEMS), ders: 'Besinleri içerdikleri besin içeriğine göre gruplayabiliriz.', visual: img('bread') },
      { kind: 'bitkisel-hayvansal', title: 'Bitkisel mi, Hayvansal mı?', icon: 'cow', total: 4, meb: 'TODO-dogrula', gen: srt('Bu besin bitkisel mi, hayvansal mı?', 'Meyve, sebze, baklagil bitkisel; süt, yumurta, bal, et hayvansal besindir.', KAYNAK_BINS, KAYNAK_ITEMS), ders: 'Besinler elde edildikleri kaynağa göre bitkisel ve hayvansal olarak ikiye ayrılır.', visual: img('cow') },
      { kind: 'saglikli-secim', title: 'Sağlıklı Seçim', icon: 'salad', total: 4, meb: 'TODO-dogrula', gen: srt('Bu yiyecek sağlıklı bir seçim mi, az mı tüketmeliyiz?', 'Taze ve doğal besinler sağlıklıdır; kızartma, şekerli ve paketli yiyecekleri az tüketiriz.', SECIM_BINS, SECIM_ITEMS), ders: 'Paketlenmiş yiyecekler yerine taze ve doğal besinleri seçeriz.', visual: img('salad') },
      { kind: 'dengeli-beslenme', title: 'Dengeli Beslenme', icon: 'forkplate', total: T, meb: 'TODO-dogrula', gen: ch(DENGE_Q), ders: 'Dengeli beslenme, her besin içeriğinden ihtiyacımız kadar almaktır. Hareketsizlik ve dengesiz beslenme obeziteye yol açar.', points: ['Her besinden yeterince', 'Bol su, bol hareket', 'Mevsiminde, taze besin'], visual: img('forkplate') },
      { kind: 'taze-besin', title: 'Taze ve Güvenli Besin', icon: 'calendar', total: T, meb: 'TODO-dogrula', gen: ch(SAKLA_Q), ders: 'Besinlerin bir ömrü vardır. Paketli üründe son kullanma tarihine bakarız; besinleri kurutarak, tuzlayarak, dondurarak saklarız.', visual: img('calendar') },
      { kind: 'market-kontrol', title: 'Market Kontrolü', icon: 'cart', total: 3, meb: 'TODO-dogrula', gen: ord(MARKET_O), ders: 'Alışverişte ambalajı ve tarihi kontrol ederiz. Meyve ve sebzeleri yemeden önce yıkarız.', visual: img('cart') },
      { kind: 'besin-dogru-mu', title: 'Sofrada Doğru mu?', icon: 'checkered', total: T, meb: 'TODO-dogrula', gen: tf(BESIN_TF, 'forkplate'), ders: 'Sağlıklı yaşam için yeterli ve dengeli beslenmeliyiz.', visual: img('plate') },
      { kind: 'zararli-aliskanlik', title: 'Zararlı Alışkanlıklara Hayır', icon: 'stopsign', total: T, meb: 'TODO-dogrula', gen: ch(ZARAR_Q), ders: 'Sigara ve alkol vücudumuza zarar verir ve bağımlılık yapar. Teklif edilirse kararlılıkla “Hayır” deriz.', points: ['Sigara akciğere zarar verir', 'Pasif içici de zarar görür', '“Hayır” de, uzaklaş'], visual: img('stopsign') },
      { kind: 'saglik-balonlari', title: 'Sağlık Balonları', icon: 'balloon', total: 4, meb: 'TODO-dogrula', gen: pop('Sağlıklı yaşam davranışlarını patlat!', 'Spor, dengeli beslenme, uyku ve temiz hava bizi sağlıklı tutar.', SAGLIK_HIT, SAGLIK_WRONG), ders: 'Sağlıklı yaşam için spor yapar, dengeli beslenir, zararlı alışkanlıklardan uzak dururuz.', visual: img('running') },
      { kind: 'saglik-sozlugu', title: 'Sağlık Sözlüğü', icon: 'puzzle', total: 3, meb: 'TODO-dogrula', gen: mem('Sözcüğü açıklamasıyla eşleştir!', 'Sağlıkla ilgili kavramlar.', SOZLUK2_P), ders: 'Kartları çevir; kavramı açıklamasıyla eşleştir!', visual: img('puzzle') },
      { kind: 'zarar-dogru-mu', title: 'Yeşil Kalkan', icon: 'shield', total: T, meb: 'TODO-dogrula', gen: tf(ZARAR_TF, 'shield'), ders: 'Sigara dumanı yalnızca içene değil, çevresindekilere de zarar verir.', visual: img('shield') },
      { kind: 'oyun-saglikli-sofra', title: 'Sağlıklı Sofra', icon: 'cook', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(ICERIK_Q), srt('Hangi içerik bol?', 'Karbonhidrat, protein, yağ.', BESIN_BINS, BESIN_ITEMS), mt('Besin içeriğini bilgisiyle eşleştir.', 'Besin içerikleri.', ICERIK_P), ch(DENGE_Q), srt('Bitkisel mi, hayvansal mı?', 'Besin kaynakları.', KAYNAK_BINS, KAYNAK_ITEMS), tf(BESIN_TF, 'forkplate')), ders: 'Fındık sofra kuruyor! Tabağı dengeli doldurmasına yardım et.', visual: img('cook') },
      { kind: 'oyun-market-turu', title: 'Market Turu', icon: 'store', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(SAKLA_Q), ord(MARKET_O), srt('Sağlıklı seçim mi?', 'Taze ve doğal besinler.', SECIM_BINS, SECIM_ITEMS), ch(ZARAR_Q), pop('Sağlıklı davranışları patlat!', 'Sağlıklı yaşam.', SAGLIK_HIT, SAGLIK_WRONG), tf(ZARAR_TF, 'shield')), ders: 'Markette bilinçli alışveriş zamanı! Tarihe bak, sağlıklı olanı seç.', visual: img('store') },
    ],
  },
  {
    id: 'u3',
    no: 3,
    title: 'Kuvvetin Etkileri',
    color: '#ef5350',
    dark: '#c62828',
    icon: 'magnet',
    acts: [
      { kind: 'kuvvet-etkisi', title: 'Kuvvet Ne Yapar?', icon: 'biceps', total: T, meb: 'TODO-dogrula', gen: ch(KUVVET_Q), ders: 'Kuvvet; duran cismi hareket ettirir, hareketli cismi hızlandırır, yavaşlatır, durdurur, yönünü ve şeklini değiştirebilir.', points: ['Hızlandırır, yavaşlatır', 'Durdurur, yön değiştirir', 'Şekil değiştirir'], visual: img('biceps') },
      { kind: 'hizlan-yavasla', title: 'Hızlan, Yavaşla', icon: 'racecar', total: 4, meb: 'TODO-dogrula', gen: srt('Bu kuvvet cismi hızlandırır mı, yavaşlatır mı?', 'Hareket yönündeki kuvvet hızlandırır; ters yöndeki kuvvet yavaşlatır ya da durdurur.', HIZ_BINS, HIZ_ITEMS), ders: 'Hareket yönünde uygulanan kuvvet cismi hızlandırır, zıt yönde uygulanan kuvvet yavaşlatır.', visual: img('racecar') },
      { kind: 'yon-sekil', title: 'Yön mü, Şekil mi?', icon: 'sponge', total: 4, meb: 'TODO-dogrula', gen: srt('Kuvvet burada yön mü, şekil mi değiştiriyor?', 'Raket topun yönünü, el süngerin şeklini değiştirir.', YON_BINS, YON_ITEMS), ders: 'Kuvvet, hareketli cismin yönünü değiştirebilir; esnek ve yumuşak cisimlerin şeklini de değiştirebilir.', visual: img('sponge') },
      { kind: 'itme-cekme', title: 'İtme mi, Çekme mi?', icon: 'cart', total: 4, meb: 'TODO-dogrula', gen: srt('Bu harekette itme mi, çekme mi var?', 'Cismi kendimizden uzaklaştırmak itme, kendimize yaklaştırmak çekmedir.', ITME_BINS, ITME_ITEMS), ders: 'Kuvvet, itme ya da çekme olarak uygulanır.', visual: img('cart') },
      { kind: 'etki-eslestir', title: 'Olay ve Etki', icon: 'link', total: 4, meb: 'TODO-dogrula', gen: mt('Olayı kuvvetin etkisiyle eşleştir.', 'Her olayda kuvvetin farklı bir etkisi görülür.', ETKI_P), ders: 'Bir olaya bakıp kuvvetin hangi etkisinin görüldüğünü söyleyebiliriz.', visual: img('link') },
      { kind: 'kuvvet-dogru-mu', title: 'Kuvvet Doğru mu?', icon: 'checkered', total: T, meb: 'TODO-dogrula', gen: tf(KUVVET_TF, 'ball'), ders: 'İtme ve çekme birer kuvvettir. Kuvvetin etkilerini hatırlayalım.', visual: img('ball') },
      { kind: 'miknatis-ceker-mi', title: 'Mıknatıs Çeker mi?', icon: 'magnet', total: 4, meb: 'TODO-dogrula', gen: srt('Mıknatıs bu cismi çeker mi?', 'Mıknatıs demir, nikel ve kobalttan yapılmış cisimleri çeker.', CEKER_BINS, CEKER_ITEMS), ders: 'Mıknatıs her maddeyi çekmez. Demir, nikel ve kobaltı çeker; tahta, plastik, cam, altın ve bakırı çekmez.', visual: img('magnet') },
      { kind: 'miknatis', title: 'Mıknatısın Sırları', icon: 'compass', total: T, meb: 'TODO-dogrula', gen: ch(MIKNATIS_Q), ders: 'Mıknatısın N ve S olmak üzere iki kutbu vardır. Aynı kutuplar birbirini iter, zıt kutuplar çeker.', points: ['N–N ve S–S: iter', 'N–S: çeker'], visual: img('compass') },
      { kind: 'kutup-kartlari', title: 'Kutup Kartları', icon: 'puzzle', total: 3, meb: 'TODO-dogrula', gen: mem('Kartı açıklamasıyla eşleştir!', 'Mıknatısın kutupları ve kullanım alanları.', KUTUP_P), ders: 'Kartları çevir; mıknatıs sözcüklerini açıklamasıyla eşleştir!', visual: img('puzzle') },
      { kind: 'miknatis-nerede', title: 'Mıknatıs Nerede?', icon: 'balloon', total: 4, meb: 'TODO-dogrula', gen: pop('İçinde mıknatıs kullanılanları patlat!', 'Pusula, hoparlör, buzdolabı kapağı ve maglev treninde mıknatıs vardır.', KULLANIM_HIT, KULLANIM_WRONG, KULLANIM_IMG), ders: 'Mıknatıslar günlük yaşamda pek çok yerde kullanılır: pusula, buzdolabı kapağı, hoparlör, kapı zili…', visual: img('speaker') },
      { kind: 'temas', title: 'Dokunmadan Kuvvet', icon: 'paperclip', total: 4, meb: 'TODO-dogrula', gen: srt('Bu kuvvet temas gerektirir mi?', 'Mıknatıs dokunmadan çeker; topa vurmak için dokunmak gerekir.', TEMAS_BINS, TEMAS_ITEMS), ders: 'Bazı kuvvetler dokunarak uygulanır. Mıknatısın kuvveti ise temas gerektirmez.', visual: img('paperclip') },
      { kind: 'miknatis-deneyi', title: 'Mıknatıs Deneyi', icon: 'lab', total: 3, meb: 'TODO-dogrula', gen: ord(MIKNATIS_O), ders: 'Deneyde önce tahmin eder, sonra dener, sonucu kaydederiz. Deneyleri bir büyüğün yardımıyla yaparız.', visual: img('lab') },
      { kind: 'miknatis-dogru-mu', title: 'Mıknatıs Doğru mu?', icon: 'thumbsup', total: T, meb: 'TODO-dogrula', gen: tf(MIKNATIS_TF, 'magnet'), ders: 'Mıknatıs bütün metalleri çekmez. Küçük mıknatıslar asla ağza alınmaz.', visual: img('magnet') },
      { kind: 'oyun-kuvvet-parkuru', title: 'Kuvvet Parkuru', icon: 'trophy', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(KUVVET_Q), srt('Hızlandırır mı, yavaşlatır mı?', 'Kuvvetin etkileri.', HIZ_BINS, HIZ_ITEMS), mt('Olayı etkisiyle eşleştir.', 'Kuvvetin etkileri.', ETKI_P), srt('Yön mü, şekil mi?', 'Kuvvetin etkileri.', YON_BINS, YON_ITEMS), tf(KUVVET_TF, 'ball'), srt('İtme mi, çekme mi?', 'İtme ve çekme.', ITME_BINS, ITME_ITEMS)), ders: 'Parkurda topu it, çek, durdur! Kuvvetin bütün etkilerini kullan.', visual: img('trophy') },
      { kind: 'oyun-miknatis-avi', title: 'Mıknatıs Avı', icon: 'magnet', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(MIKNATIS_Q), srt('Mıknatıs çeker mi?', 'Demir, nikel, kobalt çekilir.', CEKER_BINS, CEKER_ITEMS), pop('Mıknatıs kullanılanları patlat!', 'Mıknatısın kullanım alanları.', KULLANIM_HIT, KULLANIM_WRONG, KULLANIM_IMG), mem('Kutup kartlarını eşleştir!', 'Mıknatıs sözcükleri.', KUTUP_P), tf(MIKNATIS_TF, 'magnet'), ord(MIKNATIS_O)), ders: 'Fındık mıknatısıyla ava çıktı! Neyi çeker, neyi çekmez? Birlikte bulun.', visual: img('magnet') },
    ],
  },
  {
    id: 'u4',
    no: 4,
    title: 'Maddenin Özellikleri',
    color: '#7c5cff',
    dark: '#5236c9',
    icon: 'testtube',
    acts: [
      { kind: 'madde-balonlari', title: 'Madde mi, Değil mi?', icon: 'balloon', total: 4, meb: 'TODO-dogrula', gen: pop('Madde olanları patlat!', 'Kütlesi ve hacmi olan her şey maddedir. Işık, ses ve ısı madde değildir.', MADDE_HIT, MADDE_WRONG, MADDE_IMG), ders: 'Kütlesi ve hacmi olan her şeye madde denir. Hava da bir maddedir!', visual: img('package') },
      { kind: 'yuzer-batar', title: 'Yüzer mi, Batar mı?', icon: 'duck', total: 4, meb: 'TODO-dogrula', gen: srt('Bu cisim suda yüzer mi, batar mı?', 'Tahta ve plastik yüzer; taş ve metal batar.', YUZME_BINS, YUZME_ITEMS), ders: 'Maddeleri suda yüzme ve batma özelliklerine göre ayırabiliriz.', visual: img('duck') },
      { kind: 'suyu-emer-mi', title: 'Suyu Emer mi?', icon: 'sponge', total: 4, meb: 'TODO-dogrula', gen: srt('Bu madde suyu emer mi?', 'Sünger, havlu ve pamuk suyu emer; plastik, cam ve lastik emmez.', EMME_BINS, EMME_ITEMS), ders: 'Bazı maddeler suyu emer, bazıları emmez. Yağmurluk ve şemsiye suyu geçirmeyen maddelerden yapılır.', visual: img('sponge') },
      { kind: 'kutle-hacim', title: 'Kütle ve Hacim', icon: 'balance', total: T, meb: 'TODO-dogrula', gen: ch(OLCME_Q), ders: 'Kütle teraziyle, sıvıların hacmi dereceli kapla ölçülür. Net kütle = brüt kütle − dara.', points: ['Dara: boş kap', 'Brüt: kap + madde', 'Net: yalnızca madde'], visual: img('balance') },
      { kind: 'olcme-eslestir', title: 'Ölçme Sözlüğü', icon: 'link', total: 4, meb: 'TODO-dogrula', gen: mt('Sözcüğü açıklamasıyla eşleştir.', 'Ölçme araçları ve kavramları.', OLCME_P), ders: 'Terazi kütleyi, dereceli silindir hacmi, termometre sıcaklığı ölçer.', visual: img('link') },
      { kind: 'olcme-adimlari', title: 'Ölçme Adımları', icon: 'lab', total: 3, meb: 'TODO-dogrula', gen: ord(OLCME_O), ders: 'Şekli düzgün olmayan bir katının hacmini, dereceli kaptaki suyun ne kadar yükseldiğine bakarak buluruz.', visual: img('lab') },
      { kind: 'kati-sivi-gaz', title: 'Katı, Sıvı, Gaz', icon: 'droplet', total: 4, meb: 'TODO-dogrula', gen: srt('Bu madde hangi hâlde?', 'Katının şekli bellidir; sıvı akar; gaz ortama yayılır.', HAL_BINS, HAL_ITEMS), ders: 'Maddeler katı, sıvı ve gaz hâlinde bulunur.', visual: img('droplet') },
      { kind: 'hal-ozellikleri', title: 'Hâllerin Özellikleri', icon: 'ice', total: T, meb: 'TODO-dogrula', gen: ch(HAL_Q), ders: 'Katıların belirli şekli vardır. Sıvılar konuldukları kabın şeklini alır. Gazlar bulundukları ortama yayılır.', points: ['Katı: şekli belli', 'Sıvı: akar, kabın şeklini alır', 'Gaz: yayılır, sıkışır'], visual: img('ice') },
      { kind: 'hal-degisimi', title: 'Hâl Değişimi Kartları', icon: 'puzzle', total: 3, meb: 'TODO-dogrula', gen: mem('Sözcüğü açıklamasıyla eşleştir!', 'Erime, donma ve buharlaşma birer hâl değişimidir.', DEGISIM_P), ders: 'Madde ısı alınca ısınır, erir ya da buharlaşır; ısı verince soğur ya da donar.', visual: img('snowflake') },
      { kind: 'isi-al-ver', title: 'Isı Aldı mı, Verdi mi?', icon: 'thermometer', total: 4, meb: 'TODO-dogrula', gen: srt('Bu olayda madde ısı alır mı, verir mi?', 'Eriyen ve buharlaşan madde ısı alır; donan ve soğuyan madde ısı verir.', ISI_BINS, ISI_ITEMS), ders: 'Isı alan maddenin sıcaklığı artar, ısı veren maddenin sıcaklığı düşer. Sıcak kaplara dokunmayız; ocak işlerini büyükler yapar.', visual: img('thermometer') },
      { kind: 'saf-karisim', title: 'Saf mı, Karışım mı?', icon: 'salad', total: 4, meb: 'TODO-dogrula', gen: srt('Bu bir saf madde mi, karışım mı?', 'Şeker, tuz, altın saf maddedir; ayran, salata, çorba karışımdır.', SAF_BINS, SAF_ITEMS), ders: 'Karışım, birden çok maddenin kendi özelliğini kaybetmeden bir araya gelmesiyle oluşur.', visual: img('salad') },
      { kind: 'karisim-ayirma', title: 'Karışımı Ayır', icon: 'magnifier', total: T, meb: 'TODO-dogrula', gen: ch(AYIRMA_Q), ders: 'Karışımlar eleme, süzme ve mıknatısla ayırma gibi yöntemlerle ayrılır.', points: ['Eleme: un–kepek', 'Süzme: makarna–su', 'Mıknatıs: demir tozu–kum'], visual: img('magnifier') },
      { kind: 'madde-dogru-mu', title: 'Madde Doğru mu?', icon: 'checkered', total: T, meb: 'TODO-dogrula', gen: tf(MADDE_TF, 'testtube'), ders: 'Maddenin hâllerini, ısı etkisini ve karışımları hatırlayalım.', visual: img('testtube') },
      { kind: 'oyun-mutfak-laboratuvari', title: 'Mutfak Laboratuvarı', icon: 'cook', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(srt('Hangi hâlde?', 'Katı, sıvı, gaz.', HAL_BINS, HAL_ITEMS), ch(HAL_Q), mem('Hâl değişimi kartlarını eşleştir!', 'Erime, donma, buharlaşma.', DEGISIM_P), srt('Isı alır mı, verir mi?', 'Isı alışverişi.', ISI_BINS, ISI_ITEMS), ch(AYIRMA_Q), srt('Saf mı, karışım mı?', 'Saf madde ve karışım.', SAF_BINS, SAF_ITEMS)), ders: 'Mutfak bir laboratuvar! Eriyen, donan, karışan maddeleri keşfet.', visual: img('cook') },
      { kind: 'oyun-olcu-ustasi', title: 'Ölçü Ustası', icon: 'scale', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(OLCME_Q), ord(OLCME_O), mt('Sözcüğü açıklamasıyla eşleştir.', 'Ölçme sözlüğü.', OLCME_P), srt('Yüzer mi, batar mı?', 'Yüzme ve batma.', YUZME_BINS, YUZME_ITEMS), pop('Madde olanları patlat!', 'Madde: kütlesi ve hacmi olan.', MADDE_HIT, MADDE_WRONG, MADDE_IMG), tf(MADDE_TF, 'testtube')), ders: 'Tart, ölç, karşılaştır! Fındık’la birlikte ölçü ustası ol.', visual: img('scale') },
    ],
  },
  {
    id: 'u5',
    no: 5,
    title: 'Aydınlatma ve Ses Teknolojileri',
    color: '#f5b301',
    dark: '#c48a00',
    icon: 'bulb',
    acts: [
      { kind: 'gecmis-bugun', title: 'Geçmişten Bugüne Işık', icon: 'candle', total: 4, meb: 'TODO-dogrula', gen: srt('Bu özellik geçmişteki aydınlatma araçlarına mı, günümüzdekilere mi ait?', 'Geçmişte ateşle yanan araçlar kullanılırdı; günümüzdekiler elektrikle çalışır.', DONEM_BINS, DONEM_OZELLIK_ITEMS), ders: 'İnsanlar önce ateşle aydınlandı: meşale, kandil, mum, gaz lambası. Ampulün icadıyla elektrikli aydınlatma başladı.', visual: img('candle') },
      { kind: 'lamba-kartlari', title: 'Lamba Kartları', icon: 'puzzle', total: 3, meb: 'TODO-dogrula', gen: mem('Aydınlatma aracını açıklamasıyla eşleştir!', 'Her aydınlatma aracı farklı çalışır.', AYDIN_P), ders: 'Kartları çevir; aydınlatma aracını özelliğiyle eşleştir!', visual: img('puzzle') },
      { kind: 'zaman-tuneli', title: 'Zaman Tüneli', icon: 'hourglass', total: 3, meb: 'TODO-dogrula', gen: ord(TUNEL_O), ders: 'Teknoloji zamanla gelişir: akkor ampulden sonra floresan, sonra LED lamba geldi.', visual: img('hourglass') },
      { kind: 'aydinlatma', title: 'Aydınlatma Teknolojileri', icon: 'bulb', total: T, meb: 'TODO-dogrula', gen: ch(AYDIN_Q), ders: 'Uygun aydınlatma; yeterli, doğru yönden gelen ve tasarruflu ışıktır. Göz sağlığımızı korur.', points: ['Sağ elle yazan: ışık soldan', 'Gündüz: gün ışığı', 'Tasarruflu: LED'], visual: img('bulb') },
      { kind: 'uygun-aydinlatma', title: 'Uygun mu, Değil mi?', icon: 'eye', total: 4, meb: 'TODO-dogrula', gen: srt('Bu aydınlatma davranışı uygun mu?', 'Yeterli ve doğru yönden gelen ışık gözü korur; loş ya da göz kamaştıran ışık yorar.', UYGUN_BINS, UYGUN_ITEMS), ders: 'Ne az ne çok: ışık yeterli olmalı. Parlak ışığa doğrudan bakmayız.', visual: img('eye') },
      { kind: 'isik-kirliligi', title: 'Işık Kirliliği', icon: 'milkyway', total: T, meb: 'TODO-dogrula', gen: ch(ISIKKIR_Q), ders: 'Işığın yanlış yerde, yanlış yönde ve gereğinden fazla kullanılması ışık kirliliğidir. Yıldızları görmeyi zorlaştırır, canlıları etkiler.', visual: img('milkyway') },
      { kind: 'kirlilik-sepeti', title: 'Karanlık Gökyüzü', icon: 'star', total: 4, meb: 'TODO-dogrula', gen: srt('Bu durum ışık kirliliği yapar mı, önler mi?', 'Işık yalnızca gereken yere, gerektiği kadar yöneltilmelidir.', KIRLILIK_BINS, KIRLILIK_ITEMS), ders: 'Sokak lambaları ışığı gökyüzüne değil, yere yöneltmelidir.', visual: img('star') },
      { kind: 'ses-araclari', title: 'Ses Araçları', icon: 'speaker', total: 4, meb: 'TODO-dogrula', gen: mt('Ses aracını göreviyle eşleştir.', 'Ses teknolojileri hayatımızı kolaylaştırır.', SESARAC_P), ders: 'Megafon sesi güçlendirir, stetoskop kalbi dinletir, işitme cihazı az duyanlara yardım eder.', visual: img('speaker') },
      { kind: 'ses-teknolojisi', title: 'Ses Teknolojileri', icon: 'microphone', total: T, meb: 'TODO-dogrula', gen: ch(SES_Q), ders: 'Telefonu Graham Bell, fonografı Edison icat etti. Şiddetli ses sağlığımıza zarar verir.', visual: img('microphone') },
      { kind: 'ses-siddeti', title: 'Ses Aç, Ses Kıs', icon: 'headphone', total: 4, meb: 'TODO-dogrula', gen: srt('Bu araç sesi güçlendirir mi, gürültüyü azaltır mı?', 'Megafon ve hoparlör sesi güçlendirir; yalıtım ve kulak koruyucu gürültüyü azaltır.', SIDDET_BINS, SIDDET_ITEMS), ders: 'Bazı teknolojiler sesin şiddetini artırır, bazıları bizi gürültüden korur.', visual: img('headphone') },
      { kind: 'sessiz-balonlar', title: 'Gürültüye Karşı', icon: 'shush', total: 4, meb: 'TODO-dogrula', gen: pop('Ses kirliliğini azaltan davranışları patlat!', 'Kısık ses, yalıtım ve ağaçlandırma ses kirliliğini azaltır.', GURULTU_HIT, GURULTU_WRONG), ders: 'İnsanları rahatsız eden yüksek seslere gürültü denir. Gürültü ses kirliliğine yol açar.', visual: img('shush') },
      { kind: 'tekno-dogru-mu', title: 'Işık ve Ses Doğru mu?', icon: 'checkered', total: T, meb: 'TODO-dogrula', gen: tf(TEKNO_TF, 'bulb'), ders: 'Işığı ve sesi gerektiği kadar kullanırız: ne gözümüzü ne kulağımızı yorarız.', visual: img('bulb2') },
      { kind: 'oyun-isik-festivali', title: 'Işık Festivali', icon: 'glowstar', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(AYDIN_Q), srt('Geçmişte mi, günümüzde mi?', 'Aydınlatma araçları.', DONEM_BINS, DONEM_ITEMS), mem('Lamba kartlarını eşleştir!', 'Aydınlatma araçları.', AYDIN_P), ch(ISIKKIR_Q), srt('Uygun mu?', 'Uygun aydınlatma.', UYGUN_BINS, UYGUN_ITEMS), ord(TUNEL_O)), ders: 'Festival başlıyor! Lambaları sırala, yıldızları ışık kirliliğinden koru.', visual: img('glowstar') },
      { kind: 'oyun-ses-studyosu', title: 'Ses Stüdyosu', icon: 'music', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(SES_Q), mt('Ses aracını göreviyle eşleştir.', 'Ses araçları.', SESARAC_P), srt('Güçlendirir mi, azaltır mı?', 'Ses şiddeti.', SIDDET_BINS, SIDDET_ITEMS), pop('Gürültüyü azaltanları patlat!', 'Ses kirliliğini önleme.', GURULTU_HIT, GURULTU_WRONG), tf(TEKNO_TF, 'speaker'), srt('Kirlilik yapar mı, önler mi?', 'Işık kirliliği.', KIRLILIK_BINS, KIRLILIK_ITEMS)), ders: 'Stüdyoda kayıt var! Ses araçlarını tanı, gürültüyü azalt.', visual: img('music') },
    ],
  },
  {
    id: 'u6',
    no: 6,
    title: 'İnsan ve Çevre',
    color: '#22a06b',
    dark: '#167a50',
    icon: 'recycle',
    acts: [
      { kind: 'tasarruf-israf', title: 'Tasarruf mu, İsraf mı?', icon: 'droplet', total: 4, meb: 'TODO-dogrula', gen: srt('Bu davranış tasarruf mu, israf mı?', 'Kaynakları gerektiği kadar kullanmak tasarruf, boşa harcamak israftır.', ISRAF_BINS, ISRAF_ITEMS), ders: 'Su, elektrik ve besin sınırlı kaynaklardır. Bunları gerektiği kadar kullanmaya tasarruf denir.', visual: img('droplet') },
      { kind: 'uc-kaynak', title: 'Üç Kaynak', icon: 'zap', total: 4, meb: 'TODO-dogrula', gen: srt('Bu davranış hangi kaynağı korur?', 'Işığı kapatmak elektriği, musluğu kapatmak suyu, yiyeceği kadar almak besini korur.', UCKAYNAK_BINS, UCKAYNAK_ITEMS), ders: 'Elektriği, suyu ve besinleri tasarruflu kullanmanın pek çok yolu vardır.', visual: img('zap') },
      { kind: 'bilincli-tuketici', title: 'Bilinçli Tüketici', icon: 'cart', total: T, meb: 'TODO-dogrula', gen: ch(TUKETICI_Q), ders: 'Bilinçli tüketici ihtiyacı kadar alır, israf etmez, enerji verimliliği yüksek (A sınıfı) ürünleri seçer.', points: ['İhtiyaç listesi yap', 'A sınıfı cihaz seç', 'İsraf etme'], visual: img('cart') },
      { kind: 'donusum-kutulari', title: 'Geri Dönüşüm Kutuları', icon: 'recycle', total: 4, meb: 'TODO-dogrula', gen: srt('Bu atık hangi geri dönüşüm kutusuna atılır?', 'Kâğıt, plastik ve metal atıklar ayrı kutularda toplanır.', KUTU_BINS, KUTU_ITEMS), ders: 'Geri dönüşüm, atıkları ayrı ayrı toplamakla başlar: kâğıt, plastik, cam ve metal.', visual: img('recycle') },
      { kind: 'donusur-mu', title: 'Dönüşür mü?', icon: 'balloon', total: 4, meb: 'TODO-dogrula', gen: pop('Geri dönüşüm kutusuna atılabilenleri patlat!', 'Kâğıt, cam, plastik ve metal geri dönüştürülebilir.', DONUSUR_HIT, DONUSUR_WRONG, DONUSUR_IMG), ders: 'Her atık geri dönüşüm kutusuna atılmaz. Islak mendil ve yemek artığı geri dönüşüm kutusuna girmez.', visual: img('wastebasket') },
      { kind: 'geri-donusum', title: 'Geri Dönüşüm', icon: 'recycle2', total: T, meb: 'TODO-dogrula', gen: ch(DONUSUM_Q), ders: 'Geri dönüşümde atık işlenip yeni ürüne dönüşür. Yeniden kullanımda ise eşya atılmadan tekrar kullanılır.', points: ['Atık pil: pil kutusuna', 'Atık yağ: lavaboya dökülmez'], visual: img('recycle2') },
      { kind: 'yeniden-kullan', title: 'Yeniden Kullan', icon: 'gift', total: 4, meb: 'TODO-dogrula', gen: mt('Eski eşyayı yeni göreviyle eşleştir.', 'Atmadan önce düşün: başka bir işe yarar mı?', YENIDEN_P), ders: 'Yeniden kullanım, bir eşyayı aynı ya da farklı amaçla tekrar kullanmaktır.', visual: img('gift') },
      { kind: 'cevre-sozlugu', title: 'Çevre Sözlüğü', icon: 'puzzle', total: 3, meb: 'TODO-dogrula', gen: mem('Sözcüğü açıklamasıyla eşleştir!', 'Çevreyle ilgili kavramlar.', CEVRE_P), ders: 'Kartları çevir; çevre sözcüklerini açıklamasıyla eşleştir!', visual: img('puzzle') },
      { kind: 'cevre-adimlari', title: 'Adım Adım Çevreci', icon: 'memo', total: 3, meb: 'TODO-dogrula', gen: ord(CEVRE_O), ders: 'Atıklar önce ayrı toplanır, sonra tesiste işlenir ve yeni ürüne dönüşür.', visual: img('memo') },
      { kind: 'cevre-koruma', title: 'Çevremizi Koruyalım', icon: 'tree', total: T, meb: 'TODO-dogrula', gen: ch(CEVRE_Q), ders: 'Toprak, hava ve su bütün canlılar için gereklidir. Çevre kirliliği canlılara zarar verir.', visual: img('tree') },
      { kind: 'cevre-dogru-mu', title: 'Çevre Doğru mu?', icon: 'checkered', total: T, meb: 'TODO-dogrula', gen: tf(CEVRE_TF, 'earth'), ders: 'Kaynakları tasarruflu kullanmak ve çevreyi korumak hepimizin görevidir.', visual: img('earth') },
      { kind: 'oyun-tasarruf-evi', title: 'Tasarruf Evi', icon: 'house', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(TUKETICI_Q), srt('Tasarruf mu, israf mı?', 'Kaynakları koruyalım.', ISRAF_BINS, ISRAF_ITEMS), srt('Hangi kaynağı korur?', 'Elektrik, su, besin.', UCKAYNAK_BINS, UCKAYNAK_ITEMS), tf(CEVRE_TF, 'house'), ch(CEVRE_Q), mem('Çevre sözcüklerini eşleştir!', 'Çevre sözlüğü.', CEVRE_P)), ders: 'Fındık’ın evinde tasarruf günü! Suyu, elektriği ve besini birlikte koruyun.', visual: img('house') },
      { kind: 'oyun-donusum-atolyesi', title: 'Dönüşüm Atölyesi', icon: 'recycle', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(DONUSUM_Q), srt('Hangi kutuya?', 'Geri dönüşüm kutuları.', KUTU_BINS, KUTU_ITEMS), pop('Dönüşebilenleri patlat!', 'Geri dönüştürülebilen atıklar.', DONUSUR_HIT, DONUSUR_WRONG, DONUSUR_IMG), mt('Eski eşyayı yeni göreviyle eşleştir.', 'Yeniden kullanım.', YENIDEN_P), ord(CEVRE_O)), ders: 'Atölyede hiçbir şey boşa gitmez! Atıkları ayır, eskiye yeni görev ver.', visual: img('recycle') },
    ],
  },
  {
    id: 'u7',
    no: 7,
    title: 'Basit Elektrik Devreleri',
    color: '#3b82f6',
    dark: '#1d4ed8',
    icon: 'battery',
    acts: [
      { kind: 'devre-elemanlari', title: 'Devre Elemanları', icon: 'battery', total: T, meb: 'TODO-dogrula', gen: ch(DEVRE_Q), ders: 'Basit elektrik devresi pil, ampul, anahtar ve iletken kablodan oluşur. Duy ampulü, pil yatağı pili tutar.', points: ['Pil: enerji verir', 'Ampul: ışık verir', 'Anahtar: açar, kapatır'], visual: img('battery') },
      { kind: 'eleman-gorev', title: 'Eleman ve Görevi', icon: 'link', total: 4, meb: 'TODO-dogrula', gen: mt('Devre elemanını göreviyle eşleştir.', 'Her devre elemanının bir görevi vardır.', ELEMAN_P), ders: 'Kablo elektriği taşır, anahtar devreyi açıp kapatır, ampul ışık verir.', visual: img('link') },
      { kind: 'devre-bilmeceleri', title: 'Devre Bilmeceleri', icon: 'puzzle', total: 3, meb: 'TODO-dogrula', gen: mem('Bilmeceyi devre elemanıyla eşleştir!', 'Her bilmece bir devre elemanını anlatır.', BILMECE_P), ders: 'Kartları çevir; bilmeceyi doğru devre elemanıyla eşleştir!', visual: img('thinking') },
      { kind: 'eleman-mi', title: 'Devre Elemanı mı?', icon: 'bulb', total: 4, meb: 'TODO-dogrula', gen: srt('Bu bir devre elemanı mı?', 'Pil, ampul, anahtar, kablo, duy ve pil yatağı devre elemanıdır.', ELEMANMI_BINS, ELEMANMI_ITEMS), ders: 'Devre kurmak için gerekli malzemeleri diğerlerinden ayıralım.', visual: img('bulb') },
      { kind: 'devre-kur', title: 'Devreyi Kur', icon: 'tools', total: 3, meb: 'TODO-dogrula', gen: ord(KUR_O), ders: 'Elektrik, pilin bir kutbundan çıkıp bütün elemanlardan geçerek diğer kutba döner. Devreyi yalnızca pille ve bir büyüğümüzle kurarız.', visual: img('tools') },
      { kind: 'ariza-dedektifi', title: 'Arıza Dedektifi', icon: 'detective', total: T, meb: 'TODO-dogrula', gen: ch(ARIZA_Q), ders: 'Ampul yanmıyorsa nedeni vardır: pil bitmiş, kablo kopmuş, ampul patlamış ya da anahtar açık kalmış olabilir.', points: ['Anahtar kapalı: ampul yanar', 'Anahtar açık: ampul yanmaz'], visual: img('detective') },
      { kind: 'ariza-balonlari', title: 'Arıza Balonları', icon: 'balloon', total: 4, meb: 'TODO-dogrula', gen: pop('Ampulün yanmasını engelleyen durumları patlat!', 'Bitmiş pil, kopuk kablo, patlak ampul ve açık anahtar devreyi çalıştırmaz.', ARIZA_HIT, ARIZA_WRONG), ders: 'Devrenin çalışması için bütün elemanlar sağlam ve birbirine bağlı olmalıdır.', visual: img('bulb2') },
      { kind: 'guvenli-deney', title: 'Güvenli Deney', icon: 'shield', total: 4, meb: 'TODO-dogrula', gen: srt('Bu davranış güvenli mi, tehlikeli mi?', 'Deneyler yalnızca pille ve bir büyüğün yanında yapılır. Prize asla dokunulmaz.', GUVENLI_BINS, GUVENLI_ITEMS), ders: 'Prizdeki elektrik çok tehlikelidir. Devre deneylerinde yalnızca pil kullanırız; hasarlı kabloyu büyüğümüze gösteririz.', visual: img('shield') },
      { kind: 'evdeki-devre', title: 'Evdeki Devre', icon: 'house', total: T, meb: 'TODO-dogrula', gen: ch(EV_Q), ders: 'Evimizdeki elektrik düğmeleri devredeki anahtar gibi çalışır: basınca devre tamamlanır, lamba yanar.', visual: img('house') },
      { kind: 'devre-dogru-mu', title: 'Devre Doğru mu?', icon: 'checkered', total: T, meb: 'TODO-dogrula', gen: tf(DEVRE_TF, 'battery'), ders: 'Devre elemanlarını ve çalışan devrenin koşullarını hatırlayalım.', visual: img('zap') },
      { kind: 'oyun-fener-atolyesi', title: 'Fener Atölyesi', icon: 'tools', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(DEVRE_Q), mt('Elemanı göreviyle eşleştir.', 'Devre elemanları.', ELEMAN_P), ord(KUR_O), srt('Devre elemanı mı?', 'Devre elemanları.', ELEMANMI_BINS, ELEMANMI_ITEMS), mem('Bilmeceyi elemanla eşleştir!', 'Devre bilmeceleri.', BILMECE_P), tf(DEVRE_TF, 'battery')), ders: 'Fındık bir el feneri yapıyor! Elemanları tanı, devreyi sırayla kur.', visual: img('tools') },
      { kind: 'oyun-ampulu-yak', title: 'Ampulü Yak', icon: 'bulb', total: OYUN, meb: 'TODO-dogrula', oyun: true, gen: karma(ch(ARIZA_Q), pop('Arızaları patlat!', 'Ampulün yanmasını engelleyen durumlar.', ARIZA_HIT, ARIZA_WRONG), ch(EV_Q), srt('Güvenli mi, tehlikeli mi?', 'Güvenli deney.', GUVENLI_BINS, GUVENLI_ITEMS), ord(KUR_O), tf(DEVRE_TF, 'bulb')), ders: 'Ampul yanmıyor! Arızayı bul, devreyi tamamla; güvenliği unutma.', visual: img('bulb') },
    ],
  },
]
