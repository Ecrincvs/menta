/**
 * 6. DENEY — Duyu Organları (Gizemli Kutu) (referans: docs/reference/lab-06-gizemli-kutu.png)
 * Kutu ipucu verir → hangi duyuyla anladığını seç → 9 nesneden doğrusunu kutuya taşı. Beş nesne, beş duyu.
 * Parçalar scripts/art/lab-06-gizemli-kutu.py ile kesilir; sahne koordinatı referansın 1359 px'lik görünümüdür (x − 4).
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { Dokun, Hedef, Tasi, TasimaAlani, useSonra } from '../parcalar'
import { labSes, type LabSesi } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'

const P = '/assets/art/lab/06/'
type DuyuId = 'goz' | 'kulak' | 'burun' | 'dil' | 'el'
const DUYU: { id: DuyuId; ad: string; is: string; x: number; y: number }[] = [
  { id: 'goz', ad: 'Göz', is: 'Göz görmemizi sağlar.', x: 491, y: 211 },
  { id: 'kulak', ad: 'Kulak', is: 'Kulak duymamızı sağlar.', x: 463, y: 295 },
  { id: 'burun', ad: 'Burun', is: 'Burun koku almamızı sağlar.', x: 454, y: 379 },
  { id: 'dil', ad: 'Dil', is: 'Dil tat almamızı sağlar.', x: 885, y: 295 },
  { id: 'el', ad: 'Deri / El', is: 'Derimizle dokunur, yumuşağı ve serti anlarız.', x: 893, y: 379 },
]
const NESNE: { id: string; ad: string }[] = [
  { id: 'zil', ad: 'Zil' }, { id: 'cicek', ad: 'Çiçek' }, { id: 'elma', ad: 'Elma' }, { id: 'ayi', ad: 'Pelüş Ayı' }, { id: 'limon', ad: 'Limon' },
  { id: 'duduk', ad: 'Düdük' }, { id: 'anahtar', ad: 'Anahtar' }, { id: 'portakal', ad: 'Portakal' }, { id: 'tas', ad: 'Pürüzlü Taş' },
]
const resim = (id: string) => `${P}${id}.webp`
/** beş gizem: önce ipucu, sonra doğru duyu ve doğru nesne */
const GIZEM: { duyu: DuyuId; nesne: string; kisa: string; ipucu: string; ara: string; ses: LabSesi }[] = [
  { duyu: 'kulak', nesne: 'zil', kisa: 'Çın çın!', ipucu: 'Kutu sallanınca “çın çın” sesi geliyor. Bunu hangi duyu organınla anlarsın?', ara: '“Çın çın” diye ses çıkaran nesne hangisi? Kutuya taşı!', ses: 'cingirak' },
  { duyu: 'burun', nesne: 'cicek', kisa: 'Mis gibi!', ipucu: 'Kutudan mis gibi bir koku geliyor. Bunu hangi duyu organınla anlarsın?', ara: 'Bahçede açar, yaprakları pembedir, mis gibi kokar. Hangisi?', ses: 'pop' },
  { duyu: 'dil', nesne: 'limon', kisa: 'Çok ekşi!', ipucu: 'Büyüğün kutudan temiz bir dilim uzattı. Tadını hangi duyu organınla anlarsın?', ara: 'Tadı çok ekşi, rengi sarı. Hangisi?', ses: 'pop' },
  { duyu: 'el', nesne: 'ayi', kisa: 'Yumuşacık!', ipucu: 'Elini kutunun deliğinden sok. Yumuşak mı, sert mi? Hangi duyu organınla anlarsın?', ara: 'Yumuşacık ve tüylü bir oyuncak. Hangisi?', ses: 'pop' },
  { duyu: 'goz', nesne: 'elma', kisa: 'Kırmızı!', ipucu: 'Kutunun deliğinden bak! Renkleri hangi duyu organınla görürsün?', ara: 'Kırmızı ve yuvarlak, yeşil bir yaprağı var. Hangisi?', ses: 'isik' },
]
const TEPSI = { x: 247, y: 476, w: 846, h: 106 }

export function GizemliKutuDeneyi(p: YeniDeneyProps) {
  const [secti, setSecti] = useState(false)
  const [bulunan, setBulunan] = useState<string[]>([])
  const [cikan, setCikan] = useState<string | null>(null)
  const [salla, setSalla] = useState(0)
  const sonra = useSonra()
  const kadraj = useKadraj({ w: 1355, h: 656 }, { x: 404, y: 96, w: 540, h: 360 })
  const bitti = bulunan.length === GIZEM.length
  const g = GIZEM[Math.min(bulunan.length - (cikan ? 1 : 0), GIZEM.length - 1)]

  const dinle = () => {
    if (cikan || bitti) return
    setSalla(salla + 1)
    labSes(g.ses)
  }
  const duyuSec = (d: (typeof DUYU)[number]) => {
    if (cikan || bitti) return
    if (secti) return p.soyle('Duyuyu buldun. Şimdi aşağıdan doğru nesneyi seç.')
    if (d.id !== g.duyu) return p.hata(`${d.is} Burada başka bir duyu gerek.`)
    labSes('ding')
    setSecti(true)
    p.soyle(`Doğru! ${d.is} ${g.ara}`)
  }
  const birak = (id: string) => {
    if (cikan || bitti || bulunan.includes(id)) return
    if (!secti) return p.hata('Önce kutunun ipucuna bak ve doğru duyu organını seç.')
    if (id !== g.nesne) return p.hata(`Bu değil. ${g.ara}`)
    const yeni = [...bulunan, id]
    setBulunan(yeni)
    setCikan(id)
    labSes(g.ses)
    p.soyle(`Bildin! Kutudan ${NESNE.find((n) => n.id === id)!.ad.toLocaleLowerCase('tr')} çıktı.`)
    p.bitir(yeni.length - 1)
    sonra(2200, () => { setCikan(null); setSecti(false) })
  }
  const metin = p.mesaj?.metin ?? (bitti ? 'Harika! Beş duyunla beş gizemi çözdün.' : secti ? g.ara : g.ipucu)

  return (
    <TasimaAlani birak={birak} tekHedef="kutu">
      <div className="relative flex flex-1 flex-col gap-2.5 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
        <div ref={kadraj.ref} className="relative order-3 max-h-[84vw] min-h-[190px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] gen:absolute gen:inset-0 gen:max-h-none gen:rounded-none gen:border-0">
          <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Sınıfta gizemli bir kutu. ${bulunan.length} nesne bulundu`} className="absolute inset-0 h-full w-full select-none">
            <image href={`${P}sinif.webp`} width="1355" height="656" />
            <Hedef id="kutu" ad="Gizemli kutu">
              <g onClick={dinle} style={{ cursor: 'pointer' }}>
                <motion.g key={`${salla}-${bulunan.length}`} style={{ transformOrigin: '675px 424px', transformBox: 'view-box' as never }} animate={cikan ? { rotate: 0 } : { rotate: [0, -2.5, 2.5, -2, 2, 0] }} transition={{ duration: 0.8, repeat: bitti ? 0 : Infinity, repeatDelay: 2.6 }}>
                  <image href={`${P}kutu.webp`} x="536" y="176" width="278" height="254" />
                </motion.g>
              </g>
            </Hedef>
            {/* ipucu etiketi */}
            {!bitti && !cikan && (
              <motion.g key={g.kisa} pointerEvents="none" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} style={{ transformOrigin: '675px 150px', transformBox: 'view-box' as never }}>
                <path d="M665 170 675 186 685 170Z" fill="#fffaf0" /><rect x="602" y="128" width="146" height="44" rx="16" fill="#fffaf0" stroke="#f0b36a" strokeWidth="3" />
                <text x="675" y="158" textAnchor="middle" fontSize="22" fontWeight="900" fill="#8a4310" fontFamily="Nunito, sans-serif">{g.kisa}</text>
              </motion.g>
            )}
            {/* bulunan nesne kutudan çıkar */}
            <AnimatePresence>
              {cikan && (
                <motion.g key={cikan} pointerEvents="none" initial={{ y: 110, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 150, damping: 14 }}>
                  <circle cx="675" cy="166" r="66" fill="#fffaf0" stroke="#f0b36a" strokeWidth="4" /><image href={resim(cikan)} x="630" y="121" width="90" height="90" />
                </motion.g>
              )}
            </AnimatePresence>
            {DUYU.map((d) => {
              const dogru = (secti || !!cikan) && d.id === g.duyu
              return (
                <Dokun key={d.id} ad={d.ad} dokun={() => duyuSec(d)}>
                  <g transform={`translate(${d.x} ${d.y})`}>
                    <rect x="-39" y="-39" width="78" height="80" rx="13" fill="#7a4a20" opacity=".16" /><rect x="-39" y="-40" width="78" height="79" rx="13" fill="#fff8ec" stroke={dogru ? '#3aa04f' : '#efc48f'} strokeWidth={dogru ? 5 : 2.5} />
                    <image href={`${P}${d.id}.webp`} x="-28" y="-35" width="56" height="44" /><text y="31" textAnchor="middle" fontSize="18" fontWeight="800" fill="#3a2413" fontFamily="Nunito, sans-serif">{d.ad}</text>
                  </g>
                </Dokun>
              )
            })}
          </svg>
        </div>

        {/* nesneler: geniş ekranda masanın önünde, telefonda sahnenin altında, yatay telefonda solda */}
        <div data-yan className={`relative z-20 order-4 grid grid-cols-5 gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:flex pc:h-[var(--h)] pc:w-[var(--w)] pc:gap-[1.100%] ks:absolute ks:bottom-[4%] ks:left-[1.500%] ks:top-[4%] ks:w-[178px] ks:grid-cols-2 ks:grid-rows-5 ks:gap-1 ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5 ${bitti ? 'pc:invisible' : ''}`} style={kadraj.sigan(TEPSI)}>
          {NESNE.map((n) => bulunan.includes(n.id) ? (
            <span key={n.id} className="min-h-[74px] min-w-0 flex-1 rounded-[14px] border-2 border-dashed border-[#c98f55]/70 bg-[#fff6e6]/50 gen:min-h-0" aria-hidden />
          ) : (
            <Tasi key={n.id} id={n.id} ad={n.ad} sinif="relative flex min-h-[74px] w-full min-w-0 flex-1 cursor-grab touch-none flex-col items-center justify-center gap-0.5 rounded-[14px] border-2 border-[#f3dcc0] bg-[#fffaf0] px-0.5 py-1 shadow-[0_4px_10px_rgba(120,70,30,.26)] active:cursor-grabbing gen:min-h-0 pc:rounded-[clamp(10px,0.9vw,18px)] ks:rounded-[10px] ks:py-0" stil={{}}>
              <img src={resim(n.id)} alt="" draggable={false} className="pointer-events-none h-[clamp(36px,8.500vw,66px)] w-[82%] object-contain pc:h-0 pc:min-h-0 pc:flex-1 ks:h-0 ks:min-h-0 ks:flex-1" />
              <span className="pointer-events-none flex min-h-[2.100em] items-center text-center text-[clamp(12px,2.300vw,17px)] font-bold leading-[1.05] text-[#3a2413] pc:text-[clamp(12.5px,1.050vw,21px)] ks:min-h-0 ks:text-[12px]">{n.ad}</span>
            </Tasi>
          ))}
        </div>

        <Rehber
          metin={metin}
          hata={p.mesaj?.hata}
          tilki={`${P}tilki.webp`}
          okunus={`5 adımın ${Math.min(p.adim, 5)} tanesi bitti`}
          gruplar={[
            { baslik: 'DUYUYU SEÇ', renk: '#8a4310', maddeler: [[secti || bitti, secti || bitti ? `Doğru duyu: ${DUYU.find((d) => d.id === g.duyu)!.ad}` : 'Hangi duyuyla anlarsın?']] },
            { baslik: 'NESNEYİ BUL', renk: '#8a4310', maddeler: GIZEM.map((x, i): [boolean, string] => [i < bulunan.length, i < bulunan.length ? NESNE.find((n) => n.id === x.nesne)!.ad : `${i + 1}. gizem`]) },
          ]}
          alt={`${bulunan.length}/5 nesne bulundu`}
        />

        <div className={`${bitti ? 'flex' : 'hidden'} sticky bottom-2 z-20 order-5 justify-center pc:absolute pc:bottom-[1.200%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`} style={kadraj.sigan(TEPSI)}>
          <AnaDugme hazir={bitti} nabiz={bitti} onClick={p.sonuca}>Deneyi Tamamla! <Obj name="rocket" size={34} shadow={false} /></AnaDugme>
        </div>
      </div>
    </TasimaAlani>
  )
}
