/**
 * SOLUCAN — ada sonu oyunları için solucan (yılan) türü oyun (özgün).
 * Solucan kareli alanda durmadan ilerler; çocuk yönünü değiştirir. Alanda A, B, C harfli renkli yemler vardır ve
 * her yem bir cevaptır (hangi rengin hangi cevap olduğu üstteki tabelalarda yazar). Solucan DOĞRU cevabın yemini
 * yemeli, yanlış yemlerden uzak durmalıdır. Yanlış yemi yerse can gider (ceza) ve o yem kaybolur.
 * Küçük yapraklar solucanı uzatır (yalnızca eğlence). Kenardan çıkan solucan karşı kenardan girer; kendine çarpmak ceza değildir.
 *
 * Kontroller: ok tuşları / W A S D · ekrandaki yön düğmeleri · kaydırma. Solucan ilk yön verilince yola çıkar.
 * Çatı sözleşmesi ChoiceView ile aynıdır: `pick(i)` doğru/yanlışı oyun motoruna bildirir.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SpeechBubble } from '../../components/ui/SpeechBubble'
import { Obj } from '../../components/ui/Obj'
import { StarBurst } from '../../components/fx/Confetti'
import { makeRng, shuffle } from '../../learning/rng'
import { useGame } from '../../state/store'
import { sfx } from '../../audio/sfx'
import type { ChoiceQ } from './types'
import { VisualView } from './Visuals'

type Durum = 'idle' | 'wrong' | 'win' | 'glow'
const SANAT = '/assets/art/yilan'
/** A elma · B yaban mersini · C armut (tasarım: docs/reference/yilan-referans.jpeg) */
const YEM = [
  { img: 'elma', hap: 'linear-gradient(180deg,#ffc2cf 0%,#fb8fa8 46%,#f0708f 100%)', harf: '#d4486d', isik: '#ffd2c4' },
  { img: 'yaban', hap: 'linear-gradient(180deg,#b5dcff 0%,#6db8f5 46%,#4a9fe8 100%)', harf: '#3478c8', isik: '#bfeaff' },
  { img: 'armut', hap: 'linear-gradient(180deg,#d3f2a4 0%,#97d763 46%,#74c044 100%)', harf: '#418a30', isik: '#f0ffb0' },
]
const YAPRAK = ['yaprak-y', 'yaprak-t', 'yaprak-s']
const HARF = ['A', 'B', 'C']
/** ahşap-altın çerçeve (haplar, düğmeler) */
const CERCEVE = '0 0 0 2px #fff0cf, 0 0 0 5px #d9aa6c, 0 0 0 6.5px #a87440, 0 6px 10px 5px rgba(60,40,20,0.2)'
const SATIR = 7
type Yon = 0 | 1 | 2 | 3 // yukarı, sağ, aşağı, sol
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]

type Ozellik = { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }

/** Dik ekranda 8, geniş ekranda 12 sütun: kareler ve yemler telefonda da büyük kalır. */
export function SolucanView(p: Ozellik) {
  const olc = () => (window.innerHeight > window.innerWidth ? 8 : 12)
  const [sutun, setSutun] = useState(olc)
  useEffect(() => {
    const f = () => setSutun(olc())
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  return <Tahta key={sutun} SUTUN={sutun} {...p} />
}

function Tahta({ q, state, pick, feedback, SUTUN }: Ozellik & { SUTUN: number }) {
  const calm = useGame((s) => s.settings.calm)
  const cozuldu = feedback === 'correct' || feedback === 'reveal'

  // yemler: doğru + en çok 2 yanlış; solucanın başlangıç yolundan uzak, birbirinden ayrık karelerde
  const { secenekler, yemler, yapraklar } = useMemo(() => {
    const r = makeRng()
    const yanlis = shuffle(r, q.options.map((_, i) => i).filter((i) => i !== q.answer)).slice(0, 2)
    const secenekler = shuffle(r, [q.answer, ...yanlis])
    const bos = shuffle(r, Array.from({ length: SUTUN * SATIR }, (_, k) => k).filter((k) => Math.floor(k / SUTUN) !== 3 || k % SUTUN > 5)) // başlangıç satırının solu boş kalsın
    const yemler: number[] = []
    // üç yem her zaman sığsın: aralık önce 4 kare, olmazsa 3, 2
    for (const [aralik, k] of [4, 3, 2].flatMap((a) => bos.map((k) => [a, k]))) {
      if (yemler.length === secenekler.length) break
      if (yemler.includes(k)) continue
      const x = k % SUTUN, y = Math.floor(k / SUTUN)
      if (x < 1 || x > SUTUN - 2 || y < 1 || y > SATIR - 2) continue
      if (y > 1 && y < 5 && x < 5) continue // solucanın hemen yanında yem olmasın
      if (y === 1 && Math.abs(x + 0.5 - SUTUN / 2) < 3) continue // başlangıç yazısının altında kalmasın
      if (yemler.every((o) => Math.abs((o % SUTUN) - x) + Math.abs(Math.floor(o / SUTUN) - y) >= aralik)) yemler.push(k)
    }
    const yapraklar = bos.filter((k) => !yemler.includes(k)).slice(0, SUTUN > 8 ? 5 : 3)
    return { secenekler, yemler, yapraklar }
  }, [q, SUTUN])

  const [govde, setGovde] = useState<number[]>(() => [3 * SUTUN + 3, 3 * SUTUN + 2, 3 * SUTUN + 1]) // baş önde
  const [yenenYaprak, setYenenYaprak] = useState<number[]>([])
  const [basladi, setBasladi] = useState(false)
  const yon = useRef<Yon>(1)
  const sonYon = useRef<Yon>(1) // son atılan adımın yönü (ters dönmeyi engellemek için)
  const durumRef = useRef(state)
  durumRef.current = state
  const govdeRef = useRef(govde)
  govdeRef.current = govde
  const yaprakRef = useRef(yenenYaprak)
  yaprakRef.current = yenenYaprak

  const don = useCallback(
    (d: Yon) => {
      if (cozuldu) return
      if ((d + 2) % 4 === sonYon.current && basladi) return // tam ters yöne dönülmez
      yon.current = d
      if (!basladi) {
        sonYon.current = d === 3 ? 1 : d // ilk hamlede sola basılırsa solucan kendi üstüne dönmesin
        if (d === 3) yon.current = 1
        setBasladi(true)
      }
    },
    [basladi, cozuldu],
  )
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      const d = ({ ArrowUp: 0, w: 0, W: 0, ArrowRight: 1, d: 1, D: 1, ArrowDown: 2, s: 2, S: 2, ArrowLeft: 3, a: 3, A: 3 } as Record<string, Yon>)[e.key]
      if (d === undefined) return
      e.preventDefault()
      don(d)
    }
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [don])

  // oyun döngüsü: solucan düzenli adımlarla ilerler
  useEffect(() => {
    if (!basladi || cozuldu) return
    const adim = setInterval(
      () => {
        const g = govdeRef.current
        const d = yon.current
        sonYon.current = d
        const bx = (g[0] % SUTUN) + DX[d], by = Math.floor(g[0] / SUTUN) + DY[d]
        const yeni = ((by + SATIR) % SATIR) * SUTUN + ((bx + SUTUN) % SUTUN) // kenardan çıkınca karşıdan girer
        const yem = yemler.indexOf(yeni)
        let uza = false
        if (yem >= 0) {
          const i = secenekler[yem]
          if (durumRef.current(i) !== 'wrong') {
            if (i === q.answer) sfx('pop')
            pick(i) // doğruysa oyun motoru soruyu bitirir; yanlışsa can gider ve yem kaybolur
            uza = true
          }
        } else if (yapraklar.includes(yeni) && !yaprakRef.current.includes(yeni)) {
          sfx('tap')
          setYenenYaprak((y) => [...y, yeni])
          uza = true
        }
        setGovde([yeni, ...(uza ? g : g.slice(0, -1))])
      },
      calm ? 380 : 270,
    )
    return () => clearInterval(adim)
  }, [basladi, calm, cozuldu, pick, q.answer, secenekler, yapraklar, yemler, SUTUN])

  const kaydir = useRef<[number, number] | null>(null)
  const alan = useRef<HTMLDivElement>(null)
  const [boy, setBoy] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const e = alan.current
    if (!e) return
    const olc = () => setBoy({ w: e.clientWidth, h: e.clientHeight })
    olc()
    const g = new ResizeObserver(olc)
    g.observe(e)
    return () => g.disconnect()
  }, [])
  const kw = boy.w / SUTUN, kh = boy.h / SATIR
  const orta = (k: number): [number, number] => [((k % SUTUN) + 0.5) * kw, (Math.floor(k / SUTUN) + 0.5) * kh]
  const komsu = (a: number, b: number) => Math.abs((a % SUTUN) - (b % SUTUN)) + Math.abs(Math.floor(a / SUTUN) - Math.floor(b / SUTUN)) === 1
  const yemBoy = Math.min(kw * 1.06, kh * 1.24, 118)
  const halka = Math.min(kw * 0.8, kh * 0.8, 74)
  const basBoy = Math.min(kw * 1.5, kh * 1.62, 146)
  const [bx, by] = orta(govde[0])
  const adimSuresi = calm ? 0 : 270

  // gövde: kareler arasındaki boşluk ara halkalarla dolar, solucan kesintisiz görünür
  const halkalar: { id: string; x: number; y: number; gec: boolean }[] = []
  for (let j = govde.length - 1; j > 0; j--) {
    const [x, y] = orta(govde[j]), onde = komsu(govde[j], govde[j - 1])
    const gec = j + 1 < govde.length ? komsu(govde[j], govde[j + 1]) : onde
    halkalar.push({ id: `${j}`, x, y, gec })
    if (!onde) continue
    const [ox, oy] = orta(govde[j - 1])
    const ara = Math.max(0, Math.round(Math.hypot(ox - x, oy - y) / (halka * 0.94) + 0.3) - 1)
    for (let n = 1; n <= ara; n++) halkalar.push({ id: `${j}-${n}-${ara}`, x: x + ((ox - x) * n) / (ara + 1), y: y + ((oy - y) * n) / (ara + 1), gec })
  }
  const kay = (x: number, y: number, gec: boolean) => ({ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`, transition: gec && adimSuresi && basladi ? `transform ${adimSuresi}ms linear` : 'none' })

  return (
    <div className="mk-solucan flex h-full flex-col items-center gap-3 px-3">
      <div className="mk-oyun-soru z-20 flex w-[min(960px,92vw)] items-center gap-2">
        <div className="min-w-0 flex-1">
          <SpeechBubble soru text={q.prompt} spoken={q.spoken} tail="none" size={q.prompt.length > 60 ? 'sm' : 'md'} className="mk-orman-soru" />
        </div>
        {q.visual && (
          <div className="grid max-h-[clamp(84px,17vh,150px)] shrink-0 place-items-center overflow-hidden rounded-[20px] border-2 border-[#e2bd86] bg-[#fffaf0] p-1.5 shadow-[0_6px_16px_rgba(60,40,20,0.2)] [zoom:0.62]">
            <VisualView v={q.visual} size="sm" />
          </div>
        )}
      </div>

      {/* yem tabelaları: hangi meyve/harf hangi cevap */}
      <div className="mk-solucan-siklar grid w-[min(1040px,92vw)] gap-x-[18px] gap-y-3 px-1" style={{ gridTemplateColumns: `repeat(${secenekler.length}, minmax(0, 1fr))` }} role="group" aria-label="Cevaplar">
        {secenekler.map((i, k) => {
          const o = q.options[i]
          const yendi = state(i) === 'wrong'
          const dogruGoster = cozuldu && i === q.answer
          return (
            <div key={i} aria-label={`${HARF[k]} yemi: ${o.label ?? 'seçenek'}`} className={`relative flex min-h-[clamp(40px,7vh,60px)] min-w-0 items-center justify-center gap-1.5 rounded-[18px] px-1.5 py-1 max-sm:pl-2.5 max-sm:pt-2.5 sm:justify-start sm:gap-3 sm:rounded-[30px] sm:px-2.5 ${yendi ? 'opacity-50 grayscale' : ''}`} style={{ background: YEM[k].hap, boxShadow: `inset 0 3px 4px rgba(255,255,255,0.65), inset 0 -4px 5px rgba(60,20,60,0.14), ${dogruGoster ? '0 0 0 3px #fff, 0 0 0 7px #3fb24a, 0 0 18px 8px rgba(190,255,150,0.9)' : CERCEVE}` }}>
              <span className="mk-display grid h-6 w-6 shrink-0 place-items-center rounded-full text-[14px] text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.22)] max-sm:absolute max-sm:-left-1.5 max-sm:-top-2 max-sm:border-2 max-sm:border-[#fff0cf] sm:h-10 sm:w-10 sm:text-[23px]" style={{ background: YEM[k].harf }}>
                {HARF[k]}
              </span>
              {o.img && <Obj name={o.img} size={'clamp(24px, 4.4vh, 38px)'} shadow={false} />}
              {o.label && <span lang="tr" className={`mk-display min-w-0 hyphens-auto text-[clamp(13px,1.9vw,23px)] max-sm:text-center sm:flex-1 leading-tight [overflow-wrap:anywhere] text-[#1b2559] ${yendi ? 'line-through' : ''}`}>{o.label}</span>}
              <span className="pointer-events-none absolute right-[14px] top-[5px] h-[4px] w-[16px] rotate-[8deg] rounded-full bg-white/80 max-sm:hidden" />
            </div>
          )
        })}
      </div>

      <div
        ref={alan}
        className="relative mk-solucan-tahta mt-1 w-[min(1040px,92vw)] flex-1 touch-none select-none overflow-hidden rounded-[24px] bg-[#b5d66a]"
        style={{ minHeight: 'min(230px, 27vh)' }}
        role="application"
        aria-label="Solucan oyunu: ok tuşlarıyla ya da yön düğmeleriyle yön ver"
        onPointerDown={(e) => (kaydir.current = [e.clientX, e.clientY])}
        onPointerUp={(e) => {
          const b = kaydir.current
          kaydir.current = null
          if (!b) return
          const dx = e.clientX - b[0], dy = e.clientY - b[1]
          if (Math.max(Math.abs(dx), Math.abs(dy)) > 24) don(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy > 0 ? 2 : 0)
        }}
      >
        {/* zemin: 8 sütunda resmin iki ucu yan yana (dört sütun sol + dört sütun sağ), kareler ezilmez */}
        {(SUTUN === 12 ? ['0%'] : ['0%', '100%']).map((p, n, d) => (
          <span key={p} className="pointer-events-none absolute inset-y-0" style={{ left: `${(n * 100) / d.length}%`, width: `${100 / d.length}%`, backgroundImage: `url(${SANAT}/tahta.webp)`, backgroundSize: d.length === 1 ? '100% 100%' : '300% 100%', backgroundPosition: `${p} 0` }} />
        ))}
        {boy.w > 0 && (
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {/* yapraklar (solucanı uzatır) */}
            {yapraklar.map((k, n) => !yenenYaprak.includes(k) && <img key={k} src={`${SANAT}/${YAPRAK[n % 3]}.webp`} alt="" className="absolute left-0 top-0 max-w-none" style={{ ...kay(...orta(k), false), height: Math.min(kw, kh) * 0.68, filter: 'drop-shadow(0 2px 2px rgba(50,80,20,0.3))' }} />)}
            {/* cevap yemleri */}
            {yemler.map((k, n) =>
              state(secenekler[n]) === 'wrong' || (cozuldu && k === govde[0]) ? null : (
                <span key={k} className="absolute left-0 top-0 grid place-items-center" style={{ ...kay(...orta(k), false), width: yemBoy * 1.7, height: yemBoy * 1.7, background: `radial-gradient(circle, ${YEM[n].isik} 28%, transparent 66%)` }}>
                  {[[14, 26, 9], [82, 20, 7], [88, 66, 10], [20, 78, 7]].map(([x, y, b], z) => (
                    <svg key={z} viewBox="0 0 10 10" width={b * 1.3} height={b * 1.3} className={`absolute ${calm ? '' : 'mk-orman-pirilti'}`} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${z * 0.4}s` }}><path d="M5 0 6 4 10 5 6 6 5 10 4 6 0 5 4 4Z" fill="#fff" /></svg>
                  ))}
                  <img src={`${SANAT}/${YEM[n].img}.webp`} alt="" className="relative max-w-none" style={{ height: yemBoy, filter: 'drop-shadow(0 3px 3px rgba(40,60,20,0.35))' }} />
                </span>
              ),
            )}
            {/* solucan: kuyruktan başa doğru çizilir, baş en üstte */}
            {halkalar.map((h) => <img key={h.id} src={`${SANAT}/govde.webp`} alt="" className="absolute left-0 top-0 max-w-none" style={{ ...kay(h.x, h.y, h.gec), width: halka, height: halka, filter: 'drop-shadow(0 4px 2px rgba(50,90,20,0.32))' }} />)}
            <span className="absolute left-0 top-0" style={kay(bx, by - basBoy * 0.11, govde.length < 2 || komsu(govde[0], govde[1]))}>
              <img src={`${SANAT}/bas.webp`} alt="" className="max-w-none" style={{ height: basBoy, transform: sonYon.current === 3 ? 'scaleX(-1)' : undefined, filter: 'drop-shadow(0 4px 2px rgba(50,90,20,0.32))' }} />
            </span>
          </div>
        )}
        {!basladi && !cozuldu && (
          <span className="mk-display pointer-events-none absolute left-1/2 top-[2.5%] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-[20px] border-2 border-[#d9aa6c] bg-[#fff8ea] px-3 py-0.5 text-[clamp(14px,2vw,24px)] text-[#1b2559] shadow-[inset_0_0_0_3px_#fff8ea,inset_0_0_0_4.5px_#ecd3a6,0_5px_10px_rgba(60,60,20,0.25)] sm:px-6 sm:py-2 [@media(max-height:480px)]:!py-0 [@media(max-height:480px)]:!text-[14px]">
            <span className="text-[#d9aa6c]" aria-hidden>❧</span>Başlamak için bir yön seç!<span className="-scale-x-100 text-[#d9aa6c]" aria-hidden>❧</span>
          </span>
        )}
        {feedback === 'correct' && <StarBurst x={`${(bx / (boy.w || 1)) * 100}%`} y={`${(by / (boy.h || 1)) * 100}%`} count={16} />}
        <span className="pointer-events-none absolute inset-0 rounded-[24px] shadow-[inset_0_0_0_2px_#8f5f30,inset_0_0_0_7px_#dcae70,inset_0_0_0_8.5px_#a87440,inset_0_5px_12px_8px_rgba(50,70,20,0.22)]" />
      </div>

      {/* yön düğmeleri */}
      {!cozuldu && (
        <div className="mk-solucan-yon flex w-[min(1040px,92vw)] items-center justify-center gap-[18px] px-1 pb-2 pt-1 sm:justify-start">
          {([[3, 180, 'Sola dön'], [0, 270, 'Yukarı dön'], [2, 90, 'Aşağı dön'], [1, 0, 'Sağa dön']] as [Yon, number, string][]).map(([d, aci, ad]) => (
            <button key={d} onClick={() => don(d)} aria-label={ad} className="grid h-[clamp(46px,7.4vh,64px)] w-[clamp(52px,7.4vh,64px)] shrink-0 place-items-center rounded-[16px] transition-transform active:translate-y-[2px] active:scale-95" style={{ background: 'linear-gradient(180deg,#bfe0ff 0%,#a9b9fb 52%,#9a86ee 100%)', boxShadow: `inset 0 3px 3px rgba(255,255,255,0.75), inset 0 -4px 0 #7f68d8, ${CERCEVE}` }}>
              <svg viewBox="0 0 40 40" width="62%" height="62%" style={{ transform: `rotate(${aci}deg)` }} aria-hidden>
                <path d="M6 16.5H21V11Q21 7.5 24 9.6L35 18Q37.4 20 35 22L24 30.4Q21 32.5 21 29V23.5H6Q3.5 23.5 3.5 20T6 16.5Z" fill="#ffe9b8" stroke="#8d5a2c" strokeWidth="2.2" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
          <span className="ml-1 hidden max-w-[560px] text-[clamp(13px,1.5vw,17px)] font-extrabold leading-snug text-white [@media(max-height:480px)]:!hidden [text-shadow:0_1px_3px_rgba(20,50,10,0.9),0_0_8px_rgba(20,50,10,0.6)] sm:inline">Solucanı doğru cevabın yemine götür! Yanlış yemi yersen can gider. Yapraklar solucanı uzatır.</span>
        </div>
      )}
    </div>
  )
}
