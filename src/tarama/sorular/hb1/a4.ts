/** 1. sınıf Hayat Bilgisi · 4. Ünite: Yaşadığım Yer ve Ülkem. Özgün sorular; konu ve düzey: docs/meb/hayat-bilgisi-1-3.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  ulke: { ad: 'Ülkemizi tanıyorum', meb: ['HB.1.4.1'], etk: 'ulkem' },
  deniz: { ad: 'Denizlerimiz', meb: ['HB.1.4.1'], etk: 'denizler' },
  yore: { ad: 'Yaşadığımız yerin özellikleri', meb: ['HB.1.4.1'], etk: 'sehirler' },
  bayrak: { ad: 'Bayrağımız ve İstiklâl Marşı', meb: ['HB.1.4.2'], etk: 'bayragim' },
  ataturk: { ad: 'Atatürk’ün hayatı', meb: ['HB.1.4.3'], etk: 'ataturk' },
  milli: { ad: 'Millî gün ve bayramlar', meb: ['HB.1.4.4'], etk: 'milli-bayram' },
  dini: { ad: 'Dinî gün ve bayramlar', meb: ['HB.1.4.5'], etk: 'dini-bayram' },
}

const GEZI: Metin = { metin: { title: 'Trabzon Gezisi', text: 'Yazın ailemle Trabzon’a gittik. Sabah Sümela Manastırı’nı gezdik. Duvarları çok eskiydi. Öğlen sıcacık kuymak yedik. Akşam deniz kıyısında yürüdük. Ben en çok manastırı sevdim.' } }

export const TESTLER: Satir[][] = [
  [
    ['ulke', 'Ülkemizin başkenti hangi şehirdir?', ['Ankara', 'İstanbul', 'İzmir'], 'Türkiye’nin başkenti Ankara’dır.'],
    ['ulke', 'Kalemin etiketinde 20 ₺ yazıyor.\n₺ işareti neyi gösterir?', ['Türk lirasını', 'Kalemin boyunu', 'Kalem sayısını'], 'Ülkemizde alışverişi Türk lirasıyla yaparız. Türk lirasının işareti ₺’dir.'],
    ['deniz', 'Hangisi ülkemizin denizlerinden biridir?', ['Karadeniz', 'Van Gölü', 'Tuz Gölü'], 'Karadeniz bir denizdir. Van Gölü ve Tuz Gölü ise göldür.'],
    ['yore', 'Hangisi doğal bir güzelliktir?', ['Pamukkale', 'Ulu Cami', 'Anıtkabir'], 'Pamukkale’yi doğa oluşturmuştur. Ulu Cami’yi ve Anıtkabir’i insanlar yapmıştır.'],
    ['bayrak', 'Bayrağımızda hangi renkler vardır?', ['Kırmızı ve beyaz', 'Kırmızı ve sarı', 'Mavi ve beyaz'], 'Bayrağımızın zemini kırmızı, ayı ve yıldızı beyazdır.'],
    ['bayrak', 'Millî marşımızın adı nedir?', ['İstiklâl Marşı', 'Gençlik Marşı', 'İzmir Marşı'], 'Millî marşımız İstiklâl Marşı’dır. Bağımsızlığımızı anlatır.'],
    ['ataturk', 'Atatürk hangi şehirde doğdu?', ['Selanik', 'Ankara', 'Samsun'], 'Mustafa Kemal Atatürk’ün doğduğu şehir Selanik’tir.'],
    ['ataturk', 'Zübeyde Hanım, Atatürk’ün nesidir?', ['Annesi', 'Kız kardeşi', 'Öğretmeni'], 'Atatürk’ün annesi Zübeyde Hanım, babası Ali Rıza Bey’dir.'],
    ['milli', 'Atatürk hangi bayramı çocuklara armağan etti?', ['23 Nisan', '19 Mayıs', '30 Ağustos'], '23 Nisan çocukların bayramıdır. 19 Mayıs ise gençlere armağan edilmiştir.'],
    ['dini', 'Hangisi dinî bayramdır?', ['Ramazan Bayramı', 'Zafer Bayramı', 'Cumhuriyet Bayramı'], 'İki dinî bayramımız vardır: Ramazan ve Kurban Bayramı. Öbür ikisi millî bayramdır.'],
  ],
  [
    ['ulke', 'Ülkemizin adı nedir?', ['Türkiye Cumhuriyeti', 'Ankara', 'Karadeniz'], 'Ülkemizin adı Türkiye Cumhuriyeti’dir. Ankara başkentimiz, Karadeniz bir denizimizdir.'],
    ['deniz', 'Ülkemizin kaç tarafı denizdir?', ['Üç', 'İki', 'Dört'], 'Ülkemizin üç yanında deniz vardır. Bir yanında ise komşu ülkeler bulunur.'],
    ['yore', 'Nisa, Hatay’a gitti ve künefe yedi.\nKünefe, Hatay’ın nesidir?', ['Yöresel yiyeceği', 'Yöresel kıyafeti', 'Tarihî yeri'], 'Bir yöreyle tanınan yiyeceğe yöresel yiyecek denir. Künefe bir tatlıdır.'],
    ['yore', 'Hangisi tarihî bir yerdir?', [{ label: 'Kale', img: 'castle' }, { label: 'Dağ', img: 'mountain' }, { label: 'Orman', img: 'evergreen' }], 'Kaleleri çok eskiden yaşayan insanlar yapmıştır. Dağ ve orman doğal güzelliktir.'],
    ['bayrak', 'Bayrağımızın üzerinde neler vardır?', ['Ay ve yıldız', 'Güneş ve yıldız', 'Ay ve güneş'], 'Bayrağımızda beyaz bir ay ve beyaz bir yıldız vardır.'],
    ['bayrak', 'İstiklâl Marşı’nın sözlerini kim yazdı?', ['Mehmet Âkif Ersoy', 'Zeki Üngör', 'Ali Rıza Bey'], 'Marşımızın şairi Mehmet Âkif Ersoy’dur. Bestesini Zeki Üngör yapmıştır.'],
    ['ataturk', 'Atatürk’ün anıt mezarının adı nedir?', ['Anıtkabir', 'Zafer Anıtı', 'Dolmabahçe Sarayı'], 'Anıtkabir Ankara’dadır. Atatürk’ü orada saygıyla ziyaret ederiz.'],
    ['milli', 'Cumhuriyet Bayramı’nı hangi gün kutlarız?', ['29 Ekim', '23 Nisan', '19 Mayıs'], 'Cumhuriyet 29 Ekim’de ilan edildi. Her yıl o gün bayram yaparız.'],
    ['milli', 'Atatürk, 19 Mayıs’ı kimlere armağan etti?', ['Gençlere', 'Çocuklara', 'Öğretmenlere'], '19 Mayıs gençlerin bayramıdır. Çocukların bayramı 23 Nisan’dır.'],
    ['dini', 'Ramazan Bayramı’nda Hira ninesini ziyaret etti.\nHira ninesine ne demelidir?', ['Bayramın kutlu olsun', 'Geçmiş olsun', 'İyi geceler'], 'Bayramda büyüklerimizin bayramını kutlarız.'],
  ],
  [
    ['ulke', 'Ülkemizi tanıtan tabloda “?” yerine ne yazılmalıdır?', ['Türk lirası', 'Dolar', 'Avro'], 'Ülkemizin parası Türk lirasıdır. Dolar ve avro başka ülkelerin parasıdır.', { kind: 'tablo', satirlar: [['Bilgi', 'Cevap'], ['Ülkemizin adı', 'Türkiye Cumhuriyeti'], ['Başkentimiz', 'Ankara'], ['Paramız', '?']] }],
    ['deniz', 'Eymen üç denizimizi yazdı:\nAkdeniz, Karadeniz, Ege Denizi\nEymen hangi denizimizi unuttu?', ['Marmara Denizi', 'Kızıldeniz', 'Van Gölü'], 'Dört denizimiz vardır. Listede Marmara Denizi eksiktir.'],
    ['yore', 'Metindeki yöresel yiyecek hangisidir?', ['Kuymak', 'Künefe', 'Hamsi'], 'Metinde öğlen kuymak yedikleri yazıyor. Kuymak Trabzon’da sevilen bir yemektir.', GEZI],
    ['yore', 'Metindeki çocuğun en sevdiği yer nasıl bir yerdir?', ['Tarihî yer', 'Doğal güzellik', 'Alışveriş yeri'], 'Çocuk en çok manastırı sevmiş. Manastır eski zamanlardan kalan tarihî bir yerdir.', GEZI],
    ['bayrak', 'Törende İstiklâl Marşı okunmaya başladı.\nBarış ne yapmalıdır?', ['Hazır olda durmalı', 'Arkadaşıyla konuşmalı', 'Yerine oturmalı'], 'Marşımız okunurken dik ve kıpırdamadan durarak saygımızı gösteririz.'],
    ['ataturk', 'Atatürk yurdumuz için çok çalıştı. Zorluklar karşısında vazgeçmedi.\nBu, onun nasıl biri olduğunu gösterir?', ['Azimli', 'Aceleci', 'Şakacı'], 'Zorluklar karşısında vazgeçmeyen kişiye azimli denir.'],
    ['milli', '30 Ağustos’ta hangi bayramı kutlarız?', ['Zafer Bayramı', 'Cumhuriyet Bayramı', 'Kurban Bayramı'], '30 Ağustos, Millî Mücadele’deki zaferimizin bayramıdır.'],
    ['milli', 'Demokrasi ve Millî Birlik Günü hangi tarihtedir?', ['15 Temmuz', '29 Ekim', '19 Mayıs'], '15 Temmuz bir millî gündür. O gün şehitlerimizi saygıyla anarız. Öbür ikisi millî bayramdır.'],
    ['dini', 'Yarın bayram. Asel ve ailesi evde hazırlık yapıyor.\nHangisi bayram hazırlığıdır?', ['Misafirlere ikram hazırlamak', 'Okul çantasını yerleştirmek', 'Deniz oyuncaklarını toplamak'], 'Bayramda eve misafir gelebilir. Onlar için önceden ikram hazırlarız.'],
    ['dini', 'Hangisi dinî günlerimizden biridir?', ['Aşure Günü', 'Dünya Su Günü', 'Öğretmenler Günü'], 'Aşure Günü dinî bir gündür. O gün aşure pişirilip paylaşılır.'],
  ],
  [
    ['ulke', 'Harun, “Ben Ankara’da yaşıyorum, Türkiye’de yaşamıyorum.” diyor.\nHarun neden yanılıyor?', ['Ankara Türkiye’dedir', 'Ankara başka bir ülkedir', 'Türkiye bir şehirdir'], 'Türkiye bir ülkedir, Ankara onun bir şehridir. Ankara’da yaşayan kişi Türkiye’de yaşar.'],
    ['deniz', 'Ülkemizin üç yanında deniz var.\nDenizin olmadığı yanda ne vardır?', ['Komşu ülkeler', 'Bir deniz daha', 'Çok büyük bir göl'], 'Ülkemizin bir yanı karadır. Orada komşu ülkelerle sınırımız vardır.'],
    ['yore', 'Tabloya göre hangi çocuk tarihî bir yeri gezmiştir?', ['Ali', 'Ada', 'Can'], 'Ulu Cami tarihî bir yapıdır. Uludağ ve Van Gölü doğal güzelliktir.', { kind: 'tablo', satirlar: [['Çocuk', 'Gezdiği yer'], ['Ada', 'Uludağ'], ['Ali', 'Ulu Cami'], ['Can', 'Van Gölü']] }],
    ['bayrak', '• Bağımsızlığımızın sembolüdür.\n• Sözlerini bir şair yazmıştır.\nBu ipuçları hangisini anlatır?', ['İstiklâl Marşı’nı', 'Türk bayrağını', 'Anıtkabir’i'], 'Bayrağımız da bağımsızlık sembolüdür. Ama sözleri olan marşımızdır.'],
    ['bayrak', 'Mila bayrağımızı çiziyor. Zemini kırmızıya, yıldızı beyaza, ayı sarıya boyadı.\nMila neyi düzeltmelidir?', ['Ayın rengini', 'Yıldızın rengini', 'Zeminin rengini'], 'Bayrağımızda ay da yıldız gibi beyazdır.'],
    ['ataturk', 'Atatürk’ün hayatında hangisi en son olmuştur?', ['Cumhuriyeti kurması', 'Samsun’a gitmesi', 'Selanik’te doğması'], 'Atatürk Selanik’te doğdu. Büyüyünce Samsun’a gitti, daha sonra Cumhuriyeti kurdu.'],
    ['ataturk', 'Atatürk doğayı korumaya önem verirdi.\nHangi çocuk bu konuda Atatürk’ü örnek almıştır?', ['Fidanını sulayan Mete', 'Dalları kıran Aras', 'Yere çöp atan Sinem'], 'Fidan sulamak doğayı korumaktır. Mete, Atatürk’ün doğa sevgisini örnek almıştır.'],
    ['milli', '23 Nisan’da çocuklar şenlik yapar.\nO gün aynı zamanda hangi olayı kutlarız?', ['Meclisin açılmasını', 'Cumhuriyetin ilan edilmesini', 'Atatürk’ün Samsun’a çıkmasını'], 'Türkiye Büyük Millet Meclisi 23 Nisan’da açıldı. Cumhuriyet ise 29 Ekim’de ilan edildi.'],
    ['dini', 'Teyzesi uzakta yaşıyor. Nehir bayramda ona gidemiyor.\nNehir bayramda ne yapmalıdır?', ['Teyzesini arayıp kutlamalı', 'Teyzesinin aramasını beklemeli', 'Kutlamayı gelecek yıla bırakmalı'], 'Uzaktaki yakınlarımızı arayarak bayramlarını kutlayabiliriz. Böylece onları mutlu ederiz.'],
    ['dini', 'Hem millî hem dinî bayramlarda ne yaparız?', ['Sevincimizi paylaşırız', 'Okulda tören yaparız', 'Bayram harçlığı alırız'], 'Bütün bayramlar bizi bir araya getirir. Tören millî, harçlık ise dinî bayramlarda görülür.'],
  ],
]
