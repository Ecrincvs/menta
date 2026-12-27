/** 1. sınıf Hayat Bilgisi · 6. Öğrenme Alanı: Bilim, Teknoloji ve Sanat. Özgün sorular; konu ve düzey: docs/meb/hayat-bilgisi-1-3.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  bilim: { ad: 'Bilim insanı gibi çalışma', meb: ['HB.1.6.1'], etk: 'bilim' },
  merak: { ad: 'Merak sorusu sorma', meb: ['HB.1.6.1'], etk: 'merak' },
  arac: { ad: 'Bilim araçları', meb: ['HB.1.6.1'], etk: 'bilim-araclari' },
  tekno: { ad: 'Teknolojik ürünler', meb: ['HB.1.6.2'], etk: 'teknoloji' },
  guvenli: { ad: 'Güvenli teknoloji kullanımı', meb: ['HB.1.6.2'], etk: 'guvenli-teknoloji' },
  dun: { ad: 'Dünden bugüne teknoloji', meb: ['HB.1.6.2'], etk: 'dunden-bugune' },
  sanat: { ad: 'Sanat ve sanatçılar', meb: ['HB.1.6.3'], etk: 'sanat' },
  eser: { ad: 'Sanat eserleri ve malzemeleri', meb: ['HB.1.6.3'], etk: 'sanat-atolye' },
}

const MIKNATIS: Metin = { metin: { title: 'Asya’nın Mıknatısı', text: 'Asya mıknatısı ataşa yaklaştırdı. Ataş mıknatısa yapıştı. Sonra mıknatısı silgiye yaklaştırdı. Silgi yapışmadı. Asya çok şaşırdı. Bunun nedenini araştırmaya karar verdi.' } }

export const TESTLER: Satir[][] = [
  [
    ['bilim', 'Eda fasulyenin nasıl büyüdüğünü merak ediyor.\nBunu öğrenmek için ne yapmalıdır?', ['Fasulye ekip gözlemlemeli', 'Fasulyenin tadına bakmalı', 'Fasulyeleri tek tek saymalı'], 'Merak ettiğimiz şeyi gözlem yaparak öğrenebiliriz. Eda ektiği fasulyeyi her gün izleyebilir.'],
    ['tekno', 'Hangisi teknolojik bir üründür?', [{ label: 'Bilgisayar', img: 'laptop' }, { label: 'Çiçek', img: 'flower' }, { label: 'Bulut', img: 'cloud' }], 'Bilgisayarı insanlar yapmıştır. Çiçek ve bulut doğada bulunur.'],
    ['sanat', 'Resimdeki malzemeyle hangi sanat yapılır?', ['Resim', 'Müzik', 'Tiyatro'], 'Bu bir boya paletidir. Ressam, resim yaparken boyaları palete koyar.', { kind: 'image', img: 'palette' }],
    ['arac', 'Yapraktaki küçük çizgileri daha büyük görmek istiyoruz.\nHangisini kullanırız?', [{ label: 'Büyüteç', img: 'magnifier' }, { label: 'Terazi', img: 'scale' }, { label: 'Makas', img: 'scissors' }], 'Büyüteç, küçük şeyleri daha büyük gösterir.'],
    ['merak', 'Hangisi bilimle ilgili bir merak sorusudur?', ['Gökkuşağı nasıl oluşur?', 'Kalemini verir misin?', 'Top oynayalım mı?'], 'Gökkuşağının oluşumunu araştırıp öğrenebiliriz. Öbür sorularla arkadaşımızdan bir şey isteriz.'],
    ['guvenli', 'Tableti ne kadar kullanmalıyız?', ['İhtiyacımız kadar', 'Bütün gün', 'Uyuyana kadar'], 'Teknolojiyi ihtiyacımız kadar kullanırız. Oyuna, uykuya ve ailemize de zaman ayırırız.'],
    ['eser', 'Hangisi bir müzik aletidir?', [{ label: 'Keman', img: 'violin' }, { label: 'Radyo', img: 'radio' }, { label: 'Kulaklık', img: 'headphone' }], 'Kemanı çalarak müzik yaparız. Radyo ve kulaklıkla müzik yalnız dinlenir.'],
    ['dun', 'Eskiden ampul yoktu.\nİnsanlar geceleri evlerini neyle aydınlatırdı?', [{ label: 'Mum', img: 'candle' }, { label: 'Televizyon', img: 'television' }, { label: 'Bilgisayar', img: 'laptop' }], 'Ampul bulunmadan önce mum gibi araçlar kullanılırdı.'],
    ['tekno', 'Mert uzakta oturan dedesinin sesini duymak istiyor.\nHangisini kullanmalıdır?', [{ label: 'Telefon', img: 'telephone' }, { label: 'Ampul', img: 'bulb' }, { label: 'Fotoğraf makinesi', img: 'camera' }], 'Telefon bir iletişim aracıdır. Uzaktaki kişilerle konuşmamızı sağlar.'],
    ['sanat', 'Oyuncular sahnede bir hikâyeyi canlandırıyor.\nBu hangi sanattır?', ['Tiyatro', 'Ebru', 'Heykel'], 'Tiyatroda oyuncular bir hikâyeyi sahnede oynar.'],
  ],
  [
    ['merak', 'Sude karıncaları merak ediyor.\nBunun için hangi soruyu sormalıdır?', ['Karıncalar ne yer?', 'Kelebekler ne yer?', 'Kuşlar nasıl uçar?'], 'Sorumuz merak ettiğimiz konuyla ilgili olmalıdır. Sude’nin konusu karıncalardır.'],
    ['bilim', 'Lina tuzu suya attı ve karıştırdı.\nTuza ne olduğunu dikkatle izledi.\nLina ne yaptı?', ['Deney yaptı.', 'Beste yaptı.', 'Resim yaptı.'], 'Lina denedi ve sonucu izledi. Buna deney denir.'],
    ['arac', 'Gökyüzündeki Ay’ı daha yakından görmek istiyoruz.\nHangi aracı kullanırız?', [{ label: 'Teleskop', img: 'telescope' }, { label: 'Mikroskop', img: 'microscope' }, { label: 'Büyüteç', img: 'magnifier' }], 'Teleskop, uzaktaki gök cisimlerini daha yakın gösterir.'],
    ['sanat', 'Resimdeki sanatçıya ne ad verilir?', ['Ressam', 'Müzisyen', 'Oyuncu'], 'Elinde fırça ve boya vardır. Resim yapan sanatçıya ressam denir.', { kind: 'image', img: 'artist' }],
    ['dun', 'Eskiden insanlar uzağa at arabasıyla giderdi.\nBugün uzağa en hızlı hangisiyle gideriz?', [{ label: 'Uçak', img: 'airplane' }, { label: 'Otobüs', img: 'bus' }, { label: 'Bisiklet', img: 'bicycle' }], 'Uçak, otobüsten ve bisikletten hızlıdır. Teknoloji yolculuğu kısaltır.'],
    ['guvenli', 'Hangi bilgiyi genel ağda paylaşmamalıyız?', ['Evimizin adresini', 'Bildiğimiz bir bilmeceyi', 'Sevdiğimiz bir rengi'], 'Ev adresi kişisel bir bilgidir. Kişisel bilgilerimizi paylaşmayız.'],
    ['sanat', 'Boyalar suyun üstüne damlatılır. Oluşan desen kâğıda geçirilir.\nBu hangi sanattır?', ['Ebru', 'Heykel', 'Tiyatro'], 'Ebruda desen suyun üstünde yapılır, sonra kâğıda alınır.'],
    ['tekno', 'Hangisi ulaşımda kullanılır?', [{ label: 'Otobüs', img: 'bus' }, { label: 'Telefon', img: 'phone' }, { label: 'Televizyon', img: 'television' }], 'Otobüs bizi bir yerden başka yere götürür. Bu yüzden ulaşım aracıdır.'],
    ['bilim', 'Can, kedilerin neden mırladığını merak ediyor.\nCevabı hangi kitapta aramalıdır?', ['Hayvanlar kitabında', 'Masal kitabında', 'Yemek kitabında'], 'Merak ettiğimiz konuyu o konuyu anlatan kitaplardan araştırırız. Kedi bir hayvandır.'],
    ['eser', 'Umut kilden küçük bir at yaptı.\nUmut’un yaptığı eser hangisine örnektir?', ['Heykel', 'Ebru', 'Şarkı'], 'Kil gibi malzemelere biçim vererek heykel yapılır.'],
  ],
  [
    ['bilim', 'Asya deneyinde ne gördü?', ['Ataş mıknatısa yapıştı.', 'Silgi mıknatısa yapıştı.', 'Ataş silgiye yapıştı.'], 'Mıknatıs ataşı çekti, silgiyi çekmedi.', MIKNATIS],
    ['merak', 'Asya şimdi hangi soruyu araştırmalıdır?', ['Mıknatıs neleri çeker?', 'Mıknatıs kaç lira?', 'Mıknatısı kim getirdi?'], 'Asya, silginin neden yapışmadığını merak ediyor. Mıknatısın neleri çektiğini araştırmalıdır.', MIKNATIS],
    ['tekno', 'Tabloda hangi ürün yanlış alana yazılmıştır?', ['Buzdolabı', 'Akıllı tahta', 'Tren'], 'Buzdolabı yiyecekleri soğuk tutar. İletişim için telefon kullanırız.', { kind: 'tablo', satirlar: [['Alan', 'Ürün'], ['Ulaşım', 'Tren'], ['Eğitim', 'Akıllı tahta'], ['İletişim', 'Buzdolabı']] }],
    ['eser', 'Tabaklar, vazolar ve cami duvarları renkli desenlerle süslenir.\nBu süsleme sanatı hangisidir?', ['Çini', 'Heykel', 'Kukla'], 'Çini bir süsleme sanatıdır. Eşyalar ve yapılar çiniyle süslenir.'],
    ['guvenli', 'Bora tablette oyun oynuyor. Tanımadığı biri fotoğrafını istiyor.\nBora ne yapmalıdır?', ['Büyüğüne haber vermeli', 'Fotoğrafını göndermeli', 'Okulunun adını yazmalı'], 'Fotoğraf ve okul adı kişisel bilgidir. Paylaşmayız, güvendiğimiz bir büyüğe söyleriz.'],
    ['sanat', 'Can üzgündü. Duygusunu bir resim yaparak anlattı.\nBu durum neyi gösterir?', ['Sanatla duygular anlatılır.', 'Sanat hep neşeli olmalıdır.', 'Sanat yalnız müziktir.'], 'Sanat, duygu ve düşüncelerimizi anlatmanın bir yoludur.'],
    ['arac', 'Hangi eşleştirme doğrudur?', ['Teleskop: yıldızlara bakma', 'Mikroskop: müzik dinleme', 'Büyüteç: ağırlık ölçme'], 'Teleskopla gökyüzünü inceleriz. Mikroskop ve büyüteç küçük şeyleri büyük gösterir.'],
    ['dun', 'Eski bilgisayarlar oda kadar büyüktü. Bugünküler çantaya sığıyor.\nBu değişiklik neyi kolaylaştırdı?', ['Bilgisayarı taşımayı', 'Odayı temizlemeyi', 'Çantayı boyamayı'], 'Küçük ve hafif bilgisayarı yanımızda taşıyabiliriz.'],
    ['sanat', 'Hangi sanatçının yaptığı sanat yanlış yazılmıştır?', ['Ressam: tiyatro', 'Müzisyen: müzik', 'Heykeltıraş: heykel'], 'Ressam resim yapar. Tiyatroda oyuncular rol alır.'],
    ['sanat', 'Çizgi film yapanlar resimleri bilgisayarda hareket ettirir.\nBurada hangileri birlikte kullanılır?', ['Sanat ve teknoloji', 'Spor ve teknoloji', 'Sanat ve spor'], 'Resim yapmak sanattır, bilgisayar teknolojidir. Sanat teknolojiden yararlanır.'],
  ],
  [
    ['bilim', 'Ozan bir deney yaptı ama sorusunun cevabını bulamadı.\nBilim insanı gibi davranmak için ne yapmalıdır?', ['Yeniden denemeli', 'Tahminini cevap saymalı', 'Başka bir soruya geçmeli'], 'Bilim insanları kolay vazgeçmez. Cevabı bulmak için yeniden dener ve araştırır.'],
    ['merak', 'Hangi soru teknolojiyle ilgilidir?', ['Robot nasıl hareket eder?', 'Kuşlar neden göç eder?', 'Kar neden beyazdır?'], 'Robot teknolojik bir üründür. Kuşlar ve kar doğayla ilgilidir.'],
    ['dun', 'Eskiden mektuplar günlerce yolda kalırdı. Şimdi mesajlar hemen ulaşıyor.\nTeknoloji neyi hızlandırdı?', ['Haberleşmeyi', 'Yemek yapmayı', 'Resim çizmeyi'], 'Mektup ve mesaj haberleşmek içindir. Teknoloji haberleşmeyi hızlandırmıştır.'],
    ['eser', 'Duru kartondan karakterler yaptı. Onları oynatarak hikâye anlatacak.\nDuru ne yaptı?', ['Kukla', 'Ebru', 'Çini'], 'Kuklayı elimizle ya da iple oynatırız. Kukla karton gibi malzemelerden yapılabilir.'],
    ['bilim', '1. Cevabı araştırdı.\n2. Bir konuyu merak etti.\n3. Sorusunu hazırladı.\nDoğru sıralama hangisidir?', ['2, 3, 1', '1, 2, 3', '3, 1, 2'], 'Önce merak ederiz, sonra soru hazırlarız. En son cevabı araştırırız.'],
    ['guvenli', 'Efe fotoğrafını genel ağda paylaşacak. “Silersem kimse göremez.” diyor.\nEfe neden yanılıyor?', ['Paylaşılanlar kalıcı olabilir.', 'Tablet fotoğraf gösteremez.', 'Fotoğrafı yalnız Efe görür.'], 'Başkaları fotoğrafı kaydetmiş olabilir. Bu yüzden paylaşmadan önce iyi düşünürüz.'],
    ['arac', 'Nil, gözle görülemeyecek kadar küçük canlıları inceleyecek.\nHangisini kullanmalıdır?', [{ label: 'Mikroskop', img: 'microscope' }, { label: 'Teleskop', img: 'telescope' }, { label: 'Güneş gözlüğü', img: 'sunglasses' }], 'Mikroskop çok küçük şeyleri büyütür. Teleskop uzaktaki gök cisimleri içindir.'],
    ['sanat', 'Tuna ağacı mavi, Ada mor boyadı. Öğretmen iki resmi de çok beğendi.\nBunun nedeni ne olabilir?', ['Hayal güçlerini kullanmaları', 'Aynı resmi yapmaları', 'Ağaçların hep mor olması'], 'Sanatta hayal gücü önemlidir. Her çocuk kendine özgü bir eser yapabilir.'],
    ['tekno', 'Resimdeki alet hangi alanda kullanılır?', ['Sağlık', 'Ulaşım', 'İletişim'], 'Doktorlar bu aletle kalbimizi dinler. Bu yüzden sağlık alanında kullanılır.', { kind: 'image', img: 'stethoscope' }],
    ['sanat', 'İpek sergide bir heykel gördü. Heykel sanatını merak etti.\nHeykeli yapan kişiye ne sormalıdır?', ['Bunu nasıl yaptınız?', 'Sergi kaçta kapanıyor?', 'Çıkış kapısı nerede?'], 'İpek’in merak ettiği konu sanattır. Eserin nasıl yapıldığını sanatçıya sorabilir.'],
  ],
]
