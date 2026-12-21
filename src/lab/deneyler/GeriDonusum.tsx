/**
 * 8. DENEY — Geri Dönüşüm Ayrıştırma (referans: docs/reference/lab-08-geri-donusum.jpg)
 * Masadaki sekiz atık kâğıt, plastik, cam ve metal kutularına ayrılır. Parçalar scripts/art/lab-08-geri-donusum.py ile kesilir.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84).
 */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Hedef, Tasi, TasimaAlani } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'

const P = '/assets/art/lab/08/'
type Tur = 'kagit' | 'plastik' | 'cam' | 'metal'
/** x: kutunun ortası, g: genişliği */
const KUTU: { id: Tur; ad: string; x: number; g: number; is: string; bitti: string }[] = [
  { id: 'kagit', ad: 'Kâğıt', x: 432, g: 178, is: 'Kâğıtları ayrıştır', bitti: 'Kâğıtlar tamam! Bunlardan yeni defter yapılabilir.' },
  { id: 'plastik', ad: 'Plastik', x: 609, g: 168, is: 'Plastikleri ayrıştır', bitti: 'Plastikler tamam! Bunlardan kumaş ipliği bile yapılabilir.' },
  { id: 'cam', ad: 'Cam', x: 787, g: 166, is: 'Camları ayrıştır', bitti: 'Camlar tamam! Cam eritilir, yeni kavanoz olur.' },
  { id: 'metal', ad: 'Metal', x: 961, g: 176, is: 'Metalleri ayrıştır', bitti: 'Metaller tamam! Metal eritilir, bisiklet parçası bile olur.' },
]
/** boy: masadaki görünme oranı (referanstaki göreli büyüklük) */
const ATIK: { id: string; ad: string; tur: Tur; boy: number; ipucu: string }[] = [
  { id: 'plastik-sise', ad: 'Plastik Şişe', tur: 'plastik', boy: 92, ipucu: 'Bu şişe hafiftir ve sıkınca ezilir. Hangi maddeden yapılmış?' },
  { id: 'gazete', ad: 'Gazete', tur: 'kagit', boy: 74, ipucu: 'Gazetenin sayfaları yırtılır ve katlanır. Neden yapılmış olabilir?' },
  { id: 'karton', ad: 'Karton Kutu', tur: 'kagit', boy: 86, ipucu: 'Karton, kalın bir kâğıttır.' },
  { id: 'kavanoz', ad: 'Cam Kavanoz', tur: 'cam', boy: 80, ipucu: 'Adına dikkat et: Bu kavanoz camdan yapılmış.' },
  { id: 'konserve', ad: 'Konserve Kutusu', tur: 'metal', boy: 76, ipucu: 'Konserve kutusu serttir ve parlar. Mıknatıs onu çeker.' },
  { id: 'cam-sise', ad: 'Cam Şişe', tur: 'cam', boy: 100, ipucu: 'Bu şişe düşerse kırılır. Hangi maddeden yapılmış?' },
  { id: 'metal-kutu', ad: 'Metal Kutu', tur: 'metal', boy: 72, ipucu: 'Adına dikkat et: Bu kutu metalden yapılmış.' },
  { id: 'kova', ad: 'Plastik Kova', tur: 'plastik', boy: 75, ipucu: 'Bu kova hafiftir ve kırılmadan esner. Plastikten yapılmış.' },
]
const TEPSI = { x: 276, y: 548, w: 872, h: 152 }

export function GeriDonusumDeneyi(p: YeniDeneyProps) {
  const [atilan, setAtilan] = useState<string[]>([])
  const kadraj = useKadraj({ w: 1600, h: 778 }, { x: 306, y: 205, w: 756, h: 340 }, true, 0, undefined, 400)
  const kac = (t: Tur, l = atilan) => ATIK.filter((a) => a.tur === t && l.includes(a.id)).length
  const biten = (l = atilan) => KUTU.filter((k) => kac(k.id, l) === 2).length
  const bitti = atilan.length === ATIK.length
  const son = ATIK.find((a) => a.id === atilan.at(-1))

  const birak = (id: string, hedef: string) => {
    const a = ATIK.find((x) => x.id === id)!
    if (atilan.includes(id)) return
    if (a.tur !== hedef) return p.hata(a.ipucu)
    const l = [...atilan, id]
    const k = KUTU.find((x) => x.id === a.tur)!
    setAtilan(l)
    labSes('ding')
    if (kac(a.tur, l) < 2) return p.soyle(`Doğru! ${a.ad} ${k.ad.toLocaleLowerCase('tr')} kutusuna gitti.`)
    p.soyle(k.bitti)
    p.bitir(biten(l) - 1)
  }
  const metin = p.mesaj?.metin ?? (bitti ? 'Harika! Sekiz atığın hepsi doğru kutuda.' : atilan.length ? 'Sıradaki atığı seç. Hangi maddeden yapılmış?' : 'Doğamızı korumak için atıkları doğru geri dönüşüm kutularına atalım!')

  return (
    <TasimaAlani birak={birak}>
      <div className="lab-dik [--tepsi:28vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
        <div ref={kadraj.ref} className="relative order-3 max-h-[92vw] min-h-[190px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] gen:absolute gen:inset-0 gen:max-h-none gen:min-h-0 gen:rounded-none gen:border-0">
          <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Dört geri dönüşüm kutusu. ${atilan.length} atık ayrıştırıldı`} className="absolute inset-0 h-full w-full select-none" fontFamily="Nunito, sans-serif">
            <image href={`${P}park.webp`} width="1600" height="778" />
            <image href={`${P}park.webp`} width="1600" height="778" transform="scale(-1 1)" />
            <defs>{KUTU.map((k) => <clipPath key={k.id} id={`gd-${k.id}`}><path d={`M${k.x - 90} 60H${k.x + 90}V250H${k.x + 50}L${k.x + 52} 282Q${k.x + 52} 285 ${k.x + 48} 285H${k.x - 48}Q${k.x - 52} 285 ${k.x - 52} 282L${k.x - 50} 250H${k.x - 90}Z`} /></clipPath>)}</defs>
            {KUTU.map((k) => {
              const n = kac(k.id)
              return (
                <g key={k.id}>
                  {son?.tur === k.id && (
                    <g clipPath={`url(#gd-${k.id})`}>
                      <motion.image key={son.id} href={`${P}${son.id}.webp`} x={k.x - 38} width="76" height="82" initial={{ y: 118, opacity: 1 }} animate={{ y: [118, 104, 300] }} transition={{ duration: 0.75, times: [0, 0.3, 1], ease: 'easeIn' }} />
                    </g>
                  )}
                  {n > 0 && (
                    <motion.g key={n} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.45, type: 'spring', bounce: 0.4 }} pointerEvents="none">
                      <circle cx={k.x + 62} cy="240" r="21" fill={n === 2 ? '#2f9a4c' : '#fffaf0'} stroke={n === 2 ? '#fff' : '#e9a85c'} strokeWidth="4" />
                      {n === 2 ? <path d={`M${k.x + 52} 241l8 8 13-16`} fill="none" stroke="#fff" strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round" /> : <text x={k.x + 62} y="247" textAnchor="middle" fontSize="19" fontWeight="900" fill="#5b3212">1/2</text>}
                    </motion.g>
                  )}
                  <Hedef id={k.id} ad={`${k.ad} kutusu`}><rect x={k.x - k.g / 2} y="222" width={k.g} height="292" rx="22" fill="transparent" /></Hedef>
                </g>
              )
            })}
          </svg>
        </div>

        {/* atıklar: geniş ekranda masanın üstünde, telefonda sahnenin altında, yatay telefonda solda */}
        <div data-yan className="relative z-20 order-4 grid grid-cols-4 gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:grid pc:h-[var(--h)] pc:w-[var(--w)] pc:grid-cols-8 pc:grid-rows-1 pc:gap-[0.600%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:grid-cols-2 ks:grid-rows-4 ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5" style={kadraj.sigan(TEPSI)}>
          {ATIK.map((a) => atilan.includes(a.id) ? (
            <span key={a.id} className="min-h-[86px] min-w-0 rounded-[12px] border-2 border-dashed border-[#c98f55]/60 gen:min-h-0 pc:border-transparent" aria-hidden />
          ) : (
            <Tasi key={a.id} id={a.id} ad={a.ad} sinif="relative flex min-h-[86px] min-w-0 cursor-grab touch-none flex-col items-center justify-end gap-1 rounded-[12px] border-2 border-[#f3dcc0] bg-[#fffaf0] px-0.5 py-1 shadow-[0_3px_8px_rgba(120,70,30,.24)] active:cursor-grabbing aria-pressed:border-[#f08a1c] aria-pressed:bg-[#ffeccb] aria-pressed:shadow-[0_0_0_3px_rgba(255,160,50,.45)] gen:min-h-0 pc:border-transparent pc:bg-transparent pc:p-0 pc:shadow-none pc:aria-pressed:bg-[#fff3d6]/80 ks:gap-0 ks:py-0.5" stil={{}}>
              <span className="pointer-events-none flex h-[54px] [@media(min-width:700px)_and_(orientation:portrait)]:h-[84px] w-full items-end justify-center gen:h-0 gen:min-h-0 gen:flex-1">
                <img src={`${P}${a.id}.webp`} alt="" draggable={false} className="max-w-[96%] object-contain drop-shadow-[0_3px_2px_rgba(90,50,20,0.35)]" style={{ height: `${a.boy}%` }} />
              </span>
              <span className="pointer-events-none flex min-h-[2.100em] items-center rounded-[8px] text-center text-[clamp(12px,2.200vw,16px)] font-bold leading-[1.050] text-[#3a2413] pc:min-h-[2.300em] pc:w-[96%] pc:justify-center pc:bg-[#fff3df] pc:px-0.5 pc:text-[clamp(12px,0.980vw,19px)] pc:shadow-[0_2px_5px_rgba(120,70,30,.25)] ks:min-h-0 ks:text-[11.500px]">{a.ad}</span>
            </Tasi>
          ))}
        </div>

        <Rehber
          metin={metin}
          hata={p.mesaj?.hata}
          tilki={`${P}tilki.webp`}
          okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
          gruplar={[{ baslik: 'GERİ DÖNÜŞÜM', renk: '#2f7d3a', maddeler: KUTU.map((k): [boolean, string] => [kac(k.id) === 2, k.is]) }]}
          alt={`${atilan.length}/8 atık ayrıştırıldı`}
        />

        <div className={`${bitti ? 'flex' : 'hidden'} sticky bottom-2 z-20 order-5 justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`} style={kadraj.sigan(TEPSI)}>
          <AnaDugme hazir={bitti} nabiz={bitti} onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
        </div>
      </div>
    </TasimaAlani>
  )
}
