import { beforeEach, describe, expect, it } from 'vitest'
import { sinifaGoreIsabet, sonucYaz, tepkiMetni } from './karne'
import { useGame } from './store'

describe('arkadaş karnesi', () => {
  beforeEach(() => useGame.setState({ karne: {}, galipSeri: 0, enIyiSeri: 0, rovans: [], arkadaslar: ['Robo', 'Gezgin'], tepki: null }))
  it('galibiyet seriyi artırır, yenilgi sıfırlar ve rövanş ister', () => {
    sonucYaz([['Robo', 'g']], 'g')
    sonucYaz([['Gezgin', 'g']], 'g')
    expect(useGame.getState().galipSeri).toBe(2)
    sonucYaz([['Robo', 'm']], 'm')
    const s = useGame.getState()
    expect(s.galipSeri).toBe(0)
    expect(s.enIyiSeri).toBe(2)
    expect(s.karne.Robo).toEqual({ g: 1, m: 1, b: 0 })
    expect(s.rovans).toEqual(['Robo'])
    expect(s.tepki?.ad).toBe('Robo')
  })
  it('rövanşı kazanınca istek kalkar; beraberlik seriyi bozmaz', () => {
    sonucYaz([['Gezgin', 'm']], 'm')
    sonucYaz([['Gezgin', 'g']], 'g')
    sonucYaz([['Robo', 'b']], 'b')
    const s = useGame.getState()
    expect(s.rovans).toEqual([])
    expect(s.galipSeri).toBe(1)
  })
  it('aynı sonuç art arda iki kez yazılmaz; bilinmeyen ad yok sayılır', () => {
    sonucYaz([['Robo', 'g']], 'g')
    sonucYaz([['Robo', 'g']], 'g')
    sonucYaz([['Kimse', 'g']], 'g')
    expect(useGame.getState().karne.Robo.g).toBe(1)
    expect(useGame.getState().galipSeri).toBe(1)
  })
  it('tepki cümlesi sabit listeden gelir; kaşifin sınıfı isabeti değiştirir', () => {
    expect(tepkiMetni('g', 'Robo', 1)).toBe(tepkiMetni('g', 'Robo', 1))
    expect(sinifaGoreIsabet(0.65, 'Robo', 1)).toBeGreaterThan(sinifaGoreIsabet(0.65, 'Robo', 4)) // Robo 4. sınıf
    expect(sinifaGoreIsabet(0.65, 'Fındık', 4)).toBeLessThan(0.65) // Fındık 1. sınıf
  })
})
