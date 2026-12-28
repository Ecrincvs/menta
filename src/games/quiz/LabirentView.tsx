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
import { Obj } from '../../components/ui/Obj'
import { StarBurst } from '../../components/fx/Confetti'
import { makeRng, shuffle, type Rng } from '../../learning/rng'
import { useGame } from '../../state/store'
import { sfx } from '../../audio/sfx'
import { Kasif, OYUN, RENKLER, SoruPaneli, useBoy } from './oyunParca'
import type { ChoiceQ } from './types'

type Durum = 'idle' | 'wrong' | 'win' | 'glow'
const HARF = ['A', 'B', 'C']
type Yon = 0 | 1 | 2 | 3 // yukarı, sağ, aşağı, sol
const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]

/** Rastgele "kusursuz" labirent (her kareye tek yol): derinlik öncelikli kazma. gecit[kare][yön] = o yöne geçilebilir mi */
function labirentKur(rng: Rng, SUTUN: number, SATIR: number) {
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

/** Üç kapılı labirent: her kapıya, öteki kapılardan geçmeden ulaşılır (yoksa doğru kapı yanlış kapının arkasında kalabilir) */
export function kapiliLabirent(rng: Rng, SUTUN: number, SATIR: number, sayi: number) {
  for (;;) {
    const L = labirentKur(rng, SUTUN, SATIR)
    // kapılar: girişten uzak çıkmaz uçlar (birbirine bitişik olmayan); yetmezse en uzak kareler
    const yaprak = (k: number) => L.gecit[k].filter(Boolean).length === 1
    const adaylar = [...L.uzak.keys()].filter((k) => k !== L.bas && L.uzak[k] >= 5).sort((a, b) => Number(yaprak(b)) - Number(yaprak(a)) || L.uzak[b] - L.uzak[a])
    const kapilar: number[] = []
    for (const k of adaylar) {
      const x = k % SUTUN, y = Math.floor(k / SUTUN)
      if (kapilar.every((o) => Math.abs((o % SUTUN) - x) + Math.abs(Math.floor(o / SUTUN) - y) >= 3)) kapilar.push(k)
      if (kapilar.length === sayi) break
    }
    if (kapilar.length < sayi) continue
    const gorulen = new Set([L.bas]), kuyruk = [L.bas]
    for (const k of kuyruk) for (const d of [0, 1, 2, 3] as Yon[]) {
      const s = k + DY[d] * SUTUN + DX[d]
      if (!L.gecit[k][d] || gorulen.has(s)) continue
      gorulen.add(s)
      if (!kapilar.includes(s)) kuyruk.push(s)
    }
    if (kapilar.every((k) => gorulen.has(k))) return { gecit: L.gecit, bas: L.bas, kapilar: shuffle(rng, kapilar) }
  }
}

type Ozellik = { q: ChoiceQ; state: (i: number) => Durum; pick: (i: number) => void; feedback: 'correct' | 'wrong' | 'reveal' | null }

/** Geniş ekranda 8×5, dik ekranda 6×7 kare: kapılar ve kaşif telefonda da büyük kalır. */
export function LabirentView(p: Ozellik) {
  const olc = () => window.innerHeight > window.innerWidth
  const [dik, setDik] = useState(olc)
  useEffect(() => {
    const f = () => setDik(olc())
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  return <Tahta key={String(dik)} SUTUN={dik ? 6 : 8} SATIR={dik ? 7 : 5} {...p} />
}

function Tahta({ q, state, pick, feedback, SUTUN, SATIR }: Ozellik & { SUTUN: number; SATIR: number }) {
  const calm = useGame((s) => s.settings.calm)
  const cozuldu = feedback === 'correct' || feedback === 'reveal'

  const { gecit, bas, kapilar, secenekler } = useMemo(() => {
    const r = makeRng()
    const yanlis = shuffle(r, q.options.map((_, i) => i).filter((i) => i !== q.answer)).slice(0, 2)
    const secenekler = shuffle(r, [q.answer, ...yanlis]) // kapı sırası → seçenek indeksi
    return { ...kapiliLabirent(r, SUTUN, SATIR, secenekler.length), secenekler }
  }, [q, SUTUN, SATIR])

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
    [cozuldu, gecit, kapilar, pick, q.answer, secenekler, SUTUN],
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
    [gecit, kapilar, SUTUN, SATIR],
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
  const [alan, boy] = useBoy()
  const kw = boy.w / SUTUN, kh = boy.h / SATIR
  const kalin = Math.min(kh * 0.46, kw * 0.4) // yatay duvarın yüksekliği
  const ince = kalin * 0.66 // dikey duvarın genişliği
  // duvarlar: yan yana iki yatay parça tek uzun duvar olur; satır satır çizilir ki öndeki arkadakini örtsün
  const duvarlar = useMemo(() => {
    const d: { x: number; y: number; en: number; dikey: boolean }[] = []
    for (let y = 0; y < SATIR; y++) {
      for (let x = 0; x < SUTUN; x++) if (x > 0 && !gecit[y * SUTUN + x][3]) d.push({ x, y, en: 1, dikey: true })
      if (y + 1 < SATIR)
        for (let x = 0; x < SUTUN; x++) {
          if (gecit[(y + 1) * SUTUN + x][0]) continue
          const iki = x + 1 < SUTUN && !gecit[(y + 1) * SUTUN + x + 1][0]
          d.push({ x, y: y + 1, en: iki ? 2 : 1, dikey: false })
          if (iki) x++
        }
    }
    return d
  }, [gecit, SUTUN, SATIR])
  const kapiBoy = Math.min(kh * 0.86, kw * 1.05)

  return (
    <div className="mk-solucan flex h-full flex-col items-center gap-2.5 px-3">
      <SoruPaneli q={q} />

      {/* kapı tabelaları: hangi renk/harf hangi cevap */}
      <div className="mk-solucan-siklar grid w-[min(1040px,94vw)] gap-2 max-sm:pt-1.5 sm:gap-3" style={{ gridTemplateColumns: `repeat(${secenekler.length}, minmax(0, 1fr))` }} role="group" aria-label="Cevaplar">
        {secenekler.map((i, k) => {
          const o = q.options[i]
          const kapali = state(i) === 'wrong'
          const dogruGoster = cozuldu && i === q.answer
          return (
            <div key={i} aria-label={`${HARF[k]} kapısı: ${o.label ?? 'seçenek'}`} className={`relative flex min-h-[clamp(42px,8vh,68px)] min-w-0 items-center justify-center gap-1.5 rounded-[16px] border-[3px] px-2 py-1 max-sm:pt-2 sm:justify-start sm:gap-3 sm:px-3 ${kapali ? 'opacity-50 grayscale' : ''}`} style={{ background: dogruGoster ? 'linear-gradient(180deg,#f3fde9,#cdeeb0)' : RENKLER[k].hap, borderColor: dogruGoster ? '#3fb24a' : RENKLER[k].kenar, boxShadow: `inset 0 0 0 2.5px rgba(255,255,255,0.65), 0 4px 0 ${RENKLER[k].kenar}, 0 7px 10px rgba(40,40,10,0.25)${dogruGoster ? ', 0 0 0 5px rgba(120,230,110,0.7)' : ''}` }}>
              <span className="mk-display grid h-6 w-6 shrink-0 place-items-center rounded-full text-[14px] text-white max-sm:absolute max-sm:-left-1.5 max-sm:-top-2 max-sm:border-2 max-sm:border-white sm:h-10 sm:w-10 sm:text-[21px]" style={{ background: RENKLER[k].harf }}>
                {HARF[k]}
              </span>
              {o.img && <Obj name={o.img} size={'clamp(24px, 4.4vh, 38px)'} shadow={false} />}
              {o.label && <span lang="tr" className={`mk-display min-w-0 hyphens-auto text-[clamp(13px,2.2vw,22px)] leading-tight [overflow-wrap:anywhere] max-sm:text-center sm:flex-1 ${kapali ? 'line-through' : ''}`} style={{ color: RENKLER[k].yazi }}>{o.label}</span>}
            </div>
          )
        })}
      </div>

      <div
        ref={alan}
        className="mk-solucan-tahta relative mt-0.5 w-[min(1040px,94vw)] flex-1 touch-none select-none overflow-hidden rounded-[24px] bg-[#c9a873]"
        style={{ minHeight: 'min(230px, 27vh)', maxWidth: boy.h ? boy.h * (SUTUN / SATIR) * 2.1 : undefined /* alçak yerde kareler yana yayılıp ezik görünmesin */, backgroundImage: `url(${OYUN}/lab-zemin.webp)`, backgroundSize: 'clamp(420px, 78vw, 860px) auto' }}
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
        {boy.w > 0 && (
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            {/* köşelerde ağaç, mantar ve çiçekler */}
            {(['left-0 top-0', 'right-0 top-0', 'bottom-0 right-0', 'bottom-0 left-0'] as const).map((k, n) => <img key={k} src={`${OYUN}/lab-kose-${n + 1}.webp`} alt="" className={`absolute max-w-none ${k}`} style={{ height: Math.min(kh * (n < 2 ? 1.25 : 0.85), kw * 1.2), maskImage: `radial-gradient(farthest-side at ${['0 0', '100% 0', '100% 100%', '0 100%'][n]}, #000 70%, transparent)` }} />)}
            {/* giriş: ışıklı kare ve bayrak */}
            <span className="absolute rounded-[12px] bg-[radial-gradient(circle,#fffbd0,#ffd84d_55%,rgba(255,205,60,0.55))] shadow-[0_0_18px_6px_rgba(255,220,90,0.75),inset_0_0_0_2.5px_#ffe88a]" style={{ left: (bas % SUTUN) * kw + kw * 0.14, top: Math.floor(bas / SUTUN) * kh + kh * 0.24, width: kw * 0.72, height: kh * 0.62 }} />
            <img src={`${OYUN}/lab-bayrak.webp`} alt="" className="absolute max-w-none" style={{ left: (bas % SUTUN) * kw + kw * 0.3, top: Math.floor(bas / SUTUN) * kh + kh * 0.02, height: Math.min(kh * 0.8, kw * 0.9) }} />
            {/* taş ve sarmaşık duvarlar */}
            {duvarlar.map((d, n) =>
              d.dikey ? (
                <img key={n} src={`${OYUN}/lab-dikey-1.webp`} alt="" className="absolute max-w-none [filter:drop-shadow(0_0_5px_rgba(104,150,48,0.9))]" style={{ left: d.x * kw - ince / 2, top: d.y * kh - kalin * 0.42, width: ince, height: kh + kalin * 0.84 }} />
              ) : (
                <img key={n} src={`${OYUN}/lab-duvar-${d.en}.webp`} alt="" className="absolute max-w-none [filter:drop-shadow(0_0_5px_rgba(104,150,48,0.9))]" style={{ left: d.x * kw - ince / 2, top: d.y * kh - kalin / 2, width: d.en * kw + ince, height: kalin }} />
              ),
            )}
            {/* cevap kapıları: kemerin ışığı ve harfi şıkkın rengindedir */}
            {kapilar.map((k, n) => {
              const kapali = state(secenekler[n]) === 'wrong'
              return (
                <span key={k} className="absolute grid place-items-center" style={{ left: (k % SUTUN) * kw, top: Math.floor(k / SUTUN) * kh + (k < SUTUN ? 5 : k >= SUTUN * (SATIR - 1) ? -6 : 0), width: kw, height: kh }}>
                  <img src={`${OYUN}/lab-kapi-${'abc'[n]}.webp`} alt="" className="max-w-none" style={{ height: kapiBoy, filter: kapali ? 'grayscale(1) brightness(0.7)' : `drop-shadow(0 0 9px ${RENKLER[n].isik})` }} />
                  {kapali && <span className="mk-display absolute text-white [text-shadow:0_2px_4px_#000]" style={{ fontSize: kapiBoy * 0.5 }}>✕</span>}
                </span>
              )
            })}
          </div>
        )}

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
              <img src={`${OYUN}/lab-ari.webp`} alt="" className="max-w-none" style={{ height: Math.min(kh * 0.8, kw * 0.7), filter: 'drop-shadow(0 7px 4px rgba(60,40,10,0.35))' }} />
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
          {boy.w > 0 && <span className="[filter:drop-shadow(0_4px_3px_rgba(50,30,10,0.4))]"><Kasif poz="lab-kasif" boy={Math.min(kh * 1.02, kw * 1.02)} /></span>}
        </motion.div>
        {feedback === 'correct' && <StarBurst x={`${((kx + 0.5) / SUTUN) * 100}%`} y={`${((ky + 0.5) / SATIR) * 100}%`} count={16} />}
        <span className="pointer-events-none absolute inset-0 z-[15] rounded-[inherit] shadow-[inset_0_0_0_2px_#8f5f30,inset_0_0_0_7px_#e6bd80,inset_0_0_0_8.5px_#a87440,inset_0_4px_12px_8px_rgba(40,40,10,0.25)]" />
      </div>

      {/* yön düğmeleri */}
        <div className={`mk-solucan-yon flex w-[min(1040px,94vw)] items-center justify-center gap-3 px-1 pb-1.5 pt-0.5 sm:justify-start ${cozuldu ? 'invisible' : ''}`}>
          {([[3, 180, 'Sola yürü'], [0, 270, 'Yukarı yürü'], [2, 90, 'Aşağı yürü'], [1, 0, 'Sağa yürü']] as [Yon, number, string][]).map(([d, aci, ad]) => (
            <button key={d} onClick={() => yuru(d)} aria-label={ad} className="grid h-[clamp(46px,7.4vh,62px)] w-[clamp(54px,7.8vh,70px)] shrink-0 place-items-center rounded-[16px] border-[3px] border-[#6a5bb8] bg-[linear-gradient(180deg,#eeebff,#cfc8fa_60%,#b5abf0)] shadow-[inset_0_0_0_2px_rgba(255,255,255,0.75),0_4px_0_#5a4ba6,0_7px_10px_rgba(30,30,60,0.35)] transition-transform active:translate-y-[2px] active:scale-95">
              <svg viewBox="0 0 40 40" width="58%" height="58%" style={{ transform: `rotate(${aci}deg)` }} aria-hidden><path d="M6 20H33M23 10 33 20 23 30" fill="none" stroke="#5746a8" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          ))}
          <span className="ml-1 hidden max-w-[600px] text-[clamp(13px,1.5vw,17px)] font-extrabold leading-snug text-white [text-shadow:0_1px_3px_rgba(30,45,10,0.95),0_0_8px_rgba(30,45,10,0.7)] sm:inline [@media(max-height:480px)]:!hidden">
            {yakalandi > 0 ? `Arı seni yakaladı (${yakalandi})! Girişten yeniden başla, bu kez daha hızlı ol.` : calm ? 'Doğru cevabın kapısına giden yolu bul! Yanlış kapıya girersen can gider.' : 'Doğru kapıya giden yolu bul, arıya yakalanma! Yanlış kapıya girersen can gider.'}
          </span>
        </div>
    </div>
  )
}
