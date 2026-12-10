/**
 * MENTABOOKS — tipler, sabitler ve saf yardımcılar (sunucuya dokunmaz; birim testleri burada).
 * Veritabanı şeması: docs/bulut/mentabooks.sql
 */
export type Ders = 'matematik' | 'turkce' | 'fen' | 'hayat' | 'ingilizce'
export type Tur = 'kitap' | 'test' | 'foy'
export type Sinif = 1 | 2 | 3 | 4
export type Onay = 'bekliyor' | 'onayli' | 'red'
export type PaketKod = 'baslangic' | 'standart' | 'pro'

export const DERSLER: { id: Ders; ad: string; ikon: string }[] = [
  { id: 'matematik', ad: 'Matematik', ikon: 'abacus' },
  { id: 'turkce', ad: 'Türkçe', ikon: 'openbook' },
  { id: 'fen', ad: 'Fen Bilimleri', ikon: 'testtube' },
  { id: 'hayat', ad: 'Hayat Bilgisi', ikon: 'seedling' },
  { id: 'ingilizce', ad: 'İngilizce', ikon: 'globe' },
]
export const TURLER: { id: Tur; ad: string; cogul: string }[] = [
  { id: 'kitap', ad: 'Kitap', cogul: 'Kitaplar' },
  { id: 'test', ad: 'Test kitabı', cogul: 'Test Kitapları' },
  { id: 'foy', ad: 'Çalışma föyü', cogul: 'Çalışma Föyleri' },
]
export const dersAd = (d: Ders) => DERSLER.find((x) => x.id === d)?.ad ?? d
export const turAd = (t: Tur) => TURLER.find((x) => x.id === t)?.ad ?? t

export interface Paket {
  kod: PaketKod
  ad: string
  aylik_tl: number
  /** null = sınırsız */
  kitap_siniri: number | null
  istatistik: 'yok' | 'temel' | 'gelismis'
  sponsorlu: boolean
}
/** Sunucudaki `paketler` tablosunun aynısı (sunucuya ulaşılamazsa fiyat listesini göstermek için). Ücretsiz paket yoktur. */
export const PAKETLER: Paket[] = [
  { kod: 'baslangic', ad: 'Başlangıç', aylik_tl: 20, kitap_siniri: 1, istatistik: 'yok', sponsorlu: false },
  { kod: 'standart', ad: 'Standart', aylik_tl: 50, kitap_siniri: 3, istatistik: 'temel', sponsorlu: false },
  { kod: 'pro', ad: 'Pro', aylik_tl: 200, kitap_siniri: null, istatistik: 'gelismis', sponsorlu: true },
]
export const paketBul = (kod: string | null | undefined, liste: Paket[] = PAKETLER) => liste.find((p) => p.kod === kod)
export function paketOzellikleri(p: Paket): string[] {
  return [
    p.kitap_siniri === null ? 'Sınırsız kitap yükleme' : `${p.kitap_siniri} kitap yükleme hakkı`,
    ...(p.istatistik === 'temel' ? ['Görüntülenme istatistikleri'] : p.istatistik === 'gelismis' ? ['Gelişmiş istatistikler (günlük görüntülenme)'] : []),
    ...(p.sponsorlu ? ['Görevlerim bölümünde sponsorlu kitap tanıtımı', 'Öne çıkan kitaplarda görünürlük'] : []),
  ]
}

export interface Abonelik {
  sahip: string
  paket: PaketKod
  durum: 'bekliyor' | 'aktif' | 'iptal'
  bitis: string | null
  istenen: PaketKod | null
}
/** Abonelik şu an geçerli mi? (sunucudaki abonelik_aktif ile aynı kural) */
export function abonelikAktif(a: Abonelik | null | undefined, simdi = new Date()): boolean {
  return !!a && a.durum === 'aktif' && (a.bitis === null || new Date(a.bitis).getTime() > simdi.getTime())
}
/** Kaç kitap daha yüklenebilir? null = sınırsız. Aktif abonelik yoksa 0. */
export function kalanHak(a: Abonelik | null | undefined, kitapSayisi: number, liste: Paket[] = PAKETLER, simdi = new Date()): number | null {
  if (!abonelikAktif(a, simdi)) return 0
  const p = paketBul(a!.paket, liste)
  if (!p) return 0
  return p.kitap_siniri === null ? null : Math.max(0, p.kitap_siniri - kitapSayisi)
}

export interface Magaza {
  id: string
  sahip: string
  ad: string
  biyografi: string
  uzmanlik: string
  foto: string | null
  sosyal: Partial<Record<'instagram' | 'youtube' | 'web', string>>
  askida: boolean
}
export interface Kitap {
  id: string
  magaza: string
  baslik: string
  aciklama: string
  tur: Tur
  ders: Ders
  sinif: Sinif
  kapak: string | null
  ornekler: string[]
  satin_alma: string
  onay: Onay
  red_nedeni: string | null
  sponsorlu: boolean
  one_cikan: boolean
  goruntulenme: number
  olusturma: string
  /** listelerde birlikte gelir */
  magazalar?: Pick<Magaza, 'id' | 'ad' | 'foto'> | null
}

/** Yalnızca https bağlantıları kabul edilir (sunucudaki denetimle aynı) */
export const guvenliBaglanti = (u: string) => /^https:\/\/[^\s]+$/i.test(u.trim()) && u.trim().length <= 300

export interface KitapFiltre {
  ders?: Ders | null
  sinif?: Sinif | null
  tur?: Tur | null
  ara?: string
}
const kucuk = (x: string) => x.toLocaleLowerCase('tr').trim()
export function filtrele(kitaplar: Kitap[], f: KitapFiltre): Kitap[] {
  const q = kucuk(f.ara ?? '')
  return kitaplar.filter(
    (k) => (!f.ders || k.ders === f.ders) && (!f.sinif || k.sinif === f.sinif) && (!f.tur || k.tur === f.tur) && (!q || kucuk(k.baslik).includes(q) || kucuk(k.magazalar?.ad ?? '').includes(q)),
  )
}

/**
 * Görevlerim'deki sponsorlu alan: öğrencinin sınıfına uygun kitaplar önce, sonra diğerleri;
 * her grupta sıra `tohum` ile döner (her gün / her açılışta farklı kitap öne gelir).
 */
export function sponsorluSirala(kitaplar: Kitap[], sinif: number | null, tohum: number): Kitap[] {
  const dondur = (l: Kitap[]) => (l.length ? [...l.slice(tohum % l.length), ...l.slice(0, tohum % l.length)] : l)
  const sirali = [...kitaplar].filter((k) => k.sponsorlu && k.onay === 'onayli').sort((a, b) => a.id.localeCompare(b.id))
  return [...dondur(sirali.filter((k) => k.sinif === sinif)), ...dondur(sirali.filter((k) => k.sinif !== sinif))]
}

/** Yüklenecek görsel uygun mu? (sunucudaki depo kuralıyla aynı: jpeg/png/webp, en çok 2 MB) */
export const GORSEL_SINIRI = 2 * 1024 * 1024
export function gorselDenetle(d: { type: string; size: number }): string | null {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(d.type)) return 'Yalnızca JPG, PNG ya da WEBP görsel yüklenebilir.'
  if (d.size > GORSEL_SINIRI) return 'Görsel en çok 2 MB olabilir.'
  return null
}

/** Sunucu hata iletisini Türkçeye çevirir */
export function kitapHatasi(m: string): string {
  if (m.includes('ABONELIK_YOK')) return 'Kitap eklemek için aktif bir aboneliğin olmalı.'
  if (m.includes('SINIR_DOLDU')) return 'Paketindeki kitap hakkın doldu. Daha çok kitap için paketini yükselt.'
  if (m.includes('PRO_GEREKLI')) return 'Sponsorluk ve öne çıkarma yalnızca Pro pakette yapılabilir.'
  if (/row-level security|yetki yok|permission/i.test(m)) return 'Bu işlem için yetkin yok.'
  if (/fetch|network|load failed/i.test(m)) return 'İnternete bağlanılamadı. Bağlantını kontrol et.'
  if (/check constraint|violates/i.test(m)) return 'Bilgilerden biri uygun değil (başlık 3–80 harf, bağlantı https:// ile başlamalı).'
  if (/relation .* does not exist|schema cache|not find/i.test(m)) return 'Kitaplar bölümü sunucuda henüz kurulmamış (docs/bulut/mentabooks.sql çalıştırılmalı).'
  return 'İşlem yapılamadı. Biraz sonra yeniden dene.'
}
