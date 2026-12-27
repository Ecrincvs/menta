import { describe, expect, it } from 'vitest'
import { YARIM_SINIRI, yarimGecerli, yarimYaz, type YarimTur } from './yarimTur'

const soru = { type: 'choice', prompt: 'x' }
const y = (o: Partial<YarimTur> = {}): YarimTur => ({ sinif: 2, total: 15, sorular: [soru, soru, soru, soru], index: 3, ilkDogru: 2, kalp: 3, deneme: 0, sure: 40, tarih: '2026-12-22T10:00:00.000Z', ...o })

describe('yarım kalan tur', () => {
  it('geçerli kayıt kaldığı yerden açılır', () => expect(yarimGecerli(y(), 2, 15)?.index).toBe(3))
  it('sıradaki soru henüz üretilmediyse de geçerlidir', () => expect(yarimGecerli(y({ sorular: [soru, soru, soru] }), 2, 15)).not.toBeNull())
  it.each([
    ['kayıt yok', undefined],
    ['başka sınıf', y({ sinif: 3 })],
    ['başka tur uzunluğu', y({ total: 6 })],
    ['hiç cevap yok', y({ index: 0, sorular: [soru] })],
    ['bitmiş tur', y({ index: 15 })],
    ['eksik soru', y({ sorular: [soru] })],
    ['bozuk soru', y({ sorular: [soru, null, soru, soru] })],
  ])('%s: baştan başlar', (_ad, k) => expect(yarimGecerli(k as YarimTur | undefined, 2, 15)).toBeNull())
  it('en eski kayıt atılır, bitince silinir', () => {
    let h: Record<string, YarimTur> = {}
    for (let i = 0; i < YARIM_SINIRI + 3; i++) h = yarimYaz(h, `e${i}`, y({ tarih: `2026-12-22T10:${10 + i}:00.000Z` }))
    expect(Object.keys(h)).toHaveLength(YARIM_SINIRI)
    expect(h.e0).toBeUndefined()
    expect(yarimYaz(h, `e${YARIM_SINIRI}`, null)[`e${YARIM_SINIRI}`]).toBeUndefined()
  })
})
