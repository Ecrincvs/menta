/**
 * 3. DENEY — Renklerin Karışımı (referans: docs/reference/lab-03-renkler.jpg)
 * İki ana renk kaba dökülür, fırçayla karıştırılır, ara renk bulunur: yeşil → turuncu → mor. Sünger kabı boşaltır.
 * Sahne koordinatı referansın 2576 px'lik görünümüdür (üst çubuk çıkarılmış: y − 153); parçalar scripts/art/lab-03-renkler.py ile kesilir.
 * Proje sahibinin isteği: "şırr", "boom" gibi yazı ve gürültülü ses yok.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme, Onay } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { Hedef, Tasi, TasimaAlani, useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'

const P = '/assets/art/lab/03/'
type Boya = 'mavi' | 'sari' | 'kirmizi'
const BOYA: Record<Boya, { ad: string; renk: string; koyu: string; yazi: string }> = {
  mavi: { ad: 'Mavi', renk: '#2f74d8', koyu: '#1c4fa3', yazi: '#1f5fc4' },
  sari: { ad: 'Sarı', renk: '#ffd52e', koyu: '#d9a406', yazi: '#946200' },
  kirmizi: { ad: 'Kırmızı', renk: '#e6322f', koyu: '#a91d1d', yazi: '#c42424' },
}
interface Ara { id: string; ad: string; renk: string; koyu: string }
const ARA: Ara[] = [
  { id: 'mavi+sari', ad: 'Yeşil', renk: '#4fc043', koyu: '#1f7a24' },
  { id: 'kirmizi+sari', ad: 'Turuncu', renk: '#ff8f1f', koyu: '#a84c00' },
  { id: 'kirmizi+mavi', ad: 'Mor', renk: '#8d52cf', koyu: '#6330a3' },
]
const ALET = [
  { id: 'mavi', ad: 'Mavi Boya', resim: 'k-mavi' }, { id: 'sari', ad: 'Sarı Boya', resim: 'k-sari' }, { id: 'kirmizi', ad: 'Kırmızı Boya', resim: 'k-kirmizi' },
  { id: 'firca', ad: 'Karıştırma Fırçası', resim: 'firca' }, { id: 'su', ad: 'Su Kabı', resim: 'su' }, { id: 'sunger', ad: 'Sünger', resim: 'sunger' },
]
const buyuk = (s: string) => s.toLocaleUpperCase('tr')
const kucuk = (s: string) => s.toLocaleLowerCase('tr')
const Nokta = ({ renk }: { renk: string }) => <i className="inline-block h-[0.95em] w-[0.95em] shrink-0 rounded-full align-[-0.1em]" style={{ background: `radial-gradient(circle at 35% 30%, #ffffffb0, ${renk} 45%)`, boxShadow: `inset 0 0 0 1.5px rgba(0,0,0,.15)` }} />

type Is = Boya | 'firca' | 'su' | 'sunger' | null

export function RenklerDeneyi(p: YeniDeneyProps) {
  const [kap, setKap] = useState<Boya[]>([])
  const [sulu, setSulu] = useState(false)
  const [karisti, setKaristi] = useState(false)
  const [is, setIs] = useState<Is>(null)
  const sonra = useSonra()
  const bitti = p.adim >= ARA.length
  const hedef = ARA[Math.min(p.adim, 2)]
  const olan = kap.length === 2 ? ARA.find((a) => a.id === [...kap].sort().join('+'))! : null

  const birak = (id: string) => {
    if (is || bitti) return
    if (id === 'firca') {
      if (kap.length < 2) return p.soyle(kap.length ? 'Tek renk karışınca değişmez. Bir boya daha dök.' : 'Kap boş. Önce iki boya dök.')
      if (karisti) return p.soyle('Bu zaten karıştı. Süngerle kabı temizle.')
      setIs('firca')
      labSes('pop')
      const dogru = olan!.id === hedef.id
      const k = p.adim
      sonra(1500, () => setKaristi(true))
      sonra(2300, () => {
        setIs(null)
        if (dogru) { labSes('ding'); p.bitir(k) } else p.hata(`${olan!.ad} oldu. Biz ${kucuk(hedef.ad)} arıyoruz. Süngerle temizle, yeniden dene!`)
      })
      return
    }
    if (id === 'su') {
      if (!kap.length) return p.soyle('Önce boya dök. Su, boyanın rengini açar.')
      if (sulu) return p.soyle('Yeterince su var.')
      setIs('su')
      labSes('damla')
      return sonra(1100, () => { setSulu(true); setIs(null); p.soyle('Su ekledin: renk biraz açıldı!') })
    }
    if (id === 'sunger') {
      if (!kap.length) return p.soyle('Kap zaten tertemiz.')
      setIs('sunger')
      labSes('pop')
      return sonra(1000, () => { setKap([]); setSulu(false); setKaristi(false); setIs(null) })
    }
    const b = id as Boya
    if (karisti) return p.soyle('Kap dolu. Önce süngerle temizle.')
    if (kap.includes(b)) return p.hata('Aynı boyadan bir daha koyarsan renk değişmez. Başka bir boya seç.')
    if (kap.length === 2) return p.soyle('İki boya yeter. Şimdi fırçayla karıştır!')
    setIs(b)
    labSes('damla')
    sonra(600, () => setKap([...kap, b]))
    sonra(1500, () => setIs(null))
  }

  const metin = p.mesaj?.metin ?? (bitti ? 'Üç yeni renk buldun! Nasıl olduğunu öğrenelim mi?'
    : karisti && !is ? (p.adim > 0 && olan?.id === ARA[p.adim - 1].id ? `Yeni renk: ${kucuk(olan.ad)}! Kabı süngerle temizle, sıra ${kucuk(hedef.ad)} renkte.` : 'Kabı süngerle temizle, yeniden dene!')
    : kap.length === 2 ? 'Şimdi fırçayla karıştır!'
    : kap.length === 1 ? 'Güzel! Bir boya daha dök.'
    : p.adim === 0 ? 'Sarı ve mavi boyayı kaba dök, fırçayla karıştır! Hangi yeni renk olacak?'
    : `${buyuk(hedef.ad)} yapmak için hangi iki boyayı karıştırmalıyız?`)

  const satir = (tamam: boolean, ad: string, renk?: string) => <li key={ad} className="flex items-center gap-2 leading-snug"><Onay tamam={tamam} /> <span>{ad} {renk && <Nokta renk={renk} />}</span></li>
  const baslik = (b: string) => <h3 className="text-[clamp(13px,1.05vw,20px)] font-extrabold tracking-wide text-[#6b3a12]">{b}</h3>
  const KART = 'pc:rounded-[18px] pc:border-[3px] pc:border-[#f6e6cf] pc:bg-[#fffaf1] pc:shadow-[0_8px_20px_rgba(120,70,30,0.22)]'

  return (
    <TasimaAlani birak={birak} tekHedef="kap">
      <div className="relative flex flex-1 flex-col gap-2.5 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
        <div className="relative order-3 max-h-[92vw] min-h-[180px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] gen:absolute gen:inset-0 gen:max-h-none gen:rounded-none gen:border-0">
          <Sahne kap={kap} sulu={sulu} karisti={karisti} is={is} olan={olan} hedef={hedef} bitti={bitti} ipucu={p.adim === 0 && !kap.length && !is} />
        </div>

        {/* boyalar ve araçlar */}
        <div className="relative z-20 order-4 grid grid-cols-3 gap-2 gen:absolute gen:left-[1.900%] gen:gap-[2.200%] gen:rounded-[20px] gen:border-[3px] gen:border-[#fffaf0] gen:bg-[#fbeedd] gen:shadow-[0_8px_20px_rgba(120,70,30,0.22)] pc:bottom-[16%] pc:top-[14%] pc:flex pc:w-[clamp(168px,15.700%,400px)] pc:flex-col pc:p-[clamp(7px,0.9vw,22px)] ks:bottom-[4%] ks:top-[4%] ks:w-[158px] ks:grid-cols-2 ks:gap-1.5 ks:p-1.5">
          {ALET.map((e) => (
            <Tasi key={e.id} id={e.id} ad={e.ad} sinif="relative flex min-h-[64px] w-full min-w-0 cursor-grab touch-none flex-col items-center justify-center gap-0.5 rounded-[14px] border-[2.500px] px-1 py-1 active:cursor-grabbing sm:min-h-[92px] gen:min-h-0 pc:flex-1 pc:flex-row pc:justify-start pc:gap-[5%] pc:px-[5%] ks:gap-0 ks:rounded-[10px] ks:p-0" stil={{ background: '#fffcf6', borderColor: '#f3dcc0', boxShadow: '0 3px 8px rgba(140,80,30,.14)' }}>
              <img src={`${P}${e.resim}.webp`} alt="" draggable={false} className="pointer-events-none h-[clamp(32px,7vw,62px)] w-[clamp(36px,8vw,68px)] shrink-0 object-contain pc:h-[clamp(34px,3.300vw,70px)] pc:w-[clamp(36px,3.500vw,76px)] ks:h-[40px] ks:w-[46px]" />
              <span className="pointer-events-none min-w-0 text-center text-[clamp(13px,2.300vw,19px)] font-bold leading-[1.1] text-[#2a1c10] pc:flex-1 pc:text-left pc:text-[clamp(14px,1.150vw,23px)] ks:text-[12px]">{e.ad}</span>
              <span className="hidden shrink-0 grid-cols-2 gap-[4px] min-[1200px]:pc:grid" aria-hidden>{Array.from({ length: 6 }, (_, k) => <i key={k} className="h-[4px] w-[4px] rounded-full bg-[#d9b999]" />)}</span>
            </Tasi>
          ))}
        </div>

        {/* Menta Rehberi + yapılanlar */}
        <aside aria-label="Menta Rehberi" className="relative z-10 order-1 gen:absolute gen:right-[1.900%] pc:bottom-[5%] pc:top-[14%] pc:flex pc:w-[clamp(222px,17%,440px)] pc:flex-col pc:justify-start pc:gap-[2.500%] ks:bottom-[4%] ks:top-[4%] ks:w-[min(200px,25%)] ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fffaf1] ks:p-1.5">
          <div className={`${KART} ks:h-full`}>
            <h2 className="hidden rounded-t-[15px] bg-[#fbe6cc] px-[clamp(10px,1vw,24px)] py-[clamp(3px,0.5vw,12px)] text-[clamp(16px,1.35vw,28px)] font-extrabold text-[#7a4314] pc:block">Menta Rehberi</h2>
            <div className="flex items-center gap-1.5 pc:-ml-[26%] pc:items-end pc:gap-0 pc:pt-[clamp(6px,0.8vw,18px)] ks:h-full ks:flex-col ks:justify-between">
              <p aria-live="polite" className="relative order-2 flex min-h-[62px] min-w-0 flex-1 items-center rounded-[16px] border-[2.500px] bg-white px-[clamp(9px,0.9vw,20px)] py-1.5 text-[clamp(16px,2.400vw,21px)] font-semibold leading-snug shadow-[0_4px_12px_rgba(140,80,30,0.16)] pc:order-1 pc:mb-[clamp(10px,1.4vw,34px)] pc:min-h-[6.200em] pc:text-[clamp(15px,1.150vw,24px)] ks:order-1 ks:w-full ks:flex-none ks:px-2 ks:text-[14px]" style={{ borderColor: p.mesaj?.hata ? '#ff9a5c' : '#f3dcc0', background: p.mesaj?.hata ? '#fff3ea' : '#fff' }}>{metin}</p>
              <img src={`${P}tilki.webp`} alt="Fırçalı Menta" draggable={false} className="order-1 h-[clamp(74px,16vw,130px)] w-auto shrink-0 pc:order-2 pc:h-auto pc:w-[46%] ks:order-2 ks:h-auto ks:min-h-0 ks:w-auto ks:flex-1 ks:object-contain ks:object-bottom" />
            </div>
          </div>
          <span className="sr-only" role="img" aria-label={`3 adımın ${p.adim} tanesi bitti`} />
          <div className={`${KART} hidden flex-col gap-[clamp(4px,0.6vw,14px)] px-[clamp(10px,1.1vw,28px)] py-[clamp(7px,0.9vw,22px)] text-[clamp(14px,1.1vw,22px)] font-semibold pc:flex`}>
            <div>{baslik('ANA RENKLER')}<ul>{[0, 1].map((i) => satir(!!kap[i], kap[i] ? `${BOYA[kap[i]].ad} boya eklendi!` : `${i + 1}. boya`, kap[i] && BOYA[kap[i]].renk))}</ul></div>
            <div className="border-t-2 border-[#f0dcc4] pt-[clamp(4px,0.6vw,14px)]">{baslik('KARIŞTIRMA')}<ul>{satir(karisti, 'Fırçayla karıştır!')}</ul></div>
            <div className="border-t-2 border-[#f0dcc4] pt-[clamp(4px,0.6vw,14px)]">{baslik('ARA RENKLER')}<ul>{ARA.map((a, i) => satir(p.adim > i, p.adim > i ? `Yeni renk: ${buyuk(a.ad)}!` : a.ad, a.renk))}</ul></div>
          </div>
        </aside>

        <div className={`${bitti ? 'flex' : 'hidden'} sticky bottom-2 z-20 order-5 flex-col items-center gap-[clamp(5px,0.7vw,14px)] pc:absolute pc:bottom-[6%] pc:left-1/2 pc:-translate-x-1/2 ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`}>
          <AnaDugme hazir={bitti} nabiz={bitti} onClick={p.sonuca}>Deneyi Tamamla! <Obj name="rocket" size={34} shadow={false} /></AnaDugme>
        </div>
      </div>
    </TasimaAlani>
  )
}

const OKLAR = ['M300 300C660 308 860 407 1064 585', 'M300 442C660 437 880 537 1064 640', 'M300 575C660 569 880 647 1064 686']
const YILDIZ = 'M0-22C3-6 6-3 22 0 6 3 3 6 0 22-3 6-6 3-22 0-6-3-3-6 0-22Z'
/** kabın içi */
const ICI = 'M1136 540H1442V905C1442 928 1374 948 1289 948S1136 928 1136 905Z'

function Sahne({ kap, sulu, karisti, is, olan, hedef, bitti, ipucu }: { kap: Boya[]; sulu: boolean; karisti: boolean; is: Is; olan: Ara | null; hedef: Ara; bitti: boolean; ipucu: boolean }) {
  const boyaniyor = is === 'mavi' || is === 'sari' || is === 'kirmizi' ? is : null
  // sarı hep sağdan dökülür; diğerleri soldan, sol doluysa sağdan
  const tupler = [...kap, ...(boyaniyor && !kap.includes(boyaniyor) ? [boyaniyor] : [])]
  const sag = (b: Boya) => b === 'sari' || tupler.some((x) => x !== 'sari' && x !== b && tupler.indexOf(x) < tupler.indexOf(b))
  const ust = 912 - kap.length * 112 - (sulu ? 34 : 0)
  const ana = kap[0] && BOYA[kap[0]]
  const ikinci = kap[1] && BOYA[kap[1]]
  const renk = karisti && olan ? olan.renk : ana?.renk ?? '#bfe6f5'
  const koyu = karisti && olan ? olan.koyu : ana?.koyu ?? '#6fb4d2'
  const ad = (i: number) => (kap[i] ? BOYA[kap[i]] : null)
  return (
    <svg viewBox="0 0 2576 1296" preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Resim atölyesi. Kapta ${karisti && olan ? `${kucuk(olan.ad)} renk var` : kap.length ? kap.map((b) => kucuk(BOYA[b].ad)).join(' ve ') + ' boya var' : 'boya yok'}`} className="absolute inset-0 h-full w-full select-none">
      <defs><clipPath id="rn-kap"><path d={ICI} /></clipPath><linearGradient id="rn-cam" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".14" stopColor="#fff" stopOpacity=".06" /><stop offset=".8" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".32" /></linearGradient></defs>
      <image href={`${P}oda.webp`} width="2576" height="1296" />
      <Hedef id="kap" ad="Karıştırma kabı"><path d="M1070 460H1500V990H1070Z" fill="transparent" /></Hedef>

      <g className="hidden pc:block" pointerEvents="none" fill="none" stroke="#9a6a3f" strokeWidth="6" strokeLinecap="round" opacity={ipucu ? 0.9 : 0} style={{ transition: 'opacity .4s' }}>
        {OKLAR.map((d, i) => <g key={d}><path d={d} strokeDasharray="15 13" /><path d={i === 0 ? 'M1052 562 1070 591 1036 590Z' : i === 1 ? 'M1052 618 1072 645 1038 648Z' : 'M1046 668 1072 688 1042 700Z'} fill="#9a6a3f" /></g>)}
      </g>

      {/* sıvı */}
      <g clipPath="url(#rn-kap)" pointerEvents="none">
        <motion.g initial={false} animate={{ y: ust, opacity: kap.length ? 1 : 0 }} transition={{ duration: is === 'sunger' ? 0.5 : 0.8, ease: 'easeInOut' }}>
          <motion.rect x="1130" y="0" width="320" height="460" initial={false} animate={{ fill: renk }} transition={{ duration: 0.8 }} />
          <motion.path fill={ikinci?.renk ?? renk} initial={false} animate={{ opacity: ikinci && !karisti ? 1 : 0, d: is === 'firca' ? 'M1240 0C1420 60 1160 130 1330 200S1200 330 1300 460H1450V0Z' : 'M1290 0C1350 60 1230 130 1290 200S1240 330 1290 460H1450V0Z' }} transition={{ duration: 0.7 }} />
          {/* girdap */}
          {kap.length === 2 && (
            <motion.g fill="none" strokeLinecap="round" strokeWidth="26" initial={false} animate={{ opacity: is === 'firca' ? 0.85 : 0, x: is === 'firca' ? [0, 34, -34, 0] : 0 }} transition={{ x: { duration: 0.7, repeat: is === 'firca' ? Infinity : 0 }, opacity: { duration: 0.6 } }}>
              <path d="M1180 70C1260 40 1330 90 1290 140S1180 150 1210 210 1340 230 1390 180" stroke={ana?.renk} /><path d="M1400 70C1330 60 1250 100 1310 150S1400 200 1330 240 1200 250 1180 280" stroke={ikinci?.renk} strokeWidth="20" />
            </motion.g>
          )}
          <motion.rect x="1130" y="0" width="320" height="460" fill="#fff" initial={false} animate={{ opacity: sulu ? 0.28 : 0 }} />
          <motion.ellipse cx="1289" cy="0" rx="154" ry="34" strokeWidth="5" initial={false} animate={{ fill: renk, stroke: koyu }} transition={{ duration: 0.8 }} />
          <ellipse cx="1289" cy="0" rx="154" ry="34" fill="#fff" opacity=".24" />
          {ikinci && !karisti && <path d="M1289-33C1340-10 1250 12 1295 34 1380 32 1443 18 1443 0S1380-33 1289-33Z" fill={ikinci.renk} opacity=".9" />}
        </motion.g>
        {karisti && [0, 1, 2, 3, 4].map((i) => <motion.circle key={i} cx={1180 + i * 55} r={6 + (i % 3) * 3} fill="#fff" animate={{ cy: [925, ust + 40], opacity: [0, 0.6, 0] }} transition={{ duration: 2.4 + i * 0.3, delay: i * 0.4, repeat: Infinity }} />)}
      </g>

      {/* tüpler, akan boya ve adları */}
      <AnimatePresence>
        {!karisti && is !== 'firca' && is !== 'sunger' && tupler.map((b) => {
          const s = sag(b)
          const cevir = (s && b !== 'sari') ? 'translate(2578 0) scale(-1 1)' : undefined
          return (
            <motion.g key={b} pointerEvents="none" initial={{ y: -160, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -160, opacity: 0 }} transition={{ duration: 0.4 }}>
              <g transform={cevir}><image href={`${P}${b}.webp`} x={b === 'sari' ? 1356 : 928} y="198" width="294" height="228" /></g>
              {is === b && (
                <g transform={s ? 'translate(2578 0) scale(-1 1)' : undefined} fill="none" strokeLinecap="round">
                  {[{ w: 42, c: BOYA[b].koyu }, { w: 34, c: BOYA[b].renk }].map((k) => <motion.path key={k.w} d={`M1204 392C1254 430 1242 540 1248 ${ust + 6}`} stroke={k.c} strokeWidth={k.w} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.25 }} />)}
                </g>
              )}
              <g transform={`translate(${s ? 1414 : 1170} 222)`}>
                <rect x="-96" y="-27" width="192" height="54" rx="16" fill="#fffaf1" stroke="#f0d9bb" strokeWidth="3" />
                <text y="10" textAnchor="middle" fontSize="28" fontWeight="700" fill="#2a1c10" fontFamily="Nunito, sans-serif">{BOYA[b].ad} Boya</text>
              </g>
            </motion.g>
          )
        })}
        {is === 'firca' && (
          <motion.g key="firca" pointerEvents="none" initial={{ y: -300, opacity: 0 }} animate={{ y: 0, opacity: 1, x: [0, 70, 0, -70, 0] }} exit={{ y: -300, opacity: 0 }} transition={{ x: { duration: 0.75, repeat: Infinity }, default: { duration: 0.3 } }}>
            <g transform="translate(1289 800) rotate(14)" stroke="#5b3216" strokeWidth="6" strokeLinejoin="round"><path d="M-13-150-19-560Q0-600 19-560L13-150Z" fill="#b5713a" /><path d="M-22-150H22L26-60H-26Z" fill="#8fc6e6" stroke="#4a7f9e" /><path d="M-28-60H28C44-10 26 40 0 66-26 40-44-10-28-60Z" fill={olan?.renk ?? '#8a5a34'} /></g>
          </motion.g>
        )}
        {is === 'su' && (
          <motion.g key="su" pointerEvents="none" initial={{ y: -120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.path d={`M1322 372C1300 420 1296 500 1296 ${ust}`} fill="none" stroke="#9fdcf3" strokeWidth="26" strokeLinecap="round" opacity=".9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.25 }} />
            <image href={`${P}su.webp`} x="1330" y="236" width="150" height="184" transform="rotate(-62 1405 328)" />
          </motion.g>
        )}
        {is === 'sunger' && (
          <motion.g key="sunger" pointerEvents="none" initial={{ y: -260, opacity: 0 }} animate={{ y: [-260, 0, 0], opacity: 1, x: [0, -60, 60, -40, 0] }} exit={{ y: -260, opacity: 0 }} transition={{ duration: 0.95 }}><image href={`${P}sunger.webp`} x="1200" y="700" width="180" height="137" /></motion.g>
        )}
      </AnimatePresence>
      <path d={ICI} fill="url(#rn-cam)" pointerEvents="none" />

      {/* kurdele ve eşitlik */}
      <g pointerEvents="none" fontFamily="Nunito, sans-serif" textAnchor="middle" fontWeight="800">
        <motion.g key={karisti && olan ? `y${olan.id}` : `h${hedef.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}><text transform="translate(1668 594) rotate(3)" fontSize="36" fill={karisti && olan ? olan.koyu : hedef.koyu}>{bitti || (karisti && olan) ? `Yeni Renk: ${(olan ?? hedef).ad}!` : `Hedef: ${hedef.ad}`}</text></motion.g>
        <text x="1722" y="790" fontSize="29" fill="#4a3a2a"><tspan fill={ad(0)?.yazi}>{ad(0)?.ad ?? '?'}</tspan> + <tspan fill={ad(1)?.yazi}>{ad(1)?.ad ?? '?'}</tspan> = <tspan fill={karisti && olan ? olan.koyu : '#4a3a2a'}>{karisti && olan ? olan.ad : '?'}</tspan></text>
      </g>
      {karisti && !is && <g pointerEvents="none">{[[1180, 760, 1.3], [1400, 800, 1.6], [1240, 880, 1.1], [1370, 700, 1], [1090, 640, 1.2], [1500, 560, 1.4]].map(([x, y, b], i) => <g key={i} transform={`translate(${x} ${y}) scale(${b})`}><motion.path d={YILDIZ} fill="#fffbe0" animate={{ scale: [0, 1, 0] }} transition={{ duration: 1.6, delay: i * 0.22, repeat: Infinity }} /></g>)}</g>}
    </svg>
  )
}
