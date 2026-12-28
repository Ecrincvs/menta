/** 1. sınıf Hayat Bilgisi · 1. Öğrenme Alanı: Ben ve Okulum. Özgün sorular; konu ve düzey: docs/meb/hayat-bilgisi-1-3.txt */
import type { Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  tanisma: { ad: 'Tanışma ve arkadaşlık', meb: ['HB.1.1.1'], etk: 'tanisma' },
  okul: { ad: 'Okulun bölümleri ve çalışanları', meb: ['HB.1.1.2'], etk: 'okul-bolumleri' },
  seref: { ad: 'Şeref köşesi', meb: ['HB.1.1.2'], etk: 'seref-kosesi' },
  kural: { ad: 'Sınıf ve okul kuralları', meb: ['HB.1.1.3'], etk: 'kurallar' },
  oyun: { ad: 'Oyun kuralları', meb: ['HB.1.1.3'], etk: 'oyun-kurallari' },
  duygu: { ad: 'Duygularımız', meb: ['HB.1.1.4'], etk: 'duygular' },
  ozellik: { ad: 'Fiziksel özelliklerimiz', meb: ['HB.1.1.4'], etk: 'dedektif' },
}

export const TESTLER: Satir[][] = [
  [
    ['tanisma', 'Deniz yeni bir arkadaşla tanışacak.\nSöze nasıl başlaması uygundur?', ['Merhaba!', 'Afiyet olsun!', 'Geçmiş olsun!'], 'Tanışırken önce selam veririz. “Merhaba” bir selamlaşma sözüdür.'],
    ['okul', 'Teneffüste bir masal kitabı seçmek istiyorsun.\nOkulda nereye gidersin?', ['Kütüphaneye', 'Kantine', 'Müdür odasına'], 'Kitaplar kütüphanede durur. Orada kitap seçer ve sessizce okuruz.'],
    ['okul', 'Koridoru süpüren, çöpleri toplayan okul çalışanı kimdir?', ['Yardımcı personel', 'Müdür yardımcısı', 'Sınıf öğretmeni'], 'Yardımcı personel okulumuzun temiz ve düzenli kalması için çalışır.', { kind: 'image', img: 'broom' }],
    ['seref', 'Sınıfımızdaki şeref köşesinde hangisi yer alır?', [{ label: 'Türk bayrağı', img: 'trflag' }, { label: 'Harita', img: 'map' }, { label: 'Saat', img: 'clock' }], 'Bayrağımız şeref köşesinde yer alır. Harita ve saat şeref köşesinin parçası değildir.'],
    ['kural', 'Zeynep derste bir şey söylemek istiyor.\nNe yapmalıdır?', ['Parmak kaldırmalı', 'Yerinden bağırmalı', 'Ayağa kalkıp gezmeli'], 'Derste parmak kaldırır, söz alınca konuşuruz. Böylece herkes birbirini duyar.'],
    ['kural', 'Okulun koridorunda nasıl ilerleriz?', ['Sakin yürürüz.', 'Koşarak geçeriz.', 'Kayarak gideriz.'], 'Koridorda koşarsak düşebilir ya da birine çarpabiliriz. Bu yüzden sakin yürürüz.'],
    ['oyun', 'Kaydırağın önünde sıra var. Sen de kaymak istiyorsun.\nNe yaparsın?', ['Sıranın sonuna geçerim.', 'Sıranın önüne geçerim.', 'Öndeki çocuğu iterim.'], 'Sonradan gelen, sıranın sonuna geçer. Böylece kimsenin hakkı yenmez.'],
    ['duygu', 'Resimdeki yüz hangi duyguyu gösteriyor?', ['Üzüntü', 'Sevinç', 'Şaşkınlık'], 'Gözünden yaş akıyor, ağzı aşağı bakıyor. Bu yüz üzüntüyü gösterir.', { kind: 'image', img: 'sad' }],
    ['duygu', 'Efe’nin kaybolan kedisi eve geri döndü.\nEfe ne hisseder?', ['Sevinç', 'Üzüntü', 'Kızgınlık'], 'Sevdiğimiz bir canlıya yeniden kavuşunca seviniriz.'],
    ['ozellik', 'Hangisi fiziksel bir özelliktir?', ['Göz rengi', 'Heyecan', 'Soyadı'], 'Fiziksel özellikler dış görünüşümüzle ilgilidir. Heyecan ise bir duygudur.'],
  ],
  [
    ['tanisma', 'Yeni arkadaşın “Benim adım Ece.” dedi.\nSen ne söylersin?', ['Memnun oldum, ben Arda.', 'Adını sormadım ki.', 'Benim adım daha güzel.'], 'Adını söyleyen arkadaşımıza memnun olduğumuzu belirtir, biz de adımızı söyleriz.'],
    ['tanisma', 'Biriyle tanışırken nereye bakarız?', ['Onun yüzüne', 'Yerdeki halıya', 'Camdan dışarıya'], 'Tanışırken göz teması kurarız. Bu, karşımızdakini dinlediğimizi gösterir.'],
    ['okul', 'Nehir teneffüste ayran almak istiyor.\nNereye gitmelidir?', ['Kantine', 'Kütüphaneye', 'Öğretmenler odasına'], 'Okulda yiyecek ve içecek kantinde satılır.'],
    ['seref', 'Şeref köşesi sınıfın neresindedir?', ['Yazı tahtasının üstünde', 'Kitap dolabının içinde', 'Sınıf kapısının arkasında'], 'Şeref köşesi, herkesin görebilmesi için yazı tahtasının üstünde bulunur.'],
    ['kural', 'Can, Defne’nin silgisini kullanmak istiyor.\nCan ne yapmalıdır?', ['Defne’den izin istemeli', 'Silgiyi sessizce almalı', 'Silgiyi çantasına koymalı'], 'Silgi Defne’nindir. Başkasının eşyasını kullanmadan önce izin isteriz.'],
    ['oyun', 'Kardelen yarışı kaybetti.\nKazanan arkadaşına ne demesi güzel olur?', ['Tebrik ederim!', 'Seninle oynamam!', 'Sen hile yaptın!'], 'Oyunda kazanmak da kaybetmek de vardır. Kazananı tebrik etmek nazik bir davranıştır.'],
    ['duygu', 'Selim kutuyu açınca yüzü resimdeki gibi oldu.\nSelim ne hissediyor?', ['Şaşkınlık', 'Üzüntü', 'Kızgınlık'], 'Gözleri ve ağzı açık, kaşları yukarıda. Beklemediğimiz bir şey görünce böyle şaşırırız.', { kind: 'image', img: 'surprised' }],
    ['duygu', 'Aylin’in en sevdiği oyuncağı kırıldı.\nAylin’in yüzü nasıl olur?', [{ label: 'Üzgün', img: 'sad' }, { label: 'Neşeli', img: 'grin' }, { label: 'Uykulu', img: 'sleepy' }], 'Sevdiğimiz bir eşya kırılınca üzülürüz. Üzüntümüz yüzümüzden belli olur.'],
    ['ozellik', 'Büyürken bizde hangi değişiklik olur?', ['Boyumuz uzar.', 'Boyumuz kısalır.', 'Adımız değişir.'], 'Çocuklar büyüdükçe boyları uzar, kiloları artar. Adımız ise aynı kalır.'],
    ['ozellik', 'Berk “Saçlarım kısa ve siyah.” dedi.\nBerk neyini anlatıyor?', ['Dış görünüşünü', 'Duygularını', 'Sevdiği oyunu'], 'Saçın uzunluğu ve rengi dış görünüşle ilgilidir. Bunlar fiziksel özelliktir.'],
  ],
  [
    ['tanisma', 'Arkadaşın kendini tanıtıyor. Aklına bir soru geldi.\nSorunu ne zaman sorarsın?', ['Onun sözü bitince', 'O konuşurken', 'O söze başlarken'], 'Konuşan kişinin sözünü kesmeyiz. Sözü bitince sorumuzu sorarız.'],
    ['tanisma', 'Ada yüzmeyi ve resmi sever. Onur resmi ve futbolu sever.\nİkisinin ortak yönü hangisidir?', ['Resmi sevmeleri', 'Yüzmeyi sevmeleri', 'Futbolu sevmeleri'], 'Resim ikisinin de sevdiği şeydir. Yüzmeyi yalnız Ada, futbolu yalnız Onur sever.'],
    ['okul', 'Okulda hangi eşleştirme yanlıştır?', ['Kantin → kitap okunur', 'Lavabo → el yıkanır', 'Sınıf → ders yapılır'], 'Kantinde yiyecek ve içecek satılır. Kitap okumak için kütüphaneye gideriz.'],
    ['okul', 'Okul müdürünün görevi hangisidir?', ['Okulu yönetmek', 'Kantinde satış yapmak', 'Koridorları süpürmek'], 'Müdür okulu yönetir. Kantinde kantin görevlisi, temizlikte yardımcı personel çalışır.'],
    ['seref', 'Şeref köşesinde hangisi bulunmaz?', ['Ders programı', 'İstiklâl Marşı', 'Gençliğe Hitabe'], 'Şeref köşesinde bayrak, Atatürk portresi, İstiklâl Marşı ve Gençliğe Hitabe vardır.'],
    ['kural', 'Öğretmen ders anlatırken Yağmur yüksek sesle konuşuyor.\nBunun sonucu ne olur?', ['Arkadaşları dersi duyamaz.', 'Ders zili daha erken çalar.', 'Herkes dersi iyi anlar.'], 'Gürültü olunca dersi dinlemek zorlaşır. Sessiz olmak herkesin hakkını korur.'],
    ['kural', 'Hangi kurala hem sınıfta hem bahçede uyarız?', ['Çöpü çöp kutusuna atmak', 'Tahtayı izinsiz silmemek', 'Derste parmak kaldırmak'], 'Her yeri temiz tutarız. Tahta ve ders ise sınıftadır.'],
    ['oyun', 'Arkadaşlar yeni bir oyun oynayacak.\nOyunun kurallarını nasıl belirlemeliler?', ['Birlikte konuşarak', 'Oyun bittikten sonra', 'Yalnız bir kişiye sorarak'], 'Kuralları oyundan önce, birlikte belirleriz. Böylece herkes kuralı bilir ve uyar.'],
    ['duygu', 'Yarın okul gezisi var. Irmak yerinde duramıyor, gülerek geziyi anlatıyor.\nIrmak ne hissediyor?', ['Heyecan', 'Korku', 'Kızgınlık'], 'Güzel bir olayı beklerken heyecanlanırız. Yerimizde duramayız.'],
    ['ozellik', 'Tabloya göre kıvırcık saçlı ve gözlüklü çocuk kimdir?', ['Bora', 'Mina', 'Sude'], 'Mina’nın saçı düzdür. Sude’nin gözlüğü yoktur. İki özellik de yalnız Bora’da vardır.', { kind: 'tablo', satirlar: [['Çocuk', 'Saç', 'Gözlük'], ['Mina', 'Düz', 'Var'], ['Bora', 'Kıvırcık', 'Var'], ['Sude', 'Kıvırcık', 'Yok']] }],
  ],
  [
    ['tanisma', 'Umut sınıfa yeni geldi. Teneffüste yalnız duruyor.\nOna nasıl yardımcı olursun?', ['Onu oyuna çağırırım.', 'Ona uzaktan gülerim.', 'Onu görmezden gelirim.'], 'Yeni gelen arkadaşımızı oyuna çağırırsak kendini yalnız hissetmez.'],
    ['okul', 'Tuna’nın elleri boyalı. Önce ellerini yıkayacak, sonra kitap seçecek.\nTuna sırayla nereye gider?', ['Lavabo, kütüphane', 'Kütüphane, lavabo', 'Lavabo, kantin'], 'Eller lavaboda yıkanır, kitap kütüphanede seçilir. Temiz elle kitaplar da kirlenmez.'],
    ['seref', 'Nisan “Tahtanın üstünde. Atatürk’ün portresi de orada.” dedi.\nNisan sınıfın neresini anlatıyor?', ['Şeref köşesini', 'Kitaplığı', 'Resim panosunu'], 'Tahtanın üstünde, Atatürk portresinin bulunduğu yer şeref köşesidir.'],
    ['seref', 'Bir şeref köşesinde bayrak, Atatürk portresi ve İstiklâl Marşı var.\nHangisi eksiktir?', ['Gençliğe Hitabe', 'Sınıf listesi', 'Dünya haritası'], 'Şeref köşesinin dördüncü parçası Gençliğe Hitabe’dir.'],
    ['kural', 'Kerem kütüphanede yüksek sesle şarkı söylüyor.\nKerem en çok kimleri rahatsız eder?', ['Kitap okuyanları', 'Bahçede oynayanları', 'Kantinde bekleyenleri'], 'Kütüphanede insanlar sessizce okur. Gürültü onların hakkını engeller.'],
    ['kural', 'Okul koridorunda yere su dökülmüş.\nEn doğru davranış hangisidir?', ['Bir görevliye haber vermek', 'Suyun üstünde kaymak', 'Bir şey demeden geçmek'], 'Islak yerde biri kayıp düşebilir. Görevliye haber verirsek yer kurulanır.'],
    ['oyun', 'Parkta bir salıncak ve üç çocuk var. Hepsi sallanmak istiyor.\nHangi çözüm herkes için iyidir?', ['Sırayla sallanmaları', 'Hep büyüğün sallanması', 'İlk gelenin hiç inmemesi'], 'Sırayla sallanınca üç çocuk da oynamış olur. Kimse hakkını kaybetmez.'],
    ['duygu', 'Köpeği görünce Asya sevindi, Kaan korktu.\nBuna göre hangisi doğrudur?', ['Duygularımız farklı olabilir.', 'Herkes köpekten korkar.', 'Korkmak kötü bir davranıştır.'], 'Aynı olayda herkes başka bir şey hissedebilir. Bütün duygular normaldir.'],
    ['duygu', 'Mert üzgün ama arkadaşları nedenini bilmiyor.\nMert ne yaparsa onu daha iyi anlarlar?', ['Duygusunu anlatırsa', 'Hiç konuşmazsa', 'Üzüntüsünü saklarsa'], 'Duygumuzu sözle anlatınca arkadaşlarımız bizi anlar ve yardım edebilir.'],
    ['ozellik', '“Adım Lale. Saçım kahverengi. Bugün çok sevinçliyim.”\nHangisi Lale’nin fiziksel özelliğidir?', ['Saçının kahverengi olması', 'Bugün çok sevinçli olması', 'Adının Lale olması'], 'Saç rengi dış görünüşle ilgilidir. Sevinç ise bir duygudur.'],
  ],
]
