/** Çalışma Planım: her ekran boyutunda dolu, boş ve ücretsiz hâli; etkinlik bitince işaret, ödül, veli kartı.
 *  Dev sunucusu açıkken: node scripts/plan-ekranlar.mjs  (BOYUT=1440x860) → screenshots/plan/ */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
mkdirSync('screenshots/plan', { recursive: true })
const boyutlar = (process.env.BOYUT ?? '1670x941,1440x860,1024x768,820x1180,390x844,320x568,844x390').split(',').map((x) => x.split('x').map(Number))
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
const gez = async ([w, h]) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1100 })
  await c.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
  const p = await c.newPage(); p.setDefaultTimeout(9000)
  p.on('pageerror', (e) => sorun.push(`${w}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && sorun.push(`${w}: ${m.text().slice(0, 200)}`))
  const cek = async (ad) => {
    await p.waitForTimeout(500); await p.screenshot({ path: `screenshots/plan/${w}-${ad}.png` })
    const t = await p.evaluate(() => {
      const out = [], main = document.querySelector('main')
      if (document.documentElement.scrollWidth > innerWidth + 1) out.push('sayfa yana taşıyor')
      if (main && main.scrollWidth > main.clientWidth + 1) out.push('bölüm yana taşıyor')
      for (const x of document.querySelectorAll('main button, main h1, main h2, main p, main li span, nav button')) {
        const r = x.getBoundingClientRect(); if (!r.width || x.closest('[inert]')) continue
        if (r.right > innerWidth + 1 || r.left < -1) out.push(`“${x.textContent.slice(0, 26)}” ekran dışında`)
        else if (x.scrollWidth > x.clientWidth + 2 && getComputedStyle(x).display !== 'inline') out.push(`“${x.textContent.slice(0, 26)}” sığmıyor`)
      }
      return out
    })
    // büyük bilgisayar ekranında sayfa kaydırmadan sığar
    const kay = await p.evaluate(() => { const m = document.querySelector('main'); return m.scrollHeight - m.clientHeight })
    if (w >= 1400 && ad !== 'veli' && kay > 1) t.push(`${kay}px aşağı taşıyor`)
    t.forEach((x) => sorun.push(`${w}×${h} ${ad}: ${x}`))
  }
  const kur = (plan, sonuc, grade = 4) => p.evaluate(async ([plan, sonuc, grade]) => {
    const { useErisim } = await import(performance.getEntriesByType('resource').map((r) => r.name).findLast((n) => n.includes('/src/odeme/erisim.ts')) ?? '/src/odeme/erisim.ts')
    const s = window.__mkStore
    s.setState({ grade, nickname: 'Ecrin', oturum: true, misafir: false, rol: 'ogrenci', planlar: [], gorevOdul: [], sessions: [], coins: 0, history: [], gameResults: Object.fromEntries(Object.entries(sonuc).map(([k, v]) => [k, { best: 2, plays: 1, lastAccuracy: v }])), settings: { ...s.getState().settings, voice: false, sfx: false } })
    useErisim.setState({ plan, hazir: true, tam: false })
    s.getState().go({ name: 'grade' }); s.getState().go({ name: 'panel', sekme: 'gorevler' }) // arşivdeki sekme plana açılır
  }, [plan, sonuc, grade])
  const dolu = { 'my4-t4-kesir-turu': 0.46, 'fen4-u4-madde-balonlari': 0.58, 'tr4-t6-okuma-metin': 0.62, 'my4-t1-sayi-oku': 0.95, 'my4-t2-toplama': 0.9, 'tr4-t1-okuma-sozcuk': 0.85, 'sb4-a1-kimligim': 0.7 }
  try {
    await p.goto(process.env.URL ?? 'http://localhost:5173', { timeout: 30000 }); await p.waitForFunction(() => window.__mkStore); await p.waitForTimeout(400)
    await kur('plus', dolu); await p.getByRole('heading', { name: 'Kişisel Çalışma Planım' }).waitFor()
    if (await p.getByRole('button', { name: /^Görevler/ }).count()) throw new Error('Görevler hâlâ menüde')
    await p.getByRole('button', { name: 'Çalışma Planım', exact: true }).filter({ visible: true }).first().waitFor()
    await p.getByRole('button', { name: /^Cuma/ }).waitFor(); if ((await p.getByRole('button', { name: /^(Pazartesi|Salı|Çarşamba|Perşembe|Cuma)/ }).count()) !== 5) throw new Error('5 gün yok')
    await p.getByRole('button', { name: /^Pazartesi.*Kesirler/ }).waitFor(); await cek('dolu')
    // etkinlikler bitince gün işaretlenir, ödül bir kez alınır
    const ilk = await p.evaluate(() => { const s = window.__mkStore.getState(), e = s.planlar[0].gunler[0].etkinlikler; s.finishGame({ gameId: e[0], stars: 3, accuracy: 1, seconds: 120, coins: 0, xp: 0 }); return e })
    await p.getByText(`1/${ilk.length} bitti`).waitFor()
    await p.evaluate((e) => e.slice(1).forEach((gameId) => window.__mkStore.getState().finishGame({ gameId, stars: 3, accuracy: 1, seconds: 120, coins: 0, xp: 0 })), ilk)
    await p.getByRole('button', { name: /^Pazartesi.*Tamamlandı/ }).waitFor(); await cek('odul')
    const once = await p.evaluate(() => window.__mkStore.getState().coins)
    await p.getByRole('button', { name: /Ödülünü al/ }).click(); await p.waitForTimeout(200)
    if ((await p.evaluate(() => window.__mkStore.getState().coins)) !== once + 10 || (await p.getByRole('button', { name: /Ödülünü al/ }).count())) throw new Error('ödül yanlış')
    await p.getByRole('button', { name: 'Bildirimler' }).click(); await p.getByText('Yeni bildirimin yok.').waitFor(); await p.getByRole('button', { name: 'Kapat' }).click(); await p.waitForTimeout(300)
    // bir anda bitirilen etkinliklerin rozet kutuları (her biri 5 sn) sıraya girer: boşaltılır
    await p.evaluate(() => window.__mkStore.setState({ badgeQueue: [] })); await p.waitForFunction(() => !document.querySelector('[role=status].fixed'))
    await p.getByRole('button', { name: /^Salı/ }).click(); await p.waitForFunction(() => window.__mkStore.getState().screen.name === 'game')
    const oyun = await p.evaluate(() => { const s = window.__mkStore.getState(); return s.screen.gameId === s.planlar[0].gunler[1].etkinlikler[0] })
    if (!oyun) throw new Error('günün etkinliği açılmadı')
    await p.evaluate(() => window.__mkStore.getState().back()); await p.getByRole('heading', { name: 'Kişisel Çalışma Planım' }).waitFor() // geri: aynı sayfa
    // veli panelindeki kart
    await p.evaluate(() => { window.__mkStore.setState({ veliPin: null }); window.__mkStore.getState().go({ name: 'parent' }) })
    await p.getByRole('button', { name: 'Hedefler' }).filter({ visible: true }).first().click(); await p.getByText('1 / 5 gün tamamlandı').waitFor(); await cek('veli')
    // yeni başlayan çocuk ve ücretsiz paket
    await kur('plus', {}, 1); await p.getByText('Bu hafta sınıfının konularıyla').waitFor(); await cek('yeni')
    await kur('ucretsiz', dolu); await p.getByText(/Haftalık çalışma planın Menta Plus/).waitFor(); await cek('ucretsiz')
    await p.getByRole('button', { name: 'Paketleri gör' }).first().click(); await p.getByRole('heading', { name: /Abonelik Paketleri/ }).waitFor()
  } catch (e) { sorun.push(`${w}×${h}: ${String(e.message).split('\n').slice(0, 3).join(' ')}`); await p.screenshot({ path: `screenshots/plan/${w}-HATA.png` }).catch(() => {}) } finally { await c.close(); console.log(`• ${w}×${h}`) }
}
await Promise.all([0, 1].map(async () => { while (boyutlar.length) await gez(boyutlar.shift()) }))
await Promise.race([b.close(), new Promise((r) => setTimeout(r, 5000))])
if (sorun.length) { console.log([...new Set(sorun)].join('\n')); process.exit(1) }
console.log('sorun yok'); process.exit(0)
