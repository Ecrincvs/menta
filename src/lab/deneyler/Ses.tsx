/**
 * 14. DENEY — Sesin Kaynağı ve Yayılması (referans: docs/reference/lab-14-ses.jpg)
 * Diyapazona vurulur (titreşim); ses katıda, sıvıda, gazda dinlenir; fanusun havası boşalınca zil duyulmaz.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Sınıf ve araçlar scripts/art/lab-14-ses.py ile kesilir; dalgalar, top, tokmak ve hareketler burada çizilir.
 */
import { motion } from 'framer-motion'
import { useState, useSyncExternalStore } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'
import { SahneAlti } from './SahneAlti'

const P = '/assets/art/lab/14/'
type Arac = 'diyapazon' | 'davul' | 'telefon' | 'masa' | 'tas' | 'fanus'
const KARTLAR = { x: 62, y: 624, w: 1128, h: 54 }
/** düğmeler; adim: o araç hangi adımı bitirir */
const DUGME: { id: Arac; ad: string; ikon: string; adim?: number }[] = [
  { id: 'diyapazon', ad: 'Diyapazona Vur!', ikon: 'bell', adim: 0 },
  { id: 'davul', ad: 'Davula Vur!', ikon: 'drum' },
  { id: 'masa', ad: 'Masayı Dinle!', ikon: 'wood', adim: 1 },
  { id: 'tas', ad: 'Taşları Vur!', ikon: 'droplet', adim: 2 },
  { id: 'fanus', ad: 'Fanusu Boşalt!', ikon: 'cloud', adim: 3 },
]
const SURE: Record<Arac, number> = { diyapazon: 1900, davul: 1300, telefon: 1600, masa: 1500, tas: 1600, fanus: 3600 }
const SONUC: Record<Arac, string> = {
  diyapazon: 'Diyapazon titredi, ses çıktı! Sesin kaynağı titreşimdir.',
  davul: 'Davulun derisi titredi, üstündeki pirinçler zıpladı!',
  telefon: 'Ses gergin ipte titreşerek öbür kutuya gitti!',
  masa: 'Ses masanın içinde yayıldı. Ses en hızlı katılarda yayılır.',
  tas: 'Taşların sesi suyun içinden kulağa geldi. Ses sıvıda da yayılır.',
  fanus: 'Hava boşaldı, zil çalıyor ama duyulmuyor! Ses havada yayılır, havasız yerde yayılamaz.',
}
/** dik telefonda iki bölüm alt alta durur */
const DIK_TELEFON = '(max-width: 699px) and (orientation: portrait)'
const dikDinle = (f: () => void) => { const m = window.matchMedia(DIK_TELEFON); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }
const dikMi = () => window.matchMedia(DIK_TELEFON).matches
/** alt alta iki kutu: oran = alanın boyu / eni. Yer varsa alttaki yazılar da görünür, yer azsa kutular birlikte küçülür */
function kutular(oran: number) {
  const sag = oran >= 1.27 ? 0.543 : 0.443
  const sol = Math.min(0.82, Math.max(0.7, oran - sag))
  const en = `${Math.min(1, oran / (sol + sag)) * 100}%`
  return [
    { ad: 'Sesin kaynağı', en, vb: [30, 512 - 423 * sol, 423, 423 * sol], araclar: ['diyapazon', 'davul'] },
    { ad: 'Sesin yayılması', en, vb: [479, 180, 741, 741 * sag], araclar: ['telefon', 'masa', 'tas', 'fanus'] },
  ]
}

export function SesDeneyi(p: YeniDeneyProps) {
  const [calan, setCalan] = useState<Arac | null>(null)
  const [havasiz, setHavasiz] = useState(false)
  const sonra = useSonra()
  const altAlta = useSyncExternalStore(dikDinle, dikMi)
  const kadraj = useKadraj({ w: 1600, h: 816 }, { x: 26, y: 98, w: 1200, h: 520 }, true, 1200)
  const bitti = p.adim >= 4

  const cal = (a: Arac) => {
    if (calan) return
    const sira = DUGME.find((d) => d.id === a)?.adim
    if (sira !== undefined && sira > p.adim) return p.soyle(istek)
    setCalan(a)
    if (a === 'fanus') {
      const bosalt = !havasiz
      labSes(bosalt ? 'zilKisilir' : 'zil')
      setHavasiz(bosalt)
      sonra(bosalt ? SURE.fanus : 1500, () => { setCalan(null); p.soyle(bosalt ? SONUC.fanus : 'Hava geri geldi, zili yeniden duyuyoruz!'); if (p.adim === 3 && bosalt) p.bitir(3) })
      return
    }
    labSes(a === 'telefon' ? 'alo' : a)
    sonra(SURE[a], () => {
      setCalan(null)
      p.soyle(SONUC[a])
      if (sira === p.adim) p.bitir(sira)
    })
  }
  const istek = ['Diyapazona vuralım. Ses nasıl oluşuyor?', 'Masaya vurup dinleyelim. Ses katıda yayılır mı?', 'Sudaki taşları birbirine vur. Sesi duyar mıyız?', 'Fanusun havasını boşaltalım. Zilin sesi duyulacak mı?', 'Harika! Ses katıda, sıvıda ve gazda yayılır.'][Math.min(p.adim, 4)]
  const dokun: [Arac, string, number, number, number, number][] = [['diyapazon', 'Diyapazon', 46, 212, 206, 290], ['davul', 'Davul', 258, 326, 184, 180], ['telefon', 'İpli telefon', 484, 226, 300, 90], ['masa', 'Masa', 574, 400, 154, 116], ['tas', 'Sudaki taşlar', 730, 330, 224, 174], ['fanus', 'Cam fanus', 980, 270, 226, 236]]

  const alan = ([a, ad, x, y, w, h]: (typeof dokun)[number]) => {
    const sira = !calan && DUGME.find((d) => d.id === a)?.adim === p.adim
    return (
      <g key={a} role="button" tabIndex={0} aria-label={ad} onClick={() => cal(a)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cal(a) } }} className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[#7b4ff0]">
        <rect x={x} y={y} width={w} height={h} rx="22" fill="transparent" strokeWidth="5" />
        {sira && <motion.rect x={x} y={y} width={w} height={h} rx="22" fill="none" stroke="#ff9d2e" strokeWidth="5" strokeDasharray="14 10" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }} />}
      </g>
    )
  }

  return (
    <div className="lab-dik [--tepsi:21vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className={`relative order-3 min-h-[150px] w-full flex-1 ${altAlta ? 'max-h-[134vw]' : 'max-h-[70vw] overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b]'} pc:absolute pc:inset-0 pc:max-h-none pc:min-h-0 pc:rounded-none pc:border-0 ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+168px)] ks:right-[calc(1.700%+min(168px,21%)+6px)] ks:top-[4%] ks:max-h-none ks:min-h-0 ks:w-auto ks:rounded-[16px]`}>
        {altAlta ? <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">{kutular((kadraj.kutu.h - 8) / kadraj.kutu.w).map((k) => (
          <svg key={k.ad} viewBox={k.vb.join(' ')} role="group" aria-label={k.ad} className="block shrink-0 select-none rounded-[18px] border-[3px] border-[#f0c39b]" style={{ width: k.en, aspectRatio: `${k.vb[2]} / ${k.vb[3]}` }} fontFamily="Nunito, sans-serif">
            <image href={`${P}sinif.webp`} width="1600" height="816" />
            <Hareket calan={calan} havasiz={havasiz} />
            {dokun.filter(([a]) => k.araclar.includes(a)).map(alan)}
          </svg>
        ))}</div> : <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Sınıf masasında ses araçları. Fanusun havası ${havasiz ? 'boş' : 'dolu'}`} className="absolute inset-0 h-full w-full select-none" fontFamily="Nunito, sans-serif">
          <image href={`${P}sinif.webp`} width="1600" height="816" />
          <SahneAlti resim={`${P}sinif.webp`} h={816} uzat={kadraj.uzat} />
          <Hareket calan={calan} havasiz={havasiz} />
          {dokun.map(alan)}
        </svg>}
      </div>

      {/* düğmeler: geniş ekranda masanın önünde, telefonda altta, yatay telefonda solda */}
      <div data-yan className={`${bitti ? 'kp:hidden' : ''} relative z-20 order-4 grid grid-cols-6 gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:h-[max(var(--h),50px)] pc:w-[var(--w)] pc:grid-cols-[1.080fr_.880fr_1fr_.950fr_1.050fr] pc:gap-[1.400%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[162px] ks:grid-cols-1 ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5`} style={kadraj.sigan(KARTLAR)}>
        {DUGME.map((d, i) => {
          const sira = d.adim === p.adim && !calan
          const ad = d.id === 'fanus' && havasiz ? 'Hava Ver!' : d.ad
          return (
            <button key={d.id} onClick={() => cal(d.id)} aria-label={ad} aria-disabled={!!calan} className={`flex min-h-[50px] min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[14px] border-[3px] bg-[#fffaf0] px-1.5 text-[clamp(13px,2.200vw,20px)] font-extrabold text-[#3a2413] shadow-[0_4px_10px_rgba(70,35,10,0.3)] active:scale-95 pc:col-span-1 pc:min-h-0 pc:text-[clamp(13px,1.120vw,23px)] ks:col-span-1 ks:min-h-0 ks:justify-start ks:px-2 ks:text-[13px] ${i < 2 ? 'col-span-3' : 'col-span-2 max-[480px]:flex-col max-[480px]:gap-0'} ${calan === d.id ? 'border-[#f08a1c] bg-[#ffeccb]' : sira ? 'border-[#ff9d2e] ring-4 ring-[#ff9d2e]/40' : 'border-[#e6b98a]'}`}>
              {ad}<Obj name={d.ikon} size={22} shadow={false} />
            </button>
          )
        })}
      </div>

      <Rehber
        metin={p.mesaj?.metin ?? istek}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[{ baslik: 'DENEY ADIMLARI', renk: '#8a4310', maddeler: [[p.adim > 0, 'Ses kaynağı: Diyapazona vur'], [p.adim > 1, 'Katıda yayılma: Masayı dinle'], [p.adim > 2, 'Sıvıda yayılma: Suda taşları vur'], [p.adim > 3, 'Gazda yayılma: Fanustaki zili dinle']] }]}
        alt={`${Math.min(p.adim, 4)}/4 adım bitti`}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} z-20 order-5 items-center justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[calc(4%+7px)] ks:left-[calc(1.200%+174px)] ks:right-[calc(1.700%+min(168px,21%)+12px)]`} style={kadraj.sigan(KARTLAR)}>
        <AnaDugme nabiz onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
      </div>
    </div>
  )
}

/** kaynağın iki yanındaki yay biçimli ses dalgaları */
function Dalga({ x, y, r, adet = 3, ac, yon = 'iki', renk = '#c98a56', kalin = 4, sonsuz = true }: { x: number; y: number; r: number; adet?: number; ac: boolean; yon?: 'iki' | 'sol' | 'sag'; renk?: string; kalin?: number; sonsuz?: boolean }) {
  const yay = (R: number, s: number) => `M${x + s * R * 0.72} ${y - R * 0.7}A${R} ${R} 0 0 ${s > 0 ? 1 : 0} ${x + s * R * 0.72} ${y + R * 0.7}`
  return (
    <g fill="none" stroke={renk} strokeWidth={kalin} strokeLinecap="round">
      {Array.from({ length: adet }, (_, i) => (yon === 'sol' ? [-1] : yon === 'sag' ? [1] : [-1, 1]).map((s) => (
        <motion.path key={`${i}${s}`} d={yay(r + i * r * 0.32, s)} initial={false} animate={ac ? { opacity: [0.1, 1, 0.1] } : { opacity: 0.22 - i * 0.05 }} transition={ac ? { duration: 0.55, repeat: sonsuz ? Infinity : 2, delay: i * 0.14 } : { duration: 0.4 }} />
      )))}
    </g>
  )
}

const titre = (ac: boolean, g = 2) => ({ animate: { x: ac ? [0, g, -g, 0] : 0 }, transition: ac ? { duration: 0.09, repeat: Infinity } : { duration: 0.2 } })
function Hareket({ calan, havasiz }: { calan: Arac | null; havasiz: boolean }) {
  const d = calan === 'diyapazon', v = calan === 'davul', tel = calan === 'telefon', m = calan === 'masa', t = calan === 'tas', f = calan === 'fanus'
  return (
    <g>
      <defs><radialGradient id="ss-top" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#f0ece6" /><stop offset="1" stopColor="#b9b2aa" /></radialGradient></defs>
      {/* diyapazon: dalgalar, zıplayan top, vuran tokmak */}
      <Dalga x={168} y={296} r={62} ac={d} />
      <motion.g initial={false} animate={d ? { rotate: [0, -20, 0, -13, 0, -8, 0] } : { rotate: 0 }} transition={{ duration: 1.6, delay: d ? 0.2 : 0 }} style={{ transformBox: 'view-box', originX: '206px', originY: '196px' }}>
        <path d="M206 206V286" stroke="#cbb9a4" strokeWidth="1.800" /><circle cx="207" cy="300" r="16" fill="url(#ss-top)" stroke="#8d857c" strokeWidth="2" />
      </motion.g>
      <motion.image href={`${P}tokmak.webp`} x="49" y="322" width="89" height="103" initial={false} animate={d ? { rotate: [0, -16, 12, 0] } : { rotate: 0 }} transition={{ duration: 0.5, times: [0, 0.35, 0.6, 1] }} style={{ transformBox: 'view-box', originX: '54px', originY: '422px' }} />
      {/* davul: pirinçler zıplar */}
      <Dalga x={350} y={410} r={92} adet={2} ac={v} />
      {v && Array.from({ length: 14 }, (_, i) => <motion.ellipse key={i} cx={296 + ((i * 37) % 108)} rx="4.500" ry="2.400" fill="#f6e3b4" stroke="#c09a55" strokeWidth="1" animate={{ cy: [406, 356 - (i % 5) * 9, 406], rotate: [0, 160] }} transition={{ duration: 0.45, repeat: 2, delay: (i % 4) * 0.05 }} />)}
      {/* ipli telefon: titreşim ipte ilerler */}
      {tel ? <motion.path d="M572 268H694" stroke="#a9692c" strokeWidth="3" fill="none" animate={{ d: ['M572 268Q592 258 612 268T653 268 694 268', 'M572 268Q592 278 612 268T653 268 694 268', 'M572 268Q592 258 612 268T653 268 694 268'] }} transition={{ duration: 0.16, repeat: Infinity }} /> : null}
      <g fill="none" stroke="#dba57a" strokeWidth="3" strokeLinecap="round">{[250, 288].map((y) => <motion.path key={y} d={`M604 ${y}q12-9 24 0t24 0 16-3`} initial={false} animate={tel ? { opacity: [0.2, 1, 0.2] } : { opacity: 0.55 }} transition={{ duration: 0.4, repeat: tel ? Infinity : 0 }} />)}</g>
      {/* masa: ses tahtada yayılır */}
      {m && <g fill="none" stroke="#a35a1f" strokeWidth="4">{[0, 1, 2, 3].map((i) => <motion.ellipse key={i} cx="615" cy="490" animate={{ rx: [8, 120], ry: [2, 22], opacity: [0.95, 0] }} transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.27 }} />)}</g>}
      <g stroke="#9a6433" strokeWidth="3" strokeLinecap="round">{[[604, 486, 584, 478], [602, 494, 582, 498], [608, 501, 598, 514], [618, 502, 620, 516]].map(([a, b, c, e]) => <motion.path key={c} d={`M${a} ${b}L${c} ${e}`} initial={false} animate={m ? { opacity: [0, 1, 0] } : { opacity: 0.8 }} transition={{ duration: 0.32, repeat: m ? Infinity : 0 }} />)}</g>
      {/* su: dalgalar taşlardan kulağa gider */}
      {t && <><g fill="none" stroke="#fff" strokeWidth="4">{[0, 1, 2, 3].map((i) => <motion.circle key={i} cx="840" cy="440" animate={{ r: [10, 84], opacity: [0.95, 0] }} transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.27 }} />)}</g><Dalga x={950} y={266} r={30} yon="sag" ac adet={2} renk="#e08a3c" /></>}
      {t && <motion.circle r="7" fill="#ffb13c" stroke="#fff" strokeWidth="2.500" animate={{ cx: [856, 904, 904, 906, 930], cy: [440, 398, 350, 290, 268], opacity: [0, 1, 1, 1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} />}
      {/* fanus: hava boşaldıkça dalgalar söner, zil çalmayı sürdürür */}
      <motion.g initial={false} animate={{ opacity: havasiz ? 0 : 1 }} transition={{ duration: havasiz ? 3 : 0.6 }}><Dalga x={1061} y={388} r={38} ac={f || !havasiz} adet={2} renk="#d38b4a" /></motion.g>
      <g fill="#8fc7e8">{Array.from({ length: 16 }, (_, i) => <motion.circle key={i} cx={1010 + ((i * 29) % 104)} cy={318 + ((i * 47) % 150)} r="3.200" initial={false} animate={havasiz ? { cx: 1118, cy: 462, opacity: 0 } : { cx: 1010 + ((i * 29) % 104), cy: 318 + ((i * 47) % 150), opacity: 0.75 }} transition={{ duration: 1.2, delay: havasiz ? i * 0.12 : i * 0.03 }} />)}</g>
      <motion.g initial={false} {...titre(f, 2.5)}><path d="M1088 414 1097 404" stroke="#8f98a5" strokeWidth="3.500" strokeLinecap="round" /><circle cx="1098" cy="402" r="4.500" fill="#d5dbe3" stroke="#6b7484" strokeWidth="1.500" /></motion.g>
      <g className="max-[700px]:hidden ks:hidden"><rect x="1016" y="478" width="90" height="25" rx="9" fill={havasiz ? '#e8503a' : '#2f9e63'} /><text x="1061" y="496" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">{havasiz ? 'Hava yok' : 'Hava var'}</text></g>
    </g>
  )
}
