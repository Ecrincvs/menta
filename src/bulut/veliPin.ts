/**
 * VELİ ŞİFRESİ — veli ve çocuk aynı e-postayı (tek aile hesabı) kullanır; Ebeveyn Paneli’nin Ayarlar bölümü ve satın alma bu 4 haneli şifreyle açılır.
 * Şifre düz yazıyla saklanmaz: kayıttaki `veliPin` = "tuz$özet". Unutulursa hesabın şifresiyle yenilenir (hesapSifresiDogru).
 */
import { kilitSuresi, sifreOzeti, yeniTuz, yerelSifreDogru, type Denetim } from './yerelHesap'
import { bulutVar } from './ayar'

export const pinTemizle = (s: string) => s.replace(/\D/g, '').slice(0, 4)
export const pinTam = (s: string) => /^\d{4}$/.test(s)

export async function pinOzeti(pin: string): Promise<string> {
  const tuz = yeniTuz()
  return `${tuz}$${await sifreOzeti(pin, tuz)}`
}
async function uyuyor(pin: string, kayit: string): Promise<boolean> {
  const [tuz, ozet] = kayit.split('$')
  if (!tuz || !ozet) return false
  return (await sifreOzeti(pin, tuz)) === ozet
}

const DENEME = 'mk-veli-deneme'
type Deneme = { yanlis: number; son: number }
const denemeOku = (): Deneme => {
  try {
    return { yanlis: 0, son: 0, ...(JSON.parse(localStorage.getItem(DENEME) ?? '{}') as Partial<Deneme>) }
  } catch {
    return { yanlis: 0, son: 0 }
  }
}
export function pinDenemeSil() {
  try {
    localStorage.removeItem(DENEME)
  } catch {
    /* depolama kapalı */
  }
}

/** girilen şifreyi denetler; 5 yanlıştan sonra kısa süre kilitlenir (çocuk deneyerek bulmasın) */
export async function pinDene(pin: string, kayit: string, simdi = Date.now()): Promise<Denetim> {
  const d = denemeOku()
  const kalan = d.son + kilitSuresi(d.yanlis) - simdi
  if (kalan > 0) return { ok: false, hata: `Çok fazla yanlış deneme yapıldı. ${Math.ceil(kalan / 60_000)} dakika sonra yeniden deneyin.` }
  if (await uyuyor(pin, kayit)) {
    pinDenemeSil()
    return { ok: true }
  }
  try {
    localStorage.setItem(DENEME, JSON.stringify({ yanlis: d.yanlis + 1, son: simdi }))
  } catch {
    /* depolama kapalı */
  }
  return { ok: false, hata: 'Veli şifresi yanlış.' }
}

/** veli şifresi unutulunca: açık olan hesabın kendi şifresi doğru mu? */
export const hesapSifresiDogru = async (sifre: string): Promise<Denetim> =>
  bulutVar ? (await import('./hesap')).sifreDogru(sifre) : yerelSifreDogru(sifre)
