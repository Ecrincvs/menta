/**
 * 18. DENEY — Besin İçerikleri Testi (referans: docs/reference/lab-18-besin-testi.jpg)
 * İyot karbonhidratı (mavi-mor), biüret proteini (mavi → mor), kâğıt yağı (saydam leke) gösterir.
 * Sahne koordinatı referansın 1600 px'lik görünümüdür (y − 84). Masa ve sonuç resimleri scripts/art/lab-18-besin.py ile kesilir; test edilince sonuç resmi yerine oturur.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { AnaDugme } from '../DeneyDuzeni'
import { Obj } from '../../components/ui/Obj'
import { useSonra } from '../parcalar'
import { labSes } from '../soundEffects'
import type { YeniDeneyProps } from './Fasulye'
import { useKadraj } from './kadraj'
import { Rehber } from './Rehber'
import { SahneAlti } from './SahneAlti'

const P = '/assets/art/lab/18/'
type Test = 'iyot' | 'biuret' | 'kagit'
type Kutu = [number, number, number, number]
interface Besin { id: string; ad: string; test: Test; /** sonuç resminin yeri */ yer: Kutu; resim: string; /** damlanın düştüğü ya da sürülen nokta */ x: number; y: number; soz: string }
const TEST: { id: Test; ad: string; madde: string; kime: string; balon: [string, string]; bx: number; by: number; bg: string; kenar: string }[] = [
  { id: 'iyot', ad: 'İyot Damlat', madde: 'Karbonhidrat', kime: 'ekmeğe ve patatese', balon: ['Mavi-Mor Oldu:', 'Karbonhidrat Var!'], bx: 306, by: 454, bg: '#e9e4fb', kenar: '#6a5ac0' },
  { id: 'biuret', ad: 'Biüret Damlat', madde: 'Protein', kime: 'yumurta akına ve süte', balon: ['Maviden Mora Döndü:', 'Protein Var!'], bx: 630, by: 456, bg: '#f4dcf8', kenar: '#a03cb4' },
  { id: 'kagit', ad: 'Kâğıda Sür', madde: 'Yağ', kime: 'cevizi ve tereyağını', balon: ['Saydam Leke Kaldı:', 'Yağ Var!'], bx: 966, by: 262, bg: '#fdf0c8', kenar: '#d39a2e' },
]
const BESIN: Besin[] = [
  { id: 'ekmek', ad: 'Ekmek', test: 'iyot', yer: [76, 411, 136, 83], resim: 't-ekmek', x: 142, y: 422, soz: 'Ekmek mavi-mor oldu! Ekmekte karbonhidrat var.' },
  { id: 'yumurta', ad: 'Yumurta Akı', test: 'biuret', yer: [634, 306, 46, 112], resim: 't-yumurta', x: 656, y: 250, soz: 'Yumurta akı mora döndü! Yumurta akında protein var.' },
  { id: 'ceviz', ad: 'Ceviz', test: 'kagit', yer: [958, 340, 102, 58], resim: 't-leke', x: 1010, y: 368, soz: 'Cevizi sürdük, saydam leke kaldı. Cevizde yağ var.' },
  { id: 'patates', ad: 'Patates', test: 'iyot', yer: [308, 341, 54, 45], resim: 't-patates', x: 334, y: 352, soz: 'Patates mavi-mor oldu! Patateste karbonhidrat var.' },
  { id: 'sut', ad: 'Süt', test: 'biuret', yer: [712, 316, 46, 100], resim: 't-sut', x: 733, y: 288, soz: 'Süt mora döndü! Sütte protein var.' },
  { id: 'tereyagi', ad: 'Tereyağı', test: 'kagit', yer: [936, 432, 46, 27], resim: 't-leke', x: 958, y: 444, soz: 'Tereyağı kâğıtta saydam leke bıraktı. Tereyağında yağ var.' },
]
const KARTLAR = { x: 150, y: 566, w: 1050, h: 112 }

export function BesinTestiDeneyi(p: YeniDeneyProps) {
  const [test, setTest] = useState<Test | null>(null)
  const [biten, setBiten] = useState<string[]>([])
  const [calisan, setCalisan] = useState<Besin | null>(null)
  const sonra = useSonra()
  const kadraj = useKadraj({ w: 1600, h: 816 }, { x: 16, y: 148, w: 1222, h: 520 }, true, 1230)
  const bitti = p.adim >= 4
  const sira = TEST[p.adim] as (typeof TEST)[number] | undefined

  const testSec = (t: Test) => {
    if (calisan) return
    if (sira && t !== sira.id && TEST.findIndex((x) => x.id === t) > p.adim) return p.soyle(`Önce “${sira.ad}” ile ${sira.madde.toLocaleLowerCase('tr')} arayalım.`)
    labSes('pop'); setTest(t)
  }
  const dene = (b: Besin) => {
    if (calisan) return
    if (!test) return p.soyle(sira ? `Önce “${sira.ad}” düğmesine dokun.` : 'Bir test seç, sonra besine dokun.')
    const t = TEST.find((x) => x.id === test)!
    if (b.test !== test) return p.soyle(`“${t.ad}” testini ${t.kime} uygulayalım.`)
    if (biten.includes(b.id)) return p.soyle(b.soz)
    setCalisan(b)
    sonra(700, () => labSes(test === 'kagit' ? 'cizz' : 'damla'))
    sonra(1500, () => setBiten((l) => [...l, b.id]))
    sonra(2300, () => {
      labSes('ding'); setCalisan(null); p.soyle(b.soz)
      if (BESIN.filter((x) => x.test === test && x.id !== b.id).every((x) => biten.includes(x.id))) { p.bitir(TEST.indexOf(t)); if (p.adim < 3) setTest(null) }
    })
  }
  const sonuc = () => {
    if (calisan) return
    if (p.adim < 3) return p.soyle(`Önce “${sira!.ad}” testini bitirelim.`)
    labSes('ding'); p.soyle('Ekmek ve patateste karbonhidrat, yumurta akı ve sütte protein, ceviz ve tereyağında yağ bulduk!'); p.bitir(3)
  }
  const istek = sira ? (test === sira.id ? `Şimdi ${sira.kime} ${sira.id === 'kagit' ? 'dokun, kâğıda sür' : 'damlat'}. ${sira.madde} var mı?` : ['Besinlerde karbonhidrat arayalım. “İyot Damlat”ı seç!', 'Sıra proteinde! “Biüret Damlat”ı seç.', 'Şimdi yağ arayalım. “Kâğıda Sür”ü seç.'][p.adim]) : p.adim === 3 ? 'Bütün testler bitti. Sonuçlara bakalım!' : 'Harika! Besinlerin içinde ne olduğunu buldun.'
  const halka = 'border-[#ff9d2e] ring-4 ring-[#ff9d2e]/40'
  const ortak = 'flex min-w-0 items-center justify-center rounded-[12px] border-[3px] font-extrabold leading-[1.080] text-[#3a2413] active:scale-95'

  return (
    <div className="lab-dik [--tepsi:36vh] relative flex flex-1 flex-col gap-2 gen:block gen:min-h-[480px] gen:overflow-hidden ks:min-h-[250px]">
      <div ref={kadraj.ref} className="relative order-3 max-h-[66vw] min-h-[130px] w-full flex-1 overflow-hidden rounded-[20px] border-[3px] border-[#f0c39b] pc:absolute pc:inset-0 pc:max-h-none pc:min-h-0 pc:rounded-none pc:border-0 ks:absolute ks:bottom-[4%] ks:left-[calc(1.200%+210px)] ks:right-[calc(1.700%+min(168px,21%)+6px)] ks:top-[4%] ks:max-h-none ks:min-h-0 ks:w-auto ks:rounded-[16px]">
        <svg viewBox={kadraj.viewBox} preserveAspectRatio="xMidYMid slice" role="group" aria-label={`Masada üç test tepsisi. ${biten.length} besin test edildi`} className="absolute inset-0 h-full w-full select-none" fontFamily="Nunito, sans-serif">
          <image href={`${P}sinif.webp`} width="1600" height="816" />
          <SahneAlti resim={`${P}sinif.webp`} h={816} uzat={kadraj.uzat} />
          <Tepsiler biten={biten} calisan={calisan} secili={test} dene={dene} bekleyen={sira && test === sira.id && !calisan ? sira.id : null} />
        </svg>
      </div>

      {/* testler ve besinler: geniş ekranda masanın önünde, telefonda altta, yatay telefonda solda */}
      <div data-yan className={`${bitti ? 'kp:hidden' : ''} relative z-20 order-4 flex flex-col gap-1.5 rounded-[16px] bg-[#fbeedd]/95 p-1.5 shadow-[0_4px_12px_rgba(90,50,20,0.25)] pc:absolute pc:left-[var(--l)] pc:top-[var(--t)] pc:h-[max(var(--h),104px)] pc:w-[var(--w)] pc:gap-[7%] pc:px-[1.500%] pc:py-[0.900%] ks:absolute ks:bottom-[4%] ks:left-[1.200%] ks:top-[4%] ks:w-[204px] ks:border-2 ks:border-[#f3cfae]`} style={kadraj.sigan(KARTLAR)}>
        <div className="grid grid-cols-3 gap-1.5 pc:min-h-0 pc:flex-1 pc:grid-cols-4 pc:gap-[1.500%] ks:min-h-0 ks:flex-1 ks:gap-1">
          {TEST.map((t) => (
            <button key={t.id} onClick={() => testSec(t.id)} aria-label={t.ad} aria-pressed={test === t.id} className={`${ortak} min-h-[48px] gap-1 px-1 text-[clamp(13px,3.400vw,19px)] pc:min-h-0 pc:gap-2 pc:text-[clamp(14px,1.150vw,23px)] ks:min-h-0 ks:flex-col ks:gap-0 ks:text-[11.500px] ${test === t.id ? 'border-[#8a5bd6] bg-[#efe6ff]' : `bg-[#fffdf8] ${sira?.id === t.id && !calisan ? halka : 'border-[#efd9bd]'}`}`}>
              <img src={`${P}${t.id === 'kagit' ? 'kagit.svg' : `damla-${t.id}.webp`}`} alt="" draggable={false} className="h-[24px] w-auto shrink-0 pc:h-[74%] ks:h-[40%] ks:min-h-0" />{t.ad}
            </button>
          ))}
          <button onClick={sonuc} aria-label="Sonuçları Gör!" className={`${ortak} col-span-3 min-h-[40px] gap-1.5 bg-[#fffdf8] px-1 text-[clamp(14px,3.600vw,19px)] pc:col-span-1 pc:min-h-0 pc:text-[clamp(14px,1.150vw,23px)] ks:hidden ${p.adim === 3 ? halka : 'border-[#efd9bd]'}`}><Obj name="magnifier" size={24} shadow={false} />Sonuçları Gör!</button>
        </div>
        <div className="grid grid-cols-3 gap-1.5 pc:min-h-0 pc:flex-1 pc:grid-cols-6 pc:gap-[1.200%] ks:min-h-0 ks:flex-[2] ks:gap-1">
          {BESIN.map((b) => {
            const t = TEST.find((x) => x.id === b.test)!, tamam = biten.includes(b.id)
            return (
              <button key={b.id} onClick={() => dene(b)} aria-label={b.ad} className={`${ortak} relative min-h-[48px] gap-1 px-1 text-[clamp(13px,3.400vw,18px)] pc:min-h-0 pc:gap-1.5 pc:text-[clamp(13px,1.050vw,21px)] ks:min-h-0 ks:flex-col ks:gap-0 ks:text-[11.500px] ${calisan?.id === b.id ? halka : ''}`} style={{ background: tamam ? t.bg : '#fffdf8', borderColor: calisan?.id === b.id ? undefined : tamam ? t.kenar : '#efd9bd' }}>
                <img src={`${P}${b.id}.webp`} alt="" draggable={false} className="h-[28px] w-auto max-w-[34px] shrink-0 object-contain pc:h-[78%] pc:max-w-[30%] ks:h-[46%] ks:min-h-0" />{b.ad}
              </button>
            )
          })}
        </div>
        {p.adim === 3 && <button onClick={sonuc} aria-label="Sonuçları gör" className={`${ortak} hidden min-h-[36px] bg-[#fffdf8] text-[13px] ks:flex ${halka}`}>Sonuçları Gör!</button>}
      </div>

      <Rehber
        metin={p.mesaj?.metin ?? istek}
        hata={p.mesaj?.hata}
        tilki={`${P}tilki.webp`}
        okunus={`4 adımın ${Math.min(p.adim, 4)} tanesi bitti`}
        gruplar={[{ baslik: 'BESİN TESTLERİ', renk: '#8a4310', maddeler: [[p.adim > 0, 'Karbonhidrat: ekmek, patates'], [p.adim > 1, 'Protein: yumurta akı, süt'], [p.adim > 2, 'Yağ: ceviz, tereyağı'], [p.adim > 3, 'Sonuçları gör']] }]}
        alt={`${biten.length}/6 besin test edildi`}
      />

      <div className={`${bitti ? 'flex' : 'hidden'} z-20 order-5 items-center justify-center pc:absolute pc:bottom-[1.500%] pc:left-[var(--l)] pc:w-[var(--w)] ks:absolute ks:bottom-[calc(4%+7px)] ks:left-[calc(1.200%+216px)] ks:right-[calc(1.700%+min(168px,21%)+12px)]`} style={kadraj.sigan({ x: 300, y: 706, w: 720, h: 80 })}>
        <AnaDugme nabiz onClick={p.sonuca}>Deneyi Tamamla</AnaDugme>
      </div>
    </div>
  )
}

function Tepsiler({ biten, calisan, secili, dene, bekleyen }: { biten: string[]; calisan: Besin | null; secili: Test | null; dene: (b: Besin) => void; bekleyen: Test | null }) {
  const damla = calisan && calisan.test !== 'kagit' ? calisan : null
  const sur = calisan?.test === 'kagit' ? calisan : null
  const son = BESIN.filter((b) => biten.includes(b.id)).at(-1)
  return (
    <g>
      <g className="max-[700px]:hidden ks:hidden"><path d="M178 278 240 300" stroke="#c9a06c" strokeWidth="2.500" /><rect x="72" y="250" width="112" height="54" rx="10" fill="#fffaf0" stroke="#dcb98c" strokeWidth="2" /><text textAnchor="middle" fontSize="16.500" fontWeight="800" fill="#3a2413"><tspan x="128" y="273">İyot</tspan><tspan x="128" y="293">Çözeltisi</tspan></text></g>
      <g><rect x="706" y="428" width="54" height="25" rx="8" fill="#fffaf0" stroke="#dcb98c" strokeWidth="2" /><text x="733" y="446" textAnchor="middle" fontSize="16" fontWeight="800" fill="#3a2413">Süt</text></g>
      {/* test sonuçları yerine oturur */}
      {BESIN.map((b) => <motion.image key={b.id} href={`${P}${b.resim}.webp`} x={b.yer[0]} y={b.yer[1]} width={b.yer[2]} height={b.yer[3]} preserveAspectRatio="none" initial={false} animate={{ opacity: biten.includes(b.id) ? 1 : 0 }} transition={{ duration: 0.9 }} />)}
      {BESIN.map((b) => {
        const [x, y, w, h] = b.id === 'ceviz' ? [846, 312, 92, 88] : b.id === 'tereyagi' ? [852, 402, 112, 86] : b.id === 'patates' ? [280, 334, 122, 82] : b.id === 'yumurta' ? [636, 248, 40, 172] : b.id === 'sut' ? [708, 288, 48, 130] : b.yer
        return (
          <g key={b.id} onClick={() => dene(b)} className="cursor-pointer"><rect x={x} y={y} width={w} height={h} rx="18" fill="transparent" />
            {bekleyen === b.test && !biten.includes(b.id) && <motion.rect x={x} y={y} width={w} height={h} rx="18" fill="none" stroke="#ff9d2e" strokeWidth="4" strokeDasharray="12 9" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }} />}
          </g>
        )
      })}
      {/* damlalık: seçilen ayıraçla besinin üstüne gelir */}
      {(secili === 'iyot' || secili === 'biuret') && (
        <motion.g initial={{ x: secili === 'iyot' ? 340 : 596, y: 250, opacity: 0 }} animate={{ x: damla ? damla.x : secili === 'iyot' ? 340 : 596, y: damla ? damla.y - 34 : 250, opacity: 1 }} transition={{ duration: 0.55, ease: 'easeInOut' }}>
          <image href={`${P}damla-${secili}.webp`} x="-3" y="-93" width="84" height="95" />
          {damla && [0, 1, 2].map((i) => <motion.path key={i} d="M0 2C4 9 6 12 6 16A6 6 0 0 1-6 16C-6 12-4 9 0 2Z" fill={secili === 'iyot' ? '#a9581c' : '#3f9fd8'} stroke="#26313d" strokeWidth="1.200" initial={{ y: 0, opacity: 0 }} animate={{ y: [0, 32], opacity: [0, 1, 1, 0] }} transition={{ delay: 0.6 + i * 0.3, duration: 0.35, ease: 'easeIn' }} />)}
        </motion.g>
      )}
      {/* kâğıda sürme */}
      {sur && <motion.image href={`${P}${sur.id}.webp`} width="44" height="38" initial={{ x: sur.x - 90, y: sur.y - 40, opacity: 0 }} animate={{ x: [sur.x - 90, sur.x - 42, sur.x + 4, sur.x - 42, sur.x + 4, sur.x - 20], y: [sur.y - 40, sur.y - 30, sur.y - 22, sur.y - 16, sur.y - 22, sur.y - 60], opacity: [0, 1, 1, 1, 1, 0] }} transition={{ duration: 1.8 }} />}
      {/* sonuç balonları */}
      <AnimatePresence>{TEST.map((t) => {
        const var_ = BESIN.some((b) => b.test === t.id && biten.includes(b.id))
        if (!var_) return null
        const g = t.id === 'biuret' ? 206 : 184, parlak = son?.test === t.id
        return (
          <motion.g key={t.id} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', bounce: 0.4 }} style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }} className="pointer-events-none max-[700px]:hidden ks:hidden">
            {t.id === 'kagit' && <path d={`M${t.bx - 4} ${t.by + 22}L1004 348 ${t.bx + 24} ${t.by + 22}Z`} fill={t.bg} stroke={t.kenar} strokeWidth="2.500" />}
            <rect x={t.bx - g / 2} y={t.by - 25} width={g} height="50" rx="10" fill={t.bg} stroke={t.kenar} strokeWidth={parlak ? 3.5 : 2.5} />
            <text textAnchor="middle" fontSize="17.500" fontWeight="900" fill="#2b1c3a"><tspan x={t.bx} y={t.by - 4}>{t.balon[0]}</tspan><tspan x={t.bx} y={t.by + 16}>{t.balon[1]}</tspan></text>
          </motion.g>
        )
      })}</AnimatePresence>
    </g>
  )
}
