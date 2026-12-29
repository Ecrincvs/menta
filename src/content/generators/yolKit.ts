/**
 * YOL KİTİ — kitap yollarının (ada → sıralı etkinlikler + oyunlar) ortak tipleri ve soru kurucuları.
 * Seçmeli banka (ch), doğru/yanlış (tf), sepet (srt), eşleştirme (mt), hafıza (mem), balon (pop), sıralama (ord), karışım (rot/karma).
 */
import { pick, shuffle, type Rng } from '../../learning/rng'
import { match, memory, order, sort, type Gen } from './helpers'
import { tazeler, cikanlar, kacOge, kucuk, tur } from '../tekrarsiz'
import type { ChoiceQ, Option, PopQ, Question, SortQ, Visual } from '../../games/quiz/types'
import type { Level } from '../../learning/mastery'

export interface Act {
  kind: string
  title: string
  icon: string
  total: number
  gen: Gen
  ders: string
  points?: string[]
  visual?: Visual
  meb: string
  oyun?: boolean
}
export interface Alan {
  id: string
  no: number
  title: string
  color: string
  dark: string
  icon: string
  acts: Act[]
}

/* ============================ ortak yardımcılar ============================ */
export const img = (i: string): Visual => ({ kind: 'image', img: i })
/** son sorularda olmayan bir öğe seç */
export function fresh<T>(rng: Rng, list: T[], history: Question[], key: (t: T) => string): T {
  const recent = new Set(history.slice(-Math.min(8, Math.max(1, list.length - 2))).map((h) => h.prompt))
  const pool = list.filter((t) => !recent.has(key(t)))
  return pick(rng, pool.length ? pool : list)
}
export const rot = (...gens: Gen[]): Gen => (rng, g, l, h) => gens[h.length % gens.length](rng, g, l, h)

/** Seçmeli soru (bankadan). o: seçenek etiketi → simge */
export interface Q {
  q: string
  a: string
  w: string[]
  ex: string
  img?: string
  o?: Record<string, string>
}
export function mkChoice(rng: Rng, it: Q, level: Level): ChoiceQ {
  const opt = (s: string): Option => (it.o?.[s] ? { label: s, img: it.o[s] } : { label: s })
  const wrong = shuffle(rng, it.w).slice(0, level === 1 ? 2 : 3)
  const options = shuffle(rng, [opt(it.a), ...wrong.map(opt)])
  return { type: 'choice', prompt: it.q, explain: it.ex, visual: it.img ? img(it.img) : undefined, options, answer: options.findIndex((o) => o.label === it.a), layout: it.o ? 'tiles' : 'wide' }
}
export const ch = (bank: Q[]): Gen => (rng, _g, l, h) => mkChoice(rng, fresh(rng, bank, h, (x) => x.q), l)

/** Doğru mu, yanlış mı? (kitaptaki mutlu/üzgün yüz, yıldız boyama) — [ifade, doğru mu, açıklama] */
export type TF = [string, boolean, string]
export const tfPrompt = (s: string) => `“${s}” Bu doğru mu?`
export const tf = (bank: TF[], icon?: string): Gen => (rng, _g, _l, h) => {
  const [s, ok, ex] = fresh(rng, bank, h, (x) => tfPrompt(x[0]))
  const options: Option[] = [
    { label: 'Doğru', img: 'thumbsup' },
    { label: 'Yanlış', img: 'thumbsdown' },
  ]
  return { type: 'choice', prompt: tfPrompt(s), spoken: `${s}. Bu doğru mu, yanlış mı?`, explain: (ok ? 'Evet, doğru! ' : 'Bu yanlış. ') + ex, visual: icon ? img(icon) : undefined, options, answer: ok ? 0 : 1, layout: 'tiles' }
}

/** Torbası belli üreticiler: içerik denetimi (testler) torbayı okuyabilsin */
export type Torba = { tur: 'srt' | 'mt' | 'mem' | 'pop'; prompt: string; ogeler: () => string[]; /** torbaya yeni öğe (biçim: ../torbaEk.ts) */ ekle: (satirlar: string[]) => void }
export const torbalar = new WeakMap<Gen, Torba>()
const torbali = (g: Gen, t: Torba): Gen => (torbalar.set(g, t), g)
/** önce çıkmamış olanlar: liste yetmezse çıkanlarla tamamlanır */
const oncelik = <T,>(rng: Rng, l: T[], cikan: Set<string>, ad: (x: T) => string) => { const s = shuffle(rng, l); return [...s.filter((x) => !cikan.has(kucuk(ad(x)))), ...s.filter((x) => cikan.has(kucuk(ad(x))))] }

/** Sepetlere ayır (turda çıkan öğe bir daha çıkmaz; torba azalınca kalanlar tek tek sorulur) */
export const srt = (prompt: string, explain: string, bins: SortQ['bins'], ilk: SortQ['items'], count = 6): Gen => {
  const items = [...ilk]
  return torbali((rng, _g, l, h) => {
  // kutuda çok kart: 6 / 8 / 9 (uzun cümlelerde 5 / 6 / 7, ekrana sığsın)
  const uzun = items.reduce((a, i) => a + i.label.length, 0) / items.length > 20
  const istenen = Math.max(count, uzun ? 4 + l : [6, 8, 9][l - 1])
  const cikan = cikanlar(h)
  const bosta = items.filter((i) => !cikan.has(kucuk(i.label)))
  const kalan = bins.flatMap((b) => tazeler(bosta.filter((i) => i.bin === b.id), (i) => [i.label], Math.ceil(istenen / bins.length) + 1))
  const her = bins.every((b) => kalan.some((i) => i.bin === b.id))
  const n = her ? kacOge(kalan.length, istenen, Math.max(3, bins.length), h, prompt) : 0
  if (n || !kalan.length) return sort(rng, { prompt, explain, bins, items: n ? kalan : items, count: n || istenen })
  const it = pick(rng, kalan), dogru = bins.find((b) => b.id === it.bin)!
  const options = shuffle(rng, bins).map((b) => side(b.label, b.img))
  return { type: 'choice', prompt: `“${it.label}” hangi gruba girer?`, explain: `“${it.label}” → ${dogru.label}. ${explain}`, visual: it.img ? img(it.img) : undefined, options, answer: options.findIndex((o) => o.label === dogru.label), layout: bins.every((b) => b.img) ? 'tiles' : 'wide', oge: [it.label] }
}, { tur: 'srt', prompt, ogeler: () => items.map((i) => i.label), ekle: (s) => s.forEach((x) => {
    const [ref, yeni] = x.split('|')
    const bin = items.find((i) => `@${i.label}` === ref.trim())?.bin
    if (!bin || !yeni) throw new Error(`torba eki: “${ref}” ${prompt} torbasında yok`)
    items.push(...yeni.split(';').map((s) => { const [label, img] = s.split('~').map((y) => y.trim()); return { label, bin, ...(img ? { img } : {}) } }))
  }) })
}

/** Eşleştir: [sol, sağ, solSimge?, sağSimge?] */
export type P = [string, string, string?, string?]
export const side = (t: string, i?: string): Option => (i ? { label: t, img: i } : { label: t })
const kalanCift = (pairs: P[], h: Question[]) => { const c = cikanlar(h); return pairs.filter(([a, b]) => !c.has(kucuk(a)) && !c.has(kucuk(b))) }
/** tek çiftlik soru: soldakinin eşi ya da sağdakinin eşi sorulur */
function tekCift(rng: Rng, prompt: string, explain: string, pairs: P[], kalan: P[], h: Question[], l: Level): ChoiceQ {
  const [a, b, ia, ib] = pick(rng, kalan)
  const ters = rng() < 0.4 && pairs.filter((p) => p[1] === b).length === 1
  const cikan = cikanlar(h)
  const yanlis = oncelik(rng, pairs.filter((p) => p[0] !== a && p[1] !== b), cikan, (p) => p[0])
  const es = (p: P) => (ters ? side(p[0], p[2]) : side(p[1], p[3]))
  const dogru = es([a, b, ia, ib])
  const options = [dogru]
  for (const p of yanlis) if (options.length < (l === 1 ? 3 : 4) && !options.some((o) => o.label === es(p).label)) options.push(es(p))
  const karisik = shuffle(rng, options)
  const im = ters ? ib : ia
  return { type: 'choice', prompt: `${prompt.replace(/[.!]$/, '')}. “${ters ? b : a}” hangisiyle eşleşir?`, spoken: `${ters ? b : a}. Bunun eşi hangisi?`, explain: `${a} → ${b}. ${explain}`, visual: im ? img(im) : undefined, options: karisik, answer: karisik.indexOf(dogru), layout: karisik.every((o) => o.img || (o.label?.length ?? 0) <= 14) ? 'tiles' : 'wide', oge: [a, b] }
}
const ciftEkle = (pairs: P[]) => (s: string[]) => s.forEach((x) => { const [[a, ia], [b, ib] = []] = x.split('|').map((y) => y.split('~').map((z) => z.trim())); if (!a || !b) throw new Error(`torba eki eksik: ${x}`); pairs.push([a, b, ia, ib]) })
export const mt = (prompt: string, explain: string, ilk: P[], n = 4): Gen => {
  const pairs = [...ilk]
  return torbali((rng, _g, l, h) => {
  const kalan = tazeler(kalanCift(pairs, h), (p) => [p[0], p[1]], n + 1)
  const say = kacOge(pickPairs(rng, kalan, 99).length, l === 1 ? Math.min(n, 3) : n, 3, h, prompt)
  if (!say && kalan.length) return tekCift(rng, prompt, explain, pairs, kalan, h, l)
  const ps = pickPairs(rng, say ? kalan : pairs, say || (l === 1 ? Math.min(n, 3) : n))
  return match({ prompt, explain, pairs: ps.map(([a, b, ia, ib]) => ({ left: side(a, ia), right: side(b, ib) })) })
}, { tur: 'mt', prompt, ogeler: () => pairs.map((p) => `${p[0]}=${p[1]}`), ekle: ciftEkle(pairs) })
}
/** sol ve sağ tarafı benzersiz çiftler seç */
export function pickPairs(rng: Rng, pairs: P[], n: number): P[] {
  const out: P[] = []
  for (const p of shuffle(rng, pairs)) {
    if (out.some((o) => o[0] === p[0] || o[1] === p[1])) continue
    out.push(p)
    if (out.length >= n) break
  }
  return out
}
/** Hafıza kartları */
export const mem = (prompt: string, explain: string, ilk: P[], n = 4): Gen => {
  const pairs = [...ilk]
  return torbali((rng, _g, l, h) => {
  const istenen = l === 1 ? 3 : l === 3 ? n + 1 : n
  const kalan = tazeler(kalanCift(pairs, h), (p) => [p[0], p[1]], (n + 1) * (tur.kalan + 1))
  const bos = pickPairs(rng, kalan, 99).length
  // hafıza oyununda her soru bir oyundur: kart sayısı kalan turlara bölünür, en az 3 çift
  const say = bos >= 3 ? Math.max(3, Math.min(istenen, Math.floor(bos / (tur.kalan + 1)))) : 0
  if (!say && kalan.length) return tekCift(rng, prompt, explain, pairs, kalan, h, l)
  const ps = pickPairs(rng, say ? kalan : pairs, say || istenen)
  return memory({ prompt, explain, pairs: ps.map(([a, b, ia, ib]) => ({ a: side(a, ia), b: side(b, ib) })) })
}, { tur: 'mem', prompt, ogeler: () => pairs.map((p) => `${p[0]}=${p[1]}`), ekle: ciftEkle(pairs) })
}

/** Balon patlat: doğruların hepsini bul (önce hiç çıkmamış balonlar) */
export const pop = (prompt: string, explain: string, dogrular: string[], yanlislar: string[], imgs?: Record<string, string>): Gen => {
  const hits = [...dogrular], wrongs = [...yanlislar]
  return torbali((rng, _g, l, h) => {
  const cikan = new Set([...cikanlar(h), ...h.flatMap((q) => (q.type === 'pop' ? q.items.map(kucuk) : []))])
  const bos = hits.filter((x) => !cikan.has(kucuk(x))).length
  const need = l === 1 ? 3 : 4
  const say = bos >= 3 ? Math.max(3, Math.min(need + 1, Math.floor(bos / (tur.kalan + 1)))) : need + 1
  const d = oncelik(rng, tazeler(hits, (x) => [x], say * (tur.kalan + 1)), cikan, (x) => x).slice(0, say)
  const w = oncelik(rng, wrongs, cikan, (x) => x).slice(0, l === 1 ? 3 : 4)
  const items = shuffle(rng, [...d, ...w])
  const q: PopQ = { type: 'pop', prompt, explain, target: d[0], items, need: Math.min(need, d.length), hits: d }
  if (imgs) q.imgs = Object.fromEntries(items.filter((x) => imgs[x]).map((x) => [x, imgs[x]]))
  return q
}, { tur: 'pop', prompt, ogeler: () => hits, ekle: (s) => s.forEach((x) => (x[0] === '+' ? hits : wrongs).push(...x.slice(1).split(';').map((y) => y.trim()))) })
}

/** Adımları sırala */
export interface O {
  q: string
  s: string[]
  ex: string
  img?: string
}
export const ord = (bank: O[]): Gen => (rng, _g, l, h) => {
  const it = fresh(rng, bank, h, (x) => x.q)
  const steps = l === 1 && it.s.length > 4 ? it.s.slice(0, 4) : it.s
  // uzun listelerde resim ekrana sığmayı zorlaştırır
  return order({ prompt: it.q, explain: it.ex, pieces: steps, joiner: ' ', style: 'chain', img: steps.length <= 4 ? it.img : undefined })
}

/** Alan sonu oyunu: verilen üreticileri karıştırır */
export const karma = (...gens: Gen[]): Gen => (rng, g, l, h) => gens[(h.length + Math.floor(rng() * 2)) % gens.length](rng, g, l, h)

/**
 * Model Kur (fen): çizimdeki yuvalara doğru etiketleri yerleştir.
 * sahne: src/games/quiz/modeller.tsx anahtarı; yuvalar: [yuvaKimliği, doğruEtiket][]; celdirici: fazladan etiketler.
 * Seviye 1'de en çok 3 yuva sorulur (kalanlar hazır gelmez, sadece sorulmaz).
 */
export const model = (prompt: string, explain: string, sahne: string, yuvalar: [string, string][], celdirici: string[]): Gen => (rng, _g, l) => {
  const ys = l === 1 && yuvalar.length > 3 ? shuffle(rng, yuvalar).slice(0, 3) : yuvalar
  const ekstra = shuffle(rng, celdirici).slice(0, l === 1 ? 1 : 2)
  return { type: 'model', prompt, explain, sahne, yuvalar: ys.map(([id, dogru]) => ({ id, dogru })), etiketler: [...ys.map(([, d]) => d), ...ekstra] }
}

/**
 * Dinleme metni (kitaptaki karekodlu dinleme/izleme metinleri yerine): metin ekranda yazmaz,
 * sesli okunur; çocuk dinlediğine göre cevaplar. Metin kısa (en çok ~6 cümle) olmalı.
 */
export interface Dinleme {
  t: string
  text: string
  img?: string
  qs: Q[]
}
export const dinle = (...ms: Dinleme[]): Gen => (rng, _g, l, h) => {
  const all = ms.flatMap((m) => m.qs.map((q) => ({ m, q })))
  const it = fresh(rng, all, h, (x) => x.q.q)
  return { ...mkChoice(rng, it.q, l), passage: { title: it.m.t, text: it.m.text, img: it.m.img, dinle: true } }
}
