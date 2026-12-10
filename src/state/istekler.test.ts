import { describe, expect, it } from 'vitest'
import { gunlukIstekler } from './istekler'

const TUMU = ['Ada', 'Bora', 'Cem', 'Defne', 'Ege']

describe('gelen arkadaşlık istekleri', () => {
  it('ilk gün iki, sonraki günlerde bir istek gelir', () => {
    expect(gunlukIstekler('2026-12-10', [], [], [], TUMU)).toHaveLength(2)
    expect(gunlukIstekler('2026-12-11', ['Ada'], [], [], TUMU)).toHaveLength(1)
  })
  it('arkadaş olan, bekleyen ya da reddedilen kaşif yeniden istek göndermez', () => {
    const r = gunlukIstekler('2026-12-12', ['Ada'], ['Bora'], ['Cem'], TUMU)
    expect(r).toHaveLength(1)
    expect(['Defne', 'Ege']).toContain(r[0])
  })
  it('kutuda üç istek bekliyorsa ya da aday kalmadıysa yeni istek gelmez', () => {
    expect(gunlukIstekler('2026-12-13', [], ['Ada', 'Bora', 'Cem'], [], TUMU)).toEqual([])
    expect(gunlukIstekler('2026-12-13', TUMU, [], [], TUMU)).toEqual([])
  })
  it('aynı gün aynı sonucu verir', () => {
    expect(gunlukIstekler('2026-12-14', [], [], [], TUMU)).toEqual(gunlukIstekler('2026-12-14', [], [], [], TUMU))
  })
})
