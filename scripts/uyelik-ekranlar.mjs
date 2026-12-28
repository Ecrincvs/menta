/** “MentaDers Ailesine Katıl” sayfası, dört üyelik formu ve giriş penceresi: yedi ekran boyutunda taşma ve düğme boyu denetimi (dev sunucusu açıkken; form gönderilmez). BOYUT=1440x900,… */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = 'screenshots/uyelik'; fs.mkdirSync(OUT, { recursive: true })
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] }), sorun = []
for (const o of (process.env.BOYUT ?? '1721x914,1440x900,1024x768,820x1180,780x360,390x844,320x568').split(',')) {
  const [w, h] = o.split('x').map(Number), p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w > 700 ? 1 : 2 })).newPage()
  p.on('pageerror', (e) => sorun.push(`${o}: ${e.message}`)); await p.route(/supabase\.co\//, (r) => r.abort())
  const bak = async (ad, tam = false) => {
    await p.waitForTimeout(900); const kap = p.locator('.overflow-y-auto').last()
    if (tam) { const y = await kap.evaluate((e) => e.scrollHeight); await p.setViewportSize({ width: w, height: Math.max(h, y) }); await p.waitForTimeout(350) }
    await p.screenshot({ path: `${OUT}/${w}-${ad}.png` }); if (tam) await p.setViewportSize({ width: w, height: h })
    for (const m of await kap.evaluate((k) => [...k.querySelectorAll('button,h1,h2,p,li,label')].flatMap((e) => { const r = e.getBoundingClientRect(), y = (e.getAttribute('aria-label') ?? e.textContent).slice(0, 30); if (!r.width) return []; const s = []; if (r.right > innerWidth + 1 || r.left < -1) s.push('taşıyor: ' + y); if (e.tagName === 'BUTTON' && !/KVKK metnini/.test(y) && r.height < 43.5) s.push(`kısa düğme ${Math.round(r.height)}: ${y}`); if (e.scrollWidth > e.clientWidth + 2 && e.tagName === 'BUTTON') s.push('yazı sığmıyor: ' + y); return s }))) sorun.push(`${o} ${ad} ${m}`)
  }
  await p.goto(process.env.URL ?? 'http://localhost:5173', { timeout: 40000 }); await p.waitForFunction(() => window.__mkStore)
  await p.evaluate(() => window.__mkStore.setState({ oturum: false, screen: { name: 'giris', yeni: true } })); await p.reload(); await p.waitForFunction(() => window.__mkStore); await p.waitForTimeout(900)
  await p.getByRole('button', { name: /^(Ücretsiz Başla|Hemen Üye Ol)$/ }).first().click(); await bak('turler'); await bak('turler-tam', true)
  for (const t of ['Öğrenci', 'Öğretmen', 'Veli', 'Sınıf Üyeliği']) { await p.getByRole('button', { name: `${t}: Üye Ol` }).click(); await bak(`form-${{ Ö: t[4] === 'n' ? 'ogrenci' : 'ogretmen', V: 'veli', S: 'sinif' }[t[0]]}`, true); await p.getByRole('button', { name: 'Üyelik türleri' }).click(); await p.waitForTimeout(200) }
  await p.getByRole('button', { name: 'Üye Girişi' }).click(); await bak('giris'); await p.close()
}
await b.close(); console.log(sorun.length ? [...new Set(sorun)].join('\n') : '✓ Üyelik sayfası sorunsuz'); process.exit(sorun.length ? 1 : 0)
