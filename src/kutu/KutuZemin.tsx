/** Soru Kutusu tasarım parçaları (referans: docs/reference/soru-kutusu-referans.png) */
import type { CSSProperties, ReactNode } from 'react'

export const KUTU = { ink: '#2a1259', baslik: '#4b1489', soft: '#7a70a6', mor: 'linear-gradient(180deg,#8348de,#6a33d0)', panel: 'linear-gradient(100deg,#e2d9fb 0%,#ede6fd 45%,#e8defc 100%)', kenar: '#d5ccf7' }

/** kesilmiş görseller: scripts/art/kutu-kirp.py */
export const KutuResmi = ({ ad, className = '', style }: { ad: 'tilki' | 'kutu' | 'kup' | 'kitaplar'; className?: string; style?: CSSProperties }) => (
  <img src={`/assets/art/kutu/${ad}.webp`} alt="" draggable={false} className={`pointer-events-none select-none object-contain ${className}`} style={style} />
)

/** sarı ışıltı çizgileri */
export const Isilti = ({ className = '', style }: { className?: string; style?: CSSProperties }) => (
  <svg viewBox="0 0 40 40" aria-hidden className={`pointer-events-none absolute ${className}`} style={style}>
    <path d="M10 6 L14 18 M34 16 L20 25" stroke="#ffbf1f" strokeWidth="6.5" strokeLinecap="round" />
  </svg>
)

/** lavanta gökyüzü, köşelerde bulutlar, altta yeşil tepeler */
export function KutuZemin({ children }: { children?: ReactNode }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(180deg,#f9f7fd,#f5f3fb 60%,#efecfb)' }}>
      <svg aria-hidden viewBox="0 0 150 110" className="absolute left-0 top-0 w-[clamp(80px,9vw,150px)]"><path d="M0 0H96Q116 22 107 54Q150 52 148 84Q144 112 104 108Q48 104 0 66Z" fill="#e9e3fe" /></svg>
      <svg aria-hidden viewBox="0 0 195 140" className="absolute right-0 top-[3%] w-[clamp(90px,11vw,195px)]"><path d="M195 4Q150-8 116 20Q78 40 74 84Q14 92 2 118Q0 138 36 137Q120 136 195 116Z" fill="#e9e3fe" /></svg>
      <svg aria-hidden viewBox="0 0 320 145" className="absolute bottom-0 left-0 w-[clamp(140px,18vw,320px)]">
        <ellipse cx="52" cy="36" rx="27" ry="35" fill="#8cbd88" /><ellipse cx="90" cy="68" rx="28" ry="18" fill="#9cc78f" /><path d="M52 24V100M52 62L38 46" stroke="#74a873" strokeWidth="3" strokeLinecap="round" />
        <path d="M70 145Q90 84 150 94Q184 100 186 118Q240 118 260 145Z" fill="#cfe8ac" /><path d="M0 26Q52 58 92 100Q180 134 320 145H0Z" fill="#b5da96" />
      </svg>
      <svg aria-hidden viewBox="0 0 320 145" className="absolute bottom-0 right-0 w-[clamp(140px,18vw,320px)]">
        <path d="M320 0Q246 12 226 72Q190 72 190 98Q100 112 70 145H320Z" fill="#c6e3a0" /><path d="M0 145Q90 112 190 145Z" fill="#b5da96" />
        <path d="M236 145Q214 112 246 104Q262 104 270 120Q264 82 292 88Q306 94 306 108L320 92V145Z" fill="#8cbd88" /><path d="M290 145V106M262 145L250 118" stroke="#74a873" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {children}
    </div>
  )
}
