/**
 * TAKMA AD — her aile hesabının takma adı farklıdır (kullanıcı adı gibi). Büyük/küçük harf, boşluk, noktalama ve Türkçe harf
 * farkı sayılmaz: “Ecrin”, “ecrin” ve “ECRİN” aynı addır. Kural sunucudadır (docs/bulut/uyelik.sql → takma_ad_bak / takma_ad_al).
 * Sunucuda henüz kurulmadıysa ya da internet yoksa ad engellenmez; bir sonraki girişte yeniden ayırtılır.
 */
import { KARAKTERLER } from '../yarisma/motor'
import { useGame } from '../state/store'
import { bulutVar } from './ayar'
import { oku } from './uyelik'

const FARK: Record<string, string> = { ı: 'i', ş: 's', ğ: 'g', ü: 'u', ö: 'o', ç: 'c', â: 'a', î: 'i', û: 'u' }
export const adAnahtari = (ad: string) => ad.toLocaleLowerCase('tr').replace(/[ışğüöçâîû]/g, (h) => FARK[h]).replace(/[\s\p{P}]/gu, '')
/** uygulamanın kendi adları (kaşif karakterleri, hesapsız kullanım) */
const AYRILMIS = new Set([...KARAKTERLER.map((k) => k.ad), 'Kaşif', 'Misafir', 'MentaDers', 'Öğretmen', 'Veli'].map(adAnahtari))

export type AdSonucu = { ok: true } | { ok: false; alinmis: boolean; hata: string; oneri: string[] }
export const ALINMIS = 'Bu takma ad alınmış. Başka bir ad seç.'
type Yanit = { bos?: boolean; ok?: boolean; neden?: string; oneri?: string[] } | null

async function sor(islev: 'takma_ad_bak' | 'takma_ad_al', ad: string): Promise<AdSonucu> {
  const a = ad.trim()
  if (adAnahtari(a).length < 2) return { ok: false, alinmis: false, hata: 'Takma ad en az 2 harf olmalı.', oneri: [] }
  const ayrilmis = AYRILMIS.has(adAnahtari(a))
  if (!bulutVar) return ayrilmis ? { ok: false, alinmis: true, hata: ALINMIS, oneri: [] } : { ok: true }
  const r = await oku<Yanit>(ayrilmis ? 'takma_ad_bak' : islev, { p_ad: a, ...(islev === 'takma_ad_al' && !ayrilmis && useGame.getState().cocuk ? { p_cocuk: useGame.getState().cocuk } : {}) })
  const y = r.ok ? r.veri : null
  if (!ayrilmis && (!y || y.bos || y.ok)) return { ok: true }
  return { ok: false, alinmis: true, hata: ALINMIS, oneri: (y?.oneri ?? []).slice(0, 3) }
}
/** ad boşta mı? (üye olurken, henüz hesap yokken) */
export const adBos = (ad: string) => sor('takma_ad_bak', ad)
/** adı açık hesaba ayırtır; hesabın önceki adı boşa çıkar */
export const adAyirt = (ad: string) => sor('takma_ad_al', ad)

/** takma adı değiştirir: önce sunucuda ayırtılır, alınmışsa eski ad kalır */
export async function adDegistir(ad: string): Promise<AdSonucu> {
  const st = useGame.getState()
  if (ad.trim() === st.nickname) return { ok: true }
  const r: AdSonucu = st.rol === 'ogretmen' || st.misafir || !st.hesap ? { ok: true } : await adAyirt(ad)
  if (r.ok) useGame.getState().setNickname(ad.trim())
  return r
}
