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
const SANAT = '/assets/art/zipla'
/** kutu ve tabela renkleri (tasarım: docs/reference/zipla-referans.png) — ust: tabela, on/yan/tepe: kutunun yüzleri */
const RENK = [
  { cizgi: '#d9789f', koyu: '#b0406f', ust: 'linear-gradient(180deg,#fff0f6,#fbd0e0)', on: ['#fb9cc0', '#f2719f'], yan: ['#ea6f9c', '#cf4f82'], tepe: '#fdbfd6', isik: '#ffd3e6' },
  { cizgi: '#5b9be0', koyu: '#2f66ad', ust: 'linear-gradient(180deg,#eef7ff,#c4e0fd)', on: ['#8cc4fb', '#549ff0'], yan: ['#4f95e4', '#3474c6'], tepe: '#b9dcff', isik: '#cfe8ff' },
  { cizgi: '#74b84a', koyu: '#44802a', ust: 'linear-gradient(180deg,#f3fde9,#cdeeb0)', on: ['#a8de7c', '#74c147'], yan: ['#6cb641', '#4d962c'], tepe: '#caf0a9', isik: '#dff7c8' },
]
/** parlak, köşeleri yuvarlak soru kutusu */
function SoruKutusu({ r }: { r: (typeof RENK)[number] }) {
  const id = `zk${r.cizgi.slice(1)}`
  return (
    <svg viewBox="-3 -3 106 100" className="h-full w-auto overflow-visible" style={{ filter: `drop-shadow(0 0 7px ${r.isik}) drop-shadow(0 4px 3px rgba(90,50,20,0.28))` }} aria-hidden>
      <defs>
        <linearGradient id={`${id}o`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor={r.on[0]} /><stop offset="0.45" stopColor={r.on[1]} /><stop offset="1" stopColor={r.on[1]} /></linearGradient>
        <linearGradient id={`${id}y`} x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stopColor={r.yan[0]} /><stop offset="1" stopColor={r.yan[1]} /></linearGradient>
      </defs>
      <g strokeLinejoin="round">
        <path d="M4 12 30 1 Q32 0 35 0L94 3Q100 4 100 10L99 72Q99 76 95 79L76 91Q73 93 69 93L7 88Q1 87 1 81L0 19Q0 14 4 12Z" fill={r.koyu} stroke={r.koyu} strokeWidth="2.6" />
        <path d="M4 13 31 2 Q33 1 36 1L93 4Q97 5 94 7L76 17Q73 18 69 18L8 15Z" fill={r.tepe} />
        <path d="M74 20 95 7Q99 6 99 10L98 72Q98 75 95 77L77 89Q74 90 74 87Z" fill={`url(#${id}y)`} />
        <rect x="1" y="15" width="72" height="76" rx="9" fill={r.tepe} />
        <rect x="4.5" y="19" width="65" height="68" rx="8" fill={`url(#${id}o)`} />
        <path d="M9 30Q9 23 16 23H34" fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M26 45Q27 34 38 34Q50 35 49 46Q48 53 41 57Q38 59 38 64" stroke={r.koyu} strokeOpacity="0.55" strokeWidth="12" />
        <path d="M26 45Q27 34 38 34Q50 35 49 46Q48 53 41 57Q38 59 38 64" stroke="#fff6fa" strokeWidth="8.6" />
      </g>
      <circle cx="38" cy="76" r="5.4" fill="#fff6fa" stroke={r.koyu} strokeOpacity="0.55" strokeWidth="1.6" />
    </svg>
  )
}
const KASIF_X = 0.17 // kaşifin yatay konumu (alan genişliğinin oranı)
const ZEMIN = 12 // ayakların bastığı yer (alan yüksekliğinin %'si)
const KOPRU = 16.4 // köprü şeridinin yüksekliği (%)
const PARCA = 480 / 237 // köprü parçasının en/boy oranı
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
  const alan = useRef<HTMLDivElement>(null)
  const kopru = useRef<HTMLDivElement>(null)
  const yol = useRef(0) // köprünün kaydığı yol (alan genişliği cinsinden)
  const [boy, setBoy] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const e = alan.current
    if (!e) return
    const olc = () => setBoy({ w: e.clientWidth, h: e.clientHeight })
    olc()
    const g = new ResizeObserver(olc)
    g.observe(e)
    return () => g.disconnect()
  }, [])
  const boyRef = useRef(boy)
  boyRef.current = boy
  const parcaW = Math.max(1, Math.round((boy.h * KOPRU * PARCA) / 100)) // tam piksel: ek yerinde çizgi görünmesin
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
        yol.current += hiz * dt // köprü kutuyla aynı hızda akar: kutu köprünün üstünde durur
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
      if (kopru.current && !calm) {
        const { w, h } = boyRef.current
        const p = Math.max(1, Math.round((h * KOPRU * PARCA) / 100))
        kopru.current.style.transform = `translateX(${-((yol.current * w) % p)}px)`
      }
      id = requestAnimationFrame(adim)
    }
    id = requestAnimationFrame(adim)
    return () => cancelAnimationFrame(id)
  }, [sira, calm, pick, q.answer, secenek])

  const o = q.options[secenek]
  const renk = RENK[dizi.indexOf(secenek) % 3]
  const kalan = dizi.filter((i) => state(i) !== 'wrong').length

  return (
    <div className="flex h-full flex-col items-center gap-2 px-3">
      <div className="mk-oyun-soru z-20 flex w-[min(720px,94vw)] items-center gap-2">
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
        className="relative min-h-[min(260px,50vh)] w-[min(1040px,96vw)] flex-1 cursor-pointer touch-none select-none overflow-hidden rounded-[26px] border-[3px] border-[#f3d9b0] bg-[#a5dbfa] shadow-[0_0_0_2px_#c99a5e,0_12px_30px_rgba(70,50,140,0.18)]"
        ref={alan}
        onPointerDown={zipla}
      >
        {/* manzara ve akan ahşap köprü */}
        <img src={`${SANAT}/manzara.webp`} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom" />
        <div ref={kopru} className="pointer-events-none absolute bottom-0 left-0" style={{ height: `${KOPRU}%`, width: boy.w + parcaW * 2, backgroundImage: `url(${SANAT}/kopru.webp)`, backgroundSize: `${parcaW}px 100%`, backgroundRepeat: 'repeat-x' }} />

        {/* yaklaşan cevap kutusu: altta kutu (engel), üstünde cevabın yazdığı tabela */}
        {!cozuldu && (
          <div ref={kutu} key={sira} className="pointer-events-none absolute inset-y-0 -translate-x-1/2" style={{ left: '112%', width: 'clamp(132px, 27%, 272px)' }} role="group" aria-label="Cevaplar">
            <div className="absolute left-1/2 w-0 -translate-x-1/2" style={{ top: 60, bottom: `calc(${ZEMIN - 1}% + min(${KUTU_Y * (100 - ZEMIN)}%, ${Math.round(boy.w * 0.19) || 60}px))` }}>
              <span className="absolute inset-y-0 left-0 w-[5px] -translate-x-1/2 rounded-full" style={{ background: `repeating-linear-gradient(180deg, ${renk.cizgi} 0 13px, transparent 13px 20px)`, filter: `drop-shadow(0 0 4px #fff) drop-shadow(0 0 5px ${renk.isik})` }} />
            </div>
            <div
              className="absolute left-1/2 top-[46px] flex w-full -translate-x-1/2 flex-col items-center justify-center gap-0.5 rounded-[20px] border-[3px] px-2.5 py-2 text-center"
              style={{ background: renk.ust, borderColor: renk.cizgi, minHeight: 'clamp(44px, 10vh, 92px)', boxShadow: `inset 0 0 0 2.5px rgba(255,255,255,0.9), 0 5px 0 ${renk.cizgi}, 0 12px 18px rgba(50,70,120,0.22)` }}
            >
              <span className="absolute left-[9px] top-[8px] h-[5px] w-[22px] -rotate-[14deg] rounded-full bg-white/90" />
              {o.img && <Obj name={o.img} size={'clamp(28px, 5vh, 46px)'} shadow={false} />}
              {o.label && <span lang="tr" className="mk-display w-full hyphens-auto text-[clamp(15px,2.1vw,25px)] leading-tight text-[#1b2559] [overflow-wrap:anywhere]">{o.label}</span>}
            </div>
            <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: `${ZEMIN - 1.4}%`, height: `min(${KUTU_Y * (100 - ZEMIN) + 1.4}%, ${Math.round(boy.w * 0.19) || 60}px)` }}>
              <SoruKutusu r={renk} />
            </div>
          </div>
        )}

        {/* çözüldü: doğru cevap ortada */}
        {cozuldu && (
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute left-1/2 top-[38%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 w-max max-w-[80%] rounded-[22px] border-[3px] border-[#3fb24a] bg-[linear-gradient(180deg,#f3fde9,#cdeeb0)] px-6 py-3 text-center shadow-[inset_0_0_0_2.5px_rgba(255,255,255,0.9),0_5px_0_#3fb24a,0_12px_20px_rgba(63,178,74,0.30)]">
            {q.options[q.answer].img && <Obj name={q.options[q.answer].img!} size={46} shadow={false} />}
            <span className="mk-display text-[clamp(18px,2.4vw,26px)] text-[#1b2559]">{q.options[q.answer].label}</span>
          </motion.div>
        )}
        {feedback === 'correct' && <StarBurst x="50%" y="45%" count={16} />}

        {/* koşan kaşif */}
        <div ref={kasif} className="pointer-events-none absolute z-10 -translate-x-1/2" style={{ left: `${KASIF_X * 100}%`, bottom: `${ZEMIN}%` }}>
          <motion.div animate={carpti ? { rotate: [0, -16, 12, -6, 0] } : calm || cozuldu ? { y: 0 } : { y: [0, -5, 0] }} transition={carpti ? { duration: 0.5 } : { duration: 0.32, repeat: Infinity, ease: 'easeInOut' }}>
            <Avatar config={avatar} still size={Math.round(Math.max(56, Math.min(150, boy.h * 0.27, boy.w * 0.24)))} />
          </motion.div>
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full border-2 border-white/80 bg-[#d9f0ff]/90 px-3.5 py-1 text-[clamp(13px,1.5vw,17px)] font-extrabold text-[#33506f] shadow-[0_3px_8px_rgba(50,90,140,0.18)]">Kalan kutu: {kalan}</span>
      </div>
      <p className="mk-oyun-yonerge pb-1 text-center text-[13px] font-bold text-[var(--mk-ink-soft)]">Yanlış cevabın kutusunun üstünden zıpla, doğru cevabın kutusuna koşarak gir! Dokun ya da boşluk tuşuna bas.</p>
    </div>
  )
}
