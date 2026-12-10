/**
 * SAYI BİRLEŞTİR — kaydır-birleştir sayı bulmacası (2–4. sınıf matematik mola oyunu).
 * Bütün taşlar seçilen yöne kayar; aynı iki sayı çarpışınca toplanıp tek taş olur (2+2=4, 4+4=8…).
 * Hedef sınıfa göre: 2. sınıf 64, 3. sınıf 128, 4. sınıf 256. Puan, can, süre yok; hedefe ulaşınca devam edilebilir.
 * Kontrol: ok tuşları, parmakla kaydırma ya da ekrandaki ok düğmeleri.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useGame } from '../state/store'
import { sfx } from '../audio/sfx'
import { sonucYaz } from '../state/karne'
import { Rozet } from './yarisma/parcalar'

const N = 4
type Yon = 'sol' | 'sag' | 'yukari' | 'asagi'
interface Tas { id: number; v: number }
type Tahta = (Tas | null)[]
const INK = '#1b2559'
// kendi pastel paletimiz: küçük sayılar açık, büyüdükçe doygun
const RENK: Record<number, [string, string]> = {
  2: ['#e9f3ff', INK], 4: ['#d3e8ff', INK], 8: ['#c9f0d8', INK], 16: ['#9be3b4', INK], 32: ['#ffe39a', INK], 64: ['#ffc46b', INK],
  128: ['#ff9f7a', '#fff'], 256: ['#f47aa5', '#fff'], 512: ['#b07cf0', '#fff'], 1024: ['#7c5ce8', '#fff'], 2048: ['#3a2a8c', '#fff'],
}
let sayac = 1
const yeniTas = (t: Tahta): Tahta => {
  const bos = t.map((x, i) => (x ? -1 : i)).filter((i) => i >= 0)
  if (!bos.length) return t
  const k = bos[Math.floor(Math.random() * bos.length)]
  const c = [...t]
  c[k] = { id: sayac++, v: Math.random() < 0.9 ? 2 : 4 }
  return c
}
const bastan = () => yeniTas(yeniTas(Array(N * N).fill(null)))

/** bir sırayı başa doğru kaydırıp birleştirir */
function sirayiKaydir(s: (Tas | null)[]): { s: (Tas | null)[]; kazanc: number } {
  const dolu = s.filter(Boolean) as Tas[]
  const out: (Tas | null)[] = []
  let kazanc = 0
  for (let i = 0; i < dolu.length; i++) {
    if (dolu[i + 1] && dolu[i].v === dolu[i + 1].v) {
      out.push({ id: sayac++, v: dolu[i].v * 2 })
      kazanc += dolu[i].v * 2
      i++
    } else out.push(dolu[i])
  }
  while (out.length < N) out.push(null)
  return { s: out, kazanc }
}
function kaydir(t: Tahta, yon: Yon): { t: Tahta; kazanc: number; degisti: boolean } {
  const c: Tahta = Array(N * N).fill(null)
  let kazanc = 0
  for (let a = 0; a < N; a++) {
    // a. satır/sütunun kareleri, kayma yönünün başından sonuna
    const idx = Array.from({ length: N }, (_, b) => (yon === 'sol' ? a * N + b : yon === 'sag' ? a * N + (N - 1 - b) : yon === 'yukari' ? b * N + a : (N - 1 - b) * N + a))
    const r = sirayiKaydir(idx.map((i) => t[i]))
    kazanc += r.kazanc
    idx.forEach((i, b) => (c[i] = r.s[b]))
  }
  return { t: c, kazanc, degisti: c.some((x, i) => x?.id !== t[i]?.id) }
}
const hamleVar = (t: Tahta) => (['sol', 'sag', 'yukari', 'asagi'] as Yon[]).some((y) => kaydir(t, y).degisti)

/** arkadaşın (kaşif karakteri) hamlesi: sırayla denediği yönlerden tahtayı değiştiren ilki; arada bir rastgele */
function rakipHamlesi(t: Tahta): { t: Tahta; kazanc: number } {
  const sira: Yon[] = Math.random() < 0.25 ? ['sag', 'yukari', 'asagi', 'sol'] : ['asagi', 'sol', 'sag', 'yukari']
  for (const y of sira) {
    const r = kaydir(t, y)
    if (r.degisti) return { t: yeniTas(r.t), kazanc: r.kazanc }
  }
  return { t, kazanc: 0 }
}

export function SayiBirlestir({ rakip }: { rakip?: { ad: string; avatar: string } }) {
  // arkadaşla oynanırken: ikiniz de kendi tahtanızda oynarsınız, hedef taşa ilk ulaşan kazanır
  const [rk, setRk] = useState<{ t: Tahta; puan: number }>(() => ({ t: bastan(), puan: 0 }))
  const rkRef = useRef(rk)
  rkRef.current = rk
  const rkBuyuk = Math.max(0, ...rk.t.map((x) => x?.v ?? 0))
  const grade = useGame((s) => s.grade) ?? 2
  const hedef = grade <= 2 ? 64 : grade === 3 ? 128 : 256
  const [tahta, setTahta] = useState<Tahta>(bastan)
  const [puan, setPuan] = useState(0)
  const [enIyi, setEnIyi] = useState(0)
  const [kutlandi, setKutlandi] = useState(false)
  const enBuyuk = Math.max(0, ...tahta.map((x) => x?.v ?? 0))
  const bitti = !hamleVar(tahta)
  const [rakipBitti, setRakipBitti] = useState(false) // arkadaşın hedefe bizden önce ulaştığı bildirildi
  const rakipKazandi = !!rakip && rkBuyuk >= hedef && enBuyuk < hedef && !rakipBitti
  const kazandi = enBuyuk >= hedef && !kutlandi

  // hamle, güncel tahtadan (ref) hesaplanır: durum güncelleyicisinin içinde puan/ses yan etkisi olmaz
  const guncel = useRef(tahta)
  guncel.current = tahta
  const oyna = useCallback((yon: Yon) => {
    const r = kaydir(guncel.current, yon)
    if (!r.degisti) return
    sfx(r.kazanc ? 'pop' : 'tap')
    const yeni = yeniTas(r.t)
    guncel.current = yeni
    setTahta(yeni)
    if (rakip) {
      const h = rakipHamlesi(rkRef.current.t)
      rkRef.current = { t: h.t, puan: rkRef.current.puan + h.kazanc }
      setRk(rkRef.current)
    }
    if (r.kazanc)
      setPuan((p) => {
        setEnIyi((e) => Math.max(e, p + r.kazanc))
        return p + r.kazanc
      })
  }, [rakip])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const y = ({ ArrowLeft: 'sol', ArrowRight: 'sag', ArrowUp: 'yukari', ArrowDown: 'asagi' } as Record<string, Yon>)[e.key]
      if (!y) return
      e.preventDefault()
      oyna(y)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [oyna])
  useEffect(() => {
    if (kazandi) sfx('zafer'), rakip && rkBuyuk < hedef && sonucYaz([[rakip.ad, 'g']], 'g')
  }, [kazandi]) // eslint-disable-line react-hooks/exhaustive-deps
  // hamle kalmadı ya da rakip önce ulaştı: sıcak bir kapanış
  const kayip = !kazandi && (bitti || rakipKazandi)
  useEffect(() => {
    if (kayip) sfx('bitis'), rakip && rakipKazandi && sonucYaz([[rakip.ad, 'm']], 'm')
  }, [kayip]) // eslint-disable-line react-hooks/exhaustive-deps

  // parmakla/fareyle kaydırma
  const bas = useRef<[number, number] | null>(null)
  const birak = (x: number, y: number) => {
    if (!bas.current) return
    const dx = x - bas.current[0], dy = y - bas.current[1]
    bas.current = null
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return
    oyna(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'sag' : 'sol') : dy > 0 ? 'asagi' : 'yukari')
  }
  const yeni = () => {
    sfx('tap')
    setTahta(bastan())
    setPuan(0)
    setKutlandi(false)
    rkRef.current = { t: bastan(), puan: 0 }
    setRk(rkRef.current)
    setRakipBitti(false)
  }
  const kutu = (ad: string, v: number | string) => (
    <div className="flex min-w-[84px] flex-col items-center rounded-[18px] border-2 border-[#b9a8ee] bg-white px-3 py-1.5">
      <span className="text-[12px] font-extrabold opacity-70">{ad}</span>
      <span className="mk-display text-[22px] leading-tight tabular-nums">{v}</span>
    </div>
  )
  const ok = (yon: Yon, isaret: string, ad: string, yer: string) => (
    <button onClick={() => oyna(yon)} aria-label={ad} className={`grid h-12 w-12 place-items-center rounded-[14px] border-2 border-[#b9a8ee] bg-white text-[22px] font-black shadow-[0_4px_0_#cdbff0] active:translate-y-[2px] active:shadow-none ${yer}`} style={{ color: INK }}>
      {isaret}
    </button>
  )

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {kutu('Hedef', hedef)}
        {kutu('En büyük', enBuyuk)}
        {kutu('Puan', puan)}
        {kutu('En iyi', enIyi)}
      </div>
      {rakip && (
        <div className="flex items-center gap-3 rounded-[22px] border-2 border-[#b9a8ee] bg-white py-1.5 pl-2 pr-4" aria-live="polite">
          <Rozet avatar={rakip.avatar} size={46} />
          <span className="flex flex-col leading-tight">
            <span className="text-[13px] font-extrabold opacity-70">{rakip.ad} kendi tahtasında</span>
            <span className="mk-display text-[18px]">
              En büyük taşı: {rkBuyuk} · Puanı: {rk.puan}
            </span>
          </span>
          <span className="ml-2 h-3 w-[110px] overflow-hidden rounded-full bg-[#d5cdea]" aria-hidden>
            <span className="block h-full rounded-full bg-[#ff9a2e]" style={{ width: `${Math.min(100, (Math.log2(Math.max(2, rkBuyuk)) / Math.log2(hedef)) * 100)}%` }} />
          </span>
        </div>
      )}
      <p className="mk-display text-center text-[clamp(16px,2.1vw,21px)]" aria-live="polite">
        {bitti ? 'Hamle kalmadı. Yeniden dene!' : enBuyuk >= hedef ? `Harika! ${hedef} taşını yaptın. İstersen devam et!` : `Aynı sayıları birleştir, ${hedef} taşına ulaş!`}
      </p>
      <div
        className="relative touch-none select-none rounded-[26px] border-2 border-[#b9a8ee] bg-white p-2.5 shadow-[0_6px_0_#c3b3ee,0_22px_38px_rgba(70,50,140,0.22)]"
        onPointerDown={(e) => (bas.current = [e.clientX, e.clientY])}
        onPointerUp={(e) => birak(e.clientX, e.clientY)}
        onPointerLeave={() => (bas.current = null)}
        role="grid"
        aria-label={`Sayı tahtası: ${Array.from({ length: N }, (_, r) => tahta.slice(r * N, r * N + N).map((x) => x?.v ?? 'boş').join(', ')).join('; ')}`}
      >
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}>
          {tahta.map((x, i) => (
            <div key={i} className="grid h-[clamp(52px,min(12.5vh,20vw),96px)] w-[clamp(52px,min(12.5vh,20vw),96px)] place-items-center rounded-[16px] bg-[#efeafb]">
              <AnimatePresence mode="popLayout">
                {x && (
                  <motion.div key={x.id} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 480, damping: 24 }} className="mk-display grid h-full w-full place-items-center rounded-[16px] shadow-[inset_0_-4px_0_rgba(27,37,89,0.12)]" style={{ background: (RENK[x.v] ?? RENK[2048])[0], color: (RENK[x.v] ?? RENK[2048])[1], fontSize: x.v < 100 ? 'clamp(26px,5.6vh,42px)' : x.v < 1000 ? 'clamp(22px,4.6vh,34px)' : 'clamp(17px,3.6vh,26px)' }}>
                    {x.v}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        {(bitti || kazandi || rakipKazandi) && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 grid place-items-center rounded-[24px] bg-white/85 p-4 text-center">
            <div className="flex flex-col items-center gap-3">
              <span className="mk-display text-[clamp(22px,3.2vw,32px)]">{kazandi ? (rakip && rkBuyuk < hedef ? `Kazandın! ${hedef} taşına ilk sen ulaştın` : `Başardın! ${hedef}`) : rakipKazandi ? `${rakip!.ad} ${hedef} taşına ulaştı` : 'Oyun bitti'}</span>
              <span className="text-[15px] font-bold opacity-80">{kazandi ? 'Sayıları ikiye katlayarak hedefe ulaştın.' : rakipKazandi ? 'Bu kez o daha hızlıydı. Devam edip sen de ulaşabilirsin!' : `En büyük taşın: ${enBuyuk}`}</span>
              <div className="flex gap-2">
                {(kazandi || (rakipKazandi && !bitti)) && (
                  <button onClick={() => { sfx('tap'); if (kazandi) setKutlandi(true); else setRakipBitti(true) }} className="mk-display rounded-full border-[3px] border-[#5b3fd6] bg-white px-5 py-2 text-[18px]" style={{ color: INK }}>
                    Devam et
                  </button>
                )}
                <button onClick={yeni} className="mk-display rounded-full bg-[#5b3fd6] px-5 py-2 text-[18px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)]">
                  Yeni oyun
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
      <div className="grid grid-cols-3 gap-1.5" aria-label="Yön düğmeleri">
        {ok('yukari', '↑', 'Yukarı kaydır', 'col-start-2')}
        {ok('sol', '←', 'Sola kaydır', 'col-start-1 row-start-2')}
        {ok('asagi', '↓', 'Aşağı kaydır', 'col-start-2 row-start-2')}
        {ok('sag', '→', 'Sağa kaydır', 'col-start-3 row-start-2')}
      </div>
      <div className="flex items-center gap-3">
        <button onClick={yeni} className="rounded-full border-2 border-[#b9a8ee] bg-white px-4 py-1.5 text-[14px] font-extrabold" style={{ color: INK }}>
          Baştan başla
        </button>
      </div>
      <p className="hidden max-w-[560px] text-center text-[14px] font-bold opacity-70 sm:block">Ok tuşlarıyla ya da parmağınla kaydır. Aynı iki sayı çarpışınca toplanır: 2 + 2 = 4, 4 + 4 = 8, 8 + 8 = 16…</p>
    </>
  )
}
