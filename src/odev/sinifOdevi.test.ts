import { describe, expect, it } from 'vitest'
import { gelenOdev, gruplaraAyir, katilim, payim, sinifDokumu, type GelenOdev, type SinifOdevi, type Teslim } from './sinifOdevi'

const sorular = ['a', 'b', 'c', 'd', 'e'].map((soru) => ({ soru, cevap: soru }))
const t = (ogrenci: string, durum: string, tarih = '2026-12-20T10:00:00.000Z'): Teslim => ({ ogrenci, durum, tarih, deneme: 1, cevaplar: [], dogru: [...durum].filter((x) => x === '1').length, puanlanan: durum.length })
const o = (y: Partial<SinifOdevi> = {}): SinifOdevi => ({ id: 'o', odev: { baslik: 'x', sorular, son: '2026-12-21' }, hedef: null, gruplar: null, tarih: '', teslimler: [], ...y })

describe('sınıf ödevi', () => {
  it('sorular grupta eksiksiz ve çakışmadan paylaşılır', () => {
    expect([0, 1].map((i) => payim(5, 2, i))).toEqual([[0, 2, 4], [1, 3]])
    expect([0, 1, 2].flatMap((i) => payim(10, 3, i)).sort((a, b) => a - b)).toEqual(payim(10, 1, 0))
  })
  it('gruplarda kimse tek kalmaz, herkes bir gruptadır', () => {
    for (let n = 2; n <= 40; n++) for (const boy of [2, 3, 4]) {
      const g = gruplaraAyir(Array.from({ length: n }, (_, i) => String(i)), boy)
      expect(Math.min(...g.map((x) => x.uyeler.length))).toBeGreaterThanOrEqual(2)
      expect(new Set(g.flatMap((x) => x.uyeler)).size).toBe(n)
    }
    expect(gruplaraAyir(['a'], 2)).toEqual([])
  })
  it('öğrenciye ortak çalışmada yalnız kendi soruları gelir; sonraki çekişte içerik korunur, arkadaşının durumu yenilenir', () => {
    const s: GelenOdev = { id: 'o', sinif: '2-A', odev: { baslik: 'x', sorular }, tarih: '2026-12-20', cozum: null, grup: { ad: '1. grup', uyeler: [{ ad: 'Can', ben: false, bitti: false }, { ad: 'Ada', ben: true, bitti: false }] } }
    const a = gelenOdev(s)!
    expect(a.sorular.map((x) => x.soru)).toEqual(['b', 'd'])
    const b = gelenOdev({ ...s, odev: null, grup: { ...s.grup!, uyeler: [{ ...s.grup!.uyeler[0], bitti: true }, s.grup!.uyeler[1]] } }, a)!
    expect(b.sorular).toEqual(a.sorular)
    expect(b.sinif?.ortak?.sorularim).toEqual([1, 3])
    expect(b.sinif?.ortak?.uyeler[0].bitti).toBe(true)
    expect(gelenOdev({ ...s, odev: null })).toBeNull()
  })
  it('döküm: yapan, yapmayan, geç teslim, soru başına doğru; ayrılan öğrenci sayılmaz', () => {
    const d = sinifDokumu(o({ teslimler: [t('1', '11110'), t('2', '10000', '2026-12-23T10:00:00.000Z'), t('9', '11111')] }), ['1', '2', '3'])
    expect([d.teslim, d.satirlar.length, d.ortalama]).toEqual([2, 3, 50])
    expect(d.satirlar.map((x) => [!!x.teslim, x.gec])).toEqual([[true, false], [true, true], [false, false]])
    expect(d.sorular[0]).toEqual({ dogru: 2, yanlis: 0 })
  })
  it('ortak çalışmada sonuç doğru soruya yazılır; katılım yalnız öğrenciye verilenleri sayar', () => {
    const g = o({ gruplar: [{ ad: '1. grup', uyeler: ['1', '2'] }], teslimler: [t('2', '01')] })
    expect(sinifDokumu(g, ['1', '2']).sorular.map((x) => x.dogru - x.yanlis)).toEqual([0, -1, 0, 1, 0])
    expect(katilim('2', [g, o(), o({ hedef: ['1'] })])).toEqual({ verilen: 2, yapilan: 1, gec: 0 })
  })
})
