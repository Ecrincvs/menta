/**
 * ÖDEV İÇERİĞİ — sorular, öğrencinin cevabı ve doğrusu. Öğretmen (sınıf → ödev → öğrenci) ile öğrenci (yolladığı ödev) aynı dökümü görür.
 * Çoktan seçmelide bütün şıklar durur: doğru şık yeşil, öğrencinin yanlış seçtiği kırmızıdır.
 */
import type { OdevSoru } from '../odev/odev'

const INK = '#1b2559'
const SOFT = '#5b6486'
export interface SoruCevabi { /** ödevdeki sırası (1'den) */ no: number; soru: OdevSoru; /** verilmezse yalnız soru ve doğru cevap gösterilir */ cevap?: number | string | null; /** '1' doğru, '0' yanlış, '-' puanlanmaz */ durum?: string }

export function SoruDokumu({ sorular, kim, isaretle }: { sorular: SoruCevabi[]; /** öğretmen: yazmalı soruyu doğru/yanlış sayar */ isaretle?: (sira: number, d: '0' | '1') => void; /** öğrencinin adı; kendi ödevine bakıyorsa boş */ kim?: string }) {
  const cevapYazi = kim ? `${kim} yazdı` : 'Senin cevabın'
  return (
    <ol className="flex flex-col gap-2.5">
      {sorular.map(({ no, soru: q, cevap: v, durum: d }, sira) => (
        <li key={no} aria-label={`${no}. soru`} className="rounded-[20px] bg-white p-[clamp(12px,2vw,18px)] shadow-[0_4px_14px_rgba(70,50,140,0.09)]" style={{ color: INK }}>
          <div className="flex items-start gap-3">
            <span className="mk-display grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ece6fb] text-[15px]">{no}</span>
            <p className="min-w-0 flex-1 break-words pt-0.5 text-[16.5px] font-bold leading-snug">{q.soru}</p>
            {d === '1' && <span className="shrink-0 rounded-full bg-[#e3f5d6] px-3 py-1 text-[14px] font-bold text-[#1f7a35]">Doğru</span>}
            {d === '0' && <span className="shrink-0 rounded-full bg-[#fdeceb] px-3 py-1 text-[14px] font-bold text-[#b8302c]">Yanlış</span>}
            {d === '-' && !isaretle && <span className="shrink-0 rounded-full bg-[#fff0d8] px-3 py-1 text-[14px] font-bold text-[#8a4a00]">Öğretmenin bakacak</span>}
          </div>
          {q.gorsel && <img src={q.gorsel} alt={`${no}. sorunun görseli`} className="mt-2.5 max-h-[280px] max-w-full rounded-[12px] border border-[#e0d7f7]" />}
          {q.secenekler ? (
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {q.secenekler.map((x, k) => {
                const secti = v === k, dogru = q.dogru === k
                const harf = x.trim().toUpperCase() === 'ABCDE'[k]
                return (
                  <li key={k} className="flex flex-wrap items-center gap-x-3 gap-y-0.5 rounded-[14px] px-3 py-2 text-[15.5px] font-medium" style={{ background: dogru ? '#e3f5d6' : secti ? (d === '0' ? '#fdeceb' : '#ece6fb') : '#f8f6fd' }}>
                    <b className="mk-display w-5">{'ABCDE'[k]}</b>
                    <span className="min-w-0 flex-1 break-words">{harf ? '' : x}</span>
                    {(secti || dogru) && <span className="text-[14px] font-bold" style={{ color: dogru ? '#1f7a35' : d === '0' ? '#b8302c' : INK }}>{secti ? (kim ? `${kim} bunu seçti` : 'Senin seçimin') : ''}{secti && dogru ? ' · ' : ''}{dogru ? 'Doğru cevap' : ''}</span>}
                  </li>
                )
              })}
              {v === null && <li className="px-1 text-[14.5px] font-semibold" style={{ color: SOFT }}>Boş bırakıldı</li>}
            </ul>
          ) : (
            <div className="mt-2.5 flex flex-col gap-1.5 text-[15.5px] font-medium">
              {v !== undefined && <p className="break-words rounded-[14px] px-3 py-2" style={{ background: d === '1' ? '#e3f5d6' : d === '0' ? '#fdeceb' : '#f8f6fd' }}><span className="font-semibold" style={{ color: SOFT }}>{cevapYazi}: </span><b>{v === null || v === '' ? 'Boş bırakıldı' : v}</b></p>}
              {q.cevap ? d !== '1' && <p className="break-words rounded-[14px] bg-[#e3f5d6] px-3 py-2"><span className="font-semibold" style={{ color: SOFT }}>Doğru cevap: </span><b>{q.cevap}</b></p> : v === undefined && <p className="px-1 text-[14.5px] font-semibold" style={{ color: SOFT }}>Açık uçlu soru, puanlanmaz.</p>}
            </div>
          )}
          {/* beklenen cevabı olan soru kendiliğinden puanlanır; öğretmen isterse düzeltir (“dört” yerine “4” gibi) */}
          {isaretle && d !== undefined && !q.secenekler && q.cevap && <button onClick={() => isaretle(sira, d === '1' ? '0' : '1')} aria-label={`${no}. soru: ${d === '1' ? 'yanlış' : 'doğru'} say`} className="mt-1 min-h-[44px] px-1 text-[14.5px] font-semibold underline" style={{ color: SOFT }}>{d === '1' ? 'Yanlış say' : 'Doğru say'}</button>}
          {isaretle && d !== undefined && (q.secenekler ? q.dogru === undefined : !q.cevap) && (
            <div role="radiogroup" aria-label={`${no}. soruyu kontrol et`} className="mt-3 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[15px] font-bold">{d === '-' ? 'Bu cevap doğru mu?' : 'Kontrol'}</span>
              {([['1', 'Doğru', '#1f8f3a', '#e3f5d6'], ['0', 'Yanlış', '#b8302c', '#fdeceb']] as const).map(([k, y, koyu, zemin]) => <button key={k} role="radio" aria-checked={d === k} aria-label={`${no}. soru: ${y}`} onClick={() => isaretle(sira, k)} className="min-h-[46px] rounded-[14px] px-5 text-[15.5px] font-bold transition active:scale-95" style={d === k ? { background: koyu, color: '#fff' } : { background: zemin, color: koyu }}>{y}</button>)}
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}

/** kaç doğru, kaç yanlış, kaçı öğretmeni bekliyor */
export function SonucSayilari({ durum }: { durum: string }) {
  const say = (k: string) => [...durum].filter((x) => x === k).length
  const kutular = ([['1', 'Doğru', '#e3f5d6', '#1f7a35'], ['0', 'Yanlış', '#fdeceb', '#b8302c'], ['-', 'Kontrol bekliyor', '#fff0d8', '#8a4a00']] as const).filter(([k]) => k !== '-' || say('-') > 0)
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      {kutular.map(([k, y, zemin, renk]) => <span key={k} className="flex min-w-[96px] flex-col items-center rounded-[18px] px-4 py-2.5" style={{ background: zemin, color: renk }}><b className="mk-display text-[clamp(28px,4vw,38px)] leading-none">{say(k)}</b><span className="mt-1 text-[15px] font-bold">{y}</span></span>)}
    </div>
  )
}
