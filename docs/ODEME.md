# Veli Premium — ödeme sistemi (Stripe)

Durum: **yalnızca yerelde**, `odeme` dalında. Canlı sitede ve telefon uygulamasında kapalı.

## Akış
Menü → Abonelik → paket seç → Stripe'ın ödeme sayfası → siteye dönüş → abonelik Stripe'tan doğrulanır.
Kart bilgisi MentaDers'e hiç gelmez. İptal, kart değiştirme ve faturalar Stripe'ın müşteri sayfasındadır.
Hesap silinirken abonelik önce sonlandırılır.

## Yerelde deneme
1. Stripe panelinde **test/sandbox** ortamında API anahtarlarını aç, **Secret key** (`sk_test_…`) değerini kopyala.
2. `.env.local` dosyasına ekle (dosya git'e girmez, anahtarı kimseyle paylaşma, başına `VITE_` koyma):
   ```
   STRIPE_SECRET_KEY=sk_test_...
   VITE_ODEME=1
   ```
3. `npm run dev`. Ödeme sunucusu siteyle birlikte açılır; ürünler, fiyatlar (`src/odeme/paketler.ts`: Plus 200 / 1.680 TL, Pro 650 / 5.460 TL) ve müşteri sayfası Stripe test hesabında kendiliğinden kurulur.
4. Gerçek bir MentaDers hesabıyla giriş yap (abonelik hesaba bağlanır), menüden Abonelik'i aç.
5. Deneme kartı `4242 4242 4242 4242`; reddedilen kart `4000 0000 0000 0002`. Tarih ileri bir ay, CVC herhangi 3 rakam.

Bildirimleri (webhook) da denemek için Stripe CLI: `stripe listen --forward-to localhost:5173/api/odeme/bildirim`;
çıkan `whsec_…` değeri `.env.local` → `STRIPE_WEBHOOK_SECRET`. Olmadan da ödeme dönüşünde durum Stripe'tan sorulur.

Yerel abonelik kayıtları `.odeme-yerel/abonelikler.json` dosyasındadır; gerçek veritabanına yazılmaz.

## Paket kuralları
- Menta Lab: her sınıfın ilk 4 deneyi ücretsiz, 5. deneyi Menta Plus/Pro (`src/lab/experimentsData.ts` sırası belirler).
- Ücretsiz: her konunun (ada, tema) ilk 4 etkinliği; 5. ve sonrası ile adanın oyunları kilitli (`src/odeme/kural.ts`).
- Plus: bütün etkinlikler + veli panelinde haftalık rapor. Pro: + ayrıntılı rapor bölümleri.
- Tam erişim: `.env.local` → `ODEME_TAM_ERISIM=eposta1,eposta2` (yayında Cloudflare değişkeni). Bu hesaplarda hiçbir kilit yoktur. E-posta koda yazılmaz.
- Kilit uygulamanın içindedir (içerik zaten cihazda durur); paketi her zaman sunucu söyler.

## Yayına almadan önce (hiçbiri yapılmadı)
- [ ] Paket sayfasında yazan ama uygulamada HENÜZ OLMAYAN özellikler yapılır ya da listeden çıkarılır: Soru Kutusu, Menta AI soru hakları (3 / 12 / 100), kişisel çalışma programı
- [ ] Stripe hesabı işletme adına, işletmenin yetkilisi tarafından açılıp onaylanır; ülke desteği kontrol edilir
- [ ] Gerçek fiyat, vergi/fatura düzeni (mali müşavir)
- [ ] Mesafeli satış sözleşmesi, ön bilgilendirme, iptal/iade koşulları ve satıcı bilgisi sayfaları
- [ ] Gizlilik/KVKK metnine Stripe ve abonelik kaydı eklenir
- [ ] `docs/bulut/odeme.sql` Supabase'de çalıştırılır
- [ ] Worker girişi `scripts/odeme/worker.mjs` bağlanır; gizli değerler Cloudflare Secret olarak girilir
- [ ] Canlı ürün/fiyatlar (`menta_plus_aylik`, `menta_plus_yillik`, `menta_pro_aylik`, `menta_pro_yillik`) ve müşteri sayfası ayarı (metadata `uygulama=mentaders`) açılır
- [ ] Webhook `https://mentaders.com/api/odeme/bildirim`: `checkout.session.completed`, `customer.subscription.*`, `invoice.paid`, `invoice.payment_failed`
- [ ] `src/odeme/ayar.ts` açılır, `PanelScreen.tsx` ve `App.tsx` içindeki `import.meta.env.DEV` koşulu kaldırılır, gerçek kartla küçük bir ödeme ve iade denenir
