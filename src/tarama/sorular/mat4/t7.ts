/** 4. sınıf Matematik · Çevre, Alan ve Ölçme. Özgün sorular; konu ve düzey: docs/meb/matematik-1-4.txt, docs/tarama/mat4.json */
import type { Visual } from '../../../games/quiz/types'
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  cevre: { ad: 'Çevre uzunluğu', meb: ['MAT.4.3.3'], etk: 'cevre' },
  cevprob: { ad: 'Çevre problemleri', meb: ['MAT.4.3.3'], etk: 'cevre-problem' },
  alan: { ad: 'Birim karelerle alan', meb: ['MAT.4.3.4'], etk: 'alan' },
  alankar: { ad: 'Alanları karşılaştırma', meb: ['MAT.4.3.4'], etk: 'alan-sekil' },
  kutle: { ad: 'Gram, kilogram ve ton', meb: ['MAT.4.1.13'], etk: 'tartma' },
  kutprob: { ad: 'Tartma problemleri', meb: ['MAT.4.1.13'], etk: 'kutle-problem' },
  sivi: { ad: 'Litre ve mililitre', meb: ['TODO-dogrula'], etk: 'sivi' },
  birim: { ad: 'Uygun birimi seçme', meb: ['MAT.4.1.13'], etk: 'olcu-bilgi' },
}

const tablo = (...satirlar: string[][]): Visual => ({ kind: 'tablo', satirlar })
/** kareli zemin: her yazı bir satır, her karakter bir kare; nokta boş karedir */
const zemin = (...satirlar: string[]): Visual => tablo(['', ...[...satirlar[0]].map((_, i) => 'ABCDEFG'[i])], ...satirlar.map((s, i) => [`${i + 1}`, ...[...s].map((k) => (k === '.' ? '' : k))]))

export const TESTLER: Satir[][] = [
  [
    ['cevre', 'Bir kenarı 13 cm olan karenin çevresi kaç santimetredir?', ['52', '26', '39', '17'], 'Karenin dört kenarı eşittir: 4 × 13 = 52 cm.'],
    ['cevre', 'Üçgen biçimindeki bir flamanın kenarları 9 cm, 12 cm ve 14 cm’dir.\nFlamanın çevresi kaç santimetredir?', ['35', '21', '26', '45'], 'Çevre, bütün kenarların toplamıdır: 9 + 12 + 14 = 35 cm.'],
    ['cevprob', 'Dikdörtgen biçimindeki bir masa örtüsünün kenarları 90 cm ve 60 cm’dir. Örtünün çevresine dantel dikilecektir.\nKaç santimetre dantel gerekir?', ['300', '150', '240', '210'], 'Her kenardan ikişer tane vardır: 90 + 60 + 90 + 60 = 300 cm.'],
    ['cevprob', 'Kare biçimindeki bir parkın bir kenarı 75 m’dir. Sarp, parkın çevresinde 2 tur koşuyor.\nSarp kaç metre koşmuştur?', ['600', '300', '150', '450'], 'Bir tur 4 × 75 = 300 m’dir. 2 tur 2 × 300 = 600 m eder.'],
    ['alan', 'Kareli zeminde her ■ bir birim karedir.\nŞeklin alanı kaç birim karedir?', ['9', '8', '10', '15'], 'Dolu kareleri sıra sıra sayarız: 4 + 3 + 2 = 9 birim kare.', zemin('■■■■.', '■■■..', '■■...')],
    ['alan', 'Bir balkonun zemini 6 sıra karo ile kaplanmıştır. Her sırada 7 eş karo vardır.\nBalkonun alanı kaç karo kadardır?', ['42', '13', '26', '36'], 'Her sırada 7 karo, 6 sıra vardır: 6 × 7 = 42 karo.'],
    ['alankar', 'Kareli zeminde K ve L şekilleri harflerle gösterilmiştir. Her harf bir birim karededir.\nŞekillerin alanları için hangisi doğrudur?', ['K, L’den 2 birim kare büyüktür.', 'L, K’den 2 birim kare büyüktür.', 'K, L’den 3 birim kare büyüktür.', 'K ile L’nin alanları eşittir.'], 'K şeklinde 8, L şeklinde 6 birim kare vardır: 8 − 6 = 2.', zemin('KKK.LL', 'KKK.LL', 'K...LL', 'K.....')],
    ['kutle', 'Bir karpuz tartıda 4.300 g gelmiştir.\nTartının gösterdiği kütle aşağıdakilerden hangisine eşittir?', ['4 kg 300 g', '4 kg 30 g', '40 kg 300 g', '43 kg'], '1 kg 1.000 gramdır. 4.000 g = 4 kg eder, 300 g artar.'],
    ['kutle', 'Bir fabrikaya 3 ton 500 kg pamuk getirilmiştir.\nGetirilen pamuk kaç kilogramdır?', ['3.500', '3.050', '35.000', '350'], '1 ton 1.000 kilogramdır. 3 ton = 3.000 kg, 3.000 + 500 = 3.500 kg.'],
    ['kutprob', '1 kg’lık tuz paketinin 350 gramı kullanılmıştır.\nPakette kaç gram tuz kalmıştır?', ['650', '750', '550', '1.350'], '1 kg = 1.000 g’dır. 1.000 − 350 = 650 g.'],
    ['kutprob', 'Aylin her birinde 250 g kuru üzüm bulunan 6 paket alıyor.\nAylin toplam ne kadar kuru üzüm almıştır?', ['1 kg 500 g', '1 kg 50 g', '1 kg 250 g', '15 kg'], '6 × 250 = 1.500 g. Bunun 1.000 gramı 1 kg’dır, geriye 500 g kalır.'],
    ['sivi', 'Bir sürahide 2 L 75 mL su vardır.\nSürahideki su kaç mililitredir?', ['2.075', '2.750', '275', '2.705'], '1 L = 1.000 mL’dir. 2.000 + 75 = 2.075 mL.'],
    ['sivi', 'Poyraz, yarım litrelik su şişesinden 200 mL su içti.\nŞişede kaç mililitre su kalmıştır?', ['300', '800', '700', '250'], 'Yarım litre 500 mL’dir. 500 − 200 = 300 mL.'],
    ['birim', 'Hangisinin kütlesini ton ile belirtmek en uygundur?', ['Kum yüklü bir kamyonun', 'Dolu bir okul çantasının', 'Bir çocuk bisikletinin', 'İri bir karpuzun'], 'Ton çok ağır yükler için kullanılır. Çanta, bisiklet ve karpuz kilogramla belirtilir.'],
    ['birim', 'Hangi sıvının miktarını mililitre ile ölçmek en uygundur?', ['Bir çay kaşığındaki limon suyu', 'Bir havuzu dolduran su', 'Bir tankerin taşıdığı süt', 'Bir küveti dolduran su'], 'Mililitre az miktardaki sıvılar içindir. Havuz, tanker ve küvet litre ile ölçülür.'],
  ],
  [
    ['cevre', 'Kenar uzunlukları 18 cm ve 7 cm olan dikdörtgenin çevresi kaç santimetredir?', ['50', '25', '43', '32'], '18 + 7 = 25 cm, iki farklı kenarın toplamıdır. Her birinden ikişer tane olduğu için 2 × 25 = 50 cm.'],
    ['cevre', 'Çevresi 64 cm olan bir karenin bir kenarı kaç santimetredir?', ['16', '32', '8', '60'], 'Karenin 4 eşit kenarı vardır: 64 ÷ 4 = 16 cm.'],
    ['cevprob', 'Bir kenarı 45 cm olan eşkenar üçgen biçimindeki 2 levhanın çevresine bant yapıştırılacaktır.\nToplam kaç santimetre bant gerekir?', ['270', '135', '90', '180'], 'Bir levhanın çevresi 3 × 45 = 135 cm’dir. 2 levha için 2 × 135 = 270 cm gerekir.'],
    ['cevprob', 'Kenarları 40 m ve 25 m olan dikdörtgen biçimindeki bahçenin çevresine çit yapılacaktır. Kapı için 5 metrelik yer boş bırakılacaktır.\nKaç metre çit gerekir?', ['125', '130', '65', '120'], 'Bahçenin çevresi 2 × 65 = 130 m’dir. Kapının yerini çıkarırız: 130 − 5 = 125 m.'],
    ['alan', 'Kareli kâğıttaki bir şekil 5 tam, 6 yarım birim kareden oluşuyor.\nBu şeklin alanı kaç birim karedir?', ['8', '11', '5', '6'], 'İki yarım, bir tam birim kare eder. 6 yarım 3 tam yapar: 5 + 3 = 8.'],
    ['alan', 'Bir masanın üstü, boşluk kalmayacak biçimde eş defterlerle kaplanıyor. 3 sıra ve her sırada 8 defter vardır.\nMasanın üstünün alanı kaç defter kadardır?', ['24', '11', '22', '27'], '3 sıranın her birinde 8 defter vardır: 3 × 8 = 24 defter.'],
    ['alankar', 'Tabloda dört dikdörtgenin sıra sayısı ve bir sırasındaki birim kare sayısı verilmiştir.\nAlanı en büyük olan hangisidir?', ['L', 'K', 'M', 'N'], 'K 5 × 4 = 20, L 3 × 7 = 21, M 2 × 9 = 18, N 6 × 3 = 18 birim karedir. En büyüğü L’dir.', tablo(['Dikdörtgen', 'Sıra sayısı', 'Bir sıradaki kare'], ['K', '5', '4'], ['L', '3', '7'], ['M', '2', '9'], ['N', '6', '3'])],
    ['alankar', 'Her sırasında 6 birim kare olan 5 sıralı bir kâğıttan, her sırasında 3 birim kare olan 2 sıralı bir parça kesilip atılıyor.\nKalan kâğıdın alanı kaç birim karedir?', ['24', '36', '25', '30'], 'Kâğıt 5 × 6 = 30, kesilen parça 2 × 3 = 6 birim karedir: 30 − 6 = 24.'],
    ['kutle', 'Yarım kilogram ile çeyrek kilogramın toplamı kaç gramdır?', ['750', '500', '125', '1.000'], 'Yarım kilogram 500 g, çeyrek kilogram 250 g’dır: 500 + 250 = 750 g.'],
    ['kutle', 'Kütlelerin hafiften ağıra doğru sıralanışı hangisidir?', ['2.900 g < 3 kg < 3 kg 20 g < 3.200 g', '3 kg < 3 kg 20 g < 2.900 g < 3.200 g', '2.900 g < 3 kg < 3.200 g < 3 kg 20 g', '3 kg < 2.900 g < 3 kg 20 g < 3.200 g'], 'Grama çeviririz: 3 kg = 3.000 g, 3 kg 20 g = 3.020 g. Sıra 2.900, 3.000, 3.020, 3.200 olur.'],
    ['kutprob', 'Bir kamyonet en çok 2 ton yük taşıyabiliyor. Kamyonete her biri 50 kg olan 35 çuval yükleniyor.\nKamyonete en çok kaç kilogram daha yük konulabilir?', ['250', '150', '750', '1.750'], '35 × 50 = 1.750 kg yüklenmiştir. 2 ton = 2.000 kg, 2.000 − 1.750 = 250 kg.'],
    ['kutprob', 'Bal dolu bir kavanoz 1 kg 100 g gelmektedir. Kavanozun boşu 300 g’dır.\nKavanozdaki balın kütlesi kaç gramdır?', ['800', '1.400', '700', '900'], '1 kg 100 g = 1.100 g’dır. Boş kavanozu çıkarırız: 1.100 − 300 = 800 g.'],
    ['sivi', 'Bir kovada 3.060 mL su vardır.\nBu miktar kaç litre kaç mililitredir?', ['3 L 60 mL', '3 L 600 mL', '30 L 60 mL', '36 L'], '3.000 mL = 3 L eder, geriye 60 mL kalır.'],
    ['sivi', '1 L süt, 200 mL’lik bardaklara tam dolacak biçimde paylaştırılıyor.\nKaç bardak dolar?', ['5', '2', '20', '8'], '1 L = 1.000 mL’dir. 1.000 ÷ 200 = 5 bardak.'],
    ['birim', 'Hangisinde varlık ile kütlesini belirtmeye uygun birim doğru eşleştirilmiştir?', ['Yumurta → gram', 'Fil → gram', 'Silgi → ton', 'Sandalye → ton'], 'Yumurta hafif olduğu için gram uygundur. Fil için ton, sandalye için kilogram, silgi için gram kullanılır.'],
  ],
  [
    ['cevre', 'Bir kenarı 8 cm olan iki kare, birer kenarları tam çakışacak biçimde birleştirilip bir dikdörtgen yapılıyor.\nDikdörtgenin çevresi kaç santimetredir?', ['48', '64', '56', '32'], 'Dikdörtgenin kenarları 16 cm ve 8 cm olur: 2 × (16 + 8) = 48 cm. Çakışan kenarlar çevreye katılmaz.'],
    ['cevre', 'Bir dikdörtgenin çevresi 46 cm, kenarlarından biri 14 cm’dir.\nBu kenara komşu olan kenar kaç santimetredir?', ['9', '18', '32', '11'], 'İki tane 14 cm’lik kenar 28 cm eder. 46 − 28 = 18 cm, iki eşit kenara bölünür: 18 ÷ 2 = 9 cm.'],
    ['cevprob', 'Bir kenarı 120 m olan kare biçimindeki tarlanın çevresine 3 sıra tel çekilecektir.\nBunun için ne kadar tel gerekir?', ['1 km 440 m', '1 km 920 m', '480 m', '360 m'], 'Bir sıra 4 × 120 = 480 m’dir. 3 sıra 3 × 480 = 1.440 m, yani 1 km 440 m eder.'],
    ['cevprob', 'Bir kenarı 20 m olan kare biçimindeki bahçenin çevresine, köşeler de içinde olmak üzere 5 metre arayla fidan dikiliyor.\nToplam kaç fidan dikilir?', ['16', '20', '17', '4'], 'Bahçenin çevresi 4 × 20 = 80 m’dir. 80 ÷ 5 = 16 fidan dikilir. Köşedeki fidan iki kenar için bir kez sayılır.'],
    ['alan', 'Kareli zeminde her ■ bir birim karedir.\nZeminin tamamını kaplamak için kaç birim kare daha gerekir?', ['7', '13', '8', '20'], 'Zemin 4 × 5 = 20 birim karedir, 13’ü doludur. 20 − 13 = 7 boş kare kalır.', zemin('■■■■.', '■■■..', '■■■■.', '■■...')],
    ['alan', 'Bir panonun üstü 12 büyük kartla tam olarak kaplanıyor. Küçük kartların her biri, büyük kartın yarısı kadardır.\nAynı pano kaç küçük kartla kaplanır?', ['24', '6', '12', '14'], 'Bir büyük kartın yerine 2 küçük kart gelir: 12 × 2 = 24 küçük kart.'],
    ['alankar', 'K dikdörtgeninde 4 sıra ve her sırada 6 birim kare vardır. L dikdörtgeninin her sırasında 8 birim kare vardır. İki şeklin alanı eşittir.\nL dikdörtgeninde kaç sıra vardır?', ['3', '4', '2', '6'], 'K’nin alanı 4 × 6 = 24 birim karedir. L’de her sırada 8 kare olduğu için 24 ÷ 8 = 3 sıra vardır.'],
    ['alankar', 'Kareli kâğıda kenarları 3 birim ve 5 birim olan bir dikdörtgen ile kenarı 4 birim olan bir kare çiziliyor.\nBu iki şekil için hangisi doğrudur?', ['Çevreleri eşittir, karenin alanı büyüktür.', 'Çevreleri eşittir, dikdörtgenin alanı büyüktür.', 'Hem çevreleri hem alanları eşittir.', 'Alanları eşittir, karenin çevresi büyüktür.'], 'İkisinin de çevresi 16 birimdir. Dikdörtgen 15, kare 16 birim kareden oluşur.'],
    ['kutle', 'Aşağıdaki eşitliklerden hangisi yanlıştır?', ['6 kg 5 g = 6.500 g', '2 ton 80 kg = 2.080 kg', 'Yarım ton = 500 kg', '7.100 g = 7 kg 100 g'], '6 kg = 6.000 g’dır. 6.000 + 5 = 6.005 olduğu için 6 kg 5 g, 6.005 g eder.'],
    ['kutle', 'Görseldeki eşit kollu terazi dengededir.\n■ yerine kaç gramlık bir kütle konulmuştur?', ['600', '500', '960', '1.400'], '1 kg = 1.000 g’dır. Denge için sağ taraf da 1.000 g olmalıdır: 1.000 − 400 = 600 g.', { kind: 'balance', left: { text: '1 kg' }, right: { text: '400 g + ■' }, tilt: 0 }],
    ['kutprob', 'Tabloda bir pazar çantasındaki yiyecekler verilmiştir.\nÇantadaki yiyeceklerin toplam kütlesi ne kadardır?', ['2 kg 450 g', '1 kg 450 g', '2 kg 350 g', '3 kg 450 g'], 'Grama çevirip toplarız: 1.250 + 800 + 400 = 2.450 g, yani 2 kg 450 g.', tablo(['Yiyecek', 'Kütle'], ['Elma', '1 kg 250 g'], ['Üzüm', '800 g'], ['Fındık', '400 g'])],
    ['kutprob', '2 kg’lık bir kalıp peynir 8 eş parçaya bölünüyor.\nBir parçanın kütlesi kaç gramdır?', ['250', '400', '25', '500'], '2 kg = 2.000 g’dır. 2.000 ÷ 8 = 250 g.'],
    ['sivi', 'Sıvı miktarlarının azdan çoğa doğru sıralanışı hangisidir?', ['980 mL < 1 L 5 mL < 1 L 50 mL < 1.500 mL', '1 L 5 mL < 1 L 50 mL < 980 mL < 1.500 mL', '980 mL < 1 L 50 mL < 1 L 5 mL < 1.500 mL', '980 mL < 1 L 5 mL < 1.500 mL < 1 L 50 mL'], 'Mililitreye çeviririz: 1 L 5 mL = 1.005 mL, 1 L 50 mL = 1.050 mL. Sıra 980, 1.005, 1.050, 1.500 olur.'],
    ['sivi', 'Damlatan bir musluktan her saat 125 mL su boşa akıyor.\n8 saatte boşa akan su ne kadardır?', ['1 L', '8 L', '10 L', '133 mL'], '8 × 125 = 1.000 mL. 1.000 mL, 1 litre eder.'],
    ['birim', '“Bavulum 18 … geldi, içinde 300 … şampuan var.”\nBoşluklara sırasıyla hangi birimler yazılmalıdır?', ['kg ve mL', 'kg ve L', 'g ve mL', 'ton ve L'], 'Dolu bir bavul kilogramla tartılır. Bir şişe şampuan ise litreden az olduğu için mililitre ile belirtilir.'],
  ],
  [
    ['cevre', '60 cm’lik bir telin tamamıyla önce bir kare yapılıyor. Sonra aynı tel açılıp bir kenarı 20 cm olan bir dikdörtgen yapılıyor.\nDikdörtgenin öbür kenarı kaç santimetredir?', ['10', '15', '20', '40'], 'Dikdörtgenin çevresi de 60 cm’dir. İki kenar 40 cm eder, kalan 20 cm iki eşit kenardır: 20 ÷ 2 = 10 cm.'],
    ['cevre', 'Bir ikizkenar üçgen ile kenarı 11 cm olan bir karenin çevreleri eşittir. Üçgenin eşit kenarlarının her biri 17 cm’dir.\nÜçgenin üçüncü kenarı kaç santimetredir?', ['10', '27', '12', '11'], 'Karenin çevresi 4 × 11 = 44 cm’dir. Üçgenin eşit kenarları 34 cm eder: 44 − 34 = 10 cm.'],
    ['cevprob', 'Dikdörtgen biçimindeki bir sahanın kenarları 110 m ve 90 m’dir. Çınar, sahanın çevresinde 2 km koşacaktır.\nÇınar kaç tur atmalıdır?', ['5', '10', '4', '20'], 'Bir tur 2 × 200 = 400 m’dir. 2 km = 2.000 m, 2.000 ÷ 400 = 5 tur.'],
    ['cevprob', 'Bir kenarı 35 m olan kare biçimindeki bahçenin çevresi telle çevrilecektir. Teller 50 metrelik rulolar hâlinde satılmaktadır.\nEn az kaç rulo tel alınmalıdır?', ['3', '2', '4', '7'], 'Çevre 4 × 35 = 140 m’dir. 2 rulo 100 m olur, yetmez; 3 rulo 150 m olur, yeter.'],
    ['alan', 'Bir odanın zemininde 8 sıra ve her sırada 5 eş karo vardır. Serilen halı, 2 sıradan 3’er karoyu tamamen örtüyor.\nKaç karo açıkta kalmıştır?', ['34', '46', '35', '30'], 'Zeminde 8 × 5 = 40 karo vardır. Halı 2 × 3 = 6 karoyu örter: 40 − 6 = 34.'],
    ['alan', 'Kareli zeminde her ■ bir tam, her ◣ yarım birim karedir.\nŞeklin alanı kaç birim karedir?', ['10', '12', '8', '14'], '8 tam ve 4 yarım birim kare vardır. 4 yarım 2 tam eder: 8 + 2 = 10.', zemin('.◣■■◣', '■■■■.', '◣■■◣.')],
    ['alankar', 'Tabloda eş karelerle kaplanan panoların bilgileri verilmiştir.\nPanoların alanı büyükten küçüğe nasıl sıralanır?', ['Mavi, Yeşil, Sarı, Turuncu', 'Turuncu, Yeşil, Sarı, Mavi', 'Mavi, Sarı, Yeşil, Turuncu', 'Yeşil, Mavi, Turuncu, Sarı'], 'Sarı 6 × 9 = 54, mavi 7 × 8 = 56, yeşil 5 × 11 = 55, turuncu 4 × 13 = 52 karedir.', tablo(['Pano', 'Sıra sayısı', 'Bir sıradaki kare'], ['Sarı', '6', '9'], ['Mavi', '7', '8'], ['Yeşil', '5', '11'], ['Turuncu', '4', '13'])],
    ['alankar', 'Aynı masa önce 18 eş defterle, sonra 36 eş kartla boşluk kalmadan ve taşmadan kaplanıyor.\nBuna göre hangisi doğrudur?', ['Bir kart, bir defterin yarısı kadar yer kaplar.', 'Bir kart, bir defterin iki katı kadar yer kaplar.', 'Bir kart ile bir defter eşit yer kaplar.', 'Masanın alanı kartla kaplanınca büyür.'], 'Masanın alanı değişmez. 18 defterin yerini 36 kart tuttuğu için 1 defterin yerini 2 kart tutar.'],
    ['kutle', 'Bir kargo paketi 2 kilogramdan ağır, 2.300 gramdan hafiftir.\nBu paketin kütlesi hangisi olabilir?', ['2 kg 90 g', '2 kg 400 g', '1.950 g', '2.350 g'], 'Kütle 2.000 g ile 2.300 g arasında olmalıdır. 2 kg 90 g = 2.090 g bu aralıktadır.'],
    ['kutle', 'Görseldeki terazi dengededir. Sol kefedeki kutular birbirine eştir.\nBir kutunun kütlesi kaç gramdır?', ['400', '600', '300', '3.600'], '1 kg 200 g = 1.200 g’dır. 3 eş kutu 1.200 g geldiği için bir kutu 1.200 ÷ 3 = 400 g’dır.', { kind: 'balance', left: { text: '3 kutu' }, right: { text: '1 kg 200 g' }, tilt: 0 }],
    ['kutprob', 'En çok 1 ton 500 kg yük taşıyabilen bir kamyonete 60 kg’lık 20 çuval konuluyor.\nBu kamyonete 25 kg’lık çuvallardan en çok kaç tane daha konulabilir?', ['12', '10', '15', '60'], '20 × 60 = 1.200 kg yüklenmiştir. 1.500 − 1.200 = 300 kg yer kalır, 300 ÷ 25 = 12 çuval.'],
    ['kutprob', 'Kiraz dolu bir sepet 4 kg 500 g geliyor. Kirazların yarısı alınınca sepet 2 kg 500 g geliyor.\nBoş sepetin kütlesi ne kadardır?', ['500 g', '250 g', '1 kg', '2 kg'], 'Kirazların yarısı 4.500 − 2.500 = 2.000 g’dır. Öbür yarısı da 2.000 g’dır: 2.500 − 2.000 = 500 g.'],
    ['sivi', 'Okul şenliği için 3 L içecek hazırlanıyor. Bunun 1 L 800 mL’si su, 450 mL’si limon suyu, geri kalanı portakal suyudur.\nİçecekte kaç mililitre portakal suyu vardır?', ['750', '1.250', '650', '2.250'], 'Su ile limon suyu 1.800 + 450 = 2.250 mL’dir. 3.000 − 2.250 = 750 mL.'],
    ['sivi', 'Seradaki çiçeklere günde 2 kez, her seferinde 15 mL bitki besini veriliyor.\n300 mL’lik dolu bir şişe besin kaç gün yeter?', ['10', '20', '30', '15'], 'Bir günde 2 × 15 = 30 mL kullanılır. 300 ÷ 30 = 10 gün.'],
    ['birim', 'Dört çocuğun ölçü tahminleri tabloda verilmiştir.\nKimin tahmini gerçeğe uygundur?', ['Defne', 'Yiğit', 'Azra', 'Emir'], '4.000 g = 4 kg’dır, dolu bir okul çantası bu kadar gelebilir. 1.000 mL = 1 L çay, çay bardağına sığmaz. Yumurta 600 gramdan çok hafif, otomobil 100 kilogramdan çok ağırdır.', tablo(['Çocuk', 'Ölçülen', 'Tahmin'], ['Yiğit', 'Bir çay bardağı çay', '1.000 mL'], ['Azra', 'Bir tavuk yumurtası', '600 g'], ['Defne', 'Dolu bir okul çantası', '4.000 g'], ['Emir', 'Bir otomobil', '100 kg'])],
  ],
]
