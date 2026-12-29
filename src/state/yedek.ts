/**
 * YEDEKLE / GERİ YÜKLE — ilerleme yalnızca bu cihazda saklandığı için dosyaya alınıp başka cihaza taşınabilir.
 * Yedek dosyası (.mentayedek) hiçbir yere gönderilmez; kullanıcının kendi cihazına iner.
 * Geri yüklerken yalnızca tanınan alanlar ve doğru türdeki değerler alınır; ebeveyn sınırları (limits) değiştirilmez.
 */
import { useGame } from './store'

const ANAHTAR = 'minik-kasifler-v1'
const tur = (v: unknown) => (Array.isArray(v) ? 'dizi' : v === null ? 'bos' : typeof v)
const cihazdaki = (): Record<string, unknown> => {
  try {
    const j = JSON.parse(localStorage.getItem(ANAHTAR) ?? '') as { state?: Record<string, unknown> }
    return j.state && typeof j.state === 'object' ? j.state : {}
  } catch {
    return {}
  }
}
/**
 * Bu sekmedeki hesabın kaydı. Cihazdaki kayıt bütün sekmelerde ortaktır: başka sekmede başka hesaba (ya da kardeşe) geçildiyse
 * oradaki kayıt onundur ve bu hesaba yazılmamalıdır; o zaman bu sekmenin kendi bilgisi kullanılır.
 */
export const kayitli = (): Record<string, unknown> => {
  const d = cihazdaki(), s = useGame.getState()
  if (s.misafir || !s.hesap || (d.hesap === s.hesap && (d.cocuk ?? null) === s.cocuk)) return d
  return JSON.parse(JSON.stringify(useGame.persist.getOptions().partialize?.(s) ?? {})) as Record<string, unknown>
}

/** dışarıdan gelen kayıttan yalnızca tanınan ve türü uyan alanları alır */
export function suz(gelen: Record<string, unknown>, simdiki: Record<string, unknown>, sinirlarDahil = false): Record<string, unknown> {
  const veri: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(simdiki)) {
    if ((k === 'limits' && !sinirlarDahil) || k === 'hesap' || k === 'cocuk' || k === 'oturum' || !(k in gelen)) continue
    const a = tur(v), b = tur(gelen[k])
    if (a === b || a === 'bos' || b === 'bos') veri[k] = gelen[k]
  }
  return veri
}

export function yedekMetni(): string {
  return JSON.stringify({ mentaYedek: 1, tarih: new Date().toISOString(), veri: kayitli() })
}

export function yedekIndir(): void {
  const ad = useGame.getState().nickname.replace(/[^\p{L}\p{N}]+/gu, '-') || 'mentaders'
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([yedekMetni()], { type: 'application/json' }))
  a.download = `${ad}-${new Date().toISOString().slice(0, 10)}.mentayedek`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}

export interface Yedek {
  tarih: string
  ad: string
  veri: Record<string, unknown>
}

/** dosya içeriğini doğrular; geçerli alanları süzer. Geçersizse null */
export function yedekCoz(metin: string, simdiki: Record<string, unknown> = kayitli()): Yedek | null {
  try {
    const j = JSON.parse(metin) as { mentaYedek?: unknown; tarih?: unknown; veri?: unknown }
    if (!j || j.mentaYedek !== 1 || !j.veri || typeof j.veri !== 'object' || Array.isArray(j.veri)) return null
    const gelen = j.veri as Record<string, unknown>
    const veri = suz(gelen, simdiki)
    if (!Object.keys(veri).length) return null
    return { tarih: typeof j.tarih === 'string' ? j.tarih.slice(0, 30) : '', ad: typeof veri.nickname === 'string' ? veri.nickname : '', veri }
  } catch {
    return null
  }
}

export function yedekYukle(y: Yedek): void {
  useGame.setState(y.veri as never)
}
