// Giriş filmi: öğrenci ve veli ekranları (yerel mod, canlıya istek gitmez). Dev sunucusu açıkken: node tanitim/giris-kayit.mjs [sahne ...]
import { OUT, bekle, kamera, tarayici } from './giris-ortak.mjs'
const istenen = process.argv.slice(2), b = await tarayici()
const p = await (await b.newContext({ viewport: null })).newPage()
p.on('pageerror', (e) => console.log('HATA', e.message)); await p.route(/elevenlabs\.io|supabase\.co|\/api\//, (r) => r.abort())
await p.goto('http://localhost:5173', { waitUntil: 'commit' }); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mk-yerel-mod', '1') })
await p.reload({ waitUntil: 'commit' }); await p.waitForFunction(() => window.__mkStore, null, { timeout: 60000 })
const { basla, bitir, isaret, tikla, surukle, kaydir } = await kamera(p)
const dug = (name, exact = true) => p.getByRole('button', { name, exact }).filter({ visible: true })
const yukle = async () => { await p.waitForLoadState('networkidle', { timeout: 6000 }).catch(() => {}); await p.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 8000 }).catch(() => {}) }
const git = async (e, ms = 1300) => { await p.evaluate((e) => window.__mkStore.getState().go(e), e); await bekle(ms); await yukle() }
const durum = (x) => p.evaluate((x) => { const s = window.__mkStore; s.setState({ nickname: 'Ela', oturum: true, misafir: false, rol: 'ogrenci', badgeQueue: [], ...x, settings: { ...s.getState().settings, voice: false, sfx: false } }) }, x)
const plan = () => p.evaluate(async () => (await import(performance.getEntriesByType('resource').map((r) => r.name).findLast((n) => n.includes('/src/odeme/erisim.ts')) ?? '/src/odeme/erisim.ts')).useErisim.setState({ plan: 'pro', hazir: true, tam: true, uyari: null }))
const soru = () => p.locator('[aria-label="Cevaplar"]').first().evaluate((g) => { let f = g[Object.keys(g).find((k) => k.startsWith('__reactFiber'))]; for (let i = 0; f && i < 14; i++, f = f.return) { const q = f.memoizedProps?.q; if (q?.options) return { p: q.prompt, a: q.answer, v: q.visual?.text ?? '', d: q.options[q.answer].label ?? null, o: q.options.map((o) => o.label ?? '?') } } return null }, null, { timeout: 4000 })
const sik = (i) => p.locator('[aria-label="Cevaplar"] button').nth(i)
/** etkinliğin KENDİ sorularından isteneni bulur ve ilk soru olarak açar (soru uydurulmaz) */
const soruAc = async (id, sinif, tur, ara = '') => {
  await durum({ grade: sinif, yarim: {} }); await git({ name: 'panel' }, 500); await plan()
  const q = await p.evaluate(async ({ id, sinif, tur, ara }) => { const [{ GENERATORS }, { makeRng }] = await Promise.all([import('/src/content/generators/index.ts'), import('/src/learning/rng.ts')]); window.__asil ??= {}; const g = (window.__asil[id] ??= GENERATORS[id]); for (let i = 1; i < 900; i++) { const q = g(makeRng(i), sinif, 1 + (i % 3), []); if (q.type === tur && new RegExp(ara).test(JSON.stringify(q))) { GENERATORS[id] = (r, s, l, h) => (h?.length ? g(r, s, l, h) : q); return JSON.parse(JSON.stringify(q)) } } return null }, { id, sinif, tur, ara })
  if (!q) throw new Error('soru yok ' + id + ' ' + ara)
  await git({ name: 'game', gameId: id }, 500)
  for (let i = 0; i < 30 && !(await p.locator('.mk-oyun-alani').count()); i++) { await dug(/^(Başla|Anladım|Baştan başla)/, false).first().click({ timeout: 800 }).catch(() => {}); await bekle(200) }
  await p.mouse.move(5, 5); await bekle(1300); await yukle(); return q
}
const eslestir = async (q, ara = 260) => { const say = q.pairs.length, l = p.locator('.mk-oyun-alani .grid-cols-2 > div').nth(0).locator('button'), r = p.locator('.mk-oyun-alani .grid-cols-2 > div').nth(1).locator('button'); const sira = await r.evaluateAll((e) => e.map((x) => { let f = x[Object.keys(x).find((k) => k.startsWith('__reactFiber'))]; while (f && !/^[lr]\d+$/.test(f.key ?? '')) f = f.return; return Number(f.key.slice(1)) })); for (let i = 0; i < say; i++) { await tikla(l.nth(i)); await bekle(ara); await tikla(r.nth(sira.indexOf(i)), i === say - 1 ? 'dogru' : 'es'); await bekle(ara) } }
const sirala = async (q, ara = 420) => { for (const [i, x] of q.pieces.entries()) { await tikla(p.getByRole('group', { name: 'Parçalar' }).getByRole('button', { name: x, exact: true }), i === q.pieces.length - 1 ? 'dogru' : 'es'); await bekle(ara) } }
const sepetle = async (q, ara = 260) => { for (const [i, x] of q.items.entries()) { await surukle(dug(x.label), p.locator('.mk-oyun-alani').getByText(q.bins.find((s) => s.id === x.bin).label, { exact: true }), i === q.items.length - 1 ? 'dogru' : 'es'); await bekle(ara) } }
const cek = (ad, id, sinif, tur, ara) => async () => { const q = await soruAc(id, sinif, tur, ara); console.log('   ', q.prompt); await basla(ad); await bekle(500); if (tur === 'match') await eslestir(q); if (tur === 'order') await sirala(q); if (tur === 'sort') await sepetle(q); if (tur === 'choice') { await bekle(500); await tikla(sik(q.answer), 'dogru') } if (tur === 'model') for (const y of q.yuvalar) { await tikla(p.getByRole('group', { name: 'Etiketler' }).getByRole('button', { name: y.dogru, exact: true })); await bekle(220); const i = q.yuvalar.indexOf(y); void i; await tikla(dug('Boş etiket yeri').first(), 'es'); await bekle(260) } await bekle(1300) }
const oyunAc = async (id, secici, duzen, ara) => { await soruAc(id, 4, 'choice', '(?=.*"layout":"' + duzen + '")(?=.*(' + ara + '))'); if (!(await p.locator(secici).count())) throw new Error('oyun gelmedi ' + id) }

const SAHNE = {
  async giris() {
    await durum({ grade: 4 }); await git({ name: 'grade' }, 2500); await basla('sinif'); await bekle(700); await tikla(dug(/^4\. Sınıf/, false), 'sec'); await bekle(3200); bitir()
    await git({ name: 'panel' }, 1500); await plan(); await bekle(800); await basla('ana'); await bekle(700); await kaydir(380, 1700); await bekle(900)
  },
  async yollar() {
    await durum({ grade: 4, gameResults: {} }); await git({ name: 'panel' }); await plan()
    const y = await p.evaluate(async () => { const m = await import('/src/content/yollar.ts'), st = window.__mkStore, r = {}; for (const d of ['turkce', 'matematik', 'fen']) { const y = m.yolFor(d, 4); const ids = Object.values(m.adaOyunlari(y.id, y.adalar[0].id)).filter(Array.isArray).flat().map((g) => g.id); st.setState((x) => ({ gameResults: { ...x.gameResults, ...Object.fromEntries(ids.map((id) => [id, { best: 3, plays: 1, lastAccuracy: 1 }])) } })); r[d] = [y.id, y.adalar[d === 'matematik' ? 3 : 1].id] } return r })
    for (const d of ['turkce', 'matematik', 'fen']) { await git({ name: 'yol', yol: y[d][0] }, 2600); await basla('yol-' + d); await bekle(400); await kaydir(420, 2200); await bekle(500); bitir() }
    await git({ name: 'ada', yol: y.matematik[0], ada: y.matematik[1] }, 2500); await basla('ada'); await bekle(500); await kaydir(380, 2000); await bekle(700)
  },
  'tr-deyim': cek('tr-deyim', 'tr4-t3-deyim', 4, 'match', ''),
  'tr-oku': cek('tr-oku', 'tr4-t1-okuma-sozcuk', 4, 'choice', 'kaç farklı anlamda'),
  'tr-mecaz': cek('tr-mecaz', 'tr4-t2-gercek-mecaz', 4, 'sort', 'gülümseme'),
  'mat-problem': cek('mat-problem', 'my4-t4-kesir-problem', 4, 'choice', 'pizza 12'),
  'mat-denk': cek('mat-denk', 'my4-t4-denk-sepet', 4, 'sort', ''),
  'mat-kesir': cek('mat-kesir', 'my4-t4-kesir-sirala', 4, 'order', ''),
  'hb-yon': cek('hb-yon', 'hb3-a5-ara-yonler', 3, 'match', 'arası'),
  'hb-tarih': cek('hb-tarih', 'hb3-a4-tarihi-mi-dogal-mi', 3, 'sort', 'Peri bacaları'),
  'fen-dunya': cek('fen-dunya', 'fen4-u1-donme-dolanma', 4, 'sort', ''),
  'sos-baskent': cek('sos-baskent', 'sb4-a7-baskentler', 4, 'match', ''),
  'sos-mucit': cek('sos-mucit', 'sb4-a4-mucitler', 4, 'match', 'Hezarfen'),
  'geri-donusum': cek('geri-donusum', 'fen4-u6-donusum-kutulari', 4, 'sort', ''),
  async kutu() {
    await durum({ grade: 4, soruKutusu: [], yarim: {} }); await plan(); let q
    for (let i = 0; i < 15; i++) { await git({ name: 'panel' }, 500); await git({ name: 'game', gameId: 'my4-t5-zaman-problem' }, 1000); await dug('Başla').click(); await bekle(1100); q = await soru().catch(() => null); if (q?.p) break }
    await basla('yanlis'); isaret('soru', q); await bekle(1100); await tikla(sik(q.a === 0 ? 1 : 0), 'yanlis'); await bekle(1800); bitir()
    await p.evaluate(async () => { const [{ GENERATORS }, { makeRng }] = await Promise.all([import('/src/content/generators/index.ts'), import('/src/learning/rng.ts')]); for (const [i, id] of ['tr4-t1-es-anlam-sec', 'sb4-a7-dunya-baskentleri'].entries()) window.__mkStore.getState().kutuyaAt({ gameId: id, grade: 4, level: 1, q: GENERATORS[id](makeRng(i + 3), 4, 1, []) }) })
    await git({ name: 'panel' }); await dug(/^Soru Kutusu, /, false).first().click(); await bekle(2000)
    await basla('kutu'); await bekle(1800); await tikla(dug(/Testi Başlat/, false), 'baslat'); await bekle(900); bitir(); await bekle(900)
    await dug('Başla').click(); await bekle(1500)
    for (let i = 0, n = 0; i < 12 && n < 2; i++) { const s = await soru().catch(() => null); if (!s) { console.log('  şıklı değil'); break } const mat = /saat kaçta|kaç dakika|dakika/.test(s.p); if (mat) n++; if (mat) { await basla('benzer' + n); isaret('soru', s); await bekle(900) } await tikla(sik(s.a), 'dogru'); await bekle(1700); if (mat) bitir(); await bekle(1200) }
  },
  async labirent() {
    await durum({ grade: 4, yarim: {} }); await plan(); await oyunAc('my4-t5-oyun-zaman', '.mk-masal-labirent .mk-solucan', 'labirent', 'Tiyatro'); await bekle(900); const q = await soru()
    const yol = await p.locator('.mk-solucan').evaluate((e, dogru) => { let f = e[Object.keys(e).find((k) => k.startsWith('__reactFiber'))], L; for (let i = 0; f && i < 12 && !L; i++, f = f.return) for (let h = f.memoizedState; h && typeof h === 'object' && 'next' in h; h = h.next) if (h.memoizedState?.[0]?.gecit) L = h.memoizedState[0]; const N = L.gecit.length, S = N === 42 ? 6 : 8, hedef = L.kapilar[L.secenekler.indexOf(dogru)], once = Array(N).fill(null), kuyruk = [L.bas]; once[L.bas] = [-1, -1]; for (const k of kuyruk) [-S, 1, S, -1].forEach((d, y) => { if (L.gecit[k][y] && !once[k + d]) { once[k + d] = [k, y]; if (!L.kapilar.includes(k + d) || k + d === hedef) kuyruk.push(k + d) } }); const r = []; for (let k = hedef; once[k][0] >= 0; k = once[k][0]) r.unshift(once[k][1]); return r }, q.a)
    await basla('labirent'); await bekle(400); for (const y of yol) { await p.keyboard.press(['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'][y]); await bekle(200) } isaret('bitti'); await bekle(1500)
  },
  async zipla() {
    await durum({ grade: 4, yarim: {} }); await plan(); await oyunAc('fen4-u4-oyun-mutfak-laboratuvari', '[role="group"][aria-label="Cevaplar"][style*="left"]', 'zipla', 'Erimede'); const q = await soru(); await basla('zipla')
    for (const son = Date.now() + 30000; Date.now() < son;) { const d = await p.evaluate(() => { const g = document.querySelector('[role="group"][aria-label="Cevaplar"]'); return g ? [g.innerText.trim(), parseFloat(g.style.left)] : null }); if (!d) break; if (d[0] !== (q.d ?? '') && d[1] < 29 && d[1] > 18) { isaret('hop'); await p.keyboard.press('Space'); await bekle(250) } await bekle(25) }
    isaret('bitti', { can: await p.locator('[aria-label="3 can"]').count() }); await bekle(1300)
  },
  async solucan() {
    await durum({ grade: 4, yarim: {} }); await plan(); await oyunAc('my4-t5-oyun-anket', '.mk-orman .mk-solucan', 'solucan', 'En uzun'); await yukle(); const q = await soru(); await bekle(500); await basla('solucan')
    const oku = () => p.evaluate(() => { const a = document.querySelector('[role="application"]'); if (!a) return null; const m = (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, im = (n) => [...a.querySelectorAll('img')].find((x) => x.src.includes(`/${n}.webp`)), c = [...document.querySelectorAll('[aria-label="Cevaplar"] > div')].map((x) => x.getAttribute('aria-label')), sut = a.querySelectorAll(':scope > span[style*="tahta"]').length === 2 ? 8 : 12; return { kw: a.clientWidth / sut, kh: a.clientHeight / 7, bas: m(im('bas')), yem: ['elma', 'yaban', 'armut'].map((n) => im(n) && m(im(n))), c } })
    for (const son = Date.now() + 25000; Date.now() < son;) { const o = await oku().catch(() => null), su = await soru().catch(() => null); if (!o || !su || su.p !== q.p || !(await dug('Sola dön').count())) break; const n = o.c.findIndex((x) => x.split(' yemi: ')[1] === (q.d ?? 'seçenek')), h = o.yem[n]; if (!h) break; const dx = (h[0] - o.bas[0]) / o.kw, dy = (h[1] - o.bas[1]) / o.kh, sat = o.yem.some((y, i) => y && i !== n && Math.abs(y[1] - o.bas[1]) < o.kh * .5 && (y[0] - o.bas[0]) * dx > 0 && Math.abs(y[0] - o.bas[0]) < Math.abs(dx) * o.kw); await p.keyboard.press(Math.abs(dy) > .6 && (Math.abs(dx) < .6 || sat || Math.abs(dy) > Math.abs(dx)) ? (dy > 0 ? 'ArrowDown' : 'ArrowUp') : dx > 0 ? 'ArrowRight' : 'ArrowLeft'); await bekle(70) }
    isaret('bitti', { can: await p.locator('[aria-label="3 can"]').count() }); await bekle(1300)
  },
  async lab() {
    await durum({ grade: 2 }); await git({ name: 'panel', sekme: 'lab' }, 1500); await plan(); await bekle(1500); await basla('lab'); await bekle(500); await kaydir(420, 1900); await bekle(500); bitir()
    await git({ name: 'deney', id: 'yuzme' }, 2800); await basla('yuzme'); await bekle(300); await surukle(dug('Ördek'), dug('Akvaryum')); await bekle(1100); await surukle(dug('Taş'), dug('Akvaryum')); await bekle(1500); await surukle(dug('Tahta Blok'), dug('Akvaryum')); await bekle(1300)
  },
  async devre() {
    await durum({ grade: 4 }); await git({ name: 'panel', sekme: 'lab' }, 800); await plan(); await git({ name: 'deney', id: 'devre' }, 2800); await basla('devre'); await bekle(300)
    for (const [ad, ms] of [['Pil Yatağı', 900], ['Pil', 1000], ['Duy', 900], ['Ampul', 900], ['Anahtar', 1100], ['Bağlantı Kablosu', 2900], ['Anahtarı Kapat', 2300]]) { await tikla(dug(ad), ad === 'Anahtarı Kapat' ? 'yandi' : 'dokun'); await bekle(ms) }
    bitir(); await dug('Anahtarı Aç').first().click({ force: true }); await bekle(1200); await p.getByRole('button', { name: /Neden böyle oldu|Deneyi Tamamla/ }).click({ force: true }); await p.getByRole('region', { name: 'Deney tamamlandı' }).waitFor(); await bekle(2600); await basla('neden'); await bekle(600); await kaydir(260, 1500); await bekle(900)
    bitir(); if (process.env.RENK) { await git({ name: 'deney', id: 'renkler' }, 2800); await basla('renkler'); await surukle(dug('Mavi Boya'), dug('Karıştırma kabı')); await bekle(1300); await surukle(dug('Sarı Boya'), dug('Karıştırma kabı')); await bekle(1300); await tikla(dug('Karıştırma Fırçası'), 'karistir'); await bekle(2800) }
  },
  async veli() {
    const dolu = { 'my4-t4-kesir-turu': .46, 'fen4-u4-madde-balonlari': .58, 'tr4-t6-okuma-metin': .62, 'my4-t1-sayi-oku': .95, 'my4-t2-toplama': .9, 'tr4-t1-okuma-sozcuk': .85, 'sb4-a1-kimligim': .7 }
    await durum({ grade: 4, planlar: [], gorevOdul: [], sessions: Array.from({ length: 34 }, (_, i) => ({ gameId: ['tr4-t1-okuma-sozcuk', 'my4-t2-toplama', 'fen4-u4-madde-balonlari', 'my4-t4-kesir-turu', 'sb4-a1-kimligim'][i % 5], date: new Date(Date.now() - (33 - i) * 6.1 * 3600000).toISOString(), stars: 1 + (i % 3), accuracy: [.88, .92, .58, .5, .74][i % 5], seconds: 260 + (i % 5) * 70 })), history: [], gameResults: Object.fromEntries(Object.entries(dolu).map(([k, v]) => [k, { best: 2, plays: 1, lastAccuracy: v }])), stars: 640 })
    await git({ name: 'panel' }); await plan(); await git({ name: 'panel', sekme: 'plan' }, 2200); await basla('plan'); await bekle(900); await kaydir(380, 2000); await bekle(900); bitir()
    await git({ name: 'parent' }, 2500); await plan(); await bekle(700); await basla('veli'); await bekle(1200); await kaydir(330, 1800); await bekle(1400); await kaydir(300, 1500); await bekle(900); bitir()
    await dug('Ayarlar').first().click(); await bekle(1200); await p.getByText('Ekran Süresi', { exact: true }).first().scrollIntoViewIfNeeded(); await bekle(700); await basla('sure'); await bekle(500); await tikla(p.getByRole('radio', { name: '30 dk' }), 'sec'); await bekle(1500)
  },
}
for (const [ad, f] of Object.entries(SAHNE)) if (!istenen.length || istenen.includes(ad)) { try { await f() } catch (e) { console.log('!', ad, e.message.split('\n')[0]); await p.screenshot({ path: `${OUT}/HATA-${ad}.png` }) } bitir() }
await b.close()
