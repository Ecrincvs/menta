/** 1. sınıf Matematik · 5. Tema: Paralarımız. Özgün sorular; konu ve düzey: docs/meb/matematik-1-4.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  tani: { ad: 'Paralarımızı tanıma', meb: ['MAT.1.1.9'], etk: 'tani' },
  tur: { ad: 'Madenî ve kâğıt para', meb: ['MAT.1.1.9'], etk: 'madeni-kagit' },
  deger: { ad: 'Paraların değerini karşılaştırma', meb: ['MAT.1.1.9'], etk: 'en-degerli' },
  toplam: { ad: 'Paraları sayma', meb: ['MAT.1.1.9'], etk: 'toplam' },
  odeme: { ad: 'Ödeme yapma', meb: ['MAT.1.1.9'], etk: 'odeme' },
  denk: { ad: 'Değeri eşit paralar', meb: ['MAT.1.1.9'], etk: 'denk' },
  ihtiyac: { ad: 'İhtiyaç ve istek', meb: ['MAT.1.1.9'], etk: 'ihtiyac' },
}

export const TESTLER: Satir[][] = [
  [
    ['tani', 'Bir etikette “5 TL” yazıyor.\n“TL” neyin kısaltmasıdır?', ['Türk lirası', 'Tam lira', 'Tek lira'], 'Paramızın adı Türk lirasıdır. Kısaca TL yazarız.'],
    ['tur', 'Hangi paramız madenîdir?', ['1 TL', '20 TL', '100 TL'], '1 TL metalden yapılır, madenî paradır. 20 TL ve 100 TL kâğıt paradır.'],
    ['deger', 'Hangi paranın değeri en büyüktür?', ['50 TL', '20 TL', '10 TL'], '50 sayısı 20’den ve 10’dan büyüktür. Bu yüzden 50 TL daha değerlidir.', { kind: 'money', items: [20, 50, 10] }],
    ['toplam', 'Masada kaç TL vardır?', ['30 TL', '3 TL', '20 TL'], 'Onar sayarız: 10, 20, 30. Masada 30 TL vardır.', { kind: 'money', items: [10, 10, 10] }],
    ['toplam', 'Paraların toplamı kaç TL’dir?', ['16 TL', '15 TL', '17 TL'], 'Büyük paradan başlarız: 10, sonra 15, sonra 16.', { kind: 'money', items: [10, 5, 1] }],
    ['odeme', 'Defter 20 TL’dir.\nDefterin parası hangisiyle tam ödenir?', ['10 TL ve 10 TL', '10 TL ve 5 TL', '20 TL ve 5 TL'], '10 ile 10 toplanınca 20 eder. Defter 20 TL’dir.', { kind: 'image', img: 'notebook' }],
    ['odeme', 'Aras’ın yalnız 10 TL’si var.\nAras hangisini alabilir?', [{ label: 'Kalem, 10 TL', img: 'pencil' }, { label: 'Kitap, 50 TL', img: 'book' }, { label: 'Top, 40 TL', img: 'ball' }], '10 TL yalnız kalemin fiyatına yeter. Kitap ve top daha pahalıdır.'],
    ['denk', '1 tane 10 TL’nin değeri kaç tane 5 TL’ye eşittir?', ['2 tane', '5 tane', '10 tane'], 'Beşer sayarız: 5, 10. İki tane 5 TL, 10 TL eder.'],
    ['denk', 'Bu iki paranın yerine hangi tek parayı verebiliriz?', ['20 TL', '10 TL', '50 TL'], '10 TL ile 10 TL, 20 TL eder. Yerine bir tane 20 TL verebiliriz.', { kind: 'money', items: [10, 10] }],
    ['ihtiyac', 'Hangisi bir ihtiyaçtır?', [{ label: 'Ekmek', img: 'bread' }, { label: 'Balon', img: 'balloon' }, { label: 'Oyuncak ayı', img: 'teddy' }], 'Beslenmek için yiyeceğe ihtiyacımız vardır. Balon ve oyuncak ayı istektir.'],
  ],
  [
    ['tani', 'Elli lira nasıl yazılır?', ['50 TL', '15 TL', '5 TL'], 'Elli sayısı 5 ve 0 rakamlarıyla yazılır: 50 TL.'],
    ['tur', 'Metalden yapılan paralara ne ad verilir?', ['Madenî para', 'Kâğıt para', 'Oyun parası'], 'Metalden yapılan paralar madenî paradır. 1 TL böyle bir paradır.'],
    ['deger', 'Paraların değeri küçükten büyüğe nasıl sıralanır?', ['5 TL, 20 TL, 50 TL', '50 TL, 20 TL, 5 TL', '5 TL, 50 TL, 20 TL'], 'Üzerindeki sayılara bakarız: 5, 20’den; 20 de 50’den küçüktür.', { kind: 'money', items: [50, 5, 20] }],
    ['toplam', 'Cüzdanda kaç TL vardır?', ['65 TL', '60 TL', '55 TL'], 'Büyük paradan başlarız: 50, sonra 60, sonra 65.', { kind: 'money', items: [50, 10, 5] }],
    ['toplam', 'Kumbarada 4 tane 5 TL var.\nKumbarada toplam kaç TL vardır?', ['20 TL', '9 TL', '15 TL'], 'Dört kez beşer sayarız: 5, 10, 15, 20.'],
    ['odeme', 'Topun fiyatı 60 TL’dir.\nHangi cüzdandaki para topun fiyatına eşittir?', [{ label: 'Leyla’nın cüzdanı', visual: { kind: 'money', items: [50, 10] } }, { label: 'Tuna’nın cüzdanı', visual: { kind: 'money', items: [50, 5] } }, { label: 'İpek’in cüzdanı', visual: { kind: 'money', items: [20, 20, 10] } }], 'Leyla’nın parası 50 + 10 = 60 TL’dir. Tuna’nın 55, İpek’in 50 TL’si vardır.'],
    ['odeme', 'Ela bu paraların hepsini bir ürüne harcadı.\nEla hangisini almıştır?', [{ label: 'Uçurtma, 20 TL', img: 'kite' }, { label: 'Elma, 10 TL', img: 'apple' }, { label: 'Kupa, 30 TL', img: 'trophy' }], 'Paraları sayarız: 10, 15, 20. Parası hiç artmadıysa 20 TL’lik uçurtmayı almıştır.', { kind: 'money', items: [10, 5, 5] }],
    ['denk', 'Hangisi 50 TL eder?', ['5 tane 10 TL', '5 tane 5 TL', '4 tane 10 TL'], 'Onar sayarız: 10, 20, 30, 40, 50. Beş tane 10 TL, 50 TL eder.'],
    ['denk', 'Bir tane 5 TL’yi 1 TL’lerle değiştiriyoruz.\nKaç tane 1 TL alırız?', ['5 tane', '1 tane', '10 tane'], 'Birer sayarız: 1, 2, 3, 4, 5. Beş tane 1 TL, 5 TL eder.'],
    ['ihtiyac', 'Kerem’in ayakları büyüdü.\nKerem parasıyla önce hangisini almalıdır?', [{ label: 'Ayakkabı', img: 'shoe' }, { label: 'Oyun kolu', img: 'videogame' }, { label: 'Lolipop', img: 'lollipop' }], 'Ayakları büyüyünce eski ayakkabısı sıkar. Ayakkabı ihtiyaç, ötekiler istektir.'],
  ],
  [
    ['tani', 'Hangisi paralarımızdan biri __değildir__?', ['30 TL', '20 TL', '200 TL'], '20 TL ve 200 TL kullandığımız paralardır. Üzerinde 30 yazan bir paramız yoktur.'],
    ['tur', 'Resimde kaç tane madenî para vardır?', ['3', '2', '5'], '1 TL’ler madenîdir ve 3 tanedir. 10 TL ile 20 TL kâğıt paradır.', { kind: 'money', items: [1, 10, 1, 20, 1] }],
    ['deger', 'Değeri 20 TL’den çok, 100 TL’den az olan paramız hangisidir?', ['50 TL', '10 TL', '5 TL'], '50, 20’den büyük ve 100’den küçüktür. 10 ve 5 ise 20’den küçüktür.'],
    ['toplam', 'Pelin’in 3 tane 10 TL’si, 2 tane 5 TL’si var.\nPelin’in toplam kaç TL’si vardır?', ['40 TL', '35 TL', '45 TL'], 'Önce onar sayarız: 10, 20, 30. Sonra beşer ekleriz: 35, 40.'],
    ['toplam', 'Hangi kumbarada en çok para vardır?', [{ label: 'Kedili kumbara', visual: { kind: 'money', items: [50] } }, { label: 'Balıklı kumbara', visual: { kind: 'money', items: [10, 10, 10, 10] } }, { label: 'Yıldızlı kumbara', visual: { kind: 'money', items: [5, 5, 5, 5, 5] } }], 'Kedilide 50, balıklıda 40, yıldızlıda 25 TL var. Paranın sayısına değil, değerine bakarız.'],
    ['odeme', 'Boya kalemi 70 TL’dir. Rana kasaya bu paraları koydu.\nRana kaç TL daha koymalıdır?', ['10 TL', '5 TL', '20 TL'], '50 TL ile 10 TL, 60 TL eder. 60’tan sonra onar sayınca 70 gelir, 10 TL daha gerekir.', { kind: 'money', items: [50, 10] }],
    ['odeme', 'Bora iki ürün alıp 30 TL’sinin hepsini harcayacak.\nBora hangilerini almalıdır?', ['Silgi ve cetvel', 'Silgi ve boya', 'Cetvel ve boya'], 'Silgi 10 TL, cetvel 20 TL’dir. İkisi birlikte 30 TL eder.', { kind: 'tablo', satirlar: [['Ürün', 'Fiyat'], ['Silgi', '10 TL'], ['Cetvel', '20 TL'], ['Boya', '30 TL']] }],
    ['denk', 'Hangisinin değeri 20 TL’ye eşit __değildir__?', ['3 tane 5 TL', '2 tane 10 TL', '4 tane 5 TL'], 'Üç tane 5 TL, 15 TL eder. Öteki iki seçenek 20 TL’dir.'],
    ['denk', 'Bir tane 100 TL’yi 10 TL’lerle değiştiriyoruz.\nKaç tane 10 TL alırız?', ['10 tane', '5 tane', '20 tane'], '100’e kadar onar sayınca 10 sayı söyleriz. On tane 10 TL, 100 TL eder.'],
    ['ihtiyac', 'Üç çocuk alışverişe gitti.\nHangisi bilinçli bir tüketicidir?', ['Biten defterinin yerine defter alan Can', 'Kullanmadığı hâlde yeni çanta alan Ece', 'Fiyatına bakmadan oyuncak alan Ali'], 'Can’ın deftere ihtiyacı vardır. Bilinçli tüketici önce ihtiyacını alır, fiyatlara da bakar.'],
  ],
  [
    ['tani', 'Sütün etiketinde “40 ₺” yazıyor.\nBu yazı sütün nesini gösterir?', ['Fiyatını', 'Ağırlığını', 'Sayısını'], '₺ Türk lirasının işaretidir. Yazı, sütün 40 lira olduğunu anlatır.', { kind: 'image', img: 'milk' }],
    ['tur', 'Cemre’nin 1 madenî, 2 kâğıt parası var.\nCemre’nin paraları hangisi olabilir?', ['1 TL, 10 TL, 20 TL', '1 TL, 1 TL, 50 TL', '10 TL, 50 TL, 100 TL'], '1 TL madenîdir. 10 TL ve 20 TL kâğıttır. Böylece 1 madenî, 2 kâğıt para olur.'],
    ['deger', 'Deniz’in 1 tane 50 TL’si, Umut’un 3 tane 10 TL’si var.\nHangisi doğrudur?', ['Deniz’in parası daha çoktur.', 'Umut’un parası daha çoktur.', 'İkisinin parası eşittir.'], 'Üç tane 10 TL, 30 TL eder. 50 TL, 30 TL’den çoktur.'],
    ['toplam', 'Nehir’in 20 TL’si vardı. Dedesi ona 2 tane 10 TL verdi.\nNehir’in kaç TL’si oldu?', ['40 TL', '30 TL', '22 TL'], '20’den sonra iki kez onar sayarız: 30, 40.'],
    ['toplam', 'Tabloda çocukların paraları var.\nEn çok parası olan çocuk kimdir?', ['Su', 'Mina', 'Arda'], 'Su’nun 35, Mina’nın 30, Arda’nın 25 TL’si vardır. En çok para Su’dadır.', { kind: 'tablo', satirlar: [['Çocuk', '10 TL', '5 TL'], ['Arda', '2 tane', '1 tane'], ['Mina', '1 tane', '4 tane'], ['Su', '3 tane', '1 tane']] }],
    ['odeme', 'Emir 50 TL’lik bir kitap almak istiyor. Bu kadar parası var.\nEmir kaç tane 10 TL daha biriktirmelidir?', ['2 tane', '3 tane', '5 tane'], 'Emir’in 30 TL’si var. 50’ye kadar onar sayarız: 40, 50. İki tane 10 TL daha gerekir.', { kind: 'money', items: [20, 10] }],
    ['odeme', 'Sena birer paket elma ve limon aldı.\nHangi paralarla tam ödeme yapar?', ['2 tane 20 TL', '3 tane 10 TL', '1 tane 50 TL'], 'Elma 30, limon 10 TL’dir; birlikte 40 TL eder. İki tane 20 TL de 40 TL’dir.', { kind: 'tablo', satirlar: [['Ürün', '1 paket'], ['Elma', '30 TL'], ['Limon', '10 TL'], ['Domates', '20 TL']] }],
    ['denk', 'Bu paraların hepsi tek bir parayla değiştirilecek.\nHangi para verilmelidir?', ['50 TL', '20 TL', '100 TL'], '20 ile 20, 40 eder. 10 daha ekleyince 50 TL olur.', { kind: 'money', items: [20, 20, 10] }],
    ['denk', 'Yiğit’in 10 tane 1 TL’si var. Hepsini 5 TL’lerle değiştiriyor.\nYiğit kaç tane 5 TL alır?', ['2 tane', '5 tane', '10 tane'], 'On tane 1 TL, 10 TL eder. 10 TL de iki tane 5 TL’dir.'],
    ['ihtiyac', 'Lara 40 TL’lik uçurtma için her hafta 10 TL biriktiriyor.\nLara uçurtmayı almak için kaç hafta para biriktirmelidir?', ['4 hafta', '3 hafta', '10 hafta'], 'Her hafta için onar sayarız: 10, 20, 30, 40. İsteklerimiz için böyle tasarruf ederiz.', { kind: 'image', img: 'kite' }],
  ],
]
