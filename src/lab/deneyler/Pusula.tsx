/**
 * 9. DENEY — Pusula ve Ülkelerle Yön Bulma (referans: docs/reference/lab-09-pusula.jpg)
 * Pusula çarkı döner, bir yön gösterir; Türkiye'nin o yönündeki ülke seçilir. Önce ana yönler, sonra ara yönler.
 * Sahne koordinatı referansın 1900 px'lik görünümüdür (y − 100). Resimler scripts/art/lab-09-pusula.py ile kesilir.
 */
import { motion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'

const P = '/assets/art/lab/09/'
interface Yon { k: string; ad: string; /** "Türkiye'nin … ülke" */ nerede: string; aci: number; ulke: string; /** etiketin yeri */ x: number; y: number }
/** soru sırası: ana yönler, ardından ara yönler */
const YONLER: Yon[] = [
  { k: 'K', ad: 'Kuzey', nerede: 'kuzeyindeki', aci: 0, ulke: 'rusya', x: 950, y: 200 },
  { k: 'D', ad: 'Doğu', nerede: 'doğusundaki', aci: 90, ulke: 'iran', x: 1174, y: 408 },
  { k: 'G', ad: 'Güney', nerede: 'güneyindeki', aci: 180, ulke: 'misir', x: 950, y: 614 },
  { k: 'B', ad: 'Batı', nerede: 'batısındaki', aci: 270, ulke: 'yunanistan', x: 729, y: 408 },
  { k: 'KD', ad: 'Kuzeydoğu', nerede: 'kuzeydoğusundaki', aci: 45, ulke: 'gurcistan', x: 1146, y: 269 },
  { k: 'GD', ad: 'Güneydoğu', nerede: 'güneydoğusundaki', aci: 135, ulke: 'irak', x: 1152, y: 548 },
  { k: 'GB', ad: 'Güneybatı', nerede: 'güneybatısındaki', aci: 225, ulke: 'libya', x: 748, y: 548 },
  { k: 'KB', ad: 'Kuzeybatı', nerede: 'kuzeybatısındaki', aci: 315, ulke: 'bulgaristan', x: 754, y: 269 },
]
/** kart sırası referanstaki gibi */
const ULKELER: { id: string; ad: string }[] = [
  { id: 'bulgaristan', ad: 'Bulgaristan' }, { id: 'rusya', ad: 'Rusya' }, { id: 'gurcistan', ad: 'Gürcistan' }, { id: 'iran', ad: 'İran' },
  { id: 'irak', ad: 'Irak' }, { id: 'misir', ad: 'Mısır' }, { id: 'libya', ad: 'Libya' }, { id: 'yunanistan', ad: 'Yunanistan' },
]
const KARTLAR = { x: 360, y: 724, w: 1180, h: 112 }
const BASLIK = { x: 580, y: 88, w: 740, h: 88 }
const DUGME = { x: 800, y: 658, w: 300, h: 70 }
const DONUS = 1600

export function PusulaDeneyi(p: YeniDeneyProps) {
  const [sira, setSira] = useState(0)
  const [evre, setEvre] = useState<'bekle' | 'doner' | 'sec'>('bekle')
  const [aci, setAci] = useState(0)
  const zaman = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => { const l = zaman.current; return () => l.forEach(clearTimeout) }, [])
  const kadraj = useKadraj({ w: 1900, h: 969 }, { x: 676, y: 166, w: 548, h: 600 }, true)
  const bitti = sira === YONLER.length
  const yon = YONLER[Math.min(sira, 7)]
  const sec = evre === 'sec'

  const dondur = () => {
    if (evre !== 'bekle' || bitti) return
    setEvre('doner')
    // her seferinde iki tam tur atıp sıradaki yönde durur
    setAci((a) => a + 720 + ((((yon.aci - a) % 360) + 360) % 360))
    for (let i = 0; i < 7; i++) zaman.current.push(setTimeout(() => labSes('tiktak'), 60 + i * i * 28))
    zaman.current.push(setTimeout(() => {
      setEvre('sec')
      labSes('ding')
      p.soyle(`Pusula çarkı ${yon.ad.toLocaleLowerCase('tr')} yönünü gösteriyor!`)
    }, DONUS + 60))
  }
  const ulkeSec = (id: string, ad: string) => {
    if (YONLER.findIndex((y) => y.ulke === id) < sira) return p.soyle(`${ad} ülkesini zaten buldun.`)
    if (evre === 'doner') return
    if (!sec) return p.soyle('Önce “Pusulayı Döndür!” düğmesine dokun.')
    if (id !== yon.ulke) {
      const y = YONLER.find((q) => q.ulke === id)!
      return p.hata(`${ad}, Türkiye’nin ${y.nerede} ülke. Biz ${yon.ad.toLocaleLowerCase('tr')} yönünü arıyoruz.`)
    }
    const n = sira + 1
    setSira(n)
    setEvre('bekle')
    labSes(n === 8 ? 'alkis' : 'ding')
    p.soyle(`Doğru! ${ad}, Türkiye’nin ${yon.nerede} ülke.`)
    if (n % 2 === 0) p.bitir(n / 2 - 1)
  }
  const istek = bitti ? 'Harika! Sekiz yönü de buldun.' : evre === 'doner' ? 'Pusula çarkı dönüyor…' : sec ? `Türkiye’nin ${yon.nerede} ülkeyi seç!` : sira ? 'Yeni bir yön için pusulayı döndür!' : 'Pusulayı döndür. Bakalım hangi yönü gösterecek?'

  return (
    <div className="relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[104vw] min-h-[270px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] gen:absolute gen:inset-0 gen:max-h-none gen:min-h-0 gen:rounded-none gen:border-0">
        <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={sec ? `Pusula ${yon.ad} yönünü gösteriyor` : 'Pusula çarkı'} className="absolute inset-0 h-full w-full select-none">
          <image href={`${P}masa.webp`} width="1900" height="969" />
          <PusulaCizimi aci={aci} isik={sec} />
          {YONLER.map((y, i) => {
            const secili = sec && i === sira
            return (
              <g key={y.k} textAnchor="middle" fontFamily="Nunito, sans-serif" stroke="#fff8e8" strokeWidth="6" strokeLinejoin="round" paintOrder="stroke" fill={secili ? '#c2410c' : '#4a2a10'}>
                <text x={y.x} y={y.y} fontSize={secili ? 29 : 25} fontWeight="900">{y.ad}</text>
                <text x={y.x} y={y.y + 23} fontSize="20" fontWeight="800">({y.k}){i < sira ? ' ✓' : ''}</text>
              </g>
            )
          })}
        </svg>
        <button onClick={dondur} disabled={evre !== 'bekle' || bitti} className="absolute left-[calc(var(--l)+var(--w)/2)] top-[calc(var(--t)+var(--h)/2)] flex min-h-[44px] -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-[#fff0c4] bg-gradient-to-b from-[#ffd873] to-[#f5a92c] px-[clamp(16px,1.700vw,34px)] py-[clamp(4px,0.500vw,12px)] text-[clamp(17px,1.500vw,30px)] font-extrabold text-[#5b3212] shadow-[0_4px_0_#c97f1c,0_8px_16px_rgba(120,70,20,0.3)] active:translate-y-[calc(-50%+3px)] disabled:opacity-75 disabled:saturate-50 ks:min-h-[40px] ks:text-[15px]" style={kadraj.yer(DUGME, kadraj.genis ? Math.max(84, KARTLAR.h * kadraj.olcek) + 12 : undefined)}>
          Pusulayı Döndür!
          <svg viewBox="0 0 24 24" aria-hidden className="h-[1.200em] w-[1.200em]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11A8 8 0 0 0 5.500 7.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5" /></svg>
        </button>
      </div>

      {/* başlık: yalnızca bilgisayar ve yatay tablette (telefonda aynı bilgi balonda) */}
      <div aria-hidden className="pointer-events-none absolute left-[var(--l)] top-[var(--t)] hidden h-[var(--h)] w-[var(--w)] flex-col items-center justify-center text-center leading-tight text-[#5b3212] [text-shadow:0_0_6px_#fff,0_0_12px_#fff] pc:flex kp:hidden" style={kadraj.sigan(BASLIK)}>
        <p className="text-[clamp(18px,1.650vw,34px)] font-black">{sec ? <>Pusula <span className="text-[#c2570c]">{yon.ad.toLocaleUpperCase('tr')} ({yon.k})</span> yönünü gösteriyor!</> : bitti ? 'Bütün yönleri buldun!' : 'Pusulayı döndür, yönü bul!'}</p>
        <p className="text-[clamp(14px,1.200vw,24px)] font-bold">{sec ? `Türkiye’nin ${yon.nerede} ülkeyi aşağıdan seç!` : `${sira}/8 yön tamamlandı`}</p>
      </div>

      {/* ülkeler: geniş ekranda masanın önünde sekizli, telefonda dörderli iki sıra, yatay telefonda solda */}
      <div data-yan role="group" aria-label="Ülkeler" className={`relative z-20 order-4 grid grid-cols-4 gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:h-[max(var(--h),84px)] pc:w-[var(--w)] pc:grid-cols-8 pc:gap-[1.200%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:grid-cols-2 ks:grid-rows-4 ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5 ${bitti ? 'pc:invisible' : ''}`} style={kadraj.sigan(KARTLAR)}>
        {ULKELER.map((u) => {
          const y = YONLER.findIndex((q) => q.ulke === u.id)
          const bulundu = y < sira
          return (
            <button key={u.id} onClick={() => ulkeSec(u.id, u.ad)} aria-label={u.ad} aria-pressed={bulundu} className={`relative flex min-h-[78px] min-w-0 flex-col items-center justify-center gap-[2px] rounded-[14px] border-[2.500px] px-0.5 py-1 text-[#3a2413] shadow-[0_4px_10px_rgba(90,50,20,0.28)] active:scale-95 gen:min-h-0 ks:gap-0 ks:py-0 ${bulundu ? 'border-[#eda62b] bg-[#ffe7a6]' : 'border-[#f0d3ad] bg-[#fffaf0]'}`}>
              <span className="flex h-[30px] items-end justify-center gap-1 pc:h-0 pc:min-h-0 pc:w-full pc:flex-1 ks:h-[24px]">
                <Bayrak id={u.id} />
                <img src={`${P}${u.id}.webp`} alt="" draggable={false} className="h-[86%] w-auto max-w-[42%] object-contain object-bottom" />
              </span>
              <span className="text-[clamp(13px,2.200vw,18px)] font-extrabold leading-tight pc:text-[clamp(13px,1.050vw,22px)] ks:text-[12.500px]">{u.ad}</span>
              <span className="text-[clamp(11px,1.900vw,15px)] font-bold leading-tight tracking-[-0.02em] pc:text-[clamp(11px,0.820vw,17px)] ks:text-[11px]">{YONLER[y].ad} ({YONLER[y].k})</span>
              {bulundu && <svg viewBox="0 0 24 24" aria-hidden className="absolute right-0.5 top-0.5 h-[clamp(18px,1.400vw,28px)] w-[clamp(18px,1.400vw,28px)]"><circle cx="12" cy="12" r="11" fill="#2f9a4c" stroke="#fff" strokeWidth="2" /><path d="M7 12.500 10.500 16 17 8.500" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </button>
          )
        })}
      </div>

      <Rehber
        metin={p.mesaj?.metin ?? istek}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[
          { baslik: 'PUSULA ÇARKI', renk: '#8a4310', maddeler: [[sec || bitti, sec ? `Yön: ${yon.ad} (${yon.k})` : 'Pusulayı döndür!']] },
          { baslik: 'DOĞRU ÜLKEYİ BUL', renk: '#8a4310', maddeler: [[YONLER.length <= sira, sec ? `Türkiye’nin ${yon.nerede} ülkeyi seç` : 'Gösterilen yöndeki ülkeyi seç']] },
        ]}
        alt={<><span role="presentation" className="mb-1 block h-[10px] overflow-hidden rounded-full bg-[#f0dcc4]"><span className="block h-full rounded-full bg-[#e8a33a] transition-[width]" style={{ width: `${sira * 12.5}%` }} /></span>{sira}/8 yön tamamlandı</>}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} sticky bottom-2 z-20 order-5 justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`} style={kadraj.sigan(KARTLAR)}>
        <AnaDugme hazir={bitti} nabiz={bitti} onClick={p.sonuca}>Deneyi Tamamla! <Obj name="rocket" size={34} shadow={false} /></AnaDugme>
      </div>
    </div>
  )
}

/** altın çerçeveli pusula; iğnenin turuncu ucu yönü gösterir */
function PusulaCizimi({ aci, isik }: { aci: number; isik: boolean }) {
  const kol = (a: number, r: number, g: number) => <g key={a} transform={`rotate(${a})`}><path d={`M0 ${-r}L${g} ${-g}L0 0Z`} fill="#b98a3c" /><path d={`M0 ${-r}L${-g} ${-g}L0 0Z`} fill="#ecce8c" /><path d={`M0 ${-r}L${g} ${-g}L0 0L${-g} ${-g}Z`} fill="none" stroke="#80571d" strokeWidth="1.800" strokeLinejoin="round" /></g>
  return (
    <g transform="translate(950 410)">
      <defs>
        <linearGradient id="ps-altin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset=".35" stopColor="#d9a244" /><stop offset=".7" stopColor="#a86d1f" /><stop offset="1" stopColor="#e8bd62" /></linearGradient>
        <linearGradient id="ps-altin2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffe6a0" /><stop offset=".5" stopColor="#c58c34" /><stop offset="1" stopColor="#8f5b17" /></linearGradient>
        <radialGradient id="ps-kadran"><stop offset=".3" stopColor="#fff9ea" /><stop offset=".85" stopColor="#f6e3bd" /><stop offset="1" stopColor="#dcbc85" /></radialGradient>
        <linearGradient id="ps-isin" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffd34d" stopOpacity=".85" /><stop offset="1" stopColor="#ffe9a0" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cx="8" cy="172" rx="150" ry="24" fill="#4a2a10" opacity=".25" />
      <circle r="178" fill="url(#ps-altin)" stroke="#7d5118" strokeWidth="3" /><circle r="165" fill="url(#ps-altin2)" /><circle r="154" fill="url(#ps-kadran)" stroke="#8a5a1c" strokeWidth="3" />
      {Array.from({ length: 48 }, (_, i) => <path key={i} d={`M0-150V${i % 6 ? -142 : -136}`} stroke="#8a5a1c" strokeWidth={i % 6 ? 1.6 : 3.5} transform={`rotate(${i * 7.5})`} />)}
      <circle r="88" fill="none" stroke="#c49546" strokeWidth="7" /><circle r="88" fill="none" stroke="#80571d" strokeWidth="1" />
      {[45, 135, 225, 315].map((a) => kol(a, 98, 15))}{[0, 90, 180, 270].map((a) => kol(a, 110, 19))}
      {isik && <motion.path initial={{ opacity: 0 }} animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 1.6, repeat: Infinity }} d="M0 0-40-176H40Z" fill="url(#ps-isin)" style={{ rotate: aci, originX: '50%', originY: '100%' }} />}
      {YONLER.map((y) => { const r = y.k.length > 1 ? 119 : 124, t = (y.aci * Math.PI) / 180; return <text key={y.k} x={Math.sin(t) * r} y={-Math.cos(t) * r + (y.k.length > 1 ? 7 : 9)} textAnchor="middle" fontSize={y.k.length > 1 ? 20 : 26} fontWeight="900" fontFamily="Nunito, sans-serif" fill="#6b4316">{y.k}</text> })}
      <motion.g initial={false} animate={{ rotate: aci }} transition={{ duration: DONUS / 1000, ease: [0.15, 0.7, 0.2, 1] }} style={{ originX: '50%', originY: '50%' }}>
        <circle r="114" fill="transparent" />
        <path d="M0-112 17 0H0Z" fill="#d9660f" /><path d="M0-112-17 0H0Z" fill="#ffa53c" /><path d="M0 112 17 0H0Z" fill="#8f9bb0" /><path d="M0 112-17 0H0Z" fill="#dfe5ee" />
        <path d="M0-112 17 0 0 112-17 0Z" fill="none" stroke="#5f3c12" strokeWidth="2.500" strokeLinejoin="round" />
      </motion.g>
      <circle r="20" fill="url(#ps-altin)" stroke="#7d5118" strokeWidth="2.500" /><circle r="11" fill="url(#ps-altin2)" />
    </g>
  )
}

const uc = (a: string, b: string, c: string) => <><path fill={a} d="M0 0H60V14H0Z" /><path fill={b} d="M0 13.300H60V27H0Z" /><path fill={c} d="M0 26.700H60V40H0Z" /></>
const YILDIZ = 'M0-5 1.200-1.600 4.800-1.500 1.900.600 2.900 4 0 2-2.900 4-1.900.600-4.800-1.500-1.200-1.600Z'
const BAYRAK: Record<string, ReactNode> = {
  bulgaristan: uc('#fff', '#00966e', '#d62612'),
  rusya: uc('#fff', '#0039a6', '#d52b1e'),
  gurcistan: <><path fill="#fff" d="M0 0H60V40H0Z" /><path fill="#e8112d" d="M26 0H34V40H26ZM0 16H60V24H0Z" />{[[13, 8], [47, 8], [13, 32], [47, 32]].map(([x, y]) => <path key={`${x}${y}`} fill="#e8112d" d={`M${x - 1.5} ${y - 5}h3v3.500h3.500v3h-3.500v3.500h-3v-3.500h-3.500v-3h3.500Z`} />)}</>,
  iran: <>{uc('#239f40', '#fff', '#da0000')}<g fill="none" stroke="#da0000" strokeWidth="1.500" strokeLinecap="round"><path d="M30 15.500V24.500M27.500 16.500Q24.500 20.500 28 24M32.500 16.500Q35.500 20.500 32 24" /></g></>,
  irak: <>{uc('#ce1126', '#fff', '#000')}<text x="30" y="23.500" textAnchor="middle" fontSize="10" fontWeight="700" fill="#007a3d">الله أكبر</text></>,
  misir: <>{uc('#ce1126', '#fff', '#000')}<path fill="#c09300" d="M30 14.500 31.500 16 35.500 15 34.500 22 32 21.500 32.500 25.500H27.500L28 21.500 25.500 22 24.500 15 28.500 16Z" /></>,
  libya: <><path fill="#e70013" d="M0 0H60V10H0Z" /><path fill="#000" d="M0 10H60V30H0Z" /><path fill="#239e46" d="M0 30H60V40H0Z" /><circle cx="28.500" cy="20" r="5.800" fill="#fff" /><circle cx="30.200" cy="20" r="4.700" fill="#000" /><path d={YILDIZ} fill="#fff" transform="translate(35 20) scale(.72) rotate(-18)" /></>,
  yunanistan: <><path fill="#fff" d="M0 0H60V40H0Z" />{[0, 2, 4, 6, 8].map((i) => <path key={i} fill="#0d5eaf" d={`M0 ${i * 4.444}H60v4.450H0Z`} />)}<path fill="#0d5eaf" d="M0 0H22.200V22.200H0Z" /><path fill="#fff" d="M8.900 0H13.300V22.200H8.900ZM0 8.900H22.200V13.300H0Z" /></>,
}
function Bayrak({ id }: { id: string }) {
  return (
    <svg viewBox="-1 -1 62 42" aria-hidden className="h-full w-auto max-w-[54%]">
      <clipPath id={`by-${id}`}><rect width="60" height="40" rx="3" /></clipPath>
      <g clipPath={`url(#by-${id})`}>{BAYRAK[id]}</g>
      <rect width="60" height="40" rx="3" fill="none" stroke="#b9a68c" strokeWidth="1.200" />
    </svg>
  )
}
