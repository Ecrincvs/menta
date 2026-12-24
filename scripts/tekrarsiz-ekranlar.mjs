/**
 * Turda tekrar yok — ekran testi (dev sunucusu açıkken): node scripts/tekrarsiz-ekranlar.mjs  (BOYUT=1440x780,390x844)
 * Torbalı etkinliklerin turunu tarayıcıdaki gerçek üreticiyle kurar, tekil soruları açar, taşmaya bakar, görüntü alır.
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = 'screenshots/tekrarsiz'
fs.mkdirSync(OUT, { recursive: true })
const BOY = (process.env.BOYUT ?? '1440x780,820x1180,390x844,780x360,320x568').split(',').map((x) => x.split('x').map(Number))
const ISLER = [['tr2-t5-oyuncak-sepet', 2], ['tr2-t2-zit-anlam', 2], ['hb2-a2-levha-eslestir', 2], ['tr2-t1-nazik-balon', 2]]
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
for (const [w, h] of BOY) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage()
  p.on('pageerror', (e) => sorun.push(`${w} ${e.message}`))
  p.on('console', (m) => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && sorun.push(`${w} ${m.text().slice(0, 200)}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto(process.env.URL ?? 'http://localhost:5173', { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  for (const [id, sinif] of ISLER) {
    const n = await p.evaluate(async ([id, sinif]) => {
      const st = window.__mkStore
      st.setState((x) => ({ grade: sinif, nickname: 'Ela', oturum: true, badgeQueue: [], settings: { ...x.settings, voice: false, sfx: false } })); st.getState().go({ name: 'panel' })
      const [{ GENERATORS }, { GAMES }, { turSayisi }, { makeRng }] = await Promise.all(['/src/content/generators/index.ts', '/src/content/games.ts', '/src/content/ek15/tur.ts', '/src/learning/rng.ts'].map((u) => import(u)))
      const g = GAMES.find((x) => x.id === id), total = turSayisi(id, GENERATORS[id], sinif, g.total ?? 6), rng = makeRng(5), h = []
      for (let i = 0; i < total; i++) h.push(GENERATORS[id](rng, sinif, 2, h))
      // tek öğelik soru varsa ona, yoksa son soruya git
      const t = h.findIndex((q, i) => i > 0 && q.type === 'choice' && q.oge), index = t > 0 ? t : total - 1
      st.setState({ yarim: { [id]: { sinif, total, sorular: h.slice(0, index + 1), index, ilkDogru: index, kalp: 3, deneme: 0, sure: 5, tarih: new Date().toISOString() } } })
      st.getState().go({ name: 'game', gameId: id })
      return `${index + 1}/${total} ${h[index].type}: ${h[index].prompt}`
    }, [id, sinif])
    if (w === BOY[0][0]) console.log(id, n)
    try { await p.getByRole('button', { name: /Kaldığın yerden devam et/ }).click({ timeout: 6000 }) } catch { sorun.push(`${w} ${id}: devam düğmesi yok`); await p.screenshot({ path: `${OUT}/${w}-${id}.png` }); continue }; await p.waitForTimeout(1300)
    const t = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    if (t > 1) sorun.push(`${w} ${id}: ${t}px yana taşma`)
    await p.screenshot({ path: `${OUT}/${w}-${id}.png` })
  }
  await p.close()
}
await b.close()
console.log(sorun.length ? sorun.join('\n') : 'TAMAM: hata ve taşma yok')
process.exit(sorun.length ? 1 : 0)
