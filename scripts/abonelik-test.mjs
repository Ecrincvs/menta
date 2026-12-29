/** Abonelik akışı ekranda (sunucu taklit edilir, gerçek ödeme yok): fatura formu, ödemeye gidiş, dönüş, iptal, kart.
 *  Dev sunucusu açıkken: node scripts/abonelik-test.mjs  (BOYUT=390x844) → screenshots/abonelik/ */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
mkdirSync('screenshots/abonelik', { recursive: true })
const URL_ = process.env.URL ?? 'http://localhost:5173'
const boyutlar = (process.env.BOYUT ?? '1440x860,820x1180,390x844,320x568,844x390').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
const gez = async ([w, h]) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1100 })
  const p = await c.newPage(); p.setDefaultTimeout(9000)
  p.on('pageerror', (e) => sorun.push(`${w}: ${e.message}`))
  await c.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
  // hesap sunucusu yerine sahte oturum, ödeme sunucusu yerine sahte cevaplar
  let ab = { premium: false, plan: 'ucretsiz', tamErisim: false, durum: 'yok', paket: null, bitis: null, iptalEdilecek: false, faturaVar: false }
  let ilk = 0
  const istekler = []
  await c.route(/\/src\/bulut\/ayar\.ts/, async (r) => { try { const y = await r.fetch(); await r.fulfill({ response: y, body: (await y.text()).replace(/export const bulutVar\s*=[^\n]*/, 'export const bulutVar = true') }) } catch { /* sayfa kapandı */ } })
  await c.route(/supabase\.co/, (r) => r.abort()) // canlı hesap sunucusuna istek gitmez
  await c.route('**/api/odeme/**', async (r) => {
    const yol = new URL(r.request().url()).pathname.split('/').pop(), g = r.request().postDataJSON()
    istekler.push([yol, g])
    const ver = (v, status = 200) => r.fulfill({ status, contentType: 'application/json', body: JSON.stringify(v) })
    if (yol === 'baslat') return g.fatura ? ver({ adres: `${URL_}/?odeme=tamam` }) : ver({ hata: 'fatura_gerekli' }, 409)
    if (yol === 'iptal' || yol === 'iptal-geri') { ab = { ...ab, iptalEdilecek: yol === 'iptal' }; return ver(ab) }
    if (yol === 'kart') return ver({ hata: 'kart_yok' }, 409)
    if (ab.bekleyen) ilk ||= Date.now()
    if (ab.bekleyen && Date.now() - ilk > 3000) ab = { ...ab, premium: true, plan: 'plus', durum: 'active', paket: 'plus_aylik', bitis: '2027-01-24T12:00:00Z', bekleyen: false, faturaVar: true }
    return ver(ab)
  })
  const cek = async (ad) => {
    await p.waitForTimeout(500); await p.screenshot({ path: `screenshots/abonelik/${w}-${ad}.png` })
    const t = await p.evaluate(() => [...document.querySelectorAll('[role=dialog] button, [role=dialog] input')].filter((x) => x.scrollWidth > x.clientWidth + 2 || x.getBoundingClientRect().right > innerWidth).map((x) => x.innerText || x.name))
    if (t.length) sorun.push(`${w} ${ad}: sığmıyor ${t}`)
  }
  const ac = () => p.evaluate(async () => {
    const yol = (await (await fetch('/src/odeme/odeme.ts')).text()).match(/"(\/src\/bulut\/hesap\.ts[^"]*)"/)[1] // geliştirme sunucusu düzenlenen dosyaya ?t= ekler: uygulamanın kullandığı kopya
    const h = await import(yol); const i = await h.bulutIstemci(); i.auth.getSession = async () => ({ data: { session: { access_token: 'x' } } })
    const s = window.__mkStore; s.setState({ grade: 2, nickname: 'Ada', oturum: true, misafir: false, rol: 'ogrenci', settings: { ...s.getState().settings, voice: false, sfx: false } })
  })
  const veli = async () => { // testte hesap yok: yazılı çarpma sorusu çıkar
    const d = p.getByRole('dialog', { name: 'Veli onayı' }); await d.waitFor()
    const yazi = await d.innerText(), k = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'], s = yazi.match(/(\S+) çarpı (\S+)/)
    if (!s) throw new Error(`veli sorusu okunamadı: ${yazi.slice(0, 120)}`)
    await d.locator('input').first().fill(String(k.indexOf(s[1]) * k.indexOf(s[2]))); await d.locator('button[type=submit]').click()
  }
  try {
    await p.goto(URL_); await p.waitForFunction(() => window.__mkStore); await p.waitForTimeout(500); await ac()
    await p.evaluate(() => window.__mkStore.getState().go({ name: 'panel', sekme: 'abonelik' }))
    await p.getByRole('button', { name: 'Menta Plus’a Geç' }).click(); await veli()
    const sip = p.getByRole('dialog', { name: 'Sipariş özeti' }); await sip.waitFor(); await sip.getByText('200 TL / ay').waitFor(); await cek('siparis')
    await sip.getByRole('button', { name: 'Siparişi onayla' }).click(); await sip.getByText(/kutuyu işaretleyin/).waitFor()
    if (istekler.some(([y]) => y === 'baslat')) throw new Error('onaysız ödeme istendi')
    await sip.getByRole('button', { name: /satış sözleşmesini/ }).click(); await sip.getByText('6. Cayma hakkı').waitFor(); await cek('sozlesme')
    await sip.getByRole('button', { name: 'Geri' }).click(); await sip.getByLabel('Satış sözleşmesi onayı').check(); await sip.getByRole('button', { name: 'Siparişi onayla' }).click()
    const form = p.getByRole('dialog', { name: 'Fatura bilgileri' }); await form.waitFor()
    if (!istekler.find(([y]) => y === 'baslat')[1].onay) throw new Error('onay gitmedi')
    await form.getByRole('button', { name: 'Ödemeye geç' }).click(); await form.getByText('Adınızı ve soyadınızı yazın.').waitFor(); await cek('fatura')
    for (const [a, v] of [['Ad', 'Deneme'], ['Soyad', 'Veli'], ['Adres', 'Deneme Sokak 1'], ['Şehir', 'Ankara'], ['Posta kodu', '06100']]) await form.getByLabel(a, { exact: true }).fill(v)
    ab = { ...ab, bekleyen: true }
    await p.mouse.click(4, 4); await p.waitForTimeout(400) // dışarı dokununca form ve yazılanlar kaybolmaz
    if ((await form.getByLabel('Ad', { exact: true }).inputValue()) !== 'Deneme') throw new Error('form kapandı')
    await form.getByRole('button', { name: 'Ödemeye geç' }).click(); await p.waitForURL(/odeme=tamam/)
    if (istekler.filter(([y]) => y === 'baslat').at(-1)[1].fatura.postaKodu !== '06100') throw new Error('fatura gitmedi')
    if (await p.evaluate(() => JSON.stringify(localStorage) + JSON.stringify(sessionStorage)).then((x) => /Deneme Sokak/.test(x))) throw new Error('adres cihazda kaldı')
    console.log(`• ${w}×${h} ödeme tamam`)
    // dönüş: paket önce kapalı, billing "ödendi" deyince açılır
    await p.waitForFunction(() => window.__mkStore); await p.evaluate(() => sessionStorage.setItem('mk-odeme-gidis', 'odeme')); await ac()
    await p.evaluate(() => { history.replaceState(null, '', '/?odeme=tamam'); window.__mkStore.getState().go({ name: 'panel', sekme: 'abonelik' }) })
    await p.getByText('Ödemen kontrol ediliyor, lütfen bekle…').waitFor(); await cek('bekliyor')
    await p.getByText('Teşekkürler! Menta Plus açıldı.').waitFor(); await cek('acildi')
    await p.getByRole('button', { name: 'Aboneliği yönet' }).click(); await veli()
    const y = p.getByRole('dialog', { name: 'Aboneliği yönet' }); await y.waitFor(); await cek('yonet')
    await y.getByRole('button', { name: 'Kartı değiştir' }).click(); await y.getByText(/ilk ödemeden sonra/).waitFor()
    await y.getByRole('button', { name: 'Aboneliği iptal et' }).click(); await y.getByText('İptal edilsin mi?').waitFor(); await cek('iptal')
    await y.getByRole('button', { name: 'Evet, iptal et' }).click(); await p.getByText(/Abonelik iptal edildi/).waitFor(); await p.getByText(/tarihine kadar kullanılır/).waitFor()
    await p.getByRole('button', { name: 'Aboneliği yönet' }).click(); await veli(); await y.getByRole('button', { name: 'İptalden vazgeç' }).click(); await p.getByText(/İptalden vazgeçildi/).waitFor()
  } catch (e) { sorun.push(`${w}×${h}: ${String(e.message).split('\n').slice(0, 3).join(' ')}`); await p.screenshot({ path: `screenshots/abonelik/${w}-HATA.png` }).catch(() => {}) } finally { await p.unrouteAll({ behavior: 'ignoreErrors' }); await c.close(); console.log(`• ${w}×${h}`) }
}
await Promise.all([0, 1].map(async () => { while (boyutlar.length) await gez(boyutlar.shift()) }))
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 5000))])
if (sorun.length) { console.log([...new Set(sorun)].join('\n')); process.exit(1) }
console.log('sorun yok'); process.exit(0)
