/** Yarışma Modu simgeleri: mavi tasarımın düz, iki tonlu simgeleri (referans: docs/reference/yarisma-mavi-referans.png) */
import type { ReactNode } from 'react'
import type { Kategori } from '../../yarisma/motor'

const M = '#2f7fd6' // orta mavi
const K = '#0d4f9e' // koyu mavi
const A = '#bfdcfb' // açık mavi
const S = '#ffb41f' // altın
const cizgi = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const KUPA = (ana: string, golge: string) => (
  <>
    <path d="M7 5.500H4c0 4 1.500 6 4.200 6.300M17 5.500h3c0 4-1.500 6-4.200 6.300" fill="none" stroke={golge} strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6.500 3h11v6.500c0 3.400-2.200 5.500-5.500 5.500s-5.500-2.100-5.500-5.500z" fill={ana} />
    <path d="M11 14.500h2V18h-2z" fill={golge} />
    <path d="M8 21c0-1.900 1.200-3 2.500-3h3c1.300 0 2.500 1.100 2.500 3z" fill={ana} />
    <path d="M8.600 5v4.500c0 1.300.4 2.200 1.100 2.900" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.300" strokeLinecap="round" />
  </>
)
const KISILER = (
  <>
    <circle cx="16.500" cy="8" r="3.300" opacity=".75" /><path d="M12 19c0-4 1.700-6 4.500-6S22 15 22 19c0 .6-.4 1-1 1h-8c-.6 0-1-.4-1-1z" opacity=".75" />
    <circle cx="8" cy="7.500" r="3.600" /><path d="M2 19c0-4.300 2.300-6.500 6-6.500s6 2.200 6 6.500c0 .6-.4 1-1 1H3c-.6 0-1-.4-1-1z" />
  </>
)
const CIZIM = {
  simsek: <path d="M13.800 1.800 4.500 13.500h6L9.200 22.200 19.500 9.800h-6.300z" fill={S} />,
  kisiler: <g fill="currentColor">{KISILER}</g>,
  okul: <><path d="M4 11.500V21h16v-9.500L12 5z" fill="#8cc0f5" /><path d="M1.800 11.800 12 2.800l10.200 9-1.500 1.700L12 5.900l-8.700 7.600z" fill={M} /><path d="M9.500 21v-5a2.500 2.500 0 0 1 5 0v5z" fill={K} /><circle cx="12" cy="10.300" r="1.400" fill="#fff" /></>,
  kupa: KUPA(M, K),
  altinKupa: KUPA(S, '#e08c00'),
  parilti: <><path d="M10 4c.8 4.600 2.400 6.200 7 7-4.600.8-6.200 2.400-7 7-.8-4.600-2.400-6.200-7-7 4.600-.8 6.200-2.400 7-7z" fill={S} /><path d="M18 2c.4 2 1 2.600 3 3-2 .4-2.600 1-3 3-.4-2-1-2.600-3-3 2-.4 2.600-1 3-3zM19 15.500c.4 1.900 1 2.500 2.800 2.800-1.800.4-2.400 1-2.800 2.900-.4-1.900-1-2.500-2.800-2.900 1.800-.3 2.400-.9 2.800-2.800z" fill="#ffd36b" /></>,
  anahtar: <g {...cizgi}><circle cx="15.500" cy="8.500" r="5" /><circle cx="16.600" cy="7.400" r=".8" fill="currentColor" /><path d="M11.800 12.200 3.500 20.500M6 18l2.200 2.200M9 15l1.800 1.800" /></g>,
  kol: <><path d="M7.200 5.500h9.600c2.500 0 4 1.600 4.500 4l1.200 6.200c.6 3-2.700 4.600-4.600 2.300L15.800 15.500H8.200L6.100 18c-1.900 2.300-5.200.7-4.600-2.300l1.200-6.200c.5-2.400 2-4 4.500-4z" fill="currentColor" /><path d="M7.800 8v4M5.800 10h4" stroke="#fff" strokeWidth="1.500" strokeLinecap="round" /><circle cx="15.300" cy="11" r="1" fill="#fff" /><circle cx="17.500" cy="9" r="1" fill="#fff" /></>,
  soru: <><rect x="4" y="3" width="16" height="18" rx="3" fill={A} /><path d="M8 8h8M8 12h8M8 16h5" stroke={K} strokeWidth="1.900" strokeLinecap="round" /></>,
  saat: <><circle cx="12" cy="13.500" r="8" fill={A} stroke={M} strokeWidth="2" /><path d="M12 9.500v4l2.500 1.800M9.800 2.500h4.400M12 2.500V5" fill="none" stroke={K} strokeWidth="2" strokeLinecap="round" /></>,
  ampul: <><path d="M12 2.500a6.800 6.800 0 0 0-4 12.300c.7.500 1 1.200 1 2V17h6v-.2c0-.8.300-1.500 1-2a6.800 6.800 0 0 0-4-12.300z" fill={S} /><path d="M9.500 19.300h5M10.500 21.700h3" stroke={K} strokeWidth="1.800" strokeLinecap="round" /></>,
  roket: <><path d="M12 1.800c3.600 2.300 5 5.900 4.500 10.700L14.800 16H9.200l-1.700-3.500C7 7.700 8.400 4.100 12 1.800z" fill="#fff" /><path d="M7.500 11 4 14.500V19l4.500-3M16.500 11l3.500 3.500V19l-4.500-3z" fill="#8cc0f5" /><circle cx="12" cy="8.500" r="2" fill={M} /><path d="M10 17.500h4L12 22z" fill={S} /></>,
  robot: <g {...cizgi}><rect x="4" y="8" width="16" height="11.500" rx="3.500" /><path d="M12 8V4.500M1.800 12.500v3M22.200 12.500v3M9.500 16.500h5" /><circle cx="12" cy="3.400" r="1" fill="currentColor" /><path d="M9 12.500h.01M15 12.500h.01" strokeWidth="3" /></g>,
  kilit: <g {...cizgi}><rect x="4.500" y="10.500" width="15" height="10" rx="3" /><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3M12 14.500v2" /></g>,
  tekrar: <path {...cizgi} d="M4.500 12a7.500 7.500 0 1 0 2.400-5.500L4 9M4 4v5h5" />,
  ok: <path {...cizgi} d="M5 12h14M13 6l6 6-6 6" />,
  geri: <path {...cizgi} d="M19 12H5M11 6l-6 6 6 6" />,
  kapat: <path {...cizgi} d="M6 6l12 12M18 6 6 18" />,
  tik: <path {...cizgi} strokeWidth="3" d="M4.500 12.500 10 18 20 6.500" />,
  sil: <path {...cizgi} d="M8.500 5H20a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 20 19H8.500L2.500 12zM12 9.500l5 5M17 9.500l-5 5" />,
  hedef: <><circle cx="12" cy="12" r="9" fill={A} /><circle cx="12" cy="12" r="5.800" fill="#fff" /><circle cx="12" cy="12" r="2.800" fill={M} /></>,
  kisi: <g {...cizgi}><circle cx="12" cy="8" r="4" /><path d="M4.500 20.500c.5-4 3.300-6 7.500-6s7 2 7.500 6" /></g>,
  // dersler
  hesap: <><rect x="4" y="2" width="16" height="20" rx="2.800" fill={M} /><rect x="6.500" y="4.500" width="11" height="4.300" rx="1" fill="#d9ebfe" />{[11, 14.300, 17.600].flatMap((y) => [6.500, 10.400, 14.300].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="3.200" height="2.200" rx=".7" fill="#d9ebfe" />))}</>,
  kitap: <path d="M12 6.200C9 4.300 5.800 4 2.500 4.700v14c3.300-.7 6.500-.4 9.500 1.500 3-1.900 6.200-2.200 9.500-1.500v-14C18.200 4 15 4.300 12 6.200zM12 6.200v14M5.200 8.600c1.500-.1 2.800.1 4.100.7M5.200 12c1.500-.1 2.800.1 4.100.7M18.800 8.600c-1.500-.1-2.800.1-4.100.7M18.800 12c-1.500-.1-2.800.1-4.100.7" fill="#eef6ff" stroke={M} strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />,
  filiz: <><path d="M12 21.500c0-4 0-6.500.2-9" fill="none" stroke="#3f9a5b" strokeWidth="1.900" strokeLinecap="round" /><path d="M12 14C5.500 14.500 2.300 11.300 1.800 5.500 8.500 5.200 12 8 12 14z" fill="#58b377" /><path d="M12.200 12.500C12 6.500 15.500 3.300 22.200 3c.2 6.300-3.200 9.700-10 9.500z" fill="#7bca8f" /></>,
  yapboz: <path d="M9.200 6.200a2.900 2.900 0 1 1 5.600 0H19v4.600a2.900 2.900 0 1 1 0 5.500V21h-4.600a2.700 2.700 0 1 0-4.800 0H5v-4.700a2.900 2.900 0 1 1 0-5.500V6.200z" fill={M} />,
  dunya: <><circle cx="12" cy="12" r="10" fill={M} /><path d="M5 5.200C7.500 3 10 2.200 12.500 2.200c.8 1.600-.2 2.600-1.800 3 .6 1.600-.4 2.600-2 2.800-.2 1.500-1.200 2-2.500 2 .6 1.600 2.800 1 4.300 2.300 1.500 1.400.4 2.900-.7 3.900-.8.800-.6 2.400-1.500 3.900C6 18.500 5.800 16 4.500 14.200 3 13 2.200 11.500 2.200 10.500 2.700 8.300 3.600 6.500 5 5.200zM15 7.500c1.500-1.200 3.800-1.500 5.300-1.200 1.600 2.500 1.900 5 1.500 7.500-1.300.2-1.500 2.700-3 3.900-1.400.4-1.600-1.400-1.600-2.700-1.700 0-3-.8-3.200-2.700-.2-2 .2-3.800 1-4.800z" fill="#86d3c0" /></>,
  deney: <><path d="M9.500 2.500h5M10.500 2.500V9L4.600 18.300c-1 1.700.1 3.200 1.900 3.200h11c1.800 0 2.900-1.500 1.900-3.200L13.500 9V2.500" fill="#eef6ff" stroke={M} strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" /><path d="M8 14.500h8l2.400 3.900c.5.900 0 1.700-1 1.700H6.600c-1 0-1.500-.8-1-1.700z" fill="#58b377" /></>,
  pusula: <><circle cx="12" cy="12" r="9.800" fill={M} /><circle cx="12" cy="12" r="7" fill="#eef6ff" /><path d="m15.800 8.200-2.300 5.300-3-3z" fill={S} /><path d="m8.200 15.800 2.300-5.300 3 3z" fill={K} /></>,
} satisfies Record<string, ReactNode>

export type IkonAd = keyof typeof CIZIM
export function Ikon({ ad, boy = '1.3em', className = '' }: { ad: IkonAd; boy?: number | string; className?: string }) {
  return <svg viewBox="0 0 24 24" style={{ width: boy, height: boy }} className={`shrink-0 ${className}`} aria-hidden>{CIZIM[ad]}</svg>
}
export const DERS_IKON: Record<Kategori, IkonAd> = { matematik: 'hesap', turkce: 'kitap', fen: 'deney', hayat: 'filiz', tarih: 'pusula', mantik: 'yapboz', kultur: 'dunya' }

/** başlığın yanındaki sarı parıltı çizgileri */
export const Pirilti = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 40 46" className={`shrink-0 ${className}`} aria-hidden><path d="M5 19 9 5M16 25 29 12M20 37l15-2" stroke={S} strokeWidth="6" strokeLinecap="round" /></svg>
)
