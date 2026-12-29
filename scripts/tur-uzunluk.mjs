/**
 * Kendi soruları 15'e (1. sınıfta normal sayıya) yetmeyen etkinliklerin tur uzunluğunu ölçer → src/content/ek15/turUzunluk.ts
 *   node scripts/tur-uzunluk.mjs           bütün sınıflar (dört süreçte, birlikte). Etkinliğe soru yazılınca yeniden çalıştırılır.
 */
import { build } from 'vite'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const hedef = 'src/content/ek15/turUzunluk.ts', s = Number(process.argv[2])
if (!s) {
  const cik = await Promise.all([1, 2, 3, 4].map((n) => new Promise((ok, hata) => {
    const c = spawn(process.execPath, [process.argv[1], String(n)], { stdio: ['ignore', 'pipe', 'inherit'] }); let t = ''
    c.stdout.on('data', (d) => (t += d)); c.on('exit', (k) => (k ? hata(new Error(`${n}. sınıf ölçülemedi`)) : ok(JSON.parse(t))))
  })))
  const l = Object.entries(Object.assign({}, ...cik)).sort(([a], [b]) => a.localeCompare(b))
  fs.writeFileSync(hedef, `/** ÜRETİLİR: node scripts/tur-uzunluk.mjs — kendi tekrarsız soruları tam tura yetmeyen etkinlikler ve sorabildikleri soru sayısı */\nexport const TUR_UZUNLUK: Record<string, number> = {\n${l.map(([k, n]) => `  '${k}': ${n},\n`).join('')}}\n`)
  const say = {}; for (const [, n] of l) say[n] = (say[n] ?? 0) + 1
  console.log(l.length, 'etkinlik kısaldı; uzunluk: adet', JSON.stringify(say))
  process.exit(0)
}
const D = fs.mkdtempSync(path.join(os.tmpdir(), 'tur-')), kok = process.cwd().replaceAll('\\', '/')
fs.writeFileSync(`${D}/g.ts`, `export { GAMES } from '${kok}/src/content/games'
export { GENERATORS } from '${kok}/src/content/generators'
export { makeRng } from '${kok}/src/learning/rng'; export { turSayisi } from '${kok}/src/content/ek15/tur'
export { TUR_UZUNLUK } from '${kok}/src/content/ek15/turUzunluk'; export { tekrarOrani } from '${kok}/src/content/tekrarsiz'`)
await build({ configFile: false, envFile: false, logLevel: 'silent', resolve: { tsconfigPaths: false }, build: { ssr: `${D}/g.ts`, outDir: `${D}/o`, minify: false, emptyOutDir: false, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'g.mjs', codeSplitting: false } } }, ssr: { noExternal: true } })
const cik = `${D}/o/g.mjs`
fs.writeFileSync(cik, fs.readFileSync(cik, 'utf8').replaceAll('import.meta.env', '({})'))
globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} }
const { GAMES, GENERATORS, makeRng, turSayisi, TUR_UZUNLUK, tekrarOrani } = await import(pathToFileURL(cik).href)
fs.rmSync(D, { recursive: true, force: true })
for (const k of Object.keys(TUR_UZUNLUK)) delete TUR_UZUNLUK[k]
const TOHUM = [3, 7, 11, 19, 23, 31, 42, 57], sonuc = {}
const temiz = (g, n) => TOHUM.every((t) => {
  const rng = makeRng(t), h = []
  for (let i = 0; i < n; i++) { const q = GENERATORS[g.id](rng, s, ((t + i) % 3) + 1, h); if (q.type !== 'trace' && tekrarOrani(q, h) >= 1) return false; h.push(q) }
  return true
})
for (const g of GAMES) {
  if (!GENERATORS[g.id] || !g.available || !g.grades.includes(s)) continue
  const tam = turSayisi(g.id, GENERATORS[g.id], s, g.total ?? 6)
  let n = tam
  while (n > 1 && !temiz(g, n)) TUR_UZUNLUK[g.id] = --n
  if (n < tam) sonuc[g.id] = n
}
process.stdout.write(JSON.stringify(sonuc))
