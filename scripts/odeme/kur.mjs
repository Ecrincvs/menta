/** Stripe TEST hesabında ürünleri, fiyatları ve müşteri sayfası ayarını açar. Yeniden çalıştırmak güvenlidir. */
import { PAKETLER, PLANLAR } from '../../src/odeme/paketler.ts'
import { stripe } from './cekirdek.mjs'
import { anahtar } from './ortak.mjs'

if (!anahtar) {
  console.error('STRIPE_SECRET_KEY yok. Önce .env.local dosyasına ekle (docs/ODEME.md).')
  process.exit(1)
}
const o = { stripeAnahtar: anahtar }
try {
  const { data: mevcut } = await stripe(o, 'GET', '/prices', { active: true, lookup_keys: PAKETLER.map((p) => p.anahtar) })
  const urunler = {}
  for (const f of mevcut) urunler[PAKETLER.find((p) => p.anahtar === f.lookup_key).plan] ??= f.product
  const fiyatlar = {}
  for (const p of PAKETLER) {
    let f = mevcut.find((x) => x.lookup_key === p.anahtar)
    if (f?.unit_amount === p.tutar && f.currency === 'try') console.log('var:', p.kod)
    else {
      urunler[p.plan] ??= (await stripe(o, 'POST', '/products', { name: `MentaDers ${PLANLAR[p.plan].ad}`, metadata: { uygulama: 'mentaders', plan: p.plan } })).id
      f = await stripe(o, 'POST', '/prices', { product: urunler[p.plan], currency: 'try', unit_amount: p.tutar, recurring: { interval: p.donem === 'yillik' ? 'year' : 'month' }, lookup_key: p.anahtar, transfer_lookup_key: true, metadata: { paket: p.kod } })
      console.log('açıldı:', p.kod)
    }
    ;(fiyatlar[p.plan] ??= []).push(f.id)
  }
  // müşteri sayfası: fatura, kart, iptal ve paketler arası geçiş
  const ayar = {
    metadata: { uygulama: 'mentaders' },
    features: {
      invoice_history: { enabled: true },
      payment_method_update: { enabled: true },
      subscription_cancel: { enabled: true, mode: 'at_period_end' },
      subscription_update: { enabled: true, default_allowed_updates: ['price'], proration_behavior: 'create_prorations', products: Object.entries(fiyatlar).map(([plan, prices]) => ({ product: urunler[plan], prices })) },
    },
  }
  const { data: ayarlar } = await stripe(o, 'GET', '/billing_portal/configurations', { active: true, limit: 100 })
  const eski = ayarlar.find((c) => c.metadata?.uygulama === 'mentaders')
  await stripe(o, 'POST', `/billing_portal/configurations${eski ? `/${eski.id}` : ''}`, ayar)
  console.log('Hazır.')
} catch (e) {
  console.error('Olmadı:', e.ayrinti ?? e.message)
  process.exitCode = 1
}
