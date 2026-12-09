import { describe, expect, it } from 'vitest'
import { yedekCoz } from './yedek'

const simdiki = { nickname: 'Yeni', stars: 0, grade: null, odevler: [], gameResults: {}, limits: { dakika: 30 } }

describe('yedek — geri yükleme doğrulaması', () => {
  it('geçerli yedekten tanınan alanları alır; ebeveyn sınırlarına dokunmaz', () => {
    const y = yedekCoz(JSON.stringify({ mentaYedek: 1, tarih: '2026-12-09T10:00:00.000Z', veri: { nickname: 'Ecrin', stars: 42, grade: 4, odevler: [{ id: 'a' }], gameResults: { x: 1 }, limits: { dakika: 999 }, bilinmeyen: 'x' } }), simdiki)
    expect(y?.ad).toBe('Ecrin')
    expect(y?.veri).toEqual({ nickname: 'Ecrin', stars: 42, grade: 4, odevler: [{ id: 'a' }], gameResults: { x: 1 } })
  })
  it('türü uymayan alanı atlar', () => {
    const y = yedekCoz(JSON.stringify({ mentaYedek: 1, veri: { nickname: 'Ecrin', stars: 'çok', odevler: {} } }), simdiki)
    expect(y?.veri).toEqual({ nickname: 'Ecrin' })
  })
  it('yedek olmayan dosyayı reddeder', () => {
    expect(yedekCoz('bozuk', simdiki)).toBeNull()
    expect(yedekCoz(JSON.stringify({ state: { nickname: 'x' } }), simdiki)).toBeNull()
    expect(yedekCoz(JSON.stringify({ mentaYedek: 1, veri: [] }), simdiki)).toBeNull()
    expect(yedekCoz(JSON.stringify({ mentaYedek: 1, veri: { baska: 1 } }), simdiki)).toBeNull()
  })
})
