// Giriş filmi çekimlerinin ortak parçaları: gerçek uygulama, 2560×1440 kayıt (1280×720 düzen), dokunuş anları kayit.json'a yazılır.
import { chromium } from 'playwright-core'
import fs from 'node:fs'
export const OUT = 'tanitim/cikti/giris', W = 1280, H = 720
export const bekle = (ms) => new Promise((r) => setTimeout(r, ms))
fs.mkdirSync(OUT, { recursive: true })
export const tarayici = () => chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--mute-audio', '--hide-scrollbars', `--force-device-scale-factor=${process.env.OLCEK ?? 2}`, '--use-angle=d3d11', '--enable-gpu', '--disable-features=CalculateNativeWinOcclusion', `--window-size=${W},${H}`] })
export async function kamera(p) {
  const cdp = await p.context().newCDPSession(p), { windowId } = await cdp.send('Browser.getWindowForTarget')
  for (let i = 0, w = W, h = H; i < 6; i++) { await cdp.send('Browser.setWindowBounds', { windowId, bounds: { width: w, height: h } }); await bekle(500); const [x, y] = await p.evaluate(() => [innerWidth, innerHeight]); if (x === W && y === H) break; w += W - x; h += H - y }
  console.log('boy', await p.evaluate(() => [innerWidth, innerHeight, devicePixelRatio]))
  const k = { ad: null }
  cdp.on('Page.screencastFrame', (f) => { cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); if (!k.ad || k.adim) return; const n = `${k.ad}/${String(k.kareler.length).padStart(4, '0')}.jpg`; fs.writeFileSync(`${OUT}/${n}`, Buffer.from(f.data, 'base64')); k.kareler.push([(Date.now() - k.t0) / 1000, n]) })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95 })
  const basla = async (ad) => { fs.rmSync(`${OUT}/${ad}`, { recursive: true, force: true }); fs.mkdirSync(`${OUT}/${ad}`, { recursive: true }); fs.writeFileSync(`${OUT}/${ad}/ilk.jpg`, await p.screenshot({ type: 'jpeg', quality: 95 })); Object.assign(k, { ad, t0: Date.now(), kareler: [[0, `${ad}/ilk.jpg`]], olaylar: [] }) }
  const bitir = () => { if (!k.ad) return; fs.writeFileSync(`${OUT}/${k.ad}/kayit.json`, JSON.stringify({ sure: (Date.now() - k.t0) / 1000, kareler: k.kareler, olaylar: k.olaylar })); console.log(k.ad, k.kareler.length, 'kare', ((Date.now() - k.t0) / 1000).toFixed(1), k.olaylar.map((o) => `${o.ad}@${o.t.toFixed(2)}`).join(' ')); k.ad = null }
  const isaret = (ad, x) => k.ad && k.olaylar.push({ t: (Date.now() - k.t0) / 1000, ad, ...x })
  const tikla = async (yer, ad = 'dokun') => { const q = await yer.first().boundingBox({ timeout: 6000 }), x = q.x + q.width / 2, y = q.y + q.height / 2; isaret(ad, { x, y }); await p.mouse.click(x, y) }
  /** kare kare çekim: her adım bir kare (1/30 sn) sayılır; hareket bilgisayarın hızından bağımsız akıcı olur */
  const adimla = async (n, f) => {
    if (!k.ad) { for (let i = 1; i <= n; i++) { await f(i / n); await bekle(16) } return }
    let t = (Date.now() - k.t0) / 1000; k.adim = true
    for (let i = 1; i <= n; i++) { await f(i / n); t += 1 / 30; const ad = `${k.ad}/a${String(k.kareler.length).padStart(4, '0')}.jpg`; fs.writeFileSync(`${OUT}/${ad}`, await p.screenshot({ type: 'jpeg', quality: 95 })); k.kareler.push([t, ad]) }
    k.t0 = Date.now() - t * 1000; k.adim = false
  }
  const yumusak = (u) => u * u * (3 - 2 * u)
  const surukle = async (a, c, ad = 'surukle') => { const q = await a.first().boundingBox({ timeout: 6000 }), r = await c.first().boundingBox({ timeout: 6000 }); const x0 = q.x + q.width / 2, y0 = q.y + q.height / 2, x1 = r.x + r.width / 2, y1 = r.y + r.height * 0.55; await p.mouse.move(x0, y0); await p.mouse.down(); isaret('tut', { x: x0, y: y0 }); await adimla(16, (u) => p.mouse.move(x0 + (x1 - x0) * yumusak(u), y0 + (y1 - y0) * yumusak(u))); await p.mouse.up(); isaret(ad, { x: x1, y: y1 }) }
  const kaydir = async (dy, ms, sec) => { await p.evaluate((sec) => { let el = sec ? document.querySelector(sec) : document.elementFromPoint(innerWidth / 2, innerHeight * 0.6); while (el && !(el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement; window.__kay = [el || document.scrollingElement, (el || document.scrollingElement).scrollTop] }, sec); await adimla(Math.round(ms / 33), (u) => p.evaluate((d) => { const [el, b] = window.__kay; el.scrollTo({ top: b + d, behavior: 'instant' }) }, dy * yumusak(u))) }
  return { basla, bitir, isaret, tikla, surukle, kaydir }
}
