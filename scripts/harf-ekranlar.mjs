/** 1. sınıf harf sayfası: bütün harfler açık, istenen harften başlanır (dev sunucusu açıkken; BOYUT=, URL=) */
import { chromium } from 'playwright-core'
const boyutlar = (process.env.BOYUT ?? '1440x860,820x1180,390x844,320x568,844x390').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
let kotu = 0; const bak = (ok, ad) => { console.log(ok ? '•' : '✗', ad); if (!ok) kotu++ }
for (const [w, h] of boyutlar) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); p.setDefaultTimeout(20000); p.on('pageerror', (e) => bak(false, `${w} ${e.message}`))
  await p.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
  await p.goto(process.env.URL ?? 'http://localhost:5173', { timeout: 60000 }); await p.waitForFunction(() => window.__mkStore)
  await p.evaluate(() => window.__mkStore.setState({ oturum: true, grade: 1, screen: { name: 'okuma-yazma' }, history: [] }))
  await p.getByRole('button', { name: 'j durağı', exact: true }).waitFor(); await p.waitForTimeout(1500)
  bak((await p.getByRole('button', { name: /durağı/ }).count()) === 29, `${w}×${h} 29 harf var`); bak((await p.getByRole('button', { name: /kilitli/ }).count()) === 0, `${w}×${h} kilit yok`)
  bak(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w}×${h} taşma yok`)
  await p.screenshot({ path: `screenshots/harf-${w}x${h}.png` })
  await p.getByRole('button', { name: 'j durağı', exact: true }).click(); await p.waitForFunction(() => window.__mkStore.getState().screen.name === 'harf')
  const s = await p.evaluate(() => { const st = window.__mkStore.getState(); st.checkBadges(); return { harf: st.screen.letter, rozet: Object.keys(window.__mkStore.getState().badges ?? {}).filter((x) => x.startsWith('harf-')) } })
  bak(s.harf === 'j' && !s.rozet.length, `${w}×${h} son harf açıldı, hazır rozet yok ${JSON.stringify(s)}`)
  await p.context().close()
}
await b.close(); console.log(kotu ? `✗ ${kotu} sorun` : '✓ sorun yok'); process.exit(kotu ? 1 : 0)
