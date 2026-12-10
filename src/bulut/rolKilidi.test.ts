import { describe, expect, it } from 'vitest'
import { epostaIzi, rolDenetle, serbestMi } from './rolKilidi'

describe('rol kilidi', () => {
  it('öğrenci hesabı öğretmen olarak, öğretmen hesabı öğrenci olarak giremez', () => {
    expect(rolDenetle('ali@ornek.com', 'ogrenci', 'ogrenci').ok).toBe(true)
    const r = rolDenetle('ali@ornek.com', 'ogrenci', 'ogretmen')
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.hata).toContain('öğrenci hesabı')
    expect(rolDenetle('ayse@ornek.com', 'ogretmen', 'ogrenci').ok).toBe(false)
  })
  it('rolü henüz yazılmamış hesap seçtiği rolle girer', () => {
    expect(rolDenetle('yeni@ornek.com', undefined, 'ogretmen').ok).toBe(true)
  })
  it('sıradan adresler yönetici sayılmaz', () => {
    expect(serbestMi('ali@ornek.com')).toBe(false)
    expect(serbestMi('')).toBe(false)
  })
  it('iz adresi düz yazıyla içermez', () => {
    expect(epostaIzi('ali@ornek.com')).toMatch(/^[0-9a-f]{16}$/)
  })
})
