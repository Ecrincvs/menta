/** Billing bağlantısını doğrular (yalnızca okur): node scripts/odeme/billing-kontrol.mjs */
import { loadEnv } from 'vite'
import { billingIstemcisi, fiyatFarklari } from './billing.mjs'

const env = loadEnv('development', process.cwd(), 'BILLING_')
const billing = billingIstemcisi(env, { timeoutMs: 10000 })
const kim = await billing.apiClients.me()
const sorun = []
if (kim.environment !== 'test') sorun.push(`ortam test değil: ${kim.environment}`)
if (!kim.applicationIds.includes(env.BILLING_APP_ID)) sorun.push('BILLING_APP_ID bu istemcinin uygulaması değil')
const gerek = ['customers:write', 'checkouts:write', 'subscriptions:read', 'subscription_cancellations:write', 'payment_instruments:write']
const eksik = gerek.filter((y) => !kim.effectiveScopes.includes(y))
const planlar = await billing.subscriptions.plansFor(env.BILLING_APP_ID)
sorun.push(...fiyatFarklari(planlar))
for (const p of planlar) console.log(`${p.code}: ${Number(p.amount.amountMinor) / 100} ${p.amount.currency} / ${p.interval}`)
console.log(eksik.length ? `Eksik yetki: ${eksik.join(', ')}` : 'Yetkiler tamam')
console.log(sorun.length ? `SORUN:\n${sorun.join('\n')}` : 'Billing bağlantısı ve fiyatlar doğru')
process.exitCode = sorun.length ? 1 : 0
