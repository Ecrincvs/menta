# Konu tarama testi yazım kuralları

Amaç: ünite bitince çocuğun neyi bilip neyi bilmediğini ölçen, **sıfırdan yazılmış**, MEB Türkiye Yüzyılı Maarif Modeli programına ve ders kitabının konu, düzey ve soru tarzına tam uyan testler.

## Dosya
Ünite başına bir dosya: `src/tarama/sorular/<yol>/<ada>.ts`. Örnek alınacak dosya: `src/tarama/sorular/mat3/t1.ts`; türler `src/tarama/kit.ts` ve `src/games/quiz/types.ts` (`Visual`). Yalnız `import type` kullan. Dışarı `KONULAR` ve `TESTLER` verir. Başka hiçbir dosyaya dokunma.
- `KONULAR`: ünitenin 5–8 ana konusu. `etk`: `docs/tarama/<yol>.json` içinde o ünitenin konuyu en iyi çalıştıran etkinliğinin `etk` değeri. `meb`: aynı etkinliklerin kodları; kod UYDURMA.
- `TESTLER`: 6 test. 1. sınıfta test başına 10, öbürlerinde 15 soru. Her test bütün konuları içerir, sorular konulara dengeli dağılır.
- Satır: `[konu, soru, [DOĞRU, yanlış, yanlış(, yanlış)], çözüm, görsel ya da { metin: { title, text } }]`. Doğru şık hep İLK yazılır, ekranda yeri kendiliğinden karışır. 1–2. sınıfta 3, 3–4. sınıfta 4 şık.
- Soruda `\n`: önceki satırlar bilgi, son satır asıl soru. `__sözcük__` altı çizili gösterir. Resimli şık: `{ label: 'elma', img: 'apple' }`.

## Düzey
- 1. ve 2. test temel, 3. test orta, 4. test düşündüren (birkaç bilgiyi birleştiren, günlük yaşamdan), 5. test orta, 6. test düşündüren. 5. ve 6. test ilk dördünü tekrar etmez: aynı sorunun sayısı, adı ya da sırası değişmiş hâli de tekrardır. “Çok kolay” soru yazma, ama ünitenin ve sınıfın sınırını AŞMA: üst sınıf konusu yok.
- Yalnız bu ünitede öğretilenler sorulur (`docs/tarama/<yol>.json`, `docs/meb/*.txt`, ilgili kitabın o ünitesi ve varsa `docs/meb-kitaplar/analiz/*.md`). Ünitenin bütün ana konularını tara.
- 1. sınıf: çok kısa, basit cümle; bol resim (resimli şık, `objects`, `clock`, `pictograph` …). Türkçe 5–8. temalarda çocuk okuyabiliyor kabul edilir.
- Türkçe: okuduğunu anlama soruları için özgün kısa metin yaz (sınırlar: 45/100/140/180 sözcük). Ses/dinleme gerektiren soru yazma; uygulama okumaz. Bir metne 2–3 soru bağlanabilir, metin her satıra yeniden (sabit değişkenle) verilir.
- Hayat Bilgisi, Fen, Sosyal: ezber yerine durum ve örnek üzerinden sor; bilgi kesin ve güncel doğru olmalı.
- Atatürk, Türk tarihi, bayrak ve millî bayramlarda yalnız kesin, kitapta da geçen bilgiler; saygılı dil. Atatürk’e söz uydurma, gerçek kişilere uydurma olay yazma.

## Telif
MEB kitapları “her hakkı saklıdır”. Kitaptan ve internetten cümle, soru, şık, hikâye, şiir, kişi–olay kurgusu, sayı takımı, tablo verisi ALMA, değiştirip de kullanma. Yalnız konu, terim, düzey ve soru TÜRÜ kaynak alınır. Denetleyici kitaplarla ortak 6 sözcüklük dizi bulursa cümleyi yeniden kur.

## Soru kalitesi
- Yalnız bir doğru şık; yanlış şıklar çocuğun gerçekten düştüğü hatalardan seçilir, aynı türden ve benzer uzunluktadır. Doğru şık uzunluğundan, ayrıntısından ya da dil bilgisinden belli olmaz.
- “Hepsi/Hiçbiri” yok. Olumsuz kök test başına en çok 4 (2–3 yeterli). Aynı soru kökünü ünitede çok yineleme; türleri çeşitlendir (durum, tablo, sıralama, boşluk, hata bulma, neden–sonuç).
- Çözüm: 1–2 kısa cümle, çocuğa neden doğru olduğunu öğretir; yalnız “doğru cevap budur” deme.
- Görsel yalnız işe yarıyorsa. Görsel cevabı ele vermez; metin ile görsel uyuşur. Nesne adları `public/assets/objects/*.png` dosya adlarıdır (İngilizce); hangi nesne olduğundan emin değilsen kullanma. Resmi olmayan şeyi “görselde” diye sorma.
- `position` görselinde `icinde` ve `arkasinda` kullanma (çizim yanıltıyor).
- Doğal, doğru Türkçe; “ ” ve ’ kullan, düz tırnak ve uzun çizgi (—) kullanma. Çocuk adları çeşitli olsun. Marka, reklam, korku, şiddet, ayrımcılık, aileye dair varsayım (herkesin annesi/babası var gibi) yok. Kız ve erkek rolleri kalıplaşmasın.

## Denetim
`node scripts/tarama-denetle.mjs <yol> <ada>` temiz çıkana dek düzelt. vitest, tsc, vite, tarayıcı, npm ve git ÇALIŞTIRMA (bilgisayarın belleği az; toplu denetim en sonda yapılır).

## Harf dönemi (`oy1`, 5 harf grubu; ünite `g1`–`g5`)
Çocuk daha okumayı öğreniyor, ses de yok. Yönergeyi gerekirse bir büyük okur; **çocuğun kendi okuyacağı her şey** (şık, hece, sözcük, cümle, metin, tırnak içindeki örnek) yalnız o gruba kadar öğrenilen harflerden oluşur (`docs/tarama/oy1.json` → `harfler`). Ağırlık grubun `yeniHarfler`inde olsun; hepsi sorulsun.
- Yönerge en çok 6–8 sözcük, hep aynı birkaç kalıp: “Resme bak. Adı hangi sesle başlar?”, “Hangisinin adında “a” sesi vardır?”, “Hangi hece resmin adında vardır?”, “Resmin adı hangisidir?”, “Eksik harf hangisidir?”, “Bu harfin büyüğü hangisidir?”, “Heceleri birleştir. Hangi sözcük olur?”, “Resme uyan cümle hangisidir?” Tırnak içine yalnız öğrenilmiş harf/hece/sözcük yazılır.
- Resimli şıkta resmin adı ekranda YAZMAZ (`{ label: 'Arı', img: 'bee' }`; ad yalnız çözümde görünür), bu yüzden “A sesiyle başlayan resim” sorusu sorulabilir. Resmin adı çocuk için tek ve kesin olmalı (kuş türü, “bardak/süt” gibi ikircikli resim kullanma). Resimlerin Türkçe adları için `src/content/words.ts` ve `src/content/okumaYazma.ts`.
- Sıra: ses → harf (küçük, büyük) → hece (önce kapalı “an”, sonra açık “na”) → sözcük; cümle ve soru işareti 2. gruptan, 2–3 cümlelik metin 2. grubun sonundan, ünlem yalnız 5. grupta. Hece büyük harfle yazılmaz. Anlamsız sözcük ve ünlem gibi duyulan tek hece (ah, oh, of, ay …; `src/content/letters.ts` → `UNLEM_HECE`) kullanılmaz; yanlış şıktaki heceler olağan hecelerdir.
- Yanlış şıklar karışan harflerden seçilir (öğrenilmiş olmak şartıyla): ı–i, o–ö, u–ü, m–n, b–d, s–ş, c–ç, g–ğ, p–b, k–g, f–v.
- `KONULAR`: 5–8 konu; `etk` harfi de taşır (`a-dinle`, `n-hece` …). Konu başlığı velinin anlayacağı dilde: “a, n seslerini tanıma”, “Heceleri birleştirme”.
