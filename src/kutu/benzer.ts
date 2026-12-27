/**
 * BENZER SORU — kutudaki sorunun sayısı/kelimesi değişmiş hâlini, sorunun geldiği etkinliğin kendi üreticisinden seçer.
 * Yapay zekâ yoktur: üretici çok kez çalıştırılır, kalıbı en çok benzeyen ve daha önce görülmemiş soru alınır.
 * Benzeri olmayan tek cevaplık bilgi sorusunda önce AYNI soru (şıkların yeri değişerek), sonra aynı konudan başka soru gelir.
 */
import { GENERATORS } from '../content/generators'
import type { Gen } from '../content/generators/helpers'
import type { ChoiceQ, Question } from '../games/quiz/types'
import { appleQuestion, type AppleQuestion } from '../learning/questions'
import { shuffle, type Rng } from '../learning/rng'
import { imza, testlik, type KutuKaydi } from './kural'

const DENEME = 150

/** Elma Toplama kendi ekranını kullanır; kutuda aynı hikâye seçmeli soru olur */
export const elmaSorusu = (q: AppleQuestion): ChoiceQ => ({
  type: 'choice',
  prompt: q.story,
  explain: q.explain,
  visual: { kind: 'equation', text: `${q.a} ${q.op === '+' ? '+' : '−'} ${q.b} = ?` },
  options: q.options.map((n) => ({ label: String(n) })),
  answer: q.options.indexOf(q.answer),
})
const uretici = (gameId: string): Gen | undefined => (gameId === 'elma-toplama' ? (rng, g, l) => elmaSorusu(appleQuestion(rng, g, l)) : GENERATORS[gameId])

const kelimeler = (s: string) =>
  // “… Bu doğru mu?” sorusunda tırnak içi sorunun kendisidir (başka cümle = başka bilgi); diğerlerinde değişen sözcüktür
  (/doğru mu\?\s*$/.test(s) ? s : s.replace(/[“"][^”"]*[”"]/g, ' tırnak '))
    .replace(/\d+/g, ' sayı ')
    .toLocaleLowerCase('tr')
    .split(/[^\p{L}?+−×÷<>=]+/u)
    .filter(Boolean)
function ortaklik(a: string, b: string) {
  const x = kelimeler(a), y = kelimeler(b)
  if (!x.length && !y.length) return 1
  const kalan = [...y]
  let n = 0
  for (const w of x) {
    const i = kalan.indexOf(w)
    if (i >= 0) { n++; kalan.splice(i, 1) }
  }
  return n / (x.length + y.length - n)
}
const gorsel = (q: Question) => ('visual' in q ? q.visual : undefined)
const gorselYazi = (q: Question) => { const v = gorsel(q); return v?.kind === 'equation' ? v.text : '' }

/** 0..1: iki soru aynı kalıptan mı? (sayılar ve tırnak içindeki sözcükler sayılmaz) */
export function benzerlik(a: Question, b: Question): number {
  if (a.type !== b.type || gorsel(a)?.kind !== gorsel(b)?.kind) return 0
  if (a.type === 'choice' && b.type === 'choice' && !!a.passage !== !!b.passage) return 0
  return ortaklik(a.prompt, b.prompt) * (0.5 + 0.5 * ortaklik(gorselYazi(a), gorselYazi(b)))
}

/** test görünümü: koşu, balon, labirent gibi oyun düzenleri sade şıklara döner */
const sade = (q: Question): Question => (q.type === 'choice' && q.layout && q.layout !== 'wide' ? { ...q, layout: undefined } : q)

function siklariKaristir(q: Question, rng: Rng): Question {
  if (q.type !== 'choice' || q.options.every((o) => o.label && /^[\d.,]+$/.test(o.label))) return q
  const dogru = q.options[q.answer], options = shuffle(rng, q.options)
  return { ...q, options, answer: options.indexOf(dogru) }
}

export interface Benzer {
  q: Question
  tur: 'benzer' | 'ayni' | 'konu'
}
/** @param kacin bu testte sorulmuş soruların imzaları */
export function benzeri(k: KutuKaydi, rng: Rng, kacin: ReadonlySet<string> = new Set()): Benzer {
  const gen = uretici(k.gameId)
  const asil = imza(k.q)
  let en: Question | null = null, enPuan = -1
  for (let i = 0; gen && i < DENEME && enPuan < 0.95; i++) {
    const c = gen(rng, k.grade, k.level, [])
    if (!testlik(c)) continue
    const s = imza(c)
    if (s === asil || kacin.has(s)) continue
    const p = benzerlik(k.q, c)
    if (p > enPuan) { en = c; enPuan = p }
  }
  if (en && enPuan >= 0.6) return { q: sade(en), tur: 'benzer' }
  if (en && k.dogru > 0) return { q: sade(en), tur: 'konu' }
  return { q: sade(siklariKaristir(k.q, rng)), tur: 'ayni' }
}
