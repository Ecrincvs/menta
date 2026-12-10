/**
 * GELEN ARKADAŞLIK İSTEKLERİ — arkadaşlar kaşif karakterleridir (gerçek kişi değil; veri cihazda kalır).
 * Günde bir kez, henüz arkadaş olmayan kaşiflerden biri ya da ikisi istek gönderir; istekler
 * Oyunlar sekmesindeki "İstekler" kutusunda kabul ya da reddedilene kadar bekler.
 */
import { KARAKTERLER } from '../yarisma/motor'
import { makeRng, shuffle } from '../learning/rng'
import { useGame } from './store'

const bugun = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** Bugün kimler istek gönderir? (saf: aynı gün + aynı durum → aynı sonuç) */
export function gunlukIstekler(gun: string, arkadaslar: string[], bekleyen: string[], red: string[], tumu: string[] = KARAKTERLER.map((k) => k.ad)): string[] {
  if (bekleyen.length >= 3) return []
  const aday = tumu.filter((ad) => !arkadaslar.includes(ad) && !bekleyen.includes(ad) && !red.includes(ad))
  if (!aday.length) return []
  const tohum = [...gun].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
  const rng = makeRng(tohum)
  // ilk gün iki istek (kutu boş görünmesin), sonraki günlerde bir
  return shuffle(rng, aday).slice(0, bekleyen.length === 0 && arkadaslar.length === 0 ? 2 : 1)
}

/** Panel açılınca çağrılır: gün değiştiyse kutuya yeni istek düşer */
export function istekleriGuncelle(simdi = new Date()) {
  const st = useGame.getState()
  const gun = bugun(simdi)
  if (st.istekGunu === gun || st.rol === 'ogretmen') return
  st.istekleriYenile(gunlukIstekler(gun, st.arkadaslar, st.gelenIstekler, st.istekRed), gun)
}
