/** 4. SINIF MATEMATİK · 5. ada (Zaman ve Veri) ek soruları — tablo ve grafik bilgisi soru metninde verilir */
import type { Gen } from '../generators/helpers'
import { dy, oku, sec, sira } from './kit'

export const MY4T5: Record<string, Gen[]> = {
  'my4-t5-veri-bilgi': [
    ...sec(`
    Sınıf başkanlığı seçiminde Ada 9, Efe 12, Nil 7 oy aldı. Herkes bir oy verdi. Kaç öğrenci oy kullandı?|28|21;19;16|9 + 12 + 7 = 28.
    Hangi bilgi arkadaşlarımıza anket yaparak toplanır?|Sevdikleri oyunlar|Sınıfın uzunluğu;Bir karpuzun kütlesi;Filmin bitiş saati|İnsanların tercihlerini öğrenmek için onlara sorarız.
    Nesne grafiğinde her elma resmi 5 elmayı gösteriyor. 6 resim kaç elma demektir?|30|11;6;35|6 × 5 = 30.|apple
    Sıklık tablosunda her seçeneğin yanında ne yazar?|Kaç kez seçildiği|Kimin seçtiği;Neden seçildiği;Ne zaman seçildiği|Sıklık, bir cevabın kaç kez verildiğini gösterir.
    Nokta grafiğinde “Kedi” için 7, “Köpek” için 4 nokta var. Buna göre hangisi doğrudur?|Kediyi seçen 3 kişi daha fazladır|Köpeği seçen 3 kişi daha fazladır;İkisini seçenler eşit sayıdadır;Kediyi seçen 11 kişi vardır|Her nokta bir kişidir: 7 − 4 = 3.
    Hangi ay 30 gün sürer?|Nisan|Mart;Temmuz;Ekim|Nisan 30 gündür. Mart, temmuz ve ekim 31 gün sürer.|calendar
    Yarım gün kaç saattir?|12|24;6;30|1 gün 24 saattir, yarısı 12 saat eder.|clock
    Kütüphaneye pazartesi 24, salı 31, çarşamba 18 kişi geldi. Hangi gün daha çok görevli gerekir?|Salı|Pazartesi;Çarşamba|En çok kişi salı günü gelmiştir. Kararımızı veriye bakarak veririz.|books
    Ela, çetelede 9 çizgisi olan “Kiraz” için 6 birimlik sütun çizdi. Ne yapmalıdır?|Sütunu 3 birim uzatmalıdır|Sütunu 3 birim kısaltmalıdır;Grafiğin adını değiştirmelidir;Sütunu 9 birim uzatmalıdır|Sütunun boyu veriye eşit olmalıdır: 9 − 6 = 3.|thinking
    1 Mayıs pazartesi ise 8 Mayıs hangi gündür?|Pazartesi|Salı;Pazar;Cuma|Arada 7 gün, yani tam bir hafta vardır.|calendar
    Bir ankette herkese neden aynı soru sorulur?|Cevaplar karşılaştırılabilsin diye|Grafik daha renkli olsun diye;Sorular daha uzun olsun diye;Herkes aynı cevabı versin diye|Aynı soruya verilen cevaplar sayılıp karşılaştırılabilir.`),
    ...sira(`
    Bir veri araştırmasının basamaklarını sırala.|Araştırma sorusu belirle > Veri topla > Tablo ya da grafik yap > Sonucu yorumla|Önce neyi merak ettiğimizi belirler, en sonunda sonucu yorumlarız.`),
    ...dy(`
    +Aynı veriler hem tabloyla hem grafikle gösterilebilir.|Çetele ya da sıklık tablosundaki sayılardan grafik çizilebilir.`),
  ],
  'my4-t5-zaman-sirala': [
    ...sira(`
    Etkinlikleri kısa sürenden uzun sürene sırala.|Diş fırçalama: 2 dakika > Teneffüs: 10 dakika > Ders: 40 dakika > Gezi: 3 saat|3 saat 180 dakikadır, en uzun süren gezidir.
    Okul günündeki olayları saatlerine göre sırala.|Zil: 08.30 > İlk teneffüs: 09.10 > Öğle arası: 12.20 > Çıkış: 14.40|Önce saatlere bakarız: 08, 09, 12 ve 14.|school
    Tarihleri en eskiden en yeniye sırala.|12 Mart 2019 > 5 Mayıs 2020 > 3 Eylül 2020 > 1 Ocak 2021|Önce yıla, yıllar aynıysa aya bakarız.|calendar
    Koşucuları yarışı ilk bitirenden son bitirene sırala.|Efe: 58 saniye > Ada: 1 dakika 5 saniye > Can: 75 saniye > Nur: 1 dakika 30 saniye|Saniyeye çevirince 58, 65, 75 ve 90 saniye olur.|running
    Farklı birimlerle verilen süreleri en kısadan en uzuna sırala.|100 dakika > 3 saat > Yarım gün > 2 gün|100 dakika 2 saatten azdır. Yarım gün 12, 2 gün 48 saattir.`),
    ...sec(`
    Hangi süre en uzundur?|130 dakika|2 saat;1 saat 50 dakika;100 dakika|2 saat 120, 1 saat 50 dakika 110 dakikadır.
    Hangi süre en kısadır?|70 saniye|2 dakika;1 dakika 20 saniye;Yarım saat|2 dakika 120, 1 dakika 20 saniye 80 saniyedir.|stopwatch
    3 hafta □ 20 gün. Kutuya hangi işaret gelir?|>|<;=|3 hafta 21 gündür ve 21 > 20.
    Hangi süre 1 ay ile 1 yıl arasındadır?|20 hafta|20 gün;14 ay;3 hafta|20 hafta 140 gündür. 20 gün ve 3 hafta 1 aydan kısa, 14 ay 1 yıldan uzundur.
    Duru süreleri kısadan uzuna 50 dakika, 1 saat, 45 dakika, 2 saat diye dizdi. Hangisi yanlış yerde?|45 dakika|50 dakika;1 saat;2 saat|45 dakika hepsinden kısadır, başa yazılmalıdır.|thinking
    A filmi 1 saat 35 dakika, B filmi 100 dakika, C filmi 1 saat 45 dakika. En kısa film hangisidir?|A filmi|B filmi;C filmi;Üçü de eşit|A 95, B 100, C 105 dakika sürer.|television
    Otobüsler 09.15, 09.50, 10.05 ve 10.40’ta kalkıyor. Saat 10.00’da durağa gelen ilk hangisine biner?|10.05|09.15;09.50;10.40|10.00’dan sonraki en yakın kalkış saati 10.05’tir.|busstop
    Ada bugün 9, Cem bugün 8 yaşını doldurdu. Bora ise 100 aylık. Büyükten küçüğe sıralama hangisidir?|Ada, Bora, Cem|Bora, Ada, Cem;Ada, Cem, Bora;Cem, Bora, Ada|9 yaş 108 ay, 8 yaş 96 aydır. Bora 100 aylıktır.
    2 gün, 40 saat ve 1 gün 20 saat sıralanınca hangisi ortada kalır?|1 gün 20 saat|2 gün;40 saat|Saate çevirince 48, 40 ve 44 saat olur. Ortadaki 44 saattir.`),
    ...dy(`
    +200 saniye, 3 dakikadan uzundur.|3 dakika 180 saniyedir ve 200 > 180.`),
  ],
  'my4-t5-tablo-oku': [
    ...sec(`
    Okunan kitap tablosu: Ali 4, Ece 7, Can 5, Su 7. En çok kitap okuyan kaç kişi vardır?|2|1;3;4|En büyük sayı 7’dir. Ece ve Su 7’şer kitap okumuştur.|books
    Kantin tablosu: simit 45, ayran 38, meyve 27. Simit satışı, meyve satışından kaç fazladır?|18|7;11;72|45 − 27 = 18.
    Toplanan atık kâğıt tablosu: 4/A 26 kg, 4/B 31 kg, 4/C □, toplam 90 kg. 4/C kaç kilogram toplamıştır?|33|57;31;43|26 + 31 = 57 ve 90 − 57 = 33.|recycle
    Tabloda günlere göre satılan bilet sayıları yazıyor. Bu tablodan hangisi öğrenilemez?|Biletlerin rengi|En çok satış yapılan gün;İki günün satış farkı;Satılan toplam bilet|Tabloda yalnız günler ve sayılar vardır, renk bilgisi yoktur.
    Fidan tablosu: salı 15, çarşamba salının 2 katı, perşembe 10. Üç günde kaç fidan dikilmiştir?|55|25;40;45|Çarşamba 2 × 15 = 30 fidan dikildi: 15 + 30 + 10 = 55.|seedling
    Hayvan tablosu: kedi 8, kuş 5, balık 6. Mina toplam satırına 18 yazdı. Ne yapmalıdır?|1 artırmalıdır|1 azaltmalıdır;2 artırmalıdır;Değiştirmemelidir|8 + 5 + 6 = 19 olduğu için 18, 1 artırılmalıdır.|thinking
    Ulaşım tablosu: servis 14, yürüyerek 11, bisiklet 6. Yürüyenlerden 3 kişi servise geçerse serviste kaç kişi olur?|17|14;8;20|14 + 3 = 17. Yürüyenler de 8 kişiye iner.|bus
    İstenen meyveler: 4/A 18 portakal, 15 elma. 4/B 12 portakal, 21 elma. En çok hangi meyveden alınmalıdır?|Elmadan, 36 tane|Elmadan, 21 tane;Portakaldan, 30 tane;Portakaldan, 33 tane|Portakal 18 + 12 = 30, elma 15 + 21 = 36 tane istenmiştir.`),
    ...oku('Kulüp Kayıtları|memo|Okulumuzdaki üç kulübün kayıt tablosu hazırlandı. Satranç kulübüne 3. sınıflardan 8, 4. sınıflardan 12 öğrenci yazıldı. Müzik kulübüne 3. sınıflardan 14, 4. sınıflardan 9 öğrenci yazıldı. Doğa kulübüne ise 3. sınıflardan 10, 4. sınıflardan 10 öğrenci yazıldı.', `
    Öğrenci sayısı en çok olan kulüp hangisidir?|Müzik|Satranç;Doğa|Müzik 14 + 9 = 23, satranç 20, doğa 20 öğrencidir.
    4. sınıflardan kulüplere toplam kaç öğrenci yazılmıştır?|31|32;30;63|12 + 9 + 10 = 31.
    Hangi iki kulübün öğrenci sayısı birbirine eşittir?|Satranç ve doğa|Satranç ve müzik;Müzik ve doğa|Satranç 8 + 12 = 20, doğa 10 + 10 = 20 öğrencidir.`),
    ...dy(`
    -Renk tablosunda mavi 9, yeşil 12, sarı 9 ise mavi ile yeşili seçenler eşittir.|9 ile 12 eşit değildir. Mavi ile sarıyı seçenler eşittir.`),
  ],
  'my4-t5-veri-turu': [
    ...sec(`
    Cevabı sayı olan anket sorusu hangisidir?|Günde kaç bardak su içersin?|En sevdiğin içecek hangisi?;Bardağın ne renk?;Suyu neyle içmeyi seversin?|“Kaç” sorusunun cevabı sayıdır, sayısal veri verir.|glass
    Cevabı kategori olan anket sorusu hangisidir?|Okula neyle geliyorsun?|Yolda kaç durak geçiyorsun?;Kaç arkadaşınla geliyorsun?;Haftada kaç gün geliyorsun?|Servis, bisiklet, yürüyerek gibi adlar kategorik veridir.|bus
    “Kedi, kuş, kedi, balık, kedi” cevapları hangi tür veridir?|Kategorik veri|Sayısal veri;Uzunluk verisi;Zaman verisi|Cevaplar sayı değil, hayvan adlarıdır.
    Ece arkadaşlarının kardeş sayılarını yazdı: 1, 0, 2, 1, 1. En çok tekrar eden cevap hangisidir?|1|0;2;5|1 cevabı üç kez, 0 ve 2 birer kez verilmiştir.
    “En sevilen mevsim” anketinden hangi bilgi çıkar?|En çok seçilen mevsim|En uzun süren mevsim;En çok yağış alan mevsim;Mevsimlerin sıcaklığı|Anket insanların seçimlerini gösterir, hava durumunu göstermez.
    4/A ve 4/B’nin sevdiği sporlar iki ayrı sütuna yazıldı. Bu tablo ne işe yarar?|İki grubu karşılaştırmaya|Sporcuların boyunu ölçmeye;Maç saatlerini öğrenmeye;Sınıfların yerini bulmaya|İki veri grubu yan yana yazılınca benzerlikler ve farklar kolay görülür.
    Cem “Kaç kitap okudun?” diye sordu, “Macera” cevabını aldı. Buradaki sorun nedir?|Cevap sayı olmalıydı|Soru çok kısadır;Kitaplar sayılamaz;Cevap çok büyüktür|“Kaç” sorusuna sayıyla cevap verilir. “Macera” ise kitap türüdür.|thinking
    Sınıfta gözlük takan 6, takmayan 18 öğrenci sayıldı. Kaç öğrenciden veri toplanmıştır?|24|12;18;6|6 + 18 = 24.|glasses
    Öğrencilerin doğduğu mevsimler için hazırlanan tabloda kaç seçenek olmalıdır?|4|3;7;12|İlkbahar, yaz, sonbahar ve kış olmak üzere 4 mevsim vardır.`),
    ...sira(`
    “En sevilen meyve” verisini toplama adımlarını sırala.|Soruyu arkadaşlarına sor > Cevapları çetele ile işaretle > Çizgileri sayıp sıklığı yaz > En çok seçileni söyle|Önce veri toplanır, sonra sayılır ve yorumlanır.`),
    ...dy(`
    -Renk adları sayı olmadığı için renk verisi tabloda gösterilemez.|Tabloya her rengi kaç kişinin seçtiği yazılabilir.`),
  ],
  'my4-t5-veri-dy': [
    ...sec(`
    23 veri çetele ile gösterilecek. Kaç tane beşli demet çizilir?|4|3;5;23|4 × 5 = 20 olur. Kalan 3 veri tek tek çizilir.
    Şekil grafiğinde her yıldız 10 oyu gösteriyor. 45 oy nasıl gösterilir?|4 tam, 1 yarım yıldız|45 tam yıldız;4 tam, 5 yarım yıldız;5 tam yıldız|4 yıldız 40, yarım yıldız 5 oy eder.|star
    Sütun grafiğinde masal 12, şiir 8, bilim 10 kitabı gösteriyor. Hangisi yanlıştır?|Şiir, bilimden çoktur|Masal en çoktur;Toplam 30 kitap vardır;Masal, şiirden 4 fazladır|Şiir 8, bilim 10 kitaptır. Şiir daha azdır.|chart
    4/A’da 10 kişi basketbolu, 12 kişi futbolu; 4/B’de 14 kişi basketbolu, 9 kişi futbolu seçti. En çok seçilen hangisidir?|Basketbol, 24 kişi|Basketbol, 14 kişi;Futbol, 21 kişi;Futbol, 22 kişi|Basketbol 10 + 14 = 24, futbol 12 + 9 = 21 kişidir.|ball
    1 saat 20 dakika ile 45 dakikanın toplamı ne kadardır?|2 saat 5 dakika|1 saat 55 dakika;2 saat 15 dakika;2 saat 25 dakika|20 + 45 = 65 dakika, yani 1 saat 5 dakika eder.
    25 Haziran’dan 10 gün sonrası hangi tarihtir?|5 Temmuz|4 Temmuz;6 Temmuz;15 Temmuz|Haziran 30 gündür. 5 gün sonra 30 Haziran, 5 gün daha sonra 5 Temmuz olur.|calendar
    Ali 2 saat 10 dakikayı 210 dakika yazdı. Hatası hangisidir?|1 saati 100 dakika saydı|1 saati 50 dakika saydı;10 dakikayı eklemedi;Saatleri hiç hesaba katmadı|2 × 60 = 120 ve 120 + 10 = 130 dakikadır.|thinking
    Grafiğin başlığı “Günlere Göre Süt Satışı”. Bu grafik hangi soruya cevap verir?|En çok süt hangi gün satıldı?|Süt nasıl saklanır?;Sütün tadı neden değişir?;Hangi içecek daha sağlıklıdır?|Grafikte günler ve satılan süt miktarları vardır.|milk
    Elektrik 11.45’te kesildi, 13.10’da geldi. Kesinti 1 saatten kaç dakika uzun sürdü?|25|85;35;15|11.45’ten 12.45’e 1 saat, 12.45’ten 13.10’a 25 dakika vardır.|bulb
    28 öğrencinin 19’u yaz mevsimini seçti. Hangisi doğrudur?|Sınıfın yarısından çoğu yazı seçti|Sınıfın yarısından azı yazı seçti;Sınıfın tamamı yazı seçti;Yazı seçmeyen 19 öğrenci var|28’in yarısı 14’tür ve 19 > 14.|sun
    365 gün süren bir yılda 52 tam hafta vardır. Geriye kaç gün kalır?|1|0;2;7|52 × 7 = 364 ve 365 − 364 = 1.`),
    ...sira(`
    Gezi anketi: müze 9, park 14, kütüphane 6, tiyatro 11. Yerleri en az seçilenden en çok seçilene sırala.|Kütüphane > Müze > Tiyatro > Park|Seçilme sayıları 6, 9, 11 ve 14’tür.`),
    ...dy(`
    +Bir grafikte her resim 2 kişiyi gösteriyorsa 8 resim 16 kişidir.|8 × 2 = 16.`),
  ],
}
