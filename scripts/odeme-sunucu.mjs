/**
 * YEREL ÖDEME SUNUCUSU — yalnızca bu bilgisayar (127.0.0.1:5175). `npm run dev` /api/odeme isteklerini buraya iletir.
 *   npm run odeme        Kurulum ve deneme kartları: docs/ODEME.md
 */
import http from 'node:http'
import path from 'node:path'
import { odemeIstegi } from './odeme/cekirdek.mjs'
import { dosyaDeposu } from './odeme/depolar.mjs'
import { anahtar, KOK } from './odeme/ortak.mjs'

const PORT = 5175
const ortam = {
  stripeAnahtar: anahtar,
  webhookSirri: process.env.STRIPE_WEBHOOK_SECRET?.trim(),
  siteAdresi: 'http://localhost:5173',
  supabaseUrl: process.env.VITE_SUPABASE_URL,
  supabaseAnon: process.env.VITE_SUPABASE_ANON_KEY,
  depo: await dosyaDeposu(path.join(KOK, '.odeme-yerel', 'abonelikler.json')),
}

http
  .createServer(async (q, s) => {
    try {
      const parcalar = []
      let boy = 0
      for await (const p of q) {
        boy += p.length
        if (boy > 1_000_000) return s.writeHead(413).end()
        parcalar.push(p)
      }
      const y = await odemeIstegi(new Request(`http://localhost:${PORT}${q.url}`, { method: q.method, headers: q.headers, ...(q.method === 'GET' || q.method === 'HEAD' ? {} : { body: Buffer.concat(parcalar) }) }), ortam)
      s.writeHead(y.status, Object.fromEntries(y.headers)).end(await y.text())
    } catch (e) {
      console.error('[odeme]', e.message)
      if (!s.headersSent) s.writeHead(500)
      s.end()
    }
  })
  .listen(PORT, '127.0.0.1', () => {
    console.log(`Ödeme sunucusu (TEST) http://localhost:${PORT}`)
    if (!anahtar) console.log('! STRIPE_SECRET_KEY yok: .env.local dosyasına sk_test_ anahtarını ekle (docs/ODEME.md)')
  })
