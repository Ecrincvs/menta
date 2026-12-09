# 4. Sınıf Matematik Çalışma Kitabı — kısa analiz
Kaynak: `docs/meb-kitaplar/metin/4-matematik-calisma-kitabi.txt` (MEB ÖDSGM çalışma kitabı, 6 ünite; konu başlığı yok, yalnızca test/etkinlik soruları — konular anahtar sözcük taramasıyla çıkarıldı). Uygulama: `src/content/generators/matYolu4.ts` (7 ada, ön ek `my4`).
- **1. Ünite (s. 9–60) · Doğal sayılar:** 4–6 basamaklı sayıları okuma-yazma, basamak/bölük, basamak ve sayı değeri, karşılaştırma-sıralama, en yakın onluğa/yüzlüğe yuvarlama, sayı örüntüleri (yüzer, biner). → Ada 1
- **2. Ünite (s. 63–116) · Toplama ve çıkarma:** en çok 4 basamaklı sayılarla eldeli toplama, onluk bozarak çıkarma, zihinden işlem, tahmin (yuvarlayarak), verilmeyen öge, problemler. → Ada 2
- **3. Ünite (s. 119–170) · Çarpma ve bölme:** çarpma, 10/100/1000 ile kısa yol, kalanlı-kalansız bölme, tahmin, eşitlik, problemler. → Ada 3
- **4. Ünite (s. 173–243) · Kesirler, zaman, veri:** birim/basit/bileşik/tam sayılı kesir, denk kesir, karşılaştırma, eşit paydalı toplama-çıkarma, bir çokluğun kesri; saat-dakika-saniye, yıl-ay-hafta-gün; çetele, tablo, sütun grafiği. → Ada 4 (kesirler), Ada 5 (zaman ve veri)
- **5. Ünite (s. 247–298) · Geometri ve uzunluk:** dar/dik/geniş açı, üçgen çeşitleri (eşkenar, ikizkenar, çeşitkenar), kare-dikdörtgen, simetri, küp ve açınımı, mm-cm-m-km. → Ada 6
- **6. Ünite (s. 301–351) · Çevre, alan, tartma, sıvı:** kare/dikdörtgen çevresi, birim karelerle alan, g-kg-ton, mL-L. → Ada 7
## Sayı sınırları (üreticilerde uygulanan)
- Doğal sayılar ≤ 999.999 (seviye 1: 4, seviye 2: 5, seviye 3: 6 basamak); yuvarlama yalnız 4 basamaklı sayılarda (onluk, yüzlük, binlik).
- Toplama-çıkarma: en çok 4 basamaklı, toplam ≤ 9.999, fark ≥ 0. Çarpma: 2–3 basamaklı × 1 basamaklı, en çok 2 × 2 basamaklı. Kısa yol: ×/÷ 10, 100, 1000.
- Bölme: bölünen ≤ 999, bölen 2–9, kalan < bölen. Kesir: payda ≤ 12; toplama-çıkarma yalnız eşit paydalı; ondalık gösterim yok.
## Kapsam dışı / doğrulanacak
- Olasılık (MAT.4.4.1) kitapta yok, yazılmadı. Kodlama (MAT.4.3.10), açı ölçme (derece ile), bileşik ↔ tam sayılı dönüşümü, para ve sıcaklık bağlamlı sorular yazılmadı.
- Kitap eski programa göre; zaman ölçme ve sıvı ölçme etkinliklerinin (3 etkinlik) yeni programda açık kodu bulunamadı: `meb: 'TODO-dogrula'`.
- Sütun grafiği için hazır görsel türü olmadığından veriler soru metninde verildi. Kitap soruları ayrıntılı okunmadı (küçültülmüş kapsam); sorular özgündür.
