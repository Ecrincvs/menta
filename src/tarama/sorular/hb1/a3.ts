/** 1. sınıf Hayat Bilgisi · 3. Ünite: Ailem ve Toplum. Özgün sorular; konu ve düzey: docs/meb/hayat-bilgisi-1-3.txt */
import type { Metin, Satir, TaramaKonusu } from '../../kit'

export const KONULAR: Record<string, TaramaKonusu> = {
  aile: { ad: 'Ailemi tanıyorum', meb: ['HB.1.3.1'], etk: 'bizim-ev' },
  tur: { ad: 'Çekirdek aile ve geniş aile', meb: ['HB.1.3.1'], etk: 'aile-turu' },
  deger: { ad: 'Aileyi güçlü kılan değerler', meb: ['HB.1.3.1'], etk: 'degerler' },
  soz: { ad: 'Nezaket sözcükleri', meb: ['HB.1.3.2'], etk: 'sihirli-sozcukler' },
  gorgu: { ad: 'Evde ve sofrada görgü', meb: ['HB.1.3.2'], etk: 'gorgu' },
  gorev: { ad: 'Ailedeki görevler', meb: ['HB.1.3.3'], etk: 'gorev' },
  takim: { ad: 'İş bölümü ve yararları', meb: ['HB.1.3.3'], etk: 'takim' },
}

const AKSAM: Metin = { metin: { title: 'Evde Akşam', text: 'Toprak; annesi, babası, ablası ve dedesiyle yaşıyor. Akşam olunca hepsi salonda toplandı. Dedesi bir masal anlattı. Ablası ıhlamur getirdi. Toprak dedesine sarıldı. “Evimizde kendimi güvende hissediyorum.” dedi.' } }

export const TESTLER: Satir[][] = [
  [
    ['aile', 'Toplumun en küçük birliği hangisidir?', ['Aile', 'Okul', 'Mahalle'], 'Toplum ailelerden oluşur. En küçük birlik ailedir.'],
    ['aile', 'Hangisi Zeynep’in aile bireyidir?', ['Kardeşi', 'Öğretmeni', 'Sıra arkadaşı'], 'Kardeşi Zeynep’in ailesindendir. Öğretmeni ve sıra arkadaşı okuldandır.'],
    ['tur', 'Hangi evde geniş aile yaşar?', ['Anne, baba, çocuk ve dede', 'Anne, baba ve bir çocuk', 'Anne, baba ve üç çocuk'], 'Geniş ailede dede gibi başka büyükler de yaşar. Çocuk sayısı aileyi geniş aile yapmaz.'],
    ['deger', 'Kerem’in kardeşi hastalandı. Kerem ona su götürdü, saçını okşadı.\nKerem kardeşine ne gösterdi?', ['Şefkat', 'Kızgınlık', 'Kıskançlık'], 'Sevdiğimiz birine özenle ve sevgiyle bakmak şefkattir.'],
    ['deger', 'Hangisi aile içindeki sevgiyi artırır?', ['Birlikte oyun oynamak', 'Birbirine küsmek', 'Yüksek sesle tartışmak'], 'Birlikte güzel zaman geçirmek aile bireylerini birbirine yaklaştırır.'],
    ['soz', 'Defne sabah uyandı. Mutfakta dedesini gördü.\nDefne dedesine ne demelidir?', ['Günaydın', 'İyi geceler', 'Afiyet olsun'], 'Sabah karşılaştığımız kişiye “Günaydın” deriz.'],
    ['soz', 'Can, teyzesinden su isteyecek.\nHangi cümle naziktir?', ['Su verir misin, lütfen?', 'Bana hemen su ver!', 'Su istiyorum, çabuk ol!'], 'Bir şey isterken “lütfen” deriz. Emir vermeyiz.'],
    ['gorgu', 'Ada, ablasının odasına girecek. Kapı kapalı.\nAda önce ne yapmalıdır?', ['Kapıyı çalmalı', 'Kapıyı hızla açmalı', 'Kapıdan gizlice bakmalı'], 'Kapalı kapıyı çalar, izin gelince gireriz. Bu, ablamıza saygıdır.'],
    ['gorev', '1. sınıfa giden bir çocuk hangi işi tek başına yapabilir?', ['Oyuncaklarını toplamak', 'Ocakta yemek pişirmek', 'Sıcak ütüyle ütü yapmak'], 'Oyuncak toplamak çocuklar için güvenlidir. Ocak ve ütü sıcaktır, onları büyükler kullanır.'],
    ['takim', 'Duru’nun ailesi sofrayı hep birlikte topluyor.\nBirlikte çalışınca ne olur?', ['Herkes daha az yorulur', 'Herkes daha çok yorulur', 'İş yarım kalır'], 'İş paylaşılınca herkese küçük bir görev düşer. Böylece kimse çok yorulmaz.'],
  ],
  [
    ['aile', 'Hangisi bir aile bireyi değildir?', ['Komşu', 'Hala', 'Dayı'], 'Hala ve dayı akrabamızdır. Komşu ise yakınımızda oturan kişidir.'],
    ['tur', 'Tabloya göre hangi çocuğun ailesi geniş ailedir?', ['Efe', 'Ada', 'Nil'], 'Efe’nin evinde babaannesi de yaşıyor. Bu yüzden ailesi geniş ailedir.', { kind: 'tablo', satirlar: [['Çocuk', 'Birlikte yaşadığı kişiler'], ['Ada', 'Anne, baba, kardeş'], ['Efe', 'Anne, baba, babaanne'], ['Nil', 'Anne, baba']] }],
    ['tur', 'Hangi evde çekirdek aile yaşar?', ['Anne, baba ve iki çocuk', 'Anne, baba, çocuk ve nine', 'Anne, baba, çocuk ve hala'], 'Anne, baba ve çocuklardan oluşan aileye çekirdek aile denir. Nine ya da hala da varsa aile geniş ailedir.'],
    ['deger', 'Tabakta tek kurabiye kaldı. Ali onu çok istiyordu ama kardeşine verdi.\nAli nasıl davrandı?', ['Fedakâr', 'Bencil', 'Sabırsız'], 'Sevdiğimiz biri için kendi istediğimizden vazgeçmek fedakârlıktır.'],
    ['soz', 'Halası Bora’ya bir kitap armağan etti.\nBora halasına ne demelidir?', ['Teşekkür ederim', 'Geçmiş olsun', 'Afiyet olsun'], 'Armağan alınca teşekkür ederiz.'],
    ['soz', 'Çorbayı Lina’nın babası pişirdi. Lina çorbasını bitirdi.\nLina babasına ne demelidir?', ['Eline sağlık', 'Afiyet olsun', 'Geçmiş olsun'], 'Yemeği yapana “Eline sağlık” deriz. “Afiyet olsun” ise yemek yiyene söylenir.'],
    ['gorgu', 'Yemek yerken Arda’nın ağzına sos bulaştı.\nArda ağzını neyle silmelidir?', ['Peçeteyle', 'Koluyla', 'Masa örtüsüyle'], 'Sofrada ağzımızı peçeteyle sileriz. Böylece giysimiz ve örtü temiz kalır.'],
    ['gorgu', 'Eve misafir geldi. Ege odasında resim yapıyor.\nEge ne yapmalıdır?', ['Misafire hoş geldin demeli', 'Odasının kapısını kilitlemeli', 'Misafiri görmezden gelmeli'], 'Eve gelen misafiri güler yüzle karşılar, “Hoş geldiniz” deriz.'],
    ['gorev', 'Elif’in evdeki görevi saksıdaki çiçeğe bakmak.\nElif çiçeğe hangisini vermelidir?', [{ label: 'Su', img: 'droplet' }, { label: 'Süt', img: 'milk' }, { label: 'Şeker', img: 'candy' }], 'Çiçekler suyla canlı kalır. Süt ve şeker çiçeğe verilmez.', { kind: 'image', img: 'plantpot' }],
    ['takim', 'Hangi evde iş bölümü vardır?', ['Herkesin bir iş yaptığı evde', 'İşi bir kişinin yaptığı evde', 'Kimsenin iş yapmadığı evde'], 'İş bölümü, işlerin evdeki kişiler arasında paylaşılmasıdır.'],
  ],
  [
    ['aile', 'Metne göre Toprak evinde nasıl hissediyor?', ['Güvende', 'Yalnız', 'Endişeli'], 'Toprak, evinde kendini güvende hissettiğini söylüyor. Aile bize güven verir.', AKSAM],
    ['tur', 'Toprak’ın ailesi geniş ailedir.\nBunu metindeki hangi bilgiden anlarız?', ['Dedesi de onlarla yaşıyor', 'Ablası da onlarla yaşıyor', 'Akşam salonda toplanıyorlar'], 'Anne, baba ve çocuklara ek olarak dede de aynı evde yaşıyor. Bu yüzden geniş ailedir.', AKSAM],
    ['deger', 'Annesi yorgundu, dinleniyordu. Umut televizyonun sesini kıstı.\nUmut nasıl davrandı?', ['Anlayışlı', 'İnatçı', 'Dikkatsiz'], 'Umut annesinin yorgun olduğunu düşündü. Başkasını düşünmek anlayışlı olmaktır.'],
    ['deger', 'Hangi aile birlik ve beraberlik içindedir?', ['Taşınırken yardımlaşan aile', 'Birbiriyle hiç konuşmayan aile', 'Sürekli birbirine kızan aile'], 'Zor işlerde birbirine yardım eden aile, birlik ve beraberlik içindedir.'],
    ['soz', 'Tablodaki sözlerden biri yanlış yere yazılmış.\nYanlış yazılan söz hangisidir?', ['İyi geceler', 'Afiyet olsun', 'Geçmiş olsun'], 'Sabah uyanınca “Günaydın” deriz. “İyi geceler” yatarken söylenir.', { kind: 'tablo', satirlar: [['Ne zaman?', 'Ne deriz?'], ['Biri yemek yerken', 'Afiyet olsun'], ['Sabah uyanınca', 'İyi geceler'], ['Biri hastalanınca', 'Geçmiş olsun']] }],
    ['soz', 'Deniz, ninesinin bardağını yanlışlıkla devirdi.\nDeniz ninesine ne demelidir?', ['Özür dilerim', 'Rica ederim', 'Teşekkür ederim'], 'Yanlışlıkla da olsa birine zarar verince özür dileriz.'],
    ['gorgu', 'Mina yemeğini erken bitirdi. Ailesi hâlâ yemek yiyor.\nMina ne yapmalıdır?', ['Sofrada onları beklemeli', 'Hemen oyuna gitmeli', 'Çatalıyla ses çıkarmalı'], 'Sofraya birlikte oturur, birlikte kalkarız. Mina ailesini beklemelidir.'],
    ['gorev', 'Kaan kedisini doyuracak.\n1. Mama kabını yıkar.\n2. …\n3. Kedi mamasını yer.\n2. sırada ne olmalıdır?', ['Kaba mama koyar', 'Kediyi uyutur', 'Kabı dolaba kaldırır'], 'Kedinin yiyebilmesi için önce temiz kaba mama konmalıdır.'],
    ['gorev', 'Evdeki işlerden kimler sorumludur?', ['Evde yaşayan herkes', 'Yalnız büyükler', 'Yalnız çocuklar'], 'Ailede herkes yaşına uygun bir görev alır.'],
    ['takim', 'Mert oyuncaklarını toplama görevini unuttu. Oyuncaklar yerde kaldı.\nBu yüzden ne olabilir?', ['Birinin ayağı takılabilir', 'Oda daha düzenli görünür', 'Oda daha geniş olur'], 'Görevimizi yapmazsak ev dağılır, yerdeki eşyaya basan düşebilir.'],
  ],
  [
    ['aile', 'Aile ile ilgili hangi cümle yanlıştır?', ['Bütün aileler birbirinin aynısıdır', 'Her aile değerlidir', 'Aile bize güven verir'], 'Aileler birbirinden farklıdır. Kimi kalabalık, kimi küçüktür; hepsi değerlidir.'],
    ['tur', 'Bir evde anne, baba ve dört çocuk yaşıyor. Arda, “Bu geniş ailedir.” diyor.\nArda neden yanılıyor?', ['Evde başka akraba yaşamıyor', 'Evde çok çocuk yaşıyor', 'Evde anne ve baba yaşıyor'], 'Yalnız anne, baba ve çocuklar varsa aile çekirdek ailedir. Çocuk sayısı bunu değiştirmez.'],
    ['deger', 'Ela’nın babası hastalandı. Ela ona su verdi, ağabeyi de odayı topladı.\nBu ailede en çok hangisi görülür?', ['Yardımlaşma', 'Kıskançlık', 'Sabırsızlık'], 'İki kardeş, hasta olan babaları için iş yaptı. Bu yardımlaşmadır.'],
    ['deger', 'Ceren şiir yazmayı, kardeşi resim yapmayı seviyor.\nİkisinin de sevdiği işi yapacağı etkinlik hangisidir?', ['Resimli şiir kitabı hazırlamak', 'Resimsiz şiir kitabı yazmak', 'Yazısız bir resim yapmak'], 'Ceren şiirleri yazar, kardeşi resimleri yapar. Farklı yetenekler bir araya gelir.'],
    ['soz', 'Rüya ağabeyinden tuzu istedi. Ağabeyi tuzu uzattı. Rüya, “Teşekkür ederim.” dedi.\nAğabeyi şimdi ne demelidir?', ['Rica ederim', 'Özür dilerim', 'Geçmiş olsun'], 'Bize teşekkür edene “Rica ederim” deriz.'],
    ['soz', 'Dayısı bahçeyi süpürüyor. Poyraz onun yanına geldi.\nPoyraz çalışan dayısına ne demelidir?', ['Kolay gelsin', 'Afiyet olsun', 'Geçmiş olsun'], 'İş yapan birine “Kolay gelsin” deriz. “Geçmiş olsun” ise hasta olana söylenir.'],
    ['gorgu', 'Emir, ablasının kitabını izinle aldı. Kitabın bir sayfası yırtıldı.\nEmir ne yapmalıdır?', ['Ablasına söyleyip özür dilemeli', 'Kitabı sessizce rafa koymalı', 'Kitabı yatağın altına saklamalı'], 'Ödünç aldığımız eşyadan sorumluyuz. Zarar görürse doğruyu söyler, özür dileriz.'],
    ['gorgu', 'Ece kapıyı çaldı. İçeriden ağabeyi, “Biraz bekler misin?” dedi.\nEce ne yapmalıdır?', ['Kapının önünde beklemeli', 'Hemen içeri girmeli', 'Kapıya daha sert vurmalı'], 'Kapıyı çalmak yetmez, izin gelmesini de bekleriz.'],
    ['gorev', 'Dün günlerden salıydı.\nTabloya göre bugün sofrayı kim kuracak?', ['Babası', 'İpek', 'Ağabeyi'], 'Dün salıysa bugün çarşambadır. Çarşamba günü görev İpek’in babasındadır.', { kind: 'tablo', satirlar: [['Gün', 'Sofrayı kuran'], ['Salı', 'İpek'], ['Çarşamba', 'Babası'], ['Perşembe', 'Ağabeyi']] }],
    ['takim', 'Aile temizliği paylaştı. İş erken bitti, hep birlikte parka gittiler.\nParka zaman kalmasını ne sağladı?', ['İş bölümü yapmaları', 'İşi yarım bırakmaları', 'İşi bir kişiye vermeleri'], 'İşler paylaşılınca çabuk biter. Böylece birlikte geçirecek zaman kalır.'],
  ],
]
