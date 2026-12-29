/** 2, 3 ve 4. sınıfın 15 soruluk turu: her etkinlikte 15 farklı soru, geçerli şıklar; 1. sınıf değişmez. */
import { describe, expect, test, vi } from 'vitest'

vi.setConfig({ testTimeout: 90_000 }) // 396 etkinlik × 3 seviye: yüklü bilgisayarda 5 sn yetmez
import fs from 'node:fs'
import { GAMES } from '../games'
import { GENERATORS } from '../generators'
import { makeRng } from '../../learning/rng'
import type { Grade } from '../types'
import type { Question } from '../../games/quiz/types'
import { EK15 } from '.'
import { anahtar, TUR_SORU, turSayisi } from './tur'
import { TUR_UZUNLUK } from './turUzunluk'

const ikonlar = new Set(fs.readdirSync('public/assets/objects').map((f) => f.replace(/\.png$/, '')))
const norm = (s: string) => s.toLocaleLowerCase('tr-TR').trim()

describe('ek sorular', () => {
  test('her satır geçerli', () => {
    const hata: string[] = []
    for (const [ad, gs] of Object.entries(EK15)) {
      const [id, s_] = ad.split('@')
      const sinif = Number(s_ ?? id.match(/^[a-z]+([234])-/)?.[1] ?? 2) as Grade
      if (!GENERATORS[id]) hata.push(`${id}: böyle bir etkinlik yok`)
      const gorulen = new Set<string>()
      for (const g of gs) {
        const q = g(makeRng(3), sinif, 3, [])
        const e = (m: string) => hata.push(`${id} · ${q.prompt.slice(0, 60)}: ${m}`)
        const k = anahtar(q)
        if (gorulen.has(k)) e('iki kez yazılmış')
        gorulen.add(k)
        if (q.prompt.length > 160) e('soru uzun')
        if (q.explain.length < 6 || q.explain.length > 200) e('açıklama uzunluğu')
        const im = q.type === 'choice' ? (q.visual as { img?: string } | undefined)?.img ?? q.passage?.img : q.type === 'order' ? q.img : undefined
        if (im && !ikonlar.has(im)) e(`simge yok: ${im}`)
        if (q.type === 'choice') {
          const s = q.options.map((o) => o.label ?? '')
          if (new Set(id.includes('buyuk-harf') || id.includes('yazim') || id.includes('kisaltma') || id.includes('isaret') || id.includes('kesme') ? s : s.map(norm)).size !== s.length) e('aynı şık')
          if (s.length < 2 || s.some((x) => !x || x.length > 62)) e(`şık boş/uzun: ${s.find((x) => x.length > 62)}`)
          if (s.some((x) => /^(hepsi|hiçbiri)$/i.test(x))) e('hepsi/hiçbiri şıkkı')
          if (q.passage && q.passage.text.split(/\s+/).length > (sinif === 2 ? 80 : 110)) e('metin uzun')
        }
        if (q.type === 'order' && (q.pieces.length < 2 || new Set(q.pieces).size !== q.pieces.length || q.pieces.some((p) => p.length > 34))) e(`parça: ${q.pieces.find((p) => p.length > 34) ?? 'tekrar/az'}`)
      }
    }
    expect(hata, hata.slice(0, 40).join('\n')).toEqual([])
  })
})

describe('15 soruluk tur', () => {
  test.each([2, 3, 4] as const)('%i. sınıfta her etkinlik 15 farklı soru sorar', (sinif) => {
    const eksik: string[] = []
    for (const g of GAMES.filter((g) => g.available && g.grades.includes(sinif) && GENERATORS[g.id])) {
      if (turSayisi(g.id, GENERATORS[g.id], sinif, g.total ?? 6) !== TUR_SORU) continue
      let enAz = TUR_SORU
      for (const seviye of [1, 2, 3] as const)
        for (const t of [11, 42]) {
          const rng = makeRng(t + seviye)
          const h: Question[] = []
          while (h.length < TUR_SORU) h.push(GENERATORS[g.id](rng, sinif, seviye, h))
          enAz = Math.min(enAz, new Set(h.map(anahtar)).size)
        }
      if (enAz < TUR_SORU) eksik.push(`${g.id}:${enAz}`)
    }
    expect(eksik, `${eksik.length} etkinlik: ${eksik.join(' ')}`).toEqual([])
  })
  test('1. sınıfın soru sayısı değişmez', () => {
    for (const g of GAMES) for (const s of g.grades) if (s === 1) expect(turSayisi(g.id, GENERATORS[g.id], s, g.total ?? 6)).toBe(Math.min(g.total ?? 6, TUR_UZUNLUK[g.id] ?? 99))
  })
})
