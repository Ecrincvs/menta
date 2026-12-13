/**
 * FIRLAT — ada sonu oyunları için sapanla fırlatma oyunu (özgün; "nişan al, gerip bırak" türünde).
 * Kaşif sapana gerilir: çocuk geriye doğru çekip açıyı ve gücü ayarlar, bırakınca kaşif havada bir yay çizer.
 * Sağda üst üste cevap hedefleri durur; kaşif DOĞRU cevabın hedefine isabet etmelidir.
 * Yanlış hedefe çarparsa can gider (ceza) ve o hedef kapanır; yere düşerse ya da ıskalarsa ceza yoktur, yeniden dener.
 *
 * Kontroller: sürükleyip bırakma (fare/dokunma) · klavye: ↑ ↓ açı, ← → güç, Boşluk/Enter fırlat.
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
// alan oranları (x: soldan, y: alttan)
const AX = 0.15, AY = 0.36 // sapanın çatalı
const HEDEF_X = 0.7 // hedef duvarının sol kenarı
const ZEMIN = 0.12
const TAVAN = 0.98

export function FirlatView({ q, state, pick, feedback }: { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }) {
  const calm = useGame((s) => s.settings.calm)
  const avatar = useGame((s) => s.avatar)
  const cozuldu = feedback === 'correct' || feedback === 'reveal'

  // hedefler (yukarıdan aşağı): doğru + en çok 2 yanlış, rastgele sırada
  const hedefler = useMemo(() => {
    const r = makeRng()
    const yanlis = shuffle(r, q.options.map((_, i) => i).filter((i) => i !== q.answer)).slice(0, 2)
    return shuffle(r, [q.answer, ...yanlis])
  }, [q])
  const n = hedefler.length

  const alan = useRef<HTMLDivElement>(null)
  const mermi = useRef<HTMLDivElement>(null)
  const [boyut, setBoyut] = useState({ w: 780, h: 420 })
  useEffect(() => {
    const olc = () => alan.current && setBoyut({ w: alan.current.clientWidth, h: alan.current.clientHeight })
    olc()
    window.addEventListener('resize', olc)
    return () => window.removeEventListener('resize', olc)
  }, [])

  const [aci, setAci] = useState(42) // derece (yataydan yukarı)
  const [guc, setGuc] = useState(0.7) // 0–1
  const [cekiyor, setCekiyor] = useState(false)
  const [ucuyor, setUcuyor] = useState(false)
  const [iska, setIska] = useState<string | null>(null)
  const durumRef = useRef(state)
  durumRef.current = state

  // fizik sabitleri (piksel): tam güçte 45°'de hedef duvarını rahat aşar.
  // Dik telefonda alan enine göre yüksektir: hız yalnızca ene bağlı olursa kaşif üst hedefe çıkamaz.
  // Bu yüzden tam güç, en üst hedefin ortasına (duvarda) rahatça yetecek kadar da olmalıdır:
  // d uzaklığında H yüksekliğine çıkabilmek için v²/g ≥ H + √(H² + d²).
  const g = boyut.h * 2.0
  const d = (HEDEF_X - AX) * boyut.w
  const H = (TAVAN - AY) * boyut.h
  const vmax = Math.sqrt(g * Math.max(d * 2.1, (H + Math.hypot(H, d)) * 1.12))
  const hiz = useCallback((a: number, p: number) => ({ vx: Math.cos((a * Math.PI) / 180) * vmax * p, vy: Math.sin((a * Math.PI) / 180) * vmax * p }), [vmax])

  const firlat = useCallback(() => {
    if (cozuldu || ucuyor) return
    setIska(null)
    setUcuyor(true)
    sfx('whoosh')
    const { vx, vy } = hiz(aci, guc)
    const x0 = AX * boyut.w, y0 = AY * boyut.h
    const bas = performance.now()
    const yavas = calm ? 0.8 : 1
    let id = 0
    const bitir = (mesaj: string | null, secenek?: number) => {
      cancelAnimationFrame(id)
      setTimeout(
        () => {
          setUcuyor(false)
          if (mesaj) setIska(mesaj)
        },
        secenek === undefined ? 250 : 500,
      )
      if (secenek !== undefined) {
        if (secenek === q.answer) sfx('pop')
        pick(secenek)
      } else sfx('wrong')
    }
    const adim = (simdi: number) => {
      const t = ((simdi - bas) / 1000) * yavas
      const x = x0 + vx * t
      const y = y0 + vy * t - (g * t * t) / 2
      if (mermi.current) {
        mermi.current.style.left = `${x}px`
        mermi.current.style.bottom = `${y}px`
        mermi.current.style.transform = `translate(-50%, 50%) rotate(${t * 320}deg)`
      }
      if (y <= ZEMIN * boyut.h) return bitir('Yere düştü! Biraz daha güçlü ya da daha yukarı dene.')
      if (x >= HEDEF_X * boyut.w) {
        const oran = (y / boyut.h - ZEMIN) / (TAVAN - ZEMIN) // 0: zemin, 1: tavan
        if (oran >= 1) return bitir('Çok yükseğe gitti! Açıyı biraz düşür.')
        const k = Math.max(0, Math.min(n - 1, n - 1 - Math.floor(oran * n))) // yukarıdan aşağı sıra
        const i = hedefler[k]
        if (durumRef.current(i) === 'wrong') return bitir('O hedef kapalı. Başka bir hedefe nişan al!')
        return bitir(null, i)
      }
      id = requestAnimationFrame(adim)
    }
    id = requestAnimationFrame(adim)
  }, [aci, boyut.h, boyut.w, calm, cozuldu, g, guc, hedefler, hiz, n, pick, q.answer, ucuyor])

  // klavye
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if (cozuldu || ucuyor) return
      if (e.key === 'ArrowUp') setAci((a) => Math.min(80, a + 3))
      else if (e.key === 'ArrowDown') setAci((a) => Math.max(5, a - 3))
      else if (e.key === 'ArrowRight') setGuc((p) => Math.min(1, p + 0.04))
      else if (e.key === 'ArrowLeft') setGuc((p) => Math.max(0.25, p - 0.04))
      else if (e.key === ' ' || e.key === 'Enter') firlat()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [cozuldu, firlat, ucuyor])

  // sürükleme: parmağın bastığı yerden geriye çek → ters yöne fırlar.
  // Çekme, basılan noktaya göre ölçülür: sapan ekranın sol kenarına yakın olduğundan telefonda
  // çataldan geriye tam güç için yer kalmıyordu (parmak ekranın dışına çıkıyordu).
  const basla = useRef<{ x: number; y: number } | null>(null)
  const nisan = (e: React.PointerEvent) => {
    const r = alan.current!.getBoundingClientRect()
    const b = basla.current
    if (!b) return
    const dx = b.x - e.clientX // geri çekme vektörü (sağa/yukarı fırlatma yönü)
    const dy = e.clientY - b.y
    const uz = Math.hypot(dx, dy)
    if (uz < 8) return
    setAci(Math.max(5, Math.min(80, (Math.atan2(dy, dx) * 180) / Math.PI)))
    setGuc(Math.max(0.25, Math.min(1, uz / Math.max(70, Math.min(r.width * 0.2, r.height * 0.22, 150)))))
  }

  // nişan çizgisi: uçuş yolunun ilk bölümü
  const { vx, vy } = hiz(aci, guc)
  const noktalar = Array.from({ length: 9 }, (_, k) => {
    const t = 0.07 + k * 0.075
    return { x: AX * boyut.w + vx * t, y: AY * boyut.h + vy * t - (g * t * t) / 2 }
  }).filter((p) => p.y > ZEMIN * boyut.h && p.x < HEDEF_X * boyut.w)
  // gerilmiş kaşifin konumu (çataldan geriye)
  const cekX = AX * boyut.w - Math.cos((aci * Math.PI) / 180) * guc * boyut.w * 0.1
  const cekY = AY * boyut.h - Math.sin((aci * Math.PI) / 180) * guc * boyut.w * 0.1
  const kasifBoy = Math.max(46, Math.min(70, boyut.h * 0.15))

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
        ref={alan}
        role="application"
        aria-label="Fırlatma oyunu: geriye çekip bırak; klavyede oklarla nişan al, boşlukla fırlat"
        className="relative min-h-[260px] w-[min(820px,96vw)] flex-1 cursor-grab touch-none select-none overflow-hidden rounded-[30px] border-2 border-white shadow-[0_12px_30px_rgba(70,50,140,0.16)] active:cursor-grabbing"
        style={{ background: 'linear-gradient(180deg, #cfe9ff 0%, #eaf6ff 72%, #f6fbff 100%)' }}
        onPointerDown={(e) => {
          if (cozuldu || ucuyor) return
          e.currentTarget.setPointerCapture(e.pointerId)
          basla.current = { x: e.clientX, y: e.clientY }
          setCekiyor(true)
        }}
        onPointerMove={(e) => cekiyor && nisan(e)}
        onPointerUp={() => {
          if (!cekiyor) return
          setCekiyor(false)
          basla.current = null
          firlat()
        }}
        onPointerCancel={() => {
          setCekiyor(false)
          basla.current = null
        }}
      >
        {/* bulutlar, tepeler, zemin */}
        <div className="pointer-events-none absolute left-[20%] top-[8%] h-[10%] w-[20%] rounded-full bg-white/85 blur-[2px]" />
        <div className="pointer-events-none absolute left-[44%] top-[24%] h-[8%] w-[15%] rounded-full bg-white/75 blur-[2px]" />
        <div className="pointer-events-none absolute -left-[6%] h-[26%] w-[50%] rounded-[50%] bg-[#cdeeb2]" style={{ bottom: `${ZEMIN * 100 - 9}%` }} />
        <div className="pointer-events-none absolute left-[36%] h-[22%] w-[46%] rounded-[50%] bg-[#bfe7a2]" style={{ bottom: `${ZEMIN * 100 - 8}%` }} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t-[3px] border-[#a8d98a] bg-[#c9ecae]" style={{ height: `${ZEMIN * 100}%` }} />

        {/* cevap hedefleri: sağda üst üste */}
        <div className="absolute flex flex-col" style={{ left: `${HEDEF_X * 100}%`, right: '1%', top: `${(1 - TAVAN) * 100}%`, bottom: `${ZEMIN * 100}%` }} role="group" aria-label="Cevaplar">
          {hedefler.map((i, k) => {
            const o = q.options[i]
            const kapali = state(i) === 'wrong'
            const dogruGoster = cozuldu && i === q.answer
            return (
              <div
                key={i}
                aria-label={o.label ?? 'seçenek'}
                className="relative m-[3px] flex flex-1 flex-col items-center justify-center gap-0.5 rounded-[18px] border-[3px] px-2 text-center"
                style={kapali ? { background: 'repeating-linear-gradient(45deg,#cfc6dd 0 12px,#bdb2cf 12px 24px)', borderColor: '#9c8fb5' } : dogruGoster ? { background: '#e3f5d6', borderColor: '#3fb24a', boxShadow: '0 0 0 4px rgba(63,178,74,0.25)' } : { background: RENK[k % 3], borderColor: KENAR[k % 3] }}
              >
                {kapali ? (
                  <span className="mk-display text-[26px] text-white">✕</span>
                ) : (
                  <>
                    {o.img && <Obj name={o.img} size={'clamp(28px, 5.5vh, 46px)'} shadow={false} />}
                    {o.label && <span className="mk-display text-[clamp(14px,1.9vw,21px)] leading-tight text-[#1b2559]">{o.label}</span>}
                  </>
                )}
              </div>
            )
          })}
        </div>
        {feedback === 'correct' && <StarBurst x="84%" y="45%" count={16} />}

        {/* sapan ve nişan */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          {/* gövde */}
          <line x1={AX * boyut.w} y1={boyut.h * (1 - ZEMIN)} x2={AX * boyut.w} y2={boyut.h * (1 - AY) + 22} stroke="#a9713c" strokeWidth="9" strokeLinecap="round" />
          <line x1={AX * boyut.w} y1={boyut.h * (1 - AY) + 22} x2={AX * boyut.w - 16} y2={boyut.h * (1 - AY) - 8} stroke="#a9713c" strokeWidth="8" strokeLinecap="round" />
          <line x1={AX * boyut.w} y1={boyut.h * (1 - AY) + 22} x2={AX * boyut.w + 16} y2={boyut.h * (1 - AY) - 8} stroke="#a9713c" strokeWidth="8" strokeLinecap="round" />
          {!ucuyor && !cozuldu && (
            <>
              {/* lastik */}
              <line x1={AX * boyut.w - 16} y1={boyut.h * (1 - AY) - 8} x2={cekX} y2={boyut.h - cekY} stroke="#6b4a2a" strokeWidth="4" strokeLinecap="round" />
              <line x1={AX * boyut.w + 16} y1={boyut.h * (1 - AY) - 8} x2={cekX} y2={boyut.h - cekY} stroke="#6b4a2a" strokeWidth="4" strokeLinecap="round" />
              {/* uçuş yolu noktaları */}
              {noktalar.map((p, k) => (
                <circle key={k} cx={p.x} cy={boyut.h - p.y} r={Math.max(2.5, 5.5 - k * 0.35)} fill="#5b3fd6" opacity={0.75 - k * 0.06} />
              ))}
            </>
          )}
        </svg>

        {/* kaşif: sapanda ya da havada */}
        <div ref={mermi} className="pointer-events-none absolute z-10" style={ucuyor ? undefined : { left: cekX, bottom: cekY, transform: 'translate(-50%, 50%)' }}>
          <span className="grid place-items-center overflow-hidden rounded-full border-[3px] border-white bg-[#dcf1ff] shadow-[0_6px_14px_rgba(70,50,140,0.22)]" style={{ width: kasifBoy, height: kasifBoy }}>
            <Avatar config={avatar} bust size={kasifBoy} />
          </span>
        </div>

        {/* ıskalama mesajı ve fırlat düğmesi */}
        {iska && !ucuyor && !cozuldu && (
          <motion.span initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="pointer-events-none absolute left-[3%] top-[4%] max-w-[60%] rounded-full bg-white/90 px-3 py-1 text-[13px] font-extrabold text-[#5b6486] shadow">
            {iska}
          </motion.span>
        )}
        {!cozuldu && !ucuyor && (
          <button onPointerDown={(e) => e.stopPropagation()} onClick={firlat} aria-label="Fırlat" className="mk-display absolute bottom-2 left-[3%] rounded-full bg-[#5b3fd6] px-5 py-2 text-[18px] text-white shadow-[0_6px_14px_rgba(91,63,214,0.35)]">
            Fırlat!
          </button>
        )}
      </div>
      <p className="pb-1 text-center text-[13px] font-bold text-[var(--mk-ink-soft)]">Kaşifi geriye çekip bırak: mor noktalar nereye gideceğini gösterir. Doğru cevabın hedefini vur!</p>
    </div>
  )
}
