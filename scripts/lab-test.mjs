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
  fasulye: ['b:500', 'g', 'x:t:Su Kabı', 'r:Pamuk>Kavanoz', 'a:1', 'b:900', 'g', 't:Fasulye Tohumu', 'a:2', 't:Su Kabı', 'b:1100', 'g', 'b:1500', 'a:3', 'r:Güneş Işığı>Kavanoz', 'a:4', 'b:1000', 'g', 'd:Deneyi Başlat!', 'b:5600', 'g', 'b:6000', 'a:5', 'b:900', 'g'],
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
  haller: ['g', 'k:Sıcaklık=5,20', 'a:1', 'k:Sıcaklık=60,100', 'a:2', 'b:900', 'g', 'k:Sıcaklık=80,55', 'a:3', 'b:900', 'g', 'k:Sıcaklık=20,-5', 'a:4'],
  'bardak-telefon': ['d:Konuş: “Alo!”', 'b:1400', 'a:1', 'k:İpi ger=60,100', 'd:Konuş: “Alo!”', 'b:500', 'g', 'b:900', 'a:2', 'd:İpi tut', 'd:Konuş: “Alo!”', 'b:1400', 'a:3', 'x:s:Işıkla', 's:Titreşimle', 'a:4'],
  golge: ['x:t:Ay', 'g', 't:Fener', 'a:1', 'k:Elmanın yeri=350,280', 'a:2', 'b:600', 'g', 'k:Elmanın yeri=450,600', 'a:3', 'x:s:Duvar boyandı', 's:Elma ışığı geçirmedi', 'a:4'],
  miknatis: ['r:Demir çivi>Mıknatıs', 't:Kurşun kalem', 't:Çelik ataç', 't:Plastik top', 't:Demir dişli', 't:Cam bardak', 't:Çelik makas', 't:Yaprak', 'a:1', 'b:900', 'g', 'x:s:Hepsi küçük', 's:İçlerinde demir var', 'a:2', 'b:500', 'g', 'd:Sağdaki mıknatısı çevir', 'a:3', 'd:Sağdaki mıknatısı çevir', 'a:4'],
  surtunme: ['d:Arabayı bırak!', 'b:1700', 'd:Parke', 'd:Arabayı bırak!', 'b:1700', 'd:Halı', 'd:Arabayı bırak!', 'b:1700', 'g', 'a:1', 'x:s:Buzda', 's:Halıda', 'a:2', 'x:d:Arabayı bırak!', 't:Kum', 'd:Arabayı bırak!', 'b:1700', 'g', 'a:3'],
  'besin-testi': ['r:İyot damlalığı>Patates', 't:İyot damlalığı', 'd:Ekmek', 't:İyot damlalığı', 'd:Peynir', 'b:900', 'a:1', 't:Çikolata', 't:Elma', 'b:1500', 'g', 't:Peynir', 't:Havuç', 'a:2', 'x:s:Su', 's:Yağ', 'a:3'],
  devre: ['x:r:Kalem>Pil yeri', 'r:Pil>Pil yeri', 't:Ampul', 'd:Ampul yeri', 't:Anahtar', 'd:Anahtar yeri', 'a:1', 'g', 'd:Anahtarı kapat', 'a:2', 'b:900', 'g', 'd:Kabloyu çıkar', 'a:3', 'b:500', 'g', 'd:Kabloyu tak', 'a:4'],
  dunya: ['g', 'k:Dünya’yı döndür=4,8,12', 'a:1', 'b:400', 'g', 'k:Dünya’yı döndür=18,24', 'a:2', 'k:Güneş’in çevresinde dolandır=100', 'g', 'k:Güneş’in çevresinde dolandır=240,365', 'a:3', 'x:s:Güneş’in sönmesi', 's:Dünya’nın dönmesi', 'a:4'],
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
