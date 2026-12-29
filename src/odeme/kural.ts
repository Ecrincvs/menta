/**
 * ÜCRETSİZ PAKET KURALI — her konunun ilk 4 etkinliği ücretsizdir (saf; testli).
 * Konu = harf adası, tema adası, öğrenme alanı adası; serbest oyunlarda ders ekranındaki tema başlığı; Menta Lab'de sınıf.
 * Sıra ekrandakiyle aynıdır: önce etkinlikler, sonra adanın oyunları.
 */
import { GAMES, gamesFor, themeFor } from '../content/games'
import { STAGES } from '../content/okumaYazma'
import { harfOyunlari } from '../content/okumaYazmaGames'
import { TEMALAR } from '../content/generators/matYolu'
import { ALANLAR } from '../content/generators/hbYolu'
import { temaOyunlari } from '../content/matYoluGames'
import { alanOyunlari } from '../content/hbYoluGames'
import { adaOyunlari, YOLLAR } from '../content/yollar'
import { DENEYLER, deneyKaydi } from '../lab/experimentsData'
import type { GameMeta, Grade } from '../content/types'
import type { Plan } from './paketler'

export const UCRETSIZ_ETKINLIK = 4
export type ErisimPlani = 'ucretsiz' | Plan
const SIRA: Record<ErisimPlani, number> = { ucretsiz: 0, plus: 1, pro: 2 }
/** elindeki paket, istenen paketin özelliklerini kapsıyor mu? */
export const planYeter = (plan: ErisimPlani, gerek: Plan) => SIRA[plan] >= SIRA[gerek]

let ucretliler: Map<Grade | 0, Set<string>> | null = null
function kur() {
  const m = new Map<Grade | 0, Set<string>>()
  const yaz = (sinif: Grade | 0, liste: { id: string }[]) => {
    const s = m.get(sinif) ?? new Set<string>()
    for (const g of liste.slice(UCRETSIZ_ETKINLIK)) s.add(g.id)
    m.set(sinif, s)
  }
  const ada = ({ acts, games }: { acts: GameMeta[]; games: GameMeta[] }) => yaz(0, [...acts, ...games])
  for (const s of STAGES) yaz(0, harfOyunlari(s.letter))
  for (const t of TEMALAR) ada(temaOyunlari(t.id))
  for (const t of ALANLAR) ada(alanOyunlari(t.id))
  for (const y of YOLLAR) for (const t of y.adalar) ada(adaOyunlari(y.id, t.id))
  for (const sinif of [1, 2, 3, 4]) yaz(0, DENEYLER.filter((d) => d.sinif === sinif).map((d) => ({ id: deneyKaydi(d.id) })))
  // serbest oyunlar: aynı oyun farklı sınıfta farklı temada olabilir
  for (const sinif of [1, 2, 3, 4] as Grade[])
    for (const ders of new Set(GAMES.map((g) => g.subject))) {
      const temalar = new Map<string, GameMeta[]>()
      for (const g of gamesFor(ders, sinif)) temalar.set(themeFor(g, sinif), [...(temalar.get(themeFor(g, sinif)) ?? []), g])
      for (const l of temalar.values()) yaz(sinif, l)
    }
  return m
}
/** bu etkinlik ücretsiz paketin dışında mı? */
export function ucretliMi(gameId: string, sinif: Grade | null): boolean {
  ucretliler ??= kur()
  return !!ucretliler.get(0)?.has(gameId) || !!ucretliler.get(sinif ?? 1)?.has(gameId)
}
/** harf adasının ücretsiz etkinliklerinin hepsi bitti mi? (oyunu kilitli olan kullanıcı yolda takılmasın, sonraki harf açılsın) */
export const harfinUcretsiziBitti = (harf: string, sonuclar: Record<string, unknown>) =>
  harfOyunlari(harf).slice(0, UCRETSIZ_ETKINLIK).every((g) => !!sonuclar[g.id])
