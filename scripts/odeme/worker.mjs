/**
 * YAYIN GİRİŞİ (Cloudflare Worker) — HENÜZ BAĞLI DEĞİL. /api/odeme/* isteklerini karşılar, gerisi siteye gider.
 * Gizli değerler Cloudflare'de "Secret" olarak tutulur; bkz. docs/ODEME.md.
 */
import { epostaListesi, odemeIstegi, YOL } from './cekirdek.mjs'
import { supabaseDeposu } from './depolar.mjs'

export default {
  fetch(istek, env) {
    if (!new URL(istek.url).pathname.startsWith(`${YOL}/`)) return env.ASSETS.fetch(istek)
    return odemeIstegi(istek, {
      stripeAnahtar: env.STRIPE_SECRET_KEY,
      webhookSirri: env.STRIPE_WEBHOOK_SECRET,
      siteAdresi: 'https://mentaders.com',
      supabaseUrl: env.SUPABASE_URL,
      supabaseAnon: env.SUPABASE_ANON_KEY,
      tamErisim: epostaListesi(env.ODEME_TAM_ERISIM),
      depo: supabaseDeposu(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY),
    })
  },
}
