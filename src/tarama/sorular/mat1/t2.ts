/** 1. sınıf Matematik · 2. Tema: Sayılar ve Nicelikler (1). Özgün sorular; konu ve düzey: docs/meb/matematik-1-4.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  say: { ad: 'Rakamlar ve 20’ye kadar sayılar', meb: ['MAT.1.1.1'], etk: 'say-10-20' },
  onluk: { ad: 'Onluk ve birlik', meb: ['MAT.1.1.2'], etk: 'onluk' },
  sira: { ad: 'Sıra sayıları', meb: ['MAT.1.1.3'], etk: 'sira' },
  karsi: { ad: 'Çok, az, eşit', meb: ['MAT.1.1.4'], etk: 'cok-az' },
  ritmik: { ad: 'İleriye ritmik sayma', meb: ['MAT.1.1.5'], etk: 'ritmik-5' },
  geri: { ad: 'Geriye ritmik sayma', meb: ['MAT.1.1.5'], etk: 'geri' },
  oruntu: { ad: 'Örüntüler', meb: ['MAT.1.1.6'], etk: 'oruntu-sayi' },
  tahmin: { ad: 'Tahmin etme', meb: ['MAT.1.1.7'], etk: 'tahmin' },
}

export const TESTLER: Satir[][] = [
  [
    ['say', 'Resimde kaç çilek vardır?', ['8', '7', '9'], 'Çilekleri tek tek sayarız. Son söylediğimiz sayı 8’dir.', { kind: 'objects', img: 'strawberry', count: 8 }],
    ['say', 'Hangisi bir rakamdır?', ['7', '17', '10'], 'Rakamlar 0’dan 9’a kadardır. 17 ve 10 iki rakamla yazılan sayılardır.'],
    ['onluk', 'Bloklarla gösterilen sayı kaçtır?', ['14', '5', '41'], '1 onluk 10 eder. Yanında 4 birlik var: 14.', { kind: 'blocks', hundreds: 0, tens: 1, ones: 4 }],
    ['sira', 'Sarı çerçevedeki kurbağa baştan kaçıncıdır?', ['4.', '3.', '5.'], 'Baştan sayarız: birinci, ikinci, üçüncü, dördüncü. Kurbağa 4. sıradadır.', { kind: 'row', imgs: ['turtle', 'rabbit', 'snail', 'frog', 'duck'], highlight: 3, arrow: 'ltr' }],
    ['karsi', 'Hangi meyvenin sayısı daha çoktur?', ['Armut', 'Elma', 'İkisi eşit'], '6 elma, 8 armut var. Eşleştirince 2 armut açıkta kalır, armutlar daha çoktur.', { kind: 'compare', left: { img: 'apple', count: 6 }, right: { img: 'pear', count: 8 } }],
    ['ritmik', 'Onar sayıyoruz.\nSoru işareti yerine hangi sayı gelir?', ['40', '31', '45'], 'Onar sayarken 30’dan sonra 40 deriz.', { kind: 'sequence', items: [10, 20, 30, '?', 50] }],
    ['ritmik', 'İkişer ileri sayıyoruz.\n8’den sonra hangi sayıyı söyleriz?', ['10', '9', '12'], 'İkişer sayarken 9’u atlarız: 6, 8, 10.'],
    ['geri', 'Geriye doğru birer sayıyoruz.\nBoş yere hangi sayı gelir?', ['6', '4', '8'], 'Geriye sayarken her sayı 1 azalır. 7’den sonra 6 deriz.', { kind: 'sequence', items: [9, 8, 7, '?', 5] }],
    ['oruntu', 'Örüntü aynı kuralla sürüyor.\nSıradaki resim hangisidir?', [{ label: 'Kalp', img: 'heart' }, { label: 'Yıldız', img: 'star' }, { label: 'Güneş', img: 'sun' }], 'Kural bir yıldız, bir kalptir. Yıldızdan sonra kalp gelir.', { kind: 'pattern', items: ['star', 'heart', 'star', 'heart', 'star', null] }],
    ['tahmin', 'Saymadan bak.\nUğur böcekleri için en uygun tahmin hangisidir?', ['Yaklaşık 20', 'Yaklaşık 10', 'Yaklaşık 5'], 'Uğur böcekleri 10’luk bir gruptan çok daha kalabalıktır. Sayarsak 17 tane buluruz. 17, 20’ye yakındır.', { kind: 'objects', img: 'ladybug', count: 17 }],
  ],
  [
    ['say', 'Tabakta hiç kurabiye kalmadı.\nKurabiye sayısını hangi rakam gösterir?', ['0', '1', '9'], 'Hiç yoksa sıfır deriz ve 0 yazarız.'],
    ['say', '12’den hemen sonra gelen sayı kaçtır?', ['13', '11', '14'], 'Birer sayarız: 11, 12, 13. 12’den hemen sonra 13 gelir.'],
    ['onluk', '1 onluk ve 7 birlik hangi sayıyı oluşturur?', ['17', '8', '71'], '1 onluk 10’dur. 10’un yanına 7 birlik gelince 17 olur.'],
    ['sira', 'Deniz kaydırak sırasında 6. kişidir.\nOndan hemen sonraki çocuk kaçıncıdır?', ['7.', '5.', '8.'], 'Altıncıdan hemen sonra yedinci gelir.'],
    ['karsi', 'Yumurtaları civcivlerle eşleştir.\nHangisi doğrudur?', ['Sayıları eşittir.', 'Civcivler daha çoktur.', 'Yumurtalar daha çoktur.'], 'Her civcive bir yumurta düşer, açıkta kalan olmaz. İkisi de 7 tanedir.', { kind: 'compare', left: { img: 'egg', count: 7 }, right: { img: 'chick', count: 7 } }],
    ['ritmik', 'Beşer sayıyoruz.\nSoru işareti yerine hangi sayı gelir?', ['45', '41', '49'], 'Beşer sayarken 40’tan sonra 45, sonra 50 deriz.', { kind: 'sequence', items: [35, 40, '?', 50, 55] }],
    ['ritmik', 'Birer ileri sayan Yiğit 69 dedi.\nYiğit şimdi hangi sayıyı söyler?', ['70', '60', '79'], '69’dan sonra yeni onluğa geçeriz: 70.'],
    ['geri', 'Geriye doğru ikişer sayıyoruz.\nBoş yere hangi sayı gelir?', ['16', '17', '15'], '18’den geriye ikişer sayarken 17’yi atlar, 16 deriz.', { kind: 'sequence', items: [20, 18, '?', 14, 12] }],
    ['oruntu', 'Örüntünün kuralı: 2 elma, 1 muz.\nBoş yere hangisi gelir?', [{ label: 'Elma', img: 'apple' }, { label: 'Muz', img: 'banana' }, { label: 'Çilek', img: 'strawberry' }], 'Muzdan sonra iki elma gelmelidir. Birincisi var, boş yere ikinci elma gelir.', { kind: 'pattern', items: ['apple', 'apple', 'banana', 'apple', 'apple', 'banana', 'apple', null] }],
    ['tahmin', 'Ilgın 9 boncuk var diye tahmin etti. Sayınca 11 boncuk buldu.\nIlgın’ın tahmini nasıldır?', ['Sonuçtan küçüktür.', 'Sonuçtan büyüktür.', 'Sonuca eşittir.'], 'Tahmin 9, sayma sonucu 11’dir. 9, 11’den küçüktür.'],
  ],
  [
    ['say', 'Resimde kaç mum vardır?', ['16', '15', '18'], 'Önce 10 mumu ayırırız. Sonra kalanları sayarız: 11, 12, 13, 14, 15, 16.', { kind: 'objects', img: 'candle', count: 16 }],
    ['say', '15 sayısını yazarken hangi rakamları kullanırız?', ['1 ve 5', '10 ve 5', '0 ve 5'], '15’i yazarken önce 1, sonra 5 rakamını yazarız. 10 bir rakam değildir.'],
    ['onluk', 'Bir kutuda 10 kalem var. Kutunun yanında 9 kalem daha duruyor.\nBurada kaç kalem vardır?', ['19', '18', '10'], 'Kutu 1 onluk, dışarıdaki kalemler 9 birliktir. 1 onluk 9 birlik 19 eder.'],
    ['sira', 'Otobüs ile kamyonun arasındaki taşıt baştan kaçıncıdır?', ['3.', '2.', '4.'], 'Otobüs 2., kamyon 4. sıradadır. Aralarındaki bisiklet 3. sıradadır.', { kind: 'row', imgs: ['car', 'bus', 'bicycle', 'truck', 'tractor', 'train'], arrow: 'ltr' }],
    ['karsi', 'Hangisinin sayısı 10’dan azdır?', [{ label: 'Limonlar', visual: { kind: 'objects', img: 'lemon', count: 9 } }, { label: 'Çilekler', visual: { kind: 'objects', img: 'strawberry', count: 10 } }, { label: 'Havuçlar', visual: { kind: 'objects', img: 'carrot', count: 12 } }], 'Limonlar 9 tanedir, 10’dan azdır. Çilekler 10 tane, havuçlar 12 tanedir.'],
    ['ritmik', 'Hangisinde beşer sayılmıştır?', ['10, 15, 20, 25', '10, 11, 12, 13', '10, 20, 30, 40'], 'Beşer sayarken sayılar 5’er artar: 10, 15, 20, 25.'],
    ['ritmik', '4 çocuk birer elini kaldırdı. Her elde 5 parmak var.\nBeşer sayınca kaç parmak buluruz?', ['20', '15', '9'], 'Her el için bir kez beşer sayarız: 5, 10, 15, 20.'],
    ['geri', 'Kerem geriye doğru ikişer sayıyor: 14, 12, 10.\nKerem şimdi hangi sayıyı söyler?', ['8', '9', '6'], '10’dan geriye ikişer sayarken 9’u atlarız ve 8 deriz.'],
    ['oruntu', 'Bu sayı örüntüsünün kuralı nedir?', ['İkişer artar.', 'Birer artar.', 'İkişer azalır.'], '3’ten sonra 5, 5’ten sonra 7 gelir. Sayılar her adımda 2 artar.', { kind: 'sequence', items: [3, 5, 7, 9] }],
    ['tahmin', 'Ege’nin avucuna yaklaşık 5 fındık sığıyor. Ege kâseye 3 avuç fındık koydu.\nKâse için en uygun tahmin hangisidir?', ['15 fındık', '8 fındık', '5 fındık'], 'Her avuç için beşer sayarız: 5, 10, 15. En uygun tahmin 15’tir.'],
  ],
  [
    ['say', 'Ben 17’den büyük, 19’dan küçük bir sayıyım.\nBen kaçım?', ['18', '16', '20'], 'Sayarken 17 ile 19’un arasında yalnız 18’i söyleriz.'],
    ['say', 'Hangi sayı 13 ile 17 arasında değildir?', ['18', '14', '16'], '13 ile 17 arasında 14, 15 ve 16 vardır. 18 ise 17’den sonra gelir.'],
    ['onluk', 'Bade’nin 1 onluk ve 9 birlik küpü var. Bir küp daha alıyor.\nBade’nin küpleri nasıl gösterilir?', ['2 onluk, 0 birlik', '1 onluk, 8 birlik', '1 onluk, 1 birlik'], '9 birliğe 1 birlik gelince yeni bir onluk olur. 2 onluk 20 eder.'],
    ['sira', 'Koşuda Lina 3. oldu. Arda, Lina’dan hemen önce yarışı bitirdi.\nArda kaçıncı oldu?', ['2.', '4.', '1.'], 'Üçüncüden hemen önce ikinci gelir. Arda 2. oldu.'],
    ['karsi', 'Selin’in 8, Kuzey’in 6 bilyesi var.\nBilyeleri eşit olsun diye Selin, Kuzey’e kaç bilye vermelidir?', ['1', '2', '3'], 'Selin 1 bilye verince kendisinde 7 kalır, Kuzey’in de 7 bilyesi olur.'],
    ['ritmik', 'Bir pakette 10 peçete var.\n6 paketteki peçeteleri onar sayarsak kaç peçete buluruz?', ['60', '16', '50'], 'Her paket için bir kez onar sayarız: 10, 20, 30, 40, 50, 60.'],
    ['ritmik', 'Zehra beşer sayarken bir sayıyı unuttu: 50, 55, 60, 70, 75.\nZehra hangi sayıyı unuttu?', ['65', '69', '80'], 'Beşer sayarken 60’tan sonra 65, sonra 70 deriz.'],
    ['geri', '20’den başlayıp geriye doğru ikişer sayıyoruz.\nHangi sayıyı söylemeyiz?', ['13', '12', '14'], '20, 18, 16, 14, 12 diye sayarız. 13’ü atlarız.'],
    ['oruntu', 'Karelerin sayısı her adımda aynı kadar artıyor.\n4. adımda kaç kare olur?', ['7', '6', '8'], 'Kare sayıları 1, 3, 5 diye ikişer artar. 5’ten sonra 7 gelir.', { kind: 'adimlar', sekil: 'kare', sayilar: [1, 3, 5, null] }],
    ['tahmin', 'Kelebekler için Ece 12, Can 6, Su 20 dedi.\nKelebekleri say. En yakın tahmin kimindir?', ['Ece’nin', 'Can’ın', 'Su’nun'], '14 kelebek var. 14’e en yakın tahmin 12’dir, bu da Ece’nin tahminidir.', { kind: 'objects', img: 'butterfly', count: 14 }],
  ],
]
