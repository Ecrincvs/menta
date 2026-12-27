/** Reklam için uygulama içi ekran görüntüleri (örnek profil). URL=http://localhost:5190 OUT=<klasör> node scripts/reklam-cekim.mjs */
import { chromium } from 'playwright-core'
const URL = process.env.URL ?? 'http://localhost:5173', OUT = process.env.OUT ?? 'screenshots'
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const bekle = (ms) => new Promise((r) => setTimeout(r, ms))
const EKRANLAR = [
  ['ana', { name: 'panel' }], ['gorevler', { name: 'panel', sekme: 'gorevler' }], ['lab', { name: 'panel', sekme: 'lab' }],
  ['matematik', { name: 'subject', subject: 'matematik' }], ['fen', { name: 'subject', subject: 'fen' }, 3],
  ['elma', { name: 'game', gameId: 'elma-toplama' }], ['kelime', { name: 'game', gameId: 'kelime-hazinesi' }],
  ['deney-fasulye', { name: 'deney', id: 'fasulye' }], ['deney-renkler', { name: 'deney', id: 'renkler' }], ['deney-dunya', { name: 'deney', id: 'dunya' }, 4], ['deney-geri', { name: 'deney', id: 'geri-donusum' }],
  ['avatar', { name: 'avatar' }], ['satranc', { name: 'mola', oyun: 'satranc' }], ['rozet', { name: 'hazine', tab: 'rozet' }],
]
for (const [cihaz, width, height, dsf] of [['tablet', 1280, 800, 2], ['telefon', 390, 844, 3]]) {
  const p = await (await b.newContext({ viewport: { width, height }, deviceScaleFactor: dsf })).newPage()
  p.on('pageerror', (e) => console.log('HATA', e.message))
  await p.route(/\/api\/|elevenlabs\.io/, (r) => r.abort())
  await p.goto(URL, { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload(); await p.waitForFunction(() => window.__mkStore)
  for (const [ad, ekran, sinif = 2] of EKRANLAR) {
    try {
      await p.evaluate(([ekran, sinif]) => {
        const s = window.__mkStore, gun = (n) => new Date(Date.now() - n * 864e5).toISOString()
        s.setState((x) => ({ grade: sinif, nickname: 'Kaşif', oturum: true, stars: 128, coins: 64, xp: 640, badgeQueue: [],
          settings: { ...x.settings, voice: false, sfx: false },
          sessions: [0, 0, 0, 1, 2, 3, 4].map((n, i) => ({ gameId: ['elma-toplama', 'kelime-hazinesi', 'islem-robotu'][i % 3], date: gun(n), stars: 3, accuracy: 0.95, seconds: 180 })),
          gameResults: { 'elma-toplama': { best: 3, plays: 2, lastAccuracy: 1 }, 'islem-robotu': { best: 2, plays: 1, lastAccuracy: 0.8 }, 'kelime-hazinesi': { best: 3, plays: 1, lastAccuracy: 1 } } }))
        s.getState().checkBadges(true); s.getState().go(ekran)
      }, [ekran, sinif])
      await bekle(3500)
      if (ekran.name === 'game') { await p.getByRole('button', { name: /Başla/ }).first().click({ force: true, timeout: 5000 }); await bekle(2500) }
      await p.screenshot({ path: `${OUT}/${cihaz}-${ad}.png` })
      console.log('•', cihaz, ad)
    } catch (e) { console.log('✗', cihaz, ad, String(e.message).split('\n')[0]) }
  }
}
await b.close()
