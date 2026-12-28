/**
 * VİDEO YERİ — tanıtım sayfasındaki video çerçevesi. Ders videosu gelene kadar “video” sözü hiçbir yerde geçmez (proje sahibi 2026-12-27). Video hazır olunca dosya `public/assets/video/` içine konur,
 * adresi aşağıya yazılır; başka bir şey değişmez. Video yokken yerine `children` görünür (sahte oynatma çubuğu çizilmez).
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'

export const VIDEOLAR: Record<'tanitim' | 'ders', { src: string; kapak?: string } | null> = {
  tanitim: { src: '/assets/video/tanitim.mp4', kapak: '/assets/art/tanitim/ust-kapak.webp' }, // film: tanitim/giris-kurgu.py; kapak filmin kendi karesi: tilkinin el salladığı an (proje sahibi 2026-12-28)
  ders: null, // “Dersler” bölümündeki örnek ders videosu; yokken ders yolunun görüntüsü durur
}

/** ortadaki yuvarlak oynat düğmesinin görünümü (referans tanitim-referans-3.png) */
const Oynat = () => (
  <span className="grid aspect-square w-[15%] min-w-[54px] place-items-center rounded-full border-[clamp(4px,0.550vw,7px)] border-white bg-[#4a3f6b]/75 text-white transition-colors group-hover:bg-[#4a3f6b]/90">
    <svg viewBox="0 0 24 24" width="50%" fill="currentColor" stroke="currentColor" strokeWidth="2.500" strokeLinejoin="round" aria-hidden><path d="M8 5.500v13L18.500 12z" /></svg>
  </span>
)

export function VideoYeri({ hangi, ad, children }: { hangi: keyof typeof VIDEOLAR; ad: string; children?: ReactNode }) {
  const v = VIDEOLAR[hangi]
  const ref = useRef<HTMLVideoElement>(null)
  const [basladi, setBasladi] = useState(false)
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
      {!basladi && <button onClick={() => void ref.current?.play()} aria-label={`${ad} videosunu oynat`} className="group absolute inset-0 grid place-items-center rounded-[inherit] pt-[17%] outline-offset-[-6px]"><Oynat /></button>}
    </div>
  )
}
