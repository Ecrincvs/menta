/**
 * Yarışma Modu ortak görsel parçaları — referans: docs/reference/yarisma-mavi-referans.png
 * Açık mavi zemin, beyaz kartlar, lacivert düğmeler; altta mavi dalgalar. Simgeler ikonlar.tsx içinde.
 */
import { motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import QRCode from 'qrcode'
import { Avatar } from '../../characters/Avatar'
import type { CharacterId } from '../../art/artRegistry'
import { Mascot } from '../../characters/Mascot'
import { Robo } from '../../characters/Robo'
import { Obj } from '../../components/ui/Obj'
import { Ikon, type IkonAd } from './ikonlar'

const ZEMIN = 'radial-gradient(70% 45% at 78% 6%, #cfe4ff 0%, rgba(207,228,255,0) 100%), linear-gradient(180deg, #c9e0fd 0%, #e4f0fe 34%, #dcebfe 62%, #e9f3ff 100%)'
export const LACIVERT = 'linear-gradient(180deg,#125aa8,#07397c)'
export const KART_GOLGE = '0 10px 26px rgba(38,96,170,0.16)'

/* ---------------------------------------------------------------- arka plan */
export function Arena({ children }: { children?: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: ZEMIN }}>
      <svg viewBox="0 0 1200 110" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(40px,8vh,84px)] w-full" aria-hidden>
        <path d="M0 24Q150 20 300 72T640 66T900 52T1200 20V110H0Z" fill="#a9d2fb" />
        <path d="M800 110Q960 30 1200 16V110Z" fill="#7fb9f4" />
        <path d="M0 52Q170 40 330 110H0Z" fill="#7fb9f4" />
      </svg>
      {children}
    </div>
  )
}

/* ---------------------------------------------------------------- kart ve başlık */
export function Cam({ children, className = '', parlak = false }: { children: ReactNode; className?: string; parlak?: boolean }) {
  return (
    <div className={`relative rounded-[clamp(24px,2.400vw,34px)] border-2 border-white ${parlak ? 'ring-4 ring-[#ffb41f]/50' : ''} ${className}`} style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f1f7ff 100%)', boxShadow: KART_GOLGE }}>
      {children}
    </div>
  )
}
export function BolumBaslik({ no, ikon, children }: { no?: number; ikon?: IkonAd; children: ReactNode }) {
  return (
    <div className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-full bg-[#d3e7fe] py-1 pl-4 pr-5 text-[#0b2350]">
      {no !== undefined && <span className="mk-display -ml-2.5 grid h-8 w-8 place-items-center rounded-full bg-[#0d4f9e] text-[17px] text-white">{no}</span>}
      {ikon && <Ikon ad={ikon} boy={24} />}
      <span className="mk-display text-[clamp(17px,1.700vw,23px)] leading-tight">{children}</span>
    </div>
  )
}
/** yuvarlak geri / çıkış düğmesi */
export function YuvarlakDugme({ ikon, ad, onClick }: { ikon: IkonAd; ad: string; onClick: () => void }) {
  return (
    <motion.button whileTap={{ scale: 0.9 }} onClick={onClick} aria-label={ad} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-[#0d4f9e] sm:h-14 sm:w-14" style={{ boxShadow: KART_GOLGE }}>
      <Ikon ad={ikon} boy={24} />
    </motion.button>
  )
}
export const Yazi = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`mk-display text-[#0b2350] ${className}`}>{children}</span>
)

/* ---------------------------------------------------------------- karakterler */
export function Kim({ avatar, size = 120, bust = false, pose = 'idle' }: { avatar: string; size?: number; bust?: boolean; pose?: 'idle' | 'cheer' | 'wave' }) {
  if (avatar === 'findik') return <Mascot pose={pose === 'cheer' ? 'cheer' : pose === 'wave' ? 'wave' : 'idle'} size={size} />
  if (avatar === 'robo') return <Robo pose={pose === 'cheer' ? 'cheer' : 'idle'} size={size} />
  const [preset, resim] = avatar.split('|') // yuvarlak rozette profil resmi, boydan görünüşte kaşif
  return <Avatar config={{ preset, resim }} artId={resim || bust ? undefined : (preset as CharacterId)} size={size} bust={bust} still={bust} pose={pose} />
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
  const renk = oran > 0.5 ? '#2f7fd6' : oran > 0.25 ? '#ffb41f' : '#ff8a4c'
  return (
    <motion.div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} animate={sn <= 5 && sn > 0 ? { scale: [1, 1.08, 1] } : {}} transition={{ duration: 1, repeat: Infinity }} role="timer" aria-label={`${sn} saniye`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r={r + 6} fill="#ffffff" stroke="#bcd8f8" strokeWidth="3" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="#dcebff" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={renk} strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - oran)} style={{ transition: 'stroke-dashoffset 0.1s linear, stroke 0.3s' }} />
      </svg>
      <span className="mk-display relative text-[clamp(26px,3vw,36px)] text-[#0b2350]">{sn}</span>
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
  { yer: 0, h: 'clamp(70px,11vh,112px)', renk: 'linear-gradient(180deg,#cfe4fd,#8fbcee)', kenar: '#3f7fc4' },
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
              <div className="mk-display truncate text-[clamp(14px,1.5vw,19px)] text-[#0b2350]">{o.ad}</div>
              <div className="mk-display text-[clamp(13px,1.3vw,17px)] text-[#0d4f9e]">{o.puan.toLocaleString('tr-TR')} P</div>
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
          className={`flex items-center gap-3 rounded-2xl px-3 py-1.5 ${o.id === benimId ? 'bg-[#d6ecff] ring-2 ring-[#5aa8ff]' : 'bg-[#edf5ff]'}`}
        >
          <span className="mk-display grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0d4f9e] text-[16px] text-white">{bas + i}</span>
          <Rozet avatar={o.avatar} size={32} renk="rgba(255,255,255,0.5)" />
          <span className="mk-display flex-1 truncate text-[16px] text-[#0b2350]">{o.ad}</span>
          <span className="mk-display text-[16px] text-[#0d4f9e]">{o.puan.toLocaleString('tr-TR')} P</span>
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

/* ---------------------------------------------------------------- düğmeler */
/** ana: lacivert dolu; ikinci: beyaz, mavi çerçeveli */
export function ParlakButon({ children, onClick, renk = 'ana', className = '', disabled, ariaLabel }: { children: ReactNode; onClick?: () => void; renk?: 'ana' | 'ikinci'; className?: string; disabled?: boolean; ariaLabel?: string }) {
  return (
    <motion.button
      whileHover={disabled ? {} : { y: -2 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`mk-display inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full px-6 text-[clamp(17px,1.700vw,23px)] leading-tight disabled:opacity-50 sm:px-8 ${renk === 'ana' ? 'text-white' : 'border-2 border-[#6ea9e6] bg-white/80 text-[#0d3f82]'} ${className}`}
      style={renk === 'ana' ? { background: LACIVERT, boxShadow: '0 8px 18px rgba(9,62,130,0.28)' } : undefined}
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
      className={`mk-display flex min-h-[46px] items-center gap-2 rounded-full border-2 px-4 text-[15px] transition-colors sm:min-h-[50px] sm:px-5 sm:text-[17px] ${aktif ? 'border-[#07397c] text-white' : 'border-[#bcd8f8] bg-white text-[#0b2350] hover:bg-[#edf5ff]'}`}
      style={aktif ? { background: LACIVERT } : undefined}
    >
      {children}
    </motion.button>
  )
}
