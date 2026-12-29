/**
 * Yayın sunucusunu (worker.mjs) gerçek Cloudflare motorunda, bu bilgisayarda dener. Canlıya, Stripe'a, billing'e istek gitmez:
 * hesap sunucusu, veritabanı ve billing burada taklit edilir. wrangler projeye kurulmaz, ayrı bir klasörden kullanılır:
 *   npm i wrangler --prefix <klasör>  →  WRANGLER=<klasör> node scripts/odeme/worker-dene.mjs
 */
import { createServer } from 'node:http'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { PAKETLER } from '../../src/odeme/paketler.ts'

const { unstable_startWorker: baslat } = await import(pathToFileURL(createRequire(path.join(path.resolve(process.env.WRANGLER), 'x.js')).resolve('wrangler')).href)
const UID = '11111111-2222-4333-8444-555555555555'
let satir = null, musteri = null, abone = [], onaylar = 0
const odemeler = new Map(), bilinmeyen = []
const taklit = createServer(async (q, s) => {
  let g = ''
  for await (const p of q) g += p
  const u = new URL(q.url, 'http://x'), v = g ? JSON.parse(g) : null, yol = u.pathname
  const ver = (c, d = 200) => { s.writeHead(d, { 'content-type': 'application/json' }); s.end(d === 204 ? '' : JSON.stringify(c)) }
  if (yol === '/auth/v1/user') return q.headers.authorization === 'Bearer iyi' ? ver({ id: UID, email: 'veli@ornek.test', email_confirmed_at: '2026-01-01' }) : ver({}, 401)
  if (yol === '/rest/v1/satis_onaylari') { onaylar++; return ver(null, 201) }
  if (yol === '/rest/v1/veli_abonelikleri') {
    if (q.headers.apikey !== 'servis') return ver({}, 401)
    if (q.method === 'GET') return ver(satir ? [satir] : [])
    if (q.method === 'POST') { satir = { deneme: null, ...satir, ...v }; return ver(null, 201) }
    const kosul = u.searchParams.get('deneme->>anahtar')?.slice(3) ?? null
    if ((satir?.deneme?.anahtar ?? null) !== kosul) return ver([])
    satir = { ...satir, ...v }
    return ver([{ user_id: UID }])
  }
  if (q.headers.authorization !== `Basic ${Buffer.from('cli_live_x:gizli').toString('base64')}`) return ver({}, 401)
  if (yol.includes('/customers/by-reference/')) return musteri ? ver(musteri) : ver({ error: { code: 'NOT_FOUND', message: 'yok' } }, 404)
  if (yol === '/api/v1/customers') return ver((musteri = { id: 'cus_1' }), 201)
  if (yol.endsWith('/plans')) return ver(PAKETLER.map((p) => ({ priceId: `prc_${p.kod}`, code: `MENTA_${p.kod.toUpperCase()}`, amount: { amountMinor: String(p.tutar), currency: 'TRY' }, interval: p.donem === 'yillik' ? 'year' : 'month', intervalCount: 1 })))
  if (yol === '/api/v1/subscriptions') return ver({ items: abone })
  if (yol === '/api/v1/checkouts') {
    const a = v.idempotencyKey
    if (!odemeler.has(a)) odemeler.set(a, { checkoutAttemptId: `chk_${odemeler.size}`, status: 'opened', redirectUrl: `https://ornek.test/${odemeler.size}` })
    return ver(odemeler.get(a), 201)
  }
  if (yol.startsWith('/api/v1/checkouts/')) return ver([...odemeler.values()].find((x) => yol.endsWith(x.checkoutAttemptId)))
  bilinmeyen.push(`${q.method} ${yol}`)
  ver({}, 404)
})
await new Promise((r) => taklit.listen(0, '127.0.0.1', r))
const adres = `http://127.0.0.1:${taklit.address().port}`

const gecici = mkdtempSync(path.join(tmpdir(), 'menta-worker-'))
mkdirSync(path.join(gecici, 'site'))
writeFileSync(path.join(gecici, 'site', 'index.html'), 'SITE')
const kur = (ek) => baslat({
  name: 'menta-deneme', entrypoint: path.resolve('scripts/odeme/worker.mjs'), compatibilityDate: '2026-11-01', compatibilityFlags: ['nodejs_compat'],
  assets: path.join(gecici, 'site'), dev: { server: { port: 0 }, inspector: false, logLevel: 'error', persist: false, watch: false },
  bindings: Object.fromEntries(Object.entries({ BILLING_API_URL: adres, BILLING_APP_ID: 'app', BILLING_CLIENT_ID: 'cli_live_x', BILLING_SECRET_KEY: 'gizli', SUPABASE_URL: adres, SUPABASE_ANON_KEY: 'a', SUPABASE_SERVICE_ROLE_KEY: 'servis', ODEME_DENEME: 'veli@ornek.test', ...ek }).map(([k, value]) => [k, { type: 'plain_text', value }])),
})
let hata = 0
const bak = (ad, tamam, ayrinti) => { console.log(`${tamam ? '✓' : '✗'} ${ad}${tamam ? '' : ` → ${JSON.stringify(ayrinti)}`}`); if (!tamam) hata++ }
const { SATIS_TARIHI } = await import('../../src/odeme/satis.ts')
const govde = { paket: 'plus_aylik', onay: SATIS_TARIHI, fatura: { ad: 'Deneme', soyad: 'Veli', adres: 'Deneme Sokak 1', sehir: 'Ankara', postaKodu: '06100' } }
const w = await kur({})
const iste = async (yol, g, yetki = 'iyi') => {
  const y = await w.fetch(`http://localhost/api/odeme${yol}`, { method: g ? 'POST' : 'GET', headers: { authorization: `Bearer ${yetki}`, 'content-type': 'application/json' }, ...(g ? { body: JSON.stringify(g) } : {}) })
  return [y.status, await y.json()]
}
try {
  bak('site normal açılır', (await (await w.fetch('http://localhost/')).text()) === 'SITE')
  bak('girişsiz istek reddedilir', (await iste('/durum', null, 'kotu'))[0] === 401)
  bak('çok büyük istek reddedilir', (await iste('/baslat', { x: 'a'.repeat(20_000) }))[0] === 413)
  const c = await Promise.all([1, 2, 3, 4].map(() => iste('/baslat', govde)))
  bak('aynı anda dört istek tek ödeme sayfası açar', odemeler.size === 1 && c.every(([d, x]) => d === 200 && x.adres === 'https://ornek.test/0'), c)
  bak('onay kaydı yazılır', onaylar > 0, onaylar)
  bak('fatura bilgisi veritabanına yazılmaz', !/Deneme|Ankara/.test(JSON.stringify(satir)), satir)
  let d = await iste('/durum?tazele=1')
  bak('ödenmeden paket açılmaz', d[1].premium === false && d[1].bekleyen === true, d)
  abone = [{ id: 'sub_1', customerId: 'cus_1', priceId: 'prc_plus_aylik', lifecycleStatus: 'active', accessStatus: 'granted', currentPeriodEnd: new Date(Date.now() + 30 * 86400_000).toISOString(), lastPaidPeriodStart: '2026-12-24T00:00:00Z', startedAt: '2026-12-24T00:00:00Z', cancelAt: null }]
  d = await iste('/durum?tazele=1')
  bak('ödenince paket açılır', d[1].premium === true && d[1].plan === 'plus' && !d[1].bekleyen, d)
  bak('abone ikinci kez ödeyemez', (await iste('/baslat', govde))[0] === 409)
  bak('beklenmeyen dış istek yok', !bilinmeyen.length, bilinmeyen)
} finally { await w.dispose() }
const t = await kur({ BILLING_CLIENT_ID: 'cli_test_x', BILLING_SECRET_KEY: 'sk_test_x' })
try { bak('yayında test anahtarı kabul edilmez', (await t.fetch('http://localhost/api/odeme/durum')).status === 503) } finally { await t.dispose() }
for (const [ad, ek, beklenen] of [['deneme listesi yoksa kimseye satılmaz', { ODEME_DENEME: '' }, 403], ['gizli değerler girilmemişse ödeme kapalı, site açık', { BILLING_SECRET_KEY: '' }, 503]]) {
  const k = await kur(ek)
  try {
    const y = await k.fetch('http://localhost/api/odeme/baslat', { method: 'POST', headers: { authorization: 'Bearer iyi', 'content-type': 'application/json' }, body: JSON.stringify(govde) })
    bak(ad, y.status === beklenen && (await (await k.fetch('http://localhost/')).text()) === 'SITE', y.status)
  } finally { await k.dispose() }
}
taklit.close()
try { rmSync(gecici, { recursive: true, force: true }) } catch { /* dosya hâlâ açık */ }
console.log(hata ? `${hata} SORUN` : 'sorun yok')
process.exit(hata ? 1 : 0)
