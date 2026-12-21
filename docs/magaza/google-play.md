# Google Play başvuru dosyası — MentaDers

Play Console'da sorulan her alan için hazır metin ve cevaplar. **Cevaplar uygulamanın o günkü gerçek durumunu
yansıtmalıdır**; uygulamaya reklam, ödeme ya da yeni veri toplama eklenirse ilgili satırlar güncellenir.

- Paket adı: `com.mentaders.app` · Sürüm: 1.0 (kod 1)
- Yükleme paketi: `android/app/build/outputs/bundle/release/app-release.aab` (`npm run android` + `gradlew bundleRelease`)
- İmza anahtarı: proje dışında, `C:\Users\<kullanıcı>\mentaders-imza\` (yedeklenmeli, depoya konmaz)
- Gizlilik politikası adresi: https://mentaders.com/gizlilik
- Web sitesi: https://mentaders.com
- Görseller: `docs/magaza/gorseller/`

## Mağaza girişi (Türkçe – tr-TR)

**Uygulama adı** (en çok 30 karakter)
```
MentaDers: Oyunla Öğren
```

**Kısa açıklama** (en çok 80 karakter)
```
1–4. sınıflar için oyunlarla Türkçe, Matematik, Fen ve Hayat Bilgisi.
```

**Tam açıklama** (en çok 4000 karakter)
```
MentaDers, ilkokul 1–4. sınıf öğrencilerinin derslerini oyun oynayarak pekiştirdiği bir öğrenme uygulamasıdır. Çocuğunuz tilki Fındık ile birlikte görevleri tamamlar, yıldız ve rozet kazanır, kendi hızında ilerler.

DERSLER
• Türkçe: ilk okuma yazma (harf ve hece çalışmaları), okuma anlama, kelime hazinesi, noktalama ve yazım
• Matematik: sayılar, dört işlem, problemler, geometri, ölçme ve veri
• Hayat Bilgisi (1–3. sınıf)
• Fen Bilimleri (3–4. sınıf)
• Sosyal Bilgiler (4. sınıf)

İçerik sınıf düzeyine göre hazırlanır; etkinlikler çocuğun başarısına göre kolaylaşır ya da zorlaşır.

NASIL ÖĞRETİR?
• Kısa, oyunlaştırılmış etkinlikler: seçmeli sorular, balon patlatma, eşleştirme, sıralama, sepetlere ayırma, hafıza kartları
• Sesli yönergeler: okumayı yeni öğrenen çocuklar soruları dinleyebilir
• Günlük ve haftalık görevler, öğrenme serisi, rozetler ve ödüller
• Kendi avatarını oluşturma

OYUNLAR VE YARIŞMA
• Bilgi yarışması ve mola oyunları (XOX, SOS, Dört Sıra, Satranç, Sayı Birleştir ve daha fazlası)
• Yarışmalardaki rakipler uygulamanın kaşif karakterleridir; çocuk yabancılarla eşleşmez
• Sınıfta Yarışma Modu: öğretmen aynı ağdaki öğrencilerle bilgi yarışması düzenleyebilir

VELİLER VE ÖĞRETMENLER İÇİN
• Ebeveyn paneli: çocuğun ilerlemesini ve zorlandığı konuları görün
• Öğretmen paneli: ödev verin, sonuçları izleyin
• Ebeveyn kontrolü: ayarlar ve hesap işlemleri yetişkin doğrulamasından geçer

GÜVENLİK
• Açık sohbet yok; çocuklar birbirine serbest metin yazamaz
• Yalnızca e-posta, takma ad, avatar ve sınıf bilgisi kullanılır
• Hesap ve tüm veriler uygulama içinden silinebilir

Gizlilik politikası: https://mentaders.com/gizlilik
```

## Uygulama içeriği formları

| Soru | Cevap |
|---|---|
| Gizlilik politikası | https://mentaders.com/gizlilik |
| Uygulama erişimi | Giriş gerekli → incelemeci için deneme hesabı (e-posta + şifre) verilir; hesap önceden açılıp e-postası onaylanmış olmalı |
| Reklamlar | **Şu an: Hayır, uygulama reklam içermiyor.** (Reklam eklenirse "Evet" yapılır; çocuk uygulamasında yalnızca Google'ın Aileler için onayladığı reklam ağları kullanılabilir.) |
| Hedef kitle ve içerik | Yaş grupları: 6–8 ve 9–12. Uygulama çocuklara yöneliktir → Aileler Politikası geçerli |
| Çocukların ilgisini çekebilir mi | Evet (birincil hedef kitle çocuklar) |
| İçerik derecelendirmesi anketi | Kategori: Eğitim. Şiddet, cinsellik, kumar, uyuşturucu, kaba dil: yok. Kullanıcılar arası serbest iletişim: yok. Konum paylaşımı: yok. Satın alma: yok |
| Haber uygulaması / COVID / finans / sağlık / devlet | Hayır |
| Veri güvenliği | aşağıdaki tablo |

### Veri güvenliği formu

- Uygulama kullanıcı verisi topluyor mu? **Evet**
- Veriler aktarım sırasında şifreleniyor mu? **Evet** (HTTPS)
- Kullanıcı verilerinin silinmesini isteyebilir mi? **Evet** — uygulama içinde Ayarlar → Hesabımı sil; ayrıca gizlilik sayfasındaki e-posta adresi
- Veri üçüncü taraflarla **paylaşılmıyor** (Supabase yalnızca barındırma/işleme hizmetidir)

| Veri türü | Toplanıyor | Paylaşılıyor | Zorunlu mu | Amaç |
|---|---|---|---|---|
| E-posta adresi | Evet | Hayır | Evet (hesap) | Hesap yönetimi |
| Kullanıcı kimliği / takma ad | Evet | Hayır | Evet | Uygulama işlevi, hesap yönetimi |
| Uygulama etkinliği (oynanan etkinlikler, ilerleme, puanlar) | Evet | Hayır | Evet | Uygulama işlevi (kaldığı yerden devam, seviyeye göre içerik) |
| Ad-soyad, telefon, adres, konum, fotoğraf, rehber, ses kaydı, ödeme bilgisi, reklam kimliği | Hayır | — | — | — |

## Mağaza ayarları
- Uygulama mı oyun mu: **Uygulama** · Kategori: **Eğitim**
- Etiket önerileri: Eğitim, Çocuklar için
- İletişim e-postası: gizlilik sayfasındaki adres · Web sitesi: https://mentaders.com
- Ülkeler: Türkiye (istenirse Almanya ve diğerleri)
- Fiyat: Ücretsiz (ücretsiz yayınlanan uygulama sonradan ücretliye çevrilemez; uygulama içi ücret eklenebilir)

## Yayın sırası
1. Hesap kimlik doğrulaması tamamlanır.
2. Uygulama oluştur → yukarıdaki formlar doldurulur.
3. **Kapalı test**: `.aab` yüklenir, en az 12 test kullanıcısı (Gmail adresleri) eklenir, 14 gün boyunca katılımları sürer.
4. Üretim erişimi başvurusu → Google incelemesi → yayın.
