// Geçici: ana sayfada alt boşluk ölçümü (içeriğin altı ile alt menü/ekran altı arası)
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const TIP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const CIHAZ = [['iPad Pro 13 dik', 1024, 1366], ['iPad Pro 13 yatay', 1366, 1024], ['iPad Pro 11 dik', 834, 1194], ['iPad Pro 11 yatay', 1194, 834], ['iPad dik', 820, 1180], ['iPad mini dik', 744, 1133], ['iPad mini yatay', 1133, 744], ['iPhone 15', 393, 852], ['iPhone SE', 375, 667], ['Android', 360, 800], ['Laptop', 1366, 768], ['Masaüstü', 1920, 1080]]
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
for (const [ad, w, h] of CIHAZ) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage()
  const errs = []; p.on('pageerror', (e) => errs.push(e.message))
  await p.route('http://mc.local/**', (r) => { let f = decodeURIComponent(new URL(r.request().url()).pathname); if (f === '/') f = '/index.html'; const yol = path.join('dist', f); if (!fs.existsSync(yol) || fs.statSync(yol).isDirectory()) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, contentType: TIP[path.extname(yol)] ?? 'application/octet-stream', body: fs.readFileSync(yol) }) })
  await p.goto('http://mc.local/')
  await p.evaluate(() => localStorage.setItem('minik-kasifler-v1', JSON.stringify({ state: { grade: 4, nickname: 'Ecrin' }, version: 0 })))
  await p.reload(); await sleep(2000)
  await p.locator('form button[type=submit]').click(); await sleep(1700)
  const m = await p.evaluate(() => {
    const main = document.querySelector('main'); const nav = [...document.querySelectorAll('nav[aria-label="Ana menü"]')].find((n) => n.getBoundingClientRect().height > 0 && n.getBoundingClientRect().top > innerHeight / 2)
    const sinir = nav ? nav.getBoundingClientRect().top : innerHeight
    let alt = 0
    for (const e of main.querySelectorAll('button, section, img')) { const r = e.getBoundingClientRect(); if (r.width > 40 && r.height > 20) alt = Math.max(alt, r.bottom) }
    return { bos: Math.round(sinir - alt), kay: main.scrollHeight - main.clientHeight, yan: !!document.querySelector('aside') && document.querySelector('aside').getBoundingClientRect().width > 0 }
  })
  console.log(`${ad.padEnd(18)} ${w}×${h} | düzen: ${m.yan ? 'yan menü' : 'alt menü'} | alt boşluk: ${m.bos} px | kaydırma: ${m.kay} px | hata: ${errs.length}`)
  if (process.argv[3]?.split(',').includes(ad.split(' ').slice(-1)[0] + w)) await p.screenshot({ path: `${process.argv[2]}/b-${w}x${h}.png` })
}
await b.close()
