/**
 * ADA YOLU — kitap temalarını/öğrenme alanlarını birer "ada" olarak gösteren ortak ekranlar
 * (Matematik Yolu, Hayat Bilgisi Yolu).
 * Harita: kıvrımlı yol üzerinde adalar (hepsi açık; kitap sırası önerilir).
 * Ada ekranı: sıralı etkinlikler (sırayla açılır) + sonda oyun(lar) (oyunlar baştan açık).
 */
import { MOLA, molaSirasi } from '../content/mola'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Hud } from '../components/Hud'
import { BackButton, WoodSign } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import type { GameMeta, Grade, SubjectId } from '../content/types'
import { gamesFor } from '../content/games'
import { OYUN_BILGI, oyunTuruKimlikten } from '../content/oyunTuru'
import type { Screen } from '../state/store'
import { useGame } from '../state/store'
import { etkinlikAc, useKilit } from '../odeme/erisim'
import { sfx } from '../audio/sfx'
import { speak } from '../audio/speech'
import { AdaDiski, Cubuk, EtkinlikKarti, KAYAN, MOR, Ok, OyunKarti, YolZemin, kartYuzeyi } from './yolTasarim'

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
  /** "Tema" / "Alan" */
  unit: string
  adalar: Ada[]
  oyunlari: (id: string) => { tema: Ada; acts: GameMeta[]; games: GameMeta[] }
  adaScreen: (id: string) => Screen
  /** verilirse haritanın sonunda dersin serbest oyunlarına (ders ekranı) geçiş gösterilir */
  subject?: SubjectId
  /** ada sayfasında etkinliklerin altındaki bölüm (konu tarama testleri) */
  ek?: (id: string) => ReactNode
  /** haritanın üstünde gösterilen başka bir yola geçiş (ör. 1. sınıf Türkçede Okuma Yazma Yolu) */
  ustBaglanti?: { ad: string; alt: string; icon: string; screen: Screen }
}

/** Haritadaki yol: durakların (data-durak) ortasından geçen kıvrımlı patika. Biten kısım mordur. */
function Patika({ kap, biten, anahtar }: { kap: React.RefObject<HTMLDivElement | null>; biten: number; anahtar: string }) {
  const [yol, setYol] = useState<{ w: number; h: number; d: string[] }>({ w: 0, h: 0, d: [] })
  useEffect(() => {
    const e = kap.current
    if (!e) return
    const olc = () => {
      // offset ölçüleri: giriş animasyonunun kaydırması sonucu değiştirmez
      const n = [...e.querySelectorAll<HTMLElement>('[data-durak]')].map((x) => {
        let l = x.offsetWidth / 2, t = x.offsetHeight / 2
        for (let y: HTMLElement | null = x; y && y !== e; y = y.offsetParent as HTMLElement | null) { l += y.offsetLeft; t += y.offsetTop }
        return [l, t]
      })
      setYol({ w: e.offsetWidth, h: e.offsetHeight, d: n.slice(1).map(([x, y], i) => { const [a, b] = n[i], m = (y - b) / 2, k = (i % 2 ? -1 : 1) * Math.min(34, e.offsetWidth * 0.045); return `M${a} ${b}C${a + k} ${b + m} ${x + k} ${y - m} ${x} ${y}` }) })
    }
    olc()
    const g = new ResizeObserver(olc)
    g.observe(e)
    return () => g.disconnect()
  }, [kap, anahtar])
  const hepsi = yol.d.join('')
  return (
    <svg width={yol.w} height={yol.h} className="pointer-events-none absolute left-0 top-0" fill="none" strokeLinecap="round" aria-hidden>
      <path d={hepsi} stroke="rgba(60,40,130,0.20)" strokeWidth="36" transform="translate(0 9)" />
      <path d={hepsi} stroke="#c9b8f3" strokeWidth="34" transform="translate(0 4)" />
      <path d={hepsi} stroke="#fffdf8" strokeWidth="34" />
      <path d={hepsi} stroke="#eee6fd" strokeWidth="24" />
      {biten > 0 && <path d={yol.d.slice(0, biten).join('')} stroke="#8a5ce6" strokeWidth="24" />}
      <path d={hepsi} stroke="#fff" strokeWidth="5" strokeDasharray="1 17" />
    </svg>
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
  const kap = useRef<HTMLDivElement>(null)
  const durum = cfg.adalar.map((t) => progressOf(cfg, t.id, gameResults))
  // yolun mor (biten) kısmı ilk bitmemiş adanın durağına kadar gelir; mola durakları da sayılır
  const ilkEksik = durum.findIndex((p) => p.done < p.total || p.gamesDone < p.games)
  const biten = cfg.adalar.slice(0, ilkEksik < 0 ? undefined : ilkEksik).reduce((n, _, i) => n + (molaSirasi(i, cfg.adalar.length, cfg.subject === 'matematik' && (grade ?? 1) >= 2) ? 2 : 1), 0)

  return (
    <div className="absolute inset-0">
      <YolZemin />
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3 sm:p-4 md:items-start">
        <BackButton />
        <div className="flex min-w-0 flex-1 justify-center md:mt-2">
          <WoodSign icon={cfg.icon} color={cfg.color}>
            {cfg.title}
          </WoodSign>
        </div>
        <Hud />
      </header>


      <div className="absolute inset-x-0 bottom-0 top-[88px] z-10 overflow-y-auto overflow-x-hidden px-[clamp(14px,3vw,32px)] pb-16 pt-4 md:top-[100px]" style={KAYAN}>
        {cfg.ustBaglanti && (
          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              sfx('whoosh')
              go(cfg.ustBaglanti!.screen)
            }}
            aria-label={cfg.ustBaglanti.ad}
            className="mx-auto mb-5 flex w-[min(980px,100%)] items-center gap-3 rounded-[26px] p-3 pr-4 text-left"
            style={kartYuzeyi('#f0504a')}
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
        <div ref={kap} className="relative mx-auto mt-2 flex max-w-[860px] flex-col gap-[clamp(20px,2.4vw,30px)] [--adim:clamp(4px,9vw_-_31px,96px)]">
          <Patika kap={kap} anahtar={cfg.title} biten={biten} />
          {cfg.adalar.flatMap((t, i) => {
            const p = durum[i]
            const complete = p.done === p.total && p.gamesDone === p.games
            const isNext = next?.id === t.id
            const mola = molaSirasi(i, cfg.adalar.length, cfg.subject === 'matematik' && (grade ?? 1) >= 2)
            const kay = [0, 1, 2, 1][i % 4] // duraklar sağa sola kıvrılır
            return [
              <motion.button
                key={t.id}
                initial={{ y: 34, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: Math.min(0.07 * i, 0.5), type: 'spring', stiffness: 220, damping: 22 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  sfx('whoosh')
                  go(cfg.adaScreen(t.id))
                }}
                aria-label={`${t.no}. ${cfg.unit}: ${t.title}, ${p.done} / ${p.total} etkinlik`}
                className="relative flex items-center gap-[clamp(10px,1.8vw,22px)] text-left"
                style={{ marginLeft: `calc(var(--adim) * ${kay})`, marginRight: `calc(var(--adim) * ${2 - kay})` }}
              >
                <span data-durak className="relative shrink-0">
                  {isNext && <motion.span className="absolute inset-0 rounded-full" animate={{ boxShadow: [`0 0 0 0 color-mix(in oklab, ${t.color} 55%, transparent)`, '0 0 0 20px transparent'] }} transition={{ duration: 1.6, repeat: Infinity }} />}
                  <AdaDiski boy="clamp(74px,11vw,122px)" renk={t.color} koyu={t.dark} icon={t.icon} no={t.no} bitti={complete} />
                </span>
                <span className="relative flex min-w-0 flex-1 items-center gap-3 rounded-[26px] p-[clamp(12px,1.5vw,20px)]" style={kartYuzeyi(t.color, isNext)}>
                  <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <span className="text-[12px] font-black uppercase leading-none tracking-wider" style={{ color: t.dark }}>
                      {t.no}. {cfg.unit}
                    </span>
                    <span className="mk-display text-[clamp(17px,2.2vw,26px)] leading-tight [overflow-wrap:anywhere]">{t.title}</span>
                    <span className="flex items-center gap-2.5">
                      <Cubuk oran={p.total ? p.done / p.total : 0} renk={t.color} />
                      <span className="text-[13px] font-black text-[#4a4f7a]">
                        {p.done}/{p.total}
                      </span>
                    </span>
                    <span className="flex items-center gap-1 text-[13px] font-extrabold text-[#4a4f7a]">
                      <Obj name="videogame" size={18} shadow={false} /> {p.gamesDone}/{p.games} oyun
                    </span>
                  </span>
                  <span className="grid h-[clamp(36px,4vw,50px)] w-[clamp(36px,4vw,50px)] shrink-0 place-items-center rounded-full text-[clamp(17px,1.8vw,22px)] shadow-[0_4px_10px_rgba(50,30,110,0.2)]" style={isNext ? { background: MOR, color: '#fff' } : { background: '#fff', color: t.dark }} aria-hidden>
                    <Ok />
                  </span>
                </span>
              </motion.button>,
              mola && (
                <motion.button
                  key={`mola-${t.id}`}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    sfx('whoosh')
                    go({ name: 'mola', oyun: mola })
                  }}
                  aria-label={`Mola oyunu: ${MOLA[mola].ad}`}
                  className="relative flex max-w-full items-center gap-3 self-start text-left"
                  style={{ marginLeft: `calc(var(--adim) * ${(kay + [0, 1, 2, 1][(i + 1) % 4]) / 2} + clamp(74px,11vw,122px) / 2 - 29px)` }}
                >
                  <span data-durak className="mk-display grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full border-4 border-white text-[17px] tracking-tight text-white" style={{ background: MOR, boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.4), 0 5px 0 #4f22a8, 0 10px 14px rgba(50,30,110,0.3)' }}>{MOLA[mola].kisa}</span>
                  <span className="flex min-w-0 flex-col items-start rounded-[20px] border-[2.5px] border-[#cbbcf5] bg-[linear-gradient(170deg,#fff,#efe7ff)] px-5 py-2 leading-tight shadow-[0_4px_0_#cbbcf5,0_12px_18px_rgba(70,50,140,0.14)]">
                    <span className="text-[12px] font-black uppercase tracking-wider text-[#5b3fd6]">Mola oyunu</span>
                    <span className="mk-display text-[clamp(16px,1.7vw,20px)]">{MOLA[mola].ad} · {MOLA[mola].alt}</span>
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
              className="relative mt-2 flex items-center gap-3 self-center rounded-full border-[2.5px] border-[#f0c25a] bg-[linear-gradient(170deg,#fffaf0,#ffe9ae)] py-2 pl-4 pr-6 shadow-[inset_0_2px_0_#fff,0_5px_0_#e3ad3c,0_14px_22px_rgba(200,140,30,0.22)]"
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
  const nextIdx = acts.findIndex((g) => !done(g.id))
  const { tam, paketKilidi } = useKilit()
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
      <YolZemin />
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3 sm:p-4 md:items-start">
        <BackButton />
        <div className="flex min-w-0 flex-1 justify-center md:mt-2">
          <WoodSign icon={t.icon} color={t.color}>
            {`${t.no}. ${t.title}`}
          </WoodSign>
        </div>
        <Hud />
      </header>

      <div className="absolute inset-x-0 bottom-0 top-[88px] z-10 overflow-y-auto overflow-x-hidden px-[clamp(14px,3vw,32px)] pb-14 pt-4 md:top-[100px]" style={KAYAN}>
        <div className="mx-auto flex max-w-[1080px] flex-col gap-[clamp(14px,2vw,22px)]">
        <main className="flex-1">
          <div className="grid grid-cols-2 gap-x-[clamp(12px,1.5vw,20px)] gap-y-[clamp(16px,1.8vw,24px)] sm:grid-cols-3 lg:grid-cols-4">
            {acts.map((g, k) => {
              const isDone = done(g.id)
              const ucretli = paketKilidi(g.id)
              const locked = ucretli || (!tam && nextIdx !== -1 && k > nextIdx)
              return <EtkinlikKarti key={g.id} no={k + 1} baslik={g.title} icon={g.icon} renk={t.color} koyu={t.dark} yildiz={gameResults[g.id]?.best ?? 0} bitti={isDone} sirada={k === nextIdx && !ucretli} kilit={locked} ucretli={ucretli} onClick={() => open(g.id, locked)} />
            })}
            {games.map((game, gi) => {
              const tur = oyunTuruKimlikten(game.id, t.no, gi)
              const bilgi = tur ? OYUN_BILGI[tur] : null
              return <OyunKarti key={game.id} sira={acts.length + gi} baslik={game.title} etiket={bilgi ? `Oyun · ${bilgi.ad}` : 'Oyun'} aciklama={bilgi?.nasil} icon={bilgi?.icon ?? game.icon} tur={tur} yildiz={gameResults[game.id]?.best ?? 0} ucretli={paketKilidi(game.id)} onClick={() => open(game.id, false)} />
            })}
          </div>
        </main>
        {cfg.ek?.(temaId)}
        </div>
      </div>
    </div>
  )
}
