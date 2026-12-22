/**
 * 15 SORULUK TUR (2. sınıf) — bir etkinlikte kaç soru sorulacağını belirler, turda aynı sorunun iki kez çıkmasını önler
 * ve o etkinliğe yazılmış ek soruları (ek15/*) üreticiye katar. Diğer sınıfların turu ve soruları DEĞİŞMEZ.
 */
import { imza } from '../../kutu/kural'
import { makeRng } from '../../learning/rng'
import type { Question } from '../../games/quiz/types'
import type { Gen } from '../generators/helpers'
import type { Grade } from '../types'

export const TUR_SORU = 15
/** 15 soruluk tura geçen sınıflar */
export const UZUN_TUR: Grade[] = [2]
/** tek turu başlı başına bir oyun olan türler: bunlarda soru sayısı artırılmaz */
const OYUN_TUR: Question['type'][] = ['memory', 'pop', 'search', 'model', 'trace']

/** sıralamada seviye 1 yalnızca ilk 4 adımı sorar: seviye değişse de aynı soru sayılsın */
export const anahtar = (q: Question) => (q.type === 'order' ? `order¦${q.prompt}¦${q.pieces.slice(0, 4).join('|')}` : imza(q))

const oyunMu = new Map<string, boolean>()
export function turSayisi(id: string, gen: Gen | undefined, sinif: Grade, normal: number): number {
  if (!UZUN_TUR.includes(sinif)) return normal
  if (!gen) return TUR_SORU
  let o = oyunMu.get(id)
  if (o === undefined) {
    const h: Question[] = []
    const rng = makeRng(5)
    for (let i = 0; i < 8; i++) h.push(gen(rng, sinif, 1, h))
    o = h.every((q) => OYUN_TUR.includes(q.type))
    oyunMu.set(id, o)
  }
  return o ? normal : TUR_SORU
}

/** Turda sorulmuş bir soruyu yeniden sormaz; ek sorular varsa araya karıştırır */
export function uzunTur(gen: Gen, ekler: Gen[] = []): Gen {
  return (rng, sinif, seviye, gecmis) => {
    if (!UZUN_TUR.includes(sinif)) return gen(rng, sinif, seviye, gecmis)
    const cikan = new Set(gecmis.map(anahtar))
    const yeni = (g: Gen, deneme: number): Question | null => {
      for (let i = 0; i < deneme; i++) {
        // sırayla dönen üreticiler geçmişin uzunluğuna bakar: tek denemede bir öğe eksik geçmiş verilir ki öbür türe de sıra gelsin
        const q = g(rng, sinif, seviye, i % 2 ? gecmis.slice(1) : gecmis)
        if (!cikan.has(anahtar(q))) return q
      }
      return null
    }
    const ekten = (): Question | null => {
      const bas = Math.floor(rng() * ekler.length)
      for (let i = 0; i < ekler.length; i++) {
        const q = yeni(ekler[(bas + i) % ekler.length], 6)
        if (q) return q
      }
      return null
    }
    const once = ekler.length > 0 && rng() < 0.6
    return (once ? ekten() : null) ?? yeni(gen, 40) ?? ekten() ?? gen(rng, sinif, seviye, gecmis)
  }
}
