/**
 * EKRAN SÜRESİ — ebeveynin belirlediği sınırlar (saf fonksiyonlar, test edilebilir).
 * - Günlük süre sınırı: dolunca "bugünlük bu kadar" (ek süreyi yalnızca ebeveyn kapısıyla bir yetişkin verir)
 * - Uyku saati: belirlenen saatten sabah 06:00'ya kadar oyun kapalı
 * Oyun ortasında kesmeyiz: kilit, açık oyun bitip ekran değişince gösterilir.
 */
export interface Limits {
  /** 0 = sınırsız */
  dailyMin: number
  /** '' = kapalı, 'SS:DD' */
  bedtime: string
}

export const DEFAULT_LIMITS: Limits = { dailyMin: 0, bedtime: '' }

export const DAILY_OPTIONS = [0, 15, 20, 30, 45, 60]
export const BEDTIME_OPTIONS = ['', '19:30', '20:00', '20:30', '21:00']

/** Uyarının verileceği kalan süre (saniye) */
export const WARN_AT = 120

export const dayKey = (d = new Date()) => {
  const z = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`
}

export function isBedtime(now: Date, bedtime: string) {
  if (!bedtime) return false
  const [h, m] = bedtime.split(':').map(Number)
  const mins = now.getHours() * 60 + now.getMinutes()
  return mins >= h * 60 + m || mins < 6 * 60
}

export interface TimeInput {
  limits: Limits
  usedToday: number
  extraMin: number
  /** ebeveyn uyku saati kilidini bu ana (ms) kadar açtı */
  uykuAcik?: number
  now: Date
}

export interface TimeState {
  blocked: null | 'limit' | 'bedtime'
  /** günlük sınır yoksa null */
  secondsLeft: number | null
}

export function screenTimeState({ limits, usedToday, extraMin, uykuAcik = 0, now }: TimeInput): TimeState {
  const secondsLeft = limits.dailyMin > 0 ? limits.dailyMin * 60 + extraMin * 60 - usedToday : null
  const blocked = isBedtime(now, limits.bedtime) && now.getTime() >= uykuAcik ? 'bedtime' : secondsLeft !== null && secondsLeft <= 0 ? 'limit' : null
  return { blocked, secondsLeft }
}

/** Son 14 günü tut */
export function trimUsage(u: Record<string, number>, today = dayKey()) {
  const keep = new Set(Array.from({ length: 14 }, (_, i) => {
    const d = new Date(`${today}T12:00:00`)
    d.setDate(d.getDate() - i)
    return dayKey(d)
  }))
  return Object.fromEntries(Object.entries(u).filter(([k]) => keep.has(k)))
}
