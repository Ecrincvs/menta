/**
 * EKRAN SÜRESİ KORUYUCUSU — App içinde her zaman açık.
 * - Uygulama görünürken süre sayar (ebeveyn paneli hariç).
 * - Oyun ORTASINDA kesmez: kilit, oyun bitip başka ekrana geçilince açılır.
 * - Günlük sınıra 2 dk kala nazik uyarı; sınır dolunca "Bugünlük bu kadar"; ek süreyi yalnızca ebeveyn kapısı verir.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useGame } from '../state/store'
import { WARN_AT, dayKey } from '../state/screenTime'
import { sureDurumu } from '../state/sureKilidi'
import { Mascot } from '../characters/Mascot'
import { CandyButton } from './ui/Controls'
import { Obj } from './ui/Obj'
import { ParentGate } from './VeliKapisi'
import { useDialog } from './SettingsDialog'
import { speak } from '../audio/speech'

const TICK = 5

export function ScreenTimeGuard() {
  const st = useGame()
  const [overlay, setOverlay] = useState<null | 'limit' | 'bedtime'>(null)
  const [warn, setWarn] = useState(false)
  const warned = useRef('')
  const inGame = st.screen.name === 'game' || st.screen.name === 'deney' || st.sureBekle > 0
  // “Kim giriyor?” ekranı da kapanmaz: süre dolmuşken veli buradan paneline girebilsin
  const inParent = st.screen.name === 'parent' || st.screen.name === 'kim'

  // kilit açıkken başka bir şey değişmez: sabah olunca ya da ek süre bitince kendiliğinden yeniden bakılır
  const [, setTik] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setTik((n) => n + 1), 20_000)
    return () => clearInterval(t)
  }, [])

  // süre sayacı
  useEffect(() => {
    const t = setInterval(() => {
      const s = useGame.getState()
      if (document.visibilityState !== 'visible' || s.screen.name === 'parent' || s.screen.name === 'kim' || overlayRef.current) return
      s.addUsage(TICK)
    }, TICK * 1000)
    return () => clearInterval(t)
  }, [])
  const overlayRef = useRef(overlay)
  overlayRef.current = overlay

  const today = dayKey()
  const state = sureDurumu()

  // karar: oyun ortasında ve ebeveyn panelinde gösterme
  useEffect(() => {
    if (inGame || inParent) return
    if (state.blocked) setOverlay(state.blocked)
    else if (overlay) setOverlay(null)
  }, [state.blocked, inGame, inParent, overlay])

  // 2 dakika kala uyarı (günde bir kez)
  useEffect(() => {
    if (state.secondsLeft === null || state.secondsLeft > WARN_AT || state.secondsLeft <= 0 || warned.current === today) return
    warned.current = today
    setWarn(true)
    speak('İki dakikan kaldı! Oyununu bitirip bugünlük mola verelim.')
    const t = setTimeout(() => setWarn(false), 7000)
    return () => clearTimeout(t)
  }, [state.secondsLeft, today])

  return (
    <>
      <AnimatePresence>
        {warn && (
          <motion.div className="fixed left-1/2 top-4 z-[65] w-[min(440px,92vw)]" initial={{ y: -120, x: '-50%' }} animate={{ y: 0, x: '-50%' }} exit={{ y: -120, x: '-50%' }} role="status">
            <div className="mk-card flex items-center gap-3 p-3">
              <Obj name="hourglass" size={48} shadow={false} />
              <p className="mk-display text-[18px] leading-tight">2 dakikan kaldı! Oyununu bitirip bugünlük mola verelim.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {overlay && <LimitOverlay kind={overlay} />}
      </AnimatePresence>
    </>
  )
}

function LimitOverlay({ kind }: { kind: 'limit' | 'bedtime' }) {
  const { grantExtra, nickname } = useGame()
  const [step, setStep] = useState<'main' | 'gate' | 'grant'>('main')
  const pencere = useDialog()
  useEffect(() => {
    speak(kind === 'bedtime' ? `İyi geceler ${nickname}! Uyku vakti geldi. Yarın yeni maceralarda görüşürüz.` : `Bugün harika çalıştın ${nickname}! Bugünlük bu kadar, yarın yeni maceralarda görüşürüz.`)
  }, [kind, nickname])
  return (
    <motion.div ref={pencere} tabIndex={-1} data-pencere role="dialog" aria-modal="true" aria-label={kind === 'bedtime' ? 'Uyku vakti' : 'Bugünlük bu kadar'} className="fixed inset-0 z-[80] grid place-items-center p-4 outline-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: kind === 'bedtime' ? 'radial-gradient(circle at 50% 30%, #4b3c9e 0%, #241a5c 70%, #140e38 100%)' : 'radial-gradient(circle at 50% 40%, #fff3c4 0%, #ffbf7a 60%, #e8846a 100%)' }}>
      {kind === 'bedtime' &&
        Array.from({ length: 24 }).map((_, i) => (
          <motion.span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-white" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 60}%` }} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2 + (i % 4), repeat: Infinity }} />
        ))}
      <div className="mk-card relative flex w-[min(560px,100%)] flex-col items-center gap-3 p-6 text-center">
        {step === 'gate' && <ParentGate onPass={() => setStep('grant')} onCancel={() => setStep('main')} />}
        {step === 'grant' && (
          <>
            <h2 className="mk-title text-[30px]">Ek süre</h2>
            <p className="text-[16px] font-bold text-[var(--mk-ink-soft)]">{kind === 'bedtime' ? 'Uyku saati, seçtiğiniz süre kadar uzar.' : 'Yalnızca bugün için geçerlidir.'}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[10, 15, 30].map((m) => (
                <CandyButton key={m} color="green" onClick={() => grantExtra(m, kind === 'bedtime')}>
                  +{m} dk
                </CandyButton>
              ))}
            </div>
            <button onClick={() => setStep('main')} className="text-[15px] font-extrabold text-[var(--mk-ink-soft)] underline">
              Vazgeç
            </button>
          </>
        )}
        {step === 'main' && (
          <>
            <Obj name={kind === 'bedtime' ? 'moon' : 'trophy'} size={96} />
            <h2 className="mk-title text-[36px] leading-tight">{kind === 'bedtime' ? 'Uyku Vakti!' : 'Bugünlük Bu Kadar!'}</h2>
            <p className="mk-display text-[20px] leading-snug">
              {kind === 'bedtime' ? 'Fındık da uyumaya gidiyor. Yarın yeni maceralarda görüşürüz!' : 'Bugün harika çalıştın! Gözlerin dinlensin, yarın yeni maceralar seni bekliyor.'}
            </p>
            <Mascot pose="wave" size={130} />
            <button onClick={() => setStep('gate')} className="mt-1 text-[14px] font-extrabold text-[var(--mk-ink-soft)] underline">
              Ebeveyn: ek süre ver
            </button>
          </>
        )}
      </div>
    </motion.div>
  )
}
