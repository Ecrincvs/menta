import { ConflictError, NotFoundError } from '@aicirkit/billing-sdk'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PAKETLER } from '../../src/odeme/paketler.ts'
import { SATIS_TARIHI } from '../../src/odeme/satis.ts'
import { fiyatKodu } from './billing.mjs'
import { acikMi, billingIstegi, faturaOku, musteriNo } from './billing-cekirdek.mjs'

const fatura = { ad: 'Deneme', soyad: 'Veli', adres: 'Deneme Sokak 1', sehir: 'Ankara', postaKodu: '06100' }
const ileri = () => new Date(Date.now() + 30 * 86400_000).toISOString()
const hata = (T, reason, status) => new T('x', { code: 'X', kind: 'conflict', status, requestId: null, details: { reason } })
let no = 0, uid, onaylar, kayit, musteri, abonelikler, odemeler, ortam, billing

const abone = (ek = {}) => ({ id: 'sub_1', customerId: 'cus_1', priceId: 'prc_plus_aylik', lifecycleStatus: 'active', accessStatus: 'granted', currentPeriodEnd: ileri(), lastPaidPeriodStart: '2026-12-24T00:00:00Z', startedAt: '2026-12-24T00:00:00Z', cancelAt: null, ...ek })
const iste = (yol, govde, yetki = 'iyi') =>
  billingIstegi(new Request(`http://localhost/api/odeme${yol}`, { method: yol.startsWith('/durum') ? 'GET' : 'POST', headers: yetki ? { authorization: `Bearer ${yetki}` } : {}, body: govde ? JSON.stringify({ onay: SATIS_TARIHI, ...govde }) : undefined }), ortam)
const durum = async () => (await iste('/durum?tazele=1')).json()

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  uid = `u${++no}`
  onaylar = []; kayit = {}; musteri = null; abonelikler = []; odemeler = new Map()
  billing = {
    customers: {
      getByReference: vi.fn(async () => { if (!musteri) throw hata(NotFoundError, undefined, 404); return musteri }),
      create: vi.fn(async (v) => (musteri = { id: 'cus_1', ...v })),
      openPaymentMethodUpdate: vi.fn(async () => ({ redirectUrl: 'https://checkout.stripe.com/kart' })),
    },
    subscriptions: {
      plansFor: async () => PAKETLER.map((p) => ({ priceId: `prc_${p.kod}`, code: fiyatKodu(p.kod), amount: { amountMinor: String(p.tutar), currency: 'TRY' }, interval: p.donem === 'yillik' ? 'year' : 'month', intervalCount: 1 })),
      list: async () => ({ items: abonelikler }),
      cancel: vi.fn(async () => { abonelikler[0].cancelAt = ileri() }),
      withdrawCancellation: vi.fn(async () => { abonelikler[0].cancelAt = null }),
    },
    checkouts: {
      open: vi.fn(async ({ idempotencyKey: a }) => {
        if (!odemeler.has(a)) odemeler.set(a, { checkoutAttemptId: `chk_${odemeler.size}`, status: 'opened', redirectUrl: `https://checkout.stripe.com/${odemeler.size}` })
        return odemeler.get(a)
      }),
      get: async (id) => [...odemeler.values()].find((x) => x.checkoutAttemptId === id),
    },
  }
  ortam = {
    billing, uygulama: 'app_1', supabaseUrl: 'https://s.test', supabaseAnon: 'a', depo: {
      al: async (u) => kayit[u] ?? null,
      onayYaz: async (o) => void onaylar.push(o),
      yaz: async (u, k) => void (kayit[u] = { ...kayit[u], ...k }),
      denemeDegistir: async (u, eski, yeni) => (kayit[u]?.deneme?.anahtar ?? null) === eski && !!(kayit[u] = { ...kayit[u], deneme: yeni }),
    },
    fetch: async (_a, s) => new Response(JSON.stringify({ id: uid, email: 'veli@ornek.com', email_confirmed_at: '2026-01-01' }), { status: s.headers.authorization === 'Bearer iyi' ? 200 : 401 }),
  }
})
const satinAl = () => iste('/baslat', { paket: 'plus_aylik', fatura })

describe('satın alma', () => {
  it('girişsiz açılmaz; bilinmeyen paket reddedilir', async () => {
    expect((await iste('/baslat', { paket: 'plus_aylik' }, null)).status).toBe(401)
    expect((await iste('/baslat', { paket: 'plus_aylik' }, 'kotu')).status).toBe(401)
    expect((await iste('/baslat', { paket: 'bedava' })).status).toBe(400)
  })
  it('canlı denemede yalnız listedeki e-posta satın alır', async () => {
    ortam.deneme = ['baska@ornek.com']
    const y = await satinAl(); expect([y.status, (await y.json()).hata]).toEqual([403, 'satis_kapali']); expect(musteri).toBe(null); expect(odemeler.size).toBe(0)
    ortam.deneme = []; expect((await satinAl()).status).toBe(403) // liste girilmemişse kimseye satılmaz
    ortam.deneme = ['veli@ornek.com']; expect((await satinAl()).status).toBe(200)
  })
  it('satış sözleşmesi onaylanmadan ya da eski metinle ödeme açılmaz; onay kaydedilir', async () => {
    for (const onay of [null, '1 Ocak 2020']) expect((await iste('/baslat', { paket: 'plus_aylik', fatura, onay })).status).toBe(400)
    expect(onaylar).toEqual([])
    await satinAl()
    expect(onaylar).toEqual([{ user_id: uid, paket: 'plus_aylik', tutar: 20000, metin: SATIS_TARIHI }])
    ortam.depo.onayYaz = async () => { throw new Error('yazılamadı') }
    expect((await iste('/baslat', { paket: 'pro_aylik', fatura })).status).toBe(500)
    expect(odemeler.size).toBe(1)
  })
  it('ilk seferde fatura bilgisi istenir; bilgi yalnızca billing’e gider, bizde kalmaz', async () => {
    expect(await (await iste('/baslat', { paket: 'plus_aylik' })).json()).toEqual({ hata: 'fatura_gerekli' })
    expect((await iste('/baslat', { paket: 'plus_aylik', fatura: { ...fatura, postaKodu: '1' } })).status).toBe(400)
    expect(await (await satinAl()).json()).toEqual({ adres: 'https://checkout.stripe.com/0' })
    expect(musteri).toMatchObject({ legalName: 'Deneme Veli', billingEmail: 'veli@ornek.com', currency: 'TRY', billingAddress: { city: 'Ankara', postalCode: '06100' } })
    expect(JSON.stringify(kayit)).not.toMatch(/Deneme|Ankara|veli@/)
  })
  it('çift dokunuş ya da yeniden deneme ikinci bir ödeme açmaz', async () => {
    const [a, b] = await Promise.all([satinAl(), satinAl()])
    expect(await a.json()).toEqual(await b.json())
    expect(odemeler.size).toBe(1)
    expect(billing.customers.create).toHaveBeenCalledTimes(1)
  })
  it('sunucunun iki kopyası aynı anda çalışsa da tek ödeme açılır (yayın)', async () => {
    ortam.cokKopya = true
    const c = await Promise.all([satinAl(), satinAl(), satinAl()])
    expect(new Set(await Promise.all(c.map(async (x) => (await x.json()).adres))).size).toBe(1)
    expect(odemeler.size).toBe(1)
  })
  it('iki kopyada aynı anda farklı paket seçilirse yalnız biri açılır', async () => {
    await iste('/baslat', { paket: 'plus_aylik', fatura: { ...fatura, postaKodu: '' } })
    ortam.cokKopya = true
    const c = await Promise.all([satinAl(), iste('/baslat', { paket: 'pro_aylik', fatura })])
    expect(c.map((x) => x.status).sort()).toEqual([200, 409])
    expect(odemeler.size).toBe(1)
  })
  it('cevap yolda kaybolursa aynı anahtarla yeniden denenir', async () => {
    const ac = billing.checkouts.open.getMockImplementation()
    billing.checkouts.open.mockImplementationOnce(async (x) => { await ac(x); throw new Error('koptu') })
    expect((await satinAl()).status).toBe(500)
    expect((await satinAl()).status).toBe(200)
    expect(odemeler.size).toBe(1)
  })
  it('abone olan ikinci kez ödeyemez', async () => {
    await satinAl()
    abonelikler = [abone()]
    expect((await satinAl()).status).toBe(409)
  })
  it('billing’deki tutar ekrandakinden farklıysa ödeme açılmaz', async () => {
    const eski = billing.subscriptions.plansFor
    billing.subscriptions.plansFor = async () => (await eski()).map((p) => ({ ...p, amount: { ...p.amount, amountMinor: '1' } }))
    expect((await satinAl()).status).toBe(503)
    expect(billing.checkouts.open).not.toHaveBeenCalled()
  })
})

describe('paket ne zaman açılır', () => {
  it('sayfaya dönmek yetmez: billing ödendi deyince açılır, kimlikler istemciye gitmez', async () => {
    await satinAl()
    expect(await durum()).toMatchObject({ premium: false, plan: 'ucretsiz', bekleyen: true })
    abonelikler = [abone({ lastPaidPeriodStart: null })]
    expect(await durum()).toMatchObject({ premium: false, bekleyen: true })
    abonelikler = [abone()]
    const d = await durum()
    expect(d).toMatchObject({ premium: true, plan: 'plus', paket: 'plus_aylik', bekleyen: false })
    expect(JSON.stringify(d)).not.toMatch(/cus_|sub_|chk_/)
  })
  it('reddedilen kartta paket açılmaz, yeniden denenebilir', async () => {
    await satinAl()
    ;[...odemeler.values()][0].status = 'failed'
    expect(await durum()).toMatchObject({ premium: false, bekleyen: false })
    expect((await satinAl()).status).toBe(200)
    expect(odemeler.size).toBe(2)
  })
  it('askıya alınan, iptal olmuş ya da süresi geçmiş abonelik kapalıdır', () => {
    const k = { odendi: true, durum: 'active', erisim: 'granted', bitis: ileri() }
    expect(acikMi(k)).toBe(true)
    expect(acikMi({ ...k, durum: 'past_due', erisim: 'grace_period' })).toBe(true)
    for (const ek of [{ odendi: false }, { durum: 'canceled' }, { durum: 'incomplete' }, { erisim: 'suspended' }, { bitis: '2026-01-01T00:00:00Z' }]) expect(acikMi({ ...k, ...ek })).toBe(false)
    expect(acikMi(null)).toBe(false)
  })
})

describe('yönetim', () => {
  beforeEach(async () => { await satinAl(); abonelikler = [abone()]; await durum() })
  it('iptal dönem sonunda geçerlidir, iki kez istenirse bir kez gönderilir, geri alınır', async () => {
    expect(await (await iste('/iptal')).json()).toMatchObject({ premium: true, iptalEdilecek: true })
    expect((await iste('/iptal')).status).toBe(200)
    expect(billing.subscriptions.cancel).toHaveBeenCalledTimes(1)
    expect(await (await iste('/iptal-geri')).json()).toMatchObject({ iptalEdilecek: false })
  })
  it('kart Stripe sayfasında değişir; hiç ödeme yoksa açıklanır', async () => {
    expect(await (await iste('/kart')).json()).toEqual({ adres: 'https://checkout.stripe.com/kart' })
    billing.customers.openPaymentMethodUpdate.mockRejectedValueOnce(hata(ConflictError, 'no_payment_history', 409))
    expect(await (await iste('/kart')).json()).toEqual({ hata: 'kart_yok' })
  })
  it('hesap silinirken yenileme durdurulur; durdurulamazsa hesap silinmez', async () => {
    billing.subscriptions.cancel.mockRejectedValueOnce(new Error('ulaşılamadı'))
    expect((await iste('/kapat')).status).toBe(500)
    expect((await iste('/kapat')).status).toBe(200)
    expect(abonelikler[0].cancelAt).toBeTruthy()
  })
})
it('fatura bilgisi temizlenir ve denetlenir', () => {
  expect(faturaOku({ ...fatura, ad: '  Ayşe   Nur ' }).ad).toBe('Ayşe Nur')
  expect(faturaOku(null)).toBe(null)
  expect(faturaOku({ ...fatura, adres: 'a' })).toBe(null)
})
it('müşteri numarası billing sınırına (40) sığar ve hesaba özeldir', () => {
  const a = crypto.randomUUID(), b = crypto.randomUUID()
  expect(musteriNo(a)).toMatch(/^MENTA-[0-9A-F]{32}$/)
  expect(musteriNo(a)).not.toBe(musteriNo(b))
})
