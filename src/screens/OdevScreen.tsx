/**
 * ÖDEV ÇÖZME — öğretmenin hazırladığı ödev soru soru gösterilir: çoktan seçmeli (şıklara dokun) ya da yazmalı (cevabı yaz).
 * Can, süre ve yıldız yoktur. Sonunda doğru sayısı ve soruların dökümü çıkar; sonuç öğretmene metin olarak paylaşılabilir.
 */
import { useSureBekle } from '../state/sureKilidi'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useGame } from '../state/store'
import { BackButton } from '../components/ui/Controls'
import { cevapEsit, puanla, soruDurum, yanlislar } from '../odev/odev'
import { ogretmeneGonder } from '../odev/raporGonder'
import { sfx } from '../audio/sfx'
import { teslimEt } from '../bulut/sinifOdev'

const INK = '#1b2559'
const SOFT = '#5b6486'
const MOR = '#5b3fd6'

export function OdevScreen({ id }: { id: string }) {
  const { odevler, odevSonuc, odevSonucYaz, back } = useGame()
  const o = odevler.find((x) => x.id === id)
  const onceki = odevSonuc[id]
  const [no, setNo] = useState(0)
  const [cevaplar, setCevaplar] = useState<(number | string | null)[]>(() => (o ? o.sorular.map(() => null) : []))
  const [bitti, setBitti] = useState(!!onceki)
  const [not, setNot] = useState('')
  /** yalnızca yanlışların tekrar çözüldüğü alıştırma turu: sorulacak soruların sıra numaraları */
  const [yan, setYan] = useState<number[] | null>(null)
  const [yanNot, setYanNot] = useState('')
  useSureBekle(!!o && !bitti)

  if (!o) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-[#f3effd] p-6 text-center" style={{ color: INK }}>
        <div className="flex flex-col items-center gap-3">
          <p className="mk-display text-[22px]">Bu ödev bulunamadı.</p>
          <BackButton />
        </div>
      </div>
    )
  }
  const ortak = o.sinif?.ortak
  const sonuc = bitti ? (odevSonuc[id] ?? puanla(o, cevaplar)) : null
  const gosterilen = sonuc ? sonuc.cevaplar : cevaplar
  const sira = yan ?? o.sorular.map((_, i) => i)
  const qi = sira[no] ?? 0
  const s = o.sorular[qi]
  const c = cevaplar[qi]
  const sec = (v: number | string) => setCevaplar((l) => l.map((x, i) => (i === qi ? v : x)))
  const ileri = () => {
    sfx('tap')
    if (no < sira.length - 1) return setNo(no + 1)
    if (yan) {
      // alıştırma turu: ilk sonuç (öğretmene giden) değişmez
      const d = soruDurum(o, cevaplar)
      const duzelen = yan.filter((i) => d[i] === '1').length
      setYanNot(duzelen === yan.length ? `Harika! ${yan.length} yanlışının hepsini düzelttin.` : `Yanlışlarından ${duzelen} / ${yan.length} tanesini düzelttin. İstersen bir daha dene.`)
      setYan(null)
      setBitti(true)
      sfx('correct')
      return
    }
    const r = puanla(o, cevaplar)
    odevSonucYaz(id, r)
    if (o.sinif) {
      setNot('Öğretmenine gönderiliyor…')
      void teslimEt(o, r).then((ok) => setNot(ok ? 'Öğretmenine ulaştı ✓' : 'Şu an gönderilemedi. İnternet gelince öğretmenine kendiliğinden gidecek.'))
    }
    setBitti(true)
    sfx('correct')
  }
  const tekrar = () => {
    setCevaplar(o.sorular.map(() => null))
    setNo(0)
    setBitti(false)
    setNot('')
    setYan(null)
    setYanNot('')
  }
  const yanlisListe = sonuc ? yanlislar(o, sonuc.cevaplar) : []
  const yanlisCoz = () => {
    sfx('tap')
    setCevaplar(o.sorular.map(() => null))
    setYan(yanlisListe)
    setNo(0)
    setBitti(false)
    setYanNot('')
  }
  // sonuç düz yazı olarak değil, öğretmenin paneline işlenen bağlantı olarak gönderilir
  const paylas = async () => setNot(await ogretmeneGonder())
  const dogruMu = (i: number): boolean | null => {
    const q = o.sorular[i], v = gosterilen[i]
    if (q.secenekler) return q.dogru === undefined ? null : v === q.dogru
    return q.cevap ? typeof v === 'string' && cevapEsit(v, q.cevap) : null
  }

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[linear-gradient(180deg,#e4dcfa_0%,#d8e5fb_100%)]" style={{ color: INK }}>
      <header className="flex shrink-0 items-center gap-3 px-[clamp(12px,3vw,28px)] pt-[clamp(10px,2vh,20px)]">
        <BackButton onClick={back} label="Ödevden çık" />
        <div className="min-w-0 flex-1">
          <h1 className="mk-display truncate text-[clamp(18px,2.6vw,28px)] leading-tight">{o.baslik}</h1>
          <p className="truncate text-[13px] font-bold" style={{ color: SOFT }}>{yan ? 'Yanlışlarımı tekrar çözüyorum' : `${o.ogretmen || 'Öğretmen'} · ${o.sorular.length} soru`}</p>
        </div>
        {!bitti && <span className="mk-display shrink-0 rounded-full bg-white px-3 py-1.5 text-[15px] shadow">{no + 1} / {sira.length}</span>}
      </header>

      <main className="mx-auto flex min-h-0 w-full max-w-[760px] flex-1 flex-col gap-[clamp(10px,2vh,18px)] overflow-y-auto px-[clamp(12px,3vw,28px)] py-[clamp(10px,2vh,20px)]">
        {!bitti ? (
          <motion.div key={no} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="flex flex-1 flex-col gap-[clamp(10px,2vh,18px)]">
            <div className="h-2.5 overflow-hidden rounded-full bg-white/70">
              <div className="h-full rounded-full" style={{ width: `${((no + 1) / sira.length) * 100}%`, background: MOR }} />
            </div>
            {ortak && no === 0 && !yan && (
              <p className="rounded-[18px] border-2 border-[#b9d3f7] bg-[#eaf3ff] px-4 py-2.5 text-[clamp(14px,1.8vw,16px)] font-bold leading-snug">Ortak çalışma ({ortak.uyeler.filter((u) => !u.ben).map((u) => u.ad).join(', ')} ile). Senin bölümün: {ortak.sorularim.map((i) => i + 1).join(', ')}. sorular.</p>
            )}
            {o.not && no === 0 && !yan && (
              <p className="rounded-[18px] border-2 border-[#f3d38a] bg-[#fff6dc] px-4 py-2.5 text-[clamp(14px,1.8vw,16px)] font-bold leading-snug">
                <span className="font-extrabold">📌 Öğretmeninin notu:</span> {o.not}
              </p>
            )}
            <p className="mk-display rounded-[24px] bg-white p-[clamp(14px,2.4vw,24px)] text-[clamp(17px,2.4vw,24px)] leading-snug shadow-[0_10px_24px_rgba(70,50,140,0.12)]">{s.soru}</p>
            {s.gorsel && <img src={s.gorsel} alt="Sorunun görseli" className="mx-auto max-h-[min(34dvh,320px)] max-w-full rounded-[18px] border-[3px] border-white bg-white shadow-[0_8px_18px_rgba(70,50,140,0.10)]" />}
            {s.secenekler ? (
              <div className={s.secenekler.every((x, k) => x.trim().toUpperCase() === 'ABCDE'[k]) ? 'grid gap-2.5 [grid-template-columns:repeat(auto-fit,minmax(64px,1fr))] [&_span.flex-1]:hidden [&>button]:justify-center' : 'flex flex-col gap-2.5'} role="radiogroup" aria-label="Şıklar">
                {s.secenekler.map((x, k) => (
                  <button key={k} role="radio" aria-checked={c === k} onClick={() => { sfx('tap'); sec(k) }} className={`flex min-h-[54px] items-center gap-3 rounded-[18px] border-[3px] bg-white px-4 text-left text-[clamp(15px,2vw,19px)] font-bold transition ${c === k ? 'border-[#5b3fd6] shadow-[0_0_0_4px_rgba(91,63,214,0.18)]' : 'border-white'}`}>
                    <span className="mk-display grid h-8 w-8 shrink-0 place-items-center rounded-full" style={{ background: c === k ? MOR : '#ece6fb', color: c === k ? '#fff' : INK }}>{'ABCDE'[k]}</span>
                    <span className="min-w-0 flex-1">{x}</span>
                  </button>
                ))}
              </div>
            ) : (
              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-extrabold">Cevabını yaz</span>
                <textarea value={typeof c === 'string' ? c : ''} onChange={(e) => sec(e.target.value.slice(0, 400))} rows={3} className="rounded-[18px] border-[3px] border-white bg-white p-3 text-[17px] font-semibold outline-none focus:border-[#5b3fd6]" />
              </label>
            )}
            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
              <button onClick={() => no > 0 && setNo(no - 1)} disabled={no === 0} className="min-h-[48px] rounded-full border-2 border-[#b9a8ee] bg-white px-5 text-[15px] font-extrabold disabled:opacity-40">← Önceki</button>
              <button onClick={ileri} disabled={c === null || c === ''} className="mk-display min-h-[52px] rounded-full px-7 text-[19px] text-white shadow-[0_8px_18px_rgba(91,63,214,0.35)] disabled:opacity-40" style={{ background: no === sira.length - 1 ? '#22a845' : MOR }}>
                {no === sira.length - 1 ? 'Bitir ✓' : 'Sonraki →'}
              </button>
            </div>
          </motion.div>
        ) : (
          sonuc && (
            <div className="flex flex-col gap-3">
              <div className="rounded-[26px] bg-white p-[clamp(16px,2.6vw,26px)] text-center shadow-[0_12px_28px_rgba(70,50,140,0.14)]">
                <p className="mk-display text-[clamp(22px,3vw,30px)]">Ödevi tamamladın!</p>
                {sonuc.puanlanan > 0 ? (
                  <p className="mk-display mt-1 text-[clamp(34px,6vw,52px)] leading-none" style={{ color: MOR }}>
                    {sonuc.dogru} <span className="text-[0.5em] opacity-60">/ {sonuc.puanlanan} doğru</span>
                  </p>
                ) : (
                  <p className="mt-1 text-[15px] font-bold" style={{ color: SOFT }}>Cevapların kaydedildi; öğretmenin okuyacak.</p>
                )}
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {!o.sinif && <button onClick={() => void paylas()} className="mk-display min-h-[46px] rounded-full px-5 text-[16px] text-white" style={{ background: MOR }}>Öğretmenime gönder</button>}
                  {yanlisListe.length > 0 && <button onClick={yanlisCoz} className="mk-display min-h-[46px] rounded-full px-5 text-[16px] text-white" style={{ background: '#ff8a1f' }}>Yanlışlarımı tekrar çöz ({yanlisListe.length})</button>}
                  <button onClick={tekrar} className="min-h-[46px] rounded-full border-2 border-[#b9a8ee] bg-white px-5 text-[15px] font-extrabold">Baştan çöz</button>
                </div>
                {ortak && (
                  <ul className="mt-3 flex flex-wrap justify-center gap-2" aria-label={`${ortak.ad} üyeleri`}>
                    {ortak.uyeler.map((u, i) => <li key={i} className={`rounded-full px-3.5 py-1.5 text-[14.5px] font-extrabold ${u.bitti || u.ben ? 'bg-[#e3f5d6] text-[#1f7a35]' : 'bg-[#f1edfb]'}`}>{u.ben ? 'Sen' : u.ad}: {u.bitti || u.ben ? 'bitti ✓' : 'bekleniyor'}</li>)}
                  </ul>
                )}
                {yanNot && <p className="mt-2 rounded-[14px] bg-[#e3f5d6] px-3 py-2 text-[14.5px] font-extrabold text-[#1f7a35]" role="status">{yanNot}</p>}
                {not && <p className="mt-2 text-[13px] font-bold" style={{ color: SOFT }} role="status">{not}</p>}
              </div>
              <ol className="flex flex-col gap-2">
                {o.sorular.map((q, i) => {
                  const d = dogruMu(i)
                  const v = gosterilen[i]
                  return (
                    <li key={i} className="rounded-[18px] bg-white p-3 shadow-[0_6px_14px_rgba(70,50,140,0.08)]">
                      <div className="flex items-start gap-2">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[14px] font-black text-white" style={{ background: d === null ? '#8f84b8' : d ? '#22a845' : '#e0524c' }}>{d === null ? i + 1 : d ? '✓' : '✗'}</span>
                        <p className="min-w-0 flex-1 text-[15px] font-bold leading-snug">{q.soru}</p>
                      </div>
                      {q.gorsel && <img src={q.gorsel} alt="" className="ml-9 mt-1.5 max-h-[140px] max-w-[calc(100%-36px)] rounded-[10px] border border-[#e0d7f7]" />}
                      <p className="mt-1.5 pl-9 text-[14px] font-semibold" style={{ color: SOFT }}>
                        Cevabın: <b style={{ color: INK }}>{typeof v === 'number' ? (q.secenekler?.[v] ?? '-') : v || '-'}</b>
                        {d === false && <> · Doğrusu: <b className="text-[#1f7a35]">{q.secenekler ? q.secenekler[q.dogru!] : q.cevap}</b></>}
                      </p>
                    </li>
                  )
                })}
              </ol>
            </div>
          )
        )}
      </main>
    </div>
  )
}
