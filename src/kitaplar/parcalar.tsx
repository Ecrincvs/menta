/**
 * MENTABOOKS — ortak görsel parçalar: kitap kapağı, kitap kartı, çizimler ve güvenli dış bağlantı.
 * Renkler panelin mor-lila / krem paletidir.
 */
import { motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { Obj } from '../components/ui/Obj'
import { Modal } from '../components/SettingsDialog'
import { ParentGate } from '../components/VeliKapisi'
import { sfx } from '../audio/sfx'
import { useGame } from '../state/store'
import { dersAd, turAd, type Ders, type Kitap } from './tipler'
import { gorselAdresi } from './veri'

export const INK = '#1b2559'
export const SOFT = '#5b6486'
export const MOR = '#5b3fd6'

const DERS_RENK: Record<Ders, [string, string, string]> = {
  matematik: ['#ffe9c7', '#ffb347', '#b35c00'],
  turkce: ['#fddbdd', '#f47c8a', '#a11d33'],
  fen: ['#d9f3b8', '#6fc24a', '#2d6a2f'],
  hayat: ['#d6ecff', '#5aa2ee', '#14457f'],
  ingilizce: ['#eddfff', '#9a78ee', '#3a2a8c'],
}

/** Kapak görseli; yoksa dersin renginde, başlığı yazan çizim kapak */
export function KitapKapagi({ kitap, className = '' }: { kitap: Pick<Kitap, 'baslik' | 'ders' | 'sinif' | 'kapak' | 'tur'>; className?: string }) {
  const adres = gorselAdresi(kitap.kapak)
  const [bozuk, setBozuk] = useState(false)
  useEffect(() => setBozuk(false), [adres])
  const [acik, koyu, yazi] = DERS_RENK[kitap.ders]
  return (
    <span className={`relative block aspect-[3/4] shrink-0 overflow-hidden rounded-[10px] shadow-[0_8px_16px_rgba(60,40,120,0.22)] ${className}`} style={{ background: acik }}>
      {adres && !bozuk ? (
        <img src={adres} alt="" loading="lazy" draggable={false} onError={() => setBozuk(true)} className="h-full w-full object-cover" />
      ) : (
        <span className="flex h-full w-full flex-col items-center justify-between p-[8%] text-center" style={{ background: `linear-gradient(160deg, ${acik} 0%, #fff 130%)` }} aria-hidden>
          <span className="mk-display w-full break-words text-[clamp(10px,0.95em,15px)] leading-[1.05]" style={{ color: yazi }}>
            {kitap.baslik}
          </span>
          <span className="h-[34%] w-[62%] rounded-[30%]" style={{ background: koyu, opacity: 0.55 }} />
          <span className="rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-black" style={{ color: yazi }}>
            {kitap.sinif}. Sınıf
          </span>
        </span>
      )}
      {/* cilt çizgisi */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-[6%] bg-black/10" />
    </span>
  )
}

export const SinifCip = ({ sinif }: { sinif: number }) => <span className="whitespace-nowrap rounded-full bg-[#ece6fb] px-2.5 py-0.5 text-[12px] font-extrabold text-[#3a2a8c]">{sinif}. Sınıf</span>

/** Kitap kartı: kapak, ad, öğretmen (mağaza) ve sınıf. Dokununca kitap sayfası açılır. */
export function KitapKarti({ kitap, sponsorlu, yatay = true }: { kitap: Kitap; sponsorlu?: boolean; yatay?: boolean }) {
  const go = useGame((s) => s.go)
  return (
    <motion.button
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => {
        sfx('tap')
        go({ name: 'kitap', id: kitap.id })
      }}
      aria-label={`${kitap.baslik}, ${kitap.magazalar?.ad ?? 'öğretmen mağazası'}, ${kitap.sinif}. sınıf${sponsorlu ? ', sponsorlu' : ''}`}
      className={`relative flex min-w-0 gap-3 rounded-[22px] border-2 border-[#eee8fb] bg-white p-3 text-left shadow-[0_8px_20px_rgba(70,50,140,0.08)] ${yatay ? 'items-center' : 'flex-col'}`}
    >
      <KitapKapagi kitap={kitap} className={yatay ? 'w-[clamp(64px,22%,96px)]' : 'w-full'} />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        {sponsorlu && <span className="self-start rounded-full bg-[#fff0c4] px-2 py-0.5 text-[10.5px] font-black uppercase tracking-wide text-[#8a5a00]">Sponsorlu</span>}
        <span className="mk-display text-[clamp(15px,1.25vw,18px)] leading-tight [overflow-wrap:anywhere]" style={{ color: INK }}>
          {kitap.baslik}
        </span>
        <span className="truncate text-[13px] font-bold" style={{ color: SOFT }}>
          {kitap.magazalar?.ad ?? turAd(kitap.tur)}
        </span>
        <span className="flex flex-wrap items-center gap-1.5">
          <SinifCip sinif={kitap.sinif} />
          <span className="text-[11.5px] font-extrabold" style={{ color: SOFT }}>
            {dersAd(kitap.ders)}
          </span>
        </span>
      </span>
    </motion.button>
  )
}

/** Üst üste üç kitap (çizim) */
export function KitapYigini({ className = '' }: { className?: string }) {
  const kitap = (y: number, renk: string, koyu: string, x: number) => (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="150" height="34" rx="9" fill={renk} />
      <rect x="10" y="6" width="134" height="22" rx="5" fill="#fffaf0" />
      <rect x="0" y="0" width="150" height="9" rx="4.5" fill={koyu} />
      <rect x="0" y="25" width="150" height="9" rx="4.5" fill={koyu} />
      <rect x="0" y="0" width="22" height="34" rx="9" fill={koyu} />
    </g>
  )
  return (
    <svg viewBox="0 0 220 150" className={className} aria-hidden>
      <ellipse cx="110" cy="134" rx="96" ry="12" fill="#d9cdfa" opacity="0.7" />
      <path d="M22 132 q-10 -30 14 -40 q-2 22 6 40Z M198 132 q10 -30 -14 -40 q2 22 -6 40Z" fill="#6fc24a" />
      <path d="M40 132 q-4 -22 12 -30 q0 16 4 30Z M180 132 q4 -22 -12 -30 q0 16 -4 30Z" fill="#8fd866" />
      {kitap(96, '#5aa2ee', '#3d7fd0', 34)}
      {kitap(62, '#ffc247', '#eba31c', 44)}
      {kitap(28, '#9a78ee', '#7a56d6', 30)}
      <path d="M186 20 l10 -12 M196 34 l14 -4 M176 12 l2 -12" stroke="#ffc93c" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
/** Küçük mağaza (çizim) */
export function MagazaCizimi({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden>
      <ellipse cx="100" cy="136" rx="92" ry="11" fill="#d9cdfa" opacity="0.7" />
      <circle cx="26" cy="118" r="20" fill="#8fd866" />
      <circle cx="176" cy="120" r="18" fill="#8fd866" />
      <rect x="40" y="70" width="120" height="64" rx="6" fill="#fff3d6" stroke="#e6c98d" strokeWidth="3" />
      <rect x="88" y="92" width="26" height="42" rx="4" fill="#ffc247" stroke="#d99a16" strokeWidth="3" />
      <rect x="52" y="90" width="26" height="24" rx="3" fill="#cfe8ff" stroke="#8fc0ee" strokeWidth="3" />
      <rect x="124" y="90" width="26" height="24" rx="3" fill="#cfe8ff" stroke="#8fc0ee" strokeWidth="3" />
      <path d="M32 50 h136 l10 26 h-156Z" fill="#9a78ee" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${22 + i * 26} 76 a13 13 0 0 0 26 0Z`} fill={i % 2 ? '#fff' : '#7a56d6'} />
      ))}
      <rect x="78" y="22" width="44" height="30" rx="8" fill="#7a56d6" />
      <path d="M100 30 q-10 2 -10 12 q10 0 10 -4 q0 4 10 4 q0 -10 -10 -12Z" fill="#b9f28a" />
    </svg>
  )
}

/**
 * Uygulamanın dışına çıkan bağlantı (satın alma, sosyal medya). Öğrenci hesabında ebeveyn kapısından
 * geçmeden açılmaz; öğretmen hesabında doğrudan açılır. Bağlantı her zaman yeni sekmede, geri bağlantısız açılır.
 */
export function DisBaglanti({ url, children, className = '', ariaLabel }: { url: string; children: ReactNode; className?: string; ariaLabel?: string }) {
  const rol = useGame((s) => s.rol)
  const [kapi, setKapi] = useState(false)
  const ac = () => {
    if (/^https:\/\//i.test(url)) window.open(url, '_blank', 'noopener,noreferrer')
  }
  return (
    <>
      <button
        type="button"
        aria-label={ariaLabel}
        onClick={() => {
          sfx('tap')
          if (rol === 'ogretmen') ac()
          else setKapi(true)
        }}
        className={className}
      >
        {children}
      </button>
      {kapi && (
        <Modal onClose={() => setKapi(false)} label="Ebeveyn kontrolü">
          <p className="mb-2 text-center text-[14px] font-bold" style={{ color: SOFT }}>
            Bu bağlantı MentaDers’in dışındaki bir siteyi açar. Devam etmek için bir yetişkin gerekir.
          </p>
          <ParentGate
            onPass={() => {
              setKapi(false)
              ac()
            }}
            onCancel={() => setKapi(false)}
          />
        </Modal>
      )}
    </>
  )
}

export function Durum({ ikon = 'books', baslik, children }: { ikon?: string; baslik: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[22px] bg-[#f8f5fe] px-4 py-8 text-center" role="status">
      <Obj name={ikon} size={56} shadow={false} />
      <p className="mk-display text-[19px]" style={{ color: INK }}>
        {baslik}
      </p>
      {children && <p className="max-w-[460px] text-[14px] font-bold leading-snug" style={{ color: SOFT }}>{children}</p>}
    </div>
  )
}
export const Yukleniyor = () => (
  <div className="grid place-items-center py-10" role="status" aria-label="Yükleniyor">
    <span className="h-9 w-9 animate-spin rounded-full border-4 border-[#dccff5] border-t-[#5b3fd6]" />
  </div>
)
