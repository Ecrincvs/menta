/** Yarışma Modu ekranları: her ekran boyutunda bütün sayfaları gezer, bir maç oynar, görüntü alır; taşma ya da hata varsa başarısız olur.
 *  Dev sunucusu açıkken: node scripts/yarisma-ekranlar.mjs  (BOYUT=1440x860,390x844) → screenshots/yarisma/ */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
mkdirSync('screenshots/yarisma', { recursive: true })
const boyutlar = (process.env.BOYUT ?? '1440x860,1024x768,820x1180,390x844,360x640,844x390').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
const gez = async ([w, h, mac]) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1100 })
  await c.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
  const p = await c.newPage(); p.setDefaultTimeout(12000)
  p.on('pageerror', (e) => sorun.push(`${w}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && sorun.push(`${w}: ${m.text().slice(0, 200)}`))
  const cek = async (ad, bekle = 700) => {
    await p.waitForTimeout(bekle); await p.screenshot({ path: `screenshots/yarisma/${w}-${ad}.png` })
    const t = await p.evaluate(() => {
      const out = []
      if (document.documentElement.scrollWidth > innerWidth + 1) out.push('sayfa yana taşıyor')
      for (const x of document.querySelectorAll('button')) {
        const r = x.getBoundingClientRect(); if (!r.width) continue
        const ad = (x.getAttribute('aria-label') || x.innerText).replace(/\s+/g, ' ').slice(0, 26)
        if (r.right > innerWidth + 1 || r.left < -1) out.push(`“${ad}” ekran dışında`)
        else if (x.scrollWidth > x.clientWidth + 2) out.push(`“${ad}” yazısı sığmıyor`)
      }
      const c = document.querySelector('img[alt="Yarışmaya katılan iki çocuk"]')?.getBoundingClientRect(); if (c && c.right > innerWidth) out.push('çocuk resmi ekrandan taşıyor')
      return out
    })
    t.forEach((x) => sorun.push(`${w}×${h} ${ad}: ${x}`))
  }
  const dokun = (name) => p.getByRole('button', { name }).first().click()
  const ac = async (sinif) => {
    await p.evaluate((grade) => { const s = window.__mkStore; s.setState({ grade, nickname: 'Ada', oturum: true, rol: 'ogrenci', arkadaslar: ['Gezgin', 'Robo'], history: [], settings: { ...s.getState().settings, voice: false, sfx: false } }); s.getState().go({ name: 'panel' }); s.getState().go({ name: 'yarisma' }) }, sinif)
  }
  try {
    await p.goto(process.env.URL ?? 'http://localhost:5173'); await p.waitForFunction(() => window.__mkStore); await p.waitForTimeout(600)
    await ac(2); await p.getByRole('heading', { name: /Yarışma Modu/ }).waitFor()
    if (!mac) {
    await cek('ana', 900)
    for (const [ad, k] of [['Takım Yarışı', 'takim'], ['Sınıf Modu', 'sinif'], ['Kupa Yolu', 'kupa']]) { await dokun(new RegExp(`^${ad}`)); await cek(k, 500) }
    await dokun(/^Sınıf Modu/); await dokun(/Öğretmen: Yarışma Aç/); await cek('kapi'); await dokun('Vazgeç')
    await dokun('Koda Katıl'); await dokun('5'); await cek('katil'); await dokun('Geri'); await dokun(/^Canlı Yarışma/)
    await dokun('Yarışma Oluştur'); await cek('olustur')
    } else {
    await dokun('Yarışma Oluştur')
    await dokun('5'); await dokun('10 sn'); await dokun('Devam'); await dokun('Karakter rakip ekle'); await p.waitForTimeout(300); await dokun('Karakter rakip ekle'); await cek('lobi')
    await dokun('Yarışmayı Başlat'); await cek('hazir', 500)
    for (let n = 0; n < 5; n++) {
      const g = p.getByRole('group', { name: 'Cevaplar' }); await g.waitFor(); await p.waitForTimeout(500)
      if (!n) await cek('soru', 300)
      await g.getByRole('button').nth(n % 2).click(); if (!n) await cek('secildi', 150)
      await p.waitForFunction(() => /Doğru! \+|Bu sefer olmadı|Süre bitti/.test(document.body.innerText), null, { timeout: 15000 }); if (n < 2) await cek(`cevap${n}`, 450)
      if (!n) { await p.getByText('Canlı Sıralama').waitFor(); await cek('siralama', 1000) }
      await g.waitFor({ state: 'detached' })
    }
    await p.getByText('Sonuç ve Ödüller').waitFor(); await cek('sonuc', 1200)
    if (await p.getByRole('button', { name: /Yanlışlarımı Çalış/ }).count()) { await dokun(/Yanlışlarımı Çalış/); await cek('yanlis') }
    return
    }
    await p.evaluate(() => { const s = window.__mkStore.getState(); s.go({ name: 'panel' }); window.__mkStore.setState({ arkadaslar: ['Gezgin', 'Bilgin', 'Meraklı'] }) }); await p.waitForTimeout(600)
    await p.evaluate(() => window.__mkStore.getState().go({ name: 'yarisma', arkadas: 'lobi' }))
    await p.getByRole('group', { name: 'Çağrılacak arkadaşlar' }).getByRole('button').first().click()
    await cek('arkadas')
    // ikili yarış (bölünmüş ekran), 4. sınıf
    await p.evaluate(() => window.__mkStore.getState().go({ name: 'panel' })); await p.waitForTimeout(500); await ac(4); await p.getByRole('heading', { name: /Yarışma Modu/ }).waitFor(); await cek('ana4')
    await dokun(/^İkili Yarış/); await dokun('İkili Yarışı Başlat'); await dokun('Devam'); await dokun('Yarışmayı Başlat')
    await p.getByRole('group', { name: 'Cevaplar' }).first().waitFor(); await cek('ikili', 700)
  } catch (e) { sorun.push(`${w}×${h}: ${String(e.message).split('\n').slice(0, 3).join(' ')}`); await p.screenshot({ path: `screenshots/yarisma/${w}-HATA.png` }).catch(() => {}) }
  finally { await c.close(); console.log(`• ${w}×${h} ${mac ? 'maç' : 'sayfalar'}`) }
}
// maç (yaklaşık bir dakika) ve sayfalar birlikte yürür
const isler = boyutlar.flatMap((x) => [[...x, true], [...x, false]])
await Promise.all([0, 1, 2].map(async () => { while (isler.length) await gez(isler.shift()) }))
await b.close()
if (sorun.length) { console.log([...new Set(sorun)].join('\n')); process.exit(1) }
console.log('✓ sorun yok')
