# Gerçek hesap ve bulut — kurulum (Supabase)

Bu adımlar bir kez yapılır. Yapılmadığı sürece uygulama eskisi gibi çalışır: e-posta/şifre kullanılmaz,
ilerleme yalnızca cihazda durur.

## 1. Proje aç
1. <https://supabase.com> → hesap aç → **New project**.
2. Bölge olarak Avrupa'yı seç (ör. Frankfurt). Veritabanı şifresini bir yere not et.

## 2. Tabloyu kur
1. Sol menü → **SQL Editor** → **New query**.
2. `docs/bulut/kurulum.sql` dosyasının tamamını yapıştır → **Run**.

## 3. E-posta onayı
Sol menü → **Authentication** → **Sign In / Providers** → **Email**:
- "Confirm email" **açık** kalırsa: hesap açan kişiye onay bağlantısı gider, dokunmadan giriş yapamaz.
  Supabase'in kendi e-posta gönderimi saatte birkaç e-postayla sınırlıdır; gerçek kullanımda kendi
  e-posta (SMTP) servisini bağlamak gerekir.
- **Kapalı** olursa: hesap açılır açılmaz giriş yapılır (deneme için kolay).

**Onay e-postaları `dersmenta@gmail.com` adresinden gitsin** (yoksa Supabase'in kendi adresinden gider):
1. Google hesabında (dersmenta@gmail.com) **2 adımlı doğrulamayı** aç → <https://myaccount.google.com/apppasswords>
   → "Supabase" adıyla bir **uygulama şifresi** oluştur (16 harf). Gmail'in normal şifresi çalışmaz.
2. Supabase → **Authentication → Emails → SMTP Settings** → "Enable custom SMTP" aç:
   - Sender email: `dersmenta@gmail.com` · Sender name: `MentaDers`
   - Host: `smtp.gmail.com` · Port: `465` · Username: `dersmenta@gmail.com` · Password: uygulama şifresi
3. **Authentication → Rate Limits** bölümünde saatlik e-posta sınırını ihtiyaca göre yükselt
   (Gmail günde yaklaşık 500 e-posta gönderir).
4. İsteğe bağlı: **Email Templates** içindeki onay e-postasını Türkçe yaz; bağlantı `{{ .ConfirmationURL }}` kalmalı.

**Authentication → URL Configuration** (onay bağlantısı localhost'a gidiyorsa sebep buradadır):
- **Site URL:** `https://mentaders.com` — `localhost` YAZMA. E-posta çoğu zaman başka bir cihazda açılır;
  localhost oradan açılmaz.
- **Redirect URLs:** `https://mentaders.com/**` ekle. Uygulama bağlantıyı bu adrese yönlendirir
  (`src/bulut/hesap.ts` → `donusAdresi`). Adres bu listede yoksa sunucu onu yok sayar ve Site URL'yi kullanır.
  Geliştirirken kendi bilgisayarına dönmesini istersen `.env.local` içine `VITE_SITE_URL=http://localhost:5173/`
  yaz ve bu adresi de listeye ekle.

**Kodla doğrulama (2026-12-20'den beri):** hesap açınca ve şifre unutulunca e-postaya bağlantı değil
6 haneli **kod** gider; kullanıcı kodu uygulamadaki kod ekranına yazar.
- **Authentication → Emails → Templates → Confirm signup:** Subject `MentaDers doğrulama kodun: {{ .Token }}`,
  Message body: `docs/eposta/kayit-kodu.html` dosyasının tamamı.
- **Reset password:** Subject `MentaDers şifre yenileme kodun: {{ .Token }}`, body: `docs/eposta/sifre-kodu.html`.
- E-postalarda düğme/bağlantı yoktur (2026-12-21): kod yalnızca sitedeki kod ekranına yazılır. Şablon dosyası
  değişince Supabase'e yeniden yapıştırılmalıdır, kendiliğinden güncellenmez.
- **Authentication → Sign In / Providers → Email:** "Email OTP Expiration" `600` (10 dakika, şablondaki yazıyla aynı),
  "Email OTP Length" `6`.
- Şablon görselleri sitede durur (`public/assets/eposta/`, `public/simge/`); site yayında olmalı.

## 4. Anahtarları uygulamaya tanıt
Sol menü → **Project Settings → API** sayfasındaki iki değeri proje klasöründeki `.env.local`
dosyasına **kendin** ekle (dosya git'e girmez):

```
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

- Yalnızca **anon / public** anahtarı kullan. `service_role` anahtarını **asla** buraya yazma, kimseyle paylaşma.
- Anon anahtar tarayıcıda görünür; bu normaldir. Veriyi tablo üzerindeki satır güvenliği korur:
  her hesap yalnızca kendi satırını okuyup yazabilir.

Sonra uygulamayı yeniden başlat (`npm run dev`) ya da yeniden derle.

## Nasıl çalışır
- **Hesap Oluştur:** cihazdaki hesapsız ilerleme yeni hesaba aktarılır.
- **Giriş Yap:** hesabın buluttaki ilerlemesi cihaza yüklenir (cihazdakinin yerine geçer).
- Her değişiklik birkaç saniye içinde buluta yazılır. İki cihaz aynı anda açıksa, eski kalan cihaz
  yeni kaydın üstüne yazmaz; öne geldiğinde yeni kaydı alır.
- **Hesaptan çık:** son değişiklikler gönderilir, oturum kapanır.
- Bulut açıkken Ayarlar'daki "Yedekle / Yedekten yükle" düğmeleri gizlenir (gerek kalmaz).

## Saklanan veri
E-posta ve şifre (şifre Supabase'te özetlenmiş olarak), takma ad, sınıf, avatar, ilerleme, ödevler.
Çocuk kullanıcılar için hesabı **velinin e-postasıyla** açmak ve yayına çıkmadan önce KVKK aydınlatma
metni + veli onayı eklemek gerekir.

## MentaBooks (kitaplar, öğretmen mağazaları, abonelikler)
1. **SQL Editor → New query** → `docs/bulut/mentabooks.sql` dosyasının tamamını yapıştır → **Run**.
   (Tabloları, güvenlik kurallarını, yükleme sınırını ve `kitaplar` dosya deposunu kurar. Yeniden çalıştırmak güvenlidir.)
2. Kendi hesabını uygulamadan aç (Hesap Oluştur), sonra SQL Editor'de **bir kez** şunu çalıştır (kendi e-postanı yaz):
   ```sql
   insert into public.yoneticiler select id from auth.users where email = 'SENIN-EPOSTAN' on conflict do nothing;
   ```
   Artık **Ayarlar → MentaBooks Yönetici Paneli** düğmesi yalnızca senin hesabında görünür.
3. Akış: öğretmen **Mağazam** sekmesinden mağazasını açar ve paket seçer (abonelik "onay bekliyor" olur) →
   ödemeyi uygulama dışında aldıktan sonra yönetici panelinde **Abonelikler → "… · 1 ay etkinleştir"** →
   öğretmen kitap ekler → yönetici **Onay bekleyen** sekmesinden onaylar → kitap öğrencilere görünür.
4. Sponsorlu / öne çıkan: yalnızca **Pro** paketteki öğretmenin onaylı kitabı için yönetici panelinden işaretlenir.
   Sponsorlu kitaplar yalnızca **Görevlerim** sayfasında görünür.

**Ödeme altyapısı:** henüz bağlı değil; sahte ödeme yoktur. Bağlanınca ödeme sağlayıcısının bildirimi
(webhook) bir sunucu işlevinden `abonelik_etkinlestir` mantığını çağıracak şekilde eklenir; tablo yapısı
(`abonelikler`, `odemeler.kaynak`, `odemeler.dis_kimlik`) buna hazırdır.

## Aile hesabı ve sınıf bağı
Veli ile çocuk aynı e-postayı kullanır; bunun için ek SQL gerekmez. Ayrı veli şifresi yoktur; ayarlar ve satın alma hesabın kendi şifresiyle onaylanır.
Takma adın her hesapta farklı olması da `uyelik.sql` ile gelir (`takma_adlar`); çalıştırılana kadar aynı ad engellenmez. Dosya daha önce çalıştırıldıysa yeniden çalıştırmak zararsızdır.
Sınıf koduyla katılma yayına alınmadan ÖNCE `docs/bulut/uyelik.sql` Supabase → SQL Editor'de bir kez çalıştırılır. Çalıştırılmadan yayına alınırsa üye olma ve giriş yine çalışır; kodla bağlama “Bu bölüm sunucuda henüz açılmadı.” der.

## Kardeşler ve isimsiz sayaç (2026-12-28)
`uyelik.sql` dosyasına eklendi: dosyanın **tamamı** SQL Editor'de bir kez daha çalıştırılır (hesaplara ve ilerlemeye dokunmaz). Çalıştırılana kadar uygulamada “Çocuklarım” görünmez, sayaç sessizce durur.
Sayıları görmek için SQL Editor'de: `select * from sayac_ozet;` (siteye giriş → üyelik → üye oldu) ve `select * from sayac_oyun;` (hangi etkinlik yarım kalıyor).

## Haftalık özet e-postası (2026-12-28)
1. Önce `uyelik.sql`, sonra `haftalik-ozet.sql` çalıştırılır. Çalıştırılana kadar panelde “Haftalık Özet” görünmez.
2. Resend → API Keys → **yalnız gönderme izinli (Sending access)** yeni anahtar açılır. Anahtar dosyaya, sohbete ya da koda yazılmaz.
3. SQL Editor'de bir kez: `select vault.create_secret('ANAHTAR', 'resend_ozet');` Sonra bu sorgu sekmesi silinir (anahtar geçmişte kalmasın).
4. Pazar, pazartesi, salı 18.00'de günde en çok 80 e-posta gider. Resend'in ücretsiz günlük sınırı üyelik kodlarıyla ortaktır; aile sayısı artınca paket yükseltilir ve dosyadaki `limit 80` büyütülür.
Durdurmak için: `select cron.unschedule('haftalik-ozet');`
