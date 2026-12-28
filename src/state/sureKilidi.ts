/** SÜRE KİLİDİ YARDIMCILARI — kilit bir işin ortasında açılmaz (useSureBekle), ama “Tekrar Oyna” / “Sıradaki” ile de atlanamaz (kilitliyse ana sayfaya). */
import { useEffect } from 'react'
import { dayKey, screenTimeState } from './screenTime'
import { useGame } from './store'

export function sureDurumu(simdi = new Date()) {
  const { limits, usage, extra } = useGame.getState()
  const gun = dayKey(simdi)
  return screenTimeState({ limits, usedToday: usage[gun] ?? 0, extraMin: extra.day === gun ? extra.min : 0, uykuAcik: extra.uyku, now: simdi })
}
/** süre dolduysa ana sayfaya döner (orada “bugünlük bu kadar” açılır) ve true verir */
export function sureDolduysaDon(): boolean {
  if (!sureDurumu().blocked) return false
  useGame.getState().home()
  return true
}
/** aktif olduğu sürece (test, ödev, yarışma sorusu) kilit bekler */
export function useSureBekle(aktif: boolean) {
  useEffect(() => {
    if (!aktif) return undefined
    useGame.setState((s) => ({ sureBekle: s.sureBekle + 1 }))
    return () => {
      useGame.setState((s) => ({ sureBekle: s.sureBekle - 1 }))
    }
  }, [aktif])
}
