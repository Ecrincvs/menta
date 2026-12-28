/**
 * 3. ve 4. sınıf ek sorularının ekran testi (dev sunucusu açıkken): her dersin en uzun seçmeli, metinli ve sıralama sorularını açar,
 * yana taşma, kesilen yazı ve erişilemeyen şık arar.  BOYUT=320x568 (bellek azsa boyutları ayrı ayrı çalıştır)  ·  SAYI=2 (tür başına)  ·  görüntüler: screenshots/ek15/<boyut>.png (temas tablosu)
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import os from 'node:os'
const OUT = 'screenshots/ek15'; fs.mkdirSync(OUT, { recursive: true })
const BOY = (process.env.BOYUT ?? '320x568,390x844,820x1180,1366x768').split(',').map((x) => x.split('x').map(Number))
const ac = () => chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const sorun = []
let b
for (const [w, h] of BOY) {
  const kare = []; let toplam = 1, bas = 0, atla = 0
  // her 8 soruda yeni tarayıcı; sekme çökerse aynı sorudan temiz tarayıcıyla sürer, aynı soru iki kez çökerse hatadır
  let cokenNo = -1, no = 0
  do {
  try {
  b = await ac()
  const p = await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })).newPage()
  p.on('pageerror', (e) => sorun.push(`${w} ${e.message}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
  await p.goto(process.env.URL ?? 'http://localhost:5173', { waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  const isler = await p.evaluate(async (sayi) => {
    const [{ EK15 }, { makeRng }] = await Promise.all(['/src/content/ek15/index.ts', '/src/learning/rng.ts'].map((u) => import(u))), grup = {}
    for (const [ad, gs] of Object.entries(EK15)) {
      const [id, s] = ad.split('@'), sinif = Number(s ?? id.match(/^[a-z]+([234])-/)?.[1] ?? 2); if (sinif < 3) continue
      for (const [i, g] of gs.entries()) {
        const q = g(makeRng(i), sinif, 3, []), tur = q.passage ? 'metin' : q.type, uz = JSON.stringify([q.prompt, q.passage?.text, q.options?.map((o) => o.label), q.pieces]).length
        ;(grup[`${id.slice(0, 3)}${sinif} ${tur}`] ??= []).push({ id, sinif, q, uz })
      }
    }
    return Object.values(grup).flatMap((l) => l.sort((a, c) => c.uz - a.uz).slice(0, sayi))
  }, Number(process.env.SAYI ?? 1))
  toplam = isler.length
  for (const { id, sinif, q } of isler.slice(bas, bas + 8)) {
    no = kare.length
    await p.evaluate(() => window.__mkStore.setState({ screen: { name: 'panel' }, history: [] })); await p.getByRole('button', { name: 'Geri', exact: true }).waitFor({ state: 'detached', timeout: 5000 }).catch(() => {}); await p.waitForTimeout(900)
    await p.evaluate(([id, sinif, q]) => { const st = window.__mkStore; st.setState((x) => ({ grade: sinif, nickname: 'Ela', oturum: true, badgeQueue: [], settings: { ...x.settings, voice: false, sfx: false, calm: true }, yarim: { [id]: { sinif, total: 15, sorular: [q, q], index: 1, ilkDogru: 1, kalp: 3, deneme: 0, sure: 5, tarih: new Date().toISOString() } } })); st.getState().go({ name: 'game', gameId: id }) }, [id, sinif, q])
    try { await p.getByRole('button', { name: /Kaldığın yerden devam et/ }).click({ timeout: 6000 }) } catch (e) { if (/crash|closed/i.test(e.message)) throw e; sorun.push(`${w} ${id}: açılmadı`); kare.push(''); atla++; continue }
    // pencere bütünüyle kapansın, soru ve bütün şıklar yerine otursun
    const son = (q.options ?? []).map((o) => o.label).concat(q.pieces ?? [], (q.pairs ?? []).map((x) => x.left.label)).at(-1)
    try { await p.getByRole('button', { name: /Kaldığın yerden/ }).waitFor({ state: 'detached', timeout: 8000 }); await p.waitForFunction((x) => [...document.querySelectorAll('button')].some((e) => e.textContent.includes(x)), son, { timeout: 8000 }) } catch (e) { if (/crash|closed/i.test(e.message)) throw e; sorun.push(`${w} ${id} (${q.type}): soru ekrana gelmedi: ${son}`) }
    await p.waitForTimeout(500)
    const m = await p.evaluate((q) => {
      const r = [], kok = document.scrollingElement
      if (kok.scrollWidth > innerWidth + 1) r.push(`${kok.scrollWidth - innerWidth}px yana taşma`)
      const yaz = [...(q.options ?? []).map((o) => o.label), ...(q.pieces ?? [])]
      for (const y of yaz) {
        const e = [...document.querySelectorAll('button')].find((x) => x.textContent.includes(y)); if (!e) { r.push(`şık yok: ${y}`); continue }
        e.scrollIntoView({ block: 'center' }); const k = e.getBoundingClientRect()
        if (k.left < -1 || k.right > innerWidth + 1) r.push(`şık yandan taşıyor: ${y}`)
        if (k.bottom > innerHeight + 1 || k.top < -1) r.push(`şıkka ulaşılamıyor: ${y}`)
        for (const c of [e, ...e.querySelectorAll('*')]) if (c.scrollWidth > c.clientWidth + 2 && c.clientWidth && getComputedStyle(c).display !== 'inline') { r.push(`yazı kesik: ${y}`); break }
      }
      document.querySelectorAll('*').forEach((e) => { if (e.scrollTop) e.scrollTop = 0 })
      return r
    }, q)
    sorun.push(...m.map((x) => `${w} ${id} (${q.type}): ${x}`)); kare.push((await p.screenshot({ type: 'jpeg', quality: 60 })).toString('base64'))
  }
  } catch (e) {
    if (!/crash|closed/i.test(e.message)) throw e
    console.log(`${w}: sekme çöktü (soru ${no + 1}, boş bellek ${(os.freemem() / 1e9).toFixed(2)} GB)`)
    if (cokenNo === no) { sorun.push(`${w}: ${no + 1}. soru iki kez çöktü`); kare.push(''); atla++ }
    cokenNo = no
  }
  bas = kare.length; await b.close().catch(() => {})
  } while (bas < toplam)
  b = await ac()
  const en = w < 600 ? 200 : 380, t = await b.newPage(); await t.setViewportSize({ width: (en + 6) * (w < 600 ? 10 : 5), height: 700 })
  await t.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap;gap:6px;background:#333">${kare.filter(Boolean).map((k) => `<img width=${en} src="data:image/jpeg;base64,${k}">`).join('')}`); await t.screenshot({ path: `${OUT}/${w}.png`, fullPage: true })
  console.log(`${w}x${h}: ${kare.length - atla}/${toplam} soru ölçüldü`); await b.close()
}
console.log(sorun.length ? [...new Set(sorun)].join('\n') : 'TAMAM: taşma ve kesik yazı yok'); process.exit(sorun.length ? 1 : 0)
