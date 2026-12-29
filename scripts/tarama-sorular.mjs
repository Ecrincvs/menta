/**
 * Bir ünitenin (ya da birkaçının) testlerindeki BÜTÜN soruları iki ekran boyutunda açar; taşma ve kırık resim arar (dev sunucusu açıkken).
 *   HAFIF=1: görüntü saklamaz, boyutları sırayla gezer, boş bellek 300 MB altına inerse durur (belleği az bilgisayar için)
 *   TEST=5,6: yalnız bu testler · KARE=gorsel: temas tablosuna yalnız görselli soruları alır
 *   node scripts/tarama-sorular.mjs mat1-t1,mat1-t2   ·   BOYUT=390x844,1180x820   ·   görüntüler: screenshots/tarama/sorular/<ünite>-<boyut>.png (temas tablosu)
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import os from 'node:os'
const HAFIF = !!process.env.HAFIF, TEST = (process.env.TEST ?? '1,2,3,4,5,6').split(',').map(Number), YALNIZ = process.env.KARE === 'gorsel'
const OUT = 'screenshots/tarama/sorular'; fs.mkdirSync(OUT, { recursive: true })
const UN = process.argv[2].split(','), BOY = (process.env.BOYUT ?? '390x844,1180x820').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
const gez = async ([w, h]) => {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })).newPage()
  p.on('pageerror', (e) => sorun.push(`${w} ${e.message}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto('http://localhost:5173', { waitUntil: 'commit' }); await p.evaluate(() => localStorage.setItem('mk-yerel-mod', '1')); await p.reload({ waitUntil: 'commit' })
  await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  for (const u of UN) {
    if (HAFIF && os.freemem() < 3e8) { sorun.push(`${w} bellek az, ${u} ve sonrası denetlenmedi`); break }
    const [yol, ada] = u.split('-'), kare = []
    await p.evaluate(async (g) => { window.__mkStore.setState((x) => ({ grade: g, oturum: true, taramaYarim: {}, settings: { ...x.settings, voice: false, sfx: false } })); (await import('/src/odeme/erisim.ts')).useErisim.setState({ plan: 'plus', hazir: true }) }, Number(yol.at(-1)))
    for (const no of TEST) {
      await p.evaluate(() => window.__mkStore.getState().go({ name: 'panel', sekme: 'testler' }))
      await p.evaluate(async ([y, a, n]) => { await (await import('/src/odeme/erisim.ts')).taramaAc(y, a, n) }, [yol, ada, no])
      for (let i = 1; ; i++) {
        await p.getByRole('heading', { name: new RegExp(`^${i}\\. soru:`) }).waitFor({ timeout: 15000 })
        await p.evaluate(() => Promise.all([...document.images].map((r) => r.complete || new Promise((o) => { r.onload = r.onerror = o; setTimeout(o, 3000) }))))
        const resimli = await p.locator('[role=img], main img, [role=radio] img').count()
        await p.waitForTimeout(await p.locator('[role=img]').count() ? 750 : 120)
        for (const m of await p.evaluate(() => {
          const r = []
          for (const e of document.querySelectorAll('h1,h2,p,li,td,th,svg text,[role=radio],[role=radio] span,[role=img]')) {
            const k = e.getBoundingClientRect(); if (!k.width || e.closest('.sr-only') || e.classList.contains('sr-only')) continue
            if (k.right > innerWidth + 1 || k.left < -1) r.push(`taşıyor ${e.tagName} "${e.textContent.slice(0, 40)}"`)
          }
          for (const s of document.querySelectorAll('[role=radio]')) for (const e of s.querySelectorAll('*')) { const a = s.getBoundingClientRect(), o = document.createRange(); o.selectNodeContents(e); const k = o.getBoundingClientRect(); if (k.width && (k.right > a.right + 2 || k.left < a.left - 2 || k.bottom > a.bottom + 2)) r.push(`şıktan taşıyor "${s.textContent.slice(0, 40)}"`) }
          for (const s of document.querySelectorAll('[role=radio] span:last-child')) { // sözcük ortasından bölünmüş mü
            for (const d of s.childNodes) if (d.nodeType === 3) for (const m of d.data.matchAll(/\p{L}+/gu)) { const o = document.createRange(); o.setStart(d, m.index); o.setEnd(d, m.index + m[0].length); if (o.getClientRects().length > 1) r.push(`sözcük bölündü "${m[0]}"`) }
          }
          for (const g of document.images) if (g.complete && !g.naturalWidth) r.push(`kırık resim ${g.src}`)
          return [...new Set(r)]
        })) sorun.push(`${u} ${no}.${i} ${w}: ${m}`)
        if (!HAFIF && (!YALNIZ || resimli)) kare.push((await p.screenshot({ type: 'jpeg', quality: 60 })).toString('base64'))
        const s = p.getByRole('button', { name: 'Sonraki' }); if (!(await s.count()) || await s.isDisabled()) break
        await s.click()
      }
    }
    if (HAFIF) { console.log(`${u} ${w} gezildi`); continue }
    const t = await p.context().newPage(), en = w < 600 ? 240 : 360, sut = w < 600 ? 10 : 6
    await t.setViewportSize({ width: sut * (en + 6), height: 800 })
    await t.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;gap:6px;background:#333">${kare.map((k) => `<img width=${en} src="data:image/jpeg;base64,${k}">`).join('')}</body>`)
    await t.screenshot({ path: `${OUT}/${u}-${w}.png`, fullPage: true }); await t.close()
  }
  await p.context().close()
}
const guvenli = (x) => gez(x).catch((e) => sorun.push(`${x[0]} ${e.message.split('\n')[0]}`))
if (HAFIF) for (const x of BOY) await guvenli(x)
else await Promise.all(BOY.map(guvenli))
await b.close()
console.log(sorun.length ? sorun.join('\n') : `✓ ${UN.length} ünitenin bütün soruları sorunsuz`); process.exit(sorun.length ? 1 : 0)
