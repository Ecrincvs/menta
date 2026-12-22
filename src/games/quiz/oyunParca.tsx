/**
 * Ada sonu oyunlarının ortak parçaları (tasarımlar: docs/reference/{labirent,firlat,kanat,kosu}-referans.jpeg).
 * Görseller `scripts/art/oyunlar-kirp.py` ile hazırlanır.
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Avatar } from '../../characters/Avatar'
import { DEFAULT_AVATAR, normalizeAvatar } from '../../characters/avatarTypes'
import { Obj } from '../../components/ui/Obj'
import { SpeechBubble } from '../../components/ui/SpeechBubble'
import { useGame } from '../../state/store'
import type { ChoiceQ, Option } from './types'
import { VisualView } from './Visuals'

export const OYUN = '/assets/art/oyun'
/** pembe · mavi · yeşil: şık hapı, yazı ve parıltı renkleri */
export const RENKLER = [
  { ad: 'pembe', hap: 'linear-gradient(180deg,#ffdbe6,#fbb6cb)', kenar: '#d9628a', yazi: '#6b1c40', harf: '#e0557f', isik: 'rgba(255,150,200,0.55)', acik: '#fbc3d2', orta: '#f39ab4' },
  { ad: 'mavi', hap: 'linear-gradient(180deg,#dceeff,#acd4fb)', kenar: '#4f8fd6', yazi: '#142f5c', harf: '#4a90dc', isik: 'rgba(130,215,255,0.6)', acik: '#c3ddf8', orta: '#92bdec' },
  { ad: 'yesil', hap: 'linear-gradient(180deg,#e2f8cc,#b5e592)', kenar: '#5ba53f', yazi: '#1e4a20', harf: '#5fae3e', isik: 'rgba(160,240,130,0.6)', acik: '#c7ebb0', orta: '#92d07c' },
]

/** ögenin piksel ölçüsü (yeniden boyutlanınca güncellenir) */
export function useBoy() {
  const ref = useRef<HTMLDivElement>(null)
  const [boy, setBoy] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const e = ref.current
    if (!e) return
    const olc = () => setBoy({ w: e.clientWidth, h: e.clientHeight })
    olc()
    const g = new ResizeObserver(olc)
    g.observe(e)
    return () => g.disconnect()
  }, [])
  return [ref, boy] as const
}

/** krem, altın çerçeveli soru paneli + varsa resim */
export function SoruPaneli({ q }: { q: ChoiceQ }) {
  return (
    <div className="mk-oyun-soru z-20 flex w-[min(960px,92vw)] items-center gap-2">
      <div className="min-w-0 flex-1">
        <SpeechBubble soru text={q.prompt} spoken={q.spoken} tail="none" size={q.prompt.length > 60 ? 'sm' : 'md'} className="mk-masal-soru" />
      </div>
      {q.visual && (
        <div className="grid max-h-[clamp(84px,17vh,150px)] shrink-0 place-items-center overflow-hidden rounded-[20px] border-2 border-[#d9aa6c] bg-[#fffaf0] p-1.5 shadow-[0_6px_16px_rgba(60,40,20,0.2)] [zoom:0.62]">
          <VisualView v={q.visual} size="sm" />
        </div>
      )}
    </div>
  )
}

export function Yonerge({ children }: { children: string }) {
  return <p className="mk-oyun-yonerge pb-1 text-center text-[clamp(13px,1.4vw,16px)] font-extrabold leading-snug text-white [text-shadow:0_1px_3px_rgba(30,45,10,0.95),0_0_8px_rgba(30,45,10,0.7)]">{children}</p>
}

/** şık yazısı: uzun cevapta küçülür, heceden bölünür */
export function SikYazi({ o, renk, boy, img = 'clamp(26px, 5vh, 44px)', cizik = false }: { o: Option; renk: string; boy: number; img?: string; cizik?: boolean }) {
  const n = o.label?.length ?? 0
  return (
    <>
      {o.img && <Obj name={o.img} size={img} shadow={false} />}
      {o.label && (
        <span lang="tr" className={`mk-display max-w-full hyphens-auto text-center leading-[1.12] [overflow-wrap:anywhere] ${cizik ? 'line-through' : ''}`} style={{ color: renk, fontSize: Math.max(11.5, boy * (n > 34 ? 0.62 : n > 22 ? 0.74 : n > 13 ? 0.86 : 1)) }}>
          {o.label}
        </span>
      )}
    </>
  )
}

/** Tasarımdaki hareketli kaşif; çocuk başka bir kaşif seçtiyse kendi kaşifi görünür. `boy` yüksekliktir. */
export function Kasif({ poz, boy, style }: { poz: 'lab-kasif' | 'kosu-kasif' | 'kasif-sapan'; boy: number; style?: CSSProperties }) {
  const avatar = useGame((s) => s.avatar)
  const asil = useMemo(() => normalizeAvatar(avatar).preset === DEFAULT_AVATAR.preset, [avatar])
  return asil ? <img src={`${OYUN}/${poz}.webp`} alt="" draggable={false} className="block max-w-none" style={{ height: boy, width: 'auto', ...style }} /> : <Avatar config={avatar} still size={boy} />
}

/** çözülünce ortada görünen doğru cevap */
export function DogruKart({ q }: { q: ChoiceQ }) {
  const o = q.options[q.answer]
  return (
    <div className="mk-dogru-kart pointer-events-none absolute left-1/2 top-[40%] z-20 flex w-max max-w-[80%] flex-col items-center gap-1 rounded-[22px] border-[3px] border-[#3fb24a] bg-[linear-gradient(180deg,#f3fde9,#cdeeb0)] px-6 py-3 text-center shadow-[inset_0_0_0_2.5px_rgba(255,255,255,0.9),0_5px_0_#3fb24a,0_12px_20px_rgba(63,178,74,0.30)]">
      {o.img && <Obj name={o.img} size={46} shadow={false} />}
      {o.label && <span className="mk-display text-[clamp(18px,2.4vw,26px)] leading-tight text-[#1b2559]">{o.label}</span>}
    </div>
  )
}
