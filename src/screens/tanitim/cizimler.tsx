/** Tanıtım sayfasının ders simgeleri (referans docs/reference/tanitim-referans-3.png): kalın, tek renk çizgi. */
import type { ReactNode } from 'react'

const SIMGE: Record<'turkce' | 'matematik' | 'fen' | 'hayat', { a: string; b: string; ic: ReactNode }> = {
  turkce: { a: '#ff7a12', b: '#f75000', ic: <path d="M16 8.200C12.800 5.600 8 5 3.400 6.200v18.600C8 23.600 12.800 24.200 16 27c3.200-2.800 8-3.400 12.600-2.200V6.200C24 5 19.200 5.600 16 8.200zM16 8.200V27" /> },
  matematik: { a: '#1f9bff', b: '#0a6cf5', ic: <><rect x="6.200" y="4.600" width="19.600" height="22.800" rx="4" /><path d="M11.500 10.600h9" strokeWidth="3.600" /><path d="M11.600 17h2.300M18.100 17h2.300M11.600 22h2.300M18.100 22h2.300" strokeWidth="2.900" /></> },
  fen: { a: '#c04bff', b: '#8a1ff0', ic: <><path d="M11.600 4.600h8.800M13 4.600v6.800c0 1.600-1.200 3.200-2.300 5L5.900 23.600c-1.200 2 0 3.900 2.200 3.900h15.800c2.200 0 3.400-1.900 2.200-3.900l-4.800-7.200c-1.100-1.800-2.300-3.400-2.300-5V4.600" /><path d="M12.600 20.400h6.800l1.500 2.400h-9.800z" fill="currentColor" strokeWidth="1.600" /></> },
  hayat: { a: '#5cc414', b: '#2f9708', ic: <path d="M5 28.200 17.600 15.600M8.400 24.400C3.800 14.600 11.400 4.800 27.400 5.200c1.600 14.600-8.200 23.400-19 19.200z" /> },
}
export const DersSimgesi = ({ d }: { d: keyof typeof SIMGE }) => {
  const { a, b, ic } = SIMGE[d]
  return (
    <svg viewBox="0 0 32 32" className="h-[clamp(34px,4.300vw,46px)] w-auto" fill="none" stroke={`url(#tn-s-${d})`} strokeWidth="2.900" strokeLinecap="round" strokeLinejoin="round" style={{ color: b }} aria-hidden>
      <defs><linearGradient id={`tn-s-${d}`} gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="28"><stop stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      {ic}
    </svg>
  )
}
