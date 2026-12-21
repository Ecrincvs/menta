// Gerçek uygulamayı dik tablet boyutunda açar, dokunup kaydırarak kullanır ve sahne sahne kaydeder.
//   node tanitim/kayit.mjs            → tüm sahneler
//   node tanitim/kayit.mjs oyun avatar → yalnızca bu sahneler yeniden kaydedilir
// Çıktı: tanitim/cikti/kayit/<sahne>/ (kareler + kayit.json: kare zamanları, dokunma ve kaydırma olayları)
import fs from 'node:fs'
import { ac, girisYap, git, sleep } from './ortak.mjs'
const W = 768, H = 1024
const sureler = JSON.parse(fs.readFileSync('tanitim/ses2/sureler.json', 'utf8'))
const istenen = process.argv.slice(2)
const KOK = 'tanitim/cikti/kayit'
fs.mkdirSync(KOK, { recursive: true })
const { browser, page } = await ac({ width: W, height: H, dsf: 1.40625 })
const cdp = await page.context().newCDPSession(page)
let kayit = null
cdp.on('Page.screencastFrame', (f) => {
  cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {})
  if (!kayit || kayit.elle) return
  const t = (Date.now() - kayit.t0) / 1000
  if (t - kayit.son < 0.03) return
  kayit.son = t
  const ad = String(kayit.kareler.length).padStart(5, '0') + '.jpg'
  fs.writeFileSync(`${kayit.klasor}/${ad}`, Buffer.from(f.data, 'base64'))
  kayit.kareler.push([+t.toFixed(3), ad])
})
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 86, everyNthFrame: 1 })

const olay = (o) => kayit && kayit.olaylar.push({ t: +((Date.now() - kayit.t0) / 1000).toFixed(3), ...o })
async function kaydir(dy, ms = 900, x = W / 2, y = H * 0.6) {
  olay({ tip: 'kaydir', x, y, dy, ms })
  await page.evaluate(({ dy, ms, x, y }) => new Promise((coz) => {
    let el = document.elementFromPoint(x, y)
    while (el && !(el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement
    el = el || document.scrollingElement
    const b = el.scrollTop, t0 = performance.now()
    const adim = (n) => {
      const k = Math.min(1, (n - t0) / ms)
      el.scrollTop = b + dy * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2)
      if (k < 1) requestAnimationFrame(adim); else coz()
    }
    requestAnimationFrame(adim)
  }), { dy, ms, x, y })
}
async function kaydirKare(dy, ms = 1500, x = W / 2, y = H * 0.6) {
  const bas = (Date.now() - kayit.t0) / 1000
  olay({ tip: 'kaydir', x, y, dy, ms })
  kayit.elle = true
  const n = Math.round((ms / 1000) * 30)
  await page.evaluate(({ x, y }) => {
    let el = document.elementFromPoint(x, y)
    while (el && !(el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement
    window.__kay = el || document.scrollingElement; window.__kay0 = window.__kay.scrollTop
  }, { x, y })
  for (let i = 1; i <= n; i++) {
    const k = i / n, e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2
    await page.evaluate((d) => { window.__kay.scrollTop = window.__kay0 + d }, dy * e)
    const ad = String(kayit.kareler.length).padStart(5, '0') + '.jpg'
    fs.writeFileSync(kayit.klasor + '/' + ad, await page.screenshot({ type: 'jpeg', quality: 86 }))
    kayit.kareler.push([+(bas + i / 30).toFixed(3), ad])
  }
  kayit.t0 = Date.now() - (bas + ms / 1000) * 1000
  kayit.son = bas + ms / 1000
  kayit.elle = false
}
async function dokunXY(x, y, bekle = 700) {
  olay({ tip: 'dokun', x, y })
  await sleep(320)
  await page.mouse.click(x, y)
  await sleep(bekle)
}
async function dokun(loc, bekle = 700) {
  let k = await loc.boundingBox({ timeout: 6000 })
  if (!k) throw new Error('öğe görünmüyor')
  const orta = k.y + k.height / 2
  if (orta > H - 120 || orta < 110) { await kaydir(orta - H * 0.5, 800); await sleep(250); k = await loc.boundingBox() }
  await dokunXY(k.x + k.width / 2, k.y + k.height / 2, bekle)
}
/** adaylardan görünen ilkini verir */
async function bul(...adaylar) {
  for (const a of adaylar) if (await a.first().isVisible().catch(() => false)) return a.first()
  throw new Error('öğe bulunamadı')
}
const dugme = (ad) => page.getByRole('button', { name: ad })
const yazi = (m) => page.getByText(m, { exact: true })
const ekran = () => page.evaluate(() => window.__mkStore.getState().screen.name)
const panel = async (bekle = 1500) => { await page.evaluate(() => window.__mkStore.getState().home()); await sleep(bekle) }

async function sahne(ad, hedefSn, hazirla, oyna, sonra) {
  if (hazirla) await hazirla()
  if (!istenen.length || istenen.includes(ad)) {
    const klasor = `${KOK}/${ad}`
    fs.rmSync(klasor, { recursive: true, force: true }); fs.mkdirSync(klasor, { recursive: true })
    await sleep(600)
    fs.writeFileSync(`${klasor}/00000.jpg`, await page.screenshot({ type: 'jpeg', quality: 86 }))
    kayit = { t0: Date.now(), klasor, kareler: [[0, '00000.jpg']], olaylar: [], son: 0 }
    try { await oyna() } catch (e) { console.log('!', ad, String(e.message).split('\n')[0]) }
    const gecen = (Date.now() - kayit.t0) / 1000
    if (gecen < hedefSn) await sleep((hedefSn - gecen) * 1000)
    const k = kayit; kayit = null
    const sure = +((Date.now() - k.t0) / 1000).toFixed(2)
    fs.writeFileSync(`${klasor}/kayit.json`, JSON.stringify({ ad, sure, kareler: k.kareler, olaylar: k.olaylar }))
    await page.screenshot({ path: `${KOK}/_son-${ad}.jpg`, type: 'jpeg', quality: 60, scale: 'css' })
    console.log(ad, '| süre', sure, '| kare', k.kareler.length, '| olay', k.olaylar.length)
  }
  if (sonra) await sonra()
}
const S = (no, ek = 1.2) => sureler[no] + ek

await sahne('giris', S('01', 1.6), null, async () => {
  await sleep(3200)
  await dokun(page.getByRole('tab', { name: 'Hesap Oluştur' }), 900)
}, async () => { await girisYap(page) })

await sahne('sinif', S('02'), null, async () => {
  await sleep(3600)
  await dokun(dugme(/^2\. Sınıf/), 3200)
}, async () => {
  if ((await ekran()) !== 'panel') { await dugme(/^2\. Sınıf/).click({ force: true }); await sleep(3200) }
})

await sahne('anasayfa', S('03'), panel, async () => {
  await sleep(1500)
  await kaydirKare(330, 1700)
  await sleep(1500)
  await kaydirKare(-330, 1400)
})

await sahne('turkce', S('04'), panel, async () => {
  await sleep(900)
  await dokun(await bul(dugme(/^Türkçe/), yazi('Türkçe')), 2800)
  await kaydir(430, 1900)
  await sleep(900)
})

const dogruCevap = () => page.evaluate(() => {
  const g = document.querySelector('[aria-label="Cevaplar"]')
  if (!g) return null
  let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]
  for (let i = 0; f && i < 12; i++, f = f.return) { const q = f.memoizedProps && f.memoizedProps.q; if (q && typeof q.answer === 'number' && q.options) return { soru: q.prompt, etiket: q.options[q.answer].label } }
  return null
})
await sahne('oyun', 16, async () => { await git(page, { name: 'subject', subject: 'turkce' }); await sleep(2800) }, async () => {
  await sleep(500)
  const oyna = page.locator('xpath=//*[normalize-space(text())="Kelime Hazinesi"]/ancestor::*[.//button][1]//button').first()
  try { await dokun(oyna, 2400) } catch { await git(page, { name: 'game', gameId: 'kelime-hazinesi' }); await sleep(2400) }
  if ((await ekran()) !== 'game') { await git(page, { name: 'game', gameId: 'kelime-hazinesi' }); await sleep(2400) }
  await dokun(dugme(/Başla/), 1500)
  const bitti = page.getByRole('dialog', { name: 'Görevi tamamladın' })
  let onceki = ''
  for (let i = 0; i < 60; i++) {
    if (await bitti.isVisible().catch(() => false)) break
    const devam = page.getByRole('button', { name: 'Devam et', exact: true })
    if (await devam.isVisible().catch(() => false)) { await sleep(900); await dokun(devam, 800); continue }
    const d = await dogruCevap()
    if (!d || d.soru === onceki) { await sleep(300); continue }
    onceki = d.soru
    await sleep(1300)
    await dokun(page.getByRole('group', { name: 'Cevaplar' }).getByRole('button', { name: d.etiket, exact: true }).first(), 1000)
  }
  await sleep(3800)
})

await sahne('matematik', S('07'), panel, async () => {
  await sleep(800)
  await dokun(await bul(dugme(/^Matematik/), yazi('Matematik')), 2800)
  await kaydir(380, 1800)
  await sleep(1100)
  await kaydir(320, 1500)
})

await sahne('gorevler', S('08'), panel, async () => {
  await sleep(700)
  await dokun(dugme(/^Görevler/), 1600)
  await kaydirKare(320, 1700)
  await sleep(900)
  await kaydirKare(-320, 1300)
})

await sahne('oyunlar', S('09'), panel, async () => {
  await sleep(500)
  await dokun(dugme(/^Oyunlar/), 1500)
  await kaydir(160, 1100)
  await sleep(500)
  await dokun(await bul(dugme(/^XOX/), yazi('XOX')), 2400)
  await dokunXY(382, 443, 1900)
  await dokunXY(240, 585, 1500)
})

await sahne('yarisma', S('10'), async () => { await panel(); await dugme(/^Oyunlar/).first().click({ force: true }); await sleep(1200) }, async () => {
  await sleep(600)
  await dokun(await bul(dugme(/^Yarışma Modu/), yazi('Yarışma Modu')), 2600)
  await kaydir(240, 1500)
  await sleep(700)
})

await sahne('basarilar', S('11'), panel, async () => {
  await sleep(500)
  await dokun(dugme(/^Başarılar/), 1900)
  await dokun(await bul(page.getByRole('tab', { name: /Çıkartma Albümü/ }), dugme(/Çıkartma Albümü/), page.getByText('Çıkartma Albümü')), 1500)
  await dokun(await bul(page.getByRole('tab', { name: /Haftanın Sıralaması/ }), dugme(/Haftanın Sıralaması/), page.getByText('Haftanın Sıralaması')), 1500)
})

await sahne('avatar', S('12'), async () => { await git(page, { name: 'avatar' }); await sleep(2200) }, async () => {
  await sleep(700)
  await dokun(await bul(dugme(/Sanatçı/), yazi('Sanatçı')), 1100)
  await dokun(await bul(dugme(/Uzay Kaşifi/), yazi('Uzay Kaşifi')), 1100)
  await dokun(await bul(page.getByRole('tab', { name: /Evcil Dost/ }), dugme(/Evcil Dost/), yazi('Evcil Dost')), 1400)
})

await sahne('ebeveyn', S('13'), async () => { await git(page, { name: 'parent' }); await sleep(1800) }, async () => {
  await sleep(1300)
  await dokun(await bul(dugme(/Ders performansı/), yazi('Ders performansı')), 2000)
  await sleep(600)
  await dokun(await bul(dugme(/Son 7 gün/), yazi('Son 7 gün')), 1800)
  await kaydirKare(200, 1500)
})

await browser.close()
