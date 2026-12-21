/** Yeni tasarımlı deneyi bütün ekran boyutlarında açar; taşma ve ekrana sığma denetimi. DENEY=fasulye node scripts/lab-ekran.mjs */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
fs.mkdirSync('screenshots/lab', { recursive: true })
const HEPSI = [[1920, 1080], [1600, 900], [1536, 730], [1366, 768], [1366, 625], [1280, 585], [1180, 820], [1024, 768], [820, 1180], [768, 1024], [430, 932], [390, 844], [360, 740], [320, 568], [844, 390], [740, 360], [667, 375]]
/** BOY=844x390,667x375 yalnızca bu boyutlar */
const EKRAN = process.env.BOY ? HEPSI.filter((e) => process.env.BOY.split(',').includes(e.join('x'))) : HEPSI
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' })
const p = await (await b.newContext({ viewport: { width: 1600, height: 900 } })).newPage()
let sorun = 0
p.on('pageerror', (e) => { sorun++; console.log('HATA', e.message) })
await p.goto('http://localhost:5173', { waitUntil: 'commit' })
await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore)
await p.evaluate((id) => { window.__mkStore.setState({ grade: 1 }); window.__mkStore.getState().go({ name: 'deney', id }) }, process.env.DENEY ?? 'fasulye')
const cek = async (ek) => {
  for (const [w, h] of EKRAN) {
    await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(330)
    const [yan, asagi] = await p.evaluate(() => { const s = document.querySelector('[data-screen] .overflow-y-auto'); return [s.scrollWidth - s.clientWidth, s.scrollHeight - s.clientHeight] })
    const kotu = yan > 0 || (ek === 'dene' || ek === 'son' ? asagi > 0 : false)
    if (kotu) sorun++
    console.log(kotu ? '✗' : '•', ek, `${w}x${h}`, `yana ${yan} aşağı ${asagi}`)
    await p.screenshot({ path: `screenshots/lab/ekran-${ek}-${w}x${h}.png` })
  }
  await p.setViewportSize({ width: 1600, height: 900 })
}
await p.locator('svg[role=group], aside[data-yan]').first().waitFor(); await p.waitForTimeout(900); await cek('dene')
const YAP = { fasulye: [['Pamuk', 700], ['Fasulye Tohumu', 700], ['Su Kabı', 2700], ['Güneş Işığı', 700], ['Deneyi Başlat!', 100]], yuzme: [['Ördek', 300], ['Taş', 300], ['Tahta Blok', 300], ['Anahtar', 300], ['Plastik Top', 300], ['Madenî Para', 300], ['Yaprak', 3000], ['Taş, dipte', 100], ['Metal anahtar, dipte', 100], ['Madenî para, dipte', 100]], trafik: [['DUR', 4300], ['GEÇ', 500], ['Sola bak', 300], ['Sağa bak', 300], ['Sola bak', 1100], ...Array(4).fill(['Çocuğu yürüt', 800])], besinler: [['Elma', 150], ['Sağlıklı besinler sepeti', 500], ['Havuç', 150], ['Sağlıklı besinler sepeti', 500], ['Süt', 150], ['Sağlıklı besinler sepeti', 500], ['Balık', 150], ['Sağlıklı besinler sepeti', 500], ['Şeker', 150], ['Sağlıksız, az tüketilmeli sepeti', 500], ['Donut', 150], ['Sağlıksız, az tüketilmeli sepeti', 500], ['Brokoli', 150], ['Sağlıklı besinler sepeti', 500], ['Gazlı İçecek', 150], ['Sağlıksız, az tüketilmeli sepeti', 500]], 'gizemli-kutu': [['Kulak', 200], ['Zil', 2700], ['Burun', 200], ['Çiçek', 2700], ['Dil', 200], ['Limon', 2700], ['Deri / El', 200], ['Pelüş Ayı', 2700], ['Göz', 200], ['Elma', 2700]], 'itme-cekme': [['100 gram', 400], ['Yayı İt!', 3000], ['İpi Çek!', 900], ['Ahşap', 2600], ['Güçlü', 100], ['Yayı İt!', 3000]], 'geri-donusum': [['Plastik Şişe', 150], ['Plastik kutusu', 700], ['Gazete', 150], ['Kâğıt kutusu', 700], ['Cam Kavanoz', 150], ['Cam kutusu', 700], ['Cam Şişe', 150], ['Cam kutusu', 700], ['Konserve Kutusu', 150], ['Metal kutusu', 700], ['Karton Kutu', 150], ['Kâğıt kutusu', 700], ['Metal Kutu', 150], ['Metal kutusu', 700], ['Plastik Kova', 150], ['Plastik kutusu', 700]], tatlar: [['Limon', 150], ['Ekşi bölgesi, sol', 600], ['Bal', 150], ['Tatlı bölgesi', 600], ['Tuzlu Kraker', 150], ['Tuzlu bölgesi, sol', 600], ['Acı Biber', 150], ['Acı bölgesi', 600], ['Çikolata', 150], ['Tatlı bölgesi', 600], ['Turşu', 150], ['Ekşi bölgesi, sağ', 600], ['Zeytin', 150], ['Tuzlu bölgesi, sağ', 600], ['Kahve', 150], ['Acı bölgesi', 600]], 'dogal-yapay': [['Şelale', 150], ['Doğal çevre', 500], ['Apartman', 150], ['Yapay çevre', 500], ['Orman', 150], ['Doğal çevre', 500], ['Köprü', 150], ['Yapay çevre', 500], ['Dağ', 150], ['Doğal çevre', 500], ['Oyun Parkı', 150], ['Yapay çevre', 500], ['Mağara', 150], ['Doğal çevre', 500], ['Karayolu', 150], ['Yapay çevre', 500]], pusula: [['Pusulayı Döndür!', 1800], ['Rusya', 250], ['Pusulayı Döndür!', 1800], ['İran', 250], ['Pusulayı Döndür!', 1800], ['Mısır', 250], ['Pusulayı Döndür!', 1800], ['Yunanistan', 250], ['Pusulayı Döndür!', 1800], ['Gürcistan', 250], ['Pusulayı Döndür!', 1800], ['Irak', 250], ['Pusulayı Döndür!', 1800], ['Libya', 250], ['Pusulayı Döndür!', 1800], ['Bulgaristan', 250]], mevsimler: [['Güneş Gözlüğü', 150], ['Yaz valizi', 600], ['Şort', 150], ['Yaz valizi', 600], ['Mayo', 150], ['Yaz valizi', 600], ['Güneş Şapkası', 150], ['Yaz valizi', 600], ['Yağmurluk', 150], ['Sonbahar valizi', 600], ['Spor Ayakkabı', 150], ['Sonbahar valizi', 600], ['Atkı ve Bere', 150], ['Kış valizi', 600], ['Kalın Mont', 150], ['Kış valizi', 600], ['Kar Botu', 150], ['Kış valizi', 600], ['Kar Eldiveni', 150], ['Kış valizi', 600], ['Şemsiye', 150], ['İlkbahar valizi', 600], ['Hırka', 150], ['İlkbahar valizi', 600]], renkler: ['Mavi Boya', 'Sarı Boya', 'Karıştırma Fırçası', 'Sünger', 'Sarı Boya', 'Kırmızı Boya', 'Karıştırma Fırçası', 'Sünger', 'Mavi Boya', 'Kırmızı Boya', 'Karıştırma Fırçası'].map((x) => [x, x.startsWith('K') && x.endsWith('sı') ? 2500 : 1700]) }
/** ARA=6,9 → o adımlardan sonra da (bekleme bitmeden) görüntü alır */
const ARA = (process.env.ARA ?? '').split(',').filter(Boolean).map(Number)
let say = 0
const SON = /Neden böyle oldu|Deneyi Tamamla/
for (const [n, t] of YAP[process.env.DENEY ?? 'fasulye']) { await p.getByRole('button', { name: n, exact: true }).click({ force: true }); if (ARA.includes(++say)) { await p.waitForTimeout(700); await cek(`ara${say}`) } await p.waitForTimeout(t) }
await p.getByRole('button', { name: SON }).waitFor({ timeout: 20000 }); await p.waitForTimeout(900); await cek('son')
await p.getByRole('button', { name: SON }).click({ force: true }); await p.waitForTimeout(3200); await cek('ogren')
await b.close()
process.exit(sorun ? 1 : 0)
