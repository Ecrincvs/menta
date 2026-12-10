/**
 * SES ENVANTERİ — 1. sınıf etkinliklerinde okunacak bütün yönergeleri sayar (hiç kredi harcamaz).
 *   npx vite-node scripts/ses/envanter.ts            özet
 *   npx vite-node scripts/ses/envanter.ts --yaz      eksik cümleleri scripts/ses/eksik.json'a yazar
 * Her etkinlik çok sayıda tohumla üretilir; seslendirilecek metin uygulamadaki gibi cümlelere bölünür.
 */
import fs from 'node:fs'
import { GAMES, introFor } from '../../src/content/games'
import { GENERATORS } from '../../src/content/generators'
import { makeRng } from '../../src/learning/rng'
import { guvenliMetin, sesAnahtari } from '../../src/audio/speech'
import type { Question } from '../../src/games/quiz/types'
import { LETTER_ORDER } from '../../src/content/letters'
import { LETTER_SOUNDS } from '../../src/audio/speech'

const j = JSON.parse(fs.readFileSync('public/assets/ses/liste.json', 'utf8'))
const kayitli = new Set(Object.keys(j.dosyalar))
const TUR = Number(process.argv.find((x) => x.startsWith('--tur='))?.slice(6) ?? 40)
const cumle = new Map<string, { ders: string; oyun: Set<string>; sira: number }>()
let oyunSirasi = 0
const ekle = (metin: string | undefined, ders: string, oyun: string) => {
  if (!metin?.trim()) return
  for (const c of guvenliMetin(metin)) {
    const k = cumle.get(c) ?? { ders, oyun: new Set(), sira: oyunSirasi }
    k.oyun.add(oyun)
    cumle.set(c, k)
  }
}
const DERS = process.argv.find((x) => x.startsWith('--ders='))?.slice(7)
const g1 = GAMES.filter((g) => g.grades.includes(1) && g.available !== false && (!DERS || g.subject === DERS))
for (const g of g1) {
  oyunSirasi++
  const t0 = Date.now()
  ekle(((g as { lesson?: { text: string } }).lesson?.text ?? introFor(g, 1)).replace(/^“[^”]*” · /, ''), g.subject, g.id)
  const gen = GENERATORS[g.id]
  if (!gen) continue
  for (let t = 0; t < TUR; t++) {
    const rng = makeRng(1000 + t * 7919)
    const gecmis: Question[] = []
    for (let i = 0; i < 10; i++) {
      let q: Question
      try { q = gen(rng, 1, (1 + (t % 3)) as 1 | 2 | 3, gecmis) } catch { break }
      gecmis.push(q)
      ekle(q.spoken ?? q.prompt, g.subject, g.id)
      const p = (q as { passage?: { title: string; text: string } }).passage
      if (p) ekle(`${p.title}. ${p.text}`, g.subject, g.id)
    }
  }
  if (Date.now() - t0 > 1500) console.log('yavaş:', g.id, Date.now() - t0, 'ms')
}
if (process.argv.includes('--sure')) console.log('bitti')
// soru dışında konuşulan sabit cümleler (1. sınıf Türkçe ekranları)
if (!DERS || DERS === 'turkce') {
  oyunSirasi = 0
  const sabit = [
    'Görevi tamamladın! Muhteşem! Üç yıldızın hepsini topladın!', 'Görevi tamamladın! Çok iyi gidiyorsun! Bir dahakine üç yıldız senin!', 'Görevi tamamladın! Tekrar oynarsan daha da güçleneceksin!', 'Seviye atladın!',
    'Bu o değil. Tekrar dene!', 'Kelime parlayan harften başlıyor.', 'Birlikte bir örneğe bakalım.', 'Önce sıradaki etkinliği bitirelim!',
    'Bu etkinlik tüm harfleri öğrenince açılacak!', 'Bu etkinlik yeni harfler öğrenince açılacak!',
    ...LETTER_ORDER.flatMap((l) => { const s = LETTER_SOUNDS[l] ?? l; return [`${s} harfi. Küçük ${s}, büyük ${s}.`, `Önce ${l} durağını bitirelim!`, `${l} harfine kadar öğrendim!`, l] }),
  ]
  for (const m of sabit) ekle(m, 'turkce', 'arayuz'), ekle(m, 'turkce', 'arayuz2'), ekle(m, 'turkce', 'arayuz3')
}
const hepsi = [...cumle.entries()]
const eksik = hepsi.filter(([c]) => !kayitli.has(sesAnahtari(c)))
const say = (l: typeof hepsi) => l.reduce((a, [c]) => a + c.length, 0)
console.log(`1. sınıf etkinliği: ${g1.length} | farklı cümle: ${hepsi.length} (${say(hepsi)} karakter) | kayıtlı: ${hepsi.length - eksik.length} | EKSİK: ${eksik.length} cümle, ${say(eksik)} karakter`)
const ders: Record<string, [number, number]> = {}
for (const [c, v] of eksik) { const d = (ders[v.ders] ??= [0, 0]); d[0]++; d[1] += c.length }
console.log('derse göre eksik:', Object.entries(ders).map(([d, [n, k]]) => `${d}: ${n} cümle / ${k} kr`).join(' | '))
// en çok karakter harcatan kalıplar: sayı/harf/tırnak içi değişen kısım silinince aynı kalan cümleler
const kalip = new Map<string, [number, number, string]>()
for (const [c] of eksik) {
  const k = c.replace(/[“"][^”"]*[”"]/g, '“…”').replace(/\d+/g, '#')
  const v = kalip.get(k) ?? [0, 0, c]
  v[0]++; v[1] += c.length
  kalip.set(k, v)
}
console.log('en pahalı kalıplar:')
for (const [k, [n, kr]] of [...kalip.entries()].sort((a, b) => b[1][1] - a[1][1]).slice(0, Number(process.argv.find((x) => x.startsWith('--ilk='))?.slice(6) ?? 25))) console.log(`  ${String(kr).padStart(5)} kr  ${String(n).padStart(4)}×  ${k.slice(0, 90)}`)
if (process.argv.includes('--yaz')) fs.writeFileSync('scripts/ses/eksik.json', JSON.stringify(
  // ÖNCELİK: çok etkinlikte geçen sabit yönergeler önce, sonra etkinlik sırası (ilk harfler önce)
  eksik.map(([c, v]) => ({ m: c, ders: v.ders, oyun: v.oyun.size, sira: v.sira })).sort((a, b) => (b.oyun >= 3 ? b.oyun : 0) - (a.oyun >= 3 ? a.oyun : 0) || a.sira - b.sira), null, 1))
