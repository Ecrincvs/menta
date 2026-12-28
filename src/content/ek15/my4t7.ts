/** 4. SINIF MATEMATİK · 7. ada (Çevre, Alan, Tartma ve Sıvı Ölçme) ek soruları */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY4T7: Record<string, Gen[]> = {
  'my4-t7-kutle-sirala': [
    ...sec(`
    Hangi kütle en büyüktür?|2 kg 100 g|2.050 g;1 kg 900 g;2 kg|2 kg 100 g 2.100 gramdır. Öbürleri 2.050, 1.900 ve 2.000 gramdır.|scale
    5 kg □ 4.900 g. Kutuya hangi işaret gelir?|>|<;=|5 kg 5.000 gramdır ve 5.000 > 4.900.
    Defne 800 g pirincin 2 kg undan ağır olduğunu söyledi. Neye dikkat etmedi?|Birimlerin farklı olduğuna|Paketlerin şekline;Unun beyaz olduğuna;Sayıların çift olduğuna|2 kg 2.000 gramdır, 800 gramdan ağırdır.|thinking
    Terazinin bir kefesinde 3 kg elma, öbüründe 2 kg 400 g portakal var. Denge için kaç gram portakal eklenmelidir?|600|400;1.600;200|3.000 − 2.400 = 600.|balance
    1 ton 200 kg ile 1.400 kg arasında olan kütle hangisidir?|1.250 kg|1.150 kg;1 ton 450 kg;1 ton 20 kg|1 ton 200 kg 1.200 kilogramdır. 1.250, 1.200 ile 1.400 arasındadır.
    Kasalar: A 12 kg 500 g, B 12.050 g, C 12 kg 250 g. En hafiften en ağıra sıralama hangisidir?|B, C, A|A, B, C;B, A, C;C, B, A|B 12.050, C 12.250, A 12.500 gramdır.
    Ağırdan hafife sıralanan 2 ton, 30 kg, 900 kg, 400 kg, 50 kg kütlelerinden hangisi yanlış yerdedir?|30 kg|2 ton;400 kg;50 kg|30 kg hepsinden hafiftir, en sonda olmalıdır.
    Asansör en çok 320 kg taşıyor. Her biri 62 kg olan 5 kişi birlikte binebilir mi?|Evet, 10 kg daha alabilir|Hayır, 10 kg fazladır;Evet, 20 kg daha alabilir;Hayır, 62 kg fazladır|5 × 62 = 310 ve 320 − 310 = 10.`),
    ...sira(`
    Paketleri en hafiften en ağıra sırala.|Çay: 500 g > Pirinç: 1 kg > Şeker: 1.500 g > Un: 2 kg|Grama çevirince 500, 1.000, 1.500 ve 2.000 g olur.
    Hayvanları kütlelerine göre hafiften ağıra sırala.|Serçe: 30 g > Kedi: 4 kg > Koyun: 60 kg > Fil: 5 ton|En küçük birim gram, en büyük birim tondur.`),
    ...dy(`
    -3 kg 50 g, 3.500 gramdan ağırdır.|3 kg 50 g 3.050 gramdır ve 3.500 gramdan hafiftir.`),
  ],
  'my4-t7-sivi-birim': [
    ...sec(`
    Bir su bardağı yaklaşık ne kadar su alır?|200 mL|2 mL;2 L;20 L|2 mL birkaç damladır, 2 L ise büyük bir şişe sudur.|glass
    Hangi cümlede birim yanlış kullanılmıştır?|Küveti 150 mL suyla doldurdum|Bardağa 200 mL süt koydum;Kovaya 8 L su doldurdum;Kaşığa 10 mL şurup koydum|150 mL bir bardaktan azdır. Küvet yaklaşık 150 L su alır.
    1 L su dolu şişeden 250 mL içildi. Şişede kaç mililitre su kaldı?|750|850;1.250;650|1.000 − 250 = 750.|bottle
    3 litrelik sürahi, 500 mL’lik şişeyle dolduruluyor. Kaç şişe su gerekir?|6|3;5;15|3 L 3.000 mL’dir. 500 mL’den 2 tanesi 1 L, 6 tanesi 3 L eder.
    Çorba tarifinde 2 L su isteniyor. Tuna tencereye 2 mL su koydu. Sonuç ne olur?|Su çok az gelir|Su çok fazla gelir;Su tam yeterli olur;Su 2 kat fazla olur|2 L 2.000 mL’dir. 2 mL yalnız birkaç damladır.|thinking
    Musluk dakikada 6 L su akıtıyor. 5 dakika açık kalırsa ne kadar su akar?|30 L|11 L;30 mL;65 L|5 × 6 = 30 litre. Gereksiz yere açık bırakmayalım.|droplet
    Bir kutu meyve suyu 330 mL. 3 kutunun toplamı 1 litreye göre nasıldır?|10 mL eksiktir|10 mL fazladır;100 mL eksiktir;Tam 1 litredir|3 × 330 = 990 ve 1.000 − 990 = 10.
    Litre ve mililitre kısaca nasıl yazılır?|L ve mL|m ve mm;kg ve g;km ve m|m ve mm uzunluk, kg ve g kütle birimlerinin kısaltmasıdır.
    Elif günde 2 L su içmek istiyor. 1 L 400 mL içtiğine göre kaç mililitre daha içmelidir?|600|400;1.600;60|2.000 − 1.400 = 600.`),
    ...sira(`
    Kapları aldıkları sıvı miktarına göre azdan çoğa sırala.|Damlalık: 1 mL > Fincan: 80 mL > Sürahi: 2 L > Varil: 200 L|Mililitre küçük, litre büyük birimdir. 1 L 1.000 mL eder.`),
    ...dy(`
    +1 L su 5 bardağa eşit paylaştırılırsa her bardağa 200 mL düşer.|5 × 200 = 1.000 mL, yani 1 L eder.`),
  ],
  'my4-t7-olcme-dy': [
    ...sec(`
    Kenar uzunlukları 7 cm, 8 cm ve 10 cm olan üçgenin çevresi kaç santimetredir?|25|15;18;24|7 + 8 + 10 = 25.
    16 birim kareyle kaplanan bir karenin bir kenarı kaç birimdir?|4|2;8;16|4 sıra ve her sırada 4 birim kare vardır: 4 × 4 = 16.|checkered
    Bir kenarı 6 cm olan kareyle aynı çevreye sahip dikdörtgenin kenarları hangisidir?|8 cm ve 4 cm|6 cm ve 5 cm;10 cm ve 4 cm;7 cm ve 6 cm|Karenin çevresi 24 cm’dir. 2 × (8 + 4) = 24 cm eder.
    Masanın üstünü örtüyle tam kaplamak için masanın neyini bilmeliyiz?|Alanını|Çevresini;Kütlesini;Köşe sayısını|Alan, bir yüzeyin kapladığı yerdir.
    Dikdörtgenin karşılıklı iki kısa kenarı 2’şer cm uzatılıyor. Çevresi nasıl değişir?|4 cm artar|2 cm artar;8 cm artar;Değişmez|İki kenar 2’şer cm uzar: 2 + 2 = 4.
    Bir şekil 10 tam ve 4 yarım birim kareden oluşuyor. Alanı kaç birim karedir?|12|14;10;8|4 yarım birim kare 2 tam birim kare eder: 10 + 2 = 12.|puzzle
    Kamyonda 1 ton 350 kg yük vardı. 400 kg yük indirildi. Kaç kilogram yük kaldı?|950|1.750;650;1.050|1.350 − 400 = 950.|truck
    Hangi eşitlik yanlıştır?|4 kg 5 g = 4.500 g|6 ton = 6.000 kg;3 L = 3.000 mL;1 kg 200 g = 1.200 g|4 kg 5 g 4.005 gram eder.
    Dolu şişe 1 kg 250 g, boş şişe 300 g geliyor. Şişenin içindeki sıvı kaç gramdır?|950|1.550;1.050;850|1.250 − 300 = 950.|bottle
    Aynı şekil önce küçük, sonra büyük birim karelerle kaplanıyor. Büyüklerden kaç tane gerekir?|Küçüklerden daha az|Küçüklerden daha çok;Küçüklerle eşit sayıda|Birim büyüdükçe aynı yüzeyi kaplamak için daha az birim yeter.
    Tencereye önce yarım litre, sonra çeyrek litre süt kondu. Toplam kaç mililitre süt oldu?|750|500;1.000;250|500 + 250 = 750.|milk`),
    ...sira(`
    Bir pencerenin çevresini bulma adımlarını sırala.|Kenarları metreyle ölç > Ölçüleri kâğıda yaz > Kenar uzunluklarını topla > Sonucun birimini yaz|Çevre, bütün kenar uzunluklarının toplamıdır.|framed`),
    ...dy(`
    -Bir karenin kenarı 1 cm uzatılırsa çevresi de 1 cm artar.|Dört kenarın her biri 1 cm uzar, çevre 4 cm artar.`),
  ],
}
