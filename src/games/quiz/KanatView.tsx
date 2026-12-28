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
import { StarBurst } from '../../components/fx/Confetti'
import { makeRng, shuffle } from '../../learning/rng'
import { useGame } from '../../state/store'
import { sfx } from '../../audio/sfx'
import { DogruKart, OYUN, RENKLER, SikYazi, SoruPaneli, Yonerge, useBoy } from './oyunParca'
import type { ChoiceQ } from './types'

type Durum = 'idle' | 'wrong' | 'win' | 'glow'
const GRI = { acik: '#d6d2e0', orta: '#b4adc4', kenar: '#8f86a5', yazi: '#6b6480', isik: 'rgba(200,195,215,0.5)' }
/** kemerli geçit: gövde ortası oyuk, kuş kemerin içinden geçer */
function Gecit({ w, h, c }: { w: number; h: number; c: { acik: string; orta: string; kenar: string } }) {
  if (w < 20 || h < 20) return null
  const m = Math.max(5, w * 0.02), taban = Math.max(8, h * 0.11), ust = 3
  const ic = w * (w < 230 ? 0.76 : 0.56) // dar ekranda yazıya yer kalsın diye kemer genişler
  const k = Math.max(5, Math.min(18, w * 0.045)) // kemer pervazı
  const x1 = (w - ic) / 2, x2 = w - x1, tepe = ust + k + h * 0.07, om = tepe + Math.min(h * 0.42, ic * 0.45)
  const alt = h - taban - 2, R = Math.min(16, h * 0.14)
  const kemer = (d: number) => `M${x1 - d} ${alt + taban} V${om} C${x1 - d} ${tepe - d + (om - tepe) * 0.3} ${x1 + ic * 0.16} ${tepe - d} ${w / 2} ${tepe - d} S${x2 + d} ${tepe - d + (om - tepe) * 0.3} ${x2 + d} ${om} V${alt + taban}`
  return (
    <svg width={w} height={h} className="absolute inset-0" aria-hidden>
      <path d={`M${m} ${alt} V${ust + R} Q${m} ${ust} ${m + R} ${ust} H${w - m - R} Q${w - m} ${ust} ${w - m} ${ust + R} V${alt} H${x2} V${om} C${x2} ${tepe + (om - tepe) * 0.3} ${x2 - ic * 0.16} ${tepe} ${w / 2} ${tepe} S${x1} ${tepe + (om - tepe) * 0.3} ${x1} ${om} V${alt} Z`} fill={c.acik} stroke={c.kenar} strokeWidth="2.5" />
      <path d={`M${m + 4} ${alt - 4} V${ust + R + 2} Q${m + 4} ${ust + 4} ${m + R + 2} ${ust + 4} H${w - m - R}`} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
      <path d={kemer(k / 2)} fill="none" stroke={c.kenar} strokeWidth={k + 3} />
      <path d={kemer(k / 2)} fill="none" stroke={c.orta} strokeWidth={k - 1} />
      <path d={kemer(k * 0.72)} fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth={k * 0.3} />
      {[[1, x1 + 2], [x2 - 2, w - 1]].map(([a, b]) => <rect key={a} x={a} y={alt} width={b - a} height={taban} rx="4" fill={c.orta} stroke={c.kenar} strokeWidth="2" />)}
    </svg>
  )
}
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
    let gecen = 0 // oyunda geçen süre (ms): sekme arkadayken duvar ilerlemez
    let id = 0
    const adim = (simdi: number) => {
      const dt = Math.min(0.05, (simdi - onceki) / 1000)
      onceki = simdi
      gecen += dt * 1000
      if (!cozulduRef.current) {
        // başlamadan önce kuş yerinde süzülür (çocuk soruyu okusun); ilk çırpışta ya da 2,5 sn sonra yer çekimi başlar
        if (!s.basladi && gecen > 2500 && dalga === 0) s.basladi = true
        if (s.hedef !== null) {
          s.v = (s.hedef - s.y) * 4
          s.y += s.v * dt
        } else if (s.basladi || dalga > 0) {
          s.v = Math.min(0.75, s.v + g * dt)
          s.y += s.v * dt
        }
        if (s.y < 0.06) { s.y = 0.06; s.v = 0 }
        if (s.y > 0.94) { s.y = 0.94; s.v = 0 }
        s.x = 1.15 - (gecen / sure) * (1.15 - KUS_X)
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

  const [alan, boy] = useBoy()
  const kapiW = Math.max(148, Math.min(370, boy.w * 0.35)), kapiH = boy.h / n
  const kusBoy = Math.min(boy.h * 0.27, boy.w * 0.21, 170)

  return (
    <div className="flex h-full flex-col items-center gap-2 px-3">
      <SoruPaneli q={q} />

      <div
        role="application"
        aria-label="Kanat çırp oyunu: dokun ya da boşluk tuşuna bas"
        className="relative min-h-[min(260px,50vh)] w-[min(1040px,94vw)] flex-1 cursor-pointer touch-none select-none overflow-hidden rounded-[30px] bg-[#8ed0f3]"
        ref={alan}
        onPointerDown={cirp}
      >
        <img src={`${OYUN}/kanat-sahne.webp`} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom" />

        {/* cevap duvarı: her aralık bir cevap */}
        {!cozuldu && (
          <div ref={duvar} key={dalga} className="absolute inset-y-0 flex flex-col" style={{ left: '115%', width: kapiW }} role="group" aria-label="Cevaplar">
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
                  className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-0.5 text-center"
                >
                  <span className="absolute inset-[4%]" style={{ background: `radial-gradient(closest-side, rgba(255,255,255,0.75), ${(kapali ? GRI : RENKLER[k % 3]).isik} 55%, transparent)` }} />
                  <Gecit w={kapiW} h={kapiH} c={kapali ? GRI : RENKLER[k % 3]} />
                  <span className="relative flex flex-col items-center justify-center pt-[14%]" style={{ width: kapiW * (kapiW < 230 ? 0.7 : 0.5) }}>
                    {kapali ? <span className="mk-display text-[30px] text-[#6b6480]">✕</span> : <SikYazi o={o} renk={RENKLER[k % 3].yazi} boy={Math.max(16, Math.min(28, kapiW * 0.085))} img={`${Math.round(Math.min(50, kapiH * 0.34))}px`} />}
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {cozuldu && <DogruKart q={q} />}
        {feedback === 'correct' && <StarBurst x="50%" y="50%" count={16} />}

        {/* kuş */}
        <div ref={kus} className="pointer-events-none absolute z-10" style={{ left: `${KUS_X * 100}%`, top: '50%', transform: 'translate(-50%, -50%)' }}>
          <motion.div animate={carpti ? { x: [0, -18, 6, 0], scale: [1, 0.9, 1] } : { x: 0, scale: 1 }} transition={{ duration: 0.45 }}>
            <img src={`${OYUN}/kus.webp`} alt="" draggable={false} className={`block max-w-none ${calm ? '' : 'mk-kus-kanat'}`} style={{ height: kusBoy, width: 'auto', filter: 'drop-shadow(0 6px 6px rgba(40,70,60,0.25))' }} />
          </motion.div>
        </div>
        <span className="pointer-events-none absolute inset-0 z-[15] rounded-[inherit] shadow-[inset_0_0_0_7px_#fffdf8,inset_0_0_10px_9px_rgba(40,80,120,0.12)]" />
      </div>
      <Yonerge>Dokunarak kanat çırp, kuşu doğru cevabın aralığından geçir! Yanlış aralıktan geçersen can gider.</Yonerge>
    </div>
  )
}
