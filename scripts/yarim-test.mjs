/**
 * 15 soruluk tur + yarım kalan etkinlik testi (dev sunucusu açıkken): node scripts/yarim-test.mjs
 * Tablet, telefon ve 320 px: 2. sınıfta 3 soru çöz → çık → sayfayı yenile → devam et (4/15) → çık → baştan başla → 15 soruyu bitir.
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const URL = process.env.URL ?? 'http://localhost:5173', OUT = 'screenshots/yarim', ID = 'hb2-a1-iletisim'
fs.mkdirSync(OUT, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), sorun = []
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const esit = (ad, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${ad}: beklenen ${JSON.stringify(y)}, gelen ${JSON.stringify(x)}`) }

async function kos(cihaz, viewport, tamBitir) {
  const p = await (await b.newContext({ viewport })).newPage()
  p.on('pageerror', (e) => sorun.push(`${cihaz} [pageerror] ${e.message}`))
  p.on('console', (m) => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && sorun.push(`${cihaz} [console] ${m.text().slice(0, 300)}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto(URL, { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  const al = (f, a) => p.evaluate(f, a)
  const s = async (ad) => { await sleep(500); await p.screenshot({ path: `${OUT}/${cihaz}-${ad}.png` }) }
  const ac = async () => { await al((id) => window.__mkStore.getState().go({ name: 'game', gameId: id }), ID); await sleep(900) }
  const cik = async () => { await al(() => window.__mkStore.getState().go({ name: 'panel' })); await sleep(600) }
  const kayit = () => al((id) => { const y = window.__mkStore.getState().yarim[id]; return y ? [y.index, y.total, y.ilkDogru] : null }, ID)
  const soru = () => p.locator('[aria-label="Cevaplar"]').first().evaluate((g) => { let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 14; i++, f = f.return) { const q = f.memoizedProps?.q; if (q?.options) return { p: q.prompt, a: q.answer } } })
  const gorulen = []
  const coz = async (son) => {
    const q = await soru(); gorulen.push(q.p)
    await p.locator('[aria-label="Cevaplar"] button').nth(q.a).click({ force: true })
    if (son) return
    await p.waitForFunction((eski) => { const g = document.querySelector('[aria-label="Cevaplar"]'); if (!g) return true; let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 14; i++, f = f.return) { const x = f.memoizedProps?.q; if (x?.options) return x.prompt !== eski } return false }, q.p, { timeout: 8000 })
    await sleep(350)
  }
  const tasma = async (ad) => { const t = await al(() => document.documentElement.scrollWidth - window.innerWidth); if (t > 1) sorun.push(`${cihaz} ${ad}: ${t}px yana taşma`) }
  await al(() => { const st = window.__mkStore; st.setState((x) => ({ grade: 2, nickname: 'Ela', oturum: true, settings: { ...x.settings, voice: false, sfx: false } })); st.getState().go({ name: 'panel' }) })
  await ac(); esit('ilk açılışta yarım yok', await p.locator('[data-yarim]').count(), 0)
  await p.getByRole('button', { name: 'Başla', exact: true }).waitFor(); await s('00-basla'); await tasma('başla')
  await p.getByRole('button', { name: 'Başla', exact: true }).click(); await sleep(800); await s('01-ilk-soru'); await tasma('oyun')
  for (let i = 0; i < 3; i++) await coz()
  const bekleyen = (await soru()).p
  await cik(); esit('kaldığı yer saklandı', await kayit(), [3, 15, 3])
  await p.reload(); await p.waitForFunction(() => window.__mkStore); await sleep(600)
  await ac(); await s('02-devam-secenegi'); await tasma('giriş')
  await p.getByRole('button', { name: /Kaldığın yerden devam et/ }).click(); await sleep(800)
  esit('aynı soruyla devam eder', (await soru()).p, bekleyen); await s('03-devam')
  await coz(); await cik(); esit('ilerleme eklendi', await kayit(), [4, 15, 4])
  await ac(); await p.getByRole('button', { name: /Baştan başla/ }).click(); await sleep(800)
  esit('baştan başlayınca kayıt silinir', await kayit(), null)
  gorulen.length = 0
  if (tamBitir) {
    for (let i = 0; i < 15; i++) await coz(i === 14)
    esit('15 soru farklı', new Set(gorulen).size, 15)
    await p.getByRole('dialog', { name: 'Görevi tamamladın' }).waitFor({ timeout: 8000 }); await sleep(2000); await s('04-bitti')
    esit('bitince yarım kalmaz', await kayit(), null)
    await cik(); await ac(); esit('bitince seçenek çıkmaz', await p.locator('[data-yarim]').count(), 0)
  }
  // 1. sınıf etkinliği açıkken sınıf değişirse (başka cihazdan eşitleme) oyun çökmez
  await al(() => { window.__mkStore.setState({ grade: 1 }); window.__mkStore.getState().go({ name: 'panel' }) }); await sleep(900)
  await al(() => window.__mkStore.getState().go({ name: 'game', gameId: 'hb-a4-oyun-tur' })); await p.getByRole('button', { name: /^(Başla|Anladım)$/ }).first().click(); await sleep(600)
  await al(async () => { const { gameById } = await import('/src/content/games.ts'); const st = window.__mkStore; st.setState({ grade: 2 }); for (let i = 0; i < 4; i++) st.getState().recordAttempt(gameById('hb-a4-oyun-tur').skill, false) }); await sleep(600)
  esit('sınıf değişince oyun açık kalır', await p.evaluate(() => !!document.querySelector('.mk-ilerleme, .mk-oyun-alani')), true)
  console.log('✓', cihaz)
}
await Promise.all([['tablet', { width: 1180, height: 820 }, true], ['telefon', { width: 390, height: 780 }, false], ['kucuk', { width: 320, height: 568 }, false]].map(([c, v, t]) => kos(c, v, t).catch((e) => sorun.push(`${c}: ${e.message.split('\n')[0]}`))))
await b.close()
if (sorun.length) { console.error('✗', [...new Set(sorun)].join('\n')); process.exit(1) }
