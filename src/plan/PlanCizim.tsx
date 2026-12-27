/** Çalışma Planım sayfasının çizimleri (referans: docs/reference/calisma-plani-referans.png) */
import type { SubjectId } from '../content/types'

const TURUNCU = '#ff8a24', MAVI = '#3f8ff5'

export const TakvimSimge = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 60 64" className={className} aria-hidden>
    <path d="M15 3v12M45 3v12" stroke={TURUNCU} strokeWidth="6" strokeLinecap="round" />
    <rect x="2" y="8" width="56" height="54" rx="11" fill={TURUNCU} />
    <rect x="10" y="23" width="40" height="31" rx="5" fill="#fff" />
    <path d="M22 38l6 6 11-11" fill="none" stroke={TURUNCU} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="15" cy="13" r="2.600" fill="#fff" /><circle cx="45" cy="13" r="2.600" fill="#fff" />
  </svg>
)

/** büyük takvim; `tek`: hedef kartındaki tek onaylı küçük takvim */
export const TakvimResmi = ({ className = '', tek = false }: { className?: string; tek?: boolean }) => (
  <svg viewBox="0 0 240 210" className={className} aria-hidden>
    <defs>
      <linearGradient id="tkv-ust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5aa8fb" /><stop offset="1" stopColor="#2f7fe6" /></linearGradient>
      <linearGradient id="tkv-kagit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#edf2fd" /></linearGradient>
    </defs>
    {!tek && <ellipse cx="118" cy="164" rx="118" ry="44" fill="#ffecd4" />}
    <g transform={tek ? 'translate(20 14)' : 'translate(44 24) rotate(-5 70 80)'}>
      <rect x="7" y="22" width="140" height="138" rx="19" fill="#a9c2f2" />
      <rect x="0" y="14" width="142" height="138" rx="19" fill="url(#tkv-kagit)" />
      <path d="M0 52V33a19 19 0 0 1 19-19h104a19 19 0 0 1 19 19v19z" fill="url(#tkv-ust)" />
      {[36, 104].map((x) => <g key={x}><circle cx={x} cy="33" r="6" fill="#1f5fc0" /><path d={`M${x - 7} 31V12a7 7 0 0 1 14 0v21`} fill="none" stroke="#7d9fdc" strokeWidth="6" strokeLinecap="round" /></g>)}
      {tek ? (
        <g><path d="M20 80h42M20 102h28" stroke="#d3def5" strokeWidth="11" strokeLinecap="round" /><path d="M58 100l19 19 38-41" fill="none" stroke={TURUNCU} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" /></g>
      ) : (
        [76, 114].map((y) => <g key={y}><path d={`M22 ${y + 1}l9 9 17-19`} fill="none" stroke={TURUNCU} strokeWidth="7.500" strokeLinecap="round" strokeLinejoin="round" /><path d={`M68 ${y - 5}h54M68 ${y + 9}h38`} stroke="#c9d6f3" strokeWidth="6.500" strokeLinecap="round" /></g>)
      )}
    </g>
    {!tek && <path d="M190 30l8-20M206 44l22-16M210 62l20 1" stroke={TURUNCU} strokeWidth="9" strokeLinecap="round" />}
  </svg>
)

export const HedefSimge = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none" stroke="#fb7420" strokeWidth="4.600" strokeLinecap="round">
    <path d="M31 6.500A19.500 19.500 0 1 0 42 18" /><path d="M27.500 14.800A10.500 10.500 0 1 0 34 22" /><path d="M23.500 25L39 9.500M38 4.500v6h6" />
  </svg>
)
export const UyariSimge = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 48 44" className={className} aria-hidden>
    <path d="M20 4.500a4.700 4.700 0 0 1 8 0l18 31.500a4.700 4.700 0 0 1-4 7H6a4.700 4.700 0 0 1-4-7z" fill="#ff9c2b" />
    <path d="M24 15v13" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><circle cx="24" cy="35.500" r="2.800" fill="#fff" />
  </svg>
)
export const SaatSimge = () => (
  <svg viewBox="0 0 24 24" width="1.25em" height="1.25em" fill="none" stroke="#8796c4" strokeWidth="2.200" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="9.500" /><path d="M12 6.500V12l3.600 2.300" /></svg>
)
export const ZilSimge = () => (
  <svg viewBox="0 0 24 24" width="52%" height="52%" fill="none" stroke="#2467c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3a6.500 6.500 0 0 0-6.500 6.500c0 5-2 6.500-2.500 8h18c-.5-1.500-2.500-3-2.500-8A6.500 6.500 0 0 0 12 3zM9.500 20.500a2.700 2.700 0 0 0 5 0M12 3V1.700" /></svg>
)

/** dersin simgesi: referanstaki renkli kareler */
export function DersSimge({ ders, className = '' }: { ders: SubjectId; className?: string }) {
  const zemin = { matematik: '#ffa12f', turkce: MAVI, fen: '#e3efff', hayat: '#48b566', tarih: MAVI }[ders]
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="11" fill={zemin} />
      <g fill="none" stroke="#fff" strokeWidth="3.200" strokeLinecap="round" strokeLinejoin="round">
        {ders === 'matematik' && <path d="M14 10v10M9 15h10M29 15h10M10 30l8 8M18 30l-8 8M29 34h10M34 28.500v.1M34 39.500v.1" />}
        {ders === 'turkce' && <path fill="#fff" stroke={MAVI} strokeWidth="1.800" d="M24 15c-4-3.500-9-4.300-15-4v23c6-.3 11 .5 15 4 4-3.500 9-4.300 15-4V11c-6-.3-11 .5-15 4zm0 0v23" />}
        {ders === 'fen' && <g stroke={MAVI}><path d="M20 9v11L10.500 35a3.300 3.300 0 0 0 2.900 5h21.200a3.300 3.300 0 0 0 2.900-5L28 20V9M17.500 9h13" fill="#fff" /><path d="M16 30q4-3 8 0t8 0l4.500 7.500q-1 1.500-2.500 1.500H14q-1.500 0-2.500-1.500z" fill={MAVI} stroke="none" /></g>}
        {ders === 'hayat' && <path d="M9 23L24 10l15 13M13.500 21v17h21V21M20.500 38V28h7v10" />}
        {ders === 'tarih' && <g><circle cx="24" cy="24" r="14.500" /><path d="M9.500 24h29M24 9.500c-8 8-8 21 0 29 8-8 8-21 0-29z" strokeWidth="2.400" /></g>}
      </g>
    </svg>
  )
}

/** sayfanın köşelerindeki yumuşak dalgalar */
export const Dalgalar = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    <svg viewBox="0 0 260 60" className="absolute right-[28%] top-0 w-[19%]"><path d="M0 0h260q-55 14-100 38T62 52Q24 44 0 0z" fill="#c5dcfe" /></svg>
    <svg viewBox="0 0 200 90" className="absolute right-0 top-[11%] w-[15%]"><path d="M200 0Q160 0 130 20T60 30Q20 32 0 62l200 28z" fill="#ffdfb8" /></svg>
    <svg viewBox="0 0 420 60" className="absolute bottom-0 right-0 w-[31%]"><path d="M0 60Q60 20 150 20t130 24q70 8 140-16v32z" fill="#c5dcfe" /><path d="M250 60Q330 50 420 4v56z" fill="#ffdfb8" /></svg>
  </div>
)
export const MenuDalgasi = () => (
  <svg aria-hidden viewBox="0 0 300 150" className="pointer-events-none absolute inset-x-0 bottom-0 w-full"><path d="M0 12Q50-10 110 16T220 48Q260 56 300 36v114H0z" fill="#c9dffe" /><path d="M0 100Q50 78 110 102T300 134v16H0z" fill="#ffdfb8" /></svg>
)
