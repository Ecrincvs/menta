/** Tanıtım sayfasının “Neler Var?” bölümü altı ekran boyutunda; taşma arar, dört öğeye dokunur: node scripts/tanitim-neler.mjs (BOYUT=) → screenshots/giris/ */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
mkdirSync('screenshots/giris', { recursive: true })
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] }), sorun = []
for (const [w, h] of (process.env.BOYUT ?? '1440x780,1180x820,820x1180,390x844,780x360,320x568').split(',').map((x) => x.split('x').map(Number))) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 })).newPage(); p.on('pageerror', (e) => sorun.push(`${w}: ${e.message}`))
  await p.route(/\.mp4/, (r) => r.abort()); await p.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
  await p.goto('http://localhost:5173', { waitUntil: 'commit' }); const s = p.locator('section[aria-labelledby="tn-neler"]'); await s.waitFor({ timeout: 40000 }); await p.waitForTimeout(1200)
  { const kutu = await p.evaluate(() => { const d = document.querySelector('section[aria-labelledby="tn-dersler"]').getBoundingClientRect(); return Math.ceil(d.bottom) }); await p.setViewportSize({ width: w, height: Math.max(h, kutu + 4) }); await p.waitForTimeout(400); await p.screenshot({ path: `screenshots/giris/${w}.png` }); await p.setViewportSize({ width: w, height: h }) }
  for (const x of await p.evaluate(() => [...document.querySelectorAll('.mk-tn section')].slice(0, 3).flatMap((s) => [...s.querySelectorAll('button,b,h1,h2,p')]).filter((e) => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1 || e.scrollWidth > e.clientWidth + 2 }).map((e) => e.textContent.slice(0, 30)))) sorun.push(`${w}: taşıyor “${x}”`)
  for (const [ad, sekme] of [['İnteraktif Dersler', /Dersler/], ['Eğitici Oyunlar', /Oyunlar/], ['Kişisel Çalışma Planı', /Çalışma Planı/], ['Testler ve Raporlar', /Testler/]]) {
    await s.getByRole('button', { name: ad }).click(); await p.waitForTimeout(300)
    if ((await p.getByRole('tab', { name: sekme }).getAttribute('aria-selected')) !== 'true') sorun.push(`${w}: “${ad}” kendi bölümünü açmadı`)
  }
  await p.context().close()
}
await b.close(); console.log(sorun.length ? [...new Set(sorun)].join('\n') : '✓ Neler Var bölümü sorunsuz'); process.exit(sorun.length ? 1 : 0)
