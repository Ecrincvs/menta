/**
 * SATRANÇ — çocuk beyaz taşlarla Fındık'a (ya da çağırdığı arkadaşına) karşı oynar.
 * Kurallar chess.js kitaplığından (BSD-2): geçerli hamleler, şah, mat, pat, rok, geçerken alma.
 * Taşa dokununca gidebileceği kareler gösterilir (öğretici); piyon son sıraya varınca vezir olur.
 * Rakip iki düzeyde oynar: "Kolay" çoğu zaman rastgele, "Orta" bir hamle sonrasını hesaplar. Süre, puan yok; geri alma serbest.
 */
import { Chess, type Move, type PieceSymbol, type Square } from 'chess.js'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useGame } from '../state/store'
import { Avatar } from '../characters/Avatar'
import { Mascot } from '../characters/Mascot'
import { Rozet } from './yarisma/parcalar'
import { sfx } from '../audio/sfx'
import { sonucYaz } from '../state/karne'

const INK = '#1b2559'
const SUTUN = 'abcdefgh'
const SIMGE: Record<PieceSymbol, string> = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
const AD: Record<PieceSymbol, string> = { k: 'şah', q: 'vezir', r: 'kale', b: 'fil', n: 'at', p: 'piyon' }
const DEGER: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }

/** siyahın gözünden taş dengesi */
function denge(c: Chess) {
  let t = 0
  for (const sira of c.board()) for (const k of sira) if (k) t += (k.color === 'b' ? 1 : -1) * DEGER[k.type]
  return t
}
/** rakibin hamlesi: kolayda çoğunlukla rastgele (ama bedava taşı ve matı kaçırmaz), ortada karşı hamleyi de hesaplar */
function rakipHamlesi(c: Chess, zor: boolean): Move {
  const hamleler = c.moves({ verbose: true })
  const rastgele = () => hamleler[Math.floor(Math.random() * hamleler.length)]
  if (!zor && Math.random() < 0.45) return rastgele()
  let enIyi: Move[] = []
  let enPuan = -Infinity
  for (const h of hamleler) {
    c.move(h)
    let puan: number
    if (c.isCheckmate()) puan = 999
    else if (c.isDraw() || c.isStalemate()) puan = 0
    else if (zor) {
      // çocuğun en iyi karşılığından sonraki denge
      puan = Infinity
      for (const k of c.moves({ verbose: true })) {
        c.move(k)
        puan = Math.min(puan, c.isCheckmate() ? -999 : denge(c))
        c.undo()
      }
    } else puan = denge(c)
    c.undo()
    puan += Math.random() * 0.4
    if (puan > enPuan + 0.5) { enPuan = puan; enIyi = [h] } else if (Math.abs(puan - enPuan) <= 0.5) enIyi.push(h)
  }
  return enIyi[Math.floor(Math.random() * enIyi.length)] ?? rastgele()
}

export function Satranc({ rakip }: { rakip?: { ad: string; avatar: string } }) {
  const avatar = useGame((s) => s.avatar)
  const nickname = useGame((s) => s.nickname)
  const oyun = useRef(new Chess())
  const [fen, setFen] = useState(() => oyun.current.fen())
  const [secili, setSecili] = useState<Square | null>(null)
  const [son, setSon] = useState<[Square, Square] | null>(null)
  const [zor, setZor] = useState(false)
  const c = oyun.current
  const rakipAd = rakip?.ad ?? 'Fındık'
  const sira = c.turn() // 'w' çocuk, 'b' rakip
  const bitti = c.isGameOver()
  const hedefler = useMemo(() => (secili ? c.moves({ square: secili, verbose: true }) : []), [secili, fen]) // eslint-disable-line react-hooks/exhaustive-deps
  const tahta = c.board()
  // şah altındaki şahın karesi
  const sahKare = useMemo(() => {
    if (!c.isCheck()) return null
    for (let r = 0; r < 8; r++) for (let s = 0; s < 8; s++) if (tahta[r][s]?.type === 'k' && tahta[r][s]?.color === sira) return (SUTUN[s] + (8 - r)) as Square
    return null
  }, [fen]) // eslint-disable-line react-hooks/exhaustive-deps

  const oyna = (h: { from: Square; to: Square }) => {
    const m = c.move({ from: h.from, to: h.to, promotion: 'q' })
    setSon([m.from, m.to])
    setSecili(null)
    setFen(c.fen())
    sfx(c.isCheckmate() ? (m.color === 'w' ? 'zafer' : 'bitis') : c.isGameOver() ? 'bitis' : m.captured ? 'pop' : 'tap')
    if (c.isGameOver()) {
      const s = c.isCheckmate() ? (m.color === 'w' ? 'g' : 'm') : 'b'
      sonucYaz([[rakipAd, s]], s)
    }
  }
  // rakibin sırası
  useEffect(() => {
    if (sira !== 'b' || bitti) return
    const t = setTimeout(() => oyna(rakipHamlesi(c, zor)), 650)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen])

  const dokun = (k: Square) => {
    if (sira !== 'w' || bitti) return
    const h = hedefler.find((x) => x.to === k)
    if (h) return oyna(h)
    const tas = c.get(k)
    if (tas && tas.color === 'w') {
      sfx(c.moves({ square: k }).length ? 'tap' : 'wrong')
      setSecili(k === secili ? null : k)
    } else setSecili(null)
  }
  const geriAl = () => {
    if (c.history().length < 2 || sira !== 'w') return
    sfx('tap')
    c.undo()
    c.undo()
    setSon(null)
    setSecili(null)
    setFen(c.fen())
  }
  const yeni = () => {
    sfx('tap')
    c.reset()
    setSon(null)
    setSecili(null)
    setFen(c.fen())
  }

  const durum = c.isCheckmate()
    ? sira === 'b' ? 'Şah mat! Kazandın, harika oynadın.' : `Şah mat. Bu oyunu ${rakipAd} aldı; bir daha dene!`
    : c.isStalemate() ? 'Pat: oynayacak hamle kalmadı, oyun berabere.'
    : c.isDraw() ? 'Berabere! İkiniz de iyi oynadınız.'
    : sira === 'b' ? `${rakipAd} düşünüyor…`
    : c.isCheck() ? 'Şah! Şahını korumalısın.'
    : secili ? 'Parlayan karelerden birine dokun.'
    : 'Sıra sende: beyaz bir taşa dokun.'
  const kutu = (aktif: boolean) => `flex items-center gap-2 rounded-[22px] border-[3px] bg-white px-3 py-1.5 transition ${aktif ? 'border-[#5b3fd6] shadow-[0_8px_18px_rgba(91,63,214,0.28)]' : 'border-[#dccff5] opacity-80'}`
  const dugme = 'rounded-full border-2 border-[#b9a8ee] bg-white px-4 py-1.5 text-[15px] font-extrabold disabled:opacity-40'

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className={kutu(!bitti && sira === 'w')}>
          <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-[#dcf1ff]"><Avatar config={avatar} bust size={44} /></span>
          <span className="flex flex-col leading-tight">
            <span className="text-[14px] font-extrabold">{nickname || 'Sen'}</span>
            <span className="text-[12px] font-bold opacity-70">Beyaz</span>
          </span>
        </div>
        <div className={kutu(!bitti && sira === 'b')}>
          <span className="flex flex-col items-end leading-tight">
            <span className="text-[14px] font-extrabold">{rakipAd}</span>
            <span className="text-[12px] font-bold opacity-70">Siyah</span>
          </span>
          {rakip ? <Rozet avatar={rakip.avatar} size={46} /> : <Mascot pose={!bitti && sira === 'b' ? 'think' : 'idle'} size={48} />}
        </div>
        <div className="flex items-center gap-1 rounded-full border-2 border-[#b9a8ee] bg-white p-1" role="radiogroup" aria-label="Rakip düzeyi">
          {([['Kolay', false], ['Orta', true]] as const).map(([ad, v]) => (
            <button key={ad} role="radio" aria-checked={zor === v} onClick={() => { sfx('tap'); setZor(v) }} className={`min-h-[36px] rounded-full px-3.5 text-[14px] font-extrabold ${zor === v ? 'bg-[#5b3fd6] text-white' : ''}`}>
              {ad}
            </button>
          ))}
        </div>
      </div>
      <p className="mk-display text-center text-[clamp(16px,2.1vw,21px)]" aria-live="polite">{durum}</p>
      <div className="rounded-[22px] border-2 border-[#b9a8ee] bg-white p-2 shadow-[0_6px_0_#c3b3ee,0_22px_38px_rgba(70,50,140,0.22)]">
        <div className="grid grid-cols-8 overflow-hidden rounded-[14px]" role="grid" aria-label="Satranç tahtası">
          {tahta.flatMap((satir, r) =>
            satir.map((tas, s) => {
              const k = (SUTUN[s] + (8 - r)) as Square
              const koyu = (r + s) % 2 === 1
              const hedef = hedefler.find((x) => x.to === k)
              const sonMu = son?.includes(k)
              return (
                <button
                  key={k}
                  onClick={() => dokun(k)}
                  aria-label={`${k}: ${tas ? `${tas.color === 'w' ? 'beyaz' : 'siyah'} ${AD[tas.type]}` : 'boş'}${hedef ? ', gidilebilir' : ''}${k === secili ? ', seçili' : ''}`}
                  className="relative grid h-[clamp(32px,7.2vh,56px)] w-[clamp(32px,7.2vh,56px)] place-items-center"
                  style={{ background: k === secili ? '#ffd76a' : k === sahKare ? '#ff9c9c' : sonMu ? (koyu ? '#b6a2f0' : '#ddd3fa') : koyu ? '#a9c0f0' : '#eef3fd' }}
                >
                  {s === 0 && <span className="absolute left-0.5 top-0 text-[10px] font-black opacity-50">{8 - r}</span>}
                  {r === 7 && <span className="absolute bottom-0 right-1 text-[10px] font-black opacity-50">{SUTUN[s]}</span>}
                  {tas && (
                    <span aria-hidden className="select-none leading-none" style={{ fontSize: 'clamp(24px,5.5vh,42px)', color: tas.color === 'w' ? '#ffffff' : INK, WebkitTextStroke: tas.color === 'w' ? `1.5px ${INK}` : '1px #0d1433', textShadow: '0 2px 2px rgba(27,37,89,0.25)' }}>
                      {SIMGE[tas.type]}
                    </span>
                  )}
                  {hedef && <span aria-hidden className={`absolute rounded-full ${tas ? 'inset-1 border-[4px] border-[#22a845]' : 'h-[30%] w-[30%] bg-[#22a845]/80'}`} />}
                </button>
              )
            }),
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={geriAl} disabled={c.history().length < 2 || sira !== 'w'} className={dugme} style={{ color: INK }}>
          ↶ Geri al
        </button>
        <button onClick={yeni} className={bitti ? 'mk-display rounded-full bg-[#5b3fd6] px-5 py-2 text-[17px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)]' : dugme} style={bitti ? undefined : { color: INK }}>
          Yeni oyun
        </button>
      </div>
      <p className="hidden max-w-[600px] text-center text-[14px] font-bold opacity-70 sm:block">Bir taşına dokun: gidebileceği kareler yeşil görünür. Amaç rakibin şahını kaçamayacağı biçimde sıkıştırmak (şah mat). Son sıraya ulaşan piyon vezir olur.</p>
    </>
  )
}
