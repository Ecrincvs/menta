import { describe, expect, it } from 'vitest'
import { gameById } from '../content/games'
import { imza, testlik } from '../kutu/kural'
import { konular, planKur } from '../plan/plan'
import { degerlendir, konuDurumu, konuSirasi, SORU_SAYISI, yildiz, zayifYaz } from './hesap'
import { taramaAdi } from './ad'
import { testSayisi, uniteYukle, UNITELER } from './kayit'
import { etkinlikKimligi, testYolu } from './yollar'
import { testTohumu, yerler } from './kit'

const MEB = import.meta.glob('../../docs/meb/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const PROGRAM = Object.values(MEB).join('\n')

describe.each(UNITELER)('%s %s testleri', (yolId, ada) => {
  const yol = testYolu(yolId)!
  it('sayı, konu, kod ve şıklar doğru kurulmuş', async () => {
    const b = (await uniteYukle(yolId, ada))!
    expect(yol.adalar.some((a) => a.id === ada)).toBe(true)
    expect(b.testler.length).toBe(testSayisi(yolId, ada))
    for (const k of Object.values(b.konular)) {
      expect(gameById(etkinlikKimligi(yol, ada, k.etk)), k.etk).toBeTruthy()
      for (const m of k.meb) if (m !== 'TODO-dogrula') expect(PROGRAM.includes(`${m.replace(/\.\p{Ll}$/u, '')}.`), m).toBe(true)
    }
    const gorulen = new Set<string>()
    for (const t of b.testler) {
      expect(t.length).toBe(SORU_SAYISI[yol.sinif])
      expect(new Set(t.map((s) => s.konu)).size, 'her test bütün konuları tarar').toBe(Object.keys(b.konular).length)
      for (const { konu, q } of t) {
        expect(b.konular[konu], konu).toBeTruthy()
        const ad = q.options.map((o) => o.label!.trim())
        expect(new Set(ad).size, q.prompt).toBe(ad.length)
        expect(ad.length, q.prompt).toBe(yol.sinif <= 2 ? 3 : 4)
        expect(q.explain.length, q.prompt).toBeGreaterThan(15)
        expect(testlik(q)).toBe(true)
        expect(gorulen.has(imza(q)), q.prompt).toBe(false)
        gorulen.add(imza(q))
      }
    }
  })
  it('doğru şık yerleri dengeli', async () => {
    for (const t of (await uniteYukle(yolId, ada))!.testler) {
      const say = [0, 0, 0, 0]
      t.forEach((s) => say[s.q.answer]++)
      const olan = say.slice(0, t[0].q.options.length)
      expect(Math.max(...olan) - Math.min(...olan)).toBeLessThanOrEqual(1)
    }
  })
})

describe('değerlendirme', () => {
  it('doğru, yanlış, boş ve konu sonucu', async () => {
    const b = (await uniteYukle('mat3', 't1'))!, s = b.testler[0]
    const c = s.map((x, i) => (i === 0 ? null : i === 1 ? (x.q.answer + 1) % 4 : x.q.answer))
    const k = degerlendir(s, c, 61.4, undefined, new Date('2026-12-27T10:00:00Z'))
    expect([k.dogru, k.yanlis, k.bos, k.sn, k.kez, k.enIyi]).toEqual([13, 1, 1, 61, 1, 13])
    expect(k.konular.sayi).toEqual([0, 2])
    expect(konuSirasi(k)[0][0]).toBe('sayi')
    expect([[2, 2], [1, 2], [0, 1]].map((x) => konuDurumu(x as [number, number]))).toEqual(['tamam', 'az-kaldi', 'tekrar'])
    const kotu = degerlendir(s, s.map(() => null), 5, k)
    expect([kotu.enIyi, kotu.kez, kotu.bos]).toEqual([13, 2, 15])
    const id = (x: string) => `my3-t1-${x}`
    const z = zayifYaz({}, k, b, id)
    expect(z).toEqual({ 'my3-t1-sayi-oku': 0 })
    expect(zayifYaz(z, degerlendir(s, s.map((x) => x.q.answer), 5), b, id)).toEqual({})
    // etkinliği iyi görünse de testte zayıf çıkan konu plana eksik olarak girer
    const g = { sinif: 3 as const, gameResults: { 'my3-t1-sayi-oku': { lastAccuracy: 1 } }, sessions: [], letterIdx: 28 }
    expect(konular(g).find((x) => x.basari !== null)!.basari).toBe(1)
    const plan = planKur('2026-12-28', { ...g, zayif: z })
    expect(plan.gunler[0]).toMatchObject({ ders: 'matematik', tur: 'eksik' })
    expect(plan.gunler[0].etkinlikler[0]).toBe('my3-t1-sayi-oku')
  })
  it('bir dersin testlerinde doğru şık sırası yinelenmez', () => {
    for (const y of new Set(UNITELER.map(([y]) => y))) {
      const l = UNITELER.filter((x) => x[0] === y).flatMap(([, a]) => [0, 1, 2, 3, 4, 5].map((i) => yerler(Number(y.at(-1)) === 1 ? 10 : 15, Number(y.at(-1)) < 3 ? 3 : 4, testTohumu(y, a, i)).join('')))
      expect(new Set(l).size, y).toBe(l.length)
    }
  })
  it('yıldız, ad ve şık yerleri', () => {
    expect([15, 11, 6, 2].map((d) => yildiz(d, 15))).toEqual([3, 2, 1, 0])
    expect(taramaAdi('mat3-t1-2')).toBe('Matematik · Sayılar ve Nicelikler 1 · 2. Test')
    expect(yerler(15, 4, 7)).toEqual(yerler(15, 4, 7))
  })
})
