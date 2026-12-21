/**
 * 15. DENEY — Işık Kaynakları ve Gölge (referans: docs/reference/lab-15-golge.jpg)
 * Fener açılır; ışık yaklaşınca gölge büyür, uzaklaşınca küçülür; opak, yarı saydam ve saydam cismin gölgesi karşılaştırılır, gölge ölçülür.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Salon, fener, kukla ve gölge scripts/art/lab-15-golge.py ile kesilir; ışık demeti, mum ve projektör burada çizilir.
 */
import { motion } from 'framer-motion'
import { memo, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'

const P = '/assets/art/lab/15/'
type Kaynak = 'fener' | 'mum' | 'projektor'
type Cisim = 'opak' | 'yari' | 'saydam'
const KAYNAK: { id: Kaynak; ad: string; guc: number }[] = [{ id: 'fener', ad: 'El Feneri', guc: 1 }, { id: 'mum', ad: 'Mum', guc: 0.62 }, { id: 'projektor', ad: 'Projektör', guc: 1.15 }]
const CISIM: { id: Cisim; ad: string; ayrinti: string; golge: number; soz: string }[] = [
  { id: 'opak', ad: 'Opak', ayrinti: 'Tahta', golge: 0.8, soz: 'Tahta dinozor opaktır, ışığı geçirmez. Gölgesi koyu olur.' },
  { id: 'yari', ad: 'Yarı Saydam', ayrinti: 'Buzlu cam', golge: 0.36, soz: 'Buzlu cam yarı saydamdır, ışığın birazını geçirir. Gölgesi açık renkli olur.' },
  { id: 'saydam', ad: 'Saydam', ayrinti: 'Asetat', golge: 0.1, soz: 'Asetat saydamdır, ışığı geçirir. Gölgesi neredeyse hiç görünmez.' },
]
/** fenerin yeri (sahne birimi, 0 = referanstaki yer) */
const YER = [-60, -30, 0, 35, 70, 108]
const KARTLAR = { x: 262, y: 541, w: 716, h: 166 }
const KUKLA_CM = 30
/** ışık ile kukla arasındaki uzaklık → gölge kaç kat büyük */
function kat(uzaklik: number) {
  const n = [[120, 2.45], [174, 2.3], [282, 1.8], [342, 1.35], [400, 1.1]]
  const i = Math.max(1, n.findIndex(([d]) => uzaklik <= d)) , a = n[i - 1], b = n[i] ?? n[4]
  return a[1] + ((b[1] - a[1]) * Math.min(1, Math.max(0, (uzaklik - a[0]) / (b[0] - a[0] || 1))))
}

const GECIS = 'transform .5s ease-in-out'
/** ışığın ve kuklanın yerine göre gölgenin boyu, ölçü çizgisi ve yazıların yeri */
function olculer(l: number, kukla: number) {
  const buyuk = kat(282 - l + kukla), cm = Math.round(KUKLA_CM * buyuk), taban = 452
  const gw = 188 * buyuk, gx = 905 - gw * 0.52, ust = taban - 138 * buyuk * 0.97, bas = Math.max(124, ust), x = Math.min(1108, gx + gw + 24)
  return {
    cm,
    golge: `translate(${gx}px, ${ust}px) scale(${buyuk})`,
    cizgi: `M${x} ${bas}V${taban}M${x - 11} ${bas}H${x + 11}M${x - 11} ${taban}H${x + 11}`,
    kutu: `translate(${x} ${(ust + taban) / 2})`,
    ad: buyuk > 2 ? 'Büyük Gölge' : buyuk < 1.6 ? 'Küçük Gölge' : 'Dinozorun Gölgesi',
    adY: Math.max(176, ust - 4),
  }
}

export function GolgeDeneyi(p: YeniDeneyProps) {
  const [acik, setAcik] = useState(false)
  const [yer, setYer] = useState(2)
  const [kukla, setKukla] = useState(0)
  const [kaynak, setKaynak] = useState<Kaynak>('fener')
  const [cisim, setCisim] = useState<Cisim>('opak')
  const [olcum, setOlcum] = useState(false)
  const tut = useRef<{ x: number; k: number; son: number; kare: number } | null>(null)
  useEffect(() => () => { if (tut.current) cancelAnimationFrame(tut.current.kare) }, [])
  const kadraj = useKadraj({ w: 1600, h: 816 }, { x: 180, y: 122, w: 960, h: 545 })
  /** sürüklerken yalnızca kukla, gölge ve ölçü oynar; sayfa baştan kurulmaz, yeni yer bırakınca kaydedilir */
  const sahne = useRef<SVGSVGElement>(null)
  const tasi = (k: number) => {
    const q = (ad: string) => sahne.current?.querySelector<SVGGElement>(`[data-k="${ad}"]`)
    const o = olculer(YER[yer], k)
    q('kukla')?.setAttribute('transform', `translate(${k} 0)`)
    q('etiket')?.setAttribute('transform', `translate(${k} 0)`)
    const g = q('golge')
    if (g) { g.style.transition = 'none'; g.style.transform = o.golge }
    q('cizgi')?.setAttribute('d', o.cizgi)
    q('kutu')?.setAttribute('transform', o.kutu)
    const y = q('cm'), ad = q('ad')
    if (y) y.textContent = `${o.cm} cm`
    if (ad) { ad.setAttribute('y', String(o.adY)); ad.textContent = o.ad }
  }
  const birak = () => {
    const t = tut.current
    if (!t) return
    cancelAnimationFrame(t.kare); tut.current = null; tasi(t.son); setKukla(t.son)
    requestAnimationFrame(() => { const g = sahne.current?.querySelector<SVGGElement>('[data-k="golge"]'); if (g) g.style.transition = GECIS })
    if (acik && Math.abs(t.son - t.k) > 6) p.soyle(t.son < t.k ? 'Kukla ışığa yaklaştı, gölge büyüdü!' : 'Kukla ışıktan uzaklaştı, gölge küçüldü!')
  }
  const bitti = p.adim >= 4
  const { cm } = olculer(YER[yer], kukla)
  const kay = KAYNAK.find((k) => k.id === kaynak)!
  const kaynakAdi = kaynak === 'fener' ? 'Feneri' : kaynak === 'mum' ? 'Mumu' : 'Projektörü'
  const ilk = 'Salon karanlık! Önce ışığı aç.'

  const ac = () => {
    labSes(acik ? 'pop' : 'isik'); setAcik(!acik); setOlcum(false)
    if (acik) return p.soyle('Işık söndü, gölge de kayboldu. Işık yoksa gölge olmaz!')
    p.soyle('Işık yandı! Dinozor ışığı kesti, perdede gölgesi oluştu.')
    if (p.adim === 0) p.bitir(0)
  }
  const isik = (y: 1 | -1) => {
    if (!acik) return p.soyle(ilk)
    const yeni = Math.min(YER.length - 1, Math.max(0, yer + y))
    if (yeni === yer) return p.soyle(y > 0 ? 'Işık kuklaya en yakın yerde.' : 'Işık kukladan en uzak yerde.')
    labSes('pop'); setYer(yeni)
    const yeniCm = Math.round(KUKLA_CM * kat(282 - YER[yeni] + kukla))
    p.soyle(`${y > 0 ? 'Işık yaklaştı, gölge büyüdü' : 'Işık uzaklaştı, gölge küçüldü'}${olcum ? `: ${yeniCm} cm` : ''}!`)
    if (p.adim === 1 && y > 0 && yeni >= 4) p.bitir(1)
    if (p.adim === 2 && y < 0 && yeni <= 1) p.bitir(2)
  }
  const olc = () => {
    if (!acik) return p.soyle(ilk)
    labSes('ding'); setOlcum(true)
    p.soyle(`Kukla ${KUKLA_CM} cm, gölgesi ${cm} cm. ${cisim !== 'opak' ? 'Bir de “Opak” cismi ölç, hangisi daha koyu?' : 'Gölge kukladan büyük!'}`)
    if (p.adim === 3 && cisim === 'opak') p.bitir(3)
  }
  const cisimSec = (c: (typeof CISIM)[number]) => { labSes('pop'); setCisim(c.id); p.soyle(acik ? c.soz : ilk) }
  const kaynakSec = (k: (typeof KAYNAK)[number]) => { labSes('pop'); setKaynak(k.id); p.soyle(acik ? `${k.ad} de bir ışık kaynağıdır. Gölgeye bak!` : ilk) }
  const surukle = {
    onPointerDown: (e: PointerEvent<SVGGElement>) => { e.currentTarget.setPointerCapture(e.pointerId); tut.current = { x: e.clientX, k: kukla, son: kukla, kare: 0 } },
    onPointerMove: (e: PointerEvent<SVGGElement>) => {
      const t = tut.current
      if (!t) return
      t.son = Math.min(50, Math.max(-40, t.k + (e.clientX - t.x) / kadraj.olcek))
      if (!t.kare) t.kare = requestAnimationFrame(() => { t.kare = 0; tasi(t.son) })
    },
    onPointerUp: birak,
    onPointerCancel: birak,
  }
  const istek = [ilk, '“Işığı Yaklaştır” düğmesine dokun. Gölgeye ne oluyor?', 'Şimdi ışığı uzaklaştır. Gölge nasıl değişti?', '“Gölgeyi Ölç” ile dinozorun gölgesini ölçelim!', 'Harika! Gölgeyi büyüttün, küçülttün ve ölçtün.'][Math.min(p.adim, 4)]
  const sira = [!acik, p.adim === 1 && acik, p.adim === 2 && acik, p.adim === 3 && acik]

  return (
    <div className="lab-dik [--tepsi:36vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[70vw] min-h-[150px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] pc:absolute pc:inset-0 pc:max-h-none pc:min-h-0 pc:rounded-none pc:border-0 ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+210px)] ks:right-[calc(1.700%+min(168px,21%)+6px)] ks:top-[4%] ks:max-h-none ks:min-h-0 ks:w-auto ks:rounded-[16px]">
        <Zemin viewBox={kadraj.viewBox} />
        <svg ref={sahne} viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Sinema salonu. Işık ${acik ? 'açık' : 'kapalı'}${acik ? `, gölgenin boyu ${cm} santimetre` : ''}`} className="absolute inset-0 h-full w-full select-none [will-change:transform]" fontFamily="Nunito, sans-serif">
          <Salon acik={acik} l={YER[yer]} kukla={kukla} kaynak={kaynak} guc={kay.guc} kaynakAdi={kay.ad} cisim={CISIM.find((c) => c.id === cisim)!} olcum={olcum} surukle={surukle} />
        </svg>
      </div>

      <div data-yan className="relative z-20 order-4 flex flex-col gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:h-[max(var(--h),138px)] pc:w-[var(--w)] pc:gap-[7%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5" style={kadraj.sigan(KARTLAR)}>
        <div className={`${bitti ? 'kp:invisible' : ''} flex flex-col gap-1.5 pc:grid pc:min-h-0 pc:flex-[1.500] pc:grid-cols-[1fr_1fr_1fr] pc:gap-[2.500%] ks:min-h-0 ks:flex-[3]`}>
          <Kart ad="Işık kaynağı">{KAYNAK.map((k) => <Secenek key={k.id} ad={k.ad} secili={kaynak === k.id} sec={() => kaynakSec(k)}><KaynakSimge id={k.id} /><span className="truncate">{k.ad}</span></Secenek>)}</Kart>
          <Kart ad="Cisim">{CISIM.map((c) => <Secenek key={c.id} ad={c.ad} secili={cisim === c.id} sec={() => cisimSec(c)}><img src={`${P}kukla.webp`} alt="" draggable={false} className="h-[18px] w-auto shrink-0 pc:h-[clamp(16px,1.300vw,28px)] ks:h-[14px]" style={{ filter: c.id === 'opak' ? undefined : 'grayscale(1) sepia(.4) hue-rotate(165deg) brightness(1.25)', opacity: c.id === 'saydam' ? 0.4 : c.id === 'yari' ? 0.8 : 1 }} /><span className="truncate">{c.ad}</span></Secenek>)}</Kart>
          <section aria-label="Işığın yeri" className="grid min-h-0 grid-cols-2 gap-1.5 pc:gap-[5%] pc:rounded-[14px] pc:bg-[#fffaf0] pc:p-[5%] pc:shadow-[0_4px_10px_rgba(30,10,5,0.4)] ks:flex-1">
            {([['Işığı Uzaklaştır', -1, sira[2]], ['Işığı Yaklaştır', 1, sira[1]]] as const).map(([ad, y, n]) => (
              <button key={ad} onClick={() => isik(y)} aria-label={ad} className={`flex min-h-[46px] min-w-0 items-center justify-center gap-1.5 rounded-[12px] border-[3px] bg-[#fffaf0] px-1 text-[clamp(13px,2.200vw,18px)] font-extrabold leading-tight text-[#3a2413] shadow-[0_3px_8px_rgba(60,30,10,0.3)] active:scale-95 pc:min-h-0 pc:flex-col pc:gap-0.5 pc:text-[clamp(12px,0.900vw,18px)] ks:min-h-0 ks:text-[11.500px] ${n ? 'border-[#ff9d2e] ring-4 ring-[#ff9d2e]/40' : 'border-[#f0d9ba]'}`}>
                <svg viewBox="0 0 30 30" aria-hidden className={`h-[24px] w-[24px] shrink-0 pc:h-[clamp(16px,1.700vw,34px)] pc:w-[clamp(16px,1.700vw,34px)] ks:h-[18px] ks:w-[18px] ${y > 0 ? '' : '-scale-x-100'}`}><rect x="1" y="1" width="28" height="28" rx="7" fill="#4f9ddb" /><path d="M7 12H15V7L24 15 15 23V18H7Z" fill="#fff" /></svg>{ad}
              </button>
            ))}
          </section>
        </div>
        <div className={`${bitti ? 'kp:invisible' : ''} grid grid-cols-2 gap-1.5 pc:min-h-0 pc:flex-1 pc:gap-[2%] pc:self-center pc:rounded-[14px] pc:border-2 pc:border-[#d99b62] pc:bg-[#a9683a] pc:p-[6px] ks:min-h-0 ks:flex-1`}>
          {([[`${kaynakAdi} ${acik ? 'Kapat' : 'Aç'}`, 'bulb', ac, sira[0]], ['Gölgeyi Ölç!', 'ruler', olc, sira[3]]] as const).map(([ad, ikon, yap, n]) => (
            <button key={ikon} onClick={yap} aria-label={ad} className={`flex min-h-[48px] min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[12px] border-[3px] bg-[#fffaf0] px-2 text-[clamp(14px,2.300vw,20px)] font-extrabold text-[#3a2413] shadow-[0_3px_8px_rgba(60,30,10,0.35)] active:scale-95 pc:min-h-0 pc:px-[clamp(14px,1.500vw,34px)] pc:text-[clamp(14px,1.150vw,23px)] ks:min-h-0 ks:px-1 ks:text-[11.500px] ${n ? 'border-[#ff9d2e] ring-4 ring-[#ff9d2e]/40' : 'border-[#e6b98a]'}`}>{ad}<span className="ks:hidden"><Obj name={ikon} size={20} shadow={false} /></span></button>
          ))}
        </div>
      </div>

      <Rehber
        metin={p.mesaj?.metin ?? istek}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[{ baslik: 'GÖLGE DENEYİ', renk: '#8a4310', maddeler: [[p.adim > 0, 'El fenerini aç'], [p.adim > 1, 'Işığı yaklaştır (gölgeyi büyüt)'], [p.adim > 2, 'Işığı uzaklaştır (gölgeyi küçült)'], [p.adim > 3, 'Opak cismin gölgesini ölç']] }]}
        alt={`${Math.min(p.adim, 4)}/4 adım bitti`}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} z-20 order-5 items-center justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[calc(4%+7px)] ks:left-[calc(1.200%+216px)] ks:right-[calc(1.700%+min(168px,21%)+12px)]`} style={kadraj.sigan(KARTLAR)}>
        <AnaDugme nabiz onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
      </div>
    </div>
  )
}

/** salon resmi kendi katmanında durur: kukla ve gölge oynarken yeniden çizilmez */
const Zemin = memo(({ viewBox }: { viewBox: string }) => <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 h-full w-full [will-change:transform]"><image href={`${P}salon.webp`} width="1600" height="816" /></svg>)
Zemin.displayName = 'Zemin'

function Kart({ ad, children }: { ad: string; children: ReactNode }) {
  return <section role="group" aria-label={ad} className="grid min-h-0 grid-cols-3 gap-1.5 pc:grid-cols-1 pc:gap-[3%] pc:rounded-[14px] pc:bg-[#fffaf0] pc:p-[4%] pc:shadow-[0_4px_10px_rgba(30,10,5,0.4)] ks:flex-1 ks:gap-1">{children}</section>
}
function Secenek({ ad, secili, sec, children }: { ad: string; secili: boolean; sec: () => void; children: ReactNode }) {
  return <button onClick={sec} aria-label={ad} aria-pressed={secili} className={`flex min-h-[46px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-[10px] border-2 px-1 text-[clamp(12px,2.100vw,17px)] font-bold leading-tight text-[#3a2413] active:scale-95 pc:min-h-0 pc:flex-row pc:justify-start pc:gap-2 pc:px-[5%] pc:text-[clamp(12.500px,0.980vw,20px)] ks:min-h-0 ks:gap-0 ks:text-[10.500px] ${secili ? 'border-[#f08a1c] bg-[#ffeccb]' : 'border-[#f3e2cb] bg-[#fffaf0] pc:border-transparent'}`}>{children}</button>
}
function KaynakSimge({ id }: { id: Kaynak }) {
  return (
    <svg viewBox="0 0 30 24" aria-hidden className="h-[18px] w-auto shrink-0 pc:h-[clamp(15px,1.300vw,27px)] ks:h-[14px]">
      {id === 'fener' && <g stroke="#30353d" strokeWidth="1.500" strokeLinejoin="round"><path d="M2 9H16L22 5V19L16 15H2Z" fill="#6b7484" /><path d="M22 5C26 8 26 16 22 19Z" fill="#ffe08a" /></g>}
      {id === 'mum' && <g strokeLinejoin="round"><path d="M10 11H20V21H10Z" fill="#fff3d8" stroke="#a97d48" strokeWidth="1.500" /><path d="M15 1C19 6 18 9 15 9.500 12 9 11 6 15 1Z" fill="#ffa62b" /><path d="M6 21H24" stroke="#8b94a5" strokeWidth="2.500" strokeLinecap="round" /></g>}
      {id === 'projektor' && <g stroke="#30353d" strokeWidth="1.500" strokeLinejoin="round"><rect x="3" y="7" width="19" height="11" rx="2.500" fill="#8b94a5" /><circle cx="22" cy="12.500" r="4.500" fill="#ffe08a" /><path d="M7 18V21M17 18V21" /></g>}
    </svg>
  )
}

const PERDE = 'M618 151 1134 112V451L618 442Z'
type Surukle = Record<'onPointerDown' | 'onPointerMove', (e: PointerEvent<SVGGElement>) => void> & Record<'onPointerUp' | 'onPointerCancel', () => void>
function Salon({ acik, l, kukla, kaynak, guc, kaynakAdi, cisim, olcum, surukle }: { acik: boolean; l: number; kukla: number; kaynak: Kaynak; guc: number; kaynakAdi: string; cisim: (typeof CISIM)[number]; olcum: boolean; surukle: Surukle }) {
  const mx = 352 + l
  const git = { duration: 0.55, ease: 'easeInOut' as const }
  const o = olculer(l, kukla)
  const etiket = (x: number, y: number, a: string, b: string) => { const g = Math.max(a.length, b.length) * 10.5 + 26; return <g className="max-[700px]:hidden ks:hidden"><rect x={x - g / 2} y={y - 24} width={g} height="48" rx="10" fill="#fff6e6" stroke="#e2a674" strokeWidth="2.500" /><text x={x} textAnchor="middle" fontSize="17.500" fontWeight="800" fill="#6b3410"><tspan x={x} y={y - 4}>{a}</tspan><tspan x={x} y={y + 16}>{b}</tspan></text></g> }
  return (
    <g>
      <defs>
        <clipPath id="gl-perde"><path d={PERDE} /></clipPath>
        <linearGradient id="gl-demet" gradientUnits="userSpaceOnUse" x1={mx} y1="0" x2="1134" y2="0"><stop offset="0" stopColor="#fff3bf" stopOpacity=".85" /><stop offset=".3" stopColor="#fff0c0" stopOpacity=".34" /><stop offset="1" stopColor="#fff6da" stopOpacity=".12" /></linearGradient>
        <radialGradient id="gl-mum"><stop offset="0" stopColor="#ffdf8a" stopOpacity=".9" /><stop offset=".35" stopColor="#ffc25a" stopOpacity=".35" /><stop offset="1" stopColor="#ffb347" stopOpacity="0" /></radialGradient>
        <linearGradient id="gl-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d95a3" /><stop offset="1" stopColor="#474d58" /></linearGradient>
      </defs>
      {/* fener öne gelince arkasında kalan eski ışık koyulaşır */}
      {l > 0 && <path d={`M372 376L${mx + 4} ${392 - (mx - 370) * 0.74}V476L372 470Z`} fill="#3b1713" opacity=".86" />}
      {/* karanlık salon */}
      <motion.g initial={false} animate={{ opacity: acik ? 0 : 1 }} transition={{ duration: 0.45 }} pointerEvents="none"><path d="M370 392 480 312 618 214V466L470 474 370 462Z" fill="#241013" opacity=".72" /><rect width="1600" height="816" fill="#1a0a10" opacity=".52" /><path d={PERDE} fill="#1c1418" opacity=".5" /></motion.g>
      <motion.g initial={false} animate={{ opacity: acik ? guc * 0.9 : 0 }} transition={{ duration: 0.35 }} pointerEvents="none">
        {kaynak === 'mum' ? <circle cx={mx - 60} cy="372" r="250" fill="url(#gl-mum)" /> : <path d={`M${mx - 6} 390 618 178 1134 112V451L618 446 ${mx + 6} 466Z`} fill="url(#gl-demet)" />}
      </motion.g>
      {/* gölge */}
      <g clipPath="url(#gl-perde)">
        <motion.g initial={false} animate={{ opacity: acik ? cisim.golge * Math.min(1, guc + 0.12) : 0 }} transition={{ duration: 0.4 }}>
          <g data-k="golge" style={{ transform: o.golge, transition: GECIS }}><rect x="94" y="113" width="5" height="42" fill="#3a3a3a" /><image href={`${P}golge.webp`} width="188" height="138" preserveAspectRatio="none" /></g>
        </motion.g>
      </g>
      {/* kukla: sürüklenir */}
      <g data-k="kukla" transform={`translate(${kukla} 0)`} {...surukle} className="cursor-ew-resize touch-none">
        <rect x="540" y="310" width="188" height="200" fill="transparent" />
        <path d="M636 438H643V640H636Z" fill="#a9703a" stroke="#6b4018" strokeWidth="1.500" />
        <image href={`${P}${cisim.id === 'opak' ? 'kukla' : 'kukla-cam'}.webp`} x="540" y="312" width="188" height="138" opacity={cisim.id === 'opak' ? 1 : cisim.id === 'yari' ? 0.8 : 0.34} />
        {!acik && <image href={`${P}golge.webp`} x="540" y="312" width="188" height="138" opacity=".45" />}
        <g className="max-[700px]:hidden ks:hidden"><path d="M664 458h44m-37-6-7 6 7 6m30-12 7 6-7 6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><text x="718" y="464" fontSize="17" fontWeight="800" fill="#fff" stroke="#2a1410" strokeWidth="3.500" paintOrder="stroke">Sürükle</text></g>
      </g>
      {/* ışık kaynağı */}
      <motion.g initial={false} animate={{ x: l }} transition={git}>
        {kaynak === 'fener' && <image href={`${P}fener.webp`} x="164" y="382" width="212" height="242" />}
        {kaynak !== 'fener' && <g stroke="#262a31" strokeWidth="3" strokeLinejoin="round"><ellipse cx="285" cy="606" rx="46" ry="15" fill="#3d434d" /><ellipse cx="285" cy="600" rx="46" ry="14" fill="#5b6270" /><path d="M278 470H292V600H278Z" fill="url(#gl-metal)" /></g>}
        {kaynak === 'mum' && <g stroke="#7a5a34" strokeWidth="2.500" strokeLinejoin="round"><path d="M264 396H306V462H264Z" fill="#fff1d3" /><path d="M264 400Q270 424 276 402 284 416 290 402 298 432 306 400V394H264Z" fill="#fffaf0" /><ellipse cx="285" cy="464" rx="42" ry="11" fill="#aab2c0" stroke="#4f5764" /><path d="M285 396V384" stroke="#3a2413" strokeWidth="3" />{acik && <motion.path d="M285 334C304 358 300 384 285 387 270 384 266 358 285 334Z" fill="#ffb02e" stroke="#f0801c" animate={{ scaleY: [1, 1.1, 0.95, 1], skewX: [0, 3, -3, 0] }} transition={{ duration: 0.9, repeat: Infinity }} style={{ transformBox: 'view-box', originX: '285px', originY: '387px' }} />}</g>}
        {kaynak === 'projektor' && <g stroke="#262a31" strokeWidth="3.500" strokeLinejoin="round"><rect x="206" y="392" width="128" height="80" rx="13" fill="url(#gl-metal)" /><path d="M334 404 360 394V470L334 460Z" fill="#5b6270" /><ellipse cx="360" cy="432" rx="10" ry="38" fill={acik ? '#fff2b8' : '#39404a'} /><path d="M222 412H284M222 426H284M222 440H284" stroke="#2f343c" strokeWidth="4" strokeLinecap="round" /><circle cx="310" cy="452" r="6" fill={acik ? '#5be07f' : '#d14b3c'} strokeWidth="2" /></g>}
        {etiket(294, 344, 'Işık Kaynağı:', kaynakAdi)}
      </motion.g>
      <g data-k="etiket" transform={`translate(${kukla} 0)`}>{etiket(650, 276, `${cisim.ad} Cisim:`, cisim.id === 'opak' ? 'Tahta Dinozor' : cisim.ayrinti)}</g>
      {/* ölçüm */}
      {acik && olcum && <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} pointerEvents="none"><path data-k="cizgi" d={o.cizgi} stroke="#c2401a" strokeWidth="4" strokeLinecap="round" /><g data-k="kutu" transform={o.kutu}><rect x="-44" y="-20" width="88" height="40" rx="11" fill="#fff" stroke="#c2401a" strokeWidth="3" /><text data-k="cm" y="8" textAnchor="middle" fontSize="23" fontWeight="900" fill="#c2401a">{`${o.cm} cm`}</text></g></motion.g>}
      {acik && cisim.golge > 0.2 && <g className="max-[700px]:hidden ks:hidden"><text data-k="ad" x="800" y={o.adY} textAnchor="middle" fontSize="19" fontWeight="800" fill="#3a2413">{o.ad}</text></g>}
    </g>
  )
}
