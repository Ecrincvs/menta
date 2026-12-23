/**
 * Aynı hesap iki cihazda açıkken (çocuk oynuyor, veli panelde süre sınırını değiştiriyor) kayıtları alan alan birleştirir.
 * temel: iki cihazın son ortak hâli. Bir alanı yalnızca bu cihaz değiştirdiyse bizimki, aksi hâlde buluttaki geçerlidir.
 */
type Kayit = Record<string, unknown>

/** sıradan bağımsız eşitlik: veritabanı (jsonb) nesne anahtarlarının sırasını değiştirir */
export function ayni(a: unknown, b: unknown): boolean {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false
  const [x, y] = [a as Kayit, b as Kayit]
  const k = Object.keys(x).filter((n) => x[n] !== undefined)
  return k.length === Object.keys(y).filter((n) => y[n] !== undefined).length && k.every((n) => ayni(x[n], y[n]))
}

export function birlestir(temel: Kayit, yerel: Kayit, uzak: Kayit): Kayit {
  const sonuc: Kayit = {}
  for (const [k, u] of Object.entries(uzak)) sonuc[k] = k in temel && !ayni(yerel[k], temel[k]) && ayni(u, temel[k]) ? yerel[k] : u
  return sonuc
}
