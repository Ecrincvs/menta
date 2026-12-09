/**
 * KANAT ÇIRP — ada sonu oyunları için uçuş oyunu (özgün; "aralardan geçen kuş" türünde).
 * Kuş sürekli ilerler ve yer çekimiyle alçalır; her dokunuş/boşluk tuşu bir kanat çırpışıdır (yükselir).
 * Karşıdan, her aralığında bir cevap yazan bir duvar gelir: çocuk kuşu DOĞRU cevabın aralığından geçirmelidir.
 * Yanlış aralıktan geçerse can gider (ceza), o aralık kapanır ve duvar yeniden gelir.
 *
 * Kontroller: ekrana dokunma / tıklama · Boşluk ya da ↑ tuşu (kanat çırp) · bir aralığa dokunma (kuş oraya süzülür).
 * Çatı sözleşmesi ChoiceView ile aynıdır: `pick(i)` doğru/yanlışı oyun motoruna bildirir.
 */
import { motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SpeechBubble } from '../../components/ui/SpeechBubble'
import { Obj } from '../../components/ui/Obj'
import { StarBurst } from '../../components/fx/Confetti'
import { makeRng, shuffle } from '../../learning/rng'
import { useGame } from '../../state/store'
import { sfx } from '../../audio/sfx'
import type { ChoiceQ } from './types'
import { VisualView } from './Visuals'

type Durum = 'idle' | 'wrong' | 'win' | 'glow'
const RENK = ['#ffd9e0', '#cfe6ff', '#dcf5c6']
const KENAR = ['#f08aa0', '#6aa8ee', '#7cc24f']
const KUS_X = 0.2 // kuşun yatay konumu (alanın oranı)

export function KanatView({ q, state, pick, feedback }: { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }) {
  const calm = useGame((s) => s.settings.calm)
  const cozuldu = feedback === 'correct' || feedback === 'reveal'

  // aralıklar (yukarıdan aşağı): doğru + en çok 2 yanlış, her seferinde rastgele sırada
  const aralik = useMemo(() => {
    const r = makeRng()
    const yanlis = shuffle(r, q.options.map((_, i) => i).filter((i) => i !== q.answer)).slice(0, 2)
    return shuffle(r, [q.answer, ...yanlis])
  }, [q])
  const n = aralik.length

  const [dalga, setDalga] = useState(0)
  const [carpti, setCarpti] = useState(false)
  const kus = useRef<HTMLDivElement>(null)
  const duvar = useRef<HTMLDivElement>(null)
  // fizik durumu (kare kare güncellenir; yeniden çizim tetiklemesin diye ref)
  const f = useRef({ y: 0.5, v: 0, basladi: false, hedef: null as number | null, x: 1.15, bitti: false })
  const durumRef = useRef(state)
  durumRef.current = state
  const cozulduRef = useRef(cozuldu)
  cozulduRef.current = cozuldu

  const cirp = useCallback(() => {
    if (cozulduRef.current) return
    const s = f.current
    s.basladi = true
    s.hedef = null
    s.v = calm ? -0.42 : -0.5
    sfx('tap')
  }, [calm])
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault()
        cirp()
      }
    }
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [cirp])

  // duvar kuşa vardığında: kuşun bulunduğu aralık "geçilir"
  const varis = useCallback(() => {
    const s = f.current
    const k = Math.max(0, Math.min(n - 1, Math.floor(s.y * n)))
    const i = aralik[k]
    if (durumRef.current(i) === 'wrong') {
      // kapalı aralığa çarptı: can gitmez, duvar yeniden gelir
      setCarpti(true)
      setTimeout(() => setCarpti(false), 500)
      return void setTimeout(() => setDalga((d) => d + 1), 500)
    }
    if (i === q.answer) {
      sfx('pop')
      pick(i)
    } else {
      setCarpti(true)
      setTimeout(() => setCarpti(false), 500)
      pick(i)
      setTimeout(() => setDalga((d) => d + 1), 900) // ceza: can gider, duvar yeniden gelir
    }
  }, [aralik, n, pick, q.answer])

  // oyun döngüsü
  useEffect(() => {
    const s = f.current
    s.x = 1.15
    s.bitti = false
    const sure = (dalga === 0 ? 8 : 5.5) * (calm ? 1.3 : 1) * 1000 // duvarın kuşa varma süresi
    const g = calm ? 0.95 : 1.25 // yer çekimi (alan yüksekliği / sn²)
    let onceki = performance.now()
    const bas = onceki
    let id = 0
    const adim = (simdi: number) => {
      const dt = Math.min(0.05, (simdi - onceki) / 1000)
      onceki = simdi
      if (!cozulduRef.current) {
        // başlamadan önce kuş yerinde süzülür (çocuk soruyu okusun); ilk çırpışta ya da 2,5 sn sonra yer çekimi başlar
        if (!s.basladi && simdi - bas > 2500 && dalga === 0) s.basladi = true
        if (s.hedef !== null) {
          s.v = (s.hedef - s.y) * 4
          s.y += s.v * dt
        } else if (s.basladi || dalga > 0) {
          s.v = Math.min(0.75, s.v + g * dt)
          s.y += s.v * dt
        }
        if (s.y < 0.06) { s.y = 0.06; s.v = 0 }
        if (s.y > 0.94) { s.y = 0.94; s.v = 0 }
        s.x = 1.15 - ((simdi - bas) / sure) * (1.15 - KUS_X)
        if (s.x <= KUS_X && !s.bitti) {
          s.bitti = true
          varis()
        }
      }
      if (kus.current) kus.current.style.transform = `translate(-50%, -50%) rotate(${Math.max(-22, Math.min(40, s.v * 70))}deg)`
      if (kus.current) kus.current.style.top = `${s.y * 100}%`
      if (duvar.current) duvar.current.style.left = `${Math.max(KUS_X, s.x) * 100}%`
      id = requestAnimationFrame(adim)
    }
    id = requestAnimationFrame(adim)
    return () => cancelAnimationFrame(id)
  }, [dalga, calm, varis])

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
        role="application"
        aria-label="Kanat çırp oyunu: dokun ya da boşluk tuşuna bas"
        className="relative min-h-[260px] w-[min(820px,96vw)] flex-1 cursor-pointer touch-none select-none overflow-hidden rounded-[30px] border-2 border-white shadow-[0_12px_30px_rgba(70,50,140,0.16)]"
        style={{ background: 'linear-gradient(180deg, #bfe3ff 0%, #dff1ff 62%, #f4fbff 100%)' }}
        onPointerDown={cirp}
      >
        {/* bulutlar ve uzak tepeler */}
        <div className={`pointer-events-none absolute top-[8%] h-[10%] w-[20%] rounded-full bg-white/85 blur-[2px] ${calm ? 'left-[12%]' : 'mk-bulut-akis'}`} />
        <div className={`pointer-events-none absolute top-[30%] h-[8%] w-[16%] rounded-full bg-white/75 blur-[2px] ${calm ? 'left-[60%]' : 'mk-bulut-akis'}`} style={{ animationDelay: '-9s' }} />
        <div className="pointer-events-none absolute -bottom-[8%] -left-[6%] h-[22%] w-[52%] rounded-[50%] bg-[#c9ecae]" />
        <div className="pointer-events-none absolute -bottom-[10%] right-[-8%] h-[24%] w-[60%] rounded-[50%] bg-[#b9e49a]" />

        {/* cevap duvarı: her aralık bir cevap */}
        {!cozuldu && (
          <div ref={duvar} key={dalga} className="absolute inset-y-0 flex w-[clamp(150px,34%,260px)] flex-col" style={{ left: '115%' }} role="group" aria-label="Cevaplar">
            {aralik.map((i, k) => {
              const o = q.options[i]
              const kapali = state(i) === 'wrong'
              return (
                <button
                  key={i}
                  disabled={kapali}
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    if (kapali) return
                    f.current.basladi = true
                    f.current.hedef = (k + 0.5) / n // kuş bu aralığa süzülür
                    sfx('tap')
                  }}
                  aria-label={o.label ?? 'seçenek'}
                  className="relative m-[3px] flex flex-1 flex-col items-center justify-center gap-0.5 rounded-[18px] border-[3px] px-2 text-center"
                  style={kapali ? { background: 'repeating-linear-gradient(45deg,#cfc6dd 0 12px,#bdb2cf 12px 24px)', borderColor: '#9c8fb5' } : { background: RENK[k % 3], borderColor: KENAR[k % 3] }}
                >
                  {kapali ? (
                    <span className="mk-display text-[26px] text-white">✕</span>
                  ) : (
                    <>
                      {o.img && <Obj name={o.img} size={'clamp(30px, 6vh, 50px)'} shadow={false} />}
                      {o.label && <span className="mk-display text-[clamp(15px,2vw,22px)] leading-tight text-[#1b2559]">{o.label}</span>}
                    </>
                  )}
                </button>
              )
            })}
          </div>
        )}

        {/* çözüldü: doğru cevap ortada */}
        {cozuldu && (
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-[22px] border-[3px] border-[#3fb24a] bg-[#e3f5d6] px-5 py-2 shadow-[0_10px_22px_rgba(63,178,74,0.30)]">
            {q.options[q.answer].img && <Obj name={q.options[q.answer].img!} size={46} shadow={false} />}
            <span className="mk-display text-[clamp(18px,2.4vw,26px)] text-[#1b2559]">{q.options[q.answer].label}</span>
          </motion.div>
        )}
        {feedback === 'correct' && <StarBurst x="50%" y="50%" count={16} />}

        {/* kuş */}
        <div ref={kus} className="pointer-events-none absolute z-10" style={{ left: `${KUS_X * 100}%`, top: '50%', transform: 'translate(-50%, -50%)' }}>
          <motion.div animate={carpti ? { x: [0, -18, 6, 0], scale: [1, 0.9, 1] } : { x: 0, scale: 1 }} transition={{ duration: 0.45 }}>
            <Obj name="bird" size={'clamp(46px, 8.5vh, 70px)'} shadow={false} style={{ transform: 'scaleX(-1)' }} />
          </motion.div>
        </div>
      </div>
      <p className="pb-1 text-center text-[13px] font-bold text-[var(--mk-ink-soft)]">Dokunarak kanat çırp, kuşu doğru cevabın aralığından geçir! Yanlış aralıktan geçersen can gider.</p>
    </div>
  )
}
