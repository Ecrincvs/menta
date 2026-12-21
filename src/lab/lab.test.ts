import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ucretliMi } from '../odeme/kural'
import { DENEYLER, deneyKaydi } from './experimentsData'

describe('Menta Lab verisi', () => {
  it('20 deney var, her sınıftan 5; numara ve kimlikler tekil', () => {
    expect(DENEYLER.map((d) => d.no)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1))
    for (const s of [1, 2, 3, 4]) expect(DENEYLER.filter((d) => d.sinif === s)).toHaveLength(5)
    expect(new Set(DENEYLER.map((d) => d.id)).size).toBe(20)
  })
  it('ücretsiz pakette her sınıfın ilk 4 deneyi açık, 5. deneyi kilitli', () => {
    for (const s of [1, 2, 3, 4] as const)
      // hangi sınıfın öğrencisi bakarsa baksın aynı
      for (const ogrenci of [1, 2, 3, 4] as const) expect(DENEYLER.filter((d) => d.sinif === s).map((d) => ucretliMi(deneyKaydi(d.id), ogrenci))).toEqual([false, false, false, false, true])
  })
  it('kart resimleri dosyada var, açıklamalar üç maddeli', () => {
    for (const d of DENEYLER) {
      expect(fs.existsSync(`public/assets/art/lab/kart-${d.no}.webp`), d.id).toBe(true)
      expect(d.neden.maddeler, d.id).toHaveLength(3)
    }
  })
  it('simülasyonlarda geçen bütün resimler dosyada var', () => {
    for (const s of [3, 4]) {
      const kod = fs.readFileSync(`src/lab/deneyler/sinif${s}.tsx`, 'utf8')
      for (const [, ad] of kod.matchAll(/(?:\bad|\bresim|\byeni)(?:=|: )["']([a-z0-9]+|lab\/[a-z-]+)["']/g))
        expect(fs.existsSync(ad.startsWith('lab/') ? `public/assets/art/${ad}.webp` : `public/assets/objects/${ad}.png`), `sinif${s}: ${ad}`).toBe(true)
    }
  })
  it('MEB kodları program metinlerinde geçiyor; kodu olmayan ya da başka sınıftan olanda açıklama var', () => {
    const metin = ['hayat-bilgisi-1-3', 'fen-bilimleri-3-8'].map((f) => fs.readFileSync(`docs/meb/${f}.txt`, 'latin1')).join('')
    for (const d of DENEYLER) {
      for (const k of d.meb) {
        expect(metin.includes(`${k}.`), `${d.id}: ${k}`).toBe(true)
        if (Number(k.split('.')[1]) !== d.sinif) expect(d.mebNot, d.id).toBeTruthy()
      }
      if (!d.meb.length) expect(d.mebNot, d.id).toBeTruthy()
    }
  })
})
