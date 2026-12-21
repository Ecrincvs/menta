/** Veli Premium: ödeme sunucusuyla konuşan istemci. Ekranlar yalnızca ebeveyn kapısının arkasından çağırır. */
import { bulutVar } from '../bulut/ayar'
import { ODEME_ACIK } from './ayar'
import type { PaketKodu } from './paketler'

export interface Abonelik { premium: boolean; durum: string; paket: PaketKodu | null; bitis: string | null; iptalEdilecek: boolean; faturaVar: boolean }

const YAZI: Record<string, string> = {
  giris_gerekli: 'Premium için önce hesabınla giriş yapmalısın.',
  zaten_abone: 'Bu hesapta zaten bir abonelik var. “Aboneliği yönet”e dokun.',
  abonelik_yok: 'Bu hesapta abonelik bulunamadı.',
  stripe_anahtari_yok: 'Ödeme sistemi henüz kurulmadı.',
  fiyat_yok: 'Ödeme sistemi henüz kurulmadı.',
}
export class OdemeHatasi extends Error {
  kod: string
  constructor(kod: string) {
    super(YAZI[kod] ?? 'Ödeme sunucusuna ulaşılamadı. Biraz sonra yeniden dene.')
    this.kod = kod
  }
}

async function iste<T>(yontem: 'GET' | 'POST', yol: string, veri?: unknown): Promise<T> {
  if (!ODEME_ACIK) throw new OdemeHatasi('kapali')
  const baslik: Record<string, string> = { 'content-type': 'application/json' }
  if (!bulutVar) throw new OdemeHatasi('giris_gerekli')
  const { bulutIstemci } = await import('../bulut/hesap')
  const { data } = await (await bulutIstemci()).auth.getSession()
  if (!data.session) throw new OdemeHatasi('giris_gerekli')
  baslik.authorization = `Bearer ${data.session.access_token}`
  let y: Response
  try {
    y = await fetch(`/api/odeme${yol}`, { method: yontem, headers: baslik, body: veri ? JSON.stringify(veri) : undefined })
  } catch {
    throw new OdemeHatasi('baglanti')
  }
  const c = await y.json().catch(() => null)
  if (!y.ok || !c) throw new OdemeHatasi(c?.hata ?? 'baglanti')
  return c as T
}

/** tazele: ödeme sayfasından dönünce Stripe'a yeniden sorulur */
export const aboneligiGetir = (tazele = false) => iste<Abonelik>('GET', `/durum${tazele ? '?tazele=1' : ''}`)
const git = (adres: string) => {
  sessionStorage.setItem(DONUS, '1')
  location.assign(adres)
}
export const odemeyeGit = async (paket: PaketKodu) => git((await iste<{ adres: string }>('POST', '/baslat', { paket })).adres)
export const aboneligiYonet = async () => git((await iste<{ adres: string }>('POST', '/yonet')).adres)

const DONUS = 'mk-odeme-gidis'
export type OdemeDonusu = 'tamam' | 'vazgecildi' | 'yonet'
/** Stripe'tan dönüldüyse (?odeme=…) sonucu verir. Yalnızca bu sekmeden ödemeye gidildiyse geçerlidir: adres yazarak ebeveyn kapısı aşılamaz. */
export function odemeDonusu(): OdemeDonusu | null {
  if (!ODEME_ACIK) return null
  const d = new URLSearchParams(location.search).get('odeme')
  return sessionStorage.getItem(DONUS) && (d === 'tamam' || d === 'vazgecildi' || d === 'yonet') ? d : null
}
export function odemeDonusuTemizle() {
  sessionStorage.removeItem(DONUS)
  if (new URLSearchParams(location.search).has('odeme')) history.replaceState(null, '', location.pathname)
}
export const aboneligiKapat = () => iste<{ ok: true }>('POST', '/kapat')
