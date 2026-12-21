/**
 * 17. DENEY — Yüzeylerde Sürtünme Kuvveti (referans: docs/reference/lab-17-surtunme.jpg)
 * Üç yola birer araba konur, aynı yayla fırlatılır; dinamometre sürtünmeyi, cetvel durma mesafesini gösterir.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Sınıf ve rampalar scripts/art/lab-17-surtunme.py ile kesilir; cetveller, dinamometre değerleri ve etiketler burada çizilir.
 */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'
import { SahneAlti } from './SahneAlti'

const P = '/assets/art/lab/17/'
type Id = 'cam' | 'ahsap' | 'hali'
interface Yol { id: Id; ad: string; cm: number; n: number; sonuc: string; renk: string; /** cetvelin 0 noktası, 1 cm, cetvelin üstü */ x0: number; cmx: number; cy: number; /** arabanın tekerlek hizası, boyu */ ay: number; aw: number; /** fırlatma yeri */ bx: number; by: number; /** dinamometrenin penceresi ve sayısı */ d: [number, number, number, number, number] }
const YOL: Yol[] = [
  { id: 'cam', ad: 'Cam', cm: 90, n: 1, sonuc: 'Çok Az Sürtünme', renk: 'linear-gradient(125deg,#bfe3ea 35%,#f2fcff 36% 48%,#bfe3ea 49% 60%,#f2fcff 61% 66%,#bfe3ea 67%)', x0: 408, cmx: 5.38, cy: 264, ay: 297, aw: 90, bx: 384, by: 260, d: [1029, 1085, 1123, 264, 284] },
  { id: 'ahsap', ad: 'Ahşap', cm: 55, n: 3, sonuc: 'Orta Sürtünme', renk: 'linear-gradient(170deg,#dba062,#c4843f)', x0: 364, cmx: 6.04, cy: 361, ay: 399, aw: 97, bx: 340, by: 360, d: [1059, 1115, 1154, 362, 382] },
  { id: 'hali', ad: 'Halı', cm: 20, n: 6, sonuc: 'Çok Sürtünme', renk: 'radial-gradient(#a8825c 18%,transparent 20%) 0 0/6px 6px,#d8b88f', x0: 315, cmx: 6.78, cy: 470, ay: 512, aw: 104, bx: 288, by: 468, d: [1089, 1147, 1187, 474, 495] },
]
const KARTLAR = { x: 266, y: 560, w: 916, h: 86 }

export function SurtunmeDeneyi(p: YeniDeneyProps) {
  const [konan, setKonan] = useState<Id[]>([])
  const [durum, setDurum] = useState<'hazir' | 'gidiyor' | 'durdu'>('hazir')
  const [olculdu, setOlculdu] = useState(false)
  const [kiyas, setKiyas] = useState(false)
  const [mesgul, setMesgul] = useState(false)
  const sonra = useSonra()
  const kadraj = useKadraj({ w: 1600, h: 816 }, { x: 60, y: 140, w: 1160, h: 510 }, false, 1210)
  const bitti = p.adim >= 4

  const koy = (y: Yol) => {
    if (mesgul) return
    if (konan.includes(y.id)) return p.soyle(y.id === 'cam' ? 'Cam pürüzsüzdür, dokununca kaygan gelir.' : y.id === 'ahsap' ? 'Ahşap biraz pürüzlüdür.' : 'Halı çok pürüzlüdür, parmağını zor kaydırırsın.')
    labSes('pop')
    const l = [...konan, y.id]
    setKonan(l)
    if (l.length === 3) p.bitir(0)
  }
  const firlat = () => {
    if (mesgul) return
    if (p.adim < 1) return p.soyle('Önce üç yola da birer araba koy: Cam, Ahşap, Halı.')
    setMesgul(true); setDurum('hazir')
    sonra(450, () => { labSes('vroom'); setDurum('gidiyor') })
    sonra(3000, () => { setMesgul(false); setDurum('durdu'); labSes('ding'); p.soyle('Camdaki araba en uzağa gitti, halıdaki hemen durdu!'); p.bitir(1) })
  }
  const olc = () => {
    if (mesgul) return
    if (p.adim < 2) return p.soyle(p.adim < 1 ? 'Önce üç yola da birer araba koy.' : 'Önce arabaları fırlat.')
    setMesgul(true); setOlculdu(true); labSes('boop')
    sonra(1300, () => { setMesgul(false); labSes('ding'); p.soyle('Cam 1 N, ahşap 3 N, halı 6 N. En büyük sürtünme halıda!'); p.bitir(2) })
  }
  const kiyasla = () => {
    if (mesgul) return
    if (p.adim < 3) return p.soyle(['Önce üç yola da birer araba koy.', 'Önce arabaları fırlat.', 'Önce dinamometrelerle kuvveti ölç.'][p.adim])
    setMesgul(true); setKiyas(true); labSes('pop')
    sonra(1200, () => { setMesgul(false); labSes('ding'); p.soyle('Sürtünme arttıkça araba daha kısa yolda durur.'); p.bitir(3) })
  }
  const istek = ['Üç yola da birer araba koy: Cam, Ahşap, Halı.', 'Arabaları aynı anda fırlat! Hangisi en uzağa gider?', 'Şimdi sürtünme kuvvetini ölçelim.', 'Arabalar kaç santimetrede durdu? Karşılaştıralım!', 'Harika! Pürüzlü yüzeyde sürtünme daha büyüktür.'][Math.min(p.adim, 4)]
  const eylem = (ad: string, ikon: string, i: number, yap: () => void) => {
    const sira = p.adim === i && !mesgul
    return (
      <button key={ad} onClick={yap} aria-label={ad} className={`flex min-h-[48px] min-w-0 items-center justify-center gap-1.5 rounded-[14px] border-[3px] bg-[#fffaf0] px-1.5 text-center text-[clamp(13px,3.300vw,20px)] font-extrabold leading-[1.080] text-[#3a2413] shadow-[0_4px_10px_rgba(90,50,20,0.22)] active:scale-95 pc:h-[62%] pc:min-h-[46px] pc:self-center pc:px-[4%] pc:text-[clamp(13.500px,1.120vw,23px)] ks:min-h-0 ks:flex-1 ks:text-[13px] ${sira ? 'border-[#ff9d2e] ring-4 ring-[#ff9d2e]/40' : 'border-[#f3e2cb]'}`}>
        <span className="shrink-0 max-[420px]:hidden pc:max-[1240px]:hidden"><Obj name={ikon} size={24} shadow={false} /></span>{ad}
      </button>
    )
  }

  return (
    <div className="lab-dik [--tepsi:27vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[66vw] min-h-[150px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] pc:absolute pc:inset-0 pc:max-h-none pc:min-h-0 pc:rounded-none pc:border-0 ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+190px)] ks:right-[calc(1.700%+min(168px,21%)+6px)] ks:top-[4%] ks:max-h-none ks:min-h-0 ks:w-auto ks:rounded-[16px]">
        <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Üç rampa: cam, ahşap ve halı. ${durum === 'durdu' ? 'Arabalar durdu: cam 90, ahşap 55, halı 20 santimetre' : `${konan.length} araba yerinde`}`} className="absolute inset-0 h-full w-full select-none" fontFamily="Nunito, sans-serif">
          <image href={`${P}sinif.webp`} width="1600" height="816" />
          <SahneAlti resim={`${P}sinif.webp`} h={816} uzat={kadraj.uzat} />
          <g onClick={firlat} className="cursor-pointer max-[700px]:hidden ks:hidden"><path d="M94 330 98 352 118 330Z" fill="#fffaf0" stroke="#e6d3ba" strokeWidth="2" /><rect x="74" y="266" width="118" height="68" rx="13" fill="#fffaf0" stroke="#e6d3ba" strokeWidth="2" /><text textAnchor="middle" fontSize="19" fontWeight="900" fill="#3a2413"><tspan x="133" y="294">ARABALARI</tspan><tspan x="133" y="318">BIRAK!</tspan></text></g>
          {YOL.map((y) => <Serit key={y.id} y={y} koy={() => koy(y)} kondu={konan.includes(y.id)} durum={durum} olculdu={olculdu} kiyas={kiyas} sira={p.adim === 0 && !konan.includes(y.id)} />)}
        </svg>
      </div>

      {/* yüzeyler ve düğmeler: geniş ekranda masanın üstünde, telefonda altta, yatay telefonda solda */}
      <div data-yan className={`${bitti ? 'kp:hidden' : ''} relative z-20 order-4 flex flex-col gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:grid pc:h-[max(var(--h),84px)] pc:w-[var(--w)] pc:grid-cols-[1.750fr_1fr_.850fr_1.150fr] pc:gap-[1.500%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[184px] ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5`} style={kadraj.sigan(KARTLAR)}>
        <section aria-label="Yüzeyler" className="flex min-h-0 flex-col justify-center gap-1 rounded-[14px] bg-[#fffaf0] px-2 py-1.5 shadow-[0_4px_10px_rgba(90,50,20,0.22)] pc:px-[3%] pc:py-1 ks:flex-[1.200] ks:p-1">
          <h3 className="text-center text-[clamp(13px,3.300vw,18px)] font-extrabold leading-tight text-[#3a2413] pc:text-[clamp(13px,1.050vw,21px)] ks:hidden">Yüzeyleri Seç</h3>
          <div className="grid min-h-[56px] grid-cols-3 gap-1.5 pc:min-h-0 pc:flex-1 ks:min-h-0 ks:flex-1 ks:gap-1">
            {YOL.map((y) => {
              const var_ = konan.includes(y.id)
              return (
                <button key={y.id} onClick={() => koy(y)} aria-label={y.ad} aria-pressed={var_} className={`flex min-w-0 flex-col items-center justify-center rounded-[10px] border-2 px-1 py-0.5 text-[clamp(13px,3.300vw,18px)] font-extrabold leading-tight text-[#3a2413] active:scale-95 pc:text-[clamp(13px,1vw,20px)] ks:text-[12px] ${var_ ? 'border-[#f08a1c] bg-[#ffeccb]' : 'border-[#e9cda8] bg-white'}`}>
                  <span className="mb-0.5 h-[11px] w-full rounded-[5px] border border-[#8b6a48]/60 pc:h-[24%]" style={{ background: y.renk }} />
                  {y.ad}
                  {(olculdu || kiyas) && <span className="whitespace-nowrap text-[clamp(11.500px,2.900vw,15px)] font-bold text-[#a34b12] pc:hidden ks:text-[11px]">{kiyas ? `${y.cm} cm` : `${y.n} N`}</span>}
                </button>
              )
            })}
          </div>
        </section>
        <div className="grid grid-cols-3 gap-1.5 pc:contents ks:flex ks:min-h-0 ks:flex-[2.200] ks:flex-col">
          {eylem('Arabaları Fırlat!', 'rocket', 1, firlat)}{eylem('Kuvveti Ölç!', 'magnifier', 2, olc)}{eylem('Mesafeleri Karşılaştır!', 'ruler', 3, kiyasla)}
        </div>
      </div>

      <Rehber
        metin={p.mesaj?.metin ?? istek}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[{ baslik: 'SÜRTÜNME DENEYİ', renk: '#8a4310', maddeler: [[p.adim > 0, 'Yüzeyleri seç: cam, ahşap, halı'], [p.adim > 1, 'Arabaları fırlat'], [p.adim > 2, 'Sürtünme kuvvetini ölç'], [p.adim > 3, 'Durma mesafelerini karşılaştır']] }]}
        alt={`${Math.min(p.adim, 4)}/4 adım bitti`}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} z-20 order-5 items-center justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[calc(4%+7px)] ks:left-[calc(1.200%+196px)] ks:right-[calc(1.700%+min(168px,21%)+12px)]`} style={kadraj.sigan({ x: 288, y: 700, w: 760, h: 80 })}>
        <AnaDugme nabiz onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
      </div>
    </div>
  )
}

function Serit({ y, koy, kondu, durum, olculdu, kiyas, sira }: { y: Yol; koy: () => void; kondu: boolean; durum: 'hazir' | 'gidiyor' | 'durdu'; olculdu: boolean; kiyas: boolean; sira: boolean }) {
  const son = y.x0 + y.cm * y.cmx, h = y.aw * 0.543
  const [a, b, c, u, d] = y.d
  const git = durum !== 'hazir'
  const etiket = y.id === 'cam' ? [362, 160, 124, 'CAM YÜZEY', 'M340 182 328 208'] : y.id === 'hali' ? [166, 566, 176, 'HALI YÜZEY', 'M240 548 256 527'] : null
  return (
    <g>
      {/* cetvel */}
      <g className="pointer-events-none">
        <rect x={y.x0 - 5} y={y.cy} width={100 * y.cmx + 10} height="15" rx="2" fill="#fffdf6" opacity=".78" />
        <path d={Array.from({ length: 51 }, (_, i) => `M${(y.x0 + i * 2 * y.cmx).toFixed(1)} ${y.cy}v${i % 5 ? 7 : 13}`).join('')} stroke="#4a3620" strokeWidth="1.500" />
        {Array.from({ length: 11 }, (_, i) => <text key={i} x={y.x0 + i * 10 * y.cmx} y={y.cy + 29} textAnchor="middle" fontSize="13" fontWeight="800" fill="#2f2417">{i ? `${i * 10}${i === 10 ? ' cm' : ''}` : 0}</text>)}
      </g>
      <rect x={y.x0 - 130} y={y.cy - 40} width="760" height="92" fill="transparent" onClick={koy} className="cursor-pointer" />
      {/* dinamometre */}
      <g className="pointer-events-none">
        <rect x={a} y={u} width={b - a} height={d - u} rx="3" fill="#eef2f6" stroke="#6b7484" strokeWidth="1.500" /><path d={Array.from({ length: 7 }, (_, i) => `M${a + 5 + (i * (b - a - 10)) / 6} ${u + 2}v5`).join('')} stroke="#3a4250" strokeWidth="1.500" />
        <motion.rect x={a + 4} y={d - 9} height="6" rx="3" fill="#e0442f" initial={false} animate={{ width: olculdu ? 3 + (y.n * (b - a - 10)) / 6 : 3 }} transition={{ duration: 0.9, ease: 'easeOut' }} />
        <rect x={b + 1} y={u - 1} width={c - b - 1} height={d - u + 2} rx="4" fill="#fff" stroke="#6b7484" strokeWidth="1.500" /><text x={(b + c) / 2} y={d - 4} textAnchor="middle" fontSize="17" fontWeight="900" fill="#26313d">{olculdu ? `${y.n} N` : '? N'}</text>
        <g className="max-[700px]:hidden ks:hidden" textAnchor="middle" fontWeight="800" fill="#3a2413"><text x={(a + c) / 2} y={u - 13} fontSize="18">Dinamometre</text>{olculdu && <text x={(a + c) / 2} y={d + 26} fontSize="17" fill="#a34b12">{y.sonuc}</text>}</g>
      </g>
      {/* araba */}
      {kondu && (
        <motion.g initial={{ x: y.bx, y: y.by - 40, rotate: 17, opacity: 0 }} animate={git ? { x: [y.bx, y.x0 + 34, son], y: [y.by, y.ay, y.ay], rotate: [17, 2, 0], opacity: 1 } : { x: y.bx, y: y.by, rotate: 17, opacity: 1 }} transition={git ? { duration: 0.9 + y.cm / 75, times: [0, 0.16, 1], ease: ['easeIn', 'easeOut'] } : { duration: 0.35 }} style={{ originX: 0.5, originY: 1 }} className="pointer-events-none">
          <ellipse cx="0" cy="-2" rx={y.aw * 0.48} ry="5" fill="#3a2413" opacity=".28" />
          {durum === 'gidiyor' && y.id !== 'hali' && <path d={`M${-y.aw / 2 - 6} -14h-34M${-y.aw / 2 - 4} -24h-46M${-y.aw / 2 - 6} -34h-28`} stroke="#b8763a" strokeWidth="2.500" strokeLinecap="round" opacity=".7" />}
          <image href={`${P}araba.webp`} x={-y.aw / 2} y={-h} width={y.aw} height={h} />
        </motion.g>
      )}
      {sira && <motion.ellipse cx={y.bx} cy={y.by - 20} rx="44" ry="26" fill="none" stroke="#ff9d2e" strokeWidth="4" strokeDasharray="10 8" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }} className="pointer-events-none" />}
      {/* durma mesafesi */}
      {kiyas && <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="pointer-events-none"><path d={`M${son - 9} ${y.ay - h - 12}h18l-9 11Z`} fill="#f08a1c" /><rect x={son - 41} y={y.ay - h - 41} width="82" height="31" rx="10" fill="#fff3d6" stroke="#f08a1c" strokeWidth="2.500" /><text x={son} y={y.ay - h - 18} textAnchor="middle" fontSize="20" fontWeight="900" fill="#6b3410">{y.cm} cm</text></motion.g>}
      {etiket && <g className="pointer-events-none max-[700px]:hidden ks:hidden"><path d={String(etiket[4])} stroke="#6b4a2a" strokeWidth="2.500" /><circle cx={y.id === 'cam' ? 328 : 257} cy={y.id === 'cam' ? 209 : 526} r="4.500" fill="#6b4a2a" /><rect x={+etiket[0] - +etiket[2] / 2} y={+etiket[1] - 20} width={etiket[2]} height="46" rx="10" fill="#fffaf0" stroke="#e6d3ba" strokeWidth="2" /><text x={etiket[0]} textAnchor="middle" fill="#3a2413" fontWeight="900" fontSize="17" y={etiket[1]}>{etiket[3]}<tspan x={etiket[0]} dy="18" fontWeight="700" fontSize="15">{y.id === 'cam' ? 'Pürüzsüz' : 'Çok pürüzlü'}</tspan></text></g>}
    </g>
  )
}
