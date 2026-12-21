/** Sahne kadrajı: resim her ekranda alanı tam kaplar; önemli bölge (odak) yan panellerin arasında kalan boşluğun ortasına gelir. */
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'

interface Kutu { x: number; y: number; w: number; h: number }
const sinirla = (v: number, max: number) => Math.min(Math.max(0, v), Math.max(0, max))

/** yakin: yatay telefonda da odağa yaklaşılır (panellerin arasına sığacak kadar) */
/** sahne: resmin boyu · odak: her zaman görünmesi gereken bölge. Üstte duran paneller `data-yan` ile işaretlenir. */
export function useKadraj(sahne: { w: number; h: number }, odak: Kutu, yakin = false) {
  const ref = useRef<HTMLDivElement>(null)
  const [k, setK] = useState({ x: 0, y: 0, w: sahne.w, h: sahne.h, olcek: 1, sag: 0 })
  useLayoutEffect(() => {
    const e = ref.current
    if (!e) return
    const olc = () => {
      const r = e.getBoundingClientRect()
      if (!r.width || !r.height) return
      let sol = 0, sag = 0
      e.parentElement!.querySelectorAll('[data-yan]').forEach((y) => {
        if (getComputedStyle(y).position !== 'absolute') return
        const b = y.getBoundingClientRect()
        if (b.width > r.width * 0.45) return // sahnenin parçası olan geniş tepsi yan panel sayılmaz
        if (b.left + b.width / 2 < r.left + r.width / 2) sol = Math.max(sol, b.right - r.left)
        else sag = Math.max(sag, r.right - b.left)
      })
      const oran = r.width / r.height
      const tam = Math.min(sahne.w, sahne.h * oran)
      // panel yoksa (dik telefon) odağa yaklaşılır; panel varsa sahnenin tamamı görünür
      const w = yakin && (sol || sag) && r.height < 480 ? Math.min(tam, Math.max((odak.w * r.width) / Math.max(120, r.width - sol - sag), odak.h * oran)) : sol || sag ? tam : Math.min(tam, Math.max(odak.w, odak.h * oran))
      const h = w / oran
      setK({ x: sinirla(odak.x + odak.w / 2 - (w * (sol + r.width - sag)) / 2 / r.width, sahne.w - w), y: sinirla(odak.y + odak.h / 2 - h / 2, sahne.h - h), w, h, olcek: r.width / w, sag })
    }
    olc()
    const g = new ResizeObserver(olc)
    g.observe(e)
    return () => g.disconnect()
    // sahne ve odak sabittir
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  /** alt verilirse kutu, ekranın altından en az o kadar (px) yukarıda kalır */
  /** sahne bölgesinin ekrandaki yeri (CSS değişkenleri: --l --t --w --h, --sag: sağ panelin kapladığı en) */
  const yer = (b: Kutu, alt?: number) => ({ '--l': `${(b.x - k.x) * k.olcek}px`, '--t': `${alt === undefined ? (b.y - k.y) * k.olcek : Math.min((b.y - k.y) * k.olcek, (k.h - b.h) * k.olcek - alt)}px`, '--w': `${b.w * k.olcek}px`, '--h': `${b.h * k.olcek}px`, '--sag': `${k.sag}px` }) as CSSProperties
  /** aynısı, ama dar ekranda yan panelin altına girmez, kısa pencerede altı kesilmez (alt: altta kalacak boşluk, px) */
  const sigan = (b: Kutu, alt = 8) => {
    const son = k.w * k.olcek - k.sag - 10
    const sol = Math.max(10, (b.x - k.x) * k.olcek)
    return { ...yer(b, alt), '--l': `${sol}px`, '--w': `${Math.min((b.x + b.w - k.x) * k.olcek, son) - sol}px` } as CSSProperties
  }
  return { ref, sigan, olcek: k.olcek, /** kartlar sahnenin üstünde duruyor (bilgisayar, yatay tablet) */ genis: k.sag > 0 && k.h * k.olcek >= 400, viewBox: `${k.x} ${k.y} ${k.w} ${k.h}`, yer }
}
