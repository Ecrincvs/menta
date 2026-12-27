/** Tanıtım sayfasında gösterilen ekranların ham görüntüsü (örnek öğrenci “Ela”; gerçek kullanıcı verisi yok): dev sunucusu açıkken
 *  node scripts/art/tanitim-cek.mjs → screenshots/tanitim/ham/{veli,ders}.png, sonra python scripts/art/tanitim-kirp.py */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
mkdirSync('screenshots/tanitim/ham', { recursive: true })
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const p = await (await b.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 })).newPage()
await p.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
await p.goto(process.env.URL ?? 'http://localhost:5173', { waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
await p.evaluate(async () => {
  const st = window.__mkStore
  const [{ GENERATORS }, { makeRng }, { GAMES }, { useErisim }] = await Promise.all([import('/src/content/generators/index.ts'), import('/src/learning/rng.ts'), import('/src/content/games.ts'), import('/src/odeme/erisim.ts')])
  st.setState((x) => ({ grade: 3, nickname: 'Ela', oturum: true, settings: { ...x.settings, voice: false, sfx: false } }))
  const dersler = ['turkce', 'matematik', 'fen', 'hayat']
  for (const ders of dersler) GAMES.filter((g) => g.subject === ders && g.grades.includes(3) && GENERATORS[g.id]).slice(3, 5).forEach((g, i) => st.getState().kutuyaAt({ gameId: g.id, grade: 3, level: 1, q: GENERATORS[g.id](makeRng(i + 5), 3, 1, []) }))
  const g = dersler.map((d) => GAMES.find((x) => x.subject === d && x.grades.includes(3)).id)
  const sessions = Array.from({ length: 40 }, (_, i) => ({ gameId: g[i % 4], date: new Date(Date.now() - (39 - i) * 6.3 * 3600000).toISOString(), stars: 1 + (i % 3), accuracy: 0.55 + (i % 4) * 0.12, seconds: 300 + (i % 5) * 60 }))
  st.setState({ sessions, stars: 1240, badges: { 'ilk-adim': sessions[0].date } }); useErisim.setState({ plan: 'pro', hazir: true })
})
for (const [ad, ekran] of [['veli', { name: 'parent' }], ['ders', { name: 'yol', yol: 'mat3' }]]) {
  await p.evaluate((e) => window.__mkStore.getState().go(e), ekran)
  await p.waitForTimeout(1500); await p.getByText('Dünya hazırlanıyor').first().waitFor({ state: 'hidden' }); await p.waitForTimeout(1000)
  await p.screenshot({ path: `screenshots/tanitim/ham/${ad}.png` })
}
await b.close()
