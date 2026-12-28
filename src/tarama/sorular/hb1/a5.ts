/** 1. sınıf Hayat Bilgisi · 5. Öğrenme Alanı: Doğa ve Çevre. Özgün sorular; konu ve düzey: docs/meb/hayat-bilgisi-1-3.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  canli: { ad: 'Canlı ve cansız varlıklar', meb: ['HB.1.5.1'], etk: 'canli-cansiz' },
  gozlem: { ad: 'Doğayı gözlemleme', meb: ['HB.1.5.1'], etk: 'gozlem' },
  gok: { ad: 'Güneş, Dünya ve Ay', meb: ['HB.1.5.2'], etk: 'gokyuzu' },
  afet: { ad: 'Afet türleri', meb: ['HB.1.5.3'], etk: 'afetler' },
  olay: { ad: 'Doğa olayı ve afet', meb: ['HB.1.5.3'], etk: 'olay-afet' },
  geri: { ad: 'Geri dönüşüm', meb: ['HB.1.5.4'], etk: 'geri-donusum' },
  kutu: { ad: 'Atık kutularının renkleri', meb: ['HB.1.5.4'], etk: 'kutu-sorulari' },
}

const KARINCA: Metin = { metin: { title: 'Bahçedeki Karıncalar', text: 'Derin okul bahçesine çıktı. Karıncaların nereye gittiğini merak etti. Çömeldi ve onlara dokunmadan izledi. Karıncalar bir deliğe giriyordu. Derin gördüklerinin resmini defterine çizdi.' } }

export const TESTLER: Satir[][] = [
  [
    ['canli', 'Hangi varlık canlıdır?', [{ label: 'Kelebek', img: 'butterfly' }, { label: 'Taş', img: 'rock' }, { label: 'Bulut', img: 'cloud' }], 'Kelebek bir hayvandır. Hayvanlar canlıdır. Taş ve bulut cansızdır.'],
    ['gozlem', 'Ali parkta kuşları gözlemliyor.\nAli nasıl davranmalıdır?', ['Sessizce izlemeli', 'Yuvalarına dokunmalı', 'Peşlerinden koşmalı'], 'Gözlem yaparken hayvanları rahatsız etmeyiz. Onları sessizce izleriz.'],
    ['gok', 'Hangisi bir gök cismidir?', [{ label: 'Ay', img: 'fullmoon' }, { label: 'Uçak', img: 'airplane' }, { label: 'Balon', img: 'balloon' }], 'Ay bir gök cismidir. Uçağı ve balonu insanlar yapar.'],
    ['afet', 'Yer aniden sarsıldı. Evdeki lambalar ve dolaplar sallandı.\nBu afetin adı nedir?', ['Deprem', 'Sel', 'Çığ'], 'Yerin aniden sarsılmasına deprem denir. Selde su basar, çığda kar kayar.'],
    ['geri', 'Hangisi kâğıt atıktır?', [{ label: 'Eski gazete', img: 'newspaper' }, { label: 'Biten pil', img: 'battery2' }, { label: 'Boş kavanoz', img: 'jar' }], 'Gazete kâğıttan yapılır. Kavanoz camdır, pil ise ayrı toplanır.'],
    ['gok', 'Üç gök cismi: Güneş, Dünya, Ay\nBunların şekli hangisine benzer?', [{ label: 'Top', img: 'ball' }, { label: 'Koli', img: 'package' }, { label: 'Kitap', img: 'book' }], 'Güneş, Dünya ve Ay yuvarlaktır. Üçü de topa benzer.'],
    ['olay', 'Hangisi bir afettir?', ['Heyelan', 'Gökkuşağı', 'Gün batımı'], 'Heyelan çevreye büyük zarar verir. Gökkuşağı ve gün batımı zarar vermez.'],
    ['kutu', 'Kullanılmış karton kutuyu hangi renk geri dönüşüm kutusuna atarız?', ['Mavi', 'Sarı', 'Gri'], 'Karton bir kâğıt atıktır. Kâğıt atıklar mavi kutuya atılır.'],
    ['gozlem', 'Doğada gördüklerimizi hangisiyle kaydederiz?', [{ label: 'Kâğıt ve kalem', img: 'memo' }, { label: 'Makas', img: 'scissors' }, { label: 'Şemsiye', img: 'umbrella' }], 'Gördüklerimizi yazarak ya da çizerek kaydederiz. Bunun için kâğıt ve kalem gerekir.'],
    ['geri', 'Resimdeki boş kavanoz hangi atık türüdür?', ['Cam', 'Metal', 'Kâğıt'], 'Bu kavanoz camdan yapılmıştır. Cam atıklar geri dönüştürülebilir.', { kind: 'image', img: 'jar' }],
  ],
  [
    ['canli', 'Elif canlıları bir gruba yazıyor.\nGrupta ağaç ve karınca var.\nGruba hangisini ekleyebilir?', ['Kuş', 'Kaya', 'Kum'], 'Ağaç bitkidir, karınca hayvandır. Kuş da bir hayvandır, canlıdır.'],
    ['gok', 'Hangisi en büyüktür?', [{ label: 'Güneş', img: 'sun2' }, { label: 'Dünya', img: 'earth' }, { label: 'Ay', img: 'fullmoon' }], 'Güneş, Dünya’dan da Ay’dan da büyüktür.'],
    ['afet', 'Çok şiddetli yağmur yağdı. Dere taştı ve sokakları su bastı.\nHangi afet yaşandı?', ['Sel', 'Deprem', 'Çığ'], 'Çok yağan yağmurla oluşan ani su baskınına sel denir.'],
    ['gozlem', 'Ece bahçede gördüğü uçabilen hayvanları çiziyor.\nEce hangisini çizmelidir?', [{ label: 'Arı', img: 'bee' }, { label: 'Salyangoz', img: 'snail' }, { label: 'Kaplumbağa', img: 'turtle' }], 'Arının kanatları vardır ve uçar. Salyangoz ve kaplumbağa uçamaz.'],
    ['kutu', 'Saatin pili bitti.\nBiten pil hangi renk atık kutusuna atılır?', ['Kırmızı', 'Mavi', 'Yeşil'], 'Biten piller öbür atıklarla karıştırılmaz. Kırmızı pil kutusuna atılır.'],
    ['canli', 'Hangi varlık cansızdır?', [{ label: 'Kaya', img: 'rock' }, { label: 'Çiçek', img: 'flower' }, { label: 'Balık', img: 'fish' }], 'Kaya cansızdır. Çiçek bitkidir, balık hayvandır. İkisi de canlıdır.'],
    ['olay', 'Hafif bir yağmur yağdı. Bahçedeki çiçekler sulandı.\nBu olay için hangisi doğrudur?', ['Zararsız bir doğa olayıdır.', 'Büyük bir afettir.', 'Bir sel baskınıdır.'], 'Hafif yağmur büyük zarar vermez. Bu yüzden afet değil, doğa olayıdır.'],
    ['afet', 'Dağın tepesindeki kar hızla aşağı kaydı.\nHangi afet yaşandı?', ['Çığ', 'Heyelan', 'Sel'], 'Karın dağdan hızla kaymasına çığ denir. Heyelanda toprak ve kaya kayar.'],
    ['geri', 'Eski gazeteler fabrikada yeni kâğıda dönüştü.\nBuna ne ad verilir?', ['Geri dönüşüm', 'Doğa gözlemi', 'Doğa olayı'], 'Atıkların yeniden işe yarar hâle gelmesine geri dönüşüm denir.'],
    ['gok', 'Gece gökyüzüne bakıyoruz.\nHangisini göremeyiz?', ['Güneş’i', 'Ay’ı', 'Yıldızları'], 'Güneş’i gündüz görürüz. Gece Ay ve yıldızlar görünebilir.'],
  ],
  [
    ['gozlem', 'Derin gördüklerini nasıl kaydetti?', ['Resim çizerek', 'Fotoğraf çekerek', 'Yazı yazarak'], 'Derin karıncaların resmini defterine çizdi. Resim çizmek bir kayıt yoludur.', KARINCA],
    ['gozlem', 'Derin karıncalara zarar vermemek için ne yaptı?', ['Onlara dokunmadı.', 'Onlara yem verdi.', 'Onları deliğe koydu.'], 'Derin karıncalara dokunmadan baktı. Gözlem yaparken hayvanları rahatsız etmeyiz.', KARINCA],
    ['canli', 'Kaan “Canlılar” başlığının altına ağaç, kedi ve kum yazdı.\nKaan hangisini yanlış yazdı?', ['Kum', 'Ağaç', 'Kedi'], 'Kum cansızdır. Ağaç bitki, kedi hayvan olduğu için canlıdır.'],
    ['gok', 'Hangisinde büyükten küçüğe doğru sıralama vardır?', ['Güneş, Dünya, Ay', 'Ay, Dünya, Güneş', 'Dünya, Güneş, Ay'], 'En büyük Güneş’tir. Dünya ortancadır. En küçük Ay’dır.'],
    ['afet', 'Eğimli yerdeki toprak ve kayalar yola kaydı.\nHangi afet yaşandı?', ['Heyelan', 'Çığ', 'Deprem'], 'Toprak ve kayaların aşağı kaymasına heyelan denir. Çığda kar kayar.'],
    ['kutu', 'Tabloda hangi atığın kutu rengi yanlış yazılmıştır?', ['Cam', 'Plastik', 'Metal'], 'Cam atıklar yeşil kutuya atılır. Mavi kutu kâğıt atıklar içindir.', { kind: 'tablo', satirlar: [['Atık', 'Kutu rengi'], ['Plastik', 'Sarı'], ['Cam', 'Mavi'], ['Metal', 'Gri']] }],
    ['afet', 'Hangi davranış orman yangınına yol açabilir?', ['Ormanda ateş yakmak', 'Ormanda kuş izlemek', 'Ormanda çöp toplamak'], 'Ormanda yakılan ateş ağaçlara sıçrayabilir. Bu yüzden ormanda ateş yakmayız.'],
    ['geri', 'Hangisi metal atıktır?', [{ label: 'Konserve kutusu', img: 'can' }, { label: 'Karton kutu', img: 'package' }, { label: 'Boş kavanoz', img: 'jar' }], 'Konserve kutusu metaldir. Karton kutu kâğıt, kavanoz cam atıktır.'],
    ['olay', 'Hangi cümlede bir afet anlatılıyor?', ['Sel, evlere zarar verdi.', 'Çocuklar karda oynadı.', 'Rüzgâr yaprakları salladı.'], 'Afet büyük zarar veren olaydır. Sel evlere zarar verdiği için afettir.'],
    ['gok', 'Ben bir gök cismiyim. Sen benim üzerimde yaşıyorsun.\nBen kimim?', ['Dünya', 'Güneş', 'Ay'], 'İnsanlar, hayvanlar ve bitkiler Dünya’da yaşar.'],
  ],
  [
    ['canli', 'Resimde kaç canlı varlık vardır?', ['3', '2', '6'], 'Kuş, ağaç ve kedi canlıdır. Üç taş ise cansızdır.', { kind: 'images', imgs: ['bird', 'rock', 'tree', 'rock', 'cat', 'rock'] }],
    ['gozlem', 'Mina papatyaları evde ailesine göstermek istiyor.\nPapatyalara zarar vermeden ne yapabilir?', ['Fotoğraflarını çekebilir', 'Köklerini sökebilir', 'Birkaçını koparabilir'], 'Fotoğraf çekince çiçekler yerinde kalır. Bitkileri koparmayız, sökmeyiz.'],
    ['afet', 'Günlerce çok fazla yağmur yağdı.\nBu durum hangi afetlere yol açabilir?', ['Sel ve heyelan', 'Deprem ve yangın', 'Deprem ve çığ'], 'Çok yağmur dereleri taşırır ve toprağı kaydırır. Bu yüzden sel ve heyelan olabilir.'],
    ['kutu', 'Ela’nın elinde sırayla plastik şişe, gazete ve cam kavanoz var.\nEla bunları sırayla hangi kutulara atar?', ['Sarı, mavi, yeşil', 'Mavi, sarı, yeşil', 'Sarı, gri, mavi'], 'Plastik sarı, kâğıt mavi, cam yeşil kutuya atılır.'],
    ['gok', 'Yusuf oyun hamurundan Güneş, Dünya ve Ay yapıyor.\nHangisini en küçük yapmalıdır?', ['Ay’ı', 'Dünya’yı', 'Güneş’i'], 'Ay, Güneş’ten ve Dünya’dan küçüktür.'],
    ['olay', '1. Köye hafif kar yağdı.\n2. Çığ, köyün yolunu kapattı.\nHangisi afettir?', ['Yalnız 2. olay', 'Yalnız 1. olay', 'İki olay da'], 'Çığ büyük zarar verebilen bir afettir. Hafif kar yağışı bir doğa olayıdır.'],
    ['gozlem', 'Arda yaprakları gözlemleyecek.\nGözleme başlamadan önce ne yapmalıdır?', ['Merak ettiği şeyi belirlemeli', 'Gördüklerini gruplamalı', 'Çizdiği resmi sergilemeli'], 'Önce neyi merak ettiğimize karar veririz. Sonra gözlem yapar ve kaydederiz.'],
    ['geri', 'Kâğıt, ağaçlardan yapılır.\nKâğıtları geri dönüştürürsek ne olur?', ['Daha az ağaç kesilir.', 'Daha çok çöp oluşur.', 'Daha çok ağaç kesilir.'], 'Eski kâğıttan yeni kâğıt yapılır. Böylece ağaçlar korunur.'],
    ['afet', 'Yangında ormandaki ağaçlar yandı. Sincaplar başka bir ormana gitti.\nBunun nedeni nedir?', ['Yuvasız kalmaları', 'Yağmurda ıslanmaları', 'Oyun aramaları'], 'Sincapların yuvası ağaçlardadır. Orman yangını hayvanların yuvasına da zarar verir.'],
    ['gok', 'Dünya için hangi cümle doğrudur?', ['Ay’dan büyüktür.', 'Güneş’ten büyüktür.', 'Şekli kutuya benzer.'], 'Dünya, Ay’dan büyük, Güneş’ten küçüktür. Şekli topa benzer.'],
  ],
]
