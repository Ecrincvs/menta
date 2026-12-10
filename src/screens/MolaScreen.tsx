/**
 * MOLA OYUNLARI — dersten bağımsız iki strateji oyunu: XOX ve SOS (çocuk Fındık'a karşı oynar).
 * Yol haritalarında adaların arasına ve ana sayfadaki Dersler bölümüne yerleştirilir; puan, yıldız, can yoktur.
 */
import { motion } from 'framer-motion'
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { KARAKTERLER } from '../yarisma/motor'
import { Rozet } from './yarisma/parcalar'
import { Avatar } from '../characters/Avatar'
import { Mascot } from '../characters/Mascot'
import { BackButton, WoodSign } from '../components/ui/Controls'
import { useGame } from '../state/store'
import { sfx } from '../audio/sfx'
import { sonucYaz } from '../state/karne'

import { MOLA, type MolaOyun } from '../content/mola'
import { SayiBirlestir } from './SayiBirlestir'
import { SoloTest } from './SoloTest'
import { Satranc } from './Satranc'
import { HazirSohbet } from './HazirSohbet'
import { KizmaBirader, kizmaRakipleri } from './KizmaBirader'
import { Kurallar } from './Kurallar'
import { bosSutunlar, bosTahta, botHamle, dortlu, dusecekYer, dusur, SATIR, SUTUN, type Hucre } from './dortSira'
export type { MolaOyun }
const INK = '#1b2559'
/** rakip: varsayılan Fındık; arkadaşla oynanıyorsa o kaşif karakteri */
const RakipCtx = createContext<{ ad: string; avatar: string | null }>({ ad: 'Fındık', avatar: null })

export function MolaScreen({ oyun, rakip }: { oyun: MolaOyun; rakip?: string }) {
  // Kızma Birader'de birden çok arkadaş çağrılabilir (virgülle ayrılmış adlar); sohbet ilk arkadaşla
  const k = KARAKTERLER.find((x) => x.ad === (rakip ?? '').split(',')[0])
  // dar ekranda kurallar ve mesajlar alttan açılan panelde; geniş ekranda yanda sabit
  const [panel, setPanel] = useState<'kural' | 'sohbet' | null>(null)
  // okunmamış mesaj: kutu kapalıyken gelenler düğmede kırmızı bildirim olarak görünür
  const [okunmamis, setOkunmamis] = useState(0)
  const panelRef = useRef(panel)
  panelRef.current = panel
  const panelDugme = 'mk-display grid h-11 place-items-center rounded-full border-2 border-[#b9a8ee] bg-white px-3 text-[14px] shadow-[0_4px_10px_rgba(70,50,140,0.12)]'
  return (
    <RakipCtx.Provider value={k ? { ad: k.ad, avatar: k.avatar } : { ad: 'Fındık', avatar: null }}>
    <div className="absolute inset-0 overflow-y-auto bg-[linear-gradient(180deg,#e4dcfa_0%,#d8e5fb_100%)]" style={{ color: INK }}>
      <header className="flex items-start gap-2 px-3 pb-1 pt-2 sm:gap-3 sm:p-4">
        <BackButton />
        <div className="mt-1 min-w-0">
          <WoodSign icon={oyun === 'xox' ? 'puzzle' : oyun === 'sos' ? 'abc' : oyun === 'solo' ? 'target' : oyun === 'satranc' ? 'trophy' : oyun === 'kizma' || oyun === 'dort' ? 'puzzle' : 'abacus'}>{MOLA[oyun].ad}</WoodSign>
        </div>
        <div className="ml-auto mt-1 flex shrink-0 gap-1.5">
          <button onClick={() => setPanel('kural')} aria-label="Kurallar" className={`${panelDugme} lg:hidden`}>
            ?
          </button>
          {/* mesajlar her ekranda üstteki düğmeyle açılır (yanda açık durmaz) */}
          <button onClick={() => { setOkunmamis(0); setPanel(panel === 'sohbet' ? null : 'sohbet') }} aria-label={okunmamis ? `Mesajlar: ${okunmamis} yeni` : 'Mesajlar'} aria-expanded={panel === 'sohbet'} className={`${panelDugme} relative grid-flow-col`}>
            {okunmamis > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-[22px] min-w-[22px] place-items-center rounded-full border-2 border-white bg-[#ef4444] px-1 text-[12px] font-black leading-none text-white">{okunmamis}</span>}
            💬<span className="ml-1 hidden sm:inline">Mesajlar</span>
          </button>
        </div>
      </header>
      <div className="mx-auto flex w-[min(1220px,98vw)] flex-col items-center gap-2.5 px-2 pb-3 sm:gap-4 sm:pb-8 lg:flex-row lg:items-start lg:justify-center">
        <div className="flex w-[min(880px,96vw)] min-w-0 flex-col items-center gap-2 sm:gap-4 lg:w-auto lg:flex-1">{oyun === 'dort' ? <DortSira /> : oyun === 'xox' ? <Xox /> : oyun === 'sos' ? <Sos /> : oyun === 'solo' ? <SoloTest /> : oyun === 'kizma' ? <KizmaBirader rakipler={kizmaRakipleri(rakip)} /> : oyun === 'satranc' ? <Satranc rakip={k ? { ad: k.ad, avatar: k.avatar } : undefined} /> : <SayiBirlestir rakip={k ? { ad: k.ad, avatar: k.avatar } : undefined} />}</div>
        {panel && <div className={`fixed inset-0 z-30 bg-[#1f1a4d]/35 ${panel === 'kural' ? 'lg:hidden' : 'lg:bg-transparent'}`} onClick={() => setPanel(null)} />}
        {/* mesajlar: telefonda alttan açılan panel, geniş ekranda düğmenin altında açılan kutu */}
        <div className={`${panel === 'sohbet' ? 'flex' : 'hidden'} fixed inset-x-0 bottom-0 z-40 max-h-[80dvh] flex-col items-center gap-3 overflow-y-auto rounded-t-[28px] bg-[#f3effd] p-4 pb-6 shadow-[0_-12px_40px_rgba(40,25,110,0.3)] lg:inset-x-auto lg:bottom-auto lg:right-4 lg:top-[72px] lg:max-h-[calc(100dvh-90px)] lg:rounded-[28px] lg:p-3 lg:shadow-[0_18px_44px_rgba(40,25,110,0.3)]`}>
          <button onClick={() => setPanel(null)} className="mk-display self-end rounded-full bg-white px-4 py-1.5 text-[14px] shadow" style={{ color: INK }}>
            Kapat ×
          </button>
          <HazirSohbet key={oyun} onGelen={() => panelRef.current !== 'sohbet' && setOkunmamis((n) => Math.min(9, n + 1))} rakipAd={k?.ad ?? 'Fındık'} rakipResim={k ? <Rozet avatar={k.avatar} size={36} /> : <Mascot pose="idle" size={34} />} />
        </div>
        <div className={`${panel === 'kural' ? 'fixed inset-x-0 bottom-0 z-40 flex max-h-[80dvh] flex-col items-center gap-3 overflow-y-auto rounded-t-[28px] bg-[#f3effd] p-4 pb-6 shadow-[0_-12px_40px_rgba(40,25,110,0.3)]' : 'hidden'} lg:static lg:z-auto lg:flex lg:max-h-none lg:shrink-0 lg:flex-col lg:items-center lg:gap-3 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none`}>
          <button onClick={() => setPanel(null)} className="mk-display self-end rounded-full bg-white px-4 py-1.5 text-[14px] shadow lg:hidden" style={{ color: INK }}>
            Kapat ×
          </button>
          <Kurallar key={`k-${oyun}`} oyun={oyun} zorla={panel === 'kural'} />
        </div>
      </div>
    </div>
    </RakipCtx.Provider>
  )
}

/* ---------------------------------------------------------------- ortak: skor tabelası */
function Skor({ ben, findik, sira, bitti }: { ben: number; findik: number; sira: 'ben' | 'findik'; bitti: boolean }) {
  const avatar = useGame((s) => s.avatar)
  const nickname = useGame((s) => s.nickname)
  const rakip = useContext(RakipCtx)
  const kutu = (aktif: boolean) => `flex items-center gap-2 rounded-[22px] border-[3px] bg-white px-3 py-1.5 transition ${aktif ? 'border-[#5b3fd6] shadow-[0_8px_18px_rgba(91,63,214,0.28)]' : 'border-[#dccff5] opacity-80'}`
  return (
    <div className="flex items-center gap-3">
      <div className={kutu(!bitti && sira === 'ben')}>
        <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-[#dcf1ff]">
          <Avatar config={avatar} bust size={48} />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[13px] font-extrabold opacity-70">{nickname}</span>
          <span className="mk-display text-[26px] leading-none">{ben}</span>
        </span>
      </div>
      <span className="mk-display text-[20px] opacity-60">–</span>
      <div className={kutu(!bitti && sira === 'findik')}>
        <span className="flex flex-col items-end leading-tight">
          <span className="text-[13px] font-extrabold opacity-70">{rakip.ad}</span>
          <span className="mk-display text-[26px] leading-none">{findik}</span>
        </span>
        {rakip.avatar ? <Rozet avatar={rakip.avatar} size={52} /> : <Mascot pose={!bitti && sira === 'findik' ? 'think' : 'idle'} size={52} />}
      </div>
    </div>
  )
}
const Dugme = ({ children, onClick }: { children: string; onClick: () => void }) => (
  <button
    onClick={() => {
      sfx('tap')
      onClick()
    }}
    className="mk-display rounded-full bg-[#5b3fd6] px-6 py-2.5 text-[20px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)] active:scale-95"
  >
    {children}
  </button>
)

/* ================================================================ XOX */
const UCLU = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
type Tas = 'X' | 'O' | null
const kazanan = (t: Tas[]) => UCLU.find(([a, b, c]) => t[a] && t[a] === t[b] && t[a] === t[c]) ?? null

function Xox() {
  const rakip = useContext(RakipCtx)
  const [tahta, setTahta] = useState<Tas[]>(() => Array(9).fill(null))
  const [sira, setSira] = useState<'ben' | 'findik'>('ben')
  const [skor, setSkor] = useState({ ben: 0, findik: 0 })
  const [ilk, setIlk] = useState<'ben' | 'findik'>('ben') // her elde başlayan değişir
  const cizgi = useMemo(() => kazanan(tahta), [tahta])
  const dolu = tahta.every(Boolean)
  const bitti = !!cizgi || dolu
  useEffect(() => {
    if (dolu && !cizgi) sfx('bitis'), sonucYaz([[rakip.ad, 'b']], 'b')
  }, [dolu, cizgi]) // eslint-disable-line react-hooks/exhaustive-deps

  const koy = (i: number, tas: 'X' | 'O') => {
    const yeni = [...tahta]
    yeni[i] = tas
    setTahta(yeni)
    const k = kazanan(yeni)
    if (k) {
      sfx(tas === 'X' ? 'zafer' : 'bitis')
      sonucYaz([[rakip.ad, tas === 'X' ? 'g' : 'm']], tas === 'X' ? 'g' : 'm')
      setSkor((s) => (tas === 'X' ? { ...s, ben: s.ben + 1 } : { ...s, findik: s.findik + 1 }))
    } else setSira(tas === 'X' ? 'findik' : 'ben')
  }
  // Fındık'ın hamlesi: kazanabiliyorsa kazanır, çoğunlukla engeller, yoksa orta/köşe/rastgele (yenilebilir zorlukta)
  useEffect(() => {
    if (sira !== 'findik' || bitti) return
    const t = setTimeout(() => {
      const bos = tahta.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0)
      const tamamla = (tas: Tas) => UCLU.map(([a, b, c]) => [a, b, c].filter((i) => tahta[i] === tas).length === 2 ? [a, b, c].find((i) => !tahta[i]) : undefined).find((i) => i !== undefined)
      const kazan = tamamla('O')
      const engel = tamamla('X')
      const sec = kazan ?? (engel !== undefined && Math.random() < 0.75 ? engel : undefined) ?? (bos.includes(4) && Math.random() < 0.6 ? 4 : bos[Math.floor(Math.random() * bos.length)])
      sfx('pop')
      koy(sec, 'O')
    }, 700)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sira, bitti, tahta])

  const yeniEl = () => {
    const b = ilk === 'ben' ? 'findik' : 'ben'
    setIlk(b)
    setTahta(Array(9).fill(null))
    setSira(b)
  }
  const durum = cizgi ? (tahta[cizgi[0]] === 'X' ? 'Kazandın! Üçünü yan yana dizdin.' : `Bu eli ${rakip.ad} aldı. Bir daha dene!`) : dolu ? 'Berabere! İkiniz de iyi oynadınız.' : sira === 'ben' ? 'Sıra sende: bir kareye X koy.' : `${rakip.ad} düşünüyor…`

  return (
    <>
      <Skor ben={skor.ben} findik={skor.findik} sira={sira} bitti={bitti} />
      <p className="mk-display text-center text-[clamp(17px,2.2vw,22px)]" aria-live="polite">{durum}</p>
      <div className="grid grid-cols-3 gap-2 rounded-[28px] border-2 border-[#b9a8ee] bg-white p-3 shadow-[0_6px_0_#c3b3ee,0_22px_38px_rgba(70,50,140,0.22)]" role="grid" aria-label="XOX tahtası">
        {tahta.map((v, i) => {
          const kazandi = cizgi?.includes(i)
          return (
            <button
              key={i}
              disabled={!!v || sira !== 'ben' || bitti}
              onClick={() => {
                sfx('tap')
                koy(i, 'X')
              }}
              aria-label={`${Math.floor(i / 3) + 1}. satır ${(i % 3) + 1}. sütun: ${v ?? 'boş'}`}
              className={`grid h-[clamp(64px,min(17vh,26vw),128px)] w-[clamp(64px,min(17vh,26vw),128px)] place-items-center rounded-[20px] border-[3px] transition ${kazandi ? 'border-[#3fb24a] bg-[#e3f5d6]' : 'border-[#e6defb] bg-[#f6f2fd]'} ${!v && sira === 'ben' && !bitti ? 'hover:bg-[#ece6fb]' : ''}`}
            >
              {v && (
                <motion.span initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 16 }} className="mk-display text-[clamp(40px,min(10vh,16vw),78px)] leading-none" style={{ color: v === 'X' ? '#5b3fd6' : '#ff9a2e' }}>
                  {v}
                </motion.span>
              )}
            </button>
          )
        })}
      </div>
      {bitti && <Dugme onClick={yeniEl}>Yeni El</Dugme>}
      <p className="hidden max-w-[520px] text-center text-[14px] font-bold opacity-70 sm:block">Üç işareti yatay, dikey ya da çapraz yan yana ilk dizen kazanır. Sen X’sin, {rakip.ad} O.</p>
    </>
  )
}

/* ================================================================ SOS */
const N = 5
const YONLER = [[1, 0], [0, 1], [1, 1], [1, -1]]
type Harf = 'S' | 'O' | null
interface Uclu { a: number; b: number; c: number }
/** k karesine `h` harfi konunca oluşan SOS üçlüleri */
function olusan(t: Harf[], k: number, h: 'S' | 'O'): Uclu[] {
  const x = k % N, y = Math.floor(k / N)
  const al = (xx: number, yy: number) => (xx < 0 || yy < 0 || xx >= N || yy >= N ? null : xx === x && yy === y ? h : t[yy * N + xx])
  const no = (xx: number, yy: number) => yy * N + xx
  const out: Uclu[] = []
  for (const [dx, dy] of YONLER) {
    if (h === 'O') {
      if (al(x - dx, y - dy) === 'S' && al(x + dx, y + dy) === 'S') out.push({ a: no(x - dx, y - dy), b: k, c: no(x + dx, y + dy) })
    } else {
      for (const s of [1, -1]) if (al(x + dx * s, y + dy * s) === 'O' && al(x + 2 * dx * s, y + 2 * dy * s) === 'S') out.push({ a: k, b: no(x + dx * s, y + dy * s), c: no(x + 2 * dx * s, y + 2 * dy * s) })
    }
  }
  return out
}

function Sos() {
  const rakip = useContext(RakipCtx)
  const [tahta, setTahta] = useState<Harf[]>(() => Array(N * N).fill(null))
  const [sira, setSira] = useState<'ben' | 'findik'>('ben')
  const [harf, setHarf] = useState<'S' | 'O'>('S')
  const [skor, setSkor] = useState({ ben: 0, findik: 0 })
  const [cizgiler, setCizgiler] = useState<(Uclu & { kim: 'ben' | 'findik' })[]>([])
  const bitti = tahta.every(Boolean)
  useEffect(() => {
    if (bitti) {
      setTimeout(() => sfx(skor.ben > skor.findik ? 'zafer' : 'bitis'), 350)
      const s = skor.ben > skor.findik ? 'g' : skor.ben < skor.findik ? 'm' : 'b'
      sonucYaz([[rakip.ad, s]], s)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bitti])

  const koy = (k: number, h: 'S' | 'O', kim: 'ben' | 'findik') => {
    const yeni = olusan(tahta, k, h)
    const t = [...tahta]
    t[k] = h
    setTahta(t)
    if (yeni.length) {
      sfx('correct')
      setCizgiler((c) => [...c, ...yeni.map((u) => ({ ...u, kim }))])
      setSkor((s) => ({ ...s, [kim]: s[kim] + yeni.length }))
      // SOS yapan bir kez daha oynar (sıra değişmez)
    } else setSira(kim === 'ben' ? 'findik' : 'ben')
  }
  // Fındık: SOS yapabiliyorsa yapar; yapamıyorsa çocuğa SOS fırsatı vermeyen bir hamle arar (bazen dalgınlık yapar)
  useEffect(() => {
    if (sira !== 'findik' || bitti) return
    const z = setTimeout(() => {
      const bos = tahta.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0)
      const hamleler = bos.flatMap((k) => (['S', 'O'] as const).map((h) => ({ k, h, puan: olusan(tahta, k, h).length })))
      const enIyi = Math.max(...hamleler.map((m) => m.puan))
      let sec = hamleler[Math.floor(Math.random() * hamleler.length)]
      if (enIyi > 0 && Math.random() < 0.85) sec = hamleler.filter((m) => m.puan === enIyi)[0]
      else if (Math.random() < 0.7) {
        const guvenli = hamleler.filter((m) => {
          const t = [...tahta]
          t[m.k] = m.h
          return !bos.some((b) => b !== m.k && (olusan(t, b, 'S').length || olusan(t, b, 'O').length))
        })
        if (guvenli.length) sec = guvenli[Math.floor(Math.random() * guvenli.length)]
      }
      sfx('pop')
      koy(sec.k, sec.h, 'findik')
    }, 800)
    return () => clearTimeout(z)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sira, bitti, tahta])

  const yeni = () => {
    setTahta(Array(N * N).fill(null))
    setCizgiler([])
    setSkor({ ben: 0, findik: 0 })
    setSira('ben')
  }
  const durum = bitti ? (skor.ben > skor.findik ? 'Kazandın! Daha çok SOS yaptın.' : skor.ben < skor.findik ? `Bu oyunu ${rakip.ad} aldı. Bir daha dene!` : 'Berabere! İkiniz de iyi oynadınız.') : sira === 'ben' ? 'Sıra sende: harfini seç, bir kareye koy.' : `${rakip.ad} düşünüyor…`
  const merkez = (k: number) => ({ x: ((k % N) + 0.5) * (100 / N), y: (Math.floor(k / N) + 0.5) * (100 / N) })

  return (
    <>
      <Skor ben={skor.ben} findik={skor.findik} sira={sira} bitti={bitti} />
      <p className="mk-display text-center text-[clamp(17px,2.2vw,22px)]" aria-live="polite">{durum}</p>
      <div className="flex items-center gap-2" role="radiogroup" aria-label="Koyacağın harf">
        <span className="text-[15px] font-extrabold opacity-70">Harfin:</span>
        {(['S', 'O'] as const).map((h) => (
          <button key={h} role="radio" aria-checked={harf === h} onClick={() => { sfx('tap'); setHarf(h) }} className={`mk-display grid h-14 w-14 place-items-center rounded-[16px] border-[3px] text-[30px] transition ${harf === h ? 'border-[#3a2a8c] bg-[#5b3fd6] text-white shadow-[0_6px_14px_rgba(91,63,214,0.35)]' : 'border-[#b9a8ee] bg-white'}`}>
            {h}
          </button>
        ))}
      </div>
      <div className="relative rounded-[28px] border-2 border-[#b9a8ee] bg-white p-3 shadow-[0_6px_0_#c3b3ee,0_22px_38px_rgba(70,50,140,0.22)]">
        <div className="relative grid gap-1.5" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }} role="grid" aria-label="SOS tahtası">
          {tahta.map((v, k) => (
            <button
              key={k}
              disabled={!!v || sira !== 'ben' || bitti}
              onClick={() => {
                sfx('tap')
                koy(k, harf, 'ben')
              }}
              aria-label={`${Math.floor(k / N) + 1}. satır ${(k % N) + 1}. sütun: ${v ?? 'boş'}`}
              className={`grid h-[clamp(40px,min(10.5vh,16vw),78px)] w-[clamp(40px,min(10.5vh,16vw),78px)] place-items-center rounded-[14px] border-2 border-[#e6defb] bg-[#f6f2fd] transition ${!v && sira === 'ben' && !bitti ? 'hover:bg-[#ece6fb]' : ''}`}
            >
              {v && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 18 }} className="mk-display text-[clamp(26px,5.6vh,44px)] leading-none">
                  {v}
                </motion.span>
              )}
            </button>
          ))}
          {/* oluşan SOS'ların üstünden geçen çizgiler: mor = çocuk, turuncu = Fındık */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {cizgiler.map((c, i) => {
              const a = merkez(c.a), b = merkez(c.c)
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={c.kim === 'ben' ? '#5b3fd6' : '#ff9a2e'} strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
            })}
          </svg>
        </div>
      </div>
      {bitti && <Dugme onClick={yeni}>Yeni Oyun</Dugme>}
      <p className="hidden max-w-[560px] text-center text-[14px] font-bold opacity-70 sm:block">Her hamlede S ya da O koy. Yatay, dikey ya da çapraz “S-O-S” yaparsan 1 puan alır ve bir kez daha oynarsın. Tahta dolunca çok puanı olan kazanır.</p>
    </>
  )
}

/* ================================================================ DÖRT SIRA */
function DortSira() {
  const rakip = useContext(RakipCtx)
  const [tahta, setTahta] = useState<Hucre[]>(bosTahta)
  const [sira, setSira] = useState<'ben' | 'findik'>('ben')
  const [skor, setSkor] = useState({ ben: 0, findik: 0 })
  const [ilk, setIlk] = useState<'ben' | 'findik'>('ben')
  const [son, setSon] = useState(-1) // en son düşen taş (düşme canlandırması için)
  const cizgi = useMemo(() => dortlu(tahta), [tahta])
  const dolu = bosSutunlar(tahta).length === 0
  const bitti = !!cizgi || dolu
  useEffect(() => {
    if (dolu && !cizgi) sfx('bitis'), sonucYaz([[rakip.ad, 'b']], 'b')
  }, [dolu, cizgi]) // eslint-disable-line react-hooks/exhaustive-deps

  const birak = (sutun: number, kim: 1 | 2) => {
    const yer = dusecekYer(tahta, sutun)
    const yeni = dusur(tahta, sutun, kim)
    if (!yeni) return
    setTahta(yeni)
    setSon(yer)
    if (dortlu(yeni)) {
      sfx(kim === 1 ? 'zafer' : 'bitis')
      sonucYaz([[rakip.ad, kim === 1 ? 'g' : 'm']], kim === 1 ? 'g' : 'm')
      setSkor((s) => (kim === 1 ? { ...s, ben: s.ben + 1 } : { ...s, findik: s.findik + 1 }))
    } else setSira(kim === 1 ? 'findik' : 'ben')
  }
  useEffect(() => {
    if (sira !== 'findik' || bitti) return
    const t = setTimeout(() => {
      sfx('pop')
      birak(botHamle(tahta), 2)
    }, 800)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sira, bitti, tahta])

  const yeniEl = () => {
    const b = ilk === 'ben' ? 'findik' : 'ben'
    setIlk(b)
    setTahta(bosTahta())
    setSon(-1)
    setSira(b)
  }
  const durum = cizgi ? (tahta[cizgi[0]] === 1 ? 'Kazandın! Dört taşını sıraya dizdin.' : `Bu eli ${rakip.ad} aldı. Bir daha dene!`) : dolu ? 'Berabere! İkiniz de iyi oynadınız.' : sira === 'ben' ? 'Sıra sende: bir sütuna dokun.' : `${rakip.ad} düşünüyor…`
  const boy = 'clamp(30px,min(11vw,8.6vh),74px)'

  return (
    <>
      <Skor ben={skor.ben} findik={skor.findik} sira={sira} bitti={bitti} />
      <p className="mk-display text-center text-[clamp(17px,2.2vw,22px)]" aria-live="polite">{durum}</p>
      <div className="flex gap-[clamp(3px,0.8vw,8px)] rounded-[26px] border-2 border-[#b9a8ee] bg-[#5b3fd6] p-[clamp(6px,1.4vw,14px)] shadow-[0_6px_0_#4530a8,0_22px_38px_rgba(70,50,140,0.25)]" role="group" aria-label="Dört Sıra tahtası">
        {Array.from({ length: SUTUN }, (_, c) => {
          const doluSutun = !!tahta[c]
          const oynanir = !doluSutun && sira === 'ben' && !bitti
          return (
            <button
              key={c}
              disabled={!oynanir}
              onClick={() => {
                sfx('tap')
                birak(c, 1)
              }}
              aria-label={`${c + 1}. sütun${doluSutun ? ' (dolu)' : ''}`}
              className={`flex flex-col gap-[clamp(3px,0.8vw,8px)] rounded-[16px] p-[2px] transition ${oynanir ? 'hover:bg-white/20 active:bg-white/30' : ''}`}
            >
              {Array.from({ length: SATIR }, (_, r) => {
                const i = r * SUTUN + c
                const v = tahta[i]
                return (
                  <span key={r} className="relative grid place-items-center overflow-hidden rounded-full bg-[#e9e3fb] shadow-[inset_0_3px_6px_rgba(40,25,110,0.35)]" style={{ width: boy, height: boy }}>
                    {v !== 0 && (
                      <motion.span
                        initial={i === son ? { y: `-${(r + 1) * 110}%` } : false}
                        animate={{ y: 0 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                        className={`block h-full w-full rounded-full border-[3px] ${cizgi?.includes(i) ? 'border-white ring-4 ring-[#3fe06a]' : 'border-black/10'}`}
                        style={{ background: v === 1 ? 'radial-gradient(circle at 35% 30%,#ffd76a,#ff9a2e)' : 'radial-gradient(circle at 35% 30%,#7fe0ff,#1f9fe0)' }}
                      />
                    )}
                  </span>
                )
              })}
            </button>
          )
        })}
      </div>
      {bitti && <Dugme onClick={yeniEl}>Yeni El</Dugme>}
      <p className="hidden max-w-[520px] text-center text-[14px] font-bold opacity-70 sm:block">Dört taşını yatay, dikey ya da çapraz yan yana ilk dizen kazanır. Senin taşların turuncu, {rakip.ad} mavi.</p>
    </>
  )
}
