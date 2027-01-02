/**
 * YAYIN GİRİŞİ (Cloudflare Worker) (ayar: kökteki wrangler.jsonc). /api/odeme/* isteklerini karşılar, gerisi siteye gider.
 * Gizli değerler Cloudflare'de "Secret" olarak tutulur; bkz. docs/ODEME.md.
 * Deneme: WRANGLER=<klasör> node scripts/odeme/worker-dene.mjs
 */
import { billingIstemcisi } from './billing.mjs'
import { billingIstegi } from './billing-cekirdek.mjs'
import { epostaListesi, json, YOL } from './cekirdek.mjs'
import { supabaseDeposu } from './depolar.mjs'

/** en uzun istek fatura formudur (1 KB'tan kısa) */
const EN_BUYUK = 10_000
const GEREKLI = ['BILLING_API_URL', 'BILLING_APP_ID', 'BILLING_CLIENT_ID', 'BILLING_SECRET_KEY', 'SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY']

export default {
  async fetch(istek, env) {
    if (!new URL(istek.url).pathname.startsWith(`${YOL}/`)) return env.ASSETS.fetch(istek)
    // panelden yapıştırılan değerin başında/sonunda boşluk kalabilir
    env = { ...env, ...Object.fromEntries(GEREKLI.map((a) => [a, env[a]?.trim()])) }
    const eksik = GEREKLI.filter((a) => !env[a])
    if (eksik.length) {
      console.error('[odeme] eksik ayar:', eksik.join(', '))
      return json({ hata: 'billing_ayari_yok' }, 503)
    }
    if (istek.method === 'POST') {
      const govde = await istek.text()
      if (govde.length > EN_BUYUK) return json({ hata: 'cok_buyuk' }, 413)
      istek = new Request(istek.url, { method: 'POST', headers: istek.headers, body: govde })
    }
    let billing
    try {
      // fetch sarmalanır: SDK onu nesne üstünden çağırır, Cloudflare bunu reddeder ("Illegal invocation")
      billing = billingIstemcisi(env, { fetch: (...a) => fetch(...a) }, true)
    } catch (e) {
      console.error('[odeme] billing kapalı:', e.message)
      return json({ hata: 'billing_ayari_yok' }, 503)
    }
    return billingIstegi(istek, {
      billing,
      uygulama: env.BILLING_APP_ID,
      supabaseUrl: env.SUPABASE_URL,
      supabaseAnon: env.SUPABASE_ANON_KEY,
      tamErisim: epostaListesi(env.ODEME_TAM_ERISIM),
      // satış herkese ODEME_HERKESE = 1 ile açılır; o zamana kadar yalnız ODEME_DENEME listesi satın alır (liste yoksa kimse)
      deneme: env.ODEME_HERKESE === '1' ? undefined : epostaListesi(env.ODEME_DENEME),
      depo: supabaseDeposu(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY),
      cokKopya: true,
    })
  },
}
