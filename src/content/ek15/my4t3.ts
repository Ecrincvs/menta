/** 4. SINIF MATEMATİK · 3. ada (Çarpma ve Bölme) ek soruları — bölünen en çok üç basamaklı, bölen bir basamaklı; 10, 100, 1.000 ile kısa yol */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY4T3: Record<string, Gen[]> = {
  'my4-t3-kisa-yol': [
    ...sec(`
    Bir kutuda 100 ataş var. 36 kutuda kaç ataş olur?|3.600|360;36.000;136|36 × 100 = 3.600. Sayının sağına iki sıfır yazılır.|paperclip
    Hangi işlemin sonucu yanlıştır?|450 × 10 = 45.000|72 × 100 = 7.200;9 × 1.000 = 9.000;630 ÷ 10 = 63|10 ile çarparken bir sıfır yazılır: 450 × 10 = 4.500.
    58 hangi sayıyla çarpılırsa 58.000 olur?|1.000|100;10;10.000|58’in sağına üç sıfır yazılmıştır, bu 1.000 ile çarpmaktır.
    Rüya 7.000 ÷ 100 işlemini 700 buldu. Hatası hangisidir?|Bir sıfır eksik sildi|Bir sıfır fazla sildi;Bölmek yerine çarptı;Hiç sıfır silmedi|100’e bölerken iki sıfır silinir: 7.000 ÷ 100 = 70.|thinking
    Bir sayıyı önce 10, sonra 100 ile çarpmak, tek seferde hangi sayıyla çarpmaktır?|1.000|110;100;1.010|10 × 100 = 1.000. Toplam üç sıfır yazılır.
    25 × 4 = 100 olduğuna göre 25 × 40 kaçtır?|1.000|100;400;10.000|Çarpanlardan biri 10 katına çıkınca çarpım da 10 katına çıkar.
    5.400 fidan 100 sıraya eşit dikilecek. Bir sırada kaç fidan olur?|54|540;5;504|5.400 ÷ 100 = 54. İki sıfır silinir.|seedling
    840 ÷ 10 ile aynı sonucu veren işlem hangisidir?|8.400 ÷ 100|84 × 10;8.400 ÷ 10;840 × 10|İki işlemin sonucu da 84’tür.
    1 kutuda 10 kalem, 1 kolide 100 kutu var. 7 kolide kaç kalem vardır?|7.000|700;70;1.070|Bir kolide 100 × 10 = 1.000 kalem vardır. 7 × 1.000 = 7.000.|pencil
    Kaan 16 × 50 işlemi için 16’yı 100 ile çarptı. Şimdi ne yapmalıdır?|Sonucu 2’ye bölmeli|Sonucu 2 ile çarpmalı;Sonuçtan 50 çıkarmalı;Sonuca 50 eklemeli|50, 100’ün yarısıdır: 1.600 ÷ 2 = 800.`),
    ...dy(`
    -Bir sayıyı 10’a, çıkan sonucu yine 10’a bölmek, sayıyı 20’ye bölmektir.|10 × 10 = 100 olduğu için sayı 100’e bölünmüş olur.`),
  ],
  'my4-t3-carpma': [
    ...sec(`
    36 × 4 işlemini yapmak için hangisi doğru ayrılmıştır?|30 × 4 + 6 × 4|30 × 4 + 6;3 × 4 + 6 × 4;30 + 6 × 4|Hem onluklar hem birlikler 4 ile çarpılır: 120 + 24 = 144.
    Sinemada 24 sıra var. Her sırada 18 koltuk olduğuna göre toplam kaç koltuk vardır?|432|42;412;332|24 × 18 = 240 + 192 = 432.|seat
    Ozan 47 × 6 işlemini 242 buldu. Hatası hangisidir?|Eldeki 4’ü eklemeyi unuttu|Birler basamağını çarpmadı;Çarpmak yerine topladı;Onlar basamağını çarpmadı|6 × 7 = 42, elde 4 kalır. 6 × 4 = 24 ve 24 + 4 = 28, sonuç 282 olur.|thinking
    Ece 35 × 12 işlemini 12’yi 10 ve 2’ye ayırarak yapıyor. Hangi iki sayıyı toplar?|350 ve 70|350 ve 2;35 ve 70;350 ve 37|35 × 10 = 350 ve 35 × 2 = 70. Toplam 420 olur.
    Hangi işlemin sonucu en büyüktür?|60 × 9|75 × 7;130 × 4;52 × 10|60 × 9 = 540’tır. Öbürleri 525, 520 ve 520 eder.
    2□ × 7 = 168 işleminde □ yerine hangi rakam gelir?|4|3;6;8|24 × 7 = 168 olur.
    15 × 8 = 120 biliniyor. Buradan 16 × 8 nasıl bulunur?|120’ye 8 eklenir|120’ye 1 eklenir;120’ye 16 eklenir;120’ye 15 eklenir|Bir tane daha 8 vardır: 120 + 8 = 128.
    Her kolide 30 yumurta var. 12 koliden 15 yumurta kırıldı. Kaç sağlam yumurta kaldı?|345|360;375;327|12 × 30 = 360 ve 360 − 15 = 345.|egg
    Çarpanlardan biri 2 katına çıkar, öbürü aynı kalırsa çarpım nasıl değişir?|2 katına çıkar|2 artar;Yarıya iner;Değişmez|Örneğin 5 × 6 = 30, 10 × 6 = 60 olur.
    Boyu 125 cm olan 6 şerit uç uca ekleniyor. Toplam uzunluk kaç santimetre olur?|750|720;650;131|6 × 125 = 750.|ruler`),
    ...sira(`
    43 × 26 işlemini 26’nın birler basamağından başlayarak yap. Adımları sırala.|43 × 6 = 258 > 43 × 20 = 860 > 258 + 860 = 1.118|Önce 6 ile, sonra 20 ile çarpılır. Bulunan sayılar toplanır.`),
  ],
  'my4-t3-kalan-sepet': [
    ...sec(`
    Hangi sayı 5’e kalansız bölünür?|235|253;352;523|235 ÷ 5 = 47, kalan 0’dır.
    84 ÷ □ işleminin kalansız olması için □ yerine hangi sayı gelir?|7|5;8;9|84 ÷ 7 = 12, kalan 0’dır.
    96 öğrenci 8 kişilik takımlara ayrılıyor. Takımı olmayan öğrenci kalır mı?|Hayır, 12 takım olur|Hayır, 14 takım olur;Evet, 4 öğrenci kalır;Evet, 6 öğrenci kalır|8 × 12 = 96 olduğu için kimse açıkta kalmaz.|friends
    147 sayısına en az kaç eklenirse 4’e kalansız bölünür?|1|2;3;4|147 ÷ 4 işleminde kalan 3’tür. 148 = 4 × 37 olduğu için 1 eklemek yeter.
    Hangi bölme işleminde kalan 2’dir?|65 ÷ 7|65 ÷ 5;65 ÷ 6;65 ÷ 8|7 × 9 = 63 ve 65 − 63 = 2.
    Deniz 75 ÷ 8 işleminde bölümü 8, kalanı 11 buldu. Doğrusu hangisidir?|Bölüm 9, kalan 3|Bölüm 8, kalan 3;Bölüm 9, kalan 4;Bölüm 10, kalan 5|Kalan 11’in içinde bir 8 daha vardır: 8 × 9 = 72 ve 75 − 72 = 3.|thinking
    54 ve 36, 9’a kalansız bölünür. Bu iki sayının toplamı 9’a bölünürse kalan kaç olur?|0|1;3;8|54 + 36 = 90 ve 90 ÷ 9 = 10, kalan 0’dır.
    Bölen 6, bölüm 15, kalan 4 ise bölünen sayı kaçtır?|94|90;25;86|6 × 15 = 90 ve 90 + 4 = 94.
    50 ile 60 arasındaki hangi sayı 7’ye kalansız bölünür?|56|52;54;58|7 × 8 = 56.
    74 çıkartma 3 arkadaşa eşit paylaştırılacak. Artan olmaması için önce en az kaç çıkartma ayrılmalıdır?|2|1;3;4|3 × 24 = 72 olduğu için 2 çıkartma artar.|star`),
    ...dy(`
    +120 sayısı 2, 3, 4, 5 ve 6 sayılarının hepsine kalansız bölünür.|Bölümler sırayla 60, 40, 30, 24 ve 20’dir.`),
  ],
  'my4-t3-carpma-dy': [
    ...sec(`
    Hangi bölme işleminin sonucu yanlıştır?|56 ÷ 8 = 8|63 ÷ 9 = 7;48 ÷ 6 = 8;72 ÷ 8 = 9|8 × 7 = 56 olduğu için 56 ÷ 8 = 7’dir.
    0 ÷ 7 işleminin sonucu kaçtır?|0|7;1;70|Paylaştırılacak hiçbir şey yoksa herkese 0 düşer: 7 × 0 = 0.
    12 × 5 = 60 olduğuna göre hangisi doğrudur?|60 ÷ 5 = 12|60 ÷ 12 = 6;60 × 5 = 12;12 ÷ 5 = 60|Çarpım, çarpanlardan birine bölünürse öbür çarpan bulunur.
    Bir sayının 2 katının 3 katı, o sayının kaç katıdır?|6|5;8;9|2 × 3 = 6. Örneğin 10’un 2 katı 20, onun 3 katı 60’tır.
    Her birinde 6 kalem olan 15 kutu, 9 çocuğa eşit paylaştırılıyor. Bir çocuğa kaç kalem düşer?|10|9;15;90|6 × 15 = 90 ve 90 ÷ 9 = 10.|crayon
    İrem 306 ÷ 3 işlemini 12 buldu. Neyi unuttu?|Bölümün onlar basamağına 0 yazmayı|Bölümün sonuna bir 0 daha yazmayı;Yüzler basamağını 3’e bölmeyi;Kalanı bölüme eklemeyi|0 onluk 3’e bölününce 0 yazılır: 306 ÷ 3 = 102.|thinking
    Hangi problem bölme ile çözülür?|48 fidan 6 sıraya eşit dikilecek, bir sırada kaç fidan olur?|48 fidanın 6’sı kurudu, geriye kaç fidan kaldı?;Her sırada 48 fidan var, 6 sırada kaç fidan olur?;48 fidana 6 fidan daha eklendi, kaç fidan oldu?|Eşit paylaştırma bölme ile yapılır: 48 ÷ 6 = 8.
    Bölünen 2 katına çıkar, bölen aynı kalırsa bölüm nasıl değişir?|2 katına çıkar|Yarıya iner;2 artar;Değişmez|Örneğin 40 ÷ 5 = 8, 80 ÷ 5 = 16 olur.
    25 × 8 ile aynı sonucu veren işlem hangisidir?|50 × 4|50 × 8;25 × 4;30 × 8|25 iki katına çıkar, 8 yarıya inerse çarpım değişmez: 200.
    99 × 4 işlemini kolayca bulmak için ne yapılır?|400’den 4 çıkarılır|400’den 1 çıkarılır;400’e 4 eklenir;360’a 4 eklenir|100 × 4 = 400. Bir tane 4 fazla sayıldığı için çıkarılır: 396.
    En küçük üç basamaklı sayının 8 katı kaçtır?|800|80;888;108|En küçük üç basamaklı sayı 100’dür: 100 × 8 = 800.`),
    ...sira(`
    96 ÷ 4 işleminin adımlarını sırala.|9 onlukta 4, 2 kez vardır > 9 − 8 = 1 onluk artar > 6 birlikle 16 birlik olur > 16 birlikte 4, 4 kez vardır|Bölmeye büyük basamaktan başlanır. Bölüm 24’tür.`),
    ...dy(`
    -48 ÷ 6 ile 6 ÷ 48 işlemlerinin sonucu aynıdır.|Çarpmada sayıların yeri değişebilir ama bölmede değiştirilemez.`),
  ],
}
