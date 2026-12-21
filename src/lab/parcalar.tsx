/** Deneylerin ortak parçaları: SVG sahne, sürükle-bırak (dokun-dokun ve klavye de olur), kaydırıcı, soru, patlama efektleri. */
import { motion } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { StarBurst } from '../components/fx/Confetti'
import { labSes } from './soundEffects'

export type EfektTuru = 'yildiz' | 'buhar' | 'su' | 'isik' | 'patlama'
export interface Efekt { id: number; yazi: string; x: number; y: number; tur: EfektTuru }

/** her deney bileşeni bunları alır */
export interface DeneyProps {
  /** şu anki adım (experimentsData → adimlar) */
  adim: number
  /** k. adımı bitirir; iki kez çağrılsa da bir kez sayılır */
  bitir: (k: number) => void
  /** yanlış deneme: yumuşak ses + açıklama */
  hata: (mesaj: string) => void
  /** Menta'nın kısa yorumu (hata sayılmaz) */
  soyle: (mesaj: string) => void
  /** çizgi roman yazısı + efekt; x, y sahne koordinatı (800 × 460) */
  patlat: (yazi: string, x?: number, y?: number, tur?: EfektTuru) => void
}

export const EfektBaglami = createContext<Efekt[]>([])

/* ---------------------------------------------------------------- resim */
/** 'apple' → 3B nesne; 'lab/araba' → Menta Lab çizimi; '/…' → tam yol */
export const resimYolu = (ad: string) => (ad.startsWith('/') ? ad : ad.startsWith('lab/') ? `/assets/art/${ad}.webp` : `/assets/objects/${ad}.png`)

/** SVG içinde ortalanmış resim */
export function Resim({ ad, x, y, g, h = g, stil }: { ad: string; x: number; y: number; g: number; h?: number; stil?: CSSProperties }) {
  return <image href={resimYolu(ad)} x={x - g / 2} y={y - h / 2} width={g} height={h} preserveAspectRatio="xMidYMid meet" style={{ pointerEvents: 'none', ...stil }} />
}

export function Yazi({ x, y, children, b = 26, renk = '#1b2559', orta = true }: { x: number; y: number; children: ReactNode; b?: number; renk?: string; orta?: boolean }) {
  return (
    <text x={x} y={y} fontSize={b} fontWeight={800} fill={renk} textAnchor={orta ? 'middle' : 'start'} fontFamily="'Baloo 2', Nunito, sans-serif" stroke="#fff" strokeWidth={5} strokeLinejoin="round" paintOrder="stroke" style={{ pointerEvents: 'none' }}>
      {children}
    </text>
  )
}

/* ---------------------------------------------------------------- sürükle bırak */
interface Tasima { secili: string | null; sec: (id: string | null) => void; birak: (id: string, hedef: string) => void; tekHedef?: string }
const TasimaBaglami = createContext<Tasima | null>(null)

/** `birak(esya, hedef)` çağrılır. Tek hedef varsa eşyaya dokunmak yeter. */
export function TasimaAlani({ birak, tekHedef, children }: { birak: (id: string, hedef: string) => void; tekHedef?: string; children: ReactNode }) {
  const [secili, sec] = useState<string | null>(null)
  const son = useRef(birak)
  useEffect(() => {
    son.current = birak
  })
  const v = useMemo<Tasima>(
    () => ({
      secili,
      sec,
      birak: (a, b) => {
        sec(null)
        son.current(a, b)
      },
      tekHedef,
    }),
    [secili, tekHedef],
  )
  return <TasimaBaglami.Provider value={v}>{children}</TasimaBaglami.Provider>
}

/** Parmağın altındaki bırakma yeri; tam üstünde değilse çevresini kaplayan (payı 14px) en yakın hedef */
function hedefBul(x: number, y: number) {
  const tam = document.elementsFromPoint(x, y).map((e) => e.closest('[data-hedef]')).find(Boolean)
  if (tam) return tam
  let en: Element | undefined
  let uzak = Infinity
  document.querySelectorAll('[data-hedef]').forEach((e) => {
    const r = e.getBoundingClientRect()
    if (x < r.left - 14 || x > r.right + 14 || y < r.top - 14 || y > r.bottom + 14) return
    const u = Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2)
    if (u < uzak) { uzak = u; en = e }
  })
  return en
}

/** Tepsideki eşya: sürükle ya da dokunup seç */
export function Tasi({ id, ad, resim, children, sinif, stil }: { id: string; ad: string; resim?: string; children?: ReactNode; /** verilirse hazır kart yerine kendi görünümü */ sinif?: string; stil?: CSSProperties }) {
  const t = useContext(TasimaBaglami)!
  const surukledi = useRef(false)
  const secili = t.secili === id
  return (
    <motion.button
      drag
      dragSnapToOrigin
      dragMomentum={false}
      dragElastic={1}
      whileDrag={{ scale: 1.18, zIndex: 60 }}
      onDragStart={() => {
        surukledi.current = true
        t.sec(id)
        labSes('pop')
      }}
      onDragEnd={(e) => {
        const p = e as PointerEvent
        const h = hedefBul(p.clientX, p.clientY)
        t.sec(null)
        if (h) t.birak(id, h.getAttribute('data-hedef')!)
        setTimeout(() => (surukledi.current = false), 60)
      }}
      onClick={() => {
        if (surukledi.current) return
        if (t.tekHedef) return t.birak(id, t.tekHedef)
        labSes('pop')
        t.sec(secili ? null : id)
      }}
      aria-pressed={t.tekHedef ? undefined : secili}
      aria-label={ad}
      className={sinif ?? "relative flex w-[clamp(74px,9vw,104px)] cursor-grab touch-none flex-col items-center gap-0.5 rounded-[18px] border-[3px] bg-white px-1 pb-1 pt-1.5 shadow-[0_5px_14px_rgba(90,70,140,0.16)] active:cursor-grabbing"}
      style={stil ?? { borderColor: secili ? '#ff9a2e' : '#ece4fb' }}
    >
      {sinif ? children : <>
      <span className="pointer-events-none grid h-[clamp(44px,5.4vw,62px)] w-full place-items-center">
        {resim ? <img src={resimYolu(resim)} alt="" draggable={false} className="max-h-[clamp(44px,5.4vw,62px)] max-w-[86%] object-contain" /> : children}
      </span>
      <span className="pointer-events-none text-center text-[clamp(12px,1.25vw,15px)] font-extrabold leading-tight text-[#1b2559]">{ad}</span>
      </>}
    </motion.button>
  )
}

/** Sahnede bırakma yeri; eşya seçiliyken parlar */
export function Hedef({ id, ad, children }: { id: string; ad: string; children: ReactNode }) {
  const t = useContext(TasimaBaglami)
  return (
    <Dokun ad={ad} hedef={id} dokun={() => t?.secili && t.birak(t.secili, id)}>
      <g style={{ filter: t?.secili ? 'drop-shadow(0 0 9px #ff9a2e)' : undefined }}>{children}</g>
    </Dokun>
  )
}

/** Sahnede dokunulabilen parça (klavyeyle de) */
export function Dokun({ ad, hedef, dokun, children }: { ad: string; hedef?: string; dokun: () => void; children: ReactNode }) {
  const tus = (e: KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    dokun()
  }
  return (
    <g role="button" tabIndex={0} aria-label={ad} data-hedef={hedef} onClick={dokun} onKeyDown={tus} className="lab-dokun">
      {children}
    </g>
  )
}

export const Tepsi = ({ children }: { children: ReactNode }) => <div className="relative z-20 flex flex-wrap items-stretch justify-center gap-2 px-1">{children}</div>

/* ---------------------------------------------------------------- sahne */
export function Sahne({ children, zemin = 'lab', ad, pay = 400 }: { children: ReactNode; zemin?: 'lab' | 'doga' | 'gece' | 'bos'; ad: string; /** sahne dışındaki yükseklik (px): denetimler ekrana sığsın diye sahne buna göre küçülür */ pay?: number }) {
  const efektler = useContext(EfektBaglami)
  return (
    <div className="relative mx-auto w-full overflow-hidden rounded-[24px] border-[3px] border-white shadow-[0_10px_26px_rgba(70,50,140,0.18)]" style={{ maxWidth: `min(100%, max(330px, calc((100dvh - ${pay}px) * 1.74)))` }}>
      <svg viewBox="0 0 800 460" className="block w-full" role="group" aria-label={ad}>
        <defs>
          <linearGradient id="lab-duvar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6e6" /><stop offset="1" stopColor="#ffe9cf" /></linearGradient>
          <linearGradient id="lab-masa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0ab74" /><stop offset="1" stopColor="#bd8049" /></linearGradient>
          <linearGradient id="lab-gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fdcff" /><stop offset="1" stopColor="#eaf8ff" /></linearGradient>
          <linearGradient id="lab-cim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9de7c" /><stop offset="1" stopColor="#6fbb49" /></linearGradient>
          <linearGradient id="lab-su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd8fb" /><stop offset="1" stopColor="#3f9fe0" /></linearGradient>
          <radialGradient id="lab-uzay"><stop offset="0" stopColor="#2b3f86" /><stop offset="1" stopColor="#0f1740" /></radialGradient>
          <radialGradient id="lab-isik"><stop offset="0" stopColor="#fff3a8" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd94a" stopOpacity="0" /></radialGradient>
        </defs>
        {zemin === 'lab' && (
          <>
            <rect width="800" height="460" fill="url(#lab-duvar)" />
            <g opacity="0.55">
              <rect x="40" y="86" width="170" height="10" rx="5" fill="#d9a56d" />
              <path d="M70 86V52h22v34zM112 86l10-38h12l10 38zM160 86V60h30v26z" fill="#c9b6f2" />
              <rect x="590" y="86" width="170" height="10" rx="5" fill="#d9a56d" />
              <path d="M612 86V46h16v40zM632 86V54h16v32zM652 86V42h14v44z" fill="#9fd3f5" />
              <circle cx="715" cy="66" r="20" fill="#a8dca0" />
            </g>
            <rect y="376" width="800" height="84" fill="url(#lab-masa)" />
            <rect y="376" width="800" height="8" fill="#f0c593" />
          </>
        )}
        {zemin === 'doga' && (
          <>
            <rect width="800" height="460" fill="url(#lab-gok)" />
            <g fill="#fff" opacity="0.9">
              <ellipse cx="130" cy="70" rx="52" ry="18" /><ellipse cx="160" cy="56" rx="34" ry="18" />
              <ellipse cx="640" cy="56" rx="48" ry="16" /><ellipse cx="612" cy="44" rx="28" ry="15" />
            </g>
            <path d="M0 330C140 270 260 320 400 300S660 270 800 320V460H0Z" fill="#bfe79a" />
            <path d="M0 372C200 344 420 380 800 352V460H0Z" fill="url(#lab-cim)" />
          </>
        )}
        {zemin === 'gece' && (
          <>
            <rect width="800" height="460" fill="url(#lab-uzay)" />
            {Array.from({ length: 46 }, (_, i) => (
              <circle key={i} cx={(i * 173) % 800} cy={(i * 97) % 460} r={1 + (i % 3) * 0.7} fill="#fff" opacity={0.35 + (i % 4) * 0.15} />
            ))}
          </>
        )}
        {children}
      </svg>
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {efektler.map((e) => (
          <EfektGoster key={e.id} e={e} />
        ))}
      </div>
    </div>
  )
}

const RENK: Record<EfektTuru, string> = { yildiz: '#ff8a1f', buhar: '#3f7fc4', su: '#1f8fe0', isik: '#e79a00', patlama: '#e8463c' }
const PARCA: Record<EfektTuru, number> = { yildiz: 0, isik: 0, buhar: 9, su: 14, patlama: 16 }
function EfektGoster({ e }: { e: Efekt }) {
  const nokta = { left: `${(e.x / 800) * 100}%`, top: `${(e.y / 460) * 100}%` }
  const parca = PARCA[e.tur]
  return (
    <>
      {(e.tur === 'yildiz' || e.tur === 'patlama') && <StarBurst x={nokta.left} y={nokta.top} count={14} />}
      <div className="absolute" style={nokta}>
        {(e.tur === 'isik' || e.tur === 'patlama') && (
          <motion.span
            className="absolute -left-[120px] -top-[120px] h-[240px] w-[240px] rounded-full"
            style={{ background: `radial-gradient(circle, ${e.tur === 'isik' ? '#fff3a8' : '#ffd0a0'} 0%, transparent 68%)` }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.9 }}
          />
        )}
        {Array.from({ length: parca }, (_, i) => {
          const a = (i / parca) * Math.PI * 2
          const buhar = e.tur === 'buhar'
          const son = buhar
            ? { x: (i - 4) * 14, y: -130 - (i % 3) * 30, scale: 2.2, opacity: 0 }
            : e.tur === 'su'
              ? { x: Math.cos(a) * 80, y: [0, -70 - (i % 4) * 18, 50], opacity: [1, 1, 0] }
              : { x: Math.cos(a) * 130, y: Math.sin(a) * 100, scale: 0.4, opacity: 0 }
          const renk = buhar ? 'rgba(255,255,255,.85)' : e.tur === 'su' ? '#4db4f5' : ['#ffd23f', '#ff7aa8', '#5bc236', '#5ab8f5'][i % 4]
          return <motion.span key={i} className="absolute h-4 w-4 rounded-full" style={{ background: renk }} initial={{ x: 0, y: 0, opacity: 1, scale: 1 }} animate={son} transition={{ duration: buhar ? 1.5 : 0.8, delay: buhar ? i * 0.06 : 0, ease: 'easeOut' }} />
        })}
      </div>
      {e.yazi && (
        <div className="absolute" style={{ left: `clamp(80px, ${nokta.left}, calc(100% - 80px))`, top: `clamp(44px, ${nokta.top}, calc(100% - 34px))` }}>
          <motion.span
            className="mk-display absolute block w-max text-[clamp(24px,4.6vw,46px)] leading-none"
            style={{ color: RENK[e.tur], WebkitTextStroke: '7px #fff', paintOrder: 'stroke fill', filter: 'drop-shadow(0 4px 6px rgba(40,20,80,.3))' }}
            initial={{ scale: 0.2, rotate: -14, opacity: 0, x: '-50%', y: '-50%' }}
            animate={{ scale: [0.2, 1.25, 1, 1], rotate: [-14, 5, -4, -4], opacity: [0, 1, 1, 0], x: '-50%', y: ['-50%', '-70%', '-70%', '-120%'] }}
            transition={{ duration: 1.5, times: [0, 0.2, 0.75, 1] }}
          >
            {e.yazi}
          </motion.span>
        </div>
      )}
    </>
  )
}

/* ---------------------------------------------------------------- denetimler */
export function Kaydirici({ deger, min, max, adim = 1, degis, ad, sol, sag, okunus }: { deger: number; min: number; max: number; adim?: number; degis: (v: number) => void; ad: string; sol?: ReactNode; sag?: ReactNode; okunus?: string }) {
  return (
    <div className="mx-auto w-[min(620px,100%)] rounded-[22px] bg-white/95 px-4 pb-1.5 pt-2 shadow-[0_5px_14px_rgba(90,70,140,0.14)]">
      <div className="flex items-center justify-between gap-2 text-[clamp(13px,1.5vw,16px)] font-extrabold text-[#1b2559]">
        <span>{sol}</span>
        <span className="mk-display rounded-full bg-[#e6defb] px-3 py-0.5 text-center text-[#4a30bd]">{okunus ?? ad}</span>
        <span>{sag}</span>
      </div>
      <input
        type="range"
        aria-label={ad}
        aria-valuetext={okunus}
        min={min}
        max={max}
        step={adim}
        value={deger}
        onChange={(e) => degis(Number(e.target.value))}
        className="lab-kaydirici"
        style={{ ['--dolu' as string]: `${((deger - min) / (max - min)) * 100}%` }}
      />
    </div>
  )
}

const DUGME = { mor: ['#7a55ea', '#fff'], turuncu: ['#ff9a2e', '#4a1d00'], yesil: ['#3a8f1d', '#fff'], beyaz: ['#fff', '#1b2559'] } as const
export function Dugme({ children, onClick, renk = 'mor', basili, disabled }: { children: ReactNode; onClick: () => void; renk?: keyof typeof DUGME; basili?: boolean; disabled?: boolean }) {
  const [bg, ink] = DUGME[renk]
  return (
    <motion.button
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      aria-pressed={basili}
      disabled={disabled}
      className="mk-display inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-[3px] px-5 text-[clamp(16px,1.9vw,20px)] leading-tight shadow-[0_5px_14px_rgba(90,70,140,0.18)] disabled:opacity-50"
      style={{ background: bg, color: ink, borderColor: basili ? '#ff9a2e' : '#fff' }}
    >
      {children}
    </motion.button>
  )
}

/** deneyin içindeki kısa soru; `ipucu` olan seçenek yanlıştır, olmayan doğrudur */
export function Soru({ secenekler, dogru, hata }: { secenekler: { metin: string; resim?: string; ipucu?: string }[]; dogru: () => void; hata: (m: string) => void }) {
  // sıra her açılışta karışır
  const [sira] = useState(() => [...secenekler].sort(() => Math.random() - 0.5))
  return (
    <div className="relative z-20 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Seçenekler">
      {sira.map((s) => (
        <motion.button
          key={s.metin}
          whileTap={{ scale: 0.95 }}
          onClick={() => (s.ipucu ? hata(s.ipucu) : dogru())}
          className="flex min-h-[60px] items-center gap-2 rounded-[20px] border-[3px] border-[#ece4fb] bg-white px-4 py-1.5 text-left text-[clamp(16px,1.8vw,19px)] font-extrabold text-[#1b2559] shadow-[0_5px_14px_rgba(90,70,140,0.16)]"
        >
          {s.resim && <img src={resimYolu(s.resim)} alt="" className="h-11 w-11 object-contain" draggable={false} />}
          {s.metin}
        </motion.button>
      ))}
    </div>
  )
}

/** deney kapanınca duran zamanlayıcı */
export function useSonra() {
  const l = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => {
    const liste = l.current
    return () => liste.forEach(clearTimeout)
  }, [])
  return useCallback((ms: number, f: () => void) => void l.current.push(setTimeout(f, ms)), [])
}
