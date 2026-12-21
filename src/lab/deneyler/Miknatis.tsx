/**
 * 16. DENEY — Mıknatıs Hangisini Çeker? (referans: docs/reference/lab-16-miknatis.jpg)
 * Banttaki 8 nesneye dokunulur: demir ve çelik olanlar mıknatısa yapışıp metal sepetine gider, ötekiler yerinde kalır.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Fabrika ve nesneler scripts/art/lab-16-miknatis.py ile kesilir; tepsiler, etiketler ve ataç kodla çizilir.
 */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'
import { SahneAlti } from './SahneAlti'

const P = '/assets/art/lab/16/'
interface Nesne { id: string; ad: string; resim: string; ceker: boolean; soz: string; /** tepsideki yeri */ x: number; y: number; w: number; h: number; /** tepsi: arka ve ön kenar */ t: [number, number, number, number] }
const NESNE: Nesne[] = [
  { id: 'civi', ad: 'Demir Çivi', resim: 'civi.webp', ceker: true, soz: 'Demir çivi mıknatısa yapıştı!', x: 184, y: 448, w: 78, h: 51, t: [195, 295, 143, 268] },
  { id: 'dino', ad: 'Plastik Oyuncak', resim: 'dino.webp', ceker: false, soz: 'Plastik oyuncak yerinden oynamadı. Mıknatıs plastiği çekmez.', x: 314, y: 423, w: 98, h: 80, t: [326, 430, 285, 410] },
  { id: 'atac', ad: 'Ataç', resim: 'atac.svg', ceker: true, soz: 'Ataç çelikten yapılır, çelikte demir vardır. Mıknatıs çekti!', x: 462, y: 441, w: 66, h: 62, t: [460, 564, 427, 548] },
  { id: 'blok', ad: 'Ahşap Blok', resim: 'blok.webp', ceker: false, soz: 'Ahşap blok yerinde kaldı. Mıknatıs tahtayı çekmez.', x: 601, y: 441, w: 62, h: 62, t: [588, 694, 569, 692] },
  { id: 'kasik', ad: 'Çelik Kaşık', resim: 'kasik.webp', ceker: true, soz: 'Bu kaşık çelikten, içinde demir var. Mıknatıs çekti!', x: 731, y: 440, w: 86, h: 62, t: [716, 824, 709, 831] },
  { id: 'bardak', ad: 'Cam Bardak', resim: 'bardak.webp', ceker: false, soz: 'Cam bardak yerinde kaldı. Mıknatıs camı çekmez.', x: 879, y: 428, w: 52, h: 75, t: [844, 952, 850, 973] },
  { id: 'vida', ad: 'Demir Vida', resim: 'vida.webp', ceker: true, soz: 'Demir vida mıknatısa yapıştı!', x: 1016, y: 446, w: 56, h: 55, t: [974, 1080, 992, 1115] },
  { id: 'kutu', ad: 'Kâğıt Kutu', resim: 'kutu.webp', ceker: false, soz: 'Kâğıt kutu yerinde kaldı. Mıknatıs kâğıdı çekmez.', x: 1130, y: 428, w: 95, h: 74, t: [1106, 1216, 1134, 1258] },
]
const METAL = NESNE.filter((n) => n.ceker)

export function MiknatisDeneyi(p: YeniDeneyProps) {
  const [toplanan, setToplanan] = useState<string[]>([])
  const [cekmeyen, setCekmeyen] = useState<string[]>([])
  const [ucan, setUcan] = useState<string | null>(null)
  const [denenen, setDenenen] = useState<string | null>(null)
  const sonra = useSonra()
  const kadraj = useKadraj({ w: 1600, h: 816 }, { x: 136, y: 169, w: 1130, h: 520 }, false, 1130)
  const bitti = p.adim >= 4

  const dene = (n: Nesne) => {
    if (ucan || denenen || toplanan.includes(n.id)) return
    if (!n.ceker) {
      setDenenen(n.id); labSes('boop')
      sonra(650, () => { setCekmeyen((c) => (c.includes(n.id) ? c : [...c, n.id])); p.soyle(n.soz) })
      sonra(950, () => setDenenen(null))
      return
    }
    const sira = toplanan.length
    setUcan(n.id)
    sonra(480, () => { labSes('cat'); p.soyle(n.soz) })
    sonra(2100, () => { labSes('ding'); setUcan(null); setToplanan((t) => [...t, n.id]); p.bitir(sira) })
  }
  const istek = ['Mıknatıs hangisini çeker? Banttaki bir nesneye dokun!', 'Başka hangisini çeker? Bir nesneye daha dokun.', 'İki nesne topladık. Başka demir ya da çelik var mı?', 'Bir nesne kaldı! Hangisi olabilir?', 'Harika! Mıknatıs demir, nikel ve kobaltı çeker.'][Math.min(p.adim, 4)]
  const durum = (n: Nesne) => (toplanan.includes(n.id) ? 'cekti' : cekmeyen.includes(n.id) ? 'cekmedi' : null)

  return (
    <div className="lab-dik [--tepsi:28vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[66vw] min-h-[150px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] pc:absolute pc:inset-0 pc:max-h-none pc:min-h-0 pc:rounded-none pc:border-0 ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+210px)] ks:right-[calc(1.700%+min(168px,21%)+6px)] ks:top-[4%] ks:max-h-none ks:min-h-0 ks:w-auto ks:rounded-[16px]">
        <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Fabrika bandı ve mıknatıs. Toplanan metal ${toplanan.length}, toplam ${METAL.length}`} className="absolute inset-0 h-full w-full select-none" fontFamily="Nunito, sans-serif">
          <image href={`${P}fabrika.webp`} width="1600" height="816" />
          <SahneAlti resim={`${P}fabrika.webp`} h={816} uzat={kadraj.uzat} />
          <Fabrika toplanan={toplanan} cekmeyen={cekmeyen} ucan={ucan} denenen={denenen} dene={dene} dugme={kadraj.genis} />
        </svg>
      </div>

      {/* telefonda nesneler ayrıca düğme olarak: altta 4'lü, yatay telefonda solda 2'li */}
      <div data-yan className={`relative z-20 order-4 grid grid-cols-4 gap-1.5 pc:hidden ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:grid-cols-2 ks:rounded-[16px] ks:border-2 ks:border-[#c3d0de] ks:bg-[#e9eff5] ks:p-1.5`}>
        {NESNE.map((n) => {
          const d = durum(n)
          return (
            <button key={n.id} onClick={() => dene(n)} aria-label={n.ad} className={`relative flex min-h-[74px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-[14px] border-[3px] px-0.5 text-center text-[clamp(11.500px,2.900vw,18px)] font-extrabold leading-[1.050] text-[#26313d] shadow-[0_3px_8px_rgba(50,70,95,0.25)] active:scale-95 ks:min-h-0 ks:text-[11.500px] ${d === 'cekti' ? 'border-[#3aa968] bg-[#e4f6ea]' : d === 'cekmedi' ? 'border-[#e58a7e] bg-[#fdeeeb]' : ucan === n.id || denenen === n.id ? 'border-[#f08a1c] bg-[#ffeccb]' : 'border-[#c7d3df] bg-[#fbfdff]'}`}>
              <img src={`${P}${n.resim}`} alt="" draggable={false} className="h-[34px] w-auto max-w-[80%] object-contain ks:h-0 ks:min-h-0 ks:w-full ks:flex-1" style={{ opacity: d === 'cekti' ? 0.45 : 1 }} />{n.ad}
              {d && <Rozet ceker={d === 'cekti'} />}
            </button>
          )
        })}
      </div>

      <Rehber
        metin={p.mesaj?.metin ?? istek}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[{ baslik: 'MIKNATIS DENEYİ', renk: '#8a4310', maddeler: METAL.map((_, i) => (toplanan[i] ? [true, `${NESNE.find((x) => x.id === toplanan[i])!.ad} çekildi`] : [false, `${i + 1}. nesneyi bul`]) as [boolean, string]) }]}
        alt={`Toplanan metal: ${toplanan.length}/${METAL.length}`}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} z-20 order-5 items-center justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[calc(4%+7px)] ks:left-[calc(1.200%+216px)] ks:right-[calc(1.700%+min(168px,21%)+12px)]`} style={kadraj.sigan({ x: 288, y: 700, w: 720, h: 80 })}>
        <AnaDugme nabiz onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
      </div>
    </div>
  )
}

function Rozet({ ceker }: { ceker: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden className="absolute right-1 top-1 h-[20px] w-[20px]"><circle cx="12" cy="12" r="11" fill={ceker ? '#2f9e5c' : '#dc4a3a'} />{ceker ? <path d="M6.500 12.500 10.500 16.500 17.500 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M8 8 16 16M16 8 8 16" stroke="#fff" strokeWidth="3" strokeLinecap="round" />}</svg>
}

function Fabrika({ toplanan, cekmeyen, ucan, denenen, dene, dugme }: { toplanan: string[]; cekmeyen: string[]; ucan: string | null; denenen: string | null; dene: (n: Nesne) => void; dugme: boolean }) {
  const calisiyor = ucan || denenen
  const liste = (ids: string[]) => (ids.length ? ids.map((i) => NESNE.find((n) => n.id === i)!.ad) : [])
  return (
    <g>
      <defs>
        <linearGradient id="mk-tepsi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c3c8d0" /><stop offset="1" stopColor="#8d95a1" /></linearGradient>
        <linearGradient id="mk-ic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f97a3" /><stop offset=".35" stopColor="#b4bac4" /><stop offset="1" stopColor="#c6cbd3" /></linearGradient>
      </defs>
      {/* sonuç tabelası */}
      <g className="max-[700px]:hidden ks:hidden"><rect x="203" y="370" width="98" height="78" rx="11" fill="#fff" stroke="#dc4a3a" strokeWidth="3" /><text textAnchor="middle" fontSize="17" fontWeight="800" fill="#26313d"><tspan x="252" y="391">Mıknatıs</tspan><tspan x="252" y="410">Çekmez</tspan></text><path d="M222 422 236 438M236 422 222 438" stroke="#dc4a3a" strokeWidth="5" strokeLinecap="round" /><text x="246" y="438" fontSize="20" fontWeight="900" fill="#dc4a3a">{cekmeyen.length}/4</text></g>
      {/* mıknatısın çekim çizgileri */}
      {calisiyor && <g fill="none" stroke="#ffb02e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">{['M482 332 474 346 486 350 478 366', 'M500 334 496 348 506 352 502 366', 'M548 340 540 352 550 356 542 370', 'M566 338 564 352 574 354 570 368'].map((d, i) => <motion.path key={d} d={d} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.08 }} />)}</g>}
      {/* tepsiler */}
      {NESNE.map(({ id, t: [a, b, c, e] }) => (
        <g key={id} stroke="#454d5a" strokeWidth="2.500" strokeLinejoin="round">
          <path d={`M${c} 507 ${c + 5} 523Q${c + 6} 528 ${c + 13} 528H${e - 13}Q${e - 6} 528 ${e - 5} 523L${e} 507Z`} fill="url(#mk-tepsi)" />
          <path d={`M${a + 3} 469H${b - 3}Q${b + 2} 469 ${b + (e - b) * 0.1} 474L${e} 503Q${e + 1} 509 ${e - 6} 509H${c + 6}Q${c - 1} 509 ${c} 503L${a - (a - c) * 0.1} 474Q${a - 1} 469 ${a + 3} 469Z`} fill="#d2d6dc" />
          <path d={`M${a + 7} 475H${b - 7}L${e - 10} 503H${c + 10}Z`} fill="url(#mk-ic)" strokeWidth="1.800" />
        </g>
      ))}
      {/* sepete giden parçanın önünde kalan sepet kenarı resimdedir; parça sepete girince kaybolur */}
      {NESNE.map((n) => {
        const u = ucan === n.id, var_ = !toplanan.includes(n.id)
        const mx = 520 - n.x - n.w / 2, my = 332 - n.y, sx = 1124 - n.x - n.w / 2, sy = 566 - n.y
        const [, , c, e] = n.t
        const g = Math.max(74, n.ad.length * 9.6 + 18)
        const ex = (c + e) / 2
        return (
          <g key={n.id} {...(dugme ? { role: 'button', tabIndex: 0, 'aria-label': n.ad, onKeyDown: (ev: React.KeyboardEvent) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); dene(n) } } } : {})} onClick={() => dene(n)} className="cursor-pointer outline-none [&:focus-visible>.odak]:stroke-[#7b4ff0]">
            <rect className="odak" x={c - 2} y="420" width={e - c + 4} height="112" rx="16" fill="transparent" strokeWidth="4" />
            {var_ && !u && <ellipse cx={n.x + n.w / 2} cy={n.y + n.h - 2} rx={n.w * 0.44} ry="6" fill="#4a525e" opacity=".4" />}
            {var_ && (
              <motion.image href={`${P}${n.resim}`} x={n.x} y={n.y} width={n.w} height={n.h} initial={false} style={{ transformBox: 'fill-box' }}
                animate={u ? { x: [0, mx, mx, sx, sx], y: [0, my, my, sy - 90, sy], rotate: [0, -8, -8, 20, 40], scale: [1, 1, 1, 0.85, 0.5], opacity: [1, 1, 1, 1, 0] } : denenen === n.id ? { x: [0, -4, 4, -3, 3, 0], y: 0, rotate: 0, scale: 1, opacity: 1 } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                transition={u ? { duration: 2.05, times: [0, 0.23, 0.58, 0.86, 1], ease: 'easeInOut' } : { duration: 0.6 }} />
            )}
            <g className="max-[700px]:hidden ks:hidden"><rect x={ex - g / 2} y="504" width={g} height="27" rx="8" fill="#f4f8fc" stroke="#8fa3bd" strokeWidth="2" /><text x={ex} y="523" textAnchor="middle" fontSize="17" fontWeight="800" fill="#1f2833">{n.ad}</text></g>
            {cekmeyen.includes(n.id) && <g transform={`translate(${n.x + n.w + 2} ${n.y + 6})`}><circle r="14" fill="#fff" /><path d="M-7-7 7 7M7-7-7 7" stroke="#dc3a2a" strokeWidth="6" strokeLinecap="round" /></g>}
            {!var_ && <g transform={`translate(${(n.t[0] + n.t[1] + c + e) / 4} 487)`}><circle r="13" fill="#2f9e5c" stroke="#fff" strokeWidth="2.500" /><path d="M-6 1-1.500 5.500 6.500-4.500" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" /></g>}
          </g>
        )
      })}
      {/* denetim kutusu: sonuç listesi */}
      <g className="max-[700px]:hidden ks:hidden" fontWeight="800" fill="#26313d">
        <text x="322" y="632" fontSize="17.500" fontWeight="900">Mıknatısın Çektikleri:</text>
        <text x="322" y="657" fontSize="14.500" fill="#2a7d4c">{liste(toplanan).join(' • ') || 'Henüz yok'}</text>
        <text x="668" y="629" fontSize="16.500" fontWeight="900">Çekmedikleri:</text>
        <text fontSize="14.500" fill="#b93a2b">{[0, 2].map((i) => <tspan key={i} x="668" y={649 + i * 9.5}>{liste(cekmeyen).slice(i, i + 2).join(' • ') || (i === 0 ? 'Henüz yok' : '')}</tspan>)}</text>
        <text x="926" y="632" textAnchor="middle" fontSize="16.500" fontWeight="900">Metal</text><text x="926" y="661" textAnchor="middle" fontSize="27" fontWeight="900" fill="#2a7d4c">{toplanan.length}/4</text>
      </g>
      {/* sepetteki yeni parçalar */}
      {toplanan.map((id, i) => { const n = NESNE.find((x) => x.id === id)!; return <motion.image key={id} href={`${P}${n.resim}`} x={1070 + i * 25} y="570" width="38" height="34" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} preserveAspectRatio="xMidYMid meet" /> })}
    </g>
  )
}
