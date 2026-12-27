import { describe, expect, it } from 'vitest'
import { ayni, birlestir } from './birlestir'

const temel = { stars: 10, limits: { dailyMin: 0, bedtime: '' }, usage: { a: 5 } }
describe('iki cihazın kaydını birleştirme', () => {
  it('velinin sınırı ve çocuğun ilerlemesi birlikte kalır', () => {
    const veli = { ...temel, limits: { dailyMin: 30, bedtime: '' } }
    const cocuk = { ...temel, stars: 14, usage: { a: 60 } }
    const beklenen = { stars: 14, limits: { dailyMin: 30, bedtime: '' }, usage: { a: 60 } }
    expect(birlestir(temel, veli, cocuk)).toEqual(beklenen)
    expect(birlestir(temel, cocuk, veli)).toEqual(beklenen)
  })
  it('aynı alan iki yerde değiştiyse ya da ortak hâl bilinmiyorsa buluttaki geçerlidir', () => {
    expect(birlestir(temel, { ...temel, stars: 11 }, { ...temel, stars: 12 }).stars).toBe(12)
    expect(birlestir({}, { stars: 11 }, { stars: 12 }).stars).toBe(12)
  })
  it('nesne anahtarlarının sırası değişiklik sayılmaz', () => {
    expect(ayni({ a: 1, b: [{ c: 1, d: 2 }] }, { b: [{ d: 2, c: 1 }], a: 1 })).toBe(true)
    expect(ayni({ a: 1 }, { a: 1, b: 2 })).toBe(false)
    expect(ayni([1], { 0: 1 })).toBe(false)
  })
})
