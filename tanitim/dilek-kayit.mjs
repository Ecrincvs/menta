// "4 dilek" reels: gerçek uygulamadan ekran kayıtları (yerel mod, canlıya istek gitmez). Dev sunucusu açıkken: node tanitim/dilek-kayit.mjs [sahne ...]
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const URL_ = process.env.URL ?? 'http://localhost:5173', OUT = 'tanitim/cikti/dilek', W = 600, H = 960
const istenen = process.argv.slice(2), bekle = (ms) => new Promise((r) => setTimeout(r, ms))
fs.mkdirSync(OUT, { recursive: true })
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio', '--hide-scrollbars', '--force-device-scale-factor=1.7', `--window-size=${W},${H}`] })
const p = await (await b.newContext({ viewport: null })).newPage()
p.on('pageerror', (e) => console.log('HATA', e.message))
await p.route(/elevenlabs\.io|\/api\//, (r) => r.abort())
await p.goto(URL_, { waitUntil: 'commit' }); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
const cdp = await p.context().newCDPSession(p), { windowId } = await cdp.send('Browser.getWindowForTarget')
for (let i = 0, w = W, h = H; i < 5; i++) { await cdp.send('Browser.setWindowBounds', { windowId, bounds: { width: w, height: h } }); await bekle(500); const [x, y] = await p.evaluate(() => [innerWidth, innerHeight]); if (x === W && y === H) break; w += W - x; h += H - y }
console.log('boy', await p.evaluate(() => [innerWidth, innerHeight, devicePixelRatio]))
const kayit = { ad: null }
cdp.on('Page.screencastFrame', (f) => { cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); if (!kayit.ad) return; const n = `${kayit.ad}/${String(kayit.kareler.length).padStart(4, '0')}.jpg`; fs.writeFileSync(`${OUT}/${n}`, Buffer.from(f.data, 'base64')); kayit.kareler.push([(Date.now() - kayit.t0) / 1000, n]) })
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92 })
const basla = async (ad) => { fs.rmSync(`${OUT}/${ad}`, { recursive: true, force: true }); fs.mkdirSync(`${OUT}/${ad}`, { recursive: true }); fs.writeFileSync(`${OUT}/${ad}/ilk.jpg`, await p.screenshot({ type: 'jpeg', quality: 92 })); Object.assign(kayit, { ad, t0: Date.now(), kareler: [[0, `${ad}/ilk.jpg`]], olaylar: [] }) }
const bitir = () => { if (!kayit.ad) return; fs.writeFileSync(`${OUT}/${kayit.ad}/kayit.json`, JSON.stringify({ kareler: kayit.kareler, olaylar: kayit.olaylar })); console.log(kayit.ad, kayit.kareler.length, 'kare', kayit.kareler.at(-1)[0], JSON.stringify(kayit.olaylar)); kayit.ad = null }
const isaret = (ad, x) => kayit.ad && kayit.olaylar.push({ t: (Date.now() - kayit.t0) / 1000, ad, ...x })
const tikla = async (yer, ad) => { const k = await yer.first().boundingBox({ timeout: 6000 }), x = k.x + k.width / 2, y = k.y + k.height / 2; isaret(ad, { x, y }); await p.mouse.click(x, y) }
const dug = (name, exact) => p.getByRole('button', { name, exact }).filter({ visible: true })
const git = async (e, ms = 1500) => { await p.evaluate((e) => window.__mkStore.getState().go(e), e); await bekle(ms); await p.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {}); await p.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 8000 }).catch(() => {}) }
const durum = (x) => p.evaluate((x) => { const s = window.__mkStore; s.setState({ nickname: 'Ela', oturum: true, misafir: false, rol: 'ogrenci', badgeQueue: [], ...x, settings: { ...s.getState().settings, voice: false, sfx: false } }) }, x)
const plan = () => p.evaluate(async () => (await import(performance.getEntriesByType('resource').map((r) => r.name).findLast((n) => n.includes('/src/odeme/erisim.ts')) ?? '/src/odeme/erisim.ts')).useErisim.setState({ plan: 'pro', hazir: true, tam: true, uyari: null }))
const kaydir = (dy, ms) => p.evaluate(({ dy, ms }) => new Promise((coz) => { let el = document.elementFromPoint(innerWidth / 2, innerHeight * .6); while (el && !(el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; el ||= document.scrollingElement; const b = el.scrollTop, t0 = performance.now(); const a = (n) => { const k = Math.min(1, (n - t0) / ms); el.scrollTop = b + dy * (k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2); k < 1 ? requestAnimationFrame(a) : coz() }; requestAnimationFrame(a) }), { dy, ms })
const soru = () => p.locator('[aria-label="Cevaplar"]').first().evaluate((g) => { let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 14; i++, f = f.return) { const q = f.memoizedProps?.q; if (q?.options) return { p: q.prompt, a: q.answer, v: q.visual?.text ?? '', d: q.options[q.answer].label ?? null, o: q.options.map((o) => o.label ?? '?') } } return null }, null, { timeout: 4000 })
const sik = (i) => p.locator('[aria-label="Cevaplar"] button').nth(i)
const oyunAc = async (id, secici) => { for (let d = 0; d < 8; d++) { await git({ name: 'panel' }, 600); await git({ name: 'game', gameId: id }, 500); for (let i = 0; i < 40 && !(await p.locator('.mk-oyun-alani').count()); i++) { await dug(/^(Başla|Anladım)/).first().click({ timeout: 800 }).catch(() => {}); await bekle(200) } await bekle(300); if (await p.locator(secici).count()) return } throw new Error('oyun gelmedi ' + id) }

const SAHNE = {
  async plan() {
    const dolu = { 'my4-t4-kesir-turu': .46, 'fen4-u4-madde-balonlari': .58, 'tr4-t6-okuma-metin': .62, 'my4-t1-sayi-oku': .95, 'my4-t2-toplama': .9, 'tr4-t1-okuma-sozcuk': .85, 'sb4-a1-kimligim': .7 }
    await durum({ grade: 4, planlar: [], gorevOdul: [], sessions: [], history: [], gameResults: Object.fromEntries(Object.entries(dolu).map(([k, v]) => [k, { best: 2, plays: 1, lastAccuracy: v }])) })
    await git({ name: 'panel' }); await plan(); await git({ name: 'panel', sekme: 'plan' }, 2000)
    await basla('plan'); await bekle(1500); await kaydir(420, 1700); await bekle(1200); await kaydir(400, 1500); await bekle(800)
  },
  async yollar() {
    await durum({ grade: 2, gameResults: {} }); await git({ name: 'panel' }); await plan()
    const y = await p.evaluate(async () => { const m = await import('/src/content/yollar.ts'), st = window.__mkStore, r = {}; for (const d of ['turkce', 'matematik', 'hayat']) { const y = m.yolFor(d, 2); const ids = Object.values(m.adaOyunlari(y.id, y.adalar[0].id)).filter(Array.isArray).flat().map((g) => g.id); st.setState((x) => ({ gameResults: { ...x.gameResults, ...Object.fromEntries(ids.map((id) => [id, { best: 3, plays: 1, lastAccuracy: 1 }])) } })); r[d] = [y.id, y.adalar[1].id] } return r })
    await git({ name: 'panel' }, 2000); await basla('ana'); await bekle(500); await kaydir(300, 1300); await bekle(600); bitir()
    for (const d of ['turkce', 'matematik', 'hayat']) { await git({ name: 'yol', yol: y[d][0] }, 2300); await bekle(1200); await basla('yol-' + d); await bekle(300); await kaydir(520, 2200); await bekle(500); bitir() }
    await git({ name: 'ada', yol: y.matematik[0], ada: y.matematik[1] }, 1500); await kaydir(420, 300); await bekle(1800); await kaydir(-420, 300); await bekle(400); await basla('ada'); await bekle(400); await kaydir(420, 1800); await bekle(700)
  },
  async kutu() {
    await durum({ grade: 2, soruKutusu: [] }); await plan(); let q
    for (let i = 0; i < 15; i++) { await git({ name: 'panel' }, 500); await git({ name: 'game', gameId: 'islem-robotu' }, 1000); await dug('Başla', true).click(); await bekle(1100); q = await soru().catch(() => null); if (q?.v) break }
    await basla('yanlis'); isaret('soru', q); await bekle(900); await tikla(sik(q.a === 0 ? 1 : 0), 'yanlis'); await bekle(1500); bitir()
    await git({ name: 'panel' }); await dug(/^Soru Kutusu, /).first().click(); await bekle(1500)
    await basla('kutu'); await bekle(1100); await tikla(dug(/Testi Başlat/), 'baslat'); await bekle(700); bitir(); await bekle(900)
    await dug('Başla', true).click(); await bekle(1500); q = await soru()
    await basla('benzer'); isaret('soru', q); await bekle(1100); await tikla(sik(q.a), 'dogru'); await bekle(1700)
  },
  async labirent() {
    await durum({ grade: 1 }); await oyunAc('hb-a3-oyun-bayram-sabahi', '.mk-masal-labirent .mk-solucan'); await bekle(700); const q = await soru()
    const yol = await p.locator('.mk-solucan').evaluate((e, dogru) => { let f = e[Object.keys(e).find((k) => k.startsWith('__reactFiber'))], L; for (let i = 0; f && i < 12 && !L; i++, f = f.return) for (let h = f.memoizedState; h && typeof h === 'object' && 'next' in h; h = h.next) if (h.memoizedState?.[0]?.gecit) L = h.memoizedState[0]; const N = L.gecit.length, S = N === 42 ? 6 : 8, hedef = L.kapilar[L.secenekler.indexOf(dogru)], once = Array(N).fill(null), kuyruk = [L.bas]; once[L.bas] = [-1, -1]; for (const k of kuyruk) [-S, 1, S, -1].forEach((d, y) => { if (L.gecit[k][y] && !once[k + d]) { once[k + d] = [k, y]; if (!L.kapilar.includes(k + d) || k + d === hedef) kuyruk.push(k + d) } }); const r = []; for (let k = hedef; once[k][0] >= 0; k = once[k][0]) r.unshift(once[k][1]); return r }, q.a)
    await basla('labirent'); await bekle(300); for (const y of yol) { await p.keyboard.press(['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'][y]); await bekle(200) } isaret('bitti'); await bekle(1200)
  },
  async zipla() {
    await durum({ grade: 1 }); await oyunAc('hb-a1-oyun-balon', '[role="group"][aria-label="Cevaplar"][style*="left"]'); const q = await soru(); await basla('zipla')
    for (const son = Date.now() + 30000; Date.now() < son;) { const d = await p.evaluate(() => { const g = document.querySelector('[role="group"][aria-label="Cevaplar"]'); return g ? [g.innerText.trim(), parseFloat(g.style.left)] : null }); if (!d) break; if (d[0] !== (q.d ?? '') && d[1] < 29 && d[1] > 18) { isaret('hop'); await p.keyboard.press('Space'); await bekle(250) } await bekle(25) }
    isaret('bitti', { can: await p.locator('[aria-label="3 can"]').count() }); await bekle(1000)
  },
  async solucan() {
    await durum({ grade: 1 }); await oyunAc('hb-a3-oyun-hafiza', '.mk-orman .mk-solucan'); const q = await soru(); await basla('solucan')
    const oku = () => p.evaluate(() => { const a = document.querySelector('[role="application"]'); if (!a) return null; const m = (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, im = (n) => [...a.querySelectorAll('img')].find((x) => x.src.includes(`/${n}.webp`)), c = [...document.querySelectorAll('[aria-label="Cevaplar"] > div')].map((x) => x.getAttribute('aria-label')), sut = a.querySelectorAll(':scope > span[style*="tahta"]').length === 2 ? 8 : 12; return { kw: a.clientWidth / sut, kh: a.clientHeight / 7, bas: m(im('bas')), yem: ['elma', 'yaban', 'armut'].map((n) => im(n) && m(im(n))), c } })
    for (const son = Date.now() + 25000; Date.now() < son;) { const o = await oku().catch(() => null), su = await soru().catch(() => null); if (!o || !su || su.p !== q.p || !(await dug('Sola dön').count())) break; const n = o.c.findIndex((x) => x.split(' yemi: ')[1] === (q.d ?? 'seçenek')), h = o.yem[n]; if (!h) break; const dx = (h[0] - o.bas[0]) / o.kw, dy = (h[1] - o.bas[1]) / o.kh, sat = o.yem.some((y, i) => y && i !== n && Math.abs(y[1] - o.bas[1]) < o.kh * .5 && (y[0] - o.bas[0]) * dx > 0 && Math.abs(y[0] - o.bas[0]) < Math.abs(dx) * o.kw); await p.keyboard.press(Math.abs(dy) > .6 && (Math.abs(dx) < .6 || sat || Math.abs(dy) > Math.abs(dx)) ? (dy > 0 ? 'ArrowDown' : 'ArrowUp') : dx > 0 ? 'ArrowRight' : 'ArrowLeft'); await bekle(70) }
    isaret('bitti', { can: await p.locator('[aria-label="3 can"]').count() }); await bekle(1000)
  },
  async lab() {
    await durum({ grade: 2 }); await git({ name: 'panel', sekme: 'lab' }, 1200); await plan(); await bekle(1500); await basla('lab'); await bekle(300); await kaydir(520, 1700); await bekle(400); bitir()
    await git({ name: 'deney', id: 'renkler' }, 2500)
    const sur = async (e, h) => { await dug(e, true).first().scrollIntoViewIfNeeded(); const a = await dug(e, true).first().boundingBox(), c = await dug(h, true).first().boundingBox(); await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(c.x + c.width / 2, c.y + c.height * .6, { steps: 14 }); await bekle(80); await p.mouse.up() }
    await basla('renkler'); await sur('Mavi Boya', 'Karıştırma kabı'); await bekle(1300); await sur('Sarı Boya', 'Karıştırma kabı'); await bekle(1500); isaret('karistir'); await dug('Karıştırma Fırçası', true).first().click({ force: true }); await bekle(3000)
  },
}
for (const [ad, f] of Object.entries(SAHNE)) if (!istenen.length || istenen.includes(ad)) { try { await f() } catch (e) { console.log('!', ad, e.message.split('\n')[0]); await p.screenshot({ path: `${OUT}/HATA-${ad}.png` }) } bitir() }
await b.close()
