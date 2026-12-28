/** 1. sınıf Matematik · 4. Tema: Toplama ve Çıkarma (20’ye kadar). Özgün sorular; konu ve düzey: docs/meb/matematik-1-4.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  durum: { ad: 'Artma ve azalma', meb: ['MAT.1.2.1'], etk: 'artma-azalma' },
  toplama: { ad: 'Toplama işlemi', meb: ['MAT.1.2.1'], etk: 'toplama-20' },
  cikarma: { ad: 'Çıkarma işlemi', meb: ['MAT.1.2.1'], etk: 'cikarma-20' },
  sifir: { ad: 'Sıfırın etkisi', meb: ['MAT.1.2.1'], etk: 'sifir' },
  zihinden: { ad: 'Zihinden işlem ve tahmin', meb: ['MAT.1.2.2'], etk: 'zihinden' },
  esitlik: { ad: 'Eşitlik', meb: ['MAT.1.2.3'], etk: 'esitlik' },
  eksik: { ad: 'Toplama ile çıkarmanın ilişkisi', meb: ['MAT.1.2.4'], etk: 'eksik-sayi' },
  problem: { ad: 'Problem çözme', meb: ['MAT.1.2.1'], etk: 'problem' },
}

export const TESTLER: Satir[][] = [
  [
    ['durum', 'Dalda 6 kuş vardı. Şimdi 8 kuş var.\nKuşların sayısı nasıl değişti?', ['2 arttı', '2 azaldı', '8 arttı'], '8, 6’dan büyüktür, demek ki sayı arttı. 6’dan sonra 7 ve 8 deriz: 2 arttı.'],
    ['toplama', 'İki tabakta toplam kaç çilek vardır?', ['9', '8', '10'], 'Bir tabakta 5, öbüründe 4 çilek var. 5 + 4 = 9.', { kind: 'compare', left: { img: 'strawberry', count: 5 }, right: { img: 'strawberry', count: 4 } }],
    ['toplama', 'Bu toplama işleminin sonucu kaçtır?', ['18', '17', '8'], 'Önce birlikleri toplarız: 2 + 6 = 8. 1 onluğu da yazarız: 18.', { kind: 'column', a: 12, b: 6, op: '+' }],
    ['cikarma', 'Bu balonlardan 4 tanesi patladı.\nGeriye kaç balon kaldı?', ['5', '4', '6'], 'Resimde 9 balon var. 9’dan 4 çıkınca 5 kalır.', { kind: 'objects', img: 'balloon', count: 9 }],
    ['cikarma', '10 − 7 işleminin sonucu kaçtır?', ['3', '4', '2'], '10’dan geriye 7 sayarız ve 3’e geliriz.'],
    ['sifir', 'Sepette 7 elma var. Sepete hiç elma koymadık.\nHangi işlem bunu anlatır?', ['7 + 0 = 7', '7 + 7 = 14', '7 − 7 = 0'], 'Hiç koymamak 0 eklemektir. 0 ekleyince sayı değişmez.'],
    ['zihinden', '8’i 10’a tamamlamak için kaç ekleriz?', ['2', '1', '3'], '8’den sonra 9 ve 10 deriz. 2 ekledik: 8 + 2 = 10.'],
    ['esitlik', 'Terazi dengededir.\nSoru işaretinin yerine hangi işlem gelebilir?', ['5 + 2', '5 + 3', '3 + 3'], '3 + 4 = 7 eder. 5 + 2 de 7 ettiği için iki taraf eşit olur.', { kind: 'balance', left: { text: '3 + 4' }, right: { text: '?' }, tilt: 0 }],
    ['eksik', 'Soru işaretinin yerine hangi sayı gelmelidir?', ['3', '4', '15'], '9’dan 6’yı çıkarırız: 9 − 6 = 3. Kontrol edelim: 6 + 3 = 9.', { kind: 'equation', text: '6 + ? = 9' }],
    ['problem', 'Asya’nın 5 boya kalemi var. Dayısı ona 3 tane daha verdi.\nAsya’nın kaç boya kalemi oldu?', ['8', '2', '7'], 'Kalemler arttı, toplarız: 5 + 3 = 8.'],
  ],
  [
    ['durum', 'Hangisinde çıkarma işlemi yaparız?', ['10 cevizin 4’ünü yedik.', '5 kitaba 2 kitap ekledik.', '3 balık daha geldi.'], 'Yiyince cevizler azalır. Azalma varsa çıkarma yaparız: 10 − 4.'],
    ['toplama', '7 + 5 = 12\nBu işlemde 12 sayısına ne denir?', ['Toplam', 'Toplanan', 'Fark'], '7 ve 5 toplananlardır. Toplamanın sonucuna toplam denir.'],
    ['toplama', '4 + 9 ile aynı sonucu veren işlem hangisidir?', ['9 + 4', '9 − 4', '4 + 8'], 'Toplananların yeri değişse de toplam değişmez. İkisi de 13 eder.'],
    ['cikarma', 'Bu çıkarma işleminin sonucu kaçtır?', ['12', '13', '2'], 'Önce birlikleri çıkarırız: 7 − 5 = 2. 1 onluk kalır: 12.', { kind: 'column', a: 17, b: 5, op: '−' }],
    ['sifir', '15 − 15 işleminin sonucu kaçtır?', ['0', '15', '1'], 'Bir sayıdan kendisini çıkarınca hiçbir şey kalmaz, sonuç 0 olur.'],
    ['zihinden', '9 + 8 işleminin sonucuna en yakın tahmin hangisidir?', ['18', '10', '14'], '9 + 8 = 17 eder. 18, 17’ye en yakın tahmindir.'],
    ['esitlik', 'Elmalar eştir.\nTerazinin dengeye gelmesi için sağ kefeye kaç elma ekleriz?', ['2', '1', '3'], 'Solda 6, sağda 4 elma var. 4 + 2 = 6 olur, iki taraf eşitlenir.', { kind: 'balance', left: { img: 'apple', count: 6 }, right: { img: 'apple', count: 4 }, tilt: -1 }],
    ['eksik', '5 + 3 = 8 olduğunu biliyoruz.\nBuna göre 8 − 3 kaçtır?', ['5', '3', '11'], 'Çıkarma toplamanın tersidir. 8’den 3’ü geri alınca 5 kalır.'],
    ['eksik', 'Başlangıçtaki sayı kaçtır?', ['10', '2', '9'], '4 çıkınca 6 kalmış. Çıkanı geri ekleriz: 6 + 4 = 10.', { kind: 'equation', text: '? − 4 = 6' }],
    ['problem', 'Kümeste 16 tavuk vardı. 4 tavuk bahçeye çıktı.\nKümeste kaç tavuk kaldı?', ['12', '20', '11'], 'Kümesteki tavuklar azaldı, çıkarırız: 16 − 4 = 12.'],
  ],
  [
    ['durum', 'Hangisi 13 − 2 işlemine uygundur?', ['13 mumdan 2’si söndü.', '13 muma 2 mum ekledik.', '13 mumun hepsi söndü.'], '13’ten 2 eksiliyor. 2 mum sönünce yanan mumlar azalır: 13 − 2.'],
    ['toplama', 'Sonucu 16 olan işlem hangisidir?', ['9 + 7', '8 + 7', '9 + 8'], '9 + 7 = 16’dır. 8 + 7 = 15, 9 + 8 = 17 eder.'],
    ['cikarma', '19 ile 6’nın farkı kaçtır?', ['13', '12', '15'], 'Farkı bulmak için çıkarma yaparız: 19 − 6 = 13.'],
    ['cikarma', '14 − 3 = 11\nBu işlemde 3 sayısına ne denir?', ['Çıkan', 'Eksilen', 'Fark'], '14’ten 3’ü çıkarıyoruz, bu yüzden 3’e çıkan denir. 14 eksilen, 11 farktır.'],
    ['sifir', 'Hangi işlem yanlış yapılmıştır?', ['12 − 0 = 0', '9 + 0 = 9', '6 − 6 = 0'], 'Bir sayıdan 0 çıkarınca sayı değişmez. 12 − 0 = 12 olmalıydı.'],
    ['zihinden', '8 + 6 işlemini 10’a tamamlayarak yapıyoruz.\nHangi yol doğrudur?', ['8 + 2 = 10, 10 + 4 = 14', '8 + 2 = 10, 10 + 6 = 16', '8 + 1 = 9, 9 + 6 = 15'], '6’nın 2’sini 8’e veririz, 10 olur. 6’dan 4 kalır: 10 + 4 = 14.'],
    ['zihinden', 'Ada, 7 + 4 için “12” diye tahmin etti. Sonra işlemi yaptı.\nAda’nın tahmini için hangisi doğrudur?', ['Sonuçtan 1 fazladır.', 'Sonuçtan 1 eksiktir.', 'Sonuca eşittir.'], '7 + 4 = 11 eder. Tahmin 12’dir, 11’den 1 fazladır.'],
    ['esitlik', 'İki tarafın eşit olması için soru işaretinin yerine hangi sayı gelmelidir?', ['3', '7', '5'], '9 − 2 = 7 eder. Öbür taraf da 7 olmalıdır: 4 + 3 = 7.', { kind: 'equation', text: '9 − 2 = 4 + ?' }],
    ['eksik', '7 + 3 = 10\nBu işlemin tersi hangisidir?', ['10 − 3 = 7', '7 − 3 = 4', '10 + 3 = 13'], '3 ekleyip 10 bulduk. Tersinde 10’dan 3 çıkarırız ve yine 7’ye döneriz.'],
    ['problem', 'Otobüste 11 yolcu vardı. Durakta 5 yolcu bindi, inen olmadı.\nOtobüste kaç yolcu oldu?', ['16', '6', '15'], 'Yolcular arttı, toplarız: 11 + 5 = 16.'],
  ],
  [
    ['durum', 'Kavanozda 9 bilye vardı. Şimdi 5 bilye var.\nNe olmuş olabilir?', ['4 bilye alınmıştır.', '4 bilye eklenmiştir.', '5 bilye alınmıştır.'], 'Bilyeler azalmış. 9’dan 4 çıkınca 5 kalır.'],
    ['toplama', 'Hangi iki sepette toplam 15 yumurta vardır?', ['Sarı ile mavi', 'Sarı ile yeşil', 'Mavi ile yeşil'], '9 + 6 = 15’tir. 9 + 8 = 17, 6 + 8 = 14 eder.', { kind: 'tablo', satirlar: [['Sepet', 'Yumurta'], ['Sarı', '9'], ['Mavi', '6'], ['Yeşil', '8']] }],
    ['cikarma', 'Eksilen 18, fark 13’tür.\nÇıkan sayı kaçtır?', ['5', '4', '6'], '18’den 13’e kadar geriye sayarız: 17, 16, 15, 14, 13. 5 çıkarmışız: 18 − 5 = 13.'],
    ['sifir', '▲ + 0 = 14\n14 − ▲ işleminin sonucu kaçtır?', ['0', '14', '4'], '0 eklemek sayıyı değiştirmez, ▲ = 14’tür. 14 − 14 = 0.'],
    ['zihinden', '15 − 7 işlemini adım adım yapıyoruz. Önce 5 çıkardık, 10 kaldı.\nŞimdi ne yapmalıyız?', ['10’dan 2 çıkarmalıyız.', '10’dan 7 çıkarmalıyız.', '10’a 2 eklemeliyiz.'], '7’yi 5 ve 2 diye ayırdık. 5’i çıkardık, sıra 2’de: 10 − 2 = 8.'],
    ['esitlik', 'Efe’nin 6 kırmızı, 4 mavi topu var. Nehir’in 7 topu var.\nTopları eşit olsun diye Nehir kaç top daha almalıdır?', ['3', '10', '4'], 'Efe’nin 6 + 4 = 10 topu var. 7 + 3 = 10 olduğu için Nehir 3 top almalıdır.'],
    ['esitlik', 'Hangi eşitlik doğrudur?', ['8 − 2 = 3 + 3', '7 + 1 = 9 − 2', '5 + 4 = 10 − 2'], '8 − 2 = 6 ve 3 + 3 = 6’dır. Öbürlerinde iki tarafın sonucu farklıdır.'],
    ['eksik', 'Bir sayı tuttum. Ona 6 ekledim, 17 buldum.\nTuttuğum sayı kaçtır?', ['11', '12', '10'], 'Eklediğimi geri çıkarırım: 17 − 6 = 11.'],
    ['problem', 'Ilgın’ın 7 çıkartması vardı. Kuzeni birkaç tane verdi, 10 çıkartması oldu.\nKuzeni kaç çıkartma verdi?', ['3', '17', '4'], '7’den 10’a kadar sayarız: 8, 9, 10. Kuzeni 3 çıkartma verdi.'],
    ['problem', 'Rafta 18 kitap var. 6’sı masal, kalanı şiir kitabıdır.\nKaç şiir kitabı vardır?', ['12', '13', '6'], 'Bütün kitaplardan masalları çıkarırız: 18 − 6 = 12.'],
  ],
]
