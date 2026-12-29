/**
 * 4. SINIF TÜRKÇE YOLU — MEB 4. sınıf Türkçe çalışma kitabının (4 fasikül: 1-2, 3-4, 5-6, 7-8. temalar)
 * konu başlıklarına göre 6 "ada": sözcükte anlam (eş/zıt/eş sesli), gerçek–mecaz–terim anlam,
 * deyim ve atasözleri, cümlede anlam (neden–sonuç, karşılaştırma, benzetme, gerçek–hayal),
 * yazım ve noktalama, metin türleri ve okuduğunu anlama. Her adada 5 etkinlik + 2 oyun.
 * Kaynak: docs/meb-kitaplar/analiz/turkce-4.md. Okuma metinleri ve sorular özgündür; kitap metni kopyalanmadı.
 * Seslendirme (dinle) ve model kullanılmaz; metinler ekranda okunur.
 */
import type { Gen } from './helpers'
import type { SortQ } from '../../games/quiz/types'
import { ch, fresh, img, karma, mem, mkChoice, mt, ord, pop, rot, srt, tf, type Act, type Alan, type O, type P, type Q, type TF } from './yolKit'
export type { Act, Alan } from './yolKit'

/** Okuma parçası + soruları (parça sorunun üstünde gösterilir) */
interface Metin {
  t: string
  text: string
  img: string
  qs: Q[]
}
const oku = (...ms: Metin[]): Gen => (rng, _g, l, h) => {
  const all = ms.flatMap((m) => m.qs.map((q) => ({ m, q })))
  const it = fresh(rng, all, h, (x) => x.q.q)
  return { ...mkChoice(rng, it.q, l), passage: { title: it.m.t, text: it.m.text, img: it.m.img } }
}

const T = 6 // tur sayısı
const OYUN = 8

/* ================================================================================================
 * ADA 1 · SÖZCÜKLERİN DÜNYASI (eş anlam, zıt anlam, eş sesli)
 * ================================================================================================ */
const PAZAR: Metin = {
  t: 'Pazar Sabahı',
  img: 'basket',
  text: 'Pazar sabahı dedemle semt pazarına gittik. Dedem tezgâhların arasında acele etmeden dolaştı. Önce ucuz ama taze domatesleri seçti, sonra yaşlı bir satıcıdan köy yumurtası aldı. Satıcı, hediye olarak filemize bir demet maydanoz koydu. Eve dönerken yüzüm gülüyordu; çünkü pazarın kalabalık olduğu kadar neşeli de olduğunu fark etmiştim.',
  qs: [
    { q: 'Metindeki “hediye” sözcüğünün eş anlamlısı hangisidir?', a: 'armağan', w: ['ödünç', 'alışveriş', 'borç'], ex: 'hediye – armağan eş anlamlıdır.' },
    { q: 'Metindeki “taze” sözcüğünün zıt anlamlısı hangisidir?', a: 'bayat', w: ['yeni', 'körpe', 'ucuz'], ex: 'taze – bayat zıt anlamlıdır.' },
    { q: 'Anlatıcı eve dönerken neden mutluydu?', a: 'Pazarı neşeli bulduğu için', w: ['Yeni bir oyuncak aldığı için', 'Pazar boş olduğu için', 'Dedesi acele ettiği için'], ex: 'Pazarın neşeli olduğunu fark etmişti.' },
  ],
}
const HAVUZ: Metin = {
  t: 'Havuzda İlk Gün',
  img: 'wave',
  text: 'Deniz, yaz tatilinde yüzmeyi öğrenmeye karar verdi. İlk gün suya girince yüzü korkudan bembeyaz oldu. Öğretmeni, “Her gün yüz kulaç atarsan korkun geçer.” dedi. Deniz pes etmedi, her sabah erkenden havuza geldi. Tatilin sonunda yarışmada birinci olunca çok sevindi.',
  qs: [
    { q: 'Metinde “yüz” sözcüğü kaç farklı anlamda kullanılmıştır?', a: 'Üç', w: ['Bir', 'İki', 'Dört'], ex: 'Yüzmek (suda ilerlemek), yüz (surat) ve yüz (100 sayısı): üç farklı anlam.' },
    { q: 'Metindeki “erkenden” sözcüğünün zıt anlamlısı hangisidir?', a: 'geç', w: ['sabah', 'hemen', 'çabuk'], ex: 'erken – geç zıt anlamlıdır.' },
    { q: 'Deniz korkusunu nasıl yendi?', a: 'Her gün düzenli çalışarak', w: ['Havuza hiç gelmeyerek', 'Yarışmayı izleyerek', 'Öğretmenini değiştirerek'], ex: 'Pes etmedi, her sabah havuza geldi.' },
  ],
}
const ES1_P: P[] = [
  ['konuk', 'misafir'],
  ['yanıt', 'cevap'],
  ['ırmak', 'nehir'],
  ['koşul', 'şart'],
  ['özlem', 'hasret'],
  ['ayrıntı', 'detay'],
  ['bellek', 'hafıza'],
  ['kılavuz', 'rehber'],
]
const ZIT1_Q: Q[] = [
  { q: '“cömert” sözcüğünün zıt anlamlısı hangisidir?', a: 'cimri', w: ['eli açık', 'zengin', 'yardımsever'], ex: 'cömert – cimri zıt anlamlıdır.' },
  { q: '“seyrek” sözcüğünün zıt anlamlısı hangisidir?', a: 'sık', w: ['az', 'ince', 'aralıklı'], ex: 'seyrek – sık zıt anlamlıdır.' },
  { q: '“derin” sözcüğünün zıt anlamlısı hangisidir?', a: 'sığ', w: ['dip', 'geniş', 'uzun'], ex: 'derin – sığ zıt anlamlıdır.' },
  { q: '“usta” sözcüğünün zıt anlamlısı hangisidir?', a: 'acemi', w: ['becerikli', 'çırak', 'işçi'], ex: 'usta – acemi zıt anlamlıdır.' },
  { q: '“ödül” sözcüğünün zıt anlamlısı hangisidir?', a: 'ceza', w: ['armağan', 'başarı', 'madalya'], ex: 'ödül – ceza zıt anlamlıdır.' },
  { q: '“yokuş” sözcüğünün zıt anlamlısı hangisidir?', a: 'iniş', w: ['tepe', 'yol', 'bayır'], ex: 'yokuş – iniş zıt anlamlıdır.' },
  { q: 'Hangi sözcük çifti zıt anlamlıdır?', a: 'kabul – ret', w: ['çaba – gayret', 'model – örnek', 'duyu – his'], ex: 'Kabul etmek ile reddetmek birbirinin karşıtıdır.' },
  { q: 'Hangi cümlede zıt anlamlı sözcükler bir arada kullanılmıştır?', a: 'Alçak duvarın ardında yüksek bir ev vardı.', w: ['Kırmızı ve al güller açmıştı.', 'Öğrenciler sınıfa sessizce girdi.', 'Annem bana sıcak bir çorba verdi.'], ex: 'alçak – yüksek zıt anlamlıdır.' },
]
const SESTES1_TF: TF[] = [
  ['“Yaz” sözcüğü hem bir mevsimi hem de yazma işini anlatabilir.', true, 'Yaz geldi. / Adını deftere yaz.'],
  ['“Çay” hem bir içecek hem de küçük akarsu anlamına gelir.', true, 'Çay içtik. / Çayın kıyısında yürüdük.'],
  ['Eş sesli sözcüklerin yazılışı aynı, anlamları farklıdır.', true, 'Yazılışı ve okunuşu aynı, anlamı farklı sözcüklere eş sesli (sesteş) denir.'],
  ['“Siyah” ile “kara” eş sesli sözcüklerdir.', false, 'Siyah ile kara eş anlamlıdır; yazılışları farklıdır.'],
  ['“Dolu” hem bir yağış türü hem de “boş olmayan” anlamına gelir.', true, 'Dolu yağdı. / Bardak dolu.'],
  ['“Ocak” sözcüğü yalnızca bir ayın adıdır.', false, 'Ocak hem yılın ilk ayı hem de yemek pişirilen yerdir.'],
  ['“Bağ” hem üzüm bahçesi hem de düğüm, ip anlamı taşır.', true, 'Bağda üzüm topladık. / Ayakkabı bağını çözdü.'],
  ['“Güzel” ile “çirkin” eş sesli sözcüklerdir.', false, 'Güzel ile çirkin zıt anlamlıdır.'],
]
const CIFT1_BINS: SortQ['bins'] = [
  { id: 'es', label: 'Eş anlamlı çift', img: 'handshake', color: '#22c55e' },
  { id: 'zit', label: 'Zıt anlamlı çift', img: 'balance', color: '#f97316' },
]
const CIFT1_ITEMS: SortQ['items'] = [
  { label: 'sene – yıl', bin: 'es' },
  { label: 'okul – mektep', bin: 'es' },
  { label: 'kalp – yürek', bin: 'es' },
  { label: 'ad – isim', bin: 'es' },
  { label: 'vatandaş – yurttaş', bin: 'es' },
  { label: 'ince – kalın', bin: 'zit' },
  { label: 'dost – düşman', bin: 'zit' },
  { label: 'yaş – kuru', bin: 'zit' },
  { label: 'parlak – mat', bin: 'zit' },
  { label: 'ilkel – çağdaş', bin: 'zit' },
]

/* ================================================================================================
 * ADA 2 · GERÇEK, MECAZ VE TERİM ANLAM
 * ================================================================================================ */
const KOMSU: Metin = {
  t: 'Yeni Mahalle',
  img: 'house',
  text: 'Yeni mahallemize taşındığımız gün hava çok soğuktu. Kapıdaki görevli bizi soğuk bir tavırla karşılayınca annemin içi burkuldu. Ertesi gün üst kat komşumuz sıcak bir çorbayla kapımızı çaldı. Onun tatlı dili hepimizin yüzünü güldürdü. Annem, “İnsanın yüreği sıcak olunca kış bile bahar gibi geliyor.” dedi.',
  qs: [
    { q: '“Soğuk” sözcüğü hangisinde mecaz anlamda kullanılmıştır?', a: 'soğuk bir tavır', w: ['soğuk hava', 'soğuk su', 'soğuk rüzgâr'], ex: 'Soğuk tavır: içten olmayan, ilgisiz davranış. Bu mecaz anlamdır.' },
    { q: 'Metindeki “tatlı dil” sözüyle ne anlatılmak istenmiştir?', a: 'Güzel ve nazik konuşma', w: ['Şekerli bir yiyecek', 'Yabancı bir dil', 'Yüksek sesle konuşma'], ex: '“Tatlı” burada mecaz anlamda: hoşa giden, nazik.' },
    { q: 'Yeni Mahalle metninin ana fikri hangisidir?', a: 'İçten davranış insanı mutlu eder', w: ['Kışın çorba içilmelidir', 'Taşınmak çok yorucudur', 'Üst kat komşular gürültücüdür'], ex: 'Komşunun sıcak davranışı aileyi mutlu etti.' },
  ],
}
const HARITA: Metin = {
  t: 'Küçük Gezgin',
  img: 'map',
  text: 'Elif, okuldaki gezi kulübünde haritaya bakmayı öğrendi. Öğretmeni, haritanın köşesindeki ölçeği ve yön okunu gösterdi. “Dağların doruğu kahverengi, ovalar yeşil gösterilir.” dedi. Elif parmağıyla bir ırmağı kaynağından denize kadar izledi. O akşam defterine “Harita, kâğıda sığdırılmış bir yolculuktur.” diye yazdı.',
  qs: [
    { q: 'Metindeki hangi sözcük bir coğrafya terimidir?', a: 'ölçek', w: ['akşam', 'defter', 'parmak'], ex: 'Ölçek, haritalarda kullanılan bir coğrafya terimidir.' },
    { q: 'Elif defterine yazdığı cümlede haritayı neye benzetmiştir?', a: 'Bir yolculuğa', w: ['Bir deftere', 'Bir dağa', 'Bir ırmağa'], ex: '“Harita, kâğıda sığdırılmış bir yolculuktur.”' },
    { q: 'Metne göre haritada ovalar hangi renkle gösterilir?', a: 'Yeşil', w: ['Kahverengi', 'Mavi', 'Sarı'], ex: 'Öğretmen “ovalar yeşil gösterilir” dedi.' },
  ],
}
const GM2_BINS: SortQ['bins'] = [
  { id: 'gercek', label: 'Gerçek anlam', img: 'eye', color: '#3b82f6' },
  { id: 'mecaz', label: 'Mecaz anlam', img: 'sparkles', color: '#a855f7' },
]
const GM2_ITEMS: SortQ['items'] = [
  { label: 'Keskin makas kâğıdı kesti.', bin: 'gercek' },
  { label: 'Ağır çantayı taşıdı.', bin: 'gercek' },
  { label: 'Sıcak çay içtik.', bin: 'gercek' },
  { label: 'Boş bardağı doldurdu.', bin: 'gercek' },
  { label: 'Acı biber yedi.', bin: 'gercek' },
  { label: 'Keskin bir zekâsı var.', bin: 'mecaz' },
  { label: 'Ağır sözler söyledi.', bin: 'mecaz' },
  { label: 'Sıcak bir gülümsemesi var.', bin: 'mecaz' },
  { label: 'Boş sözlere kanma.', bin: 'mecaz' },
  { label: 'Acı bir haber aldık.', bin: 'mecaz' },
]
const TERIM2_Q: Q[] = [
  { q: 'Hangi sözcük bir matematik terimidir?', a: 'açı', w: ['kapı', 'yol', 'gölge'], ex: 'Açı, matematiğe özgü bir terimdir.' },
  { q: 'Hangi sözcük bir müzik terimidir?', a: 'nota', w: ['sıra', 'pencere', 'bahçe'], ex: 'Nota, müziğe özgü bir terimdir.' },
  { q: '“Perde” sözcüğü hangi cümlede tiyatro terimi olarak kullanılmıştır?', a: 'Oyunun ikinci perdesi başladı.', w: ['Annem perdeleri yıkadı.', 'Perdeyi çekip güneşi kesti.', 'Yeni perde çok renkli.'], ex: 'Tiyatroda perde, oyunun bölümlerinden her biridir.' },
  { q: 'Hangi sözcük bir fen bilimleri terimidir?', a: 'buharlaşma', w: ['yürüyüş', 'sevinç', 'komşu'], ex: 'Buharlaşma, fen bilimlerine özgü bir terimdir.' },
  { q: '“Köşe” sözcüğü hangi cümlede spor terimi olarak kullanılmıştır?', a: 'Hakem köşe vuruşu verdi.', w: ['Odanın köşesinde oturdu.', 'Sokağın köşesinde bekledi.', 'Kâğıdın köşesi kıvrılmış.'], ex: 'Köşe vuruşu bir futbol terimidir.' },
  { q: 'Terim anlam nedir?', a: 'Bir bilim ya da sanat dalına özgü anlam', w: ['Sözcüğün akla gelen ilk anlamı', 'Sözcüğün zıt anlamı', 'Sözcüğün benzetmeli anlamı'], ex: 'Terimler bilim, sanat, spor ve meslek dallarına özgü sözcüklerdir.' },
  { q: 'Hangi sözcük bir coğrafya terimidir?', a: 'yarımada', w: ['tatil', 'bavul', 'yolcu'], ex: 'Yarımada, üç yanı denizle çevrili kara parçasıdır.' },
  { q: '“Üçgen, kenar, çevre” sözcükleri hangi alanın terimleridir?', a: 'Matematik', w: ['Müzik', 'Spor', 'Tiyatro'], ex: 'Bu sözcükler matematik terimleridir.' },
]
const TERIM2_P: P[] = [
  ['nota', 'Müzik'],
  ['kesir', 'Matematik'],
  ['yarımada', 'Coğrafya'],
  ['sahne', 'Tiyatro'],
  ['ofsayt', 'Futbol'],
  ['mıknatıs', 'Fen bilimleri'],
  ['palet', 'Resim'],
]
const GM2_TF: TF[] = [
  ['“Kırık bardağı çöpe attı.” cümlesinde “kırık” gerçek anlamdadır.', true, 'Bardak gerçekten kırılmıştır.'],
  ['“Sözlerin kalbimi kırdı.” cümlesinde “kırmak” mecaz anlamdadır.', true, 'Kalp kırmak: üzmek, incitmek.'],
  ['“Çocuk ince bir kazak giymişti.” cümlesinde “ince” mecaz anlamdadır.', false, 'Kazak gerçekten incedir; gerçek anlam.'],
  ['“Bana çok ince bir davranışta bulundu.” cümlesinde “ince” mecaz anlamdadır.', true, 'İnce davranış: nazik, düşünceli davranış.'],
  ['Mecaz anlam, sözcüğün akla ilk gelen anlamıdır.', false, 'Akla ilk gelen anlam gerçek anlamdır.'],
  ['“Bu çocuğun parlak bir geleceği var.” cümlesinde “parlak” gerçek anlamdadır.', false, 'Parlak gelecek: başarılı gelecek. Mecaz anlamdır.'],
  ['“Derin kuyudan su çektiler.” cümlesinde “derin” gerçek anlamdadır.', true, 'Kuyu gerçekten derindir.'],
  ['“Derin düşüncelere daldı.” cümlesinde “derin” mecaz anlamdadır.', true, 'Düşüncenin derinliği ölçülemez; mecaz anlamdır.'],
]

/* ================================================================================================
 * ADA 3 · DEYİMLER VE ATASÖZLERİ
 * ================================================================================================ */
const KUMBARA: Metin = {
  t: 'Mert’in Kumbarası',
  img: 'coin',
  text: 'Mert, bisiklet almak için harçlığının bir bölümünü her hafta kumbarasına attı. Arkadaşı Kaan ise parasını aldığı gün harcayıp bitiriyordu. Aylar sonra Mert kumbarasını açtığında gözlerine inanamadı; biriken para bisiklete yetiyordu. Kaan, “Ben de bugünden başlıyorum.” dedi. Mert’in ninesi gülerek “Damlaya damlaya göl olur.” diye ekledi.',
  qs: [
    { q: 'Metindeki “gözlerine inanamamak” deyimi ne anlatır?', a: 'Çok şaşırmak', w: ['Gözü ağrımak', 'Çok korkmak', 'Uykusu gelmek'], ex: 'Gözlerine inanamamak: gördüğü şeye çok şaşmak.' },
    { q: 'Ninenin söylediği atasözü neyi öğütler?', a: 'Azar azar biriktirmeyi', w: ['Göl kenarında oynamayı', 'Parayı hemen harcamayı', 'Yağmurda dışarı çıkmamayı'], ex: 'Küçük birikimler zamanla büyük bir varlık oluşturur.' },
    { q: 'Kaan sonunda nasıl bir karar verdi?', a: 'Para biriktirmeye başlamak', w: ['Mert’ten borç istemek', 'Bisikletini satmak', 'Kumbarasını kırmak'], ex: '“Ben de bugünden başlıyorum.” dedi.' },
  ],
}
const SAHNE: Metin = {
  t: 'Sahne Heyecanı',
  img: 'theater',
  text: 'Yıl sonu gösterisinde şiir okuyacak olan Zehra’nın etekleri tutuştu. Sahneye çıkmadan önce dizleri titriyordu. Öğretmeni omzuna dokunup “Sen bu şiiri su gibi biliyorsun.” dedi. Zehra derin bir nefes aldı ve şiirini hiç takılmadan okudu. Alkışlar yükselince içi içine sığmadı.',
  qs: [
    { q: 'Metindeki “etekleri tutuşmak” deyimi ne anlatır?', a: 'Çok telaşlanmak', w: ['Elbisesi yanmak', 'Çok sevinmek', 'Çok üşümek'], ex: 'Etekleri tutuşmak: çok telaşlanmak.' },
    { q: '“Su gibi bilmek” deyiminin anlamı hangisidir?', a: 'Çok iyi bilmek', w: ['Hiç bilmemek', 'Yarım yamalak bilmek', 'Suyu çok sevmek'], ex: 'Su gibi bilmek: eksiksiz, çok iyi bilmek.' },
    { q: 'Alkışlar yükselince Zehra ne hissetti?', a: 'Büyük bir sevinç', w: ['Derin bir üzüntü', 'Büyük bir öfke', 'Yoğun bir korku'], ex: 'İçi içine sığmamak: çok sevinip coşmak.' },
  ],
}
const DEYIM3_P: P[] = [
  ['kulak kesilmek', 'dikkatle dinlemek'],
  ['göz atmak', 'kısaca bakmak'],
  ['burnundan solumak', 'çok öfkelenmek'],
  ['ağzı kulaklarına varmak', 'çok sevinmek'],
  ['el ele vermek', 'iş birliği yapmak'],
  ['dil dökmek', 'tatlı sözlerle kandırmak'],
  ['gözden kaçmak', 'fark edilmemek'],
  ['kolları sıvamak', 'işe girişmek'],
]
const ATA3_Q: Q[] = [
  { q: '“Ağaç yaşken eğilir.” atasözü ne anlatır?', a: 'Eğitim küçük yaşta verilmelidir', w: ['Ağaçlar bol sulanmalıdır', 'Yaşlı ağaçlar kesilmelidir', 'Fidanlar rüzgârda kırılır'], ex: 'İnsan küçük yaşta daha kolay eğitilir.' },
  { q: '“Bir elin nesi var, iki elin sesi var.” atasözü ne anlatır?', a: 'İş birliği başarıyı getirir', w: ['El çırpmak eğlencelidir', 'Tek başına çalışmak iyidir', 'Gürültü yapmak yanlıştır'], ex: 'Birlikte çalışınca işler daha kolay başarılır.' },
  { q: '“Bugünün işini yarına bırakma.” atasözü neyi öğütler?', a: 'İşleri zamanında yapmayı', w: ['Her gün tatil yapmayı', 'Yarın erken kalkmayı', 'İşleri başkasına vermeyi'], ex: 'Ertelenen iş birikir; işimizi zamanında yapmalıyız.' },
  { q: '“Ak akçe kara gün içindir.” atasözü neyi öğütler?', a: 'Zor günler için para biriktirmeyi', w: ['Paraları beyaza boyamayı', 'Her şeyi hemen harcamayı', 'Geceleri para saymayı'], ex: 'Biriktirilen para sıkıntılı günlerde işe yarar.' },
  { q: '“Dost acı söyler.” atasözü ne anlatır?', a: 'Gerçek dost doğruyu söyler', w: ['Dostlar hep kavga eder', 'Acı yemekler sağlıklıdır', 'Dostlar hiç konuşmaz'], ex: 'Gerçek dost, hoşumuza gitmese de doğruyu söyler.' },
  { q: '“Üzüm üzüme baka baka kararır.” atasözü ne anlatır?', a: 'Arkadaşlar birbirini etkiler', w: ['Üzümler güneşte olgunlaşır', 'Meyveler çabuk bozulur', 'Bağlar güzün bozulur'], ex: 'İnsan, arkadaşlık ettiği kişilerden etkilenir.' },
  { q: 'Hangisi çalışkanlıkla ilgili bir atasözüdür?', a: 'İşleyen demir ışıldar.', w: ['Dost acı söyler.', 'Söz gümüşse sükût altındır.', 'Komşu komşunun külüne muhtaçtır.'], ex: 'Çalışan kişi kendini geliştirir, değeri artar.' },
  { q: '“Sakla samanı, gelir zamanı.” atasözü hangi konuyla ilgilidir?', a: 'Tutumluluk', w: ['Cesaret', 'Dostluk', 'Sabır'], ex: 'Bugün gereksiz görünen şey ileride işe yarayabilir.' },
]
const DA3_BINS: SortQ['bins'] = [
  { id: 'deyim', label: 'Deyim', img: 'puzzle', color: '#0ea5e9' },
  { id: 'ata', label: 'Atasözü', img: 'scroll', color: '#eab308' },
]
const DA3_ITEMS: SortQ['items'] = [
  { label: 'göz boyamak', bin: 'deyim' },
  { label: 'kulak asmamak', bin: 'deyim' },
  { label: 'ayak diremek', bin: 'deyim' },
  { label: 'yüreği ağzına gelmek', bin: 'deyim' },
  { label: 'burun kıvırmak', bin: 'deyim' },
  { label: 'Emek olmadan yemek olmaz.', bin: 'ata' },
  { label: 'Tatlı dil yılanı deliğinden çıkarır.', bin: 'ata' },
  { label: 'Akıl yaşta değil baştadır.', bin: 'ata' },
  { label: 'Yalnız taş duvar olmaz.', bin: 'ata' },
  { label: 'Her işin başı sağlık.', bin: 'ata' },
]
const DA3_TF: TF[] = [
  ['Atasözleri genellikle öğüt veren kalıplaşmış sözlerdir.', true, 'Atasözleri uzun deneyimlere dayanır ve öğüt verir.'],
  ['Deyimler çoğunlukla gerçek anlamlarıyla kullanılır.', false, 'Deyimler çoğunlukla mecaz anlam taşır.'],
  ['“Göz kulak olmak”, korumak ve gözetmek demektir.', true, 'Kardeşine göz kulak oldu: onu korudu.'],
  ['“Pabucu dama atılmak”, ayakkabısını kaybetmek demektir.', false, 'Pabucu dama atılmak: gözden düşmek, değerini yitirmek.'],
  ['Atasözlerini ilk kimin söylediği bilinir.', false, 'Atasözlerinin söyleyeni belli değildir; halkın ortak malıdır.'],
  ['“Dört gözle beklemek”, bir şeyi çok isteyerek beklemektir.', true, 'Tatili dört gözle bekliyorum.'],
  ['“Sabreden derviş muradına ermiş.” atasözü sabırlı olmayı öğütler.', true, 'Sabırlı olan kişi isteğine kavuşur.'],
  ['Deyimlerdeki sözcükler istenildiği gibi değiştirilebilir.', false, 'Deyimler kalıplaşmıştır; sözcükleri değiştirilemez.'],
]

/* ================================================================================================
 * ADA 4 · CÜMLEDE ANLAM (neden–sonuç, karşılaştırma, benzetme, gerçek–hayal)
 * ================================================================================================ */
const SERVIS: Metin = {
  t: 'Geciken Servis',
  img: 'bus',
  text: 'Sabah yoğun kar yağdığı için okul servisi yarım saat gecikti. Durakta bekleyen çocukların elleri buz gibi olmuştu. Şoför Hasan amca, yollar kaygan olduğundan çok yavaş ilerlediğini söyledi. Okula vardıklarında ilk ders bitmek üzereydi. Öğretmen, “Geç kaldınız ama sağ salim geldiniz; önemli olan bu.” dedi.',
  qs: [
    { q: 'Okul servisi neden gecikti?', a: 'Yoğun kar yağdığı için', w: ['Şoför uyuyakaldığı için', 'Servis bozulduğu için', 'Çocuklar geç kaldığı için'], ex: 'Neden: yoğun kar. Sonuç: servisin gecikmesi.' },
    { q: '“Çocukların elleri buz gibi olmuştu.” cümlesinde ne yapılmıştır?', a: 'Benzetme', w: ['Karşılaştırma', 'Tanımlama', 'Sıralama'], ex: 'Eller “gibi” sözüyle buza benzetilmiştir.' },
    { q: 'Öğretmene göre önemli olan nedir?', a: 'Güvenle okula ulaşmak', w: ['İlk dersi kaçırmamak', 'Servisin hızlı gitmesi', 'Karda oyun oynamak'], ex: '“Sağ salim geldiniz; önemli olan bu.” dedi.' },
  ],
}
const FIDAN: Metin = {
  t: 'İki Fidan',
  img: 'evergreen',
  text: 'Okul bahçesine aynı gün bir çam, bir de kavak fidanı diktik. Kavak, çamdan çok daha hızlı büyüdü; iki yılda boyumuzu geçti. Çam ise yavaş uzadı ama kışın bile yeşil kaldı. Sonbaharda kavağın yaprakları altın gibi sarardı ve döküldü. Biz de her ağacın güzelliğinin başka olduğunu anladık.',
  qs: [
    { q: 'Metne göre hangi ağaç daha hızlı büyüdü?', a: 'Kavak', w: ['Çam', 'Çınar', 'Söğüt'], ex: '“Kavak, çamdan çok daha hızlı büyüdü.”' },
    { q: '“Kavak, çamdan çok daha hızlı büyüdü.” cümlesinde ne vardır?', a: 'Karşılaştırma', w: ['Benzetme', 'Soru', 'Tanım'], ex: 'İki ağaç büyüme hızı bakımından karşılaştırılmıştır.' },
    { q: 'Metinden hangisi çıkarılabilir?', a: 'Çam kışın yapraklarını dökmez', w: ['Kavak kışın yeşil kalır', 'Çam iki yılda boyumuzu geçti', 'Fidanlar ayrı günlerde dikildi'], ex: 'Çam “kışın bile yeşil kaldı”.' },
  ],
}
const CUMLE4_Q: Q[] = [
  { q: 'Hangi cümlede neden-sonuç ilişkisi vardır?', a: 'Çok yorulduğu için erkenden uyudu.', w: ['Akşam erkenden uyudu.', 'Yarın sabah erken kalkacak.', 'Uyumadan önce kitap okur.'], ex: 'Neden: yorulması. Sonuç: erken uyuması.' },
  { q: '“Yağmur yağınca maç ertelendi.” cümlesinde sonuç hangisidir?', a: 'Maçın ertelenmesi', w: ['Yağmurun yağması', 'Maçın oynanması', 'Havanın açması'], ex: 'Yağmur neden, maçın ertelenmesi sonuçtur.' },
  { q: 'Hangi cümlede karşılaştırma yapılmıştır?', a: 'Bu kitap ötekinden daha kalın.', w: ['Bu kitap çok kalın.', 'Kitabı dün bitirdim.', 'Kalın kitapları severim.'], ex: 'İki kitap kalınlık yönünden karşılaştırılmıştır.' },
  { q: 'Hangi cümlede benzetme vardır?', a: 'Bebeğin yanakları elma gibiydi.', w: ['Bebek elmayı çok sevdi.', 'Elmalar sepette duruyor.', 'Bebeğin yanakları kızardı.'], ex: 'Yanaklar “gibi” sözüyle elmaya benzetilmiştir.' },
  { q: '“Ödevini bitirdiğinden parka gitti.” cümlesinde neden hangisidir?', a: 'Ödevini bitirmesi', w: ['Parka gitmesi', 'Parkın yakın olması', 'Ödevin zor olması'], ex: 'Ödevini bitirdiği için parka gidebildi.' },
  { q: 'Hangi sözcük cümleye karşılaştırma anlamı katar?', a: 'daha', w: ['çünkü', 've', 'için'], ex: '“Daha” sözcüğü iki şeyi karşılaştırırken kullanılır.' },
  { q: '“Pamuk gibi bulutlar gökyüzünü kapladı.” cümlesinde bulutlar neye benzetilmiştir?', a: 'Pamuğa', w: ['Gökyüzüne', 'Yağmura', 'Kara'], ex: 'Bulutlar yumuşaklığı ve beyazlığıyla pamuğa benzetilmiştir.' },
  { q: 'Hangi cümlede neden-sonuç ilişkisi yoktur?', a: 'Sabah kahvaltıda peynir yedim.', w: ['Üşüdüğü için hırkasını giydi.', 'Çok çalıştığından sınavı geçti.', 'Kar yağınca yollar kapandı.'], ex: 'Bu cümlede yalnızca bir iş anlatılır; neden bildirilmez.' },
]
const NEDEN4_P: P[] = [
  ['Çok kar yağdı,', 'okullar tatil edildi.'],
  ['Çiçekleri sulamadı,', 'çiçekler soldu.'],
  ['Düzenli çalıştı,', 'sınavdan yüksek not aldı.'],
  ['Şemsiyesini unuttu,', 'yağmurda ıslandı.'],
  ['Gece geç yattı,', 'sabah zor uyandı.'],
  ['Dişlerini fırçalamadı,', 'dişi çürüdü.'],
  ['Elektrikler kesildi,', 'mum yaktık.'],
]
const HAYAL4_BINS: SortQ['bins'] = [
  { id: 'gercek', label: 'Gerçek olabilir', img: 'earth', color: '#22c55e' },
  { id: 'hayal', label: 'Hayal ürünü', img: 'rainbow', color: '#ec4899' },
]
const HAYAL4_ITEMS: SortQ['items'] = [
  { label: 'Arılar bal yapar.', bin: 'gercek' },
  { label: 'Uçak havalimanına indi.', bin: 'gercek' },
  { label: 'Kışın dağlara kar yağdı.', bin: 'gercek' },
  { label: 'Balıklar suda yaşar.', bin: 'gercek' },
  { label: 'Kedi sütünü içti.', bin: 'gercek' },
  { label: 'Bulutlar şarkı söyledi.', bin: 'hayal' },
  { label: 'Kedi ödevimi yazdı.', bin: 'hayal' },
  { label: 'Ağaç koşarak kaçtı.', bin: 'hayal' },
  { label: 'Ay pencereden girip oturdu.', bin: 'hayal' },
  { label: 'Halı gökyüzünde uçtu.', bin: 'hayal' },
]
const CUMLE4_TF: TF[] = [
  ['“Çünkü” sözcüğü cümleye neden anlamı katar.', true, 'Gelemedim çünkü hastaydım.'],
  ['“Aslan gibi güçlü bir çocuktu.” cümlesinde benzetme vardır.', true, 'Çocuk gücü bakımından aslana benzetilmiştir.'],
  ['“Ali, Can’dan daha uzun.” cümlesinde karşılaştırma yoktur.', false, 'İki kişi boy bakımından karşılaştırılmıştır.'],
  ['“Rüzgâr kulağıma masal fısıldadı.” gerçekte olabilecek bir olaydır.', false, 'Rüzgâr konuşamaz; bu hayal ürünü bir ifadedir.'],
  ['“Hasta olduğu için okula gelemedi.” cümlesinde sonuç, okula gelememesidir.', true, 'Neden: hasta olması. Sonuç: okula gelememesi.'],
  ['Benzetmelerde çoğu zaman “gibi” sözcüğü kullanılır.', true, 'Pamuk gibi, kar gibi, aslan gibi…'],
  ['“Sınıfın en çalışkanı Defne’dir.” cümlesinde karşılaştırma vardır.', true, '“En” sözcüğü üstünlük bildirir; Defne ötekilerle karşılaştırılmıştır.'],
  ['“Kar yağdı.” cümlesi neden-sonuç ilişkisi bildirir.', false, 'Tek bir olay anlatılır; neden ve sonuç yoktur.'],
]

/* ================================================================================================
 * ADA 5 · YAZIM VE NOKTALAMA
 * ================================================================================================ */
const MUZE: Metin = {
  t: 'Müze Gezisi',
  img: 'classical',
  text: 'Cumartesi günü sınıfça Ankara’daki bir müzeye gittik. Rehberimiz, “Burada binlerce yıllık eserler var.” dedi. Vitrinlerde üç tür eser gördük: çömlekler, takılar ve tabletler. Arkadaşım Yusuf heyecanla “Şu kolyeye bakın!” diye bağırdı. Dönüş yolunda hepimiz gördüklerimizi anlatıp durduk.',
  qs: [
    { q: 'Metinde rehberin sözü hangi noktalama işaretiyle gösterilmiştir?', a: 'Tırnak işareti', w: ['Yay ayraç', 'Kısa çizgi', 'Eğik çizgi'], ex: 'Başkasından aktarılan söz tırnak içine alınır.' },
    { q: '“Üç tür eser gördük” sözünden sonra neden iki nokta konmuştur?', a: 'Örnekler sıralanacağı için', w: ['Cümle bittiği için', 'Soru sorulduğu için', 'Söz yarım kaldığı için'], ex: 'İki nokta, örnek ve açıklamalardan önce konur.' },
    { q: '“Ankara’daki” sözcüğünde kesme işareti neden kullanılmıştır?', a: 'Özel ada gelen eki ayırmak için', w: ['Sözcüğü kısaltmak için', 'Soru bildirmek için', 'Cümleyi bitirmek için'], ex: 'Özel adlara gelen ekler kesme işaretiyle ayrılır.' },
  ],
}
const KART: Metin = {
  t: 'Kütüphane Kartı',
  img: 'books',
  text: 'Ece, 12 Mart’ta ilçe kütüphanesine üye oldu. Görevli ona kartını uzatırken “Kitapları on beş gün içinde getirmelisin.” dedi. Ece raflarda masal, şiir ve bilim kitaplarına baktı. Sonunda uzayla ilgili kalın bir kitap seçti. Eve dönerken kendi kendine “Bu kitabı bitirince neler öğreneceğim acaba?” diye düşündü.',
  qs: [
    { q: 'Ece kitapları kaç gün içinde geri getirmelidir?', a: 'On beş gün', w: ['Beş gün', 'On gün', 'Yirmi gün'], ex: 'Görevli “on beş gün içinde” dedi.' },
    { q: '“masal, şiir ve bilim” sözcüklerindeki virgülün görevi nedir?', a: 'Sıralanan sözcükleri ayırmak', w: ['Cümleyi bitirmek', 'Soru bildirmek', 'Özel adı belirtmek'], ex: 'Art arda sıralanan sözcükler virgülle ayrılır.' },
    { q: 'Ece’nin düşündüğü cümle neden soru işaretiyle bitmiştir?', a: 'Soru anlamı taşıdığı için', w: ['Sevinç bildirdiği için', 'Söz yarım kaldığı için', 'Örnek sıralandığı için'], ex: 'Soru bildiren cümlelerin sonuna soru işareti konur.' },
  ],
}
const YAZIM5_Q: Q[] = [
  { q: 'Hangi cümlede “de”nin yazımı yanlıştır?', a: 'Bende seninle geleceğim.', w: ['Kitabım evde kalmış.', 'Ali de bizimle oynadı.', 'Bahçede kediler vardı.'], ex: 'Bağlaç olan “de” ayrı yazılır: Ben de seninle geleceğim.' },
  { q: 'Hangi cümlede “ki”nin yazımı yanlıştır?', a: 'Duydumki yarın gelecekmiş.', w: ['Masadaki kalem benim.', 'Öyle yoruldum ki hemen uyudum.', 'Bahçedeki güller açmış.'], ex: 'Bağlaç olan “ki” ayrı yazılır: Duydum ki…' },
  { q: 'Hangi sözcük doğru yazılmıştır?', a: 'herkes', w: ['yanlız', 'kirbit', 'tiren'], ex: 'Doğruları: yalnız, kibrit, tren.' },
  { q: 'Hangi cümlede büyük harflerin kullanımıyla ilgili yanlışlık vardır?', a: 'Yazın izmir’e gideceğiz.', w: ['Kedimiz Pamuk çok oyuncu.', 'Atatürk Samsun’a çıktı.', 'Bayramda dedemi ziyaret ettik.'], ex: 'Şehir adları büyük harfle başlar: İzmir’e.' },
  { q: 'Hangi cümlede sayının yazımı yanlıştır?', a: 'Sınıfta yirmibeş öğrenci var.', w: ['Sepette on iki yumurta var.', 'Dedem altmış yaşında.', 'Kitap yüz elli sayfa.'], ex: 'Birden çok sözcükten oluşan sayılar ayrı yazılır: yirmi beş.' },
  { q: 'Hangi pekiştirmeli sözcük doğru yazılmıştır?', a: 'masmavi', w: ['yem yeşil', 'sap sarı', 'ter temiz'], ex: 'Pekiştirmeli sözcükler bitişik yazılır: yemyeşil, sapsarı, tertemiz.' },
  { q: 'Hangi cümlede kısaltmaya gelen ek doğru yazılmıştır?', a: 'TBMM’nin açılışını kutladık.', w: ['TDKnin sözlüğüne baktım.', 'PTTye gidip kargo verdik.', 'TRT’in haberini izledik.'], ex: 'Ek, kesmeyle ayrılır ve kısaltmanın okunuşuna uyar: TDK’nin, PTT’ye, TRT’nin.' },
  { q: 'Hangi sözcük yanlış yazılmıştır?', a: 'birşey', w: ['her şey', 'hiçbir', 'birkaç'], ex: '“Bir şey” ayrı yazılır.' },
]
const NOKTA5_P: P[] = [
  ['Nokta', 'Tamamlanmış cümleyi bitirir'],
  ['Virgül', 'Sıralanan sözcükleri ayırır'],
  ['Soru işareti', 'Soru bildiren cümleyi bitirir'],
  ['Ünlem işareti', 'Sevinç, korku, şaşkınlık bildirir'],
  ['İki nokta', 'Açıklama ve örnekten önce gelir'],
  ['Tırnak işareti', 'Aktarılan sözü içine alır'],
  ['Kesme işareti', 'Özel ada gelen eki ayırır'],
  ['Üç nokta', 'Tamamlanmamış cümleyi gösterir'],
]
const SON5_BINS: SortQ['bins'] = [
  { id: 'nokta', label: 'Nokta (.)', color: '#3b82f6' },
  { id: 'soru', label: 'Soru işareti (?)', color: '#22c55e' },
  { id: 'unlem', label: 'Ünlem (!)', color: '#ef4444' },
]
const SON5_ITEMS: SortQ['items'] = [
  { label: 'Yarın pikniğe gideceğiz', bin: 'nokta' },
  { label: 'Kitabımı çantama koydum', bin: 'nokta' },
  { label: 'Kuşlar güneye göç etti', bin: 'nokta' },
  { label: 'Annem çorba pişirdi', bin: 'nokta' },
  { label: 'Bu akşam bize gelir misin', bin: 'soru' },
  { label: 'Kalemimi kim aldı', bin: 'soru' },
  { label: 'Sınav ne zaman başlayacak', bin: 'soru' },
  { label: 'Deniz neden tuzlu', bin: 'soru' },
  { label: 'Eyvah, süt taştı', bin: 'unlem' },
  { label: 'Yaşasın, tatil başladı', bin: 'unlem' },
  { label: 'İmdat, yardım edin', bin: 'unlem' },
  { label: 'Aman, dikkat et', bin: 'unlem' },
]
const YAZIM5_TF: TF[] = [
  ['Belirli bir tarih bildiren ay ve gün adları büyük harfle başlar.', true, '29 Ekim 1923, 5 Mayıs Salı.'],
  ['Bağlaç olan “de” her zaman ayrı yazılır.', true, 'Sen de gel. Kitap da aldım.'],
  ['Pekiştirmeli sözcükler ayrı yazılır.', false, 'Bitişik yazılır: bembeyaz, kıpkırmızı.'],
  ['Birden çok sözcükten oluşan sayılar ayrı yazılır.', true, 'on beş, yüz kırk iki.'],
  ['“Türkçe” gibi dil adları küçük harfle başlar.', false, 'Dil adları büyük harfle başlar: Türkçe, İngilizce.'],
  ['Mektuplarda hitaptan sonra virgül konur.', true, 'Sevgili Arkadaşım,'],
  ['“Her şey” bitişik yazılır.', false, 'Ayrı yazılır: her şey.'],
  ['Sıra bildiren sayılardan sonra nokta konabilir.', true, '4. sınıf, 2. kat.'],
]

/* ================================================================================================
 * ADA 6 · METİNLER VE ANLAMA (metin türleri, hikâye unsurları, 5N1K, konu, ana fikir)
 * ================================================================================================ */
const KIRPI: Metin = {
  t: 'Kirpinin Dikenleri',
  img: 'hedgehog',
  text: 'Ormandaki küçük kirpi, dikenleri yüzünden kimsenin kendisiyle oynamadığını düşünüyordu. Bir gün tilki, tavşan yavrularının yuvasına yaklaştı. Kirpi hemen yuvanın önünde top gibi kıvrıldı. Dikenlerden korkan tilki uzaklaştı. Tavşanlar kirpiye teşekkür etti; kirpi de farklı olmanın bir güç olabileceğini anladı.',
  qs: [
    { q: 'Kirpinin Dikenleri metninin türü hangisidir?', a: 'Fabl', w: ['Şiir', 'Haber yazısı', 'Mektup'], ex: 'Kahramanları hayvanlar olan ve ders veren kısa öykülere fabl denir.' },
    { q: 'Kirpinin Dikenleri metninin ana fikri hangisidir?', a: 'Farklılıklarımız bize güç katabilir', w: ['Tilkiler çok hızlı koşar', 'Tavşanlar yuvada yaşar', 'Ormanda oyun oynanmaz'], ex: 'Kirpinin dikenleri sayesinde yavrular kurtuldu.' },
    { q: 'Olay nerede geçmektedir?', a: 'Ormanda', w: ['Çiftlikte', 'Deniz kıyısında', 'Şehir parkında'], ex: 'Yer, hikâye unsurlarından biridir: orman.' },
  ],
}
const ARILAR: Metin = {
  t: 'Bal Arıları',
  img: 'bee',
  text: 'Bal arıları büyük topluluklar hâlinde kovanlarda yaşar. Her kovanda bir kraliçe arı, binlerce işçi arı ve erkek arılar bulunur. İşçi arılar çiçeklerden topladıkları bal özünü kovana taşır. Arılar çiçekten çiçeğe konarken bitkilerin tozlaşmasına da yardım eder. Bu yüzden arılar yalnızca bal için değil, doğanın dengesi için de önemlidir.',
  qs: [
    { q: 'Bal Arıları metninin konusu hangisidir?', a: 'Bal arılarının yaşamı ve önemi', w: ['Çiçeklerin renkleri', 'Balın nasıl saklandığı', 'Kovan yapımı'], ex: 'Metin arıların nasıl yaşadığını ve neden önemli olduğunu anlatır.' },
    { q: 'Bal Arıları metni hangi amaçla yazılmıştır?', a: 'Bilgi vermek', w: ['Güldürmek', 'Bir masal anlatmak', 'Davet etmek'], ex: 'Bu, bilgilendirici bir metindir.' },
    { q: 'İşçi arılar kovana ne taşır?', a: 'Bal özü', w: ['Su', 'Yaprak', 'Toprak'], ex: 'İşçi arılar çiçeklerden bal özü toplar.' },
  ],
}
const TUR6_Q: Q[] = [
  { q: '“Bir varmış, bir yokmuş” diye başlayan, olağanüstü olaylar anlatan tür hangisidir?', a: 'Masal', w: ['Haber', 'Dilekçe', 'Anı'], ex: 'Masallarda olağanüstü olaylar ve kahramanlar bulunur.' },
  { q: 'Hayvanların insan gibi konuştuğu ve sonunda ders verilen tür hangisidir?', a: 'Fabl', w: ['Şiir', 'Günlük', 'Davetiye'], ex: 'Fabllar ders vermek amacıyla yazılır.' },
  { q: 'Dizelerden oluşan ve duyguları ahenkli bir dille anlatan tür hangisidir?', a: 'Şiir', w: ['Masal', 'Fıkra', 'Haber'], ex: 'Şiirler dizelerden oluşur.' },
  { q: 'Kısa olan, güldürürken düşündüren tür hangisidir?', a: 'Fıkra', w: ['Şiir', 'Dilekçe', 'Mektup'], ex: 'Fıkralar kısa ve nüktelidir.' },
  { q: 'Hangisi hikâye unsurlarından biri değildir?', a: 'Kafiye', w: ['Yer', 'Zaman', 'Kahramanlar'], ex: 'Hikâye unsurları: olay, yer, zaman ve kahramanlar. Kafiye şiirle ilgilidir.' },
  { q: 'Yazarın okura vermek istediği mesaja ne denir?', a: 'Ana fikir', w: ['Konu', 'Başlık', 'Giriş'], ex: 'Ana fikir, metnin okura iletmek istediği düşüncedir.' },
  { q: 'Metinde üzerinde durulan olay ya da düşünceye ne denir?', a: 'Konu', w: ['Dize', 'Kahraman', 'Sonuç'], ex: '“Bu metin neyi anlatıyor?” sorusunun cevabı konudur.' },
  { q: 'Hikâyede kişilerin ve yerin tanıtıldığı ilk bölüm hangisidir?', a: 'Giriş', w: ['Gelişme', 'Sonuç', 'Ana fikir'], ex: 'Metinler giriş, gelişme ve sonuç bölümlerinden oluşur.' },
]
const SORU6_BINS: SortQ['bins'] = [
  { id: 'kim', label: 'Kim?', img: 'person', color: '#f97316' },
  { id: 'nerede', label: 'Nerede?', img: 'map', color: '#22c55e' },
  { id: 'nezaman', label: 'Ne zaman?', img: 'clock', color: '#3b82f6' },
]
const SORU6_ITEMS: SortQ['items'] = [
  { label: 'öğretmenimiz', bin: 'kim' },
  { label: 'küçük kardeşim', bin: 'kim' },
  { label: 'itfaiyeciler', bin: 'kim' },
  { label: 'Ayten teyze', bin: 'kim' },
  { label: 'okul bahçesinde', bin: 'nerede' },
  { label: 'deniz kıyısında', bin: 'nerede' },
  { label: 'mutfakta', bin: 'nerede' },
  { label: 'kütüphanede', bin: 'nerede' },
  { label: 'dün akşam', bin: 'nezaman' },
  { label: 'yaz tatilinde', bin: 'nezaman' },
  { label: 'sabah erkenden', bin: 'nezaman' },
  { label: 'geçen hafta', bin: 'nezaman' },
]
const TUR6_P: P[] = [
  ['Masal', 'Olağanüstü olaylar anlatır'],
  ['Fabl', 'Hayvanlar konuşur, ders verir'],
  ['Şiir', 'Dizelerden oluşur'],
  ['Fıkra', 'Kısa ve güldürücüdür'],
  ['Mektup', 'Hitapla başlar, imzayla biter'],
  ['Haber yazısı', 'Güncel bir olayı duyurur'],
  ['Davetiye', 'Bir etkinliğe çağırır'],
]
const METIN6_TF: TF[] = [
  ['Şiirin her satırına dize denir.', true, 'Şiirler dizelerden oluşur.'],
  ['Masallarda olağanüstü olaylar bulunmaz.', false, 'Masallarda devler, periler, konuşan varlıklar gibi olağanüstü ögeler bulunur.'],
  ['Başlık, metnin içeriği hakkında ipucu verir.', true, 'Başlık metnin konusuyla ilgilidir.'],
  ['Bilgilendirici metinler okura bilgi vermek için yazılır.', true, 'Amaç bir konuyu açıklamak, öğretmektir.'],
  ['Ana fikir ile konu aynı şeydir.', false, 'Konu, metnin neyi anlattığıdır; ana fikir ise verilmek istenen mesajdır.'],
  ['5N1K soruları arasında “nerede” ve “ne zaman” da vardır.', true, 'Ne, nerede, ne zaman, nasıl, neden ve kim.'],
  ['Olayın geçtiği yer, hikâye unsurlarından biri değildir.', false, 'Yer, zaman, olay ve kahramanlar hikâye unsurlarıdır.'],
  ['Şiirde anlatılan temel duyguya ana duygu denir.', true, 'Sevgi, özlem, sevinç gibi.'],
]

/* ================================================================================================
 * ADALAR
 * ================================================================================================ */
export const TR4_ADALAR: Alan[] = [
  {
    id: 't1',
    no: 1,
    title: 'Sözcüklerin Dünyası',
    color: '#f0504a',
    dark: '#b8302c',
    icon: 'openbook',
    acts: [
      { kind: 'okuma-sozcuk', title: 'Oku, Sözcüğü Yakala', icon: 'basket', total: T, meb: 'T.O.4.2.h', gen: oku(PAZAR, HAVUZ), ders: 'Metni oku. Sözcüklerin eş, zıt ve eş sesli anlamlarına dikkat et.', points: ['Önce metni baştan sona oku', 'Soruyu metinde ara'], visual: img('basket') },
      { kind: 'es-anlam', title: 'Eş Anlam Köprüsü', icon: 'link', total: T, meb: 'T.O.4.2.h', gen: mt('Eş anlamlı sözcükleri eşleştir.', 'Yazılışları farklı, anlamları aynı olan sözcükler eş anlamlıdır.', ES1_P), ders: 'Eş anlamlı sözcüklerin yazılışı farklı, anlamı aynıdır: konuk – misafir, yanıt – cevap.', visual: img('link') },
      { kind: 'zit-anlam', title: 'Zıt Anlam Terazisi', icon: 'balance', total: T, meb: 'T.O.4.2.h', gen: ch(ZIT1_Q), ders: 'Anlamca birbirinin karşıtı olan sözcükler zıt anlamlıdır: cömert – cimri, derin – sığ.', visual: img('balance') },
      { kind: 'es-sesli', title: 'Eş Sesli Sözcükler', icon: 'ear', total: T, meb: 'T.O.4.2.h', gen: tf(SESTES1_TF, 'ear'), ders: 'Yazılışı ve okunuşu aynı, anlamı farklı sözcükler eş seslidir: yüz (surat), yüz (100), yüz- (yüzmek).', visual: img('ear') },
      { kind: 'cift-sepet', title: 'Eş mi, Zıt mı?', icon: 'basket', total: 4, meb: 'T.O.4.2.h', gen: srt('Sözcük çiftlerini sepetlere ayır.', 'Eş anlamlılar aynı, zıt anlamlılar karşıt anlam taşır.', CIFT1_BINS, CIFT1_ITEMS), ders: 'Çifte bak: iki sözcük aynı şeyi mi anlatıyor, yoksa birbirinin karşıtı mı?', visual: img('basket') },
      { kind: 'oyun-sozcuk', title: 'Sözcük Yarışı', icon: 'trophy', total: OYUN, meb: 'T.O.4.2.h', oyun: true, gen: karma(ch(ZIT1_Q), tf(SESTES1_TF), oku(PAZAR, HAVUZ)), ders: 'Eş, zıt ve eş sesli sözcüklerle karışık sorular. Hazır mısın?', visual: img('trophy') },
      { kind: 'oyun-hafiza', title: 'Anlam Kartları', icon: 'puzzle', total: 4, meb: 'T.O.4.2.h', oyun: true, gen: rot(mem('Eş anlamlı kartları eşleştir!', 'Eş anlamlı sözcükler.', ES1_P), srt('Sözcük çiftlerini sepetlere ayır.', 'Eş ve zıt anlamlı çiftler.', CIFT1_BINS, CIFT1_ITEMS)), ders: 'Kartları çevir, çiftleri sepetlere yerleştir!', visual: img('puzzle') },
    ],
  },
  {
    id: 't2',
    no: 2,
    title: 'Gerçek, Mecaz ve Terim',
    color: '#8b5cf6',
    dark: '#5b34c4',
    icon: 'sparkles',
    acts: [
      { kind: 'okuma-anlam', title: 'Oku, Anlamı Bul', icon: 'house', total: T, meb: 'T.O.4.3.d', gen: oku(KOMSU, HARITA), ders: 'Metni oku. Sözcükler gerçek, mecaz ya da terim anlamıyla mı kullanılmış?', visual: img('house') },
      { kind: 'gercek-mecaz', title: 'Gerçek mi, Mecaz mı?', icon: 'eye', total: 4, meb: 'T.O.4.3.d', gen: srt('Cümleleri altı çizili gibi düşün: sözcük gerçek mi, mecaz mı?', 'Gerçek anlam akla ilk gelen anlamdır; mecaz anlam ondan uzaklaşmış anlamdır.', GM2_BINS, GM2_ITEMS), ders: 'Gerçek anlam: sözcüğün akla ilk gelen anlamı. Mecaz anlam: gerçek anlamından uzaklaşıp kazandığı yeni anlam.', points: ['Sıcak çay → gerçek', 'Sıcak gülümseme → mecaz'], visual: img('eye') },
      { kind: 'terim', title: 'Terim Avcısı', icon: 'microscope', total: T, meb: 'T.O.4.3.d', gen: ch(TERIM2_Q), ders: 'Bir bilim, sanat, spor ya da meslek dalına özgü sözcüklere terim denir: açı, nota, yarımada.', visual: img('microscope') },
      { kind: 'terim-hafiza', title: 'Terim Kartları', icon: 'puzzle', total: 3, meb: 'T.O.4.3.d', gen: mem('Terimi ait olduğu alanla eşleştir!', 'Her terim bir alana aittir.', TERIM2_P), ders: 'Kartları çevir; terimi ait olduğu alanla eşleştir.', visual: img('puzzle') },
      { kind: 'dogru-yanlis', title: 'Doğru mu, Yanlış mı?', icon: 'thumbsup', total: T, meb: 'T.O.4.3.d', gen: tf(GM2_TF, 'sparkles'), ders: 'Cümledeki sözcüğün anlamını düşün: gerçek mi, mecaz mı?', visual: img('thumbsup') },
      { kind: 'oyun-anlam', title: 'Anlam Dedektifi', icon: 'detective', total: OYUN, meb: 'T.O.4.3.d', oyun: true, gen: karma(ch(TERIM2_Q), tf(GM2_TF), oku(KOMSU, HARITA)), ders: 'Sözcüklerin izini sür: gerçek, mecaz, terim!', visual: img('detective') },
      { kind: 'oyun-kart', title: 'Anlam Sepeti', icon: 'basket', total: 4, meb: 'T.O.4.3.d', oyun: true, gen: rot(srt('Cümleleri sepetlere ayır.', 'Gerçek ve mecaz anlam.', GM2_BINS, GM2_ITEMS), mt('Terimi alanıyla eşleştir.', 'Her terim bir alana aittir.', TERIM2_P)), ders: 'Cümleleri ayır, terimleri eşleştir!', visual: img('basket') },
    ],
  },
  {
    id: 't3',
    no: 3,
    title: 'Deyimler ve Atasözleri',
    color: '#f59e0b',
    dark: '#b46f04',
    icon: 'scroll',
    acts: [
      { kind: 'okuma-deyim', title: 'Oku, Deyimi Anla', icon: 'coin', total: T, meb: 'T.K.4.2.o', gen: oku(KUMBARA, SAHNE), ders: 'Metni oku. İçindeki deyim ve atasözlerinin ne anlattığını bul.', visual: img('coin') },
      { kind: 'deyim', title: 'Deyim Eşleştir', icon: 'puzzle', total: T, meb: 'T.K.4.2.o', gen: mt('Deyimi anlamıyla eşleştir.', 'Deyimler çoğunlukla mecaz anlam taşıyan kalıplaşmış sözlerdir.', DEYIM3_P), ders: 'Deyimler, gerçek anlamından uzaklaşmış kalıplaşmış söz gruplarıdır: kulak kesilmek, göz atmak.', visual: img('puzzle') },
      { kind: 'atasozu', title: 'Atasözü Bilgesi', icon: 'oldman', total: T, meb: 'T.K.4.2.ö', gen: ch(ATA3_Q), ders: 'Atasözleri, atalarımızın deneyimlerinden doğan ve öğüt veren kalıplaşmış cümlelerdir.', visual: img('oldman') },
      { kind: 'deyim-atasozu', title: 'Deyim mi, Atasözü mü?', icon: 'basket', total: 4, meb: 'T.Y.4.3.c', gen: srt('Sözleri sepetlere ayır.', 'Deyimler bir durumu anlatır; atasözleri öğüt veren cümlelerdir.', DA3_BINS, DA3_ITEMS), ders: 'Deyim bir durumu anlatır ve genellikle “-mek/-mak” ile biter. Atasözü öğüt veren bir cümledir.', visual: img('basket') },
      { kind: 'dogru-yanlis', title: 'Doğru mu, Yanlış mı?', icon: 'thumbsup', total: T, meb: 'T.K.4.2.o', gen: tf(DA3_TF, 'scroll'), ders: 'Deyim ve atasözleriyle ilgili ifadeleri dikkatle oku.', visual: img('thumbsup') },
      { kind: 'oyun-bilge', title: 'Söz Ustası', icon: 'trophy', total: OYUN, meb: 'T.K.4.2.ö', oyun: true, gen: karma(ch(ATA3_Q), tf(DA3_TF), oku(KUMBARA, SAHNE)), ders: 'Deyimler ve atasözleri karışık geliyor!', visual: img('trophy') },
      { kind: 'oyun-deyim', title: 'Deyim Kartları', icon: 'puzzle', total: 4, meb: 'T.K.4.2.o', oyun: true, gen: rot(mem('Deyimi anlamıyla eşleştir!', 'Deyimler ve anlamları.', DEYIM3_P), srt('Sözleri sepetlere ayır.', 'Deyim ve atasözleri.', DA3_BINS, DA3_ITEMS)), ders: 'Kartları çevir, sözleri sepetlere ayır!', visual: img('puzzle') },
    ],
  },
  {
    id: 't4',
    no: 4,
    title: 'Cümlenin Anlamı',
    color: '#10b981',
    dark: '#047857',
    icon: 'bulb',
    acts: [
      { kind: 'okuma-cumle', title: 'Oku, İlişkiyi Bul', icon: 'bus', total: T, meb: 'T.Y.4.2.u', gen: oku(SERVIS, FIDAN), ders: 'Metni oku. Neden–sonuç, karşılaştırma ve benzetme cümlelerine dikkat et.', visual: img('bus') },
      { kind: 'cumlede-anlam', title: 'Cümle Büyüteci', icon: 'magnifier', total: T, meb: 'T.Y.4.2.u', gen: ch(CUMLE4_Q), ders: 'Neden–sonuç: bir olayın nedeni ve sonucu birlikte verilir. Karşılaştırma: iki şey kıyaslanır. Benzetme: bir şey başkasına benzetilir.', points: ['için, çünkü → neden', 'daha, en → karşılaştırma', 'gibi → benzetme'], visual: img('magnifier') },
      { kind: 'neden-sonuc', title: 'Neden–Sonuç Zinciri', icon: 'link', total: T, meb: 'T.K.4.3.d', gen: mt('Nedeni sonucuyla eşleştir.', 'Her olayın bir nedeni ve bir sonucu vardır.', NEDEN4_P), ders: 'Soldaki olay neden, sağdaki olay sonuçtur. Doğru çiftleri bul.', visual: img('link') },
      { kind: 'gercek-hayal', title: 'Gerçek mi, Hayal mi?', icon: 'rainbow', total: 4, meb: 'T.O.4.2.ğ', gen: srt('Cümleleri sepetlere ayır.', 'Gerçek hayatta olabilenler gerçek, olamayanlar hayal ürünüdür.', HAYAL4_BINS, HAYAL4_ITEMS), ders: 'Gerçek hayatta olabilecek olaylar gerçektir. Yalnızca düşlerde olabilenler hayal ürünüdür.', visual: img('rainbow') },
      { kind: 'dogru-yanlis', title: 'Doğru mu, Yanlış mı?', icon: 'thumbsup', total: T, meb: 'T.Y.4.2.e', gen: tf(CUMLE4_TF, 'bulb'), ders: 'Cümledeki anlam ilişkisini düşün ve karar ver.', visual: img('thumbsup') },
      { kind: 'oyun-cumle', title: 'Cümle Kâşifi', icon: 'compass', total: OYUN, meb: 'T.Y.4.2.u', oyun: true, gen: karma(ch(CUMLE4_Q), tf(CUMLE4_TF), oku(SERVIS, FIDAN)), ders: 'Neden–sonuç, karşılaştırma, benzetme… Hepsi bir arada!', visual: img('compass') },
      { kind: 'oyun-zincir', title: 'Hayal Sepeti', icon: 'rainbow', total: 4, meb: 'T.K.4.3.d', oyun: true, gen: rot(mem('Neden ve sonuç kartlarını eşleştir!', 'Neden–sonuç çiftleri.', NEDEN4_P), srt('Cümleleri sepetlere ayır.', 'Gerçek ve hayal ürünü cümleler.', HAYAL4_BINS, HAYAL4_ITEMS)), ders: 'Zinciri tamamla, cümleleri ayır!', visual: img('rainbow') },
    ],
  },
  {
    id: 't5',
    no: 5,
    title: 'Yazım ve Noktalama',
    color: '#3b82f6',
    dark: '#1d4fb8',
    icon: 'pencil',
    acts: [
      { kind: 'okuma-isaret', title: 'Oku, İşareti Gör', icon: 'classical', total: T, meb: 'T.O.4.3.g', gen: oku(MUZE, KART), ders: 'Metni oku. Noktalama işaretleri metnin anlamına nasıl yardım ediyor?', visual: img('classical') },
      { kind: 'yazim', title: 'Yazım Dedektifi', icon: 'detective', total: T, meb: 'T.Y.4.3.d', gen: ch(YAZIM5_Q), ders: 'Bağlaç olan “de” ve “ki” ayrı yazılır. Pekiştirmeli sözcükler bitişik, çok sözcüklü sayılar ayrı yazılır.', points: ['Ben de geldim.', 'masmavi, tertemiz', 'yirmi beş'], visual: img('detective') },
      { kind: 'isaret-gorev', title: 'İşaretlerin Görevi', icon: 'memo', total: T, meb: 'T.Y.4.3.e', gen: mt('Noktalama işaretini göreviyle eşleştir.', 'Her noktalama işaretinin bir görevi vardır.', NOKTA5_P), ders: 'Nokta cümleyi bitirir, virgül sıralar, iki nokta açıklar, tırnak aktarılan sözü gösterir.', visual: img('memo') },
      { kind: 'cumle-sonu', title: 'Cümlenin Sonu', icon: 'pencil', total: 4, meb: 'T.Y.4.3.e', gen: srt('Cümleleri sonuna gelecek işarete göre ayır.', 'Anlatan cümle nokta, soran cümle soru işareti, duygu bildiren cümle ünlemle biter.', SON5_BINS, SON5_ITEMS), ders: 'Cümle bilgi mi veriyor, soru mu soruyor, yoksa güçlü bir duygu mu bildiriyor?', visual: img('pencil') },
      { kind: 'dogru-yanlis', title: 'Doğru mu, Yanlış mı?', icon: 'thumbsup', total: T, meb: 'T.Y.4.3.d', gen: tf(YAZIM5_TF, 'pencil'), ders: 'Yazım ve noktalama kurallarını hatırla.', visual: img('thumbsup') },
      { kind: 'oyun-yazim', title: 'Kalem Ustası', icon: 'trophy', total: OYUN, meb: 'T.Y.4.3.d', oyun: true, gen: karma(ch(YAZIM5_Q), tf(YAZIM5_TF), oku(MUZE, KART)), ders: 'Yazım ve noktalama soruları karışık geliyor!', visual: img('trophy') },
      { kind: 'oyun-isaret', title: 'İşaret Kartları', icon: 'puzzle', total: 4, meb: 'T.Y.4.3.e', oyun: true, gen: rot(mem('İşareti göreviyle eşleştir!', 'Noktalama işaretleri ve görevleri.', NOKTA5_P), srt('Cümleleri sonuna gelecek işarete göre ayır.', 'Nokta, soru işareti, ünlem.', SON5_BINS, SON5_ITEMS)), ders: 'Kartları çevir, cümleleri doğru işarete gönder!', visual: img('puzzle') },
    ],
  },
  {
    id: 't6',
    no: 6,
    title: 'Metinler ve Anlama',
    color: '#ec4899',
    dark: '#b0256c',
    icon: 'books',
    acts: [
      { kind: 'okuma-metin', title: 'Oku, Anla', icon: 'hedgehog', total: T, meb: 'T.O.4.3.c', gen: oku(KIRPI, ARILAR), ders: 'Metni oku. Türü, konusu ve ana fikri ne?', points: ['Konu: metin neyi anlatıyor?', 'Ana fikir: ne söylemek istiyor?'], visual: img('hedgehog') },
      { kind: 'metin-bilgisi', title: 'Metin Bilgisi', icon: 'book', total: T, meb: 'T.O.4.3.b', gen: ch(TUR6_Q), ders: 'Masal, fabl, şiir, fıkra… Her türün kendine özgü özellikleri vardır. Hikâye unsurları: olay, yer, zaman, kahramanlar.', visual: img('book') },
      { kind: 'soru-sepet', title: 'Kim, Nerede, Ne Zaman?', icon: 'magnifier', total: 4, meb: 'T.O.4.3.a', gen: srt('Sözleri cevap verdikleri soruya göre ayır.', '5N1K: ne, nerede, ne zaman, nasıl, neden, kim.', SORU6_BINS, SORU6_ITEMS), ders: '5N1K soruları metni anlamamıza yardım eder: ne, nerede, ne zaman, nasıl, neden, kim.', visual: img('magnifier') },
      { kind: 'tur-hafiza', title: 'Metin Türü Kartları', icon: 'puzzle', total: 3, meb: 'TODO-dogrula', gen: mem('Metin türünü özelliğiyle eşleştir!', 'Her metin türünün ayırt edici bir özelliği vardır.', TUR6_P), ders: 'Kartları çevir; metin türünü özelliğiyle eşleştir.', visual: img('puzzle') },
      { kind: 'dogru-yanlis', title: 'Doğru mu, Yanlış mı?', icon: 'thumbsup', total: T, meb: 'T.O.4.3.c', gen: tf(METIN6_TF, 'books'), ders: 'Metinlerle ilgili bilgileri hatırla ve karar ver.', visual: img('thumbsup') },
      { kind: 'oyun-okur', title: 'Usta Okur', icon: 'medal', total: OYUN, meb: 'T.O.4.3.c', oyun: true, gen: karma(ch(TUR6_Q), tf(METIN6_TF), oku(KIRPI, ARILAR)), ders: 'Metin türleri, konu, ana fikir… Usta okur sensin!', visual: img('medal') },
      { kind: 'oyun-tur', title: 'Tür Sepeti', icon: 'basket', total: 4, meb: 'T.O.4.3.a', oyun: true, gen: rot(mt('Metin türünü özelliğiyle eşleştir.', 'Metin türleri ve özellikleri.', TUR6_P), srt('Sözleri cevap verdikleri soruya göre ayır.', 'Kim, nerede, ne zaman?', SORU6_BINS, SORU6_ITEMS)), ders: 'Türleri eşleştir, sözleri doğru soruya gönder!', visual: img('basket') },
    ],
  },
]

/* ================================================================================================
 * EK ETKİNLİKLER — her adaya, oyunlardan önce eklenen yeni etkinlikler (kendi yeni bankalarıyla):
 * yeni okuma metinleri, balon, sıralama, sepet, eşleştirme/hafıza, seçmeli ve doğru-yanlış.
 * ================================================================================================ */

/* ---------- Ada 1 · Sözcüklerin Dünyası ---------- */
const CAY: Metin = {
  t: 'Çay Kıyısında',
  img: 'teapot',
  text: 'Hafta sonu ailece köydeki çayın kıyısına gittik. Annem semaverde çay demledi, babam da oltasını suya attı. Ben ıslak taşların üzerinde yürürken ayağım kaydı. Giysilerim sırılsıklam oldu ama güneşte çabucak kurudu. Akşam eve yorgun fakat mutlu döndük.',
  qs: [
    { q: 'Çay Kıyısında metninde “çay” sözcüğü kaç farklı anlamda kullanılmıştır?', a: 'İki', w: ['Bir', 'Üç', 'Dört'], ex: 'Çay: küçük akarsu ve demlenen içecek.' },
    { q: 'Metindeki “ıslak” sözcüğünün zıt anlamlısı hangisidir?', a: 'kuru', w: ['nemli', 'soğuk', 'kaygan'], ex: 'ıslak – kuru zıt anlamlıdır.' },
    { q: 'Metindeki “yorgun” sözcüğünün eş anlamlısı hangisidir?', a: 'bitkin', w: ['dinç', 'neşeli', 'uykusuz'], ex: 'yorgun – bitkin eş anlamlıdır.' },
  ],
}
const CINAR: Metin = {
  t: 'İhtiyar Çınar',
  img: 'tree',
  text: 'Köy meydanındaki ihtiyar çınar, yüzyıllardır aynı yerde duruyordu. Geniş gölgesi yazın yolculara serinlik verirdi. Bir fırtınada kalın dallarından biri kırıldı. Köylüler çınarı kesmek yerine yarasını sardılar. İlkbaharda çınar yeniden yeşerince herkes çok sevindi.',
  qs: [
    { q: 'Metindeki “ihtiyar” sözcüğünün eş anlamlısı hangisidir?', a: 'yaşlı', w: ['genç', 'güçlü', 'uzun'], ex: 'ihtiyar – yaşlı eş anlamlıdır.' },
    { q: 'Metindeki “geniş” sözcüğünün zıt anlamlısı hangisidir?', a: 'dar', w: ['büyük', 'ferah', 'koyu'], ex: 'geniş – dar zıt anlamlıdır.' },
    { q: 'Köylüler dalı kırılan çınar için ne yaptı?', a: 'Ağacın yarasını sardılar', w: ['Ağacı kökünden kestiler', 'Ağacı başka yere taşıdılar', 'Meydanı kapattılar'], ex: 'Çınarı kesmek yerine yarasını sardılar.' },
  ],
}
const KIR: Metin = {
  t: 'Kır Gezisi',
  img: 'flower',
  text: 'Sınıfça şehrin dışındaki kıra gezmeye gittik. Öğretmenimiz, “Çiçekleri kırmayın, yalnızca koklayın.” dedi. Saçlarına kır düşmüş bekçi amca bize kuş yuvalarını gösterdi. Dönerken hepimiz bu güzel yeri temiz bırakmaya özen gösterdik.',
  qs: [
    { q: 'Kır Gezisi metninde “kır” sözcüğü kaç farklı anlamda kullanılmıştır?', a: 'Üç', w: ['Bir', 'İki', 'Dört'], ex: 'Kır: şehir dışındaki açık alan; kırmak: koparmak; kır: ağarmış saç.' },
    { q: '“Saçlarına kır düşmüş” sözü bekçi için ne anlatır?', a: 'Saçlarının ağardığını', w: ['Saçına çiçek taktığını', 'Saçının döküldüğünü', 'Şapka giydiğini'], ex: 'Kır düşmek: saçın ağarmaya başlaması.' },
    { q: 'Metindeki “temiz” sözcüğünün zıt anlamlısı hangisidir?', a: 'kirli', w: ['düzenli', 'güzel', 'boş'], ex: 'temiz – kirli zıt anlamlıdır.' },
  ],
}
const ALFABE1_O: O[] = [
  { q: 'Sözcükleri sözlükteki sırasına göre diz.', s: ['bahçe', 'bulut', 'ceviz', 'çanta'], ex: 'b, c, ç sırası; “bahçe” ile “bulut”ta ikinci harfe bakılır: a, u’dan önce gelir.' },
  { q: 'K ile başlayan sözcükleri sözlük sırasına diz.', s: ['kalem', 'kapı', 'kitap', 'köprü'], ex: 'İlk harfler aynıysa sonraki harflere bakılır: kal, kap, ki, kö.' },
  { q: 'S ile başlayan sözcükleri sözlük sırasına diz.', s: ['saat', 'sabah', 'sabır', 'sabun'], ex: 'saa, sab…; “sabah, sabır, sabun”da dördüncü harfe bakılır: a, ı, u.' },
  { q: 'D ile başlayan sözcükleri sözlük sırasına diz.', s: ['deniz', 'dere', 'dost', 'duvar'], ex: 'den, der, do, du sırası.' },
  { q: 'G ile başlayan sözcükleri sözlük sırasına diz.', s: ['gece', 'göl', 'gül', 'güneş'], ex: 'ge, gö, gü; “gül” ile “güneş”te üçüncü harfe bakılır: l, n’den önce gelir.' },
  { q: 'I ve İ ile başlayan sözcükleri sözlük sırasına diz.', s: ['ırmak', 'ışık', 'ilkbahar', 'iz'], ex: 'Alfabede ı, i’den önce gelir.' },
]
const SESTES1_HIT = ['yüz', 'çay', 'yaz', 'gül', 'kır', 'dal', 'at', 'bin', 'saç']
const SESTES1_WRONG = ['masa', 'kalem', 'pencere', 'kitap', 'defter', 'bulut', 'sandalye']
const ZITVAR1_BINS: SortQ['bins'] = [
  { id: 'var', label: 'Zıt anlamlısı var', img: 'balance', color: '#22c55e' },
  { id: 'yok', label: 'Zıt anlamlısı yok', img: 'noentry', color: '#64748b' },
]
const ZITVAR1_ITEMS: SortQ['items'] = [
  { label: 'uzun', bin: 'var' },
  { label: 'sıcak', bin: 'var' },
  { label: 'zengin', bin: 'var' },
  { label: 'erken', bin: 'var' },
  { label: 'açık', bin: 'var' },
  { label: 'ağır', bin: 'var' },
  { label: 'masa', bin: 'yok' },
  { label: 'kalem', bin: 'yok' },
  { label: 'ağaç', bin: 'yok' },
  { label: 'bulut', bin: 'yok' },
  { label: 'pencere', bin: 'yok' },
  { label: 'çanta', bin: 'yok' },
]
const ZIT1_P: P[] = [
  ['geniş', 'dar'],
  ['ıslak', 'kuru'],
  ['hızlı', 'yavaş'],
  ['zengin', 'yoksul'],
  ['cesur', 'korkak'],
  ['başlangıç', 'bitiş'],
  ['doğru', 'yanlış'],
  ['uzak', 'yakın'],
]
const ES1_Q: Q[] = [
  { q: '“Doktor hastaya ilaç verdi.” cümlesindeki “doktor” sözcüğünün eş anlamlısı hangisidir?', a: 'hekim', w: ['hemşire', 'eczacı', 'hasta'], ex: 'doktor – hekim eş anlamlıdır.' },
  { q: '“Rüzgâr sert esiyordu.” cümlesindeki “rüzgâr” sözcüğünün eş anlamlısı hangisidir?', a: 'yel', w: ['fırtına', 'yağmur', 'bulut'], ex: 'rüzgâr – yel eş anlamlıdır.' },
  { q: '“fakir” sözcüğünün eş anlamlısı hangisidir?', a: 'yoksul', w: ['zengin', 'cimri', 'tutumlu'], ex: 'fakir – yoksul eş anlamlıdır.' },
  { q: '“Pilot uçağı güvenle indirdi.” cümlesindeki “uçak” sözcüğünün eş anlamlısı hangisidir?', a: 'tayyare', w: ['gemi', 'roket', 'balon'], ex: 'uçak – tayyare eş anlamlıdır.' },
  { q: '“siyah” sözcüğünün eş anlamlısı hangisidir?', a: 'kara', w: ['ak', 'koyu', 'gri'], ex: 'siyah – kara eş anlamlıdır.' },
  { q: '“Bütün soruları çözdüm.” cümlesindeki “bütün” sözcüğünün eş anlamlısı hangisidir?', a: 'tüm', w: ['bazı', 'yarım', 'birkaç'], ex: 'bütün – tüm eş anlamlıdır.' },
  { q: '“öykü” sözcüğünün eş anlamlısı hangisidir?', a: 'hikâye', w: ['şiir', 'masal', 'roman'], ex: 'öykü – hikâye eş anlamlıdır.' },
  { q: 'Hangi sözcük çifti eş anlamlı değildir?', a: 'uzun – kısa', w: ['kelime – sözcük', 'ulus – millet', 'güz – sonbahar'], ex: 'uzun – kısa zıt anlamlıdır.' },
]
const SOZCUK1_TF: TF[] = [
  ['Eş anlamlı sözcükler cümlede birbirinin yerine kullanılabilir.', true, '“Konuk geldi.” yerine “Misafir geldi.” denebilir.'],
  ['“Zengin” ile “varlıklı” zıt anlamlı sözcüklerdir.', false, 'Zengin ile varlıklı eş anlamlıdır.'],
  ['Her sözcüğün mutlaka bir zıt anlamlısı vardır.', false, 'Masa, kalem gibi sözcüklerin zıt anlamlısı yoktur.'],
  ['“Sınav” ile “imtihan” eş anlamlıdır.', true, 'İkisi de aynı anlama gelir.'],
  ['“Gelmek” ile “gitmek” zıt anlamlı sözcüklerdir.', true, 'Anlamları birbirinin karşıtıdır.'],
  ['“At” sözcüğü hem bir hayvanı hem de fırlatma işini anlatabilir.', true, 'At koşuyor. / Topu bana at.'],
  ['“Hızlı” ile “süratli” zıt anlamlı sözcüklerdir.', false, 'Hızlı ile süratli eş anlamlıdır.'],
  ['“İnmek” sözcüğünün zıt anlamlısı “düşmek”tir.', false, 'İnmek sözcüğünün zıt anlamlısı çıkmak ya da binmektir.'],
]

/* ---------- Ada 2 · Gerçek, Mecaz ve Terim ---------- */
const ARABA: Metin = {
  t: 'Dürüst Alıcı',
  img: 'car',
  text: 'Babam eski arabasını satmaya karar verdi. İlk gelen alıcı çok düşük bir fiyat söyleyince babamın yüzü asıldı. İkinci alıcı ise açık sözlü biriydi; arabanın kusurlarını sorup dürüstçe fiyat verdi. Babam, “Temiz kalpli insanlarla iş yapmak kolay.” dedi. Böylece araba yeni sahibine kavuştu.',
  qs: [
    { q: '“Açık sözlü” sözüyle alıcının hangi özelliği anlatılmıştır?', a: 'Düşündüğünü çekinmeden söylemesi', w: ['Çok yüksek sesle konuşması', 'Hiç konuşmaması', 'Kapıyı açık bırakması'], ex: 'Açık sözlü: düşündüğünü olduğu gibi söyleyen.' },
    { q: '“Temiz kalpli” sözünde “temiz” hangi anlamda kullanılmıştır?', a: 'Mecaz anlamda', w: ['Gerçek anlamda', 'Terim anlamında', 'Zıt anlamda'], ex: 'Temiz kalpli: iyi niyetli. “Temiz” burada mecaz anlamdadır.' },
    { q: 'Babanın yüzü neden asıldı?', a: 'Çok düşük fiyat söylendiği için', w: ['Araba bozulduğu için', 'Alıcı geç kaldığı için', 'Hava yağmurlu olduğu için'], ex: 'İlk alıcı çok düşük bir fiyat söyledi.' },
  ],
}
const ORKESTRA: Metin = {
  t: 'Orkestra Provası',
  img: 'violin',
  text: 'Okul orkestrası yıl sonu konseri için prova yapıyordu. Şef çubuğunu kaldırınca kemanlar ince bir ezgiyle başladı. Davulun ritmi kalp atışı gibi düzenliydi. Selin flütüyle solo yaparken salonda çıt çıkmadı. Prova bitince şef, “Hepiniz tek bir yürek gibiydiniz.” dedi.',
  qs: [
    { q: 'Orkestra Provası metninde hangi sözcük müzik terimidir?', a: 'solo', w: ['salon', 'yürek', 'okul'], ex: 'Solo: tek kişinin çaldığı ya da söylediği bölüm.' },
    { q: '“Salonda çıt çıkmadı.” cümlesi ne anlatır?', a: 'Herkesin sessizce dinlediğini', w: ['Salonun çok kalabalık olduğunu', 'Flütün bozulduğunu', 'Provanın iptal edildiğini'], ex: 'Çıt çıkmamak: hiç ses olmamak.' },
    { q: 'Davulun ritmi neye benzetilmiştir?', a: 'Kalp atışına', w: ['Yağmur sesine', 'Kuş cıvıltısına', 'Saat sesine'], ex: '“Davulun ritmi kalp atışı gibi düzenliydi.”' },
  ],
}
const KOPYA: Metin = {
  t: 'Kısa Yol',
  img: 'notebook',
  text: 'Arda ödevini çabuk bitirmek için kısa bir yol aradı ve arkadaşının defterinden kopya çekti. Öğretmen ödevleri okurken Arda’nın içi rahat değildi. Ertesi gün gerçeği söyleyince omuzlarından ağır bir yük kalktı. Öğretmeni, “Dürüstlük en doğru yoldur.” dedi. Arda ödevini bu kez kendi emeğiyle yaptı.',
  qs: [
    { q: '“Omuzlarından ağır bir yük kalktı.” cümlesi ne anlatır?', a: 'Arda’nın rahatladığını', w: ['Çantasını yere bıraktığını', 'Omzunun ağrıdığını', 'Spor yaptığını'], ex: 'Yük burada mecaz anlamda: sıkıntı.' },
    { q: '“Kısa bir yol aradı” sözünde “yol” hangi anlamdadır?', a: 'Çare, yöntem', w: ['Cadde, sokak', 'Yolculuk', 'Harita çizgisi'], ex: '“Yol” burada mecaz anlamda kullanılmıştır.' },
    { q: 'Kısa Yol metninin ana fikri hangisidir?', a: 'Dürüst olmak insanı rahatlatır', w: ['Ödevler çok uzundur', 'Kısa yollar daha hızlıdır', 'Defterler ödünç verilmez'], ex: 'Arda gerçeği söyleyince rahatladı.' },
  ],
}
const MECAZ2_HIT = ['tatlı dil', 'soğuk bakış', 'kırıcı söz', 'altın kalp', 'boş vaat', 'ağır şaka', 'yumuşak huy']
const MECAZ2_WRONG = ['tatlı kurabiye', 'soğuk su', 'kırık vazo', 'altın bilezik', 'boş kutu', 'ağır taş', 'yumuşak yastık']
const T2_O: O[] = [
  { q: 'Dürüst Alıcı: olayları oluş sırasına göre diz.', s: ['Baba arabayı satmaya karar verdi', 'İlk alıcı düşük fiyat söyledi', 'İkinci alıcı dürüst bir fiyat verdi', 'Araba yeni sahibine kavuştu'], ex: 'Önce karar, sonra alıcılar, en sonunda satış.', img: 'car' },
  { q: 'Kısa Yol: olayları oluş sırasına göre diz.', s: ['Arda kopya çekti', 'İçi rahat etmedi', 'Gerçeği öğretmenine söyledi', 'Ödevi kendi emeğiyle yaptı'], ex: 'Hata, pişmanlık, itiraf ve doğru davranış.', img: 'notebook' },
  { q: 'Orkestra Provası: olayları oluş sırasına göre diz.', s: ['Şef çubuğunu kaldırdı', 'Kemanlar çalmaya başladı', 'Selin flütle solo yaptı', 'Şef öğrencileri kutladı'], ex: 'Prova başladı, sürdü ve bitti.', img: 'violin' },
  { q: 'Yeni Mahalle: olayları oluş sırasına göre diz.', s: ['Aile yeni eve taşındı', 'Görevli onları soğuk karşıladı', 'Komşu sıcak çorba getirdi', 'Ailenin yüzü güldü'], ex: 'Soğuk karşılamanın ardından sıcak bir komşuluk.', img: 'house' },
  { q: 'Küçük Gezgin: olayları oluş sırasına göre diz.', s: ['Elif gezi kulübüne katıldı', 'Öğretmen ölçeği gösterdi', 'Elif ırmağı haritada izledi', 'Akşam defterine yazı yazdı'], ex: 'Önce öğrenme, sonra uygulama, en sonunda yazma.', img: 'map' },
]
const ALAN2_BINS: SortQ['bins'] = [
  { id: 'mat', label: 'Matematik', img: 'numbers', color: '#3b82f6' },
  { id: 'muzik', label: 'Müzik', img: 'music', color: '#a855f7' },
  { id: 'spor', label: 'Spor', img: 'ball', color: '#22c55e' },
]
const ALAN2_ITEMS: SortQ['items'] = [
  { label: 'toplama', bin: 'mat' },
  { label: 'bölme', bin: 'mat' },
  { label: 'çarpım', bin: 'mat' },
  { label: 'basamak değeri', bin: 'mat' },
  { label: 'doğru parçası', bin: 'mat' },
  { label: 'ritim', bin: 'muzik' },
  { label: 'melodi', bin: 'muzik' },
  { label: 'koro', bin: 'muzik' },
  { label: 'beste', bin: 'muzik' },
  { label: 'solfej', bin: 'muzik' },
  { label: 'penaltı', bin: 'spor' },
  { label: 'taç atışı', bin: 'spor' },
  { label: 'smaç', bin: 'spor' },
  { label: 'faul', bin: 'spor' },
  { label: 'serbest vuruş', bin: 'spor' },
]
const MECAZ2_P: P[] = [
  ['eli açık', 'cömert'],
  ['gözü pek', 'cesur'],
  ['ağzı sıkı', 'sır saklayan'],
  ['eli çabuk', 'işini hızlı yapan'],
  ['kalbi temiz', 'iyi niyetli'],
  ['dili uzun', 'saygısızca konuşan'],
  ['başı kalabalık', 'çok ziyaretçisi olan'],
]
const MECAZ2_Q: Q[] = [
  { q: '“Yumuşak” sözcüğü hangi cümlede mecaz anlamda kullanılmıştır?', a: 'Yumuşak bir sesle konuştu.', w: ['Yumuşak yastıkta uyudu.', 'Hamur yumuşak olmuş.', 'Kedinin tüyleri yumuşak.'], ex: 'Yumuşak ses: tatlı, kırıcı olmayan ses.' },
  { q: '“Karanlık” sözcüğü hangi cümlede mecaz anlamda kullanılmıştır?', a: 'Karanlık işlere bulaşmış.', w: ['Karanlık odada bekledi.', 'Sokak çok karanlıktı.', 'Karanlık çökünce eve girdik.'], ex: 'Karanlık iş: gizli, kötü iş.' },
  { q: '“Çürük” sözcüğü hangi cümlede gerçek anlamda kullanılmıştır?', a: 'Çürük elmayı çöpe attı.', w: ['Çürük bir bahane uydurdu.', 'Çürük sözlerine inanmadık.', 'Planı çürük çıktı.'], ex: 'Elma gerçekten çürümüştür.' },
  { q: '“Düşmek” sözcüğü hangi cümlede mecaz anlamda kullanılmıştır?', a: 'Hayallerim suya düştü.', w: ['Çocuk bisikletten düştü.', 'Bardak masadan düştü.', 'Yapraklar yere düştü.'], ex: 'Suya düşmek: gerçekleşmemek, boşa çıkmak.' },
  { q: '“Yanmak” sözcüğü hangi cümlede mecaz anlamda kullanılmıştır?', a: 'Bileti kaybedince yandık.', w: ['Odun sobada yandı.', 'Mum sabaha kadar yandı.', 'Yemek ocakta yandı.'], ex: 'Yanmak burada “zor duruma düşmek” anlamındadır.' },
  { q: '“Dar” sözcüğü hangi cümlede mecaz anlamda kullanılmıştır?', a: 'Dar görüşlü biri değildir.', w: ['Dar sokaktan geçtik.', 'Ayakkabım dar geldi.', 'Dar kapıdan zor sığdı.'], ex: 'Dar görüşlü: olaylara geniş açıdan bakamayan.' },
  { q: '“Büyük” sözcüğü hangi cümlede gerçek anlamda kullanılmıştır?', a: 'Büyük bir kutu getirdi.', w: ['Büyük laflar etme.', 'Büyük düşün, başarırsın.', 'Affetmek büyük insan işidir.'], ex: 'Kutu boyut olarak büyüktür.' },
  { q: 'Hangi cümlede mecaz anlamlı sözcük yoktur?', a: 'Kardeşim bahçede top oynuyor.', w: ['Bu habere çok kırıldım.', 'Tatlı sözlerle beni kandırdı.', 'İçim sevinçle doldu.'], ex: 'Bu cümledeki bütün sözcükler gerçek anlamdadır.' },
]
const TERIM2_TF: TF[] = [
  ['“Çarpma” sözcüğü matematikte işlem adı olarak kullanıldığında terimdir.', true, 'Toplama, çıkarma, çarpma, bölme matematik terimleridir.'],
  ['“Kale” sözcüğü futbolda terim olarak kullanılır.', true, 'Kaleci kaleyi korur.'],
  ['Terimler yalnızca matematik dersinde bulunur.', false, 'Her bilim, sanat ve spor dalının kendi terimleri vardır.'],
  ['“Çocuk koşarken duvara çarptı.” cümlesinde “çarpmak” matematik terimidir.', false, 'Burada gerçek anlamda kullanılmıştır.'],
  ['“Virgül” sözcüğü noktalama ile ilgili bir terimdir.', true, 'Nokta, virgül, ünlem noktalama terimleridir.'],
  ['“Ağacın kökü kurumuş.” cümlesinde “kök” gerçek anlamdadır.', true, 'Bitkinin toprak altındaki bölümü anlatılıyor.'],
  ['“Yay” sözcüğü keman için kullanıldığında müzik terimidir.', true, 'Keman yay ile çalınır.'],
  ['Bir sözcük hem gerçek anlamda hem terim olarak kullanılamaz.', false, 'Kale, perde, köşe gibi sözcükler iki biçimde de kullanılır.'],
]

/* ---------- Ada 3 · Deyimler ve Atasözleri ---------- */
const ARSA: Metin = {
  t: 'Mahallenin Bahçesi',
  img: 'housegarden',
  text: 'Mahalle sakinleri, çöp dolmuş boş arsayı çocuk bahçesine çevirmeye karar verdi. Herkes işe dört elle sarıldı; kimi çöp topladı, kimi fidan dikti. Küçük Efe bile minik kovasıyla su taşıdı. Akşama doğru arsa tanınmaz hâle geldi. Muhtar, “Birlikten kuvvet doğar.” diyerek herkese teşekkür etti.',
  qs: [
    { q: '“Dört elle sarılmak” deyimi ne anlatır?', a: 'Bir işi büyük istekle yapmak', w: ['İşi yarıda bırakmak', 'Dört kişiyle çalışmak', 'Birine sarılmak'], ex: 'Dört elle sarılmak: bir işe büyük bir istekle girişmek.' },
    { q: 'Muhtarın söylediği atasözü neyi vurgular?', a: 'Birlikte çalışmanın gücünü', w: ['Tek başına çalışmayı', 'Dinlenmenin önemini', 'Çöplerin zararını'], ex: 'Birlik olunca zor işler başarılır.' },
    { q: 'Akşama doğru arsa nasıl oldu?', a: 'Tanınmayacak kadar güzelleşti', w: ['Daha çok çöple doldu', 'Hiç değişmedi', 'Otoparka dönüştü'], ex: '“Arsa tanınmaz hâle geldi.”' },
  ],
}
const SINAV: Metin = {
  t: 'Sınav Sabahı',
  img: 'memo',
  text: 'Burak sınava bir gün kala ders çalışmaya başladı. Gece yarısına kadar uğraştı ama konular bir türlü aklına girmedi. Sabah sınav kâğıdını görünce eli ayağına dolaştı. Ablası akşam ona, “Son pişmanlık fayda etmez; bundan sonra her gün azar azar çalış.” dedi. Burak, bu olay kulağıma küpe olsun diyerek yeni bir çalışma planı yaptı.',
  qs: [
    { q: '“Eli ayağına dolaşmak” deyimi ne anlatır?', a: 'Telaştan ne yapacağını şaşırmak', w: ['Yere düşmek', 'Çok hızlı koşmak', 'Sevinçten zıplamak'], ex: 'Eli ayağına dolaşmak: telaşlanıp şaşırmak.' },
    { q: '“Kulağına küpe olmak” deyimi ne anlatır?', a: 'Yaşadığından ders çıkarmak', w: ['Küpe takmak', 'Kulağı ağrımak', 'Söyleneni hiç dinlememek'], ex: 'Kulağına küpe olmak: bir olaydan ders alıp unutmamak.' },
    { q: 'Ablası Burak’a ne öğütledi?', a: 'Her gün düzenli çalışmayı', w: ['Sınava hiç girmemeyi', 'Yalnızca gece çalışmayı', 'Kitapları kaldırmayı'], ex: '“Her gün azar azar çalış.” dedi.' },
  ],
}
const LEYLA: Metin = {
  t: 'Yeni Komşu',
  img: 'package',
  text: 'Karşı daireye taşınan Leyla teyzenin kolileri kapının önünde kalmıştı. Annem, “Ev alma, komşu al.” diyerek hepimizi yardıma çağırdı. Kolileri el birliğiyle yukarı taşıdık. Leyla teyze bu inceliğe çok duygulandı, gözleri doldu. Ertesi gün kapımıza bir tabak kurabiye bıraktı.',
  qs: [
    { q: '“Ev alma, komşu al.” atasözü ne anlatır?', a: 'İyi komşu çok değerlidir', w: ['Ev almak gereksizdir', 'Komşular para ister', 'Evler çok pahalıdır'], ex: 'İnsan için iyi komşu, evin kendisinden bile önemlidir.' },
    { q: '“Gözleri dolmak” deyimi ne anlatır?', a: 'Ağlayacak kadar duygulanmak', w: ['Gözüne toz kaçmak', 'Çok uykusu gelmek', 'Öfkelenmek'], ex: 'Gözleri dolmak: duygulanıp gözleri yaşarmak.' },
    { q: '“El birliğiyle” sözü ne anlatır?', a: 'Hep birlikte, yardımlaşarak', w: ['Tek başına', 'İsteksizce', 'Çok yavaşça'], ex: 'El birliği: bir işi birlikte yapma.' },
  ],
}
const DEYIM3_HIT = ['göze girmek', 'kulak vermek', 'ağzı açık kalmak', 'küplere binmek', 'ipe un sermek', 'gözü yollarda kalmak', 'havadan sudan konuşmak']
const DEYIM3_WRONG = ['eve girmek', 'kitap vermek', 'kapıyı açmak', 'yemek yemek', 'okula gitmek', 'su içmek', 'top oynamak']
const T3_O: O[] = [
  { q: 'Mahallenin Bahçesi: olayları oluş sırasına göre diz.', s: ['Arsayı düzenlemeye karar verdiler', 'Çöpleri topladılar', 'Fidanları diktiler', 'Muhtar herkese teşekkür etti'], ex: 'Karar, temizlik, dikim ve teşekkür.', img: 'housegarden' },
  { q: 'Sınav Sabahı: olayları oluş sırasına göre diz.', s: ['Burak son gün çalışmaya başladı', 'Sınavda eli ayağına dolaştı', 'Ablası ona öğüt verdi', 'Yeni bir çalışma planı yaptı'], ex: 'Geç kalan Burak sonunda ders çıkardı.', img: 'memo' },
  { q: 'Yeni Komşu: olayları oluş sırasına göre diz.', s: ['Leyla teyze karşı daireye taşındı', 'Anne herkesi yardıma çağırdı', 'Koliler yukarı taşındı', 'Leyla teyze kurabiye getirdi'], ex: 'Yardımlaşma güzel bir komşuluk başlattı.', img: 'package' },
  { q: 'Mert’in Kumbarası: olayları oluş sırasına göre diz.', s: ['Mert her hafta para biriktirdi', 'Aylar sonra kumbarayı açtı', 'Paranın yettiğini gördü', 'Kaan da biriktirmeye karar verdi'], ex: 'Damlaya damlaya göl olur.', img: 'coin' },
  { q: 'Sahne Heyecanı: olayları oluş sırasına göre diz.', s: ['Zehra çok telaşlandı', 'Öğretmeni onu yüreklendirdi', 'Şiirini takılmadan okudu', 'Alkışlarla çok sevindi'], ex: 'Telaş, cesaret, başarı ve sevinç.', img: 'theater' },
]
const KONU3_BINS: SortQ['bins'] = [
  { id: 'calis', label: 'Çalışkanlık', img: 'tools', color: '#f97316' },
  { id: 'dost', label: 'Dostluk ve yardımlaşma', img: 'handshake', color: '#22c55e' },
]
const KONU3_ITEMS: SortQ['items'] = [
  { label: 'Bakarsan bağ olur, bakmazsan dağ olur.', bin: 'calis' },
  { label: 'Erken kalkan yol alır.', bin: 'calis' },
  { label: 'Azimli sıçan duvarı deler.', bin: 'calis' },
  { label: 'Çalışan demir pas tutmaz.', bin: 'calis' },
  { label: 'Zahmetsiz rahmet olmaz.', bin: 'calis' },
  { label: 'Dost kara günde belli olur.', bin: 'dost' },
  { label: 'El eli yıkar, iki el de yüzü.', bin: 'dost' },
  { label: 'Birlikten kuvvet doğar.', bin: 'dost' },
  { label: 'Ev alma, komşu al.', bin: 'dost' },
  { label: 'Komşu komşunun külüne muhtaçtır.', bin: 'dost' },
]
const TAMAM3_P: P[] = [
  ['Sakla samanı,', 'gelir zamanı.'],
  ['Damlaya damlaya', 'göl olur.'],
  ['Ağaç yaşken', 'eğilir.'],
  ['Tatlı dil', 'yılanı deliğinden çıkarır.'],
  ['Gülme komşuna,', 'gelir başına.'],
  ['Ayağını', 'yorganına göre uzat.'],
  ['Dost kara günde', 'belli olur.'],
  ['Bugünün işini', 'yarına bırakma.'],
]
const DEYIM3_Q: Q[] = [
  { q: 'Sınavdan tam puan alan Ece’nin sevincini hangi deyim anlatır?', a: 'havalara uçmak', w: ['yüzü asılmak', 'ayak diremek', 'içine kapanmak'], ex: 'Havalara uçmak: çok sevinmek.' },
  { q: 'Kimseyi dinlemeyip kendi istediğini yapan biri için hangi deyim kullanılır?', a: 'bildiğini okumak', w: ['gözü yolda kalmak', 'içi ısınmak', 'dil dökmek'], ex: 'Bildiğini okumak: kendi düşüncesine göre davranmak.' },
  { q: 'Çok korkan biri için hangi deyim kullanılır?', a: 'ödü kopmak', w: ['içi açılmak', 'yüzü gülmek', 'gönlü olmak'], ex: 'Ödü kopmak: çok korkmak.' },
  { q: 'Çok yorulan biri için hangi deyim kullanılır?', a: 'canı çıkmak', w: ['keyfi yerine gelmek', 'gözü açılmak', 'dili çözülmek'], ex: 'Canı çıkmak: çok yorulmak.' },
  { q: 'Zor durumdaki birine yardım etmek anlamına gelen deyim hangisidir?', a: 'el uzatmak', w: ['sırt çevirmek', 'yüz çevirmek', 'göz yummak'], ex: 'El uzatmak: yardım etmek.' },
  { q: 'Bir şeyi beğenmeyip küçümsemek anlamına gelen deyim hangisidir?', a: 'burun kıvırmak', w: ['baş tacı etmek', 'gözü gibi bakmak', 'el üstünde tutmak'], ex: 'Burun kıvırmak: beğenmemek, önemsememek.' },
  { q: 'Verdiği sözü yerine getirmek anlamına gelen deyim hangisidir?', a: 'sözünde durmak', w: ['söz kesmek', 'ağız aramak', 'laf atmak'], ex: 'Sözünde durmak: verdiği sözü tutmak.' },
  { q: 'Çok üzgün ve neşesiz görünen biri için hangi deyim uygundur?', a: 'yüzünden düşen bin parça', w: ['ağzı kulaklarında', 'keyfi yerinde', 'içi içine sığmıyor'], ex: 'Yüzünden düşen bin parça: çok üzgün, asık suratlı.' },
]
const ATA3_TF: TF[] = [
  ['“Gülme komşuna, gelir başına.” atasözü başkalarıyla alay etmemeyi öğütler.', true, 'Alay ettiğimiz durum bir gün bizim de başımıza gelebilir.'],
  ['“Ayağını yorganına göre uzat.” atasözü tutumlu olmayı öğütler.', true, 'Harcamalarımızı gelirimize göre yapmalıyız.'],
  ['“Kulak vermek”, dinlemek anlamına gelir.', true, 'Öğretmenine kulak verdi: onu dinledi.'],
  ['“Küplere binmek”, çok sevinmek demektir.', false, 'Küplere binmek: çok öfkelenmek.'],
  ['“Yalnız taş duvar olmaz.” atasözü tek başına yaşamayı över.', false, 'Bu atasözü birlik ve yardımlaşmanın önemini anlatır.'],
  ['“Ağzı açık kalmak”, çok şaşırmak demektir.', true, 'Gösteriyi izlerken ağzı açık kaldı.'],
  ['“Ne ekersen onu biçersin.” atasözü yalnızca çiftçilikle ilgilidir.', false, 'İnsan, yaptıklarının karşılığını görür.'],
  ['“İpe un sermek”, bir işi yapmamak için bahane uydurmaktır.', true, 'Yardım isteyince ipe un serdi.'],
]

/* ---------- Ada 4 · Cümlenin Anlamı ---------- */
const KERMES: Metin = {
  t: 'Kermes Günü',
  img: 'cookie',
  text: 'Sınıfımız, kütüphaneye yeni kitaplar almak amacıyla bir kermes düzenledi. Herkes evden bir yiyecek getirdi. Bence en lezzetli yiyecek Aylin’in getirdiği elmalı kurabiyeydi. Kermeste toplam kırk iki kurabiye satıldı. Öğretmenimiz, “Yeterince para toplanırsa bilim dergilerine de abone olacağız.” dedi.',
  qs: [
    { q: 'Kermes hangi amaçla düzenlendi?', a: 'Kütüphaneye kitap almak için', w: ['Geziye gitmek için', 'Sınıfı boyamak için', 'Yarışmaya katılmak için'], ex: '“Kitap almak amacıyla” sözü amacı bildirir.' },
    { q: 'Kermes Günü metnindeki hangi cümle kişisel görüş bildirir?', a: 'En lezzetli yiyecek kurabiyeydi.', w: ['Kırk iki kurabiye satıldı.', 'Herkes bir yiyecek getirdi.', 'Sınıf bir kermes düzenledi.'], ex: 'Lezzet kişiden kişiye değişir; bu öznel bir yargıdır.' },
    { q: 'Dergilere abone olunması hangi koşula bağlıdır?', a: 'Yeterince para toplanmasına', w: ['Havanın güzel olmasına', 'Kurabiyelerin bitmesine', 'Okulun tatil olmasına'], ex: '“Para toplanırsa” koşul bildirir.' },
  ],
}
const KARDELEN: Metin = {
  t: 'Kardelen',
  img: 'snowflake',
  text: 'Kardelen, kar erimeden çiçek açan küçük bir bitkidir. Soğuğa dayanıklı olduğu için kış sonunda toprağın üstünde görülür. Bana göre kardelen, çiçeklerin en cesurudur. Beyaz yaprakları başını öne eğmiş bir çocuk gibidir. Koparılırsa aynı yerde bir daha kolay kolay yetişmez.',
  qs: [
    { q: 'Kardelen neden kış sonunda görülebilir?', a: 'Soğuğa dayanıklı olduğu için', w: ['Çok uzun olduğu için', 'Güneşi sevmediği için', 'Hiç su istemediği için'], ex: 'Neden: soğuğa dayanıklı olması.' },
    { q: 'Kardelenin yaprakları neye benzetilmiştir?', a: 'Başını eğmiş bir çocuğa', w: ['Eriyen kara', 'Soğuk rüzgâra', 'Küçük bir kuşa'], ex: '“Başını öne eğmiş bir çocuk gibidir.”' },
    { q: 'Kardelen metnindeki hangi cümle yazarın kişisel görüşüdür?', a: 'Kardelen çiçeklerin en cesurudur.', w: ['Kardelen kar erimeden açar.', 'Kardelen soğuğa dayanıklıdır.', 'Kardelen küçük bir bitkidir.'], ex: '“Bana göre” sözü kişisel görüş bildirir.' },
  ],
}
const TUR: Metin = {
  t: 'Bisiklet Turu',
  img: 'bicycle',
  text: 'Pazar sabahı saat dokuzda sahil yolunda bisiklet turu yapıldı. Tura yüz yirmi kişi katıldı. Emre, kaskını takmak için durduğundan gruptan biraz geri kaldı. Yine de pedalları hızla çevirerek arkadaşlarına yetişti. Tur sonunda herkese katılım belgesi verildi.',
  qs: [
    { q: 'Bisiklet turu nerede yapıldı?', a: 'Sahil yolunda', w: ['Okul bahçesinde', 'Orman içinde', 'Şehir meydanında'], ex: '“Nerede?” sorusunun cevabı: sahil yolunda.' },
    { q: 'Emre neden gruptan geri kaldı?', a: 'Kaskını takmak için durduğundan', w: ['Bisikleti bozulduğundan', 'Çok yorulduğundan', 'Yolu şaşırdığından'], ex: '“Neden?” sorusunun cevabı metinde verilmiştir.' },
    { q: 'Emre arkadaşlarına nasıl yetişti?', a: 'Pedalları hızla çevirerek', w: ['Kestirme yoldan giderek', 'Arabaya binerek', 'Bisikleti iterek'], ex: '“Nasıl?” sorusunun cevabı: pedalları hızla çevirerek.' },
  ],
}
const OZNEL4_BINS: SortQ['bins'] = [
  { id: 'nesnel', label: 'Nesnel (kanıtlanabilir)', img: 'scale', color: '#3b82f6' },
  { id: 'oznel', label: 'Öznel (kişisel görüş)', img: 'heart', color: '#ec4899' },
]
const OZNEL4_ITEMS: SortQ['items'] = [
  { label: 'Bir hafta yedi gündür.', bin: 'nesnel' },
  { label: 'Ankara başkentimizdir.', bin: 'nesnel' },
  { label: 'Kedi dört ayaklıdır.', bin: 'nesnel' },
  { label: 'Bu kitap yüz sayfadır.', bin: 'nesnel' },
  { label: 'Su sıfır derecede donar.', bin: 'nesnel' },
  { label: 'En güzel mevsim yazdır.', bin: 'oznel' },
  { label: 'Bu film çok sıkıcı.', bin: 'oznel' },
  { label: 'Mavi, en hoş renktir.', bin: 'oznel' },
  { label: 'Çorba çok lezzetli olmuş.', bin: 'oznel' },
  { label: 'Matematik en zevkli derstir.', bin: 'oznel' },
]
const BENZET4_HIT = ['pamuk gibi eller', 'kömür gibi gözler', 'inci gibi dişler', 'ok gibi fırladı', 'tilki gibi kurnaz', 'kuş gibi hafif', 'bal gibi tatlı']
const BENZET4_WRONG = ['bembeyaz eller', 'siyah gözler', 'temiz dişler', 'hızla koştu', 'çok kurnaz', 'oldukça hafif', 'şekerli çay']
const T4_O: O[] = [
  { q: 'Kermes Günü: olayları oluş sırasına göre diz.', s: ['Sınıf kermes yapmaya karar verdi', 'Herkes evden yiyecek getirdi', 'Yiyecekler satıldı', 'Toplanan parayla kitap alındı'], ex: 'Amaç: kitap almak. Önce hazırlık, sonra satış.', img: 'cookie' },
  { q: 'Bisiklet Turu: olayları oluş sırasına göre diz.', s: ['Tur saat dokuzda başladı', 'Emre kaskını takmak için durdu', 'Hızlanıp arkadaşlarına yetişti', 'Herkese belge verildi'], ex: 'Başlangıç, gecikme, yetişme ve bitiş.', img: 'bicycle' },
  { q: 'Fidanın büyümesi: neden–sonuç sırasına göre diz.', s: ['Fidanı toprağa diktik', 'Her gün düzenli suladık', 'Fidan büyüyüp dal verdi', 'Dallarında çiçekler açtı'], ex: 'Bakım (neden) büyümeyi (sonuç) getirdi.', img: 'seedling' },
  { q: 'Yağmurlu gün: neden–sonuç sırasına göre diz.', s: ['Gökyüzünü bulutlar kapladı', 'Yağmur yağmaya başladı', 'Sokakta su birikintileri oluştu', 'Güneş açınca gökkuşağı belirdi'], ex: 'Her olay bir sonrakinin nedenidir.', img: 'rain' },
  { q: 'Geciken Servis: olayları oluş sırasına göre diz.', s: ['Sabah yoğun kar yağdı', 'Servis durağa geç geldi', 'Yolda yavaş ilerlediler', 'Okula ilk dersin sonunda vardılar'], ex: 'Kar yağışı gecikmeye neden oldu.', img: 'bus' },
]
const AMAC4_Q: Q[] = [
  { q: 'Hangi cümlede amaç-sonuç ilişkisi vardır?', a: 'Kitap almak için kırtasiyeye gitti.', w: ['Kırtasiye bugün kapalıydı.', 'Aldığı kitabı çok beğendi.', 'Kırtasiyede kalemler var.'], ex: 'Amaç: kitap almak. Yapılan iş: kırtasiyeye gitmek.' },
  { q: 'Hangi cümlede koşul bildirilmiştir?', a: 'Erken yatarsan dinç uyanırsın.', w: ['Dün gece erken yattım.', 'Sabah dinç uyandım.', 'Uyku sağlık için önemlidir.'], ex: 'Dinç uyanmak, erken yatma koşuluna bağlanmıştır.' },
  { q: '“Sağlıklı kalmak için spor yapıyor.” cümlesinde amaç nedir?', a: 'Sağlıklı kalmak', w: ['Spor yapmak', 'Yorulmak', 'Maç kazanmak'], ex: 'Spor yapmasının amacı sağlıklı kalmaktır.' },
  { q: '“Ödevini bitirirsen parka gidebilirsin.” cümlesinde koşul nedir?', a: 'Ödevin bitirilmesi', w: ['Parka gidilmesi', 'Parkın açık olması', 'Havanın güzel olması'], ex: 'Parka gitmek, ödevin bitmesi koşuluna bağlıdır.' },
  { q: 'Hangi cümle öznel bir yargı bildirir?', a: 'Bu şarkı çok hoş.', w: ['Şarkı üç dakika sürüyor.', 'Şarkıyı koro söyledi.', 'Konser saat sekizde başladı.'], ex: 'Hoş bulmak kişiden kişiye değişir.' },
  { q: 'Hangi cümle nesnel bir yargı bildirir?', a: 'Okulumuz üç katlıdır.', w: ['Okulumuz çok güzeldir.', 'En iyi okul bizimkidir.', 'Okul bahçesi bence küçük.'], ex: 'Kat sayısı sayılarak kanıtlanabilir.' },
  { q: 'Hangi cümlede amaç-sonuç ilişkisi yoktur?', a: 'Yağmur yağınca ıslandık.', w: ['Su içmek için mutfağa gitti.', 'Seni görmek üzere geldim.', 'Kazanmak amacıyla çok çalıştı.'], ex: 'Bu cümlede neden-sonuç vardır; bir amaç bildirilmemiştir.' },
  { q: '“Bol su içersen cildin güzelleşir.” cümlesinde hangi anlam ilişkisi vardır?', a: 'Koşul-sonuç', w: ['Karşılaştırma', 'Benzetme', 'Amaç-sonuç'], ex: 'Cildin güzelleşmesi su içme koşuluna bağlanmıştır.' },
]
const SORU4_P: P[] = [
  ['Kim?', 'Elif'],
  ['Ne zaman?', 'dün sabah'],
  ['Nerede?', 'kütüphanede'],
  ['Nasıl?', 'sessizce'],
  ['Neden?', 'sınava hazırlanmak için'],
  ['Ne yaptı?', 'ders çalıştı'],
]
const OZNEL4_TF: TF[] = [
  ['“Bence” sözcüğü cümleye kişisel görüş anlamı katar.', true, 'Bence, bana göre, sanırım sözleri kişisel görüş bildirir.'],
  ['Nesnel cümleler kişiden kişiye değişen yargılar bildirir.', false, 'Nesnel yargılar herkes için aynıdır ve kanıtlanabilir.'],
  ['“Türkiye’nin en kalabalık şehri İstanbul’dur.” nesnel bir cümledir.', true, 'Nüfus sayılarıyla kanıtlanabilir.'],
  ['“Okumak için gözlüğünü taktı.” cümlesinde amaç bildirilmiştir.', true, 'Gözlüğü takmasının amacı okumaktır.'],
  ['“Çalışırsan başarırsın.” cümlesinde koşul yoktur.', false, 'Başarı, çalışma koşuluna bağlanmıştır.'],
  ['“Dondurma dünyanın en güzel tatlısıdır.” öznel bir cümledir.', true, 'Beğeni kişiden kişiye değişir.'],
  ['“Kim?” sorusu olayın geçtiği yeri sorar.', false, 'Yeri “Nerede?” sorusu sorar; “Kim?” kişiyi sorar.'],
  ['“Yağmur dinerse dışarı çıkacağız.” cümlesinde dışarı çıkmak bir koşula bağlıdır.', true, 'Koşul: yağmurun dinmesi.'],
]

/* ---------- Ada 5 · Yazım ve Noktalama ---------- */
const MEKTUP: Metin = {
  t: 'Dedeme Mektup',
  img: 'scroll',
  text: 'Defne, 23 Nisan’da dedesine bir mektup yazdı. Mektubuna “Sevgili Dedeciğim,” diye başladı. Törende okuduğu şiiri, giydiği kırmızı elbiseyi ve sınıfça yaptıkları dansı anlattı. Sonra şunu sordu: “Yazın bize gelecek misin?” Mektubun sonuna adını yazıp imzasını attı.',
  qs: [
    { q: 'Mektuptaki “Sevgili Dedeciğim” hitabından sonra hangi işaret kullanılmıştır?', a: 'Virgül', w: ['Nokta', 'Ünlem işareti', 'İki nokta'], ex: 'Hitaplardan sonra virgül konur.' },
    { q: '“23 Nisan’da” yazımında kesme işareti neden kullanılmıştır?', a: 'Tarihe gelen eki ayırmak için', w: ['Cümleyi bitirmek için', 'Soru sormak için', 'Sözü aktarmak için'], ex: 'Belirli bir tarih bildiren ay adlarına gelen ek kesmeyle ayrılır.' },
    { q: 'Defne mektubunda dedesine ne sordu?', a: 'Yazın gelip gelmeyeceğini', w: ['Şiiri sevip sevmediğini', 'Kaç yaşında olduğunu', 'Elbisenin rengini'], ex: '“Yazın bize gelecek misin?” diye sordu.' },
  ],
}
const DENEY: Metin = {
  t: 'Deney Günü',
  img: 'lab',
  text: 'Fen dersinde Dr. Aysel Hanım sınıfımıza konuk oldu. Masaya üç malzeme koydu: sirke, karbonat ve balon. Balonun kendiliğinden şiştiğini görünce hepimiz “Aaa!” diye bağırdık. Konuğumuz, deneyde olanları (gaz çıkışını) tahtaya çizerek açıkladı. Ben de o gün bilim insanı olmaya karar verdim.',
  qs: [
    { q: 'Metindeki “Dr.” kısaltmasının açılımı hangisidir?', a: 'Doktor', w: ['Doçent', 'Dernek', 'Direktör'], ex: 'Dr.: doktor.' },
    { q: '“Aaa!” sözünden sonra neden ünlem işareti kullanılmıştır?', a: 'Şaşkınlık bildirdiği için', w: ['Soru sorulduğu için', 'Örnek verildiği için', 'Söz yarım kaldığı için'], ex: 'Şaşkınlık, sevinç, korku bildiren sözlerden sonra ünlem konur.' },
    { q: 'Deney Günü metninde yay ayraç ne için kullanılmıştır?', a: 'Ek bir açıklama yapmak için', w: ['Konuşmayı aktarmak için', 'Sözcükleri sıralamak için', 'Cümleyi bitirmek için'], ex: 'Cümleye eklenen açıklamalar yay ayraç içine alınır.' },
  ],
}
const PARK: Metin = {
  t: 'Doğal Yaşam Parkı',
  img: 'giraffe',
  text: 'Geçen hafta İzmir’deki doğal yaşam parkını gezdik. Girişte kırk beş dakika sıra bekledik. Kardeşim zürafayı görünce “Boynu ne kadar da uzun!” dedi. Bakıcı, fillerin günde yüz elli kilogram ot yediğini söyledi. Parktan ayrılırken aklımda tek bir düşünce vardı: Yine gelmeliyiz...',
  qs: [
    { q: 'Metne göre girişte ne kadar sıra beklenmiştir?', a: 'Kırk beş dakika', w: ['On beş dakika', 'Yarım saat', 'Bir buçuk saat'], ex: '“Kırk beş” sayısı iki sözcük olarak ayrı yazılır.' },
    { q: 'Son cümlenin sonundaki üç nokta neyi gösterir?', a: 'Düşüncenin tamamlanmadığını', w: ['Bir soru sorulduğunu', 'Örnekler sıralandığını', 'Bir sözün aktarıldığını'], ex: 'Üç nokta, tamamlanmamış cümlelerin sonuna konur.' },
    { q: '“Boynu ne kadar da uzun!” cümlesi hangi duyguyu bildirir?', a: 'Şaşkınlık', w: ['Öfke', 'Üzüntü', 'Korku'], ex: 'Ünlem işareti burada şaşkınlığı gösterir.' },
  ],
}
const BUYUK5_Q: Q[] = [
  { q: 'Hangi cümlede büyük harflerin kullanımı doğrudur?', a: 'Kızılırmak, ülkemizin en uzun nehridir.', w: ['Yazın ağrı dağı’na tırmandık.', 'Teyzem konya’da yaşıyor.', 'Bu kitabı ayşe’den aldım.'], ex: 'Yer ve kişi adları büyük harfle başlar: Ağrı Dağı, Konya, Ayşe.' },
  { q: 'Hangi cümlede dil adının yazımı yanlıştır?', a: 'Yarın türkçe sınavımız var.', w: ['Kardeşim İngilizce öğreniyor.', 'Dedem Arapça biliyor.', 'Komşumuz Almanca konuşuyor.'], ex: 'Dil adları büyük harfle başlar: Türkçe.' },
  { q: 'Hangi cümlede kitap adı doğru yazılmıştır?', a: 'Dün Küçük Prens’i okudum.', w: ['Bugün pal sokağı çocukları’nı bitirdim.', 'Ablam şeker portakalı’nı sevdi.', 'Ona pinokyo kitabını verdim.'], ex: 'Kitap adlarının her sözcüğü büyük harfle başlar.' },
  { q: 'Hangi cümlede belirli bir tarihteki gün ve ay adı doğru yazılmıştır?', a: 'Okullar 9 Eylül Pazartesi açılacak.', w: ['Toplantı 3 mart salı günü yapılacak.', 'Sınav 12 Ocak cuma günü olacak.', 'Gezi 5 mayıs Perşembe günü.'], ex: 'Belirli bir tarih bildiren ay ve gün adları büyük harfle başlar.' },
  { q: 'Hangi cümlede gün adının yazımı yanlıştır?', a: 'Her Pazar dedemi ziyaret ederiz.', w: ['Maç cumartesi günü oynanacak.', 'Salı günleri resim kursuna giderim.', 'Tatil 1 Temmuz Cuma günü başlıyor.'], ex: 'Belirli bir tarih bildirmeyen gün adları küçük harfle yazılır: her pazar.' },
  { q: 'Hangi cümlede kurum adı doğru yazılmıştır?', a: 'Türk Dil Kurumunun sitesine baktım.', w: ['Ablam millî eğitim bakanlığında çalışıyor.', 'Dayım türk hava yollarında pilot.', 'Gezide kızılay binasını gördük.'], ex: 'Kurum adlarının her sözcüğü büyük harfle başlar.' },
  { q: 'Hangi cümlede gezegen adı doğru yazılmıştır?', a: 'Mars, Güneş’e Dünya’dan daha uzaktır.', w: ['Uzay aracı mars’a indi.', 'En büyük gezegen jüpiter’dir.', 'Halkalı gezegen satürn’dür.'], ex: 'Gezegen adları büyük harfle başlar.' },
  { q: 'Hangi cümlede büyük harf yanlışı yoktur?', a: 'Annem Rize’den çay getirdi.', w: ['Kedim tekir bugün çok yaramaz.', 'Tatilde van gölü’nü gördük.', 'Arkadaşım mehmet bana güldü.'], ex: 'Hayvanlara verilen adlar, yer adları ve kişi adları büyük harfle başlar.' },
]
const KISALT5_P: P[] = [
  ['TDK', 'Türk Dil Kurumu'],
  ['TBMM', 'Türkiye Büyük Millet Meclisi'],
  ['MEB', 'Millî Eğitim Bakanlığı'],
  ['kg', 'kilogram'],
  ['cm', 'santimetre'],
  ['km', 'kilometre'],
  ['Dr.', 'doktor'],
  ['vb.', 've benzeri'],
]
const YAZIM5_HIT = ['yanlış', 'şemsiye', 'sürpriz', 'meyve', 'kirpik', 'eczane', 'makine', 'pantolon']
const YAZIM5_WRONG = ['yalnış', 'şemşiye', 'süpriz', 'meyva', 'kiprik', 'ezcane', 'makina', 'pantalon']
const DEKI5_BINS: SortQ['bins'] = [
  { id: 'dogru', label: 'Doğru yazılmış', img: 'thumbsup', color: '#22c55e' },
  { id: 'yanlis', label: 'Yanlış yazılmış', img: 'thumbsdown', color: '#ef4444' },
]
const DEKI5_ITEMS: SortQ['items'] = [
  { label: 'Sen de bizimle gel.', bin: 'dogru' },
  { label: 'Evde kimse yoktu.', bin: 'dogru' },
  { label: 'Ödevini yaptın mı?', bin: 'dogru' },
  { label: 'Sokaktaki kediyi sevdim.', bin: 'dogru' },
  { label: 'O kadar güldük ki yorulduk.', bin: 'dogru' },
  { label: 'Kitap da defter de aldım.', bin: 'dogru' },
  { label: 'Ali’de bizimle geldi.', bin: 'yanlis' },
  { label: 'Okula geldinmi?', bin: 'yanlis' },
  { label: 'Duydumki taşınmışlar.', bin: 'yanlis' },
  { label: 'Çantam ev de kalmış.', bin: 'yanlis' },
  { label: 'Bahçede ki ağaç kurudu.', bin: 'yanlis' },
  { label: 'Hava soğukmu?', bin: 'yanlis' },
]
const NOKTA5_O: O[] = [
  { q: 'Parçaları sırala: tırnak işaretli cümleyi kur.', s: ['Ece,', '“Yarın', 'gelirim.”', 'dedi.'], ex: 'Aktarılan söz tırnak içine alınır: Ece, “Yarın gelirim.” dedi.' },
  { q: 'Parçaları sırala: iki noktalı cümleyi kur.', s: ['Markete gittim:', 'süt,', 'peynir ve', 'ekmek aldım.'], ex: 'İki noktadan sonra örnekler sıralanır; sıralananlar virgülle ayrılır.' },
  { q: 'Parçaları sırala: ünlemle biten cümleyi kur.', s: ['Dikkat et,', 'yerler', 'çok', 'kaygan!'], ex: 'Uyarı bildiren cümle ünlemle biter.' },
  { q: 'Parçaları sırala: soru cümlesini kur.', s: ['Öğretmen sordu:', '“Ödevini', 'yaptın', 'mı?”'], ex: 'Soru eki “mı” ayrı yazılır; cümle soru işaretiyle biter.' },
  { q: 'Parçaları sırala: hitapla başlayan cümleyi kur.', s: ['Sevgili Dedeciğim,', 'seni', 'çok', 'özledim.'], ex: 'Hitaptan sonra virgül konur.' },
  { q: 'Parçaları sırala: virgüllü cümleyi kur.', s: ['Bahçede', 'elma,', 'armut ve', 'kiraz ağaçları var.'], ex: 'Sıralanan sözcükler virgülle ayrılır; “ve”den önce virgül konmaz.' },
]
const SAYI5_TF: TF[] = [
  ['“Geldin mi?” cümlesinde soru eki ayrı yazılmıştır ve bu doğrudur.', true, 'Soru eki “mi” her zaman ayrı yazılır.'],
  ['Soru eki “mi” kendinden önceki sözcüğe bitişik yazılır.', false, 'Ayrı yazılır: Geldin mi? Güzel mi?'],
  ['“On beş” sayısı “onbeş” biçiminde bitişik yazılır.', false, 'Ayrı yazılır: on beş.'],
  ['Ölçü birimlerinin kısaltmalarında (kg, cm) nokta kullanılmaz.', true, '5 kg, 20 cm.'],
  ['“TDK’ye” yazımında ek, kısaltmanın okunuşuna göre getirilmiştir.', true, 'TDK “te-de-ke” diye okunur; ek “-ye” olur.'],
  ['“Evdeki kitap” söz grubunda “-ki” bitişik yazılmıştır ve bu doğrudur.', true, 'Ek olan “-ki” bitişik yazılır.'],
  ['“Sende gel.” cümlesinde “de” doğru yazılmıştır.', false, 'Bağlaç olan “de” ayrı yazılır: Sen de gel.'],
  ['Saat ve dakika “08.30” gibi nokta ile ayrılarak yazılabilir.', true, 'Saat ve dakika arasına nokta konur.'],
]

/* ---------- Ada 6 · Metinler ve Anlama ---------- */
const BALIKCI: Metin = {
  t: 'Yaşlı Balıkçı',
  img: 'fish',
  text: 'Yaşlı balıkçı her sabah gün doğmadan küçük kayığıyla denize açılırdı. O gün saatlerce beklediği hâlde oltasına tek balık vurmadı. Genç balıkçılar çoktan kıyıya dönmüştü. Yaşlı adam yerini değiştirmedi, sessizce beklemeyi sürdürdü. Akşama doğru kayığı balıkla dolunca gülümseyerek limana döndü.',
  qs: [
    { q: 'Yaşlı Balıkçı metninin ana fikri hangisidir?', a: 'Sabreden emeğinin karşılığını alır', w: ['Balık tutmak çok kolaydır', 'Genç balıkçılar daha ustadır', 'Deniz akşamları dalgalıdır'], ex: 'Balıkçı sabretti ve sonunda kayığı doldu.' },
    { q: 'Yaşlı Balıkçı metnine en uygun başka başlık hangisidir?', a: 'Sabrın Ödülü', w: ['Fırtınalı Gece', 'Limandaki Kediler', 'Kayıp Olta'], ex: 'Başlık, metnin ana fikriyle ilgili olmalıdır.' },
    { q: 'Olay günün hangi zamanında başlamaktadır?', a: 'Sabah, gün doğmadan', w: ['Öğle vakti', 'Gece yarısı', 'Akşamüstü'], ex: 'Zaman, hikâye unsurlarından biridir.' },
  ],
}
const DONUSUM: Metin = {
  t: 'Geri Dönüşüm',
  img: 'recycle',
  text: 'Kâğıt, cam, plastik ve metal atıklar yeniden kullanılabilir. Bu atıklar ayrı kutularda toplanır ve fabrikalarda işlenerek yeni ürünlere dönüştürülür. Atık kâğıtların geri dönüştürülmesi birçok ağacın kesilmesini önler. Böylece hem doğa korunur hem de enerji tasarrufu sağlanır. Geri dönüşüm, evde atıkları ayırmakla başlar.',
  qs: [
    { q: 'Geri Dönüşüm metninin konusu hangisidir?', a: 'Geri dönüşüm ve yararları', w: ['Fabrikaların çalışma saatleri', 'Ağaç türleri', 'Plastik oyuncaklar'], ex: 'Metin geri dönüşümün ne olduğunu ve yararlarını anlatır.' },
    { q: 'Geri Dönüşüm metninde hangi sorunun cevabı yoktur?', a: 'Geri dönüşüm kutuları ne renktir?', w: ['Hangi atıklar geri dönüştürülür?', 'Geri dönüşüm nerede başlar?', 'Geri dönüşümün yararı nedir?'], ex: 'Metinde kutuların rengi hakkında bilgi verilmemiştir.' },
    { q: 'Geri Dönüşüm metninin türü hangisidir?', a: 'Bilgilendirici metin', w: ['Masal', 'Fabl', 'Şiir'], ex: 'Bir konuda bilgi veren metinler bilgilendirici metinlerdir.' },
  ],
}
const UCURTMA: Metin = {
  t: 'Kayıp Uçurtma',
  img: 'kite',
  text: 'Nisan ayında bir pazar günü Can ile Ada tepede uçurtma uçuruyordu. Sert bir rüzgâr ipi kopardı ve uçurtma çam ağacının tepesine takıldı. Can ağlamaya başladı. Ada, “Üzülme, birlikte daha güzelini yaparız.” dedi. İki arkadaş o akşam renkli kâğıtlardan yeni bir uçurtma yaptı.',
  qs: [
    { q: 'Kayıp Uçurtma hikâyesinin kahramanları kimlerdir?', a: 'Can ile Ada', w: ['Can ile babası', 'Ada ile öğretmeni', 'Rüzgâr ile çam'], ex: 'Kahramanlar: Can ve Ada.' },
    { q: 'Hikâyedeki sorun nedir?', a: 'Uçurtmanın ağaca takılması', w: ['Yağmurun yağması', 'Kâğıtların bitmesi', 'Tepenin çok uzak olması'], ex: 'Rüzgâr ipi kopardı, uçurtma ağaca takıldı.' },
    { q: 'Ada’nın davranışı onun hangi özelliğini gösterir?', a: 'Anlayışlı ve yardımsever olduğunu', w: ['Kıskanç olduğunu', 'Sabırsız olduğunu', 'Unutkan olduğunu'], ex: 'Ada arkadaşını teselli etti ve ona yardım etti.' },
  ],
}
const BASLIK6_Q: Q[] = [
  { q: '“Ağaçlar olmasa nefes alamazdık; onları korumalıyız.” Bu sözün ana fikri nedir?', a: 'Ağaçları korumalıyız', w: ['Ağaçlar çok uzundur', 'Nefes almak zordur', 'Ormanda yürümeliyiz'], ex: 'Ana fikir, verilmek istenen mesajdır.' },
  { q: 'Kış uykusuna yatan hayvanları anlatan bir metne hangi başlık uygundur?', a: 'Kışın Uyuyanlar', w: ['Yaz Tatili', 'Denizin Dibi', 'Renkli Balonlar'], ex: 'Başlık metnin içeriğini yansıtmalıdır.' },
  { q: '“Annemin sesini, kokusunu çok özledim.” dizesindeki ana duygu nedir?', a: 'Özlem', w: ['Öfke', 'Korku', 'Kıskançlık'], ex: 'Dizede anneye duyulan özlem anlatılıyor.' },
  { q: 'Dişlerin nasıl fırçalanacağını adım adım anlatan metnin konusu nedir?', a: 'Diş bakımı', w: ['Diş hekimi olmak', 'Şekerli yiyecekler', 'Sabah kahvaltısı'], ex: 'Konu: metinde neyin anlatıldığı.' },
  { q: '“Bayrağım dalgalandıkça içim gururla doluyor.” dizesindeki ana duygu nedir?', a: 'Vatan sevgisi', w: ['Yalnızlık', 'Pişmanlık', 'Merak'], ex: 'Bayrağa duyulan gurur vatan sevgisini gösterir.' },
  { q: 'Bir metnin başlığı nasıl olmalıdır?', a: 'Metnin içeriğiyle ilgili', w: ['Çok uzun ve ayrıntılı', 'Metinle ilgisiz', 'Yalnızca tek harfli'], ex: 'Başlık kısa, ilgi çekici ve içerikle ilgili olmalıdır.' },
  { q: '“Kemal okuma yarışmasında birinci olunca çok sevindi.” cümlesinde anlatılan olay nedir?', a: 'Yarışmada birinci olmak', w: ['Okula geç kalmak', 'Kitap satın almak', 'Yarışmayı izlemek'], ex: 'Olay: Kemal’in yarışmada birinci olması.' },
  { q: 'Hikâyede olayların geliştiği ve merakın arttığı bölüm hangisidir?', a: 'Gelişme', w: ['Giriş', 'Sonuç', 'Başlık'], ex: 'Gelişme bölümünde olaylar ayrıntılı anlatılır.' },
]
const METIN6_BINS: SortQ['bins'] = [
  { id: 'hikaye', label: 'Hikâye cümlesi', img: 'openbook', color: '#f97316' },
  { id: 'bilgi', label: 'Bilgi cümlesi', img: 'bulb', color: '#3b82f6' },
]
const METIN6_ITEMS: SortQ['items'] = [
  { label: 'Kirpi korkuyla çalıya saklandı.', bin: 'hikaye' },
  { label: 'Ayşe o sabah okula geç kaldı.', bin: 'hikaye' },
  { label: 'Dev, köylülere el salladı.', bin: 'hikaye' },
  { label: 'Kaptan dümeni hızla çevirdi.', bin: 'hikaye' },
  { label: 'Çocuklar haritayı mağarada buldu.', bin: 'hikaye' },
  { label: 'Arılar altı bacaklıdır.', bin: 'bilgi' },
  { label: 'Su yüz derecede kaynar.', bin: 'bilgi' },
  { label: 'Balinalar memeli hayvanlardır.', bin: 'bilgi' },
  { label: 'Bir yıl on iki aydır.', bin: 'bilgi' },
  { label: 'Ay, Dünya’nın uydusudur.', bin: 'bilgi' },
]
const T6_O: O[] = [
  { q: 'Yaşlı Balıkçı: olayları oluş sırasına göre diz.', s: ['Balıkçı sabah denize açıldı', 'Saatlerce balık tutamadı', 'Sabırla beklemeyi sürdürdü', 'Kayığı balıkla doldu'], ex: 'Giriş, gelişme ve sonuç sırası.', img: 'fish' },
  { q: 'Kayıp Uçurtma: olayları oluş sırasına göre diz.', s: ['Can ile Ada uçurtma uçurdu', 'Rüzgâr ipi kopardı', 'Uçurtma ağaca takıldı', 'Yeni bir uçurtma yaptılar'], ex: 'Sorun ortaya çıktı ve arkadaşlıkla çözüldü.', img: 'kite' },
  { q: 'Kirpinin Dikenleri: olayları oluş sırasına göre diz.', s: ['Kirpi kendini yalnız hissediyordu', 'Tilki yuvaya yaklaştı', 'Kirpi yuvanın önünde kıvrıldı', 'Tavşanlar kirpiye teşekkür etti'], ex: 'Kirpinin dikenleri sonunda işe yaradı.', img: 'hedgehog' },
  { q: 'Geri dönüşümün aşamalarını sırala.', s: ['Atıklar evde ayrılır', 'Ayrı kutularda toplanır', 'Fabrikada işlenir', 'Yeni ürünlere dönüşür'], ex: 'Geri dönüşüm evde başlar, fabrikada tamamlanır.', img: 'recycle' },
  { q: 'Bir metnin bölümlerini sırala.', s: ['Başlık', 'Giriş', 'Gelişme', 'Sonuç'], ex: 'Metin başlıkla başlar; giriş, gelişme ve sonuçla sürer.' },
]
const MASAL6_HIT = ['konuşan ayna', 'uçan halı', 'yedi başlı dev', 'sihirli değnek', 'peri kızı', 'görünmez pelerin', 'dile gelen balık']
const MASAL6_WRONG = ['okul servisi', 'market arabası', 'cep telefonu', 'otobüs durağı', 'kütüphane kartı', 'diş fırçası', 'futbol topu']
const KAVRAM6_P: P[] = [
  ['Konu', 'Metinde anlatılan şey'],
  ['Ana fikir', 'Metnin verdiği mesaj'],
  ['Başlık', 'Metnin adı'],
  ['Kahraman', 'Olayı yaşayan kişi ya da varlık'],
  ['Yer', 'Olayın geçtiği mekân'],
  ['Zaman', 'Olayın geçtiği an'],
  ['Dize', 'Şiirin her satırı'],
  ['Ana duygu', 'Şiirde işlenen temel his'],
]
const UNSUR6_TF: TF[] = [
  ['Hikâyelerde yer, zaman ve kahramanlar bulunur.', true, 'Bunlar hikâye unsurlarıdır.'],
  ['Fablların kahramanları genellikle hayvanlardır.', true, 'Fabllarda hayvanlar insan gibi düşünür ve konuşur.'],
  ['Bir metnin başlığı metnin en sonunda yer alır.', false, 'Başlık metnin en başında yer alır.'],
  ['Şiirlerde ana fikir yerine çoğunlukla ana duygudan söz edilir.', true, 'Şiirde işlenen temel duygu ana duygudur.'],
  ['Sonuç bölümünde olay çözülür ve metin biter.', true, 'Metnin son bölümü sonuçtur.'],
  ['Haber yazıları hayal ürünü olayları anlatır.', false, 'Haber yazıları gerçek ve güncel olayları duyurur.'],
  ['Metinde açıkça yazmayan bir sonuca ipuçlarından ulaşmaya çıkarım denir.', true, 'Çıkarım yaparken metindeki ipuçlarından yararlanırız.'],
  ['Fıkralar çok uzun ve ağır bir dille yazılır.', false, 'Fıkralar kısa ve güldürücüdür.'],
]

/** Adalara eklenen yeni etkinlikler ve yenilenen oyun karışımları */
const EK: Record<string, { acts: Act[]; o1: Gen[]; o2: Gen[] }> = {
  t1: {
    acts: [
      { kind: 'okuma-sozcuk-2', title: 'Sözcük Avı', icon: 'teapot', total: T, meb: 'T.O.4.2.h', gen: oku(CAY, CINAR, KIR), ders: 'Üç yeni metin: sözcüklerin eş, zıt ve eş sesli anlamlarını metinde bul.', visual: img('teapot') },
      { kind: 'es-anlam-sec', title: 'Eş Anlamlısını Seç', icon: 'handshake', total: T, meb: 'T.O.4.2.h', gen: ch(ES1_Q), ders: 'Cümledeki sözcüğün yerine aynı anlama gelen başka bir sözcük koyabilir misin?', visual: img('handshake') },
      { kind: 'zit-hafiza', title: 'Zıt Anlam Kartları', icon: 'puzzle', total: 3, meb: 'T.O.4.2.h', gen: mem('Zıt anlamlı kartları eşleştir!', 'Anlamları birbirinin karşıtı olan sözcükler zıt anlamlıdır.', ZIT1_P), ders: 'Kartları çevir; zıt anlamlı sözcükleri eşleştir.', visual: img('puzzle') },
      { kind: 'es-sesli-balon', title: 'Eş Sesli Balonlar', icon: 'balloon', total: 4, meb: 'T.O.4.2.h', gen: pop('Eş seslisi olan sözcükleri patlat!', 'Bu sözcüklerin yazılışı aynı, anlamı farklı kullanımları vardır: yüz, çay, yaz, gül…', SESTES1_HIT, SESTES1_WRONG), ders: 'Bazı sözcüklerin yazılışı aynı, anlamı farklıdır: gül (çiçek) – gül (gülmek).', visual: img('balloon') },
      { kind: 'zit-var-mi', title: 'Zıttı Var mı?', icon: 'balance', total: 4, meb: 'T.O.4.2.h', gen: srt('Sözcükleri sepetlere ayır: zıt anlamlısı var mı?', 'Nitelik bildiren sözcüklerin çoğunun zıt anlamlısı vardır; varlık adlarının çoğunun yoktur.', ZITVAR1_BINS, ZITVAR1_ITEMS), ders: 'Her sözcüğün zıt anlamlısı yoktur. “Uzun”un zıttı “kısa”dır; “masa”nın zıttı yoktur.', visual: img('balance') },
      { kind: 'sozluk-sirasi', title: 'Sözlük Sırası', icon: 'books', total: T, meb: 'TODO-dogrula', gen: ord(ALFABE1_O), ders: 'Sözlükte sözcükler alfabetik sıradadır. İlk harfler aynıysa sonraki harflere bakılır.', points: ['a b c ç d e f g ğ h ı i j k l m n o ö p r s ş t u ü v y z'], visual: img('books') },
      { kind: 'sozcuk-dy', title: 'Sözcük Bilgisi', icon: 'thumbsup', total: T, meb: 'T.O.4.2.h', gen: tf(SOZCUK1_TF, 'openbook'), ders: 'Eş, zıt ve eş sesli sözcüklerle ilgili ifadeler doğru mu, yanlış mı?', visual: img('thumbsup') },
    ],
    o1: [ch(ZIT1_Q), tf(SESTES1_TF), oku(PAZAR, HAVUZ), ch(ES1_Q), tf(SOZCUK1_TF), oku(CAY, CINAR, KIR)],
    o2: [mem('Eş anlamlı kartları eşleştir!', 'Eş anlamlı sözcükler.', ES1_P), srt('Sözcük çiftlerini sepetlere ayır.', 'Eş ve zıt anlamlı çiftler.', CIFT1_BINS, CIFT1_ITEMS), pop('Eş seslisi olan sözcükleri patlat!', 'Eş sesli sözcükler.', SESTES1_HIT, SESTES1_WRONG), ord(ALFABE1_O), mt('Zıt anlamlı sözcükleri eşleştir.', 'Zıt anlamlı sözcükler.', ZIT1_P), srt('Zıt anlamlısı var mı?', 'Her sözcüğün zıt anlamlısı yoktur.', ZITVAR1_BINS, ZITVAR1_ITEMS)],
  },
  t2: {
    acts: [
      { kind: 'okuma-anlam-2', title: 'Sözün Derin Anlamı', icon: 'car', total: T, meb: 'T.O.4.3.d', gen: oku(ARABA, ORKESTRA, KOPYA), ders: 'Üç yeni metin: mecaz ve terim anlamlı sözleri metnin içinde yakala.', visual: img('car') },
      { kind: 'gercek-mecaz-sec', title: 'Hangi Anlamda?', icon: 'magnifier', total: T, meb: 'T.O.4.3.d', gen: ch(MECAZ2_Q), ders: 'Aynı sözcük bir cümlede gerçek, başka bir cümlede mecaz anlamda kullanılabilir.', visual: img('magnifier') },
      { kind: 'mecaz-esle', title: 'Mecazlı Sözler', icon: 'link', total: T, meb: 'T.O.4.3.d', gen: mt('Mecazlı sözü anlamıyla eşleştir.', 'Bu sözlerde sözcükler gerçek anlamından uzaklaşmıştır.', MECAZ2_P), ders: '“Eli açık” gerçekten eli açık demek değildir; cömert demektir.', visual: img('link') },
      { kind: 'mecaz-balon', title: 'Mecaz Balonları', icon: 'balloon', total: 4, meb: 'T.O.4.3.d', gen: pop('Mecaz anlamlı söz gruplarını patlat!', 'Tatlı dil, soğuk bakış, altın kalp… Bunlarda sözcükler mecaz anlamdadır.', MECAZ2_HIT, MECAZ2_WRONG), ders: '“Tatlı kurabiye” gerçek, “tatlı dil” mecaz anlamdadır.', visual: img('balloon') },
      { kind: 'terim-sepet', title: 'Terim Sepetleri', icon: 'basket', total: 4, meb: 'T.O.4.3.d', gen: srt('Terimleri ait oldukları alana göre ayır.', 'Her alanın kendine özgü terimleri vardır.', ALAN2_BINS, ALAN2_ITEMS), ders: 'Terimler bir alana özgüdür: çarpım matematiğin, melodi müziğin, penaltı sporun terimidir.', visual: img('basket') },
      { kind: 'olay-sirasi', title: 'Olay Sırası', icon: 'link', total: 5, meb: 'T.O.4.3.a', gen: ord(T2_O), ders: 'Okuduğun metinlerdeki olayları oluş sırasına göre diz.', visual: img('link') },
      { kind: 'terim-dy', title: 'Terim Bilgisi', icon: 'thumbsup', total: T, meb: 'T.O.4.3.d', gen: tf(TERIM2_TF, 'microscope'), ders: 'Sözcük terim olarak mı, gerçek anlamıyla mı kullanılmış?', visual: img('thumbsup') },
    ],
    o1: [ch(TERIM2_Q), tf(GM2_TF), oku(KOMSU, HARITA), ch(MECAZ2_Q), tf(TERIM2_TF), oku(ARABA, ORKESTRA, KOPYA)],
    o2: [srt('Cümleleri sepetlere ayır.', 'Gerçek ve mecaz anlam.', GM2_BINS, GM2_ITEMS), mt('Terimi alanıyla eşleştir.', 'Her terim bir alana aittir.', TERIM2_P), pop('Mecaz anlamlı söz gruplarını patlat!', 'Mecaz anlamlı sözler.', MECAZ2_HIT, MECAZ2_WRONG), ord(T2_O), mem('Mecazlı sözü anlamıyla eşleştir!', 'Mecazlı sözler.', MECAZ2_P), srt('Terimleri alanlarına ayır.', 'Matematik, müzik ve spor terimleri.', ALAN2_BINS, ALAN2_ITEMS)],
  },
  t3: {
    acts: [
      { kind: 'okuma-deyim-2', title: 'Metinde Deyim Avı', icon: 'housegarden', total: T, meb: 'T.K.4.2.o', gen: oku(ARSA, SINAV, LEYLA), ders: 'Üç yeni metin: deyim ve atasözlerinin metne kattığı anlamı bul.', visual: img('housegarden') },
      { kind: 'deyim-sec', title: 'Duruma Uygun Deyim', icon: 'target', total: T, meb: 'T.K.4.3.f', gen: ch(DEYIM3_Q), ders: 'Her durumu en iyi anlatan bir deyim vardır. Durumu oku, uygun deyimi seç.', visual: img('target') },
      { kind: 'atasozu-tamamla', title: 'Atasözünü Tamamla', icon: 'link', total: T, meb: 'T.K.4.3.g', gen: mt('Atasözünün başını sonuyla eşleştir.', 'Atasözleri kalıplaşmıştır; sözcükleri değişmez.', TAMAM3_P), ders: 'Atasözleri kalıplaşmış sözlerdir. Başını gör, sonunu getir.', visual: img('link') },
      { kind: 'deyim-balon', title: 'Deyim Balonları', icon: 'balloon', total: 4, meb: 'T.K.4.2.o', gen: pop('Deyim olan sözleri patlat!', 'Deyimler gerçek anlamından uzaklaşmış kalıp sözlerdir.', DEYIM3_HIT, DEYIM3_WRONG), ders: '“Eve girmek” deyim değildir; “göze girmek” (beğeni kazanmak) deyimdir.', visual: img('balloon') },
      { kind: 'atasozu-konu', title: 'Atasözünün Konusu', icon: 'basket', total: 4, meb: 'T.K.4.2.ö', gen: srt('Atasözlerini konularına göre ayır.', 'Atasözleri çalışkanlık, dostluk, tutumluluk gibi konularda öğüt verir.', KONU3_BINS, KONU3_ITEMS), ders: 'Her atasözü bir konuda öğüt verir. Atasözünü oku, konusunu bul.', visual: img('basket') },
      { kind: 'olay-sirasi', title: 'Olay Sırası', icon: 'link', total: 5, meb: 'T.O.4.3.a', gen: ord(T3_O), ders: 'Okuduğun metinlerdeki olayları oluş sırasına göre diz.', visual: img('link') },
      { kind: 'atasozu-dy', title: 'Söz Bilgisi', icon: 'thumbsup', total: T, meb: 'T.K.4.2.ö', gen: tf(ATA3_TF, 'oldwoman'), ders: 'Deyim ve atasözlerinin anlamları doğru verilmiş mi?', visual: img('thumbsup') },
    ],
    o1: [ch(ATA3_Q), tf(DA3_TF), oku(KUMBARA, SAHNE), ch(DEYIM3_Q), tf(ATA3_TF), oku(ARSA, SINAV, LEYLA)],
    o2: [mem('Deyimi anlamıyla eşleştir!', 'Deyimler ve anlamları.', DEYIM3_P), srt('Sözleri sepetlere ayır.', 'Deyim ve atasözleri.', DA3_BINS, DA3_ITEMS), pop('Deyim olan sözleri patlat!', 'Deyimler.', DEYIM3_HIT, DEYIM3_WRONG), ord(T3_O), mt('Atasözünün başını sonuyla eşleştir.', 'Atasözleri.', TAMAM3_P), srt('Atasözlerini konularına göre ayır.', 'Atasözlerinin konuları.', KONU3_BINS, KONU3_ITEMS)],
  },
  t4: {
    acts: [
      { kind: 'okuma-cumle-2', title: 'Amaç, Koşul, Görüş', icon: 'cookie', total: T, meb: 'T.O.4.2.e', gen: oku(KERMES, KARDELEN, TUR), ders: 'Üç yeni metin: amaç, koşul, kişisel görüş ve 5N1K sorularının cevaplarını bul.', visual: img('cookie') },
      { kind: 'amac-kosul', title: 'Amaç mı, Koşul mu?', icon: 'target', total: T, meb: 'T.Y.4.2.j', gen: ch(AMAC4_Q), ders: 'Amaç: bir iş hangi hedefle yapılıyor? Koşul: bir işin olması neye bağlı?', points: ['için, amacıyla, üzere → amaç', '-se / -sa → koşul'], visual: img('target') },
      { kind: 'soru-cevap', title: '5N1K Eşleştir', icon: 'magnifier', total: T, meb: 'T.O.4.3.a', gen: mt('“Dün sabah Elif, sınava hazırlanmak için kütüphanede sessizce ders çalıştı.” Soruyu cevabıyla eşleştir.', '5N1K soruları: ne, nerede, ne zaman, nasıl, neden, kim.', SORU4_P), ders: 'Bir cümle birçok soruya cevap verebilir: kim, ne zaman, nerede, nasıl, neden?', visual: img('magnifier') },
      { kind: 'benzetme-balon', title: 'Benzetme Balonları', icon: 'balloon', total: 4, meb: 'T.Y.4.2.t', gen: pop('Benzetme yapılan sözleri patlat!', 'Benzetmede bir varlık, “gibi” sözüyle başka bir varlığa benzetilir.', BENZET4_HIT, BENZET4_WRONG), ders: 'Benzetme: “pamuk gibi eller”. Eller yumuşaklığıyla pamuğa benzetilmiştir.', visual: img('balloon') },
      { kind: 'oznel-nesnel', title: 'Öznel mi, Nesnel mi?', icon: 'scale', total: 4, meb: 'TODO-dogrula', gen: srt('Cümleleri sepetlere ayır.', 'Nesnel yargı kanıtlanabilir; öznel yargı kişiden kişiye değişir.', OZNEL4_BINS, OZNEL4_ITEMS), ders: 'Nesnel: herkes için aynı, kanıtlanabilir. Öznel: kişinin beğenisine, görüşüne bağlı.', visual: img('scale') },
      { kind: 'olay-sirasi', title: 'Neden–Sonuç Sırası', icon: 'link', total: 5, meb: 'T.O.4.3.a', gen: ord(T4_O), ders: 'Olayları oluş sırasına göre diz: önce neden, sonra sonuç.', visual: img('link') },
      { kind: 'oznel-dy', title: 'Cümle Bilgisi', icon: 'thumbsup', total: T, meb: 'T.Y.4.2.j', gen: tf(OZNEL4_TF, 'scale'), ders: 'Öznel–nesnel, amaç ve koşul cümleleriyle ilgili ifadeleri değerlendir.', visual: img('thumbsup') },
    ],
    o1: [ch(CUMLE4_Q), tf(CUMLE4_TF), oku(SERVIS, FIDAN), ch(AMAC4_Q), tf(OZNEL4_TF), oku(KERMES, KARDELEN, TUR)],
    o2: [mem('Neden ve sonuç kartlarını eşleştir!', 'Neden–sonuç çiftleri.', NEDEN4_P), srt('Cümleleri sepetlere ayır.', 'Gerçek ve hayal ürünü cümleler.', HAYAL4_BINS, HAYAL4_ITEMS), pop('Benzetme yapılan sözleri patlat!', 'Benzetmeler.', BENZET4_HIT, BENZET4_WRONG), ord(T4_O), srt('Cümleleri sepetlere ayır.', 'Öznel ve nesnel cümleler.', OZNEL4_BINS, OZNEL4_ITEMS)],
  },
  t5: {
    acts: [
      { kind: 'okuma-isaret-2', title: 'İşaretlerin İzinde', icon: 'scroll', total: T, meb: 'T.O.4.3.g', gen: oku(MEKTUP, DENEY, PARK), ders: 'Üç yeni metin: noktalama işaretleri ve kısaltmalar metinde ne işe yarıyor?', visual: img('scroll') },
      { kind: 'buyuk-harf', title: 'Büyük Harf Avcısı', icon: 'abc', total: T, meb: 'T.Y.4.3.d', gen: ch(BUYUK5_Q), ders: 'Kişi, yer, dil, kurum, kitap ve gezegen adları büyük harfle başlar. Belirli tarihlerdeki ay ve gün adları da büyük yazılır.', points: ['Türkçe, Konya, Ağrı Dağı', '9 Eylül Pazartesi', 'her pazar (küçük)'], visual: img('abc') },
      { kind: 'kisaltma', title: 'Kısaltma Kartları', icon: 'puzzle', total: 3, meb: 'T.Y.4.3.d', gen: mem('Kısaltmayı açılımıyla eşleştir!', 'Kısaltmalar uzun adları kısa yazmamızı sağlar.', KISALT5_P), ders: 'TDK: Türk Dil Kurumu, kg: kilogram, vb.: ve benzeri. Kartları eşleştir.', visual: img('puzzle') },
      { kind: 'dogru-yazim-balon', title: 'Doğru Yazılanlar', icon: 'balloon', total: 4, meb: 'T.Y.4.3.d', gen: pop('Doğru yazılmış sözcükleri patlat!', 'Doğruları: yanlış, şemsiye, sürpriz, meyve, kirpik, eczane, makine, pantolon.', YAZIM5_HIT, YAZIM5_WRONG), ders: 'Bazı sözcüklerin yazımı sık karıştırılır: yanlış, sürpriz, eczane, makine.', visual: img('balloon') },
      { kind: 'de-ki-mi', title: 'de, ki, mi Sepeti', icon: 'basket', total: 4, meb: 'T.Y.4.3.d', gen: srt('Cümleleri sepetlere ayır: yazımı doğru mu?', 'Bağlaç olan “de” ve “ki” ile soru eki “mi” ayrı yazılır; ek olan “-de” ve “-ki” bitişik yazılır.', DEKI5_BINS, DEKI5_ITEMS), ders: 'Bağlaç “de/ki” ve soru eki “mi” ayrı; ek olan “-de” (evde) ve “-ki” (evdeki) bitişik yazılır.', points: ['Sen de gel.', 'Evde kaldı.', 'Geldin mi?'], visual: img('basket') },
      { kind: 'cumle-kur', title: 'İşaretli Cümle Kur', icon: 'train', total: T, meb: 'T.Y.4.3.e', gen: ord(NOKTA5_O), ders: 'Parçaları doğru sıraya diz. Büyük harf ve noktalama işaretleri sana yol gösterir.', visual: img('train') },
      { kind: 'yazim-dy', title: 'Yazım Bilgisi', icon: 'thumbsup', total: T, meb: 'T.Y.4.3.d', gen: tf(SAYI5_TF, 'memo'), ders: 'Sayıların, kısaltmaların ve “mi, de, ki”nin yazımıyla ilgili ifadeleri değerlendir.', visual: img('thumbsup') },
    ],
    o1: [ch(YAZIM5_Q), tf(YAZIM5_TF), oku(MUZE, KART), ch(BUYUK5_Q), tf(SAYI5_TF), oku(MEKTUP, DENEY, PARK)],
    o2: [mem('İşareti göreviyle eşleştir!', 'Noktalama işaretleri ve görevleri.', NOKTA5_P), srt('Cümleleri sonuna gelecek işarete göre ayır.', 'Nokta, soru işareti, ünlem.', SON5_BINS, SON5_ITEMS), pop('Doğru yazılmış sözcükleri patlat!', 'Doğru yazılan sözcükler.', YAZIM5_HIT, YAZIM5_WRONG), ord(NOKTA5_O), mt('Kısaltmayı açılımıyla eşleştir.', 'Kısaltmalar.', KISALT5_P), srt('Yazımı doğru mu?', 'de, ki, mi yazımı.', DEKI5_BINS, DEKI5_ITEMS)],
  },
  t6: {
    acts: [
      { kind: 'okuma-metin-2', title: 'Başlık, Konu, Kahraman', icon: 'fish', total: T, meb: 'T.O.4.3.a', gen: oku(BALIKCI, DONUSUM, UCURTMA), ders: 'Üç yeni metin: başlık, konu, ana fikir ve hikâye unsurlarını bul.', visual: img('fish') },
      { kind: 'ana-fikir', title: 'Ana Fikir ve Başlık', icon: 'bulb', total: T, meb: 'T.O.4.3.c', gen: ch(BASLIK6_Q), ders: 'Konu: metin neyi anlatıyor? Ana fikir: ne mesaj veriyor? Başlık: metne en uygun ad.', visual: img('bulb') },
      { kind: 'kavram-esle', title: 'Metin Kavramları', icon: 'link', total: T, meb: 'T.O.4.3.b', gen: mt('Kavramı açıklamasıyla eşleştir.', 'Konu, ana fikir, başlık, kahraman, yer, zaman…', KAVRAM6_P), ders: 'Metinleri incelerken kullandığımız kavramları hatırla.', visual: img('link') },
      { kind: 'masal-balon', title: 'Masal Balonları', icon: 'balloon', total: 4, meb: 'T.O.4.2.ğ', gen: pop('Masallarda görülen olağanüstü ögeleri patlat!', 'Masallarda konuşan ayna, uçan halı, dev gibi olağanüstü ögeler bulunur.', MASAL6_HIT, MASAL6_WRONG), ders: 'Masallarda gerçek hayatta olmayan, olağanüstü varlıklar ve nesneler bulunur.', visual: img('balloon') },
      { kind: 'cumle-turu', title: 'Hikâye mi, Bilgi mi?', icon: 'basket', total: 4, meb: 'T.O.4.2.ğ', gen: srt('Cümleleri sepetlere ayır.', 'Hikâye cümlesi bir olay anlatır; bilgi cümlesi bir gerçeği açıklar.', METIN6_BINS, METIN6_ITEMS), ders: 'Hikâye edici metinler olay anlatır; bilgilendirici metinler bilgi verir.', visual: img('basket') },
      { kind: 'olay-sirasi', title: 'Giriş, Gelişme, Sonuç', icon: 'link', total: 5, meb: 'T.O.4.3.a', gen: ord(T6_O), ders: 'Olayları oluş sırasına göre diz: giriş, gelişme, sonuç.', visual: img('link') },
      { kind: 'unsur-dy', title: 'Metin Bilgisi Testi', icon: 'thumbsup', total: T, meb: 'T.O.4.3.a', gen: tf(UNSUR6_TF, 'book'), ders: 'Hikâye unsurları ve metin türleriyle ilgili ifadeleri değerlendir.', visual: img('thumbsup') },
    ],
    o1: [ch(TUR6_Q), tf(METIN6_TF), oku(KIRPI, ARILAR), ch(BASLIK6_Q), tf(UNSUR6_TF), oku(BALIKCI, DONUSUM, UCURTMA)],
    o2: [mt('Metin türünü özelliğiyle eşleştir.', 'Metin türleri ve özellikleri.', TUR6_P), srt('Sözleri cevap verdikleri soruya göre ayır.', 'Kim, nerede, ne zaman?', SORU6_BINS, SORU6_ITEMS), pop('Masal ögelerini patlat!', 'Olağanüstü masal ögeleri.', MASAL6_HIT, MASAL6_WRONG), ord(T6_O), mem('Kavramı açıklamasıyla eşleştir!', 'Metin kavramları.', KAVRAM6_P), srt('Cümleleri sepetlere ayır.', 'Hikâye ve bilgi cümleleri.', METIN6_BINS, METIN6_ITEMS)],
  },
}
for (const t of TR4_ADALAR) {
  const ek = EK[t.id]
  if (!ek) continue
  const oyunlar = t.acts.filter((a) => a.oyun)
  if (oyunlar[0]) oyunlar[0].gen = karma(...ek.o1)
  if (oyunlar[1]) oyunlar[1].gen = karma(...ek.o2)
  t.acts = [...t.acts.filter((a) => !a.oyun), ...ek.acts, ...oyunlar]
}
