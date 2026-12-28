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
import { StarBurst } from '../../components/fx/Confetti'
import { makeRng, shuffle } from '../../learning/rng'
import { useGame } from '../../state/store'
import { sfx } from '../../audio/sfx'
import { Kasif, OYUN, RENKLER, SikYazi, SoruPaneli, Yonerge } from './oyunParca'
import type { ChoiceQ } from './types'

type Durum = 'idle' | 'wrong' | 'win' | 'glow'
// alan oranları (x: soldan, y: alttan)
const AX = 0.2, AY = 0.38 // sapanın çatalı
const HEDEF_X = 0.7 // hedef duvarının sol kenarı
const ZEMIN = 0.12
const TAVAN = 0.98

export function FirlatView({ q, state, pick, feedback }: { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }) {
  const calm = useGame((s) => s.settings.calm)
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

  /** oyundan çıkılınca uçuş durur: kapanmış soruya cevap yazılmasın */
  const durdur = useRef(() => {})
  useEffect(() => () => durdur.current(), [])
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
      durdur.current = () => clearTimeout(z)
      const z = setTimeout(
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
    durdur.current = () => cancelAnimationFrame(id)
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
  const noktalar = Array.from({ length: 17 }, (_, k) => {
    const t = 0.07 + k * 0.0375
    return { x: AX * boyut.w + vx * t, y: AY * boyut.h + vy * t - (g * t * t) / 2 }
  }).filter((p) => p.y > ZEMIN * boyut.h && p.x < HEDEF_X * boyut.w)
  // gerilmiş kaşifin konumu (çataldan geriye)
  const cekX = AX * boyut.w - Math.cos((aci * Math.PI) / 180) * guc * boyut.w * 0.1
  const cekY = AY * boyut.h - Math.sin((aci * Math.PI) / 180) * guc * boyut.w * 0.1
  const kasifBoy = Math.max(62, Math.min(170, boyut.h * 0.31, boyut.w * 0.25))
  const sapanH = Math.min(boyut.h * 0.37, boyut.w * 0.46)
  const catal = sapanH * 0.17 // çatal uçlarının ortaya uzaklığı
  const son = noktalar[noktalar.length - 1], once = noktalar[noktalar.length - 2]
  const hedefW = (0.985 - HEDEF_X) * boyut.w, hedefH = ((TAVAN - ZEMIN) * boyut.h) / n
  const olcek = Math.min(hedefW / 595, hedefH / 253) // tabela köşelerindeki ip ve bayrakların ölçeği

  return (
    <div className="flex h-full flex-col items-center gap-2 px-3">
      <SoruPaneli q={q} />

      <div
        ref={alan}
        role="application"
        aria-label="Fırlatma oyunu: geriye çekip bırak; klavyede oklarla nişan al, boşlukla fırlat"
        className="relative min-h-[min(260px,50vh)] w-[min(1040px,94vw)] flex-1 cursor-grab touch-none select-none overflow-hidden rounded-[28px] bg-[#a9d8ee] active:cursor-grabbing"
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
        <img src={`${OYUN}/firlat-sahne.webp`} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom" />
        {/* tabela direkleri */}
        {[0.16, 0.8].map((o) => <span key={o} className="pointer-events-none absolute rounded-b-[6px] bg-[linear-gradient(90deg,#6d4120,#a56a39_35%,#8a5429)]" style={{ left: (HEDEF_X + (0.985 - HEDEF_X) * o) * boyut.w, width: Math.max(8, hedefW * 0.07), top: '5%', bottom: '4%' }} />)}

        {/* cevap hedefleri: sağda üst üste */}
        <div className="absolute flex flex-col" style={{ left: `${HEDEF_X * 100}%`, right: '1.5%', top: `${(1 - TAVAN) * 100}%`, bottom: `${ZEMIN * 100}%` }} role="group" aria-label="Cevaplar">
          {hedefler.map((i, k) => {
            const o = q.options[i]
            const kapali = state(i) === 'wrong'
            const dogruGoster = cozuldu && i === q.answer
            return (
              <div
                key={i}
                aria-label={o.label ?? 'seçenek'}
                className="relative flex min-h-0 flex-1 flex-col items-center justify-center text-center"
                style={{ filter: kapali ? 'grayscale(1) brightness(0.92)' : dogruGoster ? 'drop-shadow(0 0 10px #b6ff8a) drop-shadow(0 0 4px #3fb24a)' : 'drop-shadow(0 4px 4px rgba(50,35,10,0.3))' }}
              >
                <span className="absolute inset-x-0 inset-y-[2px]" style={{ borderStyle: 'solid', borderColor: 'transparent', borderWidth: 0, borderImage: `url(${OYUN}/hedef-${RENKLER[k % 3].ad}.webp) 118 182 74 182 fill / ${118 * olcek}px ${182 * olcek}px ${74 * olcek}px ${182 * olcek}px stretch` }} />
                <span className="absolute rounded-full opacity-40" style={{ width: Math.min(hedefH * 0.66, hedefW * 0.7), height: Math.min(hedefH * 0.66, hedefW * 0.7), background: `radial-gradient(closest-side, transparent 34%, ${k ? '#b98a52' : '#d9767c'} 35% 58%, transparent 59% 74%, ${k ? '#b98a52' : '#d9767c'} 75% 98%, transparent 99%)` }} />
                <span className="relative flex max-w-[82%] flex-col items-center justify-center">
                {kapali ? (
                  <span className="mk-display text-[30px] text-[#5c4a3a]">✕</span>
                ) : (
                  <SikYazi o={o} renk={RENKLER[k % 3].yazi} boy={Math.max(14, Math.min(26, hedefW * 0.09))} img={`${Math.round(Math.min(48, hedefH * 0.36))}px`} />
                )}
                </span>
              </div>
            )
          })}
        </div>
        {feedback === 'correct' && <StarBurst x="84%" y={`${100 - (ZEMIN + ((TAVAN - ZEMIN) * (n - 0.5 - hedefler.indexOf(q.answer))) / n) * 100}%`} count={16} />}

        {/* sapan ve nişan */}
        {!ucuyor && !cozuldu && (
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            <line x1={AX * boyut.w + catal} y1={boyut.h * (1 - AY) + sapanH * 0.05} x2={cekX} y2={boyut.h - cekY} stroke="#8a6238" strokeWidth="5" strokeLinecap="round" />
          </svg>
        )}
        <img src={`${OYUN}/sapan.webp`} alt="" draggable={false} className="pointer-events-none absolute max-w-none" style={{ height: sapanH, width: 'auto', left: AX * boyut.w - sapanH * 0.235, top: boyut.h * (1 - AY) - sapanH * 0.05 }} />
        {!ucuyor && !cozuldu && (
          <svg className="pointer-events-none absolute inset-0 z-[11] h-full w-full" aria-hidden>
            <line x1={AX * boyut.w - catal} y1={boyut.h * (1 - AY) + sapanH * 0.07} x2={cekX} y2={boyut.h - cekY} stroke="#a87a48" strokeWidth="5" strokeLinecap="round" />
            {/* uçuş yolu: ışıltılı mor noktalar ve ok ucu */}
            <g style={{ filter: 'drop-shadow(0 0 5px rgba(190,120,255,0.95))' }}>
              {noktalar.slice(0, -1).map((p, k) => <circle key={k} cx={p.x} cy={boyut.h - p.y} r={k % 2 ? 3.6 : 6} fill="#a259ec" stroke="#e2c4ff" strokeWidth="1" />)}
              {son && once && <path d="M-9 -11 14 0 -9 11 -4 0Z" fill="#9a4ce8" stroke="#e2c4ff" strokeWidth="1.5" strokeLinejoin="round" transform={`translate(${son.x} ${boyut.h - son.y}) rotate(${(Math.atan2(once.y - son.y, son.x - once.x) * 180) / Math.PI})`} />}
            </g>
          </svg>
        )}

        {/* kaşif: sapanda (lastiği ellerinden tutar) ya da havada */}
        <div ref={mermi} className="pointer-events-none absolute z-10" style={ucuyor ? undefined : { left: cekX, bottom: cekY, transform: 'translate(-74%, 48%)' }}>
          <Kasif poz="kasif-sapan" boy={kasifBoy} />
        </div>

        {/* ıskalama mesajı ve fırlat düğmesi */}
        {iska && !ucuyor && !cozuldu && (
          <motion.span initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="pointer-events-none absolute left-[3%] top-[4%] z-20 max-w-[60%] rounded-[16px] bg-white/90 px-3 py-1 text-[13px] font-extrabold text-[#5b6486] shadow">
            {iska}
          </motion.span>
        )}
        {!cozuldu && !ucuyor && (
          <button onPointerDown={(e) => e.stopPropagation()} onClick={firlat} aria-label="Fırlat" className="mk-display absolute bottom-3 left-[2.5%] z-20 rounded-full bg-[linear-gradient(180deg,#b366f5,#7a2fd0)] px-6 py-2 text-[clamp(17px,2vw,24px)] [@media(max-height:480px)]:bottom-2 [@media(max-height:480px)]:px-4 [@media(max-height:480px)]:py-1 [@media(max-height:480px)]:text-[15px] text-white shadow-[inset_0_3px_3px_rgba(255,255,255,0.5),inset_0_-4px_4px_rgba(60,10,120,0.35),0_0_0_3px_#f6d9a0,0_0_0_5px_#a87440,0_7px_12px_4px_rgba(50,30,10,0.3)] active:scale-95">
            Fırlat!
          </button>
        )}
        <span className="pointer-events-none absolute inset-0 z-[15] rounded-[inherit] shadow-[inset_0_0_0_2px_#a87440,inset_0_0_0_6px_#ecc98f,inset_0_0_0_7.5px_#a87440]" />
      </div>
      <Yonerge>Kaşifi geriye çekip bırak: mor noktalar nereye gideceğini gösterir. Doğru cevabın hedefini vur!</Yonerge>
    </div>
  )
}
