/**
 * OKUMA YAZMA YOLU — 1. sınıf için ayrı dünya: kitaptaki harf sırasıyla 29 harf adası.
 * Bütün harfler açıktır, çocuk istediğinden başlar (proje sahibi 2026-12-28); harfe dokununca etkinlikleri (HarfScreen) açılır.
 */
import { motion } from 'framer-motion'
import { KAYAN, Yildizlar, YolZemin, ton } from './yolTasarim'
import { Hud } from '../components/Hud'
import { BackButton, WoodSign } from '../components/ui/Controls'
import { LETTER_ORDER } from '../content/letters'
import { upperTR } from '../content/words'
import { useGame } from '../state/store'
import { harfBitti, harfOyunlari } from '../content/okumaYazmaGames'
import { sfx } from '../audio/sfx'

const GROUPS = [
  { title: '1. Grup', letters: 'a n e t i l', color: '#ff9a2e', dark: '#d8670b' },
  { title: '2. Grup', letters: 'o k u r ı m', color: '#2ec4c9', dark: '#149aa0' },
  { title: '3. Grup', letters: 'ü s ö y d z', color: '#9b6ef3', dark: '#6b43c4' },
  { title: '4. Grup', letters: 'ç b g c ş', color: '#5bc236', dark: '#3a8f1d' },
  { title: '5. Grup', letters: 'p h v ğ f j', color: '#e8463c', dark: '#b8302c' },
]

export function OkumaYazmaScreen() {
  const { gameResults, go, back } = useGame()
  const allDone = LETTER_ORDER.every((l) => harfBitti(l, gameResults))
  const msg = allDone ? 'Tebrikler! Bütün harfleri öğrendin. İstediğin durağı tekrar edebilirsin!' : 'Hangi harfi öğrenmek istersin? Dokun ve başla!'

  const open = (l: string) => {
    sfx('whoosh')
    go({ name: 'harf', letter: l })
  }

  return (
    <div className="absolute inset-0">
      <YolZemin />
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3 sm:p-4 md:items-start">
        <BackButton onClick={back} />
        <div className="flex min-w-0 flex-1 justify-center md:mt-2">
          <WoodSign icon="abc" color="#e8463c">
            Okuma Yazma Yolu
          </WoodSign>
        </div>
        <Hud />
      </header>


      <div className="absolute inset-x-0 bottom-0 top-[88px] z-10 overflow-y-auto px-[clamp(14px,3vw,32px)] pb-10 md:top-[112px]" style={KAYAN}>
        <div className="mx-auto flex max-w-[980px] flex-col gap-5 pt-2">
          <p className="mk-display mx-auto w-max max-w-full rounded-full bg-white/85 px-4 py-1.5 text-center text-[clamp(14px,1.6vw,18px)] text-[#1b2559] shadow-[0_4px_12px_rgba(70,50,140,0.10)]" aria-live="polite">
            {msg}
          </p>
          {GROUPS.map((g, gi) => {
            const letters = g.letters.split(' ')
            return (
              <section key={g.title} className="relative rounded-[30px] p-[clamp(12px,1.6vw,22px)] pb-6" style={{ background: `linear-gradient(165deg,rgba(255,255,255,0.97),${ton(g.color, 14)})`, border: `2.5px solid ${ton(g.color, 45)}`, boxShadow: `inset 0 2px 0 #fff, 0 6px 0 ${ton(g.color, 45)}, 0 18px 30px rgba(70,50,140,0.16)` }}>
                <h2 className="mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1 text-white shadow" style={{ background: g.color }}>
                  <span className="mk-display text-[18px]">{g.title}</span>
                  <span className="mk-display text-[16px] opacity-90">{g.letters}</span>
                </h2>
                {/* kıvrımlı yol */}
                <svg className="pointer-events-none absolute inset-x-6 top-[78px] h-[110px] w-[calc(100%-48px)]" viewBox="0 0 600 110" preserveAspectRatio="none" aria-hidden>
                  <path d="M10 55 C 90 5, 160 105, 250 55 S 410 5, 500 55 S 580 95, 595 55" stroke={ton(g.color, 38)} strokeWidth="14" strokeLinecap="round" fill="none" />
                </svg>
                <div className="relative flex flex-wrap justify-around gap-y-4">
                  {letters.map((l, k) => {
                    const acts = harfOyunlari(l)
                    const doneN = acts.filter((a) => gameResults[a.id]).length
                    const best = gameResults[`oy-${l}-oyun`]?.best ?? 0
                    return (
                      <motion.button
                        key={l}
                        onClick={() => open(l)}
                        aria-label={`${l} durağı`}
                        initial={{ scale: 0, y: 20 }}
                        animate={{ scale: 1, y: k % 2 ? 18 : -6 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 16, delay: gi * 0.08 + k * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.92 }}
                        className="relative flex flex-col items-center"
                      >
                        <motion.span
                          className="mk-display relative grid h-[clamp(70px,9vw,92px)] w-[clamp(70px,9vw,92px)] place-items-center rounded-full leading-none"
                          style={{
                            background: `radial-gradient(circle at 35% 28%, #ffffffaa 0%, ${g.color} 45%, ${g.dark} 100%)`,
                            border: `5px solid #fff`,
                            boxShadow: `inset 0 -8px 12px ${g.dark}88, 0 7px 0 ${g.dark}, 0 16px 18px rgba(50,30,110,0.28)`,
                            color: '#fff',
                            textShadow: '0 2px 0 rgba(0,0,0,0.25)',
                          }}
                        >
                          <span className="text-[clamp(30px,3.6vw,40px)]">
                            {l}
                            <span className="ml-0.5 text-[0.55em] opacity-85">{upperTR(l)}</span>
                          </span>
                          {harfBitti(l, gameResults) && (
                            <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-[var(--mk-green)] text-[14px] font-black text-white shadow">✓</span>
                          )}
                        </motion.span>
                        <span className="mt-3 rounded-full bg-white px-2.5 text-[12px] font-black text-[var(--mk-ink-soft)] shadow-sm" aria-label={`${doneN} / ${acts.length} etkinlik`}>
                            {doneN}/{acts.length}
                          </span>
                        <span className="mt-1.5"><Yildizlar n={best} size={16} /></span>
                      </motion.button>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
