import { createHmac } from 'node:crypto'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { epostaListesi, formla, imzaGecerli, kayitYap, odemeIstegi, premiumMu } from './cekirdek.mjs'
import { stripeKur } from './kur.mjs'
import { PLANLAR, YILLIK_INDIRIM } from '../../src/odeme/paketler.ts'

const SIR = 'whsec_deneme'
const ileri = () => Math.floor(Date.now() / 1000) + 30 * 86400
let kayitlar, abonelikler, cagrilar, ortam

const abone = (ek = {}) => ({ id: 'sub_1', customer: 'cus_1', status: 'active', metadata: { user_id: 'u1' }, items: { data: [{ current_period_end: ileri(), price: { lookup_key: 'menta_plus_aylik' } }] }, ...ek })
const cevap = (v, status = 200) => new Response(JSON.stringify(v), { status })

/** sahte Stripe + Supabase */
async function sahte(adres, secenek = {}) {
  const u = new URL(adres)
  const yontem = secenek.method ?? 'GET'
  if (u.pathname === '/auth/v1/user') return secenek.headers.authorization === 'Bearer iyi' ? cevap({ id: 'u1', email: 'Veli@ornek.com', email_confirmed_at: '2026-01-01' }) : cevap({}, 401)
  const yol = u.pathname.replace('/v1', '')
  cagrilar.push({ is: `${yontem} ${yol}`, veri: Object.fromEntries(new URLSearchParams(secenek.body ?? '')) })
  if (yol === '/customers') return cevap({ id: 'cus_1' })
  if (yol === '/prices') return cevap({ data: [{ id: 'price_a', lookup_key: 'menta_plus_aylik', unit_amount: 20000, currency: 'try' }, { id: 'price_b', lookup_key: 'menta_pro_aylik', unit_amount: 1, currency: 'try' }] })
  if (yol === '/checkout/sessions' && yontem === 'GET') return cevap({ data: [{ id: 'cs_eski' }] })
  if (yol === '/checkout/sessions') return cevap({ url: 'https://checkout.stripe.com/x' })
  if (yol === '/subscriptions') return cevap({ data: abonelikler })
  if (yol.startsWith('/subscriptions/')) {
    const a = abonelikler.find((x) => x.id === yol.split('/')[2])
    if (yontem === 'DELETE') a.status = 'canceled'
    return cevap(a)
  }
  return cevap({})
}
const iste = (yontem, yol, { yetki = 'iyi', govde, baslik = {} } = {}) =>
  odemeIstegi(new Request(`http://localhost/api/odeme${yol}`, { method: yontem, headers: { ...(yetki ? { authorization: `Bearer ${yetki}` } : {}), ...baslik }, body: govde }), ortam)
const bildir = (type, object) => {
  const govde = JSON.stringify({ type, data: { object } })
  const t = Math.floor(Date.now() / 1000)
  return iste('POST', '/bildirim', { yetki: null, govde, baslik: { 'stripe-signature': `t=${t},v1=${createHmac('sha256', SIR).update(`${t}.${govde}`).digest('hex')}` } })
}

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  kayitlar = {}
  abonelikler = []
  cagrilar = []
  ortam = { stripeAnahtar: 'sk_test_x', webhookSirri: SIR, siteAdresi: 'http://localhost:5173', supabaseUrl: 'https://s.test', supabaseAnon: 'a', fetch: sahte, depo: { al: async (u) => kayitlar[u] ?? null, yaz: async (u, k) => void (kayitlar[u] = k) } }
})

describe('ödeme başlatma', () => {
  it('girişsiz ya da geçersiz oturumla ödeme açılmaz', async () => {
    expect((await iste('POST', '/baslat', { yetki: null, govde: '{"paket":"plus_aylik"}' })).status).toBe(401)
    expect((await iste('POST', '/baslat', { yetki: 'kotu', govde: '{"paket":"plus_aylik"}' })).status).toBe(401)
    expect(cagrilar).toHaveLength(0)
  })
  it('fiyat istemciden alınmaz, kullanıcı aboneliğe bağlanır, yarım ödeme kapatılır', async () => {
    const y = await iste('POST', '/baslat', { govde: '{"paket":"plus_aylik","tutar":1}' })
    expect(await y.json()).toEqual({ adres: 'https://checkout.stripe.com/x' })
    const c = cagrilar.find((x) => x.is === 'POST /checkout/sessions').veri
    expect(c['line_items[0][price]']).toBe('price_a')
    expect(c['subscription_data[metadata][user_id]']).toBe('u1')
    expect(cagrilar.some((x) => x.is === 'POST /checkout/sessions/cs_eski/expire')).toBe(true)
  })
  it('bilinmeyen paket reddedilir', async () => {
    for (const p of ['bedava', 'toString']) expect((await iste('POST', '/baslat', { govde: JSON.stringify({ paket: p }) })).status).toBe(400)
  })
  it('Stripe’taki tutar ekrandakinden farklıysa ödeme açılmaz', async () => {
    expect((await iste('POST', '/baslat', { govde: '{"paket":"pro_aylik"}' })).status).toBe(503)
    expect(cagrilar.some((x) => x.is === 'POST /checkout/sessions')).toBe(false)
  })
  it('yıllık fiyat, 12 ayın %20 indirimlisidir', () => {
    for (const p of Object.values(PLANLAR)) expect(p.yillik).toBe((p.aylik * 12 * (100 - YILLIK_INDIRIM)) / 100)
  })
  it('fiyat değişse de eski abonenin paketi tanınır', () => {
    expect(kayitYap(abone({ items: { data: [{ current_period_end: ileri(), price: { metadata: { paket: 'pro_aylik' } } }] } })).paket).toBe('pro_aylik')
  })
  it('abone olan ikinci kez ödeyemez (bildirim henüz gelmemiş olsa da)', async () => {
    kayitlar.u1 = { musteri: 'cus_1', durum: 'yok' }
    abonelikler = [abone()]
    const y = await iste('POST', '/baslat', { govde: '{"paket":"plus_aylik"}' })
    expect(y.status).toBe(409)
    expect(cagrilar.some((x) => x.is === 'POST /checkout/sessions')).toBe(false)
  })
})

describe('durum', () => {
  it('ödeme dönüşünde Stripe’tan tazelenir; Stripe kimlikleri istemciye gitmez', async () => {
    kayitlar.u1 = { musteri: 'cus_1', durum: 'yok' }
    expect((await (await iste('GET', '/durum')).json()).premium).toBe(false)
    abonelikler = [abone()]
    const d = await (await iste('GET', '/durum?tazele=1')).json()
    expect(d).toMatchObject({ premium: true, paket: 'plus_aylik', faturaVar: true })
    expect(JSON.stringify(d)).not.toMatch(/cus_|sub_/)
  })
  it('paket: ücretsiz → plus; tam erişim listesindeki hesap ödemeden pro sayılır, başkası sayılmaz', async () => {
    const oku = async () => (await iste('GET', '/durum')).json()
    expect(await oku()).toMatchObject({ plan: 'ucretsiz', tamErisim: false })
    kayitlar.u1 = kayitYap(abone())
    expect(await oku()).toMatchObject({ plan: 'plus', tamErisim: false })
    kayitlar = {}
    ortam.tamErisim = epostaListesi('baska@ornek.com')
    expect((await oku()).plan).toBe('ucretsiz')
    ortam.tamErisim = epostaListesi(' baska@ornek.com, VELI@ornek.com ')
    expect(await oku()).toMatchObject({ plan: 'pro', tamErisim: true, premium: false })
  })
  it('iptal ve süre bitimi', () => {
    const gecmis = new Date(Date.now() - 10 * 86400_000).toISOString()
    const gelecek = new Date(Date.now() + 86400_000).toISOString()
    expect(premiumMu({ durum: 'active', bitis: gelecek })).toBe(true)
    expect(premiumMu({ durum: 'active', bitis: gecmis })).toBe(false)
    expect(premiumMu({ durum: 'canceled', bitis: gelecek })).toBe(false)
    expect(premiumMu({ durum: 'unpaid', bitis: gelecek })).toBe(false)
    expect(premiumMu(null)).toBe(false)
  })
  it('dönem sonu alanını iki API biçiminde de okur', () => {
    expect(kayitYap(abone()).bitis).toBeTruthy()
    expect(kayitYap(abone({ current_period_end: ileri(), items: { data: [{ price: { lookup_key: 'menta_pro_yillik' } }] } }))).toMatchObject({ paket: 'pro_yillik', bitis: expect.any(String) })
  })
})

describe('bildirim', () => {
  it('imzasız, bozuk ya da eski bildirim reddedilir', async () => {
    expect((await iste('POST', '/bildirim', { yetki: null, govde: '{}' })).status).toBe(400)
    const t = 1000
    const v = createHmac('sha256', SIR).update(`${t}.x`).digest('hex')
    expect(await imzaGecerli('x', `t=${t},v1=${v}`, SIR, t * 1000)).toBe(true)
    expect(await imzaGecerli('y', `t=${t},v1=${v}`, SIR, t * 1000)).toBe(false)
    expect(await imzaGecerli('x', `t=${t},v1=${v}`, SIR, (t + 600) * 1000)).toBe(false)
  })
  it('bildirimdeki eski bilgi değil Stripe’taki güncel durum yazılır', async () => {
    abonelikler = [abone({ status: 'canceled' })]
    expect((await bildir('customer.subscription.updated', abone())).status).toBe(200)
    expect(kayitlar.u1.durum).toBe('canceled')
  })
  it('fatura bildirimi aboneliği iki biçimde de bulur', async () => {
    abonelikler = [abone()]
    await bildir('invoice.paid', { parent: { subscription_details: { subscription: 'sub_1' } } })
    expect(kayitlar.u1.durum).toBe('active')
  })
  it('eski aboneliğin geç bildirimi yeni aboneliği bozmaz', async () => {
    kayitlar.u1 = kayitYap(abone({ id: 'sub_2' }))
    abonelikler = [abone({ status: 'canceled' })]
    await bildir('customer.subscription.deleted', { id: 'sub_1' })
    expect(kayitlar.u1).toMatchObject({ abonelik: 'sub_2', durum: 'active' })
  })
})

it('hesap silinirken abonelik Stripe’ta sonlandırılır', async () => {
  kayitlar.u1 = kayitYap(abone())
  abonelikler = [abone()]
  expect((await iste('POST', '/kapat')).status).toBe(200)
  expect(cagrilar.some((x) => x.is === 'DELETE /subscriptions/sub_1')).toBe(true)
  expect(kayitlar.u1.durum).toBe('canceled')
})
it('form biçimi', () => expect(decodeURIComponent(formla({ a: { b: 1 }, c: [{ d: true }], e: undefined }).toString())).toBe('a[b]=1&c[0][d]=true'))
it('kurulum dört fiyatı açar; ikinci çalıştırma hiçbir şeyi çoğaltmaz', async () => {
  const fiyat = [], ayar = []
  const getir = async (adres, { method, body }) => {
    const yol = new URL(adres).pathname.replace('/v1', ''), v = Object.fromEntries(new URLSearchParams(body ?? ''))
    if (yol === '/products') return cevap({ id: `prod_${v['metadata[plan]']}` })
    if (yol === '/prices' && method === 'POST') { const f = { id: `price_${fiyat.length}`, product: v.product, lookup_key: v.lookup_key, unit_amount: Number(v.unit_amount), currency: v.currency }; fiyat.push(f); return cevap(f) }
    if (yol === '/prices') return cevap({ data: [...fiyat] })
    if (method === 'POST') { ayar.push({ id: 'bpc', metadata: { uygulama: v['metadata[uygulama]'] } }); return cevap(ayar[0]) }
    return cevap({ data: [...ayar] })
  }
  const o = { stripeAnahtar: 'sk_test_x', fetch: getir }
  expect(await stripeKur(o)).toBe(4)
  expect(await stripeKur(o)).toBe(0)
  expect(fiyat.map((f) => f.unit_amount)).toEqual([20000, 192000, 32000, 307200])
  expect(ayar).toHaveLength(1)
})
