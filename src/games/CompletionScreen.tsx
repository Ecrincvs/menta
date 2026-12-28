import { sureDolduysaDon } from '../state/sureKilidi'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Confetti } from '../components/fx/Confetti'
import { Obj } from '../components/ui/Obj'
import { Medal } from '../components/Medal'
import type { GameMeta } from '../content/types'
import type { GameResultSummary } from './useRoundEngine'
import { useGame } from '../state/store'
import { badgeById, type Badge } from '../rewards/badges'
import { sfx } from '../audio/sfx'
import { speak } from '../audio/speech'

const STAR_PATH = 'M12 1.5 L14.9 8.6 L22.5 9.2 L16.7 14.1 L18.5 21.6 L12 17.6 L5.5 21.6 L7.3 14.1 L1.5 9.2 L9.1 8.6 Z'
const INK = '#1b2559'

/**
 * GÖREV TAMAMLANDI — ana sayfa stilinde tek kart: başlık bandı, sırayla dolan yıldızlar, sonuç halkası + ödül kutuları,
 * (varsa) yeni rozet satırı ve iki buton. Yanlarda karakter yok; yeni rozet üstte ayrı bildirimle değil kartın içinde gösterilir.
 */
export function CompletionScreen({ result, meta, onReplay }: { result: GameResultSummary; meta: GameMeta; onReplay: () => void }) {
  const back = useGame((st) => st.back)
  const line =
    result.stars === 3
      ? 'Muhteşem! Üç yıldızın hepsini topladın!'
      : result.stars === 2
        ? 'Çok iyi gidiyorsun! Bir dahakine üç yıldız senin!'
        : 'Tekrar oynarsan daha da güçleneceksin!'
  const levelUp = result.levelAfter > result.levelBefore
  const oran = result.total ? result.correctFirstTry / result.total : 0

  // bu oyunla kazanılan rozetler: üstteki bildirim kartın başlığını kapatmasın diye kuyruğu buraya al
  const [rozetler, setRozetler] = useState<Badge[]>([])
  useEffect(() => {
    const q = useGame.getState().badgeQueue
    if (!q.length) return
    setRozetler(q.map((id) => badgeById(id)).filter((b): b is Badge => !!b))
    useGame.setState({ badgeQueue: [] })
  }, [])

  useEffect(() => {
    sfx('zafer')
    const timers = [1, 2, 3].map((k) => setTimeout(() => k <= result.stars && sfx('star'), 500 + k * 340))
    timers.push(setTimeout(() => sfx('coin'), 2300))
    const s = setTimeout(() => speak(`Görevi tamamladın! ${line}${levelUp ? ' Seviye atladın!' : ''}`), 2100)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(s)
    }
  }, [result.stars, line, levelUp])

  const R = 34
  const C = 2 * Math.PI * R

  return (
    <motion.div
      className="absolute inset-0 z-50 grid place-items-center overflow-y-auto overflow-x-hidden p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-label="Görevi tamamladın"
      style={{ background: 'rgba(251,243,234,0.93)', backdropFilter: 'blur(6px)', color: INK }}
    >
      {/* yumuşak pastel lekeler */}
      <div className="pointer-events-none absolute -left-[6%] top-[4%] h-[42%] w-[36%] rounded-full bg-[#e6defb] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -right-[6%] top-[28%] h-[44%] w-[34%] rounded-full bg-[#d6ecff] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-[10%] left-[24%] h-[38%] w-[46%] rounded-full bg-[#fff0c4] opacity-70 blur-3xl" />
      <Confetti count={36} />

      <motion.div
        className="relative my-auto w-[min(600px,100%)] overflow-hidden rounded-[34px] border-2 border-white bg-[#fffaf4] shadow-[0_24px_60px_rgba(90,70,140,0.18)]"
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      >
        {/* başlık bandı */}
        <div className="relative flex flex-col items-center px-5 pb-[58px] pt-6" style={{ background: 'linear-gradient(180deg,#e9e1fd 0%,#f4eefe 100%)' }}>
          <span className="rounded-full bg-white/80 px-3 py-0.5 text-[13px] font-extrabold" style={{ color: '#5b3fd6' }}>
            {meta.title}
          </span>
          <h2 className="mk-display mt-1 text-center text-[clamp(28px,4vw,42px)] leading-tight">Görevi Tamamladın!</h2>
          <svg className="absolute inset-x-0 bottom-0 h-7 w-full" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden>
            <path d="M0 10 C 25 0, 75 0, 100 10 Z" fill="#fffaf4" />
          </svg>
        </div>

        {/* yıldızlar: bandın üstüne taşar */}
        <div className="relative -mt-[58px] flex items-end justify-center gap-[clamp(6px,2vw,16px)]" aria-label={`${result.stars} yıldız`}>
          {[1, 2, 3].map((k) => {
            const on = k <= result.stars
            const boy = k === 2 ? 'clamp(84px,13vw,112px)' : 'clamp(66px,10vw,88px)'
            return (
              <motion.span
                key={k}
                className="grid place-items-center rounded-full border-[4px] border-white bg-[#fffaf4] shadow-[0_10px_22px_rgba(90,70,140,0.14)]"
                style={{ width: boy, height: boy, marginBottom: k === 2 ? 12 : 0 }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.25 + k * 0.34, type: 'spring', stiffness: 320, damping: 14 }}
              >
                <svg viewBox="0 0 24 24" width="68%" height="68%" aria-hidden>
                  <path d={STAR_PATH} fill={on ? '#ffc93c' : '#e6e1ee'} stroke={on ? '#f0a400' : '#d6cfe4'} strokeWidth="1.1" strokeLinejoin="round" />
                  {on && <path d="M8.2 7.6 Q 9.4 5.6 11 5.9" stroke="#fff" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.85" />}
                </svg>
              </motion.span>
            )
          })}
        </div>

        <div className="flex flex-col items-center gap-4 px-[clamp(14px,3vw,28px)] pb-6 pt-3">
          <p className="mk-display text-center text-[clamp(18px,2.2vw,23px)] leading-snug">{line}</p>

          {/* sonuç kutuları */}
          <div className="grid w-full grid-cols-3 gap-[clamp(8px,1.4vw,14px)]">
            <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.5 }} className="flex flex-col items-center gap-1 rounded-[22px] bg-[#e3f5d6] px-2 py-3">
              <span className="relative grid h-[68px] w-[68px] place-items-center">
                <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90" aria-hidden>
                  <circle cx="40" cy="40" r={R} fill="none" stroke="#ffffff" strokeWidth="8" />
                  <motion.circle cx="40" cy="40" r={R} fill="none" stroke="#3fb24a" strokeWidth="8" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - oran) }} transition={{ delay: 1.6, duration: 0.9, ease: 'easeOut' }} />
                </svg>
                <span className="mk-display relative text-[19px] leading-none">
                  {result.correctFirstTry}/{result.total}
                </span>
              </span>
              <span className="text-center text-[13px] font-extrabold leading-tight" style={{ color: '#2d6a2f' }}>
                İlk denemede doğru
              </span>
            </motion.div>
            <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.7 }} className="flex flex-col items-center justify-center gap-1 rounded-[22px] bg-[#fde3ec] px-2 py-3">
              <Obj name="flower" size={46} shadow={false} />
              <span className="mk-display text-[26px] leading-none">+{result.coins}</span>
              <span className="text-[13px] font-extrabold" style={{ color: '#a2325c' }}>
                Çiçek
              </span>
            </motion.div>
            <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.9 }} className="flex flex-col items-center justify-center gap-1 rounded-[22px] bg-[#fff0c4] px-2 py-3">
              <Obj name="glowstar" size={46} shadow={false} />
              <span className="mk-display text-[26px] leading-none">+{result.xp}</span>
              <span className="text-[13px] font-extrabold" style={{ color: '#8a5a00' }}>
                Deneyim puanı
              </span>
            </motion.div>
          </div>

          {levelUp && (
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2.1 }} className="flex items-center gap-2 rounded-full bg-[#e6defb] py-1.5 pl-2 pr-4" style={{ color: '#3a2a8c' }}>
              <Obj name="trophy" size={30} shadow={false} />
              <span className="mk-display text-[17px]">Zorluk seviyesi {result.levelAfter} oldu!</span>
            </motion.div>
          )}

          {rozetler.map((b, i) => (
            <motion.div key={b.id} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 2.2 + i * 0.2 }} className="flex w-full items-center gap-3 rounded-[22px] border-2 border-[#e6defb] bg-white px-3 py-2">
              <Medal icon={b.icon} tier={b.tier} earned size={52} />
              <span className="flex min-w-0 flex-1 flex-col leading-tight">
                <span className="text-[12px] font-black uppercase tracking-wide" style={{ color: '#5b3fd6' }}>
                  Yeni rozet
                </span>
                <span className="mk-display truncate text-[20px]">{b.title}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#fde3ec] py-1 pl-1.5 pr-3">
                <Obj name="flower" size={24} shadow={false} />
                <span className="mk-display text-[16px]">+{b.reward}</span>
              </span>
            </motion.div>
          ))}

          <div className="mt-1 grid w-full grid-cols-2 gap-3">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                sfx('tap')
                if (!sureDolduysaDon()) onReplay()
              }}
              aria-label="Tekrar oyna"
              className="mk-display flex min-h-[64px] items-center justify-center gap-2 rounded-full border-2 border-[#d9cdf6] bg-white text-[clamp(18px,2.2vw,24px)]"
              style={{ color: '#3a2a8c' }}
            >
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
                <path d="M19 12a7 7 0 1 1-2.300-5.200M19 4v4h-4" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Tekrar Oyna
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                sfx('tap')
                back()
              }}
              aria-label="Devam et"
              className="mk-display flex min-h-[64px] items-center justify-center gap-2 rounded-full bg-[#4fbf3a] text-[clamp(18px,2.2vw,24px)] text-white shadow-[0_10px_22px_rgba(79,191,58,0.32)]"
            >
              Devam Et
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
                <path d="M5 12 H18 M12 6 L18 12 L12 18" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
