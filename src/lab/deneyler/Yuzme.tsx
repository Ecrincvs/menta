/**
 * 2. DENEY — Suda Yüzenler ve Batanlar (referans: docs/reference/lab-02-yuzme.jpg)
 * Yedi eşya akvaryuma bırakılır; yüzen yüzeyde sallanır, batan kuma iner. Sonra batanlara dokunulur.
 * Sahne koordinatı oda.webp pikselleridir (2577 × 859); parçalar scripts/art/lab-02-yuzme.py ile kesilir.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme, Cizgi, Onay } from '../DeneyDuzeni'
import { Dokun, Hedef, Tasi, TasimaAlani, useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'

const P = '/assets/art/lab/02/'
/** x, y: eşyanın son yeri (sol üst köşe); g, h: boyu */
const ESYA = [
  { id: 'ordek', ad: 'Ördek', uzun: 'Plastik ördek', yuzer: true, x: 952, y: 262, g: 145, h: 154 },
  { id: 'tas', ad: 'Taş', uzun: 'Taş', yuzer: false, x: 948, y: 582, g: 142, h: 105 },
  { id: 'blok', ad: 'Tahta Blok', uzun: 'Tahta blok', yuzer: true, x: 1166, y: 306, g: 147, h: 123 },
  { id: 'anahtar', ad: 'Anahtar', uzun: 'Metal anahtar', yuzer: false, x: 1222, y: 580, g: 146, h: 110 },
  { id: 'top', ad: 'Plastik Top', uzun: 'Plastik top', yuzer: true, x: 1352, y: 292, g: 118, h: 118 },
  { id: 'para', ad: 'Madenî Para', uzun: 'Madenî para', yuzer: false, x: 1512, y: 596, g: 91, h: 84 },
  { id: 'yaprak', ad: 'Yaprak', uzun: 'Yaprak', yuzer: true, x: 1500, y: 318, g: 149, h: 108 },
]
/** kartta suya değmemiş küçük resim, sahnede büyük resim */
const kartResmi = (id: string) => P + (id === 'top' ? 'top.svg' : ['ordek', 'blok', 'yaprak'].includes(id) ? `k-${id}.webp` : `${id}.webp`)
type Esya = (typeof ESYA)[number]
const YUZEN = ESYA.filter((e) => e.yuzer)
const BATAN = ESYA.filter((e) => !e.yuzer)

export function YuzmeDeneyi(p: YeniDeneyProps) {
  const [suda, setSuda] = useState<string[]>([])
  const [bulunan, setBulunan] = useState<string[]>([])
  const [yazi, setYazi] = useState<{ e: Esya; no: number } | null>(null)
  const sonra = useSonra()
  const bitti = p.adim >= 2

  const birak = (id: string) => {
    const e = ESYA.find((x) => x.id === id)
    if (!e || suda.includes(id)) return
    const l = [...suda, id]
    setSuda(l)
    sonra(330, () => { labSes('splash'); setYazi({ e, no: l.length }) })
    sonra(e.yuzer ? 1000 : 1500, () => { labSes(e.yuzer ? 'pop' : 'damla'); p.soyle(e.yuzer ? `${e.uzun} suyun üstünde kaldı: yüzüyor!` : `${e.uzun} dibe indi: battı!`) })
    if (l.length === ESYA.length) sonra(2400, () => { setYazi(null); p.bitir(0) })
  }
  const dokun = (e: Esya) => {
    if (p.adim !== 1 || bulunan.includes(e.id)) return
    if (e.yuzer) return p.hata(`${e.uzun} yüzüyor. Batanlar dipte, kumun üstünde!`)
    const l = [...bulunan, e.id]
    setBulunan(l)
    labSes('ding')
    if (l.length === BATAN.length) { sonra(300, () => labSes('alkis')); p.bitir(1) }
  }
  const tamamla = () => {
    if (bitti) return p.sonuca()
    labSes('boop')
    p.soyle(p.adim === 0 ? 'Önce bütün eşyaları suya bırak.' : 'Önce batan 3 eşyaya dokun.')
  }
  const metin = p.mesaj?.metin ?? (bitti ? 'Hepsini buldun! Neden battıklarını öğrenelim mi?' : p.adim === 1 ? 'Şimdi batan 3 eşyaya dokun!' : suda.length ? `Sırada ne var? ${ESYA.length - suda.length} eşya kaldı.` : 'Eşyaları akvaryuma sürükle ve bırak. Hangisi yüzecek, hangisi batacak?')
  const liste = (baslik: string, ikon: 'yelkenli' | 'capa', l: Esya[]) => (
    <div>
      <h3 className="flex items-center gap-1.5 text-[clamp(14px,1.15vw,21px)] font-extrabold tracking-wide"><Simge ad={ikon} /> {baslik}</h3>
      <ul className="mt-[2px] flex flex-col gap-[clamp(1px,0.25vw,6px)] text-[clamp(14px,1.15vw,21px)] kp:gap-0 kp:text-[13px] kp:!leading-tight font-semibold">
        {l.map((e, i) => {
          // hangi eşyanın nereye gittiği önceden söylenmez: satırlar bırakma sırasıyla dolar
          const konan = suda.filter((id) => l.some((x) => x.id === id))[i]
          const ad = l.find((x) => x.id === konan)?.uzun
          return <li key={e.id} className="flex items-center gap-2 leading-snug"><Onay tamam={!!ad} />{ad ?? <span className="text-[#a08a74]">?</span>}</li>
        })}
      </ul>
    </div>
  )

  return (
    <TasimaAlani birak={birak} tekHedef="su">
      <div className={`${bitti ? 'mt-auto gen:mt-0' : 'flex-1'} relative flex flex-col justify-center gap-[clamp(10px,1.800vh,20px)] gen:block gen:flex-1 gen:min-h-[390px] kp:!min-h-[356px] gen:overflow-hidden gen:rounded-[24px] gen:border-[3px] gen:border-[#f0c39b] ks:min-h-[230px]`}>
        <div className={`relative order-3 -mx-[clamp(4px,1.400vw,14px)] max-h-[86vw] min-h-[180px] flex-1 ${bitti ? 'h-[min(86vw,calc(100vh-300px))] flex-none' : ''} gen:mx-0 gen:h-auto overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] gen:absolute gen:inset-0 gen:max-h-none gen:rounded-none gen:border-0`}>
          <Sahne suda={suda} bulunan={bulunan} adim={p.adim} yazi={yazi} dokun={dokun} />
        </div>

        {/* eşyalar */}
        <div className={`${p.adim >= 1 ? 'hidden gen:flex' : 'flex'} relative z-20 order-4 flex-wrap justify-center gap-2 gen:flex-nowrap gen:justify-start gen:absolute gen:bottom-[4%] gen:left-[1.200%] gen:top-[4%] gen:w-[clamp(158px,14.700%,380px)] gen:flex-col gen:gap-[1.800%] gen:rounded-[20px] gen:border-2 gen:border-[#f3cfae] gen:bg-[#fff6e8] gen:p-[clamp(6px,0.8vw,18px)] ks:!grid ks:w-[150px] ks:grid-cols-2 ks:gap-1.5 ks:p-1.5`}>
          {ESYA.map((e) => {
            const kondu = suda.includes(e.id)
            const kart = 'relative flex min-h-[clamp(66px,12.500vh,150px)] w-[calc(25%-6px)] min-w-0 flex-col gen:w-full items-center justify-center gap-0.5 rounded-[14px] border-[2.500px] px-1 py-1 gen:min-h-0 gen:flex-1 pc:flex-row pc:justify-start pc:gap-[7%] pc:px-[6%] ks:gap-0 ks:rounded-[10px] ks:p-0'
            const ic = (
              <>
                <span className="hidden shrink-0 grid-cols-2 gap-[4px] pc:grid" aria-hidden>{Array.from({ length: 6 }, (_, k) => <i key={k} className="h-[5px] w-[5px] rounded-full bg-[#e2b48e]" />)}</span>
                <img src={kartResmi(e.id)} alt="" draggable={false} className="pointer-events-none h-[clamp(32px,6.200vh,76px)] w-[clamp(36px,12vw,86px)] shrink-0 object-contain pc:h-[clamp(28px,2.700vw,52px)] pc:w-[clamp(32px,3vw,58px)] ks:h-[30px] ks:w-[40px]" />
                <span className="pointer-events-none text-center text-[clamp(13px,2.100vw,19px)] font-bold leading-[1.1] text-[#17120d] pc:text-left pc:text-[clamp(14px,1.150vw,21px)] ks:text-[12px]">{e.ad}</span>
              </>
            )
            return kondu ? (
              <div key={e.id} className={kart} style={{ background: '#eaf7ec', borderColor: '#9ed6b0' }}>
                {ic}
                <span className="absolute -right-1.5 -top-1.5 grid h-[22px] w-[22px] place-items-center rounded-full border-2 border-white bg-[#249a57] text-white"><Cizgi yol="M5 12.500l4.500 4.500L19 7.500" b={14} /></span>
              </div>
            ) : (
              <Tasi key={e.id} id={e.id} ad={e.ad} sinif={`${kart} cursor-grab touch-none active:cursor-grabbing`} stil={{ background: '#fffcf6', borderColor: '#f3cfae', boxShadow: '0 3px 8px rgba(140,80,30,.14)' }}>{ic}</Tasi>
            )
          })}
        </div>

        {/* Menta Rehberi */}
        <aside aria-label="Menta Rehberi" className="relative z-10 order-1 gen:absolute gen:right-[1.200%] gen:w-[clamp(212px,18.500%,480px)] pc:bottom-[4%] pc:top-[4%] pc:flex pc:flex-col pc:rounded-[20px] pc:border-2 pc:border-[#f3cfae] pc:bg-[#fffaf1] pc:p-[clamp(8px,0.9vw,22px)] ks:bottom-[4%] ks:top-[4%] ks:w-[min(168px,21%)] ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fffaf1] ks:p-1.5">
          <h2 className="hidden text-[clamp(16px,1.35vw,24px)] font-extrabold text-[#9a4d10] pc:block">Menta Rehberi</h2>
          <div className="flex items-center gap-1.5 ks:h-full ks:flex-col ks:justify-between pc:-ml-[22%] pc:mt-1 pc:items-end pc:gap-0">
            <p aria-live="polite" className="relative order-2 flex min-h-[42px] min-w-0 flex-1 items-center rounded-[16px] border-[2.500px] bg-white px-[clamp(9px,0.9vw,20px)] py-1 text-[clamp(13.500px,1.900vw,17px)] font-semibold leading-snug shadow-[0_4px_12px_rgba(140,80,30,0.16)] pc:order-1 pc:min-h-[6.200em] pc:text-[clamp(13.500px,1.200vw,23px)] ks:order-1 ks:w-full ks:flex-none ks:px-1.5 ks:text-[12.500px]" style={{ borderColor: p.mesaj?.hata ? '#ff9a5c' : '#f3cfae', background: p.mesaj?.hata ? '#fff3ea' : '#fff' }}>{metin}</p>
            <img src={`${P}tilki.webp`} alt="Büyüteçli Menta" draggable={false} className="order-1 h-[clamp(46px,8.500vw,80px)] w-auto shrink-0 pc:order-2 pc:-mr-[5%] pc:h-auto pc:w-[41%] ks:order-2 ks:h-auto ks:min-h-0 ks:w-auto ks:flex-1 ks:object-contain ks:object-bottom" />
          </div>
          <span className="sr-only" role="img" aria-label={`2 adımın ${p.adim} tanesi bitti`} />
          <div className="hidden min-h-0 flex-1 flex-col justify-evenly border-t-2 border-[#f6dcc2] pc:flex">
            {liste('YÜZENLER', 'yelkenli', YUZEN)}
            {liste('BATANLAR', 'capa', BATAN)}
          </div>
        </aside>
      </div>

      <div className={`${bitti ? 'mb-auto flex gen:mb-0' : 'hidden'} sticky bottom-2 z-20 mt-[clamp(8px,2vh,22px)] gen:mt-[clamp(8px,1vw,18px)] flex-wrap items-center justify-center gap-x-4 gap-y-2 pc:flex ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`}>
        <AnaDugme hazir={bitti} nabiz={bitti} onClick={tamamla}>Deneyi Tamamla</AnaDugme>
      </div>
    </TasimaAlani>
  )
}

/** yelkenli ve çapa (referanstaki küçük simgeler) */
export function Simge({ ad }: { ad: 'yelkenli' | 'capa' }) {
  return (
    <svg viewBox="0 0 24 24" width="1.25em" height="1.25em" className="shrink-0" aria-hidden>
      <SimgeYolu ad={ad} />
    </svg>
  )
}
const SimgeYolu = ({ ad }: { ad: 'yelkenli' | 'capa' }) =>
  ad === 'yelkenli' ? (
    <><path d="M11 2v14" stroke="#7a4a22" strokeWidth="1.500" /><path d="M10 3 3 15h7Z" fill="#ffb02e" /><path d="M12.500 5 20 15h-7.500Z" fill="#ef4a3c" /><path d="M2 17h20l-3 5H5Z" fill="#a8642f" /></>
  ) : (
    <g fill="none" stroke="#5b7488" strokeWidth="2.200" strokeLinecap="round"><circle cx="12" cy="4.500" r="2.200" /><path d="M12 7v14M8 10.500h8M4 14c0 4.500 4 7 8 7s8-2.500 8-7M2.500 16 4 13.500 6.500 15M21.500 16 20 13.500 17.500 15" /></g>
  )

const DALGA = (y: number, a: number) => `M839 ${y}C940 ${y - a} 1010 ${y + a} 1100 ${y}S1270 ${y + a} 1380 ${y - a * 0.5} 1600 ${y + a} 1739 ${y}`
const Pul = ({ y, ad, simge }: { y: number; ad: string; simge: 'yelkenli' | 'capa' }) => (
  <g>
    <rect x="1096" y={y - 27} width="384" height="54" rx="27" fill="#dff1fa" stroke="#4d8db8" strokeWidth="3" />
    <text x="1268" y={y + 11} textAnchor="middle" fontSize="28" fontWeight="800" fill="#2a628a" fontFamily="Nunito, sans-serif">{ad}</text>
    <svg x="1430" y={y - 18} width="36" height="36" viewBox="0 0 24 24"><SimgeYolu ad={simge} /></svg>
  </g>
)

function Sahne({ suda, bulunan, adim, yazi, dokun }: { suda: string[]; bulunan: string[]; adim: number; yazi: { e: Esya; no: number } | null; dokun: (e: Esya) => void }) {
  const mx = yazi ? yazi.e.x + yazi.e.g / 2 : 0
  const esya = (e: Esya) => (
    <motion.g key={e.id} initial={{ y: -430 }} animate={e.yuzer ? { y: [-430, -40, 74, -20, 8, 0] } : { y: [-430 - (e.y - 300), 340 - e.y, 400 - e.y, 0] }} transition={e.yuzer ? { duration: 1.7, times: [0, 0.2, 0.42, 0.66, 0.84, 1], ease: 'easeInOut' } : { duration: 1.5, times: [0, 0.22, 0.4, 1], ease: 'easeIn' }}>
      <motion.g animate={e.yuzer ? { y: [0, 7, 0], rotate: [-2, 2, -2] } : { rotate: 0 }} transition={{ duration: 3 + (e.x % 5) * 0.2, repeat: e.yuzer ? Infinity : 0, delay: 1.7, ease: 'easeInOut' }}>
        <Dokun ad={`${e.uzun}, ${e.yuzer ? 'suyun üstünde' : 'dipte'}`} dokun={() => dokun(e)}>
          <rect x={e.x - 14} y={e.y - 14} width={e.g + 28} height={e.h + 28} rx="40" fill={bulunan.includes(e.id) ? 'rgba(130,235,120,.55)' : adim === 1 && !e.yuzer ? 'rgba(255,255,255,.18)' : 'transparent'} stroke={bulunan.includes(e.id) ? '#fff' : 'none'} strokeWidth="5" />
          {!e.yuzer && <ellipse cx={e.x + e.g / 2} cy={e.y + e.h - 6} rx={e.g * 0.5} ry="11" fill="#8d6c3c" opacity=".35" />}
          <image href={P + (e.id === 'top' ? 'top.svg' : `${e.id}.webp`)} x={e.x} y={e.y} width={e.g} height={e.h} />
        </Dokun>
      </motion.g>
    </motion.g>
  )
  return (
    <svg viewBox="0 0 2577 859" preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Laboratuvarda su dolu akvaryum. ${suda.length} eşya suda`} className="absolute inset-0 h-full w-full select-none">
      <defs><clipPath id="yz-su"><rect x="839" y="0" width="900" height="736" /></clipPath></defs>
      <image href={`${P}oda.webp`} width="2577" height="859" />
      <Hedef id="su" ad="Akvaryum"><rect x="820" y="180" width="940" height="570" fill="transparent" /></Hedef>

      {/* batanların ve yüzenlerin alanı */}
      <g pointerEvents="none" fill="none" stroke="#3f7fae" strokeWidth="4" strokeDasharray="13 10">
        <path d="M862 402V436Q862 458 884 458H1096M1480 458H1694Q1716 458 1716 436V402" />
        <path d="M1096 527H884Q862 527 862 549V690Q862 712 884 712H1694Q1716 712 1716 690V549Q1716 527 1694 527H1480" />
      </g>

      {ESYA.filter((e) => suda.includes(e.id)).map(esya)}

      {/* öndeki su: batan kısımların üstünü hafif mavi örter */}
      <g pointerEvents="none" clipPath="url(#yz-su)">
        <motion.g animate={{ y: [0, 4, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
          <path d={`${DALGA(386, 9)}V760H839Z`} fill="#6fc0e6" opacity=".26" />
          <path d={DALGA(388, 9)} fill="none" stroke="#4c9cc9" strokeWidth="5" />
          <path d={DALGA(383, 9)} fill="none" stroke="#fff" strokeWidth="5" opacity=".95" />
        </motion.g>
        {Array.from({ length: 9 }, (_, i) => <motion.circle key={i} cx={900 + i * 97} r={4 + (i % 3) * 3} fill="rgba(255,255,255,.35)" stroke="#fff" strokeWidth="2" animate={{ cy: [670, 410], opacity: [0, 0.9, 0] }} transition={{ duration: 3.4 + (i % 4) * 0.6, delay: i * 0.5, repeat: Infinity }} />)}
      </g>
      <g pointerEvents="none"><Pul y={458} ad="YÜZEYDE YÜZENLER" simge="yelkenli" /><Pul y={527} ad="DİBE BATANLAR" simge="capa" /></g>

      {/* sıçrama ve yazılar */}
      <AnimatePresence>
        {yazi && (
          <motion.g key={yazi.no} pointerEvents="none" exit={{ opacity: 0 }}>
            {Array.from({ length: 12 }, (_, i) => {
              const a = Math.PI * (0.12 + (i / 11) * 0.76)
              return <motion.path key={i} d="M0-15Q-11 4 0 9 11 4 0-15Z" fill="#8fd6f5" stroke="#3f93c6" strokeWidth="2.500" initial={{ x: mx, y: 350, opacity: 1, scale: 1 }} animate={{ x: mx + Math.cos(a) * 130, y: [350, 350 - Math.sin(a) * (110 + (i % 3) * 40), 372], opacity: [1, 1, 0] }} transition={{ duration: 0.85, ease: 'easeOut' }} />
            })}
            {[0, 1].map((i) => <motion.ellipse key={i} cx={mx} cy="352" fill="none" stroke="#fff" strokeWidth="5" initial={{ rx: 20, ry: 5, opacity: 0.9 }} animate={{ rx: 130, ry: 22, opacity: 0 }} transition={{ duration: 1.1, delay: i * 0.25 }} />)}
            <motion.image href={`${P}patlama.webp`} x={mx + (mx > 1450 ? -250 : 60)} y="96" width="190" height="150" initial={{ scale: 0, opacity: 1 }} animate={{ scale: [0, 1.15, 1, 1, 0.6], opacity: [1, 1, 1, 1, 0] }} transition={{ duration: 1.5, times: [0, 0.2, 0.3, 0.8, 1] }} />
            <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: yazi.e.yuzer ? 0.9 : 1.2, type: 'spring', stiffness: 300, damping: 12 }}>
              <g transform={`translate(${mx} ${yazi.e.yuzer ? yazi.e.y - 44 : yazi.e.y - 26}) rotate(${yazi.e.yuzer ? -7 : 7})`} textAnchor="middle" fontWeight="900" fontFamily="Nunito, sans-serif" fill={yazi.e.yuzer ? '#d96a12' : '#1f6797'} stroke="#fff" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">
                <text fontSize="44">{yazi.e.yuzer ? 'POP!' : 'LUP!'}</text><text y="33" fontSize="31">{yazi.e.yuzer ? 'YÜZÜYOR!' : 'BATTI!'}</text>
              </g>
            </motion.g>
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  )
}
