/** 1. sınıf Türkçe · 8. Tema: Sorumluluklarımızın Farkındayız. Özgün sorular ve metinler; konu ve düzey: docs/meb/turkce-1-4.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  anlama: { ad: 'Okuduğunu anlama', meb: ['T.O.1.3.a', 'T.O.1.2.c'], etk: 'oku-gorev' },
  sorum: { ad: 'Sorumluluklarımız', meb: ['T.K.1.2.c'], etk: 'sorumluluk' },
  haklar: { ad: 'Haklarımız', meb: ['T.O.1.2.b'], etk: 'haklar' },
  oneri: { ad: 'Nazik konuşma ve öneri', meb: ['T.K.1.2.ğ', 'T.K.1.1.ç'], etk: 'oneri' },
  mi: { ad: 'mı, mi, mu, mü', meb: ['T.Y.1.3.j'], etk: 'mi-mu' },
  ozel: { ad: 'Adlarda büyük harf', meb: ['T.Y.1.3.ı'], etk: 'ozel-ad' },
  nokta: { ad: 'Noktalama işaretleri', meb: ['T.Y.1.3.k'], etk: 'noktalama' },
  cumle: { ad: 'Anlamlı cümle kurma', meb: ['T.Y.1.3.ğ', 'T.Y.1.3.a'], etk: 'fazla-kelime' },
}

const SABAH: Metin = { metin: { title: 'Barış’ın Sabahı', text: 'Barış erkenden uyandı. Yatağını topladı. Sonra balığına yem verdi. Kahvaltı bitince tabağını mutfağa götürdü. Ağabeyi ona teşekkür etti.' } }
const KITAPLIK: Metin = { metin: { title: 'Sınıf Kitaplığı', text: 'Sınıf kitaplığı çok dağınıktı. Kimse aradığı kitabı bulamıyordu. Mina ile Yusuf kitapları adlarına göre dizdi. Yırtık sayfaları öğretmenleriyle yapıştırdılar. Artık kitap bulmak çok kolay.' } }
const NOBET: Metin = { metin: { title: 'Açık Pencere', text: 'Deniz bugün sınıf nöbetçisiydi. Teneffüste pencereyi açtı, tahtayı sildi. Sonra pencereyi açık unuttu. Yağmur başladı. Yağmur içeri girdi, masalar ıslandı. Deniz üzüldü. Hemen kuru bir bez aldı.' } }
const KAYA: Metin = { metin: { title: 'Nuran Teyze’nin Kuşu', text: 'Nuran Teyze yolculuğa çıktı. Kuşunu komşusu Kaya’ya bıraktı. Kaya her gün kuşa yem ve su verdi. Arkadaşları onu oyuna çağırdı. Kaya, “Önce kuşa bakmalıyım.” dedi. Nuran Teyze dönünce çok sevindi.' } }

export const TESTLER: Satir[][] = [
  [
    ['anlama', 'Barış hangi hayvana yem verdi?', [{ label: 'Balık', img: 'fish' }, { label: 'Kedi', img: 'cat' }, { label: 'Kuş', img: 'bird' }], 'Metinde Barış’ın balığına yem verdiği yazıyor.', SABAH],
    ['anlama', 'Bu metin neyi anlatıyor?', ['Barış’ın görevlerini', 'Barış’ın oyunlarını', 'Barış’ın okulunu'], 'Barış yatağını topluyor, balığını besliyor, tabağını kaldırıyor. Bunlar onun görevleridir.', SABAH],
    ['mi', 'Ödevin bitti … ?\nBoşluğa hangisi gelmelidir?', ['mi', 'mı', 'mu'], '“Bitti” sözcüğünün son sesli harfi i’dir. Bu yüzden “mi” yazarız.'],
    ['haklar', 'Ece hastalandı. Doktor onu muayene etti.\nEce hangi hakkını kullandı?', ['Sağlık hakkı', 'Oyun hakkı', 'Eğitim hakkı'], 'Hastalanınca tedavi olmak her çocuğun sağlık hakkıdır.'],
    ['nokta', 'Çöpleri kim topladı ( )\nAyraç içine hangi işaret gelmelidir?', ['Soru işareti (?)', 'Nokta (.)', 'Virgül (,)'], '“Kim” sözcüğüyle soru soruyoruz. Cümlenin sonuna soru işareti koyarız.'],
    ['sorum', 'Hangisi okuldaki sorumluluğumuzdur?', ['Sınıfı temiz tutmak', 'Yatağımızı toplamak', 'Sofrayı kurmak'], 'Sınıfımız okuldadır. Yatak toplamak ve sofra kurmak evdeki görevlerdir.'],
    ['ozel', 'Köpeğimin adı __karabaş__.\nAltı çizili sözcük nasıl yazılmalıdır?', ['Karabaş', 'karaBaş', 'KaraBaş'], 'Hayvanlara verdiğimiz adların yalnız ilk harfi büyük yazılır.'],
    ['oneri', 'Arkadaşının silgisini kullanmak istiyorsun.\nOna ne dersin?', ['Silgini alabilir miyim?', 'Silgini hemen ver!', 'Silgini aldım bile.'], 'Birinin eşyasını kullanmadan önce nazikçe izin isteriz.'],
    ['cumle', 'Her / sabah / çiçekleri / kaşık / sularım\nCümle kurarken hangi sözcük fazla kalır?', ['kaşık', 'sabah', 'çiçekleri'], '“Her sabah çiçekleri sularım.” cümlesini kurarız. “Kaşık” bu cümleye uymaz.'],
    ['oneri', 'Kaan’a kalemini verdin. Kaan, “Teşekkür ederim.” dedi.\nSen ona nasıl karşılık verirsin?', ['Rica ederim.', 'Özür dilerim.', 'Geçmiş olsun.'], 'Teşekkür edene “Rica ederim.” deriz. “Geçmiş olsun” hasta olana söylenir.'],
  ],
  [
    ['anlama', 'Mina ile Yusuf kitapları neye göre dizdi?', ['Adlarına göre', 'Renklerine göre', 'Boylarına göre'], 'Metinde kitapların adlarına göre dizildiği yazıyor. Böylece aranan kitap kolay bulunur.', KITAPLIK],
    ['anlama', 'Çocuklar çalışmadan önce sorun neydi?', ['Kitaplar dağınıktı.', 'Sınıfta kitap yoktu.', 'Kitaplar ıslaktı.'], 'Kitaplık dağınık olduğu için kimse aradığı kitabı bulamıyordu.', KITAPLIK],
    ['sorum', 'Hangi çocuk sorumluluğunu yerine getirmiştir?', ['Kedisine su veren Alp', 'Ödevini yapmayan Ela', 'Çöpünü yere atan Can'], 'Evdeki hayvanın bakımı bizim sorumluluğumuzdur. Alp görevini yapmıştır.'],
    ['nokta', 'Parka eldiven ( ) torba ve süpürge götürdük.\nAyraç içine hangi işaret gelmelidir?', ['Virgül (,)', 'Nokta (.)', 'Soru işareti (?)'], 'Eşyaları arka arkaya sayıyoruz. Aralarına virgül koyarız.'],
    ['oneri', 'Arkadaşın musluğu açık bıraktı.\nOna nazikçe ne önerirsin?', ['Gel, musluğu kapatalım.', 'Sen hep unutuyorsun!', 'Boş ver, su aksın.'], 'Kızmadan, doğru olanı öneririz. Böylece hem su boşa akmaz hem arkadaşımız üzülmez.'],
    ['mi', 'Hangi soru doğru yazılmıştır?', ['Parkı gördün mü?', 'Parkı gördün mu?', 'Parkı gördünmü?'], '“Gördün” sözcüğünden sonra “mü” gelir ve ayrı yazılır.'],
    ['ozel', 'Teyzem trabzon şehrinde yaşıyor.\nHangi sözcük büyük harfle başlamalıdır?', ['trabzon', 'şehrinde', 'yaşıyor'], 'Trabzon bir şehrin adıdır. Şehir adları büyük harfle başlar.'],
    ['haklar', 'Doruk okula gidiyor. Orada okuma yazma öğreniyor.\nDoruk hangi hakkını kullanıyor?', ['Eğitim hakkı', 'Oyun hakkı', 'Beslenme hakkı'], 'Okula gitmek ve öğrenmek her çocuğun eğitim hakkıdır.'],
    ['cumle', 'temizledik / Biz / sınıfı / bugün\nBu sözcüklerle kurulan kurallı cümle hangisidir?', ['Biz bugün sınıfı temizledik.', 'Temizledik sınıfı biz bugün.', 'Sınıfı temizledik bugün biz.'], 'Önce kimin yaptığını söyleriz. Yapılan işi cümlenin sonuna yazarız.'],
    ['anlama', 'Bir metnin başlığı “Damlayan Musluk”tur.\nBu metin ne anlatıyor olabilir?', ['Suyu boşa harcamayı', 'Kışın kayak yapmayı', 'Uçakla yolculuğu'], 'Musluk damlarsa su boşa gider. Başlık bize konuyu sezdirir.'],
  ],
  [
    ['anlama', 'Masalar neden ıslandı?', ['Pencere açık kaldığı için', 'Deniz tahtayı sildiği için', 'Deniz masaları yıkadığı için'], 'Deniz pencereyi açık unuttu. Yağmur içeri girince masalar ıslandı.', NOBET],
    ['anlama', 'Deniz bundan sonra ne yapacak olabilir?', ['Masaları kurulayacak.', 'Tahtaya yazı yazacak.', 'Bahçede oynayacak.'], 'Deniz üzülüyor ve kuru bir bez alıyor. Demek ki ıslak masaları kurulayacak.', NOBET],
    ['mi', 'Hangi sözcükten sonra “mı” gelir?', ['Kapattın', 'Getirdin', 'Okudun'], '“Kapattın mı” deriz. Öbürleri “getirdin mi” ve “okudun mu” olur.'],
    ['sorum', 'Tabloda Elif’in görevleri var.\nElif hangi görevini daha yapmadı?', ['Çiçeği sulama', 'Odayı toplama', 'Çantayı hazırlama'], 'Tabloda “Çiçeği sulama” yanında “Hayır” yazıyor. Elif onu daha yapmamış.', { kind: 'tablo', satirlar: [['Görev', 'Yapıldı mı?'], ['Odayı toplama', 'Evet'], ['Çiçeği sulama', 'Hayır'], ['Çantayı hazırlama', 'Evet']] }],
    ['haklar', 'Sınıfça geziye gidilecek. Öğretmen Ali’ye “Sence nereye gidelim?” diye sordu.\nAli hangi hakkını kullanacak?', ['Düşüncesini söyleme', 'Sağlıklı beslenme', 'Tedavi olma'], 'Ali kendi fikrini söyleyecek. Düşüncemizi söylemek bir haktır.'],
    ['ozel', 'Hangi cümle doğru yazılmıştır?', ['Dün Defne ile konuştum.', 'Dün defne ile konuştum.', 'dün Defne ile konuştum.'], 'Cümlenin ilk harfi ve kişi adları büyük yazılır: Dün, Defne.'],
    ['oneri', 'Arkadaşın topla hep kendisi oynamak istiyor.\nOna nazikçe ne önerirsin?', ['Sırayla oynayalım mı?', 'Topu bana ver, çabuk!', 'Seninle hiç konuşmam!'], 'Bağırmadan ve küsmeden öneride bulunuruz. Sırayla oynamak herkesi mutlu eder.'],
    ['nokta', 'Hangi cümlede soru işareti yanlış kullanılmıştır?', ['Odamı topladım?', 'Çantan nerede?', 'Çiçeği suladın mı?'], '“Odamı topladım” soru sormaz, bir şey bildirir. Sonuna nokta konur.'],
    ['cumle', 'Ömer / bulut / dişlerini / fırçaladı\nFazla sözcük çıkınca hangi cümle kurulur?', ['Ömer dişlerini fırçaladı.', 'Ömer bulut fırçaladı.', 'Bulut dişlerini fırçaladı.'], 'Fazla sözcük “bulut”tur. Kalan sözcükler anlamlı bir cümle olur.'],
    ['haklar', 'Hangisi oyun hakkına örnektir?', ['Parkta ip atlamak', 'Aşı olmak', 'Öğle yemeği yemek'], 'İp atlamak bir oyundur. Aşı sağlıkla, yemek beslenmeyle ilgilidir.'],
  ],
  [
    ['anlama', 'Kaya neden hemen oyuna gitmedi?', ['Kuşa bakacağı için', 'Yolculuğa çıkacağı için', 'Arkadaşlarına küstüğü için'], 'Kaya, önce kuşa bakması gerektiğini söylüyor. Görevini oyundan önce yapıyor.', KAYA],
    ['anlama', 'Kaya için hangisi söylenebilir?', ['Sorumluluk sahibidir.', 'Görevini unutmuştur.', 'Oyunu hiç sevmez.'], 'Kaya kuşa her gün baktı. Görevini yapan kişi sorumluluk sahibidir.', KAYA],
    ['nokta', 'Dikkat et ( ) Yer ıslak ( )\nAyraçlara sırayla hangi işaretler gelir?', ['! ve .', '? ve .', '. ve ?'], '“Dikkat et” bir uyarıdır, ünlem gelir. “Yer ıslak” bir şey bildirir, nokta gelir.'],
    ['haklar', 'Selim evde top zıplatıyor. Hasta komşusu uyuyamıyor.\nSelim ne yapmalıdır?', ['Sessiz bir oyun seçmeli', 'Topu daha hızlı atmalı', 'Bir daha oyun oynamamalı'], 'Oyun oynamak Selim’in hakkıdır. Ama komşusunun dinlenme hakkını da düşünmelidir.'],
    ['mi', 'Sütünü içtin … ? Topunu buldun … ?\nBoşluklara sırayla hangileri gelir?', ['mi ve mu', 'mu ve mi', 'mı ve mü'], 'Son sesli harflere bakarız: içtin mi, buldun mu.'],
    ['ozel', 'Dün Pamuk bütün gün miyavladı.\n“Pamuk” neden büyük harfle başlamıştır?', ['Bir kedinin adıdır.', 'Beyaz ve yumuşaktır.', 'Cümlenin ilk sözcüğüdür.'], 'Miyavlayan bir kedidir ve adı Pamuk’tur. Hayvan adları büyük harfle başlar.'],
    ['sorum', 'Duru kütüphaneden bir kitap aldı ve okudu.\nŞimdi hangi sorumluluğu vardır?', ['Kitabı geri vermek', 'Kitaba resim çizmek', 'Kitabı evde saklamak'], 'Kütüphanenin kitapları herkesindir. Okuyunca temiz olarak geri veririz.'],
    ['oneri', 'Onur çöpünü yere attı.\nHangi söz hem nazik hem doğrudur?', ['Çöpü kutuya atalım mı?', 'Çöpü dolabın altına itelim mi?', 'Çöpünü hemen topla, tembel!'], 'Çöpü saklamak doğru değildir. “Tembel” demek de Onur’u kırar. Çöpü kutuya atmayı nazikçe öneririz.'],
    ['ozel', 'Yarın Murat ile Bahçeyi sulayacağız.\nHangi sözcük yanlışlıkla büyük harfle yazılmıştır?', ['Bahçeyi', 'Murat', 'Yarın'], '“Yarın” cümlenin başındadır, Murat kişi adıdır. “Bahçeyi” ise küçük harfle başlar.'],
    ['cumle', 'Suyu boşa akıtmam çünkü su çok … .\nBoşluğa hangisi gelmelidir?', ['değerlidir', 'renklidir', 'gereksizdir'], 'Bütün canlıların suya ihtiyacı vardır. Değerli olan şeyi boşa harcamayız.'],
  ],
]
