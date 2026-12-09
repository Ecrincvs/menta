/**
 * Yarışma Modu ortak görsel parçaları — referans: docs/reference/yarisma-modu-referans.png
 * Ana sayfayla aynı krem zemin, beyaz kartlar, lacivert yazı; renkli (kırmızı/mavi/sarı/yeşil) cevap butonları, podyum.
 */
import { motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import QRCode from 'qrcode'
import { Avatar } from '../../characters/Avatar'
import { Mascot } from '../../characters/Mascot'
import { Robo } from '../../characters/Robo'
import { Obj } from '../../components/ui/Obj'

/* ---------------------------------------------------------------- arka plan */
export function Arena({ children }: { children?: ReactNode }) {
  // derinlik: üstten yumuşak ışık, renkli ışık lekeleri, ağır ağır süzülen yarı saydam küreler ve altta bulut katmanı
  // (ışık huzmesi, parıltı ve konfeti yok — sakin ama hacimli)
  const kureler = [
    { l: '6%', t: '16%', b: 120, r: '#ffffff', d: 9 },
    { l: '88%', t: '10%', b: 170, r: '#fff3c9', d: 11 },
    { l: '78%', t: '58%', b: 110, r: '#ffd9ec', d: 10 },
    { l: '14%', t: '70%', b: 150, r: '#d2f0ff', d: 12 },
    { l: '46%', t: '4%', b: 80, r: '#ffffff', d: 8 },
  ]
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(120% 70% at 50% -10%, #ffffff 0%, rgba(255,255,255,0) 60%), radial-gradient(60% 55% at 0% 100%, #c9bdf7 0%, rgba(201,189,247,0) 70%), radial-gradient(55% 55% at 100% 90%, #b9d8fb 0%, rgba(185,216,251,0) 70%), linear-gradient(180deg, #ddd2fb 0%, #cfdcfb 100%)' }}>
      {kureler.map((k, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute rounded-full"
          style={{ left: k.l, top: k.t, width: k.b, height: k.b, background: `radial-gradient(circle at 32% 28%, #ffffff 0%, ${k.r} 38%, rgba(255,255,255,0.10) 72%)`, opacity: 0.55, boxShadow: 'inset -10px -14px 26px rgba(120,100,200,0.14)' }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: k.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      {/* alt bulut katmanı */}
      <div className="pointer-events-none absolute -bottom-[9%] -left-[6%] h-[24%] w-[46%] rounded-[50%] bg-white opacity-70 blur-xl" />
      <div className="pointer-events-none absolute -bottom-[12%] left-[30%] h-[26%] w-[50%] rounded-[50%] bg-white opacity-60 blur-xl" />
      <div className="pointer-events-none absolute -bottom-[10%] -right-[8%] h-[24%] w-[44%] rounded-[50%] bg-white opacity-70 blur-xl" />
      {children}
    </div>
  )
}

/* ---------------------------------------------------------------- cam kart ve başlık */
export function Cam({ children, className = '', parlak = false }: { children: ReactNode; className?: string; parlak?: boolean }) {
  return (
    <div
      className={`relative rounded-[28px] border-2 border-[#b9a8ee] ${parlak ? 'ring-4 ring-[#5b3fd6]/30' : ''} ${className}`}
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f6f1ff 100%)', boxShadow: 'inset 0 2px 0 #ffffff, 0 6px 0 #c3b3ee, 0 22px 38px rgba(70,50,140,0.24)' }}
    >
      {children}
    </div>
  )
}
export function BolumBaslik({ no, children }: { no?: number; children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#5a45c4,#35247f)] py-1 pl-1 pr-5 shadow-[inset_0_2px_0_rgba(255,255,255,0.25),0_4px_0_#221658,0_10px_18px_rgba(40,25,110,0.30)]">
      {no !== undefined && <span className="mk-display grid h-9 w-9 place-items-center rounded-full bg-[#ff9a2e] text-[20px] text-white shadow-inner">{no}</span>}
      <span className="mk-display pl-3 text-[clamp(16px,1.8vw,22px)] text-white">{children}</span>
    </div>
  )
}
export const Yazi = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`mk-display text-[#1b2559] ${className}`}>{children}</span>
)

/* ---------------------------------------------------------------- karakterler */
export function Kim({ avatar, size = 120, bust = false, pose = 'idle' }: { avatar: string; size?: number; bust?: boolean; pose?: 'idle' | 'cheer' | 'wave' }) {
  if (avatar === 'findik') return <Mascot pose={pose === 'cheer' ? 'cheer' : pose === 'wave' ? 'wave' : 'idle'} size={size} />
  if (avatar === 'robo') return <Robo pose={pose === 'cheer' ? 'cheer' : 'idle'} size={size} />
  return <Avatar config={{ preset: avatar }} size={size} bust={bust} still={bust} pose={pose} />
}
/** yuvarlak profil rozeti */
export function Rozet({ avatar, size = 44, renk = '#ffd23f' }: { avatar: string; size?: number; renk?: string }) {
  return (
    <span className="relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-b from-[#fff3c9] to-[#ffd6f0]" style={{ width: size, height: size, boxShadow: `0 0 0 3px ${renk}` }}>
      <span className="absolute inset-x-0 top-0 flex justify-center">
        <Kim avatar={avatar} size={size} bust />
      </span>
    </span>
  )
}

/* ---------------------------------------------------------------- cevap butonları */
export const CEVAP_RENK = [
  { bg: 'linear-gradient(180deg,#ff6b6b,#e53935)', alt: '#a8231f', sekil: '▲', harf: 'A' },
  { bg: 'linear-gradient(180deg,#5aa8ff,#2f6fe0)', alt: '#1d4aa8', sekil: '◆', harf: 'B' },
  { bg: 'linear-gradient(180deg,#ffd447,#f5a500)', alt: '#b27400', sekil: '●', harf: 'C' },
  { bg: 'linear-gradient(180deg,#5fe07a,#22a845)', alt: '#157a2f', sekil: '■', harf: 'D' },
]

/* ---------------------------------------------------------------- zaman halkası */
export function useKalan(kalanMs: number, anahtar: string) {
  const [bitis, setBitis] = useState(() => Date.now() + kalanMs)
  const [simdi, setSimdi] = useState(() => Date.now())
  useEffect(() => {
    setBitis(Date.now() + kalanMs)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anahtar])
  useEffect(() => {
    const t = setInterval(() => setSimdi(Date.now()), 100)
    return () => clearInterval(t)
  }, [])
  return Math.max(0, bitis - simdi)
}
export function ZamanHalkasi({ kalan, toplam, size = 84 }: { kalan: number; toplam: number; size?: number }) {
  const oran = toplam ? kalan / toplam : 0
  const sn = Math.ceil(kalan / 1000)
  const r = 42
  const c = 2 * Math.PI * r
  const renk = oran > 0.5 ? '#5fe07a' : oran > 0.25 ? '#ffd447' : '#ff6b6b'
  return (
    <motion.div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} animate={sn <= 5 && sn > 0 ? { scale: [1, 1.08, 1] } : {}} transition={{ duration: 1, repeat: Infinity }} role="timer" aria-label={`${sn} saniye`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r={r + 6} fill="#ffffff" stroke="#b9a8ee" strokeWidth="3" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="#ddd3f5" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={renk} strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - oran)} style={{ transition: 'stroke-dashoffset 0.1s linear, stroke 0.3s' }} />
      </svg>
      <span className="mk-display relative text-[clamp(26px,3vw,36px)] text-[#1b2559]">{sn}</span>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- podyum */
export interface SiraSatir {
  id: string
  ad: string
  avatar: string
  puan: number
}
const PODYUM = [
  { yer: 1, h: 'clamp(92px,15vh,150px)', renk: 'linear-gradient(180deg,#ffe27a,#f5b400)', kenar: '#b57f00' },
  { yer: 0, h: 'clamp(70px,11vh,112px)', renk: 'linear-gradient(180deg,#eef2ff,#aab4cf)', kenar: '#7d88a6' },
  { yer: 2, h: 'clamp(56px,8.5vh,88px)', renk: 'linear-gradient(180deg,#ffc08a,#d9772e)', kenar: '#9c4d14' },
]
export function Podyum({ ilk, benimId }: { ilk: SiraSatir[]; benimId?: string | null }) {
  // sıra: 2. – 1. – 3.
  const duzen = [ilk[1], ilk[0], ilk[2]]
  const stil = [PODYUM[1], PODYUM[0], PODYUM[2]]
  return (
    <div className="flex items-end justify-center gap-[clamp(6px,1.4vw,18px)]">
      {duzen.map((o, i) =>
        o ? (
          <motion.div key={o.id} layout initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: [0.25, 0.5, 0][i] + 0.1, type: 'spring', stiffness: 180, damping: 16 }} className="flex w-[clamp(96px,13vw,150px)] flex-col items-center">
            <div className="relative">
              {i === 1 && (
                <motion.div className="absolute -top-7 left-1/2 z-10 -translate-x-1/2" animate={{ rotate: [-8, 8, -8], y: [0, -4, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                  <Obj name="crown" size={44} />
                </motion.div>
              )}
              <motion.div animate={i === 1 ? { y: [0, -8, 0] } : {}} transition={{ duration: 1.2, repeat: Infinity }}>
                <Rozet avatar={o.avatar} size={i === 1 ? 92 : 74} renk={i === 1 ? '#ffd23f' : i === 0 ? '#dfe6ff' : '#ffb27a'} />
              </motion.div>
            </div>
            <div className={`mt-1 w-full rounded-t-2xl px-1 pt-1 text-center ${o.id === benimId ? 'ring-4 ring-[#5aa8ff]' : ''}`} style={{ background: '#ffffff' }}>
              <div className="mk-display truncate text-[clamp(14px,1.5vw,19px)] text-[#1b2559]">{o.ad}</div>
              <div className="mk-display text-[clamp(13px,1.3vw,17px)] text-[#b7791f]">{o.puan.toLocaleString('tr-TR')} P</div>
            </div>
            <div className="grid w-full place-items-center rounded-b-xl" style={{ height: stil[i].h, background: stil[i].renk, boxShadow: `0 10px 24px rgba(90,80,120,0.14)` }}>
              <span className="mk-display grid h-10 w-10 place-items-center rounded-full border-4 border-white/80 text-[22px] text-white" style={{ background: stil[i].kenar }}>
                {[2, 1, 3][i]}
              </span>
            </div>
          </motion.div>
        ) : (
          <div key={i} className="w-[clamp(96px,13vw,150px)]" />
        ),
      )}
    </div>
  )
}
export function SiraListesi({ list, bas = 4, benimId }: { list: SiraSatir[]; bas?: number; benimId?: string | null }) {
  return (
    <div className="flex flex-col gap-1.5">
      {list.map((o, i) => (
        <motion.div
          key={o.id}
          layout
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className={`flex items-center gap-3 rounded-2xl px-3 py-1.5 ${o.id === benimId ? 'bg-[#d6ecff] ring-2 ring-[#5aa8ff]' : 'bg-[#f1edfb]'}`}
        >
          <span className="mk-display grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#5b3fd6] text-[16px] text-white">{bas + i}</span>
          <Rozet avatar={o.avatar} size={32} renk="rgba(255,255,255,0.5)" />
          <span className="mk-display flex-1 truncate text-[16px] text-[#1b2559]">{o.ad}</span>
          <span className="mk-display text-[16px] text-[#b7791f]">{o.puan.toLocaleString('tr-TR')} P</span>
        </motion.div>
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------- QR */
export function QR({ url, size = 150 }: { url: string; size?: number }) {
  const [src, setSrc] = useState<string | null>(null)
  useEffect(() => {
    let iptal = false
    QRCode.toDataURL(url, { margin: 1, width: size * 2, color: { dark: '#12396b', light: '#ffffff' } })
      .then((d) => !iptal && setSrc(d))
      .catch(() => setSrc(null))
    return () => {
      iptal = true
    }
  }, [url, size])
  return (
    <div className="grid place-items-center rounded-2xl bg-white p-2 shadow-[0_6px_20px_rgba(90,80,120,0.14)]" style={{ width: size + 16, height: size + 16 }}>
      {src ? <img src={src} width={size} height={size} alt="Katılım QR kodu" /> : <Obj name="lock" size={40} />}
    </div>
  )
}

/* ---------------------------------------------------------------- büyük buton */
export function ParlakButon({ children, onClick, renk = 'sari', className = '', disabled, ariaLabel }: { children: ReactNode; onClick?: () => void; renk?: 'sari' | 'yesil' | 'mor' | 'pembe'; className?: string; disabled?: boolean; ariaLabel?: string }) {
  const R = { sari: ['#ffc21a', '#ffc21a', '#d99a00', '#1b2559'], yesil: ['#3fb950', '#3fb950', '#23833a', '#fff'], mor: ['#5b3fd6', '#5b3fd6', '#3a2a8c', '#ffffff'], pembe: ['#ff7aa8', '#ff7aa8', '#c94a78', '#fff'] }[renk]
  return (
    <motion.button
      whileHover={disabled ? {} : { y: -3, scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.96, y: 2 }}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`mk-display inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full px-7 text-[clamp(18px,2vw,24px)] disabled:opacity-50 ${className}`}
      style={{ background: `linear-gradient(180deg, color-mix(in oklab, ${R[0]} 78%, white) 0%, ${R[1]} 62%)`, color: R[3], boxShadow: `inset 0 2px 0 rgba(255,255,255,0.55), 0 5px 0 ${R[2]}, 0 14px 22px color-mix(in oklab, ${R[1]} 38%, transparent)` }}
    >
      {children}
    </motion.button>
  )
}
export function Secenek<T extends string | number>({ deger, secili, onSec, children }: { deger: T; secili: T; onSec: (v: T) => void; children: ReactNode }) {
  const aktif = deger === secili
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={() => onSec(deger)}
      aria-pressed={aktif}
      className={`mk-display flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 px-3 text-[15px] transition-colors sm:min-h-[48px] sm:gap-2 sm:px-4 sm:text-[17px] ${aktif ? 'border-[#3a2a8c] bg-[linear-gradient(180deg,#7a61ea,#5236c9)] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.3),0_4px_0_#33228a]' : 'border-[#b9a8ee] bg-[linear-gradient(180deg,#ffffff,#f1ecfc)] text-[#1b2559] shadow-[0_4px_0_#cdbff0]'}`}
    >
      {children}
    </motion.button>
  )
}
