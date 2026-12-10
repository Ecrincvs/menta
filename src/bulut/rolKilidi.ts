/**
 * ROL KİLİDİ — bir e-posta ya öğrenci ya öğretmen hesabıdır; ikisi birden olamaz.
 * Rol, hesap ilk açıldığında (ya da ilk girişte) hesaba yazılır; sonraki girişlerde seçilen rol
 * bununla aynı olmalıdır. Yalnızca yönetici adresi iki rolle de girebilir (adres düz yazıyla
 * tutulmaz, yalnızca izi karşılaştırılır).
 */
export type Rol = 'ogrenci' | 'ogretmen'

/** adresin kısa izi (küçük harf, boşluksuz): iki ayrı tohumla FNV-1a */
export function epostaIzi(eposta: string): string {
  const s = eposta.trim().toLowerCase()
  const fnv = (tohum: number) => {
    let h = tohum >>> 0
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0
    return h.toString(16).padStart(8, '0')
  }
  return fnv(2166136261) + fnv(40389 + s.length)
}

const SERBEST = new Set(['4f3ed49c95eae1ae'])
/** iki rolle de girebilen yönetici adresi mi? */
export const serbestMi = (eposta: string) => SERBEST.has(epostaIzi(eposta))

const ROL_AD: Record<Rol, string> = { ogrenci: 'öğrenci', ogretmen: 'öğretmen' }
/** Saf: bu adres seçilen rolle girebilir mi? Giremezse çocuğun/öğretmenin anlayacağı ileti döner. */
export function rolDenetle(eposta: string, kayitliRol: unknown, secilen: Rol): { ok: true } | { ok: false; hata: string } {
  if (serbestMi(eposta)) return { ok: true }
  if (kayitliRol !== 'ogrenci' && kayitliRol !== 'ogretmen') return { ok: true } // rol henüz yazılmamış: ilk girişte yazılır
  if (kayitliRol === secilen) return { ok: true }
  return { ok: false, hata: `Bu e-posta bir ${ROL_AD[kayitliRol]} hesabı. Yukarıdan “${kayitliRol === 'ogrenci' ? 'Öğrenciyim' : 'Öğretmenim'}” seçip öyle gir.` }
}

/* ---- bu cihazdaki kayıt (hesap sunucusu bağlı değilken de aynı adres iki rolde kullanılamasın) ---- */
const ANAHTAR = 'mk-rol-kilidi'
const oku = (): Record<string, Rol> => {
  try {
    return JSON.parse(localStorage.getItem(ANAHTAR) ?? '{}')
  } catch {
    return {}
  }
}
export const yerelRol = (eposta: string): Rol | undefined => oku()[epostaIzi(eposta)]
export function yerelRolYaz(eposta: string, rol: Rol) {
  if (serbestMi(eposta)) return
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify({ ...oku(), [epostaIzi(eposta)]: rol }))
  } catch {
    /* depolama kapalı: yalnızca sunucudaki kayıt geçerli olur */
  }
}
