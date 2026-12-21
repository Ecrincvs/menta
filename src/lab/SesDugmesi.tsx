import { useSesDugmesi } from './soundEffects'

/** Sağ üstteki ses açma/kapama düğmesi */
export function SesDugmesi() {
  const { acik, degistir } = useSesDugmesi()
  return (
    <button
      onClick={degistir}
      aria-label={acik ? 'Sesi kapat' : 'Sesi aç'}
      aria-pressed={!acik}
      className="grid h-[clamp(44px,4.4vw,70px)] w-[clamp(44px,4.4vw,70px)] shrink-0 place-items-center rounded-full border-2 border-white shadow-[0_6px_16px_rgba(60,60,90,0.12)]"
      style={{ background: acik ? '#fffaf4' : '#ffe0dd', color: acik ? '#5b3fd6' : '#b8302c' }}
    >
      <svg viewBox="0 0 24 24" width="54%" height="54%" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 9.500h3.500L12 5.500v13L7.500 14.500H4z" fill="currentColor" />
        {acik ? <path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" /> : <path d="m16 9.500 5 5M21 9.500l-5 5" />}
      </svg>
    </button>
  )
}
