// Tanıtım çekimleri için ortak: gerçek uygulamayı yerel modda açar (gerçek hesap açılmaz), giriş yapar.
import { chromium } from 'playwright-core'
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
export const URL = process.env.URL ?? 'http://localhost:5173'

export async function ac({ width, height, dsf = 1 }) {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: !process.env.PENCERE,
    args: process.env.YAZILIM
      ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio']
      : ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--mute-audio', '--window-position=0,0', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'],
  })
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dsf, hasTouch: false })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => console.log('HATA', e.message))
  await page.goto(URL)
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await page.reload()
  await sleep(3000)
  return { browser, ctx, page }
}

export async function girisYap(page, ad = 'Ela') {
  await page.getByRole('tab', { name: 'Hesap Oluştur' }).click()
  await page.getByLabel('Takma adın').fill(ad)
  await page.locator('input[type=email]').fill('tanitim@ornek.com')
  await page.locator('input[type=password]').first().fill('Kelebek42mavi')
  await page.locator('input[type=password]').first().press('Enter')
  await page.getByRole('button', { name: /^2\. Sınıf/ }).waitFor({ timeout: 10000 })
}
export const git = (page, ekran) => page.evaluate((e) => window.__mkStore.getState().go(e), ekran)
