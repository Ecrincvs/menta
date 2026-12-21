/**
 * 1. DENEY — Fasulye Çimlendirme (referans: docs/reference/lab-01-fasulye.jpg)
 * Malzemeler sırayla kavanoza taşınır; “Deneyi Başlat” ile 14 gün hızlıca geçer: kök, filiz, yapraklar.
 * Sahne koordinatı oda.webp pikselleridir (2577 × 859); parçalar scripts/art/lab-01-fasulye.py ile kesilir.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { AnaDugme, Cizgi, Onay } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { Hedef, Tasi, TasimaAlani, useSonra } from '../parcalar'
import { labSes } from '../soundEffects'

export interface YeniDeneyProps {
  adim: number
  bitir: (k: number) => void
  hata: (m: string) => void
  soyle: (m: string) => void
  mesaj: { metin: string; hata: boolean } | null
  /** Öğren & Ödül aşamasına geçer */
  sonuca: () => void
}

const P = '/assets/art/lab/01/'
export const FASULYE_ZEMIN = `${P}oda.webp`
const MALZEME = [
  { id: 'pamuk', ad: 'Pamuk', yap: 'Pamuğu kavanoza koy', oldu: 'Pamuk yerleşti!', once: 'Önce yumuşak bir yatak yapalım: pamuğu koy.' },
  { id: 'fasulye', ad: 'Fasulye Tohumu', yap: 'Fasulyeleri ek', oldu: 'Fasulyeler ekildi!', once: 'Şimdi sıra fasulye tohumunda.' },
  { id: 'su', ad: 'Su Kabı', yap: 'Suyu dök', oldu: 'Pamuk ıslandı!', once: 'Tohum çok susadı. Önce suyu dök.' },
  { id: 'gunes', ad: 'Güneş Işığı', yap: 'Güneşi yaklaştır', oldu: 'Sıcacık oldu!', once: 'Şimdi güneş ışığını getir.' },
]
const YONERGE = [
  'Merhaba! Pamuğu tut ve kavanoza sürükle.',
  'Harika! Şimdi fasulyeleri pamuğun üstüne bırak.',
  'Tohumlar susadı. Su kabını kavanoza götür.',
  'Son olarak güneş ışığını yaklaştır.',
  'Her şey hazır! “Deneyi Başlat” düğmesine bas.',
]
const ASAMA = [
  { gun: 1, ad: 'Tohum', resim: 'tohum' },
  { gun: 3, ad: 'Köklenme', resim: 'kok' },
  { gun: 7, ad: 'Filizlenme', resim: 'filiz' },
  { gun: 14, ad: 'Büyüme', resim: 'buyume' },
]
const oran = (v: number) => Math.max(0, Math.min(1, v))

export function FasulyeDeneyi(p: YeniDeneyProps) {
  const [gun, setGun] = useState(0)
  const [dokum, setDokum] = useState(false)
  const sonra = useSonra()
  const suruyor = gun > 0 && gun < 14
  const soyle = useRef(p.soyle)
  const bitir = useRef(p.bitir)
  useEffect(() => { soyle.current = p.soyle; bitir.current = p.bitir })

  // günler kendiliğinden geçer
  useEffect(() => {
    if (!gun || gun >= 14) return
    const t = setTimeout(() => {
      const y = gun + 1
      setGun(y)
      labSes(y === 14 ? 'buyu' : y === 3 || y === 7 ? 'pop' : 'tiktak')
      if (y === 3) soyle.current('Bak! Önce kökler aşağı doğru uzuyor.')
      if (y === 7) soyle.current('Filiz çıktı! Gövde yukarı, ışığa uzuyor.')
      if (y === 14) { setTimeout(() => labSes('alkis'), 350); bitir.current(4) }
    }, gun === 3 || gun === 7 ? 1300 : 520)
    return () => clearTimeout(t)
  }, [gun])

  const birak = (id: string) => {
    const i = MALZEME.findIndex((m) => m.id === id)
    if (i < p.adim || dokum) return
    if (i > p.adim) return p.hata(MALZEME[p.adim].once)
    if (id === 'su') {
      setDokum(true)
      labSes('splash')
      sonra(700, () => labSes('damla'))
      sonra(2300, () => { setDokum(false); p.bitir(2) })
      return
    }
    labSes(id === 'gunes' ? 'isik' : 'pop')
    p.bitir(i)
  }
  const basla = () => {
    if (p.adim >= 5) return p.sonuca()
    if (p.adim < 4) { labSes('boop'); return p.soyle(MALZEME[p.adim].once) }
    if (gun) return
    labSes('buyu')
    setGun(1)
  }
  const bitti = p.adim >= 5
  const metin = p.mesaj?.metin ?? (bitti ? 'Fışkırdı! Fasulyemiz büyüdü. Nedenini öğrenelim mi?' : suruyor ? 'Günler hızla geçiyor… Kavanozu izle!' : YONERGE[p.adim])

  return (
    <TasimaAlani birak={birak} tekHedef="kavanoz">
      <div className="relative flex flex-1 flex-col gap-2.5 gen:block gen:min-h-[390px] ks:min-h-[230px] gen:overflow-hidden gen:rounded-[24px] gen:border-[3px] gen:border-[#f0c39b]">
        {/* sahne */}
        <div className="order-3 min-h-[150px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] relative gen:absolute gen:inset-0 gen:rounded-none gen:border-0">
          <Sahne adim={p.adim} gun={gun} dokum={dokum} />
        </div>

        {/* malzemeler */}
        <div className={`${p.adim >= 4 ? 'hidden' : 'grid'} relative z-20 order-4 grid-cols-4 gap-2 gen:absolute gen:bottom-[5%] gen:left-[2%] gen:top-[5%] gen:flex gen:w-[clamp(150px,13%,320px)] ks:w-[108px] gen:flex-col gen:gap-[2.400%]`}>
          {MALZEME.map((m, i) => {
            const alindi = i < p.adim || (dokum && i === 2)
            const kart = 'relative flex min-h-[86px] w-full sm:min-h-[118px] flex-1 flex-col items-center justify-center gap-1 rounded-[16px] border-[2.500px] px-1.5 py-1 gen:min-h-0 ks:gap-0 ks:rounded-[12px] ks:py-0'
            const ic = (
              <>
                <span className="absolute left-[7%] hidden grid-cols-2 gap-[4px] pc:grid" aria-hidden>{Array.from({ length: 6 }, (_, k) => <i key={k} className="h-[5px] w-[5px] rounded-full bg-[#e2b48e]" />)}</span>
                <img src={`${P}${m.id}.webp`} alt="" draggable={false} className="pointer-events-none h-[clamp(36px,46%,76px)] ks:h-[30px] w-auto object-contain" />
                <span className="pointer-events-none text-center text-[clamp(13px,2.2vw,20px)] font-bold leading-[1.1] gen:text-[clamp(13px,1.2vw,21px)] text-[#17120d]">{m.ad}</span>
              </>
            )
            return alindi ? (
              <div key={m.id} className={kart} style={{ background: '#eaf7ec', borderColor: '#9ed6b0' }}>
                <span className="contents opacity-60">{ic}</span>
                <span className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-[#249a57] text-white"><Cizgi yol="M5 12.500l4.500 4.500L19 7.500" b={16} /></span>
              </div>
            ) : (
              <Tasi key={m.id} id={m.id} ad={m.ad} sinif={`${kart} cursor-grab touch-none active:cursor-grabbing`} stil={i === p.adim ? { background: 'linear-gradient(180deg,#fffdf0,#fff3c4)', borderColor: '#f7b93c', boxShadow: '0 0 18px rgba(255,190,50,.75)' } : { background: '#fffaf1', borderColor: '#f3cfae', boxShadow: '0 4px 10px rgba(140,80,30,.16)' }}>{ic}</Tasi>
            )
          })}
        </div>
        {/* sıradaki malzemeden kavanoza yol */}
        {p.adim < 4 && !dokum && (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full gen:block" aria-hidden>
            <motion.path key={p.adim} d={`M15.500 ${17 + p.adim * 23}Q30 ${8 + p.adim * 17} 42.500 ${46 + p.adim * 3}`} fill="none" stroke="#8c9cc0" strokeWidth="4" strokeLinecap="round" strokeDasharray="11 10" vectorEffect="non-scaling-stroke" animate={{ strokeDashoffset: [42, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }} />
          </svg>
        )}

        {/* zaman çizgisi */}
        <ol aria-label="Büyüme günleri" className={`${gun ? 'flex' : 'flex [@media(max-height:620px)_and_(orientation:portrait)]:hidden'} order-2 mx-auto w-full max-w-[560px] items-center justify-between rounded-[16px] border-2 border-[#f3cfae] bg-[#fffaf1]/95 px-[clamp(8px,1.2vw,24px)] py-[clamp(4px,0.5vw,10px)] shadow-[0_4px_10px_rgba(140,80,30,0.14)] gen:absolute gen:left-1/2 gen:top-[3%] gen:w-[clamp(390px,33%,800px)] gen:z-10 gen:max-w-none gen:-translate-x-1/2 ks:top-[2%] ks:w-[330px] ks:py-0`}>
          {ASAMA.map((a, i) => {
            const simdi = gun >= a.gun && (i === 3 || gun < ASAMA[i + 1].gun)
            return (
              <li key={a.ad} className="contents">
                {i > 0 && <span className="shrink-0 text-[#c08a62]"><Cizgi yol="M3 12h17M15 7l5 5-5 5" b={22} /></span>}
                <motion.span animate={{ scale: simdi ? 1.08 : 1 }} aria-current={simdi ? 'step' : undefined} className="flex min-w-0 flex-col items-center rounded-[12px] px-[clamp(3px,0.7vw,12px)] py-0.5 text-[clamp(12px,1.8vw,16px)] gen:text-[clamp(12px,1.05vw,19px)] leading-tight" style={{ background: simdi ? '#e2f6d8' : undefined, opacity: gun && gun < a.gun ? 0.5 : 1 }}>
                  <b className="font-extrabold">Gün {a.gun}</b>
                  <img src={`${P}${a.resim}.webp`} alt="" draggable={false} className="h-[clamp(22px,2vw,38px)] w-auto object-contain" />
                  <span className="font-semibold text-[#6f4a2e]">{a.ad}</span>
                </motion.span>
              </li>
            )
          })}
        </ol>

        {/* Menta Rehberi */}
        <aside aria-label="Menta Rehberi" className="relative z-10 order-1 flex items-end gap-2 gen:absolute gen:bottom-[4%] gen:right-[1.400%] gen:block gen:w-[clamp(200px,19%,440px)] ks:w-[168px]">
          <img src={`${P}tilki.webp`} alt="Bilim insanı Menta" draggable={false} className="h-[clamp(64px,13vw,104px)] w-auto shrink-0 gen:mx-auto gen:-mb-[3px] gen:h-[clamp(84px,8.600vw,200px)] ks:h-[76px]" />
          <div className="min-w-0 flex-1 rounded-[18px] border-[2.500px] border-[#f3cfae] bg-[#fffaf1] p-[clamp(8px,0.9vw,20px)] shadow-[0_6px_16px_rgba(140,80,30,0.18)]">
            <h2 className="hidden text-[clamp(16px,1.35vw,24px)] font-extrabold text-[#9a4d10] pc:block">Menta Rehberi</h2>
            <p aria-live="polite" className="flex min-h-[2.6em] items-center rounded-[12px] border-2 bg-white px-[clamp(8px,0.8vw,16px)] py-1.5 text-[clamp(16px,2.4vw,21px)] font-semibold leading-snug gen:min-h-[4.6em] gen:text-[clamp(16px,1.25vw,23px)] pc:mt-1.5 ks:text-[15px]" style={{ borderColor: p.mesaj?.hata ? '#ff9a5c' : '#f6dcc2', background: p.mesaj?.hata ? '#fff3ea' : '#fff' }}>{metin}</p>
            <span className="sr-only" role="img" aria-label={`5 adımın ${p.adim} tanesi bitti`} />
            <ul className="mt-[clamp(6px,0.7vw,14px)] hidden flex-col gap-[clamp(4px,0.45vw,10px)] border-t-2 border-[#f6dcc2] pt-[clamp(6px,0.7vw,14px)] text-[clamp(15px,1.2vw,22px)] font-semibold pc:flex">
              {MALZEME.map((m, i) => <li key={m.id} className="flex items-start gap-2 leading-snug" style={{ fontWeight: i === p.adim ? 800 : undefined }}><Onay tamam={i < p.adim} />{i < p.adim ? m.oldu : m.yap}</li>)}
            </ul>
          </div>
        </aside>
      </div>

      <div className={`${p.adim >= 4 ? 'flex' : 'hidden'} sticky bottom-2 z-20 mt-[clamp(8px,1vw,18px)] flex-wrap items-center justify-center gap-x-4 gap-y-2 pc:flex ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`}>
        <AnaDugme hazir={p.adim >= 4} nabiz={(p.adim === 4 && !gun) || bitti} onClick={basla}>
          {suruyor ? `Gün ${gun}` : bitti ? 'Neden böyle oldu?' : <>Deneyi Başlat! <Obj name="rocket" size={32} shadow={false} /></>}
        </AnaDugme>
      </div>
    </TasimaAlani>
  )
}

/* ------------------------------------------------------------------ sahne */
const ARKA = [[1186, 548, 40], [1232, 518, 44], [1290, 508, 48], [1348, 518, 44], [1394, 548, 40]]
const ON = [[1174, 574, 36], [1224, 586, 42], [1290, 590, 46], [1356, 586, 42], [1406, 574, 36]]
function Pamuk({ daire, islak }: { daire: number[][]; islak: boolean }) {
  return (
    <g>
      {daire.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r + 3.5} fill="#a9b2c4" />)}
      <g style={{ transition: 'fill 1.2s' }} fill={islak ? '#e3f1fb' : '#ffffff'}>{daire.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
      {daire.map(([x, y, r]) => <path key={x} d={`M${x - r * 0.62} ${y + r * 0.35}Q${x} ${y + r * 0.95} ${x + r * 0.62} ${y + r * 0.35}`} fill="none" stroke={islak ? '#c3dff2' : '#e6eaf2'} strokeWidth={r * 0.26} strokeLinecap="round" />)}
    </g>
  )
}
const KOK = ['M1290 596C1286 630 1296 662 1288 722', 'M1290 612C1270 634 1238 634 1214 664', 'M1290 612C1312 634 1344 632 1366 662', 'M1290 640C1272 660 1256 668 1246 700', 'M1291 640C1308 660 1326 668 1336 698', 'M1246 640C1238 652 1226 652 1206 652', 'M1334 640C1344 652 1356 650 1376 648']

function Sahne({ adim, gun, dokum }: { adim: number; gun: number; dokum: boolean }) {
  const kok = oran((gun - 1) / 4)
  const govde = oran((gun - 4) / 8)
  const yaprak = oran((gun - 5) / 9)
  const islak = adim >= 3 || dokum
  const sicak = adim >= 4
  const isik = sicak ? 85 : 20
  const nem = islak ? 70 : 10
  const gecis = { duration: 0.6, ease: 'easeOut' as const }
  return (
    <svg viewBox="0 0 2577 859" preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Sınıf masasında kavanoz${gun ? `, ${gun}. gün` : ''}`} className="absolute inset-0 h-full w-full select-none">
      <defs>
        <linearGradient id="fs-isin" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stopColor="#fff2a0" stopOpacity=".95" /><stop offset="1" stopColor="#ffe36b" stopOpacity=".05" /></linearGradient>
        <radialGradient id="fs-hale"><stop offset="0" stopColor="#fff6b8" stopOpacity=".95" /><stop offset="1" stopColor="#ffe066" stopOpacity="0" /></radialGradient>
      </defs>
      <image href={FASULYE_ZEMIN} width="2577" height="859" />

      <AnimatePresence>
        {sicak && (
          <motion.g key="gunes" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} pointerEvents="none">
            <circle cx="600" cy="205" r="230" fill="url(#fs-hale)" />
            <motion.g animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}><image href={`${P}gunes.webp`} x="560" y="150" width="112" height="112" /></motion.g>
            <motion.g animate={{ opacity: [0.55, 0.9, 0.55] }} transition={{ duration: 3, repeat: Infinity }}>
              <path d="M590 190 1440 420 1450 700 1130 720 560 300Z" fill="url(#fs-isin)" opacity=".6" />
              <path d="M600 225 1400 470 1180 640 580 275Z" fill="url(#fs-isin)" opacity=".7" />
            </motion.g>
          </motion.g>
        )}
      </AnimatePresence>
      {gun >= 14 && <circle cx="1290" cy="330" r="330" fill="url(#fs-hale)" pointerEvents="none" />}

      <Hedef id="kavanoz" ad="Kavanoz">
        <rect x="1080" y="320" width="420" height="450" fill="transparent" />
        {adim >= 1 && <motion.g initial={{ y: -260, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', bounce: 0.35, duration: 0.9 }}><Pamuk daire={ARKA} islak={islak} /></motion.g>}
        {/* gövde ve yapraklar */}
        {govde > 0 && (
          <g strokeLinecap="round" fill="none">
            {([['#3f7d22', 25], ['#7dc243', 17], ['#b5e27c', 5]] as const).map(([renk, kalin]) => <motion.path key={renk} d="M1290 570C1282 510 1300 440 1290 350" stroke={renk} strokeWidth={kalin} initial={{ pathLength: 0 }} animate={{ pathLength: govde }} transition={gecis} />)}
          </g>
        )}
        {adim >= 2 && [[1246, 540, -14], [1334, 540, 12]].map(([x, y, a], i) => (
          <motion.g key={x} initial={{ y: -300, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5, duration: 0.9, delay: i * 0.18 }}>
            <g transform={`rotate(${a} ${x} ${y})`}><image href={`${P}fasulye.webp`} x={x - 36 - kok * 4} y={y - 36 - kok * 4} width={72 + kok * 8} height={72 + kok * 8} /></g>
          </motion.g>
        ))}
        {adim >= 1 && <motion.g initial={{ y: -260, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', bounce: 0.35, duration: 0.9 }}><Pamuk daire={ON} islak={islak} /></motion.g>}
        {yaprak > 0 && (
          <motion.g initial={{ y: 200, scale: 0.1 }} animate={{ y: 220 * (1 - govde), scale: 0.18 + yaprak * 0.95 }} transition={gecis} style={{ originX: 0.5, originY: 1 }}>
            <image href={`${P}yaprak.webp`} x="1178" y="246" width="224" height="113" />
          </motion.g>
        )}
        {/* kökler toprağın içinde uzar */}
        {kok > 0 && <g fill="none" strokeLinecap="round">{KOK.map((d, i) => <motion.path key={d} d={d} stroke="#f0dcb4" strokeWidth={i ? 6 : 10} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: oran(i > 4 ? kok * 2 - 1 : kok), opacity: i > 4 && kok < 0.6 ? 0 : 1 }} transition={gecis} />)}</g>}
        <path d="M1158 468V690" stroke="#fff" strokeWidth="16" strokeLinecap="round" opacity=".28" />
      </Hedef>

      {/* su kabı eğilir ve döker */}
      <AnimatePresence>
        {dokum && (
          <motion.g key="kap" pointerEvents="none" initial={{ x: -260, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -260, opacity: 0 }} transition={{ duration: 0.45 }}>
            <motion.g initial={{ rotate: -45 }} animate={{ rotate: [-45, 6, 2, 6] }} transition={{ duration: 1.6 }}><image href={`${P}kap.webp`} x="1030" y="170" width="220" height="210" /></motion.g>
            {Array.from({ length: 9 }, (_, i) => <motion.image key={i} href={`${P}su.webp`} width="26" height="38" x={1244 + (i % 3) * 14} initial={{ y: 290, opacity: 0 }} animate={{ y: 500, opacity: [0, 1, 1, 0] }} transition={{ duration: 0.6, delay: 0.45 + i * 0.16 }} />)}
          </motion.g>
        )}
      </AnimatePresence>

      {/* ışık ve nem ölçer */}
      <g transform="translate(1642 582) rotate(5)" fontFamily="Nunito, sans-serif" fill="#26313a" pointerEvents="none">
        <text x="10" y="27" fontSize="23" fontWeight="700">Işık:</text>
        <image href={`${P}gunes.webp`} x="4" y="33" width="30" height="30" /><text x="38" y="58" fontSize="29" fontWeight="800">%{isik}</text>
        <path d="M4 69H102" stroke="#8fa9b2" strokeWidth="2" />
        <text x="8" y="93" fontSize="23" fontWeight="700">Nem:</text>
        <image href={`${P}su.webp`} x="8" y="98" width="19" height="28" /><text x="36" y="122" fontSize="29" fontWeight="800">%{nem}</text>
      </g>

      {/* kutlama */}
      {gun >= 14 && (
        <g pointerEvents="none">
          {[[1130, 300, 44], [1440, 330, 40], [1180, 200, 28], [1400, 205, 30], [1086, 420, 24]].map(([x, y, b], i) => (
            <motion.path key={x} d={`M${x} ${y - b}Q${x + b * 0.14} ${y - b * 0.14} ${x + b} ${y}Q${x + b * 0.14} ${y + b * 0.14} ${x} ${y + b}Q${x - b * 0.14} ${y + b * 0.14} ${x - b} ${y}Q${x - b * 0.14} ${y - b * 0.14} ${x} ${y - b}Z`} fill="#ffc93c" stroke="#fff" strokeWidth="4" animate={{ scale: [0.3, 1, 0.3], opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.6, delay: i * 0.22, repeat: Infinity }} />
          ))}
          <motion.g initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 11 }}>
            <g transform="translate(-28 0)">
            <path d="M1500 330 1530 285 1520 240 1570 250 1600 205 1635 240 1685 215 1690 262 1740 270 1712 305 1738 345 1688 350 1672 392 1630 366 1590 392 1570 358 1498 398 1524 350Z" fill="#fff" stroke="#f08a24" strokeWidth="8" strokeLinejoin="round" />
            <text x="1621" y="318" textAnchor="middle" fontSize="46" fontWeight="900" fill="#c2570a" fontFamily="Nunito, sans-serif" transform="rotate(5 1621 305)">FIŞKIR!</text>
            </g>
          </motion.g>
        </g>
      )}
    </svg>
  )
}
