/**
 * SOSYAL BİLGİLER YOLU — 4. sınıf Sosyal Bilgiler çalışma kitabının 7 ünitesi, her ünite bir "ada":
 * konu konu sıralı etkinlikler + sonda oyunlar. Kaynak: docs/meb-kitaplar/analiz/sosyal-bilgiler-4.md
 * İçerik kitabın ölçtüğü konuların özgün sorularıdır (kitap sorusu kopyalanmadı).
 * Millî Mücadele yalnızca kesin ve yerleşik bilgilerle; güncel siyaset yok; çocuktan kişisel bilgi istenmez.
 * Kazanım kodu: docs/meb/sosyal-bilgiler-4-7.txt içinde konuya açıkça karşılık gelen kod varsa o, yoksa 'TODO-dogrula'.
 */
import type { SortQ } from '../../games/quiz/types'
import { ch, img, karma, mem, mt, ord, pop, rot, srt, tf, type Alan, type O, type P, type Q, type TF } from './yolKit'
export type { Act, Alan } from './yolKit'

const TODO = 'TODO-dogrula'

/* ================================================================================================
 * 1. ÜNİTE · BİREY VE TOPLUM
 * ================================================================================================ */
const KIMLIK_Q: Q[] = [
  { q: 'Resmî kimlik belgemizi hangi kurum verir?', a: 'Nüfus müdürlüğü', w: ['Okul müdürlüğü', 'Muhtarlık', 'Belediye'], ex: 'Kimlik kartları nüfus ve vatandaşlık işleri müdürlüklerince verilir.', img: 'memo' },
  { q: 'Kimlik kartındaki hangi bilgi yalnızca bize aittir?', a: 'T.C. kimlik numarası', w: ['Doğum tarihi', 'Uyruk', 'Soyadı'], ex: 'Her vatandaşın T.C. kimlik numarası farklıdır.', img: 'key' },
  { q: 'Hangi özelliğimiz hiç kimseyle aynı değildir?', a: 'Parmak izi', w: ['Saç rengi', 'Boy', 'Yaş'], ex: 'Parmak izimiz benzersizdir; ikizlerde bile farklıdır.', img: 'hand' },
  { q: 'Yeni kimlik kartına “akıllı kart” özelliğini ne kazandırır?', a: 'Elektronik çip', w: ['Fotoğraf', 'Kartın rengi', 'İmza'], ex: 'Karttaki elektronik çip (yonga) bilgileri saklar.', img: 'gear' },
  { q: 'Hangisinde resmî kimlik belgesi gerekir?', a: 'Okul kaydında', w: ['Parkta oynarken', 'Markete girerken', 'Bisiklet sürerken'], ex: 'Okul kaydı, sağlık hizmeti ve pasaport gibi resmî işlerde kimlik gerekir.', img: 'school' },
  { q: 'Kimlik kartında hangi bilgi bulunmaz?', a: 'Okul adı', w: ['Adı ve soyadı', 'Doğum tarihi', 'Seri numarası'], ex: 'Kimlik kartında okul bilgisi yer almaz.', img: 'thinking' },
  { q: 'Eskiden halk arasında kimlik belgesine ne denirdi?', a: 'Kafa kâğıdı', w: ['Yol kâğıdı', 'Ev kâğıdı', 'Okul kâğıdı'], ex: 'Kimlik belgesine kafa kâğıdı, nüfus kâğıdı gibi adlar verilmiştir.', img: 'scroll' },
]
const KIMLIK_TF: TF[] = [
  ['Her bireyin T.C. kimlik numarası farklıdır.', true, 'Kimlik numarası kişiye özeldir.'],
  ['Kimlik kartları yalnızca yetişkinlere verilir.', false, 'Doğan her çocuğa kimlik belgesi düzenlenir.'],
  ['Yeni kimlik kartlarında cinsiyete göre renk ayrımı yoktur.', true, 'Yeni kartlar herkes için aynı renktedir.'],
  ['Parmak izimiz başkasının parmak iziyle aynı olabilir.', false, 'Parmak izi benzersizdir.'],
  ['Ailedeki herkesin kimlik numarası aynıdır.', false, 'Her bireyin numarası farklıdır.'],
  ['Kimlik belgesi, vatandaşı olduğumuz devlet tarafından verilir.', true, 'Resmî kimliği devlet verir.'],
  ['Gözümüzdeki iris tabakası da benzersizdir.', true, 'İris de parmak izi gibi kişiye özeldir.'],
]
const OZELLIK_ITEMS: SortQ['items'] = [
  { label: 'Boy', img: 'ruler', bin: 'fiz' },
  { label: 'Göz rengi', img: 'eye', bin: 'fiz' },
  { label: 'Saç rengi', img: 'girl', bin: 'fiz' },
  { label: 'Kilo', img: 'scale', bin: 'fiz' },
  { label: 'Parmak izi', img: 'hand', bin: 'fiz' },
  { label: 'Dürüstlük', img: 'handshake', bin: 'kis' },
  { label: 'Cömertlik', img: 'gift', bin: 'kis' },
  { label: 'Meraklılık', img: 'magnifier', bin: 'kis' },
  { label: 'İyimserlik', img: 'happy', bin: 'kis' },
  { label: 'Alçak gönüllülük', img: 'heart', bin: 'kis' },
]
const OZELLIK_BINS: SortQ['bins'] = [
  { id: 'fiz', label: 'Fiziksel özellik', img: 'person', color: '#3b82f6' },
  { id: 'kis', label: 'Kişisel özellik', img: 'heart', color: '#ec4899' },
]
const ILGI_ITEMS: SortQ['items'] = [
  { label: 'Uzay belgeseli izlemeyi sevmek', img: 'rocket', bin: 'ilgi' },
  { label: 'Çiçek yetiştirmekten hoşlanmak', img: 'tulip', bin: 'ilgi' },
  { label: 'Hikâye kitabı biriktirmek', img: 'books', bin: 'ilgi' },
  { label: 'Müze gezmeyi sevmek', img: 'classical', bin: 'ilgi' },
  { label: 'Duyduğu şarkıyı hemen çalmak', img: 'violin', bin: 'yet' },
  { label: 'Kendi bestesini yapmak', img: 'music', bin: 'yet' },
  { label: 'Resmiyle ödül kazanmak', img: 'palette', bin: 'yet' },
  { label: 'Takımda başarılı basket oynamak', img: 'ball', bin: 'yet' },
]
const ILGI_BINS: SortQ['bins'] = [
  { id: 'ilgi', label: 'İlgi', img: 'heart', color: '#f59e0b' },
  { id: 'yet', label: 'Yetenek', img: 'medal', color: '#8b5cf6' },
]
const SAYGI_Q: Q[] = [
  { q: 'Kendimizi başkasının yerine koyup duygularını anlamaya ne denir?', a: 'Empati', w: ['Kronoloji', 'Yetenek', 'İhtiyaç'], ex: 'Empati, karşımızdakinin duygu ve düşüncelerini anlamaya çalışmaktır.', img: 'hug' },
  { q: 'Farklı düşünen arkadaşına anlayışla davranmak hangi değerdir?', a: 'Hoşgörü', w: ['Tasarruf', 'Cesaret', 'Merak'], ex: 'Hoşgörü, farklılıkları anlayışla karşılamaktır.', img: 'handshake' },
  { q: 'Arkadaşın senden farklı bir takımı tutuyor. Ne yaparsın?', a: 'Tercihine saygı duyarım', w: ['Onunla konuşmam', 'Onunla alay ederim', 'Takımını değiştirtirim'], ex: 'Herkesin tercihi farklı olabilir; saygı duyarız.', img: 'ball' },
  { q: '“Beş parmağın beşi bir olmaz” atasözü neyi anlatır?', a: 'İnsanların birbirinden farklı olduğunu', w: ['Tasarruf etmeyi', 'Çok çalışmayı', 'Erken kalkmayı'], ex: 'Hiç kimse bir diğeriyle aynı değildir.', img: 'hand' },
  { q: 'Bireysel farklılıklar nasıl görülmelidir?', a: 'Bir zenginlik olarak', w: ['Bir sorun olarak', 'Bir kusur olarak', 'Bir yarış olarak'], ex: 'Farklılıklar doğaldır ve zenginliktir.', img: 'friends' },
  { q: 'Hangisi empati kurulduğunu gösterir?', a: '“Üzüldüğünü anlıyorum.”', w: ['“Bana ne!”', '“Abartıyorsun.”', '“Sonra anlatırsın.”'], ex: 'Empati kuran kişi karşısındakinin duygusunu anlar.', img: 'heart' },
  { q: 'Arkadaşın konuşurken ne yapmak saygılı bir davranıştır?', a: 'Sözünü kesmeden dinlemek', w: ['Araya girmek', 'Başka yere bakmak', 'Gülüp geçmek'], ex: 'Dinlemek, başkasının düşüncesine saygıdır.', img: 'ear' },
]
const SAYGI_TF: TF[] = [
  ['Yaşımız büyüdükçe ilgi alanlarımız değişebilir.', true, 'İlgiler zamanla değişebilir.'],
  ['Herkes aynı olay karşısında aynı tepkiyi verir.', false, 'İnsanların duyguları ve tepkileri farklıdır.'],
  ['Herkesin bizim gibi düşünmesini beklemeliyiz.', false, 'Farklı düşüncelere saygı duyarız.'],
  ['Her insanın keşfedilmemiş yetenekleri olabilir.', true, 'Deneyerek yeteneklerimizi keşfederiz.'],
  ['Okuldaki kulüp çalışmaları yeteneklerimizi geliştirir.', true, 'Kulüpler ilgi ve yetenekleri destekler.'],
  ['Farklı özellikleri olan arkadaşımızı oyuna almayız.', false, 'Kimseyi dışlamayız.'],
]
const KRONO_O: O[] = [
  { q: 'Bir çocuğun hayatındaki olayları eskiden yeniye sırala.', s: ['Doğdu', 'Yürümeye başladı', 'Ana sınıfına gitti', 'Okuma yazma öğrendi'], ex: 'Olayların oluş sırasına göre dizilmesine kronoloji denir.', img: 'baby' },
  { q: 'Okul yaşamını eskiden yeniye sırala.', s: ['İlkokula başlamak', 'Ortaokula gitmek', 'Liseye gitmek', 'Üniversiteye gitmek'], ex: 'Kronolojik sıralama en eski olaydan başlar.', img: 'school' },
  { q: 'Bir günün olaylarını oluş sırasına göre diz.', s: ['Sabah uyanmak', 'Kahvaltı yapmak', 'Okula gitmek', 'Akşam yemeği yemek', 'Uyumak'], ex: 'Günlük olaylar da kronolojik sıraya konabilir.', img: 'clock' },
  { q: 'Aile olaylarını eskiden yeniye sırala.', s: ['Dedenin doğumu', 'Annenin doğumu', 'Senin doğumun', 'Kardeşinin doğumu'], ex: 'Önce büyüklerimiz, sonra biz doğarız.', img: 'calendar' },
]
const KAVRAM1_P: P[] = [
  ['Kronoloji', 'Olayları oluş sırasına dizme', 'calendar'],
  ['Empati', 'Kendini başkasının yerine koyma', 'hug'],
  ['Yetenek', 'Bir işi yapabilme becerisi', 'medal'],
  ['İlgi', 'Bir etkinliğe yakınlık duyma', 'heart'],
  ['Hoşgörü', 'Farklılıkları anlayışla karşılama', 'handshake'],
  ['Kimlik kartı', 'Kim olduğumuzu gösteren belge', 'memo'],
]

/* ================================================================================================
 * 2. ÜNİTE · KÜLTÜR VE MİRAS
 * ================================================================================================ */
const AILE_Q: Q[] = [
  { q: 'Büyüklerimizin anlattığı anıları dinlemek hangi yöntemdir?', a: 'Sözlü tarih', w: ['Yazılı kaynak', 'Görsel kaynak', 'Kroki çizimi'], ex: 'Büyüklerle görüşerek bilgi toplamaya sözlü tarih denir.', img: 'oldwoman' },
  { q: 'Aile tarihini araştırırken önce kiminle görüşmek uygundur?', a: 'Dede ve nineyle', w: ['Küçük kardeşle', 'Sınıf arkadaşıyla', 'Yeni komşuyla'], ex: 'Aile büyükleri geçmişin canlı tanıklarıdır.', img: 'oldman' },
  { q: 'Hangisi aile tarihinde görsel kaynaktır?', a: 'Eski fotoğraf albümü', w: ['Dedenin anlattığı anı', 'Yeni alınan tablet', 'Bugünkü hava durumu'], ex: 'Fotoğraflar geçmişi gösteren görsel kaynaklardır.', img: 'camera' },
  { q: 'Hangisi aile tarihinde yazılı kaynaktır?', a: 'Eski bir mektup', w: ['Ninenin ninnisi', 'Dedenin saati', 'Aile fotoğrafı'], ex: 'Mektup, karne, diploma gibi belgeler yazılı kaynaktır.', img: 'memo' },
  { q: 'Hangisi aile tarihi için kaynak olamaz?', a: 'Masal kitabı', w: ['Babanın ilkokul karnesi', 'Eski aile fotoğrafı', 'Ninenin anıları'], ex: 'Masallar hayal ürünüdür; aile geçmişini anlatmaz.', img: 'openbook' },
  { q: 'Sözlü tarih görüşmesinden önce ne hazırlanır?', a: 'Sorulacak sorular', w: ['Sınav kâğıdı', 'Oyun kuralları', 'Hava raporu'], ex: 'Görüşmeden önce sorular ve araç gereç hazırlanır.', img: 'pencil' },
  { q: 'Dededen kalan eski saat aile tarihinde ne sayılır?', a: 'Geçmişe ait bir nesne', w: ['Sözlü tarih', 'Yazılı kaynak', 'Kroki'], ex: 'Eski eşyalar aile geçmişi hakkında ipucu verir.', img: 'clock' },
]
const SOZLU_O: O[] = [
  { q: 'Sözlü tarih çalışmasının adımlarını sırala.', s: ['Görüşülecek kişiyi belirle', 'Soruları hazırla', 'Yer ve zamanı kararlaştır', 'Görüşmeyi yap', 'Kayıtları yazıya dök'], ex: 'Önce kişi ve sorular belirlenir, görüşmeden sonra kayıtlar düzenlenir.', img: 'microphone' },
  { q: 'Aile ağacı hazırlamayı sırala.', s: ['Büyüklerinden bilgi topla', 'İsimleri not et', 'Ağacı çiz', 'Ailenle paylaş'], ex: 'Bilgi toplamadan aile ağacı çizilemez.', img: 'tree' },
  { q: 'Aileyi en büyükten en küçüğe sırala.', s: ['Büyük dede', 'Dede', 'Baba', 'Çocuk'], ex: 'Kuşaklar büyükten küçüğe doğru sıralanır.', img: 'oldman' },
]
const OYUN_ITEMS: SortQ['items'] = [
  { label: 'Saklambaç', img: 'eyes', bin: 'gel' },
  { label: 'Seksek', img: 'shoe', bin: 'gel' },
  { label: 'Topaç çevirme', img: 'wood', bin: 'gel' },
  { label: 'Körebe', img: 'mask', bin: 'gel' },
  { label: 'Mendil kapmaca', img: 'running', bin: 'gel' },
  { label: 'Yakan top', img: 'ball', bin: 'gel' },
  { label: 'Bilgisayar oyunu', img: 'laptop', bin: 'yeni' },
  { label: 'Tablet oyunu', img: 'phone', bin: 'yeni' },
  { label: 'Oyun konsolu', img: 'videogame', bin: 'yeni' },
  { label: 'Uzaktan kumandalı araba', img: 'racecar', bin: 'yeni' },
  { label: 'Oyuncak robot', img: 'robot', bin: 'yeni' },
]
const OYUN_BINS: SortQ['bins'] = [
  { id: 'gel', label: 'Geleneksel oyun', img: 'friends', color: '#a16207' },
  { id: 'yeni', label: 'Günümüz oyunu', img: 'videogame', color: '#3b82f6' },
]
const OYUN_TF: TF[] = [
  ['Geleneksel oyunlar çoğunlukla sokakta ve bahçede oynanırdı.', true, 'Eskiden oyunlar daha çok dışarıda oynanırdı.'],
  ['Geleneksel oyunların çoğu grupça oynanır.', true, 'Saklambaç, körebe gibi oyunlar grup oyunudur.'],
  ['Eskiden topaçlar ahşaptan yapılırdı.', true, 'Günümüzde topaçlar çoğunlukla plastiktir.'],
  ['Saklambaçta ebe, saklananları bulmaya çalışır.', true, 'Ebe sayar, sonra saklananları arar.'],
  ['Bilgisayar oyunları geleneksel çocuk oyunudur.', false, 'Bilgisayar oyunları günümüz oyunlarıdır.'],
  ['Oyunlar ve oyuncaklar zamanla hiç değişmemiştir.', false, 'Teknoloji geliştikçe oyun ve oyuncaklar değişmiştir.'],
  ['Körebe oyununda ebenin gözleri bağlanır.', true, 'Ebe, gözleri kapalıyken arkadaşlarını yakalamaya çalışır.'],
]
const KULTUR_HIT = ['Bayram ziyareti', 'Halk oyunları', 'Türk kahvesi', 'El dokuması halı', 'Türküler', 'Kına gecesi', 'Çini sanatı', 'Büyüklerin elini öpmek']
const KULTUR_WRONG = ['Hamburger', 'Pizza', 'Tablet oyunu', 'Sudoku', 'Kot pantolon', 'Sushi']
const KULTUR_Q: Q[] = [
  { q: 'Millî kültür ögelerini görebileceğimiz müze hangisidir?', a: 'Etnografya müzesi', w: ['Uçak müzesi', 'Oyuncak fabrikası', 'Gözlemevi'], ex: 'Etnografya müzelerinde giysi, halı, el işi gibi kültür ögeleri sergilenir.', img: 'classical' },
  { q: 'Dil, tarih ve kültür birliği olan insan topluluğuna ne denir?', a: 'Millet', w: ['Mahalle', 'Kulüp', 'Takım'], ex: 'Ortak dil, tarih ve kültür milleti oluşturur.', img: 'trflag' },
  { q: 'Bayramda büyükleri ziyaret etmek neyi güçlendirir?', a: 'Aile bağlarını', w: ['Hava durumunu', 'Trafiği', 'Alışverişi'], ex: 'Bayram ziyaretleri birlik ve beraberliği artırır.', img: 'hug' },
  { q: 'Hangisi millî kültürümüze ait bir yiyecektir?', a: 'Baklava', w: ['Pizza', 'Hamburger', 'Sushi'], ex: 'Baklava geleneksel tatlılarımızdandır.', img: 'cake' },
  { q: 'Gelenek ve görenekler için hangisi doğrudur?', a: 'Kuşaktan kuşağa aktarılır', w: ['Kanunlarda yazılıdır', 'Yalnızca okulda öğrenilir', 'Her gün değişir'], ex: 'Gelenekler büyüklerden küçüklere aktarılarak yaşar.', img: 'oldwoman' },
  { q: 'Hangisi el sanatlarımızdan biridir?', a: 'Halı dokumacılığı', w: ['Bilgisayar tamiri', 'Araba yarışı', 'Uçak yapımı'], ex: 'Halıcılık, çinicilik, bakırcılık geleneksel el sanatlarıdır.', img: 'framed' },
]
const KAHRAMAN_P: P[] = [
  ['Hasan Tahsin', 'İzmir’de ilk kurşunu attı', 'newspaper'],
  ['Sütçü İmam', 'Maraş’ı savundu', 'shield'],
  ['Şahin Bey', 'Antep’i savundu', 'medal'],
  ['Ali Saip Bey', 'Urfa’yı savundu', 'star'],
  ['Kâzım Karabekir', 'Doğu Cephesi komutanı', 'compass'],
  ['İsmet İnönü', 'Batı Cephesi komutanı', 'map'],
  ['Şerife Bacı', 'Kağnıyla cephane taşıdı', 'snowflake'],
]
const MILLI_Q: Q[] = [
  { q: 'Mustafa Kemal Millî Mücadele’yi başlatmak için hangi şehre çıktı?', a: 'Samsun', w: ['İzmir', 'Bursa', 'Konya'], ex: 'Mustafa Kemal 19 Mayıs 1919’da Samsun’a çıktı.', img: 'ship' },
  { q: 'Türkiye Büyük Millet Meclisi hangi gün açıldı?', a: '23 Nisan 1920', w: ['19 Mayıs 1919', '30 Ağustos 1922', '29 Ekim 1923'], ex: 'TBMM 23 Nisan 1920’de Ankara’da açıldı.', img: 'classical' },
  { q: 'Cumhuriyet hangi gün ilan edildi?', a: '29 Ekim 1923', w: ['23 Nisan 1920', '19 Mayıs 1919', '9 Eylül 1922'], ex: 'Cumhuriyet 29 Ekim 1923’te ilan edildi.', img: 'trflag' },
  { q: 'Kahramanlığı nedeniyle Antep’e hangi unvan verildi?', a: 'Gazi', w: ['Şanlı', 'Kahraman', 'Yiğit'], ex: 'Antep’e “Gazi”, Urfa’ya “Şanlı”, Maraş’a “Kahraman” unvanı verildi.', img: 'medal' },
  { q: 'Kahramanlığı nedeniyle Maraş’a hangi unvan verildi?', a: 'Kahraman', w: ['Gazi', 'Şanlı', 'Ulu'], ex: 'Maraş, Kahramanmaraş adını aldı.', img: 'star' },
  { q: 'Türkiye Cumhuriyeti’nin ilk cumhurbaşkanı kimdir?', a: 'Mustafa Kemal Atatürk', w: ['İsmet İnönü', 'Kâzım Karabekir', 'Fevzi Çakmak'], ex: 'Atatürk, Millî Mücadele’nin lideri ve ilk cumhurbaşkanımızdır.', img: 'trflag' },
  { q: 'Hangi kongre Erzurum Kongresi’nden sonra toplandı?', a: 'Sivas Kongresi', w: ['Samsun Kongresi', 'İzmir Kongresi', 'Bursa Kongresi'], ex: 'Önce Erzurum, sonra Sivas Kongresi toplandı.', img: 'memo' },
  { q: 'Millî Mücadele’de kadınlar nasıl katkı sağladı?', a: 'Cepheye cephane taşıdılar', w: ['Hiç katılmadılar', 'Yalnızca izlediler', 'Yurt dışına gittiler'], ex: 'Şerife Bacı gibi kadın kahramanlar cepheye cephane taşıdı.', img: 'heart' },
]

/* ================================================================================================
 * 3. ÜNİTE · İNSANLAR, YERLER VE ÇEVRELER
 * ================================================================================================ */
const YON_Q: Q[] = [
  { q: 'Güneş hangi yönden doğar?', a: 'Doğu', w: ['Batı', 'Kuzey', 'Güney'], ex: 'Güneş doğudan doğar, batıdan batar.', img: 'sunrise' },
  { q: 'Sağ kolun güneşin doğduğu yeri gösteriyor. Önün hangi yöndür?', a: 'Kuzey', w: ['Güney', 'Doğu', 'Batı'], ex: 'Sağımız doğu ise önümüz kuzey, arkamız güney, solumuz batıdır.', img: 'compass' },
  { q: 'Kutup Yıldızı hangi yönü gösterir?', a: 'Kuzey', w: ['Güney', 'Doğu', 'Batı'], ex: 'Geceleri Kutup Yıldızı kuzeyi gösterir.', img: 'glowstar' },
  { q: 'Ağaç gövdelerinin yosunlu tarafı hangi yönü gösterir?', a: 'Kuzey', w: ['Güney', 'Doğu', 'Batı'], ex: 'Yosunlar güneş almayan kuzey tarafta oluşur.', img: 'evergreen' },
  { q: 'Yön bulmak için kullanılan araç hangisidir?', a: 'Pusula', w: ['Termometre', 'Cetvel', 'Terazi'], ex: 'Pusulanın renkli ucu kuzeyi gösterir.', img: 'compass' },
  { q: 'Kuzey ile doğunun arasındaki ara yön hangisidir?', a: 'Kuzeydoğu', w: ['Güneybatı', 'Kuzeybatı', 'Güneydoğu'], ex: 'Ara yönler iki ana yönün adıyla söylenir.', img: 'map' },
  { q: 'Yüzün kuzeye dönükse sol kolun hangi yönü gösterir?', a: 'Batı', w: ['Doğu', 'Güney', 'Kuzey'], ex: 'Kuzeye bakınca sağımız doğu, solumuz batıdır.', img: 'walking' },
  { q: 'Bilmediğimiz bir adresi bulmamıza hangisi yardım eder?', a: 'Navigasyon (GPS)', w: ['Termometre', 'Takvim', 'Hesap makinesi'], ex: 'GPS, konumumuzu ve gideceğimiz yolu gösterir.', img: 'satellite' },
]
const KROKI_TF: TF[] = [
  ['Kroki, bir yerin kuş bakışı kabataslak çizimidir.', true, 'Kroki göz kararı çizilir.'],
  ['Krokiler belirli bir ölçeğe göre çizilir.', false, 'Krokide ölçek kullanılmaz.'],
  ['Kroki, yer tarifini kolaylaştırır.', true, 'Adres bulmaya yardımcı olur.'],
  ['Fiziki haritada dağlar kahverengi ile gösterilir.', true, 'Yükseklik arttıkça renk kahverengiye döner.'],
  ['Fiziki haritada denizler yeşil ile gösterilir.', false, 'Denizler ve göller mavi ile gösterilir.'],
  ['Siyasi haritada il sınırlarını ve il adlarını görürüz.', true, 'Siyasi harita il ve ülke sınırlarını gösterir.'],
  ['Fiziki haritada deniz derinleştikçe mavi koyulaşır.', true, 'Koyu mavi daha derin yerleri gösterir.'],
  ['Fiziki haritada ovalar yeşil ile gösterilir.', true, 'Alçak düzlükler yeşil renktedir.'],
]
const UNSUR_ITEMS: SortQ['items'] = [
  { label: 'Dağ', img: 'mountain', bin: 'dogal' },
  { label: 'Göl', img: 'water2', bin: 'dogal' },
  { label: 'Orman', img: 'evergreen', bin: 'dogal' },
  { label: 'Deniz', img: 'wave', bin: 'dogal' },
  { label: 'Ova', img: 'herb', bin: 'dogal' },
  { label: 'Akarsu', img: 'droplet', bin: 'dogal' },
  { label: 'Köprü', img: 'construction', bin: 'beseri' },
  { label: 'Fabrika', img: 'factory', bin: 'beseri' },
  { label: 'Yol', img: 'car', bin: 'beseri' },
  { label: 'Okul', img: 'school', bin: 'beseri' },
  { label: 'Apartman', img: 'cityscape', bin: 'beseri' },
  { label: 'Oyun parkı', img: 'housegarden', bin: 'beseri' },
]
const UNSUR_BINS: SortQ['bins'] = [
  { id: 'dogal', label: 'Doğal unsur', img: 'mountain', color: '#16a34a' },
  { id: 'beseri', label: 'Beşerî unsur', img: 'cityscape', color: '#f59e0b' },
]
const HAVA_Q: Q[] = [
  { q: 'Hava olaylarını inceleyen bilim dalı hangisidir?', a: 'Meteoroloji', w: ['Arkeoloji', 'Kronoloji', 'Sosyoloji'], ex: 'Meteoroloji hava olaylarını inceler ve tahmin yapar.', img: 'cloudsun' },
  { q: 'Hava sıcaklığı hangi araçla ölçülür?', a: 'Termometre', w: ['Pusula', 'Terazi', 'Cetvel'], ex: 'Sıcaklık termometreyle ölçülür.', img: 'thermometer' },
  { q: 'Hangisi bir hava olayıdır?', a: 'Rüzgâr', w: ['Deprem', 'Dağ', 'Göl'], ex: 'Yağmur, kar, rüzgâr ve sis hava olaylarıdır.', img: 'cloud' },
  { q: 'Fırtına uyarısını duyan balıkçı ne yapmalı?', a: 'Denize açılmayı ertelemeli', w: ['Hemen denize açılmalı', 'Ağlarını denize bırakmalı', 'Uyarıyı önemsememeli'], ex: 'Hava tahminleri önlem almamızı sağlar.', img: 'ship' },
  { q: 'Don olacağını öğrenen çiftçi ne yapar?', a: 'Ürünlerini korumaya alır', w: ['Tarlayı sular', 'Hasadı bırakır', 'Hiçbir şey yapmaz'], ex: 'Çiftçiler hava durumuna göre önlem alır.', img: 'farmer' },
  { q: 'Hava yağmurlu olacaksa dışarı çıkarken yanımıza ne alırız?', a: 'Şemsiye', w: ['Güneş gözlüğü', 'Yüzme gözlüğü', 'Şapka'], ex: 'Hava durumuna göre giyinir ve hazırlanırız.', img: 'umbrella' },
  { q: 'Ülkemizde hava tahminlerini hangi kurum yapar?', a: 'Meteoroloji Genel Müdürlüğü', w: ['Nüfus Müdürlüğü', 'Türk Kızılay', 'Belediye zabıtası'], ex: 'Hava tahminlerini Meteoroloji Genel Müdürlüğü hazırlar.', img: 'satellite' },
]
const AFET_HIT = ['Deprem', 'Sel', 'Heyelan', 'Çığ', 'Fırtına', 'Hortum', 'Orman yangını']
const AFET_WRONG = ['Gökkuşağı', 'Gün batımı', 'Mevsim değişimi', 'Ay’ın doğuşu', 'Çiçek açması', 'Bulut']
const AFET_IMG: Record<string, string> = { Deprem: 'derelict', Sel: 'wave', Heyelan: 'rock', Çığ: 'snowflake', Fırtına: 'storm', Hortum: 'tornado', 'Orman yangını': 'fire', Gökkuşağı: 'rainbow', 'Gün batımı': 'sunrise', 'Ay’ın doğuşu': 'moon', 'Çiçek açması': 'flower', Bulut: 'cloud' }
const AFET_P: P[] = [
  ['Heyelan', 'Yamaçtaki toprağın kayması', 'rock'],
  ['Çığ', 'Kar kütlesinin yamaçtan kayması', 'snowflake'],
  ['Sel', 'Aşırı yağışla suların taşması', 'wave'],
  ['Deprem', 'Yer kabuğunun sarsılması', 'derelict'],
  ['Erozyon', 'Toprağın su ve rüzgârla taşınması', 'desert'],
  ['Fırtına', 'Çok şiddetli rüzgâr', 'storm'],
]
const DEPREM_ITEMS: SortQ['items'] = [
  { label: 'Deprem çantası hazırlamak', img: 'backpack', bin: 'once' },
  { label: 'Eşyaları duvara sabitlemek', img: 'tools', bin: 'once' },
  { label: 'Aile afet planı yapmak', img: 'memo', bin: 'once' },
  { label: 'Toplanma alanını öğrenmek', img: 'map', bin: 'once' },
  { label: 'Çök, kapan, tutun yapmak', img: 'shield', bin: 'an' },
  { label: 'Pencerelerden uzak durmak', img: 'house', bin: 'an' },
  { label: 'Asansöre binmemek', img: 'noentry', bin: 'an' },
  { label: 'Sakin kalmak', img: 'happy', bin: 'an' },
]
const DEPREM_BINS: SortQ['bins'] = [
  { id: 'once', label: 'Depremden önce', img: 'calendar', color: '#3b82f6' },
  { id: 'an', label: 'Deprem anında', img: 'zap', color: '#f59e0b' },
]

/* ================================================================================================
 * 4. ÜNİTE · BİLİM, TEKNOLOJİ VE TOPLUM
 * ================================================================================================ */
const MUCIT_P: P[] = [
  ['Edison', 'Ampul', 'scientist', 'bulb'],
  ['Graham Bell', 'Telefon', 'man', 'telephone'],
  ['Wright Kardeşler', 'Motorlu uçak', 'friends', 'airplane'],
  ['Marconi', 'Radyo', 'person', 'radio'],
  ['John Logie Baird', 'Televizyon', 'oldman', 'television'],
  ['Hezarfen Ahmet Çelebi', 'Kanat takıp uçma denemesi', 'boy', 'bird'],
]
const ESKI_ITEMS: SortQ['items'] = [
  { label: 'Gaz lambası', img: 'candle', bin: 'eski' },
  { label: 'Mektupla haberleşme', img: 'memo', bin: 'eski' },
  { label: 'At arabası', img: 'horse', bin: 'eski' },
  { label: 'Daktilo', img: 'scroll', bin: 'eski' },
  { label: 'Çevirmeli telefon', img: 'telephone', bin: 'eski' },
  { label: 'LED ampul', img: 'bulb', bin: 'yeni' },
  { label: 'E-posta', img: 'laptop', bin: 'yeni' },
  { label: 'Hızlı tren', img: 'train', bin: 'yeni' },
  { label: 'Akıllı telefon', img: 'phone', bin: 'yeni' },
  { label: 'Tablet bilgisayar', img: 'videogame', bin: 'yeni' },
]
const ESKI_BINS: SortQ['bins'] = [
  { id: 'eski', label: 'Geçmişte', img: 'hourglass', color: '#a16207' },
  { id: 'yeni', label: 'Günümüzde', img: 'rocket', color: '#3b82f6' },
]
const TEKNO_Q: Q[] = [
  { q: 'Teknolojik ürünler hayatımızı nasıl etkiler?', a: 'İşlerimizi kolaylaştırır', w: ['İşlerimizi zorlaştırır', 'Hiçbir etkisi olmaz', 'Yalnızca oyun oynatır'], ex: 'Teknoloji ulaşım, iletişim, sağlık ve eğitimde hayatı kolaylaştırır.', img: 'gear' },
  { q: 'Hangisi iletişim alanında kullanılan teknolojik bir üründür?', a: 'Telefon', w: ['Buzdolabı', 'Çamaşır makinesi', 'Ütü'], ex: 'Telefon uzaktaki insanlarla konuşmamızı sağlar.', img: 'phone' },
  { q: 'Hangisi ulaşım alanındaki bir teknolojik üründür?', a: 'Uçak', w: ['Radyo', 'Mikroskop', 'Fırın'], ex: 'Uçak uzak yerlere kısa sürede ulaşmamızı sağlar.', img: 'airplane' },
  { q: 'Yeni bir ürün ortaya koyan kişiye ne denir?', a: 'Mucit', w: ['Müşteri', 'Seyirci', 'Yolcu'], ex: 'İcat yapan kişiye mucit denir.', img: 'scientist' },
  { q: 'İnsanlar neden yeni icatlar yapar?', a: 'İhtiyaçlarını karşılamak için', w: ['Vakit geçirmek için', 'Çevreyi kirletmek için', 'Eşyaları bozmak için'], ex: 'İcatlar çoğunlukla bir ihtiyaçtan doğar.', img: 'bulb' },
  { q: 'Hangisi sağlık alanında kullanılan teknolojik bir üründür?', a: 'Röntgen cihazı', w: ['Traktör', 'Oyun konsolu', 'Elektrikli süpürge'], ex: 'Röntgen cihazı hastalıkların teşhisinde kullanılır.', img: 'hospital' },
  { q: 'Teknolojik ürünleri fazla kullanmak neye yol açabilir?', a: 'Göz yorgunluğuna', w: ['Daha iyi uykuya', 'Daha çok harekete', 'Daha güçlü kaslara'], ex: 'Ekrana uzun süre bakmak gözleri yorar; süreyi sınırlamalıyız.', img: 'eyes' },
]
const TEKNO_TF: TF[] = [
  ['Teknolojik ürünleri kullanım kılavuzuna göre kullanırız.', true, 'Kılavuz, doğru ve güvenli kullanımı anlatır.'],
  ['Islak elle prize dokunmak güvenlidir.', false, 'Islak elle elektrikli araçlara dokunmayız.'],
  ['Kullanmadığımız elektrikli aletleri kapatırız.', true, 'Böylece enerji tasarrufu yaparız.'],
  ['Bozulan elektrikli aleti kendimiz açıp tamir ederiz.', false, 'Bozulan aletleri yetkili servise götürürüz.'],
  ['Biten pilleri atık pil kutusuna atarız.', true, 'Piller doğaya zarar verir; ayrı toplanır.'],
  ['Teknolojik ürünlerin hiçbir zararı yoktur.', false, 'Yanlış ve aşırı kullanım sağlığa ve çevreye zarar verebilir.'],
  ['Ekran başında geçirdiğimiz süreyi sınırlamalıyız.', true, 'Uzun süre ekran kullanmak sağlığımızı olumsuz etkiler.'],
]
const ALAN_P: P[] = [
  ['Mikroskop', 'Küçük canlıları büyütür', 'microscope'],
  ['Teleskop', 'Gökyüzünü yakınlaştırır', 'telescope'],
  ['Uydu', 'Uzaydan bilgi ve görüntü iletir', 'satellite'],
  ['Hızlı tren', 'Şehirler arası hızlı ulaşım', 'train'],
  ['Yazıcı', 'Belgeyi kâğıda basar', 'printer'],
  ['Termometre', 'Sıcaklığı ölçer', 'thermometer'],
]
const ICAT_Q: Q[] = [
  { q: 'Ampul icat edilmeden önce evler nasıl aydınlatılırdı?', a: 'Mum ve gaz lambasıyla', w: ['Televizyonla', 'El feneriyle', 'Projektörle'], ex: 'Eskiden mum ve gaz lambası kullanılırdı.', img: 'candle' },
  { q: 'Telefon yaygınlaşmadan önce uzaktakilerle nasıl haberleşilirdi?', a: 'Mektupla', w: ['E-postayla', 'Görüntülü aramayla', 'Mesajla'], ex: 'Mektup eski bir haberleşme yoludur.', img: 'memo' },
  { q: 'Bir ürün tasarlarken ilk adım hangisidir?', a: 'İhtiyacı belirlemek', w: ['Ürünü satmak', 'Ürünü süslemek', 'Reklam yapmak'], ex: 'Tasarım, bir ihtiyacı fark etmekle başlar.', img: 'thinking' },
  { q: 'Tekerleğin icadı en çok hangi alanı kolaylaştırdı?', a: 'Ulaşımı', w: ['Haberleşmeyi', 'Aydınlanmayı', 'Isınmayı'], ex: 'Tekerlek yük ve insan taşımayı kolaylaştırdı.', img: 'wheel' },
  { q: 'Hangisi bir mucidin özelliğidir?', a: 'Meraklı ve sabırlı olmak', w: ['Çabuk vazgeçmek', 'Hiç soru sormamak', 'Denemekten korkmak'], ex: 'Mucitler merak eder, dener ve vazgeçmez.', img: 'magnifier' },
  { q: 'Çamaşır makinesi hayatımıza ne kazandırdı?', a: 'Zaman ve emek tasarrufu', w: ['Daha çok ev işi', 'Daha çok su taşıma', 'Daha az temizlik'], ex: 'Makineler işleri daha kısa sürede yapar.', img: 'tshirt' },
]

/* ================================================================================================
 * 5. ÜNİTE · ÜRETİM, DAĞITIM VE TÜKETİM
 * ================================================================================================ */
const IHTIYAC_ITEMS: SortQ['items'] = [
  { label: 'Su', img: 'droplet', bin: 'iht' },
  { label: 'Ekmek', img: 'bread', bin: 'iht' },
  { label: 'Kışlık mont', img: 'tshirt', bin: 'iht' },
  { label: 'Barınacak ev', img: 'house', bin: 'iht' },
  { label: 'Okul defteri', img: 'notebook', bin: 'iht' },
  { label: 'Oyun konsolu', img: 'videogame', bin: 'ist' },
  { label: 'Üçüncü oyuncak araba', img: 'racecar', bin: 'ist' },
  { label: 'Şeker ve çikolata', img: 'chocolate', bin: 'ist' },
  { label: 'Pahalı marka ayakkabı', img: 'shoe', bin: 'ist' },
  { label: 'Yeni model telefon', img: 'phone', bin: 'ist' },
]
const IHTIYAC_BINS: SortQ['bins'] = [
  { id: 'iht', label: 'İhtiyaç', img: 'bread', color: '#22c55e' },
  { id: 'ist', label: 'İstek', img: 'gift', color: '#ec4899' },
]
const MESLEK_P: P[] = [
  ['Çiftçi', 'Tarım', 'farmer', 'wheat'],
  ['Çoban', 'Hayvancılık', 'person', 'sheep'],
  ['Fabrika işçisi', 'Sanayi', 'man', 'factory'],
  ['Esnaf', 'Ticaret', 'woman', 'store'],
  ['Otel görevlisi', 'Turizm', 'boy', 'island'],
  ['Balıkçı', 'Balıkçılık', 'oldman', 'fish'],
  ['Kamyon şoförü', 'Taşımacılık', 'girl', 'truck'],
]
const URETIM_O: O[] = [
  { q: 'Ekmeğin sofraya gelişini sırala.', s: ['Buğday ekilir', 'Buğday hasat edilir', 'Un yapılır', 'Ekmek pişirilir', 'Markete dağıtılır', 'Sofrada yenir'], ex: 'Üretim, dağıtım ve tüketim birbirini izler.', img: 'bread' },
  { q: 'Sütün yolculuğunu sırala.', s: ['İnek sağılır', 'Süt fabrikada işlenir', 'Kutulanır', 'Markete taşınır', 'Evde içilir'], ex: 'Süt önce üretilir, sonra dağıtılır ve tüketilir.', img: 'milk' },
  { q: 'Bir ürünün üç aşamasını sırala.', s: ['Üretim', 'Dağıtım', 'Tüketim'], ex: 'Ürün üretilir, satış yerlerine dağıtılır ve tüketilir.', img: 'truck' },
  { q: 'Pamuklu tişörtün yolculuğunu sırala.', s: ['Pamuk toplanır', 'İplik yapılır', 'Kumaş dokunur', 'Tişört dikilir', 'Mağazada satılır'], ex: 'Ham madde işlenerek ürüne dönüşür.', img: 'tshirt' },
]
const TUKETICI_Q: Q[] = [
  { q: 'Bilinçli tüketici alışverişte önce neye bakar?', a: 'Son kullanma tarihine', w: ['Paketin rengine', 'Reklamdaki şarkıya', 'Rafın yüksekliğine'], ex: 'Son kullanma tarihi geçmiş ürün alınmaz.', img: 'calendar' },
  { q: 'Alışverişten sonra neyi mutlaka almalıyız?', a: 'Fiş ya da fatura', w: ['Reklam broşürü', 'Boş poşet', 'Mağaza askısı'], ex: 'Fiş, ürünü değiştirme ve iade hakkımızı korur.', img: 'memo' },
  { q: 'Gelir ve giderleri planlamaya ne denir?', a: 'Bütçe yapmak', w: ['Kroki çizmek', 'Reklam yapmak', 'Borç almak'], ex: 'Bütçe, gelir ve giderin dengelenmesidir.', img: 'coin' },
  { q: 'Harçlığının bir kısmını biriktirmeye ne denir?', a: 'Tasarruf', w: ['İsraf', 'Tüketim', 'Dağıtım'], ex: 'Tasarruf, kaynakları dikkatli kullanmak ve biriktirmektir.', img: 'banknote' },
  { q: 'Bozuk çıkan bir ürünü ne yaparız?', a: 'Fişiyle mağazaya geri götürürüz', w: ['Çöpe atarız', 'Sessizce saklarız', 'Arkadaşımıza veririz'], ex: 'Ayıplı ürünü değiştirmek tüketici hakkıdır.', img: 'package' },
  { q: 'Alışverişe çıkmadan önce ne hazırlamak iyi olur?', a: 'İhtiyaç listesi', w: ['Oyun listesi', 'Şarkı listesi', 'Davetli listesi'], ex: 'Liste, gereksiz harcamayı önler.', img: 'notebook' },
  { q: 'Gideri gelirinden fazla olan bir aile ne yapmalı?', a: 'Harcamalarını azaltmalı', w: ['Daha çok harcamalı', 'Bütçeyi bırakmalı', 'İsteklerini artırmalı'], ex: 'Denk bütçe için gider geliri aşmamalıdır.', img: 'balance' },
  { q: 'Gıda ürünlerinde güvenli olduğunu gösteren hangisidir?', a: 'TSE damgası', w: ['Parlak ambalaj', 'Büyük yazı', 'Çizgi film resmi'], ex: 'TSE damgası ürünün standartlara uygun olduğunu gösterir.', img: 'medal' },
]
const TASARRUF_TF: TF[] = [
  ['Dişimizi fırçalarken musluğu kapatırız.', true, 'Böylece su tasarrufu yaparız.'],
  ['Boş odanın ışığını açık bırakırız.', false, 'Gereksiz yanan ışıkları söndürürüz.'],
  ['Doğal kaynaklar sınırsızdır, dilediğimiz kadar kullanırız.', false, 'Kaynaklar sınırlıdır; dikkatli kullanmalıyız.'],
  ['Kâğıt, cam ve plastik geri dönüştürülebilir.', true, 'Geri dönüşüm kaynakları korur.'],
  ['Tabağımıza yiyebileceğimiz kadar yemek alırız.', true, 'Yiyecek israf edilmemelidir.'],
  ['İhtiyacımız olmayan şeyleri almak israftır.', true, 'Önce ihtiyaçlarımızı karşılarız.'],
  ['Damlayan musluğu tamir ettirmek gereksizdir.', false, 'Damlayan musluk çok su harcar.'],
  ['Eski defterin boş sayfalarını kullanmak tasarruftur.', true, 'Eşyaları sonuna kadar kullanırız.'],
]
const KAYNAK_HIT = ['Su', 'Orman', 'Toprak', 'Güneş', 'Rüzgâr', 'Maden', 'Petrol']
const KAYNAK_WRONG = ['Plastik şişe', 'Cam bardak', 'Kâğıt', 'Tablet', 'Naylon poşet', 'Benzin']

/* ================================================================================================
 * 6. ÜNİTE · ETKİN VATANDAŞLIK
 * ================================================================================================ */
const HAK_ITEMS: SortQ['items'] = [
  { label: 'Eğitim görmek', img: 'school', bin: 'hak' },
  { label: 'Oyun oynamak', img: 'ball', bin: 'hak' },
  { label: 'Sağlık hizmeti almak', img: 'hospital', bin: 'hak' },
  { label: 'Düşüncesini söylemek', img: 'raisedhand', bin: 'hak' },
  { label: 'Bir isme sahip olmak', img: 'baby', bin: 'hak' },
  { label: 'Ödevini yapmak', img: 'pencil', bin: 'sor' },
  { label: 'Odasını toplamak', img: 'broom', bin: 'sor' },
  { label: 'Okul eşyalarını korumak', img: 'seat', bin: 'sor' },
  { label: 'Kurallara uymak', img: 'trafficlight', bin: 'sor' },
  { label: 'Çevreyi temiz tutmak', img: 'wastebasket', bin: 'sor' },
]
const HAK_BINS: SortQ['bins'] = [
  { id: 'hak', label: 'Hakkım', img: 'star', color: '#3b82f6' },
  { id: 'sor', label: 'Sorumluluğum', img: 'handshake', color: '#f59e0b' },
]
const COCUK_Q: Q[] = [
  { q: 'Çocuk Hakları Sözleşmesi’ne göre kaç yaşına kadar herkes çocuktur?', a: '18', w: ['10', '12', '15'], ex: 'Sözleşmeye göre 18 yaşına kadar herkes çocuk sayılır.', img: 'baby' },
  { q: 'Okula gitmek çocukların hangi hakkıdır?', a: 'Eğitim hakkı', w: ['Oyun hakkı', 'Sağlık hakkı', 'İsim hakkı'], ex: 'Her çocuğun eğitim alma hakkı vardır.', img: 'school' },
  { q: 'Hastalanan çocuğun tedavi edilmesi hangi haktır?', a: 'Sağlık hakkı', w: ['Eğitim hakkı', 'Oyun hakkı', 'Barınma hakkı'], ex: 'Her çocuğun sağlık hizmeti alma hakkı vardır.', img: 'doctor' },
  { q: 'Çocuk hakları kimler içindir?', a: 'Bütün çocuklar', w: ['Yalnızca büyük çocuklar', 'Yalnızca şehirdeki çocuklar', 'Yalnızca çalışkan çocuklar'], ex: 'Haklar bütün çocuklar için eşittir.', img: 'friends' },
  { q: 'Parkta oynamak çocukların hangi hakkıyla ilgilidir?', a: 'Oyun ve dinlenme hakkı', w: ['Eğitim hakkı', 'İsim hakkı', 'Sağlık hakkı'], ex: 'Oyun oynamak ve dinlenmek her çocuğun hakkıdır.', img: 'kite' },
  { q: 'Hakkımıza saygı gösterilmediğinde ne yaparız?', a: 'Güvendiğimiz bir büyüğe anlatırız', w: ['Susar, kimseye söylemeyiz', 'Kavga ederiz', 'Okula gitmeyiz'], ex: 'Sorunu aile ya da öğretmenimizle paylaşırız.', img: 'teacher' },
  { q: 'Hangisi evdeki bir sorumluluğumuzdur?', a: 'Yatağımızı toplamak', w: ['Oyun oynamak', 'Dinlenmek', 'Sevilmek'], ex: 'Yaşımıza uygun ev işleri sorumluluğumuzdur.', img: 'bed' },
]
const OKUL_Q: Q[] = [
  { q: 'Sınıf başkanı nasıl belirlenmelidir?', a: 'Oylama (seçim) ile', w: ['Kura çekmeden, zorla', 'En uzun olan seçilerek', 'Yazı tura ile'], ex: 'Demokratik sınıfta başkan seçimle belirlenir.', img: 'raisedhand' },
  { q: 'Seçimde istediğimiz aday kazanmazsa ne yaparız?', a: 'Sonuca saygı duyarız', w: ['Seçimi tanımayız', 'Arkadaşlarımıza küseriz', 'Sınıfı terk ederiz'], ex: 'Demokraside çoğunluğun kararına saygı duyulur.', img: 'handshake' },
  { q: 'Okulda ilgimize göre katıldığımız etkinlik gruplarına ne denir?', a: 'Eğitsel kulüp', w: ['Nöbet grubu', 'Sıra arkadaşı', 'Servis grubu'], ex: 'Kulüpler sosyal ve eğitsel etkinlikler düzenler.', img: 'friends' },
  { q: 'Okuldaki bir sorunu çözmek için en doğru yol hangisidir?', a: 'Fikrimizi uygun dille söylemek', w: ['Bağırıp çağırmak', 'Hiç konuşmamak', 'Eşyalara zarar vermek'], ex: 'Düşüncemizi saygılı biçimde ifade ederiz.', img: 'microphone' },
  { q: 'Sınıf kuralları nasıl belirlenirse daha adil olur?', a: 'Herkesin görüşü alınarak', w: ['Tek kişinin isteğiyle', 'Yalnızca başkanın kararıyla', 'Rastgele seçilerek'], ex: 'Birlikte alınan kararlara herkes daha kolay uyar.', img: 'balance' },
  { q: 'Hangi kulüp çevreyi korumaya yönelik çalışır?', a: 'Çevre koruma kulübü', w: ['Satranç kulübü', 'Müzik kulübü', 'Spor kulübü'], ex: 'Her kulübün kendine özgü çalışmaları vardır.', img: 'recycle' },
]
const BAGIMSIZ_TF: TF[] = [
  ['Bağımsızlık, bir ülkenin kendi kararlarını kendisinin vermesidir.', true, 'Bağımsız ülke başka devletin yönetimi altında değildir.'],
  ['Özgürlük, başkalarına zarar verme hakkıdır.', false, 'Özgürlüğümüz başkasının hakkının başladığı yerde biter.'],
  ['İstiklal Marşı ve bayrağımız bağımsızlığımızın simgeleridir.', true, 'Bayrak ve marş bağımsızlık sembolleridir.'],
  ['Düşüncemizi saygılı biçimde söylemek özgürlüğümüzdür.', true, 'Düşünceyi ifade etmek bir özgürlüktür.'],
  ['Özgür birey, sorumluluklarını yerine getirmek zorunda değildir.', false, 'Özgürlük sorumlulukla birlikte yaşanır.'],
  ['Kendi kıyafetini seçebilmek bireysel özgürlüğe örnektir.', true, 'Kendi tercihlerimizi yapabilmek özgürlüktür.'],
  ['Ülkemiz Millî Mücadele ile bağımsızlığını korumuştur.', true, 'Millî Mücadele bağımsızlık için verilmiştir.'],
]
const HAKLAR_P: P[] = [
  ['Okula gitmek', 'Eğitim hakkı', 'school'],
  ['Aşı olmak', 'Sağlık hakkı', 'hospital'],
  ['Parkta oynamak', 'Oyun hakkı', 'ball'],
  ['Fikrini söylemek', 'Düşünceyi ifade hakkı', 'raisedhand'],
  ['Güvenli bir evde yaşamak', 'Barınma hakkı', 'house'],
  ['Kimlik almak', 'İsim ve vatandaşlık hakkı', 'memo'],
]

/* ================================================================================================
 * 7. ÜNİTE · KÜRESEL BAĞLANTILAR
 * ================================================================================================ */
const BASKENT_P: P[] = [
  ['Yunanistan', 'Atina', 'globe'],
  ['Bulgaristan', 'Sofya', 'map'],
  ['Gürcistan', 'Tiflis', 'mountain'],
  ['Ermenistan', 'Erivan', 'earth'],
  ['İran', 'Tahran', 'compass'],
  ['Irak', 'Bağdat', 'sun'],
  ['Suriye', 'Şam', 'desert'],
  ['Azerbaycan', 'Bakü', 'star'],
]
const KOMSU_HIT = ['Yunanistan', 'Bulgaristan', 'Gürcistan', 'Ermenistan', 'İran', 'Irak', 'Suriye', 'Azerbaycan (Nahçıvan)']
const KOMSU_WRONG = ['Japonya', 'Çin', 'Hindistan', 'Almanya', 'Brezilya', 'Mısır']
const KOMSU_Q: Q[] = [
  { q: 'Türkiye’nin kara sınırı komşusu kaç ülke vardır?', a: '8', w: ['5', '6', '10'], ex: 'Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Azerbaycan (Nahçıvan), İran, Irak ve Suriye.', img: 'map' },
  { q: 'Türkiye’nin başkenti neresidir?', a: 'Ankara', w: ['İstanbul', 'İzmir', 'Bursa'], ex: 'Başkentimiz Ankara’dır.', img: 'trflag' },
  { q: 'Hangi ülke Türkiye’nin batı komşusudur?', a: 'Yunanistan', w: ['İran', 'Irak', 'Gürcistan'], ex: 'Yunanistan ve Bulgaristan batıdaki komşularımızdır.', img: 'compass' },
  { q: 'Hangi ülke Türkiye’nin güney komşusudur?', a: 'Suriye', w: ['Bulgaristan', 'Gürcistan', 'Yunanistan'], ex: 'Suriye ve Irak güneydeki komşularımızdır.', img: 'sun' },
  { q: 'Hangi ülke Türkiye’nin doğu komşusudur?', a: 'İran', w: ['Yunanistan', 'Bulgaristan', 'Suriye'], ex: 'İran, Ermenistan, Gürcistan ve Azerbaycan (Nahçıvan) doğudadır.', img: 'sunrise' },
  { q: 'Bir ülkenin yönetim merkezi olan şehre ne denir?', a: 'Başkent', w: ['Liman', 'Kasaba', 'Köy'], ex: 'Devletin yönetim merkezi başkenttir.', img: 'cityscape' },
  { q: 'Hangisi Türkiye’nin komşusu değildir?', a: 'Japonya', w: ['Irak', 'Gürcistan', 'Bulgaristan'], ex: 'Japonya Asya’nın doğusunda, ülkemize çok uzaktadır.', img: 'globe' },
  { q: 'Bakü hangi ülkenin başkentidir?', a: 'Azerbaycan', w: ['Gürcistan', 'İran', 'Ermenistan'], ex: 'Azerbaycan’ın başkenti Bakü’dür.', img: 'star' },
]
const KULTUR7_TF: TF[] = [
  ['Her ülkenin kendine özgü yemekleri ve giysileri olabilir.', true, 'Kültür ülkeden ülkeye değişir.'],
  ['Farklı kültürlere saygı duymalıyız.', true, 'Saygı, barış içinde yaşamayı sağlar.'],
  ['Dünyadaki bütün ülkelerde aynı dil konuşulur.', false, 'Ülkelerde farklı diller konuşulur.'],
  ['Bizden farklı giyinen biriyle alay edebiliriz.', false, 'Farklılıklarla alay etmek yanlıştır.'],
  ['Her ülkenin bir bayrağı vardır.', true, 'Bayrak ülkenin simgesidir.'],
  ['Başka ülkelerdeki çocuklar oyun oynamaz.', false, 'Dünyanın her yerinde çocuklar oyun oynar.'],
  ['Farklı kültürleri tanımak bize yeni şeyler öğretir.', true, 'Kültürleri tanımak bakış açımızı genişletir.'],
  ['Ülkelerin para birimleri birbirinden farklı olabilir.', true, 'Her ülke kendi parasını kullanabilir.'],
]
const ULKE_ITEMS: SortQ['items'] = [
  { label: 'Yunanistan', img: 'globe', bin: 'komsu' },
  { label: 'Bulgaristan', img: 'map', bin: 'komsu' },
  { label: 'Gürcistan', img: 'mountain', bin: 'komsu' },
  { label: 'İran', img: 'compass', bin: 'komsu' },
  { label: 'Irak', img: 'sun', bin: 'komsu' },
  { label: 'Suriye', img: 'desert', bin: 'komsu' },
  { label: 'Japonya', img: 'sunrise', bin: 'uzak' },
  { label: 'Çin', img: 'earth', bin: 'uzak' },
  { label: 'Hindistan', img: 'elephant', bin: 'uzak' },
  { label: 'Brezilya', img: 'ball', bin: 'uzak' },
  { label: 'Almanya', img: 'car', bin: 'uzak' },
  { label: 'Mısır', img: 'desert', bin: 'uzak' },
]
const ULKE_BINS: SortQ['bins'] = [
  { id: 'komsu', label: 'Komşumuz', img: 'handshake', color: '#22c55e' },
  { id: 'uzak', label: 'Komşumuz değil', img: 'airplane', color: '#8b5cf6' },
]
const DUNYA_Q: Q[] = [
  { q: 'Başka bir ülkeden gelen arkadaşına nasıl davranırsın?', a: 'Onu oyunlara katarım', w: ['Ondan uzak dururum', 'Konuşmasına gülerim', 'Onu görmezden gelirim'], ex: 'Farklı kültürden arkadaşlarımıza saygı ve dostlukla yaklaşırız.', img: 'friends' },
  { q: 'Bir ülkeyi tanıtırken hangisi anlatılır?', a: 'Başkenti, dili ve bayrağı', w: ['Kendi sınıfımızın kuralları', 'Evimizin krokisi', 'Okulumuzun zil saati'], ex: 'Başkent, dil, bayrak ve kültür bir ülkeyi tanıtır.', img: 'globe' },
  { q: 'Farklı ülkelerin çocukları için hangisi ortaktır?', a: 'Oyun oynamayı sevmeleri', w: ['Aynı dili konuşmaları', 'Aynı bayrağı taşımaları', 'Aynı şehirde yaşamaları'], ex: 'Dilleri farklı olsa da bütün çocuklar oyunu sever.', img: 'ball' },
  { q: 'Dünya üzerindeki ülkelerin yerini hangisinden öğreniriz?', a: 'Dünya haritasından', w: ['Sınıf krokisinden', 'Takvimden', 'Termometreden'], ex: 'Dünya haritası ve küre ülkelerin konumunu gösterir.', img: 'earth' },
  { q: 'Farklı kültürleri tanımak için hangisi yapılabilir?', a: 'O ülkeyle ilgili kitap okumak', w: ['Hiç araştırma yapmamak', 'Farklılıkları küçümsemek', 'Yalnızca kendi oyunumuzu oynamak'], ex: 'Okumak ve araştırmak başka kültürleri tanıtır.', img: 'books' },
  { q: 'Ülkeler arasında iyi ilişkiler neyi sağlar?', a: 'Barış ve iş birliğini', w: ['Kavgayı', 'Yalnızlığı', 'Kıskançlığı'], ex: 'İyi komşuluk barış ve dostluk getirir.', img: 'handshake' },
]

/* ================================================================================================
 * EK BANKALAR (ikinci tur): her adaya 7 yeni etkinlik
 * ================================================================================================ */
/* --- 1. ünite ekleri --- */
const DUYGU_Q: Q[] = [
  { q: 'Arkadaşın yarışmayı kaybetti ve üzgün. Empati kuran biri ne der?', a: '“Üzgün olmanı anlıyorum.”', w: ['“Ben kazanırdım.”', '“Boş ver, önemsiz.”', '“Sana söylemiştim.”'], ex: 'Empati kuran kişi önce karşısındakinin duygusunu anlar.', img: 'sad' },
  { q: 'Sınıfa yeni gelen öğrenci yalnız oturuyor. Ne yaparsın?', a: 'Yanına gidip tanışırım', w: ['Görmezden gelirim', 'Arkasından konuşurum', 'Sırasını alırım'], ex: 'Kendimizi onun yerine koyarsak yalnız kalmak istemeyiz.', img: 'friends' },
  { q: 'Arkadaşın gözlük takmaya başladı. Hangisi doğru davranıştır?', a: 'Ona her zamanki gibi davranmak', w: ['Lakap takmak', 'Gözlüğüyle alay etmek', 'Onu oyuna almamak'], ex: 'Fiziksel farklılıklar alay konusu yapılmaz.', img: 'glasses' },
  { q: 'Sen resim, arkadaşın müzik seviyor. Bu durum neyi gösterir?', a: 'İlgilerin farklı olabileceğini', w: ['Birinin hatalı olduğunu', 'Arkadaş olamayacağınızı', 'Müziğin gereksiz olduğunu'], ex: 'Herkesin ilgi alanı farklı olabilir.', img: 'palette' },
  { q: 'Bir tartışmada görüşün kabul edilmedi. Ne yaparsın?', a: 'Karşı görüşü sakince dinlerim', w: ['Bağırırım', 'Küsüp giderim', 'Eşyaları fırlatırım'], ex: 'Farklı düşüncelere saygı duyarız.', img: 'ear' },
  { q: 'Arkadaşının doğum gününe gidemedin. O ne hissetmiş olabilir?', a: 'Üzüntü', w: ['Gurur', 'Korku', 'Sevinç'], ex: 'Duyguları tahmin etmek empati kurmamıza yardım eder.', img: 'cake' },
  { q: 'Hangisi hoşgörülü bir insanın davranışıdır?', a: 'Farklı görüşleri dinlemek', w: ['Yalnızca kendini haklı görmek', 'Farklı olanı dışlamak', 'Söz kesmek'], ex: 'Hoşgörülü insan farklılıkları doğal karşılar.', img: 'handshake' },
  { q: 'Tekerlekli sandalye kullanan arkadaşınla oyun kurarken ne yaparsın?', a: 'Herkesin katılabileceği bir oyun seçerim', w: ['Onu oyuna almam', 'Yalnızca koşmalı oyun seçerim', 'Ondan izlemesini isterim'], ex: 'Oyunları herkesin katılabileceği biçimde düzenleriz.', img: 'ball' },
]
const KULUP1_Q: Q[] = [
  { q: 'Resim yapmayı çok seven bir öğrenci hangi kursa katılabilir?', a: 'Resim kursu', w: ['Yüzme kursu', 'Satranç kursu', 'Gitar kursu'], ex: 'İlgimize uygun kurslar bizi geliştirir.', img: 'palette' },
  { q: 'Sesi güzel olan ve şarkı söylemeyi seven öğrenci nereye katılabilir?', a: 'Okul korosuna', w: ['Futbol takımına', 'Satranç kulübüne', 'Bilim kulübüne'], ex: 'Koro, müzik yeteneğini geliştirir.', img: 'music' },
  { q: 'Hangisi bir yeteneği anlatır?', a: 'Duyduğu ezgiyi hemen çalabilmek', w: ['Müzik dinlemeyi sevmek', 'Konsere gitmek istemek', 'Şarkıcıları merak etmek'], ex: 'Yetenek bir işi yapabilme becerisidir.', img: 'violin' },
  { q: 'Hangisi bir ilgiyi anlatır?', a: 'Yıldızlar hakkında kitap okumayı sevmek', w: ['Çok hızlı koşabilmek', 'Güzel resim çizebilmek', 'Zor problemi çözebilmek'], ex: 'İlgi, bir konuya yakınlık duymaktır.', img: 'telescope' },
  { q: 'Yeteneğimizi geliştirmek için ne yapmalıyız?', a: 'Düzenli çalışmalıyız', w: ['Hiç denememeliyiz', 'Hemen bırakmalıyız', 'Yalnızca izlemeliyiz'], ex: 'Yetenek çalışarak gelişir.', img: 'medal' },
  { q: 'Hayvanları çok seven biri ileride hangi mesleği seçebilir?', a: 'Veteriner', w: ['Pilot', 'Terzi', 'Marangoz'], ex: 'İlgilerimiz meslek seçimimize yön verebilir.', img: 'paw' },
  { q: 'Yeni bir yeteneğimizi nasıl keşfedebiliriz?', a: 'Farklı etkinlikleri deneyerek', w: ['Hiçbir şey denemeyerek', 'Hep aynı şeyi yaparak', 'Başkasını taklit ederek'], ex: 'Denedikçe neleri iyi yaptığımızı görürüz.', img: 'magnifier' },
  { q: 'Bitkilerle ilgilenmeyi seven öğrenci hangi kulübü seçebilir?', a: 'Çevre kulübü', w: ['Satranç kulübü', 'Müzik kulübü', 'Tiyatro kulübü'], ex: 'Kulüpler ilgilerimize göre seçilir.', img: 'seedling' },
]
const ZAMAN_TF: TF[] = [
  ['Kronolojik sıralamada en eski olay başa yazılır.', true, 'Sıralama eskiden yeniye doğru yapılır.'],
  ['Doğum günümüz, okula başladığımız günden sonradır.', false, 'Önce doğar, sonra okula başlarız.'],
  ['Takvim, olayların tarihini belirlememize yardım eder.', true, 'Gün, ay ve yılı takvimden öğreniriz.'],
  ['Zaman şeridi, olayları sırasıyla gösterir.', true, 'Zaman şeridinde olaylar tarih sırasına dizilir.'],
  ['Nisan ayı, mayıs ayından sonra gelir.', false, 'Nisan, mayıstan önce gelir.'],
  ['Aynı yıl içinde ocak ayındaki olay, aralık ayındakinden öncedir.', true, 'Ocak yılın ilk, aralık son ayıdır.'],
  ['Kronoloji yalnızca tarih kitaplarında işe yarar.', false, 'Kendi hayatımızdaki olayları da sıralayabiliriz.'],
  ['Hayatımızdaki önemli olayları tarih sırasına koyabiliriz.', true, 'Buna kişisel zaman şeridi denir.'],
]
const BENZERSIZ_ITEMS: SortQ['items'] = [
  { label: 'Parmak izi', img: 'hand', bin: 'tek' },
  { label: 'Gözün iris tabakası', img: 'eye', bin: 'tek' },
  { label: 'T.C. kimlik numarası', img: 'key', bin: 'tek' },
  { label: 'Kimlik kartı seri numarası', img: 'memo', bin: 'tek' },
  { label: 'İmza', img: 'pencil', bin: 'tek' },
  { label: 'Yaş', img: 'cake', bin: 'ortak' },
  { label: 'Boy', img: 'ruler', bin: 'ortak' },
  { label: 'Saç rengi', img: 'girl', bin: 'ortak' },
  { label: 'Doğum tarihi', img: 'calendar', bin: 'ortak' },
  { label: 'Ad', img: 'boy', bin: 'ortak' },
  { label: 'Kilo', img: 'scale', bin: 'ortak' },
]
const BENZERSIZ_BINS: SortQ['bins'] = [
  { id: 'tek', label: 'Yalnızca bana ait', img: 'key', color: '#8b5cf6' },
  { id: 'ortak', label: 'Başkasıyla aynı olabilir', img: 'friends', color: '#22c55e' },
]
const DUYGU_P: P[] = [
  ['Hediye almak', 'Sevinç', 'gift', 'happy'],
  ['Oyuncağın kırılması', 'Üzüntü', 'teddy', 'sad'],
  ['Karanlıkta ses duymak', 'Korku', 'moon', 'scared'],
  ['Sürpriz parti', 'Şaşkınlık', 'party', 'surprised'],
  ['Sırasının haksızca alınması', 'Öfke', 'noentry', 'angry'],
  ['Yarışmada birinci olmak', 'Gurur', 'trophy', 'medal'],
  ['Sahneye ilk kez çıkmak', 'Heyecan', 'theater', 'sparkles'],
]
const KART_HIT = ['Ad ve soyad', 'Doğum tarihi', 'T.C. kimlik numarası', 'Fotoğraf', 'Seri numarası', 'Cinsiyet', 'Uyruk', 'Son geçerlilik tarihi']
const KART_WRONG = ['Okul adı', 'Telefon numarası', 'Sevdiği renk', 'Tuttuğu takım', 'Karne notu', 'Hobisi', 'Sınıfı']
const ZAMAN_O: O[] = [
  { q: 'İnsanın yaşam dönemlerini sırala.', s: ['Bebeklik', 'Çocukluk', 'Gençlik', 'Yetişkinlik', 'Yaşlılık'], ex: 'İnsan doğar, büyür ve yaşlanır.', img: 'baby' },
  { q: 'Okul günlerini haftanın sırasına göre diz.', s: ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'], ex: 'Hafta pazartesi ile başlar.', img: 'calendar' },
  { q: 'Ayları yıl içindeki sırasına göre diz.', s: ['Ocak', 'Mart', 'Haziran', 'Eylül', 'Aralık'], ex: 'Yıl ocakla başlar, aralıkla biter.', img: 'calendar' },
  { q: 'Yılları eskiden yeniye sırala.', s: ['2012', '2016', '2019', '2023'], ex: 'Küçük sayılı yıl daha eskidir.', img: 'hourglass' },
  { q: 'Bir ağacın büyümesini sırala.', s: ['Tohum', 'Filiz', 'Fidan', 'Genç ağaç', 'Ulu ağaç'], ex: 'Canlıların gelişimi de kronolojik sıralanır.', img: 'seedling' },
  { q: 'Sınıfları eskiden yeniye sırala.', s: ['1. sınıf', '2. sınıf', '3. sınıf', '4. sınıf'], ex: 'Okul hayatımız 1. sınıfla başlar.', img: 'school' },
]

/* --- 2. ünite ekleri --- */
const MILLI2_Q: Q[] = [
  { q: 'Mustafa Kemal Samsun’a hangi tarihte çıktı?', a: '19 Mayıs 1919', w: ['23 Nisan 1920', '29 Ekim 1923', '30 Ağustos 1922'], ex: '19 Mayıs 1919, Millî Mücadele’nin başlangıcıdır.', img: 'ship' },
  { q: 'TBMM hangi şehirde açıldı?', a: 'Ankara', w: ['İstanbul', 'Sivas', 'Erzurum'], ex: 'Meclis 23 Nisan 1920’de Ankara’da açıldı.', img: 'classical' },
  { q: '23 Nisan’da hangi bayramı kutlarız?', a: 'Ulusal Egemenlik ve Çocuk Bayramı', w: ['Zafer Bayramı', 'Cumhuriyet Bayramı', 'Gençlik ve Spor Bayramı'], ex: 'TBMM’nin açıldığı gün çocuklara armağan edilmiştir.', img: 'balloon' },
  { q: '30 Ağustos’ta hangi bayramı kutlarız?', a: 'Zafer Bayramı', w: ['Cumhuriyet Bayramı', 'Çocuk Bayramı', 'Gençlik ve Spor Bayramı'], ex: '30 Ağustos 1922’de Büyük Zafer kazanıldı.', img: 'trflag' },
  { q: 'Mustafa Kemal Samsun’a hangi vapurla gitti?', a: 'Bandırma Vapuru', w: ['Gülcemal Vapuru', 'Nusret Gemisi', 'Hamidiye Gemisi'], ex: 'Bandırma Vapuru ile Samsun’a ulaştı.', img: 'ship' },
  { q: 'İzmir düşman işgalinden hangi tarihte kurtuldu?', a: '9 Eylül 1922', w: ['19 Mayıs 1919', '23 Nisan 1920', '29 Ekim 1923'], ex: 'Türk ordusu 9 Eylül 1922’de İzmir’e girdi.', img: 'medal' },
  { q: 'İşgale karşı halkın kurduğu ilk direniş birliklerine ne denir?', a: 'Kuvayımilliye', w: ['Düzenli ordu', 'Meclis', 'Kongre'], ex: 'Kuvayımilliye, halkın oluşturduğu millî kuvvetlerdir.', img: 'shield' },
  { q: 'Kahramanlığı nedeniyle Urfa’ya hangi unvan verildi?', a: 'Şanlı', w: ['Gazi', 'Kahraman', 'Yüce'], ex: 'Urfa, Şanlıurfa adını aldı.', img: 'star' },
  { q: 'Sakarya Zaferi’nden sonra Mustafa Kemal’e hangi unvan verildi?', a: 'Gazi', w: ['Şanlı', 'Kahraman', 'Efe'], ex: 'Meclis, Mustafa Kemal’e Gazi unvanı ve Mareşal rütbesi verdi.', img: 'medal' },
]
const OYUNB_Q: Q[] = [
  { q: 'Ebenin gözleri bağlanır, arkadaşlarını yakalamaya çalışır. Bu oyun hangisi?', a: 'Körebe', w: ['Seksek', 'Halat çekme', 'Mangala'], ex: 'Körebede ebe gözleri kapalı oynar.', img: 'mask' },
  { q: 'Yere çizilen karelerde tek ayakla sekerek oynanır. Bu oyun hangisi?', a: 'Seksek', w: ['Saklambaç', 'Topaç', 'Körebe'], ex: 'Seksekte taş atılır ve tek ayakla ilerlenir.', img: 'shoe' },
  { q: 'İple sarılıp fırlatılır ve sivri ucunda döner. Bu oyuncak hangisi?', a: 'Topaç', w: ['Uçurtma', 'Misket', 'Çember'], ex: 'Topaç, eskiden ahşaptan yapılırdı.', img: 'wood' },
  { q: 'İki takım bir ipin iki ucundan çeker. Bu oyun hangisi?', a: 'Halat çekme', w: ['İp atlama', 'Mendil kapmaca', 'Seksek'], ex: 'Halat çekme bir takım oyunudur.', img: 'biceps' },
  { q: 'Müzik durunca herkes oturacak yer arar. Bu oyun hangisi?', a: 'Sandalye kapmaca', w: ['Körebe', 'Yakan top', 'Saklambaç'], ex: 'Sandalye sayısı oyuncu sayısından bir eksiktir.', img: 'seat' },
  { q: 'Çukurlara taş dağıtılarak oynanan zekâ oyunu hangisidir?', a: 'Mangala', w: ['Seksek', 'Topaç', 'Halat çekme'], ex: 'Mangala iki kişiyle oynanan geleneksel bir zekâ oyunudur.', img: 'stone' },
  { q: 'Küçük cam bilyelerle oynanan oyun hangisidir?', a: 'Misket', w: ['Mangala', 'Körebe', 'İp atlama'], ex: 'Misket, bilye adıyla da bilinir.', img: 'gem' },
  { q: 'Üst üste dizilen kiremitler topla yıkılır. Bu oyun hangisi?', a: 'Dalye', w: ['Seksek', 'Körebe', 'Misket'], ex: 'Dalye iki takımla, top ve yassı kiremitlerle oynanır.', img: 'ball' },
  { q: 'Ebe sayar, diğerleri gizlenir. Bu oyun hangisi?', a: 'Saklambaç', w: ['Dalye', 'Mangala', 'Halat çekme'], ex: 'Saklambaçta ebe saklananları bulup sobeler.', img: 'eyes' },
]
const MIRAS_TF: TF[] = [
  ['Aile büyüklerimiz geçmişin canlı tanıklarıdır.', true, 'Onların anıları sözlü tarih kaynağıdır.'],
  ['Eski fotoğraflar aile tarihimiz hakkında bilgi verir.', true, 'Fotoğraflar görsel kaynaktır.'],
  ['Sözlü tarih görüşmesine soru hazırlamadan gidilir.', false, 'Sorular görüşmeden önce hazırlanır.'],
  ['Millî kültür ögelerini yalnızca evlerimizde görürüz.', false, 'Müzelerde, çarşılarda ve tarihî yapılarda da görürüz.'],
  ['Türkülerimiz kültür zenginliğimizi gösterir.', true, 'Türküler kültürümüzün önemli bir parçasıdır.'],
  ['Kültür ögeleri zaman içinde değişebilir.', true, 'Kültür yaşayan bir değerdir; zamanla değişir.'],
  ['Bayramlarımız millî kültürümüzün bir parçasıdır.', true, 'Bayramlar birlik ve beraberliği güçlendirir.'],
  ['Tarihî eserleri korumak yalnızca müze görevlilerinin işidir.', false, 'Ortak mirası korumak hepimizin sorumluluğudur.'],
  ['Görüşme sırasında izin alarak ses kaydı yapabiliriz.', true, 'Kayıt, bilgileri sonradan yazmamızı kolaylaştırır.'],
]
const KAYNAK2_ITEMS: SortQ['items'] = [
  { label: 'Ninenin çocukluk anısı', img: 'oldwoman', bin: 'sozlu' },
  { label: 'Dedenin askerlik hatırası', img: 'oldman', bin: 'sozlu' },
  { label: 'Halanın anlattığı düğün', img: 'woman', bin: 'sozlu' },
  { label: 'Annenin okul anıları', img: 'school', bin: 'sozlu' },
  { label: 'Amcanın göç hikâyesi', img: 'man', bin: 'sozlu' },
  { label: 'Eski mektup', img: 'memo', bin: 'yazili' },
  { label: 'İlkokul karnesi', img: 'notebook', bin: 'yazili' },
  { label: 'Diploma', img: 'scroll', bin: 'yazili' },
  { label: 'Anı defteri', img: 'book', bin: 'yazili' },
  { label: 'Eski gazete kupürü', img: 'newspaper', bin: 'yazili' },
  { label: 'Siyah beyaz fotoğraf', img: 'camera', bin: 'gorsel' },
  { label: 'Aile albümü', img: 'framed', bin: 'gorsel' },
  { label: 'Düğün videosu', img: 'television', bin: 'gorsel' },
  { label: 'Okul hatıra fotoğrafı', img: 'friends', bin: 'gorsel' },
  { label: 'Eski aile portresi', img: 'palette', bin: 'gorsel' },
]
const KAYNAK2_BINS: SortQ['bins'] = [
  { id: 'sozlu', label: 'Sözlü kaynak', img: 'microphone', color: '#f59e0b' },
  { id: 'yazili', label: 'Yazılı kaynak', img: 'memo', color: '#3b82f6' },
  { id: 'gorsel', label: 'Görsel kaynak', img: 'camera', color: '#ec4899' },
]
const BAYRAM_P: P[] = [
  ['23 Nisan', 'TBMM’nin açılışı', 'balloon'],
  ['19 Mayıs', 'Atatürk’ün Samsun’a çıkışı', 'ship'],
  ['30 Ağustos', 'Büyük Zafer', 'medal'],
  ['29 Ekim', 'Cumhuriyet’in ilanı', 'trflag'],
  ['Antep', '“Gazi” unvanı', 'star'],
  ['Urfa', '“Şanlı” unvanı', 'star2'],
  ['Maraş', '“Kahraman” unvanı', 'shield'],
]
const ATARIH_HIT = ['Eski fotoğraf', 'Dedenin anıları', 'Eski mektup', 'Diploma', 'Aile albümü', 'Eski karne', 'Ninenin sandığı']
const ATARIH_WRONG = ['Masal kitabı', 'Çizgi film', 'Hava durumu', 'Bilgisayar oyunu', 'Reklam broşürü', 'Yeni tablet']
const TARIH_O: O[] = [
  { q: 'Millî Mücadele’nin olaylarını eskiden yeniye sırala.', s: ['Samsun’a çıkış', 'Erzurum Kongresi', 'Sivas Kongresi', 'TBMM’nin açılması', 'Cumhuriyet’in ilanı'], ex: '1919’da Samsun, kongreler; 1920’de TBMM; 1923’te Cumhuriyet.', img: 'trflag' },
  { q: 'Zafere giden yolu eskiden yeniye sırala.', s: ['TBMM’nin açılması', 'Sakarya Zaferi', 'Büyük Taarruz', 'İzmir’in kurtuluşu', 'Cumhuriyet’in ilanı'], ex: 'Sakarya’dan sonra Büyük Taarruz yapıldı ve İzmir kurtarıldı.', img: 'medal' },
  { q: 'Millî bayramlarımızı yıl içindeki sırasına göre diz.', s: ['23 Nisan', '19 Mayıs', '30 Ağustos', '29 Ekim'], ex: 'Yıl içinde önce 23 Nisan, en son 29 Ekim kutlanır.', img: 'calendar' },
  { q: 'El dokuması halının yapılışını sırala.', s: ['Yün kırkılır', 'İp eğrilir', 'İp boyanır', 'Tezgâh kurulur', 'Halı dokunur'], ex: 'Halıcılık emek isteyen geleneksel bir el sanatıdır.', img: 'sheep' },
  { q: 'Saklambaç oyununu sırala.', s: ['Ebe seçilir', 'Ebe sayar', 'Herkes saklanır', 'Ebe arar', 'Bulunan sobelenir'], ex: 'Oyun, ebenin saymasıyla başlar.', img: 'eyes' },
  { q: 'Müze gezisini sırala.', s: ['Bilet alınır', 'Kurallar okunur', 'Eserler incelenir', 'Notlar alınır', 'Gezi sınıfta anlatılır'], ex: 'Müzede eserlere dokunmadan, sessizce gezeriz.', img: 'classical' },
]

/* --- 3. ünite ekleri --- */
const HARITA_Q: Q[] = [
  { q: 'Duvara asılı bir haritanın üst kısmı hangi yönü gösterir?', a: 'Kuzey', w: ['Güney', 'Doğu', 'Batı'], ex: 'Haritalarda üst kuzey, alt güney, sağ doğu, sol batıdır.', img: 'map' },
  { q: 'Duvara asılı bir haritanın sağ tarafı hangi yönü gösterir?', a: 'Doğu', w: ['Batı', 'Kuzey', 'Güney'], ex: 'Haritanın sağı doğu, solu batıdır.', img: 'compass' },
  { q: 'Dağları ve ovaları görmek için hangi haritaya bakarız?', a: 'Fiziki harita', w: ['Siyasi harita', 'Sınıf krokisi', 'Oturma planı'], ex: 'Fiziki harita yeryüzü şekillerini renklerle gösterir.', img: 'mountain' },
  { q: 'Bir ilin komşu illerini öğrenmek için hangi haritaya bakarız?', a: 'Siyasi harita', w: ['Fiziki harita', 'Hava durumu haritası', 'Deprem haritası'], ex: 'Siyasi harita il sınırlarını ve adlarını gösterir.', img: 'map' },
  { q: 'Bir yere tam tepeden bakarak görmeye ne denir?', a: 'Kuş bakışı', w: ['Yandan bakış', 'Karşıdan bakış', 'Alttan bakış'], ex: 'Kroki ve haritalar kuş bakışı görünüşle çizilir.', img: 'bird' },
  { q: 'Dünya’nın küçültülmüş modeline ne denir?', a: 'Küre', w: ['Kroki', 'Pusula', 'Takvim'], ex: 'Model küre, Dünya’nın şeklini gösterir.', img: 'globe' },
  { q: 'Evinin yolunu arkadaşına tarif etmek için en kolay ne çizersin?', a: 'Kroki', w: ['Fiziki harita', 'Sıcaklık grafiği', 'Zaman şeridi'], ex: 'Kroki, bir yeri basitçe tarif etmeye yarar.', img: 'pencil' },
  { q: 'Güneş akşam hangi yönde batar?', a: 'Batı', w: ['Doğu', 'Kuzey', 'Güney'], ex: 'Güneş doğudan doğar, batıdan batar.', img: 'sunrise' },
  { q: 'Karınca yuvalarının ağzı genellikle hangi yöne bakar?', a: 'Güney', w: ['Kuzey', 'Batı', 'Doğu'], ex: 'Karıncalar yuvanın toprağını kuzeye yığar; ağzı güneye bakar.', img: 'ant' },
]
const AFET_Q: Q[] = [
  { q: 'Deprem sırasında sınıftaysan ne yaparsın?', a: 'Sıranın yanında çök, kapan, tutun yaparım', w: ['Koşarak merdivene giderim', 'Pencereye yaklaşırım', 'Asansöre binerim'], ex: 'Sarsıntı bitene kadar çök, kapan, tutun yapılır.', img: 'shield' },
  { q: 'Sarsıntı bittikten sonra nereye gidilir?', a: 'Toplanma alanına', w: ['Asansöre', 'Balkona', 'Bodruma'], ex: 'Sakin biçimde binadan çıkılır ve toplanma alanına gidilir.', img: 'map' },
  { q: 'Selden korunmak için evler nereye yapılmamalıdır?', a: 'Dere yataklarına', w: ['Düz ve yüksek yerlere', 'Sağlam zeminlere', 'Yerleşim alanlarına'], ex: 'Dere yatakları taşkın sırasında su altında kalır.', img: 'wave' },
  { q: 'Heyelan ve erozyonu azaltmanın en iyi yolu hangisidir?', a: 'Yamaçları ağaçlandırmak', w: ['Ağaçları kesmek', 'Yamaca ev yapmak', 'Toprağı kazmak'], ex: 'Ağaç kökleri toprağı tutar.', img: 'evergreen' },
  { q: 'Çığ en çok nerede görülür?', a: 'Karlı ve dik yamaçlarda', w: ['Deniz kıyılarında', 'Düz ovalarda', 'Şehir merkezlerinde'], ex: 'Çığ, eğimli yerde biriken karın kaymasıdır.', img: 'snowflake' },
  { q: 'Deprem çantası evde nerede durmalıdır?', a: 'Kolay ulaşılan bir yerde', w: ['Kilitli dolapta', 'Çatı katında', 'Yatağın altındaki kutuda'], ex: 'Çanta, çıkışa yakın ve kolay alınır yerde durmalıdır.', img: 'backpack' },
  { q: 'Deprem çantasında düdük ne işe yarar?', a: 'Yerimizi duyurmaya', w: ['Oyun oynamaya', 'Müzik yapmaya', 'Hayvan çağırmaya'], ex: 'Düdük sesi yardım ekiplerinin bizi bulmasını kolaylaştırır.', img: 'bell' },
  { q: 'Fırtına sırasında dışarıdaysak nerelerden uzak durmalıyız?', a: 'Ağaç ve direk altlarından', w: ['Sağlam binalardan', 'Kapalı alanlardan', 'Evimizden'], ex: 'Fırtınada ağaç ve direkler devrilebilir.', img: 'storm' },
  { q: 'Deprem anında hangisi yapılmaz?', a: 'Asansöre binmek', w: ['Sakin kalmak', 'Başını korumak', 'Camlardan uzak durmak'], ex: 'Depremde asansör kullanılmaz.', img: 'noentry' },
]
const HAVA_TF: TF[] = [
  ['Hava durumu gün içinde değişebilir.', true, 'Sabah güneşli olan hava öğleden sonra yağmurlu olabilir.'],
  ['Meteoroloji, hava olaylarını inceleyen bilim dalıdır.', true, 'Meteoroloji uzmanları hava tahmini yapar.'],
  ['Hava tahminleri yalnızca çiftçilerin işine yarar.', false, 'Pilot, kaptan, sürücü ve hepimiz hava durumundan yararlanırız.'],
  ['Kar yağışı bir hava olayıdır.', true, 'Kar, yağmur, dolu ve sis hava olayıdır.'],
  ['Deprem bir hava olayıdır.', false, 'Deprem yer kabuğundaki sarsıntıdır, hava olayı değildir.'],
  ['Hava durumuna göre giyinmek sağlığımızı korur.', true, 'Soğukta kalın, sıcakta ince giyiniriz.'],
  ['Ülkemizin her yerinde hava aynı anda aynıdır.', false, 'Aynı gün farklı illerde farklı hava olayları görülür.'],
  ['Rüzgârın yönü ve hızı ölçülebilir.', true, 'Meteoroloji istasyonlarında rüzgâr da ölçülür.'],
  ['Sisli havada sürücüler daha dikkatli olmalıdır.', true, 'Sis görüş mesafesini azaltır.'],
]
const CANTA_ITEMS: SortQ['items'] = [
  { label: 'Su', img: 'droplet', bin: 'girer' },
  { label: 'El feneri', img: 'bulb', bin: 'girer' },
  { label: 'Düdük', img: 'bell', bin: 'girer' },
  { label: 'Pilli radyo', img: 'radio', bin: 'girer' },
  { label: 'İlk yardım malzemesi', img: 'bandage', bin: 'girer' },
  { label: 'Yedek pil', img: 'battery', bin: 'girer' },
  { label: 'Konserve yiyecek', img: 'can', bin: 'girer' },
  { label: 'Taze meyve', img: 'strawberry', bin: 'girmez' },
  { label: 'Dondurma', img: 'icecream', bin: 'girmez' },
  { label: 'Oyun konsolu', img: 'videogame', bin: 'girmez' },
  { label: 'Futbol topu', img: 'ball', bin: 'girmez' },
  { label: 'Cam vazo', img: 'glass', bin: 'girmez' },
  { label: 'Taze süt', img: 'milk', bin: 'girmez' },
]
const CANTA_BINS: SortQ['bins'] = [
  { id: 'girer', label: 'Çantaya girer', img: 'backpack', color: '#22c55e' },
  { id: 'girmez', label: 'Çantaya girmez', img: 'noentry', color: '#ef4444' },
]
const HAVA_P: P[] = [
  ['Yağmur', 'Buluttan su damlalarının düşmesi', 'rain'],
  ['Kar', 'Buz kristalleri hâlinde yağış', 'snowflake'],
  ['Sis', 'Yere yakın bulut', 'cloud'],
  ['Rüzgâr', 'Havanın yer değiştirmesi', 'kite'],
  ['Dolu', 'Buz taneleri hâlinde yağış', 'ice'],
  ['Şimşek', 'Gökyüzünde ışık çakması', 'zap'],
  ['Gökkuşağı', 'Yağmurdan sonra görülen renkler', 'rainbow'],
]
const YONB_HIT = ['Pusula', 'Kutup Yıldızı', 'Güneşin doğuşu', 'Ağaçtaki yosun', 'Karınca yuvası', 'Navigasyon']
const YONB_WRONG = ['Termometre', 'Takvim', 'Cetvel', 'Terazi', 'Gökkuşağı', 'Düdük', 'Büyüteç']
const YER_O: O[] = [
  { q: 'Deprem anında yapılacakları sırala.', s: ['Sakin ol', 'Çök', 'Kapan', 'Tutun', 'Sarsıntı bitince dışarı çık'], ex: 'Sarsıntı bitmeden yerimizden ayrılmayız.', img: 'shield' },
  { q: 'Kroki çizmeyi sırala.', s: ['Çizeceğin yeri seç', 'Kuş bakışı düşün', 'Yolları çiz', 'Binaları yerleştir', 'İsimleri yaz'], ex: 'Kroki göz kararı ve kuş bakışı çizilir.', img: 'pencil' },
  { q: 'Fiziki harita renklerini alçaktan yükseğe sırala.', s: ['Mavi (deniz)', 'Yeşil (ova)', 'Sarı (plato)', 'Kahverengi (dağ)'], ex: 'Yükseklik arttıkça renk yeşilden kahverengiye döner.', img: 'mountain' },
  { q: 'Hava tahmininin hazırlanışını sırala.', s: ['Ölçümler yapılır', 'Veriler toplanır', 'Tahmin hazırlanır', 'Halka duyurulur', 'Önlem alınır'], ex: 'Uzmanlar ölçüm yapar, tahminleri bize duyurur.', img: 'cloudsun' },
  { q: 'Deprem çantası hazırlamayı sırala.', s: ['Liste yap', 'Malzemeleri topla', 'Çantaya yerleştir', 'Kolay ulaşılır yere koy', 'Düzenli kontrol et'], ex: 'Çantadaki su ve yiyecekler belirli aralıklarla yenilenir.', img: 'backpack' },
  { q: 'Yerleşim yerlerini küçükten büyüğe sırala.', s: ['Sokak', 'Mahalle', 'İlçe', 'İl', 'Ülke'], ex: 'Sokaklar mahalleyi, mahalleler ilçeyi, ilçeler ili oluşturur.', img: 'houses' },
]

/* --- 4. ünite ekleri --- */
const ALAN4_Q: Q[] = [
  { q: 'Akıllı tahta en çok hangi alanda kullanılır?', a: 'Eğitim', w: ['Ulaşım', 'Tarım', 'Sağlık'], ex: 'Akıllı tahta dersleri görsel hâle getirir.', img: 'school' },
  { q: 'Traktör hangi alanda işleri kolaylaştırır?', a: 'Tarım', w: ['İletişim', 'Eğitim', 'Sağlık'], ex: 'Traktörle tarla daha kısa sürede sürülür.', img: 'tractor' },
  { q: 'Ambulans hangi alanda kullanılan bir araçtır?', a: 'Sağlık', w: ['Tarım', 'Eğitim', 'Eğlence'], ex: 'Ambulans hastaları hızla hastaneye ulaştırır.', img: 'ambulance' },
  { q: 'Uydu sayesinde hangisini yapabiliriz?', a: 'Uzak ülkedeki maçı canlı izlemek', w: ['Ekmek pişirmek', 'Çamaşır yıkamak', 'Tarla sürmek'], ex: 'Uydular görüntü ve ses sinyallerini dünyaya iletir.', img: 'satellite' },
  { q: 'Hangisi evde işleri kolaylaştıran bir teknolojik üründür?', a: 'Bulaşık makinesi', w: ['Teleskop', 'Röntgen cihazı', 'Traktör'], ex: 'Ev aletleri zaman ve emek kazandırır.', img: 'plate' },
  { q: 'Gökyüzünü incelemek için hangi araç kullanılır?', a: 'Teleskop', w: ['Mikroskop', 'Termometre', 'Pusula'], ex: 'Teleskop uzaktaki gök cisimlerini yakınlaştırır.', img: 'telescope' },
  { q: 'Çok küçük canlıları görmek için hangi araç kullanılır?', a: 'Mikroskop', w: ['Teleskop', 'Dürbün', 'Fener'], ex: 'Mikroskop gözle görülmeyenleri büyütür.', img: 'microscope' },
  { q: 'Bilgiye en hızlı ulaşmamızı sağlayan teknoloji hangisidir?', a: 'İnternet', w: ['Mektup', 'Daktilo', 'Gaz lambası'], ex: 'İnternet bilgiye kısa sürede ulaşmamızı sağlar.', img: 'laptop' },
  { q: 'Hasta bir kişinin ateşini ölçmek için ne kullanılır?', a: 'Termometre', w: ['Cetvel', 'Terazi', 'Pusula'], ex: 'Vücut sıcaklığı termometreyle ölçülür.', img: 'thermometer2' },
]
const DEGISIM_Q: Q[] = [
  { q: 'Buzdolabı yokken yiyecekler nasıl uzun süre saklanırdı?', a: 'Kurutularak ya da serin kilerde', w: ['Güneşte bekletilerek', 'Suya atılarak', 'Açıkta bırakılarak'], ex: 'Kurutma ve kiler eski saklama yöntemleridir.', img: 'jar' },
  { q: 'Matbaa en çok neyi kolaylaştırdı?', a: 'Kitapların çoğaltılmasını', w: ['Yemek pişirmeyi', 'Yolculuk yapmayı', 'Ev ısıtmayı'], ex: 'Matbaadan önce kitaplar elle yazılırdı.', img: 'books' },
  { q: 'Hesap makinesinden önce hesap için hangisi kullanılırdı?', a: 'Abaküs', w: ['Pusula', 'Teleskop', 'Radyo'], ex: 'Abaküs eski bir hesap aracıdır.', img: 'abacus' },
  { q: 'Otomobil yokken insanlar uzak yerlere çoğunlukla nasıl giderdi?', a: 'At ve at arabasıyla', w: ['Uçakla', 'Metroyla', 'Hızlı trenle'], ex: 'Eskiden ulaşımda hayvan gücünden yararlanılırdı.', img: 'horse' },
  { q: 'Bilgisayardan önce resmî yazılar hangi araçla yazılırdı?', a: 'Daktilo', w: ['Yazıcı', 'Tablet', 'Projeksiyon'], ex: 'Daktilo, tuşlara basılarak yazı yazılan bir makinedir.', img: 'memo' },
  { q: 'Eskiden haberler insanlara en çok nasıl ulaşırdı?', a: 'Gazete ve radyoyla', w: ['Sosyal medyayla', 'Akıllı telefonla', 'E-postayla'], ex: 'Günümüzde haberlere internetten anında ulaşabiliyoruz.', img: 'newspaper' },
  { q: 'Fotoğraf makineleri zamanla nasıl değişti?', a: 'Küçüldü ve dijital oldu', w: ['Büyüdü ve ağırlaştı', 'Hiç değişmedi', 'Kullanılmaz oldu'], ex: 'Bugün telefonlarla bile fotoğraf çekebiliyoruz.', img: 'camera' },
  { q: 'Elektrik yaygınlaşmadan önce çamaşırlar nasıl yıkanırdı?', a: 'Elde, leğende', w: ['Çamaşır makinesinde', 'Bulaşık makinesinde', 'Kuru temizlemede'], ex: 'Çamaşır makinesi büyük bir zaman tasarrufu sağladı.', img: 'soap' },
]
const BILIM_TF: TF[] = [
  ['Mucitler ilk denemede her zaman başarılı olur.', false, 'Pek çok icat, defalarca denemeden sonra ortaya çıkmıştır.'],
  ['İcatlar insanların ihtiyaçlarından doğar.', true, 'Sorunlara çözüm ararken icatlar yapılır.'],
  ['Çocuklar da özgün ürün fikirleri geliştirebilir.', true, 'Merak eden ve deneyen herkes fikir üretebilir.'],
  ['Teknolojik ürünler zamanla gelişir ve değişir.', true, 'Telefonlar, arabalar, bilgisayarlar sürekli gelişir.'],
  ['Ampul, evlerin aydınlatılmasını kolaylaştırmıştır.', true, 'Ampulden önce mum ve gaz lambası kullanılırdı.'],
  ['Wright Kardeşler telefonu icat etmiştir.', false, 'Wright Kardeşler motorlu uçağı uçurdu; telefonu Graham Bell geliştirdi.'],
  ['Bir icat yapmak için merak etmek ve gözlem yapmak önemlidir.', true, 'Mucitler çevrelerini dikkatle gözlemler.'],
  ['Eski teknolojik ürünlerin günümüzdekilerden farkı yoktur.', false, 'Ürünler daha hızlı, küçük ve kullanışlı hâle gelmiştir.'],
  ['Radyo, sesleri uzak yerlere ulaştırır.', true, 'Radyo bir iletişim aracıdır.'],
]
const ALAN4_ITEMS: SortQ['items'] = [
  { label: 'Telefon', img: 'phone', bin: 'ilet' },
  { label: 'Radyo', img: 'radio', bin: 'ilet' },
  { label: 'Televizyon', img: 'television', bin: 'ilet' },
  { label: 'E-posta', img: 'laptop', bin: 'ilet' },
  { label: 'Uydu', img: 'satellite', bin: 'ilet' },
  { label: 'Uçak', img: 'airplane', bin: 'ulas' },
  { label: 'Tren', img: 'train', bin: 'ulas' },
  { label: 'Otobüs', img: 'bus', bin: 'ulas' },
  { label: 'Gemi', img: 'ship', bin: 'ulas' },
  { label: 'Bisiklet', img: 'bicycle', bin: 'ulas' },
  { label: 'Röntgen cihazı', img: 'hospital', bin: 'sag' },
  { label: 'Ateş ölçer', img: 'thermometer2', bin: 'sag' },
  { label: 'Stetoskop', img: 'stethoscope', bin: 'sag' },
  { label: 'Ambulans', img: 'ambulance', bin: 'sag' },
  { label: 'Tansiyon aleti', img: 'heart', bin: 'sag' },
]
const ALAN4_BINS: SortQ['bins'] = [
  { id: 'ilet', label: 'İletişim', img: 'phone', color: '#3b82f6' },
  { id: 'ulas', label: 'Ulaşım', img: 'train', color: '#f59e0b' },
  { id: 'sag', label: 'Sağlık', img: 'hospital', color: '#ef4444' },
]
const ESKIYENI_P: P[] = [
  ['Gaz lambası', 'Ampul', 'candle', 'bulb'],
  ['Mektup', 'E-posta', 'memo', 'laptop'],
  ['At arabası', 'Otomobil', 'horse', 'car'],
  ['Abaküs', 'Hesap makinesi', 'abacus', 'numbers'],
  ['Çamaşır leğeni', 'Çamaşır makinesi', 'soap', 'tshirt'],
  ['Kağnı', 'Kamyon', 'cow', 'truck'],
  ['Yelkenli gemi', 'Motorlu gemi', 'wave', 'ship'],
]
const URUN_HIT = ['Telefon', 'Bilgisayar', 'Televizyon', 'Buzdolabı', 'Uçak', 'Mikroskop', 'Çamaşır makinesi']
const URUN_WRONG = ['Taş', 'Ağaç', 'Nehir', 'Bulut', 'Çiçek', 'Kum', 'Kuş']
const GELISIM_O: O[] = [
  { q: 'Haberleşme araçlarını eskiden yeniye sırala.', s: ['Ulak', 'Mektup', 'Telgraf', 'Telefon', 'Akıllı telefon'], ex: 'Haberleşme zamanla hızlandı.', img: 'telephone' },
  { q: 'Ulaşım yollarını eskiden yeniye sırala.', s: ['Yürüyerek gitmek', 'At arabası', 'Buharlı tren', 'Otomobil', 'Uçak'], ex: 'Ulaşım araçları gittikçe hızlandı.', img: 'train' },
  { q: 'Aydınlatma araçlarını eskiden yeniye sırala.', s: ['Meşale', 'Mum', 'Gaz lambası', 'Ampul', 'LED ampul'], ex: 'Aydınlatma ateşten elektriğe doğru gelişti.', img: 'bulb' },
  { q: 'Bir ürün tasarlamanın adımlarını sırala.', s: ['İhtiyacı belirle', 'Fikir üret', 'Taslağını çiz', 'Modelini yap', 'Dene ve geliştir'], ex: 'Tasarım bir ihtiyacı fark etmekle başlar.', img: 'gear' },
  { q: 'Yazı araçlarını eskiden yeniye sırala.', s: ['Kil tablet', 'Tüy kalem', 'Matbaa', 'Daktilo', 'Bilgisayar'], ex: 'Yazı araçları da zamanla değişti.', img: 'pencil' },
]

/* --- 5. ünite ekleri --- */
const BUTCE_Q: Q[] = [
  { q: 'Geliri giderinden fazla olan bütçe için hangisi doğrudur?', a: 'Para artar, birikim yapılabilir', w: ['Borçlanmak gerekir', 'Bütçe açık verir', 'Gelir azalır'], ex: 'Gelir giderden fazlaysa tasarruf edilebilir.', img: 'coin' },
  { q: 'Haftalık harçlığın 100 TL, harcaman 80 TL. Kaç TL biriktirirsin?', a: '20 TL', w: ['10 TL', '80 TL', '180 TL'], ex: '100 − 80 = 20 TL artar.', img: 'banknote' },
  { q: 'Hangisi bir ailenin geliridir?', a: 'Maaş', w: ['Elektrik faturası', 'Market alışverişi', 'Kira ödemesi'], ex: 'Maaş aileye giren paradır.', img: 'banknote' },
  { q: 'Hangisi bir ailenin gideridir?', a: 'Su faturası', w: ['Maaş', 'Kira geliri', 'İkramiye'], ex: 'Faturalar aileden çıkan paradır.', img: 'droplet' },
  { q: 'Bütçe yaparken önce hangi harcamalara yer verilir?', a: 'Zorunlu ihtiyaçlara', w: ['Oyuncaklara', 'Süs eşyalarına', 'Tatlı ve şekere'], ex: 'Önce beslenme, barınma gibi ihtiyaçlar karşılanır.', img: 'bread' },
  { q: 'Gelirin ve giderin eşit olduğu bütçeye ne denir?', a: 'Denk bütçe', w: ['Açık bütçe', 'Fazla bütçe', 'Boş bütçe'], ex: 'Gelir ile gider eşitse bütçe denktir.', img: 'balance' },
  { q: 'Kumbaraya para atmak ne işe yarar?', a: 'Birikim yapmaya', w: ['Parayı harcamaya', 'Borç almaya', 'Parayı kaybetmeye'], ex: 'Biriktirdiğimiz parayla ileride ihtiyacımızı alabiliriz.', img: 'jar' },
  { q: '50 TL’n var. 30 TL’lik kitap ve 40 TL’lik oyuncak istiyorsun. Ne yaparsın?', a: 'Paramın yettiği kitabı alırım', w: ['İkisini de alırım', 'Borç alıp oyuncak alırım', 'Paramı kaybederim'], ex: 'Bütçemizi aşmadan ihtiyacımıza öncelik veririz.', img: 'book' },
]
const FAAL_Q: Q[] = [
  { q: 'Deniz kıyısındaki bir kasabada hangi faaliyet gelişir?', a: 'Balıkçılık', w: ['Madencilik', 'Kayak turizmi', 'Arıcılık'], ex: 'Ekonomik faaliyetler yaşanılan yerin özelliklerine bağlıdır.', img: 'fish' },
  { q: 'Geniş ve verimli ovalarda en çok hangi faaliyet yapılır?', a: 'Tarım', w: ['Balıkçılık', 'Madencilik', 'Gemi yapımı'], ex: 'Düz ve verimli topraklar tarıma elverişlidir.', img: 'wheat' },
  { q: 'Geniş otlakların bulunduğu yerde hangi faaliyet gelişir?', a: 'Hayvancılık', w: ['Balıkçılık', 'Gemicilik', 'Tuz üretimi'], ex: 'Otlaklar hayvan beslemeye uygundur.', img: 'cow' },
  { q: 'Tarihî ve doğal güzellikleri olan yerde hangi faaliyet gelişir?', a: 'Turizm', w: ['Madencilik', 'Ormancılık', 'Hayvancılık'], ex: 'Gezilecek yerler turist çeker.', img: 'castle' },
  { q: 'Ürünlerin alınıp satılmasına ne denir?', a: 'Ticaret', w: ['Tarım', 'Turizm', 'Madencilik'], ex: 'Alım satım işleri ticarettir.', img: 'store' },
  { q: 'Ham maddenin fabrikada işlenip ürüne dönüştürülmesine ne denir?', a: 'Sanayi', w: ['Ticaret', 'Turizm', 'Hayvancılık'], ex: 'Fabrikalarda yapılan üretim sanayidir.', img: 'factory' },
  { q: 'Yer altından kömür ve demir çıkarılmasına ne denir?', a: 'Madencilik', w: ['Ormancılık', 'Tarım', 'Ticaret'], ex: 'Madenler yer altından çıkarılır.', img: 'rock' },
  { q: 'Ormanlık bölgede hangi ürün daha çok elde edilir?', a: 'Kereste', w: ['Tuz', 'Balık', 'Pamuk'], ex: 'Ormanlardan kereste ve odun elde edilir.', img: 'wood' },
  { q: 'Çiçeği bol olan yörelerde hangi faaliyet yapılabilir?', a: 'Arıcılık', w: ['Madencilik', 'Balıkçılık', 'Gemicilik'], ex: 'Arılar çiçeklerden bal yapar.', img: 'bee' },
]
const TUK_TF: TF[] = [
  ['Reklamı çok yapılan ürün her zaman en kalitelisidir.', false, 'Reklam, kaliteyi göstermez; ürünü inceleriz.'],
  ['Ürünün etiketini okumak bilinçli tüketici davranışıdır.', true, 'Etikette içerik, fiyat ve tarih bilgisi bulunur.'],
  ['Ambalajı yırtık ya da ezik ürünü almayız.', true, 'Hasarlı ambalaj ürünün bozulmasına yol açabilir.'],
  ['Elektronik ürün alırken garanti belgesi isteriz.', true, 'Garanti belgesi arıza durumunda hakkımızı korur.'],
  ['Alışveriş fişini mağazadan çıkar çıkmaz atarız.', false, 'Fiş, değişim ve iade için gereklidir.'],
  ['İhtiyacımız olmasa da indirimdeki her ürünü almalıyız.', false, 'İhtiyaç olmayan ürünü almak israftır.'],
  ['Aynı ürünün fiyatını farklı yerlerde karşılaştırabiliriz.', true, 'Karşılaştırma bütçemizi korur.'],
  ['Tüketici olarak haklarımızı bilmeliyiz.', true, 'Haklarını bilen tüketici sorununu çözebilir.'],
]
const GELIR_ITEMS: SortQ['items'] = [
  { label: 'Maaş', img: 'banknote', bin: 'gelir' },
  { label: 'Kira geliri', img: 'house', bin: 'gelir' },
  { label: 'Harçlık', img: 'coin', bin: 'gelir' },
  { label: 'Tarladaki ürünün satışı', img: 'wheat', bin: 'gelir' },
  { label: 'Emekli maaşı', img: 'oldman', bin: 'gelir' },
  { label: 'Market alışverişi', img: 'cart', bin: 'gider' },
  { label: 'Elektrik faturası', img: 'plug', bin: 'gider' },
  { label: 'Su faturası', img: 'droplet', bin: 'gider' },
  { label: 'Okul kırtasiyesi', img: 'pencil', bin: 'gider' },
  { label: 'Otobüs bileti', img: 'bus', bin: 'gider' },
  { label: 'Kira ödemesi', img: 'key', bin: 'gider' },
]
const GELIR_BINS: SortQ['bins'] = [
  { id: 'gelir', label: 'Gelir', img: 'banknote', color: '#22c55e' },
  { id: 'gider', label: 'Gider', img: 'cart', color: '#ef4444' },
]
const HAMMADDE_P: P[] = [
  ['Ekmek', 'Buğday', 'bread', 'wheat'],
  ['Peynir', 'Süt', 'cheese', 'milk'],
  ['Kazak', 'Yün', 'tshirt', 'sheep'],
  ['Masa', 'Kereste', 'seat', 'wood'],
  ['Zeytinyağı', 'Zeytin', 'bottle', 'tree'],
  ['Salça', 'Domates', 'jar', 'tomato'],
  ['Bal', 'Çiçek özü', 'honey', 'flower'],
]
const BILINC_HIT = ['Fiş almak', 'Liste yapmak', 'Fiyat karşılaştırmak', 'Son kullanma tarihine bakmak', 'Garanti belgesi istemek', 'Etiketi okumak', 'İhtiyacı kadar almak']
const BILINC_WRONG = ['Reklama kanmak', 'Fişi atmak', 'Gereksiz ürün almak', 'Tarihe bakmamak', 'Hep en pahalıyı almak', 'Listesiz alışveriş']
const EKONOMI_O: O[] = [
  { q: 'Balın sofraya gelişini sırala.', s: ['Arılar çiçek özü toplar', 'Kovanda bal yapılır', 'Bal süzülür', 'Kavanoza konur', 'Markette satılır'], ex: 'Bal da üretim, dağıtım ve tüketim aşamalarından geçer.', img: 'honey' },
  { q: 'Bütçe hazırlamayı sırala.', s: ['Gelirini yaz', 'Giderlerini yaz', 'İkisini karşılaştır', 'Gereksiz gideri çıkar', 'Artanı biriktir'], ex: 'Bütçe, gelir ve giderleri planlamaktır.', img: 'coin' },
  { q: 'Bilinçli alışverişi sırala.', s: ['İhtiyacını belirle', 'Liste yap', 'Fiyatları karşılaştır', 'Son kullanma tarihine bak', 'Fişini al'], ex: 'Bilinçli tüketici planlı alışveriş yapar.', img: 'cart' },
  { q: 'Kâğıdın geri dönüşümünü sırala.', s: ['Atık kâğıt ayrılır', 'Geri dönüşüm kutusuna atılır', 'Tesise taşınır', 'Yeni kâğıt üretilir', 'Yeniden kullanılır'], ex: 'Geri dönüşüm ağaçların korunmasına yardım eder.', img: 'recycle' },
  { q: 'Salçanın yapılışını sırala.', s: ['Domates yetiştirilir', 'Domates toplanır', 'Fabrikada işlenir', 'Kavanozlanır', 'Markete gönderilir'], ex: 'Tarım ürünü sanayide işlenir, ticaretle bize ulaşır.', img: 'tomato' },
  { q: 'Zeytinyağının yolculuğunu sırala.', s: ['Zeytin toplanır', 'Zeytin sıkılır', 'Yağ şişelenir', 'Markete taşınır', 'Yemekte kullanılır'], ex: 'Zeytin işlenerek yağa dönüşür.', img: 'bottle' },
]

/* --- 6. ünite ekleri --- */
const SOR_Q: Q[] = [
  { q: 'Ödevini yapmayı unuttun. En sorumlu davranış hangisidir?', a: 'Durumu dürüstçe söyleyip telafi etmek', w: ['Bahane uydurmak', 'Arkadaşının ödevini almak', 'Okula gitmemek'], ex: 'Sorumlu kişi hatasını kabul eder ve düzeltir.', img: 'notebook' },
  { q: 'Kütüphaneden aldığın kitabın süresi doldu. Ne yaparsın?', a: 'Zamanında geri veririm', w: ['Evde saklarım', 'Arkadaşıma hediye ederim', 'Sayfalarını keserim'], ex: 'Ortak eşyaları zamanında ve temiz teslim ederiz.', img: 'books' },
  { q: 'Evcil hayvan beslemek hangi sorumluluğu getirir?', a: 'Onu düzenli beslemek ve bakmak', w: ['Yalnızca onunla oynamak', 'Canımız isteyince ilgilenmek', 'Bakımını komşuya bırakmak'], ex: 'Canlı bakmak sürekli sorumluluk ister.', img: 'cat' },
  { q: 'Grup çalışmasında sana verilen görevi ne yaparsın?', a: 'Zamanında tamamlarım', w: ['Başkasına bırakırım', 'Unuturum', 'Son güne ertelerim'], ex: 'Herkes görevini yaparsa grup başarılı olur.', img: 'friends' },
  { q: 'Parkta salıncak sırası sende değil. Ne yaparsın?', a: 'Sıramı beklerim', w: ['Öndekini iterim', 'Salıncağı sallarım', 'Ağlayıp bağırırım'], ex: 'Başkalarının hakkına saygı duymak sorumluluğumuzdur.', img: 'stopwatch' },
  { q: 'Sınıfta yere düşmüş bir çöp gördün. Ne yaparsın?', a: 'Alıp çöp kutusuna atarım', w: ['Görmezden gelirim', 'Ayağımla iterim', 'Sıranın altına saklarım'], ex: 'Ortak alanları temiz tutmak hepimizin görevidir.', img: 'wastebasket' },
  { q: 'Sorumluluklarını yerine getiren kişiye çevresi nasıl davranır?', a: 'Ona güvenir', w: ['Ondan uzak durur', 'Ona kızar', 'Onu oyuna almaz'], ex: 'Sorumlu insanlara güven duyulur.', img: 'handshake' },
  { q: 'Hangisi bir öğrencinin ülkesine karşı sorumluluğudur?', a: 'Çevreyi ve ortak eşyaları korumak', w: ['Hiç ders çalışmamak', 'Kurallara uymamak', 'Suyu boşa akıtmak'], ex: 'İyi vatandaş çevresini ve ortak malları korur.', img: 'trflag' },
]
const SECIM_Q: Q[] = [
  { q: 'Sınıf başkanlığı seçiminde her öğrenci kaç oy kullanır?', a: 'Bir', w: ['İki', 'Üç', 'İstediği kadar'], ex: 'Seçimde herkesin oyu eşittir: bir kişi, bir oy.', img: 'raisedhand' },
  { q: 'Seçimde oyların gizli kullanılması neyi sağlar?', a: 'Herkesin özgürce karar vermesini', w: ['Seçimin uzamasını', 'Adayların azalmasını', 'Oyların kaybolmasını'], ex: 'Gizli oy, baskı olmadan seçim yapmayı sağlar.', img: 'lock' },
  { q: 'Seçimde oylar nasıl sayılmalıdır?', a: 'Herkesin önünde, açıkça', w: ['Gizlice, tek kişiyle', 'Hiç sayılmadan', 'Yalnızca adaylarla'], ex: 'Açık sayım seçime güveni artırır.', img: 'eyes' },
  { q: 'Seçimde görev almak isteyen öğrenciye ne denir?', a: 'Aday', w: ['Seyirci', 'Hakem', 'Misafir'], ex: 'Adaylar kendilerini arkadaşlarına tanıtır.', img: 'person' },
  { q: 'Okul meclisi temsilcisinin görevi hangisidir?', a: 'Arkadaşlarının görüşlerini iletmek', w: ['Yalnızca kendi isteğini söylemek', 'Arkadaşlarına ceza vermek', 'Dersleri anlatmak'], ex: 'Temsilci, sınıfın sesini duyurur.', img: 'microphone' },
  { q: 'Sınıf kararlarında çoğunluğun dediği olur. Azınlıkta kalan ne yapar?', a: 'Karara uyar, görüşünü saygıyla söyler', w: ['Karara uymaz', 'Sınıfı terk eder', 'Oyları yırtar'], ex: 'Demokraside karara uyulur, farklı görüşlere de saygı duyulur.', img: 'handshake' },
  { q: 'Adaylar seçimden önce ne yapar?', a: 'Yapmak istediklerini anlatır', w: ['Oyları sayar', 'Rakibini kötüler', 'Hediye dağıtır'], ex: 'Adaylar düşüncelerini dürüstçe tanıtır.', img: 'memo' },
  { q: 'Oyunu hangi adaya vermelisin?', a: 'Görevi iyi yapacağına inandığım adaya', w: ['En yakın arkadaşıma, ne olursa olsun', 'Bana şeker verene', 'En uzun boylu adaya'], ex: 'Oy, görevi en iyi yapacak kişiye verilir.', img: 'thinking' },
]
const COCUK_TF: TF[] = [
  ['Bütün çocuklar eşit haklara sahiptir.', true, 'Haklar hiçbir çocuk için ayrım yapmaz.'],
  ['Çocukların oyun oynama ve dinlenme hakkı vardır.', true, 'Oyun, çocuk gelişimi için gereklidir.'],
  ['Çocuklar kendilerini ilgilendiren konularda fikrini söyleyebilir.', true, 'Çocukların görüşleri dinlenmelidir.'],
  ['Eğitim hakkı yalnızca şehirde yaşayan çocuklar içindir.', false, 'Eğitim her çocuğun hakkıdır.'],
  ['Çocukların sağlıklı beslenme hakkı vardır.', true, 'Beslenme ve sağlık temel haklardır.'],
  ['Haklarımızı kullanırken başkalarının hakkına saygı gösteririz.', true, 'Hak ve sorumluluk birlikte yürür.'],
  ['Çocukların hakları yaşları büyüdükçe verilir.', false, 'Haklar doğuştan vardır.'],
  ['Her çocuğun bir isme ve kimliğe sahip olma hakkı vardır.', true, 'İsim ve vatandaşlık her çocuğun hakkıdır.'],
  ['Çocuklar zarar verici işlerde çalıştırılabilir.', false, 'Çocuklar korunmalı, zararlı işlerde çalıştırılmamalıdır.'],
]
const NEREDE_ITEMS: SortQ['items'] = [
  { label: 'Yatağını toplamak', img: 'bed', bin: 'ev' },
  { label: 'Sofra kurmaya yardım etmek', img: 'forkplate', bin: 'ev' },
  { label: 'Oyuncaklarını toplamak', img: 'teddy', bin: 'ev' },
  { label: 'Çiçekleri sulamak', img: 'plantpot', bin: 'ev' },
  { label: 'Kardeşine göz kulak olmak', img: 'baby', bin: 'ev' },
  { label: 'Derse zamanında girmek', img: 'clock', bin: 'okul' },
  { label: 'Söz alarak konuşmak', img: 'raisedhand', bin: 'okul' },
  { label: 'Sırasını temiz tutmak', img: 'seat', bin: 'okul' },
  { label: 'Kütüphane kitabını geri vermek', img: 'books', bin: 'okul' },
  { label: 'Nöbet görevini yapmak', img: 'bell', bin: 'okul' },
]
const NEREDE_BINS: SortQ['bins'] = [
  { id: 'ev', label: 'Evdeki sorumluluk', img: 'house', color: '#f59e0b' },
  { id: 'okul', label: 'Okuldaki sorumluluk', img: 'school', color: '#3b82f6' },
]
const KULUP_P: P[] = [
  ['Çevre kulübü', 'Fidan dikme etkinliği', 'recycle', 'seedling'],
  ['Kütüphanecilik kulübü', 'Kitapları düzenleme', 'books', 'book'],
  ['Spor kulübü', 'Okul turnuvası', 'ball', 'trophy'],
  ['Müzik kulübü', 'Koro çalışması', 'music', 'microphone'],
  ['Yardımlaşma kulübü', 'Yardım kampanyası', 'handshake', 'gift'],
  ['Tiyatro kulübü', 'Oyun sahneleme', 'theater', 'mask'],
  ['Bilim kulübü', 'Deney gösterisi', 'testtube', 'lab'],
]
const HAK6_HIT = ['Eğitim görmek', 'Sağlıklı beslenmek', 'Oyun oynamak', 'Güvende yaşamak', 'Tedavi olmak', 'Fikrini söylemek', 'Bir isme sahip olmak']
const HAK6_WRONG = ['Hiç ödev yapmamak', 'Sırayı bozmak', 'Derse geç kalmak', 'Her istediğini almak', 'Kuralları çiğnemek', 'Gece hiç uyumamak']
const KATILIM_O: O[] = [
  { q: 'Sınıf başkanı seçimini sırala.', s: ['Adaylar belirlenir', 'Adaylar kendini tanıtır', 'Oylar kullanılır', 'Oylar sayılır', 'Sonuç açıklanır'], ex: 'Demokratik seçimde herkes oyunu özgürce kullanır.', img: 'raisedhand' },
  { q: 'Sınıftaki bir sorunu çözmeyi sırala.', s: ['Sorunu belirle', 'Herkesi dinle', 'Çözüm önerileri üret', 'Oylama yap', 'Kararı uygula'], ex: 'Birlikte alınan kararlar daha kolay uygulanır.', img: 'thinking' },
  { q: 'Kulüp etkinliği düzenlemeyi sırala.', s: ['Kulübe üye ol', 'Etkinliği planla', 'Görevleri paylaş', 'Etkinliği yap', 'Sonucu değerlendir'], ex: 'Kulüp çalışmaları iş birliği ister.', img: 'friends' },
  { q: 'Ödev sorumluluğunu sırala.', s: ['Ödevi not et', 'Zamanını planla', 'Ödevi yap', 'Kontrol et', 'Zamanında teslim et'], ex: 'Planlı çalışmak sorumluluğu kolaylaştırır.', img: 'notebook' },
  { q: 'Okuldaki bir isteği iletmeyi sırala.', s: ['İsteğini belirle', 'Nedenini düşün', 'Öğretmenine anlat', 'Birlikte çözüm arayın', 'Sonucu bekle'], ex: 'İsteklerimizi uygun yolla ve saygıyla iletiriz.', img: 'teacher' },
]

/* --- 7. ünite ekleri --- */
const DBASKENT_Q: Q[] = [
  { q: 'Japonya’nın başkenti neresidir?', a: 'Tokyo', w: ['Pekin', 'Paris', 'Roma'], ex: 'Japonya’nın başkenti Tokyo’dur.', img: 'sunrise' },
  { q: 'Çin’in başkenti neresidir?', a: 'Pekin', w: ['Tokyo', 'Londra', 'Berlin'], ex: 'Çin’in başkenti Pekin’dir.', img: 'earth' },
  { q: 'Almanya’nın başkenti neresidir?', a: 'Berlin', w: ['Paris', 'Roma', 'Moskova'], ex: 'Almanya’nın başkenti Berlin’dir.', img: 'cityscape' },
  { q: 'Fransa’nın başkenti neresidir?', a: 'Paris', w: ['Londra', 'Berlin', 'Kahire'], ex: 'Fransa’nın başkenti Paris’tir.', img: 'cityscape' },
  { q: 'İtalya’nın başkenti neresidir?', a: 'Roma', w: ['Paris', 'Atina', 'Tokyo'], ex: 'İtalya’nın başkenti Roma’dır.', img: 'classical' },
  { q: 'Mısır’ın başkenti neresidir?', a: 'Kahire', w: ['Bağdat', 'Şam', 'Tahran'], ex: 'Mısır’ın başkenti Kahire’dir.', img: 'desert' },
  { q: 'Rusya’nın başkenti neresidir?', a: 'Moskova', w: ['Berlin', 'Pekin', 'Sofya'], ex: 'Rusya’nın başkenti Moskova’dır.', img: 'snowflake' },
  { q: 'İngiltere’nin başkenti neresidir?', a: 'Londra', w: ['Paris', 'Roma', 'Tiflis'], ex: 'İngiltere’nin başkenti Londra’dır.', img: 'bus' },
  { q: 'Hindistan’ın başkenti neresidir?', a: 'Yeni Delhi', w: ['Tokyo', 'Kahire', 'Bakü'], ex: 'Hindistan’ın başkenti Yeni Delhi’dir.', img: 'elephant' },
]
const KITA_Q: Q[] = [
  { q: 'Türkiye’nin toprakları hangi iki kıtadadır?', a: 'Asya ve Avrupa', w: ['Asya ve Afrika', 'Avrupa ve Afrika', 'Asya ve Amerika'], ex: 'Ülkemiz Asya ile Avrupa arasında bir köprüdür.', img: 'globe' },
  { q: 'Türkiye’nin kuzeyinde hangi deniz vardır?', a: 'Karadeniz', w: ['Akdeniz', 'Ege Denizi', 'Kızıldeniz'], ex: 'Kuzeyimizde Karadeniz bulunur.', img: 'wave' },
  { q: 'Türkiye’nin güneyinde hangi deniz vardır?', a: 'Akdeniz', w: ['Karadeniz', 'Hazar Denizi', 'Marmara Denizi'], ex: 'Güneyimizde Akdeniz bulunur.', img: 'sun' },
  { q: 'Türkiye’nin batısında hangi deniz vardır?', a: 'Ege Denizi', w: ['Karadeniz', 'Hazar Denizi', 'Kızıldeniz'], ex: 'Batımızda Ege Denizi bulunur.', img: 'ship' },
  { q: 'Japonya hangi kıtadadır?', a: 'Asya', w: ['Avrupa', 'Afrika', 'Amerika'], ex: 'Japonya, Asya’nın doğusunda bir ada ülkesidir.', img: 'island' },
  { q: 'Almanya hangi kıtadadır?', a: 'Avrupa', w: ['Asya', 'Afrika', 'Avustralya'], ex: 'Almanya bir Avrupa ülkesidir.', img: 'map' },
  { q: 'Mısır hangi kıtadadır?', a: 'Afrika', w: ['Avrupa', 'Asya', 'Amerika'], ex: 'Mısır, Afrika’nın kuzeydoğusundadır.', img: 'desert' },
  { q: 'Türkiye’nin kaç tarafı denizlerle çevrilidir?', a: 'Üç', w: ['Bir', 'İki', 'Dört'], ex: 'Kuzeyde Karadeniz, batıda Ege, güneyde Akdeniz vardır.', img: 'water2' },
  { q: 'İstanbul Boğazı hangi iki kıtayı birbirinden ayırır?', a: 'Asya ve Avrupa', w: ['Asya ve Afrika', 'Avrupa ve Amerika', 'Afrika ve Avrupa'], ex: 'İstanbul’un bir yakası Asya’da, bir yakası Avrupa’dadır.', img: 'ship' },
]
const KOMSU_TF: TF[] = [
  ['Yunanistan batı komşumuzdur.', true, 'Yunanistan ve Bulgaristan batımızdadır.'],
  ['Irak kuzey komşumuzdur.', false, 'Irak güney komşumuzdur.'],
  ['Gürcistan ülkemizin kuzeydoğusundadır.', true, 'Gürcistan ile kuzeydoğuda sınırımız vardır.'],
  ['Bulgaristan’ın başkenti Sofya’dır.', true, 'Sofya, Bulgaristan’ın başkentidir.'],
  ['Suriye’nin başkenti Bağdat’tır.', false, 'Suriye’nin başkenti Şam, Irak’ın başkenti Bağdat’tır.'],
  ['İran’ın başkenti Tahran’dır.', true, 'Tahran, İran’ın başkentidir.'],
  ['Nahçıvan, Azerbaycan’a bağlıdır.', true, 'Azerbaycan ile sınırımız Nahçıvan üzerindendir.'],
  ['Türkiye’nin denize kıyısı yoktur.', false, 'Ülkemizin üç tarafı denizlerle çevrilidir.'],
  ['Gürcistan’ın başkenti Tiflis’tir.', true, 'Tiflis, Gürcistan’ın başkentidir.'],
]
const KITA_ITEMS: SortQ['items'] = [
  { label: 'Portekiz', img: 'castle', bin: 'avrupa' },
  { label: 'Fransa', img: 'bread', bin: 'avrupa' },
  { label: 'İtalya', img: 'pizza', bin: 'avrupa' },
  { label: 'İspanya', img: 'guitar', bin: 'avrupa' },
  { label: 'Hollanda', img: 'classical', bin: 'avrupa' },
  { label: 'Polonya', img: 'rose', bin: 'avrupa' },
  { label: 'Güney Kore', img: 'sunrise', bin: 'asya' },
  { label: 'Moğolistan', img: 'teapot', bin: 'asya' },
  { label: 'Tayland', img: 'elephant', bin: 'asya' },
  { label: 'Pakistan', img: 'mountain', bin: 'asya' },
  { label: 'Endonezya', img: 'sun', bin: 'asya' },
  { label: 'Kazakistan', img: 'desert', bin: 'asya' },
]
const KITA_BINS: SortQ['bins'] = [
  { id: 'avrupa', label: 'Avrupa ülkesi', img: 'castle', color: '#3b82f6' },
  { id: 'asya', label: 'Asya ülkesi', img: 'mountain', color: '#f59e0b' },
]
const SIMGE_P: P[] = [
  ['Japonya', 'Kimono', 'sunrise', 'tshirt'],
  ['Çin', 'Çin Seddi', 'earth', 'castle'],
  ['Mısır', 'Piramitler', 'desert', 'stone'],
  ['Fransa', 'Eyfel Kulesi', 'cityscape', 'construction'],
  ['İtalya', 'Pizza', 'classical', 'pizza'],
  ['Hindistan', 'Tac Mahal', 'elephant', 'mosque'],
  ['Rusya', 'Matruşka bebek', 'snowflake', 'teddy'],
]
const SAYGILI_HIT = ['Merakla dinlemek', 'Oyuna davet etmek', 'Dilinden kelime öğrenmek', 'Geleneklerini sormak', 'Selam vermek', 'Yardım etmek', 'Yemeğini tatmak']
const SAYGILI_WRONG = ['Alay etmek', 'Dışlamak', 'Lakap takmak', 'Görmezden gelmek', 'Küçümsemek', 'Taklit edip gülmek']
const DUNYA_O: O[] = [
  { q: 'Bir ülkeyi tanıtma ödevini sırala.', s: ['Ülkeyi seç', 'Kaynakları araştır', 'Notlar al', 'Pano hazırla', 'Sınıfa sun'], ex: 'Araştırma, güvenilir kaynaklardan bilgi toplamakla başlar.', img: 'globe' },
  { q: 'Ülkeleri batıdan doğuya doğru sırala.', s: ['Yunanistan', 'Türkiye', 'İran', 'Çin', 'Japonya'], ex: 'Yunanistan batımızda, İran doğumuzda; Çin ve Japonya çok daha doğudadır.', img: 'map' },
  { q: 'Yeni gelen yabancı arkadaşla tanışmayı sırala.', s: ['Selam ver', 'Adını söyle', 'Onu dinle', 'Oyuna davet et', 'Birlikte oynayın'], ex: 'Dostluk bir selamla başlar.', img: 'friends' },
  { q: 'Mektup arkadaşına mektup göndermeyi sırala.', s: ['Mektubu yaz', 'Zarfa koy', 'Adresi yaz', 'Postaya ver', 'Cevabı bekle'], ex: 'Mektup arkadaşlığı farklı kültürleri tanıtır.', img: 'memo' },
  { q: 'Yaşadığımız yerleri küçükten büyüğe sırala.', s: ['Mahalle', 'İl', 'Ülke', 'Kıta', 'Dünya'], ex: 'İller ülkeyi, ülkeler kıtaları oluşturur.', img: 'earth' },
]

/* ================================================================================================
 * ADALAR
 * ================================================================================================ */
const T = 6 // tur sayısı
const OYUN = 8

export const SOS4_ADALAR: Alan[] = [
  {
    id: 'a1',
    no: 1,
    title: 'Birey ve Toplum',
    color: '#ff9a2e',
    dark: '#c86a0c',
    icon: 'person',
    acts: [
      { kind: 'kimligim', title: 'Kimliğim', icon: 'memo', total: T, meb: TODO, gen: rot(ch(KIMLIK_Q), tf(KIMLIK_TF, 'memo')), ders: 'Resmî kimlik belgemiz kim olduğumuzu gösterir. T.C. kimlik numaramız yalnızca bize aittir.', points: ['Kimliği nüfus müdürlüğü verir', 'Kimlik numarası kişiye özeldir', 'Parmak izi benzersizdir'], visual: img('memo') },
      { kind: 'fiziksel-kisisel', title: 'Fiziksel mi, Kişisel mi?', icon: 'person', total: 4, meb: 'SB.4.1.2', gen: srt('Bu özellik fiziksel mi, kişisel mi?', 'Boy ve göz rengi fiziksel; dürüstlük ve cömertlik kişisel özelliktir.', OZELLIK_BINS, OZELLIK_ITEMS), ders: 'Dış görünüşümüzle ilgili özellikler fiziksel, davranış ve duygularımızla ilgili olanlar kişisel özelliklerdir.', visual: img('person') },
      { kind: 'ilgi-yetenek', title: 'İlgi mi, Yetenek mi?', icon: 'medal', total: 4, meb: 'SB.4.1.2', gen: srt('Bu durum ilgi mi, yetenek mi?', 'Sevmek ilgidir; iyi yapabilmek yetenektir.', ILGI_BINS, ILGI_ITEMS), ders: 'İlgi, bir etkinliğe yakınlık duymaktır. Yetenek ise bir işi iyi yapabilme becerisidir.', visual: img('medal') },
      { kind: 'farkliliklara-saygi', title: 'Farklılıklara Saygı', icon: 'handshake', total: T, meb: 'SB.4.1.2', gen: rot(ch(SAYGI_Q), tf(SAYGI_TF, 'friends')), ders: 'Herkes birbirinden farklıdır. Empati kurar, farklılıklara hoşgörüyle yaklaşırız.', points: ['Empati: kendini onun yerine koy', 'Hoşgörü: anlayışlı ol', 'Farklılık zenginliktir'], visual: img('handshake') },
      { kind: 'kronoloji', title: 'Olayları Sırala', icon: 'calendar', total: 4, meb: TODO, gen: ord(KRONO_O), ders: 'Olayların oluş sırasına göre dizilmesine kronoloji denir. En eski olaydan başlarız.', visual: img('calendar') },
      { kind: 'duygular-ve-empati', title: 'Duyguları Anlıyorum', icon: 'hug', total: T, meb: 'SB.4.1.2', gen: ch(DUYGU_Q), ders: 'Arkadaşlarımızın duygularını anlamaya çalışır, onlara saygıyla davranırız.', visual: img('hug') },
      { kind: 'ilgime-gore', title: 'İlgime Göre Seçiyorum', icon: 'palette', total: T, meb: 'SB.4.1.2', gen: ch(KULUP1_Q), ders: 'İlgi ve yeteneklerimize uygun kurs ve kulüpler bizi geliştirir.', visual: img('palette') },
      { kind: 'zaman-seridi', title: 'Zaman Şeridi', icon: 'hourglass', total: T, meb: TODO, gen: tf(ZAMAN_TF, 'hourglass'), ders: 'Zaman şeridinde olaylar eskiden yeniye doğru dizilir.', visual: img('hourglass') },
      { kind: 'yalnizca-bana-ait', title: 'Yalnızca Bana Ait', icon: 'key', total: 4, meb: 'SB.4.1.2', gen: srt('Yalnızca sana mı ait, başkasıyla aynı olabilir mi?', 'Parmak izi ve kimlik numarası kişiye özeldir; yaş ve boy aynı olabilir.', BENZERSIZ_BINS, BENZERSIZ_ITEMS), ders: 'Bazı özelliklerimiz benzersizdir, bazıları başkalarıyla aynı olabilir.', visual: img('key') },
      { kind: 'duygu-kartlari', title: 'Duygu Kartları', icon: 'happy', total: 4, meb: 'SB.4.1.2', gen: mem('Durumu duyguyla eşleştir!', 'Aynı olay karşısında bile duygularımız farklı olabilir.', DUYGU_P), ders: 'Sevinç, üzüntü, korku, öfke… Herkesin duyguları vardır ve değerlidir.', visual: img('happy') },
      { kind: 'kimlik-kartinda-ne-var', title: 'Kimlik Kartında Ne Var?', icon: 'memo', total: 4, meb: TODO, gen: pop('Kimlik kartında yazan bilgileri patlat!', 'Kimlik kartında ad, soyad, doğum tarihi, kimlik numarası ve fotoğraf bulunur.', KART_HIT, KART_WRONG), ders: 'Kimlik kartımızda bizi tanıtan resmî bilgiler yer alır. Bu bilgileri yabancılarla paylaşmayız.', visual: img('memo') },
      { kind: 'zamani-sirala', title: 'Zamanı Sırala', icon: 'calendar', total: 4, meb: TODO, gen: ord(ZAMAN_O), ders: 'Günleri, ayları, yılları ve yaşam dönemlerini oluş sırasına göre dizebiliriz.', visual: img('calendar') },
      { kind: 'oyun-kimlik-kartlari', title: 'Kimlik Kartları', icon: 'puzzle', total: 4, meb: 'SB.4.1.2', oyun: true, gen: karma(mem('Duygu kartlarını eşleştir!', 'Durumlar ve duygular.', DUYGU_P), pop('Kimlik kartındaki bilgileri patlat!', 'Kimlik kartı bilgileri.', KART_HIT, KART_WRONG), srt('Bana mı ait, ortak mı?', 'Benzersiz ve ortak özellikler.', BENZERSIZ_BINS, BENZERSIZ_ITEMS), ord(ZAMAN_O), mem('Kavram kartlarını eşleştir!', 'Kavramlar ve anlamları.', KAVRAM1_P), srt('Fiziksel mi, kişisel mi?', 'Özelliklerimiz.', OZELLIK_BINS, OZELLIK_ITEMS), ord(KRONO_O)), ders: 'Kartları çevir, kavramları eşleştir!', visual: img('puzzle') },
      { kind: 'oyun-ben-ve-biz', title: 'Ben ve Biz Turu', icon: 'trophy', total: OYUN, meb: 'SB.4.1.2', oyun: true, gen: karma(ch(KIMLIK_Q), tf(KIMLIK_TF), ch(SAYGI_Q), tf(SAYGI_TF), ch(DUYGU_Q), ch(KULUP1_Q), tf(ZAMAN_TF)), ders: 'Fındık kendini ve arkadaşlarını tanıyor! Soruları çöz, turu tamamla.', visual: img('trophy') },
    ],
  },
  {
    id: 'a2',
    no: 2,
    title: 'Kültür ve Miras',
    color: '#c2410c',
    dark: '#8a2c06',
    icon: 'classical',
    acts: [
      { kind: 'aile-tarihi', title: 'Aile Tarihim', icon: 'oldwoman', total: T, meb: 'SB.4.3.2', gen: rot(ch(AILE_Q), ord(SOZLU_O)), ders: 'Aile tarihimizi büyüklerimizle konuşarak (sözlü tarih), fotoğraf, mektup ve eski eşyalarla öğreniriz.', points: ['Sözlü tarih: büyükleri dinle', 'Yazılı: mektup, karne', 'Görsel: fotoğraf'], visual: img('oldwoman') },
      { kind: 'cocuk-oyunlari', title: 'Dünden Bugüne Oyunlar', icon: 'kite', total: 4, meb: 'SB.4.3.1', gen: rot(srt('Geleneksel mi, günümüz oyunu mu?', 'Saklambaç ve seksek geleneksel; bilgisayar oyunu günümüz oyunudur.', OYUN_BINS, OYUN_ITEMS), tf(OYUN_TF, 'kite')), ders: 'Eskiden çocuklar sokakta grupça oynardı. Günümüzde oyun ve oyuncaklar değişti.', visual: img('kite') },
      { kind: 'kultur-ogeleri', title: 'Millî Kültürümüz', icon: 'teapot', total: T, meb: 'SB.4.3.3', gen: rot(ch(KULTUR_Q), pop('Millî kültür ögelerimizi patlat!', 'Bayram ziyareti, halk oyunları, türküler ve el sanatları kültürümüzün parçasıdır.', KULTUR_HIT, KULTUR_WRONG)), ders: 'Dilimiz, bayramlarımız, yemeklerimiz, türkülerimiz ve el sanatlarımız millî kültürümüzü oluşturur.', visual: img('teapot') },
      { kind: 'milli-mucadele', title: 'Millî Mücadele', icon: 'trflag', total: T, meb: 'SB.4.4.1', gen: ch(MILLI_Q), ders: 'Mustafa Kemal 19 Mayıs 1919’da Samsun’a çıkarak Millî Mücadele’yi başlattı. Türk milleti birlik içinde bağımsızlığını kazandı.', points: ['19 Mayıs 1919: Samsun', '23 Nisan 1920: TBMM', '29 Ekim 1923: Cumhuriyet'], visual: img('trflag') },
      { kind: 'kahramanlarimiz', title: 'Kahramanlarımız', icon: 'medal', total: 4, meb: 'SB.4.4.1', gen: mt('Kahramanı yaptığı işle eşleştir.', 'Millî Mücadele’de kadın erkek herkes vatanı için çalıştı.', KAHRAMAN_P), ders: 'Millî Mücadele’de Hasan Tahsin, Sütçü İmam, Şahin Bey ve Şerife Bacı gibi pek çok kahraman görev aldı.', visual: img('medal') },
      { kind: 'milli-mucadele-gunleri', title: 'Millî Mücadele Günleri', icon: 'ship', total: T, meb: 'SB.4.4.1', gen: ch(MILLI2_Q), ders: 'Samsun’a çıkış, TBMM’nin açılışı ve Büyük Zafer, Millî Mücadele’nin önemli günleridir.', visual: img('ship') },
      { kind: 'oyun-bilmeceleri', title: 'Hangi Oyun?', icon: 'ball', total: T, meb: 'SB.4.3.1', gen: ch(OYUNB_Q), ders: 'Körebe, seksek, topaç, mangala… Geleneksel oyunların her birinin kendine özgü kuralı vardır.', visual: img('ball') },
      { kind: 'miras-dogru-yanlis', title: 'Mirasımı Tanıyorum', icon: 'classical', total: T, meb: 'SB.4.3.3', gen: tf(MIRAS_TF, 'classical'), ders: 'Aile tarihimiz ve kültür ögelerimiz bize geçmişten kalan ortak mirastır.', visual: img('classical') },
      { kind: 'kaynak-sepetleri', title: 'Kaynak Sepetleri', icon: 'camera', total: 4, meb: 'SB.4.3.2', gen: srt('Bu kaynak sözlü mü, yazılı mı, görsel mi?', 'Anılar sözlü, mektup ve karne yazılı, fotoğraf görsel kaynaktır.', KAYNAK2_BINS, KAYNAK2_ITEMS), ders: 'Aile tarihini sözlü, yazılı ve görsel kaynaklardan öğreniriz.', visual: img('camera') },
      { kind: 'bayramlar-unvanlar', title: 'Bayramlar ve Unvanlar', icon: 'balloon', total: 4, meb: 'SB.4.4.1', gen: mt('Eşleştir: bayram ve olayı, şehir ve unvanı.', '23 Nisan TBMM’nin açılışı, 29 Ekim Cumhuriyet’in ilanıdır.', BAYRAM_P), ders: 'Millî bayramlarımız Millî Mücadele’nin önemli olaylarını hatırlatır.', visual: img('balloon') },
      { kind: 'aile-tarihi-kaynaklari', title: 'Aile Tarihi Kaynakları', icon: 'framed', total: 4, meb: 'SB.4.3.2', gen: pop('Aile tarihi kaynaklarını patlat!', 'Fotoğraf, mektup, diploma ve büyüklerin anıları aile tarihimizi anlatır.', ATARIH_HIT, ATARIH_WRONG), ders: 'Eski fotoğraflar, mektuplar ve büyüklerimizin anıları aile tarihimizin kaynaklarıdır.', visual: img('framed') },
      { kind: 'tarih-seridi', title: 'Tarih Şeridi', icon: 'scroll', total: 4, meb: 'SB.4.4.1', gen: ord(TARIH_O), ders: 'Olayları oluş sırasına dizmek geçmişi daha iyi anlamamızı sağlar.', visual: img('scroll') },
      { kind: 'oyun-miras-sandigi', title: 'Miras Sandığı', icon: 'gem', total: 4, meb: 'SB.4.3.3', oyun: true, gen: karma(srt('Sözlü, yazılı, görsel?', 'Aile tarihi kaynakları.', KAYNAK2_BINS, KAYNAK2_ITEMS), mem('Bayram ve unvan kartlarını eşleştir!', 'Bayramlar ve unvanlar.', BAYRAM_P), pop('Aile tarihi kaynaklarını patlat!', 'Aile tarihi kaynakları.', ATARIH_HIT, ATARIH_WRONG), mem('Kahraman kartlarını eşleştir!', 'Millî Mücadele kahramanları.', KAHRAMAN_P), srt('Geleneksel mi, günümüz mü?', 'Oyunlar.', OYUN_BINS, OYUN_ITEMS), pop('Kültür ögelerimizi patlat!', 'Millî kültür ögeleri.', KULTUR_HIT, KULTUR_WRONG)), ders: 'Sandığı aç, kültür hazinelerini topla!', visual: img('gem') },
      { kind: 'oyun-tarih-yolculugu', title: 'Tarih Yolculuğu', icon: 'trophy', total: OYUN, meb: 'SB.4.4.1', oyun: true, gen: karma(ch(MILLI_Q), ch(AILE_Q), ch(KULTUR_Q), tf(OYUN_TF), ord(SOZLU_O), ch(MILLI2_Q), ch(OYUNB_Q), tf(MIRAS_TF), ord(TARIH_O)), ders: 'Fındık geçmişe yolculuk yapıyor! Her durakta bir soru var.', visual: img('trophy') },
    ],
  },
  {
    id: 'a3',
    no: 3,
    title: 'İnsanlar, Yerler ve Çevreler',
    color: '#16a34a',
    dark: '#0f6b31',
    icon: 'compass',
    acts: [
      { kind: 'yonler', title: 'Yönümü Buluyorum', icon: 'compass', total: T, meb: 'SB.4.2.1', gen: ch(YON_Q), ders: 'Güneş doğudan doğar. Sağ kolumuz doğuyu gösterirse önümüz kuzey, arkamız güney, solumuz batıdır.', points: ['Pusula kuzeyi gösterir', 'Kutup Yıldızı: kuzey', 'Yosun: kuzey'], visual: img('compass') },
      { kind: 'kroki-harita', title: 'Kroki ve Harita', icon: 'map', total: T, meb: 'SB.4.2.1', gen: tf(KROKI_TF, 'map'), ders: 'Kroki, bir yerin kuş bakışı kabataslak çizimidir. Fiziki haritada renkler yükseltiyi, siyasi haritada sınırları gösterir.', visual: img('map') },
      { kind: 'dogal-beseri', title: 'Doğal mı, Beşerî mi?', icon: 'mountain', total: 4, meb: 'SB.4.2.2', gen: srt('Bu unsur doğal mı, beşerî mi?', 'Dağ ve göl doğaldır; köprü ve fabrikayı insanlar yapar.', UNSUR_BINS, UNSUR_ITEMS), ders: 'Kendiliğinden oluşanlar doğal unsur, insan eliyle yapılanlar beşerî unsurdur.', visual: img('mountain') },
      { kind: 'hava-olaylari', title: 'Hava Olayları', icon: 'cloudsun', total: T, meb: TODO, gen: ch(HAVA_Q), ders: 'Yağmur, kar, rüzgâr ve sis hava olaylarıdır. Hava tahminleri günlük işlerimizi planlamamıza yardım eder.', visual: img('cloudsun') },
      { kind: 'afetlere-hazirlik', title: 'Afetlere Hazırım', icon: 'backpack', total: 4, meb: 'SB.4.2.3', gen: rot(srt('Depremden önce mi, deprem anında mı?', 'Önce hazırlık yaparız; sarsıntıda çök, kapan, tutun.', DEPREM_BINS, DEPREM_ITEMS), mt('Afeti tanımıyla eşleştir.', 'Her afetin oluşumu farklıdır.', AFET_P)), ders: 'Doğal afetleri önleyemeyiz ama hazırlıklı olarak zararını azaltabiliriz.', visual: img('backpack') },
      { kind: 'harita-okuyorum', title: 'Harita Okuyorum', icon: 'map', total: T, meb: 'SB.4.2.1', gen: ch(HARITA_Q), ders: 'Haritanın üstü kuzeyi, altı güneyi, sağı doğuyu, solu batıyı gösterir.', visual: img('map') },
      { kind: 'afet-bilgisi', title: 'Afet Bilgisi', icon: 'shield', total: T, meb: 'SB.4.2.3', gen: ch(AFET_Q), ders: 'Afetlerde doğru davranışları bilmek zararı azaltır.', visual: img('shield') },
      { kind: 'hava-dogru-yanlis', title: 'Hava Durumu', icon: 'rain', total: T, meb: TODO, gen: tf(HAVA_TF, 'rain'), ders: 'Hava olayları gün içinde ve yerden yere değişir. Hava durumunu izleyerek hazırlık yaparız.', visual: img('rain') },
      { kind: 'deprem-cantasi', title: 'Deprem Çantam', icon: 'backpack', total: 4, meb: 'SB.4.2.3', gen: srt('Deprem çantasına girer mi?', 'Su, fener, düdük ve pilli radyo girer; çabuk bozulan yiyecekler girmez.', CANTA_BINS, CANTA_ITEMS), ders: 'Deprem çantasında su, dayanıklı yiyecek, fener, düdük ve ilk yardım malzemesi bulunur.', visual: img('backpack') },
      { kind: 'hava-olayi-kartlari', title: 'Hava Olayı Kartları', icon: 'cloud', total: 4, meb: TODO, gen: mt('Hava olayını tanımıyla eşleştir.', 'Yağmur, kar, sis, rüzgâr ve dolu birer hava olayıdır.', HAVA_P), ders: 'Her hava olayının kendine özgü bir oluşumu vardır.', visual: img('cloud') },
      { kind: 'yon-bulma-yollari', title: 'Yön Bulma Yolları', icon: 'glowstar', total: 4, meb: 'SB.4.2.1', gen: pop('Yön bulmamıza yardım edenleri patlat!', 'Pusula, Kutup Yıldızı, güneş, yosun ve karınca yuvası yön bulmaya yardım eder.', YONB_HIT, YONB_WRONG), ders: 'Yönümüzü pusulayla, güneşle, Kutup Yıldızı’yla ve doğadaki ipuçlarıyla bulabiliriz.', visual: img('glowstar') },
      { kind: 'adim-adim-cevrem', title: 'Adım Adım Çevrem', icon: 'houses', total: 4, meb: 'SB.4.2.1', gen: ord(YER_O), ders: 'Kroki çizerken de afete hazırlanırken de adımları sırayla izleriz.', visual: img('houses') },
      { kind: 'oyun-kasif-pusulasi', title: 'Kaşif Pusulası', icon: 'trophy', total: OYUN, meb: 'SB.4.2.1', oyun: true, gen: karma(ch(YON_Q), tf(KROKI_TF), ch(HAVA_Q), ch(HARITA_Q), ch(AFET_Q), tf(HAVA_TF), ord(YER_O)), ders: 'Fındık pusulasıyla yola çıktı! Yön, harita ve hava sorularını çöz.', visual: img('trophy') },
      { kind: 'oyun-doga-kartlari', title: 'Doğa Kartları', icon: 'puzzle', total: 4, meb: 'SB.4.2.3', oyun: true, gen: karma(srt('Çantaya girer mi?', 'Deprem çantası.', CANTA_BINS, CANTA_ITEMS), mem('Hava olayı kartlarını eşleştir!', 'Hava olayları ve tanımları.', HAVA_P), pop('Yön bulma yollarını patlat!', 'Yön bulma yolları.', YONB_HIT, YONB_WRONG), pop('Doğal afetleri patlat!', 'Deprem, sel, heyelan ve çığ doğal afettir.', AFET_HIT, AFET_WRONG, AFET_IMG), mem('Afet kartlarını eşleştir!', 'Afetler ve tanımları.', AFET_P), srt('Doğal mı, beşerî mi?', 'Çevremizdeki unsurlar.', UNSUR_BINS, UNSUR_ITEMS)), ders: 'Balonları patlat, kartları eşleştir!', visual: img('puzzle') },
    ],
  },
  {
    id: 'a4',
    no: 4,
    title: 'Bilim, Teknoloji ve Toplum',
    color: '#3b82f6',
    dark: '#1d4ed8',
    icon: 'bulb',
    acts: [
      { kind: 'teknoloji-hayatimizda', title: 'Teknoloji Hayatımızda', icon: 'gear', total: T, meb: TODO, gen: ch(TEKNO_Q), ders: 'Teknolojik ürünler ulaşım, iletişim, sağlık ve eğitimde hayatımızı kolaylaştırır.', visual: img('gear') },
      { kind: 'dun-bugun', title: 'Dün ve Bugün', icon: 'hourglass', total: 4, meb: TODO, gen: srt('Geçmişte mi, günümüzde mi kullanılır?', 'Gaz lambasının yerini ampul, mektubun yerini e-posta aldı.', ESKI_BINS, ESKI_ITEMS), ders: 'Teknolojik ürünler zaman içinde değişir ve gelişir.', visual: img('hourglass') },
      { kind: 'mucitler', title: 'Mucitler ve İcatlar', icon: 'scientist', total: 4, meb: TODO, gen: mt('Mucidi icadıyla eşleştir.', 'Edison ampulü, Graham Bell telefonu, Wright Kardeşler uçağı geliştirdi.', MUCIT_P), ders: 'Mucitler merak eder, dener ve insanların ihtiyaçlarına çözüm üretir.', visual: img('scientist') },
      { kind: 'icat-fikirleri', title: 'İcatlar Neden Yapılır?', icon: 'bulb', total: T, meb: TODO, gen: ch(ICAT_Q), ders: 'İcatlar ihtiyaçlardan doğar. Biz de çevremizdeki ihtiyaçlar için özgün fikirler üretebiliriz.', visual: img('bulb') },
      { kind: 'dogru-kullanim', title: 'Doğru Kullanım', icon: 'plug', total: T, meb: TODO, gen: tf(TEKNO_TF, 'plug'), ders: 'Teknolojik ürünleri kendimize, başkalarına ve doğaya zarar vermeden kullanırız.', visual: img('plug') },
      { kind: 'hangi-alanda', title: 'Hangi Alanda?', icon: 'tractor', total: T, meb: TODO, gen: ch(ALAN4_Q), ders: 'Teknolojik ürünler eğitim, sağlık, tarım, ulaşım ve iletişimde kullanılır.', visual: img('tractor') },
      { kind: 'eskiden-nasildi', title: 'Eskiden Nasıldı?', icon: 'candle', total: T, meb: TODO, gen: ch(DEGISIM_Q), ders: 'Bugün makinelerle yaptığımız pek çok iş eskiden elle ve daha uzun sürede yapılırdı.', visual: img('candle') },
      { kind: 'mucit-dogru-yanlis', title: 'Mucit Gibi Düşün', icon: 'thinking', total: T, meb: TODO, gen: tf(BILIM_TF, 'thinking'), ders: 'Mucitler merak eder, gözlem yapar ve vazgeçmeden dener.', visual: img('thinking') },
      { kind: 'teknoloji-alanlari', title: 'Teknoloji Alanları', icon: 'satellite', total: 4, meb: TODO, gen: srt('Bu ürün hangi alanda kullanılır?', 'Telefon iletişimde, uçak ulaşımda, röntgen sağlıkta kullanılır.', ALAN4_BINS, ALAN4_ITEMS), ders: 'Her teknolojik ürün belirli bir alandaki ihtiyacı karşılar.', visual: img('satellite') },
      { kind: 'eski-yeni-kartlari', title: 'Eski–Yeni Kartları', icon: 'abacus', total: 4, meb: TODO, gen: mem('Eski aracı yenisiyle eşleştir!', 'Gaz lambasının yerini ampul, abaküsün yerini hesap makinesi aldı.', ESKIYENI_P), ders: 'Teknolojik ürünler zamanla yerini daha gelişmiş olanlara bırakır.', visual: img('abacus') },
      { kind: 'teknolojik-urunler', title: 'Teknolojik Ürün Avı', icon: 'laptop', total: 4, meb: TODO, gen: pop('Teknolojik ürünleri patlat!', 'İnsanların tasarlayıp ürettiği araçlar teknolojik üründür.', URUN_HIT, URUN_WRONG), ders: 'İnsanların ihtiyaçlarını karşılamak için tasarladığı araçlar teknolojik üründür; taş ve ağaç doğal varlıktır.', visual: img('laptop') },
      { kind: 'gelisim-sirasi', title: 'Gelişim Sırası', icon: 'rocket', total: 4, meb: TODO, gen: ord(GELISIM_O), ders: 'Haberleşme, ulaşım ve aydınlatma araçları geçmişten bugüne adım adım gelişti.', visual: img('rocket') },
      { kind: 'oyun-icat-atolyesi', title: 'İcat Atölyesi', icon: 'robot', total: 4, meb: TODO, oyun: true, gen: karma(srt('Hangi alanda kullanılır?', 'Teknoloji alanları.', ALAN4_BINS, ALAN4_ITEMS), mem('Eski–yeni kartlarını eşleştir!', 'Eski ve yeni araçlar.', ESKIYENI_P), pop('Teknolojik ürünleri patlat!', 'Teknolojik ürünler.', URUN_HIT, URUN_WRONG), mem('Mucit kartlarını eşleştir!', 'Mucitler ve icatları.', MUCIT_P), mt('Aracı işiyle eşleştir.', 'Teknolojik araçlar ve görevleri.', ALAN_P), srt('Geçmişte mi, günümüzde mi?', 'Teknolojinin değişimi.', ESKI_BINS, ESKI_ITEMS)), ders: 'Atölyede kartları eşleştir, icatları tanı!', visual: img('robot') },
      { kind: 'oyun-bilim-fuari', title: 'Bilim Fuarı', icon: 'trophy', total: OYUN, meb: TODO, oyun: true, gen: karma(ch(TEKNO_Q), tf(TEKNO_TF), ch(ICAT_Q), ch(ALAN4_Q), ch(DEGISIM_Q), tf(BILIM_TF), ord(GELISIM_O)), ders: 'Fındık bilim fuarını geziyor! Her stantta bir soru var.', visual: img('trophy') },
    ],
  },
  {
    id: 'a5',
    no: 5,
    title: 'Üretim, Dağıtım ve Tüketim',
    color: '#f59e0b',
    dark: '#b45309',
    icon: 'cart',
    acts: [
      { kind: 'istek-ihtiyac', title: 'İstek mi, İhtiyaç mı?', icon: 'balance', total: 4, meb: 'SB.4.5.2', gen: srt('Bu bir ihtiyaç mı, istek mi?', 'Su, ekmek ve barınma ihtiyaçtır; oyun konsolu istektir.', IHTIYAC_BINS, IHTIYAC_ITEMS), ders: 'Yaşamak için gerekli olanlar ihtiyaçtır. Olmasa da yaşayabileceğimiz şeyler istektir.', visual: img('balance') },
      { kind: 'ekonomik-faaliyetler', title: 'Meslekler ve Faaliyetler', icon: 'farmer', total: 4, meb: TODO, gen: mt('Mesleği ekonomik faaliyetle eşleştir.', 'Çiftçi tarımla, esnaf ticaretle uğraşır.', MESLEK_P), ders: 'İnsanlar geçimlerini tarım, hayvancılık, sanayi, ticaret ve turizm gibi ekonomik faaliyetlerle sağlar.', visual: img('farmer') },
      { kind: 'uretimden-tuketime', title: 'Üretimden Tüketime', icon: 'truck', total: 4, meb: 'SB.4.5.3', gen: ord(URETIM_O), ders: 'Bir ürün önce üretilir, sonra satış yerlerine dağıtılır ve en sonunda tüketilir.', visual: img('truck') },
      { kind: 'bilincli-tuketici', title: 'Bilinçli Tüketici', icon: 'cart', total: T, meb: 'SB.4.5.2', gen: ch(TUKETICI_Q), ders: 'Bilinçli tüketici ihtiyacını belirler, son kullanma tarihine bakar, fişini alır ve bütçesine göre harcar.', points: ['Liste hazırla', 'Tarihe bak', 'Fişini al'], visual: img('cart') },
      { kind: 'tasarruf', title: 'Kaynakları Koruyorum', icon: 'recycle', total: T, meb: TODO, gen: rot(tf(TASARRUF_TF, 'droplet'), pop('Doğal kaynakları patlat!', 'Su, orman, toprak, güneş, rüzgâr ve madenler doğal kaynaktır.', KAYNAK_HIT, KAYNAK_WRONG)), ders: 'Su, elektrik ve diğer kaynaklar sınırlıdır. İsraf etmeden, tasarruflu kullanırız.', visual: img('recycle') },
      { kind: 'butcem', title: 'Bütçem', icon: 'coin', total: T, meb: 'SB.4.5.2', gen: ch(BUTCE_Q), ders: 'Bütçe, gelir ve giderlerimizi planlamaktır. Giderimiz gelirimizi aşmamalıdır.', visual: img('coin') },
      { kind: 'yoreme-gore-is', title: 'Yöreme Göre İş', icon: 'tractor', total: T, meb: TODO, gen: ch(FAAL_Q), ders: 'İnsanların uğraştığı işler, yaşadıkları yerin özelliklerine göre değişir.', visual: img('tractor') },
      { kind: 'tuketici-dogru-yanlis', title: 'Akıllı Alışveriş', icon: 'store', total: T, meb: 'SB.4.5.2', gen: tf(TUK_TF, 'store'), ders: 'Bilinçli tüketici etiketi okur, fiyatları karşılaştırır ve fişini saklar.', visual: img('store') },
      { kind: 'gelir-gider', title: 'Gelir mi, Gider mi?', icon: 'banknote', total: 4, meb: 'SB.4.5.2', gen: srt('Bu bir gelir mi, gider mi?', 'Maaş ve harçlık gelirdir; fatura ve alışveriş giderdir.', GELIR_BINS, GELIR_ITEMS), ders: 'Aileye giren para gelir, harcanan para giderdir.', visual: img('banknote') },
      { kind: 'ham-madde', title: 'Neyden Yapılır?', icon: 'wheat', total: 4, meb: 'SB.4.5.3', gen: mt('Ürünü ham maddesiyle eşleştir.', 'Ekmek buğdaydan, peynir sütten, kazak yünden yapılır.', HAMMADDE_P), ders: 'Ürünler ham maddelerin işlenmesiyle üretilir.', visual: img('wheat') },
      { kind: 'bilincli-davranislar', title: 'Bilinçli Davranışlar', icon: 'thumbsup', total: 4, meb: 'SB.4.5.2', gen: pop('Bilinçli tüketici davranışlarını patlat!', 'Liste yapmak, tarihe bakmak ve fiş almak bilinçli davranıştır.', BILINC_HIT, BILINC_WRONG), ders: 'Bilinçli tüketici ihtiyacı kadar alır, tarihe bakar ve fişini ister.', visual: img('thumbsup') },
      { kind: 'adim-adim-ekonomi', title: 'Adım Adım Ekonomi', icon: 'honey', total: 4, meb: 'SB.4.5.3', gen: ord(EKONOMI_O), ders: 'Ürünler tarladan sofraya, bütçe de plandan birikime adım adım ilerler.', visual: img('honey') },
      { kind: 'oyun-pazar-yeri', title: 'Pazar Yeri', icon: 'store', total: OYUN, meb: 'SB.4.5.2', oyun: true, gen: karma(ch(TUKETICI_Q), tf(TASARRUF_TF), ord(URETIM_O), ch(BUTCE_Q), ch(FAAL_Q), tf(TUK_TF), ord(EKONOMI_O)), ders: 'Fındık pazara çıktı! Bilinçli alışveriş sorularını çöz.', visual: img('store') },
      { kind: 'oyun-alisveris-sepeti', title: 'Alışveriş Sepeti', icon: 'basket', total: 4, meb: 'SB.4.5.2', oyun: true, gen: karma(srt('Gelir mi, gider mi?', 'Gelir ve giderler.', GELIR_BINS, GELIR_ITEMS), mem('Ürün kartını ham maddesiyle eşleştir!', 'Ürünler ve ham maddeleri.', HAMMADDE_P), pop('Bilinçli davranışları patlat!', 'Bilinçli tüketici.', BILINC_HIT, BILINC_WRONG), srt('İhtiyaç mı, istek mi?', 'İstek ve ihtiyaçlar.', IHTIYAC_BINS, IHTIYAC_ITEMS), mem('Meslek kartlarını eşleştir!', 'Meslekler ve ekonomik faaliyetler.', MESLEK_P), pop('Doğal kaynakları patlat!', 'Doğal kaynaklar.', KAYNAK_HIT, KAYNAK_WRONG)), ders: 'Sepetini doldur, kartları eşleştir!', visual: img('basket') },
    ],
  },
  {
    id: 'a6',
    no: 6,
    title: 'Etkin Vatandaşlık',
    color: '#8b5cf6',
    dark: '#6d28d9',
    icon: 'raisedhand',
    acts: [
      { kind: 'cocuk-haklari', title: 'Çocuk Haklarım', icon: 'heart', total: T, meb: TODO, gen: ch(COCUK_Q), ders: 'Eğitim, sağlık, oyun ve düşüncesini söyleme bütün çocukların hakkıdır.', points: ['18 yaşına kadar çocuk', 'Haklar herkes için eşit'], visual: img('heart') },
      { kind: 'hak-sorumluluk', title: 'Hak mı, Sorumluluk mu?', icon: 'balance', total: 4, meb: TODO, gen: srt('Bu bir hak mı, sorumluluk mu?', 'Eğitim görmek hakkımız, ödev yapmak sorumluluğumuzdur.', HAK_BINS, HAK_ITEMS), ders: 'Haklarımız olduğu gibi ailede ve okulda sorumluluklarımız da vardır.', visual: img('balance') },
      { kind: 'hak-kartlari', title: 'Hak Kartları', icon: 'star', total: 4, meb: TODO, gen: mt('Durumu ilgili hakla eşleştir.', 'Okula gitmek eğitim, aşı olmak sağlık hakkıdır.', HAKLAR_P), ders: 'Günlük yaşamda pek çok hakkımızı kullanırız.', visual: img('star') },
      { kind: 'okulda-katilim', title: 'Okulda Katılım', icon: 'school', total: T, meb: 'SB.4.4.3', gen: ch(OKUL_Q), ders: 'Okulda seçimlere katılır, kulüplerde görev alır ve fikirlerimizi saygıyla söyleriz.', visual: img('school') },
      { kind: 'bagimsizlik-ozgurluk', title: 'Bağımsızlık ve Özgürlük', icon: 'trflag', total: T, meb: TODO, gen: tf(BAGIMSIZ_TF, 'trflag'), ders: 'Bağımsızlık, ülkemizin kendi kararlarını kendisinin vermesidir. Özgürlük, başkalarına zarar vermeden seçim yapabilmektir.', visual: img('trflag') },
      { kind: 'sorumlu-davranis', title: 'Sorumlu Davranış', icon: 'thumbsup', total: T, meb: TODO, gen: ch(SOR_Q), ders: 'Sorumluluk, üzerimize düşen görevi zamanında ve özenle yapmaktır.', visual: img('thumbsup') },
      { kind: 'sinif-secimi', title: 'Sınıf Seçimi', icon: 'raisedhand', total: T, meb: 'SB.4.4.3', gen: ch(SECIM_Q), ders: 'Seçimde herkes bir oy kullanır, oylar açıkça sayılır ve sonuca saygı duyulur.', visual: img('raisedhand') },
      { kind: 'haklar-dogru-yanlis', title: 'Haklarımı Biliyorum', icon: 'star', total: T, meb: TODO, gen: tf(COCUK_TF, 'star'), ders: 'Çocuk hakları doğuştan vardır ve bütün çocuklar için eşittir.', visual: img('star') },
      { kind: 'evde-okulda', title: 'Evde mi, Okulda mı?', icon: 'house', total: 4, meb: TODO, gen: srt('Bu sorumluluk evde mi, okulda mı?', 'Yatağını toplamak evdeki, derse zamanında girmek okuldaki sorumluluktur.', NEREDE_BINS, NEREDE_ITEMS), ders: 'Evde de okulda da yaşımıza uygun sorumluluklarımız vardır.', visual: img('house') },
      { kind: 'kulup-kartlari', title: 'Kulüp Kartları', icon: 'theater', total: 4, meb: 'SB.4.4.3', gen: mem('Kulübü etkinliğiyle eşleştir!', 'Her kulüp kendi alanında etkinlik düzenler.', KULUP_P), ders: 'Okul kulüplerinde görev alarak okul yaşamına katılırız.', visual: img('theater') },
      { kind: 'cocuk-hakki-balonlari', title: 'Hak Balonları', icon: 'balloon', total: 4, meb: TODO, gen: pop('Çocuk haklarını patlat!', 'Eğitim, sağlık, oyun, beslenme ve güvenlik çocuk haklarıdır.', HAK6_HIT, HAK6_WRONG), ders: 'Hak, her çocuğun sahip olması gereken şeydir; her istediğimiz bir hak değildir.', visual: img('balloon') },
      { kind: 'katilim-adimlari', title: 'Katılım Adımları', icon: 'memo', total: 4, meb: 'SB.4.4.3', gen: ord(KATILIM_O), ders: 'Seçim yaparken de sorun çözerken de adımları birlikte ve sırayla izleriz.', visual: img('memo') },
      { kind: 'oyun-sinif-meclisi', title: 'Sınıf Meclisi', icon: 'trophy', total: OYUN, meb: 'SB.4.4.3', oyun: true, gen: karma(ch(OKUL_Q), ch(COCUK_Q), tf(BAGIMSIZ_TF), ch(SOR_Q), ch(SECIM_Q), tf(COCUK_TF), ord(KATILIM_O)), ders: 'Fındık sınıf meclisine katıldı! Hak ve katılım sorularını çöz.', visual: img('trophy') },
      { kind: 'oyun-hak-bahcesi', title: 'Hak Bahçesi', icon: 'flower', total: 4, meb: TODO, oyun: true, gen: karma(srt('Evde mi, okulda mı?', 'Sorumluluklar.', NEREDE_BINS, NEREDE_ITEMS), mem('Kulüp kartlarını eşleştir!', 'Kulüpler ve etkinlikleri.', KULUP_P), pop('Çocuk haklarını patlat!', 'Çocuk hakları.', HAK6_HIT, HAK6_WRONG), mem('Hak kartlarını eşleştir!', 'Durumlar ve haklar.', HAKLAR_P), srt('Hak mı, sorumluluk mu?', 'Haklar ve sorumluluklar.', HAK_BINS, HAK_ITEMS)), ders: 'Bahçedeki hak çiçeklerini topla!', visual: img('flower') },
    ],
  },
  {
    id: 'a7',
    no: 7,
    title: 'Küresel Bağlantılar',
    color: '#06b6d4',
    dark: '#0e7490',
    icon: 'globe',
    acts: [
      { kind: 'komsularimiz', title: 'Komşularımız', icon: 'map', total: T, meb: TODO, gen: ch(KOMSU_Q), ders: 'Türkiye’nin sekiz kara komşusu vardır: batıda Yunanistan ve Bulgaristan, doğuda Gürcistan, Ermenistan, Azerbaycan (Nahçıvan) ve İran, güneyde Irak ve Suriye.', visual: img('map') },
      { kind: 'baskentler', title: 'Başkentler', icon: 'cityscape', total: 4, meb: TODO, gen: mt('Komşu ülkeyi başkentiyle eşleştir.', 'Atina Yunanistan’ın, Sofya Bulgaristan’ın, Bakü Azerbaycan’ın başkentidir.', BASKENT_P), ders: 'Her ülkenin yönetim merkezi olan bir başkenti vardır. Bizim başkentimiz Ankara’dır.', visual: img('cityscape') },
      { kind: 'komsu-mu', title: 'Komşumuz mu?', icon: 'handshake', total: 4, meb: TODO, gen: srt('Bu ülke komşumuz mu?', 'Sınırımızın olduğu ülkeler komşumuzdur.', ULKE_BINS, ULKE_ITEMS), ders: 'Ülkemizle sınırı olan ülkeler komşumuzdur. Japonya, Çin gibi ülkeler bize uzaktır.', visual: img('handshake') },
      { kind: 'farkli-kulturler', title: 'Farklı Kültürlere Saygı', icon: 'friends', total: T, meb: TODO, gen: tf(KULTUR7_TF, 'friends'), ders: 'Her ülkenin dili, yemekleri, giysileri ve gelenekleri farklı olabilir. Farklı kültürlere saygı duyarız.', visual: img('friends') },
      { kind: 'dunya-cocuklari', title: 'Dünya Çocukları', icon: 'earth', total: T, meb: TODO, gen: ch(DUNYA_Q), ders: 'Dünyanın her yerinde çocuklar oyun oynar, okula gider ve arkadaşlık kurar.', visual: img('earth') },
      { kind: 'dunya-baskentleri', title: 'Dünya Başkentleri', icon: 'cityscape', total: T, meb: TODO, gen: ch(DBASKENT_Q), ders: 'Tokyo Japonya’nın, Pekin Çin’in, Paris Fransa’nın başkentidir.', visual: img('cityscape') },
      { kind: 'kitalar-denizler', title: 'Kıtalar ve Denizler', icon: 'wave', total: T, meb: TODO, gen: ch(KITA_Q), ders: 'Türkiye’nin toprakları Asya ve Avrupa’dadır; üç tarafı denizlerle çevrilidir.', visual: img('wave') },
      { kind: 'komsu-dogru-yanlis', title: 'Komşularımı Tanıyorum', icon: 'compass', total: T, meb: TODO, gen: tf(KOMSU_TF, 'compass'), ders: 'Komşu ülkelerimizin yönlerini ve başkentlerini bilmek ülkemizin konumunu anlamamızı sağlar.', visual: img('compass') },
      { kind: 'avrupa-asya', title: 'Avrupa mı, Asya mı?', icon: 'globe', total: 4, meb: TODO, gen: srt('Bu ülke hangi kıtada?', 'Fransa ve İtalya Avrupa’da; Güney Kore, Pakistan ve Tayland Asya’dadır.', KITA_BINS, KITA_ITEMS), ders: 'Ülkeler kıtalar üzerinde yer alır. Avrupa ve Asya bize en yakın kıtalardır.', visual: img('globe') },
      { kind: 'ulke-simgeleri', title: 'Ülke Simgeleri', icon: 'castle', total: 4, meb: TODO, gen: mt('Ülkeyi simgesiyle eşleştir.', 'Çin Seddi Çin’de, piramitler Mısır’da, Eyfel Kulesi Fransa’dadır.', SIMGE_P), ders: 'Her ülkenin kültürünü tanıtan yapıları, giysileri ve yemekleri vardır.', visual: img('castle') },
      { kind: 'saygili-davranislar', title: 'Saygılı Davranışlar', icon: 'heart', total: 4, meb: TODO, gen: pop('Farklı kültürlere saygılı davranışları patlat!', 'Dinlemek, selam vermek ve oyuna davet etmek saygılı davranışlardır.', SAYGILI_HIT, SAYGILI_WRONG), ders: 'Farklı kültürden insanlara merak, saygı ve dostlukla yaklaşırız.', visual: img('heart') },
      { kind: 'dunya-adimlari', title: 'Dünya Adımları', icon: 'earth', total: 4, meb: TODO, gen: ord(DUNYA_O), ders: 'Bir ülkeyi tanırken de yeni bir arkadaş edinirken de adım adım ilerleriz.', visual: img('earth') },
      { kind: 'oyun-dunya-turu', title: 'Dünya Turu', icon: 'airplane', total: OYUN, meb: TODO, oyun: true, gen: karma(ch(KOMSU_Q), tf(KULTUR7_TF), ch(DUNYA_Q), ch(DBASKENT_Q), ch(KITA_Q), tf(KOMSU_TF), ord(DUNYA_O)), ders: 'Fındık dünya turuna çıktı! Her ülkede bir soru seni bekliyor.', visual: img('airplane') },
      { kind: 'oyun-bayrak-kartlari', title: 'Komşu Kartları', icon: 'puzzle', total: 4, meb: TODO, oyun: true, gen: karma(srt('Avrupa mı, Asya mı?', 'Ülkeler ve kıtalar.', KITA_BINS, KITA_ITEMS), mem('Ülke kartını simgesiyle eşleştir!', 'Ülkeler ve simgeleri.', SIMGE_P), pop('Saygılı davranışları patlat!', 'Farklı kültürlere saygı.', SAYGILI_HIT, SAYGILI_WRONG), mem('Ülke kartını başkentiyle eşleştir!', 'Komşu ülkeler ve başkentleri.', BASKENT_P), pop('Komşu ülkelerimizi patlat!', 'Türkiye’nin sekiz kara komşusu vardır.', KOMSU_HIT, KOMSU_WRONG), srt('Komşumuz mu?', 'Komşu ve uzak ülkeler.', ULKE_BINS, ULKE_ITEMS)), ders: 'Kartları çevir, komşularımızı tanı!', visual: img('puzzle') },
    ],
  },
]
