/**
 * Soru Kutusu kısayolu: ana sayfada derslerin altında ve Görevlerim'in başında.
 * Tasarım: docs/reference/soru-kutusu-referans-2.png
 */
import { motion } from 'framer-motion'
import { sfx } from '../audio/sfx'
import { useGame } from '../state/store'
import { KUTU } from './KutuZemin'

export function SoruKutusuKarti() {
  const n = useGame((s) => s.soruKutusu.filter((k) => k.grade === s.grade).length)
  const go = useGame((s) => s.go)
  return (
    <motion.button
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => { sfx('tap'); go({ name: 'soru-kutusu' }) }}
      aria-label={n ? `Soru Kutusu, ${n} soru seni bekliyor` : 'Soru Kutusu, kutun boş'}
      className="relative flex w-full shrink-0 items-center overflow-hidden rounded-[clamp(24px,2.2vw,38px)] border-[3px] border-white bg-[linear-gradient(180deg,#faf5ff,#f0e6ff)] py-[clamp(8px,0.8vw,14px)] pl-[clamp(12px,2.4vw,42px)] pr-[clamp(12px,2.4vw,42px)] text-left shadow-[0_10px_24px_rgba(107,60,200,0.12)]"
    >
      <svg aria-hidden viewBox="0 0 790 125" preserveAspectRatio="none" className="absolute bottom-0 right-0 h-[66%] w-[34%]"><defs><linearGradient id="kutu-dalga" x2="1"><stop stopColor="#d9c7fb" /><stop offset="0.6" stopColor="#dccbfb" /><stop offset="1" stopColor="#ece2fd" /></linearGradient></defs><path d="M0 125C60 110 96 28 190 28S270 54 310 50 380 0 490 0C620 0 700 40 790 60V125Z" fill="url(#kutu-dalga)" /></svg>
      <img src="/assets/art/ana/zarf.webp" alt="" draggable={false} className="relative w-[clamp(72px,8.600vw,128px)] shrink-0" />
      <span aria-hidden className="w-[clamp(12px,2.400vw,40px)] shrink-0" />
      <span className="relative min-w-0 flex-1">
        <span className="font-display font-semibold block text-[clamp(19px,2.15vw,38px)] pc:text-[clamp(20px,1.800vw,32px)] leading-tight text-[#160a55]">Soru Kutusu</span>
        <span className="block text-[clamp(13px,1.35vw,24px)] pc:text-[clamp(14px,1.100vw,18px)] font-bold leading-snug text-[#4b3f80]">{n ? <><span className="max-[479px]:hidden">Yanlışlarının benzerlerini çöz, öğren!</span><span className="min-[480px]:hidden">Benzerlerini çöz, öğren!</span></> : 'Yanlış yaptığın sorular burada birikir.'}</span>
      </span>
      <span className="font-display font-semibold relative ml-2 flex min-h-[clamp(44px,4.2vw,72px)] shrink-0 items-center gap-[0.4em] rounded-full px-[clamp(14px,2.3vw,40px)] text-[clamp(16px,1.65vw,28px)] leading-none text-white shadow-[0_8px_18px_rgba(107,60,200,0.3)]" style={{ background: KUTU.mor }}>
        {n ? 'Çöz' : 'Aç'}
        <svg viewBox="0 0 24 20" className="w-[0.95em]" aria-hidden><path d="M2 10h19M14 3l7 7-7 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </motion.button>
  )
}
