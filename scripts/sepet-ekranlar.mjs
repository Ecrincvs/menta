/**
 * Kutuya yerleştirme soruları ekrana sığıyor mu (dev sunucusu açıkken): node scripts/sepet-ekranlar.mjs  (BOYUT=844x390  SADECE=id,id  ADET=2)
 * Her sınıfın en kalabalık/uzun yazılı kutu sorularını bulur, gerçek oyunda açar; kart ekran dışında, üst üste ya da başka şeyin altındaysa bildirir.
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = 'screenshots/sepet', ADET = Number(process.env.ADET ?? 2), SADECE = process.env.SADECE?.split(',')
fs.mkdirSync(OUT, { recursive: true })
const BOY = (process.env.BOYUT ?? '1440x780,820x1180,390x844,844x390,390x664,320x568').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = [], EV = ['tr2-t4-kutuphane', 'tr2-t3-atik-sepet'] // soru, yarım tur kaydı olan bu etkinliklerin içinde sırayla açılır (1. sınıfta yarım tur yok)
const ac = async (w, h) => {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900 })).newPage()
  p.on('pageerror', (e) => sorun.push(`${w}x${h} ${e.message}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto(process.env.URL ?? 'http://localhost:5173', { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  return p
}
const ilk = await ac(800, 600)
const isler = await ilk.evaluate(async ([adet, sadece, ev]) => {
  const [{ GENERATORS }, { GAMES }, { makeRng }, { turSayisi }] = await Promise.all(['/src/content/generators/index.ts', '/src/content/games.ts', '/src/learning/rng.ts', '/src/content/ek15/tur.ts'].map((u) => import(u)))
  const cik = []
  for (const s of [1, 2, 3, 4]) {
    const l = []
    for (const g of GAMES) {
      if (!GENERATORS[g.id] || !g.grades?.includes(s) || (sadece && !sadece.includes(g.id))) continue
      let en = null, puan = 0
      for (let t = 1; t <= 12; t++) { let q; try { q = GENERATORS[g.id](makeRng(t), s, 3, []) } catch { continue } if (q.type !== 'sort') break; const u = q.items.reduce((a, i) => a + i.label.length + 6, 0); if (u > puan) { puan = u; en = q } }
      if (en) l.push({ id: g.id, s, q: en, puan, total: ev.map((e) => turSayisi(e, GENERATORS[e], 2, 6)) })
    }
    cik.push(...l.sort((a, b) => b.puan - a.puan).slice(0, sadece ? 99 : adet))
  }
  return cik
}, [ADET, SADECE, EV])
await ilk.close()
console.log(isler.map((i) => `${i.s}: ${i.id} (${i.q.items.length} kart)`).join('\n'))
const boyut = async ([w, h]) => {
  const p = await ac(w, h)
  for (const [n, { id, q, total }] of isler.entries()) {
    await p.evaluate(([id, sinif, q, total]) => {
      const st = window.__mkStore
      st.setState((x) => ({ grade: sinif, nickname: 'Ela', oturum: true, badgeQueue: [], settings: { ...x.settings, voice: false, sfx: false }, yarim: { [id]: { sinif, total, sorular: [q, q], index: 1, ilkDogru: 1, kalp: 3, deneme: 0, sure: 5, tarih: new Date().toISOString() } } }))
      st.getState().go({ name: 'grade' }); setTimeout(() => st.getState().go({ name: 'game', gameId: id }), 60)
    }, [EV[n % 2], 2, q, total[n % 2]])
    const ad = `${w}x${h}-${id}`
    try { await p.waitForFunction(() => { const d = [...document.querySelectorAll('button')].find((x) => /Kaldığın yerden devam et/.test(x.textContent + x.ariaLabel)); d?.click(); return !!d }, null, { timeout: 8000, polling: 100 }) } catch { sorun.push(`${ad}: devam düğmesi yok`); await p.screenshot({ path: `${OUT}/${ad}.png` }).catch(() => {}); continue }
    await p.waitForTimeout(1500)
    const s2 = await p.evaluate((etiketler) => {
      const c = [], kart = [...document.querySelectorAll('[role=button][aria-pressed]')].filter((e) => etiketler.includes(e.getAttribute('aria-label')))
      if (kart.length !== Math.min(etiketler.length, innerHeight <= 560 ? 8 : innerWidth >= 640 ? 99 : ((uzun) => innerHeight <= 600 ? (uzun ? 4 : 5) : innerHeight <= 720 ? (uzun ? 5 : 7) : 99)(etiketler.join('').length / etiketler.length > 20))) c.push(`${kart.length}/${etiketler.length} kart`)
      const kutu = [...document.querySelectorAll('[role=button][aria-label$=" kutusu"]')], r = kart.map((e) => e.getBoundingClientRect())
      for (const [i, x] of r.entries()) {
        const ad = kart[i].getAttribute('aria-label')
        if (x.left < -1 || x.right > innerWidth + 1 || x.top < 0 || x.bottom > innerHeight) c.push(`ekran dışı: ${ad}`)
        for (const y of [x.top + 4, x.top + x.height / 2, x.bottom - 4]) { const e = document.elementFromPoint(x.left + x.width / 2, y); if (e && !kart[i].contains(e)) { c.push(`altta kalıyor: ${ad}`); break } }
      }
      for (const k of kutu) { const x = k.getBoundingClientRect(); if (x.bottom > innerHeight + 1 || x.right > innerWidth + 1 || r.some((y) => y.bottom > x.top + 6 && y.top < x.bottom && y.right > x.left + 4 && y.left < x.right)) c.push(`kutu çakışıyor/taşıyor: ${k.getAttribute('aria-label')}`) }
      return c
    }, q.items.map((i) => i.label))
    if (s2.length) { sorun.push(ad); console.log(`${ad}: ${s2.join(' · ')}`) }
    if (s2.length || id === isler[0].id) await p.screenshot({ path: `${OUT}/${ad}.png` })
  }
  await p.close()
}
for (const x of BOY) { const t = Date.now(); await boyut(x); console.log(x.join("x"), Math.round((Date.now() - t) / 1000) + " sn") }
await b.close()
console.log(sorun.length ? sorun.join('\n') : 'TAMAM: bütün kartlar görünüyor')
process.exit(sorun.length ? 1 : 0)
