/**
 * Soru Kutusu uçtan uca testi (dev sunucusu açıkken): node scripts/kutu-test.mjs
 * Tablet ve telefonda: etkinlikte yanlış → kutuya düşer → ücretsiz pakette uyarı → Plus'ta test çözülür → soru kutudan çıkar.
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const URL = process.env.URL ?? 'http://localhost:5173', OUT = 'screenshots/kutu'
fs.mkdirSync(OUT, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), sorun = []
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const esit = (ad, x, y) => { if (JSON.stringify(x) !== JSON.stringify(y)) throw new Error(`${ad}: beklenen ${JSON.stringify(y)}, gelen ${JSON.stringify(x)}`) }

async function kos(cihaz, viewport) {
  const p = await (await b.newContext({ viewport })).newPage()
  p.on('pageerror', (e) => sorun.push(`${cihaz} [pageerror] ${e.message}`))
  p.on('console', (m) => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && sorun.push(`${cihaz} [console] ${m.text().slice(0, 300)}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto(URL, { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  const al = (f, a) => p.evaluate(f, a)
  const s = async (ad) => { await sleep(700); await p.screenshot({ path: `${OUT}/${cihaz}-${ad}.png` }) }
  const kutu = () => al(() => window.__mkStore.getState().soruKutusu.map((k) => [k.gameId, k.dogru, k.yanlis]))
  const git = async (e) => { await al((e) => window.__mkStore.getState().go(e), e); await sleep(900) }
  const plan = (x) => al(async (x) => (await import('/src/odeme/erisim.ts')).useErisim.setState({ plan: x, hazir: true, uyari: null }), x)
  // ekrandaki sorunun kendisi (React'ten): doğru ya da yanlış şıkkı seçmek için
  const soru = () => p.locator('[aria-label="Cevaplar"]').first().evaluate((g) => { let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 14; i++, f = f.return) { const q = f.memoizedProps?.q; if (q?.options) return { p: q.prompt, v: q.visual?.text, o: q.options.map((x) => x.label), a: q.answer } } })
  const sec = (i) => p.locator('[aria-label="Cevaplar"] button').nth(i).click({ force: true })
  await al(() => { const st = window.__mkStore; st.setState((x) => ({ grade: 2, nickname: 'Ela', oturum: true, settings: { ...x.settings, voice: false, sfx: false } })); st.getState().go({ name: 'panel' }) })
  await s('01-ana-bos')
  // gerçek oyunda ilk soruyu bilerek yanlış yap
  let soruldu
  for (let i = 0; i < 8; i++) {
    await git({ name: 'game', gameId: 'islem-robotu' })
    await p.getByRole('button', { name: 'Başla', exact: true }).click(); await sleep(900)
    soruldu = await soru().catch(() => null)
    if (soruldu?.v) break
  }
  await sec(soruldu.a === 0 ? 1 : 0); await sleep(300)
  esit('yanlış kutuya düştü', await kutu(), [['islem-robotu', 0, 1]])
  await sleep(1000); await sec(soruldu.a); await sleep(400)
  esit('ikinci deneme kutuyu değiştirmez', await kutu(), [['islem-robotu', 0, 1]])
  // farklı derslerden sorular
  await al(async () => {
    const [{ GENERATORS }, { makeRng }] = await Promise.all([import('/src/content/generators/index.ts'), import('/src/learning/rng.ts')])
    for (const [i, id] of ['hece-treni-2', 'kelime-hazinesi', 'noktalama', 'okul-aile'].entries()) window.__mkStore.getState().kutuyaAt({ gameId: id, grade: 2, level: 1, q: GENERATORS[id](makeRng(i + 3), 2, 1, []) })
  })
  await git({ name: 'panel' }); await s('02-ana'); await git({ name: 'panel', sekme: 'gorevler' }); await s('03-gorevler')
  await git({ name: 'panel', sekme: 'ana' })
  await p.getByRole('button', { name: /^Soru Kutusu, 5 soru/ }).click(); await s('04-kutu')
  // ücretsiz paket: uyarı çıkar, test açılmaz
  await plan('ucretsiz')
  await p.getByRole('button', { name: /Testi Başlat/ }).click(); await sleep(500)
  await p.getByText('Soru Kutusu testi Menta Plus').waitFor({ timeout: 4000 }); await s('05-kilit')
  await p.getByRole('button', { name: 'Şimdi değil' }).click(); await sleep(500)
  // Plus: yalnızca matematik; tek soru iki farklı benzeriyle gelir
  await plan('plus'); await p.getByRole('button', { name: /^Matematik/ }).click()
  await p.getByRole('button', { name: /Testi Başlat/ }).click(); await sleep(1200); await s('06-giris')
  await p.getByRole('button', { name: 'Başla', exact: true }).click(); await sleep(1000)
  const bir = await soru(); await s('07-benzer'); console.log(cihaz, soruldu.p, soruldu.v, '→', bir.p, bir.v)
  if (bir.p !== soruldu.p || bir.v === soruldu.v) throw new Error('benzer soru gelmedi')
  await sec(bir.a); await sleep(2600)
  esit('bir doğru', (await kutu()).find((k) => k[0] === 'islem-robotu'), ['islem-robotu', 1, 1])
  const iki = await soru(); if (iki.v === bir.v) throw new Error('aynı benzer iki kez geldi')
  await sec(iki.a); await sleep(500); await s('08-ogrendin')
  await p.getByRole('dialog', { name: 'Görevi tamamladın' }).waitFor({ timeout: 6000 }); await sleep(2600); await s('09-bitti')
  esit('kutudan çıktı', (await kutu()).length, 4)
  esit('öğrenilen', await al(() => window.__mkStore.getState().kutuOgrenilen), 1)
  await p.getByRole('dialog').getByRole('button', { name: 'Devam et' }).click(); await sleep(900)
  await p.getByText('4 soru seni bekliyor').waitFor({ timeout: 4000 })
  await p.reload(); await p.waitForFunction(() => window.__mkStore); esit('sayfa yenilenince durur', (await kutu()).length, 4)
  await al(() => window.__mkStore.setState({ soruKutusu: [] })); await git({ name: 'soru-kutusu' }); await s('10-bos')
  await git({ name: 'parent' }); await sleep(600); await p.locator('nav:visible').getByRole('button', { name: 'Hedefler' }).click(); await p.getByText('0 soru bekliyor · 1 soru öğrenildi').waitFor({ timeout: 4000 }); await s('11-ebeveyn')
  console.log('✓', cihaz)
}
await Promise.all([['tablet', { width: 1180, height: 820 }], ['telefon', { width: 360, height: 740 }]].map(([c, v]) => kos(c, v).catch((e) => sorun.push(`${c}: ${e.message.split('\n')[0]}`))))
await b.close()
if (sorun.length) { console.error('✗', [...new Set(sorun)].join('\n')); process.exit(1) }
