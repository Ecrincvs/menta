import { describe, expect, it } from 'vitest'
import { makeRng } from '../../learning/rng'
import { kapiliLabirent } from './LabirentView'

describe('Labirent', () => {
  it.each([[8, 5], [6, 7]])('%i×%i: her kapıya öteki kapılardan geçmeden ulaşılır', (S, R) => {
    for (let t = 1; t <= 3000; t++) {
      const L = kapiliLabirent(makeRng(t), S, R, 3)
      expect(new Set(L.kapilar).size).toBe(3)
      const g = new Set([L.bas]), q = [L.bas]
      for (const k of q) [-S, 1, S, -1].forEach((d, i) => { if (L.gecit[k][i] && !g.has(k + d)) { g.add(k + d); if (!L.kapilar.includes(k + d)) q.push(k + d) } })
      expect(L.kapilar.every((k) => g.has(k))).toBe(true)
    }
  })
})
