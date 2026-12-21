/**
 * 4. DENEY — Sağlıklı Besin Sepeti (referans: docs/reference/lab-04-besinler-bos.png, -dolu.png)
 * Tepsideki 8 besin iki sepete ayrılır; besin sepetin içine, ön yüzün arkasına girer. Parçalar scripts/art/lab-04-besinler.py ile kesilir.
 * Sahne koordinatı referansın 1357 px'lik görünümüdür (y − 45).
 */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { Hedef, Tasi, TasimaAlani } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'

const P = '/assets/art/lab/04/'
type Sepet = 'her' | 'az'
interface Besin { id: string; ad: string; sepet: Sepet; /** sepetteki yeri: orta x, alt y, yükseklik */ yer: [number, number, number]; dogru: string; ipucu: string }
/** tepsideki sıra */
const BESIN: Besin[] = [
  { id: 'elma', ad: 'Elma', sepet: 'her', yer: [424, 313, 66], dogru: 'Elma vitamin dolu!', ipucu: 'Elmada çok vitamin var. Onu her gün yiyebiliriz.' },
  { id: 'havuc', ad: 'Havuç', sepet: 'her', yer: [463, 296, 82], dogru: 'Havuç sağlıklı bir sebzedir.', ipucu: 'Havuç bir sebzedir. Onu her gün yiyebiliriz.' },
  { id: 'sut', ad: 'Süt', sepet: 'her', yer: [590, 306, 86], dogru: 'Süt kemiklerimizi güçlendirir.', ipucu: 'Süt büyümemize yardım eder. Onu her gün içebiliriz.' },
  { id: 'balik', ad: 'Balık', sepet: 'her', yer: [508, 322, 58], dogru: 'Balık büyümemize yardım eder.', ipucu: 'Balık sağlıklı bir besindir. Yeşil sepete koyalım.' },
  { id: 'seker', ad: 'Şeker', sepet: 'az', yer: [928, 316, 60], dogru: 'Doğru! Çok şeker dişleri çürütebilir.', ipucu: 'Çok şeker dişlerimizi çürütebilir. Onu az yeriz.' },
  { id: 'donut', ad: 'Donut', sepet: 'az', yer: [772, 318, 66], dogru: 'Doğru! Donut hem yağlı hem şekerli.', ipucu: 'Donut çok yağlı ve şekerlidir. Onu az yeriz.' },
  { id: 'brokoli', ad: 'Brokoli', sepet: 'her', yer: [527, 292, 80], dogru: 'Brokoli çok sağlıklı bir sebzedir.', ipucu: 'Brokoli bir sebzedir. Onu her gün yiyebiliriz.' },
  { id: 'gazoz', ad: 'Gazlı İçecek', sepet: 'az', yer: [851, 306, 88], dogru: 'Doğru! Gazlı içecekte çok şeker var.', ipucu: 'Gazlı içecekte çok şeker var. Onu az içeriz.' },
]
/** arkadakiler önce çizilir */
const SIRA = ['havuc', 'brokoli', 'sut', 'elma', 'balik', 'gazoz', 'donut', 'seker'].map((id) => BESIN.find((b) => b.id === id)!)
const TEPSI = { x: 262, y: 416, w: 804, h: 121 }

export function BesinlerDeneyi(p: YeniDeneyProps) {
  const [dolu, setDolu] = useState<string[]>([])
  const kadraj = useKadraj({ w: 1357, h: 631 }, { x: 352, y: 108, w: 656, h: 312 })
  const bitti = dolu.length === BESIN.length
  const birak = (id: string, hedef: string) => {
    const b = BESIN.find((x) => x.id === id)!
    if (dolu.includes(id)) return
    if (b.sepet !== hedef) return p.hata(b.ipucu)
    const yeni = [...dolu, id]
    setDolu(yeni)
    labSes('ding')
    p.soyle(b.dogru)
    if (yeni.length === BESIN.length / 2) p.bitir(0)
    if (yeni.length === BESIN.length) p.bitir(1)
  }
  const metin = p.mesaj?.metin ?? (bitti ? 'Harika! Bütün besinler doğru sepette.' : dolu.length ? 'Sıradaki besini seç. Her gün yiyebilir miyiz, yoksa az mı yemeliyiz?' : 'Besinleri incele. Sağlıklı olanları yeşil sepete, az yememiz gerekenleri kırmızı sepete taşı!')
  const liste = (s: Sepet) => BESIN.filter((b) => b.sepet === s).map((b): [boolean, string] => [dolu.includes(b.id), b.ad])

  return (
    <TasimaAlani birak={birak}>
      <div className="relative flex flex-1 flex-col gap-2.5 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
        <div ref={kadraj.ref} className="relative order-3 max-h-[78vw] min-h-[180px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] gen:absolute gen:inset-0 gen:max-h-none gen:rounded-none gen:border-0">
          <Mutfak dolu={dolu} viewBox={kadraj.viewBox} />
        </div>

        {/* tepsi: geniş ekranda masanın üstünde, telefonda sahnenin altında, yatay telefonda solda */}
        <div data-yan className="relative z-20 order-4 grid grid-cols-4 gap-2 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:flex pc:h-[var(--h)] pc:w-[var(--w)] pc:gap-[1.300%] pc:bg-[url(/assets/art/lab/04/tepsi.webp)] pc:bg-[length:100%_100%] pc:px-[9%] pc:pb-[2.200%] pc:pt-[1.900%] ks:absolute ks:bottom-[4%] ks:left-[1.500%] ks:top-[4%] ks:w-[186px] ks:grid-cols-2 ks:grid-rows-4 ks:gap-1.5 ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5" style={kadraj.sigan(TEPSI)}>
          {BESIN.map((b) => dolu.includes(b.id) ? (
            <span key={b.id} className="min-h-[74px] min-w-0 flex-1 rounded-[14px] border-2 border-dashed border-[#c98f55]/60 bg-[#fff6e6]/35 gen:min-h-0" aria-hidden />
          ) : (
            <Tasi key={b.id} id={b.id} ad={b.ad} sinif="relative flex min-h-[74px] w-full min-w-0 flex-1 cursor-grab touch-none flex-col items-center justify-center gap-0.5 rounded-[14px] border-2 border-[#f3dcc0] bg-[#fffaf0] px-0.5 py-1 shadow-[0_3px_8px_rgba(120,70,30,.22)] active:cursor-grabbing aria-pressed:border-[#f08a1c] aria-pressed:shadow-[0_0_0_3px_rgba(255,160,50,.45)] gen:min-h-0 pc:rounded-[clamp(10px,0.8vw,18px)] ks:rounded-[10px] ks:py-0" stil={{}}>
              <img src={`${P}${b.id}.webp`} alt="" draggable={false} className="pointer-events-none h-[clamp(38px,9vw,66px)] w-[80%] object-contain pc:h-0 pc:min-h-0 pc:flex-1 ks:h-0 ks:min-h-0 ks:flex-1" />
              <span className="pointer-events-none text-center text-[clamp(13px,2.300vw,18px)] font-bold leading-[1.05] text-[#3a2413] pc:text-[clamp(12.5px,1.020vw,21px)] ks:text-[12px]">{b.ad}</span>
            </Tasi>
          ))}
        </div>

        <Rehber
          metin={metin}
          hata={p.mesaj?.hata}
          tilki={`${P}tilki.webp`}
          okunus={`2 adımın ${Math.min(p.adim, 2)} tanesi bitti`}
          gruplar={[{ baslik: 'SAĞLIKLI SEPETİ', renk: '#2c7a2f', maddeler: liste('her') }, { baslik: 'AZ TÜKETİLMELİ', renk: '#b93a2c', maddeler: liste('az') }]}
          alt={`${dolu.length}/8 besin yerleşti`}
        />

        <div className={`${bitti ? 'flex' : 'hidden'} sticky bottom-2 z-20 order-5 justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`} style={kadraj.sigan(TEPSI)}>
          <AnaDugme hazir={bitti} nabiz={bitti} onClick={p.sonuca}>Deneyi Tamamla! <Obj name="rocket" size={34} shadow={false} /></AnaDugme>
        </div>
      </div>
    </TasimaAlani>
  )
}

function Mutfak({ dolu, viewBox }: { dolu: string[]; viewBox: string }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Mutfak masasında iki sepet. ${dolu.length} besin yerleşti`} className="absolute inset-0 h-full w-full select-none">
      <image href={`${P}mutfak.webp`} width="1357" height="631" />
      {/* ilk besine kadar yol gösteren ok */}
      <g pointerEvents="none" opacity={dolu.length ? 0 : 1} style={{ transition: 'opacity .4s' }}>
        <path d="M676 420C668 330 668 250 604 226" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".7" />
        <path d="M676 420C668 330 668 250 604 226" fill="none" stroke="#a8703a" strokeWidth="3" strokeDasharray="9 7" strokeLinecap="round" /><path d="M590 221 609 216 604 236Z" fill="#a8703a" />
      </g>
      {SIRA.map((b) => (
        <motion.g key={b.id} pointerEvents="none" initial={false} animate={dolu.includes(b.id) ? { y: [-90, 0, -6, 0], opacity: 1 } : { y: -90, opacity: 0 }} transition={{ duration: 0.55 }}>
          <image href={`${P}${b.id}.webp`} x={b.yer[0] - 55} y={b.yer[1] - b.yer[2]} width="110" height={b.yer[2]} preserveAspectRatio="xMidYMax meet" />
        </motion.g>
      ))}
      <image href={`${P}on-yesil.webp`} x="366" y="275" width="294" height="132" pointerEvents="none" />
      <image href={`${P}on-kirmizi.webp`} x="700.5" y="275" width="294" height="132" pointerEvents="none" />
      <g pointerEvents="none" fontFamily="Nunito, sans-serif" fontWeight="900" textAnchor="middle" fontSize="17">
        <text x="506" y="349" fill="#1f5a22">SAĞLIKLI</text><text x="506" y="368" fill="#1f5a22">BESİNLER</text>
        <image href="/assets/objects/apple_green.png" x="555" y="339" width="28" height="28" /><image href="/assets/objects/carrot.png" x="431" y="339" width="27" height="27" />
        <text x="846" y="349" fill="#8c2318">SAĞLIKSIZ /</text><text x="846" y="368" fill="#8c2318" fontSize="15.500">AZ TÜKETİLMELİ</text>
        <image href="/assets/objects/donut.png" x="909" y="335" width="21" height="21" /><image href="/assets/objects/candy.png" x="763" y="336" width="21" height="21" />
      </g>
      <Hedef id="her" ad="Sağlıklı besinler sepeti"><path d="M368 285C368 90 655 90 655 285L640 360 600 402H424L384 360Z" fill="transparent" /></Hedef>
      <Hedef id="az" ad="Sağlıksız, az tüketilmeli sepeti"><path d="M702 285C702 90 990 90 990 285L974 360 934 402H758L718 360Z" fill="transparent" /></Hedef>
    </svg>
  )
}
