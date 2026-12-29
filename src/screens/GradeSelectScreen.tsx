/**
 * SINIF SEÇİMİ — giriş sayfasıyla aynı sade görünüm: lila-mavi geçiş, logo, başlık ve dört beyaz kart.
 * Arka plan resmi ve maskot yoktur; her şey tek ekrana sığar (telefonda 2×2, geniş ekranda yan yana 4).
 */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { BackButton } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import { Logo } from '../components/Logo'
import { GRADES } from '../content/grades'
import { subjectOpenFor } from '../content/subjects'
import type { Grade } from '../content/types'
import { useGame } from '../state/store'
import { sfx } from '../audio/sfx'

const INK = '#1f1a4d'
const SOFT = '#3f416e'
const MOR = '#6a4fd8'

export function GradeSelectScreen() {
  const { grade: current, setGrade, go, history, nickname, rol } = useGame()
  const ogretmen = rol === 'ogretmen'
  const sonra = useGame((s) => (s.screen.name === 'grade' ? s.screen.sonra : undefined))
  const ders = useGame((s) => (s.screen.name === 'grade' ? s.screen.ders : undefined))
  const [picked, setPicked] = useState<Grade | null>(null)

  const choose = (g: Grade) => {
    if (picked) return
    sfx('star')
    setPicked(g)
    setGrade(g)
    const ac = async () => {
      if (!ders || !subjectOpenFor(ders, g)) return go(sonra ?? { name: 'panel' })
      go((await import('../content/yollar')).dersGirisi(ders, g))
    }
    setTimeout(() => void ac(), 700)
  }

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[linear-gradient(180deg,#b6cbfd_0%,#d3d8fd_26%,#e9e0fb_55%,#f6f0fd_100%)]" style={{ color: INK }}>
      <header className="flex shrink-0 items-center gap-3 px-[clamp(14px,3vw,36px)] pt-[clamp(12px,2.4vh,26px)]">
        {history.length > 0 && <BackButton />}
        <div className="flex w-max items-center rounded-full border-[1.5px] border-white/80 bg-white/60 py-1.5 pl-3 pr-5 shadow-[0_6px_18px_rgba(80,60,150,0.10)]" style={{ fontSize: 'clamp(20px,2.2vw,30px)' }}>
          <Logo size="ham" />
        </div>
      </header>

      <main className="mx-auto flex min-h-0 w-full max-w-[1120px] flex-1 flex-col justify-center-safe overflow-y-auto gap-[clamp(14px,3.2vh,38px)] px-[clamp(14px,3vw,36px)] pb-[clamp(14px,3vh,34px)]">
        <div className="text-center">
          <p className="text-[clamp(14px,1.5vw,18px)] font-semibold" style={{ color: MOR }}>
            Hoş geldin{nickname ? `, ${nickname}` : ''}!
          </p>
          <h1 className="mk-display text-[clamp(30px,4.6vw,54px)] leading-[1.08]">{ogretmen ? 'Kaçıncı sınıfı okutuyorsun?' : 'Kaçıncı sınıftasın?'}</h1>
          <p className="mx-auto mt-1 max-w-[520px] text-[clamp(14px,1.5vw,18px)] font-medium leading-snug" style={{ color: SOFT }}>
            {ogretmen ? 'Dersler ve testler bu sınıfa göre açılır. Öğrencilerin için sınıfı sonraki sayfada açacaksın.' : 'Derslerin ve etkinliklerin sınıfına göre hazırlanır. İstediğin zaman değiştirebilirsin.'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-[clamp(10px,1.8vw,24px)] md:grid-cols-4" role="group" aria-label="Sınıf seçimi">
          {GRADES.map((g, i) => {
            const secili = picked === g.grade
            const simdiki = current === g.grade && !picked
            return (
              <motion.button
                key={g.grade}
                aria-label={`${g.label}${simdiki ? ' (şu anki sınıfın)' : ''}`}
                aria-pressed={secili || simdiki}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: picked && !secili ? 0.45 : 1, scale: secili ? 1.04 : 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22, delay: picked ? 0 : 0.05 + i * 0.06 }}
                whileHover={picked ? {} : { y: -6 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => choose(g.grade)}
                className="relative flex flex-col items-center rounded-[clamp(20px,2.2vw,30px)] bg-white px-3 pb-[clamp(12px,2.2vh,22px)] pt-[clamp(14px,2.6vh,28px)] text-center shadow-[0_14px_34px_rgba(80,60,150,0.14)] transition-shadow"
                style={{ border: `2.5px solid ${secili || simdiki ? g.colorDark : '#ffffff'}`, boxShadow: secili || simdiki ? `0 0 0 4px color-mix(in oklab, ${g.color} 35%, white), 0 14px 34px rgba(80,60,150,0.16)` : undefined }}
              >
                {simdiki && (
                  <span className="absolute right-2.5 top-2.5 rounded-full px-2 py-0.5 text-[11px] font-bold text-white" style={{ background: g.colorDark }}>
                    Sınıfın
                  </span>
                )}
                <span className="grid aspect-square w-[clamp(64px,13vh,124px)] place-items-center rounded-full" style={{ background: `color-mix(in oklab, ${g.color} 20%, white)` }}>
                  <Obj name={g.icon} size={'62%'} shadow={false} />
                </span>
                <span className="mk-display mt-[clamp(8px,1.6vh,16px)] text-[clamp(22px,2.7vw,34px)] leading-none" style={{ color: g.colorDark }}>
                  {g.label}
                </span>
                <span className="mt-1.5 text-[clamp(12px,1.25vw,15px)] font-semibold" style={{ color: SOFT }}>
                  {g.world}
                </span>
                <span className="mk-display mt-[clamp(8px,1.6vh,16px)] w-full rounded-full py-[clamp(6px,1vh,10px)] text-[clamp(13px,1.3vw,16px)] text-white" style={{ background: secili ? g.colorDark : MOR }} aria-hidden>
                  {secili ? 'Seçildi ✓' : 'Seç'}
                </span>
              </motion.button>
            )
          })}
        </div>
      </main>
    </div>
  )
}
