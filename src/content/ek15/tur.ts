/**
 * 15 SORULUK TUR (2. sınıf) — bir etkinlikte kaç soru sorulacağını belirler;
 * o etkinliğe yazılmış ek sorular (ek15/*) üreticiye katılır. Turda tekrarı ../tekrarsiz.ts önler. Diğer sınıfların turu ve soruları DEĞİŞMEZ.
 */
import { makeRng } from '../../learning/rng'
import type { Question } from '../../games/quiz/types'
import type { Gen } from '../generators/helpers'
import type { Grade } from '../types'

export const TUR_SORU = 15
/** 15 soruluk tura geçen sınıflar */
export const UZUN_TUR: Grade[] = [2]
/** tek turu başlı başına bir oyun olan türler: bunlarda soru sayısı artırılmaz */
const OYUN_TUR: Question['type'][] = ['memory', 'pop', 'search', 'model', 'trace']

export { anahtar } from '../tekrarsiz'

const oyunMu = new Map<string, boolean>()
export function turSayisi(id: string, gen: Gen | undefined, sinif: Grade, normal: number): number {
  if (!UZUN_TUR.includes(sinif)) return normal
  if (!gen) return TUR_SORU
  let o = oyunMu.get(id)
  if (o === undefined) {
    const ham = (gen as Gen & { ham?: Gen }).ham ?? gen
    const h: Question[] = []
    const rng = makeRng(5)
    for (let i = 0; i < 8; i++) h.push(ham(rng, sinif, 1, h))
    // torbası biten oyunun tek öğelik soruları (oge) türü değiştirmez
    o = h.every((q) => q.oge || OYUN_TUR.includes(q.type))
    oyunMu.set(id, o)
  }
  return o ? normal : TUR_SORU
}
