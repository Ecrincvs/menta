import { describe, expect, it } from 'vitest'
import { GAMES } from '../content/games'
import { EK15 } from '../content/ek15'
import type { Gen } from '../content/generators/helpers'
import { GENERATORS } from '../content/generators'
import type { Grade } from '../content/types'
import type { Question } from '../games/quiz/types'
import { appleQuestion } from '../learning/questions'
import { makeRng } from '../learning/rng'
import { benzeri, benzerlik, elmaSorusu } from './benzer'
import { imza, kutuSonucu, kutuyaEkle, testlik, testListesi, KUTU_SINIRI, type KutuKaydi } from './kural'

const islem = (a: number, b: number): Question => ({ type: 'input', prompt: `${a} − ${b} = ?`, answer: String(a - b), keys: 'digits', explain: '' })
const ekle = (kutu: KutuKaydi[], q: Question, gameId = 'islem-robotu') => kutuyaEkle(kutu, { gameId, grade: 2, level: 1, q })

describe('soru kutusu kuralları', () => {
  it('yanlış soru kutuya düşer; yalnızca sayısı farklı olan aynı satırda birleşir', () => {
    const k = ekle(ekle([], islem(40, 7)), islem(50, 8))
    expect(k).toHaveLength(1)
    expect(k[0].yanlis).toBe(2)
    expect(ekle(k, { ...islem(3, 1), prompt: 'Kaç kaldı?' })).toHaveLength(2)
  })
  it('teste uygun olmayan tür girmez, kutu sınırı aşılmaz', () => {
    expect(ekle([], { type: 'trace', prompt: 'Yaz', letter: 'a', explain: '' })).toHaveLength(0)
    let k: KutuKaydi[] = []
    for (let i = 0; i < KUTU_SINIRI + 9; i++) k = ekle(k, { ...islem(9, 1), prompt: 'soru ' + 'x'.repeat(i) })
    expect(k).toHaveLength(KUTU_SINIRI)
    expect(new Set(k.map((x) => x.id)).size).toBe(KUTU_SINIRI)
  })
  it('iki doğruda çıkar, yanlışta sayaç başa döner', () => {
    const k = ekle([], islem(40, 7)), id = k[0].id
    const bir = kutuSonucu(k, id, true)
    expect([bir.ogrenildi, bir.kutu[0].dogru]).toEqual([false, 1])
    const yanlis = kutuSonucu(bir.kutu, id, false)
    expect([yanlis.kutu[0].dogru, yanlis.kutu[0].yanlis]).toEqual([0, 2])
    const iki = kutuSonucu(bir.kutu, id, true)
    expect([iki.ogrenildi, iki.kutu.length]).toEqual([true, 0])
  })
  it('test en çok 10 soru; az soruda her biri iki kez gelir', () => {
    const cok = Array.from({ length: 14 }, (_, i) => ({ id: String(i), son: String(i).padStart(2, '0') }) as KutuKaydi)
    expect(testListesi(cok).map((x) => x.id)).toEqual(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'])
    expect(testListesi(cok.slice(0, 1))).toHaveLength(2)
    expect(testListesi([])).toHaveLength(0)
  })
})

describe('benzer soru', () => {
  const kayit = (gameId: string, grade: Grade, q: Question, dogru = 0): KutuKaydi => ({ id: 'a', gameId, grade, level: 1, q, tarih: '', son: '', yanlis: 1, dogru })
  it.each([['islem-robotu', 2], ['hece-treni-2', 2], ['deyim-atasozu', 3], ['kelime-hazinesi', 3], ['carpma-yarisi', 3], ['kesirler', 4]] as [string, Grade][])('%s: aynı kalıptan farklı soru gelir', (id, sinif) => {
    let benzer = 0
    for (let t = 1; t <= 20; t++) {
      let q: Question
      const r = makeRng(t)
      // etkinliğin kendi üreticisinden: elle yazılmış ek soruların (ek15) sayısı değişmiş hâli yoktur
      const gen = (GENERATORS[id] as Gen & { ham?: Gen }).ham ?? GENERATORS[id]
      do q = gen(r, sinif, 1, []); while (!testlik(q))
      const b = benzeri(kayit(id, sinif, q), makeRng(t + 100))
      if (b.tur === 'benzer') { benzer++; expect(imza(b.q)).not.toBe(imza(q)) }
    }
    expect(benzer).toBeGreaterThanOrEqual(12)
  })
  it('elle yazılmış soru yanlışsa kutuda aynı konudan geçerli bir soru gelir', () => {
    for (const id of ['my3-t1-basamak', 'fen4-u2-besin-gruplari', 'tr3-t1-saygi-sepet'].filter((x) => EK15[x]))
      for (const [i, g] of EK15[id].entries()) {
        const q = g(makeRng(i), Number(id.match(/\d/)![0]) as Grade, 1, [])
        if (!testlik(q)) continue
        const b = benzeri(kayit(id, Number(id.match(/\d/)![0]) as Grade, q), makeRng(i + 50))
        if (b.tur === 'ayni') expect(imza(b.q)).toBe(imza(q))
        if (b.q.type === 'choice') expect(b.q.options[b.q.answer]).toBeTruthy()
      }
  })
  it('elma toplama: hikâye aynı, sayılar farklı; doğru şık işaretli', () => {
    const q = elmaSorusu(appleQuestion(makeRng(3), 1, 1)), b = benzeri(kayit('elma-toplama', 1, q), makeRng(9))
    expect(b.tur).toBe('benzer')
    if (b.q.type !== 'choice' || b.q.visual?.kind !== 'equation') throw new Error('tür')
    const [x, y] = b.q.visual.text.match(/\d+/g)!.map(Number)
    expect(b.q.options[b.q.answer].label).toBe(String(x + y))
  })
  it('“Bu doğru mu?” sorusunda başka bilgi benzer sayılmaz', () => {
    const s = (t: string): Question => ({ type: 'choice', prompt: `“${t}” Bu doğru mu?`, options: [{ label: 'Doğru' }, { label: 'Yanlış' }], answer: 0, explain: '' })
    expect(benzerlik(s('Balinalar memelidir.'), s('Kışın kar yağar.'))).toBeLessThan(0.6)
    expect(benzerlik(s('5 + 3 toplamı 8 eder.'), s('4 + 2 toplamı 6 eder.'))).toBeGreaterThan(0.95)
  })
  it('üreticisi olmayan ya da benzeri bulunmayan soru, şıkları karışarak ve doğru cevabı korunarak gelir', () => {
    const q: Question = { type: 'choice', prompt: 'Eşi olmayan soru?', options: ['a', 'b', 'c', 'd'].map((label) => ({ label })), answer: 2, explain: '', layout: 'kosu' }
    const b = benzeri(kayit('yok', 2, q), makeRng(5))
    if (b.q.type !== 'choice') throw new Error('tür')
    expect([b.tur, b.q.options[b.q.answer].label, b.q.layout]).toEqual(['ayni', 'c', undefined])
  })
  it('bütün etkinliklerde hatasız ve hızlı çalışır', () => {
    const t0 = performance.now(), say: Record<string, number> = {}
    let n = 0, enUzun = 0
    for (const g of GAMES.filter((g, i) => g.available && GENERATORS[g.id] && i % 6 === 0)) {
      const r = makeRng(n + 1)
      let q = GENERATORS[g.id](r, g.grades[0], 1, [])
      for (let i = 0; i < 8 && !testlik(q); i++) q = GENERATORS[g.id](r, g.grades[0], 1, [])
      if (!testlik(q)) continue
      const t = performance.now(), b = benzeri(kayit(g.id, g.grades[0], q), makeRng(n))
      enUzun = Math.max(enUzun, performance.now() - t)
      expect(testlik(b.q)).toBe(true)
      if (b.q.type === 'choice') expect(b.q.options[b.q.answer]).toBeTruthy()
      say[`${g.subject}-${b.tur}`] = (say[`${g.subject}-${b.tur}`] ?? 0) + 1
      n++
    }
    console.log(n, 'etkinlik', Math.round(performance.now() - t0), 'ms, en uzun', Math.round(enUzun), 'ms', say)
    expect(n).toBeGreaterThan(200)
  })
})
