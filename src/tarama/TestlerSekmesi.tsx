/**
 * TESTLER sayfası (menü): sınıfın bütün üniteleri ve konu tarama testleri. Tasarım proje sahibinin görselinden (docs/reference/testler-referans-3.png,
 * 2026-12-28): şeftali zemin, ince çerçeveli kartlar, açık renk “Testlere Git” düğmesi; simgeler o görselin kendisinden (scripts/art/testler-kirp.py).
 * Yazılar ince: başlık 600, gövde 500.
 */
import { AnimatePresence } from 'framer-motion'
import { useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { sfx } from '../audio/sfx'
import { Modal } from '../components/SettingsDialog'
import type { Grade, SubjectId } from '../content/types'
import { taramaAc, taramaKilitli, useErisim } from '../odeme/erisim'
import { DERS_ADI } from '../plan/plan'
import { useGame } from '../state/store'
import { SORU_SAYISI, testKimligi } from './hesap'
import { testDuzeyi, TEST_SAYISI } from './kayit'
import { useZayifKonular } from './konuAdlari'
import { sinifinTestleri, type TestAdasi, type TestYolu } from './yollar'

type Secim = SubjectId | 'tumu'
interface Birim { yol: TestYolu; ada: TestAdasi }
/** cubuk/dolu: [üst, alt] renk · yazi: başlık ve düğme yazısı · vurgu: yüzde ve ünite etiketi · zemin: [sol üst, sağ alt] · dugme: açık düğme · cerceve: ince kenar */
interface Renk { cubuk: [string, string]; dolu: [string, string]; yazi: string; vurgu: string; zemin: [string, string]; dugme: string; dalga: string; cerceve: string; golge: string }

const TURUNCU: Renk = { cubuk: ['#ff9a1f', '#f97400'], dolu: ['#f56a05', '#d24300'], yazi: '#5a1408', vurgu: '#c24a00', zemin: ['#fff2e6', '#ffeee0'], dugme: '#fbd9b8', dalga: '#ffd2ac', cerceve: '#f9cfae', golge: '214,110,50' }
const MAVI: Renk = { cubuk: ['#4a96ff', '#1c6fe8'], dolu: ['#4a80d4', '#2f5fb8'], yazi: '#10215e', vurgu: '#1550b8', zemin: ['#eaf3ff', '#e3eeff'], dugme: '#c6dcfa', dalga: '#d3e4ff', cerceve: '#bdd5f7', golge: '60,110,200' }
const YESIL: Renk = { cubuk: ['#86cc3a', '#5aa51f'], dolu: ['#5aa62c', '#3d8419'], yazi: '#16400f', vurgu: '#35740f', zemin: ['#f3faea', '#ebf5de'], dugme: '#d7e9c0', dalga: '#d5ecba', cerceve: '#c9e2ae', golge: '90,150,50' }
const MOR: Renk = { cubuk: ['#a56cf8', '#7a3ce6'], dolu: ['#8450ea', '#6430cf'], yazi: '#2c1266', vurgu: '#6a2bd0', zemin: ['#f6efff', '#efe6ff'], dugme: '#dfd0f8', dalga: '#e0d0ff', cerceve: '#d6c3f6', golge: '120,80,210' }
const PEMBE: Renk = { cubuk: ['#ff8fa3', '#e0405f'], dolu: ['#e8506a', '#c62d4c'], yazi: '#5e1022', vurgu: '#b52745', zemin: ['#fff0f2', '#ffe6ea'], dugme: '#fbced6', dalga: '#ffd2da', cerceve: '#f6bfc9', golge: '210,80,110' }
const KART_RENK = [TURUNCU, MAVI, YESIL, MOR]
const TEST_RENK = [...KART_RENK, PEMBE, MAVI]
const DERS_RENK: Record<SubjectId, Renk> = { turkce: TURUNCU, matematik: MAVI, hayat: YESIL, fen: MOR, tarih: PEMBE }
const SIMGE = '/assets/art/testler'
const Simge = ({ ad, className = '' }: { ad: string; className?: string }) => <img src={`${SIMGE}/${ad}.webp`} alt="" draggable={false} className={`object-contain ${className}`} />

const S = { ok: 'M4.500 12h14M13 6.500l5.500 5.500-5.500 5.500', asagi: 'M6 9.500l6 6 6-6', kapat: 'M6.500 6.500l11 11M17.500 6.500l-11 11' }
const Cizgi = ({ yol, className = '', kalin = 2 }: { yol: string; className?: string; kalin?: number }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={kalin} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden><path d={yol} /></svg>
const gecis = ([a, b]: [string, string]) => `linear-gradient(180deg, ${a}, ${b})`
const birimAdi = ({ yol, ada }: Birim) => `${ada.no}. ${yol.id === 'oy1' ? 'Harf Grubu' : 'Ünite'}`
const KART = 'relative overflow-hidden border-[1.500px]'
const kart = (r: Renk) => ({ background: `linear-gradient(150deg, ${r.zemin[0]}, ${r.zemin[1]})`, borderColor: r.cerceve, boxShadow: `0 6px 16px rgba(${r.golge},0.12)` })
const DOLU = 'flex min-h-[48px] items-center justify-center gap-2.5 rounded-full font-display text-[clamp(17px,1.400vw,20px)] font-semibold transition active:scale-[0.97]'
const dolu = (r: Renk) => ({ background: gecis(r.dolu), color: '#fff', boxShadow: `0 6px 14px rgba(${r.golge},0.32)` })

/** seçimler, testten dönünce aynı kalsın */
let sonDers: Secim = 'tumu'
let sonSinif: Grade = 1

export function TestlerSekmesi() {
  const rol = useGame((s) => s.rol), kendi = useGame((s) => s.grade), go = useGame((s) => s.go)
  const [secili, setSecili] = useState<Grade>(sonSinif)
  const [ders, setDers] = useState(sonDers)
  const [birim, setBirim] = useState<Birim | null>(null)
  const [rapor, setRapor] = useState<SubjectId | null>(null)
  const ogretmen = rol === 'ogretmen'
  const sinif = ogretmen ? secili : (kendi ?? 1)
  const dersler = useMemo(() => {
    const m = new Map<SubjectId, Birim[]>()
    for (const { yol, adalar } of sinifinTestleri(sinif)) if (adalar.length) m.set(yol.ders, [...(m.get(yol.ders) ?? []), ...adalar.map((ada) => ({ yol, ada }))])
    return [...m]
  }, [sinif])
  const acik: Secim = dersler.some(([d]) => d === ders) ? ders : 'tumu'
  const sec = (d: Secim) => { sfx('tap'); sonDers = d; setDers(d) }
  const kartlar = (l: Birim[]) => (
    <div className="grid grid-cols-2 gap-[clamp(9px,1.300vw,20px)] @max-[279px]:grid-cols-1 @min-[820px]:grid-cols-4">
      {l.map((b, i) => <UniteKarti key={b.yol.id + b.ada.id} birim={b} sira={i % 4} ac={() => { sfx('tap'); setBirim(b) }} />)}
    </div>
  )
  const SINIF = 'flex min-h-[50px] shrink-0 items-center rounded-full border-[1.500px] border-[#cfc0ec] bg-[linear-gradient(180deg,#fff,#f6f3ff)] font-display text-[clamp(16.500px,1.300vw,19px)] font-semibold shadow-[0_4px_12px_rgba(110,80,180,0.10)]'
  /** geniş sayfada ders düğmelerinin sağında, darda “Ünite Testleri” başlığının yanında */
  const sinifSec = (yer: string) => ogretmen ? (
    <label className={`${SINIF} ${yer} relative`}>
      <span className="sr-only">Sınıf seç</span>
      <select value={sinif} onChange={(e) => { const g = Number(e.target.value) as Grade; sfx('tap'); sonSinif = g; setSecili(g) }} className="min-h-[47px] cursor-pointer appearance-none rounded-full bg-transparent pl-8 pr-14">
        {[1, 2, 3, 4].map((g) => <option key={g} value={g}>{g}. Sınıf</option>)}
      </select>
      <Cizgi yol={S.asagi} kalin={2.6} className="pointer-events-none absolute right-5 w-5" />
    </label>
  ) : <button onClick={() => { sfx('tap'); go({ name: 'grade' }) }} aria-label={`${sinif}. Sınıf. Sınıfı değiştir`} className={`${SINIF} ${yer} gap-6 pl-8 pr-5`}>{sinif}. Sınıf<Cizgi yol={S.asagi} kalin={2.6} className="w-5" /></button>
  const baslik = (
    <div className="flex items-center justify-between gap-3">
      <h2 className="font-display text-[clamp(23px,2.300vw,34px)] font-semibold leading-tight">
        Ünite Testleri
        <span aria-hidden className="mt-0.5 block h-[5px] w-[clamp(70px,6.600vw,100px)] rounded-full bg-[linear-gradient(90deg,#f56a05_84%,#ffc79c_84%)]" />
      </h2>
      {/* telefonda sınıf zaten üstte yazar; öğretmen seçebilsin diye onda kalır */}
      <span className={`@min-[960px]:hidden ${ogretmen ? '' : 'max-[559px]:hidden'}`}>{sinifSec('')}</span>
    </div>
  )
  return (
    <>
      <section aria-label="Testler" className="@container relative flex flex-1 flex-col -mt-[52px] pc:mt-0 gap-[clamp(14px,1.500vw,22px)] pb-[clamp(76px,7.500vw,112px)] font-medium text-[#0f1450]">
        {/* zemindeki şeftali dalgalar ve çiçekler */}
        <span aria-hidden className="pointer-events-none absolute -left-[clamp(14px,3vw,28px)] -right-[clamp(14px,3vw,28px)] -top-[50px] bottom-[-20px] pc:-top-[110px] overflow-hidden">
          <svg viewBox="0 0 800 420" preserveAspectRatio="none" className="absolute right-0 top-[60px] h-[clamp(200px,27vw,420px)] w-[62%] [mask-image:linear-gradient(90deg,transparent,#000_45%)]"><defs><linearGradient id="ts-dalga" x2="0" y2="1"><stop stopColor="#ffe3d3" /><stop offset="1" stopColor="#ffeee6" stopOpacity="0" /></linearGradient></defs><path d="M0 230C160 220 250 150 350 90S560 10 640 40 740 90 800 80V420H0Z" fill="url(#ts-dalga)" /></svg>
          <svg viewBox="0 0 1600 60" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[clamp(20px,3vw,46px)] w-full"><path d="M160 60C260 26 400 8 520 30S700 56 760 60ZM1090 60C1200 24 1380 10 1600 40V60Z" fill="#ffd3b8" /></svg>
          <Simge ad="cicek-sol" className="absolute bottom-[6px] left-0 w-[clamp(74px,7.600vw,122px)]" />
          <Simge ad="cicek-sag" className="absolute bottom-[6px] right-0 w-[clamp(74px,7.600vw,122px)]" />
        </span>
        <Simge ad="cicek" className="pointer-events-none absolute right-[76px] top-[-6px] hidden h-[clamp(68px,6.800vw,104px)] @min-[700px]:block" />
        <header className="relative flex items-center gap-[clamp(12px,1.700vw,26px)]">
          <Simge ad="baslik" className="h-[clamp(56px,5.600vw,86px)] shrink-0" />
          <span aria-hidden className="h-[clamp(52px,5.400vw,84px)] w-[2.500px] shrink-0 rounded-full bg-[#dccfd6]" />
          <div className="min-w-0 @min-[700px]:max-w-[calc(100%-330px)]">
            <h1 className="font-display text-[clamp(28px,3.300vw,50px)] font-semibold leading-[1.050] flex min-h-[44px] items-center pc:block pc:min-h-0">Testler</h1>
            <p className="text-[clamp(15px,1.350vw,20px)] leading-snug text-[#2a2f66]">Ünite bitince ne kadar öğrendiğini gör. Süre yok, istediğin soruya dönebilirsin.</p>
          </div>
        </header>
        <div className="relative flex items-center gap-4">
          <div className="flex min-w-0 flex-1 flex-wrap gap-[clamp(7px,1vw,16px)]" role="group" aria-label="Ders seç">
            <Hap ad="Tümü" on={acik === 'tumu'} bas={() => sec('tumu')} />
            {dersler.map(([d]) => <Hap key={d} ders={d} ad={DERS_ADI[d]} on={d === acik} bas={() => sec(d)} />)}
          </div>
          {sinifSec('hidden @min-[960px]:flex')}
        </div>
        {acik === 'tumu' ? (
          <>
            {baslik}
            {dersler.map(([d, l]) => (
              <div key={d} role="group" aria-label={`${DERS_ADI[d]} testleri`} className="flex flex-col gap-[clamp(12px,1.200vw,18px)]">
                <DersBandi ders={d} birimler={l} dugme="Tümünü Gör" bas={() => sec(d)} />
                {kartlar(l.slice(0, 4))}
              </div>
            ))}
          </>
        ) : dersler.filter(([d]) => d === acik).map(([d, l]) => (
          <div key={d} role="group" aria-label={`${DERS_ADI[d]} testleri`} className="contents">
            <DersBandi ders={d} birimler={l} dugme="Detaylı Rapor" bas={() => { sfx('tap'); setRapor(d) }} />
            {baslik}
            {kartlar(l)}
          </div>
        ))}
      </section>
      {createPortal(
        <AnimatePresence>
          {birim && <TestSec key="test" birim={birim} kapat={() => setBirim(null)} />}
          {rapor && <Rapor key="rapor" ders={rapor} birimler={dersler.find(([d]) => d === rapor)?.[1] ?? []} kapat={() => setRapor(null)} />}
        </AnimatePresence>, document.body)}
    </>
  )
}

function Hap({ ad, ders, on, bas }: { ad: string; ders?: SubjectId; on: boolean; bas: () => void }) {
  return (
    <button aria-pressed={on} onClick={bas} className="flex min-h-[46px] grow items-center justify-center gap-[clamp(5px,0.900vw,10px)] whitespace-nowrap rounded-full border-[1.500px] px-[clamp(9px,1.500vw,24px)] font-display text-[clamp(15px,1.400vw,20px)] @min-[500px]:min-h-[50px] @min-[500px]:text-[clamp(16.500px,1.400vw,20px)] @min-[500px]:grow-0 font-semibold transition active:scale-[0.97]" style={on ? { ...dolu(ders ? DERS_RENK[ders] : TURUNCU), borderColor: 'transparent' } : { background: 'linear-gradient(180deg,#fff6f0,#ffeee5)', borderColor: '#f3d9cb', color: '#1a1440', boxShadow: '0 3px 8px rgba(190,120,90,0.14)' }}>
      {ders ? <Simge ad={ders} className={`h-[clamp(25px,2.600vw,38px)] w-[clamp(27px,2.900vw,44px)] ${on ? 'rounded-[10px] bg-white p-0.5' : ''}`} /> : <svg viewBox="0 0 24 24" className="w-[clamp(21px,2.100vw,32px)]" fill="currentColor" style={{ color: on ? '#fff' : '#f56a05' }} aria-hidden><circle cx="6.500" cy="6.500" r="5" /><circle cx="17.500" cy="6.500" r="5" /><circle cx="6.500" cy="17.500" r="5" /><circle cx="17.500" cy="17.500" r="5" /></svg>}{ad}
    </button>
  )
}

/** ünitede çözülen test sayısı */
const useCozulen = () => {
  const t = useGame((s) => s.taramalar)
  return ({ yol, ada }: Birim) => Array.from({ length: TEST_SAYISI }, (_, i) => t[testKimligi(yol.id, ada.id, i + 1)]).filter(Boolean).length
}

function Cubuk({ yuzde, ad, renk, kalinlik }: { yuzde: number; ad: string; renk: Renk; kalinlik: string }) {
  return (
    <div role="progressbar" aria-label={ad} aria-valuenow={yuzde} aria-valuemin={0} aria-valuemax={100} className={`flex-1 overflow-hidden rounded-full border-[2.500px] border-white shadow-[0_1px_4px_rgba(90,60,60,0.14)] ${kalinlik}`} style={{ background: `color-mix(in oklab, ${renk.dugme} 70%, #fff)` }}>
      <div className="h-full rounded-full" style={{ width: yuzde ? `max(${yuzde}%, 14px)` : 0, background: gecis(renk.cubuk) }} />
    </div>
  )
}

function DersBandi({ ders, birimler, dugme, bas }: { ders: SubjectId; birimler: Birim[]; dugme: string; bas: () => void }) {
  const cozulen = useCozulen(), renk = DERS_RENK[ders]
  const n = birimler.length * TEST_SAYISI, k = birimler.reduce((a, b) => a + cozulen(b), 0), yuzde = Math.round((k / n) * 100)
  return (
    <div className={`${KART} grid grid-cols-[auto_1fr] items-center gap-x-[clamp(14px,2vw,34px)] gap-y-3 rounded-[clamp(24px,2.500vw,38px)] px-[clamp(14px,2.300vw,36px)] py-[clamp(12px,1.300vw,20px)] @min-[500px]:grid-cols-[auto_1fr_auto] @min-[820px]:grid-cols-[auto_auto_1fr_auto]`} style={{ ...kart(renk), background: `linear-gradient(100deg, ${renk.zemin[1]}, color-mix(in oklab, ${renk.dalga} 60%, ${renk.zemin[1]}))` }}>
      <svg aria-hidden viewBox="0 0 740 150" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 right-0 h-[44%] w-full @min-[500px]:h-[70%] @min-[500px]:w-[70%] @min-[820px]:h-full @min-[820px]:w-[50%]"><defs><linearGradient id={`ts-b-${ders}`}><stop stopColor={renk.dalga} stopOpacity="0" /><stop offset="0.4" stopColor={renk.dalga} /><stop offset="1" stopColor={renk.dalga} stopOpacity="0.5" /></linearGradient></defs><path d="M0 150C70 120 100 60 170 40S260 40 310 16 420-10 480 24 640 70 740 80V150Z" fill={`url(#ts-b-${ders})`} opacity="0.85" /></svg>
      <span className="relative flex items-center gap-[clamp(14px,2vw,34px)]">
        <Simge ad={ders} className="h-[clamp(64px,6.200vw,98px)] w-[clamp(72px,8.600vw,138px)]" />
        <span aria-hidden className="h-[clamp(56px,5.800vw,90px)] w-[2.500px] rounded-full" style={{ background: `color-mix(in oklab, ${renk.dolu[0]} 45%, ${renk.zemin[1]})` }} />
      </span>
      <div className="relative min-w-0 @min-[820px]:min-w-[clamp(150px,14vw,215px)]">
        <h3 className="font-display text-[clamp(23px,2.500vw,38px)] font-semibold leading-[1.100]" style={{ color: renk.yazi }}>{DERS_ADI[ders]}</h3>
        <p className="mt-0.5 text-[clamp(16px,1.550vw,22px)] leading-snug text-[#3a2f52]">{birimler.length} Ünite • {n} Test</p>
      </div>
      <div className="relative col-span-2 @min-[500px]:order-last @min-[500px]:col-span-3 @min-[820px]:order-none @min-[820px]:col-span-1">
        <p className="mb-1 pl-1.5 text-[clamp(15px,1.450vw,20px)] leading-tight text-[#2d2650]">Genel İlerleme</p>
        <div className="flex items-center gap-[clamp(10px,1.200vw,18px)]">
          <Cubuk yuzde={yuzde} ad={`${DERS_ADI[ders]}: ${n} testten ${k} tanesi çözüldü`} renk={renk} kalinlik="h-[clamp(20px,2vw,30px)]" />
          <span className="font-display text-[clamp(20px,2.100vw,32px)] font-semibold leading-none" style={{ color: renk.vurgu }}>%{yuzde}</span>
        </div>
      </div>
      <button onClick={bas} aria-label={dugme === 'Tümünü Gör' ? `${DERS_ADI[ders]} testlerinin tümünü gör` : `${DERS_ADI[ders]} detaylı rapor`} className={`${DOLU} relative col-span-2 px-[clamp(20px,2.600vw,42px)] @min-[500px]:col-span-1 pc:min-h-[clamp(48px,4.500vw,70px)]`} style={dolu(renk)}>
        {dugme}<Cizgi yol={S.ok} kalin={2.6} className="w-[1.300em]" />
      </button>
    </div>
  )
}

function UniteKarti({ birim, sira, ac }: { birim: Birim; sira: number; ac: () => void }) {
  const { yol, ada } = birim, cozulen = useCozulen()(birim), renk = KART_RENK[sira]
  const yuzde = Math.round((cozulen / TEST_SAYISI) * 100)
  return (
    <article className={`${KART} flex flex-col min-w-0 rounded-[clamp(22px,2.300vw,36px)] p-[clamp(11px,1.700vw,26px)]`} style={kart(renk)}>
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full border-[1.500px] bg-white/75 px-[clamp(11px,1vw,16px)] py-0.5 font-display text-[clamp(15px,1.350vw,20px)] font-semibold" style={{ color: renk.vurgu, borderColor: `color-mix(in oklab, ${renk.cerceve} 55%, #fff)` }}>{birimAdi(birim)}</span>
        <Simge ad={`u${sira + 1}`} className="h-[clamp(32px,2.700vw,42px)] w-[clamp(36px,3.300vw,52px)] shrink-0" />
      </div>
      <h3 className="mb-1.5 mt-[clamp(5px,0.500vw,8px)] font-display text-[17px] font-semibold leading-[1.150] [overflow-wrap:anywhere] @min-[500px]:text-[clamp(19px,1.700vw,26px)]">{ada.title}</h3>
      <p className="mt-auto text-[clamp(15px,1.350vw,20px)] text-[#33305e]">{TEST_SAYISI} Test • {SORU_SAYISI[yol.sinif]} Soru</p>
      <div className="mb-[clamp(10px,1vw,16px)] mt-1.5 flex items-center gap-[clamp(8px,0.800vw,14px)]">
        <Cubuk yuzde={yuzde} ad={`${TEST_SAYISI} testten ${cozulen} tanesi çözüldü`} renk={renk} kalinlik="h-[clamp(17px,1.600vw,26px)]" />
        <span className="font-display text-[clamp(17px,1.500vw,23px)] font-semibold leading-none" style={{ color: renk.vurgu }}>%{yuzde}</span>
      </div>
      <button onClick={ac} aria-label={`${birimAdi(birim)} ${ada.title}: testlere git`} className={`${DOLU} pc:min-h-[clamp(46px,3.800vw,60px)]`} style={{ background: `linear-gradient(180deg, color-mix(in oklab, ${renk.dugme} 88%, #fff), ${renk.dugme})`, color: renk.yazi }}>
        Testlere Git<Cizgi yol={S.ok} kalin={2.6} className="w-[1.250em]" />
      </button>
    </article>
  )
}

const PencereBasligi = ({ ust, ad, resim, kapat }: { ust: string; ad: string; resim: ReactNode; kapat: () => void }) => (
  <div className="flex items-center gap-3">
    {resim}
    <h2 className="min-w-0 flex-1 font-display leading-tight">
      <span className="block text-[15px] font-medium text-[#4a5088]">{ust}</span>
      <span className="block text-[21px] font-semibold">{ad}</span>
    </h2>
    <button onClick={kapat} aria-label="Kapat" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white"><Cizgi yol={S.kapat} className="w-5" /></button>
  </div>
)

/** ünitenin testleri */
function TestSec({ birim, kapat }: { birim: Birim; kapat: () => void }) {
  const { yol, ada } = birim
  const taramalar = useGame((s) => s.taramalar), yarim = useGame((s) => s.taramaYarim), rol = useGame((s) => s.rol)
  const erisim = useErisim(), n = SORU_SAYISI[yol.sinif]
  return (
    <Modal onClose={kapat} label={`${ada.title} testleri`}>
      <PencereBasligi ust={birimAdi(birim)} ad={ada.title} resim={<Simge ad={yol.ders} className="h-[46px] shrink-0" />} kapat={kapat} />
      <ul className="mt-3 flex flex-col gap-2.5">
        {Array.from({ length: TEST_SAYISI }, (_, i) => {
          const no = i + 1, id = testKimligi(yol.id, ada.id, no), k = taramalar[id], kilit = taramaKilitli(no, erisim, rol), r = TEST_RENK[i % TEST_RENK.length]
          const alt = yarim[id] ? 'Yarım kaldı' : k ? `${k.enIyi}/${n} doğru` : testDuzeyi(no)
          return (
            <li key={no}>
              <button onClick={() => { kapat(); void taramaAc(yol.id, ada.id, no) }} aria-label={`${ada.title}, ${no}. Test, ${alt}${kilit ? ', Menta Plus ile açılır' : ''}`} className="flex min-h-[64px] w-full items-center gap-3 rounded-[20px] bg-white p-2.5 text-left shadow-[0_4px_12px_rgba(70,50,140,0.12)] transition active:scale-[0.98]">
                <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] font-display text-[21px] font-semibold text-white" style={{ background: gecis(r.dolu) }}>{no}</span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block font-display text-[18px] font-semibold">{no}. Test</span>
                  <span className="block text-[15px] font-medium text-[#4a5088]">{alt}</span>
                </span>
                <span className="shrink-0 rounded-full px-4 py-1.5 font-display text-[15px] font-semibold" style={kilit ? { color: MOR.vurgu, boxShadow: `inset 0 0 0 2px ${MOR.cerceve}` } : { background: gecis(r.dolu), color: '#fff' }}>{kilit ? 'Menta Plus' : yarim[id] ? 'Devam et' : k ? 'Yeniden' : 'Başla'}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </Modal>
  )
}

/** dersin bütün testleri: en iyi doğru sayıları ve son denemede zorlanılan konular */
function Rapor({ ders, birimler, kapat }: { ders: SubjectId; birimler: Birim[]; kapat: () => void }) {
  const taramalar = useGame((s) => s.taramalar)
  const cozulen = birimler.map((b) => ({ b, testler: Array.from({ length: TEST_SAYISI }, (_, i) => testKimligi(b.yol.id, b.ada.id, i + 1)) })).filter(({ testler }) => testler.some((id) => taramalar[id]))
  const zayiflar = useZayifKonular(cozulen.flatMap(({ testler }) => testler.filter((id) => taramalar[id])))
  const renk = DERS_RENK[ders]
  return (
    <Modal onClose={kapat} label={`${DERS_ADI[ders]} raporu`}>
      <PencereBasligi ust="Detaylı Rapor" ad={DERS_ADI[ders]} resim={<Simge ad={ders} className="h-[46px] shrink-0" />} kapat={kapat} />
      {!cozulen.length && <p className="mt-3 rounded-[20px] bg-white p-4 text-[16px] font-medium">Bu derste henüz test çözmedin. Bir test bitirince doğru sayıların ve tekrar etmen gereken konular burada görünür.</p>}
      <ul className="mt-3 flex flex-col gap-2.5">
        {cozulen.map(({ b, testler }) => {
          const n = SORU_SAYISI[b.yol.sinif], tekrar = [...new Set(testler.flatMap((id) => (taramalar[id] ? zayiflar(id, taramalar[id]) : [])))]
          return (
            <li key={b.yol.id + b.ada.id} className="rounded-[20px] bg-white p-3 font-medium shadow-[0_4px_12px_rgba(70,50,140,0.10)]">
              <h3 className="font-display text-[17px] font-semibold leading-tight"><span style={{ color: renk.vurgu }}>{birimAdi(b)}</span> {b.ada.title}</h3>
              <ul className="mt-2 grid grid-cols-4 gap-2">
                {testler.map((id, i) => {
                  const k = taramalar[id]
                  return <li key={id} className="rounded-[12px] py-1 text-center leading-tight" style={{ background: k ? renk.zemin[1] : '#f4f3f8' }}><span className="block text-[14px] text-[#4a5088]">{i + 1}. Test</span><span className="font-display text-[17px] font-semibold tabular-nums">{k ? `${k.enIyi}/${n}` : '–'}</span></li>
                })}
              </ul>
              {tekrar.length > 0 && <p className="mt-2 text-[15px] leading-snug text-[#4a5088]">Tekrar et: {tekrar.join(', ')}</p>}
            </li>
          )
        })}
      </ul>
    </Modal>
  )
}
