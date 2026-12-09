/**
 * KAŞİF KOŞUSU — ada sonu oyunları için koşu oyunu (özgün; uygulamanın kendi karakteri koşar).
 * Kaşif üç şeritli yolda koşar; karşıdan cevap kartları gelir. Çocuk şerit değiştirerek DOĞRU kartın içinden
 * geçmeli, yanlışlara çarpmamalıdır. Yanlış karta çarparsa can gider (ceza) ve kartlar yeniden gelir.
 *
 * Kontroller: ← → (ya da A / D) tuşları · ekrandaki ok düğmeleri · şeride/karta dokunma · sağa-sola kaydırma.
 * Çatı sözleşmesi ChoiceView ile aynıdır: `pick(i)` doğru/yanlışı oyun motoruna bildirir.
 */
import { motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Avatar } from '../../characters/Avatar'
import { SpeechBubble } from '../../components/ui/SpeechBubble'
import { Obj } from '../../components/ui/Obj'
import { StarBurst } from '../../components/fx/Confetti'
import { makeRng, shuffle } from '../../learning/rng'
import { useGame } from '../../state/store'
import { sfx } from '../../audio/sfx'
import type { ChoiceQ } from './types'
import { VisualView } from './Visuals'

type Durum = 'idle' | 'wrong' | 'win' | 'glow'
const KART_RENK = ['#ffd9e0', '#cfe6ff', '#dcf5c6', '#eadfff']
const KART_KENAR = ['#f08aa0', '#6aa8ee', '#7cc24f', '#9a7be6']

export function KosuView({ q, state, pick, feedback }: { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }) {
  const calm = useGame((s) => s.settings.calm)
  const avatar = useGame((s) => s.avatar)
  const cozuldu = feedback === 'correct' || feedback === 'reveal'

  // şeritler: en çok 3 seçenek (doğru + yanlışlar); 4 seçenekli soruda bir yanlış dışarıda kalır
  const serit = useMemo(() => {
    // tohumsuz (her seferinde rastgele): sabit tohumda doğru cevap hep aynı şeride düşüyordu
    const r = makeRng()
    const yanlis = shuffle(r, q.options.map((_, i) => i).filter((i) => i !== q.answer)).slice(0, 2)
    return shuffle(r, [q.answer, ...yanlis]) // şerit → seçenek indeksi
  }, [q])
  const n = serit.length
  const [konum, setKonum] = useState(() => Math.floor(n / 2))
  const konumRef = useRef(konum)
  konumRef.current = konum
  const [dalga, setDalga] = useState(0)
  const [sendele, setSendele] = useState(false)

  const git = useCallback(
    (k: number) => {
      if (cozuldu) return
      const y = Math.max(0, Math.min(n - 1, k))
      if (y !== konumRef.current) sfx('tap')
      setKonum(y)
    },
    [cozuldu, n],
  )
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') git(konumRef.current - 1)
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') git(konumRef.current + 1)
    }
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [git])

  // kart sırası koşucuya vardığında: bulunduğu şeritteki kartı "yakalar"
  const varis = () => {
    if (cozuldu) return
    const i = serit[konumRef.current]
    if (i === undefined || state(i) === 'wrong') return void setDalga((d) => d + 1) // boş şerit: kartlar yeniden gelir
    if (i === q.answer) {
      sfx('pop')
      pick(i)
    } else {
      setSendele(true)
      setTimeout(() => setSendele(false), 600)
      pick(i)
      setTimeout(() => setDalga((d) => d + 1), 900) // ceza: can gider, kartlar baştan gelir
    }
  }

  // ilk geliş daha yavaş: çocuk soruyu ve tabelaları okuyacak zamanı bulsun
  const sure = (dalga === 0 ? 7 : 4.6) * (calm ? 1.35 : 1)
  const kaydir = useRef<number | null>(null)
  const seritX = (k: number) => `${((k + 0.5) / n) * 100}%`

  return (
    <div className="flex h-full flex-col items-center gap-2 px-3">
      <div className="z-20 flex w-[min(720px,94vw)] items-center gap-2">
        <div className="min-w-0 flex-1">
          <SpeechBubble soru text={q.prompt} spoken={q.spoken} tail="none" size={q.prompt.length > 60 ? 'sm' : 'md'} />
        </div>
        {q.visual && (
          <div className="grid max-h-[clamp(84px,17vh,150px)] shrink-0 place-items-center overflow-hidden rounded-[20px] border-2 border-white bg-white/90 p-1.5 shadow-[0_6px_16px_rgba(70,50,140,0.12)] [zoom:0.62]">
            <VisualView v={q.visual} size="sm" />
          </div>
        )}
      </div>

      <div
        className="relative min-h-[260px] w-[min(760px,96vw)] flex-1 touch-none select-none overflow-hidden rounded-[30px] border-2 border-white shadow-[0_12px_30px_rgba(70,50,140,0.16)]"
        style={{ background: 'linear-gradient(180deg, #cfe9ff 0%, #e8f5ff 30%, #dff3c9 31%, #c9ecae 100%)' }}
        onPointerDown={(e) => (kaydir.current = e.clientX)}
        onPointerUp={(e) => {
          const d = kaydir.current === null ? 0 : e.clientX - kaydir.current
          kaydir.current = null
          if (Math.abs(d) > 36) return git(konumRef.current + (d > 0 ? 1 : -1))
          const r = e.currentTarget.getBoundingClientRect() // dokunma: o şeride geç
          git(Math.floor(((e.clientX - r.left) / r.width) * n))
        }}
      >
        {/* uzak tepeler ve bulutlar */}
        <div className="pointer-events-none absolute left-[6%] top-[5%] h-[9%] w-[22%] rounded-full bg-white/80 blur-[2px]" />
        <div className="pointer-events-none absolute right-[10%] top-[10%] h-[7%] w-[18%] rounded-full bg-white/70 blur-[2px]" />
        <div className="pointer-events-none absolute -left-[8%] top-[17%] h-[30%] w-[44%] rounded-[50%] bg-[#bfe6a0]" />
        <div className="pointer-events-none absolute -right-[10%] top-[19%] h-[28%] w-[48%] rounded-[50%] bg-[#b5e094]" />

        {/* şerit tabelaları: her şeritte hangi cevabın geleceği baştan okunur (yaklaşan kartlarla aynı renk) */}
        <div className="pointer-events-none absolute inset-x-[2%] top-[3%] z-10 grid gap-[2%]" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
          {serit.map((i, k) => {
            const o = q.options[i]
            const elendi = state(i) === 'wrong'
            return (
              <div key={i} className={`flex min-h-[clamp(44px,8vh,64px)] items-center justify-center gap-1.5 rounded-[16px] border-[3px] px-2 py-1 text-center shadow-[0_6px_12px_rgba(70,50,140,0.14)] ${elendi ? 'opacity-35 grayscale' : ''}`} style={{ background: KART_RENK[k % 4], borderColor: KART_KENAR[k % 4] }}>
                {o.img && <Obj name={o.img} size={'clamp(26px, 4.6vh, 38px)'} shadow={false} />}
                {o.label && <span className={`mk-display text-[clamp(14px,1.9vw,20px)] leading-tight text-[#1b2559] ${elendi ? 'line-through' : ''}`}>{o.label}</span>}
              </div>
            )
          })}
        </div>

        {/* yol: perspektifli üç şerit, akan çizgiler */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <polygon points="35,30 65,30 100,100 0,100" fill="#f4e3c8" />
          <polygon points="35,30 65,30 100,100 0,100" fill="none" stroke="#e2c79c" strokeWidth="0.8" />
          {Array.from({ length: n - 1 }, (_, k) => {
            const u = (k + 1) / n
            return <line key={k} x1={35 + 30 * u} y1="30" x2={100 * u} y2="100" stroke="#ffffff" strokeWidth="0.9" strokeDasharray="5 5" className={calm || cozuldu ? '' : 'mk-yol-akis'} vectorEffect="non-scaling-stroke" />
          })}
        </svg>

        {/* karşıdan gelen cevap kartları (yaklaştıkça büyür) */}
        {!cozuldu && (
          <motion.div
            key={dalga}
            className="pointer-events-none absolute left-0 w-full origin-top"
            initial={{ top: '30%', scale: 0.3, opacity: 0.7 }}
            animate={{ top: '50%', scale: 1, opacity: 1 }}
            transition={{ duration: sure, ease: 'easeIn' }}
            onAnimationComplete={varis}
            role="group"
            aria-label="Cevaplar"
          >
            {serit.map((i, k) => {
              const o = q.options[i]
              if (state(i) === 'wrong') return null
              return (
                <button
                  key={i}
                  onPointerUp={(e) => e.stopPropagation()}
                  onClick={() => git(k)}
                  aria-label={o.label ?? 'seçenek'}
                  className="pointer-events-auto absolute top-0 flex -translate-x-1/2 flex-col items-center justify-center gap-0.5 rounded-[18px] border-[3px] px-2 py-1.5 text-center shadow-[0_8px_16px_rgba(70,50,140,0.20)]"
                  style={{ left: seritX(k), width: `${Math.min(30, 86 / n)}%`, minHeight: 'clamp(58px, 11vh, 92px)', background: KART_RENK[k % 4], borderColor: KART_KENAR[k % 4] }}
                >
                  {o.img && <Obj name={o.img} size={'clamp(30px, 5.5vh, 46px)'} shadow={false} />}
                  {o.label && <span className="mk-display text-[clamp(15px,2.1vw,22px)] leading-tight text-[#1b2559]">{o.label}</span>}
                </button>
              )
            })}
          </motion.div>
        )}

        {/* çözüldü: doğru kart ortada parlar */}
        {cozuldu && (
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute left-1/2 top-[34%] flex -translate-x-1/2 flex-col items-center gap-1 rounded-[22px] border-[3px] border-[#3fb24a] bg-[#e3f5d6] px-5 py-2 shadow-[0_10px_22px_rgba(63,178,74,0.30)]">
            {q.options[q.answer].img && <Obj name={q.options[q.answer].img!} size={46} shadow={false} />}
            <span className="mk-display text-[clamp(18px,2.4vw,26px)] text-[#1b2559]">{q.options[q.answer].label}</span>
          </motion.div>
        )}
        {feedback === 'correct' && <StarBurst x="50%" y="45%" count={16} />}

        {/* koşan kaşif */}
        <motion.div
          className="pointer-events-none absolute bottom-[2%] -translate-x-1/2"
          animate={{ left: seritX(konum), rotate: sendele ? [0, -14, 12, -8, 0] : 0 }}
          transition={{ left: { type: 'spring', stiffness: 420, damping: 30 }, rotate: { duration: 0.5 } }}
        >
          <motion.div animate={feedback === 'correct' ? { y: [0, -34, 0] } : calm || cozuldu ? { y: 0 } : { y: [0, -7, 0] }} transition={feedback === 'correct' ? { duration: 0.6 } : { duration: 0.34, repeat: Infinity, ease: 'easeInOut' }}>
            <Avatar config={avatar} still size={Math.max(64, Math.min(104, window.innerHeight * 0.13))} />
          </motion.div>
          <span className="absolute -bottom-1 left-1/2 h-2.5 w-[70%] -translate-x-1/2 rounded-[50%] bg-black/15" />
        </motion.div>

        {/* şerit düğmeleri */}
        {!cozuldu && (
          <>
            <button onPointerUp={(e) => e.stopPropagation()} onClick={() => git(konum - 1)} disabled={konum === 0} aria-label="Sola geç" className="absolute bottom-3 left-3 grid h-14 w-14 place-items-center rounded-full border-2 border-white bg-white/90 text-[26px] font-black text-[#5b3fd6] shadow-[0_6px_14px_rgba(70,50,140,0.20)] disabled:opacity-35">
              ←
            </button>
            <button onPointerUp={(e) => e.stopPropagation()} onClick={() => git(konum + 1)} disabled={konum === n - 1} aria-label="Sağa geç" className="absolute bottom-3 right-3 grid h-14 w-14 place-items-center rounded-full border-2 border-white bg-white/90 text-[26px] font-black text-[#5b3fd6] shadow-[0_6px_14px_rgba(70,50,140,0.20)] disabled:opacity-35">
              →
            </button>
          </>
        )}
      </div>
      <p className="pb-1 text-center text-[13px] font-bold text-[var(--mk-ink-soft)]">Tabelaları oku, doğru cevabın şeridine geç ve kartın içinden koş! Yanlışa çarparsan can gider.</p>
    </div>
  )
}
