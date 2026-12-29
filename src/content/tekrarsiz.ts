/**
 * TURDA TEKRAR YOK (bütün sınıflar) — bir turda çıkan nesne, sözcük ya da çift o turda bir daha sorulmaz.
 *  1. Sepet / eşleştirme / hafıza / balon torbaları (yolKit) yalnız çıkmamış öğelerden seçer; torba azalınca kalan öğeler
 *     tek tek sorulur ("“Topaç” hangi gruba girer?").
 *  2. `tekrarsiz` her üreticiyi sarar: tekrar eden soruyu geri çevirir, etkinliğin ek sorularına, o da biterse
 *     (yalnız karışık ada oyunlarında) aynı adanın öbür etkinliklerine bakar. Öbür etkinliklerin turu kendi sorusu kadardır.
 */
import type { Question } from '../games/quiz/types'
import type { Gen } from './generators/helpers'
import { imza } from '../kutu/kural'

export const kucuk = (s: string) => s.toLocaleLowerCase('tr-TR').trim()
type Sec = { label?: string; img?: string; visual?: unknown }
const ad = (o: Sec) => kucuk(o.label ?? o.img ?? JSON.stringify(o.visual ?? ''))

/** sıralamada seviye 1 yalnızca ilk 4 adımı sorar: seviye değişse de aynı soru sayılsın */
export const anahtar = (q: Question): string => {
  if (q.type === 'order') return `order¦${q.prompt}¦${q.pieces.slice(0, 4).join('|')}`
  // oyun türlerinin imzası yoktur: kartları, balonları, kelimeleri kimlik olur
  return ['memory', 'pop', 'search', 'model'].includes(q.type) ? `${q.type}¦${q.prompt}¦${[...ogeler(q)].sort().join('|')}` : imza(q)
}

/** sorunun sorduğu öğeler (turda bir daha çıkmaması gerekenler) */
export function ogeler(q: Question): string[] {
  if (q.oge) return q.oge.map(kucuk)
  switch (q.type) {
    case 'sort': return q.items.map(ad)
    case 'match': return q.pairs.flatMap((p) => [ad(p.left), ad(p.right)])
    case 'memory': return q.pairs.flatMap((p) => [ad(p.a), ad(p.b)])
    case 'pop': return (q.hits ?? q.items.filter((x) => x.includes(q.target))).map(kucuk)
    case 'search': return q.words.map(kucuk)
    case 'model': return q.yuvalar.map((y) => `${q.sahne}:${y.id}`)
    case 'order': return [kucuk(q.pieces.slice(0, 4).join('|'))]
    default: return [anahtar(q)]
  }
}
export const cikanlar = (h: Question[]) => new Set(h.flatMap(ogeler))
/** geçmişteki soruların kimliği bir kez hesaplanır (her denemede yeniden değil) */
const sakli = new WeakMap<Question, string>()
const sakliAnahtar = (q: Question) => { let k = sakli.get(q); if (k === undefined) sakli.set(q, (k = anahtar(q))); return k }
/** 0 = bütünüyle yeni, 1 = bütün öğeleri çıkmış, 2 = birebir aynı soru */
export function tekrarOrani(q: Question, h: Question[], cikan = cikanlar(h)): number {
  const k = anahtar(q)
  if (h.some((x) => sakliAnahtar(x) === k)) return 2
  const o = ogeler(q)
  return o.length ? o.filter((x) => cikan.has(x)).length / o.length : 0
}

/** o an üretilen sorudan sonra turda kaç soru kaldı (torbalar öğelerini buna göre paylaştırır) */
export const tur = {
  kalan: 4,
  /** kalan sorulardan en çok bu kadarını etkinliğin ek soruları karşılar: torba o kadar öğe saklamaz, kutuda daha çok kart çıkar */
  ek: 0,
  /** önceki turlarda çıkan öğeler → sırası (büyük = daha yeni); QuizGame doldurur (../games/sonOge.ts) */
  eski: new Map<string, number>(),
}
/** önce uzun süredir (ya da hiç) çıkmamış öğeler: en az `enAz` öğe döner */
export function tazeler<T>(ogeler: T[], adi: (x: T) => string[], enAz: number): T[] {
  if (!tur.eski.size) return ogeler
  const yas = new Map(ogeler.map((x) => [x, Math.max(...adi(x).map((a) => tur.eski.get(kucuk(a)) ?? -1))]))
  const yeni = ogeler.filter((x) => yas.get(x) === -1).length
  return [...ogeler].sort((a, b) => yas.get(a)! - yas.get(b)!).slice(0, Math.max(enAz, yeni))
}
const cokOgeli = (q?: Question) => !!q && ['sort', 'match', 'memory', 'pop'].includes(q.type)
/**
 * Torbadan bu soruda kaç öğe çıksın? 0 = tek öğelik soru.
 * İlk soru hep çok öğelidir (etkinliğin kendi oyunu); sonrakiler ancak kalan sorulara öğe yetiyorsa, arka arkaya gelmeden.
 */
export function kacOge(kalanOge: number, istenen: number, enAz: number, h: Question[], prompt: string): number {
  if (kalanOge < enAz) return 0
  const gerek = Math.max(0, tur.kalan - tur.ek)
  const ilk = !h.some((q) => q.prompt === prompt)
  // torba genişse ilk soru dolu gelir: kalan öğe tur sonuna yetmese de birkaç soru kısalır, kutuda az kart olmasından iyidir
  const n = Math.max(enAz, Math.min(istenen, ilk && kalanOge >= 16 ? kalanOge : kalanOge - gerek))
  if (ilk) return n
  return !cokOgeli(h[h.length - 1]) && kalanOge - n >= gerek ? n : 0
}

/** turda en çok yinelenen soru kalıbının sayısı: sayılar ve tırnak içi sözcükler farklı sayılmaz */
function enCokKalip(h: Question[]): number {
  const n = new Map<string, number>()
  for (const q of h) {
    if (q.type === 'choice' && q.passage) continue
    const k = `${q.type}¦${q.prompt.replace(/“[^”]*”/g, '“”').replace(/[\d.,]+/g, '#')}`
    n.set(k, (n.get(k) ?? 0) + 1)
  }
  return Math.max(0, ...n.values())
}
/** başka etkinliğe yedek olabilecek soru: kısa ve kendi başına anlaşılır */
const yedeklik = (q: Question) => ['choice', 'input', 'order', 'sort', 'match'].includes(q.type)

export function tekrarsiz(gen: Gen, o: { toplam: (sinif: number) => number; ekler?: (sinif: number) => Gen[]; komsular?: () => Gen[]; oyun?: boolean }): Gen {
  const sarili: Gen & { ham?: Gen } = (rng, sinif, seviye, gecmis) => {
    tur.kalan = Math.max(0, o.toplam(sinif) - gecmis.length - 1)
    const ekler = o.ekler?.(sinif) ?? []
    tur.ek = Math.max(0, ekler.length - gecmis.length)
    const cikan = cikanlar(gecmis)
    let enIyi: Question | null = null
    let enAz = 9
    const bak = (g: Gen, deneme: number, uygun: (q: Question) => boolean = () => true) => {
      for (let i = 0; i < deneme; i++) {
        // sırayla dönen üreticiler geçmişin uzunluğuna bakar: tek denemede bir soru eksik geçmiş verilir ki öbür türe de sıra gelsin
        const q = g(rng, sinif, seviye, i % 2 ? gecmis.slice(1) : gecmis)
        if (!uygun(q)) continue
        let t = q.type === 'trace' ? 0 : tekrarOrani(q, gecmis, cikan)
        // önceki turda çıkmış soru: yenisi varsa o seçilir, yoksa sorulur
        if (t === 0 && tur.eski.size && q.type !== 'trace') { const l = ogeler(q); t = (0.01 * l.filter((x) => tur.eski.has(x)).length) / l.length }
        if (t < enAz) { enAz = t; enIyi = q }
        if (t === 0) return true
      }
      return false
    }
    const sirayla = (gs: Gen[], deneme: number, uygun?: (q: Question) => boolean) => {
      const bas = Math.floor(rng() * gs.length)
      return gs.some((_, i) => bak(gs[(bas + i) % gs.length], deneme, uygun))
    }
    // aynı kalıptan (“… hangi gruba girer?”) çok sorulduysa sıra kesin olarak ek sorulardadır
    if (ekler.length && rng() < (enCokKalip(gecmis) > 4 ? 1 : 0.6) && sirayla(ekler, 2)) return enIyi!
    if (bak(gen, gecmis.length ? 30 : 1) || !gecmis.length || sirayla(ekler, 2)) return enIyi!
    if (enAz <= 0.01) return enIyi!
    const k = o.komsular?.() ?? []
    // ada oyunu kendi türünde kalır: yalnız soru-cevap biçimindeki oyunlar komşudan soru alır
    if (k.length && (!o.oyun || (enIyi as Question | null)?.type === 'choice')) sirayla(k, 6, o.oyun ? (q) => q.type === 'choice' : yedeklik)
    // kart ve sepet karışık oyunda kartlar bittiyse komşunun sepet / eşleştirme / kart sorusu gelir
    else if (k.length && ['sort', 'match', 'memory', 'pop'].includes((enIyi as Question | null)?.type ?? '') && new Set(gecmis.map((q) => q.type)).size > 1) sirayla(k, 6, (q) => ['sort', 'match', 'memory'].includes(q.type))
    return enIyi!
  }
  sarili.ham = gen // tur uzunluğu etkinliğin kendi sorularına bakar (ek15/tur.ts)
  return sarili
}
