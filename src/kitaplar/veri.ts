/**
 * MENTABOOKS — sunucu katmanı (Supabase). Bütün yetki ve sınır denetimleri veritabanındadır
 * (docs/bulut/mentabooks.sql); buradaki işlevler yalnızca çağırır ve hatayı Türkçeye çevirir.
 * Hesap sunucusu bağlı değilse (bulutVar = false) okuma işlevleri boş liste, yazma işlevleri hata döner.
 */
import { bulutIstemci, bulutVar } from '../bulut/hesap'
import { gorselDenetle, kitapHatasi, PAKETLER, type Abonelik, type Kitap, type Magaza, type Paket, type PaketKod } from './tipler'

export { bulutVar }
export type Sonuc<T = void> = { ok: true; veri: T } | { ok: false; hata: string }
const hata = (e: unknown): { ok: false; hata: string } => ({ ok: false, hata: kitapHatasi(e instanceof Error ? e.message : typeof e === 'object' && e && 'message' in e ? String((e as { message: unknown }).message) : String(e)) })
const KAPALI = { ok: false as const, hata: 'Kitaplar bölümü için hesap sunucusu henüz bağlı değil.' }
const KITAP_ALAN = '*, magazalar(id, ad, foto)'

/** depodaki yolun herkese açık adresi */
export function gorselAdresi(yol: string | null | undefined): string | null {
  if (!yol || !bulutVar) return null
  return `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/kitaplar/${yol.split('/').map(encodeURIComponent).join('/')}`
}

export async function oturumKimligi(): Promise<string | null> {
  if (!bulutVar) return null
  const b = await bulutIstemci()
  return (await b.auth.getSession()).data.session?.user.id ?? null
}

/* ------------------------------------------------------------------ vitrin (herkes) */
/** Onaylı ve mağazası aktif kitaplar (görünürlüğü satır güvenliği belirler) */
export async function vitrinKitaplari(): Promise<Sonuc<Kitap[]>> {
  if (!bulutVar) return { ok: true, veri: [] }
  try {
    const b = await bulutIstemci()
    const { data, error } = await b.from('kitaplar').select(KITAP_ALAN).eq('onay', 'onayli').order('one_cikan', { ascending: false }).order('goruntulenme', { ascending: false }).limit(300)
    if (error) return hata(error)
    return { ok: true, veri: (data ?? []) as Kitap[] }
  } catch (e) {
    return hata(e)
  }
}
export async function kitapGetir(id: string): Promise<Sonuc<Kitap | null>> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { data, error } = await b.from('kitaplar').select(KITAP_ALAN).eq('id', id).maybeSingle()
    if (error) return hata(error)
    return { ok: true, veri: (data as Kitap | null) ?? null }
  } catch (e) {
    return hata(e)
  }
}
/** sayfa açıldığında sayaç artar (kişi bilgisi tutulmaz) */
export async function kitapGoruntulendi(id: string): Promise<void> {
  if (!bulutVar) return
  try {
    const b = await bulutIstemci()
    await b.rpc('kitap_goruntule', { p_kitap: id })
  } catch {
    /* sayaç kritik değil */
  }
}
export async function aktifMagazalar(): Promise<Sonuc<(Magaza & { kitap_sayisi: number })[]>> {
  if (!bulutVar) return { ok: true, veri: [] }
  try {
    const b = await bulutIstemci()
    const { data, error } = await b.from('magazalar').select('*, kitaplar(count)').eq('askida', false).eq('kitaplar.onay', 'onayli').limit(200)
    if (error) return hata(error)
    const liste = ((data ?? []) as (Magaza & { kitaplar: { count: number }[] })[]).map((m) => ({ ...m, kitap_sayisi: m.kitaplar?.[0]?.count ?? 0 }))
    return { ok: true, veri: liste.sort((x, y) => y.kitap_sayisi - x.kitap_sayisi) }
  } catch (e) {
    return hata(e)
  }
}
export async function magazaGetir(id: string): Promise<Sonuc<{ magaza: Magaza; kitaplar: Kitap[] } | null>> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { data: m, error } = await b.from('magazalar').select('*').eq('id', id).maybeSingle()
    if (error) return hata(error)
    if (!m) return { ok: true, veri: null }
    const { data: k, error: e2 } = await b.from('kitaplar').select(KITAP_ALAN).eq('magaza', id).eq('onay', 'onayli').order('olusturma', { ascending: false })
    if (e2) return hata(e2)
    return { ok: true, veri: { magaza: m as Magaza, kitaplar: (k ?? []) as Kitap[] } }
  } catch (e) {
    return hata(e)
  }
}

/* ------------------------------------------------------------------ öğretmen */
export interface BenimMagazam {
  magaza: Magaza | null
  kitaplar: Kitap[]
  abonelik: Abonelik | null
  paketler: Paket[]
}
export async function benimMagazam(): Promise<Sonuc<BenimMagazam>> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const uid = await oturumKimligi()
    if (!uid) return { ok: false, hata: 'Önce hesabınla giriş yapmalısın.' }
    const [m, a, p] = await Promise.all([b.from('magazalar').select('*').eq('sahip', uid).maybeSingle(), b.from('abonelikler').select('*').eq('sahip', uid).maybeSingle(), b.from('paketler').select('*').order('sira')])
    if (m.error) return hata(m.error)
    if (a.error) return hata(a.error)
    const magaza = (m.data as Magaza | null) ?? null
    let kitaplar: Kitap[] = []
    if (magaza) {
      const k = await b.from('kitaplar').select('*').eq('magaza', magaza.id).order('olusturma', { ascending: false })
      if (k.error) return hata(k.error)
      kitaplar = (k.data ?? []) as Kitap[]
    }
    return { ok: true, veri: { magaza, kitaplar, abonelik: (a.data as Abonelik | null) ?? null, paketler: p.error || !p.data?.length ? PAKETLER : (p.data as Paket[]) } }
  } catch (e) {
    return hata(e)
  }
}
export type MagazaGirdi = Pick<Magaza, 'ad' | 'biyografi' | 'uzmanlik' | 'foto' | 'sosyal'>
export async function magazaKaydet(g: MagazaGirdi, id?: string): Promise<Sonuc<Magaza>> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const uid = await oturumKimligi()
    if (!uid) return { ok: false, hata: 'Önce hesabınla giriş yapmalısın.' }
    const sosyal = Object.fromEntries(Object.entries(g.sosyal).filter(([, v]) => v && v.trim()).map(([k, v]) => [k, v!.trim()]))
    const satir = { ad: g.ad.trim(), biyografi: g.biyografi.trim(), uzmanlik: g.uzmanlik.trim(), foto: g.foto, sosyal }
    const q = id ? b.from('magazalar').update(satir).eq('id', id).select('*').single() : b.from('magazalar').insert({ ...satir, sahip: uid }).select('*').single()
    const { data, error } = await q
    if (error) return hata(error)
    return { ok: true, veri: data as Magaza }
  } catch (e) {
    return hata(e)
  }
}
export type KitapGirdi = Pick<Kitap, 'baslik' | 'aciklama' | 'tur' | 'ders' | 'sinif' | 'kapak' | 'ornekler' | 'satin_alma'>
/** Ekleme sınırı sunucuda denetlenir: hak dolduysa SINIR_DOLDU, abonelik yoksa ABONELIK_YOK döner */
export async function kitapKaydet(magazaId: string, g: KitapGirdi, id?: string): Promise<Sonuc<Kitap>> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const satir = { baslik: g.baslik.trim(), aciklama: g.aciklama.trim(), tur: g.tur, ders: g.ders, sinif: g.sinif, kapak: g.kapak, ornekler: g.ornekler, satin_alma: g.satin_alma.trim() }
    const q = id ? b.from('kitaplar').update(satir).eq('id', id).select('*').single() : b.from('kitaplar').insert({ ...satir, magaza: magazaId }).select('*').single()
    const { data, error } = await q
    if (error) return hata(error)
    return { ok: true, veri: data as Kitap }
  } catch (e) {
    return hata(e)
  }
}
export async function kitapSil(k: Pick<Kitap, 'id' | 'kapak' | 'ornekler'>): Promise<Sonuc> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { error } = await b.from('kitaplar').delete().eq('id', k.id)
    if (error) return hata(error)
    const dosyalar = [k.kapak, ...k.ornekler].filter((x): x is string => !!x)
    if (dosyalar.length) await b.storage.from('kitaplar').remove(dosyalar).catch(() => {})
    return { ok: true, veri: undefined }
  } catch (e) {
    return hata(e)
  }
}
/** Görseli kullanıcının kendi klasörüne yükler; dönen değer depodaki yoldur */
export async function gorselYukle(dosya: File, onEk: 'kapak' | 'ornek' | 'profil'): Promise<Sonuc<string>> {
  if (!bulutVar) return KAPALI
  const uygunsuz = gorselDenetle(dosya)
  if (uygunsuz) return { ok: false, hata: uygunsuz }
  try {
    const b = await bulutIstemci()
    const uid = await oturumKimligi()
    if (!uid) return { ok: false, hata: 'Önce hesabınla giriş yapmalısın.' }
    const uzanti = dosya.type === 'image/png' ? 'png' : dosya.type === 'image/webp' ? 'webp' : 'jpg'
    const yol = `${uid}/${onEk}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}.${uzanti}`
    const { error } = await b.storage.from('kitaplar').upload(yol, dosya, { contentType: dosya.type, upsert: false })
    if (error) return hata(error)
    return { ok: true, veri: yol }
  } catch (e) {
    return hata(e)
  }
}
export async function gorselSil(yol: string): Promise<void> {
  if (!bulutVar) return
  try {
    const b = await bulutIstemci()
    await b.storage.from('kitaplar').remove([yol])
  } catch {
    /* artık dosya zararsızdır */
  }
}
/** Paket iste / değiştir. Ödeme altyapısı bağlanana kadar abonelik "bekliyor" durumunda açılır; yönetici etkinleştirir. */
export async function abonelikIste(paket: PaketKod): Promise<Sonuc> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { error } = await b.rpc('abonelik_iste', { p_paket: paket })
    return error ? hata(error) : { ok: true, veri: undefined }
  } catch (e) {
    return hata(e)
  }
}
/** İptal: mağaza pasifleşir, kitaplar silinmez */
export async function abonelikIptal(): Promise<Sonuc> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { error } = await b.rpc('abonelik_iptal')
    return error ? hata(error) : { ok: true, veri: undefined }
  } catch (e) {
    return hata(e)
  }
}
export async function gunlukIstatistik(kitapIdleri: string[], gun = 30): Promise<Sonuc<{ kitap: string; gun: string; sayi: number }[]>> {
  if (!bulutVar || !kitapIdleri.length) return { ok: true, veri: [] }
  try {
    const b = await bulutIstemci()
    const bas = new Date(Date.now() - gun * 86400000).toISOString().slice(0, 10)
    const { data, error } = await b.from('kitap_gunluk').select('kitap, gun, sayi').in('kitap', kitapIdleri).gte('gun', bas).order('gun')
    if (error) return hata(error)
    return { ok: true, veri: (data ?? []) as { kitap: string; gun: string; sayi: number }[] }
  } catch (e) {
    return hata(e)
  }
}

/* ------------------------------------------------------------------ yönetici */
export async function yoneticiMi(): Promise<boolean> {
  if (!bulutVar) return false
  try {
    const b = await bulutIstemci()
    if (!(await b.auth.getSession()).data.session) return false
    const { data, error } = await b.rpc('yonetici_mi')
    return !error && data === true
  } catch {
    return false
  }
}
export interface AbonelikSatiri {
  sahip: string
  eposta: string
  paket: PaketKod
  durum: Abonelik['durum']
  bitis: string | null
  istenen: PaketKod | null
  magaza_ad: string | null
  kitap_sayisi: number | null
}
export interface YoneticiVerisi {
  kitaplar: Kitap[]
  magazalar: Magaza[]
  abonelikler: AbonelikSatiri[]
  gelir: { ay: string; toplam_tl: number; abone: number }[]
}
export async function yoneticiVerisi(): Promise<Sonuc<YoneticiVerisi>> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const [k, m, a, g] = await Promise.all([b.from('kitaplar').select(KITAP_ALAN).order('olusturma', { ascending: false }).limit(500), b.from('magazalar').select('*').order('olusturma', { ascending: false }).limit(500), b.rpc('abonelik_listesi'), b.rpc('aylik_gelir')])
    for (const r of [k, m, a, g]) if (r.error) return hata(r.error)
    return { ok: true, veri: { kitaplar: (k.data ?? []) as Kitap[], magazalar: (m.data ?? []) as Magaza[], abonelikler: (a.data ?? []) as AbonelikSatiri[], gelir: (g.data ?? []) as YoneticiVerisi['gelir'] } }
  } catch (e) {
    return hata(e)
  }
}
export async function kitapOnayla(id: string, onay: 'onayli' | 'red', neden?: string): Promise<Sonuc> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { error } = await b.from('kitaplar').update({ onay, red_nedeni: onay === 'red' ? (neden ?? '').trim().slice(0, 300) || 'Uygun bulunmadı.' : null }).eq('id', id)
    return error ? hata(error) : { ok: true, veri: undefined }
  } catch (e) {
    return hata(e)
  }
}
export async function kitapIsaretle(id: string, sponsorlu: boolean, oneCikan: boolean): Promise<Sonuc> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { error } = await b.rpc('kitap_isaretle', { p_kitap: id, p_sponsorlu: sponsorlu, p_one_cikan: oneCikan })
    return error ? hata(error) : { ok: true, veri: undefined }
  } catch (e) {
    return hata(e)
  }
}
export async function magazaAskiya(id: string, askida: boolean): Promise<Sonuc> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { error } = await b.from('magazalar').update({ askida }).eq('id', id)
    return error ? hata(error) : { ok: true, veri: undefined }
  } catch (e) {
    return hata(e)
  }
}
/** Ödeme alındıktan sonra yönetici aboneliği etkinleştirir (o ayın ödemesi de kaydedilir) */
export async function abonelikEtkinlestir(sahip: string, paket: PaketKod, ay = 1): Promise<Sonuc> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { error } = await b.rpc('abonelik_etkinlestir', { p_sahip: sahip, p_paket: paket, p_ay: ay })
    return error ? hata(error) : { ok: true, veri: undefined }
  } catch (e) {
    return hata(e)
  }
}
export async function abonelikKapat(sahip: string): Promise<Sonuc> {
  if (!bulutVar) return KAPALI
  try {
    const b = await bulutIstemci()
    const { error } = await b.from('abonelikler').update({ durum: 'iptal', istenen: null }).eq('sahip', sahip)
    return error ? hata(error) : { ok: true, veri: undefined }
  } catch (e) {
    return hata(e)
  }
}
