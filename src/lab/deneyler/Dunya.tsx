/**
 * 20. DENEY — Dünya'nın Dönme ve Dolanma Hareketleri (referans: docs/reference/lab-20-dunya.jpg)
 * Dünya kendi ekseninde döner (gece-gündüz), Güneş'in çevresinde dolanır (mevsimler); zaman kaydırılarak dört mevsim gezilir, süreler karşılaştırılır.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Uzay, Ay ve 48 karelik Dünya scripts/art/lab-20-dunya.py ile hazırlanır; yörünge, gölge ve etiketler burada çizilir.
 * Eksen sağa eğiktir: Dünya soldayken kuzey yarım küre Güneş'e dönüktür (yaz), sağdayken kıştır.
 */
import { animate, motion, useMotionValue, useMotionValueEvent, type MotionValue } from 'framer-motion'
import { memo, useEffect, useReducer, useRef, useState } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'

const P = '/assets/art/lab/20/'
const RAD = Math.PI / 180
const YOR = { x: 800, y: 380, rx: 399, ry: 183 }
const YAKIN = { x: 416, y: 470 }
const KARTLAR = { x: 250, y: 616, w: 960, h: 80 }
/** 0. gün 21 Haziran'dır; her mevsim yörüngenin dörtte biridir */
const MEVSIM = [
  { ad: 'Yaz', ikon: 'sun', renk: '#ffc24a', x: 607, y: 544, tx: 560, ty: 590, soz: 'Yaz: Türkiye’nin bulunduğu yarım küre Güneş’e dönük. Havalar sıcak!' },
  { ad: 'Sonbahar', ikon: 'leaf', renk: '#ff8a4c', x: 1089, y: 509, tx: 1150, ty: 552, soz: 'Sonbahar: Günler kısalmaya, havalar serinlemeye başlar.' },
  { ad: 'Kış', ikon: 'snowflake', renk: '#8fd0ff', x: 1056, y: 240, tx: 1092, ty: 216, soz: 'Kış: Bizim yarım küremiz Güneş’ten öteye eğik. Havalar soğuk!' },
  { ad: 'İlkbahar', ikon: 'cherryblossom', renk: '#7ee07a', x: 543, y: 240, tx: 500, ty: 216, soz: 'İlkbahar: Günler uzar, havalar ısınmaya başlar.' },
]
const mevsimNo = (g: number) => Math.min(3, Math.floor(((g % 365) / 365) * 4))
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
const tarih = (g: number) => { const t = new Date(Date.UTC(2025, 5, 21 + Math.round(g))); return `${t.getUTCDate()} ${AY[t.getUTCMonth()]}` }
/** Türkiye'de saat: deney sabah 9'da başlar */
const yerel = (s: number) => (9 + s) % 24
const gunduzMu = (s: number) => yerel(s) >= 6 && yerel(s) < 18

export function DunyaDeneyi(p: YeniDeneyProps) {
  const saat = useMotionValue(0), gun = useMotionValue(0), boy = useMotionValue(1)
  const [suren, setSuren] = useState<'don' | 'dolan' | null>(null)
  const [gorulen, setGorulen] = useState<number[]>([])
  const [kart, setKart] = useState(false)
  const suanki = useRef<{ stop: () => void }[]>([])
  useEffect(() => () => suanki.current.forEach((a) => a.stop()), [])
  const kadraj = useKadraj({ w: 1600, h: 816 }, { x: 170, y: 100, w: 1110, h: 560 }, true, 1190)
  const bitti = p.adim >= 4

  const don = () => {
    if (suren) return
    setSuren('don'); setKart(false); labSes('tiktak')
    p.soyle('Dünya batıdan doğuya dönüyor. Türkiye’yi izle: gündüz mü, gece mi?')
    const s = Math.round(saat.get() / 24) * 24
    saat.set(s)
    suanki.current = [animate(boy, 1, { duration: 0.6 }), animate(saat, s + 24, { duration: 7, ease: 'linear', delay: 0.3, onComplete: () => { setSuren(null); labSes('ding'); p.soyle('24 saat geçti: bir gece ve bir gündüz yaşandı!'); p.bitir(0) } })]
  }
  const dolan = () => {
    if (suren) return
    if (p.adim < 1) return p.soyle('Önce “Dünya’yı Döndür!” düğmesine dokun.')
    setSuren('dolan'); setKart(false); labSes('buyu')
    p.soyle('Dünya hem dönüyor hem Güneş’in çevresinde dolanıyor!')
    gun.set(0)
    suanki.current = [animate(boy, 0, { duration: 1 }), animate(saat, saat.get() + 24 * 9, { duration: 10, ease: 'linear' }), animate(gun, 365, { duration: 9, ease: 'linear', delay: 1, onComplete: () => { gun.set(0); setSuren(null); labSes('ding'); p.soyle('365 gün 6 saat geçti: bir yıl tamamlandı!'); p.bitir(1) } })]
  }
  const ilerlet = (g: number) => {
    if (suren) return
    if (p.adim < 2) return p.soyle(p.adim < 1 ? 'Önce Dünya’yı döndür.' : 'Önce “Yörüngede Dolan!” düğmesine dokun.')
    if (boy.get() > 0) boy.set(0)
    setKart(false)
    const m = mevsimNo(g), eski = mevsimNo(gun.get())
    gun.set(g)
    if (m !== eski || !gorulen.length) { labSes('pop'); p.soyle(MEVSIM[m].soz) }
    if (gorulen.includes(m)) return
    const l = [...gorulen, m]
    setGorulen(l)
    if (l.length === 4) p.bitir(2)
  }
  const karsilastir = () => {
    if (suren) return
    if (p.adim < 3) return p.soyle(istek)
    labSes('ding'); setKart(true); p.soyle('Dönme 24 saat sürer, gece ile gündüz oluşur. Dolanma 365 gün 6 saat sürer, mevsimler oluşur.'); p.bitir(3)
  }
  const kalan = MEVSIM.filter((_, i) => !gorulen.includes(i)).map((m) => m.ad)
  const istek = ['“Dünya’yı Döndür!” düğmesine dokun. Gece ve gündüzü izle!', 'Şimdi “Yörüngede Dolan!” düğmesine dokun.', gorulen.length ? `Zamanı ilerlet. Kalan: ${kalan.join(', ')}.` : '“Zamanı İlerlet” ile dört mevsimi gez!', '“Süreleri Karşılaştır!” ile iki hareketi karşılaştır.', 'Harika! Dünya hem döner hem dolanır.'][Math.min(p.adim, 4)]
  const dugme = (n: boolean) => `min-h-[46px] min-w-0 rounded-[14px] border-b-[4px] border-[#b9661a] bg-gradient-to-b from-[#ffc45c] to-[#f79a2c] px-1.5 text-[clamp(13.500px,3.500vw,18px)] font-extrabold leading-[1.100] text-[#4a2208] active:scale-95 pc:min-h-0 pc:text-[clamp(13.500px,1.120vw,23px)] ks:min-h-0 ks:flex-1 ks:text-[13px] ${n ? 'ring-4 ring-[#ffe08a]' : ''}`

  return (
    <div className="lab-dik [--tepsi:31vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[66vw] min-h-[150px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#46638c] pc:absolute pc:inset-0 pc:max-h-none pc:min-h-0 pc:rounded-none pc:border-0 ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+210px)] ks:right-[calc(1.700%+min(168px,21%)+6px)] ks:top-[4%] ks:max-h-none ks:min-h-0 ks:w-auto ks:rounded-[16px]">
        <Zemin viewBox={kadraj.viewBox} uzat={kadraj.uzat} />
        <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label="Uzay: ortada Güneş, çevresindeki yörüngede Dünya ve Ay" className="absolute inset-0 h-full w-full select-none [will-change:transform]" fontFamily="Nunito, sans-serif">
          <Yorunge gorulen={gorulen} />
          <Gezegen saat={saat} gun={gun} boy={boy} />
        </svg>
        {kart && (
          <motion.section initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} aria-label="Süre karşılaştırması" className="absolute inset-x-[4%] top-1/2 pc:top-[var(--t)] grid rounded-[20px] bg-[#0d1a30] p-2 -translate-y-1/2 grid-cols-2 gap-2 pc:left-[var(--l)] pc:right-auto pc:w-[var(--w)] pc:gap-3" style={kadraj.sigan({ x: 510, y: 380, w: 580, h: 0 })}>
            {([['Dönme', 'Kendi ekseninde', '24 saat', '1 gün', 'Gece ve gündüz', '#8fd0ff'], ['Dolanma', 'Güneş’in çevresinde', '365 gün 6 saat', '1 yıl', 'Mevsimler', '#ffc24a']] as const).map(([ad, nerede, sure, es, sonuc, renk]) => (
              <div key={ad} className="rounded-[16px] border-2 bg-[#1b2c48] px-2 py-2 text-center text-[clamp(12px,3.200vw,17px)] font-bold leading-snug text-white pc:py-3 pc:text-[clamp(13px,1.050vw,21px)] ks:py-1 ks:text-[12px]" style={{ borderColor: renk }}>
                <h3 className="text-[1.250em] font-extrabold" style={{ color: renk }}>{ad}</h3><p>{nerede}</p><p className="text-[1.200em] font-extrabold">{sure}</p><p>{es}</p><p className="mt-1 border-t border-white/25 pt-1" style={{ color: renk }}>{sonuc}</p>
              </div>
            ))}
          </motion.section>
        )}
      </div>

      <div data-yan className={`${bitti ? 'pc:hidden' : ''} relative z-20 order-4 grid grid-cols-2 gap-2 rounded-[18px] border-2 border-[#46638c] bg-[#22344f] p-2 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:h-[max(var(--h),70px)] pc:w-[var(--w)] pc:grid-cols-[1fr_1fr_1.250fr_1fr] pc:gap-[1.200%] pc:p-[8px] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:flex ks:w-[204px] ks:flex-col ks:rounded-[16px] ks:p-1.5`} style={kadraj.sigan(KARTLAR)}>
        <button onClick={don} aria-label="Dünya’yı Döndür!" className={dugme(p.adim === 0 && !suren)}>Dünya’yı Döndür!</button>
        <button onClick={dolan} aria-label="Yörüngede Dolan!" className={dugme(p.adim === 1 && !suren)}>Yörüngede Dolan!</button>
        <Zaman gun={gun} degis={ilerlet} parlak={p.adim === 2 && !suren} />
        <button onClick={karsilastir} aria-label="Süreleri Karşılaştır!" className={`${dugme(p.adim === 3 && !suren)} col-span-2 pc:col-span-1`}>Süreleri Karşılaştır!</button>
      </div>

      <Rehber
        koyu
        metin={p.mesaj?.metin ?? (suren === 'don' ? 'Bir taraf aydınlık, öbür taraf karanlık. Türkiye’yi izle!' : suren === 'dolan' ? 'Dünya hangi mevsimlerden geçiyor? Yörüngeyi izle!' : istek)}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[{ baslik: 'DÜNYA’NIN HAREKETLERİ', renk: '#ffd27a', maddeler: [[p.adim > 0, 'Dönmeyi başlat (gece ve gündüz)'], [p.adim > 1, 'Dolanmayı başlat (1 yıl)'], [p.adim > 2, 'Yörüngedeki dört mevsimi gez'], [p.adim > 3, 'Süreleri karşılaştır']] }]}
        alt={`Durum: ${suren === 'don' ? 'Dünya dönüyor' : suren === 'dolan' ? 'Dünya dolanıyor' : `${Math.min(p.adim, 4)}/4 adım bitti`}`}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} z-20 order-5 items-center justify-center pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:w-[var(--w)] ks:absolute ks:bottom-[calc(4%+7px)] ks:left-[calc(1.200%+216px)] ks:right-[calc(1.700%+min(168px,21%)+12px)]`} style={kadraj.sigan(KARTLAR)}>
        <AnaDugme nabiz onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
      </div>
    </div>
  )
}

/** uzay resmi kendi katmanında durur: Dünya dönerken yeniden çizilmez; ekran uzunsa altı ayna görüntüsüyle tamamlanır */
const Zemin = memo(({ viewBox, uzat }: { viewBox: string; uzat: number }) => (
  <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 h-full w-full [will-change:transform]"><image href={`${P}uzay.webp`} width="1600" height="816" />{uzat > 1 && <g transform="translate(0 1631) scale(1 -1)"><image href={`${P}uzay.webp`} width="1600" height="816" /></g>}</svg>
))
Zemin.displayName = 'Zemin'

function Zaman({ gun, degis, parlak }: { gun: MotionValue<number>; degis: (g: number) => void; parlak: boolean }) {
  const [g, setG] = useState(0)
  useMotionValueEvent(gun, 'change', (v) => setG(Math.round(v)))
  return (
    <label className={`col-span-2 flex min-w-0 flex-col justify-center rounded-[14px] border-2 bg-[#2f4568] px-3 py-1 text-center text-[clamp(13px,3.300vw,17px)] font-extrabold leading-tight text-white pc:col-span-1 pc:text-[clamp(13px,1vw,20px)] ks:flex-1 ks:px-2 ks:text-[12px] ${parlak ? 'border-[#ffe08a] ring-4 ring-[#ffe08a]/50' : 'border-[#58779f]'}`}>
      <span>Zamanı İlerlet: <span className="text-[#ffd27a]">{tarih(g)}</span></span>
      <input type="range" min={0} max={365} step={5} value={g} onChange={(e) => degis(Number(e.target.value))} aria-label="Zamanı İlerlet" aria-valuetext={`${tarih(g)}, ${MEVSIM[mevsimNo(g)].ad}`} className="h-[28px] w-full cursor-pointer accent-[#ffb648] pc:h-[24px]" />
    </label>
  )
}

const GIZLI = 'max-[1023px]:hidden ks:hidden'
/** Güneş, yörünge, mevsimler ve bilgi etiketleri: hareket sırasında değişmez */
const Yorunge = memo(({ gorulen }: { gorulen: number[] }) => (
  <g className="pointer-events-none">
    <ellipse cx={YOR.x} cy={YOR.y} rx={YOR.rx} ry={YOR.ry} fill="none" stroke="#ffd27a" strokeOpacity=".25" strokeWidth="9" />
    <ellipse cx={YOR.x} cy={YOR.y} rx={YOR.rx} ry={YOR.ry} fill="none" stroke="#ffd27a" strokeWidth="3" strokeDasharray="13 9" />
    <text x="800" y="376" textAnchor="middle" fontSize="29" fontWeight="900" fill="#6b3108" className="max-[700px]:text-[42px] ks:text-[42px]">GÜNEŞ</text>
    <g className={GIZLI} textAnchor="middle" fill="#fff"><text x="800" y="164" fontSize="20" fontWeight="800">GÜNEŞ ETRAFINDA DOLANMA</text><text x="800" y="184" fontSize="16" fontWeight="600">365 Gün 6 Saat / 1 Yıl</text></g>
    <Bilgi x={1085} y={150} g={196} satir={['DOLANMA HAREKETİ', '1 Yıl']} ok="M987 150H978L946 196" uc={[946, 196]} />
    <Bilgi x={1052} y={372} g={176} satir={['Dolanma:', 'Mevsimler Oluşur']} ok="M964 372H918" uc={[918, 372]} />
    {MEVSIM.map((m, i) => (
      <g key={m.ad}>
        <circle cx={m.x} cy={m.y} r={gorulen.includes(i) ? 13 : 9} fill={m.renk} stroke="#fff" strokeWidth="2.500" />
        <image href={`/assets/objects/${m.ikon}.png`} x={m.tx + (m.ad.length * 11) / 2 + 6} y={m.ty - 20} width="26" height="26" className={GIZLI} />
        <text x={m.tx} y={m.ty} textAnchor="middle" fontSize="21" fontWeight="900" fill={m.renk} stroke="#0d1a30" strokeWidth="4" paintOrder="stroke" className="max-[700px]:text-[40px] ks:text-[40px]">{m.ad}</text>
      </g>
    ))}
  </g>
))
Yorunge.displayName = 'Yorunge'

function Bilgi({ x, y, g, satir, ok, uc }: { x: number; y: number; g: number; satir: string[]; ok?: string; uc?: [number, number] }) {
  const h = satir.length * 20 + 16
  return (
    <g className={GIZLI}>
      {ok && uc && <><path d={ok} fill="none" stroke="#a9c0dc" strokeWidth="1.800" /><circle cx={uc[0]} cy={uc[1]} r="4" fill="#a9c0dc" /></>}
      <rect x={x - g / 2} y={y - h / 2} width={g} height={h} rx="9" fill="#2c4263" fillOpacity=".92" stroke="#58779f" strokeWidth="2" />
      {satir.map((s, i) => <text key={s} x={x} y={y - h / 2 + 23 + i * 20} textAnchor="middle" fontSize={i ? 15.5 : 16.5} fontWeight={i ? 600 : 800} fill="#fff">{s}</text>)}
    </g>
  )
}

/** Dünya ve Ay: konum, dönüş karesi ve gece gölgesi zamana göre çizilir */
function Gezegen({ saat, gun, boy }: Record<'saat' | 'gun' | 'boy', MotionValue<number>>) {
  const [, ciz] = useReducer((n: number) => n + 1, 0)
  useMotionValueEvent(saat, 'change', ciz); useMotionValueEvent(gun, 'change', ciz); useMotionValueEvent(boy, 'change', ciz)
  const s = saat.get(), g = gun.get(), b = boy.get()
  const t = (g / 365) * 360 * RAD
  const x = (YOR.x - YOR.rx * Math.cos(t)) * (1 - b) + YAKIN.x * b, y = (YOR.y + YOR.ry * Math.sin(t)) * (1 - b) + YAKIN.y * b
  const k = 0.47 * (1 + 0.12 * Math.sin(t)) * (1 - b) + b, r = 98
  const kare = Math.floor((s % 24) * 2) % 48, isik = Math.atan2(366 - y, 800 - x) / RAD
  const ay = (100 - (g / 27.3) * 360 - (s / 24) * 13 * b) * RAD, on = Math.sin(ay) > 0
  // Türkiye'nin yeri: 39° K, 35° D
  const d = (35 + 10 + (s % 24) * 15) * RAD, f = 39 * RAD, v = 12 * RAD, e = 23.5 * RAD
  const tx = Math.cos(f) * Math.sin(d), ty = Math.sin(f) * Math.cos(v) - Math.cos(f) * Math.cos(d) * Math.sin(v), tz = Math.sin(f) * Math.sin(v) + Math.cos(f) * Math.cos(d) * Math.cos(v)
  const trX = (tx * Math.cos(e) + ty * Math.sin(e)) * r, trY = -(ty * Math.cos(e) - tx * Math.sin(e)) * r
  const gunduz = gunduzMu(s)
  const ayResim = <image href={`${P}ay.webp`} x={Math.cos(ay) * 220 - 21} y={18 + Math.sin(ay) * 100 - 21} width="42" height="42" />
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} className="pointer-events-none">
      <defs>
        <clipPath id="dn-kure"><circle r={r - 0.5} /></clipPath>
        <radialGradient id="dn-hale"><stop offset=".78" stopColor="#6fbcff" stopOpacity=".7" /><stop offset="1" stopColor="#6fbcff" stopOpacity="0" /></radialGradient>
        <linearGradient id="dn-gece" x1="0" x2="1"><stop offset="0" stopColor="#030817" stopOpacity=".8" /><stop offset=".34" stopColor="#030817" stopOpacity=".62" /><stop offset=".56" stopColor="#030817" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cy="18" rx="220" ry="100" fill="none" stroke="#b9c9e0" strokeOpacity=".45" strokeWidth={1.6 / Math.max(0.5, k)} />
      {!on && ayResim}
      <circle r={r * 1.16} fill="url(#dn-hale)" />
      <path d="M-50 115 50-115" stroke="#fff" strokeWidth="2.500" strokeDasharray="9 7" />
      <g clipPath="url(#dn-kure)"><image href={`${P}dunya.webp`} x={-r - (kare % 8) * r * 2} y={-r - Math.floor(kare / 8) * r * 2} width={r * 16} height={r * 12} /></g>
      <circle r={r} fill="url(#dn-gece)" transform={`rotate(${isik})`} />
      {on && ayResim}
      {b > 0.97 && (
        <g>
          {tz > 0.12 && <g transform={`translate(${trX} ${trY})`}><circle r="6" fill="#ff4b4b" stroke="#fff" strokeWidth="2.500" /><text x="0" y="-13" textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff" stroke="#0d1a30" strokeWidth="4" paintOrder="stroke" className="max-[700px]:text-[34px] ks:text-[34px]">Türkiye</text></g>}
          <path d="M-112 12C-124 62-40 84 60 76 100 72 126 56 128 36" fill="none" stroke="#a9dcff" strokeWidth="6" strokeLinecap="round" /><path d="M116 44 129 22 141 45Z" fill="#a9dcff" />
          <g className={GIZLI} fill="#fff"><path d="M0-102V-140" stroke="#fff" strokeWidth="2" /><path d="M6-128Q28-132 46-120" fill="none" stroke="#fff" strokeWidth="2" /><text x="26" y="-138" textAnchor="middle" fontSize="15" fontWeight="700">23,5°</text><text x="66" y="-112" fontSize="16" fontWeight="700">Dönme Ekseni</text></g>
          <g fontSize="20" fontWeight="900" fill="#fff" stroke="#0d1a30" strokeWidth="4" paintOrder="stroke"><text x="92" y="-78" className="max-[700px]:text-[36px] ks:text-[36px]">GÜNDÜZ</text><text x="-112" y="62" textAnchor="end" className="max-[700px]:text-[36px] ks:text-[36px]">GECE</text></g>
          <Bilgi x={-200} y={-92} g={178} satir={['Kendi Ekseni', 'Etrafında DÖNME', '24 Saat / 1 Gün']} ok="M-111-92H-104L-78-56" uc={[-78, -56]} />
          <Bilgi x={-205} y={106} g={170} satir={['Türkiye’de saat', `${String(Math.floor(yerel(s))).padStart(2, '0')}.00: ${gunduz ? 'gündüz' : 'gece'}`]} />
        </g>
      )}
    </g>
  )
}
