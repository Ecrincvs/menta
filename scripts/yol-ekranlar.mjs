/** Ders yolu, ada ve ders sayfalarını cihaz boyutlarında çeker, yana taşma arar (dev sunucusu açıkken): node scripts/yol-ekranlar.mjs  (BOYUT=1440x780,390x844) */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = process.env.OUT ?? 'screenshots/yol'
fs.mkdirSync(OUT, { recursive: true })
const BOY = (process.env.BOYUT ?? '1440x780,820x1180,390x844,780x360,320x568').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
async function boy([w, h]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage()
  p.on('pageerror', (e) => sorun.push(`${w}x${h} ${e.message}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto(process.env.URL ?? 'http://localhost:5173', { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  const ekranlar = await p.evaluate(async () => {
    const st = window.__mkStore, m = await import('/src/content/yollar.ts')
    st.setState((x) => ({ grade: 2, nickname: 'Ela', oturum: true, settings: { ...x.settings, voice: false, sfx: false } }))
    const r = []
    for (const d of ['turkce', 'matematik', 'hayat']) {
      const y = m.yolFor(d, 2); if (!y) continue
      const { acts } = m.adaOyunlari(y.id, y.adalar[0].id)
      st.setState((x) => ({ gameResults: { ...x.gameResults, ...Object.fromEntries(acts.slice(0, 2).map((g, i) => [g.id, { best: 3 - i, plays: 1, lastAccuracy: 1 }])) } }))
      r.push([`${d}-yol`, { name: 'yol', yol: y.id }], [`${d}-ada`, { name: 'ada', yol: y.id, ada: y.adalar[0].id }])
    }
    // 1. ada bitmiş görünsün: yolun mor kısmı da denetlenir
    const y = m.yolFor('hayat', 2), hepsi = Object.values(m.adaOyunlari(y.id, y.adalar[0].id)).filter(Array.isArray).flat().map((g) => g.id)
    st.setState((x) => ({ gameResults: { ...x.gameResults, ...Object.fromEntries([...hepsi, 'oy-a-ses'].map((id) => [id, { best: 3, plays: 1, lastAccuracy: 1 }])) } }))
    r.push(['hayat-yol-alt', { name: 'yol', yol: y.id }, 'alt'], ['hayat-ada-alt', { name: 'ada', yol: y.id, ada: y.adalar[1].id }, 'alt'])
    r.push(['serbest', { name: 'subject', subject: 'turkce', serbest: true }], ['okuma-yazma', { name: 'okuma-yazma' }, 1], ['harf', { name: 'harf', letter: 'a' }, 1], ['harf-alt', { name: 'harf', letter: 'a' }, 'alt', 1])
    r.push(['soru', { name: 'game', gameId: m.adaOyunlari('mat2', m.yolFor('matematik', 2).adalar[0].id)?.acts?.[0]?.id ?? y.adalar[0].acts[0].id }, 'soru'])
    return r
  })
  for (const [ad, e, ek, bir] of ekranlar.filter((x) => !process.env.SADECE || process.env.SADECE.split(',').includes(x[0]))) {
    await p.evaluate(([e, g]) => { window.__mkStore.setState({ grade: g }); window.__mkStore.getState().go(e) }, [e, ek === 1 || bir ? 1 : 2]); await p.waitForTimeout(2200)
    if (ek === 'alt') { await p.evaluate(() => { for (const x of document.querySelectorAll('.overflow-y-auto')) x.scrollTop = 1e6 }); await p.waitForTimeout(600) }
    if (ek === 'soru') { await p.getByRole('button', { name: /başla/i }).first().click({ timeout: 8000 }).catch(() => sorun.push(`${w}x${h} soru: Başla yok`)); await p.waitForTimeout(1500) }
    await p.screenshot({ path: `${OUT}/${w}x${h}-${ad}.png` })
    const t = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (t > 1) sorun.push(`${w}x${h} ${ad}: ${t}px yana taşma`)
  }
  await p.context().close()
}
await Promise.all([0, 1].map(async () => { for (let x; (x = BOY.shift());) await boy(x).catch((e) => sorun.push(`${x.join('x')}: ${e.message.split('\n')[0]}`)) }))
await b.close()
console.log(sorun.length ? sorun.join('\n') : '✓ sorun yok'); process.exit(sorun.length ? 1 : 0)
