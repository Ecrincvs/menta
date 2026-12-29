/** Billing TEST ortamında uydurma bir müşteriyle ödeme sayfası açar (kart girilmez): node scripts/odeme/billing-deneme.mjs */
import { loadEnv } from 'vite'
import { billingIstemcisi } from './billing.mjs'
import { billingIstegi } from './billing-cekirdek.mjs'
import { SATIS_TARIHI } from '../../src/odeme/satis.ts'

const env = loadEnv('development', process.cwd(), 'BILLING_')
const billing = billingIstemcisi(env, { timeoutMs: 15000 })
if ((await billing.apiClients.me()).environment !== 'test') throw new Error('test ortamı değil')
const kayit = {}
const ortam = {
  billing, uygulama: env.BILLING_APP_ID, supabaseUrl: 'https://yok.invalid', supabaseAnon: '-',
  depo: {
    al: async (u) => kayit[u] ?? null, yaz: async (u, k) => void (kayit[u] = { ...kayit[u], ...k }), onayYaz: async () => {},
    denemeDegistir: async (u, eski, yeni) => { if ((kayit[u]?.deneme?.anahtar ?? null) !== eski) return false; kayit[u] = { ...kayit[u], deneme: yeni }; return true },
  },
  fetch: async () => new Response(JSON.stringify({ id: '00000000-0000-4000-8000-000000000001', email: 'deneme@example.com', email_confirmed_at: '2026-01-01' })),
}
const iste = async (yol, govde) => {
  const y = await billingIstegi(new Request(`http://localhost/api/odeme${yol}`, { method: govde ? 'POST' : 'GET', headers: { authorization: 'Bearer x' }, body: govde && JSON.stringify(govde) }), ortam)
  return { durum: y.status, ...(await y.json()) }
}
const fatura = { ad: 'Deneme', soyad: 'Veli', adres: 'Deneme Sokak 1', sehir: 'Ankara', postaKodu: '06100' }
const a = await iste('/baslat', { paket: 'plus_aylik', fatura, onay: SATIS_TARIHI })
console.log('ödeme sayfası:', a.durum, a.hata ?? new URL(a.adres).host)
const b = await iste('/baslat', { paket: 'plus_aylik', onay: SATIS_TARIHI })
console.log('ikinci istek aynı sayfa:', !!a.adres && a.adres === b.adres)
const d = await iste('/durum?tazele=1')
console.log('ödeme yapılmadan paket:', d.plan, '| bekleyen:', d.bekleyen)
process.exitCode = a.adres && a.adres === b.adres && !d.premium ? 0 : 1
