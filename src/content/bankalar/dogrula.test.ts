/** Ek soru bankalarının biçim denetimi: her dosya ayrı test (bir dosyadaki hata diğerlerini etkilemez). */
import { describe, expect, test } from 'vitest'
import fs from 'node:fs'
import { KONULAR, type Banka } from './tip'

const dosyalar = import.meta.glob<{ default: Banka }>('./*[1-4].ts')
const ikonlar = new Set(fs.readdirSync('public/assets/objects').map((f) => f.replace(/\.png$/, '')))
const norm = (s: string) => s.toLocaleLowerCase('tr-TR').replace(/[^a-zçğıöşü0-9]+/g, ' ').trim()

describe('ek soru bankaları', () => {
  for (const [yol, yukle] of Object.entries(dosyalar)) {
    test(yol.replace('./', ''), async () => {
      const b = (await yukle()).default
      const ad = yol.match(/([a-z]+)([1-4])\.ts$/)!
      expect(b.ders, 'dosya adı ile ders uyuşmalı').toBe(ad[1])
      expect(b.sinif, 'dosya adı ile sınıf uyuşmalı').toBe(Number(ad[2]))
      expect(b.sorular.length, 'en az 40 soru').toBeGreaterThanOrEqual(40)
      const gorulen = new Set<string>()
      const hata: string[] = []
      b.sorular.forEach((s, i) => {
        const e = (m: string) => hata.push(`#${i + 1} "${s.q?.slice(0, 50)}": ${m}`)
        if (!KONULAR[b.ders].includes(s.konu)) e(`konu geçersiz: ${s.konu}`)
        if (!s.q || s.q.length < 8 || s.q.length > (b.sinif === 1 ? 90 : 150)) e('soru uzunluğu sınır dışı')
        if (!s.a || s.a.length > 60) e('doğru cevap boş ya da 60 karakterden uzun')
        if (!Array.isArray(s.w) || s.w.length < 2 || s.w.length > 3) e('2 ya da 3 yanlış seçenek olmalı')
        const sec = [s.a, ...(s.w ?? [])].map(norm)
        if (new Set(sec).size !== sec.length) e('seçenekler birbirinden farklı olmalı')
        if ((s.w ?? []).some((w) => !w || w.length > 60)) e('yanlış seçenek boş ya da çok uzun')
        if (sec.some((x) => /hepsi|hiçbiri/.test(x))) e('"hepsi/hiçbiri" seçeneği kullanma')
        if (!s.ex || s.ex.length < 8 || s.ex.length > 200) e('açıklama uzunluğu sınır dışı')
        if (s.img && !ikonlar.has(s.img)) e(`ikon yok: ${s.img}`)
        if (!s.kaynak) e('kaynak boş')
        const k = norm(s.q) + '|' + norm(s.a)
        if (gorulen.has(k)) e('aynı soru iki kez yazılmış')
        gorulen.add(k)
      })
      expect(hata, hata.slice(0, 25).join('\n')).toEqual([])
    })
  }
})
