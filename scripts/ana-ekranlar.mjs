/** Ana sayfa altı ekran boyutunda (öğrenci; 1440'ta öğretmen de): taşma, çakışma ve küçük düğme arar (dev sunucusu açıkken): node scripts/ana-ekranlar.mjs · BOYUT=390x844 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = 'screenshots/ana'; fs.mkdirSync(OUT, { recursive: true })
const BOY = (process.env.BOYUT ?? '1440x900,1180x820,820x1180,390x844,780x360,320x568').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' }), sorun = []
for (const [w, h] of BOY) {
  for (const f of fs.readdirSync(OUT)) if (f.startsWith(`${w}-`)) fs.rmSync(`${OUT}/${f}`) // eski görüntü kalmasın
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 })).newPage(); p.setDefaultTimeout(20000)
  p.on('pageerror', (e) => sorun.push(`${w} ${e.message}`)); await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto('http://localhost:5173', { waitUntil: 'commit' }); await p.evaluate(() => localStorage.setItem('mk-yerel-mod', '1')); await p.reload({ waitUntil: 'commit' })
  await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  for (const rol of w === 1440 ? ['ogrenci', 'ogretmen'] : ['ogrenci']) {
    await p.evaluate((rol) => { window.__mkStore.setState((x) => ({ grade: 3, rol, oturum: true, nickname: 'Ela', settings: { ...x.settings, voice: false, sfx: false } })); window.__mkStore.getState().go({ name: 'panel', sekme: 'ana' }) }, rol)
    await p.getByRole('button', { name: 'Yarışma Modu' }).waitFor(); await p.waitForTimeout(1200)
    await p.screenshot({ path: `${OUT}/${w}-${rol}-1.png` })
    for (const m of await p.evaluate((rolOgr) => [...document.querySelectorAll('main :is(button,h2,p,span)')].flatMap((e) => {
      const k = e.getBoundingClientRect(), r = []; if (!k.width) return r
      if (k.right > innerWidth + 1 || k.left < -1) r.push('ekrandan taşıyor')
      if (e.tagName === 'BUTTON') { if (k.height < 43.5 && rolOgr && !/Çiçeğim/.test(e.ariaLabel ?? '')) r.push('küçük düğme'); if (e.scrollWidth > e.clientWidth + 2) r.push('yazı sığmıyor') }
      const s = e.closest('section'); if (s && k.right > s.getBoundingClientRect().right + 1) r.push('kutudan taşıyor')
      return r.map((x) => `${x}: "${(e.getAttribute('aria-label') ?? e.textContent).slice(0, 40)}"`)
    }), rol === 'ogrenci')) sorun.push(`${w} ${rol}: ${m}`)
    const kay = await p.evaluate(() => { const m = document.querySelector('main'); m.scrollTo(0, 1e5); return m.scrollTop })
    if (kay > 4) { await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/${w}-${rol}-2.png` }) }
  }
  // düğmeler gerçekten doğru yere gidiyor mu?
  const ana = () => p.evaluate(() => { window.__mkStore.setState({ rol: 'ogrenci' }); window.__mkStore.getState().go({ name: 'panel', sekme: 'ana' }) })
  for (const [ad, ekran] of [['Türkçe', /^(?!panel)/], ['Matematik', /^(?!panel)/], ['Yarışma Modu', /yarisma/], [/^Soru Kutusu/, /soru-kutusu/], [/rozetini kazan/, /hazine/]]) {
    await ana(); await p.waitForTimeout(500); await p.getByRole('button', typeof ad === 'string' ? { name: ad, exact: true } : { name: ad }).first().click(); await p.waitForTimeout(250)
    const e = await p.evaluate(() => window.__mkStore.getState().screen.name); if (!ekran.test(e)) sorun.push(`${w} ${ad} → ${e}`)
  }
  await ana(); await p.waitForTimeout(500); await p.getByRole('button', { name: 'Keşif ve Tarih, 4. sınıfta açılır' }).click(); await p.getByText('dersi 4. sınıfta başlıyor').waitFor()
  await p.context().close()
}
await b.close(); console.log(sorun.length ? [...new Set(sorun)].join('\n') : '✓ Ana sayfa sorunsuz'); process.exit(sorun.length ? 1 : 0)
