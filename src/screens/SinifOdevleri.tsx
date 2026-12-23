/** ÖĞRETMEN → SINIF → ÖDEVLER: sınıfa yüklenen bütün ödevler; kim yaptı, kim yapmadı, kaç doğru, geç mi; ortak çalışmada kim hangi soruları yaptı */
import { useState } from 'react'
import { sinifOdevSil } from '../bulut/sinifOdev'
import { sinifDokumu, type SinifOdevi } from '../odev/sinifOdevi'
import { sonYazi } from '../odev/odev'
import { sfx } from '../audio/sfx'

const SOFT = '#5b6486'
const acik = 'min-h-[44px] rounded-full border-2 border-[#b9a8ee] bg-white px-4 text-[14.5px] font-extrabold transition active:scale-95'
const gun = (t: string) => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })

export function SinifOdevleri({ odevler, adlar, yenile }: { odevler: SinifOdevi[]; /** sınıftaki öğrenciler: kimlik → takma ad */ adlar: Map<string, string>; yenile: () => void }) {
  const [ac, setAc] = useState<string | null>(null)
  const [cevap, setCevap] = useState<string | null>(null)
  const [emin, setEmin] = useState(false)
  const [not, setNot] = useState('')
  if (!odevler.length) return <p className="py-2 text-[15px] font-semibold" style={{ color: SOFT }}>Bu sınıfa henüz ödev vermedin. Verdiğin ödevler öğrencilerin ana sayfasına kendiliğinden düşer.</p>
  return (
    <ul className="flex flex-col gap-2">
      {odevler.map((o) => {
        const d = sinifDokumu(o, [...adlar.keys()])
        const acikMi = ac === o.id
        const gruplar = o.gruplar ? [...new Set(d.satirlar.map((x) => x.grup!))] : [undefined]
        return (
          <li key={o.id} className="overflow-hidden rounded-[18px] border-2 border-[#e6defb] bg-white">
            <button onClick={() => { sfx('tap'); setAc(acikMi ? null : o.id); setEmin(false); setCevap(null) }} aria-expanded={acikMi} aria-label={`${o.odev.baslik}: ${d.teslim} / ${d.satirlar.length} öğrenci yaptı`} className="flex min-h-[60px] w-full items-center gap-3 px-3 py-2 text-left">
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] font-extrabold leading-tight">{o.odev.baslik}</span>
                <span className="block text-[14px] font-semibold" style={{ color: SOFT }}>{o.gruplar ? 'Ortak çalışma · ' : ''}{o.odev.sorular.length} soru · {gun(o.tarih)}{o.odev.son ? ` · ${sonYazi(o.odev.son)}` : ''}</span>
              </span>
              <span className="shrink-0 text-right leading-tight"><b className="mk-display block text-[18px]">{d.teslim}/{d.satirlar.length}</b><span className="text-[13px] font-bold" style={{ color: SOFT }}>{d.ortalama === null ? 'yaptı' : `%${d.ortalama} doğru`}</span></span>
              <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 transition ${acikMi ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
            </button>
            {acikMi && (
              <div className="border-t-2 border-[#efe8fb] px-3 pb-3">
                {gruplar.map((g) => {
                  const s = d.satirlar.filter((x) => x.grup === g)
                  return (
                    <section key={g ?? 'hepsi'} aria-label={g ?? 'Öğrenciler'}>
                      {g && <h4 className="pt-2.5 text-[15px] font-extrabold text-[#5b3fd6]">{g} · {s.filter((x) => x.teslim).length}/{s.length} bölüm bitti</h4>}
                      <ul className="divide-y-2 divide-[#f3eefc]">
                        {s.map((x) => (
                          <li key={x.id} className="py-2">
                            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                              <span className="min-w-[130px] flex-1 text-[15.5px] font-extrabold leading-tight">{adlar.get(x.id)}{g && <span className="block text-[13.5px] font-semibold" style={{ color: SOFT }}>{x.sorular.map((q) => q + 1).join(', ')}. sorular</span>}</span>
                              {x.teslim ? (
                                <>
                                  <span className="text-[14px] font-semibold" style={{ color: SOFT }}>{gun(x.teslim.tarih)}{x.teslim.deneme > 1 ? ` · ${x.teslim.deneme}. deneme` : ''}{x.gec && <b className="text-[#b85f0c]"> · Geç</b>}</span>
                                  <span className="rounded-full bg-[#e3f5d6] px-3 py-1 text-[14.5px] font-extrabold text-[#1f7a35]">{x.teslim.puanlanan ? `${x.teslim.dogru}/${x.teslim.puanlanan} doğru` : 'Yaptı'}</span>
                                  <button onClick={() => { sfx('tap'); setCevap(cevap === x.id ? null : x.id) }} aria-expanded={cevap === x.id} aria-label={`${adlar.get(x.id)}: cevapları gör`} className="min-h-[44px] px-1 text-[14.5px] font-extrabold text-[#5b3fd6] underline">Cevaplar</button>
                                </>
                              ) : <span className="rounded-full bg-[#fdeceb] px-3 py-1 text-[14.5px] font-extrabold text-[#b8302c]">Yapmadı</span>}
                            </span>
                            {x.teslim && cevap === x.id && (
                              <ol className="mt-1.5 flex flex-col gap-1 rounded-[14px] bg-[#f8f5fe] p-3 text-[14.5px] font-semibold">
                                {x.sorular.map((q, i) => {
                                  const c = x.teslim!.cevaplar[i], k = x.teslim!.durum[i], soru = o.odev.sorular[q]
                                  return <li key={q} className="break-words"><b style={{ color: k === '1' ? '#1f7a35' : k === '0' ? '#b8302c' : SOFT }}>{q + 1}. {k === '1' ? 'Doğru' : k === '0' ? 'Yanlış' : 'Açık uçlu'}:</b> {typeof c === 'number' ? (soru.secenekler?.[c] ?? '-') : c || '-'}</li>
                                })}
                              </ol>
                            )}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )
                })}
                {d.sorular.some((q) => q.dogru + q.yanlis > 0) && (
                  <div className="mt-2 rounded-[14px] bg-[#f8f5fe] p-3">
                    <h4 className="text-[14.5px] font-extrabold">Sorularda doğru yapanlar</h4>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">{d.sorular.map((q, i) => { const t = q.dogru + q.yanlis; return t ? <li key={i} className="rounded-full px-2.5 py-1 text-[13.5px] font-extrabold" style={q.dogru / t < 0.5 ? { background: '#fdeceb', color: '#b8302c' } : { background: '#e3f5d6', color: '#1f7a35' }}>{i + 1}. soru {q.dogru}/{t}</li> : null })}</ul>
                  </div>
                )}
                {emin
                  ? <p className="mt-3 flex flex-wrap items-center gap-2 text-[14.5px] font-bold">Ödev ve sonuçları silinsin mi? <button onClick={async () => { const r = await sinifOdevSil(o.id); setEmin(false); setNot(r.ok ? '' : r.hata); yenile() }} className={`${acik} text-[#b3261e]`}>Evet, sil</button><button onClick={() => setEmin(false)} className={acik}>Vazgeç</button></p>
                  : <button onClick={() => { sfx('tap'); setEmin(true) }} aria-label={`${o.odev.baslik} ödevini sil`} className={`mt-3 ${acik} text-[#b3261e]`}>Ödevi sil</button>}
                {not && <p role="status" className="mt-2 text-[14.5px] font-bold text-[#b3261e]">{not}</p>}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
