import { beforeEach, describe, expect, it, vi } from 'vitest'
import { pinDene, pinOzeti, pinTam, pinTemizle } from './veliPin'

const depo = new Map<string, string>()
vi.stubGlobal('localStorage', { getItem: (k: string) => depo.get(k) ?? null, setItem: (k: string, v: string) => void depo.set(k, v), removeItem: (k: string) => void depo.delete(k) })
beforeEach(() => depo.clear())

describe('veli şifresi', () => {
  it('yalnızca dört rakam kabul edilir', () => {
    expect(pinTemizle('1a2 3-45')).toBe('1234')
    expect(pinTam('123')).toBe(false)
    expect(pinTam('0123')).toBe(true)
  })
  it('düz yazıyla saklanmaz, aynı şifrenin kaydı her seferinde farklıdır', async () => {
    const [a, b] = [await pinOzeti('4826'), await pinOzeti('4826')]
    expect(a).not.toContain('4826$')
    expect(a.split('$')).toHaveLength(2)
    expect(a).not.toBe(b)
  })
  it('doğru şifre geçer, yanlış ve bozuk kayıt geçmez', async () => {
    const k = await pinOzeti('4826')
    expect((await pinDene('4826', k)).ok).toBe(true)
    expect((await pinDene('4827', k)).ok).toBe(false)
    expect((await pinDene('4826', 'bozuk')).ok).toBe(false)
    expect((await pinDene('', '')).ok).toBe(false)
  })
  it('beş yanlıştan sonra doğru şifre de bir süre kabul edilmez', async () => {
    const k = await pinOzeti('4826')
    for (let i = 0; i < 5; i++) await pinDene('0000', k, 1000)
    expect((await pinDene('4826', k, 2000)).ok).toBe(false)
    expect((await pinDene('4826', k, 1000 + 61_000)).ok).toBe(true)
  })
})
