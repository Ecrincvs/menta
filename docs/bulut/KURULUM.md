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

**Authentication → URL Configuration → Site URL** alanına sitenin adresini yaz
(geliştirirken `http://localhost:5173`). Şifre yenileme ve onay bağlantıları bu adrese döner.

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
