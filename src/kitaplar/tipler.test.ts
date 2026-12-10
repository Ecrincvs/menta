import { describe, expect, it } from 'vitest'
import { abonelikAktif, filtrele, gorselDenetle, guvenliBaglanti, kalanHak, kitapHatasi, PAKETLER, paketOzellikleri, sponsorluSirala, type Abonelik, type Kitap } from './tipler'

const k = (id: string, o: Partial<Kitap> = {}): Kitap => ({ id, magaza: 'm', baslik: 'Kitap ' + id, aciklama: '', tur: 'kitap', ders: 'matematik', sinif: 2, kapak: null, ornekler: [], satin_alma: 'https://ornek.com', onay: 'onayli', red_nedeni: null, sponsorlu: false, one_cikan: false, goruntulenme: 0, olusturma: '', ...o })
const ab = (o: Partial<Abonelik>): Abonelik => ({ sahip: 'u', paket: 'baslangic', durum: 'aktif', bitis: null, istenen: null, ...o })
const SIMDI = new Date('2026-12-10T12:00:00Z')

describe('MentaBooks paketleri', () => {
  it('ücretsiz paket yoktur; fiyatlar 20 / 50 / 200 TL ve sınırlar 1 / 3 / sınırsız', () => {
    expect(PAKETLER.every((p) => p.aylik_tl > 0)).toBe(true)
    expect(PAKETLER.map((p) => [p.aylik_tl, p.kitap_siniri])).toEqual([[20, 1], [50, 3], [200, null]])
    expect(paketOzellikleri(PAKETLER[2])).toContain('Görevlerim bölümünde sponsorlu kitap tanıtımı')
    expect(paketOzellikleri(PAKETLER[0])).toEqual(['1 kitap yükleme hakkı'])
  })
  it('abonelik: iptal, bekleyen ve süresi dolmuş abonelik aktif değildir', () => {
    expect(abonelikAktif(ab({}), SIMDI)).toBe(true)
    expect(abonelikAktif(ab({ durum: 'iptal' }), SIMDI)).toBe(false)
    expect(abonelikAktif(ab({ durum: 'bekliyor' }), SIMDI)).toBe(false)
    expect(abonelikAktif(ab({ bitis: '2026-12-01T00:00:00Z' }), SIMDI)).toBe(false)
    expect(abonelikAktif(ab({ bitis: '2027-01-01T00:00:00Z' }), SIMDI)).toBe(true)
    expect(abonelikAktif(null, SIMDI)).toBe(false)
  })
  it('kalan yükleme hakkı pakete göre hesaplanır', () => {
    expect(kalanHak(ab({ paket: 'baslangic' }), 0, PAKETLER, SIMDI)).toBe(1)
    expect(kalanHak(ab({ paket: 'baslangic' }), 1, PAKETLER, SIMDI)).toBe(0)
    expect(kalanHak(ab({ paket: 'standart' }), 1, PAKETLER, SIMDI)).toBe(2)
    expect(kalanHak(ab({ paket: 'pro' }), 40, PAKETLER, SIMDI)).toBeNull()
    expect(kalanHak(ab({ paket: 'pro', durum: 'iptal' }), 0, PAKETLER, SIMDI)).toBe(0)
    expect(kalanHak(null, 0, PAKETLER, SIMDI)).toBe(0)
  })
})

describe('MentaBooks listeleri', () => {
  const liste = [k('a', { ders: 'turkce', sinif: 1, tur: 'test', baslik: 'Hece Testi' }), k('b', { ders: 'matematik', sinif: 2 }), k('c', { ders: 'matematik', sinif: 4, tur: 'foy', magazalar: { id: 'm', ad: 'Ayşe Öğretmen', foto: null } })]
  it('ders, sınıf, tür ve arama filtreleri birlikte çalışır', () => {
    expect(filtrele(liste, {}).length).toBe(3)
    expect(filtrele(liste, { ders: 'matematik' }).map((x) => x.id)).toEqual(['b', 'c'])
    expect(filtrele(liste, { ders: 'matematik', sinif: 4 }).map((x) => x.id)).toEqual(['c'])
    expect(filtrele(liste, { tur: 'test' }).map((x) => x.id)).toEqual(['a'])
    expect(filtrele(liste, { ara: 'HECE' }).map((x) => x.id)).toEqual(['a'])
    expect(filtrele(liste, { ara: 'ayşe' }).map((x) => x.id)).toEqual(['c'])
  })
  it('sponsorlu alan: yalnızca onaylı sponsorlular, öğrencinin sınıfı önce, sıra döner', () => {
    const s = [k('a', { sponsorlu: true, sinif: 3 }), k('b', { sponsorlu: true, sinif: 2 }), k('c', { sponsorlu: true, sinif: 2 }), k('d', { sinif: 2 }), k('e', { sponsorlu: true, sinif: 2, onay: 'bekliyor' })]
    expect(sponsorluSirala(s, 2, 0).map((x) => x.id)).toEqual(['b', 'c', 'a'])
    expect(sponsorluSirala(s, 2, 1).map((x) => x.id)).toEqual(['c', 'b', 'a'])
    expect(sponsorluSirala(s, 3, 0)[0].id).toBe('a')
    expect(sponsorluSirala([], 2, 5)).toEqual([])
  })
  it('bağlantı ve görsel denetimi', () => {
    expect(guvenliBaglanti('https://magaza.com/kitap')).toBe(true)
    expect(guvenliBaglanti('http://magaza.com')).toBe(false)
    expect(guvenliBaglanti('javascript:alert(1)')).toBe(false)
    expect(gorselDenetle({ type: 'image/png', size: 1000 })).toBeNull()
    expect(gorselDenetle({ type: 'application/pdf', size: 1000 })).toMatch(/JPG/)
    expect(gorselDenetle({ type: 'image/png', size: 3_000_000 })).toMatch(/2 MB/)
    expect(kitapHatasi('SINIR_DOLDU: paketin 1 kitaba izin veriyor')).toMatch(/hakkın doldu/)
  })
})
