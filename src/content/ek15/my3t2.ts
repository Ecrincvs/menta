/** 3. SINIF MATEMATİK, 2. ada (bütün-yarım-çeyrek, süre, kütle, para) ek soruları; sınırlar: docs/meb-kitaplar/analiz/matematik-3.md §3 */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY3T2: Record<string, Gen[]> = {
  'my3-t2-kesir-gosterim': [
    ...sec(`
    Selim bir elmayı dört eş parçaya böldü ve bir parçasını yedi. Yediği kısım hangi kesirle gösterilir?|1/4|1/2;1/1;1/3|Dört eş parçadan biri çeyrektir: 1/4.|apple
    Bir bütün pastadan kaç tane çeyrek pasta çıkar?|4|2;3;1|Çeyrek, dört eş parçadan biridir. Bir bütünde 4 çeyrek vardır.|cake
    İki yarım ekmeği yan yana koyarsak ne kadar ekmek olur?|1 bütün|1 çeyrek;1 yarım;2 bütün|İki yarım bir bütün eder.|bread
    “Birde bir” diye okunan kesir hangisidir?|1/1|1/2;1/4;1/10|1/1 “birde bir” diye okunur ve bütünü gösterir.
    Pizza biri büyük, biri küçük iki parçaya kesildi. Küçük parça 1/2 ile gösterilir mi?|Hayır, parçalar eş değildir|Evet, iki parça vardır;Evet, parça küçüktür;Hayır, pizza yuvarlaktır|1/2 için bütünün iki eş parçaya bölünmesi gerekir.|pizza
    Yarım limonu iki eş parçaya böldük. Bir parça, bütün limonun ne kadarıdır?|Çeyreği|Yarısı;Tamamı;İki katı|Yarımın yarısı çeyrektir. Bütünde böyle 4 parça olur.|lemon
    Hangi eşleştirme yanlıştır?|Çeyrek: 1/2|Bütün: 1/1;Yarım: 1/2;Dörtte bir: 1/4|Çeyrek 1/4 ile gösterilir. 1/2 yarımdır.`),
    ...sira(`Kâğıtla 1/4 göstermek istiyoruz. Adımları sırala.|Kâğıdı iki eş parçaya katla > Bir kez daha ikiye katla > Kâğıdı aç > Dört parçadan birini boya|İki kez katlanan kâğıtta dört eş parça oluşur.|memo`),
    ...dy(`
    +Hiç bölünmemiş bir portakal 1/1 ile gösterilir.|Parçalanmamış nesne bütündür. Bütünün gösterimi 1/1’dir.
    -Bir ekmeğin yarısı 1/4 ile gösterilir.|Yarım, iki eş parçadan biridir: 1/2.`),
  ],
  'my3-t2-sure': [
    ...sec(`
    Toprak diş fırçalamanın 2 dakika süreceğini tahmin etti, 3 dakika sürdü. Tahmini nasıldı?|Gerçek süreden kısa|Gerçek süreden uzun;Gerçek süreye eşit|2 dakika, 3 dakikadan kısadır.|toothbrush
    Bir bardak su içmek için hangi süre uygundur?|20 saniye|20 dakika;2 saat;1 gün|Su içmek bir dakikadan kısa sürer.|glass
    Hangi süre tahmini mantıklı değildir?|Kek pişirmek: 10 saniye|Teneffüs: 10 dakika;Şarkı dinlemek: 3 dakika;Gece uykusu: 9 saat|Kekin pişmesi için dakikalarca beklemek gerekir.|thinking
    Boşluğa ne gelir? “Fasulye tohumunun çimlenmesi birkaç … sürer.”|gün|saniye;dakika;yıl|Tohum su alır, şişer ve birkaç günde çimlenir.|seedling
    Dilek sırasından tahtaya 10 saniyede yürüdü. Sınıftan bahçeye çıkması için hangi tahmin uygundur?|2 dakika|2 saniye;2 saat;2 gün|Bahçe tahtadan daha uzaktır ama yol saatlerce sürmez.|walking
    Bir bulmacayı Alp 55 saniyede, Derya 1 dakika 5 saniyede bitirdi. Hangisi doğrudur?|Alp’in süresi 1 dakikadan kısadır|Derya’nın süresi 1 dakikadan kısadır;İkisi aynı sürede bitirdi;Alp daha uzun sürede bitirdi|1 dakika 60 saniyedir. 55 saniye bundan kısadır.|puzzle
    Süreleri daha iyi tahmin etmek için ne yapmalıyız?|Benzer işlerin süresini düşünmeliyiz|Aklımıza gelen ilk sayıyı söylemeliyiz;Her iş için aynı süreyi söylemeliyiz;En uzun süreyi seçmeliyiz|Bildiğimiz sürelerle karşılaştırınca tahminimiz gerçeğe yaklaşır.|bulb
    Hangisinin süresini gün ile söylemek en uygundur?|Yarıyıl tatilinin|Bir şarkının;El yıkamanın;Bir teneffüsün|Yarıyıl tatili günlerce sürer. Ötekiler dakikalar içinde biter.|calendar`),
    ...sira(`
    En kısa sürenden en uzun sürene doğru sırala.|Kapıyı çalmak > Diş fırçalamak > Bir ders > Okulda geçen gün|Kapıyı çalmak saniyeler, diş fırçalamak dakikalar, okul günü saatler sürer.|stopwatch
    En uzun sürenden başlayarak sırala.|Yaz tatili > Hafta sonu > Gece uykusu > Teneffüs|Yaz tatili aylar, hafta sonu 2 gün, uyku saatler, teneffüs dakikalar sürer.|calendar`),
    ...dy(`
    +Bir hikâye kitabını okumak, bir cümle okumaktan uzun sürer.|Kitapta çok sayıda cümle vardır.
    -Ayakkabı giymek, bir futbol maçından uzun sürer.|Ayakkabı giymek çok kısa sürer, maç ise bir saatten uzundur.`),
  ],
  'my3-t2-kutle': [
    ...sec(`
    2 tane yarım kilogramlık ve 1 tane 1 kilogramlık paket aldık. Hepsi kaç kilogram eder?|2|3;1;4|İki yarım kilogram 1 kg eder. 1 + 1 = 2 kg.|package
    Terazinin bir kefesinde 1 kg var. Öteki kefede 500 g ve 3 tane 100 g var. Denge için kaç tane 100 g eklenmeli?|2|3;5;1|500 + 300 = 800 g eder. 1 kg için 200 g daha gerekir.|balance
    Bir kalıp peynir, 500 g ve 2 tane 100 g ağırlıkla dengelendi. Peynir kaç gramdır?|700|520;502;600|500 + 100 + 100 = 700 g|cheese
    1 kilogram çileğin 400 gramını kullandık. Kaç gram çilek kaldı?|600|500;960;400|1 kg 1000 gramdır. 1000 − 400 = 600 g kalır.|strawberry
    İrem “Yarım kilogram, 4 tane 100 gram eder” dedi. Kaç tane demeliydi?|5|10;50;2|Yarım kilogram 500 gramdır. 5 tane 100 g, 500 g eder.
    Hangisi tam 1 kilogram eder?|500 g ile 500 g|500 g ile 100 g;100 g ile 100 g;500 g ile 400 g|500 + 500 = 1000 g, yani 1 kg eder.
    Bir kutu 300 g, başka bir kutu 200 gramdır. İkisi birlikte ne kadardır?|Yarım kilogram|1 kilogram;Yarım kilogramdan az;1 kilogramdan çok|300 + 200 = 500 g, yani yarım kilogramdır.`),
    ...sira(`Paketleri en hafiften en ağıra doğru sırala.|100 g çay > Yarım kg pirinç > 800 g peynir > 1 kg un|Yarım kg 500 g, 1 kg 1000 gramdır.|package`),
    ...dy(`
    -Yarım kilogram 50 gramdır.|1 kg 1000 gramdır, yarısı 500 gram eder.
    +900 gramlık bir paket, 1 kilogramdan hafiftir.|1 kg 1000 gramdır. 900, 1000’den küçüktür.`),
  ],
  'my3-t2-en-az-para': [
    ...sec(`
    Hepsi 95 TL ediyor. En az sayıda para hangisinde kullanılmıştır?|50, 20, 20 ve 5 TL|50, 20, 10, 10 ve 5 TL;50, 10, 10, 10, 10 ve 5 TL;20, 20, 20, 20, 10 ve 5 TL|Büyük değerli paraları kullanınca 4 para yeter.|banknote
    Murat 150 TL’yi 3 tane 50 TL ile ödedi. Daha az sayıda parayla nasıl öderdi?|100 TL ve 50 TL ile|100, 20, 20 ve 10 TL ile;50, 50, 20, 20 ve 10 TL ile;100 TL ve 20 TL ile|100 + 50 = 150 TL eder ve 2 para yeter.|banknote
    40 TL’yi yalnız 10 TL’lik paralarla ödersek kaç para veririz?|4|2;8;5|10 + 10 + 10 + 10 = 40. İki tane 20 TL verseydik 2 para yeterdi.
    Bir tutarı en az sayıda parayla ödemek için önce hangisini seçeriz?|Tutarı aşmayan en büyük parayı|Elimizdeki en küçük parayı;Yalnız madenî paraları;Tutardan büyük olan parayı|Büyük değerli parayla başlayınca daha az para gerekir.|thinking
    Cüzdanda 2 tane 20 TL, 1 tane 10 TL ve 3 tane 5 TL var. Toplam kaç liradır?|65|35;55;70|40 + 10 + 15 = 65 TL
    4 tane 50 TL yerine tek bir kâğıt para vereceğiz. Hangisini veririz?|200 TL|100 TL;50 TL;20 TL|4 tane 50 TL, 200 TL eder.
    Lale 30 TL’yi yalnız 2 kâğıt parayla ödedi. Hangi paraları verdi?|20 TL ve 10 TL|20 TL ve 5 TL;10 TL ve 10 TL;20 TL ve 20 TL|20 + 10 = 30 TL`),
    ...sira(`265 TL’yi en az sayıda parayla ödüyoruz. Paraları büyükten küçüğe sırala.|200 TL > 50 TL > 10 TL > 5 TL|200 + 50 + 10 + 5 = 265. Her paradan birer tane yeter.|banknote`),
    ...dy(`
    +200 TL’lik bir ürünün parası tek bir kâğıt parayla ödenebilir.|200 TL’lik kâğıt para vardır.
    -60 TL’yi ödemek için en az 3 kâğıt para gerekir.|50 TL ve 10 TL verilir, 2 kâğıt para yeter.`),
  ],
}
