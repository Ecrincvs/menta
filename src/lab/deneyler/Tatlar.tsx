/**
 * 11. DENEY — Tat Alma Duyumuz (referans: docs/reference/lab-11-tatlar.jpg)
 * Sekiz besin, dilin renkli tat bölgelerine yerleştirilir (bölgeler proje sahibinin tasarımıdır, 2026-12-21).
 * Tat haritası bilimsel olarak eski bir yanlıştır; "Neden Böyle Oldu?" bölümünde dilin her yerinin bütün tatları aldığı söylenir.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Resimler scripts/art/lab-11-tatlar.py ile kesilir.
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

const P = '/assets/art/lab/11/'
type Tat = 'eksi' | 'tuzlu' | 'aci' | 'tatli'
/** alan: dildeki renkli bölge (dilin çizgisiyle kırpılır) · oval: besinin konduğu yerler · etiket: geniş ekranda dilin yanındaki yazı ve çizgisi */
interface Oval { x: number; y: number; rx: number; ry: number; aci?: number; ad?: string }
const TATLAR: { id: Tat; ad: string; renk: string; acik: string; alan: string[]; oval: Oval[]; etiket: { yer: string; x: number; y: number; ok: [number, number, number, number] }[] }[] = [
  { id: 'aci', ad: 'Acı', renk: '#6b3796', acik: '#a565cf', alan: ['M664 270H936L905 318Q860 370 800 370 740 370 695 318Z'], oval: [{ x: 800, y: 331, rx: 65, ry: 30 }], etiket: [{ yer: 'Dilin Arkası', x: 1048, y: 228, ok: [984, 235, 857, 318] }] },
  { id: 'eksi', ad: 'Ekşi', renk: '#3f7d16', acik: '#82c63c', alan: ['M698 300Q732 338 729 376 726 404 712 416L664 432V300Z', 'M902 300Q868 338 871 376 874 404 888 416L936 432V300Z'], oval: [{ x: 702, y: 366, rx: 22, ry: 43, aci: 8, ad: 'sol' }, { x: 898, y: 366, rx: 22, ry: 43, aci: -8, ad: 'sağ' }], etiket: [{ yer: 'Dilin Arka Yanları', x: 541, y: 340, ok: [630, 344, 699, 370] }, { yer: 'Dilin Arka Yanları', x: 1060, y: 344, ok: [970, 348, 901, 370] }] },
  { id: 'tuzlu', ad: 'Tuzlu', renk: '#b85a08', acik: '#ff9d3c', alan: ['M664 432L712 416Q728 468 770 486L742 502 726 560H664Z', 'M936 432L888 416Q872 468 830 486L858 502 874 560H936Z'], oval: [{ x: 719, y: 454, rx: 21, ry: 41, aci: -24, ad: 'sol' }, { x: 881, y: 454, rx: 21, ry: 41, aci: 24, ad: 'sağ' }], etiket: [{ yer: 'Dilin Ön Yanları', x: 584, y: 482, ok: [668, 482, 713, 458] }] },
  { id: 'tatli', ad: 'Tatlı', renk: '#c22f5c', acik: '#ff6b91', alan: ['M726 560L742 502Q800 462 858 502L874 560Z'], oval: [{ x: 800, y: 513, rx: 53, ry: 26 }], etiket: [{ yer: 'Dilin Ucu', x: 1010, y: 482, ok: [956, 484, 846, 513] }] },
]
interface Besin { id: string; ad: string; tat: Tat; dogru: string; ipucu: string }
const BESIN: Besin[] = [
  { id: 'limon', ad: 'Limon', tat: 'eksi', dogru: 'Doğru! Limon ekşidir.', ipucu: 'Limonu ısırınca yüzümüz buruşur. Yeniden düşün.' },
  { id: 'bal', ad: 'Bal', tat: 'tatli', dogru: 'Doğru! Bal tatlıdır.', ipucu: 'Balda çok şeker vardır. Yeniden düşün.' },
  { id: 'kraker', ad: 'Tuzlu Kraker', tat: 'tuzlu', dogru: 'Doğru! Krakerin üstünde tuz var.', ipucu: 'Krakerin adına dikkat et!' },
  { id: 'biber', ad: 'Acı Biber', tat: 'aci', dogru: 'Doğru! Biberin yakmasına da acı deriz. Bu aslında bir histir.', ipucu: 'Bu biber ağzımızı yakar. Yeniden düşün.' },
  { id: 'cikolata', ad: 'Çikolata', tat: 'tatli', dogru: 'Doğru! Çikolata tatlıdır.', ipucu: 'Sütlü çikolatada çok şeker vardır.' },
  { id: 'tursu', ad: 'Turşu', tat: 'eksi', dogru: 'Doğru! Turşu sirkeyle ekşir.', ipucu: 'Turşunun suyunda sirke ya da limon vardır.' },
  { id: 'zeytin', ad: 'Zeytin', tat: 'tuzlu', dogru: 'Doğru! Zeytin tuzlu suda bekletilir.', ipucu: 'Zeytin tuzlu suda bekletilir. Yeniden düşün.' },
  { id: 'kahve', ad: 'Kahve', tat: 'aci', dogru: 'Doğru! Şekersiz kahve acıdır. Onu büyükler içer.', ipucu: 'Bu kahvede hiç şeker yok. Yeniden düşün.' },
]
const TEPSI = { x: 330, y: 588, w: 940, h: 112 }
const BASLIK = { x: 520, y: 84, w: 560, h: 50 }
/** dilin çizgisi */
const DIL = 'M800 301C772 291 754 288 736 288 709 288 692 309 680 339 670 366 672 396 679 435 688 476 706 512 732 530 757 544 778 548 800 548 822 548 843 544 868 530 894 512 912 476 921 435 928 396 930 366 920 339 908 309 891 288 864 288 846 288 828 291 800 301Z'

export function TatlarDeneyi(p: YeniDeneyProps) {
  const [biten, setBiten] = useState<string[]>([])
  const kadraj = useKadraj({ w: 1600, h: 816 }, { x: 572, y: 128, w: 456, h: 440 }, true)
  const bitti = biten.length === BESIN.length
  const konan = (t: Tat) => biten.filter((b) => BESIN.find((x) => x.id === b)!.tat === t)
  const son = BESIN.find((b) => b.id === biten.at(-1))
  const birak = (id: string, hedef: string) => {
    const besin = BESIN.find((b) => b.id === id)!
    if (biten.includes(id)) return
    if (besin.tat !== hedef) return p.hata(besin.ipucu)
    const yeni = [...biten, id]
    setBiten(yeni)
    labSes('ding')
    p.soyle(besin.dogru)
    if (yeni.length === 4) p.bitir(0)
    if (yeni.length === 8) p.bitir(1)
  }
  const metin = p.mesaj?.metin ?? (bitti ? 'Harika! Dört tadı da tanıdın.' : biten.length ? 'Sıradaki besini seç. Tadı nasıl?' : 'Besinleri dildeki doğru tat bölgesine yerleştir. Tatlı, ekşi, tuzlu ve acıyı bulabilir misin?')

  return (
    <TasimaAlani birak={birak}>
      <div className="relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
        <div ref={kadraj.ref} className="relative order-3 max-h-[92vw] min-h-[250px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] gen:absolute gen:inset-0 gen:max-h-none gen:min-h-0 gen:rounded-none gen:border-0">
          <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Dilin tat bölgeleri. ${biten.length} besin yerleşti`} className="absolute inset-0 h-full w-full select-none" fontFamily="Nunito, sans-serif" textAnchor="middle">
            <image href={`${P}oda.webp`} width="1600" height="816" />
            <defs><clipPath id="tat-dil"><path d={DIL} /></clipPath></defs>
            <g clipPath="url(#tat-dil)">
              {TATLAR.map((t) => t.alan.map((d) => <path key={d} d={d} fill={t.acik} opacity=".62" />))}
              {son && TATLAR.find((t) => t.id === son.tat)!.alan.map((d) => <motion.path key={son.id + d} d={d} fill="#fffbe0" initial={{ opacity: 0.85 }} animate={{ opacity: 0 }} transition={{ duration: 1.1 }} />)}
            </g>
            {TATLAR.map((t) => {
              const l = konan(t.id)
              const cift = t.oval.length === 2
              return (
                <g key={t.id}>
                  {t.oval.map((o, i) => (
                    <g key={i} transform={`translate(${o.x} ${o.y})`}>
                      <g transform={`rotate(${o.aci ?? 0})`}>
                        <ellipse rx={o.rx} ry={o.ry} fill="#fff" opacity=".5" />
                        <ellipse rx={o.rx - 4} ry={o.ry - 4} fill="none" stroke={t.renk} strokeWidth="2.500" strokeDasharray="8 6" />
                        {cift && !l[i] && <text transform={`rotate(${i ? 90 : -90})`} y="6.500" fontSize="18.500" fontWeight="900" fill={t.renk} className="pc:hidden">{t.ad.toLocaleUpperCase('tr')}</text>}
                      </g>
                      {!cift && !l.length && <text y="8" fontSize="24" fontWeight="900" fill={t.renk}>{t.ad.toLocaleUpperCase('tr')}</text>}
                      {(cift ? l.slice(i, i + 1) : l).map((b, n) => (
                        <motion.image key={b} href={`${P}${b}.webp`} x={(cift || l.length === 1 ? 0 : n ? 27 : -27) - 23} y="-22" width="46" height="44" initial={{ scale: 0.3 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5 }} />
                      ))}
                    </g>
                  ))}
                  {t.etiket.map((e) => (
                    <g key={e.x} className="hidden pc:block" fontWeight="900">
                      <path d={`M${e.ok[0]} ${e.ok[1]}L${e.ok[2]} ${e.ok[3]}`} stroke="#fffaf0" strokeWidth="6" strokeLinecap="round" /><path d={`M${e.ok[0]} ${e.ok[1]}L${e.ok[2]} ${e.ok[3]}`} stroke="#6b3a1c" strokeWidth="2.600" strokeLinecap="round" /><circle cx={e.ok[2]} cy={e.ok[3]} r="5" fill="#6b3a1c" />
                      <text x={e.x} y={e.y} fontSize="20" fill="#5a2f12">{e.yer}</text><text x={e.x} y={e.y + 28} fontSize="26" fill={t.renk}>{t.ad.toLocaleUpperCase('tr')}</text>
                    </g>
                  ))}
                  {t.oval.map((o, i) => <Hedef key={i} id={t.id} ad={`${t.ad} bölgesi${o.ad ? `, ${o.ad}` : ''}`}><ellipse cx={o.x} cy={o.y} rx={o.rx + 5} ry={o.ry + 4} transform={`rotate(${o.aci ?? 0} ${o.x} ${o.y})`} fill="transparent" /></Hedef>)}
                </g>
              )
            })}
          </svg>
        </div>

        <p aria-hidden className="pointer-events-none absolute left-[var(--l)] top-[var(--t)] hidden h-[var(--h)] w-[var(--w)] items-end justify-center whitespace-nowrap text-[clamp(18px,1.700vw,34px)] font-black text-[#6b3410] pc:flex" style={kadraj.yer(BASLIK)}>DİLİN TAT BÖLGELERİ</p>

        {/* tepsi: geniş ekranda masadaki tepside, telefonda sahnenin altında, yatay telefonda solda */}
        <div data-yan className="relative z-20 order-4 grid grid-cols-4 gap-1.5 pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:h-[var(--h)] pc:w-[var(--w)] pc:grid-cols-8 pc:grid-rows-1 pc:gap-[1.300%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:grid-cols-2 ks:grid-rows-4 ks:rounded-[16px] ks:border-2 ks:border-[#f3cfae] ks:bg-[#fbeedd] ks:p-1.5" style={kadraj.sigan(TEPSI)}>
          {BESIN.map((b) => biten.includes(b.id) ? (
            <span key={b.id} className="min-h-[72px] min-w-0 rounded-[14px] border-2 border-dashed border-[#a8703a]/70 bg-[#fff6e6]/40 gen:min-h-0" aria-hidden />
          ) : (
            <Tasi key={b.id} id={b.id} ad={b.ad} sinif="relative flex min-h-[72px] w-full min-w-0 cursor-grab touch-none flex-col items-center justify-center gap-0.5 rounded-[14px] border-2 border-[#f3dcc0] bg-[#fffaf0] px-0.5 py-1 shadow-[0_3px_8px_rgba(120,70,30,.26)] active:cursor-grabbing gen:min-h-0 ks:py-0" stil={{}}>
              <img src={`${P}${b.id}.webp`} alt="" draggable={false} className="pointer-events-none h-[clamp(36px,9vw,62px)] w-[80%] object-contain gen:h-0 gen:min-h-0 gen:flex-1" />
              <span className="pointer-events-none whitespace-nowrap text-center text-[clamp(12.500px,2.200vw,18px)] font-extrabold leading-tight tracking-[-0.02em] text-[#3a2413] pc:text-[clamp(12.500px,0.980vw,20px)] ks:text-[12px]">{b.ad}</span>
            </Tasi>
          ))}
        </div>

        <Rehber
          metin={metin}
          hata={p.mesaj?.hata}
          tilki={`${P}tilki.webp`}
          okunus={`2 adımın ${Math.min(p.adim, 2)} tanesi bitti`}
          gruplar={[{ baslik: 'TAT HARİTASI', renk: '#8a4310', maddeler: TATLAR.map((t): [boolean, string] => {
            const l = BESIN.filter((b) => b.tat === t.id && biten.includes(b.id)).map((b) => b.ad)
            return [l.length === 2, l.length ? `${t.ad}: ${l.join(', ')}` : `${t.ad} bölgesi`]
          }) }]}
          alt={`${biten.length}/8 besin yerleşti`}
        />

        <div className={`${bitti ? 'flex' : 'hidden'} sticky bottom-2 z-20 order-5 justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[5px] ks:left-1/2 ks:-translate-x-1/2`} style={kadraj.sigan(TEPSI)}>
          <AnaDugme hazir={bitti} nabiz={bitti} onClick={p.sonuca}>Deneyi Tamamla! <Obj name="rocket" size={34} shadow={false} /></AnaDugme>
        </div>
      </div>
    </TasimaAlani>
  )
}
