/**
 * KONU TARAMA TESTİ — soru biçimi.
 * Sorular sıfırdan yazılır: MEB programı yalnız konu, düzey ve kazanım için kaynaktır; ders kitabından cümle, sayı takımı,
 * şık ya da çizim ALINMAZ (kitaplar “her hakkı saklıdır”). ozgun.test.ts kitap metinleriyle ortak söz dizisi arar.
 */
import type { ChoiceQ, Option, Visual } from '../games/quiz/types'

export interface TaramaKonusu {
  ad: string
  meb: string[]
  /** konuyu çalıştıran etkinliğin türü (yol adasındaki `kind`): yanlış soru kutuya bu etkinlikle düşer, zayıf konu buraya yönlendirir */
  etk: string
}
export interface TaramaSorusu { konu: string; q: ChoiceQ }
export interface UniteTestleri { konular: Record<string, TaramaKonusu>; testler: TaramaSorusu[][] }

/** resimli şık: yazısı her zaman bulunur (sonuç sayfası ve ekran okuyucu için) */
export type Sik = string | (Option & { label: string })
/** okuma metni: aynı metne bağlı her soruda yeniden gösterilir; paragraflar \n ile ayrılır */
export interface Metin { metin: { title: string; text: string } }
/**
 * [konu, soru, şıklar (İLKİ DOĞRU; ekranda yeri karışır), çözüm, görsel ya da okuma metni]
 * Soruda \n: son satır asıl sorudur, öncekiler bilgi satırı. __sözcük__: altı çizili.
 */
export type Satir = [konu: string, soru: string, siklar: Sik[], cozum: string, ek?: Visual | Metin]

export const HARF = ['A', 'B', 'C', 'D']

/** Doğru şıkkın yeri her testte dengeli dağılır (her harf eşit sayıda, art arda en çok iki kez) ve hep aynı kalır. */
export function yerler(n: number, sik: number, tohum: number): number[] {
  let t = tohum * 2654435761 + 12345
  const rasgele = (k: number) => { t = (Math.imul(t ^ (t >>> 15), 1103515245) + 12345) >>> 0; return Math.floor((t / 4294967296) * k) }
  for (;;) {
    const l = Array.from({ length: n }, (_, i) => i % sik)
    for (let i = n - 1; i > 0; i--) { const j = rasgele(i + 1); [l[i], l[j]] = [l[j], l[i]] }
    if (!l.some((x, i) => i > 1 && x === l[i - 1] && x === l[i - 2])) return l
  }
}

/** şık yerlerinin tohumu: sorular değişmedikçe yerler değişmez; numara başta ki komşu ünite ve testlerde aynı sıra çıkmasın */
export const testTohumu = (yol: string, ada: string, i: number) => [...`${i}-${yol}-${ada}`].reduce((a, c) => (a * 131 + c.charCodeAt(0)) % 1000003, 7)

export function testYap(satirlar: Satir[], tohum: number): TaramaSorusu[] {
  const yer = yerler(satirlar.length, satirlar[0][2].length, tohum)
  return satirlar.map(([konu, prompt, siklar, explain, ek], i) => {
    const [dogru, ...options] = siklar.map((x) => (typeof x === 'string' ? { label: x } : x))
    options.splice(yer[i], 0, dogru)
    return { konu, q: { type: 'choice', prompt, explain, options, answer: yer[i], ...(ek && ('metin' in ek ? { passage: ek.metin } : { visual: ek })) } }
  })
}
