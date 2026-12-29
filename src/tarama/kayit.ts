/**
 * Hangi ünitede konu tarama testi var: `sorular/<yol>/<ada>.ts` dosyası olan her ünitede TEST_SAYISI test vardır (ayrı liste tutulmaz).
 * Soruların kendisi yalnız test açılınca yüklenir.
 */
import { testTohumu, testYap, type Satir, type TaramaKonusu, type UniteTestleri } from './kit'

const DOSYALAR = import.meta.glob<{ KONULAR: Record<string, TaramaKonusu>; TESTLER: Satir[][] }>('./sorular/*/*.ts')
export const TEST_SAYISI = 6
/** [yol, ada] */
export const UNITELER = Object.keys(DOSYALAR).map((d) => d.match(/sorular\/(.+)\/(.+)\.ts$/)!.slice(1) as [string, string])

export const testSayisi = (yol: string, ada: string) => (`./sorular/${yol}/${ada}.ts` in DOSYALAR ? TEST_SAYISI : 0)
const bellek = new Map<string, UniteTestleri>()
export async function uniteYukle(yol: string, ada: string): Promise<UniteTestleri | null> {
  const ad = `./sorular/${yol}/${ada}.ts`
  if (bellek.has(ad)) return bellek.get(ad)!
  const m = await DOSYALAR[ad]?.()
  if (!m) return null
  const u = { konular: m.KONULAR, testler: m.TESTLER.map((t, i) => testYap(t, testTohumu(yol, ada, i))) }
  bellek.set(ad, u)
  return u
}
export const testDuzeyi = (no: number) => (no <= 2 ? 'Temel' : no === 3 || no === 5 ? 'Orta' : 'Düşündüren')
