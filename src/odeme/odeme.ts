/** Veli Premium: ödeme sunucusuyla konuşan istemci. */
import { bulutVar } from '../bulut/ayar'
import { ODEME_ACIK } from './ayar'
import type { PaketKodu, Plan } from './paketler'
import { SATIS_TARIHI } from './satis'

export interface Abonelik { premium: boolean; plan: 'ucretsiz' | Plan; /** ödeme olmadan her şeye erişen hesap */ tamErisim: boolean; /** ödeme sayfası açıldı, sonucu henüz kesinleşmedi */ bekleyen?: boolean; durum: string; paket: PaketKodu | null; bitis: string | null; iptalEdilecek: boolean; faturaVar: boolean }

const YAZI: Record<string, string> = {
  giris_gerekli: 'Premium için önce hesabınla giriş yapmalısın.',
  zaten_abone: 'Bu hesapta zaten bir abonelik var. “Aboneliği yönet”e dokun.',
  odeme_isleniyor: 'Ödemen alındı, paketin açılıyor. Birkaç dakika sonra bu sayfayı yeniden aç.',
  abonelik_yok: 'Bu hesapta abonelik bulunamadı.',
  stripe_anahtari_yok: 'Ödeme sistemi henüz kurulmadı.',
  billing_ayari_yok: 'Ödeme sistemi henüz kurulmadı.',
  fatura_gecersiz: 'Bilgilerde eksik ya da hatalı bir yer var. Kontrol edip yeniden dene.',
  kart_yok: 'Kart, ilk ödemeden sonra değiştirilebilir.',
  iptal_edilemedi: 'Abonelik şu an değiştirilemiyor. Biraz sonra yeniden dene.',
  satis_kapali: 'Abonelik satışı henüz başlamadı.',
  fiyat_yok: 'Ödeme sistemi henüz kurulmadı.',
  onay_gerekli: 'Satış sözleşmesi yenilendi. Sayfayı yenileyip yeniden dene.',
  tekrar_dene: 'Az önce başka bir ödeme sayfası açıldı. Biraz bekleyip yeniden dene.',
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

/** tazele: ödeme sayfasından dönünce billing'e yeniden sorulur */
export const aboneligiGetir = (tazele = false) => iste<Abonelik>('GET', `/durum${tazele ? '?tazele=1' : ''}`)
const git = (adres: string, ne: 'odeme' | 'kart') => {
  sessionStorage.setItem(DONUS, ne)
  location.assign(adres)
}
/** Satın alan velinin fatura bilgisi: yalnızca billing'e gider, MentaDers'te saklanmaz */
export interface Fatura { ad: string; soyad: string; adres: string; sehir: string; postaKodu: string }
/** Yalnız veli satış sözleşmesini onayladıktan sonra çağrılır (onay sunucuda kaydedilir).
 *  Fatura bilgisi ilk satın almada gerekir; yoksa 'fatura_gerekli' hatası döner */
export const odemeyeGit = async (paket: PaketKodu, fatura?: Fatura) => git((await iste<{ adres: string }>('POST', '/baslat', { paket, fatura, onay: SATIS_TARIHI })).adres, 'odeme')
/** kart Stripe'ın sayfasında değiştirilir */
export const kartDegistir = async () => git((await iste<{ adres: string }>('POST', '/kart')).adres, 'kart')
/** abonelik dönem sonunda biter; geriAl bunu iptal eder */
export const aboneligiIptalEt = (geriAl = false) => iste<Abonelik>('POST', geriAl ? '/iptal-geri' : '/iptal')

const DONUS = 'mk-odeme-gidis'
export type OdemeDonusu = 'tamam' | 'vazgecildi' | 'yonet'
/** Stripe'tan dönüldüyse (?odeme=…) sonucu verir. Yalnızca bu sekmeden ödemeye gidildiyse geçerlidir. */
export function odemeDonusu(): OdemeDonusu | null {
  if (!ODEME_ACIK) return null
  const d = new URLSearchParams(location.search).get('odeme')
  const ne = sessionStorage.getItem(DONUS)
  if (!ne || (d !== 'tamam' && d !== 'vazgecildi')) return null
  return ne === 'kart' ? 'yonet' : d // kart sayfası da aynı adreslere döner
}
export function odemeDonusuTemizle() {
  sessionStorage.removeItem(DONUS)
  if (new URLSearchParams(location.search).has('odeme')) history.replaceState(null, '', location.pathname)
}
export const aboneligiKapat = () => iste<{ ok: true }>('POST', '/kapat')
