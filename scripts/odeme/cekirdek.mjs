/**
 * ÖDEME ÇEKİRDEĞİ (Stripe abonelik) — yalnızca web standartları (fetch, Request, Response, WebCrypto) kullanır:
 * bugün yerel geliştirme sunucusunda (eklenti.mjs), yayında Cloudflare Worker'da aynı kod çalışır.
 *
 * İlkeler
 *  - Kart bilgisi bize hiç gelmez: ödeme Stripe'ın kendi sayfasında (Checkout) yapılır.
 *  - İstemciye güvenilmez: kullanıcı oturum anahtarından, fiyat Stripe'taki kayıttan (lookup_key) bulunur.
 *  - Bildirimin (webhook) içeriğine değil Stripe'taki GÜNCEL aboneliğe bakılır; bildirim iki kez ya da
 *    ters sırada gelse de sonuç aynıdır.
 *
 * ortam: { stripeAnahtar, webhookSirri, siteAdresi, supabaseUrl, supabaseAnon, depo, tamErisim?, fetch? }
 * tamErisim: ödeme yapmadan her şeye erişen hesapların e-postaları (küçük harf); yalnızca sunucu ayarında durur
 * depo:  { al(uid) → kayıt | null, yaz(uid, kayıt) }
 */
import { PAKETLER, paketBul } from '../../src/odeme/paketler.ts'

export const YOL = '/api/odeme'
const GUN = 86400_000
/** yenileme bildirimi gecikirse erişim hemen kesilmesin */
const PAY_GUN = 3

export class Hata extends Error {
  constructor(durum, kod) {
    super(kod)
    this.durum = durum
    this.kod = kod
  }
}
export const json = (veri, status = 200) => new Response(JSON.stringify(veri), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } })

/** iç içe nesneyi Stripe'ın form biçimine çevirir: { a: { b: 1 }, c: [2] } → a[b]=1&c[0]=2 */
export function formla(nesne, on = '', p = new URLSearchParams()) {
  for (const [k, v] of Object.entries(nesne)) {
    if (v === undefined || v === null) continue
    const ad = on ? `${on}[${k}]` : k
    if (typeof v === 'object') formla(v, ad, p)
    else p.append(ad, String(v))
  }
  return p
}

export async function stripe(ortam, yontem, yol, veri, tekKey) {
  if (!ortam.stripeAnahtar) throw new Hata(503, 'stripe_anahtari_yok')
  const govde = veri ? formla(veri).toString() : ''
  const getir = ortam.fetch ?? fetch
  const y = await getir(`https://api.stripe.com/v1${yol}${yontem === 'GET' && govde ? `?${govde}` : ''}`, {
    method: yontem,
    headers: { authorization: `Bearer ${ortam.stripeAnahtar}`, 'content-type': 'application/x-www-form-urlencoded', ...(tekKey ? { 'idempotency-key': tekKey } : {}) },
    ...(yontem === 'POST' ? { body: govde } : {}),
  })
  const c = await y.json()
  if (!y.ok) {
    const h = new Hata(502, 'stripe_hatasi')
    h.stripeKod = c.error?.code
    h.ayrinti = c.error?.message
    throw h
  }
  return c
}

/** Stripe-Signature başlığını doğrular (HMAC-SHA256, 5 dakikadan eski bildirim reddedilir) */
export async function imzaGecerli(govde, baslik, sir, simdi = Date.now()) {
  const parca = (baslik ?? '').split(',').map((x) => x.trim().split('='))
  const t = parca.find(([k]) => k === 't')?.[1]
  const imzalar = parca.filter(([k]) => k === 'v1').map(([, v]) => v ?? '')
  if (!sir || !t || !/^\d+$/.test(t) || Math.abs(simdi / 1000 - Number(t)) > 300) return false
  const kod = new TextEncoder()
  const anahtar = await crypto.subtle.importKey('raw', kod.encode(sir), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
  for (const v of imzalar) {
    if (!/^[0-9a-f]{64}$/i.test(v)) continue
    const bayt = Uint8Array.from(v.match(/../g), (h) => parseInt(h, 16))
    if (await crypto.subtle.verify('HMAC', anahtar, bayt, kod.encode(`${t}.${govde}`))) return true
  }
  return false
}

/** premium açık mı? past_due: kart geçmedi, Stripe yeniden deniyor → bu sürede erişim sürer */
export const premiumMu = (k, simdi = Date.now()) => !!k && ['active', 'trialing', 'past_due'].includes(k.durum) && !!k.bitis && Date.parse(k.bitis) + PAY_GUN * GUN > simdi

/** Stripe aboneliği → bizim kayıt */
export function kayitYap(a) {
  const kalem = a.items?.data?.[0]
  const bitis = kalem?.current_period_end ?? a.current_period_end // alanın yeri Stripe API sürümüne göre değişir
  // fiyat değişince lookup_key yeni fiyata taşınır; eski abonenin paketi fiyatın üstündeki etiketten okunur
  const paket = paketBul(kalem?.price?.metadata?.paket) ?? PAKETLER.find((p) => p.anahtar === kalem?.price?.lookup_key)
  return {
    musteri: typeof a.customer === 'string' ? a.customer : a.customer?.id,
    abonelik: a.id,
    durum: a.status,
    paket: paket?.kod ?? null,
    bitis: bitis ? new Date(bitis * 1000).toISOString() : null,
    iptal_edilecek: !!(a.cancel_at_period_end || a.cancel_at),
  }
}

/** istemciye giden özet: Stripe kimlikleri gönderilmez */
export const tamMi = (u, ortam) => !!u.email && !!u.email_confirmed_at && (ortam.tamErisim ?? []).includes(u.email.toLowerCase())
const ozet = (k, tamErisim) => ({ premium: premiumMu(k), plan: tamErisim ? 'pro' : premiumMu(k) ? (paketBul(k.paket)?.plan ?? 'plus') : 'ucretsiz', tamErisim, durum: k?.durum ?? 'yok', paket: k?.paket ?? null, bitis: k?.bitis ?? null, iptalEdilecek: !!k?.iptal_edilecek, faturaVar: !!k?.musteri })

export async function kullanici(istek, ortam) {
  const yetki = istek.headers.get('authorization') ?? ''
  if (!/^Bearer \S+$/.test(yetki)) throw new Hata(401, 'giris_gerekli')
  const y = await (ortam.fetch ?? fetch)(`${ortam.supabaseUrl}/auth/v1/user`, { headers: { authorization: yetki, apikey: ortam.supabaseAnon } })
  if (y.status >= 500) throw new Hata(502, 'hesap_sunucusu')
  if (!y.ok) throw new Hata(401, 'giris_gerekli')
  const u = await y.json()
  if (!u?.id) throw new Hata(401, 'giris_gerekli')
  return u
}

const bitmis = (s) => ['canceled', 'incomplete_expired', 'incomplete'].includes(s)

/** müşterinin Stripe'taki aboneliklerine bakıp kaydı tazeler (bildirim gecikse de doğru sonuç verir) */
async function tazele(ortam, uid) {
  const k = await ortam.depo.al(uid)
  if (!k?.musteri) return k
  const { data } = await stripe(ortam, 'GET', '/subscriptions', { customer: k.musteri, status: 'all', limit: 20 })
  if (!data.length) return k
  const yeni = kayitYap(data.find((a) => !bitmis(a.status)) ?? data[0])
  await ortam.depo.yaz(uid, yeni)
  return yeni
}

async function musteriBul(ortam, u) {
  const k = await ortam.depo.al(u.id)
  if (k?.musteri) return k.musteri
  const m = await stripe(ortam, 'POST', '/customers', { email: u.email, metadata: { user_id: u.id } }, `menta-musteri-${u.id}`)
  await ortam.depo.yaz(u.id, { musteri: m.id, abonelik: null, durum: 'yok', paket: null, bitis: null, iptal_edilecek: false })
  return m.id
}

/** paketin Stripe'taki fiyatı; ekranda yazan tutarla aynı değilse ödeme açılmaz */
async function fiyatBul(ortam, p) {
  const { data } = await stripe(ortam, 'GET', '/prices', { active: true, lookup_keys: [p.anahtar] })
  const f = data.find((x) => x.lookup_key === p.anahtar)
  if (!f || f.unit_amount !== p.tutar || f.currency !== 'try') throw new Hata(503, 'fiyat_yok')
  return f.id
}

async function baslat(istek, ortam) {
  const u = await kullanici(istek, ortam)
  const paket = paketBul((await istek.json().catch(() => null))?.paket)
  if (!paket) throw new Hata(400, 'paket_yok')
  const customer = await musteriBul(ortam, u)
  const k = await tazele(ortam, u.id)
  if (k?.abonelik && !bitmis(k.durum)) throw new Hata(409, 'zaten_abone')
  const price = await fiyatBul(ortam, paket)
  // yarım kalmış ödeme sayfaları kapatılır: iki sekmeden iki kez ödenmesin
  const acik = await stripe(ortam, 'GET', '/checkout/sessions', { customer, status: 'open', limit: 20 })
  for (const s of acik.data) await stripe(ortam, 'POST', `/checkout/sessions/${s.id}/expire`)
  const o = await stripe(ortam, 'POST', '/checkout/sessions', {
    mode: 'subscription',
    customer,
    client_reference_id: u.id,
    line_items: [{ price, quantity: 1 }],
    subscription_data: { metadata: { user_id: u.id } },
    locale: 'tr',
    success_url: `${ortam.siteAdresi}/?odeme=tamam`,
    cancel_url: `${ortam.siteAdresi}/?odeme=vazgecildi`,
  })
  return json({ adres: o.url })
}

/** paket değiştirme, fatura, kart değiştirme ve iptal: Stripe'ın müşteri sayfası */
async function yonet(istek, ortam) {
  const u = await kullanici(istek, ortam)
  const k = await ortam.depo.al(u.id)
  if (!k?.musteri) throw new Hata(404, 'abonelik_yok')
  const { data } = await stripe(ortam, 'GET', '/billing_portal/configurations', { active: true, limit: 100 })
  const o = await stripe(ortam, 'POST', '/billing_portal/sessions', { customer: k.musteri, locale: 'tr', return_url: `${ortam.siteAdresi}/?odeme=yonet`, configuration: data.find((c) => c.metadata?.uygulama === 'mentaders')?.id })
  return json({ adres: o.url })
}

/** hesap silinmeden önce: abonelik hemen biter, silinmiş hesaptan para çekilmeye devam edilmez */
async function kapat(istek, ortam) {
  const u = await kullanici(istek, ortam)
  const k = await ortam.depo.al(u.id)
  if (k?.musteri) {
    const acik = await stripe(ortam, 'GET', '/checkout/sessions', { customer: k.musteri, status: 'open', limit: 20 })
    for (const s of acik.data) await stripe(ortam, 'POST', `/checkout/sessions/${s.id}/expire`)
    const { data } = await stripe(ortam, 'GET', '/subscriptions', { customer: k.musteri, status: 'all', limit: 100 })
    for (const a of data.filter((x) => !['canceled', 'incomplete_expired'].includes(x.status))) await stripe(ortam, 'DELETE', `/subscriptions/${a.id}`)
    await tazele(ortam, u.id)
  }
  return json({ ok: true })
}

async function bildirim(istek, ortam) {
  if (!ortam.webhookSirri) throw new Hata(503, 'webhook_sirri_yok')
  const govde = await istek.text()
  if (!(await imzaGecerli(govde, istek.headers.get('stripe-signature'), ortam.webhookSirri))) throw new Hata(400, 'imza_gecersiz')
  const olay = JSON.parse(govde)
  const n = olay.data?.object ?? {}
  const ham = olay.type.startsWith('customer.subscription.') ? n.id
    : olay.type.startsWith('checkout.session.') ? n.subscription
    : olay.type.startsWith('invoice.') ? (n.subscription ?? n.parent?.subscription_details?.subscription)
    : null
  const id = typeof ham === 'object' ? ham?.id : ham
  if (id) {
    const a = await stripe(ortam, 'GET', `/subscriptions/${id}`)
    const uid = a.metadata?.user_id
    // eski, bitmiş aboneliğin geç gelen bildirimi yeni aboneliğin üstüne yazmasın
    const eski = uid ? await ortam.depo.al(uid) : null
    const gecersiz = eski?.abonelik && eski.abonelik !== a.id && !bitmis(eski.durum) && bitmis(a.status)
    if (uid && !gecersiz) await ortam.depo.yaz(uid, kayitYap(a))
  }
  return json({ alindi: true })
}

const ISLER = {
  'GET /durum': async (istek, ortam) => {
    const u = await kullanici(istek, ortam)
    const tazeMi = new URL(istek.url).searchParams.get('tazele') === '1'
    return json(ozet(tazeMi ? await tazele(ortam, u.id) : await ortam.depo.al(u.id), tamMi(u, ortam)))
  },
  'POST /baslat': baslat,
  'POST /yonet': yonet,
  'POST /kapat': kapat,
  'POST /bildirim': bildirim,
}

/** "a@x.com, b@y.com" → liste */
export const epostaListesi = (s) => (s ?? '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean)

export async function odemeIstegi(istek, ortam) {
  const yol = new URL(istek.url).pathname
  const is = yol.startsWith(YOL) ? ISLER[`${istek.method} ${yol.slice(YOL.length)}`] : null
  if (!is) return json({ hata: 'bulunamadi' }, 404)
  try {
    return await is(istek, ortam)
  } catch (e) {
    if (!(e instanceof Hata) || e.durum >= 500) console.error('[odeme]', yol, e.kod ?? e.message, e.stripeKod ?? '', e.ayrinti ?? '')
    return e instanceof Hata ? json({ hata: e.kod }, e.durum) : json({ hata: 'sunucu_hatasi' }, 500)
  }
}
