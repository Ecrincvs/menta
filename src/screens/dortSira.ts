/**
 * DÖRT SIRA — oyun mantığı (saf): 7 sütun × 6 satır; taş bırakılan sütunun en alt boş karesine düşer,
 * dört taşını yatay, dikey ya da çapraz ilk dizen kazanır. Özgün uygulama.
 */
export const SUTUN = 7
export const SATIR = 6
/** 0 boş, 1 oyuncu, 2 rakip. Sıra numarası: satır * 7 + sütun (satır 0 en üst) */
export type Hucre = 0 | 1 | 2
export const bosTahta = (): Hucre[] => Array<Hucre>(SUTUN * SATIR).fill(0)

/** sütunda taşın düşeceği kare; sütun doluysa -1 */
export function dusecekYer(t: Hucre[], sutun: number): number {
  for (let r = SATIR - 1; r >= 0; r--) if (!t[r * SUTUN + sutun]) return r * SUTUN + sutun
  return -1
}
export function dusur(t: Hucre[], sutun: number, kim: 1 | 2): Hucre[] | null {
  const i = dusecekYer(t, sutun)
  if (i < 0) return null
  const y = [...t]
  y[i] = kim
  return y
}
export const bosSutunlar = (t: Hucre[]) => Array.from({ length: SUTUN }, (_, c) => c).filter((c) => !t[c])

const YON = [[0, 1], [1, 0], [1, 1], [1, -1]]
/** kazanan dörtlünün kareleri (yoksa null) */
export function dortlu(t: Hucre[]): number[] | null {
  for (let r = 0; r < SATIR; r++)
    for (let c = 0; c < SUTUN; c++) {
      const k = t[r * SUTUN + c]
      if (!k) continue
      for (const [dr, dc] of YON) {
        const hat = [0, 1, 2, 3].map((n) => [r + dr * n, c + dc * n])
        if (hat.every(([y, x]) => y >= 0 && y < SATIR && x >= 0 && x < SUTUN && t[y * SUTUN + x] === k)) return hat.map(([y, x]) => y * SUTUN + x)
      }
    }
  return null
}

/**
 * Rakibin hamlesi (yenilebilir zorlukta): kazanabiliyorsa kazanır, çoğunlukla engeller,
 * oyuncuya hemen kazandıracak hamleden kaçınır, ortaya yakın sütunları sever.
 */
export function botHamle(t: Hucre[], rnd: () => number = Math.random): number {
  const bos = bosSutunlar(t)
  const kazandiran = (kim: 1 | 2, tahta = t) => bosSutunlar(tahta).find((c) => dortlu(dusur(tahta, c, kim)!))
  const kazan = kazandiran(2)
  if (kazan !== undefined) return kazan
  const engel = kazandiran(1)
  if (engel !== undefined && rnd() < 0.85) return engel
  // bu hamleden sonra oyuncu hemen kazanamasın
  const guvenli = bos.filter((c) => kazandiran(1, dusur(t, c, 2)!) === undefined)
  const aday = guvenli.length ? guvenli : bos
  // ortaya yakın sütun daha ağır basar
  const agirlik = aday.map((c) => 4 - Math.abs(3 - c))
  let x = rnd() * agirlik.reduce((a, b) => a + b, 0)
  for (let i = 0; i < aday.length; i++) {
    x -= agirlik[i]
    if (x <= 0) return aday[i]
  }
  return aday[aday.length - 1]
}
