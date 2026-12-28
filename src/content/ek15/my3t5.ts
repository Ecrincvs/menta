/** 3. SINIF MATEMATİK, 5. ada (simetri) ek soruları; sınırlar: docs/meb-kitaplar/analiz/matematik-3.md §3 */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY3T5: Record<string, Gen[]> = {
  'my3-t5-simetri-dogrusu': [
    ...sec(`
    Kâğıdı ikiye katlayıp kalp kestik. Kâğıdı açınca ortada görünen kat izi neyi gösterir?|Simetri doğrusunu|Köşegeni;Kenarı;Çevreyi|Kat izinin iki yanındaki parçalar eştir. Bu iz simetri doğrusudur.|heart
    Sivri ucu aşağı bakan bir kalbin simetri doğrusu hangi yöndedir?|Dikey|Yatay;Hem dikey hem yatay|Kalbi yukarıdan aşağıya ortadan katlarsak iki yanı çakışır. Üstü ile altı ise farklıdır.
    Hangi harfin simetri doğrusu yoktur?|P|A;M;T|P harfini nereden katlarsak katlayalım parçalar çakışmaz.
    Yalnız yatay simetri doğrusu olan harf hangisidir?|D|A;M;V|D harfinin üstü ile altı eştir. A, M ve V’nin simetri doğrusu dikeydir.
    Karenin simetri doğrularından kaç tanesi köşelerinden geçer?|2|1;3;4|Köşegenler iki simetri doğrusudur. Öteki ikisi kenarların ortasından geçer.
    Kanatları açık bir kelebeğin simetri doğrusu nereden geçer?|Gövdesinin ortasından|Sağ kanadının ortasından;Sol kanadının ucundan;Antenlerinin ucundan|Gövdenin iki yanındaki kanatlar birbirine eştir.|butterfly
    Bir şekli simetri doğrusundan katlarsak ne olur?|İki parça üst üste çakışır|Bir parça daha büyük kalır;Üç parça oluşur;Şeklin rengi değişir|Simetri doğrusunun iki yanındaki parçalar eştir.
    Karenin simetri doğrusu sayısı, dikdörtgeninkinden kaç fazladır?|2|1;4;6|Karenin 4, dikdörtgenin 2 simetri doğrusu vardır: 4 − 2 = 2.
    Hangi rakamın simetri doğrusu vardır?|0|2;5;7|0’ı ortadan katlayınca iki parça çakışır. Ötekilerde çakışmaz.
    Can bir kâğıdı katladı, bir parça ötekinden büyük oldu. Kat izi için ne söylenir?|Simetri doğrusu değildir|Yatay simetri doğrusudur;Dikey simetri doğrusudur;Kâğıdın çevresidir|Simetri doğrusu, şekli iki eş parçaya ayırmalıdır.|thinking
    Bir binanın önü simetrik, kapısı tam ortada. Kapının solunda 4 pencere varsa sağında kaç pencere vardır?|4|8;2;3|Simetri doğrusunun iki yanı aynıdır.|house`),
    ...sira(`Kâğıttan bir dikdörtgenin simetri doğrusunu buluyoruz. Adımları sırala.|Dikdörtgeni makasla kes > Karşılıklı kenarları çakıştır > Kâğıdı bastırarak katla > Kâğıdı aç > Kat izini cetvelle çiz|Kenarlar üst üste gelince kat izi simetri doğrusu olur.|scissors`),
    ...dy(`
    -Bir şeklin içinden geçen her çizgi simetri doğrusudur.|Yalnız şekli iki eş parçaya ayıran doğru simetri doğrusudur.
    +Bir daire ortasından hangi yönde katlanırsa katlansın parçalar çakışır.|Ortadan geçen her kat izi daireyi iki eş parçaya ayırır.
    -Dikdörtgenin yalnız dikey simetri doğrusu vardır.|Dikdörtgen yatay olarak da ortadan katlanınca parçalar çakışır.`),
  ],
  'my3-t5-simetri-dy': [
    ...dy(`
    -Simetrik bir şeklin iki parçasının büyüklüğü farklı olabilir.|Parçaların biçimi de büyüklüğü de aynıdır.
    +Bir şeklin birden fazla simetri doğrusu olabilir.|Örneğin karenin dört simetri doğrusu vardır.
    -Yalnız kareler simetriktir.|Daire, dikdörtgen, kalp gibi pek çok şekil simetriktir.
    +Bir simetri doğrusu eğik de olabilir.|Karenin köşegenleri eğik duran simetri doğrularıdır.`),
    ...sec(`
    Kareli kâğıtta bir nokta, simetri doğrusunun 3 birim sağında. Simetriği nerededir?|3 birim solunda|6 birim solunda;3 birim sağında;1 birim solunda|Simetrik noktalar doğruya aynı uzaklıkta, karşılıklı durur.
    Bir kilim motifinin solunda mavi üçgen var. Simetrik olması için sağına ne işlenmeli?|Mavi üçgen|Kırmızı üçgen;Mavi kare;Kırmızı kare|Simetrik parçanın biçimi de rengi de aynı olur.
    Hangi cümle yanlıştır?|Simetri doğrusu şekli dörde ayırır|Kalp şekli simetriktir;Kat izi simetri doğrusu olabilir;Eş parçalar üst üste çakışır|Bir simetri doğrusu, şekli iki eş parçaya ayırır.
    Hangi sözcüğü ortasından dikey katlarsak iki yanı çakışır?|ATA|ADA;ANA;ELA|A ve T harflerinin iki yanı aynıdır. D, N, E ve L harflerinin iki yanı farklıdır.|abc
    Bir yaprağın simetrik olup olmadığını nasıl anlarız?|Ortasından katlayıp parçalara bakarız|Yaprağın rengine bakarız;Yaprağı terazide tartarız;Yaprağın adını öğreniriz|Parçalar üst üste gelip çakışırsa yaprak simetriktir.|leaf
    Boşluğa ne gelir? “Simetrik iki parça birbirinin … gibidir.”|aynadaki görüntüsü|iki kat büyüğü;yarım parçası;başka renklisi|Simetri doğrusuna ayna koyarsak öteki parçayı görürüz.
    Simetrik bir taş desende simetri doğrusunun solunda 5, tam üzerinde 1 taş var. Toplam kaç taş vardır?|11|10;6;12|Sağda da 5 taş vardır: 5 + 1 + 5 = 11.
    Hangi işte simetriden yararlanırız?|Kilim deseni hazırlarken|Su içerken;Şarkı dinlerken;Koşu süresini ölçerken|Kilim desenlerinde aynı motif karşılıklı yinelenir.
    Kâğıdı katladık, kat yerinden başlayıp yarım daire kestik. Kâğıdı açınca ne görürüz?|Daire|Kare;Üçgen;Dikdörtgen|Kat izinin öteki yanında da yarım daire oluşur, ikisi bir daire eder.|scissors
    Dikey simetri doğrusu olan bir desenin sol yarısı 6 birim genişliğinde. Desenin tamamı kaç birim genişliğindedir?|12|6;3;18|Sağ yarı da 6 birimdir: 6 + 6 = 12.`),
    ...sira(`Kâğıttan simetrik bir kelebek yapıyoruz. Adımları sırala.|Kâğıdı ikiye katla > Kat yerine yarım kelebek çiz > Çizgi boyunca kes > Kâğıdı aç|Katlı kâğıtta iki yan birlikte kesildiği için kanatlar eş olur.|butterfly`),
  ],
}
