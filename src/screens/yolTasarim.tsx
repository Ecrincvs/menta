/**
 * DERS YOLU TASARIM PARÇALARI — ders yolu haritası, ada ve harf sayfaları ile serbest oyunların ortak görünümü.
 * Dil ana sayfayla aynıdır: sade gün batımı resmi, ders renginde çerçeveli kartlar, mor ana düğme.
 * Derinlik: kartın altında kalınlık, yumuşak gölge, üstte ışık; simgeler kaide üstünde durur.
 */
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { PaketEtiketi } from '../components/PaketUyarisi'
import { Obj } from '../components/ui/Obj'
import type { OyunTuru } from '../content/oyunTuru'

export const MOR = 'linear-gradient(180deg,#8348de,#6a33d0)'
/** rengin beyazla açılmış tonu (p: rengin yüzdesi) */
export const ton = (c: string, p: number) => `color-mix(in oklab, ${c} ${p}%, white)`

/** ders renginde, kalınlığı olan kart yüzeyi */
export const kartYuzeyi = (c: string, guclu = false) => ({
  background: `linear-gradient(170deg, #fff 0%, ${ton(c, 8)} 45%, ${ton(c, guclu ? 34 : 24)} 100%)`,
  border: `2.5px solid ${ton(c, guclu ? 85 : 48)}`,
  boxShadow: `inset 0 2px 0 #fff, 0 5px 0 ${ton(c, guclu ? 85 : 48)}, 0 14px 24px color-mix(in oklab, ${c} ${guclu ? 30 : 16}%, transparent)`,
})
export const KILIT_YUZEYI = {
  background: 'linear-gradient(170deg,#fff 0%,#f6f2ff 50%,#ece5fc 100%)',
  border: '2.5px solid #dccff5',
  boxShadow: 'inset 0 2px 0 #fff, 0 5px 0 #d3c5f2, 0 12px 20px rgba(70,50,140,0.10)',
}

/** Sayfa zemini: proje sahibinin resmi (docs/reference/yol-zemin.jpeg); dik ekranda taş yollu dilimi */
export function YolZemin() {
  return (
    <picture className="absolute inset-0 overflow-hidden bg-[#a9c878]" aria-hidden>
      <source media="(max-aspect-ratio: 1/1)" srcSet="/assets/art/yol/zemin-dik.webp" />
      <img src="/assets/art/yol/zemin.webp" alt="" draggable={false} className="h-full w-full object-cover object-bottom" />
    </picture>
  )
}

/** kaydırılan alan: başlığın altında kartlar sertçe kesilmez, yumuşakça kaybolur */
export const KAYAN = {
  maskImage: 'linear-gradient(180deg, transparent 0, #000 16px)',
  WebkitMaskImage: 'linear-gradient(180deg, transparent 0, #000 16px)',
}

export function Yildizlar({ n, size = 18 }: { n: number; size?: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} yıldız`}>
      {[1, 2, 3].map((s) => (
        <svg key={s} viewBox="0 0 24 24" width={size} height={size} aria-hidden>
          <path d="M12 1.5 L14.9 8.6 L22.5 9.2 L16.7 14.1 L18.5 21.6 L12 17.6 L5.5 21.6 L7.3 14.1 L1.5 9.2 L9.1 8.6 Z" fill={s <= n ? '#ffd23f' : '#fff'} stroke={s <= n ? '#e8a40c' : '#cdbff0'} strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      ))}
    </span>
  )
}

export function Cubuk({ oran, renk, h = 14 }: { oran: number; renk: string; h?: number }) {
  return (
    <span className="block min-w-0 flex-1 overflow-hidden rounded-full bg-[#e6defb] shadow-[inset_0_2px_3px_rgba(70,50,140,0.18)]" style={{ height: h }}>
      <motion.span className="block h-full rounded-full" style={{ background: `linear-gradient(180deg, ${ton(renk, 62)}, ${renk} 55%)`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65)' }} initial={{ width: 0 }} animate={{ width: `${oran * 100}%` }} transition={{ duration: 0.8, delay: 0.2 }} />
    </span>
  )
}

export const Ok = () => (
  <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em] shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

/** Parlak, kaideli ada: haritadaki durak ve ada sayfasının büyük simgesi */
export function AdaDiski({ renk, koyu, icon, no, boy, bitti = false, kare = false, children }: { renk: string; koyu: string; icon?: string; no?: number; boy: string; bitti?: boolean; kare?: boolean; children?: ReactNode }) {
  const r = kare ? '28%' : '50%'
  return (
    <span className="relative block shrink-0" style={{ width: boy, height: boy }}>
      <span className="absolute inset-x-[4%] -bottom-[17%] h-[30%] rounded-[50%] bg-[rgba(50,30,110,0.28)] blur-[7px]" />
      <span className="absolute inset-0 translate-y-[9%]" style={{ borderRadius: r, background: `linear-gradient(180deg, ${koyu}, color-mix(in oklab, ${koyu} 78%, black))` }} />
      <span className="absolute inset-0 border-[clamp(4px,0.5vw,6px)] border-white" style={{ borderRadius: r, background: `radial-gradient(circle at 35% 22%, ${ton(renk, 35)} 0%, ${renk} 52%, ${koyu} 115%)`, boxShadow: `inset 0 -8px 14px color-mix(in oklab, ${koyu} 60%, transparent)${bitti ? ', 0 0 0 5px #ffd23f' : ''}` }} />
      <span className="absolute left-[17%] top-[10%] h-[20%] w-[46%] -rotate-12 rounded-[50%] bg-white/45 blur-[2px]" />
      <span className="absolute inset-0 grid place-items-center text-white">{icon ? <Obj name={icon} size="58%" /> : children}</span>
      {no !== undefined && (
        <span className="mk-display absolute -left-[5%] -top-[5%] grid h-[clamp(28px,34%,40px)] w-[clamp(28px,34%,40px)] place-items-center rounded-full border-[3px] border-white text-[clamp(15px,1.5vw,19px)] leading-none text-white shadow-[0_3px_6px_rgba(50,30,110,0.3)]" style={{ background: koyu }}>{no}</span>
      )}
      {bitti && <Onay className="absolute -bottom-[4%] -right-[4%]" />}
    </span>
  )
}

const Onay = ({ className = '' }: { className?: string }) => (
  <span className={`grid h-8 w-8 place-items-center rounded-full border-[3px] border-white bg-[linear-gradient(180deg,#76d650,#4bab29)] text-white shadow-[0_3px_6px_rgba(50,90,20,0.35)] ${className}`}>
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 13l5 5L19 7" /></svg>
  </span>
)

/** Bir etkinliğin kartı */
export function EtkinlikKarti({ no, baslik, icon, renk, koyu, yildiz, bitti, sirada, kilit, ucretli, onClick }: { no: number; baslik: string; icon: string; renk: string; koyu: string; yildiz: number; bitti: boolean; sirada: boolean; kilit: boolean; ucretli: boolean; onClick: () => void }) {
  return (
    <motion.button
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: Math.min(0.03 * no, 0.5), type: 'spring', stiffness: 260, damping: 22 }}
      whileHover={!kilit ? { y: -5 } : {}}
      whileTap={!kilit ? { scale: 0.97, y: 3 } : {}}
      onClick={onClick}
      aria-label={`${no}. ${baslik}${ucretli ? ', Menta Plus ile açılır' : kilit ? ', kilitli' : bitti ? `, ${yildiz} yıldız` : ''}`}
      className="relative flex min-h-[clamp(164px,17vw,196px)] flex-col items-center gap-1.5 rounded-[26px] px-3 pb-3.5 pt-4 text-center"
      style={kilit ? KILIT_YUZEYI : kartYuzeyi(renk, sirada)}
    >
      {sirada && <motion.span className="pointer-events-none absolute -inset-[2.5px] rounded-[26px]" animate={{ boxShadow: [`0 0 0 0 color-mix(in oklab, ${renk} 45%, transparent)`, '0 0 0 14px transparent'] }} transition={{ duration: 1.6, repeat: Infinity }} />}
      <span className="mk-display absolute left-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full border-[2.5px] border-white text-[16px] leading-none text-white shadow-[0_3px_6px_rgba(50,30,110,0.22)]" style={{ background: kilit ? 'linear-gradient(180deg,#b9abe0,#9c8bcd)' : `linear-gradient(180deg,${renk},${koyu})` }}>{no}</span>
      {bitti && <Onay className="absolute right-2.5 top-2.5" />}
      {kilit && !ucretli && <span className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full bg-white shadow-[0_3px_8px_rgba(70,50,140,0.2)]"><Obj name="lock" size={20} shadow={false} /></span>}
      {/* simge: ışıklı yuva + yerdeki gölge. Kilitlide tek filtre (telefonda iç içe filtre görseli kaybediyordu) */}
      <span className="relative mt-1 grid h-[clamp(70px,7vw,88px)] w-[clamp(84px,8.4vw,106px)] place-items-center">
        <span className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(closest-side, #fff 30%, ${kilit ? '#e9e0fd' : ton(renk, 26)} 75%, transparent)` }} />
        <span className="absolute bottom-[3%] h-[13%] w-[56%] rounded-[50%] bg-[rgba(50,30,110,0.20)] blur-[3px]" />
        <Obj name={icon} size={'clamp(50px,5.2vw,64px)'} shadow={false} gri={kilit} className="relative" style={kilit ? { filter: 'saturate(0.45)', opacity: 0.72 } : undefined} />
      </span>
      <span className={`mk-display flex flex-1 max-w-full items-center text-[clamp(16px,1.45vw,19px)] leading-tight [overflow-wrap:anywhere] ${kilit ? 'text-[#5d5688]' : ''}`}>{baslik}</span>
      {ucretli ? <PaketEtiketi /> : kilit ? null : sirada ? (
        <span className="mk-display flex min-h-[34px] items-center gap-1.5 rounded-full px-4 text-[15px] leading-none text-white" style={{ background: MOR, boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,0.35), 0 3px 0 #4f22a8' }}>{yildiz ? 'Oyna' : 'Başla'} <Ok /></span>
      ) : (
        <span className="rounded-full bg-white/90 px-2.5 py-1 shadow-[0_2px_5px_rgba(70,50,140,0.12)]"><Yildizlar n={yildiz} size={20} /></span>
      )}
    </motion.button>
  )
}

/** oyun türünün kendi sahnesi (ada sonu oyunlarının görselleri) */
const SAHNE: Partial<Record<OyunTuru, [string, string?]>> = {
  kosu: ['oyun/kosu-sahne', 'oyun/kosu-kasif'],
  kanat: ['oyun/kanat-sahne', 'oyun/kus'],
  zipla: ['zipla/manzara'],
  firlat: ['oyun/firlat-sahne', 'oyun/kasif-sapan'],
  labirent: ['oyun/lab-zemin', 'oyun/lab-kapi-b'],
  solucan: ['yilan/orman'],
}

/** Ada sonu oyununun kartı: solda oyunun gerçek sahnesi */
export function OyunKarti({ baslik, etiket, aciklama, icon, tur, yildiz, ucretli, onClick, sira = 0 }: { baslik: string; etiket: string; aciklama?: string; icon: string; tur?: OyunTuru | null; yildiz: number; ucretli: boolean; onClick: () => void; sira?: number }) {
  const [sahne, kisi] = (tur && SAHNE[tur]) || []
  return (
    <motion.button
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: Math.min(0.03 * sira, 0.5), type: 'spring', stiffness: 260, damping: 22 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98, y: 3 }}
      onClick={onClick}
      aria-label={`${etiket}: ${baslik}${aciklama ? ', ' + aciklama : ''}${ucretli ? ', Menta Plus ile açılır' : ''}`}
      className="relative col-span-2 flex min-h-[clamp(150px,17vw,196px)] overflow-hidden rounded-[26px] text-left"
      style={{ background: 'linear-gradient(160deg,#fffaf0,#fff0c9 55%,#ffdf8f)', border: '2.5px solid #f0c25a', boxShadow: 'inset 0 2px 0 #fff, 0 5px 0 #e3ad3c, 0 16px 26px rgba(200,140,30,0.24)' }}
    >
      <span className="relative w-[clamp(112px,38%,250px)] shrink-0 overflow-hidden border-r-[2.5px] border-[#f0c25a]" style={{ background: 'linear-gradient(180deg,#8f6df0,#6a33d0)' }}>
        {sahne && <img src={`/assets/art/${sahne}.webp`} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" />}
        {!sahne && <span className="absolute inset-0 bg-[repeating-conic-gradient(rgba(255,255,255,0.14)_0deg_14deg,transparent_14deg_28deg)]" />}
        <span className="absolute inset-0 shadow-[inset_-14px_0_22px_-10px_rgba(60,30,0,0.35)]" />
        <span className="absolute inset-0 grid place-items-center">
          {kisi ? <img src={`/assets/art/${kisi}.webp`} alt="" loading="lazy" draggable={false} className="h-[68%] w-[72%] object-contain drop-shadow-[0_7px_6px_rgba(40,20,0,0.35)]" /> : <span className="grid h-[clamp(70px,8vw,96px)] w-[clamp(70px,8vw,96px)] place-items-center rounded-full border-4 border-white bg-white/85 shadow-[0_7px_14px_rgba(40,20,0,0.3)]"><Obj name={icon} size="68%" shadow={false} /></span>}
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col items-start justify-center gap-1 p-[clamp(12px,1.4vw,20px)]">
        <span className="rounded-full bg-[linear-gradient(180deg,#ffae45,#f28416)] px-3 py-1 text-[12px] font-black uppercase leading-tight tracking-wide text-white shadow-[0_2px_0_#c9650a]">{etiket}</span>
        <span className="mk-display text-[clamp(19px,2.1vw,27px)] leading-tight [overflow-wrap:anywhere]">{baslik}</span>
        {aciklama && <span className="text-[clamp(13px,1.15vw,15px)] font-extrabold leading-snug text-[#75552a]">{aciklama}</span>}
        <span className="mt-1 flex flex-wrap items-center gap-2">
          {ucretli ? <PaketEtiketi /> : <><span className="mk-display flex min-h-[34px] items-center gap-1.5 rounded-full px-4 text-[15px] leading-none text-white" style={{ background: MOR, boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,0.35), 0 3px 0 #4f22a8' }}>Oyna <Ok /></span><Yildizlar n={yildiz} size={20} /></>}
        </span>
      </span>
    </motion.button>
  )
}
