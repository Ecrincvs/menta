// yayın derlemesini Safari motorunda gezer: misafir → Menta Lab → kartlar
// node scripts/lab-safari.mjs <çıktı klasörü> <ek> <GxY> <baş> <son>   (URL=adres, NO=6,7 yalnız o sıradakiler; WebKit gerekir: npx playwright-core install webkit)
import { createRequire } from 'node:module'
const { webkit } = createRequire(import.meta.url)('playwright-core')
const [S, ek, boy, bas, son] = process.argv.slice(2), [w, h] = boy.split('x').map(Number)
const L = 'fasulye,yuzme,renkler,besinler,trafik,gizemli-kutu,mevsimler,geri-donusum,pusula,dogal-yapay,tatlar,itme-cekme,haller,bardak-telefon,golge,miknatis,surtunme,besin-testi,devre,dunya'.split(',')
const b = await webkit.launch(), p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, serviceWorkers: 'block' })).newPage()
p.setDefaultTimeout(15000); p.on('pageerror', (e) => console.log('HATA', e.message))
await p.goto(process.env.URL ?? 'http://localhost:5183/', { waitUntil: 'commit' })
await p.getByRole('button', { name: 'Giriş Yap' }).click(); await p.getByRole('button', { name: /Misafir olarak dene/ }).click(); await p.getByRole('button', { name: /^4\. Sınıf/ }).click()
await p.getByRole('button', { name: 'Menta Lab' }).filter({ visible: true }).first().click()
for (const i of process.env.NO ? process.env.NO.split(",").map(Number) : Array.from({ length: son - bas }, (_, k) => +bas + k)) {
  const kart = p.getByRole('button', { name: /, \d\. sınıf/ }).nth(i)
  await kart.click(); await p.locator('.order-3').first().waitFor(); await p.waitForLoadState('networkidle').catch(() => {}); await p.waitForTimeout(700)
  const kirp = await p.evaluate(() => { const o = []; document.querySelectorAll('.order-3 svg, .order-3 img').forEach((e) => { const k = e.closest('.order-3').getBoundingClientRect(), r = e.getBoundingClientRect(); if (r.bottom > k.bottom + 6 && r.height < k.height * 1.6 && r.width) o.push((e.getAttribute('aria-label') ?? e.getAttribute('src') ?? 'svg') + ' ' + Math.round(r.bottom - k.bottom)) }); const c = document.querySelector('.overflow-y-auto'); return { o, asagi: c.scrollHeight - c.clientHeight } })
  if (kirp.o.length || kirp.asagi > 2) console.log(L[i], boy, JSON.stringify(kirp))
  await p.screenshot({ path: `${S}/wk-${ek}-${L[i]}-${boy}.png` })
  await p.getByRole('button', { name: 'Deneyden çık' }).filter({ visible: true }).first().click()
}
await b.close(); console.log('bitti', bas, son)
