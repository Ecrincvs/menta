/**
 * Soru Kutusu kısayolu: ana sayfada derslerin altında ve Görevlerim'in başında.
 * Tasarım: docs/reference/soru-kutusu-referans-2.png
 */
import { motion } from 'framer-motion'
import { useId } from 'react'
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
      className="relative flex w-full shrink-0 items-center overflow-hidden rounded-[clamp(24px,2.2vw,38px)] border-[3px] border-[#d9cdf0] bg-[linear-gradient(180deg,#f7f1fd,#f5f0fc)] py-[clamp(8px,0.8vw,14px)] pl-[clamp(12px,2.4vw,42px)] pr-[clamp(12px,2.4vw,42px)] text-left shadow-[0_10px_24px_rgba(107,60,200,0.12)]"
    >
      <svg aria-hidden viewBox="0 0 450 86" preserveAspectRatio="none" className="absolute bottom-0 right-0 h-[62%] w-[32%]">
        <path d="M0 86Q38 44 92 47Q144 53 176 28Q214 2 262 0Q400 6 450 40V86Z" fill="#e8dcfa" />
      </svg>
      <Zarf className="relative w-[clamp(66px,9vw,156px)] shrink-0" />
      <span aria-hidden className="relative mx-[clamp(8px,1.4vw,24px)] hidden w-[3px] self-stretch rounded-full bg-[#d3c6f1] my-[clamp(4px,0.7vw,12px)] min-[480px]:block" />
      <span className="relative min-w-0 flex-1 max-[479px]:pl-2.5">
        <span className="mk-display block text-[clamp(19px,2.15vw,38px)] leading-tight text-[#160a55]">Soru Kutusu</span>
        <span className="block text-[clamp(13px,1.35vw,24px)] font-bold leading-snug text-[#4b3f80]">{n ? <><span className="max-[479px]:hidden">Yanlışlarının benzerlerini çöz, öğren!</span><span className="min-[480px]:hidden">Benzerlerini çöz, öğren!</span></> : 'Yanlış yaptığın sorular burada birikir.'}</span>
      </span>
      <span className="mk-display relative ml-2 flex min-h-[clamp(44px,4.2vw,72px)] shrink-0 items-center gap-[0.4em] rounded-full px-[clamp(14px,2.3vw,40px)] text-[clamp(16px,1.65vw,28px)] leading-none text-white shadow-[0_8px_18px_rgba(107,60,200,0.3)]" style={{ background: KUTU.mor }}>
        {n ? 'Çöz' : 'Aç'}
        <svg viewBox="0 0 24 20" className="w-[0.95em]" aria-hidden><path d="M2 10h19M14 3l7 7-7 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </motion.button>
  )
}

/** mor zarf, içinden çıkan soru kartı ve turuncu ışıltı */
function Zarf({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 610 450" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}z`} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#8f62e2" /><stop offset="1" stopColor="#a578ea" /></linearGradient>
        <linearGradient id={`${id}k`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6e6" /><stop offset="0.7" stopColor="#fff3e2" /><stop offset="1" stopColor="#ffdcb8" /></linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9500" /><stop offset="1" stopColor="#f2500d" /></linearGradient>
      </defs>
      <path d="M12 200 72 166H448L504 200V260H12Z" fill="#6a35c9" />
      <rect x="66" y="92" width="190" height="230" rx="24" fill="#fdfbff" stroke="#e6dbf7" strokeWidth="4" transform="rotate(-6 160 200)" />
      <rect x="108" y="136" width="110" height="170" rx="8" fill="#e4d8f4" transform="rotate(-6 160 200)" />
      <rect x="330" y="96" width="136" height="220" rx="24" fill="#fbf8ff" stroke="#e6dbf7" strokeWidth="4" transform="rotate(8 400 200)" />
      <rect x="172" y="16" width="246" height="330" rx="28" fill={`url(#${id}k)`} stroke="#f3e3d3" strokeWidth="3" transform="rotate(7 295 180)" />
      <g transform="rotate(5 300 130)">
        <path d="M256 82Q258 48 302 48Q350 48 350 90Q350 116 324 130Q299 144 299 168" fill="none" stroke={`url(#${id}s)`} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="299" cy="212" r="22" fill="#f2500d" />
      </g>
      <path d="M10 222Q10 200 30 200L74 204 260 312 446 204 486 200Q506 200 506 222V416Q506 444 478 444H38Q10 444 10 416Z" fill={`url(#${id}z)`} />
      <path d="M516 62 530 26M544 78 578 50M548 112 592 104" stroke="#ff8a34" strokeWidth="17" strokeLinecap="round" />
    </svg>
  )
}
