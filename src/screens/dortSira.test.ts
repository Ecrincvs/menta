import { describe, expect, it } from 'vitest'
import { bosTahta, botHamle, dortlu, dusecekYer, dusur, bosSutunlar, SUTUN, type Hucre } from './dortSira'

const oyna = (hamleler: [number, 1 | 2][]) => hamleler.reduce<Hucre[]>((t, [c, k]) => dusur(t, c, k)!, bosTahta())

describe('Dört Sıra — kurallar', () => {
  it('taş sütunun en altına düşer, üst üste birikir; dolu sütuna konmaz', () => {
    let t = bosTahta()
    expect(dusecekYer(t, 3)).toBe(5 * SUTUN + 3)
    for (let i = 0; i < 6; i++) t = dusur(t, 3, i % 2 ? 2 : 1)!
    expect(t[3]).toBe(2)
    expect(dusur(t, 3, 1)).toBeNull()
    expect(bosSutunlar(t)).toEqual([0, 1, 2, 4, 5, 6])
  })
  it('yatay, dikey ve çapraz dörtlüyü bulur', () => {
    expect(dortlu(bosTahta())).toBeNull()
    expect(dortlu(oyna([[0, 1], [1, 1], [2, 1], [3, 1]]))).toHaveLength(4)
    expect(dortlu(oyna([[5, 2], [5, 2], [5, 2], [5, 2]]))).toHaveLength(4)
    expect(dortlu(oyna([[0, 1], [1, 2], [1, 1], [2, 2], [2, 2], [2, 1], [3, 2], [3, 2], [3, 2], [3, 1]]))).toHaveLength(4)
    expect(dortlu(oyna([[0, 1], [1, 1], [2, 1], [3, 2]]))).toBeNull()
    // satır sonundan sonraki satıra taşan dizilim sayılmaz
    expect(dortlu(oyna([[4, 1], [5, 1], [6, 1], [0, 2], [0, 1]]))).toBeNull()
  })
})

describe('Dört Sıra — rakip', () => {
  it('kazanabiliyorsa kazanır', () => {
    expect(botHamle(oyna([[0, 2], [1, 2], [2, 2], [6, 1], [6, 1], [6, 1]]), () => 0.99)).toBe(3)
  })
  it('oyuncunun dörtlüsünü engeller', () => {
    expect(botHamle(oyna([[1, 1], [2, 1], [3, 1], [1, 2], [2, 2]]), () => 0.5)).toBeOneOf([0, 4])
  })
  it('her zaman geçerli (dolu olmayan) bir sütun seçer', () => {
    let t = bosTahta()
    let kim: 1 | 2 = 1
    let tohum = 7
    const rnd = () => ((tohum = (tohum * 1103515245 + 12345) % 2147483648) / 2147483648)
    while (bosSutunlar(t).length && !dortlu(t)) {
      const c = kim === 2 ? botHamle(t, rnd) : bosSutunlar(t)[Math.floor(rnd() * bosSutunlar(t).length)]
      expect(bosSutunlar(t)).toContain(c)
      t = dusur(t, c, kim)!
      kim = kim === 1 ? 2 : 1
    }
  })
})
