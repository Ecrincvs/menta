/** Tanıtım sayfası (üye olmadan görünen giriş): altı ekran boyutu, koşu oyunu ve deney baştan sona, sekmeler, giriş penceresi, paketler, misafir gezinti.
 *  Dev sunucusu açıkken: node scripts/tanitim-ekranlar.mjs (BOYUT=1440x780) → screenshots/tanitim/ */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
mkdirSync('screenshots/tanitim', { recursive: true })
const boyutlar = (process.env.BOYUT ?? '1440x780,1180x820,820x1180,390x844,780x360,320x568').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
const gez = async ([w, h]) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1200 })
  await c.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
  const p = await c.newPage(); p.setDefaultTimeout(9000)
  p.on('pageerror', (e) => sorun.push(`${w}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && sorun.push(`${w}: ${m.text().slice(0, 200)}`))
  const cek = async (ad) => {
    await p.waitForTimeout(700); await p.screenshot({ path: `screenshots/tanitim/${w}-${ad}.png` })
    ;(await p.evaluate(() => {
      const out = [], k = document.querySelector('.mk-tn')
      if (k && k.scrollWidth > k.clientWidth + 1) out.push('sayfa yana taşıyor')
      for (const x of document.querySelectorAll('.mk-tn button, .mk-tn h1, .mk-tn h2, .mk-tn p, .mk-tn li span')) {
        const r = x.getBoundingClientRect(); if (!r.width) continue
        const ad = (x.getAttribute('aria-label') ?? x.textContent).slice(0, 26)
        if (r.right > innerWidth + 1 || r.left < -1) out.push(`“${ad}” ekran dışında`)
        else if (!x.querySelector('svg.absolute') && x.scrollWidth > x.clientWidth + 2 && getComputedStyle(x).display !== 'inline') out.push(`“${ad}” sığmıyor`)
        if (x.tagName === 'BUTTON' && r.height < 43.5) out.push(`“${ad}” düğmesi küçük (${Math.round(r.height)}px)`)
      }
      return [...new Set(out)]
    })).forEach((x) => sorun.push(`${w}×${h} ${ad}: ${x}`))
  }
  const dugme = (name) => p.getByRole('button', { name })
  try {
    await p.goto(process.env.URL ?? 'http://localhost:5173', { timeout: 40000 }); await p.locator('video[aria-label="MentaDers tanıtım"]').waitFor({ timeout: 40000 }); await p.waitForTimeout(1500)
    await cek('1-karsilama')
    // kartlar ve ders şeridi
    await p.evaluate(() => document.querySelector('#tn-neler').scrollIntoView()); await cek('1b-neler')
    await p.evaluate(() => document.querySelector('.mk-tn').scrollTo(0, 0))
    await dugme('MentaDers tanıtım videosunu oynat').click(); await p.waitForFunction(() => { const v = document.querySelector('video[aria-label="MentaDers tanıtım"]'); return v && !v.paused && v.currentTime > 0.5 && v.videoWidth > 0 }, null, { timeout: 20000 }); await cek('1d-video'); await p.evaluate(() => document.querySelector('video[aria-label="MentaDers tanıtım"]').pause())
    // tam ekranda video kırpılmaz
    await p.evaluate(() => document.addEventListener('keydown', () => document.querySelector('video[aria-label="MentaDers tanıtım"]').requestFullscreen(), { once: true })); await p.keyboard.press('f'); await p.waitForFunction(() => document.fullscreenElement); await p.waitForTimeout(700)
    if (await p.evaluate(() => getComputedStyle(document.fullscreenElement).objectFit) !== 'contain') sorun.push(`${w}×${h}: tam ekranda video kırpılıyor`)
    await p.screenshot({ path: `screenshots/tanitim/${w}-1e-tam-ekran.png` }); await p.evaluate(() => document.exitFullscreen()); await p.waitForTimeout(500)
    await p.getByRole('tab', { name: /Oyunlar/ }).click(); await p.waitForTimeout(900)
    // koşu (uygulamanın gerçek oyunu): ilk soruda önce yanlış kapı, sonra dört doğru
    const f = p.frameLocator('#tn-sahne iframe'), od = (ad) => f.getByRole('button', { name: ad, exact: true }).first()
    const sigar = async (ad) => { // düğme hem pencerenin hem ekranın içinde ve üstü açık olmalı
      const k = await od(ad).boundingBox(), c = await p.locator('#tn-sahne').boundingBox()
      if (!k || k.y + k.height > Math.min(h, c.y + c.height) + 1 || k.x + k.width > c.x + c.width + 1 || k.y < c.y) sorun.push(`${w}×${h}: “${ad}” pencereye sığmıyor ${JSON.stringify([k, c])}`)
      else if (!(await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.tagName === 'IFRAME', [k.x + k.width / 2, k.y + k.height / 2]))) sorun.push(`${w}×${h}: “${ad}” örtülü`)
    }
    await od('Başla').waitFor({ timeout: 40000 }); await p.waitForTimeout(700); await cek('2-kosu'); await sigar('Başla'); await od('Başla').click()
    const kapilar = f.locator('[role="group"][aria-label="Cevaplar"]')
    const gec = async (yanlis) => { // doğru (ya da yanlış) cevabın şeridine düğmelerle geçilir; kapı kaşife kendi hızıyla gelir
      await kapilar.waitFor()
      const [hedef, simdi] = await kapilar.evaluate((g, yanlis) => {
        let x = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))], q
        for (let i = 0; x && i < 14 && !q; i++, x = x.return) if (x.memoizedProps?.q?.options) q = x.memoizedProps.q
        const alan = g.parentElement, tabela = [...alan.querySelector('.grid').children], dogru = q.options[q.answer].label
        const bos = (e) => e.className.includes('opacity-45') // elenmiş şerit
        return [tabela.findIndex((e) => !bos(e) && (e.textContent.trim() === dogru) !== yanlis), Math.round(parseFloat(alan.querySelector('img[src*="kosu-kasif"]').closest('[style*="left"]').style.left) / 50)]
      }, yanlis)
      for (let i = 0; i < Math.abs(hedef - simdi); i++) { await od(hedef > simdi ? 'Sağa geç' : 'Sola geç').click(); await p.waitForTimeout(350) }
    }
    await od('Sola geç').waitFor(); await p.waitForTimeout(700); for (const y of ['Sola geç', 'Sağa geç']) await sigar(y)
    if (!(await f.locator('img[src*="kosu-sahne"]').evaluate((e) => e.complete && e.naturalWidth > 0))) sorun.push(`${w}×${h}: koşu yolunun resmi geç geldi`)
    await gec(true); await cek('2-kosu-oyun'); await f.getByText('Bu kapı değil, başka şeride geç!').waitFor({ timeout: 15000 }); await cek('2-yanlis'); await p.waitForTimeout(600)
    for (let i = 0; i < 4; i++) { await gec(false); if (i === 1) await cek('3-uzun-soru'); await f.getByText('Harika, doğru kapıdan geçtin!').waitFor({ timeout: 15000 }); if (!i) await cek('3-dogru'); await f.getByText('Harika, doğru kapıdan geçtin!').waitFor({ state: 'detached' }).catch(() => {}); await p.waitForTimeout(500) }
    await dugme('Ücretsiz Üye Ol').waitFor(); await cek('4-bitti')
    await dugme('Yeniden Oyna').click(); await od('Başla').waitFor({ timeout: 30000 })
    // yüzme-batma deneyi: ilk eşya sürüklenir, ötekiler dokunarak; sonra batanlar bulunur
    await p.getByRole('tab', { name: /Menta Lab/ }).click(); await od('Ördek').waitFor({ timeout: 40000 }); await p.waitForTimeout(900); await cek('5-lab')
    await od('Ördek').scrollIntoViewIfNeeded(); await p.waitForTimeout(300)
    const e1 = await od('Ördek').boundingBox(), su = await od('Akvaryum').boundingBox(); await p.mouse.move(e1.x + e1.width / 2, e1.y + e1.height / 2); await p.mouse.down(); await p.mouse.move(e1.x + e1.width / 2, e1.y - 12, { steps: 4 }); await p.mouse.move(su.x + su.width / 2, su.y + su.height * 0.6, { steps: 8 }); await p.waitForTimeout(80); await p.mouse.up(); await p.waitForTimeout(1500)
    if (await od('Ördek').count()) sorun.push(`${w}×${h}: ördek sürüklenemedi`)
    for (const e of ['Taş', 'Tahta Blok', 'Anahtar', 'Plastik Top', 'Madenî Para', 'Yaprak']) { await od(e).click({ force: true }); await p.waitForTimeout(350) }
    await p.waitForTimeout(2700); await cek('5-lab-suda')
    for (const e of ['Taş, dipte', 'Metal anahtar, dipte', 'Madenî para, dipte']) { await od(e).click({ force: true }); await p.waitForTimeout(250) }
    await od('Deneyi Tamamla').click({ force: true }); await f.getByRole('region', { name: 'Deney tamamlandı' }).waitFor(); await p.waitForTimeout(1500); await cek('5-lab-sonuc'); if (await f.getByText('Hece Ustası').count()) sorun.push(`${w}: ilgisiz harf rozeti`)
    await od('Bütün deneyler').click(); await p.getByText('Deneyi tamamladın!').waitFor(); await cek('5-lab-bitti')
    if (await p.evaluate(() => Object.values(localStorage).some((x) => x.includes('lab-yuzme')))) sorun.push(`${w}: deneme cihaza kaydedildi`)
    for (const [ad, k] of [['Dersler', 'ders'], ['Testler', 'test'], ['Çalışma Planı', 'plan']]) { await p.getByRole('tab', { name: new RegExp(ad) }).click(); await p.waitForTimeout(500); await cek(`5-${k}`) }
    await p.locator('img[src*="tanitim/veli"]').scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await p.evaluate(() => document.querySelector('#tn-veli').scrollIntoView()); await cek('5b-veli')
    await p.evaluate(() => { const k = document.querySelector('.mk-tn'); k.scrollTo(0, k.scrollHeight) }); await cek('7-son')
    if (await p.getByText('Nasıl Çalışır?').count()) sorun.push(`${w}: “Nasıl Çalışır?” hâlâ duruyor`)
    if (await p.locator('#tn-paketler').count()) {
      await p.locator('#tn-paketler').scrollIntoViewIfNeeded(); await p.getByRole('heading', { name: 'MENTA PRO' }).waitFor(); await p.evaluate(() => document.querySelector('#tn-paketler').scrollIntoView()); await cek('6-paketler')
      await p.getByRole('radio', { name: /Yıllık/ }).click(); await p.locator('#paket-pro').scrollIntoViewIfNeeded(); await cek('6-paketler-yillik')
      await dugme(/Menta Pro’ya Geç/).click(); await dugme('Öğrenci: Üye Ol').waitFor(); await p.evaluate(() => window.scrollTo(0, 0))
      await p.reload(); await p.locator('video[aria-label="MentaDers tanıtım"]').waitFor()
    } else sorun.push(`${w}: abonelik paketleri yok (yerelde VITE_ODEME=1 olmalı)`)
    // ders şeridi → Türkçe: 1. sınıf okuma metni; bir yanlış, sonra üç doğru
    await dugme('Türkçe dersini aç').click()
    const t = p.frameLocator('dialog iframe'), sec = (ad) => t.getByRole('button', { name: ad, exact: true })
    const icinde = async (ad) => { await p.waitForTimeout(500); const k = await sec(ad).boundingBox(); if (!k || k.y < 0 || k.y + k.height > h || k.x < 0 || k.x + k.width > w) sorun.push(`${w}×${h}: örnek soruda “${ad}” ekrana sığmıyor ${JSON.stringify(k)}`) }
    await sec('Başla').waitFor({ timeout: 40000 }); await p.waitForTimeout(700); await cek('10-turkce-giris'); await icinde('Başla'); await sec('Başla').click()
    await sec('Tepeye').waitFor(); await p.waitForTimeout(900); await cek('10-turkce')
    await sec('Metni sesli dinle').click()
    await sec('Okula').click(); await t.getByText('İkinci cümleyi bir daha oku.').waitFor(); await cek('10-turkce-yanlis')
    for (const x of ['Tepeye', 'Kuşlar gibi', 'Uçurtma uçurmak']) { await sec(x).scrollIntoViewIfNeeded(); await icinde(x); await sec(x).click(); await t.getByText('Harika, metni iyi okudun!').waitFor(); await t.getByText('Harika, metni iyi okudun!').waitFor({ state: 'detached' }).catch(() => {}) }
    await p.getByText('Metni okudun, soruları çözdün!').waitFor(); await cek('10-turkce-bitti')
    await p.getByRole('button', { name: 'Yeniden Çöz', exact: true }).click(); await sec('Başla').waitFor({ timeout: 30000 }); await sec('Başla').click(); await p.waitForTimeout(600); await sec('Oyundan çık').click(); await p.locator('dialog').waitFor({ state: 'detached' })
    await dugme('Türkçe dersini aç').click(); await dugme('Örnek soruyu kapat').click(); await p.locator('dialog').waitFor({ state: 'detached' })
    // Matematik, Fen, Hayat: 3. sınıf eşleştirme; ilk turda bir yanlış eş, sonra hepsi (eşler sorunun kendisinden okunur)
    for (const [ders, k, yol] of [['Matematik', 'matematik', 'mat3'], ['Fen Bilimleri', 'fen', 'fen3'], ['Hayat Bilgisi', 'hayat', 'hb3']]) {
      await dugme(`${ders} dersini aç`).click({ timeout: 30000 }); await sec('Başla').waitFor({ timeout: 40000 }); await p.waitForTimeout(700); await cek(`11-${k}-giris`); await icinde('Başla'); await sec('Başla').click()
      for (let no = 0; no < 2; no++) {
        const alan = t.locator('.mk-oyun-alani .grid').first(); await alan.waitFor(); await p.waitForTimeout(900); await cek(`11-${k}-${no + 1}`)
        const sag = await alan.evaluate((g) => { let x = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; while (x && !x.memoizedProps?.q?.pairs) x = x.return; return x.memoizedProps.q.pairs.map((c) => c.right.label) })
        const sol = alan.locator('> div').first().locator('button'), sagda = alan.locator('> div').nth(1)
        const sagSec = async (ad) => { const e = sagda.getByRole('button', { name: ad, exact: true }); await e.scrollIntoViewIfNeeded(); await icinde(ad); await e.click() }
        const [ha, hb] = await alan.evaluate((g) => [...g.children].slice(0, 2).map((c) => c.offsetHeight)); if (Math.abs(ha - hb) > 2) sorun.push(`${w}×${h} ${ders}: sütunlar eşit değil`)
        if (!no) { await sol.nth(0).click(); await sagSec(sag[1]); await t.locator('.mk-mesaj').waitFor(); await cek(`11-${k}-yanlis`) }
        for (const [i, ad] of sag.entries()) { await sol.nth(i).scrollIntoViewIfNeeded(); await sol.nth(i).click(); await sagSec(ad) }
        await t.getByText('Harika, hepsini eşleştirdin!').waitFor(); await t.getByText('Harika, hepsini eşleştirdin!').waitFor({ state: 'detached' }).catch(() => {})
      }
      await p.getByText('Bütün eşleri buldun!').waitFor(); await cek(`11-${k}-bitti`)
      await dugme(`${ders} Dersine Git`).click(); await dugme(/^3\. Sınıf/).click(); await p.waitForFunction((y) => window.__mkStore.getState().screen.yol === y, yol)
      await p.reload({ waitUntil: 'commit', timeout: 30000 }); await p.locator('video[aria-label="MentaDers tanıtım"]').waitFor({ timeout: 30000 })
    }
    await dugme('Giriş Yap').click(); await p.getByLabel('E-posta adresi').waitFor(); await p.waitForTimeout(700); await p.screenshot({ path: `screenshots/tanitim/${w}-9-giris.png` })
    await p.keyboard.press('Escape'); await p.getByLabel('E-posta adresi').waitFor({ state: 'detached' })
    await p.getByRole('tab', { name: /Dersler/ }).click(); await dugme('Derslere Göz At').click(); await dugme(/^2\. Sınıf/).click()
    await p.waitForFunction(() => { const s = window.__mkStore.getState(); return s.misafir && s.screen.name === 'panel' && s.screen.sekme === 'dersler' })
    console.log(`${w}×${h} bitti`)
  } catch (e) { sorun.push(`${w}×${h}: ${e.message.split('\n').slice(0, 3).join(' ')}`); await p.screenshot({ path: `screenshots/tanitim/${w}-HATA.png` }) }
  await c.close()
}
for (let i = 0; i < boyutlar.length; i += 3) await Promise.all(boyutlar.slice(i, i + 3).map(gez))
await b.close()
console.log(sorun.length ? 'SORUN:\n' + [...new Set(sorun)].join('\n') : 'Tanıtım sayfası: sorun yok'); process.exit(sorun.length ? 1 : 0)
