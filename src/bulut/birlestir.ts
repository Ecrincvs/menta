/**
 * Aynı hesap iki cihazda açıkken (çocuk oynuyor, veli panelde süre sınırını değiştiriyor) kayıtları alan alan birleştirir.
 * temel: iki cihazın son ortak hâlinin izi. Bir alanı yalnızca bu cihaz değiştirdiyse bizimki, yalnızca öteki değiştirdiyse buluttaki
 * geçerlidir; ikisi de değiştirdiyse ilerleme alanları birleştirilir (kimsenin yıldızı, rozeti, sonucu kaybolmaz), ötekilerde buluttaki kalır.
 */
type Kayit = Record<string, unknown>
/** alan adı → değerin izi (kısa değerler olduğu gibi, uzunlar özet): tarayıcı kaydında yer kaplamadan saklanır */
export type Iz = Record<string, string>

/** sıradan bağımsız eşitlik: veritabanı (jsonb) nesne anahtarlarının sırasını değiştirir */
export function ayni(a: unknown, b: unknown): boolean {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false
  const [x, y] = [a as Kayit, b as Kayit]
  const k = Object.keys(x).filter((n) => x[n] !== undefined)
  return k.length === Object.keys(y).filter((n) => y[n] !== undefined).length && k.every((n) => ayni(x[n], y[n]))
}

const sirali = (_: string, v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) : v)
function degerIzi(v: unknown): string {
  const s = JSON.stringify(v, sirali) ?? 'null'
  if (s.length <= 64) return s
  let a = 5381, b = 52711
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i)
    a = (Math.imul(a, 33) ^ c) | 0
    b = (Math.imul(b, 31) + c) | 0
  }
  return `#${s.length}.${(a >>> 0).toString(36)}.${(b >>> 0).toString(36)}`
}
export const izle = (k: Kayit): Iz => Object.fromEntries(Object.entries(k).map(([ad, v]) => [ad, degerIzi(v)]))

const nesne = (v: unknown): v is Kayit => !!v && typeof v === 'object' && !Array.isArray(v)
/** anahtar anahtar: yalnız birinde olan alınır, ikisinde de olanı `sec` seçer */
const anahtarla = (sec: (yerel: never, uzak: never) => unknown) => (y: unknown, u: unknown) => {
  if (!nesne(y) || !nesne(u)) return u
  const s: Kayit = { ...y, ...u }
  for (const k of Object.keys(u)) if (k in y) s[k] = sec(y[k] as never, u[k] as never)
  return s
}
const buyuk = (a: number, b: number) => Math.max(a, b)
/** iki cihazda da büyüyen sayılar: iki taraftaki artış toplanır */
const topla = (y: unknown, u: unknown, temel?: string) => {
  const t = Number(temel)
  if (typeof y !== 'number' || typeof u !== 'number') return u
  return temel !== undefined && Number.isFinite(t) ? Math.max(0, u + y - t) : Math.max(u, y)
}
const IKISI: Record<string, (yerel: unknown, uzak: unknown, temel?: string) => unknown> = {
  stars: topla, coins: topla, xp: topla, treasureCount: topla, kutuOgrenilen: topla,
  badges: anahtarla((y: string, u: string) => (y < u ? y : u)),
  usage: anahtarla(buyuk),
  turnuva: anahtarla(buyuk),
  gameResults: anahtarla((y: { plays?: number }, u: { plays?: number }) => ((y?.plays ?? 0) > (u?.plays ?? 0) ? y : u)),
  taramalar: anahtarla((y: { tarih?: string }, u: { tarih?: string }) => ((y?.tarih ?? '') > (u?.tarih ?? '') ? y : u)),
  odevSonuc: anahtarla((y: { tarih?: string }, u: { tarih?: string }) => ((y?.tarih ?? '') > (u?.tarih ?? '') ? y : u)),
  owned: (y, u) => (Array.isArray(y) && Array.isArray(u) ? [...new Set([...u, ...y])] : u),
  sessions: (y, u) => {
    if (!Array.isArray(y) || !Array.isArray(u)) return u
    const gorulen = new Map<string, unknown>()
    for (const s of [...u, ...y] as { gameId?: string; date?: string }[]) gorulen.set(`${s?.date}|${s?.gameId}`, s)
    return [...gorulen.values()].sort((a, b) => String((a as { date?: string }).date).localeCompare(String((b as { date?: string }).date))).slice(-100)
  },
}

export function birlestir(temel: Iz, yerel: Kayit, uzak: Kayit): Kayit {
  const sonuc: Kayit = {}
  for (const [k, u] of Object.entries(uzak)) {
    const y = yerel[k]
    if (!(k in temel) || y === undefined || degerIzi(y) === temel[k]) sonuc[k] = u // bu cihaz değiştirmedi (ya da ortak hâl bilinmiyor)
    else if (degerIzi(u) === temel[k]) sonuc[k] = y
    else sonuc[k] = IKISI[k] ? IKISI[k](y, u, temel[k]) : u
  }
  return sonuc
}
