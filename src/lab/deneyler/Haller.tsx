/**
 * 13. DENEY — Maddenin Hâlleri: Katı, Sıvı, Gaz (referans: docs/reference/lab-13-haller.jpg)
 * Buz incelenir, ısıtıcıyla eritilir, su kaba dökülür, kaynayan suyun buharı balonu şişirir, termometreler kaydedilir.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Oda ve durum yamaları scripts/art/lab-13-haller.py ile kesilir; balon, buhar, dökülen su ve ekranlar burada çizilir.
 */
import { motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'
import { SahneAlti } from './SahneAlti'

const P = '/assets/art/lab/13/'
type Hal = 'kati' | 'sivi' | 'gaz'
const KARTLAR = { x: 40, y: 606, w: 1184, h: 92 }
const HAL: { id: Hal; ad: string }[] = [{ id: 'kati', ad: 'Katı' }, { id: 'sivi', ad: 'Sıvı' }, { id: 'gaz', ad: 'Gaz' }]
/** sürgü 0–50: −5…22 °C, 50–100: 22…100 °C (referanstaki ölçek) */
const derece = (v: number) => Math.round(v <= 50 ? -5 + (v / 50) * 27 : 22 + ((v - 50) / 50) * 78)
const aralik = (v: number) => Math.min(1, Math.max(0, v))

export function HallerDeneyi(p: YeniDeneyProps) {
  const [acik, setAcik] = useState(false)
  const [surgu, setSurgu] = useState(0)
  const [dokum, setDokum] = useState<'yok' | 'akiyor' | 'dolu'>('yok')
  const [kayit, setKayit] = useState<Partial<Record<Hal, number>>>({})
  const sonra = useSonra()
  const kadraj = useKadraj({ w: 1600, h: 782 }, { x: 170, y: 92, w: 1060, h: 520 }, false, 1270)
  const bitti = p.adim >= 4
  const t = derece(surgu)
  const kayniyor = acik && t >= 100
  const { adim, soyle, bitir } = p

  // su kaynayınca balonun şişmesi beklenir, sonra adım biter
  useEffect(() => {
    if (adim !== 2 || !kayniyor) return
    labSes('buhar')
    const z = setTimeout(() => { soyle('Su 100 derecede kaynadı, buhar oldu! Buhar balonu şişirdi.'); bitir(2) }, 1700)
    return () => clearTimeout(z)
    // soyle ve bitir her çizimde yenilenir
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adim, kayniyor])

  const isiticiyaDokun = () => {
    if (p.adim === 0) return p.soyle('Önce buz küplerini inceleyelim. Buz kabına dokun!')
    labSes('pop')
    if (acik) { setSurgu((v) => Math.min(v, 50)); p.soyle('Isıtıcıyı kapattık. Su kaynamayı bıraktı.') }
    else p.soyle('Isıtıcı açıldı. Şimdi sıcaklığı yavaşça artır.')
    setAcik(!acik)
  }
  const isit = (v: number) => {
    if (!acik) return p.soyle(p.adim === 0 ? 'Önce buz küplerini inceleyelim. Buz kabına dokun!' : 'Sıcaklığı artırmak için önce ısıtıcıyı aç.')
    if (derece(surgu) < 15 && derece(v) >= 15) { labSes('damla'); if (p.adim === 1) p.soyle('Buz eridi, su oldu! Şimdi “Su Dök” düğmesine dokun.') }
    setSurgu(v)
  }
  const buzEkle = () => {
    if (dokum === 'akiyor') return
    labSes('pop'); setSurgu(0); setAcik(false)
    p.soyle('Kaba yeni buz koyduk. Buz katıdır, sıcaklığı eksi 5 derece.')
  }
  const suDok = () => {
    if (dokum === 'akiyor') return
    if (p.adim === 0) return p.soyle('Önce buz küplerini inceleyelim. Buz kabına dokun!')
    if (p.adim === 1 && t < 15) return p.soyle('Önce ısıtıcıyı aç ve buzu erit.')
    setDokum('akiyor'); labSes('damla')
    sonra(2000, () => {
      setDokum('dolu')
      if (p.adim === 1) { p.soyle('Su kabın şeklini aldı. Sıvılar akar!'); p.bitir(1) }
    })
  }
  const olc = (h: Hal) => {
    if (h === 'kati') {
      if (p.adim > 0) return p.soyle(t < 15 ? `Buzun sıcaklığı ${t} derece.` : 'Buz eridi, su oldu. “Buz Ekle” ile yeniden buz koyabilirsin.')
      labSes('ding'); setKayit({ kati: -5 }); p.soyle('Buz katıdır: şekli bellidir, akmaz. Sıcaklığı eksi 5 derece.'); return p.bitir(0)
    }
    if (p.adim < 3) return p.soyle(istek)
    if (h === 'gaz' && t < 100) return p.soyle('Su şimdi kaynamıyor. Isıtıcıyı aç, sıcaklığı 100 dereceye getir.')
    const yeni = { ...kayit, [h]: h === 'sivi' ? 22 : 100 }
    labSes('ding'); setKayit(yeni)
    p.soyle(h === 'sivi' ? 'Suyun sıcaklığı 22 derece. Yazdık!' : 'Kaynayan suyun sıcaklığı 100 derece. Yazdık!')
    if (yeni.sivi !== undefined && yeni.gaz !== undefined) p.bitir(3)
  }
  const istek = [
    'Buz küpleri katı mı, sıvı mı? Buz kabına dokun, incele!',
    !acik ? 'Isıtıcıyı aç, buzu eritelim!' : t < 15 ? 'Sıcaklığı 22 dereceye getir. Buza ne olacak?' : 'Buz su oldu! Şimdi “Su Dök” düğmesine dokun.',
    'Sıcaklığı 100 dereceye çıkar. Balona ne olacak?',
    kayit.sivi === undefined ? 'Termometreleri okuyalım. Su kabına dokun!' : 'Şimdi kaynayan suya dokun!',
    'Harika! Suyun üç hâlini de gördün: buz, su ve buhar.',
  ][Math.min(p.adim, 4)]
  const sira = (h: Hal) => (h === 'kati' ? p.adim === 0 : h === 'sivi' ? p.adim === 3 && kayit.sivi === undefined : p.adim === 3 && kayit.sivi !== undefined)

  return (
    <div className="lab-dik [--tepsi:30vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[66vw] min-h-[150px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] pc:absolute pc:inset-0 pc:max-h-none pc:min-h-0 pc:rounded-none pc:border-0 ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+210px)] ks:right-[calc(1.700%+min(168px,21%)+6px)] ks:top-[4%] ks:max-h-none ks:min-h-0 ks:w-auto ks:rounded-[16px]">
        <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Laboratuvar masası. Isıtıcı ${acik ? 'açık' : 'kapalı'}, sıcaklık ${t} derece`} className="absolute inset-0 h-full w-full select-none" fontFamily="Nunito, sans-serif">
          <image href={`${P}lab.webp`} width="1600" height="782" />
          <SahneAlti resim={`${P}lab.webp`} h={782} uzat={kadraj.uzat} />
          <Masa t={t} acik={acik} kayniyor={kayniyor} dokum={dokum} />
          {([['kati', 'Buz kabı', 196, 262, 180, 310], ['sivi', 'Su kabı', 516, 262, 180, 320], ['gaz', 'Kaynayan su', 860, 280, 250, 318]] as const).map(([h, ad, x, y, w, b]) => (
            <g key={h} role="button" tabIndex={0} aria-label={ad} onClick={() => olc(h)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); olc(h) } }} className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[#7b4ff0]">
              <rect x={x} y={y} width={w} height={b} rx="26" fill="transparent" strokeWidth="5" />
              {sira(h) && <motion.rect x={x} y={y} width={w} height={b} rx="26" fill="none" stroke="#ff9d2e" strokeWidth="6" strokeDasharray="16 11" animate={{ opacity: [0.35, 1, 0.35] }} transition={{ duration: 1.4, repeat: Infinity }} />}
            </g>
          ))}
        </svg>
      </div>

      <div data-yan className={`${bitti ? 'kp:hidden' : ''} relative z-20 order-4 grid grid-cols-2 gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:h-[max(var(--h),88px)] kp:h-[72px] pc:w-[var(--w)] pc:grid-cols-[14%_30%_16%_1fr] pc:gap-[1.200%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:grid-rows-[1fr_1.100fr_1fr] ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5`} style={kadraj.sigan(KARTLAR)}>
        <button onClick={isiticiyaDokun} aria-label="Isıtıcı" aria-pressed={acik} className={`flex min-h-[56px] items-center justify-center gap-2 rounded-[14px] border-[3px] bg-[#fffaf0] px-2 text-[clamp(14px,2.200vw,18px)] font-extrabold leading-tight text-[#3a2413] shadow-[0_4px_10px_rgba(90,50,20,0.22)] active:scale-95 pc:min-h-0 pc:flex-col pc:gap-0.5 pc:text-[clamp(13px,1vw,20px)] ks:min-h-0 ks:flex-col ks:gap-0 ks:text-[12px] ${p.adim === 1 && !acik ? 'border-[#ff9d2e] ring-4 ring-[#ff9d2e]/40' : 'border-transparent'}`}>
          <span className="order-2 pc:order-1 ks:order-1">Isıtıcı: {acik ? 'Açık' : 'Kapalı'}</span>
          <svg viewBox="0 0 60 56" aria-hidden className="order-1 h-[44px] shrink-0 pc:order-2 pc:h-0 pc:min-h-0 pc:w-full pc:flex-1 ks:order-2 ks:h-0 ks:min-h-0 ks:w-full ks:flex-1"><path d="M11 45A25 25 0 0 1 30 5" fill="none" stroke="#ffc46b" strokeWidth="5" strokeLinecap="round" /><path d="M30 5A25 25 0 0 1 49 45" fill="none" stroke={acik ? '#e8502a' : '#e6cdb0'} strokeWidth="5" strokeLinecap="round" /><motion.g initial={false} animate={{ rotate: acik ? 90 : 0 }} style={{ transformBox: 'view-box', originX: 0.5, originY: 30 / 56 }}><circle cx="30" cy="30" r="17" fill="#4a4f59" stroke="#24272d" strokeWidth="2.500" /><path d="M30 15V29" stroke={acik ? '#ffb14a' : '#d8dde6'} strokeWidth="4.500" strokeLinecap="round" /></motion.g></svg>
        </button>
        <label className="flex min-w-0 flex-col justify-center rounded-[14px] bg-[#fffaf0] px-3 py-1 font-bold text-[#3a2413] shadow-[0_4px_10px_rgba(90,50,20,0.22)] pc:px-[5%] ks:order-3 ks:col-span-2">
          <span className="flex justify-between gap-1 whitespace-nowrap text-[clamp(14px,2.200vw,18px)] font-extrabold pc:text-[clamp(13px,1vw,20px)] ks:text-[13px]">Sıcaklık <b className="text-[#c2401a]">{t}°C</b></span>
          <input type="range" min={0} max={100} step={1} value={surgu} onChange={(e) => isit(Number(e.target.value))} aria-label="Sıcaklık" aria-valuetext={`${t} derece`} className="my-1 h-[26px] w-full cursor-pointer appearance-none rounded-full bg-transparent [&::-moz-range-thumb]:h-[24px] [&::-moz-range-thumb]:w-[16px] [&::-moz-range-thumb]:rounded-[7px] [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#8b7a66] [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:h-[26px] [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[7px] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#8b7a66] [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md" style={{ background: 'linear-gradient(90deg,#3f78c9,#63c3d6 35%,#ffc65c 62%,#e8432a) center/100% 11px no-repeat' }} />
          <span aria-hidden className="flex justify-between text-[12px] leading-none pc:text-[clamp(11.500px,0.850vw,17px)]"><i className="not-italic">-5°C</i><i className="not-italic">22°C</i><i className="not-italic">100°C</i></span>
        </label>
        <div className="grid grid-cols-2 gap-1.5 pc:grid-cols-1 pc:gap-[8%] ks:order-2 ks:grid-cols-1">
          {([['Buz Ekle', 'ice', buzEkle, false], ['Su Dök', 'droplet', suDok, p.adim === 1 && t >= 15 && dokum === 'yok']] as const).map(([ad, ikon, yap, nabiz]) => (
            <button key={ad} onClick={yap} aria-label={ad} className={`flex min-h-[48px] min-w-0 items-center justify-center gap-1 whitespace-nowrap rounded-[12px] border-[3px] bg-[#fffaf0] text-[clamp(13px,2.100vw,18px)] font-extrabold text-[#3a2413] shadow-[0_3px_8px_rgba(90,50,20,0.22)] active:scale-95 max-[480px]:flex-col max-[480px]:gap-0 pc:min-h-0 pc:text-[clamp(13px,1vw,20px)] ks:min-h-0 ks:text-[12.500px] ${nabiz ? 'border-[#ff9d2e] ring-4 ring-[#ff9d2e]/40' : 'border-transparent'}`}><Obj name={ikon} size={20} shadow={false} />{ad}</button>
          ))}
        </div>
        <section aria-label="Termometre kaydı" className="flex min-w-0 flex-col justify-center rounded-[14px] border-[3px] border-[#4a5365] bg-[#fffdf6] px-2 py-0.5 text-center font-bold text-[#3a2413] shadow-[0_4px_10px_rgba(90,50,20,0.25)] ks:order-4 ks:col-span-2 ks:border-2">
          <h3 className="text-[clamp(12px,1.900vw,16px)] font-extrabold leading-tight text-[#8a4310] pc:text-[clamp(13px,1vw,20px)] ks:text-[12px]">Termometre Kaydı</h3>
          <div className="grid grid-cols-3">{HAL.map((h) => <p key={h.id} className="flex flex-col whitespace-nowrap text-[clamp(12px,2vw,17px)] leading-tight pc:text-[clamp(13px,1.050vw,21px)] ks:text-[12px]">{h.ad}<b className="font-black text-[#c2401a]">{kayit[h.id] === undefined ? '—' : `${kayit[h.id]}°C`}</b></p>)}</div>
        </section>
      </div>

      <Rehber
        metin={p.mesaj?.metin ?? istek}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[{ baslik: 'DENEY ADIMLARI', renk: '#8a4310', maddeler: [[p.adim > 0, 'Katı: Buz küplerini incele'], [p.adim > 1, 'Sıvı: Isıtıcıyı aç, buzu erit'], [p.adim > 2, 'Gaz: Suyu kaynat, buharı izle'], [p.adim > 3, 'Termometre değerlerini kaydet']] }]}
        alt={`${Math.min(p.adim, 4)}/4 adım bitti`}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} z-20 order-5 items-center justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[calc(4%+7px)] ks:left-[calc(1.200%+216px)] ks:right-[calc(1.700%+min(168px,21%)+12px)]`} style={kadraj.sigan(KARTLAR)}>
        <AnaDugme nabiz onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
      </div>
    </div>
  )
}

const CAM = '#4a6f88'
/** cam kap: ağız, gövde, ölçü çizgileri, su ve termometre çubuğu tek parça çizilir */
function Kap({ x, ust, alt, su, sap, dolum = 'dolu' }: { x: number; ust: number; alt: number; su: number; sap: [number, number, number, number]; dolum?: 'yok' | 'akiyor' | 'dolu' }) {
  const w = 139, cx = x + w / 2, ag = ust + 15, id = `hl-kap-${x}`
  const govde = (y: number, i: number) => `M${x + i} ${y}V${alt - 26}C${x + i} ${alt - 8} ${x + 24} ${alt - i} ${cx} ${alt - i}S${x + w - i} ${alt - 8} ${x + w - i} ${alt - 26}V${y}`
  const [sx, sy, ux, uy] = sap
  const kesim = sx + ((su - sy) / (uy - sy)) * (ux - sx)
  return (
    <g className="pointer-events-none">
      <defs>
        <linearGradient id={`${id}-cam`} x1="0" x2="1"><stop offset="0" stopColor="#d9f0fa" stopOpacity=".62" /><stop offset=".16" stopColor="#eaf7fc" stopOpacity=".2" /><stop offset=".8" stopColor="#eaf7fc" stopOpacity=".14" /><stop offset="1" stopColor="#c3e2f1" stopOpacity=".6" /></linearGradient>
        <clipPath id={id}><motion.rect x={x - 6} width={w + 12} height="260" initial={false} animate={{ y: dolum === 'yok' ? alt + 12 : su - 14 }} transition={{ duration: dolum === 'akiyor' ? 1.7 : 0, delay: dolum === 'akiyor' ? 0.3 : 0, ease: 'linear' }} /></clipPath>
      </defs>
      <ellipse cx={cx + 8} cy={alt - 6} rx={w / 2 + 8} ry="11" fill="#5a3a1c" opacity=".2" />
      <path d={`${govde(ag, 0)}Z`} fill={`url(#${id}-cam)`} />
      <ellipse cx={cx} cy={ag} rx={w / 2 + 4} ry="13.500" fill="#e3f3fa" fillOpacity=".4" stroke={CAM} strokeWidth="2" />
      <path d={`M${sx} ${sy} ${ux} ${uy}`} stroke="#616a7c" strokeWidth="9.500" strokeLinecap="round" /><path d={`M${sx} ${sy} ${ux} ${uy}`} stroke="#c6ccd8" strokeWidth="6.500" strokeLinecap="round" /><path d={`M${sx - 1} ${sy} ${ux - 1} ${uy}`} stroke="#f2f4f8" strokeWidth="1.800" strokeLinecap="round" />
      <g clipPath={`url(#${id})`}>
        <path d={`${govde(su, 4)}Z`} fill="url(#hl-su)" opacity=".8" /><ellipse cx={cx} cy={alt - 21} rx={w / 2 - 20} ry="12" fill="#c9ecfb" opacity=".45" />
        <ellipse cx={cx} cy={su} rx={w / 2 - 4} ry="10" fill="#c4e9fb" stroke="#7fc0e4" strokeWidth="1.800" /><ellipse cx={kesim} cy={su} rx="7" ry="3" fill="#8fcbeb" />
        {[[40, 34, 3], [84, 24, 2.4], [96, 58, 3.4], [30, 66, 2.4], [62, 78, 2.8]].map(([dx, dy, r]) => <circle key={dx} cx={x + dx} cy={su + dy} r={r} fill="#e6f7ff" fillOpacity=".75" stroke="#fff" strokeWidth=".8" />)}
      </g>
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${x + w - (i % 2 ? 26 : 34)} ${alt - 40 - i * 12}h${i % 2 ? 12 : 20}`} stroke="#4f7189" strokeWidth="1.800" strokeLinecap="round" />)}
      <path d={govde(ag + 5, 0)} fill="none" stroke={CAM} strokeWidth="3.200" strokeLinejoin="round" /><path d={govde(ag + 14, 4)} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.600" />
      {/* ağzın ön kenarı ve akıtma ucu */}
      <path d={`M${x - 15} ${ag - 4}C${x - 6} ${ag - 6} ${x + 2} ${ag - 7} ${x + 16} ${ag - 8.500}L${x + 1} ${ag + 9}Z`} fill="#e3f3fa" fillOpacity=".55" /><path d={`M${x - 15} ${ag - 4}C${x - 6} ${ag - 6} ${x + 2} ${ag - 7} ${x + 16} ${ag - 8.500}`} fill="none" stroke={CAM} strokeWidth="2.400" strokeLinecap="round" />
      <path d={`M${x + w + 4} ${ag}C${x + w + 4} ${ag + 8} ${cx + 38} ${ag + 14} ${cx} ${ag + 14}C${cx - 34} ${ag + 14} ${x + 12} ${ag + 13} ${x + 1} ${ag + 9}C${x - 6} ${ag + 6} ${x - 9} ${ag + 1} ${x - 15} ${ag - 4}`} fill="none" stroke={CAM} strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x + w + 4} ${ag}C${x + w + 4} ${ag + 8} ${cx + 38} ${ag + 14} ${cx} ${ag + 14}C${cx - 34} ${ag + 14} ${x + 12} ${ag + 13} ${x + 1} ${ag + 9}C${x - 6} ${ag + 6} ${x - 9} ${ag + 1} ${x - 15} ${ag - 4}`} fill="none" stroke="#e8f6fc" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x + 13} ${ag + 30}V${alt - 44}`} stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" /><path d={`M${x + 24} ${ag + 32}V${ag + 74}`} stroke="#fff" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}
function Masa({ t, acik, kayniyor, dokum }: { t: number; acik: boolean; kayniyor: boolean; dokum: 'yok' | 'akiyor' | 'dolu' }) {
  const erime = aralik(t / 15)
  const isi = acik ? 0.45 + 0.55 * aralik((t - 22) / 78) : 0
  const yama = (ad: string, x: number, y: number, w: number, h: number, o: number, sure = 0.4) => <motion.image href={`${P}${ad}.webp`} x={x} y={y - 84} width={w} height={h} preserveAspectRatio="none" initial={false} animate={{ opacity: o }} transition={{ duration: sure }} />
  const ekran = (x: number, y: number, aci: number, w: number, h: number, d: number, zemin: string) => <g transform={`translate(${x} ${y - 84}) rotate(${aci})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx="4" fill={zemin} stroke="#5a6472" strokeWidth="1.500" /><text y="6" textAnchor="middle" fontSize={d > 99 ? 15 : 18} fontWeight="800" fill="#26313d" letterSpacing="-.6">{d}°C</text></g>
  const etiket = (x: number, y: number, g: number, yazi: ReactNode, cizgi: string, nokta: [number, number]) => <g className="max-[700px]:hidden ks:hidden"><path d={cizgi} stroke="#3a2413" strokeWidth="2" fill="none" /><circle cx={nokta[0]} cy={nokta[1]} r="3.500" fill="#3a2413" /><rect x={x - g / 2} y={y - 15} width={g} height="30" rx="9" fill="#fff6e8" opacity=".95" /><text x={x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill="#3a2413">{yazi}</text></g>
  return (
    <g>
      <defs>
        <radialGradient id="hl-balon" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#dfe5ec" /><stop offset="1" stopColor="#9fadbd" /></radialGradient>
        <linearGradient id="hl-su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5dbf7" /><stop offset="1" stopColor="#5fb4e6" /></linearGradient>
        <clipPath id="hl-sise"><path d="M932 424H1027L1050 488Q1050 506 1030 508H928Q908 506 908 488Z" /></clipPath>
      </defs>
      {/* soldaki kap: buz eridikçe su dolu hâli belirir */}
      {erime > 0 && <g><ellipse cx="302" cy="554" rx="124" ry="38" fill="#5a3a1c" opacity=".22" /><ellipse cx="296.500" cy="543" rx="121.500" ry="42" fill="#cfc2a6" stroke="#8a7550" strokeWidth="2" /><ellipse cx="296.500" cy="537" rx="121.500" ry="41" fill="#f3ecdb" stroke="#8a7550" strokeWidth="2" /><ellipse cx="296.500" cy="538" rx="88" ry="28" fill="#e9dfc8" stroke="#c9b996" strokeWidth="2" /></g>}
      {erime > 0 && <Kap x={226} ust={364} alt={558} su={462} sap={[252, 364, 300, 520]} />}
      {yama('buzlu', 204, 444, 174, 222, 1 - erime)}
      {/* ortadaki kap: dökülünce alttan dolar */}
      <Kap x={556} ust={364} alt={576} su={464} sap={[579, 364, 622, 522]} dolum={dokum} />
      {dokum === 'akiyor' && (
        <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: [0, 1, 1, 0], x: [40, 0, 0, 40] }} transition={{ duration: 2, times: [0, 0.12, 0.88, 1] }}>
          <motion.path d="M668 312C646 322 641 350 640 384V566" fill="none" stroke="#7cc6ee" strokeWidth="13" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.2 }} />
          <g transform="translate(672 312) rotate(-68)" stroke={CAM} strokeWidth="3.500" strokeLinejoin="round"><path d="M-13-4V36L-52 118Q-58 136-38 138H38Q58 136 52 118L13 36V-4Z" fill="#e8f5fc" fillOpacity=".6" /><path d="M-11 10V38L-20 58-34 134H34Q50 132 46 118L11 40V10Z" fill="url(#hl-su)" stroke="none" opacity=".9" /><path d="M-18-5H18" strokeWidth="6" strokeLinecap="round" /><path d="M-26 82-38 110" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>
        </motion.g>
      )}
      {/* ısıtıcıdaki şişe */}
      {yama('soguk', 866, 474, 246, 216, 1 - isi, 0.7)}
      {acik && t > 60 && <g clipPath="url(#hl-sise)">{Array.from({ length: kayniyor ? 14 : 5 }, (_, i) => <motion.circle key={i} cx={925 + ((i * 41) % 110)} r={3 + (i % 4) * 1.6} fill="#fff" fillOpacity=".6" stroke="#fff" strokeWidth="1.200" animate={{ cy: [500, 428], opacity: [0, 1, 0] }} transition={{ duration: 0.9 + (i % 5) * 0.22, repeat: Infinity, delay: i * 0.13 }} />)}</g>}
      {kayniyor && <g>{Array.from({ length: 5 }, (_, i) => <motion.circle key={i} cx={968 + (i % 3) * 11} fill="#fff" animate={{ cy: [408, 316], opacity: [0, 0.6, 0], r: [7, 13] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }} />)}</g>}
      {/* balon: buhar doldukça şişer */}
      <motion.g initial={false} animate={{ scale: kayniyor ? 1 : 0.4 }} transition={{ duration: kayniyor ? 1.6 : 0.8 }} style={{ transformBox: 'view-box', originX: `${1163}px`, originY: `${226}px` }}>
        <path d="M1163 222C1126 206 1116 176 1116 156 1116 128 1138 110 1163 110S1211 128 1211 156C1211 176 1200 206 1163 222Z" fill="url(#hl-balon)" stroke="#7c8a9a" strokeWidth="2.500" /><path d="M1154 229 1163 219 1172 229Z" fill="#b9c4d0" stroke="#7c8a9a" strokeWidth="2.500" strokeLinejoin="round" /><ellipse cx="1141" cy="142" rx="10" ry="17" fill="#fff" opacity=".85" transform="rotate(24 1141 142)" />
      </motion.g>
      {kayniyor && [[1108, 122, -45], [1220, 126, 45], [1216, 208, 135]].map(([x, y, a], i) => <g key={a} transform={`translate(${x} ${y}) rotate(${a})`}><motion.path d="M-5 9V-3H-11L0-15 11-3H5V9Z" fill="#fff" stroke="#6b7484" strokeWidth="2" strokeLinejoin="round" animate={{ y: [0, -5, 0] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }} /></g>)}
      {etiket(137, 426, 142, 'Buz Kabı', 'M208 430 237 444', [237, 444])}
      {etiket(832, 426, 126, 'Ölçülü Silindir', 'M770 430 757 440', [757, 440])}
      {etiket(1184, 550, 128, 'Elektrikli Isıtıcı', 'M1120 553 1091 560', [1091, 560])}
      {kayniyor && etiket(1132, 434, 96, 'Su Buharı', 'M1084 430 992 396', [992, 396])}
      {etiket(1166, 69, 108, kayniyor ? 'Şişen Balon' : 'Boş Balon', kayniyor ? 'M1166 84V118' : 'M1166 84V178', [1166, kayniyor ? 118 : 180])}
      {ekran(229, 388, -11, 44, 31, Math.min(22, t), '#c3cbc6')}
      {ekran(551, 388, -11, 44, 31, 22, '#c3cbc6')}
      {ekran(1058, 431, 24, 42, 25, Math.max(22, t), kayniyor ? '#f58a6c' : '#c3cbc6')}
      {/* telefonda büyük başlıklar */}
      {([['KATI: Buz', 294, 175], ['SIVI: Su', 628, 175], ['GAZ: Buhar', 975, 148]] as const).map(([ad, x, y]) => <g key={ad} className="hidden max-[700px]:block ks:block"><rect x={x - 118} y={y - 50} width="236" height="100" rx="20" fill="#fff8ea" stroke="#eccfa6" strokeWidth="4" /><text x={x} y={y + 16} textAnchor="middle" fontSize="41" fontWeight="900" fill="#6b3410">{ad}</text></g>)}
    </g>
  )
}
