/**
 * CİHAZ DENETİMİ — bütün ekranları telefon / tablet / laptop / geniş masaüstü boyutlarında açar ve
 * yerleşim sorunlarını sayar: yatay taşma, ekran dışında kalan düğme, küçük dokunma hedefi, küçük yazı.
 * Sunucu gerektirmez; geliştirme modunda derlenmiş çıktıyı (dist-test) okur:
 *   NODE_ENV=development npx vite build --mode development --outDir dist-test
 *   node scripts/cihaz-denetim.mjs <görüntü klasörü> [ekran adlarının virgüllü listesi] [cihaz adları]
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const out = process.argv[2] ?? 'screenshots'
const secim = (process.argv[3] ?? '').split(',').filter(Boolean)
const cihazSecim = (process.argv[4] ?? '').split(',').filter(Boolean)
const TIP = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' }

export const CIHAZLAR = { tel320: [320, 568], tel360k: [360, 600], tel360: [360, 740], tel414: [414, 896], tab768: [768, 1024], tab1024: [1024, 768], lap1280: [1280, 800], genis1536: [1536, 864] }

/** [ad, sınıf, ekran, oyun mu] */
const EKRANLAR = [
  ['giris', 4, null], ['sinif', 4, { name: 'grade' }],
  ['ana', 4, { name: 'panel' }], ['gorevler', 4, { name: 'panel', sekme: 'gorevler' }], ['oyunlar', 4, { name: 'panel', sekme: 'oyunlar' }],
  ['yol', 4, { name: 'yol', yol: 'fen4' }], ['ada', 4, { name: 'ada', yol: 'fen4', ada: 'u1' }],
  ['oy-yolu', 1, { name: 'okuma-yazma' }], ['mat-yolu', 1, { name: 'matematik-yolu' }], ['hayat-yolu', 1, { name: 'hayat-yolu' }], ['serbest', 3, { name: 'subject', subject: 'matematik', serbest: true }],
  ['rozet', 4, { name: 'hazine', tab: 'rozet' }], ['album', 4, { name: 'hazine', tab: 'album' }], ['sira', 4, { name: 'hazine', tab: 'sira' }],
  ['avatar', 4, { name: 'avatar' }], ['veli', 4, { name: 'parent' }], ['yarisma', 4, { name: 'yarisma' }], ['lobi', 4, { name: 'yarisma', arkadas: 'Gezgin' }],
  ['xox', 4, { name: 'mola', oyun: 'xox' }], ['sos', 4, { name: 'mola', oyun: 'sos' }], ['satranc', 4, { name: 'mola', oyun: 'satranc' }], ['kizma', 4, { name: 'mola', oyun: 'kizma' }], ['birlestir', 4, { name: 'mola', oyun: 'birlestir' }], ['solo', 4, { name: 'mola', oyun: 'solo' }],
  // etkinlik türleri (her soru biçiminden bir örnek)
  ...[
    ['e-secmeli', 4, 'fen4-u1-kayac-maden'], ['e-uzun', 1, 'noktalama-1'], ['e-metin', 1, 'mini-metin'], ['e-balon', 1, 'harf-avi'], ['e-tren', 1, 'hece-treni'], ['e-cumle', 1, 'cumle-kur'],
    ['e-esle', 1, 'buyuk-kucuk'], ['e-yaz', 1, 'm1-islem'], ['e-altalta', 2, 'my2-t3-eldeli'], ['e-sepet', 1, 'm1-sekiller'], ['e-harfyaz', 1, 'oy-a-yaz'], ['e-patlat', 1, 'oy-a-oyun'],
    ['e-kelimeavi', 1, 'oy-e-oyun'], ['e-model', 3, 'fen3-u1-gok-modeli'], ['e-kart', 1, 'hb-a1-kurallar'], ['e-saat', 2, 'my2-t4-saat'], ['e-kesir', 2, 'my2-t4-kesir'], ['e-grafik', 1, 'm1-veri'],
    ['e-blok', 1, 'm1-onluk-birlik'], ['e-terazi', 1, 'm1-terazi'], ['e-aci', 4, 'my4-t6-aci'], ['e-izgara', 1, 'm1-yol'], ['e-para', 1, 'm1-para'],
    ['o-kosu', 1, 'hb-a4-oyun-tur'], ['o-kanat', 1, 'hb-a1-oyun-yol'], ['o-zipla', 1, 'hb-a1-oyun-balon'], ['o-harf', 1, 'hb-a2-oyun-yolculuk'], ['o-firlat', 1, 'hb-a2-oyun-kahraman'], ['o-labirent', 1, 'hb-a3-oyun-bayram-sabahi'], ['o-solucan', 1, 'hb-a3-oyun-hafiza'],
  ].map(([ad, sinif, id]) => [ad, sinif, { name: 'game', gameId: id }, true]),
]

/** sayfada çalışır: yerleşim sorunlarını toplar */
function olc() {
  const W = innerWidth, H = innerHeight
  const gorunur = (e) => { const r = e.getBoundingClientRect(); const c = getComputedStyle(e); return r.width > 1 && r.height > 1 && c.visibility !== 'hidden' && c.display !== 'none' && Number(c.opacity) > 0.05 }
  const kap = (e, yon) => { let k = e.parentElement; while (k) { const o = getComputedStyle(k)[yon]; if (o === 'auto' || o === 'scroll') return k; k = k.parentElement } return null }
  const gizliKap = (e) => { let k = e.parentElement; while (k) { const c = getComputedStyle(k); if (c.overflowX === 'hidden' || c.overflowX === 'clip') return true; k = k.parentElement } return false }
  const ad = (e) => `${e.tagName.toLowerCase()}${e.getAttribute('aria-label') ? `[${e.getAttribute('aria-label').slice(0, 26)}]` : (e.textContent ?? '').trim() ? `"${e.textContent.trim().slice(0, 22)}"` : '.' + String(e.className).slice(0, 22)}`
  const yatay = [], dusey = [], kucuk = [], yazi = []
  for (const e of document.querySelectorAll('button, a, input, [role=button], [role=radio], [role=tab], img, h1, h2, p, li, section, canvas, svg')) {
    if (!gorunur(e)) continue
    const r = e.getBoundingClientRect()
    if (r.bottom < 0 || r.top > H) { /* ekran dışı (kaydırılabilir alan) */ } else if ((r.right > W + 3 || r.left < -3) && !kap(e, 'overflowX') && !(gizliKap(e) && !/^(BUTTON|A|INPUT)$/.test(e.tagName) && !e.getAttribute('role'))) yatay.push(`${ad(e)} ${Math.round(r.left)}..${Math.round(r.right)}`)
    const etkilesim = /^(BUTTON|A|INPUT)$/.test(e.tagName) || e.getAttribute('role')
    if (etkilesim && !e.disabled) {
      // kaydırma kabı yokken ekranın altında/üstünde kalan düğme: ulaşılamaz
      if ((r.top > H - 4 || r.bottom < 4) && !kap(e, 'overflowY')) dusey.push(`${ad(e)} y=${Math.round(r.top)}`)
      else if (r.top >= 0 && r.bottom <= H && Math.min(r.width, r.height) < 34 && e.type !== 'checkbox') kucuk.push(`${ad(e)} ${Math.round(r.width)}×${Math.round(r.height)}`)
    }
  }
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const gor = new Set()
  while (tw.nextNode()) {
    const t = tw.currentNode; if (!t.textContent.trim() || t.textContent.trim().length < 3) continue
    const e = t.parentElement; if (!e || gor.has(e) || !gorunur(e) || e.closest('.sr-only')) continue
    const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) continue
    // dönüşümle ölçeklenen sahneler için gerçek (ekrandaki) boyut
    const fs = parseFloat(getComputedStyle(e).fontSize) * (e.offsetWidth ? r.width / e.offsetWidth : 1)
    if (fs < 10.5) { gor.add(e); yazi.push(`"${t.textContent.trim().slice(0, 18)}" ${fs.toFixed(1)}px`) }
  }
  const kayan = [...document.querySelectorAll('*')].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientHeight > H * 0.4).map((e) => e.scrollHeight - e.clientHeight)
  return { yatay, dusey, kucuk, yazi, sayfaYatay: document.documentElement.scrollWidth - W, kaydirma: Math.max(0, ...kayan) }
}

const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const ozet = {}
for (const [cad, [w, h]] of Object.entries(CIHAZLAR)) {
  if (cihazSecim.length && !cihazSecim.includes(cad)) continue
  const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1100, isMobile: w < 500 })).newPage()
  const errs = []; p.on('pageerror', (e) => errs.push(e.message))
  await p.route('http://mc.local/**', (r) => { let f = decodeURIComponent(new URL(r.request().url()).pathname); if (f === '/') f = '/index.html'; const yol = path.join('dist-test', f); if (!fs.existsSync(yol) || fs.statSync(yol).isDirectory()) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, contentType: TIP[path.extname(yol)] ?? 'application/octet-stream', body: fs.readFileSync(yol) }) })
  await p.goto('http://mc.local/')
  await p.evaluate(() => localStorage.setItem('minik-kasifler-v1', JSON.stringify({ state: { grade: 4, nickname: 'Ecrin', arkadaslar: ['Gezgin'], settings: { voice: false } }, version: 0 })))
  await p.reload(); await sleep(2000)
  for (const [ead, sinif, ekran, oyun] of EKRANLAR) {
    if (secim.length && !secim.includes(ead)) continue
    try {
      await p.evaluate(({ sinif, ekran }) => { const s = window.__mkStore.getState(); if (s.grade !== sinif) window.__mkStore.setState({ grade: sinif }); s.go(ekran ?? { name: 'giris' }) }, { sinif, ekran })
      await sleep(oyun ? 1500 : 1300)
      if (oyun) { await p.getByRole('button', { name: /Başla/ }).first().click({ timeout: 2500 }).catch(() => {}); await sleep(1900) }
      const m = await p.evaluate(olc)
      const sorun = m.yatay.length + m.dusey.length + m.kucuk.length + m.yazi.length + (m.sayfaYatay > 2 ? 1 : 0)
      ;(ozet[ead] ??= {})[cad] = m
      if (sorun) console.log(`${cad.padEnd(9)} ${ead.padEnd(12)} taşma:${m.yatay.length} erişilmez:${m.dusey.length} küçükDüğme:${m.kucuk.length} küçükYazı:${m.yazi.length} | ${[m.yatay[0], m.dusey[0], m.kucuk[0], m.yazi[0]].filter(Boolean).join(' ; ').slice(0, 170)}`)
      await p.screenshot({ path: `${out}/d-${cad}-${ead}.png` })
    } catch (e) { console.log(`${cad} ${ead} HATA: ${String(e.message).slice(0, 90)}`) }
  }
  console.log(`— ${cad} ${w}×${h} bitti; sayfa hatası: ${errs.length}${errs[0] ? ' ' + errs[0].slice(0, 100) : ''}`)
}
await b.close()
fs.writeFileSync(`${out}/denetim.json`, JSON.stringify(ozet))
