/**
 * ÖĞRETMEN PANELİ (ana sayfa, yalnızca rol = öğretmen) — sınıflar ve ödevleri (Siniflarim.tsx).
 * Elle tutulan “Sınıf kodu olmayan öğrenciler” listesi 2026-12-29'da kaldırıldı (proje sahibi); öğrenci sınıfa kodla katılır.
 * Eskiden dosyayla verilmiş ödevler, varsa altta görünür.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { useGame } from '../state/store'
import { Obj } from '../components/ui/Obj'
import { odevDokumu } from '../odev/tablo'
import { OdevPaneli } from './OdevPaneli'
import { Siniflarim } from './Siniflarim'
import { sfx } from '../audio/sfx'

const INK = '#1b2559'
const SOFT = '#5b6486'

export function Kutu({ baslik, ikon, sag, children }: { baslik: string; ikon: string; sag?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex h-full flex-col rounded-[28px] border-2 border-[#dccff5] bg-white p-[clamp(12px,1.4vw,22px)] shadow-[0_10px_26px_rgba(70,50,140,0.14)]" style={{ color: INK }}>
      <h2 className="mk-display mb-3 flex items-center gap-2.5 text-[clamp(18px,1.75vw,25px)] leading-none">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] bg-[#ddd2fa]">
          <Obj name={ikon} size={24} shadow={false} />
        </span>
        <span className="flex-1">{baslik}</span>
        {sag}
      </h2>
      {children}
    </section>
  )
}
export function OgretmenAna() {
  const { odevler, nickname } = useGame()
  /** eskiden dosyayla verilmiş ödev yoksa Sınıflarım tek başına durur */
  const eski = odevler.some((o) => o.ogretmen === nickname)
  return (
    <div className={`grid flex-1 items-start gap-[clamp(12px,1.6vw,20px)] ${eski ? 'pc:grid-cols-[1.25fr_1fr]' : ''}`}>
      <div className={eski ? 'pc:col-span-2' : ''}><Siniflarim /></div>
      <OdevPaneli />
      <OdevDokumu />
    </div>
  )
}

/** ÖDEV DÖKÜMÜ — her ödevde kaç öğrenci teslim etti, ortalama ve hangi sorunun kaç kez yanlış yapıldığı */
function OdevDokumu() {
  const { ogrenciListesi, raporlar, odevler, nickname } = useGame()
  const [acik, setAcik] = useState<string | null>(null)
  const benim = odevler.filter((o) => o.ogretmen === nickname)
  if (!benim.length) return null
  return (
    <div className="pc:col-span-2">
      <Kutu baslik="Ödev dökümü" ikon="target">
        <ul className="flex flex-col gap-2">
          {benim.map((o) => {
            const d = odevDokumu(o, ogrenciListesi, raporlar)
            const ac = acik === o.id
            const enCok = Math.max(0, ...d.sorular.map((x) => x.yanlis))
            return (
              <li key={o.id} className="rounded-[18px] border-2 border-[#e6defb] bg-[#f8f5fe]">
                <button onClick={() => { sfx('tap'); setAcik(ac ? null : o.id) }} aria-expanded={ac} className="flex w-full items-center gap-3 px-3 py-2.5 text-left">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-extrabold">{o.baslik}</span>
                    <span className="block text-[12.5px] font-bold" style={{ color: SOFT }}>
                      {d.teslim} / {d.hedef.length} öğrenci teslim etti{d.ortalama !== null ? ` · ortalama %${d.ortalama}` : ''}
                    </span>
                  </span>
                  <span className="shrink-0 text-[14px] opacity-60" aria-hidden>{ac ? '▲' : '▼'}</span>
                </button>
                <AnimatePresence initial={false}>
                  {ac && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="flex flex-col gap-2 border-t-2 border-[#e6defb] px-3 py-3">
                        {d.teslim === 0 ? (
                          <p className="text-[13.5px] font-bold" style={{ color: SOFT }}>Bu ödev için henüz sonuç gelmedi.</p>
                        ) : !d.dokumVar ? (
                          <p className="text-[13.5px] font-bold" style={{ color: SOFT }}>Soru soru döküm için öğrencilerin sonucu yeniden göndermesi gerekir (eski raporlarda bu bilgi yok ya da ödev sonradan değişti).</p>
                        ) : (
                          <ol className="flex flex-col gap-1.5">
                            {o.sorular.map((q, i) => {
                              const x = d.sorular[i]
                              const top = x.dogru + x.yanlis
                              return (
                                <li key={i} className="rounded-[12px] bg-white px-2.5 py-1.5">
                                  <div className="flex items-center gap-2 text-[13.5px] font-bold">
                                    <span className="w-[62px] shrink-0 font-extrabold">{i + 1}. soru</span>
                                    <span className="min-w-0 flex-1 truncate" style={{ color: SOFT }}>{q.soru}</span>
                                    {top > 0 && x.yanlis === enCok && enCok > 0 && <span className="shrink-0 rounded-full bg-[#fde3e1] px-2 py-0.5 text-[12px] font-extrabold text-[#b8302c]">En çok yanlış</span>}
                                  </div>
                                  {top === 0 ? (
                                    <p className="text-[12.5px] font-bold" style={{ color: SOFT }}>Otomatik puanlanmıyor (doğru cevap işaretlenmemiş).</p>
                                  ) : (
                                    <div className="mt-1 flex items-center gap-2 text-[12.5px] font-extrabold">
                                      <span className="flex h-2.5 flex-1 overflow-hidden rounded-full bg-[#d5cdea]">
                                        <span className="block h-full bg-[#22a845]" style={{ width: `${(x.dogru / top) * 100}%` }} />
                                        <span className="block h-full bg-[#e0524c]" style={{ width: `${(x.yanlis / top) * 100}%` }} />
                                      </span>
                                      <span className="shrink-0 text-[#1f7a35]">{x.dogru} doğru</span>
                                      <span className="shrink-0 text-[#b8302c]">{x.yanlis} yanlış</span>
                                    </div>
                                  )}
                                </li>
                              )
                            })}
                          </ol>
                        )}
                        {d.yapmayan.length > 0 && (
                          <p className="text-[13px] font-bold" style={{ color: SOFT }}>
                            <span className="font-extrabold" style={{ color: INK }}>Teslim etmeyenler:</span> {d.yapmayan.join(', ')}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </Kutu>
    </div>
  )
}
