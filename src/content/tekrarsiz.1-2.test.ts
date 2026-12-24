import { expect, test } from 'vitest'
import { turdaTekrarlar } from './tekrarsizDenetim'

/** Bütün etkinlikler: bir turda hiçbir soru, nesne ya da sözcük ikinci kez sorulmaz */
test.each([1, 2] as const)('%i. sınıf: turda tekrar eden soru yok', (sinif) => {
  expect(turdaTekrarlar(sinif)).toEqual([])
}, 110_000)
