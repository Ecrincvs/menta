import { describe, expect, it } from 'vitest'
import { epostaDenetle, kilitSuresi, sifreDenetle, sifreOzeti } from './yerelHesap'

describe('e-posta denetimi', () => {
  it('geçerli adresleri kabul eder', () => {
    for (const e of ['ad@gmail.com', ' Ad.Soyad+okul@Hotmail.com ', 'a_b@okul.k12.tr', 'x@meb.gov.tr']) expect(epostaDenetle(e).ok, e).toBe(true)
  })
  it('geçersiz adresleri reddeder', () => {
    for (const e of ['', 'ad', 'ad@', '@gmail.com', 'ad@gmail', 'ad@@gmail.com', 'a d@gmail.com', 'ad@gmail..com', '.ad@gmail.com', 'ad.@gmail.com', 'a..d@gmail.com', 'ad@-gmail.com', 'ad@gmail.c', 'ad@gmail.123', 'ad@a.test', 'ad@example.com', 'ad@mailinator.com', 'çocuk@gmail.com', 'ad@gmail.com.'])
      expect(epostaDenetle(e).ok, e).toBe(false)
  })
  it('yazım hatasında doğrusunu önerir', () => {
    const r = epostaDenetle('ali@gmial.com')
    expect(r.ok).toBe(false)
    expect(!r.ok && r.hata).toContain('ali@gmail.com')
  })
})

describe('şifre denetimi', () => {
  it('güçlü şifreyi kabul, zayıfı reddeder', () => {
    expect(sifreDenetle('Kelebek42mavi').ok).toBe(true)
    expect(sifreDenetle('şeker2024').ok).toBe(true)
    for (const s of ['abc12', 'abcdefgh', '12345678', 'abc12345', 'aaaaaaaa', 'password1']) expect(sifreDenetle(s).ok, s).toBe(false)
    expect(sifreDenetle('ecrin2024x', 'ecrin@gmail.com').ok).toBe(false)
  })
})

describe('özet ve kilit', () => {
  it('aynı şifre + tuz aynı özeti, farklı tuz farklı özeti verir; şifre özetin içinde geçmez', async () => {
    const a = await sifreOzeti('Kelebek42mavi', 'tuz1')
    expect(a).toBe(await sifreOzeti('Kelebek42mavi', 'tuz1'))
    expect(a).not.toBe(await sifreOzeti('Kelebek42mavi', 'tuz2'))
    expect(a).not.toBe(await sifreOzeti('Kelebek42mavj', 'tuz1'))
    expect(a).not.toContain('Kelebek')
  })
  it('5. yanlıştan sonra kilitlenir ve süre katlanır', () => {
    expect(kilitSuresi(4)).toBe(0)
    expect(kilitSuresi(5)).toBe(60_000)
    expect(kilitSuresi(7)).toBe(240_000)
    expect(kilitSuresi(40)).toBe(30 * 60_000)
  })
})
