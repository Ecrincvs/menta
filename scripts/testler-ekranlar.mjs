/** Testler sayfası (menü) altı ekran boyutunda; taşma arar (dev sunucusu açıkken): node scripts/testler-ekranlar.mjs · BOYUT=390x844 · SINIF=3 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = 'screenshots/testler', G = Number(process.env.SINIF ?? 3); fs.mkdirSync(OUT, { recursive: true })
const BOY = (process.env.BOYUT ?? '1440x900,1180x820,820x1180,390x844,780x360,320x568').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' }), sorun = []
for (const [w, h] of BOY) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w > 1000 ? 1.5 : 2 })).newPage(); p.setDefaultTimeout(20000)
  p.on('pageerror', (e) => sorun.push(`${w} ${e.message}`)); await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto('http://localhost:5173', { waitUntil: 'commit' }); await p.evaluate(() => localStorage.setItem('mk-yerel-mod', '1')); await p.reload({ waitUntil: 'commit' })
  await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  const kur = (rol) => p.evaluate(async ([g, rol]) => { const K = Object.fromEntries((await import('/src/tarama/kayit.ts').then((m) => m.uniteYukle(`tr${g}`, 't1'))).testler[0].map((x) => [x.konu, [1, 3]])), t = {}, k = { tarih: new Date().toISOString(), dogru: 12, yanlis: 2, bos: 1, sn: 300, konular: K, enIyi: 12, kez: 1 }; for (const a of ['t1-1', 't1-2', 't1-3', 't2-1', 't2-2', 't3-1']) t[`tr${g}-${a}`] = k; window.__mkStore.setState((x) => ({ grade: g, rol, oturum: true, nickname: 'Ela', taramalar: t, settings: { ...x.settings, voice: false, sfx: false } })); window.__mkStore.getState().go({ name: 'panel', sekme: 'testler' }) }, [G, rol])
  await kur('ogrenci')
  const bak = async (ad) => {
    await p.waitForTimeout(800); await p.waitForFunction(() => [...document.querySelectorAll('[aria-label=Testler] img')].every((i) => i.complete && i.naturalWidth), null, { timeout: 8000 }).catch(() => sorun.push(`${w} ${ad}: resim yüklenmedi`)); await p.screenshot({ path: `${OUT}/${w}-${ad}.png`, fullPage: false })
    for (const m of await p.evaluate(() => [...document.querySelectorAll('[aria-label=Testler] :is(button,h1,h2,h3,p,span,label),[role=dialog] :is(button,h2,span)')].flatMap((e) => { const k = e.getBoundingClientRect(); if (!k.width) return []; const r = []; if (k.right > innerWidth + 1 || k.left < -1) r.push('taşıyor'); if (e.tagName === 'BUTTON' && k.height < 43.5) r.push('küçük düğme'); if (e.tagName === 'BUTTON' && e.scrollWidth > e.clientWidth + 2) r.push('sığmıyor'); const s = e.closest('article'); if (s && k.right > s.getBoundingClientRect().right) r.push('karttan taşıyor'); return r.map((x) => `${x}: "${e.textContent.slice(0, 40)}"`) }))) sorun.push(`${w} ${ad}: ${m}`)
  }
  await bak('1-tumu')
  await p.evaluate(() => { const m = document.querySelector('[aria-label=Testler]').closest('main'); m.scrollTop = m.scrollHeight }); await bak('7-alt'); await p.evaluate(() => { document.querySelector('[aria-label=Testler]').closest('main').scrollTop = 0 })
  await p.getByRole('button', { name: 'Türkçe testlerinin tümünü gör' }).click(); await bak('2-ders')
  await p.getByRole('button', { name: /^1\. .*testlere git$/ }).first().click(); await bak('3-pencere')
  await p.getByRole('button', { name: 'Kapat' }).click(); await p.waitForTimeout(400)
  await p.getByRole('button', { name: 'Türkçe detaylı rapor' }).click(); await bak('5-rapor'); await p.getByRole('button', { name: 'Kapat' }).click(); await p.waitForTimeout(400)
  await p.getByRole('button', { name: G < 4 ? 'Hayat Bilgisi' : 'Sosyal Bilgiler', exact: true }).click(); await bak('6-ders2')
  await kur('ogretmen'); await p.getByRole('combobox').selectOption('4'); await bak('4-ogretmen')
  await p.context().close()
}
await b.close(); console.log(sorun.length ? [...new Set(sorun)].join('\n') : '✓ Testler sayfası sorunsuz'); process.exit(sorun.length ? 1 : 0)
