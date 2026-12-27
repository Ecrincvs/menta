/** YARIM KALAN TUR — çocuk etkinlikten çıkarsa kaldığı soru saklanır (saf fonksiyonlar). */
import type { Question } from './quiz/types'
import type { Grade } from '../content/types'

export interface YarimTur {
  sinif: Grade
  total: number
  /** şimdiye kadar sorulanlar; son öğe sıradaki sorudur (yoksa devam ederken üretilir) */
  sorular: unknown[]
  index: number
  ilkDogru: number
  kalp: number
  /** sıradaki soruda yapılmış yanlış sayısı (çıkıp girince ilk deneme hakkı yenilenmesin) */
  deneme: number
  sure: number
  tarih: string
}
/** en çok bu kadar etkinlik yarım tutulur: tarayıcı kaydı şişmesin */
export const YARIM_SINIRI = 12

export function yarimYaz(hepsi: Record<string, YarimTur>, id: string, y: YarimTur | null): Record<string, YarimTur> {
  const { [id]: _eski, ...kalan } = hepsi
  if (!y) return kalan
  const l = Object.entries(kalan).sort((a, b) => b[1].tarih.localeCompare(a[1].tarih)).slice(0, YARIM_SINIRI - 1)
  return { [id]: y, ...Object.fromEntries(l) }
}

/** kayıt bu sınıf ve tur için kullanılabilir mi (güncellemeden sonra bozuk/eski kayıtla açılmasın) */
export function yarimGecerli(y: YarimTur | undefined, sinif: Grade, total: number): YarimTur | null {
  if (!y || y.sinif !== sinif || y.total !== total || !Array.isArray(y.sorular)) return null
  if (!(y.index >= 0 && y.index < total) || y.sorular.length < y.index || y.sorular.length > y.index + 1) return null
  if (y.index === 0 && y.deneme === 0) return null
  return y.sorular.every((q) => !!q && typeof (q as Question).type === 'string' || typeof (q as { story?: unknown })?.story === 'string') ? y : null
}
