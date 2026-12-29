/** Canlı deneme düzeni, derlenmiş sürümde: bağlantıyı açmayan hiç kimse abonelikle ilgili bir şey görmez, açan görür.
 *  npx vite build && npx vite preview --port 5182 açıkken: URL=http://localhost:5182 node scripts/odeme-gizli-test.mjs */
import { chromium } from 'playwright-core'
const URL_ = process.env.URL ?? 'http://localhost:5182'
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage(); p.setDefaultTimeout(20000)
const sorun = [], istek = []
p.on('pageerror', (e) => sorun.push(e.message)); p.on('request', (r) => /Abonelik|Satis|PaketUyarisi/.test(r.url()) && istek.push(r.url()))
await p.route(/supabase\.co/, (r) => r.abort())
const bak = async (ad, yol, beklenen) => {
  istek.length = 0; await p.goto(URL_ + yol); await p.getByRole('button', { name: 'Giriş Yap' }).first().waitFor()
  for (let i = 0; i < 12; i++) { await p.mouse.wheel(0, 900); await p.waitForTimeout(120) }
  const var_ = /Menta Plus|Abonelik Paketleri/i.test(await p.locator('body').innerText())
  if (var_ !== beklenen || (!beklenen && istek.length)) sorun.push(`${ad}: paket ${var_ ? 'görünüyor' : 'görünmüyor'} ${istek.join(' ')}`)
  console.log(sorun.length ? '✗' : '•', ad)
}
await bak('herkes: abonelik yok', '/', false)
await bak('deneme bağlantısı: abonelik görünür', '/?odeme-deneme=1', true)
await bak('aynı tarayıcıda sonra da görünür (Stripe dönüşü)', '/', true)
await bak('deneme kapatılınca kaybolur', '/?odeme-deneme=0', false)
await b.close(); console.log(sorun.length ? sorun.join('\n') : 'sorun yok'); process.exit(sorun.length ? 1 : 0)
