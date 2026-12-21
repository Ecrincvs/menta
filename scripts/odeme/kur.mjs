/** Stripe TEST hesabında ürünü, iki fiyatı ve müşteri sayfası ayarını açar. Yeniden çalıştırmak güvenlidir. */
import { PAKETLER, stripe } from './cekirdek.mjs'
import { anahtar } from './ortak.mjs'

// deneme fiyatları (kuruş); gerçek fiyat yayından önce belirlenecek
const FIYAT = { aylik: { tutar: 9900, aralik: 'month' }, yillik: { tutar: 79900, aralik: 'year' } }
if (!anahtar) {
  console.error('STRIPE_SECRET_KEY yok. Önce .env.local dosyasına ekle (docs/ODEME.md).')
  process.exit(1)
}
const o = { stripeAnahtar: anahtar }
try {
  const { data: var_ } = await stripe(o, 'GET', '/prices', { active: true, lookup_keys: Object.values(PAKETLER) })
  let urun = var_[0]?.product
  for (const [kod, key] of Object.entries(PAKETLER)) {
    const f = var_.find((x) => x.lookup_key === key)
    if (f && f.unit_amount === FIYAT[kod].tutar && f.currency === 'try') { console.log('var:', kod); continue }
    urun ??= (await stripe(o, 'POST', '/products', { name: 'MentaDers Veli Premium', metadata: { uygulama: 'mentaders' } })).id
    await stripe(o, 'POST', '/prices', { product: urun, currency: 'try', unit_amount: FIYAT[kod].tutar, recurring: { interval: FIYAT[kod].aralik }, lookup_key: key, transfer_lookup_key: true })
    console.log('açıldı:', kod)
  }
  const { data: ayar } = await stripe(o, 'GET', '/billing_portal/configurations', { active: true, limit: 100 })
  if (!ayar.some((c) => c.metadata?.uygulama === 'mentaders')) {
    await stripe(o, 'POST', '/billing_portal/configurations', { metadata: { uygulama: 'mentaders' }, features: { invoice_history: { enabled: true }, payment_method_update: { enabled: true }, subscription_cancel: { enabled: true, mode: 'at_period_end' } } })
    console.log('açıldı: müşteri sayfası')
  }
  console.log('Hazır.')
} catch (e) {
  console.error('Olmadı:', e.ayrinti ?? e.message)
  process.exitCode = 1
}
