# Veli Premium — ödeme sistemi (AICirkit billing)

Durum: **yalnızca yerelde**, `odeme` dalında. Canlı sitede ve telefon uygulamasında kapalı.

## Akış
Profil → Abonelik → paket seç → veli şifresi → fatura bilgisi (yalnız ilk seferde) → Stripe'ın ödeme sayfası → dönüş → sonuç billing'e sorulur.
Uygulama Stripe ile doğrudan konuşmaz. Kart bilgisi MentaDers'e hiç gelmez. Paket, sayfa dönünce değil, billing ilk dönemin ödendiğini söyleyince açılır.
Sunucu: `scripts/odeme/billing-cekirdek.mjs`; istemci: `src/odeme/odeme.ts`; pencereler: `src/screens/AbonelikPencereleri.tsx`. (`cekirdek.mjs` ve `kur.mjs` eski, doğrudan Stripe sürümüdür; yalnız ortak yardımcıları kullanılır.)

SDK (`@aicirkit/billing-sdk` 0.6.0) yönergeden farklıdır, SDK belgesine uyulur:
- Billing uygulamaya webhook göndermez: durum sorulur (dönüşte bir dakika boyunca, sonra en çok 10 dakikada bir). İmza anahtarı yoktur.
- Müşteri portalı yoktur: iptal (dönem sonunda) uygulamadan, kart değiştirme Stripe'ın sayfasından yapılır. Fatura listesi uygulamada yoktur.
- Müşteri açmak için velinin adı, soyadı ve adresi zorunludur; yalnız billing'e gider, bizde saklanmaz.
- Hesap silinince abonelik hemen değil dönem sonunda biter (yenilenmez); hemen iptal yalnız panelden.

## Yerelde deneme
1. `.env.local` (git'e girmez, `VITE_` ile başlamaz): `BILLING_API_URL`, `BILLING_APP_ID`, `BILLING_CLIENT_ID` (cli_test_…), `BILLING_SECRET_KEY`; ayrıca `VITE_ODEME=1`.
2. `node scripts/odeme/billing-kontrol.mjs` bağlantıyı ve fiyatları, `node scripts/odeme/billing-deneme.mjs` ödeme sayfasının açıldığını doğrular.
   `no_payments_route` hatası: panelde Uygulamalar → MentaDers → Ayarlar → Ödeme yönlendirmesi seçilmemiş.
3. `npm run dev`, gerçek bir MentaDers hesabıyla giriş, Profil → Abonelik.
4. Kartlar: `4242 4242 4242 4242` başarılı, `4000 0027 6000 3184` 3D Secure, `4000 0000 0000 0002` reddedilir. Tarih ileri bir ay, CVC herhangi 3 rakam.

Ekran testi (sunucu taklit edilir): `node scripts/abonelik-test.mjs`. Yerel kayıt: `.odeme-yerel/billing.json`.

## Paket kuralları
- Menta Lab: her sınıfın ilk 4 deneyi ücretsiz, 5. deneyi Menta Plus/Pro (`src/lab/experimentsData.ts` sırası belirler).
- Ücretsiz: her konunun (ada, tema) ilk 4 etkinliği; 5. ve sonrası ile adanın oyunları kilitli (`src/odeme/kural.ts`).
- Plus: bütün etkinlikler + veli panelinde haftalık rapor. Pro: + ayrıntılı rapor bölümleri.
- Tam erişim: `.env.local` → `ODEME_TAM_ERISIM=eposta1,eposta2` (yayında Cloudflare değişkeni). Bu hesaplarda hiçbir kilit yoktur. E-posta koda yazılmaz.
- Kilit uygulamanın içindedir (içerik zaten cihazda durur); paketi her zaman sunucu söyler.

## Yayına almadan önce (hiçbiri yapılmadı)
- [x] Uygulamada henüz olmayan özellikler (Menta AI soru hakları, kişisel çalışma programı) paket sayfasından çıkarıldı (2026-12-24); yapılınca geri eklenir
- [x] **Haftalık çalışma planı** yapıldı (2026-12-24): menü → Çalışma Planım, Plus ve Pro; ücretsiz pakette konu durumu açık, plan ve eksikler kilitli
- [ ] Stripe hesabı işletme adına, işletmenin yetkilisi tarafından açılıp onaylanır; ülke desteği kontrol edilir
- [ ] Gerçek fiyat, vergi/fatura düzeni (mali müşavir)
- [ ] Mesafeli satış sözleşmesi, ön bilgilendirme, iptal/iade koşulları ve satıcı bilgisi sayfaları
- [ ] Gizlilik/KVKK metnine AICirkit billing, Stripe, velinin fatura bilgisi ve abonelik kaydı eklenir; CLAUDE.md kişisel veri kuralı için proje sahibinin kararı alınır
- [ ] `docs/bulut/odeme.sql` Supabase'de çalıştırılır
- [ ] Worker girişi `scripts/odeme/worker.mjs` billing sürümüne geçirilip bağlanır; gizli değerler Cloudflare Secret olarak girilir
- [ ] Billing panelinde canlı uygulama, fiyatlar (onaydan sonra; MENTA_PLUS_AYLIK vergisi “dahil” yapılır), yönlendirme ve dönüş adresleri; `billing.mjs` içindeki yalnız-test koruması kaldırılır
- [ ] `src/odeme/ayar.ts` açılır, `PanelScreen.tsx` ve `App.tsx` içindeki `import.meta.env.DEV` koşulu kaldırılır, gerçek kartla küçük bir ödeme ve iade denenir

## Veli ve paket
Veli ile çocuk aynı hesabı kullanır: velinin aldığı paket çocukta da açılır. Satın alma ve “Aboneliği yönet” veli şifresi ister, sayfa herkese açıktır.
