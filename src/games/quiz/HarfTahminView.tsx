/**
 * HARF TAHMİN — ada sonu oyunları için "adam asmaca" türü kelime oyunu (çocuğa uygun, darağacı yerine balonlar).
 * Soru ipucudur; cevap kelimesi gizlidir (şıklar gösterilmez). Çocuk harf harf tahmin eder:
 * doğru harf kelimede açılır, her yanlış harfte bir balon patlar. 3. yanlışta bir can gider (ceza),
 * balonlar bitince doğru cevap gösterilir.
 *
 * Kontroller: ekrandaki harf düğmeleri ya da klavye.
 * Çatı sözleşmesi ChoiceView ile aynıdır: `pick(i)` doğru/yanlışı oyun motoruna bildirir.
 */
import { motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { SpeechBubble } from '../../components/ui/SpeechBubble'
import { Obj } from '../../components/ui/Obj'
import { StarBurst } from '../../components/fx/Confetti'
import { sfx } from '../../audio/sfx'
import type { ChoiceQ } from './types'
import { VisualView } from './Visuals'

const ALFABE = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'.split('')
const BALON = 6
const buyuk = (s: string) => s.toLocaleUpperCase('tr-TR')

/** Bu soru harf tahmini olarak oynanabilir mi? (cevap tek kelime, 3–10 harf, yalnızca Türkçe harfler; en az 2 yanlış şık) */
export function harfTahminUygun(q: ChoiceQ): boolean {
  const a = q.options[q.answer]?.label
  if (!a || q.options.length < 3) return false
  const k = buyuk(a.trim())
  return k.length >= 3 && k.length <= 10 && [...k].every((c) => ALFABE.includes(c))
}

export function HarfTahminView({ q, pick, feedback }: { q: ChoiceQ; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }) {
  const kelime = useMemo(() => [...buyuk(q.options[q.answer].label!.trim())], [q])
  const yanlisSiklar = useMemo(() => q.options.map((_, i) => i).filter((i) => i !== q.answer), [q])
  const [denenen, setDenenen] = useState<string[]>([])
  const cozuldu = feedback === 'correct' || feedback === 'reveal'
  const yanlis = denenen.filter((h) => !kelime.includes(h)).length
  const acik = (h: string) => cozuldu || denenen.includes(h)

  const dene = useCallback(
    (h: string) => {
      if (cozuldu || denenen.includes(h) || !ALFABE.includes(h)) return
      const yeni = [...denenen, h]
      setDenenen(yeni)
      if (kelime.includes(h)) {
        sfx('pop')
        if (kelime.every((c) => yeni.includes(c))) pick(q.answer) // kelime tamamlandı
      } else {
        sfx('wrong')
        const y = yeni.filter((x) => !kelime.includes(x)).length
        if (y === 3) pick(yanlisSiklar[0]) // ceza: bir can gider
        if (y >= BALON) pick(yanlisSiklar[1]) // balonlar bitti: doğru cevap gösterilir
      }
    },
    [cozuldu, denenen, kelime, pick, q.answer, yanlisSiklar],
  )
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if (e.key.length === 1) dene(buyuk(e.key))
    }
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [dene])

  return (
    <div className="flex h-full flex-col items-center gap-[clamp(6px,1.4vh,14px)] px-3">
      <div className="flex w-[min(720px,94vw)] items-center gap-2">
        <div className="min-w-0 flex-1">
          <SpeechBubble soru text={q.prompt} spoken={q.spoken} tail="none" size={q.prompt.length > 60 ? 'sm' : 'md'} />
        </div>
        {q.visual && (
          <div className="grid max-h-[clamp(84px,17vh,150px)] shrink-0 place-items-center overflow-hidden rounded-[20px] border-2 border-white bg-white/90 p-1.5 shadow-[0_6px_16px_rgba(70,50,140,0.12)] [zoom:0.62]">
            <VisualView v={q.visual} size="sm" />
          </div>
        )}
      </div>

      <div className="relative flex w-[min(760px,96vw)] flex-1 flex-col items-center justify-center gap-[clamp(8px,2vh,20px)] rounded-[30px] border-2 border-[#dccff5] bg-white p-[clamp(10px,2vh,22px)] shadow-[0_12px_30px_rgba(70,50,140,0.14)]">
        {/* balonlar: her yanlış harfte biri patlar */}
        <div className="flex items-end gap-[clamp(4px,1vw,12px)]" aria-label={`${BALON - yanlis} balon kaldı`}>
          {Array.from({ length: BALON }, (_, i) => {
            const patladi = i >= BALON - yanlis
            return (
              <motion.span key={i} animate={patladi ? { scale: [1, 1.35, 0], opacity: [1, 1, 0] } : { y: [0, -6, 0] }} transition={patladi ? { duration: 0.35 } : { duration: 2.4 + i * 0.2, repeat: Infinity, ease: 'easeInOut' }} className="grid place-items-center">
                <Obj name="balloon" size={'clamp(34px, 6.5vh, 58px)'} shadow={false} />
              </motion.span>
            )
          })}
        </div>

        {/* gizli kelime */}
        <div className="flex flex-wrap justify-center gap-[clamp(4px,0.8vw,10px)]" aria-label="Gizli kelime">
          {kelime.map((h, i) => (
            <motion.span
              key={i}
              animate={acik(h) ? { scale: [0.7, 1.12, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`mk-display grid h-[clamp(44px,8vh,68px)] w-[clamp(36px,6vw,58px)] place-items-center rounded-[14px] border-[3px] text-[clamp(24px,4vh,38px)] ${acik(h) ? (feedback === 'reveal' && !denenen.includes(h) ? 'border-[#f0b25a] bg-[#fff3d6]' : 'border-[#7cc24f] bg-[#e3f5d6]') : 'border-[#b9a8ee] bg-[#f3eefe]'}`}
              style={{ color: '#1b2559' }}
            >
              {acik(h) ? h : ''}
            </motion.span>
          ))}
        </div>

        {/* harf düğmeleri */}
        {!cozuldu && (
          <div className="flex max-w-[640px] flex-wrap justify-center gap-[clamp(4px,0.7vw,8px)]" role="group" aria-label="Harfler">
            {ALFABE.map((h) => {
              const kullanildi = denenen.includes(h)
              const dogru = kullanildi && kelime.includes(h)
              return (
                <button
                  key={h}
                  onClick={() => dene(h)}
                  disabled={kullanildi}
                  aria-label={`${h} harfi`}
                  className={`mk-display grid h-[clamp(38px,6.4vh,52px)] w-[clamp(34px,5vw,48px)] place-items-center rounded-[12px] border-2 text-[clamp(17px,2.6vh,24px)] transition active:scale-90 ${kullanildi ? (dogru ? 'border-[#7cc24f] bg-[#e3f5d6] text-[#2d6a2f]' : 'border-[#e2dcee] bg-[#efeaf6] text-[#b3acc6] line-through') : 'border-[#b9a8ee] bg-white text-[#1b2559] shadow-[0_4px_0_#cdbff0]'}`}
                >
                  {h}
                </button>
              )
            })}
          </div>
        )}
        {feedback === 'correct' && <StarBurst x="50%" y="45%" count={16} />}
      </div>
      <p className="pb-1 text-center text-[13px] font-bold text-[var(--mk-ink-soft)]">Cevabı harf harf tahmin et! Her yanlış harfte bir balon patlar; 3. yanlışta bir can gider.</p>
    </div>
  )
}
