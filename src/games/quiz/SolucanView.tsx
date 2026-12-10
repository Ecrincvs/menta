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
const RENK = ['#ffd9e0', '#cfe6ff', '#dcf5c6']
const KENAR = ['#f08aa0', '#6aa8ee', '#7cc24f']
const HARF = ['A', 'B', 'C']
const SUTUN = 12, SATIR = 7
type Yon = 0 | 1 | 2 | 3 // yukarı, sağ, aşağı, sol
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]

export function SolucanView({ q, state, pick, feedback }: { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }) {
  const calm = useGame((s) => s.settings.calm)
  const cozuldu = feedback === 'correct' || feedback === 'reveal'

  // yemler: doğru + en çok 2 yanlış; solucanın başlangıç yolundan uzak, birbirinden ayrık karelerde
  const { secenekler, yemler, yapraklar } = useMemo(() => {
    const r = makeRng()
    const yanlis = shuffle(r, q.options.map((_, i) => i).filter((i) => i !== q.answer)).slice(0, 2)
    const secenekler = shuffle(r, [q.answer, ...yanlis])
    const bos = shuffle(r, Array.from({ length: SUTUN * SATIR }, (_, k) => k).filter((k) => Math.floor(k / SUTUN) !== 3 || k % SUTUN > 7)) // başlangıç satırının solu boş kalsın
    const yemler: number[] = []
    for (const k of bos) {
      const x = k % SUTUN, y = Math.floor(k / SUTUN)
      if (x < 1 || x > SUTUN - 2 || y < 1 || y > SATIR - 2) continue
      if (yemler.every((o) => Math.abs((o % SUTUN) - x) + Math.abs(Math.floor(o / SUTUN) - y) >= 4)) yemler.push(k)
      if (yemler.length === secenekler.length) break
    }
    const yapraklar = bos.filter((k) => !yemler.includes(k)).slice(0, 5)
    return { secenekler, yemler, yapraklar }
  }, [q])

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
  }, [basladi, calm, cozuldu, pick, q.answer, secenekler, yapraklar, yemler])

  const kaydir = useRef<[number, number] | null>(null)
  const yer = (k: number) => ({ left: `${((k % SUTUN) / SUTUN) * 100}%`, top: `${(Math.floor(k / SUTUN) / SATIR) * 100}%`, width: `${100 / SUTUN}%`, height: `${100 / SATIR}%` })

  return (
    <div className="flex h-full flex-col items-center gap-2 px-3">
      <div className="z-20 flex w-[min(720px,94vw)] items-center gap-2">
        <div className="min-w-0 flex-1">
          <SpeechBubble soru text={q.prompt} spoken={q.spoken} tail="none" size={q.prompt.length > 60 ? 'sm' : 'md'} />
        </div>
        {q.visual && (
          <div className="grid max-h-[clamp(84px,17vh,150px)] shrink-0 place-items-center overflow-hidden rounded-[20px] border-2 border-white bg-white/90 p-1.5 shadow-[0_6px_16px_rgba(70,50,140,0.12)] [zoom:0.62]">
            <VisualView v={q.visual} size="sm" />
          </div>
        )}
      </div>

      {/* yem tabelaları: hangi renk/harf hangi cevap */}
      <div className="grid w-[min(820px,96vw)] gap-1.5 sm:gap-2" style={{ gridTemplateColumns: `repeat(${secenekler.length}, minmax(0, 1fr))` }} role="group" aria-label="Cevaplar">
        {secenekler.map((i, k) => {
          const o = q.options[i]
          const yendi = state(i) === 'wrong'
          const dogruGoster = cozuldu && i === q.answer
          return (
            <div key={i} aria-label={`${HARF[k]} yemi: ${o.label ?? 'seçenek'}`} className={`flex min-h-[clamp(40px,7vh,58px)] min-w-0 items-center gap-1 rounded-[16px] border-[3px] px-1.5 py-1 sm:gap-2 sm:px-2 ${yendi ? 'opacity-40 grayscale' : ''}`} style={{ background: dogruGoster ? '#e3f5d6' : RENK[k], borderColor: dogruGoster ? '#3fb24a' : KENAR[k] }}>
              <span className="mk-display grid h-6 w-6 shrink-0 place-items-center rounded-full text-[14px] text-white sm:h-8 sm:w-8 sm:text-[17px]" style={{ background: KENAR[k] }}>
                {HARF[k]}
              </span>
              {o.img && <Obj name={o.img} size={'clamp(24px, 4.4vh, 36px)'} shadow={false} />}
              {o.label && <span lang="tr" className={`mk-display min-w-0 flex-1 hyphens-auto text-[clamp(12px,1.7vw,19px)] leading-tight [overflow-wrap:anywhere] text-[#1b2559] ${yendi ? 'line-through' : ''}`}>{o.label}</span>}
            </div>
          )
        })}
      </div>

      <div
        className="relative w-[min(820px,96vw)] flex-1 touch-none select-none overflow-hidden rounded-[24px] border-[4px] border-[#9ad27a] shadow-[0_12px_30px_rgba(70,50,140,0.16)]"
        style={{ minHeight: 230, background: 'repeating-conic-gradient(#e6f6d8 0% 25%, #dcf1cb 0% 50%)', backgroundSize: `${200 / SUTUN}% ${200 / SATIR}%` }}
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
        {/* yapraklar (solucanı uzatır) */}
        {yapraklar.filter((k) => !yenenYaprak.includes(k)).map((k) => (
          <span key={k} className="pointer-events-none absolute grid place-items-center" style={yer(k)}>
            <Obj name="leaf" size={'58%'} shadow={false} />
          </span>
        ))}
        {/* cevap yemleri */}
        {yemler.map((k, n) =>
          state(secenekler[n]) === 'wrong' ? null : (
            <span key={k} className="pointer-events-none absolute grid place-items-center" style={yer(k)}>
              <span className="mk-display grid aspect-square h-[86%] place-items-center rounded-full border-[3px] text-[clamp(15px,3vh,26px)] shadow-[0_4px_10px_rgba(70,50,140,0.18)]" style={{ background: RENK[n], borderColor: KENAR[n], color: KENAR[n] }}>
                {HARF[n]}
              </span>
            </span>
          ),
        )}
        {/* solucan: kuyruktan başa doğru çizilir, baş en üstte */}
        {[...govde].reverse().map((k, n) => {
          const bas = n === govde.length - 1
          return (
            <span key={`${n}-${k}`} className="pointer-events-none absolute grid place-items-center" style={yer(k)}>
              <span className="relative grid aspect-square place-items-center rounded-full" style={{ height: bas ? '96%' : '84%', background: bas ? 'radial-gradient(circle at 35% 30%, #a6ec7c, #55b52f)' : n % 2 ? '#7fd457' : '#6cc845', boxShadow: bas ? '0 3px 8px rgba(40,90,20,0.35)' : undefined }}>
                {bas && (
                  <>
                    <span className="absolute left-[22%] top-[26%] h-[22%] w-[22%] rounded-full bg-white"><span className="absolute left-[30%] top-[30%] h-[50%] w-[50%] rounded-full bg-[#1b2559]" /></span>
                    <span className="absolute right-[22%] top-[26%] h-[22%] w-[22%] rounded-full bg-white"><span className="absolute left-[30%] top-[30%] h-[50%] w-[50%] rounded-full bg-[#1b2559]" /></span>
                    <span className="absolute bottom-[22%] h-[10%] w-[34%] rounded-b-full bg-[#2f7a17]" />
                  </>
                )}
              </span>
            </span>
          )
        })}
        {!basladi && !cozuldu && (
          <span className="mk-display pointer-events-none absolute left-1/2 top-[8%] -translate-x-1/2 rounded-full bg-white/90 px-4 py-1.5 text-[clamp(14px,1.8vw,19px)] text-[#1b2559] shadow">Başlamak için bir yön seç!</span>
        )}
        {feedback === 'correct' && <StarBurst x={`${(((govde[0] % SUTUN) + 0.5) / SUTUN) * 100}%`} y={`${((Math.floor(govde[0] / SUTUN) + 0.5) / SATIR) * 100}%`} count={16} />}
      </div>

      {/* yön düğmeleri */}
      {!cozuldu && (
        <div className="flex items-center gap-2 pb-1">
          {([[3, '←', 'Sola dön'], [0, '↑', 'Yukarı dön'], [2, '↓', 'Aşağı dön'], [1, '→', 'Sağa dön']] as [Yon, string, string][]).map(([d, ok, ad]) => (
            <button key={d} onClick={() => don(d)} aria-label={ad} className="grid h-12 w-14 place-items-center rounded-[14px] border-2 border-[#b9a8ee] bg-white text-[24px] font-black text-[#5b3fd6] shadow-[0_4px_0_#cdbff0] active:translate-y-[2px] active:shadow-none">
              {ok}
            </button>
          ))}
          <span className="ml-2 hidden text-[13px] font-bold text-[var(--mk-ink-soft)] sm:inline">Solucanı doğru cevabın yemine götür! Yanlış yemi yersen can gider. Yapraklar solucanı uzatır.</span>
        </div>
      )}
    </div>
  )
}
