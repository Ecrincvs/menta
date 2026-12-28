/** Canlı giriş sahnesini izler (dev sunucusu açıkken): node scripts/giris-canli.mjs — kareler screenshots/giris/, akıcılık, göz/ağız durumları, panel kullanımı, sakin mod (BOYUT=1440x860) */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = 'screenshots/giris'; fs.mkdirSync(OUT, { recursive: true })
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
const ac = async (w, h, ek = {}) => {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, ...ek })).newPage()
  p.on('pageerror', (e) => sorun.push(`${w}x${h} ${e.message}`)); p.on('console', (m) => m.type() === 'error' && sorun.push(`${w}x${h} [konsol] ${m.text().slice(0, 140)}`))
  await p.goto(process.env.URL ?? 'http://localhost:5173', { waitUntil: 'commit' }); await p.locator('.mk-cs').waitFor({ timeout: 30000 }); return p
}
for (const [w, h] of (process.env.BOYUT ?? '1440x860,1920x1080,1024x768,820x1180,390x844,844x390').split(',').map((x) => x.split('x').map(Number))) {
  const p = await ac(w, h)
  await p.screenshot({ path: `${OUT}/canli-${w}-ilk.png` })
  await p.waitForFunction(() => document.querySelector('[data-k="goz"]').style.opacity === '1', null, { timeout: 8000 }); await p.waitForTimeout(1500)
  if (w === 1440) {
    // 12 sn boyunca: kare hızı + görülen hâller; gözler hep birlikte kapanmalı
    const r = await p.evaluate(() => new Promise((ok) => {
      const s = (k) => [...document.querySelectorAll(`[data-k="${k}"]`)], g = s('goz'), ir = s('iris'), a = s('agiz-acik')[0], bas = s('bas')[0], t0 = performance.now()
      let n = 0, son = t0, enUzun = 0, kirp = 0, once = '1', ayri = 0; const bak = new Set(), ag = new Set(), eg = new Set()
      const f = (t) => { n++; enUzun = Math.max(enUzun, t - son); son = t; if (g[0].style.opacity !== g[1].style.opacity) ayri++; if (once === '1' && g[0].style.opacity === '0') kirp++; once = g[0].style.opacity; bak.add(ir[0].style.transform); ag.add(a.style.opacity); eg.add(bas.style.transform)
        if (t - t0 < 12000) requestAnimationFrame(f); else ok({ kareHizi: Math.round((n / (t - t0)) * 1000), enUzunKare: Math.round(enUzun), kirpma: kirp, ayriKapanan: ayri, bakis: bak.size, agiz: ag.size, basEgme: eg.size }) }
      requestAnimationFrame(f)
    })); console.log(r); if (!r.kirpma || r.ayriKapanan) sorun.push('göz kırpma')
    for (let i = 0; i < 5; i++) { await p.screenshot({ path: `${OUT}/canli-an-${i}.png` }); await p.waitForTimeout(1900) }
  }
  await p.screenshot({ path: `${OUT}/canli-${w}.png` })
  // panel kullanılabilir: alanlar yazılır, sekme değişir, sahne tıklamayı yutmaz
  await p.getByRole('button', { name: 'Giriş Yap' }).click(); await p.getByLabel('E-posta adresi').fill('deneme@ornek.com'); await p.getByRole('button', { name: 'Kapat', exact: true }).click(); await p.getByRole('button', { name: 'Ücretsiz Başla' }).first().click(); await p.getByRole('button', { name: 'Öğrenci: Üye Ol' }).click(); await p.getByLabel('Çocuğun takma adı').click(); await p.waitForTimeout(250)
  await p.screenshot({ path: `${OUT}/canli-odak${w === 1440 ? "" : "-" + w}.png` })
  const t = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (t > 0) sorun.push(`${w} taşma ${t}`)
  await p.context().close()
}
const s = await ac(1440, 860, { reducedMotion: 'reduce' }); await s.waitForTimeout(700)
const hareket = await s.evaluate(() => document.getAnimations().filter((x) => x.playState === 'running').length); if (hareket) sorun.push(`azaltılmış harekette ${hareket} animasyon`)
await s.screenshot({ path: `${OUT}/canli-sakin.png` })
await b.close(); console.log(sorun.length ? sorun.join('\n') : '✓ sorun yok'); process.exit(sorun.length ? 1 : 0)
