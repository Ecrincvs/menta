/** İsimsiz sayaç testi (dev sunucusu açıkken; canlıya istek gitmez): doğru olaylar sayılır, istekte kimlik yoktur. */
import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] })
const c = await b.newContext(), p = await c.newPage(), gelen = [], bas = []; p.setDefaultTimeout(20000)
await p.addInitScript(() => localStorage.setItem('mk-say', '1'))
await c.route(/supabase\.co\//, async (r) => { const i = r.request(); if (i.url().endsWith('/rpc/say') && i.method() === 'POST') { gelen.push(...JSON.parse(i.postData()).p_olaylar); bas.push(i.headers()) } await r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: 'null' }) })
await p.goto(process.env.URL ?? 'http://localhost:5173', { timeout: 60000 }); await p.waitForFunction(() => window.__mkStore)
await p.getByRole('button', { name: 'Ücretsiz Başla' }).first().click()
await p.evaluate(() => { const s = window.__mkStore; s.setState({ oturum: true, grade: 1, screen: { name: 'panel' } }); s.getState().go({ name: 'game', gameId: 'elma-toplama' }); s.getState().finishGame({ gameId: 'elma-toplama', stars: 3, accuracy: 1, seconds: 60, coins: 1, xp: 1 }); s.getState().go({ name: 'panel' }); s.getState().go({ name: 'game', gameId: 'harf-avi' }) })
await p.waitForTimeout(21500)
const say = (o, a) => gelen.filter((x) => x.o === o && x.a === a).length
const sonuc = { acilis: say('acilis'), uyelik: say('uyelik-ac'), basla: [say('oyun-basla', 'elma-toplama'), say('oyun-basla', 'harf-avi')], bitti: [say('oyun-bitti', 'elma-toplama'), say('oyun-bitti', 'harf-avi')], kimlik: bas.some((h) => h.authorization || h.cookie), alan: [...new Set(gelen.flatMap(Object.keys))].sort(), ozet: await p.evaluate(() => Object.values(window.__mkStore.getState().haftaOzet).map((x) => x.etkinlik)) }
const ok = JSON.stringify(sonuc) === JSON.stringify({ acilis: 1, uyelik: 1, basla: [1, 1], bitti: [1, 0], kimlik: false, alan: ['a', 'o'], ozet: [1] })
console.log(ok ? '✓' : '✗', JSON.stringify(sonuc)); await b.close(); process.exit(ok ? 0 : 1)
