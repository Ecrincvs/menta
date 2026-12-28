/** 3. SINIF MATEMATİK, 6. ada (veri toplama, tablo, grafik, karar) ek soruları; sınırlar: docs/meb-kitaplar/analiz/matematik-3.md §3 */
import type { Gen } from '../generators/helpers'
import { dy, sec, sira } from './kit'

export const MY3T6: Record<string, Gen[]> = {
  'my3-t6-arastirma': [
    ...sec(`
    Sınıf pikniğinde oynanacak oyunu seçmek için arkadaşlarımıza ne sormalıyız?|Piknikte hangi oyunu oynamak istersin?|Piknik çok güzel olur mu?;Oyun nedir, bilir misin?;Dün hava nasıldı?|Soru, öğrenmek istediğimiz bilgiyi açıkça sormalıdır.|memo
    Okulumuzdaki öğrencilerin okula nasıl geldiğini araştırıyoruz. Kime soru sorarız?|Okulumuzdaki öğrencilere|Başka okulun öğretmenlerine;Marketteki müşterilere;Parktaki turistlere|Hangi grubu araştırıyorsak veriyi o gruptan toplarız.|school
    “En sevdiğin şey nedir?” sorusunu hangisi daha açık yapar?|En sevdiğin meyve nedir?|En güzel şey nedir?;Bir şey sever misin?;Sevdiğin şeyler var mı?|“Şey” sözcüğü belirsizdir. Neyi sorduğumuzu açıkça yazmalıyız.
    Araştırma planında hangisine gerek yoktur?|Kalemimizin rengine|Sorunun kime sorulacağına;Verinin ne zaman toplanacağına;Verinin nasıl gösterileceğine|Plan; soruyu, grubu, zamanı ve gösterme yolunu anlatır.
    “En çok hangi oyuncakla oynuyorsun?” diye sorduk. Bir yıl sonra yine sorarsak ne olur?|Sonuç değişebilir|Sonuç hiç değişmez;Soru cevapsız kalır;Herkes aynı cevabı verir|İnsanların tercihleri zamanla değişebilir.|teddy
    Bir hafta boyunca hava sıcaklığını araştırıyoruz. Veriyi nasıl toplarız?|Her gün termometreyi okuyarak|Bir hikâye kitabı okuyarak;Bulutların resmini boyayarak;Bir kez tahmin ederek|Sıcaklığı termometreyle ölçer, her gün not alırız.|thermometer
    Hangi soruyla arkadaşlarımızdan farklı cevaplar toplayamayız?|Bir haftada kaç gün vardır?|Kahvaltıda ne yemeyi seversin?;Hangi sporu yapıyorsun?;Günde kaç sayfa okuyorsun?|Bir hafta herkes için 7 gündür. Bu soru tercihleri ortaya çıkarmaz.
    Toplanan cevaplar şunlar: elma, kiraz, muz, kiraz. Hangi soru sorulmuş olabilir?|Hangi meyveyi seversin?|Hangi rengi seversin?;Kaç yaşındasın?;Okula nasıl geliyorsun?|Cevapların hepsi meyve adıdır.|basket
    3/B sınıfının sevdiği kulübü araştıran Mina, soruyu 3/D sınıfına sordu. Hatası nedir?|Yanlış gruba sormuş|Çok erken sormuş;Cevapları yazmış;Çok kısa sormuş|3/B’yi araştırıyorsa cevapları 3/B öğrencilerinden almalıdır.|thinking
    Hangi sorunun cevabı bir sayı olur?|Günde kaç bardak su içiyorsun?|En sevdiğin mevsim hangisi?;Okula neyle geliyorsun?;Hangi oyunu seversin?|“Kaç” sorusunun cevabı sayıdır.`),
    ...sira(`Bir araştırmanın adımlarını sırala.|Araştırma sorusunu yaz > Kime soracağını belirle > Verileri topla > Verileri tabloya yerleştir > Sonuçları yorumla|Önce soru ve plan hazırlanır, sonra veri toplanıp yorumlanır.|memo`),
    ...dy(`
    +Cevapları toplarken not almak gerekir.|Yazmazsak cevapları unutabilir ya da karıştırabiliriz.
    -30 kişilik sınıfın tercihini öğrenmek için yalnız 1 kişiye sormak yeter.|Bir kişinin cevabı bütün sınıfın tercihini göstermez.`),
  ],
  'my3-t6-nokta-grafigi': [
    ...sec(`
    Nokta grafiğinde nisanın üstünde 7, mayısın üstünde 4 nokta var. Her nokta 1 kitap. Nisanda kaç kitap fazla okunmuş?|3|11;4;7|7 − 4 = 3|books
    Yaşları gösteren nokta grafiğinde 10 yaşın üstünde hiç nokta yok. Bu ne demektir?|10 yaşında kimse yoktur|10 yaşında 1 kişi vardır;En çok kişi 10 yaşındadır;Grafik ters çizilmiştir|Her nokta bir kişidir. Nokta yoksa o yaşta kişi de yoktur.
    Şekil grafiğinde her şekil 2 kişi. Elma için 4 şekil var. Nokta grafiğinde elmaya kaç nokta koyarız?|8|4;2;6|4 × 2 = 8 kişi vardır. Nokta grafiğinde her kişi bir noktadır.|apple
    Her nokta 1 öğrenci. Satrançta 5, mangalada 3, sudokuda 6 nokta var. Toplam kaç öğrenciye sorulmuş?|14|6;13;3|5 + 3 + 6 = 14
    Kulübe 9 yaşında 2 üye daha geldi. Nokta grafiğinde ne yaparız?|9’un üstüne 2 nokta ekleriz|9 sayısını 11 yaparız;Bütün yaşlara 2 nokta ekleriz;9’un üstünden 2 nokta sileriz|Her yeni üye için bir nokta koyarız.
    Sıklık tablosunda salı 6, nokta grafiğinde salı 5 nokta. Grafiği nasıl düzeltiriz?|Salıya 1 nokta ekleriz|Salıdan 1 nokta sileriz;Salıya 6 nokta ekleriz;Salıyı grafikten çıkarırız|Tablodaki sayı ile nokta sayısı eşit olmalıdır.|thinking
    Kedinin üstünde 4, köpeğin 4, kuşun 2 nokta var. Her nokta 1 kişi. Hangisi doğrudur?|Kedi ile köpek eşit seçilmiştir|Kuş en çok seçilmiştir;Kedi köpekten çok seçilmiştir;Toplam 8 kişiye sorulmuştur|İkisinde de 4 nokta vardır. Toplam 4 + 4 + 2 = 10 kişidir.|paw`),
    ...sira(`Nokta grafiği hazırlama adımlarını sırala.|Verileri sıklık tablosuna yaz > Seçenekleri yan yana yaz > Her veri için bir nokta koy > Noktaları sayıp kontrol et|Seçenekleri yazmadan noktaları nereye koyacağımızı bilemeyiz.|chart`),
    ...dy(`
    +Noktaları eşit aralıklarla dizmek karşılaştırmayı kolaylaştırır.|Düzgün dizilince hangi seçenekte daha çok nokta olduğu hemen görülür.
    -Nokta grafiğinde en çok noktası olan seçenek en az tercih edilendir.|Çok nokta, çok kişi demektir. En çok tercih edilen odur.`),
  ],
  'my3-t6-karar': [
    ...sec(`
    Kantinde dün 12 ayran, 5 limonata, 7 süt satıldı. Yarın için en çok hangisi hazırlanmalı?|Ayran|Limonata;Süt|En çok satılan içecek ayrandır.|store
    Gezi için müze 11, park 6, çiftlik 9 oy aldı. Oylara göre nereye gidilmeli?|Müzeye|Parka;Çiftliğe|En çok oyu müze almıştır.|bus
    28 kişilik sınıfta yalnız 2 kişiye soruldu. Karar vermeden önce ne yapmalıyız?|Daha çok kişiye sormalıyız|Hemen karar vermeliyiz;Cevapları silmeliyiz;Kendi istediğimizi yazmalıyız|Az kişinin cevabı bütün sınıfın isteğini göstermez.|thinking
    Verilere göre kütüphanede en az şiir kitabı okunmuş. Şiire ilgiyi artırmak için ne yapabiliriz?|Şiir köşesi hazırlayabiliriz|Şiir kitaplarını kaldırabiliriz;Kütüphaneyi kapatabiliriz;Hiç kitap almayabiliriz|Şiir kitaplarını tanıtırsak daha çok kişi okuyabilir.|books
    Masal 8, bilim 8, gezi 3 oy aldı. En çok istenen iki türden kitap alınacak. Hangileri alınır?|Masal ve bilim|Masal ve gezi;Bilim ve gezi|Masal ile bilim eşit sayıda ve en çok oy almıştır.|book
    Bir haftada 10 kutu kâğıt, 4 kutu cam, 12 kutu plastik toplandı. En büyük geri dönüşüm kutusu neye ayrılmalı?|Plastiğe|Kâğıda;Cama|En çok plastik toplanmıştır.|recycle
    Kütüphaneye pazartesi 3, salı 9, çarşamba 4 öğrenci geldi. Hangi gün daha çok görevli gerekir?|Salı|Pazartesi;Çarşamba|En kalabalık gün salıdır.|calendar
    Muz 10, elma 4, armut 2 oy aldı. Tan “Herkese armut alalım” dedi. Bu neden uygun değildir?|En az oyu armut almıştır|En çok oyu armut almıştır;Armut oylamada yoktur;Muz hiç oy almamıştır|Karar verirken en çok istenen seçeneğe bakarız: muz.|banana
    Futbol 8, voleybol 7 oy almıştı. Voleybola 2 oy daha geldi. Şimdi hangisi önde?|Voleybol|Futbol;İkisi eşit|7 + 2 = 9 olur. 9, 8’den büyüktür.|ball
    Rüzgârlı gün sayısı martta 9, nisanda 4, mayısta 2. Uçurtma şenliği hangi ayda yapılmalı?|Martta|Nisanda;Mayısta|Uçurtma rüzgârla uçar. En çok rüzgârlı gün marttadır.|kite
    Süt isteyen 9, ayran isteyen 6 kişi var. Herkese istediği içecekten bir tane alınacak. Toplam kaç içecek alınır?|15|9;3;6|9 + 6 = 15|milk`),
    ...sira(`Sınıfça bir oyun seçeceğiz. Veriyle karar verme adımlarını sırala.|Arkadaşlarına oyunları sor > Cevapları tabloya yaz > En çok istenen oyunu bul > Kararını sınıfa açıkla|Önce veri toplanır, sonra veriye bakılarak karar verilir.|memo`),
    ...dy(`
    +Sınıf için karar verirken yalnız kendi isteğimize değil, verilere bakarız.|Veriler herkesin tercihini gösterir.
    +Yeni veriler gelince kararımız değişebilir.|Sayılar değişirse en çok istenen seçenek de değişebilir.`),
  ],
  'my3-t6-veri-dy': [
    ...sec(`
    Sıklık tablosunda çileğin yanında 6 yazıyor. Çetele tablosunda nasıl gösterilir?|1 beşli demet ve 1 çizgi|6 beşli demet;2 beşli demet;1 beşli demet ve 6 çizgi|Beşli demet 5 kişi eder. 5 + 1 = 6.|strawberry
    20 kişiye en sevdiği renk soruldu. 8 kişi kırmızı, 7 kişi mavi, ötekiler yeşil dedi. Yeşil diyen kaç kişidir?|5|15;6;13|8 + 7 = 15, 20 − 15 = 5|palette
    Her şeklin 3 kişiyi gösterdiği grafikte 9 kişi için kaç şekil çizeriz?|3|9;6;12|9 ÷ 3 = 3
    Kedi 9, kuş 5, balık 3 oy aldı. Hangi cümle bu verilere uymaz?|Kuş en az oyu almıştır|Kedi en çok oyu almıştır;Kedi, kuştan 4 fazla oy almıştır;Balık, kuştan az oy almıştır|En az oyu 3 oyla balık almıştır.|paw
    15 kişiye soruldu ama tabloda 6, 5 ve 3 yazıyor. Tablo için ne söylenir?|1 kişi eksik yazılmıştır|1 kişi fazla yazılmıştır;3 kişi eksik yazılmıştır;Toplam doğrudur|6 + 5 + 3 = 14 eder. 15 olması için 1 kişi daha gerekir.|thinking
    Grafiğin altında “Her şekil 2 öğrenci” yazıyor. Bu not ne anlatır?|Bir şeklin kaç kişi olduğunu|Grafikte 2 şekil olduğunu;Yalnız 2 kişiye sorulduğunu;İki grafik çizildiğini|Şekilleri sayar, sonra 2 ile çarparız.|chart
    Drama kulübünde 7, müzik kulübünde 5 kişi var. 3 kişi dramadan müziğe geçerse müzikte kaç kişi olur?|8|5;4;10|5 + 3 = 8|music
    Tabloda satranç 8, dama 4 kişi. Hangisi doğrudur?|Satrancı seçen, damanın 2 katıdır|Damayı seçen, satrancın 2 katıdır;Satranç ile dama eşit seçilmiştir;İki oyunun farkı 2 kişidir|4 × 2 = 8 olduğu için satranç, damanın 2 katıdır.`),
    ...sira(`İlkbahar 7, yaz 10, sonbahar 3, kış 5 oy aldı. En çok oy alandan başlayarak sırala.|Yaz > İlkbahar > Kış > Sonbahar|Oylar büyükten küçüğe 10, 7, 5 ve 3’tür.|sun`),
    ...dy(`
    +Aynı veriler hem sıklık tablosunda hem nokta grafiğinde gösterilebilir.|Gösterim değişir ama sayılar aynı kalır.
    -Sıklık tablosunda bütün seçeneklerin sayısı aynı olmalıdır.|Sayılar kaç kişinin seçtiğini gösterir, farklı olabilir.`),
  ],
}
