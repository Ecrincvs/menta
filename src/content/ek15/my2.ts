/** 2. SINIF MATEMATİK ek soruları + ortak oyunlar (sınırlar: docs/meb-kitaplar/analiz/matematik-2.md §3) */
import { dy, hece, oku, sec, sira } from './kit'
import { numChoice, type Gen } from '../generators/helpers'

const say = (lo: number, hi: number, rng: () => number) => lo + Math.floor(rng() * (hi - lo + 1))

/** deste (10) ve düzine (12) problemleri: sonuç 100’ü geçmez, en çok 3 düzine ve 5 deste */
const DESTE_AD: [string, string][] = [['kalem', 'pencil'], ['yumurta', 'egg'], ['bardak', 'glass'], ['çiçek', 'flower'], ['kaşık', 'forkplate'], ['balon', 'balloon']]
const desteTek: Gen = (rng) => {
  const [ad, img] = DESTE_AD[say(0, 5, rng)]
  const d = say(1, 3, rng)
  const t = say(2, 9, rng)
  const duz = rng() < 0.5
  const b = duz ? 12 : 10
  return numChoice(rng, { prompt: `${d} ${duz ? 'düzine' : 'deste'} ve ${t} ${ad} kaç tanedir?`, answer: d * b + t, explain: `${d} ${duz ? 'düzine' : 'deste'} ${d * b} eder. ${d * b} + ${t} = ${d * b + t}.`, visual: { kind: 'image', img }, near: [d * b, (duz ? d * 10 : d * 12) + t, d * b + t + 1] })
}
const desteCikar: Gen = (rng) => {
  const [ad, img] = DESTE_AD[say(0, 5, rng)]
  const d = say(1, 3, rng)
  const t = say(2, 9, rng)
  const duz = rng() < 0.5
  const b = duz ? 12 : 10
  return numChoice(rng, { prompt: `${d} ${duz ? 'düzine' : 'deste'} ${ad} vardı, ${t} tanesi kullanıldı. Kaç ${ad} kaldı?`, answer: d * b - t, explain: `${d} ${duz ? 'düzine' : 'deste'} ${d * b} eder. ${d * b} − ${t} = ${d * b - t}.`, visual: { kind: 'image', img }, near: [d * b, (duz ? d * 10 : d * 12) - t, d * b - t + 1].filter((x) => x > 0) })
}

const TERIM_EK = `
    15 + 24 = 39 işleminde 15’e ne denir?|Toplanan|Toplam;Fark;Çarpan|Topladığımız sayılara toplanan denir.
    47 + 12 = 59 işleminde 59’a ne denir?|Toplam|Toplanan;Eksilen;Bölüm|Toplama işleminin sonucuna toplam denir.
    60 − 18 = 42 işleminde 18’e ne denir?|Çıkan|Eksilen;Fark;Toplanan|Çıkardığımız sayıya çıkan denir.
    60 − 18 = 42 işleminde 60’a ne denir?|Eksilen|Çıkan;Fark;Toplam|Azalan sayıya eksilen denir.
    3 × 6 = 18 işleminde 3’e ne denir?|Çarpan|Çarpım;Bölen;Toplanan|Çarptığımız sayılara çarpan denir.
    3 × 6 = 18 işleminde 18’e ne denir?|Çarpım|Çarpan;Bölüm;Fark|Çarpma işleminin sonucuna çarpım denir.
    20 ÷ 4 = 5 işleminde 20’ye ne denir?|Bölünen|Bölen;Bölüm;Çarpım|Paylaştırdığımız sayıya bölünen denir.
    20 ÷ 4 = 5 işleminde 5’e ne denir?|Bölüm|Bölen;Bölünen;Fark|Bölme işleminin sonucuna bölüm denir.
    Çıkarma işleminin sonucuna ne denir?|Fark|Toplam;Çarpım;Bölen|Çıkarma işleminin sonucu farktır.
    Hangisi toplama işleminin bir parçasıdır?|Toplanan|Eksilen;Bölen;Çarpan|Toplamada toplananlar ve toplam vardır.`

export const MY2: Record<string, Gen[]> = {
  'my2-t1-cisim-adi': sec(`
    Futbol topu hangi geometrik cisme benzer?|Küre|Küp;Silindir;Üçgen prizma|Topun her yanı yuvarlaktır, küreye benzer.|ball
    Zar hangi geometrik cisme benzer?|Küp|Küre;Silindir;Üçgen prizma|Zarın bütün yüzleri aynı büyüklükte karedir.|puzzle
    Konserve kutusu hangi geometrik cisme benzer?|Silindir|Küp;Küre;Üçgen prizma|Altı ve üstü daire olan bu kutu silindire benzer.
    Süt kutusu hangi geometrik cisme benzer?|Dikdörtgen prizma|Küre;Silindir;Üçgen prizma|Yüzleri dikdörtgen olduğu için dikdörtgen prizmaya benzer.|milk
    Ön yüzü üçgen olan çadır hangi cisme benzer?|Üçgen prizma|Küre;Silindir;Küp|Ön yüzü üçgendir, üçgen prizmaya benzer.|camping
    Portakal hangi geometrik cisme benzer?|Küre|Küp;Kare prizma;Silindir|Portakal yuvarlaktır, küreye benzer.|orange
    Kitap hangi geometrik cisme benzer?|Dikdörtgen prizma|Küre;Silindir;Üçgen prizma|Kitabın yüzleri dikdörtgendir.|book
    Pil hangi geometrik cisme benzer?|Silindir|Küp;Küre;Kare prizma|Pilin altı ve üstü dairedir.|battery
    Hangi cisim her yöne yuvarlanır?|Küre|Küp;Kare prizma;Üçgen prizma|Kürenin köşesi yoktur, her yöne yuvarlanır.|ball
    Hangi cismin köşesi yoktur?|Silindir|Küp;Kare prizma;Üçgen prizma|Silindirin köşesi yoktur.
    Hangi cismin bütün yüzleri eş karedir?|Küp|Silindir;Küre;Üçgen prizma|Küpün yüzleri birbirinin aynı karelerdir.`),
  'my2-t1-sivi': sec(`
    Kovayı 9 sürahiyle, leğeni 6 sürahiyle doldurduk. Hangisi daha çok su alır?|Kova|Leğen;İkisi eşit;Sürahi|9 sürahi, 6 sürahiden çoktur.|water2
    Tencere 7 bardak, çaydanlık 5 bardak su alıyor. Tencere kaç bardak fazla alır?|2|12;5;3|7 − 5 = 2 bardak fazla alır.|teapot
    1 sürahi 4 bardak doldurur. 2 sürahi kaç bardak doldurur?|8|6;4;2|4 + 4 = 8 bardak doldurur.|glass
    1 şişe 3 bardak doldurur. 3 şişe kaç bardak doldurur?|9|6;3;12|3 + 3 + 3 = 9 bardak doldurur.|bottle
    Hangisi en az su alır?|Kaşık|Kova;Sürahi;Bardak|Kaşık bunların en küçüğüdür.|water2
    Bence kâse 3 bardakla dolar. Ölçünce 3 bardak çıktı. Tahminim nasıldı?|Sonuca eşit|Fazla;Eksik;Ölçülemez|Tahmin 3, sonuç 3: ikisi eşit.|bowl
    Bence kova 10 şişeyle dolar. Ölçünce 7 şişe çıktı. Tahminim nasıldı?|Fazla|Eksik;Sonuca eşit;Ölçülemez|10, 7’den büyüktür: tahmin fazla.|bottle
    Aynı kovayı önce bardakla, sonra sürahiyle doldurduk. Hangisinden daha az kullandık?|Sürahi|Bardak;İkisi eşit;Bilinmez|Büyük araçtan daha az sayıda kullanırız.|water2
    Küveti doldurmak için hangisi en uygundur?|Kova|Kaşık;Çay bardağı;Fincan|Büyük kabı büyük araçla doldurmak kolaydır.|bathtub
    Sürahide 8 bardak limonata vardı, 5 bardak içildi. Kaç bardak kaldı?|3|13;5;4|8 − 5 = 3 bardak kaldı.|lemon`),
  'my2-t3-deste': [desteTek, desteCikar],
  'my2-t3-terimler': sec(TERIM_EK),
  'my2-t4-gunun-bolumleri': [...sec(`
    Güneş doğunca günün hangi bölümü başlar?|Sabah|Gece;Akşam;Öğleden sonra|Güneş sabah doğar.|sunrise
    Kahvaltıyı günün hangi bölümünde yaparız?|Sabah|Gece;Akşam;Öğleden sonra|Kahvaltı sabah yapılır.|bread
    Yıldızları en iyi günün hangi bölümünde görürüz?|Gece|Öğle;Sabah;Öğleden önce|Yıldızlar gece, hava kararınca görünür.|star
    Öğleden hemen sonra hangi bölüm gelir?|Öğleden sonra|Sabah;Gece;Öğleden önce|Sıra: öğle, öğleden sonra, akşam.|clock
    Akşamdan sonra hangi bölüm gelir?|Gece|Öğle;Sabah;Öğleden sonra|Akşamdan sonra gece olur.|moon
    Sabah ile öğle arasındaki bölüm hangisidir?|Öğleden önce|Gece;Akşam;Öğleden sonra|Sabahtan sonra öğleden önce gelir.|sun
    Öğle yemeğini günün hangi bölümünde yeriz?|Öğle|Gece;Sabah;Akşam|Öğle yemeği öğle vakti yenir.|forkplate
    Güneş batarken günün hangi bölümüdür?|Akşam|Sabah;Öğle;Öğleden önce|Güneş akşam batar.|cityscape
    Uzun uykumuzu günün hangi bölümünde uyuruz?|Gece|Öğle;Sabah;Öğleden önce|Gece uyur, dinleniriz.|bed`), ...sira(`
    Ayla’nın gününü sırala.|Kahvaltı yaptı > Okula gitti > Akşam yemeği yedi > Uyudu|Gün kahvaltıyla başlar, uykuyla biter.|girl
    Efe’nin gününü sırala.|Sabah uyandı > Öğle yemeği yedi > Akşam kitap okudu > Gece uyudu|Sabah, öğle, akşam, gece sırası.|boy
    Güneş’in yolculuğunu sırala.|Güneş doğar > Öğlen tepeye çıkar > Akşam batar > Gece yıldızlar görünür|Güneş sabah doğar, akşam batar.|sun
    Okul gününü sırala.|Derse girdik > Öğle arası oldu > Son ders bitti > Eve döndük|Öğle arası derslerin ortasındadır.|school
    Hafta sonu gününü sırala.|Sabah parka gittik > Öğlen piknik yaptık > Akşam eve döndük > Gece uyuduk|Günün bölümleri sırayla gelir.|tree`)],
  'my2-t4-mevsimler': sec(`
    Bir yılda kaç mevsim vardır?|4|3;7;12|İlkbahar, yaz, sonbahar ve kış.|calendar
    Bir mevsim kaç ay sürer?|3|4;2;12|Her mevsimde 3 ay vardır.|calendar
    Bir yılda kaç ay vardır?|12|10;7;4|Bir yıl 12 aydır.|calendar
    Temmuz hangi mevsimdedir?|Yaz|Kış;İlkbahar;Sonbahar|Haziran, temmuz, ağustos yaz aylarıdır.|sun
    Ekim hangi mevsimdedir?|Sonbahar|Yaz;Kış;İlkbahar|Eylül, ekim, kasım sonbahar aylarıdır.|fallenleaf
    Şubat hangi mevsimdedir?|Kış|Yaz;İlkbahar;Sonbahar|Aralık, ocak, şubat kış aylarıdır.|snowflake
    Nisan hangi mevsimdedir?|İlkbahar|Kış;Yaz;Sonbahar|Mart, nisan, mayıs ilkbahar aylarıdır.|flower
    Hangisi kış ayıdır?|Aralık|Mayıs;Ağustos;Eylül|Aralık, ocak, şubat kış aylarıdır.|snowman
    Hangisi yaz ayı değildir?|Kasım|Haziran;Temmuz;Ağustos|Kasım bir sonbahar ayıdır.|sun2
    Marttan sonra hangi ay gelir?|Nisan|Şubat;Haziran;Ocak|Mart, nisan, mayıs.|calendar
    Aralıktan sonra hangi ay gelir?|Ocak|Kasım;Mart;Şubat|Yıl aralıkla biter, ocakla başlar.|calendar
    Kıştan sonra hangi mevsim gelir?|İlkbahar|Yaz;Sonbahar;Kış|Kıştan sonra ilkbahar gelir.|cherryblossom
    Yazdan sonra hangi mevsim gelir?|Sonbahar|Kış;İlkbahar;Yaz|Yazdan sonra sonbahar gelir.|mapleleaf
    Yılın ilk ayı hangisidir?|Ocak|Aralık;Eylül;Mart|Yıl ocak ayıyla başlar.|calendar`),
  'my2-t4-kutle': sec(`
    Bir karpuz 8 kg, bir kavun 3 kg. Karpuz kaç kg fazladır?|5 kg|11 kg;3 kg;8 kg|8 − 3 = 5 kg.|watermelon
    Oyuncak araba 90 g, oyuncak top 60 g. Hangisi daha hafiftir?|Top|Araba;İkisi eşit;Bilinmez|60, 90’dan küçüktür.|racecar
    Pazardan 4 kg elma, 2 kg armut aldık. Toplam kaç kg meyve aldık?|6 kg|2 kg;8 kg;42 kg|4 + 2 = 6 kg.|apple
    Terazinin iki kefesi dengede. Bu ne demektir?|Kütleler eşit|Sol daha ağır;Sağ daha ağır;Terazi bozuk|Dengede olan kefelerde kütleler eşittir.|scale
    “g” hangi birimin kısaltmasıdır?|Gram|Kilogram;Metre;Santimetre|Gramı kısaca g ile gösteririz.|scale
    Hangisini gramla tartmak uygundur?|Bir avuç fındık|Bir bisiklet;Bir koltuk;Bir çuval un|Hafif nesneler gramla tartılır.|scale
    Bir çuval patates 20 kg. 5 kg’ı yendi. Kaç kg kaldı?|15 kg|25 kg;5 kg;10 kg|20 − 5 = 15 kg.|package`),
  'my2-t4-olcu-tahmin': sec(`
    Bir kurşun kalemin boyu yaklaşık ne kadardır?|15 cm|15 m;1 cm;90 cm|Kalem bir cetvelden kısadır.|pencil
    Bir otobüsün boyu yaklaşık ne kadardır?|12 m|12 cm;1 m;1 cm|Otobüs metreyle ölçülür.|bus
    Bir çileğin kütlesi yaklaşık ne kadardır?|20 g|20 kg;5 kg;2 kg|Çilek hafiftir, gramla ölçülür.|strawberry
    Bir çocuğun kütlesi yaklaşık ne kadardır?|25 kg|25 g;1 kg;2 g|Çocuğun kütlesi kilogramla ölçülür.|boy
    Cetvel 30 cm. Masa 3 cetvel boyunda. Masa yaklaşık kaç cm?|90 cm|33 cm;60 cm;30 cm|30 + 30 + 30 = 90 cm.|ruler
    Bir silginin boyu yaklaşık ne kadardır?|4 cm|4 m;40 cm;1 m|Silgi parmağımızdan kısadır.|soap
    Tahminim 20 cm, ölçüm 18 cm. Tahminim nasıldı?|Fazla|Eksik;Eşit;Ölçülemez|20, 18’den büyüktür.|ruler
    Tahminim 5 kg, ölçüm 7 kg. Tahminim nasıldı?|Eksik|Fazla;Eşit;Ölçülemez|5, 7’den küçüktür.|scale
    Hangisinin boyu 1 metreden uzundur?|Zürafa|Kaşık;Kalem;Ataş|Zürafa çok uzun bir hayvandır.|giraffe
    Hangisinin boyu 1 metreden kısadır?|Kitap|Ağaç;Otobüs;Ev|Kitabın boyu santimetreyle ölçülür.|book`),
  'my2-t5-konum': [...sec(`
    Kedi masanın altında. Masa kedinin neresindedir?|Üstünde|Altında;İçinde;Arkasında|Kedi alttaysa masa üsttedir.|cat
    Balık akvaryumun neresinde yüzer?|İçinde|Üstünde;Dışında;Altında|Akvaryumun suyu içindedir.|fish
    Sırada Can önde, Ela arkada. Can Ela’nın neresinde?|Önünde|Arkasında;Altında;İçinde|Can önde duruyor.|friends
    Kalem, defter ile silginin ortasında. Kalem nerede?|Aralarında|Altlarında;İçlerinde;Uzaklarında|İki nesnenin ortasındaki aralarındadır.|pencil
    Sağın tersi hangisidir?|Sol|Yukarı;Aşağı;Ön|Sağ ve sol birbirinin tersidir.|map`), ...dy(`
    +Uçak bulutların yakınında, araba yerdedir. Uçak daha yüksektedir.|Bulutlar yüksektedir.
    -Şapka ayağımızın altına giyilir.|Şapkayı başımızın üstüne giyeriz.
    +Dolabın içindeki tabak, dolabın dışında değildir.|İçinde ve dışında birbirinin tersidir.`, 'map')],
  'my2-t5-simetri-cizgisi': sec(`
    Yaprağı ortadan katladık, iki yan üst üste geldi. Kat yeri nedir?|Simetri çizgisi|Yaprağın sapı;Cetvel;Gölge|Eş iki parçaya ayıran çizgi simetri çizgisidir.|leaf
    Kelebeğin sol kanadında 3 benek var. Sağ kanadında kaç benek olmalı?|3|6;2;1|İki kanat birbirinin yansımasıdır.|butterfly
    Yarım çizilmiş bir ev var. Simetriğini çizince ne olur?|Ev tamamlanır|Ev küçülür;Ev silinir;İki ev olur|Yansıması öbür yarısını tamamlar.|house
    Hangisi ortadan katlanınca iki eş parça olur?|Gözlük|Salyangoz;Bulut;Kırık taş|Gözlüğün sağı ve solu aynıdır.|glasses`),
  'my2-t6-arastirma': sec(`
    Hangisi iyi bir araştırma sorusudur?|En sevdiğiniz meyve hangisi?|Bugün hava güzel.;Elma!;Gel buraya.|Araştırma sorusu açık olmalı ve cevap istemeli.|chart
    Sınıfın sevdiği rengi bulmak için kime sorarız?|Bütün sınıfa|Tek bir arkadaşa;Kediye;Hiç kimseye|Veriyi gruptaki herkesten toplarız.|raisedhand
    Verileri toplayınca önce ne yaparız?|Tabloya yazarız|Sileriz;Unuturuz;Saklarız|Veriler tabloda düzenli görünür.|memo
    Elma 8, muz 5, armut 3 kişi. En çok sevilen hangisi?|Elma|Muz;Armut;Hepsi eşit|8 en büyük sayıdır.|apple
    Kedi 7, köpek 4 kişi. Kediyi sevenler kaç kişi fazladır?|3|11;4;7|7 − 4 = 3 kişi fazla.|cat
    Mavi 6, kırmızı 9 kişi. Toplam kaç kişiye sorulmuş?|15|3;9;14|6 + 9 = 15 kişi.|palette
    Çetelede 1 demet ve 2 çizgi var. Bu kaç eder?|7|3;12;5|Bir demet 5’tir. 5 + 2 = 7.|chart
    Grafikte her yıldız 1 kişi. 6 yıldız kaç kişidir?|6|1;5;12|6 yıldız 6 kişiyi gösterir.|star`),

  geometri: sec(`
    Kutu şeklindeki zar hangi cisme benzer?|Küp|Küre;Silindir;Üçgen prizma|Zarın bütün yüzleri eş karedir.|puzzle
    Kibrit kutusu hangi cisme benzer?|Dikdörtgen prizma|Küre;Silindir;Küp|Yüzleri dikdörtgendir.|package
    Saatin ön yüzü hangi şekle benzer?|Daire|Kare;Üçgen;Dikdörtgen|Yuvarlak saatin yüzü dairedir.|clock
    Üçgenin kaç kenarı vardır?|3|4;5;2|Üçgenin 3 kenarı vardır.|ruler
    Karenin kaç köşesi vardır?|4|3;5;0|Karenin 4 köşesi vardır.|framed
    Hangi şeklin köşesi yoktur?|Çember|Kare;Üçgen;Dikdörtgen|Çember yuvarlaktır, köşesi yoktur.|donut
    Kapı hangi şekle benzer?|Dikdörtgen|Üçgen;Daire;Çember|Kapının karşılıklı kenarları eşittir.|house
    Misket hangi cisme benzer?|Küre|Küp;Silindir;Kare prizma|Misket yuvarlaktır.|ball
    Boru hangi cisme benzer?|Silindir|Küp;Küre;Üçgen prizma|Borunun iki ucu dairedir.|tools`),
  kesirler: sec(`
    Elmayı iki eş parçaya böldük. Her parçaya ne denir?|Yarım|Çeyrek;Bütün;Deste|İki eş parçanın her biri yarımdır.|apple
    Simidi dört eş parçaya böldük. Her parçaya ne denir?|Çeyrek|Yarım;Bütün;Düzine|Dört eş parçanın her biri çeyrektir.|donut
    2 çeyrek pizza ne kadar eder?|Yarım pizza|Bütün pizza;Çeyrek pizza;İki pizza|2 çeyrek 1 yarım eder.|pizza
    Yarım ekmek ile yarım ekmek ne kadar eder?|1 bütün ekmek|1 çeyrek ekmek;1 yarım ekmek;4 ekmek|2 yarım 1 bütündür.|bread
    Pizzanın 1 çeyreğini yedim. Kaç çeyrek kaldı?|3|4;1;2|4 çeyrekten 1’i gidince 3 çeyrek kalır.|pizza
    Karpuzu biri büyük biri küçük iki parçaya böldüm. Parçalar yarım mıdır?|Hayır, eş değiller|Evet, iki parça var;Evet, karpuz yuvarlak;Hayır, dört parça var|Yarım olması için parçalar eş olmalı.|watermelon
    1 yarım ve 2 çeyrek ne eder?|1 bütün|1 yarım;1 çeyrek;3 bütün|2 çeyrek 1 yarımdır. İki yarım bir bütün eder.|cake
    Yarım elma mı, çeyrek elma mı daha büyüktür?|Yarım elma|Çeyrek elma;İkisi eşit;Bilinmez|Yarım, iki çeyrek kadardır.|apple
    2 bütün portakaldan kaç yarım çıkar?|4|2;8;1|Her portakaldan 2 yarım çıkar.|orange
    Keki 4 arkadaş eşit paylaştı. Her birine ne kadar düştü?|Çeyrek kek|Yarım kek;Bütün kek;İki kek|Dört eş parçanın her biri çeyrektir.|cake`),
  para: sec(`
    Kalem 5 TL, silgi 10 TL. İkisi kaç TL eder?|15 TL|5 TL;10 TL;20 TL|5 + 10 = 15 TL.|pencil
    Hangi paramız madenî paradır?|1 TL|20 TL;50 TL;100 TL|1 TL madenî paradır.|coin
    Hangi paramız kâğıt paradır?|10 TL|50 kuruş;25 kuruş;1 TL|10 TL kâğıt paradır.|banknote
    20 TL ve 5 TL toplam kaç TL eder?|25 TL|15 TL;30 TL;52 TL|20 + 5 = 25 TL.|banknote
    Hangi para en değerlidir?|50 TL|20 TL;10 TL;5 TL|50 en büyük sayıdır.|banknote
    Hangi para en az değerlidir?|25 kuruş|50 kuruş;1 TL;5 TL|25 kuruş en küçüğüdür.|coin
    30 TL’lik kitabı tam parayla almak için hangisi uygun?|20 TL ve 10 TL|20 TL ve 5 TL;10 TL ve 5 TL;50 TL ve 10 TL|20 + 10 = 30 TL.|book
    2 tane 5 TL kaç TL eder?|10 TL|7 TL;25 TL;5 TL|5 + 5 = 10 TL.|coin
    50 kuruş ve 2 tane 25 kuruş kaç eder?|1 TL|50 kuruş;75 kuruş;2 TL|50 + 25 + 25 = 100 kuruş, yani 1 TL.|coin
    Harçlığımızın bir kısmını biriktirmeye ne denir?|Tasarruf|İsraf;Borç;Alışveriş|Biriktirmek tasarruftur.|coin`),
  'okuma-hikayesi': [
    ...oku('Kayıp Eldiven|gloves|Kar yağıyordu. Toprak okul yolunda kırmızı bir eldiven buldu. Eldiveni öğretmenine verdi. Öğretmen sınıfta sordu, eldiven Yaprak’ındı. Yaprak ellerini ısıtıp gülümsedi.', `
      Toprak yolda ne buldu?|Kırmızı bir eldiven|Mavi bir atkı;Bir şapka;Bir kalem|Kırmızı bir eldiven buldu.
      Toprak eldiveni kime verdi?|Öğretmenine|Annesine;Komşusuna;Müdüre|Eldiveni öğretmenine verdi.
      Eldiven kimindi?|Yaprak’ın|Toprak’ın;Öğretmenin;Kardeşinin|Eldiven Yaprak’ındı.
      Hikâye hangi mevsimde geçiyor olabilir?|Kış|Yaz;Sonbahar;İlkbahar|Kar yağıyordu.`),
    ...oku('Fırındaki Koku|bread|Nil sabah babasıyla fırına gitti. Sıcak ekmek kokusu sokağa yayılmıştı. Fırıncı, Nil’e küçük bir simit ikram etti. Nil teşekkür edip simidin yarısını babasına verdi.', `
      Nil fırına kiminle gitti?|Babasıyla|Dedesiyle;Ablasıyla;Tek başına|Babasıyla gitti.
      Fırıncı Nil’e ne ikram etti?|Simit|Kek;Poğaça;Süt|Küçük bir simit ikram etti.
      Nil simidi ne yaptı?|Yarısını babasına verdi|Çantasına sakladı;Kuşlara attı;Geri verdi|Simidin yarısını paylaştı.`),
    ...oku('Göldeki Ördekler|duck|Hafta sonu göle gittik. Anne ördek önde, altı yavrusu arkada yüzüyordu. En küçük yavru geride kaldı. Anne ördek durup onu bekledi. Sonra hep birlikte sazlıklara girdiler.', `
      Anne ördeğin kaç yavrusu vardı?|Altı|Üç;Dört;On|Altı yavrusu vardı.
      Hangi yavru geride kaldı?|En küçük olan|En büyük olan;Öndeki yavru;Ortadaki yavru|En küçük yavru geride kaldı.
      Anne ördek ne yaptı?|Durup bekledi|Uçup gitti;Bağırdı;Uyudu|Durup yavrusunu bekledi.
      Ördekler sonunda nereye girdi?|Sazlıklara|Eve;Ormana;Kayığa|Hep birlikte sazlıklara girdiler.`),
  ],
  'hece-treni-2': hece('bi-ber\npa-ta-tes\nke-le-bek\nkar-puz\npi-ja-ma\nmen-dil\ntel-siz\nmer-di-ven'),
}
