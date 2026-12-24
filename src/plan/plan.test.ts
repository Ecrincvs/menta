import { describe, expect, it } from 'vitest'
import { gameById } from '../content/games'
import { subjectOpenFor } from '../content/subjects'
import type { Grade } from '../content/types'
import { etkinlikDk, GUN_DK, GUN_ETKINLIK, gunBitti, haftaYazi, konuDurumu, konular, planBul, planEkle, planIsle, planKur, soruHizi, type PlanGirdisi } from './plan'

const H = '2026-12-21'
const girdi = (sinif: Grade, ek: Partial<PlanGirdisi> = {}): PlanGirdisi => ({ sinif, gameResults: {}, sessions: [], letterIdx: 11, ...ek })
const sonuc = (o: Record<string, number>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { lastAccuracy: v }]))

describe('çalışma planı', () => {
  it('her sınıfta 5 gün, sınıfa uygun, tekrarsız; hiçbir ders 2 günü geçmez (3 dersli sınıflar dâhil)', () => {
    for (const s of [1, 2, 3, 4] as Grade[]) {
      const p = planKur(H, girdi(s))
      expect(p.gunler).toHaveLength(5)
      const hepsi = p.gunler.flatMap((g) => g.etkinlikler)
      expect(new Set(hepsi).size).toBe(hepsi.length)
      for (const g of p.gunler) {
        expect(subjectOpenFor(g.ders, s)).toBe(true)
        expect(g.etkinlikler.length).toBeGreaterThan(0)
        expect(p.gunler.filter((x) => x.ders === g.ders).length).toBeLessThanOrEqual(2)
        for (const e of g.etkinlikler) expect(gameById(e)!.grades).toContain(s)
      }
      p.gunler.slice(1).forEach((g, i) => expect(g.ders).not.toBe(p.gunler[i].ders))
    }
  })
  it('süre etkinliklerden hesaplanır; hiçbir gün 30 dakikayı geçmez (yavaş ve hızlı çocuk dâhil)', () => {
    for (const s of [1, 2, 3, 4] as Grade[]) for (const sn of [0, 60, 3000]) {
      const ilk = planKur(H, girdi(s)).gunler
      const g = girdi(s, { gameResults: sonuc(Object.fromEntries(ilk.map((x) => [x.etkinlikler[0], 0.4]))), sessions: sn ? Array.from({ length: 8 }, () => ({ gameId: ilk[0].etkinlikler[0], seconds: sn })) : [] })
      const hiz = soruHizi(g.sessions, s)
      for (const gun of planKur(H, g).gunler) {
        const dk = gun.etkinlikler.reduce((a, e) => a + etkinlikDk(gameById(e)!, s, hiz), 0)
        expect(gun.dk).toBeLessThanOrEqual(GUN_DK[gun.tur])
        expect(dk).toBeLessThanOrEqual(30)
        expect(Math.abs(gun.dk - Math.max(5, dk))).toBeLessThanOrEqual(2.5)
        expect(gun.etkinlikler.length).toBeLessThanOrEqual(GUN_ETKINLIK)
      }
    }
  })
  it('zorlanılan konu haftanın başına gelir ve en zor etkinlikle başlar', () => {
    const p = planKur(H, girdi(4, { gameResults: sonuc({ 'my4-t4-kesir-turu': 0.4, 'my4-t1-sayi-oku': 1, 'tr4-t6-okuma-metin': 0.7 }) }))
    expect(p.gunler[0]).toMatchObject({ ders: 'matematik', konu: 'Kesirler', tur: 'eksik' })
    expect(p.gunler[0].etkinlikler[0]).toBe('my4-t4-kesir-turu')
    expect(p.gunler.find((g) => g.konu === 'Metinler ve Anlama')?.tur).toBe('pekistir')
  })
  it('1. sınıfta öğrenilmemiş harf plana girmez, sıradaki harf girer', () => {
    const p = planKur(H, girdi(1, { letterIdx: -1 }))
    expect(p.gunler).toHaveLength(5)
    const e = p.gunler.flatMap((g) => g.etkinlikler).filter((x) => gameById(x)!.subject === 'turkce')
    expect(e.length).toBeGreaterThan(0)
    for (const x of e) expect(x).toMatch(/^oy-a-/)
  })
  it('konu durumu gerçek sonuçlardan hesaplanır; veri yoksa yüzde yok', () => {
    expect(konuDurumu(konular(girdi(4))).genel).toBe(null)
    const d = konuDurumu(konular(girdi(4, { gameResults: sonuc({ 'my4-t4-kesir-turu': 0.4, 'my4-t1-sayi-oku': 1, 'tr4-t6-okuma-metin': 0.7 }) })))
    expect(d).toMatchObject({ iyi: 1, orta: 1, gelistir: 1 })
    expect(d.genel).toBeCloseTo(0.7)
    expect(d.eksikler.map((k) => k.ad)).toEqual(['Kesirler', 'Metinler ve Anlama'])
  })
  it('etkinlik bitince işaretlenir; plan dışı etkinlik ve başka hafta etkilenmez', () => {
    const p = planKur(H, girdi(2))
    let l = [p]
    expect(planIsle(l, 'yok', H)).toBe(l)
    expect(planIsle(l, p.gunler[0].etkinlikler[0], '2026-12-28')).toBe(l)
    for (const e of p.gunler[0].etkinlikler) l = planIsle(l, e, H)
    expect(gunBitti(l[0], 0)).toBe(true)
    expect(gunBitti(l[0], 1)).toBe(false)
  })
  it('sınıf değişince eski plan kullanılmaz; en çok 6 hafta saklanır', () => {
    let l = [planKur(H, girdi(2))]
    expect(planBul(l, H, 3)).toBeUndefined()
    for (let i = 1; i < 9; i++) l = planEkle(l, planKur(`2027-01-0${i}`, girdi(2)))
    expect(l).toHaveLength(6)
    expect(l.at(-1)!.hafta).toBe('2027-01-08')
  })
  it('hafta yazısı', () => {
    expect(haftaYazi(H)).toBe('21 – 27 Aralık')
    expect(haftaYazi('2026-12-28')).toBe('28 Aralık – 3 Ocak')
  })
})
