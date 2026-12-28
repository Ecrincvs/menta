/** 4. SINIF MATEMATİK · 4. ada (Kesirler) ek soruları — karşılaştırma birim ya da eşit paydalı, toplama-çıkarma eşit paydalı kesirlerle */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY4T4: Record<string, Gen[]> = {
  'my4-t4-karsilastir': [
    ...sec(`
    Aynı pastanın 3/8 kadarını Ali, 5/8 kadarını Su paketledi. Kimin paketi daha büyüktür?|Su’nun paketi|Ali’nin paketi;İkisi eşittir|Parçalar aynı büyüklüktedir, 5 parça 3 parçadan çoktur.|cake
    Hangi kesir 2/9 ile 7/9 arasındadır?|5/9|1/9;8/9;9/9|Paydalar eşit, 5 sayısı 2 ile 7 arasındadır.
    1/□ kesri 1/6 kesrinden büyüktür. □ yerine hangi sayı gelebilir?|4|6;8;9|Birim kesirlerde payda küçüldükçe kesir büyür: 1/4 > 1/6.
    Naz “8, 5’ten büyük olduğu için 1/8 de 1/5 kesrinden büyüktür.” dedi. Neden yanılıyor?|Payda büyüdükçe parçalar küçülür|Bütün birim kesirler eşittir;Büyüklüğe yalnız pay karar verir;Birim kesirler karşılaştırılamaz|8 eş parçadan biri, 5 eş parçadan birinden daha küçüktür.|thinking
    Aynı boydaki kurdelelerden kırmızının 1/3, mavinin 1/4 kadarı kesildi. Hangi parça daha uzundur?|Kırmızı parça|Mavi parça;İkisi eşittir|3 eş parçaya bölünen kurdelenin parçaları daha uzundur: 1/3 > 1/4.
    □/10 < 4/10 ise □ yerine gelebilecek en büyük sayı kaçtır?|3|4;5;9|Pay 4’ten küçük olmalıdır. 4’ten küçük en büyük sayı 3’tür.
    Hangi karşılaştırma yanlıştır?|1/9 > 1/2|5/6 > 1/6;1/3 > 1/7;8/11 > 3/11|Paydası büyük olan birim kesir daha küçüktür: 1/9 < 1/2.
    Hangi kesir 1 bütünden küçük, 6/8 kesrinden büyüktür?|7/8|8/8;5/8;9/8|1 bütün 8/8 demektir. 6/8 ile 8/8 arasında 7/8 vardır.
    Sayı doğrusunda 0’a en yakın olan birim kesir hangisidir?|1/10|1/2;1/3;1/5|En küçük olan 0’a en yakındır. Paydası en büyük olan 1/10’dur.`),
    ...sira(`
    Eş bardaklardaki su miktarlarını en azdan en çoğa sırala.|Ece: 2/7 > Ela: 4/7 > Umut: 5/7 > Can: 6/7|Paydalar eşit olduğu için paylara bakarız: 2 < 4 < 5 < 6.|glass`),
    ...dy(`
    -Aynı bütünün 1/12 kadarı, 1/10 kadarından büyüktür.|12 eş parçaya bölünen bütünün parçaları daha küçüktür.`),
  ],
  'my4-t4-kesir-problem': [
    ...sec(`
    Yolun 3/9 kadarı sabah, 4/9 kadarı öğleden sonra yüründü. Yolun ne kadarı kaldı?|2/9|7/9;1/9;5/9|3/9 + 4/9 = 7/9 ve 9/9 − 7/9 = 2/9.|walking
    Ayça kitabının 2/6 kadarını dün, 3/6 kadarını bugün okudu. Hangisi doğrudur?|Kitabın 1/6 kadarı kaldı|Kitabın 5/12 kadarı okundu;Kitabın 2/6 kadarı kaldı;Kitabın tamamı okundu|2/6 + 3/6 = 5/6 okundu, 6/6 − 5/6 = 1/6 kaldı.|openbook
    Kovanın 7/8 kadarı dolu. 5/8 kadarının dolu kalması için ne kadar su boşaltılmalıdır?|Kovanın 2/8 kadarı|Kovanın 5/8 kadarı;Kovanın 3/8 kadarı;Kovanın 1/8 kadarı|7/8 − 5/8 = 2/8.
    Tarlanın 2/10 kadarına domates, 5/10 kadarına biber ekildi. Ali “7/20 ekildi.” dedi. Hatası nedir?|Paydaları da topladı|Payları toplamadı;Payları çarptı;Paydaları çıkardı|Payda değişmez: 2/10 + 5/10 = 7/10.|tomato
    Birlikte 1 bütün yapan kesirler hangisidir?|4/7 ve 3/7|4/7 ve 4/7;5/7 ve 1/7;2/7 ve 3/7|4/7 + 3/7 = 7/7, yani 1 bütündür.
    Duvarın her gün 1/5 kadarı boyanıyor. 3/5 kadarı boyandığına göre kaç günlük iş kaldı?|2|3;4;5|5/5 − 3/5 = 2/5 kalmıştır. Her gün 1/5 boyanırsa 2 gün sürer.|paint
    Sınıfın 5/12 kadarı satranç, 3/12 kadarı dama oynuyor. Satranç oynayanlar ne kadar fazladır?|2/12|8/12;4/12;2/24|5/12 − 3/12 = 2/12.
    Deponun 1/10 kadarı doluydu. Önce 4/10, sonra 3/10 kadarı daha dolduruldu. Ne kadarı dolu?|8/10|7/10;8/30;9/10|1/10 + 4/10 + 3/10 = 8/10.
    24 cevizin 1/6 kadarı Ela’ya, 2/6 kadarı Can’a verildi. İkisine toplam kaç ceviz verildi?|12|4;8;16|1/6 + 2/6 = 3/6. 24 ÷ 6 = 4 ve 3 × 4 = 12.
    Bahçenin 3/7 kadarı çim, 2/7 kadarı çiçek, kalanı yoldur. Yol için hangisi doğrudur?|Çiçek kısmına eşittir|Çim kısmına eşittir;Çim kısmından büyüktür;Çiçek kısmından küçüktür|3/7 + 2/7 = 5/7 ve 7/7 − 5/7 = 2/7. Yol da çiçek de 2/7’dir.|flower`),
    ...sira(`
    Kekin 3/8 kadarı sabah, 2/8 kadarı akşam yendi. Kalan kısmı bulma adımlarını sırala.|Yenenleri topla: 3/8 + 2/8 > Yenen kısım 5/8 bulunur > Bütünden çıkar: 8/8 − 5/8 > Kalan kısım 3/8 bulunur|Önce yenen kısımlar toplanır, sonra bütünden çıkarılır.`),
  ],
  'my4-t4-kesir-dy': [
    ...sec(`
    Hangi eşleştirme doğrudur?|9/9: 1 bütün|3/8: bileşik kesir;7/5: basit kesir;2 tam 1/4: birim kesir|Payı paydasına eşit olan kesir 1 bütün eder.
    6/8 kesrinin payı ve paydası 2’ye bölünürse hangi denk kesir bulunur?|3/4|3/8;6/4;4/6|6 ÷ 2 = 3 ve 8 ÷ 2 = 4 olur.
    Bir sayının 1/5 kadarı 7’dir. Bu sayı kaçtır?|35|12;28;57|Bir parça 7 ise 5 eş parça 5 × 7 = 35 eder.
    Hangisinin sonucu 10’dur?|40’ın 1/4 kadarı|40’ın 1/2 kadarı;30’un 1/5 kadarı;20’nin 1/10 kadarı|40 ÷ 4 = 10. Öbürleri 20, 6 ve 2 eder.
    1 bütünden 3/8 çıkarılırsa geriye ne kalır?|5/8|3/8;4/8;2/8|1 bütün 8/8’dir: 8/8 − 3/8 = 5/8.
    Ege bir pideyi farklı büyüklükte 4 parçaya ayırıp her parçaya “1/4” dedi. Neden yanlıştır?|Parçalar eş değildir|Parça sayısı azdır;Payı 4 olmalıdır;Pide bir bütün değildir|Kesirle gösterirken bütün, eş parçalara ayrılmış olmalıdır.|thinking
    5/9 + □/9 işleminin sonucu 1 bütündür. □ yerine hangi sayı gelir?|4|5;9;14|1 bütün 9/9’dur ve 5 + 4 = 9 olur.
    2 tam 3/4 kesri sayı doğrusunda hangi iki sayının arasındadır?|2 ile 3|3 ile 4;1 ile 2;0 ile 1|2 bütün ve bir bütünden küçük bir parça vardır.
    Payı ile paydasının toplamı 11 olan ve 1 bütünden büyük kesir hangisidir?|6/5|5/6;4/7;3/8|6 + 5 = 11’dir ve payı paydasından büyüktür.|detective
    Hangi işlemin sonucu 3/10 değildir?|9/10 − 5/10|1/10 + 2/10;8/10 − 5/10;4/10 − 1/10|9/10 − 5/10 = 4/10 olur.
    Yarım ekmek 2/4 ekmektir. Buna 1/4 ekmek daha eklenirse ne kadar ekmek olur?|3/4 ekmek|3/8 ekmek;2/4 ekmek;1 bütün ekmek|2/4 + 1/4 = 3/4.|bread`),
    ...sira(`
    18 kalemin 5/6 kadarını bulma adımlarını sırala.|18 kalemi 6 eş gruba ayır > Bir grupta 3 kalem olduğunu gör > 5 grubu al > 5 × 3 = 15 kalem bul|Önce paydaya böler, sonra payla çarparız.|pencil`),
    ...dy(`
    -Bir kesrin payına ve paydasına 1 eklenirse denk kesir bulunur.|1/2 kesri 2/3 olur, bunlar denk değildir. Denk kesir için ikisi de aynı sayıyla çarpılır.`),
  ],
}
