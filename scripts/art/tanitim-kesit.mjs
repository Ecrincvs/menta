/** Tanıtım sayfasının “Dersler”, “Testler” ve “Çalışma Planı” bölümlerindeki örnek ekranlar: platformun kendisinden, alanın boyutunda çekilir
 *  (örnek öğrenci “Ela”; gerçek kullanıcı verisi yok). Dev sunucusu açıkken: node scripts/art/tanitim-kesit.mjs → screenshots/tanitim/ham/k-*.png, sonra python scripts/art/tanitim-kesit.py */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
mkdirSync('screenshots/tanitim/ham', { recursive: true })
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const p = await (await b.newContext({ viewport: { width: 900, height: 600 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(20000)
await p.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
await p.goto(process.env.URL ?? 'http://localhost:5173', { waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
await p.evaluate(async () => {
  const st = window.__mkStore, yuklu = (ad) => performance.getEntriesByType('resource').map((r) => r.name).findLast((n) => n.includes(ad)) ?? ad
  const [{ useErisim }, plan] = await Promise.all([import(yuklu('/src/odeme/erisim.ts')), import(yuklu('/src/plan/plan.ts'))])
  const konu = plan.konular({ sinif: 3, gameResults: {} }), gameResults = {}
  const ver = (ders, sira, oranlar) => konu.filter((k) => k.ders === ders)[sira].oyunlar.slice(0, oranlar.length).forEach((g, i) => { gameResults[g.id] = { best: oranlar[i] > 0.85 ? 3 : 2, plays: 1, lastAccuracy: oranlar[i] } })
  ver('matematik', 0, Array(14).fill(0.92)); ver('matematik', 1, Array(9).fill(0.56)); ver('turkce', 0, Array(12).fill(0.88)); ver('turkce', 1, Array(6).fill(0.72)); ver('fen', 0, Array(8).fill(0.9)); ver('fen', 1, Array(5).fill(0.64)); ver('hayat', 0, Array(9).fill(0.94))
  st.setState((x) => ({ grade: 3, nickname: 'Ela', oturum: true, misafir: false, rol: 'ogrenci', gameResults, planlar: [], sessions: [], stars: 240, settings: { ...x.settings, voice: false, sfx: false } }))
  useErisim.setState({ plan: 'plus', hazir: true, tam: false })
})
/** kart: yalnız bu başlığı taşıyan kart, ekranı kaplayacak biçimde (plan sayfasının kartları) */
const cek = async (ad, w, h, ekran, kart) => {
  await p.setViewportSize({ width: w, height: h }); await p.evaluate((e) => { const s = window.__mkStore.getState(); s.go({ name: 'grade' }); s.go(e) }, ekran)
  await p.waitForTimeout(1000); await p.getByText('Dünya hazırlanıyor').first().waitFor({ state: 'hidden' }); await p.waitForTimeout(1000)
  if (kart) await p.evaluate((baslik) => {
    const k = [...document.querySelectorAll('main section')].find((x) => x.querySelector('h2')?.textContent.includes(baslik)), y = k.cloneNode(true)
    Object.assign(y.style, { position: 'fixed', inset: '0', zIndex: 99999, borderRadius: '0', boxShadow: 'none', padding: '16px' }); y.id = 'kesit'; document.body.append(y)
  }, kart)
  await p.waitForTimeout(200); await p.screenshot({ path: `screenshots/tanitim/ham/k-${ad}.png` })
  const tas = await p.evaluate(() => { const y = document.getElementById('kesit'); const t = y ? y.scrollHeight - innerHeight : 0; y?.remove(); return t }); if (tas > 0) console.log(`${ad}: ${tas}px sigmiyor`)
}
const YOL = { name: 'yol', yol: 'mat3' }, ADA = { name: 'ada', yol: 'mat3', ada: 't1' }, ANLAT = { name: 'game', gameId: 'my3-t1-bloklar' }, PLAN = { name: 'panel', sekme: 'plan' }
await cek('ders-1', 900, 536, YOL); await cek('ders-1-dar', 390, 440, YOL)
await cek('ders-2', 640, 372, ANLAT); await cek('ders-2-dar', 390, 400, ANLAT)
await cek('ders-3', 640, 372, ADA)
await cek('plan-1', 900, 536, PLAN, 'Çalışma Planın'); await cek('plan-1-dar', 390, 500, PLAN, 'Çalışma Planın')
await cek('plan-2', 520, 302, PLAN, 'Eksiklerin'); await cek('plan-2-dar', 390, 290, PLAN, 'Eksiklerin')
await cek('plan-3', 520, 302, PLAN, 'Konu Durumun')
// Testler: menü (birkaç test çözülmüş), görselli bir soru, sonuç
const YAP = (w, h) => p.setViewportSize({ width: w, height: h })
await p.evaluate(() => { const k = (d, y) => ({ dogru: d, yanlis: y, bos: 15 - d - y, konular: { sayi: [d, 15] }, tarih: new Date().toISOString(), sn: 600 }); window.__mkStore.setState({ taramalar: { 'mat3-t1-1': k(14, 1), 'mat3-t1-2': k(13, 2), 'mat3-t1-3': k(12, 3), 'mat3-t2-1': k(13, 1), 'mat3-t2-2': k(11, 3), 'mat3-t3-1': k(12, 2) } }) })
const TEST = { name: 'panel', sekme: 'testler' }, matematik = () => p.getByRole('button', { name: 'Matematik', exact: true }).click()
await cek('test-1', 1180, 703, TEST); await matematik(); await p.waitForTimeout(700); await p.screenshot({ path: 'screenshots/tanitim/ham/k-test-1.png' })
await p.evaluate(() => { window.__mkStore.setState({ taramalar: {} }); window.__mkStore.getState().go({ name: 'tarama', yol: 'mat3', ada: 't1', no: 1 }) })
const cevap = await p.evaluate(async () => (await (await import('/src/tarama/kayit.ts')).uniteYukle('mat3', 't1')).testler[0].map((s) => s.q.answer))
for (let i = 0; i < cevap.length; i++) {
  await p.getByRole('heading', { name: new RegExp(`^${i + 1}\\. soru:`) }).waitFor()
  const yanlis = [4, 6, 7].includes(i); await p.getByRole('radio').nth(yanlis ? (cevap[i] + 1) % 4 : cevap[i]).click()
  if (i === 1 || i === 8) for (const [ad, w, h] of i === 8 ? [['test-2', 820, 477]] : [['test-1-dar', 390, 530]]) { await YAP(w, h); await p.waitForTimeout(700); await p.screenshot({ path: `screenshots/tanitim/ham/k-${ad}.png` }) }
  if (i < cevap.length - 1) await p.getByRole('button', { name: 'Sonraki' }).click()
}
await p.locator('footer').getByRole('button', { name: 'Testi Bitir' }).click(); await p.getByRole('dialog').getByRole('button', { name: 'Testi bitir' }).click()
await p.getByRole('heading', { name: '1. Test sonucun' }).waitFor(); await p.evaluate(() => window.__mkStore.setState({ badgeQueue: [] })); await p.waitForFunction(() => !document.querySelector('[role=status].fixed'))
for (const [ad, w, h] of [['test-3', 860, 500], ['test-2-dar', 390, 520]]) { await YAP(w, h); await p.waitForTimeout(800); await p.screenshot({ path: `screenshots/tanitim/ham/k-${ad}.png` }) }
await b.close()
