// Yarışma Modu: gerçek maçlar oynatılır; her soruda kutusundan taşan yazı/görsel aranır.
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
const TIP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.mjs': 'text/javascript' }
const sleep = (n) => new Promise((r) => setTimeout(r, n))
const kesif = process.argv.includes('--kesif')
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const olc = () => {
  const sorun = []
  const tasiyor = (el, ad) => {
    const k = el.getBoundingClientRect()
    if (el.scrollWidth > el.clientWidth + 2) sorun.push(`${ad}: içerik ${el.scrollWidth} > kutu ${el.clientWidth}`)
    for (const c of el.querySelectorAll('*')) { const r = c.getBoundingClientRect(); if (r.width && (r.right > k.right + 2 || r.left < k.left - 2 || r.bottom > k.bottom + 3 || r.top < k.top - 3)) { sorun.push(`${ad}: “${(c.textContent || c.tagName).slice(0, 26)}” kutunun dışında`); break } }
    if (k.right > innerWidth + 1) sorun.push(`${ad}: ekranın dışında`)
  }
  const grup = document.querySelectorAll('[role=group][aria-label=Cevaplar] button')
  grup.forEach((el) => tasiyor(el, `şık “${(el.getAttribute('aria-label') || '').slice(0, 30)}”`))
  const p = document.querySelector('.mk-display.text-center.leading-snug')
  if (p?.parentElement) tasiyor(p.parentElement, 'soru')
  const yazi = [...grup].map((el) => parseFloat(getComputedStyle(el.querySelector('span[lang]') || el).fontSize)).filter(Boolean)
  return { sorun, soru: p?.textContent?.slice(0, 60) ?? '', sik: grup.length, enKucukYazi: yazi.length ? Math.min(...yazi) : null, yatay: document.documentElement.scrollWidth - innerWidth }
}
const CIHAZ = [['kucuk-tel', 360, 640], ['telefon', 390, 844], ['dik-tablet', 820, 1180], ['yatay-tel', 844, 390], ['pc', 1366, 768]]
let toplamSoru = 0
const gorulen = new Set()
const yalniz = process.argv.find((x) => x.startsWith('--c='))?.slice(4).split(',')
for (const [cad, w, h] of CIHAZ.filter((c) => !yalniz || yalniz.includes(c[0]))) {
  const HEPSI = [[4, 'duello', 'Sosyal Bilgiler'], [4, 'canli', 'Genel Kültür'], [3, 'duello', 'Fen Bilimleri'], [2, 'canli', 'Türkçe'], [1, 'duello', 'Matematik'], [3, 'canli', 'Mantık']]
  const secili = cad === 'kucuk-tel' ? HEPSI : cad === 'telefon' ? [HEPSI[0], HEPSI[1], HEPSI[3]] : cad === 'pc' ? [HEPSI[0], HEPSI[5]] : [HEPSI[0], HEPSI[2], HEPSI[4]]
  for (const [sinif, mod, kat] of kesif ? [[4, 'duello', 'Türkçe']] : yalniz ? (cad === 'yatay-tel' ? [HEPSI[0], HEPSI[5]] : [HEPSI[3], HEPSI[5]]) : secili) {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000 })).newPage()
    const errs = []; p.on('pageerror', (e) => errs.push(e.message))
    await p.route('http://mc.local/**', (r) => { let f = decodeURIComponent(new URL(r.request().url()).pathname); if (f === '/') f = '/index.html'; const yol = path.join('dist-test', f); if (!fs.existsSync(yol) || fs.statSync(yol).isDirectory()) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, contentType: TIP[path.extname(yol)] ?? 'application/octet-stream', body: fs.readFileSync(yol) }) })
    await p.goto('http://mc.local/')
    await p.evaluate((sinif) => localStorage.setItem('minik-kasifler-v1', JSON.stringify({ state: { grade: sinif, nickname: 'Ecrin', settings: { voice: false, sfx: false } }, version: 0 })), sinif)
    await p.reload(); await sleep(1500)
    await p.evaluate(() => window.__mkStore.getState().go({ name: 'yarisma' })); await sleep(1200)
    const dugmeler = () => p.evaluate(() => [...document.querySelectorAll('button')].filter((x) => x.getBoundingClientRect().width).map((x) => (x.getAttribute('aria-label') || x.innerText).replace(/\s+/g, ' ').slice(0, 28)))
    if (kesif) console.log('1:', (await dugmeler()).join(' | '))
    const tikla = async (ad) => { const l = p.getByRole('button', { name: ad }).first(); if (await l.count()) { await l.click({ timeout: 4000 }).catch(() => {}); await sleep(900); return true } return false }
    try {
      // mod sekmesi → kur → devam → başlat
      await tikla(mod === 'duello' ? /İkili|Düello/ : /Canlı|Hızlı/)
      if (kesif) console.log('2:', (await dugmeler()).join(' | '))
      await tikla(mod === 'duello' ? /İkili Yarışı Başlat/ : /Yarışma Oluştur/)
      if (kesif) console.log('3:', (await dugmeler()).join(' | '))
      await p.getByRole('button', { name: kat, exact: true }).first().click({ timeout: 3000 }).catch(() => console.log('  kategori seçilemedi', kat))
      await p.getByRole('button', { name: '8', exact: true }).first().click({ timeout: 3000 }).catch(() => {})
      await p.getByRole('button', { name: '10 sn', exact: true }).first().click({ timeout: 3000 }).catch(() => {})
      await sleep(300)
      await tikla(/^Devam|Devam$/)
      if (kesif) console.log('4:', (await dugmeler()).join(' | '))
      await tikla(/Başlat|Başla/)
      if (kesif) { await sleep(1500); console.log('5:', (await dugmeler()).join(' | ')); await p.screenshot({ path: 'screenshots/_yar-kesif.png' }); break }
      let sonSoru = '', n = 0, bos = 0
      for (let i = 0; i < 200 && n < 8; i++) {
        await sleep(450)
        const m = await p.evaluate(olc)
        if (!m.sik) { if (++bos > 40) break; await tikla(/Devam|Sonraki|Geç/).catch(() => {}); continue }
        bos = 0
        if (m.soru === sonSoru) continue
        sonSoru = m.soru; n++; toplamSoru++; gorulen.add(m.soru)
        if (m.sorun.length || m.yatay > 1) console.log(`✗ ${cad} ${sinif}.sınıf ${mod} ${kat} | ${m.soru} | ${m.sorun.slice(0, 3).join(' ; ')} | yatay:${m.yatay}`)
        if (m.enKucukYazi !== null && m.enKucukYazi < 11) console.log(`  küçük yazı ${m.enKucukYazi}px | ${cad} ${mod} | ${m.soru}`)
        if (n === 3 || n === 5) await p.screenshot({ path: `screenshots/_yar-${cad}-${mod}-${kat.slice(0, 3)}-${n}.png` })
        // şıklara dokun (iki oyuncu varsa ikisi için de)
        const sik = p.locator('[role=group][aria-label=Cevaplar]')
        for (let k = 0; k < await sik.count(); k++) await sik.nth(k).locator('button').nth(i % 3).click({ timeout: 1500 }).catch(() => {})
        await sleep(600)
        const c = await p.evaluate(olc) // cevap açıklanınca da ölç
        if (c.sorun.length) console.log(`✗ (cevap sonrası) ${cad} ${sinif}.sınıf ${mod} ${kat} | ${c.soru} | ${c.sorun.slice(0, 2).join(' ; ')}`)
      }
      console.log(`${cad.padEnd(10)} ${sinif}.sınıf ${mod.padEnd(6)} ${kat.padEnd(15)} soru:${n} hata:${errs.length} ${errs[0] ?? ''}`)
    } catch (e) { console.log('✗✗', cad, sinif, mod, String(e.message).split('\n')[0].slice(0, 140)) }
    await p.context().close()
  }
  if (kesif) break
}
console.log('toplam ölçülen soru:', toplamSoru, '| farklı soru:', gorulen.size)
await b.close()
