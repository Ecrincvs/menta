/** Yerel betikler için ayarlar: .env.local okunur; canlı (gerçek para) anahtar kabul edilmez. */
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const env = path.join(KOK, '.env.local')
if (existsSync(env)) process.loadEnvFile(env)
export const anahtar = process.env.STRIPE_SECRET_KEY?.trim() || ''
if (anahtar && !/^(sk|rk)_test_/.test(anahtar)) {
  console.error('DURDU: STRIPE_SECRET_KEY bir test anahtarı değil. Yerelde yalnızca sk_test_ ile başlayan anahtar kullanılır.')
  process.exit(1)
}
