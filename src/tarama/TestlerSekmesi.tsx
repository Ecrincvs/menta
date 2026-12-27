/** TESTLER sayfası (menü): sınıfın bütün üniteleri ve konu tarama testleri. Öğretmen sınıf seçer, öğrenci kendi sınıfını görür. */
import { useMemo, useState } from 'react'
import { sfx } from '../audio/sfx'
import { Obj } from '../components/ui/Obj'
import { DERS_ADI } from '../plan/plan'
import type { Grade, SubjectId } from '../content/types'
import { taramaAc, taramaKilitli, useErisim } from '../odeme/erisim'
import { useGame } from '../state/store'
import { SORU_SAYISI, testKimligi } from './hesap'
import { testDuzeyi, TEST_SAYISI } from './kayit'
import { sinifinTestleri, type TestAdasi, type TestYolu } from './yollar'

const DERS_RENK: Record<SubjectId, [zemin: string, koyu: string]> = {
  turkce: ['#fde4e4', '#a32a26'], matematik: ['#e3effe', '#1d4f9c'], hayat: ['#e6f5d3', '#33691e'], fen: ['#eee4fe', '#5a2fb0'], tarih: ['#fdf0cf', '#8a5200'],
}
const HAP = 'mk-display min-h-[46px] shrink-0 whitespace-nowrap rounded-full border-2 px-5 text-[17px] transition-colors'
/** seçimler, testten dönünce aynı kalsın */
let sonDers: SubjectId | null = null
let sonSinif: Grade = 1

export function TestlerSekmesi() {
  const rol = useGame((s) => s.rol), kendi = useGame((s) => s.grade)
  const [secili, setSecili] = useState<Grade>(sonSinif)
  const [ders, setDers] = useState(sonDers)
  const ogretmen = rol === 'ogretmen'
  const sinif = ogretmen ? secili : (kendi ?? 1)
  const liste = useMemo(() => sinifinTestleri(sinif), [sinif])
  const dersler = [...new Set(liste.map((x) => x.yol.ders))]
  const acik = ders && dersler.includes(ders) ? ders : dersler[0]
  const yollar = liste.filter((x) => x.yol.ders === acik && x.adalar.length)
  return (
    <section aria-label="Testler" className="flex flex-col gap-[clamp(12px,1.6vw,20px)]">
      <header>
        <h1 className="mk-title text-[clamp(24px,2.6vw,38px)] !leading-[1.1]">Testler</h1>
        <p className="mt-1 max-w-[62ch] text-[clamp(15px,1.3vw,19px)] font-bold leading-snug text-[#3a4573]">Ünite bitince ne kadar öğrendiğini gör. Her ünitede {TEST_SAYISI} test, her testte {SORU_SAYISI[sinif]} soru var.</p>
      </header>
      {ogretmen && (
        <div className="mk-serit flex gap-2 overflow-x-auto" role="group" aria-label="Sınıf seç">
          {([1, 2, 3, 4] as Grade[]).map((g) => <button key={g} aria-pressed={g === sinif} onClick={() => { sfx('tap'); sonSinif = g; setSecili(g) }} className={`${HAP} ${g === sinif ? 'border-[#5b3fd6] bg-[#5b3fd6] text-white' : 'border-[#cdbbf6] bg-white text-[#4a2fb0]'}`}>{g}. Sınıf</button>)}
        </div>
      )}
      <div className="mk-serit flex gap-2 overflow-x-auto" role="group" aria-label="Ders seç">
        {dersler.map((d) => {
          const [zemin, koyu] = DERS_RENK[d], on = d === acik
          return <button key={d} aria-pressed={on} onClick={() => { sfx('tap'); sonDers = d; setDers(d) }} className={HAP} style={on ? { background: koyu, borderColor: koyu, color: '#fff' } : { background: zemin, borderColor: zemin, color: koyu }}>{DERS_ADI[d]}</button>
        })}
      </div>
      {!yollar.length && acik && <p className="rounded-[22px] bg-white p-6 text-center text-[18px] font-bold">{DERS_ADI[acik]} testleri hazırlanıyor.</p>}
      {yollar.map(({ yol, adalar }) => (
        <ul key={yol.id} className="grid gap-[clamp(10px,1.3vw,18px)] min-[1100px]:grid-cols-2">
          {adalar.map((a) => <Unite key={a.id} yol={yol} ada={a} zemin={DERS_RENK[yol.ders][0]} koyu={DERS_RENK[yol.ders][1]} />)}
        </ul>
      ))}
    </section>
  )
}

function Unite({ yol, ada, zemin, koyu }: { yol: TestYolu; ada: TestAdasi; zemin: string; koyu: string }) {
  const taramalar = useGame((s) => s.taramalar), yarim = useGame((s) => s.taramaYarim), rol = useGame((s) => s.rol)
  const erisim = useErisim()
  const n = SORU_SAYISI[yol.sinif]
  return (
    <li className="flex flex-col gap-3 rounded-[24px] bg-white p-[clamp(12px,1.4vw,20px)] shadow-[0_8px_20px_rgba(70,50,140,0.12)]">
      <div className="flex items-center gap-3">
        <span className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-[17px]" style={{ background: zemin }}><Obj name={ada.icon} size={34} shadow={false} /></span>
        <h2 className="min-w-0 flex-1 leading-tight">
          <span className="block text-[14px] font-extrabold" style={{ color: koyu }}>{ada.no}. {yol.birim}</span>
          <span className="mk-display block text-[clamp(18px,1.6vw,23px)]">{ada.title}</span>
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-2 min-[560px]:grid-cols-4">
        {Array.from({ length: TEST_SAYISI }, (_, i) => {
          const no = i + 1, id = testKimligi(yol.id, ada.id, no), k = taramalar[id], kilit = taramaKilitli(no, erisim, rol)
          const alt = yarim[id] ? 'Yarım kaldı' : k ? `${k.enIyi}/${n} doğru` : testDuzeyi(no)
          return (
            <button key={no} onClick={() => void taramaAc(yol.id, ada.id, no)} aria-label={`${ada.title}, ${no}. Test, ${alt}${kilit ? ', Menta Plus ile açılır' : ''}`} className="relative flex min-h-[62px] flex-col items-center justify-center rounded-[16px] border-2 px-2 py-1.5 leading-tight transition active:scale-[0.97]" style={{ borderColor: k ? '#7cc45a' : zemin, background: k ? '#eef9e7' : '#fcfbff' }}>
              <span className="mk-display text-[18px]">{no}. Test</span>
              <span className="text-[14px] font-bold" style={{ color: k ? '#2f7d14' : '#4a4f7a' }}>{alt}</span>
              {kilit && <img src="/assets/objects/crown.png" alt="" width={20} height={20} draggable={false} className="absolute right-1.5 top-1.5" />}
            </button>
          )
        })}
      </div>
    </li>
  )
}
