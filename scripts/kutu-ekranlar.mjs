/** Soru Kutusu ekranlarını bütün cihaz boyutlarında açar, taşma ve çakışma arar (dev sunucusu açıkken): node scripts/kutu-ekranlar.mjs [klasör]  (yalnızca bazı boyutlar: BOYUT=390x844,1671x941) */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const OUT = process.argv[2] ?? 'screenshots/kutu-ekranlar'
fs.mkdirSync(OUT, { recursive: true })
const BOY = [[1671, 941], [320, 568], [360, 740], [390, 844], [430, 932], [568, 320], [740, 360], [844, 390], [600, 960], [768, 1024], [1024, 768], [1366, 768], [1920, 1080]]
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
async function boy([w, h]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage()
  p.on('pageerror', (e) => sorun.push(`${w}x${h} ${e.message}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto(process.env.URL ?? 'http://localhost:5173', { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  await p.evaluate(async () => {
    const st = window.__mkStore
    st.setState((x) => ({ grade: 3, nickname: 'Ela', oturum: true, settings: { ...x.settings, voice: false, sfx: false } }))
    const [{ GENERATORS }, { makeRng }, { GAMES }] = await Promise.all([import('/src/content/generators/index.ts'), import('/src/learning/rng.ts'), import('/src/content/games.ts')])
    for (const ders of ['turkce', 'matematik', 'fen', 'hayat']) GAMES.filter((g) => g.subject === ders && g.grades.includes(3) && GENERATORS[g.id]).slice(3, 6).forEach((g, i) => st.getState().kutuyaAt({ gameId: g.id, grade: 3, level: 1, q: GENERATORS[g.id](makeRng(i + 5), 3, 1, []) }))
    st.setState((x) => ({ soruKutusu: x.soruKutusu.map((k, i) => ({ ...k, dogru: i % 2 })) }))
  })
  const bak = async (ad, hedef) => {
    if (hedef) await p.evaluate((e) => window.__mkStore.getState().go(e), hedef)
    const baslik = { parent: 'Ebeveyn Paneli', 'soru-kutusu': 'Soru Kutusu' }[hedef?.name]
    if (baslik) await p.getByText(baslik).and(p.locator(hedef.test ? '*' : 'h1')).first().waitFor()
    await p.waitForTimeout(250); await p.getByText('Dünya hazırlanıyor').first().waitFor({ state: 'hidden' }); await p.locator('h1:visible, nav:visible, header:visible').first().waitFor(); await p.waitForTimeout(1100); await p.screenshot({ path: `${OUT}/${w}x${h}-${ad}.png` })
    for (const m of await p.evaluate(() => {
      const r = [], W = innerWidth, serit = (e) => e.closest('.mk-serit')
      for (const e of document.querySelectorAll('button,h1,h2,p,li,section')) {
        const k = e.getBoundingClientRect(); if (!k.width || !k.height || getComputedStyle(e).visibility === 'hidden') continue
        if (!serit(e) && (k.right > W + 1 || k.left < -1)) r.push(`ekrandan taşıyor: ${e.tagName} "${e.textContent.slice(0, 40)}" ${Math.round(k.left)}–${Math.round(k.right)}`)
        if (e.tagName === 'BUTTON' && k.height < 44 && k.top > 14 && ![-20, 20].every((d) => { const y = k.top + k.height / 2 + d; return y < 0 || y > innerHeight || e.contains(document.elementFromPoint(k.left + k.width / 2, y)) || document.querySelector('nav.absolute')?.getBoundingClientRect().top < y })) r.push(`küçük düğme: "${e.textContent.slice(0, 30)}" ${Math.round(k.height)}px`)
      }
      const t = document.querySelector('img[src*="kutu/tilki"]')?.getBoundingClientRect()
      if (t) for (const e of document.querySelectorAll('h1,header p,header button,section button,section p')) {
        const g = document.createRange(); g.selectNodeContents(e); const k = g.getBoundingClientRect()
        if (k.right > t.left + 4 && k.left < t.right && k.bottom > t.top + 4 && k.top < t.bottom - 10) r.push(`tilki yazıya değiyor: "${e.textContent.slice(0, 30)}"`)
      }
      return r
    })) sorun.push(`${w}x${h} ${ad}: ${m}`)
  }
  await bak('ana', { name: 'panel' }); await bak('gorev', { name: 'panel', sekme: 'gorevler' }); await bak('kutu', { name: 'soru-kutusu' })
  await bak('giris', { name: 'soru-kutusu', test: true })
  await p.getByRole('button', { name: 'Başla', exact: true }).click(); await bak('test')
  await p.evaluate(() => { window.__mkStore.setState({ soruKutusu: [] }); window.__mkStore.getState().go({ name: 'soru-kutusu' }) }); await bak('bos')
  // ebeveyn paneli: gerçekçi iki haftalık kayıt
  await p.evaluate(async () => {
    const [{ GAMES }, { useErisim }] = await Promise.all([import('/src/content/games.ts'), import('/src/odeme/erisim.ts')])
    const g = ['turkce', 'matematik', 'fen', 'hayat'].map((d) => GAMES.find((x) => x.subject === d && x.grades.includes(3)).id)
    const sessions = Array.from({ length: 40 }, (_, i) => ({ gameId: g[i % 4], date: new Date(Date.now() - (39 - i) * 6.3 * 3600000).toISOString(), stars: 1 + (i % 3), accuracy: 0.55 + (i % 4) * 0.12, seconds: 300 + (i % 5) * 220 }))
    window.__mkStore.setState({ sessions, stars: 1240, badges: { 'ilk-adim': sessions[0].date } }); useErisim.setState({ plan: 'pro', hazir: true })
  })
  await bak('veli', { name: 'parent' })
  await p.getByLabel('Dönem').selectOption('gecen'); await bak('veli-gecen')
  for (const [ad, dugme] of [['veli-hedef', 'Hedefler'], ['veli-ayar', 'Ayarlar']]) { await p.locator('nav:visible').getByRole('button', { name: dugme }).click()
    if (dugme === 'Ayarlar') { // veli şifresi yok: önce çarpma sorusu, sonra şifre belirlenir
      const [, a, x] = (await p.getByRole('dialog').innerText()).match(/(\S+) çarpı (\S+) kaç/), S = { altı: 6, yedi: 7, sekiz: 8, dokuz: 9 }
      await p.getByLabel('Cevap').fill(String(S[a] * S[x])); await p.getByRole('button', { name: 'Gir', exact: true }).click()
      const y = p.getByLabel('Yeni veli şifresi'); await y.waitFor({ timeout: 1500 }).then(async () => { await y.fill('4826'); await p.getByLabel('Veli şifresi tekrar').fill('4826'); await p.getByRole('button', { name: 'Kaydet' }).click() }, () => {})
    }
    await bak(ad) }
  await p.evaluate(async () => (await import('/src/odeme/erisim.ts')).useErisim.setState({ plan: 'ucretsiz' })); await p.locator('nav:visible').getByRole('button', { name: 'Ana Sayfa' }).click(); await bak('veli-ucretsiz')
  await p.context().close()
}
const sira = BOY.filter((x) => !process.env.BOYUT || process.env.BOYUT.split(',').includes(x.join('x')))
await Promise.all([0, 1, 2, 3].map(async () => { for (let x; (x = sira.shift());) await boy(x).catch((e) => sorun.push(`${x.join('x')}: ${e.message.split('\n')[0]}`)) }))
await b.close()
console.log(sorun.length ? [...new Set(sorun)].join('\n') : '✓ taşma yok'); process.exit(sorun.length ? 1 : 0)
