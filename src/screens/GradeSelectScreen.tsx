import { motion } from 'framer-motion'
import { useState } from 'react'
import { Backdrop } from '../components/Backdrop'
import { BackButton, WoodSign } from '../components/ui/Controls'
import { SpeechBubble } from '../components/ui/SpeechBubble'
import { Obj } from '../components/ui/Obj'
import { Mascot } from '../characters/Mascot'
import { GRADES } from '../content/grades'
import type { Grade } from '../content/types'
import { useGame } from '../state/store'
import { sfx } from '../audio/sfx'
import { speak } from '../audio/speech'
import { StarBurst } from '../components/fx/Confetti'

export function GradeSelectScreen() {
  const { grade: current, setGrade, go, history } = useGame()
  const [picked, setPicked] = useState<Grade | null>(null)

  const choose = (g: Grade) => {
    if (picked) return
    sfx('star')
    setPicked(g)
    setGrade(g)
    const meta = GRADES.find((x) => x.grade === g)!
    speak(`Harika! ${g}. sınıf, ${meta.world} seni bekliyor!`)
    setTimeout(() => go({ name: 'panel' }), 1500)
  }

  return (
    <div className="absolute inset-0">
      <Backdrop kind="glade" />
      <div className="absolute left-4 top-4 z-10">{history.length > 0 && <BackButton />}</div>
      <div className="absolute left-1/2 top-5 z-10 -translate-x-1/2">
        <WoodSign color="#ff9a2e">Sınıfını Seç</WoodSign>
      </div>

      <div className="absolute inset-x-0 top-[18%] bottom-[20%] flex items-center justify-center px-4">
        <div className="grid w-full max-w-[1100px] grid-cols-2 gap-[clamp(12px,2vw,28px)] md:grid-cols-4">
          {GRADES.map((g, i) => {
            const isPicked = picked === g.grade
            const isCurrent = current === g.grade && !picked
            return (
              <motion.button
                key={g.grade}
                aria-label={`${g.label}, ${g.world}`}
                initial={{ y: 40, opacity: 0 }}
                animate={
                  picked && !isPicked
                    ? { opacity: 0.35, scale: 0.92, y: 0, rotate: 0 }
                    : { y: isPicked ? -18 : 0, opacity: 1, rotate: 0, scale: isPicked ? 1.08 : 1 }
                }
                transition={{ type: 'spring', stiffness: 220, damping: 16, delay: picked ? 0 : 0.15 + i * 0.08 }}
                whileHover={picked ? {} : { y: -8 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => choose(g.grade)}
                className="relative flex aspect-[3/4] flex-col items-center justify-end overflow-hidden rounded-[28px] p-3"
                style={{
                  background: `color-mix(in oklab, ${g.color} 24%, white)`,
                  border: '3px solid #fff',
                  boxShadow: `0 12px 26px color-mix(in oklab, ${g.color} 24%, transparent)${isPicked || isCurrent ? `, 0 0 0 5px color-mix(in oklab, ${g.color} 55%, white)` : ''}`,
                }}
              >
                <span className="mk-display absolute left-3 top-2 rounded-full bg-white/85 px-2.5 py-0.5 text-[13px]" style={{ color: g.colorDark }}>
                  {g.world}
                </span>
                <div className="flex min-h-0 w-full flex-1 items-end justify-center pt-6">
                  <span className="grid aspect-square h-[78%] max-h-[190px] place-items-center self-center rounded-full bg-white/75 shadow-[0_8px_18px_rgba(90,80,120,0.12)]"><Obj name={g.icon} size={'62%'} shadow={false} /></span>
                </div>
                <span className="mk-title relative z-10 mt-1 text-[clamp(24px,3vw,38px)]">{g.label}</span>
                {isPicked && <StarBurst x="50%" y="40%" count={16} />}
              </motion.button>
            )
          })}
        </div>
      </div>

      <div className="absolute bottom-[2%] left-[2%] flex items-end gap-2">
        <Mascot pose={picked ? 'cheer' : 'think'} size={150} />
        <div className="mb-24 max-w-[360px]">
          <SpeechBubble tail="left" text={picked ? 'Harika seçim! Hadi gidelim!' : 'Kaçıncı sınıftasın? Kartına dokun!'} />
        </div>
      </div>
    </div>
  )
}
