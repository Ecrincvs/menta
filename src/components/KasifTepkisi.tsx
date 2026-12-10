/**
 * Oyun bitince rakip kaşifin kısa tepkisi (hazır cümle; sohbet değildir) ve varsa galibiyet serisi.
 * Her ekranın üstünde, birkaç saniye görünür; dokununca kapanır.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { useGame } from '../state/store'
import { Rozet } from '../screens/yarisma/parcalar'

export function Alev({ size = 22 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2 .8-3.4 2-4.6C9.4 10.6 11 9 12 2Z" fill="#ff7a1a" />
      <path d="M12 10c.6 2 2.4 2.8 2.4 5a2.4 2.4 0 0 1-4.8 0c0-1.6 1.6-2.6 2.4-5Z" fill="#ffd23f" />
    </svg>
  )
}

export function KasifTepkisi() {
  const t = useGame((s) => s.tepki)
  useEffect(() => {
    if (!t) return
    const z = setTimeout(() => useGame.setState({ tepki: null }), 5200)
    return () => clearTimeout(z)
  }, [t])
  return (
    <AnimatePresence>
      {t && (
        <motion.button
          key={t.ad + t.metin}
          onClick={() => useGame.setState({ tepki: null })}
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.9 }}
          className="absolute left-1/2 top-[max(10px,env(safe-area-inset-top))] z-[70] flex w-[min(440px,94vw)] -translate-x-1/2 items-center gap-3 rounded-[22px] border-2 border-[#b9a8ee] bg-white px-3 py-2.5 text-left shadow-[0_14px_34px_rgba(60,40,120,0.22)]"
          role="status"
          aria-live="polite"
        >
          <Rozet avatar={t.avatar} size={48} />
          <span className="flex min-w-0 flex-1 flex-col leading-snug">
            <span className="text-[12px] font-black uppercase tracking-wide text-[#5b3fd6]">{t.ad}</span>
            <span className="text-[15px] font-extrabold text-[#1b2559]">{t.metin}</span>
          </span>
          {t.seri >= 2 && (
            <span className="flex shrink-0 flex-col items-center rounded-[14px] bg-[#fff0d8] px-2 py-1 leading-none" aria-label={`${t.seri} galibiyet serisi`}>
              <Alev size={22 + Math.min(t.seri, 6) * 2} />
              <span className="mk-display text-[15px] text-[#b84a00]">{t.seri} seri</span>
            </span>
          )}
        </motion.button>
      )}
    </AnimatePresence>
  )
}
