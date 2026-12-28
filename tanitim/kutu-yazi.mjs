// Soru Kutusu reels yazıları: saydam PNG (uygulamanın yazı tipleriyle). OUT=<klasör> node tanitim/kutu-yazi.mjs
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const f = (p) => `data:font/woff2;base64,${fs.readFileSync('node_modules/@fontsource/baloo-2/files/' + p).toString('base64')}`
const img = (p) => `data:image/${p.endsWith('png') ? 'png' : 'webp'};base64,${fs.readFileSync(p).toString('base64')}`
const Y = [
  [0.0, 2.5, 'Çocuğunuz bir soruyu<br><b>yanlış yaptı…</b>'], [2.5, 4.1, 'Peki, sonra<br><b>ne oluyor?</b>'],
  [4.3, 6.35, 'MentaDers’te o soru<br><b>kaybolmuyor!</b>'], [6.4, 8.35, 'Doğruca <b>Soru Kutusu</b>’na<br>düşüyor!'],
  [8.45, 9.9, 'Testi başlatıyor ve…'], [9.95, 11.45, 'Bu kez <b>benzeri</b> geliyor!'], [11.5, 13.45, 'Sayılar farklı,<br><b>ezber yok!</b>'],
  [13.55, 14.28, '<b>Bir doğru!</b>'], [14.32, 15.4, '<b>Bir doğru daha!</b>'], [15.44, 17.8, 'Ve o soru artık<br><b>kutudan çıktı!</b>'],
  [17.88, 19.4, 'Hangi derste<br>zorlandıysa,'], [19.42, 20.72, 'hepsi <b>aynı kutuda!</b>'],
]
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } })
const stil = `<style>@font-face{font-family:B;src:url(${f('baloo-2-latin-ext-800-normal.woff2')});unicode-range:U+0100-02AF,U+1E00-1EFF}@font-face{font-family:B;src:url(${f('baloo-2-latin-800-normal.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent;font-family:B;font-weight:800;color:#24135c;text-align:center;display:grid;place-items:center;width:1080px}
.y{display:inline-block;margin:30px;padding:20px 46px 14px;border-radius:44px;background:#fffffff2;font-size:70px;line-height:1.08;box-shadow:0 14px 34px #1b0d4a55}.y b{color:#f0670a}
.r{display:inline-flex;gap:18px;align-items:center;margin:24px;padding:14px 34px 8px;border-radius:99px;color:#fff;font-size:52px;line-height:1.1;box-shadow:0 10px 24px #1b0d4a55}</style>`
const cek = async (ad, h) => { await p.setContent(stil + h); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(80); await p.locator('.x').screenshot({ path: `${process.env.OUT}/y/${ad}.png`, omitBackground: true }) }
for (const [i, [, , t]] of Y.entries()) await cek(`c${i}`, `<div class="x"><div class="y">${t}</div></div>`)
const rozet = (t, c) => `<div class="x"><div class="r" style="background:${c}">${t}</div></div>`
await cek('yanlis', rozet('✕&nbsp; Yanlış cevap', '#e2383f')); await cek('turkce', rozet('✓&nbsp; Türkçe', '#e8463c')); await cek('hayat', rozet('✓&nbsp; Hayat Bilgisi', '#e0830f'))
await cek('kart', '<div class="x"><div class="y" style="font-size:58px;padding:22px 40px 14px;border:7px solid #ff5a5f;margin:24px">22 − 8 = ? <span style="color:#e2383f">✕</span></div></div>')
await cek('fark', '<div class="x"><div class="y" style="font-size:62px;padding:18px 40px 12px;background:#5b32c9;color:#fff">22 − 8 <span style="color:#ffc046">→</span> 93 − 8</div></div>')
await cek('son', `<div class="x" style="width:1080px;padding:20px"><div style="background:#fffffff5;border-radius:64px;margin:0 60px;padding:56px 40px 48px;box-shadow:0 24px 60px #1b0d4a66">
<img src="${img(process.env.KUTU)}" style="height:250px"><div style="font-size:76px;line-height:1.06;margin-top:20px">Yanlışlar öğrenmeye<br><span style="color:#f0670a">dönüşsün.</span></div>
<div style="font-size:92px;line-height:1;margin-top:44px;color:#1f1a4d"><img src="${img('public/assets/art/logo-tilki.webp')}" style="height:120px;vertical-align:-18px;margin-right:18px">Menta<span style="color:#7a55e0">Ders</span></div><div style="margin-top:22px;color:#24135c;font-size:78px;line-height:1">mentaders.com</div></div></div>`)
fs.writeFileSync(`${process.env.OUT}/y/liste.json`, JSON.stringify(Y)); await b.close()
