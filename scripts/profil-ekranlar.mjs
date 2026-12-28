/** Profil sayfası: her ekran boyutunda bütün bölümleri gezer, resim seçip kaydeder; taşma ya da hata varsa başarısız olur.
 *  Dev sunucusu açıkken: node scripts/profil-ekranlar.mjs  (BOYUT=1440x860,390x844) → screenshots/profil/ */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
mkdirSync('screenshots/profil', { recursive: true })
const boyutlar = (process.env.BOYUT ?? '1920x1080,1440x860,1280x640,1024x768,820x1180,640x900,390x844,320x568,844x390').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
const gez = async ([w, h]) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1100 })
  await c.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
  const p = await c.newPage(); p.setDefaultTimeout(12000)
  p.on('pageerror', (e) => sorun.push(`${w}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && sorun.push(`${w}: ${m.text().slice(0, 200)}`))
  const cek = async (ad, bekle = 450) => {
    await p.waitForTimeout(bekle); await p.screenshot({ path: `screenshots/profil/${w}-${ad}.png` })
    const t = await p.evaluate(() => {
      const out = [], main = document.querySelector('main')
      if (document.documentElement.scrollWidth > innerWidth + 1) out.push('sayfa yana taşıyor')
      if (main && main.scrollWidth > main.clientWidth + 1) out.push('bölüm yana taşıyor')
      for (const x of document.querySelectorAll('button')) {
        const r = x.getBoundingClientRect(); if (!r.width) continue
        const ad = (x.getAttribute('aria-label') || x.innerText).replace(/\s+/g, ' ').slice(0, 26)
        if (r.right > innerWidth + 1 || r.left < -1) out.push(`“${ad}” ekran dışında`)
        else if (x.scrollWidth > x.clientWidth + 2 && getComputedStyle(x).overflow !== 'visible') out.push(`“${ad}” yazısı sığmıyor`)
      }
      return out
    })
    t.forEach((x) => sorun.push(`${w}×${h} ${ad}: ${x}`))
  }
  const menu = (ad) => p.getByRole('navigation', { name: 'Profil menüsü' }).getByRole('button', { name: ad }).click()
  const ac = () => p.evaluate(() => { const s = window.__mkStore; s.setState({ grade: 2, nickname: 'Ada', oturum: true, rol: 'ogrenci', stars: 42, coins: 130, xp: 300, history: [], settings: { ...s.getState().settings, voice: false, sfx: false } }); s.getState().go({ name: 'panel' }); s.getState().go({ name: 'avatar' }) })
  try {
    await p.goto(process.env.URL ?? 'http://localhost:5173'); await p.waitForFunction(() => window.__mkStore); await p.waitForTimeout(500)
    await ac(); await p.getByRole('heading', { name: 'Profil Resmini Seç' }).waitFor()
    if ((await p.getByRole('radio').count()) !== 10) throw new Error('10 profil resmi yok')
    // hiç resim seçilmemiş hesapta da eski karakter yüzü görünmez
    if (!(await p.locator('aside img[src*="/profil/okullu"]').count()) || (await p.locator('aside img[src*="bust"]').count())) throw new Error('profilde eski karakter görünüyor')
    await p.getByRole('radio', { name: 'Turuncu kapüşonlu çocuk' }).click(); await cek('resim', 800)
    await p.getByRole('group', { name: 'Resim türü' }).getByRole('button', { name: 'Bilim' }).click(); await cek('bilim')
    if (await p.getByRole('button', { name: 'Kaşifim' }).count()) throw new Error('Kaşifim hâlâ menüde')
    await menu('Hesap Bilgileri'); await p.getByLabel('Takma adın').fill('Kaşif Ada'); await cek('hesap')
    await menu('İlerleme Durumum'); await cek('ilerleme')
    await menu('Abonelik'); await p.getByRole('heading', { name: /Abonelik Paketleri/ }).waitFor(); await cek('abonelik', 800)
    await menu('Ayarlar'); await cek('ayarlar'); await p.getByRole('button', { name: 'Kapat' }).click(); await p.waitForTimeout(400)
    if (await p.getByRole('button', { name: /Rozet/ }).count()) throw new Error('Rozetler hâlâ menüde')
    await ac(); await menu('Profil Resmi'); await p.getByRole('radio', { name: 'Ressam' }).click(); await menu('Hesap Bilgileri'); await p.getByLabel('Takma adın').fill('Kaşif Ada')
    await p.getByRole('button', { name: 'Kaydet' }).click(); await p.waitForTimeout(500)
    const s = await p.evaluate(() => { const x = window.__mkStore.getState(); return { r: x.avatar.resim, n: x.nickname, e: x.screen.name, k: x.avatar.preset } })
    if (s.r !== 'ressam' || s.n !== 'Kaşif Ada' || s.e !== 'panel' || s.k !== 'kasif-sanatci') throw new Error(`kaydedilmedi: ${JSON.stringify(s)}`)
    await p.evaluate(() => window.__mkStore.setState({ arkadaslar: ['Gezgin', 'Bilgin', 'Meraklı'] })); await p.evaluate(() => window.__mkStore.getState().go({ name: 'yarisma', arkadas: 'lobi' }))
    // yarışmada da seçilen profil resmi görünür
    await p.getByRole('group', { name: 'Çağrılacak arkadaşlar' }).getByRole('button').first().click(); await p.getByRole('button', { name: 'Bilgi yarışını başlat' }).click()
    await p.getByText('1/8').or(p.getByText('1 / 8')).first().waitFor(); await p.waitForTimeout(900); await p.locator('button:has-text("A")').filter({ visible: true }).first().click().catch(() => {})
    await p.locator('img[src*="profil/ressam"]').first().waitFor({ state: 'attached' }); await p.evaluate(() => window.__mkStore.getState().back()); await p.waitForTimeout(400)
    if (await p.getByRole('button', { name: 'Abonelik', exact: true }).filter({ visible: true }).count()) throw new Error('Abonelik ana sayfa menüsünde')
  } catch (e) { sorun.push(`${w}×${h}: ${String(e.message).split('\n').slice(0, 3).join(' ')}`); await p.screenshot({ path: `screenshots/profil/${w}-HATA.png` }).catch(() => {}) } finally { await c.close(); console.log(`• ${w}×${h}`) }
}
await Promise.all([0, 1, 2].map(async () => { while (boyutlar.length) await gez(boyutlar.shift()) }))
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 5000))]) // yoğun bilgisayarda kapanış takılabiliyor
if (sorun.length) { console.log([...new Set(sorun)].join('\n')); process.exit(1) }
console.log('✓ sorun yok')
process.exit(0)
