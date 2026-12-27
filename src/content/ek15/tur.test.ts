import { expect, it, vi } from 'vitest'
import { GAMES } from '../games'
import { GENERATORS } from '../generators'
import { tur } from '../tekrarsiz'

it('tur uzunluğu hep aynı hesaplanır; balon ve hafıza oyunları normal sayıda kalır', async () => {
  const hesapla = async (kalan: number) => {
    vi.resetModules() // hesap saklanır: her seferinde baştan
    const { turSayisi } = await import('./tur')
    return Object.fromEntries(GAMES.filter((g) => g.grades.includes(2)).map((g) => { tur.kalan = kalan; return [g.id, turSayisi(g.id, GENERATORS[g.id], 2, g.total ?? 6)] }))
  }
  const a = await hesapla(4)
  expect(await hesapla(0)).toEqual(a)
  expect(await hesapla(14)).toEqual(a)
  expect(Object.keys(a).filter((k) => /^(tr2|hb2).*-(balon|hafiza)$/.test(k) && a[k] === 15)).toEqual([])
}, 60_000)
