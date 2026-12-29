/**
 * MENTA LAB SAYFASI — referans: docs/reference/menta-lab-referans.jpg
 * Sınıf filtreleri + 20 deney kartı. Kart resimleri referanstan kesilir (scripts/art/lab-kirp.mjs).
 */
import { motion } from 'framer-motion'
import { useState } from 'react'
import { PaketEtiketi } from '../components/PaketUyarisi'
import { Obj } from '../components/ui/Obj'
import { sfx } from '../audio/sfx'
import type { Grade } from '../content/types'
import { deneyAc, useKilit } from '../odeme/erisim'
import { useGame } from '../state/store'
import { DENEYLER, deneyKaydi, type Renk } from './experimentsData'

/** zemin, kenar, etiket (etiket beyaz yazıyla okunur koyulukta) */
const RENK: Record<Renk, [string, string, string]> = {
  sari: ['#fdf1d3', '#f3b877', '#b95a0b'],
  mavi: ['#e2eefb', '#8db8e2', '#2f6fae'],
  yesil: ['#e0f1e0', '#8cc793', '#2f7a42'],
  turuncu: ['#fee6d5', '#f2a878', '#b95a0b'],
  mor: ['#ece2f6', '#b797d8', '#7646ab'],
  altin: ['#fdf0cd', '#eac467', '#8f6100'],
}
/** filtre, sayfadan çıkıp dönünce aynı kalsın */
let sonFiltre: Grade | 0 = 0

export function LabSekmesi() {
  const [filtre, setFiltre] = useState<Grade | 0>(sonFiltre)
  const sonuclar = useGame((s) => s.gameResults)
  const { paketKilidi } = useKilit()
  const liste = DENEYLER.filter((d) => !filtre || d.sinif === filtre)
  const biten = liste.filter((d) => sonuclar[deneyKaydi(d.id)]).length
  return (
    <section aria-label="Menta Lab" className="flex flex-col gap-[clamp(10px,1.4vw,18px)]">
      <header className="flex items-end gap-[clamp(8px,1.4vw,18px)] pc:max-w-[calc(100%-clamp(120px,13vw,220px))]">
        <img src="/assets/art/lab/tilki.webp" alt="Laboratuvar önlüklü tilki Menta" draggable={false} className="h-[clamp(84px,8.2vw,128px)] w-auto shrink-0" />
        <div className="min-w-0 pb-1">
          <h1 className="mk-title text-[clamp(22px,2.1vw,34px)] pc:text-[clamp(19px,2vw,34px)] !leading-[1.1]">Menta Lab: Deneylerle Öğreniyoruz</h1>
          <p className="mt-1 text-[clamp(14px,1.25vw,18px)] font-bold leading-snug text-[#3a4573]">Her sınıftan 5 eğlenceli deney. Sürükle, kaydır, keşfet!</p>
        </div>
      </header>
      <div className="flex flex-col gap-2 min-[700px]:flex-row min-[700px]:items-center">
      {/* beş düğme her ekranda tek satırda, eşit genişlikte */}
      <div className="grid grid-cols-5 gap-[clamp(5px,0.8vw,10px)]" role="radiogroup" aria-label="Sınıf filtresi">
        {([0, 1, 2, 3, 4] as const).map((g) => (
          <button
            key={g}
            role="radio"
            aria-checked={filtre === g}
            onClick={() => { sfx('tap'); sonFiltre = g; setFiltre(g) }}
            className={`mk-display min-h-[44px] whitespace-nowrap rounded-full border-2 px-0 text-[clamp(13px,1.3vw,18px)] min-[400px]:text-[clamp(15px,1.3vw,18px)] min-[700px]:px-[clamp(12px,1.4vw,22px)] transition-colors ${filtre === g ? 'border-[#7a55ea] bg-[#7a55ea] text-white' : 'border-[#d9cdfa] bg-white'}`}
          >
            {g ? `${g}. Sınıf` : 'Tümü'}
          </button>
        ))}
      </div>
        <span className="ml-auto whitespace-nowrap rounded-full bg-[#dcf5df] px-3.5 py-1.5 text-[15px] font-extrabold text-[#17632b]" aria-live="polite">{biten}/{liste.length} deney yapıldı</span>
      </div>
      {/* her sınıfın 5 deneyi kendi sırasında: geniş ekranda yan yana 5, telefonda 2 + 2 + 1 */}
      {([1, 2, 3, 4] as const).filter((g) => !filtre || g === filtre).map((g) => (
      <div key={g} role="group" aria-label={`${g}. sınıf deneyleri`} className="grid grid-cols-2 gap-[clamp(8px,1.2vw,18px)] min-[700px]:grid-cols-5">
        {liste.filter((d) => d.sinif === g).map((d) => {
          const i = liste.indexOf(d)
          const [zemin, kenar, koyu] = RENK[d.renk]
          const kilit = paketKilidi(deneyKaydi(d.id))
          const yildiz = sonuclar[deneyKaydi(d.id)]?.best ?? 0
          return (
            <motion.button
              key={d.id}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: Math.min(i, 10) * 0.03, type: 'spring', stiffness: 260, damping: 24 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => void deneyAc(d.id)}
              aria-label={`${d.ad}, ${d.sinif}. sınıf${kilit ? ', Menta Plus ile açılır' : yildiz ? `, ${yildiz} yıldız` : ''}`}
              className="relative flex min-w-0 flex-col max-[699px]:last:col-span-2 overflow-hidden rounded-[20px] border-[2.5px] text-left shadow-[0_8px_18px_rgba(120,90,60,0.12)]"
              style={{ background: zemin, borderColor: kenar }}
            >
              <span className="flex items-center justify-between gap-1 px-[clamp(8px,0.9vw,13px)] pt-[clamp(8px,0.8vw,11px)]">
                <span className="rounded-full whitespace-nowrap px-2.5 py-0.5 text-[13px] font-extrabold text-white" style={{ background: koyu }}>{d.sinif}. SINIF</span>
                {yildiz > 0 && (
                  <span className="flex min-w-0 justify-end min-[700px]:max-[1100px]:[&>*]:!h-[15px] min-[700px]:max-[1100px]:[&>*]:!w-[15px]" aria-hidden>
                    {[1, 2, 3].map((k) => <Obj key={k} name="star" size={19} shadow={false} gri={k > yildiz} />)}
                  </span>
                )}
              </span>
              <span className="mk-display flex min-h-[2.5em] items-center px-[clamp(8px,0.9vw,13px)] pt-1 text-[clamp(14px,1.2vw,18px)] leading-[1.2] text-[#1b2559]">{d.ad}</span>
              <img
                src={`/assets/art/lab/kart-${d.no}.webp`}
                alt=""
                width={392}
                height={174}
                loading={i > 9 ? 'lazy' : undefined}
                draggable={false}
                className={`mt-auto block h-auto w-full ${d.no % 5 === 0 ? 'max-[699px]:mx-auto max-[699px]:w-[62%]' : ''}`}
                style={{ filter: kilit ? 'grayscale(.7) opacity(.55)' : undefined, maskImage: 'linear-gradient(180deg, transparent 0, #000 12%)', WebkitMaskImage: 'linear-gradient(180deg, transparent 0, #000 12%)' }}
              />
              {kilit && (
                <span className="absolute inset-x-0 bottom-[clamp(5px,1vw,20px)] flex flex-col items-center gap-0.5">
                  <Obj name="lock" size="clamp(24px,2.9vw,40px)" />
                  <PaketEtiketi />
                </span>
              )}
            </motion.button>
          )
        })}
      </div>
      ))}
    </section>
  )
}
