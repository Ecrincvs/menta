/**
 * KIZMA BİRADER — geleneksel zar-piyon oyunu (2–4 oyuncu). Çocuk mor piyonlarla, Fındık / kaşif karakterleriyle oynar.
 * Kurallar (sade): 6 atan piyon çıkarır ve bir kez daha atar; piyonlar 40 karelik yolu dolaşıp kendi evine (4 kare) girer;
 * rakibin üstüne gelen piyon onu yuvasına yollar; eve tam sayı ile girilir; hiç piyonu yolda olmayan 3 kez atar.
 * Bütün piyonlarını eve ilk sokan kazanır. "Hızlı" oyunda 2, "Klasik" oyunda 4 piyon vardır.
 */
import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { useGame } from '../state/store'
import { KARAKTERLER } from '../yarisma/motor'
import { sfx } from '../audio/sfx'
import { sonucYaz } from '../state/karne'

const INK = '#1b2559'
// 11×11 tahtada 40 karelik yol: [sütun, satır]; 0. oyuncunun çıkış karesinden başlar
const YOL: [number, number][] = [
  [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [4, 1], [4, 0], [5, 0],
  [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [10, 5],
  [10, 6], [9, 6], [8, 6], [7, 6], [6, 6], [6, 7], [6, 8], [6, 9], [6, 10], [5, 10],
  [4, 10], [4, 9], [4, 8], [4, 7], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6], [0, 5],
]
const EV: [number, number][][] = [
  [[1, 5], [2, 5], [3, 5], [4, 5]],
  [[5, 1], [5, 2], [5, 3], [5, 4]],
  [[9, 5], [8, 5], [7, 5], [6, 5]],
  [[5, 9], [5, 8], [5, 7], [5, 6]],
]
const YUVA: [number, number][][] = [
  [[0, 0], [1, 0], [0, 1], [1, 1]],
  [[9, 0], [10, 0], [9, 1], [10, 1]],
  [[9, 9], [10, 9], [9, 10], [10, 10]],
  [[0, 9], [1, 9], [0, 10], [1, 10]],
]
const RENK = [
  { ana: '#5b3fd6', acik: '#e6defb', ad: 'Mor' },
  { ana: '#ff9a2e', acik: '#ffe9cf', ad: 'Turuncu' },
  { ana: '#22a845', acik: '#dcf5e0', ad: 'Yeşil' },
  { ana: '#2f8df0', acik: '#dbeafe', ad: 'Mavi' },
]
/** piyon konumu: -1 yuvada · 0–39 kendi çıkışından sayılan yol adımı · 40–43 evde */
type Piyonlar = number[][]
interface Durum { piyon: Piyonlar; sira: number; zar: number | null; deneme: number; kazanan: number | null; not: string }

const mutlak = (o: number, adim: number) => (o * 10 + adim) % 40
function hamleler(piyon: Piyonlar, o: number, zar: number): { i: number; hedef: number }[] {
  const out: { i: number; hedef: number }[] = []
  piyon[o].forEach((p, i) => {
    const hedef = p === -1 ? (zar === 6 ? 0 : -9) : p + zar
    if (hedef < 0 || hedef > 43 || piyon[o].includes(hedef)) return
    out.push({ i, hedef })
  })
  return out
}
function oynat(piyon: Piyonlar, o: number, h: { i: number; hedef: number }): { piyon: Piyonlar; kirdi: number | null } {
  const y = piyon.map((x) => [...x])
  y[o][h.i] = h.hedef
  let kirdi: number | null = null
  if (h.hedef < 40) {
    const kare = mutlak(o, h.hedef)
    y.forEach((ps, q) => {
      if (q === o) return
      ps.forEach((p, j) => {
        if (p >= 0 && p < 40 && mutlak(q, p) === kare) { y[q][j] = -1; kirdi = q }
      })
    })
  }
  return { piyon: y, kirdi }
}
/** bilgisayarın seçimi: rakip kırmak > eve girmek > piyon çıkarmak > en ilerideki */
function secim(piyon: Piyonlar, o: number, hs: { i: number; hedef: number }[]) {
  const puan = (h: { i: number; hedef: number }) => (oynat(piyon, o, h).kirdi !== null ? 100 : 0) + (h.hedef >= 40 ? 50 : 0) + (piyon[o][h.i] === -1 ? 30 : 0) + h.hedef + Math.random() * 6
  return [...hs].sort((a, b) => puan(b) - puan(a))[0]
}

export function KizmaBirader({ rakipler }: { rakipler?: string[] }) {
  const nickname = useGame((s) => s.nickname)
  const [kisi, setKisi] = useState(() => Math.min(4, Math.max(2, (rakipler?.length ?? 1) + 1)))
  const [adet, setAdet] = useState(2) // piyon sayısı: 2 hızlı, 4 klasik
  // oturulan köşeler: 2 kişi karşılıklı (0 ve 2), 3 kişi 0-1-2, 4 kişi hepsi
  const koltuk = useMemo(() => (kisi === 2 ? [0, 2] : kisi === 3 ? [0, 1, 2] : [0, 1, 2, 3]), [kisi])
  const adlar = useMemo(() => {
    const diger = [...(rakipler ?? []), ...['Fındık', 'Robo', 'Gezgin'].filter((x) => !(rakipler ?? []).includes(x))]
    return koltuk.map((_, i) => (i === 0 ? nickname || 'Sen' : diger[i - 1]))
  }, [koltuk, rakipler, nickname])
  const bas = (): Durum => ({ piyon: [0, 1, 2, 3].map(() => Array(adet).fill(-1)), sira: 0, zar: null, deneme: 0, kazanan: null, not: 'Zarı at! Piyon çıkarmak için 6 gerekir.' })
  const [d, setD] = useState<Durum>(bas)
  useEffect(() => setD(bas()), [kisi, adet]) // eslint-disable-line react-hooks/exhaustive-deps

  const o = koltuk[d.sira] // sıradaki oyuncunun köşesi
  const benim = d.sira === 0
  const ad = (s: number) => adlar[s]
  const secenek = d.zar === null || d.kazanan !== null ? [] : hamleler(d.piyon, o, d.zar)

  const zarAt = () => {
    if (d.zar !== null || d.kazanan !== null) return
    sfx('tap')
    setD((x) => ({ ...x, zar: 1 + Math.floor(Math.random() * 6), not: '' }))
  }
  const gec = (x: Durum): Durum => ({ ...x, sira: (x.sira + 1) % koltuk.length, zar: null, deneme: 0, not: '' })
  const oyna = (h: { i: number; hedef: number }) => {
    setD((x) => {
      if (x.zar === null) return x
      const kose = koltuk[x.sira]
      const r = oynat(x.piyon, kose, h)
      const bitti = r.piyon[kose].every((p) => p >= 40)
      const kiran = r.kirdi !== null ? `${ad(x.sira)}, ${ad(koltuk.indexOf(r.kirdi))} piyonunu yuvasına yolladı!` : ''
      if (bitti) return { ...x, piyon: r.piyon, kazanan: x.sira, zar: null, not: '' }
      if (x.zar === 6) return { ...x, piyon: r.piyon, zar: null, deneme: 0, not: `${kiran} 6 geldi: ${ad(x.sira)} bir kez daha atar.`.trim() }
      return { ...gec({ ...x, piyon: r.piyon }), not: kiran }
    })
    sfx('pop')
  }
  // zar atıldıktan sonra: hamle yoksa sıra geçer (yolda piyonu olmayan 3 kez dener); bilgisayar kendi hamlesini seçer
  useEffect(() => {
    if (d.kazanan !== null) return
    if (d.zar === null) {
      if (benim) return
      const t = setTimeout(zarAt, 750)
      return () => clearTimeout(t)
    }
    if (secenek.length === 0) {
      const yoldaYok = d.piyon[o].every((p) => p === -1 || p >= 40)
      const t = setTimeout(() => setD((x) => (yoldaYok && x.deneme < 2 ? { ...x, zar: null, deneme: x.deneme + 1, not: `Oynayacak piyon yok. ${ad(x.sira)} bir daha atar (${x.deneme + 2}/3).` } : { ...gec(x), not: `${ad(x.sira)} oynayamadı, sıra geçti.` })), 950)
      return () => clearTimeout(t)
    }
    if (!benim) {
      const t = setTimeout(() => oyna(secim(d.piyon, o, secenek)), 800)
      return () => clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d])
  useEffect(() => {
    if (d.kazanan === null) return
    sfx(d.kazanan === 0 ? 'zafer' : 'bitis')
    // ben kazandıysam herkese karşı galibiyet; değilse yalnızca kazanan kaşife karşı yenilgi
    if (d.kazanan === 0) sonucYaz(adlar.slice(1).map((a) => [a, 'g']), 'g')
    else sonucYaz([[adlar[d.kazanan], 'm']], 'm')
  }, [d.kazanan]) // eslint-disable-line react-hooks/exhaustive-deps

  // kare → içindeki piyon
  const kareIcerik = new Map<string, { kose: number; i: number }>()
  koltuk.forEach((kose) =>
    d.piyon[kose].forEach((p, i) => {
      const [x, y] = p === -1 ? YUVA[kose][i] : p >= 40 ? EV[kose][p - 40] : YOL[mutlak(kose, p)]
      kareIcerik.set(`${x},${y}`, { kose, i })
    }),
  )
  const kareTur = new Map<string, { renk?: number; tur: 'yol' | 'cikis' | 'ev' | 'yuva' }>()
  YOL.forEach(([x, y], k) => kareTur.set(`${x},${y}`, k % 10 === 0 && koltuk.includes(k / 10) ? { renk: k / 10, tur: 'cikis' } : { tur: 'yol' }))
  koltuk.forEach((kose) => {
    EV[kose].forEach(([x, y]) => kareTur.set(`${x},${y}`, { renk: kose, tur: 'ev' }))
    YUVA[kose].forEach(([x, y]) => kareTur.set(`${x},${y}`, { renk: kose, tur: 'yuva' }))
  })

  const durum = d.kazanan !== null
    ? d.kazanan === 0 ? 'Kazandın! Bütün piyonların evde.' : `Bu oyunu ${ad(d.kazanan)} kazandı. Bir daha dene!`
    : d.zar === null ? (benim ? 'Sıra sende: zarı at.' : `${ad(d.sira)} zar atıyor…`)
    : secenek.length === 0 ? `${d.zar} geldi; oynayacak piyon yok.`
    : benim ? `${d.zar} geldi: parlayan piyonlarından birine dokun.` : `${ad(d.sira)} ${d.zar} attı.`
  const pil = (aktif: boolean) => `min-h-[36px] rounded-full px-3 text-[13px] font-extrabold ${aktif ? 'bg-[#5b3fd6] text-white' : ''}`
  const NOKTA: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="flex items-center gap-1 rounded-full border-2 border-[#b9a8ee] bg-white p-1" role="radiogroup" aria-label="Oyuncu sayısı">
          {[2, 3, 4].map((n) => (
            <button key={n} role="radio" aria-checked={kisi === n} onClick={() => { sfx('tap'); setKisi(n) }} className={pil(kisi === n)}>
              {n} kişi
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 rounded-full border-2 border-[#b9a8ee] bg-white p-1" role="radiogroup" aria-label="Piyon sayısı">
          {([[2, 'Hızlı · 2 piyon'], [4, 'Klasik · 4 piyon']] as const).map(([n, a]) => (
            <button key={n} role="radio" aria-checked={adet === n} onClick={() => { sfx('tap'); setAdet(n) }} className={pil(adet === n)}>
              {a}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {koltuk.map((kose, s) => (
          <span key={kose} className={`flex items-center gap-1.5 rounded-full border-[3px] bg-white px-2.5 py-0.5 text-[13px] font-extrabold transition ${d.kazanan === null && d.sira === s ? 'shadow-[0_4px_10px_rgba(27,37,89,0.2)]' : 'opacity-70'}`} style={{ borderColor: d.sira === s ? RENK[kose].ana : '#e6defb' }}>
            <span className="h-3.5 w-3.5 rounded-full" style={{ background: RENK[kose].ana }} />
            {ad(s)}
            <span className="opacity-60">{d.piyon[kose].filter((p) => p >= 40).length}/{adet}</span>
          </span>
        ))}
      </div>
      <p className="mk-display min-h-[1.4em] text-center text-[clamp(15px,2vw,20px)]" aria-live="polite">{durum}</p>
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
        <div className="rounded-[22px] border-2 border-[#b9a8ee] bg-white p-2 shadow-[0_6px_0_#c3b3ee,0_18px_30px_rgba(70,50,140,0.2)]">
          <div className="grid gap-[3px]" style={{ gridTemplateColumns: 'repeat(11, 1fr)' }} role="grid" aria-label="Kızma Birader tahtası">
            {Array.from({ length: 121 }, (_, k) => {
              const x = k % 11, y = Math.floor(k / 11)
              const tur = kareTur.get(`${x},${y}`)
              const ic = kareIcerik.get(`${x},${y}`)
              const boy = 'h-[clamp(20px,min(5.2vh,7.4vw),40px)] w-[clamp(20px,min(5.2vh,7.4vw),40px)]'
              if (!tur) return <span key={k} className={boy} aria-hidden />
              const h = ic && benim && ic.kose === o ? secenek.find((s) => s.i === ic.i) : undefined
              const zemin = tur.tur === 'yol' ? '#f1edfb' : tur.tur === 'yuva' ? RENK[tur.renk!].acik : tur.tur === 'ev' ? RENK[tur.renk!].acik : RENK[tur.renk!].ana + '55'
              return (
                <button
                  key={k}
                  disabled={!h}
                  onClick={() => h && oyna(h)}
                  aria-label={`${tur.tur === 'yol' ? 'yol' : tur.tur === 'cikis' ? 'çıkış karesi' : tur.tur === 'ev' ? 'ev' : 'yuva'}${ic ? `: ${ad(koltuk.indexOf(ic.kose))} piyonu` : ''}${h ? ', oynanabilir' : ''}`}
                  className={`${boy} grid place-items-center rounded-full border-2`}
                  style={{ background: zemin, borderColor: tur.renk !== undefined ? RENK[tur.renk].ana : '#d9cff5', borderStyle: tur.tur === 'ev' ? 'dashed' : 'solid' }}
                >
                  {ic && (
                    <motion.span layoutId={`p-${ic.kose}-${ic.i}`} transition={{ type: 'spring', stiffness: 380, damping: 26 }} animate={h ? { scale: [1, 1.18, 1] } : { scale: 1 }} {...(h ? { transition: { repeat: Infinity, duration: 0.9 } } : {})} className="block h-[74%] w-[74%] rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, #ffffffaa, ${RENK[ic.kose].ana} 55%)`, boxShadow: h ? `0 0 0 3px #ffd23f, 0 3px 0 ${INK}55` : `0 3px 0 ${INK}55` }} />
                  )}
                </button>
              )
            })}
          </div>
        </div>
        <div className="flex flex-row items-center gap-3 sm:flex-col">
          <button onClick={zarAt} disabled={!benim || d.zar !== null || d.kazanan !== null} aria-label={d.zar === null ? 'Zar at' : `Zar: ${d.zar}`} className="grid h-[72px] w-[72px] grid-cols-3 grid-rows-3 gap-1 rounded-[18px] border-[3px] bg-white p-2.5 shadow-[0_5px_0_#c3b3ee] transition active:translate-y-[3px] active:shadow-none disabled:opacity-90" style={{ borderColor: RENK[o].ana }}>
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className="rounded-full" style={{ background: d.zar && NOKTA[d.zar].includes(i) ? INK : 'transparent' }} />
            ))}
          </button>
          {benim && d.zar === null && d.kazanan === null && <span className="mk-display text-[15px]" style={{ color: RENK[o].ana }}>Zar at!</span>}
          {d.kazanan !== null && (
            <button onClick={() => { sfx('tap'); setD(bas()) }} className="mk-display rounded-full bg-[#5b3fd6] px-4 py-2 text-[16px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)]">
              Yeni oyun
            </button>
          )}
        </div>
      </div>
      <p className="min-h-[1.3em] text-center text-[14px] font-bold opacity-80" aria-live="polite">{d.not}</p>
    </>
  )
}
export const kizmaRakipleri = (rakip?: string) => (rakip ? rakip.split(',').filter((x) => KARAKTERLER.some((k) => k.ad === x)) : undefined)
