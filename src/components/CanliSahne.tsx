/**
 * CANLI GİRİŞ SAHNESİ — giriş sayfasının tilkili resmi, katmanlarından kurulur ve yaşar (kesim: scripts/art/giris-katman.py).
 * Kendi başına çalışan parçalar: gözler, bakış, ağız, baş/kulak (useTilki) · nefes, kuyruk, bitkiler, bulutlar (CSS, index.css)
 * · kuşlar, yapraklar, kelebekler (useUcanlar). Zamanlar rastgeledir ki hareket kendini tekrar etmesin.
 * Yalnızca transform + opacity oynar. Katmanlar inene kadar ve sakin modda durağan resim görünür (sakin modda gözler açık).
 */
import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { useGame } from '../state/store'
import { YER } from './girisKatman'

type Ad = keyof typeof YER
const W = 1672, H = 941
const K = '/assets/art/giris/katman/'
/** mavi giriş için yeniden renklenen katmanlar (scripts/art/giris-mavi.py) */
const MAVI = new Set(['bos', 'bulut-buyuk', 'bulut-orta', 'bulut-kale', 'kale', 'cerceve-sol', 'cerceve-sag'])
const yol = (ad: string) => `${MAVI.has(ad) ? '/assets/art/giris/mavi/' : K}${ad}.webp`
const EK = ['bos', 'yaprak-1', 'yaprak-2', 'kelebek']
const yz = (x: number, y: number) => `${(x / W) * 100}% ${(y / H) * 100}%`
const rast = (a: number, b: number) => a + Math.random() * (b - a)
const sec = <T,>(l: readonly T[]) => l[Math.floor(Math.random() * l.length)]

const Kat = ({ ad, ...r }: { ad: Ad; 'data-k'?: string; style?: CSSProperties }) => {
  const [x, y, en, boy] = YER[ad]
  return <img src={yol(ad)} alt="" draggable={false} {...r} style={{ position: 'absolute', left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(en / W) * 100}%`, height: `${(boy / H) * 100}%`, maxWidth: 'none', ...r.style }} />
}
/** aynı eksende dönen/kayan parça grubu; m = eksen noktası (sahne birimi) */
const Grup = ({ m, cls = '', k, style, children }: { m?: [number, number]; cls?: string; k?: string; style?: CSSProperties; children: ReactNode }) => (
  <div data-k={k} className={`absolute inset-0 ${cls}`} style={{ transformOrigin: m && yz(...m), ...style }}>{children}</div>
)
const ruzgar = (sure: number, aci: number, gecikme = 0) => ({ '--aci': `${aci}deg`, animationDuration: `${sure}s`, animationDelay: `${-gecikme}s` }) as CSSProperties

/** bekle() etkisi kaldırılınca sessizce durur; sekme gizliyken sıradaki hareket başlamaz */
function dongu(calis: (bekle: (ms: number) => Promise<void>) => Promise<void>) {
  let acik = true
  const zaman = new Set<number>()
  const bekle = (ms: number) => new Promise<void>((ok) => {
    const t = window.setTimeout(() => { zaman.delete(t); if (!acik) return; if (document.hidden) void bekle(600).then(ok); else ok() }, ms)
    zaman.add(t)
  })
  void (async () => { while (acik) await calis(bekle) })()
  return () => { acik = false; zaman.forEach(clearTimeout) }
}

/* ------------------------------------------------------------------ tilki: göz kırpma, bakış, gülümseme, baş, kulak */
const BAKIS: [number, number][] = [[0, 0], [0, 0], [1.4, -1.9], [-2.4, -0.8], [2.2, 0.2], [-1.6, 1.5], [0.4, 1.8], [-2.6, 0.5]]
function useTilki(ref: RefObject<HTMLDivElement | null>, acik: boolean) {
  useEffect(() => {
    const kok = ref.current
    if (!acik || !kok) return
    const al = (k: string) => [...kok.querySelectorAll<HTMLElement>(`[data-k="${k}"]`)]
    const goz = al('goz'), kapali = al('kapali'), iris = al('iris'), bas = al('bas')[0], acikAgiz = al('agiz-acik')[0], kapaliAgiz = al('agiz-kapali')[0], yanak = al('yanak')[0]
    const son = { duration: 0, fill: 'forwards' } as const
    // iki göz aynı anda: göz ezilerek iner, en altta kapalı göz çizimi görünür
    const kapat = async (ms: number) => {
      await Promise.all(goz.map((g) => g.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.42)' }], { duration: ms, easing: 'ease-in', fill: 'forwards' }).finished))
      goz.forEach((g) => (g.style.opacity = '0')); kapali.forEach((g) => (g.style.opacity = '1'))
    }
    const ac = async (ms: number) => {
      goz.forEach((g) => (g.style.opacity = '1')); kapali.forEach((g) => (g.style.opacity = '0'))
      await Promise.all(goz.map((g) => g.animate([{ transform: 'scaleY(0.42)' }, { transform: 'scaleY(1)' }], { duration: ms, easing: 'cubic-bezier(0.2,0.7,0.3,1)', fill: 'forwards' }).finished))
    }
    const agiz = (gulen: boolean) => { acikAgiz.style.opacity = gulen ? '1' : '0'; kapaliAgiz.style.opacity = gulen ? '0' : '1'; yanak.style.opacity = gulen ? '1' : '0' }
    const egil = (d: number) => { bas.style.transform = `rotate(${d}deg)` }
    const bak = ([x, y]: [number, number]) => iris.forEach((i) => { i.style.transform = `translate(${(x / 37) * 100}%, ${(y / 38) * 100}%)` })
    goz.forEach((g) => g.animate([{ transform: 'scaleY(0.42)' }], son))
    let ilk = true
    const dur = [
      dongu(async (bekle) => {
        if (ilk) { ilk = false; await bekle(900); await ac(190); agiz(true); await bekle(rast(1400, 2200)) }
        const tur = Math.random()
        await kapat(75)
        if (tur < 0.2) { agiz(false); await bekle(rast(900, 1500)); await ac(170); await bekle(300); agiz(true) } // keyifle gözlerini yumar
        else { await bekle(rast(45, 80)); await ac(120); if (tur > 0.82) { await bekle(110); await kapat(70); await bekle(50); await ac(120) } } // bazen çift kırpar
        if (tur > 0.2 && tur < 0.45) agiz(true)
        await bekle(rast(2200, 5600))
      }),
      dongu(async (bekle) => {
        await bekle(rast(2600, 5200))
        const b = sec(BAKIS); bak(b)
        if (Math.random() < 0.55) egil(b[0] * 0.28 + rast(-0.35, 0.35))
        await bekle(rast(900, 2600))
        if (Math.random() < 0.5) { bak([0, 0]); egil(0) }
      }),
      dongu(async (bekle) => { await bekle(rast(5200, 9800)); agiz(false); await bekle(rast(2200, 4200)); agiz(true) }),
      dongu(async (bekle) => {
        await bekle(rast(3200, 8200))
        const [k, y] = sec([['kulak-sol', -1], ['kulak-sag', 1], ['kulak-sol', -1]] as const)
        const a = rast(2.2, 4) * y
        await al(k)[0]?.animate([{ transform: 'rotate(0)' }, { transform: `rotate(${a}deg)`, offset: 0.22 }, { transform: `rotate(${-a * 0.25}deg)`, offset: 0.48 }, { transform: `rotate(${a * 0.6}deg)`, offset: 0.68 }, { transform: 'rotate(0)' }], { duration: rast(420, 620), easing: 'ease-in-out' }).finished
      }),
    ]
    return () => dur.forEach((d) => d())
  }, [ref, acik])
}

/* ------------------------------------------------------------------ gökte ve bahçede uçuşanlar */
const yolla = (x: number, y: number) => `translate(${(x / W) * 100}%, ${(y / H) * 100}%)`
/** kelebeklerin dolaştığı çiçekli köşeler: yazıların ve tilkinin yüzünün dışında */
const KELEBEK: [number, number][][] = [
  [[742, 560], [800, 520], [846, 590], [790, 640], [735, 690], [850, 660], [700, 740], [815, 730]],
  [[128, 842], [60, 800], [190, 880], [340, 742], [250, 800], [30, 860], [160, 770]],
]
function useUcanlar(ref: RefObject<HTMLDivElement | null>, acik: boolean) {
  useEffect(() => {
    const kok = ref.current
    if (!acik || !kok) return
    const al = (k: string) => [...kok.querySelectorAll<HTMLElement>(`[data-k="${k}"]`)]
    const dur = [
      ...al('yaprak').map((e, i) => dongu(async (bekle) => {
        await bekle(i * 4200 + rast(1500, 9000))
        const x = rast(120, 420), y = rast(30, 90), n = 7, sure = rast(9500, 15000), gen = rast(420, 760), ic = e.firstElementChild as HTMLElement
        const nokta = Array.from({ length: n + 1 }, (_, k) => ({ transform: yolla(x + (gen * k) / n + Math.sin(k * 1.7 + i) * 26, y + (690 * k) / n + Math.cos(k * 2.1) * 18), opacity: k === 0 || k === n ? 0 : 1, easing: 'ease-in-out' }))
        ic.animate([{ transform: 'rotate(0) scaleX(1)' }, { transform: `rotate(${rast(140, 220)}deg) scaleX(0.55)` }, { transform: `rotate(${rast(300, 460)}deg) scaleX(1)` }], { duration: sure, easing: 'linear' })
        await e.animate(nokta, { duration: sure }).finished
      })),
      ...al('kelebek').map((e, i) => {
        let yer = KELEBEK[i][0], kaybol = true
        return dongu(async (bekle) => {
          if (kaybol) { await bekle(i * 3500 + rast(1200, 4000)); kaybol = false; e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: 'forwards' }) }
          const hedef = sec(KELEBEK[i].filter((k) => k !== yer)), [x0, y0] = yer, [x1, y1] = hedef, uzak = Math.hypot(x1 - x0, y1 - y0), n = 6
          const nokta = Array.from({ length: n + 1 }, (_, k) => { const t = k / n, s = Math.sin(t * Math.PI); return { transform: yolla(x0 + (x1 - x0) * t + s * rast(-14, 14), y0 + (y1 - y0) * t - s * 26 + (k && k < n ? rast(-13, 13) : 0)), easing: 'ease-in-out' } })
          e.dataset.ucuyor = '1'
          await e.animate(nokta, { duration: 900 + uzak * rast(13, 19), fill: 'forwards' }).finished
          yer = hedef
          if (Math.random() < 0.6) { e.dataset.ucuyor = '0'; await bekle(rast(1200, 3800)) } // çiçeğe konar
          if (Math.random() < 0.12) { await e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: 'forwards' }).finished; kaybol = true; await bekle(rast(5000, 12000)) }
        })
      }),
      ...al('kuslar').map((e) => {
        let ilk = true
        return dongu(async (bekle) => {
          const ilkUcus = ilk; await bekle(ilk ? 1800 : rast(11000, 26000)); ilk = false
          const y = rast(70, 200), sag = ilkUcus || Math.random() < 0.7, a = sag ? -110 : W + 40, b = sag ? W + 40 : -110
          ;(e.firstElementChild as HTMLElement).style.transform = `scaleX(${sag ? 1 : -1})`
          await e.animate([0, 0.3, 0.6, 1].map((t) => ({ transform: yolla(a + (b - a) * t, y + Math.sin(t * 5) * 26 - t * 30), offset: t })), { duration: rast(30000, 42000), easing: 'linear' }).finished
        })
      }),
    ]
    return () => { dur.forEach((d) => d()); kok.querySelectorAll('[data-ucan]').forEach((e) => e.getAnimations({ subtree: false }).forEach((x) => x.cancel())) }
  }, [ref, acik])
}
const Ucan = ({ k, en, children }: { k: string; en: number; children: ReactNode }) => (
  <div data-k={k} data-ucan className="absolute inset-0" style={{ opacity: k === 'kuslar' ? 1 : 0, transform: k === 'kuslar' ? yolla(-200, 0) : undefined }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: `${(en / W) * 100}%` }}>{children}</div>
  </div>
)
const Kus = ({ x, y, b, d }: { x: number; y: number; b: number; d: number }) => (
  <g transform={`translate(${x} ${y}) scale(${b})`} fill="none" stroke="#6f6aa8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <g className="mk-cs-kanat" style={{ animationDelay: `${-d}s`, animationDuration: `${2.5 + d * 0.23}s` }}><path d="M0 0C-4-6-9-8-15-7" /><path d="M0 0C4-6 9-8 15-7" /></g>
    <path d="M-2 .4C0 2 3 1.800 6 .6" strokeWidth="3.4" />
  </g>
)
/** çimen tutamı: resimdeki sarı-yeşil çayırın kenarında */
const Cimen = ({ x, y, b, s }: { x: number; y: number; b: number; s: number }) => (
  <Grup m={[x, y]} cls="mk-cs-ruzgar" style={ruzgar(s, 5, s * 1.7)}>
    <svg viewBox="-14 -24 28 25" style={{ position: 'absolute', left: `${((x - 14 * b) / W) * 100}%`, top: `${((y - 24 * b) / H) * 100}%`, width: `${((28 * b) / W) * 100}%` }}>
      <path d="M-7 1C-8-7-11-11-13-14-8-12-5-7-4 1ZM5 1C6-8 9-13 13-17 11-10 9-5 8 1Z" fill="#8cab2c" /><path d="M-3 1C-3-10-2-17 1-23 3-15 3-7 3 1Z" fill="#a9bf37" />
    </svg>
  </Grup>
)

export function CanliSahne({ yedek, style }: { yedek: string; style: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  const calm = useGame((s) => s.settings.calm)
  const azalt = useReducedMotion()
  const sakin = calm || !!azalt
  const [hazir, setHazir] = useState(false)
  useEffect(() => {
    let acik = true
    void Promise.all([...EK, ...Object.keys(YER)].map((ad) => { const i = new Image(); i.src = yol(ad); return i.decode() })).then(() => { if (acik) setHazir(true) }).catch(() => {})
    return () => { acik = false }
  }, [])
  const canli = hazir && !sakin
  useTilki(ref, canli)
  useUcanlar(ref, canli)
  const goz = (ad: 'sol' | 'sag', m: [number, number]) => (
    <Grup m={m} k="goz" style={{ opacity: sakin ? 1 : 0 }}>
      <Kat ad={`ak-${ad}`} /><Kat ad={`iris-${ad}`} data-k="iris" style={{ transition: 'transform 170ms cubic-bezier(0.3,0,0.2,1)' }} /><Kat ad={`cerceve-${ad}`} />
    </Grup>
  )
  const gecis: CSSProperties = { transition: 'opacity 240ms ease' }
  return (
    <div role="img" aria-label="Gözlüklü tilki Fındık bir tepenin önünde kitap okuyor" className="pointer-events-none select-none" style={{ position: 'absolute', maxWidth: 'none', ...style }}>
      <img src={yedek} alt="" draggable={false} className="absolute inset-0 h-full w-full" />
      {hazir && (
        <div ref={ref} key={String(sakin)} className={`mk-cs absolute inset-0 ${sakin ? 'mk-cs-sakin' : ''}`} aria-hidden>
          <img src={yol('bos')} alt="" draggable={false} className="absolute inset-0 h-full w-full" />
          <Grup cls="mk-cs-bulut" style={{ '--a': '-13%', '--z': '7%', animationDuration: '118s', animationDelay: '-76s' } as CSSProperties}><Kat ad="bulut-buyuk" /></Grup>
          <Grup cls="mk-cs-bulut" style={{ '--a': '-9%', '--z': '17%', animationDuration: '146s', animationDelay: '-58s' } as CSSProperties}><Kat ad="bulut-orta" /></Grup>
          <Grup cls="mk-cs-bulut" style={{ '--a': '-3%', '--z': '3.4%', animationDuration: '74s', animationDelay: '-36s' } as CSSProperties}><Kat ad="bulut-kale" /></Grup>
          <Kat ad="kale" />
          {!sakin && <Ucan k="kuslar" en={96}><svg viewBox="0 0 96 56" className="block w-full overflow-visible"><Kus x={18} y={16} b={0.72} d={0.2} /><Kus x={70} y={22} b={0.62} d={1.1} /><Kus x={44} y={42} b={0.8} d={0.7} /></svg></Ucan>}
          <Cimen x={806} y={746} b={1} s={3.7} /><Cimen x={872} y={741} b={0.8} s={4.3} /><Cimen x={948} y={739} b={0.7} s={3.9} /><Cimen x={312} y={775} b={0.9} s={4.6} />
          <Grup m={[20, 736]} cls="mk-cs-ruzgar" style={ruzgar(5.9, 1.5, 2)}><Kat ad="cali" /></Grup>
          <Grup m={[14, 366]} cls="mk-cs-ruzgar" style={ruzgar(4.7, 2.6, 1)}><Kat ad="dal-sol" /></Grup>
          <Grup m={[190, -40]} cls="mk-cs-ruzgar" style={ruzgar(6.7, 1.1, 3)}><Kat ad="dal-ust" style={{ transform: 'translateY(-5%)' }} /></Grup>
          <Grup m={[60, 40]} cls="mk-cs-ruzgar" style={ruzgar(7.9, 0.9, 5)}><Kat ad="tac" style={{ transform: 'translate(-2.5%, -2.5%)' }} /></Grup>
          <Grup m={[340, -60]} cls="mk-cs-ruzgar" style={ruzgar(5.3, 1.7, 4)}><Kat ad="dal-orta" style={{ transform: 'translateY(-5%)' }} /></Grup>

          <Grup m={[432, 728]} cls="mk-cs-kuyruk"><Kat ad="kuyruk" /></Grup>
          <Grup m={[570, 705]} cls="mk-cs-nefes">
            <Grup m={[576, 640]} k="bas" style={{ transition: 'transform 1100ms cubic-bezier(0.4,0,0.2,1)' }}>
              <Grup m={[456, 528]} k="kulak-sol"><Kat ad="kulak-sol" /></Grup>
              <Grup m={[570, 466]} k="kulak-sag"><Kat ad="kulak-sag" /></Grup>
              <Kat ad="bas" />
              <div data-k="yanak" className="absolute inset-0" style={{ opacity: 0, transition: 'opacity 600ms ease' }}>
                {([[515, 600, 48, 22], [642, 563, 30, 17]] as const).map(([x, y, en, boy]) => <span key={x} className="absolute rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,110,110,0.34),transparent)]" style={{ left: `${((x - en / 2) / W) * 100}%`, top: `${((y - boy / 2) / H) * 100}%`, width: `${(en / W) * 100}%`, height: `${(boy / H) * 100}%` }} />)}
              </div>
              <Kat ad="agiz-kapali" data-k="agiz-kapali" style={{ ...gecis, opacity: sakin ? 0 : 1 }} />
              <Kat ad="agiz-acik" data-k="agiz-acik" style={{ ...gecis, opacity: sakin ? 1 : 0 }} />
              {(['sol', 'sag'] as const).map((ad) => <Kat key={ad} ad={`kapali-${ad}`} data-k="kapali" style={{ opacity: sakin ? 0 : 1 }} />)}
              {goz('sol', [534, 576])}{goz('sag', [619, 556])}
            </Grup>
            <Kat ad="govde" />
          </Grup>

          <Grup m={[70, 960]} cls="mk-cs-ruzgar" style={ruzgar(6.1, 1.3, 2)}><Kat ad="bitki-sol" style={{ transform: 'translateY(5%)' }} /></Grup>
          <Grup m={[1610, 960]} cls="mk-cs-ruzgar" style={ruzgar(6.9, 1.3, 4)}><Kat ad="bitki-sag" style={{ transform: 'translateY(5%)' }} /></Grup>
          {!sakin && <>
            {['yaprak-1', 'yaprak-2', 'yaprak-1'].map((y, i) => <Ucan key={i} k="yaprak" en={[24, 20, 17][i]}><img src={yol(y)} alt="" className="w-full" /></Ucan>)}
            {[48, 36].map((en, i) => <Ucan key={en} k="kelebek" en={en}><img src={`${K}kelebek.webp`} alt="" className="mk-cs-kelebek w-full" style={{ filter: i ? 'hue-rotate(-62deg) saturate(0.9)' : undefined }} /></Ucan>)}
          </>}
        </div>
      )}
    </div>
  )
}
