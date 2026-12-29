import { describe, expect, it } from 'vitest'
import { ODEME_HERKESE, odemeAcikMi } from './ayar'

const o = { gelistirme: false, yerelAyar: false, herkese: false, deneme: false, telefonUygulamasi: false }
describe('ödeme anahtarı', () => {
  it('canlıda yalnız deneme bağlantısını açan görür; proje sahibi söylemeden herkese açılmaz', () => {
    expect(ODEME_HERKESE).toBe(false)
    expect(odemeAcikMi({ ...o, yerelAyar: true })).toBe(false) // yerel ayar canlıyı açmaz
    expect(odemeAcikMi({ ...o, deneme: true })).toBe(true)
    expect(odemeAcikMi({ ...o, herkese: true })).toBe(true)
  })
  it('telefon uygulamasında her zaman kapalı; yerelde yalnız yerel ayar açar', () => {
    expect(odemeAcikMi({ ...o, deneme: true, herkese: true, telefonUygulamasi: true })).toBe(false)
    expect(odemeAcikMi({ ...o, gelistirme: true, deneme: true })).toBe(false)
    expect(odemeAcikMi({ ...o, gelistirme: true, yerelAyar: true })).toBe(true)
  })
})
