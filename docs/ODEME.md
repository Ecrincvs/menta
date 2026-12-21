# Veli Premium — ödeme sistemi (Stripe)

Durum: **yalnızca yerelde**, `odeme` dalında. Canlı sitede ve telefon uygulamasında kapalı.

## Akış
Veli paneli → ebeveyn kapısı → paket seç → Stripe'ın ödeme sayfası → siteye dönüş → abonelik Stripe'tan doğrulanır.
Kart bilgisi MentaDers'e hiç gelmez. İptal, kart değiştirme ve faturalar Stripe'ın müşteri sayfasındadır.
Hesap silinirken abonelik önce sonlandırılır.

## Yerelde deneme
1. Stripe panelinde **test/sandbox** ortamında API anahtarlarını aç, **Secret key** (`sk_test_…`) değerini kopyala.
2. `.env.local` dosyasına ekle (dosya git'e girmez, anahtarı kimseyle paylaşma, başına `VITE_` koyma):
   ```
   STRIPE_SECRET_KEY=sk_test_...
   VITE_ODEME=1
   ```
3. `npm run odeme:kur` (bir kez) → ürün, deneme fiyatları (99 TL / 799 TL) ve müşteri sayfası açılır.
4. İki ayrı terminal: `npm run odeme` ve `npm run dev`.
5. Deneme kartı `4242 4242 4242 4242`; reddedilen kart `4000 0000 0000 0002`. Tarih ileri bir ay, CVC herhangi 3 rakam.

Bildirimleri (webhook) da denemek için Stripe CLI: `stripe listen --forward-to localhost:5175/api/odeme/bildirim`;
çıkan `whsec_…` değeri `.env.local` → `STRIPE_WEBHOOK_SECRET`. Olmadan da ödeme dönüşünde durum Stripe'tan sorulur.

Yerel abonelik kayıtları `.odeme-yerel/abonelikler.json` dosyasındadır; gerçek veritabanına yazılmaz.

## Yayına almadan önce (hiçbiri yapılmadı)
- [ ] Stripe hesabı işletme adına, işletmenin yetkilisi tarafından açılıp onaylanır; ülke desteği kontrol edilir
- [ ] Gerçek fiyat, vergi/fatura düzeni (mali müşavir)
- [ ] Mesafeli satış sözleşmesi, ön bilgilendirme, iptal/iade koşulları ve satıcı bilgisi sayfaları
- [ ] Gizlilik/KVKK metnine Stripe ve abonelik kaydı eklenir
- [ ] `docs/bulut/odeme.sql` Supabase'de çalıştırılır
- [ ] Worker girişi `scripts/odeme/worker.mjs` bağlanır; gizli değerler Cloudflare Secret olarak girilir
- [ ] Canlı ürün/fiyatlar (`menta_veli_aylik`, `menta_veli_yillik`) ve müşteri sayfası ayarı (metadata `uygulama=mentaders`) açılır
- [ ] Webhook `https://mentaders.com/api/odeme/bildirim`: `checkout.session.completed`, `customer.subscription.*`, `invoice.paid`, `invoice.payment_failed`
- [ ] `src/odeme/ayar.ts` açılır, gerçek kartla küçük bir ödeme ve iade denenir
