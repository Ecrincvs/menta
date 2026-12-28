/**
 * MENTA LAB — 20 deneyin verisi (her sınıftan 5). Simülasyonlar: src/lab/deneyler/, akış: DeneyScreen.tsx.
 * `meb`: docs/meb/ içindeki program metninden doğrulanan kodlar. Konu o sınıfın programında geçmiyorsa boş bırakılır
 * ve `mebNot` ile açıklanır (kod uydurulmaz).
 * Sıra önemlidir: ücretsiz pakette her sınıfın ilk 4 deneyi açıktır (src/odeme/kural.ts).
 */
import type { Grade } from '../content/types'

export type Renk = 'sari' | 'mavi' | 'yesil' | 'turuncu' | 'mor' | 'altin'

export interface Deney {
  no: number
  id: string
  sinif: Grade
  ad: string
  renk: Renk
  arka: 'lab' | 'meadow' | 'park' | 'town'
  /** Menta'nın adım adım yönergeleri; hepsi bitince sonuç açılır */
  adimlar: string[]
  neden: { baslik: string; metin: string; maddeler: string[] }
  /** evde denemek isteyen için güvenlik notu */
  evde: string
  meb: string[]
  mebNot?: string
}

/** Kayıtlarda kullanılan kimlik (yıldız, ilerleme, paket kuralı) */
export const deneyKaydi = (id: string) => `lab-${id}`

export const DENEYLER: Deney[] = [
  /* ------------------------------------------------ 1. sınıf */
  {
    no: 1, id: 'fasulye', sinif: 1, ad: 'Fasulye Çimlendirme', renk: 'sari', arka: 'meadow',
    adimlar: ['Pamuğu kavanoza koy.', 'Fasulyeleri pamuğun üstüne bırak.', 'Suyu dök.', 'Güneş ışığını yaklaştır.', 'Deneyi başlat ve 14 günü izle.'],
    neden: { baslik: 'Tohum nasıl uyandı?', metin: 'Fasulye suyu içti ve şişti. Ilık havada önce kökü, sonra gövdesi çıktı.', maddeler: ['Tohum filizlenmek için su, hava ve sıcaklık ister.', 'Yaprakları çıkınca ışığa da ihtiyaç duyar.', 'Önce kök aşağı, sonra gövde yukarı uzar.'] },
    evde: 'Evde ıslak pamukla deneyebilirsin. Cam kavanozu bir büyüğün tutsun.',
    meb: ['HB.1.5.1'],
  },
  {
    no: 2, id: 'yuzme', sinif: 1, ad: 'Suda Yüzenler ve Batanlar', renk: 'sari', arka: 'lab',
    adimlar: ['Eşyaları birer birer suya bırak.', 'Batan 3 eşyaya dokun.'],
    neden: { baslik: 'Neden bazıları battı?', metin: 'Büyük olan batar, küçük olan yüzer diye bir kural yok! Kocaman tahta blok yüzdü, küçücük para battı.', maddeler: ['Taş, anahtar ve para aynı büyüklükteki sudan ağırdır; batar.', 'Tahta blok ve yaprak aynı büyüklükteki sudan hafiftir; yüzer.', 'Topun ve ördeğin içinde hava vardır, onlar da yüzer.'] },
    evde: 'Bir kap suyla deneyebilirsin. Su dolu kabın başında bir büyüğün olsun.',
    meb: ['HB.1.6.1'], mebNot: 'Yüzme ve batma 1. sınıf programında ayrı konu değildir; “bilimle ilgili merak ettiklerini sorma” içinde zenginleştirme.',
  },
  {
    no: 3, id: 'renkler', sinif: 1, ad: 'Renklerin Karışımı', renk: 'sari', arka: 'lab',
    adimlar: ['Sarı ve maviyi karıştır, yeşili bul.', 'Turuncu yap.', 'Mor yap.'],
    neden: { baslik: 'Yeni renkler nereden geldi?', metin: 'Kırmızı, sarı ve mavi ana renklerdir. İkisini karıştırınca yepyeni bir renk olur.', maddeler: ['Sarı + mavi = yeşil', 'Kırmızı + sarı = turuncu', 'Kırmızı + mavi = mor'] },
    evde: 'Sulu boyayla deneyebilirsin. Üstüne eski bir tişört giy!',
    meb: ['HB.1.6.3'], mebNot: 'Renk karışımı Görsel Sanatlar konusudur; burada “sanatla ilgili merak ettiklerini sorma” içinde yer alır.',
  },
  {
    no: 4, id: 'besinler', sinif: 1, ad: 'Sağlıklı Besin Sepeti', renk: 'sari', arka: 'park',
    adimlar: ['Besinleri incele, doğru sepete taşı.', 'Tepside kalan besinleri de yerleştir.'],
    neden: { baslik: 'Neden bazılarını az yemeliyiz?', metin: 'Meyve, sebze, süt ve yumurta büyümemize yardım eder. Çok şekerli ve çok yağlı yiyecekler ise her gün yenmez.', maddeler: ['Meyve ve sebzedeki vitaminler sağlıklı kalmamıza yardım eder.', 'Süt ve yumurta büyümeye yardım eder.', 'Çok şeker dişlerimizi çürütebilir.'] },
    evde: 'Bugün tabağında kaç farklı renkte sebze ve meyve var? Say!',
    meb: ['HB.1.2.1'],
  },
  {
    no: 5, id: 'trafik', sinif: 1, ad: 'Trafik Işıkları ve Güvenli Geçiş', renk: 'sari', arka: 'town',
    adimlar: ['Yaya ışığı kırmızı: dur ve bekle.', 'Işık yeşil olunca geçmeye hazırlan.', 'Yola bak: önce sola, sonra sağa, sonra yine sola.', 'Yol güvenli. Çocuğu yaya geçidinden karşıya geçir!'],
    neden: { baslik: 'Neden bekledik ve baktık?', metin: 'Araçlar hemen duramaz. Kırmızıda bekler, yeşilde yola bakıp yürürsek güvende oluruz.', maddeler: ['Karşıya yaya geçidinden geçeriz.', 'Kırmızıda dururuz, yeşilde geçeriz.', 'Yeşil yansa bile önce sola, sağa ve yine sola bakarız.'] },
    evde: 'Karşıdan karşıya geçerken bir büyüğünün elini tut.',
    meb: ['HB.1.2.3'],
  },
  /* ------------------------------------------------ 2. sınıf */
  {
    no: 6, id: 'gizemli-kutu', sinif: 2, ad: 'Duyu Organları (Gizemli Kutu)', renk: 'mavi', arka: 'lab',
    adimlar: ['Kutu sallanınca “çın çın” diyor! Duyunu seç, nesneyi bul.', 'Kutudan mis gibi bir koku geliyor. Duyunu seç, nesneyi bul.', 'Büyüğün kutudan temiz bir dilim uzattı: ekşi mi, tatlı mı?', 'Kutunun deliğinden dokun: yumuşak mı, sert mi?', 'Kapağı açıyoruz! Renkleri hangi organla görürsün?'],
    neden: { baslik: 'Kutunun sırrını nasıl çözdük?', metin: 'Beş duyu organımız bize çevremizi tanıtır. Biri yetmezse öbürü yardım eder.', maddeler: ['Göz görür, kulak duyar, burun koku alır.', 'Dil tat alır, deri dokunduğunu hisseder.', 'Bilmediğimiz bir şeyi asla tadına bakarak anlamaya çalışmayız.'] },
    evde: 'Bir büyüğün kutuya güvenli eşyalar koysun, sen dokunarak bul.',
    meb: ['HB.2.2.1'], mebNot: 'Duyu organları için ayrı bir 2. sınıf çıktısı yoktur; sağlıklı büyüme konusuna bağlandı.',
  },
  {
    no: 7, id: 'mevsimler', sinif: 2, ad: 'Mevsimler ve Giyinme', renk: 'mavi', arka: 'park',
    adimlar: ['Eşyaları incele, uygun mevsimin valizine koy.', 'Bir valiz hazır! Sıradaki mevsime geç.', 'İki valiz kaldı. Hangi eşya hangi mevsimin?', 'Son valiz! Kalan eşyaları yerleştir.'],
    neden: { baslik: 'Neden her mevsime ayrı valiz?', metin: 'Her mevsimin havası başkadır. Doğru giyinince üşümez, ıslanmaz ve terlemeyiz.', maddeler: ['Kışın kalın kıyafet vücudumuzun ısısını korur.', 'Yağmurluk suyu geçirmez.', 'Yazın ince kıyafet bizi serin tutar.'] },
    evde: 'Yarın sabah pencereden havaya bak ve kıyafetini kendin seç.',
    meb: ['HB.2.5.1'],
  },
  {
    no: 8, id: 'geri-donusum', sinif: 2, ad: 'Geri Dönüşüm Ayrıştırma', renk: 'yesil', arka: 'park',
    adimlar: ['Atıkları kutulara ayır, ilk kutuyu tamamla.', 'İkinci kutuyu tamamla.', 'Üçüncü kutuyu tamamla.', 'Son kutuyu da tamamla.'],
    neden: { baslik: 'Ayırmak neden önemli?', metin: 'Ayrılan atıklar fabrikada yeniden eşya olur. Böylece daha az ağaç kesilir, daha az çöp çıkar.', maddeler: ['Mavi: kâğıt · Sarı: plastik', 'Yeşil: cam · Gri: metal', 'Karışık çöpü geri dönüştürmek çok zordur.'] },
    evde: 'Kırık camı kendin toplama, bir büyüğüne haber ver.',
    meb: ['HB.1.5.4'], mebNot: 'Atık sınıflandırma programda 1. sınıf (HB.1.5.4) ve 3. sınıf (FB.3.4.3) konusudur; 2. sınıfta tekrar.',
  },
  {
    no: 9, id: 'pusula', sinif: 2, ad: 'Pusula ve Ülkelerle Yön Bulma', renk: 'yesil', arka: 'meadow',
    adimlar: ['Pusulayı döndür, gösterdiği yöndeki ülkeyi seç.', 'Güneyi ve batıyı bul.', 'Şimdi ara yönler: kuzeydoğu ve güneydoğu.', 'Son iki yön: güneybatı ve kuzeybatı.'],
    neden: { baslik: 'Pusula yönü nasıl biliyor?', metin: 'Dünya kocaman bir mıknatıs gibidir. Gerçek pusulanın iğnesi de küçük bir mıknatıstır ve hep kuzeyi gösterir.', maddeler: ['Yüzünü kuzeye dön: sağın doğu, solun batı, arkan güneydir.', 'Güneş doğudan doğar, batıdan batar.', 'Ara yön, iki ana yönün arasındadır: kuzeydoğu, kuzey ile doğunun arasıdır.'] },
    evde: 'Güneş’e doğrudan bakma, gözlerine zarar verir.',
    meb: ['HB.2.5.2'], mebNot: 'Program doğadan yararlanarak yön bulmayı ister; pusula, ara yönler ve çevremizdeki ülkeler zenginleştirmedir.',
  },
  {
    no: 10, id: 'dogal-yapay', sinif: 2, ad: 'Doğal ve Yapay Çevre', renk: 'yesil', arka: 'park',
    adimlar: ['Varlıkları doğru çevreye yerleştir.', 'Yarısı tamam! Kalanları da yerleştir.'],
    neden: { baslik: 'Farkı nasıl bulduk?', metin: 'Kendiliğinden var olanlar doğal çevreyi, insanların yaptıkları yapay çevreyi oluşturur.', maddeler: ['Şelale, dağ, orman ve mağara doğaldır.', 'Apartman, köprü, oyun parkı ve karayolu yapaydır.', 'Yapay çevreyi kurarken doğayı korumalıyız.'] },
    evde: 'Pencereden bak: üç doğal, üç yapay varlık bul.',
    meb: ['HB.2.4.1'], mebNot: 'Program doğal güzellikleri ve tarihî mekânları belirlemeyi ister; doğal ve yapay ayrımı buna hazırlıktır.',
  },
  /* ------------------------------------------------ 3. sınıf */
  {
    no: 11, id: 'tatlar', sinif: 3, ad: 'Tat Alma Duyumuz', renk: 'turuncu', arka: 'lab',
    adimlar: ['Besinleri dildeki tat bölgelerine yerleştir.', 'Yarısı tamam! Kalan besinleri de yerleştir.'],
    neden: { baslik: 'Tadı kim anladı?', metin: 'Dilimizde küçük tat tomurcukları vardır. Tatları beynimiz anlar, burnumuz da ona yardım eder.', maddeler: ['Bölgeler tatları tanımamız içindi. Aslında dilin her yeri bütün tatları alabilir.', 'Tatlı, ekşi, tuzlu ve acı temel tatlardandır. Biberin yakması ise tat değil, bir histir.', 'Burnumuz tıkalıyken yemeklerin lezzeti azalır.'] },
    evde: 'Yalnızca bir büyüğünün verdiği yiyecekleri tat. Alerjin varsa söyle.',
    meb: ['FB.3.2.2'], mebNot: 'Program canlıların çevrelerini farklı yollarla algılamasını ister; insanın tat alması buna örnektir.',
  },
  {
    no: 12, id: 'itme-cekme', sinif: 3, ad: 'İtme ve Çekme Kuvveti', renk: 'turuncu', arka: 'park',
    adimlar: ['Arabaya bir ağırlık ekle.', 'Yayı it! Araba ne kadar gidecek?', 'Şimdi ipi çek. Dinamometre kuvveti gösterir.', 'Kuvveti değiştir, yeniden dene. Yol değişti mi?'],
    neden: { baslik: 'Araba neden hareket etti?', metin: 'İtme ve çekme birer kuvvettir. Kuvvet, duran bir cismi hareket ettirebilir.', maddeler: ['İtince cisim bizden uzaklaşır, çekince bize yaklaşır.', 'Kuvvet büyüdükçe araba daha uzağa gitti.', 'Kuvvet bir cismi durdurabilir, yönünü ya da şeklini de değiştirebilir.'] },
    evde: 'Oyuncak arabanla dene. Kapı ve çekmecede parmaklarına dikkat et.',
    meb: ['FB.3.5.1', 'FB.3.5.2'], mebNot: 'Program itme ve çekmeyi ister; dinamometre ve newton ile ölçme zenginleştirmedir.',
  },
  {
    no: 13, id: 'haller', sinif: 3, ad: 'Maddenin Hâlleri (Isı Etkisi)', renk: 'mavi', arka: 'lab',
    adimlar: ['Buz küplerini incele.', 'Isıtıcıyı aç, buzu erit ve suyu dök.', 'Suyu 100 dereceye kadar ısıt, buharı izle.', 'Termometre değerlerini kaydet.'],
    neden: { baslik: 'Su nasıl kılık değiştirdi?', metin: 'Buz, su ve su buharı aynı maddedir. Isı alınca ya da verince hâl değiştirir.', maddeler: ['Buz katı, su sıvı, su buharı gazdır.', 'Buz 0 derecede erir, su yaklaşık 100 derecede kaynar.', 'Buhar soğuyunca su, su soğuyunca buz olur.'] },
    evde: 'Ocak ve sıcak suyla ASLA yalnız deneme. Buzun erimesini tabakta izleyebilirsin.',
    meb: ['FB.3.4.1'], mebNot: 'Hâller 3. sınıf (FB.3.4.1), hâl değişimi 4. sınıf (FB.4.4.1) çıktısıdır; burada ön hazırlık.',
  },
  {
    no: 14, id: 'bardak-telefon', sinif: 3, ad: 'Sesin Kaynağı ve Yayılması', renk: 'mor', arka: 'park',
    adimlar: ['Diyapazona vur, titreşimi gör.', 'Masanın sesini dinle: ses katıda yayılır.', 'Suda taşları vur: ses sıvıda yayılır.', 'Fanusun havasını boşalt: ses gazda yayılır.'],
    neden: { baslik: 'Ses nasıl oluşur, nasıl yayılır?', metin: 'Bir cisim titreşince ses çıkarır. Titreşim masada, suda ve havada yayılarak kulağımıza gelir.', maddeler: ['Ses en hızlı katılarda, en yavaş gazlarda yayılır.', 'Su da sesi taşır, taşların sesini suyun içinde duyarız.', 'Hava olmayan yerde ses yayılamaz.'] },
    evde: 'İki kâğıt bardak ve bir iple telefon yapabilirsin. Delikleri bir büyüğün açsın.',
    meb: [], mebNot: 'Ses konusu güncel 3. ve 4. sınıf Fen programında ayrı bir çıktı değildir; zenginleştirme.',
  },
  {
    no: 15, id: 'golge', sinif: 3, ad: 'Işık Kaynakları ve Gölge Boyu', renk: 'altin', arka: 'lab',
    adimlar: ['Feneri aç.', 'Işığı yaklaştır, gölgeyi büyüt.', 'Işığı uzaklaştır, gölgeyi küçült.', 'Opak dinozorun gölgesini ölç.'],
    neden: { baslik: 'Gölge neden büyüdü?', metin: 'Işık düz gider. Tahta dinozor ışığı geçirmediği için perdede karanlık bir alan, yani gölge kaldı.', maddeler: ['Işık cisme yaklaşınca gölge büyür, uzaklaşınca küçülür.', 'Opak cisimlerin gölgesi koyudur. Saydam cisimlerin gölgesi çok açıktır.', 'Güneş ve fener ışık kaynağıdır. Ay ise Güneş’in ışığını yansıtır.'] },
    evde: 'Fenerle duvarda el gölgeleri yap. Işığı kimsenin gözüne tutma.',
    meb: ['FB.4.7.2'], mebNot: 'Işık kaynakları programda 4. sınıf (FB.4.7.2), gölge 5. sınıf konusudur; burada ön hazırlık.',
  },
  /* ------------------------------------------------ 4. sınıf */
  {
    no: 16, id: 'miknatis', sinif: 4, ad: 'Mıknatıs Hangisini Çeker?', renk: 'mor', arka: 'lab',
    adimlar: ['Mıknatısın çektiği ilk nesneyi bul.', 'İkinci nesneyi bul.', 'Üçüncü nesneyi bul.', 'Mıknatısın çektiği bütün nesneleri topla.'],
    neden: { baslik: 'Mıknatıs neden seçici?', metin: 'Mıknatıs demir, nikel ve kobalt içeren maddeleri çeker. Tahta, plastik ve camı çekmez.', maddeler: ['Her metal çekilmez: altın, bakır ve alüminyum çekilmez.', 'Çelikte demir vardır, bu yüzden mıknatıs çeliği de çeker.', 'Mıknatısın iki kutbu vardır: N ve S.'] },
    evde: 'Küçük mıknatısları asla ağzına alma. Telefon ve kartlardan uzak tut.',
    meb: ['FB.4.5.2'],
  },
  {
    no: 17, id: 'surtunme', sinif: 4, ad: 'Yüzeylerde Sürtünme Kuvveti', renk: 'mor', arka: 'lab',
    adimlar: ['Cam, ahşap ve halı yollara birer araba koy.', 'Arabaları aynı anda fırlat.', 'Dinamometrelerle sürtünme kuvvetini ölç.', 'Durma mesafelerini karşılaştır.'],
    neden: { baslik: 'Araba halıda neden durdu?', metin: 'Sürtünme, hareketi zorlaştıran bir kuvvettir. Pürüzlü yüzeylerde daha büyüktür.', maddeler: ['Halı pürüzlüdür: çok sürtünme, kısa yol.', 'Cam pürüzsüzdür: az sürtünme, uzun yol.', 'Buzlu yola kum dökülür: sürtünme artar, kimse kaymaz.'] },
    evde: 'Aynı oyuncak arabayı halıda ve parkede bırak, ne kadar gittiğini cetvelle ölç.',
    meb: [], mebNot: 'Sürtünme kuvveti programda 5. sınıf çıktısıdır (FB.5.2.4); burada ileri düzey hazırlık.',
  },
  {
    no: 18, id: 'besin-testi', sinif: 4, ad: 'Besin İçerikleri Testi', renk: 'mavi', arka: 'lab',
    adimlar: ['Ekmeğe ve patatese iyot damlat: karbonhidrat testi.', 'Yumurta akına ve süte biüret damlat: protein testi.', 'Cevizi ve tereyağını kâğıda sür: yağ testi.', 'Sonuçları karşılaştır.'],
    neden: { baslik: 'Renk bize ne söyledi?', metin: 'Bilim insanları besinlerin içindekileri ayıraçlarla bulur. Ayıraç, aradığı maddeyle buluşunca renk değiştirir.', maddeler: ['İyot, nişastayla mavi-mor olur: ekmek ve patateste karbonhidrat var.', 'Mavi biüret, proteinle mora döner: yumurta akı ve sütte protein var.', 'Yağ, kâğıtta saydam leke bırakır: ceviz ve tereyağında yağ var.'] },
    evde: 'İyotla yalnızca öğretmenin ya da bir büyüğün yanında çalış. Test edilen besin yenmez!',
    meb: ['FB.4.2.1'],
  },
  {
    no: 19, id: 'devre', sinif: 4, ad: 'Basit Elektrik Devresi Kurma', renk: 'mavi', arka: 'lab',
    adimlar: ['Pil yatağı, pil, duy, ampul ve anahtarı yerlerine yerleştir.', 'Bağlantı kablolarıyla elemanları birleştir.', 'Anahtarı kapat, ampul yansın.', 'Anahtarı aç, ampul sönsün.'],
    neden: { baslik: 'Ampul neden yandı?', metin: 'Pil elektrik enerjisi verir. Elektrik, kesintisiz bir yoldan dolaşınca ampul yanar.', maddeler: ['Anahtar kapalıysa devre tamamdır, ampul yanar.', 'Anahtar açıksa ya da kablo kopuksa ampul söner.', 'Basit devrede pil, ampul, anahtar, kablo ve duy vardır.'] },
    evde: 'Yalnızca küçük pillerle dene. Prizdeki elektriğe ASLA dokunma!',
    meb: ['FB.4.6.1'],
  },
  {
    no: 20, id: 'dunya', sinif: 4, ad: 'Dünya’nın Dönme ve Dolanması', renk: 'mavi', arka: 'lab',
    adimlar: ['Dünya’yı kendi ekseninde döndür, gece ve gündüzü izle.', 'Dünya’yı Güneş’in çevresinde bir yıl dolandır.', 'Zamanı ilerlet, dört mevsimi gez.', 'Dönme ile dolanmanın sürelerini karşılaştır.'],
    neden: { baslik: 'Gün ve yıl nasıl oluşur?', metin: 'Dünya aynı anda iki hareket yapar: kendi ekseni etrafında döner ve Güneş’in çevresinde dolanır.', maddeler: ['Dönme 24 saat sürer; gece ve gündüz oluşur.', 'Dolanma 365 gün 6 saat sürer; eksen eğik olduğu için mevsimler oluşur.', 'Dünya’nın Güneş’e bakan yarısı gündüz, öbür yarısı gecedir.'] },
    evde: 'Karanlık odada bir top ve fenerle gece ile gündüzü canlandır.',
    meb: ['FB.4.3.3'],
  },
]

/** listedeki bir sonraki deney; sınıfın son deneyinden sonra sıradaki sınıfla sürer, 20. deneyden sonra yoktur */
export const sonrakiDeney = (d: Deney): Deney | undefined => DENEYLER[DENEYLER.findIndex((x) => x.id === d.id) + 1]
export const deneyBul = (id: string) => DENEYLER.find((d) => d.id === id)
