import { describe, expect, it } from 'vitest'
import { gecTeslim, kalanGun, sonYazi, cevapEsit, odevCoz, odevKodla, puanla, sorulariAyir, type Odev } from './odev'

describe('ödev — PDF metninden soru ayrıştırma', () => {
  it('numaralı sorular, alt alta şıklar ve satır içi cevap', () => {
    const s = sorulariAyir(`4. Sınıf Fen Çalışma Kâğıdı
1. Dünya kendi etrafındaki dönüşünü ne kadar sürede tamamlar?
A) 1 hafta
B) 24 saat
C) 1 ay
D) 365 gün
Cevap: B
2) Aşağıdakilerden hangisi bir fosildir?
a. Taşlaşmış yaprak izi
b. Yeni dikilmiş fidan
c. Akarsu
Cevap: A`)
    expect(s).toHaveLength(2)
    expect(s[0].soru).toBe('Dünya kendi etrafındaki dönüşünü ne kadar sürede tamamlar?')
    expect(s[0].secenekler).toEqual(['1 hafta', '24 saat', '1 ay', '365 gün'])
    expect(s[0].dogru).toBe(1)
    expect(s[1].secenekler).toHaveLength(3)
    expect(s[1].dogru).toBe(0)
  })
  it('aynı satırda yan yana şıklar ve sonda cevap anahtarı', () => {
    const s = sorulariAyir(`1. 125 + 75 işleminin sonucu kaçtır?
A) 190 B) 200 C) 210 D) 250
2. Hangisi çift sayıdır?
A) 7  B) 13  C) 18  D) 21
3. 3. sınıfta 24 öğrenci vardır. Yarısı kız ise kaç kız vardır?
A) 10 B) 12 C) 14 D) 24
CEVAP ANAHTARI
1-B 2-C 3-B`)
    expect(s.map((x) => x.dogru)).toEqual([1, 2, 1])
    expect(s[0].secenekler).toEqual(['190', '200', '210', '250'])
    expect(s[2].soru).toContain('3. sınıfta 24 öğrenci')
  })
  it('şıksız sorular yazmalı olur; cevabı yoksa açık uçlu kalır', () => {
    const s = sorulariAyir(`1. Türkiye'nin başkenti neresidir?
Cevap: Ankara
2. Sence geri dönüşüm neden önemlidir?
Açıklayarak yazınız.`)
    expect(s[0]).toEqual({ soru: "Türkiye'nin başkenti neresidir?", cevap: 'Ankara' })
    expect(s[1].secenekler).toBeUndefined()
    expect(s[1].cevap).toBeUndefined()
    expect(s[1].soru).toContain('Açıklayarak yazınız.')
  })
  it('soru bulunmayan metin boş liste verir', () => {
    expect(sorulariAyir('Bu sayfada yalnızca bir açıklama yazısı var.')).toEqual([])
  })
})

describe('ödev — puanlama ve paylaşım', () => {
  const o: Odev = { id: 'o1', baslik: 'Deneme', ogretmen: 'Ayşe Öğretmen', ogrenciler: ['Ecrin'], tarih: '2026-12-09T10:00:00.000Z', sorular: [{ soru: 'Bir?', secenekler: ['a', 'b'], dogru: 1 }, { soru: 'Başkent?', cevap: 'Ankara' }, { soru: 'Sence?' }] }
  it('yalnızca cevabı bilinen sorular puanlanır', () => {
    const r = puanla(o, [1, ' ankara. ', 'bence güzel'])
    expect(r.dogru).toBe(2)
    expect(r.puanlanan).toBe(2)
    expect(puanla(o, [0, 'İzmir', null]).dogru).toBe(0)
  })
  it('yazmalı cevapta harf büyüklüğü ve noktalama sayılmaz', () => {
    expect(cevapEsit('İSTANBUL!', 'istanbul')).toBe(true)
    expect(cevapEsit('Ankara', 'Adana')).toBe(false)
  })
  it('kodla → çöz aynı ödevi verir; bozuk veri reddedilir', () => {
    expect(odevCoz(odevKodla(o))).toEqual(o)
    expect(odevCoz(JSON.stringify(o))).toEqual(o)
    expect(odevCoz('bozuk-veri')).toBeNull()
    expect(odevCoz(JSON.stringify({ id: 'x', sorular: [] }))).toBeNull()
  })
  it('son teslim günü: kalan gün, yazı ve geç teslim', () => {
    const simdi = new Date(2026, 11, 9, 15, 0)
    expect(kalanGun(undefined, simdi)).toBeNull()
    expect(kalanGun('2026-12-09', simdi)).toBe(0)
    expect(kalanGun('2026-12-12', simdi)).toBe(3)
    expect(kalanGun('2026-12-08', simdi)).toBe(-1)
    expect(sonYazi('2026-12-09', simdi)).toBe('Son gün bugün')
    expect(sonYazi('2026-12-10', simdi)).toBe('Son gün yarın')
    expect(sonYazi('2026-12-01', simdi)).toBe('Süresi geçti')
    expect(sonYazi('2026-12-20', simdi)).toContain('20')
    expect(gecTeslim('2026-12-09', new Date(2026, 11, 9, 23, 0).toISOString())).toBe(false)
    expect(gecTeslim('2026-12-09', new Date(2026, 11, 10, 8, 0).toISOString())).toBe(true)
    expect(gecTeslim(undefined, new Date().toISOString())).toBe(false)
    expect(odevCoz(odevKodla({ ...o, son: '2026-12-20' }))?.son).toBe('2026-12-20')
    expect(odevCoz(JSON.stringify({ ...o, son: 'yarin' }))?.son).toBeUndefined()
  })
})
