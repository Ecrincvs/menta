/**
 * VELİ ONAYI — ayrı bir veli şifresi yoktur (proje sahibi 2026-12-28): süre sınırı, satın alma ve hesap silme, öğrenci hesabına
 * girerken kullanılan e-postanın kendi şifresiyle onaylanır. Ebeveyn Paneli aynı hesapla, şifre sorulmadan açılır.
 */
import { bulutVar } from './ayar'
import { kilitSuresi, yerelOturumGecerli, yerelSifreDogru, type Denetim } from './yerelHesap'
import { useGame } from '../state/store'

const DENEME = 'mk-veli-deneme'
type Deneme = { yanlis: number; son: number }
const denemeOku = (): Deneme => {
  try {
    return { yanlis: 0, son: 0, ...(JSON.parse(localStorage.getItem(DENEME) ?? '{}') as Partial<Deneme>) }
  } catch {
    return { yanlis: 0, son: 0 }
  }
}

/** şifresi sorulabilecek bir hesap açık mı? (misafirde ve hesapsız kullanımda yazılı işlem sorulur) */
export const hesapAcik = () => {
  const s = useGame.getState()
  return s.oturum && !s.misafir && (bulutVar ? !!s.hesap : yerelOturumGecerli())
}

/** girilen şifreyi denetler; art arda 5 yanlıştan sonra kısa süre kilitlenir (çocuk deneyerek bulmasın) */
export async function hesapSifresiDogru(sifre: string, simdi = Date.now()): Promise<Denetim> {
  if (!bulutVar) return yerelSifreDogru(sifre)
  const d = denemeOku()
  const kalan = d.son + kilitSuresi(d.yanlis) - simdi
  if (kalan > 0) return { ok: false, hata: `Çok fazla yanlış deneme yapıldı. ${Math.ceil(kalan / 60_000)} dakika sonra yeniden deneyin.` }
  const r = await (await import('./hesap')).sifreDogru(sifre)
  try {
    if (r.ok) localStorage.removeItem(DENEME)
    else if (r.yanlis) localStorage.setItem(DENEME, JSON.stringify({ yanlis: d.yanlis + 1, son: simdi }))
  } catch {
    /* depolama kapalı */
  }
  return r
}
