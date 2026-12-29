/**
 * ÖDEME ÇEKİRDEĞİ (AICirkit billing) — /api/odeme isteklerini karşılar. Stripe ile hiç doğrudan konuşmaz.
 *
 * İlkeler
 *  - Kart bilgisi bize hiç gelmez: ödeme, billing'in açtığı Stripe sayfasında yapılır.
 *  - İstemciye güvenilmez: kullanıcı oturum anahtarından, fiyat billing'deki kayıttan (fiyat kodu) bulunur.
 *  - Paket, sayfa dönünce değil, billing aboneliğin ilk döneminin ÖDENDİĞİNİ söyleyince açılır.
 *    Billing uygulamaya bildirim (webhook) göndermez (SDK belgesi); durum her seferinde ona sorulur. Sormak hiçbir şeyi
 *    değiştirmediği için aynı ödeme iki kez işlenmez.
 *  - Velinin fatura bilgisi yalnızca billing'e gider: kaydedilmez, günlüğe yazılmaz.
 *
 * ortam: { billing (AicirkitBilling), uygulama, supabaseUrl, supabaseAnon, depo, tamErisim?, deneme?, fetch?, cokKopya? }
 * deneme: canlıda deneme sürerken satın alabilen e-postalar; liste boşsa kimse alamaz, hiç verilmezse herkes alır
 * cokKopya: yayında (Cloudflare) sunucunun birçok kopyası çalışır; istekler bellekte sıraya konmaz, depo.denemeDegistir korur
 */
import { BillingError, ConflictError, NotFoundError, ValidationError } from '@aicirkit/billing-sdk'
import { PAKETLER, paketBul } from '../../src/odeme/paketler.ts'
import { SATIS_TARIHI } from '../../src/odeme/satis.ts'
import { fiyatFarklari, fiyatKodu } from './billing.mjs'
import { Hata, json, kullanici, tamMi, YOL } from './cekirdek.mjs'

const GUN = 86400_000
/** yenileme bilgisi gecikirse erişim hemen kesilmesin */
const PAY_GUN = 3
/** abone olanın kaydı en çok bu kadar eski olabilir: iptal ve yenileme billing'e sorularak öğrenilir */
const TAZE = 10 * 60_000
const YASAYAN = ['active', 'trialing', 'past_due', 'paused']
const sebep = (e) => (e instanceof BillingError ? e.details?.reason : undefined)

/** billing müşteri numarası: kalıcıdır, en çok 40 karakter (tire atılmazsa hesap numarası sığmaz) */
export const musteriNo = (uid) => `MENTA-${uid.replaceAll('-', '')}`.toUpperCase()

export const acikMi = (k, simdi = Date.now()) =>
  !!k && k.odendi === true && ['active', 'trialing', 'past_due'].includes(k.durum) && ['granted', 'grace_period'].includes(k.erisim) && !!k.bitis && Date.parse(k.bitis) + PAY_GUN * GUN > simdi

/** billing aboneliği → bizim kayıt */
export function kayitYap(a, planlar, eski) { // "deneme" (açık ödeme) burada yoktur: yalnız denemeDegistir yazar
  const kod = planlar.find((p) => p.priceId === a.priceId)?.code
  return {
    musteri: a.customerId,
    abonelik: a.id,
    durum: a.lifecycleStatus,
    paket: PAKETLER.find((p) => fiyatKodu(p.kod) === kod)?.kod ?? (eski?.abonelik === a.id ? eski.paket : null),
    bitis: a.currentPeriodEnd ?? null,
    iptal_edilecek: !!a.cancelAt,
    erisim: a.accessStatus,
    odendi: !!a.lastPaidPeriodStart,
  }
}
const BOS = { musteri: null, abonelik: null, durum: 'yok', paket: null, bitis: null, iptal_edilecek: false, erisim: null, odendi: false }

/** istemciye giden özet: billing kimlikleri gönderilmez */
function ozet(k, tamErisim) {
  const acik = acikMi(k)
  return {
    premium: acik, plan: tamErisim ? 'pro' : acik ? (paketBul(k.paket)?.plan ?? 'plus') : 'ucretsiz', tamErisim, bekleyen: !acik && !!k?.deneme,
    durum: k?.durum ?? 'yok', paket: k?.paket ?? null, bitis: k?.bitis ?? null, iptalEdilecek: !!k?.iptal_edilecek, faturaVar: !!k?.abonelik,
  }
}

const planlariAl = (ortam) => ortam.billing.subscriptions.plansFor(ortam.uygulama)

const taze = new Map() // uid → son sorma anı
/** müşterinin billing'deki aboneliğine bakıp kaydı günceller */
async function tazele(ortam, uid) {
  const k = await ortam.depo.al(uid)
  if (!k?.musteri) return k
  const { items } = await ortam.billing.subscriptions.list({ customerId: k.musteri, applicationId: ortam.uygulama, pageSize: 50 })
  const sirali = [...items].sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt))
  const a = sirali.find((x) => YASAYAN.includes(x.lifecycleStatus)) ?? sirali[0]
  const yeni = a ? kayitYap(a, await planlariAl(ortam), k) : { ...BOS, musteri: k.musteri }
  await ortam.depo.yaz(uid, yeni)
  let deneme = k.deneme ?? null
  if (deneme && (acikMi(yeni) || (deneme.id && ['failed', 'expired'].includes((await ortam.billing.checkouts.get(deneme.id)).status)))) {
    // bu arada yeni bir ödeme açıldıysa ona dokunulmaz
    if (!(await ortam.depo.denemeDegistir(uid, deneme.anahtar, null))) return ortam.depo.al(uid)
    deneme = null
  }
  taze.set(uid, Date.now())
  return { ...yeni, deneme }
}

const temiz = (s, en) => (typeof s === 'string' ? s.replace(/\s+/g, ' ').trim().slice(0, en) : '')
/** formdaki bilgiyi denetler; eksikse null */
export function faturaOku(f) {
  const v = { ad: temiz(f?.ad, 60), soyad: temiz(f?.soyad, 60), adres: temiz(f?.adres, 160), sehir: temiz(f?.sehir, 60), postaKodu: temiz(f?.postaKodu, 5) }
  return v.ad.length >= 2 && v.soyad.length >= 2 && v.adres.length >= 5 && v.sehir.length >= 2 && /^\d{5}$/.test(v.postaKodu) ? v : null
}

async function musteriBul(ortam, u, fatura) {
  const no = musteriNo(u.id)
  try {
    return (await ortam.billing.customers.getByReference(no)).id
  } catch (e) {
    if (!(e instanceof NotFoundError)) throw e
  }
  if (!fatura) throw new Hata(409, 'fatura_gerekli')
  const f = faturaOku(fatura)
  if (!f) throw new Hata(400, 'fatura_gecersiz')
  const ad = `${f.ad} ${f.soyad}`
  try {
    return (await ortam.billing.customers.create({
      reference: no, companyName: ad, legalName: ad, billingEmail: u.email, country: 'TR', currency: 'TRY', language: 'tr',
      contact: { firstName: f.ad, lastName: f.soyad, email: u.email },
      billingAddress: { line1: f.adres, city: f.sehir, postalCode: f.postaKodu, country: 'TR' },
      applicationIds: [ortam.uygulama],
    })).id
  } catch (e) {
    if (sebep(e) === 'reference_taken') return (await ortam.billing.customers.getByReference(no)).id
    if (e instanceof ValidationError) {
      console.error('[odeme] müşteri açılamadı', e.code, e.requestId ?? '')
      throw new Hata(400, 'fatura_gecersiz')
    }
    throw e
  }
}

async function baslat(ortam, u, govde) {
  const paket = paketBul(govde?.paket)
  if (!paket) throw new Hata(400, 'paket_yok')
  if (ortam.deneme && !ortam.deneme.includes((u.email ?? '').toLowerCase())) throw new Hata(403, 'satis_kapali')
  // veli, bugünkü satış sözleşmesini onaylamış olmalı
  if (govde.onay !== SATIS_TARIHI) throw new Hata(400, 'onay_gerekli')
  const musteri = await musteriBul(ortam, u, govde.fatura)
  const once = await ortam.depo.al(u.id)
  if (once?.musteri !== musteri) await ortam.depo.yaz(u.id, { ...BOS, musteri })
  const k = await tazele(ortam, u.id)
  if (k.abonelik && YASAYAN.includes(k.durum)) throw new Hata(409, 'zaten_abone')
  // ekranda yazan tutar billing'dekiyle aynı değilse ödeme açılmaz
  const planlar = await planlariAl(ortam)
  if (fiyatFarklari(planlar).some((x) => x.startsWith(`${fiyatKodu(paket.kod)}:`))) throw new Hata(503, 'fiyat_yok')
  const priceId = planlar.find((p) => p.code === fiyatKodu(paket.kod)).priceId
  // aynı paket için açık ödeme sayfası varsa o kullanılır: iki sekmeden iki kez ödenmesin
  let deneme = k.deneme?.paket === paket.kod ? k.deneme : null
  if (deneme?.id) {
    const c = await ortam.billing.checkouts.get(deneme.id)
    if (c.redirectUrl && ['pending', 'opened'].includes(c.status)) return json({ adres: c.redirectUrl })
    if (c.status === 'completed') throw new Hata(409, 'odeme_isleniyor')
    deneme = null
  }
  // onayın ispatı satıcıdadır (Mesafeli Sözleşmeler Yön. m. 5/6, 20): kaydedilemezse ödeme açılmaz
  await ortam.depo.onayYaz({ user_id: u.id, paket: paket.kod, tutar: paket.tutar, metin: SATIS_TARIHI })
  // anahtar önce kaydedilir: cevap yolda kaybolursa yeniden denemek ikinci bir ödeme açmaz
  if (!deneme) {
    deneme = { paket: paket.kod, anahtar: `menta:${crypto.randomUUID()}`, id: null }
    if (!(await ortam.depo.denemeDegistir(u.id, k.deneme?.anahtar ?? null, deneme))) {
      // aynı anda başka bir istek ödeme açtı: aynı paketse onun anahtarı kullanılır, sonuç aynı ödeme sayfasıdır
      deneme = (await ortam.depo.al(u.id))?.deneme
      if (deneme?.paket !== paket.kod) throw new Hata(409, 'tekrar_dene')
    }
  }
  const c = await ortam.billing.checkouts.open({ customerReference: musteriNo(u.id), priceId, idempotencyKey: deneme.anahtar })
  await ortam.depo.denemeDegistir(u.id, deneme.anahtar, { ...deneme, id: c.checkoutAttemptId })
  if (!c.redirectUrl) throw new Hata(502, 'odeme_acilamadi')
  return json({ adres: c.redirectUrl })
}

async function kart(ortam, u) {
  const k = await ortam.depo.al(u.id)
  if (!k?.musteri) throw new Hata(404, 'abonelik_yok')
  try {
    const { redirectUrl } = await ortam.billing.customers.openPaymentMethodUpdate(k.musteri, { applicationId: ortam.uygulama, idempotencyKey: `menta-kart:${crypto.randomUUID()}` })
    return json({ adres: redirectUrl })
  } catch (e) {
    if (sebep(e) === 'no_payment_history') throw new Hata(409, 'kart_yok')
    throw e
  }
}

/** iptal dönem sonunda geçerli olur; aynı istek iki kez gelirse sonuç değişmez */
async function iptalEt(ortam, u, geriAl) {
  const k = await tazele(ortam, u.id)
  if (!k?.abonelik || !YASAYAN.includes(k.durum)) throw new Hata(404, 'abonelik_yok')
  if (!!k.iptal_edilecek === geriAl) {
    try {
      if (geriAl) await ortam.billing.subscriptions.withdrawCancellation(k.abonelik)
      else await ortam.billing.subscriptions.cancel(k.abonelik)
    } catch (e) {
      if (!(e instanceof ConflictError)) throw e
      if (!['cancellation_already_scheduled', 'no_cancellation_scheduled', 'already_canceled'].includes(sebep(e))) throw new Hata(409, 'iptal_edilemedi')
    }
  }
  return tazele(ortam, u.id)
}

/** hesap silinmeden önce: abonelik yenilenmesin. (Billing, uygulamaya hemen iptal izni vermez; dönem sonunda biter.) */
async function kapat(ortam, u) {
  const k = await tazele(ortam, u.id)
  if (k?.abonelik && YASAYAN.includes(k.durum)) await iptalEt(ortam, u, false)
  return json({ ok: true })
}

const durum = async (ortam, u, zorla) => {
  let k = await ortam.depo.al(u.id)
  if (k?.musteri && (zorla || ((k.abonelik || k.deneme) && Date.now() - (taze.get(u.id) ?? 0) > TAZE))) {
    try {
      k = await tazele(ortam, u.id)
    } catch (e) {
      if (zorla || !(e instanceof BillingError)) throw e // billing'e ulaşılamıyorsa son bilinen kayıt geçerlidir
    }
  }
  return json(ozet(k, tamMi(u, ortam)))
}

const ISLER = {
  'GET /durum': (ortam, u, _g, url) => durum(ortam, u, url.searchParams.get('tazele') === '1'),
  'POST /baslat': baslat,
  'POST /kart': kart,
  'POST /iptal': async (ortam, u) => json(ozet(await iptalEt(ortam, u, false), tamMi(u, ortam))),
  'POST /iptal-geri': async (ortam, u) => json(ozet(await iptalEt(ortam, u, true), tamMi(u, ortam))),
  'POST /kapat': kapat,
}

/* aynı hesabın istekleri sırayla işlenir: çift dokunuş iki ödeme açmasın */
const sira = new Map()
function siraylaYap(uid, f) {
  const is = (sira.get(uid) ?? Promise.resolve()).then(f, f)
  const son = is.catch(() => {}).then(() => { if (sira.get(uid) === son) sira.delete(uid) })
  sira.set(uid, son)
  return is
}

export async function billingIstegi(istek, ortam) {
  const url = new URL(istek.url)
  const is = url.pathname.startsWith(YOL) ? ISLER[`${istek.method} ${url.pathname.slice(YOL.length)}`] : null
  if (!is) return json({ hata: 'bulunamadi' }, 404)
  try {
    const u = await kullanici(istek, ortam)
    const govde = istek.method === 'POST' ? await istek.json().catch(() => null) : null
    if (!ortam.billing || !ortam.uygulama) {
      if (url.pathname.endsWith('/durum')) return json(ozet(null, tamMi(u, ortam)))
      throw new Hata(503, 'billing_ayari_yok')
    }
    const yap = () => is(ortam, u, govde, url)
    return await (ortam.cokKopya ? yap() : siraylaYap(u.id, yap))
  } catch (e) {
    if (e instanceof Hata) {
      if (e.durum >= 500) console.error('[odeme]', url.pathname, e.kod)
      return json({ hata: e.kod }, e.durum)
    }
    if (['no_payments_route', 'no_provider_route', 'provider_not_connected', 'no_return_urls'].includes(sebep(e))) {
      console.error('[odeme] billing panelinde eksik ayar:', sebep(e))
      return json({ hata: 'billing_ayari_yok' }, 503)
    }
    // mesaj yazılmaz: içinde velinin bilgisi geçebilir
    console.error('[odeme]', url.pathname, e instanceof BillingError ? `${e.code} ${sebep(e) ?? ''} ${e.requestId ?? ''}` : e.name)
    return json({ hata: 'sunucu_hatasi' }, e instanceof BillingError ? 502 : 500)
  }
}
