/**
 * YEREL ÖDEME SUNUCUSU — Vite eklentisi: `npm run dev` ile birlikte açılır, /api/odeme isteklerini karşılar.
 * Ödeme AICirkit billing üzerinden yürür; Stripe ile doğrudan konuşulmaz. Anahtarlar yalnızca sunucu tarafında kalır
 * (.env.local → BILLING_*). Yayın derlemesinde hiçbir etkisi yoktur (bkz. docs/ODEME.md).
 */
import path from 'node:path'
import { loadEnv } from 'vite'
import { billingIstemcisi } from './billing.mjs'
import { billingIstegi } from './billing-cekirdek.mjs'
import { epostaListesi, YOL } from './cekirdek.mjs'
import { dosyaDeposu } from './depolar.mjs'

const YEREL = /^(localhost|127\.0\.0\.1)(:\d+)?$/

export const odemeSunucusu = () => ({
  name: 'odeme-sunucusu',
  apply: 'serve',
  async configureServer(server) {
    const env = loadEnv(server.config.mode, server.config.root, '')
    if (env.VITE_ODEME !== '1' || process.env.VITEST) return
    let billing = null
    try {
      billing = billingIstemcisi(env)
    } catch (h) {
      console.error('[odeme] billing kapalı:', h.message)
    }
    const ortam = {
      billing,
      uygulama: env.BILLING_APP_ID,
      supabaseUrl: env.VITE_SUPABASE_URL,
      supabaseAnon: env.VITE_SUPABASE_ANON_KEY,
      tamErisim: epostaListesi(env.ODEME_TAM_ERISIM),
      depo: await dosyaDeposu(path.join(server.config.root, '.odeme-yerel', 'billing.json')),
    }

    server.middlewares.use(async (q, s, sonraki) => {
      if (!q.url?.startsWith(`${YOL}/`)) return sonraki()
      try {
        // yalnızca bu bilgisayardan: başka bir adres (ağ, DNS oyunu) ödeme sunucusunu kullanamaz
        if (!YEREL.test(q.headers.host ?? '')) return void s.writeHead(403).end()
        const parcalar = []
        let boy = 0
        for await (const p of q) {
          boy += p.length
          if (boy > 1_000_000) return void s.writeHead(413).end()
          parcalar.push(p)
        }
        const site = `http://${q.headers.host}`
        const govde = q.method === 'GET' || q.method === 'HEAD' ? {} : { body: Buffer.concat(parcalar) }
        const y = await billingIstegi(new Request(site + q.url, { method: q.method, headers: q.headers, ...govde }), ortam)
        s.writeHead(y.status, Object.fromEntries(y.headers)).end(await y.text())
      } catch (e) {
        console.error('[odeme]', e.message)
        if (!s.headersSent) s.writeHead(500)
        s.end()
      }
    })
  },
})
