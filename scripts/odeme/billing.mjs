/**
 * BILLING İSTEMCİSİ (AICirkit, payment.aicirkit.com) — yalnızca sunucuda kullanılır, tarayıcı koduna alınmaz.
 * Gizli değerler .env.local dosyasındadır (git'e girmez, başına VITE_ konmaz); Stripe anahtarları yalnızca billing panelinde durur.
 * Belge: node_modules/@aicirkit/billing-sdk/README.md
 */
import { AicirkitBilling } from '@aicirkit/billing-sdk'
import { PAKETLER } from '../../src/odeme/paketler.ts'

/** bizim paket kodumuz → billing'deki kalıcı fiyat kodu: plus_aylik → MENTA_PLUS_AYLIK */
export const fiyatKodu = (paket) => `MENTA_${paket.toUpperCase()}`

/**
 * ortam: { BILLING_API_URL, BILLING_CLIENT_ID, BILLING_SECRET_KEY }
 * canli: yalnız yayındaki sunucu (worker.mjs) true verir. Yerelde canlı anahtar, yayında test anahtarı kabul edilmez:
 * yerelde yanlışlıkla gerçek para çekilmesin, yayında deneme kartıyla paket açılmasın.
 */
export function billingIstemcisi(ortam, ek = {}, canli = false) {
  const [baseUrl, clientId, clientSecret] = [ortam.BILLING_API_URL, ortam.BILLING_CLIENT_ID, ortam.BILLING_SECRET_KEY].map((x) => x?.trim())
  if (!baseUrl || !clientId || !clientSecret) throw new Error('BILLING_API_URL, BILLING_CLIENT_ID ve BILLING_SECRET_KEY gerekli (.env.local)')
  // ortamı istemci kimliği belirler (billing'de değişmez); gizli anahtarın ön eki SDK belgesinde tanımlı değildir, ona bakılmaz
  if (canli && !clientId.startsWith('cli_live_')) throw new Error(`BILLING_CLIENT_ID cli_live_ ile başlamıyor (${clientId.startsWith('cli_test_') ? 'test kimliği' : 'başka bir değer'} girilmiş)`)
  if (canli && clientSecret.startsWith('cli_')) throw new Error('BILLING_SECRET_KEY yerine istemci kimliği girilmiş')
  if (!canli && (!clientId.startsWith('cli_test_') || !clientSecret.startsWith('sk_test_'))) throw new Error('Yerelde yalnızca billing TEST anahtarı kullanılır')
  return new AicirkitBilling({ baseUrl, clientId, clientSecret, ...ek })
}

/** paketler.ts ile billing'deki fiyatları karşılaştırır; farkların listesini döndürür (boşsa her şey aynı) */
export function fiyatFarklari(planlar) {
  return PAKETLER.flatMap((p) => {
    const kod = fiyatKodu(p.kod)
    const f = planlar.find((x) => x.code === kod)
    if (!f) return [`${kod}: billing'de yok`]
    const donem = p.donem === 'yillik' ? 'year' : 'month'
    return [
      f.amount?.amountMinor !== String(p.tutar) && `${kod}: tutar ${f.amount?.amountMinor}, uygulamada ${p.tutar}`,
      f.amount?.currency !== 'TRY' && `${kod}: para birimi ${f.amount?.currency}`,
      (f.interval !== donem || f.intervalCount !== 1) && `${kod}: dönem ${f.intervalCount} ${f.interval}`,
    ].filter(Boolean)
  })
}
