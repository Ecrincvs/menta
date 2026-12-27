// "4 dilek" reels kartları ve zeminleri (uygulamanın yazı tipi ve çizimleriyle).  node tanitim/dilek-yazi.mjs
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = 'tanitim/cikti/dilek/y'; fs.mkdirSync(OUT, { recursive: true })
const v = (p, t) => `data:${t};base64,${fs.readFileSync(p).toString('base64')}`
const f = (p) => v('node_modules/@fontsource/baloo-2/files/' + p, 'font/woff2'), img = (p) => v('public/assets/art/' + p + '.webp', 'image/webp')
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } })
const stil = `<style>@font-face{font-family:B;src:url(${f('baloo-2-latin-ext-800-normal.woff2')});unicode-range:U+0100-02AF,U+1E00-1EFF}@font-face{font-family:B;src:url(${f('baloo-2-latin-800-normal.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent;font-family:B;font-weight:800;color:#1f1a4d;text-align:center;width:1080px}
.x{display:inline-block;padding:40px}
.d{position:relative;width:920px;padding:62px 40px 44px;border-radius:70px;background:#fff;font-size:104px;line-height:1.04;box-shadow:0 22px 50px #0b0a3a40}.d i{font-style:normal;display:block;font-size:74px;color:#6b678f;margin-bottom:10px}
.d:after{content:"";position:absolute;left:50%;bottom:-52px;margin-left:-46px;border:46px solid transparent;border-top:60px solid #fff;border-bottom:0}
.r{display:inline-flex;gap:20px;align-items:center;padding:20px 48px 12px;border-radius:99px;background:#fff;font-size:72px;line-height:1.1;white-space:nowrap;box-shadow:0 14px 32px #0b0a3a38}
.k{padding:22px 44px 14px;border-radius:40px;background:#fff;border:8px solid #ff5a5f;font-size:70px;line-height:1.1}</style>`
const cek = async (ad, h) => { await p.setContent(stil + `<div class="x">${h}</div>`); await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())])); await p.locator('.x').screenshot({ path: `${OUT}/${ad}.png`, omitBackground: true }) }
const D = [['ders çalışırken', 'odaklansa!', '#0f7be0'], ['matematiği', 'sevse!', '#e8590c'], ['yanlışlarından', 'öğrense!', '#7a3ff0'], ['“bir soru daha”', 'dese!', '#12924f']]
for (const [i, [a, c, r]] of D.entries()) await cek('d' + i, `<div class="d"><i>Keşke</i>${a}<br><span style="color:${r}">${c}</span></div>`)
for (const [ad, t, r] of [['plan', 'Çalışma Planım', '#0f7be0'], ['ders', 'Dersler', '#7a3ff0'], ['turkce', 'Türkçe', '#e03b45'], ['matematik', 'Matematik', '#0f7be0'], ['hayat', 'Hayat Bilgisi', '#12924f'], ['yol', 'Her konu bir yol', '#7a3ff0'], ['ada', 'Her durakta yeni etkinlik', '#e8590c'], ['yanlis', 'Yanlış mı yaptı?', '#e03b45'], ['kutu', 'Soru Kutusu', '#7a3ff0'], ['benzer', 'Benzeri geliyor!', '#12924f'], ['oyun', 'Oyun zamanı!', '#e8590c'], ['labirent', 'Labirent', '#12924f'], ['zipla', 'Zıpla Geç', '#0f7be0'], ['solucan', 'Solucan', '#12924f'], ['tekrar', 'Oynarken tekrar!', '#e8590c'], ['lab', 'Menta Lab', '#7a3ff0'], ['deney', '20 deney', '#e8590c']]) await cek('r-' + ad, `<div class="r" style="color:${r}">${t}</div>`)
await cek('kart', '<div class="k">69 − 8 = ? <span style="color:#e2383f">✕</span></div>')
await cek('veli', `<div style="width:640px;height:640px;border-radius:50%;overflow:hidden;border:16px solid #fff;box-shadow:0 22px 50px #0b0a3a50"><img src="${img('giris/kim-veli')}" style="width:612px;margin:-2px"></div>`)
await cek('logo', `<div style="background:#fff;border-radius:80px;padding:60px 70px 40px;box-shadow:0 26px 60px #0b0a3a45"><img src="${img('logo-tilki')}" style="height:250px;display:block;margin:0 auto 14px"><div style="font-size:158px;line-height:1">Menta<span style="color:#7a55e0">Ders</span></div></div>`)
await cek('son', `<div style="width:940px;background:#fff;border-radius:80px;padding:56px 30px 54px;box-shadow:0 26px 60px #0b0a3a45"><div style="font-size:132px;line-height:1"><img src="${img('logo-tilki')}" style="height:150px;vertical-align:-26px;margin-right:16px">Menta<span style="color:#7a55e0">Ders</span></div><div style="font-size:92px;line-height:1.05;margin-top:36px;color:#e8590c">Öğrenirken eğlen!</div></div>`)
await cek('adres', `<div style="background:#f0670a;color:#fff;border-radius:99px;padding:30px 80px 18px;font-size:98px;line-height:1.05;box-shadow:0 20px 44px #0b0a3a55">mentaders.com</div>`)
await cek('kutu', `<img src="${img('kutu/kutu')}" style="height:470px;filter:drop-shadow(0 22px 26px #1b0d4a55)">`)
await cek('carpi', '<div style="width:150px;height:150px;border-radius:50%;background:#e8323a;color:#fff;border:9px solid #fff;font:900 96px/130px Arial;box-shadow:0 12px 28px #0b0a3a55">✕</div>')
await cek('findik', `<img src="${img('characters/findik-cheer')}" style="height:620px">`)
await p.setViewportSize({ width: 2600, height: 2600 })
for (const [ad, a, c] of [['mavi', '#5bb8ff', '#1668d8'], ['turuncu', '#ffc053', '#f0670a'], ['mor', '#b48bff', '#6a35dc'], ['yesil', '#6fdc9a', '#148a58']]) {
  const isin = Array.from({ length: 12 }, (_, i) => `rgba(255,255,255,.09) ${i * 30}deg ${i * 30 + 15}deg,transparent ${i * 30 + 15}deg ${i * 30 + 30}deg`).join(',')
  await p.setContent(`<style>body{margin:0}</style><div style="width:2600px;height:2600px;background:conic-gradient(from 7deg at 50% 50%,${isin}),radial-gradient(circle 1250px at 50% 50%,${a},${c} 92%)"></div>`); await p.screenshot({ path: `${OUT}/z-${ad}.png` })
}
await b.close()
