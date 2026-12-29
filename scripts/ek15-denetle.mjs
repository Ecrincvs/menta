/**
 * Ek soru denetleyicisi (15 soruluk tur) — hafif: vitest gerekmez.
 *   node scripts/ek15-denetle.mjs <dosya>       src/content/ek15/<dosya>.ts içindeki satırları ve o etkinliklerin turlarını denetler
 *   node scripts/ek15-denetle.mjs olc <2|3|4>    sınıfın bütün etkinliklerini ölçer (JSON: OUT=)
 *   node scripts/ek15-denetle.mjs <dosya> kor <çıktı.txt>          kör çözüm kâğıdı (cevapsız; şıklar karışık)
 *   node scripts/ek15-denetle.mjs <dosya> karsilastir <cevap.txt>  “numara harf” satırlarını (D/Y; sıralamada “3142”) doğru cevapla karşılaştırır
 *   node scripts/ek15-denetle.mjs is <önek>      öneki uyan etkinliklerin adı, konusu ve bugünkü soruları (yazmaya başlarken; tr3-t1- gibi)
 */
import { build } from 'vite'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const [ne, ek] = process.argv.slice(2), dosya = !['olc', 'is'].includes(ne) && ne
const D = fs.mkdtempSync(path.join(os.tmpdir(), 'ek15-')), kok = process.cwd().replaceAll('\\', '/')
// yazılan dosya, üreticiler kurulmadan önce ek sorulara katılır (index.ts'e eklenmemiş olsa da turda çıksın)
fs.writeFileSync(`${D}/on.ts`, `import { EK15 } from '${kok}/src/content/ek15'
${dosya ? `import * as M from '${kok}/src/content/ek15/${dosya}'; export const EK = Object.assign({}, ...Object.values(M)); Object.assign(EK15, EK)` : 'export const EK = {}; void EK15'}`)
fs.writeFileSync(`${D}/g.ts`, `export { EK } from './on'
export { GAMES, themeFor } from '${kok}/src/content/games'
export { GENERATORS } from '${kok}/src/content/generators'
export { makeRng } from '${kok}/src/learning/rng'; export { turSayisi } from '${kok}/src/content/ek15/tur'
export { TUR_UZUNLUK } from '${kok}/src/content/ek15/turUzunluk'; export { anahtar, tekrarOrani } from '${kok}/src/content/tekrarsiz'`)
await build({ configFile: false, envFile: false, logLevel: 'silent', resolve: { tsconfigPaths: false }, build: { ssr: `${D}/g.ts`, outDir: `${D}/o`, minify: false, emptyOutDir: false, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'g.mjs', codeSplitting: false } } }, ssr: { noExternal: true } })
const cik = `${D}/o/g.mjs`
fs.writeFileSync(cik, fs.readFileSync(cik, 'utf8').replaceAll('import.meta.env', '({})'))
globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} }
const m = await import(pathToFileURL(cik).href)
fs.rmSync(D, { recursive: true, force: true })
const { GAMES, GENERATORS, makeRng, turSayisi, anahtar, tekrarOrani, themeFor, EK } = m
for (const k of Object.keys(m.TUR_UZUNLUK)) delete m.TUR_UZUNLUK[k] // hedef tam turdur, kısaltılmış tur değil
const N = 15, norm = (s) => s.toLocaleLowerCase('tr-TR').trim()
/** sorunun kalıbı: sayı ve tırnak içi atılır; “aynı soru” hissini ölçer */
const kalip = (q) => `${q.type}¦${(q.passage ? `metin ${q.passage.title} ${q.prompt}` : q.prompt.replace(/“[^”]*”/g, '“”').replace(/[\d.,]+/g, '#')).slice(0, 60)}`
function tur(g, s, tohum) {
  const rng = makeRng(tohum), h = [], n = turSayisi(g.id, GENERATORS[g.id], s, g.total ?? 6); let tekrar = 0
  while (h.length < n) { const q = GENERATORS[g.id](rng, s, (h.length + tohum) % 3 + 1, h); if (q.type !== 'trace' && tekrarOrani(q, h) >= 1) tekrar++; h.push(q) }
  const k = {}; for (const q of h) k[kalip(q)] = (k[kalip(q)] ?? 0) + 1
  return { n, tekrar, enCok: Math.max(...Object.values(k)), kalip: Object.keys(k).length, h }
}
const oz = (id, s) => { const g = GENERATORS[id].ham, r = makeRng(9), h = [], t = new Map(); for (let i = 0; i < 90; i++) { try { const q = g(r, s, i % 3 + 1, h.slice(-6)); h.push(q); t.set(anahtar(q), q) } catch { break } } return t }
const yaz = (q) => q.type === 'choice' ? `${q.passage ? `[${q.passage.title}] ` : ''}${q.prompt} → ${q.options[q.answer]?.label ?? '(görsel)'}` : q.type === 'order' ? `(sırala) ${q.prompt} ${q.pieces.join(' > ')}` : q.type === 'sort' ? `(sepet) ${q.prompt} [${q.bins.map((x) => x.label).join(' / ')}] ${q.items.map((x) => x.label ?? x.img).join(', ')}` : q.type === 'match' ? `(eşle) ${q.prompt} ${q.pairs.map((p) => `${p.left.label ?? p.left.img}=${p.right.label ?? p.right.img}`).join(', ')}` : `(${q.type}) ${q.prompt}`
if (ne === 'olc') {
  const s = Number(ek), l = GAMES.filter((g) => g.available && g.grades.includes(s) && GENERATORS[g.id]).map((g) => { const a = tur(g, s, 3), c = tur(g, s, 8), f = oz(g.id, s); return { id: g.id, ders: g.subject, n: a.n, tekrar: a.tekrar + c.tekrar, enCok: Math.max(a.enCok, c.enCok), kalip: Math.min(a.kalip, c.kalip), oz: f.size } })
  if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify(l))
  const u = l.filter((x) => x.n === N)
  console.log(`${s}. sınıf: ${l.length} etkinlik, 15 soruluk ${u.length}; turda tekrar ${u.filter((x) => x.tekrar).length}; aynı kalıp 9+: ${u.filter((x) => x.enCok > 8).length}; 12+: ${u.filter((x) => x.enCok > 11).length}; kendi sorusu <15: ${u.filter((x) => x.oz < 15).length}`)
} else if (ne === 'is') {
  for (const g of GAMES.filter((g) => g.available && g.id.startsWith(ek) && GENERATORS[g.id])) {
    const s = Number(g.id.match(/\d/)[0]), t = [...oz(g.id, s).values()], n = turSayisi(g.id, GENERATORS[g.id], s, g.total ?? 6)
    if (n !== N) { console.log(`\n## ${g.id} — oyun turu, YAZMA`); continue }
    console.log(`\n## ${g.id} — ${g.title} (${typeof g.meb === 'string' ? g.meb : JSON.stringify(g.meb ?? '')}) · kendi sorusu ${t.length}${t.length > 60 ? '+ (üretilen)' : ''}`)
    const o = tur(g, s, 3), hedef = Math.max(t.length < 21 ? 20 - t.length : 0, o.enCok > 8 || t.length < 21 ? 8 : 0)
    console.log(hedef ? `   YAZILACAK: en az ${hedef} ek soru` : '   yeterli, YAZMA'); if (!hedef) continue
    for (const q of t.slice(0, t.length > 40 ? 4 : 14)) console.log('  -', yaz(q).slice(0, 210))
  }
} else if (ek === 'kor' || ek === 'karsilastir') {
  let no = 0; const kagit = [], cev = new Map(), bilgi = new Map(); let uzun = 0, sec_ = 0, sonMetin = ''
  for (const [ad, gs] of Object.entries(EK)) {
    const [id, s_] = ad.split('@'), sinif = Number(s_ ?? ne.match(/\d/)?.[0]); kagit.push(`\n## ${id} — ${GAMES.find((x) => x.id === id)?.title}`)
    for (const f of gs) {
      const q = f(makeRng(no * 7 + 5), sinif, 3, []); no++
      if (q.type === 'choice') {
        const o = q.options.map((x) => x.label ?? x.img)
        if (o.length > 2) { sec_++; if (o.every((x, i) => i === q.answer || x.length < o[q.answer].length)) uzun++ }
        if (q.passage && q.passage.text !== sonMetin) { sonMetin = q.passage.text; kagit.push(`[METİN: ${q.passage.title}] ${q.passage.text}`) }
        kagit.push(`${no}. ${q.prompt.replaceAll('\n', ' / ')} | ${o.map((x, i) => `${'ABCDEF'[i]}) ${x}`).join('  ')}`); cev.set(no, 'ABCDEF'[q.answer]); bilgi.set(no, `${id}: ${q.prompt} → ${o[q.answer]}`)
      } else if (q.type === 'order') {
        const r = makeRng(no), k = q.pieces.map((p, i) => [r(), i, p]).sort((a, b) => a[0] - b[0]); kagit.push(`${no}. (SIRALA) ${q.prompt} | ${k.map((x, i) => `${i + 1}) ${x[2]}`).join('  ')}`)
        cev.set(no, q.pieces.map((_, i) => k.findIndex((x) => x[1] === i) + 1).join('')); bilgi.set(no, `${id}: ${q.prompt} → ${q.pieces.join(' > ')}`)
      } else kagit.push(`${no}. (yalnız oku, cevap yazma) ${yaz(q)}`)
    }
  }
  if (ek === 'kor') { fs.writeFileSync(process.argv[4], kagit.join('\n')); console.log(`${ne}: ${no} soru; doğru şık tek başına en uzun: %${Math.round(uzun / sec_ * 100)} (${uzun}/${sec_})`) }
  else {
    const v = new Map(fs.readFileSync(process.argv[4], 'utf8').split(/\r?\n/).map((x) => x.trim().match(/^(\d+)[.):]?\s+([A-F]|\d+)/)).filter(Boolean).map((x) => [Number(x[1]), x[2]]))
    let f = 0, bos = 0; for (const [n, c] of cev) { if (!v.has(n)) bos++; else if (v.get(n) !== c) { f++; console.log(`${n}. sen ${v.get(n)}, dosya ${c} · ${bilgi.get(n)}`) } }
    console.log(`${ne}: ${cev.size} soru, ${f} farklı, ${bos} cevapsız`)
  }
} else {
  const ikon = new Set(fs.readdirSync('public/assets/objects').map((f) => f.replace(/\.png$/, ''))), hata = [], hepsi = new Map()
  const kitap = new Set(), s6 = (t) => { const w = norm(t).replace(/[^\p{L}\d ]/gu, ' ').split(/\s+/).filter(Boolean); return w.slice(0, -6).map((_, i) => w.slice(i, i + 7).join(' ')) }
  const serbest_ = ne === 'serbest', sinif_ = Number(ne.match(/\d/)?.[0]), ders = { tr: 'turkce', my: 'matematik', fen: 'fen', hb: 'hayat', sb: 'sosyal' }[ne.match(/^[a-z]+/)[0]] ?? ''
  for (const f of fs.readdirSync('docs/meb-kitaplar/metin').filter((f) => serbest_ ? /^[34]-(tur|mat)/.test(f) : f.startsWith(`${sinif_}-${ders}`))) for (const x of s6(fs.readFileSync(`docs/meb-kitaplar/metin/${f}`, 'utf8').replace(/-\r?\n/g, '').replace(/\s+/g, ' '))) kitap.add(x)
  let say = 0
  for (const [ad, gs] of Object.entries(EK)) {
    const [id, s_] = ad.split('@'), sinif = Number(s_ ?? sinif_)
    const g = GAMES.find((x) => x.id === id)
    if (!g || !GENERATORS[id]) { hata.push(`${id}: böyle bir etkinlik yok`); continue }
    const var_ = oz(id, sinif), gor = new Set(), kal = {}
    for (const f of gs) {
      let q; try { q = f(makeRng(3), sinif, 3, []) } catch (e) { hata.push(`${id}: ${e.message}`); continue }
      const e = (x) => hata.push(`${id} · ${q.prompt.slice(0, 60)}: ${x}`), k = anahtar(q); say++; if (!q.passage) kal[kalip(q)] = (kal[kalip(q)] ?? 0) + 1
      if (gor.has(k)) e('iki kez yazılmış'); gor.add(k)
      if (var_.has(k)) e('bu soru etkinlikte zaten var')
      const tek = norm(yaz(q)); if (hepsi.has(tek) && hepsi.get(tek) !== id) e(`aynısı ${hepsi.get(tek)} içinde`); hepsi.set(tek, id)
      if (q.prompt.length > 160) e('soru uzun (160)'); if (q.explain.length < 6 || q.explain.length > 200) e('açıklama uzunluğu (6–200)')
      const im = q.type === 'choice' ? q.visual?.img ?? q.passage?.img : q.type === 'order' ? q.img : undefined
      if (im && !ikon.has(im)) e(`simge yok: ${im}`)
      if (q.type === 'choice') {
        const o = q.options.map((x) => x.label ?? ''), serbest = /buyuk-harf|yazim|kisaltma|isaret|noktalama|kesme/.test(id)
        if (new Set(serbest ? o : o.map(norm)).size !== o.length) e('aynı şık'); if (o.length < 2 || o.some((x) => !x || x.length > 62)) e(`şık boş ya da uzun (62): ${o.find((x) => x.length > 62)}`)
        if (o.some((x) => /^(hepsi|hiçbiri)$/i.test(x))) e('hepsi/hiçbiri şıkkı')
        const u = o[q.answer].length, y = Math.max(...o.filter((_, i) => i !== q.answer).map((x) => x.length)); if (u > 24 && u > y * 1.6) e('doğru şık belirgin uzun')
        if (q.passage && q.passage.text.split(/\s+/).length > 110) e('metin uzun (110)')
      }
      if (q.type === 'order' && (q.pieces.length < 2 || new Set(q.pieces).size !== q.pieces.length || q.pieces.some((x) => x.length > 34))) e(`parça tekrar/uzun (34): ${q.pieces.find((x) => x.length > 34) ?? ''}`)
      for (const t of new Set([q.prompt, q.explain, q.passage?.text ?? '', ...(q.type === 'choice' ? q.options.map((x) => x.label ?? '') : [])])) { const z = s6(t).find((x) => kitap.has(x)); if (z) e(`MEB kitabıyla aynı 7 sözcük: “${z}”`) }
      if ([q.prompt, q.explain, q.passage?.text ?? '', ...(q.type === 'choice' ? q.options.map((x) => x.label ?? '') : [])].some((x) => /["—]/.test(x))) e('düz tırnak ya da uzun çizgi')
    }
    for (const [x, n] of Object.entries(kal)) if (n > 4) hata.push(`${id}: ek sorularda aynı kalıp ${n} kez (en çok 4): ${x}`)
    const t = [3, 8, 21].map((x) => tur(g, sinif, x)), enCok = Math.max(...t.map((x) => x.enCok))
    if (t[0].n === N) { if (enCok > 8) hata.push(`${id}: turda aynı kalıp ${enCok} kez, soru biçimlerini çeşitlendir`); if (t.some((x) => x.tekrar)) hata.push(`${id}: turda tekrar`) }
  }
  console.log(hata.length ? hata.join('\n') : 'temiz'); console.log(`${ne}: ${Object.keys(EK).length} etkinlik, ${say} ek soru, ${hata.length} sorun`); process.exitCode = hata.length ? 1 : 0
}
