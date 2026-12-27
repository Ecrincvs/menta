/**
 * Hesaptan çıkınca oturum gerçekten kapanıyor mu? Dev sunucusu açıkken: node scripts/cikis-test.mjs
 * Sahte öğretmen oturumu kullanılır; sunucunun cevaplarını test verir (canlıya istek gitmez).
 * Çıkışta internet kopuk/yavaşken sayfa yenilenince şifresiz içeri alınmamalı.
 */
import { existsSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
const ref = new URL(readFileSync(existsSync('.env.local') ? '.env.local' : '.env.production', 'utf8').match(/^VITE_SUPABASE_URL=["']?([^"'\s]+)/m)[1]).hostname.split('.')[0]
const ADRES = process.env.ADRES ?? 'http://localhost:5173'
const ROL = process.env.ROL ?? 'ogretmen'
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const son = Math.floor(Date.now() / 1000) + 3600
const user = { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'ogretmen@ornek-okul.com', email_confirmed_at: '2026-01-01T00:00:00Z', user_metadata: { rol: ROL }, app_metadata: {} }
const oturum = { access_token: `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: user.id, exp: son, role: 'authenticated' })}.imza`, refresh_token: 'sahte', token_type: 'bearer', expires_in: 3600, expires_at: son, user }
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
let hata = 0
await Promise.all(['kopuk', 'yavas'].map(async (ag) => {
  const c = await b.newContext({ viewport: { width: 1280, height: 720 } })
  let kesik = false
  const baslik = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
  await c.route(/supabase\.co/, (r) => {
    if (kesik) return ag === 'kopuk' ? r.abort() : new Promise(() => {})
    const u = r.request().url()
    return r.fulfill({ status: 200, headers: baslik, contentType: 'application/json', body: u.includes('/token') ? JSON.stringify(oturum) : u.includes('/auth/v1/user') ? JSON.stringify(user) : u.includes('/auth/') ? '{}' : '[]' })
  })
  const p = await c.newPage()
  const durum = () => p.evaluate(() => { const s = window.__mkStore.getState(); return `${s.screen.name}, oturum ${s.oturum ? 'açık' : 'kapalı'}` })
  const bekle = (ms) => p.waitForTimeout(ms)
  await p.goto(ADRES)
  await p.waitForFunction(() => window.__mkStore)
  await p.evaluate(([k, o]) => { localStorage.setItem(k, JSON.stringify(o)); window.__mkStore.setState({ grade: 2, rol: 'ogretmen', oturum: true, screen: { name: 'panel' } }) }, [`sb-${ref}-auth-token`, oturum])
  await p.reload(); await p.waitForFunction(() => window.__mkStore); await bekle(2500)
  const once = await durum()
  kesik = true
  await p.evaluate(async () => {
    const m = await import('/src/components/SettingsDialog.tsx')
    if (m.hesaptanCik) return m.hesaptanCik()
    void (await import('/src/bulut/hesap.ts')).cikisYap() // eski sürüm: çıkış düğmesinin yaptığı
    window.__mkStore.setState({ oturum: false, screen: { name: 'giris' }, history: [] })
  })
  await bekle(300)
  const cikinca = await durum()
  kesik = false
  await p.reload(); await p.waitForFunction(() => window.__mkStore); await bekle(4000)
  const sonra = await durum()
  const iyi = once.includes('açık') && cikinca.startsWith('giris') && sonra === 'giris, oturum kapalı'
  if (!iyi) hata++
  console.log(`${iyi ? '✓' : '✗'} internet ${ag}: önce ${once} → çıkınca ${cikinca} → yenileyince ${sonra}`)
  await c.close()
}))
// “Beni hatırla”: işaretsizse tarayıcı kapanınca (süresiz çerez silinir) şifre istenir; işaretliyse hesap açık kalır
await Promise.all([true, false].map(async (hatirla) => {
  const c = await b.newContext({ viewport: { width: 1280, height: 720 } })
  const baslik = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
  await c.route(/supabase\.co/, (r) => { const u = r.request().url(); return r.fulfill({ status: 200, headers: baslik, contentType: 'application/json', body: u.includes('/token') ? JSON.stringify(oturum) : u.includes('/auth/v1/user') ? JSON.stringify(user) : u.includes('/auth/') ? '{}' : '[]' }) })
  const p = await c.newPage()
  const acik = async () => { await p.waitForFunction(() => window.__mkStore); await p.waitForTimeout(3000); return p.evaluate(() => window.__mkStore.getState().oturum) }
  await p.goto(ADRES)
  await p.getByRole('button', { name: 'Giriş Yap' }).click(); await p.getByPlaceholder('E-posta adresi').fill(user.email); await p.getByPlaceholder('Şifre', { exact: true }).fill('deneme1234')
  await p.getByRole('checkbox', { name: 'Beni hatırla' }).setChecked(hatirla)
  await p.getByRole('button', { name: /^Giriş Yap/ }).click()
  await p.waitForFunction(() => window.__mkStore.getState().oturum)
  await p.reload(); const yenileyince = await acik()
  await c.clearCookies(); await p.reload(); const kapatinca = await acik()
  const iyi = yenileyince && kapatinca === hatirla
  if (!iyi) hata++
  console.log(`${iyi ? '✓' : '✗'} beni hatırla ${hatirla ? 'işaretli' : 'işaretsiz'}: sayfa yenilenince ${yenileyince ? 'açık' : 'kapalı'}, tarayıcı kapanınca ${kapatinca ? 'açık' : 'kapalı'}`)
  await c.close()
}))
await b.close()
process.exit(hata ? 1 : 0)
