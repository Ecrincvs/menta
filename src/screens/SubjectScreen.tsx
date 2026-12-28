import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { KAYAN, MOR, Ok, Yildizlar, YolZemin, kartYuzeyi } from './yolTasarim'
import { Hud } from '../components/Hud'
import { BackButton, WoodSign } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import { gamesFor, themeFor } from '../content/games'
import { subjectById } from '../content/subjects'
import type { GameMeta, Grade, SubjectId } from '../content/types'
import { useGame } from '../state/store'
import { etkinlikAc, useKilit } from '../odeme/erisim'
import { PaketEtiketi } from '../components/PaketUyarisi'
import { sfx } from '../audio/sfx'
import { mastery } from '../learning/mastery'
import { HarfYolu } from '../components/HarfYolu'
import { LETTER_ORDER } from '../content/letters'
import { speak } from '../audio/speech'
import { yolFor, type Yol } from '../content/yollar'
import { Obj as LockIcon } from '../components/ui/Obj'


export function SubjectScreen({ subject, serbest = false }: { subject: SubjectId; serbest?: boolean }) {
  const { grade, go, home, back, gameResults, skills } = useGame()
  const s = subjectById(subject)
  const g = (grade ?? 1) as Grade
  const games = gamesFor(subject, g)
  const letterIdx = useGame((st) => st.letterIdx)
  const { tam, paketKilidi } = useKilit()
  const lockedBy = (game: GameMeta) => (!tam && g === 1 && game.minLetter && LETTER_ORDER.indexOf(game.minLetter) > letterIdx ? game.minLetter : null)

  // program temalarına göre grupla
  const groups = useMemo(() => {
    const m = new Map<string, GameMeta[]>()
    for (const game of games) {
      const t = themeFor(game, g) || 'Etkinlikler'
      m.set(t, [...(m.get(t) ?? []), game])
    }
    // kitaptaki tema sırası: başlıktaki numaraya göre (numarasızlar başta)
    const num = (t: string) => Number(t.match(/^(\d+)\./)?.[1] ?? 0)
    return [...m.entries()].sort((a, b) => num(a[0]) - num(b[0]))
  }, [games, g])

  const open = (game: GameMeta) => {
    const lk = lockedBy(game)
    if (lk && !paketKilidi(game.id)) {
      sfx('wrong')
      speak(lk === 'j' ? 'Bu etkinlik tüm harfleri öğrenince açılacak!' : 'Bu etkinlik yeni harfler öğrenince açılacak!')
      return
    }
    void etkinlikAc(game.id) // paket dışındaysa uyarı gösterir
  }

  let idx = 0
  return (
    <div className="absolute inset-0">
      <YolZemin />

      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3 sm:p-4 md:items-start">
        <BackButton onClick={serbest ? back : home} label={serbest ? 'Yola dön' : 'Ana sayfaya dön'} />
        <div className="flex min-w-0 flex-1 justify-center md:mt-2">
          <WoodSign icon={s.icon} color={s.accent}>
            {serbest ? `${s.short} · Serbest Oyunlar` : s.name}
          </WoodSign>
        </div>
        <Hud />
      </header>

      {/* tema grupları + oyun kartları */}
      <div className="absolute inset-x-0 bottom-0 top-[88px] z-10 overflow-y-auto overflow-x-hidden px-4 pb-12 pt-3 md:top-[100px]" style={KAYAN}>
        <div className="mx-auto flex max-w-[1080px] flex-col gap-8 pt-2">
          {!serbest && g === 1 && subject === 'turkce' && (
            <motion.button
              onClick={() => {
                sfx('whoosh')
                go({ name: 'okuma-yazma' })
              }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-4 rounded-[28px] border-[3px] border-white bg-[#fddbdd] p-4 text-left shadow-[0_16px_28px_rgba(90,80,120,0.14)]"
              aria-label="Okuma Yazma Yolu"
            >
              <Obj name="abc" size={84} />
              <span className="flex flex-1 flex-col">
                <span className="mk-display text-[clamp(24px,3vw,34px)] leading-none text-[#b8302c]">Okuma Yazma Yolu</span>
                <span className="mt-1 text-[15px] font-extrabold text-[var(--mk-ink-soft)]">Harf harf öğren: sesi tanı, harfi yaz, hece ve kelime oku, cümle kur. 29 durak!</span>
              </span>
              <span className="mk-candy !min-h-[56px] !px-6 !text-[20px]" style={{ ['--c' as string]: 'var(--mk-red)', ['--c-dark' as string]: 'var(--mk-red-dark)' }}>Başla</span>
            </motion.button>
          )}
          {!serbest && g === 1 && subject === 'matematik' && (
            <motion.button
              onClick={() => {
                sfx('whoosh')
                go({ name: 'matematik-yolu' })
              }}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-4 rounded-[28px] border-[3px] border-white bg-[#eddfff] p-4 text-left shadow-[0_16px_28px_rgba(90,80,120,0.14)]"
              aria-label="Matematik Yolu"
            >
              <Obj name="abacus" size={84} />
              <span className="flex flex-1 flex-col">
                <span className="mk-display text-[clamp(24px,3vw,34px)] leading-none text-[#6b43c4]">Matematik Yolu</span>
                <span className="mt-1 text-[15px] font-extrabold text-[var(--mk-ink-soft)]">Kitaptaki 7 tema, adım adım: sayılar, ölçme, toplama–çıkarma, para, şekiller, veri. 70+ etkinlik ve oyunlar!</span>
              </span>
              <span className="mk-candy !min-h-[56px] !px-6 !text-[20px]" style={{ ['--c' as string]: 'var(--mk-purple)', ['--c-dark' as string]: 'var(--mk-purple-dark)' }}>Başla</span>
            </motion.button>
          )}
          {!serbest && g === 1 && subject === 'hayat' && (
            <motion.button
              onClick={() => {
                sfx('whoosh')
                go({ name: 'hayat-yolu' })
              }}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-4 rounded-[28px] border-[3px] border-white bg-[#fbf3dc] p-4 text-left shadow-[0_16px_28px_rgba(90,80,120,0.14)]"
              aria-label="Hayat Bilgisi Yolu"
            >
              <Obj name="housegarden" size={84} />
              <span className="flex flex-1 flex-col">
                <span className="mk-display text-[clamp(24px,3vw,34px)] leading-none text-[#b85f0c]">Hayat Bilgisi Yolu</span>
                <span className="mt-1 text-[15px] font-extrabold text-[var(--mk-ink-soft)]">Kitaptaki 6 öğrenme alanı, konu konu: okulum, sağlığım, ailem, ülkem, doğa, bilim ve sanat. Bol etkinlik ve oyun!</span>
              </span>
              <span className="mk-candy !min-h-[56px] !px-6 !text-[20px]" style={{ ['--c' as string]: 'var(--mk-orange)', ['--c-dark' as string]: 'var(--mk-orange-dark)' }}>Başla</span>
            </motion.button>
          )}
          {(() => {
            const y = yolFor(subject, g)
            return y && !serbest ? <YolBandi y={y} /> : null
          })()}
          {g === 1 && subject === 'turkce' && <HarfYolu />}
          {groups.map(([theme, list]) => (
            <section key={theme}>
              <h2 className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1 shadow" style={{ color: s.accentDark }}>
                <span className="text-[12px] font-black uppercase tracking-wide opacity-70">Tema</span>
                <span className="mk-display text-[18px]">{theme}</span>
              </h2>
              <div className="grid grid-cols-2 gap-x-[clamp(10px,1.6vw,20px)] gap-y-8 md:grid-cols-3 xl:grid-cols-4">
                {list.map((game) => {
                  const i = idx++
                  const best = gameResults[game.id]?.best ?? 0
                  const m = mastery(skills[game.skill])
                  const codes = game.meb[g]
                  const lk = lockedBy(game)
                  return (
                    <motion.button
                      key={game.id}
                      initial={{ y: 50, opacity: 0, scale: 0.85 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{ delay: 0.12 + i * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
                      whileHover={{ y: -8, rotate: i % 2 ? 1 : -1 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => open(game)}
                      aria-label={game.title}
                      className="relative flex aspect-[5/4] flex-col items-center justify-center gap-1 rounded-[26px] p-3 pb-6 text-center"
                      style={{
                        ...kartYuzeyi(s.accent),
                      }}
                    >
                      <div>
                        <Obj name={game.icon} size={'clamp(52px, 6.5vw, 80px)'} />
                      </div>
                      <span className="mk-display text-[clamp(17px,1.9vw,23px)] leading-[1.05] text-ink">{game.title}</span>
                      <span className="text-[clamp(12px,1.2vw,14px)] font-extrabold leading-tight text-[var(--mk-ink-soft)]">{game.blurb}</span>
                      <span className="mt-0.5"><Yildizlar n={best} size={20} /></span>
                      {/* doğrulanmamış kazanım kodu ekranda gösterilmez */}
                      {codes && codes.length > 0 && !codes[0].startsWith('TODO') && (
                        <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-black text-[var(--mk-ink-soft)] shadow" title="MEB öğrenme çıktısı">
                          {codes[0]}
                        </span>
                      )}
                      {paketKilidi(game.id) ? (
                        <span className="absolute inset-0 grid place-items-center rounded-[22px] bg-[rgba(255,250,240,0.6)]">
                          <PaketEtiketi />
                        </span>
                      ) : lk && (
                        <span className="absolute inset-0 grid place-items-center rounded-[22px] bg-[rgba(255,250,240,0.72)]">
                          <span className="flex items-center gap-1 rounded-full bg-white px-3 py-1 shadow">
                            <LockIcon name="lock" size={22} shadow={false} />
                            <span className="mk-display text-[14px] text-[var(--mk-ink-soft)]">{lk === 'j' ? 'Tüm harflerden sonra' : `“${lk}” harfinden sonra`}</span>
                          </span>
                        </span>
                      )}
                      {m > 0 && <span className="absolute left-2 top-2 rounded-full bg-[var(--mk-green)] px-2 py-0.5 text-[11px] font-black text-white shadow">Ustalık %{Math.round(m * 100)}</span>}
                      <span className="mk-display absolute -bottom-4 flex min-h-[38px] items-center gap-1.5 rounded-full px-5 text-[16px] leading-none text-white" style={{ background: MOR, boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,0.35), 0 4px 0 #4f22a8, 0 8px 12px rgba(50,30,110,0.25)' }}>
                        Oyna <Ok />
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

/** 2. sınıf ve sonrası: dersin kitap yolu bandı */
function YolBandi({ y }: { y: Yol }) {
  const go = useGame((st) => st.go)
  const etkinlik = y.adalar.reduce((n, a) => n + a.acts.filter((x) => !x.oyun).length, 0)
  const oyun = y.adalar.reduce((n, a) => n + a.acts.filter((x) => x.oyun).length, 0)
  return (
    <motion.button
      onClick={() => {
        sfx('whoosh')
        go({ name: 'yol', yol: y.id })
      }}
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center gap-[clamp(10px,2vw,16px)] rounded-[28px] border-[3px] p-[clamp(10px,2.400vw,16px)] text-left"
      style={{ borderColor: '#fff', background: `color-mix(in oklab, ${y.renk} 20%, white)`, boxShadow: `0 10px 22px color-mix(in oklab, ${y.renk} 22%, transparent)` }}
      aria-label={y.baslik}
    >
      <Obj name={y.icon} size="clamp(48px,14vw,84px)" />
      <span className="flex flex-1 flex-col">
        <span className="mk-display text-[clamp(20px,3vw,34px)] leading-[1.05]" style={{ color: y.koyu }}>
          {y.sinif}. Sınıf {y.baslik}
        </span>
        <span className="mt-1 text-[15px] font-extrabold text-[var(--mk-ink-soft)]">
          <span className="max-sm:hidden">{y.aciklama} </span>{y.adalar.length} ada · {etkinlik} etkinlik · {oyun} oyun
        </span>
      </span>
      <span className="mk-candy shrink-0 !min-h-[56px] !px-[clamp(16px,3vw,24px)] !text-[clamp(17px,2.600vw,20px)]" style={{ ['--c' as string]: y.renk, ['--c-dark' as string]: y.koyu }}>
        Başla
      </span>
    </motion.button>
  )
}
