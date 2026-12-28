/** Ham ekranlardan Google Ads görselleri. HAM=<klasör> OUT=<klasör> node scripts/reklam-kompozit.mjs */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const { HAM, OUT = 'docs/magaza/google-ads' } = process.env
const uri = (f, t) => `data:${t};base64,${fs.readFileSync(f).toString('base64')}`
const yazi = (ad, k, r, ek = '') => ['latin', 'latin-ext'].map((a) => `@font-face{font-family:${k};font-weight:${r};src:url(${uri(`node_modules/@fontsource/${ad}/files/${ad}-${a}-${r}-normal.woff2`, 'font/woff2')});${a === 'latin-ext' ? 'unicode-range:U+0100-02BA,U+1E00-1E9F,U+20A0-20C0' : 'unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F'}}`).join('')
const FONT = yazi('baloo-2', 'B', 800) + yazi('nunito', 'N', 700)
const TILKI = uri('public/assets/art/logo-tilki.webp', 'image/webp')
const SAHNE = [
  ['1-ana-sayfa', 'Öğrenirken<br>eğlen!', '1–4. sınıf için oyunla öğrenme', 'ana', 'ana', '#efe9ff', '#cdbcff'],
  ['2-matematik', 'Matematik<br>oyuna dönüşsün!', 'Sürükle, say, topla', 'elma', null, '#eefbe4', '#bfe8a4'],
  ['3-menta-lab', 'Dokun, dene,<br>keşfet!', 'Menta Lab’da 20 sanal deney', 'deney-geri', 'deney-geri', '#e6f7ff', '#a9dcf7'],
  ['4-uzay', 'Uzayı<br>keşfet!', 'Dünya nasıl döner? Dene ve gör', 'deney-dunya', 'deney-dunya', '#fff3dc', '#ffd28a'],
  ['5-karakter', 'Kendi kaşifini<br>oluştur!', 'Karakterini seç, maceraya başla', 'avatar', 'avatar', '#ffeee6', '#ffc3a3'],
]
// tw: tablet genişliği, tx/ty konumu; pw: telefon
const BOY = {
  yatay: { w: 1200, h: 628, fs: 62, tw: 690, tx: 470, ty: 104, pw: 170, px: 1006, py: 222, mx: 46, my: 170, lx: 46, ly: 44, al: 'left', mw: 420 },
  kare: { w: 1200, h: 1200, fs: 92, tw: 1010, tx: 60, ty: 484, pw: 270, px: 880, py: 580, mx: 0, my: 140, lx: 0, ly: 48, al: 'center', mw: 1200 },
  dikey: { w: 960, h: 1200, fs: 82, tw: 830, tx: 40, ty: 500, pw: 262, px: 662, py: 610, mx: 0, my: 150, lx: 0, ly: 52, al: 'center', mw: 960 },
}
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const p = await b.newPage()
for (const [ad, baslik, alt, tab, tel, r1, r2] of SAHNE) for (const [boy, k] of Object.entries(BOY)) {
  const tx = tel ? k.tx : boy === 'yatay' ? k.tx : (k.w - k.tw) / 2
  const cihaz = (f, x, y, w, kal, r) => `<img src="${uri(`${HAM}/${f}.png`, 'image/png')}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;box-sizing:border-box;border:${kal}px solid #1d1a2f;border-radius:${r}px;box-shadow:0 24px 50px #2a1d6640">`
  await p.setViewportSize({ width: k.w, height: k.h })
  await p.setContent(`<style>${FONT}*{margin:0}body{width:${k.w}px;height:${k.h}px;overflow:hidden;position:relative;background:radial-gradient(circle at 72% 65%,#fff 0,transparent 55%),linear-gradient(135deg,${r1},${r2})}h1{font:800 ${k.fs}px/1.02 B;color:#1f1a4d;letter-spacing:-.01em}p{font:700 ${k.fs * 0.41}px/1.3 N;color:#4a4470;margin-top:${k.fs * 0.16}px}</style>
  <div style="position:absolute;left:${k.lx}px;top:${k.ly}px;${k.al === 'center' ? 'width:100%;justify-content:center;' : ''}display:flex;align-items:center;gap:10px;font:800 ${k.al === 'center' ? 48 : 38}px/1 B"><img src="${TILKI}" style="height:1.6em"><span><span style="color:#1f1a4d">Menta</span><span style="color:#7b5fe0">Ders</span></span></div>
  <div style="position:absolute;left:${k.mx}px;top:${k.my}px;width:${k.mw}px;text-align:${k.al}"><h1>${boy === 'yatay' ? baslik : baslik}</h1><p>${alt}</p></div>
  ${cihaz(`tablet-${tab}`, tx, k.ty, k.tw, k.tw * 0.014, k.tw * 0.032)}${tel ? cihaz(`telefon-${tel}`, k.px, k.py, k.pw, k.pw * 0.03, k.pw * 0.12) : ''}`)
  await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]))
  await p.screenshot({ path: `${OUT}/reklam-${ad}-${boy}-${k.w}x${k.h}.png` })
}
await b.close()
