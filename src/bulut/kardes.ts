/**
 * KARDEŞLER — bir aile hesabında birkaç çocuk. İlk çocuğun kaydı `ilerleme`, kardeşlerinki `kardesler` tablosundadır; her çocuğun
 * ilerlemesi, süre sınırı ve takma adı ayrıdır (docs/bulut/uyelik.sql). Bu cihazda kimin oynadığı store `cocuk` (null = ilk çocuk).
 * Öğretmenin sınıfı hesabın ilk çocuğuna bağlıdır.
 */
import type { AvatarConfig } from '../characters/avatarTypes'
import type { Grade } from '../content/types'
import { useGame } from '../state/store'
import { bulutVar } from './ayar'
import { ALINMIS, type AdSonucu } from './takmaAd'
import { oku } from './uyelik'

export interface Cocuk { id: string | null; ad: string; sinif: Grade | null; avatar: AvatarConfig | null }
export const EN_COK_KARDES = 3

/** hesaptaki çocukları okur (store `cocuklar`). Sunucuda bölüm kurulmadıysa null kalır ve hiçbir yerde görünmez */
export async function cocuklariGetir(): Promise<Cocuk[] | null> {
  const { hesap, rol, misafir } = useGame.getState()
  if (!bulutVar || !hesap || misafir || rol === 'ogretmen') return null
  try {
    const b = await (await import('./hesap')).bulutIstemci()
    const alan = 'ad:veri->>nickname,sinif:veri->grade,avatar:veri->avatar'
    const [ilk, kardes] = await Promise.all([
      b.from('ilerleme').select(alan).eq('user_id', hesap).maybeSingle(),
      b.from('kardesler').select(`id,${alan}`).eq('hesap', hesap).order('tarih'),
    ])
    if (ilk.error || kardes.error || !ilk.data || useGame.getState().hesap !== hesap) return null
    const cevir = (x: Partial<Cocuk>, id: string | null): Cocuk => ({ id, ad: x.ad || 'Kaşif', sinif: x.sinif ?? null, avatar: x.avatar ?? null })
    const l = [cevir(ilk.data as Partial<Cocuk>, null), ...(kardes.data as unknown as (Cocuk & { id: string })[]).map((x) => cevir(x, x.id))]
    useGame.setState({ cocuklar: l })
    return l
  } catch {
    return null
  }
}

/** ekranda gösterilecek liste: açık çocuğun adı ve resmi her zaman cihazdaki güncel hâliyle */
export function useCocuklar(): Cocuk[] {
  const { cocuklar, cocuk, nickname, grade, avatar } = useGame()
  const ben: Cocuk = { id: cocuk, ad: nickname, sinif: grade, avatar }
  return cocuklar?.some((c) => c.id === cocuk) ? cocuklar.map((c) => (c.id === cocuk ? ben : c)) : [ben]
}

export async function kardesEkle(ad: string, sinif: Grade): Promise<AdSonucu> {
  const r = await oku<{ ok: boolean; neden?: string; oneri?: string[] }>('kardes_ekle', { p_ad: ad.trim(), p_sinif: sinif })
  if (!r.ok) return { ok: false, alinmis: false, hata: r.hata, oneri: [] }
  if (r.veri?.ok) { await cocuklariGetir(); return { ok: true } }
  const n = r.veri?.neden
  if (n === 'alinmis') return { ok: false, alinmis: true, hata: ALINMIS, oneri: (r.veri.oneri ?? []).slice(0, 3) }
  return { ok: false, alinmis: false, hata: n === 'dolu' ? 'Bir hesaba en çok 4 çocuk eklenebilir.' : 'Takma ad en az 2 harf olmalı.', oneri: [] }
}
export async function kardesSil(id: string): Promise<string | null> {
  const r = await oku<null>('kardes_sil', { p_id: id })
  if (!r.ok) return r.hata
  await cocuklariGetir()
  return null
}
