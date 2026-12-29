/**
 * 15 SORULUK TUR (2, 3 ve 4. sınıf) — bir etkinlikte kaç soru sorulacağını belirler;
 * o etkinliğe yazılmış ek sorular (ek15/*) üreticiye katılır. Turda tekrarı ../tekrarsiz.ts önler. 1. sınıfın turu DEĞİŞMEZ.
 */
import { makeRng } from '../../learning/rng'
import type { Question } from '../../games/quiz/types'
import type { Gen } from '../generators/helpers'
import type { Grade } from '../types'
import { TUR_UZUNLUK } from './turUzunluk'

export const TUR_SORU = 15
/** 15 soruluk tura geçen sınıflar */
export const UZUN_TUR: Grade[] = [2, 3, 4]
/** tek turu başlı başına bir oyun olan türler: bunlarda soru sayısı artırılmaz */
const OYUN_TUR: Question['type'][] = ['memory', 'pop', 'search', 'model', 'trace']

export { anahtar } from '../tekrarsiz'

const oyunMu = new Map<string, boolean>()
/** turdaki soru sayısı: etkinliğin kendi tekrarsız soruları yetmiyorsa tur kısalır, başka konudan soru gelmez */
export const turSayisi = (id: string, gen: Gen | undefined, sinif: Grade, normal: number): number => {
  const n = tamTur(id, gen, sinif, normal)
  return Math.min(n, TUR_UZUNLUK[id] ?? n)
}
function tamTur(id: string, gen: Gen | undefined, sinif: Grade, normal: number): number {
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
