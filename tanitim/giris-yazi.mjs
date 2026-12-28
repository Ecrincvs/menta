// Giriş filmi: başlıklar, animasyon kartları, zeminler (uygulamanın yazı tipi ve kendi çizimleri).  node tanitim/giris-yazi.mjs
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = 'tanitim/cikti/giris/y'; fs.mkdirSync(OUT, { recursive: true })
const v = (p, t) => `data:${t};base64,${fs.readFileSync(p).toString('base64')}`
const f = (p) => v('node_modules/@fontsource/baloo-2/files/' + p, 'font/woff2'), img = (p) => v('public/assets/art/' + p + '.webp', 'image/webp')
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } })
await p.setContent(`<style>@font-face{font-family:B;src:url(${f('baloo-2-latin-ext-700-normal.woff2')});unicode-range:U+0100-02AF,U+1E00-1EFF}@font-face{font-family:B;src:url(${f('baloo-2-latin-700-normal.woff2')})}
@font-face{font-family:L;src:url(${f('baloo-2-latin-800-normal.woff2')})}
*{box-sizing:border-box}body{margin:0;background:transparent;font-family:B;font-weight:700;color:#16265c;text-align:center}
.x{display:inline-block;padding:36px}
.r{display:inline-block;padding:15px 44px 8px;border-radius:99px;background:#fff;font-size:54px;line-height:1.1;white-space:nowrap;box-shadow:0 10px 26px #0b0a3a38}
.k{width:560px;padding:22px 34px 26px;border-radius:34px;background:#fff;text-align:left;box-shadow:0 18px 40px #0b0a3a45;font-size:46px;line-height:1.15}.k i{font-style:normal;display:inline-block;font-size:28px;color:#fff;border-radius:99px;padding:7px 22px 2px;margin-bottom:12px}
.b{position:relative;width:1010px;padding:52px 56px 38px;border-radius:60px;background:#fff;font-size:86px;line-height:1.08;box-shadow:0 22px 50px #0b0a3a40}
.h{display:flex;align-items:center;gap:34px;padding:30px 60px 24px 34px;border-radius:44px;background:#fff;font-size:74px;line-height:1;white-space:nowrap;box-shadow:0 18px 40px #0b0a3a40}.h s{text-decoration:none;display:grid;place-items:center;width:104px;height:104px;border-radius:50%;background:#22a845;color:#fff;font:900 66px/1 Arial;flex:none}</style><div class="x"></div>`)
const cek = async (ad, h) => { await p.evaluate((h) => { document.querySelector('.x').innerHTML = h }, h); await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())])); await p.locator('.x').screenshot({ path: `${OUT}/${ad}.png`, omitBackground: true }) }
const M = '#1668d8', T = '#d9540b', R = '#6a35dc', Y = '#12814a', K = '#d5262b'
for (const [ad, t, r] of [['sinif', 'Sınıfını seç', R], ['ana', '1–4. sınıf · MEB programına uygun', M], ['yol', 'Her ders bir yol', R], ['ada', 'Her konu bir ada', T], ['turkce', 'Türkçe', K], ['matematik', 'Matematik', M], ['hayat', 'Hayat Bilgisi', Y], ['fen', 'Fen Bilimleri', R], ['sosyal', 'Sosyal Bilgiler', T], ['eslestir', 'Eşleştir', M], ['sirala', 'Sırala', T], ['grupla', 'Grupla', Y], ['coz', 'Çöz', R], ['bilemezse', 'Peki ya bilemezse?', K], ['kutu', 'Soru Kutusu', R], ['bir', '1. doğru', Y], ['iki', '2. doğru', Y], ['oyun', 'Oyun zamanı!', T], ['labirent', 'Labirent', Y], ['zipla', 'Zıpla Geç', M], ['solucan', 'Solucan', Y], ['icinde', 'Her oyunun içinde ders var', T], ['lab', 'Menta Lab', R], ['neden', 'Neden böyle oldu?', T], ['veli', 'Veliler için', R], ['plan', 'Haftalık çalışma planı', M], ['panel', 'Ebeveyn Paneli', R], ['sure', 'Ekran süresi', T], ['ogretmen', 'Öğretmenler için', M], ['kod', 'Sınıfını aç, kodunu paylaş', R], ['uyelik', 'Sınıf Üyeliği', Y], ['pdf', 'PDF’ini yükle', K], ['odev', 'Sorular ayrıldı, ödev hazır', Y], ['kime', 'Ödevi istediğin gibi ver', M], ['dustu', 'Öğrencinin ana sayfasında', T], ['sonuc', 'Sonuçlar tek ekranda', R]]) await cek('r-' + ad, `<div class="r" style="color:${r}">${t}</div>`)
const kart = (ders, r, t) => `<div class="k"><i style="background:${r}">${ders}</i><br>${t}</div>`
const uzun = (t) => `<span style="font-size:36px">${t}</span>` // sorular çekimdekilerle ve etkinliklerin kendi sorularıyla aynı
await cek('k-mat', kart('Matematik', M, uzun('Tren 19.30 saatinde kalkıyor. İstasyona 30 dakika erken gelen yolcu saat kaçta gelmiştir?'))); await cek('k-tr', kart('Türkçe', K, uzun('“öykü” sözcüğünün eş anlamlısı hangisidir?'))); await cek('k-hb', kart('Sosyal Bilgiler', T, uzun('Hindistan’ın başkenti neresidir?')))
await cek('k-mat2', kart('Matematik', M, uzun('Tren 08.15 saatinde kalkıyor. İstasyona 20 dakika erken gelen yolcu saat kaçta gelmiştir?'))); await cek('k-tr2', kart('Türkçe', K, uzun('“fakir” sözcüğünün eş anlamlısı hangisidir?')))
await cek('k-odev', `<div class="k" style="width:480px"><i style="background:${T}">Yeni ödev</i><br>Problemler</div>`)
await cek('kagit', `<div style="position:relative;width:250px;height:320px;background:#fff;border-radius:18px;box-shadow:0 18px 40px #0b0a3a55;padding:70px 26px;border-top:58px solid ${K}"><span style="position:absolute;left:0;right:0;top:-52px;color:#fff;font-size:42px;line-height:1.2">PDF</span>${'<div style="height:12px;border-radius:9px;background:#c9d3ee;margin:0 0 18px"></div>'.repeat(5)}</div>`)
const yuvarlak = (r) => `<div style="width:470px;height:470px;border-radius:50%;overflow:hidden;border:14px solid #fff;box-shadow:0 22px 50px #0b0a3a50"><img src="${r}" style="width:446px;height:446px;object-fit:cover;object-position:top;display:block"></div>`
await cek('veli', yuvarlak(img('giris/kim-veli'))); await cek('cocuk', yuvarlak(img('profil/kitapsever')))
await cek('b1', '<div class="b">“Hadi artık,<br>dersinin başına otur!”</div>'); await cek('b2', `<div class="b">Öğrenmek<br><span style="color:${T}">onlara göre olsun!</span></div>`)
await cek('h1', '<div class="h"><s>✓</s>Reklam yok</div>'); await cek('h2', '<div class="h"><s>✓</s>Açık sohbet yok</div>')
// uygulamadaki asıl logo (src/components/Logo.tsx): lacivert Menta + mor Ders, 800 kalınlık
const logo = (b) => `<div style="display:inline-flex;align-items:center;gap:.2em;font-family:L;font-weight:800;font-size:${b}px;line-height:1;white-space:nowrap"><img src="${img('logo-tilki')}" style="height:1.7em"><span><span style="color:#1f1a4d">Menta</span><span style="color:#7b5fe0">Ders</span></span></div>`
await cek('logo', logo(210))
await cek('adres', `<div style="background:#ea6410;color:#fff;border-radius:99px;padding:24px 70px 12px;font-size:84px;line-height:1.1;box-shadow:0 18px 40px #0b0a3a55">mentaders.com</div>`)
await cek('dene', `<div class="r" style="font-size:66px;color:${M}">Üye olmadan dene</div>`)
await cek('kutu', `<img src="${img('kutu/kutu')}" style="height:470px;filter:drop-shadow(0 22px 26px #1b0d4a55)">`)
await cek('yildiz', '<svg width="260" height="260" viewBox="0 0 24 24" style="filter:drop-shadow(0 10px 14px #0b0a3a50)"><path d="M12 1.8l3.1 6.4 7 1-5.1 4.9 1.2 7L12 17.8l-6.2 3.3 1.2-7L1.9 9.2l7-1z" fill="#ffc928" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>')
await cek('carpi', '<div style="width:130px;height:130px;border-radius:50%;background:#e8323a;color:#fff;border:9px solid #fff;font:900 80px/110px Arial;box-shadow:0 12px 28px #0b0a3a55">✕</div>')
await cek('ok', `<svg width="190" height="120" viewBox="0 0 190 120"><path d="M14 60h140M112 20l46 40-46 40" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></svg>`)
await cek('findik', `<img src="${img('characters/findik-cheer')}" style="height:620px">`)
for (const [ad, a, c] of [['acik', '#ffffff', '#e4dcff'], ['mavi', '#6fc0ff', '#1668d8'], ['turuncu', '#ffc866', '#ee6c12'], ['mor', '#b99aff', '#6a35dc'], ['yesil', '#7fdfa6', '#148a58']]) {
  await p.setContent(`<style>body{margin:0}</style><div style="width:1920px;height:1080px;position:relative;overflow:hidden;background:radial-gradient(circle 1300px at 30% 20%,${a},${c} 95%)"><svg width="1920" height="1080" style="position:absolute;inset:0"><path d="M0 860C360 720 700 980 1100 860S1720 740 1920 850V1080H0z" fill="#fff" opacity=".12"/><path d="M0 960C420 860 820 1040 1240 950S1760 880 1920 940V1080H0z" fill="#fff" opacity=".12"/><circle cx="1690" cy="150" r="210" fill="#fff" opacity=".09"/><circle cx="140" cy="560" r="130" fill="#fff" opacity=".08"/></svg></div>`); await p.screenshot({ path: `${OUT}/z-${ad}.png` })
}
await b.close()
