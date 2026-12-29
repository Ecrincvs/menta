/** 1. sınıf Türkçe · 6. Tema: Minik Kâşifler. Özgün sorular; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  oku: { ad: 'Okuduğunu anlama ve tahmin', meb: ['T.O.1.3.a', 'T.O.1.2.c'], etk: 'oku-astronot' },
  ozellik: { ad: 'Nesnelerin özellikleri', meb: ['T.K.1.2.f', 'T.D.1.2.ğ'], etk: 'yumusak-sert' },
  bosluk: { ad: 'Sözcükler arasında boşluk', meb: ['T.Y.1.3.ç'], etk: 'bosluk-ac' },
  isaret: { ad: 'Nokta, soru işareti ve ünlem', meb: ['T.Y.1.3.k'], etk: 'unlem' },
  harf: { ad: 'Harflerden sözcük oluşturma', meb: ['T.Y.1.1.c'], etk: 'ilk-harf' },
  bilmece: { ad: 'Bilmeceler', meb: ['T.O.1.2.a'], etk: 'bilmece' },
  cumle: { ad: 'Anlamlı ve kurallı cümle', meb: ['T.Y.1.3.a'], etk: 'cumle-kur' },
  soz: { ad: 'Söz alma ve kibar sözler', meb: ['T.D.1.1.ç', 'T.K.1.1.ç'], etk: 'soz-al' },
}

const DURBUN: Metin = { metin: { title: 'Dürbün', text: 'Arda’nın yeni bir dürbünü var. Arda dürbünle ağaca baktı. Dalda bir yuva gördü. Yuvada üç yavru kuş vardı. Arda onları sessizce izledi.' } }
const KARINCA: Metin = { metin: { title: 'Küçük Yolcu', text: 'Eylül yerde bir karınca gördü. Karınca ekmek kırıntısı taşıyordu. Eylül onu takip etti. Karınca taşın altındaki yuvasına girdi. Eylül gördüklerini defterine yazdı.' } }
const BUZ: Metin = { metin: { title: 'İki Bardak Buz', text: 'Kerem ile Nisa iki bardağa buz koydu. Bir bardağı güneşe, öbürünü gölgeye bıraktılar. Güneşteki buz daha çabuk eridi. Nisa “Güneş onu ısıttı!” dedi.' } }
const TOP: Metin = { metin: { title: 'Kayıp Top', text: 'Bade topunu bulamadı. Yerde çamurlu pati izleri vardı. Bade izleri takip etti. İzler kulübede bitti. Köpeği Pamuk içeride uyuyordu. Top da yanındaydı.' } }

const GOLGE: Metin = { metin: { title: 'Gölge Avı', text: 'Mert sabah bahçeye çıktı. Gölgesi upuzundu. Öğlen yine baktı. Gölgesi kısacık olmuştu. Akşama doğru gölge yeniden uzadı. Mert gölgeyi her seferinde iple ölçtü ve defterine yazdı.' } }
const MAGARA: Metin = { metin: { title: 'Mağaradaki Ses', text: 'İdil ile amcası bir mağaraya girdi. İdil, “Merhaba!” diye seslendi. Mağaradan da “Merhaba!” sesi geldi. İdil çok şaşırdı. Amcası güldü: “O senin sesin. Kayalara çarpıp geri geldi.”' } }

export const TESTLER: Satir[][] = [
  [
    ['oku', 'Arda yuvayı nerede gördü?', ['Ağacın dalında', 'Evin çatısında', 'Çalının içinde'], 'Arda dürbünle ağaca baktı ve dalda bir yuva gördü.', DURBUN],
    ['oku', 'Arda yavru kuşları nasıl izledi?', ['Sessizce', 'Koşarak', 'Bağırarak'], 'Son cümlede yazıyor: Arda onları sessizce izledi. Böylece kuşlar korkmaz.', DURBUN],
    ['oku', 'Metnin başlığı “Denizin Altında”.\nBu metnin yanında hangi resim olabilir?', [{ label: 'ahtapot', img: 'octopus' }, { label: 'traktör', img: 'tractor' }, { label: 'inek', img: 'cow' }], 'Ahtapot denizde yaşar. Traktör ve inek karada bulunur.'],
    ['ozellik', 'Hangisi yumuşaktır?', [{ label: 'sünger', img: 'sponge' }, { label: 'taş', img: 'stone' }, { label: 'anahtar', img: 'key' }], 'Süngere basınca içeri çöker, çünkü yumuşaktır. Taş ve anahtar serttir.'],
    ['bosluk', '“Uzayıçokseviyorum.”\nBu cümlenin doğru yazılışı hangisidir?', ['Uzayı çok seviyorum.', 'Uzayı çokseviyorum.', 'Uzay ıçok seviyorum.'], 'Cümlede üç sözcük var: Uzayı, çok, seviyorum. Aralarına boşluk bırakırız.'],
    ['isaret', 'Yaşasın, roketimiz uçtu▲\n▲ yerine hangi işaret gelmelidir?', ['ünlem (!)', 'virgül (,)', 'soru işareti (?)'], '“Yaşasın” sevinç bildirir. Sevinç bildiren cümlenin sonuna ünlem koyarız.'],
    ['harf', 'Resimlerin adlarının ilk harflerini sırayla yaz.\nHangi sözcük oluşur?', ['el', 'al', 'ev'], 'Elma e ile, limon l ile başlar: el.', { kind: 'images', imgs: ['apple', 'lemon'] }],
    ['bilmece', 'Minik şeyleri büyük gösteririm. Kâşifler beni çok sever.\nBen neyim?', [{ label: 'büyüteç', img: 'magnifier' }, { label: 'makas', img: 'scissors' }, { label: 'telefon', img: 'telephone' }], 'Küçük şeyleri büyük görmek için büyüteçle bakarız.'],
    ['cumle', 'izliyor – yıldızları – Lale\nBu sözcüklerle hangi kurallı cümle kurulur?', ['Lale yıldızları izliyor.', 'Yıldızları izliyor Lale.', 'İzliyor Lale yıldızları.'], 'Önce kimin yaptığını yazarız. Ne yaptığını bildiren sözcük sona gelir.'],
    ['soz', 'Öğretmen bir deneyi anlatıyor. Sen soru sormak istiyorsun.\nNe yaparsın?', ['Elimi kaldırıp beklerim.', 'Sorumu hemen bağırırım.', 'Ayağa kalkıp dolaşırım.'], 'Söz almak için el kaldırır, öğretmenin söz vermesini bekleriz.'],
  ],
  [
    ['oku', 'Karınca ne taşıyordu?', ['Ekmek kırıntısı', 'Kuru yaprak', 'Küçük taş'], 'İkinci cümlede yazıyor: Karınca ekmek kırıntısı taşıyordu.', KARINCA],
    ['oku', 'Bu metnin konusu nedir?', ['Eylül’ün karıncayı izlemesi', 'Eylül’ün yeni defter alması', 'Eylül’ün ekmek yemesi'], 'Metinde Eylül karıncayı görüyor, takip ediyor ve gördüklerini yazıyor.', KARINCA],
    ['oku', 'Bir metnin yanında bu resimler var.\nMetin ne anlatıyor olabilir?', ['Uzay yolculuğunu', 'Orman gezisini', 'Deniz tatilini'], 'Roket, ay ve gezegen uzayla ilgilidir. Resimler konuyu gösterir.', { kind: 'images', imgs: ['rocket', 'moon', 'planet'] }],
    ['ozellik', 'Tavşandan ağırım, filden hafifim.\nBen hangisiyim?', [{ label: 'koyun', img: 'sheep' }, { label: 'karınca', img: 'ant' }, { label: 'arı', img: 'bee' }], 'Koyun tavşandan ağır, filden hafiftir. Karınca ve arı ise tavşandan çok hafiftir.'],
    ['bosluk', 'Hangi cümle doğru yazılmıştır?', ['Bugün roket yaptık.', 'Bugünroket yaptık.', 'Bugün roketyaptık.'], 'Her sözcükten sonra boşluk bırakırız: Bugün, roket, yaptık.'],
    ['isaret', 'Hangi cümlenin sonuna soru işareti (?) konmalıdır?', ['Bu alet ne işe yarar', 'Robot yere düştü', 'Deney bugün bitti'], '“Ne işe yarar” diye bir şey soruyoruz. Soru cümlesinin sonuna soru işareti koyarız.'],
    ['harf', 'Resimdeki varlığın adında bir harf eksik.\nEksik harf hangisidir?', ['o', 'ö', 'a'], 'Resimde roket var. Harfleri sırayla söyleyelim: r, o, k, e, t.', { kind: 'word', img: 'rocket', word: 'roket', hide: [1] }],
    ['bilmece', 'Gece gökte parlarım. Bazen yuvarlak, bazen incecik görünürüm.\nBen neyim?', [{ label: 'ay', img: 'crescent' }, { label: 'güneş', img: 'sun' }, { label: 'bulut', img: 'cloud' }], 'Ay bazı geceler yuvarlak, bazı geceler ince görünür. Güneş gündüz görünür.'],
    ['cumle', 'Hangisi anlamlı ve kurallı bir cümledir?', ['Kâşifler yeni yerler bulur.', 'Yerler kâşifler bulur yeni.', 'Bulur yeni kâşifler yerler.'], 'Sözcükler doğru sırada olunca cümle anlamlı olur: Kâşifler yeni yerler bulur.'],
    ['soz', 'Akşam evinize bir konuk geldi.\nOna ne dersin?', ['İyi akşamlar, hoş geldiniz.', 'Günaydın, güle güle.', 'İyi geceler, hoşça kalın.'], 'Akşam “iyi akşamlar” deriz. Gelen konuğa “hoş geldiniz” deriz.'],
  ],
  [
    ['oku', 'Hangi buz daha geç eridi?', ['Gölgedeki buz', 'Güneşteki buz', 'Dolaptaki buz'], 'Güneşteki buz daha çabuk eridi. Demek ki gölgedeki buz daha geç eridi.', BUZ],
    ['oku', 'Buzlardan biri neden daha çabuk eridi?', ['Güneş onu ısıttığı için', 'Rüzgâr onu soğuttuğu için', 'Bardağı küçük olduğu için'], 'Nisa söylüyor: Güneş onu ısıttı. Buz ısınınca erir.', BUZ],
    ['oku', 'Bir metinde çocuklar kutulardan robot yapıyor.\nBu metnin başlığı hangisi olabilir?', ['Robotumuz Hazır', 'Kutudaki Kedi', 'Kayıp Şemsiye'], 'Başlık metnin konusuna uymalıdır. Metin robot yapmayı anlatıyor.'],
    ['ozellik', 'Hangi iki nesnenin ikisi de serttir?', ['Taş ve anahtar', 'Taş ve pamuk', 'Yastık ve anahtar'], 'Taş da anahtar da serttir. Pamuk ve yastık yumuşaktır.'],
    ['bosluk', 'Yarınmüzeyegideceğiz.\nBu cümle doğru yazılınca kaç sözcük olur?', ['3', '2', '4'], 'Yarın müzeye gideceğiz. Boşlukları koyunca 3 sözcük olur.'],
    ['isaret', 'Hangi cümlede ünlem işareti doğru kullanılmıştır?', ['Eyvah, süt taştı!', 'Senin adın ne!', 'Saat kaç oldu!'], '“Eyvah” korku ve telaş bildirir, ünlem ister. Öbür cümleler sorudur, soru işareti ister.'],
    ['harf', 'Resimlerin adlarının ilk harflerini sırayla yaz.\nHangi sözcük oluşur?', ['kaz', 'kız', 'saz'], 'Kedi k, arı a, zürafa z ile başlar: kaz.', { kind: 'images', imgs: ['cat', 'bee', 'giraffe'] }],
    ['bilmece', 'Kanadım var, kuş değilim. Çiçekleri gezer, bal yaparım.\nBen kimim?', [{ label: 'arı', img: 'bee' }, { label: 'kelebek', img: 'butterfly' }, { label: 'uğur böceği', img: 'ladybug' }], 'Kelebek ve uğur böceği de kanatlıdır ama bal yapmaz. Balı arı yapar.'],
    ['cumle', 'teleskopla – Selim – bakıyor – aya\nBu sözcüklerle hangi kurallı cümle kurulur?', ['Selim teleskopla aya bakıyor.', 'Teleskopla bakıyor aya Selim.', 'Aya Selim bakıyor teleskopla.'], 'Cümle Selim ile başlar, “bakıyor” sözcüğü ile biter.'],
    ['soz', 'Mina roketi kırmızıya boyamak istiyor. Sen mavi istiyorsun.\nBunu ona kibarca nasıl söylersin?', ['Mavi olsa nasıl olur?', 'Kırmızı hiç olmaz!', 'Ben ne dersem o olur!'], 'Farklı düşündüğümüzü kırmadan söyleriz. “Nasıl olur?” diyerek arkadaşımızın fikrini de sorarız.'],
  ],
  [
    ['oku', 'Topu kulübeye kim götürmüş olabilir?', ['Pamuk', 'Bade', 'Bade’nin arkadaşı'], 'Yerde pati izleri var. Top da köpek Pamuk’un yanında. Demek ki topu Pamuk götürmüş.', TOP],
    ['oku', 'Bade topunu nasıl buldu?', ['İzleri takip ederek', 'Arkadaşına sorarak', 'Köpeğini çağırarak'], 'Bade pati izlerinin peşinden gitti. İzler onu topa götürdü.', TOP],
    ['oku', 'Metnin başlığı “Buzların Üstünde”.\nBu metin ne anlatıyor olabilir?', ['Karda yürüyen penguenleri', 'Çölde yürüyen develeri', 'Ağaca tırmanan maymunları'], 'Penguenler karlı ve buzlu yerlerde yaşar. Çöl sıcaktır, orada buz olmaz.'],
    ['ozellik', 'Çantamdaki nesne hem sert hem yuvarlak.\nBu nesne hangisidir?', [{ label: 'madenî para', img: 'coin' }, { label: 'kalem', img: 'pencil' }, { label: 'oyuncak ayı', img: 'teddy' }], 'Madenî para hem sert hem yuvarlaktır. Kalem serttir ama uzundur. Oyuncak ayı yumuşaktır.'],
    ['bosluk', 'Hangi cümlede boşluk bırakmak unutulmuştur?', ['Gemi denizdeyüzüyor.', 'Ayı ormanda geziyor.', 'Kuş dalda ötüyor.'], '“Denizde” ile “yüzüyor” iki ayrı sözcüktür: Gemi denizde yüzüyor.'],
    ['isaret', 'Nereye gidiyorsun▲\nMüzeye gidiyorum■\n▲ ve ■ yerine sırayla hangi işaretler gelir?', ['? ve .', '. ve ?', '! ve ?'], 'İlk cümle sorudur, soru işareti alır. İkinci cümle bilgi verir, nokta alır.'],
    ['harf', 'Resimlerin adlarının ilk harflerini sırayla yaz.\nHangi sözcük oluşur?', ['bulut', 'bulur', 'boyut'], 'Balon b, uçak u, limon l, uçak u, tavşan t ile başlar: bulut.', { kind: 'images', imgs: ['balloon', 'airplane', 'lemon', 'airplane', 'rabbit'] }],
    ['bilmece', 'Evim sırtımda, bacağım yok. Yağmur yağınca gezerim.\nBen kimim?', [{ label: 'salyangoz', img: 'snail' }, { label: 'kaplumbağa', img: 'turtle' }, { label: 'solucan', img: 'worm' }], 'Kaplumbağanın dört bacağı vardır. Solucanın evi yoktur. İki ipucuna da salyangoz uyar.'],
    ['cumle', 'Hangi cümlede sözcüklerin sırası karışmıştır?', ['Buldu harita kâşif bir.', 'Mağara çok karanlıktı.', 'Ekip ormanda yürüdü.'], 'Doğrusu şöyledir: Kâşif bir harita buldu.'],
    ['soz', 'Sınıfınıza bir bilim insanı geldi.\nOna soru sormak için hangisini söylersin?', ['Size bir soru sorabilir miyim?', 'Çabuk benim soruma cevap ver!', 'Sen bunu hiç bilemezsin ki!'], 'Büyüklerle “siz” diyerek ve izin isteyerek konuşuruz.'],
  ],
  [
    ['oku', 'Mert’in gölgesi ne zaman kısaydı?', ['Öğlen', 'Sabah', 'Akşama doğru'], 'Metinde yazıyor: Öğlen gölgesi kısacık olmuştu.', GOLGE],
    ['oku', 'Mert gölgeyi neyle ölçtü?', ['İple', 'Cetvelle', 'Adımlarıyla'], 'Son cümlede Mert’in gölgeyi iple ölçtüğü yazıyor.', GOLGE],
    ['oku', 'Bir metnin yanında bu resim var.\nMetin neyi anlatıyor olabilir?', ['Yanardağları', 'Balıkları', 'Çiçekleri'], 'Resimde ateş çıkaran bir dağ var. Buna yanardağ denir.', { kind: 'image', img: 'volcano' }],
    ['ozellik', 'Hangisi tekerleksizdir?', [{ label: 'gemi', img: 'ship' }, { label: 'araba', img: 'car' }, { label: 'bisiklet', img: 'bicycle' }], 'Araba ve bisiklet tekerlekle gider. Gemi ise suda yüzer.'],
    ['bosluk', 'Hangi cümlede bir sözcük yanlışlıkla bölünmüştür?', ['Ha rita çantada kaldı.', 'Fener çadırda yandı.', 'Dürbün masada duruyor.'], '“Harita” tek sözcüktür. Bir sözcüğün içinde boşluk bırakmayız.'],
    ['isaret', 'Bak! Bir kelebek geldi. Kanatları ne güzel!\nBurada kaç ünlem işareti vardır?', ['2', '1', '3'], '“Bak” ve “ne güzel” sözlerinden sonra ünlem var. Ortadaki cümle noktayla bitiyor.'],
    ['harf', '▲ = a, ● = r, ■ = ı\nŞifre: ▲ ● ■\nHangi sözcük yazılmıştır?', ['arı', 'ayı', 'sarı'], 'Şekillerin yerine harfleri yazalım: a, r, ı. Sözcük arı olur.'],
    ['bilmece', 'Kuyruğum var, hayvan değilim. İpimi tutarsan rüzgârda süzülürüm.\nBen neyim?', [{ label: 'uçurtma', img: 'kite' }, { label: 'kuş', img: 'bird' }, { label: 'uçak', img: 'airplane' }], 'Kuş bir hayvandır. Uçağın ipi yoktur. İpi ve kuyruğu olan uçurtmadır.'],
    ['cumle', 'Hangi cümlenin anlamı tuhaftır?', ['Taş kanadını çırptı.', 'Kâşif mağaraya girdi.', 'Roket hızla yükseldi.'], 'Taşın kanadı olmaz. Kanadını kuşlar çırpar.'],
    ['soz', 'Yürürken arkadaşının kulesini yanlışlıkla devirdin.\nOna ne dersin?', ['Özür dilerim, birlikte yapalım.', 'Zaten güzel bir kule değildi.', 'Sen de kuleyi buraya yapmasaydın.'], 'Yanlışlıkla da olsa özür dileriz. Zararı gidermek için yardım ederiz.'],
  ],
  [
    ['oku', 'İdil’in mağarada duyduğu ikinci ses kimindi?', ['Kendisinin', 'Amcasının', 'Başka bir çocuğun'], 'Amcası, “O senin sesin.” dedi. Ses kayalara çarpıp geri gelmişti.', MAGARA],
    ['oku', 'İdil neden şaşırdı?', ['Sesin nereden geldiğini bilmediği için', 'Amcası mağarada kaybolduğu için', 'Mağara çok karanlık olduğu için'], 'İdil kendi sesinin geri geldiğini bilmiyordu. Bunu amcası açıkladı.', MAGARA],
    ['oku', 'Bu metne başka hangi başlık uygundur?', ['Geri Gelen Ses', 'Kaybolan Fener', 'Ormandaki Ev'], 'Metin, İdil’in sesinin geri gelmesini anlatıyor.', MAGARA],
    ['ozellik', 'Kâşif, çantasına hafif ve katlanan bir şey koyacak.\nHangisini seçmelidir?', [{ label: 'harita', img: 'map' }, { label: 'taş', img: 'stone' }, { label: 'kum saati', img: 'hourglass' }], 'Kâğıt harita hafiftir ve katlanır. Taş ağırdır, kum saati ise katlanmaz.'],
    ['bosluk', '“Fe neriyak tık.”\nBu cümlede boşluklar yanlış yerde. Doğrusu hangisidir?', ['Feneri yaktık.', 'Fener iyaktık.', 'Fene riyaktık.'], 'Cümlede iki sözcük var: Feneri, yaktık.'],
    ['isaret', 'Roket uçtu.\nBu cümle nasıl yazılırsa soru olur?', ['Roket ne zaman uçtu?', 'Roket bugün uçtu.', 'Yaşasın, roket uçtu!'], '“Ne zaman” soru sorar. Soru cümlesinin sonuna soru işareti koyarız.'],
    ['harf', 'Bu aletin adı pusuladır.\nEksik harfler sırayla hangileridir?', ['u ve u', 'o ve u', 'u ve ü'], 'Harfleri sırayla söyleyelim: p, u, s, u, l, a.', { kind: 'word', img: 'compass', word: 'pusula', hide: [1, 3] }],
    ['bilmece', 'Kanadım var ama çırpmam. Karnımda yolcu taşırım.\nBen neyim?', [{ label: 'uçak', img: 'airplane' }, { label: 'kuş', img: 'bird' }, { label: 'otobüs', img: 'bus' }], 'Kuş kanadını çırpar. Otobüsün kanadı yoktur. İki ipucuna da uçak uyar.'],
    ['cumle', '… eski bir harita buldu.\nCümlenin başına hangisi gelmelidir?', ['Kaptan', 'Denize', 'Sandıkta mı'], 'Haritayı kimin bulduğunu söylemeliyiz: Kaptan eski bir harita buldu.'],
    ['soz', 'Arkadaşın konuşurken hapşırman geldi.\nNe yaparsın?', ['Ağzımı kapatır, özür dilerim.', 'Arkadaşıma doğru hapşırırım.', 'Arkadaşımı susturup giderim.'], 'Hapşırırken ağzımızı kapatırız. Söz kesildiği için özür dileriz.'],
  ],
]
