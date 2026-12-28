/** Süre sınırı testi (dev sunucusu açıkken): uyku saati, ek süre, "Tekrar Oyna" ile atlanamama, test ortasında kesilmeme. */
import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); p.setDefaultTimeout(30000)
await p.addInitScript(() => localStorage.setItem('mk-yerel-mod', '1'))
const saat = (t) => p.clock.setSystemTime(new Date(t)) // yalnız tarih değişir; zamanlayıcılar gerçek (kilit 20 sn'de bir bakar)
await saat('2026-12-28T21:00:00')
await p.goto(process.env.URL ?? 'http://localhost:5173', { timeout: 60000 }); await p.waitForFunction(() => window.__mkStore)
const kur = (x) => p.evaluate((x) => window.__mkStore.setState({ oturum: true, grade: 2, usage: {}, extra: { day: '', min: 0 }, history: [], ...x }), x)
const kilit = (ad) => p.getByRole('dialog', { name: ad })
let kotu = 0; const adim = async (ad, f) => { try { await f(); console.log('•', ad) } catch (e) { kotu++; console.log('✗', ad, e.message.split('\n')[0]) } }
const onay = async () => { const [, a, x] = (await p.getByRole('dialog').innerText()).match(/(\S+) çarpı (\S+) kaç/), S = { altı: 6, yedi: 7, sekiz: 8, dokuz: 9 }; await p.getByLabel('Cevap').fill(String(S[a] * S[x])); await p.getByRole('button', { name: 'Gir', exact: true }).click() }
await adim('günlük ek süre uyku saatini kaldırmaz', async () => { await kur({ screen: { name: 'panel' }, limits: { dailyMin: 30, bedtime: '20:00' }, extra: { day: '2026-12-28', min: 15 } }); await kilit('Uyku vakti').waitFor() })
await adim('uyku saatinde verilen 10 dk açar, bitince yeniden kilitlenir', async () => {
  await p.getByRole('button', { name: 'Ebeveyn: ek süre ver' }).click(); await onay(); await p.getByRole('button', { name: '+10 dk' }).click(); await kilit('Uyku vakti').waitFor({ state: 'detached' })
  await saat('2026-12-28T21:11:00'); await kilit('Uyku vakti').waitFor()
})
await adim('sabah olunca kilit kendiliğinden kalkar', async () => { await saat('2026-12-29T07:11:00'); await kilit('Uyku vakti').waitFor({ state: 'detached' }) })
await adim('oyunda kesilmez; süre dolmuşken yeni oyun açılmaz, kilit gelir', async () => {
  await kur({ screen: { name: 'game', gameId: 'elma-toplama' }, limits: { dailyMin: 15, bedtime: '' }, usage: { '2026-12-29': 3000 } }); await p.waitForTimeout(1500); if (await kilit('Bugünlük bu kadar').count()) throw new Error('oyun ortasında kilit')
  await p.evaluate(async () => (await import('/src/odeme/erisim.ts')).etkinlikAc('elma-toplama')); await kilit('Bugünlük bu kadar').waitFor()
})
await adim('konu testi çözülürken kesilmez, çıkınca kilit gelir', async () => {
  await kur({ limits: { dailyMin: 0, bedtime: '' }, screen: { name: 'tarama', yol: 'mat3', ada: 't1', no: 1 } }); await p.waitForFunction(() => window.__mkStore.getState().sureBekle > 0)
  await kur({ limits: { dailyMin: 15, bedtime: '' }, usage: { '2026-12-29': 3000 } }); await p.waitForTimeout(1500); if (await kilit('Bugünlük bu kadar').count()) throw new Error('test ortasında kilit')
  await kur({ screen: { name: 'panel' }, usage: { '2026-12-29': 3000 } }); await kilit('Bugünlük bu kadar').waitFor()
})
await b.close(); console.log(kotu ? `✗ ${kotu} sorun` : '✓ sorun yok'); process.exit(kotu ? 1 : 0)
