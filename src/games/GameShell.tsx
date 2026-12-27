import { YolZemin } from '../screens/yolTasarim'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { Backdrop, type BackdropKind } from '../components/Backdrop'
import { BackButton, Hearts, WoodSign } from '../components/ui/Controls'
import { SpeechBubble } from '../components/ui/SpeechBubble'
import { Obj } from '../components/ui/Obj'
import { Mascot, type MascotPose } from '../characters/Mascot'
import { Robo } from '../characters/Robo'
import type { Host } from '../content/types'

function HostView({ host, pose, size }: { host?: Host; pose: MascotPose; size: number }) {
  return host === 'robo' ? <Robo pose={pose} size={size} /> : <Mascot pose={pose} size={size} />
}
import type { GameMeta } from '../content/types'
import { CompletionScreen } from './CompletionScreen'
import type { Feedback, GameResultSummary } from './useRoundEngine'
import { useGame } from '../state/store'

export type OyunTemasi = 'orman' | 'labirent' | 'firlat' | 'kanat' | 'kosu'

/** İlerleme noktaları (kaçıncı soru) */
export function ProgressDots({ index, total, tema }: { index: number; total: number; tema?: OyunTemasi }) {
  if (tema)
    return (
      <div className="flex items-center gap-[3px] rounded-[18px] border-2 border-[#d9aa6c] bg-[#fff8ea] px-3 py-1.5 shadow-[0_5px_12px_rgba(40,50,20,0.3)] sm:gap-1.5 sm:px-5" aria-label={`Soru ${index + 1} / ${total}`}>
        <span className="mk-display mr-1.5 whitespace-nowrap text-[15px] leading-none sm:text-[19px]">{Math.min(index + 1, total)}/{total}</span>
        {Array.from({ length: total }).map((_, i) =>
          tema !== 'orman' ? (
            <span key={i} className={`block h-[8px] rounded-full shadow-[inset_0_1px_1px_rgba(120,80,30,0.35)] sm:h-[13px] ${i === index ? 'w-[16px] sm:w-[25px]' : 'w-[8px] sm:w-[13px]'}`} style={{ background: i < index ? '#5bb53a' : i === index ? '#ff9a2e' : '#dfc096' }} />
          ) : i <= index ? (
            <img key={i} src={`/assets/art/yilan/ilerleme-${i === index ? 1 : 2}.webp`} alt="" className="block h-[14px] w-auto sm:h-[21px]" />
          ) : (
            <span key={i} className="block h-[8px] w-[8px] rounded-full bg-[#dfc096] shadow-[inset_0_1px_1px_rgba(120,80,30,0.4)] sm:h-[14px] sm:w-[14px]" />
          ),
        )}
      </div>
    )
  const uzun = total > 10 // 15 nokta dar telefona da sığsın
  return (
    <div className={`mk-card flex items-center rounded-full px-3 py-2 ${uzun ? 'gap-[3px] sm:gap-1.5' : 'gap-1.5'}`} aria-label={`Soru ${index + 1} / ${total}`}>
      {uzun && <span className="mk-display mr-1.5 whitespace-nowrap text-[15px] leading-none">{Math.min(index + 1, total)}/{total}</span>}
      {Array.from({ length: total }).map((_, i) => (
        <motion.span
          key={i}
          className={`block rounded-full ${uzun ? 'h-2.5' : 'h-3.5'}`}
          animate={{
            width: uzun ? (i === index ? 18 : 10) : i === index ? 28 : 14,
            background: i < index ? '#5bc236' : i === index ? '#ff9a2e' : '#d9d4e4',
          }}
        />
      ))}
    </div>
  )
}

/**
 * Oyun kabuğu: giriş (nasıl oynanır + gerekirse yeniden anlatım) → oyun → tamamlanma.
 */
export function GameShell({
  meta,
  backdrop,
  intro,
  reteach,
  index,
  total,
  hearts,
  feedback,
  message,
  result,
  onContinueReveal,
  onReplay,
  children,
  yarim,
  mascotPose,
  zemin,
  tema,
  genisAlan,
  host,
}: {
  host?: Host
  meta: GameMeta
  backdrop: BackdropKind
  intro: { text: string; demo: ReactNode; title?: string }
  reteach?: { text: string; demo: ReactNode } | null
  /** ada sonu oyunlarının masal görünümü (ahşap tabela, krem-altın ilerleme); her oyunun tabelası farklıdır */
  tema?: OyunTemasi
  /** hareketli oyun: yatay telefonda başlık gizlenir, soru onun yerine geçer; alan bütün ekranı kullanır */
  genisAlan?: boolean
  /** boyanmış arka plan yerine özel zemin */
  zemin?: ReactNode
  index: number
  total: number
  hearts: number
  feedback: Feedback
  message: string | null
  result: GameResultSummary | null
  onContinueReveal: () => void
  onReplay: () => void
  children: ReactNode
  mascotPose?: MascotPose
  /** yarım kalan tur: girişte "Kaldığın yerden devam et" ve "Baştan başla" çıkar */
  yarim?: { soru: number; bastan: () => void } | null
}) {
  const [phase, setPhase] = useState<'reteach' | 'intro' | 'play'>(reteach && !yarim ? 'reteach' : 'intro')
  const back = useGame((s) => s.back)
  const pose: MascotPose =
    mascotPose ?? (feedback === 'correct' ? 'cheer' : feedback === 'wrong' ? 'surprised' : feedback === 'reveal' ? 'think' : 'idle')

  // “tekrar dene” mesajı okunacak kadar durur, sonra şıkların üstünden çekilir
  const [gizli, setGizli] = useState(false)
  useEffect(() => {
    setGizli(false)
    if (!message || feedback === 'correct' || feedback === 'reveal') return
    const t = setTimeout(() => setGizli(true), 1800 + message.length * 45)
    return () => clearTimeout(t)
    // feedback 'wrong' kısa sürede null olur; süre mesajla başlar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message, feedback === 'reveal'])
  // açıklama açılınca doğru cevap bandın altında kalmasın
  useEffect(() => {
    if (feedback !== 'reveal') return
    // bandın yüksekliği metne göre değişir: soru alanı ölçülen bandın üstünde biter (bkz. index.css .mk-aciklama-acik)
    const t = setTimeout(() => {
      const alan = document.querySelector<HTMLElement>('.mk-oyun-alani')
      const bant = [...document.querySelectorAll<HTMLElement>('.mk-mesaj [role="status"]')].pop() // sonuncusu: eskisi hâlâ kapanıyor olabilir
      if (!alan || !bant) return
      alan.style.setProperty('--mk-bant', `${bant.offsetHeight + 68}px`)
      alan.querySelector('[data-dogru]')?.scrollIntoView({ block: 'nearest' })
    }, 350)
    return () => clearTimeout(t)
  }, [feedback])

  return (
    <div className={`absolute inset-0 ${tema === 'orman' ? 'mk-orman' : tema ? `mk-masal mk-masal-${tema}` : ''} ${genisAlan && phase === 'play' ? 'mk-genis-alan' : ''} ${feedback === 'reveal' ? 'mk-aciklama-acik' : ''}`}>
      {tema ? <div className={`${tema === 'orman' ? 'mk-orman-zemin' : 'mk-masal-zemin'} absolute inset-0`} /> : zemin ?? (backdrop === 'orchard' ? <Backdrop kind={backdrop} canli /> : <YolZemin />)}

      <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-2 p-3 sm:p-4">
        <BackButton onClick={back} label="Oyundan çık" />
        <div className="mt-1 flex min-w-0 flex-1 justify-center sm:mt-2">
          <WoodSign color="#ff9a2e">{meta.title}</WoodSign>
        </div>
        <Hearts count={hearts} />
      </header>

      {phase === 'play' && (
        <div className="mk-ilerleme absolute bottom-3 left-1/2 z-30 -translate-x-1/2">
          <ProgressDots index={index} total={total} tema={tema} />
        </div>
      )}

      {phase === 'play' && genisAlan && (
        <span className="mk-ilerleme-kisa mk-card mk-display absolute left-[78px] top-[22px] z-30 hidden rounded-full px-2.5 py-1.5 text-[15px] leading-none" aria-hidden>{Math.min(index + 1, total)}/{total}</span>
      )}
      {phase === 'play' && children}

      {/* Mesaj + açıklama */}
      <AnimatePresence>
        {phase === 'play' && message && !result && !gizli && (
          // ince, ortalanmış bant: şıkları kapatmasın diye alttaki ilerleme çubuğunun hemen üstünde durur
          <motion.div
            key={message}
            className="mk-mesaj pointer-events-none absolute inset-x-0 bottom-[60px] z-40 flex justify-center px-3"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            <div
              className={`flex max-w-[min(660px,100%)] items-center gap-2.5 rounded-[22px] border-2 bg-white py-2 pl-2.5 pr-3 shadow-[0_10px_26px_rgba(70,50,140,0.22)] sm:gap-3.5 sm:pr-3.5 ${feedback === 'correct' ? 'border-[#8fd47a]' : feedback === 'reveal' ? 'pointer-events-auto border-[#cbbcf5]' : 'border-[#ffc68a]'}`}
              role="status"
            >
              <div className="grid h-[52px] w-[52px] shrink-0 place-items-center overflow-hidden rounded-full bg-[#efe9fd]">
                <HostView host={host} pose={pose} size={48} />
              </div>
              <p className="mk-display min-w-0 flex-1 text-[clamp(15px,1.7vw,19px)] leading-snug">{message}</p>
              {feedback === 'reveal' && (
                <button type="button" onClick={onContinueReveal} aria-label="Devam et" className="flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-full px-4 font-display text-[17px] font-extrabold text-white transition-transform active:scale-95 sm:px-6 sm:text-[18px]" style={{ background: 'linear-gradient(180deg,#8348de,#6a33d0)', boxShadow: '0 6px 14px rgba(91,63,214,0.30)' }}>
                  Devam <span aria-hidden>→</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GİRİŞ / YENİDEN ANLATIM */}
      <AnimatePresence>
        {phase !== 'play' && (
          <motion.div
            key={phase}
            className="absolute inset-0 z-40 grid place-items-center overflow-y-auto bg-[rgba(40,30,80,0.35)] p-4 pt-9 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.7, y: 60 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="mk-card relative flex w-[min(820px,100%)] flex-col items-center gap-4 p-5 pt-10 sm:flex-row sm:items-end sm:p-7 [@media(max-height:560px)]:gap-2 [@media(max-height:560px)]:p-3 [@media(max-height:560px)]:pt-8"
            >
              <div className="absolute -top-7 left-1/2 w-max max-w-full -translate-x-1/2">
                <div className="mk-wood flex items-center gap-2 rounded-2xl px-3 py-1 sm:px-5">
                  <Obj name={phase === 'reteach' ? 'bulb' : meta.icon} size={38} />
                  <span className="mk-title min-w-0 truncate text-[clamp(16px,4.4vw,26px)]">{phase === 'reteach' ? 'Hatırlayalım!' : intro.title ? `${intro.title}: ${meta.title}` : meta.title}</span>
                </div>
              </div>
              <div className="hidden shrink-0 sm:block">
                <HostView host={host} pose={phase === 'reteach' ? 'think' : 'wave'} size={170} />
              </div>
              <div className="flex flex-1 flex-col items-center gap-4 [@media(max-height:560px)]:gap-2">
                <div className={`${yarim && phase === 'intro' ? '[@media(max-width:480px)]:hidden ' : ''}grid min-h-[180px] w-full place-items-center rounded-2xl bg-white/70 p-3 [@media(max-height:560px)]:min-h-0 [@media(max-height:560px)]:p-1 [@media(max-height:560px)]:[zoom:0.6]`}>{phase === 'reteach' ? reteach!.demo : intro.demo}</div>
                <SpeechBubble autoSpeak tail="none" text={phase === 'reteach' ? reteach!.text : intro.text} spoken={phase === 'reteach' ? (reteach!.text.startsWith('Birlikte bir örneğe bakalım') ? 'Birlikte bir örneğe bakalım.' : reteach!.text) : intro.text.replace(/^“[^”]*” · /, '')} className="w-full" />
                {phase === 'intro' && yarim ? (
                  // sitenin düğme dili: mor geçişli ana düğme + lila çerçeveli beyaz düğme (Soru Kutusu, Ödevlerim)
                  <div className="flex w-full max-w-[440px] flex-col gap-3 font-display font-extrabold" data-yarim>
                    <div className="flex items-center gap-3 px-1 text-[16px] text-[#5b3fd6]" aria-hidden>
                      <span className="h-[10px] flex-1 overflow-hidden rounded-full bg-[#e6defb]">
                        <span className="block h-full rounded-full" style={{ width: `${((yarim.soru - 1) / total) * 100}%`, background: 'linear-gradient(90deg,#8f77ee,#5b3fd6)' }} />
                      </span>
                      {yarim.soru}/{total}
                    </div>
                    <button
                      type="button"
                      onClick={() => setPhase('play')}
                      aria-label={`Kaldığın yerden devam et, soru ${yarim.soru} / ${total}`}
                      className="flex min-h-[60px] w-full items-center justify-center gap-2 rounded-full px-5 text-[clamp(17px,4.8vw,21px)] leading-tight text-white shadow-[0_8px_18px_rgba(91,63,214,0.30)] transition-transform hover:scale-[1.02] active:scale-[0.97] [@media(max-height:560px)]:min-h-[52px]"
                      style={{ background: 'linear-gradient(180deg,#8348de,#6a33d0)' }}
                    >
                      Kaldığın yerden devam et
                      <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => { yarim.bastan(); setPhase('play') }}
                      className="flex min-h-[60px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#cbbcf5] bg-white px-5 text-[clamp(16px,4.4vw,19px)] leading-tight text-[#1b2559] transition-transform hover:scale-[1.02] hover:bg-[#f7f3ff] active:scale-[0.97] [@media(max-height:560px)]:min-h-[52px]"
                    >
                      <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em] shrink-0 text-[#5b3fd6]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 5v5h5M4.6 10A8 8 0 1 1 4 13.5" /></svg>
                      Baştan başla
                    </button>
                  </div>
                ) : (
                <button
                  type="button"
                  onClick={() => setPhase(phase === 'reteach' ? 'intro' : 'play')}
                  aria-label={phase === 'reteach' ? 'Anladım' : 'Başla'}
                  className="flex min-h-[60px] min-w-[190px] items-center justify-center gap-2 rounded-full px-8 font-display text-[21px] font-extrabold leading-none text-white shadow-[0_8px_18px_rgba(91,63,214,0.30)] transition-transform hover:scale-[1.02] active:scale-[0.97] [@media(max-height:560px)]:min-h-[52px]"
                  style={{ background: 'linear-gradient(180deg,#8348de,#6a33d0)' }}
                >
                  {phase === 'reteach' ? 'Anladım' : 'Başla'}
                  <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{result && <CompletionScreen result={result} meta={meta} onReplay={onReplay} />}</AnimatePresence>
    </div>
  )
}
