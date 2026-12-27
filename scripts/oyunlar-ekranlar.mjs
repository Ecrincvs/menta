/** Oyunlar sekmesi: her ekran boyutunda iki arkadaş sekmesini, arama ve görünüm düğmesini dener; taşma ya da hata varsa başarısız olur.
 *  Dev sunucusu açıkken: node scripts/oyunlar-ekranlar.mjs  (BOYUT=1610x977,390x844) → screenshots/oyunlar/ */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
mkdirSync('screenshots/oyunlar', { recursive: true })
const boyutlar = (process.env.BOYUT ?? '1920x1080,1610x977,1280x640,1024x768,820x1180,390x844,320x568,844x390').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
const gez = async ([w, h]) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1100 })
  await c.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
  const p = await c.newPage(); p.setDefaultTimeout(12000)
  p.on('pageerror', (e) => sorun.push(`${w}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && sorun.push(`${w}: ${m.text().slice(0, 200)}`))
  const st = (y) => p.evaluate((x) => window.__mkStore.setState(x), y)
  const cek = async (ad, bekle = 500) => {
    await p.waitForTimeout(bekle); await p.screenshot({ path: `screenshots/oyunlar/${w}-${ad}.png` })
    const t = await p.evaluate(() => {
      const out = [], main = document.querySelector('main')
      if (document.documentElement.scrollWidth > innerWidth + 1) out.push('sayfa yana taşıyor')
      if (main && main.scrollWidth > main.clientWidth + 1) out.push('bölüm yana taşıyor')
      for (const x of document.querySelectorAll('main button')) {
        const r = x.getBoundingClientRect(); if (!r.width) continue
        const ad = (x.getAttribute('aria-label') || x.innerText).replace(/\s+/g, ' ').slice(0, 26)
        if (r.right > innerWidth + 1 || r.left < -1) out.push(`“${ad}” ekran dışında`)
        else if (x.scrollWidth > x.clientWidth + 2 && getComputedStyle(x).overflow !== 'visible') out.push(`“${ad}” yazısı sığmıyor`)
      }
      // davet/yarışma kartında yazı resmin altına girmesin
      for (const k of document.querySelectorAll('main button:has(img[src*="zarf"]), main button:has(img[src*="kupa"])')) {
        const i = k.querySelector('img').getBoundingClientRect()
        for (const s of k.querySelectorAll('span span')) { const g = document.createRange(); g.selectNodeContents(s); for (const r of g.getClientRects()) if (r.right > i.left + i.width * 0.12 && r.bottom > i.top && r.top < i.bottom) out.push(`“${s.textContent.slice(0, 20)}” resme giriyor`) }
      }
      return [...new Set(out)]
    })
    t.forEach((x) => sorun.push(`${w}×${h} ${ad}: ${x}`))
  }
  try {
    await p.goto(process.env.URL ?? 'http://localhost:5173'); await p.waitForFunction(() => window.__mkStore); await p.waitForTimeout(500)
    await st({ grade: 2, nickname: 'Ada', oturum: true, rol: 'ogrenci', history: [], arkadaslar: [], gelenIstekler: ['Maceracı', 'Uzay Kaşifi', 'Meraklı'], rovans: [], screen: { name: 'panel' } })
    await p.getByRole('button', { name: /^Oyunlar/ }).filter({ visible: true }).first().click()
    await p.getByRole('tab', { name: 'Arkadaşlık istekleri: 3 yeni' }).waitFor(); await cek('istek', 900)
    await p.locator('main').evaluate((m) => { const k = [m, ...m.querySelectorAll('*')].find((x) => x.scrollHeight > x.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(x).overflowY)); if (k) k.scrollTop = 99999 }); await cek('istek-alt')
    if (await p.locator('main img[src*="bust"]').count()) throw new Error('eski karakter yüzü görünüyor')
    await p.getByRole('button', { name: 'Maceracı: isteği kabul et' }).click(); await p.getByRole('button', { name: 'Meraklı: isteği reddet' }).click()
    const s = await p.evaluate(() => { const x = window.__mkStore.getState(); return [x.arkadaslar.join(), x.gelenIstekler.join()] })
    if (s[0] !== 'Maceracı' || s[1] !== 'Uzay Kaşifi') throw new Error(`istekler: ${s}`)
    await p.getByRole('tab', { name: 'Arkadaşlarım' }).click(); await p.getByRole('button', { name: 'Maceracı ile oyna' }).waitFor(); await cek('arkadas')
    await p.getByLabel('Arkadaşını ara').fill('uzay'); if ((await p.getByRole('button', { name: /profilini aç/ }).count()) !== 1) throw new Error('arama çalışmıyor')
    await p.getByRole('button', { name: 'Uzay Kaşifi profilini aç' }).click(); await p.getByRole('dialog').waitFor(); await cek('profil'); await p.getByRole('dialog').getByRole('button', { name: 'Kapat' }).click()
    if (w >= 480) { await p.getByRole('radio', { name: 'Liste' }).click(); await cek('liste') }
    await p.getByRole('button', { name: /^Satranç/ }).click(); await p.waitForFunction(() => window.__mkStore.getState().screen.name === 'mola')
  } catch (e) { sorun.push(`${w}×${h}: ${String(e.message).split('\n').slice(0, 3).join(' ')}`); await p.screenshot({ path: `screenshots/oyunlar/${w}-HATA.png` }).catch(() => {}) } finally { await c.close(); console.log(`• ${w}×${h}`) }
}
await Promise.all([0, 1, 2].map(async () => { while (boyutlar.length) await gez(boyutlar.shift()) }))
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 5000))])
if (sorun.length) { console.log([...new Set(sorun)].join('\n')); process.exit(1) }
console.log('✓ sorun yok'); process.exit(0)
