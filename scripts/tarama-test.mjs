/**
 * Konu tarama testini gerçek ekranda çözer ve taşma arar (dev sunucusu açıkken): node scripts/tarama-test.mjs [klasör]
 * BOYUT=390x844,… · UNITE=mat3-t1 · Her boyutta: ünite sayfası → test (cevap değiştirme, boş bırakma, yarım bırakıp dönme) → sonuç → ebeveyn paneli.
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = process.argv[2] ?? 'screenshots/tarama'
fs.mkdirSync(OUT, { recursive: true })
const [YOL, ADA] = (process.env.UNITE ?? 'mat3-t1').split('-')
const BOY = [[1440, 780], [1180, 820], [820, 1180], [390, 844], [780, 360], [320, 568]]
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
async function boy([w, h]) {
  const et = `${w}x${h}`, p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage()
  const hata = (m) => sorun.push(`${et} ${m}`), bekle = (k, m) => { if (!k) hata(m) }
  p.setDefaultTimeout(20000)
  p.on('pageerror', (e) => hata(e.message))
  p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|net::/.test(m.text()) && hata(`konsol: ${m.text().slice(0, 160)}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto(process.env.URL ?? 'http://localhost:5173', { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  await p.evaluate(async (g) => {
    window.__mkStore.setState((x) => ({ grade: g, nickname: 'Ela', oturum: true, settings: { ...x.settings, voice: false, sfx: false } }))
    ;(await import('/src/odeme/erisim.ts')).useErisim.setState({ plan: 'plus', hazir: true })
  }, Number(YOL.at(-1)))
  const bak = async (ad) => {
    await p.waitForTimeout(700)
    await p.screenshot({ path: `${OUT}/${et}-${ad}.png` })
    for (const m of await p.evaluate(() => {
      const r = []
      for (const e of document.querySelectorAll('button,h1,h2,p,li,td,th,svg text,[role=radio] span')) {
        const k = e.getBoundingClientRect()
        if (!k.width || !k.height || e.closest('.mk-serit,.sr-only') || e.classList.contains('sr-only')) continue
        if (k.right > innerWidth + 1 || k.left < -1) r.push(`taşıyor: ${e.tagName} "${e.textContent.slice(0, 40)}"`)
        if (e.tagName === 'BUTTON' && (k.height < 43.5 || k.width < 43.5)) r.push(`küçük düğme: "${(e.ariaLabel ?? e.textContent).slice(0, 40)}" ${Math.round(k.width)}×${Math.round(k.height)}`)
        if (e.matches('button,h1') && !e.querySelector('.pointer-events-none.absolute') && e.scrollWidth > e.clientWidth + 2) r.push(`yazı sığmıyor: "${e.textContent.slice(0, 40)}"`)
      }
      return [...new Set(r)]
    })) hata(`${ad}: ${m}`)
  }
  const git = (e) => p.evaluate((x) => window.__mkStore.getState().go(x), e)
  const test = await p.evaluate(async ([y, a]) => (await (await import('/src/tarama/kayit.ts')).uniteYukle(y, a)).testler.map((t) => t.map((s) => s.q.answer)), [YOL, ADA])
  const HARF = YOL === 'oy1' || !!process.env.MENU // harf gruplarının sayfası yok: menüdeki Testler'den açılır (MENU=1: her ünite)
  await git(HARF ? { name: 'panel', sekme: 'testler' } : YOL === 'mat1' ? { name: 'tema', tema: ADA } : YOL === 'hb1' ? { name: 'hb-alan', alan: ADA } : { name: 'ada', yol: YOL, ada: ADA })
  const ac = async () => { // menüdeki Testler: ders düğmesi → ünite kartı → test penceresi
    if (!HARF) return p.getByRole('region', { name: 'Konu tarama testleri' })
    const ders = { oy: 'Türkçe', tr: 'Türkçe', mat: 'Matematik', hb: 'Hayat Bilgisi', fen: 'Fen Bilimleri', sos: 'Sosyal Bilgiler' }[YOL.slice(0, -1)]
    await p.getByRole('button', { name: ders, exact: true }).click(); await bak('0-menu')
    await p.getByRole('button', { name: new RegExp(`^${ADA.slice(1)}\\. .*testlere git$`) }).first().click()
    return p.getByRole('dialog')
  }
  const bolum = await ac()
  await bolum.scrollIntoViewIfNeeded(); await bak('1-unite')
  // 1. test: 1. soru boş, 2. ve 3. yanlış, gerisi doğru; ortasında çıkıp geri dönülür
  await bolum.getByRole('button', { name: /(^|, )1\. Test/ }).click()
  const sik = (i) => p.getByRole('radio').nth(i), c = test[0], n = c.length, nSik = await (await sik(0).waitFor(), p.getByRole('radio').count())
  const sonraki = p.getByRole('button', { name: 'Sonraki' })
  await bak('2-soru1')
  await sik(0).click(); await sik(0).click() // işaretle, geri al
  bekle(await p.getByRole('radio', { checked: true }).count() === 0, 'ikinci dokunuş cevabı silmedi')
  await sonraki.click()
  const cevapla = async (i, d) => { await p.getByRole('heading', { name: new RegExp(`^${i + 1}\\. soru:`) }).waitFor(); await sik(d).click() }
  for (let i = 1; i < n; i++) {
    await cevapla(i, i < 3 ? (c[i] + 1) % nSik : c[i])
    if (w === 390 || (process.env.HEPSI && w === 1440)) await bak(`soru-${String(i + 1).padStart(2, '0')}`)
    if (i === 6) {
      await p.getByRole('button', { name: 'Testten çık' }).click()
      if (HARF) await ac()
      await bolum.getByRole('button', { name: /(^|, )1\. Test, Yarım kald[ıi]/ }).click()
      await p.getByRole('heading', { name: /^7\. soru:/ }).waitFor()
      bekle(await sik(c[6]).getAttribute('aria-checked') === 'true', 'dönünce cevap kayıp')
    }
    if (i < n - 1) await sonraki.click()
  }
  await p.locator('footer').getByRole('button', { name: 'Testi Bitir' }).click()
  await p.getByText('1 soruyu boş bıraktın').waitFor(); await bak('3-bitir')
  await p.getByRole('dialog').getByRole('button', { name: 'Testi bitir' }).click()
  await p.getByRole('heading', { name: '1. Test sonucun' }).waitFor(); await bak('4-sonuc')
  const s = await p.evaluate(([y, a]) => { const x = window.__mkStore.getState(); return { k: x.taramalar[`${y}-${a}-1`], kutu: x.soruKutusu.length, yarim: Object.keys(x.taramaYarim).length, zayif: Object.keys(x.zayif).length, oturum: x.sessions.length } }, [YOL, ADA])
  bekle(s.k?.dogru === n - 3 && s.k.yanlis === 2 && s.k.bos === 1, `sonuç yanlış: ${JSON.stringify(s.k)}`)
  bekle(s.kutu === 2 && !s.yarim && s.zayif > 0 && s.oturum === 1, `kayıt yanlış: ${JSON.stringify(s)}`)
  await p.getByRole('region', { name: 'Çözümler' }).scrollIntoViewIfNeeded()
  await p.locator('[data-sonuc]').evaluate((e) => e.scrollTo(0, e.scrollHeight)); await bak('5-cozum')
  await p.locator('[data-sonuc]').evaluate((e) => e.scrollTo(0, 0))
  await p.getByRole('button', { name: /konusunu çalış/ }).first().click()
  // etkinlik açılır ya da (ünitenin ilk 4 etkinliğinden değilse) paket uyarısı çıkar
  await p.waitForFunction(() => window.__mkStore.getState().screen.name === 'game' || [...document.querySelectorAll('button')].some((x) => x.textContent.trim() === 'Paketleri gör'))
  const uyari = p.getByRole('button', { name: 'Şimdi değil' }); if (await uyari.count()) await uyari.click()
  await git({ name: 'parent' })
  await p.locator('nav:visible').getByRole('button', { name: 'Hedefler' }).click()
  const kart = p.getByLabel('Konu Tarama Testleri'); await kart.getByText('Tekrar edilecek konular').waitFor()
  await kart.scrollIntoViewIfNeeded(); await bak('6-veli')
  await p.context().close()
}
const sira = BOY.filter((x) => !process.env.BOYUT || process.env.BOYUT.split(',').includes(x.join('x')))
await Promise.all([0, 1, 2].map(async () => { for (let x; (x = sira.shift());) await boy(x).catch((e) => sorun.push(`${x.join('x')}: ${e.message.split('\n').slice(0, 3).join(' ')}`)) }))
await b.close()
console.log(sorun.length ? [...new Set(sorun)].join('\n') : '✓ konu tarama testi sorunsuz'); process.exit(sorun.length ? 1 : 0)
