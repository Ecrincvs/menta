import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useGame } from '../state/store'
import type { Level } from '../learning/mastery'
import { rewardsFor, starsFor } from '../learning/mastery'
import { makeRng, type Rng } from '../learning/rng'
import type { Grade } from '../content/types'
import { sfx } from '../audio/sfx'
import { yarimGecerli, type YarimTur } from './yarimTur'

export type Feedback = null | 'correct' | 'wrong' | 'reveal'

export interface GameResultSummary {
  stars: 1 | 2 | 3
  coins: number
  xp: number
  correctFirstTry: number
  total: number
  firstCompletion: boolean
  levelBefore: Level
  levelAfter: Level
}

const PRAISE = ['Harikasın! Bunu başardın!', 'Süpersin!', 'Aferin kaşif!', 'Çok güzel!', 'Mükemmel!', 'Bravo, doğru cevap!']
const ENCOURAGE = ['Bir daha deneyelim, sana güveniyorum!', 'Az kaldı, tekrar dene!', 'Hmm, bir daha düşünelim!']

/**
 * Ortak tur motoru: soru akışı, denemeler, kalpler, uyarlanabilir seviye, ödül.
 * Her cevap akıllı öğrenme sistemine (`recordAttempt`) kaydedilir; bir sonraki soru güncel seviyeyle üretilir.
 */
export function useRoundEngine<Q>({
  gameId,
  skill,
  total,
  make,
  beceri,
  onSoru,
  devamli = false,
}: {
  gameId: string
  skill: string
  total: number
  make: (rng: Rng, grade: Grade, level: Level, history: Q[]) => Q
  /** soru başına beceri (Soru Kutusu testinde her soru başka etkinlikten gelir); yoksa `skill` */
  beceri?: (q: Q) => string
  /** her sorunun İLK denemesinde bir kez çağrılır */
  onSoru?: (q: Q, dogru: boolean, level: Level) => void
  /** çıkınca kaldığı yer saklansın mı (uzun turlar) */
  devamli?: boolean
}) {
  const rng = useMemo(() => makeRng(), [])
  // tur boyunca sabit: sınıf ortada değişirse (ör. başka cihazdan eşitlenince) üretici yeni sınıfta soru bulamayabilir
  const [grade] = useState(() => (useGame.getState().grade ?? 1) as Grade)
  const levelBefore = useRef<Level>(useGame.getState().skills[skill]?.level ?? 1).current
  const recordAttempt = useGame((s) => s.recordAttempt)
  const finishGame = useGame((s) => s.finishGame)
  const yarimTut = useGame((s) => s.yarimTut)
  // yarım kalan tur: ilk açılışta bir kez okunur
  const [yarim, setYarim] = useState<YarimTur | null>(() => (devamli ? yarimGecerli(useGame.getState().yarim[gameId], grade, total) : null))
  const startedAt = useRef(Date.now() - (yarim?.sure ?? 0) * 1000)

  const [history, setHistory] = useState<Q[]>(() => {
    const h = (yarim?.sorular ?? []) as Q[]
    return h.length > (yarim?.index ?? 0) ? h : [...h, make(rng, grade, levelBefore, h)]
  })
  const [index, setIndex] = useState(yarim?.index ?? 0)
  const [attempts, setAttempts] = useState(yarim?.deneme ?? 0)
  const [correctFirstTry, setCorrectFirstTry] = useState(yarim?.ilkDogru ?? 0)
  const [hearts, setHearts] = useState(yarim?.kalp ?? 3)
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [result, setResult] = useState<GameResultSummary | null>(null)
  const busy = useRef(false)
  const acik = useRef(true)
  useEffect(() => {
    acik.current = true
    return () => void (acik.current = false)
  }, [])

  const question = history[index]
  const level = (useGame((s) => s.skills[skill]?.level) ?? 1) as Level

  const sakla = useCallback(
    (sorular: Q[], i: number, ilkDogru: number, kalp: number, deneme: number) => {
      if (!devamli) return
      yarimTut(gameId, { sinif: grade, total, sorular, index: i, ilkDogru, kalp, deneme, sure: Math.round((Date.now() - startedAt.current) / 1000), tarih: new Date().toISOString() })
    },
    [devamli, gameId, grade, total, yarimTut],
  )

  /** "Baştan başla": saklanan tur silinir, ilk sorudan yeni tur */
  const bastan = useCallback(() => {
    yarimTut(gameId, null)
    setYarim(null)
    startedAt.current = Date.now()
    setHistory([make(rng, grade, (useGame.getState().skills[skill]?.level ?? 1) as Level, [])])
    setIndex(0)
    setAttempts(0)
    setCorrectFirstTry(0)
    setHearts(3)
  }, [gameId, grade, make, rng, skill, yarimTut])

  const finish = useCallback(
    (cft: number) => {
      if (devamli) yarimTut(gameId, null)
      const stars = starsFor(cft, total)
      const first = !useGame.getState().gameResults[gameId]
      const r = rewardsFor(stars, cft, first)
      const acc = cft / total
      finishGame({ gameId, stars, accuracy: acc, seconds: Math.round((Date.now() - startedAt.current) / 1000), coins: r.coins, xp: r.xp })
      setResult({
        stars,
        ...r,
        correctFirstTry: cft,
        total,
        firstCompletion: first,
        levelBefore,
        levelAfter: (useGame.getState().skills[skill]?.level ?? 1) as Level,
      })
    },
    [devamli, finishGame, gameId, levelBefore, skill, total, yarimTut],
  )

  const next = useCallback(
    (cft: number) => {
      busy.current = false
      setFeedback(null)
      setMessage(null)
      setAttempts(0)
      if (index + 1 >= total) {
        finish(cft)
        return
      }
      const lv = (useGame.getState().skills[skill]?.level ?? 1) as Level
      const h = [...history, make(rng, grade, lv, history)]
      setHistory(h)
      setIndex(index + 1)
      // sıradaki soru da saklanır: çıkıp dönünce aynı soru gelsin (etkinlik kapandıysa yazılmaz)
      if (acik.current) sakla(h, index + 1, cft, hearts, 0)
    },
    [finish, grade, hearts, history, index, make, rng, sakla, skill, total],
  )

  /** Cevap ver. `explain` ikinci yanlışta gösterilecek çözüm açıklaması. */
  const answer = useCallback(
    (correct: boolean, opts: { explain?: string; hint?: string; delay?: number } = {}) => {
      if (busy.current || result) return
      if (attempts === 0) onSoru?.(question, correct, (useGame.getState().skills[skill]?.level ?? 1) as Level)
      recordAttempt(beceri?.(question) ?? skill, correct)
      if (correct) {
        busy.current = true
        const first = attempts === 0
        const cft = correctFirstTry + (first ? 1 : 0)
        if (first) setCorrectFirstTry(cft)
        setFeedback('correct')
        const p = PRAISE[Math.floor(Math.random() * PRAISE.length)]
        setMessage(p)
        // kutlama sırasında çıkılsa da bu soru bitmiş sayılır
        if (index + 1 < total) sakla(history, index + 1, cft, hearts, 0)
        sfx('correct')
        setTimeout(() => sfx('star'), 250)
        setTimeout(() => next(cft), opts.delay ?? 1700)
      } else {
        const n = attempts + 1
        setAttempts(n)
        const kalp = Math.max(0, hearts - 1)
        setHearts(kalp)
        sfx('wrong')
        if (n >= 2) {
          if (index + 1 < total) sakla(history, index + 1, correctFirstTry, kalp, 0) // cevap gösterildi: devam ederken sıradaki soru gelir
          busy.current = true
          setFeedback('reveal')
          const m = opts.explain ?? 'Doğru cevaba birlikte bakalım.'
          setMessage(m) // yalnızca yazı: açıklamalar seslendirilmez (bkz. src/audio/speech.ts)
        } else {
          sakla(history, index, correctFirstTry, kalp, n)
          setFeedback('wrong')
          const e = opts.hint ?? ENCOURAGE[Math.floor(Math.random() * ENCOURAGE.length)]
          setMessage(e)
          setTimeout(() => setFeedback((f) => (f === 'wrong' ? null : f)), 900)
        }
      }
    },
    [attempts, beceri, correctFirstTry, hearts, history, index, next, onSoru, question, recordAttempt, result, sakla, skill, total],
  )

  /** Açıklama gösterildikten sonra çocuk "Devam" der */
  const continueAfterReveal = useCallback(() => next(correctFirstTry), [next, correctFirstTry])

  return {
    question,
    index,
    total,
    attempts,
    hearts,
    feedback,
    message,
    result,
    level,
    grade,
    answer,
    continueAfterReveal,
    /** yarım kalan tur varsa: kaldığı yer; giriş penceresi iki seçenek gösterir */
    yarim: yarim ? { soru: yarim.index + 1, bastan } : null,
  }
}
