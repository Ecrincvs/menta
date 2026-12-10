/**
 * SOLO TEST — tek kişilik geleneksel taş atlatma bulmacası (artı biçimli tahta, 32 taş, ortası boş).
 * Bir taş, yanındaki taşın üstünden atlayıp boş deliğe konur; üstünden atlanan taş tahtadan kalkar.
 * Amaç en az taşla bitirmek. Sonuç çocuğu küçümseyen etiketlerle DEĞİL, yıldız ve yüreklendiren bir sözle verilir.
 * Süre, can, puan yok; "Geri al" sınırsızdır.
 */
import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { sfx } from '../audio/sfx'

const N = 7
const INK = '#1b2559'
const gecerli = (k: number) => {
  const r = Math.floor(k / N), c = k % N
  return (r >= 2 && r <= 4) || (c >= 2 && c <= 4)
}
const ORTA = 24
const bastan = () => Array.from({ length: N * N }, (_, k) => gecerli(k) && k !== ORTA)
const YON = [[0, 1], [0, -1], [1, 0], [-1, 0]]
/** k'deki taşın gidebileceği delikler: [hedef, üstünden atlanan] */
function hamleler(t: boolean[], k: number): [number, number][] {
  if (!t[k]) return []
  const r = Math.floor(k / N), c = k % N
  const out: [number, number][] = []
  for (const [dr, dc] of YON) {
    const r2 = r + 2 * dr, c2 = c + 2 * dc
    if (r2 < 0 || c2 < 0 || r2 >= N || c2 >= N) continue
    const hedef = r2 * N + c2, ara = (r + dr) * N + (c + dc)
    if (gecerli(hedef) && !t[hedef] && t[ara]) out.push([hedef, ara])
  }
  return out
}
/** bitişte gösterilen söz: hepsi olumlu, kalan taş azaldıkça yıldız artar */
function sonuc(kalan: number): { yildiz: number; baslik: string; soz: string } {
  if (kalan === 1) return { yildiz: 5, baslik: 'Efsane! Tek taş kaldı', soz: 'Bulmacanın tamamını çözdün. Bunu çok az kişi başarır!' }
  if (kalan === 2) return { yildiz: 4, baslik: 'Harika! 2 taş kaldı', soz: 'Çözüme çok yaklaştın. Bir adım kaldı!' }
  if (kalan <= 4) return { yildiz: 3, baslik: `Çok iyi! ${kalan} taş kaldı`, soz: 'Hamlelerini güzel planladın. Bir daha denersen daha da azalır.' }
  if (kalan <= 7) return { yildiz: 2, baslik: `Güzel! ${kalan} taş kaldı`, soz: 'İpucu: taşları kenarlarda yalnız bırakmamaya çalış.' }
  return { yildiz: 1, baslik: `İyi deneme! ${kalan} taş kaldı`, soz: 'Her denemede biraz daha iyi olacaksın. İpucu: önce köşelerdeki taşları oynat.' }
}

export function SoloTest() {
  const [tahta, setTahta] = useState<boolean[]>(bastan)
  const [secili, setSecili] = useState<number | null>(null)
  const [gecmis, setGecmis] = useState<boolean[][]>([])
  const kalan = tahta.filter(Boolean).length
  const bitti = useMemo(() => !tahta.some((_, k) => hamleler(tahta, k).length), [tahta])
  // oyun bitti: tek taş kaldıysa zafer, yoksa sıcak bir kapanış
  useEffect(() => {
    if (bitti) sfx(kalan === 1 ? 'zafer' : 'bitis')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bitti])
  const hedefler = secili === null ? [] : hamleler(tahta, secili)

  const dokun = (k: number) => {
    if (bitti) return
    const h = hedefler.find(([hedef]) => hedef === k)
    if (h && secili !== null) {
      const t = [...tahta]
      t[secili] = false
      t[h[1]] = false
      t[k] = true
      setGecmis((g) => [...g, tahta])
      setTahta(t)
      // aynı taş atlamaya devam edebiliyorsa seçili kalsın
      setSecili(hamleler(t, k).length ? k : null)
      sfx('pop')
    } else if (tahta[k] && hamleler(tahta, k).length) {
      setSecili(k === secili ? null : k)
      sfx('tap')
    } else if (tahta[k]) {
      setSecili(null)
      sfx('wrong')
    }
  }
  const geriAl = () => {
    if (!gecmis.length) return
    sfx('tap')
    setTahta(gecmis[gecmis.length - 1])
    setGecmis((g) => g.slice(0, -1))
    setSecili(null)
  }
  const yeni = () => {
    sfx('tap')
    setTahta(bastan())
    setGecmis([])
    setSecili(null)
  }
  const s = sonuc(kalan)
  const dugme = 'rounded-full border-2 border-[#b9a8ee] bg-white px-4 py-1.5 text-[15px] font-extrabold disabled:opacity-40'

  return (
    <>
      <div className="flex items-center gap-2">
        <div className="flex min-w-[96px] flex-col items-center rounded-[18px] border-2 border-[#b9a8ee] bg-white px-3 py-1.5">
          <span className="text-[12px] font-extrabold opacity-70">Kalan taş</span>
          <span className="mk-display text-[24px] leading-tight tabular-nums">{kalan}</span>
        </div>
        <div className="flex min-w-[96px] flex-col items-center rounded-[18px] border-2 border-[#b9a8ee] bg-white px-3 py-1.5">
          <span className="text-[12px] font-extrabold opacity-70">Hamle</span>
          <span className="mk-display text-[24px] leading-tight tabular-nums">{gecmis.length}</span>
        </div>
      </div>
      <p className="mk-display text-center text-[clamp(16px,2.1vw,21px)]" aria-live="polite">
        {bitti ? 'Atlayacak taş kalmadı.' : secili === null ? 'Bir taşa dokun, sonra atlayacağı boş deliğe dokun.' : 'Şimdi parlayan deliğe dokun.'}
      </p>
      <div className="relative rounded-[30px] border-2 border-[#b9a8ee] bg-white p-3 shadow-[0_6px_0_#c3b3ee,0_22px_38px_rgba(70,50,140,0.22)]">
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }} role="grid" aria-label="Solo Test tahtası">
          {tahta.map((dolu, k) => {
            if (!gecerli(k)) return <span key={k} className="h-[clamp(34px,min(8.6vh,11.2vw),64px)] w-[clamp(34px,min(8.6vh,11.2vw),64px)]" aria-hidden />
            const hedef = hedefler.some(([h]) => h === k)
            const oynar = dolu && !bitti && hamleler(tahta, k).length > 0
            return (
              <button
                key={k}
                onClick={() => dokun(k)}
                aria-label={`${Math.floor(k / N) + 1}. satır ${(k % N) + 1}. sütun: ${dolu ? (k === secili ? 'seçili taş' : 'taş') : hedef ? 'atlanabilecek boş delik' : 'boş delik'}`}
                className={`grid h-[clamp(34px,min(8.6vh,11.2vw),64px)] w-[clamp(34px,min(8.6vh,11.2vw),64px)] place-items-center rounded-full border-2 transition ${hedef ? 'border-[#22a845] bg-[#d9f5dc]' : 'border-[#e0d7f7] bg-[#efeafb]'}`}
              >
                {dolu && (
                  <motion.span
                    layout
                    initial={{ scale: 0.5 }}
                    animate={{ scale: k === secili ? 1.12 : 1 }}
                    transition={{ type: 'spring', stiffness: 460, damping: 22 }}
                    className="block h-[78%] w-[78%] rounded-full"
                    style={{
                      background: k === secili ? 'radial-gradient(circle at 35% 30%, #ffd98a, #ff9a2e 70%)' : 'radial-gradient(circle at 35% 30%, #a892f5, #5b3fd6 70%)',
                      boxShadow: k === secili ? '0 0 0 4px #ffe6b3, 0 4px 0 #c96f0d' : oynar ? '0 4px 0 #3a2a8c' : '0 3px 0 #3a2a8c',
                      opacity: oynar || bitti || k === secili ? 1 : 0.82,
                    }}
                  />
                )}
                {!dolu && hedef && <span className="block h-[34%] w-[34%] rounded-full bg-[#22a845]" />}
              </button>
            )
          })}
        </div>
        {bitti && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 grid place-items-center rounded-[28px] bg-white/90 p-4 text-center">
            <div className="flex max-w-[340px] flex-col items-center gap-2">
              <span className="text-[30px] tracking-[4px]" role="img" aria-label={`5 yıldızdan ${s.yildiz}`}>
                <span style={{ color: '#f5b301' }}>{'★'.repeat(s.yildiz)}</span>
                <span style={{ color: '#d5cdea' }}>{'★'.repeat(5 - s.yildiz)}</span>
              </span>
              <span className="mk-display text-[clamp(21px,3vw,30px)] leading-tight">{s.baslik}</span>
              <span className="text-[15px] font-bold opacity-80">{s.soz}</span>
              <div className="mt-1 flex gap-2">
                <button onClick={geriAl} className={dugme} style={{ color: INK }}>
                  Son hamleyi geri al
                </button>
                <button onClick={yeni} className="mk-display rounded-full bg-[#5b3fd6] px-5 py-2 text-[18px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)]">
                  Yeni oyun
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button onClick={geriAl} disabled={!gecmis.length} className={dugme} style={{ color: INK }}>
          ↶ Geri al
        </button>
        <button onClick={yeni} className={dugme} style={{ color: INK }}>
          Baştan başla
        </button>
      </div>
      <p className="hidden max-w-[560px] text-center text-[14px] font-bold opacity-70 sm:block">Bir taş, yanındaki taşın üstünden atlayıp boş deliğe konur; üstünden atlanan taş tahtadan kalkar. Çapraz atlanmaz. Amaç: en az taşla bitirmek.</p>
    </>
  )
}
