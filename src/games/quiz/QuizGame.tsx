/**
 * ORTAK OYUN MOTORU — tüm dersler ve sınıflar için.
 * Mekanikler: seçmeli (karo / geniş / baloncuk / hikâye), sıralama (tren / zincir), ayırma (sepetler).
 * Bkz. game-mechanics-developer skill.
 */
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GameShell, type OyunTemasi } from '../GameShell'
import { useRoundEngine } from '../useRoundEngine'
import { gameById, introFor } from '../../content/games'
import { GENERATORS } from '../../content/generators'
import type { ChoiceQ, Option, OrderQ, Question, SortQ } from './types'
import { VisualView } from './Visuals'
import { InputView, LessonView, MatchView, MemoryView } from './InteractiveViews'
import { TraceView } from './TraceView'
import { PopView, SearchView } from './GameViews'
import { ModelView } from './ModelView'
import { KosuView } from './KosuView'
import { KanatView } from './KanatView'
import { ZiplaView } from './ZiplaView'
import { HarfTahminView } from './HarfTahminView'
import { FirlatView } from './FirlatView'
import { LabirentView } from './LabirentView'
import { SolucanView } from './SolucanView'
import { Obj } from '../../components/ui/Obj'
import { SpeechBubble } from '../../components/ui/SpeechBubble'
import { StarBurst } from '../../components/fx/Confetti'
import { harfIlerlet } from '../../content/okumaYazmaGames'
import { harfTamam } from '../../odeme/erisim'
import { useGame } from '../../state/store'
import { sfx } from '../../audio/sfx'
import { speak, useSesli } from '../../audio/speech'
import { makeRng, shuffle } from '../../learning/rng'
import { LETTER_ORDER } from '../../content/letters'
import type { Grade } from '../../content/types'
import type { Feedback } from '../useRoundEngine'
import type { Level } from '../../learning/mastery'
import { turSayisi, UZUN_TUR } from '../../content/ek15/tur'
import { tur } from '../../content/tekrarsiz'
import { sonOgeler, sonOgeYaz } from '../sonOge'

type Answer = (correct: boolean, opts?: { explain?: string; hint?: string; delay?: number }) => void

export default function QuizGame({ gameId, onReplay }: { gameId: string; onReplay: () => void }) {
  const meta = gameById(gameId)!
  const gen = GENERATORS[gameId]
  // yeni etkinlikte dinleme metni baştan okunsun
  useState(() => {
    sonMetin = ''
    return 0
  })
  const [grade] = useState(() => (useGame.getState().grade ?? meta.grades[0]) as Grade) // tur boyunca sabit
  const needsReview = useGame((s) => s.skills[meta.skill]?.needsReview ?? false)
  // önceki turlarda çıkan nesneler geriye atılır: etkinlik yeniden açılınca yenileri gelir
  const [eski] = useState(() => sonOgeler(gameId))
  const make = useCallback((rng: Parameters<typeof gen>[0], g: Grade, l: Parameters<typeof gen>[2], h: Question[]) => {
    tur.eski = eski
    try { return gen(rng, g, l, h) } finally { tur.eski = new Map() }
  }, [gen, eski])
  // ilk denemede yanlış yapılan soru Soru Kutusu'na düşer
  const onSoru = useCallback((q: Question, dogru: boolean, level: Level) => { sonOgeYaz(gameId, q); if (!dogru) useGame.getState().kutuyaAt({ gameId, grade, level, q }) }, [gameId, grade])
  const eng = useRoundEngine<Question>({ gameId, skill: meta.skill, total: turSayisi(gameId, gen, grade, meta.total ?? 6), make, onSoru, devamli: UZUN_TUR.includes(grade) })
  const q = eng.question

  // Okuma Yazma Yolu: harf adasının sonundaki oyun bitince öğrenilen son harf ilerler (oy-<harf>-oyun);
  // ücretsiz pakette oyun kilitliyse ücretsiz etkinliklerin bitmesi yeter
  useEffect(() => {
    const harf = eng.result ? harfTamam(gameId) : null
    if (!harf) return
    const st = useGame.getState()
    const i = harfIlerlet(st.letterIdx, LETTER_ORDER, { ...st.gameResults, [`oy-${harf}-oyun`]: 1 })
    if (i > st.letterIdx) st.setLetterIdx(i)
  }, [eng.result, gameId])

  // yeniden anlatım: kolay seviyede çözümlü bir örnek
  const example = useMemo(() => (needsReview ? gen(makeRng(7), grade, 1, []) : null), [needsReview, gen, grade])

  return (
    <GameShell
      meta={meta}
      backdrop={meta.backdrop}
      tema={oyunTemasi(q)}
      genisAlan={!!oyunTemasi(q) || (q.type === 'choice' && q.layout === 'zipla')}
      host={meta.host}
      index={eng.index}
      total={eng.total}
      hearts={eng.hearts}
      feedback={eng.feedback}
      message={eng.message}
      result={eng.result}
      onContinueReveal={eng.continueAfterReveal}
      onReplay={onReplay}
      yarim={eng.yarim}
      intro={
        meta.lesson
          ? { text: meta.lesson.text, demo: <LessonView lesson={meta.lesson} />, title: 'Öğrenelim' }
          : { text: introFor(meta, grade), demo: <IntroDemo icon={meta.icon} /> }
      }
      reteach={
        example
          ? { text: `Birlikte bir örneğe bakalım: ${example.explain}`, demo: <ExampleView q={example} /> }
          : null
      }
    >
      <div key={eng.index} className="mk-oyun-alani absolute inset-x-0 bottom-[56px] top-[86px] z-10 overflow-y-auto overflow-x-hidden pb-2 sm:top-[96px]">
        <SoruGorunumu q={q} feedback={eng.feedback} answer={eng.answer} />
      </div>
    </GameShell>
  )
}

/** ada sonu oyununun masal görünümü (diğer sorularda yok) */
function oyunTemasi(q: Question): OyunTemasi | undefined {
  if (q.type !== 'choice') return undefined
  return q.layout === 'solucan' ? 'orman' : q.layout === 'labirent' || q.layout === 'firlat' || q.layout === 'kanat' || q.layout === 'kosu' ? q.layout : undefined
}

/** sorunun türüne göre ekranı (oyunlar ve Soru Kutusu testi ortak kullanır) */
export function SoruGorunumu({ q, feedback, answer }: { q: Question; feedback: Feedback; answer: Answer }) {
  return (
    <>
      {q.type === 'choice' && <ChoiceView q={q} feedback={feedback} answer={answer} />}
      {q.type === 'order' && <OrderView q={q} feedback={feedback} answer={answer} />}
      {q.type === 'sort' && <SortView q={q} feedback={feedback} answer={answer} />}
      {q.type === 'match' && <MatchView q={q} feedback={feedback} answer={answer} />}
      {q.type === 'input' && <InputView q={q} feedback={feedback} answer={answer} />}
      {q.type === 'memory' && <MemoryView q={q} answer={answer} />}
      {q.type === 'trace' && <TraceView q={q} feedback={feedback} answer={answer} />}
      {q.type === 'pop' && <PopView q={q} answer={answer} />}
      {q.type === 'search' && <SearchView q={q} answer={answer} />}
      {q.type === 'model' && <ModelView q={q} answer={answer} />}
    </>
  )
}

function IntroDemo({ icon }: { icon: string }) {
  return (
    <motion.div animate={{ y: [0, -12, 0], rotate: [-4, 4, -4] }} transition={{ duration: 2.4, repeat: Infinity }}>
      <Obj name={icon} size={150} />
    </motion.div>
  )
}

function ExampleView({ q }: { q: Question }) {
  if (q.type === 'choice')
    return (
      <div className="flex flex-col items-center gap-2">
        {q.visual && <VisualView v={q.visual} size="sm" />}
        <p className="mk-display text-center text-[18px]">{q.prompt}</p>
        <span className="rounded-xl bg-[var(--mk-green)] px-3 py-1 font-black text-white">{optionText(q.options[q.answer])}</span>
      </div>
    )
  if (q.type === 'order')
    return (
      <div className="flex flex-wrap justify-center gap-1">
        {q.pieces.map((p, i) => (
          <span key={i} className="mk-display rounded-xl bg-[var(--mk-green)] px-3 py-1 text-[20px] text-white">
            {p}
          </span>
        ))}
      </div>
    )
  if (q.type === 'trace')
    return <span className="mk-display text-[80px] text-[var(--mk-orange)]">{q.letter}</span>
  if (q.type === 'input')
    return (
      <div className="flex flex-col items-center gap-2">
        {q.visual && <VisualView v={q.visual} size="sm" />}
        <p className="mk-display text-center text-[18px]">{q.prompt}</p>
        <span className="rounded-xl bg-[var(--mk-green)] px-3 py-1 font-black text-white">{q.answer}</span>
      </div>
    )
  if (q.type === 'match' || q.type === 'memory') {
    const pairs = q.type === 'match' ? q.pairs.map((p) => [p.left, p.right]) : q.pairs.map((p) => [p.a, p.b])
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {pairs.slice(0, 3).map(([a, b], i) => (
          <span key={i} className="mk-display rounded-xl bg-[var(--mk-green)] px-3 py-1 text-[18px] text-white">
            {optionText(a) || '🖼'} = {optionText(b) || '🖼'}
          </span>
        ))}
      </div>
    )
  }
  if (q.type === 'model')
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {q.yuvalar.map((y) => (
          <span key={y.id} className="mk-display rounded-xl bg-[var(--mk-green)] px-3 py-1 text-[20px] text-white">
            {y.dogru}
          </span>
        ))}
      </div>
    )
  if (q.type === 'pop' || q.type === 'search')
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {(q.type === 'pop' ? [q.target] : q.words).map((w) => (
          <span key={w} className="mk-display rounded-xl bg-[var(--mk-green)] px-3 py-1 text-[22px] text-white">
            {w}
          </span>
        ))}
      </div>
    )
  return (
    <div className="flex gap-3">
      {q.bins.map((b) => (
        <div key={b.id} className="rounded-xl px-3 py-2 text-center text-white" style={{ background: b.color }}>
          <p className="mk-display">{b.label}</p>
          <p className="text-[12px] font-bold">{q.items.find((i) => i.bin === b.id)?.label}</p>
        </div>
      ))}
    </div>
  )
}

const optionText = (o: Option) => o.label ?? ''

/* ================================ SEÇMELİ ================================ */
function ChoiceView({ q, feedback, answer }: { q: ChoiceQ; feedback: Feedback; answer: Answer }) {
  const [wrong, setWrong] = useState<number[]>([])
  const [shake, setShake] = useState<number | null>(null)
  const solved = feedback === 'correct' || feedback === 'reveal'

  const pickOpt = (i: number) => {
    if (solved || wrong.includes(i)) return
    if (i === q.answer) answer(true)
    else {
      setWrong((w) => [...w, i])
      setShake(i)
      setTimeout(() => setShake(null), 450)
      answer(false, { explain: q.explain, hint: q.hint })
    }
  }

  const state = (i: number) => (solved && i === q.answer ? (feedback === 'correct' ? 'win' : 'glow') : wrong.includes(i) ? 'wrong' : 'idle')

  if (q.passage) return <StoryView q={q} state={state} pick={pickOpt} shake={shake} />
  if (q.layout === 'bubbles') return <BubbleView q={q} state={state} pick={pickOpt} shake={shake} feedback={feedback} />
  if (q.layout === 'kosu') return <KosuView q={q} state={state} pick={pickOpt} feedback={feedback} />
  if (q.layout === 'kanat') return <KanatView q={q} state={state} pick={pickOpt} feedback={feedback} />
  if (q.layout === 'zipla') return <ZiplaView q={q} state={state} pick={pickOpt} feedback={feedback} />
  if (q.layout === 'harf') return <HarfTahminView q={q} pick={pickOpt} feedback={feedback} />
  if (q.layout === 'firlat') return <FirlatView q={q} state={state} pick={pickOpt} feedback={feedback} />
  if (q.layout === 'labirent') return <LabirentView q={q} state={state} pick={pickOpt} feedback={feedback} />
  if (q.layout === 'solucan') return <SolucanView q={q} state={state} pick={pickOpt} feedback={feedback} />

  const wide = q.layout === 'wide' || q.options.some((o) => (o.label?.length ?? 0) > 14)
  const visualOpts = q.options.some((o) => o.visual || o.img)
  const allShort = !visualOpts && q.options.every((o) => (o.label?.length ?? 0) <= 5)
  return (
    <div className="flex h-full flex-col items-center justify-start gap-3 px-3">
      <div className="w-[min(760px,92vw)]">
        <SpeechBubble soru text={q.prompt} spoken={q.spoken} tail="none" size={q.prompt.length > 60 ? 'md' : 'lg'} />
      </div>
      <div className={`flex w-full flex-1 items-center justify-center gap-6 ${q.visual ? 'flex-col gap-[clamp(16px,3vh,40px)] md:landscape:flex-row' : 'flex-col'}`}>
        {q.visual && (
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16 }} className="relative grid max-w-[min(560px,90vw)] place-items-center rounded-[28px] border-[3px] border-[#d5c7f7] bg-[linear-gradient(175deg,rgba(255,255,255,0.96),rgba(241,234,255,0.94))] p-4 shadow-[inset_0_2px_0_#fff,0_6px_0_#c3b1f0,0_18px_28px_rgba(50,30,110,0.20)] [@media(max-width:520px)_and_(max-height:700px)]:p-2.5 [@media(max-width:520px)_and_(max-height:700px)]:[zoom:0.7] [@media(max-height:560px)]:p-2 [@media(max-height:560px)]:[zoom:0.55]">
            <VisualView v={q.visual} />
            {feedback === 'correct' && <StarBurst />}
          </motion.div>
        )}
        <div className={wide ? 'flex w-[min(620px,92vw)] flex-col gap-3 [@media(max-height:700px)]:gap-2' : `grid gap-[clamp(10px,1.6vw,20px)] ${q.options.length === 4 ? (visualOpts ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4') : q.options.length > 4 ? 'grid-cols-2 sm:grid-cols-3 md:grid-flow-col md:grid-cols-none' : 'grid-flow-col'}`} role="group" aria-label="Cevaplar">
          {q.options.map((o, i) => (
            <OptionTile key={i} o={o} wide={wide} big={allShort} state={state(i)} shake={shake === i} delay={i * 0.07} onClick={() => pickOpt(i)} />
          ))}
        </div>
      </div>
    </div>
  )
}

type TileState = 'idle' | 'wrong' | 'win' | 'glow'
function tileStyle(state: TileState) {
  const win = state === 'win'
  const glow = state === 'glow'
  return {
    background: state === 'wrong' ? '#ece7f7' : win ? 'linear-gradient(180deg,#6fd34d,#46ab2a)' : 'linear-gradient(175deg,#fff 30%,#f1eaff)',
    border: `3px solid ${win ? '#3a8f1d' : glow ? '#5b3fd6' : '#d5c7f7'}`,
    boxShadow: state === 'wrong' ? 'none' : `inset 0 2px 0 rgba(255,255,255,0.9), 0 6px 0 ${win ? '#2f7a16' : glow ? '#4f22a8' : '#c3b1f0'}, 0 16px 24px rgba(50,30,110,0.20)${glow ? ', 0 0 0 6px rgba(91,63,214,0.30)' : ''}`,
    color: win ? '#fff' : '#1b2559',
    opacity: state === 'wrong' ? 0.72 : 1,
  }
}

function OptionTile({ o, wide, big: bigProp, state, shake, delay, onClick }: { o: Option; wide: boolean; big?: boolean; state: TileState; shake: boolean; delay: number; onClick: () => void }) {
  const big = !wide && !!bigProp
  return (
    <motion.button
      data-dogru={state === 'glow' || undefined}
      aria-label={o.label ?? 'Seçenek'}
      initial={{ y: 40, opacity: 0, scale: 0.9 }}
      animate={shake ? { x: [0, -12, 12, -8, 8, 0], y: 0, opacity: 1, scale: 1 } : { y: 0, opacity: 1, x: 0, scale: state === 'win' || state === 'glow' ? 1.06 : 1 }}
      transition={shake ? { duration: 0.4 } : { type: 'spring', stiffness: 300, damping: 20, delay }}
      whileHover={state === 'idle' ? { y: -6 } : {}}
      whileTap={state === 'idle' ? { scale: 0.94 } : {}}
      onClick={onClick}
      disabled={state === 'wrong'}
      className={`relative flex items-center justify-center gap-2 rounded-[22px] ${wide ? 'min-h-[66px] w-full px-5 py-3 text-left [@media(max-height:700px)]:min-h-[54px] [@media(max-height:700px)]:py-2' : big ? 'h-[clamp(84px,10vw,120px)] min-w-[clamp(84px,10vw,120px)] px-2 sm:px-4' : 'min-h-[clamp(84px,10vw,120px)] min-w-[clamp(92px,27vw,170px)] flex-col px-2.5 py-3 sm:px-4 [@media(max-height:560px)]:min-h-[64px] [@media(max-height:560px)]:py-1.5'}`}
      style={tileStyle(state)}
    >
      {o.img && <Obj name={o.img} size={wide ? 44 : 'clamp(36px, 9vh, 72px)'} shadow={false} />}
      {o.visual && <VisualView v={o.visual} size="sm" />}
      {o.label && (
        <span className={`mk-display leading-tight ${big ? ((o.label?.length ?? 0) <= 2 ? 'text-[clamp(38px,5vw,60px)]' : (o.label?.length ?? 0) === 3 ? 'text-[clamp(31px,5vw,60px)]' : 'text-[clamp(24px,5vw,60px)]') : wide ? 'text-[clamp(18px,2vw,23px)]' : 'text-[clamp(20px,2.3vw,28px)] text-center'}`} style={{ textShadow: state === 'win' ? '0 2px 0 #2f7a16' : undefined }}>
          {o.label}
        </span>
      )}
      {state === 'wrong' && <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-white text-[15px] shadow">✗</span>}
      {state === 'win' && <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-white text-[18px] text-[var(--mk-green-dark)] shadow">✓</span>}
    </motion.button>
  )
}

/* ---------------- Harf Avı: yüzen baloncuklar ---------------- */
const BUBBLE_COLORS = ['#ff7aa8', '#ffb020', '#2ec4c9', '#9b6ef3', '#5bc236', '#5ab8f5']
function BubbleView({ q, state, pick, shake, feedback }: { q: ChoiceQ; state: (i: number) => TileState; pick: (i: number) => void; shake: number | null; feedback: Feedback }) {
  const calm = useGame((s) => s.settings.calm)
  const pos = useMemo(() => {
    const r = makeRng(q.options.length * 31 + q.prompt.length)
    const base = [[18, 28], [46, 18], [74, 30], [30, 60], [62, 62], [86, 55]]
    return shuffle(r, base).slice(0, q.options.length).map(([x, y]) => ({ x: x + r() * 6 - 3, y: y + r() * 6 - 3, d: r() * 2 }))
  }, [q])
  return (
    <div className="relative flex h-full flex-col items-center px-3">
      <div className="z-10 w-[min(640px,92vw)]">
        <SpeechBubble soru text={q.prompt} spoken={q.spoken} tail="none" size="lg" />
      </div>
      {q.visual && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 15 }} className="z-10 mt-2 rounded-[28px] bg-white/60 p-3 shadow-lg backdrop-blur-[2px]">
          <VisualView v={q.visual} size="sm" />
        </motion.div>
      )}
      <div className="relative w-full flex-1">
        {q.options.map((o, i) => {
          const st = state(i)
          const c = BUBBLE_COLORS[i % BUBBLE_COLORS.length]
          return (
            <motion.button
              key={i}
              aria-label={`${o.label} harfi`}
              onClick={() => {
                sfx('pop')
                pick(i)
              }}
              disabled={st === 'wrong'}
              className="absolute grid place-items-center rounded-full"
              style={{
                left: `${pos[i].x}%`,
                top: `${pos[i].y}%`,
                width: 'clamp(96px, 12vw, 140px)',
                height: 'clamp(96px, 12vw, 140px)',
                marginLeft: 'calc(clamp(96px, 12vw, 140px) / -2)',
                background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.35) 22%, ${c}cc 60%, ${c} 100%)`,
                boxShadow: st === 'win' ? `0 0 0 8px #5bc236, 0 0 40px 10px rgba(91,194,54,0.6)` : st === 'glow' ? '0 0 0 8px #5ab8f5, 0 0 40px 10px rgba(90,184,245,0.7)' : `inset -8px -10px 20px rgba(0,0,0,0.12), 0 12px 24px rgba(90,80,120,0.14), 0 0 30px ${c}88`,
                opacity: st === 'wrong' ? 0.25 : 1,
              }}
              initial={{ scale: 0, y: 60 }}
              animate={
                st === 'win'
                  ? { scale: [1, 1.35, 0], opacity: [1, 1, 0] }
                  : shake === i
                    ? { x: [0, -14, 14, -8, 8, 0], scale: 1, y: 0 }
                    : calm
                      ? { scale: 1, y: 0 }
                      : { scale: 1, y: [0, -14, 0], x: [0, 6, 0] }
              }
              transition={st === 'win' ? { duration: 0.6 } : shake === i ? { duration: 0.4 } : { y: { duration: 3 + pos[i].d, repeat: Infinity, ease: 'easeInOut' }, x: { duration: 4 + pos[i].d, repeat: Infinity, ease: 'easeInOut' }, scale: { type: 'spring', delay: i * 0.1 } }}
              whileHover={{ scale: 1.08 }}
            >
              <span className="mk-title text-[clamp(48px,6vw,72px)]">{o.label}</span>
            </motion.button>
          )
        })}
        {feedback === 'correct' && <StarBurst x="50%" y="40%" count={16} />}
      </div>
    </div>
  )
}

/* ---------------- Okuma Hikâyesi: açık kitap ---------------- */
/** en son seslendirilen metin (aynı dinleme metninin sonraki sorularında metni tekrar okumamak için) */
let sonMetin = ''
function StoryView({ q, state, pick, shake }: { q: ChoiceQ; state: (i: number) => TileState; pick: (i: number) => void; shake: number | null }) {
  const p = q.passage!
  const grade = useGame((st) => st.grade)
  const sesli = useSesli()
  useEffect(() => {
    // dinleme: metin yeni geldiyse metin + soru, aynı metnin sonraki sorusunda yalnızca soru okunur.
    // okuma metni: yalnızca 1. sınıfta kendiliğinden okunur (sonrasında çocuk kendisi okur; 🔊 ile dinleyebilir)
    const soru = q.spoken ?? q.prompt
    const t = setTimeout(() => {
      // (StrictMode'un çift çalıştırmasından etkilenmemek için işaret seslendirme anında güncellenir)
      const yeni = sonMetin !== p.text
      sonMetin = p.text
      const metin = p.dinle ? (yeni ? `${p.title}. ${p.text} Şimdi soruyu dinle. ${soru}` : soru) : grade === 1 ? `${p.title}. ${p.text}` : ''
      if (metin) speak(metin)
    }, 400)
    return () => clearTimeout(t)
  }, [p, q.prompt, q.spoken, grade])
  if (p.dinle && sesli) return <ListenView q={q} state={state} pick={pick} shake={shake} />
  return (
    <div className="flex min-h-full items-center justify-center px-3">
      <motion.div
        initial={{ rotateX: 30, scale: 0.85, opacity: 0 }}
        animate={{ rotateX: 0, scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        className="relative grid w-[min(1100px,96vw)] grid-cols-1 overflow-hidden rounded-[26px] border-[6px] border-[#8f3d2a] bg-[#8f3d2a] shadow-[0_24px_50px_rgba(90,80,120,0.14)] md:grid-cols-2"
      >
        {/* sol sayfa */}
        <div className="relative flex flex-col gap-2 bg-[linear-gradient(90deg,#fffaf4_0%,#fbf1dc_92%,#e9d8b4_100%)] p-5">
          <div className="flex items-center gap-2">
            {p.img && <Obj name={p.img} size={64} />}
            <h2 className="mk-display text-[clamp(22px,2.6vw,30px)] text-[#8f3d2a]">{p.title}</h2>
            {sesli && (
            <button aria-label="Metni sesli dinle" onClick={() => speak(`${p.title}. ${p.text}`, { force: true })} className="ml-auto grid h-12 w-12 place-items-center rounded-full bg-[var(--mk-green)] text-white shadow-[0_6px_16px_rgba(90,80,120,0.12)] active:translate-y-1">
              <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden>
                <path d="M5 12 H11 L18 6 V26 L11 20 H5 Z" fill="#fff" />
                <path d="M22 11 Q26 16 22 21" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </button>
            )}
          </div>
          <p className="font-[Nunito] text-[clamp(17px,1.9vw,22px)] font-bold leading-relaxed text-[#1b2559]">{p.text}</p>
        </div>
        {/* sağ sayfa */}
        <div className="flex flex-col gap-3 bg-[linear-gradient(270deg,#fffaf4_0%,#fbf1dc_92%,#e9d8b4_100%)] p-5">
          <p className="mk-display text-[clamp(19px,2.2vw,26px)] leading-tight text-[#1b2559]">{q.prompt}</p>
          <div className="flex flex-col gap-2.5" role="group" aria-label="Cevaplar">
            {q.options.map((o, i) => (
              <OptionTile key={i} o={o} wide state={state(i)} shake={shake === i} delay={0.3 + i * 0.07} onClick={() => pick(i)} />
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-6 -translate-x-1/2 bg-[linear-gradient(90deg,rgba(0,0,0,0.0),rgba(0,0,0,0.18),rgba(0,0,0,0))] md:block" />
      </motion.div>
    </div>
  )
}

/* ---------------- Dinleme Metni: yazı yok, kulak ver ---------------- */
function ListenView({ q, state, pick, shake }: { q: ChoiceQ; state: (i: number) => TileState; pick: (i: number) => void; shake: number | null }) {
  const p = q.passage!
  const [dinlendi, setDinlendi] = useState(1)
  const replay = () => {
    sfx('tap')
    setDinlendi((n) => n + 1)
    speak(`${p.title}. ${p.text}`, { force: true })
  }
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 overflow-y-auto px-3 py-2">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex w-[min(760px,94vw)] items-center gap-4 rounded-[26px] border-4 border-[#2a7fd4] bg-[linear-gradient(135deg,#e6f4ff,#cfe8ff)] p-4 shadow-[0_16px_28px_rgba(90,80,120,0.14)]"
      >
        <motion.div animate={{ rotate: [0, -6, 6, 0] }} transition={{ repeat: Infinity, duration: 2.4 }}>
          <Obj name="headphone" size={84} />
        </motion.div>
        <div className="flex flex-1 flex-col">
          <span className="text-[13px] font-black uppercase tracking-wide text-[#1b5fa3]">Dinleme metni</span>
          <span className="mk-display text-[clamp(22px,2.6vw,30px)] leading-none text-[#123e6b]">{p.title}</span>
          <span className="mt-1 text-[14px] font-bold text-[#355b80]">Metin yazılı değil, dikkatle dinle! Unutursan tekrar dinleyebilirsin.</span>
        </div>
        <button
          onClick={replay}
          aria-label="Metni tekrar dinle"
          className="mk-candy !min-h-[60px] !px-5 !text-[19px]"
          style={{ ['--c' as string]: 'var(--mk-sky)', ['--c-dark' as string]: '#1b5fa3' }}
        >
          {dinlendi > 1 ? 'Tekrar dinle' : 'Dinle'}
        </button>
      </motion.div>
      <div className="w-[min(760px,94vw)]">
        <SpeechBubble text={q.prompt} spoken={q.spoken} tail="none" />
      </div>
      <div className="grid w-[min(760px,94vw)] grid-cols-1 gap-2.5 sm:grid-cols-2" role="group" aria-label="Cevaplar">
        {q.options.map((o, i) => (
          <OptionTile key={i} o={o} wide state={state(i)} shake={shake === i} delay={0.3 + i * 0.07} onClick={() => pick(i)} />
        ))}
      </div>
    </div>
  )
}

/* ================================ SIRALAMA (TREN) ================================ */
function OrderView({ q, feedback, answer }: { q: OrderQ; feedback: Feedback; answer: Answer }) {
  const tiles = useMemo(() => {
    const r = makeRng(q.pieces.join().length * 13 + q.pieces.length)
    return shuffle(r, [...q.pieces.map((p, i) => ({ p, key: `p${i}` })), ...(q.extra ?? []).map((p, i) => ({ p, key: `x${i}` }))])
  }, [q])
  const [placed, setPlaced] = useState<string[]>([])
  const [shake, setShake] = useState<string | null>(null)
  const revealed = feedback === 'reveal'
  const done = placed.length === q.pieces.length
  const shown = revealed ? q.pieces.map((_, i) => `p${i}`) : placed

  const tap = (key: string, text: string) => {
    if (done || revealed || placed.includes(key)) return
    const expected = q.pieces[placed.length]
    if (text === expected) {
      sfx('pick')
      const np = [...placed, key]
      setPlaced(np)
      if (np.length === q.pieces.length) {
        sfx('whoosh')
        setTimeout(() => answer(true, { delay: 2000 }), 350)
      }
    } else {
      setShake(key)
      setTimeout(() => setShake(null), 420)
      // tek harflik parçada (ör. kalem A/B/C) ilk harfi söylemek cevabı verir
      answer(false, { explain: q.explain, hint: expected.length > 1 ? `Bir daha deneyelim! Sıradaki parça “${expected.slice(0, 1)}” ile başlıyor.` : 'Bir daha deneyelim! Resme dikkatle bak.' })
    }
  }
  const textOf = (key: string) => tiles.find((t) => t.key === key)!.p

  const train = q.style === 'train'
  /** görseldeki nesnenin rengi (ör. kalem B mavi): harf düğmesi aynı renkle çerçevelenir */
  const renkOf = (p: string) => (q.visual?.kind === 'lengths' ? q.visual.items.find((it) => it.label === p)?.color : undefined)
  /* parçalar (zincirde boşlukların üstünde, trende altında) */
  const tilesRow = (
      <div className="mt-1 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Parçalar">
        {tiles.map((t) => {
          const used = placed.includes(t.key) || revealed
          return (
            <motion.button
              key={t.key}
              aria-label={t.p}
              onClick={() => tap(t.key, t.p)}
              disabled={used}
              initial={{ y: 40, opacity: 0 }}
              animate={shake === t.key ? { x: [0, -12, 12, -8, 8, 0], y: 0, opacity: 1 } : { y: 0, opacity: used ? 0.25 : 1, scale: used ? 0.85 : 1 }}
              whileHover={!used ? { y: -6 } : {}}
              whileTap={!used ? { scale: 0.92 } : {}}
              className={`mk-display rounded-[18px] ${train ? 'min-w-[86px] px-5 py-3 text-[clamp(26px,3vw,38px)]' : 'px-4 py-2 text-[clamp(15px,1.8vw,20px)]'}`}
              style={{ ...tileStyle('idle'), ...(renkOf(t.p) ? { borderColor: renkOf(t.p), boxShadow: `inset 0 -6px 0 ${renkOf(t.p)}, 0 10px 24px rgba(90,80,120,0.14)` } : {}) }}
            >
              {t.p}
            </motion.button>
          )
        })}
      </div>
  )
  return (
    <div className="flex h-full flex-col items-center justify-start gap-3 px-3">
      <div className="w-[min(720px,92vw)]">
        <SpeechBubble soru text={train ? 'Resme bak, hece vagonlarını doğru sıraya diz!' : q.prompt} spoken={q.spoken} tail="none" />
      </div>
      {q.img && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className={`mk-wood rounded-[22px] p-2 ${train ? '' : 'hidden [@media(min-height:860px)]:block'}`}>
          <div className="rounded-xl bg-[#fff8e9] p-2">
            <Obj name={q.img} size={'clamp(80px,11vw,130px)'} />
          </div>
        </motion.div>
      )}
      {q.visual && (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex w-[min(640px,92vw)] justify-center">
          <VisualView v={q.visual} />
        </motion.div>
      )}
      {!train && tilesRow}
      {/* tren / zincir */}
      <motion.div
        className={`flex items-end ${train ? 'gap-1' : 'flex-col gap-1.5 [@media(max-height:560px)]:grid [@media(max-height:560px)]:grid-cols-2'}`}
        animate={done && train ? { x: [0, 30, 900] } : { x: 0 }}
        transition={done && train ? { duration: 2, times: [0, 0.3, 1], ease: 'easeIn', delay: 0.4 } : {}}
      >
        {train && <Locomotive />}
        {q.pieces.map((_, i) => {
          const key = shown[i]
          return (
            <div key={i} className={train ? 'flex flex-col items-center' : 'w-[min(560px,90vw)] [@media(max-height:560px)]:w-[min(360px,44vw)]'}>
              <div
                className={`grid place-items-center rounded-2xl border-4 ${train ? 'h-[clamp(68px,8vw,92px)] min-w-[clamp(84px,10vw,118px)] px-3' : 'min-h-[clamp(38px,6.4vh,52px)] w-full px-4 py-1'}`}
                style={{
                  background: key ? (revealed ? '#bfe6ff' : ['#ffd23f', '#ff7aa8', '#2ec4c9', '#9b6ef3', '#5bc236', '#ff9a2e'][i % 6]) : 'rgba(255,255,255,0.65)',
                  borderColor: key ? 'rgba(0,0,0,0.25)' : '#e7e0f2',
                  borderStyle: key ? 'solid' : 'dashed',
                  boxShadow: key ? '0 6px 0 rgba(0,0,0,0.18)' : 'none',
                }}
              >
                <AnimatePresence>
                  {key && (
                    <motion.span initial={{ scale: 0, y: -40 }} animate={{ scale: 1, y: 0 }} className={`mk-display ${train ? 'text-[clamp(28px,3.4vw,42px)] text-white [text-shadow:0_2px_0_rgba(0,0,0,0.3)]' : 'text-[clamp(17px,2vw,22px)] text-ink'}`}>
                      {textOf(key)}
                    </motion.span>
                  )}
                </AnimatePresence>
                {!key && <span className="mk-display text-[22px] text-[#c9b48c]">{i + 1}</span>}
              </div>
              {train && (
                <div className="flex gap-6">
                  <Wheel />
                  <Wheel />
                </div>
              )}
            </div>
          )
        })}
      </motion.div>
      {train && <div className="h-2 w-[min(760px,92vw)] rounded-full bg-[repeating-linear-gradient(90deg,#7a4a22_0_14px,#a0673a_14px_28px)]" />}
      {train && tilesRow}
    </div>
  )
}

function Locomotive() {
  return (
    <svg viewBox="0 0 140 120" className="w-[clamp(100px,12vw,140px)]" aria-hidden>
      <rect x="10" y="40" width="80" height="50" rx="10" fill="#e8463c" stroke="#8f1f1b" strokeWidth="4" />
      <rect x="70" y="15" width="56" height="75" rx="10" fill="#2a7fd4" stroke="#1b5a9c" strokeWidth="4" />
      <rect x="80" y="26" width="36" height="26" rx="6" fill="#bfe6ff" />
      <rect x="22" y="18" width="18" height="26" rx="4" fill="#1b2559" />
      <motion.circle cx="31" cy="10" r="9" fill="#fff" opacity="0.85" animate={{ cy: [10, -10], opacity: [0.85, 0], r: [8, 16] }} transition={{ duration: 1.4, repeat: Infinity }} />
      <circle cx="30" cy="96" r="14" fill="#1b2559" />
      <circle cx="30" cy="96" r="6" fill="#ffd23f" />
      <circle cx="98" cy="96" r="14" fill="#1b2559" />
      <circle cx="98" cy="96" r="6" fill="#ffd23f" />
      <rect x="2" y="62" width="12" height="18" rx="4" fill="#ffd23f" />
    </svg>
  )
}
function Wheel() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="#1b2559" />
      <circle cx="12" cy="12" r="4" fill="#ffd23f" />
    </svg>
  )
}

/* ================================ AYIRMA (SEPETLER) ================================ */
function SortView({ q: soru, feedback, answer }: { q: SortQ; feedback: Feedback; answer: Answer }) {
  // kısa ekrana sığan kart sayısı (dik telefonda yazılar uzunsa daha az); fazlası (kutusunda başka kart kalıyorsa) gösterilmez
  const [q] = useState(() => {
    const items = [...soru.items]
    const uzun = items.reduce((t, x) => t + x.label.length, 0) / items.length > 20
    const en = innerHeight <= 560 ? 8 : innerWidth >= 640 ? 99 : innerHeight <= 600 ? (uzun ? 4 : 5) : innerHeight <= 720 ? (uzun ? 5 : 7) : 99
    for (let i = items.length - 1; i >= 0 && items.length > en; i--) if (items.filter((x) => x.bin === items[i].bin).length > 1) items.splice(i, 1)
    return { ...soru, items }
  })
  const [placed, setPlaced] = useState<Record<number, string>>({})
  const [selected, setSelected] = useState<number | null>(null)
  const [shake, setShake] = useState<number | null>(null)
  const binRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const revealed = feedback === 'reveal'
  const allPlaced = Object.keys(placed).length === q.items.length
  const [dar] = useState(() => innerWidth < 640 || innerHeight <= 560) // telefonda çok kart sığsın

  const drop = (i: number, binId: string) => {
    if (placed[i] || revealed) return
    if (q.items[i].bin === binId) {
      sfx('drop')
      const np = { ...placed, [i]: binId }
      setPlaced(np)
      setSelected(null)
      if (Object.keys(np).length === q.items.length) setTimeout(() => answer(true, { delay: 2200 }), 300)
    } else {
      setShake(i)
      setSelected(null)
      setTimeout(() => setShake(null), 420)
      const right = q.bins.find((b) => b.id === q.items[i].bin)!
      answer(false, { explain: q.explain, hint: `Bir daha düşünelim: “${q.items[i].label}” hangi kutuya uyar?` })
      void right
    }
  }

  const onDragEnd = (i: number, info: PanInfo) => {
    for (const b of q.bins) {
      const r = binRefs.current[b.id]?.getBoundingClientRect()
      if (r && info.point.x > r.left && info.point.x < r.right && info.point.y > r.top - 30 && info.point.y < r.bottom) {
        drop(i, b.id)
        return
      }
    }
  }

  return (
    <div className="flex h-full flex-col items-center gap-3 px-3 [@media(max-height:560px)]:gap-1.5">
      <div className="w-[min(720px,92vw)] [@media(max-height:560px)]:[zoom:0.78]">
        <SpeechBubble soru text={q.prompt} spoken={q.spoken} tail="none" />
      </div>
      {/* yan tutulan telefonda kartlar solda, kutular sağda */}
      <div className="contents [@media(max-height:560px)]:flex [@media(max-height:560px)]:min-h-0 [@media(max-height:560px)]:w-full [@media(max-height:560px)]:flex-1 [@media(max-height:560px)]:items-start [@media(max-height:560px)]:gap-3 [@media(max-height:560px)]:pb-12">
      {/* öğeler */}
      <div className="flex min-h-[110px] max-w-[1000px] shrink-0 flex-wrap content-start justify-center gap-3 max-sm:mb-3 max-sm:gap-1.5 [@media(max-height:560px)]:m-0 [@media(max-height:560px)]:min-h-0 [@media(max-height:560px)]:w-[56%] [@media(max-height:560px)]:gap-1">
        {q.items.map((it, i) => {
          if (placed[i] || revealed) return null
          return (
            <motion.div
              key={i}
              role="button"
              tabIndex={0}
              aria-label={it.label}
              aria-pressed={selected === i}
              drag
              dragSnapToOrigin
              dragElastic={0.6}
              whileDrag={{ scale: 1.12, zIndex: 50 }}
              onDragEnd={(_, info) => onDragEnd(i, info)}
              onTap={() => {
                sfx('tap')
                setSelected(selected === i ? null : i)
              }}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelected(i)}
              initial={{ scale: 0, y: -30 }}
              animate={shake === i ? { x: [0, -12, 12, -8, 8, 0], scale: 1, y: 0 } : { scale: selected === i ? 1.08 : 1, y: selected === i ? -8 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18, delay: shake === i ? 0 : i * 0.05 }}
              className="flex min-h-[44px] cursor-grab items-center gap-2 rounded-2xl px-3 py-2 active:cursor-grabbing max-sm:gap-1.5 max-sm:px-2 max-sm:py-1 [@media(max-height:560px)]:min-h-[34px] [@media(max-height:560px)]:gap-1.5 [@media(max-height:560px)]:px-2 [@media(max-height:560px)]:py-0.5"
              style={{ ...tileStyle('idle'), touchAction: 'none', outline: selected === i ? '4px solid #2a7fd4' : 'none', maxWidth: innerHeight <= 560 ? 215 : 260 }}
            >
              {it.img && <Obj name={it.img} size={dar ? 30 : 48} shadow={false} />}
              <span className="mk-display text-[clamp(15px,1.7vw,20px)] leading-tight [@media(max-height:560px)]:text-[13px]">{it.label}</span>
            </motion.div>
          )
        })}
      </div>
      {/* kutular */}
      <div className="mt-auto flex w-full max-w-[1000px] items-stretch justify-center gap-[clamp(10px,2vw,24px)] pb-2 [@media(max-height:560px)]:mt-3 [@media(max-height:560px)]:w-[44%] [@media(max-height:560px)]:gap-2 [@media(max-height:560px)]:self-stretch [@media(max-height:560px)]:pb-0">
        {q.bins.map((b) => {
          const inBin = q.items.map((it, i) => ({ it, i })).filter(({ it, i }) => (revealed ? it.bin === b.id : placed[i] === b.id))
          return (
            <motion.div
              key={b.id}
              ref={(el) => {
                binRefs.current[b.id] = el
              }}
              role="button"
              aria-label={`${b.label} kutusu`}
              onClick={() => selected !== null && drop(selected, b.id)}
              whileHover={selected !== null ? { scale: 1.04 } : {}}
              className="relative flex min-h-[clamp(150px,24vh,220px)] max-sm:[@media(max-height:720px)]:min-h-[104px] flex-1 flex-col items-center rounded-[26px] border-4 p-2 pt-10 [@media(max-height:560px)]:min-h-[92px] [@media(max-height:560px)]:pt-7"
              style={{ borderColor: b.color, background: `linear-gradient(180deg, color-mix(in oklab, ${b.color} 8%, white), color-mix(in oklab, ${b.color} 30%, white))`, boxShadow: `inset 0 6px 12px color-mix(in oklab, ${b.color} 22%, transparent), 0 6px 0 color-mix(in oklab, ${b.color} 72%, black), 0 16px 24px rgba(50,30,110,0.22)${selected !== null ? `, 0 0 0 6px ${b.color}66` : ''}`, cursor: selected !== null ? 'pointer' : 'default' }}
            >
              <div className="absolute -top-5 flex items-center gap-1.5 rounded-full px-4 py-1.5 text-white [@media(max-height:560px)]:-top-3 [@media(max-height:560px)]:px-2 [@media(max-height:560px)]:py-0.5 shadow-[0_6px_16px_rgba(90,80,120,0.12)]" style={{ background: b.color }}>
                {b.img && <Obj name={b.img} size={innerHeight <= 560 ? 18 : 30} shadow={false} />}
                <span className="mk-display text-[clamp(18px,2vw,24px)] [@media(max-height:560px)]:text-[13px] [@media(max-height:560px)]:leading-tight [text-shadow:0_2px_0_rgba(0,0,0,0.25)]">{b.label}</span>
              </div>
              <div className="flex flex-wrap justify-center gap-1.5">
                {inBin.map(({ it, i }) => (
                  <motion.span key={i} initial={{ scale: 0, y: -40 }} animate={{ scale: 1, y: 0 }} className="flex items-center gap-1 rounded-xl bg-white/90 px-2 py-1 text-[14px] font-extrabold shadow">
                    {it.img && <Obj name={it.img} size={26} shadow={false} />}
                    {it.label}
                  </motion.span>
                ))}
              </div>
              {allPlaced && feedback === 'correct' && <StarBurst x="50%" y="30%" count={8} />}
            </motion.div>
          )
        })}
      </div>
      </div>
    </div>
  )
}
