// Reels sahneleri: gerçek uygulamayı telefon oranında oynatıp kare kare kaydeder.  URL=... node tanitim/reels/kayit.mjs [sahne …]
import fs from 'node:fs'
import { chromium } from 'playwright-core'
const URL = process.env.URL ?? 'http://localhost:5191', KOK = 'tanitim/cikti/reels'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const lab = fs.readFileSync('C:/Users/klein/menta-lab-dal/scripts/lab-test.mjs', 'utf8')
const COZUM = new Function(`${lab.match(/const COZUM = \{[\s\S]*?\n\}/)[0]}; return COZUM`)()
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio', '--ignore-gpu-blocklist', '--use-angle=d3d11'] })
const TELEFON = [390, 700, 2], GENIS = [540, 969, 1.45]
const zorlanan = { 'mat.toplama': { attempts: 12, correct: 5, recent: [1, 0, 0, 0], level: 1, needsReview: true }, 'turkce.ses.ilkses': { attempts: 20, correct: 18, recent: [1, 1, 1, 1], level: 3, needsReview: false } }

function arac(p, olaylar, t0, kare) {
  const git = (e) => p.evaluate((e) => window.__mkStore.getState().go(e), e)
  const dugme = (ad) => p.getByRole('button', { name: ad, exact: typeof ad === 'string' }).first()
  const dokun = async (l, bekle = 200) => {
    const r = await l.boundingBox({ timeout: 5000 })
    if (kare) olaylar.push([kare.saat(), (r.x + r.width / 2) / p.viewportSize().width, (r.y + r.height / 2) / p.viewportSize().height])
    await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await sleep(bekle)
  }
  const surukle = async (a, h, ms = 420) => {
    const x = await a.boundingBox({ timeout: 5000 }), y = await h.boundingBox({ timeout: 5000 })
    const [ax, ay, bx, by] = [x.x + x.width / 2, x.y + x.height / 2, y.x + y.width / 2, y.y + y.height * 0.55]
    await p.mouse.move(ax, ay); await p.mouse.down()
    const n = 14; for (let i = 1; i <= n; i++) { const k = i / n, e = k * k * (3 - 2 * k); await p.mouse.move(ax + (bx - ax) * e, ay + (by - ay) * e); await sleep(ms / n) }
    await p.mouse.up(); await sleep(260)
  }
  // kayıt sırasında kaydırma kare kare çekilir (akıcı 30 kare/sn), saat buna göre geri alınır
  const kaydir = async (dy, ms) => {
    await p.evaluate(() => {
      let el = document.elementFromPoint(innerWidth / 2, innerHeight * 0.6)
      while (el && !(el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement
      window.__k = el ?? document.scrollingElement; window.__k0 = window.__k.scrollTop
    })
    const n = kare ? Math.round(ms / 33) : 1, bas = kare?.saat()
    if (kare) kare.elle = true
    for (let i = 1; i <= n; i++) {
      const k = i / n
      await p.evaluate((d) => { window.__k.scrollTop = window.__k0 + d }, dy * k * k * (3 - 2 * k))
      if (kare) kare.ekle(bas + i / 30, await p.screenshot({ type: 'jpeg', quality: 90 }))
    }
    if (kare) { kare.t0 = Date.now() - (bas + n / 30) * 1000; kare.elle = false }
  }
  const elmaOyna = async () => {
    const [a, c] = (await p.locator('[aria-label*="eşittir"]').getAttribute('aria-label')).match(/\d+/g).map(Number)
    const arti = /artı/.test(await p.locator('[aria-label*="eşittir"]').getAttribute('aria-label'))
    for (let i = 0; i < c; i++) await surukle(p.getByRole('button', { name: 'Elma', exact: true }).last(), p.locator('[aria-label^="Sepet,"]'))
    await sleep(350)
    await dokun(p.getByRole('group', { name: 'Cevaplar' }).getByRole('button', { name: String(arti ? a + c : a - c), exact: true }), 1800)
  }
  const elmaAc = async () => { // 2–3 elmalık bir toplama gelene kadar oyunu yeniden aç
    for (let i = 0; i < 25; i++) {
      await git({ name: 'game', gameId: 'elma-toplama' })
      await dugme('Başla').click({ timeout: 6000 }); await sleep(700)
      const l = await p.locator('[aria-label*="eşittir"]').getAttribute('aria-label'), [a, c] = l.match(/\d+/g).map(Number)
      if (/artı/.test(l) && c >= 2 && c <= 3 && a >= 3 && a <= 9) return
      await git({ name: 'panel' }); await sleep(900)
    }
  }
  const deney = async (adimlar) => {
    for (const k of adimlar) {
      const [t, ...r] = k.split(':'), v = r.join(':')
      if (t === 'b') await sleep(+v)
      if (t === 't' || t === 'd') await dokun(dugme(v), 250)
      if (t === 'r') { const [e, h] = v.split('>'); await surukle(dugme(e), dugme(h)) }
      if (t === 'a') await sleep(500)
    }
  }
  return { p, git, dugme, dokun, surukle, kaydir, elmaOyna, elmaAc, deney }
}
const S = {
  ana: { vp: TELEFON, sinif: 3, hazir: (a) => a.git({ name: 'panel' }), oyna: async (a) => { await sleep(300); await a.kaydir(330, 1500); await a.kaydir(-330, 1200) } },
  turkce: { vp: TELEFON, sinif: 2, hazir: (a) => a.git({ name: 'subject', subject: 'turkce' }), oyna: async (a) => { await sleep(200); await a.kaydir(700, 2200) } },
  hayat: { vp: TELEFON, sinif: 2, hazir: (a) => a.git({ name: 'subject', subject: 'hayat' }), oyna: async (a) => { await sleep(200); await a.kaydir(700, 2200) } },
  tarih: { vp: TELEFON, sinif: 4, hazir: (a) => a.git({ name: 'subject', subject: 'tarih' }), oyna: async (a) => { await sleep(200); await a.kaydir(700, 2200) } },
  hece: { vp: TELEFON, sinif: 2, hazir: async (a) => { await a.git({ name: 'game', gameId: 'hece-treni-2' }); await a.dugme('Başla').click(); await sleep(1500) }, oyna: async (a) => {
    const q = await a.p.evaluate(() => { for (const e of document.querySelectorAll('button,div')) { let f = e[Object.keys(e).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 6; i++, f = f.return) if (f.memoizedProps?.q) return f.memoizedProps.q } })
    console.log('hece sorusu', JSON.stringify(q).slice(0, 300))
    const sira = q.pieces
    for (const h of sira) await a.dokun(a.dugme(typeof h === 'string' ? h : h.label ?? h.text), 450)
    await sleep(2200) } },
  atasozu: { vp: TELEFON, sinif: 3, hazir: async (a) => { await a.git({ name: 'game', gameId: 'deyim-atasozu' }); await a.dugme('Başla').click(); await sleep(1500) }, oyna: async (a) => {
    const c = await a.p.evaluate(() => { const g = document.querySelector('[aria-label="Cevaplar"]'); let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 12; i++, f = f.return) { const q = f.memoizedProps?.q; if (q?.options) return q.options[q.answer].label } })
    await sleep(500); await a.dokun(a.p.getByRole('group', { name: 'Cevaplar' }).getByRole('button', { name: c, exact: true }), 1500) } },
  elma: { vp: GENIS, sinif: 1, hazir: (a) => a.elmaAc(), oyna: (a) => a.elmaOyna() },
  fasulye: { vp: TELEFON, sinif: 2, hazir: async (a) => { await a.git({ name: 'deney', id: 'fasulye' }); await sleep(2000); await a.deney(['r:Pamuk>Kavanoz', 'b:900', 't:Fasulye Tohumu', 'b:900', 't:Su Kabı', 'b:2600', 'r:Güneş Işığı>Kavanoz', 'b:600']) }, oyna: (a) => a.deney(['d:Deneyi Başlat', 'b:9500']) },
  devre: { vp: TELEFON, sinif: 4, hazir: async (a) => { await a.git({ name: 'deney', id: 'devre' }); await sleep(2000); await a.deney(COZUM.devre.slice(0, COZUM.devre.indexOf('d:Bağlantı Kablosu', 6)).filter((k) => k !== 'd:Anahtarı Kapat')) }, oyna: (a) => a.deney(['d:Bağlantı Kablosu', 'b:3600', 'd:Anahtarı Kapat', 'b:2800']) },
  dunya: { vp: TELEFON, sinif: 4, hazir: async (a) => { await a.git({ name: 'deney', id: 'dunya' }); await sleep(2000); await a.deney(['d:Dünya’yı Döndür!', 'b:8200']) }, oyna: (a) => a.deney(['d:Yörüngede Dolan!', 'b:9000']) },
  ebeveyn: { vp: TELEFON, sinif: 2, zor: 1, hazir: (a) => a.git({ name: 'parent' }), oyna: async (a) => {
    await sleep(500); await a.kaydir(230, 700); await a.dokun(a.dugme(/Ders performansı/), 1300); await a.dokun(a.dugme(/Son 7 gün/), 700); await a.kaydir(260, 700); await sleep(900) } },
  zorlanan: { vp: TELEFON, sinif: 2, zor: 1, hazir: async (a) => { await a.git({ name: 'parent' }); await sleep(1500); await a.kaydir(420, 200) }, oyna: async (a) => { await sleep(400); await a.dokun(a.dugme(/Zorlanılan konular/), 500); await a.kaydir(25, 300); await sleep(1500) } },
  yeniden: { vp: GENIS, sinif: 1, zor: 1, hazir: async (a) => { await a.git({ name: 'game', gameId: 'elma-toplama' }) }, oyna: async (a) => { await sleep(4600) }, kisa: 1 },
  yenisoru: { vp: TELEFON, sinif: 2, hazir: async (a) => { await a.git({ name: 'game', gameId: 'islem-robotu' }); await a.dugme('Başla').click(); await sleep(1500) }, oyna: async (a) => {
    const c = await a.p.evaluate(() => { const g = document.querySelector('[aria-label="Cevaplar"]'); let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 12; i++, f = f.return) { const q = f.memoizedProps?.q; if (q?.options) return q.options[q.answer].label } })
    await sleep(500); await a.dokun(a.p.getByRole('group', { name: 'Cevaplar' }).getByRole('button', { name: c, exact: true }), 1500) } },
}
const istenen = process.argv.slice(2), sira = Object.keys(S).filter((k) => !istenen.length || istenen.includes(k))
async function cek(ad) {
  const s = S[ad], [width, height, dsf] = s.vp, klasor = `${KOK}/${ad}`
  fs.rmSync(klasor, { recursive: true, force: true }); fs.mkdirSync(klasor, { recursive: true })
  const ctx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: dsf }), p = await ctx.newPage()
  p.on('pageerror', (e) => console.log('HATA', ad, e.message.split('\n')[0]))
  await p.route(/\/api\/|elevenlabs\.io/, (r) => r.abort())
  await p.goto(URL, { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  await p.evaluate(([sinif, skills]) => {
    const gun = (n) => new Date(Date.now() - n * 864e5).toISOString()
    for (const k in skills) Object.assign(skills[k], { lastPlayed: gun(0), history: [] })
    window.__mkStore.setState((x) => ({ grade: sinif, nickname: 'Ela', oturum: true, stars: 128, coins: 64, xp: 640, badgeQueue: [], settings: { ...x.settings, voice: false, sfx: false }, skills,
      sessions: [0, 0, 0, 1, 1, 2, 3, 3, 4, 5, 6, 6].map((n, i) => ({ gameId: ['elma-toplama', 'kelime-hazinesi', 'islem-robotu'][i % 3], date: gun(n), stars: 3, accuracy: [0.7, 0.95, 0.8][i % 3], seconds: 200 })) }))
    window.__mkStore.getState().checkBadges(true); window.__mkStore.setState({ badgeQueue: [] }); window.__mkStore.getState().go({ name: 'panel' })
  }, [s.sinif, s.zor ? zorlanan : {}])
  await sleep(900)
  const olaylar = [], kareler = []
  try {
    await s.hazir(arac(p, [], 0)); await sleep(s.kisa ? 300 : 1700)
    const cdp = await ctx.newCDPSession(p)
    const kare = { t0: Date.now(), elle: false, saat: () => (Date.now() - kare.t0) / 1000, ekle: (t, veri) => { const d = String(kareler.length).padStart(5, '0') + '.jpg'; fs.writeFileSync(`${klasor}/${d}`, veri); kareler.push([+t.toFixed(3), d]) } }
    kare.ekle(0, await p.screenshot({ type: 'jpeg', quality: 90 })); kare.t0 = Date.now()
    // tam çözünürlük için screencast yerine art arda ekran görüntüsü
    let dur = false
    const dongu = (async () => { while (!dur) { if (kare.elle) { await sleep(5); continue } const t = kare.saat(), g = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 88, optimizeForSpeed: true }); if (!kare.elle) kare.ekle(t, Buffer.from(g.data, 'base64')) } })()
    await s.oyna(arac(p, olaylar, 0, kare))
    dur = true; await dongu
  } catch (e) { console.log('!', ad, e.message.split('\n')[0]); await p.screenshot({ path: `${KOK}/hata-${ad}.png` }) }
  fs.writeFileSync(`${klasor}/kayit.json`, JSON.stringify({ kareler, olaylar }))
  console.log(ad, 'kare', kareler.length, 'süre', kareler.at(-1)?.[0].toFixed(1))
  await ctx.close()
}
await Promise.all([0, 1, 2].map(async () => { for (let a; (a = sira.shift()); ) await cek(a) }))
await b.close()
