/**
 * Ada sonu oyunları (Zıpla Geç, Solucan, Labirent, Fırlat, Kanat Çırp, Kaşif Koşusu) ve “Devam” bandı: görünüm + oynanış testi (dev sunucusu açıkken): node scripts/ada-oyun-test.mjs
 * Altı ekran boyutunda görüntü alır (screenshots/ada-oyun/), taşmayı ve düğmelerin ekranda olduğunu denetler,
 * her oyunda ilk soruyu gerçekten oynayarak çözer. SADECE=telefon,dik ekran seçer; OYUN=labirent,kosu oyun seçer (ikiye bölüp yan yana çalıştırılabilir).
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const URL = process.env.URL ?? 'http://localhost:5173', OUT = 'screenshots/ada-oyun'
fs.mkdirSync(OUT, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), sorun = []
const EKRAN = { tablet: [1180, 820], dik: [820, 1180], genis: [1440, 780], telefon: [390, 780], kucuk: [320, 568], yatay: [780, 360] }
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const soru = (p, timeout = 5000) => p.locator('[aria-label="Cevaplar"]').first().evaluate((g) => { let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 14; i++, f = f.return) { const q = f.memoizedProps?.q; if (q?.options) return { p: q.prompt, a: q.answer, d: q.options[q.answer].label ?? null } } }, null, { timeout })

const OYUNLAR = [['zipla', 'hb-a1-oyun-balon'], ['solucan', 'hb-a3-oyun-hafiza'], ['labirent', 'hb-a3-oyun-bayram-sabahi'], ['firlat', 'hb-a2-oyun-kahraman'], ['kanat', 'hb-a1-oyun-yol'], ['kosu', 'hb-a4-oyun-tur'], ['devam', 'hb2-a1-iletisim']].filter(([o]) => !process.env.OYUN || process.env.OYUN.split(',').includes(o))
const SECICI = { zipla: '[role="group"][aria-label="Cevaplar"][style*="left"]', solucan: '.mk-orman .mk-solucan', labirent: '.mk-masal-labirent .mk-solucan', firlat: '.mk-masal-firlat [role="application"]', kanat: '.mk-masal-kanat [role="application"]', kosu: '[aria-label="Sola geç"]', devam: ':not(.mk-genis-alan) > .mk-oyun-alani [aria-label="Cevaplar"] button' }

async function kos(ad, [width, height]) {
  const p = await (await b.newContext({ viewport: { width, height } })).newPage()
  p.on('pageerror', (e) => sorun.push(`${ad} [pageerror] ${e.message}`))
  p.on('console', (m) => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && sorun.push(`${ad} [console] ${m.text().slice(0, 300)}`))
  await p.route(/elevenlabs\.io/, (r) => r.abort())
  await p.goto(URL, { waitUntil: 'commit' })
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
  await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
  const s = (x) => p.screenshot({ path: `${OUT}/${ad}-${x}.png` })
  const tasma = async (x) => { const t = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (t > 1) sorun.push(`${ad} ${x}: ${t}px yana taşma`) }
  for (const [oyun, id] of OYUNLAR) {
    // etkinliğin ilk sorusu bazen balon gibi başka türde gelir: aranan oyun gelene kadar yeniden açılır
    const hazir = () => p.locator(SECICI[oyun]).count()
    for (let d = 0; d < 6 && !(await hazir()); d++) {
      await p.evaluate((id) => { const st = window.__mkStore; st.setState((x) => ({ grade: id.startsWith('hb2') ? 2 : 1, nickname: 'Ela', oturum: true, settings: { ...x.settings, voice: false, sfx: false } })); st.getState().go({ name: 'panel' }) }, id)
      await p.waitForFunction(() => !document.querySelector('.mk-oyun-alani')); await sleep(400)
      await p.evaluate((id) => window.__mkStore.getState().go({ name: 'game', gameId: id }), id)
      for (const son = Date.now() + 50000; Date.now() < son && !(await p.locator('.mk-oyun-alani').count()); await sleep(250)) await p.getByRole('button', { name: /^(Başla|Anladım)/ }).first().click({ timeout: 800 }).catch(() => {})
      await sleep(300)
    }
    await sleep(700)
    const q = await soru(p).catch(async (e) => { await s('HATA'); throw new Error(`${oyun}: ${e.message}`) })
    if (oyun === 'zipla') {
      await sleep(1300); await s('zipla'); await tasma(oyun)
      const alan = p.locator('[role="group"][aria-label="Cevaplar"]')
      let bitti = false, cekildi = false
      for (const son = Date.now() + 45000; Date.now() < son; ) {
        const d = await p.evaluate(() => { const g = document.querySelector('[role="group"][aria-label="Cevaplar"]'); return g ? [g.innerText.trim(), parseFloat(g.style.left)] : null })
        if (!d) { bitti = true; break }
        if (d[0] !== (q.d ?? '') && d[1] < 40 && d[1] > 20) { await p.keyboard.press('Space'); if (!cekildi) { cekildi = true; await sleep(230); await s('zipla-hop') } }
        await sleep(30)
      }
      if (!bitti) sorun.push(`${ad}: zıpla çözülemedi`)
      await s('zipla-dogru'); void alan
    } else if (oyun === 'devam') {
      const n = await p.locator(SECICI.devam).count()
      for (let i = 0; i < n; i++) if (i !== q.a && !(await p.getByRole('button', { name: 'Devam et' }).count())) { await p.locator(SECICI.devam).nth(i).click({ force: true }).catch(() => {}); await sleep(700) }
      const d = await p.getByRole('button', { name: 'Devam et' }).boundingBox({ timeout: 4000 }).catch(() => null)
      if (!d || d.x < 0 || d.x + d.width > width || d.y + d.height > height) sorun.push(`${ad}: “Devam” düğmesi ekrana sığmıyor ${JSON.stringify(d)}`)
      const bant = await p.locator('.mk-mesaj [role="status"]').boundingBox().catch(() => null)
      if (bant && bant.height > height * 0.3) sorun.push(`${ad}: Devam bandı çok büyük (${Math.round(bant.height)} px)`)
      await sleep(400)
      const dg = await p.locator('[data-dogru]').boundingBox({ timeout: 2000 }).catch(() => null)
      if (bant && (!dg || dg.y + dg.height > bant.y + 6)) sorun.push(`${ad}: doğru cevap Devam bandının altında kalıyor ${JSON.stringify(dg)}`)
      await s('devam'); await tasma(oyun)
    } else if (oyun !== 'solucan') {
      await sleep(oyun === 'kanat' || oyun === 'kosu' ? 2600 : 200); await s(oyun); await tasma(oyun)
      const bitti = () => p.waitForFunction((x) => { const g = document.querySelector('.mk-mesaj'); return !!g && !!x }, true, { timeout: 12000 }).then(() => true, () => false)
      if (oyun === 'labirent') {
        for (const y of ['Sola yürü', 'Yukarı yürü', 'Aşağı yürü', 'Sağa yürü']) {
          const k = await p.getByRole('button', { name: y }).boundingBox()
          if (!k || k.y + k.height > height - (height < 480 ? 0 : 54) || k.x < 0 || k.x + k.width > width) sorun.push(`${ad}: “${y}” düğmesi ekrana sığmıyor ${JSON.stringify(k)}`)
        }
        // labirenti bileşenin belleğinden oku, doğru kapıya en kısa yolu yürü
        for (let deneme = 0; deneme < 5 && !(deneme && (await p.waitForFunction(() => !!document.querySelector('.mk-mesaj'), null, { timeout: 2000 }).then(() => true, () => false))); deneme++) { // arı yakalarsa bulunduğu yerden yeniden yürür
        const yol = await p.locator('.mk-solucan').evaluate((e, dogru) => {
          let f = e[Object.keys(e).find((k) => k.startsWith('__reactFiber'))], L
          for (let i = 0; f && i < 12 && !L; i++, f = f.return) for (let h = f.memoizedState; h && typeof h === 'object' && 'next' in h; h = h.next) if (h.memoizedState?.[0]?.gecit) L = h.memoizedState[0]
          const o = document.querySelector('.mk-solucan-tahta img[src*="lab-kasif"]').closest('[style*="left"]').style, SA = Math.round(100 / parseFloat(o.width)), nerede = Math.round(parseFloat(o.top) / parseFloat(o.height)) * SA + Math.round(parseFloat(o.left) / parseFloat(o.width))
          const N = L.gecit.length, S = N === 42 ? 6 : 8, hedef = L.kapilar[L.secenekler.indexOf(dogru)], once = Array(N).fill(null), kuyruk = [nerede]; once[nerede] = [-1, -1]
          for (const k of kuyruk) [-S, 1, S, -1].forEach((d, y) => { if (L.gecit[k][y] && !once[k + d]) { once[k + d] = [k, y]; if (!L.kapilar.includes(k + d) || k + d === hedef) kuyruk.push(k + d) } })
          const r = []; for (let k = hedef; once[k][0] >= 0; k = once[k][0]) r.unshift(once[k][1]); return r
        }, q.a)
        for (const [i, y] of yol.entries()) { await p.keyboard.press(['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'][y]); await sleep(130); if (i === 2) await s('labirent-oyun') }
        }
      } else if (oyun === 'firlat') {
        // aynı atış hesabıyla doğru hedefe yeten açıyı bul (güç 0,7)
        const { w, h, sira, n } = await p.locator('[role="application"]').evaluate((e, d) => { const c = [...e.querySelectorAll('[aria-label="Cevaplar"] > div')].map((x) => x.getAttribute('aria-label')); return { w: e.clientWidth, h: e.clientHeight, sira: c.indexOf(d ?? 'seçenek'), n: c.length } }, q.d)
        const g = h * 2, d = 0.5 * w, H = 0.6 * h, v = Math.sqrt(g * Math.max(d * 2.1, (H + Math.hypot(H, d)) * 1.12))
        let en = null
        for (let u = -12; u <= 12; u++) for (let k = -10; k <= 7; k++) { const a = ((42 + u * 3) * Math.PI) / 180, P = Math.min(1, 0.7 + k * 0.04); if (P < 0.3) continue; const t = d / (Math.cos(a) * v * P), y = 0.38 * h + Math.sin(a) * v * P * t - (g * t * t) / 2; const o = (y / h - 0.12) / 0.86, f = Math.abs(o * n - (n - 1 - sira) - 0.5) + (Math.abs(u) + Math.abs(k)) * 0.004; if (!en || f < en[0]) en = [f, u, k] }
        for (let i = 0; i < Math.abs(en[1]); i++) await p.keyboard.press(en[1] > 0 ? 'ArrowUp' : 'ArrowDown')
        for (let i = 0; i < Math.abs(en[2]); i++) await p.keyboard.press(en[2] > 0 ? 'ArrowRight' : 'ArrowLeft')
        await sleep(150); await s('firlat-nisan'); await p.keyboard.press('Space'); await sleep(260); await s('firlat-ucus')
      } else await p.locator(`[role="group"][aria-label="Cevaplar"] button`).filter({ has: p.locator(':scope') }).evaluateAll((l, d) => { const b = l.find((x) => x.getAttribute('aria-label') === (d ?? 'seçenek')); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.click() }, q.d)
      if (oyun === 'kosu' || oyun === 'kanat') { await sleep(1900); await s(oyun + '-yakin') }
      if (!(await bitti())) sorun.push(`${ad}: ${oyun} çözülemedi`)
      const can = await p.locator('[aria-label="3 can"]').count(); if (!can) sorun.push(`${ad}: ${oyun} doğru cevapta can gitti`)
      await sleep(250); await s(oyun + '-dogru')
    } else {
      await s('solucan'); await tasma(oyun)
      for (const y of ['Sola dön', 'Yukarı dön', 'Aşağı dön', 'Sağa dön']) {
        const k = await p.getByRole('button', { name: y }).boundingBox()
        if (!k || k.y + k.height > height - (height < 480 ? 0 : 54) || k.x < 0 || k.x + k.width > width) sorun.push(`${ad}: “${y}” düğmesi ekrana sığmıyor ${JSON.stringify(k)}`)
      }
      // yem ve baş konumunu ekrandan oku, doğru yeme sür
      const oku = () => p.evaluate(() => { const a = document.querySelector('[role="application"]'); if (!a) return null; const m = (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }; const im = (n) => [...a.querySelectorAll('img')].find((x) => x.src.includes(`/${n}.webp`)); const c = [...document.querySelectorAll('[aria-label="Cevaplar"] > div')].map((x) => x.getAttribute('aria-label')); const w = a.clientWidth; const sut = a.querySelectorAll(':scope > span[style*="tahta"]').length === 2 ? 8 : 12; return { kw: w / sut, kh: a.clientHeight / 7, bas: m(im('bas')), yem: ['elma', 'yaban', 'armut'].map((n) => im(n) && m(im(n))), c } })
      let bitti = false, cek = 0
      for (const son = Date.now() + 40000; Date.now() < son; ) {
        const o = await oku().catch(() => null)
        const su = await soru(p, 400).catch(() => null)
        if (!o || !su || su.p !== q.p || !(await p.getByRole('button', { name: 'Sola dön' }).count())) { bitti = true; break }
        const n = o.c.findIndex((x) => x.split(' yemi: ')[1] === (q.d ?? 'seçenek')), h = o.yem[n]
        if (!h) { sorun.push(`${ad}: doğru yem yok`); break }
        const dx = (h[0] - o.bas[0]) / o.kw, dy = (h[1] - o.bas[1]) / o.kh
        const digerleri = o.yem.filter((y, i) => y && i !== n)
        const satirda = digerleri.some((y) => Math.abs(y[1] - o.bas[1]) < o.kh * 0.5 && (y[0] - o.bas[0]) * dx > 0 && Math.abs(y[0] - o.bas[0]) < Math.abs(dx) * o.kw)
        await p.keyboard.press(Math.abs(dy) > 0.6 && (Math.abs(dx) < 0.6 || satirda || Math.abs(dy) > Math.abs(dx)) ? (dy > 0 ? 'ArrowDown' : 'ArrowUp') : dx > 0 ? 'ArrowRight' : 'ArrowLeft')
        if (++cek === 9) await s('solucan-oyun')
        await sleep(70)
      }
      if (!bitti) sorun.push(`${ad}: solucan çözülemedi`)
      await s('solucan-dogru')
    }
  }
  console.log('✓', ad)
}
const liste = Object.entries(EKRAN).filter(([a]) => !process.env.SADECE || process.env.SADECE.split(',').includes(a))
for (let i = 0; i < liste.length; i += 3) await Promise.all(liste.slice(i, i + 3).map(([a, v]) => kos(a, v).catch((e) => sorun.push(`${a}: ${e.message.split('\n')[0]}`))))
await b.close()
if (sorun.length) { console.log('SORUN\n' + sorun.join('\n')); process.exit(1) }
console.log('Hepsi tamam')
