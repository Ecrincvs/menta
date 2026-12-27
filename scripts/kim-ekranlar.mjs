/** “Kim giriyor?” ekranı: dokuz ekran boyutunda taşma denetimi (dev sunucusu açıkken; yerel mod, canlıya istek gitmez) */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
fs.mkdirSync('screenshots/kim', { recursive: true })
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
let sorun = 0
const p = await (await b.newContext()).newPage()
// node_modules başka klasöre bağlıysa Vite yazı tiplerini vermez: dosyadan okunur
await p.route(/\/@fs\/.*\.woff2?/, (r) => { const f = decodeURIComponent(new URL(r.request().url()).pathname.slice(5)); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } }) : r.continue() })
await p.goto(process.env.URL ?? 'http://localhost:5173', { timeout: 40000 }); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') }); await p.reload(); await p.waitForFunction(() => window.__mkStore)
await p.evaluate(() => window.__mkStore.setState({ nickname: 'Prenses Zeynep1', grade: 2, oturum: true, screen: { name: 'kim' } }))
for (const [w, h] of [[320, 568], [390, 844], [844, 390], [667, 375], [820, 1180], [1024, 768], [1366, 650], [1697, 927], [1920, 1080]]) {
  await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(700); await p.screenshot({ path: `screenshots/kim/${w}x${h}.png` })
  const t = await p.evaluate(() => { const e = document.querySelector('main').parentElement; return [e.scrollWidth - e.clientWidth, e.scrollHeight - e.clientHeight] })
  if (t[0] > 1 || t[1] > 1) sorun++; console.log(`${w}x${h}`, t[0] > 1 || t[1] > 1 ? `✗ taşma ${t}` : '✓')
}
await b.close(); process.exit(sorun ? 1 : 0)
