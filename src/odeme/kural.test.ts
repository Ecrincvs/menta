import { describe, expect, it } from 'vitest'
import { GAMES } from '../content/games'
import { harfOyunlari } from '../content/okumaYazmaGames'
import { STAGES } from '../content/okumaYazma'
import { adaOyunlari, YOLLAR } from '../content/yollar'
import { harfinUcretsiziBitti, planYeter, ucretliMi } from './kural'

describe('ücretsiz paket kuralı', () => {
  it('her adada tam olarak ilk 4 etkinlik ücretsiz', () => {
    for (const y of YOLLAR)
      for (const t of y.adalar) {
        const { acts, games } = adaOyunlari(y.id, t.id)
        expect([...acts, ...games].map((g) => ucretliMi(g.id, y.sinif)), `${y.id}/${t.id}`).toEqual([...acts, ...games].map((_, i) => i >= 4))
      }
    for (const s of STAGES) expect(harfOyunlari(s.letter).map((g) => ucretliMi(g.id, 1)), s.letter).toEqual(harfOyunlari(s.letter).map((_, i) => i >= 4))
  })
  it('her sınıfta hem açık hem kilitli etkinlik var', () => {
    for (const s of [1, 2, 3, 4] as const) {
      const l = GAMES.filter((g) => g.grades.includes(s)).map((g) => ucretliMi(g.id, s))
      expect(l.includes(true) && l.includes(false), `${s}. sınıf`).toBe(true)
    }
  })
  it('harf yolu: ilk 4 etkinlik bitince sonraki harf açılabilir', () => {
    const ids = harfOyunlari('b').map((g) => g.id)
    const bitti = (n: number) => Object.fromEntries(ids.slice(0, n).map((x) => [x, 1]))
    expect(harfinUcretsiziBitti('b', bitti(3))).toBe(false)
    expect(harfinUcretsiziBitti('b', bitti(4))).toBe(true)
  })
  it('paket sırası', () => {
    expect([planYeter('ucretsiz', 'plus'), planYeter('plus', 'plus'), planYeter('plus', 'pro'), planYeter('pro', 'plus')]).toEqual([false, true, false, true])
  })
})
