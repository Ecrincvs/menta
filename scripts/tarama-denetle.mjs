/**
 * Konu tarama testi denetleyicisi (hafif; tarayıcı ve vitest gerekmez).
 *   node scripts/tarama-denetle.mjs <yol> <ada>                      kuralları ve kitaplarla ortak söz dizisini denetler
 *   node scripts/tarama-denetle.mjs <yol> <ada> kagit <dosya>        cevapsız kâğıt yazar (kör çözüm için)
 *     (sona 5 yazılırsa yalnız 5. ve sonraki testler: … kagit <dosya> 5, … karsilastir <dosya> 5)
 *   node scripts/tarama-denetle.mjs <yol> <ada> karsilastir <dosya>  "1.1 A" satırlarını anahtarla karşılaştırır
 *   node scripts/tarama-denetle.mjs hepsi                            yazılmış bütün üniteleri denetler
 * Kurallar: docs/tarama/YAZIM-KURALLARI.md
 */
import fs from 'node:fs'
import { testTohumu, testYap } from '../src/tarama/kit.ts'
const kok = new URL('..', import.meta.url), oku = (p) => fs.readFileSync(new URL(p, kok), 'utf8')
const [yolA, adaA, is, dosya, bas = 1] = process.argv.slice(2)
const SORU = { 1: 10, 2: 15, 3: 15, 4: 15 }, SIK = { 1: 3, 2: 3, 3: 4, 4: 4 }
const SORU_UZ = { 1: 130, 2: 230, 3: 330, 4: 420 }, SIK_UZ = { 1: 40, 2: 70, 3: 95, 4: 110 }, METIN_SOZ = { 1: 45, 2: 100, 3: 140, 4: 180 }
const GORSEL = {
  image: ['img'], images: ['imgs'], objects: ['img', 'count'], compare: ['left', 'right'], groups: ['img', 'groups', 'per'], share: ['img', 'total', 'plates'], clock: ['h', 'm'], digital: ['h', 'm'],
  fraction: ['n', 'd', 'shape'], shape: ['shape'], position: ['subject', 'ref', 'rel'], grid: ['cols', 'rows', 'start', 'items'], row: ['imgs'], lengths: ['items'], balance: ['left', 'right', 'tilt'], pattern: ['items'],
  pictograph: ['rows'], tally: ['rows'], column: ['a', 'b', 'op'], solid: ['solid'], angle: ['deg'], blocks: ['hundreds', 'tens', 'ones'], money: ['items'], word: ['word', 'hide'], sequence: ['items'], equation: ['text'],
  tablo: ['satirlar'], 'sayi-dogrusu': ['bas', 'son', 'adim', 'isaretler'], adimlar: ['sayilar'],
}
const DEGER = { shape: { shape: 'ucgen kare dikdortgen cember daire besgen altigen sekizgen' }, solid: { solid: 'kup kure silindir kare-prizma dikdortgen-prizma ucgen-prizma' }, fraction: { shape: 'pie bar' }, column: { op: '+ −' }, position: { rel: 'ustunde altinda icinde disinda onunde arkasinda saginda solunda yaninda arasinda' } }
const nesneler = new Set(fs.readdirSync(new URL('public/assets/objects', kok)).map((f) => f.replace('.png', '')))
const sozcukler = (s) => s.toLocaleLowerCase('tr').replace(/-\s*\n\s*/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean)
const diziler = (s) => { const w = sozcukler(s); return w.slice(0, Math.max(0, w.length - 5)).map((_, i) => w.slice(i, i + 6)).filter((d) => d.some((x) => /\p{L}{2}/u.test(x))).map((d) => d.join(' ')) }
let program = null

async function denetle(yol, ada) {
  const H = [], h = (yer, m) => H.push(`${yol} ${ada} ${yer}: ${m}`)
  const bilgi = JSON.parse(oku(`docs/tarama/${yol}.json`)), sinif = bilgi.sinif, birim = bilgi.adalar[ada]
  const { KONULAR, TESTLER } = await import(new URL(`src/tarama/sorular/${yol}/${ada}.ts`, kok))
  program ??= fs.readdirSync(new URL('docs/meb', kok)).map((f) => oku(`docs/meb/${f}`)).join('\n')
  const etk = new Set(birim.etkinlikler.map((e) => e.etk)), kod = new Set(birim.etkinlikler.flatMap((e) => e.meb))
  const adlar = Object.keys(KONULAR)
  // harf dönemi: şıklarda, metinde ve kutulu sözcüklerde yalnız o gruba kadar öğrenilen harfler
  const harfler = birim.harfler && new Set(birim.harfler.replace(/ /g, '')), yabanci = (x) => [...new Set([...x.toLocaleLowerCase('tr')].filter((c) => /\p{L}/u.test(c) && !harfler.has(c)))].join(' ')
  if (adlar.length < 4 || adlar.length > 9) h('KONULAR', `4–9 konu olmalı (${adlar.length})`)
  for (const [k, x] of Object.entries(KONULAR)) {
    if (!etk.has(x.etk)) h(k, `etk "${x.etk}" bu ünitede yok`)
    for (const m of x.meb) if (m !== 'TODO-dogrula' && !kod.has(m) && !program.includes(`${m}.`)) h(k, `kod "${m}" programda yok`)
  }
  if (TESTLER.length !== 6) h('TESTLER', `6 test olmalı (${TESTLER.length})`)
  const metinler = [], kalip = new Map(), gorulen = new Set()
  let uzun = 0, olculen = 0
  const gor = (yer, v) => {
    if (!GORSEL[v.kind]) return h(yer, `görsel türü yok: ${v.kind}`)
    for (const a of GORSEL[v.kind]) if (v[a] === undefined) h(yer, `${v.kind} görselinde "${a}" eksik`)
    for (const [a, l] of Object.entries(DEGER[v.kind] ?? {})) if (!l.split(' ').includes(v[a])) h(yer, `${v.kind}.${a} "${v[a]}" geçersiz (${l})`)
    const im = (o, k) => { if (!o || typeof o !== 'object') return typeof o === 'string' && ['img', 'imgs', 'subject', 'ref', 'third'].includes(k) && !nesneler.has(o) && h(yer, `nesne resmi yok: ${o}`); for (const [a, x] of Object.entries(o)) im(x, Array.isArray(o) ? k : a) }
    im(v, '')
    if (v.kind === 'pattern') for (const x of v.items) if (x !== null && !nesneler.has(x)) h(yer, `örüntüde nesne resmi yok: ${x}`)
  }
  TESTLER.forEach((t, i) => {
    if (t.length !== SORU[sinif]) h(`Test ${i + 1}`, `${SORU[sinif]} soru olmalı (${t.length})`)
    for (const k of adlar) if (!t.some((s) => s[0] === k)) h(`Test ${i + 1}`, `"${k}" konusundan soru yok`)
    const olumsuz = t.filter((s) => /(değildir|olmaz|yanlıştır|söylenemez|yoktur|yapılmaz)\?$/.test(s[1])).length
    if (olumsuz > 4) h(`Test ${i + 1}`, `olumsuz köklü soru çok (${olumsuz} > 4)`)
    t.forEach((s, j) => {
      const yer = `${i + 1}.${j + 1}`, [konu, soru, siklar, cozum, ek] = s
      if (!KONULAR[konu]) h(yer, `konu yok: ${konu}`)
      const ad = siklar.map((x) => (typeof x === 'string' ? x : x.label) ?? '')
      if (harfler) {
        siklar.forEach((x, n) => { if ((typeof x === 'string' || !x.img) && yabanci(ad[n])) h(yer, `şıkta öğrenilmemiş harf: ${yabanci(ad[n])} (“${ad[n]}”)`) })
        for (const x of [ek && 'metin' in ek ? `${ek.metin.title} ${ek.metin.text}` : '', ek?.word ?? '', ...(ek?.kind === 'sequence' ? ek.items.map(String) : []), ...[...soru.matchAll(/“([^”]*)”/g)].map((m) => m[1])]) if (yabanci(x)) h(yer, `çocuğun okuyacağı yerde öğrenilmemiş harf: ${yabanci(x)} (“${x.slice(0, 40)}”)`)
      }
      if (ad.length !== SIK[sinif]) h(yer, `${SIK[sinif]} şık olmalı (${ad.length})`)
      if (new Set(ad.map((x) => x.trim().toLocaleLowerCase('tr'))).size !== ad.length && !/büyük|harf|yazım|yazıl/i.test(soru)) h(yer, 'aynı şık iki kez')
      if (new Set(ad).size !== ad.length) h(yer, 'aynı şık iki kez')
      if (ad.some((x) => !x.trim())) h(yer, 'boş şık')
      if (ad.some((x) => /^(hepsi|hiçbiri|yukarıdakilerin)/i.test(x))) h(yer, '“Hepsi/Hiçbiri” şıkkı kullanma')
      if (ad.some((x) => x.length > SIK_UZ[sinif])) h(yer, `şık uzun (en çok ${SIK_UZ[sinif]} harf)`)
      if (soru.length > SORU_UZ[sinif]) h(yer, `soru uzun (${soru.length} > ${SORU_UZ[sinif]})`)
      if (!/[?:…]$/.test(soru.trim())) h(yer, 'soru “?” ile bitmeli')
      if (cozum.length < 15) h(yer, 'çözüm çok kısa')
      const metin = ek && 'metin' in ek ? ek.metin : null, hepsi = [soru, cozum, ...ad, metin?.title ?? '', metin?.text ?? '']
      if (hepsi.some((x) => /["'`]/.test(x))) h(yer, 'düz tırnak/kesme yerine “ ” ve ’ kullan')
      if (hepsi.some((x) => /—/.test(x))) h(yer, 'uzun çizgi (—) kullanma')
      if (metin && sozcukler(metin.text).length > METIN_SOZ[sinif]) h(yer, `metin uzun (en çok ${METIN_SOZ[sinif]} sözcük)`)
      if (/metn?i?n?e? göre|okuduğu(n|muz) metin/i.test(soru) && !metin) h(yer, 'metne gönderme var ama metin yok')
      if (/(görsel|resim|tablo|grafik)(de|da|deki|daki|e göre|a göre|ye göre|te|teki)?\b/i.test(soru) && !ek && !siklar.some((x) => typeof x !== 'string') && /görselde|resimde|tabloda|grafikte|tabloya göre|grafiğe göre|görsele göre/i.test(soru)) h(yer, 'görsele gönderme var ama görsel yok')
      if (ek && !metin) gor(yer, ek)
      for (const x of siklar) if (typeof x !== 'string') { if (x.img && !nesneler.has(x.img)) h(yer, `nesne resmi yok: ${x.img}`); if (x.visual) gor(yer, x.visual) }
      const im = JSON.stringify([soru, ad[0], ek ?? '']); if (gorulen.has(im)) h(yer, 'aynı soru iki kez'); gorulen.add(im)
      const kl = soru.split('\n').at(-1).replace(/\d+/g, '#').replace(/“[^”]*”|__.+?__/g, '§') + (metin?.title ?? ''); kalip.set(kl, [...(kalip.get(kl) ?? []), yer])
      if (ad.some((x) => /\p{L}{3}/u.test(x))) { olculen++; const m = Math.max(...ad.slice(1).map((x) => x.length)); if (ad[0].length > m * 1.2 && ad[0].length > m + 3) uzun++ }
      for (const x of hepsi) metinler.push([yer, x])
    })
  })
  if (olculen > 10 && uzun / olculen > 0.35) h('şıklar', `doğru şık ${olculen} sorunun ${uzun} tanesinde belirgin en uzun: uzunluktan belli oluyor, dengele`)
  for (const [k, l] of kalip) if (l.length > (birim.harfler ? 21 : 9)) h('çeşitlilik', `aynı soru kökü ${l.length} kez: “${k.slice(0, 60)}” (${l.join(', ')})`)
  return { H, metinler: metinler.map(([y, x]) => [`${yol} ${ada} ${y}`, x]), TESTLER }
}
/** 5. ve 6. testin soruları aynı yolun öteki sorularına çok benzememeli (sözcükleri ya da yalnız sayıları değişmiş soru da tekrardır) */
async function tekrarlar(yol, ada) {
  const soz = (x) => x.toLocaleLowerCase('tr').replace(/’\p{L}+/gu, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean), L = []
  for (const f of fs.readdirSync(new URL(`src/tarama/sorular/${yol}`, kok))) {
    const a = f.replace('.ts', ''), { TESTLER } = await import(new URL(`src/tarama/sorular/${yol}/${f}`, kok))
    TESTLER.forEach((t, i) => t.forEach(([, soru, sik, , ek], j) => {
      const ad = sik.map((x) => (typeof x === 'string' ? x : x.label ?? '')), m = ek && 'metin' in ek ? ek.metin : null, g = ek && !m ? JSON.stringify(ek) : ''
      L.push({ yer: `${a} ${i + 1}.${j + 1}`, yeni: a === ada && i > 3, m: m?.title ?? '', t: m?.text ?? '', soru, d: ad[0].toLocaleLowerCase('tr'), g, S: new Set([...soz(soru), ...soz(g)]), K: new Set([...soz(soru), ...ad.flatMap(soz), ...soz(g)]), kalip: soz(`${soru} ${g}`).filter((w) => !/^\d+$/.test(w)).join(' ') })
    }))
  }
  const oran = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1) }, H = []
  L.forEach((a, i) => { if (a.yeni) L.forEach((b, j) => {
    if (b.yeni && j <= i) return
    if (a.m && a.m === b.m && a.t !== b.t) H.push(`${yol} ${a.yer}: metin başlığı ${b.yer} ile aynı`)
    if (a.t && a.t === b.t && !b.yeni) H.push(`${yol} ${a.yer}: ${b.yer} metni yeniden kullanılmış, yeni metin yaz`)
    if (a.m !== b.m) return
    const s = oran(a.S, b.S)
    if ((a.soru === b.soru && a.d === b.d && a.g === b.g) || oran(a.K, b.K) >= 0.72 || (a.d === b.d && s >= 0.6 && a.S.size > 4) || (a.kalip === b.kalip && a.S.size > 9)) H.push(`${yol} ${a.yer}: ${b.yer} ile çok benzer: “${b.soru.replace(/\n/g, ' / ').slice(0, 90)}”`)
  }) })
  return H
}
/** MEB kitaplarıyla ortak, art arda 6 sözcük */
function kitapla(metinler) {
  const bizim = new Map(), o = new Set(), dizin = new URL('docs/meb-kitaplar/metin/', kok)
  for (const [y, x] of metinler) for (const d of diziler(x)) bizim.set(d, y)
  for (const f of fs.readdirSync(dizin)) for (const d of diziler(fs.readFileSync(new URL(f, dizin), 'utf8'))) if (bizim.has(d)) o.add(`${bizim.get(d)}: kitapta geçen söz dizisi “${d}”, cümleyi yeniden kur`)
  return [...o]
}
if (is === 'kagit' || is === 'karsilastir') {
  const { TESTLER } = await denetle(yolA, adaA), T = TESTLER.map((t, i) => testYap(t, testTohumu(yolA, adaA, i)))
  if (is === 'kagit') {
    fs.writeFileSync(dosya, T.map((t, i) => i < bas - 1 ? '' : t.map(({ q }, j) => `#${i + 1}.${j + 1}\n${q.passage ? `[METİN: ${q.passage.title}] ${q.passage.text}\n` : ''}${q.prompt}${q.visual ? `\n[görsel: ${JSON.stringify(q.visual)}]` : ''}\n${q.options.map((x, n) => `${'ABCD'[n]}) ${x.label}${x.img ? ` [resim: ${x.img}]` : ''}${x.visual ? ` [görsel: ${JSON.stringify(x.visual)}]` : ''}`).join('   ')}\n`).join('\n')).join('\n'))
    console.log(`yazıldı: ${T.slice(bas - 1).flat().length} soru`)
  } else {
    const c = new Map([...fs.readFileSync(dosya, 'utf8').matchAll(/(\d+\.\d+)\s+([A-D?])/g)].map((m) => [m[1], m[2]]))
    const f = T.flatMap((t, i) => i < bas - 1 ? [] : t.flatMap(({ q }, j) => { const y = `${i + 1}.${j + 1}`, d = 'ABCD'[q.answer]; return c.get(y) === d ? [] : [`${y}: anahtar ${d}) ${q.options[q.answer].label} · çözen ${c.get(y) ?? 'yok'}`] }))
    console.log(f.length ? f.join('\n') : `✓ kör çözüm ${T.flat().length}/${T.flat().length} uyuştu`.replaceAll(`${T.flat().length}`, `${T.slice(bas - 1).flat().length}`))
  }
  process.exit(0)
}
const liste = yolA === 'hepsi' ? fs.readdirSync(new URL('src/tarama/sorular', kok)).flatMap((y) => fs.readdirSync(new URL(`src/tarama/sorular/${y}`, kok)).map((f) => [y, f.replace('.ts', '')])) : [[yolA, adaA]]
const H = [], M = []
for (const [y, a] of liste) { const r = await denetle(y, a).catch((e) => ({ H: [`${y} ${a}: ${e.message}`], metinler: [] })); H.push(...r.H); M.push(...r.metinler); if (yolA !== 'hepsi') H.push(...await tekrarlar(y, a)) }
H.push(...kitapla(M))
console.log(H.length ? H.join('\n') : `✓ ${liste.length} ünite sorunsuz`); process.exit(H.length ? 1 : 0)
