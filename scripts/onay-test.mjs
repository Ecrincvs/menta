/** Hesap açarken Gizlilik ve KVKK onayı: işaretsizken istek gitmez, işaretlenince onay tarihi hesaba yazılır.
 *  Sunucunun cevaplarını test verir (canlıya istek gitmez). Dev sunucusu açıkken: ADRES=http://localhost:5173 node scripts/onay-test.mjs */
import { chromium } from 'playwright-core'
const ADRES = process.env.ADRES ?? 'http://localhost:5173', OUT = process.env.OUT
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
let hata = 0
const esit = (ad, a, x) => { const iyi = a === x; if (!iyi) hata++; console.log(`${iyi ? '✓' : '✗'} ${ad}${iyi ? '' : ` (${a})`}`) }
for (const [w, h, rol] of [[1440, 860, 'Öğrenciyim'], [1024, 768, 'Öğretmenim'], [820, 1180, 'Öğrenciyim'], [390, 844, 'Öğrenciyim'], [844, 390, 'Öğrenciyim'], [320, 568, 'Öğrenciyim']]) {
  const c = await b.newContext({ viewport: { width: w, height: h } }); const kayit = []
  await c.route(/supabase\.co/, (r) => {
    const q = r.request(); if (q.url().includes('/signup') && q.method() === 'POST') kayit.push(q.postDataJSON())
    return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, contentType: 'application/json', body: JSON.stringify({ id: 'x', email: 'veli@ornek-okul.com', identities: [{ id: 'x' }], user_metadata: {} }) })
  })
  const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', (e) => { hata++; console.log('HATA', e.message) })
  await p.goto(ADRES); await p.getByRole('tab', { name: 'Hesap Oluştur' }).click(); await p.getByRole('radio', { name: rol }).click()
  const kutu = p.getByLabel('Gizlilik ve KVKK onayı')
  await p.getByLabel('Takma adın').fill('Deneme'); await p.getByLabel('E-posta adresi').fill('veli@ornek-okul.com')
  esit(`${w}x${h} kutu baştan işaretsiz`, await kutu.isChecked(), false)
  await p.waitForTimeout(700); if (OUT) await p.screenshot({ path: `${OUT}/on${w}.png` })
  await p.getByRole('button', { name: 'Kod Gönder' }).click(); await p.getByText(/kutuyu işaretle/).waitFor(); esit('işaretsizken istek gitmedi', kayit.length, 0)
  await p.getByRole('button', { name: 'Gizlilik ve KVKK metnini' }).click(); await p.getByText('Son güncelleme').waitFor(); await p.getByRole('button', { name: 'Kapat' }).last().click()
  await kutu.check(); await p.getByRole('button', { name: 'Kod Gönder' }).click(); await p.getByLabel('E-postana gelen 6 haneli kod').waitFor()
  esit('onay tarihi hesaba yazıldı', !!kayit[0]?.data?.kvkk_onay?.an, true); await c.close()
}
await b.close(); process.exit(hata ? 1 : 0)
