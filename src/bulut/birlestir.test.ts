import { describe, expect, it } from 'vitest'
import { ayni, birlestir, izle } from './birlestir'

const ilk = { stars: 10, nickname: 'Ada', limits: { dailyMin: 0, bedtime: '' }, usage: { a: 5 }, badges: { x: '2026-01-01' }, sessions: [] as unknown[] }
const temel = izle(ilk)
describe('iki cihazın kaydını birleştirme', () => {
  it('velinin sınırı ve çocuğun ilerlemesi birlikte kalır', () => {
    const veli = { ...ilk, limits: { dailyMin: 30, bedtime: '' } }
    const cocuk = { ...ilk, stars: 14, usage: { a: 60 } }
    const beklenen = { ...ilk, stars: 14, limits: { dailyMin: 30, bedtime: '' }, usage: { a: 60 } }
    expect(birlestir(temel, veli, cocuk)).toEqual(beklenen)
    expect(birlestir(temel, cocuk, veli)).toEqual(beklenen)
  })
  it('iki cihazda da kazanılan yıldız, rozet ve oturum kaybolmaz', () => {
    const s = (g: string, d: string) => ({ gameId: g, date: d })
    const a = { ...ilk, stars: 13, badges: { x: '2026-01-01', y: '2026-02-02' }, sessions: [s('p', '2026-02-01')] }
    const b = { ...ilk, stars: 15, badges: { x: '2026-01-01', z: '2026-02-03' }, sessions: [s('q', '2026-02-02')] }
    const r = birlestir(temel, a, b)
    expect(r.stars).toBe(18)
    expect(r.badges).toEqual({ x: '2026-01-01', y: '2026-02-02', z: '2026-02-03' })
    expect(r.sessions).toEqual([s('p', '2026-02-01'), s('q', '2026-02-02')])
  })
  it('birleştirilemeyen alan iki yerde değiştiyse ya da ortak hâl bilinmiyorsa buluttaki geçerlidir', () => {
    expect(birlestir(temel, { ...ilk, nickname: 'Efe' }, { ...ilk, nickname: 'Can' }).nickname).toBe('Can')
    expect(birlestir({}, { stars: 11 }, { stars: 12 }).stars).toBe(12)
  })
  it('nesne anahtarlarının sırası değişiklik sayılmaz (kısa ve uzun değerde)', () => {
    expect(ayni({ a: 1, b: [{ c: 1, d: 2 }] }, { b: [{ d: 2, c: 1 }], a: 1 })).toBe(true)
    expect(ayni({ a: 1 }, { a: 1, b: 2 })).toBe(false)
    const uzun = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`k${i}`, { a: i, b: 1 }]))
    const ters = Object.fromEntries(Object.entries(uzun).reverse().map(([k, v]) => [k, { b: v.b, a: v.a }]))
    expect(izle({ uzun })).toEqual(izle({ uzun: ters }))
    expect(izle({ uzun }).uzun.length).toBeLessThan(40)
  })
})
