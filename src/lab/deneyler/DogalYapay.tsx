/**
 * 10. DENEY — Doğal ve Yapay Çevre (referans: docs/reference/lab-10-dogal-yapay.jpg)
 * İki büyük manzara ve raftaki sekiz varlık: her varlık doğru çevreye taşınır. Resimler scripts/art/lab-10-dogal-yapay.py ile kesilir.
 */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { Hedef, Tasi, TasimaAlani } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { Rehber } from './Rehber'

const P = '/assets/art/lab/10/'
type Cevre = 'dogal' | 'yapay'
interface Varlik { id: string; ad: string; cevre: Cevre; dogru: string; ipucu: string }
/** raftaki sıra */
const VARLIK: Varlik[] = [
  { id: 'selale', ad: 'Şelale', cevre: 'dogal', dogru: 'Doğru! Şelaleyi doğa oluşturdu.', ipucu: 'Şelaleyi insanlar yapmadı. Su kendiliğinden akar.' },
  { id: 'apartman', ad: 'Apartman', cevre: 'yapay', dogru: 'Doğru! Apartmanı insanlar yaptı.', ipucu: 'Apartmanı ustalar yapar. Doğada kendiliğinden oluşmaz.' },
  { id: 'orman', ad: 'Orman', cevre: 'dogal', dogru: 'Doğru! Orman birçok canlının evidir.', ipucu: 'Ormandaki ağaçlar doğada kendiliğinden büyür.' },
  { id: 'kopru', ad: 'Köprü', cevre: 'yapay', dogru: 'Doğru! Köprüyü insanlar kurdu.', ipucu: 'Köprüyü insanlar karşıya geçmek için yapar.' },
  { id: 'dag', ad: 'Dağ', cevre: 'dogal', dogru: 'Doğru! Dağlar çok uzun zamanda oluştu.', ipucu: 'Dağları insanlar yapmadı.' },
  { id: 'park', ad: 'Oyun Parkı', cevre: 'yapay', dogru: 'Doğru! Kaydırağı ve salıncağı insanlar yaptı.', ipucu: 'Kaydırak ve salıncak doğada kendiliğinden oluşmaz.' },
  { id: 'magara', ad: 'Mağara', cevre: 'dogal', dogru: 'Doğru! Mağarayı doğa oluşturdu.', ipucu: 'Bu mağara kayaların içinde kendiliğinden oluştu.' },
  { id: 'yol', ad: 'Karayolu', cevre: 'yapay', dogru: 'Doğru! Yolları insanlar yapar.', ipucu: 'Karayolunu insanlar araçlar gitsin diye yapar.' },
]
const CEVRE: { id: Cevre; ad: string; alt: string; renk: string; kenar: string; simge: [string, string] }[] = [
  { id: 'dogal', ad: 'Doğal çevre', alt: 'Doğada kendiliğinden oluşanlar', renk: '#2f6b34', kenar: '#8abf86', simge: ['tree', 'mountain'] },
  { id: 'yapay', ad: 'Yapay çevre', alt: 'İnsanların yaptıkları', renk: '#1f4f86', kenar: '#8fb0d8', simge: ['houses', 'factory'] },
]

export function DogalYapayDeneyi(p: YeniDeneyProps) {
  const [dolu, setDolu] = useState<string[]>([])
  const bitti = dolu.length === VARLIK.length
  const birak = (id: string, hedef: string) => {
    const v = VARLIK.find((x) => x.id === id)!
    if (dolu.includes(id)) return
    if (v.cevre !== hedef) return p.hata(v.ipucu)
    const yeni = [...dolu, id]
    setDolu(yeni)
    labSes('ding')
    p.soyle(v.dogru)
    if (yeni.length === 4) p.bitir(0)
    if (yeni.length === 8) p.bitir(1)
  }
  const tamamla = () => {
    if (bitti) return p.sonuca()
    labSes('boop')
    p.soyle(`Rafta ${8 - dolu.length} varlık daha var. Önce hepsini yerleştir.`)
  }
  const metin = p.mesaj?.metin ?? (bitti ? 'Harika! Doğal ve yapay çevreyi ayırdın.' : dolu.length ? 'Sıradaki varlığı seç. Onu insanlar mı yaptı?' : 'Kendiliğinden oluşanları doğal çevreye, insanların yaptıklarını yapay çevreye taşı!')
  const liste = (c: Cevre) => VARLIK.filter((v) => v.cevre === c).map((v): [boolean, string] => [dolu.includes(v.id), v.ad])

  return (
    <TasimaAlani birak={birak}>
      <div className="relative flex flex-1 flex-col gap-2 pc:min-h-[480px] pc:gap-[clamp(8px,1.300vh,18px)] pc:overflow-hidden pc:pb-[1.300%] pc:pl-[1.800%] pc:pr-[calc(clamp(222px,17.500%,440px)+3.200%)] pc:pt-[clamp(56px,5.200vw,96px)] ks:block ks:min-h-[250px]">
        {/* iki manzara: geniş ekranda yan yana, telefonda alt alta */}
        <div className="order-3 grid min-h-[300px] flex-1 grid-rows-2 gap-2 pc:order-1 pc:min-h-0 pc:grid-cols-2 pc:grid-rows-1 pc:gap-[1.800%] ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+212px)] ks:right-[calc(1.700%+min(210px,26%)+8px)] ks:top-[4%] ks:min-h-0">
          {CEVRE.map((c) => (
            <section key={c.id} aria-label={c.ad} className="relative min-h-0 overflow-hidden rounded-[clamp(16px,1.300vw,26px)] border-[3px] shadow-[0_5px_16px_rgba(90,60,30,0.18)]" style={{ borderColor: c.kenar }}>
              <img src={`${P}${c.id}.webp`} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover object-[50%_70%] pc:object-[50%_100%]" />
              <div className="pointer-events-none relative px-2 pt-[clamp(3px,0.700vw,14px)] text-center leading-tight [text-shadow:0_0_5px_#fff,0_0_10px_#fff]">
                <h2 className="text-[clamp(16px,1.750vw,34px)] font-black pc:text-[clamp(18px,1.750vw,34px)] ks:text-[14px]" style={{ color: c.renk }}>{c.ad.toLocaleUpperCase('tr')} <span className="hidden pc:inline">{c.simge.map((s) => <span key={s} className="ml-[0.15em] inline-block align-[-0.12em]"><Obj name={s} size="1.05em" shadow={false} /></span>)}</span></h2>
                <p className="hidden text-[clamp(13px,1.100vw,22px)] font-bold text-[#2a2118] pc:block">{c.alt}</p>
              </div>
              {/* yerleşenler */}
              <div aria-hidden className="pointer-events-none absolute inset-x-[2.500%] bottom-[3.500%] grid h-[clamp(52px,27%,170px)] grid-cols-4 gap-[1.800%] ks:h-[46%]">
                {VARLIK.filter((v) => v.cevre === c.id && dolu.includes(v.id)).map((v) => (
                  <motion.span key={v.id} initial={{ y: -40, scale: 0.7, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 17 }} className="flex min-h-0 min-w-0 flex-col items-center justify-center rounded-[clamp(9px,0.900vw,18px)] border-2 border-[#e9b877] bg-[#fffaf0] px-0.5 py-[3px] shadow-[0_3px_8px_rgba(60,40,20,0.3)]">
                    <img src={`${P}${v.id}.webp`} alt="" className="h-0 min-h-0 w-[88%] flex-1 object-contain" />
                    <span className="text-[clamp(11px,0.900vw,18px)] font-extrabold leading-tight text-[#3a2413]">{v.ad}</span>
                  </motion.span>
                ))}
              </div>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><Hedef id={c.id} ad={c.ad}><rect width="100" height="100" fill="transparent" /></Hedef></svg>
            </section>
          ))}
        </div>

        {/* raf */}
        <div className="relative z-20 order-4 pc:order-2 pc:h-[21%] pc:min-h-[92px] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5">
          <svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 bottom-0 hidden h-[24%] w-full pc:block">
            <path d="M26 0H974L1000 24H0Z" fill="#dba468" /><path d="M0 24H1000V38Q1000 40 996 40H4Q0 40 0 38Z" fill="#b97a42" /><path d="M0 24H1000M60 9H400M520 14H900" stroke="#a8683a" strokeWidth="1.500" fill="none" opacity=".6" />
          </svg>
          <div className="relative grid h-full grid-cols-4 gap-1.5 pc:grid-cols-8 pc:grid-rows-1 pc:gap-[1.100%] pc:px-[1.600%] pc:pb-[clamp(10px,1.500vh,20px)] ks:grid-cols-2 ks:grid-rows-4">
            {VARLIK.map((v) => dolu.includes(v.id) ? (
              <span key={v.id} className="min-h-[72px] min-w-0 rounded-[14px] border-2 border-dashed border-[#c98f55]/70 bg-[#fff6e6]/50 gen:min-h-0" aria-hidden />
            ) : (
              <Tasi key={v.id} id={v.id} ad={v.ad} sinif="relative flex min-h-[72px] w-full min-w-0 cursor-grab touch-none flex-col items-center justify-center gap-0.5 rounded-[14px] border-2 border-[#efc48f] bg-[#fffaf0] px-1 py-1 shadow-[0_3px_9px_rgba(120,70,30,.24)] active:cursor-grabbing aria-pressed:border-[#f08a1c] aria-pressed:shadow-[0_0_0_3px_rgba(255,160,50,.45)] gen:min-h-0 ks:py-0" stil={{}}>
                <img src={`${P}${v.id}.webp`} alt="" draggable={false} className="pointer-events-none h-[clamp(36px,9vw,62px)] w-[86%] object-contain gen:h-0 gen:min-h-0 gen:flex-1" />
                <span className="pointer-events-none text-center text-[clamp(13px,2.200vw,18px)] font-extrabold leading-tight text-[#3a2413] pc:text-[clamp(13px,1.020vw,21px)] ks:text-[12px]">{v.ad}</span>
              </Tasi>
            ))}
          </div>
        </div>

        <Rehber
          metin={metin}
          hata={p.mesaj?.hata}
          tilki={`${P}tilki.webp`}
          okunus={`2 adımın ${Math.min(p.adim, 2)} tanesi bitti`}
          gruplar={[{ baslik: 'DOĞAL ÇEVRE', renk: '#2f6b34', maddeler: liste('dogal') }, { baslik: 'YAPAY ÇEVRE', renk: '#1f4f86', maddeler: liste('yapay') }]}
          alt={`${dolu.length}/8 varlık yerleşti`}
        />

        <div className={`${bitti ? 'flex' : 'hidden'} sticky bottom-2 z-20 order-5 justify-center pc:static pc:order-3 pc:flex ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`}>
          <AnaDugme hazir={bitti} nabiz={bitti} onClick={tamamla}>Deneyi Tamamla! <Obj name="rocket" size={34} shadow={false} /></AnaDugme>
        </div>
      </div>
    </TasimaAlani>
  )
}
