/**
 * Uçtan uca duman testi + ekran görüntüleri.
 * Gerçek Chrome ile uygulamayı açar, ekranları gezer, giriş, sınıf seçimi, panel sekmeleri, bir etkinlik, masa oyunu, arkadaş yarışı ve ayarlar.
 *   npm run dev  (ayrı terminalde)  →  npm run smoke
 * Ortam değişkenleri: URL (varsayılan http://localhost:5173), CHROME (chrome.exe yolu)
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const URL = process.env.URL ?? 'http://localhost:5173'
const CHROME =
  process.env.CHROME ??
  ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) =>
    fs.existsSync(p),
  )
const OUT = path.resolve('screenshots')
fs.mkdirSync(OUT, { recursive: true })

const errors = []
const log = (...a) => console.log('•', ...a)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
})

async function newPage(viewport) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, hasTouch: false })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`[console] ${m.text()}`)
  })
  return page
}
const shot = async (page, name) => {
  await page.screenshot({ path: path.join(OUT, `${name}.png`) })
  log('ekran:', name)
}

const adim = async (ad, f) => {
  try {
    await f()
    log('tamam:', ad)
  } catch (e) {
    errors.push(`[adım] ${ad}: ${String(e.message ?? e).split('\n')[0]}`)
  }
}
const SAYI = { sıfır: 0, bir: 1, iki: 2, üç: 3, dört: 4, beş: 5, altı: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10 }
const store = (page, f, arg) => page.evaluate(f, arg)

for (const [cihaz, viewport] of [['tablet', { width: 1180, height: 820 }], ['telefon', { width: 360, height: 740 }]].filter(([c]) => !process.env.CIHAZ || process.env.CIHAZ === c)) {
  const page = await newPage(viewport)
  const s = (ad) => shot(page, `${cihaz}-${ad}`)
  await page.goto(URL)
  // hesap sunucusu yok sayılır: test gerçek hesap açmaz, onay e-postası göndermez (yalnızca geliştirme sunucusunda geçerli)
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await page.reload()
  await sleep(3000)

  await adim(`${cihaz}: giriş ekranı ve gizlilik`, async () => {
    await s('01-giris')
    await page.getByRole('button', { name: 'Gizlilik ve KVKK' }).click()
    await page.getByRole('heading', { name: 'Gizlilik ve KVKK' }).waitFor({ timeout: 4000 })
    await page.getByRole('button', { name: 'Kapat', exact: true }).click()
  })
  await adim(`${cihaz}: misafir girişi hiçbir şey kaydetmez`, async () => {
    const kayit = () => store(page, () => { const s = JSON.parse(localStorage.getItem('minik-kasifler-v1')).state; return JSON.stringify({ ...s, usage: 0, extra: 0, limits: 0 }) })
    // cihazda başkasının ilerlemesi varmış gibi: misafir bunu görmez, bozmaz
    await store(page, () => window.__mkStore.setState({ stars: 77, grade: 3, nickname: 'Kayıtlı' }))
    const once = await kayit()
    await page.getByRole('button', { name: 'Giriş Yap' }).click()
    await page.getByRole('button', { name: /Misafir olarak dene/ }).click()
    await page.getByRole('button', { name: /^2\. Sınıf/ }).click()
    await sleep(1500)
    await store(page, () => window.__mkStore.getState().go({ name: 'panel' }))
    await page.getByText('Misafirsin, yaptıkların kaydedilmez.').waitFor({ timeout: 8000 })
    await store(page, () => window.__mkStore.setState({ stars: 5, xp: 40 }))
    await s('01b-misafir')
    if ((await kayit()) !== once) throw new Error('misafirin ilerlemesi cihaza yazıldı')
    await page.getByRole('button', { name: /Ayarlar/ }).first().click()
    await sleep(500)
    await s('01c-misafir-ayarlar')
    if (await page.getByRole('button', { name: 'Hesabımı sil' }).count()) throw new Error('misafirde hesap silme görünüyor')
    await page.getByRole('button', { name: 'Hesap aç ya da giriş yap' }).click()
    await page.getByRole('button', { name: 'Öğrenci: Üye Ol' }).waitFor({ timeout: 8000 })
    await s('01d-misafirden-hesap')
    if ((await kayit()) !== once) throw new Error('misafir çıkınca cihazdaki kayıt değişti')
    const geri = await store(page, () => { const x = window.__mkStore.getState(); return [x.stars, x.grade, x.nickname, x.misafir, x.oturum] })
    if (JSON.stringify(geri) !== JSON.stringify([77, 3, 'Kayıtlı', false, false])) throw new Error('cihazdaki kayıt geri gelmedi: ' + JSON.stringify(geri))
    await store(page, () => { window.__mkStore.getState().resetProgress(); window.__mkStore.setState({ nickname: 'Kaşif', screen: { name: 'giris' }, history: [] }) })
    await page.getByRole('button', { name: 'Üye Girişi' }).click()
  })
  await adim(`${cihaz}: giriş yap → sınıf seçimi`, async () => {
    const dene = async (eposta, sifre) => {
      // tanıtım sayfası öndeyse giriş penceresi açılır
      if (!(await page.getByLabel('E-posta adresi').count())) await page.getByRole('button', { name: 'Giriş Yap' }).click()
      await page.locator('input[type=email]').fill(eposta)
      await page.getByLabel('Şifre', { exact: true }).fill(sifre)
      await page.getByLabel('Şifre', { exact: true }).press('Enter')
      // sonuç: içeri girildi ya da uyarı çıktı (makine yoğunken şifre özeti uzun sürebilir)
      await page.waitForFunction(() => window.__mkStore.getState().oturum || (![...document.querySelectorAll('button[type=submit]')].some((b) => b.disabled) && document.querySelector('form [role=status]')?.textContent), null, { timeout: 15000 })
      return store(page, () => window.__mkStore.getState().oturum)
    }
    // güvenlik: geçersiz e-posta, kayıtsız hesap ve zayıf şifre içeri alınmaz
    if (await dene('gecersiz@adres', 'Kelebek42mavi')) throw new Error('geçersiz e-postayla girildi')
    if (await dene('deneme@ornek.com', 'Kelebek42mavi')) throw new Error('kayıtsız hesapla girildi')
    await page.getByRole('button', { name: 'Kapat', exact: true }).click()
    await page.getByRole('button', { name: 'Ücretsiz Başla' }).first().click()
    await page.getByRole('button', { name: 'Öğrenci: Üye Ol' }).click()
    await page.getByLabel('Çocuğun takma adı').fill('Deneme')
    await page.getByRole('radio', { name: '2. sınıf' }).click()
    await page.getByLabel('Veli şifresi (4 rakam)').fill('4826')
    if (await dene('deneme@ornek.com', 'Kelebek42mavi')) throw new Error('KVKK onayı verilmeden hesap açıldı')
    await page.getByLabel('Gizlilik ve KVKK onayı').check()
    if (await dene('deneme@ornek.com', '12345678')) throw new Error('zayıf şifreyle hesap açıldı')
    if (!(await dene('deneme@ornek.com', 'Kelebek42mavi'))) throw new Error('hesap açılamadı')
    // çıkış yapıp yanlış ve doğru şifreyle giriş (önce ekran geçişi bitsin: yarıda dönülürse eski üyelik formu açık kalır)
    await page.getByRole('heading', { name: 'Kim giriyor?' }).waitFor({ timeout: 8000 })
    await sleep(1500)
    await store(page, () => { window.__mkStore.setState({ oturum: false }); window.__mkStore.getState().go({ name: 'giris' }) })
    await sleep(1500)
    if (await dene('deneme@ornek.com', 'Yanlis42sifre')) throw new Error('yanlış şifreyle girildi')
    if (!(await dene('deneme@ornek.com', 'Kelebek42mavi'))) throw new Error('doğru şifreyle girilemedi')
    // tek aile hesabı: çocuk mu veli mi sorulur; panel şifresiz açılır, Ayarlar veli şifresi ister
    await page.getByRole('heading', { name: 'Kim giriyor?' }).waitFor({ timeout: 8000 })
    await sleep(600)
    await s('02-kim-giriyor')
    await page.getByRole('button', { name: /^Veli/ }).click()
    await page.getByRole('heading', { name: 'Ebeveyn Paneli' }).waitFor({ timeout: 8000 })
    await page.locator('nav:visible').getByRole('button', { name: 'Ayarlar' }).click()
    await page.getByLabel('Veli şifresi', { exact: true }).fill('1111')
    await page.getByRole('button', { name: 'Gir', exact: true }).click()
    await page.getByText('Veli şifresi yanlış.').waitFor({ timeout: 8000 })
    await page.getByRole('button', { name: 'Vazgeç' }).click()
    await sleep(400)
    await store(page, () => window.__mkStore.setState({ screen: { name: 'kim' }, history: [] }))
    await page.getByRole('button', { name: /^Çocuk: Deneme/ }).click()
    await page.waitForFunction(() => window.__mkStore.getState().screen.name === 'panel')
    await store(page, () => window.__mkStore.setState({ grade: null, screen: { name: 'grade' }, history: [] }))
    await page.getByRole('button', { name: /^2\. Sınıf/ }).waitFor({ timeout: 8000 })
    await s('02-sinif-secimi')
    await page.getByRole('button', { name: /^2\. Sınıf/ }).click({ force: true })
    await sleep(3200)
    if ((await store(page, () => window.__mkStore.getState().screen.name)) !== 'panel') throw new Error('panel açılmadı')
    await s('03-panel')
  })
  await adim(`${cihaz}: rol kilidi`, async () => {
    const r = await store(page, async () => {
      const m = await import('/src/bulut/rolKilidi.ts')
      return m.rolDenetle('deneme@ornek.com', m.yerelRol('deneme@ornek.com'), 'ogretmen').ok
    })
    if (r !== false) throw new Error('öğrenci hesabı öğretmen olarak girebiliyor')
  })
  await adim(`${cihaz}: panel sekmeleri`, async () => {
    await page.getByRole('button', { name: /^Çalışma Planım/ }).filter({ visible: true }).first().click({ force: true })
    await page.getByRole('heading', { name: 'Kişisel Çalışma Planım' }).waitFor({ timeout: 4000 })
    await sleep(900)
    await s('04-calisma-plani')
    await page.getByRole('button', { name: /^Oyunlar/ }).first().click({ force: true })
    await sleep(900)
    await page.getByRole('tab', { name: /Arkadaşlık istekleri/ }).waitFor({ timeout: 4000 })
    await s('05-oyunlar')
  })
  await adim(`${cihaz}: Kitaplar sekmesi (MentaBooks)`, async () => {
    // MentaBooks arşivdeyken (src/kitaplar/ayar.ts) sekme menüde yoktur: adım atlanır
    if (!(await page.getByRole('button', { name: /^Kitaplar/ }).first().isVisible().catch(() => false))) return
    await page.getByRole('button', { name: /^Kitaplar/ }).first().click({ force: true })
    await page.getByRole('heading', { name: /MentaBooks/ }).waitFor({ timeout: 5000 })
    await page.getByRole('button', { name: 'Matematik' }).click()
    await page.getByRole('button', { name: /Sınıf, tür ve arama filtreleri/ }).click()
    await page.getByRole('button', { name: '2. Sınıf', exact: true }).click()
    await sleep(500)
    await s('05b-kitaplar')
    if (await page.getByRole('button', { name: /Mağaza Aç/ }).isVisible().catch(() => false)) throw new Error('öğrenciye "Mağaza Aç" gösteriliyor')
    const t = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    if (t > 1) throw new Error(`Kitaplar ${t}px taşıyor`)
    await page.getByRole('button', { name: /^Oyunlar/ }).first().click({ force: true })
    await sleep(600)
  })
  await adim(`${cihaz}: Abonelik sayfası`, async () => {
    // Profil sayfasının menüsündedir; ödeme kapalıyken (src/odeme/ayar.ts) menüde yoktur: adım atlanır
    if (await page.getByRole('button', { name: 'Abonelik', exact: true }).filter({ visible: true }).count()) throw new Error('Abonelik hâlâ ana sayfa menüsünde')
    await page.getByRole('button', { name: 'Profil', exact: true }).filter({ visible: true }).first().click()
    await page.getByRole('heading', { name: 'Profil Resmini Seç' }).waitFor({ timeout: 8000 })
    const dugme = page.getByRole('button', { name: 'Abonelik', exact: true }).filter({ visible: true }).first()
    if (!(await dugme.isVisible().catch(() => false))) return void (await store(page, () => window.__mkStore.getState().back()))
    await dugme.click()
    await page.getByRole('heading', { name: /Abonelik Paketleri/ }).waitFor({ timeout: 8000 })
    await sleep(900)
    await s('05c-abonelik-aylik')
    await page.getByRole('radio', { name: /Yıllık/ }).click()
    await page.getByText('1.920 TL').waitFor({ timeout: 3000 })
    await page.getByText('3.072 TL').waitFor({ timeout: 3000 })
    await s('05d-abonelik-yillik')
    const t = await page.evaluate(() => Math.max(document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll('main')].map((x) => x.scrollWidth - x.clientWidth)))
    if (t > 1) throw new Error(`Abonelik ${t}px taşıyor`)
    await page.getByRole('button', { name: /Menta Plus’a Geç/ }).click()
    await page.getByLabel('Veli şifresi', { exact: true }).fill('4826') // satın alma veli şifresi ister
    await page.getByRole('button', { name: 'Gir', exact: true }).click()
    // ödemeden önce sipariş özeti ve satış sözleşmesi onayı
    await page.getByLabel('Satış sözleşmesi onayı').check({ timeout: 4000 })
    await page.getByRole('button', { name: 'Siparişi onayla' }).click()
    await page.getByText(/giriş yapmalısın/).waitFor({ timeout: 4000 }) // yerel modda hesap sunucusu yok
    await page.getByRole('dialog', { name: 'Sipariş özeti' }).getByRole('button', { name: 'Vazgeç' }).click()
    await store(page, () => window.__mkStore.getState().back())
    await sleep(600)
    await page.getByRole('button', { name: /^Oyunlar/ }).filter({ visible: true }).first().click()
    await sleep(700)
  })
  await adim(`${cihaz}: arkadaşlık isteğini kabul et`, async () => {
    await page.getByRole('tab', { name: /Arkadaşlık istekleri/ }).click()
    await page.getByRole('button', { name: /isteği kabul et/ }).first().click()
    await sleep(400)
    if ((await store(page, () => window.__mkStore.getState().arkadaslar.length)) < 1) throw new Error('arkadaş eklenmedi')
  })
  await adim(`${cihaz}: ders sayfası`, async () => {
    await store(page, () => window.__mkStore.getState().go({ name: 'subject', subject: 'turkce' }))
    await sleep(2200)
    await s('06-turkce')
  })
  await adim(`${cihaz}: bir etkinliği baştan sona oyna`, async () => {
    await store(page, () => window.__mkStore.getState().go({ name: 'game', gameId: 'kelime-hazinesi' }))
    await sleep(2500)
    await page.getByRole('button', { name: /Başla/ }).first().click({ force: true })
    await sleep(1200)
    await s('07-etkinlik')
    let bitti = false
    for (let i = 0; i < 120 && !bitti; i++) {
      bitti = await page.getByRole('dialog', { name: 'Görevi tamamladın' }).isVisible().catch(() => false)
      if (bitti) break
      const devam = page.getByRole('button', { name: 'Devam et', exact: true })
      if (await devam.isVisible().catch(() => false)) {
        await devam.click({ force: true }).catch(() => {})
        await sleep(700)
        continue
      }
      const t = page.getByRole('group', { name: 'Cevaplar' }).locator('button:not([disabled])')
      const n = await t.count()
      if (n) await t.nth(i % n).click({ force: true }).catch(() => {})
      await sleep(450)
    }
    if (!bitti) throw new Error('etkinlik tamamlanamadı')
    await sleep(2600)
    await s('08-tamamlandi')
    await page.getByRole('dialog', { name: 'Görevi tamamladın' }).getByText('Devam Et').click({ force: true, timeout: 5000 })
    await sleep(900)
  })
  await adim(`${cihaz}: paket kilidi (ücretsiz, Plus, tam erişim)`, async () => {
    const paket = (v) => page.evaluate(async (x) => (await import(performance.getEntriesByType('resource').map((r) => r.name).findLast((n) => n.includes('/src/odeme/erisim.ts')) ?? '/src/odeme/erisim.ts')).useErisim.setState({ hazir: true, ...x }), v)
    if (!(await page.evaluate(async () => (await import('/src/odeme/ayar.ts')).ODEME_ACIK))) return
    const ekran = () => store(page, () => window.__mkStore.getState().screen.name)
    const eski = await store(page, () => window.__mkStore.getState().gameResults)
    const ada = await page.evaluate(async () => {
      const m = await import('/src/content/yollar.ts')
      const y = m.yolFor('matematik', 2), t = y.adalar[0]
      const { acts } = m.adaOyunlari(y.id, t.id)
      window.__mkStore.setState((x) => ({ gameResults: { ...x.gameResults, ...Object.fromEntries(acts.slice(0, 4).map((g) => [g.id, { best: 3, plays: 1, lastAccuracy: 1 }])) } }))
      window.__mkStore.getState().go({ name: 'ada', yol: y.id, ada: t.id })
      return acts.length
    })
    if (ada < 6) throw new Error('adada 6 etkinlik yok')
    await sleep(1500)
    const kart = (n) => page.getByRole('button', { name: new RegExp(`^${n}\\. `) }).first()
    await s('07b-paket-kilidi')
    await kart(5).click({ force: true })
    await page.getByRole('heading', { name: /Menta Plus ve Menta Pro/ }).waitFor({ timeout: 4000 })
    await sleep(500)
    await s('07c-paket-uyarisi')
    if ((await ekran()) !== 'ada') throw new Error('5. etkinlik ücretsiz pakette açıldı')
    await page.getByRole('button', { name: 'Paketleri gör' }).click()
    await page.getByRole('heading', { name: /Abonelik Paketleri/ }).waitFor({ timeout: 8000 })
    await store(page, () => window.__mkStore.getState().back())
    await sleep(900)
    await kart(4).click({ force: true })
    await sleep(700)
    if ((await ekran()) !== 'game') throw new Error('4. etkinlik ücretsiz pakette açılmadı')
    await store(page, () => window.__mkStore.getState().back())
    const adaEkrani = await store(page, () => window.__mkStore.getState().screen)
    // Menta Lab: ücretsizde 4. deney açılır, 5. deney uyarı verir
    await page.evaluate(() => window.__mkStore.getState().go({ name: 'panel', sekme: 'lab' }))
    await page.getByRole('radio', { name: '2. Sınıf' }).click()
    await sleep(700)
    const deney = page.getByRole('region', { name: 'Menta Lab' }).getByRole('button')
    if ((await deney.count()) !== 5) throw new Error('2. sınıf filtresinde 5 deney yok')
    await deney.nth(4).click()
    await page.getByRole('button', { name: 'Menta Plus’a Geç' }).waitFor({ timeout: 8000 })
    await sleep(500)
    await s('07d-lab-kilidi')
    if ((await ekran()) !== 'panel') throw new Error('5. deney ücretsiz pakette açıldı')
    // düğme, panel zaten açıkken de Abonelik sayfasını açar ve Menta Plus kartını gösterir
    await page.getByRole('button', { name: 'Menta Plus’a Geç' }).click()
    await page.getByRole('region', { name: /^menta plus$/i }).waitFor({ timeout: 8000 })
    await sleep(1300)
    if (!(await page.getByRole('region', { name: /^menta plus$/i }).evaluate((e) => { const r = e.getBoundingClientRect(); return r.top < innerHeight * 0.6 && r.bottom > 0 }))) throw new Error('Menta Plus kartı ekranda değil')
    await s('07d-plusa-gec')
    await page.evaluate(() => window.__mkStore.getState().go({ name: 'panel', sekme: 'lab' }))
    await page.getByRole('radio', { name: '2. Sınıf' }).click()
    await sleep(500)
    await deney.nth(4).click()
    await page.getByRole('button', { name: 'Şimdi değil' }).click()
    await page.evaluate(() => window.__mkStore.getState().go({ name: 'panel', sekme: 'lab' }))
    await page.getByRole('button', { name: 'Menta Plus’a Geç' }).waitFor({ state: 'detached', timeout: 5000 })
    await deney.nth(3).click()
    await sleep(900)
    if ((await ekran()) !== 'deney') throw new Error('4. deney ücretsiz pakette açılmadı')
    await page.evaluate((x) => window.__mkStore.getState().go(x), adaEkrani)
    await paket({ plan: 'plus' })
    await sleep(1800)
    await kart(5).click({ force: true })
    await sleep(700)
    if ((await ekran()) !== 'game') throw new Error('5. etkinlik Plus pakette açılmadı')
    await store(page, () => window.__mkStore.getState().back())
    await sleep(900)
    await kart(6).click({ force: true })
    await sleep(500)
    if ((await ekran()) !== 'ada') throw new Error('Plus pakette sıra kilidi çalışmıyor')
    await paket({ plan: 'pro', tam: true })
    await sleep(400)
    if (await page.getByRole('button', { name: /kilitli|Menta Plus ile/ }).count()) throw new Error('tam erişimde kilitli etkinlik var')
    await kart(6).click({ force: true })
    await sleep(700)
    if ((await ekran()) !== 'game') throw new Error('6. etkinlik tam erişimde açılmadı')
    await store(page, () => window.__mkStore.getState().go({ name: 'okuma-yazma' }))
    await sleep(1200)
    if (await page.getByRole('button', { name: /durağı, kilitli/ }).count()) throw new Error('tam erişimde kilitli harf var')
    await paket({ plan: 'ucretsiz', tam: false })
    await store(page, () => window.__mkStore.getState().go({ name: 'parent' }))
    await page.getByRole('heading', { name: 'Ebeveyn Paneli' }).waitFor({ timeout: 8000 })
    await sleep(500)
    // 6 kilitli rapor: ana sayfada 2 (dersler, haftalık grafik), Hedefler'de 3 (çalışma planı, beceri, zorlanılan), bütün etkinliklerde 1
    const kilitler = async (n, yer) => { await sleep(300); const k = await page.getByText(/Menta (Plus|Pro) ile açılır/).count(); if (k !== n) throw new Error(`veli raporu kilitleri eksik (${yer}: ${k}/${n})`) }
    await kilitler(2, 'ana sayfa')
    await s('07d-veli-raporu')
    await page.getByRole('button', { name: /^Tümünü Gör/ }).click(); await kilitler(1, 'etkinlikler')
    await page.locator('nav:visible').getByRole('button', { name: 'Hedefler' }).click(); await kilitler(3, 'hedefler')
    await store(page, (e) => { window.__mkStore.setState({ gameResults: e }); window.__mkStore.getState().go({ name: 'panel' }) }, eski)
    await sleep(600)
  })
  await adim(`${cihaz}: XOX oyna, sonuç karneye yazılsın`, async () => {
    await store(page, () => window.__mkStore.getState().go({ name: 'mola', oyun: 'xox', rakip: window.__mkStore.getState().arkadaslar[0] }))
    await sleep(1800)
    await page.getByRole('button', { name: 'Mesajlar: 1 yeni' }).waitFor({ timeout: 10000 }) // okunmamış mesaj rozeti
    for (let el = 0; el < 4; el++) {
      for (let i = 0; i < 12; i++) {
        const bos = page.locator('button[aria-label*="boş"]:not([disabled])')
        if (!(await bos.count())) break
        await bos.first().click({ force: true }).catch(() => {})
        await sleep(1100)
      }
      if (Object.keys(await store(page, () => window.__mkStore.getState().karne)).length) break
      await page.getByRole('button', { name: /Yeni El/ }).click({ force: true }).catch(() => {})
      await sleep(600)
    }
    await sleep(1200)
    await s('09-xox')
    if (!Object.keys(await store(page, () => window.__mkStore.getState().karne)).length) throw new Error('sonuç karneye yazılmadı')
  })
  await adim(`${cihaz}: arkadaş bilgi yarışı (soru sınıfı seçimi)`, async () => {
    await store(page, () => window.__mkStore.getState().go({ name: 'yarisma', arkadas: window.__mkStore.getState().arkadaslar[0] }))
    await sleep(1800)
    await page.getByRole('radio', { name: '3. Sınıf' }).click()
    await s('10-arkadas-lobi')
    await page.getByRole('button', { name: /Bilgi yarışını başlat/ }).click()
    await sleep(6000)
    await s('11-yaris')
    if (!(await page.getByText(/1 \/ 8/).first().isVisible().catch(() => false))) throw new Error('yarış başlamadı')
  })
  await adim(`${cihaz}: diğer ekranlar`, async () => {
    for (const [ad, ekran] of [['12-hazine', { name: 'hazine', tab: 'rozet' }], ['13-avatar', { name: 'avatar' }], ['14-satranc', { name: 'mola', oyun: 'satranc' }], ['15-kizma', { name: 'mola', oyun: 'kizma' }]]) {
      await store(page, (e) => window.__mkStore.getState().go(e), ekran)
      await sleep(2200)
      await s(ad)
    }
    await store(page, () => window.__mkStore.getState().go({ name: 'panel' }))
    await sleep(1500)
  })
  await adim(`${cihaz}: yatay taşma yok`, async () => {
    const t = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    if (t > 1) throw new Error(`panel ${t}px taşıyor`)
  })
  await adim(`${cihaz}: ayarlar → hesabımı sil`, async () => {
    await page.getByRole('button', { name: /Ayarlar/ }).first().click()
    await sleep(600)
    await s('16-ayarlar')
    await page.getByRole('button', { name: 'Hesabımı sil' }).click()
    await sleep(400)
    await page.getByLabel('Veli şifresi', { exact: true }).fill('4826')
    await page.getByRole('button', { name: 'Gir', exact: true }).click()
    await sleep(500)
    await s('17-hesap-sil-onay')
    await page.getByRole('button', { name: /Evet, kalıcı olarak sil/ }).click()
    await sleep(1500)
    const d = await store(page, () => { const x = window.__mkStore.getState(); return [x.screen.name, x.oturum, x.stars] })
    if (d[0] !== 'giris' || d[1] !== false || d[2] !== 0) throw new Error('hesap silinince giriş ekranına dönülmedi: ' + JSON.stringify(d))
  })
  await page.context().close()
}

await browser.close()
if (errors.length) {
  console.error(`\n✗ ${errors.length} sorun:`)
  for (const e of [...new Set(errors)]) console.error('  ', e)
  process.exit(1)
}
console.log('\n✓ Duman testi geçti: hata yok.')
