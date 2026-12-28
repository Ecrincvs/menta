/** KONU TARAMA TESTİ — değerlendirme (saf; testli). */
import type { TaramaSorusu, UniteTestleri } from './kit'

export type Cevap = number | null
export type Durum = 'dogru' | 'yanlis' | 'bos'
/** konunun durumu: %80 ve üstü tamam, %50–79 biraz daha, altı tekrar */
export type KonuDurumu = 'tamam' | 'az-kaldi' | 'tekrar'

export interface TaramaKaydi {
  /** ISO */
  tarih: string
  dogru: number
  yanlis: number
  bos: number
  sn: number
  /** konu → [doğru, soru sayısı] */
  konular: Record<string, [number, number]>
  /** şimdiye kadarki en iyi doğru sayısı ve kaç kez çözüldüğü */
  enIyi: number
  kez: number
}
export interface YarimTarama { cevaplar: Cevap[]; soru: number; sn: number }

/** her sınıfın testindeki soru sayısı */
export const SORU_SAYISI = { 1: 10, 2: 15, 3: 15, 4: 15 } as const

export const testKimligi = (yol: string, ada: string, no: number) => `${yol}-${ada}-${no}`
export const durumu = (s: TaramaSorusu, c: Cevap | undefined): Durum => (c === null || c === undefined ? 'bos' : c === s.q.answer ? 'dogru' : 'yanlis')
export const konuDurumu = ([d, n]: [number, number]): KonuDurumu => (d / n >= 0.8 ? 'tamam' : d / n >= 0.5 ? 'az-kaldi' : 'tekrar')

export function degerlendir(sorular: TaramaSorusu[], cevaplar: Cevap[], sn: number, onceki?: TaramaKaydi, an = new Date()): TaramaKaydi {
  const k: TaramaKaydi = { tarih: an.toISOString(), dogru: 0, yanlis: 0, bos: 0, sn: Math.round(sn), konular: {}, enIyi: 0, kez: (onceki?.kez ?? 0) + 1 }
  sorular.forEach((s, i) => {
    const d = durumu(s, cevaplar[i])
    k[d]++
    const x = (k.konular[s.konu] ??= [0, 0])
    x[1]++
    if (d === 'dogru') x[0]++
  })
  k.enIyi = Math.max(onceki?.enIyi ?? 0, k.dogru)
  return k
}

/** en zayıftan başlayarak konular (aynı oranda kitap sırası) */
export const konuSirasi = (k: TaramaKaydi) => Object.entries(k.konular).sort(([, a], [, b]) => a[0] / a[1] - b[0] / b[1])

/** çalışma planına giden zayıf konular: etkinlik kimliği → doğru oranı. Düzelen konu listeden çıkar. */
export function zayifYaz(eski: Record<string, number>, kayit: TaramaKaydi, birim: Pick<UniteTestleri, 'konular'>, etkinlik: (kind: string) => string): Record<string, number> {
  const y = { ...eski }
  // birkaç konu aynı etkinliğe bağlı olabilir: önce toplanır, yoksa sonuncu konu ötekileri ezer
  const toplam = new Map<string, [number, number]>()
  for (const [ad, [d, n]] of Object.entries(kayit.konular)) {
    const id = etkinlik(birim.konular[ad].etk)
    const t = toplam.get(id) ?? [0, 0]
    toplam.set(id, [t[0] + d, t[1] + n])
  }
  for (const [id, [d, n]] of toplam) {
    if (d / n >= 0.8) delete y[id]
    else y[id] = d / n
  }
  return y
}

/** sonuca göre 0–3 yıldız */
export const yildiz = (dogru: number, toplam: number) => (dogru / toplam >= 0.9 ? 3 : dogru / toplam >= 0.7 ? 2 : dogru / toplam >= 0.4 ? 1 : 0)
