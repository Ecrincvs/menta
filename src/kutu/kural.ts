/**
 * SORU KUTUSU — kurallar (saf; testli).
 * Çocuğun ilk denemede yanlış yaptığı soru kutuya düşer. Kutudaki sorunun BENZERLERİ sorulur (src/kutu/benzer.ts);
 * iki kez doğru yapılınca soru kutudan çıkar, yanlış yapılırsa sayaç başa döner.
 */
import type { Grade } from '../content/types'
import type { Level } from '../learning/mastery'
import type { Question } from '../games/quiz/types'

export const KUTU_SINIRI = 60
export const OGRENME_ESIGI = 2
export const TEST_SORUSU = 10

export interface KutuKaydi {
  id: string
  gameId: string
  grade: Grade
  level: Level
  /** yanlış yapılan sorunun kendisi */
  q: Question
  /** ilk düştüğü an ve en son sorulduğu an (ISO) */
  tarih: string
  son: string
  yanlis: number
  dogru: number
}

/** test sorusu olabilecek türler (harf yazma, hafıza, balon, kelime avı ve model kurma kutuya girmez) */
export const testlik = (q: Question) => ['choice', 'input', 'order', 'sort', 'match'].includes(q.type)

const secenek = (o: { label?: string; img?: string; visual?: unknown } | undefined) => o?.label ?? o?.img ?? JSON.stringify(o?.visual ?? '')
const cevap = (q: Question): string => {
  if (q.type === 'choice') return secenek(q.options[q.answer])
  if (q.type === 'input') return q.answer
  if (q.type === 'order') return q.pieces.join('|')
  if (q.type === 'sort') return q.items.map((i) => i.label).sort().join('|')
  if (q.type === 'match') return q.pairs.map((p) => secenek(p.left)).sort().join('|')
  return ''
}
/** sorunun birebir kimliği: şıkların sırası değişse de aynı kalır */
export const imza = (q: Question) => [q.type, q.prompt, JSON.stringify(('visual' in q && q.visual) || ''), ('img' in q && q.img) || '', (q.type === 'choice' && q.passage?.text) || '', cevap(q)].join('¦')
/** sayılar silinmiş kimlik: 40 − 7 ile 50 − 8 aynı kalıptır, kutuda tek satır olur */
export const kalip = (q: Question) => imza(q).replace(/\d+/g, '#')

const ayni = (k: KutuKaydi, gameId: string, q: Question) => k.gameId === gameId && kalip(k.q) === kalip(q)

export function kutuyaEkle(kutu: KutuKaydi[], y: Pick<KutuKaydi, 'gameId' | 'grade' | 'level' | 'q'>, an = new Date()): KutuKaydi[] {
  if (!testlik(y.q)) return kutu
  const eski = kutu.find((k) => ayni(k, y.gameId, y.q))
  const t = an.toISOString()
  const yeni: KutuKaydi = eski
    ? { ...eski, ...y, son: t, yanlis: eski.yanlis + 1, dogru: 0 }
    : { id: `${an.getTime().toString(36)}-${Math.random().toString(36).slice(2, 10)}`, ...y, tarih: t, son: t, yanlis: 1, dogru: 0 }
  return [yeni, ...kutu.filter((k) => k !== eski)].slice(0, KUTU_SINIRI)
}

/** kutudaki sorunun benzeri çözüldü: yeni kutu + soru öğrenildi mi? */
export function kutuSonucu(kutu: KutuKaydi[], id: string, dogruMu: boolean, an = new Date()): { kutu: KutuKaydi[]; ogrenildi: boolean } {
  const k = kutu.find((x) => x.id === id)
  if (!k) return { kutu, ogrenildi: false }
  if (dogruMu && k.dogru + 1 >= OGRENME_ESIGI) return { kutu: kutu.filter((x) => x !== k), ogrenildi: true }
  const y = { ...k, son: an.toISOString(), dogru: dogruMu ? k.dogru + 1 : 0, yanlis: k.yanlis + (dogruMu ? 0 : 1) }
  return { kutu: kutu.map((x) => (x === k ? y : x)), ogrenildi: false }
}

/** teste girecek sorular: en uzun süredir sorulmayanlar önce; kutuda az soru varsa her biri iki kez (farklı benzeriyle) gelir */
export function testListesi(kutu: KutuKaydi[]): KutuKaydi[] {
  const s = [...kutu].sort((a, b) => a.son.localeCompare(b.son)).slice(0, TEST_SORUSU)
  return s.length >= 5 ? s : [...s, ...s].slice(0, Math.min(5, s.length * 2))
}
