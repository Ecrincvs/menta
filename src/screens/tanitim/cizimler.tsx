/**
 * Tanıtım sayfasının çizimleri (referans docs/reference/tanitim-referans-2.png). Referanstaki yarım/eğri nesneler
 * burada baştan çizildi: dört kart resmi aynı ışıkla (sol üst), ders simgeleri aynı çizgi kalınlığıyla.
 */
import type { ReactNode } from 'react'

const Tuval = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 160 112" className="h-full w-auto overflow-visible" aria-hidden>{children}</svg>
)
const G = ({ id, a, b, yatay = false }: { id: string; a: string; b: string; yatay?: boolean }) => (
  <linearGradient id={id} x1="0" y1="0" x2={yatay ? 1 : 0.25} y2={yatay ? 0 : 1}><stop stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
)

export const KitapResmi = () => (
  <Tuval>
    <defs><G id="tn-kap" a="#ff9340" b="#e2560a" /><G id="tn-sol" a="#fffaf0" b="#ffdfb8" yatay /><G id="tn-sag" a="#f6cf9f" b="#fff6e6" yatay /></defs>
    <ellipse cx="80" cy="103" rx="62" ry="6" fill="#d9793a" opacity="0.2" />
    <path d="M14 27q0-7 7-7h118q7 0 7 7v62q0 7-7 7H92q-4 0-6 3-6 5-12 0-2-3-6-3H21q-7 0-7-7z" fill="url(#tn-kap)" />
    <path d="M23 84q30-8 57 6 27-14 57-6v5q-30-7-57 7-27-14-57-7z" fill="#e8b984" />
    <path d="M80 26C64 12 42 10 23 15v69c20-5 41-3 57 8z" fill="url(#tn-sol)" />
    <path d="M80 26c16-14 38-16 57-11v69c-20-5-41-3-57 8z" fill="url(#tn-sag)" />
    <g fill="none" stroke="#f0a56c" strokeWidth="4" strokeLinecap="round"><path d="M35 34q17-3 32 5M35 48q17-3 32 5M35 62q10-2 19 1" /><path d="M93 53q15-8 32-5M93 67q9-5 19-5" /></g>
    <path d="m110 20 3.6 7.4 8.1 1.1-5.9 5.7 1.5 8.1-7.3-3.9-7.3 3.9 1.5-8.1-5.9-5.7 8.1-1.1z" fill="#ff9d2e" />
  </Tuval>
)

export const KumandaResmi = () => (
  <Tuval>
    <defs><G id="tn-kum" a="#b77bf2" b="#7431c4" /></defs>
    <ellipse cx="80" cy="104" rx="58" ry="6" fill="#6a35b5" opacity="0.18" />
    <path id="tn-govde" d="M48 16c8 0 10 5 18 5h28c8 0 10-5 18-5 17 0 25 13 30 36 5 24 4 45-12 47-13 1-17-17-28-22-7-3-37-3-44 0-11 5-15 23-28 22C14 97 13 76 18 52c5-23 13-36 30-36z" fill="#5d23a6" transform="translate(0 4)" />
    <path d="M48 14c8 0 10 5 18 5h28c8 0 10-5 18-5 17 0 25 13 30 36 5 24 4 45-12 47-13 1-17-17-28-22-7-3-37-3-44 0-11 5-15 23-28 22C14 95 13 74 18 50c5-23 13-36 30-36z" fill="url(#tn-kum)" />
    <path d="M29 38c4-11 9-17 19-17" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" />
    <path d="M45 34h10v9h9v10h-9v9H45v-9h-9V43h9z" fill="#fff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    <path d="M75 48h10" stroke="#e3cbff" strokeWidth="5" strokeLinecap="round" />
    <circle cx="111" cy="35" r="6.5" fill="#ffd24a" /><circle cx="124" cy="48" r="6.5" fill="#ff9340" /><circle cx="111" cy="61" r="6.5" fill="#6fd38a" /><circle cx="98" cy="48" r="6.5" fill="#6cc4f5" />
  </Tuval>
)

export const PlanResmi = () => (
  <Tuval>
    <defs><G id="tn-cubuk" a="#74d68b" b="#2c9d50" /></defs>
    <ellipse cx="80" cy="104" rx="56" ry="6" fill="#2c8a48" opacity="0.18" />
    {[[30, 76], [56, 62], [82, 47], [108, 30]].map(([x, y]) => (
      <g key={x}><rect x={x} y={y} width="21" height={102 - y} rx="6" fill="url(#tn-cubuk)" /><path d={`M${x + 5.5} ${y + 7}v${Math.max(7, 82 - y)}`} stroke="#fff" strokeOpacity="0.5" strokeWidth="3.5" strokeLinecap="round" /></g>
    ))}
    <g fill="none" stroke="#1f8443" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round"><path d="M31 57C58 52 80 37 99 14" /><path d="m83 14 17-2 2 17" /></g>
  </Tuval>
)

export const TestResmi3 = () => (
  <Tuval>
    <defs><G id="tn-pano" a="#4db2ff" b="#1671d6" /><G id="tn-kagit" a="#ffffff" b="#e9f1ff" /></defs>
    <ellipse cx="80" cy="105" rx="46" ry="5" fill="#1a5fb0" opacity="0.18" />
    <rect x="38" y="13" width="84" height="90" rx="15" fill="#0f58ae" /><rect x="38" y="10" width="84" height="90" rx="15" fill="url(#tn-pano)" />
    <rect x="47" y="21" width="66" height="70" rx="8" fill="url(#tn-kagit)" />
    <rect x="60" y="4" width="40" height="19" rx="8" fill="#0f58ae" /><rect x="60" y="2" width="40" height="18" rx="8" fill="#6cc4ff" /><circle cx="80" cy="11" r="3.6" fill="#0f58ae" />
    {[38, 56, 74].map((y, i) => <g key={y} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`m55 ${y} 5 5 9-10`} stroke="#f47a1f" strokeWidth="5" /><path d={`M78 ${y + 1}h${[25, 18, 25][i]}`} stroke="#a9c1e6" strokeWidth="5" /></g>)}
  </Tuval>
)

/** “tıkla” oku: tam ve düzgün imleç, üstünde üç ışın */
export const TiklaOku = () => (
  <svg viewBox="0 0 64 72" className="h-full w-auto" fill="none" stroke="#ea6410" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M24 26v36l9-8 6 13 8-4-6-12h12z" fill="#fff" /><path d="M24 14V5M13 18 7 11M35 18l6-7M10 29H3" />
  </svg>
)

const CIZGI = {
  turkce: 'M4 7c5-1.6 9.3-1 12 1.3C18.7 6 23 5.4 28 7v17c-5-1.6-9.3-1-12 1.3C13.3 23 9 22.4 4 24zM16 8.3v17M8 12c1.6-.3 3-.2 4.3.3M8 16.5c1.6-.3 3-.2 4.3.3M19.7 12.3c1.3-.5 2.7-.6 4.3-.3',
  matematik: 'M8.5 4h15A2.5 2.5 0 0 1 26 6.5v19a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 6 25.5v-19A2.5 2.5 0 0 1 8.5 4zM10.5 8.5h11v4h-11zM11 18h.01M16 18h.01M21 18h.01M11 23h.01M16 23h.01M21 23h.01',
  fen: 'M12 4h8M13.5 4v8.5L6.3 24a2.7 2.7 0 0 0 2.3 4h14.8a2.7 2.7 0 0 0 2.3-4L18.5 12.5V4M9.8 19.5h12.4M14 24h.01M18.5 23h.01',
  hayat: 'M6 27c1-6 5-10.5 12-13M8.5 22.5C5.5 14 12 5.5 27 5c.6 14-7.5 21.5-18.5 17.5z',
  balon: 'M8 5h16a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4h-9l-6 4.5V24H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4z',
}
export const DersSimgesi = ({ d, harf }: { d: keyof typeof CIZGI; harf?: string }) => (
  <svg viewBox="0 0 32 32" className="h-[clamp(32px,2.5vw,42px)] w-auto" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={CIZGI[d]} />{harf && <text x="16" y="19" textAnchor="middle" fontFamily="var(--font-display)" fontSize="12.5" fontWeight="700" fill="currentColor" stroke="none">{harf}</text>}
  </svg>
)
