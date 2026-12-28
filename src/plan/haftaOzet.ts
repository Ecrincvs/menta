/**
 * HAFTALIK ÖZET — veliye isterse giden e-postanın sayıları (docs/bulut/haftalik-ozet.sql). Çocuğun kendi oturum kayıtlarından
 * hesaplanır, hesabın kaydında son iki hafta durur. Saf fonksiyon; yapay zekâ yok.
 */
import { gameById, themeFor } from '../content/games'
import type { Grade } from '../content/types'
import type { SessionLog } from '../state/store'
import { konuAdi } from './plan'

export interface HaftaOzeti { gun: number; dk: number; etkinlik: number; iyi: string[]; zor: string[] }

export function haftaOzeti(oturumlar: SessionLog[], hafta: string, sinif: Grade | null): HaftaOzeti | null {
  const son = new Date(new Date(`${hafta}T00:00:00Z`).getTime() + 7 * 86400000).toISOString().slice(0, 10)
  const h = oturumlar.filter((s) => s.date.slice(0, 10) >= hafta && s.date.slice(0, 10) < son)
  if (!h.length) return null
  const konu = new Map<string, number[]>()
  for (const s of h) {
    const g = s.gameId.startsWith('tarama:') ? undefined : gameById(s.gameId)
    const ad = g && konuAdi(themeFor(g, sinif ?? 1))
    if (ad) konu.set(ad, [...(konu.get(ad) ?? []), s.accuracy])
  }
  const oran = [...konu].map(([ad, l]) => ({ ad, n: l.length, o: l.reduce((a, b) => a + b, 0) / l.length }))
  return {
    gun: Math.min(7, new Set(h.map((s) => s.date.slice(0, 10))).size),
    dk: Math.min(9999, Math.round(h.reduce((a, s) => a + s.seconds, 0) / 60)),
    etkinlik: h.length,
    iyi: oran.filter((x) => x.o >= 0.8).sort((a, b) => b.n - a.n || b.o - a.o).slice(0, 2).map((x) => x.ad),
    zor: oran.filter((x) => x.o < 0.6).sort((a, b) => a.o - b.o).slice(0, 2).map((x) => x.ad),
  }
}
/** bu haftanın özetini yazar, yalnız son iki haftayı tutar */
export function ozetYaz(eski: Record<string, HaftaOzeti>, oturumlar: SessionLog[], hafta: string, sinif: Grade | null): Record<string, HaftaOzeti> {
  const o = haftaOzeti(oturumlar, hafta, sinif)
  if (!o) return eski
  const yeni = Object.fromEntries(Object.entries({ ...eski, [hafta]: o }).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, 2))
  return JSON.stringify(yeni[hafta]) === JSON.stringify(eski[hafta]) ? eski : yeni
}
