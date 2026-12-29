/** SON ÇIKAN ÖĞELER — etkinlik yeniden açılınca önce daha önce çıkmamış nesne ve sorular gelsin diye bu cihazda tutulur (yalnız soru öğeleri, kişisel bilgi yok). */
import { kucuk, ogeler } from '../content/tekrarsiz'
import type { Question } from './quiz/types'

const ANAHTAR = 'mk-son-oge', ETKINLIK = 40, OGE = 80
type Kayit = Record<string, string[]>
/** uzun kimlikler (metinli sorular) kısaltılmaz: karşılaştırma birebirdir; bu yüzden çok uzun olanlar tutulmaz */
const UZUN = 400
const oku = (): Kayit => { try { const k = JSON.parse(localStorage.getItem(ANAHTAR) ?? '{}'); return k && typeof k === 'object' ? k : {} } catch { return {} } }

/** öğe → sırası (büyük = daha yeni) */
export function sonOgeler(id: string): Map<string, number> {
  const l = oku()[id]
  return new Map(Array.isArray(l) ? l.map((x, i) => [x, i]) : [])
}
export function sonOgeYaz(id: string, q: Question) {
  const { [id]: eski, ...kalan } = oku(), yeni = ogeler(q).map(kucuk).filter((x) => x.length <= UZUN)
  const l = [...(Array.isArray(eski) ? eski : []).filter((x) => !yeni.includes(x)), ...yeni].slice(-OGE)
  try { localStorage.setItem(ANAHTAR, JSON.stringify({ ...Object.fromEntries(Object.entries(kalan).slice(-(ETKINLIK - 1))), [id]: l })) } catch { /* depolama dolu: önemli değil */ }
}
