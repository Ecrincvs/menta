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
import { StarBurst } from '../../components/fx/Confetti'
import { makeRng, shuffle } from '../../learning/rng'
import { useGame } from '../../state/store'
import { sfx } from '../../audio/sfx'
import { DogruKart, Kasif, OYUN, RENKLER, SikYazi, SoruPaneli, Yonerge, useBoy } from './oyunParca'
import type { ChoiceQ } from './types'

type Durum = 'idle' | 'wrong' | 'win' | 'glow'
/**
 * Yolun perspektifi (sahne resminin ölçüsüyle birebir). Y: alandaki yükseklik oranı (0 üst, 1 alt) →
 * iki şerit arasındaki uzaklık (alan genişliğinin oranı). Dik ekranda yer daha uzun çizilmiş ayrı resim kullanılır.
 */
const serit3 = (Y: number, dik: boolean) => {
  const ky = dik ? (Y < 0.36 ? 60 + (Y / 0.36) * 200 : 260 + ((Y - 0.36) / 0.64) * 224) : Y * 484
  return (0.786 * (ky - 56)) / 994
}
const UFUK = { yatay: 0.44, dik: 0.4 }, VARIS = 0.86 // kapıların çıktığı ve kaşife vardığı yükseklik

export function KosuView({ q, state, pick, feedback, ilkSure = 7, yonergesiz }: { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null; /** kapıların ilk gelişi (sn) */ ilkSure?: number; /** alttaki yönerge satırı yerine yol yükselir */ yonergesiz?: boolean }) {
  const calm = useGame((s) => s.settings.calm)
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
  const sure = (dalga === 0 ? ilkSure : 4.6) * (calm ? 1.35 : 1)
  const kaydir = useRef<number | null>(null)
  const [alan, boy] = useBoy()
  const dik = boy.w > 0 && boy.w / boy.h < 1.2
  /** şeridin orta çizgiye göre yeri: üç şeritte -1, 0, 1; iki şeritte -1, 1 */
  const yer = (k: number) => (n === 3 ? k - 1 : n === 2 ? (k ? 1 : -1) : 0)
  const seritX = (k: number, Y: number) => (0.5 + yer(k) * serit3(Y, dik)) * 100

  // kapılar ufuktan kaşife doğru yaklaşır; varınca `varis`
  const kapilar = useRef<(HTMLButtonElement | null)[]>([])
  const varisRef = useRef(varis)
  varisRef.current = varis
  const cizRef = useRef<(p: number) => void>(() => {})
  cizRef.current = (p) => {
    const bas = dik ? UFUK.dik : UFUK.yatay
    const Y = bas + (VARIS - bas) * (0.35 * p + 0.65 * p * p)
    kapilar.current.forEach((e, k) => {
      if (!e) return
      e.style.left = `${seritX(k, Y)}%`
      e.style.top = `${Y * 100}%`
      e.style.transform = `translate(-50%, -100%) scale(${serit3(Y, dik) / serit3(VARIS, dik)})`
      e.style.opacity = String(Math.min(1, 0.35 + p * 6))
    })
  }
  useEffect(() => {
    if (cozuldu) return
    let id = 0
    let onceki = performance.now()
    let gecen = 0
    const adim = (t: number) => {
      gecen += Math.min(0.05, Math.max(0, (t - onceki) / 1000)) // sekme arkadayken ya da cihaz takılınca oyun ilerlemez
      onceki = t
      const p = Math.min(1, gecen / sure)
      cizRef.current(p)
      if (p < 1) id = requestAnimationFrame(adim)
      else varisRef.current()
    }
    id = requestAnimationFrame(adim)
    return () => cancelAnimationFrame(id)
  }, [dalga, cozuldu, sure])
  const kapiW = Math.max(60, serit3(VARIS, dik) * boy.w * 0.96)
  const kapiH = Math.min(kapiW * 1.0, boy.h * 0.5)
  const kasifBoy = Math.min(boy.h * 0.34, boy.w * 0.32, 220)

  return (
    <div className="flex h-full flex-col items-center gap-2 px-3">
      <SoruPaneli q={q} />

      <div
        ref={alan}
        className="relative min-h-[min(260px,50vh)] w-[min(1040px,94vw)] flex-1 touch-none select-none overflow-hidden rounded-[30px] bg-[#6d9a48]"
        onPointerDown={(e) => (kaydir.current = e.clientX)}
        onPointerUp={(e) => {
          const d = kaydir.current === null ? 0 : e.clientX - kaydir.current
          kaydir.current = null
          if (Math.abs(d) > 36) return git(konumRef.current + (d > 0 ? 1 : -1))
          const r = e.currentTarget.getBoundingClientRect() // dokunma: o şeride geç
          git(Math.floor(((e.clientX - r.left) / r.width) * n))
        }}
      >
        {boy.w > 0 && <img src={`${OYUN}/kosu-sahne${dik ? '-dik' : ''}.webp`} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full" />}

        {/* şerit tabelaları: her şeritte hangi cevabın geleceği baştan okunur (yaklaşan kapılarla aynı renk) */}
        <div className="pointer-events-none absolute inset-x-[2%] top-[3%] z-10 grid gap-[2%]" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {serit.map((i, k) => {
            const elendi = state(i) === 'wrong'
            const c = RENKLER[k % 3]
            return (
              <div key={i} className={`flex min-h-[clamp(44px,9vh,74px)] items-center justify-center gap-1.5 rounded-[18px] border-[3px] px-2 py-1 text-center ${elendi ? 'opacity-45 grayscale' : ''}`} style={{ background: c.hap, borderColor: c.kenar, boxShadow: 'inset 0 0 0 2.5px rgba(255,255,255,0.65), 0 5px 10px rgba(30,40,10,0.35)' }}>
                <SikYazi o={q.options[i]} renk={c.yazi} boy={Math.min(23, 9 + boy.w * 0.014)} cizik={elendi} img="clamp(26px, 4.6vh, 38px)" />
              </div>
            )
          })}
        </div>

        {/* karşıdan gelen cevap kapıları (yaklaştıkça büyür) */}
        {!cozuldu && boy.w > 0 && (
          <div key={dalga} className="pointer-events-none absolute inset-0" role="group" aria-label="Cevaplar">
            {serit.map((i, k) => {
              const o = q.options[i]
              const c = RENKLER[k % 3]
              if (state(i) === 'wrong') return null
              return (
                <button
                  key={i}
                  ref={(e) => { kapilar.current[k] = e }}
                  onPointerUp={(e) => e.stopPropagation()}
                  onClick={() => git(k)}
                  aria-label={o.label ?? 'seçenek'}
                  className="pointer-events-auto absolute origin-bottom"
                  style={{ width: kapiW, height: kapiH, left: '50%', top: '40%', opacity: 0 }}
                >
                  <span className="absolute inset-x-[15%] bottom-[2%] top-[14%] rounded-t-[50%]" style={{ background: `linear-gradient(180deg, ${c.isik}, rgba(255,255,255,0.18) 60%, ${c.isik})`, boxShadow: `0 0 16px 3px ${c.isik}, inset 0 0 18px ${c.isik}, inset 0 0 0 2px rgba(255,255,255,0.45)` }} />
                  <img src={`${OYUN}/gecit-${c.ad}.webp`} alt="" draggable={false} className="absolute inset-x-0 bottom-0 w-full" style={{ height: c.ad === 'mavi' ? '80%' : '100%' }} />
                  <span className="absolute inset-x-[7%] top-[34%] flex min-h-[32%] flex-col items-center justify-center rounded-[12px] border-2 px-1.5 py-1" style={{ background: c.hap, borderColor: c.kenar, boxShadow: `inset 0 0 0 2px rgba(255,255,255,0.6), 0 3px 8px rgba(30,40,10,0.3)` }}>
                    <SikYazi o={o} renk={c.yazi} boy={Math.max(13, Math.min(24, kapiW * 0.105))} img={`${Math.round(kapiH * 0.2)}px`} />
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {cozuldu && <DogruKart q={q} />}
        {feedback === 'correct' && <StarBurst x="50%" y="45%" count={16} />}

        {/* koşan kaşif */}
        {boy.w > 0 && (
          <motion.div
            className="pointer-events-none absolute bottom-[3%] z-10 -translate-x-1/2"
            initial={false}
            animate={{ left: `${seritX(konum, 0.95)}%`, rotate: sendele ? [0, -14, 12, -8, 0] : 0 }}
            transition={{ left: { type: 'spring', stiffness: 420, damping: 30 }, rotate: { duration: 0.5 } }}
          >
            <span className="absolute bottom-0 left-1/2 h-[7%] w-[70%] -translate-x-1/2 rounded-[50%] bg-[rgba(70,35,10,0.35)] blur-[2px]" />
            <motion.div className="relative" animate={feedback === 'correct' ? { y: [0, -34, 0] } : calm || cozuldu ? { y: 0 } : { y: [0, -9, 0], rotate: [-2, 2, -2] }} transition={feedback === 'correct' ? { duration: 0.6 } : { duration: 0.34, repeat: Infinity, ease: 'easeInOut' }}>
              <Kasif poz="kosu-kasif" boy={kasifBoy} />
            </motion.div>
          </motion.div>
        )}

        {/* şerit düğmeleri */}
        {!cozuldu &&
          ([[-1, 'Sola geç', 'left-3', 180, konum === 0], [1, 'Sağa geç', 'right-3', 0, konum === n - 1]] as const).map(([d, ad, yon, aci, kapali]) => (
            <button key={ad} onPointerUp={(e) => e.stopPropagation()} onClick={() => git(konum + d)} disabled={kapali} aria-label={ad} className={`absolute bottom-3 ${yon} z-20 grid h-[clamp(50px,8vh,68px)] w-[clamp(50px,8vh,68px)] place-items-center rounded-[18px] border-[5px] border-[#8d5a2c] bg-[linear-gradient(180deg,#fffaf0,#f6e3bf)] shadow-[inset_0_0_0_2px_#fff,0_5px_10px_rgba(50,25,5,0.4)] transition-transform active:scale-90 disabled:opacity-50`}>
              <svg viewBox="0 0 40 40" width="64%" height="64%" style={{ transform: `rotate(${aci}deg)` }} aria-hidden><path d="M7 20H32M21 9 32 20 21 31" fill="none" stroke="#8d5a2c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          ))}
        <span className="pointer-events-none absolute inset-0 z-[15] rounded-[inherit] shadow-[inset_0_0_0_4px_#f6e6b8,inset_0_0_0_5.5px_#b98d4e]" />
      </div>
      {!yonergesiz && <Yonerge>Tabelaları oku, doğru cevabın şeridine geç ve kapının içinden koş! Yanlışa çarparsan can gider.</Yonerge>}
    </div>
  )
}
