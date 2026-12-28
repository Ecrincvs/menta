/**
 * ÖĞRETMEN KONTROL DOSYASI — her üniteden 3 örnek soru (1., 3. ve 4. testten), cevabı, kazanımı ve işaretleme kutuları; yazdırılabilir PDF.
 *   node scripts/ogretmen-dosyasi.mjs [1,2,3,4]   (dev sunucusu açıkken; çıktı: ogretmen-kontrol/<n>-sinif.pdf)
 */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
const U = process.env.URL ?? 'http://localhost:5173', SINIF = (process.argv[2] ?? '1,2,3,4').split(',').map(Number)
const DERS = { turkce: 'Türkçe', matematik: 'Matematik', hayat: 'Hayat Bilgisi', fen: 'Fen Bilimleri', tarih: 'Sosyal Bilgiler' }, k = (s) => String(s).replace(/[&<>]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[x])
fs.mkdirSync('ogretmen-kontrol', { recursive: true })
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
async function sinif(n) {
  const p = await (await b.newContext({ viewport: { width: 560, height: 760 }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(30000)
  await p.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1')); 
  const hazirla = async () => { await p.goto(U, { timeout: 60000 }); await p.waitForFunction(() => window.__mkStore); await p.evaluate(async (g) => { window.__mkStore.setState((x) => ({ grade: g, oturum: true, settings: { ...x.settings, voice: false, sfx: false, calm: true } })); (await import('/src/odeme/erisim.ts')).useErisim.setState({ plan: 'pro', tam: true, hazir: true }) }, n) }
  await hazirla()
  const yollar = await p.evaluate(async (n) => JSON.parse(JSON.stringify((await import('/src/tarama/yollar.ts')).TEST_YOLLARI.filter((x) => x.sinif === n))), n)
  let govde = '', say = 0, kod = 0
  for (const y of yollar) for (const a of y.adalar) {
    const m = await p.evaluate(async (d) => { const m = await import(d).catch(() => null); return m && JSON.parse(JSON.stringify({ KONULAR: m.KONULAR, TESTLER: m.TESTLER })) }, `/src/tarama/sorular/${y.id}/${a.id}.ts`); if (!m) continue
    govde += `<h2>${DERS[y.ders]} · ${k(a.title)}</h2>`
    for (const no of [1, 3, 4]) {
      const uzun = m.TESTLER[no - 1].length, i = (say * 7 + no) % uzun, satir = m.TESTLER[no - 1][i], konu = m.KONULAR[satir[0]], dogru = typeof satir[2][0] === 'string' ? satir[2][0] : satir[2][0].label
      const ac = async () => {
        await p.evaluate(([id, i, uzun]) => window.__mkStore.setState({ screen: { name: 'panel' }, taramaYarim: { [id]: { cevaplar: Array(uzun).fill(null), soru: i, sn: 0 } } }), [`${y.id}-${a.id}-${no}`, i, uzun])
        await p.waitForTimeout(60); await p.evaluate((e) => window.__mkStore.setState({ screen: { name: 'tarama', ...e } }), { yol: y.id, ada: a.id, no })
        await p.getByRole('heading', { name: new RegExp(`^${i + 1}\\. soru:`) }).waitFor({ timeout: 12000 }); await p.evaluate(() => Promise.all([...document.images].map((r) => r.decode().catch(() => {})))); await p.waitForTimeout(250)
        return (await p.screenshot({ type: 'jpeg', quality: 72 })).toString('base64')
      }
      const resim = await ac().catch(async () => { await hazirla(); return ac() }).catch(() => ac())
      const kodlar = konu.meb.map((x) => (/dogrula/.test(x) ? (kod++, '<b class="d">kod doğrulanacak</b>') : k(x))).join(', ')
      govde += `<section><img src="data:image/jpeg;base64,${resim}"><div><p><b>${++say}. soru</b> · ${no}. test, ${i + 1}. soru</p><p>Konu: ${k(konu.ad)}<br>Kazanım: ${kodlar}</p><p>Doğru cevap: <b>${k(dogru)}</b></p><p>Çözüm: ${k(satir[3])}</p><p class="s">☐ Cevap doğru<br>☐ Sınıfa uygun<br>☐ Anlatımı açık<br>☐ Kazanıma uygun</p><p class="n">Not:</p></div></section>`
    }
  }
  const d = await p.context().newPage()
  await d.setContent(`<html lang="tr"><style>body{font:12px/1.45 Arial;color:#222;margin:0}h1{font-size:22px;margin:0 0 6px}h2{font-size:15px;margin:14px 0 6px;color:#3a2a8a;break-after:avoid}section{display:flex;gap:14px;border:1px solid #ccc;border-radius:8px;padding:8px;margin-bottom:8px;break-inside:avoid}img{width:215px;height:auto;align-self:flex-start;border:1px solid #ddd}section div{flex:1}p{margin:0 0 6px}.s{font-size:14px;line-height:1.7}.n{border-bottom:1px solid #aaa;height:38px}.d{color:#b3261e}</style><h1>MentaDers · ${n}. sınıf konu tarama soruları</h1><p>Öğretmen kontrol dosyası: her üniteden 3 örnek soru, toplam ${say}. Uygun olan kutuları işaretleyin, sorun varsa nota yazın.</p><p>Kontrol eden: ______________________ &nbsp; Tarih: ______________</p>${govde}</html>`, { waitUntil: 'load' })
  await d.pdf({ path: `ogretmen-kontrol/${n}-sinif.pdf`, format: 'A4', margin: { top: '12mm', bottom: '12mm', left: '11mm', right: '11mm' }, printBackground: true })
  if (process.env.GOR) { await d.setViewportSize({ width: 760, height: 1050 }); await d.screenshot({ path: `screenshots/ogretmen-${n}.png` }) }
  console.log(`${n}. sınıf: ${say} soru, doğrulanacak kod ${kod}`); await p.context().close()
}
for (const n of SINIF) await sinif(n)
await b.close()
