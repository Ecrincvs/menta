/**
 * ZIPLA GEÇ — ada sonu oyunları için zıplama oyunu (özgün; "engellerin üstünden atlayan koşucu" türünde).
 * Kaşif düz yolda koşar; karşıdan sırayla, üstünde birer cevap yazan kutular gelir.
 * Çocuk YANLIŞ cevabın kutusunun üstünden zıplamalı, DOĞRU cevabın kutusuna koşarak girmelidir.
 * Yanlış kutuya çarparsa can gider (ceza) ve o kutu oyundan çıkar; doğru kutunun üstünden zıplarsa kutular yeniden gelir.
 *
 * Kontroller: ekrana dokunma / tıklama · Boşluk ya da ↑ tuşu (zıpla).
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
const RENK = ['#ffd9e0', '#cfe6ff', '#dcf5c6']
const KENAR = ['#f08aa0', '#6aa8ee', '#7cc24f']
const KASIF_X = 0.17 // kaşifin yatay konumu (alan genişliğinin oranı)
const ZEMIN = 14 // zemin şeridinin yüksekliği (%)
const KUTU_Y = 0.17 // kutunun yüksekliği (alan yüksekliğinin oranı)
const YARI = 0.05 // çarpışma: yatayda bu kadar yakınsa (alan genişliğinin oranı)

export function ZiplaView({ q, state, pick, feedback }: { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }) {
  const calm = useGame((s) => s.settings.calm)
  const avatar = useGame((s) => s.avatar)
  const cozuldu = feedback === 'correct' || feedback === 'reveal'

  // kutuların geliş sırası: doğru + en çok 2 yanlış, rastgele; bitince baştan döner
  const dizi = useMemo(() => {
    const r = makeRng()
    const yanlis = shuffle(r, q.options.map((_, i) => i).filter((i) => i !== q.answer)).slice(0, 2)
    return shuffle(r, [q.answer, ...yanlis])
  }, [q])

  const [sira, setSira] = useState(0) // kaçıncı kutu geliyor
  const [carpti, setCarpti] = useState(false)
  const secenek = dizi[sira % dizi.length]
  const kasif = useRef<HTMLDivElement>(null)
  const kutu = useRef<HTMLDivElement>(null)
  const f = useRef({ h: 0, v: 0, x: 1.12, bitti: false })
  const durumRef = useRef(state)
  durumRef.current = state
  const cozulduRef = useRef(cozuldu)
  cozulduRef.current = cozuldu

  const zipla = useCallback(() => {
    if (cozulduRef.current) return
    const s = f.current
    if (s.h > 0.005) return // havadayken yeniden zıplanmaz
    s.v = calm ? 1.6 : 1.75 // uzun ve yüksek zıplama: kutunun üstünden rahat geçilir
    sfx('tap')
  }, [calm])
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault()
        zipla()
      }
    }
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [zipla])

  // elenmiş (yanlış bilinen) kutu sıradaysa atla
  useEffect(() => {
    if (!cozuldu && state(secenek) === 'wrong') setSira((n) => n + 1)
  }, [secenek, state, cozuldu])

  // oyun döngüsü: her kutu için baştan kurulur
  useEffect(() => {
    const s = f.current
    s.x = 1.12
    s.bitti = false
    const sure = (sira === 0 ? 5.2 : 3.6) * (calm ? 1.3 : 1) // kutunun kaşife varma süresi (sn)
    const hiz = (1.12 - KASIF_X) / sure
    // yer çekimi (alan yüksekliği / sn²): havada kalma ~1,1 sn; kutunun altından geçmesi ~0,4 sn sürer
    const g = calm ? 2.8 : 3.2
    let onceki = performance.now()
    let id = 0
    const adim = (simdi: number) => {
      const dt = Math.min(0.05, (simdi - onceki) / 1000)
      onceki = simdi
      if (!cozulduRef.current) {
        // zıplama
        if (s.v !== 0 || s.h > 0) {
          s.h += s.v * dt
          s.v -= g * dt
          if (s.h <= 0) { s.h = 0; s.v = 0 }
        }
        s.x -= hiz * dt
        if (!s.bitti && Math.abs(s.x - KASIF_X) < YARI && s.h < KUTU_Y * 0.6) {
          // kutuya girdi
          s.bitti = true
          if (durumRef.current(secenek) !== 'wrong') {
            if (secenek === q.answer) sfx('pop')
            else {
              setCarpti(true)
              setTimeout(() => setCarpti(false), 500)
            }
            pick(secenek)
            if (secenek !== q.answer) setTimeout(() => setSira((n) => n + 1), 700)
          }
        } else if (!s.bitti && s.x < KASIF_X - YARI - 0.06) {
          // üstünden atladı: sıradaki kutu
          s.bitti = true
          setSira((n) => n + 1)
        }
      }
      if (kasif.current) kasif.current.style.bottom = `${ZEMIN + s.h * (100 - ZEMIN)}%`
      if (kutu.current) kutu.current.style.left = `${s.x * 100}%`
      id = requestAnimationFrame(adim)
    }
    id = requestAnimationFrame(adim)
    return () => cancelAnimationFrame(id)
  }, [sira, calm, pick, q.answer, secenek])

  const o = q.options[secenek]
  const renk = sira % 3
  const kalan = dizi.filter((i) => state(i) !== 'wrong').length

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
        aria-label="Zıplama oyunu: dokun ya da boşluk tuşuna bas"
        className="relative min-h-[260px] w-[min(820px,96vw)] flex-1 cursor-pointer touch-none select-none overflow-hidden rounded-[30px] border-2 border-white shadow-[0_12px_30px_rgba(70,50,140,0.16)]"
        style={{ background: 'linear-gradient(180deg, #cfe9ff 0%, #eaf6ff 70%, #f6fbff 100%)' }}
        onPointerDown={zipla}
      >
        {/* bulutlar, tepeler */}
        <div className={`pointer-events-none absolute top-[9%] h-[10%] w-[20%] rounded-full bg-white/85 blur-[2px] ${calm ? 'left-[14%]' : 'mk-bulut-akis'}`} />
        <div className={`pointer-events-none absolute top-[26%] h-[8%] w-[15%] rounded-full bg-white/75 blur-[2px] ${calm ? 'left-[62%]' : 'mk-bulut-akis'}`} style={{ animationDelay: '-8s' }} />
        <div className="pointer-events-none absolute -left-[6%] h-[26%] w-[50%] rounded-[50%] bg-[#cdeeb2]" style={{ bottom: `${ZEMIN - 9}%` }} />
        <div className="pointer-events-none absolute right-[-8%] h-[30%] w-[58%] rounded-[50%] bg-[#bfe7a2]" style={{ bottom: `${ZEMIN - 11}%` }} />
        {/* zemin */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t-[3px] border-[#e2c79c] bg-[#f4e3c8]" style={{ height: `${ZEMIN}%` }}>
          <div className={`h-full w-[200%] ${calm || cozuldu ? '' : 'mk-zemin-akis'}`} style={{ background: 'repeating-linear-gradient(90deg, transparent 0 46px, rgba(170,130,80,0.22) 46px 60px)' }} />
        </div>

        {/* yaklaşan cevap kutusu: altta kutu (engel), üstünde cevabın yazdığı tabela */}
        {!cozuldu && (
          <div ref={kutu} key={sira} className="pointer-events-none absolute inset-y-0 -translate-x-1/2" style={{ left: '112%', width: 'clamp(120px, 24%, 200px)' }} role="group" aria-label="Cevaplar">
            <div className="absolute left-1/2 top-[8%] flex w-full -translate-x-1/2 flex-col items-center justify-center gap-0.5 rounded-[18px] border-[3px] px-2 py-1.5 text-center shadow-[0_8px_16px_rgba(70,50,140,0.18)]" style={{ background: RENK[renk], borderColor: KENAR[renk], minHeight: 'clamp(54px, 10vh, 84px)' }}>
              {o.img && <Obj name={o.img} size={'clamp(28px, 5vh, 44px)'} shadow={false} />}
              {o.label && <span className="mk-display text-[clamp(15px,2vw,22px)] leading-tight text-[#1b2559]">{o.label}</span>}
            </div>
            <div className="absolute left-1/2 w-0 -translate-x-1/2 border-l-[3px] border-dashed" style={{ borderColor: KENAR[renk], top: 'calc(8% + clamp(54px, 10vh, 84px))', bottom: `${ZEMIN + KUTU_Y * (100 - ZEMIN)}%` }} />
            <div className="absolute left-1/2 grid aspect-square -translate-x-1/2 place-items-center rounded-[14px] border-[3px] shadow-[0_6px_12px_rgba(70,50,140,0.18)]" style={{ bottom: `${ZEMIN}%`, height: `${KUTU_Y * (100 - ZEMIN)}%`, background: RENK[renk], borderColor: KENAR[renk] }}>
              <span className="mk-display text-[clamp(18px,3.4vh,30px)]" style={{ color: KENAR[renk] }}>?</span>
            </div>
          </div>
        )}

        {/* çözüldü: doğru cevap ortada */}
        {cozuldu && (
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute left-1/2 top-[38%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-[22px] border-[3px] border-[#3fb24a] bg-[#e3f5d6] px-5 py-2 shadow-[0_10px_22px_rgba(63,178,74,0.30)]">
            {q.options[q.answer].img && <Obj name={q.options[q.answer].img!} size={46} shadow={false} />}
            <span className="mk-display text-[clamp(18px,2.4vw,26px)] text-[#1b2559]">{q.options[q.answer].label}</span>
          </motion.div>
        )}
        {feedback === 'correct' && <StarBurst x="50%" y="45%" count={16} />}

        {/* koşan kaşif */}
        <div ref={kasif} className="pointer-events-none absolute z-10 -translate-x-1/2" style={{ left: `${KASIF_X * 100}%`, bottom: `${ZEMIN}%` }}>
          <motion.div animate={carpti ? { rotate: [0, -16, 12, -6, 0] } : calm || cozuldu ? { y: 0 } : { y: [0, -5, 0] }} transition={carpti ? { duration: 0.5 } : { duration: 0.32, repeat: Infinity, ease: 'easeInOut' }}>
            <Avatar config={avatar} still size={Math.max(60, Math.min(96, window.innerHeight * 0.12))} />
          </motion.div>
        </div>

        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[13px] font-extrabold text-[#5b6486]">Kalan kutu: {kalan}</span>
      </div>
      <p className="pb-1 text-center text-[13px] font-bold text-[var(--mk-ink-soft)]">Yanlış cevabın kutusunun üstünden zıpla, doğru cevabın kutusuna koşarak gir! Dokun ya da boşluk tuşuna bas.</p>
    </div>
  )
}
