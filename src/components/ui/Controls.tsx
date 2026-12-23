import { motion, type HTMLMotionProps } from 'framer-motion'
import type { CSSProperties, ReactNode } from 'react'
import { sfx } from '../../audio/sfx'
import { useGame } from '../../state/store'
import { Obj } from './Obj'

type Color = 'green' | 'orange' | 'turquoise' | 'purple' | 'yellow' | 'red' | 'sky'

const COLORS: Record<Color, [string, string]> = {
  green: ['var(--mk-green)', 'var(--mk-green-dark)'],
  orange: ['var(--mk-orange)', 'var(--mk-orange-dark)'],
  turquoise: ['var(--mk-turquoise)', 'var(--mk-turquoise-dark)'],
  purple: ['var(--mk-purple)', 'var(--mk-purple-dark)'],
  yellow: ['var(--mk-yellow)', 'var(--mk-yellow-dark)'],
  red: ['var(--mk-red)', 'var(--mk-red-dark)'],
  sky: ['var(--mk-sky)', 'var(--mk-sky-dark)'],
}

export function CandyButton({
  color = 'green',
  children,
  className = '',
  style,
  onClick,
  ...rest
}: { color?: Color; children: ReactNode } & HTMLMotionProps<'button'>) {
  const [c, d] = COLORS[color]
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`mk-candy ${className}`}
      style={{ ['--c' as string]: c, ['--c-dark' as string]: d, ...(style as CSSProperties) }}
      onClick={(e) => {
        sfx('tap')
        onClick?.(e)
      }}
      {...rest}
    >
      {children}
    </motion.button>
  )
}

/** Sol üstteki beyaz yuvarlak geri butonu (mor ok) — her ekranda aynı yerde */
export function BackButton({ onClick, label = 'Geri' }: { onClick?: () => void; label?: string }) {
  const back = useGame((s) => s.back)
  return (
    <motion.button
      aria-label={label}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      onClick={() => {
        sfx('tap')
        ;(onClick ?? back)()
      }}
      className="grid shrink-0 place-items-center rounded-full border-2 border-white bg-[#f3eefe] shadow-[0_8px_20px_rgba(90,70,160,0.16)]"
      style={{ width: 'clamp(54px, 6vw, 68px)', height: 'clamp(54px, 6vw, 68px)' }}
    >
      <svg viewBox="0 0 40 40" width="56%" height="56%" aria-hidden>
        <path d="M22 10 L 12 20 L 22 30" stroke="#6a45e0" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 20 L 30 20" stroke="#6a45e0" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </motion.button>
  )
}

/** Yuvarlak ikon butonu (ayarlar, ses vb.) */
export function RoundIconButton({
  label,
  onClick,
  children,
  color = 'sky',
  size = 64,
}: {
  label: string
  onClick: () => void
  children: ReactNode
  color?: Color
  size?: number
}) {
  const [c, d] = COLORS[color]
  return (
    <motion.button
      aria-label={label}
      title={label}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => {
        sfx('tap')
        onClick()
      }}
      className="grid shrink-0 place-items-center rounded-full border-2 border-white bg-[var(--mk-cream)] shadow-[0_8px_20px_rgba(60,60,90,0.12)]"
      data-renk={c && d ? color : undefined}
      style={{ width: size, height: size }}
    >
      {children}
    </motion.button>
  )
}

/** Ekran başlığı plakası: beyaz hap içinde ikon + lacivert başlık (eski ahşap tabelanın yerine) */
export function WoodSign({ children, icon, color }: { children: ReactNode; icon?: string; color?: string }) {
  return (
    <motion.div initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }} className="relative flex min-w-0 max-w-full items-center">
      <div className="mk-wood relative flex min-w-0 max-w-full items-center gap-2.5 rounded-full py-1.5 pl-3 pr-4 sm:pr-8">
        {icon && (
          <span className="grid h-[clamp(40px,4.4vw,54px)] w-[clamp(40px,4.4vw,54px)] shrink-0 place-items-center rounded-full max-[359px]:hidden" style={{ background: color ? `color-mix(in oklab, ${color} 22%, white)` : 'var(--mk-lilac)' }}>
            <Obj name={icon} size={'68%'} shadow={false} />
          </span>
        )}
        <h1 className={`mk-title min-w-0 text-[clamp(17px,3vw,38px)] ${icon ? 'max-sm:line-clamp-3 max-sm:text-center max-sm:text-[clamp(15px,4.2vw,20px)] max-sm:leading-[1.1] sm:truncate' : 'truncate'}`}>{children}</h1>
      </div>
    </motion.div>
  )
}

export function Hearts({ count, max = 3 }: { count: number; max?: number }) {
  return (
    <div className="mk-card flex shrink-0 items-center gap-0.5 rounded-full px-2 py-1 sm:gap-1 sm:px-3 sm:py-1.5" aria-label={`${count} can`}>
      {Array.from({ length: max }).map((_, i) => (
        <motion.div
          key={i}
          animate={i < count ? { scale: [1, 1.15, 1], opacity: 1, filter: 'grayscale(0)' } : { scale: 0.85, opacity: 0.4, filter: 'grayscale(1)' }}
          transition={{ duration: 0.4 }}
        >
          <Obj name="heart" size={'clamp(22px,6vw,34px)'} shadow={false} />
        </motion.div>
      ))}
    </div>
  )
}

export function Pill({ icon, value, label }: { icon: string; value: ReactNode; label: string }) {
  return (
    <div className="mk-card flex items-center gap-1.5 rounded-full py-1 pl-1.5 pr-4" aria-label={label}>
      <Obj name={icon} size={36} shadow={false} />
      <span className="mk-display text-[clamp(18px,2vw,24px)] leading-none text-ink">{value}</span>
    </div>
  )
}
