/**
 * 5. DENEY — Trafik Işıkları ve Güvenli Geçiş (referans: docs/reference/lab-05-trafik.jpg)
 * Kırmızıda dur → otobüs durur, ışık yeşil olur → GEÇ → sola, sağa, yine sola bak → çocuğu yaya geçidinden sürükleyerek geçir.
 * Sahne koordinatı referansın 2576 px'lik görünümüdür (y − 135); parçalar scripts/art/lab-05-trafik.py ile kesilir.
 */
import { animate, motion } from 'framer-motion'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { AnaDugme, Cizgi } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'

const P = '/assets/art/lab/05/'
type Yon = 'sol' | 'sag'
const BAKIS: Yon[] = ['sol', 'sag', 'sol']
/** yolun kaçış noktası: otobüs oradan büyüyerek yaklaşır */
const KX = 1167, KY = 489
/** çocuğun iki kaldırım arasında aldığı yol */
const YOL = 1190

export function TrafikDeneyi(p: YeniDeneyProps) {
  const [yesil, setYesil] = useState(false)
  const [bakis, setBakis] = useState(0)
  const [yon, setYon] = useState<Yon>('sag')
  const [yol, setYol] = useState(0)
  const sonra = useSonra()
  const kadraj = useKadraj({ w: 2576, h: 1260 }, { x: 440, y: 130, w: 1350, h: 860 })
  const bitti = p.adim >= 4

  const dur = () => {
    if (p.adim === 0) {
      labSes('ding')
      p.bitir(0)
      sonra(3600, () => { setYesil(true); labSes('pop') })
    } else p.soyle(yesil ? 'Işık yeşil oldu. Artık GEÇ düğmesine dokunabilirsin.' : 'Aferin, bekliyoruz. Işığa bak!')
  }
  const gec = () => {
    if (!yesil) return p.hata('Yaya ışığı kırmızı! Kırmızıda dururuz ve bekleriz.')
    labSes('ding')
    p.bitir(1)
  }
  const bak = (y: Yon) => {
    if (bakis > 2) return
    setYon(y)
    if (y !== BAKIS[bakis]) return p.hata('Sırayı hatırla: önce sola, sonra sağa, sonra yine sola bak.')
    labSes('pop')
    setBakis(bakis + 1)
    if (bakis === 2) {
      p.bitir(2)
      sonra(900, () => setYon('sag'))
    }
  }
  const yuru = (t: number) => {
    const y = Math.min(1, Math.max(0, t))
    setYol(y >= 0.96 ? 1 : y)
    if (y >= 0.96 && p.adim === 3) { labSes('ding'); p.bitir(3) }
  }
  const erken = () => p.hata(p.adim === 0 ? 'Dur! Önce yaya ışığına bak.' : p.adim === 1 ? (yesil ? 'Işık yeşil. Önce GEÇ düğmesine dokun.' : 'Işık kırmızı, bekliyoruz.') : 'Önce yola bak: sola, sağa, yine sola.')

  const metin = p.mesaj?.metin ?? (bitti ? 'Yaşasın, güvenle karşıya geçtin! Nedenini öğrenelim mi?'
    : p.adim === 0 ? 'Yaya ışığına bak: kırmızı yanıyor. Ne yapmalıyız?'
    : p.adim === 1 ? (yesil ? 'Yaya ışığı yeşil yandı, otobüs çizgide durdu. Şimdi ne yapabiliriz?' : 'Aferin, bekliyoruz. Işık yeşil olunca devam edeceğiz.')
    : p.adim === 2 ? ['Yola çıkmadan önce bakalım. İlk olarak sola bak!', 'Şimdi sağa bak!', 'Bir kez daha sola bak!'][bakis] ?? ''
    : 'Yol güvenli! Çocuğu yaya geçidinde sağa doğru sürükle. Koşmak yok!')
  const DUGME = 'flex min-h-[54px] flex-1 items-center justify-center gap-2.5 rounded-[14px] px-3 text-[clamp(17px,4.600vw,22px)] font-extrabold leading-tight transition active:scale-[0.97] pc:min-h-[clamp(48px,4.200vw,84px)] pc:w-full pc:flex-none pc:justify-start pc:text-[clamp(16px,1.300vw,27px)] ks:min-h-[46px] ks:text-[16px]'

  return (
    <div className="relative flex flex-1 flex-col gap-2.5 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[92vw] min-h-[190px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] gen:absolute gen:inset-0 gen:max-h-none gen:rounded-none gen:border-0">
        <Cadde viewBox={kadraj.viewBox} yesil={yesil} geldi={p.adim >= 1} yon={yon} yol={yol} yuru={yuru} serbest={p.adim === 3} erken={erken} bitti={bitti} />
      </div>

      {/* DUR / GEÇ, sonra bakış düğmeleri */}
      {p.adim < 3 && (
        <div role="group" aria-label={p.adim < 2 ? 'Ne yapmalıyız?' : 'Yola bak'} className="relative z-20 order-4 pc:absolute pc:right-[calc(var(--sag)+1vw)] pc:top-[var(--t)] pc:w-[clamp(176px,14vw,330px)] pc:rounded-[18px] pc:border-[3px] pc:border-[#f6dcba] pc:bg-[#fffaf1] pc:p-[clamp(8px,0.8vw,18px)] pc:shadow-[0_6px_16px_rgba(90,60,30,0.28)] ks:absolute ks:bottom-[5%] ks:left-[2%] ks:w-[min(360px,52%)]" style={kadraj.yer({ x: 1700, y: 545, w: 262, h: 220 })}>
          <h2 className="mb-1.5 hidden text-[clamp(15px,1.200vw,25px)] font-extrabold text-[#7a4314] pc:block">{p.adim < 2 ? 'Ne yapmalıyız?' : 'Yola bak'}</h2>
          <div className="flex gap-2 pc:flex-col">
            {p.adim < 2 ? (
              <>
                <button onClick={dur} className={`${DUGME} bg-[#d3302f] text-white`}><Isik renk="#ff6b61" /> DUR</button>
                <button onClick={gec} className={`${DUGME} bg-[#1f8544] text-white`}><Isik renk="#5fe08a" /> GEÇ</button>
              </>
            ) : (
              <>
                <button onClick={() => bak('sol')} className={`${DUGME} border-2 border-[#efc48f] bg-[#fff0d8] text-[#6b3a12]`}><Cizgi yol="M19 12H5M11 6l-6 6 6 6" /> Sola bak</button>
                <button onClick={() => bak('sag')} className={`${DUGME} border-2 border-[#efc48f] bg-[#fff0d8] text-[#6b3a12]`}><Cizgi yol="M5 12h14M13 6l6 6-6 6" /> Sağa bak</button>
              </>
            )}
          </div>
        </div>
      )}

      <Rehber
        metin={metin}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[
          { baslik: 'TRAFİK KURALLARI', renk: '#8a4310', maddeler: [[p.adim >= 1, 'Kırmızıda durduk'], [yesil, 'Araçlar çizgide bekliyor'], [p.adim >= 2, 'Yaya ışığı yeşil yandı']] },
          { baslik: 'GÜVENLİ GEÇİŞ', renk: '#8a4310', maddeler: [[p.adim >= 3, 'Sola, sağa, sola bakıldı'], [bitti, 'Yaya geçidinden geçildi']] },
        ]}
        alt={`${bitti ? 1 : 0}/1 karşıya geçildi`}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} sticky bottom-2 z-20 order-5 justify-center pc:absolute pc:bottom-[3%] pc:left-0 pc:right-[var(--sag)] ks:absolute ks:bottom-[5px] ks:left-0 ks:right-[var(--sag)]`} style={kadraj.yer({ x: 0, y: 0, w: 1, h: 1 })}>
        <AnaDugme hazir={bitti} nabiz={bitti} onClick={p.sonuca}>Deneyi Tamamla! <Obj name="rocket" size={34} shadow={false} /></AnaDugme>
      </div>
    </div>
  )
}

const Isik = ({ renk }: { renk: string }) => <i className="h-[1.15em] w-[1.15em] shrink-0 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%,#fff,${renk} 55%)`, boxShadow: 'inset 0 0 0 1.5px rgba(0,0,0,.18)' }} />

/** ışıktaki insan resmi (merkez 0,0) */
const DURAN = 'M-11-9H11V9H7V26H1V11H-1V26H-7V9H-11Z'
const YURUYEN = 'M-3-10 7-9 9 0 16 5 13 9 4 4 3 7 9 14 11 25 6 26 2 16-3 11-8 26-13 24-6 8-5-1-10 4-11 10-15 9-13 1Z'
const Insan = ({ d, saydam = 1 }: { d: string; saydam?: number }) => <g fill="#fff" opacity={saydam}><circle cy="-18" r="6.500" /><path d={d} /></g>

interface CaddeProps { viewBox: string; yesil: boolean; geldi: boolean; yon: Yon; yol: number; yuru: (t: number) => void; serbest: boolean; erken: () => void; bitti: boolean }
function Cadde({ viewBox, yesil, geldi, yon, yol, yuru, serbest, erken, bitti }: CaddeProps) {
  const otobus = useRef<SVGGElement>(null)
  const tut = useRef<{ x: number; t: number; olcek: number; oynadi: boolean } | null>(null)
  const [suruyor, setSuruyor] = useState(false)
  // otobüs uzaktan yaklaşır ve dur çizgisinde durur
  useEffect(() => {
    const yaz = (s: number) => otobus.current?.setAttribute('transform', `translate(${KX} ${KY}) scale(${s}) translate(${-KX} ${-KY})`)
    if (!geldi) return yaz(0.16)
    const a = animate(0.16, 1, { duration: 3.2, ease: [0.45, 0, 0.35, 1], onUpdate: yaz })
    return () => a.stop()
  }, [geldi])

  const bas = (e: PointerEvent<SVGGElement>) => {
    if (bitti) return
    if (!serbest) return erken()
    e.currentTarget.setPointerCapture(e.pointerId)
    tut.current = { x: e.clientX, t: yol, olcek: e.currentTarget.ownerSVGElement!.getScreenCTM()!.a, oynadi: false }
  }
  const cek = (e: PointerEvent<SVGGElement>) => {
    const t = tut.current
    if (!t) return
    const dx = e.clientX - t.x
    if (Math.abs(dx) > 5) { t.oynadi = true; setSuruyor(true) }
    if (t.oynadi) yuru(t.t + dx / t.olcek / YOL)
  }
  const birak = () => {
    const t = tut.current
    tut.current = null
    setSuruyor(false)
    if (t && !t.oynadi) { labSes('tiktak'); yuru(yol + 0.25) } // dokununca birkaç adım yürür
  }
  const tus = (e: KeyboardEvent) => {
    if (!['Enter', ' ', 'ArrowRight'].includes(e.key) || bitti) return
    e.preventDefault()
    if (serbest) yuru(yol + 0.25)
    else erken()
  }
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Yaya geçidi olan bir cadde. Yaya ışığı ${yesil ? 'yeşil' : 'kırmızı'}`} className="absolute inset-0 h-full w-full select-none">
      <defs>
        <radialGradient id="tr-kirmizi"><stop offset=".2" stopColor="#ff4b3e" stopOpacity=".75" /><stop offset="1" stopColor="#ff4b3e" stopOpacity="0" /></radialGradient>
        <radialGradient id="tr-yesil"><stop offset=".2" stopColor="#4dff8a" stopOpacity=".75" /><stop offset="1" stopColor="#4dff8a" stopOpacity="0" /></radialGradient>
      </defs>
      <image href={`${P}cadde.webp`} width="2576" height="1260" />
      <g ref={otobus} pointerEvents="none"><image href={`${P}otobus.webp`} x="860" y="537" width="290" height="246" /></g>

      {/* yaya ışığı */}
      <g pointerEvents="none">
        <motion.circle cx="1658" cy={yesil ? 393 : 292} r="120" fill={`url(#tr-${yesil ? 'yesil' : 'kirmizi'})`} animate={{ opacity: [0.55, 1, 0.55] }} transition={{ duration: 1.8, repeat: Infinity }} />
        <g transform="translate(1658.500 292)"><circle r="36.500" fill={yesil ? '#4b1512' : '#ff3f33'} /><Insan d={DURAN} saydam={yesil ? 0.16 : 1} /></g>
        <g transform="translate(1658 393)"><circle r="37" fill={yesil ? '#22c65a' : '#0f3a20'} /><Insan d={YURUYEN} saydam={yesil ? 1 : 0.14} /></g>
        {/* araç ışığı yayanınkinin tersidir */}
        {!yesil && <><circle cx="1611" cy="526" r="9" fill="#4b1512" /><circle cx="1612" cy="560" r="9" fill="#35e06f" /></>}
      </g>

      {/* yürüme yönü */}
      {serbest && (
        <g pointerEvents="none" opacity={yol > 0.7 ? 0 : 1} style={{ transition: 'opacity .3s' }}>
          <path d={`M${640 + yol * YOL} 906H1560`} stroke="#6b3a12" strokeWidth="17" strokeDasharray="26 22" strokeLinecap="round" /><path d={`M${640 + yol * YOL} 906H1560`} stroke="#ffe3c2" strokeWidth="9" strokeDasharray="26 22" strokeLinecap="round" />
          <path d="M1578 876 1632 906 1578 936Z" fill="#ffe3c2" stroke="#6b3a12" strokeWidth="5" strokeLinejoin="round" />
        </g>
      )}
      <motion.g
        role="button" tabIndex={0} aria-label="Çocuğu yürüt" className="lab-dokun" style={{ touchAction: 'none', cursor: serbest ? 'grab' : 'pointer' }}
        onPointerDown={bas} onPointerMove={cek} onPointerUp={birak} onPointerCancel={() => { tut.current = null; setSuruyor(false) }} onKeyDown={tus}
        initial={false} animate={{ x: yol * YOL, y: yol * 14 }} transition={suruyor ? { duration: 0 } : { duration: 0.6, ease: 'linear' }}
      >
        <rect x="430" y="600" width="200" height="340" fill="transparent" />
        <ellipse cx="530" cy="909" rx="66" ry="12" fill="#3b2a1c" opacity=".22" />
        <motion.g animate={suruyor ? { y: [0, -9, 0], rotate: [-2, 2, -2] } : { y: 0, rotate: 0 }} transition={suruyor ? { duration: 0.42, repeat: Infinity } : { duration: 0.2 }}>
          <image href={`${P}cocuk.webp`} x="455" y="615" width="145" height="308" transform={yon === 'sol' ? 'translate(1055 0) scale(-1 1)' : undefined} />
        </motion.g>
      </motion.g>
    </svg>
  )
}
