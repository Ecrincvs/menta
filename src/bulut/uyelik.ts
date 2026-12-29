/**
 * ÜYELİK — aile üyeliğinin ek bilgileri ve öğretmen ↔ sınıf ↔ öğrenci bağı (sunucu işlevleri: docs/bulut/uyelik.sql).
 * Veli ile çocuk aynı hesabı kullandığı için aralarında bağ kurulmaz; sınıfa öğretmenin koduyla katılınır.
 */
import { useGame } from '../state/store'
import type { Grade } from '../content/types'
import { bulutVar } from './ayar'
import type { Rol } from './rolKilidi'

/* hesap.ts bu dosyayı kullanır; döngü olmasın diye istemci gerektiğinde alınır */
const BASKA_HESAP = 'baska-hesap'
async function rpc<T>(ad: string, par?: Record<string, unknown>): Promise<T> {
  const b = await (await import('./hesap')).bulutIstemci()
  // tarayıcıda tek oturum vardır: başka sekmede başka hesaba girildiyse bu sekmenin işi o hesapla yapılmasın
  const { hesap, oturum } = useGame.getState()
  if (oturum && hesap) {
    const { data: o } = await b.auth.getSession()
    if (o.session && o.session.user.id !== hesap) throw new Error(BASKA_HESAP)
  }
  const { data, error } = await b.rpc(ad, par)
  if (error) throw error
  return data as T
}
const NEDEN: Record<string, string> = {
  kod: 'Bu sınıf kodu bulunamadı. Öğretmenin verdiği kodu kontrol edip yeniden yaz.',
  cok: 'Çok fazla deneme yapıldı. 15 dakika sonra yeniden dene.',
  dolu: 'Sınıra ulaşıldı; yeni kayıt eklenemiyor.',
  sinif: 'Bu sınıf bulunamadı.',
  odev: 'Ödevin adını yaz ve en az bir soru ekle.',
  buyuk: 'Ödevdeki görseller çok yer kaplıyor. Birkaç görseli kaldır ya da ödevi ikiye böl.',
  ogrenci: 'Seçtiğin öğrencilerden biri artık bu sınıfta değil. Öğrencileri yeniden seç.',
  grup: 'Gruplar uygun değil: her grupta en az 2, en çok soru sayısı kadar öğrenci olmalı.',
  bilgi: 'Sınıfın adını yaz ve kaçıncı sınıf olduğunu seç.',
}
const YOK = 'Bu işlem için hesap sunucusu gerekiyor.'
const hataMetni = (e: unknown) => {
  const m = String((e as { message?: string })?.message ?? e)
  console.warn('[uyelik]', m)
  if (m === BASKA_HESAP) return 'Başka bir sekmede başka bir hesaba girildi. Aynı tarayıcıda iki hesap birlikte açık kalmaz. Bu hesabı gizli pencerede ya da başka bir cihazda aç.'
  return /fetch|network|load failed/i.test(m) ? 'İnternete bağlanılamadı. Bağlantını kontrol et.' : /could not find|schema cache|does not exist/i.test(m) ? 'Bu bölüm sunucuda henüz açılmadı.' : 'İşlem yapılamadı. Biraz sonra yeniden dene.'
}
export type Yanit<T = object> = ({ ok: true } & T) | { ok: false; hata: string }
export async function dene<T>(ad: string, par?: Record<string, unknown>): Promise<Yanit<T>> {
  if (!bulutVar) return { ok: false, hata: YOK }
  try {
    const r = await rpc<{ ok: boolean; neden?: string } & T>(ad, par)
    return r?.ok ? { ...r, ok: true } : { ok: false, hata: NEDEN[r?.neden ?? ''] ?? NEDEN.kod }
  } catch (e) {
    return { ok: false, hata: hataMetni(e) }
  }
}
/** değer döndüren işlevler; hata olursa iletisi */
export async function oku<T>(ad: string, par?: Record<string, unknown>): Promise<Yanit<{ veri: T }>> {
  if (!bulutVar) return { ok: false, hata: YOK }
  try {
    return { ok: true, veri: await rpc<T>(ad, par) }
  } catch (e) {
    return { ok: false, hata: hataMetni(e) }
  }
}
/** kod alanı: yalnızca harf ve rakam, büyük harf (Türkçe klavyedeki i/ı kodda hiç geçmez) */
export const bagKodu = (k: string, boy: number) => k.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, boy)

type Oyun = ReturnType<typeof useGame.getState>
/* ---------------------------------------------------------------- sınıf */
export interface SinifOgrencisi { id: string; veri: Partial<Pick<Oyun, 'nickname' | 'grade' | 'stars' | 'xp' | 'gameResults' | 'sessions'>> }
export interface Sinif { id: string; ad: string; seviye: Grade; kod: string; ogrenciler: SinifOgrencisi[] }
export const siniflarim = () => oku<Sinif[]>('siniflarim')
export const sinifAc = (ad: string, seviye: number) => dene<{ id: string; kod: string }>('sinif_ac', { p_ad: ad, p_seviye: seviye })
export const sinifSil = (id: string) => oku<null>('sinif_sil', { p_sinif: id })
export const siniftanCikar = (sinif: string, ogrenci: string) => oku<null>('siniftan_cikar', { p_sinif: sinif, p_ogrenci: ogrenci })
export const katildigimSiniflar = () => oku<{ id: string; ad: string; seviye: Grade }[]>('katildigim_siniflar')
export const siniftanAyril = (id: string) => oku<null>('siniftan_ayril', { p_sinif: id })
/** sınıfa katılır; öğrencinin sınıfı henüz seçilmediyse sınıfın seviyesi yazılır */
export async function sinifaKatil(kod: string) {
  const k = bagKodu(kod, 6)
  const r = await dene<{ id: string; ad: string; seviye: Grade }>('sinifa_katil', { p_kod: k })
  if (!r.ok && r.hata === NEDEN.kod) {
    // sunucu, sınıfı açan hesabın kendi sınıfına katılmasını da “yanlış kod” sayar
    const benim = await siniflarim()
    if (benim.ok && benim.veri.some((s) => s.kod === k)) return { ok: false as const, hata: 'Bu sınıfı bu hesapla sen açtın. Öğrenci olarak katılmak için başka bir e-postayla aile hesabı aç.' }
  }
  if (r.ok && useGame.getState().grade === null) useGame.getState().setGrade(r.seviye)
  return r
}

/* ---------------------------------------------------------------- üye olurken yazılanlar (hesap açılınca bir kez uygulanır) */
/** üyelik kartı. Öğrenci, Veli ve Sınıf aynı aile hesabını açar (tek e-posta); Sınıf kartında ayrıca öğretmenin kodu yazılır */
export type Tur = 'ogrenci' | 'ogretmen' | 'veli' | 'sinif'
export const turRolu = (t: Tur): Rol => (t === 'ogretmen' ? 'ogretmen' : 'ogrenci')
/** aile üyeliğinde çocuğun sınıfı; kod ekranı boyunca giriş sayfası saklar */
export interface Ek { sinif?: Grade; /** katılınacak sınıfın kodu */ kod?: string }
export function ekiUygula(ek: Ek | undefined): void {
  if (ek?.sinif) useGame.getState().setGrade(ek.sinif)
}
