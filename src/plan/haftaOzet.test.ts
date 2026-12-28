import { describe, expect, it } from 'vitest'
import { GAMES, themeFor } from '../content/games'
import { haftaOzeti, ozetYaz } from './haftaOzet'
import { konuAdi } from './plan'

const [a, b] = ['matematik', 'turkce'].map((d) => GAMES.find((g) => g.subject === d && g.grades.includes(2) && themeFor(g, 2))!)
const s = (gameId: string, date: string, accuracy: number) => ({ gameId, date: `${date}T10:00:00.000Z`, stars: 1, accuracy, seconds: 120 })
describe('haftalık özet', () => {
  it('yalnız o haftayı sayar, iyi ve zor konuları ayırır', () => {
    const o = haftaOzeti([s(a.id, '2026-12-20', 0), s(a.id, '2026-12-21', 1), s(a.id, '2026-12-21', 0.9), s(b.id, '2026-12-23', 0.3), s('tarama:mat2-t1-1', '2026-12-27', 0.5), s(b.id, '2026-12-28', 1)], '2026-12-21', 2)!
    expect([o.gun, o.dk, o.etkinlik]).toEqual([3, 8, 4])
    expect([o.iyi, o.zor]).toEqual([[konuAdi(themeFor(a, 2))], [konuAdi(themeFor(b, 2))]])
  })
  it('çalışılmayan haftada özet yok; en çok iki hafta tutulur', () => {
    expect(haftaOzeti([], '2026-12-21', 2)).toBeNull()
    let o = {}
    for (const h of ['2026-12-07', '2026-12-14', '2026-12-21']) o = ozetYaz(o, [s(a.id, h, 1)], h, 2)
    expect(Object.keys(o)).toEqual(['2026-12-21', '2026-12-14'])
    expect(ozetYaz(o, [s(a.id, '2026-12-21', 1)], '2026-12-21', 2)).toBe(o)
  })
})
