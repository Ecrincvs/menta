/**
 * DENEY EKRANI — iki aşama: Deneyi Yap → Neden Böyle Oldu? (deneye doğrudan başlanır, önce soru sorulmaz)
 * Simülasyonlar sınıf sınıf ayrı dosyalarda (lazy); burada yönerge, ipucu, efekt ve ödül yönetilir.
 */
import { sureDolduysaDon } from '../state/sureKilidi'
import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { Backdrop } from '../components/Backdrop'
import { Confetti } from '../components/fx/Confetti'
import { BackButton, CandyButton } from '../components/ui/Controls'
import { Obj } from '../components/ui/Obj'
import { sfx } from '../audio/sfx'
import { rewardsFor } from '../learning/mastery'
import { deneyAc } from '../odeme/erisim'
import { badgeById, type Badge } from '../rewards/badges'
import { useGame } from '../state/store'
import { deneyBul, deneyKaydi, sonrakiDeney, type Deney } from './experimentsData'
import { DeneyDuzeni, SonucYeni, type Sonuc } from './DeneyDuzeni'
import type { YeniDeneyProps } from './deneyler/Fasulye'
import { EfektBaglami, type DeneyProps, type Efekt } from './parcalar'
import { labSes } from './soundEffects'
import { SesDugmesi } from './SesDugmesi'

type Bilesen = ComponentType<DeneyProps>
/** deney kimliği → simülasyon */
export const SIMULASYON: Record<string, Bilesen> = {
}

const EVRELER = ['Deneyi Yap', 'Neden Böyle Oldu?']
/** referans tasarımı yapılan deneyler (tam ekran yeni düzen) */
const YENI_TASARIM: Record<string, { zemin: string; tilki: string; ikon: string[]; tam?: boolean; Deney: ComponentType<YeniDeneyProps> }> = {
  fasulye: { zemin: '/assets/art/lab/01/oda.webp', tilki: '/assets/art/lab/01/tilki.webp', ikon: ['seedling', 'sparkles'], Deney: lazy(() => import('./deneyler/Fasulye').then((m) => ({ default: m.FasulyeDeneyi }))) },
  yuzme: { zemin: '/assets/art/lab/02/oda.webp', tilki: '/assets/art/lab/02/tilki.webp', ikon: ['droplet', 'yelkenli'], Deney: lazy(() => import('./deneyler/Yuzme').then((m) => ({ default: m.YuzmeDeneyi }))) },
  renkler: { zemin: '/assets/art/lab/03/oda.webp', tilki: '/assets/art/lab/03/tilki.webp', ikon: ['palette', 'sparkles'], tam: true, Deney: lazy(() => import('./deneyler/Renkler').then((m) => ({ default: m.RenklerDeneyi }))) },
  besinler: { zemin: '/assets/art/lab/04/mutfak.webp', tilki: '/assets/art/lab/04/tilki.webp', ikon: ['apple', 'broccoli'], tam: true, Deney: lazy(() => import('./deneyler/Besinler').then((m) => ({ default: m.BesinlerDeneyi }))) },
  trafik: { zemin: '/assets/art/lab/05/cadde.webp', tilki: '/assets/art/lab/05/tilki.webp', ikon: ['trafficlight', 'walking'], tam: true, Deney: lazy(() => import('./deneyler/Trafik').then((m) => ({ default: m.TrafikDeneyi }))) },
  'gizemli-kutu': { zemin: '/assets/art/lab/06/sinif.webp', tilki: '/assets/art/lab/06/tilki.webp', ikon: ['bell', 'lemon'], tam: true, Deney: lazy(() => import('./deneyler/GizemliKutu').then((m) => ({ default: m.GizemliKutuDeneyi }))) },
  mevsimler: { zemin: '/assets/art/lab/07/park.webp', tilki: '/assets/art/lab/07/tilki.webp', ikon: ['sun', 'snowflake'], tam: true, Deney: lazy(() => import('./deneyler/Mevsimler').then((m) => ({ default: m.MevsimlerDeneyi }))) },
  'geri-donusum': { zemin: '/assets/art/lab/08/park.webp', tilki: '/assets/art/lab/08/tilki.webp', ikon: ['seedling', 'tree'], tam: true, Deney: lazy(() => import('./deneyler/GeriDonusum').then((m) => ({ default: m.GeriDonusumDeneyi }))) },
  pusula: { zemin: '/assets/art/lab/09/masa.webp', tilki: '/assets/art/lab/09/tilki.webp', ikon: ['compass', 'earth'], tam: true, Deney: lazy(() => import('./deneyler/Pusula').then((m) => ({ default: m.PusulaDeneyi }))) },
  'dogal-yapay': { zemin: '/assets/art/lab/10/dogal.webp', tilki: '/assets/art/lab/10/tilki.webp', ikon: ['tree', 'houses'], tam: true, Deney: lazy(() => import('./deneyler/DogalYapay').then((m) => ({ default: m.DogalYapayDeneyi }))) },
  tatlar: { zemin: '/assets/art/lab/11/oda.webp', tilki: '/assets/art/lab/11/tilki.webp', ikon: ['lemon', 'honey'], tam: true, Deney: lazy(() => import('./deneyler/Tatlar').then((m) => ({ default: m.TatlarDeneyi }))) },
  'itme-cekme': { zemin: '/assets/art/lab/12/lab.webp', tilki: '/assets/art/lab/12/tilki.webp', ikon: ['microscope', 'gear'], tam: true, Deney: lazy(() => import('./deneyler/Kuvvet').then((m) => ({ default: m.KuvvetDeneyi }))) },
  haller: { zemin: '/assets/art/lab/13/lab.webp', tilki: '/assets/art/lab/13/tilki.webp', ikon: ['ice', 'droplet'], tam: true, Deney: lazy(() => import('./deneyler/Haller').then((m) => ({ default: m.HallerDeneyi }))) },
  'bardak-telefon': { zemin: '/assets/art/lab/14/sinif.webp', tilki: '/assets/art/lab/14/tilki.webp', ikon: ['bell', 'music'], tam: true, Deney: lazy(() => import('./deneyler/Ses').then((m) => ({ default: m.SesDeneyi }))) },
  golge: { zemin: '/assets/art/lab/15/salon.webp', tilki: '/assets/art/lab/15/tilki.webp', ikon: ['bulb', 'dino'], tam: true, Deney: lazy(() => import('./deneyler/Golge').then((m) => ({ default: m.GolgeDeneyi }))) },
  miknatis: { zemin: '/assets/art/lab/16/fabrika.webp', tilki: '/assets/art/lab/16/tilki.webp', ikon: ['magnet', 'gear'], tam: true, Deney: lazy(() => import('./deneyler/Miknatis').then((m) => ({ default: m.MiknatisDeneyi }))) },
  surtunme: { zemin: '/assets/art/lab/17/sinif.webp', tilki: '/assets/art/lab/17/tilki.webp', ikon: ['car', 'ruler'], tam: true, Deney: lazy(() => import('./deneyler/Surtunme').then((m) => ({ default: m.SurtunmeDeneyi }))) },
  'besin-testi': { zemin: '/assets/art/lab/18/sinif.webp', tilki: '/assets/art/lab/18/tilki.webp', ikon: ['egg', 'milk'], tam: true, Deney: lazy(() => import('./deneyler/BesinTesti').then((m) => ({ default: m.BesinTestiDeneyi }))) },
  devre: { zemin: '/assets/art/lab/19/masa.webp', tilki: '/assets/art/lab/19/tilki.webp', ikon: ['bulb', 'battery'], tam: true, Deney: lazy(() => import('./deneyler/Devre').then((m) => ({ default: m.DevreDeneyi }))) },
  dunya: { zemin: '/assets/art/lab/20/uzay.webp', tilki: '/assets/art/lab/20/tilki.webp', ikon: ['earth', 'sun'], tam: true, Deney: lazy(() => import('./deneyler/Dunya').then((m) => ({ default: m.DunyaDeneyi }))) },
}

export function DeneyScreen({ id }: { id: string }) {
  const d = deneyBul(id)
  const [tur, setTur] = useState(0)
  if (!d) return null
  return <Akis key={tur} d={d} yeniden={() => { if (!sureDolduysaDon()) setTur((t) => t + 1) }} />
}

function Akis({ d, yeniden }: { d: Deney; yeniden: () => void }) {
  const [evre, setEvre] = useState(0)
  const [adim, setAdim] = useState(0)
  const [not, setNot] = useState<{ metin: string; hata: boolean } | null>(null)
  const [efektler, setEfektler] = useState<Efekt[]>([])
  const [sonuc, setSonuc] = useState<Sonuc | null>(null)
  const hatalar = useRef(0)
  const basla = useRef(0)
  const kaydir = useRef<HTMLDivElement>(null)
  const zaman = useRef<ReturnType<typeof setTimeout>[]>([])
  const notZamani = useRef<ReturnType<typeof setTimeout>>(undefined)
  const sira = useRef(0)
  useEffect(() => {
    const l = zaman.current
    return () => {
      l.forEach(clearTimeout)
      clearTimeout(notZamani.current)
    }
  }, [])
  useEffect(() => {
    if (evre === 0) basla.current = Date.now()
    kaydir.current?.scrollTo({ top: 0 })
  }, [evre])

  const bildir = useCallback((metin: string, hata: boolean) => {
    setNot({ metin, hata })
    clearTimeout(notZamani.current)
    notZamani.current = setTimeout(() => setNot(null), hata ? 3800 : 2600)
  }, [])
  const hata = useCallback((m: string) => {
    hatalar.current++
    labSes('boop')
    bildir(m, true)
  }, [bildir])
  const soyle = useCallback((m: string) => bildir(m, false), [bildir])
  const bitir = useCallback((k: number) => {
    setAdim((a) => (a === k ? k + 1 : a))
    setNot((n) => (n?.hata ? null : n)) // eski ipucu yeni yönergeyi kapatmasın
  }, [])
  const patlat = useCallback<DeneyProps['patlat']>((yazi, x = 400, y = 200, tur = 'yildiz') => {
    const no = ++sira.current
    setEfektler((l) => [...l.slice(-3), { id: no, yazi, x, y, tur }])
    zaman.current.push(setTimeout(() => setEfektler((l) => l.filter((e) => e.id !== no)), 1700))
  }, [])

  const tamam = adim >= d.adimlar.length
  const bitirDeney = () => {
    if (sonuc) return
    const h = hatalar.current
    const yildiz = h <= 1 ? 3 : h <= 4 ? 2 : 1
    const kayit = deneyKaydi(d.id)
    const st = useGame.getState()
    const odul = rewardsFor(yildiz, d.adimlar.length, !st.gameResults[kayit])
    st.finishGame({ gameId: kayit, stars: yildiz, accuracy: d.adimlar.length / (d.adimlar.length + h), seconds: Math.round((Date.now() - basla.current) / 1000), coins: odul.coins, xp: odul.xp })
    // yeni rozetler üstteki bildirim yerine sonuç kartında gösterilir
    const rozetler = useGame.getState().badgeQueue.map((x) => badgeById(x)).filter((b): b is Badge => !!b)
    useGame.setState({ badgeQueue: [] })
    setSonuc({ yildiz, cicek: odul.coins, rozetler })
    setEvre(1)
  }
  const yeni = YENI_TASARIM[d.id]
  if (yeni)
    return (
      <>
        <DeneyDuzeni d={d} evre={evre} ikon={yeni.ikon} tam={yeni.tam}>
          {evre === 0 && (
            <Suspense fallback={<p className="py-16 text-center text-[20px] font-bold">Deney masası hazırlanıyor…</p>}>
              <yeni.Deney adim={adim} bitir={bitir} hata={hata} soyle={soyle} mesaj={not} sonuca={bitirDeney} />
            </Suspense>
          )}
          {evre === 1 && sonuc && <SonucYeni d={d} zemin={yeni.zemin} tilki={yeni.tilki} sonuc={sonuc} yeniden={yeniden} />}
        </DeneyDuzeni>
        {evre === 1 && <Confetti count={70} />}
      </>
    )
  const Sim = SIMULASYON[d.id]

  return (
    <div className="absolute inset-0 text-[#1b2559]">
      <Backdrop kind={d.arka} />
      <div ref={kaydir} className="absolute inset-0 z-10 overflow-y-auto overflow-x-hidden">
        <div className="mx-auto flex min-h-full w-full max-w-[1060px] flex-col gap-[clamp(8px,1.2vw,14px)] px-[clamp(10px,2.4vw,24px)] pb-6 pt-[clamp(10px,1.6vw,18px)]">
          <header className="flex items-center gap-2.5">
            <BackButton label="Deneyden çık" />
            <div className="mk-card flex min-w-0 flex-1 items-center justify-center !rounded-full px-4 py-2">
              <h1 className="mk-title min-w-0 text-center text-[clamp(17px,2.7vw,30px)] !leading-tight">{d.ad}</h1>
            </div>
            <SesDugmesi />
          </header>
          <ol className="flex justify-center gap-1.5" aria-label="Deneyin aşamaları">
            {EVRELER.map((e, i) => (
              <li key={e} aria-current={i === evre ? 'step' : undefined} className={`mk-display flex items-center gap-1.5 rounded-full px-[clamp(8px,1.6vw,16px)] py-1 text-[clamp(12px,1.6vw,17px)] ${i === evre ? 'bg-[#7a55ea] text-white' : i < evre ? 'bg-[#d8f3cc] text-[#22590f]' : 'bg-white/85 text-[#5b6486]'}`}>
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/90 text-[13px] text-[#1b2559]">{i < evre ? '✓' : i + 1}</span>
                <span className="leading-tight">{e}</span>
              </li>
            ))}
          </ol>

          {evre === 0 && (
            <EfektBaglami.Provider value={efektler}>
              <Menta metin={not?.metin ?? (tamam ? 'Harikasın, deney tamam! Şimdi nedenini öğrenelim.' : d.adimlar[adim])} tur={not ? (not.hata ? 'hata' : 'bilgi') : 'adim'} adim={Math.min(adim, d.adimlar.length)} toplam={d.adimlar.length} />
              <Suspense fallback={<p className="mk-display py-16 text-center text-[20px]">Deney masası hazırlanıyor…</p>}>
                <div className="flex flex-col gap-[clamp(8px,1.2vw,14px)]" style={{ pointerEvents: tamam ? 'none' : undefined }}>
                  <Sim adim={adim} bitir={bitir} hata={hata} soyle={soyle} patlat={patlat} />
                </div>
              </Suspense>
              {tamam && (
                <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9, type: 'spring' }} className="sticky bottom-3 z-30 flex justify-center">
                  <CandyButton color="green" onClick={bitirDeney}>Neden böyle oldu?</CandyButton>
                </motion.div>
              )}
            </EfektBaglami.Provider>
          )}

          {evre === 1 && sonuc && <SonucKarti d={d} sonuc={sonuc} yeniden={yeniden} />}
        </div>
      </div>
      {evre === 1 && <Confetti count={70} />}
    </div>
  )
}

/** tilki + konuşma balonu: yönerge, ipucu ya da yorum */
function Menta({ metin, tur, adim, toplam }: { metin: string; tur: 'adim' | 'hata' | 'bilgi'; adim: number; toplam: number }) {
  const renk = tur === 'hata' ? '#ffb38a' : tur === 'bilgi' ? '#a9dcf7' : '#d5c6fb'
  return (
    <div className="mx-auto flex w-full max-w-[820px] items-end gap-2">
      <img src="/assets/art/lab/tilki.webp" alt="Bilim insanı Menta" draggable={false} className="h-[clamp(62px,9vw,94px)] w-auto shrink-0" />
      <div className="relative mb-1 flex min-h-[60px] min-w-0 flex-1 items-center rounded-[22px] border-[3px] bg-white px-4 py-2 shadow-[0_6px_16px_rgba(90,70,140,0.14)]" style={{ borderColor: renk }}>
        <AnimatePresence mode="wait">
          <motion.p key={metin} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} aria-live="polite" className="mk-display text-[clamp(16px,2.1vw,22px)] leading-snug">
            {metin}
          </motion.p>
        </AnimatePresence>
        <span className="ml-auto flex shrink-0 gap-1 pl-2" role="img" aria-label={`${toplam} adımın ${adim} tanesi bitti`}>
          {Array.from({ length: toplam }, (_, i) => <span key={i} className="h-3 w-3 rounded-full" style={{ background: i < adim ? '#5bc236' : i === adim ? '#ff9a2e' : '#ddd6ec' }} />)}
        </span>
      </div>
    </div>
  )
}

function SonucKarti({ d, sonuc, yeniden }: { d: Deney; sonuc: Sonuc; yeniden: () => void }) {
  const go = useGame((s) => s.go)
  useEffect(() => {
    labSes('alkis')
    sfx('zafer')
    const t = [1, 2, 3].map((k) => setTimeout(() => k <= sonuc.yildiz && sfx('star'), 500 + k * 320))
    return () => t.forEach(clearTimeout)
  }, [sonuc.yildiz])
  const siradaki = sonrakiDeney(d)
  return (
    <motion.section initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 20 }} className="mk-card mx-auto my-auto w-full max-w-[860px] p-[clamp(14px,2.6vw,28px)]" aria-label="Deney tamamlandı">
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <div className="flex gap-1" role="img" aria-label={`${sonuc.yildiz} yıldız`}>
          {[1, 2, 3].map((k) => (
            <motion.span key={k} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.45 + k * 0.3, type: 'spring', stiffness: 260, damping: 13 }}>
              <Obj name="star" size={'clamp(46px,7vw,66px)'} gri={k > sonuc.yildiz} />
            </motion.span>
          ))}
        </div>
        <span className="mk-display flex items-center gap-2 rounded-full bg-[#fff0c2] px-4 py-1.5 text-[20px] text-[#6b4300]"><Obj name="star" size={28} shadow={false} /> +{sonuc.yildiz} Başarı Puanı</span>
        <span className="mk-display flex items-center gap-2 rounded-full bg-[#eadfff] px-4 py-1.5 text-[20px] text-[#4a30bd]"><Obj name="flower" size={28} shadow={false} /> +{sonuc.cicek} Çiçek</span>
      </div>
      {sonuc.rozetler.map((b) => (
        <p key={b.id} className="mk-display mt-3 flex items-center justify-center gap-2 rounded-[16px] bg-[#fff6d8] px-4 py-2 text-[17px] text-[#6b4300]">
          <Obj name="medal" size={30} shadow={false} /> Yeni rozet: {b.title} (+{b.reward} çiçek)
        </p>
      ))}
      <div className="mt-4 flex items-end gap-3">
        <img src="/assets/art/lab/tilki.webp" alt="" draggable={false} className="hidden h-[150px] w-auto shrink-0 sm:block" />
        <div className="min-w-0 flex-1">
          <h2 className="mk-title text-[clamp(21px,3vw,30px)] !leading-tight">{d.neden.baslik}</h2>
          <p className="mt-1.5 text-[clamp(16px,2vw,20px)] font-bold leading-snug">{d.neden.metin}</p>
          <ul className="mt-3 flex flex-col gap-2">
            {d.neden.maddeler.map((m) => (
              <li key={m} className="flex items-start gap-2.5 rounded-[14px] bg-[#f3effd] px-3 py-2 text-[clamp(15px,1.8vw,18px)] font-bold leading-snug">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#5bc236] text-[14px] text-white" aria-hidden>✓</span>
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-3 flex items-start gap-2 rounded-[14px] bg-[#fff4e2] px-3 py-2 text-[15px] font-bold leading-snug text-[#6b3d00]">
        <Obj name="house" size={26} shadow={false} /> <span><b>Evde:</b> {d.evde}</span>
      </p>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        <CandyButton color="sky" onClick={yeniden} className="!min-h-[58px] !text-[18px]">Yeniden dene</CandyButton>
        <CandyButton color="purple" onClick={() => go({ name: 'panel', sekme: 'lab' })} className="!min-h-[58px] !text-[18px]">Menta Lab</CandyButton>
        {siradaki && <CandyButton color="green" onClick={() => void deneyAc(siradaki.id)} className="!min-h-[58px] !text-[18px]">Sıradaki deney</CandyButton>}
      </div>
    </motion.section>
  )
}
