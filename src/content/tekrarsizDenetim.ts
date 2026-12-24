/** Yalnız testler için: bir sınıfın bütün etkinliklerini baştan sona oynar, turda tekrar eden soruları listeler */
import { makeRng } from '../learning/rng'
import type { Question } from '../games/quiz/types'
import { GAMES } from './games'
import { GENERATORS } from './generators'
import { turSayisi } from './ek15/tur'
import { tekrarOrani } from './tekrarsiz'

export function turdaTekrarlar(sinif: 1 | 2 | 3 | 4, tohumlar = [3, 7]): string[] {
  const kotu: string[] = []
  for (const g of GAMES) {
    const gen = GENERATORS[g.id]
    if (!gen || !g.available || !g.grades.includes(sinif)) continue
    const n = turSayisi(g.id, gen, sinif, g.total ?? 6)
    for (const s of tohumlar) {
      const rng = makeRng(s)
      const h: Question[] = []
      for (let i = 0; i < n; i++) {
        const q = gen(rng, sinif, (((s + i) % 3) + 1) as 1 | 2 | 3, h)
        // harf yazma aynı harfi bilerek yineler
        if (q.type !== 'trace' && tekrarOrani(q, h) >= 1) kotu.push(`${g.id} ${i + 1}. soru: ${q.prompt}`)
        h.push(q)
      }
    }
  }
  return kotu
}
