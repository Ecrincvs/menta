// Soru Kutusu reels: gerçek uygulamadan ekran kayıtları (yerel mod, canlıya istek gitmez).  URL=http://localhost:5190 OUT=<klasör> node tanitim/kutu-kayit.mjs
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const URL_ = process.env.URL ?? 'http://localhost:5173', OUT = process.env.OUT
const bekle = (ms) => new Promise((r) => setTimeout(r, ms))
// ekran ölçeği tarayıcıya verilir: kayıt kareleri de keskin (1,7 kat) gelir
const OLCEK = 1.7
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio', '--hide-scrollbars', `--force-device-scale-factor=${OLCEK}`, '--window-size=1000,740'] })
async function ac() {
  const p = await (await b.newContext({ viewport: null })).newPage()
  p.on('pageerror', (e) => console.log('HATA', e.message))
  await p.route(/elevenlabs\.io|\/api\//, (r) => r.abort())
  await p.route(/\/@fs\/.*\.woff2?/, (r) => { const f = decodeURIComponent(new URL(r.request().url()).pathname.slice(5)); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), headers: { 'access-control-allow-origin': '*' } }) : r.continue() })
  await p.goto(URL_, { waitUntil: 'commit' }); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  await p.evaluate(() => window.__mkStore.setState((x) => ({ grade: 2, nickname: 'Ela', oturum: true, settings: { ...x.settings, voice: false, sfx: false } })))
  const kayit = { t0: Date.now(), kareler: [], olaylar: [], ad: null }
  const cdp = await p.context().newCDPSession(p)
  cdp.on('Page.screencastFrame', (f) => { cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); if (!kayit.ad) return; const n = `${kayit.ad}/${String(kayit.kareler.length).padStart(4, '0')}.jpg`; fs.writeFileSync(`${OUT}/${n}`, Buffer.from(f.data, 'base64')); kayit.kareler.push([(Date.now() - kayit.t0) / 1000, n]) })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92 })
  const soru = () => p.locator('[aria-label="Cevaplar"]').first().evaluate((g) => { let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 14; i++, f = f.return) { const q = f.memoizedProps?.q; if (q?.options) return { p: q.prompt, a: q.answer, v: JSON.stringify(q.visual ?? '') , o: q.options.map((o) => o.label ?? o.img ?? '?') } } return null })
  const { windowId } = await cdp.send('Browser.getWindowForTarget')
  // iç alan tam w×h olana dek pencereyi ayarla
  const boy = async (w, h) => { let W = w, H = h; for (let i = 0; i < 4; i++) { await cdp.send('Browser.setWindowBounds', { windowId, bounds: { width: W, height: H } }); await bekle(500); const [x, y] = await p.evaluate(() => [innerWidth, innerHeight]); if (x === w && y === h) break; W += w - x; H += h - y } console.log('boy', await p.evaluate(() => [innerWidth, innerHeight, devicePixelRatio])) }
  return { p, soru, kayit, boy,
    basla: (ad) => { fs.rmSync(`${OUT}/${ad}`, { recursive: true, force: true }); fs.mkdirSync(`${OUT}/${ad}`, { recursive: true }); Object.assign(kayit, { ad, t0: Date.now(), kareler: [], olaylar: [] }) },
    bitir: () => { fs.writeFileSync(`${OUT}/${kayit.ad}/kayit.json`, JSON.stringify({ kareler: kayit.kareler, olaylar: kayit.olaylar })); console.log(kayit.ad, kayit.kareler.length, 'kare', kayit.kareler.at(-1)?.[0], JSON.stringify(kayit.olaylar)); kayit.ad = null },
    isaret: (ad, x) => kayit.olaylar.push({ t: (Date.now() - kayit.t0) / 1000, ad, ...x }),
    tikla: async (yer, ad) => { const k = await yer.boundingBox(); const x = k.x + k.width / 2, y = k.y + k.height / 2; kayit.olaylar.push({ t: (Date.now() - kayit.t0) / 1000, ad, x, y }); await p.mouse.click(x, y) },
    git: async (e, ms = 1200) => { await p.evaluate((e) => window.__mkStore.getState().go(e), e); await bekle(ms) } }
}
const islem = async (s, gameId, uygun = () => true) => { for (let i = 0; i < 14; i++) { await s.git({ name: 'game', gameId }); await s.p.getByRole('button', { name: 'Başla', exact: true }).click(); await bekle(1100); const q = await s.soru().catch(() => null); if (q && uygun(q)) return q } throw new Error('soru yok ' + gameId) }
const sik = (s, i) => s.p.locator('[aria-label="Cevaplar"] button').nth(i)

const s = await ac()
// 1) çocuğun tabletindeki yatay ekran: soru → yanlış cevap
await s.boy(1000, 740)
const q0 = await islem(s, 'islem-robotu', (q) => q.v.length > 4 && q.a !== q.o.length - 1)
console.log(JSON.stringify(q0)); await s.p.screenshot({ path: `${OUT}/yatay-soru.png` })
await sik(s, q0.o.length - 1).click({ force: true }); await bekle(700); await s.p.screenshot({ path: `${OUT}/yatay-yanlis.png` })
// 2) yakın plan: aynı soru dik ekranda (568×1000)
await s.boy(568, 1000); await bekle(600); await s.p.screenshot({ path: `${OUT}/dik-yanlis.png` })
await s.p.evaluate(async () => {
  const [{ GENERATORS }, { makeRng }] = await Promise.all([import('/src/content/generators/index.ts'), import('/src/learning/rng.ts')])
  for (const [i, id] of ['kelime-hazinesi', 'noktalama', 'okul-aile'].entries()) for (let k = i + 3; k < 40; k++) { const q = GENERATORS[id](makeRng(k), 2, 1, []); if (q.type === 'choice') { window.__mkStore.getState().kutuyaAt({ gameId: id, grade: 2, level: 1, q }); break } }
})
const kutu = async () => { await s.git({ name: 'panel' }); await s.p.getByRole('button', { name: /^Soru Kutusu, / }).click() }
await kutu(); s.basla('kutu'); await bekle(2600); for (const d of [/^Türkçe/, /^Matematik/]) { await s.tikla(s.p.getByRole('button', { name: d }), String(d)); await bekle(1000) } s.bitir()
s.basla('test'); await bekle(500); await s.tikla(s.p.getByRole('button', { name: /Testi Başlat/ }), 'testi-baslat'); await bekle(1300)
await s.tikla(s.p.getByRole('button', { name: 'Başla', exact: true }), 'basla'); await bekle(1700)
const a = await s.soru(); s.isaret('soru1', a); await s.tikla(sik(s, a.a), 'dogru1'); await bekle(2700)
const c = await s.soru(); s.isaret('soru2', c); await bekle(500); await s.tikla(sik(s, c.a), 'dogru2'); await bekle(5000); s.bitir()
// 3) öteki dersler: hızlı geçiş
await kutu(); await bekle(900); await s.p.getByRole('button', { name: /Testi Başlat/ }).click(); await bekle(1200); await s.p.getByRole('button', { name: 'Başla', exact: true }).click(); await bekle(1500)
s.basla('dersler')
for (let i = 0; i < 6; i++) { const q = await s.soru().catch(() => null); if (!q) break; s.isaret('soru', { p: q.p, o: q.o, a: q.a }); await bekle(700); await s.tikla(sik(s, q.a), 'dogru'); await bekle(3000) }
s.bitir()
await b.close()
