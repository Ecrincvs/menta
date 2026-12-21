/**
 * Menta Lab uçtan uca test: 20 deneyin hepsini gerçek Chrome'da baştan sona çözer, her adımda görüntü alır.
 *   npm run dev (ayrı terminalde) → npm run lab-test            (tablet)
 *   CIHAZ=telefon npm run lab-test · SADECE=trafik,devre npm run lab-test
 * Çözüm dili: 't:Ad' tepsiden dokun · 'd:Ad' sahnede/düğmede dokun · 'k:Kaydırıcı=v1,v2' kaydır · 's:Seçenek' soruya cevap
 *             'x:…' yanlış deneme (adım ilerlememeli) · 'b:ms' bekle · 'a:N' N adım bitmiş olmalı · 'r:Eşya>Hedef' gerçek sürükleme
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const URL = process.env.URL ?? 'http://localhost:5173'
const CHROME = process.env.CHROME ?? ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p))
const CIHAZ = process.env.CIHAZ ?? 'tablet'
const EKRAN = CIHAZ === 'telefon' ? { width: 360, height: 740 } : { width: 1180, height: 820 }
const OUT = path.resolve('screenshots/lab')
fs.mkdirSync(OUT, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const COZUM = {
  fasulye: ['b:500', 'g', 'x:t:Su Kabı', 'r:Pamuk>Kavanoz', 'a:1', 'b:900', 'g', 't:Fasulye Tohumu', 'a:2', 't:Su Kabı', 'b:1100', 'g', 'b:1500', 'a:3', 'r:Güneş Işığı>Kavanoz', 'a:4', 'b:1000', 'g', 'd:Deneyi Başlat', 'b:5600', 'g', 'b:6000', 'a:5', 'b:900', 'g'],
  yuzme: ['r:Ördek>Akvaryum', 'b:1250', 'g', 't:Taş', 'b:1500', 'g', 't:Tahta Blok', 't:Anahtar', 't:Plastik Top', 't:Madenî Para', 'r:Yaprak>Akvaryum', 'b:2700', 'a:1', 'g', 'x:d:Plastik top, suyun üstünde', 'd:Taş, dipte', 'd:Metal anahtar, dipte', 'd:Madenî para, dipte', 'a:2', 'b:500', 'g'],
  renkler: ['x:t:Karıştırma Fırçası', 'r:Mavi Boya>Karıştırma kabı', 'b:700', 'g', 'b:1100', 'r:Sarı Boya>Karıştırma kabı', 'b:1000', 'g', 'b:800', 't:Karıştırma Fırçası', 'b:1000', 'g', 'b:1500', 'a:1', 'g', 't:Sünger', 'b:1200', 'x:t:Mavi Boya', 'b:1700', 't:Kırmızı Boya', 'b:1700', 'x:t:Karıştırma Fırçası', 'b:2500', 't:Sünger', 'b:1200', 't:Kırmızı Boya', 'b:1700', 't:Sarı Boya', 'b:1700', 't:Su Kabı', 'b:1300', 't:Karıştırma Fırçası', 'b:2500', 'a:2', 'g', 't:Sünger', 'b:1200', 't:Kırmızı Boya', 'b:1700', 't:Mavi Boya', 'b:600', 'g', 'b:1100', 't:Karıştırma Fırçası', 'b:2500', 'a:3', 'g'],
  besinler: ['x:r:Şeker>Sağlıklı besinler sepeti', 'r:Elma>Sağlıklı besinler sepeti', 'g', 't:Şeker', 'd:Sağlıksız, az tüketilmeli sepeti', 't:Havuç', 'd:Sağlıklı besinler sepeti', 't:Süt', 'd:Sağlıklı besinler sepeti', 'b:700', 'a:1', 'g', 't:Donut', 'd:Sağlıksız, az tüketilmeli sepeti', 't:Balık', 'd:Sağlıklı besinler sepeti', 't:Brokoli', 'd:Sağlıklı besinler sepeti', 't:Gazlı İçecek', 'd:Sağlıksız, az tüketilmeli sepeti', 'b:700', 'a:2', 'g'],
  trafik: ['g', 'x:d:GEÇ', 'd:DUR', 'a:1', 'b:1500', 'g', 'b:2400', 'd:GEÇ', 'a:2', 'x:d:Sağa bak', 'd:Sola bak', 'd:Sağa bak', 'g', 'd:Sola bak', 'a:3', 'b:1000', 'g', 'd:Çocuğu yürüt', 'b:700', 'd:Çocuğu yürüt', 'b:700', 'g', 'd:Çocuğu yürüt', 'b:700', 'd:Çocuğu yürüt', 'b:700', 'a:4', 'g'],
  'gizemli-kutu': ['g', 'x:d:Göz', 'x:t:Zil', 'd:Kulak', 't:Zil', 'b:2700', 'a:1', 'g', 'd:Burun', 't:Çiçek', 'b:2700', 'a:2', 'd:Dil', 't:Limon', 'b:2700', 'a:3', 'd:Deri / El', 't:Pelüş Ayı', 'b:2700', 'a:4', 'd:Göz', 't:Elma', 'b:2700', 'a:5', 'g'],
  mevsimler: ['g', 'x:r:Kalın Mont>Yaz valizi', 'r:Güneş Gözlüğü>Yaz valizi', 't:Şort', 'd:Yaz valizi', 't:Mayo', 'd:Yaz valizi', 't:Güneş Şapkası', 'd:Yaz valizi', 'b:600', 'a:1', 'g', 't:Yağmurluk', 'd:Sonbahar valizi', 't:Spor Ayakkabı', 'd:Sonbahar valizi', 'b:600', 'a:2', 'g', 't:Atkı ve Bere', 'd:Kış valizi', 't:Kalın Mont', 'd:Kış valizi', 't:Kar Botu', 'd:Kış valizi', 't:Kar Eldiveni', 'd:Kış valizi', 'b:600', 'a:3', 'g', 't:Şemsiye', 'd:İlkbahar valizi', 't:Hırka', 'd:İlkbahar valizi', 'b:600', 'a:4', 'g'],
  'geri-donusum': ['g', 'x:r:Gazete>Cam kutusu', 'b:900', 'r:Gazete>Kâğıt kutusu', 'b:300', 'g', 't:Karton Kutu', 'd:Kâğıt kutusu', 'a:1', 't:Plastik Şişe', 'd:Plastik kutusu', 't:Plastik Kova', 'd:Plastik kutusu', 'a:2', 'g', 't:Cam Kavanoz', 'd:Cam kutusu', 't:Cam Şişe', 'd:Cam kutusu', 'a:3', 't:Konserve Kutusu', 'd:Metal kutusu', 't:Metal Kutu', 'd:Metal kutusu', 'a:4'],
  pusula: ['g', 'x:d:Rusya', 'd:Pusulayı Döndür!', 'b:1800', 'x:d:Libya', 'd:Rusya', 'd:Pusulayı Döndür!', 'b:1800', 'd:İran', 'a:1', 'd:Pusulayı Döndür!', 'b:1800', 'd:Mısır', 'd:Pusulayı Döndür!', 'b:1800', 'd:Yunanistan', 'a:2', 'd:Pusulayı Döndür!', 'b:1800', 'g', 'd:Gürcistan', 'd:Pusulayı Döndür!', 'b:1800', 'd:Irak', 'a:3', 'd:Pusulayı Döndür!', 'b:1800', 'd:Libya', 'd:Pusulayı Döndür!', 'b:1800', 'd:Bulgaristan', 'a:4'],
  'dogal-yapay': ['x:r:Şelale>Yapay çevre', 'r:Şelale>Doğal çevre', 't:Apartman', 'd:Yapay çevre', 't:Orman', 'd:Doğal çevre', 't:Köprü', 'd:Yapay çevre', 'a:1', 'g', 't:Dağ', 'd:Doğal çevre', 't:Oyun Parkı', 'd:Yapay çevre', 't:Mağara', 'd:Doğal çevre', 't:Karayolu', 'd:Yapay çevre', 'a:2'],
  tatlar: ['g', 'x:r:Limon>Tatlı bölgesi', 'b:900', 'r:Limon>Ekşi bölgesi, sol', 'b:400', 'g', 't:Bal', 'd:Tatlı bölgesi', 't:Tuzlu Kraker', 'd:Tuzlu bölgesi, sol', 't:Acı Biber', 'd:Acı bölgesi', 'a:1', 'g', 't:Çikolata', 'd:Tatlı bölgesi', 't:Turşu', 'd:Ekşi bölgesi, sağ', 't:Zeytin', 'd:Tuzlu bölgesi, sağ', 't:Kahve', 'd:Acı bölgesi', 'a:2'],
  'itme-cekme': ['g', 'x:d:Yayı İt!', 'd:100 gram', 'a:1', 'x:d:İpi Çek!', 'd:Yayı İt!', 'b:900', 'g', 'b:2000', 'a:2', 'd:İpi Çek!', 'b:1400', 'g', 'b:2000', 'a:3', 'd:Güçlü', 'd:Yayı İt!', 'b:3000', 'a:4'],
  haller: ['g', 'x:d:Su Dök', 'x:k:Sıcaklık=50', 'd:Buz kabı', 'a:1', 'x:d:Su Dök', 'd:Isıtıcı', 'k:Sıcaklık=20,50', 'x:d:Kaynayan su', 'd:Su Dök', 'b:900', 'g', 'a:2', 'k:Sıcaklık=75,100', 'b:1500', 'g', 'a:3', 'd:Su kabı', 'd:Kaynayan su', 'a:4'],
  'bardak-telefon': ['g', 'x:d:Masayı Dinle!', 'x:d:Fanusu Boşalt!', 'd:Diyapazona Vur!', 'b:500', 'g', 'a:1', 'b:1200', 'd:Davula Vur!', 'b:1900', 'd:Masayı Dinle!', 'b:600', 'g', 'a:2', 'b:900', 'd:Taşları Vur!', 'b:600', 'g', 'a:3', 'b:900', 'd:Fanusu Boşalt!', 'b:2600', 'g', 'b:1500', 'a:4'],
  golge: ['g', 'x:d:Işığı Yaklaştır', 'd:Feneri Aç', 'a:1', 'g', 'x:d:Gölgeyi Ölç!', 'd:Işığı Yaklaştır', 'd:Işığı Yaklaştır', 'a:2', 'b:500', 'g', 'd:Işığı Uzaklaştır', 'd:Işığı Uzaklaştır', 'd:Işığı Uzaklaştır', 'a:3', 'd:Saydam', 'x:d:Gölgeyi Ölç!', 'd:Opak', 'd:Mum', 'b:400', 'g', 'd:Projektör', 'b:400', 'g', 'd:Gölgeyi Ölç!', 'a:4'],
  miknatis: ['g', 'x:d:Plastik Oyuncak', 'b:1200', 'd:Demir Çivi', 'b:700', 'g', 'a:1', 'b:600', 'x:d:Cam Bardak', 'b:1200', 'd:Ataç', 'a:2', 'b:900', 'd:Çelik Kaşık', 'a:3', 'b:900', 'x:d:Ahşap Blok', 'b:1200', 'd:Demir Vida', 'a:4', 'b:900', 'd:Kâğıt Kutu', 'g'],
  surtunme: ['d:Arabaları Fırlat!', 'b:300', 'g', 'd:Cam', 'd:Ahşap', 'd:Halı', 'a:1', 'b:500', 'g', 'd:Arabaları Fırlat!', 'a:2', 'b:900', 'd:Kuvveti Ölç!', 'a:3', 'b:900', 'd:Mesafeleri Karşılaştır!', 'a:4', 'b:900', 'g'],
  'besin-testi': ['d:Ekmek', 'b:300', 'g', 'd:İyot Damlat', 'd:Süt', 'b:300', 'd:Ekmek', 'b:2900', 'd:Patates', 'a:1', 'b:900', 'g', 'd:Biüret Damlat', 'd:Yumurta Akı', 'b:2900', 'd:Süt', 'a:2', 'b:900', 'g', 'd:Kâğıda Sür', 'd:Ceviz', 'b:2900', 'd:Tereyağı', 'a:3', 'b:900', 'd:Sonuçları Gör!', 'a:4', 'g'],
  devre: ['d:Pil', 'b:300', 'd:Bağlantı Kablosu', 'b:300', 'g', 'd:Pil Yatağı', 'b:800', 'd:Pil', 'b:800', 'd:Ampul', 'd:Duy', 'b:800', 'd:Ampul', 'b:800', 'd:Anahtar', 'a:1', 'b:900', 'g', 'd:Anahtarı Kapat', 'd:Bağlantı Kablosu', 'a:2', 'b:900', 'g', 'd:Anahtarı Kapat', 'a:3', 'b:900', 'd:Anahtarı Aç', 'a:4', 'g'],
  dunya: ['g', 'd:Yörüngede Dolan!', 'b:200', 'd:Dünya’yı Döndür!', 'b:8200', 'a:1', 'g', 'd:Yörüngede Dolan!', 'b:11000', 'a:2', 'g', 'k:Zamanı İlerlet=45,140,230', 'g', 'k:Zamanı İlerlet=320', 'a:3', 'd:Süreleri Karşılaştır!', 'a:4', 'g'],
}

const sorunlar = []
const tarayici = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] })

async function sayfaAc() {
  const page = await (await tarayici.newContext({ viewport: EKRAN })).newPage()
  page.on('pageerror', (e) => sorunlar.push(`[pageerror] ${e.message}`))
  page.on('console', (m) => m.type() === 'error' && sorunlar.push(`[console] ${m.text()}`))
  await page.goto(URL, { waitUntil: 'commit' })
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await page.reload({ waitUntil: 'commit' })
  await page.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  await page.evaluate(() => window.__mkStore.setState({ grade: 2 }))
  await sleep(1200)
  return page
}

async function coz(page, id) {
  let kare = 0
  const goruntu = async (ad = ++kare) => page.screenshot({ path: path.join(OUT, `${CIHAZ}-${id}-${ad}.png`) })
  const biten = async () => Number((await page.locator('[role=img][aria-label*="adımın"]').getAttribute('aria-label')).match(/adımın (\d+)/)[1])
  const dugme = (ad) => page.getByRole('button', { name: ad, exact: true }).first()
  const yap = async (k) => {
    const [tur, ...r] = k.split(':')
    const v = r.join(':')
    if (tur === 'g') return goruntu()
    if (tur === 'b') return sleep(Number(v))
    if (tur === 't' || tur === 'd' || tur === 's') {
      const b = dugme(v)
      await b.waitFor({ timeout: 5000 })
      // force: animasyonun durmasını beklemeden ekranda o noktaya gerçekten dokunur (üstünü örten bir şey varsa test düşer)
      await b.click({ force: true, timeout: 5000 })
      return sleep(130)
    }
    if (tur === 'k') {
      const [ad, d] = v.split('=')
      for (const x of d.split(',')) {
        await page.getByRole('slider', { name: ad, exact: true }).evaluate((e, y) => {
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, y)
          e.dispatchEvent(new Event('input', { bubbles: true }))
        }, x)
        await sleep(160)
      }
      return
    }
    if (tur === 'r') {
      const [e, h] = v.split('>')
      await dugme(e).scrollIntoViewIfNeeded()
      const a = await dugme(e).boundingBox(), b = await dugme(h).boundingBox()
      await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
      await page.mouse.down()
      await page.mouse.move(a.x + a.width / 2, a.y - 20, { steps: 4 })
      await page.mouse.move(b.x + b.width / 2, b.y + b.height * 0.6, { steps: 8 })
      await sleep(80)
      await page.mouse.up()
      return sleep(300)
    }
    if (tur === 'x') {
      const once = await biten()
      for (const y of v.split('|')) await yap(y)
      await sleep(550)
      if ((await biten()) !== once) throw new Error(`yanlış deneme adım ilerletti: ${v}`)
      return
    }
    if (tur === 'a') {
      for (let i = 0; i < 20 && (await biten()) !== Number(v); i++) await sleep(150)
      if ((await biten()) !== Number(v)) throw new Error(`${v}. adım bitmedi (biten: ${await biten()})`)
    }
  }
  try {
    await page.evaluate((x) => window.__mkStore.getState().go({ name: 'deney', id: x }), id)
    await page.locator('svg[role=group], aside[data-yan]').first().waitFor({ timeout: 20000 })
    await sleep(700)
    for (const k of COZUM[id]) {
      try { await yap(k) } catch (e) { throw new Error(`"${k}" → ${String(e.message).split('\n')[0]}`) }
    }
    const tasma = await page.evaluate(() => { const s = document.querySelector('[data-screen] .overflow-y-auto'); return s.scrollWidth - s.clientWidth })
    if (tasma > 1) throw new Error(`${tasma}px yana taşıyor`)
    const once = await page.evaluate(() => window.__mkStore.getState().coins)
    await page.getByRole('button', { name: /Neden böyle oldu|Deneyi Tamamla/ }).click({ force: true, timeout: 6000 })
    await page.getByRole('region', { name: 'Deney tamamlandı' }).waitFor({ timeout: 5000 })
    const [kayit, sonra] = await page.evaluate((x) => { const s = window.__mkStore.getState(); return [s.gameResults[`lab-${x}`], s.coins] }, id)
    if (!kayit?.best || sonra <= once) throw new Error('ödül yazılmadı')
    if (['fasulye', 'yuzme', 'dunya'].includes(id)) { await sleep(2600); await goruntu('sonuc') }
    console.log(`• tamam: ${id} (${kayit.best} yıldız)`)
  } catch (e) {
    sorunlar.push(`${id}: ${String(e.message).split('\n')[0]}`)
    await goruntu('HATA').catch(() => {})
  }
}

const sirada = Object.keys(COZUM).filter((x) => !process.env.SADECE || process.env.SADECE.split(',').includes(x))
await Promise.all(Array.from({ length: Math.min(4, sirada.length) }, async () => {
  const page = await sayfaAc()
  for (let id; (id = sirada.shift()); ) await coz(page, id)
}))
await tarayici.close()
if (sorunlar.length) {
  console.error(`\n✗ ${sorunlar.length} sorun:`)
  for (const s of new Set(sorunlar)) console.error('  ', s)
  process.exit(1)
}
console.log('\n✓ Bütün deneyler çözüldü, hata yok.')
