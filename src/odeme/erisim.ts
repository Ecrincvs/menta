/** Abonelik bu sürümde yok: hiçbir şey kilitli değil, ekranlar etkinliği buradan açar (asıl kod `odeme` dalında). */
import { sfx } from '../audio/sfx'
import { sureDolduysaDon } from '../state/sureKilidi'
import type { SubjectId } from '../content/types'
import { useGame, type Screen } from '../state/store'

const ac = (hedef: Screen) => { if (sureDolduysaDon()) return; sfx('whoosh'); useGame.getState().go(hedef) }
export const etkinlikAc = (gameId: string) => ac({ name: 'game', gameId })
export const deneyAc = (id: string) => ac({ name: 'deney', id })
export const kutuTestiAc = (ders?: SubjectId) => ac({ name: 'soru-kutusu', test: true, ders })
export const taramaAc = (yol: string, ada: string, no: number) => ac({ name: 'tarama', yol, ada, no })

const ACIK = { tam: false, paketKilidi: (_id: string) => false, yeter: (_paket: string) => true }
export const useKilit = () => ACIK
/** setState yalnız testler içindir */
export const useErisim = Object.assign(<T,>(sec?: (s: { tam: boolean }) => T) => sec?.({ tam: false }), { setState: (_: object) => {} })
export const taramaKilitli = (..._: unknown[]) => false

/** harf adası bitti mi? (adanın oyunu oynanınca) */
export const harfTamam = (gameId: string): string | null => gameId.match(/^oy-([^-]+)-oyun$/)?.[1] ?? null
export const PaketEtiketi = () => null
