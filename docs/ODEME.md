# Veli Premium — ödeme sistemi (AICirkit billing)

Durum: **yalnızca yerelde**, `odeme` dalında. Canlı sitede ve telefon uygulamasında kapalı.

## Akış
Profil → Abonelik → paket seç → veli şifresi → sipariş özeti + satış sözleşmesi onayı → fatura bilgisi (yalnız ilk seferde) → Stripe'ın ödeme sayfası → dönüş → sonuç billing'e sorulur.
Uygulama Stripe ile doğrudan konuşmaz. Kart bilgisi MentaDers'e hiç gelmez. Paket, sayfa dönünce değil, billing ilk dönemin ödendiğini söyleyince açılır.
Sunucu: `scripts/odeme/billing-cekirdek.mjs`; istemci: `src/odeme/odeme.ts`; pencereler: `src/screens/AbonelikPencereleri.tsx`. (`cekirdek.mjs` ve `kur.mjs` eski, doğrudan Stripe sürümüdür; yalnız ortak yardımcıları kullanılır.)

SDK (`@aicirkit/billing-sdk` 0.7.1) yönergeden farklıdır, SDK belgesine uyulur:
- Billing uygulamaya webhook göndermez: durum sorulur (dönüşte bir dakika boyunca, sonra en çok 10 dakikada bir). İmza anahtarı yoktur.
- Müşteri portalı yoktur: iptal (dönem sonunda) uygulamadan, kart değiştirme Stripe'ın sayfasından yapılır. Fatura listesi uygulamada yoktur.
- Müşteri açmak için velinin adı, soyadı ve adresi zorunludur; yalnız billing'e gider, bizde saklanmaz.
- Hesap silinince abonelik hemen değil dönem sonunda biter (yenilenmez); hemen iptal yalnız panelden.

## Satış sözleşmesi (2026-12-28, TASLAK)
- Metin `src/components/SatisBelgeleri.tsx`, satıcı bilgisi ve belge tarihi `src/odeme/satis.ts`. Sayfa `/satis`; ödeme kapalıyken yayında yoktur. Metin değişince `SATIS_TARIHI` değişir.
- Sunucu, güncel metin onaylanmadan ödeme açmaz; onayı `satis_onaylari` tablosuna ekler (yerelde `.odeme-yerel/billing.json.onaylar.jsonl`). İspat için en az 3 yıl saklanır.
- Dayanak (mevzuat.gov.tr, 2026-12-28'de okundu): Mesafeli Sözleşmeler Yön. m. 5–12, 15, 20; 6502 sayılı Kanun m. 52. Belirli süreli abonelik kendiliğinden uzayamaz (52/3), bu yüzden abonelik “belirsiz süreli”dir; veli hemen bitirirse kalan ücret 15 gün içinde iade edilir (52/5).
- Metindeki 14 gün koşulsuz iade bir TERCİHTİR: Yön. m. 15/1-ğ ve h anında verilen elektronik hizmette istisna tanır. İade kararını yönergeyi gönderen kişi verir.
- Hemen bitirme ve iade uygulamadan yapılamaz (SDK izin vermez): e-posta gelir, panelden elle yapılır.

## Yerelde deneme
1. `.env.local` (git'e girmez, `VITE_` ile başlamaz): `BILLING_API_URL`, `BILLING_APP_ID`, `BILLING_CLIENT_ID` (cli_test_…), `BILLING_SECRET_KEY`; ayrıca `VITE_ODEME=1`.
2. `node scripts/odeme/billing-kontrol.mjs` bağlantıyı ve fiyatları, `node scripts/odeme/billing-deneme.mjs` ödeme sayfasının açıldığını doğrular.
   `no_payments_route` hatası: panelde Uygulamalar → MentaDers → Ayarlar → Ödeme yönlendirmesi seçilmemiş.
3. `npm run dev`, gerçek bir MentaDers hesabıyla giriş, Profil → Abonelik.
4. Kartlar: `4242 4242 4242 4242` başarılı, `4000 0027 6000 3184` 3D Secure, `4000 0000 0000 0002` reddedilir. Tarih ileri bir ay, CVC herhangi 3 rakam.

Ekran testi (sunucu taklit edilir): `node scripts/abonelik-test.mjs`. Yayın sunucusu Cloudflare motorunda, bütün servisler taklit: `npm i wrangler --prefix <klasör>`, sonra `WRANGLER=<klasör> node scripts/odeme/worker-dene.mjs`. Yerel kayıt: `.odeme-yerel/billing.json`.

## Paket kuralları
- Menta Lab: her sınıfın ilk 4 deneyi ücretsiz, 5. deneyi Menta Plus/Pro (`src/lab/experimentsData.ts` sırası belirler).
- Ücretsiz: her konunun (ada, tema) ilk 4 etkinliği; 5. ve sonrası ile adanın oyunları kilitli (`src/odeme/kural.ts`).
- Plus: bütün etkinlikler + veli panelinde haftalık rapor. Pro: + ayrıntılı rapor bölümleri.
- Tam erişim: `.env.local` → `ODEME_TAM_ERISIM=eposta1,eposta2` (yayında Cloudflare değişkeni). Bu hesaplarda hiçbir kilit yoktur. E-posta koda yazılmaz.
- Kilit uygulamanın içindedir (içerik zaten cihazda durur); paketi her zaman sunucu söyler.

## Canlıda deneme (2026-12-29)
Aboneliği yalnız `https://mentaders.com/?odeme-deneme=1` bağlantısını açan tarayıcı görür (`?odeme-deneme=0` kapatır); başka kimse paket ya da kilit görmez. Sunucu yalnız Cloudflare'deki `ODEME_DENEME` listesindeki e-postaya satar (`src/odeme/ayar.ts`, `billing-cekirdek.mjs`); liste yoksa kimseye satmaz. Gizlilik testi, derlenmiş sürümde: `node scripts/odeme-gizli-test.mjs`.
AICirkit panelindeki Stripe bağlantısını proje sahibinin ekip arkadaşı kurdu: panel ayarları ve anahtarlar sorulmadan değiştirilmez.

## Yayına almadan önce
- [x] Uygulamada henüz olmayan özellikler (Menta AI soru hakları, kişisel çalışma programı) paket sayfasından çıkarıldı (2026-12-24); yapılınca geri eklenir
- [x] **Haftalık çalışma planı** yapıldı (2026-12-24): menü → Çalışma Planım, Plus ve Pro; ücretsiz pakette konu durumu açık, plan ve eksikler kilitli
- [ ] Stripe hesabı işletme adına, işletmenin yetkilisi tarafından açılıp onaylanır; ülke desteği kontrol edilir
- [ ] Gerçek fiyat, vergi/fatura düzeni (mali müşavir)
- [x] Mesafeli satış sözleşmesi, ön bilgilendirme, iptal/iade taslağı ve onay adımı (2026-12-28)
- [ ] `src/odeme/satis.ts` → satıcı unvanı, MERSİS/vergi no, adres, telefon doldurulur; metni hukukçu inceler; iade kuralı onaylanır
- [ ] Satın alınca sözleşme kopyası veliye e-postayla da gönderilir (şimdilik yalnız “Kopyasını indir”)
- [x] Gizlilik/KVKK metnine ödeme bölümü eklendi (yalnız `ODEME_ACIK` iken görünür)
- [ ] Yayın günü `GIZLILIK_TARIHI` güncellenir; yurt dışına aktarım (Stripe) hukukçuya sorulur; CLAUDE.md kişisel veri kuralı için proje sahibinin kararı alınır
- [ ] `docs/bulut/odeme.sql` Supabase'de çalıştırılır
- [x] Worker girişi `scripts/odeme/worker.mjs` billing sürümüne geçirildi, Cloudflare motorunda denendi (2026-12-28)
- [x] Kökte `wrangler.jsonc` (Cloudflare projesi `mentaclass`)
- [ ] Gizli değerler Cloudflare Secret olarak girilir
- [ ] Billing panelinde canlı uygulama, fiyatlar (onaydan sonra; MENTA_PLUS_AYLIK vergisi “dahil” yapılır), yönlendirme ve dönüş adresleri (yayın sunucusu yalnız canlı, yerel sunucu yalnız test anahtarı kabul eder)
- [ ] Canlıda deneme: gerçek kartla küçük bir ödeme, iptal ve iade denenir (aşağıda); sonra `ODEME_HERKESE = true` yapılır, Cloudflare'de `ODEME_HERKESE` = 1 girilir

## Veli ve paket
Veli ile çocuk aynı hesabı kullanır: velinin aldığı paket çocukta da açılır. Satın alma ve “Aboneliği yönet” veli şifresi ister, sayfa herkese açıktır.
