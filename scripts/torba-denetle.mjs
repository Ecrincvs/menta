/**
 * Kutu / eşleştirme / hafıza / balon torbalarının denetimi (src/content/torbaEk*.ts).
 *   node scripts/torba-denetle.mjs <sınıf>          yinelenen, uzun, küçük kalan torbalar ve MEB kitap metninde kökü geçmeyen sözcükler
 */
import { build } from 'vite'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const s = Number(process.argv[2] ?? 3), kok = process.cwd().replaceAll('\\', '/'), D = fs.mkdtempSync(path.join(os.tmpdir(), 'torba-'))
fs.writeFileSync(`${D}/g.ts`, `export { GAMES } from '${kok}/src/content/games'
export { GENERATORS } from '${kok}/src/content/generators'
export { torbalar } from '${kok}/src/content/generators/yolKit'
export { makeRng } from '${kok}/src/learning/rng'`)
await build({ configFile: false, envFile: false, logLevel: 'silent', resolve: { tsconfigPaths: false }, build: { ssr: `${D}/g.ts`, outDir: `${D}/o`, minify: false, emptyOutDir: false, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'g.mjs', codeSplitting: false } } }, ssr: { noExternal: true } })
const cik = `${D}/o/g.mjs`
fs.writeFileSync(cik, fs.readFileSync(cik, 'utf8').replaceAll('import.meta.env', '({})'))
globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} }
const { GAMES, GENERATORS, torbalar, makeRng } = await import(pathToFileURL(cik).href)
fs.rmSync(D, { recursive: true, force: true })
const kucuk = (x) => x.toLocaleLowerCase('tr-TR').replace(/[âî]/g, (c) => (c === 'â' ? 'a' : 'i'))
const M = 'docs/meb-kitaplar/metin', kitap = new Set(fs.readdirSync(M).filter((f) => (Number(f[0]) || 1) <= s).flatMap((f) => kucuk(fs.readFileSync(`${M}/${f}`, 'utf8')).match(/[a-zçğıöşü]{3,}/g) ?? []).flatMap((w) => [w.slice(0, 3), w.slice(0, 4), w.slice(0, 5)]))
const YASAK = /(?<![a-zçğıöşü])(şarap|bira|rakı|votka|şampanya|içki|sigara|tütün|kumar|silah|tabanca|bıçak|kan|ölü|öldür|cinayet|bomba|çıplak|aptal|salak|gerizekalı|pislik|lanet|şeytan|cin|mavi balina)(?![a-zçğıöşü])/
const resim = new Set(fs.readdirSync('public/assets/objects').map((x) => x.replace('.png', '')))
let sorun = 0; const eksik = new Map(), boy = {}
const yaz = (id, m) => { sorun++; console.log(`${id} · ${m}`) }
for (const g of GAMES) {
  if (!g.available || !g.grades.includes(s) || !GENERATORS[g.id]) continue
  const t = torbalar.get(GENERATORS[g.id].ham); if (!t) continue
  const l = t.ogeler(), n = l.length; (boy[t.tur] ??= []).push(n)
  if (n < { srt: 16, mt: 11, mem: 11, pop: 12 }[t.tur]) console.log(`  küçük: ${g.id} ${t.tur} ${n}`)
  const say = {}; for (const x of l) say[kucuk(x)] = (say[kucuk(x)] ?? 0) + 1
  for (const [x, k] of Object.entries(say)) if (k > 1) yaz(g.id, `iki kez: ${x}`)
  if (['mt', 'mem'].includes(t.tur)) { const sol = l.map((x) => kucuk(x.split('=')[0])); for (const x of new Set(sol.filter((y, i) => sol.indexOf(y) !== i))) yaz(g.id, `solu iki kez: ${x}`) }
  for (const x of l) {
    for (const y of t.tur === 'srt' || t.tur === 'pop' ? [x] : x.split('=')) if (y.length > (t.tur === 'pop' ? 34 : 46)) yaz(g.id, `uzun (${y.length}): ${y}`)
    if (YASAK.test(kucuk(x))) yaz(g.id, `uygunsuz olabilir: ${x}`)
    for (const w of kucuk(x).match(/[a-zçğıöşü]{4,}/g) ?? []) if (!kitap.has(w.slice(0, 5)) && !kitap.has(w.length > 5 ? w.slice(0, 5) : w.slice(0, 4))) eksik.set(w, [...(eksik.get(w) ?? []), g.id])
  }
  const r = makeRng(4); for (let i = 0; i < 40; i++) { const q = GENERATORS[g.id].ham(r, s, i % 3 + 1, []); for (const x of q.items ?? []) if (x.img && !resim.has(x.img)) yaz(g.id, `resim yok: ${x.img}`)
    if (q.type === 'pop') for (const x of q.items) if (!(q.hits ?? []).includes(x) && l.some((y) => kucuk(y) === kucuk(x))) yaz(g.id, `hem doğru hem yanlış: ${x}`) }
}
for (const [k, l] of Object.entries(boy)) console.log(k, l.length, 'torba, ortalama', (l.reduce((a, b) => a + b, 0) / l.length).toFixed(1), 'en az', Math.min(...l))
console.log(`${s}. sınıf kitaplarında kökü geçmeyen: ${eksik.size}\n ${[...eksik].map(([w, i]) => `${w} (${[...new Set(i)].map((x) => x.replace(/^.*?-/, '')).join(',')})`).join('; ')}`)
console.log(sorun ? `${sorun} sorun` : 'temiz')
