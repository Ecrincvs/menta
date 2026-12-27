/** 1. sınıf Matematik · 3. Tema: Ölçme (uzunluk ve kütle). Özgün sorular; konu ve düzey: docs/meb/matematik-1-4.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  uzunluk: { ad: 'Uzun, kısa, eşit uzunlukta', meb: ['MAT.1.1.8'], etk: 'uzun-kisa' },
  sirala: { ad: 'Uzunluğa göre sıralama', meb: ['MAT.1.1.8'], etk: 'sirala' },
  olc: { ad: 'Ölçme ve tahmin etme', meb: ['MAT.1.1.8'], etk: 'atas' },
  birim: { ad: 'Uygun ölçme birimi', meb: ['MAT.1.1.8'], etk: 'birim' },
  agir: { ad: 'Ağır ve hafif', meb: ['MAT.1.1.8'], etk: 'agir-hafif' },
  denge: { ad: 'Terazide denge', meb: ['MAT.1.1.8'], etk: 'denge' },
  enagir: { ad: 'En ağır, en hafif', meb: ['MAT.1.1.8'], etk: 'en-agir' },
}

const KIRMIZI = '#e5484d', MAVI = '#2a7fd4', SARI = '#f2b705', YESIL = '#2fa35a'

export const TESTLER: Satir[][] = [
  [
    ['uzunluk', 'Hangi iki kalemin uzunluğu eşittir?', ['Kırmızı ile sarı', 'Kırmızı ile mavi', 'Mavi ile sarı'], 'Kalemler aynı hizadan başlıyor. Kırmızı ile sarı aynı yerde bitiyor, mavi daha kısa.', { kind: 'lengths', items: [{ color: KIRMIZI, len: 6 }, { color: MAVI, len: 4 }, { color: SARI, len: 6 }] }],
    ['uzunluk', 'Mavi kalem ile sarı kalem için hangisi doğrudur?', ['Mavi kalem daha kısadır.', 'Sarı kalem daha kısadır.', 'İkisi eşit uzunluktadır.'], 'İki kalem aynı hizadan başlıyor. Mavi kalem daha önce bitiyor, bu yüzden daha kısadır.', { kind: 'lengths', items: [{ color: MAVI, len: 4 }, { color: SARI, len: 7 }] }],
    ['sirala', 'En uzun kalem hangisidir?', ['Sarı kalem', 'Kırmızı kalem', 'Mavi kalem'], 'Hepsi aynı hizadan başlıyor. En uzağa ulaşan sarı kalem en uzundur.', { kind: 'lengths', items: [{ color: KIRMIZI, len: 6 }, { color: SARI, len: 8 }, { color: MAVI, len: 7 }] }],
    ['olc', 'Kalem kaç ataş uzunluğundadır?', ['6', '5', '7'], 'Ataşlar baştan başlayıp uç uca dizilmiş. Sayınca 6 ataş buluruz.', { kind: 'lengths', items: [{ color: KIRMIZI, len: 6 }], unit: { img: 'paperclip', count: [6] } }],
    ['olc', 'Masanın üst kenarını karışla ölçeceğiz.\nÖlçmeye kenarın neresinden başlarız?', ['Bir ucundan', 'Tam ortasından', 'Herhangi bir yerinden'], 'Ölçmeye bir uçtan başlarız, öbür uca kadar gideriz. Başka yerden başlarsak bir kısmı ölçülmez.'],
    ['birim', 'Sınıfımızın boyunu ölçeceğiz.\nEn uygun birim hangisidir?', ['Adım', 'Parmak', 'Ataş'], 'Sınıf uzundur. Uzun yerleri adımla ölçmek daha kolaydır.'],
    ['agir', 'Teraziye bak.\nHangisi doğrudur?', ['Kitap daha ağırdır.', 'Oyuncak ayı daha ağırdır.', 'İkisi eşit ağırlıktadır.'], 'Kitabın olduğu kefe aşağıda. Aşağıda kalan kefe daha ağırdır.', { kind: 'balance', left: { img: 'teddy' }, right: { img: 'book' }, tilt: 1 }],
    ['denge', 'Terazi dengededir.\n1 armut kaç çilekle aynı ağırlıktadır?', ['6', '5', '7'], 'Kefeler aynı hizada, iki taraf eşit ağırlıkta. Sağ kefede 6 çilek var.', { kind: 'balance', left: { img: 'pear', count: 1 }, right: { img: 'strawberry', count: 6 }, tilt: 0 }],
    ['denge', 'Bu terazi için hangisi doğrudur?', ['Terazi dengededir.', 'Sağ kefe daha ağırdır.', 'Sol kefe daha ağırdır.'], 'İki kefe aynı hizada duruyor. Demek ki iki taraf eşit ağırlıkta.', { kind: 'balance', left: { img: 'apple' }, right: { img: 'orange' }, tilt: 0 }],
    ['enagir', 'Gerçekte en ağır olan hangisidir?', [{ label: 'otobüs', img: 'bus' }, { label: 'bisiklet', img: 'bicycle' }, { label: 'araba', img: 'car' }], 'Araba bisikletten ağırdır. Otobüs arabadan da ağırdır.'],
  ],
  [
    ['uzunluk', 'Kırmızı kalemden daha uzun olan kalem hangisidir?', ['Yeşil kalem', 'Mavi kalem', 'Sarı kalem'], 'Yeşil kalem kırmızıdan ileride bitiyor. Mavi daha kısa, sarı ise kırmızıyla eşit.', { kind: 'lengths', items: [{ color: KIRMIZI, len: 5 }, { color: MAVI, len: 3 }, { color: YESIL, len: 7 }, { color: SARI, len: 5 }] }],
    ['sirala', 'Kalemler kısadan uzuna nasıl sıralanır?', ['Sarı, mavi, kırmızı', 'Kırmızı, mavi, sarı', 'Mavi, kırmızı, sarı'], 'En kısa kalem sarıdır. Sonra mavi gelir. En uzun kalem kırmızıdır.', { kind: 'lengths', items: [{ color: MAVI, len: 4 }, { color: KIRMIZI, len: 7 }, { color: SARI, len: 2 }] }],
    ['sirala', 'Kalemleri uzundan kısaya diziyoruz.\n2. sırada hangi kalem olur?', ['Kırmızı kalem', 'Sarı kalem', 'Mavi kalem'], 'Uzundan kısaya sıra mavi, kırmızı, sarı olur. 2. sırada kırmızı vardır.', { kind: 'lengths', items: [{ color: SARI, len: 3 }, { color: MAVI, len: 8 }, { color: KIRMIZI, len: 5 }] }],
    ['olc', 'Hangi kalem 5 ataş uzunluğundadır?', ['Sarı kalem', 'Mavi kalem', 'Kırmızı kalem'], 'Ataşları sayarız: mavide 4, sarıda 5, kırmızıda 6 ataş var.', { kind: 'lengths', items: [{ color: MAVI, len: 4 }, { color: SARI, len: 5 }, { color: KIRMIZI, len: 6 }], unit: { img: 'paperclip', count: [4, 5, 6] } }],
    ['birim', 'Bir silginin boyunu ölçeceğiz.\nHangisiyle ölçmek daha kolaydır?', ['Parmakla', 'Adımla', 'Kulaçla'], 'Silgi küçüktür. Küçük şeyleri parmakla ölçeriz; adım ve kulaç çok uzun kalır.'],
    ['birim', 'Kollarımızı iki yana açıyoruz.\nBir elimizin ucundan öbür elimizin ucuna ne denir?', ['Kulaç', 'Karış', 'Adım'], 'İki yana açılan kolların uçları arasına kulaç denir. Karış tek elle, adım ayakla yapılır.'],
    ['agir', 'Terazide armut ve limon var.\nHangisi doğrudur?', ['Limon daha hafiftir.', 'Armut daha hafiftir.', 'İkisi eşit ağırlıktadır.'], 'Limonun olduğu kefe yukarıda kaldı. Yukarıda kalan kefe daha hafiftir.', { kind: 'balance', left: { img: 'pear' }, right: { img: 'lemon' }, tilt: -1 }],
    ['agir', 'Terazinin bir kefesi aşağı indi.\nAşağı inen kefe için hangisi doğrudur?', ['Daha ağırdır.', 'Daha hafiftir.', 'İçi boştur.'], 'Eşit kollu terazide ağır olan taraf aşağı iner, hafif olan yukarı çıkar.'],
    ['denge', 'Terazi dengededir. Kitap ile elmaların yerini değiştiriyoruz.\nNe olur?', ['Terazi yine dengede kalır.', 'Kitabın kefesi aşağı iner.', 'Elmaların kefesi aşağı iner.'], 'Kitap ile 3 elma eşit ağırlıkta. Yerleri değişince ağırlıkları değişmez, denge bozulmaz.', { kind: 'balance', left: { img: 'book', count: 1 }, right: { img: 'apple', count: 3 }, tilt: 0 }],
    ['enagir', 'Bu hayvanları gerçek ağırlıklarına göre hafiften ağıra diziyoruz.\nOrtada hangisi olur?', [{ label: 'köpek', img: 'dog' }, { label: 'at', img: 'horse' }, { label: 'civciv', img: 'chick' }], 'En hafif olan civciv başta, en ağır olan at sonda durur. Köpek ikisinin ortasındadır.'],
  ],
  [
    ['uzunluk', 'Ela’nın atkısı Bora’nın atkısından uzundur.\nHangi atkı daha kısadır?', ['Bora’nın atkısı', 'Ela’nın atkısı', 'İkisi eşittir'], 'Ela’nın atkısı uzun olansa Bora’nın atkısı kısa olandır.'],
    ['sirala', 'Kavak çamdan uzundur. Çam, elma ağacından uzundur.\nEn kısa ağaç hangisidir?', ['Elma ağacı', 'Çam', 'Kavak'], 'Uzundan kısaya sıra kavak, çam, elma ağacıdır. En kısa olan elma ağacıdır.'],
    ['olc', 'Umut bir ipi ataşlarla ölçtü. Ataşların arasında boşluk bıraktı.\nUmut ne yapmalıydı?', ['Ataşları uç uca dizmeliydi.', 'Ataşları üst üste koymalıydı.', 'Boşlukları büyütmeliydi.'], 'Boşluk kalırsa ya da ataşlar üst üste gelirse sonuç yanlış çıkar. Ataşlar uç uca dizilir.'],
    ['olc', 'Nil bu kalem için “8 ataş” diye tahmin etti. Sonra kalemi ölçtü.\nNil’in tahmini için hangisi doğrudur?', ['Sonuçtan büyüktür.', 'Sonuçtan küçüktür.', 'Sonuca eşittir.'], 'Ataşları sayınca 6 buluruz. 8, 6’dan büyüktür.', { kind: 'lengths', items: [{ color: YESIL, len: 6 }], unit: { img: 'paperclip', count: [6] } }],
    ['birim', 'Hangisinde uygun birim seçilmiştir?', ['Bahçenin boyu: adım', 'Kalemin boyu: kulaç', 'Yolun boyu: parmak'], 'Bahçe uzundur, adımla ölçülür. Kalem için kulaç çok uzun, yol için parmak çok kısadır.'],
    ['birim', 'Aynı masayı önce parmakla, sonra karışla ölçtük.\nHangisinde daha büyük bir sayı buluruz?', ['Parmakla ölçünce', 'Karışla ölçünce', 'İkisinde de aynı'], 'Parmak karıştan kısadır. Kısa birimden daha çok gerekir, sayı daha büyük çıkar.'],
    ['agir', 'Aynı büyüklükte iki torba var. Birine pamuk, birine taş doldurduk.\nHangi torba daha ağırdır?', ['Taş dolu torba', 'Pamuk dolu torba', 'İkisi eşittir'], 'Büyüklükleri aynı olsa da taş pamuktan ağırdır. Ağırlık yalnız büyüklükle anlaşılmaz.'],
    ['denge', 'Elmalar eştir. Terazi dengededir. Sol kefeye 1 elma daha koyuyoruz.\nNe olur?', ['Sol kefe aşağı iner.', 'Sağ kefe aşağı iner.', 'Terazi dengede kalır.'], 'Sol kefede 3, sağ kefede 2 elma olur. Sol taraf ağırlaşır ve aşağı iner.', { kind: 'balance', left: { img: 'apple', count: 2 }, right: { img: 'apple', count: 2 }, tilt: 0 }],
    ['denge', 'Bir top 4 bilyeyle, bir kupa 7 bilyeyle dengededir. Bilyeler eştir.\nHangisi daha ağırdır?', ['Kupa', 'Top', 'İkisi eşittir'], 'Bilyeler eş olduğu için sayılarına bakarız. 7 bilye 4 bilyeden ağırdır, kupa daha ağırdır.'],
    ['enagir', 'Kedi fareden ağırdır. Köpek kediden ağırdır.\nHafiften ağıra doğru sıra hangisidir?', ['Fare, kedi, köpek', 'Köpek, kedi, fare', 'Kedi, fare, köpek'], 'En hafif olan fareyle başlarız. Sonra kedi, en sonda en ağır olan köpek gelir.'],
  ],
  [
    ['uzunluk', 'Mavi ip ile sarı ip eşit uzunluktadır. Kırmızı ip mavi ipten kısadır.\nHangisi doğrudur?', ['Sarı ip kırmızı ipten uzundur.', 'Kırmızı ip sarı ipten uzundur.', 'Mavi ip sarı ipten uzundur.'], 'Sarı ip maviyle eşittir. Kırmızı maviden kısaysa sarıdan da kısadır.'],
    ['sirala', 'Arda’nın kalemi en uzun değil. En kısa da değil.\nHangi kalem Arda’nındır?', ['Kırmızı kalem', 'Mavi kalem', 'Sarı kalem'], 'En uzun kalem mavi, en kısa kalem sarıdır. Geriye kırmızı kalır.', { kind: 'lengths', items: [{ color: MAVI, len: 8 }, { color: SARI, len: 3 }, { color: KIRMIZI, len: 6 }] }],
    ['sirala', 'Eşyaları aynı ataşlarla ölçtük.\nUzundan kısaya doğru sıra hangisidir?', ['Fırça, makas, kaşık', 'Kaşık, makas, fırça', 'Fırça, kaşık, makas'], 'Ataş sayısı çok olan daha uzundur: fırça 9, makas 7, kaşık 5.', { kind: 'tablo', satirlar: [['Eşya', 'Ataş sayısı'], ['Kaşık', '5'], ['Fırça', '9'], ['Makas', '7']] }],
    ['olc', 'Derin odayı 9 adım, dedesi aynı odayı 6 adım ölçtü.\nSonuçlar neden farklıdır?', ['Adımlarının boyu farklıdır.', 'Oda sonradan kısalmıştır.', 'Dedesi daha hızlı yürümüştür.'], 'Dedesinin adımı daha uzundur. Uzun adımla daha az adım atılır.'],
    ['olc', 'Kaleme bakıp Ece 4, Ali 10, Su 6 ataş tahmin etti.\nEn yakın tahmin kimindir?', ['Su’nun', 'Ece’nin', 'Ali’nin'], 'Kalem 7 ataş uzunluğunda. 7’ye en yakın tahmin 6’dır.', { kind: 'lengths', items: [{ color: MAVI, len: 7 }], unit: { img: 'paperclip', count: [7] } }],
    ['birim', 'Hangisini karışla ölçmek en uygundur?', ['Okul sırasının boyunu', 'Silginin boyunu', 'Okul bahçesinin boyunu'], 'Silgi karıştan küçüktür, bahçe ise çok uzundur. Sıra karışla kolayca ölçülür.'],
    ['agir', 'Bir kefeye şişirilmiş büyük bir balon, öbürüne bir karpuz koyduk.\nNe olur?', ['Karpuzun kefesi aşağı iner.', 'Balonun kefesi aşağı iner.', 'İki kefe aynı hizada durur.'], 'Balon büyük görünse de içi hava doludur, çok hafiftir. Ağır olan karpuz aşağı iner.'],
    ['denge', 'Elmalar eştir. Terazi dengededir.\nNe yaparsak terazi yine dengede kalır?', ['İki kefeden de 1 elma alırsak', 'Yalnız soldan 1 elma alırsak', 'Yalnız sağa 1 elma koyarsak'], 'İki taraftan da aynı sayıda elma alınca kefelerde 2 ve 2 elma kalır, denge bozulmaz.', { kind: 'balance', left: { img: 'apple', count: 3 }, right: { img: 'apple', count: 3 }, tilt: 0 }],
    ['denge', 'Armutlar eş, limonlar eştir. 1 armut 2 limonla dengededir.\n2 armut kaç limonla dengede olur?', ['4', '2', '3'], 'Her armut için 2 limon koyarız. 2 limon, 2 limon daha: 4 limon.', { kind: 'balance', left: { img: 'pear', count: 1 }, right: { img: 'lemon', count: 2 }, tilt: 0 }],
    ['enagir', 'Kutuları eş bilyelerle tarttık.\nEn ağır da en hafif de olmayan kutu hangisidir?', ['Mavi kutu', 'Sarı kutu', 'Yeşil kutu'], 'Yeşil 8 bilyeyle en ağır, sarı 3 bilyeyle en hafiftir. Mavi ikisinin arasındadır.', { kind: 'tablo', satirlar: [['Kutu', 'Bilye sayısı'], ['Mavi', '6'], ['Sarı', '3'], ['Yeşil', '8']] }],
  ],
]
