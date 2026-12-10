/**
 * GÖREVLERİM · ÖĞRETMENLERDEN KİTAP ÖNERİLERİ — Pro paketteki öğretmenlerin yönetici tarafından
 * sponsorlu işaretlenmiş kitapları. YALNIZCA Görevlerim sayfasında gösterilir (ana sayfada yoktur).
 * Öğrencinin sınıfına uygun kitaplar önce gelir; kitaplar birkaç saniyede bir dönüşümlü gösterilir.
 * Gösterilecek kitap yoksa alan hiç çizilmez (Görevlerim'in düzeni değişmez). Görev listesinin içinde <li> olarak durur.
 */
import { useEffect, useMemo, useState } from 'react'
import { useGame } from '../state/store'
import { sponsorluSirala, type Kitap } from './tipler'
import { bulutVar, vitrinKitaplari } from './veri'
import { INK, KitapKarti, SOFT } from './parcalar'
import { MENTABOOKS_ACIK } from './ayar'

const ADET = 2
export function SponsorluAlan() {
  const sinif = useGame((s) => s.grade)
  const calm = useGame((s) => s.settings.calm)
  const [kitaplar, setKitaplar] = useState<Kitap[]>([])
  const [tur, setTur] = useState(() => Math.floor(Date.now() / 86400000)) // her gün başka kitaptan başlar
  useEffect(() => {
    if (!bulutVar || !MENTABOOKS_ACIK) return
    let iptal = false
    void vitrinKitaplari().then((r) => {
      if (!iptal && r.ok) setKitaplar(r.veri.filter((k) => k.sponsorlu))
    })
    return () => {
      iptal = true
    }
  }, [])
  const sirali = useMemo(() => sponsorluSirala(kitaplar, sinif, 0), [kitaplar, sinif])
  useEffect(() => {
    if (sirali.length <= ADET || calm) return
    const z = setInterval(() => setTur((t) => t + 1), 9000)
    return () => clearInterval(z)
  }, [sirali.length, calm])
  if (!sirali.length) return null
  const gosterilen = Array.from({ length: Math.min(ADET, sirali.length) }, (_, i) => sirali[(tur * ADET + i) % sirali.length])
  return (
    <li className="list-none">
    <section aria-label="Öğretmenlerden kitap önerileri" className="rounded-[24px] border-2 border-[#f1dfae] bg-[#fffaf0] p-[clamp(10px,1.4vw,16px)]">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="mk-display text-[clamp(16px,1.6vw,20px)]" style={{ color: INK }}>Öğretmenlerden Kitap Önerileri</h2>
        <span className="rounded-full bg-[#fff0c4] px-2.5 py-0.5 text-[11.5px] font-black uppercase tracking-wide text-[#8a5a00]">Sponsorlu</span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2" aria-live="off">
        {gosterilen.map((k) => (
          <KitapKarti key={k.id} kitap={k} sponsorlu />
        ))}
      </div>
      <p className="mt-1.5 text-[11.5px] font-bold" style={{ color: SOFT }}>Bu kitaplar öğretmenlerin tanıtımıdır; satın alma uygulamanın dışında, bir yetişkinle yapılır.</p>
    </section>
    </li>
  )
}
