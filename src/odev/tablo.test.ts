import { describe, expect, it } from 'vitest'
import { soruDurum, yanlislar, odevCoz, odevKodla, type Odev } from './odev'
import { raporCoz, raporKodla, type Rapor } from './rapor'
import { odevDokumu, sonucTablosu } from './tablo'

const o: Odev = {
  id: 'o1', baslik: 'Kesirler', ogretmen: 'Ayşe', ogrenciler: [], tarih: '2026-12-01T10:00:00.000Z', not: 'Önce sayfa 42',
  sorular: [
    { soru: 'Bir', secenekler: ['a', 'b'], dogru: 0 },
    { soru: 'İki', secenekler: ['a', 'b'], dogru: 1 },
    { soru: 'Üç', cevap: 'Ankara' },
    { soru: 'Dört (açık uçlu)' },
  ],
}
const rapor = (ad: string, d?: string, dogru = 0): Rapor => ({ ad, sinif: 4, tarih: '2026-12-05T10:00:00.000Z', yildiz: 10, seviye: 2, etkinlik: 5, dersler: {}, hafta: { oyun: 1, dakika: 5 }, basari: 80, odevler: d === undefined ? [] : [{ id: 'o1', baslik: 'Kesirler', dogru, puanlanan: 3, tarih: '2026-12-05T10:00:00.000Z', d }] })

describe('ödev — soru soru durum ve öğretmen notu', () => {
  it('doğru, yanlış ve puanlanmayan soruları ayırır', () => {
    expect(soruDurum(o, [0, 0, 'ankara', 'bence'])).toBe('101-')
    expect(yanlislar(o, [0, 0, 'ankara', 'bence'])).toEqual([1])
    expect(yanlislar(o, [1, null, 'izmir', null])).toEqual([0, 1, 2])
    expect(yanlislar(o, [0, 1, 'Ankara', ''])).toEqual([])
  })
  it('öğretmen notu bağlantıyla taşınır', () => {
    expect(odevCoz(odevKodla(o))?.not).toBe('Önce sayfa 42')
  })
  it('rapordaki döküm doğrulanır; bozuk döküm atılır', () => {
    expect(raporCoz(raporKodla(rapor('Ecrin', '101-', 2)))?.odevler[0].d).toBe('101-')
    expect(raporCoz(JSON.stringify({ ...rapor('Ecrin', '<script>') }))?.odevler[0].d).toBeUndefined()
  })
})

describe('öğretmen dökümleri', () => {
  const raporlar = { ecrin: rapor('Ecrin', '101-', 2), ali: rapor('Ali', '001-', 1), veli: rapor('Veli') }
  it('ödev dökümü: teslim, ortalama, soru soru sayılar', () => {
    const d = odevDokumu(o, ['Ecrin', 'Ali', 'Veli', 'Raporsuz'], raporlar)
    expect(d.teslim).toBe(2)
    expect(d.yapmayan).toEqual(['Veli', 'Raporsuz'])
    expect(d.ortalama).toBe(50)
    expect(d.dokumVar).toBe(true)
    expect(d.sorular).toEqual([{ dogru: 1, yanlis: 1 }, { dogru: 0, yanlis: 2 }, { dogru: 2, yanlis: 0 }, { dogru: 0, yanlis: 0 }])
  })
  it('yalnızca ödevin verildiği öğrenciler sayılır; soru sayısı değişmişse döküm sayılmaz', () => {
    expect(odevDokumu({ ...o, ogrenciler: ['Ali'] }, ['Ecrin', 'Ali'], raporlar).hedef).toEqual(['Ali'])
    const kisa = odevDokumu({ ...o, sorular: o.sorular.slice(0, 2) }, ['Ecrin'], raporlar)
    expect(kisa.teslim).toBe(1)
    expect(kisa.dokumVar).toBe(false)
  })
  it('sonuç tablosu: başlık + öğrenci satırları, formül koruması', () => {
    const t = sonucTablosu(['Ecrin', 'Raporsuz', '=TOPLA(A1)'], raporlar, [o], [{ ad: '4-A', uyeler: ['Ecrin'] }]).split('\r\n')
    expect(t).toHaveLength(4)
    expect(t[0]).toContain('"Kesirler (doğru/soru)"')
    expect(t[1]).toContain('"Ecrin";"4-A";"4"')
    expect(t[1].endsWith('"2/3"')).toBe(true)
    expect(t[2]).toContain('"rapor yok"')
    expect(t[2].endsWith('"yapmadı"')).toBe(true)
    expect(t[3].startsWith(`"'=TOPLA(A1)"`)).toBe(true)
  })
})
