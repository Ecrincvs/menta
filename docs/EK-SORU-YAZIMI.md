# 15 soruluk tur: ek soru yazım kuralları (3. ve 4. sınıf)

Amaç: her etkinlik 15 soru sorsun, sorular o etkinliğin KONUSUNDA kalsın ve birbirine benzemesin. Kaynak MEB programı ve ders kitabı.

## Dosya
Ada başına bir dosya: `src/content/ek15/<ders><sınıf><ada>.ts` (ör. `tr3t1.ts`, `my4t5.ts`, `fen3u2.ts`, `hb3a6.ts`, `sb4a7.ts`). Tek dışa aktarım, dosya adının büyüğü: `export const TR3T1: Record<string, Gen[]> = { 'tr3-t1-…': [...sec(`…`), ...dy(`…`)], … }` (`import type { Gen } from '../generators/helpers'`). Biçimler `src/content/ek15/kit.ts` (başındaki açıklamayı ve işlevleri oku), örnek dosya `src/content/ek15/hb2b.ts`. Yalnız kendi dosyalarını yaz; başka hiçbir dosyaya dokunma.

## İş listesi
`node scripts/ek15-denetle.mjs is <önek>` (ör. `is tr3-t1-`) her etkinliğin adını, MEB kodunu, bugünkü sorularını ve “YAZILACAK: en az N” sayısını verir. “YAZMA” denenlere yazma. Var olan soruyu yineleme.

## Kaynak ve sınır
- Yalnız o sınıfın, o ünitenin konusu. Önce kaynağı oku: `docs/meb-kitaplar/analiz/<ders>-<sınıf>.md`, `docs/meb-kitaplar/metin/<sınıf>-<ders>-*.txt` (ilgili ünite; dosyalar büyük, Grep ile ara, parça parça oku) ve `docs/meb/<ders>*.txt`. Kitapta ya da programda geçmeyen terim, bilgi ve üst sınıf konusu yok.
- Kitaplar “her hakkı saklıdır”: konu, terim, sözcük, düzey ve soru TÜRÜ alınır; cümle, soru, metin, kişi–olay kurgusu, tablo verisi ALINMAZ. Denetleyici 7 sözcük ortaklığı bulursa cümleyi yeniden kur.

## Çeşitlilik (proje sahibinin açık isteği: “hepsini aynı soruda yapma”)
- Bir etkinliğin ek sorularında en az 4 farklı soru kökü ya da türü olsun; aynı kalıp en çok 4 kez. Kök: durum/örnek, neden–sonuç, hangisi yanlış, boşluk doldurma, sıralama, doğru/yanlış, hata bulma, iki bilgiyi birleştirme, günlük yaşam problemi, kısa metin.
- Sepet ya da eşleştirme etkinliğinde ekler sepet sorusunun aynısını (“X hangi gruba girer?”) SORMAZ; aynı konuyu başka biçimde sorar.
- Aynı bilgi aynı adada iki etkinlikte sorulmaz.

## Kalite
- Tek doğru şık, 4 şık (doğal olarak azsa 3). Yanlışlar aynı türden, benzer uzunlukta ve çocuğun gerçekten düştüğü hatalardan. Doğru şık uzunluğundan belli olmaz. “Hepsi/Hiçbiri” yok.
- Hesapları iki kez yap; bilgiler kesin ve güncel doğru olsun. Emin olmadığını yazma.
- Açıklama 1–2 kısa cümle, nedenini öğretir.
- Soru en çok 160, şık en çok 62, sıralama parçası en çok 34, açıklama en çok 200 karakter. Metin en çok 110 sözcük.
- `|` `;` ve sıralamada `>` ayraçtır, metinde kullanma. “ ” ve ’ kullan; düz tırnak ve uzun çizgi yok.
- Simge (`img`) isteğe bağlı: yalnız `public/assets/objects/*.png` adları, cevabı ele vermez, emin değilsen boş bırak.
- Aynı metne 3–5 soru bağlanabilir; okuma etkinliğinde metinler birbirinden farklı konularda olsun.
- Uygulamada görünmeyen şeye gönderme yok (“görselde”, “tabloda”); tablo gerekiyorsa bilgiyi cümleyle ver.
- Doğal Türkçe, çeşitli çocuk adları. Marka, korku, şiddet, ayrımcılık, aile varsayımı, kalıplaşmış kız/erkek rolü yok. Atatürk, tarih, bayrak konularında yalnız kitapta geçen kesin bilgiler; söz uydurma.

## Denetim
`node scripts/ek15-denetle.mjs <dosya adı>` (ör. `tr3t1`) “temiz” diyene kadar düzelt. Sonra bütün soruları bir kez de öğretmen gözüyle oku: cevap doğru mu, ikinci bir doğru şık var mı? vitest, tsc, vite, tarayıcı, npm ve git ÇALIŞTIRMA (belleğin az olduğu bilgisayar).

## İkinci göz denetimi (yazandan başka biri yapar)
1. **Kör çözüm.** `node scripts/ek15-denetle.mjs <dosya> kor <kâğıt.txt>` kâğıdını OKU, kaynak `.ts` dosyasını henüz AÇMA. Her soruyu kendin çöz, cevabını `numara harf` olarak yaz (sıralamada doğru sıranın numaraları: `3142`). Çözerken şunları ayrıca not et: iki doğru şıklı, belirsiz, bilgisi yanlış ya da tartışmalı, metne bakmadan anlaşılmayan, sınıfın üstünde, dili bozuk, çocuğa uygunsuz sorular.
2. **Karşılaştır.** `node scripts/ek15-denetle.mjs <dosya> karsilastir <cevap.txt>`. Her farkta kimin haklı olduğuna bak: dosya yanlışsa düzelt; soru iki türlü anlaşılıyorsa yeniden yaz. Kendi dikkatsizliğinse geç.
3. **MEB sınırı** (proje sahibi: “MEB müfredatından çıkma”). Bilgi, atasözü/deyim ya da terim ne o sınıfın kitap metninde (`docs/meb-kitaplar/metin`) ne programda (`docs/meb`) varsa, kitapta geçen bir konuyla değiştir. Günlük yaşam durumları ve kişi adları serbesttir.
4. **Şık uzunluğu.** Doğru şık çok sık en uzun şık olmasın: dosyada en çok %35. Doğruyu kısalt ya da yanlışlardan birini doğal biçimde uzat; yanlışı saçmalaştırma, anlamı bozma.
5. `node scripts/ek15-denetle.mjs <dosya>` yine “temiz” olmalı; oran için `kor` komutunu yeniden çalıştır. Soru SİLME, yerine yenisini yaz.
