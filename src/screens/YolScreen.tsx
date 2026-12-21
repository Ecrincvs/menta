/**
 * ADA YOLU — kitap temalarını/öğrenme alanlarını birer "ada" olarak gösteren ortak ekranlar
 * (Matematik Yolu, Hayat Bilgisi Yolu).
 * Harita: kıvrımlı yol üzerinde adalar (hepsi açık; kitap sırası önerilir).
 * Ada ekranı: sıralı etkinlikler (sırayla açılır) + sonda oyun(lar) (oyunlar baştan açık).
 */
import { MOLA, molaSirasi } from '../content/mola'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Backdrop, type BackdropKind } from '../components/Backdrop'
import { Hud } from '../components/Hud'
import { BackButton, WoodSign } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import type { MascotPose } from '../characters/Mascot'
import type { GameMeta, Grade, SubjectId } from '../content/types'
import { gamesFor } from '../content/games'
import { OYUN_BILGI, oyunTuruKimlikten } from '../content/oyunTuru'
import type { Screen } from '../state/store'
import { useGame } from '../state/store'
import { etkinlikAc, useKilit } from '../odeme/erisim'
import { PaketEtiketi } from '../components/PaketUyarisi'
import { sfx } from '../audio/sfx'
import { speak } from '../audio/speech'

export interface Ada {
  id: string
  no: number
  title: string
  color: string
  dark: string
  icon: string
}
export interface YolConfig {
  title: string
  icon: string
  color: string
  backdrop: BackdropKind
  /** "Tema" / "Alan" */
  unit: string
  adalar: Ada[]
  oyunlari: (id: string) => { tema: Ada; acts: GameMeta[]; games: GameMeta[] }
  adaScreen: (id: string) => Screen
  host: (pose: MascotPose, size: number) => ReactNode
  hostName: string
  doneMsg: string
  /** verilirse haritanın sonunda dersin serbest oyunlarına (ders ekranı) geçiş gösterilir */
  subject?: SubjectId
  /** haritanın üstünde gösterilen başka bir yola geçiş (ör. 1. sınıf Türkçede Okuma Yazma Yolu) */
  ustBaglanti?: { ad: string; alt: string; icon: string; screen: Screen }
}

function Stars({ n, size = 18 }: { n: number; size?: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} yıldız`}>
      {[1, 2, 3].map((s) => (
        <svg key={s} viewBox="0 0 24 24" width={size} height={size} aria-hidden>
          <path d="M12 1.5 L14.9 8.6 L22.5 9.2 L16.7 14.1 L18.5 21.6 L12 17.6 L5.5 21.6 L7.3 14.1 L1.5 9.2 L9.1 8.6 Z" fill={s <= n ? '#ffd23f' : '#e4def0'} stroke={s <= n ? '#e8a40c' : '#d3cbe6'} strokeWidth="1.5" />
        </svg>
      ))}
    </span>
  )
}

const progressOf = (cfg: YolConfig, temaId: string, results: Record<string, unknown>) => {
  const { acts, games } = cfg.oyunlari(temaId)
  const done = acts.filter((a) => results[a.id]).length
  return { done, total: acts.length, gamesDone: games.filter((g) => results[g.id]).length, games: games.length }
}

// ───────────────────────── HARİTA
export function YolHarita({ cfg }: { cfg: YolConfig }) {
  const { gameResults, go, grade } = useGame()
  const serbest = cfg.subject ? gamesFor(cfg.subject, (grade ?? 1) as Grade).length : 0
  const next = cfg.adalar.find((t) => {
    const p = progressOf(cfg, t.id, gameResults)
    return p.done < p.total || p.gamesDone < p.games
  })
  const msg = next ? `Sıradaki ada: ${next.no}. ${cfg.unit} · ${next.title}` : cfg.doneMsg

  return (
    <div className="absolute inset-0">
      <Backdrop kind={cfg.backdrop} />
      <header className="absolute inset-x-0 top-0 z-20 flex flex-wrap items-start justify-between gap-x-2 gap-y-1.5 p-3 sm:p-4 md:flex-nowrap">
        <BackButton />
        <div className="order-last flex w-full min-w-0 justify-center md:order-none md:mt-2 md:w-auto md:flex-1">
          <WoodSign icon={cfg.icon} color={cfg.color}>
            {cfg.title}
          </WoodSign>
        </div>
        <Hud />
      </header>


      <div className="absolute inset-x-0 bottom-0 top-[clamp(128px,34vw,150px)] z-10 overflow-y-auto overflow-x-hidden px-[clamp(14px,3vw,32px)] pb-10 md:top-[112px]">
        {cfg.ustBaglanti && (
          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              sfx('whoosh')
              go(cfg.ustBaglanti!.screen)
            }}
            aria-label={cfg.ustBaglanti.ad}
            className="mx-auto mb-3 flex w-[min(560px,100%)] items-center gap-3 rounded-[26px] border-[3px] border-[#f3b3ae] bg-[#fff1ef] p-2.5 pr-4 text-left shadow-[0_8px_18px_rgba(240,80,74,0.16)]"
          >
            <span className="grid h-[clamp(48px,7vw,62px)] w-[clamp(48px,7vw,62px)] shrink-0 place-items-center rounded-[18px] bg-white">
              <Obj name={cfg.ustBaglanti.icon} size={'70%'} shadow={false} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="mk-display text-[clamp(18px,2.2vw,24px)] leading-tight text-[#b8302c]">{cfg.ustBaglanti.ad}</span>
              <span className="text-[clamp(13px,1.4vw,15px)] font-bold leading-snug text-[#1b2559]/75">{cfg.ustBaglanti.alt}</span>
            </span>
            <span className="mk-display grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f0504a] text-[20px] text-white" aria-hidden>
              ›
            </span>
          </motion.button>
        )}
        <p className="mk-display mx-auto mb-3 w-max max-w-full rounded-full bg-white/85 px-4 py-1.5 text-center text-[clamp(14px,1.6vw,18px)] text-[#1b2559] shadow-[0_4px_12px_rgba(70,50,140,0.10)]" aria-live="polite">
          {msg}
        </p>
        <div className="relative mx-auto flex max-w-[860px] flex-col gap-4 pt-2">
          {/* yol */}
          <svg className="pointer-events-none absolute left-1/2 top-10 h-[calc(100%-80px)] w-[60%] -translate-x-1/2" viewBox="0 0 100 700" preserveAspectRatio="none" aria-hidden>
            <path d="M30 0 C 90 60, 90 100, 70 150 S 10 250, 30 300 S 90 400, 70 450 S 10 550, 30 600 S 80 680, 60 700" stroke="#fff" strokeOpacity="0.75" strokeWidth="6" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
          </svg>
          {cfg.adalar.flatMap((t, i) => {
            const p = progressOf(cfg, t.id, gameResults)
            const complete = p.done === p.total && p.gamesDone === p.games
            const isNext = next?.id === t.id
            const mola = molaSirasi(i, cfg.adalar.length, cfg.subject === 'matematik' && (useGame.getState().grade ?? 1) >= 2)
            return [
              <motion.button
                key={t.id}
                initial={{ x: i % 2 ? 60 : -60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.08 * i, type: 'spring', stiffness: 220, damping: 20 }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  sfx('whoosh')
                  go(cfg.adaScreen(t.id))
                }}
                aria-label={`${t.no}. ${cfg.unit}: ${t.title}, ${p.done} / ${p.total} etkinlik`}
                className={`relative flex w-[min(560px,100%)] items-center gap-[clamp(10px,3vw,16px)] rounded-[30px] p-3 pr-[clamp(12px,4vw,20px)] text-left ${i % 2 ? 'self-end' : 'self-start'}`}
                style={{ background: '#fffaf4', boxShadow: isNext ? `0 0 0 4px ${t.color}, 0 14px 26px rgba(90,80,120,0.14)` : '0 12px 22px rgba(90,80,120,0.14)' }}
              >
                {isNext && <motion.span className="absolute inset-0 rounded-[30px]" animate={{ boxShadow: [`0 0 0 0 ${t.color}66`, `0 0 0 16px ${t.color}00`] }} transition={{ duration: 1.5, repeat: Infinity }} />}
                <span className="relative grid h-[clamp(64px,20vw,92px)] w-[clamp(64px,20vw,92px)] shrink-0 place-items-center rounded-[clamp(20px,6vw,26px)]" style={{ background: `radial-gradient(circle at 35% 25%, #ffffff88 0%, ${t.color} 50%, ${t.dark} 100%)`, boxShadow: `0 6px 16px rgba(90,80,120,0.12)` }}>
                  <Obj name={t.icon} size={'63%'} />
                  <span className="mk-display absolute -left-2 -top-2 grid h-9 w-9 place-items-center rounded-full border-[3px] border-white text-[18px] text-white" style={{ background: t.dark }}>
                    {t.no}
                  </span>
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-[12px] font-black uppercase tracking-wider" style={{ color: t.dark }}>
                    {t.no}. {cfg.unit}
                  </span>
                  <span className="mk-display text-[clamp(17px,5.4vw,24px)] leading-tight [overflow-wrap:anywhere]">{t.title}</span>
                  <span className="flex items-center gap-2">
                    <span className="h-3 flex-1 overflow-hidden rounded-full bg-[#ece6f5]">
                      <span className="block h-full rounded-full" style={{ width: `${(p.done / p.total) * 100}%`, background: t.color }} />
                    </span>
                    <span className="text-[13px] font-black text-[var(--mk-ink-soft)]">
                      {p.done}/{p.total}
                    </span>
                  </span>
                  <span className="flex items-center gap-1 text-[13px] font-extrabold text-[var(--mk-ink-soft)]">
                    <Obj name="videogame" size={18} shadow={false} /> {p.gamesDone}/{p.games} oyun
                  </span>
                </span>
                {complete && <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-[var(--mk-green)] text-[16px] font-black text-white shadow">✓</span>}
              </motion.button>,
              mola && (
                <motion.button
                  key={`mola-${t.id}`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    sfx('whoosh')
                    go({ name: 'mola', oyun: mola })
                  }}
                  aria-label={`Mola oyunu: ${MOLA[mola].ad}`}
                  className="relative flex max-w-full items-center gap-3 self-center rounded-full border-[3px] border-[#b9a8ee] bg-white py-1.5 pl-2 pr-6 shadow-[0_5px_0_#cdbff0,0_12px_18px_rgba(70,50,140,0.14)]"
                >
                  <span className="mk-display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#5b3fd6] text-[16px] tracking-tight text-white">{MOLA[mola].kisa}</span>
                  <span className="flex min-w-0 flex-col items-start text-left leading-tight">
                    <span className="text-[12px] font-black uppercase tracking-wider text-[#5b3fd6]">Mola oyunu</span>
                    <span className="mk-display text-[clamp(16px,4.8vw,20px)]">{MOLA[mola].ad} · {MOLA[mola].alt}</span>
                  </span>
                </motion.button>
              ),
            ]
          })}
          {cfg.subject && serbest > 0 && (
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                sfx('whoosh')
                go({ name: 'subject', subject: cfg.subject!, serbest: true })
              }}
              aria-label="Serbest oyunlar"
              className="relative mt-2 flex items-center gap-3 self-center rounded-full bg-[#fffaf4] py-2 pl-3 pr-6 shadow-[0_10px_18px_rgba(90,80,120,0.14)]"
            >
              <Obj name="videogame" size={40} shadow={false} />
              <span className="flex flex-col items-start leading-tight">
                <span className="mk-display text-[20px]">Serbest Oyunlar</span>
                <span className="text-[13px] font-extrabold text-[var(--mk-ink-soft)]">Bu dersin {serbest} oyunu daha var</span>
              </span>
            </motion.button>
          )}
        </div>
      </div>
    </div>
  )
}

// ───────────────────────── TEMA ADASI
export function YolAda({ cfg, temaId }: { cfg: YolConfig; temaId: string }) {
  const { gameResults } = useGame()
  const { tema: t, acts, games } = cfg.oyunlari(temaId)
  const done = (id: string) => !!gameResults[id]
  const doneN = acts.filter((g) => done(g.id)).length
  const nextIdx = acts.findIndex((g) => !done(g.id))
  const allDone = nextIdx === -1
  // oyunlar etkinlikleri beklemeden her zaman açık
  const gamesOpen = true
  const { tam, paketKilidi } = useKilit()
  const msg = !allDone && paketKilidi(acts[nextIdx].id)
    ? 'Ücretsiz etkinlikleri bitirdin, harikasın! Bu adanın devamı Menta Plus’ta. Diğer adaların ilk 4 etkinliği de seni bekliyor.'
    : allDone
    ? games.every((g) => done(g.id))
      ? `Bu adayı tamamladın! İstediğin etkinliği tekrar oynayabilirsin.`
      : `Bütün etkinlikleri bitirdin! Şimdi oyun zamanı: ${games.map((g) => g.title).join(' ve ')}!`
    : doneN === 0
      ? `${t.title} adasına hoş geldin! İlk etkinlikle başlayalım.`
      : `Harika gidiyorsun! Sıradaki: ${acts[nextIdx].title}.${games.some((g) => paketKilidi(g.id)) ? '' : ' Oyunlar da açık!'}`

  const open = (id: string, locked: boolean) => {
    if (locked && !paketKilidi(id)) {
      sfx('wrong')
      speak('Önce sıradaki etkinliği bitirelim!')
      return
    }
    void etkinlikAc(id) // paket dışındaysa uyarı gösterir
  }

  return (
    <div className="absolute inset-0">
      <Backdrop kind={cfg.backdrop} />
      <header className="absolute inset-x-0 top-0 z-20 flex flex-wrap items-start justify-between gap-x-2 gap-y-1.5 p-3 sm:p-4 md:flex-nowrap">
        <BackButton />
        <div className="order-last flex w-full min-w-0 justify-center md:order-none md:mt-2 md:w-auto md:flex-1">
          <WoodSign icon={t.icon} color={t.color}>
            {`${t.no}. ${t.title}`}
          </WoodSign>
        </div>
        <Hud />
      </header>

      <div className="absolute inset-x-0 bottom-0 top-[clamp(128px,34vw,150px)] z-10 overflow-y-auto overflow-x-hidden px-[clamp(14px,3vw,32px)] pb-6 md:top-[112px]">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-[clamp(14px,2vw,22px)]">
        <aside className="flex shrink-0 flex-row items-center gap-4">
          <motion.div
            initial={{ scale: 0.6, rotate: -8 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            className="relative grid h-[clamp(84px,14vw,120px)] w-[clamp(84px,14vw,120px)] shrink-0 place-items-center rounded-[28px] text-white"
            style={{ background: `radial-gradient(circle at 35% 25%, #ffffff66 0%, ${t.color} 45%, ${t.dark} 100%)`, boxShadow: `0 16px 26px rgba(90,80,120,0.14)`, border: '6px solid #fff' }}
          >
            <Obj name={t.icon} size={'62%'} shadow={false} />
            <span className="mk-display absolute left-2.5 top-1.5 text-[clamp(20px,3vw,28px)]" style={{ textShadow: '0 3px 0 rgba(0,0,0,0.2)' }}>
              {t.no}
            </span>
          </motion.div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="mk-card p-3">
              <div className="mb-1 flex items-center justify-between text-[14px] font-black text-[var(--mk-ink-soft)]">
                <span>İlerleme</span>
                <span>
                  {doneN}/{acts.length}
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-[#ece6f5]">
                <motion.div className="h-full rounded-full" style={{ background: t.color }} initial={{ width: 0 }} animate={{ width: `${(doneN / acts.length) * 100}%` }} transition={{ duration: 0.8, delay: 0.3 }} />
              </div>
              <p className="mt-2 text-[clamp(13px,1.4vw,16px)] font-bold leading-snug text-[#1b2559]" aria-live="polite">
                {msg}
              </p>
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {acts.map((g, k) => {
              const isDone = done(g.id)
              const ucretli = paketKilidi(g.id)
              const locked = ucretli || (!tam && nextIdx !== -1 && k > nextIdx)
              const isNext = k === nextIdx
              const best = gameResults[g.id]?.best ?? 0
              return (
                <motion.button
                  key={g.id}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.04 * k, type: 'spring', stiffness: 260, damping: 20 }}
                  whileHover={!locked ? { y: -4 } : {}}
                  whileTap={!locked ? { scale: 0.96 } : {}}
                  onClick={() => open(g.id, locked)}
                  aria-label={`${k + 1}. ${g.title}${ucretli ? ', Menta Plus ile açılır' : locked ? ', kilitli' : isDone ? `, ${best} yıldız` : ''}`}
                  className="relative flex min-h-[132px] flex-col items-center justify-start gap-1 rounded-[24px] px-3 pb-3 pt-4 text-center"
                  style={{
                    background: locked ? '#efeaf6' : '#fffaf4',
                    boxShadow: isNext ? `0 0 0 4px ${t.color}` : locked ? '0 4px 0 #d9d4e4' : '0 5px 0 #e7e0f2',
                  }}
                >
                  <span className="mk-display absolute left-2 top-2 grid h-8 w-8 place-items-center rounded-full text-[16px] text-white" style={{ background: locked ? '#b9b3cc' : t.color }}>
                    {k + 1}
                  </span>
                  {isNext && <motion.span className="absolute inset-0 rounded-[24px]" animate={{ boxShadow: [`0 0 0 0 ${t.color}66`, `0 0 0 14px ${t.color}00`] }} transition={{ duration: 1.4, repeat: Infinity }} />}
                  {/* telefonda iç içe filtre ve saydamlık görseli kaydırıp kaybediyordu: görselde tek filtre, kartta saydamlık yok */}
                  <Obj name={g.icon} size={52} shadow={false} gri={locked} />
                  <span className={`mk-display flex min-h-[2.5em] max-w-full items-center text-[17px] leading-tight [overflow-wrap:anywhere] ${locked ? 'text-[#1b2559]/60' : ''}`}>{g.title}</span>
                  {ucretli ? <PaketEtiketi /> : locked ? <Obj name="lock" size={22} shadow={false} /> : <Stars n={best} />}
                  {isDone && <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-[var(--mk-green)] text-[14px] font-black text-white shadow">✓</span>}
                </motion.button>
              )
            })}
            {games.map((game, gi) => {
              const tur = oyunTuruKimlikten(game.id, t.no, gi)
              const bilgi = tur ? OYUN_BILGI[tur] : null
              return (
                <motion.button
                  key={game.id}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.04 * (acts.length + gi), type: 'spring', stiffness: 260, damping: 20 }}
                  whileHover={gamesOpen ? { y: -4, scale: 1.02 } : {}}
                  whileTap={gamesOpen ? { scale: 0.96 } : {}}
                  onClick={() => open(game.id, !gamesOpen)}
                  aria-label={`Oyun: ${game.title}${bilgi ? ', ' + bilgi.ad : ''}${gamesOpen ? '' : ', kilitli'}`}
                  className="relative col-span-2 flex min-h-[132px] items-center justify-center gap-4 overflow-hidden rounded-[24px] border-[3px] border-[#f0b25a] p-4 text-left"
                  style={{ background: gamesOpen ? 'linear-gradient(135deg,#fff3d6 0%,#ffe2ad 100%)' : '#ebe7f1', boxShadow: '0 10px 22px rgba(240,160,60,0.22)' }}
                >
                  <span className="relative grid h-[84px] w-[84px] shrink-0 place-items-center rounded-[22px] bg-white/80">
                    <Obj name={gamesOpen ? (bilgi?.icon ?? game.icon) : 'lock'} size={58} shadow={false} gri={!gamesOpen} />
                  </span>
                  <span className="relative flex min-w-0 flex-col items-start">
                    <span className="rounded-full bg-[#ff9a2e] px-2.5 py-0.5 text-[12px] font-black uppercase tracking-wider text-white">{bilgi ? `Oyun · ${bilgi.ad}` : 'Oyun'}</span>
                    <span className="mk-title mt-1 text-[clamp(22px,2.6vw,28px)] leading-tight">{game.title}</span>
                    {bilgi && <span className="text-[14px] font-extrabold text-[var(--mk-ink-soft)]">{bilgi.nasil}</span>}
                    {paketKilidi(game.id) ? <PaketEtiketi /> : gamesOpen ? <Stars n={gameResults[game.id]?.best ?? 0} size={20} /> : <span className="text-[14px] font-extrabold opacity-90">Bütün etkinlikleri bitirince açılır</span>}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </main>
        </div>
      </div>
    </div>
  )
}
