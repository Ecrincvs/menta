import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ucretliMi } from '../odeme/kural'
import { DENEYLER, deneyKaydi, sonrakiDeney } from './experimentsData'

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
  it('sıradaki deney başa dönmez: 1. deneyden 20. deneye kadar sırayla gider', () => {
    const gezilen = [DENEYLER[0]]
    for (let d = sonrakiDeney(DENEYLER[0]); d && gezilen.length < 30; d = sonrakiDeney(d)) gezilen.push(d)
    expect(gezilen.map((d) => d.no)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1))
  })
  it('deneylerde geçen bütün resimler dosyada var', () => {
    let say = 0
    for (const dosya of fs.readdirSync('src/lab/deneyler').filter((x) => x.endsWith('.tsx'))) {
      const kod = fs.readFileSync(`src/lab/deneyler/${dosya}`, 'utf8')
      const klasor = kod.match(/const P = '\/(assets\/[^']+)'/)?.[1]
      const yollar = [...kod.matchAll(/\$\{P\}([\w-]+\.(?:webp|svg|png))/g)].map((m) => `public/${klasor}${m[1]}`).concat([...kod.matchAll(/["'`]\/(assets\/[\w/-]+\.(?:webp|svg|png))/g)].map((m) => `public/${m[1]}`))
      for (const y of yollar) { say++; expect(fs.existsSync(y), `${dosya}: ${y}`).toBe(true) }
    }
    expect(say).toBeGreaterThan(40)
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
