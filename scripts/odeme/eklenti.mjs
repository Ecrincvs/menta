/**
 * YEREL ÖDEME SUNUCUSU — Vite eklentisi: `npm run dev` ile birlikte açılır, /api/odeme isteklerini karşılar.
 * Anahtar yalnızca sunucu tarafında kalır (.env.local → STRIPE_SECRET_KEY). Yayın derlemesinde hiçbir etkisi yoktur.
 * Anahtar eklenince ürünler, fiyatlar ve müşteri sayfası Stripe TEST hesabında kendiliğinden kurulur (bkz. docs/ODEME.md).
 */
import path from 'node:path'
import { loadEnv } from 'vite'
import { epostaListesi, odemeIstegi, YOL } from './cekirdek.mjs'
import { dosyaDeposu } from './depolar.mjs'
import { stripeKur } from './kur.mjs'

const YEREL = /^(localhost|127\.0\.0\.1)(:\d+)?$/

export const odemeSunucusu = () => ({
  name: 'odeme-sunucusu',
  apply: 'serve',
  async configureServer(server) {
    const env = loadEnv(server.config.mode, server.config.root, '')
    if (env.VITE_ODEME !== '1' || process.env.VITEST) return
    let anahtar = env.STRIPE_SECRET_KEY?.trim() || ''
    if (anahtar && !/^(sk|rk)_test_/.test(anahtar)) {
      console.error('[odeme] STRIPE_SECRET_KEY bir TEST anahtarı değil, kullanılmadı. Yerelde yalnızca sk_test_ ile başlayan anahtar kabul edilir.')
      anahtar = ''
    }
    const ortam = {
      stripeAnahtar: anahtar,
      webhookSirri: env.STRIPE_WEBHOOK_SECRET?.trim(),
      supabaseUrl: env.VITE_SUPABASE_URL,
      supabaseAnon: env.VITE_SUPABASE_ANON_KEY,
      tamErisim: epostaListesi(env.ODEME_TAM_ERISIM),
      depo: await dosyaDeposu(path.join(server.config.root, '.odeme-yerel', 'abonelikler.json')),
    }
    // ilk ödeme isteği kurulumun bitmesini bekler; kurulum başarısızsa sonraki istekte yeniden denenir
    let kurulum = null
    const kur = () =>
      (kurulum ??= stripeKur(ortam).then(
        (n) => console.log(`[odeme] Stripe test hesabı hazır${n ? ` (${n} fiyat açıldı)` : ''}`),
        (e) => {
          kurulum = null
          console.error('[odeme] Stripe kurulamadı:', e.ayrinti ?? e.message)
        },
      ))
    if (anahtar) void kur()
    else console.log('[odeme] STRIPE_SECRET_KEY yok: ödeme sayfası açılamaz (docs/ODEME.md)')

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
        if (anahtar && q.url.startsWith(`${YOL}/baslat`)) await kur()
        const govde = q.method === 'GET' || q.method === 'HEAD' ? {} : { body: Buffer.concat(parcalar) }
        const y = await odemeIstegi(new Request(site + q.url, { method: q.method, headers: q.headers, ...govde }), { ...ortam, siteAdresi: site })
        s.writeHead(y.status, Object.fromEntries(y.headers)).end(await y.text())
      } catch (e) {
        console.error('[odeme]', e.message)
        if (!s.headersSent) s.writeHead(500)
        s.end()
      }
    })
  },
})
