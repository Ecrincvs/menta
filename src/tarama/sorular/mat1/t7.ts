/** 1. sınıf Matematik · 7. Tema: Veri. Özgün sorular; konu ve düzey: docs/meb/matematik-1-4.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  topla: { ad: 'Veri toplama', meb: ['MAT.1.4.1'], etk: 'veri-topla' },
  yap: { ad: 'Çetele oluşturma', meb: ['MAT.1.4.1'], etk: 'cetele-yap' },
  oku: { ad: 'Çetele okuma', meb: ['MAT.1.4.1'], etk: 'cetele-oku' },
  grafik: { ad: 'Nesne grafiği', meb: ['MAT.1.4.1'], etk: 'grafik-oku' },
  encok: { ad: 'En çok ve en az', meb: ['MAT.1.4.1'], etk: 'en-cok-az' },
  fark: { ad: 'Kaç fazla, toplam kaç', meb: ['MAT.1.4.1'], etk: 'fark-toplam' },
}

export const TESTLER: Satir[][] = [
  [
    ['topla', 'Arkadaşlarımıza sorup öğrendiğimiz bilgilere ne denir?', ['Veri', 'Kenar', 'Örüntü'], 'Sorarak, sayarak ya da gözleyerek topladığımız bilgilere veri deriz.'],
    ['topla', 'Resimde kaç tane elma vardır?', ['3', '2', '6'], 'Yalnız elmaları sayarız: 3 elma vardır. Armutları ve muzu saymayız.', { kind: 'images', imgs: ['apple', 'pear', 'apple', 'banana', 'pear', 'apple'] }],
    ['yap', 'Çetelede her çocuk için bir çizgi çekiyoruz.\n4 çocuk için hangisini çizeriz?', ['| | | |', '| | |', '| |'], 'Her çocuğa bir çizgi düşer. 4 çocuk için 4 çizgi çizeriz.'],
    ['oku', 'Çeteleye göre kediyi kaç çocuk seçmiştir?', ['6', '5', '7'], 'Beşli demet 5 eder. Yanında 1 çizgi daha var: 5 + 1 = 6.', { kind: 'tally', rows: [{ label: 'Kedi', img: 'cat', count: 6 }, { label: 'Köpek', img: 'dog', count: 4 }] }],
    ['oku', 'Hangi meyvenin karşısında beşli demet vardır?', ['Armut', 'Elma', 'Muz'], 'Armudun dört çizgisi eğik bir çizgiyle bağlanmıştır. Bu, beşli demettir.', { kind: 'tally', rows: [{ label: 'Elma', img: 'apple', count: 3 }, { label: 'Armut', img: 'pear', count: 5 }, { label: 'Muz', img: 'banana', count: 4 }] }],
    ['grafik', 'Grafikte bir otoparktaki araçlar var.\nOtoparkta kaç otobüs vardır?', ['2', '4', '5'], 'Otobüs satırında 2 resim vardır. Her resim bir otobüsü gösterir.', { kind: 'pictograph', rows: [{ label: 'Araba', img: 'car', count: 5 }, { label: 'Otobüs', img: 'bus', count: 2 }, { label: 'Kamyon', img: 'truck', count: 4 }] }],
    ['grafik', 'Grafiğe göre hangi hayvandan 4 tane vardır?', ['Arı', 'Kelebek', 'Karınca'], 'Satırlardaki resimleri sayarız. Arı satırında 4 resim vardır.', { kind: 'pictograph', rows: [{ label: 'Kelebek', img: 'butterfly', count: 3 }, { label: 'Karınca', img: 'ant', count: 5 }, { label: 'Arı', img: 'bee', count: 4 }] }],
    ['encok', 'Tabloda çocukların sevdiği sporlar var.\nEn çok hangi spor sevilmektedir?', ['Koşu', 'Yüzme', 'Futbol'], '8, 6 ve 4 sayılarının en büyüğü 8’dir. 8 çocuk koşuyu sevmektedir.', { kind: 'tablo', satirlar: [['Spor', 'Çocuk'], ['Yüzme', '6'], ['Futbol', '4'], ['Koşu', '8']] }],
    ['encok', 'Çeteleye göre en az seçilen renk hangisidir?', ['Sarı', 'Mavi', 'Yeşil'], 'Sarının 2, mavinin 4, yeşilin 7 çizgisi vardır. En az çizgi sarıdadır.', { kind: 'tally', rows: [{ label: 'Mavi', count: 4 }, { label: 'Sarı', count: 2 }, { label: 'Yeşil', count: 7 }] }],
    ['fark', 'Sepetteki elmaların sayısı limonların sayısından kaç fazladır?', ['2', '8', '3'], '5 elma, 3 limon var. Farkı çıkarma ile buluruz: 5 − 3 = 2.', { kind: 'tablo', satirlar: [['Meyve', 'Sayısı'], ['Elma', '5'], ['Limon', '3']] }],
  ],
  [
    ['topla', 'Ada, sınıfta en sevilen meyveyi merak ediyor.\nArkadaşlarına ne sormalıdır?', ['En sevdiğin meyve hangisi?', 'Bugün kaç bardak su içtin?', 'Meyveler nerede satılır?'], 'Ada merak ettiği şeyi sormalıdır. Cevaplar sevilen meyveyi göstermelidir.'],
    ['yap', 'Parkta 7 kuş görüldü.\nHangi çocuğun çetelesi doğrudur?', [{ label: 'Can', visual: { kind: 'tally', rows: [{ label: 'Kuş', count: 7 }] } }, { label: 'Ege', visual: { kind: 'tally', rows: [{ label: 'Kuş', count: 6 }] } }, { label: 'Su', visual: { kind: 'tally', rows: [{ label: 'Kuş', count: 8 }] } }], 'Bir beşli demet ve 2 çizgi 7 eder. Bu, Can’ın çetelesidir.'],
    ['yap', 'Çetelede 4 çizgi var.\nBeşinci çizgiyi nasıl çizeriz?', ['Dört çizginin üstünden eğik geçiririz.', 'Dört çizgiden çok uzağa çizeriz.', 'Dört çizgiyi silip yerine çizeriz.'], 'Beşinci çizgi ilk dört çizgiyi bağlar. Böylece beşli demet olur ve kolay sayarız.'],
    ['oku', 'Çocuklar masal, şiir ya da bilmece seçti.\nMasalı kaç çocuk seçmiştir?', ['8', '7', '9'], 'Beşli demetten sonra 3 çizgi var. 5’ten ileri sayarız: 6, 7, 8.', { kind: 'tally', rows: [{ label: 'Masal', count: 8 }, { label: 'Şiir', count: 5 }, { label: 'Bilmece', count: 3 }] }],
    ['grafik', 'Grafikte tabaktaki meyveler gösterilmiştir.\nTabakta kaç çeşit meyve vardır?', ['3', '6', '14'], 'Her satır bir çeşittir. Çilek, limon ve üzüm olmak üzere 3 çeşit vardır.', { kind: 'pictograph', rows: [{ label: 'Çilek', img: 'strawberry', count: 6 }, { label: 'Limon', img: 'lemon', count: 3 }, { label: 'Üzüm', img: 'grapes', count: 5 }] }],
    ['grafik', 'Grafikte çocukların okuduğu kitaplar var.\nHangi cümle doğrudur?', ['Ozan 2 kitap okudu.', 'Nil 5 kitap okudu.', 'Lina 4 kitap okudu.'], 'Ozan’ın satırında 2 kitap vardır. Nil 4, Lina 5 kitap okumuştur.', { kind: 'pictograph', rows: [{ label: 'Nil', img: 'book', count: 4 }, { label: 'Ozan', img: 'book', count: 2 }, { label: 'Lina', img: 'book', count: 5 }] }],
    ['encok', 'Tabloda kütüphaneye gelen çocuk sayıları var.\nHangi gün pazartesiden daha az çocuk gelmiştir?', ['Çarşamba', 'Salı', 'Perşembe'], 'Pazartesi 5 çocuk gelmiştir. 5’ten küçük olan tek sayı 3’tür, o da çarşambanın sayısıdır.', { kind: 'tablo', satirlar: [['Gün', 'Çocuk'], ['Pazartesi', '5'], ['Salı', '9'], ['Çarşamba', '3'], ['Perşembe', '7']] }],
    ['encok', 'Hangi iki oyuncağın sayısı eşittir?', ['Top ve uçurtma', 'Top ve ayıcık', 'Ayıcık ve uçurtma'], 'Top ve uçurtma satırlarının ikisinde de 4 resim vardır. Ayıcık 6 tanedir.', { kind: 'pictograph', rows: [{ label: 'Top', img: 'ball', count: 4 }, { label: 'Ayıcık', img: 'teddy', count: 6 }, { label: 'Uçurtma', img: 'kite', count: 4 }] }],
    ['fark', 'Her çocuk bir içecek seçti.\nToplam kaç çocuk içecek seçmiştir?', ['10', '6', '2'], '6 çocuk süt, 4 çocuk ayran seçti: 6 + 4 = 10.', { kind: 'tally', rows: [{ label: 'Süt', count: 6 }, { label: 'Ayran', count: 4 }] }],
    ['fark', 'Mavi balonların sayısı kırmızı balonların sayısından kaç azdır?', ['3', '15', '6'], '9 kırmızı, 6 mavi balon var. Farkı buluruz: 9 − 6 = 3.', { kind: 'tablo', satirlar: [['Balon', 'Sayısı'], ['Kırmızı', '9'], ['Mavi', '6']] }],
  ],
  [
    ['topla', '1/A sınıfında en sevilen rengi bulmak istiyoruz.\nSoruyu kimlere sormalıyız?', ['1/A sınıfındaki çocuklara', 'Yalnız 1/A öğretmenine', 'Parkta oynayan çocuklara'], '1/A sınıfını merak ediyoruz. Bu yüzden o sınıftaki çocuklara sorarız.'],
    ['topla', 'Kutuda karışık renkli boncuklar var. Her renkten kaç tane olduğunu bulacağız.\nÖnce ne yapmalıyız?', ['Renklerine göre ayırmalıyız.', 'Karışık ipe dizmeliyiz.', 'Yalnız mavileri saymalıyız.'], 'Aynı renkleri bir araya koyarsak her rengi kolayca ve doğru sayarız.'],
    ['yap', 'Derya 8 ağaç için bir beşli demet çizdi.\nDemetin yanına kaç çizgi daha çizmelidir?', ['3', '8', '5'], 'Beşli demet 5 ağacı gösterir. 8 olması için 3 çizgi daha gerekir: 5 + 3 = 8.'],
    ['oku', 'Bu çetele sayılarla nasıl yazılır?', ['Elma 7, kiraz 5, muz 9', 'Elma 6, kiraz 5, muz 8', 'Elma 7, kiraz 4, muz 9'], 'Demetleri 5 sayar, kalan çizgileri ekleriz: elma 7, kiraz 5, muz 9.', { kind: 'tally', rows: [{ label: 'Elma', count: 7 }, { label: 'Kiraz', count: 5 }, { label: 'Muz', count: 9 }] }],
    ['oku', 'Çetelede iki beşli demet ve 2 çizgi var.\nBu çetele hangi sayıyı gösterir?', ['12', '7', '4'], 'Demetleri beşer sayarız: 5, 10. Sonra 2 çizgiyi ekleriz: 11, 12.'],
    ['grafik', 'Grafikte oyuncak dolabındaki taşıtlar var.\nGrafiğe göre hangi bilgi yanlıştır?', ['Uçak sayısı 3’tür.', 'Tren sayısı 3’tür.', 'Araba sayısı 2’dir.'], 'Uçak satırında 5 resim vardır. Uçak sayısı 3 değil, 5’tir.', { kind: 'pictograph', rows: [{ label: 'Tren', img: 'train', count: 3 }, { label: 'Uçak', img: 'airplane', count: 5 }, { label: 'Araba', img: 'car', count: 2 }] }],
    ['grafik', 'Ada 2 yıldız daha kazanırsa yıldızlarının sayısı kiminkine eşit olur?', ['Kaya', 'Selin', 'Ege'], 'Ada’nın 3 yıldızı var, 2 daha kazanırsa 5 olur. Kaya’nın da 5 yıldızı vardır.', { kind: 'pictograph', rows: [{ label: 'Ada', img: 'star', count: 3 }, { label: 'Kaya', img: 'star', count: 5 }, { label: 'Selin', img: 'star', count: 4 }, { label: 'Ege', img: 'star', count: 6 }] }],
    ['encok', 'Tablodaki meyveler en çoktan en aza nasıl sıralanır?', ['Kivi, muz, üzüm', 'Üzüm, muz, kivi', 'Muz, kivi, üzüm'], 'Sayıları büyükten küçüğe sıralarız: kivi 9, muz 7, üzüm 4.', { kind: 'tablo', satirlar: [['Meyve', 'Seçen çocuk'], ['Muz', '7'], ['Üzüm', '4'], ['Kivi', '9']] }],
    ['fark', 'Çocuklar okula üç yolla geliyor.\nEn kalabalık grup, en küçük gruptan kaç kişi fazladır?', ['6', '3', '10'], 'En kalabalık grup 8, en küçük grup 2 kişidir: 8 − 2 = 6.', { kind: 'tablo', satirlar: [['Geliş', 'Çocuk'], ['Yürüyerek', '8'], ['Servisle', '5'], ['Bisikletle', '2']] }],
    ['fark', 'Grafikte sepetteki sebzeler gösterilmiştir.\nSepette toplam kaç sebze vardır?', ['12', '9', '11'], 'Bütün satırları toplarız: 3 + 4 = 7, 7 + 5 = 12.', { kind: 'pictograph', rows: [{ label: 'Havuç', img: 'carrot', count: 3 }, { label: 'Domates', img: 'tomato', count: 4 }, { label: 'Brokoli', img: 'broccoli', count: 5 }] }],
  ],
  [
    ['topla', 'Hangi sorunun cevabı çocuktan çocuğa değişebilir?', ['En sevdiğin hayvan hangisi?', 'Bir haftada kaç gün var?', 'Üçgenin kaç köşesi var?'], 'Herkes başka bir hayvanı sevebilir. Haftanın 7 günü, üçgenin 3 köşesi ise hiç değişmez.'],
    ['yap', 'Resimdeki elmalar çetelede gösterilecek.\nElma için ne çizilmelidir?', ['Bir beşli demet', 'Dört tek çizgi', 'Bir demet ve iki çizgi'], 'Resimde 5 elma vardır. 5 elmayı bir beşli demetle gösteririz.', { kind: 'images', imgs: ['apple', 'lemon', 'apple', 'apple', 'lemon', 'apple', 'apple'] }],
    ['yap', 'Ekin 9 çocuk için iki beşli demet çizdi.\nEkin nasıl bir yanlış yaptı?', ['1 çocuk fazla gösterdi.', '1 çocuk eksik gösterdi.', '2 çocuk fazla gösterdi.'], 'İki beşli demet 10 eder. 10, 9’dan 1 fazladır.'],
    ['oku', 'Müzik satırına 2 çizgi daha ekleniyor.\nMüzik seçenlerin sayısı kaç olur?', ['8', '6', '9'], 'Müzik satırı şimdi 6’yı gösterir. 2 çizgi eklenince 6 + 2 = 8 olur.', { kind: 'tally', rows: [{ label: 'Resim', count: 7 }, { label: 'Müzik', count: 6 }] }],
    ['grafik', 'Tablodaki sayılarla nesne grafiği yapılacak.\nEn uzun satır hangisi olur?', ['Balık', 'Kedi', 'Kuş'], 'Sayısı en çok olanın satırında en çok resim olur. Balık 6 tanedir.', { kind: 'tablo', satirlar: [['Hayvan', 'Sayısı'], ['Kedi', '4'], ['Balık', '6'], ['Kuş', '3']] }],
    ['grafik', 'Eren 3 kitap okudu ama grafikte satırı yanlış çizildi.\nEren’in satırında ne yapılmalıdır?', ['2 resim silinmeli.', '2 resim eklenmeli.', '3 resim silinmeli.'], '3 kitap için 3 resim gerekir. Satırda 5 resim var: 5 − 3 = 2 resim silinir.', { kind: 'pictograph', rows: [{ label: 'Eren', img: 'book', count: 5 }, { label: 'Asel', img: 'book', count: 4 }] }],
    ['encok', 'Tablo yapıldıktan sonra 3 çocuk daha saklambacı seçti.\nŞimdi en çok seçilen oyun hangisidir?', ['Saklambaç', 'Körebe', 'İp atlama'], 'Saklambaç 7 + 3 = 10 oldu. 10, körebenin 9’undan büyüktür.', { kind: 'tablo', satirlar: [['Oyun', 'Çocuk'], ['Saklambaç', '7'], ['Körebe', '9'], ['İp atlama', '5']] }],
    ['encok', 'Tabloya göre sayısı en az olan meyve hangisidir?', ['Armut', 'Elma', 'Muz'], 'Armut, elmadan 2 azdır: 6 − 2 = 4. 4, hem 5’ten hem 6’dan küçüktür.', { kind: 'tablo', satirlar: [['Meyve', 'Sayısı'], ['Elma', '6'], ['Armut', 'Elmadan 2 az'], ['Muz', '5']] }],
    ['fark', '15 çocuğun her biri bir hayvan seçti.\nKuşu kaç çocuk seçmiştir?', ['4', '11', '5'], 'Kedi ve köpeği 6 + 5 = 11 çocuk seçti. 15 − 11 = 4 çocuk kuşu seçti.', { kind: 'tablo', satirlar: [['Hayvan', 'Çocuk'], ['Kedi', '6'], ['Köpek', '5'], ['Kuş', '?']] }],
    ['fark', 'Cuma ve cumartesi günleri satılan gözlemelerin toplamı, pazar günü satılanlardan kaç fazladır?', ['3', '15', '4'], 'Önce toplarız: 8 + 7 = 15. Sonra farkı buluruz: 15 − 12 = 3.', { kind: 'tablo', satirlar: [['Gün', 'Gözleme'], ['Cuma', '8'], ['Cumartesi', '7'], ['Pazar', '12']] }],
  ],
]
