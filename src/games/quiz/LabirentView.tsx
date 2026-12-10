/**
 * LABİRENT — ada sonu oyunları için labirent oyunu (özgün).
 * Kaşif labirentin girişindedir; labirentin çıkmaz uçlarında renkli kapılar vardır ve her kapı bir cevaptır
 * (hangi rengin hangi cevap olduğu üstteki tabelalarda yazar). Çocuk DOĞRU cevabın kapısına giden yolu bulmalı,
 * yanlış cevabın kapısına girmemelidir. Yanlış kapıya girerse can gider (ceza), kapı kapanır ve kaşif geri döner.
 * Gerilim: kaşif yola çıktıktan 2 saniye sonra girişten bir arı çıkar ve en kısa yoldan onu kovalar (kaşiften yavaştır).
 * Arı yakalarsa kaşif girişe geri döner (can gitmez) ve arı baştan başlar. "Sakin mod"da arı yoktur.
 *
 * Kontroller: ok tuşları / W A S D · ekrandaki yön düğmeleri · komşu kareye dokunma · kaydırma.
 * Çatı sözleşmesi ChoiceView ile aynıdır: `pick(i)` doğru/yanlışı oyun motoruna bildirir.
 */
import { motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Avatar } from '../../characters/Avatar'
import { SpeechBubble } from '../../components/ui/SpeechBubble'
import { Obj } from '../../components/ui/Obj'
import { StarBurst } from '../../components/fx/Confetti'
import { makeRng, shuffle, type Rng } from '../../learning/rng'
import { useGame } from '../../state/store'
import { sfx } from '../../audio/sfx'
import type { ChoiceQ } from './types'
import { VisualView } from './Visuals'

type Durum = 'idle' | 'wrong' | 'win' | 'glow'
const RENK = ['#ffd9e0', '#cfe6ff', '#dcf5c6']
const KENAR = ['#f08aa0', '#6aa8ee', '#7cc24f']
const HARF = ['A', 'B', 'C']
const SUTUN = 8, SATIR = 5
type Yon = 0 | 1 | 2 | 3 // yukarı, sağ, aşağı, sol
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]

/** Rastgele "kusursuz" labirent (her kareye tek yol): derinlik öncelikli kazma. gecit[kare][yön] = o yöne geçilebilir mi */
function labirentKur(rng: Rng) {
  const N = SUTUN * SATIR
  const gecit: boolean[][] = Array.from({ length: N }, () => [false, false, false, false])
  const gorulen = new Uint8Array(N)
  const bas = Math.floor(SATIR / 2) * SUTUN // sol kenarın ortası
  const yigin = [bas]
  gorulen[bas] = 1
  while (yigin.length) {
    const k = yigin[yigin.length - 1]
    const x = k % SUTUN, y = Math.floor(k / SUTUN)
    const yonler = shuffle(rng, [0, 1, 2, 3] as Yon[]).filter((d) => {
      const nx = x + DX[d], ny = y + DY[d]
      return nx >= 0 && nx < SUTUN && ny >= 0 && ny < SATIR && !gorulen[ny * SUTUN + nx]
    })
    if (!yonler.length) { yigin.pop(); continue }
    const d = yonler[0]
    const s = (y + DY[d]) * SUTUN + x + DX[d]
    gecit[k][d] = true
    gecit[s][(d + 2) % 4] = true
    gorulen[s] = 1
    yigin.push(s)
  }
  // girişten uzaklıklar
  const uzak = new Int32Array(N).fill(-1)
  uzak[bas] = 0
  const kuyruk = [bas]
  for (let i = 0; i < kuyruk.length; i++) {
    const k = kuyruk[i]
    for (const d of [0, 1, 2, 3] as Yon[]) if (gecit[k][d]) { const s = k + DY[d] * SUTUN + DX[d]; if (uzak[s] < 0) { uzak[s] = uzak[k] + 1; kuyruk.push(s) } }
  }
  return { gecit, bas, uzak }
}

export function LabirentView({ q, state, pick, feedback }: { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }) {
  const avatar = useGame((s) => s.avatar)
  const calm = useGame((s) => s.settings.calm)
  const cozuldu = feedback === 'correct' || feedback === 'reveal'

  const { gecit, bas, kapilar, secenekler } = useMemo(() => {
    const r = makeRng()
    const yanlis = shuffle(r, q.options.map((_, i) => i).filter((i) => i !== q.answer)).slice(0, 2)
    const secenekler = shuffle(r, [q.answer, ...yanlis]) // kapı sırası → seçenek indeksi
    // kapılar: girişten uzak çıkmaz uçlar (birbirine bitişik olmayan); yetmezse en uzak kareler
    for (let deneme = 0; ; deneme++) {
      const L = labirentKur(r)
      const yaprak = (k: number) => L.gecit[k].filter(Boolean).length === 1
      const adaylar = [...L.uzak.keys()].filter((k) => k !== L.bas && L.uzak[k] >= 5).sort((a, b) => Number(yaprak(b)) - Number(yaprak(a)) || L.uzak[b] - L.uzak[a])
      const kapilar: number[] = []
      for (const k of adaylar) {
        const x = k % SUTUN, y = Math.floor(k / SUTUN)
        if (kapilar.every((o) => Math.abs((o % SUTUN) - x) + Math.abs(Math.floor(o / SUTUN) - y) >= 3)) kapilar.push(k)
        if (kapilar.length === secenekler.length) break
      }
      if (kapilar.length === secenekler.length || deneme > 20) return { gecit: L.gecit, bas: L.bas, kapilar: shuffle(r, kapilar), secenekler }
    }
  }, [q])

  const [konum, setKonum] = useState(bas)
  const konumRef = useRef(konum)
  konumRef.current = konum
  const [sendele, setSendele] = useState(false)
  const durumRef = useRef(state)
  durumRef.current = state

  const yuru = useCallback(
    (d: Yon) => {
      if (cozuldu) return
      const k = konumRef.current
      if (!gecit[k][d]) return // duvar
      const s = k + DY[d] * SUTUN + DX[d]
      const kapi = kapilar.indexOf(s)
      if (kapi >= 0) {
        const i = secenekler[kapi]
        if (durumRef.current(i) === 'wrong') return // kapalı kapı: girilmez
        if (i === q.answer) {
          sfx('pop')
          setKonum(s)
          return pick(i)
        }
        // yanlış kapı: can gider, kaşif geri sekmiş olur
        setSendele(true)
        setTimeout(() => setSendele(false), 500)
        return pick(i)
      }
      sfx('tap')
      setKonum(s)
    },
    [cozuldu, gecit, kapilar, pick, q.answer, secenekler],
  )
  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      const d = ({ ArrowUp: 0, w: 0, W: 0, ArrowRight: 1, d: 1, D: 1, ArrowDown: 2, s: 2, S: 2, ArrowLeft: 3, a: 3, A: 3 } as Record<string, Yon>)[e.key]
      if (d === undefined) return
      e.preventDefault()
      yuru(d)
    }
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [yuru])

  // ---- kovalayan arı ----
  const [ari, setAri] = useState<number | null>(null) // arının bulunduğu kare (null: henüz çıkmadı)
  const ariRef = useRef<number | null>(null)
  ariRef.current = ari
  const [yakalandi, setYakalandi] = useState(0)
  const cikis = useRef<number | null>(null) // kaşifin girişten ayrıldığı an
  const yakala = useCallback(() => {
    sfx('wrong')
    setYakalandi((n) => n + 1)
    setAri(null)
    cikis.current = null
    setKonum(bas)
  }, [bas])
  /** arının kaşife giden en kısa yoldaki bir sonraki karesi */
  const sonrakiAdim = useCallback(
    (nereden: number, nereye: number) => {
      if (nereden === nereye) return nereden
      const once = new Int32Array(SUTUN * SATIR).fill(-1)
      once[nereye] = nereye
      const kuyruk = [nereye] // hedeften geriye doğru ara: once[k] = hedefe bir adım daha yakın komşu
      for (let i = 0; i < kuyruk.length; i++) {
        const k = kuyruk[i]
        if (k === nereden) break
        for (const d of [0, 1, 2, 3] as Yon[]) {
          if (!gecit[k][d]) continue
          const komsu = k + DY[d] * SUTUN + DX[d]
          if (once[komsu] < 0 && !kapilar.includes(komsu)) { once[komsu] = k; kuyruk.push(komsu) }
        }
      }
      return once[nereden] < 0 ? nereden : once[nereden]
    },
    [gecit, kapilar],
  )
  useEffect(() => {
    if (calm || cozuldu) return
    // kaşif girişten ayrılınca kısa bir süre sonra arı girişten çıkar; sonra düzenli adımlarla kovalar
    const adim = setInterval(() => {
      const a = ariRef.current
      if (a === null) {
        // kaşif girişten ayrıldıktan 2 sn sonra çıkar: çocuğa yolu düşünecek pay bırakır
        if (konumRef.current === bas) cikis.current = null
        else if (cikis.current === null) cikis.current = Date.now()
        else if (Date.now() - cikis.current > 2000) setAri(bas)
        return
      }
      const y = sonrakiAdim(a, konumRef.current)
      if (y === konumRef.current) return yakala()
      setAri(y)
    }, 720)
    return () => clearInterval(adim)
  }, [bas, calm, cozuldu, sonrakiAdim, yakala])
  // kaşif arının üstüne yürürse de yakalanır
  useEffect(() => {
    if (ari !== null && ari === konum && !cozuldu && konum !== bas) yakala()
  }, [ari, konum, cozuldu, bas, yakala])

  const kaydir = useRef<[number, number] | null>(null)
  const kx = konum % SUTUN, ky = Math.floor(konum / SUTUN)
  const mesafe = ari === null ? 99 : Math.abs((ari % SUTUN) - kx) + Math.abs(Math.floor(ari / SUTUN) - ky)
  const DUVAR = '4px solid #8f7fd6'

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

      {/* kapı tabelaları: hangi renk/harf hangi cevap */}
      <div className="grid w-[min(820px,96vw)] gap-1.5 sm:gap-2" style={{ gridTemplateColumns: `repeat(${secenekler.length}, minmax(0, 1fr))` }} role="group" aria-label="Cevaplar">
        {secenekler.map((i, k) => {
          const o = q.options[i]
          const kapali = state(i) === 'wrong'
          const dogruGoster = cozuldu && i === q.answer
          return (
            <div key={i} aria-label={`${HARF[k]} kapısı: ${o.label ?? 'seçenek'}`} className={`flex min-h-[clamp(40px,7vh,58px)] min-w-0 items-center gap-1 rounded-[16px] border-[3px] px-1.5 py-1 sm:gap-2 sm:px-2 ${kapali ? 'opacity-40 grayscale' : ''}`} style={{ background: dogruGoster ? '#e3f5d6' : RENK[k], borderColor: dogruGoster ? '#3fb24a' : KENAR[k] }}>
              <span className="mk-display grid h-6 w-6 shrink-0 place-items-center rounded-full text-[14px] text-white sm:h-8 sm:w-8 sm:text-[17px]" style={{ background: KENAR[k] }}>
                {HARF[k]}
              </span>
              {o.img && <Obj name={o.img} size={'clamp(24px, 4.4vh, 36px)'} shadow={false} />}
              {o.label && <span lang="tr" className={`mk-display min-w-0 flex-1 hyphens-auto text-[clamp(12px,1.7vw,19px)] leading-tight [overflow-wrap:anywhere] text-[#1b2559] ${kapali ? 'line-through' : ''}`}>{o.label}</span>}
            </div>
          )
        })}
      </div>

      <div
        className="relative w-[min(820px,96vw)] flex-1 touch-none select-none overflow-hidden rounded-[24px] border-[4px] border-[#8f7fd6] bg-[#f6f2fd] shadow-[0_12px_30px_rgba(70,50,140,0.16)]"
        style={{ minHeight: 230 }}
        role="application"
        aria-label="Labirent: ok tuşlarıyla ya da yön düğmeleriyle yürü"
        onPointerDown={(e) => (kaydir.current = [e.clientX, e.clientY])}
        onPointerUp={(e) => {
          const b = kaydir.current
          kaydir.current = null
          if (!b) return
          const dx = e.clientX - b[0], dy = e.clientY - b[1]
          if (Math.max(Math.abs(dx), Math.abs(dy)) > 30) return yuru(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy > 0 ? 2 : 0)
          // dokunma: komşu kareye doğru bir adım
          const r = e.currentTarget.getBoundingClientRect()
          const tx = Math.floor(((e.clientX - r.left) / r.width) * SUTUN), ty = Math.floor(((e.clientY - r.top) / r.height) * SATIR)
          if (tx === kx && ty !== ky) yuru(ty < ky ? 0 : 2)
          else if (ty === ky && tx !== kx) yuru(tx > kx ? 1 : 3)
        }}
      >
        <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${SUTUN}, 1fr)`, gridTemplateRows: `repeat(${SATIR}, 1fr)` }}>
          {gecit.map((g, k) => {
            const kapi = kapilar.indexOf(k)
            const kapali = kapi >= 0 && state(secenekler[kapi]) === 'wrong'
            return (
              <div key={k} className="relative grid place-items-center" style={{ borderTop: !g[0] && k >= SUTUN ? DUVAR : undefined, borderLeft: !g[3] && k % SUTUN !== 0 ? DUVAR : undefined, background: k === bas ? '#fff6d8' : undefined }}>
                {kapi >= 0 && (
                  <span className="grid h-[76%] w-[76%] place-items-center rounded-[14px] border-[3px] shadow-[0_4px_10px_rgba(70,50,140,0.16)]" style={kapali ? { background: 'repeating-linear-gradient(45deg,#cfc6dd 0 10px,#bdb2cf 10px 20px)', borderColor: '#9c8fb5' } : { background: RENK[kapi], borderColor: KENAR[kapi] }}>
                    <span className="mk-display text-[clamp(18px,3.6vh,30px)]" style={{ color: kapali ? '#fff' : KENAR[kapi] }}>{kapali ? '✕' : HARF[kapi]}</span>
                  </span>
                )}
              </div>
            )
          })}
        </div>

        {/* kovalayan arı (yaklaştıkça alan hafifçe kızarır) */}
        {!cozuldu && ari !== null && mesafe <= 3 && <div className="pointer-events-none absolute inset-0 rounded-[20px]" style={{ boxShadow: `inset 0 0 ${mesafe <= 1 ? 46 : 28}px rgba(240,80,74,${mesafe <= 1 ? 0.5 : 0.28})` }} />}
        {!cozuldu && ari !== null && (
          <motion.div
            className="pointer-events-none absolute z-10 grid place-items-center"
            style={{ width: `${100 / SUTUN}%`, height: `${100 / SATIR}%` }}
            initial={{ left: `${((bas % SUTUN) / SUTUN) * 100}%`, top: `${(Math.floor(bas / SUTUN) / SATIR) * 100}%`, scale: 0 }}
            animate={{ left: `${((ari % SUTUN) / SUTUN) * 100}%`, top: `${(Math.floor(ari / SUTUN) / SATIR) * 100}%`, scale: 1 }}
            transition={{ left: { duration: 0.6, ease: 'linear' }, top: { duration: 0.6, ease: 'linear' }, scale: { duration: 0.3 } }}
          >
            <motion.span animate={{ rotate: [-10, 10, -10], y: [0, -4, 0] }} transition={{ duration: 0.35, repeat: Infinity }}>
              <Obj name="bee" size={'clamp(30px, 6vh, 46px)'} shadow={false} />
            </motion.span>
          </motion.div>
        )}

        {/* kaşif */}
        <motion.div
          className="pointer-events-none absolute grid place-items-center"
          style={{ width: `${100 / SUTUN}%`, height: `${100 / SATIR}%` }}
          animate={{ left: `${(kx / SUTUN) * 100}%`, top: `${(ky / SATIR) * 100}%`, rotate: sendele ? [0, -14, 12, -6, 0] : 0 }}
          transition={{ left: { type: 'spring', stiffness: 500, damping: 34 }, top: { type: 'spring', stiffness: 500, damping: 34 }, rotate: { duration: 0.45 } }}
        >
          <span className="grid aspect-square h-[72%] place-items-center overflow-hidden rounded-full border-[3px] border-white bg-[#dcf1ff] shadow-[0_4px_10px_rgba(70,50,140,0.25)]">
            <Avatar config={avatar} bust size={64} style={{ width: '100%', height: '100%' }} />
          </span>
        </motion.div>
        {feedback === 'correct' && <StarBurst x={`${((kx + 0.5) / SUTUN) * 100}%`} y={`${((ky + 0.5) / SATIR) * 100}%`} count={16} />}
      </div>

      {/* yön düğmeleri */}
      {!cozuldu && (
        <div className="flex items-center gap-2 pb-1">
          {([[3, '←', 'Sola yürü'], [0, '↑', 'Yukarı yürü'], [2, '↓', 'Aşağı yürü'], [1, '→', 'Sağa yürü']] as [Yon, string, string][]).map(([d, ok, ad]) => (
            <button key={d} onClick={() => yuru(d)} aria-label={ad} className="grid h-12 w-14 place-items-center rounded-[14px] border-2 border-[#b9a8ee] bg-white text-[24px] font-black text-[#5b3fd6] shadow-[0_4px_0_#cdbff0] active:translate-y-[2px] active:shadow-none">
              {ok}
            </button>
          ))}
          <span className="ml-2 hidden text-[13px] font-bold text-[var(--mk-ink-soft)] sm:inline">
            {yakalandi > 0 ? `Arı seni yakaladı (${yakalandi})! Girişten yeniden başla, bu kez daha hızlı ol.` : calm ? 'Doğru cevabın kapısına giden yolu bul! Yanlış kapıya girersen can gider.' : 'Doğru kapıya giden yolu bul, arıya yakalanma! Yanlış kapıya girersen can gider.'}
          </span>
        </div>
      )}
    </div>
  )
}
