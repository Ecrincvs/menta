/**
 * SINIF ÖDEVİ — öğretmenin sınıfa yüklediği ödevler (sunucu: docs/bulut/uyelik.sql). Bu dosya saf fonksiyonlardır; istemci src/bulut/sinifOdev.ts.
 * Ortak çalışma: sorular gruba sırayla paylaştırılır; i. soru, grubun (i mod üye sayısı). üyesinindir (sunucu da böyle sayar).
 */
import { gecTeslim, odevCoz, type Odev } from './odev'

export interface OdevGrubu { ad: string; uyeler: string[] }
export interface Teslim { ogrenci: string; cevaplar: (number | string | null)[]; dogru: number; puanlanan: number; durum: string; deneme: number; tarih: string; /** son yollama anı (eski sunucuda yok) */ cozum?: string }
/** öğretmenin gördüğü ödev */
export interface SinifOdevi { id: string; odev: Pick<Odev, 'baslik' | 'sorular' | 'son' | 'not'>; hedef: string[] | null; gruplar: OdevGrubu[] | null; tarih: string; teslimler: Teslim[] }
/** öğrenciye gelen satır; odev: null → içeriği cihazda var */
export interface GelenOdev { id: string; sinif: string; odev: Partial<Odev> | null; tarih: string; grup: { ad: string; uyeler: { ad: string; ben: boolean; bitti: boolean }[] } | null; cozum: string | null }

/** ortak çalışmada sıradaki üyenin sorularının sıra numaraları */
export const payim = (soru: number, uye: number, sira: number) => Array.from({ length: soru }, (_, i) => i).filter((i) => i % uye === sira)

/** öğrencileri yaklaşık `boy` kişilik gruplara ayırır; kimse tek başına kalmaz */
export function gruplaraAyir(kimler: string[], boy: number): OdevGrubu[] {
  if (kimler.length < 2) return []
  const n = Math.max(1, Math.floor(kimler.length / boy))
  const g = Array.from({ length: n }, (_, i): OdevGrubu => ({ ad: `${i + 1}. grup`, uyeler: [] }))
  kimler.forEach((k, i) => g[i % n].uyeler.push(k))
  return g
}

/** sunucudan gelen satırı öğrencinin ödevine çevirir (ortak çalışmada yalnız kendi soruları kalır) */
export function gelenOdev(s: GelenOdev, eldeki?: Odev): Odev | null {
  const bag = { ad: s.sinif, ortak: s.grup ? { ad: s.grup.ad, uyeler: s.grup.uyeler } : undefined }
  if (!s.odev) return eldeki ? { ...eldeki, sinif: { ...eldeki.sinif, ...bag, ortak: bag.ortak && { ...bag.ortak, sorularim: eldeki.sinif?.ortak?.sorularim ?? [] } } } : null
  const o = odevCoz(JSON.stringify({ ...s.odev, id: s.id, tarih: s.tarih, ogrenciler: [] }))
  if (!o) return null
  if (!s.grup || !bag.ortak) return { ...o, sinif: { ad: bag.ad } }
  const sira = s.grup.uyeler.findIndex((u) => u.ben)
  if (sira < 0) return null
  const sorularim = payim(o.sorular.length, s.grup.uyeler.length, sira)
  return { ...o, sorular: sorularim.map((i) => o.sorular[i]), sinif: { ad: bag.ad, ortak: { ...bag.ortak, sorularim } } }
}

export interface OgrenciSatiri { id: string; grup?: string; /** çözdüğü soruların ödevdeki sırası */ sorular: number[]; teslim?: Teslim; gec: boolean }
export interface SinifDokumu { satirlar: OgrenciSatiri[]; teslim: number; ortalama: number | null; sorular: { dogru: number; yanlis: number }[] }

/** bir ödevde kim yaptı, kim yapmadı. sinif: şu an sınıfta olan öğrenciler (ayrılanlar sayılmaz) */
export function sinifDokumu(o: SinifOdevi, sinif: string[]): SinifDokumu {
  const n = o.odev.sorular.length
  const hepsi = payim(n, 1, 0)
  const sorular = hepsi.map(() => ({ dogru: 0, yanlis: 0 }))
  const kisiler: { id: string; grup?: string; sorular: number[] }[] = o.gruplar
    ? o.gruplar.flatMap((g) => g.uyeler.map((id, i) => ({ id, grup: g.ad, sorular: payim(n, g.uyeler.length, i) })))
    : (o.hedef ?? sinif).map((id) => ({ id, sorular: hepsi }))
  let toplam = 0, puanli = 0
  const satirlar = kisiler.filter((k) => sinif.includes(k.id)).map((k): OgrenciSatiri => {
    const teslim = o.teslimler.find((t) => t.ogrenci === k.id)
    if (teslim) {
      if (teslim.puanlanan > 0) { toplam += teslim.dogru / teslim.puanlanan; puanli++ }
      if (teslim.durum.length === k.sorular.length) k.sorular.forEach((q, i) => { if (teslim.durum[i] === '1') sorular[q].dogru++; else if (teslim.durum[i] === '0') sorular[q].yanlis++ })
    }
    return { ...k, teslim, gec: !!teslim && gecTeslim(o.odev.son, teslim.tarih) }
  })
  return { satirlar, teslim: satirlar.filter((x) => x.teslim).length, ortalama: puanli ? Math.round((toplam / puanli) * 100) : null, sorular }
}

/** öğrencinin sınıftaki ödev katılımı */
export function katilim(id: string, odevler: SinifOdevi[]): { verilen: number; yapilan: number; gec: number } {
  const s = odevler.flatMap((o) => sinifDokumu(o, [id]).satirlar)
  return { verilen: s.length, yapilan: s.filter((x) => x.teslim).length, gec: s.filter((x) => x.gec).length }
}
