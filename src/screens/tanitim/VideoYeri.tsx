/**
 * VİDEO YERİ — tanıtım sayfasındaki video çerçevesi. Ders videosu gelene kadar “video” sözü hiçbir yerde geçmez (proje sahibi 2026-12-27). Video hazır olunca dosya `public/assets/video/` içine konur,
 * adresi aşağıya yazılır; başka bir şey değişmez. Video yokken yerine `children` görünür (sahte oynatma çubuğu çizilmez).
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'

export const VIDEOLAR: Record<'tanitim' | 'ders', { src: string; kapak?: string } | null> = {
  tanitim: { src: '/assets/video/tanitim.mp4', kapak: '/assets/video/tanitim.webp' }, // tanitim/giris-kurgu.py üretir
  ders: null, // “Dersler” bölümündeki örnek ders videosu; yokken ders yolunun görüntüsü durur
}

/** ortadaki yuvarlak oynat düğmesinin görünümü */
export const Oynat = () => (
  <span className="grid h-[clamp(64px,5.8vw,88px)] w-[clamp(64px,5.8vw,88px)] place-items-center rounded-full border-[4px] border-white bg-[#16265c]/70 text-white transition-colors group-hover:bg-[#16265c]/90">
    <svg viewBox="0 0 24 24" width="44%" height="44%" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M8 5.5v13L18.5 12z" /></svg>
  </span>
)

export function VideoYeri({ hangi, ad, basla = 0, children }: { hangi: keyof typeof VIDEOLAR; ad: string; /** artınca video başlar (“Tanıtım Videosunu İzle”) */ basla?: number; children: ReactNode }) {
  const v = VIDEOLAR[hangi]
  const ref = useRef<HTMLVideoElement>(null)
  const [basladi, setBasladi] = useState(false)
  useEffect(() => { if (basla) ref.current?.play().catch(() => {}) }, [basla])
  // tam ekranda video kırpılmaz (object-contain); telefon izin veriyorsa ekran yan döner ki görüntü büyüsün
  useEffect(() => {
    const e = ref.current
    if (!e) return
    const yon = screen.orientation as (ScreenOrientation & { lock?: (y: string) => Promise<void> }) | undefined
    const degis = () => {
      if (document.fullscreenElement === e) void yon?.lock?.('landscape').catch(() => {})
      else try { yon?.unlock() } catch { /* desteklenmiyor */ }
    }
    e.addEventListener('fullscreenchange', degis)
    return () => e.removeEventListener('fullscreenchange', degis)
  }, [])
  if (!v) return <>{children}</>
  return (
    <div className="absolute inset-0 bg-[#10204a]">
      <video ref={ref} src={v.src} poster={v.kapak} aria-label={ad} preload="metadata" playsInline controls={basladi} onPlay={() => setBasladi(true)} className="h-full w-full object-cover [&:fullscreen]:bg-black [&:fullscreen]:object-contain" />
      {!basladi && <button onClick={() => void ref.current?.play()} aria-label={`${ad} videosunu oynat`} className="group absolute inset-0 grid place-items-center"><Oynat /></button>}
    </div>
  )
}
